/**
 * Role profile for marketing roles.
 *
 * Says which job titles the role maps to, which CV sections come first, the keywords
 * employers scan for, the skills to suggest and the AI prompts specific to this role.
 * Built with defineRole() (./define.ts), which fills in shared defaults and localises
 * the spelling for each country.
 */
import { defineRole } from './define';
import type { CV, CheckRule } from '../../types';

const allBullets = (cv: CV): string[] => cv.experience.flatMap((e) => e.bullets);

const roleChecks: CheckRule[] = [
  {
    id: 'marketing-channel-metrics', weight: 10,
    title: { en: 'Channel results are quantified', ko: '채널별 성과가 수치로 제시되는지' },
    run: (cv) => {
      const re = /(\d+(\.\d+)?\s?%|£\s?\d|\bROAS\b|\bCTR\b|\bCPA\b|\bCPC\b|\bCAC\b|\bMQLs?\b|\bleads?\b|\bopen rate|\bfollowers\b|\bimpressions\b)/i;
      const b = allBullets(cv).filter((x) => x.trim());
      const n = b.filter((x) => re.test(x)).length;
      return {
        pass: b.length > 0 && n / b.length >= 0.6,
        fix: {
          en: 'State results per channel: ROAS, CPA, CTR, open rate, leads, pipeline or revenue influenced, with the budget managed.',
          ko: '채널별 결과를 쓰세요: ROAS, CPA, CTR, 오픈율, 리드 수, 파이프라인·매출 기여, 운영한 예산 규모.',
        },
        detail: `${n}/${b.length} bullets contain a marketing metric`,
      };
    },
  },
  {
    id: 'marketing-budget-scale', weight: 7,
    title: { en: 'Budget or audience size stated', ko: '예산 또는 오디언스 규모 명시' },
    run: (cv) => {
      const re = /(£\s?\d|₩\s?\d|\d+\s?(k|m)\b|budget|audience|subscribers|followers)/i;
      const hit = allBullets(cv).some((x) => re.test(x)) || cv.profile.summary.search(re) >= 0;
      return {
        pass: hit,
        fix: {
          en: 'Give the scale: monthly ad budget, email list size or audience reached, so employers can gauge your level.',
          ko: '월 광고 예산, 이메일 리스트 규모, 도달 오디언스 등 규모를 적어 경력 수준을 가늠할 수 있게 하세요.',
        },
      };
    },
  },
  {
    id: 'marketing-tools-skills', weight: 5,
    title: { en: 'Marketing tools listed in skills', ko: '스킬에 마케팅 툴 기재' },
    run: (cv) => {
      const re = /(google analytics|ga4|google ads|meta ads|hubspot|mailchimp|salesforce|semrush|ahrefs|looker|tag manager|klaviyo|braze|linkedin ads|seo|crm)/i;
      return {
        pass: cv.skills.some((s) => re.test(s)),
        fix: {
          en: 'List the platforms you use (GA4, Google Ads, Meta Ads, HubSpot, Mailchimp, SEMrush) so ATS keyword filters pick them up.',
          ko: '사용하는 플랫폼(GA4, Google Ads, Meta Ads, HubSpot, Mailchimp, SEMrush)을 스킬에 넣어 ATS 키워드 필터에 걸리게 하세요.',
        },
      };
    },
  },
];

