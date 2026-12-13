# Interview prep: build spec (Phase 3)

Read `PLAN.md` sections 2, 4 and 5 first. This file pins down the details the build agents share.

## Constraints
- **Stack:** vanilla TypeScript and Vite. No new runtime dependencies.
- **Reuse before you add:**
  - reuse existing CSS tokens and classes from `src/style.css`: `.btn`, `.btn-primary`, `.btn-ghost`, `.btn-sm`, `.card`, `.cards`, `.card-link`, `.badge`, `.tip`, `.eyebrow`, `.lead`, `.guide`, `.small`;
  - add new CSS only in one block at the end of `style.css`, headed `/* ---- Interview prep ---- */`.
- **Layers:** respect the layer rules in `test/architecture.test.mjs`.
  - Add a new layer `views` to `ALLOWED` (`views: ['core', 'content']`) and to `PURE`, with a comment.
  - Allow `pages: [..., 'views']`.
  - Pure code must not touch the browser. Run `node test/architecture.test.mjs`.
- **Accessibility:**
  - semantic HTML (`main`, `article`, `section`, `nav`, `h1`–`h3` in order, `details`/`summary` for collapsed answers);
  - every control reachable and usable by keyboard, with a visible focus ring;
  - `aria-live="polite"` for timer and drill feedback;
  - colour contrast AA; and it must work at 320px wide.
- **Language:**
  - all UI strings are bilingual (`Bi`) in a new `src/content/interview/ui.ts`;
  - use `t()` from `services/i18n` in pages, and pass the language in as a parameter to views (views are pure);
  - re-render on `onLangChange`.
- **Comments:** comment heavily, matching the rest of the codebase. Every file gets a header comment, and every exported function gets a doc comment.

## Content loading
`src/content/interview/index.ts` (written by the orchestrator once all module files exist) exports:

```ts
export const MODULE_META: { slug: ModuleSlug; kind: 'fundamentals' | 'specialism'; title: Bi; summary: Bi }[]; // small, static, for the hub and nav
export function loadModule(slug: ModuleSlug): Promise<PrepModule>;   // dynamic import, one chunk per module
export function loadAllModules(): Promise<PrepModule[]>;             // for flashcards and practice
```

## URLs and routing (real paths)
- `/interview-prep`: the hub
- `/interview-prep/case-interviews`
- `/interview-prep/specialisms/<slug>`
- `/interview-prep/practice`

A path pattern that isn't listed, or an unknown slug, shows the hub with a short "page not found" note.

In `src/main.ts`, add path routing alongside the hash routing:
- On load and on `popstate`: if `location.pathname` starts with `/interview-prep`, render the prep page for that path. Otherwise use the existing hash routing.
- One delegated click handler on `document` covers links:
  - same-origin `<a href="/interview-prep…">` links call `history.pushState` and render, without a full reload;
  - a link to `#/…` clicked while `location.pathname !== '/'` goes to `'/' + hash`, via `location.assign`.
- Keep the existing cross-fade, the focus-to-h1 behaviour and the scroll-to-top on page change.
- Put the path parsing in pure `src/core/prepRoute.ts`, with tests in `test/core.test.ts`. Example: `parsePrepPath('/interview-prep/specialisms/m-and-a')` → `{ page: 'module', slug: 'm-and-a' }`, and `{ page: 'hub' | 'practice' | 'not-found' }` for the others.
- **Nav:** add `['interview-prep', label]` to the `prepare` group in `src/routes.ts`. The nav link must point to `/interview-prep`, not `#/interview-prep`. Handle that in `main.ts`, where nav links are built. The label is "Consulting interviews" / "컨설팅 면접".
- **Title and description:** set `document.title` and `<meta name="description">` per page from `seo`.

## Views (pure, `src/views/interview/`)
- `module.ts`: `renderModule(m: PrepModule, lang: 'en' | 'ko'): string`. The full article:
  - breadcrumb, h1, overview, and an "On this page" list of anchor links;
  - sections in PLAN order, each `<section id>` with an h2;
  - ad slot markup in the one allowed position;
  - knowledge sections with `summaryKo` shown under the heading when the language is Korean;
  - frameworks as cards, with a labelled "When not to use" block;
  - cases:
    - each case as an `<article class="prep-case" data-case>`, with the stages in order;
    - each stage shows the interviewer text, and the candidate answer inside `<details>`, so it works without JS;
    - exhibits as real `<table>` with `<caption>` and `<th scope>`;
    - working as an `<ol>`;
  - questions:
    - each question as `<details>`; the summary shows the question with a level badge, and Korean `qKo` below it in Korean mode;
    - the body shows the model answer, "What a strong answer includes" as a checklist list, and `summaryKo`;
  - mistakes, Korean tips (with the weak and strong examples side by side), the glossary as a two-column table, market notes, and sources (links with `rel="noopener"` and the checked date).
