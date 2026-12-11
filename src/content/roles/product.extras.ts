/**
 * Extra material for product managers: the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const productExtras: RoleExtras = {
  phraseBank: [
    { before: '서비스 로드맵 수립', after: 'Defined a 12-month product roadmap aligned to company OKRs, securing buy-in from 6 stakeholders and £2m in funding' },
    { before: '경쟁사 분석 및 시장 조사', after: 'Analysed 10 competitors and interviewed 40 customers, identifying a gap that became a feature worth £800k in annual revenue' },
    { before: '신규 기능 우선순위 결정', after: 'Introduced RICE prioritisation for a backlog of 120 items, cutting low-impact work by 35% and speeding delivery' },
    { before: '온보딩 프로세스 개선', after: 'Redesigned the onboarding flow, raising day-7 activation from 32% to 46% across 200k new users' },
    { before: '앱 리텐션 개선', after: 'Launched personalised reminders that improved 30-day retention by 11 percentage points' },
    { before: '요구사항 정의서 작성', after: 'Wrote product requirement documents for 15 releases, reducing mid-sprint scope changes by 40%' },
    { before: '구독 모델 도입', after: 'Introduced a tiered subscription model, converting 8% of free users and adding £1.4m in recurring revenue' },
    { before: '제품 출시 일정 관리', after: 'Coordinated the launch of 3 major releases across engineering, marketing and support, all delivered on schedule' },
    { before: '고객 피드백 수집 및 반영', after: 'Built a customer feedback loop covering 2,000 responses a quarter, driving 5 roadmap changes and a 12-point NPS increase' },
    { before: '데이터 기반 의사결정 문화 도입', after: 'Set up product analytics in Amplitude and weekly metric reviews, enabling 20 data-backed decisions in six months' },
    { before: '해외 시장 진출용 현지화 기획', after: 'Led localisation for 3 new markets, reaching 150k users within the first six months' },
    { before: '이해관계자 보고 및 조율', after: 'Presented quarterly product reviews to the executive team, securing approval for two additional headcount' },
    { before: '버그 및 장애 이슈 대응', after: 'Triaged and prioritised 80 customer-reported issues, lowering critical bug backlog by 60% in one quarter' },
    { before: 'API 파트너 서비스 기획', after: 'Defined a partner API product adopted by 12 companies, generating £500k in first-year revenue' },
    { before: '프로토타입 제작 및 사용성 검증', after: 'Ran usability tests on 6 prototypes with 30 participants, avoiding an estimated £150k of development on an unwanted feature' },
    { before: '제품 지표 대시보드 구축', after: 'Built a product metrics dashboard tracking 15 KPIs, used by 4 teams in weekly planning' },
    { before: '신규 입사 PM 멘토링', after: 'Mentored 2 associate product managers, both leading their own features within nine months' },
    { before: '비용 절감 기능 기획', after: 'Specified a self-service refund feature that reduced support contacts by 22%, saving £90k a year' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a time you had to say no to a senior stakeholder. How did you handle it?', ko: '고위 이해관계자의 요청을 거절해야 했던 경험을 말해 주세요 (우선순위 판단력과 설득력, 관계 관리 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a product you launched that did not perform as expected. What did you learn?', ko: '출시했지만 기대에 못 미쳤던 제품과 배운 점을 말해 주세요 (실패를 대하는 태도와 학습 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Give an example of when you influenced engineers or designers without having direct authority.', ko: '직접적인 권한 없이 개발자나 디자이너를 설득했던 경험을 말해 주세요 (리더십과 영향력을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you used customer research to change your mind about a feature.', ko: '고객 리서치 결과 때문에 기존 생각을 바꾼 경험을 말해 주세요 (열린 태도와 고객 중심 사고를 봅니다)' },
    { kind: 'behavioural', q: 'Describe how you handled a conflict between two teams who wanted different things from the product.', ko: '서로 다른 것을 원하는 두 팀 사이의 갈등을 어떻게 풀었나요? (조율 능력과 균형 감각을 봅니다)' },
    { kind: 'case', q: 'How would you improve the experience of a food delivery app for first-time users?', ko: '배달 앱의 첫 사용자 경험을 어떻게 개선하시겠어요? (사용자 문제를 정의하고 해결안을 구조화하는 능력을 봅니다)' },
    { kind: 'case', q: 'Our app has a 20% drop in weekly active users. Walk me through how you would investigate.', ko: '주간 활성 사용자가 20% 줄었습니다. 어떻게 원인을 파악하시겠어요? (지표 분석과 가설 수립 능력을 봅니다)' },
    { kind: 'case', q: 'You have capacity for only one of three features. How do you decide which to build?', ko: '세 가지 기능 중 하나만 만들 수 있다면 어떻게 선택하시겠어요? (우선순위 프레임워크와 트레이드오프 판단을 봅니다)' },
    { kind: 'case', q: 'What metrics would you use to measure the success of a new messaging feature?', ko: '새 메시징 기능의 성공을 어떤 지표로 측정하시겠어요? (핵심 지표를 정하는 감각을 봅니다)' },
    { kind: 'technical', q: 'How would you design an experiment to test a pricing change, and what risks would you watch for?', ko: '가격 변경을 검증하는 실험을 어떻게 설계하고, 어떤 위험을 살피시겠어요? (실험 설계와 비즈니스 이해도를 봅니다)' },
  ],
};
