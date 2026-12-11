/**
 * Country profile for the United Kingdom.
 *
 * Holds the local conventions the app applies when this country is chosen: page limit,
 * what the document is called (CV or résumé), spelling, how referees are handled, work-rights
 * wording and the country-specific checks (built from ./rules.ts). CHECKED is the date the
 * advice was last reviewed against the sources in ../standards.
 */
import type { CountryProfile } from '../../types';
import { standardChecks } from './rules';

const CHECKED = '2026-12-11';
const base = { maxPages: 2, docName: 'CV', spelling: 'en-GB', short: 'UK', referees: 'on-request' } as const;

export const uk: CountryProfile = {
  ...base,
  id: 'uk',
  name: { en: 'United Kingdom', ko: '영국' },
  adjective: 'UK',
  docNameKo: 'CV',
  typicalPages: '2',
  dateFormat: 'Mar 2024',
  personalDetails: {
    en: 'No photo, date of birth, age, marital status, nationality, gender or family details. Name, phone, email, city and LinkedIn are enough.',
    ko: '사진, 생년월일, 나이, 결혼 여부, 국적, 성별, 가족 정보는 넣지 않습니다. 이름, 전화, 이메일, 도시, LinkedIn이면 충분합니다.',
  },
  workRights: [
    { id: 'citizen-pr', label: { en: 'British/Irish citizen or settled status', ko: '영국·아일랜드 시민권 또는 정착 비자' },
      template: 'Full right to work in the UK (no sponsorship required)',
      link: { label: { en: 'GOV.UK: prove your right to work', ko: 'GOV.UK: 근무 자격 증명' }, url: 'https://www.gov.uk/prove-right-to-work', lastChecked: CHECKED, verified: false } },
    { id: 'youth', label: { en: 'Youth Mobility Scheme visa', ko: '청년 교류 제도(YMS) 비자' },
      template: 'Right to work in the UK: Youth Mobility Scheme visa, valid until [DATE]',
      link: { label: { en: 'GOV.UK: Youth Mobility Scheme visa', ko: 'GOV.UK: YMS 비자' }, url: 'https://www.gov.uk/youth-mobility', lastChecked: CHECKED, verified: false } },
    { id: 'graduate', label: { en: 'Graduate visa', ko: '졸업생 비자(Graduate visa)' },
      template: 'Right to work in the UK: Graduate visa, valid until [DATE] (no sponsorship required)',
      link: { label: { en: 'GOV.UK: Graduate visa', ko: 'GOV.UK: 졸업생 비자' }, url: 'https://www.gov.uk/graduate-visa', lastChecked: CHECKED, verified: false } },
    { id: 'sponsorship', label: { en: 'Needs visa sponsorship', ko: '비자 스폰서십 필요' },
      template: 'Will require Skilled Worker visa sponsorship',
      link: { label: { en: 'GOV.UK: Skilled Worker visa', ko: 'GOV.UK: 숙련 노동자 비자' }, url: 'https://www.gov.uk/skilled-worker-visa', lastChecked: CHECKED, verified: false } },
  ],
  checks: standardChecks(base),
  coverLetter: {
    greeting: 'Dear [Mr/Ms] [Surname],', greetingUnknown: 'Dear Hiring Manager,',
    signOff: 'Yours sincerely,', signOffUnknown: 'Yours faithfully,', maxWords: 400,
    structure: [
      { en: 'Opening: the role you are applying for and one line on why you fit.', ko: '도입: 지원 직무와 내가 적합한 이유 한 줄.' },
      { en: 'Evidence: two or three achievements that match the job advert, with numbers.', ko: '근거: 채용공고와 맞는 성과 2~3개를 숫자와 함께.' },
      { en: 'Motivation: why this organisation, specifically.', ko: '동기: 왜 이 회사인지 구체적으로.' },
      { en: 'Close: availability, right to work, and a thank-you.', ko: '마무리: 입사 가능 시기, 근무 자격, 감사 인사.' },
    ],
    notes: { en: 'One A4 page. "Yours sincerely" when you name the person, "Yours faithfully" after "Dear Hiring Manager".', ko: 'A4 한 장. 이름을 알면 "Yours sincerely", "Dear Hiring Manager"로 시작했다면 "Yours faithfully".' },
  },
  guideNotes: [
    { en: 'Two A4 pages is the norm; one page is fine for early-career roles.', ko: '보통 A4 2페이지이며, 경력이 짧다면 1페이지도 괜찮습니다.' },
    { en: 'Tailor each CV to the job advert and mirror its wording.', ko: '지원하는 공고마다 CV를 맞추고 공고의 표현을 반영하세요.' },
    { en: 'Many employers use competency questions: prepare STAR examples.', ko: '역량 질문이 많으니 STAR 사례를 준비하세요.' },
    { en: 'Recruitment agencies are a major route in; register with two or three that specialise in your field.', ko: '헤드헌팅 에이전시가 중요한 경로입니다. 분야 전문 에이전시 2~3곳에 등록하세요.' },
  ],
  sponsorship: {
    en: 'Most work visas need a licensed employer to sponsor you for a specific job. The employer pays fees and must be on the Home Office register of licensed sponsors, so many small companies cannot sponsor. Youth Mobility and Graduate visas let you work without sponsorship for a fixed period.',
    ko: '대부분의 취업 비자는 내무부에 등록된 "스폰서 라이선스"를 가진 회사가 특정 직무에 대해 나를 후원해야 받을 수 있습니다. 회사가 비용을 내야 하고 라이선스가 없는 작은 회사는 후원할 수 없습니다. YMS 비자나 졸업생 비자가 있으면 정해진 기간 동안 스폰서 없이 일할 수 있어 지원할 때 큰 장점이 됩니다.',
  },
  recruiterTips: [
    { en: 'Search LinkedIn for "Talent Acquisition" or "Recruiter" plus the company name, filtered to United Kingdom.', ko: 'LinkedIn에서 회사명 + "Talent Acquisition" 또는 "Recruiter"를 검색하고 지역을 United Kingdom으로 설정하세요.' },
    { en: 'Agency recruiters (e.g. in London) post roles daily; follow the ones who specialise in your field.', ko: '에이전시 리크루터가 매일 공고를 올립니다. 내 분야 전문 리크루터를 팔로우하세요.' },
    { en: 'Keep messages short and polite; mention your right-to-work status up front.', ko: '메시지는 짧고 정중하게, 근무 자격을 먼저 밝히세요.' },
  ],
  outreachTone: 'polite, understated and concise British tone; avoid hard selling; mention right-to-work status early',
};
