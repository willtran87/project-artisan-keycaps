// The second half of the 40 begun in models10.js.

import './models9.js';
import './models10.js';
import {
  begin, add, melt, carve, paint, swell, dist, smax, clamp, scales, smooth, lerp,
  ball, egg, box, limb, disc, rect, poly, slab, cap, tube,
} from '../../render/sdf.js';
import { every, square } from '../parts.js';
import { noise } from '../../render/noise.js';
import { model, MORE, C, S, wedge } from './models2.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, PI } = Math;

// --- Artkey: Logo v2 -----------------------------------------------------------------------
// A thumbprint in thick ropes: arches round a core near the front right corner, running off
// every edge and down the sides as ribs. The corners flare, the far left one the most.

/** Which arch a spot on the top is on (0 is the innermost), how far it is from the middle of the rope, and the angle round the core. */
export const arches = (x, y) => {
  const s = (x - 0.66) * 0.77 - (y + 0.56) * 0.64;
  if (s > -0.17) return [0, s - 0.25 * round(s / 0.25), -9]; // two short ropes lie across the corner by the core
  const u = x - 0.34, w = y + 0.72, r = hypot(u, w), k = clamp(round((r - 0.1) / 0.205), 0, 8);
  return [k, r - 0.1 - k * 0.205, atan2(w, u)];
};
/** Where each arch is broken. */
const BREAKS = [9, 9, 9, 9, 2.65, 2.23, 1.78, 1.36, 9];

model('3100e7df', 'Artkey', 'Logo v2', 'body ridge core', { ridge: 'body', core: 'ridge' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), t = clamp(z / 0.95), f = 0.9 - 0.07 * t;
  const side = max(ax - f - 0.04 * y * y, ay - f - 0.04 * x * x) * 0.95, roof = z - 0.9 - 0.14 * clamp((y - x - 1.1) * 1.6) - 0.06 * clamp((x + y - 1.1) * 1.6);
  begin();
  add(smax(smax(side, roof, 0.1), -z, 0.04), 0);
  if (dist() > 0.2) return dist() - 0.12;
  const top = roof > side, [k, d, a] = arches(clamp(x, -0.88, 0.88), clamp(y, -0.88, 0.88));
  const g = hypot(d / 0.092, top ? clamp((0.13 - abs(a - BREAKS[k]) * (0.1 + k * 0.205)) / 0.06) * 0.98 : 0);
  if (g < 1) { if (roof > -0.08 && max(ax, ay) < 0.88) paint(-1, k < 3 ? 2 : 1); swell((top ? 0.12 : 0.09) * (1 - g * g) ** 0.5); }
  return dist();
}, { step: 0.6 });

// --- Booper-Omniclectic: Fang -----------------------------------------------------------------
// A baby dragon, all head: angry eyes in deep sockets, a snout like a moustache from cheek to
// cheek with two fangs under it, and its paws on a cloud.

model('988ff218', 'Booper-Omniclectic', 'Fang', 'body scale eye iris pupil tooth mouth cloud paw fin', { scale: 'body', iris: 'eye', cloud: 'body', paw: 'body', fin: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.95, 0.3, 0, 0.7), n - 0.16, 0.2), 7);
  if (z < 0.7) {
    // Curling clouds round the bottom.
    const p = abs(x) > abs(y) ? y : x, i = round(p / 0.62), u = p - i * 0.62, h = z - 0.3, r = hypot(u, h), g = r / 0.18 - atan2(h, u) / (2 * PI);
    if (dist() < 0.08) swell(0.06 - 0.09 * clamp(1.3 - abs(g - round(g)) * 5) - 0.04 * clamp(r * 5 - 1.2));
  }
  if (n > -0.7) {
    add(box(x, v - 0.2, n + 0.12, 0.88, 0.68, 0.54, 0.34), 0);
    // Ears at the top corners, hollow towards the front, and a ragged crest.
    const e = poly(ax, v, [0.5, 0.68, 0.74, 0.8, 0.98, 0.95, 0.96, 0.3, 0.8, 0.2]) - 0.03;
    add(smax(e, abs(n - 0.06) - 0.12, 0.08), 0);
    if (n > 0.06) carve(max(e + 0.075, 0.12 - n), 0.03, 9);
    add(limb(x, v, n, 0, 0.7, 0.24, 0, 0.98, 0.42, 0.13, 0.03), 9);
    add(limb(every(ax - 0.42, 3, 0.12), v + 0.5 * max(0, ax - 0.42), n, 0, 0.7, 0.22, 0, 0.88, 0.36, 0.09, 0.05), 9);
    // Scales on the forehead, down to a point between the eyes.
    if (dist() < 0.1 && ax < 0.36 - 0.7 * max(0, 0.42 - v) - 0.9 * max(0, v - 0.48)) { paint(-1, 1); swell(0.07 * scales(x, 2 - v, 0.2, 0.15) - 0.02); }
    // Huge eyes under slanting brows.
    carve(egg(ax - 0.55, v - 0.13, n - 0.46, 0.29, 0.34, 0.26), 0.05, 0);
    add(egg(ax - 0.55, v - 0.12, n - 0.22, 0.28, 0.33, 0.22), 2);
    paint(max(hypot(ax - 0.53, v - 0.1) - 0.21, 0.2 - n), 3);
    paint(max(hypot(ax - 0.52, v - 0.08) - 0.12, 0.2 - n), 4);
    melt(limb(ax, v, n, 0.14, -0.02, 0.46, 0.6, 0.52, 0.38, 0.11, 0.09), 0.05, 0);
    // The snout.
    melt(tube(ax, v, n, [0, -0.12, 0.44, 0.19, 0.34, -0.18, 0.4, 0.18, 0.72, -0.38, 0.18, 0.15]), 0.06, 0);
    melt(egg(ax - 0.22, v + 0.05, n - 0.56, 0.17, 0.14, 0.12), 0.08, 0);
    carve(egg(ax - 0.25, v + 0.07, n - 0.7, 0.05, 0.055, 0.09), 0.03, 6);
    add(egg(x, v + 0.46, n - 0.18, 0.5, 0.2, 0.32) - 0.014 * sin(v * 50), 6);
    add(limb(ax, v, n, 0.35, -0.3, 0.5, 0.35, -0.47, 0.52, 0.075, 0.02), 5);
    // Paws on the edge of the cloud.
    add(egg(every(ax - 0.48, 3, 0.17), v + 0.68, n - 0.32, 0.11, 0.13, 0.17), 8);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#f0ece0', tooth: '#f4f0e6', pupil: '#17141a' } });

// --- Macher Studio: Clay Floral Buds ---------------------------------------------------------------
// Three clay roses, leaves and sprays of berries heaped on a plain white key.

/** A rose seen from above: three rings of petals, each petal tucked under the next. */
const rose = (p, q, h, r, m) => {
  const d = smax(egg(p, q, h, r, r, r * 0.95), h - r * 0.55, r * 0.5);
  if (d > 0.06) return add(d - 0.03, m);
  const a = atan2(q, p) / (2 * PI) + 0.5, g = hypot(p, q) / r;
  let lo = 0, hi = 0.24;
  for (let j = 0; j < 3 && g > hi; j++) { const s = a * (3 + j) + j * 0.3; lo = hi; hi = [0.52, 0.8, 1.15][j] + 0.16 * (0.5 - s + floor(s)); }
  const f = clamp((g - lo) / (hi - lo));
  add(d + r * (0.22 * (1 - f) ** 1.5 - 0.03), m);
};
const leaf = (p, q, h, t, l, m) => {
  const c = cos(t), s = sin(t), a = p * c + q * s, b = q * c - p * s, w = 0.6 * l * max(0, 1 - (a / l) ** 2);
  add(max(abs(b) - w, abs(h - 0.2 * a * a) - 0.05, abs(a) - l) - 0.03 + 0.012 * sin((a - abs(b)) * 34) + 0.03 * clamp(1 - abs(b) / 0.03), m);
};

model('1db304eb', 'Macher Studio', 'Clay Floral Buds', 'body big mid small leaf berry bud', { mid: 'big', small: 'big', berry: 'mid', bud: 'small' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0, 0.8), 0);
  if (z < 0.5) return dist();
  const h = z - 0.8;
  leaf(x - 0.5, y - 0.42, h - 0.05, 0.75, 0.42, 4);
  leaf(x - 0.12, y - 0.68, h - 0.07, 1.7, 0.36, 4);
  leaf(x + 0.6, y - 0.04, h - 0.06, 2.9, 0.3, 4);
  leaf(x + 0.24, y + 0.68, h - 0.04, 4.3, 0.36, 4);
  rose(x - 0.26, y + 0.26, h - 0.16, 0.5, 1);
  rose(x + 0.3, y - 0.36, h - 0.16, 0.42, 2);
  rose(x + 0.5, y + 0.34, h - 0.12, 0.27, 3);
  for (const [a, b, r, m] of [[0.32, 0.36, 0.09, 5], [0.45, 0.3, 0.08, 5], [0.38, 0.48, 0.08, 5], [0.24, 0.5, 0.075, 5], [0.52, 0.44, 0.07, 5], [-0.74, 0.18, 0.09, 6], [-0.3, -0.06, 0.08, 6], [-0.2, -0.6, 0.09, 6], [-0.1, -0.72, 0.075, 6], [-0.32, -0.66, 0.075, 6], [0.74, 0.12, 0.08, 6]]) add(ball(x - a, y - b, h - 0.16, r), m);
  return dist();
}, { step: 0.7 });

