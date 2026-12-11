/**
 * CV check (#/check)
 * ==================
 *
 * Scores the active CV out of 100 against the rules for its target country and role, and
 * lists what to fix, most important first. Each failed rule has a "Fix" button that opens the
 * builder at the right step with the cursor in the right field (core/fixTarget.ts).
 *
 * The rules and scoring are in core/check.ts. The page count comes from the preview
 * (ui/cvPreview.ts), because it depends on how the chosen template lays the CV out.
 */

import { UI } from '../content/ui';
import { runChecks } from '../core/check';
import { roleOf } from '../core/cvContext';
import { fixTargetFor, type FixField } from '../core/fixTarget';
import { estimatePages } from '../ui/cvPreview';
import { esc } from '../core/html';
import { t } from '../services/i18n';
import { getActive } from '../services/store';
import { setBuilderStep } from '../services/builderNav';
import type { BuilderStep, CheckRule } from '../types';

/** Score thresholds for the colour of the score ring. */
const GOOD_FROM = 80;
const OK_FROM = 50;

/** How much a rule matters, as one to three dots: weight 8+ is high, 4+ is medium, else low. */
const impactLevel = (rule: CheckRule): 1 | 2 | 3 => (rule.weight >= 8 ? 3 : rule.weight >= 4 ? 2 : 1);

/**
 * The CSS selector for a fix target's field. The builder marks each input with data-f="<path>";
 * the referees switch is the one control without a path.
 */
const selectorFor = (field: FixField): string => field.kind === 'refereeSwitch' ? '[data-ref-on]' : `[data-f="${field.path}"]`;

/** Draw the check results for the active CV. */
export function renderCheck(el: HTMLElement): void {
  const cv = getActive();
  const role = roleOf(cv);
  const { score, pages, results } = runChecks(cv, estimatePages(cv));
  const failed = results.filter((r) => !r.result.pass).sort((a, b) => b.rule.weight - a.rule.weight);
  const passed = results.filter((r) => r.result.pass);
  const tone = score >= GOOD_FROM ? 'good' : score >= OK_FROM ? 'ok' : 'bad';

  /** One rule as a list item. Failed rules add impact dots, a Fix button, the advice and any detail. */
  const item = ({ rule, result, roleSpecific }: (typeof results)[number]): string => {
    const level = impactLevel(rule);
    const target = fixTargetFor(rule);
    return `<li class="${result.pass ? 'pass' : 'fail'}">
      <div class="check-head"><strong>${esc(t(rule.title))}</strong>${roleSpecific ? ` <span class="badge badge-rec">${esc(t(role.label))}</span>` : ''}
        ${result.pass ? '' : `<span class="impact" title="${esc(t(UI.ux.impact))}"><span aria-hidden="true">${'●'.repeat(level)}</span><span class="sr-only">${esc(t(UI.ux.impactLevels[level - 1]))}</span></span>
        <button type="button" class="btn btn-sm" data-fix="${target.step}" data-field="${esc(selectorFor(target.field))}">${t(UI.ux.fix)} →</button>`}</div>
      ${result.pass ? '' : `<p>${esc(t(result.fix))}</p>`}
      ${result.detail && !result.pass ? `<p class="muted small">${esc(result.detail)}</p>` : ''}
    </li>`;
  };

  el.innerHTML = `<h1>${t(UI.checkTitle)}</h1>
    <p class="muted">${t(UI.checkIntro)} ${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${t(UI.roleNow)}: <strong>${esc(t(role.label))}</strong></p>
    <div class="score-box">
      <div class="ring ${tone}" style="--p:${score}" role="img" aria-label="${score}/100"><span>${score}</span></div>
      <dl class="stats"><div><dt>${t(UI.ux.toFix)}</dt><dd>${failed.length}</dd></div><div><dt>${t(UI.ux.passed)}</dt><dd>${passed.length}</dd></div>
        <div><dt>${t(UI.pages)}</dt><dd>${pages}</dd></div></dl>
      <div class="actions"><button class="btn btn-ghost" id="recheck">${t(UI.recheck)}</button>
        <a class="btn btn-primary" href="#/builder">${t(UI.editCv)}</a></div>
    </div>
    ${failed.length ? `<h2>${t(UI.ux.toFix)} <span class="count">${failed.length}</span></h2><ul class="checks">${failed.map(item).join('')}</ul>`
      : `<p class="all-pass">${t(UI.ux.allPass)}</p>`}
    <details class="passed"><summary>${t(UI.ux.passed)} <span class="count">${passed.length}</span></summary><ul class="checks">${passed.map(item).join('')}</ul></details>`;

  el.querySelector('#recheck')!.addEventListener('click', () => { renderCheck(el); el.querySelector<HTMLElement>('#recheck')?.focus(); });

  // Fix: tell the builder which step and field to open, then go there.
  el.querySelectorAll<HTMLElement>('[data-fix]').forEach((button) => button.addEventListener('click', () => {
    setBuilderStep(button.dataset.fix as BuilderStep, button.dataset.field!);
    location.hash = '#/builder';
  }));
}
