/**
 * App shell and router
 * ====================
 *
 * The entry point. It:
 *   1. connects translation to the active CV's country (so t() says "résumé" for the US),
 *   2. draws the parts of the page that never change: header, navigation bars, <main>, footer,
 *   3. draws the page for the current URL, and again whenever the URL or the language changes.
 *
 * Two kinds of URL:
 *   - hash routes (#/builder, #/guides/uk-vs-korean): every page except the interview-prep section;
 *   - real paths (/interview-prep, /interview-prep/practice…): the interview-prep section, which
 *     search engines can index. Paths are read by core/prepRoute.ts and navigated with the History API.
 *
 * Which page each URL shows is in ./routes.ts. Each page is a function that draws into <main>.
 *
 * Source layout (see test/architecture.test.mjs, which enforces it):
 *   content/   data and copy          core/      pure logic
 *   services/  browser side effects   ui/        shared view helpers
 *   templates/ CV templates           export/    Word files
 *   views/     pure HTML for interview prep   pages/     one module per route
 */

import './style.css';
import { getLang, onLangChange, setLang, setTransform, t, tr } from './services/i18n';
import { getActive } from './services/store';
import { localise } from './core/spelling';
import { countryOf } from './core/cvContext';
import { UI } from './content/ui';
import { GROUPS, PREP_PAGE, ROUTES, groupOf, icon } from './routes';
import { pageChanged, parseHash } from './core/hashRoute';
import { PREP_BASE, isPrepPath, parsePrepPath } from './core/prepRoute';
import { renderPrepHub } from './pages/interviewPrep/hub';
import { renderPrepModule } from './pages/interviewPrep/module';
import { renderPractice } from './pages/interviewPrep/practice';
import { applyHead, restoreHead } from './pages/interviewPrep/head';
import { headFor } from './views/interview/seo';

// Every t() call passes its text through the active CV's country: CV → résumé, British → American spelling.
setTransform((text, lang) => localise(text, countryOf(getActive()), lang));

/* ---- The fixed frame around every page ---- */
const app = document.getElementById('app')!;
app.innerHTML = `<a class="skip" href="#/"></a>
<header class="site-head no-print">
  <a class="brand" href="#/"><span class="brand-mark" aria-hidden="true">Q</span>QueueTips</a>
  <nav class="gnav" aria-label="Main"></nav>
  <div class="lang" role="group" aria-label="Language">
    <button data-lang="ko">KO</button><button data-lang="en">EN</button>
  </div>
</header>
<nav class="lnav no-print" aria-label="Section"></nav>
<main id="view" tabindex="-1"></main>
<footer class="site-foot no-print"></footer>
<nav class="tabbar no-print" aria-label="Main"></nav>`;

const groupNav = app.querySelector<HTMLElement>('.gnav')!; // groups, desktop header
const tabBar = app.querySelector<HTMLElement>('.tabbar')!; // groups, phone tab bar
const pageNav = app.querySelector<HTMLElement>('.lnav')!; // pages in the current group
let view = app.querySelector<HTMLElement>('#view')!; // replaced on every route

/**
 * Move focus to the new page's heading, so keyboard and screen-reader users start there.
 * If the page already put focus somewhere on purpose (a field opened by a Fix link), leave it.
 */
const focusView = (): void => {
  const active = document.activeElement;
  if (active && active !== document.body && view.contains(active)) return;
  const target = view.querySelector<HTMLElement>('h1') ?? view;
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
};

// The skip link must not change the hash (the router would read it as a page name).
app.querySelector('.skip')!.addEventListener('click', (ev) => { ev.preventDefault(); focusView(); });

app.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((button) =>
  button.addEventListener('click', () => setLang(button.dataset.lang === 'en' ? 'en' : 'ko')));

/** Where a navigation link goes: the interview-prep section is a real path, everything else a hash route. */
const hrefOf = (pageName: string): string => (pageName === PREP_PAGE ? PREP_BASE : `#/${pageName}`);

/** Draw whichever interview-prep page the path names. Async pages (module chunks) finish on their own. */
function drawPrep(el: HTMLElement): void {
  const prep = parsePrepPath(location.pathname);
  if (prep.page === 'module') void renderPrepModule(el, prep.slug);
  else if (prep.page === 'practice') { applyHead(headFor(prep, undefined, getLang())); void renderPractice(el); }
  else renderPrepHub(el, prep.page === 'not-found');
}

