# Decisions
- Vanilla TypeScript (no Preact): state is one CV object per version, simple enough without a framework.
- Hash routing (#/builder etc.) so the static Worker needs no rewrites; SPA fallback is still enabled in wrangler.jsonc.
- localStorage key "qt:v1" holds all CV versions plus the active id; no import/export of data files in the MVP.
- Page count for the checker is estimated from the rendered A4 preview height, not real print pagination.
- Interface default language is Korean; the choice is remembered in localStorage.
- CLOUDFLARE_API_TOKEN/ACCOUNT_ID were not set as env vars in this container; Cloudflare auth went through the environment's proxy-injected credential instead (account auto-detected, only one account).
- Git author set to "torrentsec <torrentsec@users.noreply.github.com>" (no email was specified).
- `npm run build` runs `tsc --noEmit` first so type errors fail the build.
