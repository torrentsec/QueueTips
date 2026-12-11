import type { CountryProfile, PromptDef, RoleCore, RoleExtras, RoleProfile } from '../../types';
import { PROMPTS } from '../prompts';
import { localise } from '../../core/spelling';
import { nativeBrief } from '../persona';

/** A role without its phrase bank / interview questions (those live in <id>.extras.ts). */
export type RoleBase = Omit<RoleProfile, keyof RoleExtras>;

/** Role context block prepended to every shared prompt template. */
export function roleContext(r: RoleCore): string {
  const ex = r.bulletPairs[0];
  return [
    `TARGET ROLE: ${r.label.en} in the UK (typical titles: ${r.ukTitles.join(', ')}).`,
    `Use these UK job-ad keywords where they are truthful for me: ${r.ukKeywords.join(', ')}.`,
    `Prefer action verbs such as: ${r.actionVerbs.slice(0, 12).join(', ')}.`,
    `Quantify with metrics typical for this field, e.g. ${r.metrics.join('; ')}.`,
    `Style example. Before: "${ex.before}" After: "${ex.after}"`,
  ].join('\n');
}

export const countryContext = (c: CountryProfile): string =>
  `TARGET COUNTRY: ${c.name.en}. Document: ${c.docName}, ${c.typicalPages} pages. ${c.personalDetails.en}`;

/** Wrap a prompt so its output carries the country context and is localised (spelling, UK wording, CV/résumé). */
const withCountry = (p: PromptDef, prefix: string, roleLabel: string): PromptDef => ({
  ...p,
  build: (cv, input, ctx) => localise(`${nativeBrief(ctx.country, roleLabel)}\n${countryContext(ctx.country)}\n${prefix}${p.build(cv, input, ctx)}`, ctx.country),
});

/** Builds a role: every shared prompt gets the role + country context injected, plus role-only extras. */
export function defineRole(core: RoleCore, extraPrompts: PromptDef[] = []): RoleBase {
  const ctx = core.id === 'other' ? '' : roleContext(core) + '\n';
  return { ...core, prompts: [...PROMPTS, ...extraPrompts].map((p) => withCountry(p, ctx + '\n', core.label.en)) };
}

/** Join a role with its extras file. */
export const withExtras = (base: RoleBase, extras: RoleExtras): RoleProfile => ({ ...base, ...extras });
