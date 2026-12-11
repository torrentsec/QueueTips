/**
 * App shell and router
 * ====================
 *
 * The entry point. It:
 *   1. connects translation to the active CV's country (so t() says "résumé" for the US),
 *   2. draws the parts of the page that never change: header, navigation bars, <main>, footer,
 *   3. draws the page for the current URL, and again whenever the URL or the language changes.
 *
 * Which page each URL shows is in ./routes.ts. Each page is a function that draws into <main>.
 *
 * Source layout (see test/architecture.test.mjs, which enforces it):
 *   content/   data and copy          core/      pure logic
 *   services/  browser side effects   ui/        shared view helpers
 *   templates/ CV templates           export/    Word files
 *   pages/     one module per route
 */

import './style.css';
import { getLang, onLangChange, setLang, setTransform, t, tr } from './services/i18n';
import { getActive } from './services/store';
import { localise } from './core/spelling';
import { countryOf } from './core/cvContext';
import { UI } from './content/ui';
import { GROUPS, ROUTES, groupOf, icon, parseHash } from './routes';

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

/** Draw the navigation, footer and page for the current URL. */
function route(): void {
  const { page: name, arg } = parseHash(location.hash);
  const page = ROUTES[name];
  const group = groupOf(name);

  // Navigation: the group links (marked current for this page's group), then this group's pages.
  const groupLinks = GROUPS.map((g) => `<a href="#/${g.items[0][0]}"${g === group ? ' aria-current="page"' : ''}>${icon(g.id)}<span>${t(g.label)}</span></a>`).join('');
  groupNav.innerHTML = groupLinks;
  tabBar.innerHTML = groupLinks;
  pageNav.innerHTML = group.items.length > 1 ? `<div class="lnav-inner">${group.items.map(([pageName, label]) =>
    `<a href="#/${pageName}"${pageName === name ? ' aria-current="page"' : ''}>${t(label)}</a>`).join('')}</div>` : '';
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
  if (page) page(view, arg);
  else view.innerHTML = `<p>${t(UI.notFound)}</p>`;

  const item = group.items.find(([pageName]) => pageName === name);
  document.title = item && name ? `${t(item[1])} · QueueTips` : `QueueTips · ${tr(UI.info.docTitle)}`;
}

/** Cross-fade between pages where View Transitions are supported (and motion is welcome); a plain swap elsewhere. */
const transition = (update: () => void): void => {
  const doc = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (doc.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) doc.startViewTransition(update);
  else update();
};

/* ---- React to URL and language changes ---- */
let lastHash = location.hash;
window.addEventListener('hashchange', () => {
  // Only a new page gets the transition and the focus move; a new argument on the same page
  // (#/rewrite/0.1 → #/rewrite/0.2) just redraws.
  const pageChanged = parseHash(location.hash).page !== parseHash(lastHash).page;
  // Two frames: one for the transition to start, one for the new page to lay out.
  if (pageChanged) transition(() => { route(); requestAnimationFrame(() => requestAnimationFrame(focusView)); });
  else route();
  if (location.hash !== lastHash) window.scrollTo(0, 0);
  lastHash = location.hash;
});
onLangChange(route);
document.documentElement.lang = getLang();
route();
