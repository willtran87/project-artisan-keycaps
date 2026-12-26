// Fugthulhu, the sculpt that Nightcaps and Hunger Work Studio made together. Both sell it, so both of theirs are this one shape.

import {
  begin, add, melt, carve, paint, dist, material, smax, smin, smooth, ball, egg, limb, line, disc, slab, tube,
} from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge, supple, wave } from './models2.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, PI } = Math;

// A face like a slab over a square key: V-shaped brow, one eye wide open and one squinting, and an upper lip with an
// arch in the middle. Fat lobes hang out from under it over a heap of more of them, where small eyes peep out.
// Blunt thorns stand on the edge of the flat top, ribbed fans at the sides, and a round badge lies at the back.

/** The lobes, the big ones that hang from the lip first: middle and size of the belly, then the tail that grows out of it. */
const FUG_LOBES = [
  [-0.28, -0.6, 0.31, 0.25, 0.27, 0.28, [-0.25, -0.72, 0.36, 0.18, -0.16, -0.9, 0.34, 0.13, -0.29, -1.04, 0.28, 0.075]],
  [0.36, -0.61, 0.32, 0.28, 0.25, 0.29, [0.48, -0.66, 0.32, 0.19, 0.66, -0.74, 0.26, 0.14, 0.8, -0.68, 0.2, 0.085]],
  [-0.75, -0.64, 0.18, 0.19, 0.25, 0.22, [-0.69, -0.78, 0.23, 0.15, -0.77, -0.97, 0.22, 0.11, -0.92, -0.87, 0.18, 0.07]],
  [0.84, -0.52, 0.1, 0.14, 0.2, 0.18, [0.84, -0.6, 0.12, 0.12, 0.88, -0.72, 0.08, 0.08]],
  [0.06, -0.84, 0.16, 0.2, 0.2, 0.24, [0.12, -0.92, 0.2, 0.17, 0.32, -1.05, 0.16, 0.13, 0.54, -1.1, 0.06, 0.09]],
  [0.7, -0.9, 0.08, 0.2, 0.13, 0.22, [0.78, -0.9, 0.1, 0.13, 0.94, -0.92, 0.04, 0.11]],
  [0.78, -1.12, -0.06, 0.2, 0.15, 0.2, [0.72, -1.12, -0.06, 0.12, 0.66, -1.14, -0.08, 0.1]],
  [-0.7, -1.1, 0.0, 0.26, 0.17, 0.22, [-0.6, -1.12, 0.02, 0.1, -0.3, -1.18, 0.02, 0.07, 0.1, -1.17, 0.02, 0.07]],
].map((t) => [...t.slice(0, 6), supple(t[6], 2)]);
/** Brow and lower lid of the open eye, then of the squinting one. */
const FUG_BROW = supple([-0.76, 0.06, 0.32, 0.06, -0.73, 0.25, 0.36, 0.07, -0.52, 0.36, 0.44, 0.08, -0.28, 0.24, 0.47, 0.085, -0.08, 0.02, 0.45, 0.08, -0.28, -0.08, 0.41, 0.06, -0.54, -0.09, 0.38, 0.06, -0.76, 0.06, 0.32, 0.06], 2);
const FUG_SQUINT = supple([0.78, 0.31, 0.32, 0.07, 0.56, 0.25, 0.44, 0.085, 0.28, 0.12, 0.48, 0.085, 0.07, -0.02, 0.46, 0.07, 0.3, -0.09, 0.42, 0.05, 0.56, -0.05, 0.39, 0.05, 0.78, 0.1, 0.3, 0.05], 2);
/** The rolled edge of the lip, one side. */
const FUG_LIP = supple([0, -0.15, 0.46, 0.1, 0.13, -0.21, 0.51, 0.09, 0.24, -0.38, 0.52, 0.09, 0.42, -0.34, 0.49, 0.09, 0.57, -0.38, 0.43, 0.09, 0.7, -0.56, 0.34, 0.07], 2);
/** The thorns, one side: across, back, height of the foot; then how they lean and how high they are. Last which color: 0 spike, 1 barb (beside the middle), 2 thorn (the middle). */
const FUG_THORNS = [[0.92, 0.5, 0.96, 0.1, 0.07, 0.25, 0], [0.68, 0.3, 1.1, 0.06, 0.09, 0.33, 0], [0.36, 0.13, 1.14, 0.02, 0.09, 0.26, 1], [0, 0.4, 1.1, 0, 0.09, 0.35, 2], [0, -0.04, 1.16, 0, 0.08, 0.22, 2]];

