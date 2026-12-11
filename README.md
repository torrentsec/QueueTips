# QueueTips

**Korean CVs, rebuilt for the UK, US, Canada, Australia and New Zealand.**
영국·미국·캐나다·호주·뉴질랜드에 지원하는 한국인을 위한 CV·레쥬메 작성 도구.

Live: **https://queuetips.stunt-cape-revoke.workers.dev**

QueueTips takes a Korean job seeker from a Korean 이력서 to a CV that reads as if a local wrote it. It does more than translate. It explains Korean employers, swaps grades for market job titles, turns duty lists into achievements with numbers, and checks each line against the target country's conventions. Everything runs in the browser: no account, no server, no AI API, and the CV never leaves the device.

> 한국 이력서를 현지 채용 담당자가 기대하는 CV로 바꿔 줍니다. 단순 번역이 아니라 한국 회사 설명, 현지 직함, 숫자가 있는 성과 문장, 국가별 표기 규칙까지 맞춥니다. 계정·서버·AI API 없이 브라우저 안에서만 동작하며, 내용은 내 기기 밖으로 나가지 않습니다.

---

## Why it exists

Korean and Anglophone CVs follow different rules. A Korean 이력서 lists a photo, birth date, 직급, TOEIC score and a list of duties (담당 업무). A UK or US recruiter expects no personal details, a market job title, a right-to-work line, English shown by the writing itself, and bullets that start with a verb and end with a result. Machine translation keeps the Korean shape and adds Konglish. General CV builders don't know what 대리, 수료 or 전문학사 mean, or that Samsung SDS needs a one-line explanation.

QueueTips encodes that knowledge as rules, word lists and examples, each cited to a public source per country.

## What it does

The site is organised around four tasks, each with its own section in the navigation.

### Make · 만들기
| Feature | What it does |
|---|---|
| **CV builder** | Step-by-step editor with a live A4 preview. 8 layouts (Classic, Modern, Compact, Tech, Consultant, Graduate, Sidebar, Editorial), 5 accent colours, 3 densities. Multiple CV versions per person. |
| **Korean CV import** | Upload a PDF, Word (.docx) or Hangul (.hwpx) file, or paste the text. Files are read on the device and never uploaded. Table layouts are kept row by row, and scanned PDFs, old .doc/.hwp files and password-protected PDFs get a clear explanation of what to do. From the text, it finds the name, contact details, jobs, education, languages and certificates, then reports what it **left out** (photo, age, military details, TOEIC), what it **translated** (직급 → title, 학과 → degree, 50+ employers with a one-line explanation, 30 universities) and what is **still to do**. It never claims a degree that wasn't completed (중퇴, 수료, 재학). |
| **Romanised names** | Revised Romanisation with the spellings Koreans actually use in passports (김지우 → Ji-woo Kim, 남궁민수 → Min-soo Namgung). |
| **Cover letters** | Builder tied to the CV and the job advert. |
| **Example CVs** | 44 complete CVs for Korean applicants: 11 roles × 4 levels (graduate 신입, junior 1–3 years, mid-level, senior). They show believable Korean career timelines, military service and honest visa lines. |

### Polish · 다듬기
| Feature | What it does |
|---|---|
| **Inline native lint** | Flags translated and Konglish phrasing as you type, with one-tap rewrites: weak openers ("Responsible for"), tense (past for previous jobs, present for the current one), country spelling, date format, won → local currency, register, missing numbers. |
| **CV check** | A full review with country-specific checks: market job titles, no "English (fluent)" or TOEIC, GPA with its scale, employer context, length, right-to-work line. |
| **Bullet rewriter** | Turns one duty line (Korean or English) into an achievement bullet, step by step: verb, what, scale, method, result, money. Rule-based, not AI. Your words go in, and come out in the right shape. |
| **Keyword match** | Paste a job advert to see which of its skills, tools and qualifications the CV already uses, as an applicant tracking system would. Computed on the device. |
| **AI prompts** | Copy-ready prompts for any chatbot, each written as a local hiring manager would ask and ending with a native read-through. |
| **Phrase bank** | Korean duty phrases paired with native English bullets, plus every bullet from the example CVs, searchable in either language. |

