/**
 * Architecture guard
 * ==================
 *
 * The source tree is split into layers. This test reads every TypeScript file under src/ and
 * fails `npm test` if a file imports from a layer it is not allowed to use, or if one of the pure
 * layers uses the browser.
 *
 *   content/    data and copy, plus data-driven rules            pure
 *   core/       logic: parsing, lint, rewriting, the CV model     pure
 *   services/   browser side effects: storage, i18n, clipboard, downloads, printing, file reading
 *   ui/         shared view helpers that build HTML strings and wire events
 *   templates/  CV templates (HTML + CSS) used by the preview and print
 *   export/     file generators (Word)
 *   pages/      one module per route; composes everything above
 *   main.ts, routes.ts   the app shell, router and route table: may import anything
 *
 * The allowed imports are listed in ALLOWED. Mostly a layer uses only the layers listed after it
 * above; the exceptions are deliberate and commented there.
 *
 * Rule of thumb: if you can unit-test it in Node without a fake window, it belongs in core/.
 * If it needs the browser, it belongs in services/ or ui/.
 *
 * Source is read with a small lexer rather than regular expressions over raw text, so imports in
 * either quote style, side-effect imports, dynamic imports, and words inside strings, template
 * literals, regular expressions and comments are all handled correctly.
 *
 * Run with: node test/architecture.test.mjs (the first step of `npm test`).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname, resolve, sep } from 'node:path';

const SRC = resolve('src');

/** Which top-level folders each layer may import from, besides itself and types.ts. Unlisted files (main.ts, routes.ts) may import anything. */
const ALLOWED = {
  // content/ and core/ form one pure tier: data files use small pure helpers
  // (for example spelling conversion) and the logic reads the data.
  content: ['core'],
  core: ['content'],
  services: ['core', 'content'],
  templates: ['core', 'content'],
  ui: ['services', 'core', 'content', 'templates'],
  export: ['core', 'content', 'templates'],
  pages: ['ui', 'services', 'core', 'content', 'templates', 'export'],
};

/** Layers that must stay free of browser APIs so they run (and are tested) in Node. */
const PURE = new Set(['content', 'core']);

/**
 * Browser-only globals the pure layers must not use. Web-standard APIs that Node also has
 * (URL, TextDecoder, DecompressionStream, Blob) are allowed; URL.createObjectURL is not.
 */
const BROWSER_GLOBALS = ['window', 'document', 'localStorage', 'sessionStorage', 'location', 'navigator', 'history', 'globalThis', 'self',
  'fetch', 'XMLHttpRequest', 'matchMedia', 'requestAnimationFrame', 'innerWidth', 'innerHeight', 'alert', 'confirm', 'prompt',
  'CSS', 'IntersectionObserver', 'ResizeObserver', 'MutationObserver', 'HTMLElement', 'Element', 'Node', 'Event', 'File', 'FileReader'];
const BROWSER_MEMBERS = ['URL.createObjectURL', 'URL.revokeObjectURL'];

/* ------------------------------------------------------------------------------------------------
 * A minimal TypeScript lexer
 * ---------------------------------------------------------------------------------------------- */

/**
 * Split source into code and string literals. Returns the code with every string, template-literal
 * text, regular expression and comment replaced by a placeholder, and the string values by index.
 * Template literal `${…}` parts stay in the code, because they are code.
 *
 *   'a//b'; document.title   →   __S0__; document.title      strings: ['a//b']
 */
function lex(source) {
  const strings = [];
  let out = '';
  let i = 0;
  /** Brace depth inside each open `${ … }`, innermost last. */
  const templateDepth = [];
  /** The last significant code character, to tell a regex "/" from a division "/". */
  let last = '';
  const regexCanStart = () => last === '' || '(,=:[!&|?{};+-*%<>~^'.includes(last) || /\b(return|typeof|case|in|of|void|delete|throw|yield|await)$/.test(out.trimEnd());

  const readTemplateText = () => {
    // From just after ` or }, read text until ` (end) or ${ (code). Returns true if the template ended.
    let text = '';
    while (i < source.length) {
      const c = source[i];
      if (c === '\\') { text += source.slice(i, i + 2); i += 2; continue; }
      if (c === '`') { i++; strings.push(text); out += `__S${strings.length - 1}__\``; return true; }
      if (c === '$' && source[i + 1] === '{') { i += 2; strings.push(text); out += `__S${strings.length - 1}__\${`; templateDepth.push(0); last = '{'; return false; }
      text += c; i++;
    }
    return true;
  };

  while (i < source.length) {
    const c = source[i];
    const next = source[i + 1];
    if (c === '/' && next === '/') { while (i < source.length && source[i] !== '\n') i++; continue; }
    if (c === '/' && next === '*') { const end = source.indexOf('*/', i + 2); i = end < 0 ? source.length : end + 2; out += ' '; continue; }
    if (c === "'" || c === '"') {
      let j = i + 1, text = '';
      while (j < source.length && source[j] !== c && source[j] !== '\n') { if (source[j] === '\\') { text += source.slice(j, j + 2); j += 2; } else text += source[j++]; }
      strings.push(text); out += `__S${strings.length - 1}__`; i = j + 1; last = 'x'; continue;
    }
    if (c === '`') { i++; out += '`'; readTemplateText(); last = 'x'; continue; }
    if (c === '/' && regexCanStart()) {
      let j = i + 1, inClass = false;
      while (j < source.length && source[j] !== '\n') {
        if (source[j] === '\\') { j += 2; continue; }
        if (source[j] === '[') inClass = true; else if (source[j] === ']') inClass = false;
        else if (source[j] === '/' && !inClass) break;
        j++;
      }
      j++;
      while (/[a-z]/i.test(source[j] ?? '')) j++; // flags
      out += '/__R__/'; i = j; last = 'x'; continue;
    }
    if (templateDepth.length) {
      if (c === '{') templateDepth[templateDepth.length - 1]++;
      if (c === '}') {
        if (templateDepth[templateDepth.length - 1] === 0) { templateDepth.pop(); i++; out += '}'; readTemplateText(); last = 'x'; continue; }
        templateDepth[templateDepth.length - 1]--;
      }
    }
    out += c;
    if (!/\s/.test(c)) last = /[\w$]/.test(c) ? 'x' : c;
    i++;
  }
  return { code: out, strings };
}

