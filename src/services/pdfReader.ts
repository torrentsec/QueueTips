/**
 * Reading PDF files with pdf.js
 * =============================
 *
 * Opens a PDF with Mozilla's pdf.js, collects each page's positioned text fragments and hands
 * them to core/files/pdfLayout.ts, which rebuilds the lines.
 *
 * This is a service, not core logic, because it depends on the browser build: pdf.js runs in a
 * web worker whose URL Vite provides, and the character maps are served from the site.
 *
 * pdf.js is large (about 1.7 MB with its worker), so it is loaded only when someone picks a PDF,
 * via a dynamic import, and never on page load.
 *
 * Korean PDFs exported from older Hangul or Word versions may use CID fonts without a Unicode map.
 * pdf.js then needs Adobe's "CMap" tables to turn glyph codes into Hangul. We ship only the Korean
 * ones (see scripts/copy-pdf-cmaps.mjs) under /cmaps/.
 */

import { itemsToLines, type PdfTextItem } from '../core/files/pdfLayout';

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
