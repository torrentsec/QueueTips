/**
 * Plain text from PDF files
 * =========================
 *
 * PDFs do not store lines or paragraphs: each page is a list of positioned text fragments
 * ("draw 'Samsung' at x=72, y=640"). We use Mozilla's pdf.js to read those fragments, then rebuild
 * reading-order lines ourselves:
 *
 *   1. group fragments whose baselines are at (nearly) the same height into one line;
 *   2. sort each line left to right;
 *   3. join neighbours with nothing, a space, or " | " depending on the gap between them. A wide
 *      gap usually means a new table column (기간 | 회사명 | 직위), and " | " is the separator the
 *      Korean CV parser already understands.
 *
 * pdf.js is large (about 1.7 MB with its worker), so it is loaded only when someone picks a PDF,
 * via a dynamic import, and never on page load.
 *
 * Korean PDFs exported from older Hangul or Word versions may use CID fonts without a Unicode map.
 * pdf.js then needs Adobe's "CMap" tables to turn glyph codes into Hangul. We ship only the Korean
 * ones (see scripts/copy-pdf-cmaps.mjs) under /cmaps/.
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

/** Thrown for a PDF we cannot read; `reason` selects the message shown to the user. */
export class PdfError extends Error {
  constructor(public readonly reason: 'password' | 'invalid') {
    super(reason);
  }
}

/**
 * Extract the text of a PDF, page by page.
 *
 * @returns the text, and the number of pages, so the caller can tell a scanned (image-only) PDF,
 *          which has pages but no text, from an empty one.
 */
export async function pdfToText(bytes: Uint8Array): Promise<{ text: string; pages: number }> {
  // Loaded on demand: these imports become separate files that are fetched only now.
  const pdfjs = await import('pdfjs-dist');
  const worker = await import('pdfjs-dist/build/pdf.worker.min.mjs?url');
  pdfjs.GlobalWorkerOptions.workerSrc = worker.default;

  // pdf.js 6 never evaluates code found in a file, so no extra hardening option is needed here.
  const task = pdfjs.getDocument({
    data: bytes,
    cMapUrl: `${import.meta.env.BASE_URL}cmaps/`,
    cMapPacked: true,
    disableFontFace: true, // we only read text, so fonts need not be installed in the page
  });

  let doc;
  try {
    doc = await task.promise;
  } catch (e) {
    await task.destroy();
    throw new PdfError((e as { name?: string }).name === 'PasswordException' ? 'password' : 'invalid');
  }

  try {
    const pages: string[] = [];
    for (let n = 1; n <= doc.numPages; n++) {
      const page = await doc.getPage(n);
      const content = await page.getTextContent();
      // Text items have `str`; marked-content items (structure tags) do not and are skipped.
      const items = content.items.filter((it): it is PdfTextItem & typeof it => 'str' in it);
      pages.push(itemsToLines(items).join('\n'));
      page.cleanup();
    }
    return { text: pages.filter(Boolean).join('\n'), pages: doc.numPages };
  } finally {
    // Frees the worker and the document's memory.
    await task.destroy();
  }
}
