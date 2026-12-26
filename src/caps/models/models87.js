// Sculpts modelled by eye from archive photos, like those in models14.js: the last of the archive, many of them
// mixed bags with a shape for each cap. This set is in models80.js to models89.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, posts, strands } from '../parts.js';
import { face, across, along, traced } from '../art/faces.js';
import { noise } from '../../render/noise.js';
import { C, S } from './models2.js';
import { model, raise, sink } from './models14.js';


const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// Both sculpts here are looked at over their near corner: P runs to the viewer's right, Q away, z up.
const h34Side = (x, y, z) => rect(x, y, 1 - 0.247 * z, 1 - 0.247 * z, 0.14) * 0.96;
/** The two bodies Dwarf Factory casts: a square foot running up into a dome, or a tall key with a small flat top. */
const h34Solid = (x, y, z, square) => {
  if (square) return max(smax(h34Side(x, y, z), z - 1.62, 0.1), -z);
  const k = 6 - 3.8 * smooth(0.3, 1.3, z), r = (abs(x) ** k + abs(y) ** k) ** (1 / k);
  return max(disc(r, max(z - 0.58, 0), 1, 1.14) * 0.92, -z);
};
/** How wide the body still is at height z. */
const h34Wide = (z, square) => (square ? 1 - 0.247 * z : z < 0.58 ? 1 : sqrt(max(0.05, 1 - ((z - 0.58) / 1.14) ** 2)));
/** The spot on the skin s along the two near sides (0 at the corner, -2 and 2 at the far ends) and z up, sunk by `deep`. */
const h34Skin = (s, z, square, deep = 0) => {
  const w = h34Wide(z, square), a = s < 0 ? (s + 1) * w : w, b = s < 0 ? -w : (s - 1) * w;
  let t = 1.1;
  while (t > 0.5 && h34Solid(a * t, b * t, z, square) > -deep) t -= 0.01;
  return [a * t, b * t, z];
};

// --- Dwarf Factory: Gaea's Crown ------------------------------------------------------------------------------
// A big plump succulent sits inside a clear dome or a tall clear key. The outside is overgrown: logs on the left, wavy roots
// round a string of berries on the right, and down the near corner a purple rosette, a heap of berries and a few green leaves.

/** Rows of fat leaves round a middle: how many, turn, reach, lift, pitch, length, width, thickness. The tips can have a color of their own. */
const h34Rows = (...rows) => rows.map(([n, turn, reach, lift, pitch, ...size]) => [n, turn, reach, lift, cos(pitch), sin(pitch), ...size]);
const h34Lotus = h34Rows([8, 0.2, 0.74, -0.08, 0.15, 0.34, 0.2, 0.15], [7, 0.65, 0.52, 0.1, 0.35, 0.33, 0.2, 0.15], [5, 0.2, 0.3, 0.26, 0.6, 0.28, 0.18, 0.15], [3, 0.6, 0.12, 0.42, 1.0, 0.2, 0.15, 0.13]);
const h34Spray = h34Rows([10, 0.2, 0.74, -0.1, 0.12, 0.32, 0.155, 0.12], [8, 0.65, 0.54, 0.08, 0.35, 0.3, 0.155, 0.12], [6, 0.2, 0.33, 0.24, 0.65, 0.26, 0.145, 0.12], [3, 0.6, 0.13, 0.4, 1.0, 0.2, 0.13, 0.12]);
const h34Rose = (P, Q, z, R, rows, m, tip) => {
  // The plant leans towards the viewer.
  const a = P / R, q = (Q * 0.9 + z * 0.436) / R, t = (z * 0.9 - Q * 0.436) / R, far = (hypot(a, q, t) - 1.12) * R;
  if (far > dist()) return;
  if (far > 0.12) { add(far, m); return; }
  const r = hypot(a, q), g = atan2(q, a);
  let d = 9, at = 0;
  for (const [n, turn, reach, lift, cp, sp, len, wide, thick] of rows) {
    const w = (2 * PI) / n, h = g / w - turn, f = (h - round(h)) * w, u = r * cos(f) - reach, v = r * sin(f), k = t - lift, l = u * cp + k * sp, e = egg(l, v, k * cp - u * sp, len, wide, thick);
    if (e < d) { d = e; at = l > len * 0.42 && abs(v) < 0.075 ? 1 : 0; }
  }
  add(d * R * 0.85, at ? tip : m);
};
/** A cluster on the skin: fat leaves [s, z, radius, s, z, how far the tip stands off] or round berries [s, z, radius]. */
const h34Bunch = (square, list) => {
  const v = list.map(([s, z, r, i = s, j = z, up = 0]) => { const [a, b, c] = h34Skin(s, z, square), [d, e, f] = h34Skin(i, j, square), n = hypot(d, e); return [a, b, c, d + (up * d) / n, e + (up * e) / n, f, r]; });
  const c = [0, 1, 2].map((i) => v.reduce((n, e) => n + e[i], 0) / v.length), R = max(...v.map((e) => hypot(e[0] - c[0], e[1] - c[1], e[2] - c[2]) + e[6] + 0.12));
  return { v, c, R };
};
const h34Grow = (x, y, z, { v, c, R }, m) => {
  const far = hypot(x - c[0], y - c[1], z - c[2]) - R;
  if (far > dist()) return;
  if (far > 0.1) { add(far, m); return; }
  let d = 9;
  for (const [a, b, c, i, j, k, r] of v) d = min(d, i === a && j === b && k === c ? hypot(x - a, y - b, z - c) - r : limb(x, y, z, a, b, c, i, j, k, r * 0.8, r));
  add(d, m);
};
const h34Star = (n, turn, from, to, up, r) => Array.from({ length: n }, (_, i) => { const a = ((i + turn) * 2 * PI) / n; return [from * cos(a) * 1.65, 1.07 + from * sin(a), r, to * cos(a) * 1.65, 1.07 + to * sin(a), up]; });
const h34Heap = [[-0.5, 0.62], [-0.4, 0.74], [-0.36, 0.58], [-0.24, 0.84], [-0.24, 0.68], [-0.22, 0.52], [-0.1, 0.78], [-0.1, 0.62], [0.04, 0.86], [0.04, 0.7], [0.03, 0.54], [0.17, 0.77], [0.18, 0.61], [-0.62, 0.7]];
const h34Plants = (square) => ({
  plum: h34Bunch(square, [...h34Star(8, 0.25, 0.15, 0.27, 0.04, 0.075), ...h34Star(4, 0.1, 0.06, 0.12, 0.13, 0.064)].map(([a, b, c, d, e, f]) => [a, b - (square ? 0 : 0.1), c, d, e - (square ? 0 : 0.1), f])),
  heap: h34Bunch(square, h34Heap.map(([s, z], i) => [s, z - (square ? 0 : 0.06), 0.07 + 0.01 * (i % 3)])),
  strand: h34Bunch(square, [[1.02, 0.84], [1.12, 0.76], [1.0, 0.7], [1.12, 0.62], [1.02, 0.55], [1.12, 0.48], [1.04, 0.4]].map(([s, z]) => [s, z, 0.066])),
  bloom: h34Bunch(square, [[0.92, 1.04], [1.06, 1.12], [1.2, 1.18], [0.98, 0.92], [1.12, 1.0], [1.27, 1.06], [1.18, 0.9]].map(([s, z]) => [s, z + (square ? 0.06 : 0), 0.06, s, z + (square ? 0.12 : 0.05), 0.07])),
  finger: h34Bunch(square, [[-1.22, 1.02, 0.2], [-1.05, 1.0, 0.36], [-0.88, 1.0, 0.4], [-0.72, 0.98, 0.26]].map(([s, z, l]) => [s, z + (square ? 0.06 : 0), 0.056, s * 0.98, z + l, 0.04 + (square ? 0 : l * 0.35)])),
});

const h34Gaea = (square) => {
  const plants = h34Plants(square);
  return (x, y, z) => {
    const g = h34Solid(x, y, z, square);
    if (g > 0.32) return g - 0.17;
    begin();
    const P = (x + y) * 0.7071, Q = (y - x) * 0.7071;
    // The shell: hollow above, its edge dips towards the near corner where the resin is clear.
    const edge = square ? z - 1.64 - 0.55 * min(0, Q + 0.42) : z - 1.32 - 0.36 * Q, side = square ? h34Side(x, y, z) : g;
    add(smax(max(g, min(-(side + 0.09), z - 0.86) * 0.9), edge, 0.03), 0);
    const inside = side < -0.05 && z > 0.8;
    if (dist() < 0.12 && z < 1.62) {
      // The far half repeats the near one.
      const f = Q > 0 ? -1 : 1, w = h34Wide(z, square), a = (f * x) / w, b = (f * y) / w, s = a + b, n = noise(x * 3, y * 3, z * 3, 7);
      if (inside) {
        const k = sin((P * 1.2 + z * 0.8 + 1.1 * n) * 21);
        swell(0.025 * k); paint(-1, k > 0.1 ? (n > 0.56 ? 9 : n < 0.36 ? 13 : 1) : 0);
      } else if (s < -0.45 + 0.35 * smooth(0.5, 0.1, z)) {
        // Left: bark that runs along, two logs with rounded ends, a tuft of twigs above them.
        const k = sin((z + 0.1 * sin(s * 3 + 1) + 0.16 * n) * 40), log = min(line(s, z, -2.1, 0.8, -0.72, 0.98, 0.12), line(s, z, -1.75, 0.42, -0.62, 0.56, 0.12));
        swell(0.02 * k); if (k > 0.15) paint(-1, 1);
        raise(log, 0.075, 2, 0.08);
        if (material() === 2 && sin((z - 0.14 * s + 0.05 * n) * 52) < -0.55) paint(-1, 0);
        if (z > 0.95) raise(min(line(s, z, -1.72, 1.0, -1.78, 1.26, 0.06), line(s, z, -1.55, 1.0, -1.5, 1.32, 0.06), line(s, z, -1.37, 1.02, -1.3, 1.22, 0.06)), 0.07, 2, 0.05);
      } else {
        // Right: roots that flow round the berries, one of them thick.
        const e = hypot((s - 1.08) * 1.15, z - 0.62), k = sin((e + 0.22 * n + (s > 1.2 ? 0.1 * sin(z * 9) : 0)) * 36);
        swell(0.025 * k); if (k > 0) paint(-1, 1);
        if (s < 1.1) raise(max(abs(e - 0.42) - 0.09, s - 1.0, z - 1.02), 0.07, 12, 0.07);
        // Leaves: a green rosette low on the corner, two more up on the right.
        if (s < 0.6) { const i = s * 0.8, j = z - 0.33, r = hypot(i, j); raise(r - 0.2 - 0.07 * cos(atan2(j, i) * 5 + 1.2), 0.06, 10, 0.06); if (material() === 10) paint(max(abs(sin(atan2(j, i) * 2.5 + 0.6)) * r - 0.025, r - 0.2), 14); }
        if (s > 1.3) raise(min(disc(s - 1.52, z - 0.98, 0.1, 0.15), disc(s - 1.66, z - 0.78, 0.09, 0.14), disc(s - 1.45, z - 0.74, 0.08, 0.1)), 0.06, 11, 0.05);
      }
    }
    // What stands off the skin, front and back.
    if (g > -0.15 && dist() < 0.35) {
      const f = Q > 0 ? -1 : 1, X = f * x, Y = f * y;
      if (f > 0) { h34Grow(X, Y, z, plants.plum, 7); h34Grow(X, Y, z, plants.finger, 3); if (material() === 3 && z > (square ? 1.28 : 1.18)) paint(-1, 4); }
      h34Grow(X, Y, z, plants.heap, 8); h34Grow(X, Y, z, plants.strand, 15); h34Grow(X, Y, z, plants.bloom, 16);
    }
    // The hollow and the plant in it.
    add(max(side + 0.14, z - 0.92), 6);
    h34Rose(P, Q - 0.02, z - (square ? 1.16 : 1.1), square ? 0.7 : 0.78, square ? h34Spray : h34Lotus, 5, 17);
    // Light on the clear resin: along the right edge of the flat top and down the corner, or in two arcs on the lip of the dome.
    if (z > 1) {
      if (square) add(tube(x, y, z, [0.58, 0.5, 1.62, 0.02, 0.59, -0.5, 1.62, 0.035, 0.63, -0.63, 1.48, 0.03, 0.66, -0.66, 1.38, 0.015]), 18);
      else {
        const w = atan2(Q + 0.1, P);
        if (w > 1.2 && w < 2.9 || w < 0.2 && w > -0.95) add(hypot(g + 0.05, edge) - 0.035, 18);
      }
    }
    return max(dist(), g - 0.13, -z);
  };
};

model('c0adbf21', 'Dwarf Factory', 'Gaea’s Crown', 'body bark log finger fingertip rose pit plum heap moss leaf fern root ivy vein strand bloom tip shine', {
  bark: 'body', log: 'bark', fingertip: 'finger', tip: 'rose', root: 'log', fern: 'leaf', ivy: 'leaf', moss: 'log', strand: 'heap', bloom: 'heap', vein: 'body',
}, h34Gaea(false), {
  step: 0.7, defaults: { pit: '#15161a', shine: '#f2f4f6' },
  shapes: { block: { map: h34Gaea(true), step: 0.7, of: (name, at) => at % 2 === 1 } },
});

// --- Dwarf Factory: The (Qu)acktor --------------------------------------------------------------------------------
// A rubber duck that plays a part, in a painted tub under a clear dome or inside a tall clear key: a caped hero in a red
// blast, a dancer in a grass skirt under a palm, a bather in foam, a young wizard, a one-eyed monster between poker
// chips on a lava field, and a drinker in flames.

/** The capital letters of QUACK!, each a list of strokes in a box 0.13 wide and 0.26 high. */
const h34Letters = [
  [0.03, 0.04, 0.0, 0.13, 0.0, 0.13, 0.04, 0.24, 0.04, 0.24, 0.1, 0.24, 0.1, 0.24, 0.13, 0.13, 0.13, 0.13, 0.1, 0.03, 0.1, 0.03, 0.03, 0.04, 0.08, 0.07, 0.14, -0.02],
  [0, 0.26, 0.01, 0.05, 0.01, 0.05, 0.06, 0, 0.06, 0, 0.12, 0.05, 0.12, 0.05, 0.13, 0.26],
  [0, 0, 0.065, 0.26, 0.065, 0.26, 0.13, 0, 0.03, 0.08, 0.1, 0.08],
  [0.13, 0.22, 0.07, 0.26, 0.07, 0.26, 0.01, 0.17, 0.01, 0.17, 0.02, 0.05, 0.02, 0.05, 0.08, 0, 0.08, 0, 0.13, 0.04],
  [0.01, 0, 0.01, 0.26, 0.12, 0.26, 0.02, 0.12, 0.04, 0.14, 0.13, 0],
  [0.05, 0.11, 0.07, 0.26, 0.04, 0.0, 0.045, 0.01],
];
const h34Strokes = (u, v, list) => { let d = 9; for (let i = 0; i < list.length; i += 4) d = min(d, line(u, v, list[i], list[i + 1], list[i + 2], list[i + 3], 0)); return d; };
/** Cells of a cracked crust: how far a spot is from the nearest crack. */
const h34Crack = (u, v) => {
  const a = floor(u), b = floor(v); let p = 9, q = 9;
  for (let i = a - 1; i < a + 2; i++) for (let j = b - 1; j < b + 2; j++) {
    const h = sin(i * 127.1 + j * 311.7) * 43758.5, k = sin(i * 269.5 + j * 183.3) * 23421.6, d = hypot(u - i - 0.15 - 0.7 * (h - floor(h)), v - j - 0.15 - 0.7 * (k - floor(k)));
    if (d < p) { q = p; p = d; } else if (d < q) q = d;
  }
  return q - p;
};
/** The key of a wizard's or a hero's prop: a frame at (P0, Q0, z0) that faces the viewer, turned by `turn` in its plane. */
const h34Card = (P, Q, z, P0, Q0, z0, turn = 0) => { const a = P - P0, b = (Q - Q0) * 0.72 + (z - z0) * 0.69, c = cos(turn), s = sin(turn); return [a * c + b * s, b * c - a * s, (z - z0) * 0.72 - (Q - Q0) * 0.69]; };

// Materials, the same for all six parts.
const h34Q = { body: 0, upper: 1, rim: 2, mark: 3, mark2: 4, mark3: 5, wall: 6, crest: 7, pit: 8, duck: 9, beak: 10, eye: 11, coat: 12, trim: 13, hat: 14, band: 15, prop: 16, prop2: 17, prop3: 18, prop4: 19, letter: 20, glass: 21, shine: 22, white: 23 };

// What is painted round the tub. s runs along a side from -1 to 1 seen from outside, `side` is 0 in front, then on round to the left; z is up.
const h34Town = [0.3, 0.44, 0.36, 0.5, 0.3, 0.42, 0.52, 0.34, 0.46, 0.38];
const h34Tubs = {
  hero: (s, z, side) => {
    // A night town: lit fronts behind, dark blocks with yellow windows before them, a blue sky with a few stars.
    const i = (s + 1) * 1.99, n = floor(i), k = (n + side * 3) % 10, a = h34Town[k], f = i - n, u = abs(f - 0.36) * 0.5, v = abs(z - a + 0.16);
    if (z < a + 0.08 && f > 0.6 && f < 0.92) paint(-1, h34Q.mark);
    if (z < a && f < 0.74 || z < a - 0.16) paint(-1, 0);
    if (u < 0.1 && u > 0.022 && v < 0.09 && v > 0.02) paint(-1, h34Q.mark2);
    if (z > 0.56 && hypot(s * 5 - round(s * 5) + 0.2 * sin(side + round(s * 5) * 4), (z - 0.68 - 0.08 * sin(round(s * 5) * 7)) * 5) < 0.13) paint(-1, h34Q.white);
  },
  tiki: (s, z, side) => {
    const grain = sin(z * 34 + 2 * sin(s * 3 + side));
    if (grain > 0.86) paint(-1, h34Q.mark3);
    if (side % 2 === 0) {
      // A carved face: slanted eyes, a turquoise nose, a wide red mouth.
      const e = min(disc(s + 0.6, z - 0.56 + 0.15 * s, 0.24, 0.12), disc(s - 0.56, z - 0.5 - 0.1 * s, 0.24, 0.12));
      if (e < 0.05) paint(-1, h34Q.mark3); if (e < 0) paint(-1, h34Q.mark);
      const m = abs(z - 0.18 - 0.05 * s * s) - 0.1; if (abs(s) < 0.86) { if (m < 0) paint(-1, h34Q.mark2); if (abs(z - 0.18 - 0.05 * s * s) < 0.022) paint(-1, h34Q.mark3); }
      paint(poly(s, z, [-0.1, 0.62, 0.1, 0.62, 0.16, 0.34, -0.16, 0.34]), h34Q.prop4);
    } else {
      // A turquoise line that climbs in steps, square curls in yellow and red.
      paint(h34Strokes(s, z, [-0.82, 0, -0.82, 0.38, -0.82, 0.38, -0.5, 0.46, -0.5, 0.46, -0.5, 0.76, -0.5, 0.76, 0.1, 0.76]) - 0.05, h34Q.prop4);
      paint(h34Strokes(s, z, [-0.6, 0.12, -0.6, 0.32, -0.6, 0.32, -0.3, 0.32, -0.3, 0.32, -0.3, 0.16, -0.3, 0.16, -0.06, 0.16, -0.06, 0.16, -0.06, 0.34]) - 0.035, h34Q.mark);
      paint(h34Strokes(s, z, [-0.32, 0.6, 0.1, 0.6, 0.1, 0.6, 0.1, 0.44, -0.32, 0.6, -0.32, 0.46, -0.32, 0.46, -0.12, 0.46, 0.3, 0.7, 0.3, 0.2, 0.3, 0.2, 0.7, 0.2, 0.7, 0.2, 0.7, 0.56, 0.7, 0.56, 0.5, 0.56, 0.5, 0.56, 0.5, 0.38]) - 0.035, h34Q.mark2);
    }
  },
  tub: (s, z, side) => {
    // Thin brown lines over a fading yellow: hoops and staves.
    const w = 0.02 * sin(s * 4 + side);
    if (min(abs(z - 0.52 - w), abs(z - 0.36 + w)) < 0.018 || abs(abs(s) - 0.42 - 0.03 * z) < 0.03) paint(-1, h34Q.mark);
  },
  wizard: (s, z, side) => {
    // A striped scarf for a rim, a parchment ribbon with two words across the front, its tail round the corner.
    if (z > 0.6) { if (sin((s + side * 2) * 7.85) > 0) paint(-1, h34Q.mark); } else if (z > 0.565) paint(-1, h34Q.mark3);
    if (z < 0.07) paint(-1, h34Q.mark);
    if (side % 2 === 0) {
      const v = z - 0.33 + 0.1 * s + 0.05 * sin(s * 5), b = max(abs(v) - 0.14, abs(s - 0.02) - 0.86);
      if (b < 0.03) paint(-1, h34Q.mark3); if (b < 0) paint(-1, h34Q.mark2);
      // Two words as wavy strokes, tall letters at the start and end of each.
      const t = abs(s + 0.02) < 0.05 ? 9 : abs(v - 0.045 * sin(s * 42)) - 0.022, tall = [-0.72, -0.12, 0.1, 0.72].some((c) => abs(s - c) < 0.026) && abs(v) < 0.09;
      if (abs(s) < 0.74 && (t < 0 || tall)) paint(-1, h34Q.eye);
    } else {
      const v = z - 0.2 - 0.06 * sin(s * 6), b = max(abs(v) - 0.09, -1 - s, s + 0.36 + 0.5 * (0.09 - abs(v)));
      if (b < 0.03) paint(-1, h34Q.mark3); if (b < 0) paint(-1, h34Q.mark2);
    }
  },
  lava: (s, z, side) => {
    const c = h34Crack((s + side * 2) * 2.3 + 0.4 * sin(z * 9), z * 3.1 + 0.3 * sin(s * 6));
    if (c < 0.16 + 0.2 * smooth(0.45, 0.8, z)) { paint(-1, c < 0.08 || z > 0.6 ? h34Q.mark : h34Q.mark2); swell(0.012); }
  },
  fire: () => {},
};

/** The rubber duck, head up, in its own measure: front is -b. */
const h34Duck = (a, b, c, k) => {
  const part = (d, m) => add(d * k, m), soft = (d, r, m) => melt(d * k, r * k, m), aa = abs(a);
  part(egg(a, b - 0.02, c + 0.02, 0.45, 0.5, 0.35), 9);
  soft(limb(a, b, c, 0, 0.44, 0.08, 0.04, 0.64, 0.24, 0.14, 0.05), 0.1, 9);
  soft(egg(aa - 0.38, b - 0.12, c - 0.02, 0.1, 0.28, 0.17), 0.04, 9);
  soft(egg(a, b + 0.03, c - 0.53, 0.345, 0.33, 0.285), 0.06, 9);
};
const h34Bill = (a, b, c, k) => {
  add(egg(a, b + 0.39, c - 0.48 + 0.25 * a * a + 0.25 * (b + 0.39), 0.17, 0.15, 0.055) * k, 10);
  add(egg(a, b + 0.38, c - 0.425, 0.1, 0.1, 0.045) * k, 10);
};
const h34Eyes = (a, b, c) => { if (dist() < 0.05 && b < -0.1) paint(hypot(abs(a) - 0.18, (c - 0.6) * 0.9) - 0.048, 11); };

// The scenes. a, b, c: the duck's own measure (k times life); P, Q, z: the key's.
const h34Scenes = {
  hero: (P, Q, z, a, b, c, k, square) => {
    // Blue suit with the shield on its chest, a red cape behind, a curl on the forehead.
    h34Duck(a, b, c, k); if (material() === 9 && c < 0.27) paint(-1, 12);
    h34Eyes(a, b, c); h34Bill(a, b, c, k);
    if (dist() < 0.05) {
      if (b < 0 && c < 0.27) { const s = max(abs(a) * 0.8 + abs(c - 0.14) * 0.75 - 0.2, c - 0.22); if (s < 0) paint(-1, 13); if (s < -0.045) paint(-1, 14); if (s < -0.045 && abs(hypot(a, c - 0.14) - 0.045) < 0.024) paint(-1, 13); }
      if (b < -0.2 && c > 0.66 && abs(hypot(a, c - 0.735) - 0.045) < 0.024 && !(a > 0.01 && abs(c - 0.735) < 0.02)) paint(-1, 11);
    }
    add(smax(egg(a, b - 0.24, c - 0.1, 0.5, 0.36, 0.38), 0.06 - b, 0.05) * k, 14);
    // Flames that shoot up round it.
    const y = square ? 0 : 0.04;
    if (dist() > 0.02 && hypot(P, Q) > 0.4) for (const [p, q, h, r] of [[-0.18, 0.62, 1.5, 0.11], [0.3, 0.62, 1.44, 0.1], [0.64, 0.3, 1.2, 0.12], [0.8, 0.02, 1.08, 0.1], [-0.8, 0.02, 1.12, 0.1], [-0.6, -0.34, 1.0, 0.11], [0.58, -0.38, 0.98, 0.11]]) {
      melt(limb(P, Q, z, p * 0.86, q * 0.8, 0.72, p * 1.04, q, h + y, 0.17, r * 0.6), 0.06, 6);
      if (material() === 6 && z > h - 0.1 && hypot(P - p, Q - q) < 0.24) paint(-1, 7);
    }
    // A yellow burst with two exclamation marks, and the noise it makes.
    const [u, v, n] = h34Card(P, Q, z, square ? -0.46 : -0.56, square ? 0.16 : 0.32, square ? 1.5 : 1.4, 0.05);
    if (abs(n) < 0.2 && hypot(u, v) < 0.4) {
      const e = hypot(u, v) - 0.225 - 0.028 * cos(atan2(v, u) * 8);
      add(smax(e - 0.022, abs(n) - 0.03, 0.02), 11); add(smax(e, abs(n) - 0.05, 0.02), 20);
      if (material() === 20 && n > 0) { if (abs(abs(u) - 0.07) < 0.03 && (v > -0.03 || v < -0.075) && abs(v) < 0.14) paint(-1, 11); }
    }
    const o = square ? 0.95 : 1, R = Q + (square ? 0.73 : 0.78), [i, j, m] = h34Card((P * 0.966 - R * 0.259) / o, (R * 0.966 + P * 0.259) / o, z / o, -0.6, 0, 0.82 / o);
    if (abs(m) < 0.2 && j > -0.1 && j < 0.4 && i > -0.1 && i < 1.2) {
      const q = clamp(floor((i + 0.025) / 0.185), 0, 5), d = h34Strokes(i - q * 0.185, j, h34Letters[q]);
      add(max(d - 0.06, abs(m) - 0.03) * o, 11); add(max(d - 0.03, abs(m) - 0.05) * o, 20);
    }
  },
  tiki: (P, Q, z, a, b, c, k, square) => {
    // A ruffled grass skirt up to the chest, two red shells above it, a blossom behind the ear.
    h34Duck(a, b, c, k); h34Eyes(a, b, c); h34Bill(a, b, c, k);
    const r = hypot(a, b), t = atan2(b, a), ruff = sin(t * 22 + 3 * sin(c * 9));
    add(smax(r - 0.6 + 0.42 * (c + 0.12) - 0.025 * ruff, abs(c + 0.04) - 0.2, 0.06) * k * 0.8, 12);
    if (material() === 12 && dist() < 0.05 && (ruff < -0.55 || c < -0.2 + 0.03 * ruff)) paint(-1, 13);
    add(egg(abs(a) - 0.14, b + 0.42, c - 0.22, 0.125, 0.1, 0.1) * k, 14);
    const f = hypot(a + 0.27, c - 0.72), w = atan2(c - 0.72, a + 0.27);
    if (f < 0.3) { add(max(f - 0.1 - 0.03 * cos(w * 5), abs(b + 0.2) - 0.05) * k, 23); add(ball(a + 0.27, b + 0.26, c - 0.72, 0.04) * k, 14); }
    // A ring of brown beads round its foot; the palm behind.
    const R = 0.66, n = 18, g = atan2(Q + 0.06, P), h = ((round((g / (2 * PI)) * n) / n) * 2 * PI);
    add(ball(P - R * cos(h), Q + 0.06 - R * sin(h), z - 0.72, 0.1), 15);
    const pz = square ? 1.5 : 1.36, pq = square ? 0.32 : 0.5, big = square ? 0.86 : 1;
    add(limb(P, Q, z, 0.1, 0.62, 0.6, 0, pq, pz, 0.1, 0.07), 15);
    const [u, v, m] = h34Card(P / big, Q / big, z / big, 0, pq / big, pz / big), l = hypot(u, v), o = atan2(v, u) + 0.3, s = (2 * PI) / 7, e = o - s * round(o / s);
    if (l < 0.7 && abs(m) < 0.4) { const i = l * cos(e), j = l * sin(e); add(egg(i - 0.24, j, m + 0.55 * i * i - 0.05, 0.27, 0.115, 0.07) * big, 16); if (material() === 16 && abs(j) < 0.022 && i > 0.06) paint(-1, 17); }
    // Drums and coconuts at either side, a splash of water on the left.
    add(limb(P, Q, z, -0.62, 0.32, 0.6, -0.62, 0.32, 1.12, 0.17, 0.15), 15); if (material() === 15 && P < -0.4 && Q > 0.1 && z > 1.18) paint(-1, 18);
    add(limb(P, Q, z, 0.72, 0.12, 0.6, 0.72, 0.12, 0.94, 0.18, 0.2), 18); add(ball(P - 0.7, Q - 0.1, z - 1.16, 0.13), 23); add(ball(P - 0.56, Q - 0.28, z - 1.26, 0.11), 23);
    if (material() === 18 && sin(z * 40) > 0.3) paint(-1, 15);
    add(egg(P + 0.8, Q + 0.16, z - 0.72, 0.13, 0.3, 0.17) - 0.02 * sin(z * 30 + Q * 10), 19); if (material() === 19 && sin(z * 22 + Q * 14) > 0.4) paint(-1, 23);
  },
  tub: (P, Q, z, a, b, c, k, square) => {
    // A towel wound round the head and tied under the bill, a parasol, foam everywhere.
    h34Duck(a, b, c, k); h34Eyes(a, b, c); h34Bill(a, b, c, k);
    add(smax(egg(a, b + 0.01, c - 0.55, 0.39, 0.37, 0.32), min(0.74 - c - 0.2 * a * a, 0.02 - b), 0.05) * k, 14);
    add(hypot(hypot(a, (c - 0.6) * 1.5) - 0.31, b + 0.24 - 0.5 * a * a) * k - 0.035 * k, 15);
    if (material() === 14 && dist() < 0.04 && sin(a * 9 + c * 16) > 0.75) paint(-1, 15);
    const [u, v, n] = h34Card(P, Q, z, square ? 0.66 : 0.72, square ? 0.14 : 0.16, square ? 1.2 : 1.16, -0.35), l = hypot(u, v);
    if (l < 0.5 && abs(n) < 0.4) {
      const t = atan2(v, u), s = PI / 4, f = t - s * round(t / s), rib = l * abs(sin(f)), e = l * (1 + 0.1 * (1 - abs(f) / (s / 2)));
      add(smax(e - 0.3, abs(n + 0.9 * l * l - 0.04) - 0.03, 0.02), 16);
      if (material() === 16) { const q = ((round((t + s / 2) / s) % 3) + 3) % 3; paint(-1, 16 + q); if (rib < 0.016 || l < 0.035) paint(-1, 11); }
    }
    add(limb(P, Q, z, 0.7, 0.16, 1.2, 0.6, 0.1, 0.7, 0.025, 0.025), 11);
    h34Foam(P, Q, z, square);
  },
  wizard: (P, Q, z, a, b, c, k, square) => {
    // Round glasses, a heavy brown hat that leans back, a striped scarf, a black gown, a broom; a gold ball with wings floats by.
    h34Duck(a, b, c, k); if (material() === 9 && c < 0.12) paint(-1, 12);
    h34Eyes(a, b, c); h34Bill(a, b, c, k);
    if (dist() < 0.05 && b < -0.05 && material() === 9) { const g = hypot(abs(a) - 0.145, c - 0.59); paint(min(abs(g - 0.095) - 0.025, max(abs(a) - 0.06, abs(c - 0.61) - 0.024)), 11); }
    const s = hypot(hypot(a, b + 0.03) - 0.3, c - 0.2) - 0.1; add(s * k, 13); if (material() === 13 && sin(atan2(b, a) * 6 + 1) > 0) paint(-1, 14);
    if (dist() < 0.04 && b < -0.2 && max(abs(a + 0.03 - 0.4 * (c - 0.77)), abs(c - 0.77) - 0.05) < 0.02) paint(-1, 11);
    const brim = hypot(max(hypot(a, (b - 0.14) * 0.94) - 0.3, 0), c - 0.87 + 0.35 * b) - 0.045;
    const hat = min(brim, limb(a, b, c, 0, 0.16, 0.76, 0.04, 0.3, 0.92, 0.29, 0.19), limb(a, b, c, 0.04, 0.3, 0.92, 0.24, 0.5, 1.0, 0.18, 0.06));
    add((hat - 0.02 * sin(c * 24 + a * 9)) * k * 0.85, 15); if (material() === 15 && dist() < 0.05 && sin(c * 24 + a * 9) < -0.35) paint(-1, 19);
    add(tube(P, Q, z, [-0.02, -0.52, 0.86, 0.05, -0.02, -0.66, 0.76, 0.05, -0.02, -0.7, 0.72, 0.07]), 16);
    add(egg(P + 0.24, Q + 0.42, z - 0.92, 0.06, 0.05, 0.12), 23);
    const X = P + 0.64, Y = Q - 0.02, Z = z - 1.24;
    add(ball(X, Y, Z, 0.11), 17); add(min(egg((X - 0.2) * 0.8 - (Z - 0.12) * 0.6, Y, (Z - 0.12) * 0.8 + (X - 0.2) * 0.6, 0.19, 0.04, 0.06), egg((X + 0.12) * 0.7 + (Z - 0.18) * 0.7, Y, (Z - 0.18) * 0.7 - (X + 0.12) * 0.7, 0.17, 0.04, 0.055)), 18);
  },
  lava: (P, Q, z, a, b, c, k, square) => {
    // One big eye in the middle of a green head; a poker chip on either side.
    h34Duck(a, b, c, k); h34Bill(a, b, c + 0.03, k);
    add(ball(a, b + 0.24, c - 0.64, 0.165) * k, 23); if (material() === 23) { paint(hypot(a, c - 0.665) - 0.095, 11); paint(hypot(a + 0.045, c - 0.71) - 0.03, 23); }
    for (const [p, q, h, m, t] of square ? [[-0.56, -0.24, 1.18, 16, 0], [-0.62, -0.38, 0.98, 16, 0.4], [0.5, 0.2, 1.24, 17, 0], [0.7, 0.02, 1.1, 17, 0.4]] : [[-0.66, -0.3, 1.02, 16, 0], [0.74, 0.04, 1.2, 17, 0.3]]) {
      const [u, v, n] = h34Card(P, Q, z, p, q, h), r = hypot(u, v), R = square ? 0.19 : 0.245;
      add(smax(r - R, abs(n) - 0.05, 0.03), 23);
      if (material() === 23 && abs(n) < 0.08 && r < R + 0.02) { if (r < R * 0.62) paint(-1, m); else if (r > R * 0.72 && cos(atan2(v, u) * 8 + t) > 0.35) paint(-1, 18); }
    }
    // Ripples before the duck.
    const w = 0.05 * sin(P * 9 + 1) + 0.03 * sin(P * 17); add(smax(max(abs(Q + 0.62 + w) - 0.05, z - 0.86 - 0.5 * w), abs(P) - 0.42, 0.05), 7);
  },
  fire: (P, Q, z, a, b, c, k) => {
    // A white cup on its head like a hat, a black fan with grey ribs at its side, a gold star in the flames.
    h34Duck(a, b, c, k); h34Eyes(a, b, c); h34Bill(a, b, c, k);
    add(smax(hypot(a, b + 0.06) - 0.125 - 0.12 * (c - 0.86), abs(c - 0.88) - 0.09, 0.03) * k, 14); if (material() === 14 && c > 0.95 && hypot(a, b + 0.06) < 0.1) paint(-1, 15);
    const [u, v, n] = h34Card(P, Q, z, 0.4, -0.12, 1.02), l = hypot(u, v), t = atan2(v, u);
    if (l < 0.6 && abs(n) < 0.3) { const f = max(l - 0.46, 0.05 - l, abs(t - 0.62) - 0.72, abs(n - 0.03 * sin(t * 18)) - 0.03) * 0.8; add(f, 16); if (material() === 16 && (abs(sin((t - 0.62) * 6.5)) < 0.16 || abs(l - 0.4) < 0.02)) paint(-1, 17); }
    const [i, j, m] = h34Card(P, Q, z, -0.4, -0.52, 0.9, 0.2), e = hypot(i, j);
    if (e < 0.3) add(max(e - 0.075 - 0.035 * cos(atan2(j, i) * 5), abs(m) - 0.04), 18);
    // Tongues of fire along the near rim.
    if (Q < -0.2 && z < 1.15) { const t = 0.05 * sin(P * 15 + 3 * sin(Q * 7)); add(smax(max(egg(P, Q + 0.56, z - 0.66 - t, 0.62, 0.4, 0.18), -9), abs(P) + 0.9 * Q - 0.6, 0.05) * 0.8, 6); if (material() === 6 && dist() < 0.04 && t < -0.036) paint(-1, 7); }
  },
};
// Foam: heaps of bubbles behind the bather and along the near rim, one of them with a finger of bubbles.
const h34Suds = [[-0.72, 0.1, 1.08, 0.2], [-0.62, 0.38, 1.2, 0.2], [-0.36, 0.56, 1.34, 0.19], [-0.08, 0.64, 1.42, 0.17], [0.2, 0.62, 1.4, 0.17], [0.46, 0.5, 1.3, 0.16], [-0.84, -0.16, 0.94, 0.17], [0.82, -0.12, 0.84, 0.17], [-0.5, -0.44, 0.84, 0.15], [-0.3, -0.62, 0.84, 0.17], [-0.06, -0.72, 0.84, 0.15], [0.12, -0.84, 0.78, 0.13], [0.3, -0.62, 0.84, 0.16], [0.5, -0.46, 0.86, 0.17], [0.36, -0.56, 1.0, 0.12], [0.44, -0.54, 1.12, 0.09], [-0.12, -0.58, 0.96, 0.12], [0.66, -0.3, 0.86, 0.14]];
const h34Foam = (P, Q, z, square) => { const k = square ? 0.76 : 1; let d = 9; for (const [a, b, c, r] of h34Suds) d = min(d, hypot(P - a * k, Q - b * k, z - c) - r * (square ? 0.86 : 1)); melt(d, 0.03, 6); if (material() === 6 && dist() < 0.04 && noise(P * 4, Q * 4, z * 4, 3) > 0.58) paint(-1, 7); };

