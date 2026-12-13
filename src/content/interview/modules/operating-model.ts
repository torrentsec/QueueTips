import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'operating-model',
  kind: 'specialism',
  title: { en: `Operating model design`, ko: '' },
  summary: {
    en: `How a company turns strategy into daily work: structure, decision rights, spans and layers, and where work is done.`,
    ko: '',
  },
  seo: {
    title: { en: `Operating model design: consulting interview prep`, ko: '' },
    description: {
      en: `Prepare for operating model cases: design principles, structure options, spans and layers maths, sourcing and transition risk, with two worked cases.`,
      ko: '',
    },
  },
  updated: '2026-12',
  overview: {
    en: `An operating model describes how an organisation actually runs: who does which work, where, under whose decisions, using which processes, systems and suppliers. Interviews on this topic test whether you can move from a strategy or a set of symptoms to a small number of clear design choices, and whether you can put numbers on them. This module gives you the vocabulary, the main options and their trade-offs, a method for spans and layers analysis, and two full cases to rehearse aloud.`,
    ko: '',
  },
  interviewersTest: [
    { en: `Whether you can link an operating model to strategy, rather than redrawing boxes on an organisation chart.`, ko: '' },
    { en: `Whether you set design principles first and use them as the test for every option.`, ko: '' },
    { en: `Whether you know the main structure archetypes and can say when each one fails.`, ko: '' },
    { en: `Comfort with spans and layers arithmetic, and honesty about what the numbers do not show.`, ko: '' },
    { en: `Judgement on centralising versus decentralising, and on sourcing and location choices.`, ko: '' },
    { en: `Awareness that design is the easy part: people, law, timing and run-the-business risk decide whether it works.`, ko: '' },
  ],
  knowledge: [
    {
      id: 'what-is-an-operating-model',
      heading: { en: `What an operating model is`, ko: '' },
      body: `An operating model is the answer to one question: given our strategy, how do we organise ourselves to deliver it every day? It sits between strategy (where to play and how to win) and execution (the daily work). It covers the structure of the organisation, but also the processes, the decision rights, the technology, the locations, the suppliers and the performance measures that make the structure work.

It helps to separate three things people often mix up. Strategy says what the company wants to be good at. The operating model says how work is organised to deliver that. The organisation chart is only one picture of the operating model: who reports to whom. Two companies with identical charts can run very differently because their decision rights, processes and incentives differ.

Operating models are often described in layers. The target operating model (TOM) is the future state a client wants to reach. The blueprint adds the detail: processes, roles, systems, service levels and cost. The roadmap is the sequence of changes to get there.

Why do clients ask for this work? The common triggers are growth that has outrun the structure, an acquisition, a new strategy, a cost programme, a technology change, or a regulatory demand. The symptoms are usually the same: slow decisions, duplicated work, unclear ownership, inconsistent customer service and rising overhead.

In an interview, start with the trigger and the strategy. Ask what has changed and what the company needs to be better at. If you cannot say which strategic outcome a design choice supports, the choice is probably cosmetic.`,
      summaryKo: '',
    },
    {
      id: 'design-principles',
      heading: { en: `Design principles as decision criteria`, ko: '' },
      body: `Design principles are a short list of statements that say what a good operating model must do for this client. They turn a vague argument about structure into a set of tests. Five to eight is usually enough; more than that and nobody remembers them.

How to derive them. Start from the strategy and the pain points. Ask what must be true for the strategy to work, and what is going wrong today. Then write each principle as a choice with a trade-off, not a platitude. "We will be customer-centric" is a platitude because nobody would choose the opposite. "One accountable owner for each customer segment, even if that duplicates some back-office work" is a principle, because it accepts a cost to gain something.

Good principles are specific, testable and ranked. They should be ones that reasonable people could disagree with. Where two principles conflict, such as local responsiveness against group-wide consistency, say which one wins and when.

How to use them. Generate the structural options first, without judging them. Then score each option against the principles, ideally in a simple table with the principles in rows. Principles also settle later disputes: when a regional leader asks to keep their own finance team, you ask which principle that supports.

Weak use is common. Candidates write principles after choosing the answer, then score their favourite option highest. Interviewers notice. Agree the principles with the client before showing options, and keep a small number of "must" principles that act as a gate, with the rest used for ranking.`,
      summaryKo: '',
    },
    {
      id: 'canvas-and-alternatives',
      heading: { en: `The operating model canvas and its alternatives`, ko: '' },
      body: `The Operating Model Canvas was developed by Andrew Campbell, Mikel Gutierrez and Mark Lancelott. In my own words: it describes an operating model on one page by asking what the organisation does and how. It starts from the value delivered to customers and other stakeholders, then lays out the main processes, the organisation (people, structure and where they sit), the locations, the information and technology, and the suppliers and partners. It also covers management systems: how performance is measured and how decisions are made. Its strength is that it makes you look at the whole operating model, not only the structure, and it works well as a shared picture in a client workshop.

The McKinsey 7S framework, developed in the late 1970s and early 1980s by Tom Peters, Robert Waterman and colleagues, looks at seven elements that must fit together: strategy, structure, systems, shared values, style, staff and skills. It is a diagnostic for alignment. It is useful when the question is why a good structure is not working, because it forces you to look at leadership style, culture and capability.

Other options exist. A simple process-people-technology-location view works for a short interview answer. A value-chain view is often better for deciding which activities to centralise. Service-based or capability-based models start from what the business can do, such as "price a risk" or "fulfil an order", and ask who owns each capability.

Choosing between them. Use the canvas when you need a full, structured design conversation. Use 7S when diagnosing why change has stalled. Use a plain capability list when the discussion is about where work should sit. Never present a framework as the answer: it is only a way to make sure you have not missed a part of the model.`,
      summaryKo: '',
    },
    {
      id: 'structure-archetypes',
      heading: { en: `Structure archetypes`, ko: '' },
      body: `Most operating models are built from a handful of structural archetypes, often combined. Know each one's strength and its typical failure.

Functional: people are grouped by specialism, such as sales, operations, finance. It gives depth of expertise, scale and clear career paths. It struggles with end-to-end ownership: nobody owns the customer or the product, and decisions pile up at the top. It suits single-business companies in stable markets.

Divisional: the company is split into business units, by product, market or region, each with its own profit and loss account. It gives clear accountability and speed within a unit. The costs are duplication of support functions, inconsistent practice and little sharing across units. It suits diversified companies where businesses differ.

Matrix: people report to two lines, for example function and product, or region and global business. It balances competing priorities and shares scarce expertise. It also slows decisions and creates conflict when decision rights are not explicit. Use it only where the two dimensions both really matter, and write the decision rights down.

Front-back (or front-office and back-office): customer-facing teams are organised around customers or markets, while a shared back end builds products and runs operations. It lets a firm present one face to customers while keeping scale in the back. Its risk is a gap between the two halves unless goals are shared.

Platform or product model: durable, cross-functional teams own a product or platform end to end, with shared platforms offering services to others. Common in technology and increasingly in banks and telecoms. It needs strong product management, funding of teams rather than projects, and clear platform boundaries.

Real companies mix these. The interview skill is to say which dimension should dominate and why.`,
      summaryKo: '',
    },
    {
      id: 'centralise-and-coe',
      heading: { en: `Centralise or decentralise, and centres of excellence`, ko: '' },
      body: `Centralise versus decentralise is not one decision for the whole company. It is made activity by activity. Work through each activity and ask a small set of questions.

- Is there scale or expertise benefit? If the activity is cheaper or better done once, such as payroll or treasury, centralise.
- Does it need local knowledge or speed with customers? If so, keep it close to the customer, such as local pricing or field service.
- Does consistency matter, for risk, brand or regulation? Controls, data standards and compliance usually centralise.
- How often is the activity tightly coupled to the front line? The more it is, the more it should sit near it.
- Is the company ready? A central team that does not exist yet cannot be assumed.

A common answer is "centralise the how, decentralise the what": the group sets standards, platforms and policies, while units decide how to use them for their customers.

Centres of excellence (CoEs) are small expert teams that hold a capability, such as analytics, pricing or lean improvement, and share it across the business. Used well, they build skills quickly and avoid duplicated hiring. They fail when they become a bottleneck, a reporting function with no authority, or a place for experts who are far from the problem. Check three things: does the CoE have a clear mandate, a way to be funded that does not penalise users, and a route for its expertise to move into the business over time?

Do not forget the opposite risk. Over-centralised support functions often become slow and remote, which pushes units to build shadow teams. Service levels and a charging model help keep them honest.`,
      summaryKo: '',
    },
    {
      id: 'spans-and-layers',
      heading: { en: `Spans and layers`, ko: '' },
      body: `Span of control is the number of direct reports a manager has. Layers are the number of reporting levels between the top of the organisation and the frontline.

How to calculate from an HR extract. You need one row per person with a unique ID, the manager's ID, job title, grade, cost centre, employment type and cost. Clean it first: remove vacancies, contractors paid outside payroll (or treat them separately), duplicates, and people with no manager ID who are not the CEO.

- Span: for each manager, count the people who report to them directly. The average span is total people below the CEO divided by the number of managers, where a manager is anyone with at least one direct report.
- Layers: trace each person up the manager chain to the CEO and count the steps. Report the maximum and the typical number.
- Cut them by function, location and grade, because averages hide a lot.

Typical targets. There is no universal number. Service and operations work with similar tasks often supports spans of about 8–15, and sometimes more. Knowledge work, regulated work or complex teams often sit at about 5–8. Many consultancies and clients use target ranges of six to ten and five to seven layers for large organisations. Treat these as starting points to be challenged, not answers.

What the numbers do not tell you. A narrow span may be right: the manager may also do technical work, supervise regulated activity or coach new staff. A wide span can hide poor management. Layers in the HR system may not match real decision layers, because job titles are inflated or reporting lines are formal only. Spans also say nothing about quality of decisions, customer outcomes or whether the people removed were doing needed work.

Use the data to find outliers and ask why, not to set a number to hit.`,
      summaryKo: '',
    },
    {
      id: 'decision-rights-governance',
      heading: { en: `Decision rights, governance and RACI`, ko: '' },
      body: `Decision rights say who decides what. They are often more important than the boxes on the chart, and the place where operating models most often fail. Slow or unclear decisions are a sign that decision rights are missing, duplicated or sitting too high.

A good approach has four steps. List the key decisions, such as pricing, hiring, investment, supplier choice and product launch. For each, say who proposes, who must be consulted, who decides and who carries it out. Set limits, for example spending thresholds, so that most decisions are made near the work. Then agree escalation routes for the rest.

RACI is the usual tool. It marks each role on each task or decision as Responsible (does the work), Accountable (owns the outcome and signs off; only one per item), Consulted (gives input before) or Informed (told afterwards). It is simple, widely understood and good for clarifying a process in a workshop.

Its limits are real. RACI describes involvement, not authority: it does not say who wins when people disagree. It tends to grow, with too many Cs, which slows decisions. It is static and weak for fast-changing or judgement-heavy decisions. It also does not show timing or thresholds. Alternatives include Bain and Company's RAPID, which separates the person who recommends, those who must agree, those who give input, the person who decides and the people who carry it out. It makes the decider explicit. Some firms use a simpler decider-and-consulted approach for specific decisions.

Governance means the forums, such as an investment committee or design authority, where cross-cutting decisions are made. Keep them few, with a clear purpose, membership and decision rule.`,
      summaryKo: '',
    },
    {
      id: 'sourcing-and-location',
      heading: { en: `Sourcing and location`, ko: '' },
      body: `Two linked choices: who does the work (in-house or a supplier) and where (near the business, in a lower-cost location, or in a shared hub).

The main options are:
- In-house, local: full control and closeness, usually the highest unit cost.
- Outsourcing: a supplier takes over a process, often with service levels and a contract. Gains scale, skills and flexibility. Loses control and knowledge, and creates dependency.
- Offshoring: moving work to a lower-cost country, either in a captive centre owned by the company or through a supplier. Large cost differences, but time zones, language, attrition and management overhead eat part of the saving.
- Nearshoring: a similar move to a nearby country with a small time difference, often used for language and customer-facing work. Cost gain is smaller than far offshore.
- Shared services or a global business services (GBS) unit: group support work, such as finance, HR and IT service desks, is pulled into one internal organisation with service levels, often in one or two hubs.

Criteria to use: strategic importance and risk (do not outsource what gives a competitive edge); how standard and well documented the process is; scale; need for customer contact or local knowledge; regulatory and data constraints; the supplier market; and ability to manage the contract. The business case must include the cost to transfer, to run the retained organisation, and to exit.

In the UK, outsourcing and some changes of supplier can trigger employment transfer rules (TUPE), and redundancies trigger consultation duties. Raise them early. Also check data protection rules when moving personal data abroad.`,
      summaryKo: '',
    },
    {
      id: 'transition-and-risk',
      heading: { en: `Transition and implementation risk`, ko: '' },
      body: `A design that works on paper often fails in the move. Interviewers like candidates who plan the transition, not just the end state.

The main risks are these. Business disruption: customers and performance suffer while people learn new roles. Loss of key people and knowledge, especially where redundancy is involved. Unclear ownership during the change, with old and new roles overlapping. Weak governance of the programme. Tension between "day 1" readiness and the full design. Change fatigue where this follows other programmes.

How to reduce them:
- Decide what must work on day 1 (people paid, customers served, decisions possible) and what can wait.
- Sequence by risk and readiness. Pilot in one unit, or move in waves, rather than switching everything at once.
- Appoint the leaders early, then the layers below, so teams know who they report to.
- Protect the run-the-business teams and agree who is accountable for performance during the move.
- Track a few leading indicators, such as attrition of key staff, service levels and decision times, and be ready to pause.

UK employment law shapes timing. Proposing to dismiss 20 or more employees at one establishment within 90 days triggers collective consultation, which must start at least 30 days before the first dismissal for 20–99 proposed redundancies, or 45 days for 100 or more. Changes to this regime are being phased in, so check the current position before giving dates. A consultation period also means decisions are proposals, not announcements. Say so to the client.

Finally, count one-off costs: redundancy, retention payments, programme team, technology and parallel running. A saving without its cost to achieve is half the answer.`,
      summaryKo: '',
    },
  ],
  frameworks: [
    {
      id: 'operating-model-canvas',
      name: { en: `Operating model canvas`, ko: '' },
      whatItIs: `A one-page description of an operating model by Andrew Campbell, Mikel Gutierrez and Mark Lancelott. It lays out what value the organisation delivers and the processes, organisation, locations, information and technology, suppliers and management systems that deliver it.`,
      howToUse: `Use it to check you have covered the whole model. Say: "I will describe the operating model in six parts: value delivered, processes, organisation, locations, technology and data, and suppliers. Today the weak points are in organisation and decision rights, so I will go deep there." Then focus on the two or three parts that the strategy and symptoms point to.`,
      whenNotToUse: `Do not walk through every box when the question is narrow, for example how many layers to remove. Do not use it as a checklist to fill in aloud. For a quick structured answer in a short case, use a simpler list such as people, process, technology and location, and go deeper where the problem is.`,
      summaryKo: '',
    },
    {
      id: 'mckinsey-7s',
      name: { en: `McKinsey 7S`, ko: '' },
      whatItIs: `A framework developed by Tom Peters, Robert Waterman and colleagues at McKinsey. It says an organisation works well when seven elements fit together: strategy, structure, systems, shared values, style, staff and skills.`,
      howToUse: `Use it as a diagnostic for misalignment. Example: "A new strategy asks for faster decisions, but the structure and systems still push every decision to the top, and the leadership style rewards control. I would test those three first." Rate each element and look for pairs that conflict.`,
      whenNotToUse: `Do not use it to design from scratch: it tells you what must fit, not what to build. It also does not help with numbers or sequencing. When the client needs a structural choice or a business case, use design principles, archetype options and a quantified comparison instead.`,
      summaryKo: '',
    },
    {
      id: 'structure-options-screen',
      name: { en: `Structure archetype screen`, ko: '' },
      whatItIs: `A simple comparison of structure archetypes (functional, divisional, matrix, front-back, platform or product) against the client's design principles. Each option is scored on the principles and its main risk is named.`,
      howToUse: `Pick the dominant dimension first: customer, product, geography or function. Say: "Our main principle is one owner per customer segment, so I would compare a segment-led divisional model with a front-back model. Divisional wins on accountability but duplicates support; front-back keeps scale but needs shared targets." Finish with a recommendation and the biggest risk.`,
      whenNotToUse: `Do not use it when the problem is not structural. If decisions are slow because of unclear authority or poor systems, redrawing boxes will not help; work on decision rights or process first. Also avoid scoring options with made-up weights you cannot defend.`,
      summaryKo: '',
    },
    {
      id: 'placement-test',
      name: { en: `Activity placement test (centralise or not)`, ko: '' },
      whatItIs: `A set of questions applied to each activity to decide whether it sits at the centre, in a shared service, in a centre of excellence or in the business units. The questions cover scale, expertise, need for local knowledge, consistency and risk, and readiness.`,
      howToUse: `List the activities, then test each one. Example: "Payroll: high scale benefit, low need for local knowledge, so centralise. Local pricing: high customer knowledge, so keep in the unit with central guardrails." Present a one-page map of activities against their placement.`,
      whenNotToUse: `Do not apply it as a score without judgement: a high scale benefit does not matter if the central team cannot be built in time. Do not use it for an entire function at once; a function such as HR contains both centralisable and local work, so split it by activity.`,
      summaryKo: '',
    },
    {
      id: 'spans-layers-diagnostic',
      name: { en: `Spans and layers diagnostic`, ko: '' },
      whatItIs: `An analysis of an HR extract that calculates how many direct reports each manager has and how many reporting levels sit between the CEO and the frontline, cut by function, location and grade.`,
      howToUse: `Calculate average span and layers, then look for outliers and narrow-span clusters. Example: "The average span is 6.7, but it drops to 5.0 in the middle layers. I would look there first, then ask whether those managers also do technical work." Then estimate the saving from a target span, with a haircut.`,
      whenNotToUse: `Do not use it as the main tool where the problem is quality, speed or customer outcome rather than cost. Do not use it with unreliable HR data without cleaning it. Never set a target span before you know the type of work: a flat target imposed on a regulated team can create risk.`,
      summaryKo: '',
    },
    {
      id: 'raci',
      name: { en: `RACI matrix`, ko: '' },
      whatItIs: `A table that assigns each task or decision to roles as Responsible, Accountable, Consulted or Informed. Only one role is Accountable for each item.`,
      howToUse: `Use it to resolve overlap in a specific process. Say: "I would list the ten decisions that cause most delay, then agree one Accountable owner for each in a short workshop, and cut the Consulted list to people who really need to be asked." Show the one or two lines where today's ownership is unclear.`,
      whenNotToUse: `Do not use it for high-judgement or fast decisions, where it cannot say who wins a disagreement. Do not build one for the whole company: it becomes a long, unread document. For contested decisions, state a single decider and a decision rule instead, as in RAPID.`,
      summaryKo: '',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: `Brightwater Facilities: running a business that outgrew its structure`, ko: '' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 35,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The situation`, ko: '' },
          interviewer: `Our client is Brightwater, a UK facilities and field-services company. Five years ago it had revenue of £90m and one headquarters. It has since bought five regional businesses and now has revenue of £310m and about 2,800 staff. Operating margin has fallen from 9% to 5.5%, and large customers complain that service differs by region. The new CEO has asked how the operating model should change. How would you approach this?`,
          candidate: `Thank you. Let me restate it to check. Brightwater has grown from £90m to £310m through five acquisitions, margin has fallen by 3.5 points, and the CEO wants to know how the operating model should change. I would like to ask a few questions, then propose a structure, and I will say where I think the answer is likely to be.`,
          notes: `A strong opening restates the numbers and the question, and signals the route. Weak answers jump straight to a framework.`,
        },
        {
          kind: 'clarify',
          heading: { en: `Clarifying questions`, ko: '' },
          interviewer: `Ask what you need. I will answer what I can.`,
          candidate: `First, strategy: is the plan to keep growing by acquisition, or to build national contracts with large customers? Second, what do the large customers actually complain about? Third, how are the five businesses run today: separate systems, separate pricing, separate management teams? Fourth, is there any constraint, such as unions, contracts that transfer people, or a timetable?`,
          notes: `Interviewer reply: the strategy is national contracts with large customers, now about 40% of revenue and the main growth source. Complaints are inconsistent pricing, different reporting and uneven response times. Each region runs its own systems, pricing and management team, and the group head office is small and mainly finance. There is no timetable, but the CEO wants a clear plan within a year and fewer surprises with customers.`,
        },
        {
          kind: 'structure',
          heading: { en: `Structuring the answer`, ko: '' },
          interviewer: `Good. How would you structure the work?`,
          candidate: `I would work in four steps. One, agree what the operating model must achieve: the strategy and a few design principles. Two, diagnose how the current model performs against them, in structure, decision rights, processes and systems, and the cost of duplication. Three, design the options, mainly what to centralise and what to leave in the regions, and choose between them. Four, plan the transition and its risks. My hypothesis is that the company is still run as five separate businesses, which suits regional customers but not national ones, so the main design choice will be which activities to bring to the centre.`,
          notes: `Four clear steps and an early hypothesis. Notice that the hypothesis names the design choice, not a framework.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Comparing the regions`, ko: '' },
          interviewer: `Here is a comparison of the five regional businesses. What do you see?`,
          candidate: `The main point is that back-office effort per pound of revenue varies a lot. South East needs 0.88 back-office staff per £1m revenue, and Northern needs 1.14. Collection is also uneven: Scotland takes 62 days to turn an invoice into cash, South East 41. Each region uses a different job-scheduling system, which fits the customer complaint about inconsistent reporting. South East looks like the best performer, but I would check whether it is more efficient or simply has simpler work. I would like to see the contract mix by region before drawing conclusions.`,
          exhibit: {
            title: { en: `Regional businesses, last full year`, ko: '' },
            headers: ['Region', 'Revenue (£m)', 'Back-office FTE', 'FTE per £1m revenue', 'Invoice-to-cash (days)', 'Job scheduling system'],
            rows: [
              ['Northern', '84', '96', '1.14', '58', 'Package A'],
              ['Midlands', '72', '74', '1.03', '49', 'Package B'],
              ['South East', '66', '58', '0.88', '41', 'Package A (older version)'],
              ['Scotland', '48', '52', '1.08', '62', 'Bespoke'],
              ['South West', '40', '40', '1.00', '47', 'Spreadsheets'],
              ['Total', '310', '320', '1.03', 'n/a', 'Five different set-ups'],
            ],
            note: `Illustrative figures. FTE means full-time equivalent. Total FTE per £1m is 320 divided by 310, rounded.`,
          },
          notes: `Strong answers give one headline, two or three pieces of evidence, and a caveat. Weak answers read the table row by row. Note that two regions use the same package, but in different versions, so they still cannot share data easily.`,
        },
        {
          kind: 'maths',
          heading: { en: `How big is the back-office prize?`, ko: '' },
          interviewer: `Suppose every region could match South East's back-office staffing per £1m revenue. Each back-office FTE costs £45,000 a year, fully loaded. What would the saving be, and how much of the margin problem would that explain?`,
          candidate: `South East has 58 staff for £66m, so 0.879 per £1m. At that ratio the group needs about 272 people for £310m, against 320 today, so a gap of about 48 people. At £45,000 each, that is about £2.1m a year. The margin has fallen from 9% to 5.5% on £310m, which is about £10.9m. So even the best case here explains less than a fifth of the margin gap. And it is a ceiling, because the best region may have simpler work. If we capture half, it is about £1.1m, or about a tenth of the gap. So the back office is a real but secondary prize; most of the problem must be in pricing, field productivity or contract terms.`,
          working: [
            `South East ratio = 58 / 66 = 0.8788 FTE per £1m`,
            `Group FTE at that ratio = 310 x 0.8788 = 272.4`,
            `Gap = 320 - 272.4 = 47.6, so about 48 FTE`,
            `Saving = 47.6 x £45,000 = £2.14m, so about £2.1m`,
            `Margin gap = (9% - 5.5%) x £310m = 3.5% x £310m = £10.85m, so about £10.9m`,
            `Share of gap = 2.14 / 10.85 = 19.7%, so under a fifth`,
            `Half the gap captured = 23.8 FTE x £45,000 = £1.07m, so about £1.1m; share of gap = 1.07 / 10.85 = 9.9%, so about a tenth`,
            `Rounding is done only at the end.`,
          ],
          notes: `The key skill is to link the calculation back to the problem: a candidate who stops at "£2.1m" has missed the point that it is a minor part of the margin gap.`,
        },
        {
          kind: 'analysis',
          heading: { en: `What to centralise`, ko: '' },
          interviewer: `Given the strategy, which activities would you move to the centre, and which would you leave in the regions?`,
          candidate: `I would use one test: does the activity need local knowledge, and does consistency matter for national customers? Centralise the following: pricing governance and bidding for national contracts, because customers see inconsistent prices; invoicing, credit control and finance processing, because they are standard and the collection gap is large; the job-scheduling platform and data, so that national customers get the same reporting; procurement of materials and subcontractors, for scale; and HR administration. Keep in the regions the field operations, including supervisors and engineers, and local customer relationships, because response time depends on being close. The national account teams should sit in a customer-facing unit with the authority to commit regional resources. This is closest to a front-back model: a customer-facing layer for national accounts, regional operations, and a shared back end.`,
          notes: `Answer first, with a clear test, a split and a name for the resulting archetype. Weak answers say "centralise support functions" without a reason.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: `Design principles and risks`, ko: '' },
          interviewer: `What design principles would you agree with the CEO, and what could go wrong?`,
          candidate: `Four principles. One, one face to national customers: one accountable owner, one price book, one report. Two, keep field decisions local: supervisors can reassign work and spend up to a set limit without approval. Three, standardise once, then scale: one scheduling platform, one finance process, even if the first region is a pilot. Four, no new layer without a job to do: the new centre must replace regional work, not sit on top of it. Risks: regional managers who were previous owners of the acquired businesses may leave; the central team may become slow and remote; moving finance staff could disrupt cash collection in the middle of the change; and a system migration is the most likely thing to slip. I would also check for employment law duties if roles move or end.`,
          notes: `Principles are written as choices with a trade-off (principle four, for example, accepts the cost of slower central growth). Risks are specific and linked to the design.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Sequencing the change`, ko: '' },
          interviewer: `How would you sequence it over the next 18 months?`,
          candidate: `In three waves. First, three months: appoint the head of national accounts and the shared-services lead, agree the price book and decision rights, and fix the clearest customer pain, which is reporting. Second, months three to twelve: move finance processing and credit control into one shared team, starting with South East, which has the best ratios and is the easiest to learn from, then add Midlands. Move pricing governance in parallel. Third, months twelve to eighteen: migrate scheduling onto one platform, region by region, in quieter seasons, with the old system running in parallel for one cycle. At each wave I would track invoice-to-cash days, service level for national customers and attrition in key roles, and have a clear point to pause.`,
          notes: `A good answer sequences by risk and readiness, and names the measures. Putting the system migration last is deliberate: it is the highest risk and benefits from earlier clean-up.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation`, ko: '' },
          interviewer: `The CEO walks in. What do you tell them?`,
          candidate: `My recommendation is to move Brightwater from five regional businesses to a front-back model: a national account unit with one price book and one owner for large customers, regional operations that keep field decisions, and a shared back end for finance, procurement, scheduling and data. The reason is that the strategy depends on national customers, and the current model gives them five different experiences. The back-office saving is real, about £1m to £2m a year, but it is under a fifth of the margin gap, so I would size the larger prizes in pricing and field productivity next. The main risks are losing regional leaders, disruption to cash collection and the system migration, and I would manage them with waves, a pilot in South East and clear measures. My next step is to validate the contract mix by region and the pricing leakage, and to agree the design principles with you.`,
          notes: `Answer first, three reasons, risks and next steps, in under a minute. Do not add new analysis in the synthesis.`,
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: `Spans and layers at a UK service business`, ko: '' },
      format: 'interviewer-led',
      level: 'consultant',
      minutes: 25,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The request`, ko: '' },
          interviewer: `A UK customer-service and claims-processing company has 3,000 employees and an average fully loaded manager cost of £70,000. The board believes it has too many managers and wants a view on how much cost could come out of management layers. I will take you through some questions. First, how would you approach this?`,
          candidate: `I would start from the HR data. I would ask for an extract with one row per employee, the manager's ID, grade, function, location and cost, then clean it and calculate spans and layers. I would look at the average and at outliers by layer and function, set a target span based on the type of work, and calculate how many managers that implies. Then I would adjust for what the numbers do not capture, such as regulation and technical roles, and turn the result into a realistic saving net of one-off cost. I would also check whether the board's aim is purely cost or also speed of decisions.`,
          notes: `Interviewers want a short plan and an early mention of caveats. Do not start calculating before you have said how you would define a manager.`,
        },
        {
          kind: 'clarify',
          heading: { en: `Definitions`, ko: '' },
          interviewer: `What would you need to define before you calculate anything?`,
          candidate: `Three things. First, a manager: anyone with at least one direct report on the payroll, not someone who leads a project or mentors. Second, the population: employees only, excluding vacancies, with contractors and agency staff either excluded or treated separately. Third, a layer: a step in the reporting line, counting the CEO as layer one. I would also check that the manager IDs are right, because errors in the extract move people between layers.`,
          notes: `A good answer is precise and short. It also protects against the common error of counting people who are not on payroll.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Read the data`, ko: '' },
          interviewer: `Here is the cleaned extract summarised by layer. What do you notice?`,
          candidate: `Two things. The company has six layers from the CEO to the frontline, which is a lot for 3,000 people. And spans are narrow in the middle: layers 3 and 4 manage about 5 people each, against 8 at the bottom and 7 at the top. The overall average is 6.7. The numbers suggest the middle is where management is thickest. Before drawing a conclusion, I would check why: whether those managers also do technical work, and whether some of the 60 layer-4 people with no reports are senior specialists whose grade makes them look like managers.`,
          exhibit: {
            title: { en: `Headcount and span by layer`, ko: '' },
            headers: ['Layer', 'Headcount', 'Of which managers', 'Direct reports to layer below', 'Average span'],
            rows: [
              ['1 (CEO)', '1', '1', '7', '7.0'],
              ['2', '7', '7', '42', '6.0'],
              ['3', '42', '42', '210', '5.0'],
              ['4', '210', '150', '750', '5.0'],
              ['5', '750', '250', '1,990', '8.0'],
              ['6 (frontline)', '1,990', '0', 'n/a', 'n/a'],
              ['Total', '3,000', '450', 'n/a', '6.7'],
            ],
            note: `Illustrative figures. A manager has at least one direct report. Average span = reports to the layer below divided by managers, rounded to one decimal place: layer 5 is 1,990 / 250 = 7.96. Total span = 2,999 people below the CEO divided by 450 managers.`,
          },
          notes: `Strong answers pick out the pattern (narrow middle), then say what to check. Do not read all the numbers aloud.`,
        },
        {
          kind: 'maths',
          heading: { en: `Quick estimate`, ko: '' },
          interviewer: `Suppose the work is similar to many service operations and we set a target average span of 8. How many managers would you need, and how many roles is that fewer than today?`,
          candidate: `A quick estimate: there are 2,999 people below the CEO. At a span of 8, we need about 375 managers, against 450 today, so about 75 fewer. That is about a sixth of the managers. It is a top-down figure, so I would check it layer by layer.`,
          working: [
            `People below the CEO = 3,000 - 1 = 2,999`,
            `Managers needed at span 8 = 2,999 / 8 = 374.9, so about 375`,
            `Reduction = 450 - 375 = 75 managers`,
            `Share of managers = 75 / 450 = 16.7%, so about a sixth`,
          ],
          notes: `A quick top-down estimate first, then refine. Say the span of 8 is an assumption, not a fact.`,
        },
        {
          kind: 'maths',
          heading: { en: `Layer by layer and the saving`, ko: '' },
          interviewer: `Now do it properly, layer by layer. Then tell me the saving, assuming only part of it can be realised.`,
          candidate: `For each layer, I divide the people it manages by 8 and round up. Layer 1: 1 manager, as now. Layer 2 needs 42 / 8 = 5.25, so 6, against 7 today. Layer 3 needs 210 / 8 = 26.25, so 27, against 42. Layer 4 needs 750 / 8 = 93.75, so 94, against 150. Layer 5 needs 1,990 / 8 = 248.75, so 249, against 250. That is 377 managers, so 73 fewer than today, which is consistent with my 75. At £70,000 each, the gross figure is £5.1m a year. I would not promise that. I would assume about 60% is realisable, so about 44 roles and £3.1m a year, because some people move into specialist roles, some narrow spans are justified by regulation or complex work, and some work will need to be re-assigned. The one-off cost, at about three-quarters of a year's cost per exit, is about £2.3m, so payback is about nine months after the exits are complete. £3.1m is about 2% of an assumed payroll of £144m.`,
          working: [
            `Layer 1: 1 manager needed (as today)`,
            `Layer 2: 42 / 8 = 5.25, round up to 6 (today 7), change -1`,
            `Layer 3: 210 / 8 = 26.25, round up to 27 (today 42), change -15`,
            `Layer 4: 750 / 8 = 93.75, round up to 94 (today 150), change -56`,
            `Layer 5: 1,990 / 8 = 248.75, round up to 249 (today 250), change -1`,
            `Managers needed = 1 + 6 + 27 + 94 + 249 = 377; reduction = 450 - 377 = 73`,
            `Gross saving = 73 x £70,000 = £5.11m, so about £5.1m a year`,
            `Realisable at 60% = 73 x 0.6 = 43.8, so about 44 roles; 44 x £70,000 = £3.08m, so about £3.1m a year`,
            `One-off cost at 0.75 of annual cost = 44 x £70,000 x 0.75 = £2.31m, so about £2.3m`,
            `Payback = 2.31 / 3.08 = 0.75 years, so about 9 months after savings are fully in place`,
            `Payroll check, assuming £48,000 average cost for 3,000 people = £144m; 3.08 / 144 = 2.1%`,
            `The 60% realisation rate and the £48,000 average are assumptions, to be tested with the client.`,
          ],
          notes: `Strong candidates build the layer table, say what they assume, apply a haircut with reasons, and include one-off cost and payback. A weak answer gives only the gross £5.1m.`,
        },
        {
          kind: 'analysis',
          heading: { en: `What the numbers do not tell you`, ko: '' },
          interviewer: `What are the limits of this analysis, and what would you check before telling the board?`,
          candidate: `Five points. One, the data: job titles and formal reporting lines may not match who really manages whom, so I would test a sample with line managers. Two, the type of work: a span of 5 may be right for teams that handle complex or regulated claims, where a manager reviews decisions. Three, the managers do other work, such as handling difficult customer calls, which would need to be reassigned. Four, widening spans can reduce coaching and raise risk and attrition, so I would check quality, complaints and engagement before and after. Five, cost is not value: a manager who looks redundant on paper may hold the team together. I would also look at the other path to the same goal, such as removing a layer in one function, and I would tell the board that £3m is a planning figure with a range, not a promise.`,
          notes: `Name the limits specifically and say what you would do about each. Do not just say "it depends".`,
        },
        {
          kind: 'analysis',
          heading: { en: `Making it happen`, ko: '' },
          interviewer: `If the board agrees, what are the main risks in implementing this in the UK?`,
          candidate: `The biggest is the number of people affected: at around 44 to 73 roles, if they are at one site, collective consultation duties may apply, which means at least 30 days of consultation before the first dismissal if 20 or more are proposed. So the timetable has to allow for it, and the plan is a proposal until consultation ends. Second, selection: a fair, documented method, and retention of key managers who might leave first. Third, the people who remain: wider spans mean new skills and support, and I would check workload. Fourth, performance risk: service levels and complaints could dip, so I would phase it by function and watch the measures. I would also explore redeployment, natural attrition and a hiring freeze, which reduce the cost and the risk.`,
          notes: `Specific UK points (consultation timing, fair selection) show awareness. Say "may apply" and check the facts with HR or legal; do not give legal advice.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation`, ko: '' },
          interviewer: `Give the board your answer in 30 seconds.`,
          candidate: `There is a case for taking out management layers: the company has six layers and narrow spans of about 5 in the middle, and moving to an average span of 8 would remove about 73 manager roles, or £5.1m a year gross. Realistically we should plan for about 44 roles and £3.1m a year, with a one-off cost of about £2.3m and payback in about nine months. The main risks are regulated and complex work where narrow spans are justified, service dips and the consultation timetable. I recommend we validate the data with a sample of line managers, then design by function rather than apply one number, and check service quality as we go.`,
          notes: `Answer first, the number with its range, the risks and a next step. The whole answer is in under 30 seconds.`,
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q01',
      q: `What is an operating model, and how is it different from an organisation chart or a strategy?`,
      qKo: '',
      level: 'consultant',
      answer: `An operating model is how an organisation arranges itself to deliver its strategy day to day. It covers structure, but also processes, decision rights, technology, locations, suppliers and performance measures. Strategy says what the company wants to achieve; the operating model says how work is organised to achieve it; the organisation chart shows only reporting lines, one part of the model.

Two companies can have the same chart and run very differently. One may let managers decide on pricing up to a limit, and the other may send every decision to the top. That difference sits in decision rights and processes, not in the boxes.

In practice I would test an operating model by asking whether each part supports a strategic outcome. If the strategy is national customers, for example, then one price book and one accountable owner for each large customer are operating model choices.`,
      strongIncludes: [
        `States that the operating model is how strategy becomes daily work`,
        `Lists more than structure: process, decisions, technology, location, suppliers`,
        `Distinguishes strategy, operating model and chart`,
        `Gives a concrete example of a choice that is not on the chart`,
      ],
      summaryKo: '',
    },
    {
      id: 'q02',
      q: `How do you develop design principles, and what makes a good one?`,
      qKo: '',
      level: 'consultant',
      answer: `I derive design principles from the strategy and the current pain points, then agree them with the client before looking at structural options. I ask what must be true for the strategy to work, and what is going wrong today.

A good principle is specific, testable and involves a trade-off. "We will be customer-centric" is weak because nobody would disagree. "One accountable owner for each customer segment, even if that duplicates some support work" is strong, because it accepts a cost for a benefit and someone could reasonably oppose it.

I keep the list to five to eight, rank them, and say which wins when two conflict. Then I use them as criteria: I score each structural option against them, and use them later to settle disputes, for example when a region asks to keep its own finance team.

The common mistake is writing the principles after choosing the answer.`,
      strongIncludes: [
        `Derives principles from strategy and pain points`,
        `Gives an example of a specific principle with a trade-off`,
        `Keeps the list short and ranked`,
        `Uses them to score options and settle later disputes`,
      ],
      summaryKo: '',
    },
    {
      id: 'q03',
      q: `Walk me through the operating model canvas and when you would use it.`,
      qKo: '',
      level: 'consultant',
      answer: `The Operating Model Canvas, by Andrew Campbell, Mikel Gutierrez and Mark Lancelott, describes an operating model on one page. It starts with the value delivered to customers and other stakeholders, then covers the main processes, the organisation, the locations, the information and technology, the suppliers and partners, and the management systems such as performance measures and decision making.

I would use it in a design workshop or at the start of a project to make sure the whole model is on the table, not only structure. It is also useful as a shared picture between the client team and the consultants.

I would not walk through every box in an interview. I would name the parts, say which two or three matter for this client, and go deep there. For a narrow question, such as removing a layer, the canvas is too broad and a spans and layers analysis is the better tool.`,
      strongIncludes: [
        `Credits the authors and describes the elements in own words`,
        `Names where it helps: whole-model view and client workshops`,
        `Focuses on the parts that matter for the case`,
        `Says when it is too broad`,
      ],
      summaryKo: '',
    },
    {
      id: 'q04',
      q: `When would you use McKinsey 7S rather than the operating model canvas?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I would use 7S as a diagnostic when a design looks sound on paper but is not working. It looks at seven elements, strategy, structure, systems, shared values, style, staff and skills, and checks whether they fit together. It brings culture, leadership style and capability into view, which the structure alone does not.

I would use the canvas when I need to describe or design the whole model, because it covers processes, locations, technology and suppliers in a form that supports a design discussion.

They also differ in output. 7S gives a view of where the elements are misaligned, but it does not tell you what to build. The canvas gives a picture of the model but no judgement on fit.

In an interview I would say which fits the situation: for example, "the new structure has not changed behaviour, so I would use 7S to look at style and systems", and then move on to specific fixes.`,
      strongIncludes: [
        `Describes 7S as a fit or alignment diagnostic`,
        `Names culture, style and skills as what 7S adds`,
        `Contrasts it with the canvas as a design description`,
        `Does not treat either framework as an answer`,
      ],
      summaryKo: '',
    },
    {
      id: 'q05',
      q: `Compare functional, divisional and matrix structures. When does each work, and when does it fail?`,
      qKo: '',
      level: 'consultant',
      answer: `A functional structure groups people by specialism. It builds expertise and scale, but nobody owns the end-to-end customer or product, and decisions pile up at the top. It suits a single-business company in a stable market.

A divisional structure splits the company into business units with their own profit and loss. It gives clear accountability and speed inside each unit, but duplicates support functions and makes sharing across units hard. It suits diversified businesses.

A matrix has two reporting lines, such as function and product. It balances two priorities and shares scarce experts, but it slows decisions and creates conflict unless decision rights are written down. It only makes sense where both dimensions really matter.

My choice depends on the dominant dimension for the strategy: product, customer, geography or specialism. I would then name the main risk of that choice and how to reduce it.`,
      strongIncludes: [
        `Gives strengths and typical failures for each archetype`,
        `Links each to the kind of company it suits`,
        `Warns that a matrix needs explicit decision rights`,
        `Ends with how to choose: the dominant dimension`,
      ],
      summaryKo: '',
    },
    {
      id: 'q06',
      q: `What is a front-back operating model, and what are its risks?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `A front-back model splits the organisation into a customer-facing front, organised around customers or markets, and a shared back end that builds products and runs operations. The front owns customer relationships and revenue. The back provides scale, standard processes and platforms.

It suits a company that wants to present one face to customers while keeping the cost advantage of a shared back end, such as a bank serving different customer segments from common product and operations teams.

The main risk is a gap between the two halves. The front may promise what the back cannot deliver, and the back may optimise cost at the expense of customers. To manage it I would use shared goals, service levels between front and back, a clear route for escalating conflicts, and a charging or planning approach that does not hide the cost of customer requests.

A second risk is that the front becomes a layer of relationship managers with no real authority. I would test that the front can commit resources.`,
      strongIncludes: [
        `Explains front as customer-facing and back as shared`,
        `Gives a suitable example setting`,
        `Names the gap between front and back as the main risk`,
        `Offers specific mitigations, such as shared goals and service levels`,
      ],
      summaryKo: '',
    },
    {
      id: 'q07',
      q: `A client wants to move to a product or platform operating model. What needs to be true for it to work?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `A product or platform model organises durable, cross-functional teams around a product or platform, rather than around projects or functions. It can speed delivery and give clear ownership, but several conditions must hold.

First, the products or platforms must be clearly bounded. If teams depend on each other for everything, they will spend their time coordinating. Second, there must be strong product ownership, with people who can make trade-offs about priorities. Third, funding has to follow teams, with a standing budget, instead of project approval each time. Fourth, shared platforms need a service mindset and clear interfaces so that other teams can use them without negotiation. Fifth, the supporting functions, such as finance, risk and HR, must adapt to a different rhythm.

I would be cautious where work is not really product-shaped, such as in regulated operations with stable processes. Then the change adds cost and confusion for little gain.`,
      strongIncludes: [
        `Defines durable cross-functional teams around products or platforms`,
        `Names preconditions: bounded products, product ownership, team funding`,
        `Mentions platform interfaces and support function adaptation`,
        `Says when it is a poor fit`,
      ],
      summaryKo: '',
    },
    {
      id: 'q08',
      q: `How would you decide whether to centralise or decentralise an activity?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I decide activity by activity, not for the company as a whole. For each one I ask five questions. Is there a scale or expertise benefit from doing it once? Does it need local knowledge or speed with customers? Does consistency matter for risk, brand or regulation? How closely is it linked to the front line? And is the organisation ready to run it centrally?

Then I classify it. Payroll, treasury and data standards usually centralise because they are standard and benefit from scale. Local pricing and field service usually stay close to the customer. In between there are activities that I would split: the centre sets policy and platform, and the units decide how to apply it.

I would also test the downside. Over-centralised support can become slow and remote, which leads units to build shadow teams. Service levels, a charging model and a feedback route help prevent that.

My answer for the client would be a one-page activity map, not a slogan.`,
      strongIncludes: [
        `Decides per activity, not for the whole company`,
        `Uses clear tests: scale, local knowledge, consistency, readiness`,
        `Gives examples of what centralises and what stays local`,
        `Names the risk of over-centralising`,
      ],
      summaryKo: '',
    },
    {
      id: 'q09',
      q: `When do centres of excellence work, and when do they fail?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `A centre of excellence (CoE) holds an expert capability, such as analytics or pricing, and shares it across the business. It works when the capability is scarce, benefits from critical mass, and the business units actually want to use it. It builds skills faster and avoids each unit hiring its own thin team.

CoEs fail in three ways. They become a bottleneck because every request goes through them. They become a reporting function with no authority, producing advice nobody follows. Or they drift away from the problem, with experts who do not understand the business.

I check three things before recommending one. Is there a clear mandate, including what the CoE decides and what it only advises on? Is the funding model fair, so that units are not penalised for using it? And is there a route for expertise to move into the business over time, for example through secondments or training? If not, a smaller network of embedded experts with a light central standard may be better.`,
      strongIncludes: [
        `Defines a CoE and when it adds value`,
        `Names bottleneck, no authority and distance from the business`,
        `Checks mandate, funding and knowledge transfer`,
        `Offers an alternative to a CoE`,
      ],
      summaryKo: '',
    },
    {
      id: 'q10',
      q: `How would you calculate spans and layers from an HR extract, and what would you clean first?`,
      qKo: '',
      level: 'consultant',
      answer: `I need one row per person with a unique ID, the manager's ID, job title, grade, function, location, employment type and cost. First I clean it: remove vacancies and duplicates, decide how to treat contractors, flag people with no manager who are not the CEO, and check for loops where two people appear to manage each other.

Span: for each manager, count direct reports. A manager is anyone with at least one direct report. The average span is the number of people below the CEO divided by the number of managers.

Layers: trace each person up the chain to the CEO and count the steps. I report the maximum and the typical number, and I fix the convention, for example CEO as layer 1.

Then I cut by function, location and grade, because averages hide the pattern. The output is a table by layer and function, plus a list of outliers to investigate.

Finally I test a sample with line managers, because the formal data often differs from how people really work.`,
      strongIncludes: [
        `Lists the fields needed and the cleaning steps`,
        `Defines manager, span and layer precisely`,
        `Cuts by function, location and grade`,
        `Validates a sample against reality`,
      ],
      summaryKo: '',
    },
    {
      id: 'q11',
      q: `What is a good span of control, and what is a sensible target for a client?`,
      qKo: '',
      level: 'consultant',
      answer: `There is no universal answer. The right span depends on the type of work, how similar the tasks are, how skilled the team is, how much the manager also does themselves, and the risk of errors.

As a rough guide, supervisors of standard, repeated work, as in many service and operations teams, can often manage about 8 to 15 people. Teams doing complex, regulated or knowledge work often sit at about 5 to 8. Many organisations aim for an overall average of 6 to 10 and a limited number of layers. These are ranges to challenge, not rules.

For a client I would first compare spans within the company, by function, to find outliers, and then use an external range as a sense check only. I would set the target by type of work, not as one number for everyone. And I would say what I would monitor after the change: service quality, complaints, attrition and manager workload, because a wider span that damages quality is not a saving.`,
      strongIncludes: [
        `Says there is no universal number and why`,
        `Gives ranges with the type of work attached`,
        `Compares within the company before using external ranges`,
        `Names measures to monitor after widening spans`,
      ],
      summaryKo: '',
    },
    {
      id: 'q12',
      q: `Your analysis shows average spans of 5 in the middle layers. Does that prove there are too many managers?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `No. It shows where to look, not what to conclude. A span of 5 might be right if the managers also do technical work, supervise regulated activity, coach new staff or run complex cases. It might also reflect history: layers added after acquisitions that nobody removed.

I would ask four questions. What does each of these managers actually do, and how much of their time is management? What is the nature of the work: is it routine or complex? What do outcomes look like, such as quality, complaints and speed of decisions, in teams with narrow versus wide spans? And are the formal reporting lines accurate, or are people managed informally by someone else?

The numbers also do not show the effect on the people who stay: wider spans mean less coaching, which can affect performance and retention.

So I would use the data to find outliers and then test them on the ground. The recommendation is a range with reasons, not a single number to hit.`,
      strongIncludes: [
        `Answers no and explains that it is a lead, not proof`,
        `Gives reasons narrow spans can be justified`,
        `Suggests specific checks on work, outcomes and data accuracy`,
        `Mentions the effect on remaining staff`,
      ],
      summaryKo: '',
    },
    {
      id: 'q13',
      q: `What does RACI do well, and where does it break down?`,
      qKo: '',
      level: 'consultant',
      answer: `RACI assigns each task or decision to roles as Responsible, Accountable, Consulted or Informed, with one Accountable role per item. It is good for clarifying a process in a workshop, exposing overlaps and gaps, and giving everyone a common language. It is simple and widely understood.

It breaks down in four ways. It shows involvement, not authority, so it does not say who wins when people disagree. It tends to grow, with too many Consulted roles, which slows decisions. It is static, and so a poor fit for fast or judgement-heavy decisions. And it often ends up as a long document nobody reads.

For important, contested decisions I would name a single decider and a decision rule, for example "the regional director decides up to £250,000, and above that the investment committee". Frameworks like RAPID, from Bain and Company, make the decider explicit.

So I use RACI for process clarity and decision rights with limits for the decisions that matter most.`,
      strongIncludes: [
        `Defines the four letters and one Accountable per item`,
        `Names strengths: clarity, common language`,
        `Names limits: no authority, bloat, static`,
        `Offers an alternative for contested decisions`,
      ],
      summaryKo: '',
    },
    {
      id: 'q14',
      q: `A client is deciding between in-house, outsourcing, offshore and nearshore for its customer service. What criteria would you use?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I would start with how strategic the activity is. If customer service is a source of competitive edge or involves sensitive customers, I would keep control. Then I would assess how standard and well documented the process is, the scale, the need for local knowledge or language, the regulatory and data constraints, and the supplier market.

The options differ. In-house local gives control at the highest unit cost. Outsourcing brings a supplier's scale and flexibility, but loses control and creates dependency. Offshoring offers large labour cost differences, but time zones, attrition and management overhead reduce the saving. Nearshoring has a smaller cost gain, but fewer time and language issues.

I would compare options on total cost, including transfer, retained management, supplier management and exit, and on quality and risk, not only on the hourly rate. In the UK I would check employment transfer rules (TUPE) for outsourcing and rules on moving personal data abroad. A hybrid, such as keeping complex cases in-house and moving simple ones, is often the answer.`,
      strongIncludes: [
        `Starts with strategic importance and process standardisation`,
        `Describes trade-offs of each of the four options`,
        `Uses total cost, not rate, and includes exit and retained costs`,
        `Mentions UK employment transfer and data rules`,
      ],
      summaryKo: '',
    },
    {
      id: 'q15',
      q: `When does a shared services or global business services unit make sense, and what typically goes wrong?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `A shared services or GBS unit pulls support work, such as finance operations, HR administration and IT service desks, into one internal organisation with service levels. It makes sense when there is enough scale, the processes can be standardised, and the business units do similar work today in different ways. The benefits are lower cost, consistent quality, better data and a place to build process skills.

Typical problems are these. Standardisation is skipped, so the unit just collects the variety and becomes expensive. Business units feel they have lost control and build shadow teams. The unit is set up as a cost centre with no customer focus, with poor service levels. The move is treated as a lift and shift, so no process improvement happens. And the business case ignores transition cost.

I would mitigate by fixing process design and data first, agreeing service levels and a governance forum with the business, and starting with a few high-volume, standard processes before adding more.`,
      strongIncludes: [
        `Defines the model and the conditions: scale and standard processes`,
        `Names benefits beyond cost`,
        `Lists typical failures, such as lift and shift and shadow teams`,
        `Offers a phased approach with service levels`,
      ],
      summaryKo: '',
    },
    {
      id: 'q16',
      q: `A client plans to announce a major restructure on Monday and go live on 1 April. How would you assess the transition risk?`,
      qKo: '',
      level: 'manager',
      answer: `I would test the plan on four fronts before agreeing to the dates.

Legal and people: a restructure that proposes 20 or more redundancies at one establishment within 90 days needs collective consultation starting at least 30 days before the first dismissal (45 days for 100 or more). So a Monday announcement is a proposal, and a fixed go-live may not be possible until consultation closes. I would involve HR and legal now, not later.

Business continuity: what must work on day 1? Customers served, people paid, decisions possible, controls in place. I would agree a minimum day-1 design and phase the rest.

Capacity: key staff leave early in uncertain times. I would identify critical people, plan retention, and appoint leaders first so teams know who they report to.

Governance: one accountable owner, a risk log, leading indicators such as attrition and service levels, and a clear point to pause.

My recommendation might be a pilot in one unit and a go-live in waves, with the date as a target and not a promise. I would say so plainly to the client.`,
      strongIncludes: [
        `Raises UK collective consultation timing and the proposal nature`,
        `Defines a minimum day-1 design`,
        `Plans retention and early leader appointments`,
        `Proposes waves, indicators and a pause point`,
        `Challenges the date constructively`,
      ],
      summaryKo: '',
    },
    {
      id: 'q17',
      q: `The CEO says: "We need to cut management cost by 20% by removing layers." How do you respond?`,
      qKo: '',
      level: 'manager',
      answer: `I would respond constructively and test the aim before accepting the method. A 20% reduction in management cost is a target; removing layers is one way to reach it, and it may not be the best.

First, I would ask what problem we are solving: cost, speed of decisions, accountability, or all three. Then I would look at the data: spans, layers and cost by function, to see where there really are too many. If the average span is already high, 20% may not be available without damaging quality.

Second, I would build the case bottom-up and top-down, with a realistic haircut. A theoretical saving from a target span is a ceiling. In practice some managers move into specialist roles, some narrow spans are justified by regulation, and one-off costs and consultation take time. So I would give a range and a payback.

Third, I would point to alternatives: reducing duplication, simplifying processes so fewer managers are needed, a hiring freeze and natural attrition.

I would tell the CEO what I think is achievable, and the conditions, rather than just confirm the number.`,
      strongIncludes: [
        `Separates the target from the method and asks what problem it solves`,
        `Tests the target against data and treats theory as a ceiling`,
        `Applies haircut, one-off cost and payback`,
        `Offers alternatives to cutting layers`,
        `Is willing to push back with evidence`,
      ],
      summaryKo: '',
    },
    {
      id: 'q18',
      q: `A UK group has three businesses that sell to many of the same customers. It is debating a divisional structure by business against a structure by customer segment. How would you help it decide?`,
      qKo: '',
      level: 'manager',
      answer: `I would not start with the structure. I would start with the strategy and the evidence on where value comes from. If customers buy from all three businesses and want one relationship, then a customer-led structure may add value through cross-selling and a single face. If the businesses differ greatly in products, technology and economics, then a business-led structure keeps focus and accountability.

I would agree design principles first, such as "one accountable owner for each large customer" and "keep product economics visible". Then I would test both options against them, and estimate the numbers: revenue upside from cross-sell, the cost of duplication, and the cost of change.

I would also consider a hybrid: business divisions with a customer layer for the top accounts, a front-back model, or a matrix limited to the largest customers. For each I would say what decision rights need to be written down, such as who sets price for a bundled deal.

Finally, I would look at how ready the organisation is and the transition risk. A better design that the leaders will not run is worse than a good design they will.`,
      strongIncludes: [
        `Starts from strategy and value, not boxes`,
        `Sets design principles then tests both options`,
        `Quantifies upside, duplication and change cost`,
        `Considers hybrids and specific decision rights`,
        `Raises leadership readiness and transition risk`,
      ],
      summaryKo: '',
    },
  ],
  mistakes: [
    { en: `Redrawing the organisation chart before agreeing what the strategy needs and what is going wrong.`, ko: '' },
    { en: `Writing design principles that nobody could disagree with, or writing them after choosing the answer.`, ko: '' },
    { en: `Reciting a framework box by box instead of using it to focus on the two or three parts that matter.`, ko: '' },
    { en: `Applying one span target to every function without looking at the type of work and the regulation.`, ko: '' },
    { en: `Giving the gross saving from delayering as the answer, with no haircut, one-off cost or payback.`, ko: '' },
    { en: `Treating centralise versus decentralise as one decision for the whole company, rather than activity by activity.`, ko: '' },
    { en: `Ignoring decision rights, so the new structure keeps the same slow decisions in new boxes.`, ko: '' },
    { en: `Forgetting transition: UK consultation timing, day-1 readiness, retention of key people and run-the-business risk.`, ko: '' },
    { en: `Using offshore cost per hour as the whole business case, and leaving out transfer, retained organisation and exit costs.`, ko: '' },
  ],
  koreanTips: [
    {
      title: { en: `Lead with the recommendation, then the reasons`, ko: '' },
      body: {
        en: `Many candidates build the logic carefully and give the conclusion last, as is common in formal Korean presentations. Interviewers want the answer first. Say what you would do, then give two or three reasons, then the risk.`,
        ko: '',
      },
      example: {
        weak: `There are several factors, such as scale, local knowledge and consistency, so after considering them, I think finance should probably be centralised.`,
        strong: `I would centralise finance processing. The reasons are scale, standard processes and the collection gap. The main risk is disruption to cash, which I would manage with a pilot.`,
      },
    },
    {
      title: { en: `Disagree with the client's number politely but clearly`, ko: '' },
      body: {
        en: `When a CEO or interviewer proposes a target such as a 20% cut, avoid silence or an indirect answer. State what you agree with, then the evidence, then your view. This is expected, and it is not rude.`,
        ko: '',
      },
      example: {
        weak: `That might be difficult, but we can try to look at it if you wish.`,
        strong: `I agree the aim is right. The data suggests 12 to 15% is realistic in the first year, because some narrow spans are required by regulation. I would test the remaining gap in the next phase.`,
      },
    },
    {
      title: { en: `Say your assumptions aloud in maths stages`, ko: '' },
      body: {
        en: `In spans and savings calculations, name each assumption, such as the target span of 8 or the 60% realisation rate, and say it is an assumption. Do not do the calculation silently and then give only the result.`,
        ko: '',
      },
      example: {
        weak: `The saving is £3.1m.`,
        strong: `Assuming a target span of 8 and that 60% of the roles are realisable, the saving is about £3.1m a year. I would test both assumptions with the client.`,
      },
    },
    {
      title: { en: `Avoid hierarchy words when describing decision rights`, ko: '' },
      body: {
        en: `Korean business language often describes authority by rank. In English operating model answers, describe decision rights by role and limit: who proposes, who decides, and up to what amount. This sounds more precise and less political.`,
        ko: '',
      },
    },
    {
      title: { en: `Do not answer a question about people only with cost`, ko: '' },
      body: {
        en: `Delayering and offshoring involve real people. A strong answer mentions consultation, fair selection and retention as part of the plan, in neutral and professional language. Ignoring them sounds naive; dwelling on them sounds unsure.`,
        ko: '',
      },
    },
  ],
  glossary: [
    { en: `Operating model`, ko: `운영모델`, definition: { en: `How an organisation arranges its structure, processes, people, technology, locations and suppliers to deliver its strategy.`, ko: '' } },
    { en: `Target operating model (TOM)`, ko: `목표 운영모델(TOM)`, definition: { en: `The future-state operating model a client aims to reach, described in enough detail to plan the change.`, ko: '' } },
    { en: `Design principles`, ko: `설계 원칙`, definition: { en: `A short, ranked list of statements about what the operating model must do, used as criteria to compare options.`, ko: '' } },
    { en: `Operating model canvas`, ko: `운영모델 캔버스`, definition: { en: `A one-page description of an operating model, developed by Campbell, Gutierrez and Lancelott.`, ko: '' } },
    { en: `McKinsey 7S`, ko: `맥킨지 7S 모델`, definition: { en: `A framework that checks the fit between strategy, structure, systems, shared values, style, staff and skills.`, ko: '' } },
    { en: `Functional structure`, ko: `기능별 조직`, definition: { en: `An organisation grouped by specialism, such as sales, operations and finance.`, ko: '' } },
    { en: `Divisional structure`, ko: `사업부제 조직`, definition: { en: `An organisation split into business units, by product, market or region, each with its own profit and loss.`, ko: '' } },
    { en: `Matrix structure`, ko: `매트릭스 조직`, definition: { en: `A structure in which people report along two lines at once, such as function and product.`, ko: '' } },
    { en: `Front-back model`, ko: `프런트-백 모델`, definition: { en: `A structure with a customer-facing front organised around customers and a shared back end for products and operations.`, ko: '' } },
    { en: `Centre of excellence (CoE)`, ko: `전문성 센터(CoE)`, definition: { en: `A small expert team that holds a capability and shares it across the business.`, ko: '' } },
    { en: `Span of control`, ko: `관리 범위(스팬)`, definition: { en: `The number of direct reports a manager has.`, ko: '' } },
    { en: `Layers`, ko: `조직 계층(레이어)`, definition: { en: `The number of reporting levels between the top of the organisation and the frontline.`, ko: '' } },
    { en: `Delayering`, ko: `계층 축소(딜레이어링)`, definition: { en: `Removing management layers, usually by widening spans of control.`, ko: '' } },
    { en: `Decision rights`, ko: `의사결정 권한`, definition: { en: `The agreed answer to who proposes, who is consulted, who decides and who acts on each key decision.`, ko: '' } },
    { en: `RACI`, ko: `RACI(책임·승인·자문·통보)`, definition: { en: `A matrix that marks roles as Responsible, Accountable, Consulted or Informed for each task or decision.`, ko: '' } },
    { en: `RAPID`, ko: `RAPID 의사결정 모델`, definition: { en: `A decision framework from Bain and Company that names who recommends, agrees, gives input, decides and performs.`, ko: '' } },
    { en: `Shared services`, ko: `공유서비스센터(SSC)`, definition: { en: `An internal unit that provides support work, such as finance or HR administration, to several parts of the group under service levels.`, ko: '' } },
    { en: `Global business services (GBS)`, ko: `글로벌 비즈니스 서비스(GBS)`, definition: { en: `A broader shared services organisation that covers several functions, often across countries.`, ko: '' } },
    { en: `Offshoring`, ko: `오프쇼어링`, definition: { en: `Moving work to a lower-cost country, either in a company-owned centre or through a supplier.`, ko: '' } },
    { en: `Nearshoring`, ko: `니어쇼어링`, definition: { en: `Moving work to a nearby country with a small time difference, often for language or customer proximity.`, ko: '' } },
    { en: `TUPE`, ko: `TUPE(영국 사업이전 시 고용 보호 규정)`, definition: { en: `UK rules that protect employees' terms when a business, or a service, transfers to a new employer.`, ko: '' } },
    { en: `Collective consultation`, ko: `집단 협의 절차`, definition: { en: `The UK duty to consult employee representatives when proposing a set number of redundancies at one establishment.`, ko: '' } },
    { en: `Service level agreement (SLA)`, ko: `서비스 수준 협약(SLA)`, definition: { en: `An agreed standard for the service one unit or supplier provides to another, such as response time.`, ko: '' } },
  ],
  marketNotes: [
    {
      market: 'uk',
      note: {
        en: `In the UK, redundancy, outsourcing and offshoring raise employment law steps early: collective consultation for 20 or more proposed redundancies at one establishment, and TUPE for transfers of work. Mention them as timetable factors and say you would check with HR or legal.`,
        ko: '',
      },
    },
  ],
  sources: [
    {
      title: `Collective redundancy (Employment Rights Bill factsheet)`,
      publisher: `GOV.UK`,
      url: `https://www.gov.uk/government/publications/employment-rights-bill-factsheets/collective-redundancy`,
      checked: '2026-12',
      supports: `Collective consultation applies to 20 or more proposed redundancies at one establishment within 90 days; consultation starts at least 30 days before the first dismissal for 20–99, and 45 days for 100 or more; further changes are being introduced under the Employment Rights Act.`,
    },
  ],
};
