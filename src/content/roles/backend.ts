/**
 * Role profile for backend software engineers.
 *
 * Says which job titles the role maps to, which CV sections come first, the keywords
 * employers scan for, the skills to suggest and the AI prompts specific to this role.
 * Built with defineRole() (./define.ts), which fills in shared defaults and localises
 * the spelling for each country.
 */
import { defineRole } from './define';
import type { CV, PromptDef } from '../../types';

const stack = (cv: CV) => cv.skills.join(', ') || '[SKILLS]';

const extraPrompts: PromptDef[] = [
  {
    id: 'backend-system-bullet',
    section: 'experience',
    title: { en: 'Turn a system task into a bullet', ko: '시스템 작업을 성과 불릿으로' },
    explain: {
      en: 'Describe a service, API or infrastructure change and get bullets with scale, latency or cost results.',
      ko: '서비스, API, 인프라 작업을 적으면 규모, 지연 시간, 비용 같은 수치가 담긴 영국식 불릿으로 바꿔 줍니다.',
    },
    input: { en: 'What did you build or change, at what scale, and what improved?', ko: '무엇을 만들거나 바꿨고, 규모는 어느 정도이며, 무엇이 개선됐나요?' },
    build: (cv, input) =>
      `Rewrite the following back-end work as 2-3 CV bullets in UK English. Start each with a past-tense action verb, state scale (requests, users, data volume) where given, and avoid first-person pronouns.\n\nTech stack: ${stack(cv)}\nNotes: ${input || '[DESCRIBE THE WORK, SCALE AND RESULT]'}\n\nDo not invent figures; use [NUMBER] where a metric is missing.`,
  },
  {
    id: 'backend-system-design-prep',
    section: 'general',
    title: { en: 'System design interview prep', ko: '시스템 디자인 면접 준비' },
    explain: {
      en: 'Generate likely system design and behavioural questions based on your CV.',
      ko: 'CV 내용을 바탕으로 영국 면접에서 나올 만한 시스템 디자인 및 행동 질문을 만들어 줍니다.',
    },
    input: { en: 'Target company type (optional)', ko: '지원할 회사 유형 (선택)' },
    build: (cv, input) =>
      `Act as a UK engineering hiring manager. Based on this back-end engineer's CV, list 5 system design questions and 3 behavioural questions they are likely to face, with one line on what a strong answer covers.\n\nRole: ${cv.profile.headline || '[HEADLINE]'}\nSkills: ${stack(cv)}\nTarget company: ${input || 'UK product company'}\n\nUse UK English and only draw on the experience shown.`,
  },
];

