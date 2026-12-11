import { lint } from '../src/core/lint';
import { getCountry } from '../src/content/countries';
import { getStandards } from '../src/content/standards';
import { ROLES } from '../src/content/roles';
import { respell } from '../src/core/spelling';
let n = 0, bad = 0;
for (const cid of ['uk', 'us'] as const) {
  const country = getCountry(cid), standards = getStandards(cid);
  for (const r of ROLES) for (const p of [...r.bulletPairs, ...r.phraseBank]) {
    n++; const t = cid === 'us' ? respell(p.after, 'en-US') : p.after;
    const is = lint(t, { country, standards, field: 'bullet' });
    if (is.length) { bad++; if (cid === 'uk') console.log(`${r.id} [${is.map((i) => i.rule + ':' + t.slice(i.start, i.end).slice(0, 30)).join(' | ')}] ${p.after}`); }
  }
}
console.log(`${bad}/${n} phrase-bank rewrites flagged`);
