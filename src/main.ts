import './style.css';
import type { Bi } from './types';
import { getLang, onLangChange, setLang, setTransform, t } from './lib/i18n';
import { localise } from './lib/spelling';
import { countryOf } from './lib/active';
import { getActive } from './lib/store';
import { UI } from './content/ui';
import { renderLanding } from './pages/landing';
import { renderBuilder } from './pages/builder';
import { renderImport } from './pages/import';
import { renderPrompts } from './pages/prompts';
import { renderCheck } from './pages/check';
import { renderGuides } from './pages/guides';
import { renderInterview, renderLinkedin, renderPhone, renderPhrases } from './pages/toolkit';
import { renderCoverPage } from './pages/cover';

type Page = (el: HTMLElement, arg?: string) => void;
const ROUTES: Record<string, Page> = {
  '': renderLanding, builder: renderBuilder, import: renderImport,
  prompts: renderPrompts, check: renderCheck, guides: renderGuides,
  cover: renderCoverPage, phrases: renderPhrases, interview: renderInterview, phone: renderPhone, linkedin: renderLinkedin,
};
const NAV: [string, Bi][] = [
  ['#/', UI.nav.home], ['#/builder', UI.nav.builder], ['#/cover', UI.nav2.cover], ['#/import', UI.nav.import],
  ['#/prompts', UI.nav.prompts], ['#/phrases', UI.nav2.phrases], ['#/check', UI.nav.check],
  ['#/interview', UI.nav2.interview], ['#/linkedin', UI.nav2.linkedin], ['#/guides', UI.nav.guides],
];

setTransform((text, lang) => localise(text, countryOf(getActive()), lang));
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
    return `<a href="${href}"${active ? ' aria-current="page"' : ''}>${t(key)}</a>`;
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
