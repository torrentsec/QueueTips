import { convertKoreanCV } from '../src/core/parse';
import { romaniseName } from '../src/core/romanise';

export const SAMPLE = `이 력 서
이름: 김지우
생년월일: 1992년 5월 3일 (만 33세)
성별: 여
주소: 서울특별시 마포구 월드컵북로 123, 101동 1001호
휴대폰: 010-1234-5678
이메일: jiwoo.kim@example.com
병역: 해당 없음

[학력사항]
2008.03 ~ 2011.02 서울여자고등학교 졸업
2011.03 ~ 2015.02 연세대학교 경영학과 졸업 (학점 3.8/4.5)

[경력사항]
2019.03 ~ 현재 (주)카카오 마케팅팀 대리
- 신규 서비스 런칭 캠페인 기획 및 운영 담당
- SNS 채널 운영 및 콘텐츠 제작
2015.03 ~ 2019.02 ㈜아이디어랩 영업기획팀 사원
- 거래처 관리 및 매출 보고서 작성

[자격증]
2016.05 컴퓨터활용능력 1급
2014.08 운전면허 2종 보통
2020.11 ADsP

[어학]
TOEIC 905 (2023.04)
일본어 JLPT N2

[자기소개서]
저는 성실하고 책임감이 강한 사람입니다. 대학 시절부터 마케팅에 관심이 많았습니다.`;

let fail = 0;
const ok = (c: boolean, label: string, extra: unknown = '') => { if (!c) { fail++; console.log(`FAIL ${label}`, extra); } };
const { cv, report } = convertKoreanCV(SAMPLE);
ok(cv.profile!.fullName === 'Ji-woo Kim', 'name romanised', cv.profile!.fullName);
ok(cv.profile!.location === 'Seoul, South Korea', 'address reduced to city', cv.profile!.location);
ok(cv.profile!.phone === '+82 10 1234 5678', 'phone in international format', cv.profile!.phone);
ok(cv.experience!.length === 2, 'two jobs', cv.experience);
const [k, i] = cv.experience!;
ok(k.employer === 'Kakao' && /KakaoTalk/.test(k.employerNote), 'known employer translated with note', k);
ok(k.officialTitle === 'Assistant Manager' && k.grade === '대리', 'grade kept as official title', k);
ok(k.scope === 'Marketing team', 'department as scope', k.scope);
ok(k.end === 'Present' && k.start === 'Mar 2019', 'dates', [k.start, k.end]);
ok(k.bullets.length === 2, 'bullets', k.bullets);
ok(i.employer === '아이디어랩' && i.scope === 'Sales Planning team', 'unknown employer kept, dept mapped', i);
ok(cv.education!.length === 1, 'high school dropped', cv.education);
ok(cv.education![0].institution === 'Yonsei University' && cv.education![0].qualification === 'BA Business Administration', 'university + degree', cv.education![0]);
ok(cv.education![0].details === 'GPA 3.8/4.5', 'GPA kept with its scale', cv.education![0].details);
ok(/Computer Proficiency Certificate, Level 1/.test(cv.extras!.certifications) && !/운전/.test(cv.extras!.certifications), 'certs translated, licence dropped', cv.extras!.certifications);
ok(!/TOEIC/.test(cv.extras!.languages) && /Korean \(native\)/.test(cv.extras!.languages) && /Japanese/.test(cv.extras!.languages), 'languages', cv.extras!.languages);
ok(!JSON.stringify(cv).includes('1992') && !JSON.stringify(cv).includes('마포'), 'no DOB or street address in the CV');
ok(report.koreanBullets === 3 && !!report.intro, 'report counts Korean bullets and the intro', report);
ok(romaniseName('남궁민수') === 'Min-soo Namgung', 'two-syllable family name', romaniseName('남궁민수'));
ok(romaniseName('Kim') === null, 'non-Hangul name ignored');
// reviewer regressions
const A = convertKoreanCV(`이력서\n성명 이 하늘 / Haneul Lee\n[경력사항]\n2019.03 ~ 현재 (주)한빛로보틱스 연구소 선임연구원\n- 2020년 자율주행 프로젝트 참여\n- 12000명 대상 설문 분석\n- 연 2000억원 매출 제품 담당\n기술 문서 작성 및 관리\n프로젝트 관리 도구 도입\n같은 회사 2023.10 팀 이동: 결제팀\n■ 삼성전자 2015.01 ~ 2019.02 마케팅팀 대리\n- 신제품 런칭\n육군 병장 만기전역 2012.03 ~ 2014.01\n[자격증]\nTOEIC 905 (2022.03)\n[어학]\n영어 비즈니스 회화 가능\n[수상 경력]\n2021 사내 혁신상`);
ok(A.cv.profile!.fullName === 'Haneul Lee', 'Latin name preferred', A.cv.profile!.fullName);
ok(A.cv.experience!.length === 2 && A.cv.experience![0].bullets.length === 6, 'year/number bullets and 기술/프로젝트 lines stay bullets', A.cv.experience!.map((e) => e.bullets));
ok(A.cv.experience![0].employer === '한빛로보틱스' && A.cv.experience![1].employer === 'Samsung Electronics', '(주) stripped; ■ job kept', A.cv.experience!.map((e) => e.employer));
ok(!/TOEIC/.test(A.cv.extras!.certifications) && A.report.left.some((l) => /Test score/.test(l.what.en)), 'TOEIC under 자격증 left out');
ok(A.report.left.some((l) => /Military/.test(l.what.en)) && !JSON.stringify(A.cv).includes('병장'), 'military line under 경력 left out');
ok(/English \(business level\)/.test(A.cv.extras!.languages) && !/[가-힣]/.test(A.cv.extras!.languages), 'language level translated', A.cv.extras!.languages);
ok(A.report.manual.length === 1, 'awards reported, not dropped silently');
const B = convertKoreanCV(`김민준\n[학력사항]\n2014.03 ~ 2016.02 KAIST 대학원 전자공학 석사 수료\n2016.03 ~ 2017.02 고려대학교 대학원 경영학 석사 중퇴\n2008.03 ~ 2010.02 ○○전문대학교 컴퓨터과 전문학사`).cv.education!.map((e) => e.qualification);
ok(/coursework completed, degree not awarded/.test(B[0]) && /did not complete/.test(B[1]) && /^Associate degree/.test(B[2]), 'no degree over-claiming', B);
const C = convertKoreanCV(`이력서\n남궁민\n19.03 ~ 21.02 카카오 데이터분석팀 사원\n- 대시보드 개발\n2021 ~ 2023 네이버 데이터팀 대리\n2013.03 ~ 2017.02 연세대학교 통계학과 졸업`);
ok(C.report.guessed && C.cv.experience!.length === 2 && C.cv.education!.length === 1, 'no headings: guessed from dates', C.cv.experience);
ok(C.cv.experience![0].start === 'Mar 2019' && C.cv.experience![1].start === '2021' && C.cv.experience![1].end === '2023', 'two-digit and bare-year dates', C.cv.experience!.map((e) => [e.start, e.end]));
ok(C.cv.profile!.fullName === 'Min Namgung', 'title line skipped; 3-syllable compound surname', C.cv.profile!.fullName);
ok(convertKoreanCV('아무 내용').report.todo[0].en.startsWith('No jobs or education'), 'warns when nothing is found');
ok(romaniseName('이수희') === 'Soo-hee Lee' && romaniseName('최윤주') === 'Yoon-joo Choi', 'common passport spellings');
console.log(fail ? `${fail} failure(s)` : 'korean import: all pass');
process.exit(fail ? 1 : 0);
