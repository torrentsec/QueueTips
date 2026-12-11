/**
 * Extra material for general roles (the "Other" choice): the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const otherExtras: RoleExtras = {
  phraseBank: [
    { before: '사무 행정 및 문서 관리 업무', after: 'Digitised and reorganised 4,000 paper records into a searchable filing system, reducing document retrieval time from 15 minutes to under 2' },
    { before: '고객 불만 접수 및 처리', after: 'Handled 40 complaints a week and resolved 92% at first contact, lifting the team satisfaction score from 80% to 90%' },
    { before: '회의 준비 및 일정 관리', after: 'Coordinated diaries and logistics for 6 senior managers, organising 30 meetings a month with no scheduling conflicts' },
    { before: '신규 거래처 개척', after: 'Won 18 new accounts in one year through cold outreach and follow-up, contributing £340k of additional revenue' },
    { before: '업무 프로세스 개선', after: 'Redesigned the expense approval process, cutting average approval time from 7 days to 2 and removing 3 manual steps' },
    { before: '예산 및 비용 관리', after: 'Managed a £150k departmental budget and cut spend by 12% through supplier renegotiation and tighter purchase approvals' },
    { before: '팀 프로젝트 진행 및 일정 관리', after: 'Led a 5-person team on an office relocation for 80 staff, completed in 3 weeks and within budget' },
    { before: '데이터 입력 및 정리 업무', after: 'Cleansed and consolidated a database of 12,000 contacts, removing 2,300 duplicates and improving email delivery rates by 15%' },
    { before: '엑셀을 활용한 보고서 작성', after: 'Built an Excel dashboard with pivot tables and lookups, replacing 3 manual reports and saving 10 hours a month' },
    { before: '직원 채용 및 면접 지원', after: 'Screened 250 applications and scheduled 40 interviews for 6 vacancies, reducing average time to hire from 45 to 32 days' },
    { before: '고객사 미팅 및 제안 발표', after: 'Presented proposals to 25 prospective clients, converting 40% into signed contracts' },
    { before: '구매 및 재고 관리', after: 'Managed ordering for 300 stock lines and reduced stock write-offs by 28% through monthly stock counts' },
    { before: '외국어 번역 및 통역 지원', after: 'Provided Korean-English interpreting and translation for 20 client meetings and 60 documents, supporting a £1.5m partnership agreement' },
    { before: '사내 교육 자료 제작', after: 'Produced 15 training guides and delivered 8 workshops to 90 staff, with 95% rating the sessions useful or very useful' },
    { before: '행사 기획 및 운영', after: 'Organised a company conference for 200 attendees on a £25k budget, achieving a 4.6 out of 5 satisfaction rating' },
    { before: '신입사원 업무 지도', after: 'Mentored 5 new joiners through their first 90 days, helping all five meet performance targets by the end of probation' },
    { before: '계약서 검토 및 관리', after: 'Maintained a register of 120 supplier contracts and flagged renewals 90 days ahead, avoiding £45k of auto-renewal charges' },
    { before: '업무 매뉴얼 작성', after: 'Wrote step-by-step process manuals for 12 routine tasks, reducing errors by 30% and enabling cover during absences' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a time you worked as part of a team to achieve a difficult goal. What was your role?', ko: '팀과 함께 어려운 목표를 달성한 경험과 본인의 역할을 말해 주세요 (협업 능력과 기여도를 봅니다)' },
    { kind: 'behavioural', q: 'Describe a time you had to deal with a difficult customer or colleague.', ko: '까다로운 고객이나 동료를 상대했던 경험을 말해 주세요 (감정 조절과 대인 관계 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Give me an example of when you had to manage several competing priorities at once.', ko: '여러 우선순위가 동시에 몰렸을 때 어떻게 처리했는지 말해 주세요 (시간 관리와 우선순위 판단을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you made a mistake at work. What happened and what did you learn?', ko: '업무에서 실수했던 경험과 배운 점을 말해 주세요 (솔직함, 책임감, 학습 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a time you took the initiative to improve something without being asked.', ko: '요청받지 않았는데도 스스로 개선을 시도한 경험을 말해 주세요 (주도성과 문제 해결 의지를 봅니다)' },
    { kind: 'behavioural', q: 'Why do you want to work in the UK, and why this role at our company?', ko: '왜 영국에서 일하고 싶고 왜 우리 회사의 이 직무인가요 (지원 동기와 회사 이해도를 봅니다)' },
    { kind: 'behavioural', q: 'How have you adapted to working in a new culture or with people from different backgrounds?', ko: '새로운 문화나 다양한 배경의 사람들과 일하며 어떻게 적응했나요 (문화적 유연성과 소통 능력을 봅니다)' },
    { kind: 'case', q: 'Your manager gives you three urgent tasks that all need to be done by the end of the day. How would you handle it?', ko: '상사가 오늘 안에 끝내야 할 급한 업무 세 가지를 줬습니다. 어떻게 처리하겠습니까 (상황 판단과 소통 방식을 봅니다)' },
    { kind: 'case', q: 'A key customer says they will leave because of a repeated delivery problem. What steps would you take?', ko: '주요 고객이 반복된 배송 문제로 거래를 끊겠다고 합니다. 어떤 조치를 취하겠습니까 (문제 해결력과 고객 대응 능력을 봅니다)' },
    { kind: 'case', q: 'If you were asked to cut your team\'s costs by 10%, how would you decide where to start?', ko: '팀 비용을 10% 줄이라는 요청을 받으면 어디서부터 시작하겠습니까 (분석력과 우선순위 판단을 봅니다)' },
  ],
};