const h34Quack = (role, square) => {
  const tub = h34Tubs[role], scene = h34Scenes[role], k = square ? 0.84 : 1, hood = !square || role !== 'tiki' && role !== 'tub', lined = role === 'lava' || role === 'tub';
  return (x, y, z) => {
    const g = h34Solid(x, y, z, square);
    if (g > 0.3) return g - 0.12;
    begin();
    const P = (x + y) * 0.7071, Q = (y - x) * 0.7071;
    // The painted tub.
    const w = 1.0 - 0.13 * z, o = rect(x, y, w, w, square ? 0.17 : 0.34), H = role === 'lava' ? 0.8 + 0.03 * sin(P * 9) + 0.02 * sin(Q * 13) : 0.8;
    add(smax(o, z - H, 0.09), role === 'hero' || role === 'fire' ? 1 : 0);
    carve(max(o + 0.13, 0.68 - z), 0.05, 8);
    if (dist() < 0.05 && material() !== 8) {
      if (z > H - 0.05) paint(-1, 2);
      if (o > -0.06) { const f = abs(y) > abs(x) ? (y < 0 ? 0 : 2) : x < 0 ? 3 : 1; tub((f === 0 ? x : f === 1 ? y : f === 2 ? -x : -y) / w, z, f); }
    }
    if (z > 0.4) {
      // What rears up behind the duck like a hood, open towards the viewer.
      if (hood) {
        const f = square ? egg(P, Q, z - 0.72, 0.8, 0.8, 0.84) : max(g + 0.03, o + 0.09), t = atan2(P, Q), n = f < 0.12 ? noise(x * 3, y * 3, z * 3, 5) : 0.5;
        const fold = role === 'lava' ? sin(t * 5 + z * 3) * 0.3 : sin(t * 13 + 5 * n + z * 4), top = square ? z - 0.98 - 0.52 * Q : z - 1.14 - 0.46 * Q;
        add(smax(max(f + 0.02 * fold, -(f + 0.13 + 0.02 * fold)), top + 0.05 * fold, 0.06), 6);
        if (material() === 6 && dist() < 0.05) { if (lined && f < -0.09) paint(-1, 8); else if ((role !== 'fire' && top > (role === 'lava' ? -0.1 : -0.035)) || fold > 0.74) paint(-1, 7); }
        // Two arcs of light where the dome bends.
        if (!square && role !== 'tiki') { const w = atan2(Q + 0.1, P); if (w > (role === 'hero' ? 1.2 : 1.4) && w < (role === 'hero' ? 2.1 : 2.9) || abs(w + 0.1) < 0.4) add(hypot(f + 0.065, top) - 0.03, 22); }
      }
      const p = P - 0.02, q = Q - (square ? 0.12 : 0.1), c = (z - (square ? 0.86 : 0.82)) / k;
      scene(P, Q, z, (p * 0.955 - q * 0.296) / k, (q * 0.955 + p * 0.296) / k, c, k, square);
      if (square) {
        // Nothing breaks through the glass.
        carve(max(-(h34Side(x, y, z) + 0.06), 0.8 - z, -0.2 - Q), 0.01);
        // The clear key: its two far walls, cut open towards the viewer, with a bright edge.
        const side = h34Side(x, y, z), cut = (z - 1.5) * 0.5 - Q * 0.866;
        add(max(g, -side - 0.05, cut, 0.72 - z), 21);
        if (material() === 21 && side < -0.02 && z > 0.9 && z < 1.4 && (y > 0.4 ? abs(x - 0.1) < 0.4 : abs(y - 0.1) < 0.3)) paint(-1, 5);
        add(max(hypot(side + 0.025, cut) - 0.026, 0.78 - z), 22);
      }
    }
    return max(dist(), g - 0.14, -z);
  };
};
const h34Cast = ['hero', 'tiki', 'tub', 'wizard', 'lava', 'fire'];

model('dbab41cb', 'Dwarf Factory', 'The (Qu)acktor', 'body upper rim mark mark2 mark3 wall crest pit duck beak eye coat trim hat band prop prop2 prop3 prop4 letter glass shine white', {
  upper: 'body', rim: 'upper', mark2: 'mark', mark3: 'mark', crest: 'wall', coat: 'duck', trim: 'coat', hat: 'duck', band: 'hat', prop2: 'prop', prop3: 'prop', prop4: 'prop', letter: 'beak', pit: 'wall',
}, h34Quack('hero', false), {
  step: 0.7, defaults: { eye: '#1b181c', white: '#f0eeea', shine: '#eef0f2', glass: '#8c8480' },
  shapes: Object.fromEntries(h34Cast.flatMap((r, i) => [...(i ? [[r, { map: h34Quack(r, false), step: 0.6, of: (name, at) => at === 2 * i }]] : []), [`${r}block`, { map: h34Quack(r, true), step: i ? 0.6 : 0.7, of: (name, at) => at === 2 * i + 1 }]])),
});

// --- Dwarf Factory: The Simpsons -----------------------------------------------------------------------------
// Five plain keys that quote the family by their hair: the boy's flat top of small points, the father's two hairs and zigzag,
// the star points of the two girls (the baby with a bow on her brow) and the mother's tall blue curls. No faces on them.

/** The key body, lower at the front than at the back. */
const h35Key = (x, y, z, top, front, back) => { const h = (front + back) / 2 + ((back - front) / 2) * clamp(y / 0.75, -1, 1); return cap(x, y, z, top, 0.1, 0, h); };

/** Blunt points melted onto a low body: x, y, tip height, thickness. */
const h35Points = (list) => {
  const pts = list.map(([a, b, h, r = 0.32]) => [a * 0.8, b * 0.8, h - 0.55, a * 0.95, b * 0.95, h - 0.13, r]);
  return (x, y, z, k) => { for (const [a, b, c, p, q, h, r] of pts) melt(limb(x, y, z, a, b, c, p, q, h, r, 0.11), k, 0); };
};
const h35Lisa = h35Points([
  [-0.78, 0.8, 1.12], [0, 0.82, 1.5, 0.36], [0.74, 0.62, 1.42, 0.34], [0.86, -0.12, 1.12], [0.84, -0.82, 0.78], [0.02, -0.86, 0.74], [-0.82, -0.8, 0.84], [-0.84, 0, 0.96],
  [-0.2, 0.34, 1.26], [0.42, 0.12, 1.16], [-0.46, -0.14, 1.08, 0.28], [-0.02, -0.38, 1.0, 0.27], [0.48, -0.44, 0.96, 0.27],
]);
const h35Maggie = h35Points([
  [-0.82, 0.82, 0.8], [-0.62, 0.36, 1.12], [0, 0.76, 1.52, 0.36], [0.72, 0.3, 1.44, 0.36], [0.8, 0.82, 1.1], [-0.16, 0.08, 1.4, 0.36],
  [-0.8, -0.66, 1.26, 0.36], [0.06, -0.7, 1.44, 0.38], [0.8, -0.78, 1.32, 0.34],
]);
// Curls: rings of balls from the foot to the crown, each ring turned a little against the one below.
const h35Curls = [[0.12, 0.98, 15], [0.4, 0.94, 14], [0.68, 0.89, 13], [0.96, 0.8, 12], [1.21, 0.66, 10], [1.43, 0.46, 7], [1.57, 0.2, 4]].map(([h, r, n], i) => [h, r, (2 * PI) / n, i * 0.31, n]);

const h35Bart = (x, y, z) => {
  begin();
  // Rows of small points; those on the edge stand up like a fence.
  const h = 1.12 + 0.17 * clamp(y / 0.7, -1, 1), w = 1 - 0.3 * clamp(z / 1.1, 0, 1.2), side = rect(x, y - 0.03 * z, w, w, 0.16) * 0.96;
  if (side > 0.3 || z > h + 0.4) return max(side, z - h - 0.2, -z);
  const s = 0.27, r = round(y / (s * 0.866)), o = (r & 1) * s * 0.5, a = x - o - s * round((x - o) / s), b = y - r * s * 0.866, e = 1 - min(1, hypot(a, b) / (s * 0.56));
  const u = abs(x) > abs(y) ? y : x, f = 1 - abs(u / 0.27 - round(u / 0.27)) * 2, t = smooth(-0.15, -0.03, side);
  add(smax(side, (z - h + 0.1 - 0.13 * e * (1 - t) - t * (0.02 + 0.19 * f)) * 0.66, 0.05), 0);
  return max(dist(), -z);
};
const h35Homer = (x, y, z) => {
  begin();
  const w = 1 - 0.2 * clamp(z / 1.2), d = smax(rect(x, y, w, w, 0.24 + 0.2 * clamp(z)), (hypot(x / 1.42, y / 1.42, max(z, 0) / 1.62) - 1) * 1.3, 0.3);
  add(d, 0);
  if (d > 0.2) return max(d - 0.1, -z);
  // The zigzag round the head, open at the back.
  if (z < 1 && z > 0.1 && !(abs(x) < 0.5 && y > 0)) {
    const t = abs(y) > abs(x) ? x : y, u = (t / max(abs(x), abs(y), 0.01)) * 3, f = abs(u - 2 * round(u / 2)), v = z - 0.3 - 0.38 * f;
    add(hypot(v * 0.56, d) - 0.058, 1);
  }
  // Two hairs from side to side over the crown.
  if (z > 0.9) for (const c of [-0.18, 0.26]) add(hypot(max(abs(y - c), abs(x + 0.02) - 0.55), d * 0.9) - 0.065, 1);
  return max(dist(), -z);
};
const h35Dice = (a, b, c) => { const v = sin(a * 12.9898 + b * 78.233 + c * 37.719) * 43758.5453; return v - floor(v); };
const h35Marge = (x, y, z) => {
  begin();
  const f = clamp(z / 1.7), w = 0.95 - 0.16 * f;
  add(smax(rect(x, y, w - 0.08, w - 0.08, 0.3 + 0.3 * f), (hypot(x / 1.1, y / 1.1, max(z, 0) / 1.62) - 1) * 1.1, 0.2), 0);
  if (dist() > 0.4) return max(dist() - 0.24, -z);
  const a = atan2(y, x);
  for (const [h, r, s, o, n] of h35Curls) {
    if (abs(z - h) > 0.38) continue;
    const i = round((a - o) / s);
    for (let j = i - 1; j <= i + 1; j++) {
      const J = ((j % n) + n) % n, g = h35Dice(J, n, 1), b = (j + 0.4 * (g - 0.5)) * s + o, c = cos(b), e = sin(b), k = (r * 0.92) / (c ** 4 + e ** 4) ** (0.25 * (1 - 0.8 * f));
      melt(ball(x - k * c, y - k * e, z - h - 0.14 * (h35Dice(J, n, 2) - 0.5), 0.185 + 0.045 * h35Dice(J, n, 3)), 0.025, 0);
    }
  }
  return max(dist(), -z);
};
model('97ad2cb3', 'Dwarf Factory', 'The Simpsons', 'body line bow', { line: 'body', bow: 'body' }, h35Bart, {
  step: 0.7,
  shapes: {
    homer: { map: h35Homer, step: 0.7, of: (name, at) => at === 1 },
    // Star points all over, lowest at the front.
    lisa: { map: (x, y, z) => { begin(); add(h35Key(x, y, z, 0.86, 0.5, 0.86), 0); if (dist() < 1.3) h35Lisa(x, y, z, 0.16); return max(smax(dist(), rect(x, y, 1.0 - 0.1 * z, 1.0 - 0.1 * z, 0.14), 0.06), -z); }, step: 0.7, of: (name, at) => at === 2 },
    // Fewer and larger points, standing high over the brow, and a bow in front.
    maggie: {
      map: (x, y, z) => {
        begin(); add(h35Key(x, y, z, 0.86, 0.96, 0.6), 0);
        if (dist() < 1.3) h35Maggie(x, y, z, 0.16);
        const body = smax(dist(), rect(x, y, 1.0 - 0.1 * z, 1.0 - 0.1 * z, 0.14), 0.06);
        begin(); add(body, 0);
        if (y < -0.7) {
          const u = x - 0.24, v = z - 0.8 - 0.12 * u, n = -y - 0.93, au = abs(u);
          add(smax(max(au - 0.32, abs(v) - 0.06 - 0.42 * au), abs(n) - 0.1, 0.05) + 0.03 * smooth(0.05, 0, abs(abs(v) - 0.25 * au)), 2);
          add(egg(u, v, n - 0.03, 0.09, 0.1, 0.12), 2);
        }
        return max(dist(), -z);
      },
      step: 0.7, of: (name, at) => at === 3,
    },
    // Tall hair of round curls from top to foot.
    marge: { map: h35Marge, step: 0.7, of: (name, at) => at === 4 },
  },
});

// --- Dwarf Factory: Gnarly Drakon 2022 -----------------------------------------------------------------------
// A bony dragon curled up in a cave under clear resin: a ribbed back bent over at the top, two scalloped wings, a horned skull
// turned down to the left, the tail round the right side, white shell coils and pebbles by its feet. Rock runs round the foot in bands.
// Once under a round dome (DOM), once in a tall square key (SA). Positions are those of the photo, taken over the front corner.

const h35Dome = (x, y, z) => smax(rect(x, y, 1 - 0.04 * z, 1 - 0.04 * z, 0.3), (hypot(x / 1.35, y / 1.35, z / 1.45) - 1) * 1.33, 0.14);
const h35Tall = (x, y, z) => cap(x, y, z, 0.68, 0.1, 0.06, 1.42);
/** Photo place of a point, looking the way things are pushed out towards the glass. */
const h35Spot = (x, y, z) => { const t = z - 0.8, a = x - 0.403 * t, b = y + 0.59 * t; return [125 + 40.3 * (a + b), 113.4 - 33.9 * (b - a)]; };
/** Lets things seen at photo places [px, py, radius, …] float just under the glass of a shape. */
const h35Float = (shape, k, list, sunk) => {
  const out = [];
  for (let i = 0; i < list.length; i += 3) {
    const p = (122 + (list[i] - 122) * k - 125) / 40.3, q = (113.4 - 120 - (list[i + 1] - 120) * k) / 33.9, a = (p - q) / 2, b = (p + q) / 2, r = (list[i + 2] / 57) * k;
    let t = 1.6; while (t > -0.6 && shape(a + 0.403 * t, b - 0.59 * t, 0.8 + t) > -r * sunk) t -= 0.01;
    out.push(a + 0.403 * t, b - 0.59 * t, 0.8 + t, r);
  }
  return out;
};
let h35Run = 0;
/** Distance to a run of round pieces, and how far along it the nearest spot lies. */
const h35Reach = (x, y, z, l) => {
  let best = 9, far = 0;
  for (let i = 0; i + 4 < l.length; i += 4) {
    const a = l[i + 4] - l[i], b = l[i + 5] - l[i + 1], c = l[i + 6] - l[i + 2], q = a * a + b * b + c * c, t = clamp(((x - l[i]) * a + (y - l[i + 1]) * b + (z - l[i + 2]) * c) / q);
    const d = hypot(x - l[i] - a * t, y - l[i + 1] - b * t, z - l[i + 2] - c * t) - l[i + 3] - (l[i + 7] - l[i + 3]) * t, s = sqrt(q);
    if (d < best) { best = d; h35Run = far + s * t; }
    far += s;
  }
  return best;
};
const h35Drakon = (shape, k, glass, tall) => {
  const pin = (l, sunk = 0.8) => h35Float(shape, k, l, sunk), flat = (l) => l.map((v, i) => (i % 2 ? 120 + (v - 120) * k : 122 + (v - 122) * k));
  const back = pin([136, 118, 6, 134, 104, 8, 128, 90, 9.5, 119, 77, 10, 113, 66, 9, 124, 58, 8, 140, 59, 6.5], 1);
  const spine = pin([140, 116, 2, 137, 100, 2.2, 131, 86, 2.4, 123, 74, 2.4, 116, 64, 2.2, 124, 55, 2], 0.1);
  const tail = pin([140, 59, 6, 158, 66, 6, 172, 84, 6.5, 175, 104, 7, 169, 122, 7, 155, 134, 6, 136, 137, 4]);
  const skull = pin([102, 129, 4, 111, 124, 6.5, 123, 121, 9]), jaw = pin([104, 134, 2.6, 116, 135, 3.5, 127, 130, 4], 0.6);
  const plume = [[116, 117, 4, 124, 104, 1.4], [122, 115, 4, 136, 106, 1.4], [126, 119, 4, 141, 115, 1.4], [127, 124, 4, 141, 124, 1.4], [124, 128, 4, 135, 133, 1.4]].map((l) => pin(l, 0.4));
  const eye = pin([112, 126, 3.4], 0.1), leg = pin([126, 134, 3.6, 121, 144, 3.2, 124, 157, 3.6]), leg2 = pin([124, 156, 2.4, 114, 159, 2]), thigh = pin([106, 112, 7, 100, 124, 6, 106, 136, 3.5], 1.2);
  const shell = [[132, 153, 3.4, 139, 145, 3], [141, 154, 3.2, 148, 144, 2.8], [150, 151, 2.8, 157, 142, 2.2]].map((l) => pin(l, 0.6)), pebbles = [[82, 112, 4], [78, 122, 5], [87, 129, 5.5], [80, 134, 4], [92, 139, 4.5], [105, 143, 6], [91, 119, 4]].map((l) => pin(l, 1));
  const root = pin([70, 128, 2, 82, 146, 2.2, 102, 159, 2.4, 124, 164, 2.4, 148, 160, 2.2, 168, 146, 2]);
  const wings = [
    { edge: flat([97, 108, 71, 97, 74, 86, 82, 76, 92, 74, 104, 76, 112, 84, 122, 90, 129, 104, 118, 100, 110, 97]), hub: flat([97, 107]), ribs: flat([73, 96, 82, 78, 103, 78, 112, 92]) },
    { edge: flat([152, 101, 142, 92, 132, 92, 136, 80, 142, 70, 154, 68, 164, 72, 172, 82, 175, 93, 164, 93]), hub: flat([152, 100]), ribs: flat([134, 88, 142, 71, 162, 72, 174, 92]) },
  ];
  return (x, y, z) => {
    begin();
    const d = shape(x, y, z);
    add(d, 0);
    if (d > 0.2) return max(d - 0.03, -z);
    const e = 0.74 - z + 0.04 * sin(5 * x) + 0.05 * sin(4 * y + 1);
    if (e < 0.06) carve(max(e, -d - 0.24), 0.04, 3);
    if (material() === 0 && dist() < 0.05) {
      // Rock: bands that run along with the mouth of the cave, darker patches below them.
      const n = noise(x * 3.4, y * 3.4, z * 4.2, 6), s = sin(e * 24 + 13 * n), o = noise(x * 4 + 3, y * 4, z * 6, 9);
      swell(0.014 * s);
      if (s > 0.3 && e < 0.7 * n) paint(-1, 2); else if (o > 0.58) paint(-1, 1);
    }
    // The far side of the glass, seen from within.
    if (z > 0.6 && 0.33 * x - 0.48 * y + 0.8 * (z - 0.45) < glass) add(max(abs(d + 0.03) - 0.03, e), 4);
    // The square key shows its clear edges: round the top and down the corners.
    if (tall && z > 0.6) add(z > 1.33 ? hypot(rect(x, y - 0.04, 0.655, 0.655, 0.12), z - 1.375) - 0.028 : max(abs(d + 0.03) - 0.03, abs(abs(x) - abs(y - 0.03 * z)) - 0.05, e, abs(x - y) - 0.8), 4);
    if (e < 0.05) {
      const [p, q] = h35Spot(x, y, z);
      for (const { edge, hub, ribs } of wings) {
        const f = poly(p, q, edge) / 57;
        if (f > 0.12) { add(f, 7); continue; }
        add(smax(f, abs(d + 0.09) - 0.035, 0.03), hypot(p - hub[0], q - hub[1]) < 17 * k ? 15 : 7);
        let r = 9; for (let i = 0; i < 8; i += 2) r = min(r, line(p, q, hub[0], hub[1], ribs[i], ribs[i + 1], 0) / 57);
        add(hypot(r, d + 0.05) - 0.026, 8);
      }
      const t = h35Reach(x, y, z, tail);
      add(t < 0.1 ? t + 0.03 * abs(sin(h35Run * 15)) : t, 9);
      if (t < 0.06 && material() === 9 && sin(h35Run * 15) ** 2 > 0.85) paint(-1, 6);
      const b = h35Reach(x, y, z, back);
      add(b < 0.1 ? b + 0.035 * abs(sin(h35Run * 17)) : b, 5);
      // The spine: pale knobs along the top of the ribs.
      if (b < 0.1) { const c = h35Reach(x, y, z, spine); add(c + 0.02 * abs(sin(h35Run * 17)), 6); }
      if (p < 150) {
        add(tube(x, y, z, thigh), 5); add(min(tube(x, y, z, leg), tube(x, y, z, leg2)), 12);
        for (const h of plume) add(tube(x, y, z, h), 10);
        add(tube(x, y, z, skull), 10); add(tube(x, y, z, jaw), 10); add(ball(x - eye[0], y - eye[1], z - eye[2], eye[3]), 11);
      }
      if (p > 122) for (const h of shell) add(tube(x, y, z, h), 13);
      if (p < 115) for (const [a, g, h, r] of pebbles) add(ball(x - a, y - g, z - h, r), 14);
      add(tube(x, y, z, root), 2);
    }
    return max(smax(dist(), d - 0.02, 0.02), -z);
  };
};
model('e7ba4389', 'Dwarf Factory', 'Gnarly Drakon 2022', 'body patch band cave glass drake ridge wing rib tail skull eye leg shell pebble web', {
  web: 'wing', patch: 'body', band: 'body', ridge: 'drake', rib: 'ridge', tail: 'drake', leg: 'drake', shell: 'skull', pebble: 'band',
}, h35Drakon(h35Dome, 1, 0.05), {
  step: 0.6, defaults: { cave: '#1a1516', eye: '#1c1718' },
  shapes: { sa: { map: h35Drakon(h35Tall, 0.86, 0.02, true), step: 0.6, of: (name, at) => at % 2 === 1 } },
});

// --- Dwarf Factory: The Mecha --------------------------------------------------------------------------------
// A machine lies on a floor of glowing honeycomb inside a block of clear resin; the block sits in an armoured tray with plates, latches and vents.
// Three machines: a robot turtle (McOogway, 1u), a robot squid (McCthulhu) and a hinged robot hammer (McMjolnir). The last two are long keys
// in truth and are drawn on one key here, with the plates of the long tray.

