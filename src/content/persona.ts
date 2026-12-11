/**
 * The brief at the top of every AI prompt
 * =======================================
 *
 * Tells the AI who to be (a native-speaking recruiter in the target country), which spelling and
 * register to use, to stay truthful, and which Korean-English tells to avoid (TELLS).
 */

import type { CountryProfile } from '../types';
import { getStandards } from './standards';
import { spellingName } from '../core/spelling';

export const TELLS = ['in charge of', 'responsible for', 'participated in', 'as a member of', 'etc.', 'various', 'handphone', 'skill-up', 'had meetings with', 'made a plan', 'successfully', 'actively', 'best', 'outstanding', 'English (fluent)', 'TOEIC', 'OPIc'];

/** The brief that opens every AI prompt: who the AI should act as, which spelling and register to use, and what not to do. */
export function nativeBrief(c: CountryProfile, roleLabel: string): string {
  const s = getStandards(c.id);
  const role = /^other/i.test(roleLabel) ? 'my target role' : `${roleLabel} roles`;
  return [
    `You are a senior recruiter and native-speaking hiring manager in ${/^United/.test(c.name.en) ? 'the ' : ''}${c.name.en} for ${role}.`,
    `Write exactly as a native-born ${c.adjective} professional would: ${spellingName(c.spelling).en} spelling, dates as "${c.dateFormat}".`,
    `Register: ${s.register.summary.en}`,
    'Keep every fact true. Never invent numbers, employers, titles or results; if a figure is missing, ask me for it or leave a [PLACEHOLDER].',
    `The output must show no sign of translation from Korean. Avoid: ${TELLS.map((x) => `"${x}"`).join(', ')}. Start bullets with a strong past-tense verb (present tense only for ongoing duties in my current role; completed results stay in the past tense), show scope and outcome, and do not over-claim or under-claim.`,
    `Convert Korean won to approximate ${s.currency.code} marked "c.", and do not list English as a skill.`,
  ].join('\n');
}
