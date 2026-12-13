import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'fs-regulation',
  kind: 'specialism',
  title: { en: `Financial services regulation`, ko: '' },
  summary: {
    en: `UK-led regulatory context for risk, regulation and FS strategy roles: operational resilience, Consumer Duty, SM&CR, third-party risk and DORA.`,
    ko: '',
  },
  seo: {
    title: { en: `FS regulation interview prep: UK, DORA, Consumer Duty`, ko: '' },
    description: {
      en: `Prepare for FS consulting interviews: operational resilience, Consumer Duty, SM&CR, critical third parties and DORA, with cases and questions.`,
      ko: '',
    },
  },
  updated: '2026-12',
  overview: {
    en: `This module gives you the regulatory context that financial services consulting interviews assume. It is context for commercial conversation, not legal advice: nobody expects a consultant to interpret rules like a lawyer. They expect you to know what a regime is for, who it applies to, which dates matter, and what a firm has to build to comply.

The module is UK-led. It covers the split between the FCA, the PRA and the Bank of England, then operational resilience, the Consumer Duty, the Senior Managers and Certification Regime, the UK critical third parties regime, and the EU Digital Operational Resilience Act (DORA). Short notes cover Canada and Australia. Several of these regimes changed in 2025 and 2026, so the dates and status here were checked against regulator pages in December 2026. Always re-check the regulator before quoting a date to a client.`,
    ko: '',
  },
  interviewersTest: [
    { en: `Commercial judgement: can you turn a rule into a programme, a cost and a sequence, rather than recite the rule?`, ko: '' },
    { en: `Regulatory literacy at the right depth: who regulates what, which regime applies to which firm, and which dates are live.`, ko: '' },
    { en: `Proportionality: do you scope a remediation to what the rules and the firm's risk actually require, instead of gold-plating?`, ko: '' },
    { en: `Structured problem solving on ambiguous, document-heavy problems, with a sensible first 30 days.`, ko: '' },
    { en: `Awareness of what changed recently, and honesty about what you do not know. Candidates who bluff on a rule are marked down.`, ko: '' },
    { en: `Client handling: telling a senior risk or compliance leader what you would do without sounding like their lawyer.`, ko: '' },
  ],
  knowledge: [
    {
      id: 'uk-architecture',
      heading: { en: `UK regulatory architecture`, ko: '' },
      body: `The UK uses a twin peaks model. The Prudential Regulation Authority (PRA), part of the Bank of England, supervises the safety and soundness of banks, building societies, insurers and the largest investment firms. The Financial Conduct Authority (FCA) supervises how all regulated firms treat customers and markets, and is also the prudential regulator for the many firms the PRA does not cover.

A bank or insurer is therefore dual regulated: the PRA looks at its balance sheet and resilience, and the FCA looks at its conduct. A consulting project often touches both. For example, one operational resilience programme answers to two sets of rules and two supervisors, which is why consultants build one set of evidence that serves both.

The Bank of England also has a financial stability role through the Financial Policy Committee, and a resolution role: it decides how a failing bank would be wound down or restructured. HM Treasury sets the legislative framework and, for example, decides which technology providers are designated as critical third parties.

Why this matters in an interview: the first question to ask on any regulatory case is which regulators and which regime apply to this firm. A UK retail bank is PRA and FCA regulated. A UK asset manager is usually FCA only. A UK broker with EU subsidiaries also has EU national and EU-level rules to think about. Naming this in the first minute shows you will not scope the wrong programme.

Stay at this altitude. You do not need rulebook references. You need to show that you understand that regulation is layered, that firms have to evidence compliance rather than assert it, and that supervisors judge outcomes as well as policies.`,
      summaryKo: '',
    },
    {
      id: 'operational-resilience',
      heading: { en: `UK operational resilience`, ko: '' },
      body: `UK operational resilience rules ask a simple question: if something severe but plausible goes wrong, can your most important services keep running within a level of disruption customers and markets can tolerate? The FCA and PRA published final rules in March 2021 (FCA PS21/3, with a matching PRA statement). They apply to banks, building societies, PRA-designated investment firms, insurers, and a range of FCA-regulated firms such as enhanced scope SM&CR firms, payment and e-money institutions, and trading venues.

The building blocks are:
- Important business services (IBS): the services a firm provides to external customers or the market, where a failure would cause intolerable harm or threaten market integrity. They are services, not systems or departments.
- Impact tolerance: the maximum tolerable level of disruption to each IBS. Time is a mandatory metric, and firms may add others such as volumes or number of customers affected.
- Mapping: identifying the people, processes, technology, facilities and information a service depends on, including third parties.
- Scenario testing: testing whether the firm can stay within tolerance in severe but plausible scenarios, such as a cyber attack or the failure of a key supplier.
- Self-assessment and lessons learned, approved by the board, and updated at least annually.

Key dates: firms had to be able to remain within their impact tolerances as soon as reasonably practicable after 31 March 2022, and in any event by 31 March 2025, when the transitional period ended. That date has passed. The live work now is annual self-assessment, repeated and more severe testing, fixing the gaps testing finds, and demonstrating this to the board and supervisors. The FCA noted in its one-year-on review that severe cyber attacks and major third-party outages were the hardest scenarios for firms.

A newer rule set adds incident and third-party reporting. The FCA (PS26/2) and PRA (PS7/26) published final rules on 18 March 2026, in force on 18 March 2027: a common definition of an operational incident, standard reporting thresholds, and notification and a register of material third-party arrangements.`,
      summaryKo: '',
    },
    {
      id: 'consumer-duty',
      heading: { en: `Consumer Duty`, ko: '' },
      body: `The Consumer Duty is the FCA's higher standard of consumer protection for retail customers. The final rules were published in July 2022 (PS22/9). It applied to products and services that are open to sale or renewal from 31 July 2023, and to closed products and services from 31 July 2024.

It has three parts:
- The consumer principle: a firm must act to deliver good outcomes for retail customers.
- Three cross-cutting rules: act in good faith, avoid causing foreseeable harm, and enable and support customers to pursue their financial objectives.
- Four outcomes: products and services, price and value, consumer understanding, and consumer support.

Fair value is the most commercially sensitive outcome: a firm must be able to show that the price a customer pays is reasonable compared with the benefits they get. This can change product pricing, commission and fee structures, and the economics of a whole portfolio. Firms must also monitor outcomes using data, not only process, and pay particular attention to customers in vulnerable circumstances and to different groups of customers.

Governance is the other consulting hook. At least once a year the board, or equivalent governing body, must review and approve an assessment of whether the firm is delivering good outcomes. FCA reviews of board reports found common weaknesses: thin evidence of challenge, and weak treatment of vulnerability.

What changed recently: the FCA has been simplifying rules around the Duty and, in June 2026, opened consultation CP26/23 on scope and proportionality. It proposes to take some wholesale-only activities with no direct retail customer engagement out of scope, and to limit the Duty to retail business where the customer is usually resident in the UK. The consultation closed on 18 September 2026 and the FCA expects a policy statement in Q1 2027. The FCA says simplification is not a lowering of standards. Treat the proposals as proposals until final rules appear.`,
      summaryKo: '',
    },
    {
      id: 'smcr-third-parties',
      heading: { en: `SM&CR and third-party risk`, ko: '' },
      body: `The Senior Managers and Certification Regime (SM&CR) makes named individuals personally accountable. Each senior manager has a statement of responsibilities that says what they own, and the firm keeps a map of responsibilities showing there are no gaps. This matters in consulting because regulatory programmes need an accountable executive. A good programme plan names who owns each outcome. In operational resilience, for example, a firm must allocate responsibility to a senior manager.

SM&CR is being reformed. In April 2026 the FCA (PS26/6) and PRA (PS12/26) confirmed Phase 1 changes, most effective from 24 April 2026 with further tranches on 10 July and 1 September 2026. Government has said it will remove the Certification Regime from legislation, and in October 2026 the PRA published a Phase 2 consultation. Know the direction, a lighter regime and less pre-approval, and do not quote the detail.

Third-party risk has two layers. Firms stay responsible for their outsourcing and third-party arrangements and have to manage them proportionately (in the PRA's case under SS2/21). Then the critical third parties (CTP) regime gives the regulators direct oversight of providers whose failure could threaten UK financial stability. Rules came into force on 1 January 2025, but obligations only apply to a provider once HM Treasury designates it. HM Treasury made the first designations with effect from 13 July 2026: Amazon Web Services EMEA SARL, Google Cloud EMEA Limited, Microsoft Ireland Operations Limited and Oracle Corporation UK Limited. Secondary sources also report a second batch of designations, which you should confirm on gov.uk before citing. The list is not exhaustive and may grow.

Designation does not remove a firm's own responsibility. Firms still need exit plans, concentration analysis and resilience testing for the services they buy, and the new incident and third-party reporting rules add a register of material arrangements from March 2027.`,
      summaryKo: '',
    },
    {
      id: 'dora',
      heading: { en: `DORA and UK firms with EU operations`, ko: '' },
      body: `The Digital Operational Resilience Act (DORA, Regulation (EU) 2022/2554) is the EU's single rulebook for digital operational resilience across financial services. It has applied since 17 January 2025 and covers around twenty types of financial entity, including banks, insurers, investment firms, payment and e-money institutions, crypto-asset service providers and others, plus ICT third-party service providers.

It rests on five pillars:
- ICT risk management: a governed framework owned by the management body.
- ICT-related incident management and reporting: classification and reporting of major incidents to competent authorities.
- Digital operational resilience testing, including threat-led penetration testing (TLPT) for significant entities.
- ICT third-party risk: due diligence, contract content, exit strategies, and a register of information on all ICT contractual arrangements.
- Information sharing on cyber threats.

The register of information has been the most visible deliverable. Competent authorities reported registers to the European Supervisory Authorities (ESAs) by 30 April 2025, using a reference date of 31 March 2025 for the first round. The ESAs used the data to assess criticality and on 18 November 2025 published the first list of 19 critical ICT third-party providers, which are now subject to direct EU oversight. The list is updated yearly.

Relevance for UK firms: DORA applies to financial entities established in the EU. A UK group with a subsidiary in, for example, Ireland or the Netherlands has to meet DORA at entity level and show that the group framework supports it, even though the UK parent is not itself in scope. In practice this creates dual compliance with UK operational resilience and the CTP regime. Consultants spend time on the overlaps: one third-party register, one incident taxonomy, and one testing calendar that serves both regimes, with local exceptions where the rules differ. Note that the UK and EU definitions of critical providers differ and the lists are not the same.`,
      summaryKo: '',
    },
    {
      id: 'consulting-angle',
      heading: { en: `How consultants help, and what interviewers test`, ko: '' },
      body: `Regulatory work in consulting usually follows a recognisable arc.

- Interpretation and gap analysis: translate a rule into a small number of requirements, then assess the firm against each one, with evidence, and rate gaps by regulatory risk and effort.
- Remediation programme: group gaps into workstreams (for example mapping, testing, data, governance, third parties), sequence them, name accountable executives, and estimate cost and people.
- Target operating model for compliance: decide what sits in the first line (the business), what sits in risk and compliance, how the board gets information, and which processes are shared across regimes.
- Regtech and automation: use tooling for dependency mapping, third-party registers, complaints and outcomes monitoring, or regulatory change management. Technology helps once the process is clear, so do not lead with a tool.
- Supervisory engagement: help the firm prepare for regulator meetings, skilled-person reviews, and responses to findings.

What interviewers test is judgement. A strong candidate scopes proportionately, separates must-do from good practice, gives numbers a client could challenge, and says plainly what they would confirm with legal or compliance. A weak candidate recites a rule list, assumes every firm needs the same programme, or promises certainty about regulatory interpretation.

Say so out loud: "I would treat that as context and confirm the exact interpretation with your compliance team and counsel." That sentence costs nothing and shows maturity.

Typical first 30 days of a programme: agree scope and the accountable executive, inventory what exists, run the gap assessment with a clear rating scale, size remediation, and take a prioritised plan to the steering committee. Keep one master plan across regimes, because the same mapping and testing evidence often serves several rules.`,
      summaryKo: '',
    },
  ],
  frameworks: [
    {
      id: 'gap-analysis',
      name: { en: `Gap analysis against a regulatory requirement set`, ko: '' },
      whatItIs: `A structured comparison of what a rule requires with what the firm does today. You break the rule into a handful of requirements, collect evidence for each, rate the gap, and attach effort and regulatory-risk ratings so the output becomes a prioritised plan.`,
      howToUse: `Say: "I would break the regime into five or six requirements, assess each on design and operating effectiveness, rate each red, amber or green with evidence, then rank the gaps by regulatory exposure and effort." For operational resilience the rows might be IBS identification, tolerances, mapping, testing, governance and self-assessment.`,
      whenNotToUse: `Do not use it when the client does not yet know what the rule requires of them, or when the real issue is capability rather than compliance. Start with scoping and interpretation, or with a diagnostic of the underlying process.`,
      summaryKo: '',
    },
    {
      id: 'remediation-sizing',
      name: { en: `Bottom-up remediation sizing`, ko: '' },
      whatItIs: `A way to estimate programme cost and team size by counting what has to be fixed, then multiplying by a unit cost or effort. It works well for resilience and third-party work because the units (dependencies, contracts, processes) can be counted.`,
      howToUse: `State your units, share needing work, unit effort or cost, and an overhead. Then sense-check against a top-down benchmark and give a range. Example: 56 dependencies, 35% needing remediation, £1.2m each, plus 15% programme overhead.`,
      whenNotToUse: `Do not use it when you cannot count the units yet. Use a phased estimate: price a discovery phase first and commit to a range after it. Do not present false precision to a client.`,
      summaryKo: '',
    },
    {
      id: 'three-lines',
      name: { en: `Three lines model for compliance operating models`, ko: '' },
      whatItIs: `A widely used way to split responsibility: the first line owns and manages risk in the business, the second line (risk and compliance) sets policy and challenges, and the third line (internal audit) gives independent assurance. It is the industry norm, not a rule, so treat it as a lens.`,
      howToUse: `Use it to design a target operating model: who owns the important business services, who runs testing, who challenges, and what the board sees. Point out where lines blur, for example a second line team building the first line controls.`,
      whenNotToUse: `Do not apply it rigidly in small firms where one person wears several hats, and do not use it as a substitute for naming accountable individuals under SM&CR.`,
      summaryKo: '',
    },
    {
      id: 'regime-overlap-map',
      name: { en: `Regime overlap map`, ko: '' },
      whatItIs: `A simple matrix with regimes in the columns (UK operational resilience, Consumer Duty, CTP, DORA, and so on) and common capabilities in the rows (third-party register, incident management, testing, governance). It shows where one build can serve several rules.`,
      howToUse: `Offer it when a client has multiple regulatory deadlines: "I would map the regimes to shared capabilities, build the shared capability once to the strictest standard, and add small regime-specific layers." Flag where definitions differ, for example incident thresholds.`,
      whenNotToUse: `Do not force a single build where the rules genuinely conflict, or where entities are separate legal firms with different supervisors. Keep separate evidence where regulators will ask for it.`,
      summaryKo: '',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: `Scoping an operational resilience remediation programme`, ko: '' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The brief`, ko: '' },
          interviewer: `Our client is Harbourgate Bank, a UK retail bank with 3.2 million customers and 11 important business services. After its annual self-assessment and scenario testing, the chief operating officer says four services cannot stay within their impact tolerances in a severe but plausible scenario. The board wants a remediation programme scoped within six weeks. How would you approach it?`,
          candidate: `Thank you. Before I structure this, I would like to confirm a few facts, and I will treat the regulation as context rather than legal interpretation. May I take a minute to organise my thoughts?`,
          notes: `Strong candidates pause, restate the objective in one line, and say they will confirm the regulatory interpretation with the bank's own compliance team. Weak candidates start listing rules.`,
        },
        {
          kind: 'clarify',
          heading: { en: `Clarifying questions`, ko: '' },
          interviewer: `Ask what you need. I will answer what I can.`,
          candidate: `Three questions. First, what is the regulatory position: is this a supervisory finding or the bank's own assessment? Second, how were the four services chosen and what are their tolerances and tested recovery times? Third, how are dependencies mapped, and are any with third parties?`,
          notes: `Answer from the interviewer: it is the bank's own finding, which the PRA and FCA will see in the self-assessment. The bank has mapped each service end to end. The numbers are in the next exhibit. Three of the four services depend on two cloud providers.`,
        },
        {
          kind: 'structure',
          heading: { en: `Structure`, ko: '' },
          interviewer: `Go ahead with your structure.`,
          candidate: `I would split the work into four parts. One, diagnose: confirm why each service breaches, by dependency. Two, size the remediation: how many fixes, what each costs, and what team that implies. Three, prioritise and sequence: by customer harm, regulatory exposure and effort, with interim mitigations such as manual workarounds. Four, governance: accountable senior manager, board reporting and how we evidence progress to regulators. I would start with sizing, because that is what the board needs in six weeks.`,
          notes: `The answer-first line and the clear four-part split are what earn marks. A common weak answer is a generic project plan with no link to the breach.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `The four breaching services`, ko: '' },
          interviewer: `Here is the data from the testing. What do you notice?`,
          exhibit: {
            title: { en: `Tested recovery against impact tolerance`, ko: '' },
            headers: [`Service`, `Impact tolerance`, `Tested recovery`, `Gap`, `Mapped dependencies`],
            rows: [
              [`Faster Payments and transfers`, `4 hours`, `9 hours`, `5 hours`, `16`],
              [`Online and mobile banking access`, `6 hours`, `8 hours`, `2 hours`, `15`],
              [`Card authorisation`, `2 hours`, `5 hours`, `3 hours`, `13`],
              [`Branch cash and ATM`, `24 hours`, `30 hours`, `6 hours`, `12`],
            ],
            note: `Illustrative figures for a fictional bank.`,
          },
          candidate: `The biggest gap in hours is branch cash, but it has the longest tolerance, so in relative terms the card authorisation breach is the worst: 5 hours against 2 is 2.5 times the tolerance. Payments is next at 9 against 4, which is 2.25 times. I would also look at customer harm, not only the ratio. Payments and card authorisation affect customers immediately and touch the cloud providers, so I would start there. In total, 16 plus 15 plus 13 plus 12 is 56 dependencies.`,
          notes: `Ratios (tested divided by tolerance): payments 2.25x, online banking 1.33x, cards 2.5x, cash 1.25x. Good candidates compute the ratio instead of only reading the gap, and they say the ranking should include harm as well as maths.`,
        },
        {
          kind: 'maths',
          heading: { en: `Sizing the programme`, ko: '' },
          interviewer: `Assume 35% of those dependencies need a remediation change, at an average of £1.2m each, and 600 person-days of effort each. Add 15% for programme overhead. Over 18 months, what cost and team size would you take to the board, assuming 220 working days per person-year?`,
          candidate: `About £27m and a team of roughly 36 people on average. Dependencies needing change are 35% of 56, which is 19.6. At £1.2m each that is £23.5m, and adding 15% overhead takes it to about £27m. Effort is 19.6 times 600, which is 11,760 person-days, or 53.5 person-years. Over 1.5 years, that is about 36 people. I would present it as a £22–32m range because the 35% is an assumption we would confirm in discovery.`,
          working: [
            `Dependencies needing remediation: 56 x 35% = 19.6`,
            `Base cost: 19.6 x £1.2m = £23.52m`,
            `Overhead at 15%: £23.52m x 0.15 = £3.528m`,
            `Total: £23.52m + £3.528m = £27.048m, about £27m`,
            `Effort: 19.6 x 600 = 11,760 person-days`,
            `Person-years: 11,760 / 220 = 53.45`,
            `Average team over 18 months (1.5 years): 53.45 / 1.5 = 35.6, about 36 people`,
            `Range: plus or minus about 20% on the 35% assumption gives roughly £22m to £32m (rounded at the end)`,
          ],
          notes: `Interviewers check that you carry the unrounded 19.6 through the maths, state the total before the working, and give a range. Dividing by 18 instead of 1.5 is the usual slip.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: `Reducing cost and risk`, ko: '' },
          interviewer: `£27m is a lot. What could reduce the cost or the time to get within tolerance?`,
          candidate: `Four ideas. Reuse: the cloud providers are shared across three services, so fixing the multi-region design once could close several dependencies at the same time. Interim mitigation: manual payment workarounds or a second card processor route can bring tested recovery down before the full fix. Re-test the tolerance: if a tolerance is stricter than customer impact justifies, the board can review it, but only with evidence, as regulators will challenge convenient changes. Stage the spend: fund discovery and the two most severe services first, then release the rest on evidence.`,
          notes: `Weak answers propose loosening tolerances as the first lever. Strong answers say it is possible only with customer-harm evidence and board approval.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Risks and governance`, ko: '' },
          interviewer: `What could go wrong, and who should own this?`,
          candidate: `The main risks are cloud provider dependence, change collisions with other IT programmes, and a retest that still fails. I would name one accountable senior manager for operational resilience as the programme owner, report progress to the board with test results rather than activity, and agree early how we will discuss it with the PRA and FCA. I would also line up the new incident and third-party reporting rules due in March 2027, so we build the third-party register once.`,
          notes: `Credit for linking to SM&CR accountability and to the 2027 reporting rules without over-claiming detail.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation`, ko: '' },
          interviewer: `The board chair walks in. Give me your recommendation in 30 seconds.`,
          candidate: `I recommend a funded, 18-month remediation programme of roughly £27m, with a range of £22–32m, starting with the payments and card authorisation services. It needs about 36 people on average and a named senior manager as owner. Month one is discovery to confirm the 35% assumption and put interim workarounds in place. The risks are cloud provider dependence and retest failure, and I would report progress to the board using test results. I would confirm the regulatory interpretation with your compliance team before we commit the plan.`,
          notes: `Answer first, number, range, next step, risk, and the caveat on interpretation.`,
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: `DORA and third-party risk for a UK group with EU subsidiaries`, ko: '' },
      format: 'interviewer-led',
      level: 'manager',
      minutes: 30,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The situation`, ko: '' },
          interviewer: `Calloway Group is a UK insurer and asset management group with two EU subsidiaries: an insurer in Ireland and an asset manager in the Netherlands. The group has 1,800 third-party contracts. After its first DORA register submission, the Irish regulator questioned the quality of the data. The group chief risk officer asks you to lead a fix. First question: why does DORA matter to a UK-headquartered group at all?`,
          candidate: `DORA applies to financial entities established in the EU, so the two subsidiaries are directly in scope even though the UK parent is not. The group has to show that the entities can meet DORA, including the ICT third-party risk rules and a register of information on all ICT contracts. If group-provided services, such as shared IT, support the subsidiaries, those arrangements are themselves part of the subsidiaries' ICT third-party picture. I would confirm the exact scope with EU counsel.`,
          notes: `Answer first, then the reason. Strong candidates distinguish entity-level obligations from group-wide design, and flag intra-group services.`,
        },
        {
          kind: 'clarify',
          heading: { en: `What does DORA require on third parties?`, ko: '' },
          interviewer: `What are the main things DORA asks of a firm on third parties?`,
          candidate: `Four things in plain terms. One, a register of information on all ICT contractual arrangements, which regulators use to see concentration and to designate critical providers. Two, due diligence and risk assessment before and during contracts. Three, required contract content, such as service levels, audit and access rights, and termination and exit provisions. Four, exit strategies and testing for services supporting critical or important functions. The management body remains accountable throughout.`,
          notes: `The register is the visible deliverable. The ESAs published the first list of 19 critical ICT third-party providers on 18 November 2025. Do not claim more detail than you know.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `The contract population`, ko: '' },
          interviewer: `Here is the group data. What does it tell you about the size of the fix?`,
          exhibit: {
            title: { en: `Third-party contracts by entity`, ko: '' },
            headers: [`Entity`, `Contracts`, `Share that are ICT services`, `Register data complete`],
            rows: [
              [`UK parent and UK entities`, `1,260`, `Not in DORA scope`, `Not applicable`],
              [`Irish insurer`, `360`, `70%`, `55%`],
              [`Dutch asset manager`, `180`, `70%`, `65%`],
              [`Total`, `1,800`, ``, ``],
            ],
            note: `Illustrative figures for a fictional group.`,
          },
          candidate: `The EU entities hold 540 contracts, which is 30% of the group, and 70% of those are ICT services. That is 378 contracts in the register population. Data is 55% complete in Ireland and 65% in the Netherlands, so the gap is in Ireland. The fix is roughly 378 contracts, not 1,800, which keeps the programme proportionate. I would still check whether UK-provided shared services support the EU entities, because those would be in scope.`,
          notes: `Check: 360 + 180 = 540; 540 / 1,800 = 30%; 540 x 70% = 378. Candidates who size on 1,800 overstate the work by almost five times.`,
        },
        {
          kind: 'maths',
          heading: { en: `Sizing the remediation`, ko: '' },
          interviewer: `Assume the incomplete records need an average of 8 hours each to fix. How many records, how many hours, and how long with a team of eight analysts?`,
          candidate: `About 1,260 hours, or four to five weeks. Let me show the working. Irish incomplete records: 45% of 252 ICT contracts, which is 113.4. Dutch: 35% of 126, which is 44.1. Together about 157.5 records, at 8 hours that is 1,260 hours. With eight analysts at 7.5 hours a day, that is about 21 working days, so roughly four to five weeks including review.`,
          working: [
            `Irish ICT contracts: 360 x 70% = 252`,
            `Irish incomplete: 252 x (1 - 55%) = 252 x 0.45 = 113.4`,
            `Dutch ICT contracts: 180 x 70% = 126`,
            `Dutch incomplete: 126 x (1 - 65%) = 126 x 0.35 = 44.1`,
            `Total incomplete records: 113.4 + 44.1 = 157.5`,
            `Hours: 157.5 x 8 = 1,260`,
            `Analyst-days at 7.5 hours: 1,260 / 7.5 = 168`,
            `Calendar days for eight analysts: 168 / 8 = 21 working days, about four weeks, five with review (rounded at the end)`,
          ],
          notes: `The candidate corrects themselves aloud, which is fine and honest. Only ICT contracts count, and the share incomplete is one minus the completeness figure: both are easy slips. Rounding records to 158 gives 1,264 hours, which is acceptable if stated.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Concentration and critical providers`, ko: '' },
          interviewer: `Two cloud providers support 60% of the critical functions in both EU entities. Both are on the ESAs' critical provider list. Does that reduce the group's responsibility?`,
          candidate: `No. Designation gives regulators direct oversight of the provider, but the entity stays responsible for its own risk. The group still needs due diligence, contract terms, exit plans and testing for those services, and its own concentration analysis. If 60% of critical functions sit with two providers, I would test a realistic exit or failover scenario and report the concentration to the board. UK rules point the same way: the UK has now designated four providers under its own regime, and the same pair may be on both lists, so one evidence pack should serve both.`,
          notes: `A common error is to treat designation as a safety net. The lists differ between the UK and the EU, so check each one.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: `One framework for two regimes`, ko: '' },
          interviewer: `The group also has to meet UK operational resilience rules and, from March 2027, the UK incident and third-party reporting rules. How would you avoid building everything twice?`,
          candidate: `I would build a single group third-party register with fields that satisfy the strictest standard, then produce each regulator's view from it. The same goes for incident taxonomy: one classification with mapping to DORA major incident criteria and UK thresholds. And one testing calendar. I would keep local entity evidence separate where the Irish regulator will want it, and add small regime-specific layers.`,
          notes: `The answer shows the regime overlap idea. Note the risk of over-engineering: one gold-plated register can be expensive, so scope it to the data both regimes actually need.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Governance`, ko: '' },
          interviewer: `Who needs to own this, and what does the board need to see?`,
          candidate: `Each EU entity's management body is accountable for its own ICT risk, so the Irish and Dutch boards need to own their registers and risk appetite. At group level I would name one executive, probably the group chief operating officer or chief risk officer, as owner of the shared framework. The boards need quarterly data on register completeness, critical-provider concentration, test results, and incidents, rather than a list of activities.`,
          notes: `Fine to hedge on who in practice: it depends on the group structure.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation`, ko: '' },
          interviewer: `Give the group chief risk officer your recommendation.`,
          candidate: `Fix the register first, focused on the 158 incomplete EU records, which is about 1,260 hours and four to five weeks with eight analysts. Then design one group third-party framework that serves DORA, the UK operational resilience rules and the 2027 UK reporting rules. Keep entity-level evidence in Ireland and the Netherlands. The risks are cloud concentration and data quality drifting back, so I would add a quarterly board pack and an owner for the register. I would confirm scope and interpretation with EU counsel before we finalise.`,
          notes: `Answer first, number, plan, risk, caveat.`,
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q01',
      q: `What is the difference between the FCA and the PRA, and why does it matter for a bank?`,
      qKo: '',
      level: 'consultant',
      answer: `The PRA, part of the Bank of England, supervises the safety and soundness of banks, insurers and the largest investment firms. The FCA regulates conduct for all regulated firms and the prudential side for those the PRA does not cover. A bank is dual regulated, so it answers to both.

It matters because one programme can face two supervisors with different focus. For example, an operational resilience programme has to satisfy the PRA's concern about financial stability and the FCA's concern about customers and markets.

In practice I would build one body of evidence and tailor the reporting to each regulator. I would also ask which regime applies before scoping anything, since an asset manager may be FCA only.`,
      strongIncludes: [`Names both regulators and their remits`, `Uses the term dual regulated`, `Links to a practical consequence`, `Asks which regime applies`],
      summaryKo: '',
    },
    {
      id: 'q02',
      q: `What is an important business service, and how is it different from a system or a department?`,
      qKo: '',
      level: 'consultant',
      answer: `An important business service is a service a firm provides to external customers or the market, where disruption could cause intolerable harm to customers or threaten market integrity. It is defined from the outside in, by what the customer receives.

A system is a resource that supports a service, and a department is an organisational unit. One service, such as making a payment, relies on many systems, people, premises and suppliers across departments. That is why mapping follows the service end to end.

A common mistake is to list applications as important business services. I would start from customer journeys and ask what the customer could not do if it failed.`,
      strongIncludes: [`Defines it from the customer or market viewpoint`, `Distinguishes service from system and department`, `Mentions end-to-end mapping`, `Gives a payments example`],
      summaryKo: '',
    },
    {
      id: 'q03',
      q: `Explain impact tolerance and how you would help a firm set one.`,
      qKo: '',
      level: 'consultant',
      answer: `An impact tolerance is the maximum level of disruption a firm can accept for an important business service, before intolerable harm occurs. Under the FCA rules time is a mandatory metric, and firms can add others such as volumes or customers affected.

To help a firm set one, I would take the customer's viewpoint: how long before customers suffer serious harm, for example missed mortgage payments or no access to cash. I would test it against past incidents, peer practice and the firm's capability, and get board approval.

A tolerance is not a recovery target the firm can currently meet. It reflects harm, so a firm may be outside it and need to invest. Setting it to match current capability is a typical error regulators challenge.`,
      strongIncludes: [`Defines tolerance as maximum tolerable disruption`, `Time is mandatory, other metrics optional`, `Anchors on customer harm`, `Warns against setting it to current capability`],
      summaryKo: '',
    },
    {
      id: 'q04',
      q: `What key dates should a candidate know for UK operational resilience?`,
      qKo: '',
      level: 'consultant',
      answer: `The rules were finalised in March 2021 (FCA PS21/3 and the PRA's matching statement). Firms had a transition period: they had to be able to stay within their impact tolerances as soon as reasonably practicable after 31 March 2022, and in any event by 31 March 2025. That date has passed, so today the obligation is continuing.

The live work is annual self-assessment, scenario testing, and fixing gaps. A newer item: the FCA and PRA confirmed incident and third-party reporting rules on 18 March 2026, which apply from 18 March 2027.

In an interview I would state the dates with confidence and add that I would re-check the regulator's page before advising a client.`,
      strongIncludes: [`31 March 2022 and 31 March 2025`, `Says the transition has ended`, `Mentions 18 March 2027 reporting rules`, `Offers to verify with the regulator`],
      summaryKo: '',
    },
    {
      id: 'q05',
      q: `What are the four Consumer Duty outcomes and the three cross-cutting rules?`,
      qKo: '',
      level: 'consultant',
      answer: `The four outcomes are products and services, price and value, consumer understanding, and consumer support. The three cross-cutting rules are: act in good faith, avoid causing foreseeable harm, and enable and support customers to pursue their financial objectives. All sit under the consumer principle: deliver good outcomes for retail customers.

The Duty applied to open products from 31 July 2023 and to closed products from 31 July 2024. The board must review and approve an assessment of outcomes at least once a year.

I would add that outcomes are monitored through data, not policy documents, which is what changes how firms operate.`,
      strongIncludes: [`All four outcomes named correctly`, `All three cross-cutting rules named`, `Both 2023 and 2024 dates`, `Mentions the annual board assessment`],
      summaryKo: '',
    },
    {
      id: 'q06',
      q: `How does the Consumer Duty change how a firm prices products?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `It requires firms to show that the price a customer pays is reasonable relative to the benefits they receive. That is a fair value assessment, done by product and customer group, with evidence.

In practice it can change commission and fee structures, cross-subsidy between customer groups, and pricing for long-standing customers. If a product fails the assessment the firm has to change the price or the product, or stop selling it. It also has to consider distribution chains, since fees earned by other parties count.

For a consultant, this makes fair value a commercial analysis as much as a compliance one: I would model revenue at risk from repricing before the firm has the conversation with its board. The regime does not force the cheapest price. It requires a justified one.`,
      strongIncludes: [`Defines fair value as price against benefits`, `Applies by product and customer group`, `Names a commercial consequence`, `Says it does not mean cheapest`],
      summaryKo: '',
    },
    {
      id: 'q07',
      q: `A client says the Consumer Duty is being scaled back. How would you respond?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I would say that the FCA is simplifying how the Duty applies, not lowering the standard, and that the proposals are not yet final rules. In June 2026 the FCA opened CP26/23 on scope and proportionality: it proposes to take some wholesale-only activities out of scope and to focus the Duty on UK-resident retail customers. The consultation closed on 18 September 2026 and a policy statement is expected in Q1 2027.

So the advice is: do not stop work. Keep the outcomes monitoring and fair value processes that matter for retail customers, and use the consultation to see which parts of the programme are over-built, for example for wholesale activity. I would revisit scope when the final rules land.`,
      strongIncludes: [`Distinguishes proposal from final rules`, `Cites CP26/23 and Q1 2027`, `Says standards are not lowered`, `Advises a proportionate, not paused, approach`],
      summaryKo: '',
    },
    {
      id: 'q08',
      q: `What is SM&CR and why do consultants care about it?`,
      qKo: '',
      level: 'consultant',
      answer: `The Senior Managers and Certification Regime makes named senior individuals personally accountable for defined areas of a firm. Each has a statement of responsibilities, and the firm maintains a map showing who is accountable for what with no gaps.

Consultants care because every regulatory programme needs an accountable executive, and weak ownership is a common finding. A good programme names the owner for each outcome, such as operational resilience, and gives them the information to discharge the role.

Also be aware that the regime is being reformed: the FCA and PRA confirmed Phase 1 changes in April 2026, and Phase 2 is out for consultation. I would describe the direction as lighter touch and not quote detail I have not checked.`,
      strongIncludes: [`Personal accountability of named individuals`, `Statements of responsibilities and responsibilities map`, `Links to programme ownership`, `Knows reform is under way`],
      summaryKo: '',
    },
    {
      id: 'q09',
      q: `What is the UK critical third parties regime, and what has happened so far?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `It gives UK regulators direct oversight of providers whose failure could threaten the stability of, or confidence in, the UK financial system. HM Treasury designates the provider, on regulators' recommendation, and designated providers must meet rules on risk management, incident reporting and testing for the services they supply to the sector.

The rules took effect on 1 January 2025 but bind a provider only once designated. HM Treasury made the first designations with effect from 13 July 2026: Amazon Web Services, Google Cloud, Microsoft and Oracle entities. Further designations have been reported.

Firms remain responsible for their own third-party risk, including exit plans and concentration. The regime complements their duties and does not replace them.`,
      strongIncludes: [`Explains who designates and the test`, `Notes obligations bite only on designation`, `13 July 2026 first designations`, `Says firms stay responsible`],
      summaryKo: '',
    },
    {
      id: 'q10',
      q: `What is DORA and when did it apply?`,
      qKo: '',
      level: 'consultant',
      answer: `DORA is the EU Digital Operational Resilience Act, Regulation (EU) 2022/2554. It sets a single rulebook for digital operational resilience across EU financial entities and has applied since 17 January 2025.

It has five pillars: ICT risk management, ICT incident management and reporting, digital operational resilience testing including threat-led penetration testing, ICT third-party risk, and information sharing.

It also creates direct EU oversight of critical ICT third-party providers: the ESAs published the first list of 19 on 18 November 2025. The register of information on ICT contracts was the first major deliverable for firms.

I would add that it applies to entities established in the EU, so UK groups are caught through their EU subsidiaries.`,
      strongIncludes: [`17 January 2025`, `All five pillars`, `Critical provider oversight and the 2025 list`, `UK groups caught via EU entities`],
      summaryKo: '',
    },
    {
      id: 'q11',
      q: `How would you run a gap analysis for a firm against operational resilience rules?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I would convert the rules into six requirements: identifying important business services, setting tolerances, mapping, scenario testing, governance, and self-assessment. For each I would assess design and operating effectiveness, collect evidence, and rate it red, amber or green with a short rationale.

Then I would rank gaps by regulatory exposure, customer harm and effort, and turn the top ones into workstreams. I would cross-check against supervisor feedback and the FCA's published observations, such as the difficulty of severe cyber and third-party scenarios.

The output is a prioritised plan, not a long report. Before starting I would confirm with compliance how the firm interprets each requirement, and agree the rating scale so the board reads results consistently.`,
      strongIncludes: [`Breaks the regime into requirements`, `Assesses design and operating effectiveness`, `Rates and prioritises by exposure and effort`, `Produces a plan, not a report`],
      summaryKo: '',
    },
    {
      id: 'q12',
      q: `Why do scenario tests often fail on third-party dependencies?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `Because a firm's recovery often depends on a supplier's recovery, which the firm does not control. Contracts may not state recovery times, suppliers may share the same cloud region, and the firm may never have rehearsed a switch to another provider.

The FCA's one-year-on observations flagged major third-party outages as one of the hardest scenarios. Mapping also tends to stop at the first supplier, missing fourth parties.

Fixes I would propose: contract changes that set recovery objectives and audit rights, multi-region or multi-provider design for the most critical services, joint exercises with key suppliers, and exit plans that are tested rather than documented. I would also put a concentration view in front of the board.`,
      strongIncludes: [`Names lack of control over supplier recovery`, `Mentions fourth-party and concentration risk`, `Offers contract and design fixes`, `Says exit plans must be tested`],
      summaryKo: '',
    },
    {
      id: 'q13',
      q: `What is a target operating model for regulatory compliance, and what would yours include?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `It is the design of who does what, with which processes, data and tools, to meet regulatory obligations on a continuing basis. It turns a one-off project into business as usual.

Mine would cover: accountable executives under SM&CR; the three lines, so the first line owns services and controls and the second line challenges; a shared inventory of services, dependencies and third parties; common processes for testing, incidents and reporting; board information; and the tooling and data to run it.

I would size it with a simple view of roles and effort, avoid duplicate control teams across regimes, and plan the transition from the programme team to run teams. The test of a good model is that the firm could pass a regulator's question without the consultants in the room.`,
      strongIncludes: [`Defines it as business as usual, not a project`, `Covers accountability and the three lines`, `Shared data and processes across regimes`, `Plans transition from programme to run`],
      summaryKo: '',
    },
    {
      id: 'q14',
      q: `How should a firm use regtech, and when does it not help?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `Regtech helps when the process is clear but the volume is high: dependency mapping, third-party registers, incident capture and classification, outcomes monitoring from customer data, and tracking regulatory change.

It does not help when the problem is ownership, definitions or governance. A tool cannot decide what an important business service is, or who is accountable for it. Buying software first often produces a polished register of wrong data.

My approach: fix definitions and data owners, pilot the tool on one service or entity, measure the time saved and data quality, and then scale. I would also assess vendor concentration, because a regtech supplier is itself a third party the firm must manage.`,
      strongIncludes: [`Names high-volume, rules-based uses`, `Says tools do not fix ownership`, `Pilot then scale`, `Notes the vendor is itself a third party`],
      summaryKo: '',
    },
    {
      id: 'q15',
      q: `How does a firm with UK and EU entities avoid duplicating work across DORA and UK rules?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `By building shared capabilities once, to the stricter standard, and producing regulator-specific views from them. The main candidates are a single third-party register, one incident taxonomy mapped to both sets of thresholds, one testing calendar, and one governance forum with entity-level sub-committees.

I would first map the regimes to capabilities to see where definitions genuinely differ. For example, the UK and EU lists of critical providers are not the same, and incident reporting timelines differ. Those differences become small local layers.

Entity-level accountability must stay clear: each EU entity's management body answers to its own regulator, so evidence has to be separable. I would avoid a single gold-plated build that costs more than two proportionate ones.`,
      strongIncludes: [`Shared register, taxonomy and calendar`, `Maps regimes to capabilities first`, `Keeps entity-level accountability`, `Warns against over-engineering`],
      summaryKo: '',
    },
    {
      id: 'q16',
      q: `Your client's board wants to loosen an impact tolerance to avoid a costly remediation. What do you advise?`,
      qKo: '',
      level: 'manager',
      answer: `I would advise against changing a tolerance because remediation is expensive, and in favour of testing whether the tolerance reflects real customer harm. A tolerance can be revised, but only on evidence, such as new data on harm, and with board approval. Regulators will challenge a change that follows the failed test too neatly.

I would show the board options: interim mitigations to get within tolerance sooner, a phased remediation with a funded plan, and a documented evidence-based review of the tolerance. I would quantify each, including the regulatory and customer-harm risk of staying outside tolerance.

The board owns the decision and remains accountable. My role is to make the trade-off clear and the evidence honest. If the board still wants to change it, I would recommend legal and compliance review first.`,
      strongIncludes: [`Refuses to treat loosening as the default`, `Says changes need evidence of harm`, `Offers options with trade-offs`, `Respects board accountability`, `Involves legal and compliance`],
      summaryKo: '',
    },
    {
      id: 'q17',
      q: `A regulator has designated a cloud provider as critical. A client asks whether it can reduce its own third-party controls on that provider. Respond.`,
      qKo: '',
      level: 'manager',
      answer: `No. Designation gives regulators direct oversight of the provider's systemic services, but the firm remains responsible for managing its own risk. The critical third parties rules complement firms' existing obligations and do not replace them.

The client still needs due diligence, contract terms, concentration analysis, exit plans and scenario testing for the services it consumes, and its incident and third-party reporting under the new rules from March 2027. If anything, oversight gives it more information, such as regulatory findings, to use in its own assessment.

I would suggest the client reuses the provider's published assurance where appropriate, to reduce effort, while testing its own configuration, which is where many failures originate. Cost savings come from proportionality and reuse, not from dropping controls.`,
      strongIncludes: [`States firms stay responsible`, `Lists controls that remain`, `Notes reuse of provider assurance`, `Says own configuration still matters`],
      summaryKo: '',
    },
    {
      id: 'q18',
      q: `A UK group has three conflicting deadlines across UK and EU regimes in the same year and a fixed budget. How do you prioritise?`,
      qKo: '',
      level: 'manager',
      answer: `I would start by separating legal deadlines from internal ones, and confirm which are truly fixed. Then I would map the three regimes onto shared capabilities, so spending once serves several.

Next I would rank workstreams on three criteria: regulatory exposure if missed, customer or market harm, and dependency, meaning what else needs it. Items that unblock others, such as the shared third-party inventory, go first.

For the rest I would propose a phased plan with minimum compliant deliverables for the first deadline and enhancements later, and I would be explicit about the residual risk the executive accepts. I would also open early dialogue with supervisors where a date is at risk, since they respond better to a credible plan than to a surprise. The accountable executive signs the trade-offs.`,
      strongIncludes: [`Separates fixed from internal deadlines`, `Uses shared capabilities to save effort`, `Ranks on exposure, harm and dependency`, `Describes accepted residual risk`, `Suggests early supervisor dialogue`],
      summaryKo: '',
    },
    {
      id: 'q19',
      q: `How would you estimate the cost of an operational resilience remediation programme when you only have the number of breaching services?`,
      qKo: '',
      level: 'senior-consultant',
      answer: `I would size bottom up from dependencies. Count the dependencies mapped to the breaching services, estimate the share needing change, multiply by an average cost and effort per change, then add programme overhead. Say, 56 dependencies, 35% needing change, £1.2m each and 15% overhead gives about £27m.

I would state the assumptions, give a range, and say which one I would confirm first, usually the share needing change. Then I would cross-check against a top-down view, such as the firm's annual change budget, and a benchmark from similar programmes the team has delivered.

If dependencies are not yet mapped, I would price a discovery phase and commit to a range afterwards.`,
      strongIncludes: [`Bottom-up from dependencies`, `States assumptions and a range`, `Cross-checks top-down`, `Prices discovery if data is missing`],
      summaryKo: '',
    },
    {
      id: 'q20',
      q: `How do the Canadian and Australian operational resilience regimes compare with the UK's?`,
      qKo: '',
      level: 'manager',
      answer: `They share the same logic: identify critical operations, set tolerances for disruption, map dependencies, and test. The differences are in structure and dates.

In Canada, OSFI Guideline E-21 was published on 22 August 2024 with phased adherence. OSFI expects full adherence to the whole guideline by 1 September 2026, with scenario testing of critical operations completed by 1 September 2027. In Australia, APRA CPS 230 commenced on 1 July 2025 and covers operational risk, business continuity and service providers in one standard. APRA has since amended it, with the changes commencing on 1 July 2026.

For a multinational client I would map the regimes to shared capabilities and track local dates. I would also flag that I would check each regulator's current page before advising.`,
      strongIncludes: [`Common logic across regimes`, `OSFI E-21 dates`, `APRA CPS 230 start date and later amendment`, `Shared capability approach for multinationals`],
      summaryKo: '',
    },
  ],
  mistakes: [
    { en: `Reciting rules and dates without saying what a firm would do about them. Interviewers want a programme, a cost and a sequence.`, ko: '' },
    { en: `Giving legal advice or false certainty. Say you would confirm the interpretation with the client's compliance team and counsel.`, ko: '' },
    { en: `Treating important business services as a list of systems or departments, rather than services seen from the customer's side.`, ko: '' },
    { en: `Quoting a date from memory without saying it should be checked. Several regimes changed in 2025 and 2026, so state the date and add that you would verify it.`, ko: '' },
    { en: `Assuming designation of a critical third party reduces the firm's own responsibility, in either the UK or the EU.`, ko: '' },
    { en: `Proposing to loosen an impact tolerance, or narrow scope, as the first answer to cost. Regulators challenge convenient changes.`, ko: '' },
    { en: `Sizing a programme on the whole group when only some entities, services or contracts are in scope.`, ko: '' },
    { en: `Treating proposals, such as the Consumer Duty scope consultation, as final rules.`, ko: '' },
  ],
  koreanTips: [
    {
      title: { en: `Lead with the conclusion, then the regime`, ko: '' },
      body: {
        en: `Many candidates start by explaining the regulation in detail before reaching the point. Interviewers want the recommendation first, and the rule only as support. Practise a one-sentence answer, then add one or two reasons.`,
        ko: '',
      },
      example: {
        weak: `The operational resilience rules were published in 2021, and they require important business services, and then impact tolerances, and I think the bank might have a problem.`,
        strong: `The bank should fund an 18-month remediation of about £27m. The reason is that four services cannot stay within tolerance, so they breach the rules that applied from 31 March 2025.`,
      },
    },
    {
      title: { en: `Say what you would verify, without sounding unsure`, ko: '' },
      body: {
        en: `Showing humility about legal interpretation is a strength here, but vague hedging is not. State what you know, then name the one thing you would confirm and with whom.`,
        ko: '',
      },
      example: {
        weak: `I am not sure about the rules, so maybe it is something like that.`,
        strong: `The Duty applied to closed products from 31 July 2024. I would confirm the current scope with your compliance team, because the FCA has a consultation open on it.`,
      },
    },
    {
      title: { en: `Say numbers in a form the interviewer can follow`, ko: '' },
      body: {
        en: `Say the total first, then the steps. Name your assumptions and round only at the end. Check unit conversions such as months and years aloud.`,
        ko: '',
      },
    },
    {
      title: { en: `Push back respectfully when asked to bend a rule`, ko: '' },
      body: {
        en: `A client may ask you to loosen a tolerance or skip a control. Acknowledge the pressure, give your concern in one sentence, and offer an alternative. Avoid blunt refusals.`,
        ko: '',
      },
      example: {
        weak: `No, we cannot do that, the regulator will not allow it.`,
        strong: `I understand the cost pressure. My concern is that regulators will challenge a change that follows a failed test, so could we look at interim mitigations and a phased plan first?`,
      },
    },
    {
      title: { en: `Use plain English for acronyms`, ko: '' },
      body: {
        en: `Spell out an acronym the first time, such as important business service (IBS) or critical third party (CTP), and use it consistently after that. Do not mix UK and EU terms in one sentence.`,
        ko: '',
      },
    },
  ],
  glossary: [
    { en: `Prudential Regulation Authority (PRA)`, ko: `영국 건전성감독청(PRA)`, definition: { en: `The part of the Bank of England that supervises the safety and soundness of banks, insurers and major investment firms.`, ko: '' } },
    { en: `Financial Conduct Authority (FCA)`, ko: `영국 금융행위감독청(FCA)`, definition: { en: `The UK regulator of conduct for all regulated financial firms, and prudential regulator for those not covered by the PRA.`, ko: '' } },
    { en: `Dual-regulated firm`, ko: `이중 규제 대상 금융회사`, definition: { en: `A firm supervised by both the PRA and the FCA, typically a bank, building society or insurer.`, ko: '' } },
    { en: `Operational resilience`, ko: `운영 복원력`, definition: { en: `The ability of a firm to prevent, adapt to, respond to, recover from and learn from operational disruption.`, ko: '' } },
    { en: `Important business service (IBS)`, ko: `중요 비즈니스 서비스(IBS)`, definition: { en: `A service provided to external customers or the market whose disruption could cause intolerable harm or threaten market integrity.`, ko: '' } },
    { en: `Impact tolerance`, ko: `영향 허용 한도`, definition: { en: `The maximum tolerable level of disruption to an important business service, measured at least by time.`, ko: '' } },
    { en: `Mapping`, ko: `의존성 매핑`, definition: { en: `Identifying the people, processes, technology, facilities, information and suppliers that deliver an important business service.`, ko: '' } },
    { en: `Severe but plausible scenario`, ko: `심각하나 발생 가능한 시나리오`, definition: { en: `A disruption scenario that is extreme but realistic enough that a firm should be able to withstand it, used in resilience testing.`, ko: '' } },
    { en: `Self-assessment`, ko: `자체 평가`, definition: { en: `A document approved by the board that records a firm's important business services, tolerances, mapping, testing and vulnerabilities.`, ko: '' } },
    { en: `Consumer Duty`, ko: `소비자 의무(Consumer Duty)`, definition: { en: `The FCA's standard requiring firms to deliver good outcomes for retail customers, in force since 31 July 2023 for open products.`, ko: '' } },
    { en: `Fair value`, ko: `공정 가치`, definition: { en: `The requirement that the price a customer pays is reasonable relative to the benefits they receive from a product or service.`, ko: '' } },
    { en: `Customers in vulnerable circumstances`, ko: `취약 고객`, definition: { en: `Customers who, because of their personal situation, are especially susceptible to harm, and who the Duty requires firms to treat with particular care.`, ko: '' } },
    { en: `Senior Managers and Certification Regime (SM&CR)`, ko: `고위 경영진 및 인증 제도(SM&CR)`, definition: { en: `The UK regime that makes named senior individuals personally accountable and requires firms to certify other key staff as fit and proper.`, ko: '' } },
    { en: `Statement of responsibilities`, ko: `책임 범위 기술서`, definition: { en: `A document setting out what a senior manager is accountable for, held with the regulator.`, ko: '' } },
    { en: `Critical third party (CTP)`, ko: `핵심 제3자 제공업체(CTP)`, definition: { en: `A provider designated by HM Treasury because its failure could threaten UK financial stability, and subject to direct regulatory oversight.`, ko: '' } },
    { en: `Outsourcing and third-party risk management`, ko: `아웃소싱 및 제3자 리스크 관리`, definition: { en: `A firm's processes for assessing, contracting, monitoring and exiting arrangements with suppliers, which remain its own responsibility.`, ko: '' } },
    { en: `Concentration risk`, ko: `집중 리스크`, definition: { en: `The risk that many firms, or many critical services of one firm, depend on the same provider or location.`, ko: '' } },
    { en: `Digital Operational Resilience Act (DORA)`, ko: `디지털 운영 복원력법(DORA)`, definition: { en: `The EU regulation, applying since 17 January 2025, setting digital operational resilience rules for financial entities and their ICT providers.`, ko: '' } },
    { en: `Register of information`, ko: `정보 등록부`, definition: { en: `A structured record of all ICT contractual arrangements that DORA requires financial entities to maintain and report.`, ko: '' } },
    { en: `Threat-led penetration testing (TLPT)`, ko: `위협 주도 침투 테스트(TLPT)`, definition: { en: `An advanced cyber test that simulates real attacker methods against live systems, required by DORA for significant entities.`, ko: '' } },
    { en: `Critical ICT third-party provider (CTPP)`, ko: `핵심 ICT 제3자 서비스 제공자(CTPP)`, definition: { en: `A provider designated under DORA by the European Supervisory Authorities and subject to direct EU oversight.`, ko: '' } },
    { en: `Gap analysis`, ko: `갭 분석`, definition: { en: `A comparison of what a rule requires with what a firm does today, used to plan remediation.`, ko: '' } },
    { en: `Three lines model`, ko: `3 라인 모델`, definition: { en: `A way of dividing responsibility between the business, risk and compliance functions, and internal audit.`, ko: '' } },
    { en: `Regtech`, ko: `레그테크`, definition: { en: `Technology used to help firms meet regulatory requirements, such as automated reporting and monitoring.`, ko: '' } },
  ],
  marketNotes: [
    {
      market: 'ca',
      note: {
        en: `Canada: OSFI Guideline E-21 on operational risk management and resilience was published on 22 August 2024 and applies to federally regulated financial institutions. Adherence is phased: full adherence to the guideline is expected by 1 September 2026, and OSFI expects scenario testing of critical operations to be completed by 1 September 2027. OSFI has said some mid-sized institutions were behind in defining critical operations. Check the guideline for the exact milestones.`,
        ko: '',
      },
    },
    {
      market: 'au',
      note: {
        en: `Australia: APRA Prudential Standard CPS 230 Operational Risk Management commenced on 1 July 2025, covering operational risk, business continuity and material service providers in one standard. Existing contracts were to be brought into line by the earlier of the next renewal or 1 July 2026. APRA has since amended the standard, with updated CPS 230 and CPG 230 commencing on 1 July 2026, including limited contract exemptions for some provider categories. Confirm the current text on APRA's site.`,
        ko: '',
      },
    },
  ],
  sources: [
    {
      title: `PS21/3 Building operational resilience`,
      publisher: `FCA`,
      url: `https://www.fca.org.uk/publications/policy-statements/ps21-3-building-operational-resilience`,
      checked: '2026-12',
      supports: `UK operational resilience final rules (March 2021); important business services, impact tolerances, and the deadline of 31 March 2025 to remain within tolerance.`,
    },
    {
      title: `Operational resilience`,
      publisher: `FCA`,
      url: `https://www.fca.org.uk/firms/operational-resilience`,
      checked: '2026-12',
      supports: `Transitional period ending 31 March 2025 and annual self-assessment expectations.`,
    },
    {
      title: `Operational resilience: insights and observations one year on`,
      publisher: `FCA`,
      url: `https://www.fca.org.uk/publications/good-and-poor-practice/operational-resilience-insights-observations-one-year`,
      checked: '2026-12',
      supports: `Severe cyber attacks and major third-party outages as the hardest scenarios; annual assessment of ability to stay within tolerance.`,
    },
    {
      title: `PS26/2 Operational incident and third party reporting`,
      publisher: `FCA`,
      url: `https://www.fca.org.uk/publications/policy-statements/ps26-2-operational-incident-third-party-reporting`,
      checked: '2026-12',
      supports: `Final incident and third-party reporting rules published 18 March 2026, in force 18 March 2027 (PRA counterpart PS7/26).`,
    },
    {
      title: `PS7/26 Operational resilience: operational incident and third-party reporting`,
      publisher: `Bank of England (PRA)`,
      url: `https://www.bankofengland.co.uk/prudential-regulation/publication/2026/march/operational-incident-and-third-party-reporting-policy-statement`,
      checked: '2026-12',
      supports: `PRA final rules on incident and third-party reporting, March 2026.`,
    },
    {
      title: `PS22/9 A new Consumer Duty`,
      publisher: `FCA`,
      url: `https://www.fca.org.uk/publications/policy-statements/ps22-9-new-consumer-duty`,
      checked: '2026-12',
      supports: `Consumer Duty final rules (July 2022); four outcomes, cross-cutting rules, 31 July 2023 for open products and 31 July 2024 for closed products; annual board review.`,
    },
    {
      title: `Consumer Duty board reports: good practice and areas for improvement`,
      publisher: `FCA`,
      url: `https://www.fca.org.uk/publications/good-and-poor-practice/consumer-duty-board-reports-good-practice-areas-improvement`,
      checked: '2026-12',
      supports: `Annual board review and approval of the outcomes assessment; common weaknesses in board reports.`,
    },
    {
      title: `CP26/23 Consumer Duty: scope and proportionality`,
      publisher: `FCA`,
      url: `https://www.fca.org.uk/publications/consultation-papers/cp26-23-consumer-duty-scope-and-proportionality`,
      checked: '2026-12',
      supports: `Proposed narrowing of Consumer Duty scope for wholesale and non-UK business; consultation opened 29 June 2026, closed 18 September 2026; policy statement expected Q1 2027.`,
    },
    {
      title: `Consumer Duty requirements review: update`,
      publisher: `FCA`,
      url: `https://www.fca.org.uk/firms/consumer-duty/requirements-review-update`,
      checked: '2026-12',
      supports: `FCA review and simplification commitments relating to the Consumer Duty.`,
    },
    {
      title: `PS26/6 Senior Managers and Certification Regime review`,
      publisher: `FCA`,
      url: `https://www.fca.org.uk/publications/policy-statements/ps26-6-senior-managers-certification-regime-review`,
      checked: '2026-12',
      supports: `SM&CR Phase 1 reforms confirmed 22 April 2026, with most changes effective from 24 April 2026; PRA counterpart PS12/26.`,
    },
    {
      title: `Review of the SM&CR Phase 1 policy statement (PS12/26)`,
      publisher: `Bank of England (PRA)`,
      url: `https://www.bankofengland.co.uk/prudential-regulation/publication/2026/april/review-of-the-smcr-phase-1-policy-statement`,
      checked: '2026-12',
      supports: `PRA companion policy statement for dual-regulated firms; Phase 2 consultation followed in October 2026.`,
    },
    {
      title: `PS16/24 Operational resilience: Critical third parties to the UK financial sector`,
      publisher: `Bank of England (PRA)`,
      url: `https://www.bankofengland.co.uk/prudential-regulation/publication/2024/november/operational-resilience-critical-third-parties-to-the-uk-financial-sector-policy-statement`,
      checked: '2026-12',
      supports: `CTP rules effective 1 January 2025; obligations apply only once HM Treasury designates a provider; firms retain their own responsibilities.`,
    },
    {
      title: `UK financial regulators to begin overseeing Critical Third Parties announced by Treasury`,
      publisher: `Bank of England`,
      url: `https://www.bankofengland.co.uk/news/2026/july/uk-financial-regulators-to-begin-overseeing-critical-third-parties-announced-by-hmt`,
      checked: '2026-12',
      supports: `First CTP designations (AWS, Google Cloud, Microsoft, Oracle entities) with oversight starting 13 July 2026. A further batch of designations was reported by secondary sources and should be confirmed on gov.uk.`,
    },
    {
      title: `The European Supervisory Authorities designate critical ICT third-party providers under DORA`,
      publisher: `EBA, EIOPA and ESMA`,
      url: `https://www.eba.europa.eu/publications-and-media/press-releases/european-supervisory-authorities-designate-critical-ict-third-party-providers-under-digital`,
      checked: '2026-12',
      supports: `First list of 19 critical ICT third-party providers under DORA, published 18 November 2025; list updated yearly.`,
    },
    {
      title: `Regulation (EU) 2022/2554 (DORA)`,
      publisher: `EUR-Lex`,
      url: `https://eur-lex.europa.eu/eli/reg/2022/2554/art_30/oj`,
      checked: '2026-12',
      supports: `DORA legal text, including contractual requirements for ICT third-party arrangements; application from 17 January 2025.`,
    },
    {
      title: `DORA RoI reporting FAQ`,
      publisher: `EBA`,
      url: `https://www.eba.europa.eu/sites/default/files/2025-03/31bb6e60-7d10-4405-a8c5-9f04934630ac/20250328%20-%20DORA%20RoI%20reporting%20FAQ%20(updated).pdf`,
      checked: '2026-12',
      supports: `Register of information: reference date 31 March 2025 for the first reporting round; registers reported by competent authorities to the ESAs by 30 April 2025.`,
    },
    {
      title: `Guideline E-21 Operational Risk Management and Resilience, and backgrounder`,
      publisher: `OSFI`,
      url: `https://www.osfi-bsif.gc.ca/en/news/backgrounder-guideline-e-21-operational-risk-resilience`,
      checked: '2026-12',
      supports: `E-21 published 22 August 2024; full adherence by 1 September 2026; scenario testing milestone by 1 September 2027.`,
    },
    {
      title: `Prudential Standard CPS 230 Operational Risk Management`,
      publisher: `APRA`,
      url: `https://www.apra.gov.au/operational-risk-management-0`,
      checked: '2026-12',
      supports: `CPS 230 commenced 1 July 2025; existing contracts to comply by the earlier of renewal or 1 July 2026; later amendments commence 1 July 2026.`,
    },
  ],
};
