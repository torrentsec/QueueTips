import './style.css';
import type { Bi } from './types';
import { getLang, onLangChange, setLang, setTransform, t, tr } from './services/i18n';
import { localise } from './core/spelling';
import { countryOf } from './core/cvContext';
import { getActive } from './services/store';
import { UI } from './content/ui';
import { renderLanding } from './pages/landing';
import { renderBuilder } from './pages/builder';
import { renderImport } from './pages/import';
import { renderPrompts } from './pages/prompts';
import { renderCheck } from './pages/check';
import { renderGuides } from './pages/guides';
import { renderInterview, renderLinkedin, renderPhone, renderPhrases } from './pages/toolkit';
import { renderCoverPage } from './pages/cover';
import { renderKeywords } from './pages/keywords';
import { renderRewrite } from './pages/rewrite';
import { renderExamples } from './pages/examples';
import { renderAbout } from './pages/about';

type Page = (el: HTMLElement, arg?: string) => void;
const ROUTES: Record<string, Page> = {
  '': renderLanding, builder: renderBuilder, import: renderImport,
  prompts: renderPrompts, check: renderCheck, guides: renderGuides,
  cover: renderCoverPage, keywords: renderKeywords, rewrite: renderRewrite, examples: renderExamples, about: renderAbout, phrases: renderPhrases, interview: renderInterview, phone: renderPhone, linkedin: renderLinkedin,
};

/** Global navigation: four task-based groups (Hick's law), each with its own local navigation. */
const ICON = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
  make: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
  polish: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><path d="m6.3 6.3 2.1 2.1M15.6 15.6l2.1 2.1M6.3 17.7l2.1-2.1M15.6 8.4l2.1-2.1"/>',
  prepare: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2"/>',
};
type GroupId = keyof typeof ICON;
const GROUPS: { id: GroupId; label: Bi; items: [string, Bi][] }[] = [
  { id: 'home', label: UI.nav.home, items: [['', UI.nav.home], ['about', UI.info.nav]] },
  { id: 'make', label: UI.groups.make, items: [['builder', UI.nav.builder], ['cover', UI.nav2.cover], ['import', UI.nav.import], ['examples', UI.nav2.examples]] },
  { id: 'polish', label: UI.groups.polish, items: [['check', UI.nav.check], ['rewrite', UI.nav2.rewrite], ['keywords', UI.nav2.keywords], ['prompts', UI.nav.prompts], ['phrases', UI.nav2.phrases]] },
  { id: 'prepare', label: UI.groups.prepare, items: [['interview', UI.nav2.interview], ['phone', UI.nav2.phone], ['linkedin', UI.nav2.linkedin], ['guides', UI.nav.guides]] },
];
const groupOf = (name: string) => GROUPS.find((g) => g.items.some(([r]) => r === name)) ?? GROUPS[0];
const icon = (id: GroupId): string =>
  `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICON[id]}</svg>`;

setTransform((text, lang) => localise(text, countryOf(getActive()), lang));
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
const gnav = app.querySelector<HTMLElement>('.gnav')!;
const tabbar = app.querySelector<HTMLElement>('.tabbar')!;
const lnav = app.querySelector<HTMLElement>('.lnav')!;
let view = app.querySelector<HTMLElement>('#view')!;

// The skip link must not change the hash (the router would read it as a page name).
app.querySelector('.skip')!.addEventListener('click', (ev) => { ev.preventDefault(); focusView(); });
const focusView = (): void => {
  const a = document.activeElement;
  if (a && a !== document.body && view.contains(a)) return; // the page already placed focus (e.g. a Fix link)
  const target = view.querySelector<HTMLElement>('h1') ?? view;
  target.setAttribute('tabindex', '-1');
  target.focus({ preventScroll: true });
};

app.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) =>
  btn.addEventListener('click', () => setLang(btn.dataset.lang === 'en' ? 'en' : 'ko')));

function route(): void {
  const [name = '', arg] = location.hash.replace(/^#\/?/, '').split('/');
  const page = ROUTES[name];
  const g = groupOf(name);
  const groupLinks = GROUPS.map((x) => `<a href="#/${x.items[0][0]}"${x === g ? ' aria-current="page"' : ''}>${icon(x.id)}<span>${t(x.label)}</span></a>`).join('');
  gnav.innerHTML = groupLinks;
  tabbar.innerHTML = groupLinks;
  lnav.innerHTML = g.items.length > 1 ? `<div class="lnav-inner">${g.items.map(([r, l]) =>
    `<a href="#/${r}"${r === name ? ' aria-current="page"' : ''}>${t(l)}</a>`).join('')}</div>` : '';
  lnav.hidden = g.items.length <= 1;
  app.querySelector<HTMLAnchorElement>('.skip')!.textContent = t(UI.ux.skip);
  app.querySelector<HTMLElement>('.site-foot')!.innerHTML = `<p>${tr(UI.info.footer)}</p>
    <p><a href="#/about">${tr(UI.info.nav)}</a> · <a href="#/about/privacy">${tr(UI.info.privacyH)}</a> · <a href="#/about/sources">${tr(UI.info.sourcesH)}</a></p>`;
  app.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.lang === getLang())));
  // A fresh <main> per route: listeners a page added to its container never outlive it (or act on a stale CV).
  const fresh = document.createElement('main');
  fresh.id = 'view'; fresh.tabIndex = -1;
  view.replaceWith(fresh); view = fresh;
  view.className = `page page-${name || 'home'}`;
  if (page) page(view, arg ? decodeURIComponent(arg) : undefined);
  else view.innerHTML = `<p>${t(UI.notFound)}</p>`;
  const item = g.items.find(([r]) => r === name);
  document.title = item && name ? `${t(item[1])} · QueueTips` : `QueueTips · ${tr(UI.info.docTitle)}`;
}

/** Cross-fade between pages where View Transitions are supported; plain swap elsewhere. */
const transition = (fn: () => void): void => {
  const d = document as Document & { startViewTransition?: (cb: () => void) => unknown };
  if (d.startViewTransition && !matchMedia('(prefers-reduced-motion: reduce)').matches) d.startViewTransition(fn);
  else fn();
};

let lastHash = location.hash;
window.addEventListener('hashchange', () => {
  const pageChanged = location.hash.split('/')[1] !== lastHash.split('/')[1];
  // Move focus to the new page so keyboard and screen-reader users start at its heading.
  if (pageChanged) transition(() => { route(); requestAnimationFrame(() => requestAnimationFrame(focusView)); }); else route();
  if (location.hash !== lastHash) window.scrollTo(0, 0);
  lastHash = location.hash;
});
onLangChange(route);
document.documentElement.lang = getLang();
route();
