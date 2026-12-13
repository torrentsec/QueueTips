import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'agile',
  kind: 'specialism',
  title: { en: `Agile and agile at scale`, ko: `애자일과 대규모 애자일` },
  summary: {
    en: `Team agility, portfolio funding, scaling frameworks, flow metrics and agile in regulated banks, with a stalled-transformation case and a Little's Law exhibit.`,
    ko: `팀 단위 애자일, 포트폴리오 펀딩, 스케일링 프레임워크, 흐름 지표, 규제 은행에서의 애자일을 다루며, 정체된 전환 케이스와 리틀의 법칙 도표를 포함합니다.`,
  },
  seo: {
    title: { en: `Agile consulting interview prep: SAFe, flow, banks`, ko: `애자일 컨설팅 면접 준비: SAFe, 흐름, 은행` },
    description: {
      en: `Prepare for agile transformation interviews: Scrum, Kanban, SAFe, flow metrics, Little's Law and agile in UK banks, with two worked cases.`,
      ko: `애자일 전환 면접을 준비합니다. 스크럼, 칸반, SAFe, 흐름 지표, 리틀의 법칙, 영국 은행의 애자일을 두 개의 케이스로 연습합니다.`,
    },
  },
  updated: '2026-12',
  overview: {
    en: `Agile questions in consulting interviews are rarely about vocabulary. They test whether you can tell real agility from its costume, and whether you can improve how a large, regulated organisation delivers change without hand-waving. Most clients have already bought the ceremonies. Their problem is that delivery is not faster, cheaper or safer.

This module covers four layers. First, team agility: Scrum, Kanban and when each fits. Second, portfolio agility: how money, priorities and dependencies work across many teams. Third, the scaling frameworks (SAFe, LeSS, Disciplined Agile and the so-called Spotify model), with an honest critique of each. Fourth, measurement: flow metrics, Little's Law and outcome measures. A dedicated section covers agile in UK financial services, where controls, change management and model risk shape what is possible.

The two worked cases are original and illustrative. One is a candidate-led diagnosis of a UK bank's stalled transformation. The other is an interviewer-led exhibit on flow metrics, with every calculation shown.`,
    ko: `컨설팅 면접의 애자일 질문은 용어 암기를 묻는 경우가 드뭅니다. 면접관은 진짜 애자일과 겉모습만 애자일인 조직을 구분하는지, 그리고 규제가 많은 대기업의 변화 실행 방식을 허황된 말 없이 개선할 수 있는지를 봅니다. 대부분의 고객사는 이미 의식(ceremony)을 도입했습니다. 문제는 delivery가 더 빠르지도, 더 저렴하지도, 더 안전하지도 않다는 점입니다.

이 모듈은 네 개 층을 다룹니다. 첫째 팀 애자일(스크럼, 칸반과 각각의 적합성), 둘째 포트폴리오 애자일(여러 팀에 걸친 자금, 우선순위, 의존성), 셋째 스케일링 프레임워크(SAFe, LeSS, Disciplined Agile, 이른바 스포티파이 모델)와 각각에 대한 솔직한 비판, 넷째 측정(흐름 지표, 리틀의 법칙, 성과 지표)입니다. 통제, 변경관리, 모델 리스크가 가능한 범위를 정하는 영국 금융권의 애자일은 별도 섹션으로 다룹니다.

두 개의 케이스는 모두 새로 작성한 예시입니다. 하나는 영국 은행의 정체된 전환을 지원자가 주도해 진단하는 케이스이고, 다른 하나는 흐름 지표 도표를 면접관이 이끄는 케이스이며, 모든 계산 과정을 보여 줍니다.`,
  },
  interviewersTest: [
    { en: `Whether you separate agile values and outcomes from rituals, and can spot an organisation that has the second without the first.`, ko: `애자일의 가치와 성과를 의식(ritual)과 구분하고, 의식만 있고 가치는 없는 조직을 알아보는지 봅니다.` },
    { en: `Whether you can reason about flow with numbers: cycle time, throughput, work in progress and Little's Law, without a calculator panic.`, ko: `숫자로 흐름을 논리적으로 설명할 수 있는지, 즉 사이클 타임, 처리량, WIP, 리틀의 법칙을 계산기 앞에서 당황하지 않고 다루는지 봅니다.` },
    { en: `Whether you give a balanced view of scaling frameworks, including when not to use them, instead of selling one.`, ko: `하나의 프레임워크를 팔기보다, 쓰지 말아야 할 경우까지 포함해 스케일링 프레임워크를 균형 있게 평가하는지 봅니다.` },
    { en: `Whether you understand how funding, governance and controls constrain team-level agility in a bank, and how to change them safely.`, ko: `은행에서 자금, 거버넌스, 통제가 팀 단위 애자일을 어떻게 제약하는지, 그리고 이를 안전하게 바꾸는 방법을 이해하는지 봅니다.` },
    { en: `Whether you measure outcomes (speed, quality, value, risk) rather than activity (velocity, story points, ceremonies held).`, ko: `활동(벨로시티, 스토리 포인트, 개최한 의식 수)이 아니라 성과(속도, 품질, 가치, 리스크)를 측정하는지 봅니다.` },
    { en: `Whether you can diagnose a stalled transformation from patchy data and propose a sequenced, realistic fix.`, ko: `불완전한 데이터로 정체된 전환의 원인을 진단하고, 순서가 잡힌 현실적인 해법을 제시할 수 있는지 봅니다.` },
    { en: `Whether you can disagree politely with a senior sponsor who believes a framework will solve everything.`, ko: `프레임워크가 모든 것을 해결한다고 믿는 고위 스폰서에게 정중하게 반대 의견을 낼 수 있는지 봅니다.` },
  ],
  knowledge: [
    {
      id: 'values-vs-rituals',
      heading: { en: `Agile values versus agile rituals`, ko: `애자일의 가치와 의식의 차이` },
      body: `Agile is a set of beliefs about how to deal with uncertainty, and the rituals are only one way of acting on them. The Agile Manifesto (written in 2001 by a group of software practitioners) prefers working software over comprehensive documentation, responding to change over following a plan, customer collaboration over contract negotiation, and individuals and interactions over processes and tools. It says the items on the right still have value. It says the items on the left have more.

In practice, a stand-up, a sprint and a retrospective are tools. They are useful when they shorten the loop between making something and learning whether it was right. They are useless, or harmful, when they become the goal. An organisation that holds daily stand-ups but still waits twelve weeks for a release slot has the rituals and none of the agility.

A practical test is to ask four questions. How long from an idea to a customer using it? How often does the team change course because of what it learned? Who decides what to build next, and how far are they from the customer? What happens when a team discovers that the plan was wrong? Rituals can be installed in a month. Honest answers to these questions take years to change, because they touch funding, hiring, risk appetite and management habits.

Interviewers like candidates who say this plainly. A strong answer is that agility is the ability to change direction cheaply, that rituals support it only when they shorten feedback, and that you would judge a client by its delivery outcomes, not by its calendar.

Be careful not to sound dismissive. Many Korean candidates have worked in organisations with strong planning cultures, and a UK interviewer will not assume agile is better in every setting. Say where it helps (uncertain requirements, fast feedback available) and where it adds little (stable, well-understood work with high cost of error).`,
      summaryKo: `애자일은 불확실성을 다루는 신념이며 의식은 그 실천 방법의 하나일 뿐입니다. 의식이 피드백 고리를 짧게 할 때만 의미가 있고, 목적이 되는 순간 해롭습니다. 아이디어에서 고객 사용까지 걸리는 시간, 학습에 따른 방향 전환 빈도, 의사결정자와 고객의 거리를 물어 진위를 가려야 하며, 계획 문화가 강한 환경에서 애자일이 항상 낫다는 식으로 말하지 않아야 합니다.`,
    },
    {
      id: 'team-agility',
      heading: { en: `Team-level agility: Scrum, Kanban and when each fits`, ko: `팀 단위 애자일: 스크럼, 칸반과 각각이 맞는 경우` },
      body: `Scrum is a framework for a small team (the Scrum Guide describes one Product Owner, one Scrum Master and Developers) that works in fixed-length Sprints of up to one month. The Product Owner is accountable for ordering the work. The Developers turn it into a usable Increment that meets a Definition of Done. The Scrum Master helps the team and the wider organisation work well with the framework. There are five events: the Sprint itself, Sprint Planning, the Daily Scrum, the Sprint Review and the Sprint Retrospective. Ken Schwaber and Jeff Sutherland maintain the Scrum Guide, and the 2020 edition is the current reference.

Kanban, in the software tradition associated with David Anderson, starts from the existing process. It makes work visible on a board, limits work in progress (WIP), manages flow and improves step by step. There are no mandatory roles, no fixed iterations and no commitment to a sprint scope. Work is pulled when capacity is free.

Choosing between them is a judgement about the work, not a preference. Scrum fits when a team is building a product with a backlog that can be shaped, the priorities are stable for a few weeks, and the team benefits from a regular rhythm of planning and review. Kanban fits when work arrives unpredictably and in mixed sizes: a platform team handling incidents and small requests, a regulatory change queue, a service desk. Many mature teams blend them, and that is fine ("Scrumban" is the common label).

Two limits to remember. Scrum with a team of 15, or with a Product Owner who is a project manager relaying decisions, produces ceremony without ownership. Kanban without enforced WIP limits is only a to-do list on a wall.

A good interview answer names the nature of the demand (predictable or arriving randomly), the size of the work items, the stability of priorities and the maturity of the team, and then picks. It does not recite roles.`,
      summaryKo: `스크럼은 고정 주기 스프린트로 일하는 소규모 제품 팀에, 칸반은 수요가 불규칙하고 크기가 제각각인 운영·변경 큐에 맞습니다. 선택 기준은 수요 패턴, 작업 크기, 우선순위 안정성, 팀 성숙도이며 역할을 나열하는 것이 아닙니다. WIP 제한이 없는 칸반은 단순한 할 일 목록입니다.`,
    },
    {
      id: 'portfolio-agility',
      heading: { en: `Portfolio agility: funding, planning and governance`, ko: `포트폴리오 애자일: 펀딩, 계획, 거버넌스` },
      body: `Team agility stalls when the money and the governance around it stay traditional. A bank that funds annual projects, gives each a business case with a fixed scope, and disbands the team at go-live has made a rule that rewards upfront certainty and punishes learning.

Portfolio agility changes three things. The first is funding. Instead of funding projects, the organisation funds persistent teams or value streams (groups of teams that deliver one customer journey or product end to end) and adjusts the size of each against evidence. A team costing £4.5m a year does not need a new approval to change what it builds. It needs a governance conversation about whether it is still the best use of £4.5m.

The second is planning cadence. Many organisations use a quarterly rhythm: leaders review outcomes, rebalance funding between value streams and agree objectives for the next quarter. Objectives and key results (OKRs) are one way to express this. An objective states a direction. Key results are measurable outcomes. They work when leaders accept that a key result may be missed for good reasons, and they fail when they become a disguised target for every individual.

The third is portfolio governance. Lean portfolio management is the name given in the scaled agile community to approving and reviewing work as a small number of strategic themes, with guardrails for spending, rather than as hundreds of project stage gates. The key idea is to make the decision small and reversible: fund an experiment, review the evidence and continue, change or stop.

The honest limits are these. Persistent funding needs a way to stop work, otherwise teams become permanent. Finance functions need to understand capital versus operating costs (capitalisation rules still apply to software development). Fixed-price supplier contracts do not mix well with changing scope. A good consultant raises these early, not after the operating model has been announced.`,
      summaryKo: `팀 애자일은 자금과 거버넌스가 전통적이면 멈춥니다. 프로젝트 대신 지속 팀이나 가치 흐름에 펀딩하고, 분기 단위로 성과를 검토하며, 작고 되돌릴 수 있는 결정으로 승인하는 것이 핵심입니다. 중단 규칙, 자본화 회계, 고정가 계약 등 한계도 초기에 제기해야 합니다.`,
    },
    {
      id: 'scaling-frameworks',
      heading: { en: `Scaling frameworks and an honest critique`, ko: `스케일링 프레임워크와 솔직한 비판` },
      body: `Scaling frameworks answer the same question: how should many teams coordinate without returning to heavy central control? They answer it differently.

SAFe (Scaled Agile Framework, from Dean Leffingwell and Scaled Agile, Inc.) is the most widely sold. It is prescriptive: it defines roles, a planning event that brings many teams together every few months, a structure of teams around value streams, and layers for portfolio and enterprise. Its strengths are that it gives large organisations a map and a shared vocabulary, and that it addresses funding and governance. Its critics argue that it can be adopted as a set of new job titles and a new planning calendar while the underlying hierarchy and handoffs stay the same, which is the risk usually described as agile in name only. It is also criticised for adding process in a movement that began by questioning process. Its defenders reply that a large, regulated organisation needs structure, and that the framework is meant to be tailored.

LeSS (Large-Scale Scrum, from Craig Larman and Bas Vodde) scales by keeping Scrum and removing layers. A product has one Product Owner and one backlog, and many teams work from it. It demands real organisational redesign, so it is hard to adopt in a hierarchy that is not prepared to shrink.

Disciplined Agile (originally from Scott Ambler and Mark Lines, now part of PMI) is a toolkit of options rather than a single prescribed way of working. It lets teams choose practices in context. The cost is that the choosing needs maturity, and it can feel unfocused.

The Spotify model describes the squads, tribes, chapters and guilds that a 2012 white paper by Henrik Kniberg and Anders Ivarsson set out as a snapshot of how one company worked at the time. Jeremiah Lee, who worked at Spotify, has written that the model was aspirational and never fully implemented as described, and the authors have said it was not intended as a template. Treat it as a source of ideas on autonomy and alignment, not a blueprint.

None of these is a substitute for diagnosing the actual constraint.`,
      summaryKo: `SAFe, LeSS, Disciplined Agile, 스포티파이 모델은 각각 장단점이 있습니다. SAFe는 지도와 공통 언어를 주지만 직함만 바꾸는 껍데기 도입의 위험이 있고, 스포티파이 모델은 청사진이 아니라 당시의 스냅샷입니다. 어떤 프레임워크도 실제 병목 진단을 대신하지 못합니다.`,
    },
    {
      id: 'flow-metrics',
      heading: { en: `Flow metrics and Little's Law`, ko: `흐름 지표와 리틀의 법칙` },
      body: `Flow metrics describe how work moves through a system. They are more honest than velocity because they measure the time and volume customers feel.

The basic terms are these. Work in progress (WIP) is the number of items started but not finished. Throughput is the number of items finished per unit of time. Lead time is the elapsed time from a request arriving to it being delivered. Cycle time is the elapsed time from work starting to finishing. (Definitions of the start point vary, so always say which one you mean.) Touch time is the time someone is actively working on the item, and flow efficiency is touch time divided by lead time.

Little's Law, from the queueing theory of John Little, links three of them. For a stable system, average WIP equals average throughput multiplied by average lead time. Rearranged, average lead time = average WIP divided by average throughput. If a team has 30 items in progress and finishes 10 a week, an item spends about 3 weeks in the system on average.

The law has an uncomfortable consequence. To shorten lead time, you can raise throughput (hard, slow and expensive) or reduce WIP (often immediate and free). That is the logic behind WIP limits. The law also needs assumptions: the system is roughly stable over the period, items are counted consistently, and cutting WIP does not by itself cut throughput.

Flow efficiency is usually shocking. Many knowledge-work processes spend 85–90% of elapsed time waiting for a person, a decision, an environment or a slot. The remedy is to attack the waiting, not to ask people to type faster.

Use averages carefully. Lead times are skewed, so a percentile (for example, 85 per cent of items finish within X days) is a better basis for a promise, and a range of historic throughput is a better basis for a forecast than one number.

Finally, flow metrics measure the delivery system, not people. If they are used to rank teams, they will be gamed (for example, by splitting items into tiny pieces).`,
      summaryKo: `WIP, 처리량, 리드타임, 사이클 타임, 흐름 효율로 업무가 흐르는 방식을 설명합니다. 리틀의 법칙에 따라 평균 WIP는 평균 처리량 곱하기 평균 리드타임이며, 리드타임을 줄이는 가장 빠른 길은 WIP를 줄이는 것입니다. 평균 대신 백분위수와 범위를 쓰고, 지표로 사람을 평가하지 않아야 합니다.`,
    },
    {
      id: 'measuring-outcomes',
      heading: { en: `Measuring agile outcomes, not activity`, ko: `활동이 아닌 애자일 성과의 측정` },
      body: `Activity measures show that agile is happening. Outcome measures show whether it is working. Boards care about the second.

Activity measures include the number of teams trained, ceremonies held, story points completed, velocity and percentage of staff certified. They are cheap to collect, easy to inflate and tell you almost nothing about customers. Velocity in particular is a planning aid for a single team. Comparing velocity between teams is meaningless because points are a local unit, and targeting it invites inflation.

Outcome measures sit in four groups. Speed: lead time from idea to live, and deployment frequency. Quality and stability: change failure rate, time to restore service, and defects found after release. (The first four of those are the well-known DORA metrics, from the DevOps Research and Assessment programme. Do not confuse them with the EU Digital Operational Resilience Act, which shares the acronym.) Value: whether the thing shipped moved a customer or commercial measure, such as digital sales conversion, cost to serve or complaint rates. People and sustainability: engagement, attrition, and unplanned work.

Good practice is to pick a small set, say five or six, agree baselines before the transformation starts and show them to the executive team quarterly. Pair measures that pull against each other (speed with stability) so that nobody improves one by damaging the other.

Also separate leading and lagging indicators. Lead time and WIP move within weeks. Revenue and cost take quarters. A transformation sponsor who waits for the lagging measures will lose patience, so agree in advance which early signs will count as progress.

Finally, take care with cost claims. Agile transformations are often sold on a headline saving, but most of the benefit is faster delivery and better prioritisation, which is harder to attribute. In an interview, say you would size benefits from specific mechanisms (for example, fewer idle handoffs or cancelled low-value work) and treat any benchmark percentage as a hypothesis, not a fact.`,
      summaryKo: `교육받은 팀 수나 벨로시티는 활동 지표이며 쉽게 부풀려집니다. 속도, 안정성(DORA 지표), 가치, 사람의 네 축에서 5~6개를 골라 시작 전에 기준선을 잡고, 서로 상충하는 지표를 짝지어 보고합니다. 비용 절감 벤치마크는 사실이 아니라 가설로 다룹니다.`,
    },
    {
      id: 'regulated-fs',
      heading: { en: `Agile in regulated financial services`, ko: `규제 대상 금융 서비스의 애자일` },
      body: `Agile and regulation are compatible. Regulators care about outcomes: that changes are controlled, that duties are separated, that evidence exists and that risks are understood. They do not require a waterfall. The task is to produce the same assurance by different, faster means.

Change management is the usual battleground. In many banks, the IT Infrastructure Library (ITIL) process classifies changes as standard (pre-approved, low risk, repeatable), normal (assessed and approved, often by a change advisory board) or emergency. Teams that release often should move as much work as possible into the standard category by automating tests and evidence, so the approval happens once for the pattern rather than every time for the instance.

Segregation of duties requires that the person who writes a change is not the only person who approves it into production. In a pipeline this can be met by mandatory peer review, automated checks that cannot be bypassed and an approver who is not the author. The pipeline records who did what. Those records can serve as the audit trail, which is often better than manual forms.

Model risk is different. In the UK, the PRA's supervisory statement SS1/23 sets principles for model risk management for banks and building societies with internal-model approval for regulatory capital (other firms are encouraged to consider it), and it took effect on 17 May 2024. Models, including machine learning models, need identification, risk tiering, governance, independent validation and monitoring. Iterating on a model weekly is allowed only if the validation and approval process can keep pace, so teams usually agree a tiered approach with the model risk function.

Operational resilience matters too. The FCA and PRA rules required firms to be able to remain within their impact tolerances for important business services by 31 March 2025. Frequent small changes can reduce risk, but only if release processes are themselves resilient and tested.

The consulting approach is to bring risk, compliance and audit into the design early, to describe the controls as an automated, evidenced pipeline, and to pilot with a lower-risk journey before touching payments or credit decisions. Do not promise that regulators will approve a given process. Say you would agree it with the firm's own second and third lines.`,
      summaryKo: `규제 당국은 폐쇄형 워터폴이 아니라 통제, 직무 분리, 증적, 리스크 이해라는 결과를 요구합니다. 표준 변경 확대, 파이프라인 기반 직무 분리, PRA SS1/23에 따른 모델 리스크(규제 자본용 내부 모델 승인을 받은 은행·주택금융조합이 대상이며 다른 회사는 참고하도록 권고됨), 운영 복원력을 이해하고, 리스크·컴플라이언스·감사를 초기부터 참여시켜야 합니다. 규제 당국의 승인을 약속해서는 안 됩니다.`,
    },
    {
      id: 'anti-patterns',
      heading: { en: `Common transformation anti-patterns`, ko: `흔한 전환 실패 패턴` },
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
      summaryKo: `무늬만 애자일, 국지 최적화, 프로젝트 펀딩과 애자일 delivery의 혼합, 프레임워크 숭배, 지표의 목표화, 의존성 무시, 코치 군단, 빅뱅 롤아웃이 대표적입니다. 해법은 전체 흐름을 가시화하고 하나의 가치 흐름에서 가장 큰 지연을 제거한 뒤 그 결과로 펀딩과 거버넌스를 바꾸는 것입니다.`,
    },
  ],
  frameworks: [
    {
      id: 'scrum',
      name: { en: `Scrum`, ko: `스크럼` },
      whatItIs: `A lightweight framework from Ken Schwaber and Jeff Sutherland for small teams working in Sprints of one month or less. It defines three accountabilities (Product Owner, Scrum Master, Developers), five events and three artefacts (Product Backlog, Sprint Backlog, Increment), each with a commitment.`,
      howToUse: `Use it to explain why a team delivers a usable increment at a regular rhythm. Example: "For the mobile app team I'd use Scrum with two-week Sprints, because the backlog can be ordered, priorities are stable for two weeks, and a regular review keeps product owners in contact with customers."`,
      whenNotToUse: `Avoid it for teams whose work arrives randomly, such as incident-heavy platform or operations teams, and where nobody can act as a real Product Owner. Use Kanban with WIP limits instead. Do not describe Scrum as a project plan.`,
      summaryKo: `세 가지 책임(PO, 스크럼 마스터, 개발자)과 다섯 가지 이벤트, 세 가지 산출물로 구성된 소규모 팀용 경량 프레임워크입니다. 백로그를 정렬할 수 있고 우선순위가 몇 주간 안정적인 제품 팀에 적합하며, 수요가 불규칙한 운영 팀에는 맞지 않습니다.`,
    },
    {
      id: 'kanban',
      name: { en: `Kanban`, ko: `칸반` },
      whatItIs: `A method, associated with David Anderson in software, for improving an existing process. It visualises work on a board, limits work in progress, manages flow and improves incrementally. There are no required roles or time boxes.`,
      howToUse: `Use it for mixed, unpredictable demand. Example: "For the regulatory change queue I'd map the stages, set WIP limits per stage, track lead time by type of request, and review the 85th percentile each month to promise realistic dates."`,
      whenNotToUse: `Not helpful when the team needs a product-building rhythm and a shared goal, or when WIP limits will not be enforced. A board without limits is a list. Consider Scrum if the team lacks any cadence for review and prioritisation.`,
      summaryKo: `보드로 업무를 가시화하고 WIP를 제한하며 흐름을 개선하는 방법입니다. 수요가 불규칙하고 혼합된 팀에 적합하지만, WIP 제한을 실제로 지키지 않으면 단순한 목록에 그칩니다.`,
    },
    {
      id: 'safe',
      name: { en: `SAFe (Scaled Agile Framework)`, ko: `SAFe(스케일드 애자일 프레임워크)` },
      whatItIs: `A prescriptive framework, created by Dean Leffingwell and colleagues at Scaled Agile, Inc., for coordinating many teams. It organises teams into value streams, plans together at regular multi-team planning events and adds portfolio-level funding and governance.`,
      howToUse: `Use it when a large organisation needs a shared vocabulary and a defined way to plan and fund many teams. Example: "I'd borrow shared quarterly planning and value-stream funding from SAFe, but trim the roles and ceremonies to what removes a delay."`,
      whenNotToUse: `Do not use it as an off-the-shelf rollout for fewer than about 50 to 125 people, or where leaders want new titles without changing decisions or funding. Prefer a smaller approach, such as quarterly planning for a few teams, or LeSS where the organisation is willing to remove layers.`,
      summaryKo: `다수의 팀을 조율하는 규범적 프레임워크로, 가치 흐름과 다팀 공동 계획, 포트폴리오 펀딩을 제공합니다. 필요한 부분만 골라 쓰고 지연을 없애는 역할과 의식만 남겨야 하며, 직함만 바꾸는 도입은 피해야 합니다.`,
    },
    {
      id: 'less',
      name: { en: `LeSS (Large-Scale Scrum)`, ko: `LeSS(대규모 스크럼)` },
      whatItIs: `A scaling approach from Craig Larman and Bas Vodde that applies Scrum to many teams working on one product, with one Product Owner and one Product Backlog. It reduces roles and management layers instead of adding them.`,
      howToUse: `Use it to argue for simplicity. Example: "If six teams build one mobile product, I'd consider one backlog, one Product Owner and shared planning, rather than a layer of coordinators."`,
      whenNotToUse: `Avoid it when the organisation will not change reporting lines or when the work spans unrelated products. Consider a lighter coordination model, such as a quarterly planning cadence and a small number of cross-team forums.`,
      summaryKo: `하나의 제품에 하나의 PO와 하나의 백로그로 여러 팀을 운영하며 계층을 줄이는 접근입니다. 단순함을 주장할 때 유용하지만, 조직이 보고 라인을 바꿀 의지가 있어야 합니다.`,
    },
    {
      id: 'lean-portfolio',
      name: { en: `Lean portfolio management and OKRs`, ko: `린 포트폴리오 관리와 OKR` },
      whatItIs: `A way of funding value streams or persistent teams rather than projects, reviewing results each quarter and adjusting funding with guardrails. OKRs (popularised in technology firms) pair a qualitative objective with measurable key results.`,
      howToUse: `Use it when the client's blocker is annual project funding. Example: "I'd move the mortgage journey from five projects at £8m to one value stream at £6m a year, with a quarterly review of lead time, conversion and cost to serve."`,
      whenNotToUse: `Do not use it when the work is a fixed regulatory deadline with known scope, or when finance cannot support persistent funding. Keep project governance for those items. Avoid cascading OKRs to every individual.`,
      summaryKo: `프로젝트가 아니라 가치 흐름이나 지속 팀에 펀딩하고, 분기별로 성과를 검토하며 가드레일 안에서 조정하는 방식입니다. 연간 프로젝트 펀딩이 병목일 때 쓰고, 고정 범위의 규제 대응에는 쓰지 않으며, OKR을 개인에게까지 내리지 않아야 합니다.`,
    },
    {
      id: 'flow-framework',
      name: { en: `Flow metrics and Little's Law`, ko: `흐름 지표와 리틀의 법칙` },
      whatItIs: `A set of measures of how work moves (WIP, throughput, lead time, cycle time, flow efficiency) linked by Little's Law, from queueing theory: average WIP = average throughput x average lead time.`,
      howToUse: `Use it to diagnose before prescribing. Example: "Sixty items in progress and ten finished a week means six weeks on average. Halving WIP should halve lead time if throughput holds."`,
      whenNotToUse: `Do not apply it to unstable systems, tiny samples or one-off work with no repeating items. Do not use it to compare or rank people. Use qualitative review of the value stream map instead.`,
      summaryKo: `WIP, 처리량, 리드타임, 사이클 타임, 흐름 효율을 리틀의 법칙(평균 WIP = 평균 처리량 x 평균 리드타임)으로 연결합니다. 처방 전에 진단하는 데 쓰며, 불안정한 시스템이나 표본이 작은 경우, 사람을 비교하는 용도로는 쓰지 않습니다.`,
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: `Harbourline Bank: an agile transformation that stalled`, ko: `하버라인 은행: 정체된 애자일 전환` },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 30,
      summaryKo: `핵심은 팀의 build 속도가 아니라 우선순위 대기, 변경 승인, 리스크 승인 같은 주변 시스템이 병목이라는 점입니다. 표준 변경 사전 승인과 가치 흐름 펀딩으로 리드타임을 14주에서 약 9주로 줄일 수 있습니다.`,
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The brief`, ko: `과제 개요` },
          interviewer: `Harbourline Bank is a fictional UK retail and SME bank with 11,000 staff. Eighteen months ago it started an agile transformation, costing £28m so far. It has 52 teams, trained coaches and quarterly planning. The CEO says: "Everyone tells me we are agile, but customers do not see changes any faster. Why, and what should we do next?" How would you approach this?`,
          candidate: `Thank you. Let me restate it. The bank has spent £28m over 18 months on agile, and the CEO sees no faster delivery for customers. I'd like to diagnose why before recommending anything. First, a couple of clarifying questions, and then I'll propose a structure.`,
          notes: `Restating in one sentence and promising a structure gives you thinking time and shows control. Weak candidates start listing agile practices straight away.`,
        },
        {
          kind: 'clarify',
          heading: { en: `Clarifying questions`, ko: `확인 질문` },
          interviewer: `Ask what you need. I will answer what I can. The CEO measures speed as the median time from an approved idea to a customer-facing release.`,
          candidate: `Three questions. First, what has the median idea-to-live time done since the start, and what is the target? Second, how is it split between stages, such as waiting for priority, building, testing, approval and release? Third, are the 52 teams aligned to customer journeys, or to technology layers? Is there anything else you can tell me about funding?`,
          notes: `Each question targets a hypothesis: the constraint is outside the teams, and the structure is by technology. A stronger candidate asks for the stage split because it tells you where the delay actually is.`,
        },
        {
          kind: 'structure',
          heading: { en: `Proposed structure`, ko: `제안하는 구조` },
          interviewer: `Median idea-to-live was 16 weeks and is now 14. I'll give you a stage breakdown in a moment. Teams are mostly aligned to technology layers. Funding is still by annual project. How would you structure your analysis?`,
          candidate: `I'd look at the problem in four parts. One: where does time go end to end? That means the stage breakdown. Two: why is it there? I'd consider team structure, dependencies, governance and controls, and funding. Three: what would change it, in order of impact and risk. Four: how the bank measures progress and keeps the regulator and risk functions on side. My starting hypothesis is that the teams have sped up but the system around them has not, so I'd like to see the breakdown to test that.`,
          notes: `The hypothesis is stated up front and can be disproved by the next exhibit. Good structures are tied to the question asked, not generic agile pillars.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Where the time goes`, ko: `시간이 어디에 쓰이는가` },
          interviewer: `Here is the median time in each stage, before the transformation and now. Tell me what you see.`,
          candidate: `The headline is that the only stage that improved materially is build, down from 5 to 3 weeks. Waiting for prioritisation and testing each improved by half a week, but approval and risk sign-off each got half a week worse. So outside build the net change is zero. The biggest single blocks now are prioritisation wait at 4 weeks and change approval at 3.5. Build is only about a fifth of the total.`,
          exhibit: {
            title: { en: `Median weeks from approved idea to live, by stage`, ko: `승인된 아이디어에서 출시까지 단계별 중앙값(주)` },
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
          heading: { en: `How much can the teams still deliver?`, ko: `팀은 앞으로 얼마나 더 개선할 수 있는가` },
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
          heading: { en: `Why has this happened?`, ko: `왜 이런 일이 생겼는가` },
          interviewer: `Fine. In your view, what are the root causes, and what would you check to confirm them?`,
          candidate: `I see three root causes. First, local optimisation: the teams are measured on build speed, while testing, approval and risk sit in separate functions with their own queues. Second, funding: annual projects mean priorities are decided in a yearly cycle and then fought over in committees, which explains the four-week wait. Third, structure: teams aligned to technology layers need several teams for each change, which creates the testing and release queues. To confirm them, I'd sample 20 recent changes and trace each handoff, interview the head of change and the head of risk, and check how many changes need three or more teams.`,
          notes: `Each cause links to a row in the exhibit, and each has a cheap way to test it. Avoid blaming people or culture without evidence.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: `What would you recommend?`, ko: `무엇을 권고하겠는가` },
          interviewer: `What would you do, in what order, and what is the regulatory angle?`,
          candidate: `I'd pick one customer journey, say mortgage changes, as a pilot value stream and sequence in three moves. Move one, in the first 90 days: with change management and risk, agree a pre-approved standard change category, backed by automated tests and pipeline evidence, because it is quick and the quantified saving is large. Move two, in months three to nine: fund the pilot value stream as a persistent team group with a quarterly review rather than an annual project, and reorganise it around the journey so a change needs one team, not five. Move three: expand to two or three more journeys only when the lead time and failure rate improve. On regulation, I'd involve the second line from day one. Segregation of duties is met by a pipeline in which the author cannot approve, and the record is the audit trail. I would not promise regulators anything. I'd agree the approach with the bank's own risk and internal audit functions.`,
          notes: `The recommendation is sequenced, tied to the numbers, and honest about regulation. Weak answers recommend more training or a new framework.`,
        },
        {
          kind: 'analysis',
          heading: { en: `Risks and measures`, ko: `리스크와 측정 지표` },
          interviewer: `What could go wrong with your plan, and how would you know it is working?`,
          candidate: `Three risks. Speed may raise change failures, so I'd pair lead time with change failure rate and time to restore, and stop expansion if either worsens. Risk and compliance teams may feel bypassed, so they co-own the standard change criteria. Persistent funding may stop teams from ever being closed, so every quarter the value stream is judged on outcomes and can lose funding. For progress, I'd report five measures to the executive each quarter: median idea-to-live time, deployment frequency, change failure rate, one customer measure such as conversion, and team engagement. I'd set the baseline now.`,
          notes: `Pairing speed with stability is a signal of seniority. Naming a stopping rule shows you are not selling a programme.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Recommendation to the CEO`, ko: `CEO에게 하는 권고` },
          interviewer: `You have two minutes with the CEO in a lift. What do you say?`,
          candidate: `The transformation has made the teams faster, but build is only a fifth of your 14-week lead time, and the rest is waiting for priority, approval and sign-off, which did not change. I recommend we stop adding teams and fix the system around one journey: pre-approve standard changes with risk, fund that journey as a persistent team group and reorganise it around the customer. On our numbers that could take lead time from 14 to roughly 9 weeks. The main risk is stability, so we track failure rate next to speed, and only expand once both are good.`,
          notes: `Answer first, the evidence second, the risk third, in roughly 100 words.`,
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: `Marlowe Bank: reading a flow metrics exhibit`, ko: `마로우 은행: 흐름 지표 도표 읽기` },
      format: 'interviewer-led',
      level: 'senior-consultant',
      minutes: 25,
      summaryKo: `핵심은 모기지 변경 팀의 문제가 인력이 아니라 WIP라는 점입니다. 리틀의 법칙으로 WIP를 60에서 30으로 줄이면 리드타임이 약 6주에서 3주로 줄어, 20% 증원(5주)보다 효과적입니다.`,
      stages: [
        {
          kind: 'prompt',
          heading: { en: `The brief`, ko: `과제 개요` },
          interviewer: `Marlowe Bank is a fictional UK bank. A head of delivery gives you flow data for three platform teams over the last quarter. She says the Mortgage changes team is slow and wants to hire more people. I will ask you a series of questions. Ready?`,
          candidate: `Ready. I'll take each question in turn, give my answer first and then show the working, so you can follow the numbers.`,
          notes: `In an interviewer-led case, you do not need to drive the structure. You do need to signpost each answer clearly.`,
        },
        {
          kind: 'exhibit',
          heading: { en: `Question 1: what stands out?`, ko: `질문 1: 눈에 띄는 점은 무엇인가` },
          interviewer: `Here are the data. What stands out?`,
          candidate: `Mortgage changes stands out. It carries 60 items in progress, over three times Onboarding's 18, yet its throughput of 10 a week is similar to the others. Its measured lead time of 5.9 weeks is about three times Onboarding's 2.0. So the team is not obviously much slower at finishing. It has far more work open at once.`,
          exhibit: {
            title: { en: `Flow data for three platform teams, last quarter`, ko: `플랫폼 3개 팀의 흐름 데이터(직전 분기)` },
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
          heading: { en: `Question 2: do the numbers hang together?`, ko: `질문 2: 숫자가 서로 맞는가` },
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
          heading: { en: `Question 3: how much time is waiting?`, ko: `질문 3: 대기 시간은 얼마인가` },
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
          heading: { en: `Question 4: what does she mean by hiring?`, ko: `질문 4: 증원이라는 요청을 어떻게 볼 것인가` },
          interviewer: `The head of delivery says: "If I can get 20% more people, throughput rises 20% and the problem is solved." How do you respond?`,
          candidate: `I'd respect the instinct, but test it with the numbers. More people raises throughput only if people are the constraint. With 90% of time spent waiting, the constraint is probably queues, handoffs or approvals. Also, new joiners usually slow a team for a few weeks while they are onboarded. I'd propose we compare the hiring option with a WIP reduction option, and let the maths decide.`,
          notes: `Disagreeing politely: acknowledge, test with data, and offer a comparison, not a rebuttal.`,
        },
        {
          kind: 'maths',
          heading: { en: `Question 5: hire or cut WIP?`, ko: `질문 5: 채용인가 WIP 축소인가` },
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
          heading: { en: `Question 6: what date would you promise?`, ko: `질문 6: 어떤 날짜를 약속하겠는가` },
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
          heading: { en: `Question 7: how do you cut WIP in practice?`, ko: `질문 7: 실제로 WIP를 어떻게 줄이는가` },
          interviewer: `Stakeholders will resist a limit of 30 because every item feels urgent. How would you make it work?`,
          candidate: `I'd do five things. Show the stakeholders the lead time data, so the cost of starting everything is visible. Rank the open items by value and cost of delay, and pause the bottom third. Set the limit by stage, so it stops new starts when approval is full, rather than a vague total. Add an explicit lane for genuine emergencies, with its own cap. And review weekly, with a rule to stop starting and start finishing: nobody pulls a new item while an item in a later stage is blocked.`,
          notes: `Practical and tied to behaviour. Weak answers say "get buy-in" with no mechanism.`,
        },
        {
          kind: 'synthesis',
          heading: { en: `Question 8: your advice`, ko: `질문 8: 어떤 조언을 하겠는가` },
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
      qKo: `고객사가 모든 팀이 2주 스프린트를 돌리니 이미 애자일이라고 주장합니다. 어떻게 검증하겠습니까?`,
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
      summaryKo: `달력이 아니라 성과로 검증합니다. 승인부터 고객 사용까지 걸리는 중앙값, 학습에 따라 계획을 바꾼 빈도, 백로그 순서를 정하는 사람의 실권, 계획이 틀렸을 때의 재계획 방식을 묻습니다. 스프린트가 있어도 리드타임이 그대로면 의식만 있는 것입니다.`,
    },
    {
      id: 'q02',
      q: `When would you recommend Kanban over Scrum for a team?`,
      qKo: `어떤 경우에 스크럼보다 칸반을 권하겠습니까?`,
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
      summaryKo: `수요가 불규칙하고 항목 크기가 다양하면 칸반, 정렬 가능한 백로그와 안정적인 단기 우선순위가 있는 제품 팀이면 스크럼을 권합니다. 취향이 아니라 수요 성격, 작업 크기, 팀 성숙도로 정하며, WIP 제한을 실제로 지킬 수 있는지도 확인합니다.`,
    },
    {
      id: 'q03',
      q: `Explain Little's Law and how you would use it with a client.`,
      qKo: `리틀의 법칙을 설명하고, 고객사에 어떻게 활용하겠습니까?`,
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
      summaryKo: `안정적인 시스템에서 평균 WIP는 평균 처리량 곱하기 평균 리드타임입니다. 처리량을 늘리는 것보다 WIP를 줄이는 편이 빠르고 비용이 들지 않는다는 점을 보여 주어 인력이 필요하다는 논의를 시작을 너무 많이 한다는 논의로 바꿉니다. 가정은 반드시 함께 밝힙니다.`,
    },
    {
      id: 'q04',
      q: `A team's flow efficiency is 10%. What does that mean, and what would you do about it?`,
      qKo: `팀의 흐름 효율이 10%입니다. 무슨 의미이며 어떻게 하겠습니까?`,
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
      summaryKo: `항목이 시스템에 머무는 10일 중 9일은 대기라는 뜻이며, 병목은 개인의 노력이 아니라 대기열, 인수인계, 승인입니다. 최근 항목으로 가치 흐름을 매핑해 가장 큰 대기부터 줄이고 WIP도 낮춥니다. 사람들에게 더 빨리 일하라고 요구하지 않습니다.`,
    },
    {
      id: 'q05',
      q: `The CIO wants to compare team velocity across 40 teams. What is your view?`,
      qKo: `CIO가 40개 팀의 벨로시티를 비교하고 싶어 합니다. 어떻게 보십니까?`,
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
      summaryKo: `반대합니다. 벨로시티는 한 팀의 계획 도구이며 포인트는 팀마다 의미가 다릅니다. 목표가 되면 부풀려집니다(굿하트의 법칙). 대신 리드타임, 배포 빈도, 변경 실패율, 복구 시간과 고객 지표를 제안하되, 팀을 줄 세우기보다 지원이 필요한 곳을 찾는 용도로 씁니다.`,
    },
    {
      id: 'q06',
      q: `How would you define "done" in a team that builds customer-facing features at a UK bank?`,
      qKo: `영국 은행에서 고객 대면 기능을 만드는 팀의 "완료"를 어떻게 정의하겠습니까?`,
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
      summaryKo: `코딩이 끝난 것이 아니라, 필요한 통제의 증적이 갖춰져 고객에게 출시 가능한 상태가 완료입니다. 리스크, 보안, 컴플라이언스와 함께 정의를 만들고, 피어 리뷰, 자동 테스트, 접근성, Consumer Duty, 모니터링과 롤백을 포함하되 정의가 비대해지지 않게 분기마다 점검합니다.`,
    },
    {
      id: 'q07',
      q: `The bank's change advisory board meets weekly and delays every release. How do you reconcile this with agile delivery?`,
      qKo: `은행의 변경자문위원회가 매주 열려 모든 릴리스가 지연됩니다. 애자일 delivery와 어떻게 조화시키겠습니까?`,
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
      summaryKo: `위원회를 없애지 않고 안건을 바꿉니다. 최근 6개월 변경 데이터를 분석해 표준 변경 기준(자동 테스트, 롤백, 작은 영향 범위)을 리스크와 합의하고, 증적이 파이프라인에 자동 첨부되게 합니다. 고위험 변경만 위원회에 남기고 실패율로 신뢰를 쌓습니다.`,
    },
    {
      id: 'q08',
      q: `How can a continuous delivery pipeline satisfy segregation of duties?`,
      qKo: `지속적 delivery 파이프라인은 어떻게 직무 분리를 충족할 수 있습니까?`,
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
      summaryKo: `파이프라인이 통제된다면 수동 절차보다 더 안정적으로 충족할 수 있습니다. 작성자가 아닌 사람의 리뷰, 우회할 수 없는 브랜치 보호, 서비스 계정 배포, 운영 환경 직접 쓰기 금지, 변조 방지 로그를 둡니다. 파이프라인 자체를 통제로 보고 소유자와 접근 검토를 정하며 내부 감사를 일찍 참여시킵니다.`,
    },
    {
      id: 'q09',
      q: `A bank wants weekly releases of a credit-scoring model built by an agile team. What are the model risk implications?`,
      qKo: `은행이 애자일 팀이 만든 신용평가 모델을 매주 릴리스하려 합니다. 모델 리스크 관점의 시사점은 무엇입니까?`,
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
      summaryKo: `PRA SS1/23(2024년 5월 17일 시행)이 요구하는 식별, 등급화, 거버넌스, 독립 검증, 모니터링 안에서만 가능합니다. 모델 로직이 바뀌지 않는 작업은 빠르게, 특징·파라미터·학습 데이터 변경은 중요성 평가와 독립 검증을 거치도록 구분하고 증적을 자동화합니다. 매주 릴리스가 정말 필요한지도 묻습니다.`,
    },
    {
      id: 'q10',
      q: `What is your honest view of SAFe?`,
      qKo: `SAFe에 대한 솔직한 의견은 무엇입니까?`,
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
      summaryKo: `큰 조직에서는 도움이 되기도 하고 해가 되기도 합니다. 공통 언어, 다팀 계획 리듬, 포트폴리오 펀딩 연결은 장점이지만, 직함과 계획 달력만 바꾸는 껍데기 도입 위험이 있습니다. 메뉴처럼 병목을 푸는 부분만 골라 쓰고, 성공은 프레임워크 준수가 아니라 리드타임과 성과로 판단합니다.`,
    },
    {
      id: 'q11',
      q: `A client wants to copy the Spotify model. What do you say?`,
      qKo: `고객사가 스포티파이 모델을 그대로 따라 하고 싶어 합니다. 어떻게 말씀하시겠습니까?`,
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
      summaryKo: `구조를 복사하지 말고 자율과 정렬이라는 사고방식에서 아이디어를 얻으라고 말합니다. 2012년 백서는 당시의 스냅샷이었고 템플릿이 아니었으며, 전직 직원은 이상에 가까웠다고 말했습니다. 규제를 받는 은행은 맥락이 다르므로 고객사가 풀려는 문제부터 묻습니다.`,
    },
    {
      id: 'q12',
      q: `Why fund persistent teams rather than projects, and what are the risks?`,
      qKo: `프로젝트가 아니라 지속 팀에 펀딩하는 이유는 무엇이며 리스크는 무엇입니까?`,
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
      summaryKo: `팀이 제품과 고객에 대해 계속 학습하고 새 사업계획 없이 우선순위를 바꿀 수 있습니다. 리스크는 팀의 영구화, 자본화 회계, 고정가 계약과의 충돌입니다. 증거 기반 한도, 분기 성과 검토, 중단 규칙을 두고, 고정 범위의 규제 과제는 프로젝트로 두며, 한두 개 가치 흐름에서 먼저 시범 운영합니다.`,
    },
    {
      id: 'q13',
      q: `What makes OKRs fail in large organisations?`,
      qKo: `대기업에서 OKR이 실패하는 이유는 무엇입니까?`,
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
      summaryKo: `OKR이 성과에 집중하는 방법이 아니라 성과 평가 도구이자 목표의 폭포수가 될 때 실패합니다. 목표 과다, 성과가 아닌 과업형 핵심 결과, 개인 단위 하향 전개와 보상 연동, 연 1회 설정, 리더의 무관심이 원인입니다. 팀당 소수의 목표를 분기마다 양방향으로 정하고 평가와 분리합니다.`,
    },
    {
      id: 'q14',
      q: `Which five or six measures would you put in front of a bank's board to track an agile transformation?`,
      qKo: `애자일 전환을 추적하기 위해 은행 이사회에 어떤 5~6개 지표를 보여 주겠습니까?`,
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
      summaryKo: `속도(리드타임 중앙값, 배포 빈도), 안정성(변경 실패율, 복구 시간), 가치(가치 흐름별 고객·사업 지표), 사람(참여도, 계획 외 업무 비중)을 시작 전 기준선과 함께 분기마다 추세로 보고합니다. 속도와 안정성을 짝지으며 벨로시티 같은 활동 지표는 제외합니다.`,
    },
    {
      id: 'q15',
      q: `A client has 120 teams and a mandate to move to agile in 18 months. How would you sequence it?`,
      qKo: `고객사에 120개 팀이 있고 18개월 안에 애자일로 전환하라는 지시가 있습니다. 어떻게 순서를 잡겠습니까?`,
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
      summaryKo: `한꺼번에 전개하지 않고 학습과 가치 순으로, 성과를 조건으로 속도를 정합니다. 3개월간 진단과 기준선, 통제 방식 합의, 시범 여정 선정, 이후 시범 팀 재편과 지속 펀딩, 10~15개 팀 단위 확산, 마지막으로 펀딩과 채용 등 전사 시스템 변경 순입니다. 18개월은 낙관적이라고 정중히 짚고 중단 규칙도 둡니다.`,
    },
    {
      id: 'q16',
      q: `A regulator asks how your client can evidence control over code released many times a day. What do you advise?`,
      qKo: `규제 당국이 하루에 여러 번 릴리스되는 코드에 대한 통제를 어떻게 입증하느냐고 묻습니다. 어떻게 조언하겠습니까?`,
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
      summaryKo: `파이프라인을 증적이 자동 생성되는 통제 환경으로 보고 결과 중심으로 설명합니다. 코드형 정책, 변조 방지 로그, 리스크 등급별 경로, 모니터링과 신속한 롤백, 내부 감사와 2선의 독립 보증을 설계합니다. 샘플 변경의 전 과정 시연을 제안하되 규제 당국의 수용 여부를 단언하지 않습니다.`,
    },
    {
      id: 'q17',
      q: `When would you advise a client not to pursue an agile transformation, or to stop one?`,
      qKo: `어떤 경우에 고객사에 애자일 전환을 하지 말라고, 또는 중단하라고 조언하겠습니까?`,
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
      summaryKo: `업무가 안정적이고 오류 비용이 크거나, 고객 피드백 고리가 없거나, 리더가 펀딩과 의사결정권을 바꿀 의지가 없거나, 병목이 레거시 플랫폼에 있을 때입니다. 12~18개월 후 비용은 늘고 성과 지표가 평평하면 중단·보류를 권합니다. 데이터와 더 작은 대안을 제시하고 스폰서의 목표를 중심에 둡니다.`,
    },
  ],
  mistakes: [
    { en: `Reciting Scrum roles and events without saying what problem they solve for the client.`, ko: `스크럼 역할과 이벤트를 고객의 어떤 문제를 푸는지 설명하지 않고 나열합니다.` },
    { en: `Treating any one framework (SAFe, Spotify, LeSS) as the answer, and not saying when not to use it.`, ko: `하나의 프레임워크(SAFe, 스포티파이, LeSS)를 정답으로 취급하고 쓰지 말아야 할 경우를 말하지 않습니다.` },
    { en: `Measuring activity (velocity, trained staff, ceremonies) instead of lead time, stability and customer outcomes.`, ko: `리드타임, 안정성, 고객 성과 대신 활동(벨로시티, 교육 인원, 의식 수)을 측정합니다.` },
    { en: `Forgetting that regulated banks have legitimate controls, and proposing to bypass change management or segregation of duties.`, ko: `규제 대상 은행에도 정당한 통제가 있다는 점을 잊고 변경관리나 직무 분리를 우회하자고 제안합니다.` },
    { en: `Using Little's Law without stating its assumptions, or mixing up WIP, throughput and lead time.`, ko: `리틀의 법칙의 가정을 밝히지 않거나 WIP, 처리량, 리드타임을 혼동합니다.` },
    { en: `Blaming "culture" without evidence, instead of tracing the end-to-end flow and finding the actual delay.`, ko: `증거 없이 "문화" 탓을 하고, 전체 흐름을 추적해 실제 지연을 찾지 않습니다.` },
    { en: `Promising a precise saving or a regulator's approval, instead of giving ranges and saying what you would agree with the client.`, ko: `정확한 절감액이나 규제 당국의 승인을 약속하고, 범위와 고객과 합의할 사항을 말하지 않습니다.` },
    { en: `Attributing claims to named firms or to the "Spotify model" as fact without being sure of the source.`, ko: `출처가 확실하지 않은 채 특정 기업이나 "스포티파이 모델"을 사실처럼 인용합니다.` },
  ],
  koreanTips: [
    {
      title: { en: `Give the answer before the framework`, ko: `프레임워크보다 결론을 먼저 말하십시오` },
      body: {
        en: `Many candidates describe the framework in full before they reach a view. UK interviewers prefer a one-sentence answer first, followed by two or three reasons. In agile questions, the temptation is to define Scrum and then conclude.`,
        ko: `많은 지원자가 견해를 말하기 전에 프레임워크를 처음부터 끝까지 설명합니다. 영국 면접관은 한 문장의 결론을 먼저 듣고 두세 가지 이유를 뒤따르게 하는 방식을 선호합니다. 애자일 질문에서는 스크럼을 먼저 정의하고 결론을 내리고 싶은 유혹이 큽니다. "이 팀에는 칸반을 권합니다. 업무가 불규칙하게 들어오고 크기도 제각각이기 때문입니다"처럼 결론부터 말하고 근거를 이어 가십시오.`,
      },
      example: {
        weak: `Scrum has three roles, five events and three artefacts, and Kanban has WIP limits, so for this team, perhaps Kanban is better.`,
        strong: `I'd recommend Kanban for this team, because its work arrives unpredictably and in mixed sizes. Let me explain why Scrum would fit less well.`,
      },
    },
    {
      title: { en: `Disagree with a sponsor by testing, not contradicting`, ko: `스폰서의 의견은 반박하지 말고 검증하자고 제안하십시오` },
      body: {
        en: `Agile transformations are often a senior leader's flagship. Saying "that will not work" can sound blunt. Acknowledge the goal, then propose to test the idea with data and offer a comparison.`,
        ko: `애자일 전환은 고위 리더의 대표 사업인 경우가 많습니다. "그건 안 됩니다"라는 말은 직설적으로 들립니다. 먼저 목표에 공감한 뒤, 데이터로 검증해 보자고 하고 비교안을 내놓으십시오. 예를 들면 "인력을 늘리고 싶으신 마음은 이해합니다. 데이터로 확인해 보겠습니다. 시간의 90%가 대기라면 증원과 WIP 축소를 비교해 보고 싶습니다"와 같이 말합니다.`,
      },
      example: {
        weak: `Hiring more people will not solve the problem.`,
        strong: `I understand the instinct to add people. Let's test it against the data. If 90% of the time is waiting, I'd want to compare hiring with cutting work in progress.`,
      },
    },
    {
      title: { en: `Say numbers aloud with their meaning`, ko: `숫자는 의미와 함께 소리 내어 말하십시오` },
      body: {
        en: `When working through Little's Law, say what each number means in words: "sixty items open, ten finished a week, so about six weeks per item". Do not read out a formula in silence. Round only at the end and say so.`,
        ko: `리틀의 법칙을 풀 때는 각 숫자가 무엇인지 말로 풀어 주십시오. "60건이 진행 중이고 주당 10건을 끝내니 항목당 약 6주입니다"처럼 말합니다. 공식을 말없이 읽거나 쓰지 마십시오. 반올림은 마지막에만 하고 그렇게 한다고 밝히십시오.`,
      },
    },
    {
      title: { en: `Be careful with terms that sound like jargon`, ko: `전문용어처럼 들리는 말에 주의하십시오` },
      body: {
        en: `Terms such as ceremony, squad and guild may mean little to a UK interviewer from a risk or finance background. Give a plain-English gloss the first time, for example "a sprint, meaning a fixed two-week cycle".`,
        ko: `의식, 스쿼드, 길드 같은 용어는 리스크나 재무 출신의 영국 면접관에게 낯설 수 있습니다. 처음 쓸 때 쉬운 영어로 풀어 주십시오. 예를 들어 "스프린트, 즉 2주로 고정된 작업 주기"라고 덧붙입니다.`,
      },
    },
    {
      title: { en: `Signpost when you are uncertain`, ko: `확신이 없을 때는 그렇다고 밝히십시오` },
      body: {
        en: `Say "I'm not certain of the exact date, but I believe SS1/23 took effect in May 2024" instead of guessing silently or going quiet. Interviewers value calibrated honesty. For frameworks, say "as I understand the authors' intent".`,
        ko: `정확한 날짜가 기억나지 않으면 조용히 추측하거나 침묵하지 말고 "정확한 날짜는 자신 없지만 SS1/23은 2024년 5월에 시행된 것으로 알고 있습니다"라고 말하십시오. 영국 면접관은 불확실성을 정직하게 표시하는 태도를 높이 평가합니다. 프레임워크에 대해서는 "저자의 의도로 이해하기로는"이라고 단서를 다십시오.`,
      },
      example: {
        weak: `I don't know the exact regulation, so I cannot answer.`,
        strong: `I don't remember the exact reference. My understanding is that the PRA expects independent validation of material models, and I would check the detail with the client's model risk team.`,
      },
    },
  ],
  glossary: [
    { en: `Agile`, ko: `애자일`, definition: { en: `An approach to delivering work in short cycles, learning from feedback and adapting, based on the values of the 2001 Agile Manifesto.`, ko: `애자일 방식의 작업 접근법으로, 짧은 주기로 진행하고 피드백을 통해 학습하며 적응합니다. 2001년 애자일 선언의 가치에 기반합니다.` } },
    { en: `Scrum`, ko: `스크럼`, definition: { en: `A framework for small teams that work in fixed-length Sprints with defined accountabilities, events and artefacts.`, ko: `고정 길이의 스프린트로 일하는 소규모 팀을 위한 프레임워크로, 책임, 이벤트, 산출물이 정의되어 있습니다.` } },
    { en: `Kanban`, ko: `칸반`, definition: { en: `A method that visualises work, limits work in progress and improves flow without fixed iterations.`, ko: `업무를 시각화하고 WIP를 제한하며, 고정된 반복 주기 없이 흐름을 개선하는 방법입니다.` } },
    { en: `Sprint`, ko: `스프린트`, definition: { en: `A fixed time box of one month or less in which a Scrum team creates a usable increment of work.`, ko: `스크럼 팀이 사용 가능한 작업 증분을 만드는 한 달 이하의 고정 시간 단위입니다.` } },
    { en: `Product Owner`, ko: `프로덕트 오너(PO)`, definition: { en: `The person accountable for ordering the backlog and maximising the value of the product.`, ko: `백로그의 순서를 정하고 제품의 가치를 극대화할 책임이 있는 사람입니다.` } },
    { en: `Definition of Done`, ko: `완료의 정의(DoD)`, definition: { en: `A shared standard that an item must meet before it is considered complete and releasable.`, ko: `항목이 완료되어 출시 가능하다고 보기 전에 충족해야 하는 공통 기준입니다.` } },
    { en: `Work in progress (WIP)`, ko: `진행 중인 작업(WIP)`, definition: { en: `The number of items that have been started but not finished.`, ko: `시작했지만 아직 끝나지 않은 항목의 수입니다.` } },
    { en: `Throughput`, ko: `처리량`, definition: { en: `The number of work items completed per unit of time.`, ko: `단위 시간당 완료된 작업 항목의 수입니다.` } },
    { en: `Lead time`, ko: `리드타임`, definition: { en: `The elapsed time from a request arriving to its delivery to the customer.`, ko: `요청이 접수된 시점부터 고객에게 전달되기까지 경과한 시간입니다.` } },
    { en: `Cycle time`, ko: `사이클 타임`, definition: { en: `The elapsed time from work on an item starting to it being finished.`, ko: `항목에 대한 작업이 시작된 시점부터 끝날 때까지 경과한 시간입니다.` } },
    { en: `Flow efficiency`, ko: `흐름 효율`, definition: { en: `The share of lead time during which work is actively being done, rather than waiting.`, ko: `리드타임 중 대기가 아니라 실제 작업이 이루어진 시간의 비중입니다.` } },
    { en: `Little's Law`, ko: `리틀의 법칙`, definition: { en: `In a stable system, average WIP equals average throughput multiplied by average lead time.`, ko: `안정적인 시스템에서 평균 WIP는 평균 처리량에 평균 리드타임을 곱한 값과 같습니다.` } },
    { en: `Velocity`, ko: `벨로시티`, definition: { en: `The amount of work, usually in story points, that one team completes in a sprint, useful only for that team's own planning.`, ko: `한 팀이 스프린트에서 완료하는 작업량(보통 스토리 포인트)으로, 그 팀 자신의 계획에만 유용합니다.` } },
    { en: `OKR (objectives and key results)`, ko: `OKR(목표와 핵심 결과)`, definition: { en: `A goal-setting method that pairs a qualitative objective with measurable key results.`, ko: `정성적인 목표와 측정 가능한 핵심 결과를 짝지어 설정하는 목표 관리 방법입니다.` } },
    { en: `Value stream`, ko: `가치 흐름(밸류 스트림)`, definition: { en: `The end-to-end set of steps and teams that turn a customer request into delivered value.`, ko: `고객 요청을 전달된 가치로 바꾸는 전 과정의 단계와 팀의 집합입니다.` } },
    { en: `Lean portfolio management`, ko: `린 포트폴리오 관리`, definition: { en: `Funding and governing value streams and persistent teams with guardrails and regular review, rather than funding individual projects.`, ko: `개별 프로젝트가 아니라 가치 흐름과 지속 팀에 펀딩하고, 가드레일과 정기 검토로 거버넌스를 운영하는 방식입니다.` } },
    { en: `SAFe (Scaled Agile Framework)`, ko: `SAFe(스케일드 애자일 프레임워크)`, definition: { en: `A prescriptive framework for coordinating many agile teams, with portfolio, value stream and team levels.`, ko: `포트폴리오, 가치 흐름, 팀 수준으로 구성되어 다수의 애자일 팀을 조율하는 규범적 프레임워크입니다.` } },
    { en: `LeSS (Large-Scale Scrum)`, ko: `LeSS(대규모 스크럼)`, definition: { en: `A scaling approach that applies Scrum to many teams working from one backlog, with fewer roles and layers.`, ko: `하나의 백로그를 바탕으로 여러 팀에 스크럼을 적용하며, 역할과 계층을 줄이는 스케일링 접근법입니다.` } },
    { en: `Disciplined Agile`, ko: `디서플린드 애자일(DA)`, definition: { en: `A toolkit of process choices that lets teams tailor their way of working to context.`, ko: `팀이 맥락에 맞게 일하는 방식을 조정할 수 있도록 프로세스 선택지를 모아 놓은 툴킷입니다.` } },
    { en: `Change advisory board (CAB)`, ko: `변경자문위원회(CAB)`, definition: { en: `A forum that reviews and approves higher-risk changes to production systems under IT service management practice.`, ko: `IT 서비스 관리 관행에서 운영 시스템에 대한 고위험 변경을 검토하고 승인하는 협의체입니다.` } },
    { en: `Standard change`, ko: `표준 변경`, definition: { en: `A low-risk, repeatable change that is pre-approved against agreed criteria, so it needs no individual approval.`, ko: `합의된 기준에 따라 사전 승인된 저위험 반복 변경으로, 건별 승인이 필요하지 않습니다.` } },
    { en: `Segregation of duties`, ko: `직무 분리`, definition: { en: `A control principle that no single person should be able to both create and approve a sensitive change.`, ko: `한 사람이 민감한 변경을 만들고 승인까지 모두 할 수 없어야 한다는 통제 원칙입니다.` } },
    { en: `DORA metrics`, ko: `DORA 지표`, definition: { en: `Four delivery measures (deployment frequency, lead time for changes, change failure rate, time to restore) from the DevOps Research and Assessment programme.`, ko: `DevOps Research and Assessment 프로그램에서 나온 네 가지 delivery 지표(배포 빈도, 변경 리드타임, 변경 실패율, 복구 시간)입니다.` } },
    { en: `Model risk management (MRM)`, ko: `모델 리스크 관리(MRM)`, definition: { en: `The governance, validation and monitoring of models used for decisions, set out in PRA SS1/23 for UK banks and building societies with internal-model approval.`, ko: `의사결정에 쓰이는 모델의 거버넌스, 검증, 모니터링으로, 내부 모델 승인을 받은 영국 은행·주택금융조합에는 PRA SS1/23에 규정되어 있습니다.` } },
    { en: `Agile in name only`, ko: `무늬만 애자일`, definition: { en: `An organisation that adopts agile titles and ceremonies without changing decision rights, funding or delivery outcomes.`, ko: `의사결정권, 펀딩, delivery 성과는 바꾸지 않고 애자일 직함과 의식만 도입한 조직입니다.` } },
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
