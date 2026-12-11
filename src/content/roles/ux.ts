/**
 * Role profile for UX and product designers.
 *
 * Says which job titles the role maps to, which CV sections come first, the keywords
 * employers scan for, the skills to suggest and the AI prompts specific to this role.
 * Built with defineRole() (./define.ts), which fills in shared defaults and localises
 * the spelling for each country.
 */
import { defineRole } from './define';
import type { CV, CheckRule } from '../../types';

const allBullets = (cv: CV): string[] => cv.experience.flatMap((e) => e.bullets);

const roleChecks: CheckRule[] = [
  {
    id: 'ux-portfolio-link', weight: 10,
    title: { en: 'Portfolio link is included', ko: '포트폴리오 링크 포함 여부' },
    run: (cv) => ({
      pass: Boolean((cv.profile.portfolio ?? '').trim()),
      fix: {
        en: 'UK design recruiters expect a portfolio URL in the header. Add a live link (own site, Behance, Dribbble or Notion) and check it opens without a login.',
        ko: '영국 디자인 채용 담당자는 헤더에 포트폴리오 URL이 있을 것으로 기대합니다. 개인 사이트, Behance, Dribbble, Notion 등 로그인 없이 열리는 링크를 넣으세요.',
      },
    }),
  },
  {
    id: 'ux-impact-metrics', weight: 8,
    title: { en: 'Design work tied to measurable impact', ko: '디자인 성과가 지표와 연결되는지' },
    run: (cv) => {
      const b = allBullets(cv).filter((x) => x.trim());
      const n = b.filter((x) => /\d/.test(x)).length;
      return {
        pass: b.length > 0 && n / b.length >= 0.5,
        fix: {
          en: 'Link design decisions to results: task success rate, conversion, drop-off, SUS or CSAT scores, support tickets, or research sessions run.',
          ko: '디자인 결정을 결과와 연결하세요: 과업 성공률, 전환율, 이탈률, SUS·CSAT 점수, 문의 감소, 진행한 리서치 횟수 등.',
        },
        detail: `${n}/${b.length} bullets contain a number`,
      };
    },
  },
  {
    id: 'ux-process-research', weight: 6,
    title: { en: 'Research and process are visible', ko: '리서치와 디자인 프로세스가 드러나는지' },
    run: (cv) => {
      const re = /\b(research|interviews?|usability|user testing|prototype|wireframe|design system|workshops?|accessib)/i;
      const hit = allBullets(cv).some((x) => re.test(x)) || cv.skills.some((s) => re.test(s));
      return {
        pass: hit,
        fix: {
          en: 'Show the process, not only screens: research methods, testing, prototyping, design systems or accessibility work.',
          ko: '결과물만이 아니라 과정을 보여주세요: 리서치 방법, 사용성 테스트, 프로토타입, 디자인 시스템, 접근성 작업 등.',
        },
      };
    },
  },
];

