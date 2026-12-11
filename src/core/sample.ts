/**
 * Sample CVs for another country
 * ==============================
 *
 * Example and sample CVs are written for the UK. This shows them as they would read in the
 * target country: spelling and currency converted, and UK contact details swapped for local ones.
 */

import type { CVContent, CountryId, CountryProfile } from '../types';
import { localise } from './spelling';

const CONTACT: Record<CountryId, { location: string; phone: string }> = {
  uk: { location: 'London, UK', phone: '+44 7700 900123' },
  us: { location: 'Seattle, WA', phone: '+1 206 555 0134' },
  ca: { location: 'Toronto, ON', phone: '+1 416 555 0134' },
  au: { location: 'Sydney, NSW', phone: '+61 491 570 156' },
  nz: { location: 'Auckland, New Zealand', phone: '+64 21 555 0134' },
};

function deep<T>(v: T, c: CountryProfile): T {
  if (typeof v === 'string') return localise(v, c) as T;
  if (Array.isArray(v)) return v.map((x) => deep(x, c)) as T;
  if (v && typeof v === 'object') return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, deep(x, c)])) as T;
  return v;
}

/**
 * A sample or example CV (written in British English) as it would read for another country:
 * spelling and currency converted, and a UK address and phone swapped for local ones.
 */
export function localiseSample(s: CVContent, c: CountryProfile): CVContent {
  if (c.id === 'uk') return s;
  const out = deep(s, c);
  const ukBased = /\b(UK|London|Manchester|Edinburgh|Birmingham|Bristol|Leeds|Glasgow|Cambridge|Oxford)\b|,\s*(US|Australian|Canadian|New Zealand)\s*$/i.test(s.profile.location);
  if (ukBased) out.profile = { ...out.profile, ...CONTACT[c.id], rightToWork: c.workRights[0]?.template ?? '' };
  return out;
}
