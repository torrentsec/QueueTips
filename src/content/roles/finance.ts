/**
 * Role profile for finance and accounting roles.
 *
 * Says which job titles the role maps to, which CV sections come first, the keywords
 * employers scan for, the skills to suggest and the AI prompts specific to this role.
 * Built with defineRole() (./define.ts), which fills in shared defaults and localises
 * the spelling for each country.
 */
import { defineRole } from './define';
import type { CV, CheckRule } from '../../types';

const text = (cv: CV) =>
  [cv.profile.headline, cv.profile.summary, cv.extras.certifications, cv.education.map((e) => e.qualification + ' ' + e.details).join(' ')].join(' ');
const bullets = (cv: CV) => cv.experience.flatMap((e) => e.bullets);

const roleChecks: CheckRule[] = [
  {
    id: 'finance-qualification-uk',
    title: { en: 'Professional qualification framed for the UK', ko: '전문 자격증을 영국식으로 표기' },
    weight: 8,
    run: (cv) => {
      const t = text(cv);
      const has = /\b(CFA|ACCA|ACA|ICAEW|CIMA|CPA|FRM|CAIA)\b/i.test(t);
      const framed = /(level\s*(I{1,3}|[123])|candidate|part[- ]qualified|affiliate|passed|member|charterholder|student|exemptions?)/i.test(t);
      return {
        pass: !has || framed,
        fix: {
          en: 'State the status of each qualification the UK way, e.g. "CFA Level II candidate" or "ACCA part-qualified (9 of 13 papers)".',
          ko: '자격증은 영국식으로 진행 상태까지 쓰세요. 예: "CFA Level II candidate", "ACCA part-qualified (13과목 중 9과목)".',
        },
        detail: has ? undefined : 'No CFA / ACCA / ACA / CPA mention found; ignore if not applicable.',
      };
    },
  },
  {
    id: 'finance-quantified-scale',
    title: { en: 'Deal, portfolio or budget size quantified', ko: '거래·포트폴리오·예산 규모를 수치로 제시' },
    weight: 9,
    run: (cv) => {
      const b = bullets(cv);
      const withScale = b.filter((x) => /[£$€₩]\s?\d|\d\s?(m|bn|k)\b|\d+%/i.test(x)).length;
      return {
        pass: b.length > 0 && withScale / b.length >= 0.5,
        fix: {
          en: 'At least half of your bullets should carry a £ figure or percentage: AUM, deal value, budget, cost saved, variance reduced.',
          ko: '불릿의 절반 이상에 £ 금액이나 %를 넣으세요. 운용 규모(AUM), 딜 규모, 예산, 절감액, 오차 감소율 등입니다.',
        },
        detail: `${withScale} of ${b.length} bullets contain a figure.`,
      };
    },
  },
  {
    id: 'finance-tools-skills',
    title: { en: 'Technical finance tools listed in skills', ko: '스킬에 재무 도구(Excel, 모델링 등) 명시' },
    weight: 6,
    run: (cv) => {
      const s = cv.skills.join(' ');
      return {
        pass: /(excel|financial modelling|dcf|bloomberg|sap|power bi|sql|python|vba|reuters|refinitiv)/i.test(s),
        fix: {
          en: 'List the tools recruiters screen for: Excel (advanced), financial modelling, Bloomberg, SAP, SQL or Python.',
          ko: '채용 담당자가 걸러내는 도구를 적으세요: Excel(고급), 재무 모델링, Bloomberg, SAP, SQL, Python 등.',
        },
      };
    },
  },
];

