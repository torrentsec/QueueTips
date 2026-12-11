/**
 * Printing to PDF
 * ===============
 *
 * The PDF export is the browser's own "Print → Save as PDF" with a print stylesheet. Browsers name
 * the PDF after the page title, so for the duration of the print the title becomes the document's
 * file name ("Gildong-Hong-CV") and is restored afterwards.
 */

import { documentStem, type DocumentKind } from '../core/fileName';

/** Open the print dialog with a PDF file name based on the person's name. */
export function printAs(fullName: string, kind: DocumentKind): void {
  const previousTitle = document.title;
  document.title = documentStem(fullName, kind);
  addEventListener('afterprint', () => { document.title = previousTitle; }, { once: true });
  window.print();
}
