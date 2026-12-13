// Prerender the interview-prep pages into static HTML (runs after `vite build`).
//
// Why: the site is a single-page app, so a crawler (or a reader with JavaScript off) fetching
// /interview-prep/specialisms/m-and-a would get an empty page. This script writes one real
// HTML file per prep page, with the article already in it, plus sitemap.xml and robots.txt.
//
// How: the page views (src/views/interview/*), the content loader and the SEO helper are pure
// TypeScript (no browser APIs), so esbuild bundles a tiny entry file that imports them into one
// ES module under .embed/, Node imports it, and we call the same functions the browser calls.
// The output cannot drift from what the app draws because it IS what the app draws.
//
// Each output page is dist/index.html (the shell vite just built, with its hashed script and CSS
// tags) with these changes:
//   - <html lang="ko">, <title>, meta description, canonical link, og:title/description/url;
//   - the page's JSON-LD (BreadcrumbList, and FAQPage on module pages) as <script data-prep-ld>
//     (the same marker pages/interviewPrep/head.ts uses, so the app replaces them cleanly);
//   - the app frame (header, footer, tab bar) and a <main data-prerendered> holding the page.
// When the app starts it sees data-prerendered, keeps that <main> on screen and swaps in the
// interactive version in place, with no cross-fade and no scroll jump (see src/main.ts).
//
// Hosting: Workers static assets (wrangler.jsonc) with the default html_handling
// "auto-trailing-slash" serves dist/interview-prep/x/index.html for /interview-prep/x, so the
// files below need no extra routing. The embedded fallback worker maps paths itself.
import { build } from 'esbuild';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const DIST = 'dist';
const TMP = '.embed';

// ---- 1. Bundle the pure views, SEO helper and content loader for Node ----
// The entry file is written next to its output so its relative imports can reach ../src.
// (Everything is bundled into one file; esbuild inlines the module chunks' dynamic imports.)
mkdirSync(TMP, { recursive: true });
const entry = join(TMP, 'prerender-entry.ts');
writeFileSync(entry, `
import { MODULE_META, loadModule } from '../src/content/interview/index';
import { PREP_BASE, modulePath } from '../src/core/prepRoute';
import { renderHub } from '../src/views/interview/hub';
import { renderModule } from '../src/views/interview/module';
import { renderPracticeIntro } from '../src/views/interview/practice';
import { headFor, SITE_URL } from '../src/views/interview/seo';
import { frameHtml } from '../src/views/frame';

/** Every page to write: its URL path, head values, body HTML and last-modified date. */
export async function buildPages() {
  const lang = 'ko'; // the static pages are Korean; the app switches to English on request
  const modules = await Promise.all(MODULE_META.map((m) => loadModule(m.slug)));
  const newest = modules.map((m) => m.updated).sort().pop();
  const pages = [
    { path: PREP_BASE, head: headFor({ page: 'hub' }, undefined, lang), body: renderHub(MODULE_META, lang), updated: newest },
    { path: PREP_BASE + '/practice', head: headFor({ page: 'practice' }, undefined, lang), body: renderPracticeIntro(lang), updated: newest },
  ];
  for (const m of modules) {
    pages.push({ path: modulePath(m.slug), head: headFor({ page: 'module', slug: m.slug }, m, lang), body: renderModule(m, lang), updated: m.updated });
  }
  return { pages, siteUrl: SITE_URL, frameHtml, newest };
}
`);
const bundle = resolve(TMP, 'prerender-bundle.mjs');
await build({
  entryPoints: [entry], bundle: true, platform: 'node', format: 'esm', outfile: bundle,
  loader: { '.css': 'empty' }, logLevel: 'warning',
});
const { buildPages } = await import(pathToFileURL(bundle).href);
const { pages, siteUrl, frameHtml, newest } = await buildPages();

// ---- 2. Helpers for writing the shell ----
const shell = readFileSync(join(DIST, 'index.html'), 'utf8');

/** Escape text for use inside a double-quoted HTML attribute or element. */
const esc = (s) => s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/** Replace the first match of `re` in `html`; fail loudly if the shell changed shape and nothing matched. */
function swap(html, re, replacement) {
  if (!re.test(html)) throw new Error(`prerender: dist/index.html has no match for ${re}`);
  return html.replace(re, () => replacement); // a function, so "$" in the text is not special
}

/** One JSON-LD script. "<" is escaped so no string can end the script element early. */
const ldScript = (data) =>
  `<script type="application/ld+json" data-prep-ld>${JSON.stringify(data).replace(/</g, '\\u003c')}</script>`;

/** The shell with one page's head, frame and content filled in. */
function renderPage(p) {
  const { title, description, canonical, jsonLd } = p.head;
  let html = shell;
  html = swap(html, /<html lang="[^"]*"/, '<html lang="ko"');
  html = swap(html, /<title>[\s\S]*?<\/title>/, `<title>${esc(title)}</title>`);
  html = swap(html, /<meta name="description" content="[^"]*"/, `<meta name="description" content="${esc(description)}"`);
  html = swap(html, /<link rel="canonical" href="[^"]*"/, `<link rel="canonical" href="${esc(canonical)}"`);
  html = swap(html, /<meta property="og:title" content="[^"]*"/, `<meta property="og:title" content="${esc(title)}"`);
  html = swap(html, /<meta property="og:description" content="[^"]*"/, `<meta property="og:description" content="${esc(description)}"`);
  html = swap(html, /<meta property="og:url" content="[^"]*"/, `<meta property="og:url" content="${esc(canonical)}"`);
  html = swap(html, /<\/head>/, `${jsonLd.map(ldScript).join('\n    ')}\n  </head>`);
  // The class names match what main.ts gives <main> on a prep page, so the layout is identical.
  const main = `<main id="view" tabindex="-1" class="page page-interview-prep" data-prerendered>${p.body}</main>`;
  return swap(html, /<div id="app"><\/div>/, `<div id="app">${frameHtml(main)}</div>`);
}

// ---- 3. Write every page: /interview-prep/x -> dist/interview-prep/x/index.html ----
for (const p of pages) {
  const file = join(DIST, p.path, 'index.html');
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, renderPage(p));
}

// ---- 4. sitemap.xml and robots.txt ----
// lastmod is the module's own `updated` date; the home page and hub use the newest module date.
const urls = [{ loc: siteUrl + '/', lastmod: newest }, ...pages.map((p) => ({ loc: siteUrl + p.path, lastmod: p.updated }))];
writeFileSync(join(DIST, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls.map((u) => `  <url><loc>${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n')}
</urlset>
`);
writeFileSync(join(DIST, 'robots.txt'), `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`);

console.log(`prerendered ${pages.length} interview-prep pages, sitemap.xml (${urls.length} URLs) and robots.txt`);