export const finance = defineRole(
  {
    id: 'finance',
    label: { en: 'Finance / banking analyst', ko: '금융 / 재무 분석가' },
    ukTitles: ['Financial Analyst', 'Investment Banking Analyst', 'Credit Analyst', 'Finance Business Partner', 'Management Accountant', 'FP&A Analyst', 'Audit Associate', 'Risk Analyst'],
    sectionOrder: ['profile', 'experience', 'education', 'skills', 'extras'],
    placeholders: {
      headline: 'e.g. Credit Analyst with 5 years in Korean corporate banking; CFA Level II candidate',
      summary: 'Two to four sentences: sector or product focus, the size of portfolios or deals handled, one quantified result, and the UK role sought.',
      jobTitle: 'e.g. Senior Credit Analyst',
      employer: 'e.g. Shinhan Bank, Corporate Banking Division',
      skills: 'e.g. Financial modelling, DCF valuation, Bloomberg, Excel (advanced), IFRS 9',
      bullets: 'Start with a verb and add a figure: Analysed a £250m loan book and cut provisioning variance by 12%',
    },
    titleMap: [
      { ko: '사원', uk: 'Analyst / Graduate Analyst', note: 'entry level, 0-2 yrs' },
      { ko: '주임', uk: 'Analyst', note: '2-3 yrs' },
      { ko: '대리', uk: 'Senior Analyst / Associate', note: '3-6 yrs; "Associate" is a banking grade' },
      { ko: '과장', uk: 'Assistant Vice President / Manager', note: '6-10 yrs' },
      { ko: '차장', uk: 'Vice President / Senior Manager', note: '10-14 yrs' },
      { ko: '부장', uk: 'Director / Head of', note: 'department lead' },
      { ko: '임원', uk: 'Managing Director / Finance Director', note: 'executive level' },
    ],
    profileGuidance: {
      en: 'Write 3-4 lines in the third person without "I": your sector or product focus, the scale you have handled (£ portfolio, deal size, budget), your qualification status (e.g. "CFA Level II candidate") and the UK role you are targeting.',
      ko: '"I" 없이 3~4줄로 쓰세요: 담당 분야나 상품, 다뤄 본 규모(£ 포트폴리오, 딜 규모, 예산), 자격증 진행 상태(예: "CFA Level II candidate"), 영국에서 지원하는 직무.',
    },
    exampleProfiles: [
      'Credit analyst with six years in Korean corporate banking, covering manufacturing and shipping clients with a £400m exposure. Built the internal rating model adopted across 12 branches and cut approval time by 30%. CFA Level II candidate seeking a credit or risk analyst role in London.',
      'Finance professional with five years in FP&A at a listed Korean electronics group, owning a £60m regional budget. Reduced forecast variance from 9% to 3% and automated month-end reporting. ACCA part-qualified and seeking a finance business partner role in the UK.',
    ],
    skillsTaxonomy: [
      { name: 'Technical finance', items: ['Financial modelling', 'DCF valuation', 'Credit analysis', 'Budgeting and forecasting', 'Variance analysis', 'IFRS', 'Risk management'] },
      { name: 'Tools and data', items: ['Excel (advanced)', 'VBA', 'Bloomberg Terminal', 'SAP', 'Power BI', 'SQL', 'Python', 'PowerPoint'] },
      { name: 'Markets and products', items: ['Corporate lending', 'Equity research', 'Fixed income', 'M&A', 'Trade finance', 'FX'] },
      { name: 'Qualifications and compliance', items: ['CFA Level II candidate', 'ACCA part-qualified', 'AML / KYC', 'FCA regulation basics', 'Basel III'] },
    ],
    ukKeywords: ['financial modelling', 'month-end close', 'variance analysis', 'budgeting and forecasting', 'due diligence', 'commercial awareness', 'stakeholder reporting', 'IFRS', 'credit risk', 'regulatory compliance', 'KPI reporting', 'process improvement', 'business partnering', 'audit', 'valuation'],
    actionVerbs: ['Analysed', 'Modelled', 'Forecast', 'Reconciled', 'Reduced', 'Audited', 'Valued', 'Structured', 'Presented', 'Automated', 'Streamlined', 'Negotiated', 'Monitored', 'Evaluated', 'Reported'],
    metrics: ['£ AUM / portfolio size', '£ deal value', '£ budget owned', '£ cost saved', 'forecast variance %', 'close time (days)', 'default or loss rate %', 'number of accounts or clients', 'return vs benchmark %'],
    bulletPairs: [
      { before: '기업 여신 심사 및 신용등급 평가 담당', after: 'Assessed credit risk on 45 corporate borrowers with £400m exposure, reducing non-performing loans from 3.1% to 2.2%' },
      { before: '월말 결산 및 재무 보고서 작성', after: 'Cut month-end close from 8 working days to 5 by automating reconciliations in Excel VBA' },
      { before: '연간 예산 수립 및 실적 분석', after: 'Owned a £60m regional budget and reduced forecast variance from 9% to 3% through monthly rolling forecasts' },
      { before: '인수합병 관련 기업가치 평가 보조', after: 'Built DCF and comparables models for 6 M&A transactions worth £310m combined, supporting two completed deals' },
    ],
    roleChecks,
    guideNotes: [
      { en: 'UK finance recruiters expect qualification status stated precisely: "CFA Level II candidate", "ACCA part-qualified", not just "studying for CFA".', ko: '영국 금융권은 자격증 상태를 정확히 표기하길 기대합니다. "CFA 공부 중"이 아니라 "CFA Level II candidate", "ACCA part-qualified"처럼 쓰세요.' },
      { en: 'Banks run online tests (numerical, situational judgement) and video interviews first, then an assessment centre. Practise before you apply.', ko: '은행은 온라인 적성검사(수리, 상황판단)와 영상 면접 후 어세스먼트 센터를 진행합니다. 지원 전에 연습하세요.' },
      { en: 'Expect technical questions on accounting, valuation and markets, plus motivation questions: "why this firm, why the UK?"', ko: '회계, 밸류에이션, 시장 관련 기술 질문과 "왜 이 회사, 왜 영국인가?" 같은 동기 질문이 나옵니다.' },
      { en: 'Regulated roles (FCA) may need a criminal record and credit check; mention gaps honestly and early.', ko: 'FCA 규제 직무는 범죄 경력과 신용 조회를 요구할 수 있습니다. 공백이 있다면 솔직하게 먼저 밝히세요.' },
      { en: 'Keep it to one or two pages, no photo or age; investment banking CVs are often strictly one page.', ko: 'CV는 1~2장, 사진과 나이는 쓰지 않습니다. 투자은행은 엄격하게 1장을 요구하는 경우가 많습니다.' },
    ],
    recommendedTemplates: ['classic', 'compact', 'modern'],
    sample: {
      profile: {
        fullName: 'Gil-dong Hong', headline: 'Credit Analyst, CFA Level II candidate', email: 'gildong.hong@example.com', phone: '+44 7700 900231',
        location: 'London', linkedin: 'linkedin.com/in/gildonghong', rightToWork: 'Full right to work in the UK (Skilled Worker visa)',
        summary: 'Credit analyst with six years in Korean corporate banking, covering manufacturing and shipping clients with £400m exposure. Built an internal rating model adopted across 12 branches and cut approval time by 30%. CFA Level II candidate seeking a credit or risk analyst role in London.',
      },
      experience: [
        { id: 'f1', title: 'Senior Credit Analyst', employer: 'Hanbit Bank', employerNote: 'Top-five Korean commercial bank', location: 'Seoul, South Korea', start: 'Mar 2020', end: 'Present',
          bullets: ['Assessed credit risk on 45 corporate borrowers with £400m exposure, reducing non-performing loans from 3.1% to 2.2%', 'Built an internal rating model adopted across 12 branches, cutting approval time by 30%', 'Presented quarterly portfolio reviews to a credit committee of 8 senior executives', 'Trained 5 junior analysts on covenant monitoring and financial spreading'] },
        { id: 'f2', title: 'Credit Analyst', employer: 'Hanbit Bank', employerNote: 'Top-five Korean commercial bank', location: 'Seoul, South Korea', start: 'Jan 2018', end: 'Feb 2020',
          bullets: ['Spread and analysed financial statements for 60+ SME clients each year', 'Reduced reporting errors by 25% by introducing a standard Excel template with VBA checks', 'Supported due diligence on 4 syndicated loans worth £150m combined'] },
        { id: 'f3', title: 'Finance Intern', employer: 'Daehan Securities', employerNote: 'Mid-sized Korean brokerage', location: 'Seoul, South Korea', start: 'Jul 2017', end: 'Dec 2017',
          bullets: ['Built comparables models for 12 listed companies used in equity research notes', 'Updated daily market data in Bloomberg for a team of 6 analysts'] },
      ],
      education: [{ id: 'fe1', qualification: 'BA (Hons) equivalent, Business Administration', institution: 'Yonsei University', location: 'Seoul, South Korea', start: '2013', end: '2017', details: 'Dean\'s list; dissertation on SME credit scoring' }],
      skills: ['Credit analysis', 'Financial modelling', 'DCF valuation', 'IFRS 9', 'Excel (advanced)', 'VBA', 'Bloomberg Terminal', 'SQL', 'Power BI', 'AML / KYC', 'Korean (native)', 'English (fluent)'],
      extras: { languages: 'Korean (native), English (fluent, IELTS 7.5)', certifications: 'CFA Level II candidate (exam sat 2026); FRM Part I passed', interests: 'Chess, long-distance running', references: 'Available on request' },
    },
  },
  [
    {
      id: 'finance-model-bullets',
      section: 'experience',
      title: { en: 'Financial modelling achievement bullets', ko: '재무 모델링 성과 불릿 만들기' },
      explain: {
        en: 'Turns a description of models or analysis you built into UK-style bullets with scale and outcome.',
        ko: '직접 만든 모델이나 분석 업무를 설명하면, 규모와 결과가 드러나는 영국식 불릿으로 바꿔 줍니다.',
      },
      input: { en: 'Describe the model or analysis (inputs, size, who used it)', ko: '모델이나 분석 내용을 적어 주세요 (데이터, 규모, 사용한 사람)' },
      build: (cv, input) =>
        `Rewrite the following finance work as 3 UK-style CV bullets. Each bullet starts with a past-tense verb, states the scale (£ value, portfolio, budget or number of accounts) and a measurable outcome. UK English, no first person, and do not invent figures: use [FIGURE] where a number is missing.\n\nWork description:\n${input || '[DESCRIBE THE MODEL OR ANALYSIS]'}\n\nCurrent role: ${cv.experience[0]?.title || '[JOB TITLE]'} at ${cv.experience[0]?.employer || '[EMPLOYER]'}\nExisting bullets for context:\n${(cv.experience[0]?.bullets || []).map((b) => '- ' + b).join('\n') || '- [NONE]'}`,
    },
    {
      id: 'finance-qualification-line',
      section: 'extras',
      title: { en: 'Frame CFA / ACCA / CPA for UK employers', ko: 'CFA / ACCA / CPA를 영국식으로 표기하기' },
      explain: {
        en: 'Rewrites your qualifications with the status wording UK recruiters expect and notes any UK equivalence.',
        ko: '자격증을 영국 채용 담당자가 기대하는 진행 상태 표현으로 고쳐 쓰고, 영국 내 동등성도 정리해 줍니다.',
      },
      input: { en: 'List your qualifications and exam status (e.g. Korean CPA passed, CFA L2 sat June)', ko: '자격증과 시험 진행 상황을 적어 주세요 (예: 한국 공인회계사 합격, CFA 2차 6월 응시)' },
      build: (cv, input) =>
        `Write one concise line for the Certifications field of a UK finance CV, plus a one-sentence note on how each qualification is viewed in the UK (e.g. exemptions from ACCA or ICAEW papers where relevant). Use standard UK wording such as "CFA Level II candidate" or "ACCA part-qualified". Do not claim any qualification or result that is not listed.\n\nMy qualifications:\n${input || cv.extras.certifications || '[LIST QUALIFICATIONS]'}\n\nEducation: ${cv.education.map((e) => e.qualification + ', ' + e.institution).join('; ') || '[EDUCATION]'}`,
    },
  ],
);
