/**
 * Graduate (신입) exemplar CVs: a Korean first degree, often a UK master's, internships and part-time work.
 * Written to the same native standard as the mid and senior exemplars.
 */
import type { CVContent } from '../../types';

const refs = 'Available on request';

export const GRADUATE: Record<string, CVContent> = {
  backend: {
    profile: {
      fullName: 'Min-jun (Daniel) Park', headline: 'Graduate Software Engineer | Java, Python and AWS',
      email: 'minjun.park@example.com', phone: '+44 7700 900 214', location: 'Manchester, UK', linkedin: 'linkedin.com/in/minjunpark-dev', github: 'github.com/minjunpark',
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
      fullName: 'Seo-yeon (Sophie) Lee', headline: 'Graduate Data Analyst | SQL, Python and Power BI',
      email: 'seoyeon.lee@example.com', phone: '+44 7700 900 452', location: 'London, UK', linkedin: 'linkedin.com/in/seoyeonlee-data',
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
      fullName: 'Ji-won (Jenny) Choi', headline: 'Graduate Marketing Executive | Social, Content and CRM',
      email: 'jiwon.choi@example.com', phone: '+44 7700 900 618', location: 'London, UK', linkedin: 'linkedin.com/in/jiwonchoi-mktg',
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
      fullName: 'Hyun-woo (Henry) Kang', headline: 'Graduate Finance Analyst | ACCA student',
      email: 'hyunwoo.kang@example.com', phone: '+44 7700 900 377', location: 'Edinburgh, UK', linkedin: 'linkedin.com/in/hyunwookang',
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
      fullName: 'Yu-na (Yuna) Jang', headline: 'Junior Product Designer | User research and interaction design',
      email: 'yuna.jang@example.com', phone: '+44 7700 900 885', location: 'Bristol, UK', linkedin: 'linkedin.com/in/yunajang', portfolio: 'yunajang.design',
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
};
