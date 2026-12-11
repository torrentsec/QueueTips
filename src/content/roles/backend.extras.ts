/**
 * Extra material for backend software engineers: the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const backendExtras: RoleExtras = {
  phraseBank: [
    { before: '신규 서비스 API 설계 및 개발', after: 'Designed and delivered 30 REST endpoints for a new booking service, supporting 500k users at launch' },
    { before: '대용량 트래픽 처리 개선', after: 'Scaled order processing from 200 to 1,500 requests per second by introducing Kafka queues and horizontal autoscaling' },
    { before: '장애 대응 및 서버 모니터링', after: 'Set up Prometheus and Grafana alerting, reducing mean time to recovery from 75 minutes to 20' },
    { before: '마이크로서비스 아키텍처로 전환', after: 'Decomposed a monolith into 8 microservices, enabling teams to release independently and tripling deployment frequency' },
    { before: '데이터베이스 설계 및 마이그레이션', after: 'Migrated 2TB of data from MySQL to PostgreSQL with zero downtime, cutting reporting query times by 60%' },
    { before: '인증 및 보안 기능 개발', after: 'Implemented OAuth 2.0 and role-based access control for 12 internal services, passing an external penetration test with no critical findings' },
    { before: 'CI/CD 파이프라인 구축', after: 'Built a CI/CD pipeline in Jenkins that ran 400 automated tests per commit, cutting failed releases by 55%' },
    { before: '서버 비용 절감 작업', after: 'Right-sized AWS instances and introduced spot capacity, saving £120k a year without affecting performance' },
    { before: '단위 테스트 및 통합 테스트 작성', after: 'Raised service test coverage from 40% to 85%, reducing production defects by 38%' },
    { before: '외부 결제사 연동 개발', after: 'Integrated 4 third-party payment providers behind a single abstraction layer, adding £2m in annual transaction volume' },
    { before: '배치 작업 성능 개선', after: 'Rewrote a nightly batch job with parallel processing, shortening its run time from 5 hours to 40 minutes' },
    { before: '로그 수집 시스템 구축', after: 'Built a centralised ELK logging platform for 25 services, halving the time needed to trace production issues' },
    { before: '쿠버네티스 환경 운영', after: 'Operated a Kubernetes cluster of 60 nodes with 99.9% uptime, standardising Helm deployments for 15 teams' },
    { before: '코드 리뷰 및 기술 문서 작성', after: 'Wrote architecture decision records and reviewed 300+ pull requests, shortening onboarding time for new engineers by 3 weeks' },
    { before: '캐시 도입으로 응답 속도 개선', after: 'Introduced Redis caching for product catalogue data, reducing database load by 65% and page response times by 40%' },
    { before: '레거시 시스템 리팩토링', after: 'Refactored a 10-year-old Java service, removing 25,000 lines of dead code and cutting build time by 50%' },
    { before: '메시지 큐 기반 알림 시스템 개발', after: 'Developed an event-driven notification service delivering 3m messages a day with 99.9% delivery success' },
    { before: '개발팀 신규 입사자 멘토링', after: 'Mentored 4 junior engineers through weekly pairing sessions, with two promoted to mid-level within a year' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a production incident you were involved in. What was your role and what did you change afterwards?', ko: '장애 상황을 겪었던 경험과 본인의 역할, 이후 개선한 점을 말해 주세요 (위기 대응력과 재발 방지 사고방식을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a time you had to push back on a deadline or a requirement. How did you handle it?', ko: '일정이나 요구사항에 이의를 제기했던 경험을 말해 주세요 (의견을 설득력 있게 전달하는 능력과 주관을 봅니다)' },
    { kind: 'behavioural', q: 'Give an example of when you made a technical decision you later regretted.', ko: '나중에 후회한 기술적 결정이 있었나요? (자기 성찰 능력과 실패에서 배우는 자세를 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you worked with a difficult colleague or a team in another department.', ko: '어려운 동료나 타 부서와 일했던 경험을 말해 주세요 (갈등 해결과 협업 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a project where you took ownership beyond your job description.', ko: '맡은 업무 범위를 넘어 책임지고 이끈 프로젝트를 말해 주세요 (주도성과 오너십을 봅니다)' },
    { kind: 'technical', q: 'Design a URL shortener that handles 100 million new links a month. What are the main components and bottlenecks?', ko: '한 달에 1억 개의 링크를 처리하는 URL 단축 서비스를 설계해 보세요 (시스템 설계 역량과 병목을 짚는 능력을 봅니다)' },
    { kind: 'technical', q: 'How would you design an API so that retries from clients do not create duplicate payments?', ko: '클라이언트가 재시도해도 결제가 중복되지 않게 API를 어떻게 설계하시겠어요? (멱등성 같은 분산 시스템 기본기를 봅니다)' },
    { kind: 'technical', q: 'A query that was fast last month is now slow. How do you investigate?', ko: '지난달엔 빨랐던 쿼리가 갑자기 느려졌습니다. 어떻게 원인을 찾으시겠어요? (DB 지식과 체계적인 디버깅 방식을 봅니다)' },
    { kind: 'technical', q: 'Explain the trade-offs between a relational database and a NoSQL store for a given use case.', ko: '관계형 DB와 NoSQL의 장단점을 구체적인 사례로 비교해 주세요 (기술 선택의 근거를 설명하는 능력을 봅니다)' },
    { kind: 'technical', q: 'How would you roll out a breaking change to an API that many other teams depend on?', ko: '여러 팀이 쓰는 API에 호환되지 않는 변경을 어떻게 배포하시겠어요? (버전 관리와 이해관계자 소통 능력을 봅니다)' },
  ],
};
