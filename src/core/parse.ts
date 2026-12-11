/**
 * Korean CV parser
 * ================
 *
 * Turns the plain text of a Korean 이력서 (pasted, or read from a PDF, Word or Hangul file) into a
 * CV. It works line by line:
 *
 *   1. a line that is a section heading (경력, 학력, 자격증…) switches the current section;
 *   2. a line with a date range starts a new job or degree;
 *   3. other lines are bullets, or details of the entry above;
 *   4. personal details (photo, age, family, military service, test scores) are left out and listed.
 *
 * Korean grades, employers, universities, degrees and certificates are translated from the tables
 * in content/korean.ts. Table rows from Word files arrive as "cell | cell | cell" and are split.
 * Everything uncertain is reported for the person to check, never silently guessed.
 */

import type { Bi, CV, Education, Experience } from '../types';
import { emptyEducation, emptyExperience } from './model';
import { romaniseName } from './romanise';
import { CERTS, DEGREES, DEPT_EN, EMPLOYERS, GRADE_EN, GRADE_NEAREST, HELPER_GRADES, MAJORS, UNIVERSITIES } from '../content/korean';

type Sec = 'experience' | 'education' | 'certs' | 'skills' | 'languages' | 'intro' | 'personal' | 'military' | 'manual' | null;
/** Section headings must be the whole line (a content line that starts with 기술 or 프로젝트 is not a heading). */
const HEADINGS: [RegExp, Sec][] = [
  [/^(경력|경력\s*사항|직무\s*경력|경력\s*기술서|주요\s*경력|경력\s*내역|work\s*experience|experience|employment(\s*history)?)$/i, 'experience'],
  [/^(학력|학력\s*사항|education)$/i, 'education'],
  [/^(자격증|자격\s*사항|자격|면허|자격\s*및\s*면허|certifications?|qualifications?)$/i, 'certs'],
  [/^(기술|보유\s*기술|스킬|기술\s*스택|보유\s*역량|skills?)$/i, 'skills'],
  [/^(어학|외국어|어학\s*능력|어학\s*사항|languages?)$/i, 'languages'],
  [/^(자기\s*소개(서)?|자소서|성장\s*과정|지원\s*동기|성격의?\s*장단점|입사\s*후\s*포부)$/, 'intro'],
  [/^(병역|병역\s*사항)$/, 'military'],
  [/^(수상|수상\s*(경력|내역|사항)|프로젝트|주요\s*프로젝트|프로젝트\s*(경험|경력)|활동|대외\s*활동|교내\s*활동|봉사\s*활동|연수|교육\s*(이수|사항)|해외\s*경험)$/, 'manual'],
  [/^(인적\s*사항|기본\s*정보|개인\s*정보|가족|가족\s*(관계|사항)|취미|특기|취미\s*[/·및]\s*특기|기타|기타\s*사항)$/, 'personal'],
];
/** One date: 2019.03 / 2019-03 / 2019년 3월 / 2019 / 19.03 (two-digit years only as 19.03). */
const DATE = /(?<![\d.])(?:((?:19|20)\d{2})(?![\d억만원명%])(?:\s*[.\-/년]\s*(\d{1,2})(?!\d)\s*월?\.?)?|(\d{2})\.(\d{1,2})(?![\d.]))/g;
const D1 = String.raw`(?:(?:19|20)\d{2}(?![\d억만원명%])(?:\s*[.\-/년]\s*\d{1,2}(?!\d)\s*월?\.?)?|\d{2}\.\d{1,2}(?![\d.]))`;
/** A date range ("2019.03 ~ 2022.02", "19.03 – 현재", "2021 ~ 2023"): the mark of a job or education entry. */
const RANGE = new RegExp(String.raw`(?<![\d.])${D1}\s*[~\-–—]\s*(?:${D1}|현재|재직\s*중|재학\s*중|present|current|now)`, 'i');
/** A line that starts with a dated month ("2015.02 연세대학교 졸업"), not just a year ("2020년 프로젝트 참여"). */
const STARTS_DATED = /^(?:(?:19|20)\d{2}\s*[.\-/년]\s*\d{1,2}(?!\d)|\d{2}\.\d{1,2}(?![\d.]))/;
const BULLET = /^[•·ㆍ\-*▪◦○●▶►→✓✔]\s*|^\d+[.)]\s+/;
const MILITARY = /병역|군필|미필|만기\s*전역|전역|육군|해군|공군|해병대|병장|상병|일병|이병|사회\s*복무|의무\s*경찰|military service/;
const TEST_SCORE = /토익|TOEIC|오픽|OPIc|토플|TOEFL|텝스|TEPS|토익\s*스피킹/i;
const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
const HANGUL = /[가-힣]/;
const CITIES: [RegExp, string][] = [
  [/서울/, 'Seoul'], [/부산/, 'Busan'], [/인천/, 'Incheon'], [/대구/, 'Daegu'], [/대전/, 'Daejeon'], [/광주/, 'Gwangju'], [/울산/, 'Ulsan'],
  [/세종/, 'Sejong'], [/수원/, 'Suwon'], [/성남|판교|분당/, 'Seongnam'], [/용인/, 'Yongin'], [/고양|일산/, 'Goyang'], [/창원/, 'Changwon'],
  [/평택/, 'Pyeongtaek'], [/천안/, 'Cheonan'], [/청주/, 'Cheongju'], [/전주/, 'Jeonju'], [/포항/, 'Pohang'], [/제주/, 'Jeju'], [/경기/, 'Gyeonggi'],
];

