# Interview prep: plan

Status: **Shipped to a preview (2026-12-13); production waits for approval.** The decisions in section 8 were approved as recommended.

## 1. What we are building
A consulting interview section with three parts:
- **Fundamentals:** case interview craft.
- **Specialisms:** eight modules, each with its own body of knowledge, worked cases and technical questions.
- **Practice area:** a timer, mental-maths drills, flashcards and step-by-step cases.

It is aimed at Korean candidates, with a "for Korean candidates" section and an EN/KO glossary in every module.

It sits in the Prepare nav group next to the existing role interview kits (`#/interview`), which stay as they are.

## 2. Information architecture and URLs

| URL | Page |
|---|---|
| `/interview-prep` | Hub: what the section is, how to use it, cards for fundamentals, the 8 specialisms and practice |
| `/interview-prep/case-interviews` | Fundamentals module |
| `/interview-prep/specialisms/<slug>` | One page per specialism (slugs below) |
| `/interview-prep/practice` | Timer, mental-maths drill, flashcards (filter by specialism and level), case walk-through picker |

Specialism slugs: `m-and-a`, `carve-outs`, `digital-transformation`, `operating-model`, `agile`, `cost-performance`, `tech-data-ai`, `fs-regulation`.

**Each module page** has an "on this page" contents list, then these sections:
1. Overview
2. What interviewers test
3. Body of knowledge
4. Frameworks
5. Worked cases
6. Technical questions
7. Common mistakes
8. For Korean candidates
9. Glossary
10. Market notes
11. Sources

In the cases and questions sections, answers are collapsed by default so readers try first.

### Decision 1: real paths, not hash routes, for this section (recommended)
The app uses hash routes (`#/builder`). Search engines ignore everything after `#`, so hash pages can't rank. This section is the SEO and monetisation surface, so it uses real paths:
- **Static pages for crawlers:** at build time, a prerender step writes `dist/interview-prep/**/index.html` for every page. Each file has the full content, its own `<title>`, meta description, canonical link and JSON-LD. Crawlers get complete HTML without running JavaScript.
- **Router:** the app router learns these paths through the History API. Clicking a `#/…` link from a `/interview-prep` page goes to `/#/…`, via one delegated click handler in main.ts. The rest of the app is unchanged.
- **Hosting:** the Workers assets config already falls back to the SPA, and prerendered files are served directly. The embedded fallback worker needs one change: also try `<path>/index.html`.
- **Language:** prerendered pages use the default language (Korean headings, English model answers). The language switch works as usual after the page loads. English-language URLs (`/en/interview-prep/…`) are deferred.

The alternative is hash routes only. That is simpler, but the pages would be invisible to search, so I don't recommend it.

### Decision 2: code layout
- **`src/content/interview/`:** the schema plus one data file per module, in `modules/<slug>.ts`. This is the pure content layer.
- **`src/views/interview/`:** a new pure layer of HTML-string renderers for module pages. The prerender script runs them in Node and the pages run them in the browser, so the HTML is identical. It may import only content and core, and the architecture test treats it as pure.
- **`src/core/prep/`:**
  - mental-maths problem generator: seeded, with answer tolerance rules;
  - flashcard scheduling: simple Leitner boxes;
  - progress model;
  - unit tests for all three.
- **`src/services/prepProgress.ts`:** saves progress in localStorage under `qt:prep`. It is included in backup and in "wipe all", and synced across tabs like the CVs.
- **`src/pages/interviewPrep/`:** the hub, module, and practice pages. These hold event wiring only.
- **`scripts/prerender-interview.mjs`:** runs after `vite build` and writes the static pages, `sitemap.xml` and `robots.txt`.
- **Bundle:** each module is loaded with a dynamic `import()` when its page opens, so the main bundle stays the same size. The content is roughly 90k words, about 600–700 KB raw and about 180 KB gzipped, split across 9 chunks.

## 3. Content
- **Contract:** the schema is in `SCHEMA.md` and `src/content/interview/schema.ts`; house style is in `STYLE.md`.
- **Specialism modules** each have: overview, what interviewers test, body of knowledge, frameworks (with when not to use them), 2 original worked cases (one candidate-led, one interviewer-led), 15–20 technical questions (at least 3 marked as Manager stretch), common mistakes, Korean-candidate tips, glossary, market notes and sources.
- **The fundamentals module** covers:
  - case formats;
  - firm types and how their interviews differ;
  - structuring and issue trees;
  - the hypothesis-driven approach;
  - market sizing, mental maths and charts;
  - synthesis and fit;
  - a 4-week prep plan;
  - 2 worked cases and 15–20 drill prompts.