export const ux = defineRole({
  id: 'ux',
  label: { en: 'UX / UI designer', ko: 'UX/UI 디자이너' },
  ukTitles: ['UX Designer', 'UI Designer', 'Product Designer', 'Senior Product Designer', 'UX Researcher', 'Interaction Designer', 'Service Designer', 'Lead Designer'],
  sectionOrder: ['profile', 'experience', 'skills', 'education', 'extras'],
  placeholders: {
    headline: 'e.g. Product Designer with 4 years in e-commerce and mobile apps',
    summary: 'Two to four sentences: design focus, scale of product, one result tied to a metric, and where to find your portfolio.',
    jobTitle: 'e.g. Senior Product Designer',
    employer: 'e.g. Coupang',
    skills: 'e.g. Figma, User research, Prototyping, Design systems, Accessibility (WCAG 2.2)',
    bullets: 'Redesigned X after testing with N users, raising task success from A% to B%',
  },
  titleMap: [
    { ko: '사원', uk: 'Junior UX / UI Designer', note: 'entry level, 0-2 yrs' },
    { ko: '주임', uk: 'UX Designer', note: '2-3 yrs' },
    { ko: '대리', uk: 'Product Designer (mid-level)', note: '3-5 yrs' },
    { ko: '과장', uk: 'Senior Product Designer', note: '5-8 yrs' },
    { ko: '차장', uk: 'Lead Designer', note: '8-12 yrs' },
    { ko: '팀장', uk: 'Design Manager / Principal Designer', note: 'leads designers' },
    { ko: '부장', uk: 'Head of Design', note: 'department lead' },
    { ko: '임원', uk: 'Director of Design / VP Design', note: 'executive' },
  ],
  profileGuidance: {
    en: 'Write 3-4 lines in the third person: your design discipline (UX, UI, product, research), years and product scale, one outcome tied to a metric, and a pointer to your portfolio. Say what you do beyond visuals: research, testing, systems thinking.',
    ko: '"I" 없이 3~4줄로 쓰세요: 디자인 분야(UX, UI, 프로덕트, 리서치)와 경력 연수, 제품 규모, 지표와 연결된 성과 한 가지, 포트폴리오 안내. 비주얼 외에 리서치, 테스트, 시스템 설계 역량도 언급하세요.',
  },
  exampleProfiles: [
    'Product Designer with four years in Korean e-commerce, designing mobile checkout and search for an app with 5m users. Redesigned the payment flow after moderated testing with 18 users, lifting task success from 71% to 92% and conversion by 6%. Seeking a mid-level Product Designer role in a UK retail or marketplace team.',
    'UX Designer with five years in enterprise software, combining user research with a component-based design system. Built a Figma library of 120 components adopted by 4 product teams, cutting design-to-development handoff time by 35%. Portfolio at portfolio.example.com.',
  ],
  skillsTaxonomy: [
    { name: 'Design', items: ['Interaction design', 'Visual design', 'Design systems', 'Information architecture', 'Prototyping', 'Responsive design', 'Motion design'] },
    { name: 'Research', items: ['User interviews', 'Usability testing', 'Surveys', 'Journey mapping', 'Card sorting', 'Affinity mapping', 'Analytics review'] },
    { name: 'Tools', items: ['Figma', 'FigJam', 'Sketch', 'Adobe XD', 'Maze', 'UserTesting', 'Miro', 'Zeplin'] },
    { name: 'Standards and collaboration', items: ['WCAG 2.2', 'GOV.UK Design System', 'Agile', 'Design critique', 'Developer handoff', 'HTML / CSS basics'] },
  ],
  ukKeywords: ['user-centred design', 'design system', 'user research', 'usability testing', 'wireframing', 'prototyping', 'accessibility', 'WCAG', 'information architecture', 'design thinking', 'journey mapping', 'stakeholder workshops', 'cross-functional', 'end-to-end design', 'mobile-first', 'data-informed', 'iterative'],
  actionVerbs: ['Designed', 'Redesigned', 'Researched', 'Prototyped', 'Tested', 'Facilitated', 'Mapped', 'Simplified', 'Led', 'Established', 'Introduced', 'Validated', 'Collaborated', 'Streamlined', 'Presented', 'Iterated'],
  metrics: ['task success rate %', 'conversion rate %', 'drop-off reduced %', 'SUS or CSAT score', 'support tickets reduced %', 'research participants', 'design components built', 'handoff time saved', 'users reached', 'accessibility issues fixed'],
  bulletPairs: [
    { before: '모바일 앱 UI 디자인 담당', after: 'Designed the mobile checkout for 5m users, lifting conversion by 6% after three rounds of usability testing' },
    { before: '디자인 시스템 구축', after: 'Built a Figma component library of 120 elements adopted by 4 product teams, cutting handoff time by 35%' },
    { before: '사용자 인터뷰 및 UX 개선', after: 'Interviewed 25 users and redesigned onboarding, raising task success from 68% to 91%' },
    { before: '웹 접근성 개선 작업', after: 'Fixed 60+ WCAG 2.2 AA issues across the booking flow, reducing accessibility complaints to zero within a quarter' },
  ],
  roleChecks,
  guideNotes: [
    { en: 'The portfolio decides most UK design hiring. Show 2-4 case studies with problem, your role, process, outcome and what you would change. Mention if work is under NDA and offer to walk through it.', ko: '영국 디자이너 채용은 포트폴리오가 좌우합니다. 문제, 본인 역할, 과정, 결과, 개선점을 담은 케이스 스터디 2~4개를 보여주세요. NDA 작업이면 그 사실을 밝히고 면접에서 설명 가능하다고 적으세요.' },
    { en: 'Expect a portfolio presentation (30-45 minutes) and often a take-home or live design exercise. Time-box take-homes and explain your reasoning, not only the final screens.', ko: '포트폴리오 발표(30~45분)와 과제 또는 라이브 디자인 챌린지가 흔합니다. 과제는 시간을 정해 두고, 결과물뿐 아니라 사고 과정을 설명하세요.' },
    { en: 'Accessibility is taken seriously in the UK, especially in public sector and finance. Mention WCAG 2.2 and the GOV.UK Design System if you have experience.', ko: '영국은 특히 공공·금융 분야에서 접근성을 중요하게 봅니다. WCAG 2.2나 GOV.UK Design System 경험이 있으면 꼭 쓰세요.' },
    { en: 'Write portfolio case studies in English and keep Korean-only screenshots minimal or annotated.', ko: '포트폴리오 케이스 스터디는 영어로 쓰고, 한글 UI 스크린샷에는 영어 주석을 달아 주세요.' },
  ],
  recommendedTemplates: ['editorial', 'sidebar', 'modern'],
  sample: {
    profile: {
      fullName: 'Young-hee Lee', headline: 'Product Designer, E-commerce and Mobile', email: 'younghee.lee@example.com', phone: '+44 7700 900342',
      location: 'London', linkedin: 'linkedin.com/in/youngheelee', rightToWork: 'Graduate visa, valid until 2028',
      summary: 'Product Designer with four years in Korean e-commerce, designing checkout and search for an app with 5m users. Lifted payment task success from 71% to 92% and conversion by 6% after moderated testing with 18 users. Seeking a Product Designer role in a UK retail or marketplace team.',
      portfolio: 'youngheelee.example.com',
    },
    experience: [
      { id: 'u1', title: 'Product Designer', employer: 'Mirae Market', employerNote: 'Korean online marketplace, 5m users', location: 'Seoul, South Korea', start: 'Apr 2022', end: 'Present',
        bullets: ['Redesigned mobile checkout after usability testing with 18 users, lifting conversion by 6%', 'Built a Figma library of 120 components adopted by 4 product teams, cutting handoff time by 35%', 'Fixed 60+ WCAG 2.2 AA issues across the booking flow', 'Facilitated 6 stakeholder workshops to align on the search roadmap'] },
      { id: 'u2', title: 'UI Designer', employer: 'Pixelbridge Studio', employerNote: 'Digital agency, 30 staff', location: 'Seoul, South Korea', start: 'Jul 2020', end: 'Mar 2022',
        bullets: ['Designed 9 websites and 3 mobile apps for retail and finance clients', 'Interviewed 25 users and redesigned onboarding, raising task success from 68% to 91%', 'Introduced weekly design critiques, reducing revision rounds from 4 to 2'] },
    ],
    education: [{ id: 'e1', qualification: 'BA equivalent, Visual Communication Design', institution: 'Hongik University', location: 'Seoul, South Korea', start: '2016', end: '2020', details: '' }],
    skills: ['Figma', 'Interaction design', 'Design systems', 'Usability testing', 'User interviews', 'Prototyping', 'Information architecture', 'WCAG 2.2', 'Maze', 'Miro', 'HTML / CSS basics', 'Korean (native)'],
    extras: { languages: 'Korean (native), English (fluent)', certifications: 'Google UX Design Certificate', interests: 'Ceramics, illustration', references: 'Available on request' },
  },
}, [
  {
    id: 'ux-case-study-summary', section: 'experience',
    title: { en: 'Turn a case study into CV bullets', ko: '케이스 스터디를 CV 불릿으로 요약' },
    explain: {
      en: 'Condenses a portfolio case study into 3 CV bullets covering process and impact.',
      ko: '포트폴리오 케이스 스터디를 CV에 들어갈 불릿 3개(과정과 성과)로 줄여 줍니다. 문제, 한 일, 결과를 한국어로 편하게 적으세요.',
    },
    input: { en: 'Summarise the case study: problem, your role, methods, result (Korean is fine)', ko: '케이스 스터디 요약: 문제, 본인 역할, 방법, 결과 (한국어 가능)' },
    build: (cv, input) => [
      'Rewrite the design case study below as 3 CV bullets for a UK UX or Product Designer application. UK English, no first person, past-tense action verbs.',
      'Show process (research or testing), the design decision, and a measurable outcome. Use only facts provided; mark missing numbers as [NUMBER] and do not invent metrics.',
      `Role at the time: ${cv.experience[0]?.title || '[JOB TITLE]'} at ${cv.experience[0]?.employer || '[EMPLOYER]'}.`,
      `Case study:\n${input || '[DESCRIBE THE CASE STUDY]'}`,
    ].join('\n'),
  },
  {
    id: 'ux-portfolio-intro', section: 'general',
    title: { en: 'Write a portfolio case study intro', ko: '포트폴리오 케이스 스터디 도입부 작성' },
    explain: {
      en: 'Drafts the first 100 words of a portfolio case study.',
      ko: '포트폴리오 케이스 스터디 첫 문단(약 100단어)을 영어로 작성합니다. 영국 채용 담당자가 가장 먼저 읽는 부분입니다.',
    },
    input: { en: 'Project name and what you want the reader to understand', ko: '프로젝트 이름과 읽는 사람이 알아야 할 핵심' },
    build: (cv, input) => [
      'Draft the opening paragraph (about 100 words) of a portfolio case study for a UK design hiring manager, in UK English and third person or neutral voice (no "I" overload).',
      'Cover: context, the problem, my role, team and duration, and the headline result. Mark missing facts as [DETAIL NEEDED]; do not invent facts or numbers.',
      `Project: ${input || '[PROJECT]'}`,
      `Designer background: ${cv.profile.headline || '[HEADLINE]'}; ${cv.experience[0]?.employer || '[EMPLOYER]'}.`,
    ].join('\n'),
  },
]);
