/**
 * Example CVs for UX and product designers: the mid-level and senior versions.
 *
 * Each CV is fictional but realistic: a Korean candidate writing for an English-speaking
 * employer, with numbers in nearly every bullet and no Korean-only conventions (photo, age, family).
 * The graduate and junior versions live in graduate.ts and junior.ts and are merged in
 * index.ts. test/exemplars.check.ts lints every bullet here, so keep it at zero flags.
 */
import type { RoleExemplars } from '../../types';

export const uxExemplars: RoleExemplars = {
  mid: {
    profile: {
      fullName: 'Young-hee (Mia) Lee',
      headline: 'Product Designer',
      email: 'younghee.lee@example.com',
      phone: '+44 7700 900 126',
      location: 'London, UK',
      linkedin: 'linkedin.com/in/youngheelee-design',
      portfolio: 'youngheelee.design',
      rightToWork: 'Full right to work in the UK (no sponsorship required)',
      summary: 'Product Designer with nearly nine years in Korean mobile apps, covering research, interaction design and handoff for services with up to 2.5m users. Redesigned a booking flow that raised task success from 71% to 90% and built a 60-component design system. Comfortable running usability tests and working in agile squads. Seeking a Product Designer role in a UK consumer or health product team.',
    },
    experience: [
      {
        id: 'x1', title: 'Product Designer', officialTitle: 'Assistant Manager, UX Design', employer: 'Kakao Healthcare',
        employerNote: 'Digital health subsidiary of Kakao, with an app used by 2.5m people', location: 'Seongnam, South Korea',
        start: 'Apr 2022', end: 'Present', current: true,
        scope: 'Sole designer in a squad of 7; owns booking and records journeys',
        bullets: [
          'Redesigned the appointment booking flow after 12 usability sessions, raising task success from 71% to 90%',
          'Reduced booking drop-off by 28% through simplified form steps validated in three rounds of A/B testing',
          'Built a design system of 60 components in Figma, cutting handoff time by c. 30%',
          'Run monthly research with 8 to 10 participants and share findings with product and engineering',
          'Fixed 45 accessibility issues against WCAG 2.1 AA, improving the screen reader score from 62 to 94',
        ],
      },
      {
        id: 'x2', title: 'UX Designer', officialTitle: 'Assistant Manager', employer: 'Naver Webtoon',
        employerNote: 'Global digital comics platform with over 20m monthly users', location: 'Seongnam, South Korea',
        start: 'Mar 2020', end: 'Mar 2022',
        scope: 'Reader app team of 5 designers',
        bullets: [
          'Designed a new reading-progress feature that increased weekly return visits by 11%',
          'Conducted 30 user interviews to map the discovery journey, informing a redesigned home screen',
          'Prototyped 6 concepts in Figma and tested them with 40 participants before engineering build',
          'Partnered with 4 engineers to ship a dark mode across 120 screens in 8 weeks',
        ],
      },
      {
        id: 'x3', title: 'Junior UI Designer', officialTitle: 'Associate', employer: 'Studio Hanbit',
        employerNote: 'Digital agency of 40 people serving retail and public sector clients', location: 'Seoul, South Korea',
        start: 'Mar 2018', end: 'Feb 2020',
        bullets: [
          'Designed interfaces for 8 client websites and apps, from wireframes to final visuals',
          'Produced responsive layouts and specifications that reduced developer queries by around a third',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'BA Visual Design', institution: 'Hongik University', location: 'Seoul, South Korea', start: 'Mar 2014', end: 'Feb 2018', details: 'GPA 4.2/4.5' },
    ],
    skills: ['Figma', 'Interaction design', 'Usability testing', 'User interviews', 'Wireframing and prototyping', 'Design systems', 'WCAG 2.1 AA accessibility', 'Information architecture', 'Journey mapping', 'Maze and UserTesting', 'Design handoff'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'Nielsen Norman Group UX Certification',
      interests: 'Co-organiser, Seoul Design Systems meetup (250 members)',
      references: 'Available on request',
    },
  },
  senior: {
    profile: {
      fullName: 'Cheol-soo Kim',
      headline: 'Lead Product Designer',
      email: 'cheolsoo.kim@example.com',
      phone: '+44 7700 900 472',
      location: 'Edinburgh, UK',
      linkedin: 'linkedin.com/in/cheolsookim-design',
      portfolio: 'cheolsookim.design',
      rightToWork: 'Settled status',
      summary: 'Lead Product Designer with nearly sixteen years in Korean fintech and e-commerce, most recently leading a team of 6 designers across a banking app used by 5m customers. Established a research practice and a shared design system that cut delivery time by a third. Looking for a Lead or Principal Designer role in a UK financial services or consumer product organisation.',
    },
    experience: [
      {
        id: 'x1', title: 'Lead Product Designer', officialTitle: 'Deputy General Manager, Design', employer: 'KakaoBank',
        employerNote: 'Digital-only bank with over 20m customers', location: 'Seongnam, South Korea',
        start: 'May 2019', end: 'Present', current: true,
        scope: 'Payments and lending products used by 5m customers',
        bullets: [
          'Lead a team of 6 designers and 1 researcher, setting quarterly priorities with product and engineering directors',
          'Established a research programme of 40+ studies a year, now feeding into quarterly roadmap planning',
          'Redesigned the loan application journey, lifting completion from 52% to 74% and adding c. £2.1m in annual lending revenue',
          'Scaled a shared design system to 150 components across 5 squads, cutting design-to-build time by 33%',
          'Hired and coached designers, with 3 promoted in the last two years',
        ],
      },
      {
        id: 'x2', title: 'Senior Product Designer', officialTitle: 'Manager', employer: 'Coupang',
        employerNote: 'Major Korean e-commerce platform listed on the NYSE', location: 'Seoul, South Korea',
        start: 'Mar 2015', end: 'Apr 2019',
        scope: 'Lead designer for the seller tools squad of 10',
        bullets: [
          'Led design for seller tools used by c. 60,000 merchants, reducing support tickets by 26%',
          'Introduced usability testing before every major release, lowering post-launch defects by 18%',
          'Redesigned the product listing flow, cutting average listing time from 14 to 6 minutes',
          'Mentored 4 junior designers across two teams',
        ],
      },
      {
        id: 'x3', title: 'UX Designer', officialTitle: 'Assistant Manager', employer: 'Samsung SDS',
        employerNote: 'IT services arm of Samsung Group', location: 'Seoul, South Korea',
        start: 'Mar 2011', end: 'Feb 2015',
        bullets: [
          'Designed enterprise web applications for 6 internal clients, used by up to 30,000 staff',
          'Ran heuristic evaluations that identified 80+ usability issues, 90% resolved within one release',
          'Created interaction guidelines adopted across 3 product teams',
        ],
      },
    ],
    education: [
      { id: 'e1', qualification: 'MA Human-Computer Interaction', institution: 'KAIST', location: 'Daejeon, South Korea', start: 'Mar 2009', end: 'Feb 2011', details: '' },
      { id: 'e2', qualification: 'BA Industrial Design', institution: 'Seoul National University', location: 'Seoul, South Korea', start: 'Mar 2005', end: 'Feb 2009', details: 'GPA 3.9/4.3' },
    ],
    skills: ['Design leadership and coaching', 'Design systems', 'Figma', 'Usability testing', 'Research planning and synthesis', 'Interaction design', 'WCAG 2.1 AA accessibility', 'Service design', 'Stakeholder management', 'Prototyping', 'Design critique facilitation'],
    extras: {
      languages: 'Korean (native)',
      certifications: 'Nielsen Norman Group UX Master Certification',
      interests: '',
      references: 'Available on request',
    },
  },
};
