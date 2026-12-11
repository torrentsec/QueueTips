/**
 * Reading an uploaded CV file
 * ===========================
 *
 * One entry point, `readCvFile`, for every file type the import page accepts. It recognises the
 * format (core/files), extracts plain text and reports problems as a small set of typed outcomes,
 * which the page turns into Korean or English messages. Nothing is sent anywhere: the bytes are
 * read in memory, on the device, and dropped when the function returns.
 */

import { MAX_FILE_BYTES, detectFormat, type CvFileResult } from '../core/files';
import { docxToText, hwpxToText } from '../core/files/officeText';
import { ZipError } from '../core/files/zip';
import { PdfError, pdfToText } from './pdfReader';

/** A PDF with fewer readable characters than this is treated as a scan or an image. */
const MIN_PDF_TEXT = 20;

/**
 * Read a CV file chosen by the user and return its text.
 *
 * Never throws for problems with the file itself; those come back as `{ ok: false, reason }`.
 * Unexpected programming errors still throw, so they are not silently hidden.
 */
export async function readCvFile(file: File): Promise<CvFileResult> {
  if (file.size > MAX_FILE_BYTES) return { ok: false, reason: 'too-big' };
  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = detectFormat(bytes, file.name);

  try {
    switch (kind) {
      case 'old-word':
      case 'old-hwp':
        return { ok: false, reason: kind };
      case 'unknown':
        return { ok: false, reason: 'unsupported' };
      case 'text': {
        const text = new TextDecoder('utf-8').decode(bytes).trim();
        return text ? { ok: true, kind, text } : { ok: false, reason: 'empty' };
      }
      case 'docx':
      case 'hwpx': {
        const text = kind === 'docx' ? await docxToText(bytes) : await hwpxToText(bytes);
        return text ? { ok: true, kind, text } : { ok: false, reason: 'empty' };
      }
      case 'pdf': {
        const { text, pages } = await pdfToText(bytes);
        // Pages but (almost) no text means the PDF is a scan or an image.
        if (text.replace(/\s/g, '').length < MIN_PDF_TEXT) return { ok: false, reason: pages > 0 ? 'scanned' : 'empty' };
        return { ok: true, kind, text, pages };
      }
    }
  } catch (e) {
    if (e instanceof PdfError) return { ok: false, reason: e.reason === 'password' ? 'password' : 'unsupported' };
    if (e instanceof ZipError) return { ok: false, reason: 'unsupported' };
    throw e;
  }
}