// --- ProjectKey: Space Skull v2 ----------------------------------------------------------------------
// A glassy horned skull, all forehead, sunk to the chin in a mechanical collar.

model('1ade4633', 'ProjectKey', 'Space Skull v2', 'body skull horn eye', { skull: 'body', horn: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.1, 0.98, 0.1, 0.12), 0);
  if (n > -0.5) {
    // The rim of the collar, pinched by a clamp at each front corner.
    add(tube(ax, v, n, [0.1, 0.92, -0.06, 0.12, 0.66, 0.74, 0.06, 0.15, 0.84, 0.2, 0.14, 0.15, 0.72, -0.36, 0.24, 0.14, 0.42, -0.72, 0.3, 0.14, 0, -0.8, 0.3, 0.13]), 0);
    const p = (ax - 0.66) * 0.8 + (v + 0.56) * 0.6, q = (v + 0.56) * 0.8 - (ax - 0.66) * 0.6;
    add(box(p, q, n - 0.26, 0.2, 0.13, 0.2, 0.04) - 0.025 * sin(p * 46), 0);
    add(box(ax - 0.86, v + 0.1, n - 0.1, 0.1, 0.2, 0.18, 0.05), 0);
  }
  // A round hub with a cross in it on each side.
  if (ax > 0.7 && z < 0.8) { const r = hypot(y - 0.1, z - 0.42), a = atan2(z - 0.42, y - 0.1); if (r < 0.34) swell(r > 0.25 ? 0.06 : abs(sin(a * 2 + 0.8)) < 0.3 ? 0.04 : -0.05); }
  if (n > -0.3) {
    // A tall broad forehead, square at the corners, narrowing to the chin.
    add(limb(x, v, n, 0, 0.2, 0.0, 0, -0.38, 0.18, 0.68, 0.4), 1);
    melt(egg(ax - 0.4, v - 0.34, n - 0.38, 0.28, 0.27, 0.28), 0.14, 1);
    melt(limb(ax, v, n, 0.1, 0.05, 0.56, 0.44, 0.06, 0.4, 0.06, 0.07), 0.08, 1);
    carve(box(ax - 0.25, v + 0.1, n - 0.56, 0.155, 0.1, 0.22, 0.08), 0.04, 3);
    carve(max(poly(ax, v, [-0.1, -0.12, 0.03, -0.16, 0.08, -0.32, -0.1, -0.28]), 0.36 - n), 0.02, 3);
    carve(box(ax - 0.24, v + 0.42, n - 0.42, 0.1, 0.07, 0.2, 0.05), 0.03, 3);
    // Horns stand up from the corners of the brow.
    add(tube(ax, y, z, [0.42, 0.02, 1.2, 0.13, 0.57, 0.12, 1.4, 0.1, 0.64, 0.26, 1.58, 0.06, 0.56, 0.38, 1.73, 0.015]), 2);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#141318' } });

// --- Raw Studio: Omega ----------------------------------------------------------------------------------
// A chubby robot lying on its back, the whole cap: a round-topped head and a square trunk parted
// by a groove, with flat nubs for ears, arms and feet.

model('34388987', 'Raw Studio', 'Omega', 'body eye plate limb head', { plate: 'body', limb: 'body', head: 'body' }, (x, y, z) => {
  const ax = abs(x), top = 1.1 + 0.1 * y;
  begin();
  // The corners of the head are rounder than those of the trunk.
  add(smax(smax(rect(x, y, 0.96, 0.98, y > 0 ? 0.55 : 0.3), z - top + 0.16 * x * x + 0.12 * y * y, 0.42), -z, 0.04), 0);
  const cut = y - 0.16;
  paint(-cut, 4);
  paint(max(disc(x, y + 0.4, 0.62, 0.4), 0.6 - z), 2);
  carve(max(abs(cut) - 0.03, 0.3 - z), 0.05, 0);
  add(egg(ax - 0.6, y - 0.9, z - 0.84, 0.22, 0.17, 0.2), 3);
  add(box(ax - 0.97, y + 0.2, z - 0.62, 0.09, 0.36, 0.17, 0.08), 3);
  add(egg(ax - 0.44, y + 0.98, z - 0.46, 0.28, 0.12, 0.2), 3);
  add(egg(ax - 0.34, y - 0.5, z - 1.04, 0.18, 0.18, 0.15), 1);
  return dist();
}, { step: 0.85, defaults: { eye: '#f4f2ee' } });

// --- Resin Party: Blanks -----------------------------------------------------------------------------------
// The plain key they pour everything else into: steep at the back, sloped at the front, and
// a scooped top with a soft rim.

model('385324ed', 'Resin Party', 'Blanks', 'body top', { top: 'body' }, (x, y, z) => {
  const t = clamp(z / 1.04), w = 1 - 0.25 * t, s = min(1, abs(x) / 0.75), side = rect(x, y - 0.12 * t, w, w, 0.13 + 0.05 * t) * 0.95, roof = z - 1.04 + 0.09 * (1 - s * s) - 0.05 * y;
  begin();
  add(smax(smax(side, roof, 0.09), -z, 0.04), 0);
  paint(max(side + 0.012, -0.1 - roof), 1);
  return dist();
});

// --- Ritual Master: Decaffeinated Watcher --------------------------------------------------------------------
// A pillow of a cap with two wide sockets pressed into it, and at the bottom of each an eye
// open just a crack between puffy lids.

model('8dfd75c6', 'Ritual Master', 'Decaffeinated Watcher', 'body lid eye', { lid: 'body' }, (x, y, z) => {
  const Z = z - 0.6, ax = abs(x), v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.3, 0, 1.12), n - 0.4 + 0.16 * (x * x + v * v), 0.3), 0);
  if (n > 0) {
    carve(egg(ax - 0.44, v - 0.02, n - 0.5, 0.38, 0.52, 0.42), 0.06, 0);
    const p = ax - 0.42, q = v - 0.09;
    add(egg(p, q, n - 0.07, 0.2, 0.22, 0.17), 2);
    add(egg(p, q - 0.17 + 0.6 * p * p, n - 0.08, 0.27, 0.18, 0.18), 1);
    add(egg(p, q + 0.18 - 0.6 * p * p, n - 0.05, 0.25, 0.17, 0.18), 1);
    // The bridge of the nose, broader at the foot.
    melt(limb(x, v, n, 0, 0.3, 0.28, 0, -0.32, 0.26, 0.05, 0.14), 0.1, 0);
  }
  return dist();
}, { step: 0.85, defaults: { eye: '#17151a' } });

