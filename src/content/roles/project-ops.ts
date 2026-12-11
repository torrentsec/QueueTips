/**
 * Role profile for project, programme and operations managers.
 *
 * Says which job titles the role maps to, which CV sections come first, the keywords
 * employers scan for, the skills to suggest and the AI prompts specific to this role.
 * Built with defineRole() (./define.ts), which fills in shared defaults and localises
 * the spelling for each country.
 */
import { defineRole } from './define';
import type { CV, CheckRule } from '../../types';

const bullets = (cv: CV) => cv.experience.flatMap((e) => e.bullets);

const roleChecks: CheckRule[] = [
  {
    id: 'project-ops-budget-quantified',
    title: { en: 'Project budget or cost savings quantified', ko: '프로젝트 예산 또는 절감액을 수치로 제시' },
    weight: 9,
    run: (cv) => {
      const n = bullets(cv).filter((x) => /[£$€₩]\s?\d|\d\s?(m|k|bn)\b.*(budget|saving|cost|spend)|(budget|saving|cost|spend).*\d/i.test(x)).length;
      return {
        pass: n >= 2,
        fix: {
          en: 'Show the money: include at least two bullets with budget owned or cost saved, e.g. "Delivered a £2.4m programme 6% under budget".',
          ko: '금액을 보여 주세요. 담당 예산이나 절감액이 들어간 불릿을 2개 이상 쓰세요. 예: "Delivered a £2.4m programme 6% under budget".',
        },
        detail: `${n} bullet(s) mention a budget or saving.`,
      };
    },
  },
  {
    id: 'project-ops-team-size',
    title: { en: 'Team size or stakeholder scale stated', ko: '팀 규모 또는 이해관계자 범위 명시' },
    weight: 7,
    run: (cv) => {
      const all = bullets(cv).join(' ') + ' ' + cv.profile.summary + ' ' + cv.experience.map((e) => e.employerNote).join(' ');
      return {
        pass: /(team of|\d+\s*(staff|people|reports|members|engineers|stakeholders|suppliers|sites|vendors)|led \d+|managed \d+)/i.test(all),
        fix: {
          en: 'State how many people, sites or suppliers you coordinated, e.g. "Led a cross-functional team of 14".',
          ko: '조율한 인원, 사업장, 공급업체 수를 쓰세요. 예: "Led a cross-functional team of 14".',
        },
      };
    },
  },
  {
    id: 'project-ops-method-skills',
    title: { en: 'Methodology or certification listed', ko: '방법론 또는 자격(PMP, PRINCE2 등) 명시' },
    weight: 6,
    run: (cv) => {
      const s = cv.skills.join(' ') + ' ' + cv.extras.certifications;
      return {
        pass: /(prince2|pmp|agile|scrum|lean|six sigma|apm|msp|waterfall|itil|kanban)/i.test(s),
        fix: {
          en: 'UK job ads filter on PRINCE2, APM, Agile or Lean Six Sigma. List any you hold (PMP is recognised but PRINCE2 is more common).',
          ko: '영국 공고는 PRINCE2, APM, Agile, Lean Six Sigma로 걸러냅니다. 보유한 것을 쓰세요 (PMP도 인정되지만 PRINCE2가 더 흔합니다).',
        },
      };
    },
  },
];

