/**
 * Role profile for technology consultants.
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

export const techConsultant = defineRole({
  id: 'tech-consultant',
  label: { en: 'Technology consultant', ko: 'IT / 기술 컨설턴트' },
  ukTitles: ['Technology Consultant', 'Digital Consultant', 'Solutions Architect', 'Business Analyst', 'Cloud Consultant', 'Data Consultant', 'Technical Consultant', 'Senior Technology Consultant'],
  sectionOrder: ['profile', 'experience', 'education', 'skills', 'extras'],
  placeholders: {
    headline: 'e.g. Technology consultant with 6 years delivering cloud and ERP programmes for financial services',
    summary: 'Two to four sentences: delivery areas (cloud, ERP, data, digital), the scale of programmes you worked on, and the UK role you want.',
    jobTitle: 'e.g. Senior Technology Consultant',
    employer: 'e.g. Systems integrator (Seoul)',
    skills: 'e.g. AWS, Azure, SAP S/4HANA, Agile delivery, Solution architecture, Jira',
    bullets: 'Start with a verb, name the system and the result: Migrated 40 applications to AWS for a bank, cutting hosting cost by 28%',
  },
  titleMap: [
    { ko: '사원 / 주임', uk: 'Analyst / Technology Analyst', note: '0-3 yrs' },
    { ko: '대리', uk: 'Consultant', note: '3-5 yrs' },
    { ko: '과장', uk: 'Senior Consultant', note: '5-8 yrs, owns modules or workstreams' },
    { ko: '차장', uk: 'Manager / Solutions Architect', note: '8-12 yrs' },
    { ko: 'PM / 프로젝트 매니저', uk: 'Delivery Manager / Programme Manager', note: 'check scope: budget and team size' },
    { ko: '수석 / 부장', uk: 'Senior Manager / Principal Architect', note: '12+ yrs' },
    { ko: '임원 / 파트너', uk: 'Director / Partner', note: 'firm or practice lead' },
  ],
  profileGuidance: {
    en: 'Write 3-4 lines in the third person without "I": your technology domain, years of consulting or delivery, the size of programmes (budget, users, systems), and the UK role you want. Anonymise clients by sector.',
    ko: '"I" 없이 3~4줄로 쓰세요: 기술 분야, 컨설팅/수행 경력 연수, 프로그램 규모(예산, 사용자 수, 시스템 수), 영국에서 원하는 직무. 고객사는 산업으로 익명 처리하세요.',
  },
  exampleProfiles: [
    'Technology consultant with six years delivering cloud migration and ERP programmes for banking and manufacturing clients. Led the migration of 40 applications to AWS, cutting hosting costs by 28%. Seeking a Senior Technology Consultant role at a UK consultancy.',
    'Solutions architect with eight years designing data platforms and integrations for retail and telecoms clients. Architected a platform serving 3m customers and led a team of nine engineers. AWS Certified Solutions Architect Professional; bilingual Korean and English.',
  ],
  skillsTaxonomy: [
    { name: 'Cloud & infrastructure', items: ['AWS', 'Azure', 'Google Cloud', 'Terraform', 'Kubernetes', 'Docker', 'Networking', 'Cloud security'] },
    { name: 'Enterprise platforms', items: ['SAP S/4HANA', 'Salesforce', 'ServiceNow', 'Workday', 'Oracle', 'Microsoft Dynamics'] },
    { name: 'Delivery & architecture', items: ['Solution architecture', 'Agile / Scrum', 'Requirements gathering', 'Programme governance', 'Change management', 'Technical due diligence', 'Vendor selection'] },
    { name: 'Data & tooling', items: ['SQL', 'Python', 'Power BI', 'Tableau', 'Jira', 'Confluence', 'Excel'] },
  ],
  ukKeywords: ['digital transformation', 'cloud migration', 'solution architecture', 'stakeholder management', 'client-facing', 'Agile delivery', 'requirements gathering', 'technical due diligence', 'programme delivery', 'enterprise architecture', 'target operating model', 'data strategy', 'cyber security', 'vendor management', 'business case', 'change management'],
  actionVerbs: ['Led', 'Architected', 'Migrated', 'Designed', 'Implemented', 'Delivered', 'Integrated', 'Advised', 'Automated', 'Defined', 'Assessed', 'Modernised', 'Managed', 'Scoped', 'Rolled out'],
  metrics: ['programme budget (£m)', 'number of users or customers served', 'hosting or licence cost saved (%)', 'delivery time reduction', 'systems or applications migrated', 'team size', 'uptime / availability (%)', 'defect or incident reduction (%)'],
  bulletPairs: [
    { before: '클라우드 전환 프로젝트 수행', after: 'Led migration of 40 applications to AWS for a retail bank, cutting annual hosting costs by 28% (£1.1m) with zero unplanned downtime' },
    { before: 'ERP 시스템 구축 참여', after: 'Delivered an SAP S/4HANA finance rollout to 1,800 users across 6 countries, on time and within a £4.5m budget' },
    { before: '고객사 요구사항 분석 및 문서화', after: 'Ran 25 requirements workshops with business and IT leads, producing a prioritised backlog of 140 stories that cut change requests by 35%' },
    { before: '개발팀 관리 및 일정 관리', after: 'Managed a blended team of 9 engineers and analysts, improving on-time sprint delivery from 70% to 92%' },
  ],
  roleChecks: [
    {
      id: 'tech-consultant-tech-in-skills', weight: 9,
      title: { en: 'Platforms and tools listed in skills', ko: '스킬에 플랫폼/도구가 명시됨' },
      run: (cv) => {
        const re = /\b(aws|azure|gcp|google cloud|sap|salesforce|servicenow|workday|oracle|terraform|kubernetes|python|sql|dynamics)\b/i;
        return {
          pass: cv.skills.some((s) => re.test(s)),
          fix: { en: 'List the specific platforms you delivered on (AWS, Azure, SAP, Salesforce...) in Skills so recruiters and ATS can match them.', ko: '수행한 구체적 플랫폼(AWS, Azure, SAP, Salesforce 등)을 스킬에 적어 리크루터와 ATS가 찾을 수 있게 하세요.' },
        };
      },
    },
    {
      id: 'tech-consultant-programme-scale', weight: 8,
      title: { en: 'Programme scale is quantified', ko: '프로그램 규모가 숫자로 제시됨' },
      run: (cv) => {
        const re = /(£\s?\d|\d+\s?(m|k|bn)\b|\d+\s?(users|customers|systems|applications|countries|engineers|developers|stories))/i;
        const hit = allBullets(cv).filter((b) => re.test(b)).length;
        return {
          pass: hit >= 2,
          fix: { en: 'State budget, users, systems migrated or team size in at least two bullets to show the scale you worked at.', ko: '예산, 사용자 수, 전환한 시스템 수, 팀 규모 중 하나를 두 개 이상의 불릿에 적어 업무 규모를 보여주세요.' },
          detail: `${hit} bullet(s) with scale figures`,
        };
      },
    },
    {
      id: 'tech-consultant-anonymised-clients', weight: 6,
      title: { en: 'Clients are anonymised by sector', ko: '고객사를 산업 단위로 익명 처리' },
      run: (cv) => {
        const hits = allBullets(cv).filter((b) => BIG_NAMES.test(b));
        return {
          pass: hits.length === 0,
          fix: { en: 'Describe clients by sector (e.g. "a Korean telecoms operator") rather than naming them.', ko: '고객사 이름 대신 "한국의 통신사"처럼 산업으로 설명하세요.' },
          detail: hits.length ? `Named clients found in ${hits.length} bullet(s)` : undefined,
        };
      },
    },
  ],
  guideNotes: [
    { en: 'Cloud certifications (AWS, Azure, Google Cloud) and delivery credentials (PRINCE2, Scrum, ITIL) are widely recognised in the UK and often listed in job ads.', ko: '클라우드 자격(AWS, Azure, GCP)과 PRINCE2, Scrum, ITIL 같은 수행 관련 자격은 영국 공고에 자주 등장합니다.' },
    { en: 'Interviews mix technical depth with consulting skills: expect a case or scenario (e.g. "design a migration plan") plus competency questions.', ko: '인터뷰는 기술 깊이와 컨설팅 역량을 함께 봅니다. 마이그레이션 계획 설계 같은 시나리오 과제와 역량 질문에 대비하세요.' },
    { en: 'Describe business outcomes, not just technology: cost saved, time cut, users served.', ko: '기술 설명에 그치지 말고 절감 비용, 단축 시간, 사용자 수 같은 비즈니스 성과를 쓰세요.' },
    { en: 'Many UK public-sector and defence-related roles need SC/BPSS clearance; check eligibility and mention right to work clearly.', ko: '영국 공공/국방 관련 직무는 SC/BPSS 등 보안 심사가 필요할 수 있습니다. 자격 요건을 확인하고 근로 자격을 명확히 적으세요.' },
  ],
  recommendedTemplates: ['consultant', 'modern', 'tech'],
  sample: {
    profile: {
      fullName: 'Seung-min Lee', headline: 'Senior Technology Consultant, Cloud & ERP', email: 'seungmin.lee@example.com', phone: '+44 7700 900342',
      location: 'Manchester', linkedin: 'linkedin.com/in/seungminlee', rightToWork: 'Skilled Worker visa sponsorship required',
      github: 'github.com/seungminlee', portfolio: '',
      summary: 'Technology consultant with six years delivering cloud migration and ERP programmes for banking and manufacturing clients. Led the migration of 40 applications to AWS, cutting hosting costs by 28%. Seeking a Senior Technology Consultant role at a UK consultancy.',
    },
    experience: [
      { id: 'tc1', title: 'Senior Technology Consultant', employer: 'Sejin Systems', employerNote: 'Systems integrator, 2,500 staff', location: 'Seoul, South Korea', start: 'Apr 2022', end: 'Present',
        bullets: ['Led migration of 40 applications to AWS for a retail bank, cutting hosting costs by 28% (£1.1m a year)', 'Designed the target architecture and landing zone with Terraform, supporting 3m customer accounts', 'Managed a blended team of 9 engineers and analysts, lifting on-time sprint delivery from 70% to 92%', 'Presented the business case to a 6-person steering committee, securing a £2.8m budget'] },
      { id: 'tc2', title: 'Consultant', employer: 'Sejin Systems', employerNote: 'Systems integrator, 2,500 staff', location: 'Seoul, South Korea', start: 'Mar 2019', end: 'Mar 2022',
        bullets: ['Delivered an SAP S/4HANA finance rollout to 1,800 users across 6 countries within a £4.5m budget', 'Ran 25 requirements workshops, producing a 140-story backlog that cut change requests by 35%', 'Wrote training material and trained 120 super-users, reaching 95% go-live adoption'] },
      { id: 'tc3', title: 'Technology Analyst', employer: 'Dongbang IT Services', employerNote: 'Mid-sized IT services firm', location: 'Seoul, South Korea', start: 'Jan 2017', end: 'Feb 2019',
        bullets: ['Automated month-end reporting with SQL and Python, saving 5 days per close', 'Resolved 200+ support tickets with a 96% SLA compliance rate'] },
    ],
    education: [{ id: 'tce1', qualification: 'BSc Computer Science', institution: 'Korea University', location: 'Seoul, South Korea', start: '2012', end: '2016', details: '' }],
    skills: ['AWS', 'Azure', 'Terraform', 'SAP S/4HANA', 'Solution architecture', 'Agile / Scrum', 'Requirements gathering', 'Stakeholder management', 'SQL', 'Python', 'Jira', 'Korean (native)', 'English (fluent)'],
    extras: { languages: 'Korean (native), English (fluent)', certifications: 'AWS Certified Solutions Architect - Professional; PSM I', interests: 'Open-source contributions, badminton, coffee roasting', references: 'Available on request' },
  },
}, [
  {
    id: 'tech-consultant-project-bullets', section: 'experience',
    title: { en: 'Turn a delivery project into impact bullets', ko: 'IT 수행 프로젝트를 성과 불릿으로 변환' },
    explain: { ko: '수행했던 IT 프로젝트를 설명하면 기술 용어는 유지하면서 비즈니스 성과와 규모가 보이는 영국식 불릿 3~4개로 바꿔 줍니다.', en: 'Rewrites a delivery project as 3-4 UK-style bullets with business outcomes and scale.' },
    input: { en: 'Describe the project (client sector, technologies, your role, scale, results)', ko: '프로젝트 설명 (고객사 산업, 기술, 내 역할, 규모, 결과)' },
    build: (cv, input) => [
      'Rewrite the project below as 3-4 CV bullets for a UK technology consultancy application.',
      'Rules: UK English; no first person; start each bullet with a past-tense verb; anonymise the client by sector; name the platforms used; show business outcome and scale (£, users, systems, team size); do not invent facts, use [PLACEHOLDER] where data is missing.',
      `Current skills: ${cv.skills.join(', ') || '[PLACEHOLDER]'}`,
      `Project notes:\n${input || '[PLACEHOLDER]'}`,
    ].join('\n'),
  },
  {
    id: 'tech-consultant-skills-gap', section: 'skills',
    title: { en: 'Check skills against a job advert', ko: '채용 공고 대비 스킬 갭 점검' },
    explain: { ko: '채용 공고를 붙여 넣으면 CV에 이미 있는 기술, 빠진 기술, 경력에서 끌어올릴 수 있는 표현을 정리해 줍니다.', en: 'Compares a job advert with the CV skills and suggests truthful wording.' },
    input: { en: 'Paste the job advert text', ko: '채용 공고 붙여넣기' },
    build: (cv, input) => [
      'Compare the job advert with my CV data. List: (1) skills already evidenced, (2) skills in the advert missing from the CV, (3) up to 5 truthful rewording suggestions that surface existing experience.',
      'UK English. Do not invent skills or experience; flag gaps honestly.',
      `CV skills: ${cv.skills.join(', ') || '[PLACEHOLDER]'}`,
      `CV bullets:\n${cv.experience.flatMap((e) => e.bullets).join('\n') || '[PLACEHOLDER]'}`,
      `Job advert:\n${input || '[PLACEHOLDER]'}`,
    ].join('\n'),
  },
]);
