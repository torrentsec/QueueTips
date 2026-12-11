/**
 * Role profile for product managers.
 *
 * Says which job titles the role maps to, which CV sections come first, the keywords
 * employers scan for, the skills to suggest and the AI prompts specific to this role.
 * Built with defineRole() (./define.ts), which fills in shared defaults and localises
 * the spelling for each country.
 */
import { defineRole } from './define';
import type { CV, CheckRule } from '../../types';

const allBullets = (cv: CV): string[] => cv.experience.flatMap((e) => e.bullets);
const hasNumber = (s: string): boolean => /\d/.test(s);

const roleChecks: CheckRule[] = [
  {
    id: 'product-outcome-metrics', weight: 10,
    title: { en: 'Bullets show product outcomes with numbers', ko: '불릿에 제품 성과 수치가 있는지' },
    run: (cv) => {
      const b = allBullets(cv).filter((x) => x.trim());
      const n = b.filter(hasNumber).length;
      return {
        pass: b.length > 0 && n / b.length >= 0.6,
        fix: {
          en: 'Aim for at least 60% of bullets to state an outcome: activation, retention, conversion, revenue or NPS, not just features shipped.',
          ko: '불릿의 60% 이상에 성과(활성화율, 리텐션, 전환율, 매출, NPS 등)를 숫자로 쓰세요. 출시한 기능 나열만으로는 부족합니다.',
        },
        detail: `${n}/${b.length} bullets contain a number`,
      };
    },
  },
  {
    id: 'product-scope-ownership', weight: 7,
    title: { en: 'Ownership and scope are clear', ko: '담당 범위와 오너십이 드러나는지' },
    run: (cv) => {
      const re = /\b(owned|led|launched|defined|prioriti[sz]ed|shipped|roadmap|discovery|a\/b|experiment)/i;
      const hit = allBullets(cv).some((x) => re.test(x));
      return {
        pass: hit,
        fix: {
          en: 'Show what you owned: roadmap, discovery, prioritisation, experiments or launches. Use "Owned", "Defined" or "Launched" rather than "Supported".',
          ko: '로드맵, 디스커버리, 우선순위 결정, 실험, 출시 등 직접 오너십을 가진 일을 쓰세요. "Supported"보다 "Owned", "Defined", "Launched"가 좋습니다.',
        },
      };
    },
  },
  {
    id: 'product-team-context', weight: 5,
    title: { en: 'Team and stakeholder context stated', ko: '팀 규모와 이해관계자 맥락' },
    run: (cv) => {
      const re = /\b(engineers?|designers?|stakeholders?|team of|squad|cross-functional|users?|customers?)\b/i;
      const hit = allBullets(cv).some((x) => re.test(x)) || cv.experience.some((e) => re.test(e.employerNote));
      return {
        pass: hit,
        fix: {
          en: 'Mention who you worked with (engineers, designers, stakeholders) and the size of the user base or team.',
          ko: '함께 일한 사람(개발자, 디자이너, 이해관계자)과 사용자 규모 또는 팀 규모를 한 번은 언급하세요.',
        },
      };
    },
  },
];

