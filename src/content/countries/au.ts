/**
 * Country profile for Australia.
 *
 * Holds the local conventions the app applies when this country is chosen: page limit,
 * what the document is called (CV or résumé), spelling, how referees are handled, work-rights
 * wording and the country-specific checks (built from ./rules.ts). CHECKED is the date the
 * advice was last reviewed against the sources in ../standards.
 */
import type { CountryProfile } from '../../types';
import { standardChecks } from './rules';

const CHECKED = '2026-12-11';
const base = { maxPages: 3, docName: 'résumé', spelling: 'en-GB', short: 'Australia', referees: 'with-contacts' } as const;

export const au: CountryProfile = {
  ...base,
  id: 'au',
  name: { en: 'Australia', ko: '호주' },
  adjective: 'Australian',
  docNameKo: '레쥬메',
  typicalPages: '2-3',
  dateFormat: 'Mar 2024',
  personalDetails: {
    en: 'No photo, date of birth, age, marital status, nationality, gender or family details. Name, phone, email, suburb/city and LinkedIn are enough.',
    ko: '사진, 생년월일, 나이, 결혼 여부, 국적, 성별, 가족 정보는 넣지 않습니다. 이름, 전화, 이메일, 거주 지역(도시), LinkedIn이면 충분합니다.',
  },
  workRights: [
    { id: 'citizen-pr', label: { en: 'Australian citizen or permanent resident', ko: '호주 시민권자 또는 영주권자' },
      template: 'Full work rights in Australia (no sponsorship required)',
      link: { label: { en: 'Home Affairs: Visas and work rights', ko: '호주 내무부: 비자 및 근무 자격' }, url: 'https://immi.homeaffairs.gov.au/', lastChecked: CHECKED, verified: false } },
    { id: 'youth', label: { en: 'Working Holiday visa (subclass 417)', ko: '워킹홀리데이 비자 (subclass 417)' },
      template: 'Work rights in Australia: Working Holiday visa (subclass 417), valid until [DATE]',
      link: { label: { en: 'Home Affairs: Working Holiday visa (subclass 417)', ko: '호주 내무부: 워킹홀리데이 비자(417)' }, url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/work-holiday-417', lastChecked: CHECKED, verified: false } },
    { id: 'graduate', label: { en: 'Temporary Graduate visa (subclass 485)', ko: '졸업생 임시 비자 (subclass 485)' },
      template: 'Work rights in Australia: Temporary Graduate visa (subclass 485), valid until [DATE] (no sponsorship required)',
      link: { label: { en: 'Home Affairs: Temporary Graduate visa (subclass 485)', ko: '호주 내무부: 졸업생 임시 비자(485)' }, url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/temporary-graduate-485', lastChecked: CHECKED, verified: false } },
    { id: 'sponsorship', label: { en: 'Needs visa sponsorship', ko: '비자 스폰서십 필요' },
      template: 'Will require employer sponsorship (Skills in Demand visa, subclass 482)',
      link: { label: { en: 'Home Affairs: Skills in Demand visa (subclass 482)', ko: '호주 내무부: Skills in Demand 비자(482)' }, url: 'https://immi.homeaffairs.gov.au/visas/getting-a-visa/visa-listing/skills-in-demand-482', lastChecked: CHECKED, verified: false } },
  ],
  checks: standardChecks(base),
  coverLetter: {
    greeting: 'Dear [Name],', greetingUnknown: 'Dear Hiring Manager,',
    signOff: 'Kind regards,', signOffUnknown: 'Kind regards,', maxWords: 400,
    structure: [
      { en: 'Opening: the role you are applying for and one line on why you fit.', ko: '도입: 지원 직무와 내가 적합한 이유 한 줄.' },
      { en: 'Evidence: two or three achievements that match the job advert, with numbers.', ko: '근거: 채용공고와 맞는 성과 2~3개를 숫자와 함께.' },
      { en: 'Motivation: why this organisation, specifically.', ko: '동기: 왜 이 회사인지 구체적으로.' },
      { en: 'Close: availability, work rights, and a thank-you.', ko: '마무리: 입사 가능 시기, 근무 자격, 감사 인사.' },
    ],
    notes: { en: 'One page. Use the same sign-off whether or not you know the name. Keep the tone friendly and direct.', ko: '한 장 분량. 이름을 알든 모르든 "Kind regards,"를 쓰면 됩니다. 친근하고 직접적인 어조가 잘 맞습니다.' },
  },
  guideNotes: [
    { en: 'Two to three pages is normal; three is accepted for senior roles, and one to two for early-career.', ko: '보통 2~3페이지입니다. 3페이지는 시니어 직무에서 허용되고, 신입·주니어는 1~2페이지면 충분합니다.' },
    { en: 'Public-sector and government jobs often ask for written responses to selection criteria, in addition to the résumé.', ko: '공공기관·정부 기관 공고는 résumé 외에 "selection criteria"(선발 기준)별 서면 답변을 요구하는 경우가 많습니다.' },
    { en: 'List two referees with title, organisation, phone and email; ask them first.', ko: '추천인 2명의 직함, 회사, 전화, 이메일을 적고, 사전에 동의를 받으세요.' },
    { en: 'Use Australian spelling (-ise, -our) and put work rights near the top.', ko: '호주식(영국식) 철자(-ise, -our)를 쓰고 근무 자격은 상단에 밝히세요.' },
  ],
  sponsorship: {
    en: 'Most employer-sponsored work needs an approved employer to nominate you for a specific job, for example under the Skills in Demand visa (subclass 482). The employer pays fees and must meet requirements, so many smaller companies do not sponsor. The Working Holiday and Temporary Graduate visas let you work without sponsorship for a fixed period.',
    ko: '회사 후원 취업 비자(예: Skills in Demand 비자, subclass 482)는 승인된 회사가 특정 직무에 대해 나를 지명(nominate)해야 받을 수 있습니다. 회사가 비용을 내고 요건을 갖춰야 해서, 규모가 작은 회사는 후원하지 않는 경우가 많습니다. 워킹홀리데이 비자나 졸업생 임시 비자(485)가 있으면 일정 기간 스폰서 없이 일할 수 있어 지원할 때 유리합니다.',
  },
  recruiterTips: [
    { en: 'Search LinkedIn for "Talent Acquisition" or "Recruiter" plus the company name, filtered to Australia.', ko: 'LinkedIn에서 회사명 + "Talent Acquisition" 또는 "Recruiter"를 검색하고 지역을 Australia로 설정하세요.' },
    { en: 'Recruitment agencies (Sydney, Melbourne, Brisbane) post roles daily; follow ones who specialise in your field.', ko: '시드니, 멜버른, 브리즈번의 리크루팅 에이전시는 공고를 자주 올립니다. 내 분야 전문 리크루터를 팔로우하세요.' },
    { en: 'Keep messages short and friendly; state your work rights up front.', ko: '메시지는 짧고 친근하게, 근무 자격을 먼저 밝히세요.' },
  ],
  outreachTone: 'friendly, direct and down-to-earth Australian tone; concise, no hard selling; state work rights early',
};