/**
 * Column labels of a Korean CV table ("근무기간 | 회사명 | 직위 | 담당업무"). A line made only of these
 * is a table header row, not an entry, and is skipped.
 */
const COLUMN_LABEL = /^((근무|재직|재학|활동)?\s*기간|회사(명)?|직장(명)?|기관(명)?|직위|직급|직책|부서(명)?|(담당|주요)\s*업무|업무\s*내용|학교(명)?|전공|학위|학점|졸업\s*여부|구분|소재지|비고|성과|퇴사\s*사유|연봉)$/;
const isTableHeaderRow = (line: string): boolean => {
  const cells = line.split(/\s*\|\s*|\s{2,}|\t/).map((c) => c.trim()).filter(Boolean);
  return cells.length >= 2 && cells.every((c) => COLUMN_LABEL.test(c));
};

/**
 * Split a table row read from an uploaded file ("2019.03 ~ 현재 | 카카오 | 대리 | 서비스 기획 및 운영")
 * into the cells that describe the job and the cells that describe the work. Work cells are the
 * longer, sentence-like ones (three or more words) after the first cell; they become bullets.
 * Pasted text without " | " is returned unchanged.
 */
function splitTableRow(line: string): { head: string; duties: string[] } {
  if (!line.includes(' | ')) return { head: line, duties: [] };
  const cells = line.split(' | ').map((c) => c.trim());
  const isDuty = (c: string, i: number): boolean => i > 0 && c.split(/\s+/).length >= 3 && !RANGE.test(c);
  return { head: cells.filter((c, i) => !isDuty(c, i)).join(' | '), duties: cells.filter(isDuty) };
}

/** What the import did, for the review panel: what was left out, what was translated, and what is left to do. */
export interface ImportReport {
  left: { what: Bi; excerpt: string }[];
  converted: { from: string; to: string }[];
  todo: Bi[];
  koreanBullets: number;
  intro: string;
  /** Sections not imported automatically (awards, projects, activities): the user decides where they go */
  manual: string[];
  /** No section headings were found, so entries were guessed from date ranges */
  guessed: boolean;
}
const b = (en: string, ko: string): Bi => ({ en, ko });

function dates(line: string): { start: string; end: string; rest: string } {
  const found = [...line.matchAll(DATE)].map((m) => {
    const year = m[1] ?? (Number(m[3]) <= 40 ? `20${m[3]}` : `19${m[3]}`);
    const mo = Number(m[2] ?? m[4] ?? 0);
    return mo >= 1 && mo <= 12 ? `${MONTHS[mo - 1]} ${year}` : year;
  });
  const present = /(현재|재직\s*중|재학\s*중|present|current)/i.test(line);
  const rest = line.replace(DATE, ' ').replace(/(현재|재직\s*중|재학\s*중|present|current|[~\-–—()|]|\s{2,})/gi, ' ').replace(/\s+/g, ' ').trim();
  return { start: found[0] ?? '', end: found[1] ?? (present ? 'Present' : ''), rest };
}
const stripCorp = (s: string): string => s.replace(/\(주\)|㈜|주식회사|\(유\)|유한회사/g, ' ').replace(/\s+/g, ' ').trim();
const findIn = <T extends { ko: string[] }>(list: T[], s: string): T | undefined =>
  list.find((x) => x.ko.some((k) => s.replace(/\s+/g, '').includes(k.replace(/\s+/g, ''))));
