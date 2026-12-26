// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models28.js to models37.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, cap, scales, tube,
} from '../../render/sdf.js';
import { every, square, hood, paw, thorns, strands, tri, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models30.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, exp, round, floor, sqrt, sign, PI } = Math;

// --- Nightcaps: Grim Cloves ------------------------------------------------------------------------------
// A head of garlic in clear resin with a skull sealed inside it: wide eyes, a small nose and a row of teeth
// showing through the cloves. The bulb leans back a little so that the face can be seen.

const CLOVE_C = cos(0.36), CLOVE_S = sin(0.36);

model('b968954e', 'Nightcaps', 'Grim Cloves', 'body skull eye gap low neck glint', { skull: 'body', eye: 'gap', low: 'body', neck: 'body', glint: 'eye' }, (x, y, z) => {
  const Y = (y + 0.02) * CLOVE_C - (z - 0.4) * CLOVE_S, u = 0.4 + (z - 0.4) * CLOVE_C + (y + 0.02) * CLOVE_S;
  const a = atan2(Y, x), r = hypot(x, Y);
  begin();
  const lobe = abs(cos(a * 3.5)), bump = 1 - lobe ** 0.6;
  const w = u < 0.46 ? 1 - 0.62 * (0.46 - u) ** 2 : 0.3 + 0.7 * (0.5 + 0.5 * cos(PI * clamp((u - 0.46) / 0.98))), up = clamp((u - 0.5) / 0.9);
  add(smax((r - w * (1 - (0.13 + 0.2 * up) * bump * clamp(r * 3 - 0.2))) * 0.62, (u - 1.72 + 0.26 * bump) * 0.6, 0.1), 0);
  if (u > 1.2) carve(egg(x, Y, u - 1.76, 0.13, 0.13, 0.26), 0.08);
  if (dist() < 0.06) {
    if (u > 1.2 - 0.1 * lobe) paint(-1, 5);
    else if (Y < 0.1) {
      const ax = abs(x), jaw = max(ax - 0.52 - 0.3 * smooth(0.3, 0.75, u), 0.22 - u);
      if (u < 0.32) paint(-1, 4);
      paint(max(jaw, ax - 0.86), 1);
      // The eyes follow the curve of the bulb.
      const s = ax / max(r, 0.3);
      paint(disc(s - 0.45, u - 0.86, 0.26, 0.2), 2);
      paint(disc(s - 0.43, u - 0.84, 0.1, 0.08), 6);
      paint(poly(ax, u, [0, 0.76, 0.11, 0.57, 0.05, 0.53, 0, 0.57]), 3);
      // Gaps between the upper teeth, open at the bottom.
      if (ax < 0.5) paint(max(abs(abs(every(x, 6, 0.17)) - 0.085) - 0.022, u - 0.45, 0.22 - u), 3);
      paint(max(abs(ax - 0.68) - 0.07 - 0.4 * (0.52 - u), abs(u - 0.42) - 0.13), 3);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { gap: '#1b1a20' } });

// --- Nightcaps: Eggface v1 -------------------------------------------------------------------------------
// The first Eggface: a plain, crisp key whose whole square top is the face, in high relief: almond eyes under
// brows that run into a long nose, full cheeks and a broad smile, the chin fading out just short of the front edge.

const v1bump = (x, y, a, b) => exp(-((x / a) ** 2) - (y / b) ** 2);
const V1_UPPER = [0, 0.03, 0.12, 0.034, 0.1, 0.045, 0.11, 0.036, 0.39, 0.085, 0.05, 0.02], V1_LOWER = [0, -0.085, 0.11, 0.062, 0.15, -0.068, 0.09, 0.055, 0.36, 0.05, 0.045, 0.02];
model('9b0940bf', 'Nightcaps', 'Eggface v1', 'body face eye', { face: 'body', eye: 'face' }, (x, y, z) => {
  const key = cap(x, y, z, 0.66, 0.04, 0, 1.3);
  begin();
  if (z < 0.7 || key > 0.4) { add(smax(key, (z - 1.03) * 0.8, 0.09), 0); return dist(); }
  const ax = abs(x), u = ax - 0.36, e = y - 0.2 + 0.1 * u, w = y + 0.31 - 0.03 * x;
  const lens = smax(hypot(u, e + 0.17), hypot(u, e - 0.17), 0.03) - 0.262, arch = disc(u, e + 0.03, 0.3, 0.25);
  const top = 1.03 - 0.14 * v1bump(u, e - 0.02, 0.25, 0.15) + 0.07 * v1bump(arch, 0, 0.07, 1) * smooth(0, 0.16, e) + 0.03 * v1bump(lens - 0.035, 0, 0.03, 1)
    + 0.08 * v1bump(ax - 0.47, y + 0.1, 0.17, 0.14) + 0.08 * v1bump(x, w, 0.32, 0.15) + 0.07 * v1bump(x, y + 0.6, 0.26, 0.09) - 0.07 * v1bump(ax - 0.43, w - 0.07, 0.05, 0.06) + 0.03 * v1bump(x, y - 0.66, 0.5, 0.14);
  add(smax(key, (z - top) * 0.8, 0.09), 0);
  paint(0.9 - z, 1);
  const h = z - 1.03;
  add(smax(lens, (h + u * u + 2 * e * e) * 0.9, 0.03), 2);
  melt(limb(x, y, h, 0, 0.44, 0.02, 0, 0.02, 0.2, 0.07, 0.105), 0.09, 1);
  melt(egg(ax - 0.11, y - 0.02, h - 0.08, 0.08, 0.07, 0.08), 0.04, 1);
  melt(tube(ax, w, h, V1_UPPER), 0.02, 1);
  melt(tube(ax, w, h, V1_LOWER), 0.02, 1);
  // A small ledge behind the forehead.
  melt(box(x, y - 0.76, z - 0.9, 0.36, 0.08, 0.06, 0.05), 0.05, 0);
  return dist();
}, { step: 0.75 });

// --- Nightcaps: Dreaming Clown Eggface -------------------------------------------------------------------
// The sleeping Eggface with a round red nose stuck on. The relief is soft, and the white face is painted over it
// in a black outline: high brows, lashes that run down in a tear, red lips.

model('f50edd73', 'Nightcaps', 'Dreaming Clown Eggface', 'body nose face ink lip', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * 0.88 + Z * 0.475, n = Z * 0.88 - y * 0.475;
  begin();
  add(smax(cap(x, y, z, 0.76, 0.2, 0, 1.24), n - 0.42, 0.24), 0);
  if (n > 0) {
    const p = v - 0.06;
    melt(egg(x, p, n - 0.3, 0.72, 0.78, 0.27), 0.08, 0);
    carve(egg(ax - 0.31, p - 0.2, n - 0.68, 0.28, 0.16, 0.13), 0.08, 0);
    melt(egg(ax - 0.31, p - 0.17, n - 0.48, 0.21, 0.14, 0.12), 0.04, 0);
    melt(limb(ax, p, n, 0.08, 0.36, 0.54, 0.5, 0.37, 0.46, 0.04, 0.03), 0.08, 0);
    melt(limb(x, p, n, 0, 0.3, 0.55, 0, 0.0, 0.6, 0.04, 0.06), 0.09, 0);
    melt(egg(x, p + 0.29, n - 0.56, 0.24, 0.05, 0.06), 0.03, 0);
    melt(egg(x, p + 0.38, n - 0.53, 0.19, 0.055, 0.07), 0.03, 0);
    // The greasepaint: a white face in a black outline, high brows, lashes with a tear below, red lips.
    const f = rect(x, p - 0.02, 0.66, 0.74, 0.42), e = ax - 0.31;
    paint(f - 0.06, 3);
    paint(f, 2);
    paint(min(line(ax, p, 0.14, 0.43, 0.3, 0.54, 0.045), line(ax, p, 0.3, 0.54, 0.5, 0.46, 0.04)), 3);
    paint(min(line(ax, p, 0.12, 0.1, 0.31, 0.055, 0.03), line(ax, p, 0.31, 0.055, 0.51, 0.12, 0.03), max(abs(e) - 0.3 * (p + 0.24), p - 0.08)), 3);
    paint(min(disc(x, p + 0.335, 0.25, 0.085), line(ax, p, 0.1, -0.34, 0.33, -0.27, 0.03)), 4);
    paint(line(ax, p, 0, -0.335, 0.3, -0.29, 0.016), 3);
    add(ball(x, p, n - 0.68, 0.175), 1);
  }
  return dist();
}, { step: 0.7, defaults: { nose: '#c8182a', face: '#ebe8e6', ink: '#232127', lip: '#b02c38' } });

// --- Nightcaps: Gelatinous V2 ----------------------------------------------------------------------------
// A cube of jelly with a double hollow in the top and thumb dents in every side.

model('1424d08d', 'Nightcaps', 'Gelatinous V2', 'body dish dent', { dish: 'body', dent: 'dish' }, (x, y, z) => {
  begin();
  const h = 1.28 + 0.05 * sin(x * 2.6 + 0.8) + 0.05 * sin(y * 3 - 0.6);
  // The walls draw in below the rim and spread again at the foot.
  const w = 1 + 0.04 * sin(clamp(z / 1.1) * PI) ** 2;
  add(cap(x * w, y * w, z, 0.88, 0.17, 0, h), 0);
  if (z > 0.7) {
    // Two dips that run together under one soft rim.
    carve(egg(x, y - 0.06, z - 1.42, 0.68, 0.6, 0.34), 0.12, 1);
    carve(egg(x + 0.27, y - 0.02, z - 1.3, 0.34, 0.44, 0.3), 0.16, 1);
    carve(egg(x - 0.3, y - 0.12, z - 1.3, 0.3, 0.38, 0.28), 0.16, 1);
  }
  if (z < 1.15) {
    if (y < -0.4) {
      carve(egg(x + 0.42, y + 1.1, z - 0.42, 0.36, 0.34, 0.34), 0.12, 2);
      carve(egg(x - 0.42, y + 1.04, z - 0.64, 0.32, 0.34, 0.36), 0.12, 2);
    }
    if (x > 0.4) {
      carve(egg(x - 1.06, y + 0.38, z - 0.62, 0.32, 0.32, 0.36), 0.12, 2);
      carve(egg(x - 1.12, y - 0.36, z - 0.42, 0.34, 0.34, 0.34), 0.12, 2);
    }
    if (x < -0.4) {
      carve(egg(x + 1.1, y + 0.3, z - 0.5, 0.33, 0.34, 0.34), 0.12, 2);
      carve(egg(x + 1.06, y - 0.42, z - 0.66, 0.3, 0.32, 0.34), 0.12, 2);
    }
    if (y > 0.4) carve(egg(x - 0.1, y - 1.14, z - 0.55, 0.42, 0.3, 0.33), 0.12, 2);
  }
  return dist();
}, { step: 0.7 });

// --- Nightcaps: Bigu -------------------------------------------------------------------------------------
// An angry pufferfish: one eye wide, one squinting, a mouth like a pipe, and thorns all round the edge.

const BIGU_THORNS = [
  // |x|, v, n of the root, then the way it points, length and radius at the root
  [0.74, 0.72, 0.06, 0.5, 0.8, 0.1, 0.44, 0.19], [0.26, 0.82, 0.08, 0.1, 0.9, 0.12, 0.42, 0.18], [0, 0.58, 0.36, 0, 0.75, 0.6, 0.3, 0.16], [0.46, 0.6, 0.32, 0.12, 0.75, 0.6, 0.28, 0.15],
  [0.8, 0.02, 0.24, 0.9, -0.05, 0.3, 0.3, 0.15], [0.78, -0.4, 0.26, 0.8, -0.4, 0.35, 0.32, 0.15], [0.54, -0.66, 0.34, 0.4, -0.8, 0.45, 0.3, 0.145], [0.18, -0.7, 0.36, 0.1, -0.85, 0.45, 0.3, 0.145],
  [0, -1.02, 0.16, 0, -0.6, 0.7, 0.19, 0.1], [0.36, -0.98, 0.16, 0.1, -0.6, 0.7, 0.19, 0.1],
].map(([a, b, c, p, q, r, l, w]) => { const k = l / hypot(p, q, r); return [a, b, c, a + p * k, b + q * k, c + r * k, w]; });

model('c6689d67', 'Nightcaps', 'Bigu', 'body tip fin eye mouth rim', { tip: 'body', fin: 'body', rim: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.26, 0, 1.3), max(n - 0.4, (v - 0.84) * 0.9), 0.28), 0);
  const far = dist();
  if (far > 0.55) return far - 0.42; // no thorn is longer than that
  if (n > 0.1) {
    melt(egg(x, v + 0.12, n - 0.26, 0.82, 0.76, 0.34), 0.12, 0);
    // The left eye is round, the right one half shut; a heavy brow drops to the middle over both.
    const s = x > 0 ? 1 : 0, p = ax - 0.44, q = v - 0.08 + 0.02 * s;
    carve(egg(p, q, n - 0.72, 0.31, 0.22 - 0.03 * s, 0.22), 0.06, 0);
    add(egg(p, q + 0.01, n - 0.49, 0.26, 0.2 - 0.03 * s, 0.14), 3);
    melt(tube(ax, v, n, [0.05, 0.07, 0.5, 0.08, 0.3, 0.23 - 0.03 * s, 0.55, 0.1, 0.56, 0.37 - 0.07 * s, 0.48, 0.11, 0.78, 0.4 - 0.05 * s, 0.34, 0.08]), 0.12, 0);
    melt(tube(ax, v, n, [0.2, -0.05, 0.54, 0.04, 0.44, -0.14, 0.54, 0.05, 0.7, -0.03, 0.44, 0.04]), 0.06, 0);
    // A short pipe of a mouth.
    melt(hypot(hypot(x, v + 0.34) - 0.105, n - 0.63) - 0.048, 0.05, 5);
    carve(max(hypot(x, v + 0.34) - 0.074, 0.45 - n), 0.01, 4);
  }
  for (const [a, b, c, p, q, r, w] of BIGU_THORNS) {
    const d = limb(ax, v, n, a, b, c, p, q, r, w, 0.02);
    if (d > 0.3) { if (d < dist()) add(d, 0); continue; }
    melt(d, 0.08, 0);
    if (d < 0.03 && (ax - a) * (p - a) + (v - b) * (q - b) + (n - c) * (r - c) > 0.62 * ((p - a) ** 2 + (q - b) ** 2 + (r - c) ** 2)) paint(d - 0.03, 1);
  }
  // Ribbed fins laid back along the sides.
  if (ax > 0.7 && far < 0.15) { const w = 0.03 * cos(atan2(z - 0.5, y + 0.3) * 15); add(smax(disc(y - 0.2, z - 0.7, 0.4, 0.34) - w, abs(ax - 1.0 + 0.1 * z - w) - 0.07, 0.05), 2); }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8e4dc', mouth: '#17151a' } });

// --- Nightcaps: Skeletal Numbskull -----------------------------------------------------------------------
// A squat skull that is the whole key: a long low cranium, two round lenses for eyes and an upper jaw
// that flares out over the front, with no lower jaw at all.

model('a81cc950', 'Nightcaps', 'Skeletal Numbskull', 'body jaw rim lens iris pupil nose', { jaw: 'body', rim: 'body', iris: 'lens', pupil: 'iris' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A low, long cranium as wide as the key; a short waist; the jaw as wide again.
  add(smin(box(x, y - 0.2, z - 0.7, 0.98, 0.78, 0.56, 0.48), egg(x, y - 0.24, z - 0.72, 1.02, 0.84, 0.62), 0.1), 0);
  melt(box(x, y - 0.1, z - 0.24, 0.76, 0.84, 0.26, 0.2), 0.14, 0);
  melt(box(x, y + 0.46, z - 0.42, 0.66, 0.42, 0.36, 0.26), 0.22, 0);
  melt(tube(ax, y, z, [0, -0.86, 0.26, 0.24, 0.5, -0.83, 0.24, 0.24, 0.76, -0.8, 0.16, 0.2]), 0.34, 1);
  melt(box(x, y + 0.84, z - 0.1, 0.92, 0.24, 0.13, 0.1), 0.08, 1);
  // Cheekbones hold the lenses.
  const p = ax - 0.49, q = v - 0.05, e = hypot(p, q);
  melt(egg(p, q, n - 0.36, 0.42, 0.4, 0.4), 0.1, 2);
  if (n > 0 && e < 0.5) {
    carve(hypot(e - 0.33, n - 0.7) - 0.035, 0.03, 2);
    add(egg(p, q, n - 0.55, 0.325, 0.325, 0.27), 3);
    paint(max(e - 0.175, 0.5 - n), 4);
    paint(max(e - 0.08, 0.5 - n), 5);
  }
  if (n > 0) {
    // Small nose hole under a sharp bridge, low between the lenses.
    melt(tube(x, v, n, [0, 0.1, 0.5, 0.08, 0, -0.14, 0.6, 0.09, 0, -0.3, 0.52, 0.12]), 0.08, 0);
    carve(max(poly(ax, v, [0, -0.15, 0.13, -0.38, 0.06, -0.43, 0, -0.37]), 0.36 - n), 0.03, 6);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { lens: '#1a1c22', nose: '#141318' } });

// --- Nightcaps: Witchblank -------------------------------------------------------------------------------
// A clear, sharp-edged blank with a skull set just under the top: jagged sockets, a bright nose, upper teeth only.

const WITCH_SOCKET = [0.1, 0.12, 0.13, 0.27, 0.22, 0.26, 0.3, 0.34, 0.38, 0.28, 0.5, 0.27, 0.48, 0.15, 0.53, 0.06, 0.42, 0.0, 0.34, -0.05, 0.22, 0.0];

model('cf062321', 'Nightcaps', 'Witchblank', 'body edge glass skull eye socket nose', { edge: 'body', glass: 'body', eye: 'skull', nose: 'skull' }, (x, y, z) => {
  const ax = abs(x), q = y - 0.05;
  begin();
  add(cap(x, y, z, 0.73, 0.02, 0, 1.16), 0);
  if (z > 0.7) {
    const t = rect(x, q, 0.71, 0.71, 0.06);
    paint(max(abs(t + 0.01) - 0.035, 1.1 - z), 1);
    carve(max(rect(x, q, 0.665, 0.67, 0.04), 0.86 - z), 0.01, 2);
    if (ax < 0.68 && abs(q) < 0.7) {
      // Cranium, brow, cheekbones and the block of teeth.
      const u = ax / 1.14, s = (q - 0.03) / 1.14;
      add(egg(u, s - 0.2, z - 0.84, 0.565, 0.4, 0.31), 3);
      melt(egg(u, s - 0.36, z - 0.92, 0.44, 0.22, 0.2), 0.08, 3);
      melt(limb(u, s, z, 0.06, 0.24, 1.07, 0.46, 0.3, 1.01, 0.05, 0.06), 0.04, 3);
      melt(limb(u, s, z, 0.24, -0.16, 1.0, 0.48, -0.06, 0.96, 0.09, 0.1), 0.05, 3);
      melt(box(u, s + 0.36, z - 0.92, 0.27, 0.22, 0.14, 0.08), 0.05, 3);
      carve(max(poly(u, s, WITCH_SOCKET), 0.99 - z), 0.02, 5);
      add(egg(u - 0.3, s - 0.12, z - 1.01, 0.12, 0.12, 0.09), 4);
      // The nose hole and its raised edge.
      const o = poly(u, s, [0, 0.12, 0.1, -0.1, 0.04, -0.13, 0, -0.1]);
      add(max(abs(o - 0.02) - 0.03, abs(z - 1.03) - 0.09), 6);
      carve(max(o, 0.88 - z), 0.01, 5);
      carve(max(abs(abs(every(x / 1.14, 5, 0.108)) - 0.054) - 0.015, s + 0.32, 0.9 - z), 0.015, 5);
      carve(max(abs(s + 0.3) - 0.014, u - 0.27, 0.99 - z), 0.02, 5);
    }
  }
  return dist();
}, { step: 0.6, defaults: { socket: '#121116' } });

// --- Nightcaps: Bombking v1 ------------------------------------------------------------------------------
// A crown of spikes over a heavy folded brow, and under it a grin from ear to ear.

model('50e03f84', 'Nightcaps', 'Bombking v1', 'body brow tooth fang maw eye', { brow: 'body', fang: 'tooth', maw: 'body', eye: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.16, 0, 1.3), max(n - 0.42, (v - 0.8) * 0.9), 0.2), 0);
  const far = dist();
  if (far > 0.7) return far - 0.56; // no spike is longer than that
  if (n > 0) {
    // The grin: a wide dark gap that climbs to both corners, a thick lower lip, blunt teeth along it.
    const g = v + 0.45 - 0.46 * x * x;
    carve(max(abs(g) - 0.27 * (1 - 0.5 * ax ** 3), ax - 0.95, 0.2 - n), 0.05, 4);
    melt(tube(ax, v, n, [0, -0.83, 0.38, 0.12, 0.4, -0.75, 0.37, 0.12, 0.72, -0.52, 0.3, 0.11, 0.9, -0.24, 0.2, 0.08]), 0.06, 0);
    const near = round(x / 0.19);
    if (far < 0.4) for (let i = max(-4, near - 1); i <= min(4, near + 1); i++) {
      const a = i * 0.19 + 0.03 * sin(i * 5), b = -0.75 + 0.5 * a * a, k = 1 + 0.12 * sin(i * 4 + 1);
      add(egg(x - a, v - b, n - 0.46 + 0.18 * a * a, 0.068, 0.095 * k, 0.08), 2);
    }
  }
  if (v > -0.45) {
    // The brow hangs over the mouth; a few thick folds run from the spikes down to the middle.
    const b = -0.2 + 0.4 * x * x, up = smooth(b, b + 0.6, v);
    const m = smax(smax(ax - 0.94, b - v, 0.12), smax(n - 0.7 + 0.3 * up + 0.2 * x * x, max(-0.4 - n, v - 0.78), 0.2), 0.14);
    if (m < 0.12) {
      const f = x / (0.36 + 0.6 * smooth(b, 0.8, v)) + 0.1 * sin(v * 5);
      melt(m - 0.045 * cos(f * 9.4) * smooth(0.95, 0.6, ax) * smooth(b - 0.05, b + 0.2, v) - 0.014 * noise(x * 9, v * 9, n * 9, 2), 0.04, 1);
    } else melt(m, 0.04, 1);
    // Four spikes along the top.
    for (const [a, l] of [[-0.8, 1.12], [-0.3, 1.3], [0.27, 1.3], [0.79, 1.14]]) melt(tube(x, v, n, [a * 0.88, 0.46, 0.06, 0.28, a * 0.97, 0.8, 0.02, 0.2, a * 1.1, l, -0.04, 0.03]), 0.12, 1);
    if (material() === 0 && v > b + 0.04) paint(-1, 1);
    if (n > 0) {
      // Mean little eyes in the corners.
      carve(egg(ax - 0.62, v - 0.1 - 0.35 * (ax - 0.62), n - 0.6, 0.2, 0.085, 0.24), 0.04, 4);
      add(egg(ax - 0.6, v - 0.09 - 0.35 * (ax - 0.6), n - 0.43, 0.13, 0.078, 0.08), 5);
    }
  }
  const mid = round(x / 0.19);
  if (n > 0 && far < 0.4) for (let i = max(-4, mid - 1); i <= min(4, mid + 1); i++) {
    const a = i * 0.19 + 0.02 * sin(i * 7), b = -0.2 + 0.4 * a * a, k = i & 1 ? 1 : 0.8;
    add(limb(x, v, n, a, b + 0.04, 0.58 - 0.22 * a * a, a * 0.98, b - 0.17 * k, 0.58 - 0.2 * a * a, 0.072, 0.012), 3);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8e0c8' } });

// --- Resin Party: Birdman --------------------------------------------------------------------------------
// A stone head from Easter Island laid back on a low key: arched brow, long nose, mouth right on the front edge.

model('c2c2fed7', 'Resin Party', 'Birdman', 'body', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.76, 0.1, 0, 1.3), max(n - 0.24, (v - 0.86 + 0.46 * x * x) * 0.8), 0.14), 0);
  if (n > -0.1) {
    // One bow of brow from temple to temple, standing well out over the eyes.
    melt(smax(max(v - 0.8 + 0.46 * x * x, 0.3 - 0.3 * x * x - v), max(ax - 0.76, n - 0.46 + 0.3 * x * x), 0.16), 0.05, 0);
    carve(egg(ax - 0.43, v - 0.06, n - 0.38, 0.29, 0.23, 0.24), 0.08, 0);
    // The nose is a long wedge, narrow under the brow and wide at the nostrils.
    melt(tube(x, v, n, [0, 0.4, 0.36, 0.13, 0, 0.0, 0.42, 0.13, 0, -0.36, 0.5, 0.17]), 0.05, 0);
    melt(egg(ax - 0.19, v + 0.4, n - 0.38, 0.14, 0.12, 0.15), 0.04, 0);
    carve(egg(ax - 0.11, v + 0.54, n - 0.48, 0.07, 0.05, 0.08), 0.03, 0);
    // Pursed lips on the very edge.
    melt(tube(ax, v, n, [0, -0.7, 0.3, 0.07, 0.3, -0.7, 0.27, 0.06, 0.46, -0.74, 0.22, 0.04]), 0.04, 0);
    melt(tube(ax, v, n, [0, -0.87, 0.25, 0.07, 0.3, -0.86, 0.22, 0.06, 0.46, -0.82, 0.2, 0.04]), 0.04, 0);
  }
  if (dist() < 0.05) swell(0.026 * (noise(x * 15, y * 15, z * 15, 3) - 0.5));
  return dist();
}, { step: 0.6 });

