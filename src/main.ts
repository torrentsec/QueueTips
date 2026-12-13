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
import { PREP_UI } from './content/interview/ui';
import { GROUPS, PREP_PAGE, ROUTES, groupOf, icon } from './routes';
import { pageChanged, parseHash } from './core/hashRoute';
import { PREP_BASE, isPrepPath, parsePrepPath } from './core/prepRoute';
import { applyHead, restoreHead } from './pages/interviewPrep/head';
import { frameHtml } from './views/frame';

// Every t() call passes its text through the active CV's country: CV → résumé, British → American spelling.
setTransform((text, lang) => localise(text, countryOf(getActive()), lang));

/* ---- The fixed frame around every page ---- */
const app = document.getElementById('app')!;
// A prerendered prep page (scripts/prerender-interview.mjs) arrives with the frame and its content
// already in the HTML. Keep that <main> on screen: the frame below is identical markup, so only
// the empty navigation bars and footer are filled in and nothing flashes or moves.
const prerendered = app.querySelector<HTMLElement>('main#view[data-prerendered]');
app.innerHTML = frameHtml();
if (prerendered) app.querySelector('#view')!.replaceWith(prerendered);

const groupNav = app.querySelector<HTMLElement>('.gnav')!; // groups, desktop header
const tabBar = app.querySelector<HTMLElement>('.tabbar')!; // groups, phone tab bar
const pageNav = app.querySelector<HTMLElement>('.lnav')!; // pages in the current group
let view = app.querySelector<HTMLElement>('#view')!; // replaced on every route (the prerendered one stays for the first)
let takeover = prerendered !== null; // true until the first route() has drawn over the prerendered content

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

/**
 * Draw whichever interview-prep page the path names. The prep pages are their own chunks (the
 * content and the practice tools are large), fetched here on first use; the nav and routing stay in
 * this file. Plain-string dynamic imports so Vite can split them.
 */
async function drawPrep(el: HTMLElement): Promise<void> {
  const prep = parsePrepPath(location.pathname);
  try {
    if (prep.page === 'module') {
      const { renderPrepModule } = await import('./pages/interviewPrep/module');
      if (el.isConnected) await renderPrepModule(el, prep.slug);
    } else if (prep.page === 'practice') {
      const [{ renderPractice }, { headFor }] = await Promise.all([
        import('./pages/interviewPrep/practice'), import('./views/interview/seo')]);
      if (!el.isConnected) return;
      applyHead(headFor(prep, undefined, getLang()));
      renderPractice(el);
    } else {
      const { renderPrepHub } = await import('./pages/interviewPrep/hub');
      if (el.isConnected) renderPrepHub(el, prep.page === 'not-found');
    }
  } catch {
    // Chunk failed to load (offline?). Leave a prerendered page as it is; otherwise say so.
    if (el.isConnected && !el.hasAttribute('data-prerendered')) el.innerHTML = `<p role="alert">${t(PREP_UI.loadFailed)}</p>`;
  }
  el.removeAttribute('data-prerendered'); // the app now owns this page's content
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
  // The exception is the first route on a prerendered page: its <main> is reused, so the static
  // content stays visible until the real page is ready to replace it in place.
  if (takeover && prep) takeover = false;
  else {
    takeover = false;
    const fresh = document.createElement('main');
    fresh.id = 'view';
    fresh.tabIndex = -1;
    view.replaceWith(fresh);
    view = fresh;
  }
  view.className = `page page-${name || 'home'}`;
  if (prep) void drawPrep(view); // sets its own title, description and structured data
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
  else route(); // first draw: no View Transition and no focus move, so a prerendered page does not flash or jump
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
route(); // first draw: no View Transition and no focus move, so a prerendered page does not flash or jump
