import type { PromptDef, RoleCore, RoleProfile } from '../../types';
import { PROMPTS } from '../prompts';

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

/** Builds a RoleProfile: every shared prompt gets the role context injected, plus role-only extras. */
export function defineRole(core: RoleCore, extraPrompts: PromptDef[] = []): RoleProfile {
  const ctx = core.id === 'other' ? '' : roleContext(core) + '\n\n';
  const shared = PROMPTS.map((p) => ({ ...p, build: (cv: Parameters<PromptDef['build']>[0], input: string) => ctx + p.build(cv, input) }));
  return { ...core, prompts: [...shared, ...extraPrompts] };
}
