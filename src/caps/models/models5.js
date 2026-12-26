// The second half of the 40 begun in models4.js.

import './models3.js';
import './models4.js';
import {
  begin, add, melt, carve, paint, swell, dist, smax, clamp, smooth, ball, egg, box, limb, disc, rect, line, poly,
  down, slab, cap, tube, coil, unrollX, unrollY, scales, smin,
} from '../../render/sdf.js';
import { every, visage, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { model, MORE, C, S, wedge } from './models2.js';
import { fuguEye, fuguPout, fuguThorns, fuguFin } from './models.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, PI } = Math;

// --- Navacaps: 0.0 -------------------------------------------------------------------
// A jelly pillow looking surprised: a soft square blob on a thin foot, two eyes like coins set wide on the top, a round
// open mouth close under them, stubby arms lying along both edges and an ear like a bud at each back corner. Some casts
// paint a mask round the eyes and the mouth.

model('1e8a5765', 'Navacaps', '0.0', 'body eye foam lip cheek ear arm tooth', { foam: 'body', lip: 'body', cheek: 'body', ear: 'body', arm: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.27 * y * clamp(z), w = 0.96 - 0.05 * clamp(z);
  begin();
  const foot = box(x, y, z - 0.1, 1.0, 1.0, 0.12, 0.11);
  if (foot > 1.35) return foot - 1.2;
  const b = smax(box(x, y - 0.02, Z - 0.46, w, w, 0.72, 0.42), hypot(x * 0.62, y * 0.62, Z * 0.55) - 0.88, 0.3);
  add(b, 0);
  melt(foot, 0.05, 0);
  if (z < 0.5) return dist();
  melt(limb(ax, y, z, 0.64, 0.68, 1.08, 0.74, 0.8, 1.34, 0.2, 0.065), 0.1, 5);
  // Eyes in a ring, and a mouth like a small crater.
  const e = hypot(ax - 0.36, y - 0.2), m = hypot(x, y + 0.28);
  if (e < 0.4) melt(hypot(e - 0.27, b) - 0.032, 0.03, 0);
  // Painted under the skin: a mask like an owl's, three beads below it and the cheeks.
  paint(smin(hypot(ax - 0.35, y - 0.18) - 0.37, limb(ax, y, 0, 0, 0, 0, 0, -0.38, 0, 0.36, 0.26), 0.1), 2);
  paint(min(hypot(ax - 0.28, y + 0.67) - 0.11, hypot(x, y + 0.76) - 0.11), 7);
  paint(disc(ax - 0.56, y + 0.22, 0.14, 0.13), 4);
  if (e < 0.4) add(egg(ax - 0.36, y - 0.2, b + 0.01, 0.25, 0.25, 0.06), 1);
  if (m < 0.4) {
    melt(hypot(m - 0.16, b) - 0.045, 0.06, 3);
    carve(egg(x, y + 0.28, b, 0.15, 0.15, 0.14), 0.03, 3);
  }
  melt(limb(ax, y, b, 0.73, -0.1, 0.015, 0.71, -0.6, 0.03, 0.1, 0.165), 0.02, 6);
  return dist();
}, { step: 0.8, defaults: { eye: '#2c3444' } });

// --- Nightcaps: Eggface, Thousand Hands ------------------------------------------------------
// Eggface being smothered by hands.

/** A hand lying on a surface: u, v along it with the fingers towards +v, h above it. */
const palm = (u, v, h, k, bend = 0) => {
  u /= k; v /= k; h /= k;
  if (hypot(u, v) > 0.9) return (hypot(u, v) - 0.7) * k;
  let d = egg(u, v + 0.12, h, 0.21, 0.25, 0.11);
  for (let i = 0; i < 4; i++) {
    const s = i - 1.5, tx = s * 0.17 + bend * 0.12, len = 0.48 - 0.05 * s * s;
    d = min(d, limb(u, v, h, s * 0.1, 0.06, 0.03, tx * 0.85, 0.06 + len * 0.55, 0.08, 0.07, 0.066), limb(u, v, h, tx * 0.85, 0.06 + len * 0.55, 0.08, tx, 0.06 + len, 0.03, 0.066, 0.052));
  }
  return min(d, limb(u, v, h, 0.12, -0.16, 0.03, 0.36, 0.08, 0.05, 0.08, 0.055), limb(u, v, h, 0, -0.26, 0.0, 0, -0.52, -0.04, 0.14, 0.13)) * k;
};
// x and y of the palm with the sides folded out, where the fingers point, size, left or right hand.
const HANDS = [[-0.36, 0.5, 3.0, 0.95, 1], [0.52, 0.16, -0.45, 0.92, -1], [-0.56, -0.36, 0.1, 0.9, 1], [0.3, -0.74, 0.95, 0.8, 1], [-0.3, -1.42, 0.55, 0.95, -1], [0.55, -1.5, 0.1, 0.85, 1], [1.4, 0.3, 0.9, 0.9, 1], [1.45, -0.55, 0.4, 0.85, -1], [-1.4, -0.35, -0.5, 0.9, 1], [-1.45, 0.5, -1.2, 0.85, -1], [-0.4, 1.45, 2.8, 0.9, 1], [0.45, 1.4, 3.5, 0.9, -1]].map(([cx, cy, a, k, m]) => [cx, cy, cos(a), sin(a), k, m]);
model('2ff8c39a', 'Nightcaps', 'Eggface - Thousand Hands', 'body hand eye lip', { hand: 'body', eye: 'body', lip: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.22, 0, 1.04), 0);
  const h = dist();
  if (h > 0.26) return h - 0.19; // no finger stands higher than that
  if (z > 0.8) visage(x, y, z, 0.98, 0.1, 1.0, 0, 2, 3);
  const u = unrollX(x, min(z, 1.05)), v = unrollY(y, min(z, 1.05));
  for (const [cx, cy, ca, sa, k, m] of HANDS) {
    // The unrolled map tears at the corners, so each hand stays on its own side.
    const side = abs(cx) > 1, end = abs(cy) > 1;
    if (side ? abs(x) < abs(y) || abs(u) < 0.95 : end ? abs(y) < abs(x) || abs(v) < 0.95 : z < 0.8) continue;
    const p = (side ? u : x) - cx, q = (end ? v : y) - cy;
    if (p * p + q * q < k * k * 0.8) melt(palm((p * ca - q * sa) * m, p * sa + q * ca, h - 0.01, k), 0.04, 1);
  }
  return dist();
}, { name: 'Eggface: Thousand Hands', step: 0.6 });

// --- SodieCaps: Elok --------------------------------------------------------------------------------
// Two eyes between a wizard's hat and a turned-up collar.

