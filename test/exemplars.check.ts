import { lint } from '../src/core/lint';
import { getCountry } from '../src/content/countries';
import { getStandards } from '../src/content/standards';
import { EXEMPLARS } from '../src/content/exemplars';
import { respell } from '../src/core/spelling';
import { EXEMPLAR_LEVELS, type CountryId } from '../src/types';
let n = 0, bad = 0;
for (const cid of ['uk', 'us'] as CountryId[]) {
  const country = getCountry(cid), standards = getStandards(cid);
  for (const [role, ex] of Object.entries(EXEMPLARS)) for (const lvl of EXEMPLAR_LEVELS) {
    const cv = ex[lvl];
    if (!cv) continue;
    const tx = (s: string) => (cid === 'us' ? respell(s, 'en-US') : s);
    const check = (text: string, field: 'bullet' | 'profile', current?: boolean, siblings?: string[]) => {
      n++; const is = lint(tx(text), { country, standards, field, current, siblings: siblings?.map(tx) });
      if (is.length) { bad++; console.log(`${cid} ${role}/${lvl} [${is.map((i) => i.rule + ':' + tx(text).slice(i.start, i.end)).join(' | ')}] ${text}`); }
    };
    check(cv.profile.summary, 'profile');
    cv.experience.forEach((e, i) => e.bullets.forEach((b) => check(b, 'bullet', i === 0 && /present|current|now/i.test(e.end ?? ''), e.bullets.filter((x) => x !== b))));
  }
}
const missing = Object.entries(EXEMPLARS).flatMap(([r, ex]) => EXEMPLAR_LEVELS.filter((l) => !ex[l]).map((l) => `${r}/${l}`));
if (missing.length) console.log('missing:', missing.join(', '));
console.log(`${bad}/${n} texts flagged`);
process.exit(bad || missing.length ? 1 : 0);
