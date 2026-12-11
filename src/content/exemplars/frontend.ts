/**
 * Example CVs for frontend engineers: the mid-level and senior versions.
 *
 * Each CV is fictional but realistic: a Korean candidate writing for an English-speaking
 * employer, with numbers in nearly every bullet and no Korean-only conventions (photo, age, family).
 * The graduate and junior versions live in graduate.ts and junior.ts and are merged in
 * index.ts. test/exemplars.check.ts lints every bullet here, so keep it at zero flags.
 */
import type { RoleExemplars } from '../../types';

export const frontendExemplars: RoleExemplars = {
  mid: {
    profile: {
      fullName: 'Gil-dong (James) Hong',
      headline: 'Front-end Engineer | React, TypeScript and Web Performance',
      email: 'gildong.hong@example.com',
      phone: '+44 7700 900 214',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/gildonghong-dev',
      github: 'github.com/gildonghong-dev',
      portfolio: 'gildonghong.dev',
      rightToWork: 'Full right to work in the UK (no sponsorship required)',
      summary:
        'Front-end engineer with nearly nine years in e-commerce and fintech, building React and TypeScript interfaces used by several million customers a month. Cut Largest Contentful Paint on a checkout journey from 3.8s to 1.9s and raised conversion by 4%. Experienced in accessibility, testing and design-system work. Seeking a product-focused engineering team in the UK.',
    },
    experience: [
      {
        id: 'x1', title: 'Front-end Engineer', officialTitle: 'Assistant Manager', employer: 'Coupang',
        employerNote: 'Leading South Korean e-commerce company, listed on the NYSE, with over 14 million active customers',
        location: 'Seoul, South Korea', start: 'Mar 2022', end: 'Present', current: true,
        scope: 'Checkout squad of 9 engineers; owns the web payment journey',
        bullets: [
          'Cut Largest Contentful Paint on the checkout page from 3.8s to 1.9s through code-splitting and image optimisation',
          'Led the migration of 40 legacy pages from JavaScript to React and TypeScript, reducing production errors by 35%',
          'Built reusable form components used by 6 teams, saving an estimated 120 engineering hours per quarter',
          'Raised Lighthouse accessibility scores from 72 to 96 and fixed all WCAG 2.2 AA issues on core journeys',
          'Introduced Playwright end-to-end tests covering 85% of checkout flows, halving regression bugs per release',
        ],
      },
      {
        id: 'x2', title: 'Front-end Developer', officialTitle: 'Assistant Manager', employer: 'Toss (Viva Republica)',
        employerNote: 'South Korean fintech with over 25 million users, known for its consumer finance app',
        location: 'Seoul, South Korea', start: 'Feb 2020', end: 'Feb 2022',
        bullets: [
          'Built the loan comparison web app in React and Redux, serving 1.2 million monthly users',
          'Reduced bundle size by 42% by removing unused dependencies and lazy-loading routes',
          'Worked with 4 designers to ship a shared component library of 35 components in Storybook',
          'Added unit tests with Jest and React Testing Library, lifting coverage from 31% to 74%',
        ],
      },
      {
        id: 'x3', title: 'Junior Front-end Developer', officialTitle: 'Staff', employer: 'NHN Corporation',
        employerNote: 'Established South Korean technology company operating web platforms and online games',
        location: 'Seongnam, South Korea', start: 'Jan 2018', end: 'Jan 2020',
        bullets: [
          'Developed responsive landing pages in HTML, SCSS and Vue.js for 10 marketing campaigns',
          'Resolved cross-browser defects across 5 browsers, cutting support tickets by 25%',
          'Automated image compression in the build pipeline, reducing page weight by 30%',
        ],
      },
    ],
    education: [
      {
        id: 'e1', qualification: 'BSc Computer Science', institution: 'Korea University', location: 'Seoul, South Korea',
        start: 'Mar 2013', end: 'Feb 2018', details: 'GPA 3.9/4.5 (top 15% of cohort)',
      },
    ],
    skills: ['TypeScript', 'React', 'Next.js', 'Redux Toolkit', 'Jest', 'Playwright', 'Storybook', 'WCAG 2.2', 'Web performance (Core Web Vitals)', 'GraphQL', 'Webpack and Vite', 'Git and CI/CD (GitHub Actions)'],
    extras: {
      languages: 'Korean (native)',
      certifications: '',
      interests: 'Organiser, Seoul React meetup (400 members)',
      references: 'Available on request',
    },
  },
  senior: {
    profile: {
      fullName: 'Young-hee Lee',
      headline: 'Senior Front-end Engineer | React, Design Systems and Accessibility',
      email: 'younghee.lee@example.com',
      phone: '+44 7700 900 387',
      location: 'Manchester, UK',
      linkedin: 'linkedin.com/in/youngheelee-frontend',
      github: 'github.com/youngheelee',
      portfolio: 'youngheelee.dev',
      rightToWork: 'Settled status',
      summary:
        'Senior front-end engineer with nearly sixteen years in consumer web platforms, the last five leading a team of 8. Delivered a design system adopted by 14 product teams and a performance programme that lifted mobile conversion by 9%. Experienced in mentoring, architecture decisions and accessibility standards. Looking for a lead or staff front-end role in the UK.',
    },
    experience: [
      {
        id: 'x1', title: 'Lead Front-end Engineer', officialTitle: 'Deputy General Manager', employer: 'Naver',
        employerNote: 'South Korea\'s largest search and web platform, serving over 40 million users',
        location: 'Seongnam, South Korea', start: 'Apr 2019', end: 'Present', current: true, managedPeople: true,
        bullets: [
          'Lead a team of 8 engineers delivering the shopping web platform to 20 million monthly users',
          'Drove a micro-frontend migration of 12 applications, shortening release cycles from two weeks to two days',
          'Set Core Web Vitals budgets and monitoring, lifting mobile conversion by 9% across key journeys',
          'Mentored 5 engineers through promotion, with 4 progressing to the next grade within two years',
          'Partner with product and design leads to set the front-end roadmap and quarterly priorities',
        ],
      },
      {
        id: 'x2', title: 'Senior Front-end Engineer', officialTitle: 'Manager', employer: 'Kakao',
        employerNote: 'Major South Korean technology company behind KakaoTalk, the country\'s dominant messaging app',
        location: 'Jeju and Seongnam, South Korea', start: 'Mar 2014', end: 'Mar 2019',
        scope: 'Core member of a 15-person web platform group',
        bullets: [
          'Created a React design system of 60 components, adopted by 14 product teams within 18 months',
          'Reduced time to build new screens by 40% through shared patterns and documented standards',
          'Introduced automated accessibility checks in CI, removing 90% of reported WCAG defects',
          'Rebuilt the web chat client in React, supporting 3 million daily active users',
        ],
      },
      {
        id: 'x3', title: 'Front-end Developer', officialTitle: 'Assistant Manager', employer: 'SK Communications',
        employerNote: 'South Korean internet services company, known for the Cyworld social network',
        location: 'Seoul, South Korea', start: 'Jan 2011', end: 'Feb 2014',
        bullets: [
          'Developed interactive web features in JavaScript and jQuery for a platform with 8 million users',
          'Improved page load time by 28% through asset bundling and caching changes',
        ],
      },
    ],
    education: [
      {
        id: 'e1', qualification: 'BSc Computer Science and Engineering', institution: 'Yonsei University', location: 'Seoul, South Korea',
        start: 'Mar 2006', end: 'Feb 2011', details: 'GPA 4.0/4.5',
      },
    ],
    skills: ['TypeScript', 'React', 'Next.js', 'Micro-frontends (Module Federation)', 'Design systems', 'Storybook', 'WCAG 2.2 and ARIA', 'Core Web Vitals', 'Jest and Playwright', 'GraphQL', 'Technical roadmapping', 'Engineering mentoring'],
    extras: {
      languages: 'Korean (native); Japanese (conversational)',
      certifications: '',
      interests: 'Speaker, Seoul Frontend Conference (2023 and 2024)',
      references: 'Available on request',
    },
  },
};