export const product = defineRole({
  id: 'product',
  label: { en: 'Product manager', ko: '프로덕트 매니저 (PM)' },
  ukTitles: ['Product Manager', 'Associate Product Manager', 'Senior Product Manager', 'Group Product Manager', 'Product Owner', 'Head of Product', 'Technical Product Manager'],
  sectionOrder: ['profile', 'experience', 'skills', 'education', 'extras'],
  placeholders: {
    headline: 'e.g. Product Manager with 5 years in fintech and mobile apps',
    summary: 'Two to four sentences: product area, scale of users or revenue, one headline outcome, and the product role you want in the UK.',
    jobTitle: 'e.g. Senior Product Manager',
    employer: 'e.g. Kakao Bank',
    skills: 'e.g. Product discovery, Roadmapping, SQL, A/B testing, Jira, Amplitude',
    bullets: 'Owned X for N users, shipped Y, lifting retention by 12%',
  },
  titleMap: [
    { ko: '사원', uk: 'Associate Product Manager', note: 'entry level, 0-2 yrs' },
    { ko: '주임', uk: 'Product Analyst / APM', note: '2-3 yrs' },
    { ko: '대리', uk: 'Product Manager', note: '3-5 yrs, owns a feature area' },
    { ko: '과장', uk: 'Senior Product Manager', note: '5-8 yrs, owns a product' },
    { ko: '차장', uk: 'Group / Lead Product Manager', note: '8-12 yrs, manages PMs' },
    { ko: '팀장', uk: 'Principal Product Manager / Product Lead', note: 'leads a product team' },
    { ko: '부장', uk: 'Director of Product', note: 'multiple teams' },
    { ko: '임원', uk: 'VP Product / CPO', note: 'executive' },
  ],
  profileGuidance: {
    en: 'Write 3-4 lines in the third person: product domain and years, the scale you worked at (users, revenue), one outcome with a number, and the type of product role you want in the UK. Avoid listing buzzwords such as "passionate" or "visionary".',
    ko: '"I" 없이 3~4줄로 쓰세요: 제품 도메인과 경력 연수, 다룬 규모(사용자 수, 매출), 숫자가 있는 성과 한 가지, 영국에서 원하는 PM 직무. "passionate", "visionary" 같은 수식어는 피하세요.',
  },
  exampleProfiles: [
    'Product Manager with five years in Korean fintech, owning the onboarding and payments journeys of an app with 3.2m monthly users. Lifted activation from 41% to 58% through a redesigned KYC flow and a structured experimentation programme. Seeking a Senior Product Manager role in a UK payments or banking product team.',
    'Product Manager with four years in B2B SaaS, working with a squad of eight engineers and designers. Defined and launched a self-serve billing module that added £1.4m ARR and cut support tickets by 27%. Looking to bring data-led discovery and roadmap ownership to a UK scale-up.',
  ],
  skillsTaxonomy: [
    { name: 'Product craft', items: ['Product discovery', 'Roadmapping', 'Prioritisation (RICE)', 'PRDs and user stories', 'Go-to-market', 'Pricing', 'OKRs'] },
    { name: 'Data and experimentation', items: ['SQL', 'A/B testing', 'Funnel analysis', 'Cohort analysis', 'Amplitude', 'Mixpanel', 'Looker', 'Google Analytics'] },
    { name: 'Tools', items: ['Jira', 'Confluence', 'Figma', 'Productboard', 'Notion', 'Miro', 'Linear'] },
    { name: 'Ways of working', items: ['Agile / Scrum', 'Kanban', 'Dual-track discovery', 'Stakeholder management', 'User interviews', 'Cross-functional leadership'] },
  ],
  ukKeywords: ['product discovery', 'product roadmap', 'stakeholder management', 'data-driven', 'customer-centric', 'cross-functional', 'agile', 'user research', 'A/B testing', 'go-to-market', 'OKRs', 'prioritisation', 'MVP', 'product strategy', 'KPIs', 'user stories', 'continuous discovery'],
  actionVerbs: ['Owned', 'Defined', 'Launched', 'Prioritised', 'Shipped', 'Validated', 'Drove', 'Scaled', 'Aligned', 'Experimented', 'Redesigned', 'Introduced', 'Negotiated', 'Grew', 'Reduced', 'Mentored'],
  metrics: ['activation rate %', 'retention / churn %', 'conversion rate %', 'NPS or CSAT', 'ARR / revenue (£)', 'monthly active users', 'time to launch', 'support tickets reduced %', 'experiment win rate', 'team size'],
  bulletPairs: [
    { before: '신규 앱 기획 및 출시 담당', after: 'Defined and launched a mobile savings product for 1.2m users, reaching 180k sign-ups in the first quarter' },
    { before: '개발팀과 요구사항 조율', after: 'Led sprint planning with 8 engineers and 2 designers, raising on-time delivery from 60% to 90%' },
    { before: '사용자 데이터 분석 및 개선안 도출', after: 'Ran 14 A/B tests on the checkout flow, lifting conversion by 9% and adding £600k annual revenue' },
    { before: '고객 불만 접수 및 서비스 개선', after: 'Interviewed 30 users and rebuilt the returns journey, cutting support tickets by 27% and lifting NPS from 31 to 44' },
  ],
  roleChecks,
  guideNotes: [
    { en: 'UK PM interviews usually include a product sense or product design case, an execution or metrics case and a stakeholder or behavioural round. Practise structuring answers out loud.', ko: '영국 PM 면접은 보통 제품 감각(설계) 케이스, 실행·지표 케이스, 이해관계자·행동 질문으로 구성됩니다. 소리 내어 답변 구조를 연습하세요.' },
    { en: 'Expect a take-home task or presentation: a short strategy, roadmap or teardown. Keep it focused and state your assumptions clearly.', ko: '과제 또는 발표(전략, 로드맵, 서비스 분석)가 나오는 경우가 많습니다. 범위를 좁히고 가정을 분명히 밝히세요.' },
    { en: 'Korean titles such as 기획자 or 서비스기획 can be read as business analyst or project coordinator. Use "Product Manager" only where you owned outcomes, and explain scope in the bullets.', ko: '"기획자", "서비스기획" 같은 직함은 영국에서 BA나 프로젝트 코디네이터로 읽힐 수 있습니다. 결과에 책임진 경우에만 "Product Manager"를 쓰고, 불릿에서 범위를 설명하세요.' },
    { en: 'Many UK PM roles are in scale-ups and fintech; mention domain knowledge and any regulation you know (FCA, GDPR) when relevant.', ko: '영국 PM 포지션은 스케일업과 핀테크가 많습니다. 관련되면 도메인 지식과 규제(FCA, GDPR) 경험을 언급하세요.' },
  ],
  recommendedTemplates: ['modern', 'consultant', 'compact'],
  sample: {
    profile: {
      fullName: 'Cheol-soo Kim', headline: 'Product Manager, Fintech and Mobile', email: 'cheolsoo.kim@example.com', phone: '+44 7700 900231',
      location: 'London', linkedin: 'linkedin.com/in/cheolsookim', rightToWork: 'Skilled Worker visa eligible; sponsorship required',
      summary: 'Product Manager with five years in Korean fintech, owning onboarding and savings journeys for an app with 3.2m monthly users. Lifted activation from 41% to 58% and added £600k annual revenue through structured experimentation. Seeking a Senior Product Manager role in a UK banking or payments team.',
      portfolio: 'cheolsookim.example.com',
    },
    experience: [
      { id: 'p1', title: 'Product Manager', employer: 'Hana Digital Bank', employerNote: 'Korean digital bank, 3.2m monthly users', location: 'Seoul, South Korea', start: 'Jan 2022', end: 'Present',
        bullets: ['Owned the onboarding and KYC journey, lifting activation from 41% to 58% within two quarters', 'Ran 14 A/B tests on the savings flow, adding £600k annual revenue', 'Led a squad of 8 engineers and 2 designers, raising on-time delivery from 60% to 90%', 'Interviewed 30 users to rebuild the returns journey, cutting support tickets by 27%'] },
      { id: 'p2', title: 'Associate Product Manager', employer: 'Naru Commerce', employerNote: 'E-commerce marketplace, 400 staff', location: 'Seoul, South Korea', start: 'Mar 2019', end: 'Dec 2021',
        bullets: ['Launched a wishlist feature used by 22% of monthly users within 3 months', 'Defined the checkout roadmap with 5 stakeholders, reducing cart abandonment by 8%', 'Built a weekly KPI dashboard in Looker, replacing 4 manual reports'] },
    ],
    education: [{ id: 'e1', qualification: 'BSc equivalent, Business Administration', institution: 'Yonsei University', location: 'Seoul, South Korea', start: '2013', end: '2019', details: 'Includes 12 months at the University of Manchester (exchange)' }],
    skills: ['Product discovery', 'Roadmapping', 'A/B testing', 'SQL', 'Amplitude', 'Looker', 'Jira', 'Figma', 'Agile / Scrum', 'Stakeholder management', 'Korean (native)', 'English (fluent)'],
    extras: { languages: 'Korean (native), English (fluent, IELTS 7.5)', certifications: 'Certified Scrum Product Owner (CSPO)', interests: 'Climbing, indie games', references: 'Available on request' },
  },
}, [
  {
    id: 'product-prd-bullets', section: 'experience',
    title: { en: 'Turn a feature launch into outcome bullets', ko: '기능 출시 경험을 성과 불릿으로 바꾸기' },
    explain: {
      en: 'Converts a launch description into UK-style outcome bullets.',
      ko: '한국식 "~기능 기획 및 출시" 설명을 영국식 성과 중심 불릿으로 바꿔 줍니다. 사용자 수, 전환율 같은 숫자를 아는 만큼 입력하세요.',
    },
    input: { en: 'Describe one launch: problem, what you built, numbers you know (Korean is fine)', ko: '출시 하나를 설명하세요: 문제, 만든 것, 아는 숫자 (한국어 가능)' },
    build: (cv, input) => [
      'Rewrite the product launch below as 3 CV bullets for a UK Product Manager application. UK English, no first person, each bullet starts with a past-tense action verb.',
      'Show problem, action and measurable outcome. Use only facts I give; mark any missing number as [NUMBER] and never invent figures.',
      `Current job title: ${cv.experience[0]?.title || '[JOB TITLE]'} at ${cv.experience[0]?.employer || '[EMPLOYER]'}.`,
      `Launch description:\n${input || '[DESCRIBE THE LAUNCH]'}`,
    ].join('\n'),
  },
  {
    id: 'product-case-story', section: 'general',
    title: { en: 'Prepare a product story for interviews', ko: '면접용 제품 스토리 준비' },
    explain: {
      en: 'Builds a STAR-style product story from your CV for product-sense and behavioural rounds.',
      ko: 'CV 경력을 바탕으로 제품 감각·행동 면접에서 쓸 STAR 구조의 이야기를 만듭니다. 가장 자랑스러운 프로젝트를 골라 적어 주세요.',
    },
    input: { en: 'Which project or decision do you want to prepare?', ko: '어떤 프로젝트나 의사결정을 준비하고 싶나요?' },
    build: (cv, input) => [
      'Act as a UK product hiring manager. Using only the CV facts below, draft a 2-minute spoken answer (about 280 words) in STAR format for a product interview, in UK English.',
      'Include the user problem, the options considered, the trade-off made, and the measured result. Mark gaps as [DETAIL NEEDED]; do not invent facts.',
      `Project to cover: ${input || '[PROJECT]'}`,
      `Experience:\n${cv.experience.map((e) => `${e.title}, ${e.employer}: ${e.bullets.join('; ')}`).join('\n') || '[EXPERIENCE]'}`,
    ].join('\n'),
  },
]);
