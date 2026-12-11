/**
 * Country profile for the United States.
 *
 * Holds the local conventions the app applies when this country is chosen: page limit,
 * what the document is called (CV or résumé), spelling, how referees are handled, work-rights
 * wording and the country-specific checks (built from ./rules.ts). CHECKED is the date the
 * advice was last reviewed against the sources in ../standards.
 */
import type { CountryProfile } from '../../types';
import { standardChecks } from './rules';

const CHECKED = '2026-12-11';
const base = { maxPages: 2, docName: 'résumé', spelling: 'en-US', short: 'US', referees: 'omit' } as const;

export const us: CountryProfile = {
  ...base,
  id: 'us',
  name: { en: 'United States', ko: '미국' },
  adjective: 'US',
  docNameKo: '레쥬메',
  typicalPages: '1-2',
  dateFormat: 'Mar 2024',
  personalDetails: {
    en: 'No photo, date of birth, age, marital status, nationality, gender or family details. US employers must avoid discrimination, so these can hurt you. Name, phone, email, city/state and LinkedIn are enough.',
    ko: '사진, 생년월일, 나이, 결혼 여부, 국적, 성별, 가족 정보는 넣지 않습니다. 미국은 차별 금지 규정이 엄격해서 오히려 불리할 수 있습니다. 이름, 전화, 이메일, 도시/주, LinkedIn이면 충분합니다.',
  },
  workRights: [
    { id: 'citizen-pr', label: { en: 'US citizen or permanent resident (green card)', ko: '미국 시민권자 또는 영주권자(그린카드)' },
      template: 'Authorized to work in the US (no sponsorship required)',
      link: { label: { en: 'USCIS: Green card', ko: 'USCIS: 영주권(그린카드)' }, url: 'https://www.uscis.gov/green-card', lastChecked: CHECKED, verified: false } },
    { id: 'youth', label: { en: 'J-1 exchange visitor (intern or trainee)', ko: 'J-1 교환방문 비자(인턴·트레이니)' },
      template: 'Authorized to work in the US: J-1 exchange visitor (intern/trainee), valid until [DATE]',
      link: { label: { en: 'J-1 Visa: Exchange visitor program', ko: 'J-1 비자: 교환방문 프로그램' }, url: 'https://j1visa.state.gov/', lastChecked: CHECKED, verified: false } },
    { id: 'graduate', label: { en: 'F-1 OPT / STEM OPT (US graduates)', ko: 'F-1 OPT / STEM OPT(미국 대학 졸업생)' },
      template: 'Authorized to work in the US: F-1 OPT, valid until [DATE]',
      link: { label: { en: 'USCIS: Students and Employment', ko: 'USCIS: 학생과 취업' }, url: 'https://www.uscis.gov/working-in-the-united-states/students-and-exchange-visitors', lastChecked: CHECKED, verified: false } },
    { id: 'sponsorship', label: { en: 'Needs visa sponsorship (H-1B)', ko: '비자 스폰서십 필요(H-1B)' },
      template: 'Will require H-1B visa sponsorship',
      link: { label: { en: 'USCIS: H-1B specialty occupations', ko: 'USCIS: H-1B 전문직 비자' }, url: 'https://www.uscis.gov/working-in-the-united-states/h-1b-specialty-occupations', lastChecked: CHECKED, verified: false } },
  ],
  checks: standardChecks(base),
  coverLetter: {
    greeting: 'Dear [Name],', greetingUnknown: 'Dear Hiring Manager,',
    signOff: 'Sincerely,', signOffUnknown: 'Sincerely,', maxWords: 300,
    structure: [
      { en: 'Opening: the role you are applying for and one line on why you fit.', ko: '도입: 지원 직무와 내가 적합한 이유 한 줄.' },
      { en: 'Evidence: two or three achievements that match the job posting, with numbers.', ko: '근거: 채용공고와 맞는 성과 2~3개를 숫자와 함께.' },
      { en: 'Motivation: why this company, specifically.', ko: '동기: 왜 이 회사인지 구체적으로.' },
      { en: 'Close: availability, work authorization, and a thank-you.', ko: '마무리: 입사 가능 시기, 근무 자격, 감사 인사.' },
    ],
    notes: { en: 'One page, about 300 words. US letters are more confident and direct than British ones; say clearly what you will deliver.', ko: '한 장, 300단어 안팎. 영국보다 자신감 있고 직접적인 어조가 자연스럽습니다. 내가 무엇을 해낼 수 있는지 분명히 쓰세요.' },
  },
  guideNotes: [
    { en: 'One page is the norm for early-career; two pages are fine with 10+ years of relevant experience.', ko: '경력이 짧으면 1페이지가 기본이고, 관련 경력이 10년 이상이면 2페이지도 괜찮습니다.' },
    { en: 'Call it a résumé, not a CV. In the US, "CV" usually means an academic document.', ko: '"CV"가 아니라 "résumé"라고 부르세요. 미국에서 CV는 보통 학계용 문서를 뜻합니다.' },
    { en: 'Use US Letter paper size and US spelling; leave out references entirely.', ko: '용지는 US Letter, 철자는 미국식으로 하고 추천인 문구는 아예 빼세요.' },
    { en: 'Many companies filter résumés with applicant tracking systems (ATS): use plain formatting and keywords from the posting.', ko: '많은 회사가 ATS로 이력서를 먼저 거릅니다. 단순한 서식과 공고의 키워드를 쓰세요.' },
    { en: 'Referrals and networking carry a lot of weight; ask contacts for an internal referral.', ko: '추천(referral)과 네트워킹의 비중이 큽니다. 지인을 통해 내부 추천을 요청해 보세요.' },
  ],
  sponsorship: {
    en: 'The most common route is the H-1B visa, where an employer sponsors you for a specialty-occupation job. There is an annual cap and a lottery, so even a qualified candidate may not be selected; many employers do not sponsor at all. Status such as F-1 OPT lets you work first and gives more chances at the lottery.',
    ko: '가장 흔한 방법은 회사가 전문직 일자리로 나를 후원하는 H-1B 비자입니다. 매년 발급 건수에 상한(cap)이 있어 신청자 중 추첨(lottery)으로 뽑기 때문에, 자격이 충분해도 떨어질 수 있습니다. 스폰서십을 아예 하지 않는 회사도 많습니다. F-1 OPT로 먼저 일하면서 추첨에 여러 번 도전하는 경우가 많습니다.',
  },
  recruiterTips: [
    { en: 'Search LinkedIn for "Recruiter" or "Talent Acquisition" plus the company name, filtered to United States.', ko: 'LinkedIn에서 회사명 + "Recruiter" 또는 "Talent Acquisition"을 검색하고 지역을 United States로 설정하세요.' },
    { en: 'Ask for a short informational chat (15 minutes) with someone in the team; referrals often beat cold applications.', ko: '팀 구성원에게 15분 정도 짧은 대화(informational chat)를 요청해 보세요. 콜드 지원보다 추천이 훨씬 유리합니다.' },
    { en: 'Keep messages short and say your work authorization and sponsorship needs honestly but briefly.', ko: '메시지는 짧게 쓰고, 근무 자격과 스폰서십 필요 여부는 솔직하되 간단히 밝히세요.' },
  ],
  outreachTone: 'confident, direct and friendly American tone; lead with value and concrete results; state work authorization briefly',
};
