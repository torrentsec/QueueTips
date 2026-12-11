import { UI } from '../content/ui';
import { runChecks } from '../core/check';
import { roleOf } from '../core/cvContext';
import { estimatePages } from '../ui/cvPreview';
import { esc } from '../ui/html';
import { t } from '../services/i18n';
import { getActive } from '../services/store';
import type { CheckRule } from '../types';
import { setBuilderStep, type BuilderStep } from '../services/builderNav';

type StepId = BuilderStep;
/** Which builder step fixes a rule, so each failed check links straight to the field (no navigational excise). */
function stepFor(rule: CheckRule): StepId {
  const k = `${rule.id} ${rule.title.en}`.toLowerCase();
  if (/length|page/.test(k)) return 'layout';
  if (/gpa|education|degree/.test(k)) return 'education';
  if (/english|interest|referee|language(?!s and)/.test(k)) return 'extras';
  if (/skill|stack|tools|tech-in/.test(k)) return 'skills';
  if (/bullet|metric|number|scale|impact|lint|native english|employer|title|outcome|scope|budget|currency|engagement|anonymi|research|process|team/.test(k)) return 'experience';
  return 'profile';
}

/** The field that fixes a rule, so the Fix button lands the cursor on it, not just on the step. */
function fieldFor(rule: CheckRule): string {
  const k = `${rule.id} ${rule.title.en}`.toLowerCase();
  const f = (p: string) => `[data-f="${p}"]`;
  if (/work-rights|right to work/.test(k)) return f('profile.rightToWork');
  if (/linkedin/.test(k)) return f('profile.linkedin');
  if (/github|portfolio/.test(k)) return f('profile.github');
  if (/name-contact|contact/.test(k)) return f('profile.fullName');
  if (/summary|profile/.test(k)) return f('profile.summary');
  if (/gpa|education|degree/.test(k)) return f('education.0.details');
  if (/interest/.test(k)) return f('extras.interests');
  if (/referee/.test(k)) return '[data-ref-on]';
  if (/english|language/.test(k)) return f('extras.languages');
  if (/skill|stack|tools|tech-in/.test(k)) return f('skills');
  if (/employer/.test(k)) return f('experience.0.employerNote');
  if (/title/.test(k)) return f('experience.0.title');
  return f('experience.0.bullets');
}

export function renderCheck(el: HTMLElement): void {
  const cv = getActive();
  const { score, pages, results } = runChecks(cv, estimatePages(cv));
  const failed = results.filter((r) => !r.result.pass).sort((a, b) => b.rule.weight - a.rule.weight);
  const passed = results.filter((r) => r.result.pass);
  const tone = score >= 80 ? 'good' : score >= 50 ? 'ok' : 'bad';
  const lvl = (r: CheckRule): number => (r.weight >= 8 ? 3 : r.weight >= 4 ? 2 : 1);
  const item = ({ rule, result, roleSpecific }: (typeof results)[number]) => `<li class="${result.pass ? 'pass' : 'fail'}">
      <div class="check-head"><strong>${esc(t(rule.title))}</strong>${roleSpecific ? ` <span class="badge badge-rec">${esc(t(roleOf(cv).label))}</span>` : ''}
        ${result.pass ? '' : `<span class="impact" title="${esc(t(UI.ux.impact))}"><span aria-hidden="true">${'●'.repeat(lvl(rule))}</span><span class="sr-only">${esc(t(UI.ux.impactLevels[lvl(rule) - 1]))}</span></span>
        <button type="button" class="btn btn-sm" data-fix="${stepFor(rule)}" data-field="${esc(fieldFor(rule))}">${t(UI.ux.fix)} →</button>`}</div>
      ${result.pass ? '' : `<p>${esc(t(result.fix))}</p>`}
      ${result.detail && !result.pass ? `<p class="muted small">${esc(result.detail)}</p>` : ''}
    </li>`;
  el.innerHTML = `<h1>${t(UI.checkTitle)}</h1>
    <p class="muted">${t(UI.checkIntro)} ${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${t(UI.roleNow)}: <strong>${esc(t(roleOf(cv).label))}</strong></p>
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
  el.querySelectorAll<HTMLElement>('[data-fix]').forEach((b) => b.addEventListener('click', () => {
    setBuilderStep(b.dataset.fix as StepId, b.dataset.field!);
    location.hash = '#/builder';
  }));
}
