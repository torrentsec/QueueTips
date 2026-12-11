/**
 * Extra material for technology consultants: the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const techConsultantExtras: RoleExtras = {
  phraseBank: [
    { before: '시스템 현황 분석 및 To-Be 설계', after: 'Assessed the current-state architecture of 60 systems and designed a target-state blueprint that reduced integration points by 40%' },
    { before: '데이터 마이그레이션 업무 수행', after: 'Migrated 4.5TB of legacy data to a new platform across 3 cutover rehearsals, achieving 99.98% data accuracy at go-live' },
    { before: 'API 연동 및 인터페이스 개발 관리', after: 'Delivered 22 REST API integrations between SAP and Salesforce, cutting manual re-keying by 600 hours a month' },
    { before: '사용자 인수 테스트(UAT) 조율', after: 'Coordinated UAT with 120 business users across 4 sites, resolving 95% of defects before go-live' },
    { before: '정보보안 컴플라이언스 대응', after: 'Led ISO 27001 gap analysis and remediation across 15 controls, enabling the client to achieve certification first time' },
    { before: '프로젝트 일정 및 위험 관리', after: 'Maintained a RAID log for a 14-month programme, mitigating 30 high-rated risks and holding delivery within 3% of baseline schedule' },
    { before: '애자일 도입 및 스크럼 운영', after: 'Introduced Scrum to 4 delivery teams, increasing release frequency from quarterly to every 3 weeks' },
    { before: '클라우드 비용 최적화', after: 'Rightsized and rescheduled cloud workloads across 3 AWS accounts, reducing monthly spend by 31% (£45k)' },
    { before: 'IT 인프라 및 서버 운영 개선', after: 'Automated server provisioning with Terraform and Ansible, shortening environment setup from 5 days to 4 hours' },
    { before: '사용자 교육 및 매뉴얼 작성', after: 'Trained 800 end users through 25 sessions and wrote 40 guides, reaching 90% adoption within the first month' },
    { before: '데이터 분석 및 BI 리포트 구축', after: 'Built 12 Power BI dashboards on a central data warehouse, giving finance teams same-day reporting instead of a five-day wait' },
    { before: 'RPA 도입을 통한 업무 자동화', after: 'Implemented 9 UiPath bots automating invoice processing, saving 3,200 staff hours and £95k a year' },
    { before: '장애 대응 및 운영 안정화', after: 'Stabilised a customer-facing platform after launch by resolving 70 incidents and raising availability from 97.5% to 99.9%' },
    { before: '벤더 선정 및 계약 관리', after: 'Ran a vendor selection across 8 suppliers using weighted scoring, negotiating a contract that came in 18% below the initial quote' },
    { before: '비즈니스 프로세스 표준화', after: 'Standardised 5 order-to-cash processes across 6 countries, shortening average invoice cycle from 12 days to 7' },
    { before: '고객사 IT 전략 수립 지원', after: 'Defined a three-year IT strategy for a 3,000-employee client, prioritising 18 initiatives with a combined £12m business case' },
    { before: '개발팀과 비즈니스 간 커뮤니케이션 담당', after: 'Acted as the link between 20 engineers and 15 business owners, translating requirements into user stories and reducing rework by 25%' },
    { before: '시스템 오픈 후 안정화 및 지원', after: 'Led a 6-week hypercare for 1,800 users post go-live, closing 98% of tickets within SLA and handing over to the support team on time' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a time a technology project you worked on was going off track. What did you do?', ko: '진행 중이던 기술 프로젝트가 어긋나기 시작했을 때 어떻게 대응했는지 말해 주세요 (문제 인식 속도와 주도적 해결 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a time you had to explain a complex technical issue to a non-technical stakeholder.', ko: '비전문가에게 복잡한 기술 문제를 설명했던 경험을 말해 주세요 (눈높이에 맞춘 커뮤니케이션 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Give me an example of when a client changed their requirements late in a project.', ko: '프로젝트 후반에 고객이 요구사항을 바꾼 경험을 말해 주세요 (범위 관리와 고객 대응의 균형 감각을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you disagreed with a colleague or client about the technical approach.', ko: '기술적 접근 방식을 두고 동료나 고객과 의견이 달랐던 경험을 말해 주세요 (갈등을 조율하는 협업 능력과 성숙도를 봅니다)' },
    { kind: 'behavioural', q: 'Why do you want to be a technology consultant in the UK, and how will you adapt to working with UK clients?', ko: '왜 영국에서 기술 컨설턴트로 일하려 하고 영국 고객에게 어떻게 적응하겠습니까 (지원 동기와 문화 적응력을 봅니다)' },
    { kind: 'technical', q: 'How would you approach migrating a legacy on-premise application to the cloud? What risks would you plan for?', ko: '레거시 온프레미스 애플리케이션을 클라우드로 옮기는 접근법과 위험 요소를 설명해 주세요 (아키텍처 이해와 위험 관리 능력을 봅니다)' },
    { kind: 'technical', q: 'What is the difference between agile and waterfall delivery, and when would you recommend each to a client?', ko: '애자일과 워터폴의 차이와 각각을 언제 권하겠는지 설명해 주세요 (방법론에 대한 이해와 상황별 판단력을 봅니다)' },
    { kind: 'case', q: 'A bank wants to replace its core banking platform. How would you structure the first four weeks of the engagement?', ko: '은행이 핵심 뱅킹 시스템을 교체하려 합니다. 첫 4주를 어떻게 구성하겠습니까 (대형 IT 프로젝트의 구조화와 우선순위 설정을 봅니다)' },
    { kind: 'case', q: 'A retailer is losing online customers because its website is slow and unreliable. How would you diagnose the problem and prioritise fixes?', ko: '웹사이트가 느리고 불안정해 온라인 고객이 이탈하는 소매업체를 어떻게 진단하고 개선 순서를 정하겠습니까 (원인 분석과 영향도 기반 우선순위를 봅니다)' },
    { kind: 'technical', q: 'How would you make sure a new system holds sensitive customer data securely and complies with UK GDPR?', ko: '새 시스템이 민감한 고객 데이터를 안전하게 보관하고 영국 GDPR을 준수하게 하려면 어떻게 하겠습니까 (보안과 규제에 대한 기본 이해를 봅니다)' },
  ],
};
