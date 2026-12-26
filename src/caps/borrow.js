// Lends the shape of one sculpt to a colorway filed under another, such as a blind bag full of old sculpts.
// It is looked up late, because the sculpts are still being gathered when a shape is listed.

import { SCULPTS } from './sculpts.js';

/** For `shapes`: the shape of sculpt `id` (or 'id~shape') with its own parts, for the colorways `of` says. */
export const borrow = (id, of) => ({
  of,
  get map() { return SCULPTS[id].map; }, get step() { return SCULPTS[id].step; }, get mats() { return SCULPTS[id].mats; },
  get fallback() { return SCULPTS[id].fallback; }, get defaults() { return SCULPTS[id].defaults; }, get allParts() { return SCULPTS[id].allParts; },
});

/** The shape alone, to build something onto. It paints with the numbers of its own list of parts. */
export const lend = (id) => (x, y, z) => SCULPTS[id].map(x, y, z);