export const projectOps = defineRole(
  {
    id: 'project-ops',
    label: { en: 'Project / operations manager', ko: '프로젝트 / 운영 관리자' },
    ukTitles: ['Project Manager', 'Programme Manager', 'Project Coordinator', 'Operations Manager', 'PMO Analyst', 'Delivery Manager', 'Supply Chain Manager', 'Business Operations Analyst'],
    sectionOrder: ['profile', 'experience', 'education', 'skills', 'extras'],
    placeholders: {
      headline: 'e.g. Project Manager with 7 years delivering £5m+ programmes in construction and manufacturing',
      summary: 'Two to four sentences: types of projects or operations, budget and team size, one delivery result, certifications, and the UK role sought.',
      jobTitle: 'e.g. Senior Project Manager',
      employer: 'e.g. Hyundai Engineering & Construction',
      skills: 'e.g. PRINCE2, Agile delivery, Risk management, MS Project, Stakeholder management',
      bullets: 'Start with a verb and add scale: Delivered a £3m plant upgrade 3 weeks early across 5 teams',
    },
    titleMap: [
      { ko: '사원', uk: 'Project Coordinator / Operations Assistant', note: 'entry level, 0-3 yrs' },
      { ko: '주임', uk: 'Project Administrator / PMO Analyst', note: '2-4 yrs' },
      { ko: '대리', uk: 'Assistant Project Manager / Operations Analyst', note: '3-6 yrs' },
      { ko: '과장', uk: 'Project Manager / Operations Manager', note: '6-10 yrs' },
      { ko: '차장', uk: 'Senior Project Manager / Programme Manager', note: '10-14 yrs' },
      { ko: '팀장', uk: 'Delivery Lead / Head of PMO', note: 'team lead; check team size' },
      { ko: '부장', uk: 'Head of Operations / Programme Director', note: 'department lead' },
      { ko: '임원', uk: 'Director of Operations / COO', note: 'executive level' },
    ],
    profileGuidance: {
      en: 'Write 3-4 lines in the third person without "I": the type of projects or operations you run, the budget and team size, one delivery result (on time, under budget), your certifications (PRINCE2, APM, PMP) and the UK role you want.',
      ko: '"I" 없이 3~4줄로 쓰세요: 담당한 프로젝트나 운영 유형, 예산과 팀 규모, 납기·예산 관련 성과 한 가지, 자격(PRINCE2, APM, PMP), 영국에서 원하는 직무.',
    },
    exampleProfiles: [
      'Project manager with eight years delivering manufacturing and infrastructure programmes of up to £6m for Korean conglomerates. Led cross-functional teams of 15 and brought 11 of 12 projects in on time and within budget. PRINCE2 Practitioner seeking a delivery or programme manager role in the UK.',
      'Operations manager with six years running logistics for a Korean e-commerce company handling 20,000 orders a day. Cut fulfilment cost per order by 14% and reduced delivery delays by 40% across 4 warehouses. Lean Six Sigma Green Belt seeking an operations role in UK retail or logistics.',
    ],
    skillsTaxonomy: [
      { name: 'Methodologies', items: ['PRINCE2', 'Agile / Scrum', 'Waterfall', 'Lean Six Sigma', 'Kanban', 'ITIL', 'Change management'] },
      { name: 'Delivery skills', items: ['Budget management', 'Risk and issue management', 'Stakeholder management', 'Resource planning', 'Vendor management', 'Benefits realisation', 'Reporting to steering committees'] },
      { name: 'Tools', items: ['MS Project', 'Jira', 'Confluence', 'Smartsheet', 'Asana', 'Excel (advanced)', 'Power BI', 'SAP'] },
      { name: 'Operations', items: ['Supply chain', 'Procurement', 'Process improvement', 'KPI design', 'Quality assurance', 'Health and safety'] },
    ],
    ukKeywords: ['stakeholder management', 'risk and issue management', 'budget management', 'on time and within budget', 'cross-functional teams', 'benefits realisation', 'continuous improvement', 'resource planning', 'governance', 'RAID log', 'steering committee', 'supplier management', 'change management', 'KPI reporting', 'project lifecycle', 'PMO'],
    actionVerbs: ['Delivered', 'Led', 'Coordinated', 'Planned', 'Managed', 'Reduced', 'Streamlined', 'Mobilised', 'Negotiated', 'Implemented', 'Escalated', 'Tracked', 'Standardised', 'Oversaw', 'Rolled out'],
    metrics: ['£ budget owned', '£ cost saved', 'team size', 'delivery time (weeks) vs plan', 'on-time delivery %', 'number of projects or sites', 'defect or error rate %', 'number of suppliers or vendors', 'throughput or orders per day'],
    bulletPairs: [
      { before: '신규 공장 설비 증설 프로젝트 총괄', after: 'Delivered a £3.2m plant expansion across 5 teams, finishing 3 weeks early and 4% under budget' },
      { before: '협력업체 관리 및 납기 조율', after: 'Managed 28 suppliers, raising on-time delivery from 84% to 96% through weekly performance reviews' },
      { before: '프로젝트 진행 상황 주간 보고', after: 'Introduced a RAID log and weekly steering reports for 9 stakeholders, cutting escalated issues by 35%' },
      { before: '물류 센터 운영 효율화', after: 'Redesigned warehouse picking routes, increasing throughput from 1,200 to 1,700 orders a day with no extra headcount' },
    ],
    roleChecks,
    guideNotes: [
      { en: 'PRINCE2 and APM qualifications are far more common in UK job ads than PMP; if you hold PMP, say so, and consider PRINCE2 Foundation as a low-cost addition.', ko: '영국 공고에서는 PMP보다 PRINCE2와 APM이 훨씬 흔합니다. PMP가 있으면 쓰고, PRINCE2 Foundation 추가 취득도 고려하세요.' },
      { en: 'Interviews are mostly competency-based (STAR): prepare examples on a delayed project, a conflict with a stakeholder and a budget overrun.', ko: '면접은 대부분 역량 기반(STAR)입니다. 일정 지연, 이해관계자 갈등, 예산 초과 사례를 준비하세요.' },
      { en: 'Use UK delivery vocabulary: "programme" for a group of projects, "RAID log", "steering committee", "benefits realisation".', ko: '영국식 용어를 쓰세요: 프로젝트 묶음은 "programme", 그리고 "RAID log", "steering committee", "benefits realisation".' },
      { en: 'Many roles sit in regulated sectors (construction, healthcare, public sector); mention relevant safety or compliance experience, and note that some public roles need UK security clearance.', ko: '건설, 의료, 공공 등 규제 분야가 많습니다. 안전·컴플라이언스 경험을 쓰고, 일부 공공 직무는 영국 보안 검증(clearance)이 필요하다는 점을 알아 두세요.' },
      { en: 'Large employers use assessment centres with a case exercise or presentation; practise planning a project from a short brief.', ko: '대기업은 케이스 과제나 발표가 있는 어세스먼트 센터를 운영합니다. 짧은 브리프로 프로젝트 계획을 세우는 연습을 하세요.' },
    ],
    recommendedTemplates: ['modern', 'compact', 'classic'],
    sample: {
      profile: {
        fullName: 'Seung-woo Lee', headline: 'Project Manager, PRINCE2 Practitioner', email: 'seungwoo.lee@example.com', phone: '+44 7700 900342',
        location: 'Manchester', linkedin: 'linkedin.com/in/seungwoolee', rightToWork: 'Full right to work in the UK (Skilled Worker visa)',
        summary: 'Project manager with eight years delivering manufacturing and infrastructure programmes of up to £6m for Korean conglomerates. Led cross-functional teams of 15 and brought 11 of 12 projects in on time and within budget. PRINCE2 Practitioner seeking a delivery or programme manager role in the UK.',
      },
      experience: [
        { id: 'p1', title: 'Senior Project Manager', employer: 'Hanjin Engineering', employerNote: 'Korean engineering and construction group, 9,000 staff', location: 'Seoul, South Korea', start: 'Apr 2020', end: 'Present',
          bullets: ['Delivered a £3.2m plant expansion across 5 teams, finishing 3 weeks early and 4% under budget', 'Led a cross-functional team of 15 engineers, buyers and site managers', 'Introduced a RAID log and weekly steering reports for 9 stakeholders, cutting escalated issues by 35%', 'Negotiated with 12 contractors, saving £210k on procurement'] },
        { id: 'p2', title: 'Project Manager', employer: 'Hanjin Engineering', employerNote: 'Korean engineering and construction group, 9,000 staff', location: 'Incheon, South Korea', start: 'Mar 2017', end: 'Mar 2020',
          bullets: ['Managed 6 concurrent equipment installation projects worth £4.5m in total', 'Raised on-time delivery from 78% to 92% by introducing weekly look-ahead planning', 'Coordinated 28 suppliers, improving on-time supply from 84% to 96%'] },
        { id: 'p3', title: 'Operations Coordinator', employer: 'Daeyang Logistics', employerNote: 'Mid-sized 3PL provider', location: 'Busan, South Korea', start: 'Feb 2015', end: 'Feb 2017',
          bullets: ['Redesigned warehouse picking routes, lifting throughput from 1,200 to 1,700 orders a day', 'Reduced mis-picks by 22% with a barcode checking step', 'Trained 10 warehouse staff on new procedures'] },
      ],
      education: [{ id: 'pe1', qualification: 'BEng (Hons) equivalent, Industrial Engineering', institution: 'Hanyang University', location: 'Seoul, South Korea', start: '2010', end: '2014', details: '' }],
      skills: ['PRINCE2', 'Agile / Scrum', 'Budget management', 'Risk and issue management', 'Stakeholder management', 'Supplier management', 'MS Project', 'Jira', 'Excel (advanced)', 'Power BI', 'Korean (native)', 'English (fluent)'],
      extras: { languages: 'Korean (native), English (fluent, IELTS 7.0)', certifications: 'PRINCE2 Practitioner (2024); Lean Six Sigma Green Belt (2022)', interests: 'Hiking, board games', references: 'Available on request' },
    },
  },
  [
    {
      id: 'project-ops-delivery-story',
      section: 'experience',
      title: { en: 'Project delivery story in STAR format', ko: '프로젝트 성과를 STAR 형식으로 정리' },
      explain: {
        en: 'Turns one project into a CV bullet set and a short STAR answer you can reuse in interviews.',
        ko: '프로젝트 하나를 CV 불릿과, 면접에서 그대로 쓸 수 있는 짧은 STAR 답변으로 바꿔 줍니다.',
      },
      input: { en: 'Describe the project (goal, budget, team, problems, result)', ko: '프로젝트를 설명해 주세요 (목표, 예산, 팀, 문제점, 결과)' },
      build: (cv, input) =>
        `From the project description below, write (1) three UK-style CV bullets that state budget, team size or timeline, and a measurable outcome, and (2) a 120-word STAR answer (Situation, Task, Action, Result) for interviews. UK English, no first person in the bullets, and do not invent facts: use [FIGURE] where a number is missing.\n\nProject description:\n${input || '[DESCRIBE THE PROJECT]'}\n\nMy role: ${cv.experience[0]?.title || '[JOB TITLE]'} at ${cv.experience[0]?.employer || '[EMPLOYER]'}`,
    },
    {
      id: 'project-ops-pm-terms',
      section: 'skills',
      title: { en: 'Translate Korean PM terms into UK terminology', ko: '한국식 프로젝트 용어를 영국식으로 변환' },
      explain: {
        en: 'Converts Korean project and operations duties into the terminology UK recruiters search for (PRINCE2, RAID log, governance).',
        ko: '한국식 프로젝트·운영 업무 표현을 영국 채용 담당자가 검색하는 용어(PRINCE2, RAID log, governance 등)로 바꿔 줍니다.',
      },
      input: { en: 'Paste duties or terms to translate (Korean is fine)', ko: '바꾸고 싶은 업무나 용어를 붙여넣으세요 (한국어 가능)' },
      build: (cv, input) =>
        `Rewrite the following project or operations duties using standard UK terminology (for example programme vs project, RAID log, steering committee, benefits realisation, governance, mobilisation). Keep every fact unchanged and add no new claims. Output a short list of "original -> UK wording" pairs, then 5 skills keywords for my skills section.\n\nDuties:\n${input || cv.experience.flatMap((e) => e.bullets).join('\n') || '[PASTE DUTIES]'}\n\nCurrent skills: ${cv.skills.join(', ') || '[SKILLS]'}`,
    },
  ],
);
