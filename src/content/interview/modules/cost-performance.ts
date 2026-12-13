import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'cost-performance',
  kind: 'specialism',
  title: { en: `Cost and performance improvement`, ko: '' },
  summary: {
    en: `How to size, test and deliver a cost programme: baselines, lever families, zero-based budgeting, benchmarking, savings maths and making savings stick.`,
    ko: '',
  },
  seo: {
    title: { en: `Cost reduction cases: consulting interview prep`, ko: '' },
    description: {
      en: `Prepare for cost and performance cases: cost baselines, procurement and organisation levers, run-rate maths, benchmarking traps, with two worked cases.`,
      ko: '',
    },
  },
  updated: '2026-12',
  overview: {
    en: `Cost and performance improvement is the most common kind of consulting work in a weak economy, and it is a favourite of interviewers because it mixes judgement with arithmetic. A client wants to spend less, or earn more from what it spends. Your job is to find where the money goes, name the levers, size them honestly, and say what it costs and how long it takes to get the savings. This module gives you the baseline method, the lever families, the limits of zero-based budgeting and benchmarking, the savings maths that candidates most often get wrong, and two full cases to rehearse aloud.`,
    ko: '',
  },
  interviewersTest: [
    { en: `Whether you start from a clean cost baseline before suggesting any lever, and know which costs the client can actually change.`, ko: '' },
    { en: `Whether you can size levers with simple, checkable maths: addressable base times a realistic percentage.`, ko: '' },
    { en: `Whether you separate run-rate savings from in-year savings, and gross savings from savings net of the cost to achieve.`, ko: '' },
    { en: `Judgement on cost versus capability: what to cut, what to protect and what to invest in.`, ko: '' },
    { en: `Scepticism about benchmarks, zero-based budgeting claims and savings that never reach the P&L.`, ko: '' },
    { en: `Whether you think about delivery: ownership, budget removal, tracking and why savings leak.`, ko: '' },
  ],
  knowledge: [
    {
      id: 'cost-baseline',
      heading: { en: `Building the cost baseline`, ko: '' },
      body: `Start every cost case with a baseline: a trusted picture of what the company spends, where and why. Without it, savings claims cannot be checked and the client will argue about the starting point for months.

Use two lenses and reconcile them. The first is the P&L view: costs by account line, such as materials, labour, energy, rent and marketing. It ties to the audited accounts, so the finance team trusts it. The second is the activity view: costs by what the money buys or does, such as making a unit, delivering an order, running a store or serving a customer. The P&L view tells you how much was spent. The activity view tells you what the spending is for, and that is where most ideas come from. Always reconcile the two back to one total, so that nobody can say a cost has been missed or counted twice.

Then cut the baseline in three more ways:
- Fixed versus variable: does the cost move with volume in the short term? Most savings from fixed costs need a decision, such as closing a site. Savings from variable costs often come from price or usage.
- Controllable versus not: some costs, such as business rates, the apprenticeship levy or a contracted pension deficit payment, cannot be changed by management in the planning period. Strip them out of the base you will apply percentages to.
- Direct versus indirect: spend that touches the product or customer versus overhead. Indirect spend is often less well managed and has less clear owners.

Also fix the basis. Which year? Budget or actual? Are one-off items removed? Is it in current prices or adjusted for inflation? A target of "10 per cent" means little until everyone agrees what 10 per cent is of.

Finally, ask what the baseline is not telling you. Costs hidden in capital expenditure, in other budgets, or in the cost of poor quality (rework, returns, scrap) often matter more than the headline lines.`,
      summaryKo: '',
    },
    {
      id: 'procurement-levers',
      heading: { en: `Procurement levers and addressable spend`, ko: '' },
      body: `Third-party spend is usually the largest and fastest source of savings. The key idea is addressable spend: the part of total spend where the company has a real choice. Total spend is not addressable if it is a tax, a regulated charge, a pass-through to a customer, locked into a contract until after your programme ends, or too small to be worth a tender. Percentages are applied to the addressable base only, never to the total.

There are four classic lever families, and a good answer works through them in order of how little they hurt the business:
- Demand: do we need to buy it at all, or this much of it? Policy changes, approval limits, stopping low-value purchases and better forecasting. This is often the biggest and the least discussed lever.
- Specification: can we buy something that is cheaper but good enough? Standardising items, removing gold-plating, changing pack sizes, buying a lower grade where the customer cannot tell.
- Price: renegotiate, run a tender, use should-cost modelling (what the item ought to cost, built up from inputs), index prices to a published benchmark, or change payment terms.
- Supplier structure: consolidate suppliers to gain volume, or split a single-source supplier to create competition. Consolidation lowers price but raises dependency.

To decide how hard to push each category, many teams use a supply positioning matrix. Peter Kraljic described the idea in a 1983 Harvard Business Review article: sort categories by their profit impact and by supply risk. Low-risk, high-spend items (commodities) reward tough tendering. High-risk items need partnership and security of supply, not a race to the lowest price.

Check the savings definition too. Cost reduction means paying less than last year's price for the same thing. Cost avoidance means paying less than the supplier first asked for. Finance teams treat only the first as a saving that reaches the P&L. Interviewers like candidates who say so.`,
      summaryKo: '',
    },
    {
      id: 'other-levers',
      heading: { en: `Organisation, process, footprint and demand levers`, ko: '' },
      body: `Beyond procurement, four more families cover most of what a cost programme does.

Organisation. Look at spans and layers (how many people each manager has, and how many levels sit between the chief executive and the front line), duplicated roles across business units, and sourcing: what to keep in house, outsource or move to a lower-cost location. Spans and layers arithmetic is a quick first sizing, but it hides real constraints, such as the complexity of the work and the need for supervision in regulated settings. Outsourcing can cut unit cost but adds a contract to manage and a loss of know-how; do not assume it is cheaper without doing the comparison.

Process. Lean methods remove waste: waiting, rework, movement, over-production. In manufacturing, the usual measure is overall equipment effectiveness (OEE), which combines availability, speed and quality. In services, look at handoffs, error rates and cycle time. Automation, from simple scripts to robotic process automation, comes after the process is fixed. Automating a bad process makes the bad process faster.

Footprint. Sites, stores, warehouses and offices. Consolidating two sites into one is among the largest single levers, but it has the highest cost to achieve and the longest lead time, because of lease breaks, redundancy consultation and moving equipment. Check lease expiry dates before promising a saving.

Demand management. Reduce the internal demand for services: fewer reports, fewer meetings, fewer change requests, lower travel. Charge business units for what they consume and usage often falls.

Order matters. Cheap, fast, reversible levers come first. Large structural moves come after the client has seen early wins and trusts the numbers.`,
      summaryKo: '',
    },
    {
      id: 'zero-based-budgeting',
      heading: { en: `Zero-based budgeting: what it is and its limits`, ko: '' },
      body: `Zero-based budgeting (ZBB) means that every budget line is justified from zero each cycle, rather than starting from last year's number and adding or subtracting a percentage. Managers must say what they need, why, and what happens if they get less. Pete Pyhrr popularised the method at Texas Instruments in the 1970s, and it returned to fashion in the 2010s in consumer goods and other sectors.

Be clear on what it really is. ZBB is a management discipline, not a one-off cut. Its power comes from three things: budget lines owned by named managers, spend grouped by activity rather than by account, and a challenge process where each activity is ranked and funded in order of value. Some versions use decision packages, with a minimum, a current and an enhanced level of service for each activity.

It works best where costs are discretionary and spread across many owners: marketing, overheads, central functions, travel, professional services. It works poorly where costs are driven by contracts, capacity or regulation, such as a fleet or a factory, because there is little to rebuild from zero.

The costs and limits are real:
- Effort. Hundreds of managers each write a case. Without a simple template and strong finance support, the process takes months and the quality is poor.
- Gaming. Managers learn to pad the "minimum" level, or to bid for new spend under a ZBB label.
- Short-term bias. Long-term investments, such as training or maintenance, lose out to this year's cash.
- Fatigue. Doing a full ZBB every year becomes box-ticking. Many companies do a deep one every few years and a light one in between.

A sound answer: ZBB is a good way to reset a discretionary cost base and to build ownership. It is not the right tool for a cost base driven by assets and contracts, and it does not stick without budget removal and tracking.`,
      summaryKo: '',
    },
    {
      id: 'benchmarking',
      heading: { en: `Benchmarking and its traps`, ko: '' },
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
      summaryKo: '',
    },
    {
      id: 'cost-vs-capability',
      heading: { en: `Cost versus capability: cut or grow?`, ko: '' },
      body: `Cost cutting is not free. Every pound removed from a budget either removes waste or removes capability, and the hard part is telling which one. A cost programme that cuts the wrong things can lower revenue by more than it saves.

A useful test is to ask what the cost buys, and how directly the customer or the business would notice its loss. Spend that customers see and value (service levels, product quality, availability) should be protected or even increased. Spend they do not see (duplicated reporting, excess supplier numbers, poor processes) is the natural target. Spend that builds future ability (training, brand, systems, maintenance, research) may not show up in this year's results but decides next year's.

Across-the-board cuts, such as a flat 10 per cent from every department, are simple and seem fair, but they punish well-run areas and reward padded ones. They are acceptable for a short, sharp cash crisis. For a lasting programme, differentiate: cut hard where spend is high relative to value, hold where it is balanced, and invest where capability drives growth.

Ask these questions of any proposed cut:
- What would the customer notice, and when?
- Is the cost a fixed cost of staying in business (safety, compliance, licence to operate)?
- Is it reversible? Closing a site is hard to undo. Pausing a hiring plan is not.
- What is the effect on the top line, and on morale and attrition of the best people, who can leave first?

The same logic applies to growth. Sometimes the answer to a profit problem is to spend more: on a sales team that can sell a higher-margin product, or on automation that lowers unit cost. The strongest candidates frame cost reduction as one part of a profit improvement plan, alongside price, mix and volume.`,
      summaryKo: '',
    },
    {
      id: 'business-case-maths',
      heading: { en: `Cost to achieve, payback and run-rate versus in-year`, ko: '' },
      body: `Savings maths is where many candidates lose marks, because the headline number can mean several different things. Use four terms precisely.

Run-rate savings are the annual saving once the change is fully in place, expressed per year. In-year savings are the amount that actually lands in the financial year being reported, which is lower because levers start part-way through the year. A £12m run-rate programme that goes live in stages might deliver only £5m in year one. Always ask which number the client means, and give both.

To convert, multiply each lever's run-rate saving by the fraction of the year it is live. A lever live from the start of month 7 saves for six months, so you count 6/12 of its run-rate. A lever with a ramp-up counts a lower percentage in the early months.

Cost to achieve (CTA) is the one-off spend needed to get the saving: redundancy pay, consultants, systems, contract exit fees, moving costs and capital expenditure. It usually lands before the savings. Net savings in year one equal in-year savings minus CTA, and the result is often small or negative.

Payback is the time until cumulative savings cover the CTA. If CTA is £8m, year one saves £2m and later years save £5m, the cumulative position is -£6m after year one, -£1m after year two and positive during year three. Payback is 2 years plus £1m divided by £5m, which is 2.2 years.

Also separate gross from risk-adjusted savings. Ideas rarely deliver 100 per cent. Apply a confidence factor by lever, and build a pipeline larger than the target. If the risk-adjusted total is 75 per cent of gross, you need about a third more gross ideas than the target to land it.

Finally, check what is really being saved. Savings that reduce cost versus last year are real. Savings that avoid a rise, or merely move cost to another budget, are not.`,
      summaryKo: '',
    },
    {
      id: 'making-savings-stick',
      heading: { en: `Making savings stick, and why they leak`, ko: '' },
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
      summaryKo: '',
    },
    {
      id: 'beyond-cost',
      heading: { en: `Performance improvement beyond cost`, ko: '' },
      body: `Cost is one of four ways to raise profit and cash. A strong candidate widens the lens when the facts support it.

Revenue and price. A 1 per cent rise in price flows almost wholly to profit, because the cost of the product is unchanged. For a business with an 8 per cent margin, a 1 per cent price rise lifts profit by about 12 per cent if volume holds. The catch is volume loss, so test price elasticity before promising anything. Mix is related: selling more of the higher-margin products, or dropping loss-making customers or lines, can lift profit without any cut.

Productivity. Output per hour, per machine or per employee. Productivity gains let a company grow without adding cost, or produce the same with less. Measure it before and after, and check that quality is stable.

Working capital. The cash tied up in stock, money owed by customers and money owed to suppliers. It does not change profit, but it changes cash and borrowing costs. Three measures matter: days sales outstanding (DSO), days inventory held, and days payable outstanding (DPO). If revenue is £365m a year, one day of sales is £1m, so cutting DSO by 10 days frees £10m of cash once. It is a one-off release, not a recurring saving, and the client should not count it as a P&L benefit. Stretching supplier payment terms also has a cost: UK reporting rules require large companies to disclose their payment practices, and squeezing small suppliers can damage supply.

Capital efficiency. Fewer assets for the same output, such as higher utilisation or selling surplus property.

When you propose any of these, link to the client objective. If the trigger is a covenant breach or tight cash, working capital may beat a long cost programme. If it is margin erosion, price and mix may come first.`,
      summaryKo: '',
    },
  ],
  frameworks: [
    {
      id: 'two-lens-baseline',
      name: { en: `Two-lens cost baseline (P&L and activity)`, ko: '' },
      whatItIs: `A way to describe the cost base twice, by account line and by activity, then reconcile both to one total. The cost is further tagged as fixed or variable and controllable or not. It is a working method used in practice, not a published model with a single author.`,
      howToUse: `Say: "I would first build the baseline two ways. By P&L line, to tie to the accounts, and by activity, to see what the money is for. Then I would mark what is fixed and what management can control, so we apply percentages only to the controllable base." Use it at the start of any cost case, after clarifying the target.`,
      whenNotToUse: `Do not use it as a long data request when the interviewer has given you a simple cost table and a time limit. Use the table, state your tags (fixed, variable, controllable) and move to levers. It is also the wrong first step if the problem is revenue or cash, not cost.`,
      summaryKo: '',
    },
    {
      id: 'lever-tree',
      name: { en: `Lever tree by cost family`, ko: '' },
      whatItIs: `A structure that splits any cost into price multiplied by volume, then lists levers under each: demand, specification, price and supplier structure for bought-in spend; spans, layers and sourcing for people; process, footprint and demand management for operations.`,
      howToUse: `For a cost line, say: "Cost is quantity times price. For quantity I can reduce demand or change the spec. For price I can renegotiate, tender or consolidate suppliers." Then size each branch with an addressable base and a percentage range, and order the levers by speed and reversibility.`,
      whenNotToUse: `Do not recite all families for every line. If the client has already ruled out a branch (for example, no redundancies), say so and skip it. For a cost problem that is really a quality or revenue problem, such as high returns from poor products, a lever tree misses the root cause; trace the cause first.`,
      summaryKo: '',
    },
    {
      id: 'kraljic-matrix',
      name: { en: `Supply positioning matrix (Kraljic)`, ko: '' },
      whatItIs: `Peter Kraljic's 1983 idea for sorting purchased categories by profit impact and supply risk into four groups: routine, leverage, bottleneck and strategic. Each group gets a different sourcing approach, from simple standardisation to partnership.`,
      howToUse: `Use it after sizing addressable spend to decide tactics: "Packaging is high spend and low risk, so we can tender hard. The specialist component has one qualified supplier, so I would work on cost jointly and qualify a second source rather than squeeze price."`,
      whenNotToUse: `Do not use it for non-procurement levers such as organisation or footprint. Do not spend interview time drawing the matrix for a case with three categories; a sentence on risk is enough. It also relies on judgement for both axes, so do not present the placement of a category as a fact.`,
      summaryKo: '',
    },
    {
      id: 'zbb-approach',
      name: { en: `Zero-based budgeting`, ko: '' },
      whatItIs: `A budgeting method in which each activity is justified from zero and funded by priority, usually at several service levels. Pete Pyhrr developed it at Texas Instruments in the 1970s. Its output is a ranked list of activities with owners, not just a lower total.`,
      howToUse: `Propose it for discretionary, owner-spread costs: "For marketing, travel, professional fees and central functions, I would run a time-boxed ZBB with a simple template, challenge sessions and finance sign-off, and remove the agreed budget immediately."`,
      whenNotToUse: `Avoid it for costs driven by assets, contracts or regulation (a fleet, a plant, licence fees), where little can be rebuilt from zero. Avoid a company-wide ZBB when the client needs savings in a quarter, because it takes months. Use targeted procurement or organisation levers for speed.`,
      summaryKo: '',
    },
    {
      id: 'savings-funnel',
      name: { en: `Savings pipeline funnel`, ko: '' },
      whatItIs: `A tracking view that moves each initiative through stages: idea, validated, committed, in the budget, delivered. Value is reported at each stage, with a confidence factor, so leaders can see how much of the pipeline is real. It is common practice in programme offices, not a single published model.`,
      howToUse: `When asked about delivery: "I would track every initiative through gated stages, apply a confidence factor at each, and only count a saving as delivered when finance can see it in the ledger. I would build the pipeline at about 130 per cent of target to allow for attrition."`,
      whenNotToUse: `Do not apply heavy tracking to a small programme with five initiatives; a simple owner list and monthly review is enough. It is also a delivery tool, not a way to find savings, so do not use it when the question is where the opportunity is.`,
      summaryKo: '',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: `Northmoor Packaging: a 10–15% cost reduction`, ko: '' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The client's request`, ko: '' },
          interviewer: `Our client is Northmoor Packaging, a UK manufacturer of corrugated cardboard packaging with five plants and about £330m of revenue. Profits have fallen for two years as board and energy prices rose and two large customers pushed prices down. The board has asked for a cost reduction of 10 to 15 per cent. How would you approach this?`,
          candidate: `Thank you. Before I structure it, can I check a few facts? I'd like to understand what the 10 to 15 per cent applies to, the timeline, and whether anything is off limits. Then I'd propose a baseline, a set of levers, a way to size them and a view on delivery risk.`,
          notes: `A good opening restates the task and asks for the base, the timeline and constraints. Weaker candidates jump straight to listing levers.`,
        },
        {
          kind: 'clarify',
          heading: { en: `Clarifying questions`, ko: '' },
          interviewer: `The target is 10 to 15 per cent of the total annual cost base, as a run-rate within 24 months. Revenue is £330m and the total operating cost base is £300m, so EBIT is £30m. The board will not accept lower product quality or missed deliveries to key customers. They are open to a site closure, but not before a review of options. Redundancies are possible but should be a last resort.`,
          candidate: `That's clear. So the target is 10 to 15 per cent of £300m, which is £30m to £45m a year at run-rate within 24 months. Against EBIT of £30m, even the low end would double profit, so it is very ambitious. I'll treat quality and delivery as protected, redundancies as a lever we use carefully, and a site closure as an option to evaluate, not assume. Can I take a moment to structure my thinking?`,
          notes: `The candidate converts the percentage into pounds and compares it with EBIT. This shows commercial sense: the target is very large relative to profit, so it will need many levers, not just procurement.`,
        },
        {
          kind: 'structure',
          heading: { en: `Structuring the approach`, ko: '' },
          interviewer: `Go ahead.`,
          candidate: `I'd work in four steps. One, build the cost baseline by P&L line and by activity, and mark what is fixed, variable and controllable. Two, generate levers by family: procurement, labour productivity, overheads and organisation, energy, footprint and automation. Three, size each lever as an addressable base times a realistic percentage, then risk-adjust and add the cost to achieve and the timing. Four, plan delivery: owners, budget removal, tracking. I'd also keep a view on what not to cut, and whether price and mix could contribute. Would you like me to start with the baseline?`,
          notes: `The structure is short, ordered and ends with a question that lets the interviewer steer. It mentions delivery and the protection of capability, not only a list of ideas.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `The cost baseline`, ko: '' },
          interviewer: `Here is the cost base for last year. What do you see?`,
          exhibit: {
            title: { en: `Northmoor Packaging: operating cost base`, ko: '' },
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
          heading: { en: `Lever ideas`, ko: '' },
          interviewer: `What levers would you pull, and in what order?`,
          candidate: `I'll go through the families. Procurement: on £90m of addressable materials, tender and renegotiate board and ink, and look at specification, such as lightweighting the board where the customer allows. Freight: improve vehicle load fill and consolidate hauliers. Indirect spend, meaning maintenance, IT, fees and travel: bring it under category management with approval rules. Energy: renegotiate contracts and fix the biggest efficiency losses in drying. Labour: lean methods and reduction of scrap and downtime to raise overall equipment effectiveness. Organisation: spans and layers in the 480 overhead staff. Footprint: consolidate one of the five plants, if the capacity analysis supports it. Automation: end-of-line palletising and finishing. I'd order them by speed and reversibility: procurement and energy first, then labour productivity and overheads, then automation and footprint, which take longer and cost more.`,
          notes: `The candidate covers the families and gives an order with a reason. A weaker answer would list ten ideas without sequence or tie them to the baseline lines.`,
        },
        {
          kind: 'maths',
          heading: { en: `Sizing the levers`, ko: '' },
          interviewer: `Let me give you some planning assumptions. Please size the levers. Materials price and spec: 6% of addressable materials. Freight: 9%. Indirect spend, meaning maintenance and other: 10%. Energy: 8%. Direct labour productivity: 8%. Overhead organisation: 15% of overhead cost. Footprint: £3.5m from one site consolidation. Automation: £4.0m. What do you get?`,
          candidate: `Let me work through them. Materials: 6 per cent of £90m is £5.4m. Freight: 9 per cent of £22m is £1.98m. Indirect spend: 10 per cent of £34m is £3.4m. Energy: 8 per cent of £24m is £1.92m. So procurement and energy together are £12.70m. Labour: 8 per cent of £50m is £4.0m. Overheads: 15 per cent of £40m is £6.0m. Footprint is £3.5m and automation £4.0m. In total that is £30.2m, which is 10.1 per cent of the £300m base. So gross ideas only just reach the bottom of the range, and that is before any risk adjustment.`,
          notes: `The candidate says each number aloud, groups the subtotals and compares the total with the target. Pause here: the key insight is that the gross total only touches the low end.`,
          exhibit: {
            title: { en: `Lever sizing (run-rate, £m)`, ko: '' },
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
          heading: { en: `Risk adjustment and cost to achieve`, ko: '' },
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
          heading: { en: `Cost versus capability, and what to add`, ko: '' },
          interviewer: `So the identified savings do not reach the target. What would you do?`,
          candidate: `Three things. First, widen the pipeline to about £39m of gross ideas. Candidates are a deeper look at materials specification, scrap reduction (which also lowers materials cost), and a second look at overhead spans. Second, look beyond cost: price and mix. If we exit loss-making customer contracts or reprice them, profit improves without cutting capability. Third, protect what the customer sees. I would not cut maintenance in the plants broadly, because unplanned downtime hits delivery and raises cost. I'd target the buying of maintenance spares, not the maintenance hours. I'd also tell the board that 15 per cent is not credible without a site closure and automation, and show the trade-off between the size of the prize and the risk and cost to achieve.`,
          notes: `The candidate does not force the number. They say the target is hard, explain the gap and offer options. Cutting maintenance hours is a classic trap that pushes cost up later.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation`, ko: '' },
          interviewer: `The CEO walks in and asks for your recommendation in one minute.`,
          candidate: `My recommendation is to commit to a 10 per cent target, £30m run-rate in 24 months, and to build a pipeline of about £39m to protect it. Gross ideas today are £30.2m, but risk-adjusted they are £23.1m, so we need more. Start with procurement, energy and indirect spend, which are about £12.7m, cost only £2m to achieve and can land within a year. Follow with labour productivity and overhead organisation, worth £10m. Decide on the site consolidation and automation, which cost £17m for £7.5m a year, once we have the capacity analysis. Protect quality, delivery and maintenance. Every initiative needs a named owner, a finance-signed baseline and its budget removed once committed. The main risks are overhead savings that return as contractors, and energy prices that offset what we save. My next step would be to validate the baseline with finance and start the materials tender.`,
          notes: `Answer first, three supporting points, then risks and a next step. Numbers match the earlier working, which builds trust.`,
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: `Tamar Logistics: procurement savings`, ko: '' },
      format: 'interviewer-led',
      level: 'consultant',
      minutes: 25,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The situation`, ko: '' },
          interviewer: `Tamar Logistics is a UK parcel carrier with £600m of revenue. Third-party spend is £210m a year. The CFO believes procurement could save a lot and wants a view she can put in the budget for next year. I will ask you a series of questions. First: what do you need to know before you give her a number?`,
          candidate: `I'd want to know what counts as addressable spend, because a saving percentage only applies to spend the company can actually change. I'd also ask for spend by category, which contracts are locked and for how long, the timeline of any new contracts, and how finance defines a saving: against last year's price, or against the budget. And I'd ask whether she wants the run-rate number or what lands in the next financial year, because those will be quite different.`,
          notes: `The candidate asks about the definition of addressable spend, contract timing and the savings definition, which are the three issues that trip people up.`,
        },
        {
          kind: 'structure',
          heading: { en: `Defining addressable spend`, ko: '' },
          interviewer: `How would you decide what is addressable?`,
          candidate: `I'd go category by category and take out spend that is not addressable: tax and regulated charges, spend that is passed through to customers, spend locked in contracts that run beyond the programme window, and tiny spend where a tender would cost more than it saves. What remains is addressable. Then I'd apply a saving range to it based on the lever for each category. Within the addressable amount I'd also sort categories by risk and spend, to decide who we tender hard and with whom we work as a partner.`,
          notes: `A concise, ordered definition. Weaker candidates apply one percentage to the total spend of £210m.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Reading the spend exhibit`, ko: '' },
          interviewer: `Here is the spend by category. What stands out, and where would you start?`,
          exhibit: {
            title: { en: `Tamar Logistics: third-party spend by category`, ko: '' },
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
          heading: { en: `Sizing the run-rate saving`, ko: '' },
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
          heading: { en: `Levers for the largest category`, ko: '' },
          interviewer: `Subcontracted last-mile drivers are the largest category at £52m. Which levers would you use?`,
          candidate: `I'd use all four procurement lever families. Demand: improve route planning and parcel density so fewer driver hours are needed, and reduce failed deliveries. Specification: adjust the service levels where customers do not value them, such as narrower delivery windows that raise cost. Price: tender the contracts by region, with rate cards linked to parcels delivered, not hours, and should-cost modelling for fuel, vehicle and driver pay. Supplier structure: consolidate a long tail of small contractors into a few regional partners to gain volume, but keep at least two per region so that we're not dependent on one. I'd watch the quality risk, since last-mile drivers are the customer's face.`,
          notes: `The candidate goes beyond price. Demand and specification levers often give more, and a risk is named.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Timing: in-year versus run-rate`, ko: '' },
          interviewer: `The CFO's financial year starts next month. Procurement estimates new contracts go live in three waves. What will the budget see in year one, and what is the net position after the £2.4m cost to achieve?`,
          exhibit: {
            title: { en: `Contract go-live waves`, ko: '' },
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
          heading: { en: `Why the number might not hold`, ko: '' },
          interviewer: `Six months later, the CFO reports that the P&L shows only half of the expected savings. What might have happened?`,
          candidate: `I'd check four things. One, the baseline: were savings measured against last year's prices, or against a budget that already assumed some improvement? Two, volume and mix: if parcel volumes rose, total spend rose even though the unit price fell, so the saving is hidden by growth. Three, leakage: managers may be buying outside the new contracts, or demand has risen because the new rates are cheap. Four, delays: a wave may have slipped, so in-year savings are lower, although run-rate is unchanged. I'd reconcile each initiative's saving as price change multiplied by actual volume, and separate price, volume and mix effects. I'd also confirm the budget was reduced when the contracts were signed.`,
          notes: `The candidate suggests a price, volume and mix split, which is how finance teams verify procurement savings.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation to the CFO`, ko: '' },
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
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q02',
      q: `Why does the split between fixed and variable cost matter when a client wants to cut costs by 10 per cent?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q03',
      q: `A client says a programme will save £10m. What do you ask before you accept that number?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q04',
      q: `Walk me through the main procurement levers and the order you would use them.`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q05',
      q: `What is zero-based budgeting, and is it just a way to cut budgets?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q06',
      q: `A benchmark says your client's HR cost per employee is 25 per cent above the peer median. What do you do?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q07',
      q: `A function has 1,250 non-managers reporting to 250 managers. The target average span is 7. How many managers does that imply and what is the saving at £75,000 loaded cost each? What would worry you?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q08',
      q: `When would you advise a client not to cut a cost, even though a benchmark says it is high?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q09',
      q: `Why do savings leak, and how would you design the programme to prevent it?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q10',
      q: `A client has annual revenue of £365m and wants to cut debtor days from 60 to 50. How much cash would that release, and is it a saving?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q11',
      q: `A project has £8m of cost to achieve. It saves £2m in year one and £5m a year after that. What is the payback period?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q12',
      q: `Your client buys a key component from a single supplier, and the supplier has refused to cut its price. What are your options?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q13',
      q: `Give me examples of costs a client cannot control in a two-year cost programme, and say how you would treat them in the baseline.`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q14',
      q: `A client wants to automate a back-office process to cut costs. How do you decide whether it is a good idea?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q15',
      q: `A board wants a flat 15 per cent cut across every department. How do you respond?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q16',
      q: `A client ran zero-based budgeting and cut 20 per cent of overhead in year one. Two years later, costs are back to the old level. Diagnose it.`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q17',
      q: `A client has 8 per cent operating margin and a 30 per cent contribution margin. It is considering a 1 per cent price rise. How much would volume have to fall for the rise to be a mistake, and how does this compare with a 1 per cent cost cut?`,
      qKo: '',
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
      summaryKo: '',
    },
    {
      id: 'q18',
      q: `You are asked to design the governance of a £40m cost programme across six business units. What does it look like?`,
      qKo: '',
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
      summaryKo: '',
    },
  ],
  mistakes: [
    { en: `Applying a saving percentage to total spend instead of addressable spend, which overstates the prize.`, ko: '' },
    { en: `Quoting a run-rate saving as if it will land in the current year, and forgetting the cost to achieve.`, ko: '' },
    { en: `Listing levers before asking what the target applies to, by when, and what is off limits.`, ko: '' },
    { en: `Treating a benchmark gap as a saving without checking definitions, mix and outcomes.`, ko: '' },
    { en: `Proposing flat cuts or headcount reductions first, with no thought for capability, customers or revenue.`, ko: '' },
    { en: `Counting working capital release or cost avoidance as a recurring profit saving.`, ko: '' },
    { en: `Ignoring delivery: no owner, no budget removal, no tracking, so savings leak back.`, ko: '' },
    { en: `Doing the maths silently and giving only the answer, so the interviewer cannot follow or correct the steps.`, ko: '' },
  ],
  koreanTips: [
    {
      title: { en: `Give the number, then the condition`, ko: '' },
      body: {
        en: `Korean business communication often builds context before the conclusion. In cost cases, start with the figure and add the condition afterwards. This makes it easy for the interviewer to follow, and to challenge, your assumptions.`,
        ko: '',
      },
      example: {
        weak: `If we look at the procurement categories and apply the savings estimates to each one, and then also consider timing, I think the saving might be around £12m.`,
        strong: `Procurement can save about £12m a year at full run-rate. That assumes savings rates of 3 to 15 per cent on £166m of addressable spend. Let me show how I built it.`,
      },
    },
    {
      title: { en: `Say your maths aloud, one line at a time`, ko: '' },
      body: {
        en: `Many candidates calculate silently and then give a result. Interviewers cannot give credit for steps they do not hear. Speak each multiplication, group the subtotals, and say the check at the end. Round only at the end, and say so.`,
        ko: '',
      },
      example: {
        weak: `So... the total is £30.2 million.`,
        strong: `Materials: 6 per cent of £90m is £5.4m. Freight: 9 per cent of £22m is £1.98m. Those two plus the rest give £30.2m, which is about 10 per cent of the base.`,
      },
    },
    {
      title: { en: `Challenge a number politely and with a reason`, ko: '' },
      body: {
        en: `When a benchmark, a target or the interviewer's assumption looks wrong, say so respectfully, with a reason and an alternative. Silent agreement can look like a lack of judgement. Direct but polite challenge is welcome in UK consulting.`,
        ko: '',
      },
      example: {
        weak: `Yes, I understand. I will use the 15 per cent target.`,
        strong: `I can work to 15 per cent. May I point out that, with 30 per cent of costs fixed by contract, it is closer to 21 per cent of what we can change. Shall I show the maths and then continue?`,
      },
    },
    {
      title: { en: `Be careful with the word saving`, ko: '' },
      body: {
        en: `In Korean, 절감 can cover cost reduction, cost avoidance and cash release. In English interviews, these are different things and finance teams care. Use run-rate saving, in-year saving, cost avoidance and cash release as separate terms.`,
        ko: '',
      },
    },
    {
      title: { en: `Do not apologise for asking about the target`, ko: '' },
      body: {
        en: `Candidates sometimes hesitate to ask what the percentage applies to for fear of seeming unprepared. In a cost case this is the first smart question. Ask it plainly and note the answer, then convert it to pounds.`,
        ko: '',
      },
    },
  ],
  glossary: [
    { en: 'Cost baseline', ko: '비용 기준선(Baseline)', definition: { en: `An agreed, reconciled picture of what the company spends, against which savings are measured.`, ko: '' } },
    { en: 'Addressable spend', ko: '대응 가능 지출(Addressable spend)', definition: { en: `The part of total spend where the company can actually change supplier, price, specification or volume within the programme window.`, ko: '' } },
    { en: 'Run-rate savings', ko: '연환산 절감액(Run-rate)', definition: { en: `The annual saving once a change is fully in place.`, ko: '' } },
    { en: 'In-year savings', ko: '당해연도 절감액', definition: { en: `The part of a saving that lands within the financial year being reported, usually lower than the run-rate.`, ko: '' } },
    { en: 'Cost to achieve', ko: '실현 비용(Cost to achieve)', definition: { en: `The one-off spending needed to deliver a saving, such as redundancy, systems and contract exit fees.`, ko: '' } },
    { en: 'Payback period', ko: '투자회수기간(Payback)', definition: { en: `The time until cumulative savings cover the one-off cost of getting them.`, ko: '' } },
    { en: 'Zero-based budgeting (ZBB)', ko: '제로베이스 예산(ZBB)', definition: { en: `A budgeting method that justifies every cost line from zero each cycle instead of adjusting last year's figure.`, ko: '' } },
    { en: 'Benchmarking', ko: '벤치마킹', definition: { en: `Comparing your costs or performance with peers or best practice to find gaps and set ambition.`, ko: '' } },
    { en: 'Spans and layers', ko: '관리 범위와 계층(Spans and layers)', definition: { en: `The number of direct reports per manager and the number of management levels between top and front line.`, ko: '' } },
    { en: 'Should-cost model', ko: '적정원가 분석(Should-cost)', definition: { en: `A build-up of what an item ought to cost from its inputs, used as a basis for negotiation.`, ko: '' } },
    { en: 'Cost avoidance', ko: '비용 회피', definition: { en: `A saving against a higher price that was proposed, not a reduction against what was paid before.`, ko: '' } },
    { en: 'Category management', ko: '카테고리 관리', definition: { en: `Managing purchasing by groups of similar goods or services, each with its own strategy and owner.`, ko: '' } },
    { en: 'Overall equipment effectiveness (OEE)', ko: '설비종합효율(OEE)', definition: { en: `A measure of manufacturing productivity combining availability, speed and quality.`, ko: '' } },
    { en: 'Lean', ko: '린(Lean) 운영', definition: { en: `A set of methods for removing waste such as waiting, rework and over-production from a process.`, ko: '' } },
    { en: 'Working capital', ko: '운전자본', definition: { en: `Cash tied up in stock and money owed by customers, less money owed to suppliers.`, ko: '' } },
    { en: 'Days sales outstanding (DSO)', ko: '매출채권 회수기간(DSO)', definition: { en: `The average number of days customers take to pay after a sale.`, ko: '' } },
    { en: 'Controllable cost', ko: '통제 가능 비용', definition: { en: `A cost that management can change within the planning period, unlike a tax or a locked contract.`, ko: '' } },
    { en: 'Savings leakage', ko: '절감 효과 누수', definition: { en: `Savings that were agreed but do not reach the P&L, for example because the budget was not removed.`, ko: '' } },
    { en: 'Contribution margin', ko: '공헌이익률', definition: { en: `Revenue less variable costs, as a share of revenue.`, ko: '' } },
    { en: 'Price elasticity', ko: '가격 탄력성', definition: { en: `How much sales volume changes in response to a change in price.`, ko: '' } },
    { en: 'Supply positioning matrix', ko: '공급 포지셔닝 매트릭스(Kraljic)', definition: { en: `A grid that sorts purchased categories by profit impact and supply risk to choose a sourcing approach.`, ko: '' } },
  ],
  marketNotes: [
    {
      market: 'uk',
      note: {
        en: `In UK public-sector cases, procurement is governed by the Procurement Act 2023, which came into force on 24 February 2025 for procurements started from that date. Tenders follow set procedures, so "just renegotiate" is rarely an option; think about frameworks, competition and contract management instead.`,
        ko: '',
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
