/**
 * Country and role pickers
 * ========================
 *
 * The two choices that shape everything else: where the person is applying, and for what kind of
 * job. Shown in the builder's first two steps and on the landing page. Each card is a toggle button
 * (`aria-pressed`) carrying its id in a data attribute; the page that shows the grid handles clicks.
 */

import { COUNTRIES } from '../content/countries';
import { ROLES } from '../content/roles';
import { t } from '../services/i18n';
import { esc } from '../core/html';

/** Grid of country cards. Each card shows the document name, usual length and spelling. Default: UK. */
export function countryGrid(selected: string | undefined): string {
  return `<div class="role-grid">${COUNTRIES.map((c) => `<button type="button" class="role-card" data-country="${c.id}" aria-pressed="${c.id === (selected ?? 'uk')}">
    <strong>${esc(t(c.name))}</strong><span>${esc(c.docName)} · ${c.typicalPages}p · ${c.spelling}</span></button>`).join('')}</div>`;
}

/** Grid of role cards. Each card shows two typical job titles. Default: the generic role. */
export function roleGrid(selected: string | undefined): string {
  return `<div class="role-grid">${ROLES.map((r) => `<button type="button" class="role-card" data-role="${r.id}" aria-pressed="${r.id === (selected ?? 'other')}">
    <strong>${esc(t(r.label))}</strong><span>${esc(r.ukTitles.slice(0, 2).join(' · '))}</span></button>`).join('')}</div>`;
}
