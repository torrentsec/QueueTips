import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'agile',
  kind: 'specialism',
  title: { en: `Agile and agile at scale`, ko: '' },
  summary: {
    en: `Team agility, portfolio funding, scaling frameworks, flow metrics and agile in regulated banks, with a stalled-transformation case and a Little's Law exhibit.`,
    ko: '',
  },
  seo: {
    title: { en: `Agile consulting interview prep: SAFe, flow, banks`, ko: '' },
    description: {
      en: `Prepare for agile transformation interviews: Scrum, Kanban, SAFe, flow metrics, Little's Law and agile in UK banks, with two worked cases.`,
      ko: '',
    },
  },
  updated: '2026-12',
  overview: {
    en: `Agile questions in consulting interviews are rarely about vocabulary. They test whether you can tell real agility from its costume, and whether you can improve how a large, regulated organisation delivers change without hand-waving. Most clients have already bought the ceremonies. Their problem is that delivery is not faster, cheaper or safer.

This module covers four layers. First, team agility: Scrum, Kanban and when each fits. Second, portfolio agility: how money, priorities and dependencies work across many teams. Third, the scaling frameworks (SAFe, LeSS, Disciplined Agile and the so-called Spotify model), with an honest critique of each. Fourth, measurement: flow metrics, Little's Law and outcome measures. A dedicated section covers agile in UK financial services, where controls, change management and model risk shape what is possible.

The two worked cases are original and illustrative. One is a candidate-led diagnosis of a UK bank's stalled transformation. The other is an interviewer-led exhibit on flow metrics, with every calculation shown.`,
    ko: '',
  },
  interviewersTest: [
    { en: `Whether you separate agile values and outcomes from rituals, and can spot an organisation that has the second without the first.`, ko: '' },
    { en: `Whether you can reason about flow with numbers: cycle time, throughput, work in progress and Little's Law, without a calculator panic.`, ko: '' },
    { en: `Whether you give a balanced view of scaling frameworks, including when not to use them, instead of selling one.`, ko: '' },
    { en: `Whether you understand how funding, governance and controls constrain team-level agility in a bank, and how to change them safely.`, ko: '' },
    { en: `Whether you measure outcomes (speed, quality, value, risk) rather than activity (velocity, story points, ceremonies held).`, ko: '' },
    { en: `Whether you can diagnose a stalled transformation from patchy data and propose a sequenced, realistic fix.`, ko: '' },
    { en: `Whether you can disagree politely with a senior sponsor who believes a framework will solve everything.`, ko: '' },
  ],
  knowledge: [
    {
      id: 'values-vs-rituals',
      heading: { en: `Agile values versus agile rituals`, ko: '' },
      body: `Agile is a set of beliefs about how to deal with uncertainty, and the rituals are only one way of acting on them. The Agile Manifesto (written in 2001 by a group of software practitioners) prefers working software over comprehensive documentation, responding to change over following a plan, customer collaboration over contract negotiation, and individuals and interactions over processes and tools. It says the items on the right still have value. It says the items on the left have more.

In practice, a stand-up, a sprint and a retrospective are tools. They are useful when they shorten the loop between making something and learning whether it was right. They are useless, or harmful, when they become the goal. An organisation that holds daily stand-ups but still waits twelve weeks for a release slot has the rituals and none of the agility.

A practical test is to ask four questions. How long from an idea to a customer using it? How often does the team change course because of what it learned? Who decides what to build next, and how far are they from the customer? What happens when a team discovers that the plan was wrong? Rituals can be installed in a month. Honest answers to these questions take years to change, because they touch funding, hiring, risk appetite and management habits.

Interviewers like candidates who say this plainly. A strong answer is that agility is the ability to change direction cheaply, that rituals support it only when they shorten feedback, and that you would judge a client by its delivery outcomes, not by its calendar.

Be careful not to sound dismissive. Many Korean candidates have worked in organisations with strong planning cultures, and a UK interviewer will not assume agile is better in every setting. Say where it helps (uncertain requirements, fast feedback available) and where it adds little (stable, well-understood work with high cost of error).`,
      summaryKo: '',
    },
    {
      id: 'team-agility',
      heading: { en: `Team-level agility: Scrum, Kanban and when each fits`, ko: '' },
      body: `Scrum is a framework for a small team (the Scrum Guide describes one Product Owner, one Scrum Master and Developers) that works in fixed-length Sprints of up to one month. The Product Owner is accountable for ordering the work. The Developers turn it into a usable Increment that meets a Definition of Done. The Scrum Master helps the team and the wider organisation work well with the framework. There are five events: the Sprint itself, Sprint Planning, the Daily Scrum, the Sprint Review and the Sprint Retrospective. Ken Schwaber and Jeff Sutherland maintain the Scrum Guide, and the 2020 edition is the current reference.

Kanban, in the software tradition associated with David Anderson, starts from the existing process. It makes work visible on a board, limits work in progress (WIP), manages flow and improves step by step. There are no mandatory roles, no fixed iterations and no commitment to a sprint scope. Work is pulled when capacity is free.

Choosing between them is a judgement about the work, not a preference. Scrum fits when a team is building a product with a backlog that can be shaped, the priorities are stable for a few weeks, and the team benefits from a regular rhythm of planning and review. Kanban fits when work arrives unpredictably and in mixed sizes: a platform team handling incidents and small requests, a regulatory change queue, a service desk. Many mature teams blend them, and that is fine ("Scrumban" is the common label).

Two limits to remember. Scrum with a team of 15, or with a Product Owner who is a project manager relaying decisions, produces ceremony without ownership. Kanban without enforced WIP limits is only a to-do list on a wall.

A good interview answer names the nature of the demand (predictable or arriving randomly), the size of the work items, the stability of priorities and the maturity of the team, and then picks. It does not recite roles.`,
      summaryKo: '',
    },
    {
      id: 'portfolio-agility',
      heading: { en: `Portfolio agility: funding, planning and governance`, ko: '' },
      body: `Team agility stalls when the money and the governance around it stay traditional. A bank that funds annual projects, gives each a business case with a fixed scope, and disbands the team at go-live has made a rule that rewards upfront certainty and punishes learning.

Portfolio agility changes three things. The first is funding. Instead of funding projects, the organisation funds persistent teams or value streams (groups of teams that deliver one customer journey or product end to end) and adjusts the size of each against evidence. A team costing £4.5m a year does not need a new approval to change what it builds. It needs a governance conversation about whether it is still the best use of £4.5m.

The second is planning cadence. Many organisations use a quarterly rhythm: leaders review outcomes, rebalance funding between value streams and agree objectives for the next quarter. Objectives and key results (OKRs) are one way to express this. An objective states a direction. Key results are measurable outcomes. They work when leaders accept that a key result may be missed for good reasons, and they fail when they become a disguised target for every individual.

The third is portfolio governance. Lean portfolio management is the name given in the scaled agile community to approving and reviewing work as a small number of strategic themes, with guardrails for spending, rather than as hundreds of project stage gates. The key idea is to make the decision small and reversible: fund an experiment, review the evidence and continue, change or stop.

The honest limits are these. Persistent funding needs a way to stop work, otherwise teams become permanent. Finance functions need to understand capital versus operating costs (capitalisation rules still apply to software development). Fixed-price supplier contracts do not mix well with changing scope. A good consultant raises these early, not after the operating model has been announced.`,
      summaryKo: '',
    },
    {
      id: 'scaling-frameworks',
      heading: { en: `Scaling frameworks and an honest critique`, ko: '' },
      body: `Scaling frameworks answer the same question: how should many teams coordinate without returning to heavy central control? They answer it differently.

SAFe (Scaled Agile Framework, from Dean Leffingwell and Scaled Agile, Inc.) is the most widely sold. It is prescriptive: it defines roles, a planning event that brings many teams together every few months, a structure of teams around value streams, and layers for portfolio and enterprise. Its strengths are that it gives large organisations a map and a shared vocabulary, and that it addresses funding and governance. Its critics argue that it can be adopted as a set of new job titles and a new planning calendar while the underlying hierarchy and handoffs stay the same, which is the risk usually described as agile in name only. It is also criticised for adding process in a movement that began by questioning process. Its defenders reply that a large, regulated organisation needs structure, and that the framework is meant to be tailored.

LeSS (Large-Scale Scrum, from Craig Larman and Bas Vodde) scales by keeping Scrum and removing layers. A product has one Product Owner and one backlog, and many teams work from it. It demands real organisational redesign, so it is hard to adopt in a hierarchy that is not prepared to shrink.

Disciplined Agile (originally from Scott Ambler and Mark Lines, now part of PMI) is a toolkit of options rather than a single prescribed way of working. It lets teams choose practices in context. The cost is that the choosing needs maturity, and it can feel unfocused.

The Spotify model describes the squads, tribes, chapters and guilds that a 2012 white paper by Henrik Kniberg and Anders Ivarsson set out as a snapshot of how one company worked at the time. Jeremiah Lee, who worked at Spotify, has written that the model was aspirational and never fully implemented as described, and the authors have said it was not intended as a template. Treat it as a source of ideas on autonomy and alignment, not a blueprint.

None of these is a substitute for diagnosing the actual constraint.`,
      summaryKo: '',
    },
    {
      id: 'flow-metrics',
      heading: { en: `Flow metrics and Little's Law`, ko: '' },
      body: `Flow metrics describe how work moves through a system. They are more honest than velocity because they measure the time and volume customers feel.

The basic terms are these. Work in progress (WIP) is the number of items started but not finished. Throughput is the number of items finished per unit of time. Lead time is the elapsed time from a request arriving to it being delivered. Cycle time is the elapsed time from work starting to finishing. (Definitions of the start point vary, so always say which one you mean.) Touch time is the time someone is actively working on the item, and flow efficiency is touch time divided by lead time.

Little's Law, from the queueing theory of John Little, links three of them. For a stable system, average WIP equals average throughput multiplied by average lead time. Rearranged, average lead time = average WIP divided by average throughput. If a team has 30 items in progress and finishes 10 a week, an item spends about 3 weeks in the system on average.

The law has an uncomfortable consequence. To shorten lead time, you can raise throughput (hard, slow and expensive) or reduce WIP (often immediate and free). That is the logic behind WIP limits. The law also needs assumptions: the system is roughly stable over the period, items are counted consistently, and cutting WIP does not by itself cut throughput.

Flow efficiency is usually shocking. Many knowledge-work processes spend 85–90% of elapsed time waiting for a person, a decision, an environment or a slot. The remedy is to attack the waiting, not to ask people to type faster.

Use averages carefully. Lead times are skewed, so a percentile (for example, 85 per cent of items finish within X days) is a better basis for a promise, and a range of historic throughput is a better basis for a forecast than one number.

Finally, flow metrics measure the delivery system, not people. If they are used to rank teams, they will be gamed (for example, by splitting items into tiny pieces).`,
      summaryKo: '',
    },
    {
      id: 'measuring-outcomes',
      heading: { en: `Measuring agile outcomes, not activity`, ko: '' },
      body: `Activity measures show that agile is happening. Outcome measures show whether it is working. Boards care about the second.

Activity measures include the number of teams trained, ceremonies held, story points completed, velocity and percentage of staff certified. They are cheap to collect, easy to inflate and tell you almost nothing about customers. Velocity in particular is a planning aid for a single team. Comparing velocity between teams is meaningless because points are a local unit, and targeting it invites inflation.

Outcome measures sit in four groups. Speed: lead time from idea to live, and deployment frequency. Quality and stability: change failure rate, time to restore service, and defects found after release. (The first four of those are the well-known DORA metrics, from the DevOps Research and Assessment programme. Do not confuse them with the EU Digital Operational Resilience Act, which shares the acronym.) Value: whether the thing shipped moved a customer or commercial measure, such as digital sales conversion, cost to serve or complaint rates. People and sustainability: engagement, attrition, and unplanned work.

Good practice is to pick a small set, say five or six, agree baselines before the transformation starts and show them to the executive team quarterly. Pair measures that pull against each other (speed with stability) so that nobody improves one by damaging the other.

Also separate leading and lagging indicators. Lead time and WIP move within weeks. Revenue and cost take quarters. A transformation sponsor who waits for the lagging measures will lose patience, so agree in advance which early signs will count as progress.

Finally, take care with cost claims. Agile transformations are often sold on a headline saving, but most of the benefit is faster delivery and better prioritisation, which is harder to attribute. In an interview, say you would size benefits from specific mechanisms (for example, fewer idle handoffs or cancelled low-value work) and treat any benchmark percentage as a hypothesis, not a fact.`,
      summaryKo: '',
    },
    {
      id: 'regulated-fs',
      heading: { en: `Agile in regulated financial services`, ko: '' },
      body: `Agile and regulation are compatible. Regulators care about outcomes: that changes are controlled, that duties are separated, that evidence exists and that risks are understood. They do not require a waterfall. The task is to produce the same assurance by different, faster means.

Change management is the usual battleground. In many banks, the IT Infrastructure Library (ITIL) process classifies changes as standard (pre-approved, low risk, repeatable), normal (assessed and approved, often by a change advisory board) or emergency. Teams that release often should move as much work as possible into the standard category by automating tests and evidence, so the approval happens once for the pattern rather than every time for the instance.

Segregation of duties requires that the person who writes a change is not the only person who approves it into production. In a pipeline this can be met by mandatory peer review, automated checks that cannot be bypassed and an approver who is not the author. The pipeline records who did what. Those records can serve as the audit trail, which is often better than manual forms.

Model risk is different. In the UK, the PRA's supervisory statement SS1/23 sets principles for model risk management for banks, and it took effect on 17 May 2024. Models, including machine learning models, need identification, risk tiering, governance, independent validation and monitoring. Iterating on a model weekly is allowed only if the validation and approval process can keep pace, so teams usually agree a tiered approach with the model risk function.

Operational resilience matters too. The FCA and PRA rules required firms to be able to remain within their impact tolerances for important business services by 31 March 2025. Frequent small changes can reduce risk, but only if release processes are themselves resilient and tested.

The consulting approach is to bring risk, compliance and audit into the design early, to describe the controls as an automated, evidenced pipeline, and to pilot with a lower-risk journey before touching payments or credit decisions. Do not promise that regulators will approve a given process. Say you would agree it with the firm's own second and third lines.`,
      summaryKo: '',
    },
    {
      id: 'anti-patterns',
      heading: { en: `Common transformation anti-patterns`, ko: '' },
      body: `Most stalled transformations fail in familiar ways. Spotting them quickly is a good interview skill.

Agile in name only. Titles and calendars change, but decisions still go up and down a hierarchy, and the same stage gates apply. Test: does the Product Owner really own priorities and a budget?

Local optimisation. The build teams get faster, but testing environments, change approval and risk sign-off do not. The end-to-end lead time barely moves, because the constraint is elsewhere. This is the most common pattern in banks, and the first case in this module shows it.

Project funding with agile delivery. Teams are formed, delivered and disbanded around business cases, so there is no stable team to learn from.

Framework worship. The organisation adopts a framework wholesale because a consultant or a competitor did, and tailoring is treated as heresy. The result is a long list of roles with no clear owner of customer outcomes.

Metrics as targets. Velocity, story points or the number of releases become targets. People respond by gaming them.

Dependencies ignored. Teams are organised by technology layer (front end, back end, data), so every change needs five teams. Reorganising around customer journeys or products is hard, and it is usually the real work.

The coach army. A large number of coaches teach practices, while leaders themselves do not change behaviour: they still ask for fixed scope, dates and detailed status reports.

Big bang rollout. All teams switch at once, with no learning from early adopters and no stopping rule.

A fix usually begins with making the end-to-end flow visible, choosing one value stream, removing its biggest delay, and then using that result to change funding and governance.`,
      summaryKo: '',
    },
  ],
  frameworks: [
    {
      id: 'scrum',
      name: { en: `Scrum`, ko: '' },
      whatItIs: `A lightweight framework from Ken Schwaber and Jeff Sutherland for small teams working in Sprints of one month or less. It defines three accountabilities (Product Owner, Scrum Master, Developers), five events and three artefacts (Product Backlog, Sprint Backlog, Increment), each with a commitment.`,
      howToUse: `Use it to explain why a team delivers a usable increment at a regular rhythm. Example: "For the mobile app team I'd use Scrum with two-week Sprints, because the backlog can be ordered, priorities are stable for two weeks, and a regular review keeps product owners in contact with customers."`,
      whenNotToUse: `Avoid it for teams whose work arrives randomly, such as incident-heavy platform or operations teams, and where nobody can act as a real Product Owner. Use Kanban with WIP limits instead. Do not describe Scrum as a project plan.`,
      summaryKo: '',
    },
    {
      id: 'kanban',
      name: { en: `Kanban`, ko: '' },
      whatItIs: `A method, associated with David Anderson in software, for improving an existing process. It visualises work on a board, limits work in progress, manages flow and improves incrementally. There are no required roles or time boxes.`,
      howToUse: `Use it for mixed, unpredictable demand. Example: "For the regulatory change queue I'd map the stages, set WIP limits per stage, track lead time by type of request, and review the 85th percentile each month to promise realistic dates."`,
      whenNotToUse: `Not helpful when the team needs a product-building rhythm and a shared goal, or when WIP limits will not be enforced. A board without limits is a list. Consider Scrum if the team lacks any cadence for review and prioritisation.`,
      summaryKo: '',
    },
    {
      id: 'safe',
      name: { en: `SAFe (Scaled Agile Framework)`, ko: '' },
      whatItIs: `A prescriptive framework, created by Dean Leffingwell and colleagues at Scaled Agile, Inc., for coordinating many teams. It organises teams into value streams, plans together at regular multi-team planning events and adds portfolio-level funding and governance.`,
      howToUse: `Use it when a large organisation needs a shared vocabulary and a defined way to plan and fund many teams. Example: "I'd borrow shared quarterly planning and value-stream funding from SAFe, but trim the roles and ceremonies to what removes a delay."`,
      whenNotToUse: `Do not use it as an off-the-shelf rollout for fewer than about 50 to 125 people, or where leaders want new titles without changing decisions or funding. Prefer a smaller approach, such as quarterly planning for a few teams, or LeSS where the organisation is willing to remove layers.`,
      summaryKo: '',
    },
    {
      id: 'less',
      name: { en: `LeSS (Large-Scale Scrum)`, ko: '' },
      whatItIs: `A scaling approach from Craig Larman and Bas Vodde that applies Scrum to many teams working on one product, with one Product Owner and one Product Backlog. It reduces roles and management layers instead of adding them.`,
      howToUse: `Use it to argue for simplicity. Example: "If six teams build one mobile product, I'd consider one backlog, one Product Owner and shared planning, rather than a layer of coordinators."`,
      whenNotToUse: `Avoid it when the organisation will not change reporting lines or when the work spans unrelated products. Consider a lighter coordination model, such as a quarterly planning cadence and a small number of cross-team forums.`,
      summaryKo: '',
    },
    {
      id: 'lean-portfolio',
      name: { en: `Lean portfolio management and OKRs`, ko: '' },
      whatItIs: `A way of funding value streams or persistent teams rather than projects, reviewing results each quarter and adjusting funding with guardrails. OKRs (popularised in technology firms) pair a qualitative objective with measurable key results.`,
      howToUse: `Use it when the client's blocker is annual project funding. Example: "I'd move the mortgage journey from five projects at £8m to one value stream at £6m a year, with a quarterly review of lead time, conversion and cost to serve."`,
      whenNotToUse: `Do not use it when the work is a fixed regulatory deadline with known scope, or when finance cannot support persistent funding. Keep project governance for those items. Avoid cascading OKRs to every individual.`,
      summaryKo: '',
    },
    {
      id: 'flow-framework',
      name: { en: `Flow metrics and Little's Law`, ko: '' },
      whatItIs: `A set of measures of how work moves (WIP, throughput, lead time, cycle time, flow efficiency) linked by Little's Law, from queueing theory: average WIP = average throughput x average lead time.`,
      howToUse: `Use it to diagnose before prescribing. Example: "Sixty items in progress and ten finished a week means six weeks on average. Halving WIP should halve lead time if throughput holds."`,
      whenNotToUse: `Do not apply it to unstable systems, tiny samples or one-off work with no repeating items. Do not use it to compare or rank people. Use qualitative review of the value stream map instead.`,
      summaryKo: '',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: `Harbourline Bank: an agile transformation that stalled`, ko: '' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The brief`, ko: '' },
          interviewer: `Harbourline Bank is a fictional UK retail and SME bank with 11,000 staff. Eighteen months ago it started an agile transformation, costing £28m so far. It has 52 teams, trained coaches and quarterly planning. The CEO says: "Everyone tells me we are agile, but customers do not see changes any faster. Why, and what should we do next?" How would you approach this?`,
          candidate: `Thank you. Let me restate it. The bank has spent £28m over 18 months on agile, and the CEO sees no faster delivery for customers. I'd like to diagnose why before recommending anything. First, a couple of clarifying questions, and then I'll propose a structure.`,
          notes: `Restating in one sentence and promising a structure gives you thinking time and shows control. Weak candidates start listing agile practices straight away.`,
        },
        {
          kind: 'clarify',
          heading: { en: `Clarifying questions`, ko: '' },
          interviewer: `Ask what you need. I will answer what I can. The CEO measures speed as the median time from an approved idea to a customer-facing release.`,
          candidate: `Three questions. First, what has the median idea-to-live time done since the start, and what is the target? Second, how is it split between stages, such as waiting for priority, building, testing, approval and release? Third, are the 52 teams aligned to customer journeys, or to technology layers? Is there anything else you can tell me about funding?`,
          notes: `Each question targets a hypothesis: the constraint is outside the teams, and the structure is by technology. A stronger candidate asks for the stage split because it tells you where the delay actually is.`,
        },
        {
          kind: 'structure',
          heading: { en: `Proposed structure`, ko: '' },
          interviewer: `Median idea-to-live was 16 weeks and is now 14. I'll give you a stage breakdown in a moment. Teams are mostly aligned to technology layers. Funding is still by annual project. How would you structure your analysis?`,
          candidate: `I'd look at the problem in four parts. One: where does time go end to end? That means the stage breakdown. Two: why is it there? I'd consider team structure, dependencies, governance and controls, and funding. Three: what would change it, in order of impact and risk. Four: how the bank measures progress and keeps the regulator and risk functions on side. My starting hypothesis is that the teams have sped up but the system around them has not, so I'd like to see the breakdown to test that.`,
          notes: `The hypothesis is stated up front and can be disproved by the next exhibit. Good structures are tied to the question asked, not generic agile pillars.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Where the time goes`, ko: '' },
          interviewer: `Here is the median time in each stage, before the transformation and now. Tell me what you see.`,
          candidate: `The headline is that the only stage that improved materially is build, down from 5 to 3 weeks. Waiting for prioritisation and testing each improved by half a week, but approval and risk sign-off each got half a week worse. So outside build the net change is zero. The biggest single blocks now are prioritisation wait at 4 weeks and change approval at 3.5. Build is only about a fifth of the total.`,
          exhibit: {
            title: { en: `Median weeks from approved idea to live, by stage`, ko: '' },
            headers: ['Stage', 'Before (weeks)', 'Now (weeks)'],
            rows: [
              ['Prioritisation and funding wait', '4.5', '4.0'],
              ['Build (team work)', '5.0', '3.0'],
              ['Testing and environment wait', '2.5', '2.0'],
              ['Change approval and release slot', '3.0', '3.5'],
              ['Risk and compliance sign-off', '1.0', '1.5'],
              ['Total', '16.0', '14.0'],
            ],
            note: `Illustrative figures for a fictional bank. Stage medians are treated as additive, which is an approximation.`,
          },
          notes: `Strong candidates read the table as a story, name the net effect and point to the largest blocks. Weak ones read every row aloud.`,
        },
        {
          kind: 'maths',
          heading: { en: `How much can the teams still deliver?`, ko: '' },
          interviewer: `The CEO asks: "If the teams build even faster, will we get there?" Quantify it. Then tell me what happens if the bank pre-approves standard changes, and cuts the prioritisation wait.`,
          candidate: `No. Build is 3 of 14 weeks, about 21%, so even instant build would only reach 11 weeks. Now suppose 70% of changes are low-risk, standard changes pre-approved at 0.5 weeks, and the other 30% still take 3.5. The average approval wait becomes 1.4 weeks, saving 2.1 weeks, so total lead time is about 11.9. If planning moves from a 4-week wait to 1 week, that is another 3 weeks, giving about 8.9 weeks, around 44% faster than the original 16. I'd call these indicative, because medians do not add exactly.`,
          working: [
            'Build share now = 3.0 / 14.0 = 0.2143 = 21.4%',
            'Lead time if build were zero = 14.0 - 3.0 = 11.0 weeks (a 21.4% cut)',
            'Net change outside build: -0.5 (prioritisation) -0.5 (testing) +0.5 (approval) +0.5 (risk) = 0.0 weeks',
            'Average approval wait with 70% standard changes = 0.7 x 0.5 + 0.3 x 3.5 = 0.35 + 1.05 = 1.40 weeks',
            'Saving on approval = 3.5 - 1.40 = 2.10 weeks; new total = 14.0 - 2.10 = 11.90 weeks',
            'Prioritisation wait cut from 4.0 to 1.0 weeks: saving 3.0; new total = 11.90 - 3.0 = 8.90 weeks',
            'Improvement against original 16.0 weeks = (16.0 - 8.90) / 16.0 = 7.10 / 16.0 = 44.4% (rounded at the end)',
          ],
          notes: `The answer comes first (no), then the number that proves it. Saying the medians do not add exactly is the kind of honesty interviewers reward.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Why has this happened?`, ko: '' },
          interviewer: `Fine. In your view, what are the root causes, and what would you check to confirm them?`,
          candidate: `I see three root causes. First, local optimisation: the teams are measured on build speed, while testing, approval and risk sit in separate functions with their own queues. Second, funding: annual projects mean priorities are decided in a yearly cycle and then fought over in committees, which explains the four-week wait. Third, structure: teams aligned to technology layers need several teams for each change, which creates the testing and release queues. To confirm them, I'd sample 20 recent changes and trace each handoff, interview the head of change and the head of risk, and check how many changes need three or more teams.`,
          notes: `Each cause links to a row in the exhibit, and each has a cheap way to test it. Avoid blaming people or culture without evidence.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: `What would you recommend?`, ko: '' },
          interviewer: `What would you do, in what order, and what is the regulatory angle?`,
          candidate: `I'd pick one customer journey, say mortgage changes, as a pilot value stream and sequence in three moves. Move one, in the first 90 days: with change management and risk, agree a pre-approved standard change category, backed by automated tests and pipeline evidence, because it is quick and the quantified saving is large. Move two, in months three to nine: fund the pilot value stream as a persistent team group with a quarterly review rather than an annual project, and reorganise it around the journey so a change needs one team, not five. Move three: expand to two or three more journeys only when the lead time and failure rate improve. On regulation, I'd involve the second line from day one. Segregation of duties is met by a pipeline in which the author cannot approve, and the record is the audit trail. I would not promise regulators anything. I'd agree the approach with the bank's own risk and internal audit functions.`,
          notes: `The recommendation is sequenced, tied to the numbers, and honest about regulation. Weak answers recommend more training or a new framework.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Risks and measures`, ko: '' },
          interviewer: `What could go wrong with your plan, and how would you know it is working?`,
          candidate: `Three risks. Speed may raise change failures, so I'd pair lead time with change failure rate and time to restore, and stop expansion if either worsens. Risk and compliance teams may feel bypassed, so they co-own the standard change criteria. Persistent funding may stop teams from ever being closed, so every quarter the value stream is judged on outcomes and can lose funding. For progress, I'd report five measures to the executive each quarter: median idea-to-live time, deployment frequency, change failure rate, one customer measure such as conversion, and team engagement. I'd set the baseline now.`,
          notes: `Pairing speed with stability is a signal of seniority. Naming a stopping rule shows you are not selling a programme.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation to the CEO`, ko: '' },
          interviewer: `You have two minutes with the CEO in a lift. What do you say?`,
          candidate: `The transformation has made the teams faster, but build is only a fifth of your 14-week lead time, and the rest is waiting for priority, approval and sign-off, which did not change. I recommend we stop adding teams and fix the system around one journey: pre-approve standard changes with risk, fund that journey as a persistent team group and reorganise it around the customer. On our numbers that could take lead time from 14 to roughly 9 weeks. The main risk is stability, so we track failure rate next to speed, and only expand once both are good.`,
          notes: `Answer first, the evidence second, the risk third, in roughly 100 words.`,
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: `Marlowe Bank: reading a flow metrics exhibit`, ko: '' },
      format: 'interviewer-led',
      level: 'senior-consultant',
      minutes: 25,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The brief`, ko: '' },
          interviewer: `Marlowe Bank is a fictional UK bank. A head of delivery gives you flow data for three platform teams over the last quarter. She says the Mortgage changes team is slow and wants to hire more people. I will ask you a series of questions. Ready?`,
          candidate: `Ready. I'll take each question in turn, give my answer first and then show the working, so you can follow the numbers.`,
          notes: `In an interviewer-led case, you do not need to drive the structure. You do need to signpost each answer clearly.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Question 1: what stands out?`, ko: '' },
          interviewer: `Here are the data. What stands out?`,
          candidate: `Mortgage changes stands out. It carries 60 items in progress, over three times Onboarding's 18, yet its throughput of 10 a week is similar to the others. Its measured lead time of 5.9 weeks is about three times Onboarding's 2.0. So the team is not obviously much slower at finishing. It has far more work open at once.`,
          exhibit: {
            title: { en: `Flow data for three platform teams, last quarter`, ko: '' },
            headers: ['Team', 'Average WIP (items)', 'Throughput (items per week)', 'Measured average lead time (weeks)', 'Average touch time per item (working days)'],
            rows: [
              ['A: Card disputes', '24', '8', '3.1', '2'],
              ['B: Mortgage changes', '60', '10', '5.9', '3'],
              ['C: Customer onboarding', '18', '9', '2.0', '2'],
            ],
            note: `Illustrative figures for a fictional bank. Touch time is the active working time per item.`,
          },
          notes: `Strong candidates compare the numbers before computing. The insight is that the difference is WIP, not throughput.`,
        },
        {
          kind: 'maths',
          heading: { en: `Question 2: do the numbers hang together?`, ko: '' },
          interviewer: `Use Little's Law to check whether the measured lead times are consistent with the WIP and throughput.`,
          candidate: `Yes. Little's Law says lead time equals WIP divided by throughput. For team A that is 24 over 8, so 3.0 weeks. For B it is 60 over 10, so 6.0 weeks. For C it is 18 over 9, so 2.0 weeks. The measured figures are 3.1, 5.9 and 2.0, so within about 3%. That tells me the three systems are roughly stable, and the law is a fair guide.`,
          working: [
            'Team A: 24 / 8 = 3.0 weeks; measured 3.1; gap = 0.1 / 3.0 = 3.3%',
            'Team B: 60 / 10 = 6.0 weeks; measured 5.9; gap = 0.1 / 6.0 = 1.7%',
            'Team C: 18 / 9 = 2.0 weeks; measured 2.0; gap = 0%',
            'All gaps are 3.3% or less (stated as about 3% at the end)',
          ],
          notes: `Checking that the law applies before using it is the sign of a careful candidate.`,
        },
        {
          kind: 'maths',
          heading: { en: `Question 3: how much time is waiting?`, ko: '' },
          interviewer: `Calculate flow efficiency for each team. Assume five working days a week, and use the Little's Law lead times.`,
          candidate: `Flow efficiency is touch time over lead time. Team A: 3 weeks is 15 working days, and touch time is 2, so 13.3%. Team B: 6 weeks is 30 days, with 3 days touch, so 10%. Team C: 2 weeks is 10 days, with 2 days touch, so 20%. In every team, at least 80% of elapsed time is waiting, and in Mortgage changes it is 90%. So adding people to do the touching would barely change B's lead time.`,
          working: [
            'Working days of lead time = weeks x 5',
            'Team A: 3.0 x 5 = 15 days; flow efficiency = 2 / 15 = 13.3%',
            'Team B: 6.0 x 5 = 30 days; flow efficiency = 3 / 30 = 10.0%',
            'Team C: 2.0 x 5 = 10 days; flow efficiency = 2 / 10 = 20.0%',
            'Waiting share: A 86.7%, B 90.0%, C 80.0% (100% minus flow efficiency, rounded at the end)',
          ],
          notes: `The conclusion links the number to the hiring question, which is what the interviewer wants.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Question 4: what does she mean by hiring?`, ko: '' },
          interviewer: `The head of delivery says: "If I can get 20% more people, throughput rises 20% and the problem is solved." How do you respond?`,
          candidate: `I'd respect the instinct, but test it with the numbers. More people raises throughput only if people are the constraint. With 90% of time spent waiting, the constraint is probably queues, handoffs or approvals. Also, new joiners usually slow a team for a few weeks while they are onboarded. I'd propose we compare the hiring option with a WIP reduction option, and let the maths decide.`,
          notes: `Disagreeing politely: acknowledge, test with data, and offer a comparison, not a rebuttal.`,
        },
        {
          kind: 'maths',
          heading: { en: `Question 5: hire or cut WIP?`, ko: '' },
          interviewer: `Compare two options for team B. Option 1: throughput rises 20%, WIP stays at 60. Option 2: WIP limit of 30, throughput unchanged. What happens to lead time and flow efficiency?`,
          candidate: `Option 1 gives throughput of 12 a week, so lead time is 60 over 12, which is 5 weeks, a one-week gain. Option 2 gives 30 over 10, which is 3 weeks, a three-week gain, and it costs nothing. With the same 3 days of touch time, flow efficiency becomes 3 over 15, which is 20%, double today's. Combining both would give 30 over 12, about 2.5 weeks. The caveat is that option 2 assumes cutting WIP does not cut throughput, so I'd pilot the limit for a month and watch.`,
          working: [
            'Option 1: throughput = 10 x 1.20 = 12 items per week',
            'Option 1: lead time = 60 / 12 = 5.0 weeks; gain = 6.0 - 5.0 = 1.0 week (17% shorter)',
            'Option 2: lead time = 30 / 10 = 3.0 weeks; gain = 6.0 - 3.0 = 3.0 weeks (50% shorter)',
            'Option 2 flow efficiency: 3.0 weeks x 5 = 15 days; 3 / 15 = 20.0%',
            'Both options: 30 / 12 = 2.5 weeks',
          ],
          notes: `State the assumption behind option 2 yourself. The interviewer was going to ask.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Question 6: what date would you promise?`, ko: '' },
          interviewer: `Stakeholders have asked for 40 specific items to be delivered. Over the last 12 weeks, B's weekly throughput ranged from 7 to 13 and averaged 10. What do you tell them?`,
          candidate: `I'd give a range, not a date. At the average of 10 a week, 40 items take 4 weeks. At the best week, 13 a week, it is about 3.1 weeks. At the worst, 7 a week, about 5.7 weeks. So I'd say most likely four weeks, plausibly three to six, and I'd refine it with a simple simulation using the weekly history. I'd also say it assumes no new urgent work enters, so we should agree how to handle interruptions.`,
          working: [
            'At 10 items per week: 40 / 10 = 4.0 weeks',
            'At 13 items per week: 40 / 13 = 3.08 weeks',
            'At 7 items per week: 40 / 7 = 5.71 weeks',
            'Range quoted as about 3.1 to 5.7 weeks (rounded at the end)',
          ],
          notes: `Stating a range based on history shows you understand variability. Using the best and worst weeks is a crude bound, and saying so is a plus.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: `Question 7: how do you cut WIP in practice?`, ko: '' },
          interviewer: `Stakeholders will resist a limit of 30 because every item feels urgent. How would you make it work?`,
          candidate: `I'd do five things. Show the stakeholders the lead time data, so the cost of starting everything is visible. Rank the open items by value and cost of delay, and pause the bottom third. Set the limit by stage, so it stops new starts when approval is full, rather than a vague total. Add an explicit lane for genuine emergencies, with its own cap. And review weekly, with a rule to stop starting and start finishing: nobody pulls a new item while an item in a later stage is blocked.`,
          notes: `Practical and tied to behaviour. Weak answers say "get buy-in" with no mechanism.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Question 8: your advice`, ko: '' },
          interviewer: `Summarise your advice to the head of delivery.`,
          candidate: `Don't hire yet. Mortgage changes has three times the open work of the other teams, and 90% of an item's time is waiting, so people are not the constraint. Cutting WIP from 60 to 30 should halve lead time to about 3 weeks at no cost, against 5 weeks if you add 20% more people. Pilot a WIP limit for four weeks, track lead time, throughput and failure rate, and quote the stakeholders a range of three to six weeks for the 40 items. Revisit hiring if throughput falls or if flow efficiency stays low after the queues are fixed.`,
          notes: `Recommendation first, evidence second, a condition for changing your mind last.`,
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q01',
      q: `A client says it is now agile because every team runs two-week sprints. How would you test that claim?`,
      qKo: '',
      level: 'consultant',
      answer: `I would test outcomes, not calendars. Sprints show that teams have a rhythm, but agility means the organisation can change direction cheaply and learn quickly from customers.

I would ask four things. First, the median time from an approved idea to a customer using it, and how it has moved since the start. Second, how often a team has changed or dropped planned work because of what it learned. Third, who orders the backlog, whether they hold real authority over priorities and budget, and how close they are to customers. Fourth, what happens to a team's plan when it turns out to be wrong: is it replanned within the sprint, or does it go back to a committee?

If sprints exist but lead time is flat, priorities are set annually and decisions are escalated, the client has rituals without agility. I would say this respectfully, because the practices are still a useful base to build on.`,
      strongIncludes: [
        `Distinguishes values and outcomes from ceremonies`,
        `Proposes concrete tests, such as lead time and decision rights`,
        `Names the end-to-end lead time as the key measure`,
        `Stays respectful and constructive`,
      ],
      summaryKo: '',
    },
    {
      id: 'q02',
      q: `When would you recommend Kanban over Scrum for a team?`,
      qKo: '',
      level: 'consultant',
      answer: `I would recommend Kanban when demand is unpredictable and items vary in size, and Scrum when a team is building a product from an orderable backlog with stable short-term priorities.

A platform operations team that handles incidents, access requests and small enhancements cannot commit to a sprint scope, because half its work arrives after the sprint starts. Kanban suits it: a visible board, WIP limits, a clear service expectation by type of request, and lead time percentiles for planning. A team building a new savings journey benefits from Scrum's rhythm of planning, review and retrospective and from a shared goal for each sprint.

Many teams blend the two. I would decide by looking at the nature of demand, the item size and the maturity of the team, not by preference. I would also check that WIP limits would actually be enforced, because Kanban without limits is a to-do list.`,
      strongIncludes: [
        `Bases the choice on demand pattern, not preference`,
        `Gives a concrete example for each method`,
        `Mentions WIP limits as the heart of Kanban`,
        `Acknowledges hybrids`,
      ],
      summaryKo: '',
    },
    {
      id: 'q03',
      q: `Explain Little's Law and how you would use it with a client.`,
      qKo: '',
      level: 'consultant',
      answer: `For a stable system, average work in progress equals average throughput multiplied by average lead time. Rearranged, lead time equals WIP divided by throughput.

It is useful because it shows two ways to speed up delivery. One is to raise throughput, which usually means more capacity or better skills. The other is to reduce WIP, which is often faster and free. If a team has 60 items open and finishes 10 a week, items take about six weeks. Cutting WIP to 30 with the same throughput gives about three weeks.

With a client I would use it to move a discussion from "we need more people" to "we are starting too much". I would state its assumptions: the system is roughly stable, items are counted consistently, and reducing WIP does not itself reduce throughput. I would verify those using real data before relying on it.`,
      strongIncludes: [
        `States the formula correctly in both forms`,
        `Includes a numeric example`,
        `Names the stability assumption`,
        `Links to a client conversation, not only theory`,
      ],
      summaryKo: '',
    },
    {
      id: 'q04',
      q: `A team's flow efficiency is 10%. What does that mean, and what would you do about it?`,
      qKo: '',
      level: 'consultant',
      answer: `It means that of every ten days an item spends in the system, one is active work and nine are waiting. The constraint is almost certainly queues, handoffs and approvals, not individual effort.

I would map the value stream for a sample of recent items, record the waiting time at each handoff and rank the biggest delays. Typical causes are limited testing environments, a weekly approval forum, dependencies on other teams and too much work started at once. I would fix the largest wait first, for example by pre-approving standard changes, and I would cut WIP to shorten queues.

I would avoid asking people to work faster. Doubling touch time efficiency from 3 days to 1.5 days would move lead time from 30 days to 28.5, which is a 5% gain. Removing half the waiting would cut it by about 45%.`,
      strongIncludes: [
        `Defines flow efficiency and interprets the 90% waiting`,
        `Proposes value stream mapping to find the delays`,
        `Shows with numbers why waiting matters more than effort`,
        `Avoids blaming individuals`,
      ],
      summaryKo: '',
    },
    {
      id: 'q05',
      q: `The CIO wants to compare team velocity across 40 teams. What is your view?`,
      qKo: '',
      level: 'consultant',
      answer: `I would advise against it. Velocity is a planning tool for one team, measured in points that team defines for itself. Points mean different things in different teams, so comparing them is not meaningful.

If velocity becomes a target, teams will inflate estimates or split items to look better. The measure then stops describing delivery, and trust in the data falls.

I would offer measures that are comparable and linked to outcomes. Those are lead time from idea to live, deployment frequency, change failure rate and time to restore service, plus a customer or commercial measure for each value stream. These can be compared across teams with caution, because the nature of the work differs, and they should be used to find where to help, not to rank teams.

I would explain this as an opportunity: the CIO wants visibility, and these measures give a more honest view.`,
      strongIncludes: [
        `Explains why points are not comparable`,
        `Notes the gaming risk (Goodhart's law)`,
        `Offers alternative outcome measures`,
        `Frames the answer in the CIO's interest`,
      ],
      summaryKo: '',
    },
    {
      id: 'q06',
      q: `How would you define "done" in a team that builds customer-facing features at a UK bank?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `Done should mean the item is releasable to customers with all required controls evidenced, not merely coded. The team writes its Definition of Done together with risk, security and compliance partners, so that it is agreed once and then applied every time.

A typical bank definition would include: peer review completed by someone other than the author; automated tests passed, including security scanning; accessibility and conduct requirements checked; any required customer communication and Consumer Duty considerations reviewed; operational monitoring and rollback in place; and documentation or evidence stored automatically in the pipeline.

The benefit is that the evidence is a by-product of the work. This avoids a late sign-off queue, the most common source of delay in banks. I would also keep the definition short and review it each quarter, because a long definition becomes a hidden bureaucracy.`,
      strongIncludes: [
        `Defines done as releasable with controls evidenced`,
        `Co-designs the definition with risk and compliance`,
        `Gives concrete criteria suited to a bank`,
        `Warns against a bloated definition`,
      ],
      summaryKo: '',
    },
    {
      id: 'q07',
      q: `The bank's change advisory board meets weekly and delays every release. How do you reconcile this with agile delivery?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I would not abolish the board. I would change what goes through it. Under ITIL-style practice, changes are classed as standard, normal or emergency. Most changes from a mature team can be standard: low-risk, repeatable and pre-approved against agreed criteria.

The steps are these. First, analyse the last six months of changes and see how many were approved with no changes or comments. Second, agree criteria with risk and the board for a standard change, such as automated test coverage, a tested rollback, a small blast radius and no change to critical customer data. Third, build the pipeline so that evidence is attached automatically. Fourth, keep the board for high-risk changes, and track failures to build trust.

If failure rates stay low, the share of standard changes can grow. The key is that the control is exercised once for the pattern, not repeatedly for each instance, and the board sees the data to prove it.`,
      strongIncludes: [
        `Distinguishes standard, normal and emergency changes`,
        `Uses data on past approvals to build the case`,
        `Keeps the control and moves it into the pipeline`,
        `Includes a measure to build trust`,
      ],
      summaryKo: '',
    },
    {
      id: 'q08',
      q: `How can a continuous delivery pipeline satisfy segregation of duties?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `It can, and often more reliably than a manual process, provided the pipeline itself is controlled. Segregation of duties means no one person can both create and approve a change to production without independent oversight.

In a pipeline, that is achieved by technical rules. Code needs a review from a person who is not the author before it can merge. Branch protections cannot be switched off by the author. The pipeline builds and deploys using a service identity, not individuals' credentials, and developers have no direct write access to production. Production deployment requires either an automated gate against agreed criteria or an approval by someone independent. Every step is logged in a tamper-evident record, which gives the audit trail.

The pipeline then becomes a control in its own right, so it needs owners, access reviews and testing. I would walk internal audit through the design early and agree the evidence it will rely on.`,
      strongIncludes: [
        `Defines segregation of duties accurately`,
        `Names specific controls: review, protected branches, service identity`,
        `Treats the pipeline as a control needing ownership`,
        `Involves internal audit early`,
      ],
      summaryKo: '',
    },
    {
      id: 'q09',
      q: `A bank wants weekly releases of a credit-scoring model built by an agile team. What are the model risk implications?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `Weekly iteration of a model is possible, but only in a way that respects the bank's model risk framework. In the UK, the PRA's SS1/23 (effective 17 May 2024) expects firms to identify and tier their models, govern them, validate them independently and monitor them.

A credit-scoring model is likely to be high-tier, so I would separate change types. Routine pipeline work, such as code that does not alter model logic, can move quickly. Changes to features, parameters or training data need a materiality assessment, and material changes need independent validation before use. I would agree with the model risk function which changes are which, and automate the evidence: data lineage, performance and bias tests, and monitoring.

I would also ask why weekly is wanted. If the aim is faster learning, shadow deployment may give the benefit with less risk. I would not promise approval; that is for the firm's governance.`,
      strongIncludes: [
        `Cites SS1/23 and its core expectations accurately`,
        `Separates routine code changes from material model changes`,
        `Proposes automating validation evidence`,
        `Questions the real need for weekly release`,
      ],
      summaryKo: '',
    },
    {
      id: 'q10',
      q: `What is your honest view of SAFe?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `SAFe is useful in some large organisations and harmful in others, depending on how it is used. It provides a shared vocabulary, a planning rhythm for many teams, and a connection to portfolio funding, which many bank programmes lack.

The criticism is real, though. It is prescriptive, and it can be adopted as new titles and a new planning calendar while the underlying hierarchy, handoffs and stage gates stay the same. That is the risk of agile in name only. It can also add roles and meetings, which sits uneasily with the original agile emphasis on simplicity.

My approach would be to treat it as a menu. Take what removes a constraint: for example, shared quarterly planning for dependent teams, and funding by value stream. Leave out roles and events that add no value. I would judge success by lead time and outcomes, not by framework compliance. If the client could remove layers and use a simpler model such as LeSS, I would discuss that too.`,
      strongIncludes: [
        `Gives a balanced view with both strengths and critique`,
        `Names the agile-in-name-only risk`,
        `Recommends tailoring to the constraint`,
        `Measures success by outcomes, not compliance`,
      ],
      summaryKo: '',
    },
    {
      id: 'q11',
      q: `A client wants to copy the Spotify model. What do you say?`,
      qKo: '',
      level: 'consultant',
      answer: `I would say that the useful part is the thinking about autonomy and alignment, not the structure of squads and tribes, and that the model should not be copied.

The 2012 white paper by Henrik Kniberg and Anders Ivarsson described how one company worked at one moment, as a snapshot. Its authors have said that it was not meant as a template. Jeremiah Lee, who worked at Spotify, has argued that the model was aspirational and was never fully implemented as described, and that the harder parts, alignment and accountability, lagged behind autonomy. Whatever the exact detail, a structure designed for a fast-growing technology company with a single digital product will not map directly to a regulated bank with legacy systems.

I would ask what problem the client wants to solve, then pick ideas that address it: stable cross-functional teams around customer journeys, clear missions and professional communities for craft quality.`,
      strongIncludes: [
        `Credits the original authors and the later critique accurately`,
        `Says the model was a snapshot, not a template`,
        `Explains why context differs for a bank`,
        `Redirects to the client's actual problem`,
      ],
      summaryKo: '',
    },
    {
      id: 'q12',
      q: `Why fund persistent teams rather than projects, and what are the risks?`,
      qKo: '',
      level: 'manager',
      answer: `Persistent funding keeps a team together so that it keeps learning about its product and customers, and lets the organisation change priorities without a new business case. Project funding rewards upfront certainty, breaks up teams at go-live, and treats scope change as failure.

The risks are significant. Teams can become permanent and drift from value. Finance needs to treat spend consistently, including capitalisation of software development under the applicable accounting standard. Fixed-price supplier contracts conflict with changing scope. Leaders may use persistent funding as a way to avoid choices.

I would design guardrails. Fund a value stream at a level set by evidence, such as £6m a year for a journey. Review quarterly against outcomes: lead time, quality, and a customer or commercial measure. Make it possible to grow, shrink or stop a team. Keep project-style governance for work with fixed scope and a hard deadline, such as a regulatory change. I would pilot in one or two value streams with the finance director on side, before changing the whole annual cycle.`,
      strongIncludes: [
        `States benefits and risks in balance`,
        `Names finance and procurement constraints`,
        `Proposes quarterly review with a stopping rule`,
        `Keeps projects for fixed-scope regulatory work`,
        `Suggests a pilot`,
      ],
      summaryKo: '',
    },
    {
      id: 'q13',
      q: `What makes OKRs fail in large organisations?`,
      qKo: '',
      level: 'consultant',
      answer: `OKRs fail when they become a performance management tool and a cascade of targets, rather than a way of focusing on outcomes.

Common failures include these. Too many objectives, so nothing is focused. Key results that are tasks ("launch the app") rather than outcomes ("raise digital mortgage applications from 22% to 30% of the total"). Cascading every OKR to individuals and linking them to pay, which leads people to set safe, easy goals. Setting them once a year, so they cannot adapt. And leaders who never discuss the results, so the OKRs become paperwork.

A better approach uses a small number of objectives per team, set quarterly, with key results that are measurable outcomes. Teams agree their objectives with leaders in a two-way conversation. Some key results are deliberately ambitious. Review is about learning, not blame. I would also keep OKRs separate from formal appraisal.`,
      strongIncludes: [
        `Names the cascade and pay-link failure modes`,
        `Distinguishes outcome key results from tasks`,
        `Gives a measurable example`,
        `Proposes a small, quarterly, two-way approach`,
      ],
      summaryKo: '',
    },
    {
      id: 'q14',
      q: `Which five or six measures would you put in front of a bank's board to track an agile transformation?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I would choose measures covering speed, stability, value and people, and set baselines before starting.

Speed: median lead time from approved idea to customer use, and deployment frequency. Stability: change failure rate and time to restore service. Value: one customer or commercial measure for each value stream, such as digital conversion, complaint rate or cost to serve. People: engagement or attrition in the transformed teams, plus the share of unplanned work.

The first four are the DORA metrics (DevOps Research and Assessment, not the EU Digital Operational Resilience Act). I would pair speed and stability so one is not bought at the cost of the other. I would report quarterly, show trends, not single points, and agree in advance which early signals (lead time, WIP) count as progress, since revenue and cost effects lag. I would not include velocity, number of teams trained or number of ceremonies, which describe activity.`,
      strongIncludes: [
        `Covers speed, stability, value and people`,
        `Pairs measures that pull against each other`,
        `Sets baselines and reporting cadence`,
        `Excludes activity measures with reasons`,
      ],
      summaryKo: '',
    },
    {
      id: 'q15',
      q: `A client has 120 teams and a mandate to move to agile in 18 months. How would you sequence it?`,
      qKo: '',
      level: 'manager',
      answer: `I would not roll out to 120 teams at once. I would sequence by learning and value, and make the pace conditional on results.

Phase one, about three months: diagnose end to end for two or three value streams, measure baselines, agree the control approach with risk, audit and finance, and pick one or two pilot journeys. Phase two, months three to nine: reorganise the pilots around the customer journey, fund them as persistent teams, introduce pipeline-based controls and measure lead time, failure rate and a customer measure. Phase three: expand in waves of perhaps 10 to 15 teams, starting where dependencies are fewest and value highest, with each wave gated on evidence from the last. Phase four: change the enterprise systems, including funding cycle, hiring, performance management and supplier contracts.

I would warn the sponsor that 18 months to move all 120 teams is optimistic for a regulated bank. A more credible target is to prove it in a few journeys, and to have a funded plan for the rest. I would also set a stopping rule if outcomes do not improve.`,
      strongIncludes: [
        `Sequences in learning waves with gates, not a big bang`,
        `Starts with diagnosis, baselines and control design`,
        `Includes enterprise enablers such as funding and hiring`,
        `Challenges the 18-month assumption diplomatically`,
        `Sets a stopping rule`,
      ],
      summaryKo: '',
    },
    {
      id: 'q16',
      q: `A regulator asks how your client can evidence control over code released many times a day. What do you advise?`,
      qKo: '',
      level: 'manager',
      answer: `I would advise treating the delivery pipeline as a governed control environment whose evidence is produced automatically, and explaining it to the regulator in terms of outcomes.

The design would have five elements. Policy as code: rules such as mandatory review, security scans and test thresholds are enforced by the pipeline and cannot be bypassed by the author. A tamper-evident log linking each production change to its requirement, reviewer, tests and approver. Risk-tiered paths, so high-risk changes get an independent approval and low-risk ones go through standard criteria. Monitoring and rapid rollback, with failure rates reported. Independent assurance: internal audit tests the pipeline controls, and the second line reviews exceptions.

For the regulator, I would offer a walkthrough of a sample of changes from idea to production, with the evidence, and the metrics on failures and incidents. I would also tie it to the firm's operational resilience obligations: small, frequent releases with tested rollback can lower risk. I would not state what the regulator will accept, and I would keep the senior manager responsible informed throughout.`,
      strongIncludes: [
        `Treats the pipeline as a control with owners and testing`,
        `Includes tamper-evident logs and risk-tiered paths`,
        `Proposes an evidence walkthrough for the regulator`,
        `Links to operational resilience and accountability`,
        `Avoids promising regulatory acceptance`,
      ],
      summaryKo: '',
    },
    {
      id: 'q17',
      q: `When would you advise a client not to pursue an agile transformation, or to stop one?`,
      qKo: '',
      level: 'manager',
      answer: `I would advise against it when the conditions that make agility valuable are absent, or when leaders will not change the things that block it.

Cases where it adds little: work is stable, well understood and high-cost-of-error, such as running a settlement process to fixed rules. The organisation has no customer feedback loop to learn from. The leadership wants the label but will not change funding, decision rights or governance. Or the real constraint is elsewhere, such as legacy platforms that need re-engineering first.

I would recommend stopping or pausing a programme when, after 12 to 18 months, the outcome measures are flat while spending rises. I would look at whether the constraint was misdiagnosed, and test a narrower, evidence-led alternative: for example, fixing one journey's end-to-end flow.

Saying this to a sponsor is uncomfortable, so I would present data, offer a smaller option and keep the sponsor's goal central. Telling a client that a lighter intervention will work better builds more trust than defending a large programme.`,
      strongIncludes: [
        `Lists real conditions where agile adds little`,
        `Defines a stopping signal based on outcomes`,
        `Offers a narrower alternative`,
        `Shows how to deliver the message to a sponsor`,
      ],
      summaryKo: '',
    },
  ],
  mistakes: [
    { en: `Reciting Scrum roles and events without saying what problem they solve for the client.`, ko: '' },
    { en: `Treating any one framework (SAFe, Spotify, LeSS) as the answer, and not saying when not to use it.`, ko: '' },
    { en: `Measuring activity (velocity, trained staff, ceremonies) instead of lead time, stability and customer outcomes.`, ko: '' },
    { en: `Forgetting that regulated banks have legitimate controls, and proposing to bypass change management or segregation of duties.`, ko: '' },
    { en: `Using Little's Law without stating its assumptions, or mixing up WIP, throughput and lead time.`, ko: '' },
    { en: `Blaming "culture" without evidence, instead of tracing the end-to-end flow and finding the actual delay.`, ko: '' },
    { en: `Promising a precise saving or a regulator's approval, instead of giving ranges and saying what you would agree with the client.`, ko: '' },
    { en: `Attributing claims to named firms or to the "Spotify model" as fact without being sure of the source.`, ko: '' },
  ],
  koreanTips: [
    {
      title: { en: `Give the answer before the framework`, ko: '' },
      body: {
        en: `Many candidates describe the framework in full before they reach a view. UK interviewers prefer a one-sentence answer first, followed by two or three reasons. In agile questions, the temptation is to define Scrum and then conclude.`,
        ko: '',
      },
      example: {
        weak: `Scrum has three roles, five events and three artefacts, and Kanban has WIP limits, so for this team, perhaps Kanban is better.`,
        strong: `I'd recommend Kanban for this team, because its work arrives unpredictably and in mixed sizes. Let me explain why Scrum would fit less well.`,
      },
    },
    {
      title: { en: `Disagree with a sponsor by testing, not contradicting`, ko: '' },
      body: {
        en: `Agile transformations are often a senior leader's flagship. Saying "that will not work" can sound blunt. Acknowledge the goal, then propose to test the idea with data and offer a comparison.`,
        ko: '',
      },
      example: {
        weak: `Hiring more people will not solve the problem.`,
        strong: `I understand the instinct to add people. Let's test it against the data. If 90% of the time is waiting, I'd want to compare hiring with cutting work in progress.`,
      },
    },
    {
      title: { en: `Say numbers aloud with their meaning`, ko: '' },
      body: {
        en: `When working through Little's Law, say what each number means in words: "sixty items open, ten finished a week, so about six weeks per item". Do not read out a formula in silence. Round only at the end and say so.`,
        ko: '',
      },
    },
    {
      title: { en: `Be careful with terms that sound like jargon`, ko: '' },
      body: {
        en: `Terms such as ceremony, squad and guild may mean little to a UK interviewer from a risk or finance background. Give a plain-English gloss the first time, for example "a sprint, meaning a fixed two-week cycle".`,
        ko: '',
      },
    },
    {
      title: { en: `Signpost when you are uncertain`, ko: '' },
      body: {
        en: `Say "I'm not certain of the exact date, but I believe SS1/23 took effect in May 2024" instead of guessing silently or going quiet. Interviewers value calibrated honesty. For frameworks, say "as I understand the authors' intent".`,
        ko: '',
      },
      example: {
        weak: `I don't know the exact regulation, so I cannot answer.`,
        strong: `I don't remember the exact reference. My understanding is that the PRA expects independent validation of material models, and I would check the detail with the client's model risk team.`,
      },
    },
  ],
  glossary: [
    { en: `Agile`, ko: `애자일`, definition: { en: `An approach to delivering work in short cycles, learning from feedback and adapting, based on the values of the 2001 Agile Manifesto.`, ko: '' } },
    { en: `Scrum`, ko: `스크럼`, definition: { en: `A framework for small teams that work in fixed-length Sprints with defined accountabilities, events and artefacts.`, ko: '' } },
    { en: `Kanban`, ko: `칸반`, definition: { en: `A method that visualises work, limits work in progress and improves flow without fixed iterations.`, ko: '' } },
    { en: `Sprint`, ko: `스프린트`, definition: { en: `A fixed time box of one month or less in which a Scrum team creates a usable increment of work.`, ko: '' } },
    { en: `Product Owner`, ko: `프로덕트 오너(PO)`, definition: { en: `The person accountable for ordering the backlog and maximising the value of the product.`, ko: '' } },
    { en: `Definition of Done`, ko: `완료의 정의(DoD)`, definition: { en: `A shared standard that an item must meet before it is considered complete and releasable.`, ko: '' } },
    { en: `Work in progress (WIP)`, ko: `진행 중인 작업(WIP)`, definition: { en: `The number of items that have been started but not finished.`, ko: '' } },
    { en: `Throughput`, ko: `처리량`, definition: { en: `The number of work items completed per unit of time.`, ko: '' } },
    { en: `Lead time`, ko: `리드타임`, definition: { en: `The elapsed time from a request arriving to its delivery to the customer.`, ko: '' } },
    { en: `Cycle time`, ko: `사이클 타임`, definition: { en: `The elapsed time from work on an item starting to it being finished.`, ko: '' } },
    { en: `Flow efficiency`, ko: `흐름 효율`, definition: { en: `The share of lead time during which work is actively being done, rather than waiting.`, ko: '' } },
    { en: `Little's Law`, ko: `리틀의 법칙`, definition: { en: `In a stable system, average WIP equals average throughput multiplied by average lead time.`, ko: '' } },
    { en: `Velocity`, ko: `벨로시티`, definition: { en: `The amount of work, usually in story points, that one team completes in a sprint, useful only for that team's own planning.`, ko: '' } },
    { en: `OKR (objectives and key results)`, ko: `OKR(목표와 핵심 결과)`, definition: { en: `A goal-setting method that pairs a qualitative objective with measurable key results.`, ko: '' } },
    { en: `Value stream`, ko: `가치 흐름(밸류 스트림)`, definition: { en: `The end-to-end set of steps and teams that turn a customer request into delivered value.`, ko: '' } },
    { en: `Lean portfolio management`, ko: `린 포트폴리오 관리`, definition: { en: `Funding and governing value streams and persistent teams with guardrails and regular review, rather than funding individual projects.`, ko: '' } },
    { en: `SAFe (Scaled Agile Framework)`, ko: `SAFe(스케일드 애자일 프레임워크)`, definition: { en: `A prescriptive framework for coordinating many agile teams, with portfolio, value stream and team levels.`, ko: '' } },
    { en: `LeSS (Large-Scale Scrum)`, ko: `LeSS(대규모 스크럼)`, definition: { en: `A scaling approach that applies Scrum to many teams working from one backlog, with fewer roles and layers.`, ko: '' } },
    { en: `Disciplined Agile`, ko: `디서플린드 애자일(DA)`, definition: { en: `A toolkit of process choices that lets teams tailor their way of working to context.`, ko: '' } },
    { en: `Change advisory board (CAB)`, ko: `변경자문위원회(CAB)`, definition: { en: `A forum that reviews and approves higher-risk changes to production systems under IT service management practice.`, ko: '' } },
    { en: `Standard change`, ko: `표준 변경`, definition: { en: `A low-risk, repeatable change that is pre-approved against agreed criteria, so it needs no individual approval.`, ko: '' } },
    { en: `Segregation of duties`, ko: `직무 분리`, definition: { en: `A control principle that no single person should be able to both create and approve a sensitive change.`, ko: '' } },
    { en: `DORA metrics`, ko: `DORA 지표`, definition: { en: `Four delivery measures (deployment frequency, lead time for changes, change failure rate, time to restore) from the DevOps Research and Assessment programme.`, ko: '' } },
    { en: `Model risk management`, ko: `모델 리스크 관리`, definition: { en: `The governance, validation and monitoring of models used for decisions, set out for UK banks in PRA SS1/23.`, ko: '' } },
    { en: `Agile in name only`, ko: `무늬만 애자일`, definition: { en: `An organisation that adopts agile titles and ceremonies without changing decision rights, funding or delivery outcomes.`, ko: '' } },
  ],
  marketNotes: [],
  sources: [
    {
      title: `The 2020 Scrum Guide`,
      publisher: `Ken Schwaber and Jeff Sutherland (scrumguides.org)`,
      url: `https://scrumguides.org/scrum-guide.html`,
      checked: '2026-12',
      supports: `Scrum Team accountabilities and the five Scrum events; Sprints of one month or less.`,
    },
    {
      title: `SS1/23 Model risk management principles for banks`,
      publisher: `Prudential Regulation Authority, Bank of England`,
      url: `https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss`,
      checked: '2026-12',
      supports: `Effective date of 17 May 2024 and the principles on identification, governance, validation and monitoring.`,
    },
    {
      title: `PS21/3 Building operational resilience`,
      publisher: `Financial Conduct Authority`,
      url: `https://www.fca.org.uk/publications/policy-statements/ps21-3-building-operational-resilience`,
      checked: '2026-12',
      supports: `Firms must be able to remain within impact tolerances for important business services by 31 March 2025.`,
    },
    {
      title: `Spotify's Failed #SquadGoals`,
      publisher: `Jeremiah Lee`,
      url: `https://jeremiahlee.com/posts/failed-squad-goals/`,
      checked: '2026-12',
      supports: `The account from a former Spotify employee that the squad model was aspirational and never fully implemented as described.`,
    },
  ],
};
