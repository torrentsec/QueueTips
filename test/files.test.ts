/**
 * Tests for reading uploaded CV files (src/core/files and src/services/cvFile.ts).
 *
 * Fixtures in test/fixtures/ are small real files: cv.docx (made with the docx library, with a header
 * and an experience table), cv.hwpx (a minimal Hangul archive), old.doc (an old binary Word header),
 * cv.pdf and scanned.pdf (printed by Chromium; the scanned one is an image only). PDF parsing runs in
 * a browser worker, so it is covered by the browser check, not here; its line rebuilding is tested
 * directly through itemsToLines.
 */
import { readFileSync } from 'node:fs';
import { docxToText, hwpxToText, xmlToText } from '../src/core/files/officeText';
import { itemsToLines } from '../src/core/files/pdfLayout';
import { readCvFile } from '../src/services/cvFile';
import { convertKoreanCV } from '../src/core/parse';

let fail = 0;
const check = (ok: boolean, label: string, detail = ''): void => { if (!ok) { fail++; console.log(`FAIL ${label}${detail ? `\n  ${detail}` : ''}`); } };
const fixture = (name: string): Uint8Array => new Uint8Array(readFileSync(`test/fixtures/${name}`) /* run from the project root, as npm test does */);
const asFile = (name: string): File => new File([fixture(name) as BlobPart], name);

// 1. Word: header first, table rows on one line joined by " | ", multi-paragraph cells kept on their row.
const docx = await docxToText(fixture('cv.docx'));
check(docx.split('\n')[0].includes('minji.kim@example.com'), 'docx header comes first', docx.split('\n')[0]);
check(docx.includes('2019.03 ~ 현재 | (주)카카오 | 대리 | 서비스 기획 및 운영 신규 결제 기능 런칭으로 전환율 12% 개선'), 'docx table row on one line', docx);
check(docx.includes('2012.03 ~ 2016.02 연세대학교 경영학과 졸업'), 'docx body paragraph');

// 2. The parser understands the extracted text: two jobs, one degree.
const { cv } = convertKoreanCV(docx);
check(cv.experience?.length === 2, 'docx → 2 jobs', JSON.stringify(cv.experience?.map((e) => [e.employer, e.title, e.start, e.end])));
const kakao = cv.experience?.[0];
check(kakao?.employer === 'Kakao' && kakao.end === 'Present' && kakao.officialTitle === 'Assistant Manager', 'docx current job: employer, dates and grade', JSON.stringify(kakao));
check(kakao?.bullets.length === 1 && kakao.bullets[0].startsWith('서비스 기획'), 'docx duty cell becomes a bullet', JSON.stringify(kakao?.bullets));
check(cv.education?.length === 1, 'docx → 1 degree');

// 3. Hangul (.hwpx): same rules, entities decoded.
const hwpx = await hwpxToText(fixture('cv.hwpx'));
check(hwpx.includes('2018.03 ~ 2023.08 | 삼성전자 | 과장'), 'hwpx table row', hwpx);
check(hwpx.includes('졸업 & 우등'), 'hwpx entities decoded');

// 4. XML walker details: tabs, breaks, Word's duplicate fallback text is skipped.
check(xmlToText('<w:p><w:r><w:t>A</w:t><w:tab/><w:t>B</w:t><w:br/><w:t>C</w:t></w:r></w:p>') === 'A\tB\nC', 'tabs and breaks');
check(xmlToText('<w:p><mc:AlternateContent><mc:Choice><w:t>Box</w:t></mc:Choice><mc:Fallback><w:t>Box</w:t></mc:Fallback></mc:AlternateContent></w:p>') === 'Box', 'fallback text not duplicated');
check(xmlToText('<w:p><w:del><w:r><w:delText>gone</w:delText></w:r></w:del><w:r><w:t>kept</w:t></w:r></w:p>') === 'kept', 'deleted tracked changes skipped');

// 5. PDF line rebuilding: same baseline → one line, small gap → space, wide gap → column separator.
const item = (str: string, x: number, y: number, width: number) => ({ str, transform: [1, 0, 0, 1, x, y], width, height: 10 });
const lines = itemsToLines([item('삼성전자', 200, 700, 40), item('2019.03', 50, 700, 30), item('~', 83, 700, 5), item('2022.02', 91, 700, 30), item('경력사항', 50, 730, 40)]);
check(JSON.stringify(lines) === JSON.stringify(['경력사항', '2019.03 ~ 2022.02 | 삼성전자']), 'pdf lines rebuilt', JSON.stringify(lines));

// 6. Format detection and the messages for files we cannot read.
const old = await readCvFile(asFile('old.doc'));
check(!old.ok && old.reason === 'old-word', 'old .doc recognised');
const oldHwp = await readCvFile(new File([fixture('old.doc') as BlobPart], 'cv.hwp'));
check(!oldHwp.ok && oldHwp.reason === 'old-hwp', 'old .hwp recognised');
const renamed = await readCvFile(new File([fixture('cv.docx') as BlobPart], 'cv.doc'));
check(renamed.ok && renamed.kind === 'docx', 'a .docx saved with a .doc name is still read');
const junk = await readCvFile(new File([new Uint8Array([1, 2, 3, 4]) as BlobPart], 'photo.jpg'));
check(!junk.ok && junk.reason === 'unsupported', 'unknown format refused');
const big = await readCvFile({ size: 16 * 1024 * 1024, name: 'x.pdf' } as File);
check(!big.ok && big.reason === 'too-big', 'over 15 MB refused before reading');

console.log(fail ? `${fail} failure(s)` : 'file upload: all pass');
process.exit(fail ? 1 : 0);
