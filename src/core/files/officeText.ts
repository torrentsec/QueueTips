/**
 * Plain text from Word (.docx) and Hangul (.hwpx) documents
 * =========================================================
 *
 * Both formats are ZIP archives of XML (see ./zip.ts). The text we want lives in a handful of XML
 * parts, inside a simple, regular set of tags. Rather than build a DOM (which Node, where the tests
 * run, does not have) we walk the XML with one regular expression that yields either a tag or a run
 * of text, and turn the few tags we care about into line structure.
 *
 * Layout rules, chosen to suit the Korean CV parser in ../parse.ts:
 *   - each paragraph becomes one line;
 *   - a tab or line break inside a paragraph becomes a tab or a new line;
 *   - table cells in one row are joined with " | " on a single line, because Korean CVs are very
 *     often tables (기간 | 회사명 | 직위 | 담당업무) and the parser reads a whole row as one entry;
 *   - several paragraphs inside one table cell are joined with a space, so a cell stays on its row.
 *
 * Text that a reader would not see is skipped: Word's fallback copies of text boxes
 * (mc:Fallback, which would otherwise duplicate the text), deleted tracked changes (w:delText is
 * never collected) and field codes (w:instrText is never collected).
 */

import { listZipEntries, readZipText, ZipError } from './zip';

/** The tag names that carry structure in each format (namespace prefixes included). */
interface Dialect {
  paragraph: string;
  /** Tags whose text content is the visible text */
  text: string;
  tab: string;
  /** Tags that force a new line inside a paragraph */
  breaks: string[];
  table: string;
  row: string;
  cell: string;
}

const WORD: Dialect = { paragraph: 'w:p', text: 'w:t', tab: 'w:tab', breaks: ['w:br', 'w:cr'], table: 'w:tbl', row: 'w:tr', cell: 'w:tc' };
const HWPX: Dialect = { paragraph: 'hp:p', text: 'hp:t', tab: 'hp:tab', breaks: ['hp:lineBreak'], table: 'hp:tbl', row: 'hp:tr', cell: 'hp:tc' };

/** Decode the five predefined XML entities and numeric character references. */
function decodeEntities(s: string): string {
  return s.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, code: string) => {
    const lower = code.toLowerCase();
    if (lower === 'amp') return '&';
    if (lower === 'lt') return '<';
    if (lower === 'gt') return '>';
    if (lower === 'quot') return '"';
    if (lower === 'apos') return "'";
    const n = lower.startsWith('#x') ? parseInt(lower.slice(2), 16) : parseInt(lower.slice(1), 10);
    return Number.isFinite(n) ? String.fromCodePoint(n) : '';
  });
}

/**
 * Convert one XML part to plain text.
 *
 * The walk keeps a little state:
 *   - `inText`: inside a text tag, so character data is visible text;
 *   - `skipDepth`: inside an mc:Fallback block, whose text duplicates the mc:Choice block;
 *   - `tableDepth`: inside a table, where paragraph ends become spaces and cell ends become " | ".
 *
 * Exported for unit tests.
 */
export function xmlToText(xml: string, dialect: Dialect = WORD): string {
  // Group 1: "/" for a closing tag. Group 2: tag name. Group 3: "/" for a self-closing tag.
  // Group 4: character data between tags.
  const TOKEN = /<(\/?)([A-Za-z][\w.-]*:[\w.-]+|[A-Za-z][\w.-]*)[^>]*?(\/?)>|([^<]+)/g;

  let out = '';
  let row: string[] = []; // the cells of the table row being read
  let cell = ''; // the text of the table cell being read
  let inText = false;
  let skipDepth = 0;
  let tableDepth = 0;

  /** Append visible text to the current cell (inside a table) or to the output. */
  const emit = (s: string): void => {
    if (tableDepth > 0) cell += s;
    else out += s;
  };

  for (let m = TOKEN.exec(xml); m; m = TOKEN.exec(xml)) {
    const [, closing, name, selfClosing, chars] = m;

    if (chars !== undefined) {
      if (inText && skipDepth === 0) emit(decodeEntities(chars));
      continue;
    }

    // Skip Word's VML fallback copy of text boxes and shapes (the text also appears in mc:Choice).
    if (name === 'mc:Fallback') {
      if (selfClosing) continue;
      skipDepth += closing ? -1 : 1;
      continue;
    }
    if (skipDepth > 0) continue;

    const opening = !closing && !selfClosing;
    if (name === dialect.text) {
      inText = opening;
    } else if (name === dialect.tab && !closing) {
      emit('\t');
    } else if (dialect.breaks.includes(name) && !closing) {
      emit(tableDepth > 0 ? ' ' : '\n');
    } else if (name === dialect.paragraph && closing) {
      // A paragraph ends: a new line in body text, a space inside a table cell.
      emit(tableDepth > 0 ? ' ' : '\n');
    } else if (name === dialect.table) {
      tableDepth += opening ? 1 : closing ? -1 : 0;
    } else if (name === dialect.cell && closing && tableDepth === 1) {
      row.push(cell.replace(/\s+/g, ' ').trim());
      cell = '';
    } else if (name === dialect.row && closing && tableDepth === 1) {
      // One table row becomes one line; empty cells are dropped so "| |" runs do not appear.
      const line = row.filter(Boolean).join(' | ');
      if (line) out += `${line}\n`;
      row = [];
    }
  }
  return tidy(out);
}

/** Trim trailing spaces, collapse runs of blank lines, and drop leading/trailing blank lines. */
function tidy(text: string): string {
  return text
    .split('\n')
    .map((l) => l.replace(/[  ]+$/g, ''))
    .join('\n')
    .replace(/\n{3,}/g, '\n\n')
    .trim();
}

/** Natural sort for names like section2.xml before section10.xml. */
const byNumber = (a: string, b: string): number =>
  Number(a.match(/(\d+)\.xml$/)?.[1] ?? 0) - Number(b.match(/(\d+)\.xml$/)?.[1] ?? 0);

/**
 * Extract the text of a .docx file.
 *
 * Headers come first because Western-style CVs often put the name and contact details there;
 * then the main document body. Footers are left out (page numbers, confidentiality notes).
 */
export async function docxToText(bytes: Uint8Array): Promise<string> {
  const entries = listZipEntries(bytes);
  const body = entries.find((e) => e.name === 'word/document.xml');
  if (!body) throw new ZipError('This ZIP file is not a Word document (no word/document.xml).');
  const headers = entries.filter((e) => /^word\/header\d*\.xml$/.test(e.name)).sort((a, b) => byNumber(a.name, b.name));

  const parts: string[] = [];
  for (const entry of [...headers, body]) parts.push(xmlToText(await readZipText(bytes, entry), WORD));
  return tidy(parts.filter(Boolean).join('\n'));
}

/**
 * Extract the text of a .hwpx file (the XML-based Hangul format, the default since Hangul 2022).
 * The body is split across Contents/section0.xml, section1.xml, … in reading order.
 */
export async function hwpxToText(bytes: Uint8Array): Promise<string> {
  const sections = listZipEntries(bytes)
    .filter((e) => /^Contents\/section\d+\.xml$/.test(e.name))
    .sort((a, b) => byNumber(a.name, b.name));
  if (!sections.length) throw new ZipError('This ZIP file is not a Hangul document (no Contents/section*.xml).');

  const parts: string[] = [];
  for (const entry of sections) parts.push(xmlToText(await readZipText(bytes, entry), HWPX));
  return tidy(parts.join('\n'));
}
