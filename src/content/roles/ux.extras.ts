/**
 * Extra material for UX and product designers: the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const uxExtras: RoleExtras = {
  phraseBank: [
    { before: '와이어프레임 및 프로토타입 제작', after: 'Produced wireframes and interactive Figma prototypes for 10 features, reducing development rework by 30%' },
    { before: '사용성 테스트 진행', after: 'Ran moderated usability tests with 24 participants, uncovering 18 issues that raised task completion from 70% to 92%' },
    { before: '고객 여정 지도 작성', after: 'Mapped end-to-end customer journeys across 4 channels, identifying pain points that guided a £400k improvement programme' },
    { before: '모바일 앱 리디자인', after: 'Redesigned a mobile banking app for 1.5m users, lifting app store rating from 3.6 to 4.5' },
    { before: '개발자와 디자인 핸드오프', after: 'Introduced annotated specs and weekly design reviews with engineers, halving UI defects found after release' },
    { before: '설문 및 정량 데이터 분석', after: 'Analysed survey data from 3,000 users to prioritise 6 improvements, raising SUS score from 62 to 78' },
    { before: '브랜드 가이드라인 정리', after: 'Consolidated brand guidelines into a single design language, making 90% of screens consistent across web and mobile' },
    { before: '정보 구조 개선', after: 'Restructured site navigation using card sorting with 30 users, reducing time to find key content by 40%' },
    { before: '랜딩 페이지 디자인', after: 'Designed and tested 8 landing page variants, with the winner increasing sign-ups by 19%' },
    { before: '디자인 시스템 운영', after: 'Maintained a design system of 150 components, cutting design time for new screens by 25%' },
    { before: '이해관계자에게 디자인 발표', after: 'Presented research-backed design proposals to senior stakeholders, winning approval for 5 projects and £600k in budget' },
    { before: '접근성 가이드라인 적용', after: 'Applied WCAG 2.2 AA guidelines to 40 templates and trained 8 designers, passing an external accessibility audit' },
    { before: '대시보드 UI 설계', after: 'Designed a B2B analytics dashboard with 25 pilot clients, reducing support requests about reports by 35%' },
    { before: '사용자 인터뷰 및 페르소나 정리', after: 'Conducted 20 user interviews and built 4 evidence-based personas adopted by product and marketing teams' },
    { before: '결제 이탈률 개선', after: 'Simplified a 6-step checkout to 3 steps, reducing cart abandonment by 17%' },
    { before: '일러스트 및 아이콘 제작', after: 'Created a library of 200 custom icons and illustrations, replacing stock assets and saving £15k annually' },
    { before: '모션 및 인터랙션 디자인', after: 'Defined micro-interaction guidelines and prototyped 12 animations, improving perceived loading speed in user tests by 30%' },
    { before: '주니어 디자이너 피드백', after: 'Mentored 3 junior designers through weekly critiques, with two taking ownership of full features within a year' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a time a stakeholder disagreed with your design. How did you handle it?', ko: '디자인에 대해 이해관계자가 반대했던 경험을 말해 주세요 (피드백을 다루는 태도와 논리적으로 설득하는 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a time user research changed the direction of a project.', ko: '사용자 리서치로 프로젝트 방향이 바뀐 경험을 말해 주세요 (데이터를 존중하는 태도와 유연성을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you worked closely with engineers under a tight deadline.', ko: '촉박한 일정에 개발자와 긴밀히 협업했던 경험을 말해 주세요 (협업 방식과 현실적인 타협 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Give an example of a design you were proud of that failed in testing. What did you do?', ko: '자신 있었지만 테스트에서 실패한 디자인이 있었나요? 그때 어떻게 했나요? (자존심보다 사용자를 우선하는 자세를 봅니다)' },
    { kind: 'behavioural', q: 'Describe how you gave or received critical feedback on a design.', ko: '디자인에 대해 비판적인 피드백을 주거나 받았던 경험을 말해 주세요 (성숙한 소통 방식을 봅니다)' },
    { kind: 'technical', q: 'Walk me through your design process on a recent project, from problem to launch.', ko: '최근 프로젝트를 문제 정의부터 출시까지 설명해 주세요 (디자인 프로세스의 체계와 본인 기여도를 봅니다)' },
    { kind: 'technical', q: 'How do you decide which research method to use for a given question?', ko: '질문에 따라 어떤 리서치 방법을 쓸지 어떻게 정하나요? (리서치 방법론에 대한 이해를 봅니다)' },
    { kind: 'technical', q: 'How would you measure whether a redesign has actually improved the user experience?', ko: '리디자인이 실제로 경험을 개선했는지 어떻게 측정하시겠어요? (디자인과 지표를 연결하는 사고를 봅니다)' },
    { kind: 'technical', q: 'How do you make sure your designs are accessible to users with disabilities?', ko: '장애가 있는 사용자도 쓸 수 있도록 어떻게 디자인하나요? (접근성 지식과 실무 적용 경험을 봅니다)' },
    { kind: 'technical', q: 'How would you redesign the booking flow of a travel app that has a high drop-off rate?', ko: '이탈률이 높은 여행 앱의 예약 흐름을 어떻게 다시 설계하시겠어요? (문제를 구조화하고 해결안을 제시하는 능력을 봅니다)' },
  ],
};
