/**
 * Executive exemplar CVs: director, head-of and partner level, 18+ years, written for UK boards and headhunters.
 * No C-suite titles. The most senior employers are fictional, so no real company appears to have a made-up executive.
 */
import type { CVContent } from '../../types';

const refs = 'Available on request';

export const EXECUTIVE: Record<string, CVContent> = {
  backend: {
    profile: {
      fullName: 'Sang-woo (Steve) Kim', headline: 'VP Engineering | Payments Platforms and Engineering Leadership',
      email: 'sangwoo.kim@example.com', phone: '+44 7700 900 281', location: 'London, UK', linkedin: 'linkedin.com/in/sangwookim-eng',
      rightToWork: 'Global Talent visa (no sponsorship required)',
      summary: 'Engineering leader with 20 years in Korean payments and e-commerce, the last 7 running platform engineering for a payments company processing £30bn a year. Grew the department from 60 to 210 engineers, moved the core ledger to the cloud with no lost transactions and cut infrastructure cost per transaction by 38%. Builds strong engineering managers and clear technical strategy. Seeking a VP or Director of Engineering role in a UK fintech.',
    },
    experience: [
      {
        id: 'v1', title: 'VP Engineering', officialTitle: 'Executive Director (상무)', employer: 'Hanbit Pay', employerNote: 'Korean payments company processing about £30bn a year for 300,000 merchants',
        location: 'Seoul, South Korea', start: 'Mar 2019', end: 'Present', current: true,
        scope: '210 engineers in 24 teams; annual budget of about £45m; reports to the head of technology',
        bullets: [
          'Lead platform engineering for payments, ledger and merchant services, processing about £30bn a year',
          'Grew the department from 60 to 210 engineers and built a layer of 18 engineering managers, 11 of them promoted internally',
          'Led the move of the core ledger to AWS over 18 months, with no lost transactions and availability of 99.99%',
          'Cut infrastructure cost per transaction by 38% through capacity planning and reserved-instance purchasing',
          'Present the engineering plan and risk register to the board audit committee each quarter',
        ],
      },
      {
        id: 'v2', title: 'Director of Engineering', officialTitle: 'Senior Manager (부장)', employer: 'Saerom Commerce', employerNote: 'Korean online marketplace with about £2bn of annual sales',
        location: 'Seoul, South Korea', start: 'Jan 2014', end: 'Feb 2019',
        scope: '75 engineers across checkout, orders and search',
        bullets: [
          'Led checkout, orders and search engineering through growth from £400m to £2bn of annual sales',
          'Rebuilt the order system as event-driven services, cutting peak-day failures from 1.2% to 0.05%',
          'Introduced an on-call and incident review process that halved major incidents in 2 years',
          'Hired 40 engineers and set up the company\'s first engineering career framework',
        ],
      },
      {
        id: 'v3', title: 'Engineering Manager', officialTitle: 'Manager (차장)', employer: 'Gmarket', employerNote: 'One of South Korea\'s first large online marketplaces',
        location: 'Seoul, South Korea', start: 'Jan 2010', end: 'Dec 2013',
        bullets: [
          'Managed a team of 14 engineers running the payment gateway for about 1m orders a day',
          'Led the integration of 6 new card and bank payment methods, each live within 3 months',
        ],
      },
      {
        id: 'v4', title: 'Software Engineer to Senior Software Engineer', employer: 'Samsung SDS', employerNote: 'IT services arm of the Samsung group',
        location: 'Seoul, South Korea', start: 'Jan 2006', end: 'Dec 2009',
        bullets: ['Built core banking interfaces in Java for 3 Korean banks, used by about 8m account holders'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Computer Science', institution: 'KAIST', location: 'Daejeon, South Korea', start: 'Mar 2004', end: 'Feb 2006', details: '' },
      { id: 'e2', qualification: 'BSc Computer Science', institution: 'Seoul National University', location: 'Seoul, South Korea', start: 'Mar 1998', end: 'Feb 2004', details: 'Degree paused for two years\' compulsory military service (1999 to 2001)' },
    ],
    skills: ['Engineering leadership', 'Platform strategy', 'Payments and ledger systems', 'Cloud migration (AWS)', 'Organisation design', 'Budget ownership', 'Incident management', 'Board reporting'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Adviser to 2 Seoul fintech start-ups; mentor in a programme for first-time engineering managers', references: refs },
  },

  data: {
    profile: {
      fullName: 'Hee-jin (Helen) Park', headline: 'Head of Data | Analytics, Data Science and Data Platforms',
      email: 'heejin.park@example.com', phone: '+44 7700 900 392', location: 'London, UK', linkedin: 'linkedin.com/in/heejinpark-data',
      rightToWork: 'Indefinite leave to remain (no sponsorship required)',
      summary: 'Data leader with 19 years in retail and telecoms, the last 6 as Head of Data for a Korean retail group with 900 stores. Built a team of 65 analysts, scientists and engineers and delivered pricing and forecasting models worth about £40m a year in margin. Turns data into decisions the executive committee acts on. Seeking a Head of Data or Data Director role in UK retail or consumer.',
    },
    experience: [
      {
        id: 'v1', title: 'Head of Data', officialTitle: 'Executive Director (상무)', employer: 'Daon Retail Group', employerNote: 'Korean supermarket and convenience retailer with 900 stores and £6bn of annual sales',
        location: 'Seoul, South Korea', start: 'Apr 2020', end: 'Present', current: true,
        scope: 'Team of 65 across analytics, data science and data engineering; budget of about £12m',
        bullets: [
          'Lead the group\'s data function of 65 people, setting the data strategy with the executive committee',
          'Built pricing and promotion models across 900 stores that add about £40m a year in margin',
          'Introduced a demand forecast for fresh food that cut waste by 17%, about £9m a year',
          'Moved reporting to one cloud data platform, retiring 3 legacy warehouses and saving £2.1m a year',
          'Chair the data governance council of 12 business heads, which took the group through its first personal data audit with no findings',
        ],
      },
      {
        id: 'v2', title: 'Director of Customer Analytics', officialTitle: 'Senior Manager (부장)', employer: 'KT', employerNote: 'One of South Korea\'s three mobile networks',
        location: 'Seoul, South Korea', start: 'Mar 2014', end: 'Mar 2020',
        scope: 'Team of 30; customer base of about 15m mobile subscribers',
        bullets: [
          'Led customer analytics for about 15m mobile subscribers, with a team of 30',
          'Built churn models and retention offers that cut monthly churn from 1.6% to 1.2%',
          'Set up the company\'s first experimentation programme, running about 200 tests a year',
        ],
      },
      {
        id: 'v3', title: 'Analytics Manager', officialTitle: 'Manager (과장)', employer: 'Lotte Shopping', employerNote: 'Retail arm of the Lotte group, running department stores and supermarkets',
        location: 'Seoul, South Korea', start: 'Jan 2007', end: 'Feb 2014',
        bullets: [
          'Built the loyalty card analysis behind a new rewards scheme that grew member spend by 9%',
          'Managed a team of 6 analysts serving buyers across 30 department stores',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Statistics', institution: 'Korea University', location: 'Seoul, South Korea', start: 'Mar 2005', end: 'Feb 2007', details: '' },
      { id: 'e2', qualification: 'BSc Statistics', institution: 'Korea University', location: 'Seoul, South Korea', start: 'Mar 2001', end: 'Feb 2005', details: '' },
    ],
    skills: ['Data strategy', 'Analytics leadership', 'Pricing and promotions', 'Demand forecasting', 'Data governance', 'Cloud data platforms', 'Experimentation', 'Executive communication'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Guest lecturer on retail analytics at Korea University; trustee of a girls\' coding charity', references: refs },
  },

  finance: {
    profile: {
      fullName: 'Jung-ho (John) Lee', headline: 'Finance Director | FCCA | Manufacturing and International Groups',
      email: 'jungho.lee@example.com', phone: '+44 7700 900 413', location: 'Newcastle, UK', linkedin: 'linkedin.com/in/junghoolee-fd',
      rightToWork: 'British citizen',
      summary: 'Fellow chartered certified accountant with 22 years in finance, the last 8 as Finance Director of the UK and European arm of a Korean battery parts maker. Took the business from £90m to £340m in revenue, financed a £150m plant and moved it from losses to an 8% operating margin. Comfortable between a Korean parent and UK boards, lenders and auditors. Seeking a Finance Director role in a UK manufacturing or engineering group.',
    },
    experience: [
      {
        id: 'v1', title: 'Finance Director, UK and Europe', officialTitle: 'Executive Director (상무)', employer: 'Hanul Energy Materials UK', employerNote: 'UK and European arm of a Korean battery parts maker, with plants in Sunderland and Poland',
        location: 'Sunderland, UK', start: 'Jan 2018', end: 'Present', current: true,
        scope: 'Revenue of £340m; finance team of 42 in 2 countries; reports to the UK board and the parent\'s finance division',
        bullets: [
          'Lead finance for the UK and European business as it grew from £90m to £340m in revenue',
          'Secured £150m of bank and grant funding for a second plant, including £25m from a UK government fund',
          'Moved the business from an operating loss to an 8% margin in 3 years through pricing, yield and overhead reviews',
          'Run the monthly reporting to the Korean parent and the UK board, closing in 5 working days',
          'Lead relationships with 4 lenders, the auditors and HMRC, with clean audits in every year',
        ],
      },
      {
        id: 'v2', title: 'Financial Controller', officialTitle: 'Senior Manager (부장)', employer: 'Hanul Energy Materials', employerNote: 'Korean battery parts maker with £1.2bn of annual sales',
        location: 'Cheongju, South Korea', start: 'Mar 2012', end: 'Dec 2017',
        bullets: [
          'Ran group reporting and consolidation for 9 companies in 5 countries under K-IFRS',
          'Led the finance work on the group\'s listing on the KOSDAQ market, raising about £80m',
          'Introduced a rolling forecast that cut forecast error from 12% to 4%',
        ],
      },
      {
        id: 'v3', title: 'Audit Manager', employer: 'Samil PwC', employerNote: 'PwC\'s member firm in South Korea',
        location: 'Seoul, South Korea', start: 'Jan 2004', end: 'Feb 2012',
        bullets: [
          'Managed audits of 12 listed manufacturing clients with revenues of up to £3bn',
          'Led teams of up to 15 auditors and trained 30 new joiners on IFRS',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Business Administration', institution: 'Yonsei University', location: 'Seoul, South Korea', start: 'Mar 1996', end: 'Feb 2003', details: 'Degree paused for compulsory military service (1998 to 2000)' },
    ],
    skills: ['Financial strategy', 'Group reporting', 'Funding and lender relations', 'Capital projects', 'IFRS and UK GAAP', 'Cost and margin improvement', 'Treasury', 'Board reporting'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'FCCA (Fellow, ACCA); Korean CPA', interests: 'Trustee and treasurer of a North East youth sailing charity', references: refs },
  },

  frontend: {
    profile: {
      fullName: 'Ji-yeon (Jenny) Oh', headline: 'Director of Engineering, Web | Front-end Platforms and Design Systems',
      email: 'jiyeon.oh@example.com', phone: '+44 7700 900 524', location: 'London, UK', linkedin: 'linkedin.com/in/jiyeonoh-web',
      rightToWork: 'Global Talent visa (no sponsorship required)',
      summary: 'Engineering leader with 18 years building consumer websites, the last 5 leading web engineering for a Korean travel platform with 25m monthly visitors. Grew the web group to 70 engineers, set up a design system used by 14 teams and raised mobile web conversion by 21%. Known in Korea for web performance and accessibility standards. Seeking a Director or Head of Engineering role in a UK consumer product.',
    },
    experience: [
      {
        id: 'v1', title: 'Director of Engineering, Web', officialTitle: 'Executive Director (상무)', employer: 'Nuri Travel', employerNote: 'Korean travel booking platform with about 25m monthly visitors',
        location: 'Seoul, South Korea', start: 'Jun 2021', end: 'Present', current: true,
        scope: '70 engineers in 9 teams; reports to the VP Engineering',
        bullets: [
          'Lead web engineering for a travel platform with about 25m monthly visitors and 70 engineers',
          'Set up a design system and component library now used by 14 teams, cutting new page build time by about 40%',
          'Led a two-year performance programme that brought all key pages under 2.5 seconds and raised mobile conversion by 21%',
          'Made accessibility part of the definition of done, taking the site from 300 to 12 open WCAG issues',
          'Hire and develop the managers of all 9 web teams and run the quarterly technical planning',
        ],
      },
      {
        id: 'v2', title: 'Head of Front-end Engineering', officialTitle: 'Senior Manager (부장)', employer: 'Kakao', employerNote: 'Operator of KakaoTalk, South Korea\'s main messaging app',
        location: 'Pangyo, South Korea', start: 'Mar 2015', end: 'May 2021',
        bullets: [
          'Led 25 front-end engineers building the web versions of KakaoTalk services used by about 30m people',
          'Moved 40 web apps to React and TypeScript over 3 years with no feature freeze',
          'Founded the company\'s front-end guild of 200 engineers and its annual conference',
        ],
      },
      {
        id: 'v3', title: 'Web Developer to Senior Web Developer', employer: 'Naver', employerNote: 'South Korea\'s largest search and internet platform',
        location: 'Seongnam, South Korea', start: 'Jan 2008', end: 'Feb 2015',
        bullets: ['Built the front end of Naver Blog and Cafe pages, serving about 10m visits a day'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BSc Computer Engineering', institution: 'Ewha Womans University', location: 'Seoul, South Korea', start: 'Mar 2004', end: 'Feb 2008', details: '' },
    ],
    skills: ['Engineering leadership', 'Web platform strategy', 'Design systems', 'Web performance', 'Accessibility (WCAG 2.2)', 'React and TypeScript', 'Hiring and manager development', 'Technical planning'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Speaker at JSConf Korea and Front-end Conf Seoul; co-author of a Korean book on web accessibility', references: refs },
  },

  marketing: {
    profile: {
      fullName: 'Soo-ah (Sue) Jang', headline: 'Marketing Director | Brand, Growth and Consumer Marketing',
      email: 'sooah.jang@example.com', phone: '+44 7700 900 635', location: 'London, UK', linkedin: 'linkedin.com/in/sooahjang',
      rightToWork: 'Indefinite leave to remain (no sponsorship required)',
      summary: 'Marketing director with 20 years in Korean beauty and consumer brands, the last 6 leading marketing for a beauty group selling in 18 countries. Grew international sales from £120m to £410m, launched the group in the UK and US, and rebuilt marketing around first-party data. Leads teams of 80 and budgets of £60m. Seeking a Marketing Director role in a UK or European consumer brand.',
    },
    experience: [
      {
        id: 'v1', title: 'Marketing Director', officialTitle: 'Executive Director (상무)', employer: 'Gaon Beauty', employerNote: 'Korean skincare group selling in 18 countries, with £900m of annual sales',
        location: 'Seoul, South Korea', start: 'Jan 2020', end: 'Present', current: true,
        scope: 'Team of 80 across brand, digital, CRM and PR; marketing budget of about £60m',
        bullets: [
          'Lead marketing for a skincare group selling in 18 countries, with a team of 80 and a £60m budget',
          'Grew international sales from £120m to £410m, launching the brands in the UK and US through Boots and Sephora',
          'Built a first-party data and CRM programme with 6m members, who now account for 45% of online sales',
          'Moved 40% of the media budget to performance channels, cutting customer acquisition cost by 28%',
          'Present the brand plan and results for 18 countries to the board twice a year',
        ],
      },
      {
        id: 'v2', title: 'Head of Brand Marketing', officialTitle: 'Senior Manager (부장)', employer: 'CJ CheilJedang', employerNote: 'South Korea\'s largest food company',
        location: 'Seoul, South Korea', start: 'Mar 2013', end: 'Dec 2019',
        bullets: [
          'Led marketing for the group\'s global food brand as its sales grew threefold across 70 countries',
          'Ran the brand\'s first global campaign across 12 markets, lifting awareness in the US from 8% to 21%',
          'Managed a team of 25 and 6 agencies on a budget of about £30m',
        ],
      },
      {
        id: 'v3', title: 'Brand Manager to Senior Brand Manager', employer: 'Unilever Korea', employerNote: 'Korean arm of the global consumer goods company',
        location: 'Seoul, South Korea', start: 'Jan 2006', end: 'Feb 2013',
        bullets: ['Relaunched 3 hair and skin brands in Korea, growing their combined market share from 9% to 14%'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MBA', institution: 'INSEAD', location: 'Fontainebleau, France', start: 'Jan 2012', end: 'Dec 2012', details: '' },
      { id: 'e2', qualification: 'BA Business Administration', institution: 'Seoul National University', location: 'Seoul, South Korea', start: 'Mar 2002', end: 'Feb 2006', details: '' },
    ],
    skills: ['Brand strategy', 'International launches', 'Consumer insight', 'CRM and first-party data', 'Performance marketing', 'Agency management', 'Budget ownership', 'Board reporting'],
    extras: { languages: 'Korean (native); English (fluent); French (intermediate)', certifications: '', interests: 'Judge for the Korea Advertising Awards; mentor to women in marketing', references: refs },
  },

  'mgmt-consultant': {
    profile: {
      fullName: 'Min-ho (Martin) Jeong', headline: 'Partner | Industrial Goods and Operations Strategy',
      email: 'minho.jeong@example.com', phone: '+44 7700 900 746', location: 'London, UK', linkedin: 'linkedin.com/in/minhojeong',
      rightToWork: 'British citizen',
      summary: 'Strategy consulting partner with 21 years advising industrial, automotive and energy clients across Asia and Europe. Built a practice of 45 consultants with about £30m in annual fees and led more than 60 engagements for boards, including 4 European plant investments by Korean groups. Trusted by Korean chairmen and European management teams alike. Seeking a partner role in a UK strategy or operations consultancy.',
    },
    experience: [
      {
        id: 'v1', title: 'Partner, Industrial Goods', employer: 'Arden Strategy Partners', employerNote: 'Independent strategy consultancy with offices in London, Frankfurt and Seoul',
        location: 'London, UK', start: 'Jan 2017', end: 'Present', current: true,
        scope: 'Practice of 45 consultants; about £30m in annual fees',
        bullets: [
          'Lead the industrial goods practice of 45 consultants, growing annual fees from £8m to about £30m',
          'Advise Korean groups on European investments, including 4 battery and parts plants worth over £2bn in total',
          'Led a cost programme for a European truck maker that cut £180m from purchasing over 3 years',
          'Bring in about £10m of new work each year and run 6 to 8 client relationships at board level',
          'Sit on the firm\'s partner committee and lead recruiting for the London office, hiring about 20 consultants a year',
        ],
      },
      {
        id: 'v2', title: 'Principal', employer: 'Bain & Company', employerNote: 'Global strategy consultancy',
        location: 'Seoul, South Korea', start: 'Sep 2011', end: 'Dec 2016',
        bullets: [
          'Led 20 engagements in automotive, steel and energy, with teams of up to 8',
          'Led the post-merger plan for a £1.4bn Korean chemicals deal, delivering £90m of savings',
        ],
      },
      {
        id: 'v3', title: 'Consultant to Manager', employer: 'Bain & Company', employerNote: 'Global strategy consultancy',
        location: 'Seoul, South Korea', start: 'Jan 2005', end: 'Jun 2009',
        bullets: ['Delivered 25 projects in operations, pricing and growth strategy for Korean and Japanese clients'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MBA', institution: 'London Business School', location: 'London, UK', start: 'Sep 2009', end: 'Aug 2011', details: '' },
      { id: 'e2', qualification: 'BEng Mechanical Engineering', institution: 'Seoul National University', location: 'Seoul, South Korea', start: 'Mar 1997', end: 'Feb 2004', details: 'Degree paused for compulsory military service (1999 to 2001)' },
    ],
    skills: ['Corporate and operations strategy', 'Cross-border investment', 'Cost transformation', 'Post-merger integration', 'Client development', 'Practice leadership', 'Board advisory'],
    extras: { languages: 'Korean (native); English (fluent); Japanese (professional)', certifications: '', interests: 'Trustee of a UK–Korea cultural foundation', references: refs },
  },

  other: {
    profile: {
      fullName: 'Kyung-mi (Karen) Song', headline: 'Operations Director | Logistics and Customer Operations',
      email: 'kyungmi.song@example.com', phone: '+44 7700 900 857', location: 'Birmingham, UK', linkedin: 'linkedin.com/in/kyungmisong',
      rightToWork: 'Indefinite leave to remain (no sponsorship required)',
      summary: 'Operations director with 21 years in logistics and e-commerce, the last 6 running operations for a Korean online grocer delivering 400,000 orders a day. Led 6,000 people across 9 sites, opened 3 automated warehouses and cut cost per order by 23%. Strong in safety, people leadership and turning plans into numbers. Seeking an Operations Director role in UK logistics, retail or e-commerce.',
    },
    experience: [
      {
        id: 'v1', title: 'Operations Director', officialTitle: 'Executive Director (상무)', employer: 'Saebyeok Fresh', employerNote: 'Korean online grocer delivering about 400,000 orders a day',
        location: 'Seoul, South Korea', start: 'Feb 2020', end: 'Present', current: true,
        scope: '6,000 people across 9 fulfilment centres and 40 delivery hubs; operating budget of about £500m',
        bullets: [
          'Lead fulfilment and delivery for about 400,000 orders a day, with 6,000 people across 9 sites',
          'Opened 3 automated fulfilment centres on time and within their combined £220m budget',
          'Cut cost per order by 23% in 4 years through automation, route planning and shift redesign',
          'Halved lost-time injuries with a site safety programme and monthly safety walks',
          'Raised on-time delivery from 94% to 99.1% during a period of 60% order growth',
        ],
      },
      {
        id: 'v2', title: 'Head of Fulfilment', officialTitle: 'Senior Manager (부장)', employer: 'Coupang', employerNote: 'South Korea\'s largest online retailer, listed on the NYSE',
        location: 'Incheon, South Korea', start: 'Jan 2014', end: 'Jan 2020',
        bullets: [
          'Ran 3 fulfilment centres with 2,500 staff, shipping about 500,000 items a day',
          'Launched the region\'s first next-morning delivery wave, now used for 70% of orders',
          'Cut picking errors from 0.6% to 0.1% with barcode checks and team-level quality scores',
        ],
      },
      {
        id: 'v3', title: 'Logistics Manager to Senior Logistics Manager', employer: 'CJ Logistics', employerNote: 'South Korea\'s largest logistics company',
        location: 'Seoul, South Korea', start: 'Jan 2005', end: 'Dec 2013',
        bullets: ['Managed contract logistics for 5 retail clients, with sites of up to 400 staff'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MSc Logistics and Supply Chain Management', institution: 'Cranfield University', location: 'Cranfield, UK', start: 'Sep 2012', end: 'Sep 2013', details: 'Part-time, sponsored by CJ Logistics' },
      { id: 'e2', qualification: 'BA International Trade', institution: 'Inha University', location: 'Incheon, South Korea', start: 'Mar 2001', end: 'Feb 2005', details: '' },
    ],
    skills: ['Operations leadership', 'Fulfilment and last-mile delivery', 'Warehouse automation', 'Health and safety', 'Workforce planning', 'Cost reduction', 'Budget ownership', 'Lean'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'Lean Six Sigma Black Belt; IOSH Managing Safely', interests: 'Governor of a Birmingham secondary school', references: refs },
  },

  product: {
    profile: {
      fullName: 'Hyun-soo (Harrison) Yang', headline: 'Director of Product | Consumer Fintech and Marketplaces',
      email: 'hyunsoo.yang@example.com', phone: '+44 7700 900 968', location: 'London, UK', linkedin: 'linkedin.com/in/hyunsooyang-product',
      rightToWork: 'Will need Skilled Worker visa sponsorship',
      summary: 'Product leader with 18 years in Korean internet and fintech, the last 5 as Director of Product for a finance app with 12m users. Leads 16 product managers across payments, lending and investing, and grew monthly active users from 4m to 12m. Turns company strategy into clear product bets and strong product teams. Seeking a Director or VP of Product role in a UK fintech.',
    },
    experience: [
      {
        id: 'v1', title: 'Director of Product', officialTitle: 'Executive Director (상무)', employer: 'Bom Finance', employerNote: 'Korean personal finance app with about 12m monthly users',
        location: 'Seoul, South Korea', start: 'Mar 2021', end: 'Present', current: true,
        scope: '16 product managers and 6 designers across payments, lending and investing',
        bullets: [
          'Lead product for payments, lending and investing, with 16 product managers and 6 designers',
          'Grew monthly active users from 4m to 12m and revenue from £40m to £150m in 4 years',
          'Launched a lending marketplace with 30 lenders that now arranges about £2bn of loans a year',
          'Set up a quarterly product strategy and review process that the whole company now plans around',
          'Promoted 5 product managers to group or senior roles and hired 9 more',
        ],
      },
      {
        id: 'v2', title: 'Head of Product, Commerce', officialTitle: 'Senior Manager (부장)', employer: 'Naver', employerNote: 'South Korea\'s largest search and internet platform',
        location: 'Seongnam, South Korea', start: 'Jan 2015', end: 'Feb 2021',
        bullets: [
          'Led product for Naver\'s shopping platform, growing annual sales from £6bn to £20bn',
          'Launched a seller tools suite used by 400,000 small businesses',
          'Managed 8 product managers and worked with about 120 engineers',
        ],
      },
      {
        id: 'v3', title: 'Product Manager to Senior Product Manager', employer: 'SK Planet', employerNote: 'Korean digital commerce company, then owner of the 11st marketplace',
        location: 'Seoul, South Korea', start: 'Jan 2008', end: 'Dec 2014',
        bullets: ['Led the mobile app of the 11st marketplace from launch to 5m monthly users'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BSc Industrial Engineering', institution: 'Hanyang University', location: 'Seoul, South Korea', start: 'Mar 2001', end: 'Feb 2008', details: 'Degree paused for compulsory military service (2002 to 2004)' },
    ],
    skills: ['Product strategy', 'Product leadership', 'Fintech and lending', 'Marketplaces', 'Portfolio planning', 'Experimentation', 'Hiring and coaching product managers', 'Board and investor updates'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Angel investor in 6 Korean start-ups; speaker at Mind the Product Seoul', references: refs },
  },

  'project-ops': {
    profile: {
      fullName: 'Young-jae (Ryan) Cha', headline: 'Programme Director | Major Infrastructure and Energy Projects',
      email: 'youngjae.cha@example.com', phone: '+44 7700 900 079', location: 'Bristol, UK', linkedin: 'linkedin.com/in/youngjaecha',
      rightToWork: 'Indefinite leave to remain (no sponsorship required)',
      summary: 'Programme director with 23 years delivering power, rail and industrial projects in Korea, the Middle East and the UK. Currently leading a £1.8bn power station programme of 1,200 people, on schedule after recovering a 5-month delay. Strong in commercial control, contractor relationships and safety. Chartered with the APM. Seeking a Programme Director role in UK energy or infrastructure.',
    },
    experience: [
      {
        id: 'v1', title: 'Programme Director', employer: 'Taeyang Engineering UK', employerNote: 'UK arm of a Korean engineering and construction group',
        location: 'Somerset, UK', start: 'Jun 2019', end: 'Present', current: true,
        scope: '£1.8bn programme; 1,200 people including contractors; reports to the UK managing board',
        bullets: [
          'Lead a £1.8bn power station programme with about 1,200 staff and contractors',
          'Recovered a 5-month delay through a re-planned sequence and 2 extra shifts, with no change to the budget',
          'Hold the programme to within 2% of budget through monthly cost and risk reviews with the client',
          'Agreed 140 compensation events under NEC4, settling all but 3 without adjudication',
          'Keep an accident frequency rate well below the UK construction average across 4 million hours worked',
        ],
      },
      {
        id: 'v2', title: 'Project Director', officialTitle: 'Senior Manager (부장)', employer: 'Taeyang Engineering', employerNote: 'Korean engineering and construction group',
        location: 'Abu Dhabi, UAE', start: 'Mar 2012', end: 'May 2019',
        bullets: [
          'Delivered a £900m gas processing plant 3 weeks early and £20m under budget',
          'Led a site team of 300 and 25 subcontractors from 14 countries',
        ],
      },
      {
        id: 'v3', title: 'Project Engineer to Project Manager', employer: 'Hyundai Engineering & Construction', employerNote: 'One of South Korea\'s largest construction and engineering firms',
        location: 'Seoul, South Korea', start: 'Jan 2003', end: 'Feb 2012',
        bullets: ['Managed packages of up to £150m on 3 power plants and a high-speed rail project'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BEng Civil Engineering', institution: 'Hanyang University', location: 'Seoul, South Korea', start: 'Mar 1995', end: 'Feb 2002', details: 'Degree paused for compulsory military service (1997 to 1999)' },
    ],
    skills: ['Programme leadership', 'NEC4 contracts', 'Commercial control', 'Schedule recovery', 'Risk management', 'Health and safety leadership', 'Client and contractor relationships', 'Primavera P6'],
    extras: { languages: 'Korean (native); English (fluent); Arabic (basic)', certifications: 'Chartered Project Professional (ChPP, APM); Professional Engineer (Korea)', interests: 'Volunteer STEM ambassador in Somerset schools', references: refs },
  },

  'tech-consultant': {
    profile: {
      fullName: 'Eun-young (Grace) Choi', headline: 'Director, Technology Consulting | ERP, Cloud and Transformation',
      email: 'eunyoung.choi@example.com', phone: '+44 7700 900 181', location: 'London, UK', linkedin: 'linkedin.com/in/eunyoungchoi-tech',
      rightToWork: 'British citizen',
      summary: 'Technology consulting director with 20 years leading ERP and cloud programmes for manufacturers and banks. Runs a practice of 90 consultants with £35m in annual revenue and has delivered 12 SAP S/4HANA programmes worth up to £60m each. Known for rescuing troubled programmes and for honest client conversations. Seeking a Director or Partner role in a UK technology consultancy.',
    },
    experience: [
      {
        id: 'v1', title: 'Director, Technology Consulting', employer: 'Meridian Digital Consulting', employerNote: 'Technology consultancy of about 1,500 people in the UK and Asia',
        location: 'London, UK', start: 'Apr 2018', end: 'Present', current: true,
        scope: 'ERP and cloud practice of 90 consultants; about £35m annual revenue',
        bullets: [
          'Lead the ERP and cloud practice of 90 consultants, growing annual revenue from £12m to £35m',
          'Sponsor 6 to 8 programmes at a time, including SAP S/4HANA moves worth up to £60m',
          'Rescued a failing finance system programme for a UK manufacturer, going live 4 months after the client\'s planned date and within its revised budget',
          'Win about £15m of new work a year and lead the firm\'s relationships with 5 Korean groups in Europe',
          'Built a graduate academy that has trained 70 SAP consultants since 2019',
        ],
      },
      {
        id: 'v2', title: 'Senior Manager, SAP Delivery', employer: 'Accenture Korea', employerNote: 'Korean arm of the global consulting and technology firm',
        location: 'Seoul, South Korea', start: 'Jan 2010', end: 'Mar 2018',
        bullets: [
          'Led 4 SAP programmes for Korean manufacturers, each with teams of 40 to 80',
          'Delivered a 12-country SAP rollout for an electronics maker in 26 months, on budget',
        ],
      },
      {
        id: 'v3', title: 'SAP Consultant to Manager', employer: 'Samsung SDS', employerNote: 'IT services arm of the Samsung group',
        location: 'Seoul, South Korea', start: 'Jan 2005', end: 'Dec 2009',
        bullets: ['Configured SAP finance and controlling for 5 Samsung group companies'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Business Administration', institution: 'Korea University', location: 'Seoul, South Korea', start: 'Mar 2001', end: 'Feb 2005', details: '' },
    ],
    skills: ['Programme sponsorship', 'SAP S/4HANA', 'Cloud transformation', 'Practice leadership', 'Business development', 'Programme recovery', 'Client relationship management', 'Commercial negotiation'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: 'SAP Certified Application Associate (Financial Accounting); PMP', interests: 'Mentor in a women in technology leadership programme', references: refs },
  },

  ux: {
    profile: {
      fullName: 'Jae-hee (Jamie) Kwak', headline: 'Head of Design | Product Design, Research and Design Systems',
      email: 'jaehee.kwak@example.com', phone: '+44 7700 900 292', location: 'London, UK', linkedin: 'linkedin.com/in/jaeheekwak', portfolio: 'jaeheekwak.com',
      rightToWork: 'Global Talent visa (no sponsorship required)',
      summary: 'Design leader with 19 years in digital products, the last 5 as Head of Design for a Korean mobility app with 15m users. Built a design and research team of 40, launched a design system used across 4 apps and raised app store ratings from 3.6 to 4.7. Makes design a measurable part of company strategy. Seeking a Head of Design or Design Director role in a UK product company.',
    },
    experience: [
      {
        id: 'v1', title: 'Head of Design', officialTitle: 'Executive Director (상무)', employer: 'Gil Mobility', employerNote: 'Korean taxi, bike and parking app with about 15m users',
        location: 'Seoul, South Korea', start: 'Jan 2021', end: 'Present', current: true,
        scope: 'Team of 40 across product design, UX research, content design and brand',
        bullets: [
          'Lead design, research and content design for 4 apps with about 15m users',
          'Grew the team from 12 to 40 and set up career levels and critique rituals for it',
          'Launched one design system across the 4 apps, cutting design-to-build time for new screens by about half',
          'Led the redesign of the ride booking flow, which raised app store ratings from 3.6 to 4.7',
          'Set up a research programme of about 300 sessions a year, with findings reviewed by the leadership team monthly',
        ],
      },
      {
        id: 'v2', title: 'Design Lead', officialTitle: 'Senior Manager (부장)', employer: 'Samsung Electronics', employerNote: 'South Korea\'s largest company, maker of Galaxy phones',
        location: 'Suwon, South Korea', start: 'Mar 2013', end: 'Dec 2020',
        bullets: [
          'Led a team of 15 designing the health and fitness apps on Galaxy phones and watches, used by about 60m people',
          'Shipped 5 major releases, including the sleep tracking feature launched in 40 countries',
        ],
      },
      {
        id: 'v3', title: 'Interaction Designer to Senior Designer', employer: 'Naver', employerNote: 'South Korea\'s largest search and internet platform',
        location: 'Seongnam, South Korea', start: 'Jan 2007', end: 'Feb 2013',
        bullets: ['Designed the first Naver mobile web search, used by about 20m people a month'],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MA Interaction Design', institution: 'Royal College of Art', location: 'London, UK', start: 'Sep 2005', end: 'Sep 2006', details: '' },
      { id: 'e2', qualification: 'BFA Industrial Design', institution: 'Hongik University', location: 'Seoul, South Korea', start: 'Mar 2001', end: 'Feb 2005', details: '' },
    ],
    skills: ['Design leadership', 'Design strategy', 'Design systems', 'UX research programmes', 'Team building and career frameworks', 'Mobile product design', 'Accessibility', 'Executive communication'],
    extras: { languages: 'Korean (native); English (fluent)', certifications: '', interests: 'Judge for the Red Dot Design Award (interface design); guest critic at the Royal College of Art', references: refs },
  },
};