/** The shape, painted with the numbers that each of its parts has in the maker's own list. */
export const fugthulhu = ({ face, eye, spike, thorn, barb, fan, lobe, left, right, base, badge, peep, trim, mark, drawn, over }) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.18, 1.1, 0.14, 0.14), base);
  if (dist() > 0.75) return dist() - 0.5;
  if (ax > 0.6) {
    // Fans: ribs spread from the edge of the face, backwards and down.
    const a = y + 0.2, b = 0.84 - z, r = hypot(a, b), w = atan2(b, a), rib = cos(w * 13);
    add(smax(max(r - 0.66 - 0.05 * rib, -0.12 - b, 0.1 - r - a), abs(ax - 0.84 - 0.24 * r) - 0.045 - 0.025 * rib, 0.04), fan);
  }
  // The slab: forehead bent over the front edge of the top, straight sides, lip with an arch and two hanging corners.
  const hem = -0.17 - 0.17 * smooth(0.03, 0.19, ax) + 0.05 * smooth(0.24, 0.42, ax) - 0.19 * smooth(0.46, 0.68, ax);
  melt(smax(smax(max(ax - 0.78 + 0.04 * v, hem - v), n - 0.47 - 0.07 * smooth(0, -0.25, v) + 0.14 * x * x, 0.1), max(z - 1.2 + 0.1 * ax, y - 0.44, -0.02 - n), 0.1), 0.05, face);
  if (z > 0.8) {
    for (const [a, b, c, p, q, h, m] of FUG_THORNS) {
      const d = limb(ax, y, z, a, b, c, a + p, b + q, c + h, 0.14, 0.045);
      melt(d, 0.1, face); paint(max(d - 0.02, c + h * 0.5 - z), [spike, barb, thorn][m]);
    }
    add(slab(disc(x, y - 0.68, 0.24, 0.14), z, 1.0, 1.14, 0.04), badge);
  }
  if (n > 0.05 && v > -0.65 && v < 0.62 && dist() < 0.3) {
    const lip = wave(ax, v, n, FUG_LIP);
    melt(lip, 0.1, face);
    // Two bowls slant down to the nose, brow and lid rolled round each: a high arch on the left, a hard straight bar on the right.
    const p = (x + 0.42) * 0.94 - (v - 0.13) * 0.34, q = (v - 0.13) * 0.94 + (x + 0.42) * 0.34, P = (x - 0.45) * 0.95 + (v - 0.08) * 0.31, Q = (v - 0.08) * 0.95 - (x - 0.45) * 0.31;
    carve(egg(p, q, n - 0.5, 0.31, 0.2 - 0.16 * p, 0.26), 0.05, face);
    carve(egg(P, Q, n - 0.5, 0.33, 0.125 + 0.1 * P, 0.24), 0.04, face);
    const brow = min(wave(x, v, n, FUG_BROW), wave(x, v, n, FUG_SQUINT));
    melt(brow, 0.12, face);
    if (dist() < 0.05) paint(min(max(brow, -min(q, Q)), lip) - 0.015, trim);
    add(egg(x + 0.46, v - 0.11, n - 0.26, 0.14, 0.115, 0.12), eye);
    add(egg(P - 0.03, Q, n - 0.26, 0.22, 0.11, 0.1), eye);
    melt(egg(x, v + 0.05, n - 0.42, 0.11, 0.12, 0.09), 0.08, face);
  }
  if (n > -0.35 && v < -0.1 && dist() < 0.6) {
    FUG_LOBES.forEach(([a, b, c, p, q, r, t], i) => {
      const e = egg(x - a, v - b, n - c, p, q, r);
      if (e > dist() + 0.6) return;
      const d = smin(e, tube(x, v, n, t), 0.08);
      if (i < 4) add(d, [left, right][i] ?? lobe); else melt(d, 0.015, base);
    });
    for (const [a, b, c] of [[-0.2, -1.03, 0.12], [0.44, -0.9, 0.14]]) { melt(egg(x - a, v - b, n - c, 0.12, 0.09, 0.1), 0.03, base); add(ball(x - a, v - b, n - c - 0.06, 0.06), peep); }
  }
  if (drawn && dist() < 0.05 && n > -0.05 && ax < 0.9 && material() !== eye) paint(drawn(x, v), mark);
  if (over && dist() < 0.05 && material() !== eye) paint(over(x, y, z), mark);
  return dist();
};

/** Fingers, petals or the blades of a leaf: they spread from one place, each turned by its angle, so long and so wide. */
const spray = (x, v, blades, wide) => min(...blades.map(([a, l]) => { const p = x * cos(a) - v * sin(a), q = (x * sin(a) + v * cos(a)) / l; return q > 0 && q < 1 ? abs(p) - wide * sin(PI * q) : 1; }));
const both = (blades) => blades.flatMap(([a, l]) => (a ? [[a, l], [-a, l]] : [[a, l]]));
const star = (x, v, a, b, r) => { const t = atan2(x - a, v - b) / (0.4 * PI), f = 2 * abs(t - round(t)); return hypot(x - a, v - b) - r * (0.4 + 0.6 * (1 - f) ** 1.3); };
const spots = (list) => (x, v) => min(...list.map(([a, b, r]) => hypot(x - a, v - b) - r));

