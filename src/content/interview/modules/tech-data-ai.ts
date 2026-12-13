import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'tech-data-ai',
  kind: 'specialism',
  title: { en: `Technology, data and AI strategy`, ko: '' },
  summary: {
    en: `How to link technology choices to business strategy, and how to size, prioritise and control cloud, data and generative AI investments.`,
    ko: '',
  },
  seo: {
    title: { en: `Tech, data and AI strategy: consulting interview prep`, ko: '' },
    description: {
      en: `Prepare for technology, data and AI interviews: cloud economics, build vs buy, data strategy, generative AI use cases, AI regulation, two worked cases.`,
      ko: '',
    },
  },
  updated: '2026-12',
  overview: {
    en: `Technology interviews rarely test whether you can code or name products. They test whether you can connect a technology decision to money, risk and the client's strategy, and whether you can say so in plain language to a non-technical director. This module covers the ideas you are most likely to be asked about: IT strategy and architecture, cloud economics, build versus buy, technical debt, data strategy, generative AI use cases, AI risk and regulation. It ends with two worked cases and sixteen questions to rehearse aloud.`,
    ko: '',
  },
  interviewersTest: [
    { en: `Whether you start from the business outcome and treat technology as a means, not a goal.`, ko: '' },
    { en: `Whether you can build a simple, honest cost and benefit model, including one-off costs, running costs and the costs people forget.`, ko: '' },
    { en: `Whether you know the trade-offs behind fashionable choices (cloud, data mesh, generative AI) and can say when they are wrong.`, ko: '' },
    { en: `Whether you can explain a technical idea in two sentences to a finance director.`, ko: '' },
    { en: `Whether you see risk and control as part of the design, not a late check: data leakage, model errors, regulation.`, ko: '' },
    { en: `Whether you separate a proof of concept from a production service, and know what the gap costs.`, ko: '' },
  ],
  knowledge: [
    {
      id: 'it-strategy-and-architecture',
      heading: { en: `IT strategy and enterprise architecture`, ko: '' },
      body: `An IT strategy answers one question: which technology capabilities does the business need over the next three to five years to deliver its strategy, and what is the cheapest safe way to get them? It is not a list of projects. If you cannot name the business outcome a technology investment serves (faster claims, lower cost to serve, a new product), the investment is probably there for its own sake.

A useful way to link the two is to work down from strategy. Start with the strategic priorities. Translate each into the business capabilities it needs, such as pricing, onboarding or fraud detection. Then ask which applications, data and infrastructure support each capability, and how well. The gaps and the overlaps are the agenda.

Enterprise architecture is the discipline that keeps this picture coherent. Most practitioners describe four layers:

- Business: capabilities, processes and who owns them.
- Applications: the systems that support the capabilities.
- Data: the information those systems create and share.
- Infrastructure: hosting, networks, security and the platforms underneath, on premises or in the cloud.

The Open Group's TOGAF is the best-known published method; most firms use a light version of it rather than all of it.

Architects describe a current state, a target state and the transition states in between. The target state is a direction, not a promise: it will change before it is reached. The transition states matter more in practice, because each one must work and be safe to run, and each one costs money for temporary connections that are later thrown away. A client with a 20-year-old core system rarely replaces it in one move. Typical options are to wrap it in interfaces, to replace one product line at a time, or to leave it alone and build new services around it.

In an interview, show three habits. Start from the business outcome. Say what you would not do, because strategy is also about choosing. And name the transition risk: the client still has to run the business while the change happens.`,
      summaryKo: '',
    },
    {
      id: 'cloud-economics',
      heading: { en: `Cloud economics: capex, opex, TCO and FinOps`, ko: '' },
      body: `Cloud is not automatically cheaper. It changes the shape of cost, adds flexibility, and can reduce cost when workloads are well matched to it. Say this early; interviewers like a candidate who is not a cheerleader.

Capex and opex. Capital expenditure (capex) is spending on assets the company owns, such as servers. It is recorded on the balance sheet and charged to profit gradually through depreciation. Operating expenditure (opex) is spending on services used, such as cloud consumption, and is charged to profit as it is incurred. Moving to cloud shifts spending from capex to opex. Cash may be similar over time, but reported operating profit can fall because the cost arrives sooner than depreciation would have charged it. A finance director will care about that.

Total cost of ownership (TCO). A fair comparison covers a full period, usually five years, and includes everything: hardware or consumption, data centre space and power, software licences, support staff, network and data transfer, security, and the cost of migrating. Compare like with like. A common error is to compare cloud cost with only the server cost on premises, ignoring staff, space and refresh. The opposite error is to ignore data transfer charges, support plans and the extra people needed to manage cloud spend.

Migration cost. There are one-off costs: re-engineering applications, testing, training, and running two environments in parallel. These are often larger than the annual saving, so payback can be long.

When cloud is not cheaper:

- Steady, predictable workloads at high utilisation, where owned hardware is well used.
- Very large data volumes that are read or moved out often, because of data transfer charges.
- Software licensed per processor core in ways that become dearer on cloud.
- Old applications that must be rebuilt before they work well on cloud.
- Workloads that must stay on premises for regulatory or latency reasons.

When cloud is the better answer: spiky demand, fast provisioning, ageing hardware that needs replacing, resilience across locations, and access to managed services.

FinOps is the practice of managing cloud spend as a shared responsibility between engineering, finance and the business: tagging costs to owners, setting budgets, rightsizing, switching off unused resources, and buying committed capacity at a discount. Without it, cloud bills commonly rise after migration. A good answer names FinOps as a condition of the business case, not an extra.`,
      summaryKo: '',
    },
    {
      id: 'build-buy-partner-and-debt',
      heading: { en: `Build, buy or partner, and technical debt`, ko: '' },
      body: `Build, buy or partner is a decision about differentiation and control. Build when the capability is a source of competitive advantage and nothing on the market fits. Buy (usually software as a service, SaaS) when the capability is standard, such as payroll or customer relationship management, and speed matters more than uniqueness. Partner when you need skills or capacity the company will not hold itself, or when the risk is best shared.

Criteria to use out loud:

- Differentiation: does this capability set us apart from competitors?
- Fit: how much of our process would the product force us to change?
- Speed and cost: time to value, and five-year cost including change and support.
- Control and lock-in: who owns the data and the roadmap, and what does leaving cost?
- Risk and regulation: where is the data held, and who is responsible for resilience?
- Skills: can we hire and keep people to run what we build?

Be honest about hidden costs. Building looks cheaper at first, then maintenance, security and staff turnover take over; a rough rule that many technology leaders quote is that running costs over the life of a system exceed the build cost, though the ratio varies widely. Buying looks cheaper until customisation and integration are added. SaaS fees rise with usage and at renewal.

Technical debt is the extra cost the organisation pays later because of shortcuts or ageing technology today. It is a useful metaphor but a poor measure unless you make it concrete. Ways to quantify it:

- Run cost: the share of the IT budget spent keeping old systems alive, against spending on change.
- Delivery drag: extra weeks needed to make a typical change, or the share of engineering time spent on fixes.
- Incident cost: outages and failed releases, multiplied by their business cost.
- Remediation cost: the estimated spend to bring a system to a standard, which is the debt principal.
- Risk exposure: unsupported software, known security weaknesses, and people who are the only ones who understand a system.

Not all debt should be repaid. Debt on a system that is about to be retired is cheap to ignore. Prioritise by interest: the debt that costs the most each year, or blocks a strategic change, goes first. A good interview answer picks two or three of these measures, gives an example number, and states the decision it would inform.`,
      summaryKo: '',
    },
    {
      id: 'data-strategy-and-governance',
      heading: { en: `Data strategy, governance and operating choices`, ko: '' },
      body: `A data strategy should start with use cases, not with a platform. The common failure is a large programme to collect, clean and centralise all the data, which finishes after the business has lost patience. A better sequence is: pick the three to five business decisions that better data would improve (for example pricing, fraud checks, stock levels), work out which data they need and how good it must be, then build only what those uses require. The platform grows use case by use case.

Data governance means agreed rules and owners for data: who is accountable for it, how it is defined, who may use it, and how long it is kept. In practice you need a small number of named data owners for critical data (customer, product, transactions), a shared glossary so that "active customer" means one thing, and a clear path to settle disputes. Governance that exists only as a policy document fails. It works when it is attached to real decisions and has a named person who can say no.

Data quality is measured on a few dimensions: accuracy, completeness, consistency across systems, timeliness and uniqueness (no duplicate customers). Do not try to fix everything. Ask what a data error costs in a specific process, such as failed deliveries from wrong addresses, and fix the data that is expensive when wrong. Fix errors at the source rather than cleaning downstream each time.

Data products. A data product is a dataset or service that is managed like a product: a named owner, a clear purpose, documented meaning, quality checks, an agreed service level and users who can find and trust it. The idea is to stop every team re-cleaning the same data.

Data mesh versus a central platform. Data mesh is an approach described by Zhamak Dehghani. Domain teams (for example claims, or payments) own their data as products, supported by a shared self-service platform and common rules. A central platform and central data team gather and serve all the data in one place.

The honest trade-offs:

- Central: consistent standards and economies of scale, but a bottleneck as demand grows, and the team is far from the business meaning of the data.
- Mesh: domain knowledge and speed, but it needs strong engineering in every domain, risks inconsistent definitions, and can duplicate effort.
- Many firms end up in between: a central platform and rules, with domain-owned data products where teams are mature enough.

Mesh is a poor fit for a small company or one with few data engineers. State the size and maturity before you recommend either.`,
      summaryKo: '',
    },
    {
      id: 'genai-use-cases-and-value',
      heading: { en: `Generative AI: finding, prioritising and sizing use cases`, ko: '' },
      body: `Generative AI produces text, images, code or summaries from a prompt, using a large model trained on broad data. It is most useful where work is language heavy, the answer can be checked by a person, and the cost of a wrong answer is limited. It is least useful where exact, repeatable numbers are needed, or where nobody can check the output.

Finding use cases. Work from the process, not the technology. Look for steps where staff read long documents, write routine text, search for information, or classify items. Typical groups are: summarising and drafting (claims notes, customer letters), search and question answering over internal knowledge, extracting data from documents, coding assistance, and customer service support.

Prioritising. A simple matrix scores each use case on three things:

- Value: size of the benefit, from a bottom-up estimate.
- Feasibility: data availability, integration effort, accuracy needed, and whether users will adopt it.
- Risk: customer harm, regulatory exposure, data sensitivity and reputational damage.

Plot value against feasibility, then use risk as a filter or a tie-breaker. Start with use cases that are valuable, feasible and low to medium risk, usually where a person reviews the output before it affects a customer. This builds evidence and skills before higher-risk uses.

Sizing value. Build it bottom up: number of users, times time saved per user, times the cost of that time, times the adoption rate, times the share that can be turned into cash. Time saved is capacity, not cash. It becomes savings only if the organisation reduces hours, avoids hiring, or redeploys people to work with a measurable return. Interviewers often ask for that last step, so name the cashable share and state your assumption.

Costs to include: model usage (inference, usually charged by the amount of text processed), integration and data preparation, evaluation (testing answers against known good ones, repeatedly), human review, security and legal review, monitoring, training and support. Usage costs can grow quickly when a tool succeeds, so model them at the expected volume.

From proof of concept to production. A demo that works on twenty examples is not a service. The gap includes data access and permissions, performance on messy real inputs, evaluation, security, monitoring, support and user adoption. Many pilots stall there. A good plan sets success criteria and a production budget before the pilot starts.

Measuring value. Agree a baseline before launch, measure the same metric after (handling time, error rate, quality score), compare with a group that does not use the tool where you can, and report cash and capacity separately.`,
      summaryKo: '',
    },
    {
      id: 'ai-risk-and-controls',
      heading: { en: `AI risks and the controls that answer them`, ko: '' },
      body: `Name the risk, then the control. Interviewers listen for that pairing, because lists of risks without controls sound like a warning label.

- Hallucination: the model states something false with confidence. Controls: ground answers in approved documents and show the source; limit the task to what the model does well; keep a person in the loop where errors matter; test with a fixed set of questions and track accuracy over time.
- Data leakage: staff paste confidential or personal data into a public tool, or the model reveals data it should not. Controls: approved tools with contractual terms that stop vendor training on your data; access controls that respect who may see which document; blocking or logging of sensitive inputs; clear staff guidance.
- Bias and unfair outcomes: the model treats groups differently, for example in credit or hiring. Controls: test outcomes by group before launch and after; avoid using it for decisions about individuals without a human decision; keep records so a decision can be explained.
- Intellectual property: generated text or code may reproduce protected material, or may be uncertain to own. Controls: vendor indemnities where available, code scanning, and policy on what may be generated.
- Security: prompt injection (hidden instructions in a document or web page that steer the model), and misuse of tools the model can call. Controls: limit what the model may do, validate its outputs before acting, and test for attacks.
- Dependence and cost: reliance on one supplier, price changes, model updates that change behaviour. Controls: keep prompts and tests portable, monitor performance after each model change.

Model risk management is the formal discipline of inventorying models, classifying their risk, validating them independently and monitoring them. In UK banking, the Prudential Regulation Authority's supervisory statement SS1/23 sets out principles for this. Its formal scope is firms with internal model approval, but many banks apply the ideas more widely. Generative AI is hard to validate in the traditional way because its outputs vary, so firms lean on testing against sample questions, guardrails and human review.

Governance in practice means an owner for every AI use case, a register of use cases, a risk-based approval route (light for internal drafting tools, heavy for customer decisions), and a way to switch a tool off. The three lines model applies: the business owns the risk, risk and compliance challenge it, and audit checks it independently.

In an interview, link control strength to risk level. Internal summarisation with review needs light controls. A customer-facing tool giving advice needs strong ones, and may not be worth building yet.`,
      summaryKo: '',
    },
    {
      id: 'ai-regulation',
      heading: { en: `Regulation: the EU AI Act and the UK approach`, ko: '' },
      body: `Know the shape of both regimes and the dates, and say where you have checked them. The details changed during 2026, so quote dates carefully.

The EU AI Act classifies AI systems by risk:

- Unacceptable risk: banned practices, such as certain manipulative or social scoring uses. The bans and the AI literacy duty have applied since 2 February 2025.
- High risk: systems used in areas such as employment, education, credit scoring and essential services, and AI that is a safety component of regulated products. These face requirements on risk management, data quality, documentation, human oversight, accuracy and security.
- Limited risk: mainly transparency duties, for example telling people when they are talking to a machine, and labelling some generated content.
- Minimal risk: most other uses, with no specific obligations.

General-purpose AI model providers have had their own obligations since 2 August 2025, with Commission enforcement powers from 2 August 2026.

The high-risk dates have moved. Under the original timetable most high-risk obligations would apply from 2 August 2026. The Digital Omnibus amendment, adopted by the Council on 29 June 2026, replaced that with fixed dates: 2 December 2027 for stand-alone high-risk systems of the kind listed in Annex III, and 2 August 2028 for high-risk AI embedded in regulated products. Check the Official Journal text and the Commission page before quoting these to a client, because secondary sources written before adoption still show the older date.

Who is caught? The Act has extraterritorial reach. A UK firm can be in scope if it places AI systems on the EU market or if the output of its system is used in the EU. Penalties for the most serious breaches can reach a percentage of worldwide turnover, so a UK bank with EU customers cannot ignore it.

The UK approach is different in kind. The government's 2023 white paper and its 2024 response chose not to pass a single AI law. Instead, existing regulators (the FCA, PRA, Information Commissioner's Office, Ofcom, the CMA and others) apply five cross-sector principles within their own remit: safety, security and robustness; appropriate transparency and explainability; fairness; accountability and governance; and contestability and redress. Existing law still applies, including data protection law and, for financial firms, the FCA's Consumer Duty and senior manager accountability rules. Check gov.uk for any later change, since UK policy has continued to develop.

The practical message for a UK client with EU exposure: build one governance framework that meets the stricter standard, inventory your AI systems, classify them, and let the local rules shape the details.`,
      summaryKo: '',
    },
  ],
  frameworks: [
    {
      id: 'architecture-layers',
      name: { en: `Four-layer architecture view (business, application, data, infrastructure)`, ko: '' },
      whatItIs: `A way to describe how a company's technology supports its work, split into business capabilities, the applications that serve them, the data they use and the infrastructure underneath. It follows the logic of enterprise architecture methods such as TOGAF, published by The Open Group. It is used to describe a current state, a target state and the steps between.`,
      howToUse: `Use it to structure a question about a messy technology estate. Say: "I'd map this by capability first, then see which applications and data support each one, then look at hosting." Example: for a bank with three overlapping onboarding systems, you would show one capability (onboarding) supported by three applications, then ask which should survive and what the data migration involves.`,
      whenNotToUse: `Do not use it when the problem is a single decision with clear numbers, such as one cloud migration business case: a cost model fits better. Do not draw a full architecture in a 30-minute interview. Mention the layers in a sentence, then go to the issue that matters.`,
      summaryKo: '',
    },
    {
      id: 'value-feasibility-risk',
      name: { en: `Value, feasibility and risk matrix`, ko: '' },
      whatItIs: `A prioritisation tool for technology and AI use cases. Each use case is scored on value (benefit size), feasibility (data, integration, adoption) and risk (customer harm, regulatory, security). Value against feasibility gives the picture; risk acts as a filter.`,
      howToUse: `Estimate value bottom up before scoring, and say how you scored feasibility. Example: "Claims summarisation scores high on value and feasibility with medium risk because a handler reviews the output, so it goes first. A customer-facing chatbot has lower value and high risk, so it waits."`,
      whenNotToUse: `Do not use it with invented scores; a 1 to 5 score that nobody can defend is theatre. Do not use it when one use case is clearly a legal requirement or a dependency for others: just do it. When only two options exist, a direct comparison of net value and risk is clearer.`,
      summaryKo: '',
    },
    {
      id: 'build-buy-partner-scorecard',
      name: { en: `Build, buy or partner scorecard`, ko: '' },
      whatItIs: `A table that compares the three routes on differentiation, fit, speed, five-year cost, control and lock-in, risk and skills. Weights reflect the client's priorities.`,
      howToUse: `State the one or two criteria that decide the case, then show the others briefly. Example: "For a standard HR system, differentiation is low and speed matters, so I'd buy SaaS and test integration cost. For a pricing engine that is our edge, I'd build the core and buy the commodity parts."`,
      whenNotToUse: `Do not use it as a weighted-score exercise when one criterion is a veto, such as a data residency rule that rules out some vendors. Remove those options first. Also avoid it when the real question is how to run an existing system.`,
      summaryKo: '',
    },
    {
      id: 'tco-model',
      name: { en: `Total cost of ownership model`, ko: '' },
      whatItIs: `A five-year comparison of all costs of each option: running costs, one-off costs, people, and risk or downtime costs where they can be estimated. Present it as annual steady-state cost plus one-off cost, then derive payback.`,
      howToUse: `Agree the period and scope, list cost lines for each option on the same basis, then compute annual difference and payback. Say what is left out. Example: "On premises costs £9.0m a year. Cloud costs £8.0m. The saving is £1.0m against £7.0m of one-off cost, so cost alone does not justify it."`,
      whenNotToUse: `Do not use it alone when the main benefit is speed, resilience or a forced event such as a lease ending: add a benefits case. Do not build a detailed model before you know the options; start with a rough one to see whether the decision is close.`,
      summaryKo: '',
    },
    {
      id: 'data-mesh-vs-central',
      name: { en: `Data mesh and central platform comparison`, ko: '' },
      whatItIs: `Data mesh, described by Zhamak Dehghani, makes business domains own their data as products on a shared platform. The central model keeps data and engineering in one team. The comparison sets out where each fits, based on size, maturity, and how many domains need data.`,
      howToUse: `Ask three questions: how many domains need independent data, how strong is engineering inside each, and where does the bottleneck sit today? Example: "A group with eight business units and strong local engineering can try mesh. A 2,000-person firm with a small data team should stay central."`,
      whenNotToUse: `Do not recommend mesh because it is popular, or when the real problem is poor data quality in one system: fix that first. It is also the wrong tool for a client with no data governance at all; start with owners and definitions.`,
      summaryKo: '',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: `Prioritising generative AI use cases at a UK insurer`, ko: '' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The brief`, ko: '' },
          interviewer: `Harbourline Mutual is a UK motor and home insurer with £1.2bn of gross written premium and 2.4 million policies. Its board wants to spend on generative AI this year. Staff have already proposed more than forty ideas. The chief operating officer asks you: which use cases should we do first, and what will they be worth?`,
          candidate: `Thank you. So the question is which use cases to start with and what value to expect. Before I structure it, may I ask a few questions? Then I'll suggest an approach and drive from there.`,
          notes: `Restating the question in one line and asking permission to clarify is a clean opening. A weaker candidate starts listing AI ideas straight away.`,
        },
        {
          kind: 'clarify',
          heading: { en: `Clarifying questions`, ko: '' },
          interviewer: `Go ahead. (If asked: the aim is a net cost saving plus better service. Harbourline has a cloud platform and an approved large language model service from a major provider. The board will not accept customer-facing risk this year. Budget for the first wave is about £2m one-off.)`,
          candidate: `Three questions. First, what does success mean: cost, service quality, or both? Second, what constraints do we have on data and on customer exposure? Third, what budget and timing are we working to?

So I understand: the goal is net cost saving with better service, we already have a cloud platform and an approved model service, the board wants limited customer-facing risk, and the first wave has about £2m of one-off budget. I'll treat that £2m as a cap on the first wave.`,
          notes: `Strong candidates turn the answers into constraints they use later. Note the cap and the risk appetite; both come back in the synthesis.`,
        },
        {
          kind: 'structure',
          heading: { en: `Proposed approach`, ko: '' },
          interviewer: `How would you go about it?`,
          candidate: `I'd take four steps. One, build a long list of use cases from the work itself, by looking at where staff read, write, search or classify. Two, size the value of each bottom up. Three, score feasibility and risk. Four, choose a first wave that fits the budget and risk appetite, and a second wave to test.

For criteria I'll use value, feasibility and risk. Value is the net annual benefit after running costs. Feasibility covers data access, integration and whether users will adopt it. Risk is customer harm, regulation and data sensitivity. I'll use risk as a filter, given the board's stance. Shall I start with the long list?`,
          notes: `The structure is short, ordered and tied to the clarified constraints. Offering to move on shows you are driving the case.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: `Long list of use cases`, ko: '' },
          interviewer: `Yes, please. Give me the main groups.`,
          candidate: `I'd group them by where the work sits.

In claims: summarising long claim files and notes for handlers, drafting routine letters, and extracting data from repair estimates.

In customer service: a chatbot answering policy questions, and an assistant that suggests answers to agents.

In underwriting, especially commercial lines: triaging broker submissions and extracting data from them.

In IT and operations: a coding assistant for engineers, and search over internal procedures.

In finance and risk: drafting regulatory reports and summarising audit findings.

I'd shortlist four that look the most distinct: claims summarisation, a customer chatbot, commercial underwriting triage and a coding assistant. They cover internal and external users, and low and high risk.`,
          notes: `Grouping by function beats a flat list. The candidate also shortlists, rather than analysing forty ideas.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Shortlist data`, ko: '' },
          interviewer: `Here is what the team has gathered on the four. Tell me what you take from it.`,
          candidate: `Two things stand out. Underwriting triage has the biggest claimed benefit at £2.4m but the lowest feasibility, so I'd test that number. The chatbot has the highest risk and the smallest net benefit: £0.9m benefit against £0.7m a year of running cost leaves £0.2m. I'd like to check the benefit for claims summarisation and for the coding assistant bottom up before I rank them.`,
          notes: `The candidate reads the exhibit for a message, rather than reading every number aloud, and picks the numbers to challenge.`,
          exhibit: {
            title: { en: `Shortlisted use cases: team estimates`, ko: '' },
            headers: ['Use case', 'Cashable benefit, steady state (£m a year)', 'Running cost (£m a year)', 'One-off build (£m)', 'Feasibility (1–5, 5 = easy)', 'Risk (1–5, 5 = high)'],
            rows: [
              ['A. Claims file summarisation for handlers', '1.6', '0.6', '0.9', '4', '3'],
              ['B. Customer chatbot for policy questions', '0.9', '0.7', '1.2', '3', '5'],
              ['C. Commercial underwriting triage', '2.4', '0.5', '1.5', '2', '4'],
              ['D. Coding assistant for engineers', '0.6', '0.3', '0.2', '5', '2'],
            ],
            note: 'Illustrative figures, not from any real insurer.',
          },
        },
        {
          kind: 'maths',
          heading: { en: `Check the benefits and compute payback`, ko: '' },
          interviewer: `Go ahead and check A and D. The inputs: 900 claims handlers at £42,000 loaded cost each; summarisation and letter drafting could save 12% of their time; 70% of handlers are expected to use it; half of the time saved can be turned into cash. For D: 300 engineers at £70,000, a 10% time saving, 60% adoption, and the same 50% cash share. Then compute payback for A, B, C and D using the exhibit.`,
          candidate: `For A, the handler cost base is 900 times £42,000, which is £37.8m. Twelve per cent of that is £4.536m of time saved. At 70% adoption it is £3.175m. Half is cashable, so £1.588m, which matches the team's £1.6m. Net of £0.6m running cost, A earns about £0.99m a year. With £0.9m to build, payback is about 0.9 years, or around eleven months.

For D, the cost base is 300 times £70,000, which is £21.0m. Ten per cent is £2.1m. At 60% adoption it is £1.26m, and half is £0.63m, so about £0.6m as the team says. Net of £0.3m running cost it is £0.33m a year. With £0.2m to build, payback is about 0.6 years, or seven months.

For B, net is £0.2m a year against £1.2m, so six years. For C, net is £1.9m a year against £1.5m, so under a year on paper, but I'd halve the benefit given feasibility of 2. That gives £1.2m benefit, £0.7m net, and a payback of about two years.`,
          notes: `The candidate checks the claim bottom up, states the rounding at the end, and haircuts the doubtful number rather than accepting it. Note that the benefit is capacity first and cash second.`,
          working: [
            `A: handler cost base = 900 x £42,000 = £37,800,000 (£37.8m)`,
            `A: time saved = £37.8m x 12% = £4.536m`,
            `A: after adoption = £4.536m x 70% = £3.1752m`,
            `A: cashable = £3.1752m x 50% = £1.5876m (about £1.6m)`,
            `A: net annual = £1.5876m - £0.6m = £0.9876m`,
            `A: payback = £0.9m / £0.9876m = 0.911 years (about 11 months)`,
            `D: engineer cost base = 300 x £70,000 = £21.0m`,
            `D: time saved = £21.0m x 10% = £2.1m`,
            `D: after adoption = £2.1m x 60% = £1.26m`,
            `D: cashable = £1.26m x 50% = £0.63m (about £0.6m)`,
            `D: net annual = £0.63m - £0.3m = £0.33m`,
            `D: payback = £0.2m / £0.33m = 0.606 years (about 7 months)`,
            `B: net annual = £0.9m - £0.7m = £0.2m; payback = £1.2m / £0.2m = 6.0 years`,
            `C as claimed: net = £2.4m - £0.5m = £1.9m; payback = £1.5m / £1.9m = 0.79 years`,
            `C with benefit halved: £2.4m x 50% = £1.2m; net = £1.2m - £0.5m = £0.7m; payback = £1.5m / £0.7m = 2.14 years (about 2 years)`,
            `Rounding: figures are rounded only in the final statement of each result`,
          ],
        },
        {
          kind: 'analysis',
          heading: { en: `Ranking with feasibility and risk`, ko: '' },
          interviewer: `So how do you rank them?`,
          candidate: `A and D go in the first wave. A has the best mix: about £1.0m net a year, payback under a year, feasibility 4 and medium risk because a handler reviews every summary before a decision. D is small but it is the easiest, with low risk, and it builds skills and the evaluation habits the later cases need.

C goes into a second wave as a pilot. It could be valuable, but feasibility is low, so the benefit is uncertain. I'd test it on one commercial line with a few brokers, and set a target for accuracy before we invest £1.5m.

B waits. Risk is 5 because it is customer-facing, which conflicts with the board's stance. The net value is £0.2m, and under the FCA's Consumer Duty the firm must be able to show customers get good outcomes, so a wrong answer is costly. Later, a version that suggests answers to agents, rather than answering customers, may be better.`,
          notes: `The ranking uses all three criteria and the earlier constraints. It also offers a safer variant of B, which interviewers like.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation`, ko: '' },
          interviewer: `Give me your recommendation as if the board were in the room.`,
          candidate: `I recommend starting with claims summarisation and the coding assistant, then piloting underwriting triage, and deferring the customer chatbot.

Together A and D cost £1.1m to build, within the £2m cap, and earn about £1.3m net a year, so payback is about ten months. That is modest against £1.2bn of premium. The larger prize comes from scaling what works across more processes, which needs the evaluation and governance habits we build in this wave.

The main risks are that time saved does not become cash, so we need to agree with the claims director how capacity will be used. And that summaries contain errors, so handlers review them and we test accuracy monthly. My next steps: confirm the cash share with finance, set accuracy tests for A, and design the C pilot. I have not included programme and governance costs, which might be around £0.5m, so I would add them before approval.`,
          notes: `The answer comes first, then numbers, risks and next steps. The combined figures check: build 0.9 + 0.2 = £1.1m; net 0.9876 + 0.33 = £1.3176m (about £1.3m); payback 1.1 / 1.3176 = 0.83 years, about ten months.`,
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: `Cloud migration business case for a freight company`, ko: '' },
      format: 'interviewer-led',
      level: 'consultant',
      minutes: 25,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The brief`, ko: '' },
          interviewer: `Northgate Freight is a UK road freight company with £850m of revenue. It runs about 1,100 servers in two data centres. The lease on one data centre ends in 24 months. The chief information officer proposes moving everything to public cloud over 18 months. The finance director is sceptical. You are asked to assess the business case. First question: what would you want to know before you build a model?`,
          candidate: `I'd want to know four things. What is driving the proposal: cost, resilience, speed, or the lease? What does the estate look like: age of hardware, how steady the workloads are, and which applications are hard to move? What are the constraints: regulation, data location, contracts and skills? And what is the current annual run cost and what do the current plans for hardware refresh look like? I'd also ask whether the lease can be extended and at what price, because that sets the cost of doing nothing.`,
          notes: `The last question matters most. The baseline for a business case is the realistic alternative, not the status quo with no change.`,
        },
        {
          kind: 'structure',
          heading: { en: `Structuring the case`, ko: '' },
          interviewer: `Good. Assume the lease can be renewed at the same cost. How would you structure the business case?`,
          candidate: `I'd compare two options over five years: stay and refresh, or migrate to cloud. For each I'd build the annual steady-state cost, then the one-off costs, then the benefits that cost does not capture.

