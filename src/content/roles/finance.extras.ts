/**
 * Extra material for finance and accounting roles: the phrase bank ("before" is how a Korean CV
 * usually says it, "after" is the English bullet to aim for) and ten likely interview questions.
 * Pure data: no logic. Merged into the role profile in ./index.ts.
 */
import type { RoleExtras } from '../../types';

export const financeExtras: RoleExtras = {
  phraseBank: [
    { before: '매출채권 관리 및 미수금 회수', after: 'Reduced overdue receivables from £4.8m to £2.1m in nine months by introducing weekly collection reviews and escalation rules' },
    { before: '재무제표 분석 및 투자 의견 작성', after: 'Wrote 30 equity research notes on listed Asian consumer companies, with buy recommendations outperforming the index by 7%' },
    { before: '현금흐름 예측 및 자금 관리', after: 'Built a 13-week cash flow forecast for a £90m turnover business, improving forecast accuracy to within 4% and avoiding a covenant breach' },
    { before: '원가 분석 및 손익 개선 업무', after: 'Analysed product-level margins across 250 SKUs, leading to repricing and range cuts that added £1.3m to annual gross profit' },
    { before: '내부통제 및 감사 대응', after: 'Coordinated external audit for a group with 8 entities, closing all 14 audit findings before the deadline and cutting audit fees by 10%' },
    { before: 'IFRS 회계기준 적용 업무', after: 'Led the IFRS 16 lease accounting transition across 120 leases, completing impact assessment and restated comparatives on schedule' },
    { before: '세무 신고 및 세무 조사 대응', after: 'Prepared corporate tax and VAT filings for 5 entities, identifying £280k of eligible R&D relief that had previously been unclaimed' },
    { before: '포트폴리오 운용 및 리스크 관리', after: 'Managed a £75m multi-asset portfolio, delivering a 9.2% annual return with volatility 2 points below the benchmark' },
    { before: '시장 및 리스크 리포트 작성', after: 'Produced daily VaR and stress-test reports for a £500m trading book, flagging three limit breaches that were resolved within 24 hours' },
    { before: '차입금 및 금융 조달 업무', after: 'Arranged a £20m revolving credit facility with 3 lenders, securing a margin 40 basis points below the previous facility' },
    { before: 'ERP 재무 모듈 운영', after: 'Redesigned the chart of accounts and cost centres in Oracle for 12 business units, reducing manual journals by 45%' },
    { before: '투자 심사 및 실사 업무', after: 'Conducted financial due diligence on 8 target companies with enterprise values up to £120m, shaping 3 successful investments' },
    { before: '경영 실적 보고 및 KPI 관리', after: 'Produced monthly management accounts and variance commentary for the board, delivered on working day 4 instead of day 9' },
    { before: '자금 세탁 방지 및 컴플라이언스 업무', after: 'Reviewed 1,200 client files for KYC and AML compliance, cutting onboarding errors by 38% and clearing a 6-month backlog' },
    { before: '채권 및 외환 거래 지원', after: 'Executed FX hedging for £35m of annual exposures, protecting margins against a 6% currency move' },
    { before: '재무 모델 및 투자 타당성 분석', after: 'Built an LBO model for a £60m acquisition with 4 financing scenarios, supporting an investment committee approval' },
    { before: '재무 프로세스 자동화', after: 'Automated accounts payable matching using Power Query and Python, saving 25 hours a month and reducing payment errors by 60%' },
    { before: '신입 회계사 교육 및 업무 지도', after: 'Trained and supervised 4 junior accountants on month-end procedures, all of whom passed their first ACCA papers' },
  ],
  interviewQuestions: [
    { kind: 'behavioural', q: 'Tell me about a time you spotted an error or risk in financial data. What did you do?', ko: '재무 데이터에서 오류나 위험을 발견했던 경험을 말해 주세요 (꼼꼼함, 정직성, 보고 방식을 봅니다)' },
    { kind: 'behavioural', q: 'Describe a situation where you had to deliver accurate numbers under a very tight deadline.', ko: '촉박한 마감 속에서 정확한 숫자를 내야 했던 경험을 말해 주세요 (압박 속 우선순위와 품질 관리 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Give me an example of when you had to explain financial results to someone without a finance background.', ko: '재무 지식이 없는 사람에게 결과를 설명했던 경험을 말해 주세요 (쉽게 전달하는 커뮤니케이션 능력을 봅니다)' },
    { kind: 'behavioural', q: 'Tell me about a time you disagreed with a manager or colleague about a number or judgement.', ko: '숫자나 판단을 두고 상사나 동료와 의견이 달랐던 경험을 말해 주세요 (소신과 협업의 균형을 봅니다)' },
    { kind: 'behavioural', q: 'Why do you want to work in finance in the UK, and why this firm?', ko: '왜 영국에서 금융 일을 하고 싶고 왜 이 회사인가요 (지원 동기와 회사 이해도를 봅니다)' },
    { kind: 'technical', q: 'Walk me through the three financial statements. If depreciation rises by 10, how does each one change?', ko: '재무제표 3종의 연결 관계를 설명하고 감가상각비가 10 늘면 각각 어떻게 바뀌는지 말해 보세요 (회계 기본기를 봅니다)' },
    { kind: 'technical', q: 'How would you value a company? When would you use a DCF rather than comparable multiples?', ko: '기업가치를 어떻게 평가하며 DCF와 유사기업 배수는 각각 언제 쓰나요 (밸류에이션 이해와 적용 판단을 봅니다)' },
    { kind: 'technical', q: 'What happens to a company\'s cash position and profit if it extends its supplier payment terms by 15 days?', ko: '공급업체 결제 기간을 15일 늘리면 현금과 이익에 어떤 영향이 있나요 (운전자본에 대한 이해를 봅니다)' },
    { kind: 'case', q: 'A mid-sized manufacturer\'s margins have fallen three years in a row. How would you investigate, and what would you recommend?', ko: '중견 제조업체의 마진이 3년 연속 하락했습니다. 어떻게 조사하고 무엇을 권하겠습니까 (재무 분석의 구조화와 실행 제안 능력을 봅니다)' },
    { kind: 'case', q: 'We are considering buying a competitor for £50m. What would you look at to decide whether it is a good deal?', ko: '경쟁사를 5천만 파운드에 인수하려 합니다. 좋은 거래인지 무엇을 보고 판단하겠습니까 (인수 평가 기준과 위험 인식을 봅니다)' },
  ],
};
