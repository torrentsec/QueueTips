/**
 * Interview prep progress storage
 * ===============================
 *
 * Saves the practice progress (finished cases, flashcard boxes, drill best score) in this browser
 * under the localStorage key `qt:prep`. It follows the same rules as services/store.ts:
 *
 *   - state is loaded once when the module is first imported;
 *   - changes are saved after a short delay (400 ms) and flushed when the tab closes;
 *   - "delete everything" (`markWiped`, called by store.wipeAll) stops all writes, and a wipe
 *     made in another tab (the `qt:wiped` timestamp) is respected too;
 *   - when another tab changes `qt:prep`, this tab reads the new value (the `storage` event) and
 *     tells its listeners, so two open tabs do not overwrite each other's progress.
 *
 * The data is part of the backup file (an optional field) and is deleted by "delete everything".
 */

import { emptyProgress, isCaseDone, normalise, mergeProgress, withCaseDone, withDrillRound, type PrepProgress } from '../core/prep/progress';
import { rate } from '../core/prep/flashcards';

const KEY = 'qt:prep';
const WIPED_KEY = 'qt:wiped';
const SAVE_DELAY_MS = 400;

/** Read saved progress, repairing it if it is damaged; empty on first visit. */
function load(): PrepProgress {
  try {
    return normalise(JSON.parse(localStorage.getItem(KEY) || ''));
  } catch {
    return emptyProgress();
  }
}

let state = load();
let wiped = false;
let timer: number | undefined;
const LOADED_AT = Date.now();
const listeners: (() => void)[] = [];

/** Has another tab deleted everything since this tab loaded? */
const wipedElsewhere = (): boolean => Number(localStorage.getItem(WIPED_KEY) || 0) > LOADED_AT;

/** Write the state now, unless a wipe forbids it. */
function persist(): void {
  if (!wiped && !wipedElsewhere()) localStorage.setItem(KEY, JSON.stringify(state));
}

/** Replace the state, save it after a short delay and tell listeners. */
function update(next: PrepProgress): void {
  state = next;
  clearTimeout(timer);
  timer = window.setTimeout(persist, SAVE_DELAY_MS);
  listeners.forEach((f) => f());
}

/* ---------- Reading ---------- */

/** The current progress (treat as read-only). */
export const getProgress = (): PrepProgress => state;

/** Has this case been finished? */
export const caseDone = (slug: string, caseId: string): boolean => isCaseDone(state, slug, caseId);

/** Run `f` whenever the progress changes (here or in another tab). */
export const onPrepChange = (f: () => void): void => {
  listeners.push(f);
};

/* ---------- Changing ---------- */

/** Record that a worked case was finished. */
export function markCaseDone(slug: string, caseId: string): void {
  update(withCaseDone(state, slug, caseId));
}

/** Rate a flashcard: `cardId` is `${slug}/${questionId}`. Knew it moves it up a box; otherwise back to box 1. */
export function rateCard(cardId: string, knew: boolean): void {
  update({ ...state, cards: rate(state.cards, cardId, knew) });
}

/** Record a finished mental-maths round (score out of 10); keeps the best. */
export function recordDrill(score: number): void {
  update(withDrillRound(state, score));
}

/* ---------- Backup and wipe ---------- */

/** The progress for the backup file. */
export const backupProgress = (): PrepProgress => state;

/** Add progress from a backup file to what is here (the better box and score win). */
export function restoreProgress(p: PrepProgress): void {
  update(mergeProgress(state, p));
}

/** Stop all writes: store.wipeAll has deleted everything and the page is about to reload. */
export function markWiped(): void {
  wiped = true;
  clearTimeout(timer);
}

/* ---------- Browser events ---------- */

window.addEventListener('storage', (e) => {
  if (e.key === WIPED_KEY || e.key === null) {
    markWiped();
  } else if (e.key === KEY && !wiped) {
    state = load();
    listeners.forEach((f) => f());
  }
});

window.addEventListener('beforeunload', () => {
  if (timer !== undefined) { clearTimeout(timer); persist(); }
});
