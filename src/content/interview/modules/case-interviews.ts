import type { PrepModule } from '../schema';

/** English with the Korean field left empty for the translation pass. */
const bi = (en: string) => ({ en, ko: '' });

export const MODULE: PrepModule = {
  slug: 'case-interviews',
  kind: 'fundamentals',
  title: bi('Case interview fundamentals'),
  summary: bi('How case interviews work, how to structure, size and calculate under pressure, and how to answer fit questions in English.'),
  seo: {
    title: bi('Case interview prep for UK consulting interviews'),
    description: bi('Case formats, structuring, market sizing, mental maths, charts and fit questions for UK consulting interviews, with worked cases and model answers.'),
  },
  updated: '2026-12',
  overview: bi('A case interview is a short, live business problem. The interviewer wants to see how you structure it, handle numbers, read evidence and reach a clear recommendation, while staying easy to work with. This module covers the skills every firm tests, however the interview is run. It gives you two worked cases, nineteen practice prompts with model answers, and advice for Korean candidates on communicating in English: answer first, think aloud, push back politely, make small talk and handle "I don\'t know".'),
  interviewersTest: [
    bi('Structure: can you break an open problem into clear, non-overlapping parts, and say why you chose them?'),
    bi('Hypothesis-driven thinking: do you form a view early, test it with data and change it when the facts change?'),
    bi('Numeracy: can you do sensible arithmetic quickly, state assumptions, and sense-check the result?'),
    bi('Exhibit reading: can you pull the one insight from a chart or table and say what it means for the client?'),
    bi('Communication: do you lead with the answer, signpost, and stay concise and calm under pressure?'),
    bi('Judgement and motivation: do you give a clear recommendation with risks, and can you explain why consulting, why this firm and why this market?'),
  ],
  knowledge: [
    {
      id: 'case-formats',
      heading: bi('Case formats: candidate-led and interviewer-led'),
      body: `There are two common formats. Many interviews are a mix of both, so practise both.

In a candidate-led case, you drive. The interviewer gives a short prompt, you ask clarifying questions, take a minute to structure, then decide what to analyse first and ask for the data you need. The interviewer answers, hands over exhibits and nudges you when you drift. You are marked on how you set the agenda, not just on getting the answer.

In an interviewer-led case, the interviewer drives. They ask a sequence of set questions, for example "What would you want to know before advising?", then "Size this market", then "What does this chart tell you?", then "What would you recommend?". You answer each in turn. The questions are fixed, so the skill is giving a crisp, structured answer to each one and linking it back to the main problem.

Some interviews add a short written or slide-based exercise, a group exercise, or a presentation of your findings. Ask your recruiter which parts to expect. Do not guess.

What both formats share:
- You will be given a business problem and a goal, usually "should the client do X?" or "why is profit falling?".
- You should clarify the objective before you start, and repeat it back.
- You should state your structure aloud, then work through it in a sensible order.
- You should finish with a clear recommendation, the main reasons, the risks and the next steps.

How to prepare: do at least five full candidate-led cases out loud with a partner, and five interviewer-led sets. Time yourself. Record one or two sessions and listen for filler words, long silences and answers that bury the conclusion.`,
      summaryKo: '',
    },
    {
      id: 'firm-types',
      heading: bi('Firm types and how their interviews differ'),
      body: `Consultancies differ in what they sell, so interviews differ in emphasis. Treat the points below as generic tendencies, not rules about any named firm. Always check the firm's own careers page and your recruiter's briefing for the real format.

Strategy firms (often called MBB, meaning McKinsey, Bain and BCG) advise boards on top-level questions such as growth, market entry and acquisitions. Candidates commonly report cases that are open, numerical and fast, with a heavy weight on structuring and maths. Fit questions are usually part of the same interview.

The Big Four (Deloitte, PwC, EY and KPMG) have large advisory practices across strategy, operations, technology, deals, risk and finance. Their consulting interviews often test the same core skills, but may lean more towards the practice you are applying to, so expect questions on that service line and sector.

Technology and specialist consultancies focus on delivering change: systems, data, digital transformation, cost and operations. Expect cases about implementation, risk and delivery, plus questions on your technical background. Specialist and boutique firms concentrate on one sector or one type of work, so interviewers often probe your depth and genuine interest in that niche.

Boutiques are small, so interviewers may be partners or senior consultants who will decide quickly whether you could work with their clients next month. Personality, resilience and relevant experience can weigh more than in larger firms.

What does not change: structure, numeracy, clear communication and motivation. Do not memorise a firm-specific "style". Instead, read the job description, learn the firm's own published description of its work and practices, and tailor your examples and your "why this firm" answer to it. If a prep site tells you exactly how a named firm marks cases, treat it as unverified.`,
      summaryKo: '',
    },
    {
      id: 'structuring',
      heading: bi('Structuring: issue trees and MECE'),
      body: `Structuring means splitting a big question into smaller ones that you can answer. The standard tool is an issue tree: the question at the top, then branches that together cover the whole problem. Each branch is itself split again until the pieces are small enough to test with data.

The test for a good tree is MECE, pronounced "mee-see": mutually exclusive, collectively exhaustive. Mutually exclusive means the branches do not overlap, so you do not count anything twice. Collectively exhaustive means nothing important is missing.

A simple example: "Why has the profit of a UK regional bus operator fallen?" A MECE first split is profit equals revenue minus costs. Revenue splits into passengers times average fare. Costs split into fixed and variable. Each of those splits again, for example passengers by route or by ticket type.

How to build one in the interview:
- Ask clarifying questions first, then write the objective at the top of your page.
- Choose one logic for each level of the tree, for example revenue or cost, or customers or competitors. Mixing logics at the same level causes overlaps.
- Aim for two to five branches per level. More than five suggests you need another layer.
- Make branches specific to the case. A generic list of "internal and external factors" is weak.
- Say the first branch you want to explore and why. A tree that you cannot prioritise is only a list.

Prepare a few reusable shapes: profit equals revenue minus costs; market entry (market, customers, competition, our capabilities, economics); a growth question (existing customers, new customers, new products, acquisitions). Use them as starting points and adapt them. Do not force a famous framework onto a problem that does not fit it.`,
      summaryKo: '',
    },
    {
      id: 'hypothesis',
      heading: bi('The hypothesis-driven approach'),
      body: `A hypothesis is a testable answer you propose early, before you have all the facts. Instead of collecting every piece of information and hoping an answer appears, you state your best current guess and design the quickest analysis that could prove it wrong.

For example, on a falling-profit case you might say: "My starting hypothesis is that profit has fallen because costs rose faster than prices, rather than because customers left. To test that, I'd first compare revenue and cost growth over the last three years." That one sentence shows a view, a reason and the first step.

Why interviewers like it: real client work has little time. A team that guesses well, checks fast and changes its mind cleanly delivers more than one that waits for perfect data.

How to use it well:
- State the hypothesis after you have clarified the objective and drawn your structure.
- Tie it to the branch you want to test first, and say what data would confirm or reject it.
- When new data arrives, say what it means for the hypothesis out loud: "That supports our view" or "That rules it out, so I'm moving to the next branch".
- Be willing to drop a hypothesis. Holding on to a wrong one after the data has turned against you is a common reason for failing.
- Keep it specific. "Something is wrong with costs" is a topic, not a hypothesis.

A related habit, used in written work and summarised by Barbara Minto as the pyramid principle, is to put the answer at the top and the supporting reasons beneath it. In an interview, this means every update starts with your current conclusion, then the two or three reasons that back it.

Hypotheses are not guarantees. If the interviewer pushes back, treat it as information, not as an attack. Say "Good point, that changes my view because…" and continue.`,
      summaryKo: '',
    },
    {
      id: 'market-sizing',
      heading: bi('Market sizing'),
      body: `A sizing question asks you to estimate a number you cannot look up, such as "How many parcels are delivered to UK homes each year?". The interviewer is not testing whether you know the true figure. They are testing structure, sensible assumptions and arithmetic.

There are two main approaches. Top-down starts with a large population and narrows it: the UK population, then households, then those that own a dog, then how many use a groomer, then how often, then the price. Bottom-up starts from the supply or a single unit and scales it up: one groomer, their appointments per day and days per year, multiplied by the number of groomers. Use one as your main method and the other as a sense check if there is time.

A sound routine:
- Clarify the question: which geography, which year, what exactly counts, and whether the answer should be units or revenue.
- State your structure aloud before using any number. Write the equation, for example households times share that own a dog times groomings per year times price.
- Use round, memorable numbers and label them as assumptions. Useful anchors are a UK population of roughly 68 million and roughly 28 million households. Say that you would verify them.
- Segment where behaviour clearly differs, for example by age or by type, but do not over-segment.
- Calculate in clean steps, keeping the units visible, and round sensibly.
- Sense-check the final figure: compare it with a per-person or per-household number that feels right.

If the interviewer gives you a number, use it and drop your own. If you realise you made an error, correct it calmly and carry on; that is better than hiding it.

Finish with the answer and one sentence on what would most change it, for example "The biggest uncertainty is how often owners use a groomer, so I would test that first."`,
      summaryKo: '',
    },
    {
      id: 'mental-maths',
      heading: bi('Mental maths: speed and shortcuts'),
      body: `You will not usually be allowed a calculator, so you need reliable, fast methods. The aim is correct and roughly right, not decimal-perfect. Say your steps aloud so the interviewer can follow, and so they can see where a slip came from.

Percentages: build any percentage from 10%, 5% and 1%. For 17% of 240: 10% is 24, 5% is 12, and 2% is 4.8, so 24 + 12 + 4.8 = 40.8. To increase a number by 7%, find 7% and add it.

Growth: a two-year rise of 10% then 10% is 21%, not 20%, because the second year grows on a bigger base. For small rates, adding them is close enough, but say that you are approximating.

Rule of 72: divide 72 by the annual growth rate in per cent to estimate the years to double. At 6% a year, money doubles in about 12 years. It works best for rates between about 4% and 15%.

Dividing by 7 and 9: remember that 1 over 7 is about 0.143, so 100 over 7 is about 14.3. One ninth is about 11.1%. A tenth minus a tenth of a tenth gives roughly the same: 100 divided by 9 is about 11.1.

Zeros management: strip the zeros, calculate, and add them back at the end. Work in millions or billions and write the unit. For £3.6bn times 0.8%: 3,600 million times 0.008 is 28.8 million. Count the zeros twice.

Other habits:
- Round to friendly numbers (for example 48 to 50) and say whether you rounded up or down, so you know the direction of the error.
- Sense-check: ask whether the answer is the right order of magnitude.
- Do not rush. A slow, correct, well-explained answer beats a fast wrong one. Practise ten minutes a day with a timer.`,
      summaryKo: '',
    },
    {
      id: 'charts',
      heading: bi('Reading charts and exhibits'),
      body: `An exhibit is a chart or table the interviewer hands you during the case. The task is rarely to describe it. It is to find the insight that matters for the client's question and say what to do next.

A reliable routine, which takes under a minute:
- Read the title, axes, units and legend aloud: "This shows revenue in £ million by channel for FY22 and FY24." Many errors come from misreading units or the time period.
- Say what question it should answer for this case.
- Look for the one or two biggest features: a trend, a gap, a change in mix, an outlier, a crossover.
- Do a quick calculation to confirm the size of the effect, for example a percentage change or a share.
- State the insight first, then the evidence, then the implication: "Revenue grew 15%, but almost all of the growth came from the lowest-margin channel, so profit is unlikely to have grown."
- Say what you would check next.

Things to watch for:
- Truncated axes, which make small differences look large.
- Averages that hide differences between segments.
- Percentages without the base, for example a 50% rise from a very small number.
- Share versus growth: a firm can grow and still lose share if the market grows faster.
- Correlation presented as cause.
- Missing context: what is the sample, which period, and are the figures comparable?

If the exhibit contradicts your hypothesis, say so plainly. That is a good sign, not a failure. If an exhibit looks irrelevant, say what you looked at and why you set it aside. Do not read out every number. Choose the three that matter.`,
      summaryKo: '',
    },
    {
      id: 'synthesis',
      heading: bi('Synthesis and recommendations'),
      body: `Synthesis is the end of the case: a short, confident answer to the original question. Interviewers often ask "The client is on the phone; what do you tell them?". You may have thirty to sixty seconds.

Answer first. A good close has four parts:
- The recommendation, in one sentence: "I recommend that the client does not sign the new contract at the current price."
- Two or three reasons, each with a number: "It would add £40m of revenue but only £8.8m of contribution, and the extra capacity costs £9m a year."
- The main risks, and how you would reduce them: "The biggest risk is losing the retailer, so I would negotiate a price rise instead of walking away."
- The next steps: "Over the next two weeks I would validate the cost data and meet the customer."

Practise it as a script with exactly this shape. The numbers should come from your own analysis in the case, not generic phrases.

Do not:
- recap everything you did, in the order you did it;
- say "it depends" without saying on what, and which way you lean;
- introduce new analysis;
- apologise or hedge so much that no answer is left.

A synthesis is also useful midway through a case. After each major analysis, give a one-sentence summary: "So far, the fall in profit is explained by fixed costs, not by volume. Next I'd like to understand why fixed costs rose." This keeps the interviewer with you and shows control.

If you are unsure, still commit to a lean and flag the uncertainty. A reasoned view with an honest caveat is much stronger than a list of considerations.`,
      summaryKo: '',
    },
    {
      id: 'fit',
      heading: bi('Fit and motivation questions'),
      body: `Fit questions test whether you are motivated, self-aware and someone a client would trust. They are marked as seriously as the case, and many candidates under-prepare for them.

Common questions, with the UK-specific ones marked:
- Why consulting? Your answer should name what you want to do (solve varied problems, learn fast, advise senior people) and why your past work points towards it. Avoid "I like variety and a steep learning curve" with nothing behind it.
- Why this firm? Be specific: a practice, a type of work, a published piece of work, or a conversation with an employee. Avoid copying the firm's marketing language.
- Why the UK? Interviewers will ask, particularly of candidates from outside the country. Give a real reason, such as the firm's work in a sector you know, the opportunity to learn in a mature market, or ties to the country. Be clear about your right to work and any sponsorship needed, and check the current rules on the UK government website.
- Tell me about a time you led, failed, disagreed or influenced someone.
- Walk me through your CV.

A useful structure for stories is situation, task, action, result, often called STAR. Keep the situation and task short and spend most of the time on what you personally did and what changed. Close with what you learned.

Prepare four or five strong stories that can be reused: leadership, a conflict, a failure, a tight deadline and a time you influenced without authority. Keep each under two minutes.

Be honest. Interviewers can tell when a story is rehearsed to the word or inflated. Use "I" for your own actions and "we" for the team. Say what you would do differently now.`,
      summaryKo: '',
    },
    {
      id: 'prep-plan',
      heading: bi('A four-week preparation plan'),
      body: `This plan assumes about ten hours a week. Adjust it to your date, and add time if English is your second language, because speaking aloud takes practice.

Week 1, foundations:
- Learn the two case formats and write your own one-page summary of how a case runs.
- Practise issue trees on ten everyday questions, such as "Why is a local gym losing members?".
- Start ten minutes of mental maths daily: percentages, growth, dividing by 7 and 9, zeros.
- Write your answers to "why consulting", "why this firm" and "why the UK".

Week 2, skills:
- Do four market sizing questions, top-down and bottom-up, speaking aloud.
- Do two exhibit drills a day: read, state the insight, say the next step.
- Do your first two full candidate-led cases with a partner and ask for blunt feedback.
- Prepare four or five fit stories in STAR format.

Week 3, full cases:
- Do five to six full cases, mixing candidate-led and interviewer-led.
- Record yourself on two. Listen for answer-first, signposting and filler words.
- Practise synthesis: 30 seconds, answer first, three reasons, risks, next steps.
- Research each firm you will meet: its practices, sectors and recent public work.

Week 4, polish:
- Do two or three mock interviews with someone you do not know well, in the real format, including fit.
- Fix your two or three biggest weaknesses only. Do not start new methods.
- Practise small talk and a calm opening and closing.
- The day before: rest, test your video link or travel plan, and prepare two questions for the interviewer.`,
      summaryKo: '',
    },
  ],
  frameworks: [
    {
      id: 'issue-tree',
      name: bi('Issue tree (MECE)'),
      whatItIs: 'A diagram that splits one question into branches that do not overlap and together cover the whole problem, then splits each branch again. It is the basic structuring tool in consulting.',
      howToUse: 'Write the objective at the top. Pick one logic for the first split, such as revenue or costs, then split each branch with one logic per level. Say which branch you will test first and why. Example: "Why is profit down?" splits into revenue (volume times price) and costs (fixed and variable), and I would start with the branch my hypothesis points to.',
      whenNotToUse: 'Do not use a tree when the question is a simple calculation or a request for a view, such as "what do you think of this chart?". In that case answer directly. Also avoid trees with more than three layers on a whiteboard: stop when branches become testable.',
      summaryKo: '',
    },
    {
      id: 'profit-tree',
      name: bi('Profitability tree'),
      whatItIs: 'A specific issue tree for profit: profit equals revenue minus costs, revenue is volume times price (by product, channel or customer), and costs are fixed or variable. It is a starting shape you adapt to the case.',
      howToUse: 'Say the tree, ask what has changed over time, and compare against competitors or benchmarks. Look first for the segment, product or cost line that explains most of the change. Example: contribution flat while revenue grows points to a mix problem.',
      whenNotToUse: 'Do not use it for a market entry, a pricing decision or an organisational question where profit is only one factor. Start from the client goal instead, and bring in revenue and cost only when you reach the economics.',
      summaryKo: '',
    },
    {
      id: 'sizing-approaches',
      name: bi('Top-down and bottom-up sizing'),
      whatItIs: 'Two ways to estimate a number. Top-down narrows a large population to the relevant buyers. Bottom-up scales the activity of one unit, such as one shop or one worker, to the whole market.',
      howToUse: 'Choose one as the main method, write the equation, state round assumptions and calculate in steps. Use the other as a cross-check if time allows. Example: dog grooming from households (top-down) and from the number of groomers times appointments (bottom-up).',
      whenNotToUse: 'Do not size at all when the interviewer has given you the figure, or when a rough range is enough to decide. Ask "How precise does this need to be?" before spending five minutes on it.',
      summaryKo: '',
    },
    {
      id: 'pyramid-principle',
      name: bi('Answer-first pyramid (Minto)'),
      whatItIs: 'Barbara Minto\'s pyramid principle: state the conclusion first, then group the supporting reasons beneath it, each backed by evidence. It makes spoken and written answers easy to follow.',
      howToUse: 'Open each update with "My answer is…", give two or three reasons, and attach one number to each. Example: "I would not sign. Reason one is margin, reason two is capacity, reason three is customer risk."',
      whenNotToUse: 'Do not use it to hide uncertainty. If you do not yet have a view, say what you need to find out and why. Also do not use it for a story: in fit answers, a short setup comes before the conclusion.',
      summaryKo: '',
    },
    {
      id: 'three-cs',
      name: bi('Customers, competitors, company (3Cs)'),
      whatItIs: 'A simple checklist, associated with Kenichi Ohmae, for external and internal analysis: who the customers are and what they want, what competitors do, and what the company can do well.',
      howToUse: 'Use it as a quick first split for a market entry or new product question, then add the economics (price, cost, investment). Make each C specific. Example: customers split into families and students, with their needs.',
      whenNotToUse: 'Do not use it for a cost reduction, an operations problem or a diagnosis of profit decline. It does not show where the money is, so pair it with an economics branch or use a profit tree.',
      summaryKo: '',
    },
    {
      id: 'star-stories',
      name: bi('STAR for fit stories'),
      whatItIs: 'Situation, task, action, result: a four-part structure for behavioural answers. Many firms and careers sites use some version of it.',
      howToUse: 'Spend about 20% on situation and task, 60% on your actions and 20% on results and learning. Use "I" for your own actions and give one number for the result. Keep to two minutes.',
      whenNotToUse: 'Do not recite it mechanically or name the letters. Do not use it for "why consulting" or "why this firm", which need a short argument, not a story.',
      summaryKo: '',
    },
  ],
  cases: [
    {
      id: 'case-1',
      title: bi('Sizing the UK dog grooming market'),
      format: 'interviewer-led',
      level: 'consultant',
      minutes: 18,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: bi('The question'),
          interviewer: `A private equity investor is thinking of buying a chain of dog grooming salons in the UK. As a first step, the investor wants to know how large the UK dog grooming market is each year, in pounds. How would you estimate it?`,
          candidate: `Thank you. Before I start, may I ask a few clarifying questions? Then I'd like a minute to structure my approach.`,
          notes: 'Asking permission to clarify and to take a minute is polite and signals control. Weak candidates start calculating at once.',
        },
        {
          kind: 'clarify',
          heading: bi('Clarify scope'),
          interviewer: `Go ahead.`,
          candidate: `I'd like to confirm four things. First, we mean the whole UK, not just England. Second, we mean annual revenue in pounds, paid by owners to professional groomers, including mobile groomers, but excluding grooming products sold in shops. Third, a typical recent year. And fourth, is a rough answer to the nearest £100 million good enough for a first look?`,
          notes: 'The candidate narrows what counts. Defining "professional grooming" prevents an argument later about home grooming and product sales.',
        },
        {
          kind: 'structure',
          heading: bi('State the structure'),
          interviewer: `Yes to all of those. Roughly £100 million is fine. Please go ahead.`,
          candidate: `I'll go top-down. The market equals the number of dogs, times the share professionally groomed, times visits per year, times the average price per visit. To find the number of dogs, I'll start with UK households, estimate the share that own a dog, and multiply by dogs per owning household. Then I'll check whether visits and prices differ by type of dog, since a long-coated dog clearly needs more grooming than a short-coated one. Is that structure okay?`,
          notes: 'The candidate writes the equation before using any number and flags the segmentation they may need. Asking "is that okay?" invites steering without sounding unsure.',
        },
        {
          kind: 'analysis',
          heading: bi('Assumptions'),
          interviewer: `That's fine. What numbers would you use?`,
          candidate: `I'll use round numbers and label them as assumptions. The UK has about 28 million households. I'll assume 25% own a dog, so about 7 million households. Owners often have more than one dog, so I'll say 1.2 dogs per household. I'll assume 40% of dogs are professionally groomed at least once a year, that these dogs average four visits a year, and that the average visit costs £45. I'd verify the ownership share and the price with a survey or a few salon price lists.`,
          notes: 'Each assumption is stated and rounded, with a single verification step. Do not apologise for the numbers, but be clear they are assumptions.',
        },
        {
          kind: 'maths',
          heading: bi('First estimate'),
          interviewer: `Go on, calculate it.`,
          candidate: `Dogs: 7 million households times 1.2 is 8.4 million dogs. Groomed dogs: 40% of 8.4 million is 3.36 million. Visits: 3.36 million times 4 is 13.44 million visits. Revenue: 13.44 million times £45 is about £605 million. So my first estimate is about £600 million a year.`,
          working: [
            '28m households x 25% = 7.0m dog-owning households',
            '7.0m x 1.2 dogs = 8.4m dogs',
            '8.4m x 40% = 3.36m dogs professionally groomed',
            '3.36m x 4 visits = 13.44m visits a year',
            '13.44m x £45 = £604.8m (45 x 13.44 = 40 x 13.44 + 5 x 13.44 = 537.6 + 67.2)',
            'Rounded at the end: about £600m',
          ],
          notes: 'The candidate speaks each step and gives a rounded answer. Keep the units visible: millions of dogs, millions of visits, then pounds.',
        },
        {
          kind: 'exhibit',
          heading: bi('A trade survey'),
          interviewer: `A trade survey has just come in. It splits dogs by coat type. How does this change your view?`,
          candidate: `Let me read it first. The table shows, by coat type, the share of all dogs, the share professionally groomed, visits a year and price per visit. The key point is that long and curly coats are 30% of dogs, but they are groomed far more often and at higher prices than the 40%, four visits and £45 I assumed. My simple averages probably understate the market. Let me recalculate by segment.`,
          exhibit: {
            title: bi('Grooming behaviour by coat type (illustrative survey)'),
            headers: ['Coat type', 'Share of all dogs', 'Share groomed professionally', 'Visits a year', 'Price per visit'],
            rows: [
              ['Long or curly', '30%', '85%', '6', '£55'],
              ['Medium', '20%', '45%', '4', '£45'],
              ['Short', '50%', '15%', '2', '£35'],
            ],
            note: 'Illustrative figures for practice only.',
          },
          notes: 'Say what the table shows and why it matters before calculating. The insight is that the average hides a segment that drives most of the revenue.',
        },
        {
          kind: 'maths',
          heading: bi('Recalculate by segment'),
          interviewer: `Please do that.`,
          candidate: `With 8.4 million dogs, long or curly coats give about £707 million, medium about £136 million and short about £44 million. That totals about £887 million, so roughly £0.9 billion. That is 50% higher than my first estimate. The reason is that the blended groomed share is 42%, but the blended frequency is nearly five visits, not four, and the blended price is about £52, not £45.`,
          working: [
            'Long or curly: 8.4m x 30% = 2.52m dogs; x 85% = 2.142m groomed; x 6 = 12.852m visits; x £55 = £706.86m',
            'Medium: 8.4m x 20% = 1.68m dogs; x 45% = 0.756m groomed; x 4 = 3.024m visits; x £45 = £136.08m',
            'Short: 8.4m x 50% = 4.2m dogs; x 15% = 0.63m groomed; x 2 = 1.26m visits; x £35 = £44.10m',
            'Total: 706.86 + 136.08 + 44.10 = £887.04m, so about £0.9bn',
            'Blended groomed share: (2.142 + 0.756 + 0.63) / 8.4 = 3.528 / 8.4 = 42%',
            'Blended visits: (12.852 + 3.024 + 1.26) / 3.528 = 17.136 / 3.528 = 4.86 a year',
            'Blended price: 887.04 / 17.136 = £51.8 a visit',
            'Check: 3.528m x 4.86 x £51.8 = about £888m. Rounded at the end.',
          ],
          notes: 'The reconciliation of blended averages with the first estimate is what separates a strong answer. A weaker answer replaces the number and does not explain the gap.',
        },
        {
          kind: 'brainstorm',
          heading: bi('What could be wrong?'),
          interviewer: `How confident are you, and what would you check next?`,
          candidate: `I'm fairly confident in the order of magnitude, between £0.6 billion and £0.9 billion, and more confident in the higher figure because it uses segment data. Three things could move it. First, the share of dogs that are groomed, which a survey of owners could confirm. Second, whether the survey over-represents groomed dogs, since people who use groomers answer grooming surveys. Third, regional price differences, because London prices are probably well above the average. A bottom-up check would be the number of grooming businesses times annual revenue per business.`,
          notes: 'The candidate gives a range, names the biggest uncertainty, and offers a cross-check. Sampling bias in a survey is a point many candidates miss.',
        },
        {
          kind: 'synthesis',
          heading: bi('Answer'),
          interviewer: `The investor is waiting. What is the answer?`,
          candidate: `The UK dog grooming market is roughly £0.9 billion a year. That is based on about 8.4 million dogs, of which around 42% are professionally groomed, nearly five times a year, at about £52 a visit. My simple first estimate of £0.6 billion was too low because long-coated dogs are groomed far more often and at higher prices. The main risk is that the survey overstates grooming use, so I'd test that first. The next step is a bottom-up check from the number of salons and mobile groomers.`,
          notes: 'Answer first, three supporting numbers, the main risk and the next step, in under thirty seconds.',
        },
      ],
    },
    {
      id: 'case-2',
      title: bi('Calder Kitchens: sales up, profit down'),
      format: 'candidate-led',
      level: 'senior-consultant',
      minutes: 28,
      summaryKo: '',
      stages: [
        {
          kind: 'prompt',
          heading: bi('The situation'),
          interviewer: `Our client is Calder Kitchens, a UK manufacturer of chilled ready meals, with annual revenue of about £230 million. Over two years, revenue grew by 15%, yet operating profit fell from £16 million to £6.9 million. The new chief executive has asked us to explain why and to say what to do. Where would you start?`,
          candidate: `Thank you. So the objective is to explain the fall in operating profit despite growth, and to recommend how to restore it. May I ask a few questions about scope and the business before I propose a structure?`,
          notes: 'The candidate repeats the objective in their own words and asks permission. Do not skip this even when the problem seems obvious.',
        },
        {
          kind: 'clarify',
          heading: bi('Clarifying questions'),
          interviewer: `Yes. Ask what you need.`,
          candidate: `Three questions. First, how does Calder sell: under its own brand, as supermarket own-label, or to food service? Second, is the profit target a specific figure, for example returning to the 8% margin of two years ago? Third, has anything big changed, such as a new factory, a new customer or a change in ingredient costs?`,
          notes: 'Each question links to a branch of the profit tree: revenue mix, goal and costs. It asks about changes, since a profit problem is usually a change problem.',
        },
        {
          kind: 'structure',
          heading: bi('Propose a structure'),
          interviewer: `Calder sells through three channels: its own brands in supermarkets, supermarket own-label, and food service. The aim is to get back to at least 8% margin within two years. There is a new production line, and some costs have risen. Over to you.`,
          candidate: `Thank you. Profit is revenue minus costs. I'll split revenue by channel, since the channels probably have different margins, and I'll split costs into variable costs, which move with volume, and fixed costs, which don't. My initial hypothesis is that growth came mostly from a lower-margin channel and that fixed costs rose to support it, so that extra revenue did not turn into extra contribution. To test that, I'd first like revenue and contribution by channel for both years, and then the change in fixed costs. Does that work?`,
          notes: 'The structure is tailored: revenue by channel, cost by behaviour. The hypothesis is specific, and the candidate names the first data request.',
        },
        {
          kind: 'exhibit',
          heading: bi('Channel data'),
          interviewer: `Here is the data, in £ million. Contribution means revenue less variable costs.`,
          candidate: `Let me read it. It shows revenue and contribution for each channel in FY22 and FY24, plus fixed costs and operating profit. The headline is that total revenue grew from £200 million to £230 million, but total contribution is flat at about £59.5 million and £59.7 million. Own-label revenue rose by £40 million while branded fell by £10 million. Own-label margin is lower and fell from 25% to 22%. So the extra revenue didn't add contribution. Fixed costs rose from £43.5 million to £52.8 million. I'd like to quantify the profit bridge.`,
          exhibit: {
            title: bi('Calder Kitchens: revenue and contribution by channel (£m, illustrative)'),
            headers: ['Channel', 'FY22 revenue', 'FY22 contribution', 'FY24 revenue', 'FY24 contribution'],
            rows: [
              ['Own brand', '80.0', '28.0 (35%)', '70.0', '22.4 (32%)'],
              ['Supermarket own-label', '90.0', '22.5 (25%)', '130.0', '28.6 (22%)'],
              ['Food service', '30.0', '9.0 (30%)', '30.0', '8.7 (29%)'],
              ['Total', '200.0', '59.5', '230.0', '59.7'],
              ['Fixed costs', '', '43.5', '', '52.8'],
              ['Operating profit', '', '16.0 (8.0%)', '', '6.9 (3.0%)'],
            ],
            note: 'Illustrative figures for practice only.',
          },
          notes: 'The candidate states the headline before details and spots the pattern (flat contribution, higher fixed costs). A weaker answer reads out every number.',
        },
        {
          kind: 'maths',
          heading: bi('Explain the profit fall'),
          interviewer: `Please quantify how much of the profit fall comes from contribution and how much from fixed costs.`,
          candidate: `Profit fell by £9.1 million, from £16.0 million to £6.9 million. Contribution rose by only £0.2 million, from £59.5 million to £59.7 million. Fixed costs rose by £9.3 million. So the £0.2 million gain less the £9.3 million cost rise gives the £9.1 million fall. In effect all of the fall is fixed costs, since contribution did not move. But contribution should have risen with revenue; at FY22 margins, £30 million of extra revenue would have added about £9 million. The mix shift and lower own-label margin cost us that.`,
          working: [
            'Profit change: 6.9 - 16.0 = -9.1',
            'Contribution change: 59.7 - 59.5 = +0.2',
            'Fixed cost change: 52.8 - 43.5 = +9.3',
            'Check: +0.2 - 9.3 = -9.1, which matches',
            'Own brand contribution: 22.4 - 28.0 = -5.6',
            'Own-label contribution: 28.6 - 22.5 = +6.1',
            'Food service contribution: 8.7 - 9.0 = -0.3',
            'Check: -5.6 + 6.1 - 0.3 = +0.2, which matches',
            'Average FY22 contribution margin: 59.5 / 200 = 29.75%; FY24: 59.7 / 230 = 25.96%, so about 26%',
            'Extra revenue at FY22 average margin: 30 x 29.75% = 8.9, about £9m (rounded at the end)',
          ],
          notes: 'Two checks that the parts sum to the whole make the maths easy to trust. The candidate also names the "what should have happened" benchmark.',
        },
        {
          kind: 'analysis',
          heading: bi('Why did fixed costs rise?'),
          interviewer: `Of the £9.3 million rise in fixed costs, £4.8 million is the new production line for own-label volume, £2.9 million is pay awards across the factories, and £1.6 million is everything else. Two of the larger own-label customers are asking for further price cuts.`,
          candidate: `So about half of the rise, £4.8 million, was a capacity decision made to serve own-label growth, and that growth earns the lowest margin. The pay awards of £2.9 million are largely outside our control in the short term. The £1.6 million is small, so I'd check it quickly but not lead with it. The important point is that the new line needs volume to pay back. At 22% contribution, the line needs about £22 million of extra revenue just to cover its £4.8 million cost. And if customers push prices down further, that gets worse.`,
          working: [
            'Check the split: 4.8 + 2.9 + 1.6 = 9.3',
            'Revenue to cover the line: 4.8 / 22% = 21.8, so about £22m',
          ],
          notes: 'The candidate separates what was a choice (the line) from what was not (pay), and links the facts to a decision. The quick payback sum is not asked for but is the kind of step a senior candidate adds.',
        },
        {
          kind: 'maths',
          heading: bi('How much price do we need?'),
          interviewer: `Own-label margins have slipped. If the client could push through a price increase on own-label with no loss of volume, how big would it need to be to restore the 25% contribution margin?`,
          candidate: `We're at £130 million of own-label revenue and £28.6 million of contribution, so variable costs are £101.4 million. If volumes and costs stay the same, a price rise of p adds p times £130 million straight to contribution. To restore a 25% margin on the new revenue R, I need R minus 101.4 to equal a quarter of R, so three quarters of R is 101.4, and R is £135.2 million. That is a 4.0% price rise and about £5.2 million more contribution. A 3% rise would recover £3.9 million, which is the pounds we lost, but not the full margin. I'd note this assumes no volume loss, which is optimistic when two customers are asking for cuts, so I'd treat 3% to 4% as the target range.`,
          working: [
            'Own-label variable costs: 130.0 - 28.6 = 101.4',
            'Target: R - 101.4 = 0.25R, so 0.75R = 101.4',
            'R = 101.4 / 0.75 = 135.2',
            'Price rise: 135.2 / 130 = 1.04, so 4.0%',
            'Contribution at that price: 135.2 - 101.4 = 33.8; check 25% x 135.2 = 33.8',
            'Gain: 33.8 - 28.6 = +5.2',
            'A 3% rise: 130 x 1.03 = 133.9; contribution 133.9 - 101.4 = 32.5, a gain of +3.9 (margin 32.5 / 133.9 = 24.3%)',
            'Profit effect: 6.9 + 3.9 = 10.8 at 3%; 6.9 + 5.2 = 12.1 at 4%',
          ],
          notes: 'Percentage margin on a new price is a common trap: a 3% rise restores the old contribution in pounds, but a 4% rise restores the margin percentage. Say which one you are solving for.',
        },
        {
          kind: 'brainstorm',
          heading: bi('What should the client do?'),
          interviewer: `What options would you put to the chief executive?`,
          candidate: `I'd group them into three. First, price and terms: seek a 3% to 4% increase from own-label customers, using ingredient cost indices and the cost of the new line as justification, and be ready to decline the least profitable contracts. Second, mix: protect and rebuild own brands, which earn 32% against 22%, through promotion and range renewal. Third, costs: make the new line earn its place by filling it with higher-margin volume, review the £1.6 million of other fixed costs, and look at productivity to offset pay awards. The main risk is dependence on a few big own-label customers, so I'd sequence price talks carefully and know our walk-away point.`,
          notes: 'The ideas are grouped, linked to the numbers found, and prioritised by value. A list of ten unconnected ideas is weak.',
        },
        {
          kind: 'synthesis',
          heading: bi('Recommendation'),
          interviewer: `The chief executive has five minutes. What do you say?`,
          candidate: `Calder's profit fell because growth came in the lowest-margin channel and needed £9.3 million of extra fixed costs. Revenue rose £30 million, but contribution was flat at about £60 million, so the whole £9.1 million fall in profit is the cost increase. I recommend three actions. First, seek a 3% to 4% price increase on own-label, worth about £4 million to £5 million a year. Second, shift volume towards own brands, which earn 32% against 22%. Third, make the new line earn its keep rather than adding more own-label capacity at current prices. The main risk is losing a large own-label customer, so we would model the downside before negotiating. Over the next two weeks, I'd validate the cost data by channel and prepare the customer plan.`,
          notes: 'It answers first, uses numbers from the case, covers risk and gives next steps. The £4 million to £5 million range comes from £3.9 million at 3% and £5.2 million at 4%.',
        },
      ],
    },
  ],
  questions: [
    {
      id: 'q01',
      q: 'Estimate how many cups of coffee adults in the UK buy outside the home in a year.',
      qKo: '',
      level: 'consultant',
      answer: `I estimate about 1.7 billion cups a year.

I'd go top-down. The equation is adults, times the share who buy coffee out of home, times cups per buyer per week, times 52.

The UK has about 68 million people, and I'd assume about 54 million adults. I'd assume 40% buy coffee out of home at least occasionally, which gives about 21.6 million buyers. I'd assume an average of 1.5 cups a week among buyers, because many buy a few times a week and a minority buy daily.

That gives 21.6 million times 1.5, or 32.4 million cups a week. Times 52 gives about 1,685 million, so about 1.7 billion.

A sense check: 1.7 billion cups over 54 million adults is about 31 cups per adult a year, or roughly one every twelve days. That feels plausible for an average that includes non-drinkers.

The biggest uncertainty is cups per buyer, so I would test that with a short survey or retailer data. I'd also check whether the question includes workplace machines.`,
      strongIncludes: [
        'States the equation before using numbers',
        'Uses round, labelled assumptions',
        'Shows each calculation step',
        'Sense-checks per adult',
        'Names the biggest uncertainty',
      ],
      summaryKo: '',
    },
    {
      id: 'q02',
      q: 'How much do learner drivers in the UK spend on professional driving lessons each year?',
      qKo: '',
      level: 'consultant',
      answer: `I estimate about £650 million a year.

I'd count new learners a year, then multiply by lessons and price. In steady state, the number of people starting to learn each year is roughly the size of one year-group times the share who eventually learn.

I'd assume about 700,000 people per single-year age group, and that about 60% will learn to drive, which gives roughly 420,000 learners a year. I'd assume each takes an average of 45 hours of professional lessons, and that an hour costs £35.

Hours: 420,000 times 45 is 18.9 million. Spend: 18.9 million times £35 is about £661 million, so roughly £650 million.

For a cross-check, there are perhaps 25,000 instructors. At about 20 teaching hours a week for 45 weeks, that is 900 hours each, so 22.5 million hours in total. That is the same order of magnitude as the 18.9 million I derived, which is encouraging.

I'd ask whether to include test fees, which are paid to the government, not to instructors. I've left them out.`,
      strongIncludes: [
        'Defines what is counted and excludes test fees',
        'Builds from new learners, then hours and price',
        'Does the arithmetic aloud',
        'Cross-checks with the supply side',
        'Rounds only at the end',
      ],
      summaryKo: '',
    },
    {
      id: 'q03',
      q: 'How many parcels are delivered to homes in the UK each year? Then say how you would check it.',
      qKo: '',
      level: 'consultant',
      answer: `I estimate about 1.5 billion parcels a year.

I'd start from households: about 28 million. I'd assume the average household receives one parcel a week. That is a mix of heavy online shoppers and households that rarely order. So 28 million times 52 gives about 1.46 billion, which I'd round to 1.5 billion.

To check it from the supply side, I'd assume around 60,000 drivers who deliver to homes, about 120 parcels a day each, and about 250 working days. That is 60,000 times 120, or 7.2 million a day. Times 250 gives 1.8 billion.

The two estimates, 1.5 and 1.8 billion, are within 20% of each other. I'd settle on a range of 1.5 to 1.8 billion. The supply-side figure is higher, partly because it includes parcels sent between businesses and re-deliveries, and partly because my driver numbers are uncertain.

If the client needed one number, I'd use 1.5 billion and flag that it excludes failed deliveries.`,
      strongIncludes: [
        'Uses both demand and supply methods',
        'Compares the two results',
        'Explains the gap',
        'Gives a range plus one number',
        'Stays simple and checkable',
      ],
      summaryKo: '',
    },
    {
      id: 'q04',
      q: 'A UK software company wants to sell payroll software to firms with 10 to 49 employees. Size the market in pounds and tell me what share a new entrant could realistically win.',
      qKo: '',
      level: 'manager',
      answer: `The total annual market is about £0.3 billion, and a new entrant could realistically win a low single-digit share, so about £5 million to £10 million within three years.

I'd split this into the total addressable market, the serviceable market, and the obtainable share.

Total: assume about 200,000 UK firms in the size band, which I would verify. If the average firm has 20 employees and pays £6 per employee per month, annual spend per firm is 20 times 6 times 12, which is £1,440. Times 200,000 gives about £288 million, roughly £0.3 billion.

Serviceable: many of these firms outsource payroll to accountants or already use bundled accounting software, so I'd assume 50% would consider standalone payroll software. That gives about £145 million.

Obtainable: a new entrant in a crowded market might win 5% of the serviceable market over three years, so about £7 million. That depends on price, sales channel and partnerships with accountants.

At manager level, I'd stress that the real question is whether the entrant can reach buyers economically. So I would test acquisition cost and churn next.`,
      strongIncludes: [
        'Separates total, serviceable and obtainable',
        'Calculates the total transparently',
        'Challenges whether the number is the real question',
        'Names the commercial test: cost to acquire, churn',
        'Gives a range, not false precision',
      ],
      summaryKo: '',
    },
    {
      id: 'q05',
      q: 'Revenue is £4.2 billion and is expected to grow by 7%. What will it be next year?',
      qKo: '',
      level: 'consultant',
      answer: `Revenue will be about £4.5 billion.

I'd build 7% from 10%, 5% and 1%. Ten per cent of £4.2 billion is £420 million. Five per cent is half of that, £210 million. One per cent is £42 million. Seven per cent is 5% plus 2%, so 210 plus 84 gives £294 million.

Adding that to £4.2 billion gives £4.494 billion, which I'd round to about £4.5 billion.

A quick check: 7% of 4 billion is 280 million, and 7% of 0.2 billion is 14 million, so 294 million in total. Same answer.

I'd say that last step aloud, because it shows the working and catches slips. I would also note that if the 7% were a nominal rate, I would want to ask about inflation before calling it real growth.

If asked for the increase only, the answer is about £294 million, so make sure to give the figure that was asked for.`,
      strongIncludes: [
        'Builds the percentage from 10%, 5% and 1%',
        'Gives the answer first',
        'Checks it a second way',
        'Answers what was asked (level or change)',
        'Rounds at the end',
      ],
      summaryKo: '',
    },
    {
      id: 'q06',
      q: 'Costs grow by 6% a year. Roughly how long until they double? And what annual growth do you need to double revenue in five years?',
      qKo: '',
      level: 'consultant',
      answer: `Costs double in about 12 years, and doubling in five years needs roughly 15% growth a year.

I use the rule of 72: divide 72 by the growth rate in per cent. For 6%, 72 divided by 6 is 12 years. As a check, 1.06 to the power 12 is about 2.01, so the rule works well here.

For the second part, I reverse it. Doubling in five years needs 72 divided by 5, which is about 14.4% a year. The precise figure is a little higher, at about 14.9%, because the rule slightly understates at higher rates. So I'd say "roughly 15%".

A third use: if growth is 3%, doubling takes about 24 years.

I would add a caveat. The rule is for compound growth at a steady rate, and it is accurate for rates between about 4% and 15%. At very high or very low rates, use a proper calculation.

In an interview, mention that this is an approximation, say what you are doing, and give the answer with "about".`,
      strongIncludes: [
        'Applies 72 divided by the rate correctly',
        'Reverses the rule for the second part',
        'Says it is an approximation',
        'Checks one result by compounding',
        'States the valid range of the rule',
      ],
      summaryKo: '',
    },
    {
      id: 'q07',
      q: 'A retailer has £840 million of revenue across 7 regions. What is the average per region? And what is 2/9 of £450 million?',
      qKo: '',
      level: 'consultant',
      answer: `The average is £120 million per region, and two ninths of £450 million is £100 million.

For the first part, 840 divided by 7 is easy if you split it: 700 divided by 7 is 100, and 140 divided by 7 is 20, so 120. A useful anchor is that 1 over 7 is about 0.143, so 7 times 120 is 840 and the answer checks.

For the second part, I'd divide by 9 first. 450 divided by 9 is 50, because 9 times 50 is 450. Then I'd double it. Two times 50 is 100. So £100 million.

Another handy anchor: one ninth is about 11.1%. So 2 ninths is about 22.2%, and 22.2% of 450 is about 100. Same answer.

A habit that helps: when dividing by an awkward number, look for a nearby multiple. For 7, think 70, 140 and 700. For 9, think 90 and 450. If the numbers do not divide cleanly, round to a friendly number, say that you have done so, and give a rounded answer.`,
      strongIncludes: [
        'Splits the number into easy multiples',
        'Divides before multiplying',
        'Checks by multiplying back',
        'Uses one-seventh and one-ninth anchors',
        'Gives units with the answer',
      ],
      summaryKo: '',
    },
    {
      id: 'q08',
      q: 'Revenue rose from £80 million to £92 million. Costs rose from £72 million to £86 million. What happened to the profit margin?',
      qKo: '',
      level: 'consultant',
      answer: `The margin fell from 10% to about 6.5%, a drop of about 3.5 percentage points, even though revenue grew by 15%.

Last year, profit was 80 minus 72, which is £8 million, so the margin was 8 divided by 80, or 10%.

This year, profit is 92 minus 86, which is £6 million. The margin is 6 divided by 92. I know 6 over 90 is 6.7%, and 92 is slightly bigger, so it is slightly lower, at about 6.5%. As a check, 92 times 6.5% is about 5.98, which is right.

So profit fell by £2 million, or 25%, while revenue grew by £12 million, which is 15%. Costs grew by £14 million, which is 19%, faster than revenue.

The insight is that costs grew faster than revenue. My next step would be to ask where the £14 million of extra costs came from, and whether prices or volumes drove the revenue growth.

I would note that margin falls are in percentage points, and profit falls are in per cent, so I'd say which one I'm using.`,
      strongIncludes: [
        'Calculates profit before margin',
        'Uses percentage points for margin changes',
        'Compares revenue and cost growth',
        'Sense-checks the division',
        'Ends with a business insight and next step',
      ],
      summaryKo: '',
    },
    {
      id: 'q09',
      q: 'A product sells for £40 with a variable cost of £28. Fixed costs are £12 million a year. How many units are needed to break even? What if the price rises by 10% with no change in costs?',
      qKo: '',
      level: 'consultant',
      answer: `Breakeven is 1 million units now, and 750,000 units after a 10% price rise.

Contribution per unit is price minus variable cost: 40 minus 28 is £12. Breakeven units equal fixed costs divided by contribution per unit, so 12 million divided by 12 is 1 million units.

With a 10% price rise, the price is £44. Contribution per unit becomes 44 minus 28, which is £16. Breakeven is 12 million divided by 16, which is 750,000 units.

The insight is that a 10% price rise increases unit contribution by 33%, from £12 to £16, because the whole price rise falls straight to contribution. So breakeven volume falls by 25%.

A related point: volume could fall when the price rises. The price rise remains worthwhile as long as the volume loss is below 25%, given the same fixed costs and variable costs, because we only need to sell 750,000 to break even. For profit rather than breakeven, the sum is different, so I would ask for volume and elasticity data.`,
      strongIncludes: [
        'Uses contribution per unit, not margin',
        'Calculates both breakeven points',
        'Explains why a price rise has leverage',
        'Notes the volume risk',
        'Keeps units and £ visible',
      ],
      summaryKo: '',
    },
    {
      id: 'q10',
      q: 'Sales were £120 million, £132 million and £138.6 million in three consecutive years. What were the growth rates, and what is the average annual growth over the two years?',
      qKo: '',
      level: 'consultant',
      answer: `Growth was 10% in the first year and 5% in the second, so the average compound growth is about 7.5% a year, not exactly the 7.5% you get by averaging.

Year one: 132 minus 120 is 12, and 12 divided by 120 is 10%.

Year two: 138.6 minus 132 is 6.6, and 6.6 divided by 132 is 5%. I can check that because 5% of 132 is 6.6.

For the two-year average, I'd note that total growth is 138.6 divided by 120, which is 1.155, or 15.5%. The simple average of 10% and 5% is 7.5%. The compound rate is the number that, applied twice, gives 1.155. Since 1.075 times 1.075 is about 1.156, 7.5% is a close approximation, and I'd say "about 7.5%".

If the two rates were very different, such as 30% and negative 10%, the simple average would mislead, so I'd calculate the compound rate properly.

The business insight is that growth halved in year two. I would ask why before assuming it is permanent.`,
      strongIncludes: [
        'Computes each year on its own base',
        'Distinguishes simple average from compound growth',
        'Checks 5% of 132',
        'States total growth of 15.5%',
        'Asks why growth slowed',
      ],
      summaryKo: '',
    },
    {
      id: 'q11',
      q: 'A company with revenue of £3.6 billion improves its margin by 0.8 percentage points. How much extra profit is that?',
      qKo: '',
      level: 'consultant',
      answer: `It is about £29 million of extra annual profit.

I'd manage the zeros. £3.6 billion is 3,600 million. 0.8% is 0.008. Multiplying 3,600 by 0.008 is the same as 3,600 times 8, divided by 1,000. 3,600 times 8 is 28,800, divided by 1,000 is 28.8. So £28.8 million, which I'd round to about £29 million.

An easier route: 1% of 3,600 million is 36 million. 0.8% is four fifths of that, and four fifths of 36 is 28.8. Same answer.

A sense check: a margin change of under 1 point on a few billion of revenue must be tens of millions, not hundreds or single millions, so £29 million is the right order of magnitude.

The point of the exercise is to avoid slipping on zeros. I always convert to millions first, write the unit beside the number, and check the order of magnitude at the end. If I'm unsure, I say the number in words: "twenty-eight point eight million".`,
      strongIncludes: [
        'Converts to millions before multiplying',
        'Gives a second route to the same answer',
        'Checks order of magnitude',
        'Keeps units next to numbers',
        'Rounds at the end',
      ],
      summaryKo: '',
    },
    {
      id: 'q12',
      q: 'Four UK competitors have these market shares and growth rates: A 32% share and +1% growth; B 24% and +6%; C 18% and +9%; D 26% and -2%. What does this tell you about the market?',
      qKo: '',
      level: 'senior-consultant',
      answer: `The market is growing slowly, at about 3% a year, and B and C are taking share from A and D.

First, the overall growth rate is the share-weighted average: 0.32 times 1, plus 0.24 times 6, plus 0.18 times 9, plus 0.26 times negative 2. That is 0.32 plus 1.44 plus 1.62 minus 0.52, which is 2.86%, so about 2.9%.

Anyone growing slower than the market is losing share. A grows at 1% and D declines, so both lose. B and C grow faster than the market and gain.

New shares after a year, with the total scaled to 100: A is 32.32 divided by 102.86, which is about 31.4%. B is about 24.7%, C about 19.1% and D about 24.8%. So A loses 0.6 points, D loses 1.2 points, B gains 0.7 and C gains 1.1.

The implication is that the largest player is not the fastest. I would ask what B and C are doing differently, and whether D's decline is structural. Also, I'd check that the growth rates are for the same period and the same definition of the market.`,
      strongIncludes: [
        'Calculates market growth as a weighted average',
        'Links growth versus market to share movement',
        'Quantifies the share shift',
        'States the insight before the detail',
        'Asks about comparability',
      ],
      summaryKo: '',
    },
    {
      id: 'q13',
      q: 'A bar chart shows customer satisfaction rising from 78 to 81 out of 100 after a service redesign. The vertical axis runs from 76 to 82. The director says it proves the redesign worked. What do you say?',
      qKo: '',
      level: 'consultant',
      answer: `I would not yet call it proof. The chart makes a small change look large, and it does not show cause.

First, the axis. Because it starts at 76, not 0, the bar for 81 looks more than twice the height of the bar for 78, although the real change is 3 points, about 4% in relative terms. Truncated axes exaggerate differences.

Second, size and significance. I'd ask for the sample size and the margin of error. If each score comes from 200 responses, a three-point move can easily be noise.

Third, cause. Other things may have changed over the same period: a seasonal effect, a new pricing plan or a different customer mix. A good test is to compare the redesigned service with a similar group that did not get it, or to look at the trend before the change.

So my view is that satisfaction may have improved, but I would not claim the redesign caused it yet. I'd ask for the underlying data, the sample and a comparison group. If it holds up, I'd express the gain in business terms, such as repeat purchase or complaints.`,
      strongIncludes: [
        'Spots the truncated axis',
        'Quantifies the real size of the change',
        'Asks about sample size and noise',
        'Separates correlation from cause',
        'Suggests a comparison group',
      ],
      summaryKo: '',
    },
    {
      id: 'q14',
      q: 'A retailer reports revenue up 12% and operating cash flow down 8% over the same year. What could explain this, and what would you check first?',
      qKo: '',
      level: 'manager',
      answer: `The most likely explanation is that cash is being absorbed by working capital or one-off items, so I would check working capital first.

There are four candidate explanations.

First, working capital. Faster growth often needs more stock, and customers or suppliers may have changed payment terms. If stock grew faster than sales, or if suppliers were paid sooner, cash falls even as profit rises.

Second, profit quality: if revenue growth came from discounts or lower-margin lines, operating profit may be lower, so I'd look at gross margin.

Third, one-offs: restructuring payments, tax timing or the payment of an old liability can depress cash in one year.

Fourth, accounting: revenue may be recognised before cash is collected, for example through longer credit for large customers.

I'd start by comparing the cash flow statement with the income statement, then calculate stock days, debtor days and creditor days for both years. If the days have lengthened, the cause is working capital. If not, I'd move to margins and one-offs.

The implication for a client is that growth is being funded by the balance sheet, so I'd check headroom on the lending facilities.`,
      strongIncludes: [
        'Leads with the most likely cause',
        'Groups explanations into a few buckets',
        'Names a precise first analysis',
        'Uses stock, debtor and creditor days',
        'Links to the client implication',
      ],
      summaryKo: '',
    },
    {
      id: 'q15',
      q: 'The punctuality of a UK regional train operator has fallen from 91% to 84% of trains arriving on time. How would you structure the problem?',
      qKo: '',
      level: 'senior-consultant',
      answer: `I'd first confirm the objective and the measure, then split causes into those inside and those outside the operator's control, and test the biggest first.

Clarifying: what counts as on time, which routes, and over what period? Is the target to return to 91%?

My structure has three layers. First, where: which routes, times of day and stations account for most of the lost punctuality? I'd expect a few routes to explain most of it. Second, what type of delay: train faults and crew issues, which the operator controls; infrastructure faults and signalling, which the network owner controls; and external events such as weather or incidents. Third, why now: what changed between the two periods, for example timetable changes, new trains, staff shortages or engineering works.

My hypothesis is that a small number of routes and a single cause, such as crew availability, explain most of the fall. I'd test that by asking for delay minutes by route and by cause code for both periods.

I'd prioritise causes by delay minutes, since an issue that costs 60% of minutes matters more than one with a good story. Then I would define actions by cause.`,
      strongIncludes: [
        'Clarifies the measure and the target',
        'Uses a MECE split: where, what, why now',
        'Separates controllable from external causes',
        'States a testable hypothesis',
        'Names the first data request',
      ],
      summaryKo: '',
    },
    {
      id: 'q16',
      q: 'Why do you want to work in consulting?',
      qKo: '',
      level: 'consultant',
      answer: `I want to move into consulting because I want to spend my time on varied, difficult problems for senior decision-makers, and my current work has shown me I'm best at exactly that.

In my last role, I led a cost review across three business units. I enjoyed the part where we had to turn messy data into a recommendation for the leadership team, and I learned most when the answer contradicted our first assumption. That experience told me I want more of that kind of work, faster and across more sectors.

Second, consulting gives me the chance to learn how different organisations work, and to build skills in structuring, analysis and communication that I can use throughout my career.

Third, I want to be accountable for an outcome the client can see. I would like to see my recommendation implemented, not only written up.

I know consulting is demanding, with travel, long hours and constant change. I have already worked on projects with tight deadlines and I like that pace. I've also spoken to people in consulting about their daily work, so my expectations are realistic.`,
      strongIncludes: [
        'Gives a clear reason in the first sentence',
        'Backs it with one specific experience',
        'Links to skills the role needs',
        'Shows realistic expectations',
        'Avoids generic phrases about variety',
      ],
      summaryKo: '',
    },
    {
      id: 'q17',
      q: 'Why do you want to join this firm, and not another consultancy?',
      qKo: '',
      level: 'consultant',
      answer: `I want to join this firm because its work in the practice I'm applying to matches the problems I've already worked on, and because the people I met showed me a way of working I'd like to be part of.

I'd make this specific, using three points that I have researched, not marketing phrases.

First, the work. I would name the practice and a type of project from the firm's own published material, and explain how it connects to my background. For example: "I've spent four years on operations improvement in manufacturing, and I saw your work on supply chain redesign for UK manufacturers."

Second, the people. I'd mention one or two conversations, for example with a consultant at an event, and what I learned about how teams work.

Third, the way I'd grow. I would say what I'd like to learn here, and how I would contribute in my first year.

I would not criticise other firms. If asked about alternatives, I'd say I applied to others for the same reasons, and explain why this one is my first choice. I would prepare this answer separately for each firm, since interviewers can tell when a response is generic.`,
      strongIncludes: [
        'Uses researched, specific reasons',
        'Links the firm\'s work to own experience',
        'Mentions people met, truthfully',
        'Avoids criticising other firms',
        'Is tailored for each firm',
      ],
      summaryKo: '',
    },
    {
      id: 'q18',
      q: 'Why do you want to work in the UK, and what would you say to a client who is concerned about your English or your understanding of UK business?',
      qKo: '',
      level: 'consultant',
      answer: `I want to work in the UK because it is a mature, diverse market where I can learn from complex projects, and I have prepared specifically to be effective with UK clients.

For the first part, I'd give one or two real reasons. For example: the range of sectors and international clients that consultancies serve from the UK, the chance to work in a market where regulation and competition are well developed, or personal ties such as studying or living here. I would be honest about practical points, such as my right to work and whether I need sponsorship, and I'd check the current rules on the UK government website before the interview.

For a client concern, I would not be defensive. I'd say: "That's a fair question. I've worked in English for several years, I've studied or worked in UK settings, and I've spent time learning how UK organisations make decisions. I'd always check that my message is clear, and I'd ask my team for feedback early."

I would add one strength: that I bring a different perspective, for example knowledge of Asian markets or supply chains, which clients with international exposure value.`,
      strongIncludes: [
        'Gives a real, specific reason for the UK',
        'Is honest about sponsorship and rules',
        'Answers a client concern calmly',
        'Offers evidence of English and UK exposure',
        'Names a distinct strength',
      ],
      summaryKo: '',
    },
    {
      id: 'q19',
      q: 'Tell me about a time you disagreed with a more senior colleague. What did you do and what happened?',
      qKo: '',
      level: 'senior-consultant',
      answer: `I'll give you an example where I disagreed with my director about a launch date, and how I handled it.

Situation: I was running a system migration. My director wanted to go live before quarter end. I believed our testing was not complete, and that a failure would cost more than a short delay.

Action: I did not argue in the meeting. I asked for ten minutes the next day and brought one page of evidence: the open defects, the risk of a failed launch measured in lost sales, and two options. The first was to launch on time with a reduced scope. The second was a two-week delay with full scope. I said clearly that it was his decision, and I asked what he was most worried about, which was a commitment he had made to the board.

Result: he chose the reduced-scope launch, and we completed the rest two weeks later. There were no major incidents. I learned that disagreement works best when I understand the other person's constraint, bring options, and accept that the decision may be theirs.

If I had to do it differently, I would have raised the testing risk a week earlier.`,
      strongIncludes: [
        'Uses a real, specific example',
        'Disagrees respectfully, in private, with evidence',
        'Offers options, not just objections',
        'Accepts the decision-maker\'s role',
        'Ends with a result and a lesson',
      ],
      summaryKo: '',
    },
  ],
  mistakes: [
    bi('Starting to calculate or analyse before clarifying the objective, then solving a different problem from the one asked.'),
    bi('Using a memorised framework that does not fit the case, instead of a structure built from the question.'),
    bi('Burying the answer: giving a long explanation first and the conclusion at the end, or not at all.'),
    bi('Going silent for a long time when thinking. Interviewers cannot give credit for thoughts they cannot hear.'),
    bi('Making arithmetic slips because of rushing, losing zeros, or mixing units (millions and billions), and then not sense-checking.'),
    bi('Reading out an exhibit number by number, and not saying the one insight that matters and what to do next.'),
    bi('Clinging to a hypothesis after the data has contradicted it, or never forming one.'),
    bi('Ending with a recap of what you did, instead of a recommendation, risks and next steps.'),
    bi('Giving rehearsed, generic fit answers that could belong to any candidate and any firm.'),
    bi('Treating a challenge from the interviewer as criticism, either collapsing at once or arguing defensively.'),
  ],
  koreanTips: [
    {
      title: bi('Put the answer first'),
      body: bi('In Korean business writing, context and reasons often come before the conclusion. In an English case interview, this reads as unclear or slow. Start with your conclusion in one sentence, then give two or three reasons. If you feel it is too direct, use a short signpost such as "My answer is…" or "In short…", which is perfectly polite in English.'),
      example: {
        weak: 'There are several factors. The market is changing, and the competitors are also moving, and our costs are increasing, so maybe we should consider reducing the price.',
        strong: 'I recommend we do not reduce the price. There are two reasons. First, our costs are rising, so we cannot afford it. Second, our competitors would match it.',
      },
    },
    {
      title: bi('Think aloud in short, structured pieces'),
      body: bi('Many candidates stay silent while they calculate, because careful thinking is valued. In an interview, silence hides your reasoning. Say what you are doing in short sentences: what you are about to do, the step, and the result. You may ask for thirty seconds to think, but do it once, not repeatedly, and use signposting such as "First… Second… Third…" to keep your thinking easy to follow.'),
      example: {
        weak: '(Silence for forty seconds, then) The answer is 600 million.',
        strong: 'Let me calculate that. Seven million households, times 1.2 dogs, is 8.4 million dogs. Now I take 40%, which is about 3.4 million. So far so good. Next, visits and price.',
      },
    },
    {
      title: bi('Push back politely, with evidence'),
      body: bi('Disagreeing with a senior person can feel rude. In a case, interviewers sometimes push back to see whether you hold a reasoned view. Do not simply agree, and do not argue emotionally. Acknowledge the point, then explain your reasoning with a fact or number, and be ready to change your view if they give new information. Phrases such as "I see your point, but" and "Could I explain my thinking?" are normal and respectful.'),
      example: {
        weak: 'Yes, you may be right. (Then silently changes the answer.)',
        strong: 'That is a fair challenge. I still lean towards the first option, because it earns 32% against 22% margin. If the customer risk is larger than I assumed, I would change my view. Can you tell me more about that risk?',
      },
    },
    {
      title: bi('Small talk is part of the interview'),
      body: bi('Interviews often begin with a few minutes of informal conversation, such as your journey or the weather. It can feel like wasted time, but interviewers use it to judge whether you are pleasant to work with. Reply in two or three sentences, and then ask a short question back. Prepare two or three safe topics, such as your travel, your city, or something you read this week. Keep it warm and brief, and avoid politics.'),
      example: {
        weak: 'It was fine. (Silence.)',
        strong: 'The journey was fine, thank you. The train was on time, which was a pleasant surprise. Have you had a busy week?',
      },
    },
    {
      title: bi('Handling "I don\'t know"'),
      body: bi('Saying only "I don\'t know" ends the conversation, and guessing silently feels risky. The best approach is to say what you do know, make a reasoned assumption, and show how you would find out. In sizing and business questions, a clearly labelled assumption is always better than a refusal. In fit questions, if you have no example, say so and offer the nearest one.'),
      example: {
        weak: 'I don\'t know the average price of a haircut in the UK.',
        strong: 'I don\'t know the exact figure, so I would assume about £25 for an average cut, since a basic cut outside London is about £15 to £20 and London is higher. I would check it against a few salon price lists.',
      },
    },
    {
      title: bi('Balance humility with ownership'),
      body: bi('Korean workplaces value modesty and the team. In an English fit interview, "we" for everything makes it unclear what you did. Use "I" for your own decisions and actions, and "we" for the team result. This is not boasting; it is giving the interviewer the evidence they need. Give one concrete number for your result.'),
    },
  ],
  glossary: [
    { en: 'Case interview', ko: '케이스 인터뷰', definition: { en: 'A live business problem that the candidate analyses and solves aloud with an interviewer.', ko: '' } },
    { en: 'Candidate-led case', ko: '지원자 주도형 케이스', definition: { en: 'A case where the candidate sets the structure and decides what to analyse next.', ko: '' } },
    { en: 'Interviewer-led case', ko: '면접관 주도형 케이스', definition: { en: 'A case where the interviewer asks a fixed sequence of questions for the candidate to answer.', ko: '' } },
    { en: 'MECE', ko: 'MECE (상호배타적·전체포괄적 분류)', definition: { en: 'Mutually exclusive, collectively exhaustive: parts that do not overlap and together cover everything.', ko: '' } },
    { en: 'Issue tree', ko: '이슈 트리', definition: { en: 'A diagram that splits a question into smaller, testable questions.', ko: '' } },
    { en: 'Hypothesis', ko: '가설', definition: { en: 'A testable answer proposed early, to be confirmed or rejected with data.', ko: '' } },
    { en: 'Market sizing', ko: '시장 규모 추정', definition: { en: 'Estimating a quantity or market value from reasoned assumptions.', ko: '' } },
    { en: 'Top-down estimate', ko: '탑다운 추정', definition: { en: 'Starting from a large population and narrowing it to the relevant segment.', ko: '' } },
    { en: 'Bottom-up estimate', ko: '바텀업 추정', definition: { en: 'Starting from one unit, such as a shop, and scaling up to the whole market.', ko: '' } },
    { en: 'Contribution margin', ko: '공헌이익률', definition: { en: 'Revenue less variable costs, shown as a pound amount or a percentage of revenue.', ko: '' } },
    { en: 'Fixed and variable costs', ko: '고정비와 변동비', definition: { en: 'Fixed costs stay the same as volume changes; variable costs rise and fall with volume.', ko: '' } },
    { en: 'Breakeven', ko: '손익분기점', definition: { en: 'The volume at which contribution covers fixed costs, so profit is zero.', ko: '' } },
    { en: 'Operating profit margin', ko: '영업이익률', definition: { en: 'Operating profit divided by revenue, usually as a percentage.', ko: '' } },
    { en: 'Percentage point', ko: '퍼센트포인트(%p)', definition: { en: 'The arithmetic difference between two percentages, for example 10% to 6.5% is a 3.5 point fall.', ko: '' } },
    { en: 'Compound annual growth rate (CAGR)', ko: '연평균 성장률(CAGR)', definition: { en: 'The steady yearly growth rate that would take a value from its start to its end figure.', ko: '' } },
    { en: 'Rule of 72', ko: '72의 법칙', definition: { en: 'A shortcut: divide 72 by the annual growth rate in per cent to estimate the years to double.', ko: '' } },
    { en: 'Market share', ko: '시장점유율', definition: { en: 'A firm\'s sales as a percentage of total market sales.', ko: '' } },
    { en: 'Exhibit', ko: '자료(차트·표)', definition: { en: 'A chart or table handed to the candidate during a case.', ko: '' } },
    { en: 'Synthesis', ko: '종합 결론', definition: { en: 'A short answer to the original question: recommendation, reasons, risks and next steps.', ko: '' } },
    { en: 'Pyramid principle', ko: '피라미드 원칙', definition: { en: 'Barbara Minto\'s method of stating the conclusion first, then grouping the supporting reasons.', ko: '' } },
    { en: 'STAR', ko: 'STAR (상황·과제·행동·결과)', definition: { en: 'Situation, task, action, result: a structure for behavioural answers.', ko: '' } },
    { en: 'Working capital', ko: '운전자본', definition: { en: 'Cash tied up in stock and money owed by customers, less money owed to suppliers.', ko: '' } },
    { en: 'Own-label (private label)', ko: '자체 브랜드(PB)', definition: { en: 'Products made for a retailer and sold under the retailer\'s own brand.', ko: '' } },
  ],
  marketNotes: [
    { market: 'us', note: bi('In US interviews, expect the same core skills, with US dollars, US spelling and larger figures, such as a population of roughly 335 million. Practise using local anchors if you apply there, and check the firm\'s own guidance on format.') },
    { market: 'ca', note: bi('For Canada, use Canadian dollars and local anchors, such as a population of roughly 40 million. Interviews may be in English or French depending on the office, so ask the recruiter.') },
    { market: 'au', note: bi('For Australia, use Australian dollars and a population of roughly 27 million. Informal, friendly conversation is common, so practise relaxed small talk as well as formal answers.') },
    { market: 'nz', note: bi('For New Zealand, the market is small, with roughly 5 million people. Sizing anchors differ from the UK, so rebuild your key numbers for the local market before the interview.') },
  ],
  sources: [],
};
