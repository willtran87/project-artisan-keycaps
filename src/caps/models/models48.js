// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models48.js to models57.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models47.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Jelly Key: Chubby Piggy Banks: Lunar new year ------------------------------------------------------------------------------
// A piggy bank as square as the key: a big round snout over a small open mouth, eyes like screw heads, ears folded down
// over the sides, a slot for coins along the back, and rolls of fat above four short legs.

model('cdc778ad', 'Jelly Key', 'Chubby Piggy Banks – Lunar new year (2019/01/30)', 'body snout nostril mouth ear eye slit hoof slot', { ear: 'body', eye: 'body', hoof: 'snout', slot: 'body', nostril: 'snout' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Legs at the corners under a belly that hangs over them.
  add(cap(x, y, z, 0.95, 0.3, 0, 0.6), 0);
  melt(smax(box(x, y - 0.03, z - 0.76, 0.98, 0.94, 0.47, 0.45), n - 0.52, 0.3), 0.06, 0);
  melt(egg(x, y - 0.2, z - 0.86, 0.86, 0.8, 0.5), 0.2, 0);
  if (dist() > 0.5) return dist() - 0.3;
  melt(egg(ax - 0.7, v + 0.38, n - 0.27, 0.35, 0.34, 0.36), 0.14, 0);
  if (dist() < 0.08 && z > 0.24 && z < 0.62) swell(0.03 * sin(z * 48 + 1.5 * ax) * smooth(0.24, 0.34, z) * smooth(0.62, 0.52, z));
  melt(egg(ax - 0.74, y + 0.82, z - 0.2, 0.25, 0.2, 0.26), 0.08, 0);
  add(egg(ax - 0.76, y + 1.0, z - 0.1, 0.17, 0.13, 0.17), 7);
  add(egg(x, y - 1.0, z - 0.8, 0.1, 0.14, 0.12), 0);
  if (n > 0) {
    // Eyes set in round dents, each with a slit that runs down towards the snout.
    carve(egg(ax - 0.52, v - 0.15, n - 0.7, 0.27, 0.26, 0.2), 0.06, 0);
    add(egg(ax - 0.52, v - 0.15, n - 0.52, 0.2, 0.2, 0.17), 5);
    if (material() === 5 && line(ax, v, 0.34, 0.07, 0.7, 0.23, 0.042) < 0) { paint(-1, 6); swell(-0.03); }
    // Snout: a short fat drum with a rounded rim.
    const w = v + 0.3;
    melt(egg(x, w, n - 0.5, 0.4, 0.36, 0.18), 0.1, 0);
    add(smax(disc(x, w, 0.34, 0.3), abs(n - 0.64) - 0.2, 0.12), 1);
    if (n > 0.7) for (const i of [-1, 1]) carve(egg(x - i * 0.125, w - 0.03, n - 0.86, 0.062, 0.09, 0.1), 0.02, 2);
    carve(egg(x + 0.02, v + 0.75, n - 0.5, 0.17, 0.11, 0.16), 0.05, 3);
  }
  if (z > 0.7) {
    // Ears, thick and smooth, lying down over the shoulders.
    const a = ax - 0.76, c = z - 1.12, p = a * 0.6 - c * 0.8, q = a * 0.8 + c * 0.6;
    add(egg(p + 0.04, y - 0.2 - 0.15 * p, q - 0.06, 0.3, 0.22, 0.12), 4);
    carve(box(x, y - 0.5, z - 1.35, 0.075, 0.27, 0.16, 0.03), 0.03, 8);
  }
  return dist();
}, { name: 'Chubby Piggy Banks: Lunar new year', step: 0.6, defaults: { slit: '#1c1a1e', mouth: '#5c1c20' } });

// --- Jelly Key: The Immense Ocean series: World of Coral -------------------------------------------------------------------------
// A tall clear block over a reef: foam full of pores at the foot, coral berries heaped on it up to the top, and among
// them open tubes with a thick rim, cut across like slices of a sweet.

// The nearest of many pieces scattered through a block, s apart: [how far, a number of its own from 0 to 2].
const worldcoralPiece = (x_, y_, z_, s) => {
  const x = x_ / s, y = y_ / s, z = z_ / s, i = floor(x), j = floor(y), k = floor(z); let d = 9, own = 0;
  for (let a = 0; a < 8; a++) {
    const p = i + (x - i > 0.5 ? 1 : -1) * (a & 1), q = j + (y - j > 0.5 ? 1 : -1) * ((a >> 1) & 1), r = k + (z - k > 0.5 ? 1 : -1) * (a >> 2);
    const h = noise(p * 3.17, q * 5.31, r * 4.73, 31), g = noise(p * 5.77, q * 2.39, r * 3.41, 17), o = hypot(x - p - 0.2 - 0.6 * h, y - q - 0.2 - 0.6 * g, z - r - 0.5);
    if (o < d) { d = o; own = h + g; }
  }
  return [d, own];
};
const WORLDCORAL_TUBE = [
  // x, y, z, radius, kind: 0 or 1
  [-0.08, 0.04, 1.22, 0.19, 0], [0.3, -0.24, 1.22, 0.16, 1], [-0.2, -0.42, 1.2, 0.15, 0], [0.32, 0.26, 1.22, 0.15, 0], [-0.42, 0.34, 1.22, 0.14, 1], [-0.46, -0.12, 1.22, 0.12, 1],
  [-0.62, -0.72, 0.84, 0.17, 1], [-0.2, -0.8, 0.68, 0.18, 0], [0.16, -0.72, 0.92, 0.14, 1], [0.42, -0.86, 0.56, 0.17, 0], [-0.68, -0.9, 0.42, 0.13, 0],
  [0.62, -0.62, 1.0, 0.19, 0], [0.82, -0.78, 0.5, 0.16, 1], [0.82, -0.36, 0.68, 0.18, 0], [0.7, 0.04, 0.94, 0.17, 1], [0.8, 0.36, 0.74, 0.17, 0], [0.68, 0.5, 0.98, 0.14, 1],
];

model('d10df439', 'Jelly Key', 'The Immense Ocean series – World of Coral (2017/9/13)', 'body bud rim heart ring core reef pore glass foot gap', { gap: 'body', bud: 'body', rim: 'body', heart: 'body', ring: 'rim', core: 'heart', reef: 'body', pore: 'reef', glass: 'body', foot: 'reef' }, (x, y, z) => {
  begin();
  const e = smax(cap(x, y, z, 0.6, 0.06, 0, 1.24), hypot(x * 0.8, y * 0.8, z * 0.42) - 1.0, 0.1);
  add(e, 0);
  if (e > 0.05) return e;
  const a = noise(x * 4, y * 4, z * 4, 5) - 0.5;
  // Bare resin round the top, thickest at the back.
  if (z > 0.98 && (y > 0.42 + 0.3 * a || (abs(x) > 0.54 - 0.12 * max(0, y) + 0.14 * a && y > -0.42))) { paint(-1, 8); return dist(); }
  for (const [p, q, h, r, k] of WORLDCORAL_TUBE) {
    const d = hypot(x - p, y - q, z - h) + 0.012 * sin(3 * atan2(z - h + y - q, x - p) + p * 9);
    if (d < r) { paint(-1, (k ? 4 : 2) + (d < r * 0.55 ? 1 : 0)); swell(d < r * 0.55 ? -0.01 : 0.03); return dist(); }
  }
  if (z < 0.09) { paint(-1, 9); return dist(); }
  if (z < 0.46 + 0.36 * a) { paint(-1, noise(x * 13, y * 13, z * 13, 8) > 0.63 ? 7 : 6); if (material() === 7) swell(-0.02); return dist(); }
  // Berries.
  const [k, own] = worldcoralPiece(x, y, z, 0.2); swell(0.05 * (0.6 - k));
  if (k > 0.66) { paint(-1, 10); return dist(); }
  if (own > 1) paint(-1, 1);
  return dist();
}, { name: 'The Immense Ocean series: World of Coral', step: 0.65 });

// --- Jelly Key: The Mighty Ox ----------------------------------------------------------------------------------------------------
// A fat ox lolling on a woven sack, belly up: a small scowling head under ridged horns combed flat like hair, a dumbbell
// in one hoof and something bulky on the other shoulder, two stubby legs and a tail that hangs down in front.

model('1250c0b5', 'Jelly Key', 'The Mighty Ox (2021/01/26)', 'body head pants hoof horn nose sack bell bar load strap eye navel', { head: 'body', pants: 'body', nose: 'hoof', bar: 'bell', load: 'bell', strap: 'bar' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The sack, higher at the back, gathered in thick folds.
  add(cap(x, y, z, 0.94, 0.22, 0, 0.5 + 0.34 * smooth(-0.3, 0.8, y)), 6);
  if (dist() < 0.1) { const s = ax > abs(y) ? y : x; swell(0.055 * abs(cos(s * 8.5 + 0.6)) - 0.02 + 0.01 * sin(s * 42) * sin(z * 42)); }
  // Belly, chest and shoulders.
  add(egg(x, y + 0.13, z - 0.84, 0.86, 0.72, 0.62), 0);
  melt(egg(x, y - 0.12, z - 1.22, 0.62, 0.46, 0.4), 0.16, 0);
  // Legs stuck out over the corners.
  melt(limb(ax, y, z, 0.56, -0.46, 0.5, 0.78, -0.78, 0.44, 0.3, 0.22), 0.06, 2);
  if (y < -0.2 && material() === 0 && dist() < 0.05 && 0.824 * y + 0.506 * (z - 0.54) < -0.33 + 0.2 * x * x) paint(-1, 2);
  add(egg(ax - 0.86, y + 0.93, z - 0.44, 0.17, 0.15, 0.18), 3);
  if (y < 0) paint(hypot(x, 0.824 * y + 0.506 * (z - 0.54) + 0.23) - 0.045, 12);
  // Tail with its tuft.
  add(tube(x, y, z, [0.04, -0.78, 0.5, 0.08, 0.2, -1.0, 0.44, 0.08, 0.16, -1.08, 0.24, 0.07]), 1);
  add(tube(x, y, z, [0.12, -1.08, 0.2, 0.08, -0.02, -1.1, 0.15, 0.1, -0.2, -1.1, 0.14, 0.03]), 3);
  if (z > 0.8) {
    // Arms.
    melt(tube(x, y, z, [0.5, 0.1, 1.3, 0.22, 0.9, -0.1, 1.1, 0.19, 0.76, -0.46, 1.14, 0.15]), 0.06, 0);
    melt(tube(x, y, z, [-0.5, 0.1, 1.3, 0.22, -0.92, -0.04, 1.1, 0.19, -0.86, -0.36, 1.16, 0.15]), 0.06, 0);
    add(egg(x - 0.7, y + 0.6, z - 1.1, 0.15, 0.13, 0.14), 3);
    add(egg(x + 0.92, y + 0.46, z - 1.14, 0.14, 0.13, 0.14), 3);
    // The dumbbell, held across.
    const p = x - 0.64, q = hypot(y + 0.62 - 0.1 * p, z - 1.3);
    add(smax(q - 0.08, abs(p) - 0.3, 0.03), 8);
    add(smax(q - 0.17, abs(abs(p) - 0.27) - 0.1, 0.06), 7);
    // What the other one holds: two blocks strapped together, leaning on the shoulder.
    const u = x + 0.76, w = (y + 0.34) * C + (z - 1.34) * S, n = (z - 1.34) * C - (y + 0.34) * S, i = u * 0.95 - w * 0.3, j = w * 0.95 + u * 0.3;
    add(box(i, abs(j) - 0.21, n, 0.21, 0.17, 0.15, 0.05), 9);
    add(box(i, j, n, 0.17, 0.1, 0.12, 0.03), 10);
    // The head, tipped back: heavy brows, a long muzzle, small ears.
    const v = (y - 0.12) * C + (z - 1.62) * S, m = (z - 1.62) * C - (y - 0.12) * S;
    if (hypot(x * 0.7, v, m) < 0.95) {
      add(egg(x, v, m, 0.4, 0.36, 0.34), 1);
      add(limb(ax, v, m, 0.34, 0.02, 0, 0.62, -0.06, -0.04, 0.1, 0.06), 1);
      melt(limb(x, v, m, 0, -0.04, 0.24, 0, -0.26, 0.36, 0.18, 0.18), 0.08, 1);
      melt(egg(x, v + 0.34, m - 0.44, 0.21, 0.13, 0.13), 0.02, 5);
      paint(max(hypot(ax - 0.1, v + 0.33) - 0.04, 0.5 - m), 12);
      add(egg(ax - 0.21, v - 0.0, m - 0.29, 0.11, 0.07, 0.07), 11);
      paint(hypot(ax - 0.17, v + 0.01) - 0.045, 12);
      melt(limb(ax, v, m, 0.07, 0.07, 0.37, 0.36, 0.17, 0.24, 0.075, 0.08), 0.02, 1);
      // Horns: a ridged fringe that runs out into two upturned tips.
      add(egg(x, v - 0.31, m - 0.04, 0.46, 0.17, 0.32), 4);
      add(tube(ax, v, m, [0.3, 0.3, 0.06, 0.15, 0.62, 0.2, 0.04, 0.1, 0.82, 0.3, 0.04, 0.07, 0.86, 0.46, 0.02, 0.025]), 4);
      if (material() === 4 && dist() < 0.05) swell(0.022 * cos(x * 32));
    }
  }
  return dist();
}, { name: 'The Mighty Ox', step: 0.6, defaults: { eye: '#e8e8ec', navel: '#3a1c18' } });

// --- Jelly Key: Artifact Series: Lozenge Valleys ---------------------------------------------------------------------------------
// Thin sheets glued into a block and cut down in terraces: a lattice of tall lozenges on top, each a valley that steps down
// inside it, and the edges of the sheets running round the sides as stripes.

// Looks into a block of sheets from the front: the first solid spot below (x, y, z), as its depth under the top.
const artifactDig = (x, y, z, top, floor_, solid) => {
  for (let t = 0; t < 1.1; t += 0.022) { const d = max(0, top - z + t); if (d >= floor_) return floor_; if (solid(x - 0.1735 * t, y + 0.561 * t, d)) return d; }
  return floor_;
};
// Lozenges 0.6 wide and 1.16 long; 0 on the lattice, 0.5 in the middle of each.
const lozengeAt = (x, y) => { const u = (x + 0.02) / 0.62, w = (y + 0.12) / 1.2, a = u + w, b = u - w; return min(abs(a - round(a)), abs(b - round(b))); };
const lozengeSolid = (x, y, d) => lozengeAt(x, y) < 0.07 + 0.112 * floor(d / 0.15);

model('96d6567', 'Jelly Key', 'Artifact Series – Lozenge Valleys (2018/07/14)', 'body grid first second third pit thread cord hem', { cord: 'thread', hem: 'cord' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.7, 0.1, 0, 1.1);
  add(e, 0);
  if (e > 0.05) return e;
  if (z > 0.76 && max(abs(x), abs(y - 0.03)) < 0.8) {
    const d = artifactDig(x, y, z, 1.1, 0.6, lozengeSolid);
    if (d >= 0.6) { if (z > 0.9) { paint(-1, 5); return dist(); } } else {
      const k = floor(d / 0.15), f = d / 0.15 - k;
      paint(-1, f > 0.25 ? 0 : k + 1);
      return dist();
    }
  }
  // The stripes: one sheet in two is bright.
  const k = z / 0.105, i = floor(k), f = k - i;
  if (f > 0.5) paint(-1, i > 4 ? 6 : i > 2 ? 7 : 8);
  return dist();
}, { name: 'Artifact Series: Lozenge Valleys', step: 0.75 });

// --- Jelly Key: Artifact series: Oasis 8-bit ----------------------------------------------------------------------------------------
// The same sheets cut in little squares: terraces like the steps of an old computer game, down to a lump of crystal in the middle.

const OASIS_MAP = [
  // how many sheets are cut away at each square; the top row is the back of the key
  '0011211000', '0112221100', '1122332110', '1223443210', '2234554321', '2345666432', '2345666432', '3334555421', '3333443200', '3333332000',
];
const oasisLevel = (i, j) => OASIS_MAP[clamp(j, 0, 9)].charCodeAt(clamp(i, 0, 9)) - 48;

model('ea8d8cc5', 'Jelly Key', 'Artifact series: Oasis 8-bit (2018/07/07)', 'body first second third fourth fifth sixth crystal thread cord hem', { fourth: 'third', sixth: 'fifth', cord: 'thread', hem: 'cord' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.65, 0.1, 0, 1.08);
  add(e, 0);
  if (e > 0.05) return e;
  if (z > 1.0) {
    // Every step casts a dark line on the one below it, widest under the back wall.
    const p = x / 0.128 + 5, q = 5 - (y - 0.03) / 0.128, i = floor(p), j = floor(q), k = oasisLevel(i, j), f = p - i, g = q - j;
    const wall = (g < 0.42 && oasisLevel(i, j - 1) < k) || (g > 0.82 && oasisLevel(i, j + 1) < k) || (f < 0.28 && oasisLevel(i - 1, j) < k) || (f > 0.74 && oasisLevel(i + 1, j) < k);
    paint(-1, wall ? 0 : k + 1); if (k > 5) swell(0.012 * noise(x * 16, y * 16, 1, 4));
    return dist();
  }
  const k = z / 0.112, i = floor(k), f = k - i;
  if (f > 0.55) paint(-1, 8 + i % 3);
  return dist();
}, { name: 'Artifact series: Oasis 8-bit', step: 0.75 });

// --- Jelly Key: Artifact series: Natural Metaphors ----------------------------------------------------------------------------------
// Sheets of pale wood with a landscape on top under clear resin: ragged cliffs of moss, and water that falls over the near corner.

model('e1b02b76', 'Jelly Key', 'Artifact series – Natural Metaphors (2018/07/01)', 'body band moss shade rock water deep foam rim', { moss: 'body', shade: 'moss', rock: 'body', deep: 'water', foam: 'water', rim: 'body' }, (x, y, z) => {
  begin();
  const e = smax(cap(x, y, z, 0.64, 0.12, 0, 1.24), hypot(x * 0.8, y * 0.8, z * 0.42) - 1.02, 0.12);
  add(e, 0);
  if (e > 0.05) return e;
  const a = noise(x * 5, y * 5, z * 5, 7) - 0.5, b = noise(x * 12, y * 12, z * 12, 3) - 0.5, c = (x + y) * 0.7071;
  // Water down the near corner.
  const fall = x > -0.2 && y < 0.2 ? abs(c + 0.04) - 0.2 - 0.16 * max(0, z - 0.3) + 0.2 * a + 0.1 * b : 9;
  const shore = 0.8 + 0.34 * a + 0.14 * b;
  if (z < shore && (fall > 0 || z < 0.3 + 0.1 * a)) {
    const k = z / 0.16, i = floor(k); if (k - i > 0.74 - 0.12 * (i % 3)) paint(-1, 1); if (z > shore - 0.05) paint(-1, 8);
    return dist();
  }
  if (fall < 0 && z < 1.16) { paint(-1, b > 0.12 ? 7 : z < 0.7 + 0.4 * a ? 6 : 5); return dist(); }
  const pond = hypot(x - 0.22, (y - 0.02) * 0.9) - 0.27 + 0.3 * a;
  if (z > 1.1 && pond < 0) { paint(-1, b > 0.14 ? 7 : pond < -0.12 ? 6 : 5); return dist(); }
  if (z > 1.0 && x < -0.12 + 0.3 * a && y > 0.12 + 0.4 * b) { paint(-1, 4); return dist(); }
  paint(-1, b > 0.02 ? 2 : 3); swell(0.03 * smooth(-0.2, 0.3, b));
  if (a > 0.24) paint(-1, 4);
  return dist();
}, { name: 'Artifact series: Natural Metaphors', step: 0.65 });

// --- Jelly Key: Jelly Bunny ---------------------------------------------------------------------------------------------------------
// A little animal asleep on its back: a wide flat face in a thick ring of fluff, ears flopping out behind it, a tongue of
// fluff over the front edge, all on a low smooth block.

model('9ccb6e3', 'Jelly Key', 'Jelly Bunny (2018/06/21)', 'body fluff face ear eye nose cheek seam', { ear: 'face', cheek: 'face', nose: 'eye', seam: 'face' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.9, 0.3, 0, 0.78), 0);
  if (dist() > 0.7) return dist() - 0.45;
  const a = noise(x * 6, y * 6, z * 6, 3) - 0.5, b = noise(x * 15, y * 15, z * 15, 9) - 0.5;
  add(egg(x, y - 0.02, z - 0.8, 0.8, 0.72, 0.42), 2);
  melt(egg(ax - 0.2, y + 0.24, z - 1.03, 0.27, 0.3, 0.19), 0.1, 2);
  if (dist() < 0.05 && z > 1 && material() === 2) {
    const r = hypot(x, y), t = atan2(y - 0.08, x);
    if (r > 0.2) swell(0.004 * sin(t * 40));
    if (y < 0.05 && ax < 0.03) { paint(-1, 7); swell(-0.05); }
    if (line(ax, y, 0.22, 0.19, 0.48, 0.09, 0.043) < 0) { paint(-1, 4); swell(0.01); }
    else if (disc(ax - 0.4, y + 0.06, 0.14, 0.09) < 0) paint(-1, 6);
  }
  add(egg(x, y - 0.1, z - 1.23, 0.085, 0.06, 0.06), 5);
  add(limb(x, y, z, 0, 0.08, 1.24, 0, -0.02, 1.24, 0.035), 5);
  // Fluff.
  const s = (ax ** 2.6 + abs(y) ** 2.6) ** (1 / 2.6);
  add((hypot(s - 0.86, (z - 0.84) * 0.95) - 0.22 - 0.1 * a - 0.045 * b) * 0.8, 1);
  add((egg(x - 0.04, y + 0.98, z - 0.56, 0.21, 0.17, 0.36) - 0.1 * a - 0.07 * b) * 0.8, 1);
  // Ears.
  const p = ax - 0.7, q = z - 1.12;
  if (y > 0.3) add(egg(p * 0.85 - q * 0.52, y - 0.84, p * 0.52 + q * 0.85, 0.35, 0.18, 0.27), 3);
  return dist();
}, { name: 'Jelly Bunny', step: 0.5 });

// --- Jelly Key: Jelly Hazard V2.0 ---------------------------------------------------------------------------------------------------
// A tall plain key cast like a fruit jelly: frosted on top, paler round the shoulders and full of color further down.

