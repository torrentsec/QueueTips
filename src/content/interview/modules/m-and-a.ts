import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'm-and-a',
  kind: 'specialism',
  title: { en: 'M&A and deals', ko: 'M&A와 딜' },
  summary: {
    en: 'Deal lifecycle, commercial due diligence, synergies, valuation basics and post-merger integration, pitched for consulting interviews.',
    ko: '딜 라이프사이클, 상업 실사, 시너지, 밸류에이션 기초, 인수 후 통합(PMI)을 컨설팅 면접 수준에 맞춰 정리했습니다.',
  },
  seo: {
    title: { en: 'M&A consulting interview prep: DD, synergies, PMI', ko: 'M&A 컨설팅 면접 준비: 실사, 시너지, PMI' },
    description: {
      en: 'Prepare for M&A consulting interviews: commercial due diligence, synergies, valuation basics, integration, two worked cases and 20 practice questions.',
      ko: 'M&A 컨설팅 면접 대비: 상업 실사, 시너지, 밸류에이션 기초, 통합, 케이스 2개와 연습 문제 20개를 다룹니다.',
    },
  },
  updated: '2026-12',
  overview: {
    en: 'M&A work in consulting sits in deal teams at the Big Four and in the M&A practices of strategy firms. You will be asked to judge whether a deal creates value, test a seller\'s story with evidence, size and phase synergies, and plan how two organisations come together. You are not expected to be an investment banker, but you must be fluent in a small set of ideas: enterprise value versus equity value, multiples, why revenue synergies are discounted, and why integration, not signing, is where most value is won or lost.',
    ko: '컨설팅에서 M&A 업무는 Big Four의 딜 팀과 전략 컨설팅사의 M&A 프랙티스에서 이루어집니다. 딜이 가치를 만드는지 판단하고, 매도자의 스토리를 근거로 검증하고, 시너지의 규모와 시기를 추정하고, 두 조직의 결합 방식을 설계하는 질문을 받게 됩니다. 투자은행가 수준의 전문성까지는 요구되지 않지만, 몇 가지 핵심 개념은 막힘없이 설명할 수 있어야 합니다. 기업가치와 지분가치의 차이, 멀티플, 매출 시너지를 할인해서 보는 이유, 그리고 딜의 가치가 계약 체결이 아니라 통합 단계에서 결정되는 이유입니다.',
  },
  interviewersTest: [
    { en: 'Whether you can separate a deal story (what the seller says) from deal evidence (what a buyer can verify).', ko: '매도자가 말하는 딜 스토리와 매수자가 확인할 수 있는 딜의 증거를 구분할 수 있는지 봅니다.' },
    { en: 'Comfort with valuation basics: EV to equity bridge, multiples, and what a premium must be paid for.', ko: '밸류에이션 기초에 익숙한지 봅니다. EV에서 지분가치로 가는 브리지, 멀티플, 프리미엄을 지불하는 근거가 대상입니다.' },
    { en: 'Judgement on synergies: sizing them, phasing them, netting off one-off costs, and haircutting them honestly.', ko: '시너지에 대한 판단력을 봅니다. 규모 추정, 시기 배분, 일회성 비용 차감, 보수적 할인을 정직하게 하는지가 핵심입니다.' },
    { en: 'Structured thinking in a due diligence setting: hypotheses, red flags, and what would change the price or the decision.', ko: '실사 상황에서 구조적으로 사고하는지 봅니다. 가설, 위험 신호, 가격이나 결정을 바꿀 요인을 짚을 수 있어야 합니다.' },
    { en: 'Awareness that integration is a business problem about people, customers and sequencing, not a project plan.', ko: '통합을 프로젝트 계획이 아니라 사람, 고객, 실행 순서의 문제로 이해하는지 봅니다.' },
    { en: 'Clear numbers under pressure, and a recommendation that says what you would do and what would change your mind.', ko: '압박 속에서도 숫자를 명확히 다루고, 무엇을 할지와 어떤 경우 생각을 바꿀지를 담은 권고안을 내는지 봅니다.' },
  ],
  knowledge: [
    {
      id: 'deal-lifecycle',
      heading: { en: 'The deal lifecycle and where consultants work', ko: '딜 라이프사이클과 컨설턴트의 역할' },
      body: `A deal runs through six broad stages, and consultants appear in most of them.

- Strategy and target screening: the buyer decides why it wants to buy and which companies fit. Strategy firms and in-house corporate development teams work here.
- Approach and preliminary valuation: first contact, an indicative offer, and often a short exclusivity period.
- Due diligence: the buyer tests the seller's claims. Financial due diligence checks the numbers, legal due diligence checks contracts and liabilities, tax due diligence checks structure and exposures, and commercial due diligence (CDD) checks the market and the business plan. Deals teams at the Big Four and specialist advisers do most of this.
- Negotiation and signing: price, structure, warranties and protections are agreed and the sale and purchase agreement (SPA) is signed.
- Completion: conditions are met, including any regulatory clearance, and ownership passes. In many deals there is a gap between signing and completion.
- Integration: the two businesses are combined, or a new owner starts to run the target. This is where synergies are delivered or lost.

Consultants work on the buy side (supporting a corporate or private equity buyer), the sell side (preparing a vendor due diligence report or an equity story), or for the merged business after completion. A common interview framing is "Our client wants to buy X: advise them." Decide first which stage you are in. A screening question needs a strategic fit answer. A due diligence question needs evidence and risk. An integration question needs sequencing and people.

Two further ideas help. First, buyers fall into two broad groups. A strategic buyer (a corporate in the same or an adjacent sector) can pay more because it can capture synergies. A financial buyer (private equity) pays for cash flow and improvement it can achieve alone, so it usually leans on a business plan and leverage rather than synergies. Second, the buyer's information is always weaker than the seller's. Much of due diligence is about reducing that gap before money changes hands.`,
      summaryKo: '딜은 크게 여섯 단계로 진행되며 컨설턴트는 대부분의 단계에 관여합니다. 먼저 전략 수립과 타깃 스크리닝, 다음으로 접촉과 예비 밸류에이션, 이어서 실사, 협상과 계약 체결, 클로징, 마지막으로 통합이 이어집니다. 인터뷰에서는 지금 어느 단계의 질문인지부터 판단해야 합니다.',
    },
    {
      id: 'commercial-due-diligence',
      heading: { en: 'Commercial due diligence: what to test', ko: '상업 실사: 무엇을 검증하는가' },
      body: `Commercial due diligence asks one question: will this business earn what the plan says it will, given the market it sells into? It is outward looking. Financial due diligence asks whether past numbers are right; CDD asks whether future numbers are believable.

A reliable structure has four blocks.

- The market: size, growth, and what drives growth (volume, price, mix). Split the market into segments and check that the target is in the growing ones. Triangulate the market size from the top down and from the bottom up, rather than trusting one report.
- Competitive position: market share and its trend, how the target wins (price, product, service, relationships), who is gaining on it, and whether new entrants or substitutes threaten the position.
- Customers: who buys, how loyal they are, and why. Customer referencing means interviewing a sample of customers, chosen by the buyer's adviser and not only by the seller, about satisfaction, switching intent and likely future spend. Look at concentration (a single customer above, say, 20 per cent of revenue is a risk), contract length, churn, and net revenue retention.
- The management plan: bridge from last year's revenue and margin to the plan, and ask what has to be true for each step. Compare plan growth with market growth. The gap must come from share gain, new products, new geographies or price, and each needs evidence.

Typical red flags: growth that relies on winning share the target has never won before; a hockey-stick forecast after a flat history; concentration in one customer or channel; a recent price rise that has not yet shown up as churn; reported growth that is mostly one-off or acquisition-driven; and management who cannot name their competitors.

The output is not a verdict on whether the company is good. It is a view on how much of the plan is reliable. Build a base case that the evidence supports and compare it with the management case. The difference becomes a price conversation, a structure conversation (such as an earn-out), or a walk-away.`,
      summaryKo: '상업 실사는 이 사업이 속한 시장을 고려할 때 계획대로 이익을 낼 수 있는지를 묻습니다. 시장, 경쟁 포지션, 고객, 경영진 계획의 네 블록으로 검증하고, 결과는 증거가 뒷받침하는 베이스 케이스와 경영진 케이스의 비교로 정리합니다.',
    },
    {
      id: 'synergies',
      heading: { en: 'Synergies: sizing, phasing and credibility', ko: '시너지: 규모, 시기, 신뢰성' },
      body: `A synergy is value the combined business creates that the two firms could not create apart. Buyers use synergies to justify paying more than the standalone value. Sellers know this and try to capture some of that value in the price.

Cost synergies are the more reliable kind. Typical sources are procurement (bigger volumes, fewer suppliers), overheads (duplicate head office, finance, IT), and footprint (fewer sites, plants or branches). They are largely within management's control.

Revenue synergies are less reliable. Typical sources are cross-selling products to each other's customers, entering new geographies through the other firm's network, and bundling. They depend on customers and competitors behaving as hoped, so buyers normally apply a heavy haircut, often 50 per cent or more of the headline, and they arrive later than cost synergies.

Always net off three things.

- One-off costs to achieve: redundancy, system migration, site closure, rebranding, advisers. As an indicative rule of thumb only, costs to achieve are sometimes quoted at around one to one and a half times the annual run-rate cost saving, but they vary widely by deal, so build them bottom-up.
- Phasing: synergies build over two to three years; they do not appear on day one. A £10m run-rate saving may deliver £3m in year one.
- Dis-synergies: customers who leave because of the deal, staff who resign, a supplier who reprices, or a competitor who exploits the disruption. These are real and often ignored in seller presentations.

A synergy case is credible when it is built bottom-up, named by owner, and tied to specific actions. It is weaker when it is a percentage of combined cost taken from a benchmark. Ask who will deliver each line, by when, and what must be decided first.

Finally, ask who gets the benefit. If the buyer pays a premium equal to the whole value of the synergies, the buyer's shareholders have given all the gain to the seller's. A common discipline is to pay away only part of the risk-adjusted synergy value.`,
      summaryKo: '시너지는 두 회사가 따로는 만들 수 없는 결합 가치입니다. 비용 시너지는 비교적 확실하고 매출 시너지는 큰 폭으로 할인해야 하며, 일회성 비용, 시기 배분, 역시너지를 반드시 차감해야 합니다.',
    },
    {
      id: 'valuation-basics',
      heading: { en: 'Valuation basics a consultant needs', ko: '컨설턴트에게 필요한 밸류에이션 기초' },
      body: `You do not need to build a full model in an interview, but you must be fluent in these ideas.

Enterprise value (EV) is the value of the operating business to all capital providers. Equity value is what is left for shareholders. The bridge is: equity value equals EV minus net debt, where net debt is borrowings (and often lease liabilities and pension deficits, depending on convention) minus cash. A buyer of 100 per cent of the shares pays equity value but takes on the net debt, so EV is the true price of the business. Always say which one you are quoting.

Multiples are the quick way to value. EV divided by EBITDA is the most common, because it ignores capital structure and, to a degree, tax and accounting choices. Use comparable listed companies and recent comparable transactions. Multiples mislead when companies differ in growth, margins, capital intensity or cyclicality, when EBITDA is not a good proxy for cash (heavy capital expenditure), and when earnings are temporarily high or low. Adjust EBITDA for one-offs and be explicit about it.

Discounted cash flow (DCF) values a business as the present value of its future free cash flows, plus a terminal value. The intuition matters more than the mechanics: value rises with cash flow, growth and lower risk, and falls with a higher discount rate. Most of the value often sits in the terminal value, so small changes in the discount rate or long-term growth move the answer a lot.

A control premium is the extra a buyer pays over the undisturbed share price to gain control. It reflects the buyer's ability to change strategy, extract synergies and make decisions. Premiums are often cited in a broad range of 20 to 40 per cent over market price, but treat any such range as indicative, not a rule.

Why do acquirers overpay? The winner's curse: in a competitive auction, the bidder who values the target most highly wins, and is therefore the one most likely to have overestimated it. Add optimism about synergies, deal momentum, advisers paid on completion, and the desire not to lose, and it is easy to see why many deals destroy value for the buyer.`,
      summaryKo: '기업가치(EV)와 지분가치의 브리지, EV/EBITDA 멀티플, DCF의 직관, 경영권 프리미엄을 다룹니다. 인수자가 흔히 과다 지불하는 이유인 승자의 저주도 함께 설명합니다.',
    },
    {
      id: 'deal-structures',
      heading: { en: 'Deal structures in brief', ko: '딜 구조 개요' },
      body: `Interviewers do not expect legal detail, but you should know the commercial logic of the main structures.

Share deal versus asset deal. In a share deal, the buyer purchases the shares of the company and so acquires the whole entity: its assets, contracts, employees and also its liabilities, known and unknown. It is simpler to execute because contracts and staff usually stay where they are. In an asset deal, the buyer chooses the assets and liabilities it wants, which limits inherited risk and can give tax advantages in some cases, but contracts, permits and employees often need to be transferred one by one, which is slower and more complex. A buyer who is worried about hidden liabilities tends to prefer an asset deal; a seller usually prefers a share deal because it is cleaner. Tax and legal advisers decide the final answer, so say you would involve them.

Earn-outs. An earn-out makes part of the price depend on the target hitting agreed targets after completion, for example revenue or EBITDA in the following two years. It bridges a price gap: the seller believes the plan, the buyer does not, so the seller gets paid only if the plan is delivered. The risks are disputes about how the target is run after the deal, because the seller may want to maximise short-term earnings while the buyer wants to integrate. Clear definitions and some operating protection for the earn-out period reduce disputes. Earn-outs work badly when the buyer plans to integrate the target deeply, as the target's own results then become hard to measure.

Other protections you may mention briefly are warranties and indemnities (the seller promises facts about the business and compensates the buyer if they are false), deferred consideration, a locked-box mechanism or a completion accounts adjustment (two ways to settle the price between signing and completion), and conditions precedent such as regulatory clearance.

The consulting point is that structure is a risk allocation tool. When there is a gap in belief about the future, structure can bridge it. When there is a gap in belief about the past, protections and price adjustments do the job.`,
      summaryKo: '주식 인수와 자산 인수, 언아웃 등 주요 구조의 상업적 논리를 다룹니다. 구조는 위험을 배분하는 도구이며, 미래에 대한 견해 차이는 구조로, 과거에 대한 견해 차이는 보호 조항과 가격 조정으로 메웁니다.',
    },
    {
      id: 'post-merger-integration',
      heading: { en: 'Post-merger integration: from Day 1 to Day 100 and beyond', ko: '인수 후 통합(PMI): Day 1에서 Day 100, 그 이후까지' },
      body: `Most deal value is delivered or destroyed after signing. Post-merger integration (PMI) is the work of combining the businesses to capture the value that justified the price.

Governance. Large integrations set up an integration management office (IMO): a small, senior team that owns the integration plan, tracks synergies, resolves conflicts between functions, and reports to a steering committee. The IMO coordinates; the business leaders deliver. Without an owner for each synergy line, savings are promised but nobody is accountable.

Timeline. Day 1 is the first day of combined ownership. The goal is safety and clarity: staff are paid, customers are served, systems work, leadership roles and reporting lines are announced, and communication is clear. Day 100 is the first milestone for the main plan: the organisation design, the synergy plan, early wins, and the critical decisions about systems and sites. The full integration may take two to three years.

Integration archetypes. A widely used lens, set out by Haspeslagh and Jemison in Managing Acquisitions (1991), asks two questions: how much does the deal depend on strategic interdependence, and how much does the target need autonomy to keep its value? The answers point to a spectrum from preservation (the target stays largely independent, with light touch governance) through symbiosis (a gradual blend of the best of both) to absorption (the target is fully merged into the acquirer). A talent-based business, such as a creative agency, sits towards preservation. A same-sector consolidation to remove cost sits towards absorption.

People and culture. People leave when they are uncertain. Name key leaders early, set retention arrangements for critical staff, communicate often, and be honest about what will change. Culture differences are real, but treat them as practical questions: how decisions are made, how fast, and who has authority.

Customers. The most under-managed risk is customer attrition during the distraction of integration. Protect the commercial front line and agree communications for the top accounts.

Sequencing trade-offs. Moving fast captures savings and ends uncertainty, but increases the risk of mistakes and departures. Moving slowly protects the business but extends uncertainty and delays value. The right pace depends on the archetype and on the value at risk.`,
      summaryKo: '딜 가치의 대부분은 계약 체결 이후에 실현되거나 훼손됩니다. IMO, Day 1과 Day 100, 통합 유형, 인력과 고객 관리, 속도와 안정성 사이의 균형을 설명합니다.',
    },
    {
      id: 'uk-regulatory',
      heading: { en: 'UK notes: merger control and takeovers', ko: '영국 참고: 합병 심사와 공개매수' },
      body: `In the UK, mergers can be reviewed by the Competition and Markets Authority (CMA). The CMA's powers apply where a transaction creates a relevant merger situation, meaning two or more enterprises cease to be distinct and a jurisdictional test is met. Since 1 January 2025, under the Digital Markets, Competition and Consumers Act 2024, the main tests are as follows.

- The turnover test: the UK turnover of the enterprise being acquired exceeds £100 million.
- The share of supply test: the merged parties together supply or acquire at least 25 per cent of goods or services of a particular description in the UK or a substantial part of it, and the merger increases that share.
- The hybrid test: one party has at least a 33 per cent share of supply and UK turnover above £350 million, and the other party has a UK nexus. This is aimed at larger firms buying smaller ones whose turnover is below the old threshold.
- A safe harbour: where each party's UK turnover is below £10 million, the CMA does not review the deal under the share of supply test.

Notification in the UK is voluntary, but the CMA can investigate a deal that has not been notified, and can impose an order to hold the businesses separate while it reviews. For that reason, parties to deals with competitive overlaps normally engage with the CMA before or soon after signing. In an interview, say what you would check: overlaps in products and geographies, combined shares, and the closeness of competition. Always confirm current thresholds before relying on them, because they are set by statute and guidance and change.

Reform to watch. In January 2026 the Department for Business and Trade (DBT) consulted on changes to merger control, including restricting the factors the CMA may consider under the share of supply test. This is a proposal only, so do not describe it as law.

Listed targets. The Takeover Code, administered by the Takeover Panel, governs bids for certain public companies. Under the Panel's final rules (Instrument 2024/3, in effect from 3 February 2025), the Code applies to a company registered in the UK, the Channel Islands or the Isle of Man whose securities are admitted to trading on a UK regulated market or multilateral trading facility such as AIM, or on a Channel Islands or Isle of Man stock exchange. Some companies caught by the old residency test stay in scope under a transitional regime that runs to early February 2027. The Code sets rules for how offers are made and how shareholders are treated. You are unlikely to be tested on detail, but you should know that a public-to-private deal has a more constrained timetable and disclosure regime than a private sale.

For other markets, see the market notes on this page for the main practical difference you might meet.`,
      summaryKo: '영국 CMA의 합병 심사는 매출액, 시장 점유율, 복합 기준의 관할 요건을 적용하며 신고는 자율이지만 CMA가 직권으로 조사할 수 있습니다. 상장 대상 회사에는 Takeover Code가 적용되며, 2025년 2월 3일부터 영국, 채널 제도, 맨섬에 등록된 회사로 범위가 정리되었고 2027년 2월 초까지 경과 규정이 있습니다. 2026년 1월 DBT 협의안(점유율 기준 요소 제한)은 아직 제안일 뿐입니다. 수치는 항상 최신 기준을 확인하십시오.',
    },
  ],
  frameworks: [
    {
      id: 'cdd-workstreams',
      name: { en: 'CDD workstream map: market, position, customers, plan', ko: 'CDD 워크스트림 맵: 시장, 포지션, 고객, 계획' },
      whatItIs: 'A four-block structure for commercial due diligence. It tests the market (size, growth, drivers), the target\'s competitive position, its customers (loyalty, concentration, referencing), and the management plan (what must be true). It is a common-sense grouping used in practice, not a trademarked model.',
      howToUse: 'State the question first: "Will this business deliver the plan?" Then name the four blocks and attach a hypothesis to each. For example: "I would expect the market to grow at around 5 per cent, so the plan\'s 15 per cent growth needs share gain. I would test that through customer calls and win/loss data." End by saying what would change the price.',
      whenNotToUse: 'Do not use it for a sell-side or strategic-fit question, where the issue is why to buy or sell, not whether the plan is believable. Do not recite the four blocks like a list when the interviewer has already told you the concern (for example, customer churn). Go straight to that block and go deeper.',
      summaryKo: '상업 실사를 위한 네 블록 구조입니다. 시장, 경쟁 포지션, 고객, 경영진 계획을 각각 가설과 함께 검증하고, 마지막에 가격을 무엇이 바꿀지 말합니다.',
    },
    {
      id: 'synergy-bridge',
      name: { en: 'Synergy bridge: gross, haircut, phased, net', ko: '시너지 브리지: 총액, 할인, 시기 배분, 순액' },
      whatItIs: 'A way to turn a headline synergy number into a value you would pay for. Start with gross run-rate cost and revenue synergies, apply a haircut to each, phase the benefits over time, subtract one-off costs and dis-synergies, and capitalise the result or discount it.',
      howToUse: 'Say it in order: "Let me separate cost from revenue synergies. I would take cost synergies mostly at face value after a bottom-up check, and revenue synergies at half. Then I would phase them over three years and deduct the one-off cost to achieve." Give numbers at each step so the interviewer can follow.',
      whenNotToUse: 'Do not use it when there is no real operating overlap, such as a financial buyer with no portfolio link. Value there comes from the plan and operational improvement, not from synergies. Also do not let it hide the strategic question: a deal with big synergies can still be a poor fit if it distracts the buyer from its core business.',
      summaryKo: '헤드라인 시너지 수치를 지불할 가치가 있는 금액으로 바꾸는 방법입니다. 총 시너지에서 할인을 적용하고, 시기를 배분한 뒤, 일회성 비용과 역시너지를 차감합니다.',
    },
    {
      id: 'ev-equity-bridge',
      name: { en: 'EV to equity value bridge', ko: 'EV에서 지분가치로 가는 브리지' },
      whatItIs: 'The arithmetic that converts the value of the operating business (enterprise value) into the value of the shares (equity value): equity value equals enterprise value less net debt, plus or minus other debt-like and cash-like items such as leases, pension deficits and minority interests.',
      howToUse: 'Whenever a price or multiple is mentioned, ask "Is that enterprise value or equity value?" Then do the bridge in one line: "EV of £200m less net debt of £50m gives equity of £150m." If the interviewer gives a multiple of EBITDA, multiply to get EV before bridging.',
      whenNotToUse: 'Do not apply it mechanically to banks and insurers, where debt is part of the operating business and valuations are typically done on equity directly using measures such as price to book. Do not spend time on small debt-like items in a short case unless asked.',
      summaryKo: '영업 사업의 가치(EV)에서 순차입금과 기타 부채성 항목을 차감해 지분가치를 구합니다. 가격이나 멀티플이 나오면 항상 EV인지 지분가치인지 먼저 확인합니다.',
    },
    {
      id: 'integration-archetypes',
      name: { en: 'Integration archetypes (after Haspeslagh and Jemison)', ko: '통합 유형(Haspeslagh와 Jemison 기준)' },
      whatItIs: 'A lens from Philippe Haspeslagh and David Jemison, Managing Acquisitions (1991). It links the integration approach to two factors: the need for strategic interdependence between the firms and the need to keep the target\'s autonomy. The result is a spectrum from preservation, through symbiosis, to absorption (the authors also describe a holding approach with little integration).',
      howToUse: 'Ask the two questions about the case: where does the value come from, and what would be damaged by integrating? Then place the deal on the spectrum and say what that implies for the first 100 days: "This is a talent business, so I would preserve the brand and team and integrate only back-office functions."',
      whenNotToUse: 'Do not pick one archetype for the whole deal if different functions need different treatment: for example, absorb finance and procurement but preserve sales. Do not use it as a label to avoid the real work of deciding which decisions to take on Day 1 and which to defer.',
      summaryKo: '전략적 상호의존성과 타깃의 자율성 필요도를 기준으로 보존, 공생, 흡수의 스펙트럼 위에 딜을 위치시킵니다. 기능별로 접근을 달리할 수 있습니다.',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: 'Should Brindle Foods buy Aldwick Meals?', ko: 'Brindle Foods는 Aldwick Meals를 인수해야 하는가?' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: '영국 냉장 즉석식품 업체가 경쟁사를 EV 1.8억 파운드에 인수하는 안을 평가합니다. 단독 가치, 시너지 가치, 지불 한도를 계산하고 하방 시나리오로 권고안을 검증합니다.',
      stages: [
        {
          kind: 'prompt',
          heading: { en: 'The question', ko: '질문' },
          interviewer: 'Our client is Brindle Foods, a UK maker of chilled ready meals with £600m revenue, sold mainly through three national supermarkets. The board is considering buying Aldwick Meals, a smaller UK competitor with £150m revenue. The seller expects around £180m for the business with no debt owed. Should Brindle go ahead?',
          candidate: 'Thank you. Let me check I have the question right: Brindle is deciding whether to buy Aldwick at about £180m, and I am being asked for a recommendation. I would like to ask a few clarifying questions, then take a minute to structure my thinking.',
          notes: 'Playing the question back, in one sentence, shows control. Weaker candidates start listing factors straight away.',
        },
        {
          kind: 'clarify',
          heading: { en: 'Clarifying questions', ko: '확인 질문' },
          interviewer: 'Brindle wants growth beyond its current customers and has cash and bank facilities available. Aldwick is profitable, has EBITDA of £15m, and the £180m is the enterprise value (it has no net debt). Brindle expects to run both businesses and has not ruled out closing a site. Brindle\'s board wants a view on value, not a full integration plan.',
          candidate: 'That helps. So the price is £180m for the whole business, which is 12 times EBITDA of £15m. My question is whether the value Brindle gets is higher than £180m. I would ask three more things. First, is Brindle\'s objective growth, cost, or both? Second, what is the overlap in customers and products? Third, are there competition issues, since both firms sell to the same supermarkets? I will take the answers as: growth and cost, a large overlap in customers, and competition review to be assumed manageable for now.',
          notes: 'The strong move is to compute the multiple at once (180 divided by 15 is 12) and link the question to value. A competition flag shows commercial awareness.',
        },
        {
          kind: 'structure',
          heading: { en: 'Structure', ko: '구조화' },
          interviewer: 'Go ahead. Take a minute and tell me how you would approach it.',
          candidate: 'My answer will turn on one comparison: what Aldwick is worth to Brindle compared with what Brindle must pay. I would break it into four parts. One, strategic fit: does Aldwick give Brindle something it cannot easily get otherwise, such as new customers, products or capacity? Two, standalone value: is 12 times EBITDA fair for Aldwick on its own, given its growth and margins? Three, synergies: how much extra value does Brindle create by owning it, net of cost to achieve and risk? Four, risks and price discipline: what could go wrong, and how much of the synergy value should Brindle pay away? My hypothesis is that the deal works if Brindle pays no more than about half of the risk-adjusted synergies above standalone value. I would like to start with the numbers.',
          notes: 'The hypothesis is stated up front and a pay-away rule is attached to it. Avoid a generic list such as "market, competition, company" without a view.',
        },
        {
          kind: 'analysis',
          heading: { en: 'Standalone value and fit', ko: '단독 가치와 전략적 적합성' },
          interviewer: 'Aldwick has grown revenue at 3 per cent a year. Comparable UK food manufacturers have traded at around 9 to 11 times EBITDA. What do you conclude?',
          candidate: 'The ask of 12 times is above the comparable range of 9 to 11 times, and Aldwick grows slowly at 3 per cent, so I do not see a growth case for a premium multiple. Standalone, I would value Aldwick at about 10 times, which is £150m on £15m of EBITDA. That means the seller wants £30m above standalone value. The question is whether synergies justify £30m. Strategically, there is a fit: the overlap in customers means shared customer relationships and procurement scale, but it also raises two worries, concentration on the same three supermarkets and a possible competition review.',
          notes: 'The candidate picks the middle of the range with a reason and turns the gap (£180m less £150m) into a clear test. Weaker answers accept the seller\'s price as the starting point.',
        },
        {
          kind: 'exhibit',
          heading: { en: 'Aldwick financials and synergy estimate', ko: 'Aldwick 재무와 시너지 추정' },
          interviewer: 'Here is a summary of Aldwick\'s latest year and Brindle\'s synergy team\'s first estimate. What do you notice?',
          candidate: 'Two things stand out. First, about two thirds of the headline synergy (£10m of £15m) is cost, and cost is more reliable, so the quality of the case is reasonable. Second, the revenue synergy of £20m of extra sales is aggressive for a business growing 3 per cent a year, so I would haircut it. For overheads, I would want to know which roles actually go and whether they are in the part of the business that needs to stay for Aldwick\'s customers. Procurement of 4 per cent on £75m of ingredients and packaging looks plausible given the combined volume. Let me do the maths on the value.',
          exhibit: {
            title: { en: 'Aldwick last year and the synergy team\'s first estimate', ko: 'Aldwick의 전년도 실적과 시너지 팀의 1차 추정' },
            headers: ['Item', 'Figure', 'Comment'],
            rows: [
              ['Revenue', '£150m', 'Grew 3% a year'],
              ['Cost of goods sold', '£107m', 'Includes £75m of ingredients and packaging'],
              ['Gross profit', '£43m', '29% margin'],
              ['Overheads (SG&A)', '£28m', 'Head office, sales, logistics management'],
              ['EBITDA', '£15m', '10% margin'],
              ['Procurement saving', '4% of £75m', 'Cost synergy'],
              ['Overhead saving', '25% of £28m', 'Cost synergy'],
              ['Extra revenue from cross-sell', '£20m at 25% contribution', 'Revenue synergy, headline'],
              ['One-off cost to achieve', '£14m', 'Redundancy, systems, site work'],
            ],
            note: 'Illustrative figures.',
          },
        },
        {
          kind: 'maths',
          heading: { en: 'Value the synergies and set a price', ko: '시너지 가치 평가와 가격 설정' },
          interviewer: 'Assume the revenue synergy is cut by half, and treat the net synergy as worth 8 times run-rate EBITDA. Brindle will pay away no more than half of the value of the net synergies. What is the highest price, and is £180m acceptable?',
          candidate: 'Procurement is £3m and overheads £7m, so cost synergies are £10m. The revenue synergy is £5m at the headline, so £2.5m after the haircut. Run-rate is £12.5m. At 8 times that is £100m, less £14m of cost to achieve, so net synergy value of £86m. Half of that is £43m. Added to standalone value of £150m, the highest price is about £193m. At £180m, Brindle pays £30m of the synergy, about 35 per cent of the value, so £180m is acceptable on these numbers. But I would test the downside. If cost synergies delivered only 60 per cent and revenue synergy were zero, synergy value would be £34m and the £30m premium would be 88 per cent of it, leaving almost nothing for Brindle.',
          working: [
            'Procurement saving: 4% x £75m = £3.0m',
            'Overhead saving: 25% x £28m = £7.0m',
            'Cost synergies: £3.0m + £7.0m = £10.0m',
            'Revenue synergy headline: £20m x 25% = £5.0m; after 50% haircut = £2.5m',
            'Run-rate synergy: £10.0m + £2.5m = £12.5m',
            'Capitalised at 8x: £12.5m x 8 = £100m; less one-off £14m = £86m net synergy value',
            'Standalone value: 10 x £15m = £150m',
            'Maximum price if 50% of synergy is paid away: £150m + 0.5 x £86m = £150m + £43m = £193m',
            'Premium at the asking price of £180m: £180m - £150m = £30m; £30m / £86m = 34.9%, about 35%',
            'Downside: cost 60% x £10m = £6m, revenue nil; £6m x 8 = £48m; less £14m = £34m; £30m / £34m = 88.2%, about 88%',
            'Opening bid of £165m: premium £165m - £150m = £15m; £15m / £86m = 17.4%, about 17%',
            'Break-even run-rate for a £30m premium at 50% pay-away: net synergy value needed = £30m / 0.5 = £60m; £60m + £14m = £74m; £74m / 8 = £9.25m run-rate',
            'With revenue synergy of £2.5m: cost needed = £9.25m - £2.5m = £6.75m; £6.75m / £10m = 67.5%, about 68%',
            'With revenue synergy nil: cost needed = £9.25m; £9.25m / £10m = 92.5%, about 93%',
            'Simplification: pre-tax, no discounting of the phasing, one-off cost held at £14m. Rounded at the end.',
          ],
          notes: 'Strong candidates state the answer, show each line aloud, and say which simplifications they have made. The downside test is what moves the answer from "yes" to "yes, but".',
        },
        {
          kind: 'brainstorm',
          heading: { en: 'Risks and dis-synergies', ko: '리스크와 역시너지' },
          interviewer: 'What could go wrong that the synergy estimate does not show?',
          candidate: 'I would group risks into customers, people, and regulation. On customers, both firms sell to the same three supermarkets. A supermarket may use the merger to renegotiate prices or move volume to another supplier to avoid dependence on one firm, which would be a dis-synergy. On people, cuts of a quarter of Aldwick\'s overheads could cause key sales and technical staff to leave. On regulation, a combined share of supply in a category could draw a competition review, which would delay completion and may require a remedy such as selling part of the business. A fourth risk is timing: phasing means the first-year benefit is lower than run-rate, so the payback of the £14m is not immediate.',
          notes: 'Notice that the answer connects every risk to a number in the case: price renegotiation to revenue, staff departure to overheads, review to timing. Generic risk lists score poorly.',
        },
        {
          kind: 'synthesis',
          heading: { en: 'Recommendation', ko: '권고안' },
          interviewer: 'The CEO is in the lift with you. What do you tell her?',
          candidate: 'I recommend that Brindle proceeds to detailed due diligence, opens at around £165m and treats £193m as its walk-away price. The reason is that Aldwick is worth around £150m standalone and about £86m of net synergy value could be created, so paying away half of it gives a ceiling of £193m, and the £180m ask sits inside that with room to spare. The risk is that the case relies on £10m of cost savings and a business that sells to the same three customers, so I would test the overhead plan bottom-up and check customer reactions before signing. The test is simple. A £30m premium is half of the synergy value only if net synergy value is £60m, which needs £9.25m of run-rate savings. With the revenue synergy haircut to £2.5m, that means delivering about 68 per cent of the £10m cost synergies; with no revenue synergy, about 93 per cent. So if the bottom-up work supports much less than two thirds of the cost savings, even £180m is too much, and I would cut the bid or walk away. Next steps are a competition assessment, customer calls and a bottom-up synergy plan.',
          notes: 'Answer first, three reasons, one risk, one walk-away condition derived from the working, next steps. That is the shape a CEO can act on.',
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: 'Commercial due diligence on Medlink Dental Software', ko: 'Medlink Dental Software 상업 실사' },
      format: 'interviewer-led',
      level: 'consultant',
      minutes: 25,
      summaryKo: 'PE 펀드를 위한 치과 소프트웨어 기업의 상업 실사입니다. 시장 점유율 변화, 신규 고객 요건, 베이스 케이스 성장률을 계산하고 가격과 구조에 미치는 영향을 정리합니다.',
      stages: [
        {
          kind: 'prompt',
          heading: { en: 'Context', ko: '상황 설명' },
          interviewer: 'A private equity fund is considering buying Medlink, a UK software business that sells practice management software on subscription to dental practices. Medlink has £24m of annual recurring revenue (ARR) from 1,200 practices. Management\'s plan shows ARR growing 25 per cent a year for three years. The fund has hired your team to do commercial due diligence. First question: what do you need to find out?',
          candidate: 'The central question is whether Medlink can deliver 25 per cent growth for three years. I would test four things. First, the market: how big it is and how fast it is growing, because plan growth above market growth must come from share gain. Second, Medlink\'s position: its share, its win rate against competitors, and why customers choose it. Third, customers: how many leave each year, how much existing customers spend over time, and what they say when we call them. Fourth, the plan itself: where each part of the growth comes from. My starting hypothesis is that the market grows more slowly than 25 per cent, so the plan depends on a step-up in new customer wins that I need to check against history.',
          notes: 'The answer starts with the single question the work must answer. Following four blocks gives structure, and the hypothesis tells the interviewer where you will go first.',
        },
        {
          kind: 'structure',
          heading: { en: 'Which evidence first?', ko: '어떤 증거를 먼저 요청할 것인가?' },
          interviewer: 'You have two weeks. What are the first three pieces of evidence you would request, and why?',
          candidate: 'First, a customer-level ARR file by month: this shows new customers, churn, and price changes in one place, and it lets me rebuild the growth bridge myself. Second, the sales pipeline and win-loss records for the last two years, to see whether new wins are accelerating. Third, a list of customers, including recently lost ones, so that I can arrange calls that are not only chosen by management. Market reports I can source myself, so I would not ask the company for those. I would start with the customer file because, if the bridge does not support the plan, the rest of the work is about by how much.',
          notes: 'Ranking evidence by its power to answer the main question is the skill being tested. A list of ten documents with no priority is a weak answer.',
        },
        {
          kind: 'exhibit',
          heading: { en: 'Market and share', ko: '시장과 점유율' },
          interviewer: 'Here is the market view from our research. What does it say about the plan?',
          candidate: 'The market is £400m growing 6 per cent a year, so Medlink starts with 6 per cent share, which is 24 over 400. In three years, the market would be about £476m. The plan has Medlink at £46.9m, which is about 9.8 per cent share, so Medlink would need to gain almost four points of share, or grow its relative share by about 60 per cent, in three years. If share stayed constant at 6 per cent, Medlink would reach about £28.6m, equivalent to 6 per cent growth a year. The plan is therefore betting on a major gain in share, and I would want to see why that is likely.',
          exhibit: {
            title: { en: 'UK dental practice software market', ko: '영국 치과 진료소 소프트웨어 시장' },
            headers: ['Item', 'Today', 'In 3 years'],
            rows: [
              ['Market size', '£400m', '£476m at 6% a year'],
              ['Medlink ARR (plan)', '£24m', '£46.9m at 25% a year'],
              ['Medlink share (plan)', '6.0%', '9.8%'],
              ['Medlink ARR at constant share', '£24m', '£28.6m'],
            ],
            note: 'Illustrative figures.',
          },
          working: [
            'Share today: 24 / 400 = 6.0%',
            'Market in three years: 400 x 1.06^3 = 400 x 1.191 = £476.4m',
            'Plan ARR in three years: 24 x 1.25^3 = 24 x 1.953 = £46.9m',
            'Plan share: 46.9 / 476.4 = 9.8%; gain of 3.8 points',
            'Constant share: 6.0% x 476.4 = £28.6m',
            'Rounded at the end.',
          ],
          notes: 'The strong answer links plan growth to market growth and quantifies the gap in share points, not just "the plan is aggressive".',
        },
        {
          kind: 'exhibit',
          heading: { en: 'New customer history', ko: '신규 고객 이력' },
          interviewer: 'The customer file shows the following. Management says 12 per cent of customers leave each year and it can raise prices 4 per cent on those who stay. What does the plan need from new customers in year one?',
          candidate: 'I would start with what existing customers deliver, then see what is left to win. Next year the plan needs ARR of £30m, which is 24 times 1.25. We lose 12 per cent of today\'s £24m, so £2.88m leaves and £21.12m stays. A 4 per cent price rise takes that to about £21.96m. That means new customers must bring £8.04m. At around £20k per practice, that is roughly 400 new practices in one year. In the last three years, Medlink added 210, 240 and 255. So the plan needs about 60 per cent more new wins than ever achieved, in year one.',
          exhibit: {
            title: { en: 'Medlink history and assumptions', ko: 'Medlink 이력과 가정' },
            headers: ['Item', 'Value'],
            rows: [
              ['New practices won, two years ago', '210'],
              ['New practices won, last year', '240'],
              ['New practices won, this year', '255'],
              ['Average ARR per practice', '£20k'],
              ['Annual customer churn (management figure)', '12%'],
              ['Planned annual price uplift', '4%'],
            ],
            note: 'Illustrative figures.',
          },
          working: [
            'Year-one target ARR: 24 x 1.25 = £30.0m',
            'ARR lost to churn: 12% x £24.0m = £2.88m; retained £21.12m',
            'After 4% price rise: 21.12 x 1.04 = £21.9648m, rounded to £21.96m',
            'New-customer ARR needed: 30.0 - 21.96 = £8.04m',
            'Practices needed: £8.04m / £0.02m = about 402',
            'Versus this year: 402 / 255 = 1.58x, so about 58% more than the best year',
          ],
        },
        {
          kind: 'maths',
          heading: { en: 'A base case', ko: '베이스 케이스' },
          interviewer: 'Suppose we think a realistic number of new wins is 270 practices a year and the churn and price assumptions hold. What growth rate does that give in year one, and what would you say to the client?',
          candidate: '270 new practices at £20k is £5.4m. Adding that to the £21.96m from existing customers gives £27.36m, so growth of about 14 per cent, not 25. That is still healthy, and above the 6 per cent market growth, so Medlink would be gaining share, but at around half the plan\'s pace. I would tell the client that the business is attractive but the plan is not a good basis for the price. A fair approach is to value off a base case and use an earn-out or deferred consideration for the gap.',
          working: [
            'New-customer ARR: 270 x £20k = £5.4m',
            'Existing customers after churn and price: £21.96m',
            'Year-one ARR: 21.96 + 5.40 = £27.36m',
            'Growth: 27.36 / 24 - 1 = 14.0%',
            'Rounded at the end.',
          ],
          notes: 'Say what the number means for the decision. The jump from "the plan is wrong" to "here is what we would say about price" is what lifts the answer.',
        },
        {
          kind: 'brainstorm',
          heading: { en: 'Customer calls', ko: '고객 인터뷰' },
          interviewer: 'We called 15 customers, 12 of which were positive about the product. Four mentioned a competitor with a cheaper module. How do you interpret that, and what else would you do?',
          candidate: 'Twelve of fifteen positive is encouraging but I would not stop there, for two reasons. First, the sample is small and may be biased: who chose the 15? I would add calls to lost customers and to practices that chose a competitor. Second, four mentions of a cheaper module point to price pressure, which matters because the plan assumes a 4 per cent price rise. I would ask what customers would do if the price went up, and whether the cheaper module is a substitute or a different tier. I would also use the calls to learn how the buying decision is made, and I would triangulate with data: win-loss records and churn by customer size.',
          notes: 'Strong answers question the sample, connect the finding to a plan assumption, and propose a way to confirm it with data.',
        },
        {
          kind: 'analysis',
          heading: { en: 'What would change the price?', ko: '가격을 바꿀 요인은 무엇인가?' },
          interviewer: 'The fund\'s partner asks how this should affect what they pay. What do you say?',
          candidate: 'I would separate three things. The first is the base case: with growth of around 14 per cent, any valuation built on 25 per cent growth is too high. The second is the gap between the plan and the base case, which can be handled through structure, for example an earn-out that pays more if year-one and year-two ARR reach agreed levels. The third is risk factors that would move us further down: whether churn really is 12 per cent (each extra point is about £0.24m of ARR), the price pressure we heard in calls, and whether the new-wins pipeline is real. I would also point out what supports the price: recurring revenue, a product most customers like, and 1,200 practices, so no single customer can sink the plan. But 12 per cent churn is not low for software that practices use every day, so I would find out why practices leave before relying on the retention figure.',
          notes: 'The link from evidence to price and structure is the deliverable. Do not stop at "the plan looks aggressive".',
        },
        {
          kind: 'synthesis',
          heading: { en: 'Summary for the partner', ko: '파트너를 위한 요약' },
          interviewer: 'Summarise your view in under a minute.',
          candidate: 'Medlink is a good business with an optimistic plan. The market grows at about 6 per cent, so the plan needs share to rise from 6 to nearly 10 per cent in three years. Year one alone needs about 400 new practices against a best of 255, and our base case of 270 gives roughly 14 per cent growth. Customers like the product, but some report a cheaper alternative, which puts the planned price rise at risk. I recommend that the fund value Medlink on the base case and use an earn-out for any value above it. Before signing, I would add lost-customer calls, check the pipeline, and test the price rise with a sample of customers.',
          notes: 'Answer first, three numbers, one risk, one recommendation, next steps. Finish within the time.',
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q01',
      q: 'Walk me through the stages of an M&A deal and where a consultant adds value.',
      qKo: 'M&A 딜의 단계와 컨설턴트가 가치를 더하는 지점을 설명해 보십시오.',
      level: 'consultant',
      answer: 'A deal runs from strategy and target screening, through approach and valuation, due diligence, negotiation and signing, completion, and integration. Consultants add value at each end of that chain more than in the middle. Early on, strategy teams help a buyer decide why it wants a deal and which targets fit. During due diligence, Big Four deals teams and specialist advisers test the seller\'s claims: financial, tax, legal and commercial. After completion, consultants help set up an integration management office, plan synergies and design the combined organisation. On the sell side, they prepare vendor due diligence and shape the equity story. I would add that value is lost most often after signing, so integration is where the work matters most.',
      strongIncludes: [
        'Names the main stages in order',
        'Distinguishes buy side from sell side',
        'Names the types of due diligence',
        'Links integration to value delivery',
      ],
      summaryKo: '딜은 스크리닝에서 통합까지 이어지며, 컨설턴트의 가치는 양 끝단에서 가장 크게 나타납니다. 가치 손실은 주로 계약 체결 후에 발생하므로 통합이 핵심입니다.',
    },
    {
      id: 'q02',
      q: 'What is commercial due diligence and how does it differ from financial due diligence?',
      qKo: '상업 실사란 무엇이며 재무 실사와 어떻게 다릅니까?',
      level: 'consultant',
      answer: 'Commercial due diligence tests whether a business will deliver its future plan given its market, competitors and customers. Financial due diligence tests whether the historical numbers are accurate and what earnings and cash really look like, including quality of earnings, working capital and debt-like items. So one looks forward and outward, the other looks back and inward. In practice they meet at the plan: financial due diligence confirms the starting point, and commercial due diligence tests the path from there. A good commercial review covers market size and growth, competitive position, customer behaviour through referencing calls, and the management plan. Its output is a base case that the evidence supports, compared with the management case.',
      strongIncludes: [
        'Forward-looking versus backward-looking distinction',
        'Names the four commercial blocks',
        'Mentions customer referencing',
        'Ends with base case versus management case',
      ],
      summaryKo: '상업 실사는 시장, 경쟁, 고객을 바탕으로 미래 계획의 달성 가능성을 검증하는 전향적, 외부 지향적 작업입니다. 재무 실사는 과거 수치의 정확성을 확인하며, 두 실사는 계획에서 만납니다.',
    },
    {
      id: 'q03',
      q: 'A company is valued at an enterprise value of £200m. It has £70m of borrowings and £20m of cash. What is its equity value, and why does the distinction matter?',
      qKo: 'EV가 2억 파운드, 차입금이 7천만 파운드, 현금이 2천만 파운드인 회사의 지분가치는 얼마이며, 두 개념의 구분이 왜 중요합니까?',
      level: 'consultant',
      answer: 'Equity value is £150m. Net debt is borrowings of £70m less cash of £20m, which is £50m, and equity value is enterprise value less net debt, so £200m minus £50m is £150m. The distinction matters because the two answer different questions. Enterprise value is the price of the whole operating business to all capital providers, and is what multiples such as EV to EBITDA relate to. Equity value is what shareholders receive, and what a buyer of the shares pays. A buyer of 100 per cent of the shares pays £150m but also takes on £50m of net debt, so the economic cost is £200m. I would also check for debt-like items such as lease liabilities or pension deficits.',
      strongIncludes: [
        'Correct net debt and equity arithmetic',
        'Says which value multiples relate to',
        'Explains the buyer takes on net debt',
        'Mentions debt-like items',
      ],
      summaryKo: '순차입금은 5천만 파운드이므로 지분가치는 1.5억 파운드입니다. 100% 지분 인수자는 순차입금도 함께 떠안으므로 실질 비용은 EV인 2억 파운드입니다.',
    },
    {
      id: 'q04',
      q: 'Why do advisers use EV to EBITDA multiples, and when can they mislead?',
      qKo: '자문사는 왜 EV/EBITDA 멀티플을 쓰며, 언제 오해를 부를 수 있습니까?',
      level: 'senior-consultant',
      answer: 'EV to EBITDA is popular because it is a quick, comparable measure that is unaffected by how a company is financed and, to a large degree, by differences in tax and depreciation policy. It lets you compare a target with listed peers and with past deals. It misleads in four situations. When companies differ in growth or margin, the same multiple is not the right one. When capital expenditure is heavy, EBITDA overstates cash generation, so a business with high capex deserves a lower multiple. When earnings are at a cyclical peak or trough, the multiple looks low or high for the wrong reason. And when EBITDA includes one-offs or accounting choices, such as capitalised development costs, the number is not comparable. I would adjust EBITDA and cross-check with a DCF.',
      strongIncludes: [
        'Explains why capital structure is neutralised',
        'Gives at least three cases where multiples mislead',
        'Mentions capital intensity',
        'Suggests adjusting EBITDA and cross-checking',
      ],
      summaryKo: '자본구조와 세금 정책의 영향을 줄여 비교가 쉽다는 것이 장점입니다. 성장률과 마진 차이, 높은 설비투자, 경기 정점과 저점, 일회성 항목이 있으면 왜곡되므로 조정하고 DCF로 교차 검증합니다.',
    },
    {
      id: 'q05',
      q: 'Explain the intuition of a discounted cash flow valuation in two minutes.',
      qKo: 'DCF 밸류에이션의 직관을 2분 안에 설명해 보십시오.',
      level: 'consultant',
      answer: 'A DCF says a business is worth the cash it will produce in future, adjusted for the fact that money later is worth less than money now. You forecast free cash flow for a period, say five years, add a terminal value for everything after that, and discount all of it back to today at a rate that reflects the risk. Value rises with higher cash flow, higher growth and lower risk. Two things deserve attention. First, a large share of the value, often more than half, sits in the terminal value, so small changes in long-term growth or the discount rate change the answer a lot. Second, the output is only as good as the forecast. That is why I would use a DCF alongside multiples and show a range, not a single number.',
      strongIncludes: [
        'Present value of future free cash flow',
        'Mentions terminal value and its weight',
        'Explains sensitivity to discount rate',
        'Says to use a range with multiples',
      ],
      summaryKo: '기업의 가치는 미래 잉여현금흐름을 위험을 반영한 할인율로 현재가치화한 것입니다. 터미널 밸류의 비중이 커서 민감도가 높으므로 멀티플과 함께 범위로 제시합니다.',
    },
    {
      id: 'q06',
      q: 'What is the difference between cost and revenue synergies, and why do buyers haircut revenue synergies?',
      qKo: '비용 시너지와 매출 시너지의 차이는 무엇이며, 매수자는 왜 매출 시너지를 할인합니까?',
      level: 'consultant',
      answer: 'Cost synergies come from doing the same things more cheaply when the businesses combine: procurement scale, removing duplicate overheads and closing sites. Revenue synergies come from selling more because of the deal: cross-selling, new geographies, bundles. Buyers haircut revenue synergies because they depend on other people. Customers must choose to buy, competitors may respond, and sales teams must work together, none of which the buyer controls. Cost synergies are largely within management\'s control, so they are more certain and arrive sooner. A typical approach is to take cost synergies close to face value after a bottom-up check, and revenue synergies at around half or less, with a delay. Revenue synergies also often carry dis-synergies, such as customers who leave because they dislike the merged firm.',
      strongIncludes: [
        'Clear definitions with examples',
        'Control versus dependence on others',
        'Mentions timing difference',
        'Mentions dis-synergies',
      ],
      summaryKo: '비용 시너지는 경영진이 통제할 수 있어 확실하고 빠르게 실현됩니다. 매출 시너지는 고객과 경쟁사의 반응에 달려 있어 절반 이하로 할인하고 시차를 둡니다.',
    },
    {
      id: 'q07',
      q: 'A buyer expects £10m a year of run-rate cost synergies, with one-off costs of £15m. Savings phase in at 25%, 60% and 100% over three years, and one-off costs fall £9m in year one and £6m in year two. When does the deal pay back on the synergies alone?',
      qKo: '매수자가 연 1천만 파운드의 비용 시너지(런레이트)와 1,500만 파운드의 일회성 비용을 예상합니다. 시너지 실현은 3년간 25%, 60%, 100%이고, 일회성 비용은 1년차 900만, 2년차 600만 파운드입니다. 시너지만으로 투자금을 언제 회수합니까?',
      level: 'senior-consultant',
      answer: 'The synergies pay back during year three. Savings are £2.5m in year one, £6.0m in year two and £10.0m in year three. Net cash effect is £2.5m less £9m, so minus £6.5m in year one; £6.0m less £6m, so zero in year two, leaving the cumulative position at minus £6.5m; and plus £10.0m in year three, taking the cumulative position to plus £3.5m. So the cost to achieve is recovered during year three, and over three years the net benefit is £3.5m, which is £18.5m of savings less £15m of cost. The practical lesson is that headline run-rate overstates early-year value, and a delay of six months to the savings pushes payback out noticeably. I would also test whether one-off costs of 1.5 times run-rate are realistic.',
      strongIncludes: [
        'Applies phasing percentages correctly',
        'Tracks cumulative position by year',
        'States payback year and net total',
        'Notes run-rate overstates early value',
      ],
      summaryKo: '3년차 중에 회수하며, 3년간 순효과는 350만 파운드입니다. 런레이트는 초기 가치를 과대평가한다는 점을 함께 짚습니다.',
    },
    {
      id: 'q08',
      q: 'Why do acquirers so often overpay? Explain the winner\'s curse.',
      qKo: '인수자는 왜 그토록 자주 과다 지불합니까? 승자의 저주를 설명해 보십시오.',
      level: 'senior-consultant',
      answer: 'In a competitive sale, each bidder estimates the target\'s value with some error. The bidder with the highest estimate wins, and that is more likely to be the one whose error is most optimistic, so the winner tends to pay more than the target is worth. That is the winner\'s curse. Three other forces add to it. Buyers are over-confident about synergies, since the seller\'s advisers and their own deal team both have reasons to be optimistic. Deal momentum builds, as teams that have spent months on a deal find it hard to walk away. And incentives matter: advisers are often paid on completion, and executives are rewarded for growth. The defences are a clear walk-away price set before bidding, a haircut on synergies, a challenge from someone not on the deal team, and an agreed rule on how much synergy value to pay away.',
      strongIncludes: [
        'Explains selection effect of the highest bidder',
        'Names optimism about synergies',
        'Names incentive or momentum effects',
        'Gives practical defences',
      ],
      summaryKo: '경쟁 입찰에서는 가장 낙관적으로 평가한 입찰자가 이기므로 낙찰자가 가치를 과대평가했을 가능성이 높습니다. 시너지에 대한 낙관, 딜의 관성, 인센티브가 이를 더하며, 방어책은 사전에 정한 포기 가격입니다.',
    },
    {
      id: 'q09',
      q: 'What is a control premium and what justifies paying it?',
      qKo: '경영권 프리미엄이란 무엇이며, 이를 지불할 근거는 무엇입니까?',
      level: 'consultant',
      answer: 'A control premium is the amount a buyer pays above the undisturbed share price to take control of a company. It is justified when control is worth more than a minority stake. With control, the buyer can change strategy, replace management, restructure, set dividend policy, and capture synergies. A buyer should only pay a premium if it can create at least that much value, either by running the business better or through synergies that are specific to the deal. The premium is also a transfer: whatever share of the value created is paid to the target\'s shareholders is not kept by the buyer. I would test any premium against a value estimate: if the premium is more than the realistic, risk-adjusted improvement, the buyer is paying away its own gain.',
      strongIncludes: [
        'Defines premium over undisturbed price',
        'Explains rights that control gives',
        'Links premium to value created',
        'Notes premium is value transferred to sellers',
      ],
      summaryKo: '교란되지 않은 주가 위에 경영권 확보를 위해 지불하는 금액입니다. 매수자가 그 이상의 가치를 창출할 수 있을 때만 정당화되며, 프리미엄은 매도자에게 이전되는 가치입니다.',
    },
    {
      id: 'q10',
      q: 'What is the difference between a share deal and an asset deal, and when might a buyer prefer each?',
      qKo: '주식 인수와 자산 인수의 차이는 무엇이며, 매수자는 언제 각각을 선호합니까?',
      level: 'senior-consultant',
      answer: 'In a share deal, the buyer buys the shares of the target company and so takes the whole entity, including its contracts, employees and all liabilities, known and unknown. In an asset deal, the buyer selects the assets and liabilities it wants and leaves the rest behind. A buyer who worries about hidden liabilities, or who wants only part of a business, tends to prefer an asset deal, because it limits inherited risk and may offer tax advantages. A share deal is usually quicker and simpler because contracts, licences and staff stay in place, so a buyer who values continuity prefers it, and sellers generally do too because it is a cleaner exit. The final choice depends on tax and legal advice, so I would bring in the specialists early.',
      strongIncludes: [
        'Correct description of each structure',
        'Links choice to risk and continuity',
        'Notes seller preference',
        'Defers to tax and legal advisers',
      ],
      summaryKo: '주식 인수는 법인 전체와 모든 부채를 가져오고, 자산 인수는 원하는 자산과 부채만 선택합니다. 숨은 부채가 걱정되면 자산 인수, 연속성을 중시하면 주식 인수를 선호하며, 최종 결정은 세무와 법률 자문에 따릅니다.',
    },
    {
      id: 'q11',
      q: 'When would you recommend an earn-out, and what are its risks?',
      qKo: '언아웃은 언제 권고하며, 그 위험은 무엇입니까?',
      level: 'senior-consultant',
      answer: 'I would recommend an earn-out when buyer and seller disagree about future performance, for example when the seller believes an aggressive plan and the buyer does not. The seller gets a base price now and an extra payment only if agreed targets, such as revenue or EBITDA, are met in the following one to three years. It bridges the gap and keeps the seller motivated. The risks are disputes. After completion the buyer controls the business and may change prices, costs or priorities in ways that affect the earn-out. The seller may push for short-term results at the expense of the long term. Clear definitions, a limited period and some protection of how the business is run help. If the buyer plans deep integration, I would avoid an earn-out because the target\'s results will no longer be measurable on their own.',
      strongIncludes: [
        'Links earn-out to disagreement about the future',
        'Describes payment tied to targets',
        'Names the dispute risk after completion',
        'Notes it fails when integration is deep',
      ],
      summaryKo: '매도자와 매수자가 미래 실적에 대해 견해가 다를 때 격차를 메우는 수단입니다. 클로징 후 운영을 둘러싼 분쟁이 위험이며, 통합이 깊으면 부적합합니다.',
    },
    {
      id: 'q12',
      q: 'What needs to happen on Day 1 of an integration, and what is different about Day 100?',
      qKo: '통합 Day 1에는 무엇을 해야 하며, Day 100은 무엇이 다릅니까?',
      level: 'consultant',
      answer: 'Day 1 is about safety and clarity. Staff are paid, customers are served and systems work. Leadership roles and reporting lines are announced, communications are clear, and nothing breaks. The aim is to avoid disruption and give people certainty. Day 100 is the first major milestone for the plan. By then the organisation design should be set, the synergy plan agreed and owned, early wins delivered, and critical decisions on systems, sites and brands made. Day 100 is not the end: full integration usually runs for two to three years. I would also say that the work before Day 1 matters. Planning during the period between signing and completion allows Day 1 to run smoothly, subject to rules on what the parties may share before completion, which legal advisers should confirm.',
      strongIncludes: [
        'Day 1 focus on continuity and communication',
        'Day 100 focus on plan and early wins',
        'Notes integration continues beyond Day 100',
        'Mentions pre-completion planning with legal limits',
      ],
      summaryKo: 'Day 1은 안전과 명확성, 즉 급여, 고객 서비스, 시스템 가동과 리더십 발표가 핵심입니다. Day 100은 조직 설계, 시너지 계획, 초기 성과를 확정하는 첫 이정표이며 통합은 2~3년 이어집니다.',
    },
    {
      id: 'q13',
      q: 'What does an integration management office do, and what makes it fail?',
      qKo: '통합 관리 조직(IMO)은 무엇을 하며, 어떤 경우 실패합니까?',
      level: 'senior-consultant',
      answer: 'An integration management office (IMO) is a small, senior team that coordinates the integration. It owns the master plan, tracks synergy delivery against targets, manages dependencies between workstreams, resolves conflicts, and reports to a steering committee. It does not deliver the work itself: business leaders own each synergy and workstream. IMOs fail in three common ways. First, nobody is accountable for each synergy line, so savings are reported but not delivered. Second, the IMO becomes a reporting machine that produces slides but has no authority to resolve disputes between functions. Third, it focuses on cost and ignores customers and people, so the business is distracted. A good IMO has a senior sponsor, clear owners, a simple weekly rhythm and tracks both synergies and risks such as customer losses.',
      strongIncludes: [
        'Describes coordination role, not delivery',
        'Mentions synergy tracking and ownership',
        'Names at least two failure modes',
        'Includes customer and people risks',
      ],
      summaryKo: 'IMO는 통합 계획을 조율하고 시너지를 추적하는 소규모 시니어 조직이며, 실행은 현업 리더가 맡습니다. 시너지별 책임자 부재, 권한 없는 보고 조직화, 고객과 사람에 대한 무관심이 대표적 실패 원인입니다.',
    },
    {
      id: 'q14',
      q: 'How would you decide how far to integrate an acquired business? Use the preservation to absorption spectrum.',
      qKo: '인수한 사업을 얼마나 깊이 통합할지 어떻게 결정합니까? 보존에서 흡수까지의 스펙트럼으로 설명해 보십시오.',
      level: 'senior-consultant',
      answer: 'I would ask two questions. Where does the deal\'s value come from: scale and cost, or capabilities and customers that need a degree of independence? And what would be damaged by integrating: brand, culture, talent or customer relationships? If the value is mainly cost and scale, as in a same-sector consolidation, the answer is towards absorption, with fast integration of functions such as procurement, finance and operations. If the value is in a talent-based or distinctive business, such as a specialist consultancy or a software company with its own culture, the answer is towards preservation, with light governance and integration of back-office functions only. Many deals sit in between, a symbiosis approach, where the best of both is blended gradually. The answer can also differ by function, so I would not pick one label for the whole deal.',
      strongIncludes: [
        'Names the two driving questions',
        'Places two examples on the spectrum',
        'Mentions the middle option',
        'Notes the answer can differ by function',
      ],
      summaryKo: '가치의 원천이 규모와 비용인지 독립성이 필요한 역량인지, 통합으로 무엇이 훼손되는지를 묻습니다. 전자는 흡수, 후자는 보존에 가깝고 기능별로 다를 수 있습니다.',
    },
    {
      id: 'q15',
      q: 'How do you retain key people and manage culture differences after a deal?',
      qKo: '딜 이후 핵심 인력을 어떻게 유지하고 문화 차이를 관리합니까?',
      level: 'senior-consultant',
      answer: 'I would start by identifying who matters: the people who hold key customer relationships, technical knowledge or leadership roles. Then I would act early, because uncertainty is what makes people leave. Name leaders as soon as possible, tell staff what is decided and what is not, and give critical people retention arrangements, such as deferred bonuses, linked to staying through the integration. On culture, I would avoid abstract labels and ask practical questions: how are decisions made, how fast, who has authority, and how do teams treat customers? Where differences affect the value case, such as a sales team that must cross-sell, I would address them directly through joint objectives and leadership behaviour. Where they do not, I would accept differences. I would also track attrition by group as an early warning.',
      strongIncludes: [
        'Identifies critical people first',
        'Acts early on communication',
        'Mentions retention arrangements',
        'Treats culture as practical decisions',
      ],
      summaryKo: '핵심 인력을 먼저 식별하고 불확실성을 줄이기 위해 일찍 소통하며 리텐션 보상을 설계합니다. 문화는 의사결정 방식 같은 실무적 질문으로 다루고 이직률을 조기 경보로 추적합니다.',
    },
    {
      id: 'q16',
      q: 'The seller\'s information memorandum claims £30m of synergies. How would you test whether that is credible?',
      qKo: '매도자의 정보 메모랜덤이 3,000만 파운드의 시너지를 주장합니다. 이것이 신뢰할 만한지 어떻게 검증하겠습니까?',
      level: 'manager',
      answer: 'I would first ask whose number it is. A seller\'s synergy claim is a negotiating position: its purpose is to justify a higher price, so I would rebuild it. I would take four steps. First, split it into cost and revenue and into individual levers, so that each has a named action and an owner. Second, check each lever against evidence: benchmark procurement savings on the actual overlapping spend, test overhead savings against the real organisation chart, and ask customers whether they would buy the bundled offer. Third, apply haircuts, with revenue synergies at around half or less and delayed, and subtract one-off costs, phasing and dis-synergies. Fourth, ask who benefits: the part of the value that other bidders could also achieve is not special to us, so it will be competed away in the price. The result is a risk-adjusted figure, and the premium we pay should be a fraction of it.',
      strongIncludes: [
        'Treats the seller claim as a negotiating position',
        'Rebuilds bottom-up with owners',
        'Applies haircut, phasing and one-off costs',
        'Notes synergies available to all bidders',
        'Links result to price discipline',
      ],
      summaryKo: '매도자의 시너지는 협상 입장이므로 직접 재구성합니다. 레버별로 쪼개 근거를 확인하고 할인, 시기 배분, 일회성 비용을 반영하며, 모든 입찰자가 얻을 수 있는 몫은 가격에서 경쟁으로 사라진다는 점까지 봅니다.',
    },
    {
      id: 'q17',
      q: 'Your client closed a £200m acquisition on a growth-and-synergies thesis. The valuers now propose allocating £90m of the price to amortising intangibles, not the £60m the deal team assumed, which leaves less in goodwill. The CFO asks whether this is good or bad news for the board. What do you say?',
      qKo: '고객사가 성장과 시너지 논리로 2억 파운드 인수를 마쳤습니다. 평가 기관은 딜 팀이 가정한 6,000만 파운드가 아니라 9,000만 파운드를 상각 대상 무형자산에 배분하자고 제안하며, 그만큼 영업권은 줄어듭니다. CFO가 이것이 이사회에 좋은 소식인지 나쁜 소식인지 묻습니다. 어떻게 답하겠습니까?',
      level: 'manager',
      answer: 'I would say it is neither: purchase price allocation (PPA) changes how the price is reported, not what was paid or what the business earns, so the cash case is unchanged. What changes is the story. Using the example, with book net assets of £80m and a 25 per cent deferred tax liability, goodwill falls from £75m (£200m less £80m plus £60m less £15m) to £52.5m (£200m less £80m plus £90m less £22.5m). Over an assumed ten-year life, the extra £30m of intangibles adds about £3m a year of amortisation, so reported profit and earnings per share are lower every year from the start. In return, there is less goodwill exposed to a large impairment later. The trade-off is steady, predictable drag versus a lumpy, public write-down if synergies disappoint. My advice has three parts. First, the allocation is a fair value judgement for valuers and auditors, so the board should not pick it to flatter the story, but should challenge the assumptions, such as customer attrition and useful lives, because they should match the deal case. Second, tell investors early about the higher amortisation, and judge the deal on cash returns against the full £200m paid, not reported earnings. Third, whatever the split, goodwill remains the part of the price that depends on growth and synergies, so tie impairment headroom to synergy tracking in the integration plan.',
      strongIncludes: [
        'Says cash paid and real value are unchanged',
        'Computes goodwill under both allocations correctly',
        'Frames the trade-off between steady amortisation and impairment risk',
        'Says the allocation is a fair value judgement, not a presentational choice',
        'Advises on communication and links goodwill to synergy tracking',
      ],
      summaryKo: 'PPA는 가격이 보고되는 방식을 바꿀 뿐 지불한 현금과 사업의 실제 가치는 바꾸지 않습니다. 무형자산 배분이 늘면 영업권은 7,500만에서 5,250만 파운드로 줄고 연간 상각비는 약 300만 파운드 늘어납니다. 꾸준한 이익 부담과 일시적 손상 위험 사이의 절충이며, 배분은 공정가치 판단이므로 이사회는 가정을 점검하고 투자자에게 미리 설명하며 영업권은 시너지 추적과 연결해야 합니다.',
    },
    {
      id: 'q18',
      q: 'You are advising on integration of two similar-sized firms. Should you integrate fast or slowly, and how do you sequence the work?',
      qKo: '비슷한 규모의 두 회사 통합을 자문하고 있습니다. 빠르게 할지 천천히 할지, 업무 순서는 어떻게 정합니까?',
      level: 'manager',
      answer: 'The trade-off is between value and stability. Moving fast captures savings sooner, ends uncertainty for staff and customers, and uses the momentum of the deal. But it raises the risk of errors, key departures and customer losses. Moving slowly protects the business but extends uncertainty and delays benefits. My approach is to sequence by risk and value. First, make leadership and structure decisions quickly, within weeks, because uncertainty at the top damages everything below it. Second, start with integration that is low risk and visible to customers only a little, such as procurement and finance. Third, treat customer-facing work and technology migrations with more care, doing them after the foundations are stable, and avoid doing several big changes in the same customer segment at once. Fourth, set stage gates: move to the next phase only if attrition, service levels and customer retention hold. The right pace depends on the archetype: faster for absorption, slower for preservation.',
      strongIncludes: [
        'Names the value versus stability trade-off',
        'Sequences leadership decisions first',
        'Separates low-risk from customer-facing work',
        'Uses stage gates and metrics',
        'Links pace to archetype',
      ],
      summaryKo: '가치와 안정성 사이의 균형입니다. 리더십과 구조 결정은 빠르게, 구매와 재무 같은 저위험 영역을 먼저, 고객 접점과 기술 이전은 신중하게 진행하고 단계별 게이트를 두며 속도는 통합 유형에 맞춥니다.',
    },
    {
      id: 'q19',
      q: 'A buyer\'s synergy model assumes no customers leave. How would you quantify the dis-synergy risk and change the value case?',
      qKo: '매수자의 시너지 모델은 이탈 고객이 없다고 가정합니다. 역시너지 위험을 어떻게 수치화하고 가치 평가를 어떻게 바꾸겠습니까?',
      level: 'manager',
      answer: 'I would build dis-synergies into the model explicitly. First, identify where customers overlap or depend on one party, for example customers who use both firms as a pair of suppliers and may consolidate away from one, or customers who valued the target\'s independence. Second, estimate attrition with ranges: for example, 3 to 8 per cent of the overlapping revenue in the first two years, tested through customer calls and the history of past mergers in the sector. Third, convert to profit. If £100m of revenue overlaps and 5 per cent leaves, that is £5m of revenue, and at a 30 per cent contribution margin it is £1.5m of lost profit a year, which at an 8 times multiple removes £12m of value. Fourth, run it as a scenario next to the base case and decide how much of the price should be protected, for instance through a contingent payment, or prevented, by an early customer plan. The point is that ignoring dis-synergies makes the value case look better than it is.',
      strongIncludes: [
        'Identifies the source of customer attrition',
        'Estimates a range, not a single point',
        'Converts revenue loss to profit and value',
        'Proposes a scenario and mitigation',
      ],
      summaryKo: '역시너지를 모델에 명시적으로 반영합니다. 고객 이탈 원천을 식별하고 범위로 추정한 뒤 이익과 가치로 환산하며, 시나리오와 완화책을 베이스 케이스 옆에 둡니다.',
    },
    {
      id: 'q20',
      q: 'A large UK retailer plans to buy a smaller UK competitor with £120m of UK turnover. What would you check on competition clearance?',
      qKo: '영국의 대형 소매업체가 영국 매출 1.2억 파운드의 소규모 경쟁사를 인수하려 합니다. 경쟁 심사에서 무엇을 확인하겠습니까?',
      level: 'senior-consultant',
      answer: 'I would check whether the deal falls within the CMA\'s jurisdiction and, if so, whether it raises competition concerns. On jurisdiction, the target\'s UK turnover of £120m exceeds the £100m turnover test that has applied since 1 January 2025, so the deal is within reach. The share of supply test, at 25 per cent or more, could also apply depending on how the market is defined. On substance, I would look at overlaps: which products, in which local areas, how closely the two compete, what the combined share would be, and whether customers or rivals could respond. Notification is voluntary in the UK, but the CMA can call in a deal, so I would plan early engagement and build clearance time into the timetable and the sale and purchase agreement (SPA), including what remedies the buyer would accept. I would confirm the current thresholds with legal advisers.',
      strongIncludes: [
        'States the turnover test and compares it to £120m',
        'Mentions share of supply test',
        'Looks at overlaps and closeness of competition',
        'Notes voluntary regime with call-in risk',
        'Plans timing and remedies',
      ],
      summaryKo: '영국 매출 1.2억 파운드는 1억 파운드 매출 기준을 넘어 CMA 관할에 들어옵니다. 중복 영역과 경쟁의 근접성을 보고, 신고는 자율이지만 CMA의 직권 조사 위험을 감안해 일정과 구제조치를 계획하며 최신 기준은 법률 자문으로 확인합니다.',
    },
  ],
  mistakes: [
    { en: 'Quoting a price without saying whether it is enterprise value or equity value, then mixing the two in the same calculation.', ko: '가격을 말하면서 EV인지 지분가치인지 밝히지 않고, 같은 계산에서 두 개념을 섞어 쓰는 것.' },
    { en: 'Accepting the seller\'s synergy number or the management plan without rebuilding it, and treating revenue synergies as certain as cost savings.', ko: '매도자의 시너지 수치나 경영진 계획을 재구성하지 않고 그대로 받아들이며, 매출 시너지를 비용 절감만큼 확실하다고 보는 것.' },
    { en: 'Forgetting one-off costs to achieve, phasing and dis-synergies, so that run-rate savings are treated as year-one cash.', ko: '시너지 실현 비용, 시기 배분, 역시너지를 빠뜨려 런레이트 절감액을 첫해 현금처럼 취급하는 것.' },
    { en: 'Giving a generic framework answer ("market, competitors, customers") without a hypothesis or a view on what would change the decision.', ko: '가설이나 결정을 바꿀 요인 없이 \'시장, 경쟁사, 고객\' 같은 일반적 프레임워크만 나열하는 것.' },
    { en: 'Treating integration as a project plan, and missing customers, people and the choice of integration approach.', ko: '통합을 프로젝트 계획으로만 보고 고객, 사람, 통합 접근 방식의 선택을 놓치는 것.' },
    { en: 'Paying away all the synergy value in the price, and not saying what share the buyer should keep.', ko: '시너지 가치를 전부 가격으로 내주고, 매수자가 가져가야 할 몫을 말하지 않는 것.' },
    { en: 'Using valuation jargon loosely (multiples, DCF, goodwill) without being able to explain it simply, or giving precise legal advice that belongs to lawyers.', ko: '멀티플, DCF, 영업권 같은 용어를 쉽게 설명하지 못한 채 쓰거나, 변호사의 영역인 법률 조언을 정확한 것처럼 말하는 것.' },
    { en: 'Ending without a recommendation, or recommending "it depends" without saying what it depends on.', ko: '권고안 없이 끝내거나, 무엇에 달려 있는지 말하지 않고 \'경우에 따라 다릅니다\'라고만 하는 것.' },
  ],
  koreanTips: [
    {
      title: { en: 'Lead with the recommendation, then the numbers', ko: '결론(권고안)을 먼저 말하고 숫자는 그다음에' },
      body: {
        en: 'Many Korean candidates build up to the conclusion step by step, which reflects careful reasoning but sounds unsure to a UK interviewer. In a deal case, say what you recommend in the first sentence, then give the two or three numbers behind it.',
        ko: '한국 지원자는 결론을 단계적으로 쌓아 올리는 경우가 많습니다. 신중한 사고를 보여 주는 방식이지만, 영국 면접관에게는 확신이 없는 것처럼 들릴 수 있습니다. 딜 케이스에서는 첫 문장에서 권고안을 말하고, 그 근거가 되는 두세 개의 숫자를 이어서 제시하십시오.',
      },
      example: {
        weak: 'First I will look at the market, then the competitors, then the synergies, and after all of this I think the deal might be acceptable.',
        strong: 'I would proceed to due diligence, open at £165m and walk away above £193m, because net synergies of about £86m leave room for the premium. Let me show the numbers.',
      },
    },
    {
      title: { en: 'Say the assumption before the arithmetic', ko: '계산하기 전에 가정을 먼저 말하기' },
      body: {
        en: 'Valuation and synergy maths depends on assumptions: the multiple, the haircut, the phasing. State each assumption aloud before using it, so the interviewer can accept or change it. It also protects you if the interviewer wants a different figure.',
        ko: '밸류에이션과 시너지 계산은 멀티플, 할인율, 시기 배분 같은 가정에 좌우됩니다. 가정을 사용하기 전에 소리 내어 말하면 면접관이 이를 수용하거나 수정할 수 있습니다. 면접관이 다른 수치를 원할 때도 지원자를 보호해 줍니다.',
      },
      example: {
        weak: 'So the synergy is 12.5 times 8, which is 100.',
        strong: 'I will assume revenue synergies are cut by half and the run-rate is worth 8 times. That gives £12.5m times 8, which is £100m.',
      },
    },
    {
      title: { en: 'Challenge the seller\'s numbers politely and specifically', ko: '매도자의 숫자에는 정중하게, 구체적으로 이의를 제기하기' },
      body: {
        en: 'In due diligence you are expected to doubt claims. Korean workplace habits may make this feel disrespectful, but in this setting scepticism is the job. Challenge the evidence, not the person, and offer a way to test it.',
        ko: '실사에서는 주장을 의심하는 것이 기본 역할입니다. 한국의 직장 문화에서는 무례하게 느껴질 수 있지만, 이 상황에서는 회의적 시각이 곧 업무입니다. 사람이 아니라 근거를 문제 삼고, 검증 방법을 함께 제안하십시오.',
      },
      example: {
        weak: 'I think this forecast may not be completely accurate.',
        strong: 'The plan needs 400 new practices in year one, against a best of 255. I would want to see the pipeline before accepting that.',
      },
    },
    {
      title: { en: 'Explain jargon in one sentence', ko: '전문 용어는 한 문장으로 설명하기' },
      body: {
        en: 'Terms such as EV, PMI, IMO and earn-out are used in Korean consulting in English, and that is fine. But interviewers may check understanding by asking you to explain them simply. Practise a one-sentence definition for each of the main terms.',
        ko: 'EV, PMI, IMO, 언아웃 같은 용어는 한국 컨설팅 현장에서도 영어로 쓰이므로 그대로 사용해도 됩니다. 다만 면접관이 쉽게 설명해 보라며 이해도를 확인할 수 있습니다. 주요 용어마다 한 문장 정의를 미리 연습해 두십시오.',
      },
    },
    {
      title: { en: 'Disagree with the interviewer\'s hint carefully', ko: '면접관의 힌트에 동의하지 않을 때는 신중하게 말하기' },
      body: {
        en: 'If the interviewer suggests a higher synergy or a lower risk and you disagree, say so with a reason and a test. Simply agreeing to avoid friction can look like weak judgement in an M&A role, where independent challenge is valued.',
        ko: '면접관이 더 큰 시너지나 더 낮은 위험을 암시했는데 동의하지 않는다면, 이유와 검증 방법을 들어 의견을 말하십시오. 마찰을 피하려고 그냥 동의하면 독립적 문제 제기를 중시하는 M&A 직무에서는 판단력이 약하다는 인상을 줄 수 있습니다.',
      },
    },
  ],
  glossary: [
    { en: 'Enterprise value (EV)', ko: '기업가치(EV)', definition: { en: 'The value of the whole operating business to all capital providers, before deducting net debt.', ko: '영업 사업 전체의 가치로, 모든 자본 제공자에 대한 것이며 순차입금을 차감하기 전의 금액입니다.' } },
    { en: 'Equity value', ko: '지분가치(주주가치)', definition: { en: 'The value of the company to its shareholders: enterprise value less net debt and other debt-like items.', ko: '주주에게 귀속되는 기업의 가치로, EV에서 순차입금과 기타 부채성 항목을 뺀 금액입니다.' } },
    { en: 'Net debt', ko: '순차입금', definition: { en: 'Borrowings minus cash, often also including lease liabilities and similar debt-like items.', ko: '차입금에서 현금을 뺀 금액이며, 리스 부채 등 부채성 항목을 포함하는 경우도 많습니다.' } },
    { en: 'EBITDA', ko: 'EBITDA(상각전영업이익)', definition: { en: 'Earnings before interest, tax, depreciation and amortisation, used as a proxy for operating cash generation.', ko: '이자, 세금, 감가상각비 및 무형자산상각비 차감 전 이익으로, 영업 현금 창출력의 대용 지표로 쓰입니다.' } },
    { en: 'Valuation multiple', ko: '밸류에이션 멀티플', definition: { en: 'A ratio such as EV to EBITDA used to value a business by comparison with peers or past deals.', ko: 'EV/EBITDA처럼 동종 기업이나 과거 딜과의 비교로 기업가치를 평가하는 비율입니다.' } },
    { en: 'Discounted cash flow (DCF)', ko: '현금흐름할인법(DCF)', definition: { en: 'A valuation method that discounts forecast free cash flows to a present value.', ko: '예상 잉여현금흐름을 현재가치로 할인해 기업가치를 구하는 평가 방법입니다.' } },
    { en: 'Control premium', ko: '경영권 프리미엄', definition: { en: 'The extra price a buyer pays over the undisturbed market price to gain control of a company.', ko: '경영권 확보를 위해 교란되지 않은 시장 가격 위에 매수자가 추가로 지불하는 금액입니다.' } },
    { en: 'Winner\'s curse', ko: '승자의 저주', definition: { en: 'The tendency for the winning bidder in an auction to have overestimated the value of what it won.', ko: '경매에서 낙찰자가 낙찰 대상의 가치를 과대평가했을 가능성이 높은 경향입니다.' } },
    { en: 'Commercial due diligence (CDD)', ko: '상업 실사(CDD)', definition: { en: 'An outside-in review of a target\'s market, competitive position, customers and business plan.', ko: '타깃의 시장, 경쟁 포지션, 고객, 사업 계획을 외부 시각에서 검토하는 실사입니다.' } },
    { en: 'Vendor due diligence', ko: '매도자 실사(VDD)', definition: { en: 'Due diligence reports commissioned by the seller and shared with bidders to speed up the sale.', ko: '매도자가 의뢰해 입찰자에게 공유하는 실사 보고서로, 매각 절차를 빠르게 하는 데 쓰입니다.' } },
    { en: 'Synergy', ko: '시너지', definition: { en: 'Extra value created by combining two businesses that neither could create alone.', ko: '두 사업을 결합해야 만들 수 있는, 어느 한쪽만으로는 불가능한 추가 가치입니다.' } },
    { en: 'Cost to achieve', ko: '실현 비용(cost to achieve)', definition: { en: 'The one-off spending needed to deliver synergies, such as redundancy and system migration.', ko: '시너지를 실현하기 위해 필요한 일회성 지출로, 인력 감축과 시스템 이전 등이 해당됩니다.' } },
    { en: 'Dis-synergy', ko: '역시너지', definition: { en: 'Value lost because of the deal, for example through customer or staff departures.', ko: '딜 때문에 잃게 되는 가치로, 고객이나 직원의 이탈 등이 대표적입니다.' } },
    { en: 'Sale and purchase agreement (SPA)', ko: '매매계약(SPA)', definition: { en: 'The contract by which a buyer agrees to purchase a business, usually its shares, from the seller.', ko: '매수자가 매도자로부터 사업(주로 회사의 주식)을 사기로 합의하는 계약입니다.' } },
    { en: 'Earn-out', ko: '언아웃(조건부 추가 지급)', definition: { en: 'Part of the price paid later and only if the target meets agreed targets after completion.', ko: '가격의 일부를 클로징 이후로 미루어, 합의한 목표를 달성했을 때만 지급하는 방식입니다.' } },
    { en: 'Purchase price allocation (PPA)', ko: '매수가격 배분(PPA)', definition: { en: 'The accounting split of the price paid across acquired assets and liabilities at fair value, with the remainder as goodwill.', ko: '지불한 가격을 인수한 자산과 부채에 공정가치로 배분하는 회계 절차이며, 나머지는 영업권으로 처리됩니다.' } },
    { en: 'Goodwill', ko: '영업권', definition: { en: 'The part of the price that exceeds the fair value of identifiable net assets acquired.', ko: '지불 가격 중 식별 가능한 순자산의 공정가치를 초과하는 부분입니다.' } },
    { en: 'Post-merger integration (PMI)', ko: '인수 후 통합(PMI)', definition: { en: 'The work of combining two businesses after completion to deliver the value case.', ko: '클로징 후 두 사업을 결합해 딜의 가치 시나리오를 실현하는 작업입니다.' } },
    { en: 'Integration management office (IMO)', ko: '통합 관리 조직(IMO)', definition: { en: 'A senior coordination team that runs the integration plan and tracks synergies.', ko: '통합 계획을 운영하고 시너지를 추적하는 시니어급 조율 조직입니다.' } },
    { en: 'Day 1 / Day 100', ko: 'Day 1 / Day 100', definition: { en: 'The first day of combined ownership and the first 100-day milestone for the integration plan.', ko: '결합된 소유 체제의 첫날과, 통합 계획의 첫 100일 이정표를 가리킵니다.' } },
    { en: 'Customer referencing', ko: '고객 레퍼런스 인터뷰', definition: { en: 'Interviews with a target\'s customers during due diligence to test satisfaction, loyalty and future spend.', ko: '실사 중 타깃의 고객을 인터뷰해 만족도, 충성도, 향후 지출 의향을 검증하는 것입니다.' } },
    { en: 'Net revenue retention', ko: '순매출 유지율', definition: { en: 'Revenue now from last year\'s customers as a share of their revenue a year ago, including price rises and churn.', ko: '작년 고객이 올해 창출하는 매출을 작년 매출 대비 비율로 나타낸 것으로, 가격 인상과 이탈을 반영합니다.' } },
    { en: 'Share deal / asset deal', ko: '주식 인수 / 자산 인수', definition: { en: 'Buying the company\'s shares and so the whole entity, or buying selected assets and liabilities only.', ko: '회사의 주식을 사서 법인 전체를 인수하거나, 선택한 자산과 부채만 인수하는 방식입니다.' } },
    { en: 'Competition and Markets Authority (CMA)', ko: '영국 경쟁시장청(CMA)', definition: { en: 'The UK authority that can review mergers for their effect on competition.', ko: '합병이 경쟁에 미치는 영향을 심사할 수 있는 영국의 기관입니다.' } },
  ],
  marketNotes: [
    {
      market: 'us',
      note: {
        en: 'In the United States, deals above a size threshold must be notified to the Federal Trade Commission and the Department of Justice under the Hart-Scott-Rodino (HSR) Act, and cannot complete until a waiting period ends. Unlike the UK regime, this filing is mandatory, not voluntary. The size-of-transaction threshold is adjusted each year; the FTC set it at $133.9 million for 2026, effective 17 February 2026. Check the current figure before relying on it.',
        ko: '미국에서는 일정 규모를 넘는 딜은 Hart-Scott-Rodino(HSR)법에 따라 FTC와 법무부(DOJ)에 신고해야 하며, 대기 기간이 끝나기 전에는 클로징할 수 없습니다. 신고가 자율인 영국과 달리 의무라는 점이 다릅니다. 거래 규모 기준은 매년 조정되며, FTC는 2026년 기준을 1억 3,390만 달러(2026년 2월 17일 시행)로 정했습니다. 사용 전에 최신 수치를 확인하십시오.',
      },
    },
  ],
  sources: [
    {
      title: 'Mergers: guidance on the CMA\'s jurisdiction and procedure',
      publisher: 'Competition and Markets Authority (GOV.UK)',
      url: 'https://assets.publishing.service.gov.uk/media/6900e39e87219d3b21b9aa9c/mergers_guidance_on_the_CMA_s_jurisdiction_and_procedure.pdf',
      checked: '2026-12',
      supports: 'UK turnover test (£100m), share of supply test (25%), hybrid test (33% share and £350m turnover) and £10m safe harbour, as applied from 1 January 2025.',
    },
    {
      title: 'New HSR thresholds and filing fees for 2026',
      publisher: 'US Federal Trade Commission',
      url: 'https://www.ftc.gov/enforcement/competition-matters/2026/01/new-hsr-thresholds-filing-fees-2026',
      checked: '2026-12',
      supports: 'US HSR size-of-transaction threshold of $133.9m, effective 17 February 2026.',
    },
    {
      title: 'Panel Statement 2024/24: Instrument 2024/3, companies to which the Takeover Code applies',
      publisher: 'The Takeover Panel',
      url: 'https://thetakeoverpanel.org.uk/wp-content/uploads/2024/11/Panel-Statement-2024_24.pdf',
      checked: '2026-12',
      supports: 'Final Code scope rules in effect from 3 February 2025 (UK, Channel Islands and Isle of Man companies; UK, Channel Islands or Isle of Man trading venues) and the two-year transitional regime to early February 2027 (secondary sources differ between 2 and 3 February).',
    },
    {
      title: 'Government proposes amendments to the UK competition regime: what you need to know',
      publisher: 'Linklaters (law firm commentary on the DBT consultation of 20 January 2026)',
      url: 'https://www.linklaters.com/insights/blogs/linkingcompetition/2026/january/government-proposes-amends-to-uk-competition-regime-what-you-need-to-know',
      checked: '2026-12',
      supports: 'January 2026 DBT consultation proposing to restrict the factors considered under the share of supply test; a proposal only, not law.',
    },
  ],
};