/** How deep a point lies in a cell of a honeycomb: 0 on the lines, 0.5 in the middle. */
const h35Comb = (u, v) => {
  const q = 1.732, a = u - round(u), b = v - q * round(v / q), c = u - 0.5 - round(u - 0.5), e = v - q / 2 - q * round((v - q / 2) / q), f = a * a + b * b < c * c + e * e;
  const p = abs(f ? a : c), r = abs(f ? b : e);
  return 0.5 - max(p, p * 0.5 + r * 0.866);
};
// Parts: 0 body, 1 plate, 2 corner, 3 side, 4 band, 5 latch, 6 wall, 7 floor, 8 comb, 9 glass, 10 rail, 11 gear, 12 bot, 13 trim, 14 joint, 15 eye, 16 arm, 17 mark, 18 vent, 19 end.
const h35Tray = (x, y, z, long) => {
  const ax = abs(x), ay = abs(y), plan = max(rect(x, y, 1.03, 1.03, 0.06), (ax + ay - 1.84) * 0.7071);
  add(smax(plan + 0.07, z - 0.5, 0.03), 0);
  if (plan < 0.15 && z < 0.7) {
    const P = smax(plan, abs(z - 0.27) - 0.27, 0.05), R = smax(plan + 0.02, abs(z - 0.27) - 0.24, 0.03);
    if (long) {
      // Front: a long plate above a row of vents, a colored panel, a latch, the corner.
      add(smax(P, max(x + 0.1 + 0.5 * (z - 0.4), 0.3 - z, y + 0.3), 0.02), 1);
      add(smax(R, max(x - 0.06, z - 0.26, y + 0.5), 0.02) + 0.022 * smooth(-0.2, 0.5, sin((x + z * 0.6) * 38)), 18);
      add(smax(P, max(abs(x - 0.18) - 0.25, y + 0.5, 0.06 - z), 0.02), 2);
      add(max(P, 0.68 - x, y + 0.62 - 0.4 * max(0, z - 0.3)), 2);
      // Right end: dark, one light plate with a slanting foot; the far corners are capped with a colored block.
      add(max(P, 0.6 - x, abs(y - 0.1 - 0.4 * (z - 0.3)) - 0.3), 3);
      add(max(plan - 0.01, abs(z - 0.5) - 0.32, 0.5 - y, 0.72 - ax), 19);
      paint(max(abs(z - 0.38) - 0.03, abs(x + 0.72) - 0.16, y + 0.9), 17);
    } else {
      // Left corner plate, stepped where it meets the latch; the near corner; the plate at the right corner.
      add(smax(P, max(x + 0.3 + 0.5 * smooth(0.26, 0.2, z), y - 0.7), 0.02), 1);
      add(smax(P, max(0.44 - x, y + 0.52 - 0.3 * smooth(0.3, 0.2, z)), 0.02), 2);
      add(max(P, 0.2 - x, 0.1 - y - 0.3 * smooth(0.3, 0.24, z)), 3);
      if (material() === 3) paint(min(max(abs(y - 0.62) - 0.1, abs(z - 0.16) - 0.09), max(abs(y - 0.45 - z) - 0.02, 0.24 - z)), 0);
      if (material() === 1) paint(min(max(abs(z - 0.34) - 0.03, abs(x + 0.72) - 0.18), max(abs(x + 0.55) - 0.03, abs(z - 0.28) - 0.09)), 17);
    }
    // Latches: stacked boxes in the front and on the right.
    for (let i = 0; i < 2; i++) {
      const a = i ? y + 0.22 : x - (long ? 0.55 : 0.02), o = i ? x - 0.98 : -y - 0.98;
      if (abs(a) > 0.4 || o < -0.3) continue;
      add(box(a, o, z - 0.25, 0.15, 0.08, 0.21, 0.03), 5); add(box(a - 0.05, o - 0.06, z - 0.33, 0.07, 0.05, 0.06, 0.02), 11); add(box(a + 0.07, o - 0.06, z - 0.16, 0.05, 0.05, 0.08, 0.015), 5); add(box(a - 0.07, o - 0.06, z - 0.15, 0.035, 0.05, 0.05, 0.015), 17);
    }
  }
  if (z < 0.4) return;
  // The band round the near corner, just under the glass.
  const w = 0.95 - 0.21 * clamp((z - 0.45) / 0.9), g = rect(x, y, w, w, 0.07);
  add(max(hypot(rect(x, y, 0.92, 0.92, 0.1), z - 0.55) - 0.065, long ? 0.05 - x : -0.2 - x, y + 0.25), 4);
  if (g > 0.3) return;
  // The block, open at the top; its near side is a little lower, so that one sees in.
  const near = (x - y) * 0.7071, top = 1.3 - 0.07 * near;
  add(smax(g, z - top, 0.02) * 0.96, 6);
  carve(max(g + 0.065, 0.96 - z), 0.01, 7);
  if (dist() > 0.05) return;
  const m = material();
  if (m === 7 && z < 1.0) { if (h35Comb(x * 5.2, y * 5.2) < 0.13) paint(-1, 8); return; }
  if (m !== 6 && m !== 7) return;
  const u = ax > ay ? y + 7 : x, out = g > -0.032;
  if (z > top - 0.05) paint(-1, y > 0.6 && y > ax ? 10 : x < -0.6 && ax > ay ? 6 : 9); // copper along the back, clear edges nearest to us
  else if (out && (long ? x * 0.8 - y * 0.2 : near) > (long ? 0.2 : 0.15) + 0.5 * noise(u * 3, z * 3, 1, 4)) paint(-1, h35Comb(u * 5.2, z * 5.2) < 0.13 ? 8 : 7);
  else {
    // Machinery on the walls: rails, blocks and lamps in the dark.
    paint(-1, 6);
    const c = floor(u * 5.5), k = h35Dice(c, floor(z * 6), ax > ay ? 1 : 2);
    if (abs(z - 1.16) < 0.035 || (!out && abs(z - 1.04) < 0.025)) paint(-1, 10);
    else if (k > 0.8) { paint(-1, 11); swell(0.015); } else if (k > 0.66) paint(-1, 10); else if (k < 0.08) paint(-1, 13);
  }
};
/** A round bolt or lens lying flat, with a dark ring in it. */
const h35Bolt = (x, y, z, a, b, c, r, m, pupil) => { const e = hypot(x - a, y - b); add(smax(e - r, abs(z - c) - 0.06, 0.03), m); if (z > c) paint(max(abs(e - r * 0.45) - r * 0.18, e - r), pupil); };

// The turtle, seen from above over the near corner (p right, q away).
const h35Oogway = (x, y, z) => {
  begin(); h35Tray(x, y, z, false);
  if (z > 0.85) {
    const p = (x + y) * 0.7071, q = (y - x) * 0.7071, ap = abs(p + 0.03);
    // A ring of machinery at the far corner, a heap of blocks at the right.
    add(max(hypot(hypot(p, q - 0.62) - 0.24, z - 1.12) - 0.06, 0.6 - q) + 0.02 * smooth(0, 0.6, sin(atan2(q - 0.62, p) * 9)), 11);
    add(box(p - 0.68, q - 0.08, z - 1.06, 0.1, 0.12, 0.12, 0.02), 11); add(box(p - 0.72, q - 0.0, z - 1.16, 0.05, 0.07, 0.07, 0.015), 13);
    // Arms and legs with dark joints, hands like mitts.
    add(limb(p, q, z, -0.2, 0.12, 1.16, -0.44, 0.0, 1.14, 0.06, 0.05), 14); add(limb(p, q, z, 0.2, 0.14, 1.16, 0.4, 0.1, 1.14, 0.06, 0.05), 14);
    add(limb(p, q, z, -0.44, 0.02, 1.14, -0.6, -0.1, 1.13, 0.09, 0.07), 16); add(limb(p, q, z, -0.46, -0.06, 1.14, -0.44, -0.18, 1.12, 0.05, 0.035), 16);
    add(limb(p, q, z, 0.42, 0.1, 1.14, 0.56, 0.08, 1.13, 0.09, 0.07), 16); add(limb(p, q, z, 0.46, 0.06, 1.14, 0.5, -0.08, 1.12, 0.045, 0.035), 16);
    add(limb(p, q, z, -0.0, -0.1, 1.14, 0.04, -0.24, 1.1, 0.07, 0.07), 14); add(limb(p, q, z, 0.05, -0.28, 1.1, 0.07, -0.38, 1.09, 0.105, 0.075), 16);
    // Two guns over the shoulders.
    add(limb(ap, q, z, 0.15, 0.3, 1.24, 0.22, 0.48, 1.3, 0.075, 0.075), 14); add(limb(ap, q, z, 0.23, 0.5, 1.3, 0.26, 0.62, 1.33, 0.085, 0.075), 13);
    // The shell: a brim and a bowl with plates.
    add(smax(hypot(p + 0.03, (q - 0.12) * 1.1) - 0.31, abs(z - 1.2) - 0.035, 0.03), 12); add(egg(p + 0.03, q - 0.16, z - 1.2, 0.235, 0.22, 0.24), 12);
    if (material() === 12 && z > 1.24 && dist() < 0.03) { if (abs(ap - 0.11) < 0.018 || abs(q - 0.2) < 0.018) paint(-1, 17); }
  }
  return max(dist(), z - 1.52, -z);
};
// The squid: nose to the left, two round eyes, arms curling away to the right and front.
const h35Squid = [
  [0.2, 0.24, 1.2, 0.08, 0.36, 0.4, 1.24, 0.075, 0.56, 0.36, 1.22, 0.065, 0.62, 0.14, 1.18, 0.055, 0.5, 0.02, 1.14, 0.04],
  [0.2, 0.16, 1.2, 0.08, 0.38, 0.1, 1.24, 0.07, 0.4, -0.14, 1.2, 0.065, 0.3, -0.32, 1.16, 0.055, 0.42, -0.54, 1.12, 0.045, 0.6, -0.56, 1.12, 0.03],
  [0.36, -0.2, 1.16, 0.055, 0.5, -0.32, 1.16, 0.05, 0.62, -0.28, 1.14, 0.03],
  [-0.1, -0.06, 1.1, 0.05, -0.26, -0.22, 1.18, 0.055, -0.38, -0.42, 1.14, 0.045, -0.24, -0.56, 1.1, 0.03],
];
const h35Cthulhu = (x, y, z) => {
  begin(); h35Tray(x, y, z, true);
  if (z > 0.85) {
    for (const a of h35Squid) { const t = tube(x, y, z, a); add(t < 0.1 ? t + 0.012 * sin((x - y) * 60) : t, 16); }
    // Body: a pointed hull with rings, light fins along the nose.
    const u = x + 0.67, c = clamp(u / 0.66), b = hypot(y - 0.2 - 0.02 * u, z - 1.2) - 0.185 * sin(min(1, c * 1.25 + 0.06) * 1.5);
    add(smax(b * 0.85, abs(u - 0.35) - 0.35, 0.04), 12);
    if (material() === 12 && dist() < 0.03 && u > 0.3 && abs(((u * 6) % 1) - 0.5) < 0.12) paint(-1, 17);
    add(limb(x, y, z, -0.68, 0.2, 1.25, -0.42, 0.42, 1.2, 0.035, 0.05), 13); add(limb(x, y, z, -0.68, 0.2, 1.25, -0.42, -0.02, 1.2, 0.035, 0.05), 13); add(limb(x, y, z, -0.42, 0.42, 1.2, -0.2, 0.38, 1.18, 0.05, 0.035), 13); add(limb(x, y, z, -0.42, -0.02, 1.2, -0.2, 0.02, 1.18, 0.05, 0.035), 13);
    add(egg(x - 0.12, y - 0.2, z - 1.22, 0.15, 0.17, 0.15), 14);
    for (const s of [-1, 1]) { add(ball(x - 0.08, y - 0.2 - s * 0.2, z - 1.25, 0.13), 13); add(ball(x - 0.09, y - 0.2 - s * 0.22 + 0.03, z - 1.33, 0.075), 15); }
  }
  return max(dist(), z - 1.5, -z);
};
// The hammer: a loop of strap at the left, a jointed handle, two toothed wheels with claws, the T of the head at the right.
const h35Hammer = (x, y, z) => {
  begin(); h35Tray(x, y, z, true);
  if (z > 0.85) {
    add(tube(x, y, z, [-0.62, 0.02, 1.1, 0.05, -0.6, 0.3, 1.16, 0.06, -0.44, 0.48, 1.2, 0.07, -0.24, 0.46, 1.22, 0.075, -0.12, 0.34, 1.22, 0.06]), 12);
    // Handle: a dark bar between two light rails.
    const a = (x + 0.22) * 0.74 - (y - 0.42) * 0.67, b = (x + 0.22) * 0.67 + (y - 0.42) * 0.74;
    add(box(a - 0.26, b, z - 1.18, 0.28, 0.07, 0.06, 0.03), 14); add(box(a - 0.26, abs(b) - 0.095, z - 1.2, 0.28, 0.028, 0.06, 0.02), 13);
    h35Bolt(x, y, z, 0.14, 0.46, 1.16, 0.12, 15, 14); add(max(ring(x - 0.14, y - 0.46, z - 1.14, 0.18, 0.035), 0.12 - x), 13);
    h35Bolt(x, y, z, -0.26, -0.06, 1.16, 0.12, 15, 14); add(tube(x, y, z, [-0.1, 0.02, 1.14, 0.045, -0.08, -0.18, 1.14, 0.05, -0.24, -0.3, 1.12, 0.03]), 13);
    // Head: a neck and a bar across it, dark joints in between.
    add(box(x - 0.28, y - 0.0 + 0.1 * (x - 0.28), z - 1.18, 0.17, 0.11, 0.09, 0.04), 12); add(smax(hypot(x - 0.16, y - 0.03) - 0.05, z - 1.3, 0.02), 15);
    const h = 0.46 - 0.12 * (y < 0 ? y * -1 : 0); add(limb(x, y, z, 0.54, 0.34, 1.18, h, -0.02, 1.2, 0.09, 0.11), 12); add(limb(x, y, z, h, -0.02, 1.2, 0.36, -0.36, 1.17, 0.11, 0.09), 12);
    add(ball(x - 0.56, y - 0.38, z - 1.2, 0.085), 13); add(ball(x - 0.34, y + 0.4, z - 1.18, 0.085), 13);
    if (material() === 12 && x > 0.3 && dist() < 0.03) paint(abs(hypot(x - 0.47, y + 0.02) - 0.06) - 0.015, 17);
  }
  return max(dist(), z - 1.5, -z);
};
model('3bcc0c17', 'Dwarf Factory', 'The Mecha', 'body plate corner side band latch wall floor comb glass rail gear bot trim joint eye arm mark vent end', {
  side: 'plate', band: 'corner', latch: 'body', gear: 'rail', trim: 'bot', eye: 'corner', arm: 'bot', vent: 'body', end: 'corner', joint: 'latch',
}, h35Oogway, {
  step: 0.6, defaults: { mark: '#1c1b1f', latch: '#3a3a42', joint: '#3a3c46' },
  shapes: { squid: { map: h35Cthulhu, step: 0.6, of: (name, at) => at < 3 }, hammer: { map: h35Hammer, step: 0.6, of: (name, at) => at > 2 && at < 6 } },
});

