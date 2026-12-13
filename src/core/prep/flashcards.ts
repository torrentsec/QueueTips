/**
 * Interview prep: flashcards (Leitner boxes)
 * ==========================================
 *
 * Every question in the modules is a flashcard. Each card sits in a box from 1 to 5: a card you
 * knew moves up one box, a card you missed goes back to box 1, and the next card is drawn at
 * random with low boxes much more likely, so weak cards come round often.
 *
 * Pure: the functions take the state in and return the new state (never changing the input).
 * A card that has never been rated counts as box 1.
 */

/** Highest box number. */
export const MAX_BOX = 5;

/** Box for each card id. Cards missing from the map are in box 1. */
export type Boxes = Record<string, number>;

/** The box a card is in (1 for a card never rated). */
export const boxOf = (boxes: Boxes, id: string): number => boxes[id] ?? 1;

/** Rate a card: knew it moves it up one box (to at most 5); missed sends it to box 1. */
export function rate(boxes: Boxes, id: string, knew: boolean): Boxes {
  return { ...boxes, [id]: knew ? Math.min(MAX_BOX, boxOf(boxes, id) + 1) : 1 };
}

/** How likely a box is to be drawn: box 1 is 16 times likelier than box 5. */
const weight = (box: number): number => 2 ** (MAX_BOX - box);

/**
 * Choose the next card from `ids`, preferring low boxes. The card just shown (`lastId`) is
 * skipped unless it is the only one. Returns null if there are no cards.
 *
 * @param rand  a random-number function returning [0, 1), passed in so tests are repeatable
 */
export function nextCard(ids: string[], boxes: Boxes, lastId: string | null, rand: () => number): string | null {
  const pool = ids.length > 1 ? ids.filter((id) => id !== lastId) : ids;
  if (!pool.length) return null;
  const total = pool.reduce((sum, id) => sum + weight(boxOf(boxes, id)), 0);
  let r = rand() * total;
  for (const id of pool) {
    r -= weight(boxOf(boxes, id));
    if (r < 0) return id;
  }
  return pool[pool.length - 1];
}

/** How many of `ids` are in each box: element 0 is box 1, element 4 is box 5. */
export function boxCounts(ids: string[], boxes: Boxes): number[] {
  const counts = [0, 0, 0, 0, 0];
  ids.forEach((id) => { counts[boxOf(boxes, id) - 1]++; });
  return counts;
}