model('ebb80a5', 'Jelly Key', 'Jelly Hazard V2.0 (2017/09/03)', 'body top shoulder foot', { top: 'body', shoulder: 'body', foot: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.07, 0.07, 1.2), 0);
  if (z > 1.08 && max(abs(x), abs(y - 0.04)) < 0.63) paint(-1, 1);
  else if (z > 0.84 + 0.1 * abs(x) * abs(y)) paint(-1, 2);
  else if (z < 0.4) paint(-1, 3);
  return dist();
}, { name: 'Jelly Hazard V2.0', step: 0.8 });

// --- Jelly Key: Nebula Fragment -----------------------------------------------------------------------------------------------------
// Black below, clear above: a cloud of glittering gas turns under the dome, with a different color in every corner.

model('24166ba4', 'Jelly Key', 'Nebula Fragment (2017/04/30)', 'body front back flank core void star', { core: 'front', void: 'body' }, (x, y, z) => {
  begin();
  const e = smax(cap(x, y, z, 0.7, 0.07, 0.02, 1.2), hypot(x * 0.8, y * 0.8, z * 0.42) - 1.02, 0.1);
  add(e, 0);
  if (e > 0.04) return e;
  const w = noise(x * 3, y * 3, z * 3, 4) - 0.5, r = hypot(x, y - 0.02);
  // The gas lies in a bowl that hangs lowest at the corners.
  if (z < 0.74 - 0.2 * (r - 0.9) + 0.16 * w) { if (noise(x * 21, y * 21, z * 21, 6) > 0.89) paint(-1, 6); return dist(); }
  const a = atan2(y, x) + 3.2 * r + 1.4 * w, g = noise(cos(a) * r * 3.4 + 7, sin(a) * r * 3.4, z * 1.6, 11), f = noise(x * 7, y * 7, z * 7, 13);
  if (0.62 * g + 0.38 * f < 0.4) paint(-1, 5);
  else if (r < 0.34 + 0.2 * w && z > 1) paint(-1, 4);
  else { const p = x * 0.8 + 0.7 * w, q = y + 0.6 * w; paint(-1, p > 0.3 && p > q * 0.6 ? 3 : q > 0.02 ? 2 : 1); }
  if (noise(x * 19, y * 19, z * 19, 6) > 0.86) paint(-1, 6);
  return dist();
}, { name: 'Nebula Fragment', step: 0.75, defaults: { star: '#e8ecf8' } });

// --- Jelly Key: Joiha logo ----------------------------------------------------------------------------------------------------------
// A flat key with a clear border, and the maker's old sign in it: an open hand whose palm is a laughing mouth.

const joihaHand = (x, y) => min(
  max(disc(x + 0.01, y + 0.16, 0.45, 0.46), y - 0.1), line(x, y, -0.36, -0.12, -0.46, 0.24, 0.095), line(x, y, -0.2, 0, -0.19, 0.51, 0.09), line(x, y, 0.04, 0, 0.055, 0.57, 0.09), line(x, y, 0.26, -0.05, 0.3, 0.48, 0.088), line(x, y, 0.35, -0.1, 0.52, 0.27, 0.085),
);

model('d24d92ba', 'Jelly Key', 'Joiha logo (2013/11/16)', 'body edge hand mouth lip', { edge: 'body', mouth: 'body', lip: 'edge' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.06, 0, 1.0), 0);
  if (z < 0.93) { paint(-1, 1); return dist(); }
  const w = rect(x, y - 0.04, 0.73, 0.73, 0.1);
  if (w > 0) { paint(-1, 4); return dist(); }
  const v = y - 0.02, h = joihaHand(x, v);
  if (h < 0) paint(-1, max(disc(x + 0.02, v + 0.2, 0.32, 0.31), v + 0.2 + 0.06 * x) < 0 ? 3 : 2);
  return dist();
}, { name: 'Joiha logo', step: 0.85, defaults: { hand: '#f4f2f2' } });

// --- Jelly Key: Constellation line 2 ------------------------------------------------------------------------------------------------
// Deep clear resin with crumpled leaf metal sunk in it, thickest under the top.

model('7f765053', 'Jelly Key', 'Constellation line 2 (2018/03/14)', 'body leaf glint fold foot', { glint: 'leaf', fold: 'leaf', foot: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.06, 0, 1.1), 0);
  if (dist() > 0.04) return dist();
  const a = noise(x * 3.1 + 0.6, y * 3.1 + 0.4, z * 3.1, 23), b = noise(x * 9, y * 9, z * 9, 8);
  if (z < 0.14) { paint(-1, 4); return dist(); }
  if (0.68 * a + 0.32 * b > (z > 1 ? 0.43 : 0.47)) {
    // Creases run every which way, so neighbouring facets catch the light or lose it.
    const [d, own] = worldcoralPiece(x + 0.05 * b, y, z, 0.17);
    paint(-1, own > 1.12 ? 2 : own > 0.86 || d < 0.2 ? 1 : 3);
  }
  return dist();
}, { name: 'Constellation line 2', step: 0.8 });

// --- Jelly Key: Nebula series: Pillar of Creation -----------------------------------------------------------------------------------
// A dark block with a disc of gas under its dome, wound in glittering rings round a small bright heart.

model('3a5d69cd', 'Jelly Key', 'Nebula series – Pillar of Creation (2016/4/5)', 'body glow heart ring gas swirl lip corner', { glow: 'body', swirl: 'gas', lip: 'gas', corner: 'body' }, (x, y, z) => {
  begin();
  const e = smax(cap(x, y, z, 0.68, 0.09, 0.02, 1.2), hypot(x * 0.8, y * 0.8, z * 0.42) - 1.02, 0.12);
  add(e, 0);
  if (e > 0.04) return e;
  const w = noise(x * 3.4, y * 3.4, z * 3.4, 4) - 0.5, r = hypot(x, y - 0.02) + 0.1 * w, a = atan2(y, x);
  if (z < 0.72 + 0.14 * w - 0.1 * (r - 0.9)) { if ((x > abs(y) ? 0.62 : 0.4) + 0.5 * w > 0.5) paint(-1, 1); return dist(); }
  if (z < 0.82 + 0.16 * w) { paint(-1, 6); return dist(); }
  if (z > 0.98 && x < 0.2 && y > 0.3 && r > 0.72 + 0.1 * w) { paint(-1, 7); return dist(); }
  const s = r + 0.05 * sin(a + 1) + (z < 1.1 ? 0.5 * (1.1 - z) : 0);
  if (s < 0.23) paint(-1, 2); else if (s < 0.36) paint(-1, 3);
  else { const k = s * 4.6 + a / (2 * PI) + 0.5 * w; paint(-1, k - floor(k) < 0.42 ? 5 : 4); }
  return dist();
}, { name: 'Nebula series: Pillar of Creation', step: 0.75 });

// --- Jelly Key: Artifact series: Oasis -----------------------------------------------------------
// Sheets of pale wood with a pool cut into the top like a map: every sheet steps further in, down to a dark
// middle. The resin runs over the near corner, and down the two corners beside it in ragged fingers.

model('3206eb5f', 'Jelly Key', 'Artifact series – Oasis (2016/4/5)', 'body seam char pool mid deep core', { mid: 'pool', deep: 'mid', core: 'deep' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.62, 0.2, 0, 1.4);
  add(e, 0);
  if (e > 0.05) return e;
  // p runs across the near corner, q away from it.
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, a = noise(x * 4.4, y * 4.4, 3, 7) - 0.5, b = noise(x * 11, y * 11, 5, 3) - 0.5;
  if (z < 1.24) {
    const i = floor(z / 0.172), g = z / 0.172 - i;
    if (g > 0.68) { paint(-1, 1); swell(-0.012); }
    // Every sheet of wood ends somewhere else, so the edge of the resin goes in steps.
    const h = noise(i * 3.7, 1.5, 2, 5) - 0.5, near = abs(p + 0.15 + 0.3 * h) - 0.11 - 0.22 * smooth(0.6, 1.2, z) - 0.12 * h + 0.09 * b, arms = 1.0 - 0.42 * smooth(0.6, 1.2, z + 0.14 * a) - abs(p) + 0.16 * h + 0.12 * b;
    const w = z > 0.61 && x > -0.4 && y < 0.4 ? near : 9, s = z > 0.72 ? arms : 9, d = min(w, s);
    if (d < 0) paint(-1, g < 0.24 ? 2 : i % 2 ? 4 : 3); else if (d < 0.045) paint(-1, 2);
    return dist();
  }
  // Rings of the pool, a little uneven, with the middle off to one side.
  const f = hypot(p + 0.02, (q - 0.04) * 1.04) + 0.02 * sin(5 * atan2(q, p) + 1) + 0.06 * a + 0.05 * b, m = hypot(p - 0.1, q - 0.0) + 0.018 * sin(5 * atan2(q, p - 0.1)) + 0.04 * a + 0.04 * b, spill = q < -0.2 ? max(abs(p + 0.05) - 0.17 - 0.1 * a, q + 0.3) : 9;
  const arms = 0.6 - abs(p) + 0.2 * a + 0.12 * b + 0.3 * max(0, abs(q) - 0.12);
  if (min(f - 0.56, spill) < 0) {
    paint(-1, f > 0.52 && spill > 0.03 ? 2 : 3);
    if (f < 0.42) paint(-1, f > 0.385 ? 2 : 4);
    if (m < 0.285) paint(-1, m > 0.25 ? 2 : 5);
    if (m < 0.155) paint(-1, 6);
  } else if (min(f - 0.56, spill) < 0.02) paint(-1, 2);
  else if (arms < 0) paint(-1, arms > -0.035 ? 2 : 3);
  return dist();
}, { name: 'Artifact series: Oasis', step: 0.7, defaults: { char: '#4c3428' } });

// --- Jelly Key: Retro TV series: Ageless console --------------------------------------------------
// A little arcade machine: a box with cut-in details, over it one bent shell that is the control panel in front, the
// frame round the picture and the hood on top. A ball-topped stick and two buttons; viruses and blood cells on the screen.

const AGELESS_BUGS = [-0.28, 0.5, 0.3, 0.33, -0.6, -0.62, 0.21, 0.24, 0.58, 0.04, 0.27, 0.3], AGELESS_CELLS = [-0.76, -0.24, 0.29, 0.29, 0.2, -0.62, 0.38, 0.27, 0.36, 0.78, 0.17, 0.15, 0.9, -0.08, 0.2, 0.24];

model('36bfd7c3', 'Jelly Key', 'Retro TV series – Ageless console (2021/06/22)', 'body shell mark steel digit screen virus spike cell core stick blue red', {}, (x, y, z) => {
  // w runs up the screen, f comes out of it.
  const ax = abs(x), w = 0.695 * (y + 0.52) + 0.72 * (z - 0.7), f = -0.72 * (y + 0.52) + 0.695 * (z - 0.7);
  begin();
  // The box, and the back that leans away behind the screen.
  add(smax(smax(ax - 0.99, abs(y) - 1.06 + 0.12 * z, 0.2), max(z - 0.54, -z), 0.05), 0);
  add(smax(smax(ax - 0.95 + 0.06 * z, y - 1.04 + 0.32 * max(0, z - 0.4), 0.24), max(f + 0.2, z - 1.6, 0.35 - z), 0.16), 0);
  if (dist() > 0.7) return dist() - 0.4;
  // The shell: panel, frame and hood.
  let s = smax(smax(ax - 1.0, abs(y + 0.6) - 0.43, 0.24), smax(z - 0.72 - 0.12 * (y + 0.6), 0.52 - z, 0.09), 0.06);
  s = smin(s, smax(smax(ax - 0.99 + 0.05 * w, abs(w - 0.62) - 0.76, 0.26), smax(f - 0.12, -0.24 - f, 0.12), 0.1), 0.1);
  s = smin(s, smax(limb(0, y - 0.44, z - 1.58, 0, 0, 0, 0, 0.001, 0, 0.19), ax - 0.92, 0.2), 0.12);
  add(s, 1);
  if (abs(z - 0.52) < 0.022 && y < 0.1 && dist() < 0.05) paint(-1, 2);
  // The screen lies deep in the frame.
  const u = x / 0.76, t = (w - 0.63) / 0.54, r = rect(x, w - 0.63, 0.76, 0.54, 0.15);
  if (f > -0.2 && r < 0.12) {
    carve(max(r, -0.02 - f), 0.05, 1);
    if (r < 0.03 && f < 0.05) {
      paint(-1, 5);
      for (let i = 0; i < 16; i += 4) { const d = disc(u - AGELESS_CELLS[i], t - AGELESS_CELLS[i + 1], AGELESS_CELLS[i + 2], AGELESS_CELLS[i + 3]); if (d < 0) paint(-1, disc(u - AGELESS_CELLS[i], t - AGELESS_CELLS[i + 1] - 0.02, AGELESS_CELLS[i + 2] * 0.55, AGELESS_CELLS[i + 3] * 0.5) < 0 ? 9 : 8); }
      for (let i = 0; i < 12; i += 4) {
        const p = u - AGELESS_BUGS[i], q = t - AGELESS_BUGS[i + 1], d = disc(p, q, AGELESS_BUGS[i + 2], AGELESS_BUGS[i + 3]), c = atan2(q, p) * 1.115;
        if (d < 0.13 && abs(c - round(c)) < 0.24 && d > -0.05) paint(-1, 7);
        else if (d < 0) paint(-1, 6);
      }
    }
  }
  // Stick and buttons on the panel.
  if (y < -0.4 && z > 0.6) {
    add(limb(x + 0.72, y + 0.78, z, 0, 0, 0.7, 0, 0, 0.92, 0.06), 1);
    add(ball(x + 0.72, y + 0.78, z - 0.99, 0.135), 10);
    add(egg(x - 0.14, y + 0.76, z - 0.73, 0.15, 0.12, 0.1), 11);
    add(egg(x - 0.6, y + 0.76, z - 0.73, 0.14, 0.12, 0.11), 12);
  }
  if (dist() > 0.06) return dist();
  if (y < -0.86) {
    const m = material();
    // Two digits like a clock, an arrow, a small module and the corner piece.
    if (m === 0) {
      const g = z - 0.28, l = min(abs(rect(x + 0.3, g, 0.13, 0.13, 0.03)), line(x + 0.66, g, -0.13, 0.13, 0.13, 0.13, 0), line(x + 0.66, g, 0.13, 0.13, 0.13, 0, 0), line(x + 0.66, g, 0.13, 0, -0.13, 0, 0), line(x + 0.66, g, -0.13, 0, -0.13, -0.13, 0), line(x + 0.66, g, -0.13, -0.13, 0.13, -0.13, 0));
      if (l < 0.024) paint(-1, 4);
      if (poly(x - 0.13, g, [-0.07, 0.1, 0.09, 0, -0.07, -0.1]) < 0) { paint(-1, 2); swell(-0.03); }
      const k = rect(x - 0.48, g, 0.13, 0.15, 0.03);
      if (k < 0.03) paint(-1, k < 0 ? 3 : 2);
      if (disc(x - 0.48, g + 0.02, 0.05) < 0) paint(-1, 2);
      if (rect(x - 0.88, z - 0.12, 0.13, 0.12, 0.02) < 0) paint(-1, 3);
    }
    // The maker's name along the lip, too small to spell out.
    if (m === 1 && abs(z - 0.59) < 0.05 && x > -0.5 && x < 0.72) { const i = floor((x + 0.5) * 9.5), h = (x + 0.5) * 9.5 - i; if (h < 0.72 && i !== 5 && (h < 0.3 || abs(z - 0.59 - (i % 2 ? 0.032 : -0.03)) < 0.02)) paint(-1, 2); }
  }
  if (ax > 0.8 && y > -0.95) {
    const m = material(), c = hypot(y - 0.48, z - 0.86), o = hypot(y - 0.52, z - 0.26);
    if (m === 0) {
      if (c < 0.33) { paint(-1, c < 0.26 ? 3 : 2); if (c < 0.26) swell(0.035); if (poly(y - 0.48, z - 0.86, [-0.03, 0.12, 0.09, -0.1, -0.13, -0.08]) < 0) paint(-1, 2); }
      else if (o < 0.15) paint(-1, o > 0.11 || o < 0.04 ? 2 : 3);
      else if (rect(y + 0.12, z - 0.24, 0.1, 0.12, 0.03) < 0) paint(-1, 3);
      else if (hypot(y + 0.62, z - 0.27) < 0.05) paint(-1, 2);
      else if (abs(z - 0.13) < 0.05 && y > 0.06 && y < 0.34 && sin(y * 52) > 0) paint(-1, 2);
    } else if (m === 1 && abs(f + 0.06) < 0.055 && w > 0.0 && w < 0.72) { const h = w * 9.5, i = floor(h); if (h - i < 0.7 && (h - i < 0.3 || abs(f + 0.06 - (i % 2 ? 0.035 : -0.03)) < 0.022)) paint(-1, 2); }
  }
  return dist();
}, { name: 'Retro TV series: Ageless console', step: 0.6, defaults: { mark: '#1c1a1e', digit: '#1c1a1e', steel: { c: '#7c8488', metal: true }, virus: { c: ['#3ca428', '#b4e03c'], mix: 'marble', scale: 3 }, spike: '#e03848', cell: '#c8181c', core: '#7c1014' } });

// --- Jelly Key: Xmaslicious -----------------------------------------------------------------------
// A Christmas tree squeezed onto one key: three skirts of needles with thick icing on their hems, candy canes
// slung between them, a small one round the tip, and round baubles.

const XMASLICIOUS_BALLS = [[-0.62, -1.04, 0.16, 0.15, 5], [-0.4, -0.78, 0.8, 0.17, 6], [0.88, -0.36, 0.64, 0.15, 5], [0.34, -0.52, 1.32, 0.16, 5], [0.56, -0.02, 1.32, 0.13, 6], [-0.26, 0.12, 1.66, 0.13, 6], [-0.78, 0.3, 0.92, 0.13, 5], [-0.56, 0.32, 1.32, 0.12, 6]];

model('e8174640', 'Jelly Key', 'Xmaslicious (2018/12/11)', 'body icing cane stripe twist ball bead', { cane: 'icing', twist: 'stripe', bead: 'ball' }, (x, y, z) => {
  begin();
  // r is a radius with the corners pushed out, a goes round from the front.
  const r = 0.55 * sqrt(hypot(x * x, y * y)) + 0.45 * hypot(x, y), a = atan2(x, -y), tilt = z + 0.13 * x, n = noise(x * 5.5, y * 5.5, z * 3, 6) - 0.5;
  // Three skirts, each a cone with a hem that hangs over the cane below.
  let d = smax((r - 1.15 + 0.4 * z) * 0.92, max(z - 0.42, -z), 0.08);
  d = smin(d, smax((r - 0.9 + 0.62 * (tilt - 0.6)) * 0.85, max(tilt - 1.12, 0.52 - tilt), 0.12), 0.02);
  d = smin(d, smax((r - 0.64 + 0.8 * (tilt - 1.22)) * 0.78, 1.1 - tilt, 0.1), 0.02);
  d = smin(d, limb(x, y, z, 0, 0, 1.6, 0, 0, 1.86, 0.15, 0.07), 0.06);
  add(d, 0);
  if (d < 0.1) {
    // Icing: lumps along each hem with a ragged upper edge.
    const lump = abs(sin(a * 3.4 + 2.2 * noise(a * 1.5 + 4, z > 1.1 ? 3 : 1, 2, 9))), h = z < 0.42 ? 0.1 + 0.4 * n - z : tilt > 1.1 ? 1.23 + 0.1 * lump + 0.42 * n - tilt : 0.65 + 0.1 * lump + 0.5 * n - tilt;
    const hem = h - (z > 0.42 && z < 1.1 ? 0.3 * smooth(0.22, 0.08, abs(a + 0.42)) : 0);
    if (hem > 0) { swell(z < 0.42 ? 0.012 : min(hem * 0.5, 0.055 + 0.02 * lump)); paint(-1, 1); }
    else swell(0.02 * sin(a * 30 + 3 * n));
  }
  // The canes hang lower on the right.
  for (let i = 0; i < 2; i++) {
    const R = i ? 0.72 : 1.03, k = i ? 0.12 : 0.135, h = tilt - (i ? 1.07 : 0.4), c = hypot(r - R, h) - k;
    if (c < dist()) { const s = (a * (i ? 14 : 18) + 1.1 * atan2(h, r - R)) / (2 * PI) + 20, j = floor(s); add(c, s - j < 0.46 ? (j & 1 ? 4 : 3) : 2); }
  }
  if (z > 1.35) {
    const h = z - 1.62 + 0.42 * x, c = hypot(hypot(x - 0.04, y + 0.05) - 0.24, h) - 0.085, s = (atan2(x, -y) * 5 + atan2(h, hypot(x, y) - 0.25)) / (2 * PI) + 20, j = floor(s);
    if (y < 0.15) add(max(c, y - 0.13), s - j < 0.45 ? (j & 1 ? 4 : 3) : 2);
  }
  for (const [i, j, k, R, m] of XMASLICIOUS_BALLS) add(ball(x - i, y - j, z - k, R), m);
  return dist();
}, { name: 'Xmaslicious', step: 0.6 });

// --- Jelly Key: Artifact series: Legendary Castles ------------------------------------------------
// A tall, soft block of cloudy resin with clockwork sunk into the top: one big wheel full of smaller ones, inside a gold
// line that bulges out twice towards the near corner.

/** Is u, w on a wheel of radius r with n teeth and four spokes? 1 on its metal, 0 in a gap, -1 outside it. */
const legendaryWheel = (u, w, r, n, rim) => {
  const c = hypot(u, w), a = atan2(w, u);
  if (c > r + 0.03 * (r > 0.3 ? 1 : 0.6) * sign(sin(n * a))) return -1;
  return c > rim * r || c < 0.3 * r || (r < 0.3 && min(abs(u + 0.4 * w), abs(w - 0.4 * u)) < 0.02) ? 1 : 0;
};

