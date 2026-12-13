/**
 * Architecture guard
 * ==================
 *
 * The source tree is split into layers. This test parses every TypeScript file under src/ and
 * fails `npm test` if a file imports from a layer it is not allowed to use, or if one of the pure
 * layers uses anything outside plain JavaScript.
 *
 *   content/    data and copy, plus data-driven rules            pure
 *   core/       logic: parsing, lint, rewriting, the CV model     pure
 *   services/   storage, i18n, clipboard, downloads, printing, file reading
 *   ui/         shared view helpers that build HTML strings and wire events
 *   views/      pure HTML-string renderers (interview prep); prerendered in Node and used by pages     pure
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
 * How it works
 * ------------
 * Files are parsed with a real parser (oxc, which ships with Vite through rolldown), never
 * searched with regular expressions, so strings, comments, regexes and template literals cannot
 * hide or fake anything.
 *
 *  - Imports: every static import, re-export, type import, `import()` and `import('…').Type` is
 *    read from the syntax tree. A dynamic import must use a plain string, and Vite's
 *    `import.meta.glob` is not allowed in layered code, because neither can be checked.
 *  - Pure layers: types are stripped (esbuild), then every name the code uses but does not declare
 *    or import must be a standard JavaScript global (the ones a bare V8 context has) or one of the
 *    few web-standard globals Node also provides (WEB_STANDARD). This is an allowlist, so a browser
 *    global nobody thought to list (DOMParser, indexedDB, a bare `addEventListener`) still fails.
 *    Scopes are respected: a parameter or variable called `location` is fine, `location.hash` on
 *    the global is not. Type-only names (`el: Element`) are fine because types never run.
 *
 * Run with: node test/architecture.test.mjs (the first step of `npm test`).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname, resolve, sep } from 'node:path';
import { runInNewContext } from 'node:vm';
import { transformSync } from 'esbuild';
import { parseAst } from 'rolldown/parseAst';

const SRC = resolve('src');

/** Which top-level folders each layer may import from, besides itself and types.ts. Unlisted files (main.ts, routes.ts) may import anything. */
const ALLOWED = {
  // content/ and core/ form one pure tier: data files use small pure helpers
  // (for example spelling conversion) and the logic reads the data.
  content: ['core'],
  core: ['content'],
  services: ['core', 'content'],
  templates: ['core', 'content'],
  // views/ turns content into HTML strings for the interview-prep pages. It is pure (no browser
  // APIs, no services): the pages draw it in the browser and scripts/prerender-interview.mjs runs the
  // same code in Node, so crawlers and readers see identical HTML. Language comes in as a parameter.
  views: ['core', 'content'],
  // ui/ shows CV previews, so it uses the templates.
  ui: ['services', 'core', 'content', 'templates'],
  // export/ reuses the templates' accent colours so a Word file matches the preview.
  export: ['core', 'content', 'templates'],
  pages: ['ui', 'services', 'core', 'content', 'templates', 'export', 'views'],
};

/** Layers that must stay free of browser APIs so they run (and are tested) in Node. */
const PURE = new Set(['content', 'core', 'views']);

/**
 * Globals pure code may use: the standard JavaScript ones (read from a bare V8 context, so the list
 * is exact), minus the ones that reach outside plain logic, plus web-standard APIs Node also has.
 */
const JS_GLOBALS = new Set(runInNewContext('Object.getOwnPropertyNames(globalThis)'));
for (const name of ['globalThis', 'eval', 'Function', 'WebAssembly', 'SharedArrayBuffer', 'Atomics']) JS_GLOBALS.delete(name);
const WEB_STANDARD = ['URL', 'URLSearchParams', 'TextDecoder', 'TextEncoder', 'DecompressionStream', 'CompressionStream', 'Blob', 'Response',
  'structuredClone', 'setTimeout', 'clearTimeout', 'queueMicrotask', 'AbortController', 'atob', 'btoa'];
const ALLOWED_GLOBALS = new Set([...JS_GLOBALS, ...WEB_STANDARD]);
/** Members of allowed globals that are browser-only all the same. */
const BROWSER_MEMBERS = { URL: ['createObjectURL', 'revokeObjectURL'] };

