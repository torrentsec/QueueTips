/**
 * Example CVs for marketing roles: the mid-level and senior versions.
 *
 * Each CV is fictional but realistic: a Korean candidate writing for an English-speaking
 * employer, with numbers in nearly every bullet and no Korean-only conventions (photo, age, family).
 * The graduate and junior versions live in graduate.ts and junior.ts and are merged in
 * index.ts. test/exemplars.check.ts lints every bullet here, so keep it at zero flags.
 */
import type { RoleExemplars } from '../../types';

export const marketingExemplars: RoleExemplars = {
  mid: {
    profile: {
      fullName: 'Hye-jin (Hannah) Yoon',
      headline: 'Digital Marketing Manager',
      email: 'hyejin.yoon@example.com',
      phone: '+44 7700 900 581',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/hyejinyoon-marketing',
      rightToWork: 'Full right to work in the UK (no sponsorship required)',
      summary: 'Digital Marketing Manager with nearly eight years in Korean beauty and e-commerce, managing paid media budgets of up to c. £1.1m a year across search, social and CRM. Improved ROAS from 3.1 to 4.6 while reducing cost per acquisition by 24%. Strong in analytics and testing. Seeking a Digital Marketing Manager role in a UK consumer brand or e-commerce business.',
    },
    experience: [
      {
        id: 'x1', title: 'Digital Marketing Manager', officialTitle: 'Assistant Manager, Digital Marketing', employer: 'Amorepacific',
        employerNote: 'Leading Korean beauty group with brands sold in over 100 countries', location: 'Seoul, South Korea',
        start: 'Mar 2022', end: 'Present', current: true,
        bullets: [
          'Managed c. £1.1m of annual paid media across Google, Meta and Naver, improving ROAS from 3.1 to 4.6',
          'Reduced cost per acquisition by 24% through audience restructuring and weekly creative testing',
          'Lead a team of 3 and 2 external agencies, setting monthly targets and reporting results to the Head of Marketing',
          'Launched a CRM programme in Braze that lifted the repeat purchase rate by 15% across 400,000 members',
          'Built a GA4 and Looker Studio dashboard now used by 6 brand teams for weekly performance reviews',
        ],
      },
      {
        id: 'x2', title: 'Marketing Executive', officialTitle: 'Assistant Manager', employer: 'Musinsa',
        employerNote: "Korea's largest online fashion platform, with over 10m members", location: 'Seoul, South Korea',
        start: 'Jan 2020', end: 'Feb 2022',
        bullets: [
          'Ran paid social campaigns with a c. £600k annual budget, generating 18,000 new customers a year',
          'Grew the email list from 250,000 to 410,000 subscribers while maintaining a 24% open rate',
          'Planned 3 seasonal campaigns with influencers, delivering c. £1.4m in attributed revenue',
          'Tested 50+ landing page variants, raising conversion rate from 2.1% to 3.0%',
        ],
      },
      {
        id: 'x3', title: 'Marketing Assistant', officialTitle: 'Associate', employer: 'Cheil Worldwide',
        employerNote: 'Marketing agency of the Samsung Group, serving global brands', location: 'Seoul, South Korea',
        start: 'Jan 2019', end: 'Dec 2019',
        bullets: [
          'Supported 5 campaigns for consumer electronics clients, preparing media plans and weekly reports',
          'Analysed social listening data to shape messaging for a launch reaching 3m people',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Business Administration', institution: 'Ewha Womans University', location: 'Seoul, South Korea', start: 'Mar 2014', end: 'Feb 2019', details: 'GPA 4.0/4.5 (top 15% of cohort)' },
    ],
    skills: ['Paid search (Google Ads)', 'Paid social (Meta Ads)', 'GA4', 'Looker Studio', 'CRM and email (Braze)', 'A/B and landing page testing', 'SEO fundamentals', 'Media planning and budgeting', 'ROAS and CPA optimisation', 'Influencer campaign management'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'Google Ads Search Certification; Google Analytics 4 Certification',
      interests: '',
      references: 'Available on request',
    },
  },
  senior: {
    profile: {
      fullName: 'Dong-hyun (Daniel) Shin',
      headline: 'Head of Growth Marketing',
      email: 'donghyun.shin@example.com',
      phone: '+44 7700 900 693',
      location: 'Manchester, UK',
      linkedin: 'linkedin.com/in/donghyunshin-growth',
      rightToWork: 'Settled status',
      summary: 'Marketing leader with nearly fifteen years in Korean e-commerce and consumer technology, most recently managing a team of 9 and a c. £6m annual marketing budget. Grew new customer acquisition by 70% over three years while holding CAC flat. Combines performance marketing, CRM and brand experience. Seeking a senior growth or marketing leadership role in a UK consumer business.',
    },
    experience: [
      {
        id: 'x1', title: 'Head of Growth Marketing', officialTitle: 'General Manager, Growth Marketing', employer: 'Kurly',
        employerNote: 'Premium online grocery service with over 10m registered customers', location: 'Seoul, South Korea',
        start: 'Feb 2020', end: 'Present', current: true,
        bullets: [
          'Lead a team of 9 across performance, CRM and content, with a c. £6m annual marketing budget',
          'Grew new customer acquisition by 70% in three years while holding CAC flat at c. £14',
          'Rebuilt the CRM programme around lifecycle segments, lifting 90-day retention from 38% to 49%',
          'Introduced multi-touch attribution, reallocating c. £800k from low-return channels and improving blended ROAS by 22%',
          'Report monthly to the CEO and CFO, and agree budget and targets for two brand launches',
        ],
      },
      {
        id: 'x2', title: 'Marketing Manager', officialTitle: 'Manager', employer: 'Coupang',
        employerNote: 'Major Korean e-commerce platform listed on the NYSE', location: 'Seoul, South Korea',
        start: 'Mar 2016', end: 'Jan 2020',
        bullets: [
          'Managed a team of 4 and a c. £3m performance marketing budget across search, display and affiliates',
          'Launched a referral programme that brought in 120,000 customers at a CAC 35% below paid channels',
          'Negotiated media rates with 5 partners, saving c. £350k a year',
          'Developed 3 junior marketers, 2 of whom were promoted within two years',
        ],
      },
      {
        id: 'x3', title: 'Brand Manager', officialTitle: 'Assistant Manager', employer: 'LG Household & Health Care',
        employerNote: 'Leading Korean consumer goods company', location: 'Seoul, South Korea',
        start: 'Mar 2012', end: 'Feb 2016',
        bullets: [
          'Managed marketing for a skincare brand with c. £25m annual sales, covering campaigns and in-store activity',
          'Launched 4 products, with one reaching top three in its category within six months',
          'Coordinated agencies and retailers on seasonal promotions that grew sell-out volume by 16%',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Business Administration', institution: 'Korea University', location: 'Seoul, South Korea', start: 'Mar 2007', end: 'Feb 2012', details: 'GPA 3.9/4.5' },
    ],
    skills: ['Growth and acquisition strategy', 'Performance marketing', 'CRM and lifecycle marketing', 'Multi-touch attribution', 'Budget planning and forecasting', 'Team leadership', 'GA4 and Looker', 'Brand and campaign management', 'Media negotiation', 'A/B testing'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'CIM Professional Diploma in Marketing',
      interests: '',
      references: 'Available on request',
    },
  },
};