/** The cast edges of a clear key: four posts and the rim they carry. All that is drawn of the resin around a scene. `open` leaves out the edges round the near corner. */
const h36Frame = (x, y, z, top, h, tilt, low, m, open = false, r = 0.03) => {
  if (z < low - 0.12) return;
  const w = 1 + (top - 1) * z / h - 0.075, a = abs(x) - w, b = abs(y - 0.04 * z / h) - w, e = z - h - tilt * y + 0.05;
  add(max(min(max(hypot(a, b) - r, e), hypot(max(a, b), e) - r), low - z, open ? x - y - 0.12 : -9) * 0.9, m);
};
/** Walls between cells: the gap between the nearest two of a scatter of points. */
const h36Cell = (u, v, seed) => {
  const i = floor(u), j = floor(v); let a = 9, b = 9;
  for (let p = i - 1; p <= i + 1; p++) for (let q = j - 1; q <= j + 1; q++) {
    const h = sin(p * 127.1 + q * 311.7 + seed) * 43758.5, k = sin(p * 269.5 + q * 183.3 + seed) * 43758.5, d = hypot(p + h - floor(h) - u, q + k - floor(k) - v);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return b - a;
};

// --- Dwarf Factory: The Anura ------------------------------------------------------------------------------
// A pond in a tall clear key, looked at over the near corner: two fat frogs on lily pads facing each other, ripples in front, a rocky bank with a hollow stone at the back.

const h36Bank = [-1.7, -0.6, -1.0, -0.4, -0.68, 0.0, -0.46, 0.44, -0.04, 0.64, 0.5, 0.66, 0.62, 1.2, 0, 1.8];
// Marks on a frog's back, by colorway: long stripes, sparse specks, a coat of snow, a black crackle, white dots.
const h36Marks = {
  stripe: (f, s, h) => max(0.35 - abs(sin(s * 13)), f - 0.16),
  speck: (f, s, h) => 0.7 - noise(f * 13, s * 13, h * 13, 5),
  snow: (f, s, h) => 0.62 - noise(f * 9, s * 9, h * 9, 5) - 1.1 * (h - 0.3) + max(0, f - 0.1),
  crackle: (f, s, h) => max(0.52 - noise(f * 12, s * 12, h * 12, 8), f - 0.12),
  dots: (f, s, h) => 0.69 - noise(f * 15, s * 15, h * 15, 3),
};
/** Starts a part of its own, so that blending stays inside it; call the result to put it with the rest. */
const h36Part = () => { const d = dist(), m = material(); begin(); return (k = 1) => { const e = dist() * k, n = material(); begin(); add(d, m); add(e, n); }; };
/** A sitting frog: f runs to its nose, s to its side, h up. */
const h36Frog = (f, s, h, mark, m) => {
  const far = (hypot(f, s, h - 0.2) - 0.52) * 0.8, a = abs(s);
  if (far > 0.12) { add(far, m); return; }
  const done = h36Part();
  add(egg(f + 0.08, s, h - 0.2, 0.36, 0.33, 0.27), m);
  melt(egg(f - 0.2, s, h - 0.22, 0.25, 0.27, 0.2), 0.08, m);
  if (dist() < 0.04) { if (f > 0.1) paint(-1, m + 1); paint(mark(f, s, h), m + 2); }
  melt(ball(f - 0.2, a - 0.17, h - 0.36, 0.085), 0.05, m + 1);
  add(egg(f + 0.16, a - 0.3, h - 0.1, 0.2, 0.12, 0.13), m);
  add(limb(f, a, h, 0.12, 0.22, 0.12, 0.3, 0.27, 0.05, 0.075, 0.07), m);
  add(egg(f - 0.38, a - 0.27, h - 0.04, 0.085, 0.1, 0.05), 11);
  add(ball(f - 0.245, a - 0.2, h - 0.385, 0.062), 12);
  done(0.8);
};

const h36Pads = [[-0.14, 0.0, 0.55, 5], [0.7, 0.04, 0.42, 7], [0.24, 0.42, 0.12, 4], [0.38, -0.36, 0.24, 6]];
const h36Pond = (mark) => (x, y, z) => {
  const shell = smax(cap(x, y, z, 0.66, 0.12, 0, 1.6), z - 1.42 - 0.1 * y, 0.06);
  if (shell > 0.3) return shell;
  begin();
  h36Frame(x, y, z, 0.66, 1.42, 0.1, 0.6, 14, true);
  const P = 0.7071 * (x + y), Q = 0.7071 * (y - x);
  // Water, ripples running out from the near corner; the foot of the key keeps the colour of the bank.
  add(smax(shell, z - 0.68, 0.05), 0);
  if (dist() < 0.04 && material() === 0) {
    const r = hypot(P * 0.9, Q + 0.72) + 0.5 * max(0, 0.66 - z) + 0.09 * noise(x * 4, y * 4, z * 4, 2);
    if (Q < 0.1 && sin(r * 24) > 0.45) paint(-1, 2);
    if (mark === 'dots' && noise(x * 13, y * 13, z * 13, 4) > 0.76) paint(-1, 6); // stars in the night water
    if (z < 0.2 + 0.34 * smooth(-0.35, -1.2, P) + 0.2 * smooth(0.2, 1, Q)) paint(-1, 1);
  }
  if (z < 0.4) return max(dist(), -z);
  // The bank and its stones, the hollow one at the far corner.
  const b = poly(P, Q, h36Bank);
  if (b < 0.3) {
    const g = noise(x * 5, y * 5, z * 5, 6), H = 0.7 + 0.42 * smooth(0.04, -0.34, b) + 0.2 * (g - 0.5);
    add(smax(smax(shell, (b + 0.1 * (g - 0.5)) * 0.9, 0.05), (z - H) * 0.75, 0.08), 3);
    if (dist() < 0.05 && material() === 3 && noise(x * 7, y * 7, z * 7, 9) > 0.58) { swell(0.02); paint(-1, 4); }
    const u = P + 0.1, v = Q - 0.74, a = u * 0.8 + v * 0.6, c = v * 0.8 - u * 0.6;
    add((hypot(disc(c, a, 0.13, 0.24), z - 1.16) - 0.085) * 0.9, 13);
    add(max(disc(c, a, 0.13, 0.24), abs(z - 1.12) - 0.05), 4);
  }
  // Lily pads with a pale edge.
  if (z < 0.95) for (const [p, q, r, t] of h36Pads) {
    const u = P - p, v = Q - q, a = atan2(v, u), d = hypot(u, v * 1.06) - r * (1 + 0.035 * sin(a * t + a * 4) );
    if (d > 0.2) continue;
    add(smax(max(d, shell + 0.02), abs(z - 0.7 - 0.05 * smooth(-0.12, 0, d)) - 0.04, 0.02), 5);
    if (material() === 5 && d > -0.055) paint(-1, 6);
  }
  const p = P + 0.14, q = Q - 0.03, i = P - 0.72, j = Q - 0.06;
  h36Frog((p * 0.96 - q * 0.28) / 0.88, (q * 0.96 + p * 0.28) / 0.88, (z - 0.72) / 0.88, h36Marks[mark], 8);
  h36Frog((-i * 0.55 - j * 0.83) / 0.82, (i * 0.83 - j * 0.55) / 0.82, (z - 0.72) / 0.82, h36Marks[mark], 8);
  return max(dist(), shell - 0.03, -z);
};
model('81bb430e', 'Dwarf Factory', 'The Anura', 'body foot ripple bank stone pad rim hole skin head mark toe eye hollow glass', { foot: 'bank', ripple: 'body', stone: 'bank', rim: 'pad', hole: 'stone', head: 'skin', mark: 'skin', toe: 'skin', hollow: 'bank' }, h36Pond('stripe'), {
  step: 0.6, defaults: { eye: '#1a1718', glass: '#e4e6e2' }, shapes: {
    speck: { map: h36Pond('speck'), step: 0.6, of: (name, at) => at === 1 },
    snow: { map: h36Pond('snow'), step: 0.6, of: (name, at) => at === 2 },
    crackle: { map: h36Pond('crackle'), step: 0.6, of: (name, at) => at === 3 },
    dots: { map: h36Pond('dots'), step: 0.6, of: (name, at) => at === 4 },
  },
});

// --- Dwarf Factory: The Spooky Fossil ----------------------------------------------------------------------
// A lump of resin cut like a gem, with a wide, big-eyed skull lying under its front face and a sprig of fern along the foot.

const h36Skull = [0, -0.03, 0.3, 0.02, 0.52, 0.14, 0.64, 0.34, 0.64, 0.54, 0.6, 0.7, 0.52, 0.88, 0.36, 1.04, -0.36, 1.04, -0.52, 0.88, -0.6, 0.7, -0.64, 0.54, -0.64, 0.34, -0.52, 0.14, -0.3, 0.02];
model('a25277fd', 'Dwarf Factory', 'The Spooky Fossil', 'body foot side glint dusk skull band notch socket eye pupil fern front', { front: 'body', foot: 'body', side: 'glint', dusk: 'body', band: 'skull', notch: 'band', pupil: 'eye', fern: 'socket' }, (x, y, z) => {
  const ax = abs(x), n = (z - 0.5) * 0.577 - (y + 0.95) * 0.817, v = (y + 0.95) * 0.577 + (z - 0.5) * 0.817;
  begin();
  const wall = max(ax, abs(y)) - 1 + 0.05 * z, hip = (ax - 0.97) * 0.88 + (z - 0.58) * 0.475, back = (y - 0.94) * 0.86 + (z - 0.8) * 0.5;
  const corner = (ax - 0.7) * 0.75 - (y + 0.95) * 0.5 + (z - 0.5) * 0.43, rear = (ax - 0.76) * 0.62 + (y - 0.86) * 0.62 + (z - 0.6) * 0.45;
  const right = ((z - 1.42) + 0.145 * (x + 0.2) - 0.456 * (y + 0.3)) * 0.902, left = ((z - 1.42) - 0.28 * (x + 0.2) - 0.213 * (y + 0.3)) * 0.943;
  const crest = ((z - 1.62) + 0.5 * (y - 0.2) + max(0.6 * (x - 0.13), 0.3 * (0.13 - x))) * 0.8;
  let g = smax(wall, hypot(max(ax - 0.86, 0), max(abs(y) - 0.86, 0)) - 0.13, 0.02);
  for (const d of [n, hip, back, corner, rear, right, left, crest]) g = smax(g, d, 0.012);
  add(max(g, -z), 0);
  if (g > 0.12) return dist();
  const t = max(wall, n, hip, back, corner, rear, right, left, crest);
  if (t === corner || (t === hip && x > 0)) paint(-1, 2);
  else if (t === n) paint(-1, 12);
  else if (t === right) paint(-1, 3);
  else if (t === left || t === hip) paint(-1, 4);
  else if (t === wall && y < -0.8 && ax < 0.78 && z < 0.47) paint(-1, 1);
  if (v > -0.15 && y < 0.2) {
    const s = poly(x, v, h36Skull), r = noise(x * 9, v * 9, 1, 4);
    add(smax(s, abs(n + 0.02) - 0.07 - 0.05 * smooth(0, -0.35, s) - 0.03 * r, 0.05), 5);
    if (dist() < 0.05 && material() === 5) {
      paint(min(line(x, v, 0, 1.0, 0, 0.1, 0.085), line(ax, v, 0, 0.62, 0.56, 0.58, 0.08), abs(s + 0.05) - 0.03 + 9 * max(0, v - 0.3)) + 0.05 * (r - 0.5), 6);
      for (const [a, b, c] of [[-0.3, 0.88, 0.07], [-0.02, 0.92, 0.05], [0.26, 0.88, 0.08]]) paint(disc(x - a, v - b, c, 0.045), 7);
      paint(disc(ax - 0.055, v - 0.06, 0.04, 0.045), 8);
    }
    // Eyes: slanting sockets with a lump of crystal in each.
    const a = (ax - 0.37) * 0.8 + (v - 0.38) * 0.6, b = (v - 0.38) * 0.8 - (ax - 0.37) * 0.6;
    carve(egg(a, b, n - 0.1, 0.27, 0.205, 0.12), 0.03, 8);
    add(egg(a + 0.02, b, n, 0.2, 0.145, 0.07), 9);
    if (material() === 9) paint(hypot(a + 0.07, b + 0.01) - 0.085, 10);
  }
  // The fern: a bent stem, its leaflets combed up and to the left.
  if (y < -0.85 && z < 0.55) {
    const w = 0.2 - 0.32 * max(0, 0.05 - x) - 0.06 * max(0, x - 0.3), k = x + 0.4, i = clamp(round((x + (z - w) * 0.7) / 0.16), -2, 6) * 0.16;
    const f = max(min(abs(z - w) - 0.045, line(x, z, i, w, i - 0.12, w + 0.17, 0.036)), -k, x - 0.94);
    raise(f, 0.045, 11);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: {} });

// --- Dwarf Factory: The Snoob Bear -------------------------------------------------------------------------
// A grumpy bear squeezed into a buttoned jacket: the hood lies round its head like a cushion, one eye is screwed up, and there is a plaster on its cheek.

const h36Spots = [[-0.7, 0.2, 0.09], [-0.78, -0.12, 0.07], [-0.66, -0.42, 0.06], [-0.3, 0.66, 0.06], [0.1, 0.72, 0.08], [0.34, 0.56, 0.06], [0.62, 0.3, 0.08], [0.3, 0.38, 0.05], [0.72, 0.0, 0.07], [0.42, -0.02, 0.07], [0.42, -0.44, 0.11], [0.66, -0.36, 0.07], [0.5, -0.66, 0.09], [0.2, -0.72, 0.06], [-0.1, -0.74, 0.08], [-0.42, -0.7, 0.05], [-0.5, 0.48, 0.06]];
const h36Bear = (coat) => (x, y, z) => {
  const Z = z - 0.7, v = y * 0.969 + Z * 0.247, n = Z * 0.969 - y * 0.247, w = v + 0.26, ax = abs(x);
  begin();
  // Jacket: a soft block with folds, a flap and three press studs on the front.
  add(cap(x, y, z, 0.96, 0.26, 0, 0.84), 0);
  if (dist() < 0.08 && z < 0.8) swell(0.022 * sin(z * 15 + 5 * noise(x * 2.4, y * 2.4, z * 2, 3) + (y < -0.7 ? 1.6 * x : y)));
  if (y < -0.7 && z < 0.7) {
    const f = min(abs(hypot(x + 0.7, z - 0.36) - 0.25), abs(line(x, z, -0.44, 0.62, -0.2, 0.0, 0)));
    if (f < 0.04) swell(-0.03);
    const b = min(hypot(x + 0.72, z - 0.36), hypot(x + 0.25, z - 0.44), hypot(x - 0.02, z - 0.16));
    raise(b - 0.1, 0.05, 2);
  }
  // Hood: a fat outer roll and the lining inside it.
  const r = disc(x, v, 0.99, 0.97);
  melt(hypot(r - 0.03, (n - 0.1) * 0.8) - 0.1 - 0.04 * smooth(-0.3, 0.4, v) - 0.012 * sin(atan2(v, x) * 17), 0.12, 0);
  add(hypot(r - 0.01, n - 0.27) - 0.085 - 0.007 * sin(atan2(v, x) * 23), 1);
  if (n > -0.1) {
    // Head with heavy cheeks; the ears are cups that stand at the back of the crown.
    add(egg(x, v, n - 0.14, 0.97, 0.95, 0.64), 3);
    melt(egg(ax - 0.44, w - 0.02, n - 0.4, 0.4, 0.42, 0.32), 0.14, 3);
    if (v > 0.1) {
      const V = v - 0.6, N = n - 0.5, e = hypot(ax - 0.62, V * 0.8 + N * 0.6) - 0.235, t = N * 0.8 - V * 0.6;
      add(smax(smax(e, abs(t) - 0.085, 0.07), -max(e + 0.08, 0.0 - t), 0.02), e < -0.07 && t < 0.03 ? 5 : 4);
    }
    // Scowl: a heavy ridge slants down over the open eye, the other eye is screwed up.
    melt(limb(x, w, n, 0.08, 0.48, 0.7, 0.4, 0.6, 0.58, 0.04, 0.04), 0.09, 3);
    melt(limb(x, w, n, -0.08, 0.48, 0.7, -0.4, 0.62, 0.58, 0.04, 0.04), 0.09, 3);
    if (dist() < 0.05 && n > 0.3 && material() === 3) {
      if (coat === 'panda') { paint(disc((x - 0.36) * 0.8 - (w - 0.39) * 0.6, (w - 0.39) * 0.8 + (x - 0.36) * 0.6, 0.165, 0.2), 9); paint(disc((x + 0.3) * 0.9 + (w - 0.46) * 0.4, (w - 0.46) * 0.9 - (x + 0.3) * 0.4, 0.17, 0.2), 9); }
      if (coat === 'spots') for (const [a, b, c] of h36Spots) paint(hypot(x - a * 1.08, v - b) - c, 9);
    }
    if (n > 0.3) {
      sink(min(line(x, w, coat === 'panda' ? -0.2 : -0.13, 0.4, -0.4, 0.46, 0.032), line(x, w, 0.02, 0.52, -0.03, 0.62, 0.018)), 0.035, coat === 'panda' ? 10 : 11);
      add(egg(x - 0.29, w - 0.38, n - 0.74, 0.11, 0.07, 0.06), 10);
    }
    // Muzzle with a split lip, a round nose with two nostrils.
    melt(smax(egg(x, w + 0.16, n - 0.57, 0.46, 0.46, 0.42), -w - 0.5, 0.06), 0.04, 6);
    if (material() === 6 && w < -0.1 && abs(x) < 0.02) { swell(-0.03); paint(-1, 11); }
    add(egg(x, w - 0.03, n - 0.93, 0.24, 0.215, 0.12), 7);
    if (material() === 7) paint(hypot(ax - 0.095, w + 0.06) - 0.04, 12);
    // The plaster.
    const a = (x - 0.66) * 0.98 + (w - 0.02) * 0.2, b = (w - 0.02) * 0.98 - (x - 0.66) * 0.2;
    if (n > 0.2) raise(rect(a, b, 0.18, 0.075, 0.07), 0.03, 8);
  }
  return max(dist(), -z);
};
model('29b0094d', 'Dwarf Factory', 'The Snoob Bear', 'body lining stud fur ear inner muzzle nose plaster patch eye crease nostril', { lining: 'body', ear: 'fur', inner: 'ear', muzzle: 'fur', patch: 'fur', crease: 'fur', nostril: 'eye' }, h36Bear(''), {
  step: 0.75, defaults: { eye: '#1b191c' }, shapes: {
    spots: { map: h36Bear('spots'), step: 0.75, of: (name, at) => at === 1 },
    panda: { map: h36Bear('panda'), step: 0.75, of: (name, at) => at === 2 },
  },
});

// --- Dwarf Factory: The Panzer -----------------------------------------------------------------------------
// A stubby tank with a round turret drives over rubble towards the front of a tall clear key; the foot is a bed of cobbles seen through the resin.

model('2c8d6b14', 'Dwarf Factory', 'The Panzer', 'body crack sand dirt hull turret gun track wheel lamp mark glass', { crack: 'body', dirt: 'sand', turret: 'hull', gun: 'turret', wheel: 'track', mark: 'turret' }, (x, y, z) => {
  const shell = smax(cap(x, y, z, 0.66, 0.1, 0, 1.75), z - 1.6 - 0.13 * y, 0.05);
  if (shell > 0.3) return shell;
  begin();
  h36Frame(x, y, z, 0.68, 1.6, 0.13, 0.5, 11, false, 0.022);
  const rag = noise(x * 6, y * 6, z * 6, 7);
  add(smax(shell, z - 0.58 - 0.13 * noise(x * 3, y * 3, 1, 5) - 0.05 * rag, 0.04), 0);
  if (dist() < 0.05 && material() === 0) {
    const s = abs(x) > abs(y) ? y + 4 : x;
    if (z > 0.38 + 0.12 * noise(s * 4, z * 4, 1, 7)) { paint(-1, noise(x * 5, y * 5, z * 5, 2) > 0.56 ? 3 : 2); swell(0.05 * (noise(x * 12, y * 12, z * 12, 3) - 0.5)); }
    else if (h36Cell(s * 5, z * 6.4, 4) < 0.13) paint(-1, 1);
  }
  if (z < 0.44) return max(dist(), -z);
  // The tank: f runs to its nose, s to its left.
  const X = x - 0.02, Y = y - 0.02, f = -Y * 0.97 + X * 0.24, s = X * 0.97 + Y * 0.24, a = abs(s), far = box(f, s, z - 0.95, 0.75, 0.6, 0.5);
  if (far > 0.15) { add(far, 4); return max(dist(), shell - 0.02, -z); }
  const b = smax(rect(f + 0.02, z - 0.83, 0.6, 0.19, 0.18), abs(a - 0.42) - 0.12, 0.04);
  if (b < 0.1) {
    add(b - (a < 0.51 ? 0.016 * sin((abs(z - 0.83) > 0.12 ? f : z) * 42) : 0), 7);
    if (material() === 7 && a > 0.5) for (const c of [-0.36, 0, 0.36]) paint(abs(hypot(f + 0.02 - c, z - 0.83) - 0.07) - 0.04, 8);
  }
  add(smax(box(f + 0.04, s, z - 0.92, 0.55, 0.32, 0.17, 0.03), f * 0.7 + (z - 0.8) * 0.72 - 0.42, 0.03), 4);
  add(smax(rect(f + 0.03, a - 0.36, 0.56, 0.17, 0.05), abs(z - 1.045 - 0.03 * sin(f * 5)) - 0.035, 0.02), 4);
  add(box(f + 0.08, s, z - 1.09, 0.36, 0.36, 0.05, 0.03), 4);
  add(ball(f - 0.5, a - 0.24, z - 1.04, 0.075), 9);
  // Turret: a fat dome with a flat mantlet and a short barrel, a hatch on top.
  add(max(egg(f + 0.12, s, z - 1.16, 0.35, 0.33, 0.3), 1.1 - z), 5);
  if (material() === 5 && dist() < 0.04 && f < 0.05) paint(max(abs(every(f + 0.14 + 0.3 * (z - 1.24), 3, 0.09)) - 0.022, abs(z - 1.25) - 0.07), 10);
  add(smax(hypot(f + 0.16, s + 0.05) - 0.14, abs(z - 1.44) - 0.05, 0.03), 5);
  add(box(f - 0.17, s, z - 1.24, 0.07, 0.13, 0.11, 0.03), 7);
  add(limb(f, s, z, 0.2, 0, 1.24, 0.66, 0, 1.34, 0.075, 0.08), 6);
  paint(ball(f - 0.745, s, z - 1.36, 0.05), 7);
  return max(dist(), shell - 0.02, -z);
}, { step: 0.65, defaults: { glass: '#dfe4e6', lamp: '#ecd02c', track: '#26262a' } });

// --- Dwarf Factory: Terrarium V2 Rasta ---------------------------------------------------------------------
// A bushy plant with long fingered leaves in a wooden crate: bright leaves on top, darker ones under them, coloured pebbles in the soil down the left. DOM is a round dome, SA a tall square key.

const h36Dome = (x, y, z) => {
  const k = 7 - 4.9 * smooth(0.3, 1.4, z), r = (abs(x) ** k + abs(y) ** k) ** (1 / k);
  return max(disc(r, max(z - 0.72, 0), 1, 1.12) * 0.92, -z);
};
/** A whorl of n narrow leaves: centre, reach, how far they rise or droop, half width, turn, material, material of the rib. */
const h36Whorl = (p, q, z, cx, cy, cz, R, rise, wide, n, turn, m, rib) => {
  const u = p - cx, v = q - cy, h = z - cz, r = hypot(u, v);
  if (r > R + 0.3 || abs(h) > 0.75) return;
  const w = (2 * PI) / n, g = atan2(v, u) / w - turn, i = round(g), t = (g - i) * w, len = R * (0.88 + 0.12 * cos(i * 2.6));
  const a = r * cos(t), b = r * sin(t), k = clamp(a / len), half = wide * sin(PI * min(1, 0.12 + 0.88 * k) ** 0.8) ;
  const mid = rise * sin(k * 2.2) + 0.05 * sin(i * 2.1), d = max(hypot(max(abs(b) - half, 0), max(abs(h - mid + 0.9 * abs(b)) - 0.02, 0)) - 0.02, a - len);
  add(d * 0.75, m);
  if (material() === m && d < 0.05 && abs(b) < 0.024 && k < 0.85) paint(-1, rib);
};
const h36Pebbles = [[-0.8, 0.5, 7], [-0.66, 0.56, 8], [-0.5, 0.58, 9], [-0.6, 0.42, 7], [-0.36, 0.5, 8], [-0.24, 0.38, 9], [-0.44, 0.3, 8], [-0.12, 0.5, 7], [0.04, 0.34, 8], [-0.1, 0.24, 7], [0.18, 0.46, 9], [0.2, 0.24, 7], [0.36, 0.36, 8], [0.34, 0.14, 7], [0.5, 0.24, 9], [0.56, 0.42, 7], [0.6, 0.1, 8], [0.74, 0.3, 7]];
const h36Rasta = (square) => (x, y, z) => {
  const g = square ? smax(cap(x, y, z, 0.62, 0.14, 0, 1.6), z - 1.42 - 0.08 * y, 0.08) : h36Dome(x, y, z);
  if (g > 0.3) return g;
  begin();
  const P = 0.7071 * (x + y), Q = 0.7071 * (y - x), front = y < -abs(x) + 0.02, side = abs(x) > abs(y), t = side ? y : x;
  // The crate: planks, but the front is soil behind glass with pebbles strewn in it.
  add(smax(g, z - 0.66, 0.05), 0);
  if (dist() < 0.05) {
    if (front && x < 0.84) {
      paint(-1, 2);
      for (const [a, b, m] of h36Pebbles) { const d = hypot(x - a, (z - b) * 1.1) - 0.075; if (d < 0) { swell(0.03 * smooth(0, -0.05, d)); paint(-1, m); } }
    } else {
      const wave = 0.03 * sin(t * 4 + 1), seam = min(abs(z - 0.36 - wave), abs(abs(t) - 0.86)), grain = min(abs(z - 0.18 - wave), abs(z - 0.52 + wave));
      if (seam < 0.03) { swell(-0.03); paint(-1, 1); } else if (grain < 0.018 && sin(t * 6 + z * 9) > -0.4) paint(-1, 1);
    }
    if (z > 0.63 && max(abs(x), abs(y)) < 0.86) paint(-1, 2);
  }
  if (square) {
    h36Frame(x, y, z, 0.64, 1.42, 0.08, 0.6, 11, true);
    // A shard of a clay pot leans against the back wall.
    add(smax(poly(x, z, [0.0, 0.6, 0.04, 1.2, 0.2, 1.46, 0.5, 1.4, 0.62, 0.6]), abs(y - 0.68 + 0.2 * (z - 1.2)) - 0.05, 0.03), 10);
  }
  if (z < 0.5) return max(dist(), -z);
  const k = square ? 0.92 : 1, p = P / k, q = Q / k;
  // Dark undergrowth that fills the glass, then whorls of leaves from the lowest to the topmost.
  const l = noise(x * 6, y * 6, z * 4, 3);
  add(smax(g + 0.08, egg(p, q, z - 0.55, 1.2, 1.2, 0.5), 0.05) - 0.09 * (l - 0.5), l > 0.56 ? 5 : 6);
  h36Whorl(p, q, z, 0, 0, 0.74, 1.16, 0.16, 0.13, 15, 0.2, 5, 6);
  h36Whorl(p, q, z, 0.02, -0.74, 0.84, 0.42, 0.12, 0.09, 8, 0.1, 5, 6);
  h36Whorl(p, q, z, 0.02, 0.04, 0.96, 1.02, 0.15, 0.14, 13, 0.5, 5, 6);
  h36Whorl(p, q, z, -0.12, 0.1, 1.14, 0.84, 0.14, 0.12, 11, 0.1, 3, 4);
  h36Whorl(p, q, z, 0.1, 0.16, 1.3, 0.7, 0.13, 0.115, 9, 0.35, 3, 4);
  return max(dist(), g - 0.03, -z);
};
const h36Crate = 'body grain soil leaf rib low dark gold ember moss shard glass', h36CrateOwn = { step: 0.6, defaults: { glass: '#e2e4de' } };
for (const [id, name] of [['d4569bd3', 'Terrarium V2 Rasta Jardin'], ['236d2fe1', 'Terrarium V2 Rasta Fuego']]) model(id, 'Dwarf Factory', name, h36Crate, { rib: 'leaf', low: 'leaf', dark: 'low', ember: 'gold', moss: 'ember', shard: 'low' }, h36Rasta(false), { ...h36CrateOwn, shapes: { square: { map: h36Rasta(true), step: 0.6, of: (n, at) => at === 1 } } });

// --- Dwarf Factory: Pastry House -----------------------------------------------------------------------------
// Five sweets on one key each, every one also in a green matcha version: a stack of cookies, two iced donuts, a cherry
// cheesecake, a layered berry cake and a stack of chocolate bars tied up with string.

// Chocolate chips, half sunk into whatever is there: place and size.
const h38Chips = (x, y, z, list, m) => { for (const [a, b, c, r] of list) { const d = hypot(x - a, y - b, z - c) - r; if (d < dist()) add(d, m); } };
// A leaf from its stalk: place, direction, length, half its width, how steeply it rises. Folded along the middle.
const h38Leaf = (x, y, z, [ax, ay, az, turn, l, w, up], leaf, vein) => {
  const X = x - ax, Y = y - ay, u = X * cos(turn) + Y * sin(turn), o = Y * cos(turn) - X * sin(turn), k = z - az - up * u, t = u / l - 0.5;
  const d = egg(u - l / 2, o / (1 - 0.5 * clamp(t * 2, -1, 1) * 0.6), k - 0.35 * abs(o) + 0.3 * t * t * l, l / 2, w, 0.05) * 0.6;
  if (d < dist()) { add(d, leaf); if (abs(o) < 0.022 && k > 0) paint(-1, vein); }
};

// Cookies: three thick squares, crumbly and cracked, the top one bitten at the near corner.
const h38Cookie = (x, y, z, a, b, w, z0, z1, turn, s) => {
  const X = (x - a) * cos(turn) + (y - b) * sin(turn), Y = (y - b) * cos(turn) - (x - a) * sin(turn), h = (z1 - z0) / 2;
  const d = box(X, Y, z - z0 - h, w, w, h, 0.16);
  return d > 0.12 ? d - 0.05 : d + 0.08 * (noise(X * 2.6 + s, Y * 2.6, z * 3, 3) - 0.5) + 0.012 * (noise(X * 11, Y * 11 + s, z * 11, 5) - 0.5);
};
const h38CookieChips = [
  [-0.33, 0.62, 1.12, 0.0915], [-0.3, 0.29, 1.12, 0.0976], [0.23, 0.47, 1.12, 0.0976], [-0.6, -0.2, 1.11, 0.0976], [-0.19, -0.02, 1.12, 0.122], [0.16, -0.05, 1.12, 0.0976], [0.4, 0.08, 1.12, 0.11], [0.07, -0.33, 1.12, 0.0976],
  [-0.14, -0.79, 0.98, 0.0976], [0.74, -0.2, 0.95, 0.0976], [0.74, 0.42, 0.98, 0.0854], [-0.42, -0.91, 0.58, 0.0976], [-0.1, -0.91, 0.6, 0.0793], [0.6, -0.91, 0.56, 0.0915], [0.9, -0.4, 0.6, 0.0915], [0.9, 0.12, 0.6, 0.0854],
  [-0.56, -0.97, 0.16, 0.0854], [0.3, -0.97, 0.16, 0.11], [0.97, -0.62, 0.22, 0.0976], [0.97, -0.06, 0.2, 0.0915], [0.97, 0.5, 0.18, 0.11], [0.94, 0.8, 0.26, 0.0854], [0.8, 0.6, 0.74, 0.0976], [-0.91, 0.4, 0.58, 0.0976], [-0.97, -0.4, 0.2, 0.0976], [-0.97, 0.6, 0.2, 0.0976],
  [-0.78, 0.3, 0.95, 0.0976], [0.3, 0.8, 0.98, 0.0976], [-0.4, 0.94, 0.58, 0.0976], [0.5, 0.95, 0.6, 0.0854], [0.0, 1.0, 0.18, 0.11], [-0.7, 1.0, 0.2, 0.0854],
];
const h38Cookies = (x, y, z) => {
  begin();
  const a = h38Cookie(x, y, z, 0, 0, 1.01, -0.1, 0.4, 0, 1), b = h38Cookie(x, y, z, -0.03, 0.03, 0.93, 0.4, 0.76, 0.06, 4), c = h38Cookie(x, y, z, -0.03, 0.05, 0.78, 0.74, 1.16, -0.04, 8);
  add(a, 0); add(b, 0); add(c, 0);
  if (dist() > 0.15) return max(dist(), -z);
  // The bite.
  const e = hypot(x - 0.56, y + 0.78, z - 1.12) - 0.3 + 0.09 * noise(x * 8, y * 8, z * 8, 2);
  if (z > 0.76) carve(e, 0.03, 4);
  if (dist() < 0.04 && material() === 0) {
    const side = c <= min(a, b) ? z < 1.02 : b <= a ? z < 0.68 : z < 0.32;
    if (side) paint(-1, 1);
    const f = noise(x * 3.2 + 3, y * 3.2, z * 3.2, 9), g = noise(x * 2, y * 2, z * 2, 14);
    if (abs(f - 0.5) < 0.022 && g > 0.46) { paint(-1, 2); swell(-0.015); }
  }
  h38Chips(x, y, z, h38CookieChips, 3);
  return max(dist(), -z);
};

// Donuts: a big one under white icing and a smaller pink one under chocolate, with berries, mint and sugar strands in the hole.
const h38Drips = [[-1.05, 0.2, 0.38], [-1.5, 0.16, 0.12], [-2.06, 0.22, 0.3], [-2.72, 0.2, 0.24], [2.58, 0.22, 0.24], [0.57, 0.24, 0.16], [-0.2, 0.2, 0.12], [1.6, 0.25, 0.28]];
const h38Strands = [];
for (let i = 0; i < 46; i++) {
  const a = i * 2.4, r = 0.36 + 0.36 * ((i * 0.618) % 1), t = i * 1.9, X = r * cos(a), Y = r * sin(a);
  if (hypot(X + 0.2, Y + 0.14) > 0.27 && hypot(X - 0.22, Y - 0.36) > 0.27 && !(X < 0.1 && Y > 0.4)) h38Strands.push([X, Y, 0.055 * cos(t), 0.055 * sin(t), 9 + (i % 3)]);
}
const h38Donuts = (x, y, z) => {
  begin();
  const q = square(x, y), a = atan2(y, x);
  const low = hypot(max(q - 0.66, 0), (z - 0.36) * (z > 0.36 ? 1 : 0.8)) - 0.37;
  if (min(low, z - 1.65) > 0.4) return low - 0.1;
  add(low, 0);
  const rim = 0.34 + 0.09 * sin(a * 4 + 0.6) + 0.06 * sin(a * 9), hem = smax(low - 0.05, rim - z, 0.05);
  add(hem, 5);
  if (low < 0.02 && z > rim - 0.14 && a > -1.5 && a < 0.4 && material() === 0) paint(-1, 7);
  if (q < 0.94 && z > 0.6 && material() === 5) paint(-1, 20);
  // The upper donut.
  const Q = (abs(x) ** 2.6 + abs(y - 0.03) ** 2.6) ** 0.385, up = hypot(max(Q - 0.64 - 0.03 * sin(a * 5), 0), (z - 0.95) * 1.15) - 0.27;
  add(up, 6);
  add(smax(up - 0.025, 0.84 - z, 0.03), 7);
  if (up < 0.15) {
    let lim = 1.14 + 0.025 * sin(a * 6 + 1);
    for (const [p, w, h] of h38Drips) { let d = abs(a - p); if (d > PI) d = 2 * PI - d; lim -= h * smooth(w, w * 0.45, d); }
    add(smax(up - 0.065, lim - z, 0.05), 8);
  }
  if (z > 1.1) {
    carve(egg(x, y - 0.08, z - 1.28, 0.3, 0.3, 0.14), 0.06, 8);
    if (z < 1.35) for (const [X, Y, i, j, m] of h38Strands) { const d = limb(x, y, z, X - i, Y - j, 1.255, X + i, Y + j, 1.255, 0.032); if (d < dist()) add(d, m); }
    h38Leaf(x, y, z, [-0.02, 0.4, 1.3, 2.75, 0.52, 0.17, 0.3], 14, 15);
    h38Leaf(x, y, z, [-0.04, 0.42, 1.32, 1.85, 0.5, 0.17, 0.5], 14, 15);
    add(ball(x - 0.2, y + 0.18, z - 1.27, 0.17), 13);
    add(ball(x + 0.12, y - 0.22, z - 1.3, 0.15), 13);
    add(ball(x + 0.2, y + 0.14, z - 1.36, 0.225), 12);
    add(ball(x - 0.22, y - 0.32, z - 1.36, 0.225), 12);
  }
  return max(dist(), -z);
};

// Cheesecake: a smooth white key on a dark crumb floor, two cherries in a puddle of jam and a spoonful gone from the near corner.
const h38Cheesecake = (x, y, z) => {
  begin();
  const k = cap(x, y, z, 0.74, 0.2, 0.07, 1.16);
  add(k, 0);
  if (k > 0.4) return k - 0.05;
  add(smax(k - 0.03, z - 0.3 - 0.015 * sin(x * 9 + y * 7), 0.04), 16);
  if (material() === 16 && k < 0.06) { const u = abs(x) > abs(y) ? y : x; if (noise(u * 7, z * 7, abs(x) > abs(y) ? 2 : 6, 4) > 0.72) paint(-1, 3); }
  if (z > 0.5) {
    carve(ball(x - 0.5, y + 0.93, z - 1.12, 0.44), 0.05, 18);
    if (z > 0.95 && k < 0.05) {
      const w = 0.05 * (noise(x * 5, y * 5, 1, 3) - 0.5), d = hypot(x + 0.1, (y - 0.12) * 1.05) - 0.42 + w;
      paint(min(d, disc(x + 0.4, y + 0.36, 0.13, 0.1), line(x, y, -0.4, -0.36, -0.3, -0.15, 0.07)), 19);
      paint(d + 0.1, 17);
    }
    add(ball(x + 0.27, y - 0.02, z - 1.08, 0.165), 13);
    add(ball(x - 0.02, y - 0.2, z - 1.08, 0.165), 13);
  }
  return dist();
};

// Spotty cake: chocolate chip sponge, a layer of cream and a tapering cake; syrup in stripes across the top, on it mint, three
// swirls of meringue, blueberries and nuts.
const h38CakeChips = [[-0.7, -1.0, 0.2, 0.085], [-0.14, -1.0, 0.16, 0.085], [0.34, -1.0, 0.18, 0.085], [0.68, -1.0, 0.1, 0.05], [1.0, -0.5, 0.2, 0.08], [1.0, 0.1, 0.2, 0.085], [1.0, 0.66, 0.2, 0.08], [1.0, -0.2, 0.08, 0.05], [-1.0, -0.4, 0.2, 0.08], [-1.0, 0.4, 0.18, 0.08], [-0.4, 1.0, 0.18, 0.08], [0.4, 1.0, 0.2, 0.08]];
const h38Meringue = [[-0.22, 0.44, 0.2], [-0.42, -0.02, 0.18], [0.24, 0.3, 0.18]];
const h38Nuts = [[-0.44, -0.36, 0.4], [0.0, -0.52, 0.1], [0.2, -0.3, -0.5], [0.4, -0.1, 0.8], [-0.18, -0.34, 1.2]];
const h38Layers = (x, y, z) => {
  begin();
  const f = noise(x * 9, y * 9, z * 9, 3), low = box(x, y, z - 0.12, 1.0, 1.0, 0.24, 0.1);
  if (min(low, z - 1.6) > 0.5) return low - 0.1;
  add(low + 0.03 * (f - 0.5), 0);
  if (z < 0.4) h38Chips(x, y, z, h38CakeChips, 3);
  if (low < 0.03 && material() === 0 && z < 0.08) paint(-1, 1);
  add(box(x, y, z - 0.44, 0.97, 0.97, 0.1 + 0.015 * sin(x * 7 + y * 5), 0.09), 5);
  const k = smax(cap(x, y, z, 0.72, 0.12, 0.02, 1.16), 0.5 - z, 0.04);
  add(k, 20);
  if (z > 0.7) {
    // Syrup: over the top and a little way down the sides.
    if (k < 0.12) for (let i = 0; i < 5; i++) {
      const b = -0.6 + i * 0.27, e = y - b - 0.05 * sin(x * 6 + i * 2), end = 0.84 + 0.1 * sin(i * 2.4 + (x > 0 ? 0 : 2));
      add(smax(max(abs(e) - 0.05, end - z), k - 0.04, 0.04), 21);
    }
    if (z > 1.1) {
      for (const [a, b, t] of h38Nuts) { const X = (x - a) * cos(t) + (y - b) * sin(t), Y = (y - b) * cos(t) - (x - a) * sin(t); add(limb(X, Y + 2.2 * X * X, z, -0.09, 0, 1.22, 0.09, 0, 1.22, 0.075) * 0.8, 24); }
      h38Leaf(x, y, z, [-0.4, 0.5, 1.2, 2.7, 0.5, 0.19, 0.25], 14, 15);
      h38Leaf(x, y, z, [-0.38, 0.52, 1.22, 1.6, 0.46, 0.18, 0.35], 14, 15);
      for (const [a, b, r] of h38Meringue) {
        const X = x - a, Y = y - b, Z = z - 1.24, h = clamp((Z + 0.1) / 0.34), g = atan2(Y, X) * 6 + Z * 16;
        const d = smin(egg(X, Y, Z, r, r, 0.17), limb(X, Y, Z, 0, 0, 0.08, 0, 0, 0.23, 0.08, 0.02), 0.08) - 0.02 * sin(g) * (1 - h);
        if (d < dist()) { add(d * 0.85, 23); if (sin(g) < -0.25) paint(-1, 22); }
      }
      for (const [a, b] of [[-0.06, -0.12], [0.14, 0.0], [-0.04, 0.12]]) add(ball(x - a, y - b, z - 1.28, 0.125), 12);
    }
  }
  return max(dist(), -z);
};

// Chocolate: three bars, the top one ribbed; string round them from a knot on the left, with the maker's tag.
const h38Bar = (x, y, z, a, b, turn, w0, w1, z0, z1) => {
  const X = abs((x - a) * cos(turn) + (y - b) * sin(turn)), Y = abs((y - b) * cos(turn) - (x - a) * sin(turn)), t = clamp((z - z0) / (z1 - z0)), w = w0 + (w1 - w0) * t;
  return smax(rect(X, Y, w, w, 0.08) * 0.94, abs(z - (z0 + z1) / 2) - (z1 - z0) / 2, 0.07);
};
const h38String = [
  [-0.76, 0.0, 1.24, 0.085, -0.4, 0.04, 1.28, 0.08, 0.2, 0.24, 1.26, 0.075, 0.72, 0.42, 1.2, 0.075, 0.92, 0.46, 0.72, 0.075, 1.06, 0.5, 0.2, 0.075],
  [-0.4, 0.0, 1.26, 0.075, 0.1, 0.02, 1.26, 0.075, 0.72, 0.02, 1.2, 0.075, 0.92, -0.04, 0.7, 0.075, 1.05, -0.08, 0.14, 0.075],
  [-0.76, 0.0, 1.24, 0.085, -0.94, -0.06, 0.8, 0.075, -1.06, -0.1, 0.3, 0.075],
  [-0.76, 0.0, 1.24, 0.085, -0.56, -0.36, 1.25, 0.075, -0.46, -0.7, 1.16, 0.07, -0.45, -1.0, 0.88, 0.065],
];
const h38Chocolate = (x, y, z) => {
  begin();
  add(h38Bar(x, y, z, 0, 0, 0, 1.02, 0.88, -0.1, 0.4), 0);
  add(h38Bar(x, y, z, 0.0, 0.02, 0.07, 0.95, 0.82, 0.34, 0.78), 0);
  const top = h38Bar(x, y, z, 0, 0, -0.02, 0.88, 0.7, 0.7, 1.2);
  if (min(dist(), top) > 0.35) return max(min(dist(), top) - 0.12, -z);
  add(top, 0);
  if (z > 0.95) carve(max(abs(every(x, 4, 0.29)) - 0.045 - 0.1 * max(0, z - 1.1), 1.0 - z), 0.03, 25);
  for (const v of h38String) { const d = tube(x, y, z, v); if (d < dist()) { add(d, 26); if (d < 0.03 && sin((x - z + 0.8 * y) * 38) < -0.35) { paint(-1, 27); swell(-0.012); } } }
  // The tag hangs down the front.
  if (y < -0.6) {
    const t = (z - 0.5) * 0.96 + (y + 1.08) * 0.27, n = -(y + 1.08) * 0.96 + (z - 0.5) * 0.27, u = x + 0.44 + 0.1 * t;
    const plate = max(abs(u) - 0.27, abs(t) - 0.42, (abs(u) + t - 0.53) * 0.7);
    add(smax(plate, abs(n) - 0.05, 0.03), 28);
    if (plate < -0.03 && n > 0) {
      const p = t + 0.02, q = -u; // the letters read upwards
      const D = min(line(p, q, -0.3, -0.13, -0.3, 0.13, 0.035), max(abs(disc(p + 0.3, q, 0.24, 0.13)) - 0.035, -0.3 - p));
      const F = min(line(p, q, 0.04, -0.13, 0.04, 0.13, 0.035), line(p, q, 0.04, 0.13, 0.27, 0.13, 0.035), line(p, q, 0.04, 0.0, 0.2, 0.0, 0.03));
      paint(min(D, F), 29);
    }
  }
  return max(dist(), -z);
};

model('9abbcba3', 'Dwarf Factory', 'Pastry House', 'body crust crack chip crumb icing dough pink glaze sugar sugarb sugarc berry cherry leaf vein base jam scoop juice cake syrup swirl puff nut groove rope twist tag letter', {
  crust: 'body', crack: 'crust', crumb: 'body', dough: 'body', pink: 'icing', sugarb: 'sugar', sugarc: 'sugar', juice: 'jam', scoop: 'body', cake: 'icing', puff: 'swirl', groove: 'body',
}, h38Cookies, { step: 0.6, defaults: { chip: '#35211c', berry: '#1f3f78', cherry: '#b8101c', leaf: '#1f6b40', vein: '#4a9468', rope: '#d0a878', twist: '#7a5434' }, shapes: {
  donuts: { map: h38Donuts, step: 0.6, of: (name, at) => at === 2 || at === 3 },
  cheesecake: { map: h38Cheesecake, step: 0.8, of: (name, at) => at === 4 || at === 5 },
  layers: { map: h38Layers, step: 0.6, of: (name, at) => at === 6 || at === 7 },
  chocolate: { map: h38Chocolate, step: 0.7, of: (name, at) => at === 8 || at === 9 },
} });

// --- Dwarf Factory: The Artist Bear --------------------------------------------------------------------------
// A bear on a picnic blanket, playing an electric guitar, cast into clear resin: under a round dome (DOM) or in a tall square key (SA).
// Round it a plush animal at its feet and another on the left, the guitar case with a mug on top, a box with the maker's initials.
// It all looks to the near corner: P runs to the right of that corner, Q away from it. The back walls of the resin are drawn, and
// the light it catches: two bows on the dome, the edges of the square key.

const h38Dome = (x, y, z) => { const k = 7 - 4.9 * smooth(0.3, 1.4, z), r = (abs(x) ** k + abs(y) ** k) ** (1 / k); return max(disc(r, max(z - 0.72, 0), 1, 1.18) * 0.92, -z); };
const h38Tall = (x, y, z) => cap(x, y, z, 0.7, 0.1, 0, 1.6);
const h38Close = (d) => { if (d < 0.1) return true; add(d, 0); return false; };

// The scene, on a floor at h = 0. kind.duck: the plush animals are ducks and not penguins; kind.panda: bow tie and black patches.
const h38Scene = (p, q, h, kind) => {
  const a = abs(p);
  if (h38Close(egg(p, q - 0.1, h - 0.45, 0.85, 0.95, 0.8))) {
    // The bear, sitting, legs out in front.
    add(egg(p, q - 0.1, h - 0.32, 0.43, 0.46, 0.4), 8);
    melt(egg(p, q - 0.2, h - 0.6, 0.35, 0.28, 0.26), 0.1, 8);
    melt(egg(p, q + 0.12, h - 0.27, 0.34, 0.32, 0.27), 0.1, 8);
    if (q < 0.1) paint(disc(p, h - 0.33, 0.25, 0.25), 9);
    melt(limb(p, q, h, -0.26, 0.0, 0.17, -0.5, -0.46, 0.15, 0.19, 0.15), 0.05, 10);
    melt(egg(p + 0.53, q + 0.53, h - 0.19, 0.15, 0.12, 0.18), 0.05, 10);
    melt(limb(p, q, h, 0.24, 0.0, 0.2, 0.42, -0.46, 0.24, 0.2, 0.16), 0.05, 10);
    melt(egg(p - 0.44, q + 0.53, h - 0.28, 0.16, 0.12, 0.18), 0.05, 10);
    // Head bent over the strings.
    const head = egg(p, q - 0.14, h - 0.82, 0.34, 0.28, 0.25);
    add(head, 8);
    add(egg(a - 0.26, q - 0.22, h - 1.0, 0.1, 0.07, 0.1), 10);
    if (kind.panda && q < 0.1 && head < 0.02) paint(disc((a - 0.16) * 0.9 + (h - 0.92) * 0.4, (h - 0.92) * 0.9 - (a - 0.16) * 0.4, 0.075, 0.045), 14);
    if (kind.spot && q < 0.1 && head < 0.02) paint(disc(a - 0.23, h - 0.88, 0.055), 13);
    add(egg(p, q + 0.1, h - 0.81, 0.155, 0.1, 0.1), 11);
    add(ball(p, q + 0.18, h - 0.86, 0.045), 12);
    // Arms: one hand on the strings, one on the neck.
    add(tube(p, q, h, [-0.3, 0.14, 0.68, 0.14, -0.53, -0.08, 0.6, 0.12, -0.43, -0.45, 0.58, 0.095]), 10);
    add(tube(p, q, h, [0.3, 0.14, 0.68, 0.14, 0.56, -0.06, 0.6, 0.12, 0.52, -0.42, 0.7, 0.1]), 10);
    if (kind.panda) add(min(egg(abs(p - 0.02) - 0.12, q + 0.14, h - 0.62, 0.12, 0.05, 0.075), ball(p - 0.02, q + 0.17, h - 0.62, 0.05)), 15);
    // The guitar.
    const x = (p + 0.2) * 0.985 + (h - 0.61) * 0.17, y = (h - 0.61) * 0.985 - (p + 0.2) * 0.17, n = -(q + 0.42) + 0.4 * y;
    if (n > -0.2) {
      const d = min(disc(x + 0.12, y - 0.01, 0.2, 0.165), disc(x - 0.08, y, 0.17, 0.11), line(x, y, 0, 0.09, 0.24, 0.145, 0.045), line(x, y, 0, -0.09, 0.22, -0.145, 0.045));
      add(smax(d, abs(n) - 0.05, 0.03), 16);
      if (d < 0.05 && n > 0) { paint(min(rect(x + 0.02, y, 0.18, 0.085, 0.04), line(x, y, 0, 0.06, 0.17, 0.105, 0.03)), 17); if (abs(y) < 0.052) paint(abs(every(x + 0.02, 3, 0.11)) - 0.017, 19); }
      add(box(x - 0.5, y, n - 0.05, 0.36, 0.036, 0.035, 0.01), 18);
      add(box(x - 0.93, y - 0.01, n - 0.04, 0.1, 0.06, 0.035, 0.02), 16);
    }
  }
  // The plush animal under the bear's foot, face to the left, and the other one on the left.
  if (h38Close(egg(p - 0.2, q + 0.74, h - 0.1, 0.55, 0.3, 0.3))) {
    add(egg(p - 0.3, q + 0.7, h - 0.09, 0.42, 0.17, 0.15), 20);
    melt(limb(p, q, h, 0.6, -0.66, 0.12, 0.76, -0.6, 0.22, 0.08, 0.03), 0.06, 20);
    add(ball(p + 0.04, q + 0.76, h - 0.13, 0.165), 21);
    if (kind.duck) add(egg(p + 0.17, q + 0.84, h - 0.08, 0.09, 0.07, 0.035), 22); else add(egg(p + 0.08, q + 0.92, h - 0.07, 0.055, 0.05, 0.035), 22);
    add(min(ball(p + 0.1, q + 0.89, h - 0.18, 0.032), ball(p - 0.02, q + 0.91, h - 0.18, 0.032)), 26);
  }
  if (h38Close(egg(p + 0.7, q - 0.2, h - 0.28, 0.28, 0.28, 0.42))) {
    add(egg(p + 0.68, q - 0.2, h - 0.2, 0.18, 0.18, 0.22), 23);
    add(ball(p + 0.7, q - 0.16, h - 0.46, 0.14), 23);
    add(egg(p + 0.76, q - 0.02, h - 0.44, 0.06, 0.07, 0.035), 22);
  }
  // The box: the initials are on the side that looks left.
  const X = (p - q) * 0.7071, Y = (p + q) * 0.7071;
  if (h38Close(box(X - 0.62, Y - 0.64, h - 0.27, 0.24, 0.24, 0.3))) {
    add(box(X - 0.62, Y - 0.64, h - 0.27, 0.21, 0.2, 0.28, 0.02), 24);
    const u = X - 0.62, v = h - 0.3;
    if (Y < 0.47) { paint(rect(u, v, 0.16, 0.2), 25); paint(min(line(u, v, -0.09, -0.09, -0.09, 0.09, 0.022), max(abs(disc(u + 0.09, v, 0.09, 0.1)) - 0.022, -0.09 - u), line(u, v, 0.05, -0.09, 0.05, 0.09, 0.022), line(u, v, 0.05, 0.09, 0.12, 0.09, 0.022), line(u, v, 0.05, 0.01, 0.1, 0.01, 0.02)), 26); }
    if (h > 0.5) paint(abs(X - 0.62) - 0.02, 26);
  }
  // The guitar case standing behind, the mug on it, a crate behind the head.
  if (h38Close(box(p - 0.46, q - 0.62, h - 0.45, 0.42, 0.3, 0.6))) {
    const u = (p - 0.5) * 0.9 - (q - 0.55) * 0.43, w = (q - 0.55) * 0.9 + (p - 0.5) * 0.43;
    const d = box(u, w, h - 0.36, 0.3, 0.13, 0.36, 0.06);
    add(d, 27);
    if (d < 0.02) { paint(abs(rect(u, h - 0.36, 0.22, 0.28, 0.05)) - 0.025, 28); paint(abs(w) - 0.022, 28); }
    const r = hypot(p - 0.44, q - 0.55);
    add(smax(r - 0.15, abs(h - 0.86) - 0.14, 0.03), 29);
    if (r < 0.1 && h > 0.9) paint(-1, 30);
  }
  if (kind.crate && h38Close(box(p + 0.02, q - 0.68, h - 0.5, 0.17, 0.14, 0.55))) { add(box(p + 0.02, q - 0.68, h - 0.5, 0.16, 0.13, 0.52, 0.02), 31); if (h > 0.98) paint(-1, 34); }
};

// Bows of light on the dome, given as they show in the photo: right of the middle, up from the foot, thickness.
const h38Lay = (v) => {
  const out = [];
  for (let i = 0; i < v.length; i += 3) for (let t = 3; t > -1; t -= 0.01) {
    const P = v[i], Q = v[i + 1] * 0.565 - t * 0.825, z = v[i + 1] * 0.825 + t * 0.565;
    if (h38Dome((P - Q) * 0.7071, (P + Q) * 0.7071, z) < 0) { out.push(P, Q, z, v[i + 2]); break; }
  }
  return out;
};
const h38Bows = [h38Lay([0.34, 1.86, 0.012, 0.5, 1.75, 0.026, 0.64, 1.58, 0.038, 0.73, 1.38, 0.044, 0.74, 1.18, 0.036, 0.66, 0.96, 0.012]), h38Lay([-0.52, 1.5, 0.01, -0.68, 1.32, 0.022, -0.74, 1.12, 0.024, -0.67, 0.92, 0.01])];
const h38Pits = [[0.02, 0.1, 0.24], [-1.02, 0.34, 0.13], [-0.4, 0.38, 0.075], [0.48, 0.2, 0.09], [0.86, 0.5, 0.12], [0.24, 0.46, 0.05]];

const h38Bear = (dome, kind) => {
  const floor = dome ? 0.74 : 0.72, size = dome ? 1.07 : 0.79, near = dome ? 0.08 : 0.04;
  const drape = [-1.3, 1.1, -1.12, 0.8, -0.76, 0.32, -0.42, 0.82, 0, 0.98, 0.42, 0.82, 0.74, 0.28, 1.0, 0.8, 1.2, 1.1].map((v, i) => (i % 2 ? v * floor : v));
  const scene = { ...kind, crate: !dome };
  return (x, y, z) => {
    const P = (x + y) * 0.7071, Q = (y - x) * 0.7071, g = dome ? h38Dome(x, y, z) : h38Tall(x, y, z);
    begin();
    if (g > 0.25) return g - 0.06;
    if (z > floor - 0.12) {
      h38Scene((P + 0.06) / size, (Q + near) / size, (z - floor) / size, scene);
      swell(dist() * (1 - size));
      carve(-g - 0.03, 0.02);
    } else add(max(0.1, floor - z), 0);
    // The ground, and the blanket over its near side.
    const land = smax(g, z - floor - 0.02 * sin(P * 5) * sin(Q * 4), 0.06);
    add(land, 0);
    if (land < 0.05 && dist() > land - 0.001) {
      const f = noise(x * 23, y * 23, z * 23, 3), t = clamp(z / floor);
      if (f < 0.16 + 0.48 * t) paint(-1, 1);
      if (kind.moon && Q < 0) for (const [a, b, r] of h38Pits) { const d = disc(P - a, z - b, r, r * 0.95); if (d < 0.03) { paint(-1, 3); paint(d, 2); swell(-0.02); } }
    }
    const top = z > floor - 0.05, cloth = top ? max(abs(P) - 1.02, Q - 0.36) : Q < -0.05 ? poly(P, z, drape) : 1;
    if (cloth < 0.1) {
      add(smax(cloth, land - 0.035, 0.03), 4);
      if (material() === 4 && dist() < 0.02) {
        if (kind.stripe) paint(sin(P * 27 + 0.8) * 0.1, 5);
        if (kind.spot) paint(min(disc(P + 0.76, z - 0.3, 0.17, 0.14), disc(P - 0.86, z - 0.62, 0.05, 0.06), disc(P + 0.28, z - 0.66, 0.08, 0.05)), 6);
        if (kind.hem && !top) paint(abs(cloth + 0.085) - 0.026, 7);
        if (kind.fleck && noise(x * 17, y * 17, z * 17, 8) > 0.67) paint(-1, 7);
      }
    }
    // The resin: its back walls, and the light on it.
    if (z > floor - 0.06) {
      const cut = 0.12 - Q + (dome ? 1.2 * max(0, z - 1.1) : 0);
      const wall = dome ? max(g, -g - 0.05, cut) : max(g, -rect(x, y - 0.025 * z, 0.945 - 0.1875 * z, 0.945 - 0.1875 * z, 0.12), z - 1.57, cut);
      add(wall, 32);
    }
    if (dome) { for (const v of h38Bows) add(tube(P, Q, z, v), 33); } else if (z > 0.6) {
      const a = abs(x), b = abs(y - 0.04), front = Q < 0.62 - 0.1 * abs(P) && (x > 0.62 || y < -0.58), t = front ? 0.018 : 0.028;
      add(hypot(max(a, b) - 0.685, max(min(a, b) - 0.62, 0), z - 1.575) - t, 33);
      if (Q < 0 && abs(P) < 0.4) add(limb(a, b, z, 0.655, 0.655, 1.57, 0.7, 0.7, 1.32, 0.022, 0.012), 33);
      else add(limb(a, b, z, 0.655, 0.655, 1.57, 0.82, 0.82, 0.7, 0.026, 0.02), 33);
    }
    return max(dist(), -z);
  };
};

model('a9f83c81', 'Dwarf Factory', 'The Artist Bear', 'body froth pit rim cloth stripe spot hem bear belly limb muzzle nose cheek patch scarf guitar guard neck pick toy face beak pal box label ink case trim mug hole crate glass glare lid', {
  froth: 'body', pit: 'body', rim: 'body', stripe: 'cloth', spot: 'cloth', hem: 'cloth', belly: 'bear', limb: 'bear', muzzle: 'belly', cheek: 'bear', patch: 'limb', scarf: 'guitar', face: 'toy', pal: 'toy', label: 'box', trim: 'case', hole: 'ink', lid: 'crate',
}, h38Bear(true, { stripe: true, duck: true }), { step: 0.6, defaults: { nose: '#2a2020', ink: '#1e1a1c', guard: '#f0eeea', pick: '#2a2628', beak: '#e08a28', glare: '#fafcfc', mug: '#d89a30' }, shapes: {
  square: { map: h38Bear(false, { stripe: true, duck: true }), of: (name, at) => at === 3 || at === 11 },
  spots: { map: h38Bear(true, { spot: true }), of: (name, at) => at === 0 },
  squarespots: { map: h38Bear(false, { spot: true }), of: (name, at) => at === 1 },
  stars: { map: h38Bear(true, { fleck: true }), of: (name, at) => at === 4 },
  squarestars: { map: h38Bear(false, { fleck: true }), of: (name, at) => at === 5 },
  panda: { map: h38Bear(true, { hem: true, panda: true, duck: true }), of: (name, at) => at === 6 },
  squarepanda: { map: h38Bear(false, { hem: true, panda: true, duck: true }), of: (name, at) => at === 7 },
  moon: { map: h38Bear(true, { moon: true }), of: (name, at) => at === 8 },
  squaremoon: { map: h38Bear(false, { moon: true }), of: (name, at) => at === 9 },
} });

// Both caps here are scenes cast in clear resin, sold in two keys: DOM, a round-cornered key under a dome, and SA, a sharp-cornered
// one with steep walls. The scene stands solid on its painted foot; of the resin only the back wall is left standing behind it.
let h39O = 0, h39P = 0, h39F = 0, h39Q = 9;       // inside the wall, place along the side, side (as in faces.js), way round from the front left corner
const h39H = 0.74;
const h39Stand = (x, y, z, sa) => {
  begin();
  const w = sa ? 1.03 - 0.2 * z : 1.02 - 0.04 * z - 0.1 * z * z, r = sa ? 0.1 : 0.34;
  h39O = rect(x, y, w, w, r);
  if (abs(y) > abs(x)) { h39F = y < 0 ? 1 : 3; h39P = y < 0 ? x : -x; } else { h39F = x < 0 ? 2 : 4; h39P = x < 0 ? -y : y; }
  h39Q = h39F === 1 ? h39P + 1 : h39F === 2 ? h39P - 1 : 9;
  add(smax(h39O * 0.96, max(z - h39H, -z), 0.06), 0);
  if (z > h39H - 0.04 && h39O < -0.08) paint(-1, 4);
  if (z > 0.5 && y > -0.4) {
    const g = sa ? smax(h39O * 0.96, z - 1.5, 0.1) : (hypot((abs(x) ** 3 + abs(y) ** 3) ** (1 / 3) / 0.93, (z - h39H) / 0.92) - 1) * 0.8;
    add(max(abs(g + 0.03) - 0.03, z - 0.78 - 1.15 * (y - 0.12), h39H - 0.06 - z) * 0.8, 5);
  }
};
/** Everything that hangs on the foot: near its wall, but above the desk. */
const h39Wall = (z) => dist() < 0.2 && z < h39H + 0.04 && h39O > -0.12;
const h39Lines = (u, v, l, r) => { let d = 9; for (let i = 0; i < l.length; i += 4) d = min(d, line(u, v, l[i], l[i + 1], l[i + 2], l[i + 3], r)); return d; };
const h39Near = (v, w) => abs(v / w - round(v / w)) * w;

// --- Dwarf Factory: Ink The Cat --------------------------------------
// Parts 0 to 18 are the same in every scene, 19 and on are its props.
/** Ink: a black cat with its head thrown back and its mouth wide open. */
const h39Cat = (x, y, z) => {
  const Y = y - 0.1, Q = z - 0.84, far = hypot(x - 0.04, Y, Q);
  if (far > 1.15) { add(far - 0.95, 6); return; }
  const v0 = Y * C + Q * S, n = Q * C - Y * S, u = (x - 0.04) * 0.99 + v0 * 0.12, v = v0 * 0.99 - (x - 0.04) * 0.12, a = abs(u);
  add(egg(x - 0.02, y - 0.04, z - 0.72, 0.66, 0.66, 0.3), 6);
  add(egg(u, v, n, 0.6, 0.6, 0.5), 6);
  // Ears.
  const e = smax(limb(a, v, n * 1.5, 0.36, 0.38, 0, 0.45, 0.69, 0.0, 0.19, 0.035), -n - 0.12, 0.05) * 0.8;
  melt(e, 0.06, 6);
  paint(max(e + 0.05, 0.03 - n, 0.46 - v), 7);
  if (n < 0) return;
  // The mouth, its lip, tongue and teeth.
  const m = disc(u, v + 0.17, 0.35, 0.32);
  if (m < 0.2) {
    const b = dist();
    carve(max(m, 0.12 - n), 0.04, 12);
    add(egg(u, v + 0.28, n - 0.12, 0.2, 0.17, 0.1), 13);
    add(smax(abs(m + 0.005) - 0.045, abs(b - 0.01) - 0.05, 0.04), 11);
    let t = 9;
    for (let i = 0; i < 6; i++) { const g = -2.75 + i * 0.47; t = min(t, egg(u - 0.29 * cos(g), v + 0.18 - 0.26 * sin(g), n - 0.42, 0.075, 0.075, 0.1)); }
    t = min(t, limb(a, v, n, 0.18, 0.11, 0.49, 0.16, -0.02, 0.5, 0.075, 0.035), egg(a - 0.3, v + 0.04, n - 0.4, 0.06, 0.07, 0.08));
    add(t, 10);
  }
  // Almond eyes with a slit, close to the nose.
  const p = a - 0.24, q = v - 0.31, eu = p * 0.86 + q * 0.5, ev = q * 0.86 - p * 0.5;
  const eye = max(hypot(eu, ev + 0.09), hypot(eu, ev - 0.09)) - 0.2;
  if (eye < 0.1) { raise(eye, 0.035, 8, 0.02); paint(max(line(eu, ev, -0.02, -0.08, -0.05, 0.08, 0.032), eye), 6); }
  add(egg(u, v - 0.16, n - 0.53, 0.06, 0.05, 0.05), 9);
};

/** The small white bird in its knitted hood that sits in every scene. `turn` is the way it looks: 0 towards us. */
const h39Bird = (x, y, z, px, py, pz, r, turn, wings = 0) => {
  const X = x - px, Y = y - py, Z = z - pz;
  const far = hypot(X, Y, Z);
  if (far > r * 2.6) { add(far - r * 2.1, 16); return; }
  const c = cos(turn), s = sin(turn), p = (X * c + Y * s) / r, q = (Y * c - X * s) / r, w = Z / r, v = q * 0.8 + w * 0.6, n = w * 0.8 - q * 0.6;
  add(egg(X, Y - r * 0.2, Z + r * 1.05, r * 1.1, r * 1.05, r), 16);
  add(hypot(p, v, n) * r - r, 14);
  add(max(hypot(p, v, n) - 1.14, 0.5 - v + 0.55 * n) * r * 0.85, 16);
  add(egg(p, v + 0.28, n - 0.98, 0.42, 0.24, 0.3) * r, 15);
  add(ball(abs(p) - 0.52, v - 0.22, n - 0.84, 0.17) * r, 18);
  if (wings) add(smax(egg(abs(p) - 0.95, v - 0.75, n + 0.1, 0.55, 0.3, 0.2), 0, 0.01) * r, 17);
};

/** A cloth that hangs over the front left corner, its tip pointing down; two pale lines run along its hem. */
const h39Corner = (z, w, tip, slope, m, hem) => {
  const d = max(abs(h39Q) - w, (tip + slope * abs(h39Q) - z) * 0.8, -0.2 - h39O);
  if (d < 0.2) { raise(d, 0.05, m); if (z < h39H) paint(max(min(abs(d + 0.1), abs(d + 0.17)) - 0.02, dist() - 0.03), hem); }
};
/** A flower lying in the leaning frame. */
const h39Flower = (u, v, n, r, k, petal, eye) => {
  const h = hypot(u, v), a = atan2(v, u), b = r * (0.72 + 0.3 * abs(cos(a * k)));
  add(smax(h - b, abs(n - 0.1 * h) - 0.03 - 0.02 * abs(cos(a * k)), 0.03) * 0.8, petal);
  add(egg(u, v, n - 0.03, r * 0.42, r * 0.42, 0.07), eye);
};
const h39Scale = (sa) => (sa ? 1.1 : 1);

// Crunchy Bakery: dark planks with lace round the edge, an orange and a green napkin, cheese, a loaf, a rolling pin; cream on the whiskers.
const h39Bakery = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  if (h39Wall(z)) {
    if (h39Near(h39P + 0.11, 0.24) < 0.022) { swell(-0.03); paint(-1, 1); }
    if (z > 0.35) {
      const s = 0.5 + 0.05 * abs(cos(h39P * 13)) - z;
      raise(max(s, -0.1 - h39O), 0.03, 3);
      paint(max(hypot(h39Near(h39P, 0.12), z - 0.61) - 0.026, s), 1);
    }
    if (h39F === 1) { const d = max(abs(x - 0.16) - 0.46, (0.2 + 0.7 * abs(x - 0.0) - z) * 0.8, -0.2 - h39O); raise(d, 0.035, 20); if (z < h39H) paint(max(min(abs(d + 0.1), abs(d + 0.17)) - 0.02, dist() - 0.03), 21); }
    h39Corner(z, 0.72, 0.24, 0.62, 19, 21);
  }
  if (z < 0.5) return max(dist(), -z);
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  h39Cat(x, y, z);
  // Cream whiskers that curl round the eyes.
  if (z > 0.8) { const Y = y - 0.1, Q = z - 0.84, u = abs(x - 0.02), v = Y * C + Q * S, n = Q * C - Y * S; add(tube(u, v, n, [0.06, 0.08, 0.55, 0.05, 0.26, 0.1, 0.52, 0.045, 0.42, 0.24, 0.42, 0.04, 0.46, 0.4, 0.36, 0.035, 0.36, 0.48, 0.36, 0.035]), 21); }
  // The pin across the corner.
  add(limb(x, y, z, -0.8, -0.16, 0.82, -0.22, -0.7, 0.82, 0.13), 22);
  add(limb(x, y, z, -0.84, -0.12, 0.82, -0.8, -0.16, 0.82, 0.09), 22);
  h39Bird(x, y, z, 0.06, -0.72, 0.92, 0.16, 0.2, 1);
  // Cheese with holes, noodles behind it, loaves on the right.
  const p = (x + 0.66) * 0.8 + (y - 0.24) * 0.6, q = (y - 0.24) * 0.8 - (x + 0.66) * 0.6;
  add(smax(smax(abs(p) - 0.13, abs(q) - 0.2 , 0.03), abs(z - 0.88 - 0.3 * q) - 0.17, 0.04), 23);
  if (material() === 23) paint(min(ball(p + 0.13, q + 0.05, z - 0.92, 0.06), ball(p - 0.02, q - 0.06, z - 1.12, 0.06), ball(p - 0.05, q + 0.2, z - 0.86, 0.05)), 24);
  add(coil(x + 0.56, y - 0.62, z - 0.96, 0.2, 2, 0.05), 23);
  for (const [a, b, c, t] of [[0.7, -0.5, 0.86, 0.5], [0.74, 0.06, 0.9, 1.4]]) {
    const X = x - a, Y = y - b, P = X * cos(t) + Y * sin(t), R = Y * cos(t) - X * sin(t);
    add(egg(P, R, z - c, 0.3, 0.17, 0.17) - (abs(sin(P * 13 + R * 5)) > 0.85 ? 0 : 0.015), 25);
    if (material() === 25 && abs(sin(P * 13 + R * 5)) > 0.85) paint(-1, 26);
  }
  add(egg(x - 0.42, y - 0.68, z - 0.96, 0.26, 0.17, 0.2) + 0.02 * sin(x * 30), 25);
  return max(dist(), -z);
};

// Dad's Drawer: an orange toolbox with a steel catch, a work glove, a chain tray for the bird, nuts, bolts, a wrench; a yellow tape on one eye.
const h39Hex = (u, v, r) => max(abs(u) * 0.866 + abs(v) * 0.5, abs(v)) - r;
const h39Nut = (x, y, z, px, py, pz, r, m) => { const X = x - px, Y = y - py, Z = z - pz, v = Y * 0.86 + Z * 0.5, n = Z * 0.86 - Y * 0.5; add(max(h39Hex(X, v, r), abs(n) - r * 0.55, r * 0.5 - hypot(X, v)), m); };
const h39Tools = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  if (h39Wall(z)) {
    if (h39F !== 2 && (abs(h39P - 0.3) < 0.03 || abs(h39P - 0.5) < 0.03) && z < 0.62) { swell(-0.04); paint(-1, 1); }
    if (h39F === 2 || h39F === 4) {
      const p = h39P + (h39F === 2 ? 0.05 : -0.05), b = rect(p, z - 0.36, 0.56, 0.22, 0.08);
      if (h39F === 2) { sink(b, 0.03, 1); raise(abs(rect(p + 0.1, z - 0.38, 0.27, 0.13, 0.04)) - 0.045, 0.06, 2); }
    }
    // The glove hangs out over the corner and along the front.
    raise(max(abs(h39Q + 0.02) - 0.2, 0.22 + 0.5 * abs(h39Q) - z, -0.3 - h39O), 0.06, 19);
    if (h39F === 1) raise(max(rect(x + 0.02, z - 0.72, 0.3, 0.12, 0.08), -0.3 - h39O), 0.07 + 0.015 * sin(x * 30), 19);
    raise(max(abs(hypot((h39Q + 0.14) , z - 0.2) - 0.09) - 0.03, z - 0.24), 0.07, 2);
  }
  if (z < 0.5) return max(dist(), -z);
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  h39Cat(x, y, z);
  // Tray: a loop of chain with the bird in it.
  const r = hypot((x + 0.46) * 0.7 - (y + 0.5) * 0.7, ((x + 0.46) * 0.7 + (y + 0.5) * 0.7) * 1.5);
  add((hypot(r - 0.36, z - 0.86) - 0.075 - 0.02 * sin(atan2(y + 0.5, x + 0.46) * 14)) * 0.65, 20);
  add(smax(r - 0.34, abs(z - 0.82) - 0.05, 0.03) * 0.65, 16);
  h39Bird(x, y, z, -0.46, -0.52, 1.0, 0.18, 0.3);
  // The wrench, its jaw at the cat's cheek, and a blue and red grip beside it.
  add(box((x + 0.62) * 0.8 + (y - 0.06) * 0.6, (y - 0.06) * 0.8 - (x + 0.62) * 0.6, z - 1.04, 0.09, 0.3, 0.05, 0.03), 21);
  add(max(abs(hypot(x + 0.46, y - 0.3, (z - 1.08) * 0.7) - 0.15) - 0.05, abs(z - 1.08) - 0.07), 21);
  add(ball(x + 0.62, y - 0.06, z - 1.08, 0.07), 22);
  add(limb(x, y, z, -0.8, -0.28, 0.84, -0.78, 0.0, 0.9, 0.08), 23);
  add(limb(x, y, z, -0.78, 0.02, 0.9, -0.77, 0.14, 0.92, 0.09), 24);
  // Nuts and bolts on the right.
  h39Nut(x, y, z, 0.68, -0.14, 1.0, 0.17, 22); h39Nut(x, y, z, 0.48, -0.66, 0.86, 0.16, 22); h39Nut(x, y, z, 0.76, 0.3, 0.98, 0.13, 22);
  add(limb(x, y, z, 0.7, -0.62, 0.84, 0.74, -0.42, 1.12, 0.07), 22);
  add(max(h39Hex(x - 0.74, y + 0.42, 0.13), abs(z - 1.13) - 0.06), 22);
  add(limb(x, y, z, 0.16, -0.72, 0.8, 0.36, -0.52, 0.9, 0.06), 21);
  add(limb(x, y, z, 0.56, 0.66, 0.9, 0.7, 0.44, 1.14, 0.07), 22);
  // The tape measure over one eye.
  const Y = y - 0.1, Q = z - 0.84, u = x + 0.24, v = Y * C + Q * S - 0.33, n = Q * C - Y * S - 0.5;
  add(smax(hypot(u, v) - 0.24, abs(n) - 0.05, 0.05), 25);
  add(hypot(hypot(u, v) - 0.2, n - 0.05) - 0.035, 25);
  add(egg(u, v, n - 0.05, 0.1, 0.1, 0.06), 26);
  return max(dist(), -z);
};

