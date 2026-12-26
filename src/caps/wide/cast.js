// Sculpts that were only ever made for wide keys.

import { model } from '../models/models2.js';
import { CAST, halfOf } from '../sizes.js';
import { wide } from './wide.js';

/**
 * A sculpt with no 1u cap. `scene` is like those in wide.js. If it was made for more than one width, sculpts.js
 * makes a shape for each, and the sculpt itself is as wide as an Enter key.
 */
export function cast(id, maker, archive, mats, fallback, scene, { step = 0.75, ...more } = {}) {
  const { u } = CAST[`k${id}`] ?? { u: 2.25 }, half = halfOf(u);
  wide(`k${id}`, scene, { step });
  model(id, maker, archive, mats, fallback, scene(half, u), { step, u, half, ...more });
}
