# QueueTips
A small, friends-only site that helps Koreans write CVs/résumés for the UK, US, Canada, Australia and New Zealand. Pick a country and a role, and the builder, prompts, checker, phrase bank and guides all adapt. It has 8 layouts, a cover letter builder, PDF (print) and Word (.docx) export, plus interview, phone-screen and LinkedIn kits.
No backend, no accounts, no AI API: all data stays in the browser's localStorage, with a JSON backup. The site is noindex.

**Run locally:** `npm install && npm run dev` (`npm run build` typechecks first).
**Deploy:** `npm run deploy` (Cloudflare Worker with static assets from `dist/`). Behind a proxy that blocks asset uploads, use `npm run deploy:embed`.
Content lives in `src/content/` (`countries/`, `roles/`, prompts, guides, rules); templates live in `src/templates/`.