// Granny's Yarn: a wicker basket with a scalloped cloth, a red ribbon with a bow and green pompoms; balls of wool, knitting, a heart cushion.
const h39Yarn = (x, y, z, r, tilt, m) => { const b = hypot(x, y, z); add((b - r - 0.014 * sin((x * cos(tilt) + y * sin(tilt) + 0.6 * z) * 34)) * 0.9, m); };
const h39Weave = (z, w, h, m) => {
  const i = floor(z / h), p = h39P / w + (i & 1) * 0.5;
  swell(0.02 * abs(cos(p * PI))); if (h39Near(z, h) < 0.02 || h39Near(h39P + (i & 1) * w * 0.5, w) < 0.022) paint(-1, m);
};
const h39Wool = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  if (h39Wall(z)) {
    if (z < 0.6) h39Weave(z, 0.34, 0.16, 1);
    raise(max(0.32 + 0.1 * abs(sin(h39P * 8)) - z, -0.16 - h39O), 0.04, 3);
    raise(max(abs(z - 0.55) - 0.05, -0.2 - h39O), 0.05, 2);
  }
  if (z < 0.5) return max(dist(), -z);
  // The green cord round the edge, a pompom here and there.
  add(hypot(h39O + 0.09, z - 0.76) - 0.05 - 0.012 * sin(h39P * 40), 19);
  add(hypot(h39O + 0.05, z - 0.72, h39Near(h39P - 0.2, 0.46)) - 0.085, 19);
  if (y < -0.7) {
    const a = abs(x - 0.1), b = y + 0.98, c = z - 0.66;
    add(smax(egg(a - 0.25, b, c - 0.02, 0.25, 0.11, 0.17), 0.1 - a, 0.03) + 0.012 * sin(c * 40), 27);
    add(egg(a, b + 0.03, c, 0.09, 0.12, 0.09), 27);
    add(tube(a, b, c, [0.05, 0, -0.04, 0.06, 0.18, 0.02, -0.24, 0.06, 0.26, 0.03, -0.4, 0.04]), 27);
  }
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  h39Cat(x, y, z);
  h39Bird(x, y, z, -0.5, -0.52, 1.0, 0.18, 0.2);
  add(smax(egg(x + 0.5, y + 0.52, z - 0.84, 0.29, 0.29, 0.14) - 0.012 * sin(atan2(y + 0.52, x + 0.5) * 16), z - 0.95, 0.04), 16);
  // Cushion with hearts.
  const p = (x + 0.64) * 0.9 + (z - 0.98) * 0.44, q = y - 0.24, s = (z - 0.98) * 0.9 - (x + 0.64) * 0.44;
  add(smax(rect(q, s, 0.33 - 0.05 * cos(s * 8), 0.22 - 0.04 * cos(q * 6), 0.06), abs(p) - 0.13 + 0.7 * (q * q + s * s), 0.06) * 0.8, 20);
  if (material() === 20) { const a = q * 5 - round(q * 5), b = s * 5 - round(s * 5) + 0.1, h = abs(a); if (max(h * 0.8 - b * 0.7 - 0.2, hypot(h - 0.12, b - 0.08) - 0.2) < 0) paint(-1, 21); }
  // Knitting that runs from the mouth over the front, beads along its edge.
  if (x > -0.1) {
    const d = egg((x - 0.42) * 0.9 - (y + 0.4) * 0.44, (y + 0.4) * 0.9 + (x - 0.42) * 0.44, z - 0.82, 0.24, 0.46, 0.26);
    add(d - 0.016 * sin(x * 38) * sin((y + z) * 34), 22);
    add(tube(x, y, z, [0.12, -0.52, 0.94, 0.05, 0.2, -0.32, 1.12, 0.05, 0.4, -0.12, 1.16, 0.05]) - 0.025 * sin((x + y) * 40), 23);
    if (material() === 23 && sin((x + y) * 20) > 0) paint(-1, 24);
  }
  h39Yarn(x - 0.72, y + 0.12, z - 0.98, 0.24, 0.2, 25);
  h39Yarn(x - 0.52, y - 0.56, z - 1.04, 0.27, 1.2, 26);
  h39Yarn(x + 0.5, y - 0.66, z - 1.0, 0.16, 1.2, 22);
  add(ball(x - 0.66, y - 0.1, z - 1.2, 0.09), 24);
  return max(dist(), -z);
};

/** Leaning frame round a point: U across, V up, N towards us. */
let h39U = 0, h39V = 0, h39N = 0;
const h39Lean = (x, y, z, px, py, pz) => { h39U = x - px; h39V = (y - py) * C + (z - pz) * S; h39N = (z - pz) * C - (y - py) * S; return hypot(h39U, h39V, h39N); };
/** A strawberry with pips and a crown of leaves; it points from its crown along (dx, dy) in the leaning frame. */
const h39Berry = (u, v, n, dx, dy, r, red, leaf, pip) => {
  const p = u * dy - v * dx, q = u * dx + v * dy;
  if (hypot(u, v, n) > r * 2.4) { add(hypot(u, v, n) - r * 2, red); return; }
  add(egg(p, q - r * 0.5, n, r * (1.0 - 0.22 * q / r), r * 1.25, r * 0.9) * 0.8, red);
  if (material() === red && hypot(h39Near(p + (round(q / 0.13) & 1) * 0.06, 0.12), h39Near(q, 0.13)) < 0.024) paint(-1, pip);
  const a = atan2(p, q + r * 0.5), h = hypot(p, q + r * 0.5);
  add(smax(h - r * (0.55 + 0.5 * abs(cos(a * 2.5))), abs(n - r * 0.75 + h * 0.35) - 0.045, 0.03) * 0.7, leaf);
};
/** Leaves: a tuft of pointed blades round a point of the leaning frame. */
const h39Tuft = (u, v, n, r, k, m) => {
  const a = atan2(v, u), h = hypot(u, v), s = (2 * PI) / k, b = a - s * round(a / s);
  add((hypot(max(0, abs(h * sin(b)) - 0.27 * r * sin(clamp(h / r) * PI)), n - 0.1 * r - 0.5 * h + 0.6 * h * h / r, max(0, h - r)) - 0.03) * 0.7, m);
};
const h39Sunflower = (u, v, n, r, petal, disk) => {
  const h = hypot(u, v), a = atan2(v, u), c = abs(cos(a * 7)), d = abs(sin(a * 7));
  if (max(h - r, abs(n)) > 0.3) { add(max(h - r, abs(n)) - 0.1, petal); return; }
  add(smax(h - r * (0.74 + 0.28 * c), abs(n - 0.02 - 0.12 * h) - 0.04 - 0.03 * c, 0.03) * 0.7, petal);
  add(smax(h - r * (0.6 + 0.24 * d), abs(n - 0.08 - 0.1 * h) - 0.03 - 0.02 * d, 0.03) * 0.7, petal);
  add(egg(u, v, n - 0.06, r * 0.45, r * 0.45, 0.12) - 0.01 * sin(u * 44) * sin(v * 44), disk);
};

