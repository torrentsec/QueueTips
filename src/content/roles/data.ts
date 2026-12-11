/**
 * Role profile for data analysts and data scientists.
 *
 * Says which job titles the role maps to, which CV sections come first, the keywords
 * employers scan for, the skills to suggest and the AI prompts specific to this role.
 * Built with defineRole() (./define.ts), which fills in shared defaults and localises
 * the spelling for each country.
 */
import { defineRole } from './define';
import type { CV, PromptDef } from '../../types';

const tools = (cv: CV) => cv.skills.join(', ') || '[SKILLS]';

const extraPrompts: PromptDef[] = [
  {
    id: 'data-analysis-bullet',
    section: 'experience',
    title: { en: 'Turn an analysis into a business-impact bullet', ko: '분석 업무를 비즈니스 성과 불릿으로' },
    explain: {
      en: 'Describe an analysis or model and get bullets that link your method to a business result.',
      ko: '분석이나 모델링 작업을 적으면, 방법론과 비즈니스 성과를 연결한 영국식 불릿으로 바꿔 줍니다.',
    },
    input: { en: 'Question, data, method, and what the business did with the result', ko: '분석 질문, 데이터, 방법, 그리고 결과로 회사가 한 일' },
    build: (cv, input) =>
      `Rewrite the following data work as 2-3 CV bullets in UK English. Each bullet should name the method or tool, the data scale, and the business outcome. Start with a past-tense verb, no first person.\n\nTools: ${tools(cv)}\nNotes: ${input || '[DESCRIBE THE ANALYSIS AND OUTCOME]'}\n\nDo not invent numbers; use [NUMBER] where a figure is missing.`,
  },
  {
    id: 'data-technical-test-prep',
    section: 'general',
    title: { en: 'Technical test and case study prep', ko: '기술 테스트 / 케이스 스터디 준비' },
    explain: {
      en: 'Get likely SQL, statistics and case-study questions for UK data interviews.',
      ko: '영국 데이터 직무 면접에서 나올 만한 SQL, 통계, 케이스 스터디 질문을 만들어 줍니다.',
    },
    input: { en: 'Target role or industry (optional)', ko: '지원 직무 또는 산업 (선택)' },
    build: (cv, input) =>
      `Act as a UK hiring manager for data roles. Based on this CV, list 4 SQL or Python exercises, 3 statistics questions and 2 business case-study prompts this candidate may face, with a one-line note on what a strong answer shows.\n\nHeadline: ${cv.profile.headline || '[HEADLINE]'}\nTools: ${tools(cv)}\nTarget: ${input || 'Data Analyst or Data Scientist at a UK company'}\n\nUse UK English.`,
  },
];