export const marketing = defineRole({
  id: 'marketing',
  label: { en: 'Marketing', ko: '마케팅' },
  ukTitles: ['Marketing Executive', 'Marketing Manager', 'Digital Marketing Manager', 'Content Marketing Manager', 'Performance Marketing Manager', 'Brand Manager', 'Growth Marketing Manager', 'CRM Manager'],
  sectionOrder: ['profile', 'experience', 'skills', 'education', 'extras'],
  placeholders: {
    headline: 'e.g. Digital Marketing Manager with 5 years in beauty and e-commerce',
    summary: 'Two to four sentences: marketing specialism, budget or audience scale, one channel result with numbers, and the role you want in the UK.',
    jobTitle: 'e.g. Digital Marketing Manager',
    employer: 'e.g. Amorepacific',
    skills: 'e.g. Google Ads, Meta Ads, GA4, HubSpot, SEO, Email marketing',
    bullets: 'Grew X channel from A to B, at a CPA of £N on a £M monthly budget',
  },
  titleMap: [
    { ko: '사원', uk: 'Marketing Assistant / Executive', note: 'entry level, 0-2 yrs' },
    { ko: '주임', uk: 'Marketing Executive', note: '2-3 yrs' },
    { ko: '대리', uk: 'Senior Marketing Executive / Specialist', note: '3-5 yrs' },
    { ko: '과장', uk: 'Marketing Manager', note: '5-8 yrs' },
    { ko: '차장', uk: 'Senior Marketing Manager', note: '8-12 yrs' },
    { ko: '팀장', uk: 'Head of Marketing (small team)', note: 'leads team and budget' },
    { ko: '부장', uk: 'Head of Marketing / Marketing Director', note: 'department lead' },
    { ko: '임원', uk: 'CMO / VP Marketing', note: 'executive' },
  ],
  profileGuidance: {
    en: 'Write 3-4 lines in the third person: your specialism (performance, content, brand, CRM), years, budget or audience scale, one channel result with numbers, and the UK role or sector you target. UK employers prefer measured results over creative adjectives.',
    ko: '"I" 없이 3~4줄로 쓰세요: 전문 분야(퍼포먼스, 콘텐츠, 브랜드, CRM)와 경력 연수, 예산·오디언스 규모, 숫자가 있는 채널 성과 한 가지, 목표 직무나 업계. 영국에서는 창의적 수식어보다 측정된 결과를 선호합니다.',
  },
  exampleProfiles: [
    'Digital Marketing Manager with five years in Korean beauty e-commerce, managing a £90k monthly paid media budget across Google, Meta and Naver. Improved ROAS from 2.8 to 4.1 while cutting CPA by 22%. Seeking a performance marketing role at a UK beauty or DTC brand expanding into Asia.',
    'Content and CRM marketer with four years in B2B software, running lifecycle email programmes to a list of 180,000 contacts. Raised email-sourced pipeline by 35% (£520k) through segmentation and A/B testing in HubSpot. Looking for a Marketing Manager role in a UK SaaS company.',
  ],
  skillsTaxonomy: [
    { name: 'Channels', items: ['Paid search', 'Paid social', 'SEO', 'Email and CRM', 'Content marketing', 'Influencer marketing', 'Affiliate', 'Events'] },
    { name: 'Analytics and optimisation', items: ['GA4', 'Google Tag Manager', 'Looker Studio', 'A/B testing', 'Attribution', 'Funnel analysis', 'Excel'] },
    { name: 'Platforms', items: ['Google Ads', 'Meta Ads', 'LinkedIn Ads', 'HubSpot', 'Mailchimp', 'Klaviyo', 'SEMrush', 'Ahrefs', 'Salesforce'] },
    { name: 'Strategy and brand', items: ['Campaign planning', 'Brand positioning', 'Go-to-market', 'Market research', 'Budget management', 'Copywriting', 'Localisation (Korea / UK)'] },
  ],
  ukKeywords: ['campaign management', 'multi-channel', 'ROI', 'ROAS', 'lead generation', 'brand awareness', 'customer acquisition', 'customer retention', 'content strategy', 'SEO', 'PPC', 'marketing automation', 'CRM', 'go-to-market', 'data-driven', 'stakeholder management', 'budget management', 'A/B testing'],
  actionVerbs: ['Launched', 'Grew', 'Managed', 'Optimised', 'Increased', 'Reduced', 'Developed', 'Planned', 'Executed', 'Segmented', 'Tested', 'Negotiated', 'Localised', 'Generated', 'Built', 'Led'],
  metrics: ['ROAS', 'CPA / CAC (£)', 'CTR and conversion rate %', 'leads or MQLs generated', 'email open and click rate %', 'organic traffic growth %', 'revenue or pipeline influenced (£)', 'budget managed (£)', 'followers or audience growth', 'cost saved'],
  bulletPairs: [
    { before: '온라인 광고 운영 담당', after: 'Managed £90k monthly paid media across Google, Meta and Naver, raising ROAS from 2.8 to 4.1' },
    { before: '이메일 뉴스레터 발송', after: 'Segmented a 180k contact list and A/B tested subject lines, lifting open rate from 18% to 27%' },
    { before: '블로그 및 SNS 콘텐츠 제작', after: 'Built a content programme of 40 articles, growing organic traffic by 85% in 12 months' },
    { before: '신제품 런칭 캠페인 진행', after: 'Led the launch campaign for a skincare range, generating £1.2m sales in the first quarter on a £150k budget' },
  ],
  roleChecks,
  guideNotes: [
    { en: 'UK marketing interviews often include a case or presentation: a campaign plan for a given brand and budget. Practise structuring audience, channels, budget split and measurement.', ko: '영국 마케팅 면접에는 주어진 브랜드와 예산으로 캠페인 계획을 발표하는 케이스가 자주 나옵니다. 타깃, 채널, 예산 배분, 측정 방법 순으로 구조화해 연습하세요.' },
    { en: 'Platform knowledge differs: Naver and Kakao experience is not widely known in the UK. Translate it ("Korea\'s largest search engine") and highlight transferable skills in Google, Meta and analytics.', ko: '네이버, 카카오 광고 경험은 영국에서 잘 알려져 있지 않습니다. "Korea\'s largest search engine"처럼 풀어 쓰고, Google·Meta·애널리틱스에 적용 가능한 역량을 강조하세요.' },
    { en: 'CIM or Google/Meta certifications help early-career applicants; list them in certifications with the year.', ko: '주니어 지원자에게는 CIM, Google·Meta 인증이 도움이 됩니다. 취득 연도와 함께 자격란에 적으세요.' },
    { en: 'Mention language and market knowledge: Korean and Asian market expertise is valued by UK brands expanding into Asia, particularly in beauty, gaming and tech.', ko: '한국어 능력과 아시아 시장 이해는 아시아 진출을 노리는 영국 브랜드(뷰티, 게임, 테크)에서 강점입니다. 분명히 드러내세요.' },
  ],
  recommendedTemplates: ['modern', 'sidebar', 'editorial'],
  sample: {
    profile: {
      fullName: 'Young-hee Lee', headline: 'Digital Marketing Manager, Beauty and E-commerce', email: 'younghee.lee@example.com', phone: '+44 7700 900453',
      location: 'London', linkedin: 'linkedin.com/in/youngheelee', rightToWork: 'Graduate visa, valid until 2028',
      summary: 'Digital Marketing Manager with five years in Korean beauty e-commerce, managing a £90k monthly paid media budget across Google, Meta and Naver. Raised ROAS from 2.8 to 4.1 and cut CPA by 22%. Seeking a performance marketing role at a UK beauty or DTC brand expanding into Asia.',
    },
    experience: [
      { id: 'm1', title: 'Digital Marketing Manager', employer: 'Glowlab Cosmetics', employerNote: 'Korean skincare brand, 250 staff, exports to 12 countries', location: 'Seoul, South Korea', start: 'Feb 2021', end: 'Present',
        bullets: ['Managed £90k monthly paid media across Google, Meta and Naver, raising ROAS from 2.8 to 4.1', 'Reduced CPA by 22% through audience segmentation and creative testing', 'Led the launch campaign for a skincare range, generating £1.2m sales in the first quarter on a £150k budget', 'Managed a team of 3 and 4 agency partners'] },
      { id: 'm2', title: 'Marketing Executive', employer: 'Dailybox Commerce', employerNote: 'Online subscription retailer', location: 'Seoul, South Korea', start: 'Jan 2019', end: 'Jan 2021',
        bullets: ['Segmented a 180k contact list and A/B tested subject lines, lifting open rate from 18% to 27%', 'Built a content programme of 40 articles, growing organic traffic by 85% in 12 months', 'Set up GA4 and Looker Studio dashboards, replacing 5 manual weekly reports'] },
    ],
    education: [{ id: 'e1', qualification: 'BA equivalent, Media and Communication', institution: 'Ewha Womans University', location: 'Seoul, South Korea', start: '2014', end: '2018', details: '' }],
    skills: ['Paid search', 'Paid social', 'SEO', 'Email and CRM', 'Google Ads', 'Meta Ads', 'GA4', 'HubSpot', 'SEMrush', 'A/B testing', 'Budget management', 'Korean (native)'],
    extras: { languages: 'Korean (native), English (fluent)', certifications: 'Google Ads Search Certification (2024); HubSpot Inbound Marketing (2023)', interests: 'Photography, skincare formulation', references: 'Available on request' },
  },
}, [
  {
    id: 'marketing-campaign-bullets', section: 'experience',
    title: { en: 'Turn a campaign into results-led bullets', ko: '캠페인 경험을 성과 중심 불릿으로' },
    explain: {
      en: 'Rewrites a campaign description as bullets with channel, budget and result.',
      ko: '캠페인 설명을 채널, 예산, 결과가 들어간 영국식 불릿으로 바꿔 줍니다. 예산과 ROAS 같은 숫자를 아는 대로 적으세요.',
    },
    input: { en: 'Describe the campaign: channels, budget, audience, results (Korean is fine)', ko: '캠페인 설명: 채널, 예산, 타깃, 결과 (한국어 가능)' },
    build: (cv, input) => [
      'Rewrite the campaign below as 3 CV bullets for a UK marketing application. UK English, no first person, each bullet starts with a past-tense action verb.',
      'Include channel, scale (budget or audience) and a measurable result. Use only facts given; mark missing numbers as [NUMBER]; never invent figures. Explain Korean platforms briefly (e.g. Naver, "Korea\'s largest search engine").',
      `Role: ${cv.experience[0]?.title || '[JOB TITLE]'} at ${cv.experience[0]?.employer || '[EMPLOYER]'}.`,
      `Campaign:\n${input || '[DESCRIBE THE CAMPAIGN]'}`,
    ].join('\n'),
  },
  {
    id: 'marketing-case-plan', section: 'general',
    title: { en: 'Outline a campaign plan for a case interview', ko: '면접용 캠페인 플랜 개요 작성' },
    explain: {
      en: 'Drafts a one-page campaign plan outline for a UK marketing case interview.',
      ko: '영국 마케팅 케이스 면접에서 쓸 캠페인 플랜(타깃, 채널, 예산, 지표) 개요를 영어로 만들어 줍니다. 가상 브랜드와 예산을 입력하세요.',
    },
    input: { en: 'Brand, goal and budget for the case', ko: '케이스의 브랜드, 목표, 예산' },
    build: (cv, input) => [
      'Draft a one-page campaign plan outline for a UK marketing case interview, in UK English with headings: Objective, Audience, Proposition, Channels and budget split, Timeline, Measurement (KPIs).',
      'Where possible draw on my real experience below as supporting evidence; do not invent facts or results.',
      `Case brief: ${input || '[BRAND, GOAL, BUDGET]'}`,
      `My background: ${cv.profile.headline || '[HEADLINE]'}\n${cv.experience.map((e) => `${e.title}, ${e.employer}: ${e.bullets.slice(0, 2).join('; ')}`).join('\n') || '[EXPERIENCE]'}`,
    ].join('\n'),
  },
]);
