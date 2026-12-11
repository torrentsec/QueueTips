/**
 * Architecture guard.
 *
 * The source tree is split into layers, and each layer may only depend on the
 * layers below it. This test reads every TypeScript file under src/ and fails
 * if a file reaches "upwards" or, for the pure layers, touches the browser.
 *
 *   content/    static data and copy, plus data-driven rules (no browser)
 *   core/       pure logic: parsing, linting, rewriting, models (no browser)
 *   services/   browser side effects: storage, clipboard, downloads, routing
 *   ui/         shared view helpers that build HTML strings and wire events
 *   templates/  CV templates (HTML + CSS) used by the preview and print
 *   export/     file generators (Word)
 *   pages/      one module per route; composes everything above
 *   main.ts     the app shell and router
 *
 * Rule of thumb: if you can unit-test it in Node without a fake window, it
 * belongs in core/. If it needs the browser, it belongs in services/ or ui/.
 *
 * Run with: node test/architecture.test.mjs (part of `npm test`).
 */
import { readFileSync, readdirSync, statSync } from 'node:fs';
import { join, relative, dirname, resolve, sep } from 'node:path';

const SRC = resolve('src');

/** Which top-level folders each layer is allowed to import from (besides itself and types.ts). */
const ALLOWED = {
  // content/ and core/ form one pure tier: data files use small pure helpers
  // (for example spelling conversion) and the logic reads the data.
  content: ['core'],
  core: ['content'],
  services: ['core', 'content'],
  ui: ['services', 'core', 'content', 'templates'],
  templates: ['ui', 'core', 'content', 'services'],
  export: ['core', 'content', 'services', 'templates'],
  pages: ['ui', 'services', 'core', 'content', 'templates', 'export'],
};

/** Layers that must stay free of browser globals so they run (and test) in Node. */
const PURE = new Set(['content', 'core']);

/** Browser globals that the pure layers must not touch. */
const BROWSER = /(?<![.\w$])(window|document|localStorage|sessionStorage|location|navigator|history)\s*\.|(?<![.\w$])(confirm|alert|prompt)\s*\(/;

/** Recursively list every .ts file under a folder. */
function walk(dir) {
  return readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    if (statSync(path).isDirectory()) return walk(path);
    return path.endsWith('.ts') ? [path] : [];
  });
}

/** The layer a file belongs to: its first folder under src/, or the file name for top-level files. */
function layerOf(file) {
  return relative(SRC, file).split(sep)[0].replace(/\.ts$/, '');
}

/** Remove comments and string contents so a word inside a comment never counts as code. */
function codeOnly(source) {
  return source
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .replace(/(^|[^:])\/\/.*$/gm, '$1')
    .replace(/'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"/g, "''");
}

const problems = [];

for (const file of walk(SRC)) {
  const layer = layerOf(file);
  const source = readFileSync(file, 'utf8');
  const rel = relative(SRC, file);

  // 1. Imports must point at the same layer, types.ts, a package, or an allowed lower layer.
  for (const [, spec] of source.matchAll(/\bfrom\s+'([^']+)'|\bimport\(\s*'([^']+)'\s*\)/g).map((m) => [m[0], m[1] ?? m[2]])) {
    if (!spec.startsWith('.')) continue; // npm package
    const target = resolve(dirname(file), spec);
    const targetLayer = layerOf(target.endsWith('.ts') || target.endsWith('.css') ? target : target + '.ts');
    if (targetLayer === layer || targetLayer === 'types') continue;
    if (!(layer in ALLOWED)) continue; // main.ts may import anything
    if (!ALLOWED[layer].includes(targetLayer)) {
      problems.push(`${rel}: ${layer}/ must not import from ${targetLayer}/ ('${spec}')`);
    }
  }

  // 2. Pure layers must not use browser globals.
  if (PURE.has(layer)) {
    const code = codeOnly(source);
    const match = code.match(BROWSER);
    if (match) problems.push(`${rel}: ${layer}/ must stay browser-free but uses '${match[0].trim()}'`);
  }
}

if (problems.length) {
  console.error('architecture: ' + problems.length + ' problem(s)\n  ' + problems.join('\n  '));
  process.exit(1);
}
console.log('architecture: all layers respect their boundaries');