const firstMatch = (pairs: [string, string][], s: string): [string, string] | undefined =>
  [...pairs].sort((x, y) => y[0].length - x[0].length).find(([k]) => s.includes(k));

function experienceHead(line: string, rep: ImportReport): Experience {
  const d = dates(stripCorp(line));
  const e: Experience = { ...emptyExperience(), start: d.start, end: d.end, current: d.end === 'Present' || undefined };
  let rest = stripCorp(d.rest);
  const emp = findIn(EMPLOYERS, rest);
  if (emp) {
    e.employer = emp.en; e.employerNote = emp.note;
    rep.converted.push({ from: emp.ko[0], to: emp.en });
    for (const k of emp.ko) rest = rest.replace(new RegExp(k.replace(/[+]/g, '\\+'), 'i'), ' ');
  }
  const tokens = rest.split(/\s*[|/,·]\s*|\s+/).filter(Boolean);
  const gradeTok = tokens.find((tk) => GRADE_EN[tk] || GRADE_EN[tk.replace(/(팀|부|실)?$/, '')]) ?? tokens.map((tk) => Object.keys(GRADE_EN).find((g) => tk.endsWith(g) && tk.length > g.length)).find(Boolean);
  const grade = gradeTok ? (GRADE_EN[gradeTok] ? gradeTok : Object.keys(GRADE_EN).find((g) => gradeTok.endsWith(g))!) : '';
  if (grade) {
    e.officialTitle = GRADE_EN[grade];
    e.grade = HELPER_GRADES.includes(grade) ? grade : GRADE_NEAREST[grade];
    rep.converted.push({ from: grade, to: `${GRADE_EN[grade]} (official title)` });
  }
  const deptTok = tokens.find((tk) => /(팀|부|실|본부|센터|그룹|파트|연구소|사업부|지점|team)$/i.test(tk) && tk !== grade) ?? (grade && gradeTok && gradeTok !== grade ? gradeTok.slice(0, -grade.length) : undefined);
  const dept = deptTok ? firstMatch(DEPT_EN, deptTok) : undefined;
  if (dept) { e.scope = `${dept[1]} team`; rep.converted.push({ from: deptTok!, to: e.scope }); }
  const english = tokens.filter((tk) => !HANGUL.test(tk)).join(' ').trim();
  if (english && /[a-z]{3}/i.test(english) && !emp) e.title = english; // an English title already on the line
  if (!emp) {
    const name = tokens.filter((tk) => tk !== gradeTok && tk !== deptTok && HANGUL.test(tk)).join(' ');
    e.employer = name;
  }
  return e;
}

function educationHead(line: string, rep: ImportReport): Education | null {
  if (/고등학교|고교|high school/i.test(line)) { rep.left.push({ what: b('High school', '고등학교'), excerpt: line }); return null; }
  const d = dates(line);
  const ed: Education = { ...emptyEducation(), start: d.start, end: d.end };
  const uni = findIn(UNIVERSITIES, d.rest);
  const major = firstMatch(MAJORS, d.rest);
  const level = DEGREES.find(([re]) => re.test(d.rest))?.[1] ?? '';
  const science = major && /Engineering|Science|Statistics|Mathematics|Physics|Chemistry|Nursing/.test(major[1]);
  const degree = level === 'Associate' ? 'Associate degree' : level === 'PhD' ? 'PhD'
    : level === 'Master' ? (science ? 'MSc' : 'MA') : level === 'Bachelor' || major ? (science ? 'BSc' : 'BA') : '';
  ed.institution = uni ? uni.en : stripCorp(d.rest.replace(/(전문학사|학사|석사|박사|졸업|수료|재학|중퇴|휴학|편입|대학원).*/, '')).split(' ')[0] ?? '';
  // never claim a degree that was not awarded
  let status = '';
  if (/중퇴|자퇴/.test(line)) status = 'studied, did not complete';
  else if (/수료/.test(line) && !/졸업/.test(line)) status = 'coursework completed, degree not awarded';
  else if (/재학|휴학|재학\s*중/.test(line) || d.end === 'Present') { status = d.end && d.end !== 'Present' ? `expected ${d.end}` : 'in progress'; if (d.end === 'Present') ed.end = ''; }
  const name = major ? `${degree} ${major[1]}`.trim() : degree;
  ed.qualification = status ? `${name} (${status})` : name;
  if (status) rep.todo.push(b(`Education: "${ed.qualification}". Check the wording; never list a degree you were not awarded.`, `학력: "${ed.qualification}". 받지 않은 학위를 쓰면 안 되니 표현을 확인하세요.`));
  if (level === 'Associate') rep.todo.push(b('A Korean 전문학사 is a two-year associate degree; say so in the details line so employers can place it.', '전문학사는 2년제 학위입니다. 세부사항에 2년제임을 적어 두면 채용담당자가 이해하기 쉽습니다.'));
  if (uni) rep.converted.push({ from: uni.ko[0], to: uni.en });
  if (major) rep.converted.push({ from: major[0], to: ed.qualification });
  ed.location = 'South Korea';
  const gpa = line.match(/(\d\.\d{1,2})\s*\/\s*(4\.[35]|4\.0|100)/);
  if (gpa) ed.details = `GPA ${gpa[1]}/${gpa[2]}`;
  return ed;
}