- `hub.ts`: `renderHub(meta, lang)`. Intro, a fundamentals card, 8 specialism cards, a practice card and a short "how to use this section".
- `seo.ts`, all pure:
  - `headFor(page, module?, lang)` returns `{ title, description, canonical, jsonLd[] }`;
  - the JSON-LD covers BreadcrumbList on every page, and FAQPage on module pages with all technical questions (name = q, acceptedAnswer = answer);
  - canonical base URL constant: `https://queuetips.stunt-cape-revoke.workers.dev`.
- Text bodies use `textToHtml` from `ui/richText.ts`. Views can't import ui, so move `textToHtml` to `src/core/richText.ts`, re-export it from `ui/richText.ts` for existing callers, and update the imports.

## Pages (`src/pages/interviewPrep/`)
- `hub.ts`, `module.ts`, `practice.ts`: call the views, then wire events. Keep these files thin.
- **Step-by-step reveal on module pages:**
  - each case gets "Step through" mode: show the stages one at a time, with a "Show answer" button and then "Next stage";
  - offer a timer button per case (the case's `minutes`);
  - when the last stage is shown, mark the case completed in progress.
- **Questions:** opening a question's details and pressing "I knew this" or "Review again" updates the flashcard boxes.

## Practice tools
- **`src/core/prep/maths.ts`:** seeded problem generator.
  - Kinds: percentage of, percentage change, growth over n years (compound), breakeven units, payback years, and dividing large numbers with m/bn units.
  - Each problem returns `{ prompt: Bi, answer: number, unit, tolerance }`.
  - Tolerance is ±2% unless the answer is exact. Answer parsing accepts "1.2bn", "£1,200m", "12%" and "0.12".
- **`src/core/prep/flashcards.ts`:**
  - Leitner boxes 1–5 and a next-card selection that prefers low boxes, avoiding immediate repeats;
  - pure: takes the state in, returns the new state.
- **`src/core/prep/progress.ts`:** the `PrepProgress` type, `emptyProgress()` and a `normalise()` that repairs bad stored data.
- **`src/services/prepProgress.ts`:**
  - load and save under the localStorage key `qt:prep`, debounced;
  - included in the existing backup file (as an optional field) and in "wipe all";
  - cross-tab sync through the `storage` event, matching how store.ts handles CVs;
  - read `services/store.ts` first and follow its patterns.
- **The `/interview-prep/practice` page has four panels, each a `<section>`:**
  - a timer: presets 2, 5 and 25 minutes; start, pause and reset; `aria-live` announcements at 1 minute left and at the end; it keeps running if you switch panels;
  - a mental-maths drill: 10-question rounds, feedback per answer, the correct answer with working, and a best score saved;
  - flashcards: filter by module and level, show question, reveal answer, "knew it / review again", and a box count;
  - "Practise a case": pick any module's case, then the step-through mode.

## Prerender and SEO (`scripts/prerender-interview.mjs`)
- **Runs after `vite build`.** Change the `build` script in package.json to `... && vite build && node scripts/prerender-interview.mjs`.
- **Bundling:** bundle the views, content and core it needs with esbuild into a temporary file, the same way the tests do.
- **For each page, take `dist/index.html` as the shell and write `dist/interview-prep/…/index.html` with:**
  - `<html lang="ko">`, the page `<title>` and meta description;
  - a canonical link, plus `og:title`, `og:description`, `og:url` and `og:type`;
  - JSON-LD scripts;
  - the rendered view HTML inside the app's main content element, so it's visible without JS, with `data-prerendered` on it so the app can take over without a flash.
- **Also write:**
  - `dist/sitemap.xml`, with the home page and every prep URL;
  - `dist/robots.txt`, which allows all and points to the sitemap.
- **The embedded worker:** `scripts/embed-assets.mjs` maps `/path` to `FILES['/path/index.html']` before the SPA fallback. Make it do that.
- **Static assets:** check that Workers static assets serve `dist/interview-prep/x/index.html` for `/interview-prep/x` through `html_handling`. The default `auto-trailing-slash` does.

## Ad slots
- `<aside class="ad-slot" aria-label="Advertisement" data-ad-slot="module-mid">` is rendered only when `AD_CONFIG.enabled` (in `src/content/interview/ads.ts`) is true. It ships as false, which means nothing renders.
- CSS reserves the min-height, so enabling ads later causes no layout shift.

## Tests to add
- `test/core.test.ts`: `prepRoute`, the maths generator (determinism with a seed, answers within tolerance, parser cases), the Leitner logic, and progress `normalise`.
- Keep `npm test` green. Add `node test/interview.test.mjs` to `npm test` once all modules have Korean (the orchestrator does this).
