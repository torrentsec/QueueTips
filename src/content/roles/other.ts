/**
 * Role profile for general roles: the "Other" choice.
 *
 * Used when no specific role fits, and as the fallback for unknown role ids. Its advice and
 * keywords are deliberately generic. Built with defineRole() (./define.ts).
 */
import { defineRole } from './define';

/** Generic profile: the fallback when the user picks "Other". */
export const other = defineRole({
  id: 'other',
  label: { en: 'Other / general', ko: '기타 / 일반' },
  ukTitles: ['Any role'],
  sectionOrder: ['profile', 'experience', 'education', 'skills', 'extras'],
  placeholders: {
    headline: 'e.g. Operations Specialist with 5 years in logistics',
    summary: 'Two to four sentences: who you are, your strongest results, what you want next.',
    jobTitle: 'e.g. Senior Associate',
    employer: 'e.g. Samsung C&T',
    skills: 'e.g. Stakeholder management, Excel, Korean (native)',
    bullets: 'Start with a verb and add a number: Reduced X by 20% by doing Y',
  },
  titleMap: [
    { ko: '사원', uk: 'Associate / Executive', note: 'entry level, 0-3 yrs' },
    { ko: '대리', uk: 'Senior Associate / Specialist', note: '3-6 yrs' },
    { ko: '과장', uk: 'Manager', note: '6-10 yrs' },
    { ko: '차장', uk: 'Senior Manager', note: '10-15 yrs' },
    { ko: '부장', uk: 'Head of / Director', note: 'department lead' },
  ],
  profileGuidance: {
    en: 'Write 3-4 lines in the third person without "I": your field and years of experience, two concrete achievements, and the role you want in the UK.',
    ko: '"I" 없이 3~4줄로 쓰세요: 분야와 경력 연수, 구체적인 성과 두 가지, 영국에서 원하는 직무.',
  },
  exampleProfiles: [
    'Operations professional with six years in Korean manufacturing, known for cutting lead times and building reliable supplier relationships. Reduced average order lead time by 18% across 40 suppliers. Seeking an operations role in a UK business expanding into Asia.',
    'Bilingual (Korean/English) customer success specialist with four years supporting B2B software clients. Raised renewal rates from 82% to 91% and trained a team of six. Holds the right to work in the UK.',
  ],
  skillsTaxonomy: [
    { name: 'Core skills', items: ['Stakeholder management', 'Process improvement', 'Reporting', 'Negotiation'] },
    { name: 'Tools', items: ['Excel', 'PowerPoint', 'SAP', 'Jira', 'Salesforce'] },
    { name: 'Languages', items: ['Korean (native)', 'Japanese', 'Mandarin'] },
  ],
  ukKeywords: ['stakeholder management', 'cross-functional', 'continuous improvement', 'attention to detail', 'commercial awareness'],
  actionVerbs: ['Led', 'Delivered', 'Improved', 'Reduced', 'Increased', 'Launched', 'Negotiated', 'Streamlined', 'Built', 'Trained'],
  metrics: ['% improvement', '£ / ₩ saved or earned', 'time saved', 'team size', 'number of clients or users'],
  bulletPairs: [
    { before: '거래처 관리 담당', after: 'Managed 35 supplier accounts, renegotiating terms to save £120k a year' },
    { before: '월간 보고서 작성', after: 'Automated the monthly sales report in Excel, cutting preparation time from 2 days to 3 hours' },
    { before: '신입사원 교육 업무', after: 'Designed and ran onboarding for 12 new hires, reducing time to full productivity by a month' },
    { before: '고객 문의 응대', after: 'Resolved 60+ customer queries a week with a 95% satisfaction score' },
  ],
  roleChecks: [],
  guideNotes: [
    { en: 'UK employers expect a tailored CV for each application; mirror the wording of the job advert.', ko: '영국 고용주는 지원마다 맞춤형 CV를 기대합니다. 채용 공고의 표현을 반영하세요.' },
    { en: 'Many UK applications include competency questions: prepare STAR examples (Situation, Task, Action, Result).', ko: '영국 지원서에는 역량 질문이 많습니다. STAR(상황, 과제, 행동, 결과) 사례를 준비하세요.' },
    { en: 'Recruiters on LinkedIn are a major route into UK jobs; keep your profile consistent with your CV.', ko: '영국에서는 LinkedIn 리크루터를 통한 채용이 많습니다. 프로필을 CV와 일치시키세요.' },
  ],
  recommendedTemplates: ['modern', 'classic', 'compact'],
  sample: {
    profile: {
      fullName: 'Young-hee Lee', headline: 'Operations Specialist', email: 'younghee.lee@example.com', phone: '+44 7700 900123',
      location: 'London', linkedin: 'linkedin.com/in/youngheelee', rightToWork: 'Full right to work in the UK (Graduate visa)',
      summary: 'Operations specialist with five years in Korean manufacturing and logistics. Cut order lead times by 18% and saved £120k a year through supplier renegotiation. Seeking an operations role in a UK business trading with Asia.',
    },
    experience: [
      { id: 's1', title: 'Operations Specialist', employer: 'Hanil Logistics', employerNote: 'Korean freight forwarder, 800 staff', location: 'Seoul, South Korea', start: 'Mar 2021', end: 'Present',
        bullets: ['Managed 35 supplier accounts, renegotiating terms to save £120k a year', 'Reduced average order lead time by 18% by redesigning the booking process', 'Automated weekly reporting in Excel, saving 6 hours a week'] },
      { id: 's2', title: 'Operations Associate', employer: 'Daesung Industrial', employerNote: 'Mid-sized auto parts maker', location: 'Busan, South Korea', start: 'Feb 2019', end: 'Feb 2021',
        bullets: ['Coordinated shipments for 20 export customers across 8 countries', 'Trained 6 new joiners on the ERP system'] },
    ],
    education: [{ id: 'e1', qualification: 'BA (Hons) equivalent, International Trade', institution: 'Pusan National University', location: 'Busan, South Korea', start: '2015', end: '2019', details: '' }],
    skills: ['Supplier management', 'Process improvement', 'Excel (advanced)', 'SAP', 'Korean (native)', 'English (fluent)'],
    extras: { languages: 'Korean (native), English (fluent)', certifications: '', interests: 'Running, Korean cooking', references: 'Available on request' },
  },
});
