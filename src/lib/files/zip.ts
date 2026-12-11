/**
 * Minimal ZIP reader
 * ==================
 *
 * Word (.docx) and Hangul (.hwpx) files are ZIP archives full of XML. To get the text out we only
 * need to read a few named entries, so instead of shipping a ZIP library we read the archive
 * directly and inflate entries with the browser's built-in `DecompressionStream`.
 *
 * How a ZIP file is laid out (only the parts we use):
 *
 *   [local header + data] [local header + data] ... [central directory] [end of central directory]
 *
 * 1. The "end of central directory" record (EOCD) sits at the very end of the file, followed only by
 *    an optional comment of up to 65,535 bytes. It tells us where the central directory starts.
 * 2. The central directory lists every entry: its name, compression method, sizes and the offset of
 *    its local header.
 * 3. Each local header is followed by the entry's (usually deflate-compressed) bytes.
 *
 * Limits, on purpose: no ZIP64 (files over 4 GB), no encryption and no multi-disk archives. A CV
 * never needs them, and an unsupported archive raises a clear error instead of returning garbage.
 *
 * This module has no DOM dependencies, so it runs in browsers and in Node 18+ (for tests).
 */

/** Signature numbers that mark each kind of ZIP record (little-endian "PK.." markers). */
const SIG_EOCD = 0x06054b50;
const SIG_CENTRAL = 0x02014b50;
const SIG_LOCAL = 0x04034b50;

/** Compression methods we can read: 0 = stored (no compression), 8 = deflate. */
const METHOD_STORED = 0;
const METHOD_DEFLATE = 8;

/** One file inside the archive, as described by the central directory. */
export interface ZipEntry {
  /** Path inside the archive, e.g. "word/document.xml" */
  name: string;
  /** 0 = stored, 8 = deflate */
  method: number;
  compressedSize: number;
  /** Byte offset of this entry's local header from the start of the archive */
  localHeaderOffset: number;
}

/** Thrown when the bytes are not a ZIP archive we can read. Callers turn it into a user-facing message. */
export class ZipError extends Error {}

/**
 * Locate the end-of-central-directory record by scanning backwards from the end of the file.
 * Returns its byte offset.
 */
function findEndOfCentralDirectory(view: DataView): number {
  // The EOCD record is 22 bytes long, plus a comment of up to 65,535 bytes after it.
  const earliest = Math.max(0, view.byteLength - 22 - 0xffff);
  for (let i = view.byteLength - 22; i >= earliest; i--) {
    if (view.getUint32(i, true) === SIG_EOCD) return i;
  }
  throw new ZipError('Not a ZIP archive (no end-of-central-directory record).');
}

/**
 * List every entry in a ZIP archive.
 *
 * @param bytes the whole file
 * @returns entries in the order the central directory lists them
 */
export function listZipEntries(bytes: Uint8Array): ZipEntry[] {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const eocd = findEndOfCentralDirectory(view);
  const entryCount = view.getUint16(eocd + 10, true);
  let offset = view.getUint32(eocd + 16, true); // where the central directory starts
  if (offset === 0xffffffff) throw new ZipError('ZIP64 archives are not supported.');

  const decoder = new TextDecoder('utf-8');
  const entries: ZipEntry[] = [];
  for (let i = 0; i < entryCount; i++) {
    if (view.getUint32(offset, true) !== SIG_CENTRAL) throw new ZipError('Corrupt ZIP central directory.');
    const nameLength = view.getUint16(offset + 28, true);
    const extraLength = view.getUint16(offset + 30, true);
    const commentLength = view.getUint16(offset + 32, true);
    entries.push({
      method: view.getUint16(offset + 10, true),
      compressedSize: view.getUint32(offset + 20, true),
      localHeaderOffset: view.getUint32(offset + 42, true),
      name: decoder.decode(bytes.subarray(offset + 46, offset + 46 + nameLength)),
    });
    // The next central directory record follows this one's variable-length fields.
    offset += 46 + nameLength + extraLength + commentLength;
  }
  return entries;
}

/** Inflate raw deflate data using the platform's streaming decompressor. */
async function inflateRaw(data: Uint8Array): Promise<Uint8Array> {
  const stream = new Blob([data as BlobPart]).stream().pipeThrough(new DecompressionStream('deflate-raw'));
  return new Uint8Array(await new Response(stream).arrayBuffer());
}

/**
 * Read one entry's contents as bytes.
 *
 * The central directory gives the compressed size, but the entry's data starts after its *local*
 * header, whose name and extra fields can differ in length from the central copy, so we re-read
 * those lengths from the local header itself.
 */
export async function readZipEntry(bytes: Uint8Array, entry: ZipEntry): Promise<Uint8Array> {
  const view = new DataView(bytes.buffer, bytes.byteOffset, bytes.byteLength);
  const local = entry.localHeaderOffset;
  if (view.getUint32(local, true) !== SIG_LOCAL) throw new ZipError(`Corrupt ZIP entry: ${entry.name}`);
  const nameLength = view.getUint16(local + 26, true);
  const extraLength = view.getUint16(local + 28, true);
  const start = local + 30 + nameLength + extraLength;
  const data = bytes.subarray(start, start + entry.compressedSize);

  if (entry.method === METHOD_STORED) return data;
  if (entry.method === METHOD_DEFLATE) return inflateRaw(data);
  throw new ZipError(`Unsupported ZIP compression method ${entry.method} in ${entry.name}.`);
}

/** Convenience: read an entry as UTF-8 text (all Office/HWPX XML parts are UTF-8). */
export async function readZipText(bytes: Uint8Array, entry: ZipEntry): Promise<string> {
  return new TextDecoder('utf-8').decode(await readZipEntry(bytes, entry));
}
