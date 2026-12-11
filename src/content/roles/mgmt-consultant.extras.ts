/**
 * Extra material for management consultants: the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const mgmtConsultantExtras: RoleExtras = {
  phraseBank: [
    { before: '산업 및 경쟁사 분석 리서치 담당', after: 'Analysed 12 competitors across 4 markets and distilled findings into a positioning map that shaped a client pricing strategy worth £8m in annual revenue' },
    { before: '고객사 인터뷰 및 설문 조사 진행', after: 'Conducted 35 executive interviews and a survey of 800 customers, identifying three unmet needs that informed a new service line' },
    { before: '재무 모델링 및 사업성 분석', after: 'Built a five-year financial model for a £25m investment case, with scenario analysis adopted by the board to approve phased funding' },
    { before: '조직 개편 및 인력 효율화 프로젝트 참여', after: 'Redesigned the operating model for a 600-person division, removing duplicated roles and saving £4.2m a year without redundancies' },
    { before: '디지털 전환 로드맵 수립', after: 'Developed a three-year digital roadmap for an insurer with 14 initiatives, prioritised by value and effort, and secured £5m of funding' },
    { before: '프로세스 개선 및 운영 효율화 업무', after: 'Mapped and simplified 8 core claims processes, cutting average handling time by 32% and improving customer satisfaction by 11 points' },
    { before: '인수합병 실사 지원', after: 'Supported commercial due diligence on a £150m acquisition, validating market growth assumptions and flagging two risks that reduced the offer price by 6%' },
    { before: '신규 사업 기회 발굴', after: 'Screened 40 adjacent growth opportunities and built business cases for the top three, one of which launched and reached £2m revenue in year one' },
    { before: '프로젝트 일정 및 팀 관리', after: 'Managed a 6-person project team across 3 workstreams, delivering all milestones on schedule and 5% under the agreed fee' },
    { before: '이해관계자 워크숍 진행', after: 'Facilitated 10 cross-functional workshops with 60 stakeholders, aligning five business units on a shared transformation agenda' },
    { before: '성과 지표 및 대시보드 구축', after: 'Designed a KPI framework and Power BI dashboard tracking 25 metrics, giving leadership weekly visibility and cutting reporting effort by 20 hours a week' },
    { before: '고객 세분화 및 마케팅 전략 자문', after: 'Segmented a base of 1.2m customers into six profiles, enabling targeted offers that lifted retention by 9% within two quarters' },
    { before: '공급망 최적화 프로젝트 수행', after: 'Redesigned the distribution network for a food manufacturer, consolidating 9 depots into 6 and reducing logistics costs by £3.1m a year' },
    { before: '정부 및 공공기관 정책 자문', after: 'Advised a public-sector body on a £40m funding programme, producing an options appraisal that was adopted in the final spending review' },
    { before: '해외 시장 진출 타당성 검토', after: 'Assessed market-entry options in 5 Southeast Asian countries, recommending a joint-venture route that reached break-even 8 months ahead of plan' },
    { before: '변화관리 및 교육 프로그램 운영', after: 'Ran a change-management programme for 1,500 employees, achieving 88% adoption of the new ways of working within six months' },
    { before: '제안서 작성 및 수주 지원', after: 'Co-authored 7 proposals and pitch presentations, contributing to 4 wins worth £2.8m in combined fees' },
    { before: '프로젝트 종료 후 성과 추적 및 보고', after: 'Tracked benefits for a 12-month cost programme and reported quarterly to the CFO, confirming £5.9m of verified savings against a £5m target' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a time you had to influence a senior stakeholder who disagreed with your recommendation.', ko: '경영진이 당신의 제안에 동의하지 않았을 때 설득한 경험을 말해 주세요 (설득력, 근거 기반 커뮤니케이션 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a situation where you worked under a very tight deadline with incomplete data. What did you do?', ko: '데이터가 부족한 상태에서 촉박한 마감을 맞춰야 했던 경험을 말해 주세요 (불확실성 속에서의 판단력과 우선순위 설정을 봅니다)' },
    { kind: 'behavioural', q: 'Give me an example of a conflict within your team and how you resolved it.', ko: '팀 내 갈등을 해결한 경험을 말해 주세요 (협업 능력과 성숙도를 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you made a mistake on a project. How did you handle it?', ko: '프로젝트에서 실수했던 경험과 대처 방법을 말해 주세요 (책임감, 솔직함, 학습 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Why consulting, and why are you looking to work in the UK rather than in Korea?', ko: '왜 컨설팅이고, 왜 한국이 아닌 영국에서 일하려 하나요 (지원 동기의 진정성과 장기적 의지를 봅니다)' },
    { kind: 'case', q: 'A UK retailer has seen profits fall 15% over two years. How would you structure your approach to find out why?', ko: '영국 소매업체의 이익이 2년간 15% 감소했습니다. 원인을 어떻게 분석하겠습니까 (문제를 구조화하는 논리력을 봅니다)' },
    { kind: 'case', q: 'Our client, a Korean cosmetics brand, wants to enter the UK market. Should they do it, and how would you decide?', ko: '한국 화장품 브랜드가 영국 시장에 진출하려 합니다. 진출해야 할까요, 어떻게 판단하겠습니까 (시장 진출 프레임워크와 결론 도출 능력을 봅니다)' },
    { kind: 'case', q: 'Estimate the annual number of electric vehicle charging points the UK will need by 2030. Talk me through your assumptions.', ko: '2030년까지 영국에 필요한 전기차 충전기 수를 추정해 보세요 (가정을 세우고 숫자로 풀어 가는 추정 능력을 봅니다)' },
    { kind: 'case', q: 'A client wants to cut costs by 10% without reducing service quality. Where would you look first, and why?', ko: '서비스 품질을 유지하면서 비용을 10% 줄이려는 고객사에는 어디부터 살펴보겠습니까 (우선순위 판단과 실행 가능성에 대한 감각을 봅니다)' },
    { kind: 'case', q: 'Here is a chart showing revenue by segment falling in one region. What questions would you ask, and what would you recommend?', ko: '한 지역의 세그먼트별 매출이 떨어진 차트를 보고 어떤 질문을 하고 무엇을 권고하겠습니까 (데이터 해석력과 인사이트 도출 능력을 봅니다)' },
  ],
};