/** Every module a file imports: static, side-effect, re-export and dynamic imports. */
function importsOf({ code, strings }) {
  const specs = [];
  for (const m of code.matchAll(/\b(?:from|import)\s*\(?\s*__S(\d+)__/g)) specs.push(strings[Number(m[1])]);
  return specs;
}

/** Browser globals used in the code, ignoring property names (x.location), object keys (location: …) and names the file declares itself. */
function browserUses({ code }) {
  const declared = new Set([...code.matchAll(/\b(?:const|let|var|function|class)\s+([A-Za-z_$][\w$]*)/g)].map((m) => m[1]));
  const found = [];
  for (const name of BROWSER_GLOBALS) {
    if (declared.has(name)) continue;
    const pattern = new RegExp(`(?<![\\w$.])${name}(?![\\w$])(?!\\s*\\??:)`, 'g');
    if (pattern.test(code)) found.push(name);
  }
  for (const member of BROWSER_MEMBERS) {
    if (new RegExp(`(?<![\\w$.])${member.replace('.', '\\s*\\??\\.\\s*')}\\b`).test(code)) found.push(member);
  }
  return found;
}

/* ------------------------------------------------------------------------------------------------
 * The checks
 * ---------------------------------------------------------------------------------------------- */

/** Recursively list every .ts file under a folder. */
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    return path.endsWith('.ts') ? [path] : [];
  });
}

/** The layer a file belongs to: its first folder under src/, or the file name for top-level files. */
const layerOf = (file) => relative(SRC, file).split(sep)[0].replace(/\.(ts|css)$/, '');

/** Check one file's source; returns a list of problems. `file` is its path under src/. */
export function checkFile(file, source) {
  const problems = [];
  const layer = layerOf(file);
  const lexed = lex(source);
  if (layer in ALLOWED) {
    for (const spec of importsOf(lexed)) {
      if (!spec.startsWith('.')) continue; // an npm package
      const targetLayer = layerOf(resolve(dirname(file), spec));
      if (targetLayer === layer || targetLayer === 'types') continue;
      if (!ALLOWED[layer].includes(targetLayer)) problems.push(`${relative(SRC, file)}: ${layer}/ must not import from ${targetLayer}/ ('${spec}')`);
    }
  }
  if (PURE.has(layer)) {
    for (const name of browserUses(lexed)) problems.push(`${relative(SRC, file)}: ${layer}/ must stay browser-free but uses ${name}`);
  }
  return problems;
}

/* ---- Self-test: the lexer must not be fooled by the tricks that defeated the old regex version ---- */
const probe = (code) => checkFile(join(SRC, 'core', 'probe.ts'), code);
const MUST_FAIL = [
  `import { x } from "../pages/landing";`,
  `import '../pages/about';`,
  `const m = await import('../services/store');`,
  `export { a } from '../ui/html';`,
  `const s = globalThis.localStorage;`,
  `const s = window['localStorage'];`,
  `const t = document?.title;`,
  `fetch('/x');`,
  `const u = URL.createObjectURL(blob);`,
  'const a = `it\'s ${document.title} it\'s`;',
  `const a = 'a//b'; document.title;`,
  `const r = /'/; location.reload();`,
];
const MUST_PASS = [
  `const a = { location: 'Seoul' }; const b = p.location; type T = { history?: string };`,
  `// window.alert('x')\nconst s = 'document.title and window';`,
  'const s = `use ${name} not window`;',
  `const re = /window\\.document/g; const x = a / b / c;`,
  `import type { CV } from '../types'; import { x } from '../content/ui';`,
];
const selfTest = [
  ...MUST_FAIL.filter((c) => probe(c).length === 0).map((c) => `self-test: should be caught but was not: ${c}`),
  ...MUST_PASS.filter((c) => probe(c).length > 0).map((c) => `self-test: false alarm on: ${c} → ${probe(c).join('; ')}`),
];

const problems = [...selfTest, ...walk(SRC).flatMap((file) => checkFile(file, readFileSync(file, 'utf8')))];
if (problems.length) {
  console.error('architecture: ' + problems.length + ' problem(s)\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log('architecture: all layers respect their boundaries');
