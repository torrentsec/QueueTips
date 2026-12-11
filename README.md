# QueueTips

**English** — A small site that helps Koreans write CVs/résumés for the UK, US, Canada, Australia and New Zealand. Pick a country and a role, and the builder, prompts, checker, phrase bank and guides all adapt. It has 8 layouts, a cover letter builder, PDF (print) and Word (.docx) export, plus interview, phone-screen and LinkedIn kits. Output is held to a native standard: an inline lint flags translated or Konglish phrasing with one-tap native rewrites (tense, country spelling, date format, won→local currency), the checker adds country-specific native checks (market job titles, no "English (fluent)" or TOEIC, GPA scale, employer context), every AI prompt speaks as a local hiring manager and ends with a native read-through, and each role has mid-level and senior exemplar CVs. No backend, no accounts, no AI API: all data stays in your browser's localStorage, with a JSON backup. The site is free, has no cookies or analytics, and can be found by search engines.

**한국어** — 영국·미국·캐나다·호주·뉴질랜드에 지원하는 한국인을 위한 CV/레쥬메 작성 사이트입니다. 국가와 직무를 고르면 작성 도구, AI 프롬프트, 점검 기능, 표현 모음, 가이드가 모두 그에 맞게 바뀝니다. 레이아웃 8종, 커버레터 작성, PDF(인쇄)·Word(.docx) 내보내기, 면접·전화 면접·LinkedIn 도구를 제공합니다. 결과물은 현지 원어민 수준을 목표로 합니다. 입력란 아래에서 번역투·콩글리시 표현을 바로 찾아 자연스러운 표현으로 고쳐 주고(시제, 국가별 철자, 날짜 형식, 원화→현지 통화 환산), 점검 기능은 국가별 원어민 기준(현지 직함, "English (fluent)"·토익 표기 금지, 학점 만점 기준, 한국 회사 소개)을 확인합니다. AI 프롬프트는 현지 채용 담당자 관점으로 작성되고 마지막에 원어민 최종 점검 프롬프트가 있으며, 직무마다 중간급·시니어 예시 CV가 있습니다. 서버·계정·AI API가 없으며 모든 데이터는 브라우저(localStorage)에만 저장되고 JSON으로 백업할 수 있습니다. 무료이며 쿠키나 방문 분석이 없고, 검색엔진에서 찾을 수 있습니다.

| | English | 한국어 |
|---|---|---|
| Live / 사이트 | https://queuetips.stunt-cape-revoke.workers.dev | https://queuetips.stunt-cape-revoke.workers.dev |
| Run locally / 로컬 실행 | `npm install && npm run dev` (`npm run build` typechecks first) | `npm install && npm run dev` (`npm run build`는 타입 검사 후 빌드) |
| Deploy / 배포 | `npm run deploy` (Cloudflare Worker with static assets from `dist/`); behind a proxy that blocks asset uploads, use `npm run deploy:embed` | `npm run deploy` (`dist/` 정적 자산을 쓰는 Cloudflare Worker). 프록시 때문에 자산 업로드가 막히면 `npm run deploy:embed` |
| Test / 테스트 | `npm test` (lint engine on 30 Konglish/translated sentences) | `npm test` (번역투 문장 30개로 lint 엔진 검사) |
| Content / 콘텐츠 | `src/content/` (countries, roles, prompts, guides, rules, `standards/` with sources, `exemplars/`); templates in `src/templates/` | `src/content/` (국가, 직무, 프롬프트, 가이드, 규칙, 출처가 달린 `standards/`, 예시 CV `exemplars/`), 템플릿은 `src/templates/` |
| License / 라이선스 | MIT (see `LICENSE`); fonts under SIL OFL 1.1 | MIT (`LICENSE` 참고), 폰트는 SIL OFL 1.1 |
