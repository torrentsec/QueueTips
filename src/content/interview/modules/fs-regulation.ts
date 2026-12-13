import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'fs-regulation',
  kind: 'specialism',
  title: { en: `Financial services regulation`, ko: '금융 서비스 규제' },
  summary: {
    en: `UK-led regulatory context for risk, regulation and FS strategy roles: operational resilience, Consumer Duty, SM&CR, third-party risk and DORA.`,
    ko: '영국 중심의 규제 배경: 운영 복원력, Consumer Duty(소비자 의무), SM&CR, 제3자 리스크, DORA를 리스크·규제·금융 전략 직무 관점에서 다룹니다.',
  },
  seo: {
    title: { en: `FS regulation interview prep: UK, DORA, Consumer Duty`, ko: '금융 규제 면접 대비: 영국, DORA, Consumer Duty' },
    description: {
      en: `Prepare for FS consulting interviews: operational resilience, Consumer Duty, SM&CR, critical third parties and DORA, with cases and questions.`,
      ko: '운영 복원력, Consumer Duty, SM&CR, 핵심 제3자, DORA를 사례와 연습 문제로 정리한 금융 컨설팅 면접 준비 가이드입니다.',
    },
  },
  updated: '2026-12',
  overview: {
    en: `This module gives you the regulatory context that financial services consulting interviews assume. It is context for commercial conversation, not legal advice: nobody expects a consultant to interpret rules like a lawyer. They expect you to know what a regime is for, who it applies to, which dates matter, and what a firm has to build to comply.

The module is UK-led. It covers the split between the FCA, the PRA and the Bank of England, then operational resilience, the Consumer Duty, the Senior Managers and Certification Regime, the UK critical third parties regime, and the EU Digital Operational Resilience Act (DORA). Short notes cover Canada and Australia. Several of these regimes changed in 2025 and 2026, so the dates and status here were checked against regulator pages in December 2026. Always re-check the regulator before quoting a date to a client.`,
    ko: '이 모듈은 금융 서비스 컨설팅 면접이 전제로 하는 규제 배경을 다룹니다. 상업적 대화를 위한 맥락일 뿐 법률 자문이 아니며, 컨설턴트가 변호사처럼 규정을 해석하리라고 기대하는 사람은 없습니다. 면접관은 해당 규제가 무엇을 위한 것인지, 누구에게 적용되는지, 어떤 날짜가 중요한지, 준수를 위해 회사가 무엇을 구축해야 하는지를 아는지 봅니다.\n\n영국을 중심으로 FCA(영국 금융행위감독청), PRA(영국 건전성감독청), 영란은행(Bank of England)의 역할 분담, 운영 복원력(operational resilience), Consumer Duty(소비자 의무), SM&CR(상급 관리자·인증 제도), 영국 핵심 제3자(critical third parties) 제도, EU의 DORA(디지털 운영 복원력법)를 다룹니다. 캐나다와 호주는 짧게 소개합니다. 이들 제도 중 다수가 2025~2026년에 바뀌었으며, 이곳의 날짜와 현황은 2026년 12월에 규제 당국 페이지로 확인한 것입니다. 고객에게 날짜를 말하기 전에는 반드시 당국 자료를 다시 확인하십시오.',
  },
  interviewersTest: [
    { en: `Commercial judgement: can you turn a rule into a programme, a cost and a sequence, rather than recite the rule?`, ko: '상업적 판단력: 규정을 암송하는 데 그치지 않고, 이를 프로그램, 비용, 순서로 바꿀 수 있는가?' },
    { en: `Regulatory literacy at the right depth: who regulates what, which regime applies to which firm, and which dates are live.`, ko: '적절한 깊이의 규제 이해: 누가 무엇을 규제하는지, 어느 제도가 어느 회사에 적용되는지, 어떤 날짜가 유효한지 아는가?' },
    { en: `Proportionality: do you scope a remediation to what the rules and the firm's risk actually require, instead of gold-plating?`, ko: '비례성: 과도하게 만들지 않고, 규정과 회사의 실제 위험이 요구하는 만큼으로 개선 범위를 정하는가?' },
    { en: `Structured problem solving on ambiguous, document-heavy problems, with a sensible first 30 days.`, ko: '모호하고 문서 중심인 문제를 구조적으로 풀고, 합리적인 첫 30일 계획을 세울 수 있는가?' },
    { en: `Awareness of what changed recently, and honesty about what you do not know. Candidates who bluff on a rule are marked down.`, ko: '최근 변화에 대한 인지와 모르는 것에 대한 솔직함. 규정을 아는 척하는 지원자는 감점됩니다.' },
    { en: `Client handling: telling a senior risk or compliance leader what you would do without sounding like their lawyer.`, ko: '고객 응대: 변호사처럼 들리지 않으면서 리스크·컴플라이언스 임원에게 무엇을 하겠다고 말할 수 있는가?' },
  ],
  knowledge: [
    {
      id: 'uk-architecture',
      heading: { en: `UK regulatory architecture`, ko: '영국 규제 체계' },
      body: `The UK uses a twin peaks model. The Prudential Regulation Authority (PRA), part of the Bank of England, supervises the safety and soundness of banks, building societies, insurers and the largest investment firms. The Financial Conduct Authority (FCA) supervises how all regulated firms treat customers and markets, and is also the prudential regulator for the many firms the PRA does not cover.

A bank or insurer is therefore dual regulated: the PRA looks at its balance sheet and resilience, and the FCA looks at its conduct. A consulting project often touches both. For example, one operational resilience programme answers to two sets of rules and two supervisors, which is why consultants build one set of evidence that serves both.

The Bank of England also has a financial stability role through the Financial Policy Committee, and a resolution role: it decides how a failing bank would be wound down or restructured. HM Treasury sets the legislative framework and, for example, decides which technology providers are designated as critical third parties.

Why this matters in an interview: the first question to ask on any regulatory case is which regulators and which regime apply to this firm. A UK retail bank is PRA and FCA regulated. A UK asset manager is usually FCA only. A UK broker with EU subsidiaries also has EU national and EU-level rules to think about. Naming this in the first minute shows you will not scope the wrong programme.

Stay at this altitude. You do not need rulebook references. You need to show that you understand that regulation is layered, that firms have to evidence compliance rather than assert it, and that supervisors judge outcomes as well as policies.`,
      summaryKo: '영국은 투 피크스(twin peaks) 모델을 씁니다. PRA는 은행, 보험사, 대형 투자회사의 건전성을, FCA는 모든 규제 대상 회사의 영업 행위를 감독하며, 은행과 보험사는 두 기관 모두의 규제를 받는 이중 규제 대상입니다. 한 프로그램이 서로 다른 관심사를 가진 두 감독기관을 상대할 수 있다는 점을 짚어야 합니다.',
    },
    {
      id: 'operational-resilience',
      heading: { en: `UK operational resilience`, ko: '영국 운영 복원력' },
      body: `UK operational resilience rules ask a simple question: if something severe but plausible goes wrong, can your most important services keep running within a level of disruption customers and markets can tolerate? The FCA and PRA published final rules in March 2021 (FCA PS21/3, with a matching PRA statement). They apply to banks, building societies, PRA-designated investment firms, insurers, and a range of FCA-regulated firms such as enhanced scope SM&CR firms, payment and e-money institutions, and recognised investment exchanges (RIEs).

The building blocks are:
- Important business services (IBS): the services a firm provides to external customers or the market, where a failure would cause intolerable harm or threaten market integrity. They are services, not systems or departments.
- Impact tolerance: the maximum tolerable level of disruption to each IBS. Time is a mandatory metric, and firms may add others such as volumes or number of customers affected.
- Mapping: identifying the people, processes, technology, facilities and information a service depends on, including third parties.
- Scenario testing: testing whether the firm can stay within tolerance in severe but plausible scenarios, such as a cyber attack or the failure of a key supplier.
- Self-assessment and lessons learned, approved by the board, and updated at least annually.

Key dates: firms had to be able to remain within their impact tolerances as soon as reasonably practicable after 31 March 2022, and in any event by 31 March 2025, when the transitional period ended. That date has passed. The live work now is annual self-assessment, repeated and more severe testing, fixing the gaps testing finds, and demonstrating this to the board and supervisors. The FCA noted in its one-year-on review that severe cyber attacks and major third-party outages were the hardest scenarios for firms.

A newer rule set adds incident and third-party reporting. The FCA (PS26/2) and PRA (PS7/26) published final rules on 18 March 2026, in force on 18 March 2027: a common definition of an operational incident, standard reporting thresholds, and notification and a register of material third-party arrangements.`,
      summaryKo: '운영 복원력 규정은 심각하지만 있을 법한 사고에서도 핵심 서비스가 고객과 시장이 견딜 수 있는 수준 안에서 유지되는지를 묻습니다. 2021년 3월에 최종 규정이 나왔고 이행 기한은 2025년 3월 31일이었으므로, 지금은 연간 자체 평가, 시나리오 테스트, 격차 해소가 상시 업무입니다.',
    },
    {
      id: 'consumer-duty',
      heading: { en: `Consumer Duty`, ko: 'Consumer Duty(소비자 의무)' },
      body: `The Consumer Duty is the FCA's higher standard of consumer protection for retail customers. The final rules were published in July 2022 (PS22/9). It applied to products and services that are open to sale or renewal from 31 July 2023, and to closed products and services from 31 July 2024.

It has three parts:
- The consumer principle: a firm must act to deliver good outcomes for retail customers.
- Three cross-cutting rules: act in good faith, avoid causing foreseeable harm, and enable and support customers to pursue their financial objectives.
- Four outcomes: products and services, price and value, consumer understanding, and consumer support.

Fair value is the most commercially sensitive outcome: a firm must be able to show that the price a customer pays is reasonable compared with the benefits they get. This can change product pricing, commission and fee structures, and the economics of a whole portfolio. Firms must also monitor outcomes using data, not only process, and pay particular attention to customers in vulnerable circumstances and to different groups of customers.

Governance is the other consulting hook. At least once a year the board, or equivalent governing body, must review and approve an assessment of whether the firm is delivering good outcomes. FCA reviews of board reports found common weaknesses: thin evidence of challenge, and weak treatment of vulnerability.

What changed recently: the FCA has been simplifying rules around the Duty and, in June 2026, opened consultation CP26/23 on scope and proportionality. It proposes to take some wholesale-only activities with no direct retail customer engagement out of scope, and to limit the Duty to retail business where the customer is usually resident in the UK. The consultation closed on 18 September 2026 and the FCA expects a policy statement in Q1 2027. The FCA says simplification is not a lowering of standards. Treat the proposals as proposals until final rules appear.`,
      summaryKo: 'Consumer Duty는 리테일 고객에 대한 FCA의 상향된 소비자 보호 기준으로, 2023년 7월 31일부터 판매 중인 상품에 적용되었고 종료 상품에는 2024년 7월 31일부터 적용되었습니다. 범위와 비례성에 관한 최근 협의안은 아직 확정 규정이 아니라는 점을 구분해야 합니다.',
    },
    {
      id: 'smcr-third-parties',
      heading: { en: `SM&CR and third-party risk`, ko: 'SM&CR과 제3자 리스크' },
      body: `The Senior Managers and Certification Regime (SM&CR) makes named individuals personally accountable. Each senior manager has a statement of responsibilities that says what they own, and the firm keeps a map of responsibilities showing there are no gaps. This matters in consulting because regulatory programmes need an accountable executive. A good programme plan names who owns each outcome. In operational resilience, for example, a firm must allocate responsibility to a senior manager.

SM&CR is being reformed. In April 2026 the FCA (PS26/6) and PRA (PS12/26) confirmed Phase 1 changes, most effective from 24 April 2026 with further tranches on 10 July and 1 September 2026. On 22 October 2026 the PRA (CP14/26) and the FCA (CP26/37) both published Phase 2 consultations proposing to remove the Certification Regime entirely, which would depend on primary legislation. Know the direction, a lighter regime and less pre-approval, and do not quote the detail.

Third-party risk has two layers. Firms stay responsible for their outsourcing and third-party arrangements and have to manage them proportionately (in the PRA's case under SS2/21). Then the critical third parties (CTP) regime gives the regulators direct oversight of providers whose failure could threaten UK financial stability. Rules came into force on 1 January 2025, but obligations only apply to a provider once HM Treasury designates it. HM Treasury made the first designations with effect from 13 July 2026: Amazon Web Services EMEA SARL, Google Cloud EMEA Limited, Microsoft Ireland Operations Limited and Oracle Corporation UK Limited. A second batch of five was announced on 17 November 2026, effective 23 November 2026 (SI 2026/1203, made 16 November): BlackRock Financial Management, Bloomberg L.P., Bottomline Technologies, Broadridge Financial Solutions and Form3 UK. That makes nine designated providers in total. The list is not exhaustive and may grow.

Designation does not remove a firm's own responsibility. Firms still need exit plans, concentration analysis and resilience testing for the services they buy, and the new incident and third-party reporting rules add a register of material arrangements from March 2027.`,
      summaryKo: 'SM&CR은 지명된 개인에게 개인적 책임을 지우는 제도로, 모든 규제 프로그램에는 책임 임원이 필요합니다. 영국 핵심 제3자(CTP) 제도는 지정된 제공자(2026년 7월 13일 4곳, 11월 17일 발표·11월 23일 발효 5곳 추가, 총 9곳)를 규제 당국이 직접 감독하게 하지만 회사 자신의 제3자 리스크 책임을 줄여 주지는 않습니다. 2026년 10월 PRA(CP14/26)와 FCA(CP26/37)는 인증 제도의 전면 폐지를 제안했으며 이는 1차 입법이 필요합니다.',
    },
    {
      id: 'dora',
      heading: { en: `DORA and UK firms with EU operations`, ko: 'DORA와 EU에 사업장이 있는 영국 회사' },
      body: `The Digital Operational Resilience Act (DORA, Regulation (EU) 2022/2554) is the EU's single rulebook for digital operational resilience across financial services. It has applied since 17 January 2025 and covers around twenty types of financial entity, including banks, insurers, investment firms, payment and e-money institutions, crypto-asset service providers and others, plus ICT third-party service providers.

It rests on five pillars:
- ICT risk management: a governed framework owned by the management body.
- ICT-related incident management and reporting: classification and reporting of major incidents to competent authorities.
- Digital operational resilience testing, including threat-led penetration testing (TLPT) for significant entities.
- ICT third-party risk: due diligence, contract content, exit strategies, and a register of information on all ICT contractual arrangements.
- Information sharing on cyber threats.

The register of information has been the most visible deliverable. Competent authorities reported registers to the European Supervisory Authorities (ESAs) by 30 April 2025, using a reference date of 31 March 2025 for the first round. The ESAs used the data to assess criticality and on 18 November 2025 published the first list of 19 critical ICT third-party providers, which are now subject to direct EU oversight. The list is updated yearly.

Relevance for UK firms: DORA applies to financial entities established in the EU. A UK group with a subsidiary in, for example, Ireland or the Netherlands has to meet DORA at entity level and show that the group framework supports it, even though the UK parent is not itself in scope. In practice this creates dual compliance with UK operational resilience and the CTP regime. Consultants spend time on the overlaps: one third-party register, one incident taxonomy, and one testing calendar that serves both regimes, with local exceptions where the rules differ. Note that the UK and EU definitions of critical providers differ and the lists are not the same.`,
      summaryKo: 'DORA(EU 디지털 운영 복원력법)는 2025년 1월 17일부터 적용되는 EU의 단일 규정집으로, ICT 리스크 관리, 사고 보고, 복원력 테스트, ICT 제3자 리스크, 정보 공유의 다섯 축으로 구성됩니다. 영국 모회사가 직접 대상이 아니더라도 EU 자회사는 적용 대상입니다.',
    },
    {
      id: 'consulting-angle',
      heading: { en: `How consultants help, and what interviewers test`, ko: '컨설턴트가 돕는 방식과 면접관이 보는 것' },
      body: `Regulatory work in consulting usually follows a recognisable arc.

- Interpretation and gap analysis: translate a rule into a small number of requirements, then assess the firm against each one, with evidence, and rate gaps by regulatory risk and effort.
- Remediation programme: group gaps into workstreams (for example mapping, testing, data, governance, third parties), sequence them, name accountable executives, and estimate cost and people.
- Target operating model for compliance: decide what sits in the first line (the business), what sits in risk and compliance, how the board gets information, and which processes are shared across regimes.
- Regtech and automation: use tooling for dependency mapping, third-party registers, complaints and outcomes monitoring, or regulatory change management. Technology helps once the process is clear, so do not lead with a tool.
- Supervisory engagement: help the firm prepare for regulator meetings, skilled-person reviews, and responses to findings.

What interviewers test is judgement. A strong candidate scopes proportionately, separates must-do from good practice, gives numbers a client could challenge, and says plainly what they would confirm with legal or compliance. A weak candidate recites a rule list, assumes every firm needs the same programme, or promises certainty about regulatory interpretation.

Say so out loud: "I would treat that as context and confirm the exact interpretation with your compliance team and counsel." That sentence costs nothing and shows maturity.

Typical first 30 days of a programme: agree scope and the accountable executive, inventory what exists, run the gap assessment with a clear rating scale, size remediation, and take a prioritised plan to the steering committee. Keep one master plan across regimes, because the same mapping and testing evidence often serves several rules.`,
      summaryKo: '규제 업무는 해석과 갭 분석, 개선 프로그램, 운영 모델 설계 순으로 진행되는 경우가 많습니다. 면접관은 규정을 암송하는지가 아니라 프로그램, 비용, 순서를 말할 수 있는지, 그리고 해석은 고객의 컴플라이언스 팀과 확인하겠다고 말하는지를 봅니다.',
    },
  ],
  frameworks: [
    {
      id: 'gap-analysis',
      name: { en: `Gap analysis against a regulatory requirement set`, ko: '규제 요건 대비 갭 분석' },
      whatItIs: `A structured comparison of what a rule requires with what the firm does today. You break the rule into a handful of requirements, collect evidence for each, rate the gap, and attach effort and regulatory-risk ratings so the output becomes a prioritised plan.`,
      howToUse: `Say: "I would break the regime into five or six requirements, assess each on design and operating effectiveness, rate each red, amber or green with evidence, then rank the gaps by regulatory exposure and effort." For operational resilience the rows might be IBS identification, tolerances, mapping, testing, governance and self-assessment.`,
      whenNotToUse: `Do not use it when the client does not yet know what the rule requires of them, or when the real issue is capability rather than compliance. Start with scoping and interpretation, or with a diagnostic of the underlying process.`,
      summaryKo: '규정이 요구하는 것과 회사가 현재 하는 일을 구조적으로 비교하는 방법입니다. 규정을 5~6개 요건으로 나눠 증거로 평가하고, 노력과 규제 리스크로 순위를 매깁니다.',
    },
    {
      id: 'remediation-sizing',
      name: { en: `Bottom-up remediation sizing`, ko: '바텀업 개선 비용 산정' },
      whatItIs: `A way to estimate programme cost and team size by counting what has to be fixed, then multiplying by a unit cost or effort. It works well for resilience and third-party work because the units (dependencies, contracts, processes) can be counted.`,
      howToUse: `State your units, share needing work, unit effort or cost, and an overhead. Then sense-check against a top-down benchmark and give a range. Example: 56 dependencies, 35% needing remediation, £1.2m each, plus 15% programme overhead.`,
      whenNotToUse: `Do not use it when you cannot count the units yet. Use a phased estimate: price a discovery phase first and commit to a range after it. Do not present false precision to a client.`,
      summaryKo: '고쳐야 할 것의 수를 세고 단위 비용이나 노력을 곱해 프로그램 비용과 인력을 추정하는 방법입니다. 단위(의존성, 계약, 프로세스)를 셀 수 있는 복원력과 제3자 업무에 적합하며, 탑다운 벤치마크로 점검하고 범위로 제시하십시오.',
    },
    {
      id: 'three-lines',
      name: { en: `Three lines model for compliance operating models`, ko: '컴플라이언스 운영 모델을 위한 3선 모델' },
      whatItIs: `A widely used way to split responsibility: the first line owns and manages risk in the business, the second line (risk and compliance) sets policy and challenges, and the third line (internal audit) gives independent assurance. It is the industry norm, not a rule, so treat it as a lens.`,
      howToUse: `Use it to design a target operating model: who owns the important business services, who runs testing, who challenges, and what the board sees. Point out where lines blur, for example a second line team building the first line controls.`,
      whenNotToUse: `Do not apply it rigidly in small firms where one person wears several hats, and do not use it as a substitute for naming accountable individuals under SM&CR.`,
      summaryKo: '1선은 사업에서 리스크를 관리하고, 2선(리스크·컴플라이언스)은 정책을 세우고 견제하며, 3선(내부 감사)은 독립적 확신을 제공하는 책임 분담 방식입니다. 업계 관행이지 규정은 아니므로 하나의 관점으로 쓰십시오.',
    },
    {
      id: 'regime-overlap-map',
      name: { en: `Regime overlap map`, ko: '규제 중복 지도' },
      whatItIs: `A simple matrix with regimes in the columns (UK operational resilience, Consumer Duty, CTP, DORA, and so on) and common capabilities in the rows (third-party register, incident management, testing, governance). It shows where one build can serve several rules.`,
      howToUse: `Offer it when a client has multiple regulatory deadlines: "I would map the regimes to shared capabilities, build the shared capability once to the strictest standard, and add small regime-specific layers." Flag where definitions differ, for example incident thresholds.`,
      whenNotToUse: `Do not force a single build where the rules genuinely conflict, or where entities are separate legal firms with different supervisors. Keep separate evidence where regulators will ask for it.`,
      summaryKo: '열에는 규제 제도, 행에는 공통 역량을 둔 단순한 표로, 하나의 구축이 여러 규정을 충족할 수 있는 곳을 보여 줍니다. 규제 기한이 여럿인 고객에게 가장 엄격한 기준으로 공통 역량을 한 번만 구축하자고 제안할 때 쓰십시오.',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: `Scoping an operational resilience remediation programme`, ko: '운영 복원력 개선 프로그램 범위 설정' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: '지원자 주도형 케이스입니다. 영향 허용 한도를 넘은 은행 서비스 네 개의 개선 프로그램을 진단, 비용 산정, 우선순위, 거버넌스로 구조화해, 의존성 기준으로 약 2,700만 파운드(범위 2,200만~3,200만 파운드)의 18개월 프로그램을 권고합니다.',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The brief`, ko: '브리프' },
          interviewer: `Our client is Harbourgate Bank, a UK retail bank with 3.2 million customers and 11 important business services. After its annual self-assessment and scenario testing, the chief operating officer says four services cannot stay within their impact tolerances in a severe but plausible scenario. The board wants a remediation programme scoped within six weeks. How would you approach it?`,
          candidate: `Thank you. Before I structure this, I would like to confirm a few facts, and I will treat the regulation as context rather than legal interpretation. May I take a minute to organise my thoughts?`,
          notes: `Strong candidates pause, restate the objective in one line, and say they will confirm the regulatory interpretation with the bank's own compliance team. Weak candidates start listing rules.`,
        },
        {
          kind: 'clarify',
          heading: { en: `Clarifying questions`, ko: '명확화 질문' },
          interviewer: `Ask what you need. I will answer what I can.`,
          candidate: `Three questions. First, what is the regulatory position: is this a supervisory finding or the bank's own assessment? Second, how were the four services chosen and what are their tolerances and tested recovery times? Third, how are dependencies mapped, and are any with third parties?`,
          notes: `Answer from the interviewer: it is the bank's own finding, which the PRA and FCA will see in the self-assessment. The bank has mapped each service end to end. The numbers are in the next exhibit. Three of the four services depend on two cloud providers.`,
        },
        {
          kind: 'structure',
          heading: { en: `Structure`, ko: '구조' },
          interviewer: `Go ahead with your structure.`,
          candidate: `I would split the work into four parts. One, diagnose: confirm why each service breaches, by dependency. Two, size the remediation: how many fixes, what each costs, and what team that implies. Three, prioritise and sequence: by customer harm, regulatory exposure and effort, with interim mitigations such as manual workarounds. Four, governance: accountable senior manager, board reporting and how we evidence progress to regulators. I would start with sizing, because that is what the board needs in six weeks.`,
          notes: `The answer-first line and the clear four-part split are what earn marks. A common weak answer is a generic project plan with no link to the breach.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `The four breaching services`, ko: '허용 한도를 넘은 네 개 서비스' },
          interviewer: `Here is the data from the testing. What do you notice?`,
          exhibit: {
            title: { en: `Tested recovery against impact tolerance`, ko: '영향 허용 한도 대비 테스트된 복구 시간' },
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
          heading: { en: `Sizing the programme`, ko: '프로그램 규모 산정' },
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
            `Range: plus or minus 20% of the 35% assumption gives 28% to 42% of dependencies, so 15.68 to 23.52 dependencies. Cost: 15.68 x £1.2m x 1.15 = £21.64m and 23.52 x £1.2m x 1.15 = £32.46m, so £21.6m to £32.5m, roughly £22m to £32m`,
          ],
          notes: `Interviewers check that you carry the unrounded 19.6 through the maths, state the total before the working, and give a range. Dividing by 18 instead of 1.5 is the usual slip.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: `Reducing cost and risk`, ko: '비용과 리스크 줄이기' },
          interviewer: `£27m is a lot. What could reduce the cost or the time to get within tolerance?`,
          candidate: `Four ideas. Reuse: the cloud providers are shared across three services, so fixing the multi-region design once could close several dependencies at the same time. Interim mitigation: manual payment workarounds or a second card processor route can bring tested recovery down before the full fix. Re-test the tolerance: if a tolerance is stricter than customer impact justifies, the board can review it, but only with evidence, as regulators will challenge convenient changes. Stage the spend: fund discovery and the two most severe services first, then release the rest on evidence.`,
          notes: `Weak answers propose loosening tolerances as the first lever. Strong answers say it is possible only with customer-harm evidence and board approval.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Risks and governance`, ko: '리스크와 거버넌스' },
          interviewer: `What could go wrong, and who should own this?`,
          candidate: `The main risks are cloud provider dependence, change collisions with other IT programmes, and a retest that still fails. I would name one accountable senior manager for operational resilience as the programme owner, report progress to the board with test results rather than activity, and agree early how we will discuss it with the PRA and FCA. I would also line up the new incident and third-party reporting rules due in March 2027, so we build the third-party register once.`,
          notes: `Credit for linking to SM&CR accountability and to the 2027 reporting rules without over-claiming detail.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation`, ko: '권고안' },
          interviewer: `The board chair walks in. Give me your recommendation in 30 seconds.`,
          candidate: `I recommend a funded, 18-month remediation programme of roughly £27m, with a range of £22–32m, starting with the payments and card authorisation services. It needs about 36 people on average and a named senior manager as owner. Month one is discovery to confirm the 35% assumption and put interim workarounds in place. The risks are cloud provider dependence and retest failure, and I would report progress to the board using test results. I would confirm the regulatory interpretation with your compliance team before we commit the plan.`,
          notes: `Answer first, number, range, next step, risk, and the caveat on interpretation.`,
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: `DORA and third-party risk for a UK group with EU subsidiaries`, ko: 'EU 자회사를 둔 영국 그룹의 DORA와 제3자 리스크' },
      format: 'interviewer-led',
      level: 'manager',
      minutes: 30,
      summaryKo: '면접관 주도형 케이스입니다. 영국 그룹의 EU 자회사 두 곳이 DORA 대상임을 확인하고, 계약 데이터에서 정보 등록부 대상 약 378건을 산정하며, 보완 작업이 약 1,260시간(4~5주)임을 계산해 하나의 그룹 프레임워크를 권고합니다.',
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The situation`, ko: '상황' },
          interviewer: `Calloway Group is a UK insurer and asset management group with two EU subsidiaries: an insurer in Ireland and an asset manager in the Netherlands. The group has 1,800 third-party contracts. After its first DORA register submission, the Irish regulator questioned the quality of the data. The group chief risk officer asks you to lead a fix. First question: why does DORA matter to a UK-headquartered group at all?`,
          candidate: `DORA applies to financial entities established in the EU, so the two subsidiaries are directly in scope even though the UK parent is not. The group has to show that the entities can meet DORA, including the ICT third-party risk rules and a register of information on all ICT contracts. If group-provided services, such as shared IT, support the subsidiaries, those arrangements are themselves part of the subsidiaries' ICT third-party picture. I would confirm the exact scope with EU counsel.`,
          notes: `Answer first, then the reason. Strong candidates distinguish entity-level obligations from group-wide design, and flag intra-group services.`,
        },
        {
          kind: 'clarify',
          heading: { en: `What does DORA require on third parties?`, ko: 'DORA는 제3자에 대해 무엇을 요구하는가' },
          interviewer: `What are the main things DORA asks of a firm on third parties?`,
          candidate: `Four things in plain terms. One, a register of information on all ICT contractual arrangements, which regulators use to see concentration and to designate critical providers. Two, due diligence and risk assessment before and during contracts. Three, required contract content, such as service levels, audit and access rights, and termination and exit provisions. Four, exit strategies and testing for services supporting critical or important functions. The management body remains accountable throughout.`,
          notes: `The register is the visible deliverable. The ESAs published the first list of 19 critical ICT third-party providers on 18 November 2025. Do not claim more detail than you know.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `The contract population`, ko: '계약 모집단' },
          interviewer: `Here is the group data. What does it tell you about the size of the fix?`,
          exhibit: {
            title: { en: `Third-party contracts by entity`, ko: '법인별 제3자 계약' },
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
          heading: { en: `Sizing the remediation`, ko: '개선 작업 규모 산정' },
          interviewer: `Assume the incomplete records need an average of 8 hours each to fix. How many records, how many hours, and how long with a team of eight analysts?`,
          candidate: `About 1,260 hours, or four to five weeks. Let me show the working. Irish incomplete records: 55% of 252 ICT contracts, which is 138.6. Sorry, 55% is the complete share. Incomplete is 45%, so 45% of 252 is 113.4. Dutch: 35% of 126, which is 44.1. Together about 157.5 records, at 8 hours that is 1,260 hours. With eight analysts at 7.5 hours a day, that is about 21 working days, so roughly four to five weeks including review.`,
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
          heading: { en: `Concentration and critical providers`, ko: '집중도와 핵심 제공자' },
          interviewer: `Two cloud providers support 60% of the critical functions in both EU entities. Both are on the ESAs' critical provider list. Does that reduce the group's responsibility?`,
          candidate: `No. Designation gives regulators direct oversight of the provider, but the entity stays responsible for its own risk. The group still needs due diligence, contract terms, exit plans and testing for those services, and its own concentration analysis. If 60% of critical functions sit with two providers, I would test a realistic exit or failover scenario and report the concentration to the board. UK rules point the same way: the UK has now designated nine providers under its own regime in two batches (13 July and 17 November 2026), and the same pair may be on both lists, so one evidence pack should serve both.`,
          notes: `A common error is to treat designation as a safety net. The lists differ between the UK and the EU, so check each one.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: `One framework for two regimes`, ko: '두 제도를 위한 하나의 프레임워크' },
          interviewer: `The group also has to meet UK operational resilience rules and, from March 2027, the UK incident and third-party reporting rules. How would you avoid building everything twice?`,
          candidate: `I would build a single group third-party register with fields that satisfy the strictest standard, then produce each regulator's view from it. The same goes for incident taxonomy: one classification with mapping to DORA major incident criteria and UK thresholds. And one testing calendar. I would keep local entity evidence separate where the Irish regulator will want it, and add small regime-specific layers.`,
          notes: `The answer shows the regime overlap idea. Note the risk of over-engineering: one gold-plated register can be expensive, so scope it to the data both regimes actually need.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Governance`, ko: '거버넌스' },
          interviewer: `Who needs to own this, and what does the board need to see?`,
          candidate: `Each EU entity's management body is accountable for its own ICT risk, so the Irish and Dutch boards need to own their registers and risk appetite. At group level I would name one executive, probably the group chief operating officer or chief risk officer, as owner of the shared framework. The boards need quarterly data on register completeness, critical-provider concentration, test results, and incidents, rather than a list of activities.`,
          notes: `Fine to hedge on who in practice: it depends on the group structure.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation`, ko: '권고안' },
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
      qKo: 'FCA와 PRA는 무엇이 다르며, 은행에 왜 중요합니까?',
      level: 'consultant',
      answer: `The PRA, part of the Bank of England, supervises the safety and soundness of banks, insurers and the largest investment firms. The FCA regulates conduct for all regulated firms and the prudential side for those the PRA does not cover. A bank is dual regulated, so it answers to both.

It matters because one programme can face two supervisors with different focus. For example, an operational resilience programme has to satisfy the PRA's concern about financial stability and the FCA's concern about customers and markets.

In practice I would build one body of evidence and tailor the reporting to each regulator. I would also ask which regime applies before scoping anything, since an asset manager may be FCA only.`,
      strongIncludes: [`Names both regulators and their remits`, `Uses the term dual regulated`, `Links to a practical consequence`, `Asks which regime applies`],
      summaryKo: 'FCA와 PRA의 차이와 이것이 은행에 중요한 이유를 묻는 질문입니다. PRA는 건전성, FCA는 영업 행위를 감독하며, 은행은 두 기관의 규제를 모두 받으므로 한 프로그램에 두 감독기관이 관여합니다.',
    },
    {
      id: 'q02',
      q: `What is an important business service, and how is it different from a system or a department?`,
      qKo: '중요 사업 서비스란 무엇이며, 시스템이나 부서와는 어떻게 다릅니까?',
      level: 'consultant',
      answer: `An important business service is a service a firm provides to external customers or the market, where disruption could cause intolerable harm to customers or threaten market integrity. It is defined from the outside in, by what the customer receives.

A system is a resource that supports a service, and a department is an organisational unit. One service, such as making a payment, relies on many systems, people, premises and suppliers across departments. That is why mapping follows the service end to end.

A common mistake is to list applications as important business services. I would start from customer journeys and ask what the customer could not do if it failed.`,
      strongIncludes: [`Defines it from the customer or market viewpoint`, `Distinguishes service from system and department`, `Mentions end-to-end mapping`, `Gives a payments example`],
      summaryKo: '중요 사업 서비스(important business service)의 정의를 묻는 질문입니다. 고객이 받는 것을 기준으로 바깥에서 안쪽으로 정의하며, 시스템이나 부서와는 구별되고 하나의 서비스가 여러 시스템과 공급업체에 의존합니다.',
    },
    {
      id: 'q03',
      q: `Explain impact tolerance and how you would help a firm set one.`,
      qKo: '영향 허용 한도를 설명하고, 회사가 이를 설정하도록 어떻게 돕겠는지 말씀해 주십시오.',
      level: 'consultant',
      answer: `An impact tolerance is the maximum level of disruption a firm can accept for an important business service, before intolerable harm occurs. Under the FCA rules time is a mandatory metric, and firms can add others such as volumes or customers affected.

To help a firm set one, I would take the customer's viewpoint: how long before customers suffer serious harm, for example missed mortgage payments or no access to cash. I would test it against past incidents, peer practice and the firm's capability, and get board approval.

A tolerance is not a recovery target the firm can currently meet. It reflects harm, so a firm may be outside it and need to invest. Setting it to match current capability is a typical error regulators challenge.`,
      strongIncludes: [`Defines tolerance as maximum tolerable disruption`, `Time is mandatory, other metrics optional`, `Anchors on customer harm`, `Warns against setting it to current capability`],
      summaryKo: '영향 허용 한도(impact tolerance)의 개념과 설정 방법을 묻는 질문입니다. 고객 관점에서 심각한 피해가 발생하기까지의 시간을 기준으로 시작해 회사의 역량과 대조하고 이사회 승인을 받습니다.',
    },
    {
      id: 'q04',
      q: `What key dates should a candidate know for UK operational resilience?`,
      qKo: '영국 운영 복원력과 관련해 지원자가 알아야 할 주요 날짜는 무엇입니까?',
      level: 'consultant',
      answer: `The rules were finalised in March 2021 (FCA PS21/3 and the PRA's matching statement). Firms had a transition period: they had to be able to stay within their impact tolerances as soon as reasonably practicable after 31 March 2022, and in any event by 31 March 2025. That date has passed, so today the obligation is continuing.

The live work is annual self-assessment, scenario testing, and fixing gaps. A newer item: the FCA and PRA confirmed incident and third-party reporting rules on 18 March 2026, which apply from 18 March 2027.

In an interview I would state the dates with confidence and add that I would re-check the regulator's page before advising a client.`,
      strongIncludes: [`31 March 2022 and 31 March 2025`, `Says the transition has ended`, `Mentions 18 March 2027 reporting rules`, `Offers to verify with the regulator`],
      summaryKo: '영국 운영 복원력의 주요 날짜를 묻는 질문입니다. 2021년 3월에 최종 규정이 나왔고, 2025년 3월 31일까지 허용 한도 내 유지 역량을 갖춰야 했으며, 현재는 지속적 의무입니다.',
    },
    {
      id: 'q05',
      q: `What are the four Consumer Duty outcomes and the three cross-cutting rules?`,
      qKo: 'Consumer Duty의 네 가지 성과와 세 가지 공통 규칙은 무엇입니까?',
      level: 'consultant',
      answer: `The four outcomes are products and services, price and value, consumer understanding, and consumer support. The three cross-cutting rules are: act in good faith, avoid causing foreseeable harm, and enable and support customers to pursue their financial objectives. All sit under the consumer principle: deliver good outcomes for retail customers.

The Duty applied to open products from 31 July 2023 and to closed products from 31 July 2024. The board must review and approve an assessment of outcomes at least once a year.

I would add that outcomes are monitored through data, not policy documents, which is what changes how firms operate.`,
      strongIncludes: [`All four outcomes named correctly`, `All three cross-cutting rules named`, `Both 2023 and 2024 dates`, `Mentions the annual board assessment`],
      summaryKo: 'Consumer Duty의 네 가지 성과와 세 가지 공통 규칙을 묻는 질문입니다. 상품·서비스, 가격과 가치, 소비자 이해, 소비자 지원의 네 성과와 선의, 예견 가능한 피해 방지, 고객의 재무 목표 지원의 세 규칙을 설명합니다.',
    },
    {
      id: 'q06',
      q: `How does the Consumer Duty change how a firm prices products?`,
      qKo: 'Consumer Duty는 회사의 상품 가격 책정 방식을 어떻게 바꿉니까?',
      level: 'senior-consultant',
      answer: `It requires firms to show that the price a customer pays is reasonable relative to the benefits they receive. That is a fair value assessment, done by product and customer group, with evidence.

In practice it can change commission and fee structures, cross-subsidy between customer groups, and pricing for long-standing customers. If a product fails the assessment the firm has to change the price or the product, or stop selling it. It also has to consider distribution chains, since fees earned by other parties count.

For a consultant, this makes fair value a commercial analysis as much as a compliance one: I would model revenue at risk from repricing before the firm has the conversation with its board. The regime does not force the cheapest price. It requires a justified one.`,
      strongIncludes: [`Defines fair value as price against benefits`, `Applies by product and customer group`, `Names a commercial consequence`, `Says it does not mean cheapest`],
      summaryKo: 'Consumer Duty가 가격 책정에 미치는 영향을 묻는 질문입니다. 고객이 내는 가격이 혜택 대비 합리적임을 공정 가치 평가로 증명해야 하며, 수수료 구조와 교차 보조가 바뀔 수 있습니다.',
    },
    {
      id: 'q07',
      q: `A client says the Consumer Duty is being scaled back. How would you respond?`,
      qKo: '고객이 Consumer Duty가 축소되고 있다고 말합니다. 어떻게 답하시겠습니까?',
      level: 'senior-consultant',
      answer: `I would say that the FCA is simplifying how the Duty applies, not lowering the standard, and that the proposals are not yet final rules. In June 2026 the FCA opened CP26/23 on scope and proportionality: it proposes to take some wholesale-only activities out of scope and to focus the Duty on UK-resident retail customers. The consultation closed on 18 September 2026 and a policy statement is expected in Q1 2027.

So the advice is: do not stop work. Keep the outcomes monitoring and fair value processes that matter for retail customers, and use the consultation to see which parts of the programme are over-built, for example for wholesale activity. I would revisit scope when the final rules land.`,
      strongIncludes: [`Distinguishes proposal from final rules`, `Cites CP26/23 and Q1 2027`, `Says standards are not lowered`, `Advises a proportionate, not paused, approach`],
      summaryKo: 'Consumer Duty가 축소된다는 고객 발언에 답하는 질문입니다. FCA는 기준을 낮추는 것이 아니라 적용 방식을 단순화하려는 것이고 제안은 아직 확정되지 않았으므로 작업을 멈추지 말라고 답합니다.',
    },
    {
      id: 'q08',
      q: `What is SM&CR and why do consultants care about it?`,
      qKo: 'SM&CR이란 무엇이며, 컨설턴트가 왜 이를 중시합니까?',
      level: 'consultant',
      answer: `The Senior Managers and Certification Regime makes named senior individuals personally accountable for defined areas of a firm. Each has a statement of responsibilities, and the firm maintains a map showing who is accountable for what with no gaps.

Consultants care because every regulatory programme needs an accountable executive, and weak ownership is a common finding. A good programme names the owner for each outcome, such as operational resilience, and gives them the information to discharge the role.

Also be aware that the regime is being reformed: the FCA and PRA confirmed Phase 1 changes in April 2026, and in October 2026 the PRA (CP14/26) and FCA (CP26/37) both proposed removing the Certification Regime altogether, which would need primary legislation. I would describe the direction as lighter touch and not quote detail I have not checked.`,
      strongIncludes: [`Personal accountability of named individuals`, `Statements of responsibilities and responsibilities map`, `Links to programme ownership`, `Knows reform is under way`],
      summaryKo: 'SM&CR이 무엇이며 컨설턴트에게 왜 중요한지를 묻는 질문입니다. 지명된 임원에게 개인적 책임을 지우므로 모든 규제 프로그램에 책임 임원이 필요하고, 소유자가 불분명한 것이 흔한 지적 사항입니다. 2026년 10월 PRA(CP14/26)와 FCA(CP26/37)가 인증 제도 폐지를 제안한 개혁 방향(1차 입법 필요)도 알아 두십시오.',
    },
    {
      id: 'q09',
      q: `What is the UK critical third parties regime, and what has happened so far?`,
      qKo: '영국 핵심 제3자 제도는 무엇이며, 지금까지 어떤 일이 있었습니까?',
      level: 'senior-consultant',
      answer: `It gives UK regulators direct oversight of providers whose failure could threaten the stability of, or confidence in, the UK financial system. HM Treasury designates the provider, on regulators' recommendation, and designated providers must meet rules on risk management, incident reporting and testing for the services they supply to the sector.

The rules took effect on 1 January 2025 but bind a provider only once designated. HM Treasury made the first designations with effect from 13 July 2026: Amazon Web Services, Google Cloud, Microsoft and Oracle entities. A second batch of five was announced on 17 November 2026, effective 23 November 2026 (BlackRock Financial Management, Bloomberg L.P., Bottomline Technologies, Broadridge Financial Solutions and Form3 UK), making nine in total.

Firms remain responsible for their own third-party risk, including exit plans and concentration. The regime complements their duties and does not replace them.`,
      strongIncludes: [`Explains who designates and the test`, `Notes obligations bite only on designation`, `Both batches: 13 July, and 17 November (effective 23 November) 2026`, `Says firms stay responsible`],
      summaryKo: '영국 핵심 제3자(CTP) 제도의 내용과 지금까지의 진행을 묻는 질문입니다. 시스템 안정성에 중요한 제공자를 HM Treasury가 지정하고 규제 당국이 직접 감독하지만, 회사 자신의 책임은 그대로 남습니다. 2026년 7월 13일 첫 지정(4곳)에 이어 11월 17일 5곳이 발표되어 11월 23일 발효, 총 9곳입니다.',
    },
    {
      id: 'q10',
      q: `What is DORA and when did it apply?`,
      qKo: 'DORA란 무엇이며, 언제부터 적용되었습니까?',
      level: 'consultant',
      answer: `DORA is the EU Digital Operational Resilience Act, Regulation (EU) 2022/2554. It sets a single rulebook for digital operational resilience across EU financial entities and has applied since 17 January 2025.

It has five pillars: ICT risk management, ICT incident management and reporting, digital operational resilience testing including threat-led penetration testing, ICT third-party risk, and information sharing.

It also creates direct EU oversight of critical ICT third-party providers: the ESAs published the first list of 19 on 18 November 2025. The register of information on ICT contracts was the first major deliverable for firms.

I would add that it applies to entities established in the EU, so UK groups are caught through their EU subsidiaries.`,
      strongIncludes: [`17 January 2025`, `All five pillars`, `Critical provider oversight and the 2025 list`, `UK groups caught via EU entities`],
      summaryKo: 'DORA가 무엇이며 언제부터 적용되었는지를 묻는 질문입니다. 2025년 1월 17일부터 적용되는 EU 규정(Regulation (EU) 2022/2554)이며 다섯 축으로 구성됩니다.',
    },
    {
      id: 'q11',
      q: `How would you run a gap analysis for a firm against operational resilience rules?`,
      qKo: '운영 복원력 규정 대비 회사의 갭 분석을 어떻게 수행하시겠습니까?',
      level: 'senior-consultant',
      answer: `I would convert the rules into six requirements: identifying important business services, setting tolerances, mapping, scenario testing, governance, and self-assessment. For each I would assess design and operating effectiveness, collect evidence, and rate it red, amber or green with a short rationale.

Then I would rank gaps by regulatory exposure, customer harm and effort, and turn the top ones into workstreams. I would cross-check against supervisor feedback and the FCA's published observations, such as the difficulty of severe cyber and third-party scenarios.

The output is a prioritised plan, not a long report. Before starting I would confirm with compliance how the firm interprets each requirement, and agree the rating scale so the board reads results consistently.`,
      strongIncludes: [`Breaks the regime into requirements`, `Assesses design and operating effectiveness`, `Rates and prioritises by exposure and effort`, `Produces a plan, not a report`],
      summaryKo: '운영 복원력 규정에 대한 갭 분석 방법을 묻는 질문입니다. 규정을 여섯 요건으로 바꿔 설계와 운영 효과성을 증거로 평가하고, 규제 노출·고객 피해·노력으로 순위를 매깁니다.',
    },
    {
      id: 'q12',
      q: `Why do scenario tests often fail on third-party dependencies?`,
      qKo: '시나리오 테스트는 왜 제3자 의존성에서 자주 실패합니까?',
      level: 'senior-consultant',
      answer: `Because a firm's recovery often depends on a supplier's recovery, which the firm does not control. Contracts may not state recovery times, suppliers may share the same cloud region, and the firm may never have rehearsed a switch to another provider.

The FCA's one-year-on observations flagged major third-party outages as one of the hardest scenarios. Mapping also tends to stop at the first supplier, missing fourth parties.

Fixes I would propose: contract changes that set recovery objectives and audit rights, multi-region or multi-provider design for the most critical services, joint exercises with key suppliers, and exit plans that are tested rather than documented. I would also put a concentration view in front of the board.`,
      strongIncludes: [`Names lack of control over supplier recovery`, `Mentions fourth-party and concentration risk`, `Offers contract and design fixes`, `Says exit plans must be tested`],
      summaryKo: '시나리오 테스트가 제3자 의존성에서 자주 실패하는 이유를 묻는 질문입니다. 회사의 복구가 통제할 수 없는 공급업체의 복구에 달려 있고, 계약에 복구 시간이 없으며, 전환 훈련이 없었기 때문입니다.',
    },
    {
      id: 'q13',
      q: `What is a target operating model for regulatory compliance, and what would yours include?`,
      qKo: '규제 준수를 위한 목표 운영 모델이란 무엇이며, 본인이라면 무엇을 담겠습니까?',
      level: 'senior-consultant',
      answer: `It is the design of who does what, with which processes, data and tools, to meet regulatory obligations on a continuing basis. It turns a one-off project into business as usual.

Mine would cover: accountable executives under SM&CR; the three lines, so the first line owns services and controls and the second line challenges; a shared inventory of services, dependencies and third parties; common processes for testing, incidents and reporting; board information; and the tooling and data to run it.

I would size it with a simple view of roles and effort, avoid duplicate control teams across regimes, and plan the transition from the programme team to run teams. The test of a good model is that the firm could pass a regulator's question without the consultants in the room.`,
      strongIncludes: [`Defines it as business as usual, not a project`, `Covers accountability and the three lines`, `Shared data and processes across regimes`, `Plans transition from programme to run`],
      summaryKo: '규제 준수를 위한 목표 운영 모델에 무엇을 담을지 묻는 질문입니다. 일회성 프로젝트를 일상 업무로 바꾸는 설계로, 책임 임원, 3선 구조, 공유 인벤토리, 테스트, 이사회 보고를 포함합니다.',
    },
    {
      id: 'q14',
      q: `How should a firm use regtech, and when does it not help?`,
      qKo: '회사는 RegTech를 어떻게 활용해야 하며, 어떤 경우에 도움이 되지 않습니까?',
      level: 'senior-consultant',
      answer: `Regtech helps when the process is clear but the volume is high: dependency mapping, third-party registers, incident capture and classification, outcomes monitoring from customer data, and tracking regulatory change.

It does not help when the problem is ownership, definitions or governance. A tool cannot decide what an important business service is, or who is accountable for it. Buying software first often produces a polished register of wrong data.

My approach: fix definitions and data owners, pilot the tool on one service or entity, measure the time saved and data quality, and then scale. I would also assess vendor concentration, because a regtech supplier is itself a third party the firm must manage.`,
      strongIncludes: [`Names high-volume, rules-based uses`, `Says tools do not fix ownership`, `Pilot then scale`, `Notes the vendor is itself a third party`],
      summaryKo: 'RegTech의 활용 방법과 도움이 되지 않는 경우를 묻는 질문입니다. 프로세스는 명확하나 물량이 많을 때는 도움이 되지만 책임 소재, 정의, 거버넌스 문제는 도구로 해결되지 않습니다.',
    },
    {
      id: 'q15',
      q: `How does a firm with UK and EU entities avoid duplicating work across DORA and UK rules?`,
      qKo: '영국과 EU에 법인이 있는 회사는 DORA와 영국 규정 사이의 중복 작업을 어떻게 피합니까?',
      level: 'senior-consultant',
      answer: `By building shared capabilities once, to the stricter standard, and producing regulator-specific views from them. The main candidates are a single third-party register, one incident taxonomy mapped to both sets of thresholds, one testing calendar, and one governance forum with entity-level sub-committees.

I would first map the regimes to capabilities to see where definitions genuinely differ. For example, the UK and EU lists of critical providers are not the same, and incident reporting timelines differ. Those differences become small local layers.

Entity-level accountability must stay clear: each EU entity's management body answers to its own regulator, so evidence has to be separable. I would avoid a single gold-plated build that costs more than two proportionate ones.`,
      strongIncludes: [`Shared register, taxonomy and calendar`, `Maps regimes to capabilities first`, `Keeps entity-level accountability`, `Warns against over-engineering`],
      summaryKo: '영국과 EU에 법인이 있는 회사가 DORA와 영국 규정 사이의 중복 작업을 피하는 방법을 묻는 질문입니다. 더 엄격한 기준에 맞춰 공통 역량을 한 번 구축하고 규제 당국별 보고 양식은 그로부터 만들어 냅니다.',
    },
    {
      id: 'q16',
      q: `Your client's board wants to loosen an impact tolerance to avoid a costly remediation. What do you advise?`,
      qKo: '고객의 이사회가 비용이 큰 개선을 피하려고 영향 허용 한도를 완화하려 합니다. 어떻게 조언하시겠습니까?',
      level: 'manager',
      answer: `I would advise against changing a tolerance because remediation is expensive, and in favour of testing whether the tolerance reflects real customer harm. A tolerance can be revised, but only on evidence, such as new data on harm, and with board approval. Regulators will challenge a change that follows the failed test too neatly.

I would show the board options: interim mitigations to get within tolerance sooner, a phased remediation with a funded plan, and a documented evidence-based review of the tolerance. I would quantify each, including the regulatory and customer-harm risk of staying outside tolerance.

The board owns the decision and remains accountable. My role is to make the trade-off clear and the evidence honest. If the board still wants to change it, I would recommend legal and compliance review first.`,
      strongIncludes: [`Refuses to treat loosening as the default`, `Says changes need evidence of harm`, `Offers options with trade-offs`, `Respects board accountability`, `Involves legal and compliance`],
      summaryKo: '이사회가 비용이 큰 개선을 피하려고 영향 허용 한도를 완화하려는 상황입니다. 비용이 아니라 실제 고객 피해를 근거로 검토해야 하며, 규제 당국은 편의적 변경에 문제를 제기한다고 조언합니다.',
    },
    {
      id: 'q17',
      q: `A regulator has designated a cloud provider as critical. A client asks whether it can reduce its own third-party controls on that provider. Respond.`,
      qKo: '규제 당국이 한 클라우드 제공자를 핵심 제공자로 지정했습니다. 고객이 해당 제공자에 대한 자체 제3자 통제를 줄여도 되는지 묻습니다. 어떻게 답하시겠습니까?',
      level: 'manager',
      answer: `No. Designation gives regulators direct oversight of the provider's systemic services, but the firm remains responsible for managing its own risk. The critical third parties rules complement firms' existing obligations and do not replace them.

The client still needs due diligence, contract terms, concentration analysis, exit plans and scenario testing for the services it consumes, and its incident and third-party reporting under the new rules from March 2027. If anything, oversight gives it more information, such as regulatory findings, to use in its own assessment.

I would suggest the client reuses the provider's published assurance where appropriate, to reduce effort, while testing its own configuration, which is where many failures originate. Cost savings come from proportionality and reuse, not from dropping controls.`,
      strongIncludes: [`States firms stay responsible`, `Lists controls that remain`, `Notes reuse of provider assurance`, `Says own configuration still matters`],
      summaryKo: '핵심 제3자로 지정된 클라우드 제공자에 대해 고객이 자체 통제를 줄여도 되는지 묻는 질문입니다. 안 됩니다. 지정은 제공자에 대한 감독일 뿐 회사의 책임은 그대로이며 실사, 계약, 퇴출 계획이 계속 필요합니다.',
    },
    {
      id: 'q18',
      q: `A UK group has three conflicting deadlines across UK and EU regimes in the same year and a fixed budget. How do you prioritise?`,
      qKo: '한 영국 그룹이 같은 해에 영국과 EU 규제의 상충하는 기한 세 개와 고정된 예산을 안고 있습니다. 어떻게 우선순위를 정하시겠습니까?',
      level: 'manager',
      answer: `I would start by separating legal deadlines from internal ones, and confirm which are truly fixed. Then I would map the three regimes onto shared capabilities, so spending once serves several.

Next I would rank workstreams on three criteria: regulatory exposure if missed, customer or market harm, and dependency, meaning what else needs it. Items that unblock others, such as the shared third-party inventory, go first.

For the rest I would propose a phased plan with minimum compliant deliverables for the first deadline and enhancements later, and I would be explicit about the residual risk the executive accepts. I would also open early dialogue with supervisors where a date is at risk, since they respond better to a credible plan than to a surprise. The accountable executive signs the trade-offs.`,
      strongIncludes: [`Separates fixed from internal deadlines`, `Uses shared capabilities to save effort`, `Ranks on exposure, harm and dependency`, `Describes accepted residual risk`, `Suggests early supervisor dialogue`],
      summaryKo: '같은 해에 영국과 EU 규제의 기한 세 개가 겹치고 예산이 고정된 상황의 우선순위 문제입니다. 법적 기한과 내부 기한을 구분하고, 공통 역량으로 묶은 뒤 노출, 피해, 의존성 기준으로 순위를 매깁니다.',
    },
    {
      id: 'q19',
      q: `How would you estimate the cost of an operational resilience remediation programme when you only have the number of breaching services?`,
      qKo: '허용 한도를 넘은 서비스 수만 알고 있을 때, 운영 복원력 개선 프로그램의 비용을 어떻게 추정하시겠습니까?',
      level: 'senior-consultant',
      answer: `I would size bottom up from dependencies. Count the dependencies mapped to the breaching services, estimate the share needing change, multiply by an average cost and effort per change, then add programme overhead. Say, 56 dependencies, 35% needing change, £1.2m each and 15% overhead gives about £27m.

I would state the assumptions, give a range, and say which one I would confirm first, usually the share needing change. Then I would cross-check against a top-down view, such as the firm's annual change budget, and a benchmark from similar programmes the team has delivered.

If dependencies are not yet mapped, I would price a discovery phase and commit to a range afterwards.`,
      strongIncludes: [`Bottom-up from dependencies`, `States assumptions and a range`, `Cross-checks top-down`, `Prices discovery if data is missing`],
      summaryKo: '허용 한도를 넘은 서비스 수만 아는 상태에서 개선 프로그램 비용을 추정하는 문제입니다. 의존성 수에서 출발한 바텀업으로 56개×35%×120만 파운드에 간접비 15%를 더해 약 2,700만 파운드로 추정합니다.',
    },
    {
      id: 'q20',
      q: `How do the Canadian and Australian operational resilience regimes compare with the UK's?`,
      qKo: '캐나다와 호주의 운영 복원력 제도는 영국과 어떻게 비교됩니까?',
      level: 'manager',
      answer: `They share the same logic: identify critical operations, set tolerances for disruption, map dependencies, and test. The differences are in structure and dates.

In Canada, OSFI Guideline E-21 was published on 22 August 2024 with phased adherence. Full adherence to the whole guideline was expected by 1 September 2026, a date that has now passed, with scenario testing of critical operations completed by 1 September 2027. In Australia, APRA CPS 230 commenced on 1 July 2025 and covers operational risk, business continuity and service providers in one standard. APRA has since amended it, with the changes commencing on 1 July 2026, also now in force.

For a multinational client I would map the regimes to shared capabilities and track local dates. I would also flag that I would check each regulator's current page before advising.`,
      strongIncludes: [`Common logic across regimes`, `OSFI E-21 dates`, `APRA CPS 230 start date and later amendment`, `Shared capability approach for multinationals`],
      summaryKo: '캐나다와 호주의 운영 복원력 제도를 영국과 비교하는 질문입니다. 논리는 같지만 구조와 날짜가 다르며, 캐나다는 OSFI E-21(2026년 9월 1일 전면 이행 기한은 이미 지남), 호주는 APRA CPS 230(2026년 7월 1일 개정 시행)이 해당합니다.',
    },
  ],
  mistakes: [
    { en: `Reciting rules and dates without saying what a firm would do about them. Interviewers want a programme, a cost and a sequence.`, ko: '규정과 날짜를 나열하기만 하고, 회사가 무엇을 해야 하는지는 말하지 않는 것. 면접관은 프로그램, 비용, 순서를 듣고 싶어 합니다.' },
    { en: `Giving legal advice or false certainty. Say you would confirm the interpretation with the client's compliance team and counsel.`, ko: '법률 자문을 하거나 근거 없이 단정하는 것. 해석은 고객의 컴플라이언스 팀과 법률 자문을 통해 확인하겠다고 말하십시오.' },
    { en: `Treating important business services as a list of systems or departments, rather than services seen from the customer's side.`, ko: '중요 사업 서비스를 고객 관점의 서비스가 아니라 시스템이나 부서의 목록으로 다루는 것.' },
    { en: `Quoting a date from memory without saying it should be checked. Several regimes changed in 2025 and 2026, so state the date and add that you would verify it.`, ko: '날짜를 기억에 의존해 말하면서 확인이 필요하다고 덧붙이지 않는 것. 여러 제도가 2025~2026년에 바뀌었으므로 날짜를 말하되 확인하겠다고 덧붙이십시오.' },
    { en: `Assuming designation of a critical third party reduces the firm's own responsibility, in either the UK or the EU.`, ko: '영국이든 EU든 핵심 제3자 지정이 회사 자신의 책임을 줄여 준다고 가정하는 것.' },
    { en: `Proposing to loosen an impact tolerance, or narrow scope, as the first answer to cost. Regulators challenge convenient changes.`, ko: '비용 문제의 첫 답으로 영향 허용 한도를 완화하거나 범위를 줄이자고 제안하는 것. 규제 당국은 편의적 변경에 문제를 제기합니다.' },
    { en: `Sizing a programme on the whole group when only some entities, services or contracts are in scope.`, ko: '일부 법인, 서비스, 계약만 대상인데 그룹 전체를 기준으로 프로그램 규모를 산정하는 것.' },
    { en: `Treating proposals, such as the Consumer Duty scope consultation, as final rules.`, ko: 'Consumer Duty 범위 협의안 같은 제안을 확정된 규정처럼 다루는 것.' },
  ],
  koreanTips: [
    {
      title: { en: `Lead with the conclusion, then the regime`, ko: '결론을 먼저 말하고 그다음에 규정을 설명하십시오' },
      body: {
        en: `Many candidates start by explaining the regulation in detail before reaching the point. Interviewers want the recommendation first, and the rule only as support. Practise a one-sentence answer, then add one or two reasons.`,
        ko: '많은 지원자가 요점에 도달하기 전에 규정을 길게 설명하는 것으로 시작합니다. 한국어 설명에서는 배경부터 쌓는 것이 자연스럽지만, 영어 면접에서는 권고안을 먼저 말하고 규정은 근거로만 덧붙이는 편이 좋습니다. 한 문장으로 답한 뒤 이유를 하나나 둘 더하는 연습을 하십시오.',
      },
      example: {
        weak: `The operational resilience rules were published in 2021, and they require important business services, and then impact tolerances, and I think the bank might have a problem.`,
        strong: `The bank should fund an 18-month remediation of about £27m. The reason is that four services cannot stay within tolerance, so they breach the rules that applied from 31 March 2025.`,
      },
    },
    {
      title: { en: `Say what you would verify, without sounding unsure`, ko: '확인할 것을 말하되 자신 없어 보이지 않게 하십시오' },
      body: {
        en: `Showing humility about legal interpretation is a strength here, but vague hedging is not. State what you know, then name the one thing you would confirm and with whom.`,
        ko: '법률 해석에 대해 겸손한 태도를 보이는 것은 강점이지만, 모호하게 얼버무리는 것은 그렇지 않습니다. 아는 것을 먼저 말하고, 확인할 것 하나와 확인할 상대를 구체적으로 밝히십시오.',
      },
      example: {
        weak: `I am not sure about the rules, so maybe it is something like that.`,
        strong: `The Duty applied to closed products from 31 July 2024. I would confirm the current scope with your compliance team, because the FCA has a consultation open on it.`,
      },
    },
    {
      title: { en: `Say numbers in a form the interviewer can follow`, ko: '면접관이 따라올 수 있도록 숫자를 말하십시오' },
      body: {
        en: `Say the total first, then the steps. Name your assumptions and round only at the end. Check unit conversions such as months and years aloud.`,
        ko: '합계를 먼저 말하고 계산 단계를 이어 가십시오. 가정을 밝히고, 반올림은 마지막에만 하십시오. 개월과 연 같은 단위 환산은 소리 내어 확인하십시오. 한국어에서는 만, 억 단위로 생각하다가 영어의 million, billion으로 옮길 때 실수하기 쉬우므로 특히 주의하십시오.',
      },
    },
    {
      title: { en: `Push back respectfully when asked to bend a rule`, ko: '규정을 완화해 달라는 요구에는 정중하게 반대하십시오' },
      body: {
        en: `A client may ask you to loosen a tolerance or skip a control. Acknowledge the pressure, give your concern in one sentence, and offer an alternative. Avoid blunt refusals.`,
        ko: '고객이 허용 한도를 완화하거나 통제를 건너뛰자고 요청할 수 있습니다. 상대의 부담을 인정한 뒤 우려를 한 문장으로 말하고 대안을 제시하십시오. 한국어의 완곡한 거절은 영어에서는 동의로 들릴 수 있으므로, 우려는 분명하게 말하되 단정적 거절은 피하십시오.',
      },
      example: {
        weak: `No, we cannot do that, the regulator will not allow it.`,
        strong: `I understand the cost pressure. My concern is that regulators will challenge a change that follows a failed test, so could we look at interim mitigations and a phased plan first?`,
      },
    },
    {
      title: { en: `Use plain English for acronyms`, ko: '약어는 쉬운 영어로 풀어 쓰십시오' },
      body: {
        en: `Spell out an acronym the first time, such as important business service (IBS) or critical third party (CTP), and use it consistently after that. Do not mix UK and EU terms in one sentence.`,
        ko: '중요 사업 서비스(IBS)나 핵심 제3자(CTP) 같은 약어는 처음에 풀어서 말하고 이후에는 일관되게 쓰십시오. 한 문장에 영국과 EU의 용어를 섞지 마십시오.',
      },
    },
  ],
  glossary: [
    { en: `Prudential Regulation Authority (PRA)`, ko: `영국 건전성감독청(PRA)`, definition: { en: `The part of the Bank of England that supervises the safety and soundness of banks, insurers and major investment firms.`, ko: '은행, 보험사, 대형 투자회사의 건전성을 감독하는 영란은행(Bank of England)의 기관입니다.' } },
    { en: `Financial Conduct Authority (FCA)`, ko: `영국 금융행위감독청(FCA)`, definition: { en: `The UK regulator of conduct for all regulated financial firms, and prudential regulator for those not covered by the PRA.`, ko: '모든 규제 대상 금융회사의 영업 행위를 감독하는 영국 규제 기관이며, PRA의 관할이 아닌 회사의 건전성 규제 기관이기도 합니다.' } },
    { en: `Dual-regulated firm`, ko: `이중 규제 대상 금융회사`, definition: { en: `A firm supervised by both the PRA and the FCA, typically a bank, building society or insurer.`, ko: 'PRA와 FCA 두 기관 모두의 감독을 받는 회사로, 대개 은행, 주택금융조합, 보험사입니다.' } },
    { en: `Operational resilience`, ko: `운영 복원력`, definition: { en: `The ability of a firm to prevent, adapt to, respond to, recover from and learn from operational disruption.`, ko: '운영상의 중단을 예방하고, 이에 적응하고, 대응하고, 복구하고, 교훈을 얻는 회사의 능력입니다.' } },
    { en: `Important business service (IBS)`, ko: `중요 비즈니스 서비스(IBS)`, definition: { en: `A service provided to external customers or the market whose disruption could cause intolerable harm or threaten market integrity.`, ko: '외부 고객이나 시장에 제공하는 서비스로, 이것이 중단되면 용납할 수 없는 피해가 생기거나 시장 건전성이 위협받을 수 있습니다.' } },
    { en: `Impact tolerance`, ko: `영향 허용 한도`, definition: { en: `The maximum tolerable level of disruption to an important business service, measured at least by time.`, ko: '중요 사업 서비스가 감내할 수 있는 최대 중단 수준으로, 최소한 시간 기준으로 측정합니다.' } },
    { en: `Mapping`, ko: `의존성 매핑`, definition: { en: `Identifying the people, processes, technology, facilities, information and suppliers that deliver an important business service.`, ko: '중요 사업 서비스를 제공하는 인력, 프로세스, 기술, 시설, 정보, 공급업체를 파악하는 작업입니다.' } },
    { en: `Severe but plausible scenario`, ko: `심각하나 발생 가능한 시나리오`, definition: { en: `A disruption scenario that is extreme but realistic enough that a firm should be able to withstand it, used in resilience testing.`, ko: '극단적이지만 충분히 현실적이어서 회사가 견뎌 낼 수 있어야 하는 중단 시나리오로, 복원력 테스트에 사용됩니다.' } },
    { en: `Self-assessment`, ko: `자체 평가`, definition: { en: `A document approved by the board that records a firm's important business services, tolerances, mapping, testing and vulnerabilities.`, ko: '이사회가 승인하는 문서로, 회사의 중요 사업 서비스, 허용 한도, 매핑, 테스트, 취약점을 기록합니다.' } },
    { en: `Consumer Duty`, ko: `소비자 의무(Consumer Duty)`, definition: { en: `The FCA's standard requiring firms to deliver good outcomes for retail customers, in force since 31 July 2023 for open products.`, ko: '리테일 고객에게 좋은 성과를 제공하도록 요구하는 FCA의 기준으로, 판매 중인 상품에는 2023년 7월 31일부터 적용되었습니다.' } },
    { en: `Fair value`, ko: `공정 가치`, definition: { en: `The requirement that the price a customer pays is reasonable relative to the benefits they receive from a product or service.`, ko: '고객이 내는 가격이 상품이나 서비스에서 얻는 혜택에 비추어 합리적이어야 한다는 요건입니다.' } },
    { en: `Customers in vulnerable circumstances`, ko: `취약 고객`, definition: { en: `Customers who, because of their personal situation, are especially susceptible to harm, and who the Duty requires firms to treat with particular care.`, ko: '개인 사정 때문에 피해를 입기 쉬워 Consumer Duty에 따라 회사가 특별히 신경 써서 대해야 하는 고객입니다.' } },
    { en: `Senior Managers and Certification Regime (SM&CR)`, ko: `고위 경영진 및 인증 제도(SM&CR)`, definition: { en: `The UK regime that makes named senior individuals personally accountable and requires firms to certify other key staff as fit and proper.`, ko: '지명된 상급 관리자에게 개인적 책임을 지우고, 다른 핵심 인력에 대해 적격성을 인증하도록 요구하는 영국 제도입니다.' } },
    { en: `Statement of responsibilities`, ko: `책임 범위 기술서`, definition: { en: `A document setting out what a senior manager is accountable for, held with the regulator.`, ko: '상급 관리자가 책임지는 범위를 규정한 문서로, 규제 당국에 보관됩니다.' } },
    { en: `Critical third party (CTP)`, ko: `핵심 제3자 제공업체(CTP)`, definition: { en: `A provider designated by HM Treasury because its failure could threaten UK financial stability, and subject to direct regulatory oversight. Four were designated with effect from 13 July 2026 and five more announced on 17 November 2026, effective 23 November 2026, nine in total.`, ko: '실패하면 영국 금융 안정성을 위협할 수 있어 HM Treasury가 지정한 제공자로, 규제 당국의 직접 감독을 받습니다. 2026년 7월 13일 발효 4곳, 2026년 11월 17일 발표·11월 23일 발효 5곳으로 총 9곳입니다.' } },
    { en: `Outsourcing and third-party risk management`, ko: `아웃소싱 및 제3자 리스크 관리`, definition: { en: `A firm's processes for assessing, contracting, monitoring and exiting arrangements with suppliers, which remain its own responsibility.`, ko: '공급업체와의 계약을 평가, 체결, 모니터링하고 종료하는 회사의 프로세스로, 이에 대한 책임은 회사에 남습니다.' } },
    { en: `Concentration risk`, ko: `집중 리스크`, definition: { en: `The risk that many firms, or many critical services of one firm, depend on the same provider or location.`, ko: '많은 회사 또는 한 회사의 여러 핵심 서비스가 같은 제공자나 같은 지역에 의존하는 리스크입니다.' } },
    { en: `Digital Operational Resilience Act (DORA)`, ko: `디지털 운영 복원력법(DORA)`, definition: { en: `The EU regulation, applying since 17 January 2025, setting digital operational resilience rules for financial entities and their ICT providers.`, ko: '2025년 1월 17일부터 적용되는 EU 규정으로, 금융기관과 그 ICT 제공자에 대한 디지털 운영 복원력 규칙을 정합니다.' } },
    { en: `Register of information`, ko: `정보 등록부`, definition: { en: `A structured record of all ICT contractual arrangements that DORA requires financial entities to maintain and report.`, ko: 'DORA가 금융기관에 유지하고 보고하도록 요구하는 모든 ICT 계약 관계의 구조화된 기록입니다.' } },
    { en: `Threat-led penetration testing (TLPT)`, ko: `위협 주도 침투 테스트(TLPT)`, definition: { en: `An advanced cyber test that simulates real attacker methods against live systems, required by DORA for significant entities.`, ko: '실제 공격자의 방법을 운영 중인 시스템에 모의 적용하는 고급 사이버 테스트로, DORA에 따라 중요 기관에 요구됩니다.' } },
    { en: `Critical ICT third-party provider (CTPP)`, ko: `핵심 ICT 제3자 서비스 제공자(CTPP)`, definition: { en: `A provider designated under DORA by the European Supervisory Authorities and subject to direct EU oversight.`, ko: '유럽 감독 당국(ESAs)이 DORA에 따라 지정하여 EU의 직접 감독을 받는 제공자입니다.' } },
    { en: `Gap analysis`, ko: `갭 분석`, definition: { en: `A comparison of what a rule requires with what a firm does today, used to plan remediation.`, ko: '규정이 요구하는 것과 회사가 현재 하는 일을 비교하는 작업으로, 개선 계획을 세우는 데 쓰입니다.' } },
    { en: `Three lines model`, ko: `3 라인 모델`, definition: { en: `A way of dividing responsibility between the business, risk and compliance functions, and internal audit.`, ko: '사업부(1선), 리스크·컴플라이언스(2선), 내부 감사(3선) 사이에 책임을 나누는 방식입니다.' } },
    { en: `Regtech`, ko: `레그테크`, definition: { en: `Technology used to help firms meet regulatory requirements, such as automated reporting and monitoring.`, ko: '자동 보고와 모니터링처럼 회사의 규제 준수를 돕는 기술입니다.' } },
  ],
  marketNotes: [
    {
      market: 'ca',
      note: {
        en: `Canada: OSFI Guideline E-21 on operational risk management and resilience was published on 22 August 2024 and applies to federally regulated financial institutions. Adherence is phased: full adherence to the guideline was expected by 1 September 2026, a date that has passed, and OSFI expects scenario testing of critical operations to be completed by 1 September 2027. OSFI has said some mid-sized institutions were behind in defining critical operations. Check the guideline for the exact milestones.`,
        ko: '캐나다: 운영 리스크 관리와 복원력에 관한 OSFI Guideline E-21이 2024년 8월 22일에 발표되었으며 연방 규제 대상 금융기관에 적용됩니다. 이행은 단계적이어서, 가이드라인 전체의 완전한 이행은 2026년 9월 1일까지(이미 지난 날짜) 기대되었고, 핵심 업무의 시나리오 테스트 완료는 2027년 9월 1일까지 기대됩니다. OSFI는 일부 중간 규모 기관이 핵심 업무 정의에서 뒤처져 있다고 밝혔습니다. 정확한 이정표는 가이드라인에서 확인하십시오.',
      },
    },
    {
      market: 'au',
      note: {
        en: `Australia: APRA Prudential Standard CPS 230 Operational Risk Management commenced on 1 July 2025, covering operational risk, business continuity and material service providers in one standard. Existing contracts were to be brought into line by the earlier of the next renewal or 1 July 2026, which has now passed. APRA has since amended the standard, with updated CPS 230 and CPG 230 commencing on 1 July 2026, including limited contract exemptions for some provider categories. Confirm the current text on APRA's site.`,
        ko: '호주: APRA Prudential Standard CPS 230(운영 리스크 관리)이 2025년 7월 1일에 시행되었으며, 운영 리스크, 업무 연속성, 중요 서비스 제공자를 하나의 기준으로 다룹니다. 기존 계약은 다음 갱신일과 2026년 7월 1일(이미 지난 날짜) 중 빠른 날까지 맞추도록 되어 있었습니다. 이후 APRA가 기준을 개정하여 개정 CPS 230과 CPG 230이 2026년 7월 1일부터 시행되었으며, 일부 제공자 범주에 대한 제한적 계약 예외가 포함됩니다. 현재 조문은 APRA 사이트에서 확인하십시오.',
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
      supports: `First CTP designations (AWS, Google Cloud, Microsoft, Oracle entities) with oversight starting 13 July 2026.`,
    },
    {
      title: `Five further critical third parties designated`,
      publisher: `HM Treasury (gov.uk)`,
      url: `https://www.gov.uk/government/news/five-further-critical-third-parties-designated`,
      checked: '2026-12',
      supports: `Second CTP batch announced 17 November 2026, effective 23 November 2026 (SI 2026/1203, made 16 November): BlackRock Financial Management, Bloomberg L.P., Bottomline Technologies, Broadridge Financial Solutions, Form3 UK; nine designated in total.`,
    },
    {
      title: `CP14/26 Review of the SM&CR: Phase 2`,
      publisher: `Bank of England (PRA)`,
      url: `https://www.bankofengland.co.uk/prudential-regulation/publication/2026/october/review-of-the-smcr-phase-two-consultation-paper`,
      checked: '2026-12',
      supports: `PRA proposal of 22 October 2026 to remove the Certification Regime, dependent on primary legislation.`,
    },
    {
      title: `CP26/37 Senior Managers and Certification Regime review: Phase 2`,
      publisher: `FCA`,
      url: `https://www.fca.org.uk/publications/consultation-papers/cp26-37-senior-managers-certification-regime-review-phase-2`,
      checked: '2026-12',
      supports: `FCA proposal of 22 October 2026 to remove the Certification Regime; consultation closes 22 January 2027.`,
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