export const backend = defineRole({
  id: 'backend',
  label: { en: 'Back-end / full-stack engineer', ko: '백엔드 / 풀스택 엔지니어' },
  ukTitles: ['Back-end Developer', 'Back-end Engineer', 'Software Engineer', 'Full-stack Developer', 'Java Developer', 'Python Developer', 'Platform Engineer', 'DevOps Engineer'],
  sectionOrder: ['profile', 'skills', 'experience', 'education', 'extras'],
  placeholders: {
    headline: 'e.g. Back-end Engineer, Java and AWS, 6 years in payments',
    summary: 'Two to four sentences: your stack, the scale you work at, one measurable result and the UK role you want.',
    jobTitle: 'e.g. Software Engineer',
    employer: 'e.g. Naver',
    skills: 'e.g. Java, Spring Boot, PostgreSQL, Kafka, AWS, Docker, Kubernetes',
    bullets: 'e.g. Cut p95 API latency from 480ms to 190ms by adding Redis caching and query tuning',
  },
  titleMap: [
    { ko: '사원', uk: 'Graduate / Junior Software Engineer', note: '0-2 yrs' },
    { ko: '주임', uk: 'Software Engineer', note: '2-3 yrs' },
    { ko: '대리', uk: 'Software Engineer / Mid-level Engineer', note: '3-5 yrs' },
    { ko: '과장', uk: 'Senior Software Engineer', note: '5-8 yrs' },
    { ko: '차장', uk: 'Staff Engineer / Tech Lead', note: '8-12 yrs' },
    { ko: '팀장', uk: 'Engineering Manager', note: 'people management' },
    { ko: '부장', uk: 'Head of Engineering / Principal Engineer', note: 'department lead' },
    { ko: '임원', uk: 'VP Engineering / CTO', note: 'executive' },
  ],
  profileGuidance: {
    en: 'Third person, no "I". State your main languages and cloud platform, years of experience, the scale you operate at (requests, users, data), one measurable result and the UK role you want. Link GitHub.',
    ko: '"I" 없이 3인칭으로 씁니다. 주력 언어와 클라우드 플랫폼, 경력 연수, 다루는 규모(요청 수, 사용자, 데이터), 수치 성과 하나, 원하는 영국 직무를 적고 GitHub 링크를 넣으세요.',
  },
  exampleProfiles: [
    'Back-end engineer with six years designing Java and Spring Boot services for payments platforms handling 2M transactions a day. Cut p95 latency by 60% and led a migration to AWS with zero downtime. Seeking a senior engineering role at a UK fintech.',
    'Full-stack developer with four years building Python and React products for a Seoul logistics start-up. Delivered an event-driven order pipeline processing 500k messages daily and halved deployment time through CI/CD. Looking for a collaborative product engineering team in the UK.',
  ],
  skillsTaxonomy: [
    { name: 'Languages', items: ['Java', 'Python', 'Go', 'TypeScript', 'SQL', 'Kotlin'] },
    { name: 'Frameworks', items: ['Spring Boot', 'Node.js', 'Django', 'FastAPI', 'gRPC', 'REST APIs'] },
    { name: 'Data & messaging', items: ['PostgreSQL', 'MySQL', 'Redis', 'MongoDB', 'Kafka', 'RabbitMQ', 'Elasticsearch'] },
    { name: 'Cloud & DevOps', items: ['AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions', 'Jenkins', 'Prometheus / Grafana'] },
    { name: 'Practices', items: ['Microservices', 'TDD', 'CI/CD', 'Code review', 'Agile', 'System design'] },
  ],
  ukKeywords: ['microservices', 'REST APIs', 'cloud-native', 'AWS', 'CI/CD', 'test-driven development', 'distributed systems', 'scalability', 'event-driven', 'observability', 'infrastructure as code', 'agile', 'code review', 'on-call', 'technical ownership', 'API design'],
  actionVerbs: ['Designed', 'Built', 'Developed', 'Architected', 'Migrated', 'Optimised', 'Automated', 'Reduced', 'Scaled', 'Led', 'Implemented', 'Refactored', 'Deployed', 'Mentored', 'Introduced'],
  metrics: ['p95 / p99 latency (ms)', 'requests or transactions per second', 'uptime / availability %', 'infrastructure cost saved (£)', 'deployment frequency or time', 'test coverage %', 'incident count or MTTR', 'data volume processed', 'team size'],
  bulletPairs: [
    { before: '결제 API 서버 개발 및 유지보수', after: 'Designed and maintained payment APIs handling 2M transactions a day with 99.95% availability' },
    { before: '데이터베이스 쿼리 성능 개선', after: 'Cut p95 API latency from 480ms to 190ms by tuning PostgreSQL queries and adding Redis caching' },
    { before: '서버 배포 자동화 구축', after: 'Automated deployments with GitHub Actions and Terraform, reducing release time from 2 hours to 15 minutes' },
    { before: '온프레미스 서버를 클라우드로 이전', after: 'Led migration of 12 services to AWS with zero downtime, lowering infrastructure costs by £90k a year' },
  ],
  roleChecks: [
    {
      id: 'backend-links', title: { en: 'GitHub or portfolio link', ko: 'GitHub / 포트폴리오 링크' }, weight: 7,
      run: (cv) => {
        const p = cv.profile;
        const pass = !!(p.github?.trim() || p.portfolio?.trim() || p.linkedin?.trim());
        return { pass, fix: { en: 'Add a GitHub, portfolio or LinkedIn link so hiring managers can see your work.', ko: 'GitHub, 포트폴리오 또는 LinkedIn 링크를 추가해 채용 담당자가 작업물을 볼 수 있게 하세요.' } };
      },
    },
    {
      id: 'backend-stack', title: { en: 'Languages and cloud/data tools in skills', ko: '언어와 클라우드/데이터 도구 명시' }, weight: 9,
      run: (cv) => {
        const s = cv.skills.join(' ').toLowerCase();
        const lang = /(java|python|go\b|golang|node|kotlin|c#|\.net|ruby|php|rust|scala)/.test(s);
        const infra = /(aws|azure|gcp|docker|kubernetes|postgres|mysql|sql|redis|kafka|mongo)/.test(s);
        return { pass: lang && infra, fix: { en: 'List at least one back-end language plus your cloud, database or container tools in Skills.', ko: '스킬에 백엔드 언어 하나 이상과 클라우드, 데이터베이스, 컨테이너 도구를 함께 적으세요.' }, detail: `Language: ${lang ? 'yes' : 'no'}; infrastructure/data: ${infra ? 'yes' : 'no'}` };
      },
    },
    {
      id: 'backend-scale', title: { en: 'Scale or performance numbers in bullets', ko: '규모/성능 수치가 있는 불릿' }, weight: 7,
      run: (cv) => {
        const hits = cv.experience.flatMap((e) => e.bullets).filter((b) => /\d/.test(b) && /(latency|ms\b|requests|transactions|users|uptime|availability|throughput|cost|£|%|per (second|day))/i.test(b)).length;
        return { pass: hits >= 2, fix: { en: 'Add at least two bullets showing scale or impact: latency, throughput, uptime, cost saved or users served.', ko: '지연 시간, 처리량, 가동률, 절감 비용, 사용자 수 등 규모나 효과가 드러나는 불릿을 최소 2개 넣으세요.' }, detail: `${hits} bullet(s) with scale metrics found` };
      },
    },
  ],
  guideNotes: [
    { en: 'UK engineering interviews usually combine a coding exercise, a system design round and a behavioural round; practise all three.', ko: '영국 엔지니어링 면접은 보통 코딩, 시스템 디자인, 행동 면접으로 구성됩니다. 세 가지 모두 연습하세요.' },
    { en: 'Take-home tasks are common and often judged on tests, structure and README clarity more than cleverness.', ko: '과제 전형이 흔하며, 기발함보다 테스트, 구조, README의 명확함을 더 평가하는 경우가 많습니다.' },
    { en: 'Say clearly whether you need visa sponsorship; many UK scale-ups and banks sponsor Skilled Worker visas for engineers.', ko: '비자 스폰서십이 필요한지 분명히 밝히세요. 영국의 많은 스케일업과 은행이 엔지니어에게 Skilled Worker 비자를 후원합니다.' },
    { en: 'On-call, incident reviews and ownership of production systems are valued; mention them with outcomes.', ko: '온콜, 장애 회고, 운영 시스템 오너십을 중시합니다. 결과와 함께 언급하세요.' },
  ],
  recommendedTemplates: ['tech', 'compact', 'modern'],
  sample: {
    profile: {
      fullName: 'Young-hee Lee', headline: 'Back-end Engineer | Java, Spring Boot, AWS', email: 'younghee.lee@example.com', phone: '+44 7700 900152',
      location: 'Manchester', linkedin: 'linkedin.com/in/youngheelee', rightToWork: 'Skilled Worker visa sponsorship required',
      github: 'github.com/youngheelee', portfolio: 'youngheelee.example.com',
      summary: 'Back-end engineer with six years designing Java and Spring Boot services for payments platforms handling 2M transactions a day. Cut p95 latency by 60% and led a zero-downtime migration to AWS. Seeking a senior engineering role at a UK fintech.',
    },
    experience: [
      { id: 's1', title: 'Senior Back-end Engineer', employer: 'PayBridge Korea', employerNote: 'Payments platform, 400 staff', location: 'Seoul, South Korea', start: 'Jan 2020', end: 'Present',
        bullets: ['Designed payment APIs handling 2M transactions a day with 99.95% availability', 'Cut p95 API latency from 480ms to 190ms by tuning PostgreSQL queries and adding Redis caching', 'Led migration of 12 services to AWS with zero downtime, saving £90k a year in infrastructure costs', 'Mentored 4 engineers and ran weekly design reviews'] },
      { id: 's2', title: 'Software Engineer', employer: 'Mobilink', employerNote: 'Mobile services company', location: 'Seoul, South Korea', start: 'Mar 2017', end: 'Dec 2019',
        bullets: ['Built Kafka-based notification pipeline processing 500k messages a day', 'Automated deployments with Jenkins and Docker, reducing release time from 2 hours to 20 minutes', 'Raised unit test coverage from 40% to 78%'] },
    ],
    education: [{ id: 'e1', qualification: 'BSc Computer Engineering', institution: 'KAIST', location: 'Daejeon, South Korea', start: '2012', end: '2016', details: '' }],
    skills: ['Java', 'Kotlin', 'Python', 'Spring Boot', 'PostgreSQL', 'Redis', 'Kafka', 'AWS', 'Docker', 'Kubernetes', 'Terraform', 'GitHub Actions'],
    extras: { languages: 'Korean (native), English (professional working)', certifications: 'AWS Certified Solutions Architect - Associate', interests: 'Open-source, hiking, tech meetups', references: 'Available on request' },
  },
}, extraPrompts);
