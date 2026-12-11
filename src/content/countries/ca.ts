/**
 * Country profile for Canada.
 *
 * Holds the local conventions the app applies when this country is chosen: page limit,
 * what the document is called (CV or résumé), spelling, how referees are handled, work-rights
 * wording and the country-specific checks (built from ./rules.ts). CHECKED is the date the
 * advice was last reviewed against the sources in ../standards.
 */
import type { CountryProfile } from '../../types';
import { standardChecks } from './rules';

const CHECKED = '2026-12-11';
const base = { maxPages: 2, docName: 'résumé', spelling: 'en-CA', short: 'Canada', referees: 'on-request' } as const;

export const ca: CountryProfile = {
  ...base,
  id: 'ca',
  name: { en: 'Canada', ko: '캐나다' },
  adjective: 'Canadian',
  docNameKo: '레쥬메',
  typicalPages: '2',
  dateFormat: 'Mar 2024',
  personalDetails: {
    en: 'No photo, date of birth, age, marital status, nationality, gender or family details. Name, phone, email, city/province and LinkedIn are enough.',
    ko: '사진, 생년월일, 나이, 결혼 여부, 국적, 성별, 가족 정보는 넣지 않습니다. 이름, 전화, 이메일, 도시/주(province), LinkedIn이면 충분합니다.',
  },
  workRights: [
    { id: 'citizen-pr', label: { en: 'Canadian citizen or permanent resident', ko: '캐나다 시민권자 또는 영주권자' },
      template: 'Legally entitled to work in Canada (no sponsorship required)',
      link: { label: { en: 'Canada.ca: Work in Canada', ko: 'Canada.ca: 캐나다에서 일하기' }, url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada.html', lastChecked: CHECKED, verified: false } },
    { id: 'youth', label: { en: 'International Experience Canada (Working Holiday)', ko: '워킹홀리데이(International Experience Canada)' },
      template: 'Legally entitled to work in Canada: International Experience Canada (Working Holiday) permit, valid until [DATE]',
      link: { label: { en: 'Canada.ca: International Experience Canada', ko: 'Canada.ca: IEC 워킹홀리데이' }, url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/work-canada/iec.html', lastChecked: CHECKED, verified: false } },
    { id: 'graduate', label: { en: 'Post-Graduation Work Permit (PGWP)', ko: '졸업 후 취업 허가(PGWP)' },
      template: 'Legally entitled to work in Canada: Post-Graduation Work Permit, valid until [DATE] (no sponsorship required)',
      link: { label: { en: 'Canada.ca: Post-Graduation Work Permit', ko: 'Canada.ca: 졸업 후 취업 허가' }, url: 'https://www.canada.ca/en/immigration-refugees-citizenship/services/study-canada/work/after-graduation.html', lastChecked: CHECKED, verified: false } },
    { id: 'sponsorship', label: { en: 'Needs employer-specific work permit (LMIA)', ko: '고용주 지정 취업 허가 필요(LMIA)' },
      template: 'Will require an employer-specific work permit (LMIA)',
      link: { label: { en: 'Canada.ca: Hire a temporary foreign worker (LMIA)', ko: 'Canada.ca: 외국인 임시 근로자 고용(LMIA)' }, url: 'https://www.canada.ca/en/employment-social-development/services/foreign-workers.html', lastChecked: CHECKED, verified: false } },
  ],
  checks: standardChecks(base),
  coverLetter: {
    greeting: 'Dear [Name],', greetingUnknown: 'Dear Hiring Manager,',
    signOff: 'Sincerely,', signOffUnknown: 'Sincerely,', maxWords: 350,
    structure: [
      { en: 'Opening: the role you are applying for and one line on why you fit.', ko: '도입: 지원 직무와 내가 적합한 이유 한 줄.' },
      { en: 'Evidence: two or three achievements that match the job posting, with numbers.', ko: '근거: 채용공고와 맞는 성과 2~3개를 숫자와 함께.' },
      { en: 'Motivation: why this organization, specifically.', ko: '동기: 왜 이 회사인지 구체적으로.' },
      { en: 'Close: availability, work authorization, and a thank-you.', ko: '마무리: 입사 가능 시기, 근무 자격, 감사 인사.' },
    ],
    notes: { en: 'One page. Polite, friendly and professional; the same "Sincerely," works whether or not you know the name.', ko: '한 장. 정중하고 친근한 전문가 어조로 쓰세요. 이름을 알든 모르든 "Sincerely,"를 씁니다.' },
  },
  guideNotes: [
    { en: 'Two pages is typical; one page is fine for early-career roles. Call it a résumé; "CV" is mostly for academic roles.', ko: '보통 2페이지이며 경력이 짧으면 1페이지도 괜찮습니다. "résumé"라고 부르세요. CV는 주로 학계용입니다.' },
    { en: 'Canadian English is close to British for -our and -re (colour, centre), but -ize is also common (organize). Pick one style and stay consistent.', ko: '캐나다 영어는 -our, -re(colour, centre)는 영국식에 가깝지만 -ize(organize)도 흔히 씁니다. 하나로 통일하세요.' },
    { en: 'Employers often prefer Canadian experience; highlight any local volunteering, co-op or contract work.', ko: '캐나다 현지 경험을 선호하는 회사가 많습니다. 현지 봉사, 코업, 계약직 경험이 있다면 강조하세요.' },
    { en: 'Many roles in Quebec and federal jobs expect French; state your French level honestly.', ko: '퀘벡이나 연방 정부 직무는 프랑스어를 요구하는 경우가 많습니다. 프랑스어 수준을 솔직히 쓰세요.' },
    { en: 'Networking and informational interviews are a common way into the hidden job market.', ko: '네트워킹과 정보 인터뷰(informational interview)가 비공개 채용으로 들어가는 흔한 방법입니다.' },
  ],
  sponsorship: {
    en: 'Many work permits are tied to one employer. For most of these, the employer first needs a Labour Market Impact Assessment (LMIA), which shows the government that no Canadian or permanent resident could fill the job. It takes time and money, so many employers avoid it. Working Holiday (IEC) and PGWP permits let you work without an LMIA.',
    ko: '많은 취업 허가는 특정 고용주에 묶여 있습니다. 이 경우 회사가 먼저 LMIA(노동시장영향평가)를 받아야 합니다. 캐나다 시민이나 영주권자 중에는 이 일을 맡을 사람이 없다는 것을 정부에 증명하는 절차입니다. 시간과 비용이 들어 꺼리는 회사가 많습니다. 워킹홀리데이(IEC)나 PGWP가 있으면 LMIA 없이 일할 수 있어 큰 장점입니다.',
  },
  recruiterTips: [
    { en: 'Search LinkedIn for "Recruiter" or "Talent Acquisition" plus the company name, filtered to Canada.', ko: 'LinkedIn에서 회사명 + "Recruiter" 또는 "Talent Acquisition"을 검색하고 지역을 Canada로 설정하세요.' },
    { en: 'Staffing agencies and the Job Bank (jobbank.gc.ca) list many roles; agencies are a common first step for newcomers.', ko: '인력 에이전시와 정부 Job Bank(jobbank.gc.ca)에 공고가 많습니다. 신규 이민자는 에이전시로 시작하는 경우가 많습니다.' },
    { en: 'Keep messages short and friendly; state your work permit status and expiry up front.', ko: '메시지는 짧고 친근하게, 취업 허가 종류와 만료일을 먼저 밝히세요.' },
  ],
  outreachTone: 'polite, friendly and professional Canadian tone; modest but clear about strengths; mention work permit status early',
};