const TITLE_LINE = /^(이\s*력\s*서|입\s*사\s*지\s*원\s*서|자\s*기\s*소\s*개\s*서|경\s*력\s*기\s*술\s*서|履歷書|resume|résumé|cv|curriculum vitae)$/i;
/** Latin name if the line has one ("이영희 / Younghee Lee", "홍길동 (Gildong Hong)"), else the Hangul part. */
function splitName(line: string): { latin: string; ko: string } {
  const parts = line.split(/[/|()（）,]/).map((x) => x.trim()).filter(Boolean);
  const latin = parts.find((x) => /^[A-Za-z][A-Za-z .'-]+$/.test(x) && /[A-Za-z]{2}/.test(x)) ?? '';
  const ko = (parts.find((x) => /^[가-힣\s]{2,8}$/.test(x)) ?? '').replace(/\s+/g, '');
  return { latin, ko };
}

const LANG_NAMES: [RegExp, string][] = [[/영어/, 'English'], [/일본어/, 'Japanese'], [/중국어/, 'Mandarin Chinese'], [/스페인어/, 'Spanish'], [/프랑스어/, 'French'], [/독일어/, 'German'], [/베트남어/, 'Vietnamese'], [/러시아어/, 'Russian'], [/아랍어/, 'Arabic']];
const LANG_LEVELS: [RegExp, string][] = [[/원어민|모국어|모어/, 'native'], [/능통|유창/, 'fluent'], [/비즈니스\s*(회화)?(\s*가능)?|업무\s*(가능|수준)/, 'business level'], [/일상\s*회화(\s*가능)?|회화\s*가능/, 'conversational'], [/기초|초급/, 'basic']];
function language(line: string): string {
  if (/한국어/.test(line)) return 'Korean (native)';
  const name = LANG_NAMES.find(([re]) => re.test(line))?.[1];
  const level = LANG_LEVELS.find(([re]) => re.test(line))?.[1];
  const test = line.match(/\b(JLPT\s*N[1-5]|HSK\s*\d(급)?|DELE\s*[A-C][12]|DELF\s*[A-C][12]|TestDaF|IELTS[^,;)]*)/i)?.[1]?.replace(/급/, '');
  if (!name) return line;
  return `${name}${level || test ? ` (${[level, test].filter(Boolean).join(', ')})` : ''}`;
}

/**
 * Convert the text of a Korean 이력서 into a CV, line by line: recognise section headings, dated
 * entries, Korean grades, employers, universities and degrees, and translate what has a standard
 * English form. Returns the CV and a report of what was converted, left out and still to do.
 */
export function convertKoreanCV(text: string): { cv: Partial<CV>; report: ImportReport } {
  const rep: ImportReport = { left: [], converted: [], todo: [], koreanBullets: 0, intro: '', manual: [], guessed: false };
  const lines = text.split(/\r?\n/).map((l) => l.trim()).filter(Boolean);
  const email = text.match(/[\w.+-]+@[\w-]+(\.[\w-]+)+/)?.[0] ?? '';
  const phoneRaw = text.match(/(\+82[\s-]?1\d[\s-]?\d{3,4}[\s-]?\d{4}|01[016789][\s.-]?\d{3,4}[\s.-]?\d{4})/)?.[0] ?? '';
  const digits = phoneRaw.replace(/\D/g, '');
  const phone = !digits ? '' : digits.startsWith('82') ? `+82 ${digits.slice(2, 4)} ${digits.slice(4, -4)} ${digits.slice(-4)}` : `+82 ${digits.slice(1, 3)} ${digits.slice(3, -4)} ${digits.slice(-4)}`;
  if (phone) rep.converted.push({ from: phoneRaw, to: phone });

  // name: "이름: 홍길동 (Gildong Hong)", "성명 이영희 / Younghee Lee", or a first line that looks like a name (not "이력서")
  const labelled = text.match(/^\s*(?:이름|성명|name)\s*[:：]?\s*(.+)/im)?.[1];
  const first = lines.find((l) => !TITLE_LINE.test(l.replace(/\s+/g, ' ').trim()));
  const candidate = labelled ?? (first && (/^[가-힣\s]{2,8}$/.test(first) || splitName(first).latin) ? first : '');
  const { latin, ko } = splitName(candidate ?? '');
  const roman = latin ? null : romaniseName(ko);
  let fullName = latin || roman || '';
  if (roman) { rep.converted.push({ from: ko, to: roman! }); rep.todo.push(b(`Check that "${roman}" matches the spelling in your passport.`, `"${roman}"이 여권의 영문 이름과 같은지 확인하세요.`)); }
  fullName = fullName.slice(0, 60);

  // address → city only
  let location = '';
  const addr = lines.find((l) => /^(주소|현\s*주소|거주지|address)\s*[:：]/i.test(l));
  if (addr) {
    const city = CITIES.find(([re]) => re.test(addr))?.[1];
    location = city ? `${city}, South Korea` : '';
    rep.left.push({ what: b('Full home address (only the city is kept)', '상세 주소 (도시만 남김)'), excerpt: addr });
  }

  const experience: Experience[] = [];
  const education: Education[] = [];
  const certs: string[] = [], skills: string[] = [], langs: string[] = [], intro: string[] = [];
  let sec: Sec = null;

  const manual: string[] = [];
  let headingSeen = false;
  const leave = (what: Bi, line: string): void => { rep.left.push({ what, excerpt: line }); };
  for (const raw of lines) {
    const isBullet = BULLET.test(raw);
    const line = raw.replace(BULLET, '').replace(/^[■□◆◇]\s*/, '').trim();
    if (!line) continue;
    const bare = line.replace(/^[\[【<〈《(]\s*|\s*[\]】>〉》)]?\s*[:：]?$/g, '').replace(/^\d+\.\s*/, '').trim();
    const head = !isBullet && bare.length <= 24 ? HEADINGS.find(([re]) => re.test(bare)) : undefined;
    if (head) { sec = head[1]; headingSeen = true; continue; }
    // wherever they appear, these never go into the CV
    if (TEST_SCORE.test(line)) { leave(b('Test score (show your English level instead)', '시험 점수 (대신 영어 수준을 적으세요)'), line); continue; }
    if (sec === 'military' || MILITARY.test(line)) { leave(b('Military service', '병역 사항'), line); continue; }
    if (isTableHeaderRow(line)) continue;
    const entry = !isBullet && (RANGE.test(line) || STARTS_DATED.test(line));
    // no headings at all: guess sections from dated lines (schools → education, the rest → experience)
    if (!headingSeen && entry) { sec = /대학|학교|university|college/i.test(line) ? 'education' : 'experience'; rep.guessed = true; }
    if (!sec || sec === 'personal') continue;
    if (sec === 'intro') { intro.push(line); continue; }
    if (sec === 'manual') { manual.push(line); continue; }
    if (sec === 'experience') {
      const last = experience[experience.length - 1];
      if (entry || !last) {
        const { head, duties } = splitTableRow(line);
        const job = experienceHead(head, rep);
        job.bullets.push(...duties);
        rep.koreanBullets += duties.filter((d) => HANGUL.test(d)).length;
        experience.push(job);
      } else {
        const bullet = line.replace(/^(주요\s*업무|담당\s*업무|업무\s*내용|성과)\s*[:：]\s*/, '');
        last.bullets.push(bullet);
        if (HANGUL.test(bullet)) rep.koreanBullets++;
      }
    } else if (sec === 'education') {
      const last = education[education.length - 1];
      if (entry || !last) { const ed = educationHead(line, rep); if (ed) education.push(ed); }
      else last.details = [last.details, line].filter(Boolean).join('; ');
    } else if (sec === 'certs') {
      const hit = CERTS.find(([re]) => re.test(line));
      const year = line.match(/(19|20)\d{2}/)?.[0];
      if (hit && !hit[1]) leave(b('Not relevant abroad', '해외 지원에 불필요'), line);
      else if (hit) { const en = year ? `${hit[1]}, ${year}` : hit[1]; certs.push(en); rep.converted.push({ from: line, to: en }); }
      else certs.push(line);
    } else if (sec === 'skills') skills.push(...line.split(/\s*[,/·]\s*/).filter(Boolean));
    else if (sec === 'languages') langs.push(line);
  }
  rep.manual = manual;

  const languages = [...new Set(langs.map(language))];
  if (!languages.some((l) => /korean/i.test(l))) languages.unshift('Korean (native)');
  const leftKo = languages.filter((l) => HANGUL.test(l));
  if (leftKo.length) rep.todo.push(b(`Translate the language line(s): ${leftKo.join('; ')}.`, `어학 항목을 영어로 바꾸세요: ${leftKo.join('; ')}.`));
  if (manual.length) rep.todo.push(b(`${manual.length} line(s) from awards, projects or activities were not imported. Add the relevant ones to a job (as a bullet with a result) or to Additional information.`,
    `수상·프로젝트·활동 ${manual.length}줄은 가져오지 않았습니다. 관련 있는 것만 경력 문장(성과 포함)이나 추가 정보에 직접 넣으세요.`));
  if (rep.guessed) rep.todo.push(b('No section headings (경력사항, 학력사항) were found, so jobs and education were guessed from the dates. Check each one.', '경력사항·학력사항 같은 제목을 찾지 못해 날짜로 경력과 학력을 추측했습니다. 하나씩 확인하세요.'));
  if (!experience.length && !education.length) rep.todo.unshift(b('No jobs or education were found. Add headings such as 경력사항 and 학력사항, with dates like 2019.03 ~ 2022.02, and paste again.', '경력이나 학력을 찾지 못했습니다. 경력사항·학력사항 같은 제목과 2019.03 ~ 2022.02 형식의 날짜를 넣어 다시 붙여넣으세요.'));

  if (intro.length) {
    rep.intro = intro.join(' ');
    rep.todo.push(b('Your 자기소개서 was not copied into the CV. A UK CV has a 3–4 line profile instead; use the profile prompt to turn the key points into one.',
      '자기소개서는 CV에 옮기지 않았습니다. 영국 CV에는 3~4줄 프로필만 들어갑니다. 프로필 프롬프트로 핵심만 뽑아 프로필을 만드세요.'));
  }
  if (rep.koreanBullets) rep.todo.push(b(`${rep.koreanBullets} work lines are still in Korean. Rewrite each one as an achievement with the bullet rewriter.`,
    `경력 문장 ${rep.koreanBullets}개가 아직 한국어입니다. 문장 다듬기 도구로 하나씩 성과 문장으로 바꾸세요.`));
  const noTitle = experience.filter((e) => !e.title).length;
  if (noTitle) rep.todo.push(b(`${noTitle} job(s) need an English job title. Your Korean grade is kept as the official title; the builder suggests honest market titles.`,
    `${noTitle}개 경력에 영문 직함이 필요합니다. 한국 직급은 공식 직함으로 남겨 두었고, 작성 화면에서 과장 없는 현지 직함을 추천합니다.`));
  const unknownEmp = experience.filter((e) => HANGUL.test(e.employer)).length;
  if (unknownEmp) rep.todo.push(b(`${unknownEmp} employer name(s) need their English name and a one-line description (what the company does, how big it is).`,
    `${unknownEmp}개 회사명을 영문으로 바꾸고, 어떤 회사인지(업종·규모) 한 줄 설명을 추가하세요.`));
  if (!email) rep.todo.push(b('Add an email address.', '이메일 주소를 추가하세요.'));
  rep.todo.push(b('Add your right to work (visa type and end date).', '근무 자격(비자 종류와 만료일)을 추가하세요.'));

  const out: Partial<CV> = { experience, education, skills };
  out.profile = { fullName, headline: '', email, phone, location, linkedin: text.match(/linkedin\.com\/in\/[\w-]+/i)?.[0] ?? '', rightToWork: '', summary: '' };
  out.extras = { languages: languages.join('; '), certifications: certs.join('; '), interests: '', references: 'Available on request.' };
  return { cv: out, report: rep };
}

/** Just the CV from convertKoreanCV, without the report. */
export const parseKoreanCV = (text: string): Partial<CV> => convertKoreanCV(text).cv;