/* ------------------------------------------------------------------------------------------------
 * Imports
 * ---------------------------------------------------------------------------------------------- */

/** Visit every node of a syntax tree. */
function eachNode(node, visit) {
  if (Array.isArray(node)) { for (const n of node) eachNode(n, visit); return; }
  if (!node || typeof node !== 'object') return;
  if (typeof node.type === 'string') visit(node);
  for (const key in node) if (key !== 'parent') eachNode(node[key], visit);
}

/** The text of a string literal or of a template literal without `${}`; undefined for anything else. */
const literalText = (node) =>
  node?.type === 'Literal' && typeof node.value === 'string' ? node.value
  : node?.type === 'TemplateLiteral' && node.expressions.length === 0 ? node.quasis[0].value.cooked
  : undefined;

/** Every module a file imports, and anything that makes its imports uncheckable. */
function importsOf(tsAst) {
  const specs = [];
  const unchecked = [];
  eachNode(tsAst, (node) => {
    if ((node.type === 'ImportDeclaration' || node.type === 'ExportNamedDeclaration' || node.type === 'ExportAllDeclaration') && node.source) specs.push(node.source.value);
    if (node.type === 'ImportExpression') {
      const spec = literalText(node.source);
      if (spec === undefined) unchecked.push('import() with a computed path'); else specs.push(spec);
    }
    if (node.type === 'TSImportType') {
      const spec = literalText(node.argument?.literal ?? node.argument ?? node.source);
      if (spec !== undefined) specs.push(spec);
    }
    if (node.type === 'MemberExpression' && node.object.type === 'MetaProperty' && node.object.meta.name === 'import') {
      const name = node.computed ? literalText(node.property) : node.property.name;
      if (name !== 'url' && name !== 'env') unchecked.push(`import.meta.${name ?? '[computed]'}`);
    }
  });
  return { specs, unchecked };
}

/* ------------------------------------------------------------------------------------------------
 * Free names: the names code uses without declaring or importing them
 * ---------------------------------------------------------------------------------------------- */

/** Names bound by a declaration pattern: `a`, `{ a, b: c }`, `[a, ...b]`, `a = 1`. */
function patternNames(pattern, out = []) {
  if (!pattern) return out;
  if (pattern.type === 'Identifier') out.push(pattern.name);
  else if (pattern.type === 'ObjectPattern') for (const p of pattern.properties) patternNames(p.type === 'RestElement' ? p.argument : p.value, out);
  else if (pattern.type === 'ArrayPattern') for (const p of pattern.elements) patternNames(p, out);
  else if (pattern.type === 'RestElement') patternNames(pattern.argument, out);
  else if (pattern.type === 'AssignmentPattern') patternNames(pattern.left, out);
  return out;
}

const isFunction = (n) => n.type === 'FunctionDeclaration' || n.type === 'FunctionExpression' || n.type === 'ArrowFunctionExpression';

/** `var` declarations anywhere in a function body, not crossing into nested functions. */
function hoistedVars(node, out) {
  eachChild(node, (child) => {
    if (isFunction(child)) return;
    if (child.type === 'VariableDeclaration' && child.kind === 'var') for (const d of child.declarations) patternNames(d.id, out);
    hoistedVars(child, out);
  });
  return out;
}

/** Visit each direct child node. */
function eachChild(node, visit) {
  for (const key in node) {
    if (key === 'parent') continue;
    const v = node[key];
    if (Array.isArray(v)) { for (const n of v) if (n && typeof n.type === 'string') visit(n); }
    else if (v && typeof v.type === 'string') visit(v);
  }
}

/** Block-level declarations directly in a list of statements. */
function lexicalNames(statements, out) {
  for (let s of statements) {
    if ((s.type === 'ExportNamedDeclaration' || s.type === 'ExportDefaultDeclaration') && s.declaration) s = s.declaration;
    if (s.type === 'VariableDeclaration' && s.kind !== 'var') for (const d of s.declarations) patternNames(d.id, out);
    if ((s.type === 'FunctionDeclaration' || s.type === 'ClassDeclaration') && s.id) out.push(s.id.name);
    if (s.type === 'ImportDeclaration') for (const sp of s.specifiers) out.push(sp.local.name);
  }
  return out;
}

