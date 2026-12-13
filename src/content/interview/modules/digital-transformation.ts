import type { PrepModule } from '../schema';

export const MODULE: PrepModule = {
  slug: 'digital-transformation',
  kind: 'specialism',
  title: { en: 'Digital transformation', ko: '디지털 트랜스포메이션' },
  summary: {
    en: 'Value-led roadmaps, journey redesign, product operating models, legacy options, adoption and benefits tracking, and why programmes stall.',
    ko: '가치 중심 로드맵, 고객 여정 재설계, 프로덕트 운영 모델, 레거시 옵션, 도입과 효익 추적, 그리고 프로그램이 정체되는 이유를 다룹니다.',
  },
  seo: {
    title: { en: 'Digital transformation consulting interview prep', ko: '디지털 트랜스포메이션 컨설팅 면접 대비 가이드' },
    description: {
      en: 'Prepare for digital transformation interviews: value-led roadmaps, legacy options, adoption and benefits tracking, with two worked cases and 18 questions.',
      ko: '가치 중심 로드맵, 레거시 옵션, 도입과 효익 추적을 실전 케이스 2개와 연습 문제 18개로 준비하는 디지털 컨설팅 면접 가이드입니다.',
    },
  },
  updated: '2026-12',
  overview: {
    en: 'Digital transformation is a change in how an organisation creates value, using technology, data and new ways of working. It is not the same as an IT project. Consulting work in this area usually means choosing what to do first, redesigning the way customers and colleagues get things done, and then making sure the benefits arrive. This module covers value-led roadmaps, customer journeys, the move from projects to product teams, legacy modernisation options, data, adoption, benefits tracking and the early signs of a programme in trouble.',
    ko: '디지털 트랜스포메이션은 기술, 데이터, 새로운 업무 방식을 활용해 조직이 가치를 만드는 방식을 바꾸는 일이며 IT 프로젝트와는 다릅니다. 이 분야의 컨설팅은 대개 무엇을 먼저 할지 정하고, 고객과 직원이 일을 처리하는 방식을 재설계하며, 효익이 실제로 실현되도록 관리하는 일을 뜻합니다. 이 모듈은 가치 중심 로드맵, 고객 여정, 프로젝트에서 프로덕트 팀으로의 전환, 레거시 현대화 옵션, 데이터, 도입(adoption), 효익 추적, 어려움에 빠진 프로그램의 초기 신호를 다룹니다.',
  },
  interviewersTest: [
    { en: 'Can you explain digital transformation as a business change with a measurable outcome, not as a technology list?', ko: '디지털 트랜스포메이션을 기술 목록이 아니라 측정 가능한 성과가 있는 비즈니스 변화로 설명할 수 있는가?' },
    { en: 'Can you build a roadmap from value and feasibility, size each item with simple maths, and defend the order?', ko: '가치와 실현 가능성을 기준으로 로드맵을 만들고, 각 항목을 간단한 계산으로 추정하며, 순서를 논리적으로 방어할 수 있는가?' },
    { en: 'Do you know the main legacy modernisation options and can you match each to a situation, with the trade-offs?', ko: '주요 레거시 현대화 옵션을 알고, 상황에 맞게 옵션을 고르고 장단점을 설명할 수 있는가?' },
    { en: 'Do you treat adoption and benefits tracking as the main work, not an afterthought?', ko: '도입과 효익 추적을 사후 과제가 아닌 핵심 업무로 다루는가?' },
    { en: 'Can you read a programme dashboard, find what is really going wrong and recommend a clear next step?', ko: '프로그램 대시보드를 읽고 실제로 무엇이 잘못되고 있는지 찾아 명확한 다음 단계를 권고할 수 있는가?' },
    { en: 'Can you challenge a sponsor politely when the evidence points the other way?', ko: '근거가 반대 방향을 가리킬 때 스폰서에게 정중하게 이견을 제기할 수 있는가?' },
  ],
  knowledge: [
    {
      id: 'what-it-means',
      heading: { en: 'What digital transformation means beyond IT projects', ko: 'IT 프로젝트를 넘어선 디지털 트랜스포메이션의 의미' },
      body: `Digital transformation means changing what an organisation offers, how it serves customers and how it runs, with technology and data as the means. The test is simple: if the customer, the colleague or the cost base would look the same after the programme, it was an IT project, not a transformation.

Three layers help in an interview.

- The customer layer: new or better products, journeys and channels. Example: a UK insurer lets customers report a claim with photos in ten minutes.
- The operations layer: how work gets done, including process, data, automation and roles. Example: the same insurer settles simple claims without a human touching them.
- The business model layer: what the firm sells and how it earns. Example: a retailer opens its stock system to third-party sellers. This layer is the rarest and the riskiest.

Most client work sits in the first two layers. Be clear which layer a client is really in, because each needs different leaders, funding and measures.

Interviewers also listen for the difference between digitising and transforming. Digitising turns a paper form into a web form. Transforming asks whether the form is needed at all. A strong candidate says that automating a poor process makes the poor process faster.

Finally, say what the programme is for. Good answers name one or two outcomes in numbers: cost to serve down 15%, online sales share up from 20% to 30%, or time to launch a product cut from nine months to three. Technology choices follow from the outcome. Weak answers start with the platform.`,
      summaryKo: '디지털 트랜스포메이션은 기술과 데이터를 수단으로 조직이 제공하는 것, 고객을 대하는 방식, 운영 방식을 바꾸는 일입니다. 프로그램 후에도 고객, 직원, 비용 구조가 그대로라면 변화이 아닌 IT 프로젝트였다는 것이 간단한 기준이며, 고객·직원·운영의 세 층위로 설명하십시오.',
    },
    {
      id: 'value-led-roadmaps',
      heading: { en: 'Value-led roadmaps: outcomes, value pools and sequencing', ko: '가치 중심 로드맵: 성과, 가치 풀, 순서 정하기' },
      body: `A value-led roadmap starts from business outcomes, not from a list of systems. The order of work is outcome, then value pool, then initiative, then enabler.

Start with the outcome the board cares about: grow revenue, cut cost, reduce risk or improve service. Then find the value pools, the places where money is made or lost. Examples are lapses at renewal, calls to a contact centre, stock that does not sell, or manual rework in finance. Size each pool roughly. A pool of £2m is rarely worth a transformation; a pool of £40m may be.

Next, list initiatives that could capture each pool, and size the share each could win. Use simple maths: volume, times the share affected, times the value per unit. Then judge feasibility with four questions.

- Can the technology be delivered in a reasonable time?
- Does the organisation have the skills and capacity?
- Will customers and colleagues adopt the change?
- What does it depend on, such as data, a platform or a contract?

Sequence by value and feasibility, but also by dependency. An item with modest value may come first because three others need it. Mix quick wins that fund the journey with a few larger bets, and keep a clear stop point for each.

Two traps matter. One is double counting: two initiatives that both claim the same lapsed customer. Check overlaps before adding up. The other is treating the roadmap as fixed. A good roadmap commits to the next six months, plans the next year and keeps the rest as options, then re-ranks every quarter using evidence from what has shipped.`,
      summaryKo: '가치 중심 로드맵은 시스템 목록이 아니라 성과(outcome)에서 출발하여 가치 풀, 이니셔티브, 이네이블러 순으로 진행합니다. 가치와 실현 가능성으로 순위를 정하고 의존성으로 순서를 조정하십시오.',
    },
    {
      id: 'customer-journey-redesign',
      heading: { en: 'Customer journey redesign', ko: '고객 여정 재설계' },
      body: `A customer journey is the full path a customer follows to get something done, such as buying a policy, moving house or resolving a complaint. Redesigning it means looking at the whole path across channels and teams, not at one screen.

Pick journeys by value and pain. Value is how many customers use the journey and what it costs or earns. Pain shows up in repeat contacts, drop-off rates, complaints and low satisfaction scores. A journey with high volume and high pain comes first.

Then work in four steps.

- Map what happens today from the customer's side, including the phone calls and letters that sit behind the app.
- Find the moments that matter: where customers drop out, call for help or repeat themselves.
- Redesign the end-to-end flow, and decide what to remove, what to automate and what a person should still do.
- Test with real customers early, and measure before and after.

The most common failure is redesigning the front end while the back office stays the same. A smooth app that still sends a form to a team who key it into a second system saves nothing. Another is optimising a step instead of the outcome, for example cutting call length when the real aim is to stop customers needing to call.

Measure journeys with a small set: completion rate, time to complete, share handled without human help, repeat contact within seven days, and satisfaction. Pair a customer measure with a cost measure so the redesign does not trade one for the other.`,
      summaryKo: '고객 여정은 고객이 목적을 이루기 위해 거치는 전체 경로이며, 재설계는 한 화면이 아니라 채널과 팀을 가로지르는 전체 경로를 보는 일입니다. 가치(이용 규모, 비용·수익)와 불편(재문의, 이탈, 불만)을 기준으로 여정을 고르십시오.',
    },
    {
      id: 'project-to-product',
      heading: { en: 'From project to product operating model', ko: '프로젝트 모델에서 프로덕트 운영 모델로' },
      body: `In a project model, a business asks for a change, a temporary team delivers it, and the team disbands. Funding is per project, approved against a business case. In a product model, a standing team owns a product or service, such as the mobile app or the claims journey, and keeps improving it. Funding is for the team, reviewed on outcomes.

The product model suits work that never really finishes. Customer journeys and digital channels change every month, so a team that stays together learns faster and keeps knowledge. Projects suit one-off work with a clear end, such as a regulatory deadline or a data centre exit.

What changes in practice:

- A product team has a single accountable owner, usually from the business, and holds the skills it needs: design, engineering, data, and a business lead.
- Funding moves from annual project bids to a steady budget per team, with a quarterly review of outcomes.
- The backlog is ordered by value, and the owner can say no.
- Measures shift from delivered on time and on budget to customer and business outcomes.

Be honest about limits. Product teams need clear boundaries, or they step on each other. Shared platforms, such as identity or payments, need their own teams. Finance may need to change how it capitalises costs and tracks spend. Leaders used to approving projects must accept less certainty about exact scope, in exchange for more certainty about outcomes.

A common mistake is renaming project teams as product teams without changing funding or ownership. Look for whether the team survives the end of a release, and whether it can change its own plan.`,
      summaryKo: '프로젝트 모델은 임시 팀이 정해진 범위를 만들고 해산하지만, 프로덕트 모델은 상설 팀이 제품을 소유하고 성과를 기준으로 계속 개선하며 팀 단위로 자금을 지원받습니다. 끝이 없는 업무에는 프로덕트 모델이 적합합니다.',
    },
    {
      id: 'legacy-modernisation',
      heading: { en: 'Legacy modernisation options and trade-offs', ko: '레거시 현대화 옵션과 장단점' },
      body: `Legacy systems are older platforms that still run important work but are costly, risky or slow to change. There is rarely one right answer for a whole estate. Analysts and cloud providers publish lists of options, from five to seven items long. A useful set of five is below.

- Rehost: move the application as it is to new infrastructure, often the cloud. It is quick and cheap, and it carries the old problems with it. It fits when the data centre exit has a deadline.
- Replatform: move it with small changes, such as a managed database. It gives some saving for modest effort, but the design stays old.
- Refactor: change the code or architecture so the system fits the new environment and can change faster. It costs more and takes longer, and it fits systems that are valuable and that you want to keep changing.
- Replace: buy or build something new. It gives the largest gain and the largest risk, with data migration and retraining as the hard parts.
- Retire: switch it off. This is often the best option and the most neglected, because nobody wants to own the decision.

To choose, ask four questions for each system. How valuable is it to the business? How much does it constrain change? What is the risk of leaving it? What does it connect to? Value high and constraint high points to refactor or replace. Value low points to retire or rehost.

Big-bang replacement is the riskiest route. Prefer a staged approach: wrap the old system with interfaces, move one product or customer group at a time, and switch off old parts as you go. Count the cost of running two systems in parallel in the business case.`,
      summaryKo: '레거시 시스템은 중요한 업무를 처리하지만 비용이 크고 위험하며 변경이 느린 기존 플랫폼입니다. 전체 시스템 군에 맞는 정답은 하나가 아니므로, 재호스팅·재플랫폼·리팩터·교체·폐기 옵션을 시스템별로 가치, 변경 제약, 방치 위험, 연결 관계에 따라 고르십시오.',
    },
    {
      id: 'data-as-enabler',
      heading: { en: 'Data as an enabler', ko: '이네이블러로서의 데이터' },
      body: `Almost every digital use case depends on data being available, accurate and owned. Personalised offers, automated decisions and good dashboards all fail when the data underneath is wrong, late or locked in one system.

Start from use cases, not from a data lake. Pick the three to five decisions or journeys that most need data, and work back to the data each needs. Then check each source on five points: is it complete, is it accurate, is it timely, can it be joined to other data, and does someone own it?

Four enablers come up again and again.

- Ownership: a named person accountable for each important data set, usually in the business.
- Definitions: one agreed meaning for terms such as active customer or claim. Teams that disagree on definitions will disagree on benefits.
- Access: a platform that lets teams find and use data safely, with controls on who sees what.
- Quality checks built into the process at the point of entry, not cleaned afterwards.

In the UK, personal data must be handled within data protection law. An interview answer need not quote articles, but it should say that legal basis, consent and retention are designed in early. This is a design constraint, not a late sign-off.

A warning on sequence. Building a large central platform before any use case is ready is a common reason for a long programme with no benefits. Build the minimum data foundation that the first use case needs, show the value, then widen.`,
      summaryKo: '거의 모든 디지털 활용 사례는 데이터가 확보되고 정확하며 책임자가 있어야 가능합니다. 데이터 레이크가 아니라 활용 사례에서 출발해 필요한 데이터를 역으로 추적하고, 각 소스의 완전성·정확성 등을 점검하십시오.',
    },
    {
      id: 'change-and-adoption',
      heading: { en: 'Change management and adoption: why technology is the easy part', ko: '변화 관리와 도입: 기술이 쉬운 부분인 이유' },
      body: `Technology usually ships. What fails is use. A new tool that colleagues work around, or a new app that customers ignore, delivers nothing, however well it was built. Benefits only appear when behaviour changes, so adoption is the main work.

Think about adoption in four groups: customers, front-line colleagues, middle managers and senior leaders. Each has a different reason to resist or support.

- Customers adopt what is easier than the old way. If the old way still works, many will keep it. Decide whether to nudge, incentivise or close the old route.
- Front-line colleagues adopt what makes their day easier and what their manager checks. Involve them in design; they know where the real problems are.
- Middle managers decide the outcome. If their targets and routines do not change, the new tool will not either.
- Senior leaders must use the new data in real decisions. If they still ask for the old report, everyone notices.

Practical steps: name the behaviour change you need, in plain words, for each group; remove the old way when the new way is ready; put adoption measures on the same dashboard as delivery measures; train close to go-live and again a month later; and keep support nearby for the first weeks.

Models such as ADKAR or Kotter's eight steps give a checklist, and they are useful for planning. They do not replace asking people what would make them change.

Measure active use, not logins or training completion. Thirty per cent of trained staff using a tool each week is the real figure, whatever the training record says.`,
      summaryKo: '기술은 대개 출시되지만 실패하는 것은 사용입니다. 행동이 바뀌어야 효익이 생기므로 도입이 핵심 업무이며, 고객, 일선 직원, 중간 관리자, 경영진의 네 집단을 나누어 각각의 저항과 지지 이유를 살펴야 합니다.',
    },
    {
      id: 'benefits-realisation',
      heading: { en: 'Benefits realisation and tracking', ko: '효익 실현과 추적' },
      body: `Benefits realisation means making sure the value in the business case is delivered, and can be shown. It is often treated as a reporting task. It should be a management discipline with named owners.

A benefit is a measurable improvement that matters to the business, such as lower cost per claim. Each benefit needs five things: a clear definition, a baseline, a target with a date, an owner in the business (not the programme) and a way to measure it that finance accepts. Finance should sign the method before the programme starts, not after.

Use leading and lagging indicators together.

- Lagging indicators show the result: cost per claim, revenue, retention. They arrive late, often months after go-live, and many things affect them.
- Leading indicators show whether the result is on its way: share of claims reported digitally, active users per week, calls per hundred customers. They arrive early and are easier to act on.

Link them with a benefits dependency network, which traces each financial benefit back through business changes to the enabling technology. If a leading indicator is behind, you know which change to chase.

Watch for four problems. First, benefits counted in the programme but never taken out of a budget, so no cash is saved. Second, double counting between initiatives. Third, benefits that depend on a decision nobody has made, such as closing a team. Fourth, tracking that stops at go-live, long before the benefits peak.

Report benefits at the same forum and frequency as cost and time, and release funding in stages against evidence.`,
      summaryKo: '효익 실현은 비즈니스 케이스의 가치가 실제로 창출되고 입증되게 하는 일이며, 보고 업무가 아니라 담당자가 있는 관리 활동이어야 합니다. 각 효익에는 정의, 기준선, 기한 있는 목표, 사업 부문의 책임자, 측정 방법이 필요합니다.',
    },
    {
      id: 'why-programmes-fail',
      heading: { en: 'Why transformations fail, and how to spot it early', ko: '트랜스포메이션이 실패하는 이유와 조기에 알아채는 법' },
      body: `Most transformations that disappoint fail for ordinary reasons, and the warning signs show up within months. Technology risk is real, but it is rarely the main cause.

The usual causes are these.

- Unclear outcomes: the programme is described by what it will build, so nobody can say when it has succeeded.
- No business ownership: the programme sits in IT, and the business treats it as something done to them.
- Scope and ambition outrun capacity: too many initiatives start at once, and the best people are shared across all of them.
- Adoption is assumed: nobody owns the change in how people work.
- Optimism in the plan: estimates are not tested against past delivery, and bad news is slow to travel upward.
- Leadership churn or competing priorities, so decisions stall.

Early warning signs are visible in the data if you ask for the right data.

- Milestones are met, but benefits are not: the plan is being followed and the value is not arriving.
- Spend is ahead of delivery, or the forecast to complete rises each month.
- Status reports are green while stakeholders talk about problems.
- Usage of what has shipped is low.
- Key people leave, or decisions wait in a queue for weeks.

When you diagnose a stalled programme, start by checking whether the original case still stands, then separate delivery problems from adoption problems from ownership problems. The remedy follows the cause. A reset with fewer initiatives, a clear owner and funded adoption often beats a longer timeline.`,
      summaryKo: '실망스러운 트랜스포메이션은 대부분 평범한 이유로 실패하며 경고 신호는 몇 달 안에 나타납니다. 불분명한 성과, 사업 부문의 책임 부재, 범위와 야망의 과잉 등이 주요 원인이며 기술 위험은 주된 원인이 아닌 경우가 많습니다.',
    },
  ],
  frameworks: [
    {
      id: 'value-feasibility-matrix',
      name: { en: 'Value and feasibility matrix', ko: '가치-실현 가능성 매트릭스' },
      whatItIs: `A two-by-two grid that plots each candidate initiative by the value it could capture and how feasible it is to deliver. It is a general prioritisation tool, not a single published model. The top-right box is first in line.`,
      howToUse: `Size the value in pounds a year with simple maths, then score feasibility using delivery risk, capacity, adoption and dependencies. Say it aloud: "I would rank these by risk-adjusted value per pound spent, then check dependencies before fixing the order." Example: a self-serve claims tool worth £6m a year with 80% confidence beats a pricing platform worth £5m with 50% confidence.`,
      whenNotToUse: `Do not use it when initiatives depend on each other, because a low-value enabler may need to come first. Do not use it when value cannot be sized even roughly. In those cases, map the dependencies first, or run a small test to get a number.`,
      summaryKo: '각 후보 이니셔티브를 가치와 실현 가능성으로 배치하는 2x2 표로, 하나의 공식 모델이 아니라 일반적인 우선순위 도구입니다. 오른쪽 위 칸이 우선이며, 위험 조정 가치와 의존성도 함께 확인하십시오.',
    },
    {
      id: 'modernisation-options',
      name: { en: 'The modernisation options (rehost, replatform, refactor, replace, retire)', ko: '현대화 옵션(재호스팅, 재플랫폼, 리팩터, 교체, 폐기)' },
      whatItIs: `A checklist of ways to deal with an existing application, popularised by analysts and cloud providers. The lists vary in length and names. Each option sits on a scale of effort, benefit and risk.`,
      howToUse: `Take each system in turn and choose with four tests: business value, constraint on change, risk of leaving it, and connections. Say: "For this billing system I would replatform now, because the deadline is the data centre exit, and revisit refactoring once the exit is done." Always say what you are giving up.`,
      whenNotToUse: `Do not apply it system by system when the real problem is a shared process or data model; changing one application then moves the problem. Look at the end-to-end flow first. Do not use it for deciding what the business should do, only for how to treat what already exists.`,
      summaryKo: '기존 애플리케이션을 처리하는 방법의 체크리스트로, 분석 기관과 클라우드 업체가 널리 알렸으며 목록의 길이와 이름은 다양합니다. 시스템마다 네 가지 기준으로 하나를 고르십시오.',
    },
    {
      id: 'journey-map',
      name: { en: 'Customer journey map', ko: '고객 여정 지도' },
      whatItIs: `A picture of the steps a customer takes to reach a goal, with what they do, think and feel at each step, and the teams and systems behind it. It makes pain points and hand-offs visible.`,
      howToUse: `Choose one journey, list the stages, mark where customers drop out or contact the firm again, and attach a number to each pain point. Example: "Of 100 people who start a quote, 35 leave at the address step, so I would fix that before the payment page."`,
      whenNotToUse: `Do not use it for decisions that are mainly about cost or the internal process with no customer step, such as month-end close. Use a process map or time-and-motion data instead. Avoid drawing the map from the firm's point of view only; it needs customer evidence.`,
      summaryKo: '고객이 목표에 이르는 단계와 각 단계에서의 행동, 생각, 감정, 그리고 뒤에 있는 팀과 시스템을 한 장에 보여 주는 도구입니다. 하나의 여정을 골라 이탈 지점마다 숫자를 붙이십시오.',
    },
    {
      id: 'benefits-dependency-network',
      name: { en: 'Benefits dependency network', ko: '효익 의존 네트워크' },
      whatItIs: `A diagram from John Ward and Elizabeth Daniel's work on benefits management. It links the enabling technology to the business changes it needs, then to the benefits and the overall objective. Each link has an owner.`,
      howToUse: `Work from right to left: start with the objective, name the benefits, then ask which changes in behaviour or process produce each benefit and which enablers those changes need. Use it to choose leading indicators. Example: lower cost per claim depends on more digital reports, which depends on the app and on call agents steering callers to it.`,
      whenNotToUse: `Do not draw one for a small or well-understood change; a one-line benefit and owner is enough. Do not use it as a substitute for the numbers. A tidy network with no baseline or target proves nothing.`,
      summaryKo: '존 워드(John Ward)와 엘리자베스 대니얼(Elizabeth Daniel)의 효익 관리 연구에서 나온 도표로, 이네이블러 기술에서 필요한 비즈니스 변화, 효익, 목표까지를 연결하고 각 연결에 책임자를 둡니다. 오른쪽에서 왼쪽으로 작업하십시오.',
    },
    {
      id: 'adkar',
      name: { en: 'ADKAR', ko: 'ADKAR' },
      whatItIs: `A change model from Jeff Hiatt and Prosci that looks at one person's change in five steps: Awareness, Desire, Knowledge, Ability and Reinforcement. It helps find where individuals or groups are stuck.`,
      howToUse: `Ask which step is the weak one for each group. Example: if branch staff know about the new tool but do not use it, the gap is probably Desire or Ability, so training alone will not fix it. Match the action to the gap.`,
      whenNotToUse: `Do not use it when the blocker is structural, such as targets that reward the old behaviour or a manager who has not agreed to the change. Fix incentives and ownership first. It also says little about the politics between leaders.`,
      summaryKo: '제프 히아트(Jeff Hiatt)와 Prosci의 변화 모델로, 한 사람의 변화를 인지, 열망, 지식, 능력, 강화의 다섯 단계로 봅니다. 집단별로 어느 단계가 약한지 찾아 맞는 조치를 취하십시오.',
    },
    {
      id: 'three-horizons',
      name: { en: 'Three horizons', ko: '세 가지 지평(Three Horizons)' },
      whatItIs: `A growth planning model from Baghai, Coley and White, who wrote while at McKinsey. It splits activity into defending today's core, building emerging businesses and planting options for the future.`,
      howToUse: `Use it to balance a portfolio: some work that improves the core now, some that builds the next engine, and a few small options. Example: a retailer funds store systems for horizon one, a marketplace for horizon two, and a small pilot in a new service for horizon three.`,
      whenNotToUse: `Do not use it for detailed sequencing inside one programme; it is too coarse. Do not use it when the client needs to fix the core before anything else, because it can give permission to start exciting side projects.`,
      summaryKo: '바그하이(Baghai), 콜리(Coley), 화이트(White)가 맥킨지 재직 중 제시한 성장 계획 모델로, 현재의 핵심 방어, 신사업 육성, 미래 옵션 확보로 활동을 나눕니다. 포트폴리오의 균형을 잡는 데 쓰십시오.',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: { en: 'A UK insurer prioritises its digital roadmap', ko: '영국 보험사의 디지털 로드맵 우선순위 정하기' },
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 25,
      summaryKo: '지원자 주도형 케이스입니다. 보험 계약 200만 건, 보험료 약 10억 파운드인 영국 보험사의 3년간 2,000만 파운드 예산을 가치와 실현 가능성으로 평가해, 클레임 디지털화, 견적-가입 전환, 온라인 갱신 세 건에 1,500만 파운드를 먼저 투입하고 코어 시스템 교체는 보류하도록 권고합니다.',
      stages: [
        {
          kind: 'prompt',
          heading: { en: 'The brief', ko: '브리프' },
          interviewer: `Our client is a UK home and motor insurer with 2.0m policies and about £1.0bn in annual premiums. The board has approved £20m over three years for digital change. The IT team has a long wish list. The chief executive asks: what should we do, and in what order?`,
          candidate: `Thank you. Let me check I have understood. The client is a UK insurer with 2.0m policies and £1.0bn of premium, there is £20m over three years, and I need to recommend which digital initiatives to fund and in what order. Before I structure, I would like to ask a few questions, and then take a minute to organise my thoughts.`,
          notes: `Repeating the brief in one sentence shows you listened and gives the interviewer a chance to correct you. Weak candidates start listing technologies.`,
        },
        {
          kind: 'clarify',
          heading: { en: 'Clarifying questions', ko: '명확화 질문' },
          interviewer: `Go ahead. (If asked: the board wants payback inside three years. The priorities are lower cost and better retention. Customers are mostly online for quotes and by phone for claims. The IT estate is old but stable. The wish list has been cut down to five items, shown shortly.)`,
          candidate: `Three questions. First, what is the objective: cost, growth or both? Second, is the £20m a hard cap, and is there any room to reinvest early savings? Third, do we have estimates of value and cost for the shortlist? If not, I will build rough ones. I will assume that "value" means annual profit contribution once the change is fully in place.`,
          notes: `The strongest question is about reinvesting savings, because it affects sequencing. Say your assumptions aloud so the interviewer can correct them.`,
        },
        {
          kind: 'structure',
          heading: { en: 'Structure', ko: '구조' },
          interviewer: `We have rough numbers. How would you go about choosing?`,
          candidate: `I would rank each initiative on four things. One: value, the profit it adds each year at full run-rate. Two: cost, the one-off spend to get there. Three: confidence, meaning how likely we are to deliver the value, given technology, skills and customer take-up. Four: dependencies, because some items need others first. Then I would pick the set that fits inside £20m, put the quickest payback first, and keep a reserve for the larger bet. May I see the shortlist?`,
          notes: `A short, clear list of criteria that you will actually use. Do not recite a named framework you will not apply.`,
        },
        {
          kind: 'exhibit',
          heading: { en: 'The shortlist', ko: '후보 목록' },
          interviewer: `Here is the shortlist, with the inputs the client's team has given us. What do you notice?`,
          candidate: `Four of the five can be sized, and the fifth, the core system replacement, costs £45m, more than twice the whole budget, so it cannot be funded from this envelope. I would keep it as a later decision. For the other four, the value drivers are all volume times a change times a value per unit, so I can calculate each. I also notice that the pricing item has the lowest confidence and needs a data platform. Let me work out the numbers.`,
          exhibit: {
            title: { en: 'Digital shortlist: inputs', ko: '디지털 후보 목록: 입력값' },
            headers: ['Initiative', 'What changes', 'Key inputs', 'One-off cost', 'Delivery confidence'],
            rows: [
              ['A. Digital claims notification', 'Claims reported online without a phone call', '400,000 claims a year; 50% shift online; £30 saved per claim', '£8m', '80%'],
              ['B. Online renewal and retention', 'Fewer customers lapse at renewal', '2.0m policies; 20% lapse today; lapses cut by 10% (to 18%); £75 profit per retained policy', '£4m', '70%'],
              ['C. Pricing and data platform', 'Better risk selection and pricing', '£1.0bn premium; loss ratio better by 0.5 percentage points', '£10m', '50%'],
              ['D. Quote-to-buy conversion', 'More quotes become sales', '3.0m quotes a year; conversion up 1 percentage point; £75 profit per new policy', '£3m', '70%'],
              ['E. Core policy system replacement', 'Lower run cost and faster change', 'Value not yet sized', '£45m', '40%'],
            ],
            note: 'Illustrative figures for a fictional insurer.',
          },
        },
        {
          kind: 'maths',
          heading: { en: 'Size and rank the options', ko: '옵션 규모 산정과 순위 매기기' },
          interviewer: `Please work out annual value for A to D, adjust for confidence, and rank them by payback.`,
          candidate: `A: 400,000 claims, half move online, so 200,000 claims at £30 each, which is £6.0m a year. B: lapses are 20% of 2.0m, so 400,000; cutting them by 10% saves 40,000 policies, at £75 each, which is £3.0m. C: 0.5% of £1.0bn is £5.0m. D: 1% of 3.0m quotes is 30,000 extra sales at £75, which is £2.25m. Now confidence. A is £4.8m, B is £2.1m, C is £2.5m and D is about £1.6m. Payback, meaning cost divided by risk-adjusted value: A is 1.7 years, B and D are both about 1.9 years, and C is 4.0 years. So A, then B and D, and C is the weak one on payback.`,
          working: [
            'A: 400,000 claims × 50% = 200,000 claims; 200,000 × £30 = £6.0m a year',
            'B: 2,000,000 × 20% = 400,000 lapses; 400,000 × 10% = 40,000 policies kept; 40,000 × £75 = £3.0m a year',
            'C: £1,000m × 0.5% = £5.0m a year',
            'D: 3,000,000 × 1% = 30,000 extra sales; 30,000 × £75 = £2.25m a year',
            'Risk-adjusted value = value × confidence: A 6.0 × 0.8 = £4.8m; B 3.0 × 0.7 = £2.1m; C 5.0 × 0.5 = £2.5m; D 2.25 × 0.7 = £1.575m',
            'Payback in years = cost ÷ risk-adjusted value: A 8 ÷ 4.8 = 1.67; B 4 ÷ 2.1 = 1.90; C 10 ÷ 2.5 = 4.00; D 3 ÷ 1.575 = 1.90',
            'A + B + D: cost 8 + 4 + 3 = £15m; risk-adjusted value 4.8 + 2.1 + 1.575 = £8.475m a year; payback 15 ÷ 8.475 = 1.77 years',
            'Rounding: payback figures rounded to one decimal place in speech; values are exact',
          ],
          notes: `Say each step aloud and round only at the end. A strong candidate also flags that these are full run-rate values, so the first year will be lower, and that B and D may overlap if the same customers are counted twice.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: 'Dependencies and risks', ko: '의존성과 리스크' },
          interviewer: `Fine. What would stop this plan working, and how would it change the order?`,
          candidate: `Four things. One, double counting: B and D both use customer accounts and both claim customers who might have stayed anyway, so I would haircut the total and agree the method with finance. Two, adoption: A only saves £6m if half of claimants choose the digital route, so call agents must steer callers to it, and we should track the share each week. Three, dependency: B needs a good customer log-in, which D would build, so D should come before B. Four, C needs data we may not have. Its payback is poor, but it is the largest strategic option, so I would spend a small part of the budget on the data foundation and a test, rather than the full £10m.`,
          notes: `Naming a dependency that changes the order is what separates this from a ranking exercise.`,
        },
        {
          kind: 'analysis',
          heading: { en: 'Fit to the budget and the order', ko: '예산 적합성과 순서' },
          interviewer: `So what does the £20m buy, and in what order?`,
          candidate: `A, B and D cost £15m in total, leaving £5m. I would start A and D together in year one: both are independent and have the quickest payback. B follows in year two, once the log-in from D exists. The £5m would go to data foundations and a pricing test, not the full platform. If A hits its adoption target, its risk-adjusted £4.8m a year starts to fund the remaining part of C from year two. The core replacement stays off the list for now, and I would ask IT to propose staged options for it, for example retiring the oldest products first.`,
          notes: `Using early benefits to fund a later step is a good answer to the question about reinvesting savings. Check that the order respects both payback and dependency.`,
        },
        {
          kind: 'synthesis',
          heading: { en: 'Recommendation', ko: '권고안' },
          interviewer: `Give me your recommendation as if I were the chief executive.`,
          candidate: `I recommend funding three initiatives now: digital claims, quote-to-buy conversion and online renewals, for £15m in total. Together they are worth about £8.5m a year after allowing for the chance of falling short, and they pay back in under two years. Start claims and conversion in year one and renewals in year two, because renewals need the customer log-in from conversion. Hold the remaining £5m for data foundations and a small pricing test, and release more only if claims adoption reaches 50%. Do not fund the £45m core replacement from this budget. Main risks are customer and agent take-up, double counting, and data quality. I would track weekly the share of claims reported digitally as the first warning.`,
          notes: `Answer first, then the reasons, then risks and next steps. Under a minute when spoken.`,
        },
      ],
    },
    {
      id: 'case-2',
      title: { en: 'A stalled retail transformation programme', ko: '정체된 리테일 트랜스포메이션 프로그램' },
      format: 'interviewer-led',
      level: 'senior-consultant',
      minutes: 20,
      summaryKo: '면접관 주도형 케이스입니다. 매장 240개의 영국 홈 인테리어 리테일러의 6,000만 파운드 프로그램이 정체된 원인을 분석해, 신규 매장 시스템의 미사용과 사업 부문의 책임 부재를 찾아내고, 리셋을 권고합니다.',
      stages: [
        {
          kind: 'prompt',
          heading: { en: 'The brief', ko: '브리프' },
          interviewer: `A UK home-improvement retailer has 240 stores and about £1.8bn in sales. Twelve months ago it launched a three-year, £60m digital programme with two parts: a new stock and ordering system for stores, and a new online platform. The board is unhappy. You have been asked to find out what is wrong. How would you approach it?`,
          candidate: `I would first check whether the original case for the programme still holds, then compare plan and actual on cost, delivery and benefits, and find which of those is furthest behind. Then I would separate the causes into three groups: delivery problems, adoption problems and ownership problems. I would look at hard data first, then interview the programme lead, a store manager and the finance partner. May I see the plan against actual figures?`,
          notes: `Interviewer-led cases are a series of questions. Answer each in turn, openly state your approach, and do not jump ahead.`,
        },
        {
          kind: 'exhibit',
          heading: { en: 'Plan against actual at month 12', ko: '12개월 차 계획 대비 실적' },
          interviewer: `Here is the month-12 summary from the programme office. What do you see?`,
          candidate: `Three things stand out. Spend is £6m over plan. Benefits are £1.5m against £6.0m, so we have a quarter of the planned benefit. And the usage figures are the weakest: only 45 of 120 planned stores are live on the new system, and in the stores where colleagues were trained, only 31% use it, against a plan of 70%. Online share is nearly on plan. So the online part looks broadly healthy, and the store system carries the problem. I would also note milestones are 11 of 18, so delivery is behind too, but the adoption gap looks larger.`,
          exhibit: {
            title: { en: 'Programme dashboard: plan against actual at month 12', ko: '프로그램 대시보드: 12개월 차 계획 대비 실적' },
            headers: ['Measure', 'Plan', 'Actual'],
            rows: [
              ['Programme spend to date', '£22m', '£28m'],
              ['Milestones delivered', '18', '11'],
              ['Benefits recognised, cumulative', '£6.0m', '£1.5m'],
              ['Stores live on new stock system', '120 of 240', '45 of 240'],
              ['Trained store colleagues using the system weekly', '70%', '31%'],
              ['Online orders on the new platform', '40%', '38%'],
              ['Programme status reported to the board', 'Green', 'Amber'],
            ],
            note: 'Illustrative figures for a fictional retailer.',
          },
          notes: `Good readings compare more than one line and point to the odd one out. Weak readings read the table row by row.`,
        },
        {
          kind: 'maths',
          heading: { en: 'What if nothing changes?', ko: '아무것도 바꾸지 않으면 어떻게 되는가?' },
          interviewer: `The programme office says it will catch up. Suppose spend and delivery continue at the current rate. What does the full programme cost, and what is the payback? Full planned benefits are £30m a year once the programme is complete.`,
          candidate: `Spend is running at 28 over 22, which is 1.27 times plan. On a £60m budget, the programme would cost about £76m. Benefits delivered are 1.5 over 6.0, which is 25% of plan. If that rate held, the run-rate would be 25% of £30m, which is £7.5m a year. So payback is £76m divided by £7.5m, about ten years, instead of the planned two. I would say this is an extrapolation, not a forecast, but it shows that continuing as we are does not work.`,
          working: [
            'Spend ratio: £28m ÷ £22m = 1.2727',
            'Forecast programme cost: £60m × 1.2727 = £76.4m',
            'Overrun on full programme: £76.4m − £60m = £16.4m',
            'Benefit delivery ratio: £1.5m ÷ £6.0m = 25%',
            'Run-rate benefit at 25% of plan: £30m × 25% = £7.5m a year',
            'Payback at that rate: £76.4m ÷ £7.5m = 10.2 years',
            'Planned payback: £60m ÷ £30m = 2.0 years',
            'Rounding: £76.4m and 10.2 years rounded to one decimal place at the end',
          ],
          notes: `Label an extrapolation as such. Do not claim precision the data cannot support.`,
        },
        {
          kind: 'brainstorm',
          heading: { en: 'Likely causes', ko: '유력한 원인' },
          interviewer: `Why do you think the store system is behind? Give me your hypotheses and how you would test each.`,
          candidate: `I have four. First, the system does not fit how stores work, so people go back to the old routine. I would test it by watching a store for a day, and by asking why the 69% do not use it. Second, store managers have no reason to change, because their targets did not change. I would check their objectives and bonus. Third, the rollout is too aggressive for the support available, with too few helpers per store at go-live. I would look at the support tickets and wait times. Fourth, the benefit assumptions were optimistic, so even full use would not give £30m. I would test by rebuilding the benefit from store data in two stores. I suspect the second and the first, because training was completed but use is low.`,
          notes: `Each hypothesis comes with a test. Naming your lead hypothesis, and why, is the mark of a strong answer.`,
        },
        {
          kind: 'analysis',
          heading: { en: 'The options', ko: '옵션' },
          interviewer: `Suppose you find that the system is workable, but store managers have not changed how they run stores, and the programme sits inside IT. What would you recommend?`,
          candidate: `I see three options: carry on as planned, stop, or reset. Carrying on repeats the problem and costs about £16m more. Stopping loses a system that works and the £28m spent. I recommend a reset. Make an operations director the owner of the benefits, with the IT lead owning delivery. Pause new store go-lives for about eight weeks, and fix adoption in the 45 stores first: change manager targets so that use is part of them, add on-site support for the first month, and remove the old routines. Restart the rollout only when active use in live stores reaches an agreed level, say 60%. Re-baseline the benefit case with finance on what the live stores really show.`,
          notes: `Compare the options before choosing. The recommendation changes ownership and incentives, not only the timeline.`,
        },
        {
          kind: 'synthesis',
          heading: { en: 'Summary for the board', ko: '이사회 보고용 요약' },
          interviewer: `Summarise for the board in under a minute.`,
          candidate: `The programme is behind mainly because the new store system is not being used, not because it does not work. Spend is 27% over plan, benefits are at 25% of plan, and if nothing changes the programme would cost about £76m and take about ten years to pay back. The cause is ownership and incentives: IT runs it, and store managers have not been asked to change. I recommend a reset: a business owner for benefits, an eight-week pause in new go-lives while we fix use in the 45 live stores, and a rollout gate based on active use, not training. We should also agree the benefit method with finance, and report adoption on the board dashboard next to cost. Next step: two store visits and a review of manager targets in the next two weeks.`,
          notes: `Conclusion, numbers, cause, recommendation, next step. Say what you do not yet know.`,
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q01',
      q: `What does digital transformation mean, and how is it different from an IT project?`,
      qKo: '디지털 트랜스포메이션은 무엇을 뜻하며, IT 프로젝트와는 어떻게 다릅니까?',
      level: 'consultant',
      answer: `Digital transformation is a change in how an organisation serves customers and runs its operations, using technology and data. An IT project delivers a system. A transformation delivers a business result, and the system is only one means to it.

I use a simple test. After the programme, would customers, colleagues or the cost base look different? If not, it was an IT project.

Three points follow. First, it needs business ownership, because the value comes from changed behaviour and changed processes. Second, it should start from a measurable outcome, such as cost to serve down 15%, rather than from a platform. Third, it usually touches several layers: the customer offer, the operations behind it and sometimes the business model.

For example, moving a paper claim form online is digitising. Redesigning the claim so that most simple claims settle in a day with no form at all is transformation.`,
      strongIncludes: [
        'Gives a clear test: does the business or customer outcome change?',
        'Names the outcome as a number',
        'Says business ownership matters',
        'Distinguishes digitising from redesigning',
      ],
      summaryKo: '디지털 트랜스포메이션은 기술과 데이터로 고객 응대와 운영 방식을 바꾸는 일이며, IT 프로젝트는 시스템을 납품하지만 트랜스포메이션은 비즈니스 성과를 냅니다. 프로그램 후 고객, 직원, 비용 구조가 달라지는지로 판단합니다.',
    },
    {
      id: 'q02',
      q: `A client has no digital strategy and a long wish list. How would you build a roadmap?`,
      qKo: '고객에게 디지털 전략은 없고 희망 사항 목록만 길다면, 로드맵을 어떻게 만들겠습니까?',
      level: 'consultant',
      answer: `I would start from outcomes, not from the wish list. First I would agree with the leadership what the business needs most: growth, cost, risk or service. Second, I would find the value pools that connect to that outcome, such as lapses, call volumes or manual rework, and size each one roughly.

Third, I would map each item on the wish list to a pool, and drop what does not connect. Fourth, I would size value and cost for what remains, judge feasibility, and check dependencies. Fifth, I would sequence it: quick wins first to build credibility and fund later work, a few larger bets after that, and clear decision points.

I would commit to the next six months in detail, outline the next year and keep the rest as options. And I would re-rank every quarter using what has actually been learned.`,
      strongIncludes: [
        'Starts from outcome and value pools, not technology',
        'Sizes items with simple maths',
        'Checks dependencies as well as value',
        'Plans in detail only for the near term',
      ],
      summaryKo: '목록이 아니라 성과에서 출발합니다. 경영진과 핵심 성과를 합의하고, 연관된 가치 풀을 추정하며, 각 항목을 풀에 연결해 연결되지 않는 것은 제외한 뒤 가치와 비용, 실현 가능성으로 순위를 정합니다.',
    },
    {
      id: 'q03',
      q: `How would you size the value of a digital initiative, for example a self-service tool that reduces calls to a contact centre?`,
      qKo: '콜센터 문의를 줄이는 셀프서비스 도구처럼 디지털 이니셔티브의 가치를 어떻게 산정하시겠습니까?',
      level: 'consultant',
      answer: `I would use volume times share affected times value per unit, and then adjust for how likely it is to work.

Take a contact centre handling 1.2m calls a year at £6 per call. If the tool can deal with 25% of those calls, that is 300,000 calls, and 300,000 times £6 is £1.8m a year. Then I would test each input. Are all calls suitable for self-service? What share of customers will actually use the tool? Will the savings be real cash, meaning fewer agents or less overtime, or just spare minutes?

I would then subtract the running cost of the tool, add any revenue effect, and apply a confidence factor, perhaps 70%. That gives about £1.26m, less running costs.

Finally, I would show a range, with low, base and high cases, because the share of customers who use the tool is the main uncertainty.`,
      strongIncludes: [
        'Uses volume, share and value per unit',
        'Separates cashable saving from spare time',
        'Subtracts running costs',
        'Applies a confidence factor and shows a range',
      ],
      summaryKo: '물량 × 영향받는 비율 × 단위당 가치로 계산한 뒤 성공 확률로 조정합니다. 연 120만 건에 건당 6파운드, 25%를 처리하면 연 180만 파운드이며, 각 입력값의 현실성을 검증합니다.',
    },
    {
      id: 'q04',
      q: `One initiative has the highest value but the lowest feasibility. What do you do with it?`,
      qKo: '가치는 가장 높지만 실현 가능성이 가장 낮은 이니셔티브가 있다면 어떻게 하시겠습니까?',
      level: 'senior-consultant',
      answer: `I would not drop it and I would not fund it in full yet. I would find out why feasibility is low, because the reason decides the answer.

If it is low because of a missing enabler, such as data or a platform, I would fund the enabler as a first step and check that it also supports other initiatives. If it is low because of uncertainty about customer behaviour, I would run a small test to get evidence cheaply. If it is low because the organisation lacks skills or leadership, I would ask whether we can buy or partner for them. And if it is low because it needs a decision nobody wants to take, I would take that decision to the sponsor.

In every case I would set a stage gate: a small amount of money, a clear question to answer, and a date to decide whether to continue.`,
      strongIncludes: [
        'Diagnoses the reason feasibility is low',
        'Proposes a staged test rather than all or nothing',
        'Links enablers to other initiatives',
        'Sets a decision date and gate',
      ],
      summaryKo: '버리지도 전액 투자하지도 않고, 실현 가능성이 낮은 이유부터 찾습니다. 이네이블러가 없다면 이를 먼저 투자하고, 고객 행동의 불확실성이 문제라면 작은 테스트로 근거를 확보합니다.',
    },
    {
      id: 'q05',
      q: `How would you decide which customer journey to redesign first?`,
      qKo: '어떤 고객 여정을 먼저 재설계할지 어떻게 결정하시겠습니까?',
      level: 'consultant',
      answer: `I would rank journeys by value and pain.

Value means how many customers use the journey and what it costs or earns the firm. A journey used by 500,000 customers a year matters more than one used by 5,000. Pain means evidence that the journey is failing: high drop-off, repeat contacts, complaints, long completion times or low satisfaction.

I would pull this from analytics, contact-centre data and complaints, and talk to a handful of customers and front-line colleagues to understand the cause. Then I would pick the journey with high volume, high pain and a visible link to a business outcome, such as lower cost to serve or higher retention.

I would also check whether the journey can be changed end to end, including the back office. If one team owns the front end and another owns the processing, the redesign needs both on board from the start.`,
      strongIncludes: [
        'Ranks by volume and evidence of pain',
        'Uses data and customer conversations',
        'Links the choice to an outcome',
        'Checks end-to-end ownership including back office',
      ],
      summaryKo: '가치(이용 고객 수, 비용과 수익)와 불편(이탈, 재문의, 불만, 낮은 만족도)을 기준으로 여정의 순위를 정합니다. 데이터를 확보해 숫자로 비교하고 고객 목소리로 확인합니다.',
    },
    {
      id: 'q06',
      q: `Explain the difference between funding projects and funding product teams. When would you recommend each?`,
      qKo: '프로젝트 자금 지원과 프로덕트 팀 자금 지원의 차이를 설명하고, 각각 언제 권하는지 말씀해 주십시오.',
      level: 'senior-consultant',
      answer: `With project funding, a business case is approved for a defined scope, a temporary team delivers it and then disbands. With product funding, a standing team is funded to own a product, such as an app or a claims journey, and it is judged on outcomes.

I would recommend product funding for things that keep changing and never finish, such as customer journeys and digital channels. A standing team learns, keeps knowledge, and can reorder its backlog as evidence arrives. I would keep project funding for work with a clear end and fixed scope, such as a regulatory deadline or a data centre exit.

Making the shift needs more than renaming teams. The budget must be steady per team, with a quarterly outcome review. The product owner must come from the business and be able to say no. Finance needs to agree how costs are tracked. And leaders must accept less certainty on scope in return for more certainty on outcomes.`,
      strongIncludes: [
        'Defines both models plainly',
        'Matches model to type of work',
        'Names funding, ownership and finance changes',
        'Notes that project work still has a place',
      ],
      summaryKo: '프로젝트 자금은 정해진 범위에 승인되고 임시 팀이 납품 후 해산하지만, 프로덕트 자금은 상설 팀이 제품을 소유하며 성과로 평가받습니다. 계속 변하고 끝이 없는 업무에는 프로덕트 방식을 권합니다.',
    },
    {
      id: 'q07',
      q: `A client moved to product teams six months ago and delivery is slower. What might be going on?`,
      qKo: '고객이 6개월 전에 프로덕트 팀으로 전환했는데 납품이 더 느려졌습니다. 무엇이 문제일 수 있습니까?',
      level: 'senior-consultant',
      answer: `I would first ask whether the client has changed the operating model or only the labels. Slower delivery after a move to product teams is common, and usually has one of four causes.

First, unclear boundaries: teams need work from each other, so every change waits on another team. The fix is to reshape team boundaries around customer outcomes, and to give shared platforms their own teams with clear service levels.

Second, missing skills: a team with no engineer or no data analyst is blocked. Third, old governance: if every change still goes through a project board, the team is not really empowered. Fourth, a hidden dip: new teams normally slow down for a few months while they form.

I would measure lead time from idea to release, waiting time between teams, and the share of work that is blocked, to see which cause is real. Then I would fix the largest cause first.`,
      strongIncludes: [
        'Checks whether the model really changed',
        'Names dependencies between teams as a main cause',
        'Suggests measures such as lead time and blocked work',
        'Allows for a temporary dip',
      ],
      summaryKo: '이름만 바꾸고 운영 모델은 바꾸지 않았는지 먼저 확인합니다. 흔한 원인은 불분명한 팀 경계, 변경마다 다른 팀을 기다리는 의존성 등 네 가지이며, 고객 성과 중심으로 팀 경계를 다시 짜는 것이 해법입니다.',
    },
    {
      id: 'q08',
      q: `A client has 200 applications and wants to modernise them. How would you decide what to do with each?`,
      qKo: '고객이 애플리케이션 200개를 현대화하려 합니다. 각각 어떻게 처리할지 어떻게 결정하시겠습니까?',
      level: 'senior-consultant',
      answer: `I would not treat 200 applications equally. I would group them first, then choose a treatment for each group.

For each application, I would assess business value, how much it constrains change, the risk of leaving it as it is, and how it connects to others. Then I would map to the options. Retire what is unused or duplicated; this is often 10–20% of an estate and the cheapest win. Rehost what must move fast for a deadline, such as a data centre exit. Replatform where small changes bring a clear saving. Refactor the few systems that are valuable and that the business wants to keep changing. Replace only where the system is a real constraint and a good alternative exists.

I would state the trade-off for each choice, for example that rehosting moves the old problems to a new place. And I would sequence by dependency, not by size, so interfaces are not broken.`,
      strongIncludes: [
        'Groups before deciding',
        'Uses clear criteria for each option',
        'Starts with retire',
        'States the trade-off for each treatment',
      ],
      summaryKo: '200개를 동일하게 다루지 않고 먼저 묶은 뒤 그룹별 처리 방식을 정합니다. 사업 가치, 변경 제약, 방치 위험, 연결 관계를 평가해 옵션에 매핑하고, 미사용·중복 시스템은 먼저 폐기합니다.',
    },
    {
      id: 'q09',
      q: `The CIO of a UK bank wants a big-bang replacement of the core banking system over two years. What is your advice?`,
      qKo: '영국 은행의 CIO가 2년에 걸친 코어 뱅킹 시스템의 빅뱅 교체를 원합니다. 어떻게 조언하시겠습니까?',
      level: 'manager',
      answer: `I would advise against a single cut-over unless the facts leave no alternative, and I would offer a staged path with the same destination.

The reason is risk. A big bang puts all customers, all products and all data onto an untested platform on one date. Data migration and testing are usually the hardest parts, and a failure affects every customer, with regulatory consequences for a bank.

The staged route has three parts. Wrap the old core with interfaces so new products and channels can be built without touching it. Then move one product or customer group at a time, starting with a simple, lower-risk one, learning from each move. Retire old parts as they empty out.

The costs are real: running two cores for longer, building and later removing temporary interfaces, and a more complex programme to manage. I would put those in the business case and compare them with the expected cost of a failed cut-over. I would also test the two-year timeline against the client's past delivery record.`,
      strongIncludes: [
        'Explains the concentration of risk in a single cut-over',
        'Offers a staged alternative with the same end state',
        'States the costs of the staged route honestly',
        'Tests the timeline against past delivery',
      ],
      summaryKo: '다른 방법이 없지 않은 한 한 번에 전환하는 것을 권하지 않고, 같은 목적지로 가는 단계적 경로를 제안합니다. 모든 고객과 상품, 데이터를 검증되지 않은 플랫폼으로 한 날에 옮기는 것은 위험이 크기 때문입니다.',
    },
    {
      id: 'q10',
      q: `A client wants to start an AI personalisation project. What must be true about its data first?`,
      qKo: '고객이 AI 개인화 프로젝트를 시작하려 합니다. 먼저 데이터에 대해 무엇이 확인되어야 합니까?',
      level: 'senior-consultant',
      answer: `I would check five things before committing to the project.

First, a clear use case with a decision and a metric, for example which offer to show and the change in conversion. Second, the data for it exists, is joined at customer level and covers enough history. Third, quality is good enough: complete, accurate and timely. Fourth, ownership: someone is accountable for each key data set. Fifth, legal and ethical basis: the firm has a lawful basis to use the data for this purpose, and the use will not surprise customers.

I would also ask how the output reaches a customer. A good model is worthless if the channel cannot show a personalised offer, or if no team can act on it.

If the data is not ready, I would build the minimum foundation that this one use case needs, prove value, and then widen it. I would avoid a long data platform build with no use case attached.`,
      strongIncludes: [
        'Starts with use case and metric',
        'Checks completeness, accuracy, timeliness and joinability',
        'Raises ownership and lawful basis',
        'Asks how output reaches the customer',
      ],
      summaryKo: '프로젝트 전에 다섯 가지를 확인합니다. 의사결정과 지표가 있는 명확한 활용 사례, 고객 단위로 연결되어 충분한 이력이 있는 데이터, 완전하고 정확하며 적시인 품질, 책임자 등입니다.',
    },
    {
      id: 'q11',
      q: `Why is adoption often harder than the technology, and how would you measure it?`,
      qKo: '도입(adoption)이 기술보다 어려운 이유는 무엇이며, 어떻게 측정하시겠습니까?',
      level: 'consultant',
      answer: `Technology can be specified, built and tested by a team under the programme's control. Adoption depends on thousands of people changing habits, and their managers, targets and routines usually stay the same unless someone changes them.

Four things help. Name the behaviour change needed for each group, in plain words. Involve front-line staff in design. Remove the old way when the new way is ready, so there is no easy fallback. And change manager targets and routines so that use is expected.

For measurement I would use active use, not logins or training completion. For example, the share of trained colleagues who use the tool at least weekly, the share of transactions completed through the new route, and the time to first use after go-live. I would add a direct measure of the business effect, such as handling time. I would report adoption on the same dashboard as cost and milestones, and review it with the same rigour.`,
      strongIncludes: [
        'Explains that behaviour, not code, is the constraint',
        'Names the manager role',
        'Measures active use, not training completion',
        'Puts adoption on the main dashboard',
      ],
      summaryKo: '기술은 프로그램이 통제하는 팀이 명세하고 만들고 테스트할 수 있지만, 도입은 수천 명이 습관을 바꾸어야 합니다. 집단별 행동 변화를 명시하고 일선 직원을 설계에 참여시키며 실제 활성 사용으로 측정합니다.',
    },
    {
      id: 'q12',
      q: `Give me examples of leading and lagging indicators for a digital claims programme, and explain why you need both.`,
      qKo: '디지털 클레임 프로그램의 선행 지표와 후행 지표의 예를 들고, 둘 다 필요한 이유를 설명해 주십시오.',
      level: 'senior-consultant',
      answer: `Lagging indicators show the final result; leading indicators show whether the result is on its way.

For a digital claims programme, lagging indicators are cost per claim, the time to settle a claim, customer satisfaction after a claim and the claims leakage rate. They arrive months after go-live and are affected by many things, such as weather or fraud.

Leading indicators are the share of claims started online, the share of online claims completed without a call, weekly active use by claims handlers, and the share of callers steered to the app. These move within days and tell you which part of the chain to fix.

You need both. The lagging indicator is the proof that matters to the board and finance. The leading indicator lets you act while there is still time. I would link them in a benefits dependency network, so that if cost per claim does not fall, we can see whether the cause is low digital use or something else.`,
      strongIncludes: [
        'Gives concrete examples of each type',
        'Explains the timing difference',
        'Links the two through a causal chain',
        'Notes outside factors affecting lagging measures',
      ],
      summaryKo: '후행 지표는 최종 결과(건당 비용, 처리 시간, 만족도, 누수율)를 보이고 선행 지표는 결과가 오고 있는지를 보여 줍니다. 후행 지표는 몇 달 뒤에야 나오고 외부 요인의 영향을 받으므로 선행 지표가 함께 필요합니다.',
    },
    {
      id: 'q13',
      q: `Why do digital transformations fail?`,
      qKo: '디지털 트랜스포메이션은 왜 실패합니까?',
      level: 'consultant',
      answer: `Mostly for organisational reasons, not technical ones. I would group the causes into four.

First, unclear outcomes: the programme is defined by what it builds, so nobody can tell if it has worked. Second, weak ownership: the programme sits in IT and the business has not committed its people, targets or decisions. Third, too much at once: many initiatives start together, sharing the same scarce people, and none finishes well. Fourth, adoption is assumed: no one owns the change in how people work, so the system ships and is not used.

Underneath these sit optimistic plans and slow bad news, because status reports turn amber slowly and sponsors hear late.

I would add that technology risk is real, particularly data migration and integration with old systems, but a good programme sees it early. The prevention is the same each time: a named business owner, benefits in numbers, a limited scope, funded adoption and honest reporting.`,
      strongIncludes: [
        'Puts organisational causes first',
        'Names business ownership and adoption',
        'Mentions optimistic planning and late bad news',
        'Offers a prevention list',
      ],
      summaryKo: '대부분 기술이 아닌 조직적 이유 때문입니다. 불분명한 성과, 약한 오너십, 한꺼번에 너무 많은 이니셔티브 같은 네 가지 원인으로 묶어 설명합니다.',
    },
    {
      id: 'q14',
      q: `What early warning signs tell you that a transformation programme is going off track?`,
      qKo: '트랜스포메이션 프로그램이 궤도를 벗어나고 있음을 보여 주는 초기 경고 신호는 무엇입니까?',
      level: 'senior-consultant',
      answer: `I look for the gap between activity and value. The strongest early signs are these.

Milestones are being met, but benefits are not appearing. That means the plan is being followed but the plan may be wrong. Usage of what has already shipped is low, for example under half of the expected active users. The forecast cost to complete rises month after month, or spend runs ahead of delivery.

Soft signs matter too. Status reports stay green while stakeholders describe problems. Decisions wait weeks in a queue. The business sponsor misses reviews and sends delegates. Key people leave, or the best people are pulled onto other work. And the team stops discussing benefits and talks only about dates.

To catch these early, I would ask for a short dashboard that puts cost, milestones, adoption and benefits side by side, review it monthly, and hold a short review with front-line users, not only with the programme team.`,
      strongIncludes: [
        'Contrasts delivered milestones with delivered benefits',
        'Includes usage and forecast cost trends',
        'Includes behavioural signs such as green reports and absent sponsors',
        'Suggests a combined dashboard and user review',
      ],
      summaryKo: '활동과 가치 사이의 간극을 봅니다. 마일스톤은 지켜지는데 효익이 나타나지 않고, 이미 출시된 것의 사용률이 낮으며, 완료까지의 예상 비용이 매달 늘어나는 것이 가장 강한 신호입니다.',
    },
    {
      id: 'q15',
      q: `The CFO says your digital benefits are soft and will not count them. How do you respond?`,
      qKo: 'CFO가 디지털 효익이 막연해서 인정하지 않겠다고 합니다. 어떻게 답하시겠습니까?',
      level: 'manager',
      answer: `I would treat the CFO's challenge as useful, and agree a standard of proof with them before the programme starts, not after.

First, separate the benefits into types. Cashable benefits, such as fewer agents or lower third-party cost, are removed from a budget. Non-cashable benefits, such as time saved with no change in headcount, are real but not cash until someone decides what happens to the time. Revenue benefits need a baseline and a method for isolating the programme's effect, such as a control group.

Second, for each benefit, agree the baseline, the measure, the owner in the business and the date. The budget holder should sign that the budget will fall by the amount when the benefit lands.

Third, count only what meets that standard in the headline case, and show the rest as upside. This costs us some numbers, but the case that remains is credible. I would also propose releasing funds in stages against measured evidence.`,
      strongIncludes: [
        'Agrees the standard of proof with finance up front',
        'Separates cashable, non-cashable and revenue benefits',
        'Gets a business owner and budget commitment',
        'Shows soft benefits as upside, not headline',
      ],
      summaryKo: 'CFO의 문제 제기를 유용한 것으로 받아들이고, 프로그램 시작 전에 증명 기준을 합의합니다. 현금 효익(cashable)과 비현금 효익(non-cashable)을 구분하고, 예산에서 실제로 빠지는 것만 현금으로 인정합니다.',
    },
    {
      id: 'q16',
      q: `A client can build a capability in house, buy a product, or partner with a specialist. How do you decide?`,
      qKo: '고객이 역량을 자체 개발할지, 제품을 구매할지, 전문 업체와 제휴할지 선택해야 합니다. 어떻게 결정하시겠습니까?',
      level: 'senior-consultant',
      answer: `I would ask first whether the capability makes the client different from its competitors. If it does, the client should usually own the key parts. If it does not, such as standard payroll or email, buying is normally right.

Then I would compare three options on five points: fit with the need, time to value, total cost over five years including running and change costs, risk, and ability to change later. Building gives the best fit and control, but is slowest, and needs skills the client may not have. Buying is faster and cheaper to start, but the client takes the supplier's design and roadmap and pays licence fees. Partnering can fill a skills gap, but dependency and handover are risks.

I would also check lock-in and exit: can data come out, and can the client switch? Often the answer is a mix: buy the commodity base, build the part that is distinctive, and partner to start while hiring.`,
      strongIncludes: [
        'Starts from whether the capability is distinctive',
        'Compares options on time, whole-life cost, risk and flexibility',
        'Raises lock-in and exit',
        'Recognises that a mix is common',
      ],
      summaryKo: '그 역량이 경쟁사와의 차별점인지 먼저 묻습니다. 차별점이라면 핵심 부분은 직접 소유하고, 급여나 이메일처럼 표준적이라면 구매가 맞습니다. 이후 세 옵션을 필요 적합성, 가치 실현 시간, 5년 총비용 등으로 비교합니다.',
    },
    {
      id: 'q17',
      q: `A programme is 40% through, benefits are well behind plan, and the sponsor wants to continue. What do you recommend?`,
      qKo: '프로그램이 40% 진행되었는데 효익이 계획에 크게 못 미치고, 스폰서는 계속하기를 원합니다. 무엇을 권고하시겠습니까?',
      level: 'manager',
      answer: `I would recommend a short, honest checkpoint before any more money is committed, and I would be clear that continuing is only one of three options: continue, reset or stop.

First, test whether the original case still holds. I would rebuild the benefit case from what the live parts show, with finance, and compare it with the money still to spend. Money already spent should not influence that decision, apart from what it tells us about the team's delivery record.

Second, diagnose the gap: delivery, adoption or ownership. The remedy differs for each.

Third, offer the sponsor a recommended path with conditions. For example, a reset with fewer initiatives, a business owner for benefits, funded adoption support and a release of the next tranche only when measured use reaches an agreed level.

I would raise this with the sponsor privately first, with evidence, so that they hear it from me before the board does. If the revised case no longer pays back, I would say so and recommend stopping the weakest parts.`,
      strongIncludes: [
        'Frames continue, reset and stop as real options',
        'Ignores sunk cost in the decision',
        'Diagnoses delivery, adoption and ownership separately',
        'Proposes staged funding with a measurable gate',
      ],
      summaryKo: '추가 자금을 투입하기 전에 짧고 정직한 점검을 권하며, 계속, 리셋, 중단의 세 가지 선택지가 있음을 분명히 합니다. 이미 지출한 금액이 아니라 남은 비용 대비 효익으로 판단합니다.',
    },
    {
      id: 'q18',
      q: `How would you design governance for a £100m, three-year transformation across five business units?`,
      qKo: '사업 부문 다섯 곳에 걸친 3년간 1억 파운드 규모의 트랜스포메이션에는 어떤 거버넌스를 설계하시겠습니까?',
      level: 'manager',
      answer: `I would keep governance light, with clear decision rights, and use it to find problems early.

At the top, a steering committee chaired by the chief executive or a delegate with real authority, meeting monthly, with business unit heads as members. It owns outcomes, resolves trade-offs between units and releases funding in tranches against evidence.

Below it, a small programme office that reports one dashboard with cost, milestones, adoption and benefits side by side. Each initiative has one accountable business owner and one delivery lead. Business owners, not the programme, own benefits.

For funding, I would release money per tranche, perhaps every six months, against defined gates, and keep a reserve for the largest risks.

I would add independent assurance twice a year, using people outside the programme, and an easy route for teams to escalate bad news without penalty. I would also agree in advance which decisions the committee takes and which stay with teams, so the committee does not become a bottleneck.`,
      strongIncludes: [
        'Names decision rights and a steering committee with authority',
        'Puts benefits ownership in the business',
        'Releases funding in stages against evidence',
        'Includes independent assurance and an escalation route',
      ],
      summaryKo: '거버넌스는 가볍되 의사결정 권한을 명확히 하고 문제를 일찍 찾는 데 씁니다. CEO 또는 실권 있는 대리인이 의장인 월례 운영위원회가 성과를 책임지고, 근거에 따라 자금을 단계별로 집행합니다.',
    },
  ],
  mistakes: [
    { en: 'Starting from technology or a platform name instead of a business outcome with a number.', ko: '비즈니스 성과(숫자 포함)가 아니라 기술이나 플랫폼 이름에서 출발하는 것.' },
    { en: 'Treating digital transformation as an IT project and not naming a business owner for the benefits.', ko: '디지털 트랜스포메이션을 IT 프로젝트로 다루고 효익의 사업 책임자를 지정하지 않는 것.' },
    { en: 'Ranking initiatives by value alone, and missing dependencies that change the order.', ko: '가치만으로 이니셔티브의 순위를 매기고, 순서를 바꾸는 의존성을 놓치는 것.' },
    { en: 'Adding up benefits without checking for double counting or whether the money leaves a budget.', ko: '중복 계산이나 예산에서 실제로 빠지는 돈인지 확인하지 않고 효익을 합산하는 것.' },
    { en: 'Treating training completion or logins as adoption, instead of active use.', ko: '교육 이수나 로그인 횟수를 도입으로 간주하고 실제 활성 사용을 보지 않는 것.' },
    { en: 'Recommending a big-bang replacement without a staged alternative and its costs.', ko: '단계적 대안과 그 비용을 제시하지 않고 빅뱅 교체를 권고하는 것.' },
    { en: 'Using buzzwords such as agile, AI or cloud as answers, without saying what changes for a customer or colleague.', ko: '애자일, AI, 클라우드 같은 유행어를 고객이나 직원에게 무엇이 바뀌는지 말하지 않고 답으로 내놓는 것.' },
    { en: 'Offering a framework by name without using it on the case numbers.', ko: '프레임워크 이름만 제시하고 케이스의 숫자에는 적용하지 않는 것.' },
  ],
  koreanTips: [
    {
      title: { en: 'Give the outcome first, then the technology', ko: '성과를 먼저 말하고 기술은 그다음에 말하십시오' },
      body: {
        en: 'In many Korean organisations, a digital plan is described by systems and projects. Interviewers want to hear the business result first, with a number, and then the means.',
        ko: '한국의 많은 조직에서는 디지털 계획을 시스템과 프로젝트 중심으로 설명합니다. 면접관은 숫자가 붙은 비즈니스 결과를 먼저 듣고, 그다음에 수단을 듣기를 원합니다. 먼저 "연 800만 파운드의 효익을 내겠습니다"라고 말한 뒤 어떤 시스템이 필요한지 설명하십시오.',
      },
      example: {
        weak: 'Digital transformation is important for competitiveness, so the client should introduce a cloud platform and AI.',
        strong: 'I would start with the outcome: cut cost to serve by 15% in two years. Then I would look at which journeys drive that cost, and only then choose the technology.',
      },
    },
    {
      title: { en: 'Disagree with a sponsor by using evidence', ko: '근거를 들어 스폰서에게 이견을 제기하십시오' },
      body: {
        en: 'Respect for seniority is a strength, but a consultant must be able to tell a sponsor that the data does not support the plan. Use facts and offer a path, so the message is helpful rather than critical.',
        ko: '연장자와 상급자를 존중하는 것은 강점이지만, 컨설턴트는 데이터가 계획을 뒷받침하지 않는다고 스폰서에게 말할 수 있어야 합니다. 사실을 근거로 말하고 대안 경로를 함께 제시하면 비판이 아니라 도움이 되는 말로 받아들여집니다.',
      },
      example: {
        weak: 'Yes, I understand. The programme is probably fine and we should continue.',
        strong: 'I understand the wish to continue. The dashboard shows benefits at 25% of plan, so before we commit more money, may I suggest a two-week checkpoint to test the case?',
      },
    },
    {
      title: { en: 'Think aloud while you do the numbers', ko: '계산하면서 소리 내어 생각하십시오' },
      body: {
        en: 'Value-sizing maths is mostly multiplication, and interviewers mark the method as much as the answer. Say each step as you go, and round only at the end.',
        ko: '가치 산정은 대부분 곱셈이며, 면접관은 답만큼 방법을 평가합니다. 각 단계를 말하면서 진행하고 반올림은 마지막에만 하십시오. 한국어로는 억·만 단위로 계산하다가 영어로 옮길 때 실수하기 쉬우므로 million 단위로 고정해 말하십시오.',
      },
      example: {
        weak: '(Silence for a minute) The answer is six million pounds.',
        strong: 'I will take 400,000 claims, half of them online, so 200,000, times £30 saved each. That gives £6.0m a year.',
      },
    },
    {
      title: { en: 'Say what you do not know', ko: '모르는 것을 모른다고 말하십시오' },
      body: {
        en: 'Digital cases have missing data. It is better to state your assumption clearly and move on than to stay silent or claim certainty. Interviewers value a stated assumption that they can correct.',
        ko: '디지털 케이스에는 빠진 데이터가 있습니다. 침묵하거나 확신하는 척하기보다 가정을 분명히 밝히고 넘어가는 편이 낫습니다. 면접관은 자신이 수정해 줄 수 있는 명시된 가정을 높이 평가합니다.',
      },
    },
    {
      title: { en: 'Be concrete about people, not only systems', ko: '시스템만이 아니라 사람에 대해서도 구체적으로 말하십시오' },
      body: {
        en: 'Candidates with an engineering or IT background often describe systems well and adoption poorly. Practise saying who must do what differently, and what makes them do it.',
        ko: '엔지니어링이나 IT 배경이 있는 지원자는 시스템은 잘 설명하지만 도입은 약하게 설명하는 경우가 많습니다. 누가 무엇을 다르게 해야 하는지, 무엇이 그렇게 하도록 만드는지를 말하는 연습을 하십시오.',
      },
    },
  ],
  glossary: [
    { en: 'Digital transformation', ko: '디지털 전환(DX)', definition: { en: 'A change in how an organisation serves customers and operates, using technology and data to reach a measurable business outcome.', ko: '기술과 데이터를 활용해 고객 응대와 운영 방식을 바꾸어 측정 가능한 비즈니스 성과를 얻는 변화입니다.' } },
    { en: 'Value pool', ko: '가치 풀(밸류 풀)', definition: { en: 'A place in the business where money is made or lost, such as lapses at renewal, that an initiative could capture.', ko: '갱신 시 이탈처럼 사업에서 돈이 생기거나 새는 곳으로, 이니셔티브가 포착할 수 있는 영역입니다.' } },
    { en: 'Roadmap', ko: '로드맵', definition: { en: 'A sequenced plan of initiatives over time, based on value, feasibility and dependencies.', ko: '가치, 실현 가능성, 의존성을 근거로 이니셔티브를 시간 순서로 배열한 계획입니다.' } },
    { en: 'Customer journey', ko: '고객 여정', definition: { en: 'The full path a customer follows across channels and teams to get something done.', ko: '고객이 무언가를 이루기 위해 채널과 팀을 가로질러 거치는 전체 경로입니다.' } },
    { en: 'Cost to serve', ko: '서비스 제공 비용(Cost to serve)', definition: { en: 'The total cost of serving a customer or a transaction, including service, processing and support.', ko: '서비스, 처리, 지원을 포함해 고객 한 명이나 거래 한 건을 처리하는 데 드는 총비용입니다.' } },
    { en: 'Operating model', ko: '운영모델',definition: { en: 'How an organisation is set up to deliver its strategy, including structure, processes, people, governance and technology.', ko: '구조, 프로세스, 인력, 거버넌스, 기술을 포함해 전략을 실행하기 위해 조직이 구성되는 방식입니다.' } },
    { en: 'Product operating model', ko: '프로덕트 운영 모델', definition: { en: 'A way of working where standing teams own a product and are funded and judged on outcomes, not temporary projects.', ko: '임시 프로젝트가 아니라 상설 팀이 제품을 소유하고, 성과에 따라 자금을 받고 평가받는 업무 방식입니다.' } },
    { en: 'Product owner', ko: '프로덕트 오너(PO)', definition: { en: 'The person accountable for a product, who orders its backlog by value and decides what the team does next.', ko: '제품에 책임을 지는 사람으로, 가치 순으로 백로그를 정하고 팀이 다음에 할 일을 결정합니다.' } },
    { en: 'Backlog', ko: '백로그', definition: { en: 'The ordered list of work a team could do next, ranked by value.', ko: '팀이 다음에 할 수 있는 작업을 가치 순으로 정렬한 목록입니다.' } },
    { en: 'Legacy system', ko: '레거시 시스템', definition: { en: 'An older platform that still runs important work but is costly, risky or slow to change.', ko: '중요한 업무를 여전히 처리하지만 비용이 많이 들고 위험하며 변경이 느린 오래된 플랫폼입니다.' } },
    { en: 'Rehost', ko: '리호스트', definition: { en: 'Moving an application as it is to new infrastructure, often the cloud, with little or no change.', ko: '애플리케이션을 거의 또는 전혀 바꾸지 않고 그대로 새 인프라(주로 클라우드)로 옮기는 것입니다.' } },
    { en: 'Replatform', ko: '리플랫폼', definition: { en: 'Moving an application with small changes, such as a managed database, to gain some benefit.', ko: '관리형 데이터베이스처럼 작은 변경을 더해 일부 이점을 얻도록 애플리케이션을 옮기는 것입니다.' } },
    { en: 'Refactor', ko: '리팩터링', definition: { en: 'Changing the code or architecture of an application so that it fits a new environment and can change faster.', ko: '새 환경에 맞고 더 빨리 바꿀 수 있도록 애플리케이션의 코드나 아키텍처를 바꾸는 것입니다.' } },
    { en: 'Technical debt', ko: '기술 부채', definition: { en: 'The extra future cost created by quick or outdated design choices that make later change slower and riskier.', ko: '빠르거나 낡은 설계 선택으로 생기는 미래의 추가 비용으로, 이후의 변경을 느리고 위험하게 만듭니다.' } },
    { en: 'Data governance', ko: '데이터 거버넌스', definition: { en: 'The ownership, definitions, quality rules and access controls that make data trustworthy and safe to use.', ko: '데이터를 신뢰할 수 있고 안전하게 쓸 수 있게 하는 소유권, 정의, 품질 규칙, 접근 통제입니다.' } },
    { en: 'Adoption', ko: '도입 정착(어답션)', definition: { en: 'The extent to which customers or colleagues actually use a new tool or process in their work.', ko: '고객이나 직원이 새 도구나 프로세스를 실제 업무에서 사용하는 정도입니다.' } },
    { en: 'Change management', ko: '변화 관리', definition: { en: 'The planned work to help people understand, accept and use a change, including communication, training and incentives.', ko: '사람들이 변화를 이해하고 받아들이고 사용하도록 돕는 계획된 활동으로, 커뮤니케이션, 교육, 인센티브를 포함합니다.' } },
    { en: 'Benefits realisation', ko: '효익 실현(Benefits realisation)', definition: { en: 'The management of a programme so that the value in its business case is delivered and can be shown.', ko: '비즈니스 케이스의 가치가 실제로 창출되고 입증되도록 프로그램을 관리하는 것입니다.' } },
    { en: 'Leading indicator', ko: '선행 지표', definition: { en: 'An early measure that shows whether a result is on its way, such as weekly active users.', ko: '주간 활성 사용자처럼 결과가 오고 있는지를 미리 보여 주는 지표입니다.' } },
    { en: 'Lagging indicator', ko: '후행 지표', definition: { en: 'A measure of the final result that arrives late, such as cost per claim.', ko: '건당 비용처럼 나중에 나오는 최종 결과의 측정치입니다.' } },
    { en: 'Baseline', ko: '기준선(베이스라인)', definition: { en: 'The measured starting position against which a benefit is judged.', ko: '효익을 판단하는 기준이 되는, 측정된 출발점입니다.' } },
    { en: 'Minimum viable product (MVP)', ko: '최소 기능 제품(MVP)', definition: { en: 'The smallest version of a product that can be released to test whether customers want it.', ko: '고객이 원하는지 시험하기 위해 출시할 수 있는 가장 작은 버전의 제품입니다.' } },
    { en: 'Stage gate', ko: '단계별 승인(스테이지 게이트)', definition: { en: 'A planned decision point at which funding continues, changes or stops, based on evidence.', ko: '근거에 따라 자금 지원을 계속, 변경, 중단할지 정하는 계획된 의사결정 시점입니다.' } },
    { en: 'Sunk cost', ko: '매몰 비용', definition: { en: 'Money already spent that cannot be recovered and should not drive a decision about future spending.', ko: '이미 지출되어 회수할 수 없으며, 앞으로의 지출 결정에 영향을 주지 않아야 하는 비용입니다.' } },
  ],
  marketNotes: [],
  sources: [],
};