// --- Resin Party: Marturin (the turtle) ------------------------------------------------------------------
// The old turtle: a wrinkled block of a head, deep eyes set wide, slits between them and a sour mouth.

model('59d00182', 'Resin Party', 'Marturin (the turtle)', 'body eye groove shell', { groove: 'body', shell: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.2, 0, 1.36), n - 0.44, 0.24), 0);
  if (n > 0) {
    // A snout that starts narrow between the eyes and ends in a broad beak.
    melt(tube(x, v, n, [0, 0.7, 0.36, 0.2, 0, 0.3, 0.46, 0.15, 0, -0.06, 0.54, 0.19, 0, -0.2, 0.5, 0.22]), 0.12, 0);
    melt(tube(ax, v, n, [0.16, 0.66, 0.42, 0.08, 0.46, 0.66, 0.44, 0.08, 0.78, 0.44, 0.32, 0.06]), 0.1, 0);
    // Cheeks sag under the eyes.
    melt(tube(ax, v, n, [0.3, 0.08, 0.44, 0.07, 0.52, 0.01, 0.44, 0.09, 0.78, 0.12, 0.32, 0.06]), 0.08, 0);
    // Deep eyes that droop to the outside, with creases fanning out below and beside them.
    const p = ax - 0.5, q = v - 0.36 + 0.25 * p, e = hypot(p * 0.85, q * 1.1), a = atan2(q, p);
    if (e < 0.46 && dist() < 0.12) swell(0.035 * sin(a * 11 + 2 * noise(ax * 6, v * 6, 1, 4)) * smooth(0.2, 0.27, e) * smooth(0.46, 0.34, e) * smooth(1.9, 1.2, abs(a + 0.4)));
    carve(egg(p, q, n - 0.62, 0.255, 0.2, 0.36), 0.05, 2);
    add(ball(p + 0.02, q, n - 0.36, 0.145), 1);
    // Slits up the forehead.
    sink(line(ax, v, 0.17, 0.5, 0.23, 0.92, 0.055), 0.13, 2, 0.05);
    sink(line(x, v, 0, 0.56, 0, 0.96, 0.05), 0.12, 2, 0.05);
    // The beak: a pleated upper lip meets a heavy lower one in a frown.
    if (ax < 0.8) {
      const m = v + 0.33 + 0.36 * x * x;
      melt(max(hypot(m - 0.09, n - 0.44 + 0.2 * x * x) - 0.1 - 0.02 * sin(x * 38) * smooth(0.1, 0.2, ax) * smooth(0.66, 0.5, ax), ax - 0.72), 0.1, 0);
      melt(max(hypot(m + 0.15, n - 0.42 + 0.22 * x * x) - 0.14, ax - 0.7), 0.1, 0);
      carve(max(hypot(m, n - 0.62 + 0.2 * x * x) - 0.085, ax - 0.72), 0.03, 2);
      carve(egg(x, v + 0.23, n - 0.68, 0.06, 0.07, 0.12), 0.02, 2);
    }
  }
  // A collar of diamonds round the back of the head.
  if (ax > 0.7 && dist() < 0.06) {
    const u = z * 0.8 + y * 0.6, w = y * 0.8 - z * 0.6;
    if (w > 0.02 && w < 0.12) swell(0.035);
    if (w > 0.16) { paint(-1, 3); swell(0.06 * min(abs(sin((u + w) * 8)), abs(sin((u - w) * 8)))); }
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#17151a' } });

// --- Resin Party: Gripsters --------------------------------------------------------------------------
// A plain low key covered all over in the grit of skateboard grip tape.

model('233ae628', 'Resin Party', 'Gripsters', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y - 0.07 * z, z, 0.6, 0.02, 0.1, 0.98), 0);
  if (dist() < 0.05) swell(0.032 * (noise(x * 13, y * 13, z * 13, 4) - 0.5) + 0.036 * (noise(x * 24, y * 24, z * 24, 9) - 0.5));
  return dist();
}, { step: 0.6 });

// --- Resin Party: Wilson v1 ---------------------------------------------------------------------------
// The volleyball from the desert island: a handprint of a face, pressed on a low key wrapped in folded layers.

const wilsonFingers = [[-0.47, 0.42, -0.45, 0.84, 0.115], [-0.18, 0.48, -0.15, 0.92, 0.12], [0.1, 0.46, 0.16, 0.9, 0.12], [0.32, 0.36, 0.55, 0.74, 0.115]];

model('6adcb3c6', 'Resin Party', 'Wilson v1', 'body hand eye mouth', { hand: 'body', eye: 'hand', mouth: 'hand' }, (x, y, z) => {
  const Z = z - 0.6, n = Z * C - y * S;
  let v = y * C + Z * S;
  begin();
  // Three layers, each stepped back from the one below.
  add(cap(x, y, z, 0.88, 0.1, 0, 0.36), 0);
  melt(smax(cap(x * 1.05, y * 1.05 - 0.02, z, 0.88, 0.12, 0, 0.74), n - 0.36, 0.14), 0.015, 0);
  melt(smax(cap(x * 1.13, y * 1.13 - 0.06, z, 0.88, 0.14, 0, 0.98), n - 0.41, 0.16), 0.015, 0);
  if (dist() < 0.06 && z < 0.42) { let d = 9; for (const a of [-0.62, -0.22, 0.2, 0.62]) d = min(d, abs(x - a * (1.12 - 0.3 * z)), abs(y - a * (1.12 - 0.3 * z))); carve(max(d - 0.022, -dist() - 0.05), 0.04, 0); }
  if (n > 0.16) {
    const u = (x + 0.03) / 1.14; v = (v + 0.1) / 1.03;
    let d = smin(rect(u + 0.02, v + 0.16, 0.6, 0.44, 0.34), rect(u + 0.04, v - 0.2, 0.52, 0.3, 0.16), 0.1);
    for (const [a, b, c, e, r] of wilsonFingers) d = smin(d, line(u, v, a, b, c, e, r), 0.05);
    add(smax(d, n - 0.52, 0.12), 1);
    if (n > 0.26) {
      // Curled eyes, a hole for the nose and a slit for the mouth, over a cracked jaw.
      for (const [a, s] of [[-0.25, 1], [0.25, -1]]) {
        const p = (u - a) * s, q = v - 0.18, t = atan2(q, p);
        sink(max(abs(hypot(p, q) - 0.155) - 0.042, (0.55 - abs(t + 0.35)) * 0.15), 0.05, 2);
        sink(line(p, q, 0.08, 0.12, 0.0, 0.0, 0.03), 0.05, 2);
      }
      sink(disc(u - 0.0, v + 0.14, 0.05), 0.1, 1);
      sink(line(u, v, -0.24, -0.34, 0.2, -0.3, 0.055), 0.08, 3);
      sink(min(line(u, v, -0.54, -0.33, -0.36, -0.42, 0.018), line(u, v, 0.34, -0.38, 0.5, -0.34, 0.018), line(u, v, -0.54, 0.1, -0.44, 0.16, 0.018), line(u, v, 0.44, 0.14, 0.5, 0.1, 0.018)), 0.06, 1);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Resin Party: Nope. -------------------------------------------------------------------------------
// A plain key that says no, in typewriter letters on its front.

const NOPE_LINES = [
  // n, o, p, e and the full stop: x and height of each stroke.
  [-0.56, 0.62, -0.46, 0.62, -0.46, 0.36], [-0.56, 0.36, -0.37, 0.36], [-0.46, 0.56, -0.36, 0.63, -0.27, 0.58, -0.27, 0.36], [-0.32, 0.36, -0.19, 0.36],
  [-0.02, 0.63, -0.11, 0.57, -0.11, 0.42, -0.02, 0.35, 0.07, 0.42, 0.07, 0.57, -0.02, 0.63],
  [0.14, 0.62, 0.22, 0.62, 0.22, 0.2], [0.14, 0.2, 0.31, 0.2], [0.22, 0.57, 0.32, 0.63, 0.41, 0.56, 0.41, 0.43, 0.32, 0.36, 0.22, 0.42],
  [0.51, 0.5, 0.71, 0.5, 0.7, 0.58, 0.61, 0.63, 0.52, 0.57, 0.51, 0.43, 0.6, 0.35, 0.71, 0.39],
];
const nopeText = (x, z) => { let d = hypot(x - 0.83, z - 0.37) - 0.045; for (const p of NOPE_LINES) for (let i = 2; i < p.length; i += 2) d = min(d, line(x, z, p[i - 2], p[i - 1], p[i], p[i + 1], 0.028)); return d; };

model('ab6fbe8b', 'Resin Party', 'Nope.', 'body ink', { ink: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y - 0.06 * z, z, 0.6, 0.03, 0.08, 1.0), 0);
  if (y < -0.5 && dist() < 0.1) sink(nopeText((x + 0.06) * 1.12, (z - 0.42) * 1.05 + 0.42), 0.03, 1, 0.01);
  return dist();
}, { step: 0.7 });

/// --- Resin Party: Scoops ------------------------------------------------------------------------------
// A key with a scoop out of the top that deepens towards the back, like a tub of ice cream: a level lip in
// front, the corners behind left standing. In soft layers of color.

model('3aa2b49c', 'Resin Party', 'Scoops', 'body rim scoop edge', { rim: 'body', scoop: 'body', edge: 'rim' }, (x, y, z) => {
  begin();
  const t = clamp(z / 1.1), w = 1 - 0.28 * t, qx = abs(x) - w + 0.14, qy = abs(y - 0.05 * t) - w + 0.14;
  const side = (hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - 0.14) * 0.94;
  const dip = 1 - min(1, (x * x) / 0.52), roof = z - 1.05 - 0.1 * y + (0.17 + 0.17 * y) * dip * (2 - dip) + 0.05 * (1 - min(1, (y * y) / 0.46));
  add(smax(smax(side, roof * 0.85, 0.09), -z, 0.04), 0);
  if (z > 0.4) {
    const soft = 0.05 * (noise(x * 5, y * 5, z * 5, 3) - 0.5);
    paint(-1, 1);
    // The scoop shows in the hollow, open at the back, with a softer edge around it.
    if (z > 0.7) { const d = disc(x / (1 + 0.3 * max(0, y)), min(0, y - 0.2), 0.4, 0.52) + soft; paint(d - 0.07, 3); paint(d, 2); }
  }
  return dist();
}, { step: 0.7 });

// --- Resin Party: Podling ------------------------------------------------------------------------------
// A soft square block of a creature: small deep-set eyes, two pinprick nostrils and a wide, faintly smiling mouth.

model('3783d657', 'Resin Party', 'Podling', 'body eye lip gap', { eye: 'body', lip: 'body', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.4, 1.2, 0.34, 0.3), 0);
  if (n > 0) {
    // A broad muzzle that runs up between the eyes to the brow.
    melt(egg(x, v + 0.12, n - 0.26, 0.62, 0.34, 0.26), 0.2, 0);
    melt(limb(x, v, n, 0, 0.0, 0.3, 0, 0.6, 0.26, 0.2, 0.16), 0.2, 0);
    melt(egg(ax - 0.34, v - 0.66, n - 0.14, 0.36, 0.18, 0.2), 0.25, 0);
    const p = (ax - 0.38) * 0.94 - (v - 0.36) * 0.34, q = (v - 0.36) * 0.94 + (ax - 0.38) * 0.34;
    carve(egg(p + 0.02, q, n - 0.5, 0.25, 0.155, 0.27), 0.12, 0);
    carve(egg(p + 0.05, q - 0.01, n - 0.42, 0.14, 0.1, 0.2), 0.05, 3);
    add(egg(p, q, n - 0.27, 0.12, 0.105, 0.12), 1);
    // The lower lid.
    melt(tube(ax, v, n, [0.24, 0.25, 0.32, 0.04, 0.4, 0.23, 0.33, 0.045, 0.6, 0.33, 0.28, 0.04]), 0.08, 0);
    sink(disc(ax - 0.12, v + 0.07, 0.042), 0.08, 3);
    const m = v + 0.33 - 0.12 * x * x;
    sink(max(abs(m) - 0.045 * (1.15 - ax / 0.66), ax - 0.66), 0.09, 3);
    melt(egg(x, v + 0.41, n - 0.42, 0.36, 0.075, 0.1), 0.04, 2);
  }
  return dist();
}, { step: 0.6 });

// --- Resin Party: Puffkey -------------------------------------------------------------------------------
// A key quilted all over like a down jacket: two by three pads on top, five rows of them down the sides.

const puffkeyX = (x) => min(abs(x), 0.03 + 1.6 * abs(abs(x) - 0.74));
const puffkeyY = (y) => min(abs(abs(y - 0.02) - 0.22), 0.03 + 1.6 * abs(abs(y - 0.02) - 0.74));
const puffkeyZ = (z) => abs(z - 0.23 * clamp(round(z / 0.23), 1, 4));

model('9acc7468', 'Resin Party', 'Puffkey', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.62, 0.04, 0.02, 1.04) + 0.07, 0);
  if (dist() < 0.14) {
    const top = z > 0.95, a = abs(x) - (1 - 0.37 * z), b = abs(y) - (1 - 0.37 * z);
    const side = a > b, d1 = !top && side ? puffkeyY(y) : puffkeyX(x);
    const d2 = top ? puffkeyY(y) : puffkeyZ(z), e = min(d1, d2), corner = top ? 1 : smooth(0, 0.07, abs(a - b));
    swell(0.085 * sqrt(clamp(e / 0.11)) * (0.6 + 0.4 * corner));
  }
  return dist();
}, { step: 0.6 });

// --- Nubbinator: Scully ---------------------------------------------------------------------------------
// A cartoon skull in thick lines, goggling out of big hollow sockets, on the slope of a tall key.

const SCULLY_HEAD = [-0.62, 0.8, -0.4, 0.74, 0.0, 0.7, 0.4, 0.78, 0.63, 0.77, 0.63, 0.6, 0.58, 0.24, 0.48, 0.0, 0.53, -0.12, 0.5, -0.36, 0.26, -0.45, -0.28, -0.45, -0.46, -0.36, -0.51, -0.14, -0.45, 0.0, -0.6, 0.18, -0.58, 0.5];
const SCULLY_LEFT = [-0.55, 0.7, -0.14, 0.64, -0.13, 0.44, -0.34, 0.14, -0.52, 0.2];
const SCULLY_RIGHT = [0.18, 0.62, 0.58, 0.68, 0.52, 0.18, 0.34, 0.16, 0.2, 0.36];
const SCULLY_MOUTH = [-0.42, -0.02, -0.12, 0.08, 0.2, 0.04, 0.46, -0.04, 0.46, -0.32, 0.2, -0.38, -0.3, -0.38, -0.44, -0.28];

model('bbb4c645', 'Nubbinator', 'Scully', 'body skull eye socket gap', { skull: 'body', eye: 'skull', socket: 'body', gap: 'skull' }, (x, y, z) => {
  const Z = z - 0.6, n = Z * C - y * S;
  let v = y * C + Z * S;
  begin();
  add(smax(wedge(x, y, z, 0.6, 0.05, 1.6, 0.3, 0.06), z - 1.36, 0.08), 0);
  if (n > 0) {
    x /= 1.17; v = (v - 0.0) / 1.14;
    const head = poly(x, v, SCULLY_HEAD) - 0.08, l = poly(x, v, SCULLY_LEFT), r = poly(x, v, SCULLY_RIGHT), mo = poly(x, v, SCULLY_MOUTH) + 0.01;
    const nose = poly(x, v, [0.03, 0.38, 0.13, 0.19, -0.07, 0.19]);
    paint(max(min(l, r) - 0.03, 0.2 - n), 3);
    add(smax(smax(max(head, -l, -r, -mo, -nose), n - 0.52, 0.24), 0.1 - n, 0.06), 1);
    add(smax(max(min(mo, nose) - 0.02, n - 0.36), 0.1 - n, 0.03), 4);
    add(egg(x + 0.36, v - 0.44, n - 0.4, 0.17, 0.19, 0.17), 2);
    add(egg(x - 0.4, v - 0.42, n - 0.4, 0.15, 0.16, 0.16), 2);
    // Four crooked teeth: two hang down, two broad ones stick up.
    melt(limb(x, v, n, -0.06, 0.02, 0.44, 0.02, -0.13, 0.46, 0.08, 0.085), 0.02, 1);
    melt(limb(x, v, n, 0.26, 0.0, 0.42, 0.26, -0.07, 0.42, 0.08, 0.07), 0.02, 1);
    melt(egg(x + 0.23, v + 0.25, n - 0.42, 0.18, 0.11, 0.12), 0.02, 1);
    melt(egg(x - 0.25, v + 0.25, n - 0.42, 0.2, 0.1, 0.12), 0.02, 1);
  }
  return dist();
}, { step: 0.7 });

// --- Nubbinator: Andre the Fly ----------------------------------------------------------------------------
// A fly's face as wide as the key: two pitted bug eyes under heavy folds, and a gaping mouth with long hanging fangs.

model('1dcb92', 'Nubbinator', 'Andre the Fly', 'body eye tooth palp gap', { eye: 'body', tooth: 'body', palp: 'body', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.24, 1.3, 0.34, 0.2), 0);
  if (n > -0.2) {
    // Two humps with a dip between them, and folds curling round the eyes.
    melt(egg(ax - 0.46, v - 0.56, n - 0.08, 0.42, 0.42, 0.34), 0.12, 0);
    const er = hypot(ax - 0.48, v - 0.42), out = smooth(0.3, 0.72, ax);
    melt(hypot(er - 0.36, n - 0.35, max(0, 0.12 + 0.36 * out - v)) - 0.075, 0.05, 0);
    melt(hypot(er - 0.51, n - 0.24, max(0, 0.34 + 0.4 * out - v)) - 0.08, 0.08, 0);
    carve(limb(x, v, n, 0, 1.1, 0.3, 0, 0.62, 0.42, 0.13, 0.03), 0.1, 0);
    carve(egg(ax - 0.48, v - 0.42, n - 0.62, 0.31, 0.31, 0.24), 0.05, 0);
    add(ball(ax - 0.48, v - 0.42, n - 0.34, 0.275), 1);
    if (material() === 1 && dist() < 0.05) {
      const p = ax - 0.48, q = v - 0.42, a = 0.14, b = 0.242;
      const h = min(hypot(p - round(p / a) * a, q - round(q / b) * b), hypot(p - (floor(p / a) + 0.5) * a, q - (floor(q / b) + 0.5) * b));
      swell(-0.04 * smooth(0.06, 0.02, h));
    }
    // The mouth: a heavy upper lip over a dark arch.
    const m = max(disc(x, v + 0.34, 0.58, 0.5), -0.42 - v);
    raise(max(abs(m - 0.03) - 0.08, -0.3 - v), 0.1, 0, 0.09);
    carve(max(m, 0.2 - n), 0.05, 4);
    add(egg(x, v + 0.16, n - 0.28, 0.1, 0.14, 0.12), 2);
    carve(max(line(x, v, 0, -0.22, 0, -0.1, 0.022), 0.34 - n), 0.02, 4);
    add(smax(rect(ax - 0.095, v + 0.44, 0.09, 0.14, 0.05), abs(n - 0.3) - 0.12, 0.05), 2);
    add(tube(ax, v, n, [0.29, -0.02, 0.32, 0.085, 0.3, -0.3, 0.42, 0.09, 0.29, -0.6, 0.41, 0.085, 0.28, -0.84, 0.36, 0.06]), 2);
    // Stubby feelers at the corners.
    add(tube(ax, v, n, [0.78, -0.2, 0.34, 0.11, 0.7, -0.36, 0.42, 0.1, 0.54, -0.38, 0.48, 0.07]), 3);
  }
  return dist();
}, { step: 0.6 });

// --- Nubbinator: Ba'man -------------------------------------------------------------------------------------
// A squat bat: a mask leaning on a plain key, its upper corners drawn out into tall thin ears with a crescent of brow
// between them, sunken eyes and a cave of a mouth with a flat nose and a row of fat teeth.

const BAMAN_LIP = [-0.3, 0.17, 0.2, 0.16, 0.4, 0, 0.64, -0.24, 0.62, -0.36, 0.38, -0.27, 0.16, -0.19, -0.3, -0.19];
const BAMAN_MASK = [-0.3, -0.95, 0.86, -0.95, 0.84, 0.3, 0.89, 0.8, 0.95, 1.12, 0.8, 0.94, 0.62, 0.76, 0.4, 0.64, 0.2, 0.58, 0, 0.56, -0.3, 0.56];

model('862a2b7', 'Nubbinator', 'Ba’man', 'body eye lip tooth gap', { eye: 'tooth', lip: 'tooth', tooth: 'body', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.74, 0.06, 1.7, 0.36, 0.06), (z - 1.0) * 0.8, 0.12), 0);
  // The mask, thinning towards the tips of the ears.
  if (n > -0.4) melt(smax(poly(ax, v, BAMAN_MASK), abs(n - 0.24) - 0.18 + 0.12 * smooth(0.5, 1.15, v), 0.07), 0.05, 0);
  if (n > 0) {
    // Hollows that run up into the ears, with the eye at the bottom.
    carve(limb(ax, v, n, 0.47, 0.34, 0.5, 0.86, 0.94, 0.42, 0.24, 0.05), 0.05, 0);
    add(ball(ax - 0.46, v - 0.34, n - 0.32, 0.145), 1);
    // The cave, its rim, the nose and upper lip, and the teeth.
    const d = smin(rect(x, v + 0.44, 0.7 - 0.12 * (v + 0.4), 0.38, 0.28), disc(x, v + 0.08, 0.46, 0.3), 0.2);
    melt(hypot(d - 0.05, n - 0.4) - 0.075, 0.08, 0);
    carve(max(d, 0.2 - n), 0.08, 4);
    add(smax(poly(ax, v, BAMAN_LIP) - 0.02, abs(n - 0.3) - 0.17, 0.07), 2);
    melt(egg(x, v - 0.02, n - 0.38, 0.23, 0.13, 0.13), 0.05, 2);
    carve(ball(ax - 0.11, v - 0.05, n - 0.52, 0.055), 0.02, 4);
    melt(ring(ax - 0.11, v - 0.05, n - 0.5, 0.072, 0.028), 0.02, 2);
    add(box(x, v + 0.52, n - 0.33, 0.215, 0.27, 0.25, 0.15), 3);
    add(box(x + 0.41, v + 0.56, n - 0.3, 0.2, 0.23, 0.22, 0.14), 3);
    add(box(x - 0.4, v + 0.54, n - 0.3, 0.19, 0.23, 0.22, 0.14), 3);
  }
  return dist();
}, { step: 0.6 });

// --- Nubbinator: Hard Knock Waz --------------------------------------------------------------------------------
// A battered cyclops: one eye under a peaked, folded brow, a scarred cheek, small ears and a thick-lipped mouth with one tooth.