/**
 * Every name used but not declared in any enclosing scope, with the member read from it when it is
 * used as `name.member` or `name['member']`.
 */
function freeNames(jsAst) {
  const found = [];
  const isDeclared = (scopes, name) => scopes.some((s) => s.has(name));

  const visitPattern = (p, scopes) => {
    // A declaration pattern: the names are bindings, but default values and computed keys are code.
    if (!p) return;
    if (p.type === 'AssignmentPattern') { visitPattern(p.left, scopes); visit(p.right, scopes); }
    else if (p.type === 'ObjectPattern') for (const prop of p.properties) {
      if (prop.type === 'RestElement') visitPattern(prop.argument, scopes);
      else { if (prop.computed) visit(prop.key, scopes); visitPattern(prop.value, scopes); }
    }
    else if (p.type === 'ArrayPattern') for (const e of p.elements) visitPattern(e, scopes);
    else if (p.type === 'RestElement') visitPattern(p.argument, scopes);
    else if (p.type !== 'Identifier') visit(p, scopes); // e.g. a member expression in a for-of target
  };

  const visitFunction = (fn, scopes) => {
    const own = new Set(fn.params.flatMap((p) => patternNames(p)));
    if (fn.type === 'FunctionExpression' && fn.id) own.add(fn.id.name);
    if (fn.body.type === 'BlockStatement') { hoistedVars(fn.body, []).forEach((n) => own.add(n)); lexicalNames(fn.body.body, []).forEach((n) => own.add(n)); }
    const inner = [...scopes, own];
    for (const p of fn.params) visitPattern(p, inner);
    if (fn.body.type === 'BlockStatement') for (const s of fn.body.body) visit(s, inner); else visit(fn.body, inner);
  };

  const visit = (node, scopes) => {
    if (!node) return;
    switch (node.type) {
      case 'Identifier':
        if (!isDeclared(scopes, node.name)) found.push({ name: node.name });
        return;
      case 'MemberExpression': {
        if (node.object.type === 'Identifier' && !isDeclared(scopes, node.object.name)) {
          const member = node.computed ? (literalText(node.property) ?? '[computed]') : node.property.name;
          found.push({ name: node.object.name, member });
          if (node.computed) visit(node.property, scopes);
          return;
        }
        visit(node.object, scopes);
        if (node.computed) visit(node.property, scopes);
        return;
      }
      case 'Property':
        if (node.computed) visit(node.key, scopes);
        if (node.kind === 'init' && !node.method) visit(node.value, scopes); else visitFunction(node.value, scopes);
        return;
      case 'MethodDefinition': case 'PropertyDefinition': case 'AccessorProperty':
        if (node.computed) visit(node.key, scopes);
        if (node.value) (isFunction(node.value) ? visitFunction(node.value, scopes) : visit(node.value, scopes));
        return;
      case 'FunctionDeclaration': case 'FunctionExpression': case 'ArrowFunctionExpression':
        visitFunction(node, scopes); return;
      case 'ClassDeclaration': case 'ClassExpression': {
        const own = new Set(node.id ? [node.id.name] : []);
        const inner = [...scopes, own];
        if (node.superClass) visit(node.superClass, inner);
        visit(node.body, inner);
        return;
      }
      case 'BlockStatement': case 'StaticBlock': {
        const inner = [...scopes, new Set(lexicalNames(node.body, []))];
        for (const s of node.body) visit(s, inner);
        return;
      }
      case 'SwitchStatement': {
        visit(node.discriminant, scopes);
        const inner = [...scopes, new Set(lexicalNames(node.cases.flatMap((c) => c.consequent), []))];
        for (const c of node.cases) { visit(c.test, inner); for (const s of c.consequent) visit(s, inner); }
        return;
      }
      case 'ForStatement': case 'ForInStatement': case 'ForOfStatement': {
        const head = node.init ?? node.left;
        const own = new Set(head?.type === 'VariableDeclaration' && head.kind !== 'var' ? head.declarations.flatMap((d) => patternNames(d.id)) : []);
        const inner = [...scopes, own];
        eachChild(node, (child) => visit(child, inner));
        return;
      }
      case 'CatchClause': {
        const inner = [...scopes, new Set(patternNames(node.param))];
        visitPattern(node.param, inner);
        visit(node.body, inner);
        return;
      }
      case 'VariableDeclarator': visitPattern(node.id, scopes); visit(node.init, scopes); return;
      case 'ImportDeclaration': return;
      case 'ExportNamedDeclaration':
        if (node.declaration) visit(node.declaration, scopes);
        else if (!node.source) for (const sp of node.specifiers) visit(sp.local, scopes);
        return;
      case 'ExportAllDeclaration': return;
      case 'LabeledStatement': visit(node.body, scopes); return;
      case 'BreakStatement': case 'ContinueStatement': return;
      case 'MetaProperty': return;
      case 'AssignmentExpression': visitTarget(node.left, scopes); visit(node.right, scopes); return;
      default: eachChild(node, (child) => visit(child, scopes));
    }
  };

  // Destructuring assignment `({ a } = b)`: the targets are uses of existing names.
  const visitTarget = (t, scopes) => {
    if (t.type === 'ObjectPattern') for (const p of t.properties) {
      if (p.type === 'RestElement') visitTarget(p.argument, scopes);
      else { if (p.computed) visit(p.key, scopes); visitTarget(p.value, scopes); }
    }
    else if (t.type === 'ArrayPattern') for (const e of t.elements) { if (e) visitTarget(e, scopes); }
    else if (t.type === 'AssignmentPattern') { visitTarget(t.left, scopes); visit(t.right, scopes); }
    else if (t.type === 'RestElement') visitTarget(t.argument, scopes);
    else visit(t, scopes);
  };

  const program = new Set([...hoistedVars(jsAst, []), ...lexicalNames(jsAst.body, [])]);
  for (const s of jsAst.body) visit(s, [program]);
  return found;
}

