/**
 * Junior (1–3 years) exemplar CVs: a first full-time job in Korea, sometimes a UK master's, applying for a UK role.
 * Written to the same native standard as the other levels.
 */
import type { CVContent } from '../../types';

const refs = 'Available on request';

export const JUNIOR: Record<string, CVContent> = {
  backend: {
    profile: {
      fullName: 'Gil-dong (Sean) Hong', headline: 'Software Engineer | Kotlin, Spring and AWS',
      email: 'gildong.hong@example.com', phone: '+44 7700 900 163', location: 'Seoul, South Korea', linkedin: 'linkedin.com/in/gildonghong', github: 'github.com/gildonghong',
      rightToWork: 'Will need Skilled Worker visa sponsorship',
      summary: 'Backend engineer with two and a half years at Baemin, South Korea\'s largest food delivery app, building the services that assign riders to orders. Cut rider assignment time by 22% at peak and moved 2 services from a monolith to Kotlin microservices without downtime. Works in Kotlin, Spring Boot, MySQL and AWS. Looking for a backend role in a UK product company.',
    },
    experience: [
      {
        id: 'j1', title: 'Software Engineer', officialTitle: 'Staff', employer: 'Woowa Brothers (Baemin)', employerNote: 'Operator of Baemin, South Korea\'s largest food delivery app',
        location: 'Seoul, South Korea', start: 'Jul 2024', end: 'Present', current: true,
        scope: 'Rider dispatch team of 7 engineers; about 3m orders a day',
        bullets: [
          'Build and run Kotlin and Spring Boot services that assign riders to about 3m orders a day',
          'Cut average rider assignment time at peak from 41 to 32 seconds by caching rider locations in Redis',
          'Moved 2 services out of the monolith with feature flags and a staged cut-over, with no customer-facing downtime',
          'Join the on-call rota one week in six and write the post-incident reviews for my team',
        ],
      },
      {
        id: 'j2', title: 'Software Engineer', officialTitle: 'Staff', employer: 'Woowa Brothers (Baemin)', employerNote: 'Operator of Baemin, South Korea\'s largest food delivery app',
        location: 'Seoul, South Korea', start: 'Jan 2024', end: 'Jun 2024',
        bullets: [
          'Completed the 6-month new graduate programme, shipping 3 features to the order-tracking service',
          'Added contract tests between 4 services, catching 11 breaking changes before release',
        ],
      },
      {
        id: 'j3', title: 'Backend Engineering Intern', employer: 'Kakao', employerNote: 'Operator of KakaoTalk, South Korea\'s main messaging app',
        location: 'Pangyo, South Korea', start: 'Jul 2023', end: 'Aug 2023',
        bullets: ['Built an internal API for gift-card refunds in Java, handling about 2,000 requests a day'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BSc Computer Science and Engineering', institution: 'Sungkyunkwan University', location: 'Seoul, South Korea', start: 'Mar 2017', end: 'Feb 2024',
        details: 'GPA 3.8/4.5; degree paused for two years\' compulsory military service (2018 to 2020)' },
    ],
    skills: ['Kotlin', 'Java', 'Spring Boot', 'MySQL', 'Redis', 'Kafka', 'AWS (EKS, RDS)', 'Docker', 'Contract testing', 'Datadog'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'AWS Certified Developer – Associate (2025)', interests: 'Writes a technical blog on Kotlin coroutines (about 4,000 readers a month)', references: refs },
  },

  data: {
    profile: {
      fullName: 'Young-hee (Jane) Lee', headline: 'Data Analyst | SQL, Python and Tableau',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 274', location: 'London, UK', linkedin: 'linkedin.com/in/youngheelee-data',
      rightToWork: 'Youth Mobility Scheme visa, valid to Jan 2028',
      summary: 'Data analyst with two years at Musinsa, South Korea\'s largest online fashion retailer, supporting the pricing and promotions teams. Built the discount analysis that cut unprofitable promotions by a third and saved about £1.1m a year. Strong in SQL, Python and Tableau, and used to presenting to commercial teams. Looking for a data analyst role in UK retail or e-commerce.',
    },
    experience: [
      {
        id: 'j1', title: 'Data Analyst', officialTitle: 'Staff', employer: 'Musinsa', employerNote: 'South Korea\'s largest online fashion retailer',
        location: 'Seoul, South Korea', start: 'Jan 2024', end: 'Dec 2025',
        scope: 'Supported pricing and promotions teams covering about £600m of annual sales',
        bullets: [
          'Built a promotion profitability model in SQL and Python, cutting loss-making promotions by a third and saving about £1.1m a year',
          'Rebuilt 8 Tableau dashboards on one data model, cutting their refresh time from 3 hours to 20 minutes',
          'Analysed 18 A/B tests on product pages with the product team, and wrote a one-page guide to reading test results',
          'Answered about 25 ad hoc data requests a month from buyers and marketers, most within a day',
        ],
      },
      {
        id: 'j2', title: 'Data Analytics Intern', employer: 'Lotte Card', employerNote: 'Credit card arm of the Lotte group',
        location: 'Seoul, South Korea', start: 'Jul 2023', end: 'Dec 2023',
        bullets: ['Segmented 1.2m cardholders by spending pattern in Python, used to target a campaign that lifted card use by 6%'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BSc Statistics', institution: 'Sookmyung Women\'s University', location: 'Seoul, South Korea', start: 'Mar 2020', end: 'Feb 2024', details: 'GPA 4.0/4.5' },
    ],
    skills: ['SQL', 'Python (pandas, statsmodels)', 'Tableau', 'BigQuery', 'A/B test analysis', 'Pricing analysis', 'Excel', 'dbt (basic)'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'Google Data Analytics Certificate (2023)', interests: 'Kaggle competitions (top 10% in 2 retail forecasting contests)', references: refs },
  },

  finance: {
    profile: {
      fullName: 'Young-hee (Michelle) Lee', headline: 'Assistant Accountant | ACCA Part-qualified',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 385', location: 'Manchester, UK', linkedin: 'linkedin.com/in/youngheelee',
      rightToWork: 'Graduate visa, valid to Nov 2027',
      summary: 'Assistant accountant with two years in the finance team of a Korean electronics parts maker, plus an MSc in Accounting and Finance from the University of Manchester. Cut the month-end close from 9 to 6 working days by automating the accruals and intercompany checks. ACCA part-qualified (9 of 13 exams). Seeking an assistant accountant or management accountant role in the UK.',
    },
    experience: [
      {
        id: 'j1', title: 'Assistant Accountant', officialTitle: 'Staff', employer: 'Daehan Electronic Parts', employerNote: 'Korean maker of circuit-board parts, with about £180m in annual sales',
        location: 'Suwon, South Korea', start: 'Jan 2022', end: 'Jul 2024',
        bullets: [
          'Ran month-end for 2 of the group\'s 5 companies, including accruals, prepayments and bank reconciliations',
          'Automated the accruals and intercompany checks in Excel Power Query, helping cut the close from 9 to 6 working days',
          'Reconciled about 1,500 supplier accounts a quarter and cleared £240k of old unmatched items',
          'Prepared the fixed asset schedules and audit files for the year-end audit, with no audit adjustments in 2023',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Accounting and Finance (Merit)', institution: 'University of Manchester', location: 'Manchester, UK', start: 'Sep 2024', end: 'Sep 2025', details: 'Modules: management accounting, IFRS reporting, corporate finance' },
      { id: 'e2', qualification: 'BA Accounting', institution: 'Chung-Ang University', location: 'Seoul, South Korea', start: 'Mar 2018', end: 'Feb 2022', details: 'GPA 3.8/4.5' },
    ],
    skills: ['Month-end close', 'Reconciliations', 'Accruals and prepayments', 'Fixed assets', 'IFRS', 'Excel (Power Query, pivot tables)', 'SAP (FI)', 'Audit preparation'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'ACCA: 9 of 13 exams passed, working towards the remaining 4', interests: 'Volunteer treasurer for a Manchester Korean community school', references: refs },
  },

  frontend: {
    profile: {
      fullName: 'Cheol-soo (Harry) Kim', headline: 'Front-end Developer | React, Next.js and TypeScript',
      email: 'cheolsoo.kim@example.com', phone: '+44 7700 900 496', location: 'Seoul, South Korea', linkedin: 'linkedin.com/in/cheolsookim', github: 'github.com/cheolsookim',
      rightToWork: 'Will need Skilled Worker visa sponsorship',
      summary: 'Front-end developer with two years at Yanolja, a Korean travel booking platform, working on the hotel search and booking pages. Raised mobile booking conversion by 7% by rebuilding the date picker and room selection in React. Works in React, Next.js and TypeScript, and cares about speed and accessibility. Looking for a front-end role in a UK product team.',
    },
    experience: [
      {
        id: 'j1', title: 'Front-end Developer', officialTitle: 'Staff', employer: 'Yanolja', employerNote: 'Korean travel and hotel booking platform',
        location: 'Seoul, South Korea', start: 'Jan 2025', end: 'Present', current: true,
        scope: 'Hotel search and booking squad; about 400,000 bookings a month',
        bullets: [
          'Build the hotel search and booking pages in React, Next.js and TypeScript for about 400,000 bookings a month',
          'Rebuilt the date picker and room selection, raising mobile booking conversion by 7%',
          'Cut the search page\'s Largest Contentful Paint from 3.4 to 2.1 seconds with server rendering and image resizing',
          'Review about 15 pull requests a week and wrote the team\'s guide to accessible forms',
        ],
      },
      {
        id: 'j2', title: 'Junior Web Developer', officialTitle: 'Staff', employer: 'Studio Dalbit', employerNote: 'Seoul web agency of 20 people building sites for brands',
        location: 'Seoul, South Korea', start: 'Feb 2024', end: 'Dec 2024',
        bullets: [
          'Built 9 marketing sites for cosmetics and food brands, each delivered on time against a 4 to 6 week plan',
          'Set up a shared component library that cut build time for a new site from 5 weeks to about 4',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BSc Software Engineering', institution: 'Kookmin University', location: 'Seoul, South Korea', start: 'Mar 2018', end: 'Feb 2024',
        details: 'GPA 3.6/4.5; degree paused for two years\' compulsory military service (2019 to 2021)' },
    ],
    skills: ['React', 'Next.js', 'TypeScript', 'CSS (modules, Tailwind)', 'Web performance (Core Web Vitals)', 'Accessibility (WCAG 2.2)', 'Jest and Playwright', 'Storybook', 'Git'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Speaker at FEConf Korea 2025 on date-picker accessibility', references: refs },
  },

  marketing: {
    profile: {
      fullName: 'Young-hee (Hailey) Lee', headline: 'Marketing Executive | Social, CRM and Paid Media',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 517', location: 'London, UK', linkedin: 'linkedin.com/in/youngheelee',
      rightToWork: 'Youth Mobility Scheme visa, valid to Sep 2027',
      summary: 'Marketing executive with two and a half years at Amorepacific, South Korea\'s largest beauty company, running social and CRM campaigns for a skincare brand. Grew the brand\'s Instagram following from 180,000 to 310,000 and raised email revenue by 24%. Confident with Meta Ads, Braze and creator partnerships. Looking for a marketing executive role in UK beauty, retail or consumer brands.',
    },
    experience: [
      {
        id: 'j1', title: 'Marketing Executive', officialTitle: 'Staff', employer: 'Amorepacific', employerNote: 'South Korea\'s largest beauty company, owner of Sulwhasoo and Laneige',
        location: 'Seoul, South Korea', start: 'Jan 2023', end: 'Jul 2025',
        scope: 'Social and CRM for one skincare brand; monthly media budget of about £60k',
        bullets: [
          'Grew the brand\'s Instagram following from 180,000 to 310,000 with a weekly content calendar and 3 creator series',
          'Ran Meta and Naver ad campaigns on a budget of about £60k a month, cutting cost per purchase by 19%',
          'Rebuilt the welcome and win-back emails in Braze, raising email revenue by 24% in a year',
          'Briefed and managed 40 creators for 2 product launches, which sold out the first stock in 9 days',
        ],
      },
      {
        id: 'j2', title: 'Marketing Intern', employer: 'Cheil Worldwide', employerNote: 'Samsung group\'s advertising agency',
        location: 'Seoul, South Korea', start: 'Jul 2022', end: 'Dec 2022',
        bullets: ['Researched 12 competitor campaigns and wrote the summary used in a pitch the agency won'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Media and Communication', institution: 'Sogang University', location: 'Seoul, South Korea', start: 'Mar 2019', end: 'Feb 2023', details: 'GPA 3.9/4.5' },
    ],
    skills: ['Social media marketing', 'Influencer and creator marketing', 'Meta Ads', 'Google Ads', 'CRM and email (Braze)', 'Content calendars', 'Google Analytics 4', 'Canva and Figma basics'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'Meta Certified Digital Marketing Associate (2024)', interests: 'Runs a skincare review account with 12,000 followers', references: refs },
  },

  'mgmt-consultant': {
    profile: {
      fullName: 'Gil-dong (Jason) Hong', headline: 'Business Analyst | Strategy Consulting',
      email: 'gildong.hong@example.com', phone: '+44 7700 900 628', location: 'Seoul, South Korea', linkedin: 'linkedin.com/in/gildonghong',
      rightToWork: 'Will need Skilled Worker visa sponsorship',
      summary: 'Business analyst with two years at Roland Berger in Seoul, on 7 projects for automotive, battery and retail clients. Built the cost model behind a battery maker\'s decision to move a £300m plant to Hungary. Strong in Excel modelling, interviews and turning analysis into slides a board can follow. Looking for a consultant role at a UK strategy or operations consultancy.',
    },
    experience: [
      {
        id: 'j1', title: 'Business Analyst', officialTitle: 'Consultant', employer: 'Roland Berger', employerNote: 'Global strategy consultancy; Seoul office of about 80 consultants',
        location: 'Seoul, South Korea', start: 'Jan 2024', end: 'Present', current: true,
        scope: '7 projects in automotive, batteries and retail; teams of 3 to 6',
        bullets: [
          'Built the plant cost model behind a battery maker\'s decision on a £300m site in Hungary',
          'Ran 25 customer and dealer interviews for a carmaker\'s European pricing review, and wrote the findings section',
          'Cleaned and analysed 2 years of store data for a retailer, finding 14 stores that lost money in every month',
          'Draft the weekly steering committee slides for the engagement manager and keep the issue tracker',
        ],
      },
      {
        id: 'j2', title: 'Research Intern', employer: 'Hyundai Research Institute', employerNote: 'Economic research arm of the Hyundai group',
        location: 'Seoul, South Korea', start: 'Jul 2023', end: 'Dec 2023',
        bullets: ['Wrote 4 sections of a quarterly report on Korean export trends, read by about 2,000 subscribers'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Business Administration', institution: 'Yonsei University', location: 'Seoul, South Korea', start: 'Mar 2017', end: 'Feb 2024',
        details: 'GPA 4.0/4.3; degree paused for 21 months\' compulsory military service (2019 to 2021); exchange term at Bocconi University (2022)' },
    ],
    skills: ['Excel modelling', 'Market sizing', 'Cost and operations analysis', 'Interview programmes', 'PowerPoint storylines', 'Alteryx', 'Tableau', 'SQL (basic)'],
    extras: { languages: 'Korean (native); English (fluent); German (basic)', certifications: '', interests: 'Marathon runner (Seoul Marathon 2025, 3h28m)', references: refs },
  },

  other: {
    profile: {
      fullName: 'Young-hee (Irene) Lee', headline: 'Operations Coordinator | Customer and Supplier Operations',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 739', location: 'Glasgow, UK', linkedin: 'linkedin.com/in/youngheelee',
      rightToWork: 'Full right to work in the UK (spouse visa)',
      summary: 'Operations coordinator with two years at Coupang, South Korea\'s largest online retailer, keeping 120 marketplace sellers stocked and on time. Cut late seller deliveries by 31% with a weekly scorecard and a shared issue log. Organised, good with numbers and calm with difficult suppliers. Looking for an operations, supply chain or customer operations role in Glasgow or remotely.',
    },
    experience: [
      {
        id: 'j1', title: 'Operations Coordinator', officialTitle: 'Staff', employer: 'Coupang', employerNote: 'South Korea\'s largest online retailer, listed on the NYSE',
        location: 'Seoul, South Korea', start: 'Mar 2023', end: 'Apr 2025',
        scope: '120 marketplace sellers in home and kitchen; about £35m of annual sales',
        bullets: [
          'Managed day-to-day operations for 120 marketplace sellers with about £35m of annual sales',
          'Introduced a weekly seller scorecard and shared issue log, cutting late deliveries by 31% in 6 months',
          'Resolved about 80 seller and customer escalations a month, 90% within 2 working days',
          'Planned stock for 3 peak sales events with sellers, keeping out-of-stock items under 4%',
        ],
      },
      {
        id: 'j2', title: 'Customer Service Adviser', officialTitle: 'Contract staff', employer: 'Coupang', employerNote: 'South Korea\'s largest online retailer, listed on the NYSE',
        location: 'Seoul, South Korea', start: 'Mar 2022', end: 'Feb 2023',
        bullets: ['Handled about 60 customer calls and chats a day, with a satisfaction score of 4.8 out of 5'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA English Language and Literature', institution: 'Dongguk University', location: 'Seoul, South Korea', start: 'Mar 2018', end: 'Feb 2022', details: 'GPA 3.6/4.5' },
    ],
    skills: ['Supplier management', 'Stock planning', 'Escalation handling', 'Excel (pivot tables, XLOOKUP)', 'Google Sheets', 'Zendesk', 'Process documentation'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Volunteer English–Korean interpreter at a Glasgow community centre', references: refs },
  },

  product: {
    profile: {
      fullName: 'Young-hee (Diana) Lee', headline: 'Associate Product Manager | Growth and Onboarding',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 841', location: 'London, UK', linkedin: 'linkedin.com/in/youngheelee-pm',
      rightToWork: 'Graduate visa, valid to Nov 2027',
      summary: 'Associate product manager with two years at Ridi, a Korean e-book and webtoon platform, owning the free-trial and onboarding journey, followed by an MSc from LSE. Lifted trial-to-paid conversion from 11% to 15% through 14 onboarding experiments. Confident with SQL, user research and writing specs engineers can build from. Seeking an associate or product manager role in a UK consumer product.',
    },
    experience: [
      {
        id: 'j1', title: 'Associate Product Manager', officialTitle: 'Staff', employer: 'Ridi', employerNote: 'Korean e-book and webtoon platform with about 9m users',
        location: 'Seoul, South Korea', start: 'Jul 2022', end: 'Jul 2024',
        scope: 'Free-trial and onboarding journey; squad of 5 engineers and 1 designer',
        bullets: [
          'Owned the free-trial and onboarding journey, lifting trial-to-paid conversion from 11% to 15% through 14 experiments',
          'Wrote specs and acceptance criteria for about 60 user stories, and ran the squad\'s fortnightly planning',
          'Interviewed 30 lapsed readers and turned the findings into a reading-reminder feature that cut 30-day churn by 8%',
          'Built a weekly funnel dashboard in SQL and Redash that the whole product team used for planning',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Management of Information Systems and Digital Innovation (Merit)', institution: 'London School of Economics', location: 'London, UK', start: 'Sep 2024', end: 'Sep 2025', details: 'Dissertation: how subscription apps design cancellation' },
      { id: 'e2', qualification: 'BA Psychology', institution: 'Korea University', location: 'Seoul, South Korea', start: 'Mar 2018', end: 'Feb 2022', details: 'GPA 4.1/4.5' },
    ],
    skills: ['Product discovery', 'Experiment design', 'SQL', 'Redash and Amplitude', 'User interviews', 'Specs and user stories', 'Jira', 'Figma (wireframes)'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Mentor for women moving into product roles (ADPList)', references: refs },
  },

  'project-ops': {
    profile: {
      fullName: 'Cheol-soo (Tony) Kim', headline: 'Project Coordinator | Construction and Infrastructure',
      email: 'cheolsoo.kim@example.com', phone: '+44 7700 900 952', location: 'Birmingham, UK', linkedin: 'linkedin.com/in/cheolsookim',
      rightToWork: 'Graduate visa, valid to Nov 2027',
      summary: 'Project coordinator with two years at Samsung C&T on a £400m semiconductor plant build, then an MSc in Construction Project Management from the University of Birmingham. Ran the change log and progress reports for a package of 35 subcontractors and helped recover a 6-week delay. Organised, firm on actions and comfortable on site. Seeking a project coordinator or assistant project manager role in UK construction or infrastructure.',
    },
    experience: [
      {
        id: 'j1', title: 'Project Coordinator', officialTitle: 'Staff', employer: 'Samsung C&T', employerNote: 'Construction and trading arm of the Samsung group',
        location: 'Pyeongtaek, South Korea', start: 'Jul 2022', end: 'Jul 2024',
        scope: 'Mechanical and electrical package of a £400m semiconductor plant; 35 subcontractors',
        bullets: [
          'Ran the change log for a mechanical and electrical package with 35 subcontractors, processing about 120 changes',
          'Wrote the weekly progress report for the client and project director, tracking 900 activities against the baseline',
          'Set up a daily look-ahead meeting with 6 site supervisors that helped recover a 6-week delay in 4 months',
          'Checked about £2m of subcontractor payment claims a month against measured work, cutting disputed claims by a quarter',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Construction Project Management (Merit)', institution: 'University of Birmingham', location: 'Birmingham, UK', start: 'Sep 2024', end: 'Sep 2025', details: 'Dissertation: early warning signs of delay on UK rail projects' },
      { id: 'e2', qualification: 'BEng Architectural Engineering', institution: 'Inha University', location: 'Incheon, South Korea', start: 'Mar 2016', end: 'Feb 2022',
        details: 'GPA 3.7/4.5; degree paused for two years\' compulsory military service (2017 to 2019)' },
    ],
    skills: ['Change control', 'Progress reporting', 'Primavera P6', 'MS Project', 'Cost tracking', 'Subcontractor coordination', 'NEC4 basics', 'Excel'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'APM Project Fundamentals Qualification (2025); CSCS card', interests: 'Plays in a Birmingham Sunday football league', references: refs },
  },

  'tech-consultant': {
    profile: {
      fullName: 'Young-hee (Sophia) Lee', headline: 'Associate Consultant | Salesforce and CRM',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 064', location: 'London, UK', linkedin: 'linkedin.com/in/youngheelee',
      rightToWork: 'Youth Mobility Scheme visa, valid to Apr 2028',
      summary: 'Associate consultant with two and a half years at Accenture Korea, delivering Salesforce projects for a bank and a carmaker. Configured the service console that cut a bank\'s average complaint handling time by 26%. Salesforce Certified Administrator and Platform App Builder, confident in workshops with business users. Looking for a CRM or Salesforce consultant role in London.',
    },
    experience: [
      {
        id: 'j1', title: 'Associate Consultant', officialTitle: 'Analyst', employer: 'Accenture Korea', employerNote: 'Korean arm of the global consulting and technology firm',
        location: 'Seoul, South Korea', start: 'Jul 2023', end: 'Jan 2026',
        scope: '2 Salesforce projects; teams of 12 and 20',
        bullets: [
          'Configured a Salesforce Service Cloud console for 400 bank agents, cutting average complaint handling time by 26%',
          'Ran 15 requirements workshops with service and sales teams and turned them into 140 user stories',
          'Built 30 flows and validation rules for a carmaker\'s dealer CRM, replacing 4 manual approval steps',
          'Wrote test scripts and led user testing with 25 dealers, closing 180 defects before go-live',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Business Administration and Computer Science (double major)', institution: 'Hankuk University of Foreign Studies', location: 'Seoul, South Korea', start: 'Mar 2019', end: 'Feb 2023', details: 'GPA 3.8/4.5' },
    ],
    skills: ['Salesforce Service Cloud', 'Salesforce Sales Cloud', 'Flows and validation rules', 'Requirements workshops', 'User stories', 'User acceptance testing', 'Jira', 'SQL (basic)'],
    extras: { languages: 'Korean (native); English (fluent); Spanish (intermediate)', certifications: 'Salesforce Certified Administrator (2023); Salesforce Certified Platform App Builder (2024)', interests: 'Volunteer Salesforce admin for a London refugee charity', references: refs },
  },

  ux: {
    profile: {
      fullName: 'Young-hee (Ellie) Lee', headline: 'Product Designer | Research-led Mobile Design',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 175', location: 'Seoul, South Korea', linkedin: 'linkedin.com/in/youngheelee', portfolio: 'youngheelee.design',
      rightToWork: 'Will need Skilled Worker visa sponsorship',
      summary: 'Product designer with two and a half years at Kakao Bank, designing savings and loan journeys for an app with 24m customers. Redesigned the loan application, raising completion from 38% to 51%. Runs her own usability tests and works closely with engineers on Figma components. Looking for a product designer role in a UK fintech or consumer product.',
    },
    experience: [
      {
        id: 'j1', title: 'Product Designer', officialTitle: 'Staff', employer: 'Kakao Bank', employerNote: 'South Korea\'s largest digital bank, with about 24m customers',
        location: 'Seongnam, South Korea', start: 'Jul 2023', end: 'Present', current: true,
        scope: 'Savings and loans squad; 1 of 2 designers',
        bullets: [
          'Design the savings and loan journeys in an app used by about 24m customers',
          'Redesigned the personal loan application, raising completion from 38% to 51%',
          'Run usability tests with about 8 customers a month and share the clips with the squad within a week',
          'Added 22 components to the bank\'s Figma design system, with usage notes for engineers',
        ],
      },
      {
        id: 'j2', title: 'UX Design Intern', employer: 'Naver', employerNote: 'South Korea\'s largest search and internet platform',
        location: 'Seongnam, South Korea', start: 'Jan 2023', end: 'Jun 2023',
        bullets: ['Designed 3 versions of a map review screen and tested them with 15 users; the winning version lifted reviews by 12%'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Visual Communication Design', institution: 'Hongik University', location: 'Seoul, South Korea', start: 'Mar 2019', end: 'Feb 2023', details: 'GPA 3.9/4.5' },
    ],
    skills: ['Interaction design', 'Usability testing', 'Figma (components, prototyping)', 'Design systems', 'Mobile app design', 'Accessibility (WCAG 2.2)', 'Journey mapping', 'Protopie'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Illustrates a weekly webcomic with about 9,000 readers', references: refs },
  },
};
