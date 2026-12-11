/**
 * File names for downloads
 * ========================
 *
 * Recruiters save and forward CVs, so the file should carry the person's name in plain ASCII
 * ("Gildong-James-Hong-CV.pdf"), never "이력서_최종.pdf" or "CV (3).pdf".
 */

/**
 * ASCII file stem from the name on the CV: accents removed, each name part capitalised, parts joined
 * with hyphens, hyphens inside a part dropped. "Gil-dong (James) Hong" → "Gildong-James-Hong". A Hangul-only name gives '' (callers then
 * fall back to a generic name).
 */
export function nameStem(fullName: string): string {
  return fullName
    .normalize('NFKD')
    .replace(/[̀-ͯ]/g, '') // drop combining accents: "é" → "e"
    .split(/\s+/)
    .map((part) => part.replace(/[^A-Za-z]/g, ''))
    .filter(Boolean)
    .map((part) => part[0].toUpperCase() + part.slice(1).toLowerCase())
    .join('-');
}

/** What is being saved; used as the file name suffix. */
export type DocumentKind = 'CV' | 'Cover-Letter';

/** "Gildong-Hong-CV" (or just "CV" when the name has no Latin letters). No extension. */
export const documentStem = (fullName: string, kind: DocumentKind): string => {
  const stem = nameStem(fullName);
  return stem ? `${stem}-${kind}` : kind;
};