model('358c3898', 'Jelly Key', 'Artifact series – Legendary Castles (2018/07/15)', 'body cloud well line gear steel pit side', { well: 'body', side: 'well' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.64, 0.26, 0, 1.36);
  add(e, 0);
  if (e > 0.05) return e;
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, a = noise(x * 2.8, y * 2.8, z * 2.8, 5), b = noise(x * 8, y * 8, z * 8, 3), c = 0.45 * a + 0.55 * b;
  if (c > 0.57 - 0.2 * smooth(0.3, 0.04, z) - 0.05 * smooth(1.0, 1.3, z)) paint(-1, 1);
  if (z < 0.86) return dist();
  // Two outlines joined: a circle round the wheel, and a wider bowl that reaches over the near corner.
  const v = q + 0.16, drop = 0.9 * max(0, 1.24 - z), ringed = min(hypot(p, v - 0.02) - 0.53 + drop, z > 1.0 ? disc(p, v + 0.16, 0.72, 0.5) + drop : 9);
  if (abs(ringed) < 0.024) paint(-1, 3);
  else if (ringed < 0) {
    paint(-1, v < -0.38 && abs(p) > 0.05 ? (b > 0.5 ? 7 : 6) : 2);
    // The gold wheel, a silver one with spokes in it, and a small one that sits on the rim behind.
    const t = legendaryWheel(p, v, 0.39, 30, 0.78), k = legendaryWheel(p, v, 0.21, 12, 0.72), h = legendaryWheel(p + 0.16, v - 0.24, 0.1, 8, 0.5);
    if (t >= 0) paint(-1, t && hypot(p, v) > 0.25 ? 4 : 6);
    if (k >= 0) paint(-1, k ? 5 : 6);
    if (h >= 0) paint(-1, h ? 5 : 6);
  }
  return dist();
}, { name: 'Artifact series: Legendary Castles', step: 0.7, defaults: { line: { c: '#d8b45c', metal: true }, gear: { c: '#e4bc50', metal: true }, steel: '#dcd8cc', pit: '#383024' } });

// --- Jelly Key: Arousal Of Three Worlds’ Beasts ---------------------------------------------------
// A tall soft key with ribbons of paint stirred round and round under clear resin: a rose on top, long arcs down the
// sides, and clear corners at the back and the left.

model('a15b50a0', 'Jelly Key', 'Arousal Of Three Worlds’ Beasts (2018/06/15)', 'body light deep fleck glass', { fleck: 'light', glass: 'body' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.68, 0.26, 0.03, 1.34);
  add(e, 0);
  if (e > 0.04) return e;
  // f counts the turns outwards from the middle of the top and on down the sides.
  const a = atan2(y + 0.02, x + 0.03), n = noise(x * 2.6 + 4, y * 2.6, z * 2.2, 8) - 0.5, b = noise(x * 7, y * 7, z * 9, 2) - 0.5;
  const f = hypot(x + 0.03, y + 0.02) + 0.7 * max(0, 1.3 - z), g = f * 3.7 + a / (2 * PI) + 1.8 * n + 0.8 * b, k = g - floor(g), t = noise(x * 3.1 + 9, y * 3.1, z * 3.1, 5), s = noise(cos(a) * 2.2 + 7, sin(a) * 2.2 + 3 * floor(g), 4, 3);
  if (k < 1.5 * (t - 0.3) + 0.5 * (s - 0.5)) paint(-1, 1);
  else if (k > 1.25 - 0.9 * s) paint(-1, 2);
  if (f > 0.45 && noise(x * 4.2 + 1, y * 4.2 + 2, z * 5.5, 17) > 0.68) paint(-1, 3);
  if (z > 1.12 && (hypot(x + 0.6, y + 0.52) < 0.13 || hypot(x + 0.56, y - 0.62) < 0.16)) paint(-1, 4);
  return dist();
}, { name: 'Arousal Of Three Worlds’ Beasts', step: 0.75 });

// --- Jelly Key: Nature’s Rage series: Inferno -----------------------------------------------------
// A volcano seen from the air: a dark hole in a crust of yellow and orange on top, and thin forked streams of
// lava down black sides, with clear red resin over the far corner.

const RAGEINFERNO_FRONT = [-0.7, 1.3, -0.72, 1.02, -0.72, 1.02, -1.12, 0.74, -1.12, 0.74, -1.18, 0.34, -0.72, 1.02, -0.62, 0.8, -0.62, 0.8, -0.68, 0.42, -1.5, 1.24, -1.46, 0.84, -1.46, 0.84, -1.6, 0.36, -0.34, 0.94, -0.36, 0.34, -1.86, 0.9, -1.84, 0.5];
const RAGEINFERNO_SIDE = [0.7, 1.3, 0.94, 0.8, 0.94, 0.8, 0.98, 0.18, 0.94, 0.8, 1.36, 0.72, 1.36, 0.72, 1.46, 0.24, 0.3, 0.94, 0.36, 0.3, 1.66, 1.1, 1.74, 0.6];

/** Inferno in Cherry profile: no crater, only a web of glowing cracks, white glass splintered over the top. */
const ragecherry = (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.73, 0.06, 0.04, 1.06);
  add(e, 0);
  if (e > 0.05) return e;
  const a = abs(noise(x * 2.7, y * 2.7, z * 2.2, 12) - 0.5), b = abs(noise(x * 4.6 + 9, y * 4.6, z * 3.4, 4) - 0.5), c = noise(x * 2, y * 2, z * 2, 7);
  if (min(a, b * 1.15) < 0.045) paint(-1, min(a, b) < 0.016 ? 2 : 1);
  if (z > 0.95) {
    const g = min(abs(noise(x * 6.5, y * 6.5, 1, 3) - 0.5), abs(noise(x * 5 + 4, y * 5, 2, 8) - 0.5));
    if (g < 0.035 && c > 0.42) paint(-1, 6);
  } else if (z > 0.82 && c > 0.55 && a < 0.09) paint(-1, 4);
  return dist();
};

model('8dbcdceb', 'Jelly Key', 'Nature’s Rage series – Inferno (2017/8/28)', 'body lava hot crust ember pit glass', { ember: 'lava', pit: 'body' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.62, 0.22, 0, 1.38);
  add(e, 0);
  if (e > 0.05) return e;
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, a = noise(x * 6, y * 6, z * 6, 4) - 0.5, b = noise(x * 14, y * 14, z * 14, 9) - 0.5;
  if (z > 1.22) {
    const c = hypot(p, q - 0.06) + 0.12 * a + 0.05 * b;
    if (c < 0.12) paint(-1, 5);
    else if (c < 0.36 + 0.16 * a) { const t = b + 1.0 * (q - 0.1 - 0.8 * p); paint(-1, t > 0.08 ? 3 : t > -0.1 ? 2 : t > -0.24 ? 1 : 4); }
    else if (q > 0.5 + 0.3 * a) paint(-1, 6);
    else { const w = abs(noise(x * 4.4 + 2, y * 4.4, 1, 12) - 0.5); if (w < 0.075) paint(-1, w < 0.03 ? 2 : 1); else if (a > 0.12) paint(-1, 4); }
    return dist();
  }
  // u runs along the two near sides from the corner between them.
  const w = 1 - 0.27 * z, front = -y > x && -y > abs(x), side = x >= -y && x > y, u = (front ? x - w : side ? y + w : 9) + 0.14 * a + 0.05 * b, h = z + 0.08 * a;
  if (u < 5) {
    // Two short bands wrap round the near corner.
    if (abs(u) < 0.32 && min(abs(h - 1.16), abs(h - 0.9)) < 0.06) { paint(-1, abs(u) < 0.2 ? 2 : 1); return dist(); }
    const v = front ? RAGEINFERNO_FRONT : RAGEINFERNO_SIDE;
    let d = 9;
    for (let i = 0; i < v.length; i += 4) d = min(d, line(u, h, v[i], v[i + 1], v[i + 2], v[i + 3], 0.03 + 0.035 * smooth(0.4, 1.3, z)));
    if (d < 0.012) paint(-1, d < -0.03 && z > 0.6 ? 2 : 1);
    else if (z > 1.12 && a > -0.04) paint(-1, 4);
  } else if (z > 0.95 + 0.4 * a) paint(-1, 6);
  return dist();
}, { name: 'Nature’s Rage series: Inferno', step: 0.75, shapes: {
  cherry: { map: ragecherry, of: (name) => name.endsWith('Cherry profile') },
} });

// --- Jelly Key: Halloween Token -------------------------------------------------------------------
// A squat pumpkin with a mean face on its slope: ragged round eyes, two nostrils, a long cracked mouth with three stub
// teeth, black in the grooves that run out from a bent stem.

const HALLOWEENTOKEN_TICKS = [-0.62, -0.36, -0.14, 0.3, 0.62], HALLOWEENTOKEN_FOLDS = [-0.5, 0.08, 0.27], HALLOWEENTOKEN_TEETH = [[-0.58, 0.1], [-0.22, 0.1], [0.56, 0.14]];

const BRAINTOKEN_DRIPS = [-0.5, -0.8, 0.44, 0.13, 0.1, -0.8, 0.7, 0.1, 0.62, -0.8, 0.34, 0.13, 0.8, -0.24, 0.5, 0.13, 0.8, 0.3, 0.68, 0.11, -0.8, -0.1, 0.6, 0.11];

/** The brain token: a cracked shell on an ordinary cap, a pink brain in it, slime running over the edge. */
const brainToken = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.03, 0, 0.98), 0);
  if (z > 0.1) {
    let g = 9;
    for (let i = 0; i < BRAINTOKEN_DRIPS.length; i += 4) {
      const a = BRAINTOKEN_DRIPS[i], b = BRAINTOKEN_DRIPS[i + 1], c = BRAINTOKEN_DRIPS[i + 2], r = BRAINTOKEN_DRIPS[i + 3], s = 1 / max(abs(a), abs(b)), k = 1.0 - 0.24 * c, q = 0.76;
      g = smin(g, min(limb(x, y, z, a * s * 0.62, b * s * 0.62, 0.98, a * s * q, b * s * q, 0.93, 0.07, r * 0.7), limb(x, y, z, a * s * q, b * s * q, 0.93, a * s * k, b * s * k, c, r * 0.6, r)), 0.05);
    }
    g = smin(g, hypot(hypot(x, y - 0.03) - 0.61, z - 0.98) - 0.075 - 0.03 * sin(atan2(x, y) * 7), 0.06);
    add(g, 2);
  }
  if (z > 0.8) {
    const d = egg(x - 0.02, y - 0.02, z - 0.98, 0.61, 0.6, 0.5), f = min(abs(noise(x * 3.4 + 3, y * 3.4, z * 3.4, 6) - 0.5), abs(noise(x * 4.4, y * 4.4 + 5, z * 4.4, 2) - 0.5) * 1.3, abs(x + 0.06 * sin(y * 8)) * 0.4);
    add(d < 0.08 ? d + 0.05 * smooth(0.06, 0, f) : d, 3);
    if (material() === 3 && f < 0.028) paint(-1, 1);
    // What is left of the skull stands up behind it.
    const s = egg(x - 0.02, y - 0.02, z - 0.96, 0.7, 0.68, 0.62);
    add(smax(abs(s) - 0.035, 0.3 + 0.1 * noise(x * 5, y * 5, z * 5, 2) - (y - x) * 0.7071, 0.03) * 0.9, 4);
  }
  return dist();
};

model('fd77f8e4', 'Jelly Key', 'Halloween Token (2017/3/12)', 'body groove eye stem tooth', { groove: 'body', tooth: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Ribs run out from the stem; g is the distance from the nearest groove.
  const r = 0.5 * sqrt(hypot(x * x, y * y)) + 0.5 * hypot(x, y), far = egg(r, 0, z - 0.42, 1.14, 1.1, 0.93) * 0.8;
  if (far > 0.25 && (z < 1.0 || r > 0.8)) return far - 0.04;
  const a = atan2(x, -y), k = (a * 10) / (2 * PI), g = abs(k - round(k)) * 2, c = clamp(r / 0.5);
  add(egg(r, 0, z - 0.42, 1.14 - 0.035 * smooth(0.5, 0, g) * c, 1.1, 0.88 + 0.05 * smooth(0, 0.6, r)) * 0.8, 0);
  carve(z, 0.03, 0);
  const near = dist() < 0.09, b = near ? noise(x * 5, y * 5, z * 5, 4) - 0.5 : 0;
  if (near) {
    swell(-0.06 * (1 - smooth(0, 0.5, g)) * c * (1 - 0.6 * smooth(-0.1, -0.35, v) * smooth(0.0, 0.2, n)) + 0.035 * b);
    // Black runs down the grooves from the stem and fades out below the shoulder.
    if (r > 0.3 && g < 0.2 + 0.2 * b && z > 0.86 - 0.5 * (b + 0.1) && !(n > 0.3 && v < -0.02)) { paint(-1, 1); swell(-0.02); }
  }
  if (n > 0.1 && y < 0.1 && dist() < 0.13) {
    // The mouth: the upper lip hangs over, folds bunch up under the middle.
    const m = -0.47 + 0.16 * x * x + 0.035 * sin(x * 8 + 1), w = v - m, wide = abs(x) - 0.82;
    if (near && wide < 0.1) {
      swell(0.07 * smooth(0.22, 0.02, w) * smooth(-0.02, 0.02, w) * smooth(0.1, -0.1, wide));
      if (w < 0) { swell(-0.05 * smooth(-0.2, 0, w) * smooth(0.1, -0.1, wide)); if (abs(x - 0.18) < 0.24 && w > -0.32) swell(0.03 * sin(x * 42)); }
      if (wide < 0 && abs(w + 0.01) < 0.036) paint(-1, 1);
      if (w > 0 && w < 0.2) for (const i of HALLOWEENTOKEN_TICKS) if (line(x, w, i, 0.04, i - 0.03, 0.14, 0.02) < 0) paint(-1, 1);
      if (w < 0 && w > -0.3) for (const i of HALLOWEENTOKEN_FOLDS) if (line(x, w, i, -0.1, i + 0.03, -0.24, 0.02) < 0) paint(-1, 1);
      if (min(disc(x + 0.075, v + 0.29, 0.045, 0.055), disc(x - 0.095, v + 0.29, 0.045, 0.055)) < 0) { paint(-1, 1); swell(-0.03); }
    }
    if (w < 0.1 && w > -0.3) for (const [i, h] of HALLOWEENTOKEN_TEETH) { const d = max(disc(x - i, w + 0.02, 0.085, h * 1.25), w - 0.01); if (d < 0.1) raise(d, 0.06, 4); }
    // Eyes: tilted hollows with a ragged rim and a spike at the top.
    if (v > -0.35) for (let i = -1; i < 2; i += 2) {
      const p = x - 0.4 * i, q = v + 0.02, u = p * 0.95 - q * 0.3 * i, h = q * 0.95 + p * 0.3 * i, d = min(disc(u, h, 0.24, 0.195), line(p, q, 0.08 * i, 0.12, 0.15 * i, 0.25, 0.025)) + 0.05 * b;
      if (d < 0.05) { carve(max(disc(u, h, 0.2, 0.155), 0.4 - n), 0.04); if (d < 0) { paint(-1, 2); } }
      if (i < 0 && min(line(p, q, -0.18, -0.06, -0.36, -0.08, 0.02), line(p, q, -0.18, -0.09, -0.3, -0.2, 0.02)) < 0 && near) paint(-1, 1);
    }
  }
  // Warts on the shoulders.
  if (z > 0.7 && dist() < 0.2) { melt(ball(x + 0.72, y + 0.3, z - 1.0, 0.07), 0.05, 0); melt(ball(x + 0.55, y - 0.35, z - 1.13, 0.06), 0.05, 0); melt(ball(x - 0.72, y - 0.3, z - 1.02, 0.07), 0.05, 0); melt(ball(x, y - 0.8, z - 0.98, 0.07), 0.05, 0); }
  // The stem spreads into a frill where it sits and bends to one side.
  if (z > 1.0 && hypot(x, y) < 0.8) {
    const t = hypot(x, y - 0.03), h = atan2(x, y - 0.03);
    const s = smin(smax(t - 0.34 + 0.5 * (z - 1.2) + 0.03 * sin(h * 8), z - 1.52, 0.05) * 0.8, tube(x, y - 0.03, z, [0, 0, 1.3, 0.18, 0.05, 0.04, 1.62, 0.12, 0.24, 0.14, 1.84, 0.12]) + 0.01 * sin(h * 8), 0.08);
    add(s, 3);
  }
  return dist();
}, { name: 'Halloween Token', step: 0.6, shapes: {
  brain: { map: brainToken, of: (name) => name === 'Cherry MX Brain' },
} });

// --- Jelly Key: Artifact series: Forbidden Realm (old version) ------------------------------------
// The first run of the series: a tall block of wood sheets, darker towards the foot, with a moss landscape near the
// top under clear resin. The landscapes themselves are painted, since no two are alike.

model('18ecc045', 'Jelly Key', 'Artifact series – Forbidden Realm (old version) (2017/07/18)', 'body seam haze', { haze: 'body' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.62, 0.2, 0, 1.42);
  add(e, 0);
  if (e > 0.05) return e;
  const k = z / 0.15 + 0.2, g = k - floor(k);
  if (z > 1.12) paint(-1, 2);
  else if (g > 0.6) { paint(-1, 1); swell(-0.014); }
  return dist();
}, { name: 'Artifact series: Forbidden Realm (old version)', step: 0.75 });

// --- Jelly Key: Nebula series: Turbulance ---------------------------------------------------------
// A tall dark key with a bowl of clear resin in it: a cloud of silver glitter lies round a small bright pool, and shows
// through the sides down to a soft curve above the foot.

model('701c06c0', 'Jelly Key', 'Nebula series – Turbulance (2017/06/20)', 'body cloud veil core star foot', { veil: 'cloud', star: 'core', foot: 'body' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.62, 0.18, 0, 1.4);
  add(e, 0);
  if (e > 0.05) return e;
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, a = noise(x * 5, y * 5, z * 5, 7) - 0.5, b = noise(x * 13, y * 13, z * 13, 3) - 0.5;
  if (z > 1.24) {
    const c = hypot(p, q + 0.08) + 0.08 * a + 0.05 * b, o = disc(p, max(q + 0.14, -0.3), 0.74, 0.62) + 0.08 * a;
    if (c < 0.35) paint(-1, b > 0.12 ? 4 : 3);
    else if (o < 0) paint(-1, a + b > 0.06 || abs(c - 0.5) < 0.03 ? 2 : 1);
    return dist();
  }
  // On the sides the cloud hangs lowest at the near corner.
  const low = q > 0.35 ? 9 : 0.5 + 0.42 * p ** 4 + 0.12 * a + 0.08 * b;
  if (z > low) paint(-1, a + b > 0.1 || z < low + 0.07 ? 2 : 1); else if (z < 0.42 + 0.05 * a) paint(-1, 5);
  return dist();
}, { name: 'Nebula series: Turbulance', step: 0.75 });

// --- Jelly Key: Jelly Cake --------------------------------------------------------------------------------
// A tall square slice of white cake under a thick coat of icing that runs down the sides in uneven drips.

const JELLY_CAKE_DRIPS = [-0.7, 0.5, 0.12, -0.18, 0.7, 0.1, 0.25, 0.77, 0.095, 0.61, 0.46, 0.1];
const jellyCakeIcing = (a, z) => {
  let d = 1.0 - z;
  for (let i = 0; i < 12; i += 3) d = smin(d, line(a, z, JELLY_CAKE_DRIPS[i], 1.15, JELLY_CAKE_DRIPS[i], JELLY_CAKE_DRIPS[i + 1], JELLY_CAKE_DRIPS[i + 2]), 0.2);
  return d;
};

model('715c21c2', 'Jelly Key', 'Jelly Cake (2017/03/19)', 'body icing', { icing: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.94, 0.05, 0, 1.26), 0);
  if (dist() > 0.3) return dist() - 0.15;
  const a = abs(x) > abs(y) ? (x > 0 ? 0.08 - y : y + 0.1) : y > 0 ? -x : x;
  add(smax(cap(x, y, z, 0.94, 0.13, 0, 1.26) - 0.075, jellyCakeIcing(a, z), 0.12), 1);
  return dist();
}, { name: 'Jelly Cake', step: 0.7 });

// --- Jelly Key: Like & Unlike -----------------------------------------------------------------------------
// The thumb everybody knew that year, white in a clear blue key: up on one, down on the other.

model('b526ab0e', 'Jelly Key', 'Like & Unlike (2015/01/08)', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.12, 0.02, 1.0), 0);
  paint(max(rect(x, y - 0.04, 0.68, 0.68, 0.14), 0.9 - z), 1);
  return dist();
}, { name: 'Like & Unlike', step: 0.8 });

// --- Jelly Key: Constellation line ------------------------------------------------------------------------
// A plain clear key with a night sky of glitter in the top. Light runs along the edges and the hollow inside shows dark through the walls.

model('53e9e79f', 'Jelly Key', 'Constellation line (2013/12/08)', 'body top core', { top: 'body', core: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.05, 0.05, 1.12), 0);
  if (dist() > 0.1) return dist() - 0.03;
  const side = abs(x) > abs(y), a = side ? y : x;
  if (z > 0.76 - 0.1 * a * a) paint(-1, 1);
  else paint(max(abs(a) - 0.76 + 0.26 * z, 0.2 - z, z - 0.66), 2);
  return dist();
}, { name: 'Constellation line', step: 0.8 });

// --- Jelly Key: Ancient Flame -----------------------------------------------------------------------------
// A slice of pine cone set in blue resin and ground to a key: the heart of the cone in one corner, scales reaching out from it.
// The archive shows one cap from three sides, so the three colorways are the same cap, turned.

model('13fa9d43', 'Jelly Key', 'Ancient Flame (2016/4/5)', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.1, 0.02, 1.2), 0);
  return dist();
}, { name: 'Ancient Flame', step: 0.8 });

// --- PrimeCaps: Winston v1 --------------------------------------------------------------------------------
// A whale coming up for air: a pleated throat swells over the front, a thick lip arches from side to side,
// and behind it the smooth head slopes down to the blowhole.