model('e28226f1', 'SodieCaps', 'Elok', 'body helmet face eye knob trim', { helmet: 'body', face: 'body', trim: 'body', knob: 'helmet' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.68, 0.07, 0, 0.9), 0);
  if (y < 0 && z < 0.95 && dist() < 0.3) {
    // Collar points, the knot that ties them, and the shirt showing under it.
    const h = dist();
    add(smax(poly(ax, z, [0.05, 0.6, 0.3, 0.86, 0.74, 0.88, 0.7, 0.42, 0.4, 0.54]), abs(h - 0.02) - 0.06, 0.03), 0);
    paint(max(disc(x, z, 0.26, 0.42), h - 0.03), 2);
    carve(max(min(abs(hypot(ax - 0.09, z - 0.26) - 0.05), abs(hypot(x, z - 0.13) - 0.05)) - 0.018, abs(h) - 0.04), 0.01, 2);
    add(min(limb(ax, z, h, 0.0, 0.52, 0.05, 0.24, 0.62, 0.03, 0.065, 0.05), limb(ax, z, h, 0.0, 0.52, 0.05, 0.2, 0.4, 0.03, 0.065, 0.05)), 5);
  }
  add(egg(x, y + 0.06, z - 0.88, 0.62, 0.62, 0.26), 2);
  add(egg(ax - 0.25, y + 0.69, z - 0.93, 0.11, 0.09, 0.09), 3);
  // Floppy brim, drooping most at the sides and short in front, and a squat crown wound with cloth.
  const Y = y - 0.1, r = hypot(x, Y * 1.08), a = atan2(Y, x);
  const h = z - 1.15 + 0.16 * r * r - 0.035 * sin(a * 3 + 1) * r + 0.03 * Y;
  add(smax(r - 0.95 + 0.14 * clamp(-Y) ** 2 - 0.03 * sin(a * 5), abs(h) - 0.035, 0.05) * 0.85, 1);
  add(limb(x, Y, z, 0, 0, 1.06, 0.03, 0.08, 1.22, 0.56, 0.38) - 0.03 * sin(z * 36 + a + 2 * noise(x * 3, y * 3, 1, 4)) * clamp((1.46 - z) * 8), 1);
  // Moon and star on the front of it, and a bobble at the back.
  if (z > 1.2) {
    const s = (z - 1.42) * 0.8 + (Y + 0.08) * 0.6, t = (z - 1.42) * 0.6 - (Y + 0.08) * 0.8;
    add(max(hypot(hypot(x - 0.02, s + 0.04) - 0.1, t - 0.12) - 0.05, x - 0.02 - 0.5 * abs(s + 0.04) - 0.07), 4);
    for (const b of [0.3, 1.56, 2.8, 4.1, 5.3]) add(limb(x + 0.06, s - 0.2, t, 0, 0, 0.1, 0.15 * cos(b), 0.15 * sin(b), 0.06, 0.055, 0.03), 4);
    add(ball(x - 0.32, Y - 0.3, z - 1.42, 0.1), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#e8e6e0' } });

// --- Gothcaps: Hellcap V2 ---------------------------------------------------------------------------------

const PENTACLE = Array.from({ length: 5 }, (_, i) => [-0.53 * sin((i * 4 * PI) / 5), -0.53 * cos((i * 4 * PI) / 5)]);
model('7a60eb28', 'Gothcaps', 'Hellcap V2', 'body mark', { mark: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0.02, 1.02), 0);
  if (z > 0.9) {
    const v = y - 0.05;
    let d = abs(hypot(x, v) - 0.56) - 0.045;
    for (let i = 0; i < 5; i++) { const [ax, ay] = PENTACLE[i], [bx, by] = PENTACLE[(i + 1) % 5]; d = min(d, line(x, v, ax, ay, bx, by, 0.038)); }
    add(slab(d, z, 0.94, 1.08, 0.03), 1);
  }
  return dist();
});

// --- Deathcaps: Cross Cap ----------------------------------------------------------------------------------------

// A tall cross, the wrong way up, standing well clear of a plain cap.

model('6c5738c4', 'Deathcaps', 'Cross Cap', 'body mark', { mark: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0.02, 1.02), 0);
  if (z > 0.9) add(slab(min(rect(x, y - 0.03, 0.098 + 0.02 * abs(y), 0.65, 0.015), rect(x, y + 0.2, 0.47, 0.105, 0.015)), z, 0.94, 1.13, 0.025), 1);
  return dist();
});

// --- KBK-KWK: Death Lives IV -----------------------------------------------------------------------------------------
// A skull behind two strapped-on plates.

model('3128cd4b', 'KBK-KWK', 'Death Lives IV', 'body wrap face socket eye', { wrap: 'body', face: 'wrap', eye: 'socket' }, (x, y, z) => {
  const ax = abs(x), v = y - 0.04;
  begin();
  add(cap(x, y, z, 0.78, 0.06, 0, 1.0), 0);
  if (z > 0.75) {
    add(slab(rect(ax - 0.34, v, 0.045, 0.72, 0.03), z, 0.8, 1.05, 0.03), 1);
    carve(down(rect(x, v, 0.65, 0.3, 0.04), z, 0.86), 0.02, 3);
    add(egg(ax - 0.27, v - 0.13, z - 0.88, 0.08, 0.06, 0.06), 4);
    // Nose, with straps running out to the corners.
    melt(egg(x, v + 0.06, z - 0.94, 0.21, 0.23, 0.15), 0.02, 2);
    melt(limb(ax, v, z, 0.16, -0.12, 0.98, 0.6, 0.24, 1.0, 0.07, 0.055), 0.04, 2);
    melt(limb(ax, v, z, 0.34, -0.26, 0.98, 0.64, -0.1, 0.98, 0.06), 0.04, 2);
    carve(egg(ax - 0.07, v + 0.07, z - 1.08, 0.042, 0.075, 0.09), 0.015, 3);
    const rough = 0.012 * noise(x * 8, y * 8, z * 8, 6);
    add(slab(rect(x, v - 0.45, 0.67, 0.17, 0.05), z, 0.94, 1.12, 0.05) - rough, 1);
    add(slab(rect(x, v + 0.46, 0.67, 0.18, 0.05), z, 0.94, 1.12, 0.05) - rough, 1);
    // "40", stamped in the corner.
    carve(down(min(line(x, v, 0.36, 0.5, 0.33, 0.43, 0.012), line(x, v, 0.33, 0.43, 0.42, 0.43, 0.012), line(x, v, 0.4, 0.5, 0.4, 0.38, 0.012), abs(disc(x - 0.5, v - 0.44, 0.04, 0.055)) - 0.012), z, 1.08), 0.01, 1);
  }
  return dist();
}, { defaults: { socket: '#17151a' } });

// --- PrimeCaps: Lurvana -------------------------------------------------------------------------------------------------
// A sloth that has reached enlightenment. A broad smooth face, pointed at the top like a heart turned over, fills the
// upper half: round eyes in drooping patches, a third one on the brow, a button of a nose and a smile from cheek to
// cheek. A mane of thick strands rises to a tuft over it and hangs down the sides and the back. Below it a round belly
// with a puffed-up heart, and at either side a hand held up with finger and thumb closed.

