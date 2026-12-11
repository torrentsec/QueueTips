/**
 * Cover letter rules
 * ==================
 *
 * The parts of a cover letter that follow the target country's conventions rather than the
 * person's own writing: how to greet the reader, how to sign off, and who it is addressed to.
 *
 * Both the on-screen preview (templates/render.ts) and the Word export (export/docx.ts) use
 * these functions, so the two always say the same thing. Pure functions only.
 */

import type { CountryProfile, CoverLetter } from '../types';

/** A blank cover letter, used the first time someone opens the cover letter page for a CV. */
export const EMPTY_COVER: Readonly<CoverLetter> = Object.freeze({ recipientName: '', company: '', jobTitle: '', ad: '', opening: '', body: '', closing: '' });

/** The lines around the letter's body that depend on whether the reader's name is known. */
export interface CoverLines {
  /** "Dear Ms Smith," when the reader is known, otherwise the country's neutral greeting. */
  greeting: string;
  /** "Yours sincerely" when the reader is known, "Yours faithfully" (UK) or the local equivalent when not. */
  signOff: string;
  /** The address block: the reader's name and the company, whichever are filled in. */
  recipient: string[];
}

/** Matches the "[Title] [Surname]" placeholder in a country's greeting template, e.g. "Dear [Mr/Ms] [Surname],". */
const NAME_PLACEHOLDER = /\[[^\]]*\](\s*\[[^\]]*\])?/;

/** Work out the greeting, sign-off and address lines for a letter, following the country's conventions. */
export function coverLines(cover: CoverLetter, country: CountryProfile): CoverLines {
  const conventions = country.coverLetter;
  const reader = cover.recipientName.trim();
  return {
    greeting: reader ? conventions.greeting.replace(NAME_PLACEHOLDER, reader) : conventions.greetingUnknown,
    signOff: reader ? conventions.signOff : conventions.signOffUnknown,
    recipient: [cover.recipientName, cover.company].map((x) => x.trim()).filter(Boolean),
  };
}

/** Words in the parts of the letter the person writes (opening, body, closing), for the word limit. */
export const coverWordCount = (cover: CoverLetter): number =>
  `${cover.opening} ${cover.body} ${cover.closing}`.split(/\s+/).filter(Boolean).length;
