// Fallback deploy: embeds dist/ into a single Worker script (no assets upload step).
// Used when the assets upload API is unreachable (e.g. behind a proxy that rewrites Authorization).
import { readdirSync, readFileSync, statSync, mkdirSync, writeFileSync } from 'node:fs';
import { join, relative, extname } from 'node:path';
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8',
  '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml; charset=utf-8', '.woff2': 'font/woff2', '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.mjs': 'text/javascript; charset=utf-8' };
const files = {};
const walk = (d) => readdirSync(d).forEach((f) => {
  const p = join(d, f);
  if (statSync(p).isDirectory()) return walk(p);
  files['/' + relative('dist', p).split('\\').join('/')] = [TYPES[extname(p)] ?? 'application/octet-stream', readFileSync(p).toString('base64')];
});
walk('dist');
const worker = `const FILES = ${JSON.stringify(files)};
const cache = new Map();
const bytes = (b64) => Uint8Array.from(atob(b64), (c) => c.charCodeAt(0));
export default {
  async fetch(req) {
    const url = new URL(req.url);
    let path = url.pathname === '/' ? '/index.html' : url.pathname;
    // Prerendered pages (scripts/prerender-interview.mjs): /interview-prep/x and /interview-prep/x/ are
    // dist/interview-prep/x/index.html. This mirrors Workers static assets' default html_handling.
    if (!FILES[path]) {
      const dir = path.replace(/\\/+$/, '');
      if (FILES[dir + '/index.html']) path = dir + '/index.html';
    }
    if (!FILES[path]) path = '/index.html'; // single-page app fallback
    const [type, b64] = FILES[path];
    if (!cache.has(path)) cache.set(path, bytes(b64));
    const headers = { 'content-type': type,
      'cache-control': path.startsWith('/assets/') || path.startsWith('/fonts/') ? 'public, max-age=31536000, immutable' : 'no-cache' };
    return new Response(req.method === 'HEAD' ? null : cache.get(path), { headers });
  },
};
`;
mkdirSync('.embed', { recursive: true });
writeFileSync('.embed/worker.js', worker);
console.log(`embedded ${Object.keys(files).length} files`);