- **Specialism scope** (each writer gets this brief):
  - **M&A:** commercial due diligence (market, competition, customers, plan), synergy types and phasing, valuation basics (DCF, multiples, why buyers overpay), deal process, PMI (Day 1, the first 100 days, integration management office (IMO), cultural integration).
  - **Carve-outs:** separation strategy (sale, spin, IPO), perimeter definition, entanglement analysis, TSAs (scope, pricing, exit), Day 1 readiness, stranded costs, standalone cost base, clean teams.
  - **Digital transformation:** value-led roadmaps, customer journeys, product operating model, legacy modernisation options, change and adoption, benefits tracking, why programmes fail.
  - **Operating model design:** design principles, OM canvas (in our own words, credited), structure archetypes, spans and layers maths, decision rights (RACI and its limits), sourcing (in-house, outsource, offshore, GBS), location strategy.
  - **Agile and agile at scale:** team versus portfolio agility; Scrum and Kanban basics; a critique of SAFe, LeSS and Spotify-model claims; flow metrics (cycle time, throughput, WIP, flow efficiency); agile in regulated financial services (controls, segregation of duties, audit).
  - **Cost and performance improvement:** cost baselining, zero-based budgeting, procurement levers, spans and layers, lean, demand management, cost versus capability trade-offs, making savings stick.
  - **Technology strategy, data and AI:**
    - IT strategy and architecture basics, cloud economics, build versus buy;
    - data strategy, governance and data products;
    - AI use-case prioritisation, generative AI risks and controls, EU AI Act basics (sourced).
  - **FS regulation context:**
    - UK operational resilience (important business services, impact tolerances);
    - Consumer Duty (outcomes, fair value);
    - DORA (EU);
    - UK critical third parties;
    - SM&CR;
    - notes for US, CA, AU and NZ only where they really differ (for example APRA CPS 230).
    - Every date and threshold is sourced.

## 4. Interactive features
| Feature | Where | Notes |
|---|---|---|
| Step-by-step case | Module pages and the practice page | "Reveal next stage" button, with the candidate answer hidden until revealed. Works without JS: all stages render inside `<details>`. |
| Timer | Practice page and each case | Presets of 2 min (structure), 5 min (sizing) and 25 min (full case); start, pause and reset; an `aria-live` announcement at the end. |
| Mental-maths drill | Practice page | Generated problems: percentages, growth, breakeven, NPV-lite, unit conversions (m/bn). Includes a tolerance rule (±2% unless exact), a streak counter, best score and keyboard entry. |
| Flashcards | Practice page | Built from the technical questions across all modules. Filter by module and level; "knew it / review again" moves cards between Leitner boxes. |
| Progress | Everywhere | Cases completed, questions marked known, drill best scores, saved under `qt:prep` on the device. |

## 5. SEO and monetisation
- **Per page:** a `<title>` and meta description from `seo`, a canonical URL, Open Graph tags, `lang="ko"`, and a breadcrumb (BreadcrumbList JSON-LD).
- **FAQ markup:** module pages add `FAQPage` JSON-LD for the technical questions.
  - Caveat: since 2023 Google shows FAQ rich results only for government and health sites. The markup is still valid and other engines read it, but it won't produce rich results on Google.
  - It costs nothing to add, so I'll add it, but it's not a ranking plan.
  - What actually helps is crawlable full-text pages, good titles, internal links, and `sitemap.xml`.
- **Ad slots:** reserved `<aside class="ad-slot">` blocks with a fixed min-height so the layout doesn't jump.
  - **Placement:** only on content pages, after the body of knowledge and before the common mistakes. Never inside a case, question, tool or the CV builder.
  - **Shipped disabled:** the slots render nothing until an ad provider is configured in one place.
  - **Decision for you:** most ad networks set cookies and track visitors, which needs a UK GDPR/PECR consent banner and conflicts with "personal data stays on the device". Ads would only ever run on the public content pages, never near CV data. Choosing a network and consent tool is a later decision.

