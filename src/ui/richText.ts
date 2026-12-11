/**
 * Plain text to HTML for guide articles
 * =====================================
 *
 * Guide text in content/guides.ts is written as plain text so it is easy to edit and translate.
 * This turns it into safe HTML with two small rules:
 *
 *   - a blank line starts a new block,
 *   - lines that start with "- " become a bulleted list; other lines in the same block become
 *     one paragraph with line breaks kept.
 *
 * Everything is escaped, so guide text can never inject markup.
 */

import { esc } from '../core/html';

/** Convert guide text to paragraphs and bullet lists. */
export function textToHtml(text: string): string {
  return text.split(/\n{2,}/).map((block) => {
    let html = '';
    let paragraph: string[] = [];
    let items: string[] = [];
    /** Write out whatever paragraph or list has been collected so far. */
    const flush = (): void => {
      if (paragraph.length) html += `<p>${paragraph.map(esc).join('<br>')}</p>`;
      if (items.length) html += `<ul>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
      paragraph = [];
      items = [];
    };
    for (const line of block.split('\n')) {
      if (line.startsWith('- ')) { if (paragraph.length) flush(); items.push(line.slice(2)); }
      else { if (items.length) flush(); paragraph.push(line); }
    }
    flush();
    return html;
  }).join('');
}
