import './style.css';
import { getLang, onLangChange, setLang, t } from './lib/i18n';
import { UI } from './content/ui';
import { renderLanding } from './pages/landing';
import { renderBuilder } from './pages/builder';
import { renderImport } from './pages/import';
import { renderPrompts } from './pages/prompts';
import { renderCheck } from './pages/check';
import { renderGuides } from './pages/guides';

type Page = (el: HTMLElement, arg?: string) => void;
const ROUTES: Record<string, Page> = {
  '': renderLanding, builder: renderBuilder, import: renderImport,
  prompts: renderPrompts, check: renderCheck, guides: renderGuides,
};
const NAV: [string, keyof typeof UI.nav][] = [
  ['#/', 'home'], ['#/builder', 'builder'], ['#/import', 'import'],
  ['#/prompts', 'prompts'], ['#/check', 'check'], ['#/guides', 'guides'],
];

const app = document.getElementById('app')!;
app.innerHTML = `<header class="site-head no-print">
  <a class="brand" href="#/">QueueTips</a>
  <nav class="nav"></nav>
  <div class="lang" role="group" aria-label="Language">
    <button data-lang="ko">KO</button><button data-lang="en">EN</button>
  </div>
</header><main id="view"></main>`;
const nav = app.querySelector<HTMLElement>('.nav')!;
const view = app.querySelector<HTMLElement>('#view')!;

app.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((btn) =>
  btn.addEventListener('click', () => setLang(btn.dataset.lang === 'en' ? 'en' : 'ko')));

function route(): void {
  const [name = '', arg] = location.hash.replace(/^#\/?/, '').split('/');
  const page = ROUTES[name];
  nav.innerHTML = NAV.map(([href, key]) => {
    const active = href === `#/${name}` || (href === '#/' && !name);
    return `<a href="${href}"${active ? ' aria-current="page"' : ''}>${t(UI.nav[key])}</a>`;
  }).join('');
  app.querySelectorAll<HTMLButtonElement>('[data-lang]').forEach((b) =>
    b.setAttribute('aria-pressed', String(b.dataset.lang === getLang())));
  view.innerHTML = '';
  view.className = `page page-${name || 'home'}`;
  if (page) page(view, arg ? decodeURIComponent(arg) : undefined);
  else view.innerHTML = `<p>${t(UI.notFound)}</p>`;
}

let lastHash = location.hash;
window.addEventListener('hashchange', () => {
  route();
  if (location.hash !== lastHash) window.scrollTo(0, 0);
  lastHash = location.hash;
});
onLangChange(route);
document.documentElement.lang = getLang();
route();
