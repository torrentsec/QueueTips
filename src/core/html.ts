/**
 * Escaping text for HTML
 * ======================
 *
 * Pages, UI helpers and CV templates build their markup as template strings. Any value that came from the person (their CV, a
 * pasted advert, a file name) or from content must go through `esc` before it is placed in markup,
 * so that text such as "<b>" or a stray quote is shown as text and can never become HTML or script.
 */

const ENTITIES: Record<string, string> = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };

/** Escape text for safe insertion into HTML element content or a quoted attribute value. */
export const esc = (s: string): string => String(s ?? '').replace(/[&<>"']/g, (c) => ENTITIES[c]);
