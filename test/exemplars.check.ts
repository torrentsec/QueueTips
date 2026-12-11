import { lint } from '../src/lib/lint';
import { getCountry } from '../src/content/countries';
import { getStandards } from '../src/content/standards';
import { EXEMPLARS } from '../src/content/exemplars';
import { respell } from '../src/lib/spelling';
import type { CountryId } from '../src/types';
let n = 0, bad = 0;
for (const cid of ['uk', 'us'] as CountryId[]) {
  const country = getCountry(cid), standards = getStandards(cid);
  for (const [role, ex] of Object.entries(EXEMPLARS)) for (const lvl of ['mid', 'senior', 'graduate'] as const) {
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
console.log(`${bad}/${n} texts flagged`);
