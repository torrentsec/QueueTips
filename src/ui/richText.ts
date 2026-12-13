/**
 * Plain text to HTML for guide articles
 * =====================================
 *
 * The converter now lives in core/richText.ts (it is pure, and the interview-prep views and the
 * prerender script need it too). This file re-exports it so existing imports keep working.
 */

export { textToHtml } from '../core/richText';
