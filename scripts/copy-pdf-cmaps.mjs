/**
 * Copy the Korean character maps (CMaps) that pdf.js needs into public/cmaps/.
 *
 * Some Korean PDFs use CID fonts without a Unicode table; pdf.js then needs Adobe's CMaps to turn
 * glyph codes into Hangul. pdfjs-dist ships CMaps for every language (about 1.5 MB); we copy only the
 * Korean ones (about 240 KB) plus their licence. Runs before `dev` and `build`. The output folder is
 * generated, so it is git-ignored.
 */
import { copyFileSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

const SOURCE = 'node_modules/pdfjs-dist/cmaps';
const TARGET = 'public/cmaps';
/** Adobe-Korea1 (CID collection), KSC* (KS X 1001 encodings), UniKS* (Unicode), plus the licence. */
const KOREAN = /^(Adobe-Korea1-.*|KSC.*|UniKS.*)\.bcmap$|^LICENSE$/;

mkdirSync(TARGET, { recursive: true });
const files = readdirSync(SOURCE).filter((f) => KOREAN.test(f));
for (const f of files) copyFileSync(join(SOURCE, f), join(TARGET, f));
console.log(`copied ${files.length} Korean PDF character maps to ${TARGET}/`);
