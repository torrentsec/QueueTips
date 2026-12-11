/**
 * Uploaded CV files: formats and outcomes
 * =======================================
 *
 * The pure half of reading an uploaded CV: which files are accepted, how a format is recognised
 * from its first bytes, and the typed outcomes the import page turns into messages. The reading
 * itself (services/cvFile.ts) uses this, plus ./officeText.ts for Word and Hangul files and
 * services/pdfReader.ts for PDFs.
 *
 * ./zip.ts and ./officeText.ts stay in core although they decompress with DecompressionStream:
 * that is a web standard Node also provides, so they still run and are tested outside a browser.
 *
 * Supported: PDF, Word (.docx), Hangul (.hwpx) and plain text.
 * Recognised but not readable, with a specific message: old Word (.doc) and old Hangul (.hwp).
 * Both are binary formats; the user is asked to save as .docx/.hwpx/PDF, or to copy and paste.
 */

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
/** Does the file begin with these bytes? */
const startsWith = (bytes: Uint8Array, magic: number[]): boolean => magic.every((b, i) => bytes[i] === b);

/**
 * Decide the format from the file's contents first, and its name second. Contents win because
 * files are often renamed or saved with the wrong extension (e.g. a .doc that is really .docx).
 */
export function detectFormat(bytes: Uint8Array, name: string): CvFileKind | 'old-word' | 'old-hwp' | 'unknown' {
  const ext = name.toLowerCase().split('.').pop() ?? '';
  if (startsWith(bytes, MAGIC.pdf)) return 'pdf';
  if (startsWith(bytes, MAGIC.zip)) return ext === 'hwpx' ? 'hwpx' : 'docx';
  if (startsWith(bytes, MAGIC.ole)) return ext === 'hwp' ? 'old-hwp' : 'old-word';
  if (ext === 'txt' || ext === 'md') return 'text';
  return 'unknown';
}
