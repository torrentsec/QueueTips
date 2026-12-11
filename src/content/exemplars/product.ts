/**
 * Example CVs for product managers: the mid-level and senior versions.
 *
 * Each CV is fictional but realistic: a Korean candidate writing for an English-speaking
 * employer, with numbers in nearly every bullet and no Korean-only conventions (photo, age, family).
 * The graduate and junior versions live in graduate.ts and junior.ts and are merged in
 * index.ts. test/exemplars.check.ts lints every bullet here, so keep it at zero flags.
 */
import type { RoleExemplars } from '../../types';

export const productExemplars: RoleExemplars = {
  mid: {
    profile: {
      fullName: 'Cheol-soo (James) Kim',
      headline: 'Product Manager',
      email: 'cheolsoo.kim@example.com',
      phone: '+44 7700 900 214',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/cheolsookim-pm',
      rightToWork: 'Full right to work in the UK (no sponsorship required)',
      summary: 'Product Manager with nearly eight years in Korean fintech, owning the onboarding and payments journeys of an app with 3.2m monthly users. Lifted activation from 41% to 58% through a redesigned identity-verification flow and a structured experimentation programme. Works closely with engineering, design and compliance. Seeking a Product Manager role in a UK payments or banking product team.',
    },
    experience: [
      {
        id: 'x1', title: 'Product Manager', officialTitle: 'Assistant Manager, Product', employer: 'Toss Payments',
        employerNote: 'Leading Korean fintech serving over 20m registered users', location: 'Seoul, South Korea',
        start: 'Mar 2022', end: 'Present', current: true,
        scope: 'Owns onboarding and payments for an app with 3.2m monthly users; squad of 8 engineers and 2 designers',
        bullets: [
          'Own the onboarding and identity-verification roadmap, prioritising 14 initiatives per half-year against activation and compliance goals',
          'Led a redesign of the verification flow that lifted activation from 41% to 58% and cut drop-off at the document step by 35%',
          'Ran 30+ A/B tests a year with data science, raising the experiment win rate from 18% to 31%',
          'Partnered with legal and risk to launch a new payments limit feature, reducing fraud-related support tickets by 22%',
          'Present quarterly product reviews to the Head of Product and secure c. £450k of additional engineering budget',
        ],
      },
      {
        id: 'x2', title: 'Associate Product Manager', officialTitle: 'Assistant Manager', employer: 'Coupang',
        employerNote: 'Major Korean e-commerce platform listed on the NYSE', location: 'Seoul, South Korea',
        start: 'Jan 2020', end: 'Feb 2022',
        scope: 'Checkout squad of 6 engineers; c. 1.4m orders per day',
        bullets: [
          'Shipped a one-tap payment option that raised checkout conversion by 4.2 percentage points across 1.4m daily orders',
          'Defined requirements and acceptance criteria for 40+ user stories, cutting average delivery time from 9 to 6 weeks',
          'Analysed funnel data in SQL and Amplitude to identify a coupon-stacking bug costing c. £120k a month',
          'Interviewed 25 customers to shape a saved-card redesign, lifting repeat purchase rate by 6%',
        ],
      },
      {
        id: 'x3', title: 'Product Analyst', officialTitle: 'Associate', employer: 'Naver',
        employerNote: "Korea's largest search and internet platform", location: 'Seongnam, South Korea',
        start: 'Jan 2019', end: 'Dec 2019',
        bullets: [
          'Built Looker dashboards tracking retention for 12m monthly users, adopted by 5 product teams',
          'Supported 3 launches with cohort analysis, improving 30-day retention of a new feature by 9%',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Business Administration', institution: 'Yonsei University', location: 'Seoul, South Korea', start: 'Mar 2014', end: 'Feb 2019', details: 'GPA 4.1/4.5 (top 10% of cohort)' },
    ],
    skills: ['Product discovery', 'Roadmapping and prioritisation (RICE)', 'A/B testing', 'SQL', 'Amplitude', 'Looker', 'PRDs and user stories', 'Jira and Confluence', 'Figma', 'User interviews', 'Funnel and cohort analysis'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'Certified Scrum Product Owner (CSPO)',
      interests: 'Organiser, Seoul Product Managers meetup (400 members)',
      references: 'Available on request',
    },
  },
  senior: {
    profile: {
      fullName: 'Young-hee Lee',
      headline: 'Senior Product Manager',
      email: 'younghee.lee@example.com',
      phone: '+44 7700 900 348',
      location: 'Manchester, UK',
      linkedin: 'linkedin.com/in/youngheelee-product',
      rightToWork: 'Settled status',
      summary: 'Senior Product Manager with nearly fifteen years across Korean e-commerce and SaaS, most recently leading a product area of 4 squads and 3 product managers. Grew subscription revenue from c. £9m to c. £16m in three years and built a discovery practice that halved the time from idea to validated roadmap item. Looking to lead a product area in a UK B2B software or marketplace business.',
    },
    experience: [
      {
        id: 'x1', title: 'Senior Product Manager', officialTitle: 'Deputy General Manager, Product', employer: 'Kakao Enterprise',
        employerNote: 'B2B cloud and software arm of Kakao, serving over 3,000 business customers', location: 'Seongnam, South Korea',
        start: 'Apr 2020', end: 'Present', current: true,
        scope: 'Leads a product area of 4 squads (c. 35 people) and 3 product managers; c. £16m ARR',
        bullets: [
          'Led the roadmap for the subscription and billing platform, growing ARR from c. £9m to c. £16m in three years',
          'Manage 3 product managers, running quarterly planning and coaching two towards promotion',
          'Introduced continuous discovery with weekly customer interviews, halving the time from idea to validated roadmap item',
          'Launched a self-serve plan upgrade flow that added c. £1.8m in annual revenue and cut sales-assisted upgrades by 40%',
          'Aligned engineering, sales and finance on pricing changes affecting 3,000 customers, with churn held below 2% a month',
        ],
      },
      {
        id: 'x2', title: 'Product Manager', officialTitle: 'Manager', employer: 'Woowa Brothers',
        employerNote: "Operator of Baemin, Korea's leading food delivery app", location: 'Seoul, South Korea',
        start: 'Mar 2016', end: 'Mar 2020',
        bullets: [
          'Owned the merchant ordering tools roadmap for c. 250,000 restaurants, working with a squad of 9',
          'Launched a menu management redesign that reduced merchant support tickets by 31%',
          'Ran a pricing experiment on promoted listings that generated c. £3.5m in additional annual revenue',
          'Mentored 2 associate product managers, both promoted within 18 months',
        ],
      },
      {
        id: 'x3', title: 'Product Manager', officialTitle: 'Assistant Manager', employer: 'Gmarket',
        employerNote: 'Major Korean online marketplace', location: 'Seoul, South Korea',
        start: 'Jan 2012', end: 'Feb 2016',
        bullets: [
          'Managed the seller onboarding journey, increasing completed registrations by 24% over two years',
          'Introduced SQL-based weekly reporting for 4 teams, replacing manual spreadsheets',
          'Shipped a mobile checkout rebuild on schedule with a team of 7 engineers',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BSc Industrial Engineering', institution: 'Seoul National University', location: 'Seoul, South Korea', start: 'Mar 2007', end: 'Feb 2011', details: 'GPA 3.9/4.3' },
    ],
    skills: ['Product strategy and roadmapping', 'Continuous discovery', 'Pricing and monetisation', 'OKRs', 'SQL', 'Amplitude', 'Experimentation and A/B testing', 'Stakeholder management', 'Team leadership and coaching', 'Jira and Confluence', 'Go-to-market planning'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'Pragmatic Certified Product Manager (PCPM)',
      interests: '',
      references: 'Available on request',
    },
  },
};
