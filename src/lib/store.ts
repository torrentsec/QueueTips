import type { CV, Education, Experience } from '../types';

const KEY = 'qt:v1';
interface State { activeId: string; cvs: CV[] }

export const uid = (): string => Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);

export function emptyCV(label = 'My CV'): CV {
  return {
    id: uid(), label, updatedAt: Date.now(),
    profile: { fullName: '', headline: '', email: '', phone: '', location: '', linkedin: '', rightToWork: '', summary: '' },
    experience: [], education: [], skills: [],
    extras: { languages: '', certifications: '', interests: '', references: 'Available on request.' },
  };
}
export const emptyExperience = (): Experience =>
  ({ id: uid(), title: '', employer: '', employerNote: '', location: '', start: '', end: '', bullets: [] });
export const emptyEducation = (): Education =>
  ({ id: uid(), qualification: '', institution: '', location: '', start: '', end: '', details: '' });

/** Fill in any missing fields (older saves / partial imports). */
function normalise(c: Partial<CV>): CV {
  const base = emptyCV();
  return {
    ...base, ...c,
    profile: { ...base.profile, ...c.profile },
    extras: { ...base.extras, ...c.extras },
    experience: (c.experience ?? []).map((e) => ({ ...emptyExperience(), ...e })),
    education: (c.education ?? []).map((e) => ({ ...emptyEducation(), ...e })),
    skills: c.skills ?? [],
  };
}

function load(): State {
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || '') as State;
    if (Array.isArray(s.cvs) && s.cvs.length) return { activeId: s.activeId, cvs: s.cvs.map(normalise) };
  } catch { /* first run or corrupt */ }
  const cv = emptyCV();
  return { activeId: cv.id, cvs: [cv] };
}

const state = load();
let wiped = false;
let timer: number | undefined;
const LOADED_AT = Date.now();
const WIPED_KEY = 'qt:wiped';
/** A wipe in another tab after this one loaded means this tab must never write its copy back. */
const wipedElsewhere = (): boolean => Number(localStorage.getItem(WIPED_KEY) || 0) > LOADED_AT;
const persist = (): void => { if (!wiped && !wipedElsewhere()) localStorage.setItem(KEY, JSON.stringify(state)); };
/** Delete every QueueTips key on this device; nothing is written again until the page reloads. Other open tabs stop saving and reload. */
export function wipeAll(): void {
  wiped = true;
  clearTimeout(timer);
  Object.keys(localStorage).filter((k) => k.startsWith('qt:')).forEach((k) => localStorage.removeItem(k));
  localStorage.setItem(WIPED_KEY, String(Date.now())); // only a timestamp, so other open tabs know not to save
}
window.addEventListener('storage', (e) => {
  if (e.key === WIPED_KEY || e.key === null) { wiped = true; clearTimeout(timer); location.reload(); }
});

export const list = (): CV[] => state.cvs;
export function getActive(): CV {
  let cv = state.cvs.find((c) => c.id === state.activeId);
  if (!cv) { cv = state.cvs[0] ?? create(); state.activeId = cv.id; }
  return cv;
}
export function setActive(id: string): void {
  if (state.cvs.some((c) => c.id === id)) { state.activeId = id; persist(); }
}
export function create(label = 'My CV', init: Partial<CV> = {}): CV {
  const cv = normalise({ ...init, id: uid(), label, updatedAt: Date.now() });
  state.cvs.push(cv); state.activeId = cv.id; persist();
  return cv;
}
export function duplicate(id: string): CV {
  const src = state.cvs.find((c) => c.id === id) ?? getActive();
  const copy = JSON.parse(JSON.stringify(src)) as CV;
  return create(`${src.label} (copy)`, copy);
}
export function rename(id: string, label: string): void {
  const cv = state.cvs.find((c) => c.id === id);
  if (cv && label.trim()) { cv.label = label.trim(); cv.updatedAt = Date.now(); persist(); }
}
export function remove(id: string): void {
  state.cvs = state.cvs.filter((c) => c.id !== id);
  if (!state.cvs.length) state.cvs.push(emptyCV());
  if (!state.cvs.some((c) => c.id === state.activeId)) state.activeId = state.cvs[0].id;
  persist();
}

/** Save now (immediate) or debounced (default) — the CV object is mutated in place by the builder. */
export function save(cv: CV, immediate = false): void {
  cv.updatedAt = Date.now();
  const i = state.cvs.findIndex((c) => c.id === cv.id);
  if (i >= 0) state.cvs[i] = cv;
  clearTimeout(timer);
  if (immediate) persist(); else timer = window.setTimeout(persist, 400);
}
window.addEventListener('beforeunload', () => { clearTimeout(timer); persist(); });

/* ---------- Backup / restore (JSON file) ---------- */
const BACKUP_KIND = 'queuetips-backup';
const isObj = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isStr = (v: unknown): boolean => typeof v === 'string';
const strArr = (v: unknown): boolean => Array.isArray(v) && v.every(isStr);

/** Strict-enough shape check for one CV from a backup file. */
function validCV(c: unknown): c is CV {
  if (!isObj(c) || !isStr(c.id) || !isStr(c.label) || !isObj(c.profile) || !isObj(c.extras)) return false;
  if (!Object.values(c.profile).every((v) => v === undefined || isStr(v))) return false;
  if (!Object.values(c.extras).every((v) => v === undefined || isStr(v))) return false;
  if (!strArr(c.skills)) return false;
  if (!Array.isArray(c.experience) || !c.experience.every((e) => isObj(e) && strArr(e.bullets))) return false;
  if (!Array.isArray(c.education) || !c.education.every(isObj)) return false;
  if (c.roleId !== undefined && !isStr(c.roleId)) return false;
  if (c.layout !== undefined && !isObj(c.layout)) return false;
  return true;
}

export function backupJSON(): string {
  return JSON.stringify({ kind: BACKUP_KIND, version: 1, exportedAt: new Date().toISOString(), cvs: state.cvs }, null, 2);
}

/** Validate a backup and add its CVs (new ids, so nothing existing is overwritten). Returns the number restored. */
export function restoreJSON(text: string): number {
  let data: unknown;
  try { data = JSON.parse(text); } catch { throw new Error('not-json'); }
  if (!isObj(data) || data.kind !== BACKUP_KIND || !Array.isArray(data.cvs)) throw new Error('not-backup');
  const cvs = data.cvs.filter(validCV);
  if (!cvs.length) throw new Error('no-cvs');
  for (const c of cvs) state.cvs.push(normalise({ ...c, id: uid() }));
  state.activeId = state.cvs[state.cvs.length - 1].id;
  persist();
  return cvs.length;
}
