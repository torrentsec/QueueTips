# Interview prep: content schema

The types are in `src/content/interview/schema.ts`. That file is the contract: read it first. This page adds the rules that the types alone can't express. `test/interview.test.ts` checks them.

## Files

- One module per file: `src/content/interview/modules/<slug>.ts`, exporting `const MODULE: PrepModule`.
- Import only the types: `import type { PrepModule } from '../schema';`. A module must not import anything else.
- Long text goes in template literals (backticks). Never put a backtick or `${` inside the text. Use straight or curly quotes instead.
- Numbers in exhibits and working are strings, e.g. `'£12.4m'`, `'18%'`.

## Counts and lengths

| Field | Specialism | Fundamentals |
|---|---|---|
| `interviewersTest` | 4–7 | 4–7 |
| `knowledge` | 5–9 sections, 150–600 words each | 8–12 sections (see below) |
| `frameworks` | 3–6 | 4–8 |
| `cases` | exactly 2: one candidate-led, one interviewer-led | exactly 2: one market sizing, one candidate-led profitability or growth case |
| `questions` | 15–20, with at least 3 at `manager` (stretch) | 15–20 practice prompts (sizing, maths, chart, fit) |
| `mistakes` | 5–10 | 5–10 |
| `koreanTips` | 4–7, at least 2 with `example` | 5–8, at least 3 with `example` |
| `glossary` | 15–30 terms | 15–30 terms |
| `marketNotes` | 0–5; the UK is implied, so add a note only where another market really differs | same |
| `sources` | every regulation date, threshold or published firm format cited | same |

- **Each worked case** has 6–10 stages and includes at least one `maths` stage with `working`, one `exhibit` stage, and a closing `synthesis` stage. An interviewer-led case is a sequence of the interviewer's questions; a candidate-led case has the candidate propose the structure and drive.
- **Model answers** are 80–250 words. `strongIncludes` has 3–5 bullets, each 15 words or fewer.
- **The fundamentals module** must cover these knowledge sections, with these ids:
  - `case-formats`: candidate-led vs interviewer-led
  - `firm-types`: MBB, Big Four, technology and specialist consultancies, boutiques, and how their interviews differ. Keep it generic unless a claim is sourced.
  - `structuring`: issue trees, MECE
  - `hypothesis`: the hypothesis-driven approach
  - `market-sizing`
  - `mental-maths`
  - `charts`: reading exhibits
  - `synthesis`
  - `fit`: fit and motivation questions
  - `prep-plan`: a 4-week plan, written as bullets week by week
- **ids** are kebab-case and unique within the module. Question ids are `q01`…`q20` and case ids are `case-1` and `case-2`.

## Korean fields

Writers leave every Korean field as `''`: `ko` in each `Bi`, `summaryKo`, `qKo`, and `definition.ko` in the glossary. The translation pass fills them, and the test fails if any is still empty. Exception: `glossary[].ko`, the Korean term itself. Writers fill this, because choosing the term is subject knowledge.

## Accuracy rules

- Every case, question and number is original and illustrative. No real client names or real deal figures presented as data.
- Make no firm-specific claims ("Firm X always asks…") unless you cite a source.
- Regulation:
  - state each date and threshold precisely, and source it in `sources`, with `checked` as the year and month you verified it;
  - prefer the regulator's own pages (FCA, PRA, EBA, EUR-Lex, SEC, OSFI, APRA, RBNZ).
- Maths in `working` must be checkable line by line. Round only at the end, and say so.
