/**
 * Role profile for management consultants.
 *
 * Says which job titles the role maps to, which CV sections come first, the keywords
 * employers scan for, the skills to suggest and the AI prompts specific to this role.
 * Built with defineRole() (./define.ts), which fills in shared defaults and localises
 * the spelling for each country.
 */
import { defineRole } from './define';
import type { CV } from '../../types';

const BIG_NAMES = /\b(samsung|lg|hyundai|kia|sk|lotte|posco|hanwha|kakao|naver|coupang)\b/i;
const allBullets = (cv: CV): string[] => cv.experience.flatMap((e) => e.bullets);
const hasNumber = (s: string): boolean => /\d/.test(s);

export const mgmtConsultant = defineRole({
  id: 'mgmt-consultant',
  label: { en: 'Management consultant', ko: '경영 컨설턴트' },
  ukTitles: ['Analyst', 'Consultant', 'Senior Consultant', 'Associate Consultant', 'Engagement Manager', 'Strategy Analyst', 'Business Analyst', 'Principal'],
  sectionOrder: ['profile', 'experience', 'education', 'skills', 'extras'],
  placeholders: {
    headline: 'e.g. Strategy consultant with 5 years advising consumer and retail clients',
    summary: 'Two to four sentences: sectors and engagement types, the biggest client outcome you drove (with a number), and the UK role you want.',
    jobTitle: 'e.g. Senior Consultant',
    employer: 'e.g. Boutique strategy consultancy (Seoul)',
    skills: 'e.g. Market sizing, Financial modelling, Stakeholder management, PowerPoint, Excel',
    bullets: 'Start with a verb, name the client by sector and add the result: Led a 12-week pricing review for a retail client, lifting margin by 3.2pp',
  },
  titleMap: [
    { ko: '사원 / 애널리스트', uk: 'Analyst / Business Analyst', note: '0-2 yrs, entry level' },
    { ko: '컨설턴트', uk: 'Consultant', note: '2-4 yrs' },
    { ko: '시니어 컨설턴트', uk: 'Senior Consultant', note: '4-6 yrs' },
    { ko: '매니저 / 과장', uk: 'Engagement Manager', note: 'runs workstreams or projects, 6-9 yrs' },
    { ko: '시니어 매니저 / 차장', uk: 'Associate Principal / Senior Manager', note: '9-12 yrs' },
    { ko: '프린시펄 / 부장', uk: 'Principal / Associate Partner', note: 'leads client relationships' },
    { ko: '파트너 / 임원', uk: 'Partner / Director', note: 'firm leadership; avoid translating literally' },
  ],
  profileGuidance: {
    en: 'Write 3-4 lines in the third person without "I": years of consulting, two or three sectors, one headline client outcome with a number, and the type of work you want in the UK. Anonymise clients by sector.',
    ko: '"I" 없이 3~4줄로 쓰세요: 컨설팅 경력 연수, 주요 산업 두세 개, 숫자가 들어간 대표 성과 하나, 영국에서 하고 싶은 업무. 고객사는 실명 대신 산업으로 표기하세요.',
  },
  exampleProfiles: [
    'Strategy consultant with five years advising consumer, retail and e-commerce clients across Asia. Led pricing and market-entry workstreams that added £14m of annual revenue for clients. Seeking a Senior Consultant role at a UK strategy firm working on Asia-Europe expansion.',
    'Operations-focused management consultant with four years in cost transformation for manufacturing and logistics clients. Identified £8.5m of savings across three programmes and managed a team of four analysts. Strong Excel modelling and C-suite presentation skills; bilingual Korean and English.',
  ],
  skillsTaxonomy: [
    { name: 'Consulting methods', items: ['Hypothesis-driven problem solving', 'Market sizing', 'Due diligence', 'Business case development', 'Process mapping', 'Benchmarking', 'Workshop facilitation'] },
    { name: 'Sectors', items: ['Retail & consumer', 'Financial services', 'Manufacturing', 'Healthcare', 'Energy', 'Public sector', 'Technology'] },
    { name: 'Analytical tools', items: ['Excel (advanced modelling)', 'PowerPoint', 'Tableau', 'Power BI', 'SQL', 'Alteryx', 'Python (basic)'] },
    { name: 'Languages', items: ['Korean (native)', 'Mandarin (basic)', 'Japanese (conversational)'] },
  ],
  ukKeywords: ['stakeholder management', 'client-facing', 'problem structuring', 'business case', 'commercial awareness', 'strategic analysis', 'market entry', 'cost transformation', 'due diligence', 'C-suite', 'workstream', 'insight-led recommendations', 'change management', 'financial modelling', 'engagement', 'operating model'],
  actionVerbs: ['Led', 'Advised', 'Structured', 'Analysed', 'Developed', 'Presented', 'Identified', 'Recommended', 'Delivered', 'Designed', 'Facilitated', 'Modelled', 'Negotiated', 'Quantified', 'Managed'],
  metrics: ['£ revenue uplift for the client', '£ cost savings identified or delivered', 'margin improvement (pp)', 'engagement length (weeks)', 'team size managed', 'number of stakeholders or workshops', 'market size (£bn)', 'time to decision or delivery'],
  bulletPairs: [
    { before: '고객사 시장 진입 전략 수립 담당', after: 'Led a 10-week market-entry study for a European consumer goods client, sizing a £220m opportunity and shaping a three-country launch plan' },
    { before: '비용 절감 프로젝트 참여', after: 'Identified £6.4m of annual procurement savings across 120 suppliers for a manufacturing client, 85% of which was implemented within a year' },
    { before: '경영진 보고용 자료 작성', after: 'Built and presented a steering-committee deck to 8 C-suite stakeholders, securing approval for a £3m transformation budget' },
    { before: '신입 컨설턴트 멘토링', after: 'Coached 3 junior analysts on modelling and storyline, reducing deck review cycles from five rounds to two' },
  ],
  roleChecks: [
    {
      id: 'mgmt-consultant-quantified-outcomes', weight: 10,
      title: { en: 'Client outcomes are quantified', ko: '고객 성과가 숫자로 제시됨' },
      run: (cv) => {
        const b = allBullets(cv);
        const n = b.filter(hasNumber).length;
        return {
          pass: b.length > 0 && n / b.length >= 0.6,
          fix: { en: 'Add £, % or time figures to at least 60% of bullets: client impact is what consulting recruiters scan for.', ko: '불릿의 60% 이상에 £, %, 기간 같은 숫자를 넣으세요. 컨설팅 채용 담당자는 고객에게 준 성과를 가장 먼저 봅니다.' },
          detail: `${n} of ${b.length} bullets contain a number`,
        };
      },
    },
    {
      id: 'mgmt-consultant-anonymised-clients', weight: 8,
      title: { en: 'Clients are anonymised by sector', ko: '고객사를 산업 단위로 익명 처리' },
      run: (cv) => {
        const hits = allBullets(cv).filter((x) => BIG_NAMES.test(x));
        return {
          pass: hits.length === 0,
          fix: { en: 'Replace client names with a description such as "a Korean consumer electronics group". UK firms expect client confidentiality.', ko: '고객사 이름 대신 "한국의 대형 전자 기업"처럼 설명으로 바꾸세요. 영국 컨설팅 업계는 고객 비밀유지를 중요하게 봅니다.' },
          detail: hits.length ? `Named clients found in ${hits.length} bullet(s)` : undefined,
        };
      },
    },
    {
      id: 'mgmt-consultant-engagement-scope', weight: 6,
      title: { en: 'Engagement scope or team size shown', ko: '프로젝트 규모 또는 팀 규모 명시' },
      run: (cv) => {
        const re = /\b(team of|weeks?|months?|workstream|engagement|stakeholders?|analysts?)\b/i;
        return {
          pass: allBullets(cv).some((x) => re.test(x)),
          fix: { en: 'Mention engagement length, workstreams or team size in at least one bullet per role to show your level of responsibility.', ko: '각 직무에서 프로젝트 기간, 워크스트림, 팀 규모를 한 번 이상 적어 책임 수준을 보여주세요.' },
        };
      },
    },
  ],
  guideNotes: [
    { en: 'Expect case interviews at strategy firms: practise structuring, market sizing and mental maths aloud, and be ready for a written or Excel exercise too.', ko: '전략 컨설팅 펌은 케이스 인터뷰를 봅니다. 문제 구조화, 시장 규모 추정, 암산을 소리 내어 연습하고 엑셀이나 작성형 과제도 대비하세요.' },
    { en: 'Big firms (MBB, Big Four, Accenture) often use online tests and assessment days; apply early and through the graduate or experienced-hire portal.', ko: 'MBB, 빅4, 액센츄어 등은 온라인 테스트와 어세스먼트 데이를 둡니다. 신입/경력 채용 포털로 일찍 지원하세요.' },
    { en: 'Anonymise clients and keep your CV to one page for early-career or two pages for experienced hires.', ko: '고객사는 익명으로 쓰고, 주니어는 1페이지, 경력직은 최대 2페이지로 정리하세요.' },
    { en: 'Show UK or European relevance: Asia-Europe expansion, English-language delivery and any UK-recognised qualifications such as an MBA or ACA.', ko: '영국/유럽과의 접점을 보여주세요: 아시아-유럽 확장 경험, 영어 업무 경험, MBA나 ACA 같은 인정받는 자격 등.' },
  ],
  recommendedTemplates: ['consultant', 'classic', 'compact'],
  sample: {
    profile: {
      fullName: 'Gil-dong Hong', headline: 'Senior Consultant, Strategy & Operations', email: 'gildong.hong@example.com', phone: '+44 7700 900231',
      location: 'London', linkedin: 'linkedin.com/in/gildonghong', rightToWork: 'Skilled Worker visa eligible; Graduate visa until 2027',
      summary: 'Strategy consultant with five years advising consumer, retail and logistics clients across Asia. Led pricing and cost workstreams worth £14m in annual client impact. Seeking a Senior Consultant role at a UK firm working on Asia-Europe growth.',
    },
    experience: [
      { id: 'mc1', title: 'Senior Consultant', employer: 'Hanbit Strategy Partners', employerNote: 'Boutique strategy consultancy, 90 staff', location: 'Seoul, South Korea', start: 'Jan 2022', end: 'Present',
        bullets: ['Led a 10-week market-entry study for a European consumer goods client, sizing a £220m opportunity', 'Identified £6.4m of annual procurement savings across 120 suppliers for a manufacturing client', 'Managed a team of 4 analysts across two concurrent workstreams', 'Presented to 8 C-suite stakeholders, securing a £3m transformation budget'] },
      { id: 'mc2', title: 'Consultant', employer: 'Hanbit Strategy Partners', employerNote: 'Boutique strategy consultancy, 90 staff', location: 'Seoul, South Korea', start: 'Mar 2020', end: 'Dec 2021',
        bullets: ['Built a pricing model for a retail chain, lifting gross margin by 3.2pp across 240 stores', 'Ran 15 stakeholder workshops to design a new regional operating model', 'Coached 3 junior analysts, cutting deck review cycles from five rounds to two'] },
      { id: 'mc3', title: 'Business Analyst', employer: 'Mirae Advisory', employerNote: 'Mid-sized management consultancy', location: 'Seoul, South Korea', start: 'Feb 2018', end: 'Feb 2020',
        bullets: ['Analysed 5 years of sales data for 6 clients using Excel and SQL, informing £2m of promotional reallocation', 'Produced benchmarking of 25 competitors for a due diligence report delivered in 3 weeks'] },
    ],
    education: [{ id: 'mce1', qualification: 'BA Business Administration', institution: 'Yonsei University', location: 'Seoul, South Korea', start: '2014', end: '2018', details: 'First-class equivalent; consulting case club president' }],
    skills: ['Market sizing', 'Financial modelling', 'Due diligence', 'Stakeholder management', 'Workshop facilitation', 'Excel (advanced)', 'PowerPoint', 'Tableau', 'SQL', 'Korean (native)', 'English (fluent)'],
    extras: { languages: 'Korean (native), English (fluent, IELTS 7.5), Mandarin (basic)', certifications: 'IELTS Academic 7.5 (2025)', interests: 'Case competition mentoring, hiking, ceramics', references: 'Available on request' },
  },
}, [
  {
    id: 'mgmt-consultant-engagement-bullets', section: 'experience',
    title: { en: 'Rewrite engagement as client-impact bullets', ko: '프로젝트를 고객 성과 불릿으로 재작성' },
    explain: { ko: '프로젝트 하나를 설명하면, 고객사를 익명 처리하고 숫자가 들어간 영국식 컨설팅 불릿 3~4개로 바꿔 줍니다.', en: 'Turns one engagement into 3-4 anonymised, quantified UK consulting bullets.' },
    input: { en: 'Describe the engagement (client sector, your role, what you did, results)', ko: '프로젝트 설명 (고객사 산업, 내 역할, 한 일, 결과)' },
    build: (cv, input) => [
      'Rewrite the engagement below as 3-4 CV bullets for a UK management consultancy application.',
      'Rules: UK English; no first person; start each bullet with a past-tense verb; anonymise the client by sector (e.g. "a Korean retail group"); put the client outcome (£, %, time) in each bullet; do not invent facts or numbers, use [PLACEHOLDER] where data is missing.',
      `Current job title: ${cv.experience[0]?.title ?? '[PLACEHOLDER]'}`,
      `Engagement notes:\n${input || '[PLACEHOLDER]'}`,
    ].join('\n'),
  },
  {
    id: 'mgmt-consultant-case-story', section: 'general',
    title: { en: 'Prepare a fit-interview story from a CV bullet', ko: 'CV 불릿으로 인터뷰 스토리 준비' },
    explain: { ko: '핏 인터뷰에서 자주 나오는 리더십/문제 해결 질문에 답할 수 있도록, CV 경력을 STAR 구조의 스토리로 정리해 줍니다.', en: 'Structures a CV achievement as a STAR story for consulting fit interviews.' },
    input: { en: 'Which achievement or question to prepare?', ko: '준비할 성과 또는 질문' },
    build: (cv, input) => [
      'Draft a 90-second spoken answer in STAR format (Situation, Task, Action, Result) for a UK consulting fit interview.',
      'Use only the facts in the CV data and notes; mark missing details as [PLACEHOLDER]. UK English, first-person speech is acceptable for this spoken answer only.',
      `Question or achievement: ${input || '[PLACEHOLDER]'}`,
      `CV roles: ${cv.experience.map((e) => `${e.title} at ${e.employer}`).join('; ') || '[PLACEHOLDER]'}`,
      `CV bullets:\n${cv.experience.flatMap((e) => e.bullets).join('\n') || '[PLACEHOLDER]'}`,
    ].join('\n'),
  },
]);