model('93f884af', 'Nubbinator', 'Hard Knock Waz', 'body eye tooth gap', { eye: 'body', tooth: 'body', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.26, 0.36, 0.24), 0);
  // Ears low on the flanks.
  melt(egg(ax - 0.95, y + 0.02, z - 0.66, 0.13, 0.2, 0.24), 0.05, 0);
  carve(ball(ax - 1.08, y + 0.08, z - 0.72, 0.075), 0.04, 0);
  if (n > -0.1) {
    carve(egg(x, v - 0.5, n - 0.56, 0.44, 0.24, 0.26), 0.1, 3);
    add(ball(x + 0.0, v - 0.5, n - 0.28, 0.16), 1);
    carve(ball(x + 0.0, v - 0.5, n - 0.48, 0.07), 0.02, 3);
    // Brow folded to a peak, and the lower lid.
    melt(tube(x, v, n, [-0.64, 0.46, 0.32, 0.08, -0.34, 0.66, 0.38, 0.11, -0.04, 0.82, 0.36, 0.13, 0.24, 0.72, 0.39, 0.12, 0.52, 0.56, 0.36, 0.09]), 0.13, 0);
    melt(tube(x, v, n, [-0.42, 0.34, 0.35, 0.06, -0.2, 0.25, 0.37, 0.07, 0.04, 0.22, 0.38, 0.08, 0.26, 0.26, 0.37, 0.07, 0.44, 0.36, 0.35, 0.06]), 0.13, 0);
    // Lump beside the eye.
    melt(egg(x - 0.62, v - 0.44, n - 0.36, 0.13, 0.24, 0.12), 0.06, 0);
    // Scars running down from the left of the eye.
    melt(tube(x, v, n, [-0.86, -0.02, 0.26, 0.06, -0.56, 0.16, 0.38, 0.07, -0.34, 0.24, 0.4, 0.05]), 0.05, 0);
    carve(tube(x, v, n, [-0.84, 0.1, 0.36, 0.035, -0.58, 0.28, 0.44, 0.035, -0.4, 0.34, 0.44, 0.03]), 0.03, 3);
    carve(tube(x, v, n, [-0.8, -0.14, 0.34, 0.03, -0.5, 0.03, 0.45, 0.035, -0.26, 0.12, 0.45, 0.03]), 0.03, 3);
    // Thick lips round an open mouth.
    const p = x * 0.99 - (v + 0.36) * 0.1, q = (v + 0.36) * 0.99 + x * 0.1, d = disc(p, q, 0.48, 0.19);
    melt(hypot(d - 0.07, n - 0.34) - 0.12, 0.1, 0);
    melt(limb(x, v, n, -0.3, -0.12, 0.38, 0.34, -0.06, 0.38, 0.1, 0.1), 0.12, 0);
    carve(max(d, 0.2 - n), 0.05, 3);
    melt(limb(x, v, n, -0.26, -0.42, 0.2, 0.3, -0.5, 0.24, 0.07, 0.08), 0.03, 2);
    melt(box(x - 0.16, v + 0.42, n - 0.26, 0.11, 0.11, 0.12, 0.07), 0.04, 2);
    melt(limb(x, v, n, -0.04, -0.42, 0.22, -0.08, -0.32, 0.24, 0.06, 0.03), 0.03, 2);
  }
  return dist();
}, { step: 0.6 });

// --- Nubbinator: Derp Caps v2 -------------------------------------------------------------------------------------
// A square head with one eye screwed shut, small ears and a huge grin full of uneven teeth.

const DERP_MOUTH = [-0.72, -0.2, -0.66, -0.02, -0.5, 0.08, -0.26, 0.03, -0.02, -0.1, 0.2, 0.03, 0.44, 0.12, 0.66, 0.04, 0.72, -0.2, 0.66, -0.4, 0.42, -0.56, 0.0, -0.64, -0.42, -0.56, -0.66, -0.4];
const DERP_TOP = [[-0.56, 0.085, 0.12], [-0.36, 0.09, 0.16], [-0.14, 0.095, 0.16], [0.09, 0.095, 0.16], [0.31, 0.09, 0.18], [0.52, 0.085, 0.14]];
const DERP_LOW = [[-0.52, 0.075, 0.08], [-0.33, 0.085, 0.11], [-0.13, 0.08, 0.12], [0.06, 0.08, 0.13], [0.26, 0.085, 0.12], [0.46, 0.08, 0.1], [0.62, 0.05, 0.07]];

model('532a5cfb', 'Nubbinator', 'Derp Caps v2', 'body tooth eye gap', { tooth: 'body', eye: 'body', gap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.34, 1.24, 0.38, 0.24), 0);
  melt(egg(ax - 0.94, y + 0.0, z - 0.68, 0.15, 0.2, 0.22), 0.05, 0);
  carve(ball(ax - 1.09, y + 0.05, z - 0.74, 0.08), 0.04, 3);
  if (n > 0) {
    const m = poly(x, v, DERP_MOUTH) - 0.04;
    raise(abs(m - 0.03) - 0.05, 0.05, 0, 0.06);
    carve(max(m, 0.2 - n), 0.04, 3);
    if (m < 0.1) {
      let d = 9;
      for (const [a, w, h] of DERP_TOP) d = min(d, rect(x - a, v + 0.17 - 0.12 * ax, w, h, 0.05));
      for (const [a, w, h] of DERP_LOW) d = min(d, rect(x - a, v + 0.43 - 0.16 * x * x, w, h, 0.05));
      add(smax(max(d, m + 0.02), abs(n - 0.24) - 0.11, 0.05), 1);
    }
    // One slit, one round eye with the ball sunk in it, two nostrils.
    melt(hypot(line(x, v, -0.48, 0.54, -0.2, 0.61, 0), n - 0.33) - 0.08, 0.14, 0);
    sink(line(x, v, -0.6, 0.39, -0.16, 0.5, 0.026 + 0.05 * clamp((x + 0.6) / 0.44)), 0.09, 3);
    carve(egg(x - 0.35, v - 0.46, n - 0.44, 0.24, 0.165, 0.22), 0.04, 3);
    add(ball(x - 0.39, v - 0.44, n - 0.2, 0.115), 2);
    sink(disc(ax - 0.075, v - 0.24 - 0.02 * x, 0.04), 0.08, 3);
  }
  return dist();
}, { step: 0.6 });

// --- Nubbinator: Trooper Cap ----------------------------------------------------------------------------
// A trooper's helmet, fin, brim, breathing tubes and all, set on top of a steep four-sided key.

const trooperPlate = [0, 0.05, 0.1, 0.07, 0.3, -0.02, 0.53, -0.16, 0.5, -0.4, 0.3, -0.5, 0.16, -0.45, 0, -0.33];