/** Names pure code uses that are not plain JavaScript. */
function browserUses(source) {
  const js = transformSync(source, { loader: 'ts', format: 'esm', target: 'esnext' }).code;
  const uses = new Set();
  for (const { name, member } of freeNames(parseAst(js))) {
    if (!ALLOWED_GLOBALS.has(name)) uses.add(name);
    else if (member && (member === '[computed]' ? BROWSER_MEMBERS[name] : BROWSER_MEMBERS[name]?.includes(member))) uses.add(`${name}.${member}`);
  }
  return [...uses];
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
  const name = relative(SRC, file);
  if (layer in ALLOWED) {
    let parsed;
    try { parsed = importsOf(parseAst(source, { lang: 'ts' })); } catch (e) { return [`${name}: could not parse: ${e.message}`]; }
    for (const what of parsed.unchecked) problems.push(`${name}: ${what} cannot be checked; use a plain import path`);
    for (const spec of parsed.specs) {
      if (!spec.startsWith('.')) continue; // an npm package
      const targetLayer = layerOf(resolve(dirname(file), spec));
      if (targetLayer === layer || targetLayer === 'types') continue;
      if (!ALLOWED[layer].includes(targetLayer)) problems.push(`${name}: ${layer}/ must not import from ${targetLayer}/ ('${spec}')`);
    }
  }
  if (PURE.has(layer)) {
    for (const use of browserUses(source)) problems.push(`${name}: ${layer}/ must stay browser-free but uses ${use}`);
  }
  return problems;
}