### Prepare · 준비하기
Interview question kits per role (behavioural, technical, case), phone-screen scripts, LinkedIn headline and About section builders, and guides that explain how a CV abroad differs from a Korean 이력서 and how to present Korean qualifications.

### Everywhere
- **Five countries.** Picking a country changes spelling (organise/organize), CV vs résumé, page length, currency, date format, right-to-work options and checks. Each rule cites its source, such as the National Careers Service, GOV.UK or Job Bank Canada (see the About page on the site).
- **Bilingual interface.** Korean and English throughout, switchable at any time.
- **Export.** PDF (print) and Word (.docx), with text that applicant tracking systems can read.
- **Privacy by design.** Data lives in `localStorage`, with a JSON backup and restore and a one-click "delete everything" that also stops other open tabs from saving it back. No cookies, analytics or third-party requests.
- **Accessible and mobile-first.** Semantic HTML, keyboard support, visible focus, reduced-motion support, light and dark themes, and layouts tested down to 320px wide.

## Architecture

| | |
|---|---|
| Stack | Vite + TypeScript, no framework. Hash routing (`#/builder`, `#/rewrite/2.1`, …). |
| Data | `localStorage`: `qt:v1` (CV versions), `qt:lang`, `qt:wiped`. Autosaves after 400 ms. |
| Hosting | Static files served by a Cloudflare Worker. No backend, database or secrets. |
| Dependencies | Two runtime dependencies: `docx` for Word export and `pdfjs-dist` for reading PDFs (loaded only when a PDF is chosen). Self-hosted fonts. |

```
src/
  main.ts              navigation, router, footer
  types.ts             shared types: the contract between content and UI
  style.css            app styles (OKLCH tokens, light/dark, print)
  lib/                 engines with no UI
    lint.ts            native-English lint (rules switched on per country)
    parse.ts           Korean CV → structured CV, with an import report
    files/             text from uploaded PDF, .docx and .hwpx files (read on the device)
    romanise.ts        Korean name romanisation
    rewrite.ts         duty → achievement bullet builder
    keywords.ts        job advert keyword extraction and matching
    store.ts           CV versions, autosave, backup, delete
    spelling.ts, verbs.ts, money.ts, i18n.ts, ...
  content/             everything a non-developer may want to edit
    countries/         country settings (spelling, currency, visas)
    standards/         per-country rules, each with its public source
    roles/             11 roles: titles, skills, phrase banks, interview kits
    exemplars/         the 44 example CVs
    korean.ts          직급, departments, employers, universities, majors, certificates
    lint.ts            Konglish and weak-phrase patterns
    ui.ts              every interface string in Korean and English
  pages/               one file per screen
  templates/           the 8 CV layouts and the shared renderer
test/                  engine tests and the example CV check
scripts/               deploy helper
DECISIONS.md           one line per product and design decision, with the reason
```

## Development

```bash
npm install
npm run dev          # local server with hot reload
npm run build        # type-check, then build to dist/
npm test             # lint, keyword, import, rewriter and file-upload tests
```

Check that every example CV passes the native lint for UK and US English:

```bash
npx esbuild test/exemplars.check.ts --bundle --platform=node --format=esm \
  --loader:.css=empty --outfile=.embed/ex.mjs && node .embed/ex.mjs
```

**Editing content.** Most improvements are content changes in `src/content/`, not code changes. New Korean employers, 직급 or certificates go in `korean.ts`. New Konglish patterns go in `lint.ts`, and each needs a test sentence in `test/lint.test.ts`. A new country rule goes in `standards/<country>.ts` with its source URL; a rule with no source is not applied. Interface text goes in `ui.ts` and always needs both languages.

## Deploy

```bash
npm run deploy         # build, then wrangler deploy (Worker + static assets from dist/)
npm run deploy:embed   # same, with the assets embedded in the Worker (for networks that block asset uploads)
```

Wrangler reads `CLOUDFLARE_API_TOKEN` and `CLOUDFLARE_ACCOUNT_ID` from the environment. They are never committed.

## Licence

Proprietary. Copyright © 2026 torrentsec. All rights reserved. See [`LICENSE`](LICENSE). Using the hosted website for your own job search is permitted. Copying, redistributing or reusing the code or content needs written permission. Fonts and npm dependencies keep their own licences.
