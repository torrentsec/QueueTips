/**
 * Which builder step to show
 * ==========================
 *
 * The CV builder is a sequence of steps (country → role → each CV section → layout). Other screens
 * send people to a particular step: the landing page's role picker opens the first section, and the
 * CV check's "Fix" buttons open the step with the problem and focus the field. This small module
 * holds that shared navigation state, so those screens do not need to import the builder itself.
 *
 * The state lives in memory only: on a fresh visit the builder starts at the first step.
 */

import type { SectionKey } from '../types';

/** A builder step: the two set-up steps, one per CV section, and the final layout step. */
export type BuilderStep = 'country' | 'role' | SectionKey | 'layout';

let step: BuilderStep = 'country';
/** A CSS selector to focus when the builder next renders (consumed once). */
let pendingFocus: string | null = null;

/** The step the builder shows. */
export const builderStep = (): BuilderStep => step;

/** Show this step next time the builder renders, optionally focusing a field in it. */
export function setBuilderStep(next: BuilderStep, focusSelector?: string): void {
  step = next;
  if (focusSelector) pendingFocus = focusSelector;
}

/** The field to focus after rendering, if a caller asked for one; returns it only once. */
export function takePendingFocus(): string | null {
  const selector = pendingFocus;
  pendingFocus = null;
  return selector;
}
