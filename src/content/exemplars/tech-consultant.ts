/**
 * Example CVs for technology consultants: the mid-level and senior versions.
 *
 * Each CV is fictional but realistic: a Korean candidate writing for an English-speaking
 * employer, with numbers in nearly every bullet and no Korean-only conventions (photo, age, family).
 * The graduate and junior versions live in graduate.ts and junior.ts and are merged in
 * index.ts. test/exemplars.check.ts lints every bullet here, so keep it at zero flags.
 */
import type { RoleExemplars } from '../../types';

export const techConsultantExemplars: RoleExemplars = {
  mid: {
    profile: {
      fullName: 'Cheol-soo (Daniel) Kim',
      headline: 'Technology Consultant',
      email: 'cheolsoo.kim@example.com',
      phone: '+44 7700 900 452',
      location: 'Manchester, UK',
      linkedin: 'linkedin.com/in/cheolsookim-tech',
      github: 'github.com/cheolsookim-dev',
      rightToWork: 'Full right to work in the UK (no sponsorship required)',
      summary:
        'Technology consultant with nearly nine years delivering cloud migration and ERP programmes for banking and manufacturing clients. Led the migration of 40 applications to AWS, cutting hosting costs by 28%. Comfortable moving between architecture, delivery and client workshops. AWS Certified Solutions Architect Associate. Seeking a Senior Technology Consultant role at a UK consultancy.',
    },
    experience: [
      {
        id: 'x1', title: 'Senior Technology Consultant', officialTitle: 'Assistant Manager', employer: 'Sejong Systems',
        employerNote: 'Seoul-based systems integrator of c. 3,000 staff serving banks and manufacturers', location: 'Seoul, South Korea',
        start: 'Feb 2021', end: 'Present', current: true,
        bullets: [
          'Led the migration of 40 applications to AWS for a retail bank, cutting annual hosting costs by 28% (c. £0.9m)',
          'Designed landing zone, network and identity architecture, passing the client security review at the first attempt',
          'Coordinate 14 engineers across three vendors, running weekly risk reviews that kept the programme within 3% of budget',
          'Introduced infrastructure-as-code with Terraform, reducing environment build time from 5 days to 4 hours',
          'Run fortnightly demonstrations for 20 business stakeholders, agreeing scope changes before they reached the plan',
        ],
      },
      {
        id: 'x2', title: 'Technology Consultant', officialTitle: 'Staff Engineer', employer: 'Sejong Systems',
        employerNote: 'Seoul-based systems integrator of c. 3,000 staff serving banks and manufacturers', location: 'Seoul, South Korea',
        start: 'Mar 2019', end: 'Jan 2021',
        bullets: [
          'Configured SAP S/4HANA finance and procurement modules for a c. £1.2bn manufacturer across four plants',
          'Wrote 120 functional specifications and led user acceptance testing with 35 finance users',
          'Migrated 6m records from legacy systems with a 99.8% reconciliation rate at go-live',
          'Trained 80 users and produced support guides that cut first-month tickets by a third',
        ],
      },
      {
        id: 'x3', title: 'Graduate Analyst', officialTitle: 'Associate', employer: 'Bitnara Solutions',
        employerNote: 'Seoul software house of c. 200 staff building web applications for public bodies', location: 'Seoul, South Korea',
        start: 'Jan 2018', end: 'Feb 2019',
        bullets: [
          'Developed Java services and reporting screens for a public-sector citizen portal used by c. 400,000 residents',
          'Fixed 90 defects during a major release, bringing open critical bugs to zero before launch',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BSc Computer Science', institution: 'Korea University', location: 'Seoul, South Korea', start: 'Mar 2012', end: 'Feb 2018', details: 'GPA 3.9/4.5; includes 21 months of national service' },
    ],
    skills: ['AWS', 'Terraform', 'Solution architecture', 'SAP S/4HANA (FI and MM)', 'Data migration', 'Agile / Scrum', 'Requirements gathering', 'Cloud security', 'Jira and Confluence', 'Python', 'SQL'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'AWS Certified Solutions Architect - Associate; HashiCorp Certified: Terraform Associate',
      interests: '',
      references: 'Available on request',
    },
  },
  senior: {
    profile: {
      fullName: 'Gil-dong (Henry) Hong',
      headline: 'Solutions Architect and Delivery Lead',
      email: 'gildong.hong@example.com',
      phone: '+44 7700 900 619',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/gildong-hong-architect',
      github: 'github.com/gdhong-arch',
      rightToWork: 'Settled status in the UK (indefinite leave to remain)',
      summary:
        'Solutions architect with over fifteen years designing and delivering data platforms and cloud programmes for telecoms, retail and financial services clients. Architected a platform serving 3m customers and led teams of up to nine engineers. Experienced in vendor selection, technical due diligence and board-level reporting. AWS Certified Solutions Architect - Professional. Seeking a Principal Architect or Senior Manager role at a UK consultancy.',
    },
    experience: [
      {
        id: 'x1', title: 'Principal Solutions Architect', officialTitle: 'Deputy General Manager', employer: 'Sejong Systems',
        employerNote: 'Seoul-based systems integrator of c. 3,000 staff serving banks, telecoms and retailers', location: 'Seoul, South Korea',
        start: 'Jan 2019', end: 'Present', current: true, managedPeople: true,
        scope: 'Leads architecture for the telecoms and retail accounts; team of 9 engineers; programmes of c. £8-15m',
        bullets: [
          'Architect a customer data platform serving 3m customers for a telecoms group, processing c. 40m events a day',
          'Lead a team of 9 engineers and architects across two programmes worth c. £19m in total',
          'Select vendors for a c. £4m integration layer, saving c. £0.7m against the initial quotes through structured negotiation',
          'Carry out technical due diligence for three client acquisitions, with findings used to renegotiate one deal',
          'Report monthly to steering committees, escalating risks early enough to avoid any programme overrun above 5%',
        ],
      },
      {
        id: 'x2', title: 'Senior Technology Consultant', officialTitle: 'Manager', employer: 'Sejong Systems',
        employerNote: 'Seoul-based systems integrator of c. 3,000 staff serving banks, telecoms and retailers', location: 'Seoul, South Korea',
        start: 'Mar 2015', end: 'Dec 2018', managedPeople: true,
        scope: 'Delivery lead on 3 programmes with teams of 5-8',
        bullets: [
          'Delivered a core banking integration for a mid-sized bank, connecting 22 systems and cutting settlement time from 6 hours to 90 minutes',
          'Led the move of 40 applications to AWS, reducing hosting costs by 28% (c. £0.9m a year)',
          'Defined an API standard adopted by five delivery teams, reducing integration defects by 35%',
          'Mentored 6 consultants, with three promoted within two years',
        ],
      },
      {
        id: 'x3', title: 'Technology Consultant', officialTitle: 'Assistant Manager', employer: 'Sejong Systems',
        employerNote: 'Seoul-based systems integrator of c. 3,000 staff serving banks, telecoms and retailers', location: 'Seoul, South Korea',
        start: 'Apr 2011', end: 'Feb 2015',
        bullets: [
          'Designed data warehouse models for a c. £1bn retailer, supporting reporting for 600 store managers',
          'Built ETL pipelines in Oracle and Java that cut nightly batch time from 7 hours to 2',
          'Gathered requirements from 25 business users across four departments',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Computer Science', institution: 'KAIST', location: 'Daejeon, South Korea', start: 'Mar 2009', end: 'Feb 2011', details: 'Thesis on distributed query processing' },
      { id: 'e2', qualification: 'BSc Computer Science', institution: 'Hanyang University', location: 'Seoul, South Korea', start: 'Mar 2003', end: 'Feb 2009', details: 'GPA 4.0/4.5 (top 10% of cohort); includes 21 months of national service' },
    ],
    skills: ['Solution architecture', 'AWS and Azure', 'Data platform design', 'Kafka and event streaming', 'API design and integration', 'Technical due diligence', 'Vendor selection', 'Programme governance', 'Terraform', 'Team leadership', 'Cloud security'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'AWS Certified Solutions Architect - Professional; TOGAF 9 Certified',
      interests: 'Speaker, Seoul AWS user group (500 members)',
      references: 'Available on request',
    },
  },
};