model('7651b462', 'PrimeCaps', 'Winston v1', 'body rib lip eye', { rib: 'body', lip: 'rib', eye: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const d = smax(cap(x, y, z, 0.9, 0.3, 0, 1.5), egg(x, y + 0.02, z - 0.12, 1.27, 1.13, 1.28), 0.14);
  add(smax(d, (z - 1.3 + 0.62 * (y - 0.1)) * 0.85, 0.22), 0);
  if (dist() > 0.3) return dist() - 0.12;
  const L = y + 0.12 + 0.1 * (1.3 - z) - 0.12 * ax * ax, t = smooth(0.1, 0.65, z);
  if (L < -0.05 && ax < 0.95) {
    // Broad pleats with thin furrows between them; they draw together under the lip and run out at the foot.
    const u = x / (1 - 0.2 * smooth(0.7, 1.35, z)), r = abs(cos((u * PI) / 0.166)), w = smooth(-0.05, -0.25, L) * smooth(0.98, 0.8, abs(u));
    swell(w * (0.03 + 0.06 * smooth(0, 0.28, z) * sqrt(r)) + 0.03 * smooth(0.1, 0.5, z) * w);
    if (r > 0.34 && abs(u) < 0.83 && L < -0.13) paint(-1, 1);
  }
  // The lip, with a deep line on either side of it.
  const q = (L - 0.02) / (0.045 + 0.065 * t);
  swell(-0.07 * t * (Math.exp(-(((L + 0.12) / 0.045) ** 2)) + 0.8 * Math.exp(-(((L - 0.15) / 0.05) ** 2))));
  if (abs(q) < 1 && z > 0.1) { swell(0.12 * smooth(0.1, 0.4, z) * sqrt(1 - q * q)); if (abs(q) < 0.9) paint(-1, 2); }
  if (L > 0.1) {
    swell(-0.05 * Math.exp(-(((L - 0.36) / 0.06) ** 2) - ((ax / 0.4) ** 2)));
    // An eye low on either side in a ring of folds, and the blowhole.
    melt(egg(ax - 0.88, y - 0.32, z - 0.58, 0.1, 0.2, 0.17), 0.08, 0);
    carve(hypot(ax - 0.98, disc(y - 0.32, z - 0.58, 0.13, 0.11)) - 0.03, 0.03, 0);
    add(ball(ax - 0.93, y - 0.32, z - 0.59, 0.095), 3);
    melt(egg(ax - 0.08, y - 0.62, z - 0.97, 0.07, 0.13, 0.08), 0.05, 0);
  }
  return dist();
}, { step: 0.55 });

// --- PrimeCaps: Meet Popsi Skull (Primecaps x HWS) --------------------------------------------------------
// A skull carved from an ice lolly stick, the round wooden end still standing up as its forehead. It is sinking into
// a lumpy block with its big front teeth over an open jaw, one tear running, and one hand held up at the side.

const POPSI_BROW = [0, 0.69, 0.4, 0.06, 0.27, 0.57, 0.45, 0.07, 0.52, 0.64, 0.36, 0.07];
const POPSI_FOLD = [0, 0.42, 0.51, 0.05, 0.34, 0.43, 0.49, 0.06, 0.6, 0.36, 0.36, 0.07];
const POPSI_LIP = [0, -0.05, 0.53, 0.085, 0.27, -0.09, 0.49, 0.08, 0.47, -0.22, 0.36, 0.05];
const POPSI_JAW = [0.44, -0.34, 0.36, 0.08, 0.46, -0.6, 0.34, 0.085, 0.24, -0.88, 0.28, 0.09, 0, -0.93, 0.26, 0.09];

model('d05422ec', 'PrimeCaps', 'Meet Popsi Skull (Primecaps x HWS)', 'body stick face socket eye wink tear tooth mouth hand knob', { face: 'stick', socket: 'face', wink: 'eye', tear: 'eye', tooth: 'face', mouth: 'body', hand: 'body', knob: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, u = x - 0.04, au = abs(u);
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.12, 1.2, 0.26, 0.1), (z - 1.2 + 0.4 * (y - 0.3)) * 0.92, 0.08), 0);
  if (dist() > 1.05) return dist() - 0.85;
  if (dist() < 0.1) swell(0.07 * (noise(x * 3.4, y * 3.4, z * 3.4, 3) - 0.45));
  if (n > -0.35 && v > 0.1) {
    // It stands up a little steeper than the face.
    const s = line(u, v, 0, 0.3, 0, 0.72, 0.54);
    if (s < 0.4) add(smax(s, abs(n - 0.13 - 0.15 * max(0, v - 0.6)) - 0.23 + 0.045 * noise(u * 13, v * 1.6, 1, 8), 0.05) * 0.9, 1);
  }
  if (n > 0) {
    if (v > -0.3) {
      melt(smax(egg(u, v - 0.18, n - 0.1, 0.72, 0.52, 0.46), v - 0.58 + 0.1 * abs(au - 0.27), 0.08), 0.04, 2);
      melt(min(tube(au, v, n, POPSI_BROW), tube(au, v, n, POPSI_FOLD)), 0.08, 2);
      carve(egg(au - 0.37, v - 0.25, n - 0.6, 0.135, 0.12, 0.17), 0.05, 3);
      add(ball(au - 0.37, v - 0.25, n - 0.46, 0.095), u > 0 ? 4 : 5);
      // Nose bone: two small holes over a soft ridge.
      melt(limb(u, v, n, 0, 0.32, 0.5, 0, 0.12, 0.56, 0.06, 0.08), 0.1, 2);
      carve(egg(au - 0.07, v - 0.12, n - 0.64, 0.04, 0.05, 0.08), 0.02, 3);
      add(tube(u, v, n, [-0.17, 0.12, 0.57, 0.03, -0.25, 0.06, 0.55, 0.05, -0.32, 0.02, 0.53, 0.075]), 6);
    }
    if (v < 0.2) {
      melt(tube(au, v, n, POPSI_JAW), 0.08, 0);
      carve(egg(u, v + 0.6, n - 0.42, 0.36, 0.24, 0.36), 0.05, 8);
      melt(egg(u + 0.18, v + 0.76, n - 0.26, 0.17, 0.09, 0.12), 0.02, 0);
      melt(tube(au, v, n, POPSI_LIP), 0.05, 2);
      const e = every(u, 5, 0.17), i = round((u - e) / 0.17);
      add(box(e, v + 0.27 + 0.03 * sin(i * 5.1 + 1), n - 0.56 + 0.45 * u * u + 0.15 * (v + 0.3), 0.078, 0.17, 0.1, 0.035), 7);
    }
    // The raised hand on the left; folds of the block and a knob of bone on the right.
    if (x < -0.4 && v < 0.3) {
      melt(egg(x + 0.84, v + 0.4, n - 0.28, 0.2, 0.26, 0.17), 0.08, 9);
      melt(limb(x, v, n, -0.86, -0.5, 0.2, -0.82, -0.95, 0.12, 0.16, 0.17), 0.1, 9);
      const f = min(ball(x + 1.03, v + 0.24, n - 0.34, 0.1), ball(x + 0.95, v + 0.07, n - 0.36, 0.1), ball(x + 0.79, v + 0.03, n - 0.4, 0.1), ball(x + 0.65, v + 0.13, n - 0.42, 0.095));
      melt(min(f, ball(x + 0.62, v + 0.42, n - 0.44, 0.09)), 0.03, 9);
    }
    if (x > 0.4) {
      melt(tube(x, v, n, [0.78, 0.3, 0.26, 0.1, 0.72, -0.2, 0.34, 0.1, 0.6, -0.75, 0.28, 0.1]), 0.08, 0);
      melt(tube(x, v, n, [0.96, 0.1, 0.16, 0.08, 0.92, -0.5, 0.2, 0.09]), 0.06, 0);
      add(ball(x - 0.74, v - 0.62, n - 0.2, 0.12), 10);
    }
  }
  return dist();
}, { step: 0.6 });

// --- PrimeCaps: Trichromia --------------------------------------------------------------------------------
// A sleeping face turned to the left in a great flow of hair. A knobbly horn starts beside the brow, widens
// to the right and runs on down the edge of the key as a row of scales.

const trichromiaFace = (x, v) => smin(disc(x + 0.35, v - 0.16, 0.33, 0.38), disc(x + 0.36, v + 0.24, 0.22, 0.34), 0.2);
const TRICHROMIA_SIZE = 1.14;

model('5443f155', 'PrimeCaps', 'Trichromia', 'body face lash horn bump frill leaf', { lash: 'face', horn: 'face', bump: 'horn', frill: 'horn', leaf: 'horn' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.26, 1.24, 0.42, 0.22), 0);
  if (dist() > 0.5) return dist() - 0.3;
  // The face is modelled at 1 and drawn a seventh larger: a, b, c are its own coordinates.
  const a = (x + 0.36) / TRICHROMIA_SIZE - 0.36, b = (v + 0.02) / TRICHROMIA_SIZE, c = (n - 0.4) / TRICHROMIA_SIZE + 0.4, f = trichromiaFace(a, b) * TRICHROMIA_SIZE;
  if (dist() < 0.2) {
    // Locks fall round the left of the face, and in long waves down the right.
    const wave = 0.06 * noise(x * 2.2, v * 2.2, 1, 5), left = 30 * (f + wave), right = 23 * (x + 0.1 * sin(v * 3.4 + 0.6) + 0.1 * v + wave), k = smooth(-0.12, 0.12, x + 0.12 - 0.35 * max(0, v - 0.4));
    const p = k < 0.5 ? left : right, w = smooth(-0.55, 0.1, n) * smooth(0.02, 0.3, z);
    swell(0.1 * Math.exp(-(((f - 0.1) / 0.13) ** 2)) + (0.022 + 0.022 * w) * sin(p) + 0.014 * w * sin(p * 2.3 + v * 3));
  }
  if (n > 0) {
    if (f < 0.25) {
      const T = (d) => d * TRICHROMIA_SIZE;
      carve(max(f, 0.3 - n), 0.05, 0);
      add(smax(T(egg(a + 0.33, b - 0.02, c - 0.26, 0.42, 0.68, 0.36)), f, 0.12), 1);
      melt(T(egg(a + 0.2, b + 0.04, c - 0.5, 0.15, 0.18, 0.12)), 0.1, 1);
      carve(T(egg(a + 0.31, b - 0.2, c - 0.7, 0.17, 0.11, 0.13)), 0.08, 1);
      carve(T(egg(a + 0.66, b - 0.18, c - 0.6, 0.08, 0.1, 0.1)), 0.06, 1);
      // Brow, a nose that points down to the left, the closed lid with its lash line, lips and chin.
      melt(T(tube(a, b, c, [-0.52, 0.3, 0.6, 0.05, -0.32, 0.36, 0.61, 0.05, -0.1, 0.26, 0.52, 0.04])), 0.08, 1);
      melt(T(tube(a, b, c, [-0.51, 0.3, 0.59, 0.05, -0.56, 0.1, 0.68, 0.06, -0.58, 0.0, 0.7, 0.085])), 0.06, 1);
      melt(T(egg(a + 0.31, b - 0.17, c - 0.57, 0.14, 0.08, 0.07)), 0.03, 1);
      add(T(tube(a, b, c, [-0.45, 0.13, 0.62, 0.018, -0.31, 0.07, 0.64, 0.03, -0.15, 0.13, 0.6, 0.024])), 2);
      melt(T(limb(a, b, c, -0.6, -0.17, 0.6, -0.37, -0.19, 0.6, 0.045, 0.03)), 0.03, 1);
      melt(T(limb(a, b, c, -0.57, -0.29, 0.58, -0.4, -0.28, 0.57, 0.05, 0.035)), 0.03, 1);
      add(T(limb(a, b, c, -0.6, -0.23, 0.595, -0.36, -0.225, 0.595, 0.02, 0.016)), 2);
      melt(T(egg(a + 0.42, b + 0.47, c - 0.5, 0.13, 0.11, 0.12)), 0.08, 1);
    }
  }
  if (x > 0.1) {
    const h = limb(x, v, n, 0.24, 0.44, 0.56, 0.86, 0.58, 0.3, 0.085, 0.29);
    if (h < 0.25) {
      const b = noise(x * 8, v * 8, n * 8, 9);
      add(h * 0.8 - 0.09 * (b - 0.4), b > 0.62 ? 4 : 3);
    }
    if (v < 0.4) add((limb(x, v, n, 0.98, 0.2, 0.18, 0.86, -0.55, 0.2, 0.17, 0.08) - 0.05 * sin(v * 24)) * 0.8, 5);
    if (v > 0.6) add(tube(x, v, n, [0.2, 0.86, 0.36, 0.07, 0.5, 0.93, 0.26, 0.09, 0.86, 0.86, 0.12, 0.09]) - 0.025 * sin(x * 30), 6);
  }
  return dist();
}, { step: 0.5 });

// --- PrimeCaps: Keybookey ---------------------------------------------------------------------------------
// A theatre mask pressed into a soft square key: a jewel between two knobs on the brow, scowling eyes in one
// raised frame, a wide row of clenched teeth in another, and a chin that spreads out to the corners.

const KEYBOOKEY_EYE = [0.1, 0.34, 0.5, 0.5, 0.55, 0.44, 0.5, 0.27, 0.14, 0.22];

/** Warborn shows the whole face: eyes in one frame with the cheek hollows, a broad nose, a shut mouth in a square jaw. */
const warborn = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.16, 0.32, 0.22), 0);
  if (dist() > 0.55) return dist() - 0.35;
  add(egg(ax - 0.62, v - 0.86, n - 0.12, 0.27, 0.2, 0.24), 5);
  add(egg(x, v - 0.9, n - 0.18, 0.42, 0.2, 0.26), 4);
  if (n > 0) {
    // The jaw stands out below, cut off square.
    melt(smax(egg(x, v + 0.32, n - 0.14, 0.86, 0.66, 0.42), poly(ax, v, [-0.1, 0.1, 0.84, 0.1, 0.82, -0.3, 0.42, -0.88, -0.1, -0.88]) - 0.02, 0.08), 0.1, 0);
    // Brow, straight across.
    melt(tube(ax, v, n, [0, 0.62, 0.4, 0.07, 0.3, 0.66, 0.4, 0.06, 0.82, 0.7, 0.24, 0.06]), 0.05, 2);
    const e = poly(ax, v, [0.18, 0.34, 0.2, 0.44, 0.72, 0.6, 0.76, 0.34, 0.5, 0.26]) - 0.02, h = poly(ax, v, [0.36, 0.08, 0.5, 0.16, 0.8, 0.18, 0.76, -0.04, 0.52, -0.1]) - 0.02;
    sink(e, 0.08, 7, 0.03);
    sink(h, 0.09, 7, 0.04);
    add(egg((ax - 0.44) * 0.95 + (v - 0.44) * 0.3, (v - 0.44) * 0.95 - (ax - 0.44) * 0.3, n - 0.33, 0.17, 0.085, 0.09), 3);
    const f = min(abs(e) - 0.03, abs(h) - 0.03);
    if (f < 0.2) raise(f, 0.045, 2, 0.03);
    // The nose, widening into the cheeks.
    melt(tube(ax, v, n, [0, 0.52, 0.4, 0.09, 0.0, 0.2, 0.52, 0.17, 0.2, 0.02, 0.48, 0.13, 0.34, -0.1, 0.42, 0.06]), 0.1, 1);
    // Lips, and the line that runs round the mouth.
    melt(tube(ax, v, n, [0, -0.34, 0.58, 0.06, 0.32, -0.32, 0.52, 0.06, 0.6, -0.24, 0.4, 0.035]), 0.04, 6);
    melt(tube(ax, v, n, [0, -0.52, 0.56, 0.055, 0.28, -0.52, 0.5, 0.05]), 0.04, 6);
    if (dist() < 0.05) carve(limb(ax, v, n, 0, -0.43, 0.64, 0.5, -0.4, 0.5, 0.035, 0.03), 0.02, 7);
    raise(abs(poly(ax, v, [-0.1, -0.16, 0.72, -0.12, 0.7, -0.34, 0.38, -0.72, -0.1, -0.72])) - 0.022, 0.03, 2, 0.03);
  }
  return dist();
};

model('f97d97aa', 'PrimeCaps', 'Keybookey', 'body mask frame eye gem knob tooth gap', { mask: 'body', frame: 'body', eye: 'mask', gem: 'mask', knob: 'gem', tooth: 'frame', gap: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.28, 1.22, 0.42, 0.26), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (n > 0) {
    // The chin: a hollow below the mouth between two ridges that run out to the corners.
    if (v < 0) {
      melt(limb(ax, v, n, 0.46, -0.26, 0.42, 0.96, -0.98, 0.12, 0.05, 0.05), 0.08, 0);
      carve(egg((ax - 0.86) * 0.82 + (v + 0.4) * 0.57, (v + 0.4) * 0.82 - (ax - 0.86) * 0.57, n - 0.42, 0.13, 0.42, 0.22), 0.08, 0);
      melt(tube(ax, v, n, [0, -0.41, 0.46, 0.05, 0.24, -0.44, 0.44, 0.045, 0.4, -0.54, 0.38, 0.025]), 0.03, 0);
      carve(tube(ax, v, n, [0, -0.52, 0.52, 0.06, 0.2, -0.54, 0.5, 0.055, 0.32, -0.62, 0.44, 0.04]), 0.06, 0);
    }
    const m = min(disc(x, v - 0.46, 0.76, 0.46), rect(x, v + 0.05, 0.48, 0.34, 0.1));
    sink(m, 0.03, 1, 0.06);
    // Jewel and knobs.
    carve(hypot(disc(ax - 0.52, v - 0.62, 0.23, 0.25), n - 0.42) - 0.035, 0.03, 1);
    add(egg(ax - 0.52, v - 0.62, n - 0.33, 0.2, 0.22, 0.17), 5);
    add(egg(x, v - 0.73, n - 0.34, 0.29, 0.19, 0.22), 4);
    // Eyes under one slanting frame, joined over the nose.
    const e = poly(ax, v, KEYBOOKEY_EYE), w = rect(x, v + 0.13, 0.38, 0.17, 0.08);
    sink(e, 0.05, 3, 0.02);
    sink(w, 0.05, 7, 0.02);
    const f = min(abs(e) - 0.036, abs(w) - 0.036, line(ax, v, 0.37, 0.22, 0.34, 0.06, 0.03));
    if (f < 0.2) add(smax(f, abs(n - 0.4) - 0.085, 0.05), 2);
    add(egg(x, v - 0.23, n - 0.45, 0.125, 0.13, 0.11), 2);
    add(box(every(x, 6, 0.112), abs(v + 0.13) - 0.075, n - 0.36, 0.049, 0.055, 0.075, 0.025), 6);
  }
  return dist();
}, { step: 0.65, shapes: {
  face: { map: warborn, of: (name) => name === 'Warborn' },
} });

// --- PrimeCaps: Chaos Cap ---------------------------------------------------------------------------------
// A tall straight key with a clear block on top, and something different sealed in it every time.

model('7c86b904', 'PrimeCaps', 'Chaos Cap', 'body top grid', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.03, 0, 1.3), 0);
  paint(max(rect(x, y - 0.04, 0.67, 0.67, 0.08), 1.2 - z), 1);
  return dist();
}, { step: 0.85, shapes: {
  waffle: {
    map: (x, y, z) => {
      begin();
      add(cap(x, y, z, 0.72, 0.03, 0, 1.3), 0);
      const p = x + 0.02, q = y - 0.06, r = hypot(p, q);
      if (z > 1.2) paint(r - 0.6, 1);
      if (z > 1.1 && r < 0.66) { const u = (p + q) * 0.7071 / 0.31, w = (p - q) * 0.7071 / 0.31, g = min(abs(u - round(u)), abs(w - round(w))) * 0.31; sink(max(r - 0.55, 0.05 - g), 0.045, 2, 0.03); }
      return dist();
    },
    of: (name) => name === 'Waffle', step: 0.7,
  },
} });

// --- PrimeCaps: TRBO --------------------------------------------------------------------------------------
// A trooper's helmet that fills the whole key: a fin over the crown, a studded band, one long eye slit, a big
// breastplate of a snout, ribbed cheeks, and an earpiece on one side only.

const TRBO_VISOR = [-0.6, 0.5, 0, 0.5, 0.5, 0.46, 0.88, 0.36, 0.95, 0.12, 0.76, -0.1, 0.6, -0.04, 0.47, 0.09, 0.26, 0.17, 0, 0.18, -0.6, 0.18];
const TRBO_SNOUT = [-0.6, 0.13, 0, 0.13, 0.24, 0.1, 0.45, -0.09, 0.46, -0.18, 0.29, -0.57, 0, -0.6, -0.6, -0.6];
const TRBO_GUARD = [0.68, -0.1, 0.38, 0.05, 0.56, -0.17, 0.43, 0.05, 0.39, -0.64, 0.46, 0.055, 0, -0.69, 0.48, 0.055];

model('99c7f1bc', 'PrimeCaps', 'TRBO', 'body plate band fin slit groove knob cheek pipe bar', { plate: 'body', band: 'plate', fin: 'body', knob: 'slit', cheek: 'body', pipe: 'plate', bar: 'cheek' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.26, 0.32, 0.14), 0);
  if (dist() > 0.6) return dist() - 0.42;
  if (n > -0.25 && v > 0.4) {
    // Crown with a sunken panel on either side of the fin.
    melt(egg(x, v - 0.54, n - 0.02, 0.94, 0.5, 0.4), 0.1, 0);
    carve(max(rect(ax - 0.5, v - 0.92 + 0.25 * ax * ax, 0.24, 0.09, 0.06), 0.16 - n), 0.04, 5);
    add(box(x, v - 0.91, n - 0.2, 0.17 - 0.12 * max(0, n - 0.2), 0.26, 0.38, 0.05), 3);
  }
  if (n > 0) {
    const q = v - 0.67 + 0.15 * x * x, k = n + 0.2 * x * x;
    if (abs(q) < 0.3) {
      add(max(abs(q) - 0.115, abs(k - 0.36) - 0.08, ax - 0.93), 5);
      add(box(every(x, 9, 0.205), q, k - 0.4, 0.084, 0.105, 0.1, 0.03), 2);
    }
    carve(max(abs(v - 0.53 + 0.15 * x * x) - 0.028, 0.26 - n), 0.02, 5);
    if (v > -0.3) {
      const p = poly(ax, v, TRBO_VISOR);
      add(smax(p, abs(n - 0.34 + 0.12 * x * x) - 0.13, 0.06), 1);
      const s = line(ax, v, 0, 0.315, 0.4, 0.31, 0.074);
      sink(s, 0.07, 5, 0.02);
      add(tube(ax, v, n, [0, 0.31, 0.43, 0.036, 0.24, 0.31, 0.42, 0.044, 0.39, 0.31, 0.4, 0.058]), 4);
    }
    if (v < 0.35) {
      // Dark ground for the lower face, then the snout, its guard, and the ribs of the cheeks.
      sink(poly(ax, v, [-0.6, 0.17, 0, 0.17, 0.46, 0.06, 0.6, -0.1, 0.4, -0.66, 0, -0.7, -0.6, -0.7]), 0.02, 5, 0.02);
      add(smax(poly(ax, v, TRBO_SNOUT), egg(x, v + 0.18, n - 0.24, 0.72, 0.72, 0.34), 0.06), 1);
      melt(tube(ax, v, n, TRBO_GUARD), 0.03, 0);
      const c = every(ax - 0.74, 3, 0.14);
      sink(rect(ax - 0.76, v + 0.36, 0.2, 0.25, 0.04), 0.05, 5, 0.02);
      add(limb(c, v, n, 0.03, -0.14, 0.32, -0.04, -0.58, 0.3, 0.05), 7);
      add(box(x, v + 0.8, n - 0.38, 0.21, 0.045, 0.07, 0.03), 9);
      melt(tube(ax, v, n, [0, -0.92, 0.33, 0.07, 0.5, -0.9, 0.29, 0.07, 0.9, -0.78, 0.15, 0.08]), 0.04, 0);
      add(limb(x, v, n, 0.55, -0.56, 0.42, 0.68, -0.74, 0.34, 0.105, 0.09), 8);
    }
    if (x < -0.5) {
      const r = hypot(x + 0.88, v - 0.3);
      add(smax(r - 0.17, abs(n - 0.24) - 0.18, 0.04), 1);
      add(smax(r - 0.135, abs(n - 0.36) - 0.18, 0.05), 6);
      carve(max(r - 0.055, 0.42 - n), 0.02, 5);
      add(ball(x + 0.98, v + 0.02 - 0.17 * clamp(round((v + 0.02) / 0.17), -3, -1), n - 0.2, 0.075), 6);
    }
  }
  return dist();
}, { step: 0.6, defaults: { groove: '#17161a', slit: '#17161a' } });

