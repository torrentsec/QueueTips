/**
 * Country profile for New Zealand.
 *
 * Holds the local conventions the app applies when this country is chosen: page limit,
 * what the document is called (CV or résumé), spelling, how referees are handled, work-rights
 * wording and the country-specific checks (built from ./rules.ts). CHECKED is the date the
 * advice was last reviewed against the sources in ../standards.
 */
import type { CountryProfile } from '../../types';
import { standardChecks } from './rules';

const CHECKED = '2026-12-11';
const base = { maxPages: 3, docName: 'CV', spelling: 'en-GB', short: 'New Zealand', referees: 'with-contacts' } as const;

export const nz: CountryProfile = {
  ...base,
  id: 'nz',
  name: { en: 'New Zealand', ko: '뉴질랜드' },
  adjective: 'New Zealand',
  docNameKo: 'CV',
  typicalPages: '2-3',
  dateFormat: 'Mar 2024',
  personalDetails: {
    en: 'No photo, date of birth, age, marital status, nationality, gender or family details. Name, phone, email, city and LinkedIn are enough.',
    ko: '사진, 생년월일, 나이, 결혼 여부, 국적, 성별, 가족 정보는 넣지 않습니다. 이름, 전화, 이메일, 도시, LinkedIn이면 충분합니다.',
  },
  workRights: [
    { id: 'citizen-pr', label: { en: 'New Zealand citizen or resident', ko: '뉴질랜드 시민권자 또는 영주권자(resident)' },
      template: 'Full right to work in New Zealand (no sponsorship required)',
      link: { label: { en: 'Immigration NZ: Visas', ko: '뉴질랜드 이민성: 비자' }, url: 'https://www.immigration.govt.nz/', lastChecked: CHECKED, verified: false } },
    { id: 'youth', label: { en: 'Working Holiday visa (Korea scheme)', ko: '워킹홀리데이 비자 (한국 대상 제도)' },
      template: 'Right to work in New Zealand: Working Holiday visa, valid until [DATE]',
      link: { label: { en: 'Immigration NZ: Working Holiday visas', ko: '뉴질랜드 이민성: 워킹홀리데이 비자' }, url: 'https://www.immigration.govt.nz/visas/working-holiday-visa/', lastChecked: CHECKED, verified: false } },
    { id: 'graduate', label: { en: 'Post Study Work Visa', ko: '졸업 후 취업 비자 (Post Study Work Visa)' },
      template: 'Right to work in New Zealand: Post Study Work Visa, valid until [DATE] (no sponsorship required)',
      link: { label: { en: 'Immigration NZ: Post Study Work Visa', ko: '뉴질랜드 이민성: 졸업 후 취업 비자' }, url: 'https://www.immigration.govt.nz/visas/post-study-work-visa/', lastChecked: CHECKED, verified: false } },
    { id: 'sponsorship', label: { en: 'Needs visa sponsorship', ko: '비자 스폰서십 필요' },
      template: 'Will require employer support (Accredited Employer Work Visa)',
      link: { label: { en: 'Immigration NZ: Accredited Employer Work Visa', ko: '뉴질랜드 이민성: AEWV' }, url: 'https://www.immigration.govt.nz/visas/accredited-employer-work-visa/', lastChecked: CHECKED, verified: false } },
  ],
  checks: standardChecks(base),
  coverLetter: {
    greeting: 'Kia ora [Name],', greetingUnknown: 'Dear Hiring Manager,',
    signOff: 'Ngā mihi,', signOffUnknown: 'Kind regards,', maxWords: 400,
    structure: [
      { en: 'Opening: the role you are applying for and one line on why you fit.', ko: '도입: 지원 직무와 내가 적합한 이유 한 줄.' },
      { en: 'Evidence: two or three achievements that match the job advert, with numbers.', ko: '근거: 채용공고와 맞는 성과 2~3개를 숫자와 함께.' },
      { en: 'Motivation: why this organisation, specifically.', ko: '동기: 왜 이 회사인지 구체적으로.' },
      { en: 'Close: availability, right to work, and a thank-you.', ko: '마무리: 입사 가능 시기, 근무 자격, 감사 인사.' },
    ],
    notes: { en: '"Kia ora [Name]," or "Dear [Name]," both work; "Ngā mihi," or "Kind regards," to close. Keep it to one page and warm but professional. If unsure about Māori greetings, use "Dear [Name]," and "Kind regards,".', ko: '"Kia ora [Name],"나 "Dear [Name],"로 시작하고 "Ngā mihi,"나 "Kind regards,"로 마무리합니다. 한 장 분량으로 따뜻하되 격식 있게 쓰세요. 마오리어 인사가 어색하면 "Dear [Name],"와 "Kind regards,"가 무난합니다.' },
  },
  guideNotes: [
    { en: 'Two to three pages is normal; early-career CVs can be one to two pages.', ko: '보통 2~3페이지이며, 신입·주니어는 1~2페이지도 괜찮습니다.' },
    { en: 'List two referees with contact details; they are usually phoned, so ask them first and brief them on the role.', ko: '추천인 2명의 연락처를 적으세요. 추천인에게 보통 전화로 확인하므로, 미리 동의를 받고 지원 직무를 설명해 두세요.' },
    { en: 'Use British-style spelling (-ise, -our) and state your work rights near the top.', ko: '영국식 철자(-ise, -our)를 쓰고 근무 자격은 상단에 밝히세요.' },
    { en: 'Employers value a good cultural fit and teamwork; show collaboration and a down-to-earth style.', ko: '팀워크와 조직 문화 적합성을 중요하게 봅니다. 협업 경험과 소탈한 태도를 보여 주세요.' },
  ],
  sponsorship: {
    en: 'Most work visas for migrants need an accredited employer to offer you a specific job, under the Accredited Employer Work Visa (AEWV). The employer must be accredited by Immigration New Zealand and meet requirements, so not every company can support you. Working Holiday and Post Study Work visas let you work without this employer support for a fixed period.',
    ko: '이민자 대상 취업 비자 대부분은 뉴질랜드 이민성의 인증(accreditation)을 받은 회사가 특정 직무를 제안해야 신청할 수 있습니다(AEWV). 회사가 인증과 요건을 갖춰야 하므로 모든 회사가 후원할 수 있는 것은 아닙니다. 워킹홀리데이 비자나 졸업 후 취업 비자가 있으면 일정 기간 이런 회사 지원 없이도 일할 수 있어 지원할 때 유리합니다.',
  },
  recruiterTips: [
    { en: 'Search LinkedIn for "Talent Acquisition" or "Recruiter" plus the company name, filtered to New Zealand.', ko: 'LinkedIn에서 회사명 + "Talent Acquisition" 또는 "Recruiter"를 검색하고 지역을 New Zealand로 설정하세요.' },
    { en: 'Recruitment agencies in Auckland, Wellington and Christchurch post roles regularly; follow ones who specialise in your field.', ko: '오클랜드, 웰링턴, 크라이스트처치의 리크루팅 에이전시가 공고를 꾸준히 올립니다. 내 분야 전문 리크루터를 팔로우하세요.' },
    { en: 'Keep messages short and friendly; mention your work rights up front.', ko: '메시지는 짧고 친근하게, 근무 자격을 먼저 밝히세요.' },
  ],
  outreachTone: 'warm, friendly and modest New Zealand tone; concise, no hard selling; state work rights early',
};
