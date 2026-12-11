# QueueTips
A small, friends-only site that helps Koreans write UK-style CVs. It has a role-aware builder with a live A4 preview, 8 layouts, a Korean CV import that flags things to remove, AI prompts, a UK-ready checker, and bilingual (KO/EN) guides. PDF export goes through the browser's print dialog; there's also Word (.docx) export and a JSON backup.
No backend, no accounts: all data stays in the browser's localStorage. The site is noindex.

**Run locally:** `npm install && npm run dev` (build: `npm run build`, which typechecks first).
**Deploy:** `npm run deploy` builds, then runs `wrangler deploy` (Cloudflare Worker with static assets from `dist/`; needs Cloudflare credentials in the environment).
Content (roles, prompts, guides, checker rules, import flags) lives in `src/content/`, and templates live in `src/templates/`.