On the cost side I'd include hardware or cloud consumption, data centre space and power, software licences, staff, network and data transfer, and cloud management. One-off costs are the migration programme, re-engineering, training and running both environments in parallel.

Beyond cost, I'd look at resilience, speed of provisioning, and risk. Then I'd derive the annual saving and payback, and test sensitivity. Finally I'd look at which workloads should move and which should not, because migrating everything may not be optimal.`,
          notes: `The structure has a clear logic: two options, three types of cost and benefit, then sensitivity. It flags selective migration early.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `The cost comparison`, ko: '' },
          interviewer: `Here is the cost comparison the team prepared. What do you notice?`,
          candidate: `Three things. The cloud option is only £1.0m a year cheaper, out of £9.0m. The saving is small because consumption is a large line at £3.4m, and software licences do not change. And some on-premises costs stay: £0.3m for data centre space for legacy systems, and £1.2m of staff, because the team is retrained rather than reduced. I'd also point out that cloud adds costs that on-premises does not have: £0.4m for cloud cost management and a higher £0.9m for network and data transfer. Does the model assume any commitment discount?`,
          notes: `The candidate reads the exhibit for the story, asks the right question about assumptions and notices costs that appear on one side only.`,
          exhibit: {
            title: { en: `Annual steady-state cost, year 3 (£m)`, ko: '' },
            headers: ['Cost line', 'Stay and refresh (on premises)', 'Migrate (public cloud)'],
            rows: [
              ['Hardware depreciation and refresh', '3.0', '0.0'],
              ['Data centre space and power', '2.2', '0.3'],
              ['Infrastructure staff', '1.5', '1.2'],
              ['Cloud consumption (compute, storage)', '0.0', '3.4'],
              ['Software licences', '1.8', '1.8'],
              ['Network, data transfer and support', '0.5', '0.9'],
              ['Cloud cost management (FinOps)', '0.0', '0.4'],
              ['Total', '9.0', '8.0'],
            ],
            note: 'Illustrative figures. One-off migration programme £5.0m plus £2.0m of parallel running, £7.0m in total.',
          },
        },
        {
          kind: 'maths',
          heading: { en: `Saving and payback`, ko: '' },
          interviewer: `Check the totals. Then compute the annual saving and the simple payback on the £7.0m one-off cost.`,
          candidate: `On premises: 3.0 plus 2.2 plus 1.5 plus 0 plus 1.8 plus 0.5 plus 0 gives £9.0m, which matches. Cloud: 0 plus 0.3 plus 1.2 plus 3.4 plus 1.8 plus 0.9 plus 0.4 gives £8.0m, which also matches. The annual saving is £1.0m. Simple payback on £7.0m is seven years.

Seven years is longer than the typical life of the hardware we would be replacing, so on cost alone this does not justify the move.`,
          notes: `Checking the totals before using them is a good habit; an error in an exhibit is a common test. Say what the number means, not only what it is.`,
          working: [
            `On premises total = 3.0 + 2.2 + 1.5 + 0.0 + 1.8 + 0.5 + 0.0 = 9.0`,
            `Cloud total = 0.0 + 0.3 + 1.2 + 3.4 + 1.8 + 0.9 + 0.4 = 8.0`,
            `Annual saving = 9.0 - 8.0 = £1.0m`,
            `One-off = £5.0m programme + £2.0m parallel running = £7.0m`,
            `Simple payback = 7.0 / 1.0 = 7.0 years`,
          ],
        },
        {
          kind: 'analysis',
          heading: { en: `Why cloud is not cheaper here, and what to do`, ko: '' },
          interviewer: `Why is the saving so small, and what would you do about it?`,
          candidate: `The saving is small because most of the cost does not change: licences are the same, and cloud consumption is priced for flexibility that steady workloads do not need. Cloud is not cheaper for steady, high-utilisation workloads, for licences priced per core, or for data that moves a lot.

I'd do three things. First, rightsize and commit: if 70% of consumption is steady, buying committed capacity at a discount helps. Second, migrate selectively. Move the spiky workloads, such as route planning peaks and web traffic, and those on ageing hardware. Leave steady large databases for a later wave or keep them in colocation. Third, set up cost management from day one, because cloud bills tend to grow after migration.

I'd also check the one-off cost. Re-platforming everything is expensive; rehosting simple applications as they are is cheaper, though it saves less.`,
          notes: `The answer explains the cause before the fix, and offers three actions. A weaker answer says "negotiate with the vendor" and stops.`,
        },
        {
          kind: 'maths',
          heading: { en: `Sensitivity: commitment and resilience`, ko: '' },
          interviewer: `Assume a commitment discount of 20% can be applied to 70% of the £3.4m consumption. Separately, the company has about two outages a year, averaging four hours each, and each hour costs about £120,000 in missed deliveries. Cloud could halve the outage hours. Recompute payback, first with the discount, then with the resilience benefit added.`,
          candidate: `The discount applies to 70% of £3.4m, which is £2.38m. Twenty per cent of that is £0.476m. The saving rises from £1.0m to £1.476m, and payback falls to £7.0m divided by £1.476m, about 4.7 years.

For resilience, two outages of four hours is eight hours a year, at £120,000 an hour, which is £0.96m a year. Halving it is £0.48m. Adding that gives £1.956m a year and a payback of about 3.6 years.

I'd be careful with the resilience number. It is an estimate, and outage cost is hard to prove. If I halve it to £0.24m, the saving is £1.716m and payback is about 4.1 years. So the case improves, but it stays close to four years.`,
          notes: `The candidate separates hard savings from soft benefits and tests the soft one. Rounding is done only at the end.`,
          working: [
            `Discountable consumption = £3.4m x 70% = £2.38m`,
            `Discount saving = £2.38m x 20% = £0.476m`,
            `Saving with discount = £1.0m + £0.476m = £1.476m`,
            `Payback with discount = 7.0 / 1.476 = 4.742 years (about 4.7)`,
            `Outage hours = 2 x 4 = 8 hours a year; cost = 8 x £120,000 = £0.96m`,
            `Resilience benefit = £0.96m x 50% = £0.48m`,
            `Saving with discount and resilience = £1.476m + £0.48m = £1.956m`,
            `Payback = 7.0 / 1.956 = 3.579 years (about 3.6)`,
            `With resilience benefit halved: £0.24m; saving = £1.476m + £0.24m = £1.716m; payback = 7.0 / 1.716 = 4.079 years (about 4.1)`,
          ],
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation to the finance director`, ko: '' },
          interviewer: `The finance director asks for your recommendation in two minutes.`,
          candidate: `I recommend a staged migration, not the full move in 18 months. On cost alone, the full move pays back in seven years. With a commitment discount and a realistic resilience benefit it pays back in about four years, which is borderline against hardware that would otherwise be refreshed.

So I'd start with the workloads where cloud is clearly better: spiky ones and those on ageing hardware. That should deliver most of the benefit for a smaller one-off cost. I'd keep steady large databases where they are until the numbers justify moving them, and I'd renegotiate or reduce the data centre footprint rather than exit it at once.

Three conditions: cost management in place before the first workload moves, a tested outage-cost number from operations, and a decision gate after the first wave. The main risk is that migration cost grows, so I'd fix the scope of wave one and track actual against £7.0m.`,
          notes: `The recommendation is a decision, not a summary. It gives conditions and a gate, which show the candidate respects the finance director's scepticism.`,
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q01',
      q: `How would you link a company's IT strategy to its business strategy?`,
      qKo: '',
      level: 'consultant',
      answer: `I'd work down from the business strategy, not up from the technology. First I'd list the strategic priorities, for example growing in a new segment or cutting cost to serve. Second, I'd translate each into the business capabilities it needs, such as onboarding or pricing. Third, I'd map which applications, data and infrastructure support each capability and how well they do it. The gaps and overlaps become the IT agenda.

I'd then rank the agenda by contribution to the strategy, not by technical interest, and sequence it by dependency and risk. Each investment needs a named business owner and a measure of success.

Two cautions. A strategy that is only a project list fails the test: ask what each project changes for customers or cost. And IT also has to keep the business running, so I'd separate run, grow and transform spending and look at the balance.`,
      strongIncludes: [
        `Starts from business outcomes and capabilities`,
        `Maps applications, data and infrastructure to capabilities`,
        `Names a business owner and a measure`,
        `Separates run from change spending`,
      ],
      summaryKo: '',
    },
    {
      id: 'q02',
      q: `What is the difference between capex and opex, and why does it matter when moving to cloud?`,
      qKo: '',
      level: 'consultant',
      answer: `Capex is spending on assets the company owns, recorded on the balance sheet and charged to profit gradually through depreciation. Opex is spending on services as they are used, charged to profit as incurred. Cloud moves spending from capex to opex.

It matters for three reasons. First, reported profit: opex hits profit when it is incurred, whereas depreciation spreads the cost, so operating profit can look worse in the early years even if cash is similar. Second, flexibility: opex can be scaled up and down, while capex commits cash in advance. Third, control: variable spending can drift upwards unless someone owns it, which is why finance and engineering need FinOps.

I'd also say that some companies and investors prefer one pattern over the other, and that tax treatment can differ. I'd check both with the finance director, because the right answer depends on the client's priorities, such as earnings targets.`,
      strongIncludes: [
        `Defines both clearly`,
        `Links to reported profit versus cash`,
        `Mentions flexibility and drift in variable spend`,
        `Names FinOps as the control`,
      ],
      summaryKo: '',
    },
    {
      id: 'q03',
      q: `When is public cloud not the cheaper option?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `Cloud is often dearer for steady, predictable workloads that keep servers fully used. Owned hardware, once bought, has a low marginal cost, whereas cloud charges for flexibility you may not use.

Other cases: workloads with very large data volumes that are moved or read out often, because data transfer charges add up; software licensed per core in ways that cost more on cloud; old applications that must be rebuilt before they run efficiently; and workloads that must stay on premises for regulatory or latency reasons.

The comparison also depends on what you count. On-premises figures that leave out staff, space or refresh make cloud look dear. Cloud figures that leave out migration, data transfer and management make it look cheap. I'd compare five-year total cost of ownership on the same scope.

So the answer is workload by workload. Cloud usually wins for spiky demand, ageing hardware and fast provisioning. It rarely wins on cost alone for steady, large, well-utilised systems.`,
      strongIncludes: [
        `Names steady, high-utilisation workloads first`,
        `Mentions data transfer and licensing`,
        `Insists on like-for-like total cost`,
        `Concludes workload by workload`,
      ],
      summaryKo: '',
    },
    {
      id: 'q04',
      q: `What is FinOps, and why would a client need it?`,
      qKo: '',
      level: 'consultant',
      answer: `FinOps is the practice of managing cloud spending as a shared responsibility of engineering, finance and the business. A client needs it because cloud costs are variable and are created by many small engineering decisions, so a central team cannot control them alone.

The core practices are: tag every resource to an owner and a product so costs can be allocated; give teams budgets and show them their spending; rightsize and switch off unused resources; and buy committed capacity at a discount for steady use. Regular reviews compare forecast with actual.

Without it, bills often rise after migration as teams leave resources running and over-size them. The benefit case for cloud can then disappear. So I'd treat FinOps as a condition of the business case and include its running cost, a small team in a mid-sized company, in the cost model.`,
      strongIncludes: [
        `Defines shared responsibility across engineering and finance`,
        `Gives concrete practices such as tagging and rightsizing`,
        `Explains the risk of rising bills`,
        `Includes its cost in the model`,
      ],
      summaryKo: '',
    },
    {
      id: 'q05',
      q: `A retailer asks whether to build or buy a new customer loyalty platform. How do you advise?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I'd start with differentiation. If the loyalty scheme is a main reason customers choose the retailer, owning key parts of it may be worth it. If it is a standard points scheme, buying is likely better, because the vendor has spread the cost over many clients.

Then I'd test the other criteria: fit (how many of our rules does the product force us to change), speed (time to launch), five-year cost including integration and support, control of customer data, lock-in and exit cost, and the skills we have to run a build.

A common answer is a hybrid: buy the commodity platform and build the parts that are distinctive, such as personalised offers, on top. I'd also warn about hidden costs. Builds need ongoing staff and security work. Bought platforms charge for usage and customisation, and prices rise at renewal.

My recommendation would depend on the scheme's role in strategy, but I'd lean to buy and extend, and I'd test it with a five-year cost comparison.`,
      strongIncludes: [
        `Starts with differentiation`,
        `Uses clear criteria including lock-in`,
        `Suggests a hybrid where sensible`,
        `Names hidden costs on both sides`,
        `Commits to a lean`,
      ],
      summaryKo: '',
    },
    {
      id: 'q06',
      q: `How would you quantify a client's technical debt?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I'd turn it into costs and risks that a finance director can read. Four measures work well.

First, run cost: the share of IT spend that keeps old systems alive, compared with spend on change. Second, delivery drag: how many extra weeks a typical change takes on the old system, or the share of engineering time spent on fixes. Third, incident cost: outages and failed releases multiplied by what each hour or incident costs the business. Fourth, remediation cost: the estimated spend to bring the system to a standard, which is the principal of the debt.

I'd add risk exposure: unsupported software, security weaknesses and key-person dependence.

Then I'd prioritise by interest, not by size. The debt that costs most each year, or blocks a strategic change, goes first. Debt on a system due for retirement should usually be left. The output is a short list with a cost, a benefit and a decision for each, not a score.`,
      strongIncludes: [
        `Converts debt into money and time`,
        `Gives at least three measures`,
        `Distinguishes principal from interest`,
        `Says some debt should not be repaid`,
      ],
      summaryKo: '',
    },
    {
      id: 'q07',
      q: `A chief executive says, "We need a data strategy." Where do you start?`,
      qKo: '',
      level: 'consultant',
      answer: `I'd start with the business decisions that better data would improve, not with a platform. I'd ask the leadership which three to five decisions matter most, such as pricing, fraud checks or stock levels, and what each is worth.

For each, I'd work out which data is needed, how good it must be, where it sits today and who owns it. That gives a short list of use cases with a value, a data requirement and a gap.

Then I'd define the minimum foundations those use cases need: named data owners, shared definitions for critical data, and a platform sized for the first uses. The platform grows use case by use case.

The common failure is a large programme to collect and clean everything, which delivers value late. I'd also set up a way to measure whether the data work changed any decision, so the programme earns its funding.`,
      strongIncludes: [
        `Starts from decisions and value`,
        `Links use cases to data requirements`,
        `Builds foundations incrementally`,
        `Warns against the clean-everything programme`,
      ],
      summaryKo: '',
    },
    {
      id: 'q08',
      q: `Would you recommend a data mesh or a central data platform?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `It depends on size, maturity and where the bottleneck is. I'd ask three questions: how many domains need data independently, how strong is engineering inside each, and what is slowing delivery today?

A central platform gives consistent standards and economies of scale, but it becomes a queue as demand grows, and the central team is far from the meaning of the data. Data mesh, as described by Zhamak Dehghani, gives domains ownership of their data as products on a shared platform. It brings speed and domain knowledge, but needs engineering capability in every domain, strong shared rules, and can duplicate work or create inconsistent definitions.

For a mid-sized firm with a small data team, I'd stay central. For a large group with several mature business units and a queue of requests, I'd move towards mesh in steps, starting with two domains. Many firms end up between the two.

I'd never recommend it before basic governance exists.`,
      strongIncludes: [
        `Asks diagnostic questions first`,
        `States trade-offs for both options`,
        `Ties the answer to size and maturity`,
        `Suggests a staged route`,
      ],
      summaryKo: '',
    },
    {
      id: 'q09',
      q: `What is a data product, and how is it different from a dataset?`,
      qKo: '',
      level: 'consultant',
      answer: `A data product is a dataset or data service that is managed like a product for its users. A plain dataset is just data in a table. A data product has a named owner, a clear purpose and audience, documented definitions, quality checks, an agreed service level (for example, updated daily by 7am) and a way for users to find and request it.

The point is trust and reuse. Without this, each team re-cleans the same customer data, gets slightly different answers and loses confidence. With a data product, a team can use the "customer" product knowing who is accountable and how fresh it is.

An example: a bank's "transaction history" product, owned by the payments team, used by fraud, marketing and credit risk.

The limit is cost. Treating every dataset as a product is wasteful; I'd do it for the data that several teams use and where errors are expensive.`,
      strongIncludes: [
        `Lists owner, definitions, quality and service level`,
        `Explains trust and reuse`,
        `Gives a concrete example`,
        `Notes it is not worth it for every dataset`,
      ],
      summaryKo: '',
    },
    {
      id: 'q10',
      q: `How would you decide how much to invest in data quality?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I'd invest where bad data is expensive, not everywhere. First I'd pick the processes that depend most on the data, such as billing, delivery or regulatory reporting. Second, I'd measure how often the data is wrong on the dimensions that matter: accuracy, completeness, consistency, timeliness and duplicates. Third, I'd put a cost on the errors: failed deliveries, rework, penalties, lost sales.

That gives a price for poor quality in each process. I'd compare it with the cost of fixing it. Fixing at the source, for example making a field mandatory at entry, usually costs less than cleaning downstream repeatedly.

I'd also set a target "good enough" level for each use. Fraud scoring may need 99% accuracy in one field, whereas a marketing report may tolerate 90%.

Finally, I'd assign an owner for each critical data item. Quality work without an owner decays within a year.`,
      strongIncludes: [
        `Targets critical processes, not all data`,
        `Prices the cost of errors`,
        `Prefers fixing at source`,
        `Sets fit-for-purpose targets and owners`,
      ],
      summaryKo: '',
    },
    {
      id: 'q11',
      q: `How would you prioritise generative AI use cases for a client?`,
      qKo: '',
      level: 'consultant',
      answer: `I'd build a long list from the work itself: steps where people read, write, search or classify. Then I'd score each on value, feasibility and risk.

Value comes from a bottom-up estimate: users, times time saved, times cost of time, times adoption, times the share that becomes cash. Feasibility covers data access, integration effort, the accuracy needed and whether users will adopt it. Risk covers customer harm, regulation, data sensitivity and reputation.

I'd plot value against feasibility, and use risk as a filter or tie-breaker. The first wave should be valuable, feasible and low to medium risk, typically internal tools where a person reviews the output. It gives evidence, builds skills and creates the testing and governance habits needed for higher-risk uses.

I'd avoid scoring by gut feel. If a score cannot be defended with a number or a fact, I'd say so and test it in a small pilot first.`,
      strongIncludes: [
        `Builds the list from processes`,
        `Uses value, feasibility and risk`,
        `Sizes value bottom up`,
        `Chooses a low-risk first wave deliberately`,
      ],
      summaryKo: '',
    },
    {
      id: 'q12',
      q: `Why do so many generative AI pilots never reach production?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `Because a pilot proves that something can work on a small, tidy sample, and production has to work on everything, every day, safely.

The main gaps are these. Data: real inputs are messy, and access and permissions are harder than in a pilot. Quality: accuracy on twenty examples does not predict accuracy on twenty thousand, so a proper evaluation set is needed. Integration: the tool must fit into the systems and workflow people use, or they will not adopt it. Controls: security, privacy, legal review and monitoring take time. Cost: usage costs at full volume can differ greatly from pilot costs. Ownership: no one is accountable for running it.

To close the gap, I'd set success criteria and a production budget before the pilot starts, include a business owner and risk and security staff from the beginning, and plan the evaluation approach early.

A pilot without a decision date and a funded route to production is an experiment, not a step towards value.`,
      strongIncludes: [
        `Contrasts sample success with production reality`,
        `Names at least four specific gaps`,
        `Suggests criteria and budget before the pilot`,
        `Mentions ownership and adoption`,
      ],
      summaryKo: '',
    },
    {
      id: 'q13',
      q: `What does it really cost to run a generative AI tool, beyond the licence?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `Licence or model usage is often the smaller part. I'd list six cost groups.

Inference: the charge for each request, usually based on the amount of text processed, which grows with volume and with longer documents. Integration and data preparation: connecting to internal systems and cleaning the documents the tool uses. Evaluation: building a test set and rerunning it whenever the model, prompt or data changes. Human review: time that people spend checking outputs, which may cancel part of the time saved. Security, legal and risk: reviews, testing and monitoring. Support and change: training, help desk and a team to maintain prompts and fix issues.

I'd model costs at expected volume, not pilot volume, and I'd include a range because model prices and usage patterns change.

In a business case, I'd net these against cashable benefits only. If review time eats half the time saved, the value falls by half, and the client should see that before approving.`,
      strongIncludes: [
        `Lists inference, evaluation and human review`,
        `Models at production volume`,
        `Nets costs against cashable benefit`,
        `Recognises review time can offset savings`,
      ],
      summaryKo: '',
    },
    {
      id: 'q14',
      q: `How do you control hallucination in a tool used by claims handlers?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I'd use layers of control, because no single measure removes the problem.

Design: ground answers in the claim file and approved procedures, and show the source passage next to each statement so the handler can check it quickly. Scope: restrict the tool to summarising and drafting, and do not let it decide coverage or payment. Process: keep a handler in the loop for anything that reaches a customer, and make review easy rather than optional. Testing: build a set of real, anonymised claims with known good summaries, score the tool against it before launch, and re-run it after every model or prompt change. Monitoring: sample live outputs each month, track error rates and handler corrections, and set a threshold at which the tool is paused.

I'd also train handlers on typical failures, such as wrong dates and invented details, because reviewers who trust the tool too much miss errors.

The residual risk is accepted by a named owner, which is a governance decision, not a technical one.`,
      strongIncludes: [
        `Uses layered controls, not one fix`,
        `Grounds output and shows sources`,
        `Defines a test set and monitoring threshold`,
        `Keeps a human decision and a named risk owner`,
      ],
      summaryKo: '',
    },
    {
      id: 'q15',
      q: `Staff at a law firm are pasting client documents into a public AI chatbot. What do you recommend?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I'd treat it as both a risk to contain now and a demand to meet. Banning alone rarely works, because staff use the tools to save time and will find a way.

Immediately: issue clear guidance on what may and may not be entered, ask staff to stop using public tools for client material, and look at logs to understand scale. Check whether any client data has been exposed and whether notification duties to clients or the Information Commissioner's Office arise; that needs legal advice.

Next: provide an approved alternative with contractual terms that stop the vendor using the firm's data to train models, with access controls matching who may see which document. Add technical measures such as blocking known public tools on firm devices, or logging and flagging sensitive inputs.

Then: set a short AI use policy, train staff, and name an owner. Review after three months to see whether the approved tool replaced the public one.

The aim is to move the demand to a safe route.`,
      strongIncludes: [
        `Acts now and fixes the cause`,
        `Assesses exposure and notification duties`,
        `Offers an approved alternative`,
        `Combines policy, training and technical controls`,
      ],
      summaryKo: '',
    },
    {
      id: 'q16',
      q: `Explain the EU AI Act's risk tiers to a UK client, and say what has changed on dates.`,
      qKo: '',
      level: 'senior-consultant',
      answer: `The Act sorts AI systems into four tiers. Unacceptable risk uses are banned, and those bans and the AI literacy duty have applied since 2 February 2025. High-risk systems, such as those used in employment, credit scoring, education and essential services, face requirements on risk management, data quality, documentation, human oversight and security. Limited-risk systems mainly carry transparency duties, such as telling people they are dealing with a machine. Minimal-risk uses have no specific duties.

Providers of general-purpose AI models have had obligations since 2 August 2025.

On dates, the Digital Omnibus amendment, finally adopted by the Council on 29 June 2026, moved the high-risk obligations to fixed dates: 2 December 2027 for stand-alone high-risk systems and 2 August 2028 for those embedded in regulated products. Earlier material that cites 2 August 2026 is out of date for those obligations.

For a UK client, the Act can apply if they place AI on the EU market or their system's output is used in the EU. I'd start with an inventory and classification of their systems, and I'd confirm the current dates against the Commission and Official Journal before advising.`,
      strongIncludes: [
        `Names all four tiers with examples`,
        `States the 2027 and 2028 dates correctly`,
        `Explains why a UK firm may be in scope`,
        `Recommends inventory and classification first`,
      ],
      summaryKo: '',
    },
    {
      id: 'q17',
      q: `How does the UK approach to AI regulation differ from the EU's, and what does it mean for a UK bank?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `The EU passed a single, risk-tiered law. The UK has so far chosen a principles-based approach: its 2023 white paper and 2024 response asked existing regulators to apply five cross-sector principles within their own remits. These are safety, security and robustness; appropriate transparency and explainability; fairness; accountability and governance; and contestability and redress.

For a UK bank, there is no AI-specific statute to comply with. But existing rules already apply: data protection law, the FCA's Consumer Duty, senior manager accountability, operational resilience and, for firms in scope, the PRA's model risk management expectations in SS1/23. Regulators judge AI uses by those standards.

If the bank has EU customers or operations, the EU Act may also apply, so many banks build one governance framework to the stricter standard.

I'd add two cautions: UK policy has continued to develop since 2024, so I'd check gov.uk and the regulators' latest statements, and a principles approach gives less certainty, so documented reasoning matters more.`,
      strongIncludes: [
        `Contrasts one law with sector regulators applying principles`,
        `Lists the five principles accurately`,
        `Links to existing rules such as Consumer Duty and SS1/23`,
        `Suggests one framework to the stricter standard`,
      ],
      summaryKo: '',
    },
    {
      id: 'q18',
      q: `A board has spent £6m on AI over 18 months and cannot see any profit impact. What would you tell them?`,
      qKo: '',
      level: 'manager',
      answer: `I'd say the first job is to find out why, because there are four likely causes and they need different fixes.

One, the benefits are real but not cashed: time saved has gone into capacity and nobody agreed how to use it. Two, the use cases were chosen for interest, not value, and sit in low-value processes. Three, pilots never reached scale, so the benefit is small relative to the cost. Four, benefits exist but were never measured against a baseline.

I'd take an inventory of every use case with spend, users, adoption and measured impact. Then I'd classify each as scale, fix, or stop. I'd redirect money from the stop group to two or three processes with real volume, where the profit lever is clear, and I'd agree with each business owner how freed capacity will be used, for example not backfilling roles or taking on more volume.

I'd also set up quarterly value reporting with finance. Finally, I'd be honest with the board: some of the £6m bought learning and infrastructure, and that has a value, but they should not expect all of it to show as profit.`,
      strongIncludes: [
        `Diagnoses causes before prescribing`,
        `Uses an inventory with scale, fix or stop`,
        `Links capacity to cash through owners`,
        `Reports honestly on learning versus return`,
      ],
      summaryKo: '',
    },
    {
      id: 'q19',
      q: `A UK bank runs a 25-year-old core banking system. Describe a target architecture and the transition states, and the main risks.`,
      qKo: '',
      level: 'manager',
      answer: `I'd start from what the bank needs: faster product change, lower run cost, resilience and better data. Then I'd define a target state with modular services around a smaller core, a shared data layer and APIs for channels and partners.

Getting there in one step, a so-called big bang replacement, carries the highest risk, because the system holds every account and the bank must keep running. So I'd define transition states, each safe to operate. Typically: first, put an API layer around the old core so new services can be built without touching it; second, move one product line or customer segment at a time to the new core, running both in parallel; third, retire parts of the old system as they empty.

Each state costs money for temporary connections and reconciliations, which should be in the business case. Main risks are data migration errors, dual-running cost, loss of key staff who know the old system, regulatory scrutiny of operational resilience, and programme fatigue over several years.

I'd set decision gates after each state, so the board can stop or change course with the value achieved so far.`,
      strongIncludes: [
        `Starts from business needs`,
        `Defines safe, incremental transition states`,
        `Counts temporary integration and dual-running cost`,
        `Names data migration, key-person and resilience risks`,
        `Uses decision gates`,
      ],
      summaryKo: '',
    },
    {
      id: 'q20',
      q: `How would you set up model risk governance for generative AI in a UK bank, given it cannot be validated like a credit model?`,
      qKo: '',
      level: 'manager',
      answer: `I'd extend the existing model risk framework rather than build a new one, and make controls proportionate to the use. The PRA's SS1/23 gives the structure: identify and classify models, set governance, control development and use, validate independently and manage risk with mitigants. I'd note that the supervisory statement formally applies to firms with internal model approval, but it is a sensible reference for others.

First, an inventory and a risk tier for every generative AI use. An internal drafting tool is low tier; a tool influencing customer outcomes is high tier.

Second, validation adapted to the technology. Outputs vary, so instead of a single accuracy figure, validators test against a fixed set of cases, adversarial prompts and edge cases, and judge the use case's guardrails, not only the model. Third, ongoing monitoring with thresholds and a switch-off. Fourth, clear ownership under the Senior Managers regime, and the three lines model: the business owns the risk, second line challenges, internal audit checks.

Also vendor risk: the model is usually a third party's, can change without notice, and the bank must be able to retest after each update.

High-tier uses should keep human decision-making.`,
      strongIncludes: [
        `Extends the existing framework using SS1/23`,
        `Tiers use cases by risk`,
        `Adapts validation to variable outputs`,
        `Covers monitoring, ownership and vendor change`,
      ],
      summaryKo: '',
    },
  ],
  mistakes: [
    { en: `Treating technology as the goal. Recommending cloud, mesh or generative AI without saying which business outcome improves and by how much.`, ko: '' },
    { en: `Comparing cloud cost with only the server line on premises, or comparing on-premises cost with cloud and leaving out migration, data transfer and management.`, ko: '' },
    { en: `Counting time saved as cash. Capacity becomes savings only if hours, hiring or headcount actually change.`, ko: '' },
    { en: `Using jargon without translating it. Say "a place where staff can safely use an AI tool" before "enterprise LLM platform".`, ko: '' },
    { en: `Describing risks without controls. Name the control and who owns it each time you name a risk.`, ko: '' },
    { en: `Treating a proof of concept as a finished service. Always mention the production gap and its cost.`, ko: '' },
    { en: `Quoting regulation dates from memory. Say where you checked them, and note that the EU high-risk dates were moved in 2026.`, ko: '' },
    { en: `Recommending a fashionable model, such as data mesh, without asking about size, maturity and the real bottleneck.`, ko: '' },
    { en: `Forgetting the transition. A target architecture without safe intermediate states is a drawing, not a plan.`, ko: '' },
  ],
  koreanTips: [
    {
      title: { en: `Give the recommendation before the technical detail`, ko: `기술 설명보다 권고안을 먼저 말하세요` },
      body: {
        en: `Technical candidates often explain how a system works before saying what they advise. Interviewers want the decision first, then the two or three reasons, then the detail if they ask.`,
        ko: `기술 배경이 있는 지원자는 결론보다 시스템 설명을 먼저 하는 경우가 많습니다. 면접관은 결정을 먼저 듣고, 이유 두세 가지를 들은 뒤, 필요할 때 세부 내용을 묻습니다.`,
      },
      example: {
        weak: `Cloud has elastic compute, managed services and several pricing models, so there are many factors to consider before we decide.`,
        strong: `I'd migrate the spiky workloads first and keep the steady databases where they are, because that gives most of the benefit for the lowest one-off cost.`,
      },
    },
    {
      title: { en: `Explain technical terms in one plain sentence`, ko: `기술 용어는 쉬운 문장 한 줄로 설명하세요` },
      body: {
        en: `Korean technology teams often use English acronyms freely. In a UK interview, add a short plain definition the first time, as if speaking to a finance director. It shows you understand the idea, not only the word.`,
        ko: `한국 IT 조직에서는 영어 약어를 그대로 쓰는 일이 흔합니다. 영국 면접에서는 처음 쓸 때 재무 책임자에게 말하듯 짧고 쉬운 정의를 덧붙이세요. 단어가 아니라 개념을 이해하고 있음을 보여 줍니다.`,
      },
      example: {
        weak: `We need FinOps and a proper TCO for the IaaS migration.`,
        strong: `We need FinOps, which means engineering and finance sharing responsibility for cloud spend, and a five-year total cost comparison for the migration.`,
      },
    },
    {
      title: { en: `Challenge an exhibit politely`, ko: `자료의 수치는 정중하게 되물으세요` },
      body: {
        en: `If a number looks doubtful, say so as a question about the assumption, not as a criticism of the interviewer. Asking "what does this figure assume?" is a strength in consulting, not a lack of respect.`,
        ko: `수치가 의심스러우면 면접관을 비판하지 말고 가정에 대한 질문으로 바꾸어 말하세요. 컨설팅에서는 "이 수치는 무엇을 가정하나요?"라는 질문이 무례가 아니라 강점입니다.`,
      },
      example: {
        weak: `This number may be wrong.`,
        strong: `Could I check what this £2.4m assumes about adoption? I'd like to test it before I rely on it.`,
      },
    },
    {
      title: { en: `Say "I would" and state your assumption`, ko: `"I would"로 말하고 가정을 밝히세요` },
      body: {
        en: `In technology questions, many candidates answer with "it depends" and stop. Say what it depends on, then commit to a view under a stated assumption. This shows judgement.`,
        ko: `기술 질문에서 "경우에 따라 다릅니다"라고만 답하고 멈추는 지원자가 많습니다. 무엇에 달려 있는지 말한 뒤, 명시한 가정 아래에서 입장을 정하세요. 판단력을 보여 주는 방법입니다.`,
      },
      example: {
        weak: `It depends on the situation, so I can't say if build or buy is better.`,
        strong: `It depends mainly on differentiation. If this is a standard capability, I'd buy, and I'd confirm that by comparing five-year cost.`,
      },
    },
    {
      title: { en: `Talk through your arithmetic aloud`, ko: `계산 과정을 소리 내어 설명하세요` },
      body: {
        en: `For payback and sizing, say each step as you go: the inputs, the multiplication and the unit. Silent calculation makes interviewers worry. Round only at the end and say that you are doing so.`,
        ko: `회수 기간이나 규모 추정에서는 입력값, 곱셈, 단위를 한 단계씩 말하면서 계산하세요. 말없이 계산하면 면접관이 불안해합니다. 반올림은 마지막에만 하고, 그렇게 한다고 말하세요.`,
      },
    },
  ],
  glossary: [
    { en: `Enterprise architecture`, ko: `전사 아키텍처`, definition: { en: `A description of how a company's business capabilities, applications, data and infrastructure fit together, now and in future.`, ko: '' } },
    { en: `Target state and transition state`, ko: `목표 상태 및 전환 상태`, definition: { en: `The target state is where the architecture should end up; transition states are the working steps in between.`, ko: '' } },
    { en: `Capex and opex`, ko: `자본적 지출(CAPEX)과 운영 비용(OPEX)`, definition: { en: `Capex buys assets that are depreciated over time; opex pays for services as they are used.`, ko: '' } },
    { en: `Total cost of ownership (TCO)`, ko: `총소유비용(TCO)`, definition: { en: `The full cost of an option over its life, including running, one-off and people costs.`, ko: '' } },
    { en: `FinOps`, ko: `파이낸스옵스(FinOps)`, definition: { en: `A practice in which engineering, finance and the business share responsibility for managing cloud spending.`, ko: '' } },
    { en: `Rightsizing`, ko: `라이트사이징(적정 규모 조정)`, definition: { en: `Matching the size of cloud resources to actual demand so the client does not pay for unused capacity.`, ko: '' } },
    { en: `Software as a service (SaaS)`, ko: `서비스형 소프트웨어(SaaS)`, definition: { en: `Software rented and run by a vendor over the internet, usually for a fee per user or per use.`, ko: '' } },
    { en: `Vendor lock-in`, ko: `벤더 종속(락인)`, definition: { en: `A situation in which switching supplier is so costly or difficult that the client has little negotiating power.`, ko: '' } },
    { en: `Technical debt`, ko: `기술 부채`, definition: { en: `The extra cost of change and operation caused by past shortcuts or ageing technology.`, ko: '' } },
    { en: `Data governance`, ko: `데이터 거버넌스`, definition: { en: `The rules, owners and decision rights that say how data is defined, used, protected and kept.`, ko: '' } },
    { en: `Data quality`, ko: `데이터 품질`, definition: { en: `How accurate, complete, consistent, timely and unique data is for the use it serves.`, ko: '' } },
    { en: `Data product`, ko: `데이터 프로덕트`, definition: { en: `A dataset or service managed like a product, with an owner, documentation, quality checks and a service level.`, ko: '' } },
    { en: `Data mesh`, ko: `데이터 메시`, definition: { en: `An approach in which business domains own their data as products on a shared platform, described by Zhamak Dehghani.`, ko: '' } },
    { en: `Generative AI`, ko: `생성형 AI`, definition: { en: `AI that produces new text, images, code or summaries from a prompt, using a model trained on large amounts of data.`, ko: '' } },
    { en: `Large language model (LLM)`, ko: `대규모 언어 모델(LLM)`, definition: { en: `A model trained on very large amounts of text that predicts and generates language.`, ko: '' } },
    { en: `Proof of concept (PoC)`, ko: `개념 검증(PoC)`, definition: { en: `A small trial to show that an idea can work, which is not the same as a production service.`, ko: '' } },
    { en: `Inference`, ko: `추론(인퍼런스)`, definition: { en: `Running a trained model to produce an answer; the usage charge for it is an ongoing cost.`, ko: '' } },
    { en: `Hallucination`, ko: `환각(할루시네이션)`, definition: { en: `A confident but false or invented statement produced by a generative model.`, ko: '' } },
    { en: `Prompt injection`, ko: `프롬프트 인젝션`, definition: { en: `An attack in which hidden instructions in a document or page steer a model into unintended actions.`, ko: '' } },
    { en: `Evaluation (evals)`, ko: `평가(Evals)`, definition: { en: `Repeatable tests that score an AI system's answers against known good ones.`, ko: '' } },
    { en: `Model risk management (MRM)`, ko: `모델 리스크 관리(MRM)`, definition: { en: `The discipline of inventorying, classifying, validating and monitoring models and the risk of their errors.`, ko: '' } },
    { en: `Human in the loop`, ko: `휴먼 인 더 루프`, definition: { en: `A design in which a person reviews or approves the AI's output before it has an effect.`, ko: '' } },
    { en: `EU AI Act`, ko: `EU AI법(AI Act)`, definition: { en: `The EU law that regulates AI systems by risk tier, with different duties for each tier.`, ko: '' } },
    { en: `High-risk AI system`, ko: `고위험 AI 시스템`, definition: { en: `Under the EU AI Act, a system in listed areas such as employment or credit, or a safety component of a regulated product, which faces the strictest requirements.`, ko: '' } },
    { en: `General-purpose AI model (GPAI)`, ko: `범용 AI 모델(GPAI)`, definition: { en: `A broadly capable AI model that can serve many tasks, with its own obligations for providers under the EU AI Act.`, ko: '' } },
    { en: `Principles-based regulation`, ko: `원칙 중심 규제`, definition: { en: `Regulation that sets broad outcomes and principles for firms to apply, instead of detailed rules for every case.`, ko: '' } },
  ],
  marketNotes: [
    {
      market: 'us',
      note: {
        en: `The United States has no single federal AI law comparable to the EU Act. Rules come from sector regulators, existing consumer protection law and a growing set of state laws, so a firm operating in several states faces a patchwork. Check current state and federal positions with counsel before advising.`,
        ko: '',
      },
    },
  ],
  sources: [
    {
      title: `Artificial Intelligence: Council gives final green light to simplify and streamline rules`,
      publisher: `Council of the European Union`,
      url: `https://www.consilium.europa.eu/en/press/press-releases/2026/06/29/artificial-intelligence-council-gives-final-green-light-to-simplify-and-streamline-rules/`,
      checked: '2026-12',
      supports: `Digital Omnibus adopted by the Council on 29 June 2026; high-risk dates of 2 December 2027 (stand-alone) and 2 August 2028 (embedded in products).`,
    },
    {
      title: `AI Act (regulatory framework for AI)`,
      publisher: `European Commission, Digital Strategy`,
      url: `https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai`,
      checked: '2026-12',
      supports: `Risk tiers; prohibitions and AI literacy from 2 February 2025; general-purpose AI obligations from 2 August 2025 and Commission enforcement powers from 2 August 2026. Some Commission pages still show older high-risk dates, so confirm against the Official Journal text.`,
    },
    {
      title: `Timeline: Artificial intelligence`,
      publisher: `Council of the European Union`,
      url: `https://www.consilium.europa.eu/en/policies/artificial-intelligence-act/timeline-artificial-intelligence/`,
      checked: '2026-12',
      supports: `Sequence of the AI Act and Omnibus milestones.`,
    },
    {
      title: `A pro-innovation approach to AI regulation (white paper)`,
      publisher: `UK Department for Science, Innovation and Technology`,
      url: `https://www.gov.uk/government/publications/ai-regulation-a-pro-innovation-approach/white-paper`,
      checked: '2026-12',
      supports: `UK principles-based, regulator-led approach and the five cross-sector principles. Later UK policy changes were not verified; check gov.uk.`,
    },
    {
      title: `SS1/23 Model risk management principles for banks`,
      publisher: `Prudential Regulation Authority, Bank of England`,
      url: `https://www.bankofengland.co.uk/prudential-regulation/publication/2023/may/model-risk-management-principles-for-banks-ss`,
      checked: '2026-12',
      supports: `Five model risk management principles, in effect from 17 May 2024, for firms with internal model approval.`,
    },
  ],
};
