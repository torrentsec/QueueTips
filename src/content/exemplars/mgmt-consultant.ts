/**
 * Example CVs for management consultants: the mid-level and senior versions.
 *
 * Each CV is fictional but realistic: a Korean candidate writing for an English-speaking
 * employer, with numbers in nearly every bullet and no Korean-only conventions (photo, age, family).
 * The graduate and junior versions live in graduate.ts and junior.ts and are merged in
 * index.ts. test/exemplars.check.ts lints every bullet here, so keep it at zero flags.
 */
import type { RoleExemplars } from '../../types';

export const mgmtConsultantExemplars: RoleExemplars = {
  mid: {
    profile: {
      fullName: 'Cheol-soo (James) Kim',
      headline: 'Senior Consultant',
      email: 'cheolsoo.kim@example.com',
      phone: '+44 7700 900 214',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/cheolsookim-strategy',
      rightToWork: 'Full right to work in the UK (no sponsorship required)',
      summary:
        'Senior consultant with over seven years advising consumer, retail and e-commerce clients in Asia. Led pricing and market-entry workstreams that added c. £14m of annual revenue across six engagements. Experienced in building financial models, structuring client workshops and presenting to C-suite sponsors. Seeking a senior consultant role at a UK strategy firm, supporting clients expanding into Asian markets.',
    },
    experience: [
      {
        id: 'x1', title: 'Senior Consultant', officialTitle: 'Senior Consultant', employer: 'Hanbit Strategy Partners',
        employerNote: 'Seoul-based strategy boutique of c. 120 staff advising consumer and retail groups', location: 'Seoul, South Korea',
        start: 'Mar 2022', end: 'Present', current: true, managedPeople: true,
        scope: '12- to 16-week engagements worth c. £0.4m each',
        bullets: [
          'Led pricing reviews for three retail clients, lifting gross margin by 3.2 percentage points and adding c. £9m of annual revenue',
          'Built market-entry cases for Southeast Asian expansion, sizing a c. £420m addressable market and shortlisting two launch cities',
          'Manage a team of 3 analysts, setting weekly priorities and reviewing models before they reach the client',
          'Present findings to board-level sponsors, with two recommendations adopted in full within the following quarter',
          'Built a firm-wide benchmarking tool that cut proposal preparation time from 10 days to 6',
        ],
      },
      {
        id: 'x2', title: 'Consultant', officialTitle: 'Consultant', employer: 'Hanbit Strategy Partners',
        employerNote: 'Seoul-based strategy boutique of c. 120 staff advising consumer and retail groups', location: 'Seoul, South Korea',
        start: 'Jan 2020', end: 'Feb 2022',
        bullets: [
          'Analysed sales data for a c. £2bn consumer goods group, identifying a promotion mix change worth c. £3m a year',
          'Built a customer segmentation model from 1.2m loyalty records that redirected marketing spend towards three priority segments',
          'Facilitated 8 client workshops with category and sales leads to agree on a three-year channel strategy',
          'Supported due diligence on a c. £60m e-commerce acquisition, validating growth forecasts against market data',
        ],
      },
      {
        id: 'x3', title: 'Business Analyst', officialTitle: 'Associate', employer: 'Daon Consulting',
        employerNote: 'Seoul-based management consultancy focused on operations for manufacturers', location: 'Seoul, South Korea',
        start: 'Jul 2019', end: 'Dec 2019',
        bullets: [
          'Mapped order-to-delivery processes at two factories, finding 14 handover delays that added 2 days to lead times',
          'Prepared weekly steering committee packs for a c. £5m cost reduction programme',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Business Administration', institution: 'Yonsei University', location: 'Seoul, South Korea', start: 'Mar 2015', end: 'Feb 2019', details: 'GPA 4.1/4.5 (top 10% of cohort)' },
    ],
    skills: ['Hypothesis-driven problem solving', 'Market sizing', 'Pricing analysis', 'Financial modelling (Excel)', 'Customer segmentation', 'Due diligence', 'Workshop facilitation', 'PowerPoint storylining', 'SQL', 'Tableau'],
    extras: {
      languages: 'Korean (native); Mandarin (basic)',
      certifications: 'Tableau Desktop Specialist',
      interests: 'Organiser, Seoul case-interview study group (60 members)',
      references: 'Available on request',
    },
  },
  senior: {
    profile: {
      fullName: 'Young-hee Lee',
      headline: 'Principal, Retail and Consumer Strategy',
      email: 'younghee.lee@example.com',
      phone: '+44 7700 900 387',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/younghee-lee-strategy',
      rightToWork: 'Settled status in the UK (indefinite leave to remain)',
      summary:
        'Management consultant with over sixteen years in strategy and transformation for consumer, retail and financial services clients across Asia. Has led engagements worth up to c. £1.6m and teams of up to 12, delivering c. £60m of client value in the last four years. Experienced in winning and growing senior client relationships. Seeking a Principal or Associate Partner role at a UK firm.',
    },
    experience: [
      {
        id: 'x1', title: 'Principal', officialTitle: 'Director', employer: 'Hanbit Strategy Partners',
        employerNote: 'Seoul-based strategy firm of c. 250 staff advising consumer and retail groups across Asia', location: 'Seoul, South Korea',
        start: 'Apr 2020', end: 'Present', current: true, managedPeople: true,
        scope: 'Leads 3-4 concurrent engagements and a practice team of 12; owns a c. £5m annual book of business',
        bullets: [
          'Led the consumer practice growth plan, taking revenue from c. £3m to c. £5m in three years while keeping utilisation above 78%',
          'Directed a 9-month transformation for a c. £4bn retailer, releasing c. £38m of annual cost savings across sourcing and store operations',
          'Advise two chief executives on Asia-Pacific expansion, with both groups launching in new markets within 12 months',
          'Coached 12 consultants and managers, with five promoted in the last three years',
          'Won new engagements from four existing clients, generating c. £2.2m of follow-on work',
        ],
      },
      {
        id: 'x2', title: 'Engagement Manager', officialTitle: 'Manager', employer: 'Hanbit Strategy Partners',
        employerNote: 'Seoul-based strategy firm of c. 250 staff advising consumer and retail groups across Asia', location: 'Seoul, South Korea',
        start: 'Mar 2016', end: 'Mar 2020', managedPeople: true,
        scope: 'Ran 2-3 engagements at a time with teams of 4-6',
        bullets: [
          'Managed 14 engagements across retail, e-commerce and payments, with every client rating delivery 4 out of 5 or higher',
          'Led a pricing and promotions programme for a c. £1.5bn grocer, adding c. £11m of annual operating profit',
          'Designed an omnichannel strategy for a department store group that raised online share of sales from 8% to 19%',
          'Recruited and trained a team of 6 analysts, introducing a standard model review process that halved rework',
        ],
      },
      {
        id: 'x3', title: 'Senior Consultant', officialTitle: 'Senior Consultant', employer: 'McRae & Kim Consulting',
        employerNote: 'Seoul office of an international management consultancy serving manufacturers and banks', location: 'Seoul, South Korea',
        start: 'Jan 2012', end: 'Feb 2016',
        bullets: [
          'Delivered a cost transformation for a c. £800m manufacturer, saving c. £7m a year across procurement and logistics',
          'Supported the sale of a c. £120m business unit, preparing the vendor due diligence model and information memorandum',
          'Built a branch network model for a retail bank that closed 40 underperforming sites while keeping 96% of customers',
        ],
      },
      {
        id: 'x4', title: 'Analyst', officialTitle: 'Associate', employer: 'McRae & Kim Consulting',
        employerNote: 'Seoul office of an international management consultancy serving manufacturers and banks', location: 'Seoul, South Korea',
        start: 'Aug 2010', end: 'Dec 2011',
        bullets: [
          'Analysed margin data for 300 products to support a c. £25m portfolio rationalisation',
          'Built Excel models and slides for two manufacturing clients',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Economics', institution: 'Seoul National University', location: 'Seoul, South Korea', start: 'Mar 2006', end: 'Feb 2010', details: 'GPA 4.0/4.3 (top 5% of cohort)' },
    ],
    skills: ['Corporate and growth strategy', 'Cost transformation', 'Pricing and promotions', 'Market entry', 'Due diligence', 'Financial modelling', 'Executive presentation', 'Business development', 'Team leadership and coaching', 'Excel and PowerPoint'],
    extras: {
      languages: 'Korean (native); Japanese (conversational)',
      certifications: '',
      interests: 'Mentor, Seoul women in consulting network (150 members)',
      references: 'Available on request',
    },
  },
};
