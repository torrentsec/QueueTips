/**
 * Graduate (신입) exemplar CVs: a Korean first degree, often a UK master's, internships and part-time work.
 * Written to the same native standard as the mid and senior exemplars.
 */
import type { CVContent } from '../../types';

const refs = 'Available on request';

export const GRADUATE: Record<string, CVContent> = {
  backend: {
    profile: {
      fullName: 'Cheol-soo (Daniel) Kim', headline: 'Graduate Software Engineer | Java, Python and AWS',
      email: 'cheolsoo.kim@example.com', phone: '+44 7700 900 214', location: 'Manchester, UK', linkedin: 'linkedin.com/in/cheolsookim-dev', github: 'github.com/cheolsookim',
      rightToWork: 'Graduate visa, valid to Nov 2027 (no sponsorship needed until then)',
      summary: 'Computer science graduate with a 2025 MSc from the University of Manchester and a six-month backend internship at a Korean fintech. Built a payments reconciliation service in Java and Spring Boot that now handles 40,000 transactions a day. Comfortable with SQL, Docker and AWS, and used to code review and on-call rotas. Looking for a graduate backend role in a UK product team.',
    },
    experience: [
      {
        id: 'g1', title: 'Backend Engineering Intern', employer: 'Toss Payments', employerNote: 'Payments arm of Toss, South Korea\'s largest fintech app',
        location: 'Seoul, South Korea', start: 'Jan 2024', end: 'Jun 2024',
        bullets: [
          'Built a reconciliation service in Java and Spring Boot that matches 40,000 card transactions a day, replacing a manual spreadsheet check',
          'Cut a slow settlement query from 9 seconds to 400 milliseconds by adding two indexes and rewriting a join in PostgreSQL',
          'Wrote 120 unit and integration tests, raising coverage of the settlement module from 48% to 81%',
          'Covered on-call shifts in the last two months, fixing 3 production incidents alongside a senior engineer',
        ],
      },
      {
        id: 'g2', title: 'Teaching Assistant (part-time)', employer: 'Yonsei University', employerNote: 'One of South Korea\'s top three universities',
        location: 'Seoul, South Korea', start: 'Mar 2023', end: 'Dec 2023',
        bullets: [
          'Ran weekly lab sessions on data structures for 45 second-year students and marked 300 assignments',
          'Wrote an automated test harness for coursework in Python, cutting marking time per assignment from 20 to 5 minutes',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Advanced Computer Science (Merit)', institution: 'University of Manchester', location: 'Manchester, UK', start: 'Sep 2024', end: 'Sep 2025',
        details: 'Dissertation: an event-sourced order service on AWS Lambda, load-tested to 2,000 requests a second' },
      { id: 'e2', qualification: 'BSc Computer Science', institution: 'Yonsei University', location: 'Seoul, South Korea', start: 'Mar 2018', end: 'Feb 2024',
        details: 'GPA 3.9/4.5; degree paused for two years\' compulsory military service (2019 to 2021)' },
    ],
    skills: ['Java', 'Spring Boot', 'Python', 'PostgreSQL', 'REST APIs', 'Docker', 'AWS (Lambda, ECS, RDS)', 'Git', 'JUnit', 'CI/CD (GitHub Actions)'],
    extras: { languages: 'Korean (native); English (fluent, IELTS Academic 7.5)', certifications: 'AWS Certified Cloud Practitioner (2025)', interests: 'Maintainer of a small open-source Korean address parser (300 GitHub stars)', references: refs },
  },

  data: {
    profile: {
      fullName: 'Young-hee (Sophie) Lee', headline: 'Graduate Data Analyst | SQL, Python and Power BI',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 452', location: 'London, UK', linkedin: 'linkedin.com/in/youngheelee-data',
      rightToWork: 'Youth Mobility Scheme visa, valid to Aug 2028',
      summary: 'Statistics graduate with an MSc in Business Analytics from Warwick and two analytics internships in Korean retail. Built a demand forecast that cut stock write-offs by 11% in a 12-store pilot at a 140-store chain. Strong in SQL, Python and Power BI, and at explaining findings to non-technical teams. Seeking a graduate analyst role in retail, consumer or financial services.',
    },
    experience: [
      {
        id: 'g1', title: 'Data Analyst Intern', employer: 'E-Mart', employerNote: 'South Korea\'s largest hypermarket chain, with about 140 stores',
        location: 'Seoul, South Korea', start: 'Jul 2024', end: 'Aug 2024',
        bullets: [
          'Built a weekly demand forecast in Python for 300 fresh-food products, cutting stock write-offs in 12 pilot stores by 11%',
          'Rebuilt a store performance report in Power BI, replacing 14 Excel files that took a day a week to update',
          'Presented findings to the category director and 6 buyers, who extended the forecast to 40 stores',
        ],
      },
      {
        id: 'g2', title: 'Marketing Analytics Intern', employer: 'Musinsa', employerNote: 'South Korea\'s largest online fashion retailer',
        location: 'Seoul, South Korea', start: 'Jan 2024', end: 'Feb 2024',
        bullets: [
          'Analysed 2 million app sessions in SQL to find where first-time buyers dropped out of checkout',
          'Designed an A/B test on the delivery-cost message that lifted first-order conversion by 4%',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Business Analytics (Distinction)', institution: 'University of Warwick', location: 'Coventry, UK', start: 'Sep 2024', end: 'Sep 2025',
        details: 'Dissertation with a UK grocer: predicting basket size from loyalty data (gradient boosting, R² 0.71)' },
      { id: 'e2', qualification: 'BSc Statistics', institution: 'Korea University', location: 'Seoul, South Korea', start: 'Mar 2020', end: 'Feb 2024', details: 'GPA 4.0/4.5' },
    ],
    skills: ['SQL', 'Python (pandas, scikit-learn)', 'Power BI', 'Excel (Power Query)', 'A/B testing', 'Forecasting', 'Regression and classification', 'Data visualisation', 'Git'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'Microsoft Certified: Power BI Data Analyst Associate (2025)', interests: 'Volunteer data analyst for a London food bank, mapping weekly demand', references: refs },
  },

  marketing: {
    profile: {
      fullName: 'Young-hee (Jenny) Lee', headline: 'Graduate Marketing Executive | Social, Content and CRM',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 618', location: 'London, UK', linkedin: 'linkedin.com/in/youngheelee-mktg',
      rightToWork: 'Youth Mobility Scheme visa, valid to Mar 2028',
      summary: 'Marketing graduate with a year of agency and in-house experience in Seoul, mostly in beauty and fashion. Ran a TikTok series that grew a skincare brand\'s UK-facing account from 2,000 to 38,000 followers in five months. Confident with Meta Ads, Klaviyo and GA4, and writes copy in English and Korean. Seeking a graduate marketing role with a consumer brand in London.',
    },
    experience: [
      {
        id: 'g1', title: 'Social Media Executive', officialTitle: 'Staff', employer: 'Cheil Worldwide', employerNote: 'South Korea\'s largest advertising agency, part of the Samsung group',
        location: 'Seoul, South Korea', start: 'Jan 2025', end: 'Oct 2025',
        bullets: [
          'Planned and ran a 20-part TikTok series for a skincare client, growing its English-language account from 2,000 to 38,000 followers in five months',
          'Managed a £60k paid social budget on Meta and TikTok across 3 campaigns, beating the client\'s cost-per-click target by 22%',
          'Wrote weekly performance reports in GA4 and Looker Studio for 4 client teams',
        ],
      },
      {
        id: 'g2', title: 'CRM Marketing Intern', employer: 'Amorepacific', employerNote: 'South Korea\'s largest beauty and cosmetics company',
        location: 'Seoul, South Korea', start: 'Jul 2024', end: 'Dec 2024',
        bullets: [
          'Set up 6 automated email flows in Klaviyo for the brand\'s new UK online store, which drove 18% of its first-quarter sales',
          'Tested 12 subject lines and send times, raising average open rates from 21% to 29%',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Media and Communication', institution: 'Sogang University', location: 'Seoul, South Korea', start: 'Mar 2020', end: 'Feb 2025',
        details: 'GPA 4.1/4.5; exchange semester at the University of Leeds (2023)' },
    ],
    skills: ['Paid social (Meta Ads, TikTok Ads)', 'Content planning', 'Copywriting (English and Korean)', 'Klaviyo', 'GA4', 'Looker Studio', 'Canva and CapCut', 'Influencer outreach'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'Google Ads Search Certification (2025)', interests: 'Runs a bilingual K-beauty review blog (6,000 monthly readers)', references: refs },
  },

  finance: {
    profile: {
      fullName: 'Gil-dong (Henry) Hong', headline: 'Graduate Finance Analyst | ACCA student',
      email: 'gildong.hong@example.com', phone: '+44 7700 900 377', location: 'Edinburgh, UK', linkedin: 'linkedin.com/in/gildonghong',
      rightToWork: 'Graduate visa, valid to Nov 2027',
      summary: 'Accounting and finance graduate (MSc, University of Edinburgh) with an audit internship at Samjong KPMG and ACCA exams in progress (6 of 13 passed). Comfortable with month-end tasks, reconciliations and building models in Excel. Met every reporting deadline in both roles. Seeking a graduate finance or audit role with ACCA study support.',
    },
    experience: [
      {
        id: 'g1', title: 'Audit Intern', employer: 'Samjong KPMG', employerNote: 'KPMG\'s member firm in South Korea',
        location: 'Seoul, South Korea', start: 'Dec 2023', end: 'Feb 2024',
        bullets: [
          'Tested revenue and receivables for 2 manufacturing clients with combined turnover of c. £900m during year-end audit season',
          'Reconciled 1,400 supplier balances and traced 23 differences to source documents for the senior auditor',
          'Built an Excel tool to sample and document journal entries, cutting the team\'s preparation time by a day per client',
        ],
      },
      {
        id: 'g2', title: 'Finance Assistant (part-time)', employer: 'Edinburgh University Students\' Association', employerNote: 'Student union running shops, cafés and events',
        location: 'Edinburgh, UK', start: 'Nov 2024', end: 'Aug 2025',
        bullets: [
          'Processed 250 purchase invoices a month in Xero and matched them to purchase orders',
          'Prepared weekly cash reports for 4 outlets and flagged a till discrepancy of £2,300',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Accounting and Finance (Merit)', institution: 'University of Edinburgh', location: 'Edinburgh, UK', start: 'Sep 2024', end: 'Sep 2025',
        details: 'Modules: financial reporting (IFRS), corporate finance, auditing' },
      { id: 'e2', qualification: 'BA Business Administration', institution: 'Sungkyunkwan University', location: 'Seoul, South Korea', start: 'Mar 2018', end: 'Feb 2024', details: 'GPA 3.9/4.5; degree paused for two years\' compulsory military service (2019 to 2021)' },
    ],
    skills: ['Financial reporting (IFRS)', 'Reconciliations', 'Month-end close', 'Excel (pivot tables, XLOOKUP, Power Query)', 'Xero', 'Financial modelling', 'Audit sampling'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'ACCA: 6 of 13 exams passed (FA, MA, LW, PM, TX, FR); working towards the remaining 7', interests: 'Treasurer of the university Korean Society (£14k annual budget)', references: refs },
  },

  ux: {
    profile: {
      fullName: 'Young-hee Lee', headline: 'Junior Product Designer | User research and interaction design',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 885', location: 'Bristol, UK', linkedin: 'linkedin.com/in/youngheelee', portfolio: 'youngheelee.design',
      rightToWork: 'Graduate visa, valid to Oct 2027',
      summary: 'Product designer with an MA in User Experience Design and a design internship at Kakao. Redesigned a hospital booking flow that cut drop-off by a quarter in testing. Runs interviews and usability tests, prototypes in Figma and designs to WCAG 2.2 AA. Seeking a junior product or UX design role in a UK digital team.',
    },
    experience: [
      {
        id: 'g1', title: 'Product Design Intern', employer: 'Kakao Healthcare', employerNote: 'Digital health arm of Kakao, the company behind South Korea\'s main messaging app',
        location: 'Seongnam, South Korea', start: 'Jul 2023', end: 'Dec 2023',
        bullets: [
          'Redesigned the outpatient booking flow after 8 patient interviews, cutting drop-off by 26% in moderated tests with 15 users',
          'Added 14 accessible components to the design system in Figma, each checked against WCAG 2.1 AA',
          'Ran 3 remote usability studies and shared clips and findings with 2 product squads',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MA User Experience Design (Distinction)', institution: 'University of the West of England', location: 'Bristol, UK', start: 'Sep 2024', end: 'Sep 2025',
        details: 'Major project with a Bristol charity: a benefits-checker prototype tested with 20 users, adopted for the charity\'s 2026 website' },
      { id: 'e2', qualification: 'BA Visual Communication Design', institution: 'Hongik University', location: 'Seoul, South Korea', start: 'Mar 2019', end: 'Feb 2024', details: 'GPA 4.2/4.5' },
    ],
    skills: ['User research and interviews', 'Usability testing', 'Interaction design', 'Figma (prototyping, design systems)', 'Information architecture', 'Accessibility (WCAG 2.2)', 'Workshop facilitation', 'HTML and CSS basics'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Volunteer designer for a Bristol refugee charity\'s website', references: refs },
  },
  frontend: {
    profile: {
      fullName: 'Young-hee (Erin) Lee', headline: 'Graduate Front-end Developer | React and TypeScript',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 452', location: 'London, UK', linkedin: 'linkedin.com/in/youngheelee-dev', github: 'github.com/youngheelee',
      rightToWork: 'Youth Mobility Scheme visa, valid to Mar 2028',
      summary: 'Computer science graduate from Hanyang University with a six-month front-end internship at Kurly, a Korean online grocer. Cut product page load time by 39% on mid-range phones and wrote the tests that kept the cart stable through a redesign. Works in React, TypeScript and CSS, with a habit of checking accessibility before shipping. Looking for a graduate front-end role in a UK product team.',
    },
    experience: [
      {
        id: 'g1', title: 'Front-end Engineering Intern', employer: 'Kurly', employerNote: 'Korean online grocery app with next-morning delivery',
        location: 'Seoul, South Korea', start: 'Jul 2024', end: 'Dec 2024',
        bullets: [
          'Built 6 React and TypeScript components for the checkout page, which handles about 90,000 orders a day',
          'Cut the product list page\'s load time from 3.1 to 1.9 seconds on mid-range phones by lazy-loading images and splitting the bundle',
          'Wrote 140 Jest and Testing Library tests, raising coverage of the cart module from 35% to 72%',
          'Fixed 25 issues from an axe accessibility audit, including keyboard traps in 2 modal dialogs',
        ],
      },
      {
        id: 'g2', title: 'Web Developer (part-time)', employer: 'Hanyang University Library', employerNote: 'Library serving about 37,000 students',
        location: 'Seoul, South Korea', start: 'Mar 2023', end: 'Jun 2024',
        bullets: [
          'Rebuilt the study-room booking page in Vue, cutting double bookings from about 40 a month to 3',
          'Published content updates for the library website within a day of each request, handling about 30 a month',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BSc Computer Science', institution: 'Hanyang University', location: 'Seoul, South Korea', start: 'Mar 2021', end: 'Feb 2025',
        details: 'GPA 3.8/4.5; final-year project: an offline-first bus timetable app used by 1,100 students' },
    ],
    skills: ['React', 'TypeScript', 'JavaScript', 'HTML and CSS', 'Vue', 'Jest and Testing Library', 'Accessibility (WCAG 2.2)', 'Web performance', 'Git', 'Figma (handoff)'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Contributor to an open-source Korean font-loading library', references: refs },
  },

  'mgmt-consultant': {
    profile: {
      fullName: 'Cheol-soo (David) Kim', headline: 'Graduate Business Analyst | Strategy and Market Analysis',
      email: 'cheolsoo.kim@example.com', phone: '+44 7700 900 563', location: 'London, UK', linkedin: 'linkedin.com/in/cheolsookim',
      rightToWork: 'Graduate visa, valid to Nov 2027',
      summary: 'Economics graduate from Seoul National University with an MSc in Management from Imperial College London and a strategy internship at Kearney in Seoul. Built a market model used in a client\'s £40m investment case and found £1.2m of duplicate supplier spend in procurement data. Strong in Excel modelling, interviews and clear written findings. Seeking a graduate consulting or business analyst role.',
    },
    experience: [
      {
        id: 'g1', title: 'Strategy Intern', employer: 'Kearney', employerNote: 'Global management consultancy; Seoul office of about 60 consultants',
        location: 'Seoul, South Korea', start: 'Jan 2024', end: 'Jun 2024',
        bullets: [
          'Built a market-sizing model for electric bus chargers in 4 Southeast Asian countries, used in the client\'s £40m investment case',
          'Ran 18 expert interviews and wrote up the findings as a 30-page pack for the partner and client',
          'Analysed 3 years of procurement data (120,000 lines) in Excel, finding £1.2m of spend split across duplicate suppliers',
        ],
      },
      {
        id: 'g2', title: 'Research Assistant (part-time)', employer: 'Seoul National University', employerNote: 'South Korea\'s leading national university',
        location: 'Seoul, South Korea', start: 'Mar 2022', end: 'Dec 2022',
        bullets: [
          'Collected and coded survey responses from 1,200 small business owners for a study of minimum wage effects',
          'Wrote Stata scripts that cut the weekly data-cleaning task from a day to 2 hours',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Management (Merit)', institution: 'Imperial College London', location: 'London, UK', start: 'Sep 2024', end: 'Sep 2025',
        details: 'Consulting project for a London housing association: 3 changes to repairs scheduling, adopted by the board' },
      { id: 'e2', qualification: 'BA Economics', institution: 'Seoul National University', location: 'Seoul, South Korea', start: 'Mar 2017', end: 'Feb 2023',
        details: 'GPA 3.9/4.3; degree paused for two years\' compulsory military service (2018 to 2020)' },
    ],
    skills: ['Market sizing', 'Excel modelling', 'PowerPoint storylines', 'Expert interviews', 'Survey analysis', 'Stata', 'SQL (basic)', 'Desk research'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Winner, Korea Case Competition 2022 (140 teams); runs a monthly book club on economic history', references: refs },
  },

  other: {
    profile: {
      fullName: 'Young-hee (Sabrina) Lee', headline: 'Graduate Operations Coordinator',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 618', location: 'London, UK', linkedin: 'linkedin.com/in/youngheelee',
      rightToWork: 'Youth Mobility Scheme visa, valid to Feb 2028',
      summary: 'International trade graduate from Pusan National University with an operations internship at CJ Logistics and two years supervising shifts in a busy Olive Young store. Cut late outbound shipments at a Busan hub by 18% by fixing how orders were batched. Organised, calm under pressure and confident with Excel. Looking for a graduate operations, supply chain or customer operations role.',
    },
    experience: [
      {
        id: 'g1', title: 'Operations Intern', employer: 'CJ Logistics', employerNote: 'South Korea\'s largest logistics company',
        location: 'Busan, South Korea', start: 'Jul 2023', end: 'Dec 2023',
        bullets: [
          'Mapped the order batching process at a hub handling 60,000 parcels a day and proposed 2 changes that cut late shipments by 18%',
          'Built an Excel tracker for 35 delayed import containers, giving the customer service team one daily update instead of 5 calls',
          'Checked 400 export documents a month against customs rules, catching 22 errors before shipment',
        ],
      },
      {
        id: 'g2', title: 'Shift Supervisor (part-time)', employer: 'Olive Young', employerNote: 'South Korea\'s largest health and beauty retail chain',
        location: 'Busan, South Korea', start: 'Mar 2022', end: 'Jun 2023',
        bullets: [
          'Supervised shifts of 6 staff in a store taking about £9,000 a day, including opening, cashing up and deliveries',
          'Reorganised the stockroom by sales speed, cutting the time to restock the top 50 products from 40 to 15 minutes',
          'Trained 9 new starters on the till and returns process',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA International Trade', institution: 'Pusan National University', location: 'Busan, South Korea', start: 'Mar 2020', end: 'Feb 2024', details: 'GPA 3.7/4.5; exchange semester at Lancaster University (2022)' },
    ],
    skills: ['Process mapping', 'Excel (pivot tables, XLOOKUP)', 'Stock control', 'Customs documentation', 'Customer service', 'Shift scheduling', 'Google Workspace'],
    extras: { languages: 'Korean (native); English (fluent); Japanese (conversational)', certifications: 'Korean International Trade Specialist certificate (2023)', interests: 'Volunteer at a London food bank, sorting about 2 tonnes of donations a month', references: refs },
  },

  product: {
    profile: {
      fullName: 'Gil-dong (Jay) Hong', headline: 'Graduate Product Manager | Discovery and Experimentation',
      email: 'gildong.hong@example.com', phone: '+44 7700 900 731', location: 'London, UK', linkedin: 'linkedin.com/in/gildonghong-product',
      rightToWork: 'Graduate visa, valid to Nov 2027',
      summary: 'Industrial engineering graduate from KAIST with an MSc in Business Analytics from UCL, a product internship at Karrot and a year running a student booking app. Specified a saved-search alert that 410,000 users switched on in its first month. Comfortable with SQL, user interviews and A/B tests, and with writing clear specs for engineers. Seeking an associate or graduate product manager role.',
    },
    experience: [
      {
        id: 'g1', title: 'Co-founder', employer: 'Gongbang', employerNote: 'Self-funded booking app for craft workshops, run with 2 developers',
        location: 'Seoul, South Korea', start: 'Sep 2023', end: 'Aug 2024',
        bullets: [
          'Launched a booking app for craft workshops that reached 3,400 users and 520 paid bookings in 11 months',
          'Ran weekly releases and A/B tested 2 pricing pages, raising booking conversion from 2.1% to 3.4%',
          'Closed the app when repeat bookings stayed below 15%, and wrote up the lessons for the 40 workshop owners who used it',
        ],
      },
      {
        id: 'g2', title: 'Product Intern', employer: 'Karrot', employerNote: 'South Korea\'s largest local second-hand marketplace app',
        location: 'Seoul, South Korea', start: 'Mar 2023', end: 'Aug 2023',
        bullets: [
          'Wrote the specification for a saved-search alert, which 410,000 users switched on in its first month',
          'Analysed 2 million listing events in SQL, showing that a suggested price cut unanswered listings by 9%',
          'Interviewed 12 first-time sellers and turned the findings into 5 prioritised fixes to the listing flow',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Business Analytics (Distinction)', institution: 'University College London', location: 'London, UK', start: 'Sep 2024', end: 'Sep 2025',
        details: 'Dissertation: predicting subscription churn from in-app behaviour for a London fitness app' },
      { id: 'e2', qualification: 'BSc Industrial and Systems Engineering', institution: 'KAIST', location: 'Daejeon, South Korea', start: 'Mar 2017', end: 'Feb 2023',
        details: 'GPA 3.8/4.3; degree paused for two years\' compulsory military service (2019 to 2021)' },
    ],
    skills: ['Product discovery', 'User interviews', 'A/B testing', 'SQL', 'Python (pandas)', 'Amplitude', 'Product specs and user stories', 'Figma (wireframes)', 'Jira'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Writes a monthly newsletter on Korean consumer apps (1,800 subscribers)', references: refs },
  },

  'project-ops': {
    profile: {
      fullName: 'Young-hee (Nancy) Lee', headline: 'Graduate Project Coordinator | PRINCE2 Foundation',
      email: 'younghee.lee@example.com', phone: '+44 7700 900 846', location: 'Leeds, UK', linkedin: 'linkedin.com/in/youngheelee',
      rightToWork: 'Graduate visa, valid to Nov 2027',
      summary: 'Business graduate with an MSc in Project Management from the University of Leeds and a PMO internship on 3 plant projects at Hyundai Engineering & Construction. Replaced 9 weekly spreadsheets with one Power BI schedule dashboard for the project directors. Organised, precise with actions and risks, and used to working with contractors. Looking for a graduate project coordinator or PMO role.',
    },
    experience: [
      {
        id: 'g1', title: 'Events Coordinator (part-time)', employer: 'Leeds University Union', employerNote: 'Students\' union for about 38,000 students',
        location: 'Leeds, UK', start: 'Nov 2024', end: 'Jul 2025',
        bullets: [
          'Planned 14 events for up to 600 students, keeping each within its £3,000 budget',
          'Recruited and scheduled 25 volunteers on a shared rota, with no unstaffed shifts all year',
        ],
      },
      {
        id: 'g2', title: 'PMO Intern', employer: 'Hyundai Engineering & Construction', employerNote: 'One of South Korea\'s largest construction and engineering firms',
        location: 'Seoul, South Korea', start: 'Jul 2023', end: 'Dec 2023',
        bullets: [
          'Tracked 240 actions and 60 risks across 3 plant projects in a shared register, chasing owners every week',
          'Built a Power BI schedule dashboard that replaced 9 weekly spreadsheets for the project directors',
          'Took minutes at 30 client and subcontractor meetings and issued them within 24 hours',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Project Management (Merit)', institution: 'University of Leeds', location: 'Leeds, UK', start: 'Sep 2024', end: 'Sep 2025',
        details: 'Dissertation: why rail projects overrun, from 12 UK case studies' },
      { id: 'e2', qualification: 'BA Business Administration', institution: 'Ewha Womans University', location: 'Seoul, South Korea', start: 'Mar 2020', end: 'Feb 2024', details: 'GPA 3.9/4.5' },
    ],
    skills: ['RAID logs', 'Scheduling (MS Project)', 'Power BI', 'Excel', 'Stakeholder updates', 'Meeting minutes', 'Budget tracking', 'PRINCE2 basics'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'PRINCE2 Foundation (2025)', interests: 'Organises a 200-member Korean hiking group in Yorkshire', references: refs },
  },

  'tech-consultant': {
    profile: {
      fullName: 'Cheol-soo (Eugene) Kim', headline: 'Graduate Technology Consultant | Cloud and Data',
      email: 'cheolsoo.kim@example.com', phone: '+44 7700 900 957', location: 'Coventry, UK', linkedin: 'linkedin.com/in/cheolsookim',
      rightToWork: 'Graduate visa, valid to Nov 2027',
      summary: 'Information systems graduate from Korea University with an MSc from Warwick Business School and a technology consulting internship at Deloitte Anjin. Mapped 90 legacy reports for an insurer\'s data migration and built the test scripts that signed it off. Comfortable with SQL, Azure basics and workshops with business users. Seeking a graduate technology consulting role.',
    },
    experience: [
      {
        id: 'g1', title: 'IT Service Desk Analyst (part-time)', employer: 'University of Warwick', employerNote: 'University of about 29,000 students',
        location: 'Coventry, UK', start: 'Jan 2025', end: 'Aug 2025',
        bullets: [
          'Resolved about 60 tickets a week on accounts, devices and Microsoft 365, 85% of them at first contact',
          'Wrote 12 self-help articles for the most common requests, cutting password-reset tickets by 20%',
        ],
      },
      {
        id: 'g2', title: 'Technology Consulting Intern', employer: 'Deloitte Anjin', employerNote: 'Deloitte\'s member firm in South Korea',
        location: 'Seoul, South Korea', start: 'Jul 2023', end: 'Dec 2023',
        bullets: [
          'Mapped 90 legacy reports to the new data model for an insurer moving to a cloud data warehouse',
          'Wrote 150 SQL test scripts that compared old and new figures, used to sign off the migration',
          'Prepared workshop packs for 6 sessions with finance and claims users, recording 70 requirements',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Information Systems and Management (Merit)', institution: 'University of Warwick', location: 'Coventry, UK', start: 'Sep 2024', end: 'Sep 2025',
        details: 'Group project: a cloud cost review for a Midlands manufacturer, with savings of about 18% identified' },
      { id: 'e2', qualification: 'BSc Business Informatics', institution: 'Korea University', location: 'Seoul, South Korea', start: 'Mar 2018', end: 'Feb 2024',
        details: 'GPA 3.7/4.5; degree paused for two years\' compulsory military service (2019 to 2021)' },
    ],
    skills: ['SQL', 'Data migration testing', 'Requirements workshops', 'Azure fundamentals', 'Power BI', 'Process mapping', 'Microsoft 365 administration', 'Jira'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'Microsoft Certified: Azure Fundamentals (2025)', interests: 'Plays in a Coventry five-a-side league', references: refs },
  },
};
