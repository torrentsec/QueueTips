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
const persist = (): void => localStorage.setItem(KEY, JSON.stringify(state));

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

let timer: number | undefined;
/** Save now (immediate) or debounced (default) — the CV object is mutated in place by the builder. */
export function save(cv: CV, immediate = false): void {
  cv.updatedAt = Date.now();
  const i = state.cvs.findIndex((c) => c.id === cv.id);
  if (i >= 0) state.cvs[i] = cv;
  clearTimeout(timer);
  if (immediate) persist(); else timer = window.setTimeout(persist, 400);
}
window.addEventListener('beforeunload', () => { clearTimeout(timer); persist(); });