// --- Rubrehose: Lucette ------------------------------------------------------------------------------------------
// A cartoon face from the first talkies, as big as the top of a tall plain key: the cheeks hang over its sides.

model('ab488cae', 'Rubrehose', 'Lucette', 'body face eye star mouth tongue cheek', { star: 'face', mouth: 'eye', cheek: 'face' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0.02, 1.02), 0);
  x /= 1.14;
  const ax = abs(x), w = (y - 0.1) / 1.14;
  if (z > 0.7) {
    // Two tall arches for eyes, run together over a round muzzle.
    const lid = disc(ax - 0.21, w - 0.24, 0.24, 0.42), jaw = disc(x, w + 0.3, 0.46, 0.32);
    add(slab(min(lid, jaw), z, 0.8, 1.13, 0.1), 1);
    carve(max(disc(ax - 0.21, w - 0.26, 0.135, 0.3), 1.06 - z), 0.03, 2);
    paint(max(min(max(abs(ax - 0.21) - 0.022, abs(w - 0.24) - 0.22), max(abs(w - 0.16) - 0.022, abs(ax - 0.21) - 0.09)), z - 1.1), 3);
    add(egg(ax - 0.52, w + 0.16, z - 1.02, 0.19, 0.19, 0.17), 6);
    // Grin: open, with the tongue showing.
    const m = smax(disc(x, w + 0.32, 0.34, 0.23), w + 0.2 - 0.5 * x * x, 0.03);
    carve(max(m, 1.05 - z), 0.03, 4);
    paint(max(disc(ax - 0.08, w + 0.44, 0.11, 0.09), m, z - 1.1), 5);
  }
  return dist();
}, { step: 0.8, defaults: { eye: '#141318', tongue: '#e06c84' } });

// --- Suited Up Keycaps: Hugo ----------------------------------------------------------------------------------------
// A toad as square as the key: eyes in the top corners, a wide flat smile, a shaggy throat, and
// its arms folded underneath.

/** Locks of hair hanging in rows, each row half over the next: 0 at the root, 1 at the tip. */
const tuft = (u, w) => {
  let h = 0;
  for (let k = floor(w / 0.13); k > floor(w / 0.13) - 2; k--) {
    const f = w / 0.13 - k, t = u / 0.17 + (k & 1) * 0.5, g = abs(t - round(t)) * 2;
    if (g < 1.05 - f * 0.58) h = max(h, 0.3 + 0.4 * f - 0.3 * g * g);
  }
  return h;
};

model('51d1bc5a', 'Suited Up Keycaps', 'Hugo', 'body eye pupil', { pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.0, 0.16, 0.24), 0);
  // Arms folded across the belly, elbows filling the front corners.
  add(limb(ax, v, n, 0.84, -0.44, 0.06, 0.34, -0.74, 0.24, 0.24, 0.12), 0);
  add(limb(ax, v, n, 0.74, -0.78, -0.06, 0.2, -0.88, 0.14, 0.18, 0.12), 0);
  for (const p of [0, 0.09]) add(limb(ax, v, n, 0.36, -0.66 - p, 0.3, 0.1, -0.68 - p * 1.6, 0.3, 0.055, 0.04), 0);
  if (n > -0.5) {
    // Head from edge to edge, over a bulging throat.
    add(box(x, v - 0.36, n + 0.04, 0.95, 0.44, 0.4, 0.3), 0);
    add(egg(x, v + 0.2, n - 0.04, 0.84, 0.46, 0.44), 0);
    const m = v - 0.06 + 0.07 * cos(x * 4);
    // Warts: little ones on the brow and sides, a beard of bigger ones under the lip.
    if (dist() < 0.12) {
      if (m < -0.1 && disc(x, v + 0.14, 0.86, 0.5) < 0) swell(0.06 * tuft(x + 0.03 * sin(v * 9), -v - 0.05) - 0.01);
      else if (v > 0.6 || ax > 0.78 && v > -0.4) swell(0.09 * noise(x * 8, v * 8, n * 8, 3) - 0.035);
    }
    // Lips, and the smile between them.
    melt(limb(ax, v, n, 0, 0.06, 0.36, 0.7, 0.12, 0.2, 0.07, 0.05), 0.06, 0);
    melt(limb(ax, v, n, 0, -0.08, 0.38, 0.66, 0.02, 0.24, 0.06, 0.04), 0.05, 0);
    carve(max(abs(m) - 0.03, ax - 0.7, 0.04 - n), 0.05, 0);
    carve(ball(ax - 0.13, v - 0.3, n - 0.38, 0.035), 0.03, 0);
    // Eyes under heavy brows; a slit across each.
    add(egg(ax - 0.62, v - 0.56, n - 0.22, 0.27, 0.22, 0.2), 0);
    add(ball(ax - 0.56, v - 0.46, n - 0.32, 0.165), 1);
    paint(max(abs(v - 0.46) - 0.024, abs(ax - 0.56) - 0.11, 0.34 - n), 2);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#e8641c' } });

// --- Wildstory Caps: Ama ----------------------------------------------------------------------------------------------
// The pearl diver, with an octopus for a hat: it fills the back half of the key and hides her
// eyes, so only her nose, lips and chin look out between its arms.

model('793d3b3e', 'Wildstory Caps', 'Ama (the Sea Woman)', 'body face eye lip dot', { face: 'body', eye: 'face', lip: 'face', dot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.08, 0.3, 0.3), 0);
  if (n > -0.3) {
    // Her face, from the bridge of the nose down.
    carve(egg(x, v + 0.36, n - 0.5, 0.5, 0.66, 0.36), 0.08, 1);
    add(egg(x, v + 0.32, n - 0.06, 0.56, 0.66, 0.36), 1);
    melt(limb(x, v, n, 0, 0.1, 0.38, 0, -0.12, 0.54, 0.06, 0.09), 0.06, 1);
    melt(egg(ax - 0.09, v + 0.14, n - 0.48, 0.06, 0.05, 0.06), 0.03, 1);
    melt(egg(x, v + 0.72, n - 0.28, 0.2, 0.12, 0.14), 0.08, 1);
    add(egg(ax - 0.08, v + 0.35, n - 0.42, 0.15, 0.065, 0.09), 3);
    add(egg(x, v + 0.47, n - 0.42, 0.17, 0.07, 0.09), 3);
    add(egg(ax - 0.24, v - 0.0, n - 0.34, 0.12, 0.08, 0.08), 2);
    // The octopus's head comes down over her brow, dripping between nose and cheek.
    add(box(x, v - 0.52, n - 0.0, 0.94, 0.46, 0.44, 0.34), 0);
    melt(limb(ax, v, n, 0.24, 0.2, 0.42, 0.44, 0.0, 0.42, 0.12, 0.14), 0.1, 0);
    carve(egg(ax - 0.42, v - 0.6, n - 0.46, 0.15, 0.17, 0.08), 0.03, 0);
    add(egg(ax - 0.42, v - 0.6, n - 0.38, 0.13, 0.15, 0.11), 4);
    carve(egg(x, v - 0.52, n - 0.5, 0.16, 0.06, 0.12), 0.03, 0);
    melt(limb(ax, v, n, 0.8, 0.32, 0.2, 0.96, 0.34, 0.3, 0.1, 0.08), 0.05, 0);
    carve(ball(ax - 0.99, v - 0.345, n - 0.35, 0.045), 0.02, 0);
    // Two arms wind down each side of her face.
    add(tube(ax, v, n, [0.52, 0.06, 0.36, 0.17, 0.66, -0.2, 0.32, 0.16, 0.54, -0.46, 0.34, 0.14, 0.64, -0.7, 0.28, 0.12, 0.8, -0.78, 0.22, 0.09]), 0);
    add(tube(ax, v, n, [0.8, 0.12, 0.16, 0.17, 0.92, -0.18, 0.1, 0.15, 0.8, -0.44, 0.14, 0.13, 0.92, -0.68, 0.04, 0.1]), 0);
  }
  return dist();
}, { step: 0.75 });

