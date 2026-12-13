import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'tech-data-ai',
  kind: 'specialism',
  title: { en: `Technology, data and AI strategy`, ko: '기술·데이터·AI 전략' },
  summary: {
    en: `How to link technology choices to business strategy, and how to size, prioritise and control cloud, data and generative AI investments.`,
    ko: '기술 선택을 사업 전략과 연결하는 방법, 그리고 클라우드·데이터·생성형 AI 투자를 규모 추정하고 우선순위를 정하고 통제하는 방법을 다룹니다.',
  },
  seo: {
    title: { en: `Tech, data and AI strategy: consulting interview prep`, ko: '기술·데이터·AI 전략 컨설팅 면접 준비' },
    description: {
      en: `Prepare for technology, data and AI interviews: cloud economics, build vs buy, data strategy, generative AI use cases, AI regulation, two worked cases.`,
      ko: '기술·데이터·AI 면접 대비: 클라우드 경제성, 자체 개발 vs 구매, 데이터 전략, 생성형 AI 활용 사례, AI 규제, 케이스 2개를 다룹니다.',
    },
  },
  updated: '2026-12',
  overview: {
    en: `Technology interviews rarely test whether you can code or name products. They test whether you can connect a technology decision to money, risk and the client's strategy, and whether you can say so in plain language to a non-technical director. This module covers the ideas you are most likely to be asked about: IT strategy and architecture, cloud economics, build versus buy, technical debt, data strategy, generative AI use cases, AI risk and regulation. It ends with two worked cases and sixteen questions to rehearse aloud.`,
    ko: '기술 면접은 코딩 능력이나 제품명을 묻는 자리가 아닙니다. 기술 결정을 비용, 위험, 고객사의 전략과 연결할 수 있는지, 그리고 비기술 임원에게 쉬운 말로 설명할 수 있는지를 봅니다. 이 모듈은 IT 전략과 아키텍처, 클라우드 경제성, 자체 개발 vs 구매, 기술 부채, 데이터 전략, 생성형 AI 활용 사례, AI 리스크와 규제를 다룹니다. 마지막에는 케이스 2개와 소리 내어 연습할 질문 20개가 있습니다.',
  },
  interviewersTest: [
    { en: `Whether you start from the business outcome and treat technology as a means, not a goal.`, ko: '기술을 목적이 아닌 수단으로 보고, 사업 성과에서 출발하는지 봅니다.' },
    { en: `Whether you can build a simple, honest cost and benefit model, including one-off costs, running costs and the costs people forget.`, ko: '일회성 비용, 운영 비용, 흔히 놓치는 비용까지 포함해 단순하고 정직한 비용·편익 모델을 만들 수 있는지 봅니다.' },
    { en: `Whether you know the trade-offs behind fashionable choices (cloud, data mesh, generative AI) and can say when they are wrong.`, ko: '유행하는 선택(클라우드, 데이터 메시, 생성형 AI)의 트레이드오프를 알고, 언제 틀린 선택인지 말할 수 있는지 봅니다.' },
    { en: `Whether you can explain a technical idea in two sentences to a finance director.`, ko: '기술 개념을 재무 책임자에게 두 문장으로 설명할 수 있는지 봅니다.' },
    { en: `Whether you see risk and control as part of the design, not a late check: data leakage, model errors, regulation.`, ko: '리스크와 통제를 나중에 하는 점검이 아니라 설계의 일부로 보는지 봅니다. 데이터 유출, 모델 오류, 규제가 해당합니다.' },
    { en: `Whether you separate a proof of concept from a production service, and know what the gap costs.`, ko: '개념 검증(PoC)과 운영 서비스를 구분하고, 그 간극에 드는 비용을 아는지 봅니다.' },
  ],
  knowledge: [
    {
      id: 'it-strategy-and-architecture',
      heading: { en: `IT strategy and enterprise architecture`, ko: 'IT 전략과 전사 아키텍처' },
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
      summaryKo: 'IT 전략은 사업 전략을 실행하는 데 향후 3~5년간 어떤 기술 역량이 필요하고 가장 저렴하고 안전하게 얻는 방법이 무엇인지에 답합니다. 사업 전략에서 필요한 역량, 이를 뒷받침하는 애플리케이션·데이터·인프라 순으로 내려가며, 공백과 중복이 곧 과제입니다. 전사 아키텍처는 현재 상태, 목표 상태, 그 사이의 전환 상태를 그리며 전환 상태의 안전성과 비용이 특히 중요합니다.',
    },
    {
      id: 'cloud-economics',
      heading: { en: `Cloud economics: capex, opex, TCO and FinOps`, ko: '클라우드 경제성: CAPEX, OPEX, TCO, FinOps' },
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
      summaryKo: '클라우드가 자동으로 저렴한 것은 아닙니다. 비용의 형태가 바뀌고 유연성이 늘며, 워크로드가 맞을 때 비용이 줄 수 있습니다. 5년 총소유비용(TCO)을 같은 범위로 비교하고, 이전 비용과 데이터 전송 비용을 포함해야 합니다. 안정적이고 가동률이 높은 워크로드에서는 클라우드가 더 비쌀 수 있으며, FinOps는 사업 타당성의 전제 조건입니다.',
    },
    {
      id: 'build-buy-partner-and-debt',
      heading: { en: `Build, buy or partner, and technical debt`, ko: '자체 개발, 구매, 제휴와 기술 부채' },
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
      summaryKo: '자체 개발·구매·제휴는 차별성과 통제에 관한 결정입니다. 차별성, 적합성, 속도와 비용, 통제와 종속, 위험과 규제, 인력 기준으로 판단하고 숨은 비용을 정직하게 짚어야 합니다. 기술 부채는 운영 비용, 개발 지연, 장애 비용, 해소 비용, 위험 노출로 구체화하고, 이자가 큰 부채부터 해결합니다.',
    },
    {
      id: 'data-strategy-and-governance',
      heading: { en: `Data strategy, governance and operating choices`, ko: '데이터 전략, 거버넌스, 운영 모델' },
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
      summaryKo: '데이터 전략은 플랫폼이 아니라 개선하려는 의사결정과 활용 사례에서 출발합니다. 거버넌스는 책임자, 정의, 사용 권한, 보관 기간을 정하는 일이며 실제 의사결정에 연결되어야 작동합니다. 데이터 품질은 오류 비용이 큰 곳부터 원천에서 고치고, 데이터 메시와 중앙 플랫폼은 조직 규모와 성숙도에 따라 선택하며 절충형이 흔합니다.',
    },
    {
      id: 'genai-use-cases-and-value',
      heading: { en: `Generative AI: finding, prioritising and sizing use cases`, ko: '생성형 AI: 활용 사례 발굴, 우선순위, 가치 추정' },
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
      summaryKo: '생성형 AI는 언어 중심 업무이고 사람이 결과를 검토할 수 있으며 오답 비용이 제한적인 곳에서 가장 유용합니다. 업무 프로세스에서 사례를 찾고, 가치·실현 가능성·위험으로 우선순위를 정하며, 가치는 상향식으로 추정합니다. 절감된 시간은 용량일 뿐 현금이 아니므로 현금화 비율을 밝혀야 하고, PoC와 운영 사이의 간극과 비용도 계획에 넣어야 합니다.',
    },
    {
      id: 'ai-risk-and-controls',
      heading: { en: `AI risks and the controls that answer them`, ko: 'AI 리스크와 이에 대응하는 통제' },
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
      summaryKo: '리스크를 말할 때는 반드시 통제를 짝지어야 합니다. 환각, 데이터 유출, 편향, 지식재산권, 보안(프롬프트 인젝션), 공급사 종속 등이 주요 리스크입니다. 모델 리스크 관리는 모델 목록화, 위험 분류, 독립 검증, 모니터링으로 이루어지며, 통제의 강도는 위험 수준에 비례해야 합니다.',
    },
    {
      id: 'ai-regulation',
      heading: { en: `Regulation: the EU AI Act and the UK approach`, ko: '규제: EU AI법(AI Act)과 영국의 접근' },
      body: `Know the shape of both regimes and the dates, and say where you have checked them. The details changed during 2026, so quote dates carefully.

The EU AI Act classifies AI systems by risk:

- Unacceptable risk: banned practices, such as certain manipulative or social scoring uses. The bans and the AI literacy duty (Article 4) have applied since 2 February 2025, although the Digital Omnibus softened that duty from ensuring literacy to taking measures to support it.
- High risk: systems used in areas such as employment, education, credit scoring and essential services, and AI that is a safety component of regulated products. These face requirements on risk management, data quality, documentation, human oversight, accuracy and security.
- Limited risk: mainly transparency duties, for example telling people when they are talking to a machine, and labelling some generated content. Article 50 transparency obligations have applied since 2 August 2026. Generative AI systems already on the market before that date had until 2 December 2026 to comply with the Article 50(2) content-marking duty, so that grace period has now ended.
- Minimal risk: most other uses, with no specific obligations.

General-purpose AI model providers have had their own obligations since 2 August 2025, with Commission enforcement powers from 2 August 2026.

The high-risk dates have moved. Under the original timetable most high-risk obligations would apply from 2 August 2026. The Digital Omnibus amendment, Regulation (EU) 2026/1744, adopted by the Council on 29 June 2026, published in the Official Journal on 24 July 2026 and in force from 27 July 2026, replaced that with fixed dates: 2 December 2027 for stand-alone high-risk systems of the kind listed in Annex III, and 2 August 2028 for high-risk AI embedded in regulated products. Secondary sources written before adoption still show the older date, so quote the regulation, not older summaries.

Who is caught? The Act has extraterritorial reach. A UK firm can be in scope if it places AI systems on the EU market or if the output of its system is used in the EU. Penalties for the most serious breaches can reach a percentage of worldwide turnover, so a UK bank with EU customers cannot ignore it.

The UK approach is different in kind. The government's 2023 white paper and its 2024 response chose not to pass a single AI law. Instead, existing regulators (the FCA, PRA, Information Commissioner's Office, Ofcom, the CMA and others) apply five cross-sector principles within their own remit: safety, security and robustness; appropriate transparency and explainability; fairness; accountability and governance; and contestability and redress. Existing law still applies, including data protection law and, for financial firms, the FCA's Consumer Duty and senior manager accountability rules. There is still no AI-specific statute. The King's Speech of 13 May 2026 announced a Regulating for Growth Bill, which had not been introduced at the time of checking. The Data (Use and Access) Act 2025 also changed the UK rules on automated decision-making. Check gov.uk for any later change.

The practical message for a UK client with EU exposure: build one governance framework that meets the stricter standard, inventory your AI systems, classify them, and let the local rules shape the details.`,
      summaryKo: 'EU AI법은 AI 시스템을 위험 등급(금지, 고위험, 제한적 위험, 최소 위험)으로 나눕니다. 2026년 Digital Omnibus 개정(규정 (EU) 2026/1744, 2026년 7월 27일 발효)으로 고위험 의무 적용일이 2027년 12월 2일(단독형)과 2028년 8월 2일(제품 내장형)로 정해졌습니다. 영국은 단일 법 대신 기존 규제기관이 다섯 가지 원칙을 적용하는 방식이며, 영국 기업도 EU 시장과 연결되면 적용을 받을 수 있습니다. 영국에는 아직 AI 전용 법이 없으며, 2026년 5월 13일 국왕 연설에서 Regulating for Growth Bill이 예고되었으나 아직 제출되지 않았습니다. 2025년 데이터(이용 및 접근)법은 자동화된 의사결정 규칙을 바꾸었습니다. 제한적 위험의 투명성 의무(제50조)는 2026년 8월 2일부터 적용됩니다.',
    },
  ],
  frameworks: [
    {
      id: 'architecture-layers',
      name: { en: `Four-layer architecture view (business, application, data, infrastructure)`, ko: '4계층 아키텍처 관점(사업, 애플리케이션, 데이터, 인프라)' },
      whatItIs: `A way to describe how a company's technology supports its work, split into business capabilities, the applications that serve them, the data they use and the infrastructure underneath. It follows the logic of enterprise architecture methods such as TOGAF, published by The Open Group. It is used to describe a current state, a target state and the steps between.`,
      howToUse: `Use it to structure a question about a messy technology estate. Say: "I'd map this by capability first, then see which applications and data support each one, then look at hosting." Example: for a bank with three overlapping onboarding systems, you would show one capability (onboarding) supported by three applications, then ask which should survive and what the data migration involves.`,
      whenNotToUse: `Do not use it when the problem is a single decision with clear numbers, such as one cloud migration business case: a cost model fits better. Do not draw a full architecture in a 30-minute interview. Mention the layers in a sentence, then go to the issue that matters.`,
      summaryKo: '복잡한 기술 환경을 사업 역량, 이를 뒷받침하는 애플리케이션, 데이터, 인프라의 네 계층으로 나눠 설명합니다. 먼저 역량 기준으로 지도를 그린 뒤 중복과 공백을 찾는 데 쓰되, 30분 면접에서 전체 아키텍처를 그리지는 마십시오.',
    },
    {
      id: 'value-feasibility-risk',
      name: { en: `Value, feasibility and risk matrix`, ko: '가치·실현 가능성·위험 매트릭스' },
      whatItIs: `A prioritisation tool for technology and AI use cases. Each use case is scored on value (benefit size), feasibility (data, integration, adoption) and risk (customer harm, regulatory, security). Value against feasibility gives the picture; risk acts as a filter.`,
      howToUse: `Estimate value bottom up before scoring, and say how you scored feasibility. Example: "Claims summarisation scores high on value and feasibility with medium risk because a handler reviews the output, so it goes first. A customer-facing chatbot has lower value and high risk, so it waits."`,
      whenNotToUse: `Do not use it with invented scores; a 1 to 5 score that nobody can defend is theatre. Do not use it when one use case is clearly a legal requirement or a dependency for others: just do it. When only two options exist, a direct comparison of net value and risk is clearer.`,
      summaryKo: '기술·AI 활용 사례를 가치, 실현 가능성, 위험으로 점수화해 우선순위를 정하는 도구입니다. 가치는 상향식으로 먼저 추정하고 위험은 필터로 씁니다. 근거 없이 만든 점수는 소용없고, 법적 의무이거나 다른 과제의 선행 조건이면 바로 실행합니다.',
    },
    {
      id: 'build-buy-partner-scorecard',
      name: { en: `Build, buy or partner scorecard`, ko: '자체 개발·구매·제휴 스코어카드' },
      whatItIs: `A table that compares the three routes on differentiation, fit, speed, five-year cost, control and lock-in, risk and skills. Weights reflect the client's priorities.`,
      howToUse: `State the one or two criteria that decide the case, then show the others briefly. Example: "For a standard HR system, differentiation is low and speed matters, so I'd buy SaaS and test integration cost. For a pricing engine that is our edge, I'd build the core and buy the commodity parts."`,
      whenNotToUse: `Do not use it as a weighted-score exercise when one criterion is a veto, such as a data residency rule that rules out some vendors. Remove those options first. Also avoid it when the real question is how to run an existing system.`,
      summaryKo: '차별성, 적합성, 속도, 5년 비용, 통제와 종속, 위험, 인력의 기준으로 세 경로를 비교하는 표입니다. 사례를 결정짓는 한두 기준을 먼저 말하고, 데이터 위치 규정처럼 거부권이 있는 기준은 가중 점수 이전에 선택지를 먼저 제외합니다.',
    },
    {
      id: 'tco-model',
      name: { en: `Total cost of ownership model`, ko: '총소유비용(TCO) 모델' },
      whatItIs: `A five-year comparison of all costs of each option: running costs, one-off costs, people, and risk or downtime costs where they can be estimated. Present it as annual steady-state cost plus one-off cost, then derive payback.`,
      howToUse: `Agree the period and scope, list cost lines for each option on the same basis, then compute annual difference and payback. Say what is left out. Example: "On premises costs £9.0m a year. Cloud costs £8.0m. The saving is £1.0m against £7.0m of one-off cost, so cost alone does not justify it."`,
      whenNotToUse: `Do not use it alone when the main benefit is speed, resilience or a forced event such as a lease ending: add a benefits case. Do not build a detailed model before you know the options; start with a rough one to see whether the decision is close.`,
      summaryKo: '각 선택지의 5년간 모든 비용(운영, 일회성, 인력, 추정 가능한 위험·장애 비용)을 같은 기준으로 비교해 연간 차이와 회수 기간을 구하는 모델입니다. 속도나 복원력이 핵심 편익이면 편익 분석을 함께 쓰고, 선택지를 알기 전에는 상세 모델 대신 개략 모델부터 만듭니다.',
    },
    {
      id: 'data-mesh-vs-central',
      name: { en: `Data mesh and central platform comparison`, ko: '데이터 메시와 중앙 플랫폼 비교' },
      whatItIs: `Data mesh, described by Zhamak Dehghani, makes business domains own their data as products on a shared platform. The central model keeps data and engineering in one team. The comparison sets out where each fits, based on size, maturity, and how many domains need data.`,
      howToUse: `Ask three questions: how many domains need independent data, how strong is engineering inside each, and where does the bottleneck sit today? Example: "A group with eight business units and strong local engineering can try mesh. A 2,000-person firm with a small data team should stay central."`,
      whenNotToUse: `Do not recommend mesh because it is popular, or when the real problem is poor data quality in one system: fix that first. It is also the wrong tool for a client with no data governance at all; start with owners and definitions.`,
      summaryKo: '데이터 메시는 사업 도메인이 데이터를 프로덕트로 소유하고, 중앙 모델은 한 팀이 데이터와 엔지니어링을 맡습니다. 도메인 수, 각 도메인의 엔지니어링 역량, 현재 병목의 위치로 판단하며, 유행이라는 이유나 거버넌스가 없는 고객사에는 권하지 않습니다.',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: `Prioritising generative AI use cases at a UK insurer`, ko: '영국 보험사의 생성형 AI 활용 사례 우선순위 정하기' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: '영국 자동차·주택 보험사가 40개가 넘는 아이디어 중 먼저 추진할 생성형 AI 사례와 그 가치를 정하는 케이스입니다. 가치·실현 가능성·위험으로 평가해 보험금 청구 요약과 코딩 어시스턴트를 1차로, 언더라이팅 분류는 시범으로, 고객 챗봇은 보류하도록 권고합니다. 1차 구축비는 합계 110만 파운드, 순효과는 연 약 130만 파운드, 회수 기간은 약 10개월입니다.',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The brief`, ko: '과제 설명' },
          interviewer: `Harbourline Mutual is a UK motor and home insurer with £1.2bn of gross written premium and 2.4 million policies. Its board wants to spend on generative AI this year. Staff have already proposed more than forty ideas. The chief operating officer asks you: which use cases should we do first, and what will they be worth?`,
          candidate: `Thank you. So the question is which use cases to start with and what value to expect. Before I structure it, may I ask a few questions? Then I'll suggest an approach and drive from there.`,
          notes: `Restating the question in one line and asking permission to clarify is a clean opening. A weaker candidate starts listing AI ideas straight away.`,
        },
        {
          kind: 'clarify',
          heading: { en: `Clarifying questions`, ko: '확인 질문' },
          interviewer: `Go ahead. (If asked: the aim is a net cost saving plus better service. Harbourline has a cloud platform and an approved large language model service from a major provider. The board will not accept customer-facing risk this year. Budget for the first wave is about £2m one-off.)`,
          candidate: `Three questions. First, what does success mean: cost, service quality, or both? Second, what constraints do we have on data and on customer exposure? Third, what budget and timing are we working to?

So I understand: the goal is net cost saving with better service, we already have a cloud platform and an approved model service, the board wants limited customer-facing risk, and the first wave has about £2m of one-off budget. I'll treat that £2m as a cap on the first wave.`,
          notes: `Strong candidates turn the answers into constraints they use later. Note the cap and the risk appetite; both come back in the synthesis.`,
        },
        {
          kind: 'structure',
          heading: { en: `Proposed approach`, ko: '접근 방법 제안' },
          interviewer: `How would you go about it?`,
          candidate: `I'd take four steps. One, build a long list of use cases from the work itself, by looking at where staff read, write, search or classify. Two, size the value of each bottom up. Three, score feasibility and risk. Four, choose a first wave that fits the budget and risk appetite, and a second wave to test.

For criteria I'll use value, feasibility and risk. Value is the net annual benefit after running costs. Feasibility covers data access, integration and whether users will adopt it. Risk is customer harm, regulation and data sensitivity. I'll use risk as a filter, given the board's stance. Shall I start with the long list?`,
          notes: `The structure is short, ordered and tied to the clarified constraints. Offering to move on shows you are driving the case.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: `Long list of use cases`, ko: '활용 사례 롱리스트' },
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
          heading: { en: `Shortlist data`, ko: '후보 사례 데이터' },
          interviewer: `Here is what the team has gathered on the four. Tell me what you take from it.`,
          candidate: `Two things stand out. Underwriting triage has the biggest claimed benefit at £2.4m but the lowest feasibility, so I'd test that number. The chatbot has the highest risk and the smallest net benefit: £0.9m benefit against £0.7m a year of running cost leaves £0.2m. I'd like to check the benefit for claims summarisation and for the coding assistant bottom up before I rank them.`,
          notes: `The candidate reads the exhibit for a message, rather than reading every number aloud, and picks the numbers to challenge.`,
          exhibit: {
            title: { en: `Shortlisted use cases: team estimates`, ko: '후보 사례별 팀 추정치' },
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
          heading: { en: `Check the benefits and compute payback`, ko: '편익 검증과 회수 기간 계산' },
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
          heading: { en: `Ranking with feasibility and risk`, ko: '가치·실현 가능성·위험 기준 순위 결정' },
          interviewer: `So how do you rank them?`,
          candidate: `A and D go in the first wave. A has the best mix: about £1.0m net a year, payback under a year, feasibility 4 and medium risk because a handler reviews every summary before a decision. D is small but it is the easiest, with low risk, and it builds skills and the evaluation habits the later cases need.

C goes into a second wave as a pilot. It could be valuable, but feasibility is low, so the benefit is uncertain. I'd test it on one commercial line with a few brokers, and set a target for accuracy before we invest £1.5m.

B waits. Risk is 5 because it is customer-facing, which conflicts with the board's stance. The net value is £0.2m, and under the FCA's Consumer Duty the firm must be able to show customers get good outcomes, so a wrong answer is costly. Later, a version that suggests answers to agents, rather than answering customers, may be better.`,
          notes: `The ranking uses all three criteria and the earlier constraints. It also offers a safer variant of B, which interviewers like.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation`, ko: '권고안' },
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
      title: { en: `Cloud migration business case for a freight company`, ko: '물류 회사의 클라우드 전환 사업 타당성' },
      format: 'interviewer-led',
      level: 'consultant',
      minutes: 25,
      summaryKo: '영국 도로 화물 회사의 데이터센터 전체를 18개월 안에 퍼블릭 클라우드로 옮기자는 제안을 평가하는 케이스입니다. 연간 절감액은 100만 파운드, 일회성 비용은 700만 파운드로 단순 회수 기간이 7년입니다. 약정 할인과 복원력 편익을 반영해도 약 4년이어서, 단계적으로 전환하고 FinOps와 의사결정 관문을 두도록 권고합니다.',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The brief`, ko: '과제 설명' },
          interviewer: `Northgate Freight is a UK road freight company with £850m of revenue. It runs about 1,100 servers in two data centres. The lease on one data centre ends in 24 months. The chief information officer proposes moving everything to public cloud over 18 months. The finance director is sceptical. You are asked to assess the business case. First question: what would you want to know before you build a model?`,
          candidate: `I'd want to know four things. What is driving the proposal: cost, resilience, speed, or the lease? What does the estate look like: age of hardware, how steady the workloads are, and which applications are hard to move? What are the constraints: regulation, data location, contracts and skills? And what is the current annual run cost and what do the current plans for hardware refresh look like? I'd also ask whether the lease can be extended and at what price, because that sets the cost of doing nothing.`,
          notes: `The last question matters most. The baseline for a business case is the realistic alternative, not the status quo with no change.`,
        },
        {
          kind: 'structure',
          heading: { en: `Structuring the case`, ko: '사례 구조화' },
          interviewer: `Good. Assume the lease can be renewed at the same cost. How would you structure the business case?`,
          candidate: `I'd compare two options over five years: stay and refresh, or migrate to cloud. For each I'd build the annual steady-state cost, then the one-off costs, then the benefits that cost does not capture.

On the cost side I'd include hardware or cloud consumption, data centre space and power, software licences, staff, network and data transfer, and cloud management. One-off costs are the migration programme, re-engineering, training and running both environments in parallel.

Beyond cost, I'd look at resilience, speed of provisioning, and risk. Then I'd derive the annual saving and payback, and test sensitivity. Finally I'd look at which workloads should move and which should not, because migrating everything may not be optimal.`,
          notes: `The structure has a clear logic: two options, three types of cost and benefit, then sensitivity. It flags selective migration early.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `The cost comparison`, ko: '비용 비교' },
          interviewer: `Here is the cost comparison the team prepared. What do you notice?`,
          candidate: `Three things. The cloud option is only £1.0m a year cheaper, out of £9.0m. The saving is small because consumption is a large line at £3.4m, and software licences do not change. And some on-premises costs stay: £0.3m for data centre space for legacy systems, and £1.2m of staff, because the team is retrained rather than reduced. I'd also point out that cloud adds costs that on-premises does not have: £0.4m for cloud cost management and a higher £0.9m for network and data transfer. Does the model assume any commitment discount?`,
          notes: `The candidate reads the exhibit for the story, asks the right question about assumptions and notices costs that appear on one side only.`,
          exhibit: {
            title: { en: `Annual steady-state cost, year 3 (£m)`, ko: '연간 정상 상태 비용, 3년 차(백만 파운드)' },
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
          heading: { en: `Saving and payback`, ko: '연간 절감액과 회수 기간' },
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
          heading: { en: `Why cloud is not cheaper here, and what to do`, ko: '여기서 클라우드가 더 저렴하지 않은 이유와 대응' },
          interviewer: `Why is the saving so small, and what would you do about it?`,
          candidate: `The saving is small because most of the cost does not change: licences are the same, and cloud consumption is priced for flexibility that steady workloads do not need. Cloud is not cheaper for steady, high-utilisation workloads, for licences priced per core, or for data that moves a lot.

I'd do three things. First, rightsize and commit: if 70% of consumption is steady, buying committed capacity at a discount helps. Second, migrate selectively. Move the spiky workloads, such as route planning peaks and web traffic, and those on ageing hardware. Leave steady large databases for a later wave or keep them in colocation. Third, set up cost management from day one, because cloud bills tend to grow after migration.

I'd also check the one-off cost. Re-platforming everything is expensive; rehosting simple applications as they are is cheaper, though it saves less.`,
          notes: `The answer explains the cause before the fix, and offers three actions. A weaker answer says "negotiate with the vendor" and stops.`,
        },
        {
          kind: 'maths',
          heading: { en: `Sensitivity: commitment and resilience`, ko: '민감도 분석: 약정 할인과 복원력' },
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
          heading: { en: `Recommendation to the finance director`, ko: '재무 책임자에게 드리는 권고안' },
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
      qKo: '기업의 IT 전략을 사업 전략과 어떻게 연결하시겠습니까?',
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
      summaryKo: '사업 전략에서 출발해 필요한 사업 역량을 정하고, 이를 뒷받침하는 애플리케이션·데이터·인프라의 공백과 중복을 IT 과제로 삼습니다. 각 투자에는 사업 책임자와 성과 지표를 두고, 운영·성장·혁신 지출의 균형도 점검합니다.',
    },
    {
      id: 'q02',
      q: `What is the difference between capex and opex, and why does it matter when moving to cloud?`,
      qKo: 'CAPEX와 OPEX의 차이는 무엇이며, 클라우드 전환에서 왜 중요합니까?',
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
      summaryKo: 'CAPEX는 자산 구매로 감가상각을 통해 서서히 비용이 되고, OPEX는 사용한 서비스 비용으로 발생 시점에 비용이 됩니다. 클라우드는 지출을 OPEX로 옮겨 초기 영업이익이 나빠질 수 있고 유연성은 커지지만, 변동 지출이 늘지 않도록 FinOps가 필요합니다.',
    },
    {
      id: 'q03',
      q: `When is public cloud not the cheaper option?`,
      qKo: '퍼블릭 클라우드가 더 저렴하지 않은 경우는 언제입니까?',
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
      summaryKo: '가동률이 높고 예측 가능한 안정적 워크로드, 데이터 이동이 잦은 대용량 데이터, 코어 단위 라이선스, 재구축이 필요한 구형 애플리케이션, 규제·지연 시간 때문에 온프레미스에 남겨야 하는 경우입니다. 같은 범위로 5년 TCO를 비교해 워크로드별로 판단합니다.',
    },
    {
      id: 'q04',
      q: `What is FinOps, and why would a client need it?`,
      qKo: 'FinOps란 무엇이며, 고객사가 왜 필요로 합니까?',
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
      summaryKo: 'FinOps는 엔지니어링, 재무, 사업이 클라우드 지출을 함께 책임지고 관리하는 방식입니다. 태깅, 예산 설정, 라이트사이징, 미사용 자원 종료, 약정 할인 구매로 전환 후 비용 상승을 막으며, 사업 타당성의 조건으로 비용 모델에 포함해야 합니다.',
    },
    {
      id: 'q05',
      q: `A retailer asks whether to build or buy a new customer loyalty platform. How do you advise?`,
      qKo: '한 유통업체가 고객 로열티 플랫폼을 자체 개발할지 구매할지 묻습니다. 어떻게 조언하시겠습니까?',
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
      summaryKo: '먼저 로열티 제도가 차별화 요소인지 확인한 뒤 적합성, 속도, 5년 비용, 데이터 통제, 종속, 인력으로 판단합니다. 표준 기능은 구매하고 차별적인 부분은 직접 개발하는 혼합형을 기본으로 제안하며, 양쪽의 숨은 비용을 짚습니다.',
    },
    {
      id: 'q06',
      q: `How would you quantify a client's technical debt?`,
      qKo: '고객사의 기술 부채를 어떻게 정량화하시겠습니까?',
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
      summaryKo: '운영 비용 비중, 개발 지연, 장애 비용, 해소 비용(원금), 위험 노출 같은 재무 책임자가 읽을 수 있는 비용과 위험으로 환산합니다. 규모가 아니라 이자(연간 비용)가 큰 부채부터 우선하고, 폐기 예정 시스템의 부채는 그대로 두는 편이 낫습니다.',
    },
    {
      id: 'q07',
      q: `A chief executive says, "We need a data strategy." Where do you start?`,
      qKo: 'CEO가 "데이터 전략이 필요하다"고 말합니다. 어디서 시작하시겠습니까?',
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
      summaryKo: '플랫폼이 아니라 데이터로 개선할 핵심 의사결정 3~5개와 그 가치에서 시작합니다. 각 사례에 필요한 데이터와 품질, 소유자를 정하고 최소한의 기반(책임자, 공통 정의, 첫 활용에 맞는 플랫폼)만 먼저 구축하며, 전부 정제하려는 프로그램은 피합니다.',
    },
    {
      id: 'q08',
      q: `Would you recommend a data mesh or a central data platform?`,
      qKo: '데이터 메시와 중앙 데이터 플랫폼 중 무엇을 권하시겠습니까?',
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
      summaryKo: '조직 규모, 성숙도, 병목 위치에 달려 있습니다. 중소 규모에서 데이터 팀이 작다면 중앙 방식을, 성숙한 사업부가 여럿인 대기업이라면 두 도메인부터 단계적으로 메시로 가며, 기본 거버넌스가 없다면 메시는 권하지 않습니다.',
    },
    {
      id: 'q09',
      q: `What is a data product, and how is it different from a dataset?`,
      qKo: '데이터 프로덕트란 무엇이며 일반 데이터셋과 어떻게 다릅니까?',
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
      summaryKo: '데이터 프로덕트는 책임자, 목적, 정의, 품질 점검, 서비스 수준을 갖추고 사용자가 찾아 쓸 수 있도록 관리되는 데이터입니다. 신뢰와 재사용이 핵심이며, 여러 팀이 쓰고 오류 비용이 큰 데이터에만 적용하는 것이 효율적입니다.',
    },
    {
      id: 'q10',
      q: `How would you decide how much to invest in data quality?`,
      qKo: '데이터 품질에 얼마나 투자할지 어떻게 결정하시겠습니까?',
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
      summaryKo: '나쁜 데이터의 비용이 큰 핵심 프로세스부터, 정확성·완전성·일관성·적시성·중복을 측정하고 오류 비용을 금액으로 환산해 개선 비용과 비교합니다. 원천에서 고치고 용도별 목표 수준과 책임자를 정합니다.',
    },
    {
      id: 'q11',
      q: `How would you prioritise generative AI use cases for a client?`,
      qKo: '고객사의 생성형 AI 활용 사례 우선순위를 어떻게 정하시겠습니까?',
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
      summaryKo: '업무 프로세스에서 사례 롱리스트를 만들고 가치(상향식 추정), 실현 가능성, 위험으로 평가합니다. 위험은 필터나 타이브레이커로 쓰고, 사람이 결과를 검토하는 저위험 내부 도구를 1차로 선택해 근거와 거버넌스 습관을 쌓습니다.',
    },
    {
      id: 'q12',
      q: `Why do so many generative AI pilots never reach production?`,
      qKo: '왜 많은 생성형 AI 파일럿이 운영 단계에 이르지 못합니까?',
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
      summaryKo: '파일럿은 작고 정돈된 샘플에서의 가능성만 입증하지만 운영은 지저분한 실제 데이터, 평가, 통합, 통제, 비용, 책임 소재를 모두 요구하기 때문입니다. 파일럿 전에 성공 기준과 운영 예산, 사업 책임자를 정해 간극을 줄입니다.',
    },
    {
      id: 'q13',
      q: `What does it really cost to run a generative AI tool, beyond the licence?`,
      qKo: '라이선스 외에 생성형 AI 도구 운영에 실제로 드는 비용은 무엇입니까?',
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
      summaryKo: '추론 비용, 통합과 데이터 준비, 평가, 사람의 검토 시간, 보안·법무·리스크 검토, 지원과 변경 관리의 여섯 가지입니다. 파일럿이 아닌 운영 규모로 모델링하고, 현금화 가능한 편익에서만 차감해 사업 타당성을 보여 줍니다.',
    },
    {
      id: 'q14',
      q: `How do you control hallucination in a tool used by claims handlers?`,
      qKo: '보험금 청구 담당자가 쓰는 도구에서 환각을 어떻게 통제하시겠습니까?',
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
      summaryKo: '설계(근거 문서 기반과 출처 표시), 범위 제한, 사람의 검토, 실제 청구 건을 이용한 사전 테스트와 재테스트, 월별 샘플 모니터링과 중단 기준을 계층적으로 적용합니다. 잔여 위험은 지정된 책임자가 수용합니다.',
    },
    {
      id: 'q15',
      q: `Staff at a law firm are pasting client documents into a public AI chatbot. What do you recommend?`,
      qKo: '로펌 직원들이 고객 문서를 공개 AI 챗봇에 붙여 넣고 있습니다. 무엇을 권하시겠습니까?',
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
      summaryKo: '즉시 입력 가능 범위를 안내하고 노출 범위와 통지 의무(고객, 영국 정보위원회(ICO))를 법률 자문으로 확인합니다. 이어 데이터 학습 금지 조건과 접근 통제를 갖춘 승인 도구를 제공하고 정책, 교육, 책임자를 두어 수요를 안전한 경로로 옮깁니다.',
    },
    {
      id: 'q16',
      q: `Explain the EU AI Act's risk tiers to a UK client, and say what has changed on dates.`,
      qKo: '영국 고객사에 EU AI법의 위험 등급을 설명하고 바뀐 일정을 말씀해 보십시오.',
      level: 'senior-consultant',
      answer: `The Act sorts AI systems into four tiers. Unacceptable risk uses are banned, and those bans and the AI literacy duty have applied since 2 February 2025 (the Omnibus later softened that duty to taking measures to support literacy). High-risk systems, such as those used in employment, credit scoring, education and essential services, face requirements on risk management, data quality, documentation, human oversight and security. Limited-risk systems mainly carry transparency duties, such as telling people they are dealing with a machine, which have applied since 2 August 2026. Minimal-risk uses have no specific duties.

Providers of general-purpose AI models have had obligations since 2 August 2025.

On dates, the Digital Omnibus, Regulation (EU) 2026/1744, in force since 27 July 2026, moved the high-risk obligations to fixed dates: 2 December 2027 for stand-alone high-risk systems and 2 August 2028 for those embedded in regulated products. Earlier material that cites 2 August 2026 is out of date for those obligations.

For a UK client, the Act can apply if they place AI on the EU market or their system's output is used in the EU. I'd start with an inventory and classification of their systems, and I'd re-check dates against the Official Journal before advising.`,
      strongIncludes: [
        `Names all four tiers with examples`,
        `States the 2027 and 2028 dates correctly (Regulation 2026/1744)`,
        `Explains why a UK firm may be in scope`,
        `Recommends inventory and classification first`,
      ],
      summaryKo: '금지, 고위험, 제한적 위험, 최소 위험의 네 등급입니다. 금지와 AI 리터러시 의무는 2025년 2월 2일부터, 범용 AI 모델은 2025년 8월 2일부터 적용되며, Digital Omnibus(규정 (EU) 2026/1744, 2026년 7월 27일 발효)로 고위험 의무는 2027년 12월 2일과 2028년 8월 2일로 조정되었습니다. AI 리터러시 의무는 2025년 2월 2일부터 적용되었으나 Omnibus로 완화되었고, 제한적 위험의 투명성 의무(제50조)는 2026년 8월 2일부터 적용됩니다. 시스템 목록화와 분류를 먼저 권합니다.',
    },
    {
      id: 'q17',
      q: `How does the UK approach to AI regulation differ from the EU's, and what does it mean for a UK bank?`,
      qKo: '영국의 AI 규제 접근은 EU와 어떻게 다르며, 영국 은행에는 어떤 의미입니까?',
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
      summaryKo: 'EU는 단일한 위험 등급형 법을 제정했고, 영국은 기존 규제기관이 다섯 가지 원칙을 각자의 관할에서 적용하는 원칙 중심 방식입니다. 은행에는 AI 전용 법은 없지만 소비자 의무(Consumer Duty), 정보 보호법, PRA의 SS1/23 등이 적용되므로 더 엄격한 기준에 맞춘 단일 거버넌스를 권합니다.',
    },
    {
      id: 'q18',
      q: `A board has spent £6m on AI over 18 months and cannot see any profit impact. What would you tell them?`,
      qKo: '이사회가 18개월간 AI에 600만 파운드를 썼지만 이익 영향이 보이지 않습니다. 어떻게 말씀하시겠습니까?',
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
      summaryKo: '원인(편익의 미현금화, 가치가 낮은 사례 선택, 파일럿의 미확산, 기준선 부재)을 먼저 진단합니다. 모든 사례를 확산·수정·중단으로 분류하고, 자원을 규모가 큰 두세 개 프로세스로 돌리며 사업 책임자와 용량의 사용 방식을 합의합니다. 일부 지출은 학습과 인프라 가치라고 솔직히 말합니다.',
    },
    {
      id: 'q19',
      q: `A UK bank runs a 25-year-old core banking system. Describe a target architecture and the transition states, and the main risks.`,
      qKo: '영국 은행이 25년 된 코어 뱅킹 시스템을 운영합니다. 목표 아키텍처와 전환 상태, 주요 위험을 설명해 보십시오.',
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
      summaryKo: '모듈형 서비스, 공유 데이터 계층, API를 갖춘 목표 상태를 정하되 빅뱅 교체 대신 안전하게 운영 가능한 전환 상태를 거칩니다. API 계층으로 감싸고, 상품 단위로 신규 코어에 이전하며, 기존 시스템을 단계적으로 폐기합니다. 데이터 이전 오류, 이중 운영 비용, 핵심 인력 이탈, 운영 복원력이 주요 위험이며 단계마다 의사결정 관문을 둡니다.',
    },
    {
      id: 'q20',
      q: `How would you set up model risk governance for generative AI in a UK bank, given it cannot be validated like a credit model?`,
      qKo: '영국 은행에서 신용 모델처럼 검증하기 어려운 생성형 AI의 모델 리스크 거버넌스를 어떻게 구성하시겠습니까?',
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
      summaryKo: '기존 모델 리스크 프레임워크를 SS1/23 구조로 확장하되 통제는 용도에 비례시킵니다. 생성형 AI 용도를 모두 목록화해 위험 등급을 매기고, 고정된 사례와 적대적 프롬프트로 검증을 조정하며, 모니터링과 중단 장치, 선임관리자 제도와 3선 방어에 따른 책임을 정합니다. 공급사 모델 변경 위험도 관리합니다.',
    },
  ],
  mistakes: [
    { en: `Treating technology as the goal. Recommending cloud, mesh or generative AI without saying which business outcome improves and by how much.`, ko: '기술 자체를 목표로 삼는 것. 어떤 사업 성과가 얼마나 개선되는지 말하지 않고 클라우드, 데이터 메시, 생성형 AI를 권하는 것.' },
    { en: `Comparing cloud cost with only the server line on premises, or comparing on-premises cost with cloud and leaving out migration, data transfer and management.`, ko: '클라우드 비용을 온프레미스의 서버 비용만과 비교하거나, 온프레미스를 클라우드와 비교하면서 이전, 데이터 전송, 관리 비용을 빠뜨리는 것.' },
    { en: `Counting time saved as cash. Capacity becomes savings only if hours, hiring or headcount actually change.`, ko: '절감된 시간을 현금으로 계산하는 것. 용량은 근무 시간, 채용, 인력이 실제로 바뀔 때만 절감이 됩니다.' },
    { en: `Using jargon without translating it. Say "a place where staff can safely use an AI tool" before "enterprise LLM platform".`, ko: '전문 용어를 풀어 쓰지 않는 것. 엔터프라이즈 LLM 플랫폼이라고 하기 전에 직원이 AI 도구를 안전하게 쓸 수 있는 환경이라고 먼저 말하십시오.' },
    { en: `Describing risks without controls. Name the control and who owns it each time you name a risk.`, ko: '통제 없이 리스크만 설명하는 것. 리스크를 말할 때마다 통제와 그 책임자를 함께 말하십시오.' },
    { en: `Treating a proof of concept as a finished service. Always mention the production gap and its cost.`, ko: 'PoC를 완성된 서비스처럼 다루는 것. 운영 단계로 가는 간극과 그 비용을 반드시 언급하십시오.' },
    { en: `Quoting regulation dates from memory. Say where you checked them, and note that the EU high-risk dates were moved in 2026.`, ko: '규제 일정을 기억에 의존해 말하는 것. 확인한 출처를 밝히고, EU 고위험 일정이 2026년에 조정되었음을 말하십시오.' },
    { en: `Recommending a fashionable model, such as data mesh, without asking about size, maturity and the real bottleneck.`, ko: '규모, 성숙도, 실제 병목을 묻지 않고 데이터 메시 같은 유행하는 모델을 권하는 것.' },
    { en: `Forgetting the transition. A target architecture without safe intermediate states is a drawing, not a plan.`, ko: '전환 과정을 잊는 것. 안전한 중간 상태가 없는 목표 아키텍처는 계획이 아니라 그림입니다.' },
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
    { en: `Enterprise architecture`, ko: `전사 아키텍처`, definition: { en: `A description of how a company's business capabilities, applications, data and infrastructure fit together, now and in future.`, ko: '비즈니스 역량, 애플리케이션, 데이터, 인프라가 현재와 미래에 어떻게 맞물리는지 기술한 것입니다.' } },
    { en: `Target state and transition state`, ko: `목표 상태 및 전환 상태`, definition: { en: `The target state is where the architecture should end up; transition states are the working steps in between.`, ko: '목표 상태는 아키텍처가 최종적으로 도달할 모습이고, 전환 상태는 그 사이에서 실제로 운영되는 중간 단계입니다.' } },
    { en: `Capex and opex`, ko: `자본적 지출(CAPEX)과 운영 비용(OPEX)`, definition: { en: `Capex buys assets that are depreciated over time; opex pays for services as they are used.`, ko: 'CAPEX는 시간에 걸쳐 감가상각되는 자산을 구매하는 지출이고, OPEX는 사용한 서비스에 대해 지불하는 비용입니다.' } },
    { en: `Total cost of ownership (TCO)`, ko: `총소유비용(TCO)`, definition: { en: `The full cost of an option over its life, including running, one-off and people costs.`, ko: '운영 비용, 일회성 비용, 인건비를 포함해 한 선택지의 전 기간에 걸친 총비용입니다.' } },
    { en: `FinOps`, ko: `파이낸스옵스(FinOps)`, definition: { en: `A practice in which engineering, finance and the business share responsibility for managing cloud spending.`, ko: '엔지니어링, 재무, 사업이 클라우드 지출 관리의 책임을 함께 지는 운영 방식입니다.' } },
    { en: `Rightsizing`, ko: `라이트사이징(적정 규모 조정)`, definition: { en: `Matching the size of cloud resources to actual demand so the client does not pay for unused capacity.`, ko: '클라우드 자원의 크기를 실제 수요에 맞춰 사용하지 않는 용량에 비용을 내지 않도록 하는 것입니다.' } },
    { en: `Software as a service (SaaS)`, ko: `서비스형 소프트웨어(SaaS)`, definition: { en: `Software rented and run by a vendor over the internet, usually for a fee per user or per use.`, ko: '공급사가 인터넷을 통해 운영하고 임대하는 소프트웨어로, 보통 사용자 수나 사용량에 따라 요금을 냅니다.' } },
    { en: `Vendor lock-in`, ko: `벤더 종속(락인)`, definition: { en: `A situation in which switching supplier is so costly or difficult that the client has little negotiating power.`, ko: '공급사를 바꾸는 비용이나 어려움이 너무 커서 고객사의 협상력이 거의 없어지는 상황입니다.' } },
    { en: `Technical debt`, ko: `기술 부채`, definition: { en: `The extra cost of change and operation caused by past shortcuts or ageing technology.`, ko: '과거의 임시방편이나 노후 기술 때문에 변경과 운영에 추가로 드는 비용입니다.' } },
    { en: `Data governance`, ko: `데이터 거버넌스`, definition: { en: `The rules, owners and decision rights that say how data is defined, used, protected and kept.`, ko: '데이터를 어떻게 정의하고 사용, 보호, 보관할지를 정하는 규칙, 책임자, 의사결정 권한입니다.' } },
    { en: `Data quality`, ko: `데이터 품질`, definition: { en: `How accurate, complete, consistent, timely and unique data is for the use it serves.`, ko: '데이터가 쓰이는 용도에 비해 얼마나 정확하고 완전하고 일관되며 시의적절하고 중복이 없는지를 뜻합니다.' } },
    { en: `Data product`, ko: `데이터 프로덕트`, definition: { en: `A dataset or service managed like a product, with an owner, documentation, quality checks and a service level.`, ko: '책임자, 문서, 품질 점검, 서비스 수준을 갖추고 제품처럼 관리되는 데이터셋 또는 서비스입니다.' } },
    { en: `Data mesh`, ko: `데이터 메시`, definition: { en: `An approach in which business domains own their data as products on a shared platform, described by Zhamak Dehghani.`, ko: '사업 도메인이 공유 플랫폼 위에서 자기 데이터를 프로덕트로 소유하는 접근으로, Zhamak Dehghani가 제시했습니다.' } },
    { en: `Generative AI`, ko: `생성형 AI`, definition: { en: `AI that produces new text, images, code or summaries from a prompt, using a model trained on large amounts of data.`, ko: '프롬프트를 바탕으로 대량 데이터로 학습한 모델이 새로운 텍스트, 이미지, 코드, 요약을 만들어 내는 AI입니다.' } },
    { en: `Large language model (LLM)`, ko: `대규모 언어 모델(LLM)`, definition: { en: `A model trained on very large amounts of text that predicts and generates language.`, ko: '매우 방대한 텍스트로 학습해 언어를 예측하고 생성하는 모델입니다.' } },
    { en: `Proof of concept (PoC)`, ko: `개념 검증(PoC)`, definition: { en: `A small trial to show that an idea can work, which is not the same as a production service.`, ko: '아이디어가 작동할 수 있음을 보이는 소규모 시험이며, 운영 서비스와는 다릅니다.' } },
    { en: `Inference`, ko: `추론(인퍼런스)`, definition: { en: `Running a trained model to produce an answer; the usage charge for it is an ongoing cost.`, ko: '학습된 모델을 실행해 답을 만드는 일이며, 그에 따른 사용료는 지속적으로 드는 비용입니다.' } },
    { en: `Hallucination`, ko: `환각(할루시네이션)`, definition: { en: `A confident but false or invented statement produced by a generative model.`, ko: '생성형 모델이 확신에 차서 내놓는 거짓이거나 지어낸 진술입니다.' } },
    { en: `Prompt injection`, ko: `프롬프트 인젝션`, definition: { en: `An attack in which hidden instructions in a document or page steer a model into unintended actions.`, ko: '문서나 웹 페이지에 숨긴 지시로 모델을 의도하지 않은 동작으로 유도하는 공격입니다.' } },
    { en: `Evaluation (evals)`, ko: `평가(Evals)`, definition: { en: `Repeatable tests that score an AI system's answers against known good ones.`, ko: 'AI 시스템의 답변을 정답과 비교해 점수를 매기는 반복 가능한 테스트입니다.' } },
    { en: `Model risk management (MRM)`, ko: `모델 리스크 관리(MRM)`, definition: { en: `The discipline of inventorying, classifying, validating and monitoring models and the risk of their errors.`, ko: '모델을 목록화, 분류, 검증, 모니터링하고 모델 오류의 위험을 관리하는 체계입니다.' } },
    { en: `Human in the loop`, ko: `휴먼 인 더 루프`, definition: { en: `A design in which a person reviews or approves the AI's output before it has an effect.`, ko: '사람이 AI의 결과를 검토하거나 승인한 뒤에 그 결과가 효력을 갖도록 하는 설계입니다.' } },
    { en: `EU AI Act`, ko: `EU AI법(AI Act)`, definition: { en: `The EU law that regulates AI systems by risk tier, with different duties for each tier.`, ko: 'AI 시스템을 위험 등급별로 규제하고 등급마다 다른 의무를 부과하는 EU 법입니다.' } },
    { en: `High-risk AI system`, ko: `고위험 AI 시스템`, definition: { en: `Under the EU AI Act, a system in listed areas such as employment or credit, or a safety component of a regulated product, which faces the strictest requirements.`, ko: 'EU AI법에서 고용, 신용 같은 열거된 영역의 시스템이나 규제 제품의 안전 구성요소로, 가장 엄격한 요건이 적용됩니다.' } },
    { en: `General-purpose AI model (GPAI)`, ko: `범용 AI 모델(GPAI)`, definition: { en: `A broadly capable AI model that can serve many tasks, with its own obligations for providers under the EU AI Act.`, ko: '여러 작업에 쓰일 수 있는 폭넓은 능력의 AI 모델로, EU AI법에서 제공자에게 별도의 의무가 있습니다.' } },
    { en: `Principles-based regulation`, ko: `원칙 중심 규제`, definition: { en: `Regulation that sets broad outcomes and principles for firms to apply, instead of detailed rules for every case.`, ko: '모든 경우에 대한 세부 규칙 대신, 기업이 적용할 폭넓은 성과와 원칙을 정하는 규제 방식입니다.' } },
  ],
  marketNotes: [
    {
      market: 'us',
      note: {
        en: `The United States has no single federal AI law comparable to the EU Act. Rules come from sector regulators, existing consumer protection law and a growing set of state laws, so a firm operating in several states faces a patchwork. Check current state and federal positions with counsel before advising.`,
        ko: '미국에는 EU AI법에 필적하는 단일 연방 AI 법이 없습니다. 규제는 분야별 규제기관, 기존 소비자 보호법, 늘어나는 주 법률에서 나오므로 여러 주에서 사업하는 기업은 규제가 중첩되는 상황에 놓입니다. 조언하기 전에 최신 주·연방 입장을 법률 전문가와 확인해야 합니다.',
      },
    },
  ],
  sources: [
    {
      title: `Artificial Intelligence: Council gives final green light to simplify and streamline rules`,
      publisher: `Council of the European Union`,
      url: `https://www.consilium.europa.eu/en/press/press-releases/2026/06/29/artificial-intelligence-council-gives-final-green-light-to-simplify-and-streamline-rules/`,
      checked: '2026-12',
      supports: `Digital Omnibus adopted by the Council on 29 June 2026 (Regulation (EU) 2026/1744, published in the OJ on 24 July 2026, in force 27 July 2026); high-risk dates of 2 December 2027 (stand-alone) and 2 August 2028 (embedded in products).`,
    },
    {
      title: `AI Act (regulatory framework for AI)`,
      publisher: `European Commission, Digital Strategy`,
      url: `https://digital-strategy.ec.europa.eu/en/policies/regulatory-framework-ai`,
      checked: '2026-12',
      supports: `Risk tiers; prohibitions and AI literacy from 2 February 2025; general-purpose AI obligations from 2 August 2025 and Commission enforcement powers from 2 August 2026. Some Commission pages still show older high-risk dates.`,
    },
    {
      title: `EU AI Omnibus enters into force, amending the AI Act`,
      publisher: `White & Case`,
      url: `https://www.whitecase.com/insight-alert/eu-ai-omnibus-enters-force-amending-ai-act`,
      checked: '2026-12',
      supports: `Regulation (EU) 2026/1744: Official Journal 24 July 2026, in force 27 July 2026. Secondary source; Article 50(2) grace period to 2 December 2026 for legacy generative systems reported by several law-firm notes.`,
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