// --- PrimeCaps: Vrul -----------------------------------------------------------------------------------------------------
// A hooded figure behind the mask of a skull: three eyes, black hollows under the cheekbones and a square jaw hanging in the
// middle. Two bony arms come in from the sides, and the fingers meet over a triangle.

const VRUL_MASK = [-0.3, 0.9, 0.2, 0.9, 0.48, 0.82, 0.68, 0.64, 0.77, 0.4, 0.8, 0.16, 0.78, -0.1, 0.71, -0.13, 0.62, 0.04, 0.44, 0.15, 0.25, 0.12, 0.25, -0.18, 0.17, -0.27, -0.3, -0.27];
const VRUL_HOOD = [0, 1.0, 0.22, 0.12, 0.46, 0.94, 0.22, 0.12, 0.84, 0.66, 0.18, 0.12, 0.95, 0.2, 0.16, 0.11, 0.9, -0.16, 0.18, 0.1, 0.6, -0.36, 0.26, 0.09, 0, -0.42, 0.3, 0.09];
const VRUL_ARM = [1.0, -0.34, 0.12, 0.16, 0.9, -0.39, 0.27, 0.17, 0.74, -0.46, 0.36, 0.115, 0.58, -0.54, 0.42, 0.15, 0.48, -0.66, 0.42, 0.15];
const VRUL_HAND = [0.48, -0.8, 0.4, 0.12, 0, -0.33, 0.5, 0.095];

model('39e3ae91', 'PrimeCaps', 'Vrul', 'body mask hollow eye pupil third bone gem', { mask: 'body', third: 'eye', pupil: 'eye', bone: 'mask', gem: 'hollow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.18, 1.34, 0.18, 0.14), 0);
  if (dist() > 0.62) return dist() - 0.44;
  if (n > -0.15) {
    if (dist() < 0.3) melt(tube(ax, v, n, VRUL_HOOD), 0.08, 0);
    add(egg(x, v + 0.02, n - 0.16, 0.78, 0.38, 0.32), 2);
  }
  if (n > 0) {
    if (v > -0.45) {
      add(smax(poly(ax, v, VRUL_MASK) * 0.95, n - 0.54 + 0.24 * x * x + 0.16 * max(0, v - 0.4), 0.14), 1);
      // Cheekbones, a brow that dips between the eyes, and the jaw.
      melt(tube(ax, v, n, [0.16, 0.2, 0.5, 0.06, 0.44, 0.22, 0.48, 0.08, 0.72, 0.14, 0.38, 0.08, 0.76, -0.04, 0.32, 0.05]), 0.06, 1);
      melt(tube(ax, v, n, [0.16, 0.58, 0.5, 0.05, 0.42, 0.58, 0.48, 0.055, 0.68, 0.44, 0.36, 0.05]), 0.08, 1);
      melt(egg(x, v + 0.08, n - 0.46, 0.25, 0.18, 0.18), 0.05, 1);
      carve(egg(ax - 0.44, v - 0.39, n - 0.6, 0.22, 0.15, 0.15), 0.06, 1);
      add(egg(ax - 0.43, v - 0.39, n - 0.42, 0.165, 0.135, 0.135), 3);
      if (material() === 3) paint(hypot(ax - 0.42, v - 0.38) - 0.055, 4);
      melt(hypot(disc(x, v - 0.71, 0.14, 0.11), n - 0.5) - 0.04, 0.03, 1);
      add(egg(x, v - 0.71, n - 0.46, 0.13, 0.105, 0.1), 5);
      carve(max(min(disc(ax - 0.055, v - 0.31, 0.06, 0.075), disc(ax, v - 0.35, 0.06, 0.06)), 0.4 - n), 0.02, 2);
      carve(max(rect(x, v - 0.07, 0.11, 0.022, 0.02), 0.54 - n), 0.02, 1);
    }
    if (v < 0.1) {
      add(tube(ax, v, n, VRUL_ARM), 6);
      melt(ball(ax - 0.94, v + 0.24, n - 0.28, 0.12), 0.04, 6);
      melt(ball(ax - 0.62, v + 0.43, n - 0.46, 0.09), 0.03, 6);
      add(max(poly(ax, v, [-0.3, -0.38, 0.02, -0.38, 0.36, -0.82, -0.3, -0.82]), abs(n - 0.32) - 0.12), 7);
      add(tube(ax, v, n, VRUL_HAND), 6);
      melt(limb(ax, v, n, 0.46, -0.78, 0.4, 0.24, -0.86, 0.4, 0.1, 0.05), 0.04, 6);
    }
  }
  return dist();
}, { step: 0.6 });

// --- PrimeCaps: Murv -----------------------------------------------------------------------------------------------------
// A soft square cushion with a small sloth's face high up on it: two goggle eyes out at the edges with tufts beside them, a
// creased brow, a snub nose and a curly mouth.

const MURV_MOUTH = [0, 0.04, 0.09, -0.01, 0.2, -0.035, 0.32, 0.01, 0.4, 0.09];
const murvPath = (u, w, p) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], 0)); return d; };

model('9970737', 'PrimeCaps', 'Murv', 'body face ring eye shine nose nostril mouth tuft', { face: 'body', ring: 'face', nose: 'face', nostril: 'nose', mouth: 'face', tuft: 'ring' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.26, 1.16, 0.2, 0.32), 0);
  if (dist() > 0.5) return dist() - 0.35;
  if (n > 0) melt(egg(x, v + 0.1, n + 0.1, 0.9, 0.95, 0.44), 0.2, 0);
  if (dist() < 0.05) swell(0.012 * (noise(x * 14, y * 14, z * 14, 5) - 0.5));
  if (n > 0 && v > -0.4) {
    paint(disc(x, v - 0.26, 0.64, 0.5), 1);
    // Brow creases, muzzle and mouth.
    melt(egg(x, v - 0.24, n - 0.3, 0.3, 0.22, 0.12), 0.1, 1);
    for (const p of [[0.05, 0.4, 0.04, 0.6], [0.12, 0.4, 0.16, 0.55]]) melt(limb(ax, v, n, p[0], p[1], 0.36, p[2], p[3], 0.31, 0.04, 0.02), 0.04, 1);
    raise(murvPath(ax, v, MURV_MOUTH) - 0.032, 0.035, 7, 0.02);
    melt(egg(x, v - 0.28, n - 0.4, 0.13, 0.1, 0.1), 0.02, 5);
    carve(ball(ax - 0.055, v - 0.28, n - 0.5, 0.045), 0.01, 6);
    // Eyes in thick round lids.
    const p = ax - 0.6, q = v - 0.34, r = hypot(p, q);
    if (p > -0.4) {
      melt(egg(p, q, n - 0.24, 0.25, 0.25, 0.16), 0.05, 2);
      melt(hypot(r - 0.185, n - 0.36 + 0.3 * p) - 0.05, 0.03, 2);
      add(ball(p, q, n - 0.31, 0.15), 3);
      if (material() === 3) paint(hypot(x < 0 ? x + 0.65 : x - 0.55, q - 0.06) - 0.052, 4);
      for (const [a, b, c, d] of [[0.84, 0.24, 1.0, 0.2], [0.8, 0.16, 0.96, 0.06], [0.72, 0.1, 0.84, -0.04]]) melt(limb(ax, v, n, a, b, 0.24, c, d, 0.12, 0.06, 0.05), 0.02, 8);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a', shine: '#e8ecf0' } });

// --- PrimeCaps: Winston v2 -----------------------------------------------------------------------------------------------
// The lizard again with a rounder head: the snout is a smooth broad tongue between the bulging eyes, one thick lip runs round
// it like a grin, and the pleated throat swells out over the corners of a square foot.

const winston2C = cos(0.36), winston2S = sin(0.36);
const WINSTON2_LIP = [0, -0.68, 0.24, -0.63, 0.43, -0.47, 0.54, -0.22, 0.63, 0.02, 0.72, 0.13, 0.8, 0.16];
const WINSTON2_ROLL = [0, -0.69, 0.21, 0.095, 0.24, -0.64, 0.2, 0.095, 0.43, -0.48, 0.18, 0.09, 0.55, -0.22, 0.18, 0.085, 0.64, 0.02, 0.17, 0.08, 0.74, 0.14, 0.12, 0.075, 0.86, 0.17, 0.03, 0.06];
/** Height of the lip at x = a. */
const winston2Edge = (a) => { for (let i = 2; i < 14; i += 2) if (a < WINSTON2_LIP[i] || i === 12) return lerp(WINSTON2_LIP[i - 1], WINSTON2_LIP[i + 1], (a - WINSTON2_LIP[i - 2]) / (WINSTON2_LIP[i] - WINSTON2_LIP[i - 2])); };

model('ef58e5d8', 'PrimeCaps', 'Winston v2', 'body snout lip throat eye bead', { snout: 'body', throat: 'body', bead: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.8, v = y * winston2C + Z * winston2S, n = Z * winston2C - y * winston2S;
  begin();
  add(cap(x, y, z, 0.9, 0.1, 0, 0.5), 0);
  if (dist() > 1.1) return dist() - 0.95;
  add(smax(cap(x, y, z, 0.76, 0.2, 0, 1.3), n - 0.08, 0.2), 0);
  // Throat, pleated from the lip down.
  if (y < 0.35 && n < 0.25) {
    const a = atan2(x, 0.25 - y), t = smax(egg(x, y + 0.06, z - 0.5, 0.88, 0.95, 0.72), y - 0.2, 0.15);
    add(t < 0.15 ? t - 0.04 * cos(a * 26) * smooth(1.5, 1.2, abs(a)) : t, 3);
  }
  if (n > -0.4) {
    // Head: a low dome that ends at the lip.
    const over = v - winston2Edge(ax);
    add(smax(smax(-over * 0.5, n - 0.2 + 0.2 * x * x, 0.08), max(-0.3 - n, hypot(x * 1.02, v - 0.1) - 0.98), 0.1), 0);
    const s = v > -0.1 ? ax - 0.54 + 0.18 * smooth(-0.1, 0.65, v) : disc(x, v + 0.1, 0.54, 0.57);
    melt(smax(s, max(n - 0.31 + 0.24 * x * x + 0.1 * max(0, -v), -0.1 - n, v - 0.95), 0.2), 0.05, 1);
    add(tube(ax, v, n, WINSTON2_ROLL), 2);
    if (v > 0.15) {
      const p = ax - 0.66, q = v - 0.6, e = hypot(p, q), r = n - 0.12 + 0.35 * p;
      melt(egg(p, q, r, 0.24, 0.25, 0.2), 0.07, 0);
      melt(hypot(e - 0.145, r - 0.15) - 0.04, 0.03, 0);
      add(ball(p, q, r - 0.1, 0.12), 4);
      add(egg(x, v - 0.7, n - 0.27, 0.1, 0.1, 0.08), 5);
    }
  }
  return dist();
}, { step: 0.6 });

// --- PrimeCaps: Oofvana --------------------------------------------------------------------------------------------------
// The enlightened one as a bear with buck teeth: round ears, three eyes, a beard of fat knobs, a heart on the belly and both
// hands up. The back and the sides are covered in shaggy locks.

const OOFVANA_BEARD = [0.13, -0.28, 0.42, 0.15, 0.38, -0.23, 0.4, 0.155, 0.6, -0.11, 0.34, 0.15, 0.77, 0.06, 0.26, 0.14, 0.85, 0.25, 0.18, 0.11];

model('d7230d48', 'PrimeCaps', 'Oofvana', 'body head lid eye pupil third nose mouth tooth cuff hand heart belly', { head: 'body', lid: 'head', third: 'eye', mouth: 'head', cuff: 'body', belly: 'body', pupil: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.3, 0.12, 0.18), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (dist() < 0.12 && n < 0.24) swell(0.075 * scales((ax > abs(y) ? y : x) + 0.06 * noise(x * 4, y * 4, z * 4, 2), z + 0.4 * max(0, y), 0.26, 0.22) - 0.045);
  if (n > -0.15) {
    add(egg(x, v + 0.68, n - 0.12, 0.74, 0.44, 0.38), 12);
    add(egg(x, v - 0.34, n - 0.16, 0.88, 0.62, 0.34), 1);
    add(ball(ax - 0.7, v - 0.88, n - 0.2, 0.22), 1);
    if (v > 0.6) carve(ball(ax - 0.7, v - 0.88, n - 0.5, 0.13), 0.06, 1);
  }
  if (n > 0) {
    if (v > -0.5) {
      melt(egg(ax - 0.28, v - 0.02, n - 0.36, 0.34, 0.24, 0.2), 0.08, 1);
      let k = 9; for (let i = 0; i < OOFVANA_BEARD.length; i += 4) k = min(k, ball(ax - OOFVANA_BEARD[i], v - OOFVANA_BEARD[i + 1], n - OOFVANA_BEARD[i + 2], OOFVANA_BEARD[i + 3]));
      melt(k, 0.055, 1);
      // Eyes in pouches, brows above them, the third eye between.
      melt(egg(ax - 0.47, v - 0.36, n - 0.42, 0.28, 0.2, 0.15), 0.03, 2);
      carve(egg(ax - 0.45, v - 0.39, n - 0.6, 0.17, 0.11, 0.1), 0.02, 2);
      add(ball(ax - 0.45, v - 0.39, n - 0.45, 0.13), 3);
      if (material() === 3) paint(hypot(x < 0 ? x + 0.42 : x - 0.47, v - 0.4) - 0.045, 4);
      melt(egg(x, v - 0.68, n - 0.44, 0.2, 0.18, 0.12), 0.05, 2);
      add(egg(x, v - 0.69, n - 0.49, 0.11, 0.09, 0.1), 5);
      melt(limb(x, v, n, 0, 0.56, 0.44, 0, 0.36, 0.48, 0.15, 0.13), 0.06, 2);
      add(egg(x, v - 0.3, n - 0.64, 0.12, 0.09, 0.09), 6);
      carve(max(poly(ax, v, [-0.2, 0.2, 0.05, 0.2, 0.24, 0.06, 0.16, -0.1, -0.2, -0.1]), 0.48 - n), 0.02, 7);
      sink(murvPath(ax, v, [0.06, 0.12, 0.2, 0.1, 0.34, 0.17]) - 0.018, 0.035, 7, 0.02);
      add(box(x, v - 0.01, n - 0.54, 0.1, 0.11, 0.09, 0.02), 8);
    }
    if (v < 0.05) {
      raise(min(disc(ax - 0.135, v + 0.6, 0.155), poly(ax, v + 0.68, [-0.1, 0.12, 0.05, 0.14, 0.28, 0.03, 0, -0.28, -0.1, -0.2])), 0.12, 11, 0.09);
      // Hands: mitts in a ragged sleeve, turned to the front.
      const p = ax - 0.86, q = v + 0.44;
      add(egg(p, q + 0.02, n - 0.16, 0.25, 0.35, 0.2) - 0.02 * sin(atan2(q, p) * 14), 9);
      add(egg(p + 0.03, q, n - 0.32, 0.2, 0.29, 0.16), 10);
      if (material() === 10 && q > 0) swell(-0.03 * smooth(0.5, 1, cos((p + 0.02) * 44)));
      if (material() === 10) swell(-0.06 * smooth(0.12, 0, hypot(p + 0.02, q + 0.06)));
    }
  }
  return dist();
}, { step: 0.55 });

// --- PrimeCaps: Little Foot ----------------------------------------------------------------------------------------------
// All head and feet: a big bald dome bears down on a scowling, smirking face, and two bare feet are propped up in front of it,
// toes on top. What is left of the body is a dark block behind.

const LITTLEFOOT_TOES = [0.47, -0.33, 0.52, 0.095, 0.6, -0.3, 0.5, 0.075, 0.71, -0.29, 0.47, 0.068, 0.81, -0.3, 0.43, 0.062, 0.9, -0.33, 0.38, 0.055];

model('a3b7de0c', 'PrimeCaps', 'Little Foot', 'body face brow eye pupil nose mouth foot toe suit', { face: 'body', brow: 'face', mouth: 'face', foot: 'face', toe: 'foot', suit: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.24, 0.08, 0.2), 9);
  if (dist() > 0.8) return dist() - 0.6;
  if (n > -0.5) {
    add(egg(x, v - 0.42, n - 0.1, 0.9, 0.68, 0.62), 0);
    melt(egg(x, v - 0.05, n - 0.24, 0.86, 0.4, 0.4), 0.1, 0);
  }
  if (n > 0.1) {
    if (v > -0.5 && v < 0.6) {
      paint(v - 0.12 - 0.36 * smooth(0, 0.42, ax) + 0.3 * smooth(0.62, 0.9, ax), 1);
      // Brows plunge to the nose, pouches below, cheeks pushed up by the smirk.
      melt(tube(ax, v, n, [0.08, 0.1, 0.68, 0.06, 0.24, 0.26, 0.68, 0.075, 0.5, 0.34, 0.58, 0.075, 0.74, 0.22, 0.42, 0.06, 0.82, 0.04, 0.32, 0.045]), 0.05, 2);
      carve(egg(ax - 0.42, v - 0.1, n - 0.72, 0.24, 0.14, 0.2), 0.06, 1);
      melt(egg(ax - 0.44, v + 0.08, n - 0.5, 0.28, 0.13, 0.14), 0.06, 1);
      add(ball(ax - 0.41, v - 0.1, n - 0.56, 0.105), 3);
      if (material() === 3) paint(hypot(x < 0 ? x + 0.39 : x - 0.41, v - 0.09) - 0.045, 4);
      melt(egg(x, v + 0.12, n - 0.56, 0.24, 0.15, 0.14), 0.06, 1);
      add(egg(x, v - 0.05, n - 0.72, 0.12, 0.085, 0.09), 5);
      raise(murvPath(ax, v, [0, -0.15, 0.16, -0.13, 0.32, -0.01]) - 0.042, 0.03, 6, 0.02);
      melt(egg(x, v + 0.25, n - 0.5, 0.22, 0.09, 0.12), 0.05, 1);
    }
    if (v < 0) {
      add(limb(ax, v, n, 0.69, -0.46, 0.36, 0.77, -0.72, 0.24, 0.23, 0.19), 7);
      melt(egg(ax - 0.67, v + 0.42, n - 0.38, 0.29, 0.14, 0.15), 0.05, 7);
      carve(egg(ax - 0.76, v + 0.62, n - 0.5, 0.09, 0.14, 0.08), 0.06, 7);
      let d = 9; for (let i = 0; i < LITTLEFOOT_TOES.length; i += 4) d = min(d, ball(ax - LITTLEFOOT_TOES[i], v - LITTLEFOOT_TOES[i + 1], n - LITTLEFOOT_TOES[i + 2], LITTLEFOOT_TOES[i + 3]));
      add(d, 8);
    }
  }
  return dist();
}, { step: 0.6 });

// --- PrimeCaps: 8 Bit Heart ----------------------------------------------------------------------------------------------
// A tall plain key with the heart from an old video game set in the top, one little block for every pixel.

const BITHEART = ['.##...##.', '#oo#.#oo#', '#ooo#oow#', '#ooooooo#', '.#ooooo#.', '..#ooo#..', '...#o#...', '....#....'];
const bitheartRows = (c) => BITHEART.flatMap((row, j) => { const o = []; for (let i = 0; i < 9; i++) if (c.includes(row[i])) { let k = i; while (k < 8 && c.includes(row[k + 1])) k++; o.push((i + k) / 2 - 4, 3.5 - j, (k - i + 1) / 2); i = k; } return o; });
const BITHEART_EDGE = bitheartRows('#'), BITHEART_FILL = bitheartRows('ow');
const bitheartBlocks = (u, w, list, trim) => { let d = 9; for (let i = 0; i < list.length; i += 3) d = min(d, rect(u - list[i], w - list[i + 1], list[i + 2] - trim, 0.5 - trim, 0.06)); return d; };

model('d0e57a89', 'PrimeCaps', '8 Bit Heart', 'body edge heart shine', { edge: 'body', heart: 'body', shine: 'heart' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.67, 0.08, 0.055, 1.14), 0);
  if (z > 0.95 && dist() < 0.2) {
    const s = 0.114, u = x / s, w = (y - 0.05) / s;
    if (abs(u) < 5.5 && abs(w) < 5) {
      raise(s * bitheartBlocks(u, w, BITHEART_FILL, -0.12), 0.04, 2, 0.01);
      raise(s * bitheartBlocks(u, w, BITHEART_EDGE, 0.03), 0.055, 1, 0.015);
      if (material() === 2) paint(rect(u - 2.9, w - 1.7, 0.6, 0.7), 3);
    }
  }
  return dist();
}, { step: 0.7 });

// --- PrimeCaps: Iced Z ---------------------------------------------------------------------------------------------------
// A broad, calm face with half-closed eyes, shut inside a tall block of clear resin and filling it from wall to wall.

const icedzC = cos(0.35), icedzS = sin(0.35);