// Katy's Berry: a wooden tub with a riveted hoop, a coral napkin over the corner and a checked one in front; strawberries and white flowers.
const h39Berries = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  if (h39Wall(z)) {
    if (h39Near(h39P + 0.04 * sin(z * 9), 0.13) < 0.014) paint(-1, 1);
    raise(max(abs(z - 0.44) - 0.06, -0.2 - h39O), 0.03, 2);
    if (h39Near(h39P, 0.4) < 0.03 && abs(z - 0.44) < 0.03) paint(-1, 1);
    if (h39F !== 2) {
      const d = max(0.4 + 0.12 * sin(h39P * 3 + 1.4) - z, (h39F === 1 ? -0.5 : h39F === 3 ? 0.5 : -1.2) - h39P, -0.2 - h39O); raise(d, 0.05, 20);
      if (material() === 20) paint(max(min(h39Near(h39P, 0.24) - 0.055, h39Near(z - 1.2 * h39O, 0.24) - 0.055), dist() - 0.03), 19);
    }
    h39Corner(z, 0.66, 0.14, 0.66, 19, 21);
  }
  if (z < 0.5) return max(dist(), -z);
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  h39Cat(x, y, z);
  // Leaves on its head, blue round one eye.
  h39Lean(x, y, z, -0.22, 0.42, 1.36); h39Tuft(h39U, h39V, h39N, 0.3, 5, 23);
  { const Y = y - 0.1, Q = z - 0.84, u = x - 0.24, v = Y * C + Q * S - 0.4, n = Q * C - Y * S - 0.46; add(max(abs(hypot(u, v) - 0.17) - 0.03, abs(n) - 0.06, 0.02 - v - 0.6 * u), 26); }
  h39Bird(x, y, z, -0.68, 0.0, 1.02, 0.19, 0.3);
  h39Lean(x, y, z, -0.42, -0.6, 0.92); h39Berry(h39U, h39V, h39N, 0.96, 0.28, 0.21, 22, 23, 24);
  h39Lean(x, y, z, 0.76, -0.42, 0.96); h39Berry(h39U, h39V, h39N, -0.2, -0.98, 0.19, 22, 23, 24);
  h39Lean(x, y, z, 0.7, 0.22, 1.0); h39Berry(h39U, h39V, h39N, 0.3, 0.9, 0.18, 22, 23, 24);
  h39Lean(x, y, z, -0.78, -0.3, 0.84); h39Berry(h39U, h39V, h39N, -0.2, 0.98, 0.14, 22, 23, 24);
  h39Lean(x, y, z, 0.5, -0.7, 0.98); h39Flower(h39U, h39V, h39N, 0.19, 2.5, 25, 24);
  h39Lean(x, y, z, 0.12, -0.74, 0.92); h39Flower(h39U, h39V, h39N, 0.16, 2.5, 25, 24);
  h39Lean(x, y, z, 0.3, -0.58, 0.9); h39Tuft(h39U, h39V, h39N, 0.24, 5, 23);
  add(egg(x + 0.52, y - 0.64, z - 0.86, 0.3, 0.2, 0.2) - 0.03 * sin(x * 24) * sin(y * 24 + z * 20), 23);
  add(egg(x - 0.46, y - 0.66, z - 0.9, 0.34, 0.2, 0.24) - 0.03 * sin(x * 24) * sin(y * 24 + z * 20), 23);
  return max(dist(), -z);
};

// Mum's Garden: a basket of broad woven strips with a rope handle, a fence, grass; a sign with NO in front, sunflowers, the bird on one of them.
const h39Garden = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  if (h39Wall(z)) {
    if (z < 0.56) h39Weave(z, 0.44, 0.19, 1);
    raise(max(0.58 - z, -0.14 - h39O), 0.045, 2);
    if (abs(z - 0.655) < 0.016) paint(dist() - 0.03, 1);
    // Grass along the foot, thickest at the corner, and a flower in it.
    raise(max(z - 0.16 - 0.05 * sin(h39P * 21) - 0.05 * sin(h39P * 13 + 1) - 0.12 * max(0, 0.6 - abs(h39Q)), -0.2 - h39O), 0.05, 19);
    if (h39F === 1) {
      raise(max(hypot(x + 0.62, z - 0.2) - 0.075), 0.08, 20); paint(max(hypot(x + 0.62, z - 0.2) - 0.03, dist() - 0.03), 21);
      // A dab of mint paint on the wall.
      raise(rect(x - 0.6, z - 0.5, 0.16, 0.16, 0.05) - 0.02 * sin(x * 40), 0.08, 23);
    }
    if (h39F === 2 || h39F === 4) raise(max(abs(disc(h39P, z - 0.56, 0.3, 0.32)) - 0.045, z - 0.56), 0.07 + 0.012 * sin(atan2(z - 0.56, h39P) * 22), 24);
  }
  // The sign on its two cords, tipped up a little so that it can be read.
  if (y < -0.6) {
    const u = x + 0.02, v = (z - 0.42) * 0.86 + (y + 1.0) * 0.5, n = (z - 0.42) * 0.5 - (y + 1.0) * 0.86, w = v - 0.05 * u;
    add(box(u, w, n, 0.42, 0.2, 0.05, 0.02), 22);
    add(max(abs(abs(u) - 0.24) - 0.03, abs(n + 0.02) - 0.03, abs(v - 0.2) - 0.16), 22);
    if (n > 0.03 && dist() < 0.02) paint(min(h39Lines(u, w, [-0.29, -0.11, -0.29, 0.11, -0.29, 0.11, -0.07, -0.11, -0.07, -0.11, -0.07, 0.11], 0.036), abs(disc(u - 0.2, w, 0.11, 0.11)) - 0.036), 1);
  }
  if (z < 0.5) return max(dist(), -z);
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  h39Cat(x, y, z);
  // A bow of mint beads at one ear.
  add(min(ball(x + 0.24, y - 0.44, z - 1.36, 0.07), ball(x + 0.36, y - 0.36, z - 1.32, 0.085), ball(x + 0.16, y - 0.52, z - 1.38, 0.075)), 17);
  // Undergrowth, the fence on the left.
  const o = rect(x, y, 0.82, 0.82, 0.3);
  add((hypot(o, z - 0.76) - 0.12 - 0.045 * sin(x * 19 + z * 8) * sin(y * 21)) * 0.7, 19);
  const f = x + 0.76 - 0.1 * (y + 0.2), g = h39Near(y + 0.12, 0.21);
  if (y < 0.36 && y > -0.62) add(smax(g - 0.08 + max(0, z - 1.02) * 0.6, max(abs(f) - 0.04, z - 1.12, -0.6 - y, y - 0.3), 0.03), 25);
  h39Lean(x, y, z, -0.24, -0.62, 0.94); h39Sunflower(h39U, h39V, h39N, 0.4, 21, 26);
  h39Bird(x, y, z, -0.22, -0.66, 1.1, 0.17, 0.0, 1);
  const w = (x - 0.72) * 0.8 + (z - 1.02) * 0.6, s = (z - 1.02) * 0.8 - (x - 0.72) * 0.6;
  h39Sunflower(-(y - 0.02) * 0.94 - s * 0.3, s * 0.94 - (y - 0.02) * 0.3, w, 0.36, 21, 26);
  h39Lean(x, y, z, -0.5, 0.66, 1.06); h39Sunflower(h39U, h39V, h39N, 0.24, 21, 26);
  h39Lean(x, y, z, 0.48, 0.7, 1.1); h39Sunflower(h39U, h39V, h39N, 0.24, 21, 26);
  h39Lean(x, y, z, 0.42, -0.72, 0.92); h39Flower(h39U, h39V, h39N, 0.13, 2.5, 20, 21);
  add(ball(x - 0.04, y - 0.72, z - 1.06, 0.18), 27);
  return max(dist(), -z);
};

// Wrong Cart: a green shopping basket with a yellow rim, a dark strap and a yellow M; the cat has a drumstick in its mouth, milk, tomatoes and carrots round it.
const h39Cart = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  if (h39Wall(z)) {
    if (z < 0.56) {
      if (h39F === 1 || h39F === 3) { if (h39Near(z, 0.1) < 0.022 && abs(x) < 0.76 && abs(x) > 0.24) { swell(-0.03); paint(-1, 1); } }
      else if (h39Near(h39P, 0.15) < 0.03 && abs(h39P) < 0.8) { swell(-0.04); paint(-1, 1); }
    }
    raise(max(0.64 - z, -0.12 - h39O), 0.05, 2);
    // The strap runs round the basket and climbs over the rim in front.
    const c = h39F === 1 ? 0.42 + 0.34 * smooth(0.0, 0.34, x) - 0.34 * smooth(0.42, 0.62, x) : 0.42;
    raise(max(abs(z - c) - 0.05, -0.2 - h39O), 0.07, 19);
  }
  // The badge.
  if (y < -0.6) {
    const u = x + 0.06, v = (z - 0.26) * 0.86 + (y + 1.04) * 0.5, n = (z - 0.26) * 0.5 - (y + 1.04) * 0.86;
    add(box(u, v, n, 0.24, 0.19, 0.04, 0.02), 2);
    if (n > 0.02 && dist() < 0.02) paint(h39Lines(u, v, [-0.12, -0.1, -0.12, 0.1, -0.12, 0.1, 0, -0.02, 0, -0.02, 0.12, 0.1, 0.12, 0.1, 0.12, -0.1], 0.033), 1);
  }
  if (z < 0.5) return max(dist(), -z);
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  h39Cat(x, y, z);
  // A drumstick between its teeth, something blue at the ear.
  const d = h39Lean(x, y, z, -0.1, -0.02, 1.1);
  if (d < 0.9) {
    const u = h39U, v = h39V, n = h39N;
    add(limb(u, v, n, 0.2, 0.0, -0.06, -0.12, -0.26, 0.16, 0.17, 0.2) - 0.012 * sin((u + v) * 30), 20);
    add(limb(u, v, n, -0.08, -0.16, 0.18, -0.24, -0.34, 0.3, 0.16, 0.06), 21);
    add(min(ball(u + 0.26, v + 0.42, n - 0.36, 0.07), ball(u + 0.34, v + 0.34, n - 0.36, 0.07)), 10);
  } else add(d - 0.7, 20);
  add(egg(x + 0.42, y - 0.46, z - 1.26, 0.13, 0.13, 0.1), 22);
  // Milk carton at the corner, a bunch of herbs beside it.
  const p = (x + 0.46) * 0.8 - (y + 0.52) * 0.6, q = (y + 0.52) * 0.8 + (x + 0.46) * 0.6;
  add(box(p, q, z - 0.86, 0.27, 0.17, 0.17, 0.03), 23);
  add(smax(box(p, q, z - 1.04, 0.27, 0.16, 0.08, 0.02), abs(q) * 0.7 + (z - 1.04) * 0.8 - 0.07, 0.02), 24);
  if (material() === 23 && abs(z - 0.9) < 0.035) paint(-1, 22);
  for (let i = 0; i < 5; i++) add(limb(x, y, z, 0.0, -0.66, 0.8, -0.14 + 0.09 * i, -0.8 + 0.03 * (i & 1), 0.98 - 0.03 * (i & 1), 0.035), 25);
  h39Bird(x, y, z, 0.54, -0.52, 1.1, 0.22, 0.35, 1);
  // Tomatoes on the left, a pumpkin and pineapple behind them, carrots on the right, cabbage at the back.
  for (const [a, b, c, r] of [[-0.74, -0.1, 0.9, 0.19], [-0.7, 0.26, 0.96, 0.17]]) { add(egg(x - a, y - b, z - c, r, r, r * 0.88), 26); h39Lean(x, y, z, a, b - 0.05, c + 0.1); h39Tuft(h39U, h39V, h39N, 0.13, 5, 25); }
  add(egg(x + 0.52, y - 0.62, z - 1.0, 0.24, 0.22, 0.24) - 0.02 * abs(sin(atan2(y - 0.62, x + 0.52) * 4)), 27);
  h39Lean(x, y, z, -0.52, 0.6, 1.26); h39Tuft(h39U, h39V, h39N, 0.15, 6, 25);
  add(min(limb(x, y, z, 0.8, -0.24, 0.84, 0.74, 0.42, 1.06, 0.06, 0.13), limb(x, y, z, 0.62, 0.0, 0.9, 0.62, 0.56, 1.08, 0.05, 0.12)) - 0.01 * sin((y + z) * 40), 27);
  add((egg(x - 0.34, y - 0.72, z - 1.02, 0.4, 0.16, 0.3) - 0.045 * abs(sin(x * 13 + z * 6))) * 0.8, 28);
  return max(dist(), -z);
};

// The colors of a prop come from its scene, so the props are a palette: p1 is part 19.
model('622df16b', 'Dwarf Factory', 'Ink The Cat', 'body seam rim trim floor glass cat ear eye nose tooth lip mouth tongue bird beak hood wing pip p1 p2 p3 p4 p5 p6 p7 p8 p9 p10 p11 p12 p13 p14', {
  seam: 'body', rim: 'body', trim: 'rim', floor: 'cat', glass: 'body', ear: 'cat', eye: 'body', nose: 'ear', tooth: 'eye', lip: 'nose', mouth: 'lip', tongue: 'mouth', bird: 'eye', beak: 'ear', hood: 'bird', wing: 'hood', pip: 'cat',
  p1: 'body', p2: 'body', p3: 'body', p4: 'body', p5: 'body', p6: 'body', p7: 'body', p8: 'body', p9: 'body', p10: 'body', p11: 'body', p12: 'body', p13: 'body', p14: 'body',
}, h39Bakery(0), {
  step: 0.6, shapes: {
    bakerySA: { map: h39Bakery(1), of: (name, at) => at === 1 },
    tools: { map: h39Tools(0), of: (name, at) => at === 2 },
    toolsSA: { map: h39Tools(1), of: (name, at) => at === 3 },
    wool: { map: h39Wool(0), of: (name, at) => at === 4 },
    woolSA: { map: h39Wool(1), of: (name, at) => at === 5 },
    berries: { map: h39Berries(0), of: (name, at) => at === 6 },
    berriesSA: { map: h39Berries(1), of: (name, at) => at === 7 },
    garden: { map: h39Garden(0), of: (name, at) => at === 8 },
    gardenSA: { map: h39Garden(1), of: (name, at) => at === 9 },
    cart: { map: h39Cart(0), of: (name, at) => at === 10 },
    cartSA: { map: h39Cart(1), of: (name, at) => at === 11 },
  },
});

// --- Dwarf Factory: Another Duckieverse ------------------------------
// Parts 0 to 10 are the same in every scene, 11 and on are its props.
/** A duck's head, r across, seen from the front: U, V, N become its leaning frame in units of r. Bill low and flat, cheeks round. */
const h39Head = (x, y, z, px, py, pz, r, turn, m = 6, bill = 7) => {
  const X = x - px, Y = y - py, c = cos(turn), s = sin(turn);
  const far = h39Lean(X * c + Y * s, Y * c - X * s, z - pz, 0, 0, 0);
  h39U /= r; h39V /= r; h39N /= r;
  if (far > r * 2) { add(far - r * 1.4, m); return false; }
  add(egg(h39U, h39V, h39N, 1, 0.98, 0.95) * r, m);
  melt(egg(abs(h39U) - 0.5, h39V + 0.35, h39N - 0.35, 0.5, 0.45, 0.5) * r, 0.08, m);
  add(egg(h39U, h39V + 0.3 + 0.35 * h39U * h39U, h39N - 1.02, 0.44, 0.17, 0.42) * r, bill);
  add(egg(h39U, h39V + 0.52, h39N - 0.92, 0.3, 0.12, 0.32) * r, bill);
  return true;
};
const h39Check = (u, v, w) => ((floor(u / w) + floor(v / w)) & 1) === 0;

// Mad Quacker: a tree stump with moss, checked cloths hung over it, cookies and toadstools; the duck in a teal topper with a spiral
// eyeglass and a bow of striped candy.
const h39Hatter = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  if (h39Wall(z)) {
    if (dist() < 0.08) { const b = sin(h39P * 19 + 2.6 * noise(h39P * 2.4, z * 1.6, h39F, 5)); swell(0.035 * b); if (b < -0.62) paint(-1, 1); }
    // Moss at the front corner and in a few places along the foot.
    raise(max(z + 0.06 - 0.36 * max(0, 1 - abs(h39Q) / 0.4) - 0.3 * max(0, 1 - abs(h39Near(h39P - 0.42, 0.9)) / 0.3) - 0.03 * sin(h39P * 31), -0.2 - h39O) * 0.6, 0.06, 11);
    // The cloth: one corner of it hangs in front, one at each side.
    const a = abs(h39P - (h39F === 1 ? 0.3 : 0.24)), d = max(a - 0.36, (0.22 + 0.9 * a - z) * 0.75);
    raise(d, 0.05, 13); if (material() === 13 && h39Check(h39P - 0.02, z - h39O, 0.27)) paint(-1, 14);
    if (h39F === 2) {
      const u = h39P - 0.02, v = z - 0.32 + 0.12 * u, d = max(rect(u, v, 0.56, 0.17, 0.02), 0.6 * abs(v) + u - 0.56);
      raise(d, 0.11, 12);
      if (material() === 12 && dist() < 0.02) paint(max(h39Lines(u, v, [-0.42, 0.13, -0.26, 0.13, -0.34, 0.13, -0.34, 0, -0.2, 0.13, -0.2, 0, -0.08, 0.13, -0.08, 0, -0.2, 0.07, -0.08, 0.07, 0.02, 0.13, 0.02, 0, 0.12, 0.12, 0.22, 0.02, -0.06, -0.03, 0.0, -0.13, 0.0, -0.13, 0.05, -0.05, 0.05, -0.05, 0.1, -0.13, 0.1, -0.13, 0.16, -0.03, 0.2, -0.13, 0.25, -0.03, 0.25, -0.03, 0.3, -0.13, 0.34, -0.03, 0.39, -0.08, 0.39, -0.08, 0.44, -0.03, 0.39, -0.08, 0.39, -0.13], 0.02), dist() - 0.03), 1);
    }
  }
  if (z < 0.5) return max(dist(), -z);
  if (material() === 4) paint(-1, h39Check(x, y, 0.27) ? 14 : 13);
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  // The duck sits in a teal cup of a coat.
  add(egg(x, y - 0.06, z - 0.86, 0.46, 0.46, 0.32), 6);
  if (material() === 6 && z < 0.94 - 0.2 * x) paint(-1, 10);
  if (h39Head(x, y, z, -0.02, 0.0, 1.18, 0.33, 0.25)) {
    const u = h39U, v = h39V, n = h39N, r = 0.33;
    add(ball(u + 0.42, v - 0.1, n - 0.86, 0.13) * r, 14);
    // Eyeglass.
    const p = u - 0.5, q = v - 0.18, h = hypot(p, q);
    add(smax(h - 0.42, abs(n - 0.9) - 0.12, 0.05) * r, 13);
    if (material() === 13 && n > 0.95) paint(max(min(coil(p, q, 0, 0.36, 1.6, 0.055, 0.2), abs(h - 0.4) - 0.06)), 14);
    // Topper, tipped to one side.
    const a = (u + 0.2) * 0.94 + (v - 0.7) * 0.34, b = (v - 0.7) * 0.94 - (u + 0.2) * 0.34, m = n - 0.12;
    add(smax(hypot(a, m) - 0.94, abs(b) - 0.08, 0.06) * r, 9);
    add(smax(hypot(a, m) - 0.62 - 0.12 * b, max(-b, b - 0.98), 0.06) * r, 9);
    if (material() === 9 && b > 0.06 && b < 0.26) paint(-1, 10);
    // Tufts at the ears.
    add(min(limb(u, v, n, 0.8, 0.3, 0.2, 1.2, 0.7, 0.2, 0.16, 0.05), limb(u, v, n, 0.8, 0.2, 0.2, 1.35, 0.35, 0.2, 0.16, 0.05), limb(u, v, n, -0.85, 0.1, 0.2, -1.3, 0.2, 0.2, 0.16, 0.05)) * r, 7);
  }
  // Bow of striped candy under the bill.
  h39Lean(x, y, z, 0.1, -0.4, 0.98);
  { const u = h39U * 0.94 + h39V * 0.34, v = h39V * 0.94 - h39U * 0.34, a = abs(u);
    add(egg(a - 0.21, v, h39N, 0.21, 0.19, 0.15), 15); if (material() === 15 && h39Near(v + 0.12 * a, 0.15) < 0.034) paint(-1, 13);
    add(ball(u, v, h39N - 0.06, 0.07), 15); }
  // Cookies, one with a bite out of it.
  for (const [a, b, c, i] of [[-0.34, -0.5, 0.96, 0], [-0.1, -0.68, 0.94, 1]]) {
    h39Lean(x, y, z, a, b, c); const u = h39U, v = h39V, n = h39N;
    let d = smax(hypot(u, v) - 0.21, abs(n) - 0.04, 0.04); if (i) d = max(d, 0.1 - hypot(u - 0.2, v - 0.12));
    add(d, 16); if (material() === 16) paint(min(hypot(u + 0.09, v - 0.07), hypot(u - 0.03, v - 0.11), hypot(u - 0.08, v + 0.05), hypot(u + 0.04, v + 0.07), hypot(u + 0.13, v + 0.06)) - 0.033, 17);
  }
  // Toadstools at the corner.
  for (const [a, b, c, r] of [[-0.6, -0.66, 0.9, 0.2], [-0.78, -0.36, 0.86, 0.15]]) {
    h39Lean(x, y, z, a, b, c); add(smax(ball(h39U, h39V, h39N, r), -h39N - 0.02, 0.04), 18);
    if (material() === 18) paint(hypot(h39Near(h39U + (round(h39V / 0.1) & 1) * 0.05, 0.1), h39Near(h39V, 0.1)) - 0.028, 13);
  }
  // Red sleeve with a white cuff and a pink hand reaching round from behind, a teal pot, a yellow fringe.
  add(tube(x, y, z, [0.5, 0.74, 1.02, 0.13, 0.1, 0.78, 1.08, 0.13, -0.36, 0.66, 1.04, 0.13, -0.56, 0.44, 1.0, 0.11]), 18);
  add(limb(x, y, z, -0.58, 0.42, 1.0, -0.6, 0.36, 1.0, 0.13), 13);
  add(min(limb(x, y, z, -0.6, 0.36, 1.0, -0.54, 0.08, 1.04, 0.08), limb(x, y, z, -0.6, 0.3, 1.0, -0.7, 0.06, 0.98, 0.05), limb(x, y, z, -0.6, 0.34, 1.06, -0.42, 0.16, 1.16, 0.05)), 19);
  add(egg(x - 0.62, y - 0.42, z - 0.96, 0.21, 0.21, 0.2), 20); add(ring(x - 0.62, y - 0.42, z - 1.1, 0.13, 0.04), 13);
  add(egg(x + 0.8, y - 0.2, z - 0.86, 0.14, 0.24, 0.24) + 0.02 * sin(y * 40), 21);
  return max(dist(), -z);
};

// El Quacko: a wrestling ring with ropes, red posts and flames on its skirt; dust, stars and a BAM, a masked duck flying in.
const h39BamStar = [];
for (let i = 0; i < 18; i++) { const a = (i / 18) * 2 * PI, r = i & 1 ? 0.8 : 1.12; h39BamStar.push(0.44 * r * cos(a) * (1 + 0.1 * cos(2 * a)), 0.36 * r * sin(a)); }
const h39Star = (u, v, r) => { const a = atan2(u, v), s = (2 * PI) / 5, b = abs(a - s * round(a / s)), h = hypot(u, v); return (h * cos(b) + h * sin(b) * 1.3 - r) * 0.6; };
const h39Ring = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  const cx = abs(x) - 0.84, cy = abs(y) - 0.84, q = max(abs(x), abs(y));
  if (h39Wall(z)) {
    if (abs(h39P) < 0.72) {
      const f = (p, h, w) => h * (0.3 + 0.7 * abs(((p / w) % 1 + 1) % 1 - 0.5) * 2) + 0.06 * sin(p * 9) - z;
      const p = h39P + 0.09 * sin(z * 15);
      paint(-f(p, 0.47, 0.29), 11); paint(-f(p + 0.03, 0.27, 0.29), 12);
    }
    raise(max(abs(z - 0.52) - 0.03, -0.2 - h39O), 0.03, 2);
  }
  // Two ropes, blue and white, and the corner pads.
  if (z > 0.4) for (const [h, i] of [[0.64, 0.02], [0.77, 0.06]]) { add(hypot(h39O + i, z - h) - 0.055, 13); if (material() === 13 && ((h39P * 7.5 + z * 6) % 1 + 1) % 1 < 0.45) paint(-1, 14); }
  add(max(hypot(cx - 0.02 + 0.08 * z, cy - 0.02 + 0.08 * z) - 0.15, z - 0.6, -z), 0);
  add(limb(abs(x), abs(y), z, 0.86, 0.86, 0.5, 0.8, 0.8, 0.8, 0.1), 15);
  add(ball(abs(x) - 0.8, abs(y) - 0.8, z - 0.9, 0.12), 15);
  if (z < 0.5) return max(dist(), -z);
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  // Dust.
  if (z > 1.5 || q > 1.2) add(max(z - 1.24, q - 0.95), 16);
  else {
    let d = 9;
    for (const [a, b, c, r] of [[-0.56, -0.22, 0.86, 0.22], [-0.2, -0.52, 0.8, 0.2], [0.2, -0.56, 0.8, 0.22], [0.52, -0.6, 0.78, 0.18], [0.6, -0.1, 0.84, 0.24], [0.06, -0.16, 0.86, 0.24], [0.62, 0.36, 0.9, 0.24], [0.1, 0.66, 0.92, 0.28], [-0.62, 0.3, 0.86, 0.2], [0.44, 0.68, 0.98, 0.2]]) d = smin(d, ball(x - a, y - b, z - c, r), 0.06);
    add(d, 16);
  }
  // The duck, its yellow suit piped in red, a teal mask with an orange ring round the eye.
  add(egg(x + 0.32, y - 0.08, z - 1.06, 0.3, 0.32, 0.28), 6);
  add(egg((x + 0.58) * 0.9 + (y + 0.02) * 0.4, (y + 0.02) * 0.9 - (x + 0.58) * 0.4, z - 1.06, 0.13, 0.24, 0.2), 6);
  if (material() === 6 && (abs(ball(x + 0.32, y + 0.14, z - 1.24, 0.24)) < 0.035 || abs(x + 0.5 + 0.2 * y) < 0.03)) paint(-1, 18);
  add(egg(x + 0.2, y + 0.24, z - 1.0, 0.17, 0.1, 0.14), 18);
  if (h39Head(x, y, z, -0.26, 0.34, 1.28, 0.25, 0.3, 9)) {
    const u = h39U, v = h39V, n = h39N, r = 0.25;
    add(hypot(hypot(abs(u) - 0.42, v - 0.2) - 0.27, n - 0.84) * r - 0.03, 7); add(egg(abs(u) - 0.42, v - 0.2, n - 0.82, 0.2, 0.2, 0.14) * r, 8);
    if (material() === 8) paint((hypot(abs(u) - 0.4, v - 0.16) - 0.13) * r, 1);
    add(min(limb(u, v, n, 0, 0.8, 0.2, 0.3, 1.45, 0.1, 0.2, 0.06), limb(u, v, n, 0, 0.8, 0.2, -0.3, 1.4, 0.1, 0.2, 0.06)) * r, 7);
  }
  // BAM!
  const d = h39Lean(x, y, z, 0.4, 0.22, 1.2);
  if (d < 0.75) {
    const u = h39U * 0.94 + h39V * 0.34, v = h39V * 0.94 - h39U * 0.34, n = h39N;
    add(smax(poly(u, v, h39BamStar), abs(n) - 0.05, 0.02), 17);
    add(smax(rect(u, v - 0.12 * u, 0.4, 0.2, 0.02), abs(n - 0.05) - 0.04, 0.02), 1);
    if (n > 0.06 && material() === 1 && dist() < 0.02) paint(h39Lines(u, v - 0.12 * u, [-0.33, -0.13, -0.33, 0.13, -0.33, 0.13, -0.21, 0.08, -0.21, 0.08, -0.31, 0, -0.31, 0, -0.19, -0.07, -0.19, -0.07, -0.33, -0.13, -0.13, -0.13, -0.05, 0.13, -0.05, 0.13, 0.03, -0.13, -0.08, -0.05, 0, -0.05, 0.1, -0.13, 0.1, 0.13, 0.1, 0.13, 0.17, 0, 0.17, 0, 0.24, 0.13, 0.24, 0.13, 0.24, -0.13, 0.33, 0.14, 0.33, -0.02, 0.33, -0.12, 0.33, -0.13], 0.032), 12);
  } else add(d - 0.6, 17);
  // The one it lands on: green shirt, bright mask, on its back.
  add(egg(x - 0.6, y + 0.44, z - 0.96, 0.17, 0.2, 0.16), 19);
  if (h39Head(x, y, z, 0.66, -0.2, 1.1, 0.16, -0.6)) { if (material() === 6) paint(0.1 - h39V, 19); add(egg(abs(h39U) - 0.42, h39V - 0.2, h39N - 0.8, 0.3, 0.26, 0.2) * 0.16, 18); add(ball(abs(h39U) - 0.42, h39V - 0.2, h39N - 0.98, 0.16) * 0.16, 1); }
  // A folded chair and stars.
  add(min(limb(x, y, z, -0.78, -0.24, 1.02, -0.24, -0.66, 1.0, 0.035), limb(x, y, z, -0.7, -0.12, 1.08, -0.16, -0.52, 1.06, 0.035), limb(x, y, z, -0.78, -0.24, 1.02, -0.16, -0.5, 1.08, 0.03), limb(x, y, z, -0.7, -0.12, 1.08, -0.24, -0.66, 1.0, 0.03)), 8);
  add(box((x + 0.62) * 0.8 - (y + 0.28) * 0.6, (y + 0.28) * 0.8 + (x + 0.62) * 0.6, z - 1.05, 0.14, 0.12, 0.025, 0.02), 8);
  for (const [a, b, c] of [[-0.02, -0.5, 1.08], [0.3, -0.68, 1.02], [-0.04, -0.24, 1.04]]) { h39Lean(x, y, z, a, b, c); add(smax(h39Star(h39U, h39V, 0.13), abs(h39N) - 0.03, 0.02), 12); }
  return max(dist(), -z);
};

