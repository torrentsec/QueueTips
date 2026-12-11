/**
 * Example CVs for data analysts and data scientists: the mid-level and senior versions.
 *
 * Each CV is fictional but realistic: a Korean candidate writing for an English-speaking
 * employer, with numbers in nearly every bullet and no Korean-only conventions (photo, age, family).
 * The graduate and junior versions live in graduate.ts and junior.ts and are merged in
 * index.ts. test/exemplars.check.ts lints every bullet here, so keep it at zero flags.
 */
import type { RoleExemplars } from '../../types';

export const dataExemplars: RoleExemplars = {
  mid: {
    profile: {
      fullName: 'Young-hee (Hannah) Lee',
      headline: 'Data Analyst | SQL, Python and Experimentation',
      email: 'younghee.lee@example.com',
      phone: '+44 7700 900 731',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/youngheelee-data',
      github: 'github.com/youngheelee',
      rightToWork: 'Full right to work in the UK (no sponsorship required)',
      summary:
        'Data analyst with nearly nine years in e-commerce and mobile apps, turning customer data into decisions for product and marketing teams. Built a churn model (AUC 0.86) that cut attrition by 12%, worth c. £450k a year. Designs and runs 60+ A/B tests a year. Skilled in SQL, Python and dashboarding. Seeking an analytics role in a UK product or retail business.',
    },
    experience: [
      {
        id: 'x1', title: 'Data Analyst', officialTitle: 'Assistant Manager', employer: 'Kakao',
        employerNote: 'Major South Korean technology company behind KakaoTalk, the country\'s dominant messaging app',
        location: 'Seongnam, South Korea', start: 'Apr 2022', end: 'Present', current: true,
        scope: 'Embedded in a commerce team of 25; supports product and marketing',
        bullets: [
          'Built a churn prediction model in Python (AUC 0.86) that cut customer attrition by 12%, worth c. £450k a year',
          'Design and analyse 60+ A/B tests a year, advising on launches that lifted gift-order revenue by 7%',
          'Built 15 Tableau dashboards on 40 million+ rows of data, replacing weekly manual reports and saving 20 hours a week',
          'Defined a customer lifetime value metric in dbt, now adopted by 3 teams for budget planning',
          'Present monthly findings to a director-level audience and agree next steps with product owners',
        ],
      },
      {
        id: 'x2', title: 'Junior Data Analyst', officialTitle: 'Assistant Manager', employer: 'Coupang',
        employerNote: 'Leading South Korean e-commerce company, listed on the NYSE, with over 14 million active customers',
        location: 'Seoul, South Korea', start: 'Jan 2020', end: 'Mar 2022',
        bullets: [
          'Analysed delivery data from 2 million orders a week and identified routes that cut late deliveries by 9%',
          'Wrote SQL pipelines in BigQuery, reducing report preparation from 2 days to 3 hours',
          'Segmented 8 million customers with k-means clustering, informing a coupon strategy that raised repeat purchases by 5%',
          'Documented data definitions for 120 metrics, resolving reporting disputes between 4 teams',
        ],
      },
      {
        id: 'x3', title: 'Business Analyst', officialTitle: 'Staff', employer: 'Hyundai Card',
        employerNote: 'Major South Korean credit card issuer with over 10 million cardholders',
        location: 'Seoul, South Korea', start: 'Jan 2018', end: 'Dec 2019',
        bullets: [
          'Prepared monthly spend reports in Excel and SQL for 6 marketing campaigns',
          'Automated a recurring risk report with Python, saving 12 hours a month',
          'Supported a pricing review of 3 card products that informed a fee change worth c. £300k a year',
        ],
      },
    ],
    education: [
      {
        id: 'e1', qualification: 'BSc Statistics', institution: 'Seoul National University', location: 'Seoul, South Korea',
        start: 'Mar 2013', end: 'Feb 2018', details: 'GPA 4.1/4.5 (top 10% of cohort)',
      },
    ],
    skills: ['SQL (BigQuery, PostgreSQL)', 'Python (pandas, scikit-learn)', 'A/B testing and experiment design', 'Tableau', 'dbt', 'Statistical modelling', 'Customer segmentation', 'Churn and retention analysis', 'Looker Studio', 'Git'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'Google Professional Data Engineer (2023)',
      interests: '',
      references: 'Available on request',
    },
  },
  senior: {
    profile: {
      fullName: 'Gil-dong (Terry) Hong',
      headline: 'Senior Data Scientist | Machine Learning, Forecasting and Analytics Leadership',
      email: 'gildong.hong@example.com',
      phone: '+44 7700 900 846',
      location: 'Manchester, UK',
      linkedin: 'linkedin.com/in/gildonghong-ds',
      github: 'github.com/gildonghong',
      rightToWork: 'Settled status',
      summary:
        'Senior data scientist with nearly sixteen years across telecoms, retail and e-commerce, the last four leading a team of 7. Delivered a demand forecasting system that reduced stock waste by c. £2.1m a year and a personalisation model that lifted click-through by 14%. Experienced in taking models into production and advising executives. Seeking a lead data science role in the UK.',
    },
    experience: [
      {
        id: 'x1', title: 'Lead Data Scientist', officialTitle: 'Deputy General Manager', employer: 'Coupang',
        employerNote: 'Leading South Korean e-commerce company, listed on the NYSE, with over 14 million active customers',
        location: 'Seoul, South Korea', start: 'Mar 2020', end: 'Present', current: true, managedPeople: true,
        bullets: [
          'Lead a team of 7 data scientists building demand forecasting for 1.5 million products',
          'Delivered a gradient-boosted forecasting system that reduced stock waste by c. £2.1m a year',
          'Deployed 9 models to production on Airflow and Vertex AI, with monitoring for drift and accuracy',
          'Present quarterly forecasts and risks to the COO and agree inventory targets with 5 category heads',
          'Mentored 4 analysts, and 2 have moved into data scientist roles',
        ],
      },
      {
        id: 'x2', title: 'Senior Data Scientist', officialTitle: 'Manager', employer: 'SK Telecom',
        employerNote: 'South Korea\'s largest mobile network operator, with over 30 million subscribers',
        location: 'Seoul, South Korea', start: 'Mar 2015', end: 'Feb 2020',
        scope: 'Member of a 20-person advanced analytics group',
        bullets: [
          'Built a customer personalisation model that lifted offer click-through by 14% across 20 million subscribers',
          'Developed a network fault prediction model in Spark, reducing site visits by 18%',
          'Introduced an experimentation framework adopted by 8 business units, standardising test design',
          'Taught a statistics course to 60 analysts, raising internal certification pass rates',
        ],
      },
      {
        id: 'x3', title: 'Data Analyst', officialTitle: 'Assistant Manager', employer: 'Lotte Card',
        employerNote: 'Major South Korean credit card issuer within the Lotte Group retail conglomerate',
        location: 'Seoul, South Korea', start: 'Jan 2011', end: 'Feb 2015',
        bullets: [
          'Built credit scorecards in SAS for a portfolio of 4 million cardholders, reducing defaults by 6%',
          'Automated monthly portfolio reporting, saving 3 analysts around 2 days each month',
        ],
      },
    ],
    education: [
      {
        id: 'e1', qualification: 'MSc Industrial Engineering', institution: 'KAIST', location: 'Daejeon, South Korea',
        start: 'Mar 2009', end: 'Feb 2011', details: 'Thesis on time-series forecasting',
      },
      {
        id: 'e2', qualification: 'BSc Statistics', institution: 'Korea University', location: 'Seoul, South Korea',
        start: 'Mar 2003', end: 'Feb 2009', details: 'Studies interrupted by mandatory military service (Mar 2005–Dec 2006). GPA 4.2/4.5',
      },
    ],
    skills: ['Python (scikit-learn, XGBoost, PyTorch)', 'SQL and BigQuery', 'Demand and time-series forecasting', 'Machine learning in production (MLOps)', 'Apache Spark', 'Airflow', 'Experimentation and causal inference', 'Team leadership', 'Stakeholder communication to executives', 'Tableau'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'Google Professional Machine Learning Engineer (2022)',
      interests: '',
      references: 'Available on request',
    },
  },
};