model('f7dd8abb', 'PrimeCaps', 'Iced Z', 'body glass eye lip side', { glass: 'body', lip: 'body', side: 'body' }, (x, y, z) => {
  const v = y * icedzC + (z - 0.95) * icedzS, n = (z - 0.95) * icedzC - y * icedzS;
  begin();
  add(smax(cap(x, y, z, 0.85, 0.05, 0, 1.6), n - 0.22, 0.05), 1);
  if (dist() > 0.4) return dist() - 0.3;
  // The slopes show what is inside, up to the clear corners.
  if (n < 0.16) { const h = z > 0.16 ? -1 : 1, w = 0.8 - 0.1 * z; paint(max(h, abs(x) > abs(y) ? abs(y) - w : abs(x) - w), 4); }
  if (n > 0) {
    const k = 0.94, a = x / k, ax = abs(a), w = (v - 0.01) / k, t = (n - 0.02) / k, edge = rect(a, w, 0.77, 0.82, 0.24) * k;
    carve(max(edge, 0.12 - n), 0.02, 0);
    if (edge < 0.05) {
      add(max(edge, (t - 0.2 + 0.12 * a * a + 0.08 * w * w) * k), 0);
      // Forehead, cheeks and chin, then brows and a long straight nose.
      melt(egg(a, w - 0.5, t - 0.08, 0.62, 0.34, 0.2) * k, 0.12, 0);
      melt(egg(ax - 0.4, w + 0.16, t - 0.1, 0.32, 0.32, 0.2) * k, 0.12, 0);
      melt(egg(a, w + 0.6, t - 0.12, 0.32, 0.2, 0.17) * k, 0.1, 0);
      carve(egg(ax - 0.35, w - 0.22, t - 0.38, 0.26, 0.13, 0.17) * k, 0.08, 0);
      melt(tube(ax, w, t, [0.09, 0.3, 0.26, 0.05, 0.3, 0.41, 0.28, 0.05, 0.58, 0.32, 0.18, 0.03]) * k, 0.07, 0);
      melt(limb(a, w, t, 0, 0.36, 0.24, 0, -0.06, 0.36, 0.06, 0.1) * k, 0.06, 0);
      melt(egg(ax - 0.11, w + 0.09, t - 0.28, 0.075, 0.06, 0.07) * k, 0.03, 0);
      // Eyelids over narrow slits.
      melt(egg(ax - 0.35, w - 0.2, t - 0.18, 0.2, 0.09, 0.1) * k, 0.03, 0);
      const p = ax - 0.35, q = w - 0.18 + 0.5 * p * p;
      if (t > 0.16) carve(max(disc(p, q, 0.17, 0.048), 0.16 - t) * k, 0.015, 2);
      // Mouth, turned up at the corners.
      melt(egg(a, w + 0.36, t - 0.18, 0.32, 0.2, 0.14) * k, 0.1, 0);
      melt(tube(ax, w, t, [0, -0.32, 0.34, 0.045, 0.12, -0.31, 0.32, 0.04, 0.28, -0.26, 0.24, 0.02]) * k, 0.02, 3);
      melt(tube(ax, w, t, [0, -0.42, 0.33, 0.05, 0.14, -0.4, 0.3, 0.04]) * k, 0.02, 3);
      carve(max(abs(w + 0.365 - 0.7 * a * a) - 0.014, ax - 0.28, 0.2 - t) * k, 0.02, 3);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a16' } });

// --- PrimeCaps: Crip Keeper (Primecaps x Bogan) --------------------------------------------------------------------------
// A rotting head that fills the key: a knotted scarf round the brow, one eye bulging and one sunk in its folds, a hole for a
// nose, flesh running down both cheeks in drips, and a row of upper teeth over a mouth that takes up the whole front.

const CRIPKEEPER_SCARF = [0, 1.0, 0.16, 0.12, 0.38, 0.95, 0.14, 0.12, 0.7, 0.72, 0.08, 0.12, 0.9, 0.4, 0.0, 0.11, 0.98, 0.1, -0.1, 0.1];
const CRIPKEEPER_DRIPS = [-0.88, -0.02, -0.89, -0.3, 0.09, -0.74, 0.12, -0.75, -0.14, 0.09, -0.58, 0.0, -0.6, -0.34, 0.09, -0.42, 0.08, -0.43, -0.08, 0.075, -0.9, -0.48, -0.91, -0.74, 0.09, -0.72, -0.4, -0.74, -0.62, 0.1, 0.4, 0.1, 0.42, -0.07, 0.075, 0.55, 0.14, 0.58, -0.2, 0.09, 0.73, 0.08, 0.75, -0.12, 0.09, 0.65, -0.32, 0.67, -0.52, 0.095, 0.86, -0.12, 0.87, -0.4, 0.1, 0.88, -0.6, 0.88, -0.82, 0.09];
const CRIPKEEPER_TEETH = [-0.41, -0.37, 0.08, 0.1, -0.25, -0.32, 0.08, 0.12, -0.085, -0.29, 0.088, 0.14, 0.095, -0.29, 0.088, 0.14, 0.265, -0.32, 0.08, 0.12, 0.42, -0.37, 0.075, 0.1];
const cripkeeperSkin = (p, q) => 0.54 - 0.36 * p * p - 0.1 * max(0, -q);

model('12be12d3', 'PrimeCaps', 'Crip Keeper (Primecaps x Bogan)', 'body scarf socket eye tooth drip mouth tongue ear', { drip: 'body', ear: 'body', socket: 'mouth', tongue: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.18, 1.32, 0.06, 0.16), 0);
  if (dist() > 0.7) return dist() - 0.5;
  if (y > 0 || n < 0) paint(0.12 - v, 1);
  if (dist() < 0.08 && material() === 1) swell(0.03 * sin(z * 20 + x * 5 + 3 * noise(x * 3, y * 3, z * 3, 2)));
  if (n > -0.35) {
    add(egg(x, v - 0.28, n - 0.04, 0.88, 0.76, 0.48), 0);
    melt(egg(ax - 0.5, v + 0.12, n - 0.16, 0.36, 0.36, 0.3), 0.1, 0);
    melt(egg(ax - 0.78, v + 0.6, n - 0.04, 0.2, 0.44, 0.26), 0.08, 0);
    // Ears low on the sides, running down like the rest.
    if (ax > 0.6) {
      add(egg(ax - 0.98, v + 0.1, n - 0.02, 0.11, 0.3, 0.2), 8);
      carve(egg(ax - 1.06, v + 0.04, n - 0.12, 0.07, 0.16, 0.1), 0.03, 8);
    }
    if (v > -0.1) add(tube(ax, v, n, CRIPKEEPER_SCARF) - 0.02 * sin(v * 22 + ax * 14), 1);
    if (v > 0.6) {
      add(egg(x, v - 0.94, n - 0.3, 0.14, 0.11, 0.1), 1);
      add(limb(ax, v, n, 0.12, 0.98, 0.26, 0.4, 1.04, 0.16, 0.06, 0.11), 1);
    }
  }
  if (n > 0) {
    // The mouth, open to the foot of the key.
    carve(max(smax(disc(x, v + 0.92, 0.6, 0.6), -v - 1.04, 0.1), 0.02 - n), 0.05, 6);
    add(egg(x, v + 0.9, n - 0.0, 0.44, 0.16, 0.14), 7);
    if (v > -0.35 && dist() < 0.4) {
      melt(tube(x, v, n, [-0.68, 0.4, 0.36, 0.04, -0.42, 0.6, 0.46, 0.055, -0.12, 0.48, 0.52, 0.05, 0.1, 0.5, 0.52, 0.05, 0.34, 0.62, 0.47, 0.055, 0.64, 0.44, 0.36, 0.04]), 0.06, 0);
      melt(tube(ax, v, n, [0.22, 0.12, 0.48, 0.06, 0.46, 0.12, 0.46, 0.08, 0.68, 0.22, 0.34, 0.06]), 0.06, 0);
      // One eye pops out, the other has gone back into its folds.
      carve(ball(x + 0.38, v - 0.38, n - 0.56, 0.2), 0.04, 0);
      add(ball(x + 0.38, v - 0.38, n - 0.48, 0.17), 3);
      carve(egg(x - 0.34, v - 0.42, n - 0.56, 0.2, 0.12, 0.13), 0.04, 0);
      melt(hypot(disc(x - 0.34, v - 0.41, 0.19, 0.115), n - 0.45) - 0.035, 0.03, 0);
      carve(max(disc(x - 0.34, v - 0.42, 0.14, 0.075), 0.34 - n), 0.02, 2);
      // Nose: an upturned heart with a raised rim.
      melt(limb(x, v, n, 0, 0.5, 0.48, 0, 0.36, 0.54, 0.06, 0.08), 0.05, 0);
      melt(hypot(poly(ax, v, [-0.2, 0.37, 0.03, 0.37, 0.19, 0.04, 0.08, -0.02, -0.2, 0.04]), n - 0.5) - 0.045, 0.04, 0);
      carve(max(poly(ax, v, [-0.2, 0.35, 0.035, 0.35, 0.17, 0.06, 0.08, 0.02, -0.2, 0.08]), 0.3 - n), 0.02, 2);
    }
    if (v < 0.35 && dist() < 0.4) {
      melt(limb(ax, v, n, 0, -0.17, 0.5, 0.5, -0.27, 0.4, 0.07, 0.06), 0.05, 0);
      let t = 9; for (let i = 0; i < 24; i += 4) t = min(t, box(x - CRIPKEEPER_TEETH[i], v - CRIPKEEPER_TEETH[i + 1], n - 0.52 + 0.6 * CRIPKEEPER_TEETH[i] ** 2, CRIPKEEPER_TEETH[i + 2], CRIPKEEPER_TEETH[i + 3], 0.1, 0.05));
      add(t, 4);
      if (dist() < 0.2 && ax > 0.24) for (let i = x < 0 ? 0 : 30; i < (x < 0 ? 30 : 60); i += 5) {
        const a = CRIPKEEPER_DRIPS[i], b = CRIPKEEPER_DRIPS[i + 1], c = CRIPKEEPER_DRIPS[i + 2], e = CRIPKEEPER_DRIPS[i + 3], r = CRIPKEEPER_DRIPS[i + 4];
        melt(limb(x, v, n, a, b, cripkeeperSkin(a, b) - 0.02, c, e, cripkeeperSkin(c, e), r * 0.4, r * 1.15), 0.02, 5);
      }
    }
  }
  return dist();
}, { step: 0.55, defaults: { mouth: '#17151a' } });

// --- PrimeCaps: Klacken S ------------------------------------------------------------------------------------------------
// The small octopus: its head is a smooth sheet draped from a ridge at the back down to the front, an eye on either edge of it.
// The arms lie folded over a low square foot, with fat cups on the left and a row of them up the right side.

const KLACKENS_FRONT = [-0.92, -0.2, 0.74, 0.13, -0.8, -0.62, 0.68, 0.15, -0.36, -0.82, 0.62, 0.15, 0.1, -0.74, 0.72, 0.15, 0.42, -0.6, 0.78, 0.12];
const KLACKENS_UNDER = [-0.5, -0.94, 0.38, 0.1, 0.0, -0.98, 0.42, 0.13, 0.42, -0.9, 0.52, 0.15, 0.78, -0.62, 0.62, 0.15, 0.94, -0.16, 0.7, 0.14, 0.92, 0.3, 0.84, 0.12, 0.82, 0.62, 0.98, 0.09];
const KLACKENS_SIDE = [0.42, -0.6, 0.78, 0.12, 0.68, -0.3, 0.86, 0.13, 0.76, 0.14, 0.96, 0.12, 0.68, 0.5, 1.08, 0.08];
const KLACKENS_CROSS = [-0.84, 0.16, 0.86, 0.1, -0.62, -0.36, 0.84, 0.12, -0.2, -0.62, 0.82, 0.12, 0.3, -0.86, 0.62, 0.13, 0.72, -0.84, 0.42, 0.11];
const KLACKENS_CUPS = [-0.88, -0.44, 0.84, 0.125, -0.64, -0.5, 0.9, 0.12, -0.84, -0.16, 0.9, 0.12, -0.62, -0.74, 0.8, 0.1, 0.62, -0.5, 0.92, 0.075, 0.76, -0.24, 0.98, 0.08, 0.84, 0.04, 1.04, 0.08, 1.0, -0.36, 0.74, 0.08, 1.05, -0.08, 0.78, 0.08, 0.86, -0.66, 0.68, 0.075, 1.04, 0.2, 0.86, 0.075];

const klackenSC = cos(0.42), klackenSS = sin(0.42);

model('b31c7b54', 'PrimeCaps', 'Klacken S', 'body arm base eye pupil cup', { arm: 'body', base: 'arm', eye: 'body', pupil: 'eye', cup: 'arm' }, (x, y, z) => {
  const ax = abs(x), v = y * klackenSC + (z - 0.8) * klackenSS, n = (z - 0.8) * klackenSC - y * klackenSS;
  begin();
  add(cap(x, y, z, 0.88, 0.08, 0, 0.5), 2);
  if (dist() > 1.0) return dist() - 0.85;
  if (z > 0.2) {
    // Head: one swollen mass running up to a blunt peak at the back, soft folds flowing down it.
    add(smax(egg(x, y - 0.02, z - 0.44, 0.92, 0.92, 0.2), 0.3 - z, 0.05), 1);
    let h = smax(egg(x, v - 0.02, n + 0.16, 0.8, 0.96, 0.46), 0.3 - z, 0.08);
    h = smin(h, limb(x, v, n, -0.04, 0.34, 0.06, -0.1, 0.84, 0.02, 0.3, 0.14), 0.22);
    h = smin(h, limb(x, v, n, 0.3, 0.42, 0.02, 0.5, 0.74, -0.08, 0.24, 0.14), 0.18);
    h = smin(h, limb(x, v, n, -0.42, 0.3, -0.02, -0.62, 0.6, -0.14, 0.22, 0.14), 0.18);
    melt(h - (h < 0.1 ? 0.02 * sin(x * 7 + 2 * sin(v * 3)) * smooth(-0.3, 0.3, v) : 0), 0.05, 0);
    melt(tube(x, y, z, KLACKENS_UNDER) - 0.03, 0.08, 1);
    melt(tube(x, y, z, KLACKENS_SIDE) - 0.04, 0.1, 1);
    melt(tube(x, y, z, KLACKENS_FRONT) - 0.035, 0.06, 1);
    melt(tube(x, y, z, KLACKENS_CROSS) - 0.03, 0.05, 1);
    if (dist() < 0.2) for (let i = 0; i < KLACKENS_CUPS.length; i += 4) {
      const r = KLACKENS_CUPS[i + 3], d = hypot(x - KLACKENS_CUPS[i], y - KLACKENS_CUPS[i + 1], z - KLACKENS_CUPS[i + 2]);
      if (d < 0.3) add(ring(x - KLACKENS_CUPS[i], y - KLACKENS_CUPS[i + 1], z - KLACKENS_CUPS[i + 2] - 0.055, r * 0.74, r * 0.42), 5);
    }
    // Small eyes far out on the sides, each a ring round a bead.
    const p = ax - 0.6, q = v - 0.34, r = hypot(p, q);
    if (r < 0.35 && n > -0.3) {
      melt(egg(p, q, n + 0.1, 0.17, 0.17, 0.14), 0.08, 0);
      melt(hypot(r - 0.1, n - 0.03 + 0.4 * p) - 0.035, 0.02, 3);
      add(ball(p, q, n + 0.02, 0.075), 4);
    }
  }
  return dist();
}, { step: 0.55 });

// The monkey called Bruno, whom P.Craft Studio dresses up again and again. What stays the same is made once here:
// the quilted roll of his hood, the claws and round seals on his jacket, and his face with the pointed beard.

const brunoNear = (d, k = 0.07) => d < dist() + k;
let brunoLink = 0;
/** A roll of fat segments, each l long, through points x, v, n, radius. Leaves the number of the segment in brunoLink. */
const brunoRope = (x, v, n, p, l, deep = 0.05) => {
  let d = 9, s = 0, at = 0;
  for (let i = 0; i < p.length - 4; i += 4) {
    const a = p[i + 4] - p[i], b = p[i + 5] - p[i + 1], c = p[i + 6] - p[i + 2], L = hypot(a, b, c);
    const t = clamp(((x - p[i]) * a + (v - p[i + 1]) * b + (n - p[i + 2]) * c) / (L * L)), q = hypot(x - p[i] - a * t, v - p[i + 1] - b * t, n - p[i + 2] - c * t) - lerp(p[i + 3], p[i + 7], t);
    if (q < d) { d = q; at = s + L * t; }
    s += L;
  }
  brunoLink = floor(at / l);
  const f = 2 * (at / l - brunoLink) - 1;
  return d + deep * f * f * f * f;
};
const BRUNO_ROLL = [0, 0.97, 0.0, 0.13, 0.44, 0.91, 0.0, 0.13, 0.8, 0.66, 0.0, 0.135, 0.95, 0.22, 0.0, 0.14, 0.95, -0.2, 0.04, 0.145, 0.85, -0.54, 0.16, 0.165, 0.64, -0.74, 0.3, 0.16];
const brunoRoll = (ax, v, n, a, b) => {
  if (!brunoNear(max(0.72 - hypot(ax, v), abs(n - 0.13) - 0.32))) return;
  const r = brunoRope(ax, v, n, BRUNO_ROLL, 0.215);
  add(r, brunoLink & 1 ? b : a);
};

/** The jacket: a soft block, rounded off at the top like the hood. */
const brunoBlock = (x, y, z, v, n, r = 1.04) => smin(smax(wedge(x, y, z, 0.92, 0.34, 1.16, 0.06, 0.3), disc(x, max(0, v + 0.1), r, 1.06), 0.12), egg(x, v + 0.7, n - 0.1, 0.92, 0.38, 0.3), 0.1);

/** A round seal of radius R with a face stamped in it, turned outwards. */
const brunoSeal = (ax, v, n, cx, cv, cn, R, rim, seal) => {
  const p = ax - cx, q = v - cv, r = n - cn, t = 0.62 * p - 0.16 * q + 0.768 * r, a = p - 0.62 * t, b = q + 0.16 * t, c = r - 0.768 * t, h = hypot(a, b, c);
  add(smax(h - R, abs(t) - 0.09, 0.04), rim);
  if (t > 0) { const e = a * 0.78 - c * 0.62; add(smax(h - R * 0.74, abs(t) - 0.115, 0.03), seal); if (h < 0.14) carve(max(min(hypot(abs(e) - 0.055, b - 0.04) - 0.034, line(e, b, -0.035, -0.055, 0.035, -0.055, 0.022)), 0.085 - t), 0.01, rim); }
};
/** Claw and seal at the bottom corners. */
const brunoGear = (ax, v, n, claw, rim, seal) => {
  if (!brunoNear(max(v + 0.5, 0.2 - ax, n - 0.6))) return;
  add(tube(ax, v, n, [0.56, -0.75, 0.42, 0.12, 0.44, -0.87, 0.46, 0.09, 0.32, -0.98, 0.44, 0.025]), claw);
  brunoSeal(ax, v, n, 0.86, -0.76, 0.2, 0.21, rim, seal);
};

/** The face; its eyes lie at w = 0 and the beard ends near -0.72. */
const brunoFace = (x, w, n, skin, eye, mouth, beard, eyes = true) => {
  const ax = abs(x);
  if (!brunoNear(egg(x, w + 0.16, n - 0.2, 0.64, 0.66, 0.62), 0.1)) return;
  add(egg(x, w + 0.1, n - 0.18, 0.5, 0.54, 0.44), skin);
  if (w < 0) {
    // A ruff from the cheeks to a point under the chin.
    add(tube(ax, w, n, [0.48, -0.16, 0.28, 0.06, 0.42, -0.38, 0.36, 0.08, 0.2, -0.56, 0.44, 0.09, 0, -0.6, 0.48, 0.1]) + 0.016 * sin(ax * 34 + w * 16), beard);
    add(limb(ax, w, n, 0, -0.54, 0.54, 0, -0.74, 0.48, 0.1, 0.03), beard);
  }
  melt(egg(x, w + 0.31, n - 0.48, 0.3, 0.18, 0.22), 0.08, skin);
  if (eyes) {
    carve(egg(ax - 0.24, w, n - 0.73, 0.19, 0.12, 0.16), 0.05, skin);
    add(egg(ax - 0.245, w - 0.005, n - 0.52, 0.15, 0.095, 0.12), eye);
    if (n > 0.5) carve(max(abs(w + 0.015 - 0.12 * (ax - 0.24)) - 0.012, abs(ax - 0.245) - 0.11, 0.6 - n), 0.012);
    melt(limb(ax, w, n, 0.08, 0.07, 0.6, 0.4, 0.1, 0.44, 0.045, 0.04), 0.03, skin);
    melt(egg(x, w + 0.13, n - 0.6, 0.08, 0.1, 0.1), 0.06, skin);
    if (n > 0.5) carve(ball(ax - 0.05, w + 0.2, n - 0.71, 0.026), 0.01, skin);
  }
  if (n > 0.4) {
    const m = disc(x, w + 0.36 - 0.5 * x * x, 0.2, 0.06);
    carve(max(m, 0.62 - n), 0.02, mouth);
    paint(max(m, 0.4 - n), mouth);
  }
};

// --- P.Craft Studio: Unlimited Store: Urban Bruno ------------------------------------------------------------------------
// Bruno in town: a cap with a thick peak, curls under it, square glasses, headphones over the crown, big ears, a pointed beard,
// and the quilted roll of his hood all round, running down to a claw either side of the chin.

const URBAN_BAND = [0, 0.87, 0.14, 0.045, 0.42, 0.8, 0.16, 0.045, 0.7, 0.54, 0.16, 0.045, 0.79, 0.26, 0.2, 0.045];
const URBAN_CURLS = [[-0.25, 0.13, 0.5, 0.19], [0.05, 0.08, 0.53, 0.2], [0.33, 0.14, 0.49, 0.17], [-0.08, 0.03, 0.56, 0.11], [0.5, 0.05, 0.42, 0.11], [-0.5, 0.05, 0.42, 0.11]];
const urbanLens = (ax, w) => rect(ax - 0.27, w + 0.01 + 0.12 * (ax - 0.27), 0.205 + 0.14 * w, 0.145, 0.08);

model('58c09b4a', 'P.Craft Studio', 'Unlimited Store - Urban Bruno', 'body roll link band knob cap peak curl skin frame eye mouth beard ear bud claw rim seal', {
  link: 'roll', roll: 'body', cap: 'body', peak: 'roll', beard: 'curl', ear: 'skin', bud: 'knob', rim: 'roll', seal: 'claw', frame: 'roll', mouth: 'claw',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(brunoBlock(x, y, z, v, n), 0);
  if (dist() > 0.95) return dist() - 0.72;
  if (n > -0.4) {
    brunoGear(ax, v, n, 15, 16, 17);
    brunoRoll(ax, v, n, 1, 2);
    brunoFace(x, v + 0.27, n - 0.13, 8, 10, 11, 12);
    if (v > -0.1) {
      // Cap, headphones, curls.
      add(smax(egg(x, v - 0.32, n - 0.08, 0.73, 0.5, 0.42), 0.14 - v, 0.05), 5);
      add(tube(ax, v, n, URBAN_BAND), 3);
      add(egg(ax - 0.79, v - 0.24, n - 0.28, 0.08, 0.09, 0.09), 4);
      const e = v - 0.34 + 0.36 * x * x;
      add(smax(smax(abs(e) - 0.075, n - 0.56 + 0.3 * x * x, 0.06), max(ax - 0.76, -n), 0.05) * 0.85, 6);
    }
    if (v > -0.2 && v < 0.4) for (const [a, b, c, q] of URBAN_CURLS) melt(egg(x - a, v - b, n - c, q, q * 0.72, q * 0.8), 0.015, 7);
    if (v < 0.4 && v > -0.6) {
      // Ears like dishes with an earphone in each.
      add(egg(ax - 0.76 - 0.12 * v, v + 0.16, n - 0.36, 0.22, 0.32, 0.12), 13);
      if (n > 0.2) { carve(egg(ax - 0.77 - 0.12 * v, v + 0.15, n - 0.52, 0.15, 0.24, 0.13), 0.03, 13); add(ball(ax - 0.69, v + 0.2, n - 0.42, 0.09), 14); }
      if (n > 0.3) {
        const w = v + 0.27, l = urbanLens(ax, w), h = n - 0.79 + 0.6 * ax * ax;
        add(smax(abs(l - 0.02) - 0.032, abs(h) - 0.045, 0.02) * 0.8, 9);
        add(limb(ax, w, n, 0, 0.02, 0.81, 0.09, 0.03, 0.8, 0.035), 9);
        add(limb(ax, w, n, 0.49, 0.05, 0.64, 0.66, 0.06, 0.42, 0.035), 9);
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Unlimited Store: Urban Bruno', step: 0.7 });

// --- P.Craft Studio: Limited Raffle: Tribal Bruno ------------------------------------------------------------------------
// Bruno under a headdress: a carved mask with square eyes and a tongue, fat petals fanned out behind it, long notched feathers
// behind those, a striped band that dips between his eyes, and stiff locks down both sides of a sleepy face.

const TRIBAL_LOCK = [0.56, 0.2, 0.4, 0.07, 0.62, -0.06, 0.38, 0.09, 0.56, -0.34, 0.4, 0.1, 0.5, -0.5, 0.42, 0.075];
const TRIBAL_PUFF = [0.66, -0.3, 0.2, 0.13, 0.78, -0.48, 0.2, 0.17, 0.66, -0.7, 0.28, 0.16];
const tribalPlate = [0, 0.33, 0.27, 0.31, 0.37, 0.18, 0.35, -0.08, 0.2, -0.26, 0.1, -0.42, 0, -0.44];
/** Pointed feathers fanned about the forehead: first angle, spacing, count, reach, half width. Negative inside; ribbed. */
const tribalFan = (ax, v, n, first, gap, count, far, wide, h, fall) => {
  const a = atan2(v - 0.16, ax), r = hypot(ax, v - 0.16), i = clamp(round((first - a) / gap), 0, count - 1), b = first - i * gap - a, u = r * cos(b), w = abs(r * sin(b)), t = clamp((u - far + 0.42) / 0.42, 0, 1.2);
  const d = max(w - wide * (1 - t ** 1.7), 0.2 - u) * 0.8;
  return smax(d, abs(n - h + fall * u + 0.35 * w) - 0.06, 0.03) - (w < 0.022 ? 0.014 : 0) + 0.012 * sin((u - 0.9 * w) * 44);
};

model('481e6b6e', 'P.Craft Studio', 'Limited Raffle - Tribal Bruno', 'body feather plume petal plate glyph gem band stripe edge lock pad skin eye mouth beard roll claw rim seal', {
  plume: 'feather', feather: 'body', petal: 'plate', gem: 'glyph', stripe: 'glyph', edge: 'band', band: 'gem', pad: 'glyph', lock: 'plate', roll: 'petal', claw: 'pad', rim: 'plate', seal: 'gem', eye: 'plate', mouth: 'glyph', beard: 'gem',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(brunoBlock(x, y, z, v, n, 0.92), 0);
  if (dist() > 0.95) return dist() - 0.72;
  if (n > -0.45) {
    brunoGear(ax, v, n, 17, 18, 19);
    if (v < 0 && brunoNear(max(v + 0.1, 0.45 - ax, n - 0.46))) add(brunoRope(ax, v, n, TRIBAL_PUFF, 0.21), 16);
    brunoFace(x, v + 0.12, n - 0.08, 12, 13, 14, 15);
    // Two rows of feathers swept out to the sides, the back one longer.
    if (v > -0.85 && n < 0.5) {
      add(tribalFan(ax, v, n, 1.0, 0.4, 5, 1.12, 0.21, 0.26, 0.4), 2);
      add(tribalFan(ax, v, n, 0.78, 0.4, 5, 0.98, 0.19, 0.48, 0.44), 1);
    }
    if (v > -0.05) {
      add(egg(x, v - 0.44, n - 0.1, 0.56, 0.48, 0.4), 3);
      // Petals either side of the mask.
      const a = atan2(v - 0.48, ax), i = clamp(round((1.25 - a) / 0.5), 0, 4), b = 1.25 - i * 0.5, u = cos(b), w = sin(b);
      add(egg(ax * u + (v - 0.48) * w - 0.42, (v - 0.48) * u - ax * w, n - 0.36, 0.28, 0.15, 0.16), 3);
    }
    if (n > 0.2) {
      // The band: three stripes in one dip.
      if (v > -0.1 && v < 0.5 && ax < 0.75) {
        const b = v - (ax < 0.27 ? 0.07 + 0.63 * ax : 0.24 - 0.24 * (ax - 0.27)), h = n - 0.66 + 0.3 * ax + 0.4 * ax * ax;
        const e = smax(abs(b) - 0.15, max(abs(h) - 0.1, ax - 0.62), 0.03) * 0.8;
        add(e + (abs(b) < 0.05 ? 0.02 : 0), abs(b) < 0.05 ? 8 : b > 0 ? 9 : 7);
      }
      if (v < 0.4) { add(tube(ax, v, n, TRIBAL_LOCK), 10); add(egg(ax - 0.58, v - 0.17, n - 0.44, 0.1, 0.09, 0.09), 11); add(egg(ax - 0.52, v + 0.47, n - 0.46, 0.09, 0.11, 0.09), 11); }
      // The mask: beads, a brow, square eyes, a nose, teeth and a tongue on a dark plate.
      if (v > 0.1 && ax < 0.55) {
        const q = v - 0.64, h = n - 0.6 + 0.16 * q;
        add(smax(poly(ax, q, tribalPlate), abs(h) - 0.12, 0.05), 4);
        if (h > 0) {
          const k = abs(h) - 0.165;
          add(smax(min(rect(ax, q - 0.17, 0.28, 0.04, 0.03), rect(ax, q - 0.03, 0.036, 0.1, 0.02), rect(ax, q + 0.3, 0.06, 0.1, 0.03)), k, 0.03), 5);
          add(smax(rect(ax - 0.17, q - 0.025, 0.09, 0.07, 0.02), k, 0.02), 6);
          add(egg(every(x, 5, 0.1), q - 0.27, h - 0.12, 0.05, 0.055, 0.06), 5);
          add(egg(every(x, 5, 0.085), q + 0.13, h - 0.12, 0.038, 0.055, 0.06), 6);
        }
        add(egg(ax - 0.34, q + 0.2, h + 0.01, 0.085, 0.11, 0.1), 5);
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Tribal Bruno', step: 0.6 });

// --- P.Craft Studio: Limited: Lion-Dance Bruno ----------------------------------------------------------------------------
// Bruno in the lion of the lion dance: a ringed horn, cat's ears, flames for brows, staring eyes, a nose like a badge over two fat
// lobes with a moustache of flames, ruffs of fur, and Bruno's own muzzle and beard in the lion's mouth.

const LIONBRUNO_FLAMES = [[0.38, 0.6, 0.54, 0.36, 0.8, 0.44, 0.12], [0.48, 0.64, 0.52, 0.5, 0.9, 0.36, 0.13], [0.6, 0.66, 0.46, 0.66, 0.92, 0.28, 0.13], [0.68, 0.62, 0.42, 0.82, 0.82, 0.22, 0.12], [0.72, 0.56, 0.38, 0.92, 0.66, 0.18, 0.1]];
const LIONBRUNO_RUFF = [[0.17, -0.15, 0.56, 0.18, -0.26, 0.6, 0.1], [0.33, -0.16, 0.53, 0.36, -0.33, 0.56, 0.115], [0.52, -0.15, 0.45, 0.57, -0.36, 0.47, 0.125], [0.7, -0.1, 0.34, 0.77, -0.32, 0.34, 0.125], [0.82, 0.0, 0.26, 0.92, -0.2, 0.22, 0.115], [0.43, -0.04, 0.55, 0.47, -0.2, 0.57, 0.11], [0.62, 0.0, 0.45, 0.68, -0.17, 0.47, 0.115]];
const lionBrunoTufts = (ax, v, n, l, tip = 0.02, k = 0.02) => { let d = 9; for (const [a, b, c, e, f, g, r] of l) d = smin(d, limb(ax, v, n, a, b, c, e, f, g, r, tip), k); return d; };
const lionBrunoBadge = [0, 0.11, 0.12, 0.2, 0.25, 0.33, 0.25, 0.43, 0.14, 0.47, 0, 0.43];

model('b0d6310', 'P.Craft Studio', 'Limited - Lion-Dance Bruno', 'body roll link fur horn cat brow ring ball badge mark lobe ruff tooth lug skin mouth beard claw rim seal', {
  link: 'roll', roll: 'body', fur: 'roll', cat: 'fur', lobe: 'brow', ruff: 'lobe', lug: 'skin', mark: 'fur', badge: 'brow', ring: 'fur', rim: 'roll', seal: 'horn', claw: 'tooth', mouth: 'tooth', beard: 'ruff', skin: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(brunoBlock(x, y, z, v, n), 0);
  if (dist() > 0.95) return dist() - 0.72;
  if (n > -0.4) {
    brunoGear(ax, v, n, 18, 19, 20);
    brunoRoll(ax, v, n, 1, 2);
    if (v < 0) brunoFace(x, v + 0.1, n + 0.06, 15, 15, 16, 17, false);
    add(egg(x, v - 0.36, n - 0.1, 0.78, 0.6, 0.44), 3);
    if (v > 0.35) {
      // Cat's ears and the ringed horn, bent forward.
      const p = ax - 0.54, q = v - 0.82, e = smax((abs(p + 0.1 * q) - 0.19 * (1 - q / 0.3)) * 0.8, -q - 0.12, 0.05);
      add(smax(e, abs(n - 0.16) - 0.09, 0.06), 5);
      if (n > 0.1) carve(max(e + 0.07, 0.18 - n), 0.03, 3);
      const t = clamp((0.92 - v) / 0.3);
      add(limb(x, v, n, 0, 0.88, 0.4, 0, 0.62, 0.64, 0.22, 0.05) + 0.018 * abs(sin(t * 12)), 4);
    }
    if (n > 0.05) {
      if (v > 0.2 && brunoNear(max(0.12 - ax, 0.2 - v, n - 0.72))) {
        // Brows of flame with a curl at the inner end.
        melt(tube(ax, v, n, [0.33, 0.5, 0.62, 0.11, 0.46, 0.57, 0.55, 0.13, 0.66, 0.58, 0.42, 0.13]), 0.04, 6);
        melt(lionBrunoTufts(ax, v, n, LIONBRUNO_FLAMES), 0.03, 6);
      }
      // Eyes in rings, turned a little outwards.
      if (v > -0.05 && v < 0.6) {
        const r = hypot(ax - 0.56, v - 0.27), h = n - 0.5 + 0.5 * (ax - 0.56);
        add(hypot(r - 0.23, h - 0.01) - 0.05, 7);
        add(egg(ax - 0.56, v - 0.27, h + 0.04, 0.22, 0.22, 0.15), 8);
      }
      if (v > 0 && ax < 0.4) {
        const p = poly(ax, v, lionBrunoBadge), h = n - 0.66;
        melt(egg(x, v - 0.3, n - 0.46, 0.34, 0.26, 0.2), 0.05, 3);
        add(smax(p - 0.02, abs(h) - 0.12, 0.06), 9);
        if (n > 0.7) paint(poly(ax, v, [0, 0.26, 0.08, 0.27, 0.12, 0.35, 0.18, 0.34, 0.19, 0.4, 0.1, 0.42, 0, 0.36]), 10);
        melt(hypot(ax - 0.24, v - 0.2, n - 0.6) - 0.08, 0.03, 3);
      }
      if (v < 0.4) {
        // Lobes, moustache, ruff, upper teeth; the lion's own cheeks carry the monkey's ears.
        add(egg(ax - 0.19, v - 0.02, n - 0.6, 0.2, 0.17, 0.18), 11);
        melt(tube(ax, v, n, [0.3, 0.03, 0.58, 0.14, 0.5, 0.05, 0.5, 0.11, 0.7, 0.14, 0.36, 0.04]), 0.03, 11);
        melt(min(limb(ax, v, n, 0.42, 0.04, 0.54, 0.46, 0.2, 0.52, 0.08, 0.02), limb(ax, v, n, 0.56, 0.04, 0.48, 0.64, 0.24, 0.4, 0.08, 0.02), limb(ax, v, n, 0.6, 0.0, 0.46, 0.8, 0.06, 0.3, 0.08, 0.02)), 0.02, 11);
        if (brunoNear(max(v - 0.12, n - 0.72, 0.08 - ax))) add(lionBrunoTufts(ax, v, n, LIONBRUNO_RUFF, 0.06, 0.08), 12);
        add(egg(every(x, 5, 0.12), v + 0.2 - 0.3 * x * x, n - 0.56 + 0.4 * x * x, 0.06, 0.07, 0.07), 13);
        add(egg(ax - 0.93, v + 0.06, n - 0.14, 0.14, 0.27, 0.12), 14);
        if (n > 0.1) carve(egg(ax - 0.95, v + 0.05, n - 0.28, 0.08, 0.19, 0.12), 0.03, 14);
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Limited: Lion-Dance Bruno', step: 0.65 });

// --- P.Craft Studio: Limited Raffle: Aruna --------------------------------------------------------------------------------
// A small buck-toothed beast inside a lion-dance costume: the lion's horn, brows of flame and round eyes above, a muzzle whose fur
// falls down both sides like leaves, an arch of teeth, and under the arch a smiling face, two pairs of paws and a bib.

const ARUNA_FLAMES = [[0.42, 0.54, 0.56, 0.4, 0.74, 0.5, 0.13], [0.52, 0.6, 0.52, 0.53, 0.86, 0.4, 0.14], [0.66, 0.62, 0.44, 0.7, 0.9, 0.3, 0.14], [0.76, 0.58, 0.38, 0.86, 0.82, 0.22, 0.13], [0.82, 0.5, 0.34, 0.97, 0.66, 0.16, 0.12]];
const ARUNA_WHISKERS = [[0.36, -0.1, 0.62, 0.42, 0.06, 0.6, 0.1], [0.52, -0.12, 0.54, 0.62, 0.04, 0.48, 0.1], [0.68, -0.16, 0.46, 0.86, 0.02, 0.3, 0.1]];
const ARUNA_DRAPE = [0, -0.23, 0.54, 0.13, 0.42, -0.24, 0.5, 0.15, 0.76, -0.38, 0.36, 0.17, 0.92, -0.66, 0.24, 0.17, 0.92, -0.98, 0.18, 0.16];
const ARUNA_TEETH = [[0.1, -0.37, 0.61, 0.105], [0.28, -0.4, 0.58, 0.095], [0.43, -0.45, 0.52, 0.09], [0.55, -0.53, 0.44, 0.085], [0.65, -0.66, 0.37, 0.09]];
const arunaBadge = [0, -0.06, 0.1, 0.05, 0.19, 0.18, 0.24, 0.29, 0.16, 0.33, 0.08, 0.24, 0, 0.21];

model('e92f87cd', 'P.Craft Studio', 'Limited Raffle - Aruna', 'body hide horn brow knob ball badge lobe tooth beast snout buck paw bib', {
  knob: 'hide', lobe: 'body', brow: 'lobe', badge: 'horn', tooth: 'horn', beast: 'hide', snout: 'badge', buck: 'tooth', paw: 'beast', bib: 'paw',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.24, 1.14, 0.04, 0.24), disc(x, max(0, v - 0.1), 1.08, 0.86), 0.12), 0);
  if (dist() > 0.95) return dist() - 0.72;
  if (dist() < 0.1 && (n < 0.2 || ax > 0.7)) swell(0.06 * scales(ax > abs(y) ? y : x, z + 0.3 * max(0, y), 0.28, 0.24) - 0.03);
  if (n > -0.35) {
    if (v > -0.2) add(smax(egg(x, v - 0.34, n - 0.08, 0.86, 0.62, 0.46), -v - 0.15, 0.05), 1);
    if (v > 0.35) {
      const p = ax - 0.68, q = v - 0.82, e = smax((abs(p + 0.1 * q) - 0.2 * (1 - q / 0.3)) * 0.8, -q - 0.12, 0.05);
      add(smax(e, abs(n - 0.04) - 0.08, 0.06), 1);
      if (n > 0) carve(max(e + 0.07, 0.05 - n), 0.03, 1);
      // The horn, wound round and round like a shell.
      const a = v - 0.84, b = n - 0.42;
      add(egg(x, a, b, 0.24, 0.2, 0.24) + 0.02 * sin(26 * hypot(x, a * 1.1, b * 0.6 - 0.1) + atan2(a, x)), 2);
      if (ax < 0.5 && v < 0.8) for (const [s, t, r] of [[0.12, 0.6, 0.09], [0, 0.5, 0.1], [0.24, 0.68, 0.08]]) melt(egg(ax - s, v - t, n - 0.52, r, r, r * 0.8), 0.02, 1);
    }
    if (n > 0) {
      if (v > 0.15) {
        if (brunoNear(max(0.12 - ax, 0.24 - v, n - 0.74))) {
          add(tube(ax, v, n, [0.34, 0.42, 0.62, 0.11, 0.48, 0.52, 0.57, 0.14, 0.76, 0.52, 0.4, 0.14]), 3);
          melt(lionBrunoTufts(ax, v, n, ARUNA_FLAMES), 0.03, 3);
        }
      }
      if (v > -0.2 && v < 0.55) {
        const r = hypot(ax - 0.58, v - 0.17), h = n - 0.52 + 0.45 * (ax - 0.58);
        add(hypot(r - 0.235, h - 0.01) - 0.055, 1);
        add(egg(ax - 0.58, v - 0.17, h + 0.04, 0.225, 0.225, 0.15), 5);
        if (ax < 0.45) {
          const p = poly(ax, v, arunaBadge);
          melt(egg(x, v - 0.12, n - 0.46, 0.3, 0.24, 0.2), 0.06, 1);
          add(smax(p, abs(n - 0.66) - 0.1, 0.05), 6);
          melt(hypot(ax - 0.23, v - 0.04, n - 0.62) - 0.07, 0.03, 1);
          add(ball(ax - 0.33, v - 0.03, n - 0.62, 0.075), 4);
        }
      }
    }
    if (v < 0.25 && n > -0.1) {
      // Lobes and whiskers, then the fur below them, cut in leaves.
      add(egg(ax - 0.19, v + 0.15, n - 0.62, 0.21, 0.16, 0.17), 7);
      if (brunoNear(max(v - 0.12, n - 0.72))) {
        melt(lionBrunoTufts(ax, v, n, ARUNA_WHISKERS), 0.04, 7);
        add(tube(ax, v, n, ARUNA_DRAPE), 0);
        if (dist() < 0.06 && material() === 0) swell(0.075 * scales(ax * 0.9 + 0.3 * v, v + 0.25 * ax, 0.24, 0.2) - 0.035);
      }
      if (v < -0.2 && ax < 0.82) {
        for (const [a, b, c, r] of ARUNA_TEETH) add(egg(ax - a, v - b, n - c, r, r * 1.05, r), 8);
        // The beast: wide cheeks, a small nose, a grin with a tooth in it; paws and bib.
        add(egg(x, v + 0.62, n - 0.26, 0.62, 0.26, 0.34), 9);
        melt(egg(ax - 0.13, v + 0.6, n - 0.54, 0.18, 0.1, 0.1), 0.05, 9);
        add(egg(x, v + 0.93, n - 0.12, 0.48, 0.24, 0.24), 9);
        if (n > 0.3) {
          sink(min(line(ax, v, 0.02, -0.7, 0.24, -0.69, 0.026), line(ax, v, 0.24, -0.69, 0.4, -0.59, 0.026)), 0.05, 1, 0.01);
          add(egg(x, v + 0.51, n - 0.64, 0.1, 0.065, 0.06), 10);
          add(box(x, v + 0.75, n - 0.6, 0.095, 0.065, 0.05, 0.03), 11);
          add(smax(poly(ax, v, [0, -1.0, 0.18, -0.85, 0, -0.85]) - 0.02, abs(n - 0.34) - 0.07, 0.03), 13);
          add(egg(ax - 0.36, v + 0.86, n - 0.38, 0.14, 0.085, 0.12), 12);
          add(egg(ax - 0.36, v + 1.05, n - 0.34, 0.14, 0.08, 0.12), 12);
        }
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Aruna', step: 0.6 });

// --- P.Craft Studio: Limited Raffle: Messenger of Death -------------------------------------------------------------------
// A mask with ram's horns: slanted eyes, a small nose over an open mouth, woolly cheeks, a riveted plate between the horns, round
// earpieces, and a harness with a buckle under the chin.

const MESSENGER_HORN = [0.41, 0.52, 0.4, 0.17, 0.42, 0.78, 0.5, 0.2, 0.56, 0.98, 0.42, 0.19, 0.82, 0.88, 0.28, 0.17, 0.99, 0.62, 0.2, 0.145, 0.95, 0.34, 0.2, 0.12, 0.77, 0.27, 0.27, 0.1, 0.7, 0.42, 0.34, 0.08, 0.8, 0.5, 0.38, 0.05];
const messengerEye = [0.13, -0.04, 0.2, 0.1, 0.58, 0.25, 0.61, 0.12, 0.42, -0.06];
const messengerPlate = [0, 0.57, 0.1, 0.67, 0.22, 0.69, 0.32, 0.8, 0.3, 1.04, 0, 1.06];

model('b9aca3d9', 'P.Craft Studio', 'Limited Raffle - Messenger of Death', 'body shell plate trim bar mask edge eye nose muzzle tooth mouth wool horn twin cup seal lump strap buckle boot line', {
  shell: 'body', plate: 'body', trim: 'plate', bar: 'trim', edge: 'mask', muzzle: 'mask', twin: 'horn', cup: 'body', seal: 'horn', lump: 'wool', strap: 'body', buckle: 'seal', boot: 'strap', line: 'buckle', tooth: 'strap', mouth: 'strap', nose: 'eye',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(brunoBlock(x, y, z, v, n), 0);
  if (dist() > 0.95) return dist() - 0.72;
  if (n > -0.45) {
    if (brunoNear(max(0.7 - hypot(ax, v), n - 0.2))) add(tube(ax, v, n, [0, 0.98, -0.06, 0.1, 0.5, 0.9, -0.08, 0.1, 0.86, 0.6, -0.1, 0.1, 0.97, 0.1, -0.1, 0.1, 0.96, -0.5, -0.06, 0.1]), 1);
    add(egg(x, v - 0.2, n - 0.12, 0.78, 0.68, 0.5), 5);
    if (n > 0) {
      if (v > 0.45 && ax < 0.45) {
        const p = poly(ax, v, messengerPlate), h = n - 0.52 + 0.8 * (v - 0.6) ** 2;
        add(smax(p, abs(h) - 0.09, 0.03), 2);
        if (h > 0) {
          add(smax(abs(p + 0.045) - 0.032, max(abs(h) - 0.125, v - 0.78), 0.015), 3);
          add(smax(rect(x, v - 0.93, 0.21, 0.035, 0.02), abs(h) - 0.12, 0.02), 4);
        }
      }
      if (v < 0.4 && v > -0.4) {
        const e = poly(ax, v, messengerEye);
        if (n > 0.3) {
          melt(egg(x, v + 0.03, n - 0.54, 0.16, 0.2, 0.14), 0.08, 5);
          if (e < 0.09) paint(e - 0.075, 6);
          sink(e, 0.05, 7, 0.02);
          add(egg(x, v + 0.06, n - 0.69, 0.1, 0.065, 0.07), 8);
        }
      }
    }
    if (v < 0.1) {
      // Wool, then the muzzle and the open mouth set into it.
      const w = egg(x, v + 0.38, n - 0.14, 0.8, 0.42, 0.42);
      add(w - (w < 0.08 ? 0.05 * (noise(x * 9, v * 9, n * 9, 5) - 0.5) : 0), 12);
      if (n > 0.3 && ax < 0.5) {
        carve(egg(x, v + 0.35, n - 0.62, 0.28, 0.15, 0.18), 0.03, 11);
        add(egg(x, v + 0.4, n - 0.46, 0.19, 0.1, 0.12), 11);
        melt(egg(ax - 0.13, v + 0.17, n - 0.6, 0.19, 0.1, 0.11), 0.03, 9);
        add(egg(every(x, 6, 0.082), v + 0.265, n - 0.6 + 0.6 * x * x, 0.046, 0.05, 0.05), 10);
        add(egg(ax - 0.21, v + 0.29, n - 0.57, 0.045, 0.075, 0.05), 10);
      }
      add(egg(ax - 0.9, v + 0.18, n - 0.12, 0.11, 0.17, 0.12), 17);
      brunoSeal(ax, v, n, 0.74, -0.45, 0.36, 0.2, 15, 16);
    }
    if (v < -0.45) {
      add(tube(ax, v, n, [0, -0.83, 0.38, 0.1, 0.4, -0.79, 0.36, 0.1, 0.68, -0.62, 0.3, 0.09]) + 0.02 * abs(sin(ax * 16)), 18);
      add(box(x, v + 0.85, n - 0.46, 0.11, 0.08, 0.07, 0.03), 19);
      const b = limb(ax, v, n, 0.62, -0.92, 0.24, 0.94, -0.62, 0.14, 0.14);
      add(max(b, -(ax * 0.707 - v * 0.707) + 0.94), 20);
      if (material() === 20) paint(abs(ax * 0.707 - v * 0.707 - 1.11) - 0.032, 21);
    }
    if (brunoNear(max(0.12 - ax, 0.1 - v, n - 0.75))) add(brunoRope(ax, v, n, MESSENGER_HORN, 0.11, 0.022), x < 0 ? 13 : 14);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Messenger of Death', step: 0.6 });

// --- P.Craft Studio: Limited Raffle: The Tribe #1 -------------------------------------------------------------------------
// A jaguar's head worn as a headdress, its teeth resting on the brow of a young warrior whose face is half skull. Loop feathers
// stand round it, a wound disc sits at each ear, and a wrapped tassel hangs down either cheek.

const TRIBE1_BAND = [0, 0.93, 0.12, 0.07, 0.34, 0.86, 0.12, 0.07, 0.56, 0.62, 0.1, 0.075, 0.63, 0.28, 0.08, 0.07];
const TRIBE1_TEETH = [[0.055, -0.1, 0.64, 0.052, 0.065], [0.16, -0.1, 0.62, 0.052, 0.07], [0.265, -0.11, 0.57, 0.052, 0.075], [0.38, -0.12, 0.49, 0.062, 0.13]];

model('93f83cc2', 'P.Craft Studio', 'Limited Raffle - The Tribe #1', 'body feather quill tail beast brow eye hair band tooth tassel wrap disc skin skull mark orb gum collar', {
  quill: 'feather', tail: 'feather', brow: 'beast', eye: 'tooth', hair: 'band', wrap: 'tooth', disc: 'tassel', skull: 'feather', mark: 'skull', orb: 'eye', gum: 'tooth', collar: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.12, 1.14, 0.0, 0.12), 0);
  if (dist() > 0.8) return dist() - 0.55;
  if (n > -0.35) {
    // Loop feathers, each with a rim and a quill; plainer ones hang under the discs.
    if (v > -0.35 && n < 0.45) {
      const a = atan2(v - 0.12, ax), r = hypot(ax, v - 0.12), i = clamp(round((1.28 - a) / 0.42), 0, 3), b = 1.28 - i * 0.42 - a, u = r * cos(b) - 0.76, w = r * sin(b), e = disc(u, w, 0.32, 0.195), h = n - 0.2 + 0.3 * (r - 0.6);
      add(smax(e, abs(h) - 0.08, 0.04), 1);
      if (h > 0) { carve(max(e + 0.05, 0.03 - h), 0.015, 1); add(egg(u + 0.03, w, h - 0.03, 0.23, 0.09, 0.06), 2); }
    }
    if (v < -0.1 && brunoNear(max(0.55 - ax, n - 0.26))) for (let i = 0; i < 3; i++) add(limb(ax, v, n, 0.68 + 0.05 * i, -0.4 + 0.06 * i, 0.12, 0.7 + 0.13 * i, -0.92 + 0.14 * i, 0.1, 0.09, 0.1) + 0.012 * sin((v - 0.4 * ax) * 40), 3);
    if (v > 0) {
      const a = atan2(x, v - 0.2);
      add(egg(x, v - 0.56, n - 0.14, 0.56, 0.38, 0.36) + 0.022 * abs(sin(a * 7)), 7);
      if (brunoNear(max(0.6 - hypot(ax, v), abs(n - 0.1) - 0.1))) add(brunoRope(ax, v, n, TRIBE1_BAND, 0.13, 0.025), 8);
    }
    add(tube(ax, v, n, [0.44, 0.3, 0.2, 0.14, 0.46, -0.1, 0.18, 0.13, 0.42, -0.6, 0.14, 0.12]), 4);
    if (v < -0.6 && n < 0.5) add(tube(ax, v, n, [0, -0.96, 0.22, 0.1, 0.4, -0.92, 0.16, 0.1, 0.62, -0.8, 0.1, 0.08]) + 0.02 * sin(ax * 30), 18);
    // The jaguar: flat brow, small eyes, broad nose and lip.
    if (v > -0.3 && n > 0) {
      add(smax(egg(x, v - 0.24, n - 0.12, 0.54, 0.42, 0.44), -v - 0.06, 0.05), 4);
      if (n > 0.2) {
        melt(tube(ax, v, n, [0, 0.16, 0.62, 0.13, 0.22, 0.05, 0.61, 0.12, 0.46, 0.05, 0.42, 0.09]), 0.06, 4);
        melt(egg(x, v - 0.28, n - 0.56, 0.15, 0.24, 0.15), 0.06, 4);
        melt(egg(x, v - 0.13, n - 0.66, 0.13, 0.075, 0.1), 0.04, 4);
        carve(egg(ax - 0.29, v - 0.25, n - 0.63, 0.16, 0.09, 0.13), 0.04, 4);
        add(egg(ax - 0.28, v - 0.245, n - 0.52, 0.115, 0.07, 0.07), 6);
        add(tube(ax, v, n, [0.09, 0.3, 0.62, 0.05, 0.24, 0.36, 0.56, 0.06, 0.46, 0.38, 0.38, 0.05]), 5);
        if (v > 0) carve(hypot(ax - 0.075, v - 0.14, n - 0.76) - 0.035, 0.015, 4);
        sink(line(ax, v, 0, 0.12, 0, 0, 0.014), 0.03, 4, 0.01);
      }
      for (const [a, b, c, p, q] of TRIBE1_TEETH) add(egg(ax - a, v - b, n - c, p, q, p), 9);
    }
    // The face, skin on the left and bone on the right.
    if (v < 0 && brunoNear(egg(x, v + 0.5, n - 0.3, 0.44, 0.54, 0.5))) {
      const w = v + 0.5, half = x < 0.01 ? 13 : 14;
      add(egg(x, w, n - 0.27, 0.43, 0.48, 0.38), half);
      if (n > 0.3) {
        carve(egg(ax - 0.18, w - 0.1, n - 0.68, 0.14, x > 0 ? 0.14 : 0.09, 0.14), 0.04, half);
        melt(limb(x, w, n, 0, 0.18, 0.58, 0, -0.06, 0.7, 0.045, 0.08), 0.05, half);
        melt(egg(ax - 0.07, w + 0.08, n - 0.64, 0.055, 0.045, 0.06), 0.03, half);
        melt(egg(x, w + 0.25, n - 0.54, 0.16, 0.09, 0.1), 0.06, half);
        melt(egg(x, w + 0.41, n - 0.48, 0.14, 0.1, 0.11), 0.05, half);
        if (x > 0) {
          add(ball(x - 0.18, w - 0.09, n - 0.56, 0.105), 16);
          const t = max(rect(x - 0.21, w + 0.22 - 0.7 * (x - 0.21), 0.14, 0.06, 0.03), 0.3 - n);
          if (abs(x - 0.21 - 0.075 * round((x - 0.21) / 0.075)) < 0.029 && abs(w + 0.22 - 0.7 * (x - 0.21)) > 0.01) paint(t, 17);
          if (t < 0) swell(0.02 * abs(sin(x * 34)) - 0.01);
        } else {
          add(egg(x + 0.18, w - 0.09, n - 0.56, 0.105, 0.06, 0.06), 16);
          add(limb(x, w, n, -0.08, 0.17, 0.63, -0.31, 0.27, 0.48, 0.045), 15);
        }
        sink(line(x, w, -0.14, -0.25, 0.1, -0.25, 0.02), 0.04, 15, 0.01);
      }
    }
    // Discs and tassels.
    if (ax > 0.35 && n > 0 && v < 0.35) {
      const p = ax - 0.76, q = v + 0.24, h = n - 0.26 + 0.2 * p;
      add(smax(hypot(p, q) - 0.2, abs(h) - 0.08, 0.04), 12);
      if (h > 0) add(coil(p, q, h - 0.08, 0.18, 2.2, 0.026, 0.3), 12);
      add(egg(ax - 0.5, v + 0.02, n - 0.46, 0.095, 0.12, 0.1), 10);
      add(limb(ax, v, n, 0.51, -0.14, 0.45, 0.53, -0.4, 0.42, 0.075) + 0.014 * sin(v * 48), 11);
      add(egg(ax - 0.54, v + 0.53, n - 0.4, 0.11, 0.155, 0.11), 10);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: The Tribe #1', step: 0.55 });

// --- PrimeCaps: NPR -------------------------------------------------------------------------------------------------------
// A gas mask cast into a clear key, right under its sloping top: goggles pinched at the nose, a round valve below them with a
// triangle in it, and a ribbed filter on each cheek. The block behind it is colored; of the clear resin only the edges show.

const nprLens = [0.075, 0.1, 0.09, 0.24, 0.28, 0.31, 0.5, 0.25, 0.57, 0.06, 0.48, -0.09, 0.32, -0.12, 0.17, -0.03];
const NPR_C = cos(0.3), NPR_S = sin(0.3);

model('fffa222a', 'PrimeCaps', 'NPR', 'body glass mask tab rim lens drum filter valve spout iris', { glass: 'body', tab: 'mask', rim: 'mask', drum: 'rim', filter: 'drum', valve: 'drum', spout: 'valve', iris: 'lens' }, (x, y, z) => {
  const ax = abs(x), t = clamp(z / 1.2), Y = y - 0.03 * t, w = 1 - 0.23 * t, v = y * NPR_C + (z - 1.14) * NPR_S, n = (z - 1.14) * NPR_C - y * NPR_S;
  const wall = rect(x, Y, w, w, 0.13) * 0.96, shell = max(wall, n, -z);
  if (shell > 0.4) return shell - 0.1;
  begin();
  // The colored block, the mask sunk in the clear resin on top of it, and the edges of that resin.
  add(max(smax(wall + 0.02, n + 0.3, 0.04), -z), 0);
  add(hypot(wall + 0.03, n + 0.015) - 0.027, 1);
  add(max(hypot(ax - w + 0.075, abs(Y) - w + 0.075) - 0.032, n, 0.12 - z), 1);
  if (n > -0.45) {
    const h = n + 0.36;
    add(smax(egg(x, v - 0.02, h + 0.1, 0.98, 1.0, 0.42), rect(ax, v + 0.01, 0.68, 0.67, 0.2), 0.08), 2);
    if (h > 0 && v > 0.4) for (const a of [-0.2, 0.22]) add(limb(x, v, h, a, 0.56, 0.24, a, 0.64, 0.2, 0.045), 3);
    if (h > 0.05) {
      // Goggles over a long nose.
      melt(tube(ax, v, h, [0, 0.26, 0.24, 0.08, 0, 0.05, 0.3, 0.12, 0, -0.2, 0.28, 0.2]), 0.08, 2);
      const l = poly(ax, v - 0.17, nprLens) - 0.015;
      carve(max(l, 0.16 - h), 0.02, 5);
      if (l < 0) { paint(l, 5); paint(disc((ax - 0.33) * 0.97 - (v - 0.27) * 0.25, (v - 0.27) * 0.97 + (ax - 0.33) * 0.25, 0.13, 0.055), 10); }
      add(smax(abs(l - 0.015) - 0.04, abs(h - 0.25 + 0.22 * ax * ax) - 0.1, 0.05) * 0.9, 4);
      // Valve and spout.
      const a = v + 0.27, r = hypot(x, a);
      add(smax(r - 0.19, abs(h - 0.38) - 0.09, 0.05), 8);
      if (h > 0.4) { carve(max(r - 0.135, 0.42 - h), 0.02, 9); add(smax(abs(max(ax * 0.866 + a * 0.5, -a) - 0.055) - 0.026, abs(h - 0.42) - 0.05, 0.02), 8); }
      add(box(x, v + 0.53, h - 0.24, 0.065, 0.09, 0.08, 0.03), 9);
    }
    if (v < 0.2) {
      // Filters, turned outwards.
      const p = ax - 0.5, q = v + 0.33, m = h - 0.2, s = 0.42 * p - 0.1 * q + 0.9 * m, a = 0.9 * p - 0.42 * m, r = hypot(a, q);
      add(smax(r - 0.28, abs(s) - 0.12, 0.05), 6);
      if (s > 0.03) add(smax(r - 0.2, abs(s) - 0.145 - 0.016 * sin(atan2(q, a) * 8), 0.03), 7);
    }
  }
  return dist();
}, { step: 0.65, defaults: { lens: '#2a2c30' } });

// --- PrimeCaps: Klacken v1 -----------------------------------------------------------------------------------------------
// The first octopus: a big wrinkled dome of a head at the back, ringed eyes on two bumps, a pitted snout, two arms wound into
// spirals at the near corner, one curled up on the other side and one lying back along the edge, all on a plain square foot.

const KLACKEN1_HOOK = [-0.3, -0.62, 0.84, 0.17, -0.52, -0.82, 0.7, 0.16, -0.86, -0.84, 0.66, 0.15, -1.03, -0.62, 0.8, 0.135, -0.98, -0.48, 1.0, 0.115, -0.82, -0.52, 1.08, 0.09, -0.74, -0.62, 1.0, 0.06];
const KLACKEN1_BACK = [0.5, 0.0, 0.94, 0.18, 0.8, 0.2, 0.9, 0.16, 0.99, 0.46, 0.76, 0.14, 1.04, 0.74, 0.58, 0.11];
const KLACKEN1_LEFT = [-0.5, 0.0, 0.86, 0.18, -0.84, 0.1, 0.76, 0.16, -0.96, 0.4, 0.68, 0.14, -0.8, 0.8, 0.66, 0.12, -0.2, 0.92, 0.64, 0.12, 0.5, 0.88, 0.64, 0.12];
/** Melts an arm in, worked out only near the ball a, b, c, R that holds it. */
const klacken1Arm = (x, y, z, p, k, a, b, c, R) => { if (ball(x - a, y - b, z - c, R) < dist() + k) melt(tube(x, y, z, p), k, 0); };
const KLACKEN1_SPOTS = [[0.44, 0.3, 1.5, 0.14], [0.56, 0.66, 1.3, 0.15], [0.12, 0.5, 1.66, 0.13], [0.3, 0.86, 1.42, 0.12], [-0.34, 0.4, 1.56, 0.14], [-0.56, 0.72, 1.3, 0.13], [0.92, 0.36, 0.98, 0.11], [0.6, -0.2, 1.0, 0.1]];

model('79ab6c6', 'PrimeCaps', 'Klacken v1', 'body base eye pupil spot moss cup', { base: 'body', eye: 'body', pupil: 'body', spot: 'body', moss: 'body', cup: 'body' }, (x, y, z) => {
  const ax = abs(x), far = max(ax - 1.24, abs(y) - 1.24, z - 1.8);
  if (far > 0.1) return far;
  begin();
  add(cap(x, y, z, 0.8, 0.05, 0, 0.62), 1);
  if (z > 0.3) {
    add(smax(egg(x, y, z - 0.68, 0.86, 0.86, 0.26), 0.52 - z, 0.06), 0);
    melt(egg(x, y - 0.34, z - 1.14, 0.7, 0.7, 0.58), 0.05, 0);
    if (dist() < 0.04 && y > -0.1 && z > 0.9) swell(0.009 * sin(48 * (atan2(x, z - 0.7) + 0.4 * noise(x * 3, y * 3, z * 3, 3))));
    // Snout: a slope of pitted skin from between the eyes down to the arms.
    melt(limb(x, y, z, 0, -0.26, 1.24, 0, -0.66, 0.86, 0.38, 0.28), 0.1, 0);
    if (dist() < 0.05 && y < -0.3) { const w = noise(x * 12, y * 12, z * 12, 6); if (w < 0.34) swell(-0.1 * (0.34 - w)); }
    // Arms.
    klacken1Arm(x, y, z, KLACKEN1_LEFT, 0.05, -0.25, 0.46, 0.74, 1.05);
    klacken1Arm(x, y, z, KLACKEN1_HOOK, 0.03, -0.72, -0.7, 0.86, 0.58);
    klacken1Arm(x, y, z, KLACKEN1_BACK, 0.04, 0.8, 0.36, 0.78, 0.66);
    if (x > -0.2 && z < 1.4) {
      const cx = x - 0.4, cy = y + 0.78, cz = z - 0.8, out = -cy * 0.95 + cx * 0.3, p = cx * 0.95 + cy * 0.3, q = cz * 0.8 - out * 0.6, m = out * 0.8 + cz * 0.6;
      if (hypot(cx, cy, cz) - 0.6 < dist()) add(coil(p, q, m - 0.12, 0.34, 1.35, 0.115, 0.45), 0);
      const ex = x - 0.86, ey = y + 0.18, ez = z - 0.88, o = ex * 0.85 - ey * 0.5, a = ex * 0.5 + ey * 0.85, b = ez * 0.8 - o * 0.6, c = o * 0.8 + ez * 0.6;
      if (hypot(ex, ey, ez) - 0.56 < dist()) add(coil(a, b, c - 0.06, 0.32, 1.3, 0.11, 0.6), 0);
      if (dist() < 0.05 && z < 0.8) { const w = noise(x * 15, y * 15, z * 15, 2); if (w > 0.6) { swell(0.1 * (w - 0.6)); if (z < 0.74) paint(-1, 6); } }
    }
    // Eyes: a bump, a ring, a ball in the ring.
    const f = ball(ax - 0.36, y + 0.36, z - 1.4, 0.24), r = hypot(ax - 0.46, y + 0.54, z - 1.52);
    melt(f, 0.08, 0);
    if (r < 0.35) {
      melt(max(abs(r - 0.2) - 0.04, f - 0.06), 0.02, 0);
      add(max(r - 0.165, f - 0.03), 2);
      if (material() === 2) paint(r - 0.09, 3);
    }
    if (dist() < 0.05 && material() === 0) for (const [a, b, c, q] of KLACKEN1_SPOTS) { const s = ball(x - a, y - b, z - c, q) + 0.06 * (noise(x * 8, y * 8, z * 8, 4) - 0.5); if (s < 0.05) { paint(-1, s < 0 ? 4 : 5); break; } }
  }
  return dist();
}, { step: 0.68 });