// Quacking Dead: a house with brick walls and teal tiles; the hopping corpse in its blue robe, a paper charm on its face, roast ducks
// and pale ghosts round it. The same charm, larger, hangs over the wall in front.
const h39Glyph = [-0.1, 0.36, -0.02, 0.26, -0.02, 0.26, -0.1, 0.18, 0.04, 0.36, 0.1, 0.27, 0.1, 0.27, 0.04, 0.18, -0.09, 0.1, 0.09, -0.06, 0.09, 0.1, -0.09, -0.06, -0.08, -0.14, 0.08, -0.14, 0.08, -0.14, 0.08, -0.24, 0.08, -0.24, -0.08, -0.24];
const h39Undead = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  if (h39Wall(z)) {
    if (z < 0.29) h39Weave(z + 0.005, 0.38, 0.145, 1);
    raise(max(abs(z - 0.35) - 0.06, -0.2 - h39O), 0.03, 2);
    // Barrel tiles, three rows of them.
    if (z > 0.41) {
      const e = 0.62 + 0.38 * (1 - ((z * 7.6) % 1)), b = cos(h39P * 2 * PI / 0.22);
      swell((0.02 + 0.045 * max(0, b)) * e); paint(-1, b < -0.45 ? 14 : 11);
    }
    if (h39F === 2) { const h = hypot(h39P, z - 0.24); raise(max(h - 0.3, 0.04 - z), 0.04, 3); raise(max(h - 0.23, 0.04 - z), 0.055, 12); paint(max(h39Near(h39P + 0.05, 0.1) - 0.012, h - 0.23, dist() - 0.03), 1); paint(max(hypot(h39P - 0.06, z - 0.24) - 0.05, dist() - 0.03), 13); }
  }
  if (z > 0.5) add(hypot(h39O + 0.13, z - 0.76) - 0.05, 3);
  // Ridge ends at the corners, each with a red button.
  add(limb(abs(x), abs(y), z, 0.88, 0.88, 0.4, 0.72, 0.72, 0.8, 0.12), 3);
  add(egg(abs(x) - 0.86, abs(y) - 0.86, z - 0.6, 0.1, 0.1, 0.1), 15);
  // The charm over the wall.
  if (y < -0.4) {
    const u = x - 0.1 - 0.02 * sin(z * 14), v = (z - 0.6) * 0.917 + (y + 0.97) * 0.4, n = (z - 0.6) * 0.4 - (y + 0.97) * 0.917 - 0.03 * cos(v * 9);
    add(smax(rect(u, v, 0.26, 0.42, 0.02), abs(n) - 0.03, 0.02) * 0.9, 13);
    if (material() === 13 && n > 0 && dist() < 0.02) paint(min(abs(rect(u, v, 0.21, 0.37, 0.02)) - 0.015, h39Lines(u, v, h39Glyph, 0.027)), 16);
  }
  if (z < 0.5) return max(dist(), -z);
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  // The robe, its gold-edged front, stiff arms held out with pale cuffs.
  add(egg(x, y - 0.12, z - 0.86, 0.46, 0.44, 0.38), 17);
  h39Lean(x, y, z, 0.06, -0.24, 0.98);
  { const d = rect(h39U, h39V + 0.02, 0.13 - 0.1 * h39V, 0.24, 0.02); if (material() === 17 && h39N > 0) { paint(d - 0.045, 13); paint(d, 10); } }
  for (const s of [-1, 1]) {
    add(limb(x, y, z, s * 0.36, 0.08, 1.02, s * 0.38, -0.34, 1.0, 0.15, 0.14), 17);
    add(limb(x, y, z, s * 0.38, -0.36, 1.0, s * 0.38, -0.4, 1.0, 0.145), 10);
    add(ball(x - s * 0.38, y + 0.5, z - 1.0, 0.08), 6);
  }
  if (h39Head(x, y, z, 0, 0.1, 1.2, 0.28, 0.1)) {
    const u = h39U, v = h39V, n = h39N, r = 0.28;
    add(egg(abs(u) - 0.62, v + 0.3, n - 0.66, 0.24, 0.24, 0.24) * r, 15);
    // The charm, then the hat: a blue dish with a red pleated crown and a knob.
    add(smax(rect(u - 0.1, v + 0.1, 0.36, 0.56, 0.05), abs(n - 1.12 + 0.2 * v) - 0.07, 0.03) * r, 13);
    if (material() === 13) paint(h39Lines(u - 0.1, v + 0.1, [-0.14, 0.26, 0.14, 0.26, -0.14, 0.02, 0.14, 0.02, 0, 0.26, 0, -0.34], 0.07) * r, 16);
    const b = (v - 0.86) * 0.8 + n * 0.6 - 0.3, m = n * 0.8 - (v - 0.86) * 0.6, h = hypot(u, m);
    add(smax(h - 1.0, abs(b) - 0.14, 0.08) * r, 9);
    add(smax(h - 0.8, abs(b - 0.14) - 0.1, 0.06) * r - 0.008 * sin(atan2(u, m) * 14), 15);
    add(ball(u, m, b - 0.3, 0.2) * r, 15);
  }
  // Roast ducks at the front corners: a plump body, a neck, two trussed legs.
  for (const s of [-1, 1]) {
    const X = s * x - 0.56, Y = y + 0.52, Z = z - 0.88;
    if (hypot(X, Y, Z) < 0.6) add(smin(smin(egg(X, Y, Z, 0.24, 0.2, 0.17), limb(X, Y, Z, -0.12, -0.06, 0.02, -0.28, -0.14, 0.04, 0.08, 0.04), 0.05), limb(X, Y, Z, 0.12, 0.04, 0.06, 0.18, 0.2, 0.26, 0.07, 0.035), 0.05), 15);
    else add(hypot(X, Y, Z) - 0.45, 15);
  }
  // Ghosts: teal hair, a pale green face with holes for eyes, a grey shift.
  for (const [a, b, c, r, t] of [[-0.68, 0.2, 1.06, 0.18, 0.4], [0.66, 0.5, 1.04, 0.17, -0.4]]) {
    const X = (x - a) * cos(t) + (y - b) * sin(t), Y = (y - b) * cos(t) - (x - a) * sin(t), Z = z - c, d = hypot(X, Y, Z);
    if (d > 0.6) { add(d - 0.46, 18); continue; }
    add(egg(X, Y, Z + 0.22, 0.17, 0.16, 0.18), 20); add(d - r, 19);
    const v = Y * C + Z * S, n = Z * C - Y * S;
    add(ball(abs(X) - 0.07, v - 0.01, n - r * 0.9, 0.055), 14);
    add(max(d - r - 0.025, 0.07 - v + 0.35 * n) - 0.01 * sin(X * 40), 18);
    add(min(limb(X, Y, Z, -0.08, 0.04, 0.14, -0.16, 0.08, 0.3, 0.07, 0.02), limb(X, Y, Z, 0.08, 0.04, 0.14, 0.14, 0.1, 0.28, 0.07, 0.02)), 18);
  }
  add(egg(x, y - 0.74, z - 0.94, 0.5, 0.14, 0.24) - 0.04 * sin(x * 20) * sin(z * 20), 18);
  return max(dist(), -z);
};

/** A little smaller, so nothing leaves the picture when it turns. */
const h39Fit = (f, k = 0.96) => (x, y, z) => f(x / k, y / k, z / k) * k;

// Quackup: an ogre lies round the key with its chin on the edge, yellow eyes, tusks and a runny nose; on its back a viking duck, dizzy.
const h39Viking = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  if (h39Wall(z)) {
    // The hide below the lip, in folds; green shoulders at the corners with pale warts.
    if (dist() < 0.08) { const f = sin(h39P * 15 + 2 * noise(h39P * 3, z * 2, 1, 4)); swell(0.025 * f); if (f < -0.7) paint(-1, 1); }
    const c = hypot(h39Q === 9 ? 9 : h39Q - 0.02, z - 0.22, 0), e = h39F === 1 || h39F === 4 ? hypot(h39P + (h39F === 1 ? -0.96 : 0.96), z - 0.34) : 9;
    raise(min(c - 0.4, e - 0.26), 0.12, 11, 0.08);
    if (material() === 11 && c < 0.4) paint(max(hypot(h39Near(h39P, 0.1), h39Near(z, 0.09)) - 0.03, 0.25 - h39Q, z - 0.3), 12);
    // A belt with its buckle at the side.
    if (h39F === 2 || h39F === 4) { raise(abs(h39P - 0.1) - 0.1, 0.07, 13); raise(abs(rect(h39P - 0.1, z - 0.38, 0.12, 0.1, 0.02)) - 0.03, 0.09, 14); }
  }
  if (h39F !== 1 && z > 0.4) add(smax(hypot(max(0, h39O + 0.1), z - 0.72) - 0.13, h39O - 0.05, 0.05) - 0.02 * sin(h39P * 9), 11);
  if (z < 0.3) return max(dist(), -z);
  // The ogre's head along the front.
  if (y < -0.1) {
    const a = abs(x - 0.06);
    add(smax(egg(x, y + 0.6, z - 0.7, 0.96, 0.4, 0.3), max(abs(x) - 0.92, -0.98 - y), 0.1), 11);
    // Lower lip, tusks.
    add((hypot(y + 0.88 - 0.1 * x * x, (z - 0.54 - 0.1 * x * x) * 0.7) - 0.15 + max(0, abs(x) - 0.84)) * 0.9, 3);
    for (const [p, h, r] of [[-0.44, 0.36, 0.13], [-0.12, 0.24, 0.09], [0.36, 0.25, 0.09], [0.6, 0.24, 0.09]]) add(limb(x, y, z, p, -0.95, 0.62, p - 0.02, -0.92, 0.62 + h, r, 0.025), 20);
    // Heavy lids over yellow eyes.
    const eu = a - 0.36, d = hypot(eu, y + 0.52, z - 0.98);
    add(d - 0.215, 11);
    h39Lean(eu, y, z, 0, -0.56, 1.02);
    add(ball(h39U, h39V + 0.02, h39N - 0.06, 0.16), 15);
    if (material() === 15) { paint(disc(h39U, h39V + 0.02, 0.055, 0.075), 16); }
    add(max(ball(h39U, h39V, h39N - 0.03, 0.2), 0.06 - h39V, h39N - 0.13), 11);
    // Nose and what runs from it.
    h39Lean(x, y, z, 0.08, -0.7, 1.0);
    add(egg(h39U, h39V, h39N, 0.12, 0.15, 0.12), 17); add(ball(abs(h39U) - 0.05, h39V + 0.1, h39N - 0.07, 0.035), 16);
    add(limb(h39U, h39V, h39N, 0.07, -0.14, 0.06, 0.09, -0.3, 0.02, 0.04, 0.06), 18);
  }
  if (z < 0.5) return max(dist(), -z);
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  // The duck, all head, with spiral glasses and red plaits.
  add(egg(x, y - 0.24, z - 0.9, 0.42, 0.4, 0.26), 13);
  if (h39Head(x, y, z, 0.0, 0.22, 1.14, 0.36, 0.1)) {
    const u = h39U, v = h39V, n = h39N, r = 0.36, p = abs(u) - 0.42, q = v + 0.02, h = hypot(p, q);
    add(smax(h - 0.3, abs(n - 0.94) - 0.12, 0.05) * r, 14);
    if (material() === 14 && n > 0.98) paint(coil(p, q, 0, 0.3, 1.6, 0.05, 0.2) * r, 16);
    // Helmet: a leather bowl with an iron band over it, fur round the brim, horns.
    add(smax(egg(u, v - 0.42, n + 0.06, 1.0, 0.92, 1.0), 0.42 - v - 0.12 * n, 0.05) * r, 9);
    if (material() === 9) paint(abs(u) - 0.17, 10);
    add((hypot(hypot(u, n + 0.06) - 1.0, v - 0.46 + 0.12 * n) - 0.14 - 0.05 * sin(atan2(u, n) * 13)) * r * 0.8, 20);
    add(tube(abs(u), v, n, [0.86, 0.72, 0, 0.24, 1.24, 0.92, 0.04, 0.18, 1.34, 1.3, 0.1, 0.04]) * r, 12);
    add(tube(abs(u), v, n, [0.96, 0.3, 0.2, 0.17, 1.22, 0, 0.3, 0.19, 1.2, -0.42, 0.4, 0.15, 1.24, -0.66, 0.42, 0.05]) * r - 0.012 * sin(v * 22), 7);
  }
  // A loose horn on the left, shield boards and an axe behind.
  add(limb(x, y, z, -0.62, -0.26, 0.84, -0.7, -0.14, 1.2, 0.15, 0.03), 12);
  add(box((x - 0.56) * 0.8 - (y - 0.6) * 0.6, (y - 0.6) * 0.8 + (x - 0.56) * 0.6, z - 0.98, 0.3, 0.07, 0.24, 0.03), 13);
  add(limb(x, y, z, -0.8, 0.24, 0.9, -0.52, 0.66, 1.2, 0.05), 13); add(egg(x + 0.52, y - 0.66, z - 1.18, 0.2, 0.06, 0.14), 14);
  add(limb(x, y, z, 0.72, 0.06, 0.86, 0.72, 0.36, 1.1, 0.13, 0.06), 19);
  return max(dist(), -z);
};

// Great Dummy: a mummy's head in strips of linen, two mismatched eyes and a row of teeth; its skull is broken open and a duck lies in
// it like a sphinx, gold, in a striped headdress.
const h39Mummy = (sa) => (x, y, z) => {
  h39Stand(x, y, z, sa);
  if (h39Wall(z)) {
    // Strips wind round, some of them slipped: between them the dark skin shows.
    const w = (z - h39O * 0.6) * 6 + 0.9 * sin(h39P * 2.1 + h39F) + 0.25 * sin(h39P * 6 + z * 5), g = w - floor(w);
    swell(0.05 * sin(g * PI) - 0.02); if (g < 0.17) paint(-1, 1);
    if (dist() < 0.05 && noise(h39P * 2.2, floor(w) * 1.7, h39F, 6) > 0.74) { swell(-0.03); paint(-1, 2); }
    if (h39F === 1) {
      // Gums and teeth.
      raise(max(z - 0.25, -0.62 - x), 0.03, 11);
      const p = x * 4.6, i = round(p), t = rect((p - i) / 4.6, z - 0.23, 0.09, 0.09 + 0.025 * sin(i * 2.3), 0.05); if (i > -3 && i < 4) raise(t, 0.11, 12);
    }
  }
  if (y < -0.4) for (const [a, c, r, t] of [[0.42, 0.52, 0.25, 0.32], [-0.42, 0.44, 0.2, -0.12]]) {
    const u0 = x - a, v0 = (z - c) * 0.8 + (y + 0.93) * 0.6, n = (z - c) * 0.6 - (y + 0.93) * 0.8, u = u0 * cos(t) + v0 * sin(t), v = v0 * cos(t) - u0 * sin(t), d = hypot(u, v, n);
    if (d > 0.7) { add(d - 0.5, 11); continue; }
    const e = max(hypot(u, v + r * 0.8), hypot(u, v - r * 0.8)) - r * 1.75;
    add(smax(e - 0.03, abs(n - 0.0) - 0.05, 0.03), 11);
    add(egg(u, v, n - 0.03, r * 0.95, r * 0.75, 0.1), 13); if (material() === 13) paint(hypot(u - 0.02, v) - 0.06, 14);
    // A strip pulled low over the brow and one under the eye.
    add(limb(u, v, n, -r * 1.5, r * 0.75, 0.02, r * 1.6, r * 1.0, 0.02, 0.05), 0); add(limb(u, v, n, -r * 1.4, -r * 1.0, 0.0, r * 1.5, -r * 0.95, 0.0, 0.045), 0);
  }
  if (z < 0.5) return max(dist(), -z);
  const k = h39Scale(sa); x *= k; y *= k; z = (z - h39H) * k + h39H;
  // The skull: a ragged edge, one big shard with a crack still standing on the left.
  { const a = atan2(x, y), o = rect(x, y, 0.8, 0.8, 0.45), h = 0.86 + 0.09 * sin(a * 17) * sin(a * 7 + 1) + 0.42 * smooth(1.0, 0.45, abs(a + 1.05));
    add(max(smax(abs(o + 0.02 + 0.35 * max(0, z - 0.8)) - 0.05, z - h, 0.03), 0.6 - z) * 0.75, 15);
    if (material() === 15 && a < -0.4 && a > -1.8) paint(abs(a + 1.0 + 0.06 * sin(z * 30)) - 0.035, 16); }
  // Body and forelegs.
  add(egg(x - 0.04, y - 0.22, z - 0.86, 0.4, 0.5, 0.26), 6);
  add(tube(abs(x - 0.04), y, z, [0.34, 0.1, 0.92, 0.12, 0.38, -0.24, 0.86, 0.12, 0.34, -0.5, 0.86, 0.13]), 6);
  add(min(ball(abs(abs(x - 0.04) - 0.34) - 0.06, y + 0.6, z - 0.84, 0.065), ball(abs(x - 0.04) - 0.34, y + 0.62, z - 0.84, 0.065)), 6);
  if (h39Head(x, y, z, 0.04, 0.0, 1.2, 0.32, 0.15)) {
    const u = h39U, v = h39V, n = h39N, r = 0.32, a = abs(u);
    // The headdress, its two lappets and the beard.
    let d = smax(egg(u, v - 0.2, n + 0.14, 1.1, 1.05, 1.06), 0.3 - v + 0.5 * n - 0.2 * a, 0.05);
    d = smin(d, smax(rect(a - 1.02, v + 0.35, 0.36 , 0.86, 0.1), abs(n - 0.1) - 0.24, 0.1), 0.12);
    add(d * r, 9); if (material() === 9 && (((v * 2.6 + a * 1.1) % 1) + 1) % 1 < 0.5) paint(-1, 10);
    add(limb(u, v, n, 0, 0.86, 0.72, 0, 1.12, 0.96, 0.12, 0.09) * r, 17);
    add(box(u, v + 0.95, n - 0.7, 0.16, 0.26, 0.14, 0.04) * r, 9); if (material() === 9 && v < -0.7 && h39Near(v, 0.24) < 0.05) paint(-1, 10);
    add(egg(a - 0.42, v - 0.14, n - 0.86, 0.2, 0.13, 0.14) * r, 1);
  }
  return max(dist(), -z);
};

model('f3eb2770', 'Dwarf Factory', 'Another Duckieverse', 'body seam rim trim floor glass duck beak eye hat band p1 p2 p3 p4 p5 p6 p7 p8 p9 p10 p11', {
  seam: 'body', rim: 'body', trim: 'rim', floor: 'seam', glass: 'body', duck: 'body', beak: 'duck', eye: 'seam', hat: 'duck', band: 'hat',
  p1: 'body', p2: 'body', p3: 'body', p4: 'body', p5: 'body', p6: 'body', p7: 'body', p8: 'body', p9: 'body', p10: 'body', p11: 'body',
}, h39Hatter(0), {
  step: 0.6, shapes: {
    hatterSA: { map: h39Hatter(1), of: (name, at) => at === 1 },
    ring: { map: h39Ring(0), of: (name, at) => at === 2 },
    ringSA: { map: h39Ring(1), of: (name, at) => at === 3 },
    undead: { map: h39Undead(0), of: (name, at) => at === 4 },
    undeadSA: { map: h39Undead(1), of: (name, at) => at === 5 },
    viking: { map: h39Viking(0), of: (name, at) => at === 6 },
    vikingSA: { map: h39Fit(h39Viking(1)), of: (name, at) => at === 7 },
    mummy: { map: h39Mummy(0), of: (name, at) => at === 8 },
    mummySA: { map: h39Mummy(1), of: (name, at) => at === 9 },
  },
});

// Cooked rice: grains lying every which way, repeated from a small block of random ones. Gives 0 between them and 1 on a grain.
const h40Grains = Array.from({ length: 512 }, (_, i) => {
  const h = (k) => { const s = sin(i * 12.9898 + k * 78.233) * 43758.5453; return s - floor(s); }, a = h(4) * 2 * PI, t = h(5) * 1.4 - 0.7, r = sqrt(1 - t * t);
  return [0.2 + 0.6 * h(1), 0.2 + 0.6 * h(2), 0.2 + 0.6 * h(3), r * cos(a), r * sin(a), t];
});
const h40Grain = (x, y, z, w = 0.21) => {
  const X = x / w, Y = y / w, Z = z / w, i = floor(X), j = floor(Y), k = floor(Z); let d = 9;
  for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) for (let c = k - 1; c <= k + 1; c++) {
    const g = h40Grains[(a & 7) * 64 + (b & 7) * 8 + (c & 7)], p = X - a - g[0], q = Y - b - g[1], r = Z - c - g[2], t = clamp(p * g[3] + q * g[4] + r * g[5], -0.42, 0.42);
    const e = (p - t * g[3]) ** 2 + (q - t * g[4]) ** 2 + (r - t * g[5]) ** 2; if (e < d) d = e;
  }
  return smooth(0.62, 0.12, sqrt(d));
};
const h40Rice = (x, y, z, h = 0.82, top = 0.84) => {
  add(cap(x, y, z, top, 0.34, 0, h), 0);
  if (dist() < 0.06) swell(0.042 * h40Grain(x, y, z) - 0.012);
};

// A curved arm with suckers on its outer side: points [x, y, z, radius], smoothed; then the cups with the way they face.
const h40Smooth = (v, steps = 4) => {
  const n = v.length / 4, at = (i, k) => v[max(0, min(n - 1, i)) * 4 + k], out = [];
  for (let i = 0; i < n - 1; i++) for (let j = 0; j < steps; j++) { const t = j / steps; for (let k = 0; k < 4; k++) { const a = at(i - 1, k), b = at(i, k), c = at(i + 1, k), e = at(i + 2, k); out.push(b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - e + t * (3 * (b - c) + e - a)))); } }
  return [...out, ...v.slice(-4)];
};
const h40Arm = h40Smooth([-0.6, -0.72, 0.8, 0.3, -0.62, -0.3, 0.86, 0.31, -0.6, 0.2, 0.9, 0.32, -0.4, 0.58, 0.94, 0.32, 0.05, 0.68, 0.95, 0.32, 0.46, 0.52, 0.94, 0.32, 0.62, 0.05, 0.92, 0.32, 0.56, -0.42, 0.9, 0.33, 0.2, -0.6, 0.9, 0.34, -0.14, -0.5, 0.94, 0.31, -0.24, -0.1, 1.02, 0.27, -0.1, 0.2, 1.06, 0.22, 0.2, 0.22, 1.0, 0.16]);
const h40Cups = (() => {
  const out = []; let gone = 0.15, side = 0;
  for (let i = 0; i < 38; i++) {
    const [a, b, c, r, d, e, f, s] = h40Arm.slice(i * 4, i * 4 + 8), l = hypot(d - a, e - b);
    for (; gone < l; gone += 0.165) {
      const t = gone / l, u = (e - b) / l, w = -(d - a) / l, o = side++ % 2 ? 0.38 : -0.34, k = r + t * (s - r);
      const n = [-u * cos(o), -w * cos(o), sin(o)];
      out.push([a + t * (d - a) + n[0] * k, b + t * (e - b) + n[1] * k, c + t * (f - c) + n[2] * k, ...n]);
    }
    gone -= l;
  }
  return out;
})();

const h40Tako = (x, y, z) => {
  begin();
  h40Rice(x, y, z);
  if (z < 0.4) return dist();
  { const far = box(x, y, z - 0.92, 1.05, 1.1, 0.5); if (far > 0.1) { add(far, 1); return dist(); } }
  add(max(hypot(x, y) - 0.45, abs(z - 0.72) - 0.2), 3);
  const d = tube(x, y, z, h40Arm);
  // The cut end: flat and pale, with a ring in the middle.
  add(smax(d, -0.8 - y, 0.04), 1);
  if (dist() < 0.06 && material() === 1) {
    const f = noise(x * 13, y * 13, z * 13, 5);
    if (z > 1.05 + 0.2 * (f - 0.5) - 0.3 * smooth(0.5, 0.2, hypot(x, y - 0.05))) paint(-1, 3);
    if (hypot(x - 0.08, y + 0.08) < 0.2 && z < 1.05) paint(-1, 4);
    swell(0.02 * f);
    if (y < -0.775) { const r = hypot(x + 0.6, (z - 0.8) * 0.95); if (r < 0.27) paint(-1, 5); if (abs(r - 0.045) < 0.022) paint(-1, 2); }
  }
  if (d < 0.12) for (const [a, b, c, i, j, k] of h40Cups) {
    const p = x - a, q = y - b, r = z - c; if (abs(p) > 0.2 || abs(q) > 0.2 || abs(r) > 0.2) continue;
    const n = p * i + q * j + r * k, e = sqrt(max(0, p * p + q * q + r * r - n * n));
    add(hypot(max(e - 0.085, 0), n - 0.015) - 0.05, e < 0.03 ? 2 : e < 0.095 ? 5 : 2);
  }
  return dist();
};

// Mackerel: a domed fillet with its dark skin along the back, growth lines in the flesh and a seam down the front.
const h40Saba = (x, y, z) => {
  begin();
  h40Rice(x, y, z);
  if (z < 0.4) return dist();
  const b = 0.62 + 0.03 * sin(x * 5);
  add(smax(smax(egg(x, y - 0.12, z - 0.42, 1.14, 1.2, 0.86), rect(x, y - 0.01, 0.94, 0.94, 0.3), 0.1), b - z, 0.08), 1);
  if (dist() < 0.06 && material() === 1) {
    const e = y - 0.46 + 0.1 * x * x + 0.04 * sin(x * 4), f = noise(x * 6, y * 6, z * 6, 2), s = x < 0.04 ? -1 : 1;
    if (e > 0) { paint(-1, 4); swell(0.025); }
    else {
      const r = hypot((x - 0.42 * s) * 0.95, (z - 0.55) * 1.2 + (y + 0.95) * 0.5), g = r * 5.5 + 0.6 * f;
      if (z + 0.35 * y + 0.25 * x + 0.3 * f < 0.62) paint(-1, 5);
      if (e > -0.13 && x > -0.2) paint(-1, 3);
      if (abs(g - round(g)) < 0.11 && r > 0.14) paint(-1, 2);
      swell(-0.03 * smooth(0.05, 0, abs(x - 0.04 - 0.15 * (z - 0.9)))); if (abs(x - 0.04 - 0.15 * (z - 0.9)) < 0.025 && z < 1.15) paint(-1, 3);
    }
  }
  if (z > 0.95) {
    // Two loops of green and a sprig, held together in the middle.
    const v = y + 0.1, n = z - 0.42 - 0.86 * sqrt(max(0, 1 - (x / 1.14) ** 2 - ((y - 0.12) / 1.2) ** 2));
    const loop = (a, c, t) => { const p = x - a, q = v - c, i = p * cos(t) + q * sin(t), j = q * cos(t) - p * sin(t); return hypot(disc(i, j, 0.18, 0.1), n - 0.02) - 0.04; };
    add(min(loop(-0.2, 0.12, -0.35), loop(-0.13, -0.16, 0.6)), 9);
    add(egg(x - 0.22, v + 0.03, n, 0.18, 0.13, 0.06) - 0.03 * noise(x * 16, y * 16, 0, 4), 10);
  }
  return dist();
};

// Prawn: five overlapping bands across the rice, white at the edge, with the tail over the right corner.
const h40Ebi = (x, y, z) => {
  begin();
  h40Rice(x, y, z);
  const t = min(limb(x, y, z, 0.72, -0.62, 0.9, 0.86, -0.9, 0.34, 0.16, 0.035), limb(x, y, z, 0.74, -0.52, 0.9, 1.0, -0.58, 0.46, 0.13, 0.035), limb(x, y, z, 0.72, -0.4, 0.94, 1.0, -0.14, 0.62, 0.14, 0.04));
  add(t, 3);
  if (z < 0.4) return dist();
  const w = x + 0.08 * sin((z - 0.6) * 5) * (y < 0 ? 1 : 0) - 0.1 * y, c = (w + 0.98) / 0.4, i = clamp(floor(c), 0, 4), g = c - i;
  const h = 0.66 + 0.58 * sqrt(max(0, 1 - ((x + 0.25) / 1.12) ** 2));
  const k = smax(smax(rect(x + 0.06, y, 0.9 - 0.16 * z * 0.4, 0.98 - 0.12 * z, 0.3), hypot(max(0, abs(y) - 0.36), max(0, z - h + 0.5)) - 0.5, 0.1), max(0.66 - z, abs(x + 0.06) - 0.86), 0.06);
  add(k - 0.07 * smooth(0, 0.14, g) + 0.075 * smooth(0.45, 1, g), 1);
  if (dist() < 0.05 && material() === 1) {
    const f = noise(x * 7, y * 7, z * 7, 6);
    if (g < 0.16 + 0.14 * f || (z < 0.76 && f > 0.4)) paint(-1, 2); else if (g > 0.9 || (f > 0.66 && z > 0.95)) paint(-1, 3);
  }
  return dist();
};

// Salmon: a dome of striped fish, zigzags of mayonnaise, rings of scallion and roe on top.
const h40Roe = [[-0.1, 0.06, 1.37, 0.13], [0.12, 0.12, 1.36, 0.125], [0.06, -0.12, 1.35, 0.125], [-0.04, 0.24, 1.35, 0.11]];
const h40Rings = [[-0.26, -0.34, 0.8], [0.02, -0.3, 0.2], [0.24, -0.06, 1.4], [-0.3, 0.26, 0.4], [0.32, 0.24, 1], [0.05, 0.42, 0]];
const h40Shake = (x, y, z) => {
  begin();
  h40Rice(x, y, z, 0.66);
  if (z < 0.35) return dist();
  const s = smax(smax(egg(x, y, z - 0.36, 1.2, 1.2, 0.92), rect(x, y, 0.95, 0.95, 0.32), 0.12), 0.5 - z, 0.08);
  add(s, 1);
  if (dist() < 0.05 && material() === 1) {
    const q = (x * (1 + 0.3 * smooth(-0.9, 0.5, y)) + 0.14 * sin(z * 5) * sign(x)) * 5.2 + 0.5 * noise(x * 3, y * 3, z * 3, 1), g = abs(q - round(q));
    if (g < 0.11) { paint(-1, 2); swell(-0.012); }
  }
  if (z > 0.95 && abs(x) < 0.7 && abs(y) < 0.7) {
    const m = min(line(x, y, -0.36, 0.4, -0.3, -0.12, 0.045), line(x, y, -0.3, -0.12, -0.06, -0.38, 0.045), line(x, y, -0.06, -0.38, 0.2, -0.3, 0.05), line(x, y, 0.2, -0.3, 0.46, 0.2, 0.04), line(x, y, -0.36, 0.4, 0.2, 0.36, 0.045));
    raise(m, 0.035, 11, 0.03);
    for (const [a, b, t] of h40Rings) { const p = x - a, r = y - b, n = z - 1.3 + 0.35 * (a * a + b * b); if (hypot(p, r, n) < 0.25) add(hypot(hypot(p * cos(t) + r * sin(t), (r * cos(t) - p * sin(t)) * 1.3) - 0.075, n * 0.7) - 0.032, 9); }
    for (const [a, b, c, r] of h40Roe) add(ball(x - a, y - b, z - c + 0.02, r), 7);
  }
  return dist();
};

// Salmon roe heaped in a boat of seaweed.
const h40Eggs = (() => {
  const out = []; for (let i = 0; i < 17; i++) { const r = 0.68 * sqrt((i + 0.3) / 17), a = i * 2.39996 + 0.5, x = r * cos(a) * 1.04, y = r * sin(a) * 1.04; out.push([x, y, 0.98 + 0.17 * (1 - (r / 0.7) ** 2) + 0.05 * sin(i * 7.7) + 0.16 * y, 0.21 + 0.02 * sin(i * 3.1)]); }
  out.push([-0.44, 0.6, 1.08, 0.2], [-0.02, 0.64, 1.12, 0.21], [0.42, 0.58, 1.08, 0.2]);
  return out;
})();
const h40Ikura = (x, y, z) => {
  begin();
  const h = 0.95 + 0.1 * smooth(0.35, 0.9, abs(x)) - 0.03 * y;
  const k = cap(x, y, z, 0.8, 0.22, 0, 1.35);
  if (k > 0.35) return k - 0.12;
  add(smax(k, z - h, 0.05), 6);
  carve(max(k + 0.09, 0.8 - z), 0.03);
  if (dist() < 0.05) {
    swell(0.03 * noise(x * 5, y * 5, z * 12, 3) + 0.012 * noise(x * 16, y * 16, z * 16, 8));
    // The sheet ends on the front, one edge over the other.
    if (y < -0.6) { const e = x + 0.32 - 0.1 * (0.6 - z); swell(0.07 * smooth(0.02, -0.01, e) * smooth(-0.95, -0.7, x)); }
  }
  if (z > 0.7 && k < 0.2) {
    add(max(k + 0.1, z - 0.98 - 0.1 * y), 7);
    for (const [a, b, c, r] of h40Eggs) { const e = ball(x - a, y - b, z - c, r); add(e, x - a + 0.05 < -0.09 + 0.5 * (z - c - 0.12) && z - c > 0.1 && abs(y - b) < 0.09 ? 8 : b > 0.42 ? 3 : 7); }
  }
  return dist();
};