export const data = defineRole({
  id: 'data',
  label: { en: 'Data analyst / scientist', ko: '데이터 분석가 / 데이터 사이언티스트' },
  ukTitles: ['Data Analyst', 'Senior Data Analyst', 'Data Scientist', 'Analytics Engineer', 'BI Analyst', 'Machine Learning Engineer', 'Insight Analyst', 'Data Engineer'],
  sectionOrder: ['profile', 'skills', 'experience', 'education', 'extras'],
  placeholders: {
    headline: 'e.g. Data Analyst, SQL and Python, 4 years in retail analytics',
    summary: 'Two to four sentences: your tools, the type of problems you solve, one business result and the UK role you want.',
    jobTitle: 'e.g. Data Analyst',
    employer: 'e.g. Kakao',
    skills: 'e.g. SQL, Python, pandas, Tableau, dbt, A/B testing, scikit-learn',
    bullets: 'e.g. Built a churn model (AUC 0.86) that cut customer attrition by 12%, worth £450k a year',
  },
  titleMap: [
    { ko: '사원', uk: 'Junior Data Analyst', note: '0-2 yrs' },
    { ko: '주임', uk: 'Data Analyst', note: '2-3 yrs' },
    { ko: '대리', uk: 'Data Analyst / Data Scientist', note: '3-5 yrs' },
    { ko: '과장', uk: 'Senior Data Analyst / Senior Data Scientist', note: '5-8 yrs' },
    { ko: '차장', uk: 'Lead Data Scientist / Principal Analyst', note: '8-12 yrs' },
    { ko: '팀장', uk: 'Analytics Manager / Data Science Manager', note: 'people management' },
    { ko: '부장', uk: 'Head of Data / Head of Analytics', note: 'department lead' },
    { ko: '임원', uk: 'Chief Data Officer / Director of Data', note: 'executive' },
  ],
  profileGuidance: {
    en: 'Third person, no "I". Name your core tools (SQL, Python, BI), years of experience, the domain, one result tied to money or decisions, and the UK role you want. Link GitHub or a portfolio of analyses.',
    ko: '"I" 없이 3인칭으로 씁니다. 핵심 도구(SQL, Python, BI), 경력 연수, 도메인, 매출이나 의사결정과 연결된 성과 하나, 원하는 영국 직무를 적고 GitHub나 분석 포트폴리오 링크를 넣으세요.',
  },
  exampleProfiles: [
    'Data analyst with four years in retail analytics, skilled in SQL, Python and Tableau. Built a churn model (AUC 0.86) that reduced attrition by 12%, worth £450k a year. Seeking a data analyst role in a UK consumer business.',
    'Data scientist with five years applying machine learning to demand forecasting in e-commerce. Improved forecast accuracy by 18%, cutting overstock costs by £300k annually, and ran 25+ A/B tests with product teams. Looking for a data science role at a UK scale-up.',
  ],
  skillsTaxonomy: [
    { name: 'Languages & querying', items: ['SQL', 'Python', 'R', 'Spark SQL', 'Bash'] },
    { name: 'Libraries & modelling', items: ['pandas', 'NumPy', 'scikit-learn', 'XGBoost', 'PyTorch', 'statsmodels', 'Prophet'] },
    { name: 'BI & visualisation', items: ['Tableau', 'Power BI', 'Looker', 'Excel (advanced)', 'matplotlib', 'Plotly'] },
    { name: 'Data platforms', items: ['BigQuery', 'Snowflake', 'dbt', 'Airflow', 'AWS Redshift', 'Databricks', 'Git'] },
    { name: 'Methods', items: ['A/B testing', 'Regression', 'Forecasting', 'Segmentation', 'Causal inference', 'Experiment design'] },
  ],
  ukKeywords: ['SQL', 'Python', 'data visualisation', 'dashboards', 'stakeholder management', 'A/B testing', 'machine learning', 'data modelling', 'ETL', 'data-driven decision making', 'statistical analysis', 'KPIs', 'insight', 'data quality', 'GDPR', 'self-serve analytics'],
  actionVerbs: ['Analysed', 'Built', 'Modelled', 'Automated', 'Identified', 'Forecasted', 'Visualised', 'Designed', 'Reduced', 'Improved', 'Presented', 'Developed', 'Deployed', 'Validated', 'Uncovered'],
  metrics: ['model accuracy / AUC / RMSE', '£ revenue or savings influenced', 'conversion or retention uplift %', 'dataset size (rows, TB)', 'dashboard users', 'report time saved (hours)', 'number of A/B tests run', 'forecast error reduction %', 'pipeline runtime'],
  bulletPairs: [
    { before: '고객 이탈 예측 모델 개발', after: 'Built a churn prediction model (AUC 0.86) in Python that cut customer attrition by 12%, worth £450k a year' },
    { before: '주간 매출 보고서 및 대시보드 제작', after: 'Created a Tableau sales dashboard used by 80 staff, replacing 10 hours of weekly manual reporting' },
    { before: 'A/B 테스트 분석 지원', after: 'Designed and analysed 25 A/B tests, with winning variants lifting checkout conversion by 6%' },
    { before: '데이터 파이프라인 구축 및 정제', after: 'Developed Airflow and dbt pipelines processing 40M rows daily, reducing data errors by 70%' },
  ],
  roleChecks: [
    {
      id: 'data-tools', title: { en: 'SQL and Python/R listed in skills', ko: 'SQL과 Python/R 스킬 명시' }, weight: 10,
      run: (cv) => {
        const s = cv.skills.join(' ').toLowerCase();
        const sql = /sql/.test(s);
        const lang = /(python|\br\b|scala|julia)/.test(s);
        return { pass: sql && lang, fix: { en: 'List SQL and at least one analysis language (Python or R) in Skills; UK data ads screen for them first.', ko: '스킬에 SQL과 분석 언어(Python 또는 R)를 하나 이상 명시하세요. 영국 데이터 공고는 이를 가장 먼저 확인합니다.' }, detail: `SQL: ${sql ? 'yes' : 'no'}; Python/R: ${lang ? 'yes' : 'no'}` };
      },
    },
    {
      id: 'data-impact', title: { en: 'Business impact in bullets', ko: '비즈니스 성과가 있는 불릿' }, weight: 8,
      run: (cv) => {
        const hits = cv.experience.flatMap((e) => e.bullets).filter((b) => /\d/.test(b) && /(£|%|revenue|saving|saved|conversion|retention|accuracy|AUC|hours|users|cost)/i.test(b)).length;
        return { pass: hits >= 2, fix: { en: 'Add at least two bullets that tie your analysis to a business number: revenue, cost, conversion, accuracy or time saved.', ko: '분석을 매출, 비용, 전환율, 정확도, 절감 시간 같은 비즈니스 수치와 연결한 불릿을 최소 2개 넣으세요.' }, detail: `${hits} bullet(s) with impact numbers found` };
      },
    },
    {
      id: 'data-portfolio', title: { en: 'GitHub or portfolio link', ko: 'GitHub / 포트폴리오 링크' }, weight: 5,
      run: (cv) => {
        const p = cv.profile;
        const pass = !!(p.github?.trim() || p.portfolio?.trim());
        return { pass, fix: { en: 'Add a GitHub, Kaggle or portfolio link showing notebooks or dashboards you can discuss.', ko: '직접 설명할 수 있는 노트북이나 대시보드가 담긴 GitHub, Kaggle, 포트폴리오 링크를 추가하세요.' } };
      },
    },
  ],
  guideNotes: [
    { en: 'UK data hiring often includes a SQL or Python screening test followed by a case study or presentation of a take-home analysis.', ko: '영국 데이터 채용은 SQL/Python 스크리닝 테스트 뒤에 케이스 스터디나 과제 분석 발표가 이어지는 경우가 많습니다.' },
    { en: 'Practise explaining findings to non-technical stakeholders in two minutes; communication is scored as highly as technique.', ko: '비전문가 이해관계자에게 결과를 2분 안에 설명하는 연습을 하세요. 기술만큼 커뮤니케이션도 평가됩니다.' },
    { en: 'Mention data protection (UK GDPR) awareness when you have handled personal data; it is a frequent interview topic.', ko: '개인정보를 다룬 경험이 있다면 UK GDPR에 대한 이해를 언급하세요. 면접에서 자주 나오는 주제입니다.' },
    { en: 'Graduate and entry roles often use online assessments and assessment centres; prepare numerical reasoning practice.', ko: '신입·주니어 직무는 온라인 평가와 어세스먼트 센터를 거치는 경우가 많습니다. 수리 추론 연습을 해 두세요.' },
    { en: 'A short portfolio (3 analyses with clear questions, methods and outcomes) can compensate for limited UK experience.', ko: '질문, 방법, 결과가 분명한 분석 3건짜리 포트폴리오는 영국 경력 부족을 보완해 줍니다.' },
  ],
  recommendedTemplates: ['tech', 'modern', 'graduate'],
  sample: {
    profile: {
      fullName: 'Young-hee Lee', headline: 'Data Analyst | SQL, Python, Tableau', email: 'younghee.lee@example.com', phone: '+44 7700 900163',
      location: 'Bristol', linkedin: 'linkedin.com/in/youngheelee', rightToWork: 'Full right to work in the UK (Graduate visa)',
      github: 'github.com/youngheelee', portfolio: 'youngheelee.example.com',
      summary: 'Data analyst with four years in retail analytics, skilled in SQL, Python and Tableau. Built a churn model (AUC 0.86) that reduced attrition by 12%, worth £450k a year. Seeking a data analyst role in a UK consumer business.',
    },
    experience: [
      { id: 's1', title: 'Data Analyst', employer: 'MartOne Korea', employerNote: 'Retail chain, 300 stores', location: 'Seoul, South Korea', start: 'Apr 2021', end: 'Present',
        bullets: ['Built a churn prediction model (AUC 0.86) in Python that cut attrition by 12%, worth £450k a year', 'Created a Tableau sales dashboard used by 80 staff, replacing 10 hours of weekly manual reporting', 'Designed and analysed 25 A/B tests, lifting checkout conversion by 6%', 'Developed Airflow and dbt pipelines processing 40M rows daily'] },
      { id: 's2', title: 'Junior Data Analyst', employer: 'InsightLab', employerNote: 'Market research firm', location: 'Seoul, South Korea', start: 'Jul 2019', end: 'Mar 2021',
        bullets: ['Wrote SQL reports for 15 clients, cutting turnaround from 3 days to 1', 'Segmented 1.2M customers with k-means, informing a campaign that raised response rates by 20%', 'Cleaned and validated survey data, reducing errors by 35%'] },
    ],
    education: [{ id: 'e1', qualification: 'BSc Statistics', institution: 'Korea University', location: 'Seoul, South Korea', start: '2015', end: '2019', details: '' }],
    skills: ['SQL', 'Python', 'pandas', 'scikit-learn', 'Tableau', 'dbt', 'Airflow', 'BigQuery', 'A/B testing', 'Forecasting', 'Excel (advanced)', 'Git'],
    extras: { languages: 'Korean (native), English (professional working)', certifications: 'Google Professional Data Engineer', interests: 'Kaggle competitions, badminton', references: 'Available on request' },
  },
}, extraPrompts);
