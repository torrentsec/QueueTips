/**
 * English verb forms for CV bullets
 * =================================
 *
 * Just enough morphology for CV verbs: base ↔ past ("lead" ↔ "led", "plan" ↔ "planned") and
 * -ing → base ("managing" → "manage"). Used by the lint's tense check and by the bullet rewriter.
 */

const IRREGULAR: Record<string, string> = {
  lead: 'led', build: 'built', run: 'ran', make: 'made', write: 'wrote', sell: 'sold', oversee: 'oversaw', teach: 'taught',
  buy: 'bought', drive: 'drove', grow: 'grew', win: 'won', begin: 'began', set: 'set', cut: 'cut', speak: 'spoke', take: 'took',
  give: 'gave', bring: 'brought', think: 'thought', hold: 'held', keep: 'kept', meet: 'met', send: 'sent', spend: 'spent',
  find: 'found', choose: 'chose', rebuild: 'rebuilt', rewrite: 'rewrote', undertake: 'undertook', spearhead: 'spearheaded',
  do: 'did', get: 'got', go: 'went', see: 'saw', shut: 'shut', put: 'put', handle: 'handled', overhaul: 'overhauled',
};
const PAST_TO_BASE: Record<string, string> = Object.fromEntries(Object.entries(IRREGULAR).map(([b, p]) => [p, b]));
/** Verbs whose -ing / -ed forms double the final consonant. */
const DOUBLE = new Set(['plan', 'ship', 'stop', 'run', 'scrap', 'drop', 'map', 'step', 'chat', 'cut', 'set', 'begin', 'win', 'commit', 'submit', 'admit', 'refer', 'transfer', 'occur', 'control', 'program', 'equip', 'kick', 'shop', 'scan', 'tag', 'log', 'jog', 'slim', 'trim', 'trip', 'wrap']);

/** Common CV verbs (base form). Used to recognise and convert verbs safely. */
export const CV_VERBS = new Set([
  'accelerate', 'achieve', 'acquire', 'adapt', 'address', 'administer', 'advise', 'align', 'allocate', 'analyse', 'analyze', 'apply', 'approve', 'architect',
  'arrange', 'assess', 'assist', 'audit', 'automate', 'balance', 'benchmark', 'boost', 'brief', 'budget', 'build', 'calculate', 'champion', 'chair', 'clarify',
  'close', 'coach', 'collaborate', 'collect', 'communicate', 'compile', 'complete', 'conduct', 'configure', 'consolidate', 'construct', 'consult', 'contribute',
  'control', 'convert', 'coordinate', 'create', 'cut', 'debug', 'decrease', 'define', 'deliver', 'deploy', 'design', 'develop', 'devise', 'diagnose', 'direct',
  'document', 'double', 'draft', 'drive', 'edit', 'eliminate', 'embed', 'enable', 'engineer', 'enhance', 'establish', 'estimate', 'evaluate', 'execute', 'expand',
  'expedite', 'facilitate', 'finalise', 'forecast', 'formulate', 'found', 'generate', 'grow', 'guide', 'halve', 'handle', 'head', 'hire', 'identify', 'implement',
  'improve', 'increase', 'influence', 'initiate', 'innovate', 'inspect', 'install', 'instruct', 'integrate', 'interview', 'introduce', 'investigate', 'launch',
  'lead', 'leverage', 'liaise', 'lower', 'maintain', 'make', 'manage', 'map', 'market', 'maximise', 'measure', 'mentor', 'merge', 'migrate', 'minimise',
  'model', 'modernise', 'monitor', 'motivate', 'negotiate', 'onboard', 'open', 'operate', 'optimise', 'optimize', 'orchestrate', 'organise', 'organize',
  'outperform', 'overhaul', 'oversee', 'own', 'partner', 'pilot', 'pioneer', 'plan', 'prepare', 'present', 'prioritise', 'process', 'produce', 'program',
  'project', 'promote', 'propose', 'prototype', 'provide', 'publish', 'raise', 'rationalise', 'rebuild', 'recommend', 'reconcile', 'recruit', 'redesign',
  'reduce', 'refactor', 'refine', 'reorganise', 'replace', 'report', 'research', 'resolve', 'restructure', 'retain', 'review', 'revise', 'rewrite', 'run',
  'save', 'scale', 'schedule', 'scope', 'secure', 'sell', 'serve', 'set', 'shape', 'ship', 'simplify', 'source', 'spearhead', 'specify', 'standardise',
  'steer', 'streamline', 'strengthen', 'structure', 'supervise', 'support', 'survey', 'sustain', 'teach', 'test', 'track', 'train', 'transform', 'translate',
  'triple', 'troubleshoot', 'tune', 'turn', 'undertake', 'unify', 'update', 'upgrade', 'use', 'validate', 'verify', 'win', 'write',
]);

/** The past tense of a base verb: lead → led, plan → planned, analyse → analysed. */
export function past(base: string): string {
  const b = base.toLowerCase();
  if (IRREGULAR[b]) return IRREGULAR[b];
  if (DOUBLE.has(b)) return b + b.slice(-1) + 'ed';
  if (b.endsWith('e')) return b + 'd';
  if (/[^aeiou]y$/.test(b)) return b.slice(0, -1) + 'ied';
  return b + 'ed';
}

/** -ing form -> base, if it is a known CV verb. */
export function fromIng(word: string): string | null {
  const w = word.toLowerCase();
  if (!w.endsWith('ing')) return null;
  const stem = w.slice(0, -3);
  for (const c of [stem, stem + 'e', stem.slice(0, -1)]) if (CV_VERBS.has(c) || IRREGULAR[c]) return c;
  return null;
}

/** Past form -> base, if recognisable. */
export function fromPast(word: string): string | null {
  const w = word.toLowerCase();
  if (PAST_TO_BASE[w]) return PAST_TO_BASE[w];
  if (!w.endsWith('ed')) return null;
  const s = w.slice(0, -2);
  for (const c of [s, w.slice(0, -1), s.slice(0, -1), s.endsWith('i') ? s.slice(0, -1) + 'y' : '']) if (c && CV_VERBS.has(c)) return c;
  return null;
}

/** Present 3rd person ("manages") or base ("manage") -> base, if known. */
export function fromPresent(word: string): string | null {
  const w = word.toLowerCase();
  if (CV_VERBS.has(w)) return w;
  for (const c of [w.slice(0, -1), w.slice(0, -2), w.endsWith('ies') ? w.slice(0, -3) + 'y' : '']) if (c && CV_VERBS.has(c)) return c;
  return null;
}

/** Capitalise the first letter. */
export const cap = (s: string): string => (s ? s[0].toUpperCase() + s.slice(1) : s);