// Grilled eel in ridges, dark skin below, held down by a belt of seaweed with sesame on it.
const h40Seeds = [[-0.1, 0.3, 0.4], [0.02, 0.36, 1.2], [0.12, 0.26, 2.4], [-0.04, 0.17, 0.9], [0.08, 0.1, 0.3], [-0.14, 0.05, 2], [0.0, 0.0, 1.2], [0.14, -0.02, 0.6], [-0.08, -0.12, 1], [0.1, -0.16, 2.6]];
const h40Unagi = (x, y, z) => {
  begin();
  h40Rice(x, y, z);
  const Y = y + 0.05, h = 1.24 - 0.12 * Y * Y - 0.2 * smooth(-0.4, -1.1, Y);
  if (z > 0.4) {
    const q = (Y + 0.1) / 0.42, r = abs(q - round(q)), up = z - h + 0.12 * r * r * 4;
    const k = smax(smax(abs(x) - 0.9 + 0.1 * z, abs(Y) - 0.98 + 0.12 * z, 0.12), smax(up, 0.58 + 0.12 * smooth(-0.7, -0.5, Y) - z, 0.08), 0.1);
    add(k, 1);
    if (dist() < 0.06 && material() === 1) {
      const f = noise(x * 9, y * 12, z * 9, 2); swell(0.05 * f - 0.01);
      if (z < 0.71 + 0.1 * smooth(-0.7, -0.5, Y)) paint(-1, 4);
      else if (abs(x) > 0.75 && z < h - 0.1) paint(-1, 5);
      else if (f > 0.56 || (r > 0.42 && z > 0.9)) paint(-1, 3);
    }
  }
  // The belt runs over everything from front to back.
  const o = smax(rect(0, y + 0.03 * smooth(0.5, 0.7, z), 1, 1.0 - 0.16 * z + 0.05 * smooth(0.5, 0.7, z), 0.1), z - 1.27 + 0.1 * Y * Y + 0.16 * smooth(-0.4, -1.1, Y), 0.2), u = abs(x + 0.03 - 0.05 * y) - 0.24;
  if (u < 0.3) {
    add(smax(o - 0.03 - 0.02 * noise(x * 14, y * 14, z * 14, 3), smax(u, 0.02 - z, 0.03), 0.03), 6);
    if (z > 1.1) for (const [a, b, t] of h40Seeds) { const p = x - a, r = y - b - 0.02, e = z - 1.3; add(egg(p * cos(t) + r * sin(t), r * cos(t) - p * sin(t), e, 0.075, 0.045, 0.04), 12); }
  }
  return dist();
};

// The dish holder: the same key, smaller, on a round dark dish with a leaf on either side.
const h40Leaf = (p, q, n) => { const w = 0.36 * max(0, 1 - ((p - 0.8) / 0.41) ** 2) ** 0.9; return max(abs(q) - w, abs(n - 0.25 * abs(q)) - 0.03, abs(p - 0.8) - 0.4) * 0.75; };
const h40Dish = (map) => (x, y, z) => {
  const s = 0.71, r = hypot(x, y); let d = 9, m = 0;
  if (r < 1.06) { d = map(x / s, y / s, (z - 0.11) / s) * s; m = material(); }
  begin(); add(d, m);
  add(max(r - 0.76 - 0.6 * z, abs(z - 0.05) - 0.05) * 0.8, 13);
  const h = 0.05 + 0.16 * smooth(0.7, 1.04, r);
  add(max(abs(z - h) - 0.03, r - 1.04) * 0.85, 13);
  add(hypot(r - 1.04, z - 0.215) - 0.045, 13);
  if (dist() < 0.03 && material() === 13 && abs(r - 0.985) < 0.02) paint(-1, 14);
  if (r > 0.45) { const a = abs(x * 0.98 + y * 0.18), q = (y * 0.98 - x * 0.18) * sign(x); const l = h40Leaf(a, q, z - 0.33 - 0.2 * (a - 0.8)); add(l, abs(q) < 0.025 ? 16 : 15); }
  return dist();
};

// --- Dwarf Factory: SushiVille ------------------------------------------------------------------------------------
// A piece of sushi the size of a key: octopus arm, mackerel, prawn, salmon, roe or grilled eel on a block of rice.
// Every one comes alone or on a dish with two leaves.
model('b9f73dff', 'Dwarf Factory', 'SushiVille', 'body fish mark deep skin cut nori egg glint green sprig cream seed dish rim leaf vein', { deep: 'fish', mark: 'cut', sprig: 'green', vein: 'leaf', rim: 'dish' }, h40Tako, { step: 0.6,
  defaults: { nori: '#1f232b', green: '#2c7a3c', dish: '#14323c', rim: '#a8b4b4', leaf: '#254a30', vein: '#4c7850' },
  shapes: {
    takoDish: { map: h40Dish(h40Tako), step: 0.55, of: (name, at) => at === 1 },
    saba: { map: h40Saba, step: 0.6, of: (name, at) => at === 2 },
    sabaDish: { map: h40Dish(h40Saba), step: 0.55, of: (name, at) => at === 3 },
    ebi: { map: h40Ebi, step: 0.55, of: (name, at) => at === 4 },
    ebiDish: { map: h40Dish(h40Ebi), step: 0.5, of: (name, at) => at === 5 },
    shake: { map: h40Shake, step: 0.6, of: (name, at) => at === 6 },
    shakeDish: { map: h40Dish(h40Shake), step: 0.55, of: (name, at) => at === 7 },
    ikura: { map: h40Ikura, step: 0.6, of: (name, at) => at === 8 },
    ikuraDish: { map: h40Dish(h40Ikura), step: 0.55, of: (name, at) => at === 9 },
    unagi: { map: h40Unagi, step: 0.6, of: (name, at) => at === 10 },
    unagiDish: { map: h40Dish(h40Unagi), step: 0.55, of: (name, at) => at === 11 },
  } });

// Bettarium: the scene as you see it through the glass, traced from the photos (0-250 across and down) and laid on the
// key from that side: a hollow with two posts, the fins of the fish curling round it, driftwood and rope in front.
const h40Sight = (yaw, el, cu, cv, ku, kv) => {
  const a = cos(yaw), b = sin(yaw), s = sin(el), c = cos(el);
  return { u: (x, y) => cu + ku * (x * a + y * b), v: (x, y, z) => cv - kv * ((y * a - x * b) * s + (z - 0.54) * c), to: [b * c, -a * c, s] };
};
const h40Dom = {
  key: (x, y, z) => smax(smax(rect(x, y, 0.99, 0.99, 0.34), egg(x, y, z - 0.34, 1.2, 1.2, 1.16), 0.24), -z, 0.04), sight: h40Sight(-0.2, 0.85, 124, 113, 81, 88),
  hollow: [112, 70, 150, 62, 172, 92, 206, 100, 210, 140, 190, 160, 150, 170, 118, 166, 84, 150, 62, 134, 60, 112, 90, 90], floor: [160, 146, 172, 122, 192, 114, 212, 118, 212, 148, 186, 164, 150, 172, 124, 168, 128, 154],
  fin: [162, 40, 148, 30, 118, 33, 92, 44, 70, 58, 58, 78, 55, 102, 64, 122, 84, 116, 102, 118, 113, 100, 112, 86, 124, 74, 142, 64, 160, 60], fan: [66, 102, 82, 104, 96, 122, 110, 144, 124, 158, 108, 165, 92, 163, 82, 150, 76, 132, 66, 122],
  mid: [142, 102], edge: [70, 60, 58, 80, 55, 102, 66, 122, 78, 140, 86, 156, 98, 164, 112, 165],
  fish: [128, 48, 9, 148, 45, 13, 164, 53, 14, 174, 68, 12, 180, 82, 9], eyes: [169, 74, 186, 72], gill: [176, 44, 192, 48, 198, 62, 186, 64], paw: [140, 64, 158, 66, 166, 84, 160, 100, 148, 96, 141, 82],
  log: [147, 96, 11, 143, 154, 12], post: [120, 92, 8, 128, 152, 9], knob: [119, 86, 10], tie: [[112, 120, 126, 126, 142, 121], [116, 128, 128, 133, 140, 128], [124, 88, 134, 93, 142, 88]], rope: [[132, 154, 156, 152, 166, 142, 174, 126, 190, 118, 206, 122], [62, 148, 74, 158, 84, 178, 96, 194, 112, 200, 134, 199, 148, 193, 156, 186]],
  shore: [48, 134, 66, 152, 92, 166, 124, 170, 152, 172, 186, 162, 214, 142], band: [112, 200, 10], moss: [[134, 187, 18, 6], [196, 197, 10, 5], [64, 190, 6, 10]], wall: 0.08, shine: [74, 84, 78, 66, 92, 48, 114, 37, 136, 34, 150, 38],
};
const h40Row1 = {
  key: (x, y, z) => smax(cap(x, y, z, 0.72, 0.06, 0, 1.44), (z - 1.24 - 0.2 * y) * 0.98, 0.06), sight: h40Sight(-0.215, 0.93, 123, 117, 75, 83),
  hollow: [104, 86, 114, 70, 144, 72, 176, 84, 190, 96, 194, 132, 178, 152, 140, 160, 114, 152, 110, 120], floor: [138, 150, 164, 134, 194, 132, 198, 152, 176, 166, 128, 168],
  fin: [148, 50, 146, 38, 134, 32, 116, 40, 100, 50, 84, 57, 70, 62, 66, 84, 62, 106, 66, 128, 72, 146, 88, 150, 104, 152, 114, 146, 113, 122, 104, 102, 106, 86, 116, 70, 134, 62], fan: null,
  mid: [152, 112], edge: [84, 57, 70, 62, 66, 84, 62, 106, 66, 128, 72, 146, 88, 150, 104, 152],
  fish: [114, 56, 7, 134, 54, 9, 152, 60, 11, 164, 73, 9], eyes: [155, 72, 168, 69], gill: [160, 50, 172, 42, 180, 54, 172, 66], paw: [126, 64, 142, 63, 150, 73, 141, 86, 130, 80],
  log: [134, 92, 8, 130, 140, 10], post: [115, 88, 6, 120, 108, 6], knob: [114, 81, 8], tie: [[106, 104, 122, 113, 142, 104], [112, 97, 120, 99, 128, 94]], rope: [[118, 130, 134, 138, 152, 132, 166, 124, 172, 134, 162, 138], [90, 150, 91, 168, 97, 184, 107, 194, 122, 197, 138, 194, 150, 187, 155, 180]],
  shore: [48, 148, 70, 150, 96, 152, 128, 166, 160, 160, 186, 146, 216, 144], band: [114, 195, 9], moss: [[134, 183, 16, 6], [190, 195, 10, 6], [72, 190, 5, 9], [108, 35, 9, 5]], wall: 0.2, shine: null, stone: [115, 157, 13, 8], pane: [150, 96, 190, 86, 196, 108, 142, 120],
};
const h40Chain = (u, v, l) => { let d = 9e9; for (let i = 0; i < l.length - 2; i += 2) d = min(d, line(u, v, l[i], l[i + 1], l[i + 2], l[i + 3], 0)); return d; };
const h40Shore = (u, l) => { for (let i = 0; i < l.length - 2; i += 2) if (u < l[i + 2]) return l[i + 1] + (l[i + 3] - l[i + 1]) * clamp((u - l[i]) / (l[i + 2] - l[i])); return l[l.length - 1]; };
const h40Betta = (o) => (x, y, z) => {
  const k = o.key(x, y, z);
  if (k > 0.07) return k - 0.02;
  begin();
  const l = hypot(x, y, z - 0.35), look = (x * o.sight.to[0] + y * o.sight.to[1] + (z - 0.35) * o.sight.to[2]) / l;
  const u = o.sight.u(x, y), v = o.sight.v(x, y, z), f = noise(x * 8, y * 8, z * 8, 4), K = 1 / 80;
  const shore = h40Shore(u, o.shore), under = v - shore + 5 * (f - 0.5), edge = 1 - o.wall * z, front = look > (k < -0.06 ? -0.4 : 0.15) && max(o.shine ? 0 : -x + 0.02, x, y) < edge - 0.07;
  add(k + (front && under < 0 ? 0.11 : 0.02), 0);
  if (k < 0.12 && k > -0.75) {
    const wood = front ? under > 0 : z < 0.95 + 0.3 * f;
    if (front && under < 14) {
      // The hollow, its floor on the right, and what stands in it.
      const h = poly(u, v, o.hollow); if (h < 20) { carve(max(h * K, -k - 0.45), 0.04, 17); if (under < 8 && k < 0.02 && poly(u, v, o.floor) < 0) { paint(-1, 16); swell(0.03 + 0.03 * sin(hypot(u - 120, (v - 190) * 1.4) * 0.6)); } }
      const put = (d, lift, m, r = 0.05) => { if (d < 14) add(smax(d * K, k - lift, r), m); };
      put(line(u, v, ...o.log.slice(0, 2), ...o.log.slice(3, 5), 0) - o.log[2], -0.12, 14, 0.12);
      put(line(u, v, ...o.post.slice(0, 2), ...o.post.slice(3, 5), 0) - o.post[2], -0.07, 14, 0.1);
      put(hypot(u - o.knob[0], v - o.knob[1]) - o.knob[2], -0.03, 15, 0.12);
      for (const t of o.tie) put(h40Chain(u, v, t) - 3, -0.03, 4, 0.04);
      { const t = h40Chain(u, v, o.rope[0]); if (t < 12) { put(t - 4, -0.05 + 0.02 * sin((u + v) * 0.9), 4, 0.05); } }
      if (o.stone) put(disc(u - o.stone[0], v - o.stone[1], o.stone[2], o.stone[3]), 0.0, 20, 0.12);
      // The fins: a deep sheet with rays that sweep round the hollow, a ragged edge, and a bright fan folded over it.
      const g = poly(u, v, o.fin) + 5 * (noise(u * 0.16, v * 0.16, 0, 7) - 0.5), r = hypot(u - o.mid[0], (v - o.mid[1]) * 0.94), w = sin(r * 0.55 + 0.03 * v);
      if (g < 12) {
        put(g, -0.05 + 0.02 * w, 10, 0.04);
        if (dist() < 0.05 && material() === 10) {
          const e = h40Chain(u, v, o.edge);
          if (e < 3 + 5 * f) paint(-1, 13); else if (!o.fan && (v > 104 || (u < 104 && v > 80))) paint(-1, w < -0.7 ? 10 : 11); else if (w + 0.5 * f > 0.75 && u > 72 + 30 * f && v < 96) paint(-1, 12);
        }
      }
      if (o.fan) {
        const q = poly(u, v, o.fan); if (q < 12) { const c = sin((u - 0.62 * v + 0.004 * (v - 100) * (v - 100)) * 0.42); put(q, -0.02 + 0.02 * c, 11, 0.05); if (material() === 11 && dist() < 0.05) { if (h40Chain(u, v, o.edge) < 2 + 5 * f) paint(-1, 13); else if (c < -0.72) paint(-1, 10); } }
      }
      const pw = poly(u, v, o.paw); put(pw, 0.0 + 0.02 * sin(atan2(v - o.paw[1], u - o.paw[2]) * 16), 12, 0.03);
      if (pw < 0 && material() === 12 && sin(atan2(v - o.paw[1] + 8, u - o.paw[2]) * 18) > 0.5) paint(-1, 10);
      put(poly(u, v, o.gill), 0.0, 12, 0.03);
      // The fish itself: it comes over the top and looks down at you.
      let b = 9e9; for (let i = 0; i < o.fish.length - 3; i += 3) b = min(b, limb(u, v, 0, o.fish[i], o.fish[i + 1], 0, o.fish[i + 3], o.fish[i + 4], 0, o.fish[i + 2], o.fish[i + 5]));
      put(b, 0.03, 7, 0.14);
      if (b < 1 && material() === 7) { if (sin(u * 1.15 + v * 0.5) * sin(v * 1.15 - u * 0.5) > 0.25 && v < o.eyes[1] - 6) paint(-1, 8); }
      { const n = o.fish.length; if (b < 1 && material() === 7 && line(u, v, o.fish[n - 3] - 5, o.fish[n - 2] + 8, o.fish[n - 3] + 5, o.fish[n - 2] + 6, 3.5) < 0) paint(-1, 8); }
      for (let i = 0; i < 4; i += 2) if (hypot(u - o.eyes[i], v - o.eyes[i + 1]) < 3.9) paint(-1, 9);
      if (o.pane && dist() < 0.05 && (material() === 17 || material() === 16) && poly(u, v, o.pane) < 0) paint(-1, 19);
      if (material() === 0) paint(-1, o.shine && v < shore - 26 ? 19 : 2);
    }
    if (wood) {
      if (dist() < 0.08 && (!front || material() === 0 || material() === 2 || material() === 17 || (material() === 16 && under > 6))) {
        const a = front ? u * 0.05 : (abs(x) > abs(y) ? y : x) * 4, c = front ? v * 0.16 + 0.05 * (u - 130) * 0.4 : z * 12, n = noise(a * 1.3, c * 1.3, 3, 9), m = noise(a * 0.7 + 4, c * 0.4, 7, 2);
        paint(-1, n < 0.36 ? 2 : 1); { const q = 0.05 * smooth(0.02, 0.25, z); swell(q * smooth(0.25, 0.6, n) - q); }
        if (!front && m > 0.78) paint(-1, 3);
      }
      if (front) {
        for (const [a, b, c, d] of o.moss) if (abs(u - a) < c + 5 && abs(v - b) < d + 5) raise((disc(u - a, v - b + 0.2 * (a - u), c, d) + 5 * (f - 0.4)) * K, 0.05, 3, 0.04);
      }
    }
    if (front && v > 130) {
      const t = h40Chain(u, v, o.rope[1]);
      if (t < 14) {
        add(smax((t - 5.2) * K, k - 0.005 - 0.02 * sin((u * 0.8 + v) * 0.75), 0.05), 4);
        if (t < 8 && abs(u - o.band[0]) < o.band[2] + 1) { add(smax((t - 7) * K, k - 0.03, 0.05), abs(u - o.band[0]) < 3.6 ? 6 : 5); }
      }
    }
  }
  if (!front && material() === 0) paint(-1, 19);
  // The light on the glass.
  if (o.shine && front && v < 95) add(max((h40Chain(u, v, o.shine) - 3.4 + 0.03 * abs(u - 100)) * K, abs(k) - 0.02), 18);
  return smax(dist(), k - 0.012, 0.03);
};

// --- Dwarf Factory: Bettarium --------------------------------------------------------------------------------------
// A Siamese fighting fish in clear resin. It swims over the top of the key, its long fins falling round a hollow with two
// posts; below lie driftwood, moss and a rope with a striped band. Made as a dome and as a tall SA key.
model('1b17f764', 'Dwarf Factory', 'Bettarium', 'body wood grain moss rope band stripe fish scale eye fin fan streak edge post knob floor hollow glass smoke stone', { wood: 'body', scale: 'fish', fan: 'fin', streak: 'fish', knob: 'post', floor: 'wood', smoke: 'body' }, h40Betta(h40Dom), { step: 0.5,
  defaults: { glass: '#f6f8fa', band: '#ece6d8', stripe: '#c8302c', eye: '#17161c', stone: '#8a8480' },
  shapes: { row1: { map: h40Betta(h40Row1), step: 0.5, of: (name, at) => at % 2 === 1 } } });

// Frosty Van: a waffle folded round the key like a paper cone, with its seam on the front.
const h40Waffle = (x, y, z) => {
  const q = max(abs(x), abs(y)), h = 0.7 + 0.16 * smooth(0.5, 0.95, min(abs(x), abs(y))) + 0.12 * smooth(-0.4, 0.8, y);
  const k = cap(x, y, z, 0.74, 0.34, 0, 1.3);
  if (k > 0.25) { add(k - 0.08, 0); return; }
  add(smax(k, z - h, 0.12), 0);
  if (dist() < 0.08) {
    const a = abs(x) > abs(y) ? (x > 0 ? y + 2 : -y - 2) : y < 0 ? x : 4 - x, p = (a + z) / 0.56 + 0.1, r = (a - z) / 0.56 + 0.42, e = max(abs(p - floor(p) - 0.5), abs(r - floor(r) - 0.5));
    const pit = smooth(0.36, 0.26, e) * smooth(0.04, 0.12, z);
    swell(0.025 - 0.085 * pit); if (pit > 0.45 && q > 0.6) paint(-1, 1);
    if (y < -0.5) { const s = x - 0.34 - 0.34 * (0.66 - z) - 0.03 * sin(z * 14), t = abs(s) - 0.035; if (t < 0) paint(-1, 2); swell(-0.1 * smooth(0.04, 0, t + 0.02) + 0.04 * smooth(0.1, 0, abs(s + 0.09))); }
  }
};
/** The whole treat a little smaller, so that nothing on top is cut off. */
const h40Small = (map) => (x, y, z) => { const s = 0.92; return map(x / s, y / s, z / s) * s; };
const h40Sweets = (x, y, z, list) => { for (const [a, b, c, i, j, k, m] of list) { const p = x - a, q = y - b, r = z - c; if (abs(p) < 0.2 && abs(q) < 0.2 && abs(r) < 0.2) { const t = clamp(p * i + q * j + r * k, -0.05, 0.05); add(hypot(p - t * i, q - t * j, r - t * k) - 0.052, m); } } };
const h40Stick = (x, y, z, a, b, l, r) => {
  // A stick leaning out over the back left corner: how far along it, and how far from its middle.
  const p = x - a, q = y - b, t = p * -0.34 + q * 0.1 + (z - 0.9) * 0.935, u = p + 0.34 * t, v = q - 0.1 * t, w = (z - 0.9) - 0.935 * t;
  return [max(hypot(u, v, w) - r, abs(t - l / 2) - l / 2), t, atan2(v, u), u, v];
};

// Soft serve: three turns that get smaller, brown on the left and cream on the right, with sauce in the folds.
const h40SoftCandy = [[-0.06, -0.54, 1.3, 0.9, 0, 0.3, 9], [0.26, -0.45, 1.43, 0.7, 0.3, -0.6, 10], [0.03, -0.3, 1.8, 0.9, 0, -0.3, 11], [-0.5, -0.56, 1.0, 0.95, 0, -0.2, 11], [-0.16, -0.74, 0.98, 0.95, 0, -0.2, 10], [0.32, -0.7, 0.99, 0.8, 0, 0.5, 9]];
const h40Soft = (x, y, z) => {
  begin();
  h40Waffle(x, y, z);
  if (z < 0.4) return dist();
  const [s, t, a] = h40Stick(x, y, z, -0.56, 0.36, 0.9, 0.15);
  add(s, 15); if (s < 0.02 && sin(a + t * 9) > 0.1) paint(-1, 16);
  const r = hypot(x - 0.04, y), g = atan2(y, x - 0.04) / (2 * PI) + 0.5; let d = 9, e = 9;
  for (let i = 0; i < 4; i++) {
    const n = i + g - 0.6; if (n < -0.3 || n > 2.95) continue;
    const f = hypot((r - 0.47 + 0.15 * n) * 0.9, z - 0.86 - 0.34 * n + 0.25 * (r - 0.4)) - 0.285 + 0.035 * n;
    if (f < d) { e = d; d = f; } else if (f < e) e = f;
  }
  d = min(d, limb(x, y, z, 0.04, 0, 0.8, 0.06, 0, 1.6, 0.4, 0.1)); d = smin(d, limb(x, y, z, 0.03, 0, 1.6, 0.17, -0.02, 1.86, 0.15, 0.055), 0.08);
  const b = dist(); add(d * 0.85, 4);
  if (dist() < b && d < 0.08) {
    const f = noise(x * 5, y * 5, z * 5, 3), c = x + 0.14 + 0.5 * (z - 1.2) * (y < 0 ? -0.3 : 0) + 0.12 * sin(z * 17) + 0.25 * y;
    if (c < 0) paint(-1, 5);
    swell(0.012 * sin((x + z * 1.4) * 24));
    if ((e - d < 0.025 + (0.16 - 0.08 * z) * f && z > 0.95) || (z > 1.84 && x < 0.2)) { paint(-1, 7); swell(0.035); }
  }
  h40Sweets(x, y, z, h40SoftCandy);
  return dist();
};

// A strawberry, or a round cherry or blueberry, sitting on a rosette of cream.
const h40Fruit = (x, y, z, cx, cy, cz, berry) => {
  const p = x - cx, q = y - cy, r = z - cz; if (hypot(p, q, r) > 0.6) { add(hypot(p, q, r) - 0.45, 12); return; }
  if (!berry) { add(ball(p, q, r - 0.02, 0.24), 12); return; }
  { const w = 0.28 - 0.06 * clamp(-r / 0.2); add(egg(p, q, r - 0.04, w, w, 0.31) * 0.9, 12); }
  if (dist() < 0.03 && material() === 12) { const a = atan2(q, p) * 9 / PI, i = r / 0.125, j = floor(i), f = a + (j & 1) * 0.5; if (hypot((f - round(f)) * 0.75, i - j - 0.5) < 0.25 && r < 0.25) { paint(-1, 13); swell(-0.012); } }
  if (r > 0.1) { const a = atan2(q, p - 0.02), w = cos(a * 5); add(max(abs(egg(p, q, r - 0.04, 0.29, 0.29, 0.32)) - 0.02, hypot(p - 0.02, q) - 0.13 - 0.06 * w) * 0.8, 14); add(limb(p, q, r, 0.03, 0, 0.32, 0.12, 0, 0.44, 0.03, 0.035), 14); }
};
const h40Dollop = (x, y, z, cx, cy, cz, R, m = 3) => { const p = x - cx, q = y - cy, r = z - cz, a = atan2(q, p); add(smax(egg(p, q, r, R, R, R * 0.62) - 0.025 * sin(a * 4 + r * 26), 0, 0.03) * 0.85, m); };

// Three scoops, drizzled and dotted with chips, a wafer behind them and fruit on cream in the middle.
const h40Balls = [[-0.42, -0.38, 0.98, 0.5, 4], [0.48, -0.32, 0.98, 0.46, 5], [0.14, 0.4, 1.26, 0.46, 6]];
const h40Scoop = (berry) => (x, y, z) => {
  begin();
  h40Waffle(x, y, z);
  if (z < 0.4) return dist();
  add(max(box(x, y, z - 0.75, 0.68, 0.68, 0.1, 0.1)), 3);
  {
    const [, t, , u, v] = h40Stick(x, y, z, -0.52, 0.3, 0.98, 0.15), i = u * 0.8 - v * 0.6, j = u * 0.6 + v * 0.8, s = box(i, j, t - 0.42, 0.13, 0.2, 0.46, 0.02);
    add(s, 15);
    if (s < 0.02) { if (abs(i) < 0.115) { if (sin(i * 52) > 0) paint(-1, 16); } else { const a = (j + t) / 0.12, b = (j - t) / 0.12; if (min(abs(a - round(a)), abs(b - round(b))) > 0.17) swell(-0.02); } }
  }
  for (const [a, b, c, r, m] of h40Balls) {
    const p = x - a, q = y - b, s = z - c, l = hypot(p, q, s), d = l - r; if (d > 0.2) { add(d - 0.08, m); continue; }
    const f = noise(x * 8, y * 8, z * 8, m), e = d - 0.05 * f + 0.02 - 0.05 * smooth(-0.12, -0.24, s + 0.1 * f) * smooth(-0.5, -0.3, s), o = dist(); add(e, m);
    if (e >= o || e > 0.06) continue;
    // Sauce runs down from the top in loops.
    const g = (p * 0.8 + q * 0.5) / 0.15, w = abs(g - round(g)), reach = 0.2 + 0.18 * sin(round(g) * 5 + m);
    if (s > reach && w < 0.27) { paint(-1, 7); swell(0.035 * smooth(0.3, 0.1, w)); }
    else { const u = p / 0.17 + 0.5 * sin(m), v = q / 0.17, i = floor(u), j = floor(v), h = sin(i * 12.9 + j * 78.2 + m) * 43758.5; if (h - floor(h) > 0.68 && s > -0.02 && hypot(u - i - 0.5, (v - j - 0.5) * 0.6) < 0.26) { paint(-1, 8); swell(0.03); } }
  }
  h40Dollop(x, y, z, 0.04, -0.82, 0.78, 0.23); h40Dollop(x, y, z, 0.26, -0.84, 0.72, 0.17);
  add(limb(x, y, z, 0.04, -0.34, 1.05, 0.02, -0.28, 1.34, 0.2, 0.16), 3);
  h40Dollop(x, y, z, 0.02, -0.28, 1.34, 0.32);
  h40Fruit(x, y, z, 0.02, -0.32, 1.56, berry);
  return dist();
};

// Rolled ice cream: rolls standing on end, striped where they are wound up, with two thin sticks and fruit on top.
const h40Rolls = [[-0.36, -0.44, 1.16, 0.37, 0.2], [0.46, -0.4, 1.16, 0.34, 0.7], [-0.48, 0.3, 1.36, 0.29, 0.4], [0.44, 0.36, 1.3, 0.3, 0.1], [0.0, 0.5, 1.28, 0.27, 0.8]];
const h40Roll = (berry) => (x, y, z) => {
  begin();
  h40Waffle(x, y, z);
  if (z < 0.4) return dist();
  add(max(box(x, y, z - 0.75, 0.68, 0.68, 0.1, 0.1)), 3);
  for (const [a, b] of [[-0.74, 0.24], [-0.5, 0.46]]) { const [s, t] = h40Stick(x, y, z, a, b, 0.88, 0.06); add(s, t > 0.5 ? 15 : 16); }
  for (const [a, b, h, r, turn] of h40Rolls) {
    const p = x - a, q = y - b, l = hypot(p, q), far = max(l - r - 0.05, z - h - 0.07); if (far > 0.12) { add(far, 4); continue; }
    // Wound up like a scroll: the wall is a spiral, and red shows between the turns on top.
    const g = atan2(q, p) / (2 * PI) + turn, n = g - floor(g), w = 0.115, i = (l / w - n), e = abs(i - round(i)), R = r - 0.05 * (1 - n);
    const o = dist(), f = noise(x * 7, y * 7, z * 7, 5); add(smax(l - R, z - h - 0.05 * sin(n * 6.3 + 1) - 0.05 * smooth(0.3, 0.05, l), 0.05) * 0.9, 4);
    if (dist() >= o || dist() > 0.06) continue;
    if (z > h - 0.045 && l < R - 0.02) { swell(-0.07 * smooth(0.18, 0.4, e)); if (e > 0.24) paint(-1, 5); }
    else if (f > 0.7) paint(-1, 6);
    if (n > 0.95 || n < 0.02) paint(-1, 5);
  }
  // Syrup runs down in front between the rolls.
  add(limb(x, y, z, 0.03, -0.66, 1.2, 0.04, -0.78, 0.76, 0.045, 0.045), 5); add(limb(x, y, z, 0.16, -0.6, 1.2, 0.18, -0.7, 0.9, 0.045, 0.05), 5); add(limb(x, y, z, -0.06, -0.68, 1.16, -0.05, -0.8, 0.72, 0.06, 0.06), 4);
  h40Dollop(x, y, z, 0.22, -0.8, 0.76, 0.2);
  add(limb(x, y, z, 0.06, -0.2, 1.0, 0.06, -0.24, 1.3, 0.2, 0.2), 3);
  h40Dollop(x, y, z, 0.06, -0.28, 1.32, 0.4);
  if (dist() < 0.03 && material() === 3 && z > 1.2 && noise(x * 9, y * 9, z * 9, 8) > 0.68) paint(-1, 5);
  h40Fruit(x, y, z, 0.05, -0.3, 1.56, berry);
  return dist();
};

// --- Dwarf Factory: Frosty Van --------------------------------------------------------------------------------------
// Ice cream in a folded waffle: a soft-serve twist, three scoops with a wafer, or rolled ice cream; fruit on top of the last two.
model('43998f6e', 'Dwarf Factory', 'Frosty Van', 'body pit crack cream ice ice2 ice3 sauce chip candy candy2 candy3 fruit seed leaf stick stripe', { pit: 'body', crack: 'pit', ice2: 'ice', ice3: 'ice2', stripe: 'sauce', stick: 'pit' }, h40Small(h40Soft), { step: 0.6,
  defaults: { cream: '#f2ece6', leaf: '#2c6c3c', candy: '#f08c9c', candy2: '#64c464', candy3: '#f0a83c' },
  shapes: {
    scoop: { map: h40Small(h40Scoop(true)), step: 0.6, of: (name, at) => at === 2 },
    cherry: { map: h40Small(h40Scoop(false)), step: 0.6, of: (name, at) => at === 3 },
    roll: { map: h40Small(h40Roll(true)), step: 0.6, of: (name, at) => at === 4 },
    blueberry: { map: h40Small(h40Roll(false)), step: 0.6, of: (name, at) => at === 5 },
  } });
