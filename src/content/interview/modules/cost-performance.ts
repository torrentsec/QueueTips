import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'cost-performance',
  kind: 'specialism',
  title: { en: `Cost and performance improvement`, ko: `비용 및 성과 개선` },
  summary: {
    en: `How to size, test and deliver a cost programme: baselines, lever families, zero-based budgeting, benchmarking, savings maths and making savings stick.`,
    ko: `비용 프로그램을 산정하고 검증하고 실행하는 방법을 다룹니다. 기준선, 레버 유형, 제로베이스 예산, 벤치마킹, 절감액 계산, 절감 효과의 지속을 포함합니다.`,
  },
  seo: {
    title: { en: `Cost reduction cases: consulting interview prep`, ko: `비용 절감 케이스: 컨설팅 면접 준비` },
    description: {
      en: `Prepare for cost and performance cases: cost baselines, procurement and organisation levers, run-rate maths, benchmarking traps, with two worked cases.`,
      ko: `비용 및 성과 케이스를 준비합니다. 비용 기준선, 구매와 조직 레버, 연환산 계산, 벤치마킹의 함정을 두 개의 케이스로 연습합니다.`,
    },
  },
  updated: '2026-12',
  overview: {
    en: `Cost and performance improvement is the most common kind of consulting work in a weak economy, and it is a favourite of interviewers because it mixes judgement with arithmetic. A client wants to spend less, or earn more from what it spends. Your job is to find where the money goes, name the levers, size them honestly, and say what it costs and how long it takes to get the savings. This module gives you the baseline method, the lever families, the limits of zero-based budgeting and benchmarking, the savings maths that candidates most often get wrong, and two full cases to rehearse aloud.`,
    ko: `비용 및 성과 개선은 경기가 약할 때 컨설팅에서 가장 흔한 업무이며, 판단력과 계산이 함께 필요해 면접관이 즐겨 내는 주제입니다. 고객은 지출을 줄이거나 같은 지출로 더 많이 벌고 싶어 합니다. 돈이 어디로 나가는지 찾고, 레버를 정하고, 현실적으로 규모를 산정한 뒤, 실현 비용과 소요 시간까지 말하는 것이 지원자의 역할입니다. 이 모듈은 기준선 구축 방법, 레버 유형, 제로베이스 예산과 벤치마킹의 한계, 지원자가 가장 자주 틀리는 절감액 계산, 소리 내어 연습할 두 개의 전체 케이스를 제공합니다.`,
  },
  interviewersTest: [
    { en: `Whether you start from a clean cost baseline before suggesting any lever, and know which costs the client can actually change.`, ko: `레버를 제안하기 전에 깨끗한 비용 기준선에서 출발하는지, 고객이 실제로 바꿀 수 있는 비용이 무엇인지 아는지 봅니다.` },
    { en: `Whether you can size levers with simple, checkable maths: addressable base times a realistic percentage.`, ko: `대응 가능한 기반 곱하기 현실적인 비율처럼 단순하고 검증 가능한 계산으로 레버의 규모를 산정하는지 봅니다.` },
    { en: `Whether you separate run-rate savings from in-year savings, and gross savings from savings net of the cost to achieve.`, ko: `연환산 절감과 당해연도 절감, 총절감과 실현 비용을 뺀 순절감을 구분하는지 봅니다.` },
    { en: `Judgement on cost versus capability: what to cut, what to protect and what to invest in.`, ko: `비용과 역량 사이의 판단, 즉 무엇을 줄이고 무엇을 지키고 무엇에 투자할지를 봅니다.` },
    { en: `Scepticism about benchmarks, zero-based budgeting claims and savings that never reach the P&L.`, ko: `벤치마크, 제로베이스 예산 주장, P&L에 반영되지 않는 절감 효과에 대한 건전한 회의주의를 봅니다.` },
    { en: `Whether you think about delivery: ownership, budget removal, tracking and why savings leak.`, ko: `실행까지 고민하는지, 즉 책임자, 예산 삭감, 추적, 절감 효과가 새어 나가는 이유를 생각하는지 봅니다.` },
  ],
  knowledge: [
    {
      id: 'cost-baseline',
      heading: { en: `Building the cost baseline`, ko: `비용 기준선 구축` },
      body: `Start every cost case with a baseline: a trusted picture of what the company spends, where and why. Without it, savings claims cannot be checked and the client will argue about the starting point for months.

Use two lenses and reconcile them. The first is the P&L view: costs by account line, such as materials, labour, energy, rent and marketing. It ties to the audited accounts, so the finance team trusts it. The second is the activity view: costs by what the money buys or does, such as making a unit, delivering an order, running a store or serving a customer. The P&L view tells you how much was spent. The activity view tells you what the spending is for, and that is where most ideas come from. Always reconcile the two back to one total, so that nobody can say a cost has been missed or counted twice.

Then cut the baseline in three more ways:
- Fixed versus variable: does the cost move with volume in the short term? Most savings from fixed costs need a decision, such as closing a site. Savings from variable costs often come from price or usage.
- Controllable versus not: some costs, such as business rates, the apprenticeship levy or a contracted pension deficit payment, cannot be changed by management in the planning period. Strip them out of the base you will apply percentages to.
- Direct versus indirect: spend that touches the product or customer versus overhead. Indirect spend is often less well managed and has less clear owners.

Also fix the basis. Which year? Budget or actual? Are one-off items removed? Is it in current prices or adjusted for inflation? A target of "10 per cent" means little until everyone agrees what 10 per cent is of.

Finally, ask what the baseline is not telling you. Costs hidden in capital expenditure, in other budgets, or in the cost of poor quality (rework, returns, scrap) often matter more than the headline lines.`,
      summaryKo: `P&L(계정 과목)과 활동 기준의 두 관점으로 비용을 보고 하나의 총액으로 맞춥니다. 고정비와 변동비, 통제 가능 여부, 직접비와 간접비로 나누고, 연도, 예산과 실적, 일회성 항목 제외 등 기준을 확정합니다. 기준선이 흔들리면 절감 주장을 검증할 수 없습니다.`,
    },
    {
      id: 'procurement-levers',
      heading: { en: `Procurement levers and addressable spend`, ko: `구매 레버와 대응 가능 지출` },
      body: `Third-party spend is usually the largest and fastest source of savings. The key idea is addressable spend: the part of total spend where the company has a real choice. Total spend is not addressable if it is a tax, a regulated charge, a pass-through to a customer, locked into a contract until after your programme ends, or too small to be worth a tender. Percentages are applied to the addressable base only, never to the total.

There are four classic lever families, and a good answer works through them in order of how little they hurt the business:
- Demand: do we need to buy it at all, or this much of it? Policy changes, approval limits, stopping low-value purchases and better forecasting. This is often the biggest and the least discussed lever.
- Specification: can we buy something that is cheaper but good enough? Standardising items, removing gold-plating, changing pack sizes, buying a lower grade where the customer cannot tell.
- Price: renegotiate, run a tender, use should-cost modelling (what the item ought to cost, built up from inputs), index prices to a published benchmark, or change payment terms.
- Supplier structure: consolidate suppliers to gain volume, or split a single-source supplier to create competition. Consolidation lowers price but raises dependency.

To decide how hard to push each category, many teams use a supply positioning matrix. Peter Kraljic described the idea in a 1983 Harvard Business Review article: sort categories by their profit impact and by supply risk. Low-risk, high-spend items (commodities) reward tough tendering. High-risk items need partnership and security of supply, not a race to the lowest price.

Check the savings definition too. Cost reduction means paying less than last year's price for the same thing. Cost avoidance means paying less than the supplier first asked for. Finance teams treat only the first as a saving that reaches the P&L. Interviewers like candidates who say so.`,
      summaryKo: `퍼센트는 총지출이 아니라 고객이 실제로 바꿀 수 있는 대응 가능 지출에만 적용합니다. 수요, 사양, 가격, 공급업체 구조의 네 레버를 사업에 주는 타격이 작은 순서로 쓰고, 크랄직 매트릭스로 강하게 입찰할 곳과 협력할 곳을 가립니다. 비용 절감과 비용 회피는 구분합니다.`,
    },
    {
      id: 'other-levers',
      heading: { en: `Organisation, process, footprint and demand levers`, ko: `조직, 프로세스, 사업장, 수요 레버` },
      body: `Beyond procurement, four more families cover most of what a cost programme does.

Organisation. Look at spans and layers (how many people each manager has, and how many levels sit between the chief executive and the front line), duplicated roles across business units, and sourcing: what to keep in house, outsource or move to a lower-cost location. Spans and layers arithmetic is a quick first sizing, but it hides real constraints, such as the complexity of the work and the need for supervision in regulated settings. Outsourcing can cut unit cost but adds a contract to manage and a loss of know-how; do not assume it is cheaper without doing the comparison.

Process. Lean methods remove waste: waiting, rework, movement, over-production. In manufacturing, the usual measure is overall equipment effectiveness (OEE), which combines availability, speed and quality. In services, look at handoffs, error rates and cycle time. Automation, from simple scripts to robotic process automation, comes after the process is fixed. Automating a bad process makes the bad process faster.

Footprint. Sites, stores, warehouses and offices. Consolidating two sites into one is among the largest single levers, but it has the highest cost to achieve and the longest lead time, because of lease breaks, redundancy consultation and moving equipment. Check lease expiry dates before promising a saving.

Demand management. Reduce the internal demand for services: fewer reports, fewer meetings, fewer change requests, lower travel. Charge business units for what they consume and usage often falls.

Order matters. Cheap, fast, reversible levers come first. Large structural moves come after the client has seen early wins and trusts the numbers.`,
      summaryKo: `조직(스팬과 계층, 소싱), 프로세스(린, OEE, 자동화), 사업장 통합, 내부 수요 관리가 구매 이외의 주요 레버입니다. 빠르고 되돌릴 수 있는 레버를 먼저 쓰고, 구조적 조치는 초기 성과로 신뢰를 얻은 뒤에 합니다. 나쁜 프로세스를 자동화하면 나쁜 프로세스가 빨라질 뿐입니다.`,
    },
    {
      id: 'zero-based-budgeting',
      heading: { en: `Zero-based budgeting: what it is and its limits`, ko: `제로베이스 예산: 개념과 한계` },
      body: `Zero-based budgeting (ZBB) means that every budget line is justified from zero each cycle, rather than starting from last year's number and adding or subtracting a percentage. Managers must say what they need, why, and what happens if they get less. Pete Pyhrr popularised the method at Texas Instruments in the 1970s, and it returned to fashion in the 2010s in consumer goods and other sectors.

Be clear on what it really is. ZBB is a management discipline, not a one-off cut. Its power comes from three things: budget lines owned by named managers, spend grouped by activity rather than by account, and a challenge process where each activity is ranked and funded in order of value. Some versions use decision packages, with a minimum, a current and an enhanced level of service for each activity.

It works best where costs are discretionary and spread across many owners: marketing, overheads, central functions, travel, professional services. It works poorly where costs are driven by contracts, capacity or regulation, such as a fleet or a factory, because there is little to rebuild from zero.

The costs and limits are real:
- Effort. Hundreds of managers each write a case. Without a simple template and strong finance support, the process takes months and the quality is poor.
- Gaming. Managers learn to pad the "minimum" level, or to bid for new spend under a ZBB label.
- Short-term bias. Long-term investments, such as training or maintenance, lose out to this year's cash.
- Fatigue. Doing a full ZBB every year becomes box-ticking. Many companies do a deep one every few years and a light one in between.

A sound answer: ZBB is a good way to reset a discretionary cost base and to build ownership. It is not the right tool for a cost base driven by assets and contracts, and it does not stick without budget removal and tracking.`,
      summaryKo: `모든 예산 항목을 매 주기 0에서 정당화하는 관리 규율이며, 일회성 삭감이 아닙니다. 재량 비용이 여러 책임자에게 흩어진 영역에 효과적이고, 자산이나 계약이 좌우하는 비용에는 맞지 않습니다. 업무량, 부풀리기, 단기 편향, 피로감이라는 한계가 있으며 예산 삭감과 추적이 없으면 정착하지 않습니다.`,
    },
    {
      id: 'benchmarking',
      heading: { en: `Benchmarking and its traps`, ko: `벤치마킹과 그 함정` },
      body: `Benchmarking compares your cost or performance with others, such as peers, other business units or best-in-class companies in any industry. It answers two questions: how big is the gap, and where might it come from? It is a way to generate hypotheses and set ambition, not a way to prove a saving.

Typical benchmarks are cost as a percentage of revenue, cost per unit (per tonne, per order, per employee), headcount ratios (HR staff per 100 employees), and spans and layers. Internal benchmarking, comparing sites or regions of the same company, is often the most reliable, because definitions are the same.

The traps are well known, and naming them is a sign of seniority:
- Definitions differ. One company books warehousing in cost of sales, another in overheads. Compare like with like or the gap is an accounting artefact.
- Mix and scale differ. A premium brand with small batches should cost more per unit than a volume producer. Adjust for mix, scale and service level.
- Outliers and averages. The median of a peer set is not a target; the best quartile may have a different business model altogether.
- Cost without outcome. A low cost per call at a call centre is meaningless if customers call back three times. Pair every cost benchmark with a quality or capability measure.
- Stale or paid-for data. Some data sets are two years old, or contain too few peers.
- Pretending to be precise. A 12 per cent gap to a peer median is a reason to look, not a saving of 12 per cent.

In an interview, use benchmarks as a starting point: "The benchmark suggests we are higher than peers on indirect labour. Before I assume that is waste, I would check definitions and mix." Then use the gap to choose where to dig.`,
      summaryKo: `벤치마킹은 격차의 크기와 원인에 대한 가설을 만들고 목표 수준을 정하는 도구이지 절감을 증명하는 수단이 아닙니다. 정의, 믹스와 규모, 이상치, 성과 없는 비용, 오래된 데이터, 가짜 정밀도를 경계하고, 비용 벤치마크에는 품질 지표를 짝지어야 합니다.`,
    },
    {
      id: 'cost-vs-capability',
      heading: { en: `Cost versus capability: cut or grow?`, ko: `비용 대 역량: 줄일 것인가 키울 것인가` },
      body: `Cost cutting is not free. Every pound removed from a budget either removes waste or removes capability, and the hard part is telling which one. A cost programme that cuts the wrong things can lower revenue by more than it saves.

A useful test is to ask what the cost buys, and how directly the customer or the business would notice its loss. Spend that customers see and value (service levels, product quality, availability) should be protected or even increased. Spend they do not see (duplicated reporting, excess supplier numbers, poor processes) is the natural target. Spend that builds future ability (training, brand, systems, maintenance, research) may not show up in this year's results but decides next year's.

Across-the-board cuts, such as a flat 10 per cent from every department, are simple and seem fair, but they punish well-run areas and reward padded ones. They are acceptable for a short, sharp cash crisis. For a lasting programme, differentiate: cut hard where spend is high relative to value, hold where it is balanced, and invest where capability drives growth.

Ask these questions of any proposed cut:
- What would the customer notice, and when?
- Is the cost a fixed cost of staying in business (safety, compliance, licence to operate)?
- Is it reversible? Closing a site is hard to undo. Pausing a hiring plan is not.
- What is the effect on the top line, and on morale and attrition of the best people, who can leave first?

The same logic applies to growth. Sometimes the answer to a profit problem is to spend more: on a sales team that can sell a higher-margin product, or on automation that lowers unit cost. The strongest candidates frame cost reduction as one part of a profit improvement plan, alongside price, mix and volume.`,
      summaryKo: `줄인 비용은 낭비를 없애거나 역량을 없앱니다. 고객이 보고 가치를 두는 지출은 지키고, 보이지 않는 낭비는 줄이고, 미래 역량을 만드는 지출은 신중히 다룹니다. 전부서 일률 삭감은 현금 위기 같은 경우에만 쓰고, 지속 프로그램에서는 차등을 둡니다. 가격, 믹스, 물량도 이익 개선 계획의 일부입니다.`,
    },
    {
      id: 'business-case-maths',
      heading: { en: `Cost to achieve, payback and run-rate versus in-year`, ko: `실현 비용, 투자회수기간, 연환산 대 당해연도` },
      body: `Savings maths is where many candidates lose marks, because the headline number can mean several different things. Use four terms precisely.

Run-rate savings are the annual saving once the change is fully in place, expressed per year. In-year savings are the amount that actually lands in the financial year being reported, which is lower because levers start part-way through the year. A £12m run-rate programme that goes live in stages might deliver only £5m in year one. Always ask which number the client means, and give both.

To convert, multiply each lever's run-rate saving by the fraction of the year it is live. A lever live from the start of month 7 saves for six months, so you count 6/12 of its run-rate. A lever with a ramp-up counts a lower percentage in the early months.

Cost to achieve (CTA) is the one-off spend needed to get the saving: redundancy pay, consultants, systems, contract exit fees, moving costs and capital expenditure. It usually lands before the savings. Net savings in year one equal in-year savings minus CTA, and the result is often small or negative.

Payback is the time until cumulative savings cover the CTA. If CTA is £8m, year one saves £2m and later years save £5m, the cumulative position is -£6m after year one, -£1m after year two and positive during year three. Payback is 2 years plus £1m divided by £5m, which is 2.2 years.

Also separate gross from risk-adjusted savings. Ideas rarely deliver 100 per cent. Apply a confidence factor by lever, and build a pipeline larger than the target. If the risk-adjusted total is 75 per cent of gross, you need about a third more gross ideas than the target to land it.

Finally, check what is really being saved. Savings that reduce cost versus last year are real. Savings that avoid a rise, or merely move cost to another budget, are not.`,
      summaryKo: `연환산 절감은 완전히 정착된 후의 연간 효과이고, 당해연도 절감은 그해 실제로 반영되는 금액이라 더 작습니다. 실현 비용(CTA)을 빼면 첫해 순효과는 작거나 마이너스인 경우가 많습니다. 투자회수기간, 레버별 신뢰 계수, 목표보다 큰 파이프라인을 함께 말해야 합니다.`,
    },
    {
      id: 'making-savings-stick',
      heading: { en: `Making savings stick, and why they leak`, ko: `절감 효과를 지속시키는 법과 새어 나가는 이유` },
      body: `Most cost programmes announce more than they deliver, and a good share of what they deliver comes back within two years. Interviewers like candidates who plan for this from the start.

Why savings leak:
- The saving was never taken out of a budget. A manager agrees a cut, but the budget line stays, so the money is spent on something else.
- Costs reappear elsewhere. Headcount is cut, then contractors are hired for the same work. A function is outsourced and the business hires internal coordinators.
- Volume, price or mix moved. Inflation, a new customer or a regulatory change overwhelms a saving that was real in isolation.
- The baseline was soft. Savings are measured against a budget that was always going to be underspent.
- Benefits were counted twice, by two initiatives or two owners.
- Ownership faded. The programme team moves on and nobody is accountable.

How to make savings stick:
- Remove the money. As soon as a lever is committed, finance takes it out of the budget and forecast. A saving that is not in the budget is a hope.
- Name an owner for every initiative, usually a line leader, with the saving in their targets. The programme office tracks; it does not own.
- Use a stage-gated pipeline: idea, validated, committed, in the budget, delivered and visible in the ledger. Report the value at each stage, so leaders see the conversion rate.
- Have finance sign off the baseline and the saving. Challenge double counting.
- Add controls: hiring approvals, purchase order approvals, contract management, and a rule that new spend above a threshold needs a case.
- Review monthly at first, then quarterly, and re-baseline after a year, so a recovered cost is spotted rather than normalised.

Culture matters too. If leaders reward headcount and budget size, savings will leak back.`,
      summaryKo: `예산에서 돈을 빼지 않았거나, 비용이 다른 곳(계약직 등)에서 다시 나타나거나, 물량·가격·믹스가 바뀌거나, 기준선이 느슨한 경우에 절감 효과가 새어 나갑니다. 예산 삭감, 라인 책임자 지정, 단계별 파이프라인, 재무 승인, 지출 통제, 정기 검토로 막습니다.`,
    },
    {
      id: 'beyond-cost',
      heading: { en: `Performance improvement beyond cost`, ko: `비용을 넘어서는 성과 개선` },
      body: `Cost is one of four ways to raise profit and cash. A strong candidate widens the lens when the facts support it.

Revenue and price. A 1 per cent rise in price flows almost wholly to profit, because the cost of the product is unchanged. For a business with an 8 per cent margin, a 1 per cent price rise lifts profit by about 12 per cent if volume holds. The catch is volume loss, so test price elasticity before promising anything. Mix is related: selling more of the higher-margin products, or dropping loss-making customers or lines, can lift profit without any cut.

Productivity. Output per hour, per machine or per employee. Productivity gains let a company grow without adding cost, or produce the same with less. Measure it before and after, and check that quality is stable.

Working capital. The cash tied up in stock, money owed by customers and money owed to suppliers. It does not change profit, but it changes cash and borrowing costs. Three measures matter: days sales outstanding (DSO), days inventory held, and days payable outstanding (DPO). If revenue is £365m a year, one day of sales is £1m, so cutting DSO by 10 days frees £10m of cash once. It is a one-off release, not a recurring saving, and the client should not count it as a P&L benefit. Stretching supplier payment terms also has a cost: UK reporting rules require large companies to disclose their payment practices, and squeezing small suppliers can damage supply.

Capital efficiency. Fewer assets for the same output, such as higher utilisation or selling surplus property.

When you propose any of these, link to the client objective. If the trigger is a covenant breach or tight cash, working capital may beat a long cost programme. If it is margin erosion, price and mix may come first.`,
      summaryKo: `가격, 믹스, 생산성, 운전자본, 자본 효율도 이익과 현금을 개선하는 방법입니다. 가격 1% 인상은 물량이 유지되면 이익에 거의 그대로 반영되고, 매출채권 회수기간 단축은 일회성 현금 효과이며 P&L 이익이 아닙니다. 고객의 목표(공약 위반, 현금 부족, 마진 하락)에 맞춰 연결합니다.`,
    },
  ],
  frameworks: [
    {
      id: 'two-lens-baseline',
      name: { en: `Two-lens cost baseline (P&L and activity)`, ko: `투 렌즈 비용 기준선(P&L과 활동)` },
      whatItIs: `A way to describe the cost base twice, by account line and by activity, then reconcile both to one total. The cost is further tagged as fixed or variable and controllable or not. It is a working method used in practice, not a published model with a single author.`,
      howToUse: `Say: "I would first build the baseline two ways. By P&L line, to tie to the accounts, and by activity, to see what the money is for. Then I would mark what is fixed and what management can control, so we apply percentages only to the controllable base." Use it at the start of any cost case, after clarifying the target.`,
      whenNotToUse: `Do not use it as a long data request when the interviewer has given you a simple cost table and a time limit. Use the table, state your tags (fixed, variable, controllable) and move to levers. It is also the wrong first step if the problem is revenue or cash, not cost.`,
      summaryKo: `비용 구조를 계정 과목과 활동의 두 방식으로 기술하고 하나의 총액으로 맞춘 뒤 고정·변동, 통제 가능 여부를 표시합니다. 모든 비용 케이스의 시작에서 목표를 확인한 후 쓰며, 면접관이 단순한 비용표를 준 경우에는 장황한 자료 요청 없이 표를 쓰고 바로 레버로 넘어갑니다.`,
    },
    {
      id: 'lever-tree',
      name: { en: `Lever tree by cost family`, ko: `비용 유형별 레버 트리` },
      whatItIs: `A structure that splits any cost into price multiplied by volume, then lists levers under each: demand, specification, price and supplier structure for bought-in spend; spans, layers and sourcing for people; process, footprint and demand management for operations.`,
      howToUse: `For a cost line, say: "Cost is quantity times price. For quantity I can reduce demand or change the spec. For price I can renegotiate, tender or consolidate suppliers." Then size each branch with an addressable base and a percentage range, and order the levers by speed and reversibility.`,
      whenNotToUse: `Do not recite all families for every line. If the client has already ruled out a branch (for example, no redundancies), say so and skip it. For a cost problem that is really a quality or revenue problem, such as high returns from poor products, a lever tree misses the root cause; trace the cause first.`,
      summaryKo: `비용을 가격 곱하기 물량으로 나누고 수요, 사양, 가격, 공급업체 구조(구매), 스팬·계층·소싱(인력), 프로세스·사업장·수요 관리(운영) 레버를 붙입니다. 각 가지를 대응 가능 기반과 비율 범위로 산정하고 속도와 되돌림 가능성 순으로 정렬하며, 모든 항목을 기계적으로 나열하지 않습니다.`,
    },
    {
      id: 'kraljic-matrix',
      name: { en: `Supply positioning matrix (Kraljic)`, ko: `공급 포지셔닝 매트릭스(크랄직)` },
      whatItIs: `Peter Kraljic's 1983 idea for sorting purchased categories by profit impact and supply risk into four groups: routine, leverage, bottleneck and strategic. Each group gets a different sourcing approach, from simple standardisation to partnership.`,
      howToUse: `Use it after sizing addressable spend to decide tactics: "Packaging is high spend and low risk, so we can tender hard. The specialist component has one qualified supplier, so I would work on cost jointly and qualify a second source rather than squeeze price."`,
      whenNotToUse: `Do not use it for non-procurement levers such as organisation or footprint. Do not spend interview time drawing the matrix for a case with three categories; a sentence on risk is enough. It also relies on judgement for both axes, so do not present the placement of a category as a fact.`,
      summaryKo: `피터 크랄직이 1983년에 제안한 방법으로, 구매 품목을 이익 영향과 공급 리스크로 일상, 레버리지, 병목, 전략의 네 그룹으로 나눕니다. 대응 가능 지출을 산정한 뒤 전술을 정할 때 쓰며, 두 축은 판단이므로 배치를 사실처럼 말하지 않습니다.`,
    },
    {
      id: 'zbb-approach',
      name: { en: `Zero-based budgeting`, ko: `제로베이스 예산` },
      whatItIs: `A budgeting method in which each activity is justified from zero and funded by priority, usually at several service levels. Pete Pyhrr developed it at Texas Instruments in the 1970s. Its output is a ranked list of activities with owners, not just a lower total.`,
      howToUse: `Propose it for discretionary, owner-spread costs: "For marketing, travel, professional fees and central functions, I would run a time-boxed ZBB with a simple template, challenge sessions and finance sign-off, and remove the agreed budget immediately."`,
      whenNotToUse: `Avoid it for costs driven by assets, contracts or regulation (a fleet, a plant, licence fees), where little can be rebuilt from zero. Avoid a company-wide ZBB when the client needs savings in a quarter, because it takes months. Use targeted procurement or organisation levers for speed.`,
      summaryKo: `각 활동을 0에서 정당화하고 보통 여러 서비스 수준으로 우선순위에 따라 자금을 배정하는 예산 방식입니다. 마케팅, 출장, 전문 서비스, 본사 기능처럼 재량적이고 책임자가 분산된 비용에 쓰고, 설비, 계약, 규제가 좌우하는 비용이나 한 분기 내 절감이 필요한 경우에는 피합니다.`,
    },
    {
      id: 'savings-funnel',
      name: { en: `Savings pipeline funnel`, ko: `절감 파이프라인 깔때기` },
      whatItIs: `A tracking view that moves each initiative through stages: idea, validated, committed, in the budget, delivered. Value is reported at each stage, with a confidence factor, so leaders can see how much of the pipeline is real. It is common practice in programme offices, not a single published model.`,
      howToUse: `When asked about delivery: "I would track every initiative through gated stages, apply a confidence factor at each, and only count a saving as delivered when finance can see it in the ledger. I would build the pipeline at about 130 per cent of target to allow for attrition."`,
      whenNotToUse: `Do not apply heavy tracking to a small programme with five initiatives; a simple owner list and monthly review is enough. It is also a delivery tool, not a way to find savings, so do not use it when the question is where the opportunity is.`,
      summaryKo: `각 과제를 아이디어, 검증, 확정, 예산 반영, 실현의 단계별로 추적하고 단계마다 신뢰 계수를 적용해 파이프라인의 실질 규모를 보여 줍니다. 실행 질문에서 쓰며, 재무가 원장에서 확인할 때만 실현된 절감으로 인정합니다. 과제가 5개 정도인 소규모 프로그램에는 과하며, 기회를 찾는 도구도 아닙니다.`,
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: `Northmoor Packaging: a 10–15% cost reduction`, ko: `노스무어 패키징: 10~15% 비용 절감` },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: `핵심은 총비용 3억 파운드에 목표 10~15%를 적용하되 대응 가능 기반 2.7억 파운드로 산정하는 것입니다. 총 아이디어 30.2m 파운드는 위험 조정 후 23.1m 파운드로 목표에 못 미치므로 약 39m 파운드의 파이프라인이 필요하고, 가격과 믹스, 사업장 통합 같은 선택지를 제시해야 합니다.`,
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The client's request`, ko: `고객의 요청` },
          interviewer: `Our client is Northmoor Packaging, a UK manufacturer of corrugated cardboard packaging with five plants and about £330m of revenue. Profits have fallen for two years as board and energy prices rose and two large customers pushed prices down. The board has asked for a cost reduction of 10 to 15 per cent. How would you approach this?`,
          candidate: `Thank you. Before I structure it, can I check a few facts? I'd like to understand what the 10 to 15 per cent applies to, the timeline, and whether anything is off limits. Then I'd propose a baseline, a set of levers, a way to size them and a view on delivery risk.`,
          notes: `A good opening restates the task and asks for the base, the timeline and constraints. Weaker candidates jump straight to listing levers.`,
        },
        {
          kind: 'clarify',
          heading: { en: `Clarifying questions`, ko: `확인 질문` },
          interviewer: `The target is 10 to 15 per cent of the total annual cost base, as a run-rate within 24 months. Revenue is £330m and the total operating cost base is £300m, so EBIT is £30m. The board will not accept lower product quality or missed deliveries to key customers. They are open to a site closure, but not before a review of options. Redundancies are possible but should be a last resort.`,
          candidate: `That's clear. So the target is 10 to 15 per cent of £300m, which is £30m to £45m a year at run-rate within 24 months. Against EBIT of £30m, even the low end would double profit, so it is very ambitious. I'll treat quality and delivery as protected, redundancies as a lever we use carefully, and a site closure as an option to evaluate, not assume. Can I take a moment to structure my thinking?`,
          notes: `The candidate converts the percentage into pounds and compares it with EBIT. This shows commercial sense: the target is very large relative to profit, so it will need many levers, not just procurement.`,
        },
        {
          kind: 'structure',
          heading: { en: `Structuring the approach`, ko: `접근 구조화` },
          interviewer: `Go ahead.`,
          candidate: `I'd work in four steps. One, build the cost baseline by P&L line and by activity, and mark what is fixed, variable and controllable. Two, generate levers by family: procurement, labour productivity, overheads and organisation, energy, footprint and automation. Three, size each lever as an addressable base times a realistic percentage, then risk-adjust and add the cost to achieve and the timing. Four, plan delivery: owners, budget removal, tracking. I'd also keep a view on what not to cut, and whether price and mix could contribute. Would you like me to start with the baseline?`,
          notes: `The structure is short, ordered and ends with a question that lets the interviewer steer. It mentions delivery and the protection of capability, not only a list of ideas.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `The cost baseline`, ko: `비용 기준선` },
          interviewer: `Here is the cost base for last year. What do you see?`,
          exhibit: {
            title: { en: `Northmoor Packaging: operating cost base`, ko: `노스무어 패키징: 영업비용 구조` },
            headers: ['Cost line', 'Cost (£m)', 'Share of total', 'Notes'],
            rows: [
              ['Materials (paper, board, ink)', '120', '40%', '£30m is customer-specified or passed through by contract'],
              ['Direct labour', '50', '17%', 'Shift-based, five plants'],
              ['Energy', '24', '8%', 'Mostly gas and electricity for drying and corrugating'],
              ['Freight and logistics', '22', '7%', 'Mix of own fleet and hauliers'],
              ['Maintenance and spares', '12', '4%', 'Ad hoc purchasing'],
              ['Overhead staff (sales, finance, HR, planning)', '40', '13%', 'About 480 people'],
              ['Property and rent', '10', '3%', 'Two leased sites'],
              ['Other (IT, fees, travel, insurance)', '22', '7%', 'Many small suppliers'],
              ['Total', '300', '100%', ''],
            ],
            note: 'Illustrative figures for a fictional company.',
          },
          candidate: `Three things stand out. First, materials are 40 per cent, but £30m of that is customer-specified or passed through, so addressable materials are £90m. Second, labour, energy and overheads together are £114m, or 38 per cent, and these respond to productivity and organisation levers. Third, 'Other' and maintenance are £34m spread across many small suppliers, which usually means weak spend control and decent savings. I'd treat the £30m pass-through as not addressable, and I'd want to check how much of energy is fixed by contract, but I'll assume for now it is all addressable. The total addressable base is therefore about £270m, not £300m.`,
          notes: `The candidate separates the fixed from the addressable. The percentages are applied to a base the client can change. Strong candidates also spot that fragmented spend is a signal, not just a number.`,
          working: [
            'Total cost base = 120 + 50 + 24 + 22 + 12 + 40 + 10 + 22 = £300m.',
            'Addressable base = 300 - 30 (pass-through materials) = £270m.',
            'Labour + energy + overheads = 50 + 24 + 40 = £114m, which is 114 / 300 = 38%.',
            'Maintenance + other = 12 + 22 = £34m.',
          ],
        },
        {
          kind: 'brainstorm',
          heading: { en: `Lever ideas`, ko: `레버 아이디어` },
          interviewer: `What levers would you pull, and in what order?`,
          candidate: `I'll go through the families. Procurement: on £90m of addressable materials, tender and renegotiate board and ink, and look at specification, such as lightweighting the board where the customer allows. Freight: improve vehicle load fill and consolidate hauliers. Indirect spend, meaning maintenance, IT, fees and travel: bring it under category management with approval rules. Energy: renegotiate contracts and fix the biggest efficiency losses in drying. Labour: lean methods and reduction of scrap and downtime to raise overall equipment effectiveness. Organisation: spans and layers in the 480 overhead staff. Footprint: consolidate one of the five plants, if the capacity analysis supports it. Automation: end-of-line palletising and finishing. I'd order them by speed and reversibility: procurement and energy first, then labour productivity and overheads, then automation and footprint, which take longer and cost more.`,
          notes: `The candidate covers the families and gives an order with a reason. A weaker answer would list ten ideas without sequence or tie them to the baseline lines.`,
        },
        {
          kind: 'maths',
          heading: { en: `Sizing the levers`, ko: `레버 규모 산정` },
          interviewer: `Let me give you some planning assumptions. Please size the levers. Materials price and spec: 6% of addressable materials. Freight: 9%. Indirect spend, meaning maintenance and other: 10%. Energy: 8%. Direct labour productivity: 8%. Overhead organisation: 15% of overhead cost. Footprint: £3.5m from one site consolidation. Automation: £4.0m. What do you get?`,
          candidate: `Let me work through them. Materials: 6 per cent of £90m is £5.4m. Freight: 9 per cent of £22m is £1.98m. Indirect spend: 10 per cent of £34m is £3.4m. Energy: 8 per cent of £24m is £1.92m. So procurement and energy together are £12.70m. Labour: 8 per cent of £50m is £4.0m. Overheads: 15 per cent of £40m is £6.0m. Footprint is £3.5m and automation £4.0m. In total that is £30.2m, which is 10.1 per cent of the £300m base. So gross ideas only just reach the bottom of the range, and that is before any risk adjustment.`,
          notes: `The candidate says each number aloud, groups the subtotals and compares the total with the target. Pause here: the key insight is that the gross total only touches the low end.`,
          exhibit: {
            title: { en: `Lever sizing (run-rate, £m)`, ko: `레버 규모 산정(연환산, 백만 파운드)` },
            headers: ['Lever', 'Base (£m)', 'Saving rate', 'Run-rate saving (£m)'],
            rows: [
              ['Materials price and spec', '90', '6%', '5.40'],
              ['Freight and logistics', '22', '9%', '1.98'],
              ['Indirect spend', '34', '10%', '3.40'],
              ['Energy', '24', '8%', '1.92'],
              ['Direct labour productivity', '50', '8%', '4.00'],
              ['Overhead organisation', '40', '15%', '6.00'],
              ['Footprint (one site)', 'n/a', 'n/a', '3.50'],
              ['Automation', 'n/a', 'n/a', '4.00'],
              ['Total', '', '', '30.20'],
            ],
            note: 'Illustrative planning assumptions supplied in the case.',
          },
          working: [
            'Materials: 0.06 x 90 = 5.40.',
            'Freight: 0.09 x 22 = 1.98.',
            'Indirect: 0.10 x (12 + 22) = 0.10 x 34 = 3.40.',
            'Energy: 0.08 x 24 = 1.92.',
            'Procurement and energy subtotal = 5.40 + 1.98 + 3.40 + 1.92 = 12.70.',
            'Labour: 0.08 x 50 = 4.00. Overheads: 0.15 x 40 = 6.00.',
            'Total = 12.70 + 4.00 + 6.00 + 3.50 + 4.00 = 30.20.',
            'Share of cost base = 30.20 / 300 = 10.07%, so about 10.1%.',
          ],
        },
        {
          kind: 'maths',
          heading: { en: `Risk adjustment and cost to achieve`, ko: `위험 조정과 실현 비용` },
          interviewer: `The programme office applies these delivery confidence levels: procurement and energy 90%, labour 85%, overheads 70%, footprint 60%, automation 50%. One-off costs to achieve: procurement and energy £2.0m, labour £2.0m, overheads £6.0m, footprint £7.0m, automation £10.0m. What does that tell you?`,
          candidate: `Let me risk-adjust first. Procurement and energy: 90 per cent of £12.70m is £11.43m. Labour: 85 per cent of £4.0m is £3.4m. Overheads: 70 per cent of £6.0m is £4.2m. Footprint: 60 per cent of £3.5m is £2.1m. Automation: 50 per cent of £4.0m is £2.0m. That totals £23.13m, or about 7.7 per cent of the cost base, so we are below the target even at the bottom of the range. The ratio of risk-adjusted to gross is about 77 per cent, so to land £30m I need roughly £39m of gross ideas. That is about 13 per cent of the cost base. On cost to achieve, the total is £27.0m, against gross run-rate savings of £30.2m, so payback on a full run-rate basis is about 11 months, but the large, slow items are footprint and automation, which cost £17m and deliver only £7.5m a year.`,
          notes: `The strong point is the gross-up: a programme needs a pipeline larger than the target. The second insight is that cost to achieve is concentrated in the slowest levers.`,
          working: [
            'Procurement and energy: 0.90 x 12.70 = 11.43.',
            'Labour: 0.85 x 4.00 = 3.40.',
            'Overheads: 0.70 x 6.00 = 4.20.',
            'Footprint: 0.60 x 3.50 = 2.10.',
            'Automation: 0.50 x 4.00 = 2.00.',
            'Risk-adjusted total = 11.43 + 3.40 + 4.20 + 2.10 + 2.00 = 23.13. As a share of 300: 7.71%.',
            'Realisation ratio = 23.13 / 30.20 = 0.7659. Gross needed for £30m = 30 / 0.7659 = 39.2, so about £39m.',
            'Cost to achieve = 2.0 + 2.0 + 6.0 + 7.0 + 10.0 = 27.0.',
            'Payback at full run-rate = 27.0 / 30.2 = 0.894 years, which is 10.7 months, so about 11 months.',
            'Footprint plus automation: cost 7.0 + 10.0 = 17.0; savings 3.5 + 4.0 = 7.5 a year.',
            'Rounding is done only at the end.',
          ],
        },
        {
          kind: 'analysis',
          heading: { en: `Cost versus capability, and what to add`, ko: `비용 대 역량, 그리고 추가할 것` },
          interviewer: `So the identified savings do not reach the target. What would you do?`,
          candidate: `Three things. First, widen the pipeline to about £39m of gross ideas. Candidates are a deeper look at materials specification, scrap reduction (which also lowers materials cost), and a second look at overhead spans. Second, look beyond cost: price and mix. If we exit loss-making customer contracts or reprice them, profit improves without cutting capability. Third, protect what the customer sees. I would not cut maintenance in the plants broadly, because unplanned downtime hits delivery and raises cost. I'd target the buying of maintenance spares, not the maintenance hours. I'd also tell the board that 15 per cent is not credible without a site closure and automation, and show the trade-off between the size of the prize and the risk and cost to achieve.`,
          notes: `The candidate does not force the number. They say the target is hard, explain the gap and offer options. Cutting maintenance hours is a classic trap that pushes cost up later.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation`, ko: `권고` },
          interviewer: `The CEO walks in and asks for your recommendation in one minute.`,
          candidate: `My recommendation is to commit to a 10 per cent target, £30m run-rate in 24 months, and to build a pipeline of about £39m to protect it. Gross ideas today are £30.2m, but risk-adjusted they are £23.1m, so we need more. Start with procurement, energy and indirect spend, which are about £12.7m, cost only £2m to achieve and can land within a year. Follow with labour productivity and overhead organisation, worth £10m. Decide on the site consolidation and automation, which cost £17m for £7.5m a year, once we have the capacity analysis. Protect quality, delivery and maintenance. Every initiative needs a named owner, a finance-signed baseline and its budget removed once committed. The main risks are overhead savings that return as contractors, and energy prices that offset what we save. My next step would be to validate the baseline with finance and start the materials tender.`,
          notes: `Answer first, three supporting points, then risks and a next step. Numbers match the earlier working, which builds trust.`,
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: `Tamar Logistics: procurement savings`, ko: `타마르 로지스틱스: 구매 절감` },
      format: 'interviewer-led',
      level: 'consultant',
      minutes: 25,
      summaryKo: `핵심은 총지출 2.1억 파운드가 아니라 대응 가능 지출 1.66억 파운드에 절감률을 적용해 연환산 12.2m 파운드(총지출 대비 5.8%)를 산정하고, 1년차 예산에는 당해연도 5.5m 파운드(순 3.1m 파운드)를 반영해야 한다는 점입니다.`,
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The situation`, ko: `상황` },
          interviewer: `Tamar Logistics is a UK parcel carrier with £600m of revenue. Third-party spend is £210m a year. The CFO believes procurement could save a lot and wants a view she can put in the budget for next year. I will ask you a series of questions. First: what do you need to know before you give her a number?`,
          candidate: `I'd want to know what counts as addressable spend, because a saving percentage only applies to spend the company can actually change. I'd also ask for spend by category, which contracts are locked and for how long, the timeline of any new contracts, and how finance defines a saving: against last year's price, or against the budget. And I'd ask whether she wants the run-rate number or what lands in the next financial year, because those will be quite different.`,
          notes: `The candidate asks about the definition of addressable spend, contract timing and the savings definition, which are the three issues that trip people up.`,
        },
        {
          kind: 'structure',
          heading: { en: `Defining addressable spend`, ko: `대응 가능 지출 정의` },
          interviewer: `How would you decide what is addressable?`,
          candidate: `I'd go category by category and take out spend that is not addressable: tax and regulated charges, spend that is passed through to customers, spend locked in contracts that run beyond the programme window, and tiny spend where a tender would cost more than it saves. What remains is addressable. Then I'd apply a saving range to it based on the lever for each category. Within the addressable amount I'd also sort categories by risk and spend, to decide who we tender hard and with whom we work as a partner.`,
          notes: `A concise, ordered definition. Weaker candidates apply one percentage to the total spend of £210m.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Reading the spend exhibit`, ko: `지출 도표 읽기` },
          interviewer: `Here is the spend by category. What stands out, and where would you start?`,
          exhibit: {
            title: { en: `Tamar Logistics: third-party spend by category`, ko: `타마르 로지스틱스: 카테고리별 외부 지출` },
            headers: ['Category', 'Spend (£m)', 'Not addressable (£m)', 'Reason', 'Saving estimate'],
            rows: [
              ['Fuel and energy', '48', '20', 'Hedged until end of year 2', '3%'],
              ['Vehicle leasing and maintenance', '40', '8', 'Warranty-bound work', '8%'],
              ['Subcontracted last-mile drivers', '52', '0', 'None', '6%'],
              ['Packaging and consumables', '12', '0', 'None', '10%'],
              ['IT and telecoms', '18', '4', 'Licences locked in', '12%'],
              ['Property and facilities', '22', '12', 'Fixed leases', '9%'],
              ['Professional services and marketing', '10', '0', 'None', '15%'],
              ['Insurance', '8', '0', 'None', '5%'],
              ['Total', '210', '44', '', ''],
            ],
            note: 'Illustrative figures for a fictional company. Saving estimates apply to the addressable spend only.',
          },
          candidate: `Two things. First, £44m of the £210m is not addressable, so the base for savings is £166m. Second, the biggest categories by addressable spend are subcontracted drivers at £52m and vehicle leasing at £32m, so even moderate percentages there matter most. Professional services, packaging and IT have high saving rates but are smaller. I'd start with subcontracted drivers and leasing for the money, and with professional services and packaging as quick wins, because they have no lock-in and a high saving estimate.`,
          notes: `The candidate reads the exhibit for the base, the large categories and the quick wins, then gives a start point.`,
          working: [
            'Not addressable = 20 + 8 + 0 + 0 + 4 + 12 + 0 + 0 = 44.',
            'Addressable = 210 - 44 = 166.',
            'Addressable by category: fuel 28, leasing 32, drivers 52, packaging 12, IT 14, property 10, services 10, insurance 8. Sum = 166.',
          ],
        },
        {
          kind: 'maths',
          heading: { en: `Sizing the run-rate saving`, ko: `연환산 절감액 산정` },
          interviewer: `Please work out the total run-rate saving, and give it as a share of both the total and the addressable spend.`,
          candidate: `Applying each rate to the addressable spend. Fuel: 3 per cent of £28m is £0.84m. Leasing: 8 per cent of £32m is £2.56m. Drivers: 6 per cent of £52m is £3.12m. Packaging: 10 per cent of £12m is £1.2m. IT: 12 per cent of £14m is £1.68m. Property: 9 per cent of £10m is £0.9m. Professional services: 15 per cent of £10m is £1.5m. Insurance: 5 per cent of £8m is £0.4m. The total is £12.2m. That is about 5.8 per cent of total spend, and 7.3 per cent of addressable spend. So if the CFO had simply taken a flat 7 per cent of £210m she would have assumed about £14.7m, which is too high.`,
          notes: `A clean sum, followed by a comparison with the naive approach. The comparison shows why the addressable base matters.`,
          working: [
            'Fuel: 0.03 x 28 = 0.84.',
            'Leasing: 0.08 x 32 = 2.56.',
            'Drivers: 0.06 x 52 = 3.12.',
            'Packaging: 0.10 x 12 = 1.20.',
            'IT: 0.12 x 14 = 1.68.',
            'Property: 0.09 x 10 = 0.90.',
            'Professional services: 0.15 x 10 = 1.50.',
            'Insurance: 0.05 x 8 = 0.40.',
            'Total = 0.84 + 2.56 + 3.12 + 1.20 + 1.68 + 0.90 + 1.50 + 0.40 = 12.20.',
            '12.20 / 210 = 5.81%. 12.20 / 166 = 7.35%.',
            'Naive check: 0.07 x 210 = 14.7, which overstates by 14.7 - 12.2 = 2.5.',
          ],
        },
        {
          kind: 'brainstorm',
          heading: { en: `Levers for the largest category`, ko: `최대 카테고리의 레버` },
          interviewer: `Subcontracted last-mile drivers are the largest category at £52m. Which levers would you use?`,
          candidate: `I'd use all four procurement lever families. Demand: improve route planning and parcel density so fewer driver hours are needed, and reduce failed deliveries. Specification: adjust the service levels where customers do not value them, such as narrower delivery windows that raise cost. Price: tender the contracts by region, with rate cards linked to parcels delivered, not hours, and should-cost modelling for fuel, vehicle and driver pay. Supplier structure: consolidate a long tail of small contractors into a few regional partners to gain volume, but keep at least two per region so that we're not dependent on one. I'd watch the quality risk, since last-mile drivers are the customer's face.`,
          notes: `The candidate goes beyond price. Demand and specification levers often give more, and a risk is named.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Timing: in-year versus run-rate`, ko: `시기: 당해연도 대 연환산` },
          interviewer: `The CFO's financial year starts next month. Procurement estimates new contracts go live in three waves. What will the budget see in year one, and what is the net position after the £2.4m cost to achieve?`,
          exhibit: {
            title: { en: `Contract go-live waves`, ko: `계약 개시 웨이브` },
            headers: ['Wave', 'Categories', 'Run-rate saving (£m)', 'Live from start of month'],
            rows: [
              ['1', 'Professional services, packaging, insurance', '3.10', '4'],
              ['2', 'IT, property, fuel', '3.42', '7'],
              ['3', 'Leasing, subcontracted drivers', '5.68', '10'],
              ['Total', '', '12.20', ''],
            ],
            note: 'Illustrative. Savings accrue evenly from the go-live month to the end of month 12.',
          },
          candidate: `Wave 1 is live from the start of month 4, so nine months of savings in the year: three-quarters of £3.10m is £2.325m. Wave 2 is live from month 7, so six months, half of £3.42m is £1.71m. Wave 3 is live from month 10, so three months, a quarter of £5.68m is £1.42m. In-year savings are about £5.5m, against a run-rate of £12.2m. After the £2.4m of cost to achieve, the net in-year position is about £3.1m. I'd tell the CFO to budget £5.5m gross, not £12.2m, and that year two should show the full £12.2m if nothing slips.`,
          notes: `The candidate counts months carefully (live from the start of month 4 means months 4 to 12, which is nine months) and gives the CFO the number to budget.`,
          working: [
            'Wave 1: months 4 to 12 = 9 months = 9/12 = 0.75. 0.75 x 3.10 = 2.325.',
            'Wave 2: months 7 to 12 = 6 months = 0.50. 0.50 x 3.42 = 1.710.',
            'Wave 3: months 10 to 12 = 3 months = 0.25. 0.25 x 5.68 = 1.420.',
            'In-year total = 2.325 + 1.710 + 1.420 = 5.455, so about £5.5m (rounded at the end).',
            'Wave check: 3.10 + 3.42 + 5.68 = 12.20.',
            'Net in-year = 5.455 - 2.4 = 3.055, so about £3.1m.',
            'Two-year cumulative net = 5.455 + 12.2 - 2.4 = 15.255, so about £15.3m, assuming no slippage.',
            'Cost to achieve as months of run-rate saving = 2.4 / 12.2 x 12 = 2.4 months.',
          ],
        },
        {
          kind: 'analysis',
          heading: { en: `Why the number might not hold`, ko: `숫자가 유지되지 않을 수 있는 이유` },
          interviewer: `Six months later, the CFO reports that the P&L shows only half of the expected savings. What might have happened?`,
          candidate: `I'd check four things. One, the baseline: were savings measured against last year's prices, or against a budget that already assumed some improvement? Two, volume and mix: if parcel volumes rose, total spend rose even though the unit price fell, so the saving is hidden by growth. Three, leakage: managers may be buying outside the new contracts, or demand has risen because the new rates are cheap. Four, delays: a wave may have slipped, so in-year savings are lower, although run-rate is unchanged. I'd reconcile each initiative's saving as price change multiplied by actual volume, and separate price, volume and mix effects. I'd also confirm the budget was reduced when the contracts were signed.`,
          notes: `The candidate suggests a price, volume and mix split, which is how finance teams verify procurement savings.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation to the CFO`, ko: `CFO에 대한 권고` },
          interviewer: `Summarise for the CFO.`,
          candidate: `Procurement can deliver about £12.2m a year, or 5.8 per cent of the £210m spend, once all contracts are live. That is 7.3 per cent of the £166m we can actually change. For next year's budget, use £5.5m gross, or £3.1m after the £2.4m of one-off costs, because contracts go live in three waves across the year. Start with drivers and leasing for the size, and professional services and packaging for speed. To make it stick, remove the budget as each contract is signed, measure savings as price change times actual volume, and review leakage monthly. The main risks are volume growth hiding savings and supplier quality in last-mile delivery. Next step: confirm the lock-in dates on the £44m we have treated as not addressable.`,
          notes: `The answer is first, then the number to budget, the order of work, delivery controls and risks. It gives the CFO what she asked for: a number for the budget.`,
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q01',
      q: `What is addressable spend, and why does it matter when you size procurement savings?`,
      qKo: `대응 가능 지출이란 무엇이며, 구매 절감 규모를 산정할 때 왜 중요합니까?`,
      level: 'consultant',
      answer: `Addressable spend is the part of total third-party spend where the company has a real choice to change supplier, price, specification or volume within the programme window. It matters because savings percentages only apply to that part.

Spend is not addressable if it is a tax or regulated charge, a cost passed through to a customer, locked into a contract that outlasts the programme, or too small to justify a tender. Some teams also exclude spend where there is only one possible supplier, though it may still be open to demand and specification levers.

If you apply a 7 per cent saving to a £210m total when only £166m is addressable, you overstate the saving by about £2.5m, and the client will find out when the budget is missed. I would build addressable spend category by category with procurement and finance, and note the date each locked contract ends, because spend can become addressable later.`,
      strongIncludes: [
        `Defines it as spend the client can actually change in the window`,
        `Lists exclusions: regulated, pass-through, locked, tiny`,
        `Applies savings rates to the addressable base only`,
        `Notes that lock-ins expire, so the base grows over time`,
      ],
      summaryKo: `프로그램 기간 안에 공급업체, 가격, 사양, 물량을 실제로 바꿀 수 있는 외부 지출입니다. 절감률은 이 부분에만 적용합니다. 세금, 규제 요금, 고객에게 전가되는 비용, 장기 계약, 소액 지출을 제외하며, 잠금이 풀리는 날짜도 함께 관리합니다.`,
    },
    {
      id: 'q02',
      q: `Why does the split between fixed and variable cost matter when a client wants to cut costs by 10 per cent?`,
      qKo: `고객이 비용을 10% 줄이려 할 때 고정비와 변동비의 구분이 왜 중요합니까?`,
      level: 'consultant',
      answer: `It tells you what kind of action is needed and how fast the saving can arrive. Variable costs move with volume, so they can fall through price, usage or specification changes without structural decisions. Fixed costs do not move with volume in the short term, so cutting them needs a decision, such as closing a site, removing a layer or ending a contract.

It also affects risk. If volume falls, variable costs fall by themselves, and a target set on total cost can look achieved without any real action. If volume rises, the opposite happens. So I would set targets per unit or as a share of revenue as well as in pounds.

Finally, many costs are semi-fixed: they step up at a threshold, such as one more supervisor per extra shift. I would ask what volume change is assumed and at what point costs step, so the baseline is not distorted by the volume forecast.`,
      strongIncludes: [
        `Links fixed costs to structural decisions and variable to price or usage`,
        `Notes volume changes can mask or hide true savings`,
        `Mentions semi-fixed or stepped costs`,
        `Suggests unit-based targets, not only pounds`,
      ],
      summaryKo: `필요한 조치의 종류와 절감이 나타나는 속도를 알려 주기 때문입니다. 변동비는 가격·사용량·사양으로 줄이고, 고정비는 사업장 폐쇄나 계층 축소 같은 결정이 필요합니다. 물량 변화가 목표 달성을 가리지 않도록 단위당이나 매출 비중으로도 목표를 둡니다.`,
    },
    {
      id: 'q03',
      q: `A client says a programme will save £10m. What do you ask before you accept that number?`,
      qKo: `고객이 프로그램으로 1,000만 파운드를 절감한다고 말합니다. 그 숫자를 받아들이기 전에 무엇을 묻겠습니까?`,
      level: 'consultant',
      answer: `I would ask five questions, because "£10m" can mean very different things.

First, is it run-rate or in-year? Run-rate is the annual saving once everything is live. In-year is what lands in the financial year, which is lower if levers start part-way through. Second, is it gross or net of the cost to achieve? Third, against what baseline: last year's actuals, the budget, or a forecast that assumes inflation? Fourth, how confident is the number? Has it been risk-adjusted by lever, and has someone in finance validated it? Fifth, is it a real reduction versus last year, or cost avoidance, such as a price rise that was prevented?

If the answers are vague, I would restate the number in the form finance can track: run-rate, in-year phasing, one-off cost, and the budget line that will fall. That gives the client one language for the whole programme.`,
      strongIncludes: [
        `Separates run-rate from in-year savings`,
        `Asks for gross versus net of cost to achieve`,
        `Questions the baseline and the confidence level`,
        `Distinguishes real reduction from cost avoidance`,
      ],
      summaryKo: `연환산인지 당해연도인지, 총액인지 실현 비용을 뺀 순액인지, 기준이 전년 실적인지 예산인지, 레버별 위험 조정과 재무 검증이 있는지, 실제 감소인지 비용 회피인지를 묻습니다. 답이 모호하면 재무가 추적할 수 있는 형태로 숫자를 다시 정리합니다.`,
    },
    {
      id: 'q04',
      q: `Walk me through the main procurement levers and the order you would use them.`,
      qKo: `주요 구매 레버와 사용하는 순서를 설명해 보십시오.`,
      level: 'consultant',
      answer: `I would use four lever families, in order of how little they disturb the business: demand, specification, price and supplier structure.

Demand management asks whether we need to buy this at all, or this much. It means approval rules, stopping low-value purchases and better forecasting, and it often gives large savings with no supplier negotiation. Specification asks whether a cheaper but adequate version exists: standard items, lower grades where users cannot tell, simpler services. Price is the familiar lever: tendering, negotiation, should-cost analysis and index-linked pricing. Supplier structure covers consolidation to gain volume, or adding a second source to create competition.

The order matters because price negotiation on the wrong specification or demand level locks in waste. A supplier will happily give 5 per cent off a product you did not need. I would also match tactics to category risk: tender hard where supply risk is low, and partner where it is high.`,
      strongIncludes: [
        `Names demand, specification, price and supplier structure`,
        `Explains why demand and specification come before price`,
        `Links tactics to category risk`,
        `Gives a short example for at least one lever`,
      ],
      summaryKo: `사업에 주는 타격이 작은 순서로 수요, 사양, 가격, 공급업체 구조의 네 가지를 씁니다. 잘못된 사양이나 수요 위에서 가격을 협상하면 낭비가 고정되기 때문에 가격은 뒤입니다. 카테고리의 공급 리스크에 따라 입찰과 협력을 나눕니다.`,
    },
    {
      id: 'q05',
      q: `What is zero-based budgeting, and is it just a way to cut budgets?`,
      qKo: `제로베이스 예산이란 무엇이며, 단순한 예산 삭감 수단입니까?`,
      level: 'consultant',
      answer: `No. Zero-based budgeting (ZBB) is a discipline where every budget line is justified from zero each cycle, rather than rolled forward from last year with a percentage change. Managers state what activities they need, at what level and why, and the organisation funds them in order of value.

Cuts are a common result, not the definition. The method also builds ownership, because each line has a named manager, and it shifts the view from accounts to activities, which shows duplication.

It suits discretionary, widely spread costs: marketing, travel, professional services, central functions. It is a poor fit for costs driven by assets, contracts or regulation, where there is little to rebuild. Its limits are effort, gaming (padded minimum levels), short-term bias against investment, and fatigue when repeated each year. For ZBB to last, the agreed budget must actually be removed, and controls must stop costs drifting back.`,
      strongIncludes: [
        `Defines ZBB as justification from zero, not a flat cut`,
        `Says where it works and where it does not`,
        `Names at least two limits, such as effort and gaming`,
        `Links it to ownership and budget removal`,
      ],
      summaryKo: `아닙니다. 매 주기 모든 예산 항목을 0에서 정당화하고 가치 순으로 자금을 배정하는 규율입니다. 삭감은 결과일 뿐 정의가 아니며 책임자 지정과 활동 단위 시각이 효과입니다. 재량 비용에 맞고, 업무량·부풀리기·단기 편향·피로감이 한계이며 예산 삭감 없이는 지속되지 않습니다.`,
    },
    {
      id: 'q06',
      q: `A benchmark says your client's HR cost per employee is 25 per cent above the peer median. What do you do?`,
      qKo: `벤치마크에서 고객의 직원당 HR 비용이 동종업계 중앙값보다 25% 높다고 나옵니다. 어떻게 하겠습니까?`,
      level: 'consultant',
      answer: `I treat it as a hypothesis, not a saving. A 25 per cent gap is a reason to look, and I would check four things before making any claim.

First, definitions. Does the peer figure include recruitment, training and payroll, as ours does? A different boundary can create a gap on its own. Second, mix and scale. A company with many small sites, a high share of specialist staff or heavy regulation needs more HR support per head than a peer with large uniform sites. Third, the peer set: how many peers, how recent, and are they really comparable? Fourth, outcomes. If our HR costs more but hiring is faster and attrition is lower, the gap may be a good investment.

If the gap survives these checks, I would break the cost into drivers (headcount, pay, outsourced services, systems) and look for the specific reasons, such as duplicated processes across business units. Then I would size a realistic part of the gap, never the whole gap.`,
      strongIncludes: [
        `Treats the gap as a hypothesis to test`,
        `Checks definitions, mix, scale and peer quality`,
        `Pairs cost with an outcome measure`,
        `Breaks the gap into drivers before sizing`,
      ],
      summaryKo: `절감이 아니라 가설로 다룹니다. 정의(채용·교육·급여 포함 여부), 믹스와 규모, 비교 대상 집단의 질, 성과(채용 속도, 이직률)를 확인합니다. 격차가 남으면 비용 동인으로 분해해 원인을 찾고 격차 전체가 아닌 현실적인 일부만 산정합니다.`,
    },
    {
      id: 'q07',
      q: `A function has 1,250 non-managers reporting to 250 managers. The target average span is 7. How many managers does that imply and what is the saving at £75,000 loaded cost each? What would worry you?`,
      qKo: `한 조직에서 관리자 250명이 비관리자 1,250명을 관리합니다. 목표 평균 스팬이 7이면 필요한 관리자는 몇 명이며, 1인당 7.5만 파운드의 절감액은 얼마입니까? 무엇을 우려하겠습니까?`,
      level: 'senior-consultant',
      answer: `The current average span is 1,250 divided by 250, which is 5.0. At a span of 7, the same 1,250 people need 1,250 divided by 7 managers, which is 178.6, so about 179. That is 71 fewer managers (250 minus 179). At £75,000 each, the saving is about £5.3m (71 times £75,000 is £5,325,000).

This is a first-pass number, and I would say what worries me. The calculation ignores the managers who manage other managers, so it is an upper bound at the first layer. It assumes all work types support a span of 7, but complex or regulated work, or teams that are geographically spread, may need narrow spans. Some managers also do hands-on work, so removing them removes capacity as well as supervision.

I would also check the cost to achieve (redundancy, regrading), the effect on decision speed and career paths, and whether a few narrow-span teams are the real problem. I would segment by type of work before applying a target.`,
      strongIncludes: [
        `Calculates the current span of 5.0 and target managers of about 179`,
        `Gets the saving of about £5.3m`,
        `Notes it ignores multi-layer effects and is an upper bound`,
        `Mentions work type, cost to achieve and capacity`,
      ],
      summaryKo: `현재 스팬은 5.0이고 스팬 7이면 약 179명, 즉 71명 감소하며 절감은 약 5.3m 파운드입니다. 다만 다층 효과를 무시한 상한선이며, 업무 유형, 직접 수행하는 관리자의 역량 손실, 실현 비용, 의사결정 속도와 경력 경로를 점검해야 합니다.`,
    },
    {
      id: 'q08',
      q: `When would you advise a client not to cut a cost, even though a benchmark says it is high?`,
      qKo: `벤치마크상 비용이 높더라도 줄이지 말라고 조언하는 경우는 언제입니까?`,
      level: 'senior-consultant',
      answer: `I would advise against it when the cost buys something that drives revenue or protects the licence to operate, and the benchmark does not account for it.

Four situations. First, the cost builds a source of advantage the customer values, such as service levels or product quality that justify a premium price. Cutting it risks more revenue than it saves. Second, it is a safety, compliance or regulatory cost; cutting it risks fines or harm. Third, it is an investment that pays back beyond the planning horizon, such as maintenance, training or systems. Cutting it flatters this year and hurts the next. Fourth, the cost is high for a good reason, such as a different business model or mix.

I would test each cost with three questions: what would the customer notice, is the cut reversible, and what happens to revenue and to the best people, who tend to leave first? If the answers are bad, I would look for savings elsewhere or improve the efficiency of the cost, not its level.`,
      strongIncludes: [
        `Names revenue-driving, compliance and long-term investment costs`,
        `Challenges the benchmark itself`,
        `Uses customer visibility and reversibility as tests`,
        `Mentions the risk of losing the best people`,
      ],
      summaryKo: `매출을 만들거나 영업 허가를 지키는 비용이고 벤치마크가 이를 반영하지 못할 때입니다. 고객이 가치를 두는 서비스·품질, 안전·컴플라이언스, 투자 성격의 비용(유지보수, 교육, 시스템), 사업 모델 차이로 높은 비용이 해당합니다. 고객이 알아차리는가, 되돌릴 수 있는가, 핵심 인재 이탈이 있는가로 점검합니다.`,
    },
    {
      id: 'q09',
      q: `Why do savings leak, and how would you design the programme to prevent it?`,
      qKo: `절감 효과는 왜 새어 나가며, 이를 막으려면 프로그램을 어떻게 설계하겠습니까?`,
      level: 'senior-consultant',
      answer: `Savings leak mostly because the money is never taken out of a budget, or because cost reappears in another form.

The main causes are: the budget line is left in place, so the money is spent elsewhere; headcount reductions replaced by contractors; volume, price or mix changes that swamp the saving; a soft baseline that was going to be underspent anyway; double counting between initiatives; and fading ownership once the programme team leaves.

To prevent leakage I would do five things. Remove the budget as soon as a saving is committed, with finance sign-off. Give each initiative a named line owner, with the saving in their targets. Track through a staged pipeline from idea to delivered-in-the-ledger, and report conversion between stages. Add controls on hiring, purchase orders and contract management, so that new spend needs approval. Finally, review at monthly, then quarterly intervals, and re-baseline after a year, so a recovered cost is noticed. Incentives matter: if managers are rewarded for budget size, costs will return.`,
      strongIncludes: [
        `Names budget not removed as the main cause`,
        `Lists reappearance elsewhere, such as contractors`,
        `Proposes named owners and finance sign-off`,
        `Describes pipeline tracking and spend controls`,
        `Mentions incentives`,
      ],
      summaryKo: `주된 원인은 예산에서 돈을 빼지 않은 것과 비용이 다른 형태로 다시 나타나는 것입니다. 확정 즉시 재무 승인으로 예산을 삭감하고, 라인 책임자를 지정하고, 단계별 파이프라인으로 추적하고, 채용·구매·계약을 통제하고, 정기 검토와 재기준선을 둡니다. 인센티브도 함께 점검합니다.`,
    },
    {
      id: 'q10',
      q: `A client has annual revenue of £365m and wants to cut debtor days from 60 to 50. How much cash would that release, and is it a saving?`,
      qKo: `고객의 연 매출이 3.65억 파운드이고 매출채권 회수일을 60일에서 50일로 줄이려 합니다. 현금은 얼마나 늘며, 절감입니까?`,
      level: 'senior-consultant',
      answer: `It would release about £10m of cash, once. It is not a recurring saving and should not be reported as a profit improvement.

The working is simple. Revenue of £365m a year is £1m a day. Debtors at 60 days are £60m; at 50 days they are £50m. The difference is £10m of cash that stops being tied up in receivables. It is a one-off release of cash, and it reduces borrowing, so there is a small interest saving: at 6 per cent on £10m that is £0.6m a year.

Two cautions. First, the target must be achievable. Faster collection means chasing customers, improving invoicing accuracy and perhaps offering early-payment discounts, and these have a cost. If the biggest customers are large retailers who set their own payment terms, the 10 days may not be available. Second, do not mix it with the cost programme total. Present working capital separately, as cash, with its own owner.`,
      strongIncludes: [
        `Calculates £1m a day and the £10m release`,
        `Says it is one-off cash, not a recurring saving`,
        `Mentions the small interest effect`,
        `Notes the customers' bargaining power and the cost of faster collection`,
      ],
      summaryKo: `하루 매출이 100만 파운드이므로 약 1,000만 파운드의 현금이 한 번 확보되며, 반복되는 절감이 아니므로 이익 개선으로 보고하면 안 됩니다. 차입 감소로 이자 약 0.6m 파운드(6% 가정)가 생기며, 대형 고객의 지급 조건 때문에 달성 가능성도 점검합니다. 비용 프로그램 총액과 분리합니다.`,
    },
    {
      id: 'q11',
      q: `A project has £8m of cost to achieve. It saves £2m in year one and £5m a year after that. What is the payback period?`,
      qKo: `실현 비용이 800만 파운드인 프로젝트가 첫해에 200만 파운드, 이후 매년 500만 파운드를 절감합니다. 투자회수기간은 얼마입니까?`,
      level: 'senior-consultant',
      answer: `Payback is 2.2 years. Cumulative position: at the start it is minus £8m. After year one it is minus £6m (minus £8m plus £2m). After year two it is minus £1m (minus £6m plus £5m). In year three, the remaining £1m is recovered at £5m a year, which takes 0.2 of a year. So payback is 2 years plus 0.2, or 2.2 years.

I would state the assumptions: that the cost is all spent up front, that savings arrive evenly across each year and that the £5m is sustained. If the cost to achieve is spread over two years, payback is later than it looks on a simple basis.

I would also mention that payback ignores the time value of money and savings after the payback date. For a larger investment, such as a site consolidation or automation line, I would also show net present value or internal rate of return, and test the sensitivity if savings are 20 per cent lower. A project with a 2.2 year payback and a risk of slippage can look worse than a smaller project that pays back within the year.`,
      strongIncludes: [
        `Builds cumulative cash by year and reaches 2.2 years`,
        `States assumptions about timing of cost and savings`,
        `Notes payback ignores time value and later savings`,
        `Suggests a sensitivity test`,
      ],
      summaryKo: `2.2년입니다. 누적은 1년 후 -600만, 2년 후 -100만 파운드이고, 3년차에 남은 100만 파운드를 연 500만 파운드로 회수하므로 0.2년이 추가됩니다. 비용이 선지출이고 절감이 균등하게 지속된다는 가정을 밝히고, 큰 투자는 NPV·IRR과 20% 하락 민감도도 제시합니다.`,
    },
    {
      id: 'q12',
      q: `Your client buys a key component from a single supplier, and the supplier has refused to cut its price. What are your options?`,
      qKo: `고객이 핵심 부품을 단일 공급업체에서 사는데 공급업체가 가격 인하를 거부합니다. 선택지는 무엇입니까?`,
      level: 'senior-consultant',
      answer: `I would start by understanding the supplier's power and ours, then use levers that change the balance, in order of risk.

First, specification and demand. Can we redesign the component, standardise it across products, or reduce usage? These do not need the supplier's agreement. Second, information. Build a should-cost model from materials, labour, overheads and a fair margin, so negotiation is based on facts. Third, give-and-get. Offer longer contracts, higher volumes, faster payment or forecast sharing in exchange for lower price or index-linked pricing. Fourth, create an alternative. Qualify a second source, even for 20 to 30 per cent of volume, which takes time and has a qualification cost, but changes the negotiation. Fifth, work on cost jointly with the supplier, looking at design for manufacture and logistics, instead of a straight price demand.

I would avoid threats we cannot carry out. If the component is critical and switching takes a year, the real answer may be security of supply first and price second.`,
      strongIncludes: [
        `Starts with supplier and buyer power`,
        `Uses spec and demand levers first`,
        `Proposes should-cost and give-and-get`,
        `Includes qualifying a second source with its cost and timing`,
      ],
      summaryKo: `공급업체와 구매자의 협상력을 먼저 이해하고 위험이 낮은 순서로 씁니다. 사양·수요 조정, 적정원가 모델, 장기 계약이나 빠른 결제 같은 교환 조건, 물량 20~30% 수준의 제2 공급원 인증, 공급업체와의 공동 원가 개선입니다. 실행할 수 없는 위협은 피합니다.`,
    },
    {
      id: 'q13',
      q: `Give me examples of costs a client cannot control in a two-year cost programme, and say how you would treat them in the baseline.`,
      qKo: `2년 비용 프로그램에서 고객이 통제할 수 없는 비용의 예를 들고, 기준선에서 어떻게 다루겠는지 설명해 보십시오.`,
      level: 'consultant',
      answer: `Uncontrollable costs are those management cannot change within the planning period. Examples are business rates, statutory charges such as employer National Insurance, the apprenticeship levy, a contracted pension deficit payment, depreciation on assets already bought, and spend locked into long contracts, such as a hedged energy price until a fixed date.

I would treat them in three ways. First, show them in the baseline, so it reconciles to the accounts and nobody thinks they are missing. Second, tag them as not controllable and take them out of the base to which savings rates are applied. A 10 per cent target on the total cost base is really a much higher percentage of the controllable part. Third, keep a list with dates. Some become controllable later, such as a contract ending in month 20, and some can be influenced even if not controlled, such as appealing a rates valuation.

I would tell the client the effect: if 30 per cent of costs are uncontrollable, a 10 per cent total target is a 14 per cent target on the rest.`,
      strongIncludes: [
        `Gives at least three concrete UK-relevant examples`,
        `Keeps them in the baseline but excludes them from the savings base`,
        `Translates the target into a percentage of the controllable base`,
        `Tracks dates when they become controllable`,
      ],
      summaryKo: `사업용 부동산세, 고용주 국민보험, 도제 부담금, 약정된 연금 부족분 납부, 이미 취득한 자산의 감가상각, 헤지된 에너지 가격 같은 장기 계약이 해당합니다. 기준선에는 표시하되 절감률 적용 기반에서는 제외하고, 통제 가능해지는 날짜를 관리합니다. 비용의 30%가 통제 불가이면 총 10% 목표는 나머지의 약 14%입니다.`,
    },
    {
      id: 'q14',
      q: `A client wants to automate a back-office process to cut costs. How do you decide whether it is a good idea?`,
      qKo: `고객이 비용 절감을 위해 백오피스 프로세스를 자동화하려 합니다. 좋은 아이디어인지 어떻게 판단합니까?`,
      level: 'senior-consultant',
      answer: `I would not decide on the technology. I would first look at the process, then the economics.

Process first: is it stable, high-volume and rule-based, and is it already as simple as it can be? Automating a messy process makes errors faster and hard-codes bad habits. Often, simplifying the process removes a third of the work before any tool is bought. Economics second: take the current cost (people time, errors, delays), estimate the automatable share, and compare the saving with the one-off cost (build, licences, change) and the run cost (maintenance, support, licences). Include the cost of exceptions that still need people.

Then three checks. Is the saving real? Time freed across many people rarely becomes a saving unless headcount or contractor spend falls, or the work is redeployed to something valuable. Is the volume stable, or will a system change soon make the automation obsolete? And what is the risk: control, audit trail and customer impact.

I would pilot on one process, measure the actual saving, and then scale.`,
      strongIncludes: [
        `Fixes or simplifies the process before automating`,
        `Compares saving with build and run costs`,
        `Challenges whether freed time becomes cash`,
        `Suggests a pilot and measurement`,
      ],
      summaryKo: `기술이 아니라 프로세스와 경제성을 먼저 봅니다. 안정적이고 규칙 기반의 대량 업무인지, 먼저 단순화할 수 있는지, 구축·운영 비용 대비 절감과 예외 처리 비용이 어떤지 비교합니다. 절감된 시간이 실제로 현금이 되는지, 물량이 안정적인지, 통제 리스크가 있는지 점검한 뒤 하나의 프로세스에서 시범 운영합니다.`,
    },
    {
      id: 'q15',
      q: `A board wants a flat 15 per cent cut across every department. How do you respond?`,
      qKo: `이사회가 모든 부서에 일률 15% 삭감을 원합니다. 어떻게 대응하겠습니까?`,
      level: 'manager',
      answer: `I would say a flat cut is quick and looks fair, but it is rarely the best way to reach the number, and I would offer an alternative the board can still support.

The problems with a flat cut: it penalises well-run teams and rewards padded ones, it ignores the link between spend and revenue, it creates gaming (managers inflate baselines before the cut), and it tends to cut visible, reversible costs, such as training and travel, not structural ones. It can also damage the functions the strategy depends on.

It is acceptable in one situation: a short, severe cash crisis where speed beats precision. Otherwise I would propose a differentiated approach. Use the baseline and benchmarks to set a different target per area: higher where spend is high relative to value, lower where capability drives growth. Keep a central pool that is invested in a few priorities. Keep the total at 15 per cent, so that the board gets its number, but reached through targeted choices.

I would also warn about the delivery side: a 15 per cent target on total cost may be a much higher figure on the controllable base, so I would show that arithmetic.`,
      strongIncludes: [
        `Explains clearly why flat cuts are inefficient and gameable`,
        `Concedes when flat cuts are acceptable`,
        `Offers a differentiated alternative that keeps the total`,
        `Notes the effect on the controllable base`,
      ],
      summaryKo: `일률 삭감은 빠르고 공정해 보이지만 잘 운영하는 팀에 불이익을 주고 부풀리기를 유발하며, 구조적 비용 대신 눈에 보이는 비용을 줄이게 됩니다. 단기 현금 위기에서는 허용됩니다. 그 외에는 총 15%를 유지하되 기준선과 벤치마크로 영역별 목표를 차등하고, 통제 가능 기반 기준으로는 더 높은 비율임을 보여 줍니다.`,
    },
    {
      id: 'q16',
      q: `A client ran zero-based budgeting and cut 20 per cent of overhead in year one. Two years later, costs are back to the old level. Diagnose it.`,
      qKo: `고객이 제로베이스 예산으로 첫해에 간접비 20%를 줄였지만 2년 후 원래 수준으로 돌아갔습니다. 원인을 진단해 보십시오.`,
      level: 'manager',
      answer: `The likely story is that ZBB reset the budget, but nothing held it there. I would test five causes.

First, controls. Were hiring approvals, purchase order rules and contract controls kept? Without them, the budget becomes a ceiling that everyone tries to raise. Second, ownership. Did the savings sit with named managers whose targets and bonuses depend on them, or with a programme team that disbanded? Third, the nature of the cuts. If the savings came from deferring things (training, maintenance, hiring), the need returned and the cost came back. Fourth, displacement: costs moved to other budgets, to contractors or to capital expenditure, so the total did not fall. Fifth, growth: a new business line or acquisition added cost, and nobody re-based the budget.

The fix is to treat ZBB as a cycle, not an event: a light annual review, a deep review every three years or so, spend visible by activity in monthly reporting, and a clear rule that new spend must be funded from within or approved at the right level. I would first quantify which of the causes explains the rebound, by comparing activity-level cost over time.`,
      strongIncludes: [
        `Identifies weak controls and unclear ownership`,
        `Tests whether cuts were deferrals or genuine reductions`,
        `Checks for displacement to contractors or capex`,
        `Proposes a cycle with light and deep reviews`,
        `Suggests quantifying causes with activity-level data`,
      ],
      summaryKo: `ZBB로 예산은 재설정했지만 그 수준을 유지할 장치가 없었던 것으로 보입니다. 통제(채용·구매·계약 승인), 책임자와 인센티브, 지연에 불과한 삭감, 계약직·자본적 지출로의 이전, 성장에 따른 재기준선 부재를 점검합니다. ZBB를 일회성이 아닌 주기로 운영하고 원인별 규모를 활동 단위 데이터로 확인합니다.`,
    },
    {
      id: 'q17',
      q: `A client has 8 per cent operating margin and a 30 per cent contribution margin. It is considering a 1 per cent price rise. How much would volume have to fall for the rise to be a mistake, and how does this compare with a 1 per cent cost cut?`,
      qKo: `고객의 영업이익률이 8%이고 공헌이익률이 30%입니다. 가격을 1% 올리려 합니다. 물량이 얼마나 줄면 실수이며, 비용 1% 절감과 어떻게 비교됩니까?`,
      level: 'manager',
      answer: `Use £100m of revenue as a base. A 1 per cent price rise adds £1m of profit if volume holds. Profit is £8m, so that is a 12.5 per cent rise in profit. A 1 per cent cut in total cost (£92m) adds £0.92m, so the price rise is slightly better if volume is stable, and it needs no spending on delivery.

The break-even volume loss: contribution per unit before is 30 (per £100 of sales). After a 1 per cent price rise it is 31, since costs per unit are unchanged. To keep profit the same, volume must satisfy 31 times V-new equals 30 times V-old, so V-new is 96.8 per cent of V-old. The break-even volume loss is therefore about 3.2 per cent. If a 1 per cent price rise would lose more than 3.2 per cent of volume (a price elasticity worse than about minus 3.2), it destroys profit.

I would caveat this. Elasticity differs by customer and product, so I would test price rises by segment. Cost cuts are also controllable, while price depends on customers and competitors. The best answer is usually both, in a sequence the business can manage.`,
      strongIncludes: [
        `Computes £1m from price against £0.92m from cost`,
        `Derives the break-even volume loss of about 3.2%`,
        `Interprets the result as an elasticity threshold`,
        `Notes segment differences and the uncertainty of price response`,
      ],
      summaryKo: `매출 100m 파운드 기준으로 가격 1% 인상은 물량 유지 시 이익 1m 파운드이고, 총비용 1% 절감은 0.92m 파운드입니다. 손익분기 물량 감소는 약 3.2%이며 이를 넘으면 가격 인상이 이익을 해칩니다. 탄력성은 고객 세그먼트별로 다르므로 검증하고, 대개는 둘 다 병행합니다.`,
    },
    {
      id: 'q18',
      q: `You are asked to design the governance of a £40m cost programme across six business units. What does it look like?`,
      qKo: `6개 사업부에 걸친 4,000만 파운드 규모의 비용 프로그램의 거버넌스를 설계해야 합니다. 어떤 모습입니까?`,
      level: 'manager',
      answer: `I would design for ownership, truth and speed of decision. Governance has four parts.

People. A sponsor at executive level, usually the CEO or CFO, who chairs a monthly steering group. A small programme office that tracks, challenges and reports but does not own savings. Each initiative has a named business owner, with the saving in their targets, and a finance partner who signs off the baseline and the delivered saving.

Process. A staged pipeline (idea, validated, committed, in the budget, delivered), with clear criteria for each gate, so that the same initiative is not counted twice. Savings are only counted as delivered when finance can see them in the ledger. Budget is removed when an initiative is committed.

Rhythm. Weekly tracking within business units, monthly steering with a single dashboard showing pipeline value, risk-adjusted value, delivered value and cost to achieve, and a quarterly review of what has leaked.

Rules. Trade-offs between units go to the steering group. Protected areas (safety, quality, compliance) are named. New spend above a threshold needs approval. I would keep the structure light: governance that is heavier than the programme will be bypassed.`,
      strongIncludes: [
        `Separates programme office tracking from line ownership`,
        `Includes finance sign-off and budget removal`,
        `Describes a staged pipeline and a single dashboard`,
        `Sets rules on protected areas and new spend`,
        `Warns against over-heavy governance`,
      ],
      summaryKo: `책임, 사실, 의사결정 속도를 위해 인력, 프로세스, 리듬, 규칙의 네 부분으로 설계합니다. 경영진 스폰서와 월간 운영위원회, 추적만 하는 소규모 PMO, 절감을 목표로 가진 사업 책임자와 재무 파트너, 단계별 파이프라인, 확정 시 예산 삭감, 단일 대시보드, 보호 영역과 신규 지출 승인 규칙을 둡니다. 구조는 가볍게 유지합니다.`,
    },
  ],
  mistakes: [
    { en: `Applying a saving percentage to total spend instead of addressable spend, which overstates the prize.`, ko: `목표 대상, 시한, 제외 항목을 묻지 않고 레버부터 나열합니다.` },
    { en: `Quoting a run-rate saving as if it will land in the current year, and forgetting the cost to achieve.`, ko: `연환산 절감을 올해 실현되는 금액처럼 말하고 실현 비용을 잊습니다.` },
    { en: `Listing levers before asking what the target applies to, by when, and what is off limits.`, ko: `대응 가능 지출이 아니라 총지출에 절감률을 적용해 절감 규모를 부풀립니다.` },
    { en: `Treating a benchmark gap as a saving without checking definitions, mix and outcomes.`, ko: `정의, 믹스, 성과를 확인하지 않고 벤치마크 격차를 곧바로 절감으로 간주합니다.` },
    { en: `Proposing flat cuts or headcount reductions first, with no thought for capability, customers or revenue.`, ko: `역량, 고객, 매출을 고려하지 않고 일률 삭감이나 인력 감축부터 제안합니다.` },
    { en: `Counting working capital release or cost avoidance as a recurring profit saving.`, ko: `운전자본 개선이나 비용 회피를 반복되는 이익 절감으로 계산합니다.` },
    { en: `Ignoring delivery: no owner, no budget removal, no tracking, so savings leak back.`, ko: `실행을 간과합니다. 책임자, 예산 삭감, 추적이 없으면 절감 효과가 도로 새어 나갑니다.` },
    { en: `Doing the maths silently and giving only the answer, so the interviewer cannot follow or correct the steps.`, ko: `계산을 속으로만 하고 답만 말해 면접관이 과정을 따라가거나 바로잡을 수 없게 합니다.` },
  ],
  koreanTips: [
    {
      title: { en: `Give the number, then the condition`, ko: `숫자를 먼저, 조건은 그다음에 말하십시오` },
      body: {
        en: `Korean business communication often builds context before the conclusion. In cost cases, start with the figure and add the condition afterwards. This makes it easy for the interviewer to follow, and to challenge, your assumptions.`,
        ko: `한국의 비즈니스 커뮤니케이션은 배경을 먼저 설명하고 결론을 뒤에 두는 경우가 많습니다. 비용 케이스에서는 숫자를 먼저 말하고 조건을 덧붙이십시오. 그래야 면접관이 이해하기 쉽고 가정을 짚어 가며 질문하기도 쉽습니다.`,
      },
      example: {
        weak: `If we look at the procurement categories and apply the savings estimates to each one, and then also consider timing, I think the saving might be around £12m.`,
        strong: `Procurement can save about £12m a year at full run-rate. That assumes savings rates of 3 to 15 per cent on £166m of addressable spend. Let me show how I built it.`,
      },
    },
    {
      title: { en: `Say your maths aloud, one line at a time`, ko: `계산은 한 줄씩 소리 내어 말하십시오` },
      body: {
        en: `Many candidates calculate silently and then give a result. Interviewers cannot give credit for steps they do not hear. Speak each multiplication, group the subtotals, and say the check at the end. Round only at the end, and say so.`,
        ko: `많은 지원자가 속으로 계산한 뒤 결과만 말합니다. 면접관은 듣지 못한 과정에는 점수를 줄 수 없습니다. 곱셈 하나하나를 말하고, 소계를 묶고, 마지막에 검산을 말하십시오. 반올림은 마지막에만 하고 그렇게 한다고 밝히십시오.`,
      },
      example: {
        weak: `So... the total is £30.2 million.`,
        strong: `Materials: 6 per cent of £90m is £5.4m. Freight: 9 per cent of £22m is £1.98m. Those two plus the rest give £30.2m, which is about 10 per cent of the base.`,
      },
    },
    {
      title: { en: `Challenge a number politely and with a reason`, ko: `숫자에 이의를 제기할 때는 정중하게 근거를 대십시오` },
      body: {
        en: `When a benchmark, a target or the interviewer's assumption looks wrong, say so respectfully, with a reason and an alternative. Silent agreement can look like a lack of judgement. Direct but polite challenge is welcome in UK consulting.`,
        ko: `벤치마크나 목표, 면접관의 가정이 이상해 보이면 근거와 대안을 들어 정중하게 말하십시오. 말없이 수긍하면 판단력이 부족해 보일 수 있습니다. 영국 컨설팅에서는 직설적이되 예의 바른 이의 제기를 환영합니다.`,
      },
      example: {
        weak: `Yes, I understand. I will use the 15 per cent target.`,
        strong: `I can work to 15 per cent. May I point out that, with 30 per cent of costs fixed by contract, it is closer to 21 per cent of what we can change. Shall I show the maths and then continue?`,
      },
    },
    {
      title: { en: `Be careful with the word saving`, ko: `'절감'이라는 말을 조심하십시오` },
      body: {
        en: `In Korean, 절감 can cover cost reduction, cost avoidance and cash release. In English interviews, these are different things and finance teams care. Use run-rate saving, in-year saving, cost avoidance and cash release as separate terms.`,
        ko: `한국어의 '절감'은 비용 감소, 비용 회피, 현금 확보를 모두 아우를 수 있지만, 영어 면접과 재무팀은 이를 서로 다른 것으로 봅니다. run-rate saving, in-year saving, cost avoidance, cash release를 구분해서 쓰십시오.`,
      },
    },
    {
      title: { en: `Do not apologise for asking about the target`, ko: `목표를 묻는 것을 미안해하지 마십시오` },
      body: {
        en: `Candidates sometimes hesitate to ask what the percentage applies to for fear of seeming unprepared. In a cost case this is the first smart question. Ask it plainly and note the answer, then convert it to pounds.`,
        ko: `준비가 안 된 것처럼 보일까 봐 퍼센트가 무엇에 적용되는지 묻기를 망설이는 지원자가 있습니다. 비용 케이스에서 이것은 가장 똑똑한 첫 질문입니다. 당당하게 묻고 답을 메모한 뒤 파운드 금액으로 환산하십시오.`,
      },
    },
  ],
  glossary: [
    { en: 'Cost baseline', ko: '비용 기준선(Baseline)', definition: { en: `An agreed, reconciled picture of what the company spends, against which savings are measured.`, ko: `회사가 지출하는 금액에 대해 합의되고 대사된 그림으로, 절감 효과를 측정하는 기준이 됩니다.` } },
    { en: 'Addressable spend', ko: '대응 가능 지출(Addressable spend)', definition: { en: `The part of total spend where the company can actually change supplier, price, specification or volume within the programme window.`, ko: `프로그램 기간 안에 공급업체, 가격, 사양, 물량을 실제로 바꿀 수 있는 총지출의 일부입니다.` } },
    { en: 'Run-rate savings', ko: '연환산 절감액(Run-rate)', definition: { en: `The annual saving once a change is fully in place.`, ko: `변경이 완전히 정착된 후의 연간 절감액입니다.` } },
    { en: 'In-year savings', ko: '당해연도 절감액', definition: { en: `The part of a saving that lands within the financial year being reported, usually lower than the run-rate.`, ko: `보고 대상 회계연도에 실제로 반영되는 절감액으로, 보통 연환산보다 작습니다.` } },
    { en: 'Cost to achieve', ko: '실현 비용(Cost to achieve)', definition: { en: `The one-off spending needed to deliver a saving, such as redundancy, systems and contract exit fees.`, ko: `절감을 실현하기 위해 필요한 일회성 비용으로, 인원 감축, 시스템, 계약 해지 수수료 등이 있습니다.` } },
    { en: 'Payback period', ko: '투자회수기간(Payback)', definition: { en: `The time until cumulative savings cover the one-off cost of getting them.`, ko: `누적 절감액이 절감을 얻기 위한 일회성 비용을 충당할 때까지 걸리는 기간입니다.` } },
    { en: 'Zero-based budgeting (ZBB)', ko: '제로베이스 예산(ZBB)', definition: { en: `A budgeting method that justifies every cost line from zero each cycle instead of adjusting last year's figure.`, ko: `작년 수치를 조정하는 대신 매 주기 모든 비용 항목을 0에서 정당화하는 예산 방식입니다.` } },
    { en: 'Benchmarking', ko: '벤치마킹', definition: { en: `Comparing your costs or performance with peers or best practice to find gaps and set ambition.`, ko: `동종업계나 모범 사례와 비용 또는 성과를 비교해 격차를 찾고 목표 수준을 정하는 활동입니다.` } },
    { en: 'Spans and layers', ko: '관리 범위와 계층(Spans and layers)', definition: { en: `The number of direct reports per manager and the number of management levels between top and front line.`, ko: `관리자 1인당 직속 부하 수와 최고 경영진에서 일선까지의 관리 계층 수입니다.` } },
    { en: 'Should-cost model', ko: '적정원가 분석(Should-cost)', definition: { en: `A build-up of what an item ought to cost from its inputs, used as a basis for negotiation.`, ko: `항목이 투입 요소 기준으로 얼마여야 하는지를 쌓아 올린 원가로, 협상의 근거로 씁니다.` } },
    { en: 'Cost avoidance', ko: '비용 회피', definition: { en: `A saving against a higher price that was proposed, not a reduction against what was paid before.`, ko: `과거에 지불한 금액에 대한 감소가 아니라, 제안된 더 높은 가격 대비로 인정하는 절감입니다.` } },
    { en: 'Category management', ko: '카테고리 관리', definition: { en: `Managing purchasing by groups of similar goods or services, each with its own strategy and owner.`, ko: `유사한 상품이나 서비스 그룹별로 각각의 전략과 책임자를 두고 구매를 관리하는 방식입니다.` } },
    { en: 'Overall equipment effectiveness (OEE)', ko: '설비종합효율(OEE)', definition: { en: `A measure of manufacturing productivity combining availability, speed and quality.`, ko: `가동률, 속도, 품질을 결합한 제조 생산성 지표입니다.` } },
    { en: 'Lean', ko: '린(Lean) 운영', definition: { en: `A set of methods for removing waste such as waiting, rework and over-production from a process.`, ko: `대기, 재작업, 과잉 생산 같은 낭비를 프로세스에서 제거하는 방법의 집합입니다.` } },
    { en: 'Working capital', ko: '운전자본', definition: { en: `Cash tied up in stock and money owed by customers, less money owed to suppliers.`, ko: `재고에 묶인 현금과 고객에게서 받을 돈에서 공급업체에 줄 돈을 뺀 것입니다.` } },
    { en: 'Days sales outstanding (DSO)', ko: '매출채권 회수기간(DSO)', definition: { en: `The average number of days customers take to pay after a sale.`, ko: `판매 후 고객이 대금을 지급하는 데 걸리는 평균 일수입니다.` } },
    { en: 'Controllable cost', ko: '통제 가능 비용', definition: { en: `A cost that management can change within the planning period, unlike a tax or a locked contract.`, ko: `세금이나 장기 계약과 달리 계획 기간 안에 경영진이 바꿀 수 있는 비용입니다.` } },
    { en: 'Savings leakage', ko: '절감 효과 누수', definition: { en: `Savings that were agreed but do not reach the P&L, for example because the budget was not removed.`, ko: `합의되었지만 P&L에 반영되지 않는 절감으로, 예를 들어 예산이 삭감되지 않은 경우입니다.` } },
    { en: 'Contribution margin', ko: '공헌이익률', definition: { en: `Revenue less variable costs, as a share of revenue.`, ko: `매출에서 변동비를 뺀 금액의 매출 대비 비율입니다.` } },
    { en: 'Price elasticity', ko: '가격 탄력성', definition: { en: `How much sales volume changes in response to a change in price.`, ko: `가격 변화에 대해 판매량이 얼마나 변하는지를 나타냅니다.` } },
    { en: 'Supply positioning matrix', ko: '공급 포지셔닝 매트릭스(Kraljic)', definition: { en: `A grid that sorts purchased categories by profit impact and supply risk to choose a sourcing approach.`, ko: `구매 품목을 이익 영향과 공급 리스크로 분류해 조달 방식을 정하는 격자입니다.` } },
  ],
  marketNotes: [
    {
      market: 'uk',
      note: {
        en: `In UK public-sector cases, procurement is governed by the Procurement Act 2023, which came into force on 24 February 2025 for procurements started from that date. Tenders follow set procedures, so "just renegotiate" is rarely an option; think about frameworks, competition and contract management instead.`,
        ko: `영국 공공 부문 케이스에서는 조달이 2025년 2월 24일부터 시작된 조달 건에 적용되는 Procurement Act 2023의 규율을 받습니다. 입찰은 정해진 절차를 따르므로 단순히 재협상하자는 접근은 거의 불가능합니다. 프레임워크, 경쟁, 계약 관리를 중심으로 생각해야 합니다.`,
      },
    },
  ],
  sources: [
    {
      title: 'Transforming Public Procurement',
      publisher: 'GOV.UK (Cabinet Office)',
      url: 'https://www.gov.uk/government/collections/transforming-public-procurement',
      checked: '2026-12',
      supports: `The Procurement Act 2023 came into force on 24 February 2025 (UK market note).`,
    },
  ],
};
