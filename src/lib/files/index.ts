/**
 * Reading an uploaded CV file
 * ===========================
 *
 * One entry point, `readCvFile`, for every file type the import page accepts. It decides the format,
 * extracts plain text and reports problems as a small set of typed outcomes, which the page turns
 * into Korean or English messages. This module never touches the page and never sends the file
 * anywhere: the bytes are read in memory, on the device, and dropped when the function returns.
 *
 * Supported: PDF, Word (.docx), Hangul (.hwpx) and plain text.
 * Recognised but not readable, with a specific message: old Word (.doc) and old Hangul (.hwp).
 * Both are binary formats; the user is asked to save as .docx/.hwpx/PDF, or to copy and paste.
 */

import { docxToText, hwpxToText } from './officeText';
import { PdfError, pdfToText } from './pdfText';
import { ZipError } from './zip';

/** Largest file we try to read. CVs are tens or hundreds of KB; this stops a stray video locking the tab. */
export const MAX_FILE_BYTES = 15 * 1024 * 1024;

/** The `accept` attribute for the file picker: extensions and MIME types we offer to read. */
export const ACCEPTED_FILES = [
  '.pdf', '.docx', '.hwpx', '.txt', '.doc', '.hwp',
  'application/pdf',
  'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
  'text/plain',
].join(',');

export type CvFileKind = 'pdf' | 'docx' | 'hwpx' | 'text';

/** The outcome of reading a file: text on success, otherwise the reason it could not be read. */
export type CvFileResult =
  | { ok: true; kind: CvFileKind; text: string; pages?: number }
  | { ok: false; reason: CvFileProblem };

/**
 * Why a file could not be read. Each reason has its own message in the UI strings.
 * - `too-big`: over MAX_FILE_BYTES
 * - `old-word` / `old-hwp`: .doc or .hwp binary formats
 * - `scanned`: a PDF with pages but no text layer (a scan or a picture of a CV)
 * - `password`: an encrypted PDF
 * - `empty`: the file has no text at all
 * - `unsupported`: any other format, or a damaged file
 */
export type CvFileProblem = 'too-big' | 'old-word' | 'old-hwp' | 'scanned' | 'password' | 'empty' | 'unsupported';

/** First bytes ("magic numbers") that identify a format regardless of the file name. */
const MAGIC = {
  pdf: [0x25, 0x50, 0x44, 0x46], // "%PDF"
  zip: [0x50, 0x4b, 0x03, 0x04], // "PK.." (docx and hwpx are ZIP archives)
  ole: [0xd0, 0xcf, 0x11, 0xe0], // Microsoft compound file (old .doc and old .hwp)
};
const startsWith = (bytes: Uint8Array, magic: number[]): boolean => magic.every((b, i) => bytes[i] === b);

/**
 * Decide the format from the file's contents first, and its name second. Contents win because
 * files are often renamed or saved with the wrong extension (e.g. a .doc that is really .docx).
 */
function detect(bytes: Uint8Array, name: string): CvFileKind | 'old-word' | 'old-hwp' | 'unknown' {
  const ext = name.toLowerCase().split('.').pop() ?? '';
  if (startsWith(bytes, MAGIC.pdf)) return 'pdf';
  if (startsWith(bytes, MAGIC.zip)) return ext === 'hwpx' ? 'hwpx' : 'docx';
  if (startsWith(bytes, MAGIC.ole)) return ext === 'hwp' ? 'old-hwp' : 'old-word';
  if (ext === 'txt' || ext === 'md') return 'text';
  return 'unknown';
}

/**
 * Read a CV file chosen by the user and return its text.
 *
 * Never throws for problems with the file itself; those come back as `{ ok: false, reason }`.
 * Unexpected programming errors still throw, so they are not silently hidden.
 */
export async function readCvFile(file: File): Promise<CvFileResult> {
  if (file.size > MAX_FILE_BYTES) return { ok: false, reason: 'too-big' };
  const bytes = new Uint8Array(await file.arrayBuffer());
  const kind = detect(bytes, file.name);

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
        if (text.replace(/\s/g, '').length < 20) return { ok: false, reason: pages > 0 ? 'scanned' : 'empty' };
        return { ok: true, kind, text, pages };
      }
    }
  } catch (e) {
    if (e instanceof PdfError) return { ok: false, reason: e.reason === 'password' ? 'password' : 'unsupported' };
    if (e instanceof ZipError) return { ok: false, reason: 'unsupported' };
    throw e;
  }
}
