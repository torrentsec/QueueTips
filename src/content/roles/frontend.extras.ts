/**
 * Extra material for frontend engineers: the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const frontendExtras: RoleExtras = {
  phraseBank: [
    { before: '반응형 웹 페이지 퍼블리싱 담당', after: 'Rebuilt 25 page templates as responsive, mobile-first layouts, lifting mobile session duration by 22%' },
    { before: '웹 접근성 준수 작업', after: 'Fixed 80+ WCAG 2.2 AA issues across the checkout flow, raising the Lighthouse accessibility score from 72 to 98' },
    { before: '번들 크기 최적화', after: 'Reduced JavaScript bundle size by 41% through tree-shaking and lazy loading, cutting Time to Interactive by 1.6s' },
    { before: '레거시 jQuery 코드를 React로 전환', after: 'Migrated a 60,000-line jQuery codebase to React and TypeScript over 9 months, halving the bug rate' },
    { before: '상태 관리 구조 개선', after: 'Redesigned application state management with Redux Toolkit, removing 30% of redundant API calls' },
    { before: '디자이너와 협업하여 UI 구현', after: 'Partnered with 3 designers to ship 12 features from Figma, reducing design-to-code review rounds from 4 to 2' },
    { before: '크로스 브라우저 호환성 테스트', after: 'Introduced automated cross-browser testing with Playwright, catching 50+ layout defects before release' },
    { before: '결제 화면 개발', after: 'Developed the payment checkout used by 800k monthly users, lifting completion rate by 8%' },
    { before: '프론트엔드 코딩 컨벤션 정립', after: 'Established ESLint and code-style standards for a team of 14, cutting review turnaround from 3 days to 1' },
    { before: '서버 사이드 렌더링 도입', after: 'Introduced server-side rendering with Next.js, improving organic search traffic by 35% in six months' },
    { before: '모니터링 및 장애 대응', after: 'Added Sentry error tracking and alerting, reducing front-end incident resolution time from 6 hours to 90 minutes' },
    { before: '사내 관리자 페이지 개발', after: 'Built an internal admin dashboard used by 120 operations staff, replacing spreadsheets and saving 15 hours a week' },
    { before: '디자인 시스템 문서화', after: 'Documented a design system in Storybook covering 55 components, shortening onboarding for new developers by two weeks' },
    { before: '이미지 및 폰트 로딩 개선', after: 'Optimised image delivery with WebP and responsive sizes, reducing page weight by 58% on key landing pages' },
    { before: '다국어 지원 기능 개발', after: 'Implemented internationalisation for 6 languages, supporting launch in 4 new markets and 20% more sign-ups' },
    { before: '프론트엔드 빌드 환경 개선', after: 'Migrated the build pipeline from Webpack to Vite, cutting local build time from 90 seconds to 8' },
    { before: 'E2E 테스트 자동화', after: 'Wrote 120 end-to-end tests in Cypress covering critical user journeys, reducing manual regression testing by 12 hours per release' },
    { before: '성능 모니터링 지표 관리', after: 'Set up Core Web Vitals monitoring and dashboards, bringing 90% of pages into the "good" range for LCP and CLS' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a time you disagreed with a designer or product manager about how something should work. What happened?', ko: '디자이너나 PM과 구현 방식에 대해 의견이 달랐던 경험을 말해 주세요 (협업 능력과 의견을 조율하는 방식을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a time you shipped a bug to production. How did you handle it?', ko: '프로덕션에 버그를 내보냈던 경험과 대처 방법을 말해 주세요 (책임감과 문제 대응력, 재발 방지 노력을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you had to learn a new technology quickly to deliver a project.', ko: '새로운 기술을 빠르게 익혀 프로젝트를 완수한 경험을 말해 주세요 (학습 속도와 적응력을 봅니다)' },
    { kind: 'behavioural', q: 'Give an example of when you improved a codebase or process without being asked.', ko: '요청받지 않았는데도 코드나 업무 방식을 개선한 경험을 말해 주세요 (주도성과 오너십을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you gave difficult feedback in a code review.', ko: '코드 리뷰에서 어려운 피드백을 전달한 경험을 말해 주세요 (소통 방식과 동료를 존중하는 태도를 봅니다)' },
    { kind: 'technical', q: 'Walk me through what happens in the browser from typing a URL to seeing a rendered page.', ko: 'URL을 입력하고 화면이 그려지기까지의 과정을 설명해 주세요 (브라우저 동작 원리에 대한 기초 이해도를 봅니다)' },
    { kind: 'technical', q: 'How would you diagnose and fix a page that has a poor Largest Contentful Paint?', ko: 'LCP가 나쁜 페이지를 어떻게 진단하고 개선하시겠어요? (성능 분석 방법론과 실무 경험을 봅니다)' },
    { kind: 'technical', q: 'Explain how you would make a complex form accessible to keyboard and screen reader users.', ko: '복잡한 폼을 키보드와 스크린 리더 사용자도 쓸 수 있게 하려면 어떻게 하시겠어요? (접근성 지식과 실천 의지를 봅니다)' },
    { kind: 'technical', q: 'How do you decide between local component state, context and a global store in a React application?', ko: '리액트에서 로컬 상태, 컨텍스트, 전역 스토어 중 무엇을 쓸지 어떻게 결정하나요? (설계 판단력과 트레이드오프 이해를 봅니다)' },
    { kind: 'technical', q: 'What is your approach to testing a front-end application, and what do you choose not to test?', ko: '프론트엔드 테스트 전략은 무엇이고, 어떤 것은 테스트하지 않나요? (테스트 철학과 비용 대비 효과에 대한 감각을 봅니다)' },
  ],
};