// --- Nightcaps x Sludgekidd: Fughoul -------------------------------------------------------------------------------------
// A ghoul with spines for hair, one eye squinting under a heavy scowl, and a fat tongue lolling
// out between fangs like fingers.

model('10235b97', 'Nightcaps', 'ETF x Sludgekidd - Fughoul', 'body low horn eye tooth tongue mouth', { low: 'body', horn: 'body', mouth: 'low' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.16, 1.02, 0.22, 0.2), 0);
  paint(max(v + 0.3, z - 0.9), 1);
  if (dist() < 0.05 && v < -0.4) swell(0.012 * sin(v * 26 + 2 * sin(x * 3)));
  // Spines all the way round the crown, melting into the brow.
  const s = (2 * PI) / 13, a = atan2(y, x), b = a - s * round(a / s), q = square(x, y);
  if (z > 0.3 && y > -0.5) melt(limb(q * cos(b), q * sin(b), z, 0.7, 0, 0.82, 1.0, 0, 1.02, 0.22, 0.03), 0.1, 0);
  if (n > -0.3) {
    melt(egg(x, v - 0.24, n - 0.08, 0.8, 0.62, 0.36), 0.08, 0);
    add(tube(ax, v, n, [0.44, 0.52, 0.22, 0.19, 0.48, 0.78, 0.36, 0.15, 0.43, 1.0, 0.46, 0.04]), 2);
    // One eye stares, the other squints; a scowling brow runs over both from the nose.
    const big = x < 0, p = ax - 0.4, u = v - 0.12, t = p * 0.94 - u * 0.34, w = u * 0.94 + p * 0.34;
    carve(egg(t, w, n - 0.5, big ? 0.35 : 0.34, big ? 0.27 : 0.19, 0.24), 0.05, 0);
    add(egg(t, w, n - 0.29, big ? 0.3 : 0.29, big ? 0.23 : 0.16, 0.16), 3);
    melt(tube(ax, v, n, [0.06, 0.12, 0.4, 0.1, 0.34, 0.38, 0.38, 0.09, 0.72, 0.42, 0.22, 0.08]), 0.12, 0);
    melt(egg(x, v + 0.04, n - 0.38, 0.17, 0.12, 0.2), 0.05, 0);
    carve(ball(ax - 0.07, v + 0.07, n - 0.55, 0.045), 0.02, 6);
    // The mouth arches from cheek to cheek.
    carve(smax(egg(x, v + 0.56, n - 0.38, 0.62, 0.46, 0.26), v + 0.16 + 0.3 * x * x, 0.05), 0.04, 6);
    melt(tube(ax, v, n, [0, -0.12, 0.38, 0.06, 0.36, -0.16, 0.34, 0.08, 0.66, -0.34, 0.2, 0.08]), 0.05, 0);
    add(smax(egg(ax - 0.1, v + 0.62, n - 0.32, 0.3, 0.36, 0.34), v + 0.26, 0.05) - 0.012 * noise(x * 12, v * 12, n * 12, 2), 5);
    for (const [c, d, r, l] of [[0.3, -0.3, 0.1, 0.18], [0.47, -0.38, 0.115, 0.23], [0.63, -0.5, 0.115, 0.27]]) add(egg(ax - c, v - d, n - 0.54 + c * 0.35, r, l, 0.12), 4);
  }
  return dist();
}, { name: 'ETF x Sludgekidd: Fughoul', step: 0.65, defaults: { tooth: '#efe9da' } });

// --- Nork: Nonekomata -----------------------------------------------------------------------------------------------------
// A temple cat: a lifelike cat's mask leaning back against the key, tall ears standing up from its brow, slanted eyes, a
// fine nose and a neat muzzle. Laid on it like clay are brows, a crescent moon with a pearl and three strokes on the
// forehead, and three stripes on each cheek. A twisted rope runs behind the ears and down both sides of the face, and
// the rest of the key is cloth, falling in folds round the chin.

