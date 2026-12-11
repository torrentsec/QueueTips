/**
 * Example CVs for finance and accounting roles: the mid-level and senior versions.
 *
 * Each CV is fictional but realistic: a Korean candidate writing for an English-speaking
 * employer, with numbers in nearly every bullet and no Korean-only conventions (photo, age, family).
 * The graduate and junior versions live in graduate.ts and junior.ts and are merged in
 * index.ts. test/exemplars.check.ts lints every bullet here, so keep it at zero flags.
 */
import type { RoleExemplars } from '../../types';

export const financeExemplars: RoleExemplars = {
  mid: {
    profile: {
      fullName: 'Young-hee (Grace) Lee',
      headline: 'Senior Credit Analyst | CFA Level II Candidate',
      email: 'younghee.lee@example.com',
      phone: '+44 7700 900 128',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/youngheelee-credit',
      rightToWork: 'Full right to work in the UK (no sponsorship required)',
      summary:
        'Senior credit analyst with nearly nine years in audit and Korean corporate banking, covering manufacturing and shipping borrowers. Cut provisioning variance by 12% across a c. £250m loan portfolio through improved forecasting. Skilled in financial modelling, covenant monitoring and credit committee papers. CFA Level II candidate. Seeking a senior credit analyst role at a UK bank.',
    },
    experience: [
      {
        id: 'x1', title: 'Senior Credit Analyst', officialTitle: 'Assistant Manager', employer: 'Hanil Bank',
        employerNote: 'One of Korea\'s five largest commercial banks, with a strong corporate lending franchise', location: 'Seoul, South Korea',
        start: 'Jan 2022', end: 'Present', current: true,
        scope: 'Covers 38 corporate borrowers with c. £250m of exposure',
        bullets: [
          'Analysed a c. £250m loan portfolio, cutting provisioning variance by 12% through a revised cash flow forecasting method',
          'Wrote credit committee papers for 15 new facilities a year, with a total approved value of c. £90m',
          'Built three-statement models and downside cases for shipping and steel borrowers, flagging two early covenant risks',
          'Monitored covenants quarterly across 38 borrowers, and recommended watch-list moves that avoided c. £4.5m of expected loss',
          'Train 3 new analysts on the internal rating model and IFRS 9 staging',
        ],
      },
      {
        id: 'x2', title: 'Credit Analyst', officialTitle: 'Associate', employer: 'Hanil Bank',
        employerNote: 'One of Korea\'s five largest commercial banks, with a strong corporate lending franchise', location: 'Seoul, South Korea',
        start: 'Mar 2020', end: 'Dec 2021',
        bullets: [
          'Assessed 60 loan applications from mid-sized manufacturers, with an average facility size of c. £4m',
          'Automated the monthly exposure report in Excel VBA, saving 3 days of manual work each month',
          'Prepared pandemic relief reviews for 25 borrowers, supporting the restructuring of c. £30m of loans',
        ],
      },
      {
        id: 'x3', title: 'Audit Associate', officialTitle: 'Staff', employer: 'Samil Accounting Partners',
        employerNote: 'Seoul member firm of an international accounting network, auditing listed Korean companies', location: 'Seoul, South Korea',
        start: 'Jan 2018', end: 'Feb 2020',
        bullets: [
          'Audited 12 mid-sized clients, testing revenue and receivables with sample sizes of up to 200 items',
          'Identified a c. £0.6m receivables overstatement at a manufacturing client, leading to an adjusted opinion',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Business Administration', institution: 'Sungkyunkwan University', location: 'Seoul, South Korea', start: 'Mar 2013', end: 'Feb 2018', details: 'GPA 4.1/4.5 (top 10% of cohort)' },
    ],
    skills: ['Financial modelling', 'Credit analysis', 'Covenant monitoring', 'IFRS 9 expected credit loss', 'Cash flow forecasting', 'Excel (advanced) and VBA', 'Bloomberg', 'SQL', 'Credit committee papers'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'CFA Level II candidate; Level I passed',
      interests: '',
      references: 'Available on request',
    },
  },
  senior: {
    profile: {
      fullName: 'Cheol-soo (Thomas) Kim',
      headline: 'Finance Business Partner',
      email: 'cheolsoo.kim@example.com',
      phone: '+44 7700 900 745',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/cheolsoo-kim-finance',
      rightToWork: 'Settled status in the UK (indefinite leave to remain)',
      summary:
        'Finance professional with nearly seventeen years in corporate finance and FP&A for a Korean industrial group and a Big Four firm. Led the planning process for a c. £3bn business unit and a team of 8 analysts. Delivered c. £22m of cost savings through forecasting discipline and capital allocation reviews. ACCA member. Seeking a Finance Business Partner or FP&A Manager role in the UK.',
    },
    experience: [
      {
        id: 'x1', title: 'Head of FP&A', officialTitle: 'General Manager', employer: 'Daeyang Industries',
        employerNote: 'Listed Korean industrial group with c. £3bn of revenue in steel, chemicals and logistics', location: 'Seoul, South Korea',
        start: 'Jan 2020', end: 'Present', current: true, managedPeople: true,
        bullets: [
          'Led the annual budget and quarterly forecast for a c. £3bn business unit, improving forecast accuracy from 91% to 97%',
          'Manage a team of 8 analysts across planning, reporting and investment appraisal',
          'Challenge capital expenditure requests worth c. £180m a year, rejecting or deferring c. £25m that failed return thresholds',
          'Delivered a cost programme identifying c. £22m of annual savings across logistics and procurement',
          'Presented monthly performance to the board and lenders, and cut month-end reporting from 9 working days to 6',
        ],
      },
      {
        id: 'x2', title: 'Finance Business Partner', officialTitle: 'Deputy General Manager', employer: 'Daeyang Industries',
        employerNote: 'Listed Korean industrial group with c. £3bn of revenue in steel, chemicals and logistics', location: 'Seoul, South Korea',
        start: 'Mar 2015', end: 'Dec 2019', managedPeople: true,
        bullets: [
          'Partnered with the chemicals division head, tracking c. £600m of revenue and reporting margin variance each month',
          'Built the financial case for a c. £70m plant expansion, adopted by the board with a projected return of 14%',
          'Led the move to a driver-based forecast, reducing planning time by 30%',
          'Supported the sale of a c. £40m non-core subsidiary, preparing valuation and diligence data',
        ],
      },
      {
        id: 'x3', title: 'Senior Auditor', officialTitle: 'Senior', employer: 'Samil Accounting Partners',
        employerNote: 'Seoul member firm of an international accounting network, auditing listed Korean companies', location: 'Seoul, South Korea',
        start: 'Jan 2010', end: 'Feb 2015',
        bullets: [
          'Led fieldwork for 8 listed audit clients with revenues of c. £0.3-2bn, supervising teams of up to 5',
          'Advised two clients on the move to IFRS reporting, restating three years of comparatives',
          'Identified control weaknesses in revenue recognition at a c. £1bn manufacturer, with all findings remediated within a year',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Business Administration', institution: 'Korea University', location: 'Seoul, South Korea', start: 'Mar 2004', end: 'Feb 2010', details: 'GPA 4.0/4.5 (top 5% of cohort); includes 21 months of national service' },
    ],
    skills: ['Budgeting and forecasting', 'Financial modelling', 'Capital investment appraisal', 'Business partnering', 'IFRS reporting', 'Cost reduction programmes', 'Variance analysis', 'Hyperion and SAP BPC', 'Power BI', 'Team leadership'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'ACCA member; Korean CPA',
      interests: '',
      references: 'Available on request',
    },
  },
};