/* ---- Self-test: known ways to slip past the check, and code it must not complain about ---- */
const probe = (code) => checkFile(join(SRC, 'core', 'probe.ts'), code);
/** Each case and the word its problem must mention, so a case cannot pass for the wrong reason. */
const MUST_FAIL = [
  [`import { x } from "../pages/landing";`, 'pages/'],
  [`import '../pages/about';`, 'pages/'],
  [`const m = await import('../services/store');`, 'services/'],
  ['const m = await import(`../pages/landing`);', 'pages/'],
  ['const m = await import(`../pages/${String(1)}`);', 'computed path'],
  [`const all = import.meta.glob('../pages/*.ts');`, 'import.meta.glob'],
  [`export { a } from '../ui/copyBlock';`, 'ui/'],
  [`export * from '../ui/copyBlock';`, 'ui/'],
  [`type T = import('../pages/landing').Page;`, 'pages/'],
  [`const s = globalThis.localStorage;`, 'globalThis'],
  [`const s = window['localStorage'];`, 'window'],
  [`const t = document?.title;`, 'document'],
  [`fetch('/x');`, 'fetch'],
  [`const u = URL.createObjectURL(new Blob([]));`, 'URL.createObjectURL'],
  [`const u = URL['createObjectURL'](new Blob([]));`, 'URL.createObjectURL'],
  ['const a = `it\'s ${document.title} it\'s`;', 'document'],
  [`const a = 'a//b'; document.title;`, 'document'],
  [`const r = /'/; location.reload();`, 'location'],
  [`const ok = true; const n = ok ? navigator : null;`, 'navigator'],
  [`const x = 1; switch (x) { case window: break; }`, 'window'],
  [`const stats = { in: 1 }, total = 2; const r = stats.in / total; document.title;`, 'document'],
  [`const x = { of: 1 }; const r = x.of / 2; location.reload();`, 'location'],
  [`const ok = true, s = ''; if (ok) /'/.test(s);\ndocument.title;`, 'document'],
  ['const ok = true, s = \'\'; if (ok) /`/.test(s);\ndocument.title;', 'document'],
  [`function f() { let location = ''; return location; }\nexport const h = () => location.hash;`, 'location'],
  [`const d = new DOMParser();`, 'DOMParser'],
  [`indexedDB.open('x');`, 'indexedDB'],
  [`addEventListener('load', () => {});`, 'addEventListener'],
  [`const s = getComputedStyle;`, 'getComputedStyle'],
  [`const w = new Worker('x.js');`, 'Worker'],
  [`const i = new Image();`, 'Image'],
  [`const p = top;`, 'top'],
];
const MUST_PASS = [
  `const a = { location: 'Seoul' }; const b = a.location; type T = { history?: string };`,
  `// window.alert('x')\nconst s = 'document.title and window';`,
  'const s = `use ${name.trim()} not window`; const name = "x";',
  `const re = /window\\.document/g; const x = 4, a = 1, b = 2, c = 3; const y = a / b / c;`,
  `import type { CV } from '../types'; import { x } from '../content/ui'; export const y = x;`,
  `function f(el: Element, file: File): void {} type R = { file: File }; interface Node { id: string }`,
  `const g = (location: string) => location.trim();`,
  `export function h(cv: { profile: { location: string } }) { const { location } = cv.profile; return ({ location }); }`,
  `enum E { File, Node } export const e = E.File;`,
  `class A { confirm() { return 1; } alert = 2; } const o = { prompt() { return 3; } };`,
  `const u = new URL('https://x.y'); const d = new TextDecoder(); const m = Math.max(1, 2); const j = JSON.stringify({});`,
  `try { JSON.parse('x'); } catch (document) { console.log(document); }`,
  `for (const window of [1, 2]) console.log(window);`,
  `const t = import.meta.url;`,
];
const selfTest = [
  ...MUST_FAIL.filter(([c, word]) => !probe(c).some((p) => p.includes(word))).map(([c, word]) => `self-test: should be caught for ${word} but was not: ${c} → ${probe(c).join('; ') || 'no problems'}`),
  ...MUST_PASS.filter((c) => probe(c).length > 0).map((c) => `self-test: false alarm on: ${c} → ${probe(c).join('; ')}`),
];

const problems = [...selfTest, ...walk(SRC).flatMap((file) => checkFile(file, readFileSync(file, 'utf8')))];
if (problems.length) {
  console.error('architecture: ' + problems.length + ' problem(s)\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log('architecture: all layers respect their boundaries');
