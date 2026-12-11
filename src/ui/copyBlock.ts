/**
 * Read-only text with a Copy button
 * =================================
 *
 * Used for AI prompts, LinkedIn text and phone-screen scripts: the person reads the text and copies
 * it into another app. `copyBlock` returns the markup; `wireCopy` handles every Copy button inside a
 * container with one delegated listener, so blocks added later work too.
 */

import { UI } from '../content/ui';
import { copyText } from '../services/clipboard';
import { t } from '../services/i18n';
import { esc } from '../core/html';

/** How long the button says "Copied!" before returning to "Copy". */
const CONFIRM_MS = 1500;

/** Markup for a read-only text area with a Copy button. */
export const copyBlock = (text: string, rows = 6): string =>
  `<div class="copyblock"><textarea readonly rows="${rows}">${esc(text)}</textarea><button type="button" class="btn btn-sm btn-primary" data-copy>${t(UI.copy)}</button></div>`;

/**
 * Make every Copy button inside `container` work. If copying is refused, the text is selected so the
 * person can copy it themselves.
 */
export function wireCopy(container: HTMLElement): void {
  container.addEventListener('click', (ev) => {
    const button = (ev.target as HTMLElement).closest<HTMLButtonElement>('[data-copy]');
    if (!button) return;
    void copyFrom(button.parentElement!.querySelector('textarea')!, button);
  });
}

/**
 * Copy the text in `area` and say "Copied!" on `button` for a moment. If the browser refuses, select
 * the text so the person can copy it by hand. Shared by `wireCopy` and the AI prompts page.
 */
export async function copyFrom(area: HTMLTextAreaElement, button: HTMLButtonElement): Promise<void> {
  if (await copyText(area.value)) {
    button.textContent = t(UI.copied);
    setTimeout(() => { button.textContent = t(UI.copy); }, CONFIRM_MS);
  } else {
    area.focus();
    area.select();
  }
}