model('3f32b090', 'Nubbinator', 'Trooper Cap', 'body helmet visor', { helmet: 'body', visor: 'helmet' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.06, Z = z - 1.2, v = Y * 0.66 + Z * 0.751, n = Z * 0.66 - Y * 0.751;
  begin();
  add(cap(x, y, z, 0.58, 0.02, 0, 1.12), 0);
  if (z > 0.5) {
    // The face below the brim, and the snout that stands out from it.
    const face = egg(x, v + 0.12, n + 0.02, 0.62, 0.62, 0.62);
    add(face, 1);
    melt(limb(x, v, n, 0, -0.3, 0.1, 0, -0.42, 0.36, 0.42, 0.3), 0.08, 1);
    if (n > 0) {
      carve(max(poly(ax, v, [0, 0.24, 0.56, 0.24, 0.52, -0.12, 0.3, 0.0, 0.1, 0.1, 0, 0.1]), 0.36 - n), 0.02, 2);
      if (v < 0.3 && v > -0.24 && ax < 0.54) paint(-1, 2);
      const out = 0.7 - 0.62 * ax * ax - 0.1 * (v + 0.2);
      add(smax(poly(ax, v, trooperPlate), abs(n - out + 0.3) - 0.3, 0.06), 1);
      carve(smax(rect(x, v + 0.09, 0.035, 0.15, 0.02), 0.5 - n, 0.02), 0.02, 2);
      carve(smax(rect(ax - 0.33, v + 0.2, 0.12, 0.012), out - 0.02 - n, 0.02), 0.02, 1);
      // The mouth: a frown between two round caps, a lip below.
      add(tube(ax, v, n, [0, -0.6, 0.62, 0.075, 0.24, -0.66, 0.54, 0.075, 0.46, -0.6, 0.34, 0.08]), 1);
      carve(smax(smax(ax - 0.2, abs(v + 0.47 + 0.7 * ax * ax) - 0.075, 0.04), 0.5 - n, 0.02), 0.02, 2);
      const c = hypot(ax - 0.33, v + 0.53);
      add(smax(c - 0.135, abs(n - 0.56) - 0.14, 0.05), 1);
      carve(max(c - 0.07, 0.64 - n), 0.02, 2);
    }
    // Tubes along the jaw, a disc at each ear.
    add(limb(ax, v, n, 0.44, -0.5, 0.42, 0.72, -0.2, 0.12, 0.13, 0.145), 1);
    add(smax(hypot(v - 0.04, n + 0.04) - 0.17, abs(ax - 0.66) - 0.13, 0.05), 1);
    // The dome with its brim and fin.
    const dome = egg(x, v - 0.16, n + 0.06, 0.73, 0.66, 0.78);
    add(smax(dome, 0.2 - v - 0.05 * ax, 0.05), 1);
    add(smax(dome - 0.045, abs(v - 0.25 + 0.05 * ax) - 0.055, 0.04), 1);
    add(smax(dome - 0.09, max(ax - 0.07, 0.42 - v), 0.05), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Nubbinator: Yag Dur ----------------------------------------------------------------------------------
// A creature built of cobbles: heavy brows over almond eyes, a potato of a nose, and a shelf of
// stones for an upper lip that juts out past the front of the key.

const yagStones = [
  // forehead, temples and cheeks
  -0.68, 0.78, 1.02, -0.3, 0.84, 1.05, 0.06, 0.74, 1.08, 0.42, 0.82, 1.05, 0.74, 0.76, 0.98, -0.8, 0.46, 1.0, -0.42, 0.56, 1.08, 0.24, 0.5, 1.08, 0.6, 0.48, 1.05, 0.86, 0.42, 0.95, -0.1, 0.46, 1.1,
  -0.84, 0.14, 1.0, 0.84, 0.06, 0.98, -0.62, -0.1, 1.05, 0.64, -0.14, 1.05, -0.84, -0.16, 0.98, 0.88, -0.24, 0.92, 0.44, -0.04, 1.08, -0.42, -0.02, 1.08, 0, 0.1, 1.2,
  // the lip
  -0.76, -0.42, 1.04, -0.5, -0.32, 1.12, -0.26, -0.28, 1.12, 0.26, -0.3, 1.14, 0.5, -0.36, 1.1, 0.78, -0.5, 1.0, -0.62, -0.64, 1.02, -0.34, -0.56, 1.1, -0.06, -0.5, 1.14, 0.2, -0.58, 1.1, 0.48, -0.64, 1.04, -0.12, -0.78, 1.0, 0.24, -0.82, 0.96, -0.42, -0.82, 0.94, 0.62, -0.84, 0.9,
  // front
  -0.7, -0.9, 0.7, -0.32, -0.92, 0.66, 0.06, -0.9, 0.7, 0.4, -0.94, 0.62, 0.74, -0.9, 0.62, -0.84, -0.96, 0.36, -0.46, -0.98, 0.34, -0.06, -0.98, 0.38, 0.26, -0.98, 0.3, 0.64, -0.98, 0.3, -0.66, -1.0, 0.06, -0.2, -1.0, 0.06, 0.12, -1.0, 0.04, 0.46, -1.0, 0.04, 0.88, -1.0, 0.08,
  // right, left and back
  0.92, -0.62, 0.66, 0.94, -0.16, 0.62, 0.92, 0.22, 0.66, 0.94, 0.62, 0.6, 0.98, -0.76, 0.32, 0.98, -0.38, 0.34, 0.98, 0.04, 0.3, 0.98, 0.42, 0.34, 0.98, 0.84, 0.28, 1.0, -0.56, 0.04, 1.0, -0.14, 0.04, 1.0, 0.24, 0.02, 1.0, 0.66, 0.04,
  -0.92, -0.58, 0.66, -0.94, -0.2, 0.6, -0.92, 0.2, 0.66, -0.94, 0.6, 0.62, -0.98, -0.72, 0.3, -0.98, -0.34, 0.32, -0.98, 0.06, 0.3, -0.98, 0.44, 0.32, -0.98, 0.84, 0.3, -1.0, -0.5, 0.04, -1.0, 0.0, 0.04, -1.0, 0.6, 0.04,
  -0.66, 0.92, 0.6, -0.2, 0.94, 0.62, 0.24, 0.92, 0.6, 0.66, 0.94, 0.62, -0.5, 0.98, 0.26, 0, 0.98, 0.28, 0.5, 0.98, 0.26, 0.86, 0.96, 0.14, -0.86, 0.96, 0.14,
];
/** How far the nearest crack between two stones is. */
const yagCrack = (x, y, z) => {
  let a = 9, b = 9, i = 0, j = 0;
  for (let k = 0; k < yagStones.length; k += 3) {
    const p = x - yagStones[k], q = y - yagStones[k + 1], s = z - yagStones[k + 2], d = p * p + q * q + s * s;
    if (d < a) { b = a; j = i; a = d; i = k; } else if (d < b) { b = d; j = k; }
  }
  return (b - a) / (2 * hypot(yagStones[i] - yagStones[j], yagStones[i + 1] - yagStones[j + 1], yagStones[i + 2] - yagStones[j + 2]) + 0.01);
};

model('d2b57b32', 'Nubbinator', 'Yag Dur', 'body crack eye', { crack: 'body', eye: 'crack' }, (x, y, z) => {
  const ax = abs(x), Y = y + 0.13;
  begin();
  // A square block whose top leans a little towards you.
  add(smax(cap(x, y, z, 0.9, 0.34, 0, 1.2), z - 1.1 - 0.12 * y, 0.28), 0);
  if (dist() > 0.4) return dist() - 0.3;
  if (z > 0.55) {
    melt(tube(x, y, z, [-0.84, -0.56, 0.84, 0.18, -0.36, -0.76, 0.88, 0.2, 0.3, -0.78, 0.88, 0.2, 0.82, -0.62, 0.82, 0.18]), 0.12, 0);
    // Barnacles on the cheeks.
    melt(ball(x + 0.43, Y + 0.06, z - 1.07, 0.14), 0.05, 0);
    melt(ball(x - 0.42, Y + 0.1, z - 1.07, 0.14), 0.05, 0);
  }
  if (dist() < 0.12) {
    const quiet = z > 0.85 ? smooth(1.12, 0.8, hypot(x / 0.62, (Y - 0.24) / 0.27)) : 0, w = 0.05 * noise(x * 5, y * 5, z * 5, 3);
    const e = yagCrack(x + w, Y - w, z);
    swell((0.045 * smooth(0, 0.075, e) - 0.045) * (1 - 0.9 * quiet));
    if (e < 0.017 && quiet < 0.5) paint(-1, 1);
  }
  if (z > 0.75) {
    // Almond sockets under a scowling ridge.
    const h = z - 0.1 * y, p = (ax - 0.4) * 0.98 + (Y - 0.22) * 0.17, q = (Y - 0.22) * 0.98 - (ax - 0.4) * 0.17;
    carve(egg(p, q, h - 1.1, 0.25, 0.155, 0.18), 0.05, 1);
    add(egg(p, q, h - 0.97, 0.21, 0.125, 0.1), 2);
    melt(tube(ax, Y, h, [0.02, 0.3, 1.1, 0.07, 0.3, 0.41, 1.13, 0.08, 0.66, 0.44, 1.04, 0.07]), 0.06, 0);
    // Nose: a bridge and a potato.
    melt(limb(x, Y, h, 0, 0.34, 1.05, 0.01, 0, 1.2, 0.09, 0.18), 0.06, 0);
    add(egg(x - 0.01, Y + 0.1, h - 1.2, 0.21, 0.23, 0.22), 0);
    carve(ball(x + 0.43, Y + 0.05, h - 1.22, 0.06), 0.03, 1);
    carve(ball(x - 0.42, Y + 0.09, h - 1.22, 0.06), 0.03, 1);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Nubbinator: Shadow Stalker ---------------------------------------------------------------------------
// A hag looking out of a hood of thick soft cloth: a great round nose between beady eyes, needle teeth
// in a pointed jaw, and pleats where the cloth is gathered over the brow.

const stalkerHood = [-0.54, 0.62, -0.2, 0.7, 0.2, 0.68, 0.56, 0.58, 0.64, 0.1, 0.43, -0.44, 0.12, -0.93, -0.08, -0.94, -0.43, -0.46, -0.64, 0.1];
const stalkerFace = [-0.5, 0.52, -0.2, 0.6, 0.2, 0.6, 0.52, 0.52, 0.54, 0.16, 0.33, -0.44, 0.08, -0.88, -0.06, -0.88, -0.33, -0.44, -0.54, 0.16];

model('70665a1d', 'Nubbinator', 'Shadow Stalker', 'body face nose eye tooth mouth', { face: 'body', nose: 'face', eye: 'face', tooth: 'face', mouth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.24, 0, 0.95), 0);
  melt(smax(wedge(x, y, z, 0.76, 0.3, 1.74, 0.34, 0.24), abs(x) - 0.92, 0.1), 0.16, 0);
  if (dist() > 0.5) return dist() - 0.35;
  // The peak stands up on the right, with a lower lump beside it.
  melt(limb(x, y, z, 0.3, 0.34, 1.2, 0.36, 0.44, 1.84, 0.32, 0.2), 0.12, 0);
  melt(limb(x, y, z, -0.34, 0.3, 1.2, -0.4, 0.36, 1.56, 0.3, 0.2), 0.12, 0);
  melt(limb(x, y, z, -0.04, 0.3, 1.3, -0.04, 0.34, 1.66, 0.2, 0.15), 0.08, 0);
  if (n > -0.3) {
    const d = poly(x, v, stalkerHood);
    // The rolled edge of the hood, then its hollow.
    melt(hypot(d - 0.08, n - 0.36) - 0.13, 0.1, 0);
    // Shoulders folded one over the other below the chin.
    melt(tube(x, v, n, [-0.86, -0.1, 0.12, 0.14, -0.62, -0.52, 0.28, 0.17, -0.2, -0.86, 0.32, 0.15, 0.12, -1.0, 0.26, 0.1]), 0.1, 0);
    melt(tube(x, v, n, [0.88, -0.06, 0.1, 0.14, 0.64, -0.52, 0.28, 0.17, 0.26, -0.86, 0.3, 0.14]), 0.08, 0);
    // Creases that run into the opening.
    if (dist() < 0.14) {
      carve(min(line(x, v, -0.22, 0.72, -0.2, 1.02, 0.02), line(x, v, 0.1, 0.72, 0.12, 1.06, 0.02), line(x, v, -0.62, 0.02, -0.92, -0.1, 0.014), line(x, v, -0.6, -0.12, -0.84, -0.42, 0.014), line(x, v, -0.5, -0.32, -0.66, -0.66, 0.012), line(x, v, 0.64, 0.12, 0.92, 0.18, 0.014), line(x, v, 0.6, -0.08, 0.88, -0.18, 0.014), line(x, v, 0.16, -0.8, -0.1, -1.1, 0.014)) - 0.012 + max(0, 0.06 - n) , 0.07, 0);
    }
    carve(max(d, 0.08 - n), 0.06, 0);
    // The face lies in it, chin forward.
    const f = poly(x, v, stalkerFace), h = n + 0.12 * v;
    add(smax(f, h - 0.32 + 0.34 * x * x, 0.16), 1);
    if (n > 0.1 && f < 0.1) {
      melt(tube(ax, v, h, [0.05, 0.36, 0.36, 0.07, 0.28, 0.46, 0.34, 0.085, 0.5, 0.36, 0.2, 0.06]), 0.05, 1);
      carve(egg(ax - 0.29, v - 0.22, h - 0.36, 0.17, 0.11, 0.14), 0.04, 5);
      add(egg(ax - 0.3, v - 0.22, h - 0.22, 0.14, 0.105, 0.13), 3);
      melt(tube(ax, v, h, [0.2, 0.08, 0.3, 0.05, 0.36, 0.06, 0.26, 0.055, 0.42, -0.08, 0.16, 0.05]), 0.05, 1);
      // Mouth: a bow of needles.
      melt(tube(ax, v, h, [0, -0.31, 0.4, 0.07, 0.26, -0.41, 0.28, 0.065]), 0.05, 1);
      carve(smax(poly(ax, v, [0, -0.37, 0.25, -0.44, 0.24, -0.52, 0.13, -0.68, 0, -0.71]), 0.2 - h, 0.02), 0.03, 5);
      if (v < -0.3 && v > -0.8) {
        for (let i = 0; i < 5; i++) { const t = (i - 2) * 0.1; add(limb(x, v, h, t, -0.39 - 0.4 * t * t, 0.29, t * 0.8, -0.56 + 0.4 * abs(t), 0.31, 0.03, 0.008), 4); }
        for (let i = 0; i < 4; i++) { const t = (i - 1.5) * 0.1; add(limb(x, v, h, t * 0.8, -0.71 + 0.6 * abs(t), 0.27, t, -0.57, 0.3, 0.03, 0.008), 4); }
      }
      melt(tube(ax, v, h, [0, -0.79, 0.31, 0.08, 0.15, -0.66, 0.28, 0.055, 0.27, -0.48, 0.2, 0.045]), 0.03, 1);
      melt(limb(x, v, h, 0, 0.26, 0.32, 0, 0.0, 0.44, 0.08, 0.16), 0.06, 1);
    }
    add(egg(x + 0.02, v + 0.02, n - 0.48, 0.25, 0.25, 0.25), 2);
    melt(egg(ax - 0.17, v + 0.12, n - 0.44, 0.12, 0.11, 0.12), 0.06, 2);
    if (n > 0.4) carve(egg(ax - 0.11, v + 0.25, n - 0.58, 0.06, 0.05, 0.08), 0.03, 5);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- P.Craft Studio: Limited Raffle: Kaimurai ----------------------------------------------------------------------
// A samurai buried in his armour: a helmet of curls with a sun disc between two broad horns and antlers behind them,
// a small stern face over a spiked collar, the maker's tile on one shoulder and a beast with a pearl on the other.

const kaimuraiHorn = [0.32, 0.04, 0.46, 0.1, 0.48, 0.22, 0.48, 0.135, 0.56, 0.5, 0.4, 0.14, 0.51, 0.78, 0.3, 0.125, 0.41, 0.98, 0.24, 0.07];
const kaimuraiAntler = [0.6, 0.04, 0.3, 0.1, 0.8, 0.26, 0.24, 0.1, 0.86, 0.58, 0.18, 0.09, 0.74, 0.9, 0.14, 0.065, 0.7, 1.1, 0.12, 0.02];
const kaimuraiLeaf = [0.05, -0.05, 0.13, -0.05, 0.24, 0.02, 0.38, 0.02, 0.44, 0.1, 0.34, 0.14, 0.4, 0.22, 0.26, 0.2, 0.14, 0.22, 0.1, 0.06];
const kaimuraiLogo = [[-0.1, 0.16, -0.1, -0.16], [-0.1, 0.16, 0.06, 0.14], [0.06, 0.14, 0.07, 0.03], [0.07, 0.03, -0.1, -0.02], [0.12, -0.12, 0.12, -0.14]];

model('8de1327a', 'P.Craft Studio', 'Limited Raffle - Kaimurai', 'body disc horn antler bead leaf plate face eye collar beast orb pad logo', {
  bead: 'antler', plate: 'bead', leaf: 'antler', logo: 'collar', orb: 'disc', pad: 'plate',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A key rounded off into a ball, the helmet rising out of it.
  add(smax(smax(box(x, y - 0.02, z - 0.45, 1.0, 0.98, 0.65, 0.4), n - 0.06, 0.24), hypot(x, v + 0.1) - 1.06, 0.16), 0);
  if (dist() > 1.1) return dist() - 0.85;
  add(egg(x, v - 0.32, n - 0.04, 0.63, 0.64, 0.48), 0);
  if (dist() < 0.12 && n < 0.45) {
    // Curls all over the back.
    const s = 0.24, i = round((v - 0.1) / s), u = x / s + (i & 1) * 0.5, a = (u - round(u)) * s, b = v - 0.1 - i * s;
    swell(0.09 * sqrt(max(0, 1 - (a * a + b * b) / 0.022)) * smooth(-0.35, -0.15, v) - 0.02);
  }
  if (n > -0.6) {
    if (v > -0.25) {
      add(tube(ax, v, n, kaimuraiAntler), 3);
      add(limb(ax, v, n, 0.86, 0.5, 0.2, 1.06, 0.8, 0.16, 0.075, 0.02), 3);
      // The horns are flat blades with a groove along them.
      const h = tube(ax, v, n, kaimuraiHorn);
      add(h, 2);
      if (h < 0.03) carve(max(tube(ax, v, n + 0.0, [0.5, 0.24, 0.6, 0.03, 0.565, 0.5, 0.49, 0.035, 0.51, 0.76, 0.38, 0.03]), -0.05 - h), 0.03, 2);
      // Peak of the helmet, with side plates.
      add(tube(ax, v, n, [0, -0.03, 0.55, 0.07, 0.3, -0.02, 0.49, 0.07, 0.5, 0.04, 0.34, 0.08]), 0);
      add(box((ax - 0.66) * 0.96 - (v - 0.0) * 0.28, (v - 0.0) * 0.96 + (ax - 0.66) * 0.28, n - 0.26 + 0.6 * (ax - 0.66), 0.18, 0.12, 0.09, 0.03), 6);
      add(box((ax - 0.68) * 0.96 - (v + 0.17) * 0.28, (v + 0.17) * 0.96 + (ax - 0.68) * 0.28, n - 0.2 + 0.6 * (ax - 0.68), 0.17, 0.05, 0.07, 0.03), 0);
      if (n > 0.2 && ax < 0.6) {
        // The sun: a disc in a ring, three rays, pearls round the foot of it.
        const r = hypot(x, v - 0.46);
        add(smax(r - 0.32, abs(n - 0.5) - 0.12, 0.04), 4);
        add(smax(r - 0.26, abs(n - 0.6) - 0.12, 0.04), 1);
        for (let i = -1; i < 2; i++) { const s = sin(i * 0.85), c = cos(i * 0.85), p = x * c - (v - 0.46) * s, q = (v - 0.46) * c + x * s; add(box(p, q - 0.38, n - 0.52, 0.055, 0.1, 0.07, 0.02), 4); }
        add(ball(ax - 0.27, v - 0.24, n - 0.66, 0.088), 4);
        add(ball(ax - 0.135, v - 0.16, n - 0.7, 0.07), 4);
        // Ears of the beast on the helmet.
        add(smax(poly(ax, v, kaimuraiLeaf) - 0.02, abs(n - 0.62 + 0.4 * ax) - 0.09, 0.05), 5);
      }
    }
    if (n > 0.0 && v < 0.05) {
      // The face, half of it behind a lock of hair.
      if (ax < 0.55 && v > -0.62) {
        add(egg(x - 0.02, v + 0.33, n - 0.2, 0.41, 0.36, 0.4), 7);
        melt(limb(x - 0.04, v, n, 0, -0.22, 0.58, 0, -0.35, 0.66, 0.04, 0.06), 0.04, 7);
        add(limb(x, v, n, -0.3, -0.16, 0.55, -0.07, -0.215, 0.62, 0.035, 0.035), 0);
        add(egg(x + 0.16, v + 0.28, n - 0.56, 0.095, 0.055, 0.06), 8);
        add(egg(x - 0.23, v + 0.28, n - 0.53, 0.08, 0.05, 0.06), 8);
        add(tube(x, v, n, [0.08, -0.14, 0.6, 0.05, 0.27, -0.22, 0.56, 0.09, 0.38, -0.42, 0.46, 0.05]), 5);
        carve(limb(x, v, n, -0.06, -0.5, 0.58, 0.14, -0.495, 0.58, 0.026, 0.026), 0.02, 0);
      }
      // Collar with a spike at either end.
      if (v > -0.85) {
        add(tube(ax, v, n, [0, -0.71, 0.54, 0.1, 0.2, -0.68, 0.5, 0.1, 0.37, -0.58, 0.42, 0.09, 0.46, -0.36, 0.48, 0.02]), 9);
        add(ball(ax - 0.12, v + 0.68, n - 0.62, 0.055), 9);
      }
      // Chest piece and the ribbed skirt.
      add(tube(ax, v, n, [0, -0.88, 0.46, 0.1, 0.18, -0.8, 0.44, 0.08, 0.34, -0.7, 0.38, 0.06]), 0);
      add(tube(ax, v, n, [0.03, -0.99, 0.48, 0.05, 0.14, -0.87, 0.52, 0.05, 0.3, -0.8, 0.46, 0.05]), 5);
      add(egg(x, v + 1.0, n - 0.08, 0.8, 0.12, 0.26), 0);
      if (x < 0) add(smax(egg(x + 0.46, v + 1.04, n - 0.14, 0.36, 0.13, 0.26), abs(every(x + 0.46, 6, 0.12)) - 0.045, 0.03), 12);
      // Left shoulder: the maker's tile in its frame, and the round guards beside it.
      if (x < -0.1) {
        const p = (x + 0.5) * 0.98 + (v + 0.7) * 0.1, q = (v + 0.7) * 0.98 - (x + 0.5) * 0.1, k = n - 0.42 - 0.2 * p, f = rect(p, q, 0.25, 0.3, 0.04);
        add(smax(f, abs(k) - 0.12, 0.03), 0);
        if (k > 0) carve(max(f + 0.045, 0.06 - k), 0.02, 12);
        if (f < 0) { let d = 9; for (const l of kaimuraiLogo) d = min(d, line(p, q, l[0], l[1], l[2], l[3], 0.036)); add(smax(d, abs(k - 0.08) - 0.06, 0.02), 13); }
      }
    }
    if (x < -0.4 && v < 0.1) {
      for (const [a, b, r] of [[-0.88, -0.62, 0.17], [-0.84, -0.26, 0.13]]) {
        const p = (x - a) * 0.8 + (n - 0.16) * 0.6, q = (n - 0.16) * 0.8 - (x - a) * 0.6, t = hypot(p, v - b);
        add(smax(t - r, abs(q) - 0.14, 0.04), 5);
        add(smax(t - r * 0.62, abs(q) - 0.18, 0.03), 11);
      }
      add(tube(x, v, n, [-0.62, -0.32, 0.34, 0.08, -0.72, -0.44, 0.32, 0.085, -0.8, -0.44, 0.26, 0.08]), 3);
    }
    // Right shoulder: a horned beast biting on a pearl.
    if (x > 0.3 && v < 0.1) {
      add(egg(x - 0.82, v + 0.36, n - 0.18, 0.25, 0.24, 0.26), 10);
      if (dist() < 0.05) swell(0.02 * sin(x * 30) * sin(v * 28));
      add(limb(x, v, n, 0.8, -0.36, 0.38, 0.8, -0.48, 0.46, 0.12, 0.09), 10);
      add(limb(x, v, n, 0.72, -0.22, 0.34, 0.66, -0.02, 0.38, 0.06, 0.015), 5);
      add(limb(x, v, n, 0.92, -0.22, 0.28, 1.02, -0.02, 0.28, 0.06, 0.015), 5);
      add(egg(abs(x - 0.81) - 0.1, v + 0.33, n - 0.46, 0.045, 0.035, 0.04), 8);
      add(ball(x - 0.82, v + 0.7, n - 0.26, 0.19), 11);
      add(tube(x, v, n, [0.62, -0.62, 0.26, 0.06, 0.66, -0.88, 0.26, 0.07, 0.86, -0.96, 0.24, 0.07, 1.02, -0.8, 0.14, 0.06]), 10);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Kaimurai', step: 0.6 });

// --- P.Craft Studio: A2_Limited Raffle: Shino --------------------------------------------------------------------
// An armoured beast grinning from ear to ear: a plated helmet that comes down to a beak between the eyes, one
// horn on top of it, rows of scales for teeth, and pipes and pistons round the jaw.

/** The lower edge of the helmet, and the curve of the grin, across the face. */
const shinoEdge = (ax) => -0.22 + 0.4 * ax + 0.12 * smooth(0.3, 0.55, ax);
const shinoGrin = (ax) => 0.42 * ax * ax;
const shinoPlate = [0.05, -0.08, 0.2, -0.02, 0.48, 0.13, 0.5, 0.26, 0.38, 0.32, 0.28, 0.24, 0.12, 0.24, 0.05, 0.16];
const shinoRail = [0.12, 0.92, 0.36, 0.86, 0.5, 0.68, 0.42, 0.5, 0.56, 0.36, 0.76, 0.4];

model('e1cbd7d0', 'P.Craft Studio', 'A2_Limited Raffle - Shino', 'body helm panel horn trim eye rim muzzle teeth bar knuckle collar', {
  rim: 'helm', trim: 'horn', eye: 'trim', bar: 'muzzle', knuckle: 'panel', collar: 'panel',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.1, 0.06, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.7;
  if (n > -0.6) {
    // Pipes down the sides, a round bolt on each.
    add(tube(ax, v, n, [0.92, 0.3, -0.1, 0.1, 0.98, -0.1, 0.0, 0.1, 0.92, -0.5, 0.06, 0.09, 0.7, -0.84, 0.16, 0.09]), 9);
    add(limb(ax, v, n, 0.86, -0.24, 0.16, 1.0, -0.26, 0.2, 0.12, 0.11), 4);
    // Muzzle: a broad band that sweeps up to the ears.
    const g = v - shinoGrin(ax), out = 0.52 - 0.34 * ax * ax;
    add(smax(smax(abs(g + 0.27) - 0.25, n - out - 0.08 * (g + 0.4), 0.12), ax - 0.84, 0.1) * 0.8, 7);
    if (n > 0.1 && dist() < 0.06) {
      const crack = min(abs(ax - 0.24 - 0.3 * (g + 0.3)), abs(ax - 0.56 + 0.4 * (g + 0.3)), abs(g + 0.3 + 0.1 * sin(ax * 9)));
      swell(-0.018 * smooth(0.025, 0, crack));
    }
    // Teeth: three rows of scales.
    if (g < -0.4) {
      const d = smax(smax(abs(g + 0.66) - 0.19, n - out + 0.07, 0.08), ax - 0.72, 0.05) * 0.8;
      const row = floor((g + 0.84) / 0.12), fu = every(ax + (row & 1) * 0.075, 21, 0.15), fv = g + 0.84 - row * 0.12;
      add(d - (d < 0.08 ? 0.05 * max(0, 1 - hypot(fu / 0.09, (fv - 0.03) / 0.11)) : 0), 8);
    }
    // Lower jaw: a bar between two joints, three knuckles of hose at each corner.
    if (v < -0.2) {
      add(smax(egg(x, v + 0.92, n - 0.16, 0.62, 0.2, 0.26), -0.2 - n, 0.05), 0);
      add(limb(ax, v, n, 0, -0.88, 0.48, 0.36, -0.84, 0.44, 0.062, 0.062), 9);
      add(smin(ball(ax - 0.4, v + 0.83, n - 0.42, 0.11), limb(ax, v, n, 0.4, -0.84, 0.42, 0.42, -1.0, 0.32, 0.08, 0.05), 0.04), 11);
      const k = clamp(round((ax - 0.64) / 0.12), -1, 1), kx = 0.64 + 0.12 * k;
      add(limb(ax, v, n, kx, -0.44 + 0.05 * k, 0.46 - 0.08 * k, kx + 0.03, -0.66 + 0.05 * k, 0.42 - 0.08 * k, 0.07, 0.07), 10);
      // Pistons stick out of rings at the front corners.
      const p = (ax - 0.8) * 0.6 - (v + 0.82) * 0.8, q = (ax - 0.8) * 0.8 + (v + 0.82) * 0.6;
      add(hypot(hypot(q, n - 0.2) - 0.15, p) - 0.05, 11);
      add(smax(hypot(q, n - 0.2) - 0.085, abs(p - 0.1) - 0.2, 0.03), 4);
    }
    // Eyes under the edge of the helmet.
    if (n > 0.05) {
      carve(egg(ax - 0.56, v + 0.04, n - 0.46, 0.22, 0.14, 0.16), 0.04, 0);
      add(egg(ax - 0.56, v + 0.02, n - 0.32, 0.18, 0.14, 0.17), 5);
    }
    // The helmet, its thick rim, and the cheek guards that flare out behind the eyes.
    const e = shinoEdge(ax) - v, dome = smax(smax(box(x, v - 0.3, n - 0.0, 0.86 - 0.12 * v, 0.72, 0.9, 0.3), n - 0.56 + 0.24 * ax * ax + 0.2 * (v - 0.2) ** 2, 0.16), hypot(x, v - 0.1) - 1.0, 0.1) * 0.9;
    add(smax(dome, e + 0.05, 0.04), 1);
    add(smax(smax(dome - 0.055, abs(e + 0.02) - 0.075, 0.05), ax - 0.78, 0.04), 6);
    add(smax(poly(ax, v, [0.7, 0.16, 1.08, 0.2, 1.12, 0.44, 0.94, 0.62, 0.7, 0.6]) - 0.02, abs(n - 0.1 + 0.3 * (ax - 0.8)) - 0.09, 0.04), 0);
    if (v > -0.3 && n > -0.3) {
      add(limb(ax, v, n, 0.98, 0.3, 0.14, 1.0, 0.48, 0.1, 0.06, 0.06), 4);
      // Raised plates with vents, rails, and little lights let into them.
      const lift = dome - 0.05;
      if (lift < 0.2) {
        add(smax(poly(ax, v, shinoPlate) - 0.01, lift, 0.03), 2);
        let d = 9;
        for (let i = 2; i < shinoRail.length; i += 2) d = min(d, line(ax, v, shinoRail[i - 2], shinoRail[i - 1], shinoRail[i], shinoRail[i + 1], 0.055));
        add(smax(d, lift, 0.03), 2);
        const slot = min(rect((ax - 0.27) * 0.84 + (v - 0.06) * 0.54, (v - 0.06) * 0.84 - (ax - 0.27) * 0.54, 0.018, 0.045), rect((ax - 0.34) * 0.84 + (v - 0.11) * 0.54, (v - 0.11) * 0.84 - (ax - 0.34) * 0.54, 0.018, 0.045));
        carve(max(slot, -0.02 - lift), 0.02, 0);
        add(smax(rect((ax - 0.52) * 0.8 + (v - 0.34) * 0.6, (v - 0.34) * 0.8 - (ax - 0.52) * 0.6, 0.05, 0.085, 0.02), lift - 0.05, 0.03), 4);
        add(smax(rect((ax - 0.36) * 0.9 - (v - 0.86) * 0.44, (v - 0.86) * 0.9 + (ax - 0.36) * 0.44, 0.14, 0.045, 0.02), lift - 0.05, 0.03), 4);
      }
      // The horn stands in a ribbed collar, with a spur running down to the beak.
      const hz = z - 1.2, hy = y - 0.1;
      add(hypot(hypot(x, hy) - 0.21, hz + 0.02 + 0.3 * hy) - 0.1 - 0.012 * cos(atan2(hy, x) * 12), 11);
      add(limb(x, v, n, 0, 0.3, 0.68, 0, 0.0, 0.62, 0.075, 0.05), 3);
      add(tube(x, y, z, [0, 0.08, 1.2, 0.21, 0, 0.18, 1.5, 0.16, 0, 0.31, 1.8, 0.09, 0, 0.44, 2.08, 0.02]), 3);
    }
  }
  return max(dist(), -z);
}, { name: 'A2_Limited Raffle: Shino', step: 0.6 });

// --- P.Craft Studio: Limited Raffle: Geineko ----------------------------------------------------------------
// A cat made up as a geisha: sly eyes under two brow spots, a great knot of hair between the ears, a snarling
// lion's head pinned on one side and a chrysanthemum with ribbons on the other, two paws below.

const geinekoKnot = [-0.72, -0.1, 0.24, 0.13, -0.86, -0.26, 0.2, 0.12, -0.84, -0.5, 0.16, 0.09, -0.78, -0.64, 0.16, 0.06];
const geinekoEar = [-0.17, -0.2, -0.13, 0.08, 0, 0.2, 0.13, 0.08, 0.17, -0.2];
const geinekoBand = [0.6, -0.06, 0.68, -0.4, 0.58, -0.88, 0.5, -0.81, 0.4, -0.86, 0.48, -0.42, 0.48, -0.08];
const geinekoTail = [0.76, -0.1, 0.92, -0.34, 1.0, -0.62, 0.9, -0.58, 0.82, -0.68, 0.72, -0.36, 0.6, -0.1];

model('c84f5fb3', 'P.Craft Studio', 'Limited Raffle - Geineko', 'body face mask eye mark bun lion flower ear knot ribbon paw tag', {
  mask: 'face', mark: 'body', knot: 'bun', ribbon: 'flower', paw: 'face', tag: 'lion', ear: 'face',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.14, 1.2, 0.1, 0.12), 0);
  if (dist() > 0.95) return dist() - 0.7;
  // Pleats of the fan behind the flower.
  if (dist() < 0.06 && x > 0.3) swell(0.03 * sin(atan2(v + 0.2, x - 0.4) * 22));
  if (n > -0.5) {
    // Ears behind the hair, tags at the corners.
    const eu = (ax - 0.34) * 0.94 + (v - 0.86) * 0.34, ev = (v - 0.86) * 0.94 - (ax - 0.34) * 0.34;
    if (v > 0.5) {
      const e = poly(eu, ev, geinekoEar);
      add(smax(e - 0.03, abs(n - 0.14) - 0.16, 0.08), 8);
      carve(max(e + 0.055, 0.2 - n), 0.04, 8);
      add(smax(box((ax - 0.82) * 0.8 + (v - 0.86) * 0.6, (v - 0.86) * 0.8 - (ax - 0.82) * 0.6, n - 0.04, 0.12, 0.17, 0.12, 0.03), 0.03 - rect((ax - 0.86) * 0.8 + (v - 0.92) * 0.6, (v - 0.92) * 0.8 - (ax - 0.86) * 0.6, 0.02, 0.02), 0.03), 12);
    }
    // Paws with dark claws.
    if (v < -0.4) {
      add(smin(egg(ax - 0.76, v + 0.86, n - 0.1, 0.23, 0.18, 0.2), limb(ax, v, n, 0.92, -0.6, 0.0, 0.82, -0.82, 0.08, 0.14, 0.16), 0.06), 11);
      const t = clamp(round((ax - 0.74) / 0.14), -1, 1);
      melt(ball(ax - 0.74 - t * 0.14, v + 0.95 + 0.03 * abs(t), n - 0.19, 0.1), 0.03, 11);
      add(ball(ax - 0.74 - t * 0.14, v + 0.96 + 0.03 * abs(t), n - 0.27, 0.055), 4);
      add(tube(ax, v, n, [0, -0.96, 0.24, 0.07, 0.3, -0.92, 0.18, 0.07, 0.5, -0.78, 0.1, 0.06]), 0);
    }
    // Strands of hair on the left, ribbons on the right.
    add(tube(x, v, n, geinekoKnot), 9);
    add(limb(x, v, n, -0.66, -0.2, 0.3, -0.67, -0.6, 0.24, 0.1, 0.07), 9);
    if (x > 0.1 && v < 0.2) {
      const fold = 0.03 * sin(v * 34 + x * 8);
      add(smax(poly(x, v, geinekoTail) - 0.02, abs(n - 0.26 - fold) - 0.07, 0.04), 7);
      add(smax(poly(x, v, geinekoBand) - 0.02, abs(n - 0.4 - fold) - 0.07, 0.04), 10);
    }
    // The face: broad cheeks, a small chin, a flat nose above a pleased little mouth.
    if (n > -0.1) {
      const X = x + 0.03, aX = abs(X);
      add(smin(egg(X, v + 0.24, n - 0.14, 0.58, 0.54, 0.42), egg(aX - 0.24, v + 0.45, n - 0.26, 0.36, 0.32, 0.28), 0.12), 1);
      if (n > 0.2 && aX < 0.62 && v < 0.45) {
        melt(egg(X, v + 0.76, n - 0.32, 0.18, 0.1, 0.14), 0.08, 1);
        const w = (v + 0.2) - 0.24 * (aX - 0.29);
        if (v > -0.3 + 0.24 * aX && v < 0.4) paint(-1, 2);
        melt(limb(X, v, n, 0, -0.12, 0.45, 0, -0.34, 0.54, 0.05, 0.075), 0.16, v > -0.3 ? 2 : 1);
        melt(egg(aX - 0.11, v + 0.5, n - 0.52, 0.14, 0.11, 0.1), 0.05, 1);
        carve(tube(aX, v, n, [0, -0.54, 0.64, 0.02, 0.09, -0.62, 0.62, 0.026, 0.22, -0.6, 0.54, 0.028, 0.3, -0.51, 0.5, 0.02]), 0.02, 4);
        melt(limb(aX, v, n, 0, -0.68, 0.52, 0.09, -0.67, 0.5, 0.055, 0.04), 0.03, 1);
        // Eyes, lash lines and the two spots.
        carve(egg(aX - 0.31, w, n - 0.56, 0.2, 0.095, 0.1), 0.03, 4);
        add(egg(aX - 0.31, w + 0.014, n - 0.46, 0.18, 0.085, 0.1), 3);
        add(limb(aX, v, n, 0.12, -0.19, 0.53, 0.57, -0.05, 0.4, 0.035, 0.035), 4);
        add(egg((aX - 0.16) * 0.8 + (v - 0.02) * 0.6, (v - 0.02) * 0.8 - (aX - 0.16) * 0.6, n - 0.49, 0.13, 0.075, 0.06), 4);
        add(smax(poly(aX, v, [0, -0.32, 0.09, -0.31, 0.11, -0.36, 0.03, -0.44, 0, -0.45]) - 0.012, abs(n - 0.56) - 0.1, 0.04), 4);
      }
    }
    // The knot of hair, combed up from the brow.
    if (v > -0.05) {
      const b = egg(x + 0.02, v - 0.42, n - 0.24, 0.35, 0.43, 0.44);
      add(b < 0.05 ? b - 0.02 * sin(((x + 0.04) / sqrt(max(0.1, 1 - ((v - 0.42) / 0.5) ** 2))) * 26) : b, 5);
    }
    // The lion: heavy brows, a short snout turned down and out, fangs, a mane in locks.
    if (x < 0) {
      const p = x + 0.68, q = v - 0.48;
      const m = egg(p, q, n - 0.14, 0.37, 0.47, 0.32);
      add(m < 0.08 ? m - 0.035 * sin(atan2(q - 0.02, p + 0.12) * 11 + 8 * hypot(p, q)) - 0.01 : m, 6);
      if (n > 0.1) {
        melt(limb(x, v, n, -0.38, 0.72, 0.32, -0.28, 0.88, 0.36, 0.11, 0.04), 0.04, 6);
        melt(limb(x, v, n, -0.68, 0.46, 0.44, -0.8, 0.32, 0.52, 0.15, 0.12), 0.05, 6);
        melt(egg(x + 0.84, v - 0.34, n - 0.62, 0.08, 0.06, 0.06), 0.02, 6);
        melt(limb(x, v, n, -0.66, 0.66, 0.46, -0.44, 0.56, 0.5, 0.07, 0.07), 0.03, 6);
        melt(limb(x, v, n, -0.76, 0.62, 0.46, -0.94, 0.62, 0.36, 0.07, 0.05), 0.03, 6);
        carve(egg(x + 0.56, v - 0.5, n - 0.56, 0.08, 0.045, 0.1), 0.02, 4);
        carve(limb(x, v, n, -0.88, 0.16, 0.56, -0.62, 0.26, 0.5, 0.05, 0.05), 0.02, 4);
        add(limb(x, v, n, -0.86, 0.1, 0.46, -0.58, 0.16, 0.42, 0.06, 0.09), 6);
        add(limb(x, v, n, -0.7, 0.26, 0.56, -0.71, 0.14, 0.58, 0.035, 0.012), 6);
        add(limb(x, v, n, -0.84, 0.24, 0.56, -0.86, 0.14, 0.58, 0.035, 0.012), 6);
      }
    }
    // The chrysanthemum: three rings of pointed petals, each steeper than the last.
    if (x > 0.1) {
      const p = x - 0.66, q = v - 0.28, r = hypot(p, q), th = atan2(q, p);
      if (r < 0.6) {
        add(egg(p, q, n - 0.18, 0.3, 0.34, 0.2), 0);
        for (let k = 0; k < 3; k++) {
          const s = (2 * PI) / (10 - 3 * k), a = th - s * (round(th / s - k * 0.5) + k * 0.5), t = r * cos(a), u = abs(r * sin(a));
          const len = 0.44 - 0.14 * k, h = n - 0.28 - 0.13 * k - (0.1 + 0.25 * k) * t, wide = min(0.3 * t + 0.02, 0.9 * (len - t));
          add(smax(smax(u - min(wide, 0.1), t - len, 0.03), abs(h - 0.3 * u) - 0.035, 0.02) * 0.75, 7);
        }
        add(ball(p, q, n - 0.55, 0.06), 7);
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Geineko', step: 0.6 });

// --- P.Craft Studio: Unlimited Store: Don Pizzza ----------------------------------------------------------------
// A bulldog who runs things: a fedora pulled down over one eye, a cigar in the corner of his jowls, a ring
// through a chewed ear, a spiked collar, and a coat hung round his shoulders.

const donCollar = [-0.88, -0.38, 0.2, 0.09, -0.72, -0.68, 0.36, 0.1, -0.3, -0.88, 0.44, 0.1, 0.2, -0.88, 0.44, 0.1, 0.62, -0.66, 0.36, 0.1, 0.82, -0.24, 0.22, 0.09, 0.84, 0.3, 0.08, 0.07];
const donSpikes = [-0.9, -0.5, 0.26, -1.1, -0.56, 0.36, -0.56, -0.84, 0.44, -0.68, -1.04, 0.56, 0.36, -0.86, 0.46, 0.46, -1.06, 0.58, 0.72, -0.56, 0.36, 0.92, -0.66, 0.48, 0.86, -0.08, 0.2, 1.08, -0.06, 0.32];
const donEar = [0.26, 0.42, 0.44, 0.76, 0.76, 1.04, 0.86, 0.82, 0.77, 0.64, 0.84, 0.5, 0.74, 0.26];

model('c0b5d34b', 'P.Craft Studio', 'Unlimited Store - Don Pizzza', 'body hat band face muzzle brow eye cigar ember collar spike ear ring pad', {
  muzzle: 'face', brow: 'collar', ear: 'face', spike: 'ring', pad: 'body', cigar: 'collar',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.16, 0.0, 0.2), 0);
  // The hat sits on a tilted plane: h runs up out of it, a and b lie in the brim.
  const X = x + 0.38, V = v - 0.36, N = n - 0.44, near = hypot(X + 0.12, V - 0.12, N - 0.2) - 1.16;
  if (dist() > 1.1 && near > 0.15) return min(dist() - 0.8, near);
  if (n > -0.6) {
    // The coat, open in a long lapel on the right; barrels of ribbed cloth at the front corners.
    if (x > 0) melt(tube(x, v, n, [0.7, 0.86, -0.1, 0.14, 0.96, 0.4, 0.0, 0.15, 0.98, -0.2, -0.06, 0.13, 0.94, -0.7, -0.06, 0.1]), 0.06, 0);
    if (v < -0.3) {
      add(smax(hypot(v + 0.86, n - 0.08) - 0.2 - 0.014 * cos(ax * 50), abs(ax - 0.78) - 0.24, 0.05), 13);
      add(limb(ax, v, n, 0.58, -0.86, 0.02, 0.54, -0.7, 0.2, 0.06, 0.06), 10);
    }
    // Head and jowls.
    add(egg(x - 0.06, v + 0.02, n - 0.12, 0.78, 0.82, 0.52), 3);
    melt(limb(x, v, n, -0.62, -0.42, 0.34, -0.12, -0.5, 0.6, 0.24, 0.27), 0.08, 4);
    melt(limb(x, v, n, 0.5, -0.44, 0.38, 0.0, -0.46, 0.6, 0.24, 0.24), 0.08, 4);
    melt(egg(x + 0.08, v + 0.74, n - 0.42, 0.42, 0.13, 0.2), 0.05, 4);
    if (n > 0.3) {
      // Mouth line, nose, folds beside it.
      carve(tube(x, v, n, [-0.72, -0.6, 0.52, 0.03, -0.42, -0.68, 0.66, 0.035, -0.12, -0.6, 0.82, 0.035, 0.2, -0.68, 0.72, 0.035, 0.56, -0.62, 0.54, 0.03]), 0.03, 5);
      melt(limb(x, v, n, -0.06, -0.04, 0.6, -0.12, -0.24, 0.78, 0.1, 0.1), 0.06, 3);
      add(egg(x + 0.14, v + 0.27, n - 0.86, 0.15, 0.1, 0.1), 5);
      carve(limb(x, v, n, 0.08, -0.12, 0.72, 0.36, -0.28, 0.66, 0.025, 0.03), 0.04, 3);
      // The one eye that shows, under a brow drawn down hard.
      if (x > -0.1) {
        carve(egg(x - 0.34, v + 0.04, n - 0.74, 0.21, 0.15, 0.13), 0.04, 5);
        add(egg(x - 0.34, v + 0.05, n - 0.6, 0.18, 0.125, 0.14), 6);
        add(limb(x, v, n, 0.12, 0.0, 0.76, 0.58, 0.18, 0.6, 0.065, 0.06), 5);
        paint(hypot(x - 0.3, v + 0.06) - 0.045, 5);
      }
      // Lower fangs.
      add(limb(x, v, n, 0.42, -0.66, 0.6, 0.44, -0.5, 0.66, 0.06, 0.02), 10);
      add(limb(x, v, n, -0.6, -0.64, 0.56, -0.64, -0.48, 0.6, 0.06, 0.02), 10);
    }
    // Collar, spikes, buckle.
    add(tube(x, v, n, donCollar), 9);
    for (let i = 0; i < donSpikes.length; i += 6) add(limb(x, v, n, donSpikes[i], donSpikes[i + 1], donSpikes[i + 2], donSpikes[i + 3], donSpikes[i + 4], donSpikes[i + 5], 0.11, 0.015), 10);
    add(box(x + 0.1, v + 0.9, n - 0.5, 0.14, 0.1, 0.1, 0.03), 5);
    // Ear with a bite out of it, and two rings.
    if (x > 0.2 && v > 0) {
      const e = poly(x, v, donEar);
      add(smax(e - 0.04, abs(n - 0.24) - 0.12, 0.06), 3);
      if (n > 0.2) { carve(max(e + 0.06, 0.28 - n), 0.04, 11); }
      add(limb(x, v, n, 0.68, 0.64, 0.38, 0.92, 0.5, 0.3, 0.06, 0.06), 12);
      add(limb(x, v, n, 0.62, 0.52, 0.4, 0.84, 0.36, 0.32, 0.06, 0.06), 9);
    }
    // The cigar comes straight at you.
    const p = x - 0.2 - 0.1 * (n - 0.7), q = v + 0.52 + 0.12 * (n - 0.7), r = hypot(p, q);
    add(smax(r - 0.175, abs(n - 0.8) - 0.2, 0.02), 7);
    add(smax(r - 0.13, abs(n - 0.86) - 0.18, 0.02), 8);
    if (x > 0.6) add(tube(x, v, n, [0.84, 0.88, 0.06, 0.03, 0.98, 0.56, 0.16, 0.035, 0.92, 0.2, 0.12, 0.03, 1.0, -0.2, 0.08, 0.03]), 2);
  }
  const h = -0.42 * X + 0.42 * V + 0.804 * N, a = 0.707 * X + 0.707 * V, b = -0.568 * X + 0.568 * V - 0.594 * N, r = hypot(a / 1.1, b);
  if (near > 0.15) add(near, 1);
  else {
    const rim = disc(a, b, 0.93, 0.74), roll = 0.14 * smooth(0.45, 0.85, r);
    add(smax(rim, abs(h - roll) - 0.05, 0.05), 1);
    // Crown: nearly straight sides, pinched along the top.
    const crown = smax(disc(a, b, 0.72 - 0.1 * h, 0.55 - 0.12 * h), h - 0.68 + 0.3 * b * b, 0.2);
    add(crown, 1);
    carve(egg(a + 0.04, b - 0.02, h - 0.78, 0.46, 0.12, 0.2), 0.14, 1);
    if (h < 0.4) add(smax(disc(a, b, 0.76 - 0.1 * h, 0.59 - 0.12 * h), abs(h - 0.18) - 0.13, 0.02), 2);
  }
  return max(dist(), -z);
}, { name: 'Unlimited Store: Don Pizzza', step: 0.6 });

// --- P.Craft Studio: Unlimited Store: Tribe -------------------------------------------------------------------
// A child's face looking out between the jaws of a skull worn as a headdress, with a horned crown, feathers
// and pennants above it, a small skull hanging at each ear and strings of beads below.

const tribeSkull = [0, 0.5, 0.3, 0.48, 0.48, 0.34, 0.5, 0.1, 0.42, -0.06, 0.36, -0.2, 0.22, -0.1, 0, -0.06];
const tribeCrown = [0, 0.4, 0.16, 0.4, 0.24, 0.47, 0.44, 0.44, 0.44, 0.62, 0.34, 0.68, 0.22, 0.7, 0.12, 0.76, 0, 0.74];
const tribeHorn = [0.36, 0.58, 0.32, 0.11, 0.54, 0.58, 0.3, 0.1, 0.61, 0.72, 0.32, 0.075, 0.55, 0.88, 0.34, 0.025];
const tribeFlag = [0.48, 0.6, 0.74, 0.7, 1.04, 0.98, 1.02, 0.42, 0.74, -0.04, 0.6, 0.28];
const tribeTooth = [0, 0.0, 0.1, -0.005, 0.2, -0.035, 0.29, -0.09, 0.35, -0.17], tribeLower = [0, -0.79, 0.1, -0.77, 0.2, -0.71, 0.29, -0.62, 0.35, -0.52];

/** A loop feather standing at (a, b), leaning by t: a rim with a quill inside. */
const tribeFeather = (x, v, n, a, b, h, t, rim, quill) => {
  const c = cos(t), s = sin(t), p = (x - a) * c + (v - b) * s, q = (v - b) * c - (x - a) * s, d = disc(p, q, 0.14, 0.24);
  add(smax(d, abs(n - h - 0.1 * q) - 0.07, 0.05), rim);
  if (d < 0) { carve(max(d + 0.055, h - 0.02 - n), 0.02, 0); add(egg(p, q + 0.04, n - h, 0.05, 0.14, 0.07), quill); }
};

model('3c96ef6a', 'P.Craft Studio', 'Unlimited Store - Tribe', 'body feather quill flag crown skull socket tooth face hood mini tusk bead', {
  quill: 'feather', socket: 'body', hood: 'skull', mini: 'skull', tusk: 'tooth', bead: 'tooth',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.16, 0.1, 0.16), 0);
  if (dist() > 0.95) return dist() - 0.7;
  if (n > -0.7) {
    // Feathers: five over the crown, a column down either edge.
    if (v > 0.5) { const k = clamp(round(x / 0.26), -2, 2); tribeFeather(x, v, n, k * 0.26, 0.92 - 0.015 * k * k, 0.12 - 0.02 * abs(k), -0.12 * k, 1, 2); }
    if (ax > 0.6) {
      tribeFeather(ax, v, n, 0.93, 0.62 - 0.27 * clamp(round((0.62 - v) / 0.27), 0, 2), 0.03, -1.15, 1, 2);
      tribeFeather(ax, v, n, 1.0, 0.44 - 0.27 * clamp(round((0.44 - v) / 0.27), 0, 2), -0.28, -1.3, 1, 2);
    }
    // Pennants folded down the middle.
    if (v > -0.2) add(smax(poly(ax, v, tribeFlag) - 0.02, abs(n - 0.28 + 0.36 * abs((ax - 0.78) * 0.9 - (v - 0.4) * 0.42)) - 0.08, 0.03), 3);
    // The skull's upper half, and the hood that falls from it on either side of the face.
    add(egg(x, v - 0.16, n - 0.1, 0.5, 0.42, 0.42), 5);
    add(tube(ax, v, n, [0.4, 0.06, 0.3, 0.13, 0.46, -0.24, 0.3, 0.13, 0.42, -0.62, 0.28, 0.13, 0.2, -0.9, 0.24, 0.13]), 9);
    melt(tube(ax, v, n, [0.2, -0.9, 0.26, 0.12, 0, -0.92, 0.32, 0.14]), 0.05, 5);
    if (n > 0.1 && ax < 0.62) {
      if (v > -0.25) {
        melt(tube(ax, v, n, [0.06, 0.3, 0.5, 0.08, 0.28, 0.4, 0.44, 0.09, 0.46, 0.26, 0.3, 0.08]), 0.06, 5);
        melt(tube(ax, v, n, [0, 0.2, 0.52, 0.09, 0.04, 0.08, 0.58, 0.09, 0.24, 0.04, 0.5, 0.08, 0.42, -0.04, 0.38, 0.08]), 0.06, 5);
        carve(egg((ax - 0.25) * 0.97 + (v - 0.23) * 0.24, (v - 0.23) * 0.97 - (ax - 0.25) * 0.24, n - 0.58, 0.155, 0.115, 0.22), 0.04, 6);
        carve(egg((ax - 0.05) * 0.9 - (v - 0.12) * 0.4, (v - 0.12) * 0.9 + (ax - 0.05) * 0.4, n - 0.66, 0.03, 0.06, 0.08), 0.02, 6);
      }
      // The child: closed eyes, a snub nose, a small mouth.
      const w = v + 0.4;
      if (abs(w) < 0.6) {
        add(egg(x, w, n - 0.12, 0.37, 0.44, 0.33), 8);
        if (n > 0.3) {
          melt(egg(x, w + 0.08, n - 0.42, 0.06, 0.08, 0.08), 0.06, 8);
          sink(min(line(ax, w, 0.08, 0.03, 0.16, 0.0, 0.024), line(ax, w, 0.16, 0.0, 0.25, 0.04, 0.024), line(ax, w, 0, -0.2, 0.08, -0.185, 0.02)), 0.03, 6, 0.01);
        }
      }
      // Teeth, above and below.
      for (let i = 0; i < 5; i++) {
        if (v > -0.35) add(egg(ax - tribeTooth[2 * i], v - tribeTooth[2 * i + 1], n - 0.56 + 0.9 * tribeTooth[2 * i] ** 2, 0.058, 0.07, 0.07), 7);
        else add(egg(ax - tribeLower[2 * i], v - tribeLower[2 * i + 1], n - 0.48 + 0.9 * tribeLower[2 * i] ** 2, 0.058, 0.065, 0.07), 7);
      }
    }
    // The crown, a carved plate in the middle of it.
    if (v > 0.3) {
      add(smax(poly(ax, v, tribeCrown) - 0.015, abs(n - 0.42 + 0.3 * ax) - 0.12, 0.05), 4);
      melt(tube(ax, v, n, tribeHorn), 0.04, 4);
      melt(limb(ax, v, n, 0.46, 0.5, 0.3, 0.74, 0.44, 0.22, 0.09, 0.03), 0.04, 4);
      const e = rect(x, v - 0.57, 0.15, 0.13, 0.04);
      if (n > 0.3) { add(smax(e, abs(n - 0.5) - 0.12, 0.04), 4); carve(max(min(abs(rect(ax - 0.075, v - 0.575, 0.045, 0.07)) - 0.014, 9), 0.59 - n), 0.015, 4); }
    }
    // Small skulls at the sides, tusks and strings of beads under them.
    if (ax > 0.3 && v < 0.2) {
      const p = ax - 0.74, q = v + 0.3;
      add(smin(egg(p, q - 0.06, n - 0.26, 0.21, 0.22, 0.22), egg(p, q + 0.14, n - 0.3, 0.14, 0.14, 0.17), 0.08), 10);
      if (n > 0.3) {
        carve(egg(abs(p) - 0.09, q - 0.01, n - 0.48, 0.066, 0.07, 0.12), 0.03, 6);
        carve(egg(p, q + 0.1, n - 0.5, 0.03, 0.04, 0.08), 0.02, 6);
        add(egg(every(p, 4, 0.066), q + 0.25, n - 0.36, 0.036, 0.05, 0.08), 7);
      }
      add(tube(ax, v, n, [0.7, -0.64, 0.3, 0.075, 0.6, -0.8, 0.32, 0.085, 0.44, -0.98, 0.26, 0.05]), 11);
      const lump = 0.025 * cos(ax * 38) * cos(v * 38);
      if (v < -0.4) add(egg(ax - 0.9, v + 0.68, n + 0.02, 0.2, 0.3, 0.2) - lump, 12);
    }
  }
  return max(dist(), -z);
}, { name: 'Unlimited Store: Tribe', step: 0.6 });

// --- P.Craft Studio: Limited Raffle: Athen Sculli -------------------------------------------------
// A dead spartan: a tall helmet with wings and a split visor over a small skull, which sits in a heavy
// collar behind a jaw of square teeth.

const SCULLI_PLUME = [0, 1.12, 0.42, 0.1, -0.02, 1.3, 0.42, 0.1, 0.02, 1.44, 0.4, 0.085, 0.1, 1.54, 0.38, 0.025];
const SCULLI_COLLAR = [0, -0.9, 0.58, 0.11, 0.38, -0.83, 0.52, 0.115, 0.68, -0.5, 0.42, 0.12, 0.8, -0.06, 0.12, 0.12, 0.72, 0.36, -0.14, 0.11];
const SCULLI_PIPE = [0.98, -0.52, 0.14, 0.075, 1.0, -0.1, -0.1, 0.08, 0.84, 0.34, -0.3, 0.07];
const SCULLI_JAW = [0, -0.74, 0.9, 0.1, 0.24, -0.69, 0.86, 0.1, 0.45, -0.52, 0.71, 0.09];
const SCULLI_VISOR = [0, 0.36, 0, 0.7, 0.12, 0.66, 0.3, 0.74, 0.5, 0.66, 0.55, 0.4, 0.54, 0.2, 0.46, 0.08, 0.29, -0.11, 0.12, 0.08, 0.07, 0.34];
const SCULLI_BRAID = [0.6, 0.5, 0.22, 0.09, 0.68, 0.14, 0.28, 0.13, 0.64, -0.24, 0.38, 0.13];

const sculliLump = (u, w) => { const j = floor(w), p = u + 0.5 * (j & 1), q = p - floor(p) - 0.5, r = w - j - 0.5; return max(0, 1 - 4 * (q * q + r * r)); };

model('c15a2ebd', 'P.Craft Studio', 'Limited Raffle - Athen Sculli', 'body helm visor blade slot skull eye jaw fang wing braid plume pad rivet skirt', { blade: 'visor', jaw: 'skull', fang: 'jaw', braid: 'wing', plume: 'wing', skirt: 'braid', pad: 'visor', rivet: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z, 1.0, 1.0, 0.42, 0.34), 14);
  if (dist() < 0.06) swell(0.05 * sculliLump((abs(x) > abs(y) ? y : x) * 5, z * 6));
  if (y > -0.3 + 0.2 * abs(x)) paint(-1, 0);
  add(egg(x, y - 0.08, z - 0.34, 0.99, 0.94, 0.74), 0);
  add(limb(x, y, z, 0, 0.1, 0.3, 0, 0.22, 0.95, 0.84, 0.58), 0);
  if (dist() > 0.95) return dist() - 0.5;
  // The heavy collar, with a pipe around it.
  add(tube(ax, v, n, SCULLI_COLLAR), 0);
  add(tube(ax, v, n, SCULLI_PIPE), 12);
  // Straps over the shoulders, a chest plate between them.
  if (v < -0.4) {
    const p = (ax - 0.56) * 0.9 - (v + 0.84) * 0.42, q = (v + 0.84) * 0.9 + (ax - 0.56) * 0.42;
    add(box(p, q, n - 0.52, 0.22, 0.12, 0.1, 0.04), 12);
    add(hypot(p + 0.02, q, n - 0.62) - 0.05, 13);
    add(limb(ax, v, n, 0.78, -0.66, 0.46, 0.94, -0.5, 0.24, 0.08, 0.07), 7);
    add(box(x, v + 0.98, n - 0.46, 0.22, 0.13, 0.12, 0.05), 7);
  }
  if (v > 0.2) {
    add(egg(x, v - 0.56, n - 0.34, 0.55, 0.7, 0.58), 1);
    if (dist() < 0.05 && material() === 1 && v > 0.8) swell(-0.035 * smooth(0.035, 0.01, abs(v - 0.96 - 0.2 * x * x)));
    add(tube(x, v, n, SCULLI_PLUME), 11);
    // Wings: a row of feathers pointing out and up.
    if (ax > 0.3) for (let i = 0; i < 5; i++) {
      const h = 0.36 + 0.16 * i, w = 0.54 - 0.02 * i * i;
      add(limb(ax, v, n, w, h, 0.44, w + 0.2 - 0.025 * i, h + 0.2, 0.44, 0.12, 0.02), 9);
    }
  }
  if (ax > 0.4 && abs(v) < 0.7) add(tube(ax, v, n, SCULLI_BRAID) - 0.05 * sculliLump(ax * 7, v * 7), 10);
  const far = max(ax - 0.62, v - 0.84, -0.9 - v, 0.1 - n, n - 1.16);
  if (far > 0.2) add(far, 0);
  else if (n > 0.1) {
    if (v < 0.3) {
      const u = v + 0.05;
      add(egg(x, v + 0.24, n - 0.46, 0.42, 0.44, 0.42), 5);
      add(egg(ax - 0.47, u + 0.22, n - 0.56, 0.1, 0.13, 0.09), 5);
      carve(egg(ax - 0.48, u + 0.22, n - 0.66, 0.05, 0.075, 0.06), 0.02, 4);
      // Skull: sockets, cheekbones, a nose hole.
      carve(egg((ax - 0.19) * 0.95 - (u + 0.2) * 0.3, (u + 0.2) * 0.95 + (ax - 0.19) * 0.3, n - 0.88, 0.165, 0.12, 0.17), 0.02, 4);
      add(egg((ax - 0.2) * 0.95 - (u + 0.21) * 0.3, (u + 0.21) * 0.95 + (ax - 0.2) * 0.3, n - 0.76, 0.115, 0.066, 0.075), 6);
      melt(egg(ax - 0.27, u + 0.34, n - 0.72, 0.12, 0.06, 0.1), 0.04, 5);
      carve(max(poly(ax, u, [0, -0.22, 0.08, -0.36, 0.035, -0.4, 0, -0.35]), 0.7 - n), 0.015, 4);
      // Open mouth, upper teeth, and the jaw: one band of square teeth with a fang at each end.
      carve(egg(x, u + 0.55, n - 0.84, 0.34, 0.1, 0.2), 0.03, 4);
      add(egg(every(x, 5, 0.1), u + 0.46, n - 0.8, 0.046, 0.055, 0.06), 5);
      add(tube(ax, v, n, SCULLI_JAW), 7);
      if (material() === 7 && dist() < 0.05 && v > -0.85) swell(-0.03 * smooth(0.024, 0.006, abs(abs(every(x, 8, 0.116)) - 0.058)));
      add(limb(ax, v, n, 0.44, -0.53, 0.7, 0.43, -0.3, 0.78, 0.085, 0.015), 8);
    }
    // Visor: brows, slits, a nose guard, and two long cheek blades with a gap between them.
    if (v > -0.2) {
      const f = 1.0 - 1.05 * ax * ax + 0.06 * smooth(0.3, 0.0, v);
      const gap = v < 0.32 ? 0.055 - ax : -1;
      add(smax(max(poly(ax, v, SCULLI_VISOR) - 0.02, gap), abs(n - f) - 0.09, 0.05), v < 0.36 ? 3 : 2);
      melt(tube(ax, v, n, [0.03, 0.52, 1.06, 0.05, 0.18, 0.6, 1.02, 0.055, 0.42, 0.62, 0.84, 0.05]), 0.03, 2);
      melt(limb(ax, v, n, 0.22, 0.32, 1.02, 0.28, -0.05, 1.08, 0.05, 0.02), 0.05, 3);
      carve(egg((ax - 0.3) * 0.98 - (v - 0.45) * 0.17, (v - 0.45) * 0.98 + (ax - 0.3) * 0.17, n - 0.92, 0.18, 0.055, 0.2), 0.015, 4);
      add(limb(x, v, n, 0, 0.5, 1.0, 0, 0.24, 0.98, 0.07, 0.025), 2);
      if (v < 0.3) add(egg(x, v - 0.17, n - 0.74, 0.16, 0.22, 0.17), 4);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Athen Sculli', step: 0.6, defaults: { slot: '#17151a' } });

// --- P.Craft Studio: Unlimited Store: Tanuki -----------------------------------------------------------
// A tanuki spirit that fills the key: a third eye under a fanned crest, winged brows, slit eyes, curled
// tusks and a beaked chin, with a thick rope looped down each side.

const TANUKI_YOKE = [0.38, 0.84, 0.06, 0.07, 0.66, 0.72, 0.06, 0.08, 0.83, 0.36, 0.08, 0.085, 0.87, -0.1, 0.08, 0.085, 0.8, -0.48, 0.1, 0.08, 0.66, -0.68, 0.14, 0.055];
const TANUKI_MANE = [0.6, 0.62, 0.14, 0.1, 0.72, 0.3, 0.2, 0.11, 0.74, -0.1, 0.22, 0.11, 0.64, -0.52, 0.24, 0.11];
const TANUKI_TUSK = [0.24, -0.46, 0.62, 0.1, 0.42, -0.48, 0.64, 0.115, 0.58, -0.38, 0.64, 0.105, 0.66, -0.18, 0.64, 0.08, 0.6, 0.06, 0.64, 0.015];

model('764a6548', 'P.Craft Studio', 'Unlimited Store - Tanuki', 'body yoke mane horn crest rim gem brow muzzle nose eye tusk chin beak slot', { yoke: 'body', mane: 'body', crest: 'horn', rim: 'brow', nose: 'slot', beak: 'chin', gem: 'eye' }, (X, Y, W) => {
  const k = 1.14, x = X / k, y = Y / k, z = W / k, ax = abs(x), Z = z - 0.526, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(X, Y, W, 0.92, 0.3, 1.2, 0.2, 0.24) / k, 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (dist() < 0.05 && (ax > 0.76 || v < -0.72)) {
    const u = abs(x) > abs(y) ? y : x, r = floor(z * 6);
    swell(0.03 * abs(sin(u * 10 + r * 1.57)) * abs(sin(z * 18.8)));
  }
  if (n > -0.4) {
    add(tube(ax, v, n, TANUKI_YOKE), 1);
    add(tube(ax, v, n, TANUKI_MANE) - 0.025 * sin(v * 24 + ax * 14), 2);
    add(tube(ax, v, n, [0, -0.86, 0.24, 0.09, 0.32, -0.84, 0.22, 0.09, 0.58, -0.74, 0.2, 0.07]) - 0.022 * sin(ax * 30), 2);
    if (n > 0) {
      // Head, crest and horns.
      add(egg(x, v - 0.02, n - 0.2, 0.68, 0.72, 0.36), 8);
      if (v < -0.27) add(-0.12 - v, 8);
      else {
        add(ball(x, v - 0.78, n - 0.36, 0.12), 3);
        add(tube(ax, v, n, [0.16, 0.44, 0.5, 0.12, 0.42, 0.5, 0.48, 0.1, 0.6, 0.66, 0.5, 0.065, 0.66, 0.9, 0.52, 0.012]), 3);
        const t = atan2(ax, v + 0.06), r = hypot(ax, v + 0.06);
        const fan = egg(x, v - 0.34, n - 0.42, 0.36, 0.34, 0.28);
        add(fan < 0.06 ? fan - 0.02 * cos(t * 15) * smooth(0.2, 0.5, r) : fan, 4);
        // Brows: three feathers a side, swept up from the third eye.
        add(limb(ax, v, n, 0.12, -0.02, 0.7, 0.4, 0.2, 0.64, 0.085, 0.12), 7);
        melt(limb(ax, v, n, 0.32, 0.16, 0.64, 0.56, 0.6, 0.64, 0.11, 0.015), 0.04, 7);
        melt(limb(ax, v, n, 0.36, 0.14, 0.62, 0.7, 0.46, 0.56, 0.1, 0.015), 0.025, 7);
        melt(limb(ax, v, n, 0.36, 0.08, 0.6, 0.76, 0.26, 0.48, 0.085, 0.015), 0.025, 7);
        // The third eye in its loop.
        const g = hypot(x / 0.13, (v - 0.13) / 0.2);
        add(hypot((g - 1) * 0.14, n - 0.74) - 0.05, 5);
        add(egg(x, v - 0.13, n - 0.7, 0.11, 0.17, 0.1), 6);
      }
      // Slit eyes.
      const a = (ax - 0.32) * 0.95 + (v + 0.05) * 0.32, b = (v + 0.05) * 0.95 - (ax - 0.32) * 0.32;
      carve(egg(a, b + 0.01, n - 0.66, 0.2, 0.08, 0.14), 0.02, 14);
      add(egg(a, b + 0.01, n - 0.52, 0.17, 0.062, 0.08), 10);
      if (v > 0.25) add(v - 0.1, 8);
      else {
        // Muzzle, with the lips swept out to the cheeks.
        melt(egg(x, v + 0.18, n - 0.6, 0.2, 0.15, 0.2), 0.05, 8);
        melt(tube(ax, v, n, [0.08, -0.3, 0.7, 0.12, 0.3, -0.27, 0.6, 0.1, 0.5, -0.17, 0.5, 0.09, 0.66, -0.08, 0.42, 0.03]), 0.05, 8);
        add(egg(x, v + 0.2, n - 0.82, 0.13, 0.08, 0.08), 9);
        // Mouth: dark behind small teeth and the two tusks.
        add(egg(x, v + 0.47, n - 0.46, 0.46, 0.13, 0.16), 14);
        add(egg(every(x, 5, 0.11), v + 0.44, n - 0.6, 0.055, 0.075, 0.06), 11);
        add(tube(ax, v, n, TANUKI_TUSK), 11);
        add(limb(ax, v, n, 0.4, -0.46, 0.68, 0.36, -0.3, 0.74, 0.075, 0.02), 11);
        // Chin.
        add(smax(egg(x, v + 0.62, n - 0.36, 0.5, 0.19, 0.26), v + 0.5, 0.05), 12);
        add(limb(x, v, n, 0, -0.62, 0.54, 0, -0.88, 0.62, 0.17, 0.025), 13);
      }
    }
  }
  return max(dist(), -z) * k;
}, { name: 'Unlimited Store: Tanuki', step: 0.6, defaults: { slot: '#1a181c' } });

// --- P.Craft Studio: Limited Raffle: Master Rua Resculpt ------------------------------------------------
// An old turtle master: a frowning face with a pointed beard, a cloud scroll headband over a bald knob,
// woolly hair, scaly sleeves and a pipe, all under a dark patterned shell.

const ruaLump = (u, w) => { const j = floor(w), p = u + 0.5 * (j & 1), q = p - floor(p) - 0.5, r = w - j - 0.5; return max(0, 1 - 4 * (q * q + r * r)); };
const RUA_PATCH = [-0.62, 0.72, 0.2, -0.2, 0.86, 0.18, 0.28, 0.86, 0.2, 0.7, 0.7, 0.2, 0.9, 0.3, 0.18, -0.92, 0.32, 0.18, 0.92, -0.12, 0.14];
const RUA_SCROLL = [0.18, 0.12, 0.92, 0.05, 0.32, 0.18, 0.86, 0.065, 0.46, 0.26, 0.76, 0.075, 0.54, 0.42, 0.72, 0.06, 0.54, 0.62, 0.74, 0.012];

model('f7338c4f', 'P.Craft Studio', 'Limited Raffle - Master Rua Resculpt', 'body patch hair knob face eye band scroll helm beard sleeve bar pipe slot', { patch: 'body', knob: 'face', helm: 'band', scroll: 'hair', bar: 'pipe', pipe: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.32, 1.3, 0.26, 0.3), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (dist() < 0.05 && z > 0.5) {
    let d = 9;
    for (let i = 0; i < RUA_PATCH.length; i += 3) d = min(d, hypot(x - RUA_PATCH[i], y - RUA_PATCH[i + 1]) - RUA_PATCH[i + 2]);
    d += 0.03 * sin(z * 17 + x * 9);
    swell(-0.03 * smooth(0.03, -0.01, d));
    paint(d, 1);
  }
  if (n > -0.4) {
    // Hood of the shell, then the hair in woolly lumps.
    add(hypot(max(abs(hypot(x, (v - 0.1) * 0.94) - 0.78) - 0.02, 0), n - 0.24, max(0, -v - 0.1)) - 0.1, 0);
    const h = egg(x, v - 0.3, n - 0.26, 0.66, 0.64, 0.42);
    if (h < 0.09) {
      add(h - 0.07 * ruaLump(atan2(x, v - 0.1) * 3.4, hypot(x, v - 0.1) * 5.6) + 0.02, 2);
    } else add(h - 0.05, 2);
    if (n > 0) {
      // Sleeves.
      const sl = egg(ax - 0.76, v + 0.34, n - 0.2, 0.3, 0.5, 0.32);
      add(sl < 0.09 ? sl - 0.075 * ruaLump(ax * 5.2, v * 5.6) + 0.025 : sl - 0.05, 10);
      add(tube(ax, v, n, [0, -0.9, 0.4, 0.075, 0.42, -0.88, 0.38, 0.075, 0.6, -0.78, 0.36, 0.09, 0.66, -0.68, 0.34, 0.05]), 11);
      // Face.
      add(egg(x, v - 0.02, n - 0.4, 0.48, 0.68, 0.43), 4);
      add(ball(x, v - 0.47, n - 0.72, 0.23), 3);
      carve(egg((ax - 0.27) * 0.96 + (v - 0.04) * 0.26, (v - 0.04) * 0.96 - (ax - 0.27) * 0.26, n - 0.84, 0.19, 0.11, 0.18), 0.03, 13);
      add(egg((ax - 0.27) * 0.96 + (v - 0.03) * 0.26, (v - 0.03) * 0.96 - (ax - 0.27) * 0.26, n - 0.76, 0.155, 0.095, 0.09), 5);
      if (v > 0.4) add(v - 0.24, 4);
      else {
        melt(limb(x, v, n, 0, 0.14, 0.78, 0, -0.08, 0.86, 0.08, 0.11), 0.05, 4);
        melt(egg(ax - 0.13, v + 0.1, n - 0.8, 0.1, 0.08, 0.1), 0.04, 4);
        melt(tube(ax, v, n, [0.16, -0.06, 0.8, 0.05, 0.32, -0.14, 0.7, 0.06, 0.36, -0.3, 0.62, 0.05]), 0.05, 4);
        // The mouth: a heavy lip turned down at the corners.
        melt(tube(ax, v, n, [0, -0.25, 0.84, 0.095, 0.18, -0.29, 0.78, 0.095, 0.3, -0.42, 0.64, 0.07]), 0.03, 4);
        carve(tube(ax, v, n, [0, -0.36, 0.92, 0.028, 0.16, -0.39, 0.86, 0.028, 0.3, -0.52, 0.68, 0.025]), 0.015, 13);
        add(limb(x, v, n, 0, -0.48, 0.68, 0, -0.76, 0.8, 0.2, 0.03) - 0.012 * cos(x * 44), 9);
      }
      if (v < -0.16) add(0.02 - v, 4);
      else {
        // Headband with a scroll curled up on each side.
        add(tube(ax, v, n, [0, 0.3, 0.88, 0.1, 0.26, 0.31, 0.78, 0.11, 0.46, 0.36, 0.56, 0.11]), 6);
        add(limb(ax, v, n, 0.18, 0.32, 0.78, 0.3, 0.5, 0.74, 0.07, 0.02), 6);
        add(tube(ax, v, n, RUA_SCROLL), 7);
        add(egg(ax - 0.17, v - 0.17, n - 0.9, 0.13, 0.125, 0.08), 7);
        if (material() === 7 && ax < 0.3 && dist() < 0.04) {
          const p = ax - 0.17, q = v - 0.17, r = hypot(p, q), a = atan2(q, p) / (2 * PI);
          swell(-0.035 * smooth(0.02, 0.004, abs(r - 0.035 - 0.05 * (a + 0.5))));
        }
      }
      // Cheek guards.
      add(tube(ax, v, n, [0.54, 0.24, 0.48, 0.09, 0.53, -0.06, 0.54, 0.1, 0.47, -0.36, 0.58, 0.1, 0.38, -0.62, 0.64, 0.035]), 8);
      // The pipe, cut off flat.
      const a = (x - 0.76) * 0.42 + (n - 0.42) * 0.9, b = (x - 0.76) * 0.9 - (n - 0.42) * 0.42;
      add(smax(hypot(b, v + 0.68) - 0.12, abs(a) - 0.24, 0.03), 12);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Master Rua Resculpt', step: 0.6, defaults: { slot: '#1a181c' } });

// --- Frumpzkeys: Omen v1 ----------------------------------------------------------------------------
// A skull with long teeth rising out of a cogwheel that lies on a plain Cherry key.

model('571f8011', 'Frumpzkeys', 'Omen v1', 'body gear well skull hole', { gear: 'body', well: 'body', skull: 'gear' }, (x, y, z) => {
  const w = y - 0.04;
  begin();
  add(cap(x, y, z, 0.68, 0.06, 0, 0.94), 0);
  if (z > 0.6) {
    const r = hypot(x, w), t = atan2(x, w) * 20 / (2 * PI);
    const tooth = smooth(0.32, 0.18, abs(t - round(t)));
    add(smax(r - 0.74 - 0.11 * tooth, abs(z - 0.96) - 0.075, 0.03), 1);
    carve(egg(x, w, z - 1.1, 0.58, 0.6, 0.18), 0.03, 2);
    // The skull lies a little askew, crown up to the left.
    const k = 1.1, e = w + 0.01, p = (x * 0.96 + e * 0.28) / k, q = (e * 0.96 - x * 0.28) / k, a = abs(p), h = (z - 0.98) / k;
    add(egg(p, q - 0.13, h - 0.08, 0.36, 0.38, 0.36) * k, 3);
    melt(egg(a - 0.22, q + 0.1, h - 0.14, 0.13, 0.11, 0.16) * k, 0.06, 3);
    melt(box(p, q + 0.28, h - 0.06, 0.24, 0.2, 0.25, 0.13) * k, 0.09, 3);
    if (h > 0) {
      carve(egg((a - 0.17) * 0.95 - q * 0.3, q * 0.95 + (a - 0.17) * 0.3, h - 0.42, 0.125, 0.105, 0.17) * k, 0.03, 4);
      carve(max(poly(a, q, [0, -0.1, 0.07, -0.2, 0.03, -0.22, 0, -0.18]), 0.24 - h) * k, 0.015, 4);
      melt(limb(a, q, h, 0.03, 0.07, 0.42, 0.26, 0.16, 0.32, 0.045, 0.03) * k, 0.04, 3);
      if (q < -0.2) carve(max(abs(abs(every(p, 5, 0.1)) - 0.05) - 0.015, abs(q + 0.35) - 0.1 + 0.6 * p * p, 0.2 - h) * k, 0.01, 4);
    }
  }
  return dist();
}, { step: 0.6, defaults: { hole: '#1a181b' } });

// --- Frumpzkeys: Cherry Blank v2 ---------------------------------------------------------------------
// A low Cherry blank with round corners on top, cast in two colors.

model('206ce6d5', 'Frumpzkeys', 'Cherry Blank v2', 'body top', { top: 'body' }, (x, y, z) => {
  const t = clamp(z / 0.98), r = 0.08 + 0.12 * t, w = y - 0.05 * t;
  const a = abs(x) - 1 + 0.33 * t + r, b = abs(w) - 1 + 0.25 * t + r, u = min(1, abs(x) / 0.66);
  begin();
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94, (z - 0.98 - 0.07 * w + 0.07 * (1 - u * u)) * 0.97, 0.09), -z, 0.04), 0);
  paint(0.6 - z, 1);
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Leafkey v2 ----------------------------------------------------------------------------
// A clear Cherry blank with round corners. The block inside fills most of it, and a big hemp leaf with toothed edges floats on top.

const leafkeyTwoLeaflet = [[0, 0.8, 0.1], [0.4, 0.56, 0.088], [0.57, 0.1, 0.078], [0.32, -0.13, 0.05]];
const leafkeyTwoLeaf = (ax, w) => {
  let d = line(ax, w, 0, 0, 0, -0.24, 0.026);
  for (const [a, b, r] of leafkeyTwoLeaflet) {
    const l = a * a + b * b, t = clamp((ax * a + w * b) / l);
    d = min(d, hypot(ax - a * t, w - b * t) - r * (t < 0.5 ? 0.12 + 1.76 * t : 2 * (1 - t)) - 0.007 * sin(t * 44));
  }
  return d;
};

model('26e47205', 'Frumpzkeys', 'Leafkey v2', 'body block leaf', { block: 'body' }, (x, y, z) => {
  const t = clamp(z / 1.02), r = 0.06 + 0.12 * t, w = y - 0.05 * t;
  const a = abs(x) - 1 + 0.32 * t + r, b = abs(w) - 1 + 0.27 * t + r, u = min(1, abs(x) / 0.68);
  begin();
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94, (z - 1.02 - 0.05 * w + 0.06 * (1 - u * u)) * 0.97, 0.07), -z, 0.04), 0);
  if (z > 0.3) {
    const ax = abs(x), q = y - 0.04;
    paint(max(rect(x, q + 0.02, 0.6, 0.62, 0.1), 0.88 - z), 1);
    // The walls of the block, seen through the sides.
    const s = abs(y) > ax ? ax : abs(q);
    paint(max(s - 0.74, 0.46 + 0.1 * s * s - z, z - 0.92), 1);
    if (z > 0.85) paint(leafkeyTwoLeaf(ax, q + 0.23), 2);
  }
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Cherry Blank v4 -------------------------------------------------------------------------
// A Cherry blank with knife-sharp edges and a scoop from side to side.

model('c90f43e0', 'Frumpzkeys', 'Cherry Blank v4', 'body top', { top: 'body' }, (x, y, z) => {
  const t = clamp(z), r = 0.05 + 0.03 * t, w = y - 0.06 * t;
  const a = abs(x) - 1 + 0.34 * t + r, b = abs(w) - 1 + 0.27 * t + r, u = min(1, abs(x) / 0.66);
  begin();
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94, (z - 1 - 0.06 * w + 0.09 * (1 - u * u)) * 0.97, 0.025), -z, 0.03), 0);
  paint(0.8 - z, 1);
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Keychompa v1 ------------------------------------------------------------------------------
// A chinchompa flopped over a low key: head and front paws hang down the front with the ears laid back,
// a stub of a tail stands up behind, and there is a round patch on its back.

const CHOMPA_LEG = [0.5, -0.46, 0.84, 0.24, 0.6, -0.74, 0.7, 0.19, 0.64, -0.86, 0.46, 0.13];
const CHOMPA_HIND = [0.52, 0.5, 0.82, 0.24, 0.66, 0.66, 0.7, 0.18, 0.72, 0.78, 0.52, 0.12];

model('f8afac0b', 'Frumpzkeys', 'Keychompa v1', 'body fur spot eye', { fur: 'body', spot: 'fur', eye: 'spot' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.16, 0, 0.8), 0);
  if (z < 0.1) return dist();
  add(smax(egg(x, y - 0.06, z - 0.64, 0.84, 0.88, 0.68), 0.66 - z, 0.08), 1);
  melt(tube(ax, y, z, CHOMPA_LEG), 0.12, 1);
  melt(tube(ax, y, z, CHOMPA_HIND), 0.12, 1);
  // Tail.
  melt(limb(x, y, z, 0, 0.74, 0.96, 0, 0.92, 1.34, 0.2, 0.23), 0.14, 1);
  if (y < 0) {
    melt(tube(x, y, z, [0, -0.46, 1.0, 0.3, 0, -0.78, 0.9, 0.3, 0, -0.96, 0.64, 0.18, 0, -1.0, 0.48, 0.12]), 0.08, 1);
    // Ears flat along the head, each with a hollow.
    add(tube(ax, y, z, [0.18, -1.02, 0.72, 0.05, 0.29, -0.84, 0.95, 0.125, 0.26, -0.5, 1.15, 0.05]), 1);
    carve(tube(ax, y, z, [0.22, -1.08, 0.82, 0.02, 0.32, -0.94, 1.05, 0.06, 0.29, -0.58, 1.23, 0.03]), 0.03, 1);
    carve(ball(ax - 0.14, y + 1.14, z - 0.58, 0.05), 0.02, 3);
  }
  if (z > 0.9) paint(hypot(x, y - 0.1) - 0.38, 2);
  return dist();
}, { step: 0.7 });

// --- Frumpzkeys: Serenity v1 ---------------------------------------------------------------------------------
// A clear Cherry blank with round corners. A thick peace sign lies on the block cast into its upper half.

const serenitySign = (ax, w) => min(abs(hypot(ax, w) - 0.46) - 0.05, max(min(ax - 0.05, line(ax, w, 0, 0, 0.33, -0.33, 0.05)), hypot(ax, w) - 0.46));

model('42170556', 'Frumpzkeys', 'Serenity v1', 'body block sign', { block: 'body' }, (x, y, z) => {
  const t = clamp(z / 1.02), r = 0.06 + 0.12 * t, w = y - 0.05 * t;
  const a = abs(x) - 1 + 0.32 * t + r, b = abs(w) - 1 + 0.27 * t + r, u = min(1, abs(x) / 0.68);
  begin();
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94, (z - 1.02 - 0.05 * w + 0.06 * (1 - u * u)) * 0.97, 0.07), -z, 0.04), 0);
  if (z > 0.3) {
    const ax = abs(x), q = y - 0.04, s = abs(y) > ax ? ax : abs(q);
    paint(max(rect(x, q, 0.58, 0.62, 0.08), 0.88 - z), 1);
    paint(max(s - 0.72, 0.52 + 0.12 * s * s - z, z - 0.92), 1);
    if (z > 0.85) paint(serenitySign(ax, q - 0.05), 2);
  }
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Leafkey v3 --------------------------------------------------------------------------------------
// The leaf again in a taller, squarer key, clear only along the edges, with the color carried all the way down.

model('51e34293', 'Frumpzkeys', 'Leafkey v3', 'body block leaf', { block: 'body' }, (x, y, z) => {
  const t = clamp(z / 1.12), r = 0.05 + 0.12 * t, w = y - 0.06 * t;
  const a = abs(x) - 1 + 0.3 * t + r, b = abs(w) - 1 + 0.24 * t + r, u = min(1, abs(x) / 0.7);
  begin();
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.95, (z - 1.12 - 0.06 * w + 0.05 * (1 - u * u)) * 0.97, 0.06), -z, 0.04), 0);
  if (z > 0.9) {
    const ax = abs(x), q = y - 0.05;
    paint(rect(x, q + 0.0, 0.58, 0.64, 0.04), 1);
    paint(leafkeyTwoLeaf(ax, q + 0.23), 2);
  }
  return dist();
}, { step: 0.8 });

// --- Level caps: Harvester ----------------------------------------------------------------------------------------
// A square skull set like a screen into a block of wrinkled hide: lidded eyes, a row of upper teeth that ends
// in the open, and a wide cracked jaw. Small round eyes grow out of the hide.

const HARVEST_WART = [0.94, 0.5, 0.12, 0.1, 0.99, 0.02, 0.02, 0.09, 0.94, -0.56, 0.06, 0.1, -0.98, 0.2, 0.04, 0.09, -0.95, -0.52, 0.06, 0.1];

model('32b2e0f2', 'Level caps', 'Harvester', 'body face jaw lid eye wart slot', { jaw: 'face', lid: 'face', wart: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = (v + 0.08) * 1.06;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.16, 0.26, 0.16), 0);
  if (dist() > 0.7) return dist() - 0.45;
  // Folds in the hide, running around the face.
  if (n > -0.5) melt(hypot(max(abs(rect(x, w, 0.78, 0.84, 0.2)) - 0.04, 0), n - 0.24) - 0.12, 0.1, 0);
  if (dist() < 0.06) {
    const f = noise(x * 2.2, y * 2.2, z * 2.2, 5), g = sin(v * 7 + f * 16 + ax * 4);
    swell(0.022 * g * smooth(0.66, 0.84, max(ax, abs(w))) * smooth(0.05, 0.4, z));
  }
  for (let i = 0; i < 20; i += 4) {
    const a = x - HARVEST_WART[i], b = v - HARVEST_WART[i + 1], c = n - HARVEST_WART[i + 2], r = HARVEST_WART[i + 3];
    const d = hypot(a, b, c);
    melt(d - r - 0.035, 0.08, 0);
    add(hypot(a - 0.05 * sign(x), b, c - 0.05) - r, 5);
  }
  if (n > 0) {
    carve(max(rect(x, w, 0.72, 0.76, 0.14), 0.16 - n), 0.03, 6);
    // The face plate: forehead, sockets, nose, cheeks.
    add(box(x, w - 0.16, n - 0.18, 0.66, 0.55, 0.22, 0.12), 1);
    add(box(ax - 0.55, w + 0.2, n - 0.16, 0.11, 0.42, 0.2, 0.08), 1);
    melt(limb(ax, w, n, 0.12, 0.42, 0.4, 0.5, 0.47, 0.34, 0.08, 0.07), 0.08, 1);
    carve(box(ax - 0.33, w - 0.24, n - 0.46, 0.24, 0.19, 0.2, 0.15), 0.03, 6);
    add(egg(ax - 0.33, w - 0.24, n - 0.3, 0.19, 0.155, 0.09), 3);
    add(egg(ax - 0.32, w - 0.24, n - 0.38, 0.105, 0.095, 0.08), 4);
    melt(limb(x, w, n, 0, 0.36, 0.38, 0, 0.12, 0.5, 0.06, 0.09), 0.08, 1);
    carve(max(poly(ax, w, [0, 0.14, 0.12, -0.07, 0.06, -0.13, 0, -0.06]), 0.3 - n), 0.02, 6);
    melt(egg(ax - 0.4, w + 0.06, n - 0.38, 0.2, 0.11, 0.12), 0.08, 1);
    // Mouth: a dark gap, upper teeth hanging into it, the jaw below and up the sides.
    carve(max(rect(x, w + 0.36, 0.5, 0.14, 0.05), 0.28 - n), 0.03, 6);
    const i = round(clamp(x / 0.19, -2, 2)), j = x - 0.19 * i;
    add(egg(j, w + 0.2 - 0.03 * (i & 1), n - 0.34, 0.105, 0.17, 0.13), 1);
    add(smax(box(x, w + 0.59 - 0.14 * x * x, n - 0.28, 0.64, 0.16, 0.2, 0.09), ax - 0.66, 0.05), 2);
    melt(tube(ax, w, n, [0.3, -0.5, 0.42, 0.08, 0.52, -0.42, 0.38, 0.085, 0.6, -0.14, 0.32, 0.06]), 0.06, 2);
    // The crack.
    if (dist() < 0.05 && x > 0 && w < -0.36) swell(-0.05 * smooth(0.028, 0.008, abs(x - 0.26 - 0.03 * sin(w * 38))));
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { slot: '#17151a' } });

// --- Level caps: Level x Rubrehose: Loosquatch ---------------------------------------------------------------
// A rubber hose character dancing in a window sunk into the top of a tall key. The gloves hold on to the frame.

const LOOSQUATCH_ARMS = [0.14, 0.3, 0.1, 0.075, 0.36, 0.42, 0.14, 0.07, 0.54, 0.34, 0.2, 0.065];
const LOOSQUATCH_ARM = [-0.08, 0.2, 0.1, 0.075, -0.26, 0.08, 0.12, 0.07, -0.42, 0.1, 0.16, 0.065, -0.54, 0.22, 0.2, 0.06];
const LOOSQUATCH_THIGH = [0.14, -0.22, 0.12, 0.13, -0.12, -0.12, 0.17, 0.1, -0.3, -0.12, 0.18, 0.085, -0.36, -0.28, 0.15, 0.08, -0.42, -0.46, 0.1, 0.07];
const LOOSQUATCH_LEG = [0.2, -0.2, 0.08, 0.12, 0.2, -0.42, 0.07, 0.085, 0.36, -0.64, 0.05, 0.075];

model('ecc3d950', 'Level caps', 'Level x Rubrehose - Loosquatch', 'body pit fur horn face eye glove shoe mouth', { shoe: 'glove', horn: 'glove' }, (x, y, z) => {
  const g = y - 0.08, h = z - 1.02 - 0.12 * g;
  begin();
  const t = clamp(z / 1.1), r = 0.1 + 0.12 * t, a = abs(x) - 1 + 0.22 * t + r, b = abs(y - 0.08 * t) - 1 + 0.18 * t + r;
  add(smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.96, h - 0.1, 0.12), -z, 0.04), 0);
  const far = max(abs(x) - 0.86, abs(g) - 0.8, h - 0.36, -0.3 - h);
  if (far > 0.15) add(far, 2);
  else {
    carve(max(rect(x, g, 0.58, 0.64, 0.16), -0.16 - h), 0.05);
    if (h < 0.02) paint(max(rect(x, g, 0.585, 0.645, 0.16), h + 0.1), 1);
    const q = h + 0.1;
    // Body, legs, arms.
    add(egg(x - 0.17, g + 0.08, q - 0.1, 0.21, 0.27, 0.19), 2);
    melt(limb(x, g, q, 0.04, 0.3, 0.1, 0.14, 0.06, 0.1, 0.12, 0.18), 0.08, 2);
    melt(tube(x, g, q, LOOSQUATCH_THIGH), 0.05, 2);
    melt(tube(x, g, q, LOOSQUATCH_LEG), 0.05, 2);
    melt(tube(x, g, q, LOOSQUATCH_ARMS), 0.03, 2);
    melt(tube(x, g, q, LOOSQUATCH_ARM), 0.03, 2);
    // Head: horns, eyes that touch, a wide muzzle.
    const u = x + 0.02, s = abs(u), k = g - 0.42;
    add(egg(u, k - 0.07, q - 0.18, 0.23, 0.25, 0.18), 2);
    add(tube(s, k, q, [0.15, 0.16, 0.18, 0.07, 0.29, 0.14, 0.2, 0.065, 0.34, 0.27, 0.24, 0.025]), 3);
    add(egg(s - 0.085, k - 0.01, q - 0.3, 0.105, 0.16, 0.1), 4);
    add(egg(s - 0.14, k + 0.17, q - 0.3, 0.13, 0.095, 0.11), 4);
    add(egg(s - 0.082, k - 0.02, q - 0.38, 0.05, 0.11, 0.06), 5);
    add(limb(u, k, q, -0.08, -0.21, 0.4, 0.08, -0.21, 0.4, 0.02), 8);
    // Gloves: a cuff, a palm and fingers, on the frame at each side.
    add(egg(x + 0.6, g - 0.28, q - 0.24, 0.13, 0.12, 0.09), 6);
    add(limb(x, g, q, -0.64, 0.34, 0.24, -0.7, 0.48, 0.22, 0.05, 0.04), 6);
    add(limb(x, g, q, -0.58, 0.36, 0.26, -0.58, 0.5, 0.24, 0.05, 0.04), 6);
    add(limb(x, g, q, -0.68, 0.28, 0.24, -0.8, 0.36, 0.2, 0.05, 0.04), 6);
    add(limb(x, g, q, -0.62, 0.2, 0.24, -0.66, 0.08, 0.22, 0.05, 0.045), 6);
    add(egg(x - 0.64, g - 0.32, q - 0.24, 0.13, 0.12, 0.09), 6);
    add(limb(x, g, q, 0.68, 0.36, 0.24, 0.77, 0.45, 0.21, 0.05, 0.04), 6);
    add(limb(x, g, q, 0.7, 0.3, 0.24, 0.81, 0.32, 0.2, 0.05, 0.04), 6);
    add(limb(x, g, q, 0.65, 0.26, 0.24, 0.68, 0.08, 0.22, 0.05, 0.045), 6);
    // Shoe, pressed flat against the left side.
    add(tube(x, g, q, [-0.55, -0.24, 0.16, 0.055, -0.52, -0.42, 0.16, 0.085, -0.45, -0.58, 0.13, 0.08]), 7);
  }
  return dist();
}, { name: 'Level x Rubrehose: Loosquatch', step: 0.7, defaults: { mouth: '#1c1a1e', eye: '#f0e040' } });

// --- Level caps: N’yar ------------------------------------------------------------------------------
// A skull with a gem on its brow looks out of a knobbly hood; bones and little skulls are heaped under its chin.

const nyarHeap = [-0.62, -0.92, 0.4, 0.21, -0.22, -1.0, 0.26, 0.2, 0.18, -0.99, 0.36, 0.2, 0.55, -0.96, 0.24, 0.2, 0.86, -0.84, 0.4, 0.2, -0.66, -0.95, 0.16, 0.17, 0.2, -1.02, 0.12, 0.15, 0.98, -0.42, 0.3, 0.18], nyarNose = cos(0.3), nyarNoseS = sin(0.3);

model('9a6540f6', 'Level caps', 'N’yar', 'body cave skull jaw tooth gem bone heap', { cave: 'body', jaw: 'skull', tooth: 'skull', gem: 'skull', bone: 'skull', heap: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(cap(x, y, z, 0.9, 0.2, 0, 1.66), disc(x, z - 0.42, 1.02, 1.22), 0.14), n - 0.66, 0.16), 0);
  const out = min(dist(), ball(x, y + 0.3, z - 0.7, 1.05));
  if (out > 0.3) return out - 0.1;
  if (dist() < 0.1) swell(0.16 * (noise(x * 4.6, y * 4.6, z * 4.6, 7) - 0.45));
  // Gems set into the sides of the hood.
  for (const [a, b, c, r] of [[0.97, 0.05, 0.72, 0.12], [0.92, 0.5, 1.0, 0.1], [0.98, 0.42, 0.42, 0.09]]) add(ball(ax - a, y - b, z - c, r), 5);
  if (n > -0.3) {
    const arch = disc(x * (1 + 0.3 * max(v - 0.2, 0)), v - 0.12, 0.78, 0.9);
    melt(hypot(arch - 0.06, n - 0.58) - 0.08 - 0.07 * sin(13 * atan2(v - 0.1, x) + 3 * x), 0.05, 0);
    carve(smax(arch, 0.02 - n, 0.1), 0.05, 1);
    // The skull: a narrow forehead between two dark hollows, wide cheekbones, a heavy jaw.
    add(egg(x, v - 0.5, n - 0.3, 0.34, 0.36, 0.38), 2);
    melt(egg(x, v - 0.2, n - 0.42, 0.3, 0.42, 0.34), 0.12, 2);
    melt(limb(ax, v, n, 0.12, 0.08, 0.58, 0.56, 0.1, 0.46, 0.18, 0.17), 0.07, 2);
    melt(limb(ax, v, n, 0.58, 0.1, 0.42, 0.7, 0.24, 0.2, 0.09, 0.06), 0.04, 2);
    melt(egg(x, v + 0.12, n - 0.46, 0.38, 0.2, 0.3), 0.08, 2);
    if (n > 0.2) {
      const p = ax - 0.09, q = v - 0.13;
      carve(egg(p * nyarNose + q * nyarNoseS, q * nyarNose - p * nyarNoseS, n - 0.76, 0.075, 0.15, 0.2), 0.02, 1);
      carve(ball(ax - 0.43, v - 0.08, n - 0.68, 0.125), 0.03, 1);
    }
    melt(egg(x, v + 0.48, n - 0.46, 0.42, 0.29, 0.38), 0.03, 3);
    const w = every(x, 6, 0.115), o = n - 0.68 + 0.75 * x * x;
    carve(max(disc(x, v + 0.29, 0.42, 0.045), 0.4 - n), 0.02, 1);
    add(box(w, v + 0.2, o - 0.06, 0.052, 0.1, 0.1, 0.035), 4);
    add(box(w, v + 0.36, o - 0.09, 0.052, 0.065, 0.09, 0.035), 4);
    add(egg(x, v - 0.6, n - 0.6, 0.19, 0.13, 0.15), 5);
    // Fingers of the hood on one side, bare bones on both.
    melt(tube(x, v, n, [1.0, 0.18, 0.36, 0.15, 0.9, -0.06, 0.6, 0.15, 0.62, -0.26, 0.74, 0.1]), 0.04, 0);
    melt(ball(x - 0.98, v + 0.2, n - 0.42, 0.15), 0.04, 0);
    add(tube(x, v, n, [-0.86, -0.2, 0.52, 0.1, -0.76, -0.4, 0.62, 0.07, -0.66, -0.66, 0.6, 0.11]), 6);
    add(tube(x, v, n, [0.98, -0.42, 0.22, 0.11, 0.82, -0.5, 0.46, 0.07, 0.62, -0.62, 0.56, 0.11]), 6);
  }
  // The heap.
  if (z < 0.8) for (let i = 0; i < nyarHeap.length; i += 4) {
    const a = x - nyarHeap[i], b = y - nyarHeap[i + 1], c = z - nyarHeap[i + 2], r = nyarHeap[i + 3], d = ball(a, b, c, r);
    if (d > 0.12) { add(d, 7); continue; }
    add(egg(a, b, c - 0.03, r, r, r * 0.92), 7);
    melt(box(a, b + r * 0.55, c + r * 0.7, r * 0.5, r * 0.4, r * 0.4, 0.04), 0.03, 7);
    carve(ball(abs(a) - r * 0.42, b + r * 0.85, c - r * 0.1, r * 0.34), 0.02, 1);
    carve(ball(a, b + r * 1.0, c + r * 0.36, r * 0.17), 0.01, 1);
  }
  return dist();
}, { step: 0.7 });

// --- Level caps: ‘Nati Bear --------------------------------------------------------------------------
// A shaggy bear with a cap pulled down over its eyes; an all-seeing eye between two pleated bands on the cap, the muzzle wide open below.

const natiTri = [0, 0.96, 0.52, 0.26, -0.52, 0.26], natiBand = [0.1, 0.84, 0.5, 1.02, 0.82, 0.92, 1.0, 0.56, 0.9, 0.4, 0.42, 0.34];

model('e12fcd2a', 'Level caps', '‘Nati Bear', 'body hat ear inner tri pupil band muzzle nose mouth tongue', { ear: 'body', inner: 'ear', muzzle: 'body', band: 'tri', tri: 'hat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.2, 0.32, 0.16), 0);
  const out = min(dist(), ball(x, y - 0.1, z - 0.85, 1.12));
  if (out > 0.25) return out;
  if (dist() < 0.07 && (v < 0.1 || z < 0.7)) { const k = noise(x * 3, y * 3, z * 3, 3), j = noise(x * 3, y * 3, z * 3, 9); swell(0.06 * (scales((n > 0.2 ? x : y) + 0.34 * k, v + 0.3 * j, 0.17, 0.3) - 0.45)); }
  // Ears.
  const e = hypot(ax - 0.84, v - 0.84);
  add(smax(e - 0.28, abs(n - 0.2) - 0.11, 0.08), 2);
  carve(egg(ax - 0.85, v - 0.85, n - 0.36, 0.18, 0.18, 0.14), 0.03, 3);
  // The cap, with a point at the top and a brim.
  const h = smax(smax(smax(cap(x * 0.95, y, z, 0.92, 0.14, 0, 1.6), n - 0.54 + 0.2 * ax * ax, 0.1), v - 1.16 + 0.34 * ax, 0.1), max(0.03 - v, 0.6 - z), 0.05);
  add(h, 1);
  melt(smax(smax(cap(x * 0.92, y * 0.97, z, 0.95, 0.1, 0, 1.6), n - 0.6 + 0.16 * ax * ax, 0.08), max(abs(v - 0.1) - 0.08, 0.55 - z), 0.06), 0.06, 1);
  if (n > 0.1) {
    if (v > 0.1) {
      // Two bands, pleated.
      const b = poly(ax, v, natiBand);
      if (b < 0.1) raise(b, 0.055 + 0.022 * sin(17 * (v * 0.8 - ax * 0.62)), 6, 0.03);
      const t = poly(x, v, natiTri);
      if (t < 0.1) raise(t, 0.09, 4, 0.03);
      melt(egg(x, v - 0.5, n - 0.6, 0.23, 0.14, 0.1), 0.03, 4);
      carve(egg(x, v - 0.5, n - 0.74, 0.16, 0.085, 0.1), 0.02, 4);
      add(egg(x, v - 0.5, n - 0.63, 0.1, 0.085, 0.09), 5);
    }
    if (v < 0.2) {
      // The muzzle.
      melt(egg(x, v + 0.44, n - 0.28, 0.53, 0.48, 0.36), 0.05, 7);
      melt(egg(ax - 0.21, v + 0.24, n - 0.52, 0.26, 0.17, 0.2), 0.04, 7);
      carve(egg(x, v + 0.57, n - 0.76, 0.29, 0.2, 0.34), 0.04, 9);
      melt(tube(ax, v, n, [0, -0.85, 0.6, 0.08, 0.24, -0.78, 0.58, 0.08, 0.37, -0.54, 0.52, 0.07]), 0.05, 7);
      add(egg(x, v + 0.64, n - 0.53, 0.2, 0.14, 0.14), 10);
      add(egg(x, v + 0.09, n - 0.68, 0.18, 0.12, 0.13), 8);
      melt(limb(x, v, n, 0, -0.1, 0.7, 0, -0.26, 0.66, 0.05, 0.03), 0.02, 8);
    }
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#1c1a1c', mouth: '#4a2024' } });

// --- Level caps: Nice Kream ------------------------------------------------------------------------
// Two scoops with a sly face in a waffle cup; the cup has hands, thumbs up. The front leans back, as on a sculpted key.

const kreamC = cos(0.66), kreamS = sin(0.66);

model('6821c0d7', 'Level caps', 'Nice Kream', 'body low drip cup hand eye slit nose pit', { low: 'body', drip: 'body', hand: 'body', pit: 'cup' }, (x, y, z) => {
  const ax = abs(x), w = 0.87 + 0.1 * z, Y = y - 0.39 * z, D = 0.97 - 0.4 * z;
  begin();
  // The cup, with waffle pits below a broad rim.
  add(smax(rect(x, Y, w, D, 0.18) * 0.8, max(-z, z - 0.8), 0.05), 3);
  if (dist() > 1.2) return dist() - 0.5;
  if (z < 0.5) {
    const front = abs(Y) - D > ax - w, u = (front ? x : Y) + 0.25 * (z - 0.2), e = front ? D - abs(Y) : w - ax;
    carve(max(rect(every(u, 4, 0.47), z - 0.24, 0.165, 0.14, 0.03), e - 0.1), 0.02, 8);
  }
  add(smax(smax(rect(x, Y, 1.04, D + 0.13, 0.2) * 0.8, y - 0.92, 0.1), max(0.47 - z, z - 0.83), 0.04), 3);
  add(hypot(max(smax(rect(x, Y, 1.0, D + 0.11, 0.2) * 0.8, y - 0.86, 0.1), -0.1), z - 0.83) - 0.075, 3);
  // Two scoops and a curl on top.
  if (z > 0.6) {
    add(smax(smax(rect(x, Y + 0.02, 1.07, D + 0.17, 0.32) * 0.8, y - 0.96, 0.2), abs(z - 1.06) - 0.27, 0.26), 1);
    add(smax(smax(rect(x, Y + 0.05, 1.0, D + 0.07, 0.32) * 0.8, y - 0.84, 0.2), abs(z - 1.38) - 0.17, 0.2), 0);
    melt(tube(x, y, z, [-0.24, 0.5, 1.46, 0.13, -0.02, 0.33, 1.54, 0.16, 0.15, 0.19, 1.58, 0.15]), 0.06, 0);
    if (dist() < 0.08) swell(0.07 * (noise(x * 5, y * 5, z * 6, 4) - 0.45));
    // The face sits just under the seam.
    const h = z - 1.12, p = h * kreamC + (y + 0.29) * kreamS, q = h * kreamS - (y + 0.29) * kreamC;
    if (q > -0.35 && abs(p) < 0.5) {
      const wave = 0.05 * sin(13 * x + 1) + 0.035 * sin(23 * x);
      melt(smax(rect(x, p - 0.02, 0.82, 0.27 + wave - 0.1 * ax, 0.1), abs(q - 0.02) - 0.08, 0.07), 0.05, 2);
      melt(egg(ax - 0.17, p + 0.14, q - 0.08, 0.2, 0.12, 0.1), 0.05, 2);
      const a = ax - 0.46, b = p - 0.12 + 0.9 * a * a + 0.1 * a;
      melt(smax(disc(a, b, 0.31, 0.2), abs(q) - 0.14, 0.05), 0.03, 2);
      add(smax(disc(a, b, 0.25, 0.14), abs(q) - 0.165, 0.03), 5);
      add(smax(disc(a, b, 0.18, 0.075), abs(q) - 0.185, 0.02), 6);
      add(smax((ax + abs(p) * 0.8) * 0.75 - 0.09, abs(q - 0.05) - 0.15, 0.03), 7);
    }
  }
  // Hands.
  if (y < -0.1 && z > 0.3 && z < 1.05) {
    const u = (z - 0.63) * kreamC + (y + 0.62) * kreamS, o = (z - 0.63) * kreamS - (y + 0.62) * kreamC;
    add(hypot(hypot(ax - 0.68, u) - 0.11, o) - 0.04, 3);
    add(tube(ax, u, o, [0.72, 0.03, 0.05, 0.07, 0.54, -0.05, 0.06, 0.13, 0.38, -0.09, 0.05, 0.16]), 4);
    melt(limb(ax, u, o, 0.44, -0.04, 0.06, 0.42, 0.21, 0.08, 0.085, 0.055), 0.03, 4);
  }
  return dist();
}, { step: 0.55, defaults: { nose: '#2a2628', slit: '#1c1a1c' } });

// --- Level caps: Pantera ---------------------------------------------------------------------------
// A big cat's head as a block, roaring: nose and eyes pushed up to the top edge, the rest all mouth, fangs and tongue.

const panteraC = cos(0.45), panteraS = sin(0.45);

model('763c7b10', 'Level caps', 'Pantera', 'body face eye pupil nose gum palate tongue tooth lip', { face: 'body', palate: 'gum', tongue: 'gum', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.2, 0.34, 0.14), 0);
  if (dist() > 0.52) return dist() - 0.42;
  if (dist() < 0.06) swell(0.02 * sin(16 * (n > 0.3 ? x : y) + 6 * noise(x * 3, y * 3, z * 3, 2)) * sin(9 * z + 4 * y));
  if (n > -0.3) {
    // The mouth, its lining and the roof.
    carve(smax(disc(x, v + 0.24, 0.76, 0.62), -0.06 - n, 0.12), 0.05, 5);
    add(smax(rect(x, v + 0.12, 0.36, 0.5, 0.1), n - 0.1 - 0.02 * sin(30 * v), 0.05), 6);
    melt(tube(ax, v, n, [0.3, 0.22, 0.3, 0.1, 0.36, -0.06, 0.16, 0.09, 0.42, -0.36, 0.14, 0.09]), 0.04, 7);
    melt(egg(ax - 0.64, v + 0.04, n - 0.14, 0.17, 0.18, 0.17), 0.05, 7);
    // Tongue, curling up at the tip.
    add(egg(x, v + 0.52, n - 0.24, 0.36, 0.23, 0.32) - (n > 0.3 ? 0.014 * sin(abs(x) * 24 + 1) : 0), 7);
    // Lower lip and jaw.
    melt(tube(ax, v, n, [0, -0.93, 0.38, 0.1, 0.46, -0.85, 0.36, 0.1, 0.82, -0.5, 0.28, 0.1, 0.9, -0.1, 0.2, 0.09]), 0.05, 9);
    // Upper lip: strands of fur sweeping up and out from the nose.
    const upper = v > -0.45, lower = v < 0.12, g = v > 0 && n > 0.2 ? 0.022 * sin(atan2(v - 0.72, ax) * 15 + 2 * sin(5 * hypot(x, v - 0.72))) : 0;
    if (v > -0.1) {
      add(egg(ax * 0.96 + (v - 0.36) * 0.26 - 0.36, (v - 0.36) * 0.96 - ax * 0.26 + 0.04, n - 0.38, 0.6, 0.25, 0.28) - g, 1);
      melt(egg(x, v - 0.32, n - 0.46, 0.34, 0.19, 0.24) - g, 0.05, 1);
      melt(limb(ax, v, n, 0.62, 0.52, 0.42, 0.98, 0.56, 0.3, 0.12, 0.05), 0.04, 1);
      // Brows, eyes and nose.
      melt(limb(ax, v, n, 0.1, 0.74, 0.46, 0.62, 1.0, 0.36, 0.13, 0.1), 0.06, 0);
      melt(limb(x, v, n, 0, 0.92, 0.36, 0, 0.62, 0.52, 0.12, 0.13), 0.06, 0);
      const p = ax - 0.42, q = v - 0.76, a = p * panteraC - q * panteraS, b = q * panteraC + p * panteraS;
      carve(egg(b, a, n - 0.6, 0.24, 0.15, 0.14), 0.03, 0);
      add(egg(b, a, n - 0.46, 0.2, 0.11, 0.13), 2);
      paint(max(disc(b, a, 0.13, 0.035), 0.4 - n), 3);
      add(smax(poly(ax, v, [0, 0.72, 0.17, 0.7, 0.2, 0.62, 0.06, 0.47, 0, 0.4]) - 0.03, abs(n - 0.56) - 0.16, 0.08), 4);
    }
    // Teeth.
    if (n < 0) return dist();
    const w = every(x, 6, 0.115), k = every(x, 4, 0.125);
    if (upper) {
      add(egg(w, v - 0.13, n - 0.54, 0.06, 0.09, 0.09), 8);
      add(tube(ax, v, n, [0.48, 0.24, 0.48, 0.12, 0.48, 0.04, 0.58, 0.11, 0.43, -0.2, 0.62, 0.03]), 8);
    }
    if (lower) {
      add(egg(k, v + 0.79, n - 0.42, 0.062, 0.1, 0.09), 8);
      add(tube(ax, v, n, [0.52, -0.78, 0.32, 0.14, 0.53, -0.6, 0.46, 0.11, 0.5, -0.4, 0.56, 0.035]), 8);
    }
    add(limb(ax, v, n, 0.78, 0.3, 0.4, 0.8, 0.12, 0.42, 0.1, 0.05), 8);
    add(limb(ax, v, n, 0.84, -0.26, 0.26, 0.76, -0.12, 0.4, 0.1, 0.05), 8);
    add(limb(ax, v, n, 0.74, -0.46, 0.3, 0.68, -0.3, 0.42, 0.1, 0.05), 8);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#1c1a1c' } });

// --- Level caps: Kobold Khan ------------------------------------------------------------------------
// A beast's head filling a frame of twisted rope: swept hair, a snarling brow, a mouth so wide that the teeth stand in a panel on either side of the muzzle.

const koboldC = cos(0.28), koboldS = sin(0.28), koboldTooth = [[0.52, 0.1, 0.49, -0.12], [0.67, 0.12, 0.61, -0.08], [0.77, -0.08, 0.58, -0.16], [0.74, -0.38, 0.54, -0.24]].map(([a, b, c, d]) => [a, b, 0.08, 0.03, a * 0.55 + c * 0.45, b * 0.55 + d * 0.45, 0.1, 0.072, c, d, 0.08, 0.035]);

model('4e2e8920', 'Level caps', 'Kobold Khan', 'body side face hair brow eye muzzle nose gum tooth beard', { side: 'body', hair: 'face', brow: 'face', muzzle: 'face', beard: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1.02, v = y * koboldC + Z * koboldS, n = Z * koboldC - y * koboldS;
  begin();
  add(smax(cap(x, y, z, 0.93, 0.08, 0, 1.5), n + 0.02, 0.05), max(ax, abs(v)) < 0.88 && n > -0.2 ? 2 : 1);
  if (dist() > 0.45) return dist() - 0.2;
  // A small skull between folds on the front.
  if (y < -0.7) {
    melt(limb(ax, y, z, 0.2, -1.0, 0.5, 0.8, -0.97, 0.72, 0.1, 0.05), 0.05, 1);
    melt(limb(ax, y, z, 0.2, -1.02, 0.4, 0.86, -1.0, 0.3, 0.1, 0.05), 0.05, 1);
    add(egg(x, y + 0.98, z - 0.46, 0.17, 0.12, 0.17), 9);
    add(box(x, y + 1.0, z - 0.3, 0.09, 0.1, 0.07, 0.03), 9);
    carve(ball(ax - 0.075, y + 1.1, z - 0.45, 0.055), 0.02, 5);
  }
  if (n > -0.4) {
    // The rope.
    const e = rect(x, v, 0.9, 0.9, 0.12), s = abs(x) > abs(v) ? v * sign(x) : -x * sign(v);
    add(hypot(e, n - 0.03) - 0.115 - 0.032 * sin(s * 21 + 9 * e), 0);
    if (e < 0) {
      // The mouth behind everything.
      raise(rect(x, v + 0.17, 0.79, 0.38, 0.1), 0.05, 8, 0.03);
      if (ax > 0.3) sink(rect(ax - 0.6, v + 0.15, 0.17, 0.32, 0.08), 0.06, 8, 0.03);
      if (ax > 0.4) for (const t of koboldTooth) add(tube(ax, v, n, t), 9);
      // Forehead, ears, muzzle.
      melt(egg(x, v - 0.36, n + 0.02, 0.62, 0.32, 0.24), 0.04, 2);
      melt(tube(ax, v, n, [0.44, 0.5, 0.12, 0.13, 0.64, 0.68, 0.14, 0.1, 0.78, 0.84, 0.12, 0.05]), 0.05, 2);
      carve(egg((ax - 0.66) * 0.72 - (v - 0.68) * 0.7, (ax - 0.66) * 0.7 + (v - 0.68) * 0.72, n - 0.27, 0.035, 0.13, 0.07), 0.02, 5);
      melt(egg(x, v + 0.06, n - 0.04, 0.33, 0.36, 0.28), 0.06, 2);
      melt(egg(ax - 0.13, v + 0.22, n - 0.2, 0.17, 0.12, 0.13), 0.04, 6);
      // Folds round the cheeks, brows, eyes, nose.
      melt(tube(ax, v, n, [0.1, 0.02, 0.33, 0.045, 0.28, 0.06, 0.26, 0.05, 0.36, -0.08, 0.2, 0.05, 0.28, -0.2, 0.22, 0.04]), 0.025, 2);
      carve(egg(ax - 0.26, v - 0.15, n - 0.3, 0.15, 0.06, 0.1), 0.03, 5);
      melt(tube(ax, v, n, [0.03, 0.16, 0.34, 0.07, 0.2, 0.27, 0.3, 0.08, 0.42, 0.34, 0.22, 0.07, 0.56, 0.28, 0.14, 0.04]), 0.03, 4);
      melt(tube(ax, v, n, [0.06, 0.34, 0.27, 0.06, 0.26, 0.45, 0.22, 0.06]), 0.03, 4);
      add(egg(x, v + 0.12, n - 0.36, 0.12, 0.08, 0.09), 7);
      // Tusks.
      add(tube(ax, v, n, [0.32, -0.12, 0.2, 0.075, 0.38, -0.36, 0.24, 0.065, 0.36, -0.6, 0.2, 0.025]), 9);
      // Hair swept over the top, beard fanning out below.
      const h = 0.022 * sin(24 * x + 10 * (v - 0.7) + 3 * sin(5 * v)), b = 0.024 * sin(atan2(v + 0.3, x) * 15);
      melt(egg(x - 0.02, v - 0.68, n - 0.12, 0.56, 0.22, 0.22) - h, 0.03, 3);
      melt(egg(x, v + 0.66, n - 0.03, 0.62, 0.16, 0.14) - b, 0.03, 10);
      melt(egg(x, v + 0.62, n - 0.12, 0.26, 0.24, 0.15) - b, 0.04, 10);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a1c', nose: '#2a2628' } });

// --- B.o.B Handcraft: Boxing Monkey -------------------------------------------------------------------
// A square shaggy ape glaring from under two leaf-shaped brows, a smooth snout and a boxing glove on each cheek.

const bobMonkeyC = cos(0.36), bobMonkeyS = sin(0.36), bobMonkeyEye = [0.17, -0.16, 0.24, 0.02, 0.6, 0.26, 0.66, 0.06, 0.52, -0.12, 0.34, -0.2];

model('3f903465', 'B.o.B Handcraft', 'Boxing Monkey', 'body eye pupil nose glove tusk', { tusk: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1.0, v = y * bobMonkeyC + Z * bobMonkeyS, n = Z * bobMonkeyC - y * bobMonkeyS;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.3, 0, 1.6), n - 0.02 + 0.1 * (x * x + v * v), 0.26), 0);
  if (dist() > 0.6) return dist() - 0.35;
  // Shaggy sides.
  if (dist() < 0.1 && (n < 0 || v > 0.5)) {
    const u = abs(y) > ax ? x : y, r = max(ax, abs(y));
    swell(0.11 * (scales(u + 0.07, z + 0.05 * sin(9 * u), 0.3, 0.32) - 0.35) * smooth(0.6, 0.86, r) * smooth(0.12, -0.12, n - (v > 0.5 ? 0.2 : 0)));
  }
  if (n > -0.5) {
    // Ears.
    const p = ax - 0.68, q = v - 0.76;
    melt(smax((abs(p - 0.1 * q) * 0.8 + 0.6 * q) - 0.15, max(abs(n + 0.02) - 0.14, -q - 0.2), 0.1), 0.05, 0);
    carve(smax((abs(p - 0.1 * q) * 0.8 + 0.6 * q) - 0.04, 0.05 - n, 0.04), 0.03, 0);
    // Whites of the eyes, then the brows over them.
    const e = poly(ax, v, bobMonkeyEye);
    if (n > -0.3) {
      raise(e, 0.035, 1, 0.02);
      if (n > -0.1) paint(disc(ax - 0.38, v + 0.06, 0.085, 0.13), 2);
    }
    const a = (ax - 0.42) * 0.86 + (v - 0.3) * 0.5, b = (v - 0.3) * 0.86 - (ax - 0.42) * 0.5;
    melt(egg(a, b - 0.05 + 0.12 * a * a, n - 0.02, 0.52, 0.24, 0.2), 0.03, 0);
    melt(egg(ax - 0.2, v - 0.56, n + 0.06, 0.4, 0.34, 0.16), 0.1, 0);
    // Snout.
    melt(egg(x, v + 0.6, n + 0.06, 0.8, 0.42, 0.24), 0.05, 0);
    add(box(x, v + 0.26, n - 0.2, 0.2, 0.155, 0.13, 0.12), 3);
    carve(max(rect(ax - 0.06, v + 0.24, 0.024, 0.075, 0.02), 0.27 - n), 0.02, 3);
    // Gloves.
    add(egg(ax - 0.8, v + 0.6, n - 0.12, 0.33, 0.34, 0.32), 4);
    melt(ball(ax - 0.76, v + 0.27, n - 0.18, 0.12), 0.03, 4);
  }
  add(tube(x, y, z, [1.0, -0.5, 0.34, 0.05, 1.07, -0.34, 0.5, 0.07, 1.04, -0.12, 0.72, 0.03]), 5);
  return dist();
}, { step: 0.65, defaults: { eye: '#f1efec', pupil: '#1c1a1c' } });

// --- B.o.B Handcraft: Weezing ---------------------------------------------------------------------------
// A gas ball with chimneys all round, tired eyes under heavy lids, a crooked row of teeth, and a skull and crossbones on the chin.

const bobWeezingC = cos(0.62), bobWeezingS = sin(0.62), bobWeezingVent = [[-0.98, -0.62, 0.35], [-0.35, -1.1, 0.12], [0.42, -1.1, 0.1], [1.0, -0.5, 0.2], [1.0, 0.1, 0.42], [0.8, 0.45, 0.85], [0.25, 0.7, 0.95], [-0.45, 0.72, 0.85], [-0.95, 0.25, 0.65], [-1.05, -0.12, 0.3], [1.02, 0.75, 0.2]].map(([a, b, c]) => { const k = hypot(a, b, c); return [a / k, b / k, c / k]; });

model('fa320786', 'B.o.B Handcraft', 'Weezing', 'body eye pupil tooth mark hole', { mark: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * bobWeezingC + Z * bobWeezingS, n = Z * bobWeezingC - y * bobWeezingS;
  begin();
  add(smax(cap(x, y, z, 0.78, 0.45, 0, 1.42), hypot(x, y, z) - 1.27, 0.24), 0);
  const base = dist();
  if (base > 0.4) return base - 0.2;
  // Chimneys.
  for (const [a, b, c] of bobWeezingVent) {
    const Q = z - 0.25, t = x * a + y * b + Q * c;
    if (t < 0.5) continue;
    const r = hypot(x - a * t, y - b * t, Q - c * t);
    if (r > 0.4) continue;
    melt(smax(r - 0.15, base - 0.17, 0.05), 0.07, 0);
    carve(max(r - 0.085, 0.09 - base), 0.02, 5);
  }
  if (n > 0) {
    // Eyes, half shut.
    const p = ax - 0.42, q = v - 0.44, a = p - q * 0.06, b = q + p * 0.06;
    if (q < 0.5 && q > -0.4) {
      add(smax(disc(a, b, 0.27, 0.21), base - 0.05, 0.04), 1);
      if (abs(a) < 0.3) paint(disc(a + 0.03, b + 0.01, 0.09, 0.1), 2);
      add(hypot(min(line(a, b, -0.24, 0.12, 0.12, 0.15, 0), line(a, b, 0.12, 0.15, 0.32, -0.04, 0)), base - 0.06) - 0.115, 0);
    }
    // The mouth droops at both ends, a fang at each.
    const m = v - 0.06 + 0.42 * x * x;
    if (abs(m) < 0.3) {
      carve(max(rect(x, m, 0.46, 0.055, 0.05), -0.1 - base), 0.03, 5);
      add(hypot(max(rect(x, m + 0.12, 0.44, 0.0, 0), 0), base - 0.0) - 0.05, 0);
    }
    add(smax(rect(ax - 0.21, m, 0.065, 0.05, 0.02), base - 0.05, 0.02), 3);
    add(hypot(line(ax, v, 0.5, -0.09, 0.46, 0.08, 0), base - 0.05) - 0.11 + 0.25 * max(v + 0.04, 0), 3);
    // Ring over two crossed bones.
    if (v < -0.2) {
      const X = hypot(line(ax, v, 0, -0.68, 0.42, -0.46, 0), base - 0.03), Y = hypot(line(ax, v, 0, -0.68, 0.38, -0.94, 0), base - 0.03);
      add(min(X, Y) - 0.075, 4);
      add(hypot(hypot(x, v + 0.36) - 0.16, base - 0.04) - 0.07, 4);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f1efec', pupil: '#1c1a1c', tooth: '#f1efec' } });

// --- B.o.B Handcraft: Yasha -----------------------------------------------------------------------------
// A horned demon with long hair parted in the middle, biting on a knife.

const bobYashaC = cos(0.06), bobYashaS = sin(0.06);

model('d945c271', 'B.o.B Handcraft', 'Yasha', 'body face horn knife eye tooth', { tooth: 'face', eye: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.3, 1.36, 0.34, 0.24), 0);
  const out = min(dist(), ball(x, y - 0.1, z - 0.9, 1.15));
  if (out > 0.3) return out - 0.1;
  if (n > -0.5) {
    // Hair hanging in two heavy curtains from the parting.
    const g = 0.024 * sin(38 * hypot(ax, max(v + 0.1, 0) * 0.85));
    melt(tube(ax, v, n, [0.06, 0.94, 0.34, 0.12, 0.38, 0.72, 0.48, 0.18, 0.68, 0.24, 0.42, 0.19, 0.74, -0.36, 0.32, 0.18, 0.74, -0.9, 0.22, 0.16]) - g, 0.06, 0);
    melt(tube(ax, v, n, [0.3, 0.86, 0.3, 0.16, 0.74, 0.4, 0.2, 0.2, 0.86, -0.3, 0.12, 0.17]) - g, 0.04, 0);
    carve(egg(x, v - 0.04, n - 0.72, 0.58, 0.7, 0.44), 0.05, 0);
    carve(max(line(x, v, 0, 0.7, 0, 1.2, 0.03), 0.3 - n), 0.06, 0);
    // Folds of cloth under the chin.
    melt(egg(x, v + 0.76, n - 0.14, 0.7, 0.44, 0.34), 0.12, 0);
    if (v < -0.6 && dist() < 0.06) swell(0.01 * sin(26 * hypot(x, v + 0.3)));
    if (n > 0) {
      const w = v - 0.02;
      // The face: long, wrinkled, with a jutting chin.
      add(egg(x, w - 0.14, n - 0.44, 0.52, 0.52, 0.38), 1);
      melt(egg(ax - 0.26, w + 0.06, n - 0.6, 0.15, 0.15, 0.15), 0.05, 1);
      melt(limb(x, w, n, 0, -0.4, 0.58, 0, -0.74, 0.7, 0.24, 0.09), 0.08, 1);
      carve(egg(ax - 0.22, w - 0.14, n - 0.84, 0.17, 0.09, 0.14), 0.04, 1);
      add(egg((ax - 0.25) * 0.94 + (w - 0.14) * 0.34, (w - 0.14) * 0.94 - (ax - 0.25) * 0.34, n - 0.7, 0.17, 0.075, 0.12), 4);
      melt(tube(ax, w, n, [0.04, 0.15, 0.84, 0.06, 0.22, 0.31, 0.78, 0.075, 0.44, 0.4, 0.62, 0.05]), 0.03, 1);
      melt(tube(ax, w, n, [0.05, 0.28, 0.78, 0.04, 0.16, 0.44, 0.7, 0.04]), 0.03, 1);
      melt(limb(x, w, n, 0, 0.14, 0.8, 0, -0.08, 0.92, 0.055, 0.085), 0.04, 1);
      melt(egg(ax - 0.1, w + 0.09, n - 0.84, 0.07, 0.055, 0.07), 0.03, 1);
      melt(tube(ax, w, n, [0.1, -0.15, 0.82, 0.05, 0.26, -0.22, 0.72, 0.055, 0.32, -0.38, 0.6, 0.05]), 0.03, 1);
      carve(egg(x, w + 0.32, n - 0.86, 0.25, 0.1, 0.2), 0.03, 1);
      add(box(every(x, 5, 0.1), w + 0.36, n - 0.8, 0.036, 0.06, 0.06, 0.02), 5);
      // The knife, wrapped at the grip and cut off at a slant.
      const a = (x - 0.1) * bobYashaC + (w + 0.2) * bobYashaS, b = (w + 0.2) * bobYashaC - (x - 0.1) * bobYashaS;
      const k = max(abs(a) - 0.86, a * 0.7 + (0.09 - b) * 0.75 - 0.6);
      add(smax(max(k, abs(b) - (a < -0.24 ? 0.075 + 0.01 * sin(a * 40) : 0.09)), abs(n - 0.95) - 0.05, 0.03), 3);
    }
  }
  add(tube(ax, v, n, [0.7, 0.54, 0.26, 0.16, 0.87, 0.69, 0.42, 0.12, 0.99, 0.8, 0.59, 0.07, 1.04, 0.87, 0.73, 0.015]), 2);
  return dist();
}, { step: 0.62 });

/// --- B.o.B Handcraft: Little Astronaut -------------------------------------------------------------------
// An astronaut sitting on a small slab against a pack: a helmet as wide as the key that is nearly all visor, ribbed arms with
// the hands on a mug and a hose, a panel on the belly, and the ribbed soles of the boots in front.

const BOB_HOSE = [-0.4, -0.28, 0.58, 0.08, -0.5, -0.5, 0.52, 0.095, -0.76, -0.5, 0.42, 0.095, -0.98, -0.32, 0.26, 0.08];
const BOB_HOSE2 = [0.5, -0.34, 0.54, 0.08, 0.76, -0.38, 0.46, 0.095, 0.99, -0.24, 0.28, 0.085];

model('74954b7e', 'B.o.B Handcraft', 'Little Astronaut', 'body visor panel mug hose', { panel: 'body', mug: 'body', hose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.93, 0.08, 0, 0.5), 0);
  const out = min(dist(), ball(x, y, z - 0.8, 1.2));
  if (out > 0.3) return out;
  // The pack: a square corner either side of the helmet.
  add(box(ax - 0.74, y - 0.74, z - 0.62, 0.22, 0.22, 0.5, 0.05), 0);
  add(box(x, y - 0.74, z - 0.5, 0.6, 0.2, 0.46, 0.05), 0);
  carve(ball(ax - 0.79, y - 0.78, z - 1.14, 0.06), 0.01, 0);
  // Helmet and visor: an arch with a level lower edge, in a thin rim.
  melt(egg(x, v - 0.38, n - 0.02, 0.92, 0.74, 0.62), 0.03, 0);
  const s = smax(disc(x, v - 0.32, 0.8, 0.7), 0.0 - v, 0.22);
  if (n > 0) {
    add(smax(abs(s) - 0.065, abs(n - 0.42 + 0.22 * x * x) - 0.2, 0.06), 0);
    carve(smax(s, 0.3 - n, 0.04), 0.02, 1);
    add(smax(egg(x, v - 0.38, n - 0.14, 0.88, 0.72, 0.5), s, 0.03), 1);
  }
  // Belly with its panel: a bar and two buttons.
  melt(egg(x, v + 0.4, n - 0.12, 0.56, 0.42, 0.4), 0.05, 0);
  add(box(x - 0.1, v + 0.2, n - 0.48, 0.23, 0.07, 0.1, 0.03), 2);
  add(box(abs(x - 0.1) - 0.12, v + 0.38, n - 0.48, 0.08, 0.075, 0.07, 0.03), 2);
  // Arms ribbed like hose, one hand round a mug, the other on its hose.
  add(tube(ax, v, n, [0.86, 0.0, 0.0, 0.18, 0.9, -0.28, 0.12, 0.16, 0.64, -0.36, 0.34, 0.14]) - 0.018 * sin(24 * (v + ax * 0.5)), 0);
  add(egg(ax - 0.56, v + 0.18, n - 0.5, 0.2, 0.17, 0.16), 0);
  if (n > 0.5) carve(max(abs(every(v + 0.2, 2, 0.11)) - 0.016, abs(ax - 0.5) - 0.12), 0.02, 0);
  add(smax(hypot(x + 0.3, n - 0.52) - 0.14, abs(v + 0.15) - 0.14, 0.04), 3);
  add(min(tube(x, v, n, BOB_HOSE), tube(x, v, n, BOB_HOSE2)), 4);
  // Legs, and boots standing up with their ribbed soles to the front.
  melt(limb(ax, y, z, 0.46, -0.3, 0.5, 0.47, -0.7, 0.4, 0.22, 0.24), 0.04, 0);
  const b = rect(ax - 0.47, z - 0.48, 0.33, 0.45, 0.32);
  add(smax(b + 0.05, abs(y + 0.76) - 0.18, 0.1), 0);
  add(smax(b, abs(y + 0.94) - 0.05 - (b < -0.06 ? 0.03 * sin(32 * z) : 0), 0.03), 0);
  return dist();
}, { step: 0.75 });

// --- B.o.B Handcraft: Skull King ---------------------------------------------------------------------------
// A grinning skull growing out of a square block, with a crown of curved spikes round its brow.

const bobKingSpikes = [[0, 0.52, 0.6, 0, 0.82, 0.74, 0, 1.09, 0.93, 0.19], [0.5, 0.5, 0.48, 0.6, 0.8, 0.62, 0.62, 1.07, 0.78, 0.18], [0.86, 0.44, 0.12, 1.0, 0.68, 0.24, 1.05, 1.0, 0.38, 0.16], [0.92, 0.42, -0.3, 1.04, 0.64, -0.24, 1.08, 0.94, -0.16, 0.13]].map(([a, b, c, d, e, f, g, h, i, r]) => [a, b, c, r, d, e, f, r * 0.78, g, h, i, 0.015]);

model('16b7bfca', 'B.o.B Handcraft', 'Skull King', 'body crown hole', { crown: 'body', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.14, 1.2, 0.18, 0.16), 0);
  const out = min(dist(), ball(x, y - 0.05, z - 0.9, 1.15));
  if (out > 0.3) return out - 0.05;
  // Grooves in the sides, under the cheeks.
  if (n < 0.3 && v < 0.1) carve(max(abs(every(n + 0.1, 4, 0.16)) - 0.03, abs(v + 0.4) - 0.3, 0.86 - ax), 0.05, 2);
  if (n > -0.5) {
    melt(egg(x, v - 0.36, n - 0.04, 0.82, 0.6, 0.56), 0.08, 0);
    melt(egg(x, v + 0.3, n - 0.26, 0.46, 0.36, 0.38), 0.08, 0);
    // Jaw.
    melt(tube(ax, v, n, [0, -0.78, 0.46, 0.18, 0.34, -0.74, 0.38, 0.17, 0.72, -0.5, 0.12, 0.15, 0.82, -0.1, 0.06, 0.13]), 0.07, 0);
    if (n > 0) {
      // Hollow cheeks, cheekbones, brows drawn down to the nose.
      carve(egg(ax - 0.6 - 0.2 * (v + 0.36), v + 0.34, n - 0.4, 0.12, 0.24, 0.26), 0.05, 2);
      melt(tube(ax, v, n, [0.74, -0.06, 0.3, 0.07, 0.7, -0.34, 0.3, 0.06, 0.6, -0.62, 0.3, 0.07]), 0.05, 0);
      melt(tube(ax, v, n, [0.16, -0.06, 0.6, 0.09, 0.46, -0.06, 0.56, 0.13, 0.76, 0.1, 0.34, 0.13, 0.86, 0.3, 0.12, 0.1]), 0.05, 0);
      const p = ax - 0.38, q = v - 0.18, a = p * 0.94 + q * 0.34, b = q * 0.94 - p * 0.34;
      carve(egg(a, b, n - 0.62, 0.35, 0.235, 0.42), 0.03, 2);
      melt(tube(ax, v, n, [0.05, 0.14, 0.68, 0.075, 0.26, 0.32, 0.64, 0.1, 0.56, 0.42, 0.5, 0.1, 0.76, 0.34, 0.3, 0.08]), 0.04, 0);
      melt(limb(x, v, n, 0, 0.24, 0.62, 0, 0.0, 0.68, 0.08, 0.07), 0.03, 0);
      carve(max(poly(ax, v, [0, 0.1, 0.07, 0.04, 0.17, -0.19, 0.07, -0.23, 0, -0.15]), 0.4 - n), 0.03, 2);
      // Two rows of teeth.
      const o = n - 0.62 + 0.9 * x * x, w = every(x, 6, 0.125);
      carve(max(rect(x, v + 0.47, 0.44, 0.19, 0.08), 0.34 - n), 0.03, 2);
      add(box(w, v + 0.375, o, 0.052, 0.085, 0.1, 0.03), 0);
      add(box(w, v + 0.565, o + 0.02, 0.052, 0.08, 0.1, 0.03), 0);
    }
    // Crown.
    melt(tube(ax, v, n, [0, 0.52, 0.56, 0.12, 0.45, 0.52, 0.44, 0.12, 0.84, 0.46, 0.08, 0.11, 0.92, 0.44, -0.3, 0.1]), 0.02, 1);
    for (const t of bobKingSpikes) add(tube(ax, v, n, t), 1);
  }
  return dist();
}, { step: 0.65 });
