import { UI } from '../content/ui';
import { runChecks } from '../lib/check';
import { roleOf } from '../lib/active';
import { esc, t } from '../lib/i18n';
import { getActive } from '../lib/store';

export function renderCheck(el: HTMLElement): void {
  const cv = getActive();
  const { score, pages, results } = runChecks(cv);
  const sorted = [...results].sort((a, b) => Number(a.result.pass) - Number(b.result.pass) || b.rule.weight - a.rule.weight);
  el.innerHTML = `<h1>${t(UI.checkTitle)}</h1>
    <p class="muted">${t(UI.checkIntro)} ${t(UI.activeCv)}: <strong>${esc(cv.label)}</strong> · ${t(UI.roleNow)}: <strong>${esc(t(roleOf(cv).label))}</strong></p>
    <div class="score-box">
      <div class="score ${score >= 80 ? 'good' : score >= 50 ? 'ok' : 'bad'}"><span>${score}</span>/100</div>
      <div>${t(UI.pages)}: <strong>${pages}</strong></div>
      <div class="actions"><button class="btn" id="recheck">${t(UI.recheck)}</button>
        <a class="btn btn-primary" href="#/builder">${t(UI.editCv)}</a></div>
    </div>
    <ul class="checks">${sorted.map(({ rule, result, roleSpecific }) => `<li class="${result.pass ? 'pass' : 'fail'}">
      <div class="check-head"><span class="badge ${result.pass ? 'badge-pass' : 'badge-fail'}">${t(result.pass ? UI.pass : UI.fail)}</span>
        <strong>${esc(t(rule.title))}</strong>${roleSpecific ? ` <span class="badge badge-rec">${esc(t(roleOf(cv).label))}</span>` : ''}<span class="muted small">${rule.weight}</span></div>
      ${result.pass ? '' : `<p>${esc(t(result.fix))}</p>`}
      ${result.detail ? `<p class="muted small">${esc(result.detail)}</p>` : ''}
    </li>`).join('')}</ul>`;
  el.querySelector('#recheck')!.addEventListener('click', () => renderCheck(el));
}
