# QueueTips plan
Vite + vanilla TS, hash routing (#/, #/builder, #/import, #/prompts, #/check, #/guides/:id). All data in localStorage.
```
index.html            meta description + OG tags, <div id="app">, loads src/main.ts
public/robots.txt     Allow: /
wrangler.jsonc        name queuetips, assets ./dist
src/types.ts          shared types (below) — the contract between content and UI
src/style.css         single stylesheet, mobile-first, @media print for A4 CV
src/main.ts           header/nav, KO/EN toggle, hash router
src/lib/store.ts      CV versions + lang in localStorage (key "qt:v1"), autosave, emptyCV()
src/lib/i18n.ts       getLang/setLang, t(Bi) -> string
src/lib/parse.ts      Korean CV paste -> Partial<CV> (email, phone, name, sections)
src/lib/check.ts      runs CHECK_RULES, page estimate from preview height
src/pages/*.ts        landing, builder, import, prompts, check, guides (render(el) fns)
src/pages/preview.ts  renderCV(cv) -> HTML for live A4 preview + print
src/content/ui.ts     UI labels (Bi)                  [UI agent]
src/content/landing.ts LANDING: {title,intro,diffs:{korean,uk}[]}  [content agent]
src/content/prompts.ts PROMPTS: PromptDef[] (10-12)   [content agent]
src/content/guides.ts  GUIDES: GuidePage[] (3)        [content agent]
src/content/checker.ts CHECK_RULES: CheckRule[]       [content agent]
src/content/importFlags.ts IMPORT_FLAGS: ImportFlag[] [content agent]
```
## Data shapes (src/types.ts)
- `Bi = {en, ko}`; `Lang = 'en'|'ko'`
- `CV {id, label, updatedAt, profile{fullName,headline,email,phone,location,linkedin,rightToWork,summary}, experience: Experience[], education: Education[], skills: string[], extras{languages,certifications,interests,references}}`
- `Experience {id,title,employer,employerNote,location,start,end,bullets: string[]}`
- `Education {id,qualification,institution,location,start,end,details}`
- `PromptDef {id, section, title: Bi, explain: Bi, input?: Bi, build(cv, input) => string}` (English prompt)
- `GuidePage {id, title: Bi, summary: Bi, sections: {heading: Bi, body: Bi}[]}`
- `CheckRule {id, title: Bi, weight, run(cv, ctx{pages}) => {pass, fix: Bi, detail?: string}}`
- `ImportFlag {id, severity:'remove'|'fix', pattern: RegExp, title: Bi, advice: Bi}`
## Flow
Landing → Start → Builder (steps + live preview, version switcher, Print/PDF).
Import: paste → flags list → "Create CV from this" (parse.ts) → Builder.
Prompts/Checker read the active CV. Export = window.print() with print CSS.
