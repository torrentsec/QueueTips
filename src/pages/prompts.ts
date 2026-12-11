/**
 * AI prompts page (#/prompts)
 * ===========================
 *
 * The app has no AI of its own (no backend, no API keys). Instead it writes ready-made prompts
 * that people copy into the AI chat tool they already use. Each prompt is filled in from the
 * active CV (role, country, the person's own text), so the answer comes back in the right
 * spelling and conventions.
 *
 * Prompts are grouped by CV section. Some take an extra input (for example a Korean bullet to
 * translate); what people type there is kept in memory while they switch language, but never saved.
 */

import { countryOf, roleOf } from '../core/cvContext';
import { UI } from '../content/ui';
import { esc } from '../core/html';
import { t } from '../services/i18n';
import { getActive } from '../services/store';
import { copyText } from '../services/clipboard';
import type { Section } from '../types';

/** The order prompt groups appear in, matching the order of a CV. */
const ORDER: Section[] = ['general', 'profile', 'experience', 'education', 'skills', 'extras'];

/** What people typed into each prompt's input box, by prompt id. Module-level so it survives a redraw. */
const inputs: Record<string, string> = {};

/** How long the "Copied" confirmation stays on the button. */
const COPIED_MS = 1500;

/** Draw the prompts for the active CV's role into `el`. */
export function renderPrompts(el: HTMLElement): void {
  const cv = getActive();
  const role = roleOf(cv);
  const prompts = role.prompts;
  const groups = ORDER
    .map((section) => [section, prompts.filter((p) => p.section === section)] as const)
    .filter(([, inSection]) => inSection.length);

  el.innerHTML = `<h1>${t(UI.promptsTitle)}</h1><p class="muted">${t(UI.promptsIntro)}</p>
    <p class="small">${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${t(UI.roleNow)}: <strong>${esc(t(role.label))}</strong> · <a href="#/builder">${t(UI.editCv)}</a></p>
    ${groups.map(([section, inSection]) => `<h2>${t(UI.sections[section])}</h2><div class="cards">${inSection.map((p) => `
      <div class="card prompt" data-id="${esc(p.id)}">
        <h3>${esc(t(p.title))}</h3><p>${esc(t(p.explain))}</p>
        ${p.input ? `<label>${esc(t(p.input))}<textarea class="p-input" rows="4"></textarea></label>` : ''}
        <label>${t(UI.generated)}<textarea class="p-out" rows="8" readonly></textarea></label>
        <button class="btn btn-primary p-copy">${t(UI.copy)}</button>
      </div>`).join('')}</div>`).join('')}`;

  el.querySelectorAll<HTMLElement>('.prompt').forEach((card) => {
    const def = prompts.find((p) => p.id === card.dataset.id)!;
    const input = card.querySelector<HTMLTextAreaElement>('.p-input');
    const output = card.querySelector<HTMLTextAreaElement>('.p-out')!;
    const copyButton = card.querySelector<HTMLButtonElement>('.p-copy')!;

    /** Rebuild this prompt's text from the CV and the input box. A failing builder shows an empty box rather than breaking the page. */
    const update = (): void => {
      if (input) inputs[def.id] = input.value;
      try { output.value = def.build(cv, inputs[def.id] ?? '', { country: countryOf(cv) }); } catch { output.value = ''; }
    };

    if (input) { input.value = inputs[def.id] ?? ''; input.addEventListener('input', update); }

    // Copy to the clipboard; if the browser refuses, select the text so people can copy it by hand.
    copyButton.addEventListener('click', async () => {
      if (await copyText(output.value)) {
        copyButton.textContent = t(UI.copied);
        setTimeout(() => { copyButton.textContent = t(UI.copy); }, COPIED_MS);
      } else { output.focus(); output.select(); }
    });
    update();
  });
}
