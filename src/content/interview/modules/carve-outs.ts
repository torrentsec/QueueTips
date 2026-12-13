import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'carve-outs',
  kind: 'specialism',
  title: { en: 'Carve-outs and divestitures', ko: '카브아웃과 사업 매각' },
  summary: {
    en: 'How a business is separated from its parent: perimeter, entanglements, TSAs, Day 1 and stranded costs.',
    ko: '모회사에서 사업을 분리하는 방법: 분리 범위(퍼리미터), 얽힘 요소, TSA, Day 1, 좌초 비용을 다룹니다.',
  },
  seo: {
    title: { en: 'Carve-out and divestiture interview prep', ko: '카브아웃과 사업 매각 면접 준비' },
    description: {
      en: 'Prepare for carve-out interviews: TSAs, stranded costs, Day 1 readiness and standalone costs, with two worked cases and 18 practice questions.',
      ko: '카브아웃 면접 대비: TSA, 좌초 비용, Day 1 준비, 독립 운영 비용을 다루며 케이스 2개와 연습 문제 18개를 담았습니다.',
    },
  },
  updated: '2026-12',
  overview: {
    en: 'A carve-out takes one business out of a larger group so that it can run alone under a new owner or as a listed company. Consulting work on a carve-out is mostly about untangling: deciding what leaves, finding everything the business shares with its parent, and making sure it can open for trading on Day 1. This module covers the seller and buyer views, the transitional services agreement (TSA), stranded costs and the standalone cost base.',
    ko: '카브아웃은 대기업 그룹에서 한 사업을 떼어내 새 소유주 아래에서, 또는 상장사로서 독립적으로 운영할 수 있게 만드는 일입니다. 카브아웃 컨설팅의 핵심은 얽힌 것을 풀어내는 작업입니다. 무엇이 떠나는지 정하고, 모회사와 공유하는 모든 요소를 찾아내고, Day 1에 사업이 정상적으로 영업할 수 있도록 준비합니다. 이 모듈에서는 매도자와 매수자의 관점, 과도기 서비스 계약(TSA), 좌초 비용, 독립 운영 비용 기준을 다룹니다.',
  },
  interviewersTest: [
    { en: 'Can you explain why a company divests and how the exit route (trade sale, private equity, spin-off, IPO) changes the work?', ko: '기업이 사업을 매각하는 이유와, 엑시트 경로(전략적 매각, PE 매각, 스핀오프, IPO)에 따라 업무가 어떻게 달라지는지 설명할 수 있는지 봅니다.' },
    { en: 'Can you find what is shared between parent and division (people, systems, contracts, sites, legal entities, data) without being told?', ko: '모회사와 사업부가 공유하는 요소(인력, 시스템, 계약, 사업장, 법인, 데이터)를 안내받지 않고도 찾아낼 수 있는지 봅니다.' },
    { en: 'Do you know the difference between stranded costs and dis-synergies, and can you size both with rough numbers?', ko: '좌초 비용과 역시너지의 차이를 알고, 둘 다 대략적인 숫자로 추정할 수 있는지 봅니다.' },
    { en: 'Can you design a TSA sensibly: scope, price, duration, and an exit plan that stops it becoming permanent?', ko: 'TSA를 합리적으로 설계할 수 있는지 봅니다. 범위, 가격, 기간, 그리고 TSA가 영구화되지 않도록 하는 출구 계획을 포함합니다.' },
    { en: 'Can you separate what must be ready on Day 1 from what can wait, and say why?', ko: 'Day 1에 반드시 준비되어야 할 것과 미룰 수 있는 것을 구분하고 그 이유를 설명할 수 있는지 봅니다.' },
    { en: 'Do you take both the buyer and the seller view, and spot where their interests collide?', ko: '매수자와 매도자의 관점을 모두 취하고, 두 쪽의 이해관계가 충돌하는 지점을 짚어낼 수 있는지 봅니다.' },
  ],
  knowledge: [
    {
      id: 'why-divest-and-exit-routes',
      heading: { en: 'Why companies divest, and the exit routes', ko: '기업이 사업을 매각하는 이유와 엑시트 경로' },
      body: `Companies divest for four main reasons. The first is strategy: the business no longer fits the portfolio, so management sells it to focus on its core. The second is value: the business is worth more to someone else, because a buyer can run it better or because the group trades at a conglomerate discount. The third is cash: the group needs to cut debt or fund a bigger move elsewhere. The fourth is pressure: an activist investor, a regulator that demands a disposal to clear another deal, or a weak performer that management cannot fix.

There are five common exit routes, and each changes the work.

- Trade sale to a strategic buyer. The buyer is usually in the same industry and will absorb the business. It can pay for synergies, so the price may be higher. The separation work is lighter because the buyer already has systems, but the buyer's integration plan drives what must be ready on Day 1.
- Sale to private equity (PE). The buyer has no existing operations to plug into, so the business must work standalone. Standalone costs and the TSA matter most, and the buyer will test the standalone EBITDA hard.
- Spin-off or demerger. Shares in the new company go to the parent's existing shareholders. There is no buyer to lean on, so the business needs its own board, listing readiness, capital structure and full standalone functions. Tax treatment often drives the structure.
- IPO (sometimes called an equity carve-out). The parent sells a minority or majority of the shares to the public. It is slower and more exposed to market windows, and it needs audited standalone accounts.
- Joint venture (JV). The parent keeps a stake and shares control with a partner. The work is to define what each side contributes and which services the JV buys back from the parent.

Many sellers run a dual track, preparing an IPO or spin-off while taking bids, so that they have leverage. That doubles some of the preparation work, so ask early whether the client really has two credible options.

In an interview, link the route to the work: the more independent the business must become, the more standalone design, cost and Day 1 effort you need.`,
      summaryKo: '사업 매각의 이유는 전략, 가치, 현금, 압력의 네 가지입니다. 엑시트 경로(전략적 매각, PE 매각, 스핀오프, IPO, 합작법인)에 따라 필요한 독립 운영 준비의 수준이 달라집니다.',
    },
    {
      id: 'perimeter-definition',
      heading: { en: 'Perimeter definition', ko: '분리 대상 범위(퍼리미터) 정의' },
      body: `The perimeter is the list of what is being sold or separated: the legal entities, assets, contracts, people, intellectual property (IP), sites and liabilities that go with the business. Everything else stays with the seller. It is the first decision in a carve-out, and it is often the most argued.

Perimeter is defined in two ways. A legal perimeter says which entities and assets transfer. An operating perimeter says which activities, people and costs the business needs to run. They should match, but often do not. A division may be run as one unit commercially while its contracts sit in three group companies.

A practical way to build the perimeter:

- Start from the management accounts for the division, so that revenue and direct costs are clear.
- List the assets and liabilities that clearly belong to it: plant, stock, receivables, customer contracts, named employees.
- Treat everything shared as a question, not an answer. Who uses it, how much, and what happens if it is split or copied?
- Agree rules for the grey areas up front, for example "employees who spend more than 50 per cent of their time on the division transfer". A rule is easier to defend than a case-by-case debate.
- Decide on pensions, legacy liabilities, litigation, environmental obligations and warranties, because the buyer will price them.

Be aware of the commercial tension. The seller often prefers a narrow perimeter, leaving behind loss-making sites or old liabilities. The buyer prefers a wide one that includes the people and IP it needs to compete. A perimeter that leaves out a critical shared asset can destroy the value of the sale.

Perimeter also drives the standalone cost base. If a shared IT team stays with the seller, the buyer must either replace it or buy it back through a TSA. Always show the client the cost of each perimeter choice, not just the legal list.

Fix the perimeter early and put changes under formal control, because every change moves the financials, the TSA scope and the Day 1 plan.`,
      summaryKo: '퍼리미터는 매각 또는 분리 대상인 법인, 자산, 계약, 인력, IP, 사업장, 부채의 목록으로 카브아웃의 첫 번째 결정입니다. 매수자와 매도자의 이해가 갈리므로 회색 지대의 규칙을 일찍 정하고 변경을 통제해야 합니다.',
    },
    {
      id: 'entanglement-analysis',
      heading: { en: 'Entanglement analysis', ko: '얽힘 요소(엔탱글먼트) 분석' },
      body: `Entanglement analysis finds everything that the division shares with the rest of the group, and decides how each shared item will be handled. Missed entanglements are what cause failed Day 1s and surprise costs. A reliable approach is to work through six dimensions.

- People. Staff who split time between the division and the group, shared leaders, and group functions that serve the division (finance, HR, legal). Ask where each person is employed, where they work and who they report to.
- Systems. Shared ERP, email, networks, data centres, licences and applications. Licences often forbid transfer without the vendor's consent.
- Contracts. Customer and supplier agreements held by the group but used by the division, such as a group-wide supply deal with volume rebates. Splitting them may lose price tiers, and the seller's remaining business can lose volume tiers too, so dis-synergies hit both sides.
- Sites. Shared factories, warehouses or offices, which may need a lease split, a sublease or a site service agreement.
- Legal entities. A single company that holds both divisional and group assets, which must be split, or hived down into a new company before the sale.
- Data. Customer data, product data and historic financial records that sit in group systems, and must be copied or cut out without breaching data protection law.

For each entanglement, decide one of four outcomes: transfer it with the business, duplicate it (a copy for each side), keep it with the seller and provide it as a TSA service, or end it. That decision becomes the separation blueprint.

How to find them: use data requests, interviews with function heads, system and contract inventories, and a first-pass cost map. People often forget informal links, such as a seller's engineer who also looks after the division's plant.

A useful quick output is a matrix with functions down the side and the six dimensions across the top, with each cell marked red, amber or green by how hard it is to separate.

Do not try to be perfect before you start. Rank entanglements by value at risk and Day 1 criticality, and chase the top twenty first.`,
      summaryKo: '사업부가 그룹과 공유하는 모든 요소를 인력, 시스템, 계약, 사업장, 법인, 데이터의 여섯 차원으로 찾아냅니다. 각 요소는 이전, 복제, TSA 제공, 종료 중 하나로 결정합니다.',
    },
    {
      id: 'separation-blueprint-sequencing',
      heading: { en: 'Separation blueprint and sequencing', ko: '분리 청사진과 실행 순서' },
      body: `The separation blueprint sets out, function by function, how the business will operate after separation: what it will own, what it will buy from the seller on a TSA, and what it will buy from third parties. It is the bridge between entanglement analysis and the plan.

Think in three time horizons.

- Pre-sign. Define the perimeter, build the standalone cost base, prepare vendor due diligence (a seller-commissioned report for buyers), and manage the data room. Minimise changes to the business itself.
- Sign to close (Day 1). Prepare the legal entities, contracts, people transfers, bank accounts, tax registrations and the minimum IT so that the business can trade on the first morning. Regulatory approvals often set the length of this period.
- Post-close. Run the TSA, build or buy the permanent solutions, exit the TSA, and remove stranded costs.

A sound sequencing rule is to do the minimum before close and the rest after. Heavy IT separation before close costs money and delays the deal, but waiting until after close may leave the buyer exposed. There is no single right answer. Choose by how critical the item is, how long it takes, and who bears the risk.

Typical sequencing logic:

- Legal entity set-up and contract consents have long lead times, so they start first.
- People communication follows the legal rules on employee transfer and consultation, so it must be planned with legal counsel.
- Data migration and system cutover come last and should be rehearsed, with a rollback plan.
- Critical customers and suppliers are contacted before wider announcements.

Governance matters as much as the plan. A normal setup is a separation management office (SMO) with a workstream lead for each function, a single integrated plan, a weekly risk and decision log, and a clear owner on both buyer and seller sides.

Keep the blueprint simple enough for a buyer to understand in one reading. If it needs forty pages of exceptions, the perimeter is probably wrong.`,
      summaryKo: '기능별로 분리 후 운영 방식을 정한 것이 분리 청사진입니다. 계약 체결 전, 체결에서 클로징까지, 클로징 이후의 세 시간대로 나누며, 클로징 전에는 최소한만 하고 나머지는 이후에 하는 것이 기본 원칙입니다.',
    },
    {
      id: 'transitional-services-agreements',
      heading: { en: 'Transitional services agreements', ko: '과도기 서비스 계약(TSA)' },
      body: `A transitional services agreement (TSA) is a contract under which the seller keeps providing services to the divested business for a limited time after close, so the buyer is not forced to rebuild everything by Day 1. A reverse TSA works the other way: the buyer provides some services to the seller, usually because the divested business ran something the retained group still uses.

A TSA has five parts.

- Scope and service schedules. Each service has its own schedule describing what is provided, to what standard, by which systems and people, and what is excluded. Vague schedules cause disputes. Cover the service level, the volumes expected, the contacts, and the process for changes.
- Pricing. The usual basis is cost, or cost plus a small margin of perhaps 0–10 per cent. Seller's argument for cost plus: it is supporting a rival or a stranger, and it takes on delivery risk. Buyer's argument for pure cost: the services are being provided for transition, not profit. Some TSAs add a step-up in price to push the buyer to leave.
- Duration. Most services run six to eighteen months, and IT often takes the longest. Include extension options, with notice periods and a higher price on extensions.
- Governance. A joint steering group, a service owner on each side, monthly reporting, and a dispute process.
- Exit plan. For each service, a documented plan to move to the buyer's own or a third party's solution, with milestones, data migration and test steps. A TSA without an exit plan tends to become permanent.

The seller's concerns are stranded costs (it must keep the capacity to serve the buyer), distraction, and liability. The buyer's concerns are service quality, price, and the risk of being held to ransom late in the term.

TSAs can hide a trap. If the buyer exits services early, the seller's stranded costs appear earlier. Both sides should know the date at which each service ends and what happens to the people who run it.

Reverse TSAs matter because the retained business may depend on shared systems or people that transfer. Check the perimeter for them.`,
      summaryKo: 'TSA는 매도자가 클로징 후 일정 기간 매각된 사업에 서비스를 계속 제공하는 계약입니다. 서비스 범위, 가격, 기간, 거버넌스, 출구 계획의 다섯 요소로 구성되며, 출구 계획이 없으면 영구화되기 쉽습니다.',
    },
    {
      id: 'day-1-readiness',
      heading: { en: 'Day 1 readiness', ko: 'Day 1 준비 상태' },
      body: `Day 1 is the first day the business operates as a separate entity under its new owner. Day 1 readiness means the business can trade, pay people and suppliers, invoice customers and meet its legal duties from that morning, without disruption. The test is minimum viable separation: the least that must be separate to operate safely. Everything else can run on the TSA.

Check each area.

- Legal and regulatory. The new or transferred legal entities exist, contracts are novated or assigned, licences and permits are in place, tax and VAT registrations are done, and regulatory approvals are received.
- People. Employees know their new employer, contracts and terms have transferred under the applicable rules (in the UK, TUPE protects employee terms on a business transfer. It generally applies to asset sales and hive-downs, where the business moves to a new employer, but not to a pure share sale, where the employer does not change), payroll runs on time, pensions are arranged, and benefits and key leaders are retained.
- Finance. Bank accounts, signatories and cash management are ready, so the business can collect and pay. Invoicing, credit control, purchase-to-pay and a first month-end close work, even if done manually. Opening balance sheet and reporting lines are agreed.
- IT. The minimum is email and identity, access to core applications, network connectivity, security controls, and a working service desk. Often the business keeps using the seller's systems under the TSA with ring-fenced access.
- Commercial. Customers and suppliers are told in the right order. Key accounts hear from a senior person first. Branding, letterheads, websites and invoices may need to change, though some can be delayed under a transitional trademark licence.
- Operations and sites. Sites are accessible, health and safety is covered, and shared plant is arranged.

Use a Day 1 readiness tracker with each requirement, an owner, a red-amber-green status, and a go or no-go gate several weeks before close. A dress rehearsal, in which the team runs a dry month-end or a test cutover, finds problems cheaply.

A common mistake is treating Day 1 as the end. It is the start of the TSA period and the work to stand alone.`,
      summaryKo: 'Day 1에 사업이 중단 없이 영업, 급여 지급, 청구, 법적 의무 이행을 할 수 있어야 합니다. 안전하게 운영하기 위한 최소 분리 요건을 정하고, 나머지는 TSA로 운영합니다.',
    },
    {
      id: 'stranded-costs-and-standalone',
      heading: { en: 'Stranded costs, dis-synergies and the standalone cost base', ko: '좌초 비용, 역시너지, 독립 운영 비용 기준' },
      body: `Stranded costs are costs that the seller keeps after the sale, which the divested business used to absorb. They arise when overheads were shared. If a group finance team costs £10m and the division used 30 per cent of its time, the seller does not automatically save £3m when the division leaves. The team is still there, so £3m is stranded until the seller shrinks it.

Stranded costs show up in several places: group functions (finance, IT, HR, legal), shared systems with fixed licences, head office space, central insurance, and management layers. They are a seller problem and they reduce the net value of the sale.

How to size them:

- Take the allocated cost of each group function to the division.
- Take away the part that moves with the business, such as transferring people and dedicated contracts.
- What remains is gross stranded cost.
- Estimate how much can be removed by restructuring, with a timeline and a one-off cost, and what the TSA recovers while it runs.
- The rest is residual stranded cost, a permanent hit to profit until action is taken.

Ways to remove stranded cost: downsize or redeploy teams, renegotiate contracts and licences, consolidate sites, and spread overheads across remaining units. Expect some to be unavoidable.

Dis-synergies are different. They are extra costs that the divested business faces when standalone: it loses group buying power, shared services and brand, and must hire functions it never had. They are mainly a buyer and standalone problem. The standalone cost base is the full annual cost of running the business alone, built bottom-up from what each function would actually cost to buy or hire, then compared with the allocated costs in the accounts. The gap is often a net dis-synergy.

The two views sit together. The seller asks, what costs are left behind? The buyer asks, what will it cost to run this alone? A good case answers both, and does not confuse a cost that is allocated with a cost that is real.`,
      summaryKo: '좌초 비용은 매각 후 매도자에게 남는 비용이고, 역시너지는 독립한 사업이 추가로 부담하는 비용입니다. 전자는 매도자의 문제, 후자는 매수자와 독립 운영의 문제이며 배분된 비용과 실제 비용을 구분해야 합니다.',
    },
    {
      id: 'clean-teams-and-perspectives',
      heading: { en: 'Clean teams, information barriers and the two perspectives', ko: '클린 팀, 정보 차단벽, 두 관점' },
      body: `Before close, the buyer and seller may still compete, and competition law restricts what they may share. Commercially sensitive information, such as current prices, customer terms, pipeline and strategy, cannot pass freely between competitors. Sharing it early can be treated as illegal coordination, and acting before approval can amount to gun-jumping, where the buyer takes control before the deal clears.

A clean team is a small group, often external advisers and a few named people with no commercial role, who may see sensitive data under strict rules. They give the buyer analysis (such as aggregated synergy numbers) without revealing the raw data. Information barriers keep the data room, the clean team and the commercial teams apart. Typical controls are named access lists, read-only data rooms, logs, and legal approval of every output. This slows the work, so plan data requests in the right order and use the clean team for the few items that really need it.

Now the two perspectives.

- The seller wants a clean exit: a good price, minimal retained liability, low stranded costs, a short TSA with a fair price, and no disruption to the rest of the group. It also wants to protect its people and other businesses during the process.
- The buyer wants a business that works on Day 1 and standalone numbers it can rely on: no hidden entanglements, protection through warranties and price adjustments, a TSA that is long and flexible enough, and a clear route to full independence.

Where they collide:

- Perimeter: what is included.
- TSA length, price and service levels.
- Standalone cost: the seller shows allocated costs; the buyer builds a bottom-up number, which is usually higher.
- Retained liabilities and employee transfer.

As a consultant, state which side you serve before you answer. The same fact, such as a £2m dis-synergy, is a price reduction argument for the buyer and a negotiation to resist for the seller.`,
      summaryKo: '클로징 전에는 경쟁법상 민감 정보 공유가 제한되며, 클린 팀이 이를 해결합니다. 매도자는 깨끗한 엑시트를, 매수자는 첫날부터 작동하는 사업을 원하며, 두 쪽은 퍼리미터, TSA, 독립 운영 비용에서 충돌합니다.',
    },
  ],
  frameworks: [
    {
      id: 'entanglement-matrix',
      name: { en: 'Entanglement matrix', ko: '얽힘 요소 매트릭스' },
      whatItIs: 'A grid with the business functions down the side and six dimensions across the top (people, systems, contracts, sites, legal entities, data). Each cell shows how tightly the division is tied to the parent and is marked red, amber or green. It is a practical checklist rather than a published model.',
      howToUse: 'Say the six dimensions out loud, then pick the reds that matter for Day 1. For example: "Finance is red on systems because it runs on the group ERP, and amber on people because six of ten staff also serve other units. I would resolve the ERP first, because it controls invoicing."',
      whenNotToUse: 'Do not use it for a very small or already standalone business, where it adds paper without insight. Do not recite all cells in an interview. Instead pick the three or four that decide the answer, and say how you would find the rest.',
      summaryKo: '기능을 세로, 여섯 차원을 가로로 놓고 각 칸을 적색, 황색, 녹색으로 표시하는 격자입니다. Day 1에 중요한 적색 칸을 골라 먼저 해결합니다.',
    },
    {
      id: 'stranded-cost-waterfall',
      name: { en: 'Stranded cost waterfall', ko: '좌초 비용 워터폴' },
      whatItIs: 'A step-by-step calculation that starts with the central costs allocated to the division, removes what transfers with the business, then removes what the seller can eliminate, leaving the residual stranded cost. It is a standard way of presenting the figure to a client.',
      howToUse: 'Say the steps in order and give the number at each: "Allocated is £28m, £7.5m moves with the business, so £20.5m remains. I would expect to remove about half over two years, leaving roughly £10m of residual stranded cost."',
      whenNotToUse: 'Do not use it when the question is the buyer\'s standalone cost, which needs a bottom-up build instead. Do not treat allocations as real costs: if the group cost is mostly variable or contracted per unit, there may be little stranded cost at all.',
      summaryKo: '배분된 중앙 비용에서 사업과 함께 이전되는 몫과 매도자가 제거할 수 있는 몫을 차례로 빼서 잔여 좌초 비용을 구하는 단계별 계산입니다.',
    },
    {
      id: 'tsa-service-schedule',
      name: { en: 'TSA service schedule template', ko: 'TSA 서비스 스케줄 템플릿' },
      whatItIs: 'A one-page description for each service in a TSA: what is provided, service levels, volumes, price basis, start and end dates, owners, dependencies and exit milestones. A set of these makes up the TSA catalogue.',
      howToUse: 'Use it to structure a TSA answer: "For each service I would define scope, service level, price, term, owners and an exit milestone. Payroll, for example: monthly run for 310 staff, cost plus 5 per cent, six months, exit to a new provider by month four."',
      whenNotToUse: 'Do not use it before the perimeter is stable, because schedules will be rewritten. Do not use it for services the buyer should have at close, such as legally required licences, where a TSA only delays the real fix.',
      summaryKo: 'TSA의 각 서비스에 대해 범위, 서비스 수준, 물량, 가격 기준, 기간, 담당자, 출구 이정표를 한 쪽으로 정리한 양식입니다.',
    },
    {
      id: 'day-1-tracker',
      name: { en: 'Day 1 readiness tracker', ko: 'Day 1 준비 상태 트래커' },
      whatItIs: 'A list of every requirement for operating on Day 1, grouped by workstream (legal, people, finance, IT, commercial, operations), with an owner, a red-amber-green status and a go or no-go date.',
      howToUse: 'Triage out loud: "I would split items into must-have (pay people, invoice customers, legal capacity to trade) and nice-to-have (new brand, own email domain). Reds in must-have block close and get escalated; reds in nice-to-have move to the TSA."',
      whenNotToUse: 'Do not use it as the answer to a cost or value question, where it is too operational. It is also weak on the longer post-close journey, so pair it with a TSA exit plan.',
      summaryKo: 'Day 1 운영에 필요한 모든 요건을 워크스트림별로 나열하고 담당자, 적황녹 상태, 진행 여부 결정 날짜를 붙인 목록입니다. 필수 항목과 선택 항목을 구분해 우선순위를 정합니다.',
    },
    {
      id: 'standalone-cost-build',
      name: { en: 'Bottom-up standalone cost build', ko: '상향식 독립 운영 비용 산정' },
      whatItIs: 'An estimate of what each function would cost if the business had to buy or hire it alone, built from headcount, vendor quotes and benchmarks, then compared with the allocated costs in the accounts. The gap is the net dis-synergy or saving.',
      howToUse: 'Say: "I would compare allocated cost with a bottom-up estimate for each function. If finance is allocated at £2m but needs eight people and an audit, say £2.8m, the difference is a dis-synergy the buyer will price in."',
      whenNotToUse: 'Do not use it for stranded cost, which is a seller view. Do not apply it where the buyer will integrate the business into its own functions, since a trade buyer will not run a full standalone setup; use its synergy case instead.',
      summaryKo: '각 기능을 사업이 단독으로 사거나 채용할 때 드는 비용을 상향식으로 추정해 회계상 배분 비용과 비교합니다. 그 차이가 순 역시너지입니다.',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: 'Selling a division: stranded costs and the TSA plan', ko: '사업부 매각: 좌초 비용과 TSA 계획' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: '영국 산업 그룹이 PE에 사업부를 매각할 때 남는 좌초 비용을 추정하고 TSA 계획을 제안합니다. 잔여 좌초 비용을 가치로 환산하고, TSA 가격과 출구 계획, 위험을 설명합니다.',
      stages: [
        {
          kind: 'prompt',
          heading: { en: 'The brief', ko: '과제 설명' },
          interviewer: 'Corvane Holdings is a UK industrial group with £2.4bn revenue. It has agreed in principle to sell Aldermoor Packaging, a division with £360m revenue and £54m EBITDA, to a private equity buyer. The CFO is worried that the sale will leave a hole in group profit, and that the buyer will need services from the group for a long time. She asks you to size the stranded costs and propose a TSA plan. How would you approach it?',
          candidate: 'Thank you. To confirm: Corvane is selling Aldermoor to a PE buyer, and the CFO wants two answers. One, how much cost is left behind after the sale and what can be done about it. Two, how to set up the TSA so that it works for both sides. I would like to ask a few clarifying questions, then take a minute to structure the work.',
          notes: 'Restating the two questions and the buyer type shows you have understood the task. PE matters: a financial buyer has no systems of its own, so the TSA will be bigger than for a trade buyer.',
        },
        {
          kind: 'clarify',
          heading: { en: 'Clarifying questions', ko: '확인 질문' },
          interviewer: 'Go ahead. If you ask, I can tell you that group central costs allocated to Aldermoor are £28m a year across six functions. The sale is expected to close in nine months. The buyer has no operations that could host Aldermoor systems. The group trades at 8x EBITDA.',
          candidate: 'Three questions. First, is the £28m an allocation by revenue, or does it reflect actual usage? Second, which people and contracts are planned to transfer with the business? Third, does the CFO need the answer in annual run-rate terms or as a timeline? I will assume run-rate with a timeline of removal, and that allocations are rough, so I will test them by function.',
          notes: 'Notice the question on allocation method. A strong candidate does not take an allocated number as a real cost. Weaker answers skip straight to a framework.',
        },
        {
          kind: 'structure',
          heading: { en: 'Structure', ko: '구조화' },
          interviewer: 'Take a moment and then walk me through how you would do this.',
          candidate: 'I would split it into two parts. Part one is stranded cost. For each of the six functions, I take the allocated cost, remove what transfers with the business, then estimate how much of the remainder the group can eliminate and how fast. What is left is residual stranded cost, and I would convert it to value using the 8x multiple, as that shows the CFO what it is worth. Part two is the TSA. I would list which services the buyer needs on Day 1, set a price and duration for each, agree an exit plan, and check how the TSA recovers cost while it runs. I would start with part one, because the TSA income and the stranded costs interact.',
          notes: 'The structure is specific to the problem, and the order is justified. A generic "internal and external factors" structure would be marked down.',
        },
        {
          kind: 'exhibit',
          heading: { en: 'Cost allocation by function', ko: '기능별 비용 배분' },
          interviewer: 'Here are the allocated costs, and the share that you can assume transfers with the business, and the share of the remainder that the group could remove over two years. What do you take from this?',
          candidate: 'Of the £28m, IT and finance are the largest at £9m and £8m, so they are 61 per cent of the total. Those are also the functions with the most shared infrastructure, which makes them hardest to remove. Group management has £3m allocated with nothing transferring, so all of it stays, and only 30 per cent is removable. I would expect group management to be where the stranded cost is stickiest. Let me calculate the totals.',
          exhibit: {
            title: { en: 'Allocated central costs and removal assumptions (illustrative)', ko: '기능별 배분 비용과 제거 가정(예시)' },
            headers: ['Function', 'Allocated (£m)', 'Moves with business (%)', 'Removable from remainder (%)'],
            rows: [
              ['Finance', '8.0', '25%', '60%'],
              ['IT', '9.0', '40%', '50%'],
              ['HR', '3.5', '30%', '60%'],
              ['Procurement', '2.0', '20%', '50%'],
              ['Legal and insurance', '2.5', '20%', '40%'],
              ['Group management and other', '3.0', '0%', '30%'],
            ],
            note: 'Illustrative figures for the exercise. Not real company data.',
          },
        },
        {
          kind: 'maths',
          heading: { en: 'Size the stranded cost', ko: '좌초 비용 산정' },
          interviewer: 'Please calculate the gross stranded cost, the amount you can remove and the residual. Then tell me what that is worth.',
          candidate: 'Total allocated is £28.0m. What moves with the business is £7.55m, so the gross stranded cost is £20.45m, about £20.5m. Applying the removal rates to what remains, the group can remove about £10.3m, which leaves a residual of about £10.2m a year. The £10.2m is about 19 per cent of the division\'s £54m EBITDA, and at the group multiple of 8x that permanent cost is worth around £81m. So I would tell the CFO that the sale price must be judged net of this, and that the removal plan is worth real money.',
          working: [
            'Moves with business: Finance 8.0 x 25% = 2.00; IT 9.0 x 40% = 3.60; HR 3.5 x 30% = 1.05; Procurement 2.0 x 20% = 0.40; Legal 2.5 x 20% = 0.50; Group management 3.0 x 0% = 0.00',
            'Total moves = 2.00 + 3.60 + 1.05 + 0.40 + 0.50 + 0.00 = 7.55',
            'Gross stranded = 28.0 - 7.55 = 20.45',
            'Remainder by function: Finance 6.00; IT 5.40; HR 2.45; Procurement 1.60; Legal 2.00; Group management 3.00 (sum = 20.45)',
            'Removable: Finance 6.00 x 60% = 3.60; IT 5.40 x 50% = 2.70; HR 2.45 x 60% = 1.47; Procurement 1.60 x 50% = 0.80; Legal 2.00 x 40% = 0.80; Group management 3.00 x 30% = 0.90',
            'Total removable = 3.60 + 2.70 + 1.47 + 0.80 + 0.80 + 0.90 = 10.27',
            'Residual = 20.45 - 10.27 = 10.18, about £10.2m (rounded at the end)',
            'Value at 8x = 10.18 x 8 = 81.44, about £81m. As a share of divisional EBITDA: 10.18 / 54 = 18.9%, about 19%',
          ],
          notes: 'The strongest candidates keep two decimals until the end and give the so-what: the residual is a value number, not a cost number.',
        },
        {
          kind: 'analysis',
          heading: { en: 'What should the CFO do about it?', ko: 'CFO는 이를 어떻게 해야 하는가?' },
          interviewer: 'The CFO asks whether £10m is just the price of doing the deal. What would you say?',
          candidate: 'Not entirely. I would say that £10.2m is the number before action beyond the plan. There are three levers. First, speed: the removal rates are over two years, so there is a cliff when the TSA ends and the buyer stops paying for the capacity. Second, the perimeter: the CFO can ask the buyer to take more people, for example the finance staff who mostly serve Aldermoor, which moves cost out of the remainder. Third, re-allocation: some group management cost could be moved to other divisions, which does not save money but is honest about what each unit earns. I would also warn that a deal with a higher price and heavy stranded cost may be worth less than a lower price with a clean exit.',
          notes: 'Good answers separate real savings from re-labelling. Weak answers say "cut costs" without a mechanism.',
        },
        {
          kind: 'maths',
          heading: { en: 'Cost of the TSA services', ko: 'TSA 서비스 비용' },
          interviewer: 'Now the TSA. The buyer needs three services. IT hosting and applications cost the group £4.8m a year to provide and will take 12 months. Payroll and HR administration cost £1.2m a year and will take 6 months. Finance shared services cost £2.0m a year and will take 9 months. The group wants to price at cost plus 7 per cent. What does the buyer pay over the TSA, and what does the group earn on top of cost?',
          candidate: 'I would price each service for the time it runs. IT is £4.8m for the full year. Payroll is £1.2m for half a year, so £0.6m. Finance is £2.0m for nine months, three quarters of a year, so £1.5m. The group\'s cost to serve is £6.9m. At cost plus 7 per cent the buyer pays £7.383m, which is about £7.4m, so the group earns about £0.5m margin. The margin is small. The bigger point is that the TSA recovers £6.9m of cost, which covers part of the stranded cost for the first year. When services end the recovery stops, so I would line up the TSA exit with the removal of the matching costs.',
          working: [
            'IT: 4.8 x 12/12 = 4.80',
            'Payroll and HR: 1.2 x 6/12 = 0.60',
            'Finance: 2.0 x 9/12 = 1.50',
            'Cost to serve over the term = 4.80 + 0.60 + 1.50 = 6.90',
            'Price at cost plus 7% = 6.90 x 1.07 = 7.383',
            'Margin = 7.383 - 6.90 = 0.483, about £0.5m (rounded at the end)',
          ],
        },
        {
          kind: 'brainstorm',
          heading: { en: 'Exit plan and risks', ko: '출구 계획과 위험' },
          interviewer: 'What would make you worry about this TSA, and how would you protect the group?',
          candidate: 'I have four worries. First, IT is the longest service and most likely to slip, because the buyer must choose a provider, migrate data and test. I would put in monthly milestones, a price step-up of, say, 10 per cent after month 12 and a paid extension option of up to six months. Second, the people who run the services may leave once the sale is announced, so I would retain key staff with bonuses linked to the TSA exit. Third, disputes over service quality, so I would write clear service levels, a monthly steering group and an escalation route. Fourth, the group\'s own plans: if the group shrinks IT before the TSA ends, it cannot deliver, so the stranded cost plan must be timed to the exit dates, not the other way round. I would also check for reverse services, such as a plant that Aldermoor operates for the group.',
        },
        {
          kind: 'synthesis',
          heading: { en: 'Recommendation', ko: '권고안' },
          interviewer: 'Give me your recommendation in under a minute, as if to the CFO.',
          candidate: 'The sale leaves about £20.5m of stranded cost, of which we can remove about £10.3m, so around £10.2m a year stays, which is worth about £81m at the group multiple. My recommendation is to proceed with the sale, but to treat the £10.2m as part of the price negotiation and to start the removal plan now, beginning with group management and finance. The TSA should cover IT, payroll and finance, priced at cost plus 7 per cent, which brings in £7.4m over the term, with a 12-month limit on IT and a step-up after that to push the buyer to exit. The next steps are to validate the allocations function by function, agree the exit milestones with the buyer, and align the cost removal to the TSA end dates. The main risk is IT slipping, which would delay both the buyer\'s independence and our cost removal.',
          notes: 'Answer first, numbers second, risks last, next steps named.',
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: 'Day 1 readiness and the standalone cost base', ko: 'Day 1 준비 상태와 독립 운영 비용 기준' },
      format: 'interviewer-led',
      level: 'senior-consultant',
      minutes: 25,
      summaryKo: '식품 그룹이 사업부를 PE에 매각하는 상황에서 Day 1 준비 상태를 점검하고, 보고된 EBITDA가 독립 운영 기준 이익을 얼마나 과대평가하는지 계산합니다.',
      stages: [
        {
          kind: 'prompt',
          heading: { en: 'The situation', ko: '상황 설명' },
          interviewer: 'A UK food group is selling Brightmoor Snacks, a division with £180m revenue, 310 employees and £27m reported EBITDA, to a private equity firm. Completion is in 60 days. You have been asked to check whether the business is ready for Day 1 and whether the reported profit is a fair guide to standalone profit. I will ask you a series of questions. First: what would you check for Day 1 readiness?',
          candidate: 'I would organise the check into six areas: legal, people, finance, IT, commercial and operations. For each I would ask whether the business can do its basic jobs on the first morning: trade lawfully, pay its people, invoice customers and pay suppliers, access its systems and ship product. I would separate must-haves from nice-to-haves. For example, a working payroll is a must-have, a new logo can wait. I would use a tracker with an owner and a red-amber-green status, and I would test it against the 60-day clock.',
          notes: 'The answer is structured, ordered by what stops trading, and uses the time limit. This is a clear senior-consultant signal.',
        },
        {
          kind: 'exhibit',
          heading: { en: 'Readiness status 60 days before completion', ko: '60일 전 준비 상태' },
          interviewer: 'Here is the tracker at 60 days before completion. What do you read from it, and which items worry you most?',
          candidate: 'One item is red and three ambers worry me. First, the red: contract assignments: only 84 of 140 key contracts are done, so 56 are open, which is 40 per cent, and supplier consents can take weeks. Second, IT access is amber, but it depends on a vendor consent for the ERP licence, so I would treat it as red until the vendor answers. Third, bank accounts: three of five are opened, and without the last two the business cannot collect from two customer groups, so that is a must-have. I would also watch customer contact, with 8 of the top 20 done. Payroll is green because it will run on the TSA. I am less worried about the brand, which is amber but a nice-to-have, and covered by a transitional trademark licence.',
          exhibit: {
            title: { en: 'Day 1 readiness tracker, 60 days before completion (illustrative)', ko: '클로징 60일 전 Day 1 준비 트래커(예시)' },
            headers: ['Workstream', 'Day 1 requirement', 'Progress', 'Status'],
            rows: [
              ['Legal', 'Key contracts assigned or novated', '84 of 140 done', 'Red'],
              ['People', 'Employee transfer and consultation for 310 staff', 'Consultation complete', 'Green'],
              ['Finance', 'Bank accounts open and signatories set', '3 of 5 open', 'Amber'],
              ['IT', 'ERP and email access for the new entity', 'Awaiting vendor licence consent', 'Amber'],
              ['Payroll', 'Monthly payroll run for 310 staff', 'Runs on TSA', 'Green'],
              ['Commercial', 'Top 20 customers contacted', '8 of 20 contacted', 'Amber'],
              ['Brand', 'Transitional trademark licence', 'Draft agreed', 'Amber'],
            ],
            note: 'Illustrative figures. Not real company data.',
          },
        },
        {
          kind: 'analysis',
          heading: { en: 'Prioritising the red', ko: '적색 항목의 우선순위' },
          interviewer: 'You have limited team capacity. What do you do in the next two weeks?',
          candidate: 'I would put the effort where a missed item stops trading. Ranked: one, the contract consents, starting with the contracts that carry the most revenue and the sole-source suppliers, and escalating to senior contacts at the counterparties. Two, the two outstanding bank accounts. Three, the ERP licence consent, with a fallback of keeping access under the TSA. Four, customer calls to the remaining twelve of the top twenty, led by a senior executive, since a customer who learns of a sale from a rumour may pause orders. I would move the brand and website work to after completion. I would set a go or no-go gate at day 30, with clear criteria agreed with the buyer.',
        },
        {
          kind: 'brainstorm',
          heading: { en: 'Customer and supplier communication', ko: '고객과 공급사 커뮤니케이션' },
          interviewer: 'How would you handle communication with customers and suppliers?',
          candidate: 'In order and by importance. First, the leadership team and employees, so that staff hear it from the company. Second, the top customers and critical suppliers, with a personal call from a senior executive, a short script, and a message on what does not change: prices, contacts, terms and service. Third, the wider base with a letter or email on the day of announcement. For each group I would prepare answers to the likely questions: who is my contact, who do I pay, will terms change, is supply secure. I would track every call in one log so that nobody is called twice or missed, and keep the commercial teams within competition law rules until completion.',
          notes: 'The ordering and the mention of competition law show senior thinking. Weak answers just say "send a letter".',
        },
        {
          kind: 'exhibit',
          heading: { en: 'Allocated against standalone cost', ko: '배분 비용과 독립 운영 비용 비교' },
          interviewer: 'Now the profit question. The reported EBITDA of £27m includes £9.0m of group costs allocated to the division. Here is a bottom-up estimate of what the functions would cost standalone. What does it tell you?',
          candidate: 'It tells me that the standalone cost is higher than the allocation. The bottom-up total is £11.5m against £9.0m allocated, so the division is worse off alone by £2.5m. IT and finance are the biggest gaps. Let me add up and work out the effect on profit and on price.',
          exhibit: {
            title: { en: 'Standalone cost estimate (illustrative)', ko: '독립 운영 비용 추정(예시)' },
            headers: ['Function', 'Allocated (£m)', 'Standalone estimate (£m)'],
            rows: [
              ['Finance and audit', '2.2', '2.8'],
              ['IT', '2.6', '3.4'],
              ['HR and payroll', '1.0', '1.2'],
              ['Legal, insurance and compliance', '1.2', '1.5'],
              ['Leadership, board and other', '2.0', '2.6'],
            ],
            note: 'Illustrative figures. Allocated column totals £9.0m; standalone column totals £11.5m.',
          },
        },
        {
          kind: 'maths',
          heading: { en: 'Standalone EBITDA and price effect', ko: '독립 운영 기준 EBITDA와 가격 영향' },
          interviewer: 'Calculate the net dis-synergy, the standalone EBITDA and margin, and what it means for the price if the buyer pays 9x EBITDA.',
          candidate: 'The dis-synergy is £2.5m a year. Standalone EBITDA is £24.5m, a margin of about 13.6 per cent against 15 per cent reported. At 9x, the price on reported EBITDA would be £243m, and on standalone EBITDA £220.5m, a gap of £22.5m. So the buyer has a strong argument for a lower price, and I would expect the seller to push back on the individual function estimates, for example the cost of the board. I would also tell the seller that the buyer will see this, since PE firms build their own standalone case.',
          working: [
            'Allocated total = 2.2 + 2.6 + 1.0 + 1.2 + 2.0 = 9.0',
            'Standalone total = 2.8 + 3.4 + 1.2 + 1.5 + 2.6 = 11.5',
            'Dis-synergy = 11.5 - 9.0 = 2.5',
            'Standalone EBITDA = 27.0 - 2.5 = 24.5',
            'Reported margin = 27.0 / 180 = 15.0%; standalone margin = 24.5 / 180 = 13.61%, about 13.6%',
            'Price at 9x: reported 27.0 x 9 = 243.0; standalone 24.5 x 9 = 220.5; difference 22.5 (equal to 2.5 x 9)',
          ],
        },
        {
          kind: 'analysis',
          heading: { en: 'Closing the gap', ko: '격차 줄이기' },
          interviewer: 'The seller does not want to give up £22.5m of price. What would you advise?',
          candidate: 'Three moves. First, challenge the bottom-up estimate: for each function, check whether the buyer can use a shared service from a portfolio company, a lower-cost provider or an outsourced option, which may cut the £11.5m. Second, show any standalone savings the buyer would have, such as lower costs on products the group overcharged for, to balance the dis-synergy. Third, use the TSA: a longer TSA at a fair price lets the buyer defer part of the build and spread the one-off cost. I would not hide the dis-synergy, because the buyer will find it in due diligence, and a late price cut is worse than an early honest number.',
        },
        {
          kind: 'synthesis',
          heading: { en: 'Summary for the steering group', ko: '운영위원회를 위한 요약' },
          interviewer: 'Summarise for the steering group in a few sentences.',
          candidate: 'Brightmoor is not yet ready for Day 1, but it can be, if we act on four priorities in the next two weeks: contract consents (the one red), bank accounts, the ERP licence and customer calls. The reported profit overstates standalone profit by £2.5m, so standalone EBITDA is about £24.5m, and the buyer can argue for a price reduction of up to £22.5m at 9x. My recommendation is to fix the must-haves first, to run a go or no-go gate at day 30, and to prepare the seller to challenge the standalone cost estimate of £11.5m, with a plan to bring it down. The main risk is the contract consents, so I would escalate those first.',
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q01',
      q: 'Why do companies divest businesses, and how would you tell a good reason from a weak one?',
      qKo: '기업은 왜 사업을 매각하며, 좋은 이유와 약한 이유를 어떻게 구분합니까?',
      level: 'consultant',
      answer: 'Companies divest for strategy, value, cash or pressure. Strategy means the business no longer fits the core. Value means someone else would be worth more as the owner, or the group trades at a conglomerate discount. Cash means the group needs to repay debt or fund a bigger move. Pressure includes activist investors and regulators requiring a disposal to clear another deal.\n\nA good reason is one where the business is worth more outside the group than inside it, and the seller can show why. A weak reason is a sale made only to hit a short-term number, or because the unit had a bad year. To test it, ask whether the business is a better fit with another owner, what the group does with the proceeds, and how much cost is left behind after the sale.\n\nI would also check the alternatives: fix it, keep it, or partner. A divestiture is hard to reverse, so it should beat those.',
      strongIncludes: [
        'Names strategy, value, cash and pressure as reasons',
        'Tests whether the business is worth more to another owner',
        'Asks what happens to the proceeds and stranded costs',
        'Considers alternatives such as fixing, keeping or partnering',
      ],
      summaryKo: '사업 매각의 이유는 전략, 가치, 현금, 압력입니다. 사업이 그룹 안보다 밖에서 더 높은 가치를 갖고, 이를 매도자가 설명할 수 있어야 좋은 이유이며 대안도 함께 검토해야 합니다.',
    },
    {
      id: 'q02',
      q: 'Compare a trade sale, a sale to private equity, a spin-off and an IPO. How does each change the consulting work?',
      qKo: '전략적 매각, PE 매각, 스핀오프, IPO를 비교해 보십시오. 각각 컨설팅 업무가 어떻게 달라집니까?',
      level: 'consultant',
      answer: 'The more independent the business must become, the more standalone work there is.\n\nA trade sale to a strategic buyer usually pays most, because of synergies. The buyer has systems, so standalone design is lighter, and the focus is Day 1 and the buyer\'s integration plan.\n\nA sale to private equity has no existing operations to join. The business must work alone, so standalone cost, the TSA and a believable standalone EBITDA are central.\n\nA spin-off or demerger gives shares to the parent\'s shareholders. There is no buyer, so the business needs its own board, capital structure and full functions, and tax structuring is a big factor.\n\nAn IPO needs audited standalone accounts, investor-grade reporting and a good market window, and it takes longer.\n\nSo I would say: trade sale equals integration, PE equals standalone, spin-off and IPO equal full independence.',
      strongIncludes: [
        'Links independence to the amount of standalone work',
        'Notes trade buyers pay for synergies',
        'Notes PE needs a credible standalone EBITDA',
        'Mentions tax and accounts for spin-off and IPO',
      ],
      summaryKo: '사업이 독립해야 하는 정도가 클수록 독립 운영 준비 업무가 늘어납니다. 전략적 매각은 통합, PE 매각은 독립 운영, 스핀오프와 IPO는 완전한 독립이 핵심입니다.',
    },
    {
      id: 'q03',
      q: 'What is the perimeter of a carve-out, and why does it often cause disagreement?',
      qKo: '카브아웃의 퍼리미터란 무엇이며, 왜 자주 분쟁이 생깁니까?',
      level: 'consultant',
      answer: 'The perimeter is the list of entities, assets, contracts, people, IP, sites and liabilities that go with the business. Everything else stays with the seller.\n\nIt causes disagreement because buyer and seller want different things. The seller wants a narrow perimeter, leaving behind loss-making sites and old liabilities. The buyer wants a wide one that includes the people and IP it needs to compete. In addition, the legal perimeter (which entities transfer) often does not match the operating perimeter (what the business needs to function).\n\nI would build it from the management accounts, list the clear items, treat everything shared as a question, and agree rules for grey areas early, for example "staff who spend more than half their time on the division transfer". Then put changes under formal control, because each one changes the financials, the TSA and the Day 1 plan.',
      strongIncludes: [
        'Defines perimeter as what transfers and what stays',
        'Distinguishes legal and operating perimeter',
        'Explains the buyer and seller tension',
        'Proposes rules for grey areas and change control',
      ],
      summaryKo: '퍼리미터는 사업과 함께 이전되는 법인, 자산, 계약, 인력, IP, 사업장, 부채의 목록입니다. 매도자는 좁게, 매수자는 넓게 정의하려 하며, 법적 범위와 운영 범위의 불일치도 원인입니다.',
    },
    {
      id: 'q04',
      q: 'What is the difference between stranded costs and dis-synergies?',
      qKo: '좌초 비용과 역시너지는 어떻게 다릅니까?',
      level: 'consultant',
      answer: 'Stranded costs are costs the seller keeps after the sale that the divested business used to absorb. They are a seller problem. For example, if a group finance team costs £10m and the division used 30 per cent of it, the seller does not save £3m on exit unless it shrinks the team.\n\nDis-synergies are extra costs the divested business faces when it stands alone: it loses group buying power, shared services and brand, and must hire functions it never had. They are mainly a buyer and standalone problem.\n\nThe two are related but not the same number. A function can be both: the seller keeps a team that is too big (stranded), and the divested business must hire a team of its own at a higher cost (dis-synergy). A good answer also notes that allocated costs in the accounts are not the same as real costs, so both need to be tested from the bottom up.',
      strongIncludes: [
        'Defines stranded costs as seller-side leftover cost',
        'Defines dis-synergies as buyer or standalone extra cost',
        'Gives a simple numerical example',
        'Notes allocated cost is not real cost',
      ],
      summaryKo: '좌초 비용은 매각 후 매도자에게 남는 비용으로 매도자의 문제이고, 역시너지는 독립한 사업이 추가로 부담하는 비용으로 매수자와 독립 운영의 문제입니다. 배분 비용은 실제 비용이 아닙니다.',
    },
    {
      id: 'q05',
      q: 'What is a TSA, and how is it normally priced?',
      qKo: 'TSA란 무엇이며, 보통 어떻게 가격을 정합니까?',
      level: 'consultant',
      answer: 'A transitional services agreement is a contract under which the seller provides services to the divested business for a limited time after close, so the buyer is not forced to rebuild everything by Day 1.\n\nIt has service schedules (scope, service levels, volumes), a price, a duration, governance and an exit plan.\n\nThe usual price basis is cost, or cost plus a small margin, perhaps 0 to 10 per cent. The seller argues for a margin because it carries delivery risk and supports a stranger. The buyer argues for pure cost because the services are for transition, not profit. Some TSAs add a price step-up late in the term to push the buyer to exit.\n\nI would also say that the cost base must be agreed carefully: allocated costs, direct costs only, or fully loaded. This is often where the argument is.',
      strongIncludes: [
        'Defines TSA as temporary post-close services from seller',
        'Lists scope, price, duration, governance and exit plan',
        'Explains cost-plus logic from both sides',
        'Notes the cost base definition is contested',
      ],
      summaryKo: '매도자가 클로징 후 한시적으로 서비스를 제공하는 계약이며, 가격은 보통 원가 또는 원가에 소폭 마진(0~10%)을 더한 수준입니다. 원가 기준을 어떻게 정의하느냐가 흔한 쟁점입니다.',
    },
    {
      id: 'q06',
      q: 'How would you run an entanglement analysis on a division with limited time?',
      qKo: '시간이 제한된 상황에서 사업부에 대한 얽힘 요소 분석을 어떻게 수행하겠습니까?',
      level: 'senior-consultant',
      answer: 'I would work through six dimensions: people, systems, contracts, sites, legal entities and data. For each, I would gather facts through data requests, interviews with function heads and system and contract inventories, and then build a matrix of functions against dimensions, marked red, amber or green.\n\nWith limited time I would rank by two criteria: the value at risk and how critical the item is for Day 1. I would chase the top twenty first, for example the shared ERP, the group supply contracts with volume rebates, and the staff who split time.\n\nFor each entanglement I would decide one of four outcomes: transfer, duplicate, keep with the seller and provide through the TSA, or end it. That decision becomes the separation blueprint.\n\nI would also ask about informal links, because they are often missed: an engineer who looks after both the group site and the division, or a shared spreadsheet that runs month-end.',
      strongIncludes: [
        'Uses the six dimensions',
        'Prioritises by value at risk and Day 1 criticality',
        'Gives the four possible outcomes per entanglement',
        'Mentions informal and hidden links',
      ],
      summaryKo: '여섯 차원을 데이터 요청과 인터뷰로 파악해 매트릭스를 만들고, 위험 가치와 Day 1 중요도로 상위 20개를 먼저 다룹니다. 항목별로 이전, 복제, TSA 제공, 종료 중 하나를 정하고 비공식 연결도 확인합니다.',
    },
    {
      id: 'q07',
      q: 'What does minimum viable separation mean for IT on Day 1?',
      qKo: 'Day 1의 IT 최소 분리 요건은 무엇을 뜻합니까?',
      level: 'consultant',
      answer: 'It means the least IT separation that lets the business trade safely on the first morning, with everything else running on the TSA or deferred.\n\nThe minimum is usually: identity and email so staff can log in and communicate, access to the core applications that run orders, invoicing and payroll, network connectivity, security controls that stop the buyer and seller seeing each other\'s data, and a working service desk. Often this is delivered by keeping the business on the seller\'s systems, ring-fenced, under the TSA.\n\nWhat can wait: new email domains, moving to new applications, data migration and decommissioning old systems. Doing these before close adds cost and risk and may delay the deal.\n\nThe trade-off is that every day on the TSA adds exit risk and stranded cost, so the build-or-buy plan for the permanent solution should start straight away.',
      strongIncludes: [
        'Defines minimum as safe trading on day one',
        'Lists identity, email, core apps, network and security',
        'Says non-critical migration can wait',
        'Notes TSA exit risk and cost of delay',
      ],
      summaryKo: '첫날 안전하게 영업할 수 있는 최소한의 IT 분리를 뜻하며, 계정과 이메일, 핵심 애플리케이션, 네트워크, 보안 통제, 서비스 데스크가 해당됩니다. 나머지는 TSA나 이후로 미루되 영구 솔루션 구축은 바로 시작합니다.',
    },
    {
      id: 'q08',
      q: 'How would you build the standalone cost base of a division?',
      qKo: '사업부의 독립 운영 비용 기준을 어떻게 구성하겠습니까?',
      level: 'senior-consultant',
      answer: 'I would start with the reported cost base, then separate direct costs from allocated group costs. Direct costs usually transfer. The work is on the allocations.\n\nFor each group function, I would build a bottom-up estimate of what the business would need alone: roles and headcount, third-party contracts and licences, audit and insurance, and the cost of a board and leadership. I would price these using vendor quotes, market salary data and benchmarks from similar businesses of similar size.\n\nThen I would compare each function with its allocation. The gap is the dis-synergy or, sometimes, a saving. I would adjust for the buyer: a trade buyer will not run a full standalone setup, so the standalone case applies mainly to a PE or spin-off buyer.\n\nFinally, I would add one-off costs of setting up, and be clear which numbers are recurring and which are not. The result should be a standalone EBITDA that a buyer can accept.',
      strongIncludes: [
        'Separates direct costs from allocated costs',
        'Builds each function bottom-up from roles and quotes',
        'Compares to allocation to find the gap',
        'Separates recurring from one-off costs',
      ],
      summaryKo: '직접 비용과 배분된 그룹 비용을 분리한 뒤, 기능별로 단독 운영에 필요한 인력, 계약, 감사, 보험, 이사회 비용을 상향식으로 추정합니다. 이를 배분액과 비교해 격차를 구하고 일회성 비용은 따로 구분합니다.',
    },
    {
      id: 'q09',
      q: 'What is a clean team and why would you set one up?',
      qKo: '클린 팀이란 무엇이며, 왜 구성합니까?',
      level: 'consultant',
      answer: 'A clean team is a small, ring-fenced group, often external advisers and a few named people without commercial roles, who can see competitively sensitive information from both sides under strict rules.\n\nIt is needed because buyer and seller may still be competitors before completion. Competition law restricts sharing current prices, customer terms or strategy, and acting as if the deal had closed can amount to gun-jumping. A clean team lets the work go on, for example synergy analysis, by passing aggregated results to the decision makers without the raw data.\n\nTypical controls are named access lists, restricted data rooms, logging, and legal review of every output.\n\nThe cost is speed, so plan data requests early and send only what truly needs the clean team. I would also check with legal counsel, as the rules depend on the market and the overlap between the parties.',
      strongIncludes: [
        'Defines clean team and its members',
        'Links to competition law and gun-jumping',
        'Describes aggregated outputs and access controls',
        'Mentions cost in speed and legal review',
      ],
      summaryKo: '경쟁에 민감한 정보를 엄격한 규칙 아래 볼 수 있는 소규모 격리 그룹입니다. 클로징 전 경쟁법 위반과 건점핑을 피하면서 시너지 분석 같은 업무를 진행하기 위해 구성하며, 속도 저하를 감안해 필요한 정보만 보냅니다.',
    },
    {
      id: 'q10',
      q: 'Compare how a buyer and a seller think about a TSA.',
      qKo: 'TSA에 대한 매수자와 매도자의 관점을 비교해 보십시오.',
      level: 'senior-consultant',
      answer: 'The seller wants the TSA to be short, to cover its cost, and to carry little liability. It worries about stranded cost, distraction for its own people, and being sued over service failures.\n\nThe buyer wants a TSA that is long and flexible enough to finish its own build, at a price close to cost, with clear service levels. It worries about service quality, being held to ransom late in the term, and hidden services left out of the schedules.\n\nThey collide on four things: duration and extension rights, price and the cost base used, service levels and liability caps, and which services are in scope.\n\nA good consultant looks for trades. For instance, a longer term in exchange for a price step-up, or a wider scope in exchange for tight service milestones and a clear exit plan. Whichever side I serve, I would say so and show the other side\'s likely position, because a TSA that one side cannot live with fails in practice.',
      strongIncludes: [
        'States seller and buyer concerns separately',
        'Names the four collision points',
        'Proposes trades rather than positions',
        'Declares which side the advice is for',
      ],
      summaryKo: '매도자는 짧은 기간, 원가 회수, 낮은 책임을 원하고, 매수자는 충분히 길고 유연한 기간, 원가에 가까운 가격, 명확한 서비스 수준을 원합니다. 기간, 가격, 서비스 수준, 범위에서 충돌하므로 맞교환을 찾고 어느 편인지 밝혀야 합니다.',
    },
    {
      id: 'q11',
      q: 'How do you stop a TSA becoming permanent, and what is a reverse TSA?',
      qKo: 'TSA가 영구화되는 것을 어떻게 막으며, 역방향 TSA란 무엇입니까?',
      level: 'senior-consultant',
      answer: 'A TSA becomes permanent when nobody owns the exit. To prevent it, I would write an exit plan for every service at signing, with milestones, a named owner on each side, data migration and test steps, and monthly reporting to a joint steering group. I would add a price step-up after the planned end, which gives the buyer a reason to finish, and limit extensions to fixed notice periods. For the seller, I would link the removal of the matching stranded costs to each exit date, so that both sides have an interest.\n\nA reverse TSA is the opposite: the buyer or the divested business provides services to the seller after close. This happens when the divested business ran something the retained group still uses, such as a shared plant, a distribution centre or an application. I would check for it in the perimeter work, because it affects Day 1 for the seller and can be missed.',
      strongIncludes: [
        'Gives each service an exit plan and owner',
        'Uses step-up pricing and limited extensions',
        'Links stranded cost removal to exit dates',
        'Defines reverse TSA with an example',
      ],
      summaryKo: '서비스마다 출구 계획과 책임자를 정하고, 종료 이후의 가격 인상과 연장 제한을 두며, 좌초 비용 제거를 출구 일정에 연결합니다. 역방향 TSA는 매수자나 매각된 사업이 매도자에게 서비스를 제공하는 것입니다.',
    },
    {
      id: 'q12',
      q: 'Should separation work be done before signing, or after close?',
      qKo: '분리 작업은 계약 체결 전에 해야 합니까, 클로징 이후에 해야 합니까?',
      level: 'senior-consultant',
      answer: 'It depends on criticality, lead time and who bears the risk, but my default is to do the minimum before close and the rest after.\n\nBefore signing, I would do the work that gives the buyer confidence and certainty of price: perimeter, entanglement analysis, the standalone cost base, and vendor due diligence. These do not change the business.\n\nBetween signing and close, I would do items with long lead times: legal entity set-up, contract consents, employee consultation, bank accounts, and minimum IT. They must be done to open on Day 1.\n\nAfter close, I would do the heavy items: system migration, new contracts and the exit from the TSA. Doing them earlier costs money, may disrupt trading, and wastes effort if the deal does not complete.\n\nThe exception is where regulation or a buyer requires more separation before close, or where waiting would leave the buyer exposed on a critical system.',
      strongIncludes: [
        'Defaults to minimum before close, rest after',
        'Splits work into pre-sign, sign-to-close and post-close',
        'Gives the cost and risk of early heavy separation',
        'Notes the exceptions',
      ],
      summaryKo: '기본 원칙은 클로징 전에는 최소한만, 나머지는 이후에 하는 것입니다. 체결 전에는 퍼리미터 등 분석 업무를, 체결에서 클로징까지는 리드타임이 긴 항목을, 클로징 후에는 시스템 이전 같은 큰 작업을 합니다.',
    },
    {
      id: 'q13',
      q: 'You have a week and little data. How would you estimate stranded costs for a division?',
      qKo: '일주일과 부족한 데이터만 있습니다. 사업부의 좌초 비용을 어떻게 추정하겠습니까?',
      level: 'senior-consultant',
      answer: 'I would build a top-down estimate with ranges and be clear about the assumptions.\n\nStep one: get the allocated group costs by function for the division. Step two: for each function, estimate the share that moves with the business, using the headcount that is dedicated, and contracts held in the division. Step three: for the remainder, estimate how much can be removed and how fast, using ranges from similar exercises, for example 30 to 60 per cent over two years. What is left is residual stranded cost.\n\nI would then test the largest functions with two or three quick interviews, and check for fixed items, such as licences, leases and insurance, that do not fall just because volume does.\n\nI would present a low, base and high case, show what changes it, and name the next data request that would narrow the range. I would also convert the residual to value using a multiple, so the client sees why it matters.',
      strongIncludes: [
        'Builds from allocation, transfer share and removal rate',
        'Uses ranges and states assumptions',
        'Tests the largest functions with interviews',
        'Converts residual cost to value and names next steps',
      ],
      summaryKo: '배분 비용, 이전 비율, 제거 비율로 하향식 추정을 만들고 범위와 가정을 명시합니다. 큰 기능은 인터뷰로 검증하고 저, 기준, 고 시나리오를 제시하며 잔여 금액은 멀티플로 가치 환산합니다.',
    },
    {
      id: 'q14',
      q: 'A key supplier contract is shared between the division and the rest of the group. How would you handle it?',
      qKo: '핵심 공급 계약을 사업부와 그룹의 나머지가 함께 사용합니다. 어떻게 처리하겠습니까?',
      level: 'consultant',
      answer: 'First I would read the contract for assignment and change-of-control terms, because some require consent and some allow transfer to an affiliate only. Then I would look at what is at stake: the share of volume, whether there are volume discounts that would be lost if split, and whether the supply is sole-source.\n\nThere are four options. Split the contract in two, with the supplier\'s agreement. Assign it wholly to one side and give the other a back-to-back arrangement or a supply agreement. Keep it with the seller and provide the goods through the TSA for a time. Or let the buyer negotiate a new contract and accept the price change.\n\nI would approach the supplier early and in the right order, with a senior person, and with a clear message on what is not changing. I would also put the price effect of losing volume tiers into the standalone cost base, because it is a dis-synergy that the buyer will find.',
      strongIncludes: [
        'Checks assignment and change-of-control terms first',
        'Lists splitting, assigning, back-to-back or TSA options',
        'Flags lost volume discounts as dis-synergy',
        'Plans early senior supplier contact',
      ],
      summaryKo: '양도와 지배권 변경 조항을 먼저 확인하고 물량 비중, 할인 상실, 단일 공급 여부를 파악합니다. 분할, 한쪽에 양도, 백투백 계약이나 TSA 제공, 신규 계약 협상 중에서 선택하며 공급사에 일찍 접촉합니다.',
    },
    {
      id: 'q15',
      q: 'How should customers be told about a divestiture?',
      qKo: '사업 매각을 고객에게 어떻게 알려야 합니까?',
      level: 'consultant',
      answer: 'In order of importance and after the employees. Staff should hear first from the company, so they do not learn from a customer.\n\nThen the top customers, by a senior person, in a call or meeting, with a short script. The message must say what does not change: contacts, prices, terms, service, and who they pay. Then the wider customer base by letter or email on the day of announcement, with a contact for questions.\n\nPrepare for the likely questions: who owns the business, is supply secure, who do I pay, do I need to sign anything. Customers with contractual consent rights or that are also competitors need special handling. I would keep one call log, so that nobody is missed or called twice, and keep to competition law before completion, which limits what the buyer can say to customers.\n\nThe aim is to protect revenue, because uncertain customers may pause orders.',
      strongIncludes: [
        'Informs employees before customers',
        'Calls top customers personally using a script',
        'States what does not change',
        'Mentions competition law and a call log',
      ],
      summaryKo: '직원에게 먼저 알린 뒤, 주요 고객에게는 임원이 직접 전화나 미팅으로, 그다음 전체 고객에게는 발표 당일 서신이나 이메일로 알립니다. 바뀌지 않는 것을 분명히 말하고 통화 기록을 하나로 관리합니다.',
    },
    {
      id: 'q16',
      q: 'A division sale at a good price leaves £10m a year of stranded cost. Should the group proceed?',
      qKo: '좋은 가격에 사업부를 매각하는데 연 1,000만 파운드의 좌초 비용이 남습니다. 그룹은 진행해야 합니까?',
      level: 'manager',
      answer: 'I would not decide on price alone. I would compare net value: the price received, minus the capitalised stranded cost that cannot be removed, minus one-off separation and removal costs, plus the value of what the proceeds can do.\n\nFor example, at the group\'s 8x multiple, £10m of permanent cost is worth £80m. If the price is £100m above the value of keeping the business, the net gain is £20m before one-off costs, which is thin. If part of the £10m can be removed, say half, the net gain rises to £60m, so the removal plan has a high return.\n\nThen I would test the alternatives: negotiate a higher price or a bigger TSA, move people into the buyer\'s perimeter, keep a smaller part of the business, or sell to a trade buyer that can absorb more of the cost.\n\nMy recommendation would be to proceed only with a costed removal plan and an owner, agreed before signing, as the plan decides whether the deal creates value.',
      strongIncludes: [
        'Compares net value, not headline price',
        'Capitalises residual stranded cost at a multiple',
        'Tests levers: price, perimeter, buyer type, TSA',
        'Requires a costed removal plan and owner',
      ],
      summaryKo: '가격만 보지 않고 순가치를 비교합니다. 제거할 수 없는 좌초 비용을 멀티플로 환산해 차감하고 일회성 비용을 반영하며, 비용 제거 계획과 책임자가 계약 전에 확정될 때만 진행합니다.',
    },
    {
      id: 'q17',
      q: 'The client is running a dual track, preparing a spin-off while taking bids for a sale. How would you help them decide?',
      qKo: '고객이 스핀오프를 준비하면서 동시에 매각 입찰도 받고 있습니다(이원 트랙). 결정을 어떻게 돕겠습니까?',
      level: 'manager',
      answer: 'I would compare the routes on value, certainty, time, cost and effort, and then on what the client needs most.\n\nA sale gives cash and certainty of price at signing, an earlier clean exit and often a premium for synergies, but it limits who gets the business. A spin-off keeps the upside for existing shareholders and may be tax-efficient, but it brings no cash, needs a full standalone setup, public-company costs and market support, and the new company may trade at a discount at first.\n\nI would build a simple value comparison: bids against a spin-off valuation using peer multiples, adjusted for standalone costs, dis-synergies and one-off costs. I would ask what the group needs: cash for debt, a clean exit, or to keep exposure.\n\nThe dual track has a cost, as it doubles some work and may leak to the market. I would set a decision date with clear criteria, such as the price above which we sell, and stop the weaker track once the signal is clear.',
      strongIncludes: [
        'Compares routes on value, certainty, time and cost',
        'Notes cash, tax and standalone differences',
        'Builds a value comparison with peer multiples',
        'Sets a decision date and criteria',
      ],
      summaryKo: '가치, 확실성, 시간, 비용, 노력으로 경로를 비교합니다. 입찰가와 스핀오프 가치를 피어 멀티플로 비교하고, 그룹이 필요한 것을 확인한 뒤 결정 날짜와 기준을 정해 약한 쪽 트랙을 접습니다.',
    },
    {
      id: 'q18',
      q: 'Six months before the TSA ends, the buyer says it will not be ready to exit IT. What do you do?',
      qKo: 'TSA 종료 6개월 전에 매수자가 IT 출구 준비가 안 됐다고 말합니다. 어떻게 하겠습니까?',
      level: 'manager',
      answer: 'First I would find out why, because the answer decides the fix. Is it a technical delay, a funding issue, a vendor delay, or poor planning on the buyer\'s side? I would review the exit plan milestones with both sides and rebuild a realistic date.\n\nThen I would act for my client. For the seller, a paid extension is acceptable if it is priced to cover cost, with a step-up, a firm end date and no growth in scope. Retention of the people who run the service is the main risk, so I would extend their contracts. I would also tell the seller that its stranded cost removal needs to move.\n\nFor the buyer, I would offer help: a joint working team, a prioritised cutover, and a limited extension for the hardest parts only.\n\nI would escalate to the steering group early, document the agreement, and check that the extension rights in the contract are used rather than a side deal. The lesson for the next one is to track milestones monthly, so slippage is seen at month 6, not month 12.',
      strongIncludes: [
        'Diagnoses the cause of the delay first',
        'Uses priced extension with step-up and firm end date',
        'Protects service staff retention and stranded cost plan',
        'Escalates early and documents formally',
      ],
      summaryKo: '원인부터 진단해 현실적인 날짜를 다시 세웁니다. 매도자에게는 원가를 커버하는 가격과 종료일을 명확히 한 유료 연장을, 매수자에게는 공동 작업팀과 어려운 부분에 한정한 연장을 제안하고 일찍 상위 조직에 보고합니다.',
    },
  ],
  mistakes: [
    { en: 'Treating allocated group costs as real costs. The allocation may be a revenue-based split that says little about what leaves or stays.', ko: '배분된 그룹 비용을 실제 비용으로 취급하는 것. 배분액은 매출 기준 안분일 수 있어 무엇이 떠나고 남는지 알려주지 않습니다.' },
    { en: 'Confusing stranded costs with dis-synergies. They sit on different sides of the deal, and mixing them confuses the client.', ko: '좌초 비용과 역시너지를 혼동하는 것. 둘은 거래의 서로 다른 쪽에 있으며, 섞으면 고객이 혼란스러워합니다.' },
    { en: 'Not saying whose side you are on. A buyer and a seller read the same number in opposite ways.', ko: '어느 편인지 밝히지 않는 것. 매수자와 매도자는 같은 숫자를 정반대로 해석합니다.' },
    { en: 'Treating Day 1 as the finish line. It is the start of the TSA period, and the cost and risk are in the exit.', ko: 'Day 1을 결승선으로 보는 것. Day 1은 TSA 기간의 시작이며 비용과 위험은 출구에 있습니다.' },
    { en: 'Listing every item of a framework instead of choosing the three or four that decide the answer.', ko: '프레임워크의 모든 항목을 나열하고 답을 결정하는 서너 개를 고르지 않는 것.' },
    { en: 'Forgetting people and legal rules. Employee transfer, consultation and pensions can set the timeline more than IT does.', ko: '인력과 법적 규칙을 잊는 것. 직원 이전, 협의, 연금이 IT보다 일정을 좌우하는 경우가 많습니다.' },
    { en: 'Designing a TSA with no price logic, no end date and no exit plan.', ko: '가격 논리, 종료일, 출구 계획이 없는 TSA를 설계하는 것.' },
    { en: 'Giving a stranded cost number without converting it to value or a timeline, so the client does not see why it matters.', ko: '좌초 비용을 가치나 일정으로 환산하지 않고 숫자만 제시해, 고객이 왜 중요한지 알 수 없게 하는 것.' },
  ],
  koreanTips: [
    {
      title: { en: 'Say whose side you are on', ko: '어느 편인지 먼저 밝히기' },
      body: {
        en: 'In a carve-out, the same number means different things to the buyer and the seller. Interviewers want to hear your point of view early, in a short phrase. Korean business style often keeps both views open to be polite, but here it sounds unclear.',
        ko: '카브아웃에서는 같은 숫자가 매수자와 매도자에게 다른 의미를 갖습니다. 면접관은 지원자의 입장을 초반에 짧게 듣고 싶어 합니다. 한국의 비즈니스 문화에서는 예의상 양쪽 입장을 모두 열어두는 경우가 많지만, 이 자리에서는 불분명하게 들립니다.',
      },
      example: {
        weak: 'There are advantages and disadvantages for both the buyer and the seller in the TSA.',
        strong: 'I will answer from the seller\'s side. The main risk for them is stranded cost, and then I will note what the buyer is likely to push for.',
      },
    },
    {
      title: { en: 'Give the number first, then the reasons', ko: '숫자를 먼저 말하고 이유는 그다음에' },
      body: {
        en: 'Korean answers often build context first and give the conclusion last. In a maths stage, start with the result, then show two or three steps. This helps the interviewer follow you and lets them stop you if they disagree.',
        ko: '한국어 답변은 배경을 먼저 설명하고 결론을 마지막에 말하는 경우가 많습니다. 계산 단계에서는 결과를 먼저 말한 뒤 두세 단계의 근거를 보여 주십시오. 면접관이 흐름을 따라가기 쉽고, 동의하지 않을 때 바로 끊고 물어볼 수 있습니다.',
      },
      example: {
        weak: 'The allocated cost is 28, and some transfers, and some can be removed, so after all of that, I think it is about 10.',
        strong: 'The residual stranded cost is about £10m a year. Of £28m allocated, £7.5m moves with the business and about half of the rest can be removed.',
      },
    },
    {
      title: { en: 'Disagree politely with the interviewer\'s data', ko: '면접관의 데이터에도 정중하게 이견 제시하기' },
      body: {
        en: 'If the interviewer\'s assumption looks wrong, such as an allocation that seems too high, say so with a reason and a proposal. Silent agreement can look like you did not notice.',
        ko: '면접관이 준 가정이 이상해 보이면, 예를 들어 배분액이 너무 높아 보이면 이유와 제안을 붙여 말하십시오. 말없이 수긍하면 이상한 점을 알아채지 못한 것처럼 보일 수 있습니다.',
      },
      example: {
        weak: 'Yes, I understand. I will use the figure you gave.',
        strong: 'I will use the £9m, but I would want to check how it was allocated, because a revenue-based split may overstate what the division really uses.',
      },
    },
    {
      title: { en: 'Keep acronyms, but explain them once', ko: '약어는 쓰되 처음에 한 번은 풀어서 말하기' },
      body: {
        en: 'TSA, SMO, Day 1 and EBITDA are normal in interviews, so use them. But say the full name on first use in a case, such as "transitional services agreement, or TSA", so that the interviewer knows you understand it rather than recite it.',
        ko: 'TSA, SMO, Day 1, EBITDA는 면접에서 흔히 쓰이므로 그대로 사용해도 됩니다. 다만 케이스에서 처음 말할 때는 \'transitional services agreement, 즉 TSA\'처럼 풀어서 말하면 외운 것이 아니라 이해하고 있다는 인상을 줍니다.',
      },
    },
    {
      title: { en: 'Speak in short, numbered steps', ko: '짧게 끊어서 번호를 붙여 말하기' },
      body: {
        en: 'Carve-out answers have many parts. Say how many parts you will cover ("three things: perimeter, entanglements, Day 1") and then number them. This keeps your answer clear even if your English slows down.',
        ko: '카브아웃 답변은 구성 요소가 많습니다. \'세 가지를 말씀드리겠습니다. 퍼리미터, 얽힘 요소, Day 1입니다\'처럼 개수를 먼저 밝히고 번호를 붙여 말하십시오. 영어가 느려지더라도 답변의 구조가 흐트러지지 않습니다.',
      },
    },
  ],
  glossary: [
    { en: 'Carve-out', ko: '카브아웃(사업부 분리)', definition: { en: 'The separation of a business unit from its parent so that it can operate alone under a new owner or as a listed company.', ko: '사업 단위를 모회사에서 분리해 새 소유주 아래에서, 또는 상장사로서 독립 운영할 수 있게 만드는 작업입니다.' } },
    { en: 'Divestiture', ko: '사업 매각(디베스티처)', definition: { en: 'The sale or disposal of a business, division or asset by a company.', ko: '기업이 사업, 사업부 또는 자산을 매각하거나 처분하는 것입니다.' } },
    { en: 'Perimeter', ko: '분리 대상 범위(퍼리미터)', definition: { en: 'The set of entities, assets, contracts, people and liabilities that transfer with the divested business.', ko: '매각된 사업과 함께 이전되는 법인, 자산, 계약, 인력, 부채의 집합입니다.' } },
    { en: 'Entanglement', ko: '상호 얽힘(공유 요소)', definition: { en: 'Anything shared between the divested business and its parent, such as people, systems, contracts, sites, entities or data.', ko: '인력, 시스템, 계약, 사업장, 법인, 데이터처럼 매각된 사업과 모회사가 공유하는 모든 것입니다.' } },
    { en: 'Separation blueprint', ko: '분리 청사진', definition: { en: 'A function-by-function design of how the business will operate after separation and what it will own or buy.', ko: '분리 후 사업이 어떻게 운영되고 무엇을 소유하거나 구매할지를 기능별로 설계한 문서입니다.' } },
    { en: 'Transitional services agreement (TSA)', ko: '과도기 서비스 계약(TSA)', definition: { en: 'A contract under which the seller provides services to the divested business for a limited time after completion.', ko: '매도자가 클로징 후 한시적으로 매각된 사업에 서비스를 제공하는 계약입니다.' } },
    { en: 'Reverse TSA', ko: '역방향 TSA', definition: { en: 'A contract under which the divested business or buyer provides services back to the seller after completion.', ko: '클로징 후 매각된 사업이나 매수자가 매도자에게 서비스를 되돌려 제공하는 계약입니다.' } },
    { en: 'Day 1', ko: 'Day 1(분리 첫날)', definition: { en: 'The first day the business operates as a separate entity under its new owner.', ko: '사업이 새 소유주 아래에서 독립된 법인으로 운영을 시작하는 첫날입니다.' } },
    { en: 'Minimum viable separation', ko: '최소 분리 요건', definition: { en: 'The least separation needed for the business to operate safely on Day 1, with the rest left for the TSA period.', ko: 'Day 1에 사업이 안전하게 운영되기 위해 필요한 최소한의 분리이며, 나머지는 TSA 기간에 맡깁니다.' } },
    { en: 'Stranded costs', ko: '좌초 비용(스트랜디드 코스트)', definition: { en: 'Costs that stay with the seller after a sale, which the divested business used to absorb.', ko: '매각 후 매도자에게 남는 비용으로, 매각된 사업이 흡수하던 비용입니다.' } },
    { en: 'Dis-synergies', ko: '역시너지(디스시너지)', definition: { en: 'Extra costs or lost benefits that a business faces when it is no longer part of a larger group.', ko: '사업이 더 큰 그룹에서 떨어졌을 때 부담하게 되는 추가 비용이나 잃게 되는 혜택입니다.' } },
    { en: 'Standalone cost base', ko: '독립 운영 비용 기준', definition: { en: 'The full annual cost of running the business alone, built bottom-up by function.', ko: '사업을 단독으로 운영하는 데 드는 연간 총비용을 기능별로 상향식으로 구성한 것입니다.' } },
    { en: 'Clean team', ko: '클린 팀', definition: { en: 'A restricted group allowed to see competitively sensitive information from both sides under strict controls.', ko: '양측의 경쟁상 민감한 정보를 엄격한 통제 아래 볼 수 있도록 허가된 제한된 그룹입니다.' } },
    { en: 'Gun-jumping', ko: '건점핑(조기 경영 개입)', definition: { en: 'Acting as though a deal has completed, or sharing sensitive information, before the required approvals are given.', ko: '필요한 승인이 나기 전에 딜이 완료된 것처럼 행동하거나 민감 정보를 공유하는 것입니다.' } },
    { en: 'Vendor due diligence', ko: '매도자 실사(VDD)', definition: { en: 'A report commissioned by the seller and shared with buyers to describe the business and speed up the sale.', ko: '매도자가 의뢰해 매수자에게 공유하는 사업 설명 보고서로, 매각 절차를 빠르게 합니다.' } },
    { en: 'Spin-off (demerger)', ko: '인적분할(스핀오프)', definition: { en: 'A separation in which shares of the new company are given to the parent\'s existing shareholders in proportion to their holdings, with no cash sale. This differs from an equity carve-out, where shares are sold to new investors.', ko: '신설 회사의 주식을 모회사의 기존 주주에게 지분율대로 배분하는 방식으로, 현금 매각이 없습니다. 자회사 지분을 새 투자자에게 파는 지분 분리 상장과 구별됩니다.' } },
    { en: 'Equity carve-out', ko: '지분 분리 상장', definition: { en: 'A separation in which the parent sells shares of the subsidiary to the public, usually through an IPO.', ko: '모회사가 자회사 지분을 대중에게 매각하는 분리 방식으로, 보통 IPO를 통해 이루어집니다.' } },
    { en: 'Separation management office (SMO)', ko: '분리 관리 사무국(SMO)', definition: { en: 'The central team that plans, tracks and governs all separation workstreams.', ko: '모든 분리 워크스트림을 계획하고 추적하고 관리하는 중앙 조직입니다.' } },
    { en: 'Novation', ko: '계약 경개(노베이션)', definition: { en: 'The transfer of a contract to a new party, with the consent of all parties.', ko: '모든 당사자의 동의를 받아 계약을 새 당사자에게 이전하는 것입니다.' } },
    { en: 'One-off separation costs', ko: '일회성 분리 비용', definition: { en: 'The non-recurring costs of separating, such as IT build, legal fees, rebranding and retention payments.', ko: 'IT 구축, 법률 비용, 리브랜딩, 리텐션 지급처럼 분리에 드는 비반복적 비용입니다.' } },
  ],
  marketNotes: [
    {
      market: 'us',
      note: {
        en: 'In the US, tax often shapes whether a separation is a spin-off or a sale. Under section 355 of the Internal Revenue Code, a distribution of a subsidiary\'s shares can be tax-free to the parent and shareholders if conditions are met, including that both companies are engaged in an active trade or business (with a five-year history) that the parent controlled the subsidiary (generally at least 80 per cent of its voting stock) and that the deal is not a device to distribute earnings. Section 355(e) can also make the spin taxable to the parent if a 50 per cent or greater stake in either company is acquired as part of the same plan. Those conditions limit what can be done before and after the spin, so tax counsel is involved early. This is a high-level note, not tax advice.',
        ko: '미국에서는 세금이 분리를 스핀오프로 할지 매각으로 할지를 좌우하는 경우가 많습니다. 미국 내국세법 355조에 따르면, 두 회사가 모두 적극적으로 사업을 영위하고(5년간의 이력 필요) 모회사가 자회사 의결권 주식의 80% 이상을 지배했고 이익 배분의 수단이 아니라는 등의 요건을 충족하면, 자회사 주식 분배가 모회사와 주주에게 비과세가 될 수 있습니다. 이러한 요건은 스핀 전후에 할 수 있는 일을 제한하며, 355(e)조에 따라 같은 계획의 일부로 어느 한 회사의 지분 50% 이상이 인수되면 모회사에 과세될 수도 있으므로 세무 자문이 초기에 관여합니다. 개괄적 설명이며 세무 자문이 아닙니다.',
      },
    },
  ],
  sources: [
    {
      title: '26 U.S. Code section 355: Distribution of stock and securities of a controlled corporation',
      publisher: 'U.S. House of Representatives, Office of the Law Revision Counsel',
      url: 'https://uscode.house.gov/view.xhtml?req=granuleid:USC-prelim-title26-section355',
      checked: '2026-12',
      supports: 'US market note: tax-free spin-off conditions under section 355, including the active trade or business and five-year requirements.',
    },
  ],
};
