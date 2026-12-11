/**
 * Example CVs for general roles (the "Other" choice): the mid-level and senior versions.
 *
 * Each CV is fictional but realistic: a Korean candidate writing for an English-speaking
 * employer, with numbers in nearly every bullet and no Korean-only conventions (photo, age, family).
 * The graduate and junior versions live in graduate.ts and junior.ts and are merged in
 * index.ts. test/exemplars.check.ts lints every bullet here, so keep it at zero flags.
 */
import type { RoleExemplars } from '../../types';

export const otherExemplars: RoleExemplars = {
  mid: {
    profile: {
      fullName: 'Young-hee (Grace) Lee',
      headline: 'Operations Specialist',
      email: 'younghee.lee@example.com',
      phone: '+44 7700 900127',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/youngheelee-ops',
      rightToWork: 'Full right to work in the UK (no sponsorship required)',
      summary:
        'Operations specialist with nearly eight years in Korean freight and manufacturing supply chains. Cut order lead times by 18% and saved c. £120k a year through supplier renegotiation. Experienced in coordinating export shipments across 8 countries and building reporting that managers use. Seeking an operations role in a UK business trading with Asia.',
    },
    experience: [
      {
        id: 'x1',
        title: 'Operations Specialist',
        officialTitle: 'Assistant Manager',
        employer: 'Hanil Logistics',
        employerNote: 'Korean freight forwarder with c. 800 staff, handling sea and air freight between Asia and Europe',
        location: 'Seoul, South Korea',
        start: 'Mar 2022',
        end: 'Present',
        current: true,
        scope: 'Owns 35 supplier accounts and weekly reporting for the Europe desk',
        bullets: [
          'Manage 35 supplier accounts and have renegotiated terms to save c. £120k a year',
          'Reduced average order lead time by 18% after redesigning the booking process with a team of 5',
          'Automated weekly reporting in Excel, saving the team 6 hours a week',
          'Resolve 60 customer queries a week with a 95% satisfaction score',
          'Train 4 new joiners each year on booking and customs documentation',
        ],
      },
      {
        id: 'x2',
        title: 'Operations Associate',
        officialTitle: 'Staff',
        employer: 'Daesung Industrial',
        employerNote: 'Mid-sized Korean auto parts maker supplying two of the largest domestic car manufacturers',
        location: 'Busan, South Korea',
        start: 'Feb 2020',
        end: 'Feb 2022',
        bullets: [
          'Coordinated shipments for 20 export customers across 8 countries, keeping on-time delivery above 97%',
          'Cut late deliveries by 25% by agreeing weekly pick-up slots with 6 hauliers',
          'Trained 6 new joiners on the ERP system, halving the time they took to work unsupervised',
        ],
      },
      {
        id: 'x3',
        title: 'Administrative Assistant',
        employer: 'Pusan Trade Association',
        employerNote: 'Regional trade body supporting c. 300 exporters in south-east Korea',
        location: 'Busan, South Korea',
        start: 'Mar 2019',
        end: 'Jan 2020',
        bullets: [
          'Organised 5 export seminars for up to 120 attendees each',
          'Maintained a member database of 300 companies and removed 15% duplicate records',
        ],
      },
    ],
    education: [
      {
        id: 'e1',
        qualification: 'BA International Trade',
        institution: 'Pusan National University',
        location: 'Busan, South Korea',
        start: 'Mar 2015',
        end: 'Feb 2019',
        details: 'GPA 3.9/4.5 (top 20% of cohort)',
      },
    ],
    skills: [
      'Supplier management',
      'Contract negotiation',
      'Process improvement',
      'Order and shipment coordination',
      'KPI reporting',
      'Excel (advanced, pivot tables, VLOOKUP)',
      'SAP (SD and MM modules)',
      'Customs and export documentation',
      'Power BI',
    ],
    extras: {
      languages: 'Korean (native), Japanese (basic)',
      certifications: 'Lean Six Sigma Yellow Belt (2023)',
      interests: '',
      references: 'Available on request',
    },
  },
  senior: {
    profile: {
      fullName: 'Gil-dong (Daniel) Hong',
      headline: 'Operations Manager',
      email: 'gildong.hong@example.com',
      phone: '+44 7700 900461',
      location: 'Edinburgh, UK',
      linkedin: 'linkedin.com/in/gildonghong',
      rightToWork: 'Full right to work in the UK (Settled status)',
      summary:
        'Operations manager with nearly seventeen years in Korean manufacturing, most recently running supply and planning for a plant of 450 staff. Led a team of 16 and reduced operating cost by c. £2.1m over four years. Strong record in supplier negotiation and continuous improvement, seeking a senior operations role in a UK manufacturing or distribution business.',
    },
    experience: [
      {
        id: 'x1',
        title: 'Operations Manager',
        officialTitle: 'General Manager',
        employer: 'Daesung Industrial',
        employerNote: 'Mid-sized Korean auto parts maker with c. 1,500 staff, supplying two of the largest domestic car manufacturers',
        location: 'Busan, South Korea',
        start: 'Jan 2020',
        end: 'Present',
        current: true,
        bullets: [
          'Lead supply and production planning for a plant of 450 staff, with a team of 16 across 3 departments',
          'Reduced operating cost by c. £2.1m over four years through supplier consolidation and waste reduction',
          'Negotiated annual contracts with 60 suppliers covering c. £38m of spend',
          'Raised on-time delivery from 88% to 97% by introducing a weekly sales and operations planning meeting',
          'Report monthly KPIs to the board and agree improvement targets with 5 department heads',
        ],
      },
      {
        id: 'x2',
        title: 'Senior Operations Specialist',
        officialTitle: 'Manager',
        employer: 'Daesung Industrial',
        employerNote: 'Mid-sized Korean auto parts maker with c. 1,500 staff, supplying two of the largest domestic car manufacturers',
        location: 'Busan, South Korea',
        start: 'Mar 2016',
        end: 'Dec 2019',
        bullets: [
          'Managed planning for 3 production lines and a team of 6, lifting output by 12% without new equipment',
          'Cut average order lead time by 18% after redesigning the order release process',
          'Introduced an ERP-based inventory dashboard that reduced stock holding by c. £450k',
          'Mentored 5 junior planners, 2 of whom were later promoted',
        ],
      },
      {
        id: 'x3',
        title: 'Operations Specialist',
        officialTitle: 'Assistant Manager',
        employer: 'Hanil Logistics',
        employerNote: 'Korean freight forwarder with c. 800 staff, handling sea and air freight between Asia and Europe',
        location: 'Seoul, South Korea',
        start: 'Mar 2012',
        end: 'Feb 2016',
        bullets: [
          'Managed 35 supplier accounts and renegotiated terms to save c. £120k a year',
          'Automated weekly reporting in Excel, saving the team 6 hours a week',
          'Resolved 60 customer queries a week with a 95% satisfaction score',
        ],
      },
      {
        id: 'x4',
        title: 'Operations Associate',
        employer: 'Hanil Logistics',
        employerNote: 'Korean freight forwarder with c. 800 staff, handling sea and air freight between Asia and Europe',
        location: 'Seoul, South Korea',
        start: 'Feb 2010',
        end: 'Feb 2012',
        bullets: [
          'Coordinated shipments for 20 export customers across 8 countries',
          'Trained 6 new joiners on customs documentation',
        ],
      },
    ],
    education: [
      {
        id: 'e1',
        qualification: 'MBA',
        institution: 'Korea University Business School',
        location: 'Seoul, South Korea',
        start: 'Mar 2014',
        end: 'Feb 2016',
        details: 'Part-time, completed alongside full-time work',
      },
      {
        id: 'e2',
        qualification: 'BA Business Administration',
        institution: 'Pusan National University',
        location: 'Busan, South Korea',
        start: 'Mar 2004',
        end: 'Feb 2010',
        details: 'GPA 4.0/4.5 (top 10% of cohort)',
      },
    ],
    skills: [
      'Supply and production planning',
      'Sales and operations planning (S&OP)',
      'Supplier negotiation',
      'Cost reduction',
      'Continuous improvement (Lean)',
      'KPI design and reporting',
      'Inventory management',
      'Team leadership',
      'SAP (PP and MM modules)',
      'Power BI',
      'Excel (advanced)',
    ],
    extras: {
      languages: 'Korean (native), Japanese (conversational)',
      certifications: 'Lean Six Sigma Green Belt (2019); CIPS Level 4 Diploma in Procurement and Supply (2021)',
      interests: '',
      references: 'Available on request',
    },
  },
};
