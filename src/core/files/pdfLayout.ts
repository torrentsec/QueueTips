/**
 * Rebuilding lines from PDF text fragments
 * ========================================
 *
 * PDFs do not store lines or paragraphs: each page is a list of positioned text fragments
 * ("draw 'Samsung' at x=72, y=640"). services/pdfReader.ts reads those fragments with Mozilla's
 * pdf.js; this module rebuilds reading-order lines from them:
 *
 *   1. group fragments whose baselines are at (nearly) the same height into one line;
 *   2. sort each line left to right;
 *   3. join neighbours with nothing, a space, or " | " depending on the gap between them. A wide
 *      gap usually means a new table column (기간 | 회사명 | 직위), and " | " is the separator the
 *      Korean CV parser already understands.
 *
 * Pure geometry on plain objects, so it is unit-tested in Node (test/files.test.ts).
 */

/** The parts of a pdf.js text item we use. `transform[4]` and `[5]` are the x and y of the baseline. */
export interface PdfTextItem {
  str: string;
  transform: number[];
  width: number;
  height: number;
}

/** Fragments on baselines closer than this fraction of the font height are on the same line. */
const SAME_LINE = 0.5;
/** A gap wider than this fraction of the font height is a word space. */
const WORD_GAP = 0.2;
/** A gap wider than this multiple of the font height is a new table column. */
const COLUMN_GAP = 2.2;

/**
 * Rebuild lines of text from one page's fragments. Pure function, exported for unit tests.
 *
 * PDF y coordinates grow upwards, so lines are emitted from the highest y to the lowest.
 */
export function itemsToLines(items: PdfTextItem[]): string[] {
  const fragments = items
    .filter((it) => it.str.trim() !== '')
    .map((it) => ({ text: it.str, x: it.transform[4], y: it.transform[5], width: it.width, size: Math.abs(it.height) || 10 }));

  // 1. Group into lines: walk from top to bottom, starting a new line when the baseline moves.
  fragments.sort((a, b) => b.y - a.y || a.x - b.x);
  const lines: (typeof fragments)[] = [];
  for (const f of fragments) {
    const current = lines[lines.length - 1];
    if (current && Math.abs(current[0].y - f.y) <= current[0].size * SAME_LINE) current.push(f);
    else lines.push([f]);
  }

  // 2 and 3. Order each line left to right and join fragments by the size of the gap between them.
  return lines.map((line) => {
    line.sort((a, b) => a.x - b.x);
    let text = line[0].text;
    for (let i = 1; i < line.length; i++) {
      const prev = line[i - 1];
      const gap = line[i].x - (prev.x + prev.width);
      const size = Math.max(prev.size, line[i].size);
      const joiner = gap > size * COLUMN_GAP ? ' | ' : gap > size * WORD_GAP && !/\s$/.test(text) && !/^\s/.test(line[i].text) ? ' ' : '';
      text += joiner + line[i].text;
    }
    return text.replace(/\s+/g, ' ').trim();
  });
}