const LEAF = both([[0, 0.34], [0.55, 0.32], [1.1, 0.25], [1.75, 0.15]]), PETALS = both([[0, 0.36], [0.6, 0.32], [1.2, 0.26]]);
const ANTLER = [[-0.35, 0.36], [0.25, 0.44], [0.85, 0.36]], HAND = [[-1.0, 0.3], [-0.45, 0.36], [0, 0.38], [0.45, 0.36], [1.1, 0.28]];
const tears = spots([[0.16, 0.33, 0.05], [0.33, 0.39, 0.05], [0.49, 0.43, 0.05]]);

/** What runs through the resin of some, all over the key: chips of other colors, and thin layers with dark ones between them. */
export const FUG_RUNS = {
  chips: (x, y, z) => 0.67 - noise(x * 3.6 + 7, y * 3.6, z * 3.6, 11),
  layers: (x, y, z) => { const w = 5.2 * (z + 0.25) + 0.5 * sin(x * 5 + y * 3) + 0.35 * sin(x * 11 - y * 4), p = w - floor(w); return abs(p - 0.5) - 0.27; },
};

/** What is painted on the face of some: x across, v up the face from the middle between the eyes. */
export const FUG_MARKS = {
  leaf: (x, v) => min(spray(x, v - 0.12, LEAF, 0.045), max(abs(x) - 0.018, abs(v - 0.09) - 0.05)),
  petals: (x, v) => spray(x, v - 0.16, PETALS, 0.08),
  star: (x, v) => star(x, v, 0.03, 0.32, 0.2),
  stars: (x, v) => min(star(x, v, -0.5, 0.5, 0.24), star(x, v, 0.48, 0.5, 0.28), star(x, v, 0, 0.04, 0.24), star(x, v, -0.5, -0.5, 0.16), star(x, v, 0.5, -0.46, 0.18)),
  pair: (x, v) => min(star(x, v, 0.24, 0.42, 0.18), star(x, v, 0.68, 0.24, 0.18)),
  stitch: (x, v) => { const w = v + 0.3 - 0.3 * x * x, p = x / 0.17; return abs(x) > 0.72 ? 1 : min(abs(w) - 0.03, max(abs(p - round(p)) * 0.17 - 0.022, abs(w) - 0.12)); },
  bat: (x, v) => { const a = abs(x); return min(disc(x, v - 0.26, 0.055, 0.2), a < 0.76 ? max(0.3 + 0.07 * abs(sin(a * 8)) - 0.1 * a - v, v - 0.42 - 0.1 * sin(a * 4)) : 1); },
  antlers: (x, v) => spray(abs(x) - 0.36, v - 0.2, ANTLER, 0.06),
  hands: (x, v) => min(disc(x + 0.62, v + 0.4, 0.13, 0.12), spray(x + 0.62, v + 0.36, HAND, 0.05), disc(x - 0.5, v + 0.62, 0.14, 0.12), spray(-(v + 0.6), 0.5 - x, HAND, 0.05)),
  horus: (x, v) => { const a = abs(x) - 0.45; return min(abs(hypot(a / 0.3, (v - 0.1) / 0.17) - 1) * 0.2 - 0.03, line(a, v, 0.28, 0.1, 0.42, 0.04, 0.03), line(a, v, -0.04, -0.06, -0.08, -0.32, 0.03), line(a, v, 0.08, -0.06, 0.24, -0.26, 0.03), abs(hypot(a - 0.17, v + 0.26) - 0.07) - 0.022); },
  cheeks: spots([-0.58, -0.42, -0.26, 0.26, 0.42, 0.58].map((a) => [a, -0.09 - 0.3 * (abs(a) - 0.42) ** 2, 0.05])),
  tear: (x, v) => min(line(x, v, -0.5, -0.08, -0.53, -0.3, 0.055), tears(x, v)),
  blots: spots([[-0.52, 0.34, 0.09], [-0.2, 0.5, 0.09], [0.04, 0.32, 0.1], [0.3, 0.46, 0.1], [0.6, 0.36, 0.08], [0.55, -0.12, 0.07]]),
  dots: (x, v) => { const j = floor(v / 0.17), p = x / 0.17 + 0.5 * (j & 1), i = floor(p), o = 0.5 + 0.5 * sin(i * 12.9 + j * 78.2); return v < -0.24 ? 1 : hypot((p - i - 0.36 - 0.28 * o) * 0.17, v - (j + 0.64 - 0.28 * o) * 0.17) - 0.034 - 0.024 * o; },
};
