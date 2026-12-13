import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'm-and-a',
  kind: 'specialism',
  title: { en: 'M&A and deals', ko: '' },
  summary: {
    en: 'Deal lifecycle, commercial due diligence, synergies, valuation basics and post-merger integration, pitched for consulting interviews.',
    ko: '',
  },
  seo: {
    title: { en: 'M&A consulting interview prep: DD, synergies, PMI', ko: '' },
    description: {
      en: 'Prepare for M&A consulting interviews: commercial due diligence, synergies, valuation basics, integration, two worked cases and 20 practice questions.',
      ko: '',
    },
  },
  updated: '2026-12',
  overview: {
    en: 'M&A work in consulting sits in deal teams at the Big Four and in the M&A practices of strategy firms. You will be asked to judge whether a deal creates value, test a seller\'s story with evidence, size and phase synergies, and plan how two organisations come together. You are not expected to be an investment banker, but you must be fluent in a small set of ideas: enterprise value versus equity value, multiples, why revenue synergies are discounted, and why integration, not signing, is where most value is won or lost.',
    ko: '',
  },
  interviewersTest: [
    { en: 'Whether you can separate a deal story (what the seller says) from deal evidence (what a buyer can verify).', ko: '' },
    { en: 'Comfort with valuation basics: EV to equity bridge, multiples, and what a premium must be paid for.', ko: '' },
    { en: 'Judgement on synergies: sizing them, phasing them, netting off one-off costs, and haircutting them honestly.', ko: '' },
    { en: 'Structured thinking in a due diligence setting: hypotheses, red flags, and what would change the price or the decision.', ko: '' },
    { en: 'Awareness that integration is a business problem about people, customers and sequencing, not a project plan.', ko: '' },
    { en: 'Clear numbers under pressure, and a recommendation that says what you would do and what would change your mind.', ko: '' },
  ],
  knowledge: [
    {
      id: 'deal-lifecycle',
      heading: { en: 'The deal lifecycle and where consultants work', ko: '' },
      body: `A deal runs through six broad stages, and consultants appear in most of them.

- Strategy and target screening: the buyer decides why it wants to buy and which companies fit. Strategy firms and in-house corporate development teams work here.
- Approach and preliminary valuation: first contact, an indicative offer, and often a short exclusivity period.
- Due diligence: the buyer tests the seller's claims. Financial due diligence checks the numbers, legal due diligence checks contracts and liabilities, tax due diligence checks structure and exposures, and commercial due diligence (CDD) checks the market and the business plan. Deals teams at the Big Four and specialist advisers do most of this.
- Negotiation and signing: price, structure, warranties and protections are agreed and the sale and purchase agreement (SPA) is signed.
- Completion: conditions are met, including any regulatory clearance, and ownership passes. In many deals there is a gap between signing and completion.
- Integration: the two businesses are combined, or a new owner starts to run the target. This is where synergies are delivered or lost.

Consultants work on the buy side (supporting a corporate or private equity buyer), the sell side (preparing a vendor due diligence report or an equity story), or for the merged business after completion. A common interview framing is "Our client wants to buy X: advise them." Decide first which stage you are in. A screening question needs a strategic fit answer. A due diligence question needs evidence and risk. An integration question needs sequencing and people.

Two further ideas help. First, buyers fall into two broad groups. A strategic buyer (a corporate in the same or an adjacent sector) can pay more because it can capture synergies. A financial buyer (private equity) pays for cash flow and improvement it can achieve alone, so it usually leans on a business plan and leverage rather than synergies. Second, the buyer's information is always weaker than the seller's. Much of due diligence is about reducing that gap before money changes hands.`,
      summaryKo: '',
    },
    {
      id: 'commercial-due-diligence',
      heading: { en: 'Commercial due diligence: what to test', ko: '' },
      body: `Commercial due diligence asks one question: will this business earn what the plan says it will, given the market it sells into? It is outward looking. Financial due diligence asks whether past numbers are right; CDD asks whether future numbers are believable.

A reliable structure has four blocks.

- The market: size, growth, and what drives growth (volume, price, mix). Split the market into segments and check that the target is in the growing ones. Triangulate the market size from the top down and from the bottom up, rather than trusting one report.
- Competitive position: market share and its trend, how the target wins (price, product, service, relationships), who is gaining on it, and whether new entrants or substitutes threaten the position.
- Customers: who buys, how loyal they are, and why. Customer referencing means interviewing a sample of customers, chosen by the buyer's adviser and not only by the seller, about satisfaction, switching intent and likely future spend. Look at concentration (a single customer above, say, 20 per cent of revenue is a risk), contract length, churn, and net revenue retention.
- The management plan: bridge from last year's revenue and margin to the plan, and ask what has to be true for each step. Compare plan growth with market growth. The gap must come from share gain, new products, new geographies or price, and each needs evidence.

Typical red flags: growth that relies on winning share the target has never won before; a hockey-stick forecast after a flat history; concentration in one customer or channel; a recent price rise that has not yet shown up as churn; reported growth that is mostly one-off or acquisition-driven; and management who cannot name their competitors.

The output is not a verdict on whether the company is good. It is a view on how much of the plan is reliable. Build a base case that the evidence supports and compare it with the management case. The difference becomes a price conversation, a structure conversation (such as an earn-out), or a walk-away.`,
      summaryKo: '',
    },
    {
      id: 'synergies',
      heading: { en: 'Synergies: sizing, phasing and credibility', ko: '' },
      body: `A synergy is value the combined business creates that the two firms could not create apart. Buyers use synergies to justify paying more than the standalone value. Sellers know this and try to capture some of that value in the price.

Cost synergies are the more reliable kind. Typical sources are procurement (bigger volumes, fewer suppliers), overheads (duplicate head office, finance, IT), and footprint (fewer sites, plants or branches). They are largely within management's control.

Revenue synergies are less reliable. Typical sources are cross-selling products to each other's customers, entering new geographies through the other firm's network, and bundling. They depend on customers and competitors behaving as hoped, so buyers normally apply a heavy haircut, often 50 per cent or more of the headline, and they arrive later than cost synergies.

Always net off three things.

- One-off costs to achieve: redundancy, system migration, site closure, rebranding, advisers. A rule of thumb is that costs to achieve run at around one to one and a half times the annual run-rate cost saving, but check with a bottom-up view.
- Phasing: synergies build over two to three years; they do not appear on day one. A £10m run-rate saving may deliver £3m in year one.
- Dis-synergies: customers who leave because of the deal, staff who resign, a supplier who reprices, or a competitor who exploits the disruption. These are real and often ignored in seller presentations.

A synergy case is credible when it is built bottom-up, named by owner, and tied to specific actions. It is weaker when it is a percentage of combined cost taken from a benchmark. Ask who will deliver each line, by when, and what must be decided first.

Finally, ask who gets the benefit. If the buyer pays a premium equal to the whole value of the synergies, the buyer's shareholders have given all the gain to the seller's. A common discipline is to pay away only part of the risk-adjusted synergy value.`,
      summaryKo: '',
    },
    {
      id: 'valuation-basics',
      heading: { en: 'Valuation basics a consultant needs', ko: '' },
      body: `You do not need to build a full model in an interview, but you must be fluent in these ideas.

Enterprise value (EV) is the value of the operating business to all capital providers. Equity value is what is left for shareholders. The bridge is: equity value equals EV minus net debt, where net debt is borrowings (and often lease liabilities and pension deficits, depending on convention) minus cash. A buyer of 100 per cent of the shares pays equity value but takes on the net debt, so EV is the true price of the business. Always say which one you are quoting.

Multiples are the quick way to value. EV divided by EBITDA is the most common, because it ignores capital structure and, to a degree, tax and accounting choices. Use comparable listed companies and recent comparable transactions. Multiples mislead when companies differ in growth, margins, capital intensity or cyclicality, when EBITDA is not a good proxy for cash (heavy capital expenditure), and when earnings are temporarily high or low. Adjust EBITDA for one-offs and be explicit about it.

Discounted cash flow (DCF) values a business as the present value of its future free cash flows, plus a terminal value. The intuition matters more than the mechanics: value rises with cash flow, growth and lower risk, and falls with a higher discount rate. Most of the value often sits in the terminal value, so small changes in the discount rate or long-term growth move the answer a lot.

A control premium is the extra a buyer pays over the undisturbed share price to gain control. It reflects the buyer's ability to change strategy, extract synergies and make decisions. Premiums are often cited in a broad range of 20 to 40 per cent over market price, but treat any such range as indicative, not a rule.

Why do acquirers overpay? The winner's curse: in a competitive auction, the bidder who values the target most highly wins, and is therefore the one most likely to have overestimated it. Add optimism about synergies, deal momentum, advisers paid on completion, and the desire not to lose, and it is easy to see why many deals destroy value for the buyer.`,
      summaryKo: '',
    },
    {
      id: 'deal-structures',
      heading: { en: 'Deal structures in brief', ko: '' },
      body: `Interviewers do not expect legal detail, but you should know the commercial logic of the main structures.

Share deal versus asset deal. In a share deal, the buyer purchases the shares of the company and so acquires the whole entity: its assets, contracts, employees and also its liabilities, known and unknown. It is simpler to execute because contracts and staff usually stay where they are. In an asset deal, the buyer chooses the assets and liabilities it wants, which limits inherited risk and can give tax advantages in some cases, but contracts, permits and employees often need to be transferred one by one, which is slower and more complex. A buyer who is worried about hidden liabilities tends to prefer an asset deal; a seller usually prefers a share deal because it is cleaner. Tax and legal advisers decide the final answer, so say you would involve them.

Earn-outs. An earn-out makes part of the price depend on the target hitting agreed targets after completion, for example revenue or EBITDA in the following two years. It bridges a price gap: the seller believes the plan, the buyer does not, so the seller gets paid only if the plan is delivered. The risks are disputes about how the target is run after the deal, because the seller may want to maximise short-term earnings while the buyer wants to integrate. Clear definitions and some operating protection for the earn-out period reduce disputes. Earn-outs work badly when the buyer plans to integrate the target deeply, as the target's own results then become hard to measure.

Other protections you may mention briefly are warranties and indemnities (the seller promises facts about the business and compensates the buyer if they are false), deferred consideration, a locked-box mechanism or a completion accounts adjustment (two ways to settle the price between signing and completion), and conditions precedent such as regulatory clearance.

The consulting point is that structure is a risk allocation tool. When there is a gap in belief about the future, structure can bridge it. When there is a gap in belief about the past, protections and price adjustments do the job.`,
      summaryKo: '',
    },
    {
      id: 'post-merger-integration',
      heading: { en: 'Post-merger integration: from Day 1 to Day 100 and beyond', ko: '' },
      body: `Most deal value is delivered or destroyed after signing. Post-merger integration (PMI) is the work of combining the businesses to capture the value that justified the price.

Governance. Large integrations set up an integration management office (IMO): a small, senior team that owns the integration plan, tracks synergies, resolves conflicts between functions, and reports to a steering committee. The IMO coordinates; the business leaders deliver. Without an owner for each synergy line, savings are promised but nobody is accountable.

Timeline. Day 1 is the first day of combined ownership. The goal is safety and clarity: staff are paid, customers are served, systems work, leadership roles and reporting lines are announced, and communication is clear. Day 100 is the first milestone for the main plan: the organisation design, the synergy plan, early wins, and the critical decisions about systems and sites. The full integration may take two to three years.

Integration archetypes. A widely used lens, set out by Haspeslagh and Jemison in Managing Acquisitions (1991), asks two questions: how much does the deal depend on strategic interdependence, and how much does the target need autonomy to keep its value? The answers point to a spectrum from preservation (the target stays largely independent, with light touch governance) through symbiosis (a gradual blend of the best of both) to absorption (the target is fully merged into the acquirer). A talent-based business, such as a creative agency, sits towards preservation. A same-sector consolidation to remove cost sits towards absorption.

People and culture. People leave when they are uncertain. Name key leaders early, set retention arrangements for critical staff, communicate often, and be honest about what will change. Culture differences are real, but treat them as practical questions: how decisions are made, how fast, and who has authority.

Customers. The most under-managed risk is customer attrition during the distraction of integration. Protect the commercial front line and agree communications for the top accounts.

Sequencing trade-offs. Moving fast captures savings and ends uncertainty, but increases the risk of mistakes and departures. Moving slowly protects the business but extends uncertainty and delays value. The right pace depends on the archetype and on the value at risk.`,
      summaryKo: '',
    },
    {
      id: 'uk-regulatory',
      heading: { en: 'UK notes: merger control and takeovers', ko: '' },
      body: `In the UK, mergers can be reviewed by the Competition and Markets Authority (CMA). The CMA's powers apply where a transaction creates a relevant merger situation, meaning two or more enterprises cease to be distinct and a jurisdictional test is met. Since 1 January 2025, under the Digital Markets, Competition and Consumers Act 2024, the main tests are as follows.

- The turnover test: the UK turnover of the enterprise being acquired exceeds £100 million.
- The share of supply test: the merged parties together supply or acquire at least 25 per cent of goods or services of a particular description in the UK or a substantial part of it, and the merger increases that share.
- The hybrid test: one party has at least a 33 per cent share of supply and UK turnover above £350 million, and the other party has a UK nexus. This is aimed at larger firms buying smaller ones whose turnover is below the old threshold.
- A safe harbour: where each party's UK turnover is below £10 million, the CMA does not review the deal under the share of supply test.

Notification in the UK is voluntary, but the CMA can investigate a deal that has not been notified, and can impose an order to hold the businesses separate while it reviews. For that reason, parties to deals with competitive overlaps normally engage with the CMA before or soon after signing. In an interview, say what you would check: overlaps in products and geographies, combined shares, and the closeness of competition. Always confirm current thresholds before relying on them, because they are set by statute and guidance and change.

Listed targets. If the target is a UK company whose shares are admitted to trading on a UK regulated market or a UK multilateral trading facility such as AIM, the Takeover Code, administered by the Takeover Panel, governs the bid. It sets rules for how offers are made and how shareholders are treated. You are unlikely to be tested on detail, but you should know that a public-to-private deal has a more constrained timetable and disclosure regime than a private sale.

For other markets, see the market notes on this page for the main practical difference you might meet.`,
      summaryKo: '',
    },
  ],
  frameworks: [
    {
      id: 'cdd-workstreams',
      name: { en: 'CDD workstream map: market, position, customers, plan', ko: '' },
      whatItIs: 'A four-block structure for commercial due diligence. It tests the market (size, growth, drivers), the target\'s competitive position, its customers (loyalty, concentration, referencing), and the management plan (what must be true). It is a common-sense grouping used in practice, not a trademarked model.',
      howToUse: 'State the question first: "Will this business deliver the plan?" Then name the four blocks and attach a hypothesis to each. For example: "I would expect the market to grow at around 5 per cent, so the plan\'s 15 per cent growth needs share gain. I would test that through customer calls and win/loss data." End by saying what would change the price.',
      whenNotToUse: 'Do not use it for a sell-side or strategic-fit question, where the issue is why to buy or sell, not whether the plan is believable. Do not recite the four blocks like a list when the interviewer has already told you the concern (for example, customer churn). Go straight to that block and go deeper.',
      summaryKo: '',
    },
    {
      id: 'synergy-bridge',
      name: { en: 'Synergy bridge: gross, haircut, phased, net', ko: '' },
      whatItIs: 'A way to turn a headline synergy number into a value you would pay for. Start with gross run-rate cost and revenue synergies, apply a haircut to each, phase the benefits over time, subtract one-off costs and dis-synergies, and capitalise the result or discount it.',
      howToUse: 'Say it in order: "Let me separate cost from revenue synergies. I would take cost synergies mostly at face value after a bottom-up check, and revenue synergies at half. Then I would phase them over three years and deduct the one-off cost to achieve." Give numbers at each step so the interviewer can follow.',
      whenNotToUse: 'Do not use it when there is no real operating overlap, such as a financial buyer with no portfolio link. Value there comes from the plan and operational improvement, not from synergies. Also do not let it hide the strategic question: a deal with big synergies can still be a poor fit if it distracts the buyer from its core business.',
      summaryKo: '',
    },
    {
      id: 'ev-equity-bridge',
      name: { en: 'EV to equity value bridge', ko: '' },
      whatItIs: 'The arithmetic that converts the value of the operating business (enterprise value) into the value of the shares (equity value): equity value equals enterprise value less net debt, plus or minus other debt-like and cash-like items such as leases, pension deficits and minority interests.',
      howToUse: 'Whenever a price or multiple is mentioned, ask "Is that enterprise value or equity value?" Then do the bridge in one line: "EV of £200m less net debt of £50m gives equity of £150m." If the interviewer gives a multiple of EBITDA, multiply to get EV before bridging.',
      whenNotToUse: 'Do not apply it mechanically to banks and insurers, where debt is part of the operating business and valuations are typically done on equity directly using measures such as price to book. Do not spend time on small debt-like items in a short case unless asked.',
      summaryKo: '',
    },
    {
      id: 'integration-archetypes',
      name: { en: 'Integration archetypes (after Haspeslagh and Jemison)', ko: '' },
      whatItIs: 'A lens from Philippe Haspeslagh and David Jemison, Managing Acquisitions (1991). It links the integration approach to two factors: the need for strategic interdependence between the firms and the need to keep the target\'s autonomy. The result is a spectrum from preservation, through symbiosis, to absorption (the authors also describe a holding approach with little integration).',
      howToUse: 'Ask the two questions about the case: where does the value come from, and what would be damaged by integrating? Then place the deal on the spectrum and say what that implies for the first 100 days: "This is a talent business, so I would preserve the brand and team and integrate only back-office functions."',
      whenNotToUse: 'Do not pick one archetype for the whole deal if different functions need different treatment: for example, absorb finance and procurement but preserve sales. Do not use it as a label to avoid the real work of deciding which decisions to take on Day 1 and which to defer.',
      summaryKo: '',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: 'Should Brindle Foods buy Aldwick Meals?', ko: '' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: 'The question', ko: '' },
          interviewer: 'Our client is Brindle Foods, a UK maker of chilled ready meals with £600m revenue, sold mainly through three national supermarkets. The board is considering buying Aldwick Meals, a smaller UK competitor with £150m revenue. The seller expects around £180m for the business with no debt owed. Should Brindle go ahead?',
          candidate: 'Thank you. Let me check I have the question right: Brindle is deciding whether to buy Aldwick at about £180m, and I am being asked for a recommendation. I would like to ask a few clarifying questions, then take a minute to structure my thinking.',
          notes: 'Playing the question back, in one sentence, shows control. Weaker candidates start listing factors straight away.',
        },
        {
          kind: 'clarify',
          heading: { en: 'Clarifying questions', ko: '' },
          interviewer: 'Brindle wants growth beyond its current customers and has cash and bank facilities available. Aldwick is profitable, has EBITDA of £15m, and the £180m is the enterprise value (it has no net debt). Brindle expects to run both businesses and has not ruled out closing a site. Brindle\'s board wants a view on value, not a full integration plan.',
          candidate: 'That helps. So the price is £180m for the whole business, which is 12 times EBITDA of £15m. My question is whether the value Brindle gets is higher than £180m. I would ask three more things. First, is Brindle\'s objective growth, cost, or both? Second, what is the overlap in customers and products? Third, are there competition issues, since both firms sell to the same supermarkets? I will take the answers as: growth and cost, a large overlap in customers, and competition review to be assumed manageable for now.',
          notes: 'The strong move is to compute the multiple at once (180 divided by 15 is 12) and link the question to value. A competition flag shows commercial awareness.',
        },
        {
          kind: 'structure',
          heading: { en: 'Structure', ko: '' },
          interviewer: 'Go ahead. Take a minute and tell me how you would approach it.',
          candidate: 'My answer will turn on one comparison: what Aldwick is worth to Brindle compared with what Brindle must pay. I would break it into four parts. One, strategic fit: does Aldwick give Brindle something it cannot easily get otherwise, such as new customers, products or capacity? Two, standalone value: is 12 times EBITDA fair for Aldwick on its own, given its growth and margins? Three, synergies: how much extra value does Brindle create by owning it, net of cost to achieve and risk? Four, risks and price discipline: what could go wrong, and how much of the synergy value should Brindle pay away? My hypothesis is that the deal works if Brindle pays no more than about half of the risk-adjusted synergies above standalone value. I would like to start with the numbers.',
          notes: 'The hypothesis is stated up front and a pay-away rule is attached to it. Avoid a generic list such as "market, competition, company" without a view.',
        },
        {
          kind: 'analysis',
          heading: { en: 'Standalone value and fit', ko: '' },
          interviewer: 'Aldwick has grown revenue at 3 per cent a year. Comparable UK food manufacturers have traded at around 9 to 11 times EBITDA. What do you conclude?',
          candidate: 'The ask of 12 times is above the comparable range of 9 to 11 times, and Aldwick grows slowly at 3 per cent, so I do not see a growth case for a premium multiple. Standalone, I would value Aldwick at about 10 times, which is £150m on £15m of EBITDA. That means the seller wants £30m above standalone value. The question is whether synergies justify £30m. Strategically, there is a fit: the overlap in customers means shared customer relationships and procurement scale, but it also raises two worries, concentration on the same three supermarkets and a possible competition review.',
          notes: 'The candidate picks the middle of the range with a reason and turns the gap (£180m less £150m) into a clear test. Weaker answers accept the seller\'s price as the starting point.',
        },
        {
          kind: 'exhibit',
          heading: { en: 'Aldwick financials and synergy estimate', ko: '' },
          interviewer: 'Here is a summary of Aldwick\'s latest year and Brindle\'s synergy team\'s first estimate. What do you notice?',
          candidate: 'Two things stand out. First, about two thirds of the headline synergy (£10m of £15m) is cost, and cost is more reliable, so the quality of the case is reasonable. Second, the revenue synergy of £20m of extra sales is aggressive for a business growing 3 per cent a year, so I would haircut it. For overheads, I would want to know which roles actually go and whether they are in the part of the business that needs to stay for Aldwick\'s customers. Procurement of 4 per cent on £75m of ingredients and packaging looks plausible given the combined volume. Let me do the maths on the value.',
          exhibit: {
            title: { en: 'Aldwick last year and the synergy team\'s first estimate', ko: '' },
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
          heading: { en: 'Value the synergies and set a price', ko: '' },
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
            'Simplification: pre-tax, no discounting of the phasing. Rounded at the end.',
          ],
          notes: 'Strong candidates state the answer, show each line aloud, and say which simplifications they have made. The downside test is what moves the answer from "yes" to "yes, but".',
        },
        {
          kind: 'brainstorm',
          heading: { en: 'Risks and dis-synergies', ko: '' },
          interviewer: 'What could go wrong that the synergy estimate does not show?',
          candidate: 'I would group risks into customers, people, and regulation. On customers, both firms sell to the same three supermarkets. A supermarket may use the merger to renegotiate prices or move volume to another supplier to avoid dependence on one firm, which would be a dis-synergy. On people, cuts of a quarter of Aldwick\'s overheads could cause key sales and technical staff to leave. On regulation, a combined share of supply in a category could draw a competition review, which would delay completion and may require a remedy such as selling part of the business. A fourth risk is timing: phasing means the first-year benefit is lower than run-rate, so the payback of the £14m is not immediate.',
          notes: 'Notice that the answer connects every risk to a number in the case: price renegotiation to revenue, staff departure to overheads, review to timing. Generic risk lists score poorly.',
        },
        {
          kind: 'synthesis',
          heading: { en: 'Recommendation', ko: '' },
          interviewer: 'The CEO is in the lift with you. What do you tell her?',
          candidate: 'I recommend that Brindle proceeds to detailed due diligence, but bids no more than about £180m and aims lower. The reason is that Aldwick is worth around £150m standalone and about £86m of net synergy value could be created, so £180m leaves meaningful value for Brindle if cost synergies are delivered. The risk is that the case relies on £10m of cost savings and a business that sells to the same three customers, so I would test the overhead plan bottom-up and check customer reactions before signing. If cost synergies come in below about 60 per cent of plan, I would walk away, because the premium would then consume almost all of the value. Next steps are a competition assessment, customer calls and a bottom-up synergy plan.',
          notes: 'Answer first, three reasons, one risk, one walk-away condition, next steps. That is the shape a CEO can act on.',
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: 'Commercial due diligence on Medlink Dental Software', ko: '' },
      format: 'interviewer-led',
      level: 'consultant',
      minutes: 25,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: 'Context', ko: '' },
          interviewer: 'A private equity fund is considering buying Medlink, a UK software business that sells practice management software on subscription to dental practices. Medlink has £24m of annual recurring revenue (ARR) from 1,200 practices. Management\'s plan shows ARR growing 25 per cent a year for three years. The fund has hired your team to do commercial due diligence. First question: what do you need to find out?',
          candidate: 'The central question is whether Medlink can deliver 25 per cent growth for three years. I would test four things. First, the market: how big it is and how fast it is growing, because plan growth above market growth must come from share gain. Second, Medlink\'s position: its share, its win rate against competitors, and why customers choose it. Third, customers: how many leave each year, how much existing customers spend over time, and what they say when we call them. Fourth, the plan itself: where each part of the growth comes from. My starting hypothesis is that the market grows more slowly than 25 per cent, so the plan depends on a step-up in new customer wins that I need to check against history.',
          notes: 'The answer starts with the single question the work must answer. Following four blocks gives structure, and the hypothesis tells the interviewer where you will go first.',
        },
        {
          kind: 'structure',
          heading: { en: 'Which evidence first?', ko: '' },
          interviewer: 'You have two weeks. What are the first three pieces of evidence you would request, and why?',
          candidate: 'First, a customer-level ARR file by month: this shows new customers, churn, and price changes in one place, and it lets me rebuild the growth bridge myself. Second, the sales pipeline and win-loss records for the last two years, to see whether new wins are accelerating. Third, a list of customers, including recently lost ones, so that I can arrange calls that are not only chosen by management. Market reports I can source myself, so I would not ask the company for those. I would start with the customer file because, if the bridge does not support the plan, the rest of the work is about by how much.',
          notes: 'Ranking evidence by its power to answer the main question is the skill being tested. A list of ten documents with no priority is a weak answer.',
        },
        {
          kind: 'exhibit',
          heading: { en: 'Market and share', ko: '' },
          interviewer: 'Here is the market view from our research. What does it say about the plan?',
          candidate: 'The market is £400m growing 6 per cent a year, so Medlink starts with 6 per cent share, which is 24 over 400. In three years, the market would be about £476m. The plan has Medlink at £46.9m, which is about 9.8 per cent share, so Medlink would need to gain almost four points of share, or grow its relative share by about 60 per cent, in three years. If share stayed constant at 6 per cent, Medlink would reach about £28.6m, equivalent to 6 per cent growth a year. The plan is therefore betting on a major gain in share, and I would want to see why that is likely.',
          exhibit: {
            title: { en: 'UK dental practice software market', ko: '' },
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
          heading: { en: 'New customer history', ko: '' },
          interviewer: 'The customer file shows the following. Management says 12 per cent of customers leave each year and it can raise prices 4 per cent on those who stay. What does the plan need from new customers in year one?',
          candidate: 'I would start with what existing customers deliver, then see what is left to win. Next year the plan needs ARR of £30m, which is 24 times 1.25. We lose 12 per cent of today\'s £24m, so £2.88m leaves and £21.12m stays. A 4 per cent price rise takes that to about £21.96m. That means new customers must bring £8.04m. At around £20k per practice, that is roughly 400 new practices in one year. In the last three years, Medlink added 210, 240 and 255. So the plan needs about 60 per cent more new wins than ever achieved, in year one.',
          exhibit: {
            title: { en: 'Medlink history and assumptions', ko: '' },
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
            'After 4% price rise: 21.12 x 1.04 = £21.96m (to two decimals, £21.9648m)',
            'New-customer ARR needed: 30.0 - 21.96 = £8.04m',
            'Practices needed: £8.04m / £0.02m = about 402',
            'Versus this year: 402 / 255 = 1.58x, so about 58% more than the best year',
          ],
        },
        {
          kind: 'maths',
          heading: { en: 'A base case', ko: '' },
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
          heading: { en: 'Customer calls', ko: '' },
          interviewer: 'We called 15 customers, 12 of which were positive about the product. Four mentioned a competitor with a cheaper module. How do you interpret that, and what else would you do?',
          candidate: 'Twelve of fifteen positive is encouraging but I would not stop there, for two reasons. First, the sample is small and may be biased: who chose the 15? I would add calls to lost customers and to practices that chose a competitor. Second, four mentions of a cheaper module point to price pressure, which matters because the plan assumes a 4 per cent price rise. I would ask what customers would do if the price went up, and whether the cheaper module is a substitute or a different tier. I would also use the calls to learn how the buying decision is made, and I would triangulate with data: win-loss records and churn by customer size.',
          notes: 'Strong answers question the sample, connect the finding to a plan assumption, and propose a way to confirm it with data.',
        },
        {
          kind: 'analysis',
          heading: { en: 'What would change the price?', ko: '' },
          interviewer: 'The fund\'s partner asks how this should affect what they pay. What do you say?',
          candidate: 'I would separate three things. The first is the base case: with growth of around 14 per cent, any valuation built on 25 per cent growth is too high. The second is the gap between the plan and the base case, which can be handled through structure, for example an earn-out that pays more if year-one and year-two ARR reach agreed levels. The third is risk factors that would move us further down: customer concentration, the price pressure we heard in calls, and whether the new-wins pipeline is real. I would also point out what supports the price: low churn and recurring revenue make the base case more reliable than in most software businesses.',
          notes: 'The link from evidence to price and structure is the deliverable. Do not stop at "the plan looks aggressive".',
        },
        {
          kind: 'synthesis',
          heading: { en: 'Summary for the partner', ko: '' },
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
      qKo: '',
      level: 'consultant',
      answer: 'A deal runs from strategy and target screening, through approach and valuation, due diligence, negotiation and signing, completion, and integration. Consultants add value at each end of that chain more than in the middle. Early on, strategy teams help a buyer decide why it wants a deal and which targets fit. During due diligence, Big Four deals teams and specialist advisers test the seller\'s claims: financial, tax, legal and commercial. After completion, consultants help set up an integration management office, plan synergies and design the combined organisation. On the sell side, they prepare vendor due diligence and shape the equity story. I would add that value is lost most often after signing, so integration is where the work matters most.',
      strongIncludes: [
        'Names the main stages in order',
        'Distinguishes buy side from sell side',
        'Names the types of due diligence',
        'Links integration to value delivery',
      ],
      summaryKo: '',
    },
    {
      id: 'q02',
      q: 'What is commercial due diligence and how does it differ from financial due diligence?',
      qKo: '',
      level: 'consultant',
      answer: 'Commercial due diligence tests whether a business will deliver its future plan given its market, competitors and customers. Financial due diligence tests whether the historical numbers are accurate and what earnings and cash really look like, including quality of earnings, working capital and debt-like items. So one looks forward and outward, the other looks back and inward. In practice they meet at the plan: financial due diligence confirms the starting point, and commercial due diligence tests the path from there. A good commercial review covers market size and growth, competitive position, customer behaviour through referencing calls, and the management plan. Its output is a base case that the evidence supports, compared with the management case.',
      strongIncludes: [
        'Forward-looking versus backward-looking distinction',
        'Names the four commercial blocks',
        'Mentions customer referencing',
        'Ends with base case versus management case',
      ],
      summaryKo: '',
    },
    {
      id: 'q03',
      q: 'A company is valued at an enterprise value of £200m. It has £70m of borrowings and £20m of cash. What is its equity value, and why does the distinction matter?',
      qKo: '',
      level: 'consultant',
      answer: 'Equity value is £150m. Net debt is borrowings of £70m less cash of £20m, which is £50m, and equity value is enterprise value less net debt, so £200m minus £50m is £150m. The distinction matters because the two answer different questions. Enterprise value is the price of the whole operating business to all capital providers, and is what multiples such as EV to EBITDA relate to. Equity value is what shareholders receive, and what a buyer of the shares pays. A buyer of 100 per cent of the shares pays £150m but also takes on £50m of net debt, so the economic cost is £200m. I would also check for debt-like items such as lease liabilities or pension deficits.',
      strongIncludes: [
        'Correct net debt and equity arithmetic',
        'Says which value multiples relate to',
        'Explains the buyer takes on net debt',
        'Mentions debt-like items',
      ],
      summaryKo: '',
    },
    {
      id: 'q04',
      q: 'Why do advisers use EV to EBITDA multiples, and when can they mislead?',
      qKo: '',
      level: 'senior-consultant',
      answer: 'EV to EBITDA is popular because it is a quick, comparable measure that is unaffected by how a company is financed and, to a large degree, by differences in tax and depreciation policy. It lets you compare a target with listed peers and with past deals. It misleads in four situations. When companies differ in growth or margin, the same multiple is not the right one. When capital expenditure is heavy, EBITDA overstates cash generation, so a business with high capex deserves a lower multiple. When earnings are at a cyclical peak or trough, the multiple looks low or high for the wrong reason. And when EBITDA includes one-offs or accounting choices, such as capitalised development costs, the number is not comparable. I would adjust EBITDA and cross-check with a DCF.',
      strongIncludes: [
        'Explains why capital structure is neutralised',
        'Gives at least three cases where multiples mislead',
        'Mentions capital intensity',
        'Suggests adjusting EBITDA and cross-checking',
      ],
      summaryKo: '',
    },
    {
      id: 'q05',
      q: 'Explain the intuition of a discounted cash flow valuation in two minutes.',
      qKo: '',
      level: 'consultant',
      answer: 'A DCF says a business is worth the cash it will produce in future, adjusted for the fact that money later is worth less than money now. You forecast free cash flow for a period, say five years, add a terminal value for everything after that, and discount all of it back to today at a rate that reflects the risk. Value rises with higher cash flow, higher growth and lower risk. Two things deserve attention. First, a large share of the value, often more than half, sits in the terminal value, so small changes in long-term growth or the discount rate change the answer a lot. Second, the output is only as good as the forecast. That is why I would use a DCF alongside multiples and show a range, not a single number.',
      strongIncludes: [
        'Present value of future free cash flow',
        'Mentions terminal value and its weight',
        'Explains sensitivity to discount rate',
        'Says to use a range with multiples',
      ],
      summaryKo: '',
    },
    {
      id: 'q06',
      q: 'What is the difference between cost and revenue synergies, and why do buyers haircut revenue synergies?',
      qKo: '',
      level: 'consultant',
      answer: 'Cost synergies come from doing the same things more cheaply when the businesses combine: procurement scale, removing duplicate overheads and closing sites. Revenue synergies come from selling more because of the deal: cross-selling, new geographies, bundles. Buyers haircut revenue synergies because they depend on other people. Customers must choose to buy, competitors may respond, and sales teams must work together, none of which the buyer controls. Cost synergies are largely within management\'s control, so they are more certain and arrive sooner. A typical approach is to take cost synergies close to face value after a bottom-up check, and revenue synergies at around half or less, with a delay. Revenue synergies also often carry dis-synergies, such as customers who leave because they dislike the merged firm.',
      strongIncludes: [
        'Clear definitions with examples',
        'Control versus dependence on others',
        'Mentions timing difference',
        'Mentions dis-synergies',
      ],
      summaryKo: '',
    },
    {
      id: 'q07',
      q: 'A buyer expects £10m a year of run-rate cost synergies, with one-off costs of £15m. Savings phase in at 25%, 60% and 100% over three years, and one-off costs fall £9m in year one and £6m in year two. When does the deal pay back on the synergies alone?',
      qKo: '',
      level: 'senior-consultant',
      answer: 'The synergies pay back during year three. Savings are £2.5m in year one, £6.0m in year two and £10.0m in year three. Net cash effect is £2.5m less £9m, so minus £6.5m in year one; £6.0m less £6m, so zero in year two, leaving the cumulative position at minus £6.5m; and plus £10.0m in year three, taking the cumulative position to plus £3.5m. So the cost to achieve is recovered during year three, and over three years the net benefit is £3.5m, which is £18.5m of savings less £15m of cost. The practical lesson is that headline run-rate overstates early-year value, and a delay of six months to the savings pushes payback out noticeably. I would also test whether one-off costs of 1.5 times run-rate are realistic.',
      strongIncludes: [
        'Applies phasing percentages correctly',
        'Tracks cumulative position by year',
        'States payback year and net total',
        'Notes run-rate overstates early value',
      ],
      summaryKo: '',
    },
    {
      id: 'q08',
      q: 'Why do acquirers so often overpay? Explain the winner\'s curse.',
      qKo: '',
      level: 'senior-consultant',
      answer: 'In a competitive sale, each bidder estimates the target\'s value with some error. The bidder with the highest estimate wins, and that is more likely to be the one whose error is most optimistic, so the winner tends to pay more than the target is worth. That is the winner\'s curse. Three other forces add to it. Buyers are over-confident about synergies, since the seller\'s advisers and their own deal team both have reasons to be optimistic. Deal momentum builds, as teams that have spent months on a deal find it hard to walk away. And incentives matter: advisers are often paid on completion, and executives are rewarded for growth. The defences are a clear walk-away price set before bidding, a haircut on synergies, a challenge from someone not on the deal team, and an agreed rule on how much synergy value to pay away.',
      strongIncludes: [
        'Explains selection effect of the highest bidder',
        'Names optimism about synergies',
        'Names incentive or momentum effects',
        'Gives practical defences',
      ],
      summaryKo: '',
    },
    {
      id: 'q09',
      q: 'What is a control premium and what justifies paying it?',
      qKo: '',
      level: 'consultant',
      answer: 'A control premium is the amount a buyer pays above the undisturbed share price to take control of a company. It is justified when control is worth more than a minority stake. With control, the buyer can change strategy, replace management, restructure, set dividend policy, and capture synergies. A buyer should only pay a premium if it can create at least that much value, either by running the business better or through synergies that are specific to the deal. The premium is also a transfer: whatever share of the value created is paid to the target\'s shareholders is not kept by the buyer. I would test any premium against a value estimate: if the premium is more than the realistic, risk-adjusted improvement, the buyer is paying away its own gain.',
      strongIncludes: [
        'Defines premium over undisturbed price',
        'Explains rights that control gives',
        'Links premium to value created',
        'Notes premium is value transferred to sellers',
      ],
      summaryKo: '',
    },
    {
      id: 'q10',
      q: 'What is the difference between a share deal and an asset deal, and when might a buyer prefer each?',
      qKo: '',
      level: 'senior-consultant',
      answer: 'In a share deal, the buyer buys the shares of the target company and so takes the whole entity, including its contracts, employees and all liabilities, known and unknown. In an asset deal, the buyer selects the assets and liabilities it wants and leaves the rest behind. A buyer who worries about hidden liabilities, or who wants only part of a business, tends to prefer an asset deal, because it limits inherited risk and may offer tax advantages. A share deal is usually quicker and simpler because contracts, licences and staff stay in place, so a buyer who values continuity prefers it, and sellers generally do too because it is a cleaner exit. The final choice depends on tax and legal advice, so I would bring in the specialists early.',
      strongIncludes: [
        'Correct description of each structure',
        'Links choice to risk and continuity',
        'Notes seller preference',
        'Defers to tax and legal advisers',
      ],
      summaryKo: '',
    },
    {
      id: 'q11',
      q: 'When would you recommend an earn-out, and what are its risks?',
      qKo: '',
      level: 'senior-consultant',
      answer: 'I would recommend an earn-out when buyer and seller disagree about future performance, for example when the seller believes an aggressive plan and the buyer does not. The seller gets a base price now and an extra payment only if agreed targets, such as revenue or EBITDA, are met in the following one to three years. It bridges the gap and keeps the seller motivated. The risks are disputes. After completion the buyer controls the business and may change prices, costs or priorities in ways that affect the earn-out. The seller may push for short-term results at the expense of the long term. Clear definitions, a limited period and some protection of how the business is run help. If the buyer plans deep integration, I would avoid an earn-out because the target\'s results will no longer be measurable on their own.',
      strongIncludes: [
        'Links earn-out to disagreement about the future',
        'Describes payment tied to targets',
        'Names the dispute risk after completion',
        'Notes it fails when integration is deep',
      ],
      summaryKo: '',
    },
    {
      id: 'q12',
      q: 'What needs to happen on Day 1 of an integration, and what is different about Day 100?',
      qKo: '',
      level: 'consultant',
      answer: 'Day 1 is about safety and clarity. Staff are paid, customers are served and systems work. Leadership roles and reporting lines are announced, communications are clear, and nothing breaks. The aim is to avoid disruption and give people certainty. Day 100 is the first major milestone for the plan. By then the organisation design should be set, the synergy plan agreed and owned, early wins delivered, and critical decisions on systems, sites and brands made. Day 100 is not the end: full integration usually runs for two to three years. I would also say that the work before Day 1 matters. Planning during the period between signing and completion allows Day 1 to run smoothly, subject to rules on what the parties may share before completion, which legal advisers should confirm.',
      strongIncludes: [
        'Day 1 focus on continuity and communication',
        'Day 100 focus on plan and early wins',
        'Notes integration continues beyond Day 100',
        'Mentions pre-completion planning with legal limits',
      ],
      summaryKo: '',
    },
    {
      id: 'q13',
      q: 'What does an integration management office do, and what makes it fail?',
      qKo: '',
      level: 'senior-consultant',
      answer: 'An integration management office (IMO) is a small, senior team that coordinates the integration. It owns the master plan, tracks synergy delivery against targets, manages dependencies between workstreams, resolves conflicts, and reports to a steering committee. It does not deliver the work itself: business leaders own each synergy and workstream. IMOs fail in three common ways. First, nobody is accountable for each synergy line, so savings are reported but not delivered. Second, the IMO becomes a reporting machine that produces slides but has no authority to resolve disputes between functions. Third, it focuses on cost and ignores customers and people, so the business is distracted. A good IMO has a senior sponsor, clear owners, a simple weekly rhythm and tracks both synergies and risks such as customer losses.',
      strongIncludes: [
        'Describes coordination role, not delivery',
        'Mentions synergy tracking and ownership',
        'Names at least two failure modes',
        'Includes customer and people risks',
      ],
      summaryKo: '',
    },
    {
      id: 'q14',
      q: 'How would you decide how far to integrate an acquired business? Use the preservation to absorption spectrum.',
      qKo: '',
      level: 'senior-consultant',
      answer: 'I would ask two questions. Where does the deal\'s value come from: scale and cost, or capabilities and customers that need a degree of independence? And what would be damaged by integrating: brand, culture, talent or customer relationships? If the value is mainly cost and scale, as in a same-sector consolidation, the answer is towards absorption, with fast integration of functions such as procurement, finance and operations. If the value is in a talent-based or distinctive business, such as a specialist consultancy or a software company with its own culture, the answer is towards preservation, with light governance and integration of back-office functions only. Many deals sit in between, a symbiosis approach, where the best of both is blended gradually. The answer can also differ by function, so I would not pick one label for the whole deal.',
      strongIncludes: [
        'Names the two driving questions',
        'Places two examples on the spectrum',
        'Mentions the middle option',
        'Notes the answer can differ by function',
      ],
      summaryKo: '',
    },
    {
      id: 'q15',
      q: 'How do you retain key people and manage culture differences after a deal?',
      qKo: '',
      level: 'senior-consultant',
      answer: 'I would start by identifying who matters: the people who hold key customer relationships, technical knowledge or leadership roles. Then I would act early, because uncertainty is what makes people leave. Name leaders as soon as possible, tell staff what is decided and what is not, and give critical people retention arrangements, such as deferred bonuses, linked to staying through the integration. On culture, I would avoid abstract labels and ask practical questions: how are decisions made, how fast, who has authority, and how do teams treat customers? Where differences affect the value case, such as a sales team that must cross-sell, I would address them directly through joint objectives and leadership behaviour. Where they do not, I would accept differences. I would also track attrition by group as an early warning.',
      strongIncludes: [
        'Identifies critical people first',
        'Acts early on communication',
        'Mentions retention arrangements',
        'Treats culture as practical decisions',
      ],
      summaryKo: '',
    },
    {
      id: 'q16',
      q: 'The seller\'s information memorandum claims £30m of synergies. How would you test whether that is credible?',
      qKo: '',
      level: 'manager',
      answer: 'I would first ask whose number it is. A seller\'s synergy claim is a negotiating position: its purpose is to justify a higher price, so I would rebuild it. I would take four steps. First, split it into cost and revenue and into individual levers, so that each has a named action and an owner. Second, check each lever against evidence: benchmark procurement savings on the actual overlapping spend, test overhead savings against the real organisation chart, and ask customers whether they would buy the bundled offer. Third, apply haircuts, with revenue synergies at around half or less and delayed, and subtract one-off costs, phasing and dis-synergies. Fourth, ask who benefits: the part of the value that other bidders could also achieve is not special to us, so it will be competed away in the price. The result is a risk-adjusted figure, and the premium we pay should be a fraction of it.',
      strongIncludes: [
        'Treats the seller claim as a negotiating position',
        'Rebuilds bottom-up with owners',
        'Applies haircut, phasing and one-off costs',
        'Notes synergies available to all bidders',
        'Links result to price discipline',
      ],
      summaryKo: '',
    },
    {
      id: 'q17',
      q: 'After an acquisition, accountants allocate the purchase price across assets. Explain the intuition of purchase price allocation and what it does and does not change.',
      qKo: '',
      level: 'manager',
      answer: 'Purchase price allocation (PPA) spreads the price paid across the acquired business\'s identifiable assets and liabilities at fair value, such as brands, customer relationships and technology, with what is left recorded as goodwill. For example, if a buyer pays £200m for equity, the target has book net assets of £80m, identified intangibles are valued at £60m and the related deferred tax liability at 25 per cent is £15m, then goodwill is £200m less (£80m plus £60m less £15m), which is £75m. PPA does not change the cash paid, the cash flows or the real value of the business. It does change reported profits, because identified intangibles are usually amortised, which lowers earnings per share, and goodwill is tested for impairment. For an interview, the key point is that a large goodwill figure signals that the buyer paid for things not on the balance sheet, such as growth and synergies, and a later impairment is a public admission that it overpaid.',
      strongIncludes: [
        'Defines allocation to fair value and goodwill residual',
        'Computes goodwill correctly in an example',
        'States cash and real value are unchanged',
        'Notes amortisation and impairment effects',
        'Links goodwill to overpayment risk',
      ],
      summaryKo: '',
    },
    {
      id: 'q18',
      q: 'You are advising on integration of two similar-sized firms. Should you integrate fast or slowly, and how do you sequence the work?',
      qKo: '',
      level: 'manager',
      answer: 'The trade-off is between value and stability. Moving fast captures savings sooner, ends uncertainty for staff and customers, and uses the momentum of the deal. But it raises the risk of errors, key departures and customer losses. Moving slowly protects the business but extends uncertainty and delays benefits. My approach is to sequence by risk and value. First, make leadership and structure decisions quickly, within weeks, because uncertainty at the top damages everything below it. Second, start with integration that is low risk and visible to customers only a little, such as procurement and finance. Third, treat customer-facing work and technology migrations with more care, doing them after the foundations are stable, and avoid doing several big changes in the same customer segment at once. Fourth, set stage gates: move to the next phase only if attrition, service levels and customer retention hold. The right pace depends on the archetype: faster for absorption, slower for preservation.',
      strongIncludes: [
        'Names the value versus stability trade-off',
        'Sequences leadership decisions first',
        'Separates low-risk from customer-facing work',
        'Uses stage gates and metrics',
        'Links pace to archetype',
      ],
      summaryKo: '',
    },
    {
      id: 'q19',
      q: 'A buyer\'s synergy model assumes no customers leave. How would you quantify the dis-synergy risk and change the value case?',
      qKo: '',
      level: 'manager',
      answer: 'I would build dis-synergies into the model explicitly. First, identify where customers overlap or depend on one party, for example customers who use both firms as a pair of suppliers and may consolidate away from one, or customers who valued the target\'s independence. Second, estimate attrition with ranges: for example, 3 to 8 per cent of the overlapping revenue in the first two years, tested through customer calls and the history of past mergers in the sector. Third, convert to profit. If £100m of revenue overlaps and 5 per cent leaves, that is £5m of revenue, and at a 30 per cent contribution margin it is £1.5m of lost profit a year, which at an 8 times multiple removes £12m of value. Fourth, run it as a scenario next to the base case and decide how much of the price should be protected, for instance through a contingent payment, or prevented, by an early customer plan. The point is that ignoring dis-synergies makes the value case look better than it is.',
      strongIncludes: [
        'Identifies the source of customer attrition',
        'Estimates a range, not a single point',
        'Converts revenue loss to profit and value',
        'Proposes a scenario and mitigation',
      ],
      summaryKo: '',
    },
    {
      id: 'q20',
      q: 'A large UK retailer plans to buy a smaller UK competitor with £120m of UK turnover. What would you check on competition clearance?',
      qKo: '',
      level: 'senior-consultant',
      answer: 'I would check whether the deal falls within the CMA\'s jurisdiction and, if so, whether it raises competition concerns. On jurisdiction, the target\'s UK turnover of £120m exceeds the £100m turnover test that has applied since 1 January 2025, so the deal is within reach. The share of supply test, at 25 per cent or more, could also apply depending on how the market is defined. On substance, I would look at overlaps: which products, in which local areas, how closely the two compete, what the combined share would be, and whether customers or rivals could respond. Notification is voluntary in the UK, but the CMA can call in a deal, so I would plan early engagement and build clearance time into the timetable and the sale agreement, including what remedies the buyer would accept. I would confirm the current thresholds with legal advisers.',
      strongIncludes: [
        'States the turnover test and compares it to £120m',
        'Mentions share of supply test',
        'Looks at overlaps and closeness of competition',
        'Notes voluntary regime with call-in risk',
        'Plans timing and remedies',
      ],
      summaryKo: '',
    },
  ],
  mistakes: [
    { en: 'Quoting a price without saying whether it is enterprise value or equity value, then mixing the two in the same calculation.', ko: '' },
    { en: 'Accepting the seller\'s synergy number or the management plan without rebuilding it, and treating revenue synergies as certain as cost savings.', ko: '' },
    { en: 'Forgetting one-off costs to achieve, phasing and dis-synergies, so that run-rate savings are treated as year-one cash.', ko: '' },
    { en: 'Giving a generic framework answer ("market, competitors, customers") without a hypothesis or a view on what would change the decision.', ko: '' },
    { en: 'Treating integration as a project plan, and missing customers, people and the choice of integration approach.', ko: '' },
    { en: 'Paying away all the synergy value in the price, and not saying what share the buyer should keep.', ko: '' },
    { en: 'Using valuation jargon loosely (multiples, DCF, goodwill) without being able to explain it simply, or giving precise legal advice that belongs to lawyers.', ko: '' },
    { en: 'Ending without a recommendation, or recommending "it depends" without saying what it depends on.', ko: '' },
  ],
  koreanTips: [
    {
      title: { en: 'Lead with the recommendation, then the numbers', ko: '' },
      body: {
        en: 'Many Korean candidates build up to the conclusion step by step, which reflects careful reasoning but sounds unsure to a UK interviewer. In a deal case, say what you recommend in the first sentence, then give the two or three numbers behind it.',
        ko: '',
      },
      example: {
        weak: 'First I will look at the market, then the competitors, then the synergies, and after all of this I think the deal might be acceptable.',
        strong: 'I would proceed to due diligence at up to £180m, because net synergies of about £86m leave room for the premium. Let me show the numbers.',
      },
    },
    {
      title: { en: 'Say the assumption before the arithmetic', ko: '' },
      body: {
        en: 'Valuation and synergy maths depends on assumptions: the multiple, the haircut, the phasing. State each assumption aloud before using it, so the interviewer can accept or change it. It also protects you if the interviewer wants a different figure.',
        ko: '',
      },
      example: {
        weak: 'So the synergy is 12.5 times 8, which is 100.',
        strong: 'I will assume revenue synergies are cut by half and the run-rate is worth 8 times. That gives £12.5m times 8, which is £100m.',
      },
    },
    {
      title: { en: 'Challenge the seller\'s numbers politely and specifically', ko: '' },
      body: {
        en: 'In due diligence you are expected to doubt claims. Korean workplace habits may make this feel disrespectful, but in this setting scepticism is the job. Challenge the evidence, not the person, and offer a way to test it.',
        ko: '',
      },
      example: {
        weak: 'I think this forecast may not be completely accurate.',
        strong: 'The plan needs 400 new practices in year one, against a best of 255. I would want to see the pipeline before accepting that.',
      },
    },
    {
      title: { en: 'Explain jargon in one sentence', ko: '' },
      body: {
        en: 'Terms such as EV, PMI, IMO and earn-out are used in Korean consulting in English, and that is fine. But interviewers may check understanding by asking you to explain them simply. Practise a one-sentence definition for each of the main terms.',
        ko: '',
      },
    },
    {
      title: { en: 'Disagree with the interviewer\'s hint carefully', ko: '' },
      body: {
        en: 'If the interviewer suggests a higher synergy or a lower risk and you disagree, say so with a reason and a test. Simply agreeing to avoid friction can look like weak judgement in an M&A role, where independent challenge is valued.',
        ko: '',
      },
    },
  ],
  glossary: [
    { en: 'Enterprise value (EV)', ko: '기업가치(EV)', definition: { en: 'The value of the whole operating business to all capital providers, before deducting net debt.', ko: '' } },
    { en: 'Equity value', ko: '지분가치(주주가치)', definition: { en: 'The value of the company to its shareholders: enterprise value less net debt and other debt-like items.', ko: '' } },
    { en: 'Net debt', ko: '순차입금', definition: { en: 'Borrowings minus cash, often also including lease liabilities and similar debt-like items.', ko: '' } },
    { en: 'EBITDA', ko: 'EBITDA(상각전영업이익)', definition: { en: 'Earnings before interest, tax, depreciation and amortisation, used as a proxy for operating cash generation.', ko: '' } },
    { en: 'Valuation multiple', ko: '밸류에이션 멀티플', definition: { en: 'A ratio such as EV to EBITDA used to value a business by comparison with peers or past deals.', ko: '' } },
    { en: 'Discounted cash flow (DCF)', ko: '현금흐름할인법(DCF)', definition: { en: 'A valuation method that discounts forecast free cash flows to a present value.', ko: '' } },
    { en: 'Control premium', ko: '경영권 프리미엄', definition: { en: 'The extra price a buyer pays over the undisturbed market price to gain control of a company.', ko: '' } },
    { en: 'Winner\'s curse', ko: '승자의 저주', definition: { en: 'The tendency for the winning bidder in an auction to have overestimated the value of what it won.', ko: '' } },
    { en: 'Commercial due diligence (CDD)', ko: '상업 실사(CDD)', definition: { en: 'An outside-in review of a target\'s market, competitive position, customers and business plan.', ko: '' } },
    { en: 'Vendor due diligence', ko: '매도자 실사(VDD)', definition: { en: 'Due diligence reports commissioned by the seller and shared with bidders to speed up the sale.', ko: '' } },
    { en: 'Synergy', ko: '시너지', definition: { en: 'Extra value created by combining two businesses that neither could create alone.', ko: '' } },
    { en: 'Cost to achieve', ko: '시너지 실현 비용', definition: { en: 'The one-off spending needed to deliver synergies, such as redundancy and system migration.', ko: '' } },
    { en: 'Dis-synergy', ko: '역시너지', definition: { en: 'Value lost because of the deal, for example through customer or staff departures.', ko: '' } },
    { en: 'Share purchase agreement (SPA)', ko: '주식매매계약(SPA)', definition: { en: 'The contract by which a buyer agrees to purchase the shares of a company from the seller.', ko: '' } },
    { en: 'Earn-out', ko: '언아웃(조건부 추가 지급)', definition: { en: 'Part of the price paid later and only if the target meets agreed targets after completion.', ko: '' } },
    { en: 'Purchase price allocation (PPA)', ko: '매수가격 배분(PPA)', definition: { en: 'The accounting split of the price paid across acquired assets and liabilities at fair value, with the remainder as goodwill.', ko: '' } },
    { en: 'Goodwill', ko: '영업권', definition: { en: 'The part of the price that exceeds the fair value of identifiable net assets acquired.', ko: '' } },
    { en: 'Post-merger integration (PMI)', ko: '인수 후 통합(PMI)', definition: { en: 'The work of combining two businesses after completion to deliver the value case.', ko: '' } },
    { en: 'Integration management office (IMO)', ko: '통합 관리 조직(IMO)', definition: { en: 'A senior coordination team that runs the integration plan and tracks synergies.', ko: '' } },
    { en: 'Day 1 / Day 100', ko: 'Day 1 / Day 100', definition: { en: 'The first day of combined ownership and the first 100-day milestone for the integration plan.', ko: '' } },
    { en: 'Customer referencing', ko: '고객 레퍼런스 인터뷰', definition: { en: 'Interviews with a target\'s customers during due diligence to test satisfaction, loyalty and future spend.', ko: '' } },
    { en: 'Net revenue retention', ko: '순매출 유지율', definition: { en: 'Revenue now from last year\'s customers as a share of their revenue a year ago, including price rises and churn.', ko: '' } },
    { en: 'Share deal / asset deal', ko: '주식 인수 / 자산 인수', definition: { en: 'Buying the company\'s shares and so the whole entity, or buying selected assets and liabilities only.', ko: '' } },
    { en: 'Competition and Markets Authority (CMA)', ko: '영국 경쟁시장청(CMA)', definition: { en: 'The UK authority that can review mergers for their effect on competition.', ko: '' } },
  ],
  marketNotes: [
    {
      market: 'us',
      note: {
        en: 'In the United States, deals above a size threshold must be notified to the Federal Trade Commission and the Department of Justice under the Hart-Scott-Rodino (HSR) Act, and cannot complete until a waiting period ends. Unlike the UK regime, this filing is mandatory, not voluntary. The size-of-transaction threshold is adjusted each year; the FTC set it at $133.9 million for 2026, effective 17 February 2026. Check the current figure before relying on it.',
        ko: '',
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
      title: 'Panel Consultation Paper PCP 2024/1: companies to which the Takeover Code applies',
      publisher: 'The Takeover Panel',
      url: 'https://www.thetakeoverpanel.org.uk/wp-content/uploads/2024/04/PCP_2024_1.pdf',
      checked: '2026-12',
      supports: 'Scope of the UK Takeover Code (UK-registered companies with securities traded on a UK regulated market or multilateral trading facility), as narrowed in 2025.',
    },
  ],
};
