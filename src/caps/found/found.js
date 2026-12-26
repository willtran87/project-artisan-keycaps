// Artisans that Keycap Archivist does not list: mostly metal caps that were sold beside a keycap set, and caps by makers who
// sell on forums and in shops. What is known of each is in data/found.js, with the page it comes from. Their shapes and colors
// are in the found*.js files, modelled from pictures on those pages like all the others.

import { box } from '../../render/sdf.js';
import { FACTS } from '../../../data/found.js';
import { halfOf } from '../sizes.js';
import { wide } from '../wide/wide.js';

/** Their sculpts, and for each the list of its colorways. Saved seasons point into those lists by place, so new ones go at the end. */
export const FOUND = {}, FOUND_LISTS = {};
export const isFound = (id) => id in FACTS;

/**
 * Adds one. `mats` names its parts, the body first, and `fallback` says whose color a part has if a colorway gives it none.
 * `map` is its shape. For a cap that was only made for a wide key it is a scene instead, as in wide.js: (half its width) => map.
 * One that was made for small and big keys alike has the scene for the big ones in `wide`, and "2.25u" in the names of those.
 * `list` has a line for each colorway: [name, finish of each part, what it is made of, how many were made].
 */
export function found(id, mats, fallback, map, { list, step = 0.85, shapes, wide: big, ...more }) {
  const f = FACTS[id];
  if (!f) throw Error(`nothing is known of ${id}`);
  if (FOUND[id]) throw Error(`${id} is there twice`);
  const u = f.u ?? 1, half = halfOf(u), near = u === 1 ? (m) => (x, y, z) => { const d = box(x, y, z - 1.0, 1.24, 1.24, 1.2); return d > 0.35 ? d : m(x, y, z); } : (m) => m(half, u);
  if (u !== 1) wide(id, map, { step });
  else if (big) wide(id, big, { step });
  FOUND[id] = {
    maker: f.maker, name: f.name, archive: f.name, facts: f, mats: mats.split(' '), fallback, step, map: near(map), ...(u !== 1 && { u, half }),
    ...(shapes && { shapes: Object.fromEntries(Object.entries(shapes).map(([k, s]) => [k, { ...s, map: near(s.map) }])) }), ...more,
  };
  const all = list.length === 1 ? f.made : undefined;           // how many were made of the only one there is
  FOUND_LISTS[id] = list.map(([name, finish, stuff, size = all]) => ({ name, finish, ...(stuff && { stuff }), ...(size && { size }) }));
}
