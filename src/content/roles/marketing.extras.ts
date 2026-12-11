/**
 * Extra material for marketing roles: the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const marketingExtras: RoleExtras = {
  phraseBank: [
    { before: '검색엔진 최적화(SEO) 업무', after: 'Led an SEO overhaul of 300 product pages, growing organic search traffic by 62% and revenue from organic by £280k in a year' },
    { before: '검색 광고 키워드 관리', after: 'Restructured Google Ads accounts around 1,500 keywords, cutting cost per acquisition from £34 to £22 while holding volume' },
    { before: '인플루언서 마케팅 진행', after: 'Ran an influencer programme with 25 creators, generating 4.5m impressions and 12,000 site visits on a £30k budget' },
    { before: 'SNS 채널 운영 및 커뮤니티 관리', after: 'Grew Instagram following from 18k to 65k in 10 months, with engagement rate rising from 1.8% to 4.2%' },
    { before: '시장 조사 및 소비자 분석', after: 'Commissioned a survey of 1,200 consumers and 12 focus groups, identifying a new segment that accounted for 20% of next-year sales' },
    { before: '브랜드 리뉴얼 프로젝트 참여', after: 'Coordinated a rebrand across 6 markets with agencies and 4 internal teams, delivered on time and 8% under a £400k budget' },
    { before: '오프라인 행사 및 전시회 기획', after: 'Organised a 3-day trade show stand attracting 1,100 visitors and 240 qualified leads, at 30% lower cost per lead than the prior year' },
    { before: '마케팅 성과 보고서 작성', after: 'Built a Looker Studio dashboard tracking spend and conversions across 7 channels, reducing weekly reporting time from 6 hours to 30 minutes' },
    { before: 'CRM 및 고객 리텐션 캠페인 운영', after: 'Designed a 5-step lifecycle email journey that reactivated 14% of lapsed customers and generated £210k additional revenue' },
    { before: '랜딩 페이지 개선 업무', after: 'Ran 18 A/B tests on landing pages and checkout copy, lifting conversion rate from 2.1% to 3.4%' },
    { before: '보도자료 작성 및 언론 대응', after: 'Secured coverage in 20 national and trade outlets through targeted PR outreach, reaching an estimated audience of 6m' },
    { before: '경쟁사 모니터링 및 포지셔닝', after: 'Built a competitor tracker covering 10 brands, informing a repositioning that improved brand preference scores by 9 points' },
    { before: '마케팅 예산 관리', after: 'Managed an annual marketing budget of £1.2m across 8 channels, reallocating 15% to higher-performing channels and improving blended ROI by 22%' },
    { before: '광고대행사 및 외주업체 관리', after: 'Managed 4 creative and media agencies, renegotiating retainers to save £75k a year while maintaining output' },
    { before: '제휴 및 파트너십 마케팅', after: 'Launched an affiliate programme with 40 partners, delivering £540k in tracked sales in its first six months' },
    { before: '해외 시장 현지화 마케팅', after: 'Localised campaigns for the UK and Australian markets, achieving a 35% higher click-through rate than the global creative' },
    { before: '영상 콘텐츠 기획 및 제작', after: 'Produced a 12-episode video series that generated 1.8m views and 9,000 newsletter sign-ups' },
    { before: '고객 데이터 분석 및 세분화', after: 'Segmented 250k customers using RFM analysis in SQL, enabling targeted offers that increased repeat purchase rate by 16%' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a campaign that did not perform as expected. What did you learn and what did you change?', ko: '기대만큼 성과가 나지 않았던 캠페인과 그에서 배운 점을 말해 주세요 (실패를 분석하고 개선하는 태도를 봅니다)' },
    { kind: 'behavioural', q: 'Describe a time you had to work with a difficult stakeholder, such as sales or a senior executive, to get a campaign approved.', ko: '캠페인 승인을 위해 영업팀이나 경영진 같은 까다로운 이해관계자와 일했던 경험을 말해 주세요 (설득력과 협업 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Give me an example of a time you used data to change the direction of a marketing plan.', ko: '데이터를 근거로 마케팅 계획의 방향을 바꾼 경험을 말해 주세요 (데이터 기반 의사결정 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you delivered a project under a tight deadline and a limited budget.', ko: '짧은 기한과 제한된 예산으로 프로젝트를 마친 경험을 말해 주세요 (자원 관리와 우선순위 판단을 봅니다)' },
    { kind: 'behavioural', q: 'Why do you want to work in marketing in the UK, and how would your Korean market knowledge help us?', ko: '왜 영국에서 마케팅을 하려 하며 한국 시장 지식이 어떻게 도움이 되나요 (지원 동기와 차별화된 강점을 봅니다)' },
    { kind: 'case', q: 'We are launching a new skincare brand in the UK with £200k. How would you plan the first six months?', ko: '20만 파운드로 영국에서 새 스킨케어 브랜드를 출시합니다. 첫 6개월을 어떻게 계획하겠습니까 (타깃, 채널, 예산 배분 능력을 봅니다)' },
    { kind: 'case', q: 'Sales of one of our products have dropped 20% in three months. How would you work out what is going on?', ko: '한 제품의 매출이 3개월 만에 20% 줄었습니다. 원인을 어떻게 파악하겠습니까 (문제를 구조화하는 분석력을 봅니다)' },
    { kind: 'technical', q: 'How would you measure the success of a campaign across paid, owned and earned channels? Which metrics matter most?', ko: '유료·자사·획득(earned) 채널에 걸친 캠페인 성과를 어떻게 측정하며 어떤 지표가 가장 중요한가요 (KPI 설계와 측정 이해를 봅니다)' },
    { kind: 'technical', q: 'Explain how you would run an A/B test on an email campaign and decide whether the result is reliable.', ko: '이메일 캠페인에서 A/B 테스트를 어떻게 진행하고 결과의 신뢰성을 어떻게 판단하나요 (실험 설계와 통계 감각을 봅니다)' },
    { kind: 'case', q: 'A client wants to double website traffic in a year without increasing ad spend. What would you recommend?', ko: '광고비를 늘리지 않고 1년 안에 웹사이트 트래픽을 두 배로 늘리려 합니다. 무엇을 제안하겠습니까 (창의성과 현실적인 실행 계획을 봅니다)' },
  ],
};
