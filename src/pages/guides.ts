import { GUIDES } from '../content/guides';
import { UI } from '../content/ui';
import { esc, t } from '../lib/i18n';

/** Paragraphs split by blank lines; lines starting "- " become bullet lists. */
function body(text: string): string {
  return text.split(/\n{2,}/).map((block) => {
    const lines = block.split('\n');
    let html = '', items: string[] = [], para: string[] = [];
    const flush = (): void => {
      if (para.length) html += `<p>${para.map(esc).join('<br>')}</p>`;
      if (items.length) html += `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
      para = []; items = [];
    };
    for (const l of lines) {
      if (l.startsWith('- ')) { if (para.length) flush(); items.push(l.slice(2)); }
      else { if (items.length) flush(); para.push(l); }
    }
    flush();
    return html;
  }).join('');
}

export function renderGuides(el: HTMLElement, id?: string): void {
  const g = id ? GUIDES.find((x) => x.id === id) : undefined;
  if (!g) {
    el.innerHTML = `<h1>${t(UI.guidesTitle)}</h1><div class="cards">${GUIDES.map((x) =>
      `<a class="card card-link" href="#/guides/${encodeURIComponent(x.id)}">
        <h2>${esc(t(x.title))}</h2><p>${esc(t(x.summary))}</p></a>`).join('')}</div>`;
    return;
  }
  el.innerHTML = `<p><a href="#/guides">${t(UI.back)}</a></p>
    <article class="guide"><h1>${esc(t(g.title))}</h1><p class="lead">${esc(t(g.summary))}</p>
    ${g.sections.map((s) => `<section><h2>${esc(t(s.heading))}</h2>${body(t(s.body))}</section>`).join('')}
    </article>`;
}
