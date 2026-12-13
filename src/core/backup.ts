/**
 * Backup files: write and validate
 * ================================
 *
 * A backup is a JSON file the person downloads from the builder and can restore later, on this or
 * another device. Because the file comes from outside the app (it could be edited, truncated or
 * simply the wrong file), restoring validates every CV before accepting it.
 *
 * Pure functions: the store decides where restored CVs go and the page handles the file picker.
 */

import type { CV } from '../types';
import { normaliseCV, uid } from './model';
import { normalise as normaliseProgress, type PrepProgress } from './prep/progress';

/** Marks a JSON file as a QueueTips backup, so an unrelated JSON file is rejected. */
const BACKUP_KIND = 'queuetips-backup';
const BACKUP_VERSION = 1;

/** Why a backup could not be restored. The builder currently shows one message for all three. */
export type BackupProblem = 'not-json' | 'not-backup' | 'no-cvs';
export class BackupError extends Error {
  constructor(public readonly problem: BackupProblem) {
    super(problem);
  }
}

const isObject = (v: unknown): v is Record<string, unknown> => typeof v === 'object' && v !== null && !Array.isArray(v);
const isString = (v: unknown): boolean => typeof v === 'string';
const isStringArray = (v: unknown): boolean => Array.isArray(v) && v.every(isString);

/**
 * Is this value shaped like a CV? Strict enough that a damaged or hand-edited file cannot put
 * values of the wrong type into the app (which would break rendering), and loose enough that
 * optional fields added in later versions are accepted.
 */
function looksLikeCV(c: unknown): c is CV {
  if (!isObject(c) || !isString(c.id) || !isString(c.label) || !isObject(c.profile) || !isObject(c.extras)) return false;
  if (!Object.values(c.profile).every((v) => v === undefined || isString(v))) return false;
  if (!Object.values(c.extras).every((v) => v === undefined || isString(v))) return false;
  if (!isStringArray(c.skills)) return false;
  if (!Array.isArray(c.experience) || !c.experience.every((e) => isObject(e) && isStringArray(e.bullets))) return false;
  if (!Array.isArray(c.education) || !c.education.every(isObject)) return false;
  if (c.roleId !== undefined && !isString(c.roleId)) return false;
  if (c.layout !== undefined && !isObject(c.layout)) return false;
  return true;
}

/**
 * The text of a backup file for these CVs (pretty-printed so it is readable if opened). The
 * interview-prep progress is an optional extra field, so older backups without it still restore.
 */
export function serialiseBackup(cvs: CV[], now = new Date(), prep?: PrepProgress): string {
  return JSON.stringify({ kind: BACKUP_KIND, version: BACKUP_VERSION, exportedAt: now.toISOString(), cvs, ...(prep ? { prep } : {}) }, null, 2);
}

/** The interview-prep progress in a backup file (repaired), or null if the file has none or is unreadable. */
export function parseBackupPrep(text: string): PrepProgress | null {
  try {
    const data: unknown = JSON.parse(text);
    return isObject(data) && isObject(data.prep) ? normaliseProgress(data.prep) : null;
  } catch {
    return null;
  }
}

/**
 * Read a backup file's text and return the valid CVs in it, each with a fresh id so restoring never
 * overwrites an existing CV. Invalid CVs inside an otherwise good file are skipped.
 *
 * @throws BackupError when the text is not JSON, not a QueueTips backup, or holds no valid CV
 */
export function parseBackup(text: string): CV[] {
  let data: unknown;
  try {
    data = JSON.parse(text);
  } catch {
    throw new BackupError('not-json');
  }
  if (!isObject(data) || data.kind !== BACKUP_KIND || !Array.isArray(data.cvs)) throw new BackupError('not-backup');
  const cvs = data.cvs.filter(looksLikeCV);
  if (!cvs.length) throw new BackupError('no-cvs');
  return cvs.map((c) => normaliseCV({ ...c, id: uid() }));
}
