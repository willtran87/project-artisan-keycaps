// Pictures painted over a plain key: which face of the key a point is on, and where on it.
// Faces, seen from outside: 0 top, 1 front, 2 left, 3 back, 4 right. Across runs -0.64 to 0.64 on every face;
// up the top it runs -0.64 to 0.64 as well, and down a side from 0 at the edge to 1.06 at the foot.

import { clamp, paint, poly, TOP } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs } = Math;

let F = 0, U = 0, V = 0;
export const face = () => F;
export const across = () => U;
export const along = () => V;

/** Finds the face under a point of `cap(x, y, z, top, …, h)`. */
export const onKey = (x, y, z, top = 0.7, h = TOP, lid = h - 0.09) => {
  const t = clamp(z / h), k = 0.64 / (1 - (1 - top) * t), Y = y - 0.04 * t, e = 0.64 / top;
  if (z > lid) { F = 0; U = x * e; V = Y * e; } else {
    F = abs(Y) > abs(x) ? (Y < 0 ? 1 : 3) : x < 0 ? 2 : 4;
    U = k * (F === 1 ? x : F === 3 ? -x : F === 2 ? -Y : Y); V = (h - z) * (1.06 / h);
  }
  return F;
};

/** Paints outlines [face, material, [across, along, …], …] in order. `rough` makes their edges a little uneven. */
export const traced = (list) => {
  const faces = [0, 1, 2, 3, 4].map((f) => list.flatMap((v, i) => (i % 3 === 0 && v === f ? [[list[i + 1], list[i + 2]]] : [])));
  return (x, y, z, rough = 0) => {
    const w = rough && rough * (noise(x * 9, y * 9, z * 9, 3) - 0.5);
    for (const [m, line] of faces[F]) paint(poly(U + w, V - w, line), m);
  };
};