/** Draw the navigation, footer and page for the current URL. */
function route(): void {
  const prep = isPrepPath(location.pathname);
  const { page: name, arg } = prep ? { page: PREP_PAGE, arg: undefined } : parseHash(location.hash);
  const page = prep ? undefined : ROUTES[name];
  const group = groupOf(name);

  // Navigation: the group links (marked current for this page's group), then this group's pages.
  const groupLinks = GROUPS.map((g) => `<a href="${hrefOf(g.items[0][0])}"${g === group ? ' aria-current="page"' : ''}>${icon(g.id)}<span>${t(g.label)}</span></a>`).join('');
  groupNav.innerHTML = groupLinks;
  tabBar.innerHTML = groupLinks;
  pageNav.innerHTML = group.items.length > 1 ? `<div class="lnav-inner">${group.items.map(([pageName, label]) =>
    `<a href="${hrefOf(pageName)}"${pageName === name ? ' aria-current="page"' : ''}>${t(label)}</a>`).join('')}</div>` : '';
  pageNav.hidden = group.items.length <= 1;

  // Text in the frame. The footer uses tr(): it names all five countries, so no per-country swap.
  app.querySelector<HTMLAnchorElement>('.skip')!.textContent = t(UI.ux.skip);
  app.querySelector<HTMLElement>('.site-foot')!.innerHTML = `<p>${tr(UI.info.footer)}</p>
    <p><a href="#/about">${tr(UI.info.nav)}</a> · <a href="#/about/privacy">${tr(UI.info.privacyH)}</a> · <a href="#/about/sources">${tr(UI.info.sourcesH)}</a></p>`;
  app.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((button) =>
    button.setAttribute('aria-pressed', String(button.dataset.lang === getLang())));

  // A fresh <main> per route: listeners a page added to its container never outlive it (or act on a stale CV).
  const fresh = document.createElement('main');
  fresh.id = 'view';
  fresh.tabIndex = -1;
  view.replaceWith(fresh);
  view = fresh;
  view.className = `page page-${name || 'home'}`;
  if (prep) drawPrep(view); // sets its own title, description and structured data
  else {
    restoreHead(); // back from a prep page: the original description, canonical link and so on
    if (page) page(view, arg);
    else view.innerHTML = `<p>${t(UI.notFound)}</p>`;
    const item = group.items.find(([pageName]) => pageName === name);
    document.title = item && name ? `${t(item[1])} · QueueTips` : `QueueTips · ${tr(UI.info.docTitle)}`;
  }
}

/** Cross-fade between pages where View Transitions are supported (and motion is welcome); a plain swap elsewhere. */
const transition = (update: () => void): void => {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) doc.startViewTransition(update);
  else update();
};

/* ---- React to URL and language changes ---- */
/** Was the document first loaded on a prep path? Then index.html's own head values are gone, so leaving needs a reload. */
const loadedOnPrep = isPrepPath(location.pathname);
let lastHash = location.hash;
let lastPath = location.pathname;

/** Show the new page with a cross-fade, then move focus to its heading and scroll to the top. */
const show = (): void => {
  transition(() => { route(); requestAnimationFrame(() => requestAnimationFrame(focusView)); });
  window.scrollTo(0, 0);
};

window.addEventListener('hashchange', () => {
  // On a prep page a hash is an in-page anchor (#cases): the browser scrolls, nothing to redraw.
  if (isPrepPath(location.pathname)) { lastHash = location.hash; return; }
  // Only a new page gets the transition and the focus move; a new argument on the same page
  // (#/rewrite/0.1 → #/rewrite/0.2) just redraws.
  // Two frames: one for the transition to start, one for the new page to lay out.
  if (pageChanged(lastHash, location.hash)) transition(() => { route(); requestAnimationFrame(() => requestAnimationFrame(focusView)); });
  else route();
  if (location.hash !== lastHash) window.scrollTo(0, 0);
  lastHash = location.hash;
});

// Back and forward between real paths (prep page ↔ prep page, or prep ↔ home after pushState).
// Fragment-only changes also fire popstate; hashchange handles those, so only a changed path counts here.
window.addEventListener('popstate', () => {
  if (location.pathname === lastPath) return;
  const leavingPrep = isPrepPath(lastPath) && !isPrepPath(location.pathname);
  lastPath = location.pathname;
  lastHash = location.hash;
  if (leavingPrep && loadedOnPrep) { location.reload(); return; }
  show();
});

/**
 * One click handler for every link, so pages keep writing plain hrefs:
 *   - /interview-prep… links move with the History API (no reload);
 *   - #/… links clicked on a prep page go to '/' + hash, because the router reads the hash only on '/'.
 * Modified clicks (new tab, download) and links to other sites are left to the browser.
 */
document.addEventListener('click', (ev) => {
  if (ev.defaultPrevented || ev.button !== 0 || ev.metaKey || ev.ctrlKey || ev.shiftKey || ev.altKey) return;
  const link = (ev.target as Element | null)?.closest?.('a');
  const href = link?.getAttribute('href');
  if (!link || !href || link.hasAttribute('download') || (link.target && link.target !== '_self')) return;
  if (href.startsWith('#/') && location.pathname !== '/') {
    ev.preventDefault();
    location.assign('/' + href);
  } else if (href.startsWith(PREP_BASE)) {
    const url = new URL(href, location.origin);
    if (!isPrepPath(url.pathname)) return;
    ev.preventDefault();
    if (url.pathname + url.search + url.hash !== location.pathname + location.search + location.hash) {
      const samePage = url.pathname === location.pathname;
      history.pushState(null, '', url.pathname + url.search + url.hash);
      lastPath = location.pathname;
      lastHash = location.hash;
      if (samePage) { document.getElementById(decodeURIComponent(url.hash.slice(1)))?.scrollIntoView(); return; } // just an in-page anchor
      show();
    }
  }
});

onLangChange(route);
document.documentElement.lang = getLang();
route();
