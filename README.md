# QueueTips

**English** — A small, friends-only site that helps Koreans write CVs/résumés for the UK, US, Canada, Australia and New Zealand. Pick a country and a role, and the builder, prompts, checker, phrase bank and guides all adapt. It has 8 layouts, a cover letter builder, PDF (print) and Word (.docx) export, plus interview, phone-screen and LinkedIn kits. No backend, no accounts, no AI API: all data stays in your browser's localStorage, with a JSON backup. The site is noindex.

**한국어** — 영국·미국·캐나다·호주·뉴질랜드에 지원하는 한국인을 위한 CV/레쥬메 작성 사이트입니다(지인 공유용). 국가와 직무를 고르면 작성 도구, AI 프롬프트, 점검 기능, 표현 모음, 가이드가 모두 그에 맞게 바뀝니다. 레이아웃 8종, 커버레터 작성, PDF(인쇄)·Word(.docx) 내보내기, 면접·전화 면접·LinkedIn 도구를 제공합니다. 서버·계정·AI API가 없으며 모든 데이터는 브라우저(localStorage)에만 저장되고 JSON으로 백업할 수 있습니다. 검색엔진에는 노출되지 않습니다(noindex).

| | English | 한국어 |
|---|---|---|
| Run locally / 로컬 실행 | `npm install && npm run dev` (`npm run build` typechecks first) | `npm install && npm run dev` (`npm run build`는 타입 검사 후 빌드) |
| Deploy / 배포 | `npm run deploy` (Cloudflare Worker with static assets from `dist/`); behind a proxy that blocks asset uploads, use `npm run deploy:embed` | `npm run deploy` (`dist/` 정적 자산을 쓰는 Cloudflare Worker). 프록시 때문에 자산 업로드가 막히면 `npm run deploy:embed` |
| Content / 콘텐츠 | `src/content/` (countries, roles, prompts, guides, rules); templates in `src/templates/` | `src/content/` (국가, 직무, 프롬프트, 가이드, 규칙), 템플릿은 `src/templates/` |
| License / 라이선스 | MIT (see `LICENSE`); fonts under SIL OFL 1.1 | MIT (`LICENSE` 참고), 폰트는 SIL OFL 1.1 |
