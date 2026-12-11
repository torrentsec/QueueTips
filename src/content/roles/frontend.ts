/**
 * Role profile for frontend engineers.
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
    id: 'frontend-perf-bullet',
    section: 'experience',
    title: { en: 'Turn a performance task into a bullet', ko: '성능 개선 작업을 성과 불릿으로' },
    explain: {
      en: 'Describe a performance or accessibility improvement and get UK-style bullets with measurable results.',
      ko: '성능이나 접근성을 개선한 작업을 적으면, 수치가 들어간 영국식 성과 불릿으로 바꿔 줍니다.',
    },
    input: { en: 'What did you improve, and what changed (Lighthouse, LCP, bundle size...)?', ko: '무엇을 개선했고 어떤 수치가 바뀌었나요? (Lighthouse, LCP, 번들 크기 등)' },
    build: (cv, input) =>
      `Rewrite the following front-end work as 2-3 CV bullets in UK English. Start each with a past-tense action verb, include only numbers I provide, and avoid first-person pronouns.\n\nMy tech stack: ${stack(cv)}\nMy notes: ${input || '[DESCRIBE THE WORK AND RESULTS]'}\n\nDo not invent figures; use [NUMBER] where a metric is missing.`,
  },
  {
    id: 'frontend-portfolio-blurb',
    section: 'extras',
    title: { en: 'Portfolio project blurb', ko: '포트폴리오 프로젝트 소개문' },
    explain: {
      en: 'Write a two-line description of a side project for your CV or GitHub README.',
      ko: '사이드 프로젝트를 CV나 GitHub README에 넣을 두 줄짜리 영문 소개로 정리합니다.',
    },
    input: { en: 'Project name, what it does, tech used, any users or stars', ko: '프로젝트 이름, 기능, 사용 기술, 사용자 수나 스타 수' },
    build: (cv, input) =>
      `Write a two-sentence project description in UK English for a front-end developer's CV. No first person, no hype, include the stack and one concrete outcome if given.\n\nProject notes: ${input || '[PROJECT DETAILS]'}\nGeneral stack: ${stack(cv)}\nPortfolio link: ${cv.profile.portfolio || cv.profile.github || '[LINK]'}`,
  },
];

export const frontend = defineRole({
  id: 'frontend',
  label: { en: 'Front-end engineer', ko: '프론트엔드 엔지니어' },
  ukTitles: ['Front-end Developer', 'Front-end Engineer', 'UI Developer', 'React Developer', 'JavaScript Developer', 'Web Developer', 'Senior Front-end Engineer'],
  sectionOrder: ['profile', 'skills', 'experience', 'education', 'extras'],
  placeholders: {
    headline: 'e.g. Front-end Engineer, React and TypeScript, 5 years in e-commerce',
    summary: 'Two to four sentences: your stack, one performance or product result, and the UK role you want.',
    jobTitle: 'e.g. Front-end Developer',
    employer: 'e.g. Coupang',
    skills: 'e.g. TypeScript, React, Next.js, Jest, Playwright, WCAG 2.2',
    bullets: 'e.g. Cut Largest Contentful Paint from 3.8s to 1.9s by code-splitting and image optimisation',
  },
  titleMap: [
    { ko: '사원', uk: 'Junior Front-end Developer', note: '0-2 yrs' },
    { ko: '주임', uk: 'Front-end Developer', note: '2-3 yrs' },
    { ko: '대리', uk: 'Front-end Developer / Mid-level Engineer', note: '3-5 yrs' },
    { ko: '과장', uk: 'Senior Front-end Engineer', note: '5-8 yrs' },
    { ko: '차장', uk: 'Lead Front-end Engineer / Staff Engineer', note: '8-12 yrs' },
    { ko: '팀장', uk: 'Front-end Team Lead / Engineering Manager', note: 'people management' },
    { ko: '부장', uk: 'Head of Front-end / Principal Engineer', note: 'department lead' },
    { ko: '임원', uk: 'VP Engineering / CTO', note: 'executive' },
  ],
  profileGuidance: {
    en: 'Third person, no "I". Name your main stack, years of experience, one measurable result (performance, conversion, accessibility) and the kind of UK team you want to join. Link GitHub or a portfolio.',
    ko: '"I" 없이 3인칭으로 씁니다. 주력 기술 스택, 경력 연수, 수치로 보여 줄 성과(성능, 전환율, 접근성) 하나, 영국에서 합류하고 싶은 팀을 적고 GitHub나 포트폴리오 링크를 넣으세요.',
  },
  exampleProfiles: [
    'Front-end engineer with five years building React and TypeScript applications for high-traffic e-commerce platforms. Improved Largest Contentful Paint by 50% and lifted mobile conversion by 8%. Advocate for accessibility and testing, seeking a mid-to-senior role at a UK product company.',
    'Front-end developer with four years at a Seoul fintech start-up, owning a design system used by six squads. Raised unit test coverage from 35% to 80% and brought key flows to WCAG 2.2 AA. Looking to join a collaborative UK product team.',
  ],
  skillsTaxonomy: [
    { name: 'Languages', items: ['TypeScript', 'JavaScript (ES2022)', 'HTML5', 'CSS3 / Sass', 'GraphQL'] },
    { name: 'Frameworks & libraries', items: ['React', 'Next.js', 'Vue', 'Redux Toolkit', 'React Query', 'Tailwind CSS', 'Storybook'] },
    { name: 'Testing & quality', items: ['Jest', 'React Testing Library', 'Playwright', 'Cypress', 'ESLint', 'WCAG 2.2 / axe'] },
    { name: 'Tooling & delivery', items: ['Vite', 'Webpack', 'Git / GitHub', 'GitHub Actions', 'Docker', 'Figma handoff', 'Lighthouse'] },
  ],
  ukKeywords: ['React', 'TypeScript', 'responsive design', 'accessibility', 'WCAG', 'design system', 'component library', 'Core Web Vitals', 'unit testing', 'CI/CD', 'agile', 'code review', 'cross-functional', 'REST APIs', 'performance optimisation', 'mobile-first'],
  actionVerbs: ['Built', 'Developed', 'Shipped', 'Refactored', 'Optimised', 'Migrated', 'Implemented', 'Architected', 'Reduced', 'Improved', 'Led', 'Mentored', 'Introduced', 'Automated', 'Collaborated'],
  metrics: ['Core Web Vitals (LCP, INP, CLS)', 'Lighthouse score', 'bundle size (KB) reduction', 'conversion rate %', 'test coverage %', 'build or deploy time', 'number of users or sessions', 'accessibility issues fixed', 'team size mentored'],
  bulletPairs: [
    { before: '웹사이트 페이지 로딩 속도 개선 작업', after: 'Reduced Largest Contentful Paint from 3.8s to 1.9s by code-splitting and image optimisation, lifting mobile conversion by 8%' },
    { before: '공통 UI 컴포넌트 라이브러리 개발', after: 'Built a React component library of 40+ components adopted by 6 product teams, cutting new-page build time by 30%' },
    { before: '프론트엔드 테스트 코드 작성 및 CI 구축', after: 'Raised unit test coverage from 35% to 80% and added Playwright checks to CI, reducing production regressions by 45%' },
    { before: '신입 개발자 코드 리뷰 및 교육', after: 'Mentored 3 junior developers through code reviews and pairing, with all three promoted within 18 months' },
  ],
  roleChecks: [
    {
      id: 'frontend-links', title: { en: 'GitHub or portfolio link', ko: 'GitHub / 포트폴리오 링크' }, weight: 8,
      run: (cv) => {
        const p = cv.profile;
        const pass = !!(p.github?.trim() || p.portfolio?.trim());
        return { pass, fix: { en: 'Add a GitHub profile or live portfolio link in your contact details; UK hiring managers often check code before interviewing.', ko: '연락처에 GitHub 프로필이나 포트폴리오 링크를 넣으세요. 영국 채용 담당자는 면접 전에 코드를 확인하는 경우가 많습니다.' } };
      },
    },
    {
      id: 'frontend-stack', title: { en: 'Core front-end stack listed', ko: '핵심 프론트엔드 스택 명시' }, weight: 8,
      run: (cv) => {
        const s = cv.skills.join(' ').toLowerCase();
        const pass = /(javascript|typescript)/.test(s) && /(react|vue|angular|svelte|next)/.test(s);
        return { pass, fix: { en: 'List your language (JavaScript or TypeScript) and framework (React, Vue, Angular...) in Skills so recruiters and ATS can match you.', ko: '스킬에 언어(JavaScript/TypeScript)와 프레임워크(React, Vue, Angular 등)를 명시해 채용 담당자와 ATS가 찾을 수 있게 하세요.' } };
      },
    },
    {
      id: 'frontend-metrics', title: { en: 'Performance or quality numbers in bullets', ko: '성능/품질 수치가 있는 불릿' }, weight: 6,
      run: (cv) => {
        const bullets = cv.experience.flatMap((e) => e.bullets);
        const hits = bullets.filter((b) => /\d/.test(b) && /(LCP|INP|CLS|Lighthouse|conversion|coverage|load|bundle|faster|%|users|ms|\ds)/i.test(b)).length;
        return { pass: hits >= 2, fix: { en: 'Add at least two bullets with measurable results such as load time, Core Web Vitals, conversion or test coverage.', ko: '로딩 시간, Core Web Vitals, 전환율, 테스트 커버리지 같은 측정 가능한 성과가 담긴 불릿을 최소 2개 넣으세요.' }, detail: `${hits} bullet(s) with front-end metrics found` };
      },
    },
  ],
  guideNotes: [
    { en: 'Many UK companies set a take-home or live-coding task (often 2-4 hours): keep it simple, test it, and write a short README explaining your choices.', ko: '영국 기업은 2~4시간짜리 과제나 라이브 코딩을 자주 요구합니다. 단순하게 만들고 테스트를 넣고, 선택 이유를 적은 README를 쓰세요.' },
    { en: 'Accessibility (WCAG) is a legal and cultural expectation in the UK, especially in public sector and retail; mention it with evidence.', ko: '영국에서는 접근성(WCAG)이 법적·문화적으로 중요하며 공공 부문과 리테일에서 특히 그렇습니다. 근거와 함께 언급하세요.' },
    { en: 'Pin 2-3 polished repositories on GitHub with clear READMEs and live demos; they often matter more than a long project list.', ko: 'README와 라이브 데모가 있는 잘 다듬은 저장소 2~3개를 GitHub에 고정하세요. 긴 프로젝트 목록보다 효과적입니다.' },
    { en: 'Expect questions on teamwork, code review and disagreement with designers; prepare STAR stories alongside technical prep.', ko: '협업, 코드 리뷰, 디자이너와의 의견 충돌에 관한 질문이 나옵니다. 기술 준비와 함께 STAR 사례를 준비하세요.' },
  ],
  recommendedTemplates: ['tech', 'modern', 'compact'],
  sample: {
    profile: {
      fullName: 'Cheol-soo Kim', headline: 'Front-end Engineer | React, TypeScript, Accessibility', email: 'cheolsoo.kim@example.com', phone: '+44 7700 900141',
      location: 'London', linkedin: 'linkedin.com/in/cheolsookim', rightToWork: 'Skilled Worker visa eligible; sponsorship required',
      github: 'github.com/cheolsookim', portfolio: 'cheolsookim.example.com',
      summary: 'Front-end engineer with five years building React and TypeScript applications for high-traffic e-commerce platforms. Improved Largest Contentful Paint by 50% and lifted mobile conversion by 8%. Advocates accessibility and testing; seeking a mid-to-senior role at a UK product company.',
    },
    experience: [
      { id: 's1', title: 'Senior Front-end Engineer', employer: 'ShopNest Korea', employerNote: 'E-commerce marketplace, 3M monthly users', location: 'Seoul, South Korea', start: 'Apr 2021', end: 'Present',
        bullets: ['Reduced Largest Contentful Paint from 3.8s to 1.9s via code-splitting and image optimisation, lifting mobile conversion by 8%', 'Built a React component library of 40+ components adopted by 6 product teams, cutting page build time by 30%', 'Raised unit test coverage from 35% to 80% and added Playwright checks to CI', 'Mentored 3 junior developers through code reviews and pairing'] },
      { id: 's2', title: 'Front-end Developer', employer: 'PayLoop', employerNote: 'Fintech start-up, 60 staff', location: 'Seoul, South Korea', start: 'Mar 2019', end: 'Mar 2021',
        bullets: ['Developed a React checkout flow processing 12,000 transactions a day', 'Brought key journeys to WCAG 2.2 AA, resolving 90+ accessibility issues', 'Migrated 120 JavaScript files to TypeScript, reducing runtime errors by 40%'] },
      { id: 's3', title: 'Junior Web Developer', employer: 'Bluegrid Agency', employerNote: 'Digital agency', location: 'Seoul, South Korea', start: 'Jul 2018', end: 'Feb 2019',
        bullets: ['Delivered 8 responsive marketing sites for retail clients', 'Cut average build time by 25% by moving from Gulp to Vite'] },
    ],
    education: [{ id: 'e1', qualification: 'BSc Computer Science', institution: 'Yonsei University', location: 'Seoul, South Korea', start: '2013', end: '2018', details: '' }],
    skills: ['TypeScript', 'JavaScript', 'React', 'Next.js', 'Redux Toolkit', 'Tailwind CSS', 'Jest', 'Playwright', 'Storybook', 'WCAG 2.2', 'GitHub Actions', 'GraphQL'],
    extras: { languages: 'Korean (native), English (professional working)', certifications: 'IAAP Web Accessibility Specialist (WAS)', interests: 'Open-source contributions, bouldering', references: 'Available on request' },
  },
}, extraPrompts);