const NEKO_ROPE = [0, 0.96, -0.08, 0.12, 0.56, 0.92, -0.1, 0.12, 0.88, 0.6, -0.04, 0.13, 0.95, 0.2, 0.02, 0.12, 0.88, -0.16, 0.08, 0.11, 0.72, -0.44, 0.04, 0.08];
const NEKO_STRIPES = [[0.5, 0.0, 0.9, 0.08], [0.5, -0.12, 0.86, -0.16], [0.47, -0.24, 0.72, -0.42]];
model('73da4c74', 'Nork', 'Nonekomata', 'body ear mark eye nose muzzle rope moon face inner', { ear: 'body', nose: 'body', muzzle: 'face', rope: 'mark', moon: 'mark', face: 'body', inner: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.26, 0, 1.06), n - 0.16, 0.24), 0);
  if (dist() > 0.95) return dist() - 0.75; // the ears stand well clear of the rest
  // Folds, round the chin in front and hanging down behind.
  if (dist() < 0.1 && z > 0.06) swell(0.045 * lerp(sin(hypot(x * 0.8, v - 0.1) * 21 + 1.2 * sin(x * 5)), sin((ax > y ? y : x) * 13 + 2 * sin(z * 3)), smooth(-0.3, 0.3, y)) * smooth(0.06, 0.2, z));
  const q = (y - 0.26) * 0.5 + (z - 1.06) * 0.866, d = (z - 1.06) * 0.5 - (y - 0.26) * 0.866, r = tube(ax, v, n, NEKO_ROPE);
  add((r - 0.025 * abs(sin((v * 0.9 - ax) * 11 + 2.5 * n))) * 0.85, 6);
  if (n > -0.5) {
    // Broad at the cheeks, narrow at the chin.
    add(egg(x, v - 0.06, n - 0.02, 0.86 - 0.12 * smooth(0, -0.7, v), 0.82, 0.44), 8);
    if (q > -0.3) {
      const u = ax - 0.55 - 0.2 * q, e = smax((abs(u) - 0.3 + 0.27 * max(0, q) ** 1.4) * 0.9, q - 0.8, 0.16);
      melt(smax(max(e, -0.2 - q), abs(d + 0.02) - 0.13 + 0.05 * q, 0.1), 0.08, 1);
      carve(smax((hypot(abs(u) + 0.24, (q - 0.24) * 0.95) - 0.42) * 0.95, 0.02 - d, 0.05), 0.04, 9);
    }
    if (n > 0) {
      // A long nose down to a small neat muzzle.
      melt(limb(x, v, n, 0, 0.28, 0.4, 0, -0.32, 0.56, 0.12, 0.12), 0.14, 8);
      melt(egg(ax - 0.12, v + 0.5, n - 0.47, 0.2, 0.14, 0.15), 0.09, 5);
      melt(egg(x, v + 0.65, n - 0.36, 0.25, 0.14, 0.16), 0.07, 5);
      add(smax(egg(x, v + 0.35, n - 0.67, 0.15, 0.09, 0.08), ax * 0.7 - (v + 0.46) * 0.7, 0.03), 4);
      carve(max(ax - 0.014, abs(v + 0.49) - 0.09, 0.4 - n), 0.02, 4);
      // Slanted eyes, sunk in beside the nose.
      const t = (ax - 0.37) * 0.92 + (v - 0.15) * 0.39, w = (v - 0.15) * 0.92 - (ax - 0.37) * 0.39;
      carve(egg(t, w, n - 0.54, 0.24, 0.13, 0.16), 0.06, 8);
      add(egg(t, w, n - 0.36, 0.18, 0.09, 0.1), 3);
      // Markings.
      let m = tube(ax, v, n, [0.14, 0.17, 0.5, 0.03, 0.34, 0.35, 0.42, 0.075, 0.54, 0.42, 0.34, 0.06, 0.74, 0.44, 0.22, 0.02]);
      const f = egg(x, v - 0.06, n - 0.02, 0.86, 0.82, 0.44);
      for (const s of NEKO_STRIPES) { const k = clamp(((ax - s[0]) * (s[2] - s[0]) + (v - s[1]) * (s[3] - s[1])) / ((s[2] - s[0]) ** 2 + (s[3] - s[1]) ** 2)); m = min(m, smax(hypot(ax - s[0] - k * (s[2] - s[0]), v - s[1] - k * (s[3] - s[1])) - 0.025 - 0.05 * k, abs(f) - 0.05, 0.04)); }
      add(m, 2);
      add(smax(min(max(hypot(x, v - 0.5) - 0.15, 0.13 - hypot(x, v - 0.6)), hypot(x, v - 0.6) - 0.065), abs(f) - 0.06, 0.04), 7);
      add(limb(every(x, 3, 0.15), v, n, 0, 0.7, 0.3, 0, 0.86, 0.12, 0.045, 0.05), 2);
    }
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#e8b83c' } });

// --- Bro Caps: Erebus --------------------------------------------------------------------------------------------------------
// Death again, head on one side and jaw knocked loose, lying in a hood of heavy cloth: low at the
// front, a peak at the back, and hanging open to the right.

model('82ecea10', 'Bro Caps', 'Erebus', 'body skull socket', { skull: 'body', socket: 'body' }, (x, y, z) => {
  // It leans back less than the others: v runs up the face and n out of it.
  const v = y * 0.955 + (z - 0.7) * 0.296, n = (z - 0.7) * 0.955 - y * 0.296, r = hypot(x, v);
  begin();
  add(smax(cap(x, y, z, 0.88, 0.22, 0, 1.5), n - 0.24 - 0.44 * clamp(1.1 - hypot(x * 0.8 + 0.05, v - 1.05)), 0.2), 0);
  // Folds hanging off the crown of the hood.
  if (dist() < 0.1 && r > 0.7) swell(0.024 * clamp(r * 4 - 2.8) * clamp(1.2 - x + v) * sin((x * 0.8 - v * 0.5) * 11 + 5 * noise(x * 1.5, y * 1.5, z * 1.5, 5)));
  if (n > -0.4) {
    // The opening: a point at the top, a deep bowl at the lower right.
    const p = (x - 0.17 + 0.2 * v) / (0.76 - 0.36 * clamp((v + 0.1) / 0.94) ** 1.6), q = (v + 0.08) / 0.9, o = (v > -0.06 ? hypot(p, q) : square(p, q)) * 0.78 - 0.78;
    melt(hypot(o + 0.02, n - 0.24) - 0.08, 0.08, 0);
    carve(smax(o + 0.05, -0.12 - n + 0.24 * r * r, 0.2), 0.05, 0);
    // The skull, tipped and grinning, its brow against the cloth.
    const t = 0.14, x0 = (x - 0.07) / 1.32, v0 = (v - 0.03) / 1.24, h = (n + 0.3) / 1.1, u = x0 * cos(t) + v0 * sin(t), w = v0 * cos(t) - x0 * sin(t), au = abs(u);
    melt(egg(u, w - 0.2, h - 0.2, 0.45, 0.43, 0.36), 0.04, 1);
    melt(egg(au - 0.3, w + 0.08, h - 0.36, 0.14, 0.11, 0.17), 0.07, 1);
    melt(egg(u, w + 0.3, h - 0.3, 0.27, 0.2, 0.26), 0.08, 1);
    // The jaw hangs a little to one side.
    melt(egg(u - 0.04, w + 0.62, h - 0.28, 0.28, 0.12, 0.22), 0.03, 1);
    melt(limb(abs(u - 0.03), w, h, 0.36, -0.26, 0.2, 0.28, -0.6, 0.24, 0.06, 0.08), 0.05, 1);
    melt(limb(au, w, h, 0.09, 0.08, 0.5, 0.36, 0.15, 0.42, 0.05, 0.05), 0.08, 1);
    carve(egg(au - 0.2, w + 0.03, h - 0.6, 0.15, 0.13, 0.22), 0.04, 2);
    carve(egg(au - 0.05, w + 0.18, h - 0.62, 0.05, 0.09, 0.14), 0.02, 2);
    carve(egg(u, w + 0.46, h - 0.58, 0.26, 0.06, 0.24), 0.03, 2);
    add(box(every(u, 6, 0.082), w + 0.38, h - 0.5 + 0.8 * u * u, 0.034, 0.055, 0.05, 0.02), 1);
    add(box(every(u, 5, 0.082), w + 0.53, h - 0.48 + 0.8 * u * u, 0.034, 0.05, 0.05, 0.02), 1);
  }
  return dist();
}, { step: 0.7 });

// --- EzKeys: EzBook -------------------------------------------------------------------------------------------------------------
// A spell book, clasped shut, with a wide window in the cover and a flash of lightning in it.

const BOLT = [0.1, 0.36, -0.2, -0.05, -0.02, -0.05, -0.1, -0.36, 0.2, 0.05, 0.02, 0.05];

model('d5dd5733', 'EzKeys', 'EzBook', 'body page corner stud ring glass icon clasp', { corner: 'page', stud: 'body', ring: 'corner', icon: 'ring', clasp: 'corner' }, (x, y, z) => {
  begin();
  const u = x + 0.04;
  // Two covers with the pages between them, and a rounded spine on the left.
  add(box(u, y, z - 0.93, 0.9, 0.96, 0.11, 0.03), 0);
  add(box(u, y, z - 0.1, 0.9, 0.96, 0.1, 0.03), 0);
  add(box(u + 0.04, y, z - 0.5, 0.86, 0.88, 0.42, 0.02) + 0.012 * sin(z * 60), 1);
  add(smax(hypot((u + 0.72) * 1.7, z - 0.52) - 0.5, max(abs(y) - 0.96, abs(z - 0.52) - 0.52, u + 0.7), 0.04), 0);
  carve(max(abs(u + 0.76) - 0.02, 1.01 - z), 0.02, 0);
  if (z > 0.9) {
    const c = u - 0.06, ac = abs(c), ay = abs(y), h = z - 1.04;
    // Fretted corners, studded.
    const plate = max(poly(ac, ay, [0.84, 0.94, 0.3, 0.94, 0.34, 0.74, 0.5, 0.72, 0.56, 0.56, 0.66, 0.5, 0.68, 0.34, 0.84, 0.3]), c < 0 ? -9 : -9);
    add(slab(plate, h, -0.06, 0.06, 0.03), 2);
    add(egg(ac - 0.68, ay - 0.76, h - 0.05, 0.085, 0.085, 0.07), 3);
    add(egg(ac - 0.42, ay - 0.86, h - 0.05, 0.045, 0.045, 0.045), 3);
    add(egg(ac - 0.77, ay - 0.42, h - 0.05, 0.045, 0.045, 0.045), 3);
    // The window: a pointed ring, a dome of glass and the sign under it.
    const r = hypot(c, y);
    add(slab(min(r - 0.61, poly(ac, ay, [0, 0.76, 0.16, 0.54, 0, 0.3, -0.16, 0.54]), poly(ac, ay, [0.76, 0, 0.54, 0.16, 0.3, 0, 0.54, -0.16])), h, -0.06, 0.09, 0.05), 4);
    if (r < 0.5) { carve(slab(r - 0.47, h, 0.03, 1, 0.02), 0.02, 5); add(egg(c, y, h - 0.02, 0.47, 0.47, 0.12), 5); paint(r - 0.47, 5); paint(poly(c, y, BOLT), 6); }
  }
  add(box(x - 0.94, y + 0.02, z - 0.72, 0.15, 0.22, 0.3, 0.05), 7);
  carve(box(x - 1.1, y + 0.02, z - 0.72, 0.06, 0.1, 0.16, 0.02), 0.02, 7);
  return max(dist(), -z);
}, { step: 0.75, defaults: { page: '#f0ece2', glass: '#17161c' } });

// --- Fraktal Kaps: Zouwu (v2) -------------------------------------------------------------------------------------------------------
// The beast that runs a thousand miles a day: brows curled round its eyes like horns, a big
// heart of a nose over two fat whisker pads, and a double tongue hanging over the front.

model('97def02f', 'Fraktal Kaps', 'Zouwu (v2)', 'body brow eye nose mouth gum tooth tongue pad', { brow: 'body', nose: 'body', gum: 'mouth', tooth: 'brow', tongue: 'mouth', pad: 'brow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.02, 0.08, 0.2), 0);
  // A mane of long wet locks streaming back from the face.
  if (dist() < 0.14) { const a = atan2(v + 0.1, x), r = hypot(x, v + 0.1); swell(0.036 * sin(a * 30 + 2.4 * sin(r * 5 + a * 2)) * clamp(r * 2.4 - 1) + 0.02); }
  if (n > -0.4) {
    add(egg(x, v - 0.14, n - 0.04, 0.84, 0.66, 0.42), 0);
    melt(limb(x, v, n, 0, 0.62, 0.3, 0, 0.28, 0.46, 0.14, 0.15), 0.1, 0);
    // Brows start at the nose, arch over the eyes and curl in at the ends.
    carve(egg(ax - 0.46, v - 0.32, n - 0.48, 0.24, 0.18, 0.18), 0.05, 0);
    add(ball(ax - 0.45, v - 0.31, n - 0.34, 0.135), 2);
    add(tube(ax, v, n, [0.16, 0.34, 0.46, 0.08, 0.36, 0.54, 0.44, 0.11, 0.66, 0.6, 0.3, 0.12, 0.84, 0.42, 0.22, 0.1, 0.8, 0.2, 0.22, 0.06]), 1);
    // Whisker pads and the nose over them.
    add(egg(ax - 0.32, v + 0.06, n - 0.44, 0.33, 0.18, 0.24), 8);
    carve(ball(every(ax - 0.4, 3, 0.11), v + 0.06 - 0.04 * cos(ax * 28), n - 0.66, 0.025), 0.015, 0);
    add(egg(ax - 0.13, v - 0.24, n - 0.6, 0.18, 0.16, 0.13), 3);
    melt(limb(x, v, n, 0, 0.16, 0.6, 0, -0.06, 0.65, 0.17, 0.08), 0.04, 3);
    carve(limb(ax, v, n, 0.14, 0.24, 0.77, 0.07, 0.1, 0.8, 0.07, 0.04), 0.02, 4);
    // Jaws wide open: gums, small teeth between long fangs.
    add(egg(x, v + 0.62, n - 0.14, 0.6, 0.28, 0.32), 0);
    carve(egg(x, v + 0.46, n - 0.48, 0.48, 0.24, 0.32), 0.04, 4);
    add(tube(ax, v, n, [0, -0.22, 0.48, 0.055, 0.42, -0.24, 0.42, 0.055, 0.52, -0.46, 0.34, 0.05]), 5);
    add(egg(every(x, 5, 0.13), v + 0.31, n - 0.5, 0.055, 0.1, 0.06), 6);
    add(limb(ax, v, n, 0.42, -0.18, 0.5, 0.45, -0.56, 0.54, 0.09, 0.025), 6);
    add(limb(ax, v, n, 0.52, -0.68, 0.36, 0.56, -0.44, 0.42, 0.065, 0.025), 6);
    // The lower lip runs up past the corners of the mouth and ends in a curl.
    add(tube(ax, v, n, [0, -0.76, 0.38, 0.09, 0.4, -0.7, 0.36, 0.1, 0.68, -0.44, 0.28, 0.1, 0.9, -0.2, 0.22, 0.085, 0.95, 0.02, 0.26, 0.04]), 1);
    add(tube(abs(x + 0.06), v, n, [0.115, -0.44, 0.38, 0.11, 0.12, -0.72, 0.5, 0.135, 0.12, -0.88, 0.42, 0.12]), 7);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#c8283c', mouth: '#4c1420' } });

// --- Gothcaps: Cornelius ------------------------------------------------------------------------------------------------------------------
// A king who died shouting: a square skull as wide as the key, a row of big teeth over the open
// mouth, and a crown with a cross and two horns.

model('8e72fcc6', 'Gothcaps', 'Cornelius', 'body crown socket eye tooth mouth', { crown: 'body', tooth: 'body', socket: 'body', mouth: 'socket', eye: 'socket' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 0.98, 0.1, 0.16), 0);
  if (n > -0.5) {
    add(box(x, v - 0.12, n + 0.04, 0.92, 0.6, 0.4, 0.24), 0);
    // Heavy scowl, deep sockets, a nose like an upturned heart.
    melt(limb(ax, v, n, 0.1, 0.24, 0.42, 0.66, 0.44, 0.3, 0.1, 0.09), 0.08, 0);
    melt(egg(x, v - 0.02, n - 0.34, 0.22, 0.28, 0.16), 0.08, 0);
    carve(egg(ax - 0.43, v - 0.08, n - 0.48, 0.31, 0.24, 0.34), 0.04, 2);
    add(ball(ax - 0.42, v - 0.08, n - 0.16, 0.17), 3);
    carve(max(poly(ax, v, [-0.1, 0.1, 0.03, 0.08, 0.14, -0.15, 0.06, -0.22, -0.1, -0.17]), 0.24 - n), 0.03, 2);
    melt(egg(ax - 0.7, v + 0.24, n - 0.26, 0.24, 0.11, 0.2), 0.07, 0);
    // The upper jaw arches over the mouth; the lower one has dropped to the desk.
    melt(limb(ax, v, n, 0, -0.32, 0.32, 0.7, -0.5, 0.14, 0.16, 0.13), 0.08, 0);
    carve(egg(x, v + 0.8 + 0.1 * x * x, n - 0.34, 0.68, 0.3, 0.36), 0.04, 5);
    add(box(every(x, 8, 0.175), v + 0.47 + 0.3 * x * x, n - 0.44 + 0.36 * x * x, 0.075, 0.11, 0.1, 0.045), 4);
    melt(tube(ax, v, n, [0.84, -0.5, 0.04, 0.13, 0.78, -0.8, 0.14, 0.13, 0.4, -0.94, 0.22, 0.11, 0, -0.96, 0.24, 0.11]), 0.05, 0);
    add(egg(x, v + 0.76, n - 0.2, 0.28, 0.17, 0.2), 5);
    // The crown stands on the brow: a band, a point with an upturned cross, a horn at each end.
    const f = abs(n - 0.24 + 0.2 * x * x);
    add(smax(f - 0.1, poly(ax, v, [-0.2, 0.52, 0.98, 0.44, 1.02, 0.76, 0.9, 1.04, 0.82, 0.78, 0.36, 0.7, 0.25, 0.92, 0, 1.14, -0.2, 1.14]), 0.05), 1);
    add(smax(f - 0.15, max(abs(v - 0.54 + 0.05 * x * x) - 0.07, ax - 0.98), 0.05), 1);
    paint(max(0.5 - v, 0.74 - z), 1);
    if (n > 0.2) paint(min(max(ax - 0.045, abs(v - 0.82) - 0.17), max(abs(v - 0.75) - 0.04, ax - 0.12)), 2);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { mouth: '#241418' } });

// --- Just Another Keymaker: Spooder v1 ---------------------------------------------------------------------------------------------------------
// The first jumping spider: a great smooth dome of a back, a head with a scooped flat top and two
// big eyes in front, and stout legs tucked in all round.

model('4663cfc7', 'Just Another Keymaker', 'Spooder v1', 'body back leg eye', { back: 'body', leg: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.24, 0, 0.5), 2);
  add(egg(x, y - 0.38, z - 0.64, 0.97, 0.68, 0.7), 1);
  add(egg(x, y + 0.26, z - 0.5, 0.88, 0.66, 0.44), 0);
  // Three folded legs a side and two in front, pressed close to the body.
  for (const [a, b, c, d] of [[0.4, 0.44, 0.1, 0.5], [0.04, 0.02, -0.32, 0.56], [-0.3, -0.42, -0.7, 0.6]]) melt(tube(ax, y, z, [0.7, a, d, 0.17, 0.92, b, d - 0.18, 0.17, 0.92, c, 0.1, 0.13]), 0.05, 2);
  melt(tube(ax, y, z, [0.48, -0.6, 0.54, 0.18, 0.62, -0.84, 0.42, 0.2, 0.58, -0.96, 0.1, 0.15]), 0.04, 2);
  melt(limb(ax, y, z, 0.2, -0.76, 0.46, 0.2, -0.98, 0.08, 0.16, 0.13), 0.04, 2);
  // The top of the head: wider at the back, and dished.
  add(box(x / (1 + 0.24 * clamp(v + 0.2, 0, 0.6)), v - 0.08, n - 0.3, 0.64, 0.38, 0.32, 0.16), 0);
  carve(egg(x, v - 0.16, n - 0.72, 0.56, 0.24, 0.26), 0.08, 0);
  if (n > 0) {
    melt(egg(x, v + 0.24, n - 0.32, 0.72, 0.24, 0.26), 0.1, 0);
    add(ball(ax - 0.24, v + 0.25, n - 0.52, 0.15), 3);
    add(ball(ax - 0.52, v + 0.1, n - 0.54, 0.085), 3);
    add(ball(ax - 0.62, v + 0.27, n - 0.44, 0.08), 3);
    add(ball(ax - 0.76, v + 0.06, n - 0.36, 0.085), 3);
  }
  return max(dist(), -z);
}, { step: 0.85, defaults: { eye: '#121014' } });

// --- Keycat: Tete ----------------------------------------------------------------------------------------------------------------------------------
// A pangolin curled up asleep: big scales outside, and in the hollow its face coming in from the
// far left, a row of belly plates round the front, and the tail tapering up the right.

/** Belly plates from chest to tail, given as [across, up, radius]. */
const PLATES = [[-0.36, 0.2, 0.15], [-0.36, -0.03, 0.17], [-0.22, -0.24, 0.19], [0.06, -0.26, 0.19], [0.0, -0.02, 0.15], [0.26, -0.1, 0.16], [0.44, 0.02, 0.14], [0.53, 0.18, 0.115], [0.54, 0.32, 0.09], [0.5, 0.44, 0.075], [0.44, 0.54, 0.06], [0.36, 0.62, 0.05]];

model('539f698d', 'Keycat', 'Tete', 'body head eye nose tail belly ear', { head: 'body', nose: 'head', tail: 'body', belly: 'head', ear: 'head' }, (x, y, z) => {
  const Z = z - 0.6, n = Z * C - y * S;
  let v = y * C + Z * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.32, 1.04, 0.24, 0.28), 0);
  if (dist() > 0.6) return dist() - 0.42;
  // Scales point outwards from the hollow, row under row, larger as they go.
  const u = x - 0.1, w = v - 0.26, a = atan2(w, u), r = hypot(u, w) + 0.7 * max(0, 0.14 - n);
  if (dist() < 0.14 && r > 0.4) {
    let h = 0;
    for (const k of [floor(r / 0.27), floor(r / 0.27) - 1]) {
      const f = (r - k * 0.27) / 0.27, m = 6 + k * 4, t = (a * m) / (2 * PI) + (k & 1) * 0.5, g = abs(t - round(t)) * 2;
      if (f < 1.5 - 0.75 * g * g) h = max(h, 0.35 + 0.42 * f - 0.25 * g * g);
    }
    swell(0.12 * h - 0.03);
  }
  // Everything in the hollow lies inside one ball: away from it, the ball will do.
  const far = hypot(u, w, n - 0.25) - 0.95;
  if (far > 0.1) add(far, 0);
  else if (n > 0) {
    x /= 1.12; v = (v - 0.2) / 1.12 + 0.2;
    carve(egg(x - 0.12, v - 0.26, n - 0.4, 0.46, 0.44, 0.26), 0.06, 5);
    for (const [b, c, q] of PLATES) add(egg(x - b, v - c, n - 0.24, q, q, q * 0.9), 4);
    // Head and long snout, a bright eye, a tuft of an ear.
    add(limb(x, v, n, -0.4, 0.66, 0.2, -0.2, 0.6, 0.26, 0.27, 0.22), 0);
    add(limb(x, v, n, -0.24, 0.54, 0.32, 0.12, 0.42, 0.38, 0.21, 0.09), 1);
    add(ball(x - 0.19, v - 0.4, n - 0.4, 0.075), 3);
    add(ball(x + 0.2, v - 0.62, n - 0.48, 0.085), 2);
    add(egg(x + 0.44, v - 0.86, n - 0.36, 0.15, 0.07, 0.09), 6);
    // Two small paws.
    add(limb(x, v, n, -0.08, 0.26, 0.3, 0.1, 0.24, 0.36, 0.08, 0.04), 1);
    add(limb(x, v, n, 0.14, 0.12, 0.28, 0.34, 0.14, 0.32, 0.07, 0.04), 1);
  }
  return dist();
}, { step: 0.66, defaults: { eye: '#17151a' } });