## 6. Phases and agents
| Phase | Who | Output |
|---|---|---|
| 2a Content | 9 `content-writer` (sonnet) agents, in batches of 5 and 4 | `modules/<slug>.ts`, Korean fields empty |
| 2b Translation | `content-writer` (sonnet), split into 2–3 agents by module | Korean fields filled |
| 2c Validation | `checker` (haiku) | `test/interview.test.ts` passes |
| 3 Build | sonnet agents: (a) views, the hub, module pages and routing; (b) the practice tools, core/prep and their tests; (c) prerender, SEO, sitemap and the embed fix | Working pages |
| 4 Verify | `checker` (haiku): schema, build, lint, tests, links, glossary consistency; `reviewer` (opus): 3 modules in depth (M&A, carve-outs, operating model) | Fix list, then fixes by sonnet, then the checker again |
| 5 Ship | me | PR from `feature/interview-prep`, a Cloudflare preview version (uploaded without deploying, so production is untouched), then production only after your approval |

The agent definitions are in `.claude/agents/` (`content-writer.md`, `checker.md`, `reviewer.md`), so a new specialism can be added later with one writer run, one translation run and one checker run.

## 7. Risks
- **Content accuracy and originality.** This is the main risk. Mitigations: the schema rules, sources for time-sensitive facts, and the opus reviewer.
- **Path routing touches the app shell.** The existing smoke and flow browser tests are re-run in full.
- **Preview URL.** Workers preview URLs need `preview_urls` enabled, and the workers.dev URL isn't reachable from my container. I'll verify the preview through the Cloudflare API, and you check it on your phone.
- **Content volume.** If a module comes back thin or wrong, it's re-run on its own rather than patched by hand.

## 8. Decisions needed from you
1. Real paths for this section, as in Decision 1? (Recommended: yes.)
2. Ads: ship the slots disabled now and choose a network later? (Recommended: yes.)
3. Nav label: "Consulting interviews / 컨설팅 면접" in the Prepare group. OK?

## 9. Shipped and deferred

### Shipped
- **Nine modules**, bilingual and all passing `test/interview.test.mjs`: fundamentals plus all 8 specialisms. About 100k words of English, with Korean headings, tips, glossary, question translations and summaries. Each module is its own 87–104 KB chunk, loaded on demand.
- **Pages:** the hub, the module pages and the practice page at real paths (`/interview-prep/…`), in the Prepare nav group. A link to an existing `#/` page from a prep page lands correctly, and Back works.
- **Module page features:** an "On this page" list, step-through cases with per-case timers, collapsible questions with "I knew this / review again", glossary tables and dated sources.
- **Practice page:** a timer, a mental-maths drill (seeded generator with a tolerant answer parser), Leitner flashcards built from every technical question, and "practise a case".
- **Progress:** saved under `qt:prep`, included in backup and "wipe all", and synced across tabs.
- **SEO:** every prep page is prerendered at build time. Each has its own title, description, canonical, Open Graph tags, and BreadcrumbList JSON-LD, plus FAQPage JSON-LD on module pages. There are also `sitemap.xml` and `robots.txt`. The pages are readable with JavaScript off.
- **Bundle:** the prep pages are lazy-loaded; the main bundle is +15 KB against the start.
- **Ad slots:** wired but disabled (`AD_CONFIG.enabled = false`), so nothing renders.
- **Agents:** `.claude/agents/` holds `content-writer` (sonnet), `checker` (haiku) and `reviewer` (opus) for future specialisms.
- **Review:**
  - an opus review in depth of M&A, carve-outs and operating model, and a regulation-claims review of FS regulation, tech/data/AI, agile and cost;
  - every MUST-FIX and SHOULD-FIX was applied, and a fresh opus re-check passed all must-fix items;
  - the checker passes: types, tests, build, links, sources, glossary consistency.

### Deferred
- **English-language URLs** (`/en/interview-prep/…`) with hreflang. The prerendered pages use the Korean UI, with English model answers.
- **Choosing an ad network and consent banner.** Ads must stay off the CV builder.
- **An opus in-depth review of fundamentals, digital transformation, agile, cost and tech/data/AI.** Only their regulation claims were reviewed. Schema, maths stages and sources passed the mechanical checks.
- **Regulators' websites were blocked from the build environment.** Facts were verified through search results and regulator pages found by search, not by reading the full primary text. Re-check these each quarter, using the `checked` dates in `sources`:
  - the end date of the Takeover Code transitional regime: sources say 2 or 3 February 2027, and the module says "early February 2027";
  - the EU AI Act Article 50(2) grace period: 2 December 2026 per most sources.
- **Further practice content:** a chart-reading drill using exhibits, and a fit-question recorder.
