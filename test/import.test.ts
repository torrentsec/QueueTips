import { convertKoreanCV } from '../src/lib/parse';
import { romaniseName } from '../src/lib/romanise';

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
ok(romaniseName('남궁민수') === 'Min-su Namgung', 'two-syllable family name', romaniseName('남궁민수'));
ok(romaniseName('Kim') === null, 'non-Hangul name ignored');
console.log(fail ? `${fail} failure(s)` : 'korean import: all pass');
process.exit(fail ? 1 : 0);
