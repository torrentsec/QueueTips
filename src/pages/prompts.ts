import { countryOf, roleOf } from '../lib/active';
import { UI } from '../content/ui';
import { esc, t } from '../lib/i18n';
import { getActive } from '../lib/store';
import type { Section } from '../types';

const ORDER: Section[] = ['general', 'profile', 'experience', 'education', 'skills', 'extras'];
const inputs: Record<string, string> = {}; // survive language re-render

export async function copyText(text: string): Promise<boolean> {
  try { await navigator.clipboard.writeText(text); return true; } catch { /* fall back */ }
  const ta = document.createElement('textarea');
  ta.value = text; ta.style.cssText = 'position:fixed;opacity:0;';
  document.body.appendChild(ta); ta.select();
  let ok = false;
  try { ok = document.execCommand('copy'); } catch { ok = false; }
  ta.remove();
  return ok;
}

export function renderPrompts(el: HTMLElement): void {
  const cv = getActive();
  const role = roleOf(cv);
  const PROMPTS = role.prompts;
  const groups = ORDER.map((s) => [s, PROMPTS.filter((p) => p.section === s)] as const).filter(([, ps]) => ps.length);
  el.innerHTML = `<h1>${t(UI.promptsTitle)}</h1><p class="muted">${t(UI.promptsIntro)}</p>
    <p class="small">${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${t(UI.roleNow)}: <strong>${esc(t(role.label))}</strong> · <a href="#/builder">${t(UI.editCv)}</a></p>
    ${groups.map(([s, ps]) => `<h2>${t(UI.sections[s])}</h2><div class="cards">${ps.map((p) => `
      <div class="card prompt" data-id="${esc(p.id)}">
        <h3>${esc(t(p.title))}</h3><p>${esc(t(p.explain))}</p>
        ${p.input ? `<label>${esc(t(p.input))}<textarea class="p-input" rows="4"></textarea></label>` : ''}
        <label>${t(UI.generated)}<textarea class="p-out" rows="8" readonly></textarea></label>
        <button class="btn btn-primary p-copy">${t(UI.copy)}</button>
      </div>`).join('')}</div>`).join('')}`;

  el.querySelectorAll<HTMLElement>('.prompt').forEach((card) => {
    const def = PROMPTS.find((p) => p.id === card.dataset.id)!;
    const inp = card.querySelector<HTMLTextAreaElement>('.p-input');
    const out = card.querySelector<HTMLTextAreaElement>('.p-out')!;
    const btn = card.querySelector<HTMLButtonElement>('.p-copy')!;
    const update = (): void => {
      if (inp) inputs[def.id] = inp.value;
      try { out.value = def.build(cv, inputs[def.id] ?? '', { country: countryOf(cv) }); } catch { out.value = ''; }
    };
    if (inp) { inp.value = inputs[def.id] ?? ''; inp.addEventListener('input', update); }
    btn.addEventListener('click', async () => {
      if (await copyText(out.value)) {
        btn.textContent = t(UI.copied);
        setTimeout(() => { btn.textContent = t(UI.copy); }, 1500);
      } else { out.focus(); out.select(); }
    });
    update();
  });
}
