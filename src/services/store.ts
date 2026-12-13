/**
 * CV storage (the only place CVs are saved)
 * =========================================
 *
 * QueueTips has no server: a person's CVs live in this browser's `localStorage`, under one key. This
 * module owns that key. Everything else asks the store for CVs and hands them back to save.
 *
 * Model:
 *   - One state object `{ activeId, cvs }`, loaded once when the module is first imported.
 *   - Pages edit CV objects in place and then call `save(cv)`. Saving is debounced (400 ms) so typing
 *     does not write on every key press; `save(cv, true)` writes at once (e.g. before navigating).
 *   - Unsaved changes are flushed when the tab closes (`beforeunload`).
 *
 * "Delete everything" (wipeAll) must win over other open tabs, which still hold the old CVs in
 * memory and would otherwise write them back on their next save. So the wipe leaves a timestamp
 * (`qt:wiped`), and every tab refuses to save if a wipe happened after it loaded. Tabs also listen
 * for the browser's `storage` event and reload when another tab wipes.
 *
 * Storage keys (all prefixed "qt:" so wipeAll can find them):
 *   qt:v1     the CVs (this module)
 *   qt:lang   interface language (services/i18n.ts)
 *   qt:prep   interview-prep progress (services/prepProgress.ts)
 *   qt:wiped  time of the last "delete everything" (this module)
 */

import type { CV } from '../types';
import { emptyCV, normaliseCV, uid } from '../core/model';
import { parseBackup, parseBackupPrep, serialiseBackup } from '../core/backup';
import { backupProgress, markWiped, restoreProgress } from './prepProgress';

const KEY = 'qt:v1';
const WIPED_KEY = 'qt:wiped';
/** Wait this long after the last change before writing, so typing does not write on every key. */
const SAVE_DELAY_MS = 400;

interface State {
  /** The CV version the app is working on */
  activeId: string;
  cvs: CV[];
}

/** Read saved CVs, or start with one empty CV on first visit or if the saved data is unreadable. */
function load(): State {
  try {
    const saved = JSON.parse(localStorage.getItem(KEY) || '') as State;
    if (Array.isArray(saved.cvs) && saved.cvs.length) return { activeId: saved.activeId, cvs: saved.cvs.map(normaliseCV) };
  } catch {
    /* first run, or corrupt data: fall through to a fresh start */
  }
  const cv = emptyCV();
  return { activeId: cv.id, cvs: [cv] };
}

const state = load();
/** Set by wipeAll in this tab: nothing may be written again until the page reloads. */
let wiped = false;
/** The pending debounced save, if any. */
let timer: number | undefined;
/** When this tab loaded its copy of the data; a wipe after this means our copy is stale. */
const LOADED_AT = Date.now();

/** Has another tab deleted everything since this tab loaded? */
const wipedElsewhere = (): boolean => Number(localStorage.getItem(WIPED_KEY) || 0) > LOADED_AT;

/** Write the state to storage, unless a wipe (here or in another tab) forbids it. */
function persist(): void {
  if (!wiped && !wipedElsewhere()) localStorage.setItem(KEY, JSON.stringify(state));
}

/* ---------- Reading ---------- */

/** All CV versions, in creation order. */
export const list = (): CV[] => state.cvs;

/** The CV version being worked on. Always returns a CV: if the active one is missing, picks or makes one. */
export function getActive(): CV {
  let cv = state.cvs.find((c) => c.id === state.activeId);
  if (!cv) {
    cv = state.cvs[0] ?? create();
    state.activeId = cv.id;
  }
  return cv;
}

/* ---------- Changing which CVs exist ---------- */

/** Make another existing CV version the active one. */
export function setActive(id: string): void {
  if (state.cvs.some((c) => c.id === id)) {
    state.activeId = id;
    persist();
  }
}

/** Add a new CV version (optionally pre-filled, e.g. from an import) and make it active. */
export function create(label = 'My CV', init: Partial<CV> = {}): CV {
  const cv = normaliseCV({ ...init, id: uid(), label, updatedAt: Date.now() });
  state.cvs.push(cv);
  state.activeId = cv.id;
  persist();
  return cv;
}

/** Copy a CV version (deep copy) under the name "<label> (copy)" and make the copy active. */
export function duplicate(id: string): CV {
  const source = state.cvs.find((c) => c.id === id) ?? getActive();
  const copy = structuredClone(source);
  return create(`${source.label} (copy)`, copy);
}

/** Rename a CV version. Blank names are ignored. */
export function rename(id: string, label: string): void {
  const cv = state.cvs.find((c) => c.id === id);
  if (cv && label.trim()) {
    cv.label = label.trim();
    cv.updatedAt = Date.now();
    persist();
  }
}

/** Delete a CV version. There is always at least one CV, so deleting the last one leaves an empty CV. */
export function remove(id: string): void {
  state.cvs = state.cvs.filter((c) => c.id !== id);
  if (!state.cvs.length) state.cvs.push(emptyCV());
  if (!state.cvs.some((c) => c.id === state.activeId)) state.activeId = state.cvs[0].id;
  persist();
}

/* ---------- Saving edits ---------- */

/**
 * Save a CV that was edited in place. Debounced by default; pass `immediate` to write now (before
 * leaving the page, or after a one-off action the person expects to stick).
 */
export function save(cv: CV, immediate = false): void {
  cv.updatedAt = Date.now();
  const i = state.cvs.findIndex((c) => c.id === cv.id);
  if (i >= 0) state.cvs[i] = cv;
  clearTimeout(timer);
  if (immediate) persist();
  else timer = window.setTimeout(persist, SAVE_DELAY_MS);
}

/* ---------- Backup and restore ---------- */

/** The JSON text of a backup file with every CV version. */
export const backupJSON = (): string => serialiseBackup(state.cvs, new Date(), backupProgress());

/**
 * Add the CVs from a backup file (with new ids, so nothing is overwritten) and make the last one active.
 *
 * @returns how many CVs were restored
 * @throws BackupError (from core/backup) when the file is not a usable backup
 */
export function restoreJSON(text: string): number {
  const restored = parseBackup(text);
  const prep = parseBackupPrep(text);
  if (prep) restoreProgress(prep);
  state.cvs.push(...restored);
  state.activeId = restored[restored.length - 1].id;
  persist();
  return restored.length;
}

/* ---------- Deleting everything ---------- */

/**
 * Delete every QueueTips key on this device. Nothing is written again until the page reloads, and
 * other open tabs stop saving and reload (see the module comment).
 */
export function wipeAll(): void {
  wiped = true;
  clearTimeout(timer);
  markWiped(); // interview-prep progress (qt:prep) is deleted below and must not be written back
  Object.keys(localStorage)
    .filter((k) => k.startsWith('qt:'))
    .forEach((k) => localStorage.removeItem(k));
  localStorage.setItem(WIPED_KEY, String(Date.now())); // only a timestamp, no personal data
}

/* ---------- Browser events ---------- */

// Another tab deleted everything (or cleared storage): stop saving and reload to show the empty state.
window.addEventListener('storage', (e) => {
  if (e.key === WIPED_KEY || e.key === null) {
    wiped = true;
    clearTimeout(timer);
    location.reload();
  }
});

// Flush a pending debounced save when the tab closes or navigates away.
window.addEventListener('beforeunload', () => {
  clearTimeout(timer);
  persist();
});