// --- KrakenKap: Cacodemon ----------------------------------------------------------------------------------------------------------------------------
// A floating head: one sleepy eye under a smooth brow, a grin from side to side, and horns
// wherever they fit.

model('2dd74f02', 'KrakenKap', 'Cacodemon', 'body horn eye iris pupil tooth', { iris: 'eye', pupil: 'body', tooth: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.4, 1.08, 0.36, 0.4), hypot(x, v + 0.06, n * 0.6) - 1.04, 0.2), 0);
  // Skin like chewed leather, except on the forehead.
  if (dist() < 0.1) swell((0.05 * noise(x * 7, y * 7, z * 7, 3) + 0.03 * sin(v * 24 + 5 * noise(x * 3, v * 3, n * 3, 6)) - 0.03) * clamp(1.2 - 3 * (v - 0.2) + 2 * max(0, ax - 0.6)));
  // Two pairs of horns on top with nubs in front of them, and one at each bottom corner.
  for (const [a, b, c, d, e, f, r] of [[0.4, 0.66, 0.12, 0.44, 0.98, 0.34, 0.19], [0.76, 0.56, 0.0, 0.9, 0.82, 0.12, 0.17], [0.78, -0.62, 0.0, 0.95, -0.86, 0.02, 0.17]]) add(limb(ax, v, n, a, b, c, d, e, f, r, 0.035), 1);
  if (n > -0.1) {
    add(egg(ax - 0.52, v - 0.56, n - 0.22, 0.08, 0.08, 0.11), 1);
    add(egg(ax - 0.72, v - 0.5, n - 0.12, 0.08, 0.08, 0.11), 1);
    // The eye, sunk under a straight heavy lid.
    carve(egg(x, v - 0.16, n - 0.5, 0.52, 0.24, 0.24), 0.05, 0);
    add(egg(x, v - 0.18, n - 0.28, 0.45, 0.22, 0.2), 2);
    paint(max(disc(x, v - 0.17, 0.2, 0.2), 0.28 - n), 3);
    paint(max(disc(x, v - 0.16, 0.08, 0.12), 0.28 - n), 4);
    melt(tube(ax, v, n, [0, 0.38, 0.4, 0.13, 0.32, 0.36, 0.36, 0.12, 0.62, 0.2, 0.24, 0.07]), 0.08, 0);
    melt(tube(ax, v, n, [0, -0.08, 0.4, 0.06, 0.36, 0.0, 0.34, 0.05]), 0.05, 0);
    // The grin, its corners up beside the eye.
    const m = disc(x, v + 0.42 - 0.72 * x * x, 0.72, 0.13), q = n - 0.34 + 0.2 * x * x;
    melt(hypot(m, q) - 0.075, 0.05, 0);
    add(smax(m + 0.01, abs(q) - 0.1, 0.05) - 0.014 * abs(sin(x * 20)), 5);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#ece8d8', iris: '#1c6c54', pupil: '#121014' } });

// --- Bludgeoned Kaps: jAnus --------------------------------------------------------------------------------------------------------------------------------
// Two long sad faces grown into one square head, sharing the eye in the middle; the crown is
// torn off in lumps.

model('3638de10', 'Bludgeoned Kaps', 'jAnus', 'body eye', { eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.22, 1.12, 0.3, 0.22), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (n > -0.5) {
    // The ragged edge, with the top sunk behind it.
    carve(egg(x, v - 1.04, n + 0.16, 0.76, 0.3, 0.3), 0.06, 0);
    melt(ball(every(x, 5, 0.36), v - 0.72 + 0.04 * cos(x * 9), n + 0.08 + 0.1 * x * x, 0.24), 0.14, 0);
    // Round sockets: one in the middle, one on each edge.
    carve(egg(x, v - 0.16, n - 0.52, 0.3, 0.24, 0.26), 0.12, 0);
    carve(egg(ax - 0.9, v - 0.16, n - 0.38, 0.26, 0.24, 0.26), 0.12, 0);
    for (const [c, h] of [[0, 0.24], [0.8, 0.04]]) {
      const p = c ? ax - c : x, q = v - 0.14;
      melt(egg(p, q, n - h, c ? 0.22 : 0.27, 0.2, 0.14), 0.04, 0);
      carve(egg(p, q + 0.01, n - h - 0.16, 0.2, 0.1, 0.1), 0.02, 0);
      add(egg(p, q + 0.01, n - h, 0.19, 0.105, 0.125), 1);
    }
    // A nose each, broad at the tip.
    melt(limb(ax, v, n, 0.42, 0.18, 0.2, 0.46, -0.16, 0.42, 0.1, 0.17), 0.14, 0);
    melt(egg(abs(ax - 0.46) - 0.13, v + 0.2, n - 0.4, 0.08, 0.075, 0.1), 0.04, 0);
    carve(ball(abs(ax - 0.46) - 0.07, v + 0.3, n - 0.5, 0.04), 0.03, 0);
    // Full lips turned down at the corners, the two mouths touching in the middle.
    const p = ax - 0.46, q = v + 0.52 + 0.5 * p * p;
    melt(egg(p, q - 0.07, n - 0.28, 0.42, 0.09, 0.15), 0.08, 0);
    melt(egg(p, q + 0.09, n - 0.28, 0.36, 0.1, 0.16), 0.08, 0);
    carve(max(abs(q) - 0.014, abs(p) - 0.42, 0.1 - n), 0.05, 0);
    melt(egg(p, v + 0.84, n - 0.22, 0.28, 0.15, 0.18), 0.1, 0);
    carve(egg(x, v + 0.86, n - 0.44, 0.1, 0.2, 0.16), 0.08, 0);
  }
  return max(dist(), -z);
}, { step: 0.8 });
