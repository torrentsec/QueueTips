/**
 * Extra material for project, programme and operations managers: the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const projectOpsExtras: RoleExtras = {
  phraseBank: [
    { before: '프로젝트 예산 수립 및 원가 관리', after: 'Controlled a £5.6m project budget through monthly cost reviews, finishing 3% under and releasing £170k back to the business' },
    { before: '프로젝트 범위 및 변경 관리', after: 'Introduced a formal change-control process that reviewed 48 change requests, preventing £420k of unplanned scope growth' },
    { before: '리스크 식별 및 대응 계획 수립', after: 'Ran fortnightly risk workshops and tracked 65 risks, closing 80% before they affected the critical path' },
    { before: '이해관계자 의사소통 및 보고', after: 'Presented progress to a steering committee of 7 directors every month, keeping the programme green for 11 of 12 reporting periods' },
    { before: '생산 공정 개선 및 불량률 감소', after: 'Led a Lean Six Sigma project on a packing line, reducing defect rate from 4.5% to 1.8% and saving £240k a year' },
    { before: '재고 관리 및 수요 예측', after: 'Improved demand forecasting for 900 SKUs, reducing stock-outs by 40% and excess inventory by £650k' },
    { before: '물류 및 운송 비용 절감', after: 'Renegotiated freight contracts with 6 carriers and consolidated shipments, lowering transport costs by 14% (£310k) a year' },
    { before: '표준 작업 절차(SOP) 문서화', after: 'Wrote and rolled out 35 standard operating procedures across 3 sites, cutting new-starter training time from 6 weeks to 4' },
    { before: '품질 관리 및 ISO 인증 대응', after: 'Coordinated ISO 9001 recertification across 4 departments, passing the audit with zero major non-conformities' },
    { before: '프로젝트 팀 구성 및 인력 배치', after: 'Resourced a 22-person cross-functional team across 3 locations, keeping utilisation at 85% and attrition at zero throughout the project' },
    { before: '시스템 도입 프로젝트 관리', after: 'Managed the rollout of a new warehouse management system to 2 sites and 150 users, going live on the planned date with no loss of shipments' },
    { before: '운영 KPI 모니터링 및 개선', after: 'Built a daily KPI board covering 12 operational metrics, helping teams raise overall equipment effectiveness from 68% to 79%' },
    { before: '안전 및 보건 관리 업무', after: 'Introduced weekly site safety walks and near-miss reporting, reducing recordable incidents by 45% across two years' },
    { before: '건설 현장 일정 및 협력사 조율', after: 'Coordinated 14 subcontractors on a £8m fit-out, recovering a 5-week delay and handing over within the contractual date' },
    { before: '고객사 납기 대응 및 클레임 처리', after: 'Resolved 90% of customer escalations within 48 hours by setting up a cross-team response process, lifting satisfaction from 78% to 91%' },
    { before: '프로젝트 종료 및 교훈 정리', after: 'Ran lessons-learned reviews for 10 completed projects and embedded 20 improvements into the standard project template' },
    { before: '다국가 프로젝트 일정 조율', after: 'Aligned delivery plans across teams in Korea, the UK and Germany, reducing handover delays by 30% through shared weekly planning' },
    { before: '외주 및 계약 업체 성과 관리', after: 'Set up SLAs and monthly scorecards for 12 outsourced providers, improving service levels from 88% to 97% without raising fees' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a time a project you were running fell behind schedule. What did you do?', ko: '진행 중인 프로젝트 일정이 지연됐을 때 어떻게 대응했는지 말해 주세요 (문제 해결력과 위기 관리 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a time you had to manage a conflict between two stakeholders with competing priorities.', ko: '우선순위가 충돌하는 두 이해관계자를 조율한 경험을 말해 주세요 (협상력과 갈등 해결 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Give me an example of when a project went over budget. How did you handle it?', ko: '프로젝트 예산이 초과됐던 경험과 대처 방법을 말해 주세요 (책임감과 비용 통제 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you led a team without formal authority over them.', ko: '공식적인 지휘 권한 없이 팀을 이끈 경험을 말해 주세요 (영향력과 리더십을 봅니다)' },
    { kind: 'behavioural', q: 'Why project management or operations in the UK, and how have you adapted to working with different cultures?', ko: '왜 영국에서 프로젝트·운영 일을 하려 하며 다른 문화권과 일하는 데 어떻게 적응했나요 (동기와 문화적 유연성을 봅니다)' },
    { kind: 'case', q: 'You are given a six-month project with a fixed deadline and a team of five. Walk me through how you would plan it in the first two weeks.', ko: '기한이 고정된 6개월 프로젝트와 5명의 팀이 주어졌습니다. 첫 2주 동안 어떻게 계획하겠습니까 (계획 수립과 우선순위 설정 능력을 봅니다)' },
    { kind: 'case', q: 'A distribution centre is missing 15% of its same-day delivery targets. How would you find the cause and fix it?', ko: '물류센터의 당일 배송 목표를 15% 못 맞추고 있습니다. 원인을 어떻게 찾고 개선하겠습니까 (프로세스 분석과 개선안 도출 능력을 봅니다)' },
    { kind: 'technical', q: 'How do you decide which risks to act on, and what goes into a RAID log?', ko: '어떤 위험에 먼저 대응할지 어떻게 정하며 RAID 로그에는 무엇을 담나요 (리스크 관리 방법론 이해를 봅니다)' },
    { kind: 'technical', q: 'What is the critical path, and how would you use it to bring a delayed project back on track?', ko: '크리티컬 패스란 무엇이며 지연된 프로젝트를 정상화하는 데 어떻게 활용하나요 (일정 관리 기법의 이해를 봅니다)' },
    { kind: 'case', q: 'Halfway through a project, the sponsor asks for a major new feature with no extra time or money. What do you do?', ko: '프로젝트 중반에 스폰서가 시간과 예산 추가 없이 큰 기능을 요구합니다. 어떻게 하겠습니까 (범위 관리와 이해관계자 설득 능력을 봅니다)' },
  ],
};
