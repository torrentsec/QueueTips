/**
 * Sources behind a country's advice
 * =================================
 *
 * Every rule the app applies for a country cites a published source, and every visa wording
 * links to the government page. The About page lists them so people can check the advice
 * themselves. Many rules cite the same page, so this gathers each link once.
 */

import type { Bi, CountryProfile, CountryStandards } from '../types';

/** One link to show: who published it and what it is called. */
export interface SourceLink { label: string; url: string }

/**
 * The distinct pages a country's advice relies on: standards sources first ("Publisher: Title"),
 * then visa pages. `visaLabel` turns a visa link's bilingual label into text in the app's language.
 */
export function countrySources(country: CountryProfile, standards: CountryStandards, visaLabel: (label: Bi) => string): SourceLink[] {
  const seen = new Map<string, SourceLink>();
  for (const rule of standards.rules) {
    if (!seen.has(rule.source.url)) seen.set(rule.source.url, { label: `${rule.source.publisher}: ${rule.source.title}`, url: rule.source.url });
  }
  const visas = country.workRights.map((w) => w.link).filter((l): l is NonNullable<typeof l> => !!l)
    .map((l) => ({ label: visaLabel(l.label), url: l.url }));
  return [...seen.values(), ...visas];
}
