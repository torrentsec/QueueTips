/**
 * Interview prep: schema rules
 * ============================
 *
 * Checks every module in src/content/interview/modules/ against the rules in
 * docs/interview-prep/SCHEMA.md that the TypeScript types cannot express: counts, lengths,
 * required sections, case shape, ids, Korean fields, sources and SEO lengths.
 *
 *   node test/interview.test.mjs              all modules, Korean fields required
 *   PREP_STAGE=draft node test/interview.test.mjs m-and-a    one module, Korean fields may be empty
 *
 * Modules are bundled with esbuild in memory, so a writer can check one module while others are
 * still being written.
 */
import { readdirSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { build } from 'esbuild';

const DIR = resolve('src/content/interview/modules');
const DRAFT = process.env.PREP_STAGE === 'draft';
const only = process.argv[2];

const words = (s) => (s.match(/\S+/g) ?? []).length;
const KEBAB = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const MONTH = /^20\d\d-(0[1-9]|1[0-2])$/;

/** Load a module file by bundling it to ESM in memory. */
async function load(file) {
  const out = await build({ entryPoints: [file], bundle: true, write: false, format: 'esm', platform: 'node', logLevel: 'silent' });
  const url = 'data:text/javascript;base64,' + Buffer.from(out.outputFiles[0].text).toString('base64');
  return (await import(url)).MODULE;
}

function check(m, slug) {
  const p = [];
  const fail = (msg) => p.push(`${slug}: ${msg}`);
  const range = (name, n, lo, hi) => { if (n < lo || n > hi) fail(`${name}: ${n} (expected ${lo}–${hi})`); };
  const ko = (value, where) => { if (!DRAFT && !String(value ?? '').trim()) fail(`empty Korean field: ${where}`); };
  const bi = (value, where) => { if (!value?.en?.trim()) fail(`empty English field: ${where}`); ko(value?.ko, where); };
  const text = (value, where) => {
    if (typeof value !== 'string' || !value.trim()) return fail(`empty text: ${where}`);
    if (/\*\*|^#{1,6} |\]\(http/m.test(value)) fail(`markup not allowed (use plain text, "- " bullets): ${where}`);
  };
  const ids = (list, where) => {
    const seen = new Set();
    for (const item of list) {
      if (!KEBAB.test(item.id ?? '')) fail(`${where}: id "${item.id}" is not kebab-case`);
      if (seen.has(item.id)) fail(`${where}: duplicate id "${item.id}"`);
      seen.add(item.id);
    }
  };

  if (!m) return [`${slug}: no export named MODULE`];
  if (m.slug !== slug) fail(`slug "${m.slug}" does not match the file name`);
  const fundamentals = slug === 'case-interviews';
  if (m.kind !== (fundamentals ? 'fundamentals' : 'specialism')) fail(`kind should be ${fundamentals ? 'fundamentals' : 'specialism'}`);
  bi(m.title, 'title'); bi(m.summary, 'summary'); bi(m.overview, 'overview');
  bi(m.seo?.title, 'seo.title'); bi(m.seo?.description, 'seo.description');
  if ((m.seo?.title?.en ?? '').length > 60) fail(`seo.title.en is ${m.seo.title.en.length} characters (max 60)`);
  if ((m.seo?.description?.en ?? '').length > 155) fail(`seo.description.en is ${m.seo.description.en.length} characters (max 155)`);
  if ((m.seo?.title?.ko ?? '').length > 60) fail('seo.title.ko over 60 characters');
  if ((m.seo?.description?.ko ?? '').length > 155) fail('seo.description.ko over 155 characters');
  if (!MONTH.test(m.updated ?? '')) fail('updated must be YYYY-MM');

  range('interviewersTest', m.interviewersTest.length, 4, 7);
  m.interviewersTest.forEach((x, i) => bi(x, `interviewersTest[${i}]`));

  range('knowledge sections', m.knowledge.length, fundamentals ? 8 : 5, fundamentals ? 12 : 9);
  ids(m.knowledge, 'knowledge');
  for (const s of m.knowledge) {
    bi(s.heading, `knowledge ${s.id} heading`); text(s.body, `knowledge ${s.id}`); ko(s.summaryKo, `knowledge ${s.id} summaryKo`);
    range(`knowledge ${s.id} words`, words(s.body), 150, 600);
  }
  if (fundamentals) {
    for (const id of ['case-formats', 'firm-types', 'structuring', 'hypothesis', 'market-sizing', 'mental-maths', 'charts', 'synthesis', 'fit', 'prep-plan']) {
      if (!m.knowledge.some((s) => s.id === id)) fail(`fundamentals must have a knowledge section with id "${id}"`);
    }
  }

  range('frameworks', m.frameworks.length, fundamentals ? 4 : 3, fundamentals ? 8 : 6);
  ids(m.frameworks, 'frameworks');
  for (const f of m.frameworks) {
    bi(f.name, `framework ${f.id} name`);
    for (const k of ['whatItIs', 'howToUse', 'whenNotToUse']) text(f[k], `framework ${f.id} ${k}`);
    ko(f.summaryKo, `framework ${f.id} summaryKo`);
  }

  if (m.cases.length !== 2) fail(`cases: ${m.cases.length} (expected exactly 2)`);
  if (m.cases.map((c) => c.id).join() !== 'case-1,case-2') fail('case ids must be case-1 and case-2');
  if (!fundamentals && !(m.cases.some((c) => c.format === 'candidate-led') && m.cases.some((c) => c.format === 'interviewer-led'))) {
    fail('cases: need one candidate-led and one interviewer-led');
  }
  for (const c of m.cases) {
    bi(c.title, `${c.id} title`); ko(c.summaryKo, `${c.id} summaryKo`);
    range(`${c.id} stages`, c.stages.length, 6, 10);
    if (!(c.minutes > 0 && c.minutes <= 60)) fail(`${c.id}: minutes should be 1–60`);
    if (!c.stages.some((s) => s.kind === 'maths' && s.working?.length)) fail(`${c.id}: needs a maths stage with working`);
    if (!c.stages.some((s) => s.kind === 'exhibit' && s.exhibit)) fail(`${c.id}: needs an exhibit stage with an exhibit`);
    if (c.stages.at(-1)?.kind !== 'synthesis') fail(`${c.id}: last stage must be synthesis`);
    c.stages.forEach((s, i) => {
      bi(s.heading, `${c.id} stage ${i + 1} heading`); text(s.interviewer, `${c.id} stage ${i + 1} interviewer`); text(s.candidate, `${c.id} stage ${i + 1} candidate`);
      if (s.exhibit) {
        bi(s.exhibit.title, `${c.id} stage ${i + 1} exhibit title`);
        s.exhibit.rows.forEach((r, j) => { if (r.length !== s.exhibit.headers.length) fail(`${c.id} stage ${i + 1} exhibit row ${j + 1}: ${r.length} cells, ${s.exhibit.headers.length} headers`); });
      }
    });
  }

  range('questions', m.questions.length, 15, 20);
  m.questions.forEach((q, i) => {
    const want = `q${String(i + 1).padStart(2, '0')}`;
    if (q.id !== want) fail(`question ${i + 1}: id "${q.id}" should be "${want}"`);
    text(q.q, `${q.id} q`); ko(q.qKo, `${q.id} qKo`); text(q.answer, `${q.id} answer`); ko(q.summaryKo, `${q.id} summaryKo`);
    range(`${q.id} answer words`, words(q.answer), 80, 250);
    range(`${q.id} strongIncludes`, q.strongIncludes.length, 3, 5);
    q.strongIncludes.forEach((s, j) => { if (words(s) > 15) fail(`${q.id} strongIncludes[${j}]: ${words(s)} words (max 15)`); });
    if (!['consultant', 'senior-consultant', 'manager'].includes(q.level)) fail(`${q.id}: bad level`);
  });
  if (!fundamentals && m.questions.filter((q) => q.level === 'manager').length < 3) fail('questions: need at least 3 at manager level');

  range('mistakes', m.mistakes.length, 5, 10);
  m.mistakes.forEach((x, i) => bi(x, `mistakes[${i}]`));

  range('koreanTips', m.koreanTips.length, fundamentals ? 5 : 4, fundamentals ? 8 : 7);
  const withExample = m.koreanTips.filter((tip) => tip.example?.weak && tip.example?.strong).length;
  if (withExample < (fundamentals ? 3 : 2)) fail(`koreanTips: ${withExample} with an example (need ${fundamentals ? 3 : 2})`);
  m.koreanTips.forEach((tip, i) => { bi(tip.title, `koreanTips[${i}] title`); bi(tip.body, `koreanTips[${i}] body`); });

  range('glossary', m.glossary.length, 15, 30);
  m.glossary.forEach((g, i) => {
    if (!g.en?.trim() || !g.ko?.trim()) fail(`glossary[${i}]: en and ko terms are required`);
    bi(g.definition, `glossary ${g.en} definition`);
  });
  range('marketNotes', m.marketNotes.length, 0, 5);
  m.marketNotes.forEach((n, i) => { if (!['uk', 'us', 'ca', 'au', 'nz'].includes(n.market)) fail(`marketNotes[${i}]: bad market`); bi(n.note, `marketNotes[${i}]`); });

  m.sources.forEach((s, i) => {
    if (!/^https:\/\//.test(s.url ?? '')) fail(`sources[${i}]: url must be https`);
    if (!MONTH.test(s.checked ?? '')) fail(`sources[${i}]: checked must be YYYY-MM`);
    if (!s.title?.trim() || !s.publisher?.trim() || !s.supports?.trim()) fail(`sources[${i}]: title, publisher and supports are required`);
  });
  if (slug === 'fs-regulation' && m.sources.length < 5) fail('fs-regulation: every regulation date needs a source (fewer than 5 sources)');
  return p;
}

const files = readdirSync(DIR).filter((f) => f.endsWith('.ts') && (!only || f === `${only}.ts`));
if (!files.length) { console.error(`interview: no module files${only ? ` for ${only}` : ''}`); process.exit(1); }
const problems = [];
for (const f of files) {
  try { problems.push(...check(await load(join(DIR, f)), f.replace(/\.ts$/, ''))); }
  catch (e) { problems.push(`${f}: could not load: ${e.message.split('\n')[0]}`); }
}
if (problems.length) { console.error(`interview: ${problems.length} problem(s)\n  ${problems.join('\n  ')}`); process.exit(1); }
console.log(`interview: ${files.length} module(s) pass${DRAFT ? ' (draft: Korean fields not checked)' : ''}`);