const heart = (u, v, r) => { const a = abs(u) / r, b = v / r; return (hypot(a - 0.45, max(b, -9) - 0.25 - 0) < 0.55 && b > 0.1 ? hypot(a - 0.45, b - 0.25) - 0.52 : max((a - b) * 0.707 - 0.72, b - 0.55, a - 0.97)) * r; };
model('d1e6076a', 'PrimeCaps', 'Lurvana', 'body face belly patch eye knob lip button hand nose', { face: 'body', belly: 'face', patch: 'body', lip: 'patch', knob: 'patch', hand: 'patch', button: 'patch', nose: 'patch' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const key = wedge(x, y, z, 0.9, 0.2, 1.16, 0.16, 0.2);
  if (key > 0.6) return key - 0.45;
  // Strands as thick as ropes, wavy, all round the sides and the back.
  let hair = key;
  if (key < 0.15) { const t = atan2(y - 0.1, x) * 12 + 0.8 * sin(z * 9 + y); hair -= 0.06 * abs(cos(t)) ** 0.6 + 0.02 * sin(z * 24 + 2.4 * round(t / PI)) - 0.04; }
  add(hair, 0);
  // Outline of the face, and the mane that frames it.
  const o = smax(disc(x, v - 0.14, 0.84, 0.64), (ax - (0.94 - v) * 1.3) * 0.61, 0.14);
  if (v > -0.7) {
    const a = atan2(ax, 1.12 - v), far = clamp(1.8 * hypot(ax, 1.12 - v) - 0.2);
    melt(smax(o - 0.13, abs(n - 0.14) - 0.22, 0.14) - 0.03 * far * sin(a * 20 + 1.2 * sin(v * 7)), 0.08, 0);
    melt(limb(x, v, n, 0, 0.86, 0.12, 0, 1.06, 0.18, 0.17, 0.075), 0.12, 0);
  }
  if (n > -0.3) {
    if (v < 0) {
      add(egg(x, v + 0.72, n - 0.08, 0.74, 0.46, 0.42), 2);
      carve(tube(ax, v, n, [0, -0.76, 0.51, 0.02, 0.4, -0.74, 0.44, 0.02, 0.7, -0.66, 0.24, 0.02]), 0.03, 2);
    }
    const f = smax(egg(x, v - 0.12, n - 0.1, 0.9, 0.8, 0.5), o, 0.12);
    add(f, 1);
    if (f < 0.2) {
      melt(egg(ax - 0.4, v + 0.16, n - 0.42, 0.3, 0.22, 0.2), 0.1, 1);
      // Patches that droop outwards, the eyes in a round lid in the upper half of them.
      const p = (ax - 0.52) * 0.85 - (v - 0.14) * 0.53, q = (v - 0.14) * 0.85 + (ax - 0.52) * 0.53, e = hypot(ax - 0.44, v - 0.24);
      add(egg(p, q, f - 0.01, 0.36, 0.215, 0.1), 3);
      melt(hypot(e - 0.145, f - 0.08) - 0.035, 0.05, 3);
      add(egg(ax - 0.44, v - 0.24, f - 0.05, 0.125, 0.125, 0.1), 4);
      // The third eye, between lids like an almond.
      melt(hypot(disc(x, v - 0.58, 0.17, 0.12), f - 0.02) - 0.04, 0.04, 1);
      add(egg(x, v - 0.58, f - 0.02, 0.115, 0.1, 0.085), 5);
      melt(limb(x, v, f, 0, 0.42, -0.02, 0, 0.14, 0.02, 0.07, 0.09), 0.1, 1);
      add(egg(x, v - 0.13, f - 0.07, 0.125, 0.095, 0.09), 9);
      carve(ball(ax - 0.045, v - 0.11, f - 0.17, 0.03), 0.01, 9);
      // Lips round a wide smile.
      melt(tube(ax, v, f, [0, -0.05, 0.05, 0.05, 0.2, -0.02, 0.05, 0.045, 0.36, 0.05, 0.03, 0.03]), 0.03, 6);
      melt(tube(ax, v, f, [0, -0.2, 0.05, 0.065, 0.16, -0.16, 0.05, 0.055, 0.34, 0.01, 0.03, 0.03]), 0.03, 6);
      carve(tube(ax, v, f, [0, -0.115, 0.08, 0.035, 0.18, -0.085, 0.08, 0.03, 0.33, 0.025, 0.07, 0.02]), 0.02, 6);
    }
    if (v > 0.2) return dist();
    add(smax(heart(x, v + 0.72, 0.34), abs(n - 0.42) - 0.17, 0.16), 7);
    // Shaggy arms, and the hands.
    add(tube(ax, v, n, [0.98, -0.1, -0.1, 0.14, 0.98, -0.42, 0.08, 0.17, 0.9, -0.86, 0.12, 0.17]) - 0.02 * sin(v * 18 + n * 9) * sin(ax * 14 + 5 * n), 0);
    add(limb(ax, v, n, 0.8, -0.7, 0.34, 0.77, -0.38, 0.42, 0.205, 0.095), 8);
    carve(egg(ax - 0.78, v + 0.63, n - 0.56, 0.075, 0.13, 0.12), 0.03, 8);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#dcdce4' } });

// --- Just Another Keymaker: Birb -------------------------------------------------------------------------------------------
// A bird that is all one ball, looking up. It faces a little to the left.

model('b61024d7', 'Just Another Keymaker', 'Birb', 'body head beak eye wing tail foot belly', { head: 'body', wing: 'body', tail: 'body', belly: 'body', foot: 'beak' }, (x, y, z) => {
  const c = cos(0.4), s = sin(0.4), X = x * c - y * s, Y = y * c + x * s, ax = abs(X);
  begin();
  add(smax(egg(X, Y, z - 0.68, 0.94, 0.96, 0.88), -z, 0.04), 0);
  paint(egg(X, Y + 0.8, z - 0.3, 0.66, 0.5, 0.42), 7);
  melt(max(egg(X, Y, z - 0.26, 0.93, 0.93, 0.42), -z), 0.1, 0);
  paint(egg(X, Y + 0.78, z - 1.18, 0.7, 0.64, 0.62), 1);
  add(ball(ax - 0.42, Y + 0.61, z - 1.2, 0.15), 3);
  // A stubby beak in two halves.
  add(egg(X, Y + 0.88, z - 1.1 - 0.25 * (Y + 0.88), 0.19, 0.18, 0.12), 2);
  add(egg(X, Y + 0.88, z - 0.98, 0.14, 0.12, 0.09), 2);
  // Folded wings that end in three feathers, and a paddle of a tail.
  melt(egg(ax - 0.8, Y - 0.14, z - 0.66 - 0.1 * Y, 0.24, 0.66, 0.36) - 0.03 * sin((z - 0.5 * Y) * 20) * clamp(Y * 3 - 0.6), 0.03, 4);
  add(smax(limb(X, Y, z, 0, 0.72, 0.94, 0, 0.98, 1.28, 0.27, 0.32), abs((Y - 0.74) * 0.87 - (z - 0.96) * 0.48) - 0.08, 0.08), 5);
  if (z < 0.4) for (const i of [-1, 0, 1]) add(limb(ax, Y, z, 0.42, -0.62, 0.08, 0.52 + i * 0.17, -0.98 + 0.05 * abs(i), 0.07, 0.11, 0.08), 6);
  return dist();
}, { step: 0.8, defaults: { eye: '#1f1d20', beak: '#e8a83c' } });

// --- KBK-KWK: Mummy III ----------------------------------------------------------------------------------------------------------

// Gauze torn open over a skull: a brow band, a mouth band, one eye bulging, one long gone.

model('2b67d138', 'KBK-KWK', 'Mummy III', 'body wrap face eye tooth socket', { wrap: 'body', face: 'body', tooth: 'wrap', socket: 'body', eye: 'face' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.32, 0.44, 0.18), 0);
  if (dist() > 0.5) return dist() - 0.3;
  // Bandages wound round the sides.
  if (dist() < 0.1) swell(0.022 * clamp((0.4 - n) * 5 + clamp((abs(v) - 0.76) * 6)) * sin(v * 19 + 3 * noise(x * 2, y * 2, z * 2, 8) + x * 1.5));
  if (n > 0) {
    carve(egg(x, v - 0.1, n - 0.66, 0.88, 0.62, 0.28), 0.06, 2);
    if (dist() < 0.05 && abs(v) < 0.5) swell(0.018 * noise(x * 11, v * 11, n * 9, 5));
    add(ball(x + 0.44, v - 0.27, n - 0.48, 0.195), 3);
    melt(hypot(disc(x - 0.43, v - 0.27, 0.31, 0.29), n - 0.58) - 0.095, 0.05, 1);
    carve(egg(x - 0.43, v - 0.27, n - 0.62, 0.25, 0.23, 0.26), 0.03, 5);
    add(ball(x - 0.44, v - 0.26, n - 0.32, 0.17), 3);
    // Bare nose, gums and a few small teeth under it.
    melt(limb(x, v, n, -0.02, 0.36, 0.5, -0.02, -0.02, 0.56, 0.08, 0.17), 0.08, 2);
    carve(egg(abs(x + 0.02) - 0.085, v - 0.0, n - 0.72, 0.055, 0.14, 0.12), 0.02, 5);
    add(egg(every(x - 0.06, 7, 0.14), v + 0.26, n - 0.5, 0.055, 0.1, 0.07), 4);
    add(limb(x, v, n, -0.72, -0.42, 0.52, -0.62, 0.05, 0.62, 0.16, 0.035), 4);
    add(limb(x, v, n, 0.64, -0.42, 0.54, 0.64, -0.06, 0.6, 0.12, 0.03), 4);
    // The two big strips, both torn, and the end of one curling up at the corner.
    add(slab(rect(x + 0.04 * v, v - 0.68 - 0.06 * x, 0.88, 0.17, 0.06), n, 0.34, 0.63, 0.08) - 0.012 * sin((v - 0.06 * x) * 36), 1);
    add(slab(rect(x + 0.2, v + 0.55 + 0.04 * x, 0.68 + 0.03 * sin(v * 30), 0.21, 0.06), n, 0.4, 0.7, 0.08) - 0.01 * sin((v + 0.04 * x) * 30), 1);
    melt(tube(x, v, n, [0.42, -0.64, 0.58, 0.095, 0.74, -0.62, 0.52, 0.095, 0.86, -0.34, 0.46, 0.07, 0.82, -0.18, 0.46, 0.05]), 0.04, 1);
    add(tube(abs(x), v, n, [0, -0.93, 0.42, 0.075, 0.6, -0.84, 0.42, 0.05]), 1);
  }
  // Loose ends knotted at the back corner.
  if (z > 1.1) melt(tube(x, y, z, [-0.7, 0.3, 1.34, 0.08, -0.46, 0.4, 1.42, 0.08, -0.3, 0.6, 1.36, 0.08, -0.56, 0.66, 1.36, 0.07]), 0.03, 1);
  return dist();
}, { step: 0.75 });

// --- Archetype: Skullkrabba --------------------------------------------------------------------------------------------------------
// Kolkrabba with its skin pulled back like a hood. The dome underneath is a skull; below it lie
// arms of nothing but suckers, each curled round a hollow, on the bare block.

/** A curled arm: a ring of beads. p and q lie in its plane, n sticks out of it. */
const beads = (p, q, n, R) => {
  const a = atan2(q, p), h = hypot(p, q) - R, s = (2 * PI) / round(R * 48);
  return min(hypot(h, n) - 0.038, ball(h, R * (a - s * round(a / s)), n - 0.05, 0.058));
};
/** Beads in a row from a to b. */
const row = (x, y, z, ax, ay, az, bx, by, bz) => {
  const dx = bx - ax, dy = by - ay, dz = bz - az, l = hypot(dx, dy, dz), n = round(l / 0.125);
  const t = clamp(round((((x - ax) * dx + (y - ay) * dy + (z - az) * dz) / (l * l)) * n) / n);
  return ball(x - ax - dx * t, y - ay - dy * t, z - az - dz * t, 0.06);
};
// Along the front, how high, how wide.
const CURLS = [[0.25, 0.52, 0.25], [-0.6, 0.34, 0.2], [-0.17, 0.21, 0.15], [-0.29, 0.77, 0.19]];
model('ba01da0b', 'Archetype', 'Skullkrabba', 'body head socket tip skull tentacle base', { head: 'body', tip: 'body', socket: 'head', tentacle: 'skull', base: 'tentacle' }, (x, y, z) => {
  const block = smin(cap(x, y, z, 0.55, 0.2, 0, 1.05), egg(x, y - 0.02, z - 0.98, 0.64, 0.62, 0.62), 0.25);
  if (block > 0.65) return block - 0.4;
  begin();
  add(block, 6);
  // The skull looks a little to the left. X, v and n are its own right, up and out.
  const X = x * 0.98 - y * 0.2, Y = y * 0.98 + x * 0.2, Z = z - 1, v = Y * C + Z * S, n = Z * C - Y * S, aX = abs(X);
  // Below zero where the skin is gone: under the brow, left of the right front corner, not round the back.
  const bare = smax(smax(v - 0.37 + 0.34 * X * X, x - 0.54 - 0.14 * (1 - z) + 0.04 * sin(z * 9), 0.2), y + 0.25 * z - 0.2, 0.2);
  if (bare < 0.15) {
    // Curled arms, each with its hollow, and the strings of beads they hang from.
    if (y < -0.2 && z < 1.05) for (const [cx, cz, R] of CURLS) {
      const h = z - cz, o = -(y + 0.98 - 0.43 * cz), p = x - cx, q = h * 0.92 - o * 0.39, m = o * 0.92 + h * 0.39;
      carve(egg(p, q, m, R - 0.03, R - 0.03, 0.2), 0.02, 6);
      add(beads(p, q, m - 0.02, R), 5);
    }
    if (x < -0.3 && z < 0.9) {
      const h = z - 0.46, o = -(x + 0.98 - 0.43 * 0.46), q = h * 0.92 - o * 0.39, m = o * 0.92 + h * 0.39;
      carve(egg(y + 0.36, q, m, 0.19, 0.19, 0.2), 0.02, 6);
      add(beads(y + 0.36, q, m - 0.02, 0.22), 5);
    }
    add(min(row(x, y, z, 0.03, -0.62, 0.92, 0.0, -0.76, 0.58), row(x, y, z, 0.16, -0.62, 0.9, 0.36, -0.64, 0.84), row(x, y, z, -0.6, -0.6, 0.94, -0.8, -0.74, 0.6)), 5);
    if (z > 0.6) {
      add(smax(egg(X, v, n - 0.25, 0.64, 0.46, 0.46), bare - 0.02, 0.04), 4);
      melt(egg(aX - 0.38, v + 0.26, n - 0.4, 0.18, 0.14, 0.18), 0.07, 4);
      melt(tube(aX, v, n, [0.0, 0.1, 0.67, 0.06, 0.25, 0.19, 0.61, 0.07, 0.5, 0.06, 0.44, 0.06]), 0.06, 4);
      carve(egg(aX - 0.245, v + 0.03, n - 0.7, 0.19, 0.17, 0.28), 0.04, 2);
      carve(egg(aX - 0.05, v + 0.27, n - 0.64, 0.045, 0.085, 0.15), 0.015, 2);
    }
  }
  if (bare > -0.2) {
    // The skin: a thick sheet with a rolled rim, gathered into folds where it turns into arms.
    const fold = block - 0.1 - 0.09 * sin(atan2(y, x) * 9) * clamp(1.25 - z), end = 0.5 - z;
    add(min(smax(smax(fold, -bare, 0.06), end, 0.1), max(hypot(fold + 0.03, bare) - 0.075, end)), z > 0.95 ? 1 : 0);
    // Fat arms rolled up on the right and behind; the first hooks round the front corner.
    if (z < 0.95) {
      const cx = x - 0.76, cy = y + 0.74, cz = z - 0.42, out = cx * 0.6 - cy * 0.8;
      let d = coil(cx * 0.8 + cy * 0.6, cz * 0.8 - out * 0.6, out * 0.8 + cz * 0.6, 0.29, 1.1, 0.145, 0.3);
      const side = x > 0 ? x - 0.9 + (z - 0.42) * 0.4 : 9;
      if (x > 0) d = min(d, coil(y + 0.0, z - 0.44, side, 0.28, 1.05, 0.145, 0.55), coil(y - 0.64, z - 0.44, side, 0.28, 1.05, 0.145, 0.1));
      if (y > 0) d = min(d, coil(abs(x) - 0.36, z - 0.42, y - 0.9 + (z - 0.42) * 0.4, 0.24, 1.05, 0.13, 0.2), coil(y - 0.56, z - 0.42, -x - 0.9 + (z - 0.42) * 0.4, 0.24, 1.05, 0.13, 0.55));
      melt(d, 0.06, 0);
    }
  }
  return dist();
}, { step: 0.65, defaults: { skull: '#ece4d0' } });

// --- LandCaps: Rangda and Barong --------------------------------------------------------------------------------------------------------
// The witch and the lion of Balinese dance, as carved masks that take up the whole cap.
// Rangda: ringed eyes as big as plates, a row of teeth, two tusks a side and a tufted chin.

model('d386761b', 'LandCaps', 'Rangda', 'body eye ring pupil crown fang tooth lip tuft nose', { ring: 'body', pupil: 'ring', fang: 'tooth', lip: 'body', tuft: 'body', nose: 'body', crown: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.36, 0.36, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // Curls carved into the sides and the back.
  if (dist() < 0.1 && n < 0.24) swell(0.028 * sin(hypot(((ax > abs(y) ? y : x) + 2.25) % 0.5 - 0.25, (z + 0.05) % 0.44 - 0.22) * 30));
  if (n > -0.2) {
    // A spiky fan round the outside of each eye, flames and two curls between them.
    const u = ax - 0.44, w = v - 0.27, e = hypot(u, w), a = atan2(w, u);
    add(slab(max(e - 0.47 - 0.09 * abs(sin(a * 3 + 0.3)), -(w * 0.9 + u * 0.44)), n, 0.1, 0.48 - 0.1 * clamp((e - 0.36) * 5), 0.05), 4);
    add(egg(every(x, 3, 0.15), v - 0.74 + 0.6 * x * x, n - 0.3, 0.07, 0.24, 0.18), 4);
    add(hypot(hypot(ax - 0.1, v - 0.5) - 0.06, n - 0.46) - 0.035, 0);
    // Staring eyes: three rings, one inside the other.
    add(egg(u, w, n - 0.34, 0.33, 0.33, 0.28) - 0.02 * cos(min(e, 0.33) * 46), 1);
    if (n > 0.36) { paint(e - 0.2, 2); paint(e - 0.075, 3); }
    // Broad nose over a long flat lip.
    melt(egg(x, v - 0.12, n - 0.42, 0.13, 0.26, 0.2), 0.06, 9);
    melt(egg(ax - 0.13, v + 0.02, n - 0.46, 0.12, 0.1, 0.16), 0.05, 9);
    carve(ball(ax - 0.1, v + 0.06, n - 0.62, 0.06), 0.02, 9);
    melt(egg(x, v + 0.18, n - 0.3, 0.86, 0.14, 0.22), 0.05, 0);
    add(tube(ax, v, n, [0, -0.3, 0.53, 0.055, 0.45, -0.29, 0.49, 0.06, 0.8, -0.12, 0.36, 0.055]), 7);
    add(box(every(x, 6, 0.175), v + 0.46, n - 0.42, 0.08, 0.125, 0.14, 0.04), 6);
    add(tube(ax, v, n, [0, -0.64, 0.42, 0.06, 0.42, -0.62, 0.42, 0.06, 0.74, -0.4, 0.36, 0.05]), 7);
    // One tusk stands up from the corner of the mouth, the other hooks down and out.
    add(tube(ax, v, n, [0.7, -0.42, 0.42, 0.11, 0.86, -0.28, 0.56, 0.125, 0.92, -0.04, 0.66, 0.11, 0.88, 0.14, 0.7, 0.055]), 5);
    add(tube(ax, v, n, [0.56, -0.36, 0.54, 0.085, 0.66, -0.54, 0.58, 0.085, 0.66, -0.74, 0.54, 0.06, 0.58, -0.9, 0.46, 0.025]), 5);
    // The tuft on the chin.
    add(egg(x, v + 0.8, n - 0.3, 0.4, 0.22, 0.2) - 0.03 * sin(atan2(x, -0.5 - v) * 16), 8);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f0ece0', tooth: '#f0e8d4' } });

// Barong: small ringed eyes high up, and below them a snout like a shelf with the whole mouth in its front.

model('d70080a0', 'LandCaps', 'Barong', 'body crown eye ring pupil tooth fang lip mouth ear plate', { crown: 'body', ring: 'eye', fang: 'tooth', lip: 'body', ear: 'crown', plate: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.42, 0.36, 0.16), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // Curls carved into the sides and the back.
  if (dist() < 0.1 && n < 0.24) swell(0.028 * sin(hypot(((ax > abs(y) ? y : x) + 2.25) % 0.5 - 0.25, (z + 0.05) % 0.44 - 0.22) * 30));
  if (n > -0.2) {
    // Crown: a curling plate, a tall leaf in the middle and one swept over each eye.
    if (n > 0.2 && v > 0.44) { paint(-1, 10); if (dist() < 0.08) swell(0.025 * sin(hypot(ax - 0.42, v - 0.8) * 34)); }
    const leaf = (u, w, a, b) => max(egg(u, w, n - 0.36, a, b, 0.17), (abs(u) / a + w / b - 0.95) * a * 0.7) + 0.02 * abs(sin(u * 22));
    add(leaf(x, v - 0.66, 0.2, 0.3), 1);
    const p = (ax - 0.56) * 0.6 - (v - 0.68) * 0.8, q = (v - 0.68) * 0.6 + (ax - 0.56) * 0.8;
    add(leaf(p, q, 0.17, 0.36), 9);
    const u = ax - 0.47, w = v - 0.3, e = hypot(u, w);
    melt(hypot(e - 0.29, n - 0.38) - 0.05, 0.03, 1);
    add(egg(u, w, n - 0.32, 0.27, 0.27, 0.27) - 0.015 * cos(min(e, 0.27) * 50), 2);
    if (n > 0.36) { paint(e - 0.185, 3); paint(e - 0.07, 4); }
    // The snout: a round nose on top, a smooth lip, the mouth, a creased chin.
    add(box(x, v + 0.62, n - 0.18, 0.86, 0.46, 0.44, 0.12), 0);
    melt(egg(x, v - 0.08, n - 0.44, 0.2, 0.24, 0.24), 0.06, 0);
    melt(ball(ax - 0.15, v + 0.05, n - 0.54, 0.14), 0.04, 0);
    carve(ball(ax - 0.11, v + 0.06, n - 0.7, 0.065), 0.02, 0);
    melt(box(x, v + 0.3, n - 0.46, 0.84, 0.16, 0.22, 0.09), 0.04, 7);
    carve(box(x, v + 0.63, n - 0.7, 0.6, 0.19, 0.3, 0.06), 0.03, 8);
    add(box(every(x, 6, 0.165), v + 0.51, n - 0.52, 0.076, 0.085, 0.12, 0.035), 5);
    add(box(every(x, 6, 0.155), v + 0.755, n - 0.5, 0.072, 0.085, 0.12, 0.035), 5);
    // Fangs that hang past the chin, and tusks outside them pointing up.
    add(tube(ax, v, n, [0.6, -0.44, 0.6, 0.115, 0.62, -0.7, 0.64, 0.09, 0.6, -0.98, 0.6, 0.025]), 6);
    add(tube(ax, v, n, [0.84, -0.66, 0.34, 0.1, 0.93, -0.42, 0.46, 0.1, 0.92, -0.12, 0.54, 0.045]), 6);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f2eee4', pupil: '#1c1a1d', tooth: '#f2ecdc', mouth: '#241418' } });

// --- Ritual Master: Watcher -------------------------------------------------------------------------------------------------------------------
// The first Watcher: a pebble with two deep bowls for eyes.

model('c013864f', 'Ritual Master', 'Watcher', 'body eye pupil', { pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.86, 0.3, 0, 1.1), hypot(x * 0.78, y * 0.78, z * 0.62) - 0.93, 0.2), 0);
  if (z > 0.5) {
    carve(egg((ax - 0.36) * 0.96 + (y - 0.16) * 0.28, (y - 0.16) * 0.96 - (ax - 0.36) * 0.28, z - 1.16, 0.3, 0.36, 0.3), 0.12, 0);
    add(ball(ax - 0.36, y - 0.18, z - 0.88, 0.135), 1);
    paint(ball(ax - 0.35, y - 0.15, z - 1.0, 0.075), 2);
  }
  return dist();
}, { defaults: { eye: '#a81c28' } });

// --- Sludgekidd: Uzu Shi ---------------------------------------------------------------------------------------------------------------------------
// A skull with one eye that goes round and round, and four big teeth over the front edge.

model('1cb2e031', 'Sludgekidd', 'Uzu Shi', 'body skull eye tooth socket gold', { eye: 'skull', tooth: 'skull', socket: 'skull', gold: 'tooth' }, (x, y, z) => {
  const ax = abs(x), v = y - 0.22, r = hypot(x, v);
  begin();
  add(cap(x, y, z, 0.8, 0.16, 0, 0.94), 0);
  if (z > 0.5) {
    melt(egg(x, v, z - 0.86, 0.68, 0.62, 0.44), 0.04, 1);
    melt(egg(x, y + 0.36, z - 0.9, 0.5, 0.36, 0.27), 0.1, 1);
    // Cheekbones ending in a knob, each with a spur under it.
    melt(limb(ax, y, z, 0.3, -0.24, 1.0, 0.72, -0.16, 0.92, 0.2, 0.14), 0.1, 1);
    melt(limb(ax, y, z, 0.6, -0.28, 0.94, 0.64, -0.46, 0.88, 0.13, 0.07), 0.08, 1);
    carve(egg(x, v, z - 1.36, 0.4, 0.4, 0.34), 0.05, 2);
    add(coil(x, v, z - 1.36 + 0.34 * sqrt(max(0, 1 - (r / 0.4) ** 2)), 0.33, 2.1, 0.045), 2);
    carve(down(poly(ax, y, [0, -0.28, 0.12, -0.46, 0.04, -0.5, 0, -0.45]), z, 1.0), 0.02, 4);
    add(limb(every(x, 4, 0.22), y, z, 0, -0.62, 0.94, 0, -0.78, 0.82, 0.13, 0.115), abs(x + 0.11) < 0.11 ? 5 : 3);
  }
  return dist();
}, { defaults: { tooth: '#f0ece4' } });

// --- Archetype: Zed -----------------------------------------------------------------------------------------------------------------------------------------
// Half his face has come away, from the hairline to the chin, and the other half is furious.

const WOUND = [-0.82, 0.76, -0.6, 0.86, -0.06, 0.84, 0.06, 0.6, 0.02, 0.0, 0.06, -0.4, 0.04, -0.78, -0.2, -0.9, -0.42, -0.8, -0.56, -0.42, -0.84, -0.22];
model('5e74e265', 'Archetype', 'Zed', 'body skull socket eye tooth', { skull: 'body', socket: 'skull', tooth: 'skull' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const base = smax(wedge(x, y, z, 0.88, 0.24, 1.36, 0.42, 0.2), hypot(x * 0.82, y * 0.82, z * 0.5) - 1.0, 0.12);
  if (base > 0.5) return base - 0.3;
  const lump = noise(x * 2.6, y * 2.6, z * 2.6, 14), fine = noise(x * 6, y * 6, z * 6, 3);
  add(base - 0.13 * (lump - 0.5) - 0.05 * abs(fine - 0.5), 0);
  if (n > 0) {
    // The living side: a brow like a landslide, a glare under it, cheek and sneer.
    melt(tube(x, v, n, [0.16, 0.16, 0.5, 0.13, 0.5, 0.24, 0.52, 0.17, 0.86, 0.4, 0.34, 0.15]), 0.1, 0);
    carve(egg(x - 0.48, v + 0.0, n - 0.62, 0.3, 0.13, 0.2), 0.05, 0);
    add(egg(x - 0.48, v + 0.0, n - 0.42, 0.19, 0.1, 0.11), 3);
    melt(limb(x, v, n, 0.18, -0.18, 0.46, 0.8, -0.2, 0.36, 0.13), 0.08, 0);
    carve(limb(x, v, n, 0.24, -0.5, 0.52, 0.66, -0.46, 0.46, 0.04), 0.05, 0);
    add(egg(x - 0.42, v + 0.5, n - 0.42, 0.11, 0.045, 0.05), 4);
    if (x < 0.4) {
      // The hole, and the skull in it: high forehead, one deep socket, half a nose, a narrow jaw.
      carve(max(poly(x, v, WOUND), 0.26 - n), 0.06, 0);
      const skull = smax(egg(x + 0.38, v - 0.36, n - 0.08, 0.5, 0.66, 0.42), poly(x, v, WOUND) - 0.02, 0.06);
      add(skull, 1);
      melt(egg(x + 0.32, v + 0.24, n - 0.16, 0.42, 0.34, 0.3), 0.05, 1);
      melt(box(x + 0.18, v + 0.62, n - 0.24, 0.23, 0.26, 0.22, 0.1), 0.06, 1);
      melt(tube(x, v, n, [-0.78, 0.0, 0.34, 0.06, -0.46, 0.12, 0.5, 0.075, -0.1, 0.04, 0.46, 0.06]), 0.05, 1);
      carve(egg(x + 0.44, v + 0.11, n - 0.54, 0.27, 0.17, 0.26), 0.03, 2);
      carve(egg(x + 0.08, v + 0.26, n - 0.5, 0.07, 0.13, 0.14), 0.02, 2);
      carve(max(abs(v + 0.65) - 0.02, abs(x + 0.18) - 0.24, 0.32 - n), 0.015, 2);
      add(box(every(x + 0.18, 4, 0.12), abs(v + 0.65) - 0.095, n - 0.46, 0.052, 0.08, 0.06, 0.025), 4);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4ecd8' } });

// --- Goldenstar Keycap: Wooloo -------------------------------------------------------------------------------------------------------------------------------------
// A big sad face in a mane of hair, under the skull of a ram with its horns still on. The bust is the cap.

model('23521ec4', 'Goldenstar Keycap', 'Wooloo', 'body face mane crown horn tip eye pupil cheek lip paw', { mane: 'body', crown: 'horn', tip: 'horn', paw: 'horn', cheek: 'tip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.26, 1.1, 0.06, 0.24), 0);
  if (dist() > 0.9) return dist() - 0.65;
  if (n > -0.5) {
    const a = atan2(x, v), lock = sin(a * 11 + 2 * sin(hypot(x, v) * 8));
    add(egg(x, v + 0.1, n - 0.04, 0.95, 0.9, 0.5) - 0.04 * lock, 2);
    add(egg(x, v + 0.32, n - 0.36, 0.56, 0.58, 0.32), 1);
    if (n > 0.1) {
      // Shaggy fringe, parted over the brow and down both sides of the face.
      for (const [px, py, qx, qy] of [[0.02, 0.3, 0.24, 0.02], [0.24, 0.3, 0.46, 0.0], [0.44, 0.2, 0.64, -0.2], [0.56, 0.0, 0.68, -0.44], [0.6, -0.3, 0.62, -0.7]]) add(limb(ax, v, n, px, py, 0.6 - 0.24 * px, qx, qy, 0.62 - 0.32 * qx, 0.14, 0.07), 2);
      // Big wet eyes, all but black.
      carve(egg(ax - 0.25, v + 0.2, n - 0.78, 0.2, 0.17, 0.16), 0.05, 1);
      add(egg(ax - 0.25, v + 0.2, n - 0.6, 0.185, 0.16, 0.09), 6);
      paint(egg(ax - 0.24, v + 0.2, n - 0.68, 0.135, 0.125, 0.12), 7);
      melt(limb(x, v, n, 0, -0.16, 0.66, 0, -0.42, 0.72, 0.03, 0.065), 0.05, 1);
      add(tube(ax, v, n, [0, -0.61, 0.65, 0.035, 0.15, -0.65, 0.6, 0.022]), 9);
      paint(max(min(line(ax, v, 0.36, -0.42, 0.5, -0.38, 0.035), line(ax, v, 0.34, -0.53, 0.46, -0.52, 0.035)), 0.3 - n), 8);
    }
    // The skull: a muzzle of ridged bone lying over the brow, with a nostril at each side.
    add(egg(x, v - 0.6, n - 0.22, 0.56, 0.34, 0.46), 3);
    for (let i = 0; i < 3; i++) melt(limb(ax, v, n, i * 0.13, 0.9, 0.3, i * 0.19, 0.38, 0.62 - 0.06 * i, 0.08, 0.11), 0.035, 3);
    carve(egg(ax - 0.4, v - 0.56, n - 0.64, 0.08, 0.11, 0.12), 0.03, 3);
    // Ram horns: up out of the skull, round the corner of the cap and forward, with the point turned up again.
    const horn = tube(ax, v, n, [0.34, 0.84, 0.0, 0.17, 0.66, 0.88, -0.06, 0.21, 0.9, 0.66, -0.04, 0.22, 0.95, 0.36, 0.1, 0.21, 0.84, 0.16, 0.3, 0.18]);
    add(horn - 0.02 * sin(atan2(v - 0.5, ax - 0.55) * 14), 4);
    add(tube(ax, v, n, [0.84, 0.16, 0.32, 0.19, 0.72, 0.18, 0.5, 0.16, 0.68, 0.34, 0.62, 0.09, 0.7, 0.46, 0.66, 0.03]), 5);
    // Paws at the front corners.
    add(egg(ax - 0.66, v + 0.8, n - 0.24, 0.2, 0.17, 0.22) - 0.025 * cos((ax - 0.66) * 48), 10);
  }
  return dist();
}, { step: 0.7, defaults: { face: '#f0dccc', eye: '#f0ece8', pupil: '#24222c', lip: '#a86c60' } });

// --- Hellbent Caps: hitchhiker blank ---------------------------------------------------------------------------------------------------------------------------------------
// A cartoon glove thumbing a lift: a fat fist with a crossed-out eye, a cuff, and an arm that
// runs off the front edge.

model('d3ff1dcc', 'Hellbent Caps', 'hitchhiker blank', 'body mark line sleeve', { mark: 'body', sleeve: 'mark' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.08, 0.01, 1.0), 0);
  if (z > 0.4 && dist() < 0.3) {
    const h = z - 0.98;
    if (y < 0 && x < 0.4) add(tube(x, y, z, [-0.18, -0.3, 1.02, 0.17, -0.2, -0.66, 1.0, 0.18, -0.16, -0.88, 0.8, 0.17, -0.12, -0.94, 0.62, 0.14]), 3);
    if (z < 0.9 || y < -0.75) return dist();
    let d = egg(x - 0.36, y - 0.06, h, 0.38, 0.37, 0.24);
    d = min(d, tube(x, y, h, [-0.16, 0.58, 0.03, 0.18, -0.08, 0.42, 0.03, 0.145, 0.08, 0.18, 0.04, 0.2]));
    add(d, 1);
    melt(limb(x, y, h, -0.2, -0.06, 0.08, 0.14, -0.38, 0.08, 0.145, 0.135), 0.02, 1);
    // The cross, and the gaps between three fingers.
    const cut = min(line(x, y, 0.16, 0.2, 0.36, -0.08, 0.036), line(x, y, 0.12, 0.0, 0.4, 0.12, 0.036), line(x, y, 0.56, 0.14, 0.76, 0.18, 0.026), line(x, y, 0.56, -0.04, 0.76, -0.06, 0.026));
    paint(max(cut, -0.02 - h), 2);
  }
  return dist();
}, { step: 0.6, defaults: { line: '#f2efea' } });

// --- Rubrehose: Big Bad Coyote ----------------------------------------------------------------------------------------------------------------------------------------------------

// A rubber-hose wolf: goggle eyes joined over a big nose, a muzzle hanging down either side of the mouth.

// The rubber-hose coyote, a square block of combed fur with the face looking up out of it. A raised plate like a pair of
// arches holds two tall pie-cut eyes; right below it a snout sticks far out with a fat nose on its tip. The cheeks run
// from it to both sides, over a mouth with a fang in either corner. Two big hollow ears stand up at the back.

model('dc6da1b9', 'Rubrehose', 'Big Bad Coyote (BBC)', 'body snout ear eye pupil nose mouth tooth rim', { snout: 'body', ear: 'body', tooth: 'eye', rim: 'snout' }, (x, y, z) => {
  // v runs up the face, n comes out of it: it leans back 60 degrees.
  const ax = abs(x), Z = z - 0.55, v = y * 0.866 + Z * 0.5, n = Z * 0.866 - y * 0.5;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.16, 0, 1.1), n - 0.2 + 0.08 * x * x, 0.16), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Strokes of fur, away from the snout, and a ragged fringe along the foot of the front.
  const r = hypot(ax, v + 0.05), t = sin(atan2(v + 0.05, ax) * 19 + 2 * sin(r * 6));
  if (dist() < 0.1) swell((z > 0.24 ? 0.028 * t * (n > 0 && v < -0.4 ? smooth(0.55, 0.8, ax) : 1) : 0.05 * (abs(((ax > abs(y) ? y : x) * 4.5 + 9) % 1 - 0.5) * 2 - z * 3)) * smooth(0.06, 0.14, z));
  if (z > 0.6 && y > -0.1) {
    // Ears, hollow in front and rounded at the tip.
    const q = (y - 0.62) * 0.34 + (z - 1.0) * 0.94, d = (z - 1.0) * 0.34 - (y - 0.62) * 0.94, u = ax - 0.68 - 0.16 * q;
    const e = smax((hypot(abs(u) + 0.2, (q - 0.02) * 0.78) - 0.49) * 0.92, -q - 0.1, 0.05);
    melt(smax(e, abs(d) - 0.12, 0.09), 0.05, 2);
    carve(egg(u, q - 0.14, d - 0.14, 0.18, 0.34, 0.16), 0.04, 2);
  }
  if (n > -0.3) {
    // Cheeks and snout.
    add(smax(hypot(v + 0.2 - 0.1 * x * x, n - 0.24 + 0.3 * x * x) - 0.25 + 0.05 * ax, ax - 0.95, 0.12) * 0.9 - 0.016 * t * smooth(0.3, 0.5, r), 1);
    melt(limb(x, v, n, 0, -0.14, 0.2, 0, -0.07, 0.78, 0.36, 0.2), 0.16, 1);
    // The plate: two arches side by side, the eyes sunk into them. They look aside, both the same way.
    const e = ax - 0.235, w = v - 0.42, o = disc(e, w + 0.02, 0.13, 0.28), p = x < 0 ? -e : e;
    add(smax(smax(hypot(e, max(0, w - 0.13)) - 0.245, -0.45 - w, 0.04), n - 0.46, 0.09), 8);
    carve(max(o, 0.34 - n), 0.03, 4);
    if (o < 0.1) add(max(o, n - 0.42, 0.1 - n, -p - 0.02, abs(w + 0.1) - 0.8 * (p + 0.02)), 3);
    // Nose, with its nostrils to the front.
    add(egg(x, v - 0.0, n - 0.87, 0.27, 0.18, 0.17), 5);
    carve(ball(ax - 0.1, v + 0.06, n - 1.03, 0.06), 0.02, 5);
    if (v < 0) {
      melt(egg(x, v + 0.7, n - 0.1, 0.72, 0.17, 0.2), 0.1, 0);
      // The gap under the lip, wider at the corners, where the fangs hang.
      carve(max(abs(v + 0.47 - 0.06 * ax) - 0.035, ax - 0.74, 0.1 - n), 0.03, 6);
      carve(egg(ax - 0.72, v + 0.46, n - 0.26, 0.15, 0.17, 0.2), 0.03, 6);
      add(tube(ax, v, n, [0.7, -0.34, 0.24, 0.1, 0.71, -0.5, 0.32, 0.085, 0.68, -0.68, 0.3, 0.02]), 7);
    }
  }
  return dist();
}, { name: 'Big Bad Coyote', step: 0.7, defaults: { eye: '#f2efe8', pupil: '#17161a', nose: '#1b1a1e', mouth: '#4a1a1e' } });

// --- Goldenstar Keycap: Bara -----------------------------------------------------------------------------------------------------------------------------------------------------------------
////////// A temple beast, half bull and half lion: blocky horns on the back corners, a lumpy forehead with stitches
// over it, scowling eyes above swollen cheeks, a ring through the broad nose, tusks standing in the lower jaw,
// and a mane in fat tassels, some of them bound with a clasp.

/** A strand of hair: 1 along its back, 0 in the groove to the next one. */
const strand = (p) => { const f = p - floor(p) - 0.5; return 1 - 4 * f * f; };
/** Tassels of hair on the face: root, tip (x, v), height of root and tip, width. */
const TASSELS = [
  [0, -0.82, 0, -1.18, 0.36, 0.2, 0.23], [0.4, -0.8, 0.46, -1.14, 0.32, 0.2, 0.19], [0.62, -0.34, 0.92, -0.98, 0.24, 0.12, 0.24],
  [0.64, -0.06, 1.04, -0.56, 0.14, 0.06, 0.2],
].map(([a, b, c, d, h, k, r]) => { const l = hypot(c - a, d - b); return [a, b, (c - a) / l, (d - b) / l, l, h, (k - h) / l, r]; });

model('4ea48a5c', 'Goldenstar Keycap', 'Bara', 'body face ear horn ring fang eye mark lip nose cheek clasp', { ear: 'face', horn: 'ring', mark: 'horn', lip: 'face', nose: 'face', cheek: 'face', clasp: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Mane: locks that run back from the face along the sides, and hang down behind.
  const hull = wedge(x, y, z, 0.88, 0.3, 1.24, 0.1, 0.24);
  if (hull > 0.75) return hull - 0.55;
  add(hull < 0.1 ? hull - 0.1 * strand(y > ax ? x * 4 + 0.35 * sin(z * 6) : z * 4 + 1.5 * y + 0.4 * sin(y * 6 - z * 3)) + 0.05 : hull, 0);
  if (n > -0.5) {
    for (const [px, py, dx, dy, l, h, k, r] of TASSELS) {
      const p = ax - px, q = v - py, s = p * dx + q * dy, t = p * dy - q * dx, d = egg(s - l * 0.42, t, n - h - k * s, l * 0.66, r, r * 0.95);
      add(d < 0.1 ? d - 0.045 * strand((t / r) * (2.1 + 0.8 * s) + 0.5) + 0.015 : d, 0);
    }
    // Clasps, not quite level with each other.
    const c = v + (x < 0 ? 0.4 : 0.2);
    add(box((ax - 0.94) * 0.86 + c * 0.5, c * 0.86 - (ax - 0.94) * 0.5, n - 0.14, 0.17, 0.09, 0.17, 0.04), 11);
    // Horns: they widen towards the end and are cut off square.
    const hu = (ax - 0.68) * 0.94 - (v - 0.5) * 0.34, hv = (v - 0.5) * 0.94 + (ax - 0.68) * 0.34;
    add(box(hu, hv - 0.22, n - 0.12, 0.13 + 0.26 * clamp(hv, 0, 0.6), 0.32, 0.2 + 0.1 * clamp(hv, 0, 0.6), 0.05) * 0.82, 3);
    // Ears, with the lobe hanging down.
    add(tube(ax, v, n, [0.72, 0.22, 0.2, 0.15, 0.9, 0.32, 0.18, 0.13, 1.06, 0.38, 0.14, 0.03]), 2);
    melt(limb(ax, v, n, 0.92, 0.26, 0.18, 0.98, 0.04, 0.14, 0.1, 0.06), 0.06, 2);
    carve(egg((ax - 0.88) * 0.9 + (v - 0.27) * 0.4, (v - 0.27) * 0.9 - (ax - 0.88) * 0.4, n - 0.36, 0.13, 0.08, 0.12), 0.04, 2);
  }
  if (n > 0) {
    // A shock of hair between the horns.
    add(egg(x, v - 0.88, n - 0.12, 0.56, 0.16, 0.22), 0);
    if (v > 0.45) for (const [a, d, l] of [[-0.42, -0.07, 0.2], [-0.26, 0.06, 0.33], [-0.1, -0.06, 0.24], [0.08, 0.07, 0.35], [0.25, -0.05, 0.27], [0.42, 0.07, 0.22]]) add(min(limb(x, v, n, a, 0.74, 0.26, a + d, 0.76 + 0.5 * l, 0.42, 0.13, 0.1), limb(x, v, n, a + d, 0.76 + 0.5 * l, 0.42, a - d, 0.78 + l, 0.42, 0.1, 0.02)), 0);
    // Forehead: swollen, with a dent down the middle.
    add(egg(x, v - 0.34, n - 0.08, 0.68, 0.52, 0.48), 1);
    melt(egg(ax - 0.22, v - 0.5, n - 0.36, 0.24, 0.2, 0.2), 0.06, 1);
    carve(egg(ax - 0.42, v - 0.1, n - 0.56, 0.22, 0.12, 0.2), 0.04, 1);
    melt(tube(ax, v, n, [0.06, 0.13, 0.5, 0.11, 0.38, 0.3, 0.46, 0.12, 0.66, 0.42, 0.28, 0.1]), 0.14, 1);
    add(egg((ax - 0.5) * 0.9 + (v + 0.05) * 0.44, (v + 0.05) * 0.9 - (ax - 0.5) * 0.44, n - 0.3, 0.27, 0.16, 0.22), 10);
    add(ball(ax - 0.41, v - 0.11, n - 0.42, 0.115), 6);
    // Stitches: three over the left eye, two higher up on the right.
    add(box(every((x + 0.03) * 0.86 - (v - 0.38) * 0.5, 3, 0.19), (v - 0.38) * 0.86 + (x + 0.03) * 0.5, n - 0.5, 0.05, 0.12, 0.13, 0.03), 7);
    add(box((x - 0.44) * 0.6 + (v - 0.64) * 0.0, every(v - 0.64, 2, 0.17), n - 0.34, 0.09, 0.05, 0.09, 0.03), 7);
    // Muzzle and jaw, teeth and tusks between them.
    add(egg(ax - 0.24, v + 0.29, n - 0.38, 0.32, 0.19, 0.28), 1);
    add(egg(every(x, 5, 0.13), v + 0.52, n - 0.54, 0.055, 0.1, 0.08), 5);
    add(tube(ax, v, n, [0, -0.7, 0.48, 0.12, 0.3, -0.79, 0.43, 0.14, 0.54, -0.68, 0.32, 0.1]), 8);
    add(tube(ax, v, n, [0.36, -0.58, 0.5, 0.13, 0.5, -0.5, 0.54, 0.11, 0.64, -0.29, 0.56, 0.02]), 5);
    // Nose and ring.
    melt(egg(x, v + 0.05, n - 0.5, 0.3, 0.2, 0.3), 0.04, 9);
    melt(egg(ax - 0.28, v + 0.13, n - 0.5, 0.17, 0.17, 0.25), 0.05, 9);
    carve(egg(ax - 0.23, v + 0.21, n - 0.74, 0.085, 0.085, 0.16), 0.03, 9);
    melt(egg(x, v + 0.18, n - 0.58, 0.12, 0.13, 0.2), 0.03, 9);
    const w = v + 0.31;
    add(max(hypot(hypot(x, w) - 0.23, n - 0.72 - 0.2 * w) - 0.075, w - 0.1), 4);
  }
  return dist();
}, { step: 0.7, defaults: { face: '#e8dccc', fang: '#f2ecdc', eye: '#e8762c', ring: '#8cc4d8' } });

// --- Nightcaps: Fugu v1 -----------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A pufferfish, half inflated and not pleased about it: a round-shouldered pillow, two big eyes in deep sockets under a
// thick V of a brow, blunt thorns in an arc round the back, one at each side and three low on the front, small fins. The
// mouth is a pursed ring; those called Toothy bare a row of interlocking fangs between thick lips instead.

const FUGU1_ARC = [
  [-0.86, 0.46, 0.94, -0.17, 0.04, 0.12, 0.16], [-0.68, 0.74, 1.02, -0.12, 0.1, 0.17, 0.17], [-0.34, 0.86, 1.1, -0.04, 0.12, 0.19, 0.17], [0.04, 0.9, 1.12, 0, 0.12, 0.19, 0.17],
  [0.38, 0.86, 1.1, 0.04, 0.12, 0.19, 0.17], [0.7, 0.74, 1.02, 0.12, 0.1, 0.17, 0.17], [0.86, 0.46, 0.94, 0.17, 0.04, 0.12, 0.16], [0, 0.6, 1.16, 0, 0.04, 0.2, 0.16],
];
const FUGU1_LOW = [
  [-0.86, -0.28, 0.66, -0.2, -0.06, 0.08, 0.17], [0.86, -0.24, 0.68, 0.2, -0.06, 0.08, 0.17],
  [-0.54, -0.7, 0.58, -0.05, -0.2, 0.1, 0.17], [0.02, -0.78, 0.52, 0, -0.21, 0.08, 0.16], [0.54, -0.7, 0.58, 0.05, -0.2, 0.1, 0.17],
  [-0.45, 0.92, 0.56, -0.03, 0.14, 0.07], [0.45, 0.92, 0.56, 0.03, 0.14, 0.07],
];
const fuguOne = (toothy) => (x, y, z) => {
  begin();
  add(smax(cap(x, y, z, 0.86, 0.36, 0, 1.2), (z - 0.96 - 0.24 * y) * 0.95, 0.46), 0);
  if (dist() > 0.45) return dist() - 0.3;
  if (z > 0.1) melt(egg(x, y - 0.03, z - 0.68 - 0.22 * y, 0.88, 0.88, 0.45), 0.2, 0);
  if (abs(x) > 0.6) fuguFin(y, z, 0.12, 0.8, 0.5, 7, 0);
  if (z > 0.6) {
    fuguEye(-(x + 0.42), y - 0.27, 0.42, 0.34, 0.24, 0.15, 0.23, 0, 1);
    fuguEye(x - 0.43, y - 0.2, 0.42, 0.33, 0.2, 0.09, 0.2, 0, 1);
    if (toothy) {
      const u = x - 0.05, v = y + 0.27 - 0.12 * u, b = dist(), e = disc(u, v, 0.36, 0.22);
      if (e < 0.3 && b < 0.4) {
        melt(hypot(e - 0.05, b - 0.02) - 0.07, 0.07, 0);
        carve(max(e, -b - 0.09), 0.03, 3);
        // The fangs: one zigzag gap from corner to corner.
        const k = u / 0.2, g = abs(v - (abs(k - floor(k) - 0.5) * 4 - 1) * 0.16) * 0.5 - 0.013;
        paint(max(e, b - 0.05), 3);
        carve(max(g, e + 0.02, -b - 0.17), 0.02, 3);
      }
    } else fuguPout(x, y + 0.2, 0.115, 0, 3);
  }
  melt(fuguThorns(x, y, z, y > 0.3 && z > 0.8 ? FUGU1_ARC : FUGU1_LOW, 0.045), 0.1, 2);
  return dist();
};
model('a5f26715', 'Nightcaps', 'Fugu v1', 'body eye tip lip', { tip: 'body', lip: 'body' }, fuguOne(false), {
  step: 0.7, defaults: { eye: '#23212a' }, shapes: { toothy: { map: fuguOne(true), of: (name) => name.includes('Toothy') } },
});
