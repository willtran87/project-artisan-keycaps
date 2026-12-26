// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models58.js to models67.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, pointEar, paw, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models61.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Hello Caps: Fugkotsu --------------------------------------------------------------------------------------
// The clay sculpt: a pufferfish served up on a key. Its spiny head lies along the back with both eye tubes standing up,
// the belly swells into fat lobes down the sides round a yellow yolk, and the tail fans out over the front.

const FUGKOTSU_LOBES = [0.86, 0.24, 0.21, 0.2, 0.8, -0.12, 0.27, 0.24, 0.5, -0.42, 0.27, 0.22, 1.0, -0.36, 0.17, 0.2, 0.8, -0.6, 0.24, 0.2];
const FUGKOTSU_SPIKES = [0.92, 0.88, 0.84, 1.12, 1.04, 0.98, 0.95, 0.5, 0.78, 1.16, 0.5, 0.9, 0.0, 0.98, 0.98, 0.0, 1.12, 1.17, 0.74, 0.98, 0.92, 0.79, 1.13, 1.1];
const FUGKOTSU_TAIL = [0.68, -0.66, 0.62, -0.83, 0.48, -0.94, 0.33, -0.95, 0.1, -0.86, -0.03, -0.9, -0.16, -0.84, -0.25, -0.7];
const FUGKOTSU_LIP = [-0.98, 0.16, 0.86, 0.07, -0.84, 0.46, 0.98, 0.08, -0.48, 0.66, 1.04, 0.08, 0, 0.72, 1.06, 0.08, 0.48, 0.66, 1.04, 0.08, 0.84, 0.46, 0.98, 0.08, 0.98, 0.16, 0.86, 0.07];

model('1be49f5f', 'Hello Caps', 'Fugkotsu', 'body yolk hole', { hole: 'body' },(x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.9, 0.08, 0, 0.8), 0);
  if (z > 0.3) {
    // The head behind its rolled lip, spines and eyes.
    melt(smax(egg(x, y - 0.74, z - 0.72, 1.1, 0.4, 0.36), abs(x) - 1.0, 0.14), 0.08, 0);
    if (y > -0.1) melt(tube(x, y, z, FUGKOTSU_LIP), 0.07, 0);
    if (y > 0.2 && z > 0.6) for (let i = 0; i < 24; i += 6) { const s = FUGKOTSU_SPIKES; melt(limb(ax, y, z, s[i], s[i + 1], s[i + 2], s[i + 3], s[i + 4], s[i + 5], 0.14, 0.025) * 0.9, 0.08, 0); }
    const v = y * C + (z - 0.6) * S - 0.95, n = (z - 0.6) * C - y * S;
    melt(ball(ax - 0.42, v, n + 0.27, 0.23), 0.08, 0);
    melt(hypot(hypot(ax - 0.42, v) - 0.115, n + 0.06) - 0.06, 0.05, 0);
    carve(limb(ax, v, n, 0.42, 0, -0.2, 0.42, 0, 0.1, 0.075), 0.02, 2);
    // Lobes, each with its own crease.
    if (ax > 0.1 && y < 0.6) for (let i = 0; i < 20; i += 4) { const l = FUGKOTSU_LOBES; add(egg(ax - l[i], y - l[i + 1], z - 0.8, l[i + 2], l[i + 2], l[i + 3]), 0); }
    // The yolk runs down to the left.
    const q = smin(disc(x - 0.12, y - 0.24, 0.62, 0.46), disc(x + 0.48, y + 0.02, 0.32, 0.36), 0.3);
    if (q < 0.4) {
      const h = 1.12 - 0.12 * clamp((q + 0.3) / 0.3) - 0.05 * max(0, -x);
      add(smax(q, z - h, 0.12) * 0.9, 1);
      carve(egg(x - 0.14, y - 0.3, z - 1.2, 0.3, 0.18, 0.16), 0.1, 1);
      carve(ball(x - 0.17, y - 0.27, z - 1.09, 0.08), 0.05, 1);
    }
    // Tail: two fans of rays, split down the middle.
    if (y < -0.1 && z > 0.6) for (let i = 0; i < 16; i += 2) { const t = FUGKOTSU_TAIL, a = i < 8 ? 0.16 : 0.0; melt(limb(x, y, z, a, -0.3, 0.98, t[i], t[i + 1], 0.86, 0.08, 0.085), 0.02, 0); }
  }
  if (dist() < 0.05 && material() === 0) swell(0.02 * (noise(x * 7, y * 7, z * 7, 4) - 0.5));
  return max(dist(), -z);
}, { step: 0.75 });

// --- Hello Caps: Furballs --------------------------------------------------------------------------------------
// A cat rolled into a perfect ball: ears, muzzle and both paws lie flat against it.

const FURBALL_BEANS = [0.82, -0.22, 0.53, 0.66, -0.5, 0.56, 0.53, -0.75, 0.39];

model('79a27cac', 'Hello Caps', 'Furballs', 'body ear eye pad', { pad: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1.04, v = y * 0.868 + Z * 0.497, n = Z * 0.868 - y * 0.497;
  begin();
  add(hypot(x, y, Z) - 1.03, 0);
  if (dist() < 0.4 && n > -0.6) {
    if (v > 0.1) {
      // Each ear is a triangle folded back over the ball.
      const s = 0.683 * ax + 0.73 * v, t = 0.73 * ax - 0.683 * v - 0.07, b = atan2(s, n) - 0.92;
      const e = smax(smax(-b, (abs(t) - 0.42 * (1 - b / 0.95)) * 0.92, 0.12), -n - 0.5, 0.05);
      raise(e - 0.06, 0.035, 0, 0.05);
      raise(e + 0.02, 0.05, 1, 0.03);
    }
    if (n > 0) {
      // Only the lower edge of the muzzle shows.
      if (v < -0.44) sink(abs(disc(ax - 0.22, v + 0.46, 0.235, 0.2)) - 0.014, 0.03, 0);
      raise(disc(ax - 0.46, v, 0.255, 0.3), 0.045, 2, 0.04);
    }
    if (v < 0.2) {
      raise(hypot(ax - 0.76, v + 0.53, n - 0.38) - 0.45, 0.07, 0, 0.06);
      const l = min(limb(ax, v, n, 0.95, -0.36, 0.29, 0.76, -0.68, 0.21, 0.165), ...[0, 3, 6].map((i) => hypot(ax - FURBALL_BEANS[i] * 1.04, v - FURBALL_BEANS[i + 1] * 1.04, n - FURBALL_BEANS[i + 2] * 1.04) - 0.105));
      raise(l, 0.03, 3, 0.03);
    }
  }
  return max(dist(), -z);
}, { step: 0.8 });

// --- Hello Caps: Schrodogger and Casted by Hello & Friends -------------------------------------------------------
// The cat from the box, by itself and in halves: a round head with triangle ears and a muzzle hanging over the chest,
// two raised paws, and where the experiment went wrong a skull with a bone in its teeth.

const helloBox = (x, y, z, v, chest) => {
  add(wedge(x, y, z, 0.92, 0.12, 0.92, 0.22, 0.1), chest);
};
/** The lower edge of the face: a muzzle in two rounds, hanging over the chest. */
const helloMuzzle = (ax, v) => min(-0.27 - v, disc(ax - 0.23, v + 0.25, 0.24, 0.18));
const helloHead = (x, y, z, v, n, m, far, low) => {
  add(smax(smax(smin(wedge(x, y, z, 0.91, 0.34, 1.12, 0.42, 0.34), egg(x, v + 0.03, n - 0.2, 0.64, 0.56, 0.35), 0.16), low, 0.07), far, 0.03), m);
};
const helloEar = (ax, v, n, m, inner) => {
  if (v < 0.2) return;
  const e = poly(ax, v, [0.32, 0.79, 0.9, 1.08, 0.84, 0.42]);
  melt(smax(e - 0.055, abs(n - 0.18) - 0.15, 0.08), 0.06, m);
  paint(max(e + 0.02, 0.24 - n), inner);
};
const helloPaw = (ax, v, n, m, toe, pad) => {
  const p = ax - 0.76, q = v + 0.44;
  add(egg(p, q, n - 0.32, 0.33, 0.35, 0.36), m);
  if (n > 0.2) {
    add(egg(p, q + 0.25, n - 0.52, 0.16, 0.09, 0.11), pad);
    add(egg(abs(p) - 0.19, q + 0.13, n - 0.58, 0.075, 0.08, 0.08), toe);
    add(egg(p, q + 0.07, n - 0.65, 0.08, 0.085, 0.07), toe);
  }
};
const helloSkull = (sx, v, n, skull, hole) => {
  // sx runs outwards from the seam.
  carve(egg(sx - 0.3, v + 0.52, n - 0.42, 0.5, 0.17, 0.3), 0.04, hole);
  melt(hypot(hypot(sx - 0.42, v - 0.12) - 0.205, n - 0.47) - 0.04, 0.09, skull);
  carve(ball(sx - 0.42, v - 0.12, n - 0.56, 0.21), 0.02, hole);
  carve(limb(sx, v, n, 0.06, -0.1, 0.56, 0.13, -0.04, 0.56, 0.04), 0.015, hole);
  add(egg(every(sx - 0.33, 4, 0.165), v + 0.33, n - 0.39 + 0.12 * sx, 0.085, 0.15, 0.11), skull);
};
const helloBone = (x, v, n, bone) => {
  add(limb(x, v, n, 0.42, -0.52, 0.42, 0.84, -0.5, 0.42, 0.13), bone);
  add(egg(x - 0.92, v + 0.38, n - 0.4, 0.15, 0.14, 0.15), bone);
  add(egg(x - 0.95, v + 0.62, n - 0.38, 0.15, 0.14, 0.15), bone);
};

const helloHalf = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, L = x < 0;
  begin();
  helloBox(x, y, z, v, 0);
  helloHead(x, y, z, v, n, 0, x + 0.01, helloMuzzle(ax, v));
  // The skull lies a step lower, with the edge of the box standing round it.
  add(smax(smax(smax(smin(wedge(x, y, z, 0.8, 0.3, 1.04, 0.34, 0.32), egg(x - 0.34, v - 0.08, n - 0.16, 0.5, 0.52, 0.32), 0.14), -0.25 - v, 0.08), 0.02 - x, 0.02), ax - 0.84, 0.1), 8);
  if (L) helloEar(ax, v, n, 0, 1); else helloEar(ax + 0.08, v + 0.06, n, 8, 2);
  if (n > 0) {
    if (L) {
      add(smax(hypot(ax - 0.48, v - 0.12) - 0.15, abs(n - 0.42) - 0.08, 0.04), 3);
      helloPaw(ax, v, n, 5, 6, 7);
    } else {
      helloSkull(x, v, n, 8, 9);
      add(ball(x - 0.42, v - 0.12, n - 0.3, 0.17), 4);
      helloBone(x, v, n, 10);
    }
  }
  return max(dist(), -z);
};

const helloWhole = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  helloBox(x, y, z, v, 11);
  helloHead(x, y, z, v, n, 0, -9, helloMuzzle(ax, v));
  helloEar(ax, v, n, 0, x < 0 ? 1 : 2);
  if (n > 0) {
    add(smax(hypot(ax - 0.48, v - 0.12) - 0.155, abs(n - 0.42) - 0.08, 0.04), x < 0 ? 3 : 4);
    helloPaw(ax, v, n, 5, 6, 7);
  }
  return max(dist(), -z);
};

const helloBones = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  helloBox(x, y, z, v, 11);
  helloHead(x, y, z, v, n, 8, -9, -0.25 - v);
  helloEar(ax, v, n, 8, 1);
  if (n > 0) {
    helloSkull(ax, v, n, 8, 9);
    add(ball(ax - 0.42, v - 0.12, n - 0.3, 0.17), 4);
    if (x < 0.1) helloPaw(-x + 0.16, v, n, 5, 6, 7);
    if (x > 0) helloBone(x, v, n, 10);
  }
  return max(dist(), -z);
};

model('84b6f5d0', 'Hello Caps', 'Schrodogger', 'body ear earR eye socket paw toe pad skull hole bone', { earR: 'skull', paw: 'body', toe: 'ear', pad: 'ear', hole: 'skull', bone: 'skull', socket: 'skull' }, helloHalf, { step: 0.7 });

// Painted by hand on the finished casts. Each painter gets the place on the face (x, |x|, v, n) and the material there: 0 head, 5 paw, 6 toe, 8 skull, 11 box;
// it lays on 12 mark, 13 dot, 14 ink, or 10, the bone, for a second colour on the arms.
const b4Painted = (cast, draw) => (x, y, z) => {
  const d = cast(x, y, z);
  if (d < 0.05) { const Z = z - 0.6; draw(x, abs(x), y * C + Z * S, Z * C - y * S, material(), y, z); }
  return d;
};
/** Arms in another colour than the paws at their ends. */
const b4Sleeve = (ax, v, n, m) => { if (m === 5) paint(0.3 * n - 0.46 - v, 10); };
/** Katsune: a fox with three red strokes on the brow and whisker marks beside the eyes. */
const b4Katsune = (x, ax, v, n, m) => {
  if (m !== 0 || n < 0) return;
  paint(min(disc(x, v - 0.5, 0.065, 0.15), disc((x + 0.24) * 0.8 + (v - 0.5) * 0.6, (v - 0.5) * 0.8 - (x + 0.24) * 0.6, 0.05, 0.095), disc(x - 0.27, v - 0.44, 0.07, 0.055)), 12);
  paint(min(line(ax, v, 0.7, 0.16, 0.82, 0.24, 0.04), line(ax, v, 0.69, 0.05, 0.82, 0.03, 0.04)), 12);
};
/** Cowabungo: a turtle with a red band over his eyes, spots on the brow and an emblem on the plastron. */
const b4Turtle = (x, ax, v, n, m) => {
  if (m === 0) { paint(max(abs(v - 0.11 + 0.1 * max(0, 0.3 - n)) - 0.15, -0.3 - n), 12); if (n > 0) paint(min(disc(x + 0.34, v - 0.46, 0.12, 0.085), disc(x - 0.02, v - 0.49, 0.1, 0.095), disc(x - 0.36, v - 0.42, 0.1, 0.085)), 13); }
  if (m === 11 && n > 0) { const w = v + 0.78; paint(disc(x, w, 0.44, 0.22), 13); paint(min(line(x, w, -0.2, 0.02, 0.2, -0.04, 0.055), line(x, w, -0.02, 0.13, 0.03, -0.14, 0.06), disc(x + 0.14, w - 0.02, 0.09, 0.055)), 14); }
};
/** Cat-man: a cowl down to the muzzle, grey arms in black gloves, a yellow oval with a bat on the chest. */
const b4Bat = (x, ax, v, n, m) => {
  b4Sleeve(ax, v, n, m);
  if (n < 0) return;
  if (m === 0) paint(max(v + 0.1 - 0.06 * smooth(0.1, 0.35, ax), ax - 0.5), 12);
  if (m === 11) {
    const w = v + 0.8; paint(max(-0.6 - v, ax - 0.36), 12);
    paint(disc(x, w, 0.38, 0.15), 13);
    paint(min(line(ax, w, 0, 0, 0.12, 0.0, 0.032), disc(ax - 0.19, w, 0.1, 0.08)), 14);
  }
};
/** Zombie pox: red blotches, one brow higher than the other. */
const b4Pox = (x, ax, v, n, m) => {
  if (n < 0) return;
  if (m === 0) { paint(min(disc(x - 0.74, v - 0.3, 0.13, 0.12), disc(x + 0.54, v + 0.1, 0.12, 0.1)), 12); paint(min(line(x, v, -0.56, 0.4, -0.36, 0.45, 0.055), line(x, v, 0.24, 0.48, 0.48, 0.56, 0.055)), 13); }
  if (m === 5) paint(disc(x + 0.98, v + 0.32, 0.14, 0.16), 12);
  if (m === 11) paint(min(disc(x - 0.3, v + 0.52, 0.12, 0.13), disc(x + 0.36, v + 0.86, 0.13, 0.1)), 12);
};
/** Villager: brown hair in scallops round a pale face, a small red nose, red sleeves, dark trousers over a pale hem. */
const b4Villager = (x, ax, v, n, m, y, z) => {
  b4Sleeve(ax, v, n, m);
  if (m === 0 && (n < 0.1 || disc(x, v + 0.1, 0.7, 0.56) + 0.1 * abs(sin(atan2(x, v + 0.1) * 5)) > 0)) paint(-1, 12);
  if (m === 0 && n > 0.1) paint(poly(x, v, [0, 0.1, 0.085, -0.05, -0.085, -0.05]), 13);
  if (m === 3 || m === 4) paint(disc(x < 0 ? x + 0.44 : x - 0.45, v - 0.15, 0.085, 0.085), 14);
  if (m === 11) { if (z < 0.16) paint(-1, 9); else if (z < 0.42) paint(-1, 14); }
};
/** Brawler: scowling black eyes between two red cheeks, tongue out, one red toe on each black paw. */
const b4Brawler = (x, ax, v, n, m) => {
  if (n < 0) return;
  if (m === 0) paint(max(disc(ax - 0.24, v - 0.36, 0.18, 0.15), v - 0.38 - 0.5 * (ax - 0.24)), 12);
  if (m === 6) paint(abs(ax - 0.76) - 0.1, 13);
  if (m === 11) paint(disc(x + 0.04, v + 0.58, 0.085, 0.19), 13);
};
/** Unnamed 1: a splat on the cat's brow, a star on the skull's. */
const b4Splat = (x, ax, v, n, m) => {
  if (n < 0) return;
  if (m === 0) { const p = x + 0.3, q = v - 0.46, r = hypot(p, q); paint(min(r - 0.16 - 0.07 * sin(atan2(q, p) * 5 + 0.6), disc(p + 0.2, q + 0.13, 0.1, 0.07)), 12); }
  if (m === 8) { const p = x - 0.34, q = v - 0.52, r = hypot(p, q); let a = atan2(q, p) - PI / 2; a = abs(a - (2 * PI / 5) * round(a / (2 * PI / 5))); paint(r * cos(a) + 0.95 * r * sin(a) - 0.21, 13); }
};
/** Sugar dots: blue spots all over the yellow skull, white scribbles on the pink. */
const B4_DOTS = [0.2, 0.42, 0.085, 0.46, 0.5, 0.1, 0.72, 0.62, 0.075, 0.72, 0.2, 0.1, 0.16, 0.02, 0.07, 0.7, -0.08, 0.09, 0.32, 0.72, 0.07];
const b4Dots = (x, ax, v, n, m, y, z) => {
  if (m === 8) { if (v < -0.18 && n > 0.3) paint(-1, 13); for (let i = 0; i < 21; i += 3) paint(hypot(x - B4_DOTS[i], v - B4_DOTS[i + 1]) - B4_DOTS[i + 2], 12); }
  if (m === 0 && ((x > -0.36 && x < 0.1 && v > 0.12) || (x > 0.8 && z > 0.2 && z < 0.75) || (n < -0.1 && z > 0.5))) paint(0.09 - abs(noise(x * 7 + 9, y * 7 + 9, z * 7 + 9, 5) - 0.5), 13);
};
/** Gemini: a ring of the other colour painted round the skull's socket. */
const b4Socket = (x, ax, v, n, m) => { if (m === 8 && n > 0.2) paint(abs(hypot(x - 0.42, v - 0.12) - 0.22) - 0.05, 12); };
/** Jigglypuff: a curl on the brow, an open mouth under the muzzle, rings round the eyes and a line round each foot. */
const b4Puff = (x, ax, v, n, m) => {
  if (n < 0) return;
  if (m === 3 || m === 4) paint(0.105 - hypot(ax - 0.48, v - 0.12), 9);
  if (m === 0) {
    const p = x - 0.02, q = v - 0.56;
    paint(min(max(abs(hypot(p, q) - 0.18) - 0.032, q - 0.12 - p), abs(hypot(p + 0.03, q + 0.01) - 0.07) - 0.028, line(p, q, 0.16, 0.1, 0.24, 0.22, 0.032), line(p, q, -0.15, 0.12, -0.36, 0.18, 0.03)), 12);
  }
  if (m === 11) {
    paint(poly(x, v, [-0.22, -0.36, 0.22, -0.36, 0.14, -0.62, 0, -0.72, -0.14, -0.62]), 14); paint(disc(x, v + 0.64, 0.12, 0.09), 13);
    paint(abs(disc(ax - 0.5, v + 1.04, 0.27, 0.22)) - 0.025, 12);
  }
};

model('89b671a9', 'Hello Caps', 'Casted by Hello & Friends', 'body ear earR eye eyeR paw toe pad skull hole bone chest mark dot ink', { mark: 'ear', dot: 'mark', ink: 'eye', ear: 'body', earR: 'ear', eyeR: 'eye', paw: 'body', toe: 'paw', pad: 'toe', skull: 'body', hole: 'skull', bone: 'skull', chest: 'body' }, helloWhole, { step: 0.7, shapes: {
  katsune: { map: b4Painted(helloWhole, b4Katsune), of: (name, at) => at === 0 },
  turtle: { map: b4Painted(helloWhole, b4Turtle), of: (name, at) => at === 1 },
  bat: { map: b4Painted(helloWhole, b4Bat), of: (name, at) => at === 2 },
  pox: { map: b4Painted(helloWhole, b4Pox), of: (name, at) => at === 5 },
  gemini: { map: b4Painted(helloHalf, b4Socket), of: (name, at) => at === 6 || at === 7 },
  villager: { map: b4Painted(helloWhole, b4Villager), of: (name, at) => at === 11 },
  dots: { map: b4Painted(helloHalf, b4Dots), of: (name, at) => at === 12 },
  brawler: { map: b4Painted(helloWhole, b4Brawler), of: (name, at) => at === 13 },
  splat: { map: b4Painted(helloHalf, b4Splat), of: (name, at) => at === 14 },
  puff: { map: b4Painted(helloWhole, b4Puff), of: (name, at) => at === 18 },
  half: { map: helloHalf, of: (name) => ['Hello skynet', 'Creamy pearl', 'Unnamed 3'].includes(name) },
  bones: { map: helloBones, of: (name) => name === 'unnamed' },
} });

// --- Noob Studio: Meow ------------------------------------------------------------------------------------------
// A long-haired cat whose head is the whole key: every hair combed away from the nose, button eyes under heavy lids.

const MEOW_MOUTH = [0, -0.8, 0.14, -0.85, 0.34, -0.82, 0.56, -0.7];
const meowMouth = (x, v) => { let d = 9; for (let i = 0; i < 6; i += 2) d = min(d, line(x, v, MEOW_MOUTH[i], MEOW_MOUTH[i + 1], MEOW_MOUTH[i + 2], MEOW_MOUTH[i + 3], 0.02)); return d; };
const meowHair = (x, v, z) => { const a = atan2(x, v + 0.55), r = hypot(x, v + 0.55); return noise(a * 9, r * 2.6, z * 0.5, 7) * 0.65 + noise(a * 19, r * 5, 0, 8) * 0.35 - 0.5; };

model('7df6b184', 'Noob Studio', 'Meow', 'body ear rim eye eyeR cheek nose mouth', { ear: 'body', rim: 'ear', eyeR: 'eye', cheek: 'body', nose: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.28, 1.1, 0.34, 0.26), 0);
  if (n > -0.5) {
    melt(egg(x, v + 0.02, n - 0.06, 0.96, 0.92, 0.42), 0.12, 0);
    if (v > 0.1) {
      const e = poly(ax, v, [0.36, 0.72, 0.84, 1.1, 1.0, 1.02, 1.02, 0.36]);
      melt(smax(e - 0.03, abs(n - 0.16) - 0.2, 0.12), 0.1, 0);
      const i = poly(ax, v, [0.47, 0.72, 0.9, 1.02, 0.92, 0.42]);
      if (n > 0.1) { carve(max(i - 0.03, 0.26 - n), 0.03, 2); paint(i + 0.03, 1); }
    }
    if (n > 0 && dist() < 0.5) {
      // Muzzle, chin and the brow over the eyes.
      melt(egg(x, v + 0.52, n - 0.42, 0.24, 0.42, 0.22), 0.16, 0);
      melt(egg(ax - 0.24, v + 0.66, n - 0.42, 0.3, 0.2, 0.2), 0.12, 0);
      melt(egg(x, v + 0.98, n - 0.28, 0.42, 0.2, 0.24), 0.12, 0);
      melt(limb(ax, v, n, 0.14, 0.1, 0.42, 0.66, -0.02, 0.32, 0.12, 0.1), 0.12, 0);
      carve(egg(ax - 0.41, v + 0.16, n - 0.56, 0.19, 0.15, 0.14), 0.08, 0);
    }
  }
  if (material() === 0 && dist() < 0.08) swell(0.07 * meowHair(x, v, z));
  if (n > 0.1 && dist() < 0.4) {
    if (material() === 0) paint(disc((ax - 0.72) * 0.86 - (v + 0.4) * 0.5, (v + 0.4) * 0.86 + (ax - 0.72) * 0.5, 0.13, 0.24) + 0.05 * noise(ax * 9, v * 9, 1, 3), 5);
    add(ball(ax - 0.4, v + 0.14, n - 0.41, 0.185), x < 0 ? 3 : 4);
    add(smax(egg(x, v + 0.56, n - 0.63, 0.2, 0.14, 0.11), v + 0.48, 0.06), 6);
    sink(min(line(x, v, 0, -0.64, 0, -0.78, 0.018), meowMouth(ax, v)), 0.06, 7);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Noob Studio: ClownJ ----------------------------------------------------------------------------------------
// The joker: a white head with green hair combed back at the sides, a bowler on top, and a red-lipped grin from ear to ear.

const CLOWNJ_LIP = [0, -0.5, 0.56, 0.095, 0.36, -0.42, 0.54, 0.095, 0.66, -0.24, 0.42, 0.095, 0.82, -0.2, 0.28, 0.095, 0.86, -0.38, 0.24, 0.09, 0.7, -0.68, 0.34, 0.095, 0.4, -0.88, 0.42, 0.1, 0, -0.95, 0.44, 0.1];
const CLOWNJ_TEETH = [0, -0.5, 0.36, -0.42, 0.66, -0.24, 0.82, -0.2, 0.86, -0.38, 0.7, -0.68, 0.4, -0.88, 0, -0.95];
const CLOWNJ_MARK = [0.26, 0.55, 0.42, 0.7, 0.52, 0.52, 0.42, 0.44, 0.3, 0.33, 0.25, 0.42], CLOWNJ_TEAR = [0.3, -0.07, 0.54, -0.05, 0.48, -0.16, 0.48, -0.3, 0.39, -0.3, 0.38, -0.16];

model('f83d5cfa', 'Noob Studio', 'ClownJ', 'body hair hat lip tooth nose socket iris pupil mark dot', { pupil: 'socket', nose: 'lip', dot: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.3, 1.14, 0.28, 0.3), 0);
  // Hair: thick locks combed back from the temples, behind the ears.
  if (ax > 0.4 && y > -0.5) {
    const g = abs(sin(atan2(z - 0.45, ax - 0.6) * 5 + 2.4 * y));
    add((smax(egg(ax - 0.76, y - 0.36, z - 0.62, 0.42, 0.72, 0.68), ax - 1.13, 0.1) + 0.09 * (1 - g) ** 2) * 0.75, 1);
  }
  if (ax > 0.7) {
    melt(egg(ax - 1.06, y + 0.26, z - 0.74, 0.12, 0.22, 0.34), 0.04, 0);
    carve(egg(ax - 1.17, y + 0.3, z - 0.78, 0.08, 0.13, 0.22), 0.04, 0);
  }
  if (n > -0.3) {
    melt(egg(x, v - 0.06, n - 0.02, 0.86, 0.84, 0.46), 0.14, 0);
    if (n > 0) {
      // Angry brow, then the eye in its black socket.
      melt(limb(ax, v, n, 0.1, 0.2, 0.47, 0.6, 0.38, 0.33, 0.11, 0.1), 0.1, 0);
      carve(egg(ax - 0.4, v - 0.14, n - 0.6, 0.2, 0.18, 0.15), 0.06, 0);
      raise(disc(ax - 0.43, v - 0.12, 0.21, 0.2), 0.04, 6, 0.05);
      raise(disc(ax - 0.395, v - 0.12, 0.145, 0.155), 0.065, 7, 0.04);
      if (material() === 7) paint(disc(ax - 0.38, v - 0.12, 0.045, 0.12), 8);
      raise(poly(ax, v, CLOWNJ_MARK), 0.02, 9);
      raise(poly(ax, v, CLOWNJ_TEAR), 0.02, 9);
      // The grin.
      const t = poly(ax, v, CLOWNJ_TEETH);
      if (t < 0.1) {
        carve(max(t, 0.18 - n), 0.02, 4);
        add(max(egg(x, v + 0.5, n - 0.02, 0.94, 0.66, 0.44), t), 4);
        if (material() === 4) sink(abs(every(x, 9, 0.2)) - 0.012, 0.05, 4, 0.02);
      }
      add(tube(ax, v, n, CLOWNJ_LIP), 3);
      add(ball(x, v + 0.18, n - 0.64, 0.26), 5);
    }
  }
  if (z > 1) {
    raise(poly(x, y, [0.3, 0.5, 0.44, 0.6, 0.6, 0.52, 0.56, 0.7, 0.62, 0.84, 0.42, 0.8, 0.28, 0.88, 0.32, 0.7]), 0.02, 10);
    // The bowler stands up straight on the back of his head.
    const h = (z - 1.13) * 0.97 + (y - 0.6) * 0.2, w = (y - 0.6) * 0.97 - (z - 1.13) * 0.2, r = hypot(x, w);
    add(smax(r - 0.34, abs(h - 0.05 - 0.6 * x * x) - 0.035, 0.05) * 0.85, 2);
    add(smax(r - 0.215 - 0.04 * h, h - 0.42, 0.14), 2);
    if (h > 0.03 && h < 0.4 && r < 0.4) sink(abs(h - 0.13) - 0.014, 0.03, 2, 0.02);
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- Noob Studio: Dead Bear -------------------------------------------------------------------------------------
// A small bear leaning out of the key on two big paws: crosses for eyes, his tongue out, and plasters stuck on behind.

model('9a181d5', 'Noob Studio', 'Dead Bear', 'body ear brow cross muzzle nose tongue pad plaster', { ear: 'tongue', nose: 'brow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.3, 0, 1.08), 0);
  // Arms and paws.
  add(limb(ax, y, z, 0.7, -0.4, 0.6, 0.76, -0.72, 0.56, 0.36, 0.4), 0);
  add(egg(ax - 0.77, v + 0.64, n - 0.4, 0.42, 0.41, 0.34), 0);
  const V = v + 0.06;
  if (v > -0.8 && n > -0.1) {
    // A dent in the key all round the head sets it off.
    carve(egg(x, V, n - 0.68, 0.76, 0.7, 0.5), 0.05, 0);
    add(egg(x, V, n - 0.62, 0.62, 0.54, 0.46), 0);
    melt(egg(ax - 0.27, V + 0.16, n - 0.66, 0.35, 0.34, 0.36), 0.1, 0);
    // Ears.
    const e = hypot(ax - 0.53, V - 0.46);
    melt(smax(e - 0.23, abs(n - 0.66) - 0.09, 0.09), 0.04, 0);
    if (n > 0.6) carve(max(e - 0.155, 0.69 - n), 0.03, 1);
  }
  if (material() === 0 && dist() < 0.06) swell(0.028 * (noise(x * 15, y * 15, z * 15, 6) - 0.5));
  if (n > 0.3) {
    if (V > -0.75 && ax < 0.75) {
      raise(rect(ax - 0.29, V - 0.29 + 0.12 * (ax - 0.29), 0.14, 0.055, 0.03), 0.05, 2);
      const p = ax - 0.33, q = V - 0.07, a = (p + q) * 0.707, b = (p - q) * 0.707;
      raise(min(rect(a, b, 0.18, 0.05, 0.02), rect(a, b, 0.05, 0.18, 0.02)), 0.045, 3);
      add(egg(x, V + 0.27, n - 0.9, 0.38, 0.27, 0.27), 4);
      add(egg(x, V + 0.13, n - 1.14, 0.145, 0.115, 0.1), 5);
      if (material() === 4) sink(min(line(x, V, 0, -0.22, 0, -0.36, 0.016), line(ax, V, 0, -0.36, 0.2, -0.38, 0.016)), 0.04, 4);
      add(limb(x, V, n, 0.14, -0.38, 1.1, 0.18, -0.5, 1.07, 0.085, 0.08), 6);
    }
    if (v < -0.2 && ax > 0.3) {
      const p = ax - 0.77, q = v + 0.64;
      const g = min(disc(p + 0.09, q + 0.14, 0.2, 0.18), disc(p + 0.14, q - 0.19, 0.085, 0.1), disc(p - 0.08, q - 0.18, 0.085, 0.1), disc(p - 0.25, q - 0.03, 0.08, 0.085));
      raise(g, 0.05, 7, 0.04);
    }
  }
  if (z > 0.9 && y > 0) {
    const p = x + 0.02, q = y - 0.55, k = (a) => rect(p * cos(a) + q * sin(a), q * cos(a) - p * sin(a), 0.36, 0.1, 0.09);
    raise(k(0.42), 0.035, 8);
    raise(k(-0.42), 0.06, 8);
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- Noob Studio: Deadruma --------------------------------------------------------------------------------------
// A daruma with the lid off: the brain bulges out of the hood, one eye is still waiting for its wish, and a skull and
// crossbones sits where the blessing should be.

const DEADRUMA_BROW = [0.24, 0.1, 0.34, 0.25, 0.52, 0.34, 0.7, 0.28, 0.79, 0.1], DEADRUMA_BEARD = [0.27, -0.26, 0.45, -0.25, 0.65, -0.23, 0.79, -0.32, 0.8, -0.46, 0.68, -0.57, 0.52, -0.6];
const DEADRUMA_STRIPE = [0.0, -0.77, 0, 0.055, 0.045, -0.88, 0, 0.085, 0.045, -1.0, 0, 0.08, 0, -1.12, 0, 0.055, -0.07, -1.2, 0, 0.03];
/** A brush stroke, thickest in the middle. */
const deadrumaBrush = (x, v, p, r) => { let d = 9; const m = p.length / 2 - 1; for (let i = 0; i < m; i++) d = min(d, limb(x, v, 0, p[2 * i], p[2 * i + 1], 0, p[2 * i + 2], p[2 * i + 3], 0, r * (0.45 + 0.75 * sin((PI * i) / m)), r * (0.45 + 0.75 * sin((PI * (i + 1)) / m)))); return d; };

model('905e306c', 'Noob Studio', 'Deadruma', 'body brain face ink eye pupil gold bone crease', { eye: 'face', pupil: 'ink', crease: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.9, v = y * 0.667 + Z * 0.745, n = Z * 0.667 - y * 0.745;
  begin();
  // A bell with a leaning front.
  const w = 0.99 - 0.06 * smooth(-0.6, 0.4, v), top = v < 0 ? ax - w : hypot(ax / w, v / 1.0) * 0.97 - 0.97;
  add(smax(smax(cap(x, y, z, 0.86, 0.34, 0, 1.8), n - 0.38 + 0.13 * x * x, 0.3), top, 0.24), 0);
  if (v > 0.1) {
    const b = egg(x, v - 0.72, n + 0.02, 0.6, 0.46, 0.52);
    add(b, 1);
    if (material() === 1 && dist() < 0.05) {
      const g = noise(x * 6.5, v * 6.5, n * 6.5, 12) + 0.35 * noise(x * 13, v * 13, n * 13, 13) - 0.67;
      swell(-0.05 * clamp(1 - abs(g) / 0.075) - 0.05 * clamp(1 - ax / 0.025));
    }
  }
  if (n > 0 && dist() < 0.4) {
    // The face lies in a window, the hood dipping in a point over the nose.
    const f = smax(rect(x, v + 0.08, 0.88, 0.59, 0.26), v - 0.24 - 0.5 * ax + 0.25 * ax * ax, 0.08);
    sink(f, 0.03, 2);
    if (f < 0.1) {
      melt(egg(x, v + 0.13, n - 0.42, 0.13, 0.26, 0.17), 0.06, 2);
      melt(egg(ax - 0.12, v + 0.25, n - 0.43, 0.11, 0.09, 0.11), 0.05, 2);
      // Each eye sits in a dark lid line.
      raise(disc(ax - 0.5, v - 0.04, 0.17, 0.165), 0.03, 8, 0.03);
      raise(disc(ax - 0.5, v - 0.04, 0.14, 0.135), 0.06, 4, 0.05);
      if (x < 0) raise(disc(x + 0.47, v - 0.03, 0.075, 0.08), 0.075, 5);
      sink(line(ax, v, 0, -0.46, 0.56, -0.38, 0.02), 0.06, 8);
      raise(deadrumaBrush(ax, v, DEADRUMA_BROW, 0.07), 0.06, 3, 0.05);
      raise(deadrumaBrush(ax, v, DEADRUMA_BEARD, 0.065), 0.06, 3, 0.05);
      raise(disc(x, v + 0.61, 0.11, 0.075), 0.06, 3, 0.05);
    }
    if (v < -0.6) {
      // Stripes and the skull and crossbones.
      raise(min(tube(ax - 0.42, v, 0, DEADRUMA_STRIPE), tube(ax - 0.72, v, 0, DEADRUMA_STRIPE)), 0.035, 6);
      const k = smin(disc(x, v + 0.9, 0.16, 0.12), rect(x, v + 1.0, 0.09, 0.07, 0.03), 0.04);
      raise(min(k, line(ax, v, 0, -1.15, 0.17, -1.09, 0.03), line(ax, v, 0, -1.15, 0.17, -1.21, 0.03)), 0.045, 7);
      if (material() === 7) paint(min(disc(ax - 0.065, v + 0.9, 0.045, 0.045), disc(x, v + 0.975, 0.02, 0.025)), 0);
    }
  }
  // Gold down the flanks.
  if (ax > 0.7 && material() === 0) paint(max(abs(n + 0.16) - 0.13, abs(v - 0.28) - 0.4), 6);
  return max(dist(), -z);
}, { step: 0.6 });

// --- Noob Studio: Ggiz ------------------------------------------------------------------------------------------
// The bomb expert: a shaggy round head, red goggles with green glass, a striped helmet, and two rows of teeth on show.

const GGIZ_TUFTS = [0.74, 0.34, 0.06, 1.06, 0.52, -0.04, 0.78, -0.18, 0.12, 1.12, -0.12, 0.06, 0.78, -0.36, 0.12, 1.17, -0.42, 0.04, 0.76, -0.52, 0.12, 1.1, -0.72, 0.06, 0.64, -0.68, 0.18, 0.98, -0.96, 0.14, 0.48, -0.74, 0.26, 0.72, -1.1, 0.22, 0.28, -0.74, 0.34, 0.42, -1.14, 0.3, 0.08, -0.74, 0.38, 0.12, -1.18, 0.36, 0.52, 0.62, -0.05, 0.74, 0.96, -0.12];

model('39245eb5', 'Noob Studio', 'Ggiz', 'body goggle lens stripe helmet gum tooth nose ear ring knob', { nose: 'goggle', ring: 'helmet' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.36, 1.06, 0.28, 0.32), 0);
  melt(egg(x, v + 0.14, n - 0.02, 0.94, 0.92, 0.5), 0.12, 0);
  // Tufts, no two sides alike.
  const lean = x > 0 ? 0.05 : -0.04;
  if (n < 0.6) for (let i = 0; i < 54; i += 6) { const g = GGIZ_TUFTS; melt(limb(ax, v + lean * (i % 12 ? 1 : -1), n, g[i], g[i + 1], g[i + 2], g[i + 3], g[i + 4], g[i + 5], 0.2, 0.03) * 0.9, 0.05, 0); }
  if (dist() < 0.1) {
    const a = atan2(x, v + 0.1), r = hypot(x, v + 0.1);
    swell(0.13 * (noise(a * 9, r * 3.6, n, 21) - 0.5));
  }
  // The ears stand out sideways, one ring each.
  if (ax > 0.6) {
    const e = smax(poly(ax, v, [0.7, 0.28, 1.17, 0.36, 1.14, -0.04, 0.74, -0.14]) - 0.04, abs(n - 0.24) - 0.09, 0.05);
    add(e, 0);
    paint(max(poly(ax, v, [0.74, 0.24, 1.14, 0.32, 1.1, 0.0, 0.78, -0.09]), 0.24 - n), 8);
    add(limb(ax, v, n, 1.04, 0.02, 0.36, 1.07, -0.2, 0.34, 0.08), 9);
  }
  if (v > 0.1) {
    // Helmet: red down the middle, blue beside it, orange outside.
    const h = egg(x, v - 0.5, n - 0.04, 0.76, 0.52, 0.52);
    add(h, ax < 0.22 ? 1 : ax < 0.44 ? 3 : 4);
    add(smax(h - 0.05, ax - 0.2, 0.04), 1);
    add(limb(ax, v, n, 0.52, 0.72, 0.4, 0.56, 0.8, 0.56, 0.09), 10);
  }
  if (n > 0) {
    const g = hypot(ax - 0.41, v - 0.24);
    add(limb(ax, v, n, 0, 0.3, 0.52, 0.3, 0.26, 0.52, 0.13), 1);
    add(smax(g - 0.34, abs(n - 0.46) - 0.18, 0.12), 1);
    add(egg(ax - 0.41, v - 0.24, n - 0.62, 0.205, 0.205, 0.1), 2);
    // The grin.
    const t = v + 0.16 - 0.06 * x * x, b = -0.78 + 0.42 * x * x - v, m = v + 0.46 - 0.22 * x * x;
    const d = smax(smax(t, b, 0.05), ax - 0.84, 0.08);
    if (d < 0.2) {
      add(smax(d, n - 0.55 + 0.24 * x * x, 0.07), 5);
      add(smax(rect(every(x, 9, 0.158), abs(m) - 0.084, 0.076, 0.08, 0.05), n - 0.61 + 0.24 * x * x, 0.07), 6);
    }
    add(egg(x, v + 0.06, n - 0.58, 0.13, 0.1, 0.12), 7);
    // Whiskers hang over the upper gum.
    melt(limb(ax, v, n, 0.12, -0.13, 0.52, 0.66, -0.17, 0.4, 0.075, 0.08), 0.04, 0);
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- Noob Studio: Pumpkinween -----------------------------------------------------------------------------------
// A square pumpkin with a grin cut into it: staring eyeballs deep in folded black sockets, stumpy teeth.

const PUMPKINWEEN_EYE = [0.57, 0.64, 0.79, 0.45, 0.77, 0.06, 0.55, -0.1, 0.18, -0.13, 0.08, 0.06, 0.09, 0.24, 0.34, 0.5];
const PUMPKINWEEN_MOUTH = [0, -0.38, 0.27, -0.35, 0.5, -0.27, 0.75, -0.22, 0.71, -0.51, 0.54, -0.79, 0.27, -0.91, 0, -0.94];

model('8241e8ba', 'Noob Studio', 'Pumpkinween', 'body rim hollow eye pupil tooth stem', { rim: 'body', pupil: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.28, 1.1, 0.36, 0.26), 0);
  if (n > -0.5) melt(egg(x, v, n - 0.06, 0.95, 0.95, 0.42), 0.14, 0);
  // Ribs run together at the stem.
  if (dist() < 0.12) {
    const q = clamp(1.2 - y * 0.9, 0.55, 1), u = ax / q;
    const r = min(abs(u - 0.24), abs(u - 0.66)) * q;
    swell(-0.05 * (1 - smooth(0, 0.16, r)) * (n > 0 ? max(smooth(0.35, 0.7, v), smooth(0.8, 0.92, ax)) : 1));
  }
  if (n > 0 && dist() < 0.4) {
    const e = poly(ax, v, PUMPKINWEEN_EYE), m = poly(ax, v, PUMPKINWEEN_MOUTH);
    // Cheeks and the two lobes of the chin.
    melt(limb(ax, v, n, 0.84, -0.12, 0.3, 0.12, -0.26, 0.48, 0.08, 0.07), 0.08, 0);
    melt(egg(ax - 0.2, v + 1.0, n - 0.34, 0.26, 0.11, 0.14), 0.05, 0);
    raise(min(e, m) - 0.05, 0.025, 1);
    carve(max(e, 0.24 - n), 0.03, 2);
    carve(max(m, 0.2 - n), 0.03, 2);
    // Folds round the eyeball.
    if (e < 0) {
      const r = hypot(ax - 0.36, v - 0.12);
      add(hypot(r - 0.24, n - 0.32) - 0.065, 2);
      add(max(hypot(hypot(ax - 0.42, v - 0.2) - 0.4, n - 0.27) - 0.05, e), 2);
      add(ball(ax - 0.35, v - 0.12, n - 0.36, 0.175), 3);
      add(ball(ax - 0.34, v - 0.12, n - 0.54, 0.05), 4);
    }
    if (m < 0.05) {
      add(egg(every(x, 4, 0.18), v + 0.65, n - 0.36 + 0.1 * x * x, 0.11, 0.18, 0.14), 5);
      add(egg(ax - 0.5, v + 0.47, n - 0.36, 0.115, 0.115, 0.11), 5);
      add(egg(ax - 0.44, v + 0.68, n - 0.34, 0.085, 0.075, 0.1), 5);
    }
  }
  if (z > 0.9) melt(limb(x, y, z, 0, 0.62, 1.05, 0.04, 0.54, 1.28, 0.17, 0.12), 0.03, 6);
  return max(dist(), -z);
}, { step: 0.6 });

// --- Noob Studio: Wukong -----------------------------------------------------------------------------
// The Monkey King's head as a furry cube: a golden band with two curls over the brow, a smooth grey face let
// into the fur, one eye a pink flower and the other a green lozenge, scars on both cheeks and a sly smile.

const wukongPetals = Array.from({ length: 5 }, (_, i) => [0.1 * sin(i * 1.2566 + 0.5), 0.1 * cos(i * 1.2566 + 0.5)]);
const wukongLine = (x, v, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

model('d502d06e', 'Noob Studio', 'Wukong', 'body face band brow gem flower eye scar', { face: 'body', scar: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.24, 1.2, 0.34, 0.24), hypot(x * 0.68, (v + 0.02) * 0.68, (n + 0.24) * 0.9) - 1.0, 0.2), 0);
  if (n > -0.5) melt(box(x, v - 0.02, n, 0.96, 0.92, 0.42, 0.28), 0.1, 0);
  if (dist() > 0.3) return dist() - 0.12;
  // The face is a window in the fur, wide at the brow and narrower at the chin.
  const f = rect(x * (1.0 - 0.16 * (v + 0.3)), v + 0.32, 0.7, 0.58, 0.22);
  if (dist() < 0.08) {
    const a = atan2(x, v + 0.3), r = hypot(x, v + 0.3);
    if (f > 0 || n < 0) swell(0.02 * sin(a * 46 + 1.3 * sin(r * 6 + a * 3)) * smooth(0, 0.08, max(f, -n)));
  }
  if (n > 0) {
    sink(f, 0.09, 1, 0.05);
    if (f < 0.1) {
      melt(egg(x, v + 0.58, n - 0.33, 0.46, 0.27, 0.15), 0.12, 1);
      carve(egg(ax - 0.33, v + 0.05, n - 0.47, 0.25, 0.16, 0.13), 0.06, 1);
      melt(limb(x, v, n, 0, 0.0, 0.34, 0, -0.27, 0.45, 0.05, 0.085), 0.06, 1);
      sink(disc(ax - 0.055, v + 0.34, 0.03, 0.026), 0.06, 7);
      sink(min(wukongLine(x, v, [-0.3, -0.53, -0.16, -0.61, 0, -0.64, 0.16, -0.61, 0.31, -0.51], 0.021), line(x, v, 0, -0.64, 0, -0.5, 0.014)), 0.05, 7);
      // Stitches on one cheek, a cross on the other, a cut through the brow.
      sink(min(line(x, v, -0.62, -0.32, -0.36, -0.38, 0.018), line(x, v, -0.55, -0.27, -0.53, -0.42, 0.018), line(x, v, -0.45, -0.3, -0.43, -0.45, 0.018)), 0.05, 7);
      sink(min(line(x, v, 0.34, -0.48, 0.56, -0.2, 0.02), line(x, v, 0.36, -0.26, 0.57, -0.44, 0.02)), 0.05, 7);
      sink(line(x, v, -0.64, 0.12, -0.5, -0.06, 0.02), 0.05, 7);
      let p = 9;
      for (const [a, b] of wukongPetals) p = min(p, hypot(x + 0.32 - a, v + 0.1 - b) - 0.085);
      raise(p, 0.15, 5, 0.06);
      raise(disc((x - 0.34) * 0.97 + (v + 0.06) * 0.24, (v + 0.06) * 0.97 - (x - 0.34) * 0.24, 0.18, 0.115), 0.17, 6, 0.08);
      raise(min(line(ax, v, 0.13, 0.08, 0.32, 0.17, 0.055), line(ax, v, 0.32, 0.17, 0.6, 0.15, 0.042)), 0.06, 3, 0.04);
      raise(hypot(x, v - 0.05) - 0.08, 0.13, 4, 0.06);
    }
  }
  // The band runs right round; each end over the brow rolls up into a fat curl with a hooked slit.
  if (v > 0.15 && v < 0.85) {
    raise(min(line(ax, v, 0.12, 0.35, 1.3, 0.37, 0.075), rect(ax - 0.2, v - 0.49, 0.17, 0.2, 0.12)), 0.1, 2, 0.06);
    if (material() === 2 && ax < 0.45) sink(wukongLine(ax, v, [0.42, 0.45, 0.24, 0.45, 0.18, 0.5, 0.24, 0.55], 0.024), 0.09, 7, 0.02);
  }
  return dist();
}, { step: 0.65 });

// --- B.o.B Handcraft: Ghost ----------------------------------------------------------------------------
// A little ghost in a sheet that falls over the key: two round eyes with a bump of a brow over each, a wide
// crooked mouth, dirty folds round the hem and a tip that flops over to one side.

const ghostTip = [0.15, 0.42, 1.08, 0.36, -0.26, 0.42, 1.26, 0.28, -0.64, 0.3, 1.32, 0.19, -0.93, 0.12, 1.2, 0.1, -1.07, 0.02, 1.04, 0.04];
const ghostMouth = [-0.52, -0.25, -0.3, -0.33, -0.05, -0.34, 0.2, -0.27, 0.52, -0.23];
const ghostFolds = [[0.74, 0.1, 0.17], [0.34, 0.12, 0.22], [-0.14, 0.1, 0.2], [-0.6, 0.12, 0.23]];

model('aa4ad17d', 'B.o.B Handcraft', 'Ghost', 'body hollow fold', { fold: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.76, 0.3, 1.2, 0.3, 0.3), 0);
  melt(tube(x, y, z, ghostTip), 0.2, 0);
  melt(egg(x - 0.35, y - 0.42, z - 1.02, 0.42, 0.34, 0.24), 0.16, 0);
  if (dist() < 0.12) {
    // Uneven folds: dents that run up from the hem on every side, cloth between them.
    const side = ax > abs(y), t = side ? y : x;
    if (z < 0.75) {
      swell(0.03 * smooth(0.6, 0.1, z));
      for (const [e, a, b] of ghostFolds) {
        const g = t - e - (side ? 0.12 : 0) - 0.12 * (z - 0.3);
        sink(disc(g, z - 0.3, a, b + 0.02), 0.06, undefined, 0.14);
        paint(disc(g, z - 0.36, a * 0.5, b * 0.55), 2);
      }
    }
    // A crease across each flank.
    if (side) sink(line(y, z, -0.42, 0.62, 0.3, 0.72, 0.03), 0.07, 2, 0.08);
    if (z > 0.9 && y > 0.25) sink(line(x, y, 0.2, 0.75, 0.26, 0.4, 0.04), 0.05, 2, 0.12);
  }
  if (n > 0) {
    raise(min(line(x, v, -0.52, 0.37, -0.36, 0.42, 0.05), line(x, v, 0.2, 0.42, 0.36, 0.4, 0.05)), 0.07, 0, 0.09);
    sink(min(disc(x + 0.36, v - 0.14, 0.15, 0.17), disc(x - 0.36, v - 0.16, 0.14, 0.175)), 0.07, 1);
    let m = 9;
    for (let i = 2; i < ghostMouth.length; i += 2) m = min(m, line(x, v, ghostMouth[i - 2], ghostMouth[i - 1], ghostMouth[i], ghostMouth[i + 1], 0.065));
    sink(m, 0.07, 1);
  }
  return dist();
}, { step: 0.7, defaults: { hollow: '#1b181a' } });

// --- B.o.B Handcraft: Hellboy ----------------------------------------------------------------------------
// Hellboy's head as the whole key: two sawn-off horns, a heavy brow with black shadows under it, a small
// sharp nose, a cigar in the corner of the mouth and a jaw like a boulder.

model('fc876250', 'B.o.B Handcraft', 'Hellboy', 'body horn jaw cigar shade', { horn: 'body', jaw: 'body', cigar: 'body', shade: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.14, 0.3, 0.16), 0);
  if (dist() > 0.85) return dist() - 0.6;
  // Ears are long hollows in the flanks.
  if (ax > 0.6) {
    const e = disc(y * 0.94 + (z - 0.62) * 0.34, (z - 0.62) * 0.94 - y * 0.34, 0.17, 0.32);
    raise(abs(e - 0.03) - 0.05, 0.05, 0, 0.06);
    sink(e, 0.14, 4, 0.05);
  }
  // Horns: stumps sawn flat, with two rings where they leave the skull.
  if (z > 0.8) {
    const h = z - 1.1, r = hypot(ax - 0.5 - 0.1 * h, y - 0.52 - 0.12 * h);
    melt(smax(r - 0.38 + 0.16 * h, h - 0.04, 0.08), 0.12, 0);
    add(smax(r - 0.36 + 0.13 * h + 0.05 * smooth(0.045, 0, abs(abs(h - 0.17) - 0.08)), h - 0.57, 0.05) * 0.92, 1);
  }
  if (n > 0) {
    // Brow: a ledge that breaks upwards in the middle.
    melt(egg(ax - 0.46, v - 0.52, n - 0.24, 0.5, 0.24, 0.26), 0.08, 0);
    melt(tube(ax, v, n, [0.12, 0.4, 0.5, 0.05, 0.48, 0.37, 0.52, 0.06, 0.9, 0.42, 0.34, 0.06]), 0.09, 0);
    carve(egg(ax - 0.46, v - 0.19, n - 0.5, 0.42, 0.12, 0.34), 0.02, 4);
    sink(poly(ax, v, [0, 0.62, 0.08, 0.3, 0, 0.3]), 0.12, 4, 0.03);
    // The jaw.
    melt(egg(x - 0.02, v + 0.56, n - 0.22, 0.76, 0.6, 0.54), 0.08, 2);
    // Cheeks, and the lip that is stretched over the jaw.
    melt(tube(ax, v, n, [0.12, 0.05, 0.5, 0.05, 0.45, 0.04, 0.42, 0.06, 0.94, 0.02, 0.24, 0.08]), 0.03, 0);
    add(tube(ax, v, n, [0.1, -0.02, 0.58, 0.045, 0.36, -0.1, 0.56, 0.05, 0.64, -0.24, 0.44, 0.055, 0.82, -0.5, 0.26, 0.05]), 0);
    if (dist() < 0.06 && v < -0.02) {
      sink(min(line(x, v, 0.06, -0.12, 0.13, -0.42, 0.016), line(x, v, -0.12, -0.14, -0.3, -0.42, 0.014)), 0.025, 2, 0.08);
    }
    // Whiskers curl round the corners of the jaw.
    melt(tube(ax, v, n, [0.92, -0.3, 0.14, 0.05, 0.93, -0.62, 0.16, 0.06, 0.8, -0.86, 0.2, 0.05]), 0.04, 0);
    // Nose: a sharp little roof with the dark under it.
    raise(poly(ax, v, [0, 0.33, 0.19, 0.0, 0, 0.02]) - 0.03, 0.14, 0, 0.05);
    sink(poly(ax, v, [0, 0.2, 0.11, 0.03, 0, 0.04]), 0.13, 4, 0.02);
    add(limb(x, v, n, -0.38, -0.18, 0.56, -0.72, 0.1, 0.76, 0.085, 0.105), 3);
    if (material() === 3 && dist() < 0.04) swell(0.014 * sin((x - v) * 34));
  }
  return dist();
}, { step: 0.65 });

// --- B.o.B Handcraft: Saw ----------------------------------------------------------------------------------
// The puppet on the tricycle: a long pale face with red swirls on its cheekbones, sunken eyes and a hinged
// jaw, set in black hair over a red bow tie.

model('fe4b3645', 'B.o.B Handcraft', 'Saw', 'body face cheek socket eye mouth bow', { socket: 'body', mouth: 'socket' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.32, 1.28, 0.3, 0.3), hypot(x * 0.8, (v + 0.12) * 0.72, n * 0.7) - 0.95, 0.24), 0);
  if (dist() > 0.7) return dist() - 0.5;
  if (dist() < 0.05 && v > -0.4) swell(0.018 * sin((ax > 0.78 ? y - 0.5 * z : x) * 26 + sin(z * 7)));
  if (n > 0) {
    // Forehead, then cheeks tapering to the jaw.
    melt(egg(x, v - 0.62, n - 0.28, 0.56, 0.42, 0.34), 0.03, 1);
    melt(smax(box(x, v + 0.02, n - 0.3, 0.4 + 0.18 * v, 0.68, 0.24, 0.14), n - 0.52, 0.1), 0.1, 1);
    carve(egg(ax - 0.27, v - 0.42, n - 0.64, 0.2, 0.135, 0.2), 0.05, 3);
    // One brow ridge right across.
    melt(tube(ax, v, n, [0, 0.55, 0.58, 0.075, 0.28, 0.62, 0.56, 0.085, 0.55, 0.53, 0.42, 0.07]), 0.05, 1);
    add(ball(ax - 0.27, v - 0.42, n - 0.45, 0.115), 4);
    // Cheekbones stand out past the face; the red is a swirl.
    melt(ball(ax - 0.55, v - 0.18, n - 0.44, 0.2), 0.07, 1);
    paint(hypot(ax - 0.57, v - 0.18, n - 0.6) - 0.165, 2);
    // Nose.
    melt(limb(x, v, n, 0, 0.5, 0.52, 0, 0.02, 0.76, 0.065, 0.1), 0.06, 1);
    melt(egg(ax - 0.1, v - 0.0, n - 0.64, 0.07, 0.065, 0.09), 0.03, 1);
    // A thin smile, and the cuts where the jaw drops.
    sink(min(line(ax, v, 0, -0.18, 0.16, -0.17, 0.034), line(ax, v, 0.16, -0.17, 0.33, -0.09, 0.028)), 0.12, 5, 0.02);
    melt(box(x, v + 0.46, n - 0.42, 0.17, 0.24, 0.16, 0.07), 0.04, 1);
    sink(line(ax, v, 0.205, -0.2, 0.2, -0.68, 0.024), 0.08, 5, 0.02);
    melt(egg(x, v + 0.62, n - 0.52, 0.13, 0.09, 0.1), 0.05, 1);
    // Bow tie.
    add(smax(smax(ax - 0.5, abs(v + 0.84) - 0.07 - 0.24 * ax, 0.08), abs(n - 0.4 + 0.16 * ax) - 0.13, 0.08), 6);
    add(egg(x, v + 0.84, n - 0.5, 0.1, 0.1, 0.1), 6);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#7e2226', socket: '#1d1214', cheek: '#c8433f', bow: '#9c1c26' } });

// --- B.o.B Handcraft: Stone-Carved Lotus --------------------------------------------------------------------
// A pale block carved all over like jade: a flower at each corner of the top throws its petals along the
// edges, down the sides and towards the middle, where they close round a pointed bud.

/** A pointed petal from (px, py), half length l and half width w, at angle a: below zero inside. */
const lotusPetal = (x, y, px, py, a, l, w) => {
  const c = cos(a), s = sin(a), t = (x - px) * c + (y - py) * s - l, q = abs((y - py) * c - (x - px) * s), R = (l * l + w * w) / (2 * w);
  return hypot(t, q + R - w) - R;
};
/** Around one corner: angle, half length, half width, height. The middle of the key lies at 225 degrees. */
const lotusCorner = [[3.2, 0.32, 0.15, 0.1], [4.65, 0.32, 0.15, 0.1], [3.62, 0.3, 0.13, 0.07], [4.23, 0.3, 0.13, 0.07], [2.6, 0.32, 0.17, 0.075], [5.25, 0.32, 0.17, 0.075], [1.9, 0.42, 0.22, 0.09], [5.95, 0.42, 0.22, 0.09], [0.785, 0.5, 0.3, 0.07]];

model('deefa6d1', 'B.o.B Handcraft', 'Stone-Carved Lotus', 'body groove', { groove: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  add(cap(x, y, z, 0.78, 0.3, 0, 0.98), 0);
  melt(egg(x, y, z - 0.5, 0.96, 0.96, 0.54), 0.2, 0);
  if (dist() < 0.14) {
    // Unrolled, so the petals can run on down the sides.
    const o = 0.75 * max(0, 0.9 - z), u = ax + (ax > ay - 0.12 ? o : 0), w = ay + (ay > ax - 0.12 ? o : 0);
    let h = 0, vein = 9;
    for (const [a, l, k, t] of lotusCorner) {
      const d = lotusPetal(u, w, 0.56, 0.56, a, l, k);
      if (d < 0) { const e = t * (0.55 + 0.45 * smooth(-0.6 * k, 0, d)) * smooth(0, -0.035, d); if (e > h) { h = e; vein = lotusPetal(u, w, 0.56, 0.56, a, l * 0.85, 0.02); } }
    }
    // The bud, pointed towards the typist and away, with smaller petals inside it.
    if (z > 0.8) {
      const d = lotusPetal(x, y, 0, -0.52, PI / 2, 0.52, 0.27);
      if (d < 0.02) {
        const i = lotusPetal(x, y + 0.03, 0, -0.3, PI / 2, 0.27, 0.14);
        h = 0.1 * smooth(0.02, -0.03, d) - 0.075 * smooth(-0.045, -0.08, d) + 0.085 * smooth(0, -0.05, i);
        vein = i < -0.03 ? abs(hypot(x, y + 0.12) - 0.07) - 0.01 : 9;
      }
    }
    swell(h - 0.018 * smooth(0.025, 0, vein));
    if (h < 0.02) paint(-1, 1);
  }
  return dist();
}, { step: 0.55 });

// --- B.o.B Handcraft: Tobi -------------------------------------------------------------------------------------
// The orange mask as a pillow of a key: ten black grooves whirl out of the one eye hole, where a red eye
// with three black commas bulges.

model('40d83bff', 'B.o.B Handcraft', 'Tobi', 'body groove eye mark', { }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.3, 0, 0.98), 0);
  melt(egg(x, y, z - 0.4, 0.96, 0.96, 0.7), 0.2, 0);
  const p = x + 0.33, q = y + 0.05, r = hypot(p, q);
  if (dist() < 0.14 && r > 0.3) {
    let a = (atan2(q, p) + 1.75 * r + 1.1 * max(0, 0.9 - z) - 1.65) * 10 / (2 * PI);
    a -= round(a);
    // Measured across the groove, so it keeps its width further out.
    const d = abs(a) * ((2 * PI) / 10) * r / hypot(1, 1.75 * r);
    swell(0.025 * smooth(0, 0.1, d));
    sink(d - 0.028, 0.055, 1, 0.02);
  }
  carve(ball(p, q, z - 1.2, 0.37), 0.03, 1);
  add(ball(p, q, z - 1.0, 0.34), 2);
  if (material() === 2 && z > 1.05) paint(min(hypot(p, q) - 0.07, hypot(p + 0.18, q - 0.1) - 0.062, hypot(p - 0.17, q - 0.12) - 0.062, hypot(p - 0.03, q + 0.2) - 0.062), 3);
  return dist();
}, { step: 0.7, defaults: { groove: '#1e1512', mark: '#17100f' } });

// --- B.o.B Handcraft: Elom ---------------------------------------------------------------------------------------
// A shaggy monster with googly eyes stuck on top of its head, a ball of a nose, a drooping moustache and
// a wide open mouth with the tongue lying in it.

/** Locks of fur in rows that lap over each other: u runs across them, w towards their tips. 0 to 1. */
const elomLocks = (u, w, a, b) => {
  for (let i = floor(w / b) - 1, j = 0; j < 2; i++, j++) {
    const t = u / a + (i & 1) * 0.5 + 0.12 * sin(i * 7), k = abs(t - round(t)) * 2, e = (i + 1) * b + 0.6 * b * (1 - k) - w;
    if (e > 0) return (0.25 + 0.75 * (1 - k * k)) * smooth(0, 0.4 * b, e);
  }
  return 0;
};

model('18f80f08', 'B.o.B Handcraft', 'Elom', 'body eye pupil nose tongue mouth groove', { mouth: 'body', groove: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.24, 1.1, 0.24, 0.22), 0);
  if (dist() > 0.95) return dist() - 0.8;
  if (n > -0.2) {
    const m = v + 0.53 - 0.18 * x * x;
    carve(max(disc(x, m, 0.82, 0.24), -0.04 - n), 0.04, 5);
    add(egg(x + 0.14, m + 0.1, n - 0.18, 0.5, 0.2, 0.16), 4);
    if (material() === 4) sink(disc(x + 0.14, m - 0.08, 0.06, 0.1), 0.06, 4, 0.06);
    // Lower lip: a fringe of fat tips that hang down the front.
    const t = x / 0.27, k = abs(t - round(t)) * 2;
    melt(smax(smax(m + 0.22, -m - 0.52 + 0.2 * k + 0.04 * sin(x * 5), 0.05), smax(abs(n - 0.26 + 0.16 * x * x) - 0.09 - 0.05 * (1 - k * k), ax - 0.95, 0.08), 0.08), 0.03, 0);
    // The muzzle, with its lower edge hanging over the mouth in locks.
    if (v > -0.6) {
      const s = x / 0.24 + 0.25, i = abs(s - round(s)) * 2;
      melt(smax(egg(x, v - 0.24, n - 0.12, 1.0, 0.7, 0.52), -v - 0.35 + 0.18 * i + 0.08 * x + 0.1 * x * x, 0.06), 0.04, 0);
    }
  }
  if (dist() < 0.14 && material() === 0) {
    const p = 0.2 - v, r = hypot(x, p); let l = 1;
    if (n > 0.1 && v > -0.42) l = elomLocks(atan2(x, p) * 0.62, r + 0.05, 0.3, 0.38), swell(0.1 * l * smooth(0.25, 0.4, r));
    else if (n < 0.1 || v < -0.95) l = elomLocks((ax > abs(y) ? y : x) + 0.05 * sin(z * 9), 1.3 - z, 0.25, 0.25), swell(0.075 * l);
    // One is brushed white over black: the black stays between the locks.
    paint(min(l - 0.4 - 0.4 * smooth(0.9, 0.35, z), n > 0.1 ? hypot(x, v - 0.3) - 0.46 : 1), 6);
  }
  if (n > 0) {
    add(egg(x, v - 0.28, n - 0.68, 0.34, 0.32, 0.27), 3);
    // Eyes: flat white boxes with a clear lid, the pupils rolling free.
    if (v > 0.2) {
      const e = hypot(ax - 0.41, v - 0.92);
      add(smax(e - 0.38, abs(n - 0.54) - 0.16, 0.07), 1);
      if (n > 0.5) { sink(abs(e - 0.31) - 0.018, 0.03, 1, 0.02); raise(hypot(x - 0.02 - (x > 0 ? 0.41 : -0.41), v - 0.91) - 0.215, 0.05, 2, 0.05); }
    }
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#f4f3f5', pupil: '#25252a' } });

// --- B.o.B Handcraft: Year of Dog -----------------------------------------------------------------------------------
// A chubby puppy laughing up out of a flat plinth with studs round its rim: small ears, bead eyes in deep
// sockets, a snub nose and a broad tongue.

const yearDogC = cos(0.45), yearDogS = sin(0.45);

model('41e3cdbc', 'B.o.B Handcraft', 'Year of Dog', 'body ear eye nose tongue mouth stud', { stud: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.62, v = y * yearDogC + Z * yearDogS, n = Z * yearDogC - y * yearDogS;
  begin();
  add(cap(x, y, z, 0.96, 0.02, 0, 0.36), 0);
  // Studs on the rim, at the sides and the back.
  if (z < 0.6) {
    add(ball(ax - 0.98, every(y - 0.05, 4, 0.52), z - 0.36, 0.09), 6);
    if (y > 0) add(ball(every(x, 4, 0.52), y - 0.98, z - 0.36, 0.09), 6);
  }
  melt(box(x, y, z - 0.36, 0.84, 0.84, 0.14, 0.1), 0.08, 0);
  // Head.
  melt(smax(egg(x, y + 0.02, z - 0.58, 0.9, 0.9, 0.66), square(x, y) - 0.82, 0.12), 0.05, 0);
  if (dist() > 0.5) return dist() - 0.25;
  if (n > 0) {
    // Ears: three-cornered with a blunt tip, cupped and coloured inside.
    if (v > 0.3) {
      const p = ax - 0.62 - 0.2 * (v - 0.56), q = v - 0.58, e = smax((abs(p) - 0.25 * (1 - q / 0.5)) * 0.88, smax(-q - 0.1, q - 0.22, 0.1), 0.16);
      melt(smax(e, abs(n - 0.34) - 0.15, 0.1), 0.05, 0);
      paint(max(e + 0.02, 0.38 - n), 1);
      if (n > 0.34) carve(egg(p, q - 0.03, n - 0.52, 0.11, 0.13, 0.12), 0.04, 1);
    }
    // Brows, cheeks and a short muzzle.
    melt(egg(ax - 0.4, v - 0.3, n - 0.46, 0.3, 0.26, 0.18), 0.1, 0);
    melt(egg(ax - 0.5, v + 0.24, n - 0.38, 0.3, 0.28, 0.25), 0.12, 0);
    melt(egg(x, v + 0.08, n - 0.62, 0.3, 0.24, 0.26), 0.12, 0);
    carve(egg(ax - 0.42, v - 0.17, n - 0.66, 0.2, 0.17, 0.17), 0.03, 5);
    add(ball(ax - 0.42, v - 0.17, n - 0.55, 0.115), 2);
    // The grin runs up into both cheeks.
    const m = v + 0.4 - 0.36 * x * x;
    carve(max(disc(x, m, 0.62, 0.115), 0.3 - n), 0.05, 5);
    melt(egg(x, v + 0.76, n - 0.34, 0.52, 0.17, 0.2), 0.1, 0);
    // The tongue lolls out to one side.
    const w = x + 0.09 + 0.18 * (v + 0.4);
    add(smax(rect(w, v + 0.52, 0.24, 0.25, 0.15), abs(n - 0.62 + 0.4 * (v + 0.5) * (v + 0.5)) - 0.07, 0.06), 4);
    if (material() === 4) sink(line(w, v, 0, -0.3, 0, -0.64, 0.016), 0.05, 4);
    // Nose with two deep nostrils.
    add(egg(x, v - 0.05, n - 0.85, 0.17, 0.115, 0.11), 3);
    sink(disc(ax - 0.07, v - 0.03, 0.036), 0.07, 5);
    sink(line(x, v, 0, -0.04, 0, -0.24, 0.018), 0.05, 5);
  }
  return dist();
}, { step: 0.65 });

// --- Nubbinator: Derp C ---------------------------------------------------------------------------------------------
// A tall key whose square foot turns into a round top, tipped towards the typist. Cut into it: two half-moon
// eyes with a ball in each and a big open laugh with the tongue at the bottom.

const derpcC = cos(0.42), derpcS = sin(0.42);

model('380cbad0', 'Nubbinator', 'Derp C', 'body eye hollow tongue', { eye: 'body', hollow: 'body', tongue: 'body' }, (x, y, z) => {
  const t = clamp(z / 1.3), Y = y - 0.02 - 0.05 * t, p = 7 - 5 * smooth(0.05, 0.75, t), w = 1 - 0.24 * t * (0.6 + 0.4 * t);
  const Z = z - 1.2, v = Y * derpcC + Z * derpcS, n = Z * derpcC - Y * derpcS;
  begin();
  add(smax(smax(((abs(x) ** p + abs(Y) ** p) ** (1 / p) - w) * 0.93, n, 0.1), -z, 0.04), 0);
  if (n > -0.35) {
    // Mouth: straight on top, round below, deepest under the lip.
    const m = smax(disc(x, v + 0.05, 0.56, 0.52), v + 0.01, 0.04);
    carve(max(m, -n - 0.1 - 0.1 * smooth(-0.3, -0.02, v)), 0.02, 2);
    add(smax(disc(x + 0.02, v + 0.48, 0.28, 0.13), abs(n + 0.09) - 0.05, 0.04), 3);
    for (const a of [-0.3, 0.3]) {
      carve(max(smax(disc(x - a, v - 0.15, 0.24, 0.33), 0.15 - v, 0.03), -n - 0.12), 0.02, 2);
      add(ball(x - a - 0.05, v - 0.29, n + 0.04, 0.12), 1);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Nubbinator: Skeletor Skull 1 --------------------------------------------------------------------------------------
// Skeletor looking out of his hood: a scowling skull with its jaw dropped, deep in a cowl of thick cloth
// that is folded over at the throat.

const skeletorHood = [-0.76, 0.0, -0.76, 0.42, -0.62, 0.7, -0.34, 0.88, 0.04, 0.92, 0.42, 0.84, 0.7, 0.6, 0.76, 0.28, 0.63, 0.02, 0.72, -0.22, 0.6, -0.5, 0.26, -0.68, -0.06, -0.8, -0.46, -0.6, -0.7, -0.28];
const skeletorHead = [-0.3, -0.12, -0.38, 0.04, -0.6, 0.14, -0.66, 0.38, -0.55, 0.62, -0.28, 0.78, 0.02, 0.81, 0.32, 0.76, 0.54, 0.6, 0.64, 0.36, 0.57, 0.14, 0.36, 0.04, 0.28, -0.12];
const skeletorJaw = [-0.54, -0.02, -0.45, -0.1, -0.4, -0.32, -0.24, -0.41, 0.24, -0.41, 0.38, -0.32, 0.42, -0.09, 0.51, 0.0, 0.55, -0.34, 0.42, -0.58, 0.18, -0.68, -0.18, -0.68, -0.44, -0.57, -0.57, -0.32];
const skeletorEye = [0.12, 0.23, 0.15, 0.35, 0.5, 0.48, 0.52, 0.28, 0.32, 0.19];

// `low`: a second resin was poured into the front left corner, up to a slanting line.
const b2Skull1 = (low) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Cloth: lumpy at the shoulders, higher over the head.
  add(smax(wedge(x, y, z, 0.88, 0.3, 1.24, 0.42, 0.18), hypot(x * (0.78 + 0.1 * smooth(0, 0.9, v)), (v + 0.26) * 0.74, n * 0.5) - 0.98, 0.18), 0);
  if (dist() > 0.6) return dist() - 0.35;
  melt(egg(ax - 0.84, y + 0.05, z - 0.52, 0.22, 0.5, 0.36), 0.12, 0);
  if (n > 0) {
    const o = poly(x, v, skeletorHood);
    // The rim is rolled and pinched at the top; one side laps over the other below.
    if (abs(o) < 0.3) melt(hypot(o - 0.07, n - 0.45) - 0.09 - 0.02 * sin(atan2(x, v) * 5 + 1), 0.08, 0);
    if (v > 0.6) sink(line(x, v, -0.08, 0.92, -0.12, 1.2, 0.03), 0.07, 0, 0.08);
    if (v < -0.4) {
      raise(poly(x, v, [-1.1, -0.98, -0.3, -0.92, -0.04, -0.8, 0.4, -0.7, 1.1, -0.66, 1.1, -1.6, -1.1, -1.6]), 0.05, 0, 0.06);
      sink(line(x, v, -1.1, -0.95, -0.28, -0.89, 0.02), 0.05, 2, 0.03);
    }
    carve(max(o, 0.14 - n), 0.06, 2);
    if (o < 0.1) {
      const h = poly(x, v, skeletorHead), j = poly(x, v, skeletorJaw);
      add(smax(h, n - 0.46 + 0.3 * x * x + 0.3 * (v - 0.35) * (v - 0.35), 0.12), 1);
      if (material() === 1) {
        // Brows drawn down to the nose, cheekbones, and the holes.
        melt(tube(ax, v, n, [0.07, 0.3, 0.44, 0.055, 0.3, 0.46, 0.42, 0.06, 0.55, 0.5, 0.34, 0.05]), 0.05, 1);
        melt(tube(ax, v, n, [0.57, 0.3, 0.32, 0.055, 0.46, 0.12, 0.36, 0.06, 0.26, 0.08, 0.4, 0.05]), 0.05, 1);
      }
      carve(max(poly(ax, v, skeletorEye) - 0.01, 0.2 - n), 0.03, 2);
      carve(max(poly(ax, v, [0, 0.24, 0.05, 0.22, 0.12, 0.06, 0.07, 0.02, 0, 0.07]) - 0.01, 0.2 - n), 0.02, 2);
      // Five big teeth above, the dropped jaw with small ones below.
      add(box(every(x + 0.01, 5, 0.125), v + 0.14 - 0.03 * sin(x * 9), n - 0.36, 0.054, 0.12, 0.11, 0.035), 1);
      add(smax(j, n - 0.42 + 0.25 * x * x, 0.09), 1);
      if (ax < 0.32 && v < -0.3) add(box(every(x, 6, 0.09), v + 0.42, n - 0.33, 0.036, 0.055, 0.07, 0.02), 1);
    }
  }
  if (low && dist() < 0.05 && material() === 0) paint(x + y + 0.75 + 0.3 * (noise(x * 3, y * 3, z * 3, 4) - 0.5), 3);
  return max(dist(), -z);
};

model('6d9871b9', 'Nubbinator', 'Skeletor Skull 1', 'body skull hollow low', { hollow: 'body', low: 'body' }, b2Skull1(false), { step: 0.6, shapes: {
  poured: { map: b2Skull1(true), of: (name, at) => at === 2 || at === 3 },
} });

// --- Nubbinator: Skeletor Skull 2 -------------------------------------------------------------------------
// A cowl with a thick rolled rim that rises to a point, and deep inside it a scowling skull in two pieces:
// brow, cheeks and upper teeth above, the jaw hanging open below.

const SKELETOR_HOOD = [-0.5, 1.14, 0, 1.14, 0.2, 1.08, 0.42, 0.86, 0.74, 0.62, 0.88, 0.3, 0.95, -0.2, 0.98, -0.7, 0.98, -1.5, -0.5, -1.5];
const SKELETOR_NOSE = [-0.05, 0.19, 0, 0.19, 0.1, 0.01, 0.05, 0.0, 0, 0.06, -0.05, 0.0];
const SKELETOR_BROW = [-0.4, 0.56, 0, 0.56, 0.18, 0.56, 0.24, 0.47, 0.42, 0.51, 0.53, 0.38, 0.52, 0.12, 0.4, 0.04, 0.27, 0.08, 0.24, -0.06, 0, -0.08, -0.4, -0.08];
const SKELETOR_EYE = [0.09, 0.24, 0.4, 0.42, 0.43, 0.23, 0.22, 0.13];

// `low`: a second resin in the lower part, higher on the left.
const b2Skull2 = (low) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(wedge(x, y, z, 0.92, 0.4, 1.74, 0.42, 0.2), poly(ax, v, SKELETOR_HOOD) - 0.04, 0.24), hypot(x * 0.84, y * 0.84) - 1, 0.2), 0);
  if (dist() > 0.5) return dist() - 0.2;
  // How deep the bowl is here: the cowl is hollowed out like a spoon.
  const w = v - 0.06, k = 1 - (x * x) / 0.64 - (w * w) / 0.83, floor0 = 0.86 - 0.8 * sqrt(max(k, 0));
  if (n > -0.2) {
    // Folds of cloth under the roll at the front, and dents where the rim is pushed in.
    if (v < -0.6) swell(0.03 * sin(v * 24 + 2.2 * noise(x * 2, v * 3, 1, 4)) * smooth(-0.76, -0.94, v));
    carve(egg(x, w, n - 0.86, 0.8, 0.91, 0.8), 0.08, 0);
    if (n > 0.2) for (const [a, b, r] of [[-0.76, 0.34, 0.1], [0.78, -0.2, 0.1]]) carve(egg(x - a, v - b, n - 0.48, r, r * 0.6, 0.2), 0.14, 0);
  }
  if (k > 0 && n > 0) {
    const u = ax / 1.01, q = (v - 0.04) / 1.12, N = (n - min(floor0, 0.44)) / 1.03;
    const top = max(poly(u, q, SKELETOR_BROW), -poly(u, q, SKELETOR_EYE), -poly(u, q, SKELETOR_NOSE)) - 0.01;
    add(smax(top, N - 0.1, 0.07), 1);
    // Brow running down to the nose, cheekbones, the lump on the forehead.
    melt(limb(u, q, N, 0.06, 0.32, 0.13, 0.42, 0.48, 0.1, 0.055, 0.055), 0.03, 1);
    melt(limb(u, q, N, 0.47, 0.42, 0.07, 0.45, 0.14, 0.09, 0.055, 0.075), 0.04, 1);
    melt(limb(u, q, N, 0.42, 0.11, 0.1, 0.14, 0.09, 0.12, 0.055, 0.045), 0.03, 1);
    melt(limb(u, q, N, 0, 0.3, 0.13, 0, 0.19, 0.16, 0.05, 0.05), 0.03, 1);
    melt(egg(x / 1.01, q - 0.55, N - 0.12, 0.2, 0.065, 0.07), 0.02, 1);
    if (q < 0.12) {
      const t = x / 1.01, i = clamp(round(t / 0.115), -2, 2);
      add(box(t - i * 0.115, q + 0.05 + 0.03 * (i & 1), N - 0.09, 0.047, 0.09, 0.08, 0.03), 1);
      // The jaw: a horseshoe, heavy at the chin, with its own row of teeth.
      const j = max(disc(t, q + 0.16, 0.53, 0.48), -disc(t, q + 0.05, 0.36, 0.38), q - 0.03 - 0.05 * sign(x));
      add(smax(j, N - 0.09, 0.07), 1);
      melt(limb(u, q, N, 0, -0.57, 0.09, 0.32, -0.45, 0.09, 0.075, 0.06), 0.05, 1);
      melt(limb(u, q, N, 0.45, -0.0, 0.08, 0.44, -0.26, 0.09, 0.045, 0.07), 0.04, 1);
      const o = clamp(round((t - 0.05) / 0.1), -3, 2) * 0.1 + 0.05;
      add(egg(t - o, q + 0.39 - 0.5 * o * o, N - 0.08, 0.043, 0.065, 0.08), 1);
    }
  }
  if (low && dist() < 0.05 && material() === 0) paint(0.45 * x + y + 0.3 + 0.3 * (noise(x * 3, y * 3, z * 3, 4) - 0.5), 2);
  return dist();
};

model('f4912003', 'Nubbinator', 'Skeletor Skull 2', 'body skull low', { skull: 'body', low: 'body' }, b2Skull2(false), { step: 0.65, shapes: {
  poured: { map: b2Skull2(true), of: (name, at) => at === 2 },
} });

// --- Nubbinator: Thu ----------------------------------------------------------------------------------------
// A squat face looking up out of a wrestler's mask: bulging eyes near the top corners, a pinched little nose,
// a round open mouth with the tongue out, and a wide, soft chin.

const THU_SKIN = [-0.6, 0.4, 0, 0.4, 0.12, 0.3, 0.38, 0.16, 0.62, -0.05, 0.79, -0.34, 0.9, -0.66, 1.02, -1.6, -0.6, -1.6];

model('43b0736d', 'Nubbinator', 'Thu', 'body mask eye iris pupil lip mouth tongue', { mask: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.3, 1.22, 0.34, 0.24), egg(x, y, z - 0.1, 1.3, 1.3, 1.26), 0.12), 0);
  if (dist() > 0.4) return dist() - 0.15;
  // Knobs at the sides of the head and a round brow over each eye.
  melt(egg(ax - 0.88, v - 0.5, n - 0.02, 0.15, 0.24, 0.22), 0.12, 0);
  melt(egg(ax - 0.44, v - 0.68, n - 0.24, 0.35, 0.29, 0.24), 0.12, 0);
  const skin = n < -0.35 ? 1 : poly(ax, v, THU_SKIN);
  if (dist() < 0.1) { raise(-skin, 0.035, 1, 0.03); if (skin > 0) paint(-1, 1); }
  if (n > 0) {
    // The mask is drawn tight between the eyes and down to the nose.
    melt(limb(x, v, n, 0, 0.62, 0.28, 0, 0.42, 0.36, 0.09, 0.09), 0.16, 1);
    carve(egg(ax - 0.44, v - 0.7, n - 0.52, 0.27, 0.2, 0.12), 0.05, 1);
    add(egg(ax - 0.44, v - 0.7, n - 0.4, 0.25, 0.18, 0.18), 2);
    if (material() === 2 && n > 0.45) { const r = hypot(ax - 0.44 + 0.03 * sign(x), v - 0.71); paint(r - 0.115, 3); paint(r - 0.052, 4); }
    // Nose, open mouth, tongue.
    melt(limb(x, v, n, 0, 0.38, 0.38, 0, 0.18, 0.55, 0.06, 0.12), 0.07, 0);
    melt(egg(ax - 0.15, v - 0.14, n - 0.46, 0.12, 0.08, 0.1), 0.05, 0);
    carve(egg(ax - 0.09, v - 0.05, n - 0.54, 0.075, 0.035, 0.09), 0.02, 6);
    const q = v + 0.14;
    add(hypot(disc(x, q, 0.19, 0.145), n - 0.42) - 0.06, 5);
    carve(max(disc(x, q, 0.17, 0.125), 0.36 - n), 0.02, 6);
    add(egg(x - 0.01, q + 0.01, n - 0.45, 0.155, 0.115, 0.12), 7);
    // The chin, with a crease above it.
    melt(egg(x, v + 0.54, n - 0.3, 0.46, 0.2, 0.17), 0.14, 0);
    carve(limb(ax, v, n, 0, -0.39, 0.53, 0.17, -0.36, 0.48, 0.03, 0.02), 0.06, 0);
    melt(egg(x - 0.06, v + 0.47, n - 0.45, 0.14, 0.06, 0.07), 0.06, 0);
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#26242a', mouth: '#5c2c2c' } });

// --- Nubbinator: DucKey -------------------------------------------------------------------------------------
// A bath duck sitting on a sharp-edged, steep key and nearly hiding its top.

model('d375752b', 'Nubbinator', 'DucKey', 'body duck', { duck: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.64, 0.01, 0, 0.96), 0);
  if (z > 0.8) {
    const w = y - 0.02;
    add(smax(egg(x, w, z - 1.16, 0.68, 0.74, 0.38), 0.93 - z, 0.03), 1);
    // Chest, folded wings, and the broad tail standing up between them.
    melt(egg(x, w + 0.32, z - 1.18, 0.5, 0.42, 0.3), 0.12, 1);
    melt(limb(ax, w, z, 0.46, 0.0, 1.2, 0.54, 0.46, 1.25, 0.22, 0.11), 0.12, 1);
    melt(egg(x, w - 0.6 - 0.35 * (z - 1.3), z - 1.3, 0.38 - 0.16 * (z - 1.3), 0.15, 0.36), 0.07, 1);
    // Neck and head, the short beak turned up at its tip.
    melt(limb(x, w, z, 0, -0.08, 1.36, 0, -0.14, 1.6, 0.26, 0.22), 0.1, 1);
    melt(ball(x, w + 0.18, z - 1.74, 0.355), 0.03, 1);
    melt(egg(x, w + 0.56, z - 1.65 - 0.5 * (w + 0.5) * (w + 0.5), 0.19, 0.24, 0.085), 0.05, 1);
    carve(max(abs(z - 1.645 + 0.05 * ax) - 0.014, ax - 0.17, w + 0.6), 0.02, 1);
  }
  return dist();
}, { step: 0.75 });

// --- Nubbinator: Dolly v2 -----------------------------------------------------------------------------------
// The shaggy little devil by itself: stubby twisted horns, ears like cup handles, round blank eyes, a nose as
// wide as the eyes stand apart, and a smile that reaches both cheeks.

model('9ecf49f9', 'Nubbinator', 'Dolly v2', 'body face horn eye hollow', { face: 'body', horn: 'face', eye: 'face', hollow: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const room = box(x, y, z - 0.86, 1.1, 1.05, 0.88);
  if (room > 0.12) return room;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.34, 1.2, 0.26, 0.24), egg(x, y, z - 0.3, 1.24, 1.24, 0.98), 0.12), 0);
  if (n > -0.5) {
    add(tube(ax, v, n, [0.56, 0.62, 0.06, 0.25, 0.64, 0.84, 0.22, 0.2, 0.67, 1.02, 0.42, 0.07]) - 0.018 * sin((v + n * 0.6 + ax * 0.4) * 28), 2);
    // Ears.
    add(hypot(disc(ax - 0.97, v - 0.06, 0.1, 0.27), n - 0.08) - 0.055, 1);
    // The face: narrower at the brow, wide and square at the jaw.
    melt(smax(smax(abs(x) - 0.8 + 0.14 * v, abs(v + 0.11) - 0.8, 0.4), n - 0.5 + 0.22 * x * x + 0.12 * (v + 0.1) * (v + 0.1), 0.22), 0.03, 1);
    carve(egg(ax - 0.37, v - 0.2, n - 0.56, 0.26, 0.22, 0.12), 0.05, 1);
    add(egg(ax - 0.37, v - 0.2, n - 0.42, 0.215, 0.19, 0.09), 3);
    // A low bridge, then the nose: as broad as the eyes stand apart, with a nostril under each wing.
    melt(egg(x, v - 0.0, n - 0.38, 0.18, 0.32, 0.15), 0.2, 1);
    melt(limb(ax, v, n, 0, -0.08, 0.54, 0.38, -0.17, 0.47, 0.13, 0.11), 0.14, 1);
    carve(egg(ax - 0.22, v + 0.27, n - 0.58, 0.115, 0.06, 0.12), 0.03, 4);
    // Two lips, turned up at the ends.
    const w = v + 0.62 - 0.52 * x * x;
    melt(egg(x, v + 0.55, n - 0.36, 0.7, 0.26, 0.18), 0.08, 1);
    melt(tube(ax, w, n, [0, 0.075, 0.54, 0.05, 0.34, 0.07, 0.5, 0.05, 0.64, 0.05, 0.38, 0.035]), 0.03, 1);
    melt(tube(ax, w, n, [0, -0.1, 0.53, 0.07, 0.34, -0.09, 0.49, 0.06, 0.64, -0.04, 0.37, 0.035]), 0.03, 1);
    carve(max(abs(w) - 0.028, ax - 0.62, 0.2 - n), 0.03, 4);
  }
  // Fur everywhere; short on the face, shaggy round it.
  if (dist() < 0.05) { const m = material(); if (m < 2) swell((m ? 0.012 : 0.045) * (noise(x * 13, y * 13, z * 6, 3) - 0.5)); }
  return dist();
}, { step: 0.65 });

// --- Nubbinator: FN Blanks ----------------------------------------------------------------------------------
// A plain low key with crisp edges and a deep scoop from side to side, its front edge dipped in other colors.

// Two clear ones have a second pour inside: a blue slab low in the front half, and a pale glow under the middle of the top.
const b7Blank = (pour) => (x, y, z) => {
  begin();
  const t = clamp(z / 1.02), s = min(1, abs(x) / 0.66), roof = 1.0 + 0.05 * y - 0.13 * (1 - s * s);
  const side = rect(x, y - 0.09 * t, 1 - 0.34 * t, 1 - 0.34 * t, 0.09) * 0.94;
  add(smax(smax(side, z - roof, 0.04), -z, 0.04), 0);
  if (pour && dist() < 0.05) paint(pour(x, y, z) + 0.12 * (noise(x * 5, y * 5, z * 5, 3) - 0.5), 1);
  return dist();
};

model('88324880', 'Nubbinator', 'FN Blanks', 'body core', { core: 'body' }, b7Blank(), { step: 0.8, shapes: {
  slab: { map: b7Blank((x, y, z) => max(abs(x) - 0.62, y - 0.02, 0.24 - z)), of: (name, at) => at === 6 },
  glow: { map: b7Blank((x, y, z) => max(hypot(x, y - 0.12) - 0.36, 0.7 - z)), of: (name, at) => at === 7 },
} });

// --- Frumpzkeys: “Brand of Sacrifice” v1 ---------------------------------------------------------------------
// The mark from the manga in red, sunk in the clear top of the key; its lower point shows again in the bend
// of the front.

const brandKey = (x, y, z, foot = 0) => {
  const t = clamp(z / 1.14), r = 0.08 + 0.08 * t, w = y - 0.06 * t, a = abs(x) - 1 + 0.28 * t + r, b = abs(w) - 1 + 0.24 * t + r, u = min(1, abs(x) / 0.72);
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94;
  add(smax(smax(side, (z - 1.13 + 0.012 * (1 - u * u)) * 0.98, 0.06), -z, 0.04), 1);
  paint(z - 0.54 - 0.05 * noise(x * 3, y * 3, 1, 5) - 0.32 * smooth(-0.55, -0.8, y + 0.3 * max(0, abs(x) - 0.55)), foot);
  if (z > 0.94) paint(rect(x, y - 0.05, 0.62, 0.66, 0.06), 0);
};
const brandLine = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };
const BRAND_ARMS = [0.2, 0.47, 0.34, 0.33, 0, 0.02, 0.35, -0.27, 0, -0.56];

model('7d002a05', 'Frumpzkeys', '“Brand of Sacrifice” v1', 'body shell mark foot', { shell: 'body', foot: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  brandKey(x, y, z, 3);
  if (dist() < 0.04) {
    if (z > 0.94) {
      const q = y - 0.05;
      paint(min(brandLine(ax, q, BRAND_ARMS, 0.045), line(ax, q, 0, 0.4, 0, -0.56, 0.042), poly(ax, q, [-0.1, 0.62, 0, 0.62, 0.03, 0.52, 0.11, 0.57, 0.06, 0.38, 0, 0.3, -0.1, 0.3])), 2);
    } else if (y < -0.6) paint(poly(ax, z, [-0.2, 0.8, 0, 0.8, 0.2, 0.93, 0.2, 0.97, -0.2, 0.97]) - 0.015, 2);
  }
  return dist();
}, { step: 0.8, defaults: { mark: '#e02238' } });

// --- Frumpzkeys: Enso Blank v1 ------------------------------------------------------------------------------
// A circle painted with one stroke of a wide brush: it starts in a round blob low on the left and thins out
// all the way round to the bottom.

const ensoRing = (x, q) => {
  // Degrees travelled clockwise from where the brush was set down.
  let a = 236 - (atan2(q, x) * 180) / PI; a -= 360 * floor(a / 360);
  const r = hypot(x, q), out = 0.67, thick = 0.24 - 0.02 * smooth(60, 180, a) - 0.19 * smooth(236, 345, a);
  return min(a > 348 ? 9 : max(r - out, out - thick - r), hypot(x + 0.3, q + 0.44) - 0.115);
};

model('17994618', 'Frumpzkeys', 'Enso Blank v1', 'body shell ring', { shell: 'body' }, (x, y, z) => {
  begin();
  brandKey(x, y, z);
  if (dist() < 0.04) {
    if (z > 0.94) paint(ensoRing(x, y - 0.06), 2);
    else if (y < -0.6) paint(max(disc(x, z - 0.94, 0.62, 0.13), 0.05 - abs(x + 0.12)), 2);
    else if (abs(x) > 0.6) paint(disc(y - 0.02, z - 0.84, 0.5, 0.07), 2);
  }
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Pumpo v1 -----------------------------------------------------------------------------------
// A jack-o'-lantern filling the clear key from wall to wall: slanted eyes, two slits for a nose and a jagged
// mouth, with the bottom of the pumpkin folded over the front edge.

const PUMPO_MOUTH = [-0.27, -0.2, -0.2, -0.44, -0.12, -0.57, -0.06, -0.38, 0.08, -0.55, 0.14, -0.35, 0.3, -0.54, 0.31, -0.19, 0.19, -0.31, 0.08, -0.17, 0.04, -0.37, -0.05, -0.19, -0.13, -0.33];

model('3f6c49ce', 'Frumpzkeys', 'Pumpo v1', 'body shell pumpkin cut foot', { shell: 'body', cut: 'body', foot: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  brandKey(x, y, z, 4);
  if (dist() < 0.06) {
    if (z > 0.94) {
      const q = y - 0.06;
      // Three ribs on either side make its outline bumpy.
      const p = min(disc(ax - 0.2, q + 0.18, 0.28, 0.55), disc(ax - 0.36, q + 0.2, 0.27, 0.49), disc(x, q + 0.2, 0.24, 0.52));
      raise(p, 0.02, 2, 0.02);
      raise(poly(x, q, [-0.09, 0.3, -0.055, 0.56, 0.05, 0.6, 0.06, 0.56, 0.09, 0.3]), 0.02, 2, 0.02);
      if (material() === 2) {
        paint(poly(ax, q, [0.38, 0.17, 0.15, 0.02, 0.37, 0.03]) - 0.012, 3);
        paint(disc(ax - 0.062, q + 0.09, 0.038, 0.06), 3);
        paint(poly(x, q, PUMPO_MOUTH) - 0.006, 3);
      }
    } else if (y < -0.6) {
      paint(disc(x, z - 0.96, 0.66, 0.17) - 0.012 * sin(ax * 22), 2);
      paint(disc(every(x - 0.04, 3, 0.24), z - 0.91, 0.045, 0.035), 3);
    } else if (ax > 0.6) paint(disc(y + 0.12, z - 0.88, 0.5, 0.13), 2);
  }
  return dist();
}, { step: 0.7 });

// --- Frumpzkeys: Kakashi ------------------------------------------------------------------------------------
// The pinwheel eye with three straight black blades, a red dot in the middle and a black arc through each
// red field.

const KAKASHI_BLADES = [82, 202, 322].map((a) => [cos((a * PI) / 180), sin((a * PI) / 180)]);
const kakashiField = (x, q) => {
  // 1 where red shows: x and q run to 1 at the outer edge of the disc.
  const r = hypot(x, q);
  if (r < 0.21) return true;
  if (r > 0.9 || (r > 0.6 && r < 0.69)) return false;
  for (const [c, s] of KAKASHI_BLADES) if (x * c + q * s > 0 && abs(x * s - q * c) < 0.29 - 0.15 * r) return false;
  return true;
};

model('eccabcbe', 'Frumpzkeys', 'Kakashi', 'body shell iris line', { shell: 'body' }, (x, y, z) => {
  begin();
  brandKey(x, y, z);
  if (dist() < 0.04) {
    if (z > 0.94) {
      const q = y - 0.05, r = hypot(x, q);
      paint(r - 0.57, 3);
      if (r < 0.57 && kakashiField(x / 0.57, q / 0.57)) paint(-1, 2);
    } else if (y < -0.6) { paint(max(disc(x, z - 0.92, 0.46, 0.13), z - 0.9), 3); paint(max(disc(x, z - 0.92, 0.33, 0.085), z - 0.89), 2); }
  }
  return dist();
}, { step: 0.8, defaults: { line: '#1a181c' } });

// --- Frumpzkeys: Snowflake v1 -------------------------------------------------------------------------------
// A six-armed snowflake, each arm with two pairs of twigs, lying in deep clear blue.

const snowflakeArm = (x, q) => {
  // Fold the plane so that all six arms become one, running straight up.
  let u = abs(x), w = abs(q);
  const k = u * 0.5 * sqrt(3) + w * 0.5;
  if (k > w) { const a = u * 0.5 - w * 0.5 * sqrt(3); u = abs(a); w = k; }
  return min(line(u, w, 0, 0, 0, 0.62, 0.042), line(u, w, 0, 0.26, 0.17, 0.43, 0.036), line(u, w, 0, 0.42, 0.11, 0.53, 0.034));
};

model('c1f4ab8f', 'Frumpzkeys', 'Snowflake v1', 'body shell flake', { shell: 'body' }, (x, y, z) => {
  begin();
  brandKey(x, y, z);
  if (dist() < 0.08) {
    if (z > 0.94) raise(snowflakeArm(x, y - 0.06), 0.025, 2, 0.015);
    else if (y < -0.6) paint(min(line(abs(x), z, 0, 0.99, 0, 0.8, 0.04), line(abs(x), z, 0, 0.93, 0.12, 0.85, 0.034)), 2);
    else if (abs(x) > 0.6 && z > 0.72) paint(min(rect(y - 0.05, z - 0.82, 0.03, 0.07), rect(abs(y - 0.05) - 0.17, z - 0.82, 0.03, 0.05), rect(abs(y - 0.05) - 0.33, z - 0.82, 0.035, 0.065)), 2);
  }
  return dist();
}, { step: 0.7 });

// --- Frumpzkeys: Commission Casts/ Sculpts --------------------------------------------------------------------
// Three eyes and crests cast to order: an amber eye with three commas, the ringed eye in its almond outline,
// and the whirlpool crest.

const COMMISSION_DOTS = [1.15, 3.28, 5.38].map((a) => [0.34 * cos(a), 0.34 * sin(a), 0.43 * cos(a - 0.2), 0.43 * sin(a - 0.2), 0.44 * cos(a - 0.52), 0.44 * sin(a - 0.52)]);
const commissionCommas = (x, q) => {
  const r = hypot(x, q);
  let d = min(abs(r - 0.345) - 0.021, r - 0.09);
  for (const [a, b, c, e, f, g] of COMMISSION_DOTS) d = min(d, hypot(x - a, q - b) - 0.09, limb(x, q, 0, a, b, 0, c, e, 0, 0.07, 0.04), limb(x, q, 0, c, e, 0, f, g, 0, 0.04, 0.012));
  return d;
};
const commissionAmber = (x, y, z) => {
  begin();
  brandKey(x, y, z, 4);
  if (dist() < 0.04) {
    if (z > 0.94) { const q = y - 0.06; paint(hypot(x, q) - 0.54, 2); if (hypot(x, q) < 0.6) paint(commissionCommas(x, q), 3); }
    else if (y < -0.6) paint(max(disc(x, z - 0.92, 0.4, 0.09), z - 0.9), 2);
    else if (abs(x) > 0.6) paint(disc(y - 0.02, z - 0.85, 0.3, 0.05), 2);
  }
  return dist();
};
const COMMISSION_EYE = [-0.68, 0.17, -0.46, 0.22, -0.2, 0.22, 0.04, 0.17, 0.27, 0.07, 0.48, -0.08, 0.67, -0.27, 0.42, -0.31, 0.11, -0.3, -0.15, -0.24, -0.35, -0.14, -0.53, 0.01];
const commissionRings = (x, y, z) => {
  begin();
  brandKey(x, y, z, 4);
  if (dist() < 0.04) {
    if (z > 0.94) {
      const q = y - 0.09, d = poly(x, q, COMMISSION_EYE), r = hypot(x + 0.01, q);
      paint(d - 0.025, 3);
      paint(d + 0.05, 2);
      if (d < 0) paint(min(r - 0.045, abs(r - 0.14 - 0.125 * clamp(round((r - 0.14) / 0.125), 0, 4)) - 0.0135), 3);
    } else if (x > 0.6) paint(max(limb(y, z, 0, -0.42, 0.72, 0, -0.1, 0.92, 0, 0.02, 0.08), z - 0.92), 3);
  }
  return dist();
};
const COMMISSION_COIL = [
  -0.03, 0.07, -0.06, -0.02, -0.01, -0.1, 0.1, -0.13, 0.21, -0.07, 0.255, 0.05, 0.225, 0.17, 0.127, 0.25, 0, 0.27, -0.14, 0.23, -0.235, 0.11, -0.25, -0.045, -0.2, -0.2, -0.09, -0.32, 0.08, -0.42, 0.24, -0.47,
];
const commissionCrest = (x, y, z) => {
  begin();
  brandKey(x, y, z, 4);
  if (dist() < 0.04) {
    if (z > 0.94) {
      const q = y - 0.07, r = hypot(x, q);
      paint(r - 0.53, 2);
      if (r < 0.62) paint(min(abs(r - 0.53) - 0.045, brandLine(x, q, COMMISSION_COIL, 0.038)), 3);
    } else if (y < -0.6) { paint(max(disc(x, z - 0.93, 0.56, 0.17), z - 0.9), 3); paint(max(disc(abs(x - 0.02) - 0.17, z - 0.9, 0.12, 0.045)), 2); }
    else if (abs(x) > 0.6) paint(disc(y - 0.02, z - 0.84, 0.42, 0.055), 3);
  }
  return dist();
};

model('71ca443b', 'Frumpzkeys', 'Commission Casts/ Sculpts', 'body shell field line foot', { shell: 'body', foot: 'body' }, commissionAmber, { step: 0.8, defaults: { line: '#1c1a1f' }, shapes: {
  rings: { map: commissionRings, of: (name) => name === 'Rinnegan' },
  crest: { map: commissionCrest, of: (name) => name === 'Naruto Uzumaki' },
} });

// --- Maison of the West: La Mano ----------------------------------------------------------------------------
// A clear key with a flat, frosted top, and on it a hand drawn in thin resin.

model('7ccad8dd', 'Maison of the West', 'La Mano', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.06, 0, 0.96), 0);
  if (z > 0.9) paint(rect(x, y - 0.04, 0.7, 0.7, 0.16), 1);
  return dist();
}, { step: 0.8 });

// --- Maison of the West: El Corazon -------------------------------------------------------------------------
// A heart as in an anatomy book, set flush in the top of a milky key, with darker vessels running over it.

const CORAZON = [-0.44, 0.09, -0.4, 0.25, -0.3, 0.36, -0.17, 0.44, -0.02, 0.48, 0.15, 0.47, 0.3, 0.38, 0.4, 0.22, 0.42, 0.04, 0.37, -0.14, 0.31, -0.31, 0.24, -0.45, 0.14, -0.53, 0.03, -0.49, -0.07, -0.4, -0.19, -0.27, -0.33, -0.14, -0.42, -0.02];
const CORAZON_VEINS = [
  [-0.38, 0.3, 0.06, -0.24, 0.12, 0.04, -0.05, 0.0, 0.045, -0.08, -0.2, 0.05, -0.04, -0.42, 0.045],
  [-0.38, -0.08, 0.02, -0.22, -0.1, 0.035, -0.07, -0.18, 0.04],
  [0.14, 0.12, 0.02, 0.2, -0.12, 0.04, 0.38, -0.13, 0.045], [0.2, -0.12, 0.04, 0.13, -0.3, 0.03, 0.15, -0.48, 0.03], [-0.16, 0.38, 0.03, -0.06, 0.42, 0.015],
];

model('7be91605', 'Maison of the West', 'El Corazon', 'body heart vein', { vein: 'heart' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.05, 1.05), 0);
  if (z > 0.94 && dist() < 0.04) {
    const w = y - 0.05;
    paint(poly(x, w, CORAZON), 1);
    if (material() === 1) {
      for (const p of CORAZON_VEINS) for (let i = 3; i < p.length; i += 3) paint(limb(x, w, 0, p[i - 3], p[i - 2], 0, p[i], p[i + 1], 0, p[i - 1], p[i + 2]), 2);
      paint(disc(x - 0.13, w - 0.34 + 0.1 * x, 0.1, 0.035), 2);
    }
    // The cut ends of the great vessels.
    paint(min(line(x, w, -0.3, 0.62, -0.17, 0.53, 0.04), line(x, w, -0.13, 0.65, -0.17, 0.53, 0.03), line(x, w, 0.17, 0.6, 0.42, 0.62, 0.022)), 2);
  }
  return dist();
}, { step: 0.8 });

// --- Maison of the West: Encapped Blank ---------------------------------------------------------------------
// A tall clear key with a whole scene laid down in layers under the top.

model('173780c3', 'Maison of the West', 'Encapped Blank', 'body scene', { scene: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.1, 0.03, 1.06), 0);
  if (z > 0.9) paint(rect(x, y - 0.04, 0.72, 0.72, 0.1), 1);
  else if (z > 0.62) paint(0.68 - z + 0.03 * noise(x * 4, y * 4, 1, 3), 1);
  return dist();
}, { step: 0.8 });

// --- Maison of the West: Resin Drawn Blanks ---------------------------------------------------------
// A plain key, slightly sandy to the touch, its top deeper than it is wide. Some have the edge of the top picked out in a
// second color, most a picture of their own drawn over the top and down the sides.

import { onKey as a1Key, traced as a1Traced } from '../art/faces.js';

// Cogsworth: the clock face, its two hands for a moustache, and the pendulum case on the front.
const a1Cogsworth = a1Traced([
  0, 1, [-0.6, -0.6, 0.6, -0.6, 0.6, 0.6, -0.6, 0.6],
  0, 3, [-0.54, 0.3, -0.44, 0.47, -0.32, 0.58, 0.03, 0.64, 0.28, 0.6, 0.45, 0.49, 0.54, 0.31, 0.58, 0.06, 0.58, -0.21, 0.51, -0.43, 0.4, -0.55, 0.15, -0.63, -0.14, -0.61, -0.4, -0.52, -0.54, -0.38, -0.6, -0.25, -0.6, 0.02],
  0, 2, [-0.34, 0.43, -0.26, 0.51, -0.14, 0.49, -0.08, 0.4, -0.08, 0.26, -0.15, 0.18, -0.26, 0.21, -0.39, 0.2, -0.33, 0.28], 0, 4, [-0.3, 0.39, -0.23, 0.45, -0.15, 0.42, -0.14, 0.33, -0.21, 0.33, -0.23, 0.24, -0.28, 0.25],
  0, 2, [0.15, 0.42, 0.24, 0.5, 0.35, 0.49, 0.4, 0.4, 0.42, 0.2, 0.16, 0.2, 0.15, 0.32], 0, 4, [0.19, 0.38, 0.25, 0.45, 0.33, 0.44, 0.34, 0.35, 0.27, 0.33, 0.26, 0.25, 0.2, 0.25],
  0, 2, [-0.3, 0.5, -0.21, 0.58, -0.08, 0.55, -0.07, 0.6, -0.22, 0.64, -0.34, 0.54], 0, 2, [0.18, 0.52, 0.28, 0.58, 0.39, 0.52, 0.41, 0.57, 0.28, 0.63, 0.15, 0.56], 0, 2, [-0.12, 0.04, -0.37, -0.14, -0.34, -0.18, -0.09, 0],
  0, 2, [-0.29, -0.23, -0.33, -0.31, -0.41, -0.36, -0.5, -0.36, -0.58, -0.3, -0.6, -0.21, -0.57, -0.12, -0.49, -0.07, -0.39, -0.08, -0.32, -0.14],
  0, 3, [-0.34, -0.23, -0.36, -0.28, -0.42, -0.31, -0.48, -0.31, -0.52, -0.27, -0.54, -0.22, -0.52, -0.16, -0.47, -0.13, -0.4, -0.14, -0.36, -0.17],
  0, 2, [0.08, -0.02, 0.25, -0.16, 0.47, -0.3, 0.51, -0.24, 0.28, -0.12, 0.11, 0.02], 0, 2, [0.15, 0.09, 0.11, 0.01, 0.04, -0.03, -0.05, -0.03, -0.12, 0.02, -0.14, 0.1, -0.1, 0.17, -0.03, 0.21, 0.06, 0.21, 0.13, 0.16],
  0, 5, [0.1, 0.09, 0.08, 0.04, 0.03, 0.02, -0.03, 0.02, -0.07, 0.05, -0.08, 0.1, -0.06, 0.14, -0.01, 0.17, 0.05, 0.17, 0.09, 0.14],
  0, 2, [-0.31, -0.34, -0.24, -0.35, -0.08, -0.39, 0.09, -0.38, 0.26, -0.34, 0.36, -0.27, 0.5, -0.31, 0.38, -0.37, 0.29, -0.46, 0.19, -0.54, 0.09, -0.6, -0.02, -0.58, -0.13, -0.48, -0.24, -0.39],
  0, 2, [-0.41, -0.45, -0.21, -0.33, -0.24, -0.29, -0.44, -0.42], 0, 6, [-0.01, -0.56, 0.06, -0.48, 0.17, -0.44, 0.15, -0.52, 0.08, -0.57],
  1, 2, [-0.56, 0.18, -0.31, 0.16, -0.21, 0.31, -0.06, 0.44, 0.1, 0.41, 0.21, 0.25, 0.47, 0.2, 0.5, 0.53, 0.54, 0.78, 0.39, 0.92, 0.1, 0.95, -0.35, 0.97, -0.44, 0.88, -0.54, 0.81, -0.53, 0.54],
  1, 7, [-0.5, 0.27, -0.32, 0.25, -0.23, 0.38, -0.07, 0.52, 0.12, 0.48, 0.22, 0.34, 0.43, 0.3, 0.45, 0.56, 0.49, 0.77, 0.39, 0.87, 0.1, 0.89, -0.34, 0.91, -0.42, 0.83, -0.49, 0.78, -0.48, 0.56],
  1, 2, [0.08, 0.44, 0.17, 0.38, 0.23, 0.57, 0.33, 0.66, 0.34, 0.83, 0.26, 0.94, 0.16, 0.93, 0.11, 0.84, 0.13, 0.69],
  1, 5, [0.29, 0.73, 0.27, 0.79, 0.22, 0.83, 0.18, 0.83, 0.14, 0.8, 0.14, 0.74, 0.16, 0.68, 0.21, 0.64, 0.26, 0.64, 0.29, 0.67],
]);

// Chip: a cup with a gold rim and foot, a chip out of the edge and his face on the front.
const a1Chip = a1Traced([
  0, 1, [-0.75, -0.75, 0.75, -0.75, 0.75, 0.75, -0.75, 0.75], 1, 1, [-0.75, -0.1, 0.75, -0.1, 0.75, 0.15, -0.75, 0.15], 1, 1, [-0.75, 0.97, 0.75, 0.97, 0.75, 1.2, -0.75, 1.2],
  2, 1, [-0.75, -0.1, 0.75, -0.1, 0.75, 0.15, -0.75, 0.15], 2, 1, [-0.75, 0.97, 0.75, 0.97, 0.75, 1.2, -0.75, 1.2], 3, 1, [-0.75, -0.1, 0.75, -0.1, 0.75, 0.15, -0.75, 0.15], 3, 1, [-0.75, 0.97, 0.75, 0.97, 0.75, 1.2, -0.75, 1.2],
  4, 1, [-0.75, -0.1, 0.75, -0.1, 0.75, 0.15, -0.75, 0.15], 4, 1, [-0.75, 0.97, 0.75, 0.97, 0.75, 1.2, -0.75, 1.2], 0, 3, [-0.49, 0.46, -0.4, 0.48, 0.44, 0.51, 0.5, 0.46, 0.51, -0.43, 0.45, -0.51, -0.23, -0.52, -0.32, -0.47],
  0, 3, [-0.51, -0.16, -0.52, -0.41, -0.32, -0.47, -0.28, -0.24], 2, 0, [0.22, -0.09, 0.16, -0.02, 0.15, 0.2, 0.22, 0.27, 0.35, 0.15, 0.38, -0.03, 0.43, -0.1],
  2, 2, [0.2, -0.09, 0.14, -0.01, 0.12, 0.22, 0.19, 0.31, 0.21, 0.47, 0.24, 0.45, 0.25, 0.26, 0.18, 0.17, 0.21, -0.03, 0.27, -0.09],
  2, 2, [0.23, 0.3, 0.36, 0.16, 0.41, -0.02, 0.46, -0.1, 0.4, -0.1, 0.35, -0.01, 0.32, 0.15, 0.21, 0.27], 0, 2, [-0.31, -0.72, -0.36, -0.72, -0.25, -0.64, -0.16, -0.63, -0.13, -0.68, -0.21, -0.72, -0.23, -0.72, -0.29, -0.71],
  1, 2, [-0.26, 0.16, -0.22, 0, -0.13, -0.02, -0.06, 0.06, -0.1, 0.14, -0.19, 0.13], 0, 2, [0.09, -0.65, 0.2, -0.63, 0.24, -0.68, 0.21, -0.72, 0.14, -0.72, 0.08, -0.71],
  1, 2, [0.13, 0.01, 0.22, -0.02, 0.31, 0.07, 0.3, 0.22, 0.23, 0.13, 0.17, 0.12], 1, 2, [-0.02, 0.57, -0.08, 0.61, -0.15, 0.59, -0.21, 0.52, -0.24, 0.41, -0.22, 0.31, -0.15, 0.25, -0.07, 0.27, -0.01, 0.36, 0.01, 0.47],
  1, 4, [-0.04, 0.57, -0.08, 0.6, -0.13, 0.59, -0.17, 0.55, -0.19, 0.48, -0.18, 0.42, -0.15, 0.38, -0.1, 0.39, -0.05, 0.44, -0.03, 0.51],
  1, 6, [-0.05, 0.44, -0.08, 0.46, -0.12, 0.45, -0.15, 0.42, -0.17, 0.37, -0.16, 0.33, -0.14, 0.31, -0.1, 0.32, -0.06, 0.36, -0.05, 0.4],
  1, 2, [0.34, 0.52, 0.29, 0.58, 0.23, 0.59, 0.17, 0.53, 0.13, 0.44, 0.14, 0.33, 0.18, 0.25, 0.25, 0.24, 0.31, 0.31, 0.34, 0.41],
  1, 4, [0.3, 0.53, 0.26, 0.57, 0.22, 0.56, 0.19, 0.52, 0.17, 0.45, 0.19, 0.39, 0.22, 0.36, 0.27, 0.37, 0.3, 0.41, 0.31, 0.48],
  1, 6, [0.28, 0.41, 0.25, 0.43, 0.22, 0.42, 0.2, 0.39, 0.18, 0.34, 0.19, 0.31, 0.22, 0.29, 0.25, 0.3, 0.28, 0.33, 0.29, 0.37],
  1, 2, [-0.08, 0.7, -0.1, 0.7, -0.12, 0.7, -0.14, 0.68, -0.15, 0.66, -0.14, 0.64, -0.13, 0.64, -0.11, 0.65, -0.09, 0.66, -0.08, 0.68],
  1, 2, [0.26, 0.66, 0.24, 0.67, 0.23, 0.66, 0.21, 0.64, 0.2, 0.62, 0.2, 0.61, 0.22, 0.6, 0.24, 0.61, 0.26, 0.63, 0.26, 0.64], 1, 7, [0.03, 0.41, 0.03, 0.8, 0.12, 0.84, 0.13, 0.45],
  1, 2, [-0.3, 0.87, -0.28, 0.79, -0.17, 0.78, -0.14, 0.86, -0.02, 0.9, 0.14, 0.9, 0.12, 0.99, 0.02, 1.04, -0.05, 1.03, -0.13, 0.95, -0.18, 0.87, -0.24, 0.85], 1, 5, [-0.1, 0.93, 0, 0.93, 0.08, 0.95, 0.03, 1.01, -0.04, 1.01],
]);

// Chip once more, eyes shut and cheeks glowing, bubbles on his chocolate.
const a1Bubbles = a1Traced([
  0, 1, [-0.75, -0.75, 0.75, -0.75, 0.75, 0.75, -0.75, 0.75], 1, 1, [-0.75, -0.1, 0.75, -0.1, 0.75, 0.15, -0.75, 0.15], 1, 1, [-0.75, 0.97, 0.75, 0.97, 0.75, 1.2, -0.75, 1.2],
  2, 1, [-0.75, -0.1, 0.75, -0.1, 0.75, 0.15, -0.75, 0.15], 2, 1, [-0.75, 0.97, 0.75, 0.97, 0.75, 1.2, -0.75, 1.2], 3, 1, [-0.75, -0.1, 0.75, -0.1, 0.75, 0.15, -0.75, 0.15], 3, 1, [-0.75, 0.97, 0.75, 0.97, 0.75, 1.2, -0.75, 1.2],
  4, 1, [-0.75, -0.1, 0.75, -0.1, 0.75, 0.15, -0.75, 0.15], 4, 1, [-0.75, 0.97, 0.75, 0.97, 0.75, 1.2, -0.75, 1.2], 0, 3, [-0.51, 0.43, -0.4, 0.59, 0.45, 0.55, 0.51, 0.46, 0.52, -0.35, 0.42, -0.51, -0.45, -0.51, -0.48, -0.35],
  0, 6, [0.13, 0.21, 0.06, 0.15, -0.05, 0.14, -0.14, 0.2, -0.19, 0.29, -0.17, 0.4, -0.09, 0.46, 0.01, 0.47, 0.11, 0.41, 0.15, 0.31],
  0, 3, [0.09, 0.24, 0.03, 0.21, -0.04, 0.2, -0.1, 0.24, -0.13, 0.3, -0.12, 0.36, -0.07, 0.4, 0, 0.41, 0.06, 0.37, 0.1, 0.31],
  0, 6, [0.37, 0.27, 0.33, 0.23, 0.28, 0.23, 0.23, 0.26, 0.21, 0.31, 0.22, 0.36, 0.26, 0.39, 0.31, 0.4, 0.36, 0.37, 0.38, 0.32], 0, 6, [-0.43, 0.1, -0.11, 0.05, -0.1, 0.12, -0.42, 0.17],
  0, 6, [-0.28, 0.25, -0.26, -0.05, -0.21, -0.04, -0.22, 0.26], 0, 6, [0.1, -0.07, 0.42, 0.01, 0.42, 0.07, 0.1, 0], 0, 6, [0.23, 0.11, 0.25, -0.13, 0.31, -0.11, 0.29, 0.13],
  0, 6, [-0.02, -0.14, -0.05, -0.16, -0.08, -0.17, -0.11, -0.15, -0.13, -0.11, -0.12, -0.08, -0.1, -0.05, -0.06, -0.05, -0.03, -0.07, -0.02, -0.1],
  0, 6, [-0.13, -0.34, -0.19, -0.38, -0.27, -0.38, -0.34, -0.35, -0.37, -0.28, -0.36, -0.21, -0.31, -0.17, -0.23, -0.17, -0.16, -0.2, -0.12, -0.27],
  0, 3, [-0.2, -0.29, -0.22, -0.3, -0.25, -0.3, -0.28, -0.29, -0.3, -0.27, -0.29, -0.25, -0.27, -0.23, -0.24, -0.23, -0.21, -0.25, -0.19, -0.27],
  0, 6, [0.38, -0.39, 0.29, -0.47, 0.18, -0.48, 0.08, -0.42, 0.03, -0.31, 0.05, -0.19, 0.14, -0.11, 0.26, -0.1, 0.36, -0.16, 0.4, -0.27],
  0, 3, [0.33, -0.36, 0.27, -0.41, 0.19, -0.41, 0.12, -0.37, 0.09, -0.3, 0.1, -0.23, 0.16, -0.18, 0.24, -0.17, 0.31, -0.21, 0.35, -0.28], 2, 2, [0.31, -0.11, 0.33, 0.08, 0.35, 0.34, 0.43, 0.27, 0.45, -0.03, 0.45, -0.11],
  2, 2, [0.54, -0.11, 0.49, 0.06, 0.59, -0.04, 0.62, -0.11], 2, 6, [0.29, 0.22, 0.28, 0.3, 0.22, 0.38, 0.15, 0.43, 0.09, 0.42, 0.07, 0.37, 0.08, 0.29, 0.13, 0.21, 0.2, 0.16, 0.27, 0.16],
  2, 6, [0.55, 0.3, 0.53, 0.36, 0.48, 0.42, 0.43, 0.46, 0.38, 0.46, 0.36, 0.42, 0.38, 0.36, 0.43, 0.29, 0.49, 0.25, 0.54, 0.25], 2, 6, [0.05, 0.64, 0.32, 0.61, 0.39, 0.54, 0.11, 0.58],
  2, 6, [0.25, 0.45, 0.14, 0.8, 0.21, 0.75, 0.32, 0.39], 1, 2, [-0.38, 0.3, -0.34, 0.14, -0.25, 0.08, -0.18, 0.16, -0.16, 0.26, -0.26, 0.2, -0.32, 0.24],
  1, 2, [0.12, 0.19, 0.19, 0.07, 0.27, 0.05, 0.36, 0.12, 0.38, 0.25, 0.28, 0.18, 0.2, 0.15], 1, 5, [-0.22, 0.84, -0.26, 0.9, -0.32, 0.91, -0.39, 0.87, -0.42, 0.79, -0.42, 0.7, -0.38, 0.64, -0.31, 0.63, -0.24, 0.67, -0.21, 0.75],
  1, 5, [0.33, 0.84, 0.27, 0.89, 0.2, 0.9, 0.13, 0.86, 0.1, 0.78, 0.12, 0.69, 0.18, 0.63, 0.27, 0.62, 0.33, 0.67, 0.36, 0.75], 1, 2, [-0.36, 0.59, -0.27, 0.56, -0.18, 0.62, -0.16, 0.57, -0.27, 0.5, -0.38, 0.53],
  1, 2, [0.09, 0.58, 0.2, 0.52, 0.33, 0.56, 0.35, 0.49, 0.2, 0.45, 0.07, 0.52], 1, 2, [-0.34, 0.65, -0.25, 0.67, -0.25, 0.63, -0.33, 0.6], 1, 2, [0.17, 0.62, 0.27, 0.6, 0.27, 0.55, 0.17, 0.58],
  1, 7, [-0.05, 0.49, -0.05, 0.85, 0.02, 0.85, 0.02, 0.49], 1, 2, [-0.11, 0.89, -0.11, 0.99, -0.06, 0.99, -0.06, 0.89], 1, 2, [-0.09, 0.97, 0.03, 0.97, 0.15, 0.98, 0.16, 0.93, 0.04, 0.92, -0.09, 0.92],
  1, 2, [0.05, 0.88, 0.05, 0.95, 0.1, 0.94, 0.09, 0.87],
]);

// Millenium Puzzle: a fierce eye with a purple glint, and a yellow lock of hair falling over the edge.
const a1Puzzle = a1Traced([
  0, 3, [-0.45, -0.38, -0.43, -0.32, -0.48, -0.06, -0.09, 0.17, 0.56, 0.14, 0.43, -0.09, 0.31, -0.3, 0.3, -0.42, 0.08, -0.46],
  0, 2, [-0.46, -0.34, -0.5, -0.09, -0.56, -0.04, -0.48, -0.02, -0.32, 0.04, -0.19, 0.14, -0.05, 0.18, -0.04, 0.12, 0.14, 0.16, 0.34, 0.16, 0.61, 0.15, 0.41, -0.01, 0.4, 0.08, 0.27, 0.09, 0.16, 0.05, 0.2, -0.05, 0.15, -0.17, 0.02, -0.25, -0.13, -0.25, -0.28, -0.18, -0.35, -0.05, -0.42, -0.07, -0.4, -0.34],
  0, 2, [-0.46, -0.41, -0.08, -0.43, 0.09, -0.5, 0.27, -0.48, 0.38, -0.39, 0.34, -0.35, 0.24, -0.43, 0.1, -0.45, -0.07, -0.38, -0.46, -0.35], 0, 2, [0.33, -0.32, 0.4, -0.16, 0.6, 0.13, 0.57, 0.16, 0.35, -0.14, 0.29, -0.31],
  0, 3, [-0.14, -0.08, -0.12, -0.12, -0.12, -0.16, -0.16, -0.19, -0.21, -0.18, -0.25, -0.16, -0.28, -0.12, -0.27, -0.08, -0.24, -0.05, -0.19, -0.06],
  0, 3, [-0.04, 0.05, -0.02, 0.01, -0.03, -0.03, -0.06, -0.05, -0.1, -0.05, -0.14, -0.02, -0.16, 0.01, -0.16, 0.05, -0.13, 0.07, -0.08, 0.07],
  0, 4, [-0.12, -0.21, -0.1, -0.14, 0.03, -0.1, 0.09, 0.03, 0.13, -0.07, 0.1, -0.16, 0, -0.23],
  0, 5, [-0.45, 0.45, -0.31, 0.66, 0.12, 0.62, 0.04, 0.55, 0.01, 0.42, 0.22, 0.4, 0.64, 0.44, 0.66, 0.24, 0.53, 0.21, -0.2, 0.19, -0.22, 0.24, -0.2, 0.43], 4, 5, [0.41, -0.1, 0.45, 0, 0.26, 0.04, 0.2, -0.1],
  0, 6, [0.73, 0.12, 0.59, 0.29, 0.64, 0.46, 0.73, 0.34], 4, 6, [0.26, -0.1, 0.27, -0.1, 0.46, 0, 0.25, 0.53, 0.01, 0.68, 0.13, 0.35],
]);

// Tatooine Sunset: bones and wreckage on a grey dune, an orange and purple sky with a moon.
const a1Tatooine = a1Traced([
  3, 3, [-0.75, -0.1, 0.75, -0.1, 0.75, 1.2, -0.75, 1.2], 1, 5, [-0.75, -0.1, 0.75, -0.1, 0.75, 1.2, -0.75, 1.2],
  0, 3, [-0.64, 0.45, -0.74, 0.52, -0.74, 0.73, -0.62, 0.74, 0.65, 0.74, 0.73, 0.61, 0.73, 0.39, 0.7, 0.39, 0.29, 0.38, -0.09, 0.33, -0.52, 0.38],
  4, 3, [0.42, 0.06, 0.72, -0.09, 0.73, -0.09, 0.71, 0.59, 0.69, 1.11, 0.5, 1.11, 0.39, 1.1, 0.44, 0.86, 0.44, 0.5],
  0, 7, [-0.51, -0.72, -0.66, -0.71, -0.67, -0.24, -0.66, 0, -0.43, -0.13, -0.34, -0.25, -0.08, -0.24, 0.22, -0.27, 0.41, -0.39, 0.58, -0.28, 0.72, -0.35, 0.72, -0.72, 0.68, -0.69, 0.52, -0.72],
  4, 7, [-0.77, -0.11, -0.25, -0.11, -0.25, -0.1, -0.2, 0.37, -0.11, 0.74, -0.12, 0.99, -0.19, 1.12, -0.67, 1.12, -0.66, 0.08, -0.77, -0.08],
  0, 2, [-0.35, -0.72, -0.68, -0.67, -0.68, -0.34, -0.47, -0.39, -0.22, -0.44, -0.16, -0.6, 0.09, -0.65, 0.12, -0.72], 1, 2, [-0.7, 0.09, -0.65, -0.11, -0.1, -0.11, 0.09, 0.04, 0.04, 0.28, -0.27, 0.26],
  0, 2, [-0.17, -0.42, -0.08, -0.35, 0.3, -0.34, 0.31, -0.44, -0.01, -0.46], 0, 2, [0.38, -0.4, 0.6, -0.3, 0.72, -0.38, 0.72, -0.54], 4, 2, [-0.49, -0.11, -0.29, -0.11, -0.26, -0.07, -0.26, 0.34, -0.37, 0.44, -0.44, 0.13],
  0, 6, [-0.66, -0.27, -0.69, 0, -0.5, -0.08, -0.33, -0.25, -0.17, -0.3, -0.19, -0.45, -0.42, -0.42, -0.56, -0.29], 0, 2, [-0.53, -0.34, -0.55, -0.21, -0.64, -0.2, -0.61, -0.33],
  0, 6, [-0.3, -0.28, -0.05, -0.27, 0.25, -0.29, 0.25, -0.24, -0.07, -0.22, -0.32, -0.23], 0, 2, [0.47, -0.04, 0.47, -0.07, 0.46, -0.1, 0.43, -0.12, 0.39, -0.13, 0.36, -0.11, 0.35, -0.08, 0.37, -0.05, 0.4, -0.03, 0.44, -0.02],
  0, 6, [0.47, -0.14, 0.5, -0.19, 0.49, -0.26, 0.45, -0.31, 0.38, -0.33, 0.31, -0.3, 0.27, -0.25, 0.28, -0.18, 0.33, -0.13, 0.4, -0.11], 0, 6, [0.29, -0.35, 0.3, -0.62, 0.39, -0.63, 0.39, -0.36],
  0, 2, [0.29, -0.35, 0.43, -0.38, 0.44, -0.34, 0.3, -0.31], 0, 6, [0.05, -0.55, 0.28, -0.54, 0.26, -0.47, 0.02, -0.48], 4, 6, [-0.27, 0, -0.13, 0.75, -0.09, 0.76, -0.21, 0.03],
  1, 2, [0.72, 0.46, 0.66, 0.56, 0.6, 0.57, 0.56, 0.5, 0.55, 0.35, 0.59, 0.18, 0.66, 0.06, 0.73, 0.05],
  4, 2, [-0.51, 0.5, -0.56, 0.57, -0.62, 0.57, -0.69, 0.48, -0.73, 0.33, -0.74, 0.18, -0.69, 0.09, -0.62, 0.1, -0.55, 0.21, -0.51, 0.36],
  4, 6, [-0.4, 0.42, -0.45, 0.42, -0.52, 0.36, -0.59, 0.28, -0.62, 0.19, -0.6, 0.14, -0.55, 0.14, -0.47, 0.2, -0.41, 0.29, -0.39, 0.37],
  4, 6, [-0.43, 0.62, -0.47, 0.64, -0.53, 0.61, -0.57, 0.55, -0.59, 0.47, -0.57, 0.4, -0.53, 0.38, -0.47, 0.42, -0.42, 0.49, -0.41, 0.57],
  4, 2, [-0.39, 1.1, -0.42, 1.1, -0.47, 1.08, -0.51, 1.04, -0.52, 0.99, -0.51, 0.96, -0.48, 0.95, -0.43, 0.98, -0.39, 1.02, -0.38, 1.07],
  4, 6, [-0.32, 1.07, -0.35, 1.07, -0.39, 1.05, -0.42, 1.01, -0.43, 0.98, -0.43, 0.95, -0.4, 0.95, -0.36, 0.98, -0.33, 1.01, -0.31, 1.05],
  4, 2, [-0.32, 0.69, -0.24, 0.87, -0.1, 0.86, 0.03, 0.92, 0.05, 0.98, -0.11, 0.98, -0.16, 1.06, -0.28, 1.01], 4, 2, [-0.15, 0.97, 0.07, 0.95, 0.05, 0.89, -0.17, 0.92], 4, 2, [0, 0.83, 0.04, 1, 0.07, 1.01, 0.04, 0.84],
  4, 8, [0.19, 0.36, 0.16, 0.37, 0.12, 0.34, 0.09, 0.28, 0.09, 0.21, 0.11, 0.16, 0.14, 0.15, 0.18, 0.19, 0.21, 0.25, 0.21, 0.31],
  4, 9, [-0.01, 0.59, -0.04, 0.6, -0.08, 0.58, -0.11, 0.53, -0.12, 0.47, -0.1, 0.43, -0.07, 0.42, -0.03, 0.44, 0, 0.5, 0.01, 0.55],
  2, 3, [-0.42, 0.06, -0.72, -0.09, -0.73, -0.09, -0.71, 0.59, -0.69, 1.11, -0.5, 1.11, -0.39, 1.1, -0.44, 0.86, -0.44, 0.5],
  2, 7, [0.77, -0.11, 0.25, -0.11, 0.25, -0.1, 0.2, 0.37, 0.11, 0.74, 0.12, 0.99, 0.19, 1.12, 0.67, 1.12, 0.66, 0.08, 0.77, -0.08], 2, 2, [0.49, -0.11, 0.29, -0.11, 0.26, -0.07, 0.26, 0.34, 0.37, 0.44, 0.44, 0.13],
  2, 6, [0.27, 0, 0.13, 0.75, 0.09, 0.76, 0.21, 0.03], 2, 2, [0.51, 0.5, 0.56, 0.57, 0.62, 0.57, 0.69, 0.48, 0.73, 0.33, 0.74, 0.18, 0.69, 0.09, 0.62, 0.1, 0.55, 0.21, 0.51, 0.36],
  2, 6, [0.4, 0.42, 0.45, 0.42, 0.52, 0.36, 0.59, 0.28, 0.62, 0.19, 0.6, 0.14, 0.55, 0.14, 0.47, 0.2, 0.41, 0.29, 0.39, 0.37],
  2, 6, [0.43, 0.62, 0.47, 0.64, 0.53, 0.61, 0.57, 0.55, 0.59, 0.47, 0.57, 0.4, 0.53, 0.38, 0.47, 0.42, 0.42, 0.49, 0.41, 0.57],
  2, 2, [0.39, 1.1, 0.42, 1.1, 0.47, 1.08, 0.51, 1.04, 0.52, 0.99, 0.51, 0.96, 0.48, 0.95, 0.43, 0.98, 0.39, 1.02, 0.38, 1.07],
  2, 6, [0.32, 1.07, 0.35, 1.07, 0.39, 1.05, 0.42, 1.01, 0.43, 0.98, 0.43, 0.95, 0.4, 0.95, 0.36, 0.98, 0.33, 1.01, 0.31, 1.05],
  2, 2, [0.32, 0.69, 0.24, 0.87, 0.1, 0.86, -0.03, 0.92, -0.05, 0.98, 0.11, 0.98, 0.16, 1.06, 0.28, 1.01], 2, 2, [0.15, 0.97, -0.07, 0.95, -0.05, 0.89, 0.17, 0.92], 2, 2, [0, 0.83, -0.04, 1, -0.07, 1.01, -0.04, 0.84],
  2, 8, [-0.19, 0.36, -0.16, 0.37, -0.12, 0.34, -0.09, 0.28, -0.09, 0.21, -0.11, 0.16, -0.14, 0.15, -0.18, 0.19, -0.21, 0.25, -0.21, 0.31],
  2, 9, [0.01, 0.59, 0.04, 0.6, 0.08, 0.58, 0.11, 0.53, 0.12, 0.47, 0.1, 0.43, 0.07, 0.42, 0.03, 0.44, 0, 0.5, -0.01, 0.55],
]);

// Bespin: the cloud city hanging at the left, a ship with yellow engines, a cloud blowing between them.
const a1Bespin = a1Traced([
  0, 7, [-0.47, -0.5, -0.33, -0.4, -0.08, -0.4, 0.1, -0.5, -0.03, -0.6, -0.24, -0.65, -0.43, -0.63], 0, 5, [0.48, 0.06, 0.24, -0.09, 0.01, -0.26, -0.16, -0.47, -0.02, -0.57, 0.2, -0.39, 0.34, -0.18, 0.53, 0.01],
  0, 6, [0.14, -0.28, 0.31, -0.25, 0.3, -0.37, 0.15, -0.49, 0.05, -0.51],
  0, 3, [-0.62, -0.12, -0.56, -0.09, -0.52, -0.03, -0.41, -0.01, -0.28, -0.05, -0.23, -0.11, -0.13, -0.14, -0.09, -0.22, -0.31, -0.25, -0.36, -0.31, -0.43, -0.41, -0.45, -0.45, -0.49, -0.4, -0.54, -0.32, -0.57, -0.27, -0.61, -0.23],
  0, 4, [-0.61, -0.16, -0.13, -0.17, -0.13, -0.13, -0.61, -0.12], 0, 4, [-0.6, -0.24, -0.1, -0.23, -0.1, -0.2, -0.61, -0.21], 0, 4, [-0.5, -0.35, -0.46, -0.63, -0.43, -0.63, -0.41, -0.34],
  0, 8, [0.26, 0.26, 0.22, 0.21, 0.17, 0.19, 0.11, 0.21, 0.07, 0.26, 0.07, 0.31, 0.11, 0.36, 0.16, 0.38, 0.22, 0.36, 0.26, 0.32],
  0, 5, [0.2, 0.27, 0.19, 0.25, 0.17, 0.24, 0.14, 0.25, 0.13, 0.27, 0.13, 0.29, 0.14, 0.32, 0.16, 0.32, 0.19, 0.32, 0.2, 0.3],
  0, 8, [0.24, 0.06, 0.21, 0.02, 0.15, 0.01, 0.1, 0.02, 0.06, 0.06, 0.06, 0.1, 0.1, 0.14, 0.15, 0.15, 0.21, 0.14, 0.24, 0.1],
  0, 5, [0.2, 0.08, 0.18, 0.06, 0.16, 0.05, 0.14, 0.06, 0.12, 0.08, 0.12, 0.09, 0.14, 0.11, 0.16, 0.12, 0.18, 0.11, 0.2, 0.1],
  0, 8, [0.58, 0.3, 0.57, 0.27, 0.54, 0.26, 0.51, 0.27, 0.49, 0.3, 0.49, 0.33, 0.51, 0.35, 0.54, 0.36, 0.57, 0.35, 0.58, 0.33],
  0, 8, [0.55, 0.08, 0.53, 0.04, 0.49, 0.03, 0.46, 0.04, 0.44, 0.08, 0.44, 0.13, 0.46, 0.17, 0.49, 0.18, 0.53, 0.17, 0.55, 0.13], 0, 4, [-0.19, 0.14, 0.13, 0.15, 0.13, 0.2, -0.19, 0.19],
  0, 4, [-0.21, 0.21, -0.18, 0.12, -0.11, 0.14, -0.14, 0.23], 0, 3, [0.09, 0.18, 0.18, 0.21, 0.3, 0.27, 0.48, 0.28, 0.5, 0.2, 0.44, 0.1, 0.34, 0.07, 0.22, 0.12], 0, 2, [0.47, 0.16, 0.62, 0.16, 0.62, 0.2, 0.47, 0.2],
  0, 2, [0.59, 0.2, 0.6, 0.09, 0.64, 0.09, 0.63, 0.2], 0, 2, [0.48, 0.17, 0.53, 0.03, 0.56, 0.04, 0.51, 0.18],
]);

// Nightmare Before Resin-mas: Jack by the moon, the curling hill and pumpkins down the front.
const a1Hill = a1Traced([
  2, 2, [-0.54, 0.99, -0.44, 0.7, -0.25, 0.42, -0.07, 0.38, 0.2, 0.52, 0.7, 0.41, 0.67, 1.07, -0.61, 1.09], 0, 4, [-0.19, -0.73, -0.74, -0.73, -0.74, 0.07, -0.46, 0.21, -0.13, 0.16, 0.03, -0.11, -0.02, -0.49],
  1, 4, [-0.73, -0.1, -0.19, -0.11, -0.25, 0.16, -0.45, 0.28, -0.71, 0.25, -0.72, 0.24], 2, 4, [0.76, -0.13, 0.75, 0.21, 0.51, 0.36, 0.09, 0.51, -0.18, 0.46, -0.24, 0.22, -0.05, -0.13],
  0, 3, [-0.28, -0.73, -0.74, -0.73, -0.74, -0.1, -0.51, 0.01, -0.25, -0.04, -0.11, -0.24, -0.14, -0.53], 1, 3, [-0.32, 0.12, -0.48, 0.21, -0.69, 0.18, -0.72, 0.16, -0.73, -0.1, -0.29, -0.11, -0.28, -0.09],
  2, 3, [0.76, -0.13, 0.75, 0.13, 0.55, 0.26, 0.19, 0.4, -0.03, 0.37, -0.06, 0.18, 0.14, -0.13], 0, 5, [-0.74, -0.73, -0.74, -0.68, -0.62, -0.62, -0.23, -0.43, 0.03, -0.42, 0.14, -0.61, 0.71, -0.67, 0.7, -0.72],
  1, 5, [-0.73, 0.05, -0.64, -0.02, -0.5, -0.11, -0.07, -0.11, 0.04, -0.02, 0.75, 0.03, 0.73, 1.09, -0.61, 1.1, -0.64, 1.1, -0.7, 1.03],
  2, 5, [0.64, -0.02, 0.74, -0.13, 0.76, -0.13, 0.71, 1.06, 0.64, 1.1, 0.14, 1.08, 0.15, 0.66, 0.37, 0.3], 0, 6, [0.28, 0.03, 0.65, 0.04, 0.72, -0.48, 0.72, -0.65, 0.67, -0.72, 0.34, -0.73, 0.14, -0.61, 0.18, -0.22, 0.31, -0.14],
  1, 6, [0.7, -0.13, 0.77, -0.01, 0.63, 0.2, 0.04, -0.02, 0, -0.11],
  0, 6, [0.65, 0.04, 0.33, 0.12, 0.06, 0.14, -0.21, 0.01, -0.29, -0.26, -0.12, -0.39, 0.12, -0.3, 0.17, -0.09, -0.01, -0.08, -0.04, -0.16, 0.11, -0.16, 0.1, -0.25, -0.07, -0.29, -0.2, -0.18, -0.17, -0.06, 0, 0, 0.22, -0.07, 0.48, -0.23],
  0, 7, [0.26, -0.15, 0.3, -0.36, 0.26, -0.54, 0.11, -0.66, 0.13, -0.47], 1, 7, [-0.39, 0.27, -0.14, 0.21, 0.31, 0.34, 0.22, 0.69, 0.14, 0.77, -0.13, 0.72, -0.29, 0.87, -0.39, 0.75, -0.42, 0.49],
  1, 7, [0.39, 0.45, 0.44, 0.77, 0.49, 1.06, 0.61, 1.05, 0.58, 0.74, 0.49, 0.42], 2, 10, [0.48, 0.3, 0.46, 0.64, 0.53, 0.6, 0.56, 0.26], 1, 10, [-0.54, 0.34, -0.58, 0.59, -0.54, 0.61, -0.5, 0.36],
  1, 10, [-0.63, 0.45, -0.66, 0.66, -0.62, 0.67, -0.59, 0.47], 2, 10, [0.74, 0.43, 0.67, 0.46, 0.61, 0.7, 0.67, 0.67, 0.74, 0.43], 2, 10, [0.17, 0.79, 0.31, 0.93, 0.36, 0.9, 0.23, 0.75],
  2, 10, [0.34, 0.65, 0.15, 0.95, 0.19, 0.94, 0.39, 0.64], 1, 10, [-0.54, 0.68, -0.5, 0.8, -0.47, 0.8, -0.51, 0.68],
  1, 9, [0.04, 0.9, -0.03, 0.95, -0.11, 0.95, -0.18, 0.9, -0.21, 0.82, -0.2, 0.75, -0.13, 0.69, -0.04, 0.69, 0.03, 0.74, 0.06, 0.83],
  1, 8, [0.02, 0.89, -0.03, 0.92, -0.09, 0.92, -0.14, 0.89, -0.16, 0.83, -0.15, 0.78, -0.1, 0.74, -0.04, 0.74, 0.01, 0.77, 0.03, 0.83],
  1, 9, [-0.41, 0.96, -0.47, 0.99, -0.55, 0.98, -0.61, 0.92, -0.64, 0.84, -0.62, 0.76, -0.56, 0.71, -0.47, 0.72, -0.4, 0.79, -0.38, 0.88],
  1, 8, [-0.42, 0.94, -0.47, 0.97, -0.53, 0.96, -0.57, 0.91, -0.59, 0.85, -0.58, 0.79, -0.53, 0.76, -0.47, 0.77, -0.42, 0.82, -0.4, 0.88],
  1, 9, [-0.14, 1.05, -0.18, 1.1, -0.21, 1.11, -0.3, 1.11, -0.33, 1.1, -0.4, 1.05, -0.42, 1, -0.38, 0.95, -0.31, 0.93, -0.22, 0.94, -0.16, 0.99],
  1, 8, [-0.17, 1.05, -0.19, 1.09, -0.25, 1.1, -0.31, 1.09, -0.35, 1.05, -0.37, 1.01, -0.34, 0.98, -0.29, 0.96, -0.23, 0.97, -0.18, 1.01],
  1, 9, [0.28, 1.05, 0.23, 1.09, 0.15, 1.1, 0.07, 1.08, 0.01, 1.03, 0.01, 0.98, 0.06, 0.93, 0.14, 0.92, 0.23, 0.94, 0.29, 0.99],
  1, 8, [0.26, 1.05, 0.22, 1.08, 0.16, 1.09, 0.1, 1.07, 0.06, 1.03, 0.06, 0.99, 0.1, 0.96, 0.16, 0.95, 0.22, 0.97, 0.26, 1.01],
  2, 8, [0.39, 0.3, 0.34, 0.39, 0.27, 0.44, 0.21, 0.44, 0.18, 0.4, 0.19, 0.32, 0.24, 0.23, 0.31, 0.17, 0.37, 0.16, 0.4, 0.22],
  2, 9, [0.13, 0.55, 0.1, 0.59, 0.05, 0.63, 0, 0.65, -0.04, 0.65, -0.05, 0.63, -0.03, 0.59, 0.03, 0.55, 0.08, 0.53, 0.12, 0.53],
  1, 8, [0.19, 0.32, 0.14, 0.35, 0.06, 0.35, 0, 0.32, -0.03, 0.26, -0.02, 0.2, 0.04, 0.16, 0.11, 0.16, 0.18, 0.2, 0.21, 0.26],
  1, 9, [0.08, 0.24, 0.06, 0.26, 0.02, 0.26, -0.01, 0.24, -0.02, 0.21, -0.01, 0.18, 0.01, 0.16, 0.05, 0.16, 0.08, 0.18, 0.09, 0.21],
  0, 8, [-0.28, -0.49, -0.32, -0.51, -0.36, -0.51, -0.38, -0.49, -0.38, -0.45, -0.36, -0.41, -0.32, -0.39, -0.28, -0.39, -0.26, -0.42, -0.26, -0.45],
  0, 8, [-0.1, -0.49, -0.14, -0.51, -0.17, -0.51, -0.2, -0.49, -0.2, -0.45, -0.17, -0.41, -0.13, -0.39, -0.1, -0.39, -0.07, -0.41, -0.07, -0.45], 0, 2, [-0.02, 0.49, -0.01, 0.33, -0.01, 0.12, 0.06, 0.17, 0.05, 0.37, 0.05, 0.53],
  0, 2, [0.01, 0.39, 0.18, 0.3, 0.22, 0.35, 0.05, 0.45], 0, 2, [0, 0.46, -0.12, 0.29, -0.08, 0.28, 0.03, 0.45],
  0, 3, [0.08, 0.54, 0.02, 0.51, -0.03, 0.51, -0.06, 0.54, -0.06, 0.6, -0.02, 0.65, 0.03, 0.68, 0.08, 0.67, 0.11, 0.64, 0.11, 0.59],
  0, 3, [0.23, 0.29, 0.21, 0.28, 0.19, 0.28, 0.17, 0.29, 0.18, 0.32, 0.19, 0.34, 0.22, 0.36, 0.24, 0.36, 0.25, 0.34, 0.25, 0.32],
  4, 5, [0.73, 0.05, 0.64, -0.02, 0.5, -0.11, 0.07, -0.11, -0.04, -0.02, -0.75, 0.03, -0.73, 1.09, 0.61, 1.1, 0.64, 1.1, 0.7, 1.03],
  4, 7, [0.39, 0.27, 0.14, 0.21, -0.31, 0.34, -0.22, 0.69, -0.14, 0.77, 0.13, 0.72, 0.29, 0.87, 0.39, 0.75, 0.42, 0.49], 4, 7, [-0.39, 0.45, -0.44, 0.77, -0.49, 1.06, -0.61, 1.05, -0.58, 0.74, -0.49, 0.42],
  4, 10, [0.54, 0.34, 0.58, 0.59, 0.54, 0.61, 0.5, 0.36], 4, 10, [0.63, 0.45, 0.66, 0.66, 0.62, 0.67, 0.59, 0.47], 4, 10, [0.54, 0.68, 0.5, 0.8, 0.47, 0.8, 0.51, 0.68], 3, 2, [-0.75, -0.1, 0.75, -0.1, 0.75, 1.2, -0.75, 1.2],
]);

// The other one of the pair, with the moon large over the corner.
const a1Moon = a1Traced([
  2, 2, [-0.7, 1.13, -0.7, 0.73, -0.46, 0.42, -0.19, 0.42, 0.06, 0.49, 0.27, 0.48, 0.67, 0.29, 0.72, 0.76, 0.72, 1.07, -0.27, 1.13],
  0, 4, [-0.12, -0.74, -0.73, -0.74, -0.73, 0.33, -0.5, 0.45, -0.02, 0.45, 0.31, 0.21, 0.35, -0.2, 0.08, -0.63], 1, 4, [-0.16, 0.36, -0.6, 0.33, -0.74, 0.25, -0.76, -0.13, 0.04, -0.13, 0.06, -0.02],
  2, 4, [0.72, -0.08, 0.72, 0.14, 0.67, 0.21, 0.24, 0.45, -0.16, 0.49, -0.38, 0.27, -0.33, -0.08], 0, 3, [-0.3, -0.74, -0.73, -0.74, -0.73, 0.25, -0.55, 0.34, -0.15, 0.33, 0.13, 0.11, 0.17, -0.25, -0.05, -0.61],
  1, 3, [-0.26, 0.27, -0.65, 0.24, -0.74, 0.18, -0.76, -0.13, -0.12, -0.13, -0.1, -0.05], 2, 3, [0.72, -0.08, 0.72, 0.07, 0.63, 0.18, 0.26, 0.39, -0.09, 0.42, -0.28, 0.24, -0.23, -0.08, -0.23, -0.08],
  0, 5, [-0.36, -0.74, -0.3, -0.73, 0.16, -0.72, 0.47, -0.69, 0.73, -0.59, 0.74, -0.7, 0.72, -0.74],
  1, 5, [-0.74, 0.31, -0.58, 0.23, -0.22, 0.14, 0.21, 0.12, 0.49, 0.07, 0.77, -0.14, 0.77, 0.06, 0.72, 1.11, -0.64, 1.1, -0.71, 0.83], 2, 5, [0.48, 0.47, 0.68, 0.11, 0.72, 0.04, 0.72, 1.04, 0.66, 1.12, 0.65, 1.12, 0.51, 0.55],
  0, 6, [0.55, -0.1, 0.73, -0.12, 0.74, -0.65, 0.58, -0.73, 0.46, -0.66, 0.46, -0.47, 0.32, -0.28, 0.14, -0.21, 0.35, -0.11], 1, 6, [0.78, -0.14, 0.77, -0.02, 0.63, 0.14, 0.46, 0.03, 0.4, -0.13],
  0, 6, [0.73, -0.24, 0.73, -0.14, 0.56, -0.08, 0.24, 0, -0.08, -0.06, -0.27, -0.25, -0.19, -0.42, 0.05, -0.46, 0.24, -0.31, 0.13, -0.2, -0.02, -0.23, -0.02, -0.28, 0.09, -0.25, 0.17, -0.32, 0.06, -0.4, -0.12, -0.36, -0.17, -0.23, -0.06, -0.12, 0.16, -0.12, 0.39, -0.24, 0.59, -0.37],
  0, 7, [0.5, -0.28, 0.73, -0.4, 0.73, -0.57, 0.51, -0.69, 0.46, -0.47, 0.33, -0.3], 1, 7, [0.71, -0.14, 0.54, 0.09, 0.42, -0.13], 1, 7, [0.49, 0.1, 0.7, 0.08, 0.45, 0.45, 0.26, 0.67, 0.1, 0.67, 0.26, 0.42],
  1, 7, [-0.45, 0.57, -0.1, 0.71, 0.05, 0.76, 0.45, 1.02, 0.17, 0.97, -0.21, 0.79, -0.42, 0.8, -0.53, 0.68], 1, 10, [-0.69, 0.42, -0.69, 0.63, -0.64, 0.66, -0.63, 0.45], 2, 10, [0.6, 0.36, 0.6, 0.57, 0.64, 0.54, 0.64, 0.34],
  2, 10, [0.54, 0.69, 0.58, 0.84, 0.62, 0.82, 0.58, 0.66], 1, 10, [-0.58, 0.73, -0.61, 0.89, -0.57, 0.91, -0.53, 0.75], 2, 10, [0.13, 0.91, 0.31, 0.97, 0.33, 0.93, 0.16, 0.87],
  2, 10, [0.28, 0.68, 0.23, 0.99, 0.27, 0.97, 0.32, 0.66], 2, 10, [0.41, 0.59, 0.19, 1.04, 0.22, 1.04, 0.44, 0.59],
  2, 9, [0.48, 0.27, 0.45, 0.34, 0.4, 0.4, 0.34, 0.42, 0.3, 0.39, 0.29, 0.33, 0.32, 0.25, 0.37, 0.19, 0.43, 0.17, 0.47, 0.2],
  2, 8, [0.47, 0.27, 0.45, 0.33, 0.41, 0.37, 0.37, 0.39, 0.34, 0.36, 0.33, 0.32, 0.35, 0.26, 0.39, 0.22, 0.43, 0.2, 0.46, 0.23],
  1, 9, [-0.1, 0.54, -0.16, 0.57, -0.23, 0.56, -0.31, 0.5, -0.35, 0.41, -0.35, 0.32, -0.3, 0.28, -0.21, 0.3, -0.13, 0.37, -0.09, 0.46],
  1, 8, [-0.12, 0.52, -0.16, 0.55, -0.22, 0.54, -0.27, 0.49, -0.3, 0.43, -0.3, 0.37, -0.26, 0.34, -0.2, 0.35, -0.15, 0.4, -0.12, 0.46],
  1, 9, [0.21, 0.94, 0.15, 0.97, 0.07, 0.96, 0.01, 0.91, -0.03, 0.83, -0.01, 0.75, 0.05, 0.71, 0.14, 0.73, 0.21, 0.79, 0.23, 0.87],
  1, 8, [0.19, 0.93, 0.14, 0.95, 0.09, 0.94, 0.04, 0.91, 0.02, 0.85, 0.03, 0.79, 0.08, 0.76, 0.14, 0.77, 0.19, 0.82, 0.21, 0.88],
  1, 9, [-0.01, 1, -0.04, 1.07, -0.14, 1.1, -0.2, 1.1, -0.28, 1.1, -0.4, 1.05, -0.47, 0.97, -0.45, 0.89, -0.35, 0.84, -0.19, 0.85, -0.06, 0.91],
  1, 8, [-0.05, 1.01, -0.07, 1.06, -0.15, 1.09, -0.24, 1.08, -0.33, 1.05, -0.38, 0.99, -0.37, 0.93, -0.29, 0.9, -0.18, 0.91, -0.09, 0.95],
  2, 9, [0.32, 0.49, 0.31, 0.53, 0.28, 0.56, 0.25, 0.57, 0.23, 0.55, 0.22, 0.52, 0.24, 0.48, 0.26, 0.45, 0.29, 0.44, 0.31, 0.46],
  1, 8, [0.15, 0.47, 0.09, 0.49, 0.03, 0.46, -0.01, 0.4, -0.01, 0.33, 0.03, 0.26, 0.09, 0.24, 0.16, 0.27, 0.19, 0.33, 0.19, 0.41],
  1, 8, [-0.02, 0.28, -0.06, 0.31, -0.11, 0.3, -0.16, 0.25, -0.19, 0.18, -0.19, 0.11, -0.15, 0.08, -0.09, 0.09, -0.04, 0.14, -0.01, 0.22],
  1, 9, [-0.4, 0.2, -0.42, 0.21, -0.45, 0.2, -0.49, 0.18, -0.51, 0.14, -0.51, 0.1, -0.49, 0.08, -0.46, 0.09, -0.42, 0.12, -0.4, 0.16], 0, 2, [0.07, 0.34, 0.04, 0.17, 0.09, 0, 0.17, 0.04, 0.12, 0.19, 0.14, 0.35],
  0, 2, [0.1, 0.27, 0.22, 0.13, 0.27, 0.17, 0.15, 0.3], 0, 2, [0.07, 0.32, -0.08, 0.2, -0.04, 0.18, 0.11, 0.3],
  0, 3, [0.19, 0.36, 0.13, 0.35, 0.07, 0.36, 0.05, 0.39, 0.06, 0.43, 0.1, 0.47, 0.16, 0.48, 0.21, 0.47, 0.24, 0.44, 0.23, 0.4],
  0, 3, [0.28, 0.12, 0.25, 0.11, 0.23, 0.12, 0.22, 0.13, 0.22, 0.15, 0.24, 0.17, 0.27, 0.17, 0.29, 0.17, 0.31, 0.15, 0.3, 0.13],
  4, 5, [0.74, 0.31, 0.58, 0.23, 0.22, 0.14, -0.21, 0.12, -0.49, 0.07, -0.77, -0.14, -0.77, 0.06, -0.72, 1.11, 0.64, 1.1, 0.71, 0.83], 4, 7, [-0.71, -0.14, -0.54, 0.09, -0.42, -0.13],
  4, 7, [-0.49, 0.1, -0.7, 0.08, -0.45, 0.45, -0.26, 0.67, -0.1, 0.67, -0.26, 0.42], 4, 7, [0.45, 0.57, 0.1, 0.71, -0.05, 0.76, -0.45, 1.02, -0.17, 0.97, 0.21, 0.79, 0.42, 0.8, 0.53, 0.68],
  4, 10, [0.69, 0.42, 0.69, 0.63, 0.64, 0.66, 0.63, 0.45], 4, 10, [0.58, 0.73, 0.61, 0.89, 0.57, 0.91, 0.53, 0.75], 3, 2, [-0.75, -0.1, 0.75, -0.1, 0.75, 1.2, -0.75, 1.2],
]);

// Bonjour Kitty: a white and a red flower on a blue key.
const a1Kitty = a1Traced([
  0, 6, [0.31, 0.46, 0.29, 0.43, 0.26, 0.42, 0.23, 0.43, 0.21, 0.46, 0.21, 0.49, 0.23, 0.52, 0.26, 0.53, 0.29, 0.52, 0.31, 0.49],
  0, 6, [0.11, 0.36, 0.09, 0.34, 0.05, 0.33, 0.01, 0.34, -0.02, 0.36, -0.02, 0.39, 0.01, 0.41, 0.05, 0.42, 0.09, 0.41, 0.11, 0.39],
  0, 3, [0.22, 0.37, 0.18, 0.33, 0.13, 0.32, 0.07, 0.34, 0.05, 0.38, 0.07, 0.43, 0.12, 0.46, 0.17, 0.45, 0.21, 0.42],
  0, 3, [0.43, 0.38, 0.39, 0.34, 0.33, 0.33, 0.28, 0.35, 0.26, 0.4, 0.28, 0.44, 0.33, 0.47, 0.38, 0.46, 0.42, 0.43], 0, 3, [0.46, 0.24, 0.43, 0.21, 0.37, 0.19, 0.32, 0.22, 0.3, 0.26, 0.31, 0.31, 0.36, 0.33, 0.42, 0.33, 0.46, 0.29],
  0, 3, [0.32, 0.16, 0.28, 0.12, 0.23, 0.11, 0.18, 0.13, 0.16, 0.18, 0.17, 0.22, 0.22, 0.25, 0.28, 0.24, 0.32, 0.21],
  0, 3, [0.17, 0.24, 0.13, 0.21, 0.08, 0.19, 0.03, 0.22, 0.01, 0.26, 0.02, 0.31, 0.07, 0.33, 0.13, 0.33, 0.17, 0.29],
  0, 5, [0.32, 0.28, 0.29, 0.25, 0.25, 0.23, 0.2, 0.24, 0.18, 0.28, 0.18, 0.31, 0.2, 0.34, 0.24, 0.36, 0.29, 0.35, 0.31, 0.32],
  0, 6, [-0.21, -0.03, -0.23, -0.06, -0.26, -0.07, -0.29, -0.06, -0.31, -0.03, -0.31, 0.01, -0.29, 0.05, -0.26, 0.06, -0.23, 0.05, -0.21, 0.01],
  0, 6, [0.02, -0.15, -0.01, -0.18, -0.05, -0.19, -0.1, -0.18, -0.13, -0.15, -0.13, -0.12, -0.1, -0.1, -0.05, -0.09, -0.01, -0.1, 0.02, -0.12],
  0, 4, [-0.28, -0.09, -0.32, -0.13, -0.39, -0.14, -0.44, -0.12, -0.47, -0.07, -0.45, -0.02, -0.4, 0.01, -0.33, 0.01, -0.29, -0.03],
  0, 4, [-0.06, -0.09, -0.1, -0.13, -0.16, -0.14, -0.22, -0.12, -0.24, -0.07, -0.23, -0.02, -0.17, 0.01, -0.11, 0.01, -0.06, -0.03],
  0, 4, [0, -0.26, -0.04, -0.3, -0.1, -0.32, -0.16, -0.29, -0.18, -0.24, -0.16, -0.19, -0.11, -0.16, -0.05, -0.17, 0, -0.21],
  0, 4, [-0.16, -0.36, -0.2, -0.4, -0.26, -0.41, -0.32, -0.39, -0.34, -0.34, -0.32, -0.29, -0.27, -0.26, -0.21, -0.26, -0.16, -0.3],
  0, 4, [-0.33, -0.26, -0.36, -0.3, -0.43, -0.32, -0.48, -0.29, -0.51, -0.24, -0.49, -0.19, -0.44, -0.16, -0.37, -0.17, -0.33, -0.21],
  0, 5, [-0.19, -0.19, -0.21, -0.23, -0.26, -0.24, -0.31, -0.23, -0.34, -0.2, -0.34, -0.15, -0.31, -0.12, -0.27, -0.1, -0.22, -0.12, -0.19, -0.15],
]);

// The polished one, with smaller flowers.
const a1Polished = a1Traced([
  0, 6, [0.18, 0.28, 0.14, 0.27, 0.09, 0.28, 0.05, 0.3, 0.04, 0.33, 0.05, 0.36, 0.09, 0.38, 0.14, 0.37, 0.18, 0.35, 0.2, 0.31],
  0, 6, [0.12, 0.12, 0.11, 0.09, 0.07, 0.07, 0.02, 0.06, -0.02, 0.07, -0.03, 0.1, -0.02, 0.13, 0.02, 0.16, 0.07, 0.16, 0.1, 0.15],
  0, 3, [0.33, 0.27, 0.29, 0.23, 0.24, 0.22, 0.19, 0.24, 0.16, 0.28, 0.18, 0.33, 0.23, 0.35, 0.29, 0.35, 0.33, 0.31],
  0, 3, [0.45, 0.19, 0.41, 0.15, 0.36, 0.14, 0.31, 0.16, 0.28, 0.21, 0.3, 0.25, 0.35, 0.28, 0.41, 0.27, 0.44, 0.24], 0, 3, [0.4, 0.07, 0.37, 0.03, 0.31, 0.02, 0.26, 0.04, 0.24, 0.09, 0.26, 0.13, 0.31, 0.16, 0.36, 0.15, 0.4, 0.12],
  0, 3, [0.25, 0.07, 0.21, 0.03, 0.16, 0.02, 0.11, 0.04, 0.09, 0.09, 0.1, 0.13, 0.15, 0.16, 0.21, 0.15, 0.25, 0.12], 0, 3, [0.2, 0.18, 0.16, 0.14, 0.11, 0.13, 0.05, 0.15, 0.03, 0.2, 0.05, 0.24, 0.1, 0.27, 0.16, 0.26, 0.19, 0.23],
  0, 5, [0.32, 0.15, 0.29, 0.12, 0.25, 0.11, 0.21, 0.12, 0.18, 0.15, 0.18, 0.19, 0.2, 0.22, 0.25, 0.23, 0.29, 0.22, 0.32, 0.19],
  0, 6, [-0.1, -0.27, -0.12, -0.29, -0.15, -0.3, -0.18, -0.29, -0.2, -0.27, -0.2, -0.24, -0.18, -0.22, -0.15, -0.21, -0.12, -0.22, -0.1, -0.24],
  0, 6, [-0.22, -0.39, -0.24, -0.41, -0.29, -0.42, -0.33, -0.41, -0.35, -0.39, -0.36, -0.36, -0.33, -0.34, -0.29, -0.33, -0.25, -0.34, -0.22, -0.36],
  0, 4, [-0.27, -0.18, -0.3, -0.21, -0.34, -0.22, -0.39, -0.2, -0.41, -0.16, -0.39, -0.12, -0.35, -0.1, -0.3, -0.11, -0.27, -0.14],
  0, 4, [-0.17, -0.23, -0.2, -0.26, -0.25, -0.27, -0.29, -0.25, -0.31, -0.21, -0.3, -0.17, -0.25, -0.15, -0.21, -0.16, -0.17, -0.18],
  0, 4, [-0.19, -0.33, -0.22, -0.36, -0.27, -0.37, -0.32, -0.35, -0.33, -0.32, -0.32, -0.28, -0.28, -0.25, -0.23, -0.26, -0.2, -0.29],
  0, 4, [-0.31, -0.33, -0.34, -0.37, -0.39, -0.38, -0.43, -0.36, -0.45, -0.32, -0.43, -0.28, -0.39, -0.26, -0.34, -0.26, -0.31, -0.29],
  0, 4, [-0.36, -0.24, -0.39, -0.27, -0.44, -0.28, -0.48, -0.27, -0.5, -0.23, -0.49, -0.19, -0.44, -0.17, -0.4, -0.17, -0.36, -0.2],
  0, 5, [-0.27, -0.25, -0.29, -0.28, -0.33, -0.29, -0.37, -0.28, -0.39, -0.25, -0.39, -0.22, -0.37, -0.19, -0.33, -0.18, -0.29, -0.19, -0.27, -0.22],
]);

// Beach Day: dark water under a net of foam, framed in white.
const a1Beach = a1Traced([
  0, 4, [-0.6, -0.52, -0.52, -0.6, 0.52, -0.6, 0.6, -0.52, 0.6, 0.52, 0.52, 0.6, -0.52, 0.6, -0.6, 0.52], 0, 3, [-0.51, -0.44, -0.44, -0.51, 0.44, -0.51, 0.51, -0.44, 0.51, 0.44, 0.44, 0.51, -0.44, 0.51, -0.51, 0.44],
  0, 4, [-0.59, 0.28, -0.28, 0.34, -0.15, 0.44, -0.01, 0.59, -0.06, 0.62, -0.19, 0.47, -0.31, 0.39, -0.6, 0.33],
  0, 4, [-0.59, 0.06, -0.33, 0.08, -0.2, 0.23, -0.04, 0.29, 0.24, 0.36, 0.44, 0.54, 0.4, 0.57, 0.21, 0.4, -0.05, 0.34, -0.24, 0.27, -0.36, 0.12, -0.6, 0.11],
  0, 4, [-0.37, 0.09, -0.34, 0.02, -0.5, -0.04, -0.62, -0.14, -0.57, -0.17, -0.47, -0.08, -0.3, -0.01, -0.32, 0.11], 0, 4, [0.22, 0.37, 0.28, 0.2, 0.39, 0.04, 0.64, 0.08, 0.63, 0.13, 0.42, 0.09, 0.33, 0.22, 0.27, 0.39],
  0, 4, [0.35, 0.16, 0.63, 0.27, 0.6, 0.31, 0.33, 0.2],
  0, 4, [0.37, 0.07, 0.28, -0.07, 0.11, -0.15, 0.02, -0.28, -0.22, -0.3, -0.33, -0.28, -0.61, -0.35, -0.59, -0.4, -0.32, -0.33, -0.22, -0.35, 0.04, -0.32, 0.15, -0.19, 0.33, -0.1, 0.42, 0.05],
  0, 4, [0.35, 0.03, 0.25, -0.14, 0.16, -0.33, -0.01, -0.6, 0.04, -0.62, 0.21, -0.35, 0.31, -0.16, 0.41, 0.01], 0, 4, [0.14, -0.39, 0.42, -0.28, 0.64, -0.28, 0.64, -0.23, 0.4, -0.23, 0.12, -0.34],
  0, 4, [-0.25, -0.31, -0.33, -0.42, -0.34, -0.61, -0.28, -0.61, -0.27, -0.44, -0.19, -0.34],
]);

// Poison Apple: the skull of dripping poison on the front, more of it running up from the foot.
const a1Apple = a1Traced([
  1, 4, [-0.75, -0.1, 0.75, -0.1, 0.75, 1.2, -0.75, 1.2], 2, 4, [-0.75, -0.1, 0.75, -0.1, 0.75, 1.2, -0.75, 1.2], 3, 4, [-0.75, -0.1, 0.75, -0.1, 0.75, 1.2, -0.75, 1.2], 4, 4, [-0.75, -0.1, 0.75, -0.1, 0.75, 1.2, -0.75, 1.2],
  1, 3, [-0.51, 0.38, -0.38, 0.2, -0.26, 0.25, -0.09, 0.15, -0.05, 0.31, -0.09, 0.46, -0.14, 0.63, -0.24, 0.61, -0.31, 0.68, -0.34, 0.79, -0.43, 0.67, -0.47, 0.55],
  1, 3, [0.08, 0.25, 0.2, 0.29, 0.32, 0.26, 0.45, 0.42, 0.45, 0.55, 0.4, 0.64, 0.35, 0.78, 0.28, 0.75, 0.25, 0.65, 0.15, 0.66, 0.1, 0.52],
  1, 3, [-0.2, 0.83, -0.14, 0.72, -0.01, 0.61, 0.08, 0.69, 0.15, 0.84, 0.1, 0.94, 0.04, 0.93, 0.01, 0.85, -0.04, 0.82, -0.1, 0.89, -0.1, 0.97, -0.15, 0.95],
  1, 3, [-0.8, 1.25, -0.8, 0.62, -0.58, 0.74, -0.42, 0.72, -0.3, 0.92, -0.2, 1.25], 1, 3, [0.8, 1.25, 0.8, 0.86, 0.62, 0.8, 0.46, 0.84, 0.36, 1.25], 2, 3, [-0.8, 1.25, -0.8, 0.62, -0.58, 0.74, -0.42, 0.72, -0.3, 0.92, -0.2, 1.25],
  2, 3, [0.8, 1.25, 0.8, 0.86, 0.62, 0.8, 0.46, 0.84, 0.36, 1.25], 3, 3, [-0.8, 1.25, -0.8, 0.62, -0.58, 0.74, -0.42, 0.72, -0.3, 0.92, -0.2, 1.25], 3, 3, [0.8, 1.25, 0.8, 0.86, 0.62, 0.8, 0.46, 0.84, 0.36, 1.25],
  4, 3, [-0.8, 1.25, -0.8, 0.62, -0.58, 0.74, -0.42, 0.72, -0.3, 0.92, -0.2, 1.25], 4, 3, [0.8, 1.25, 0.8, 0.86, 0.62, 0.8, 0.46, 0.84, 0.36, 1.25], 2, 3, [-0.3, 0.45, 0, 0.3, 0.3, 0.42, 0.22, 0.75, 0.05, 0.58, -0.1, 0.8],
  4, 3, [0.3, 0.45, 0, 0.3, -0.3, 0.42, -0.22, 0.75, -0.05, 0.58, 0.1, 0.8],
]);

// Psycho Stab: the shadow behind the curtain with the knife raised, sprayed inside a clear key.
const a1Psycho = a1Traced([
  0, 4, [-0.43, -0.27, -0.38, -0.09, -0.23, 0.04, -0.02, 0.08, 0.15, 0, 0.17, -0.02, 0.27, 0.11, 0.48, 0.25, 0.55, 0.17, 0.41, 0, 0.4, -0.07, 0.51, -0.24, 0.52, -0.36, 0.43, -0.5, 0.28, -0.66, 0.01, -0.64, -0.26, -0.64, -0.6, -0.64, -0.57, -0.54, -0.4, -0.42, -0.26, -0.35, -0.28, -0.32],
  0, 2, [-0.37, -0.24, -0.33, -0.12, -0.2, -0.01, -0.03, 0.03, 0.11, -0.04, 0.17, -0.08, 0.31, 0.08, 0.46, 0.18, 0.48, 0.16, 0.35, 0.02, 0.35, -0.08, 0.46, -0.26, 0.47, -0.35, 0.39, -0.47, 0.26, -0.62, 0.02, -0.6, -0.26, -0.6, -0.54, -0.6, -0.53, -0.56, -0.37, -0.46, -0.2, -0.36, -0.24, -0.29],
  0, 4, [0.31, -0.29, 0.28, -0.35, 0.22, -0.39, 0.14, -0.39, 0.08, -0.35, 0.06, -0.29, 0.09, -0.23, 0.15, -0.19, 0.23, -0.19, 0.29, -0.23],
  0, 3, [0.27, -0.29, 0.25, -0.33, 0.21, -0.35, 0.16, -0.35, 0.12, -0.33, 0.11, -0.29, 0.12, -0.25, 0.17, -0.22, 0.22, -0.22, 0.26, -0.24],
  1, 4, [-0.71, -0.1, -0.66, 0.15, -0.18, 0.43, 0.24, 0.5, 0.46, 0.27, 0.46, 0.18, 0.24, 0.11, -0.22, -0.04, -0.47, -0.1],
]);

// The bloody one: the same shadow, the knife and the edges spattered with red.
const a1Bloody = a1Traced([
  0, 4, [-0.25, -0.25, -0.18, -0.09, -0.07, 0, 0.1, -0.01, 0.17, 0.03, 0.28, 0.14, 0.45, 0.31, 0.56, 0.26, 0.46, 0.06, 0.4, -0.03, 0.49, -0.1, 0.59, -0.22, 0.63, -0.34, 0.6, -0.55, 0.54, -0.66, 0.24, -0.66, -0.33, -0.67, -0.21, -0.51, -0.18, -0.41],
  0, 2, [-0.21, -0.26, -0.14, -0.12, -0.05, -0.04, 0.11, -0.06, 0.2, 0, 0.31, 0.12, 0.46, 0.26, 0.51, 0.24, 0.43, 0.08, 0.34, -0.04, 0.46, -0.13, 0.55, -0.24, 0.59, -0.34, 0.56, -0.53, 0.52, -0.63, 0.24, -0.62, -0.28, -0.64, -0.17, -0.53, -0.14, -0.41],
  0, 4, [0.35, -0.46, 0.31, -0.51, 0.25, -0.52, 0.19, -0.49, 0.16, -0.44, 0.17, -0.38, 0.21, -0.33, 0.27, -0.31, 0.32, -0.34, 0.36, -0.39],
  0, 3, [0.32, -0.44, 0.29, -0.48, 0.25, -0.49, 0.22, -0.47, 0.2, -0.43, 0.2, -0.39, 0.22, -0.36, 0.26, -0.35, 0.3, -0.37, 0.32, -0.4], 0, 5, [0.38, 0.05, 0.52, 0.24, 0.48, 0.27, 0.33, 0.08],
  1, 4, [-0.47, 0.47, -0.29, 0.34, -0.07, 0.18, 0.19, 0.13, 0.55, -0.04, 0.68, 0.04, 0.4, 0.43, 0.22, 0.55, -0.09, 0.49, -0.4, 0.56], 1, 2, [-0.39, 0.52, -0.07, 0.43, 0.43, 0.27, 0.46, 0.11, -0.05, 0.25, -0.39, 0.44],
  4, 4, [0.13, -0.05, -0.01, 0.12, -0.32, 0.06, -0.54, -0.09, -0.69, -0.09, -0.53, 0.38, -0.14, 0.61, 0.06, 0.34, 0.19, 0.11],
  4, 2, [0.12, 0.05, -0.03, 0.23, -0.34, 0.16, -0.62, -0.02, -0.51, 0.3, -0.24, 0.46, 0.01, 0.35, 0.15, 0.14], 4, 5, [-0.09, 0.52, -0.3, 0.5, -0.25, 0.65, -0.04, 0.67], 4, 5, [-0.49, 0.35, -0.74, 0.2, -0.73, 0.33, -0.45, 0.49],
  4, 5, [-0.09, 0.81, -0.4, 0.63, -0.72, 0.38, -0.69, 0.49, -0.37, 0.73, -0.06, 0.9], 4, 5, [-0.02, 0.15, -0.17, 0.16, -0.13, 0.29, 0.01, 0.27],
  4, 5, [0.09, 0.65, 0.06, 0.61, 0.03, 0.56, 0.03, 0.51, 0.04, 0.49, 0.07, 0.5, 0.11, 0.53, 0.13, 0.59, 0.13, 0.63, 0.12, 0.66],
  4, 5, [0.24, 0.21, 0.21, 0.16, 0.19, 0.09, 0.18, 0.02, 0.18, -0.02, 0.2, -0.01, 0.23, 0.04, 0.25, 0.11, 0.26, 0.18, 0.25, 0.22],
  0, 5, [0.66, 0.27, 0.65, 0.24, 0.62, 0.23, 0.6, 0.24, 0.59, 0.28, 0.59, 0.33, 0.61, 0.36, 0.63, 0.37, 0.66, 0.36, 0.67, 0.32],
  0, 5, [0.58, -0.14, 0.56, -0.16, 0.54, -0.16, 0.51, -0.16, 0.5, -0.14, 0.5, -0.11, 0.51, -0.1, 0.54, -0.09, 0.57, -0.1, 0.58, -0.12],
  0, 5, [0.58, -0.32, 0.57, -0.36, 0.54, -0.37, 0.52, -0.35, 0.51, -0.31, 0.51, -0.27, 0.53, -0.23, 0.56, -0.21, 0.58, -0.23, 0.59, -0.27],
  0, 5, [0.58, -0.52, 0.56, -0.53, 0.54, -0.54, 0.52, -0.53, 0.51, -0.51, 0.51, -0.49, 0.53, -0.47, 0.55, -0.47, 0.57, -0.48, 0.58, -0.5], 0, 5, [0.44, -0.62, 0.59, -0.67, 0.61, -0.62, 0.46, -0.57],
  1, 5, [0.46, -0.09, 0.44, -0.04, 0.57, 0.07, 0.63, -0.06, 0.59, -0.09], 1, 5, [-0.16, 0.58, 0.03, 0.54, 0.05, 0.43, -0.14, 0.48], 0, 5, [-0.66, -0.23, -0.54, -0.29, -0.52, -0.26, -0.64, -0.19],
  0, 5, [-0.66, -0.44, -0.63, -0.61, -0.59, -0.61, -0.61, -0.43], 1, 5, [-0.64, -0.01, -0.64, 0.39, -0.6, 0.38, -0.59, -0.03], 0, 5, [-0.55, -0.51, -0.46, -0.51, -0.46, -0.47, -0.55, -0.48],
  2, 5, [0.09, 0.52, 0.3, 0.5, 0.25, 0.65, 0.04, 0.67], 2, 5, [0.49, 0.35, 0.74, 0.2, 0.73, 0.33, 0.45, 0.49], 2, 5, [0.09, 0.81, 0.4, 0.63, 0.72, 0.38, 0.69, 0.49, 0.37, 0.73, 0.06, 0.9],
  2, 5, [0.02, 0.15, 0.17, 0.16, 0.13, 0.29, -0.01, 0.27], 2, 5, [-0.09, 0.65, -0.06, 0.61, -0.03, 0.56, -0.03, 0.51, -0.04, 0.49, -0.07, 0.5, -0.11, 0.53, -0.13, 0.59, -0.13, 0.63, -0.12, 0.66],
  2, 5, [-0.24, 0.21, -0.21, 0.16, -0.19, 0.09, -0.18, 0.02, -0.18, -0.02, -0.2, -0.01, -0.23, 0.04, -0.25, 0.11, -0.26, 0.18, -0.25, 0.22],
]);

// Blind Bag Jack: hollow eyes and a stitched frown.
const a1Jack = a1Traced([
  0, 2, [-0.52, 0, -0.47, 0.14, -0.38, 0.23, -0.27, 0.28, -0.18, 0.28, -0.12, 0.24, -0.1, 0.17, -0.13, 0.05, -0.18, -0.05, -0.26, -0.12, -0.36, -0.14, -0.46, -0.12, -0.51, -0.06],
  0, 2, [0.09, 0.21, 0.13, 0.28, 0.21, 0.29, 0.31, 0.26, 0.41, 0.18, 0.48, 0.09, 0.51, 0, 0.47, -0.08, 0.39, -0.13, 0.29, -0.14, 0.19, -0.08, 0.13, 0.02, 0.09, 0.12], 0, 2, [-0.07, -0.04, -0.1, -0.15, -0.04, -0.17, -0.01, -0.06],
  0, 2, [0.02, -0.04, 0.07, -0.16, 0.13, -0.15, 0.08, -0.02],
  0, 2, [-0.35, -0.51, -0.26, -0.44, -0.26, -0.37, -0.17, -0.4, -0.19, -0.29, -0.09, -0.32, -0.1, -0.24, -0.02, -0.26, 0.02, -0.17, 0.05, -0.26, 0.15, -0.24, 0.15, -0.32, 0.25, -0.31, 0.24, -0.39, 0.38, -0.44, 0.3, -0.53, 0.25, -0.47, 0.17, -0.53, 0.12, -0.45, 0.04, -0.53, -0.01, -0.44, -0.07, -0.51, -0.12, -0.44, -0.2, -0.52, -0.24, -0.47],
]);

// Vidrio: milky wisps in clear resin, the stem and the walls of the hollow showing through.
const a1Vidrio = a1Traced([
  0, 6, [-0.57, 0.58, 0.61, 0.56, 0.62, -0.59, -0.49, -0.6, -0.57, -0.51], 0, 7, [-0.43, 0.47, -0.37, 0.5, 0.46, 0.49, 0.52, 0.43, 0.51, -0.47, 0.45, -0.52, -0.42, -0.5, -0.45, -0.44],
  0, 3, [-0.47, 0.19, -0.35, 0.24, -0.17, 0.24, -0.15, 0.09, -0.21, -0.03, -0.37, -0.07, -0.46, -0.05], 0, 3, [0.09, 0.19, 0.23, 0.25, 0.36, 0.23, 0.5, 0.15, 0.53, 0.06, 0.5, -0.07, 0.41, -0.11, 0.3, -0.06, 0.24, 0.05],
  0, 3, [-0.1, -0.2, -0.02, -0.11, 0.07, -0.1, 0.13, -0.22, 0.16, -0.35, 0.08, -0.43, 0.02, -0.34, -0.05, -0.43, -0.11, -0.4, -0.13, -0.31],
  0, 3, [-0.18, -0.4, -0.19, -0.43, -0.22, -0.44, -0.25, -0.43, -0.27, -0.4, -0.27, -0.37, -0.26, -0.35, -0.23, -0.34, -0.2, -0.34, -0.18, -0.37],
  0, 3, [0.3, -0.4, 0.29, -0.43, 0.26, -0.44, 0.23, -0.43, 0.22, -0.41, 0.22, -0.38, 0.23, -0.36, 0.26, -0.35, 0.29, -0.35, 0.3, -0.38],
  0, 4, [0.27, -0.08, 0.22, -0.18, 0.12, -0.26, 0, -0.28, -0.11, -0.25, -0.2, -0.17, -0.25, -0.05, -0.25, 0.07, -0.19, 0.18, -0.1, 0.26, 0.02, 0.28, 0.14, 0.25, 0.23, 0.16, 0.28, 0.05],
  0, 7, [0.21, -0.06, 0.17, -0.14, 0.09, -0.2, 0, -0.22, -0.08, -0.19, -0.15, -0.13, -0.19, -0.04, -0.19, 0.05, -0.14, 0.14, -0.07, 0.2, 0.02, 0.22, 0.11, 0.19, 0.18, 0.13, 0.22, 0.04],
  0, 5, [-0.17, -0.09, 0.19, -0.09, 0.19, 0.03, -0.17, 0.03], 0, 5, [-0.04, 0.2, -0.05, -0.18, 0.06, -0.19, 0.08, 0.19],
]);

// Kaguya Blank: a crest of crimson panes on a dusky top.
const a1Emblem = a1Traced([
  0, 3, [-0.6, -0.6, 0.6, -0.6, 0.6, 0.6, -0.6, 0.6],
  0, 4, [0.35, 0.49, 0.48, 0.4, 0.56, 0.19, 0.6, -0.08, 0.63, -0.33, 0.47, -0.45, 0.31, -0.53, 0.14, -0.64, -0.07, -0.61, -0.27, -0.53, -0.45, -0.38, -0.61, -0.23, -0.54, 0.01, -0.42, 0.22, -0.18, 0.42, 0.08, 0.47],
  0, 5, [0, 0.39, 0.17, 0.4, 0.24, 0.3, 0.2, 0.18, 0.05, 0.17, -0.05, 0.24],
  0, 5, [-0.19, 0.32, -0.11, 0.28, -0.1, 0.02, -0.1, -0.23, -0.15, -0.51, -0.3, -0.42, -0.33, -0.24, -0.28, -0.12, -0.42, -0.18, -0.45, -0.29, -0.56, -0.2, -0.43, 0.01, -0.3, 0.21],
  0, 5, [0.38, 0.39, 0.47, 0.33, 0.48, 0.12, 0.49, -0.05, 0.56, -0.17, 0.55, -0.34, 0.43, -0.4, 0.35, -0.39, 0.36, -0.23, 0.33, -0.13], 0, 5, [0.26, -0.17, 0.25, -0.49, 0.15, -0.55, 0.17, -0.35],
  0, 6, [0.07, 0.09, 0.21, 0.06, 0.21, -0.22, 0.15, -0.5, 0.11, -0.58, -0.02, -0.52, -0.02, -0.27],
]);

// Kaguya Blank 2: a glittering night top tied with a golden cord.
const a1Sash = a1Traced([
  0, 3, [-0.58, -0.58, 0.58, -0.58, 0.58, 0.58, -0.58, 0.58], 0, 4, [-0.55, -0.19, -0.54, -0.33, -0.46, -0.33, -0.48, -0.18], 0, 5, [-0.6, -0.22, -0.6, -0.29, -0.56, -0.29, -0.56, -0.22],
  0, 5, [-0.44, -0.23, -0.44, -0.28, -0.4, -0.28, -0.41, -0.22], 0, 4, [-0.45, -0.15, -0.47, -0.18, -0.51, -0.19, -0.56, -0.18, -0.58, -0.16, -0.59, -0.12, -0.56, -0.09, -0.52, -0.07, -0.48, -0.08, -0.45, -0.11],
  0, 5, [-0.32, -0.15, -0.34, -0.16, -0.37, -0.16, -0.4, -0.15, -0.41, -0.14, -0.41, -0.12, -0.39, -0.11, -0.36, -0.11, -0.33, -0.12, -0.31, -0.14],
  0, 4, [-0.17, -0.18, -0.19, -0.2, -0.23, -0.21, -0.26, -0.19, -0.28, -0.17, -0.28, -0.15, -0.25, -0.13, -0.22, -0.13, -0.18, -0.14, -0.16, -0.16],
  0, 4, [-0.02, -0.2, -0.04, -0.23, -0.07, -0.24, -0.11, -0.23, -0.13, -0.21, -0.13, -0.18, -0.11, -0.16, -0.08, -0.15, -0.05, -0.16, -0.03, -0.18],
  0, 4, [0.13, -0.2, 0.11, -0.23, 0.07, -0.24, 0.04, -0.23, 0.01, -0.21, 0.01, -0.18, 0.03, -0.16, 0.06, -0.15, 0.1, -0.15, 0.12, -0.17],
  0, 4, [0.27, -0.17, 0.25, -0.19, 0.22, -0.2, 0.18, -0.2, 0.16, -0.18, 0.16, -0.15, 0.18, -0.13, 0.21, -0.12, 0.24, -0.13, 0.27, -0.15], 0, 5, [0.34, -0.22, 0.35, -0.28, 0.38, -0.28, 0.38, -0.22],
  0, 4, [0.42, -0.23, 0.42, -0.33, 0.47, -0.33, 0.47, -0.23], 0, 5, [0.5, -0.22, 0.5, -0.3, 0.54, -0.29, 0.54, -0.22],
  0, 5, [0.38, -0.14, 0.37, -0.16, 0.35, -0.17, 0.33, -0.16, 0.31, -0.15, 0.31, -0.13, 0.32, -0.11, 0.34, -0.11, 0.37, -0.11, 0.38, -0.12],
  0, 4, [0.51, -0.16, 0.49, -0.19, 0.45, -0.2, 0.41, -0.2, 0.38, -0.17, 0.38, -0.14, 0.4, -0.11, 0.44, -0.09, 0.48, -0.1, 0.51, -0.13],
]);

// Chika: a dark bow with a black outline.
const a1Bow = a1Traced([
  0, 2, [-0.59, 0.44, -0.45, 0.42, -0.31, 0.33, -0.13, 0.17, 0.01, 0.16, 0.12, 0.26, 0.31, 0.37, 0.5, 0.43, 0.56, 0.38, 0.58, 0.18, 0.58, -0.05, 0.59, -0.26, 0.49, -0.29, 0.32, -0.22, 0.15, -0.14, 0.04, -0.08, -0.1, -0.1, -0.28, -0.2, -0.44, -0.28, -0.58, -0.3, -0.65, -0.24, -0.66, -0.09, -0.65, 0.15, -0.63, 0.34],
  0, 3, [-0.54, 0.37, -0.46, 0.36, -0.34, 0.26, -0.17, 0.11, -0.15, 0.03, -0.25, -0.02, -0.36, -0.13, -0.54, -0.25, -0.57, -0.2, -0.59, -0.03, -0.58, 0.19],
  0, 3, [0.08, 0.13, 0.18, 0.23, 0.35, 0.33, 0.47, 0.36, 0.49, 0.19, 0.5, -0.02, 0.51, -0.21, 0.42, -0.2, 0.26, -0.12, 0.12, -0.05, 0.1, 0.01], 0, 3, [-0.08, 0.06, 0.01, 0.07, 0.02, -0.01, -0.07, -0.03],
]);

// Bobby: heavy brows, a sly look and a wide mouth in a few brush strokes.
const a1Bobby = a1Traced([
  0, 2, [-0.51, 0.33, -0.33, 0.38, -0.13, 0.39, -0.14, 0.45, -0.35, 0.44, -0.53, 0.39], 0, 2, [0.24, 0.38, 0.41, 0.4, 0.56, 0.36, 0.58, 0.42, 0.41, 0.46, 0.23, 0.45],
  0, 3, [-0.5, 0.2, -0.41, 0.28, -0.29, 0.29, -0.15, 0.21, -0.29, 0.18, -0.42, 0.17], 0, 2, [-0.49, 0.18, -0.39, 0.27, -0.27, 0.26, -0.16, 0.19, -0.14, 0.23, -0.26, 0.3, -0.41, 0.31, -0.52, 0.21],
  0, 2, [-0.27, 0.24, -0.26, 0.22, -0.28, 0.2, -0.3, 0.2, -0.33, 0.21, -0.34, 0.23, -0.35, 0.26, -0.33, 0.28, -0.31, 0.28, -0.28, 0.27], 0, 3, [0.23, 0.22, 0.32, 0.3, 0.44, 0.28, 0.53, 0.21, 0.41, 0.16, 0.29, 0.19],
  0, 2, [0.23, 0.21, 0.33, 0.27, 0.42, 0.26, 0.52, 0.19, 0.54, 0.22, 0.44, 0.3, 0.32, 0.31, 0.2, 0.24], 0, 2, [0.42, 0.23, 0.43, 0.21, 0.41, 0.19, 0.39, 0.18, 0.37, 0.2, 0.35, 0.22, 0.35, 0.24, 0.36, 0.26, 0.39, 0.27, 0.41, 0.25],
  0, 2, [-0.21, -0.09, -0.06, -0.16, 0.1, -0.17, 0.25, -0.08, 0.21, -0.04, 0.09, -0.13, -0.05, -0.12, -0.17, -0.04], 0, 2, [-0.29, -0.31, -0.04, -0.34, 0.28, -0.29, 0.27, -0.24, -0.04, -0.29, -0.28, -0.25],
  0, 2, [-0.16, -0.44, -0.02, -0.47, 0.13, -0.44, 0.11, -0.39, -0.02, -0.41, -0.15, -0.39], 0, 2, [-0.33, -0.58, -0.08, -0.65, 0.12, -0.65, 0.27, -0.59, 0.25, -0.54, 0.11, -0.59, -0.07, -0.59, -0.31, -0.53],
]);

// La Vendedora de Flores: the flower seller with her braids, white blossoms above her and green leaves beside.
const a1Flores = a1Traced([
  0, 3, [-0.62, 0.39, -0.33, 0.4, -0.06, 0.45, 0.69, 0.52, 0.69, -0.05, 0.29, -0.01, -0.02, -0.05, -0.61, -0.06, -0.69, 0.18], 2, 3, [-0.47, -0.07, -0.12, -0.08, -0.36, 0.19],
  0, 4, [-0.45, 0.56, -0.38, 0.48, -0.39, 0.39, -0.48, 0.34, -0.57, 0.37, -0.61, 0.46, -0.55, 0.55], 0, 4, [-0.12, 0.56, -0.12, 0.47, -0.22, 0.41, -0.32, 0.42, -0.37, 0.5, -0.31, 0.59, -0.2, 0.62],
  0, 4, [0.13, 0.52, 0.08, 0.43, -0.03, 0.4, -0.13, 0.44, -0.14, 0.53, -0.05, 0.6, 0.07, 0.6], 0, 4, [0.14, 0.49, 0.14, 0.58, 0.23, 0.65, 0.34, 0.65, 0.39, 0.56, 0.34, 0.47, 0.22, 0.44],
  0, 4, [0.38, 0.42, 0.39, 0.51, 0.49, 0.58, 0.6, 0.57, 0.64, 0.49, 0.58, 0.4, 0.47, 0.37], 0, 4, [-0.73, 0.23, -0.73, 0.4, -0.73, 0.41, -0.62, 0.41, -0.56, 0.34, -0.58, 0.25, -0.68, 0.21],
  2, 4, [-0.45, 0.43, -0.52, 0.49, -0.54, 0.28, -0.49, -0.06, -0.49, -0.07, -0.36, -0.07, -0.37, 0.13], 0, 4, [-0.46, 0.35, -0.36, 0.32, -0.31, 0.24, -0.35, 0.16, -0.45, 0.15, -0.53, 0.21, -0.54, 0.3],
  0, 4, [-0.32, 0.28, -0.24, 0.33, -0.12, 0.31, -0.06, 0.24, -0.11, 0.17, -0.22, 0.15, -0.31, 0.19], 0, 4, [0.03, 0.5, 0.12, 0.44, 0.12, 0.34, 0.05, 0.28, -0.05, 0.29, -0.11, 0.38, -0.07, 0.47],
  0, 4, [0.45, 0.26, 0.35, 0.22, 0.24, 0.24, 0.2, 0.32, 0.25, 0.39, 0.37, 0.41, 0.46, 0.35], 0, 4, [0.49, 0.07, 0.41, 0.12, 0.4, 0.21, 0.47, 0.28, 0.58, 0.27, 0.63, 0.19, 0.59, 0.1],
  0, 4, [-0.02, 0.02, -0.01, 0.1, 0.09, 0.16, 0.19, 0.14, 0.22, 0.07, 0.16, -0.01, 0.06, -0.03], 0, 4, [0.24, -0.02, 0.23, 0.06, 0.31, 0.13, 0.42, 0.14, 0.47, 0.07, 0.43, -0.02, 0.33, -0.06],
  0, 4, [-0.59, 0.15, -0.49, 0.17, -0.39, 0.13, -0.37, 0.04, -0.44, -0.01, -0.55, 0.01, -0.61, 0.08], 0, 4, [-0.73, 0.19, -0.72, 0.2, -0.63, 0.16, -0.58, 0.08, -0.63, 0.01, -0.73, 0, -0.73, 0.01],
  2, 4, [-0.39, 0.29, -0.31, -0.05, -0.29, -0.07, -0.18, -0.07, -0.17, -0.04, -0.23, 0.31, -0.33, 0.57, -0.39, 0.56], 0, 5, [-0.45, 0.43, -0.46, 0.4, -0.49, 0.4, -0.52, 0.42, -0.53, 0.46, -0.51, 0.49, -0.48, 0.5, -0.46, 0.48],
  0, 5, [-0.2, 0.5, -0.22, 0.48, -0.25, 0.48, -0.27, 0.49, -0.28, 0.52, -0.26, 0.54, -0.23, 0.54, -0.2, 0.53], 0, 5, [0.02, 0.5, 0.01, 0.48, -0.02, 0.47, -0.04, 0.49, -0.05, 0.51, -0.03, 0.53, 0, 0.53, 0.02, 0.52],
  0, 5, [0.3, 0.54, 0.28, 0.52, 0.25, 0.52, 0.22, 0.53, 0.22, 0.55, 0.24, 0.58, 0.27, 0.58, 0.29, 0.57], 0, 5, [0.55, 0.47, 0.53, 0.45, 0.5, 0.44, 0.47, 0.46, 0.47, 0.48, 0.49, 0.5, 0.52, 0.51, 0.54, 0.49],
  2, 5, [-0.43, 0.03, -0.42, 0.06, -0.43, 0.13, -0.45, 0.19, -0.47, 0.21, -0.48, 0.18, -0.47, 0.11, -0.45, 0.05], 0, 5, [-0.39, 0.24, -0.41, 0.22, -0.44, 0.21, -0.46, 0.23, -0.47, 0.25, -0.45, 0.27, -0.42, 0.27, -0.4, 0.26],
  0, 5, [-0.16, 0.23, -0.18, 0.2, -0.2, 0.19, -0.23, 0.21, -0.23, 0.25, -0.22, 0.28, -0.19, 0.28, -0.17, 0.26], 0, 5, [0.05, 0.38, 0.03, 0.35, 0, 0.35, -0.02, 0.37, -0.02, 0.39, -0.01, 0.42, 0.02, 0.42, 0.05, 0.4],
  0, 5, [0.37, 0.3, 0.35, 0.28, 0.32, 0.28, 0.29, 0.29, 0.29, 0.32, 0.31, 0.34, 0.34, 0.34, 0.37, 0.33], 0, 5, [0.56, 0.17, 0.54, 0.15, 0.49, 0.15, 0.46, 0.16, 0.46, 0.18, 0.48, 0.2, 0.53, 0.21, 0.56, 0.2],
  0, 5, [0.14, 0.05, 0.12, 0.03, 0.09, 0.02, 0.06, 0.04, 0.05, 0.07, 0.07, 0.1, 0.11, 0.11, 0.14, 0.09], 0, 5, [0.39, 0.04, 0.37, 0.02, 0.33, 0.02, 0.31, 0.03, 0.3, 0.05, 0.32, 0.07, 0.36, 0.07, 0.39, 0.06],
  0, 5, [-0.45, 0.07, -0.47, 0.04, -0.49, 0.03, -0.51, 0.06, -0.52, 0.09, -0.51, 0.12, -0.49, 0.13, -0.46, 0.11], 2, 5, [-0.27, 0.13, -0.26, 0.16, -0.27, 0.22, -0.29, 0.27, -0.31, 0.29, -0.32, 0.26, -0.31, 0.2, -0.29, 0.15],
  0, 6, [-0.64, 0.01, -0.48, -0.06, -0.02, -0.01, 0.09, -0.06, 0.19, -0.03, 0.45, -0.1, 0.56, -0.01, 0.69, -0.07, 0.67, -0.15, 0.43, -0.24, 0.1, -0.2, -0.09, -0.15, -0.48, -0.17, -0.61, -0.16],
  0, 11, [0.12, -0.18, 0.45, -0.2, 0.67, -0.12, 0.67, -0.19, 0.46, -0.25, 0.18, -0.25], 0, 11, [-0.67, -0.02, -0.61, -0.28, -0.57, -0.28, -0.62, -0.02], 2, 11, [-0.14, -0.08, -0.17, 0.11, 0.1, -0.08],
  0, 6, [-0.56, -0.29, -0.42, -0.26, -0.35, -0.39, -0.32, -0.55, -0.41, -0.65, -0.72, -0.57, -0.72, -0.55, -0.67, -0.42], 1, 6, [-0.38, -0.09, -0.37, 0.07, -0.48, -0.1], 2, 6, [0.24, -0.08, 0.59, -0.09, 0.43, 0.42, 0.27, 0.15],
  0, 6, [0.05, -0.3, 0.2, -0.26, 0.6, -0.27, 0.66, -0.52, 0.57, -0.64, 0.32, -0.66, 0.05, -0.54], 1, 6, [0.59, -0.09, 0.58, 0.02, 0.37, 0.19, 0.28, -0.09],
  0, 7, [-0.53, -0.52, -0.56, -0.55, -0.61, -0.57, -0.67, -0.56, -0.71, -0.53, -0.72, -0.49, -0.69, -0.45, -0.64, -0.43, -0.58, -0.44, -0.53, -0.48],
  2, 7, [0.53, -0.09, 0.47, 0.14, 0.38, 0.34, 0.32, 0.37, 0.29, 0.24, 0.32, -0.02, 0.34, -0.09],
  0, 7, [-0.39, -0.42, -0.4, -0.47, -0.43, -0.49, -0.47, -0.48, -0.5, -0.43, -0.51, -0.37, -0.5, -0.32, -0.47, -0.29, -0.43, -0.31, -0.4, -0.36],
  0, 7, [0.59, -0.43, 0.51, -0.49, 0.38, -0.52, 0.25, -0.5, 0.16, -0.45, 0.15, -0.39, 0.23, -0.33, 0.36, -0.3, 0.5, -0.32, 0.59, -0.37], 0, 6, [0.27, -0.34, 0.25, -0.51, 0.29, -0.51, 0.3, -0.34],
  0, 6, [0.42, -0.32, 0.42, -0.5, 0.45, -0.5, 0.45, -0.32], 0, 7, [0.12, -0.14, 0.42, -0.17, 0.43, -0.13, 0.13, -0.1],
  0, 4, [-0.47, -0.17, -0.36, -0.15, -0.06, -0.12, 0.1, -0.19, 0.04, -0.37, 0.03, -0.48, -0.35, -0.49, -0.39, -0.32], 0, 8, [-0.59, -0.18, -0.49, -0.17, -0.48, -0.28, -0.58, -0.29],
  0, 8, [0.06, -0.19, 0.15, -0.24, 0.18, -0.21, 0.09, -0.16], 0, 8, [-0.43, -0.17, -0.36, -0.25, -0.22, -0.28, -0.08, -0.24, -0.02, -0.14, -0.07, -0.12, -0.12, -0.21, -0.23, -0.24, -0.33, -0.22, -0.38, -0.15],
  0, 8, [-0.34, -0.5, -0.15, -0.52, 0.02, -0.52, 0.02, -0.46, -0.15, -0.46, -0.34, -0.45],
  0, 9, [-0.16, -0.17, -0.18, -0.22, -0.23, -0.24, -0.27, -0.22, -0.31, -0.18, -0.32, -0.12, -0.29, -0.08, -0.25, -0.06, -0.2, -0.07, -0.16, -0.11],
  0, 2, [-0.39, 0.02, -0.35, 0.11, -0.27, 0.15, -0.17, 0.15, -0.09, 0.07, -0.07, -0.02, -0.11, -0.2, -0.16, -0.16, -0.19, -0.09, -0.25, -0.08, -0.29, -0.1, -0.29, -0.21, -0.36, -0.14],
  0, 2, [-0.36, -0.17, -0.29, -0.34, -0.19, -0.43, -0.15, -0.4, -0.24, -0.32, -0.3, -0.16], 0, 2, [-0.17, -0.16, -0.24, -0.34, -0.32, -0.4, -0.29, -0.43, -0.19, -0.36, -0.11, -0.18],
  0, 10, [-0.47, -0.56, -0.21, -0.56, 0.2, -0.57, 0.25, -0.66, -0.06, -0.69, -0.41, -0.67], 1, 10, [-0.42, -0.1, 0.27, -0.09, 0.3, 0.16, 0.03, 0.37, -0.34, 0.25],
]);

// ATAT: the walker striding over the snow, its lasers firing.
const a1Walker = a1Traced([
  0, 3, [-0.73, -0.73, -0.73, -0.18, -0.71, -0.21, -0.66, -0.3, -0.56, -0.28, -0.29, -0.4, 0.17, -0.37, 0.54, -0.31, 0.64, -0.23, 0.73, 0.06, 0.73, 0.05, 0.73, -0.73],
  1, 3, [-0.67, 1.12, -0.72, 0.83, -0.74, -0.1, 0.74, -0.1, 0.72, 0.89, 0.68, 1.12], 2, 3, [0.07, 1.13, 0.01, 0.81, 0.13, 0.42, 0.23, 0.12, 0.23, -0.09, 0.76, -0.1, 0.76, 0.29, 0.68, 1.13],
  4, 3, [-0.75, -0.09, -0.2, -0.09, -0.19, 0, 0.09, 0.51, -0.08, 1.13, -0.67, 1.13, -0.75, 0.29], 0, 6, [-0.63, -0.33, -0.52, -0.25, -0.4, -0.31, -0.27, -0.41, -0.41, -0.38, -0.52, -0.33],
  0, 5, [-0.54, -0.16, -0.2, -0.17, -0.2, -0.1, -0.54, -0.09], 0, 5, [-0.44, -0.25, -0.19, -0.25, -0.19, -0.18, -0.44, -0.18], 0, 5, [0.05, -0.26, 0.26, -0.27, 0.26, -0.2, 0.05, -0.2],
  2, 5, [-0.25, 0.9, -0.12, 0.63, -0.14, 0.35, -0.26, 0.65], 0, 2, [-0.19, -0.12, -0.23, -0.55, -0.13, -0.56, -0.07, -0.13], 0, 2, [0.29, -0.14, 0.08, -0.45, 0.17, -0.49, 0.38, -0.19],
  0, 2, [-0.07, -0.59, -0.11, -0.62, -0.19, -0.63, -0.26, -0.62, -0.31, -0.59, -0.31, -0.56, -0.27, -0.53, -0.19, -0.52, -0.12, -0.53, -0.07, -0.56],
  0, 2, [-0.22, 0.13, -0.16, 0.22, 0.03, 0.35, 0.12, 0.35, 0.32, 0.34, 0.44, 0.26, 0.47, 0.01, 0.51, -0.05, 0.42, -0.09, 0.39, -0.17, 0.12, -0.19, -0.11, -0.13, -0.21, -0.08],
  0, 2, [-0.13, -0.12, 0.07, -0.59, 0.18, -0.55, -0.01, -0.08], 0, 2, [0.34, -0.11, 0.46, -0.57, 0.57, -0.54, 0.45, -0.09],
  0, 2, [0.25, -0.6, 0.21, -0.62, 0.13, -0.63, 0.06, -0.62, 0.01, -0.6, 0.01, -0.57, 0.06, -0.55, 0.13, -0.54, 0.21, -0.55, 0.25, -0.57],
  0, 2, [0.61, -0.58, 0.57, -0.61, 0.5, -0.62, 0.43, -0.61, 0.39, -0.59, 0.39, -0.55, 0.43, -0.53, 0.5, -0.52, 0.57, -0.53, 0.61, -0.55], 0, 4, [-0.1, 0.23, 0.02, 0.29, 0.05, 0.03, -0.01, 0, -0.08, 0.1],
  0, 4, [0.09, 0.33, 0.27, 0.32, 0.26, 0.23, 0.29, 0.01, 0.11, 0], 0, 4, [0.32, 0.29, 0.43, 0.24, 0.46, -0.02, 0.35, 0.01], 0, 4, [0.09, -0.09, 0.29, -0.1, 0.3, -0.05, 0.09, -0.04],
  0, 2, [-0.25, 0.05, -0.13, 0.08, -0.15, 0.15, -0.27, 0.12], 0, 2, [-0.24, 0.03, -0.31, -0.03, -0.43, -0.05, -0.55, -0.03, -0.62, 0.02, -0.63, 0.09, -0.55, 0.15, -0.44, 0.17, -0.32, 0.15, -0.24, 0.09],
  0, 4, [-0.59, 0.07, -0.47, 0.14, -0.29, 0.14, -0.24, 0.08, -0.38, 0, -0.54, -0.01], 0, 2, [-0.38, 0.05, -0.4, 0.03, -0.43, 0.02, -0.47, 0.03, -0.49, 0.05, -0.49, 0.07, -0.47, 0.1, -0.43, 0.1, -0.4, 0.1, -0.38, 0.07],
  0, 2, [-0.62, -0.6, -0.48, -0.63, 0.66, -0.63, 0.66, -0.61, -0.48, -0.61, -0.61, -0.57], 0, 4, [-0.06, -0.17, 0.03, -0.42, 0.07, -0.41, -0.02, -0.16], 0, 4, [0.41, -0.2, 0.49, -0.45, 0.53, -0.44, 0.45, -0.19],
]);

// ATAT Chaser: a small walker deep inside and a big one drawn over the edges, one leg down the corner.
const a1Chaser = a1Traced([
  0, 7, [-0.45, 0.29, 0.2, 0.46, 0.53, 0.51, 0.52, 0.37, 0.21, 0.24, -0.32, 0.17], 0, 3, [-0.69, -0.72, -0.7, -0.68, -0.51, -0.53, -0.23, -0.58, 0.16, -0.53, 0.57, -0.44, 0.72, -0.59, 0.71, -0.71],
  1, 3, [-0.68, 1.12, -0.7, 0.1, -0.6, -0.09, 0.75, -0.1, 0.73, 0.93, 0.66, 1.12], 4, 3, [-0.78, -0.11, -0.47, -0.11, -0.43, 0.31, 0.01, 1.02, -0.42, 1.12, -0.7, 1.13, -0.75, 1.06],
  0, 6, [-0.18, -0.11, -0.22, -0.18, -0.31, -0.23, -0.43, -0.23, -0.52, -0.19, -0.55, -0.11, -0.51, -0.04, -0.41, 0.01, -0.3, 0.01, -0.21, -0.04], 0, 6, [-0.21, -0.13, -0.09, -0.15, -0.08, -0.04, -0.21, -0.03],
  0, 6, [-0.17, -0.04, -0.12, 0.1, 0.09, 0.2, 0.3, 0.16, 0.42, -0.07, 0.39, -0.18, 0.17, -0.24, -0.09, -0.19], 0, 4, [-0.1, 0.03, -0.03, 0.1, 0.04, -0.12, -0.07, -0.1], 0, 4, [0.02, 0.12, 0.16, 0.16, 0.24, -0.09, 0.1, -0.12],
  0, 4, [0.25, 0.1, 0.34, 0.07, 0.39, -0.07, 0.3, -0.09], 0, 6, [-0.23, -0.21, -0.18, -0.7, -0.07, -0.7, -0.1, -0.21], 0, 6, [-0.03, -0.27, 0.06, -0.7, 0.15, -0.69, 0.07, -0.26],
  0, 6, [0.17, -0.22, 0.27, -0.62, 0.36, -0.6, 0.28, -0.21], 0, 5, [0.15, -0.39, 0.38, -0.38, 0.58, -0.39, 0.59, -0.33, 0.38, -0.31, 0.15, -0.33], 0, 5, [0, -0.56, 0.37, -0.53, 0.6, -0.56, 0.61, -0.5, 0.37, -0.47, 0, -0.5],
  4, 8, [-0.3, 0.24, -0.11, 0.88, -0.01, 0.95, -0.17, 0.35], 4, 8, [-0.5, 0.16, -0.33, 0.73, -0.21, 0.83, -0.35, 0.31],
  0, 8, [-0.55, -0.25, -0.55, -0.3, -0.58, -0.32, -0.62, -0.32, -0.66, -0.28, -0.68, -0.22, -0.68, -0.18, -0.66, -0.15, -0.61, -0.16, -0.57, -0.2], 0, 2, [-0.68, 0.5, -0.4, 0.5, -0.41, 0.54, -0.69, 0.55],
  0, 2, [-0.63, 0.38, -0.36, 0.39, -0.37, 0.43, -0.64, 0.43], 0, 2, [-0.48, 0.72, 0.57, 0.72, 0.73, 0.62, 0.72, 0.03, 0.64, 0.28, 0.6, 0.47, 0.29, 0.5, 0.25, 0.42, -0.39, 0.4, -0.48, 0.51],
  4, 2, [0.66, -0.09, 0.68, 1.11, 0.29, 1.11, 0.3, 0.73, 0.3, 0.57, 0.21, 0.28, 0.38, 0, 0.47, -0.09], 0, 2, [0.71, -0.71, 0.73, 0.45, 0.57, 0.44, 0.61, -0.01, 0.63, -0.5, 0.64, -0.71],
  1, 2, [0.75, -0.1, 0.66, -0.1, 0.47, 0.6, 0.65, 0.57, 0.74, 0.26], 4, 2, [0.48, -0.09, -0.05, -0.1, -0.46, -0.05, -0.77, -0.02, -0.76, 0.37, -0.63, 0.59, -0.19, 0.51, 0.26, 0.42, 0.58, 0.32],
  1, 2, [0.04, 0.52, 0.27, 0.46, 0.55, 0.02, 0.71, 0.17, 0.63, 0.59, 0.6, 0.81, 0.5, 0.9, 0.45, 0.77, 0.29, 0.67, 0.23, 0.55], 4, 2, [-0.78, -0.11, -0.73, -0.11, -0.52, 0.41, -0.66, 0.56, -0.72, 0.69, -0.76, 0.65],
  4, 10, [0.33, 0.14, -0.1, 0.14, -0.04, 0.3, 0.37, 0.29], 4, 10, [-0.27, 0.08, -0.64, 0.16, -0.54, 0.33, -0.19, 0.25], 4, 10, [0.45, 0.77, 0.48, 0.98, 0.34, 0.95, 0.37, 1.04, 0.51, 1.06, 0.49, 0.8],
  0, 10, [-0.24, 0.52, 0.31, 0.53, 0.3, 0.59, -0.25, 0.58], 2, 3, [0.78, -0.11, 0.47, -0.11, 0.43, 0.31, -0.01, 1.02, 0.42, 1.12, 0.7, 1.13, 0.75, 1.06],
  2, 2, [-0.66, -0.09, -0.68, 1.11, -0.29, 1.11, -0.3, 0.73, -0.3, 0.57, -0.21, 0.28, -0.38, 0, -0.47, -0.09],
  2, 2, [-0.48, -0.09, 0.05, -0.1, 0.46, -0.05, 0.77, -0.02, 0.76, 0.37, 0.63, 0.59, 0.19, 0.51, -0.26, 0.42, -0.58, 0.32], 2, 2, [0.78, -0.11, 0.73, -0.11, 0.52, 0.41, 0.66, 0.56, 0.72, 0.69, 0.76, 0.65],
  2, 10, [-0.33, 0.14, 0.1, 0.14, 0.04, 0.3, -0.37, 0.29], 2, 10, [0.27, 0.08, 0.64, 0.16, 0.54, 0.33, 0.19, 0.25], 2, 10, [-0.45, 0.77, -0.48, 0.98, -0.34, 0.95, -0.37, 1.04, -0.51, 1.06, -0.49, 0.8],
  3, 2, [-0.75, -0.1, 0.75, -0.1, 0.75, 0.35, 0.3, 0.5, -0.75, 0.4],
]);

const a1Blank = (picture, rough) => (x, y, z) => {
  const t = clamp(z / 1.04), w = 1 - 0.3 * t, v = 1 - 0.2 * t, Y = y - 0.05 * t, r = 0.08 + 0.07 * t, s = min(1, abs(x) / 0.7);
  begin();
  add(smax(smax((rect(x, Y, w, v, r)) * 0.955, z - 1.04 + 0.05 * (1 - s * s), 0.12), -z, 0.04), 0);
  if (!picture) { if (z > 0.8) paint(max(-rect(x, Y, 0.55, 0.65, 0.16), 0.93 - z), 1); }
  else if (dist() < 0.05) { a1Key(x, Y * w / v + 0.04 * t, z, 0.7, 1.04); picture(x, y, z, rough); }
  return dist();
};
const a1Drawn = (n, picture, rough = 0) => ({ map: a1Blank(picture, rough), of: (name, at) => at === n });

model('7c9fba32', 'Maison of the West', 'Resin Drawn Blanks', 'body rim ink p1 p2 p3 p4 p5 p6 p7 p8 p9', {
  rim: 'body', ink: 'body', p1: 'body', p2: 'body', p3: 'body', p4: 'body', p5: 'body', p6: 'body', p7: 'body', p8: 'body', p9: 'body',
}, a1Blank(), { step: 0.8, shapes: {
  cogsworth: a1Drawn(0, a1Cogsworth), chip: a1Drawn(1, a1Chip), bubbles: a1Drawn(2, a1Bubbles), puzzle: a1Drawn(3, a1Puzzle),
  tatooine: a1Drawn(4, a1Tatooine, 0.05), bespin: a1Drawn(5, a1Bespin, 0.03), hill: a1Drawn(6, a1Hill, 0.04), moon: a1Drawn(7, a1Moon, 0.04),
  kitty: a1Drawn(9, a1Kitty), polished: a1Drawn(10, a1Polished), beach: a1Drawn(11, a1Beach), apple: a1Drawn(12, a1Apple),
  psycho: a1Drawn(13, a1Psycho, 0.07), bloody: a1Drawn(14, a1Bloody, 0.05), jack: a1Drawn(16, a1Jack), vidrio: a1Drawn(18, a1Vidrio),
  emblem: a1Drawn(19, a1Emblem), sash: a1Drawn(20, a1Sash), bow: a1Drawn(21, a1Bow), bobby: a1Drawn(22, a1Bobby),
  flores: a1Drawn(23, a1Flores), walker: a1Drawn(24, a1Walker), chaser: a1Drawn(25, a1Chaser),
} });

// --- AsianJoyCo: the steamer basket, once more -------------------------------------------------------------------------
// The same basket as under their other dim sum: thin bamboo walls, an aluminium band standing just clear of them and
// a slatted floor, square or round.

const bunBasket = (x, y, z, q, wheel) => {
  add(slab(q, z, 0, 0.84, 0.05), 0);
  if (q > -0.12 && dist() < 0.05) {
    swell(0.013 * sin(z * 40 + 5 * noise(x * 1.4, y * 1.4, z * 3, 2)) * smooth(0.8, 0.66, z));
    if (wheel) swell(-0.03 * clamp(1 - abs(z - 0.24) / 0.035));
  }
  carve(slab(q + 0.1, z, 0.72, 2, 0.02), 0.02, 2);
  if (z < 0.78 && q < -0.1) {
    const s = y - 0.23 * round(y / 0.23);
    paint(max(0.088 - abs(s), 0.6 - z), 3);
  }
  add(slab(abs(q + 0.12) - 0.05, z, 0.6, 0.9, 0.035), 1);
};

const bunSquare = (x, y, z) => bunBasket(x, y, z, rect(x, y, 1.02, 1.02, 0.32), false);
const bunRound = (x, y, z) => bunBasket(x, y, z, hypot(x, y) - 1.03, true);

// What lies in the basket leans back a little, so that its side shows as well as its top.
const bunLean = (y, z) => [y * 0.93 - (z - 1.04) * 0.37, (z - 1.04) * 0.93 + y * 0.37 + 1.04];

// --- AsianJoyCo: BoloBao -----------------------------------------------------------------------------------------------
// A pineapple bun on a square basket: a pale bun, wider than deep, under a glossy yellow crust that bubbled in the oven.

model('603ad8b7', 'AsianJoyCo', 'BoloBao |', 'body ring slat gap bun crust', { slat: 'body' }, (x, y, z) => {
  begin();
  bunSquare(x, y, z);
  if (z > 0.5) {
    const floor = 0.73 - z;
    [y, z] = bunLean(y, z);
    add(smax(egg(x, y, z - 1.12, 0.87, 0.76, 0.5), floor, 0.06), 4);
    const n = noise(x * 5, y * 5, z * 5, 7);
    let d = smax(egg(x, y, z - 1.2, 0.9, 0.78, 0.46), 1.19 - z + 0.12 * (n - 0.5), 0.1);
    if (d < 0.09) d -= 0.05 * (n - 0.5) + 0.045 * (noise(x * 11, y * 11, z * 11, 3) - 0.5);
    add(d, 5);
  }
  return dist();
}, { step: 0.6 });

// --- AsianJoyCo: Char Siu Bao ------------------------------------------------------------------------------------------
// A white pork bun on a square basket, burst open on top into three lobes with the red filling showing in the cracks.

const CHARSIU_CRACKS = [[-0.12, 0.44, -0.08, 0.62], [-0.08, 0.5, 0.0, 0.56], [0.14, 0.27, 0.3, 0.2], [0.3, 0.2, 0.42, 0.04], [-0.54, -0.2, -0.3, 0.02]];
const CHARSIU_FOLDS = [[0.02, 0.26, -0.08, 0.44], [0.02, 0.26, 0.16, 0.27], [0.42, 0.04, 0.68, 0.0], [0.02, 0.26, -0.3, 0.02], [-0.54, -0.2, -0.7, -0.24]];

model('57a4dc80', 'AsianJoyCo', 'Char Siu Bao | BBQ Pork Bun | 叉燒包', 'body ring slat gap dough pork', { slat: 'body' }, (x, y, z) => {
  begin();
  bunSquare(x, y, z);
  if (z > 0.5) {
    const floor = 0.73 - z;
    y += 0.05;
    const n = z - 1.02;
    let d = smax(egg(x, y, n, 0.84, 0.82, 0.56), floor, 0.08), f = 9, c = 9;
    if (d < 0.25 && n > 0) {
      for (const [a, b, e, g] of CHARSIU_CRACKS) c = min(c, line(x, y, a, b, e, g, 0));
      for (const [a, b, e, g] of CHARSIU_FOLDS) f = min(f, line(x, y, a, b, e, g, 0));
      // The lobes swell towards the cracks and roll in at their lips; the front one has a soft crease down the middle.
      const k = min(c, f + 0.03);
      d -= 0.05 * smooth(0.34, 0.12, k) - 0.1 * smooth(0.13, 0, k);
      d += 0.035 * smooth(0.09, 0, abs(x + 0.03 - 0.12 * (y + 0.4))) * smooth(0.0, -0.15, y) * smooth(-0.62, -0.4, y);
    }
    add(d, 4);
    if (c < 0.1 && n > 0.2) carve(max(c - 0.045, 0.38 - n), 0.04, 5);
  }
  return dist();
}, { step: 0.55 });

// --- AsianJoyCo: Shumai ------------------------------------------------------------------------------------------------
// An open dumpling on a square basket: a yellow wrapper gathered up into a cup with a petalled rim, grey-pink meat
// inside and a heap of orange roe in the middle.

const SHUMAI_ROE = [[0, 0.02, 0.05], [0.17, 0.05, 0.02], [-0.16, 0.08, 0.02], [0.08, 0.19, 0.01], [-0.08, 0.2, 0], [0.1, -0.13, 0.02], [-0.08, -0.12, 0.02], [0.24, -0.09, -0.02], [-0.24, -0.06, -0.02], [0.24, 0.17, -0.03], [-0.25, 0.2, -0.03], [0.01, -0.25, -0.02], [-0.18, -0.21, -0.03], [0.18, -0.23, -0.03]];

model('4c4259c1', 'AsianJoyCo', 'Shumai | 燒賣', 'body ring slat gap wrap meat roe', { slat: 'body' }, (x, y, z) => {
  begin();
  bunSquare(x, y, z);
  if (z > 0.5) {
    const floor = 0.73 - z;
    [y, z] = bunLean(y + 0.06, z - 0.06);
    const r = hypot(x, y), a = atan2(y, x) * 4.5 + 0.6, k = abs(cos(a)), up = smooth(0.8, 1.45, z);
    // Narrow at the foot, widest two thirds up, with a crease between every two petals.
    const R = 0.6 + 0.2 * sin(clamp((z - 0.5) / 0.7) * 1.57) + 0.02 * up - 0.09 * (1 - k) ** 2 * up;
    const top = 1.46 + 0.12 * sqrt(k);
    let d = smax(smax((r - R) * 0.9, z - top, 0.06), floor, 0.1);
    d = smax(d, -smax(r - R + 0.11, 1.3 - z, 0.05), 0.05);
    add(d, 4);
    add(slab(r - 0.72, z, 1.1, 1.42 + 0.07 * noise(x * 8, y * 8, 1, 4) - 0.03, 0.04) * 0.8, 5);
    for (const [p, q, h] of SHUMAI_ROE) if (abs(x - p) < 0.4) add(ball(x - p, y - q, z - 1.47 - h, 0.115), 6);
  }
  return dist();
}, { step: 0.6 });

// --- AsianJoyCo: Zongzi ------------------------------------------------------------------------------------------------
// A parcel of sticky rice in dark green leaves, leaning out of a round basket: blunt and round at the high end, folded
// flat at the low one, with string wound round it three times.

const zongziA = cos(0.08), zongziB = sin(0.08), zongziC = cos(0.55), zongziD = sin(0.55);

model('796a1d72', 'AsianJoyCo', 'Zongzi |', 'body ring slat gap leaf rope', { slat: 'body' }, (x, y, z) => {
  begin();
  bunRound(x, y, z);
  if (z > 0.55) {
    // p runs down the parcel, q across it, w out of its upper side.
    const floor = 0.73 - z, X = x + 0.03, g = X * zongziA - y * zongziB, q = X * zongziB + y * zongziA, k = z - 1.2, p = g * zongziC - k * zongziD, w = k * zongziC + g * zongziD;
    // Two flat sides meet in a soft ridge, off centre; the front one is the wider.
    const r = max((w - 0.42) * 0.85 - (q - 0.14) * 0.52, (w - 0.42) * 0.6 + (q - 0.14) * 0.8);
    let d = smax(smax(r, max(abs(q) - 0.6, -w - 0.4), 0.16), p - 0.68, 0.07);
    d = smax(smax(d, egg(p - 0.36, q, w, 1.28, 0.8, 0.72), 0.2), floor, 0.05);
    if (d < 0.1) d += 0.01 * sin(q * 9 + p * 5 + 4 * noise(p * 2, q * 2, w * 2, 6));
    add(d, 4);
    if (d < 0.14) {
      const s = p + 0.02 - 0.2 * q, i = clamp(round(s / 0.4), -1, 1);
      add(hypot(s - 0.4 * i, max(d - 0.025, 0)) - 0.058 - 0.012 * sin((q + w) * 32 + s * 24), 5);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Obscura: Trifurb v2 -----------------------------------------------------------------------------------------------
// A low square key wrinkled like gathered cloth, with three beads in a row at the back and a big split one before them.

const TRIFURB2_BEADS = [[-0.6, 0.44, 0.255], [0, 0.48, 0.325], [0.6, 0.44, 0.255]];

model('ea03d4c6', 'Obscura', 'Trifurb v2', 'body bead slit', { bead: 'body', slit: 'bead' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.9, 0.1, 0, 0.72), 0);
  if (dist() < 0.06) {
    const w = noise(x * 2.2, y * 2.2, z * 2, 14), t = smooth(0.6, 0.72, z);
    const a = sin(y * 25 + 6 * w + 2.4 * x), b = sin((abs(x) > abs(y) ? y : x) * 25 + 5 * w);
    swell((0.024 * a * t + 0.022 * b * (1 - t)) * (0.4 + 0.9 * noise(x * 3, y * 5, z * 3, 19)) - 0.01);
  }
  if (z > 0.3) {
    for (const [a, b, r] of TRIFURB2_BEADS) add(ball(x - a, y - b, z - 0.88, r), 1);
    const r = hypot(x, y + 0.36, z - 0.82);
    add(r - 0.43, 1);
    if (z > 0.8) carve(max(abs((y + 0.36) * 0.94 + (z - 0.82) * 0.34 + 0.12 * x * x) - 0.034, 0.33 - r), 0.03, 2);
  }
  return dist();
}, { step: 0.7 });

// --- Gaia’s Creature: two heads from the same tale ---------------------------------------------------------------------
// A big smooth pillow of a head that fills the key and leans back, with wide-set black eyes.

/** Whether a shape inside a ball of radius r could still matter here. */
const sirenNear = (x, y, z, r) => { const d = dist() + 0.05 + r; return d > 0 && x * x + y * y + z * z < d * d; };
const sirenHead = (x, v, n) => box(x, v - 0.2, n - 0.15, 0.92, 0.8, 0.6, 0.5);
const sirenEyes = (ax, v, h) => { add(egg(ax - 0.46, v - 0.05, h + 0.02, 0.19, 0.19, 0.15), 2); };

// --- Gaia’s Creature: Uriel --------------------------------------------------------------------------------------------
// A mermaid with a string of pearls across her hair, a yellow fish in a blue ruff under her chin, one hand beside it and
// her scaled tail laid along the front of the key.

const URIEL_FACE = [-0.78, -1.2, -0.9, -0.2, -0.82, 0.2, -0.66, 0.36, -0.54, 0.5, -0.36, 0.42, 0.02, 0.1, 0.2, 0.62, 0.3, 0.36, 0.44, 0.5, 0.7, 0.42, 0.84, 0.22, 0.88, -0.2, 0.74, -1.2];

model('7bc3770d', 'Gaia’s Creature', 'Uriel', 'body hair eye pearl gem tail fin fish ruff bow weed base shell', { fin: 'tail', bow: 'tail', weed: 'gem', base: 'pearl', shell: 'bow' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(cap(x, y, z, 0.94, 0.12, 0, 0.6), 11);
  // Weed behind the fish on the left, the shoulder in front of it.
  add(egg(x + 0.9, y + 0.22, z - 0.52, 0.26, 0.56, 0.42), 10);
  carve(limb(x, y, z, -1.2, -0.1, 0.9, -1.16, -0.5, 0.2, 0.06), 0.08, 10);
  add(egg(x + 0.74, y + 0.52, z - 0.7, 0.24, 0.24, 0.28), 0);
  // The head and the hair on it, whose fringe ends in points.
  const h = sirenHead(x, v, n);
  add(h, 0);
  if (h < 0.3) {
    const o = n > -0.2 ? min(-poly(x, v, URIEL_FACE), n + 0.1) : n + 0.1;
    let d = smax(h - 0.075, o, 0.06);
    if (d < 0.05 && n > 0) d += 0.02 * smooth(0.05, 0, abs(x - 0.1 - 0.35 * (v - 0.5))) * smooth(0.5, 0.7, v) * smooth(0.85, 0.7, v);
    add(d, 1);
    if (n > 0) sirenEyes(ax, v, h);
    // Pearls from side to side, three gems along them.
    const u = v - 0.9 + 0.28 * x * x;
    if (n > 0.2) {
      if (abs(u) < 0.2) add(ball(every(x, 14, 0.126), u, h - 0.1, 0.07), 3);
      add(egg((x + 0.02) * 0.97 - (v - 0.7) * 0.2, (v - 0.7) * 0.97 + (x + 0.02) * 0.2, h - 0.08, 0.2, 0.1, 0.08), 4);
      add(egg(x - 0.76, v - 0.54, h - 0.08, 0.1, 0.13, 0.06), 4);
      add(egg(x + 0.62, v - 0.8, h - 0.1, 0.13, 0.1, 0.07), 4);
    }
  }
  if (z < 1.2 && (y < -0.2 || x > 0.5)) {
    // Tail: a scaled roll along the front that ends in a ribbed fin at the right corner.
    if (y < -0.2) {
      let t = tube(x, y, z, [-0.62, -0.78, 0.36, 0.32, 0.1, -0.84, 0.44, 0.34, 0.6, -0.86, 0.3, 0.27]);
      if (t < 0.08) t -= 0.05 * scales(x * 0.9 - y * 0.2, z - y, 0.19, 0.15);
      add(t, 5);
      const a = (x - 0.62) * 0.94 - (y + 0.86) * 0.34, b = (y + 0.86) * 0.94 + (x - 0.62) * 0.34;
      add(egg(a + 0.03, b - 0.03, z - 0.36 + 0.3 * a, 0.49, 0.3, 0.17) + 0.018 * sin(b * 40 - a * 8), 6);
    }
    // A lock of hair and a bow down the right side.
    melt(tube(x, y, z, [0.84, -0.4, 1.0, 0.16, 0.86, -0.68, 0.66, 0.13, 0.78, -0.94, 0.4, 0.09]), 0.04, 1);
    add(limb(x, y, z, 0.86, -0.64, 0.7, 0.98, -0.8, 0.44, 0.1, 0.06), 1);
    if (x > 0.5) {
      const p = (y + 0.05) * 0.92 + (z - 0.72) * 0.38, q = (z - 0.72) * 0.92 - (y + 0.05) * 0.38;
      add(egg(x - 1.0, p, q, 0.13, 0.54, 0.2) + 0.018 * sin(q * 34 + p * 6), 9);
    }
  }
  // The fish, a hand, and what she wears between them.
  const Y = v + 0.6, N = n - 0.62;
  if (Y < 0.6) {
    add(ball(x + 0.02, Y + 0.12, N - 0.1, 0.16), 12);
    add(ball(x - 0.37, Y - 0.04, N, 0.29), 0);
    const p = (x + 0.42) * 0.96 - Y * 0.27, q = Y * 0.96 + (x + 0.42) * 0.27;
    if (hypot(p, q) < 0.8) {
      add(egg(abs(p) - 0.2, q + 0.36, N + 0.05, 0.22, 0.17, 0.16) + 0.02 * sin(abs(p) * 44 + q * 10), 8);
      add(egg(p, q, N, 0.35, 0.39, 0.32), 7);
      melt(egg(p + 0.02, q + 0.08, N - 0.33, 0.14, 0.2, 0.15), 0.03, 7);
      add(ball(abs(p) - 0.21, q - 0.17, N - 0.24, 0.075), 2);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Gaia’s Creature: Arsula -------------------------------------------------------------------------------------------
// The sea witch: swept white hair under a gold tiara, a green eel round her shoulders, a blue fish in her hands and a
// tentacle that curls down over the corner of the key.

const ARSULA_FACE = [-0.8, -1.2, -0.92, -0.1, -0.84, 0.24, -0.66, 0.44, -0.44, 0.4, -0.5, 0.62, -0.32, 0.6, -0.24, 0.1, 0.1, 0.34, 0.4, 0.5, 0.28, 0.3, 0.52, 0.32, 0.72, 0.38, 0.8, 0.16, 0.82, -0.2, 0.96, -1.2];
const ARSULA_LEG = [0.34, -0.78, 0.88, 0.11, 0.42, -0.9, 0.62, 0.2, 0.6, -0.94, 0.36, 0.22, 0.82, -0.92, 0.17, 0.18];
const ARSULA_CUPS = [[0.5, -0.82, 0.88], [0.64, -0.88, 0.7], [0.78, -0.86, 0.5], [0.94, -0.8, 0.34], [0.2, -1.04, 0.6], [0.28, -1.1, 0.42], [0.46, -1.12, 0.26], [0.98, -0.94, 0.16], [-1.0, -0.42, 0.3], [-0.98, -0.66, 0.26], [-0.8, -0.96, 0.26], [-0.58, -1.02, 0.24], [-0.34, -1.04, 0.22], [-1.02, -0.18, 0.34]];

model('2db8558f', 'Gaia’s Creature', 'Arsula', 'body hair eye gold jewel eel fish fin dress leg cup', { jewel: 'leg' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(cap(x, y, z, 0.94, 0.14, 0, 0.62), 8);
  const h = sirenHead(x, v, n);
  add(h, 0);
  if (h < 0.32) {
    const o = n > -0.2 ? min(-poly(x, v, ARSULA_FACE), n + 0.1) : n + 0.1;
    let d = smax(h - 0.085, o, 0.07);
    if (d < 0.05 && n > 0) d += 0.02 * smooth(0.06, 0, abs(v - 0.5 - 0.3 * (x - 0.4))) * smooth(0.4, 0.55, x) * smooth(0.9, 0.7, x);
    add(d, 1);
    if (n > 0) sirenEyes(ax, v, h);
    // The tiara comes to a point over the brow and carries one big stone and a row of small ones.
    const u = v - 0.88 + 0.28 * x * x + 0.16 * clamp(1 - ax / 0.22);
    if (n > 0.2) {
      add(smax(rect(x, u, 0.88, 0.095 + 0.06 * clamp(1 - ax / 0.24), 0.02) * 0.7, abs(h - 0.09) - 0.075, 0.04), 3);
      add(egg(x, v - 0.8, h - 0.2, 0.17, 0.13, 0.12), 4);
      for (const a of [0.32, 0.56, 0.78]) add(ball(ax - a, u - 0.1, h - 0.12, 0.075), 4);
      // The eel's tail lies over the far corner of the head.
      const p = (x + 0.42) * 0.93 + (v - 1.04) * 0.37, q = (v - 1.04) * 0.93 - (x + 0.42) * 0.37 + 0.35 * p * p;
      add(smax(egg(p, q, h - 0.13, 0.52, 0.13 - 0.08 * p, 0.1), 0.24 - n, 0.06) * 0.8, 5);
    }
  }
  // An ear with a drop on the right.
  if (x > 0.6) {
    add(egg(x - 0.94, y + 0.22, z - 0.86, 0.13, 0.17, 0.2), 0);
    add(ball(x - 1.0, y + 0.36, z - 0.68, 0.11), 0);
  }
  // The eel: one flat length down the left side, its tail over the back, and a loop under the fish.
  if (x < 0) {
    const d = tube(x, y, z, [-0.8, 0.56, 1.42, 0.07, -0.94, 0.26, 1.24, 0.16, -0.97, -0.14, 0.98, 0.2, -0.86, -0.5, 0.7, 0.17, -0.68, -0.72, 0.5, 0.12]);
    add(d, 5);
  }
  if (sirenNear(x - 0.02, y + 0.9, z - 0.6, 0.58)) add(tube(x, y, z, [-0.36, -0.92, 0.56, 0.12, -0.06, -1.02, 0.52, 0.16, 0.24, -0.96, 0.62, 0.15, 0.4, -0.82, 0.78, 0.08]), 5);
  // Hands, sleeve, tentacle.
  const Y = v + 0.52, N = n - 0.6;
  add(egg(x + 0.46, Y + 0.02, N + 0.02, 0.2, 0.26, 0.2), 0);
  add(egg(x - 0.62, Y + 0.12, N + 0.06, 0.22, 0.24, 0.2), 8);
  add(egg(x - 0.86, y + 0.62, z - 0.62, 0.2, 0.26, 0.2), 1);
  if (sirenNear(x, y + 0.8, z - 0.5, 1.15)) {
    add(tube(x, y, z, ARSULA_LEG), 9);
    for (const [a, b, c] of ARSULA_CUPS) if (sirenNear(x - a, y - b, z - c, 0.1)) { const r = hypot(x - a, y - b, z - c); add(r - 0.1, 10); carve(ball(x - a, y - b + 0.06, z - c - 0.09, 0.05), 0.02, 9); }
  }
  // The fish looks up and to the left; its fin is a ribbed fan.
  const p = (x + 0.02) * 0.66 + Y * -0.75, q = Y * 0.66 + (x + 0.02) * 0.75;
  if (sirenNear(p, q, N - 0.04, 0.45)) {
    add(egg(p, q, N - 0.04, 0.4, 0.25, 0.26), 6);
    add(egg(p - 0.14, q - 0.12, N - 0.16, 0.22, 0.17, 0.14) + 0.015 * sin(q * 46), 7);
    add(egg(p - 0.18, q + 0.24, N, 0.13, 0.1, 0.1), 7);
    add(ball(p + 0.18, q - 0.02, N - 0.25, 0.08), 2);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#17151a' } });

// --- Gaia’s Creature: Persephone ---------------------------------------------------------------------------------------
// A sleeping face half turned away among roots, with leaves in the hair, a mass of blossom at the brow and more at the
// ear. The roots spread from the chin to the right corner, where one of them has a hole in it.

const persephoneC = cos(0.34), persephoneS = sin(0.34);

/** Pointed leaves: where each lies, how far its tip is turned from the right, half its length and width, its part. */
const PERSEPHONE_LEAVES = [
  [-0.13, 0.7, 0.32, 1.9, 0.25, 0.14, 3], [0.2, 0.62, 0.26, 0.62, 0.31, 0.16, 2], [0.34, 0.36, 0.24, -0.18, 0.31, 0.12, 2], [0, 0.42, 0.38, -1.9, 0.2, 0.13, 3],
  [-0.88, -0.2, 0.02, 1.8, 0.22, 0.15, 3], [-0.72, -0.28, 0.14, 0.5, 0.2, 0.14, 4], [-0.72, -0.56, 0.1, -1.7, 0.22, 0.15, 2], [-0.44, -0.7, 0.08, 0.2, 0.26, 0.13, 3],
].map(([a, b, e, t, l, w, m]) => [a, b, e, cos(t), sin(t), l, w, (l * l + w * w) / (2 * w), m]);
const persephoneLeaf = (X, V, k, c, s, w, R, m) => {
  const p = X * c + V * s, q = abs(V * c - X * s), g = k + 0.25 * p * p + 0.3 * q * q - 0.03 * abs(sin(p * 20 - q * 22)) + 0.05 * smooth(0.035, 0, q);
  add(smax(hypot(p, q + R - w) - R, abs(g) - 0.06, 0.04) * 0.85, m);
};
const persephoneBound = (t) => { let a = 0, b = 0, c = 0, r = 0; const k = t.length / 4; for (let i = 0; i < t.length; i += 4) { a += t[i] / k; b += t[i + 1] / k; c += t[i + 2] / k; } for (let i = 0; i < t.length; i += 4) r = max(r, hypot(t[i] - a, t[i + 1] - b, t[i + 2] - c) + t[i + 3]); return [t, a, b, c, r]; };
const persephoneTube = (x, y, z, t) => {
  let d = 9;
  for (let i = 0; i < t.length - 4; i += 4) {
    const px = x - t[i], py = y - t[i + 1], pz = z - t[i + 2], dx = t[i + 4] - t[i], dy = t[i + 5] - t[i + 1], dz = t[i + 6] - t[i + 2], k = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz));
    d = min(d, sqrt((px - dx * k) ** 2 + (py - dy * k) ** 2 + (pz - dz * k) ** 2) - lerp(t[i + 3], t[i + 7], k));
  }
  return d;
};
const PERSEPHONE_ROOTS = [
  [-0.42, -0.34, 0.04, 0.1, -0.2, -0.56, 0.05, 0.11, 0.14, -0.82, 0.0, 0.15], [0.02, -0.3, 0.06, 0.15, 0.2, -0.54, 0.07, 0.19, 0.4, -0.84, -0.04, 0.25, 0.8, -0.92, -0.16, 0.14],
  [0.68, -0.84, -0.06, 0.15, 0.56, -0.46, 0.06, 0.1, 0.5, -0.12, 0.08, 0.085, 0.55, 0.16, 0.09, 0.03], [0.58, -0.36, 0.03, 0.08, 0.78, -0.02, 0.06, 0.09, 0.86, 0.3, 0.06, 0.09, 0.78, 0.6, 0.06, 0.07, 0.68, 0.76, 0.05, 0.03],
  [-0.1, 0.88, 0.02, 0.1, 0.36, 0.92, 0.02, 0.09, 0.82, 0.84, 0.0, 0.05], [-0.62, 0.26, 0.08, 0.05, -0.64, -0.02, 0.12, 0.08, -0.46, -0.36, 0.08, 0.06], [-0.76, 0.2, 0.02, 0.05, -0.78, -0.06, 0.06, 0.07, -0.56, -0.44, 0.04, 0.05],
].map(persephoneBound);
const PERSEPHONE_TWIG = [-0.46, 0.66, 0.3, 0.075, -0.32, 0.52, 0.36, 0.06, -0.22, 0.3, 0.36, 0.05, -0.1, 0.12, 0.28, 0.03];
const PERSEPHONE_BLOOMS = [[-0.6, 0.62, 0.02, 0.6, [
  [-0.42, 0.92, 0.12, 0.14], [-0.64, 0.86, 0.08, 0.14], [-0.22, 0.94, 0.1, 0.12], [-0.8, 0.74, 0, 0.13], [-0.5, 0.74, 0.2, 0.15], [-0.7, 0.64, 0.14, 0.14], [-0.86, 0.54, -0.02, 0.13], [-0.74, 0.44, 0.08, 0.13], [-0.88, 0.34, -0.08, 0.12], [-0.6, 0.5, 0.17, 0.13], [-0.32, 0.78, 0.2, 0.13], [-0.9, 0.7, -0.16, 0.14], [-0.82, 0.22, -0.06, 0.1], [-0.68, 0.32, 0.06, 0.09],
]], [0.18, -0.06, 0.18, 0.34, [
  [0.16, 0.13, 0.2, 0.12], [0.28, 0.04, 0.16, 0.12], [0.1, -0.02, 0.26, 0.12], [0.22, -0.12, 0.22, 0.13], [0.07, -0.16, 0.22, 0.11], [0.16, -0.27, 0.16, 0.11], [0.32, -0.1, 0.1, 0.1],
]]];

model('394d72d0', 'Gaia’s Creature', 'Persephone', 'body root leaf shade bract bloom skin lip hole', { shade: 'leaf', bract: 'root', lip: 'skin', hole: 'body' }, (x, y, z) => {
  const Z = z - 0.65, v = y * persephoneC + Z * persephoneS, n = Z * persephoneC - y * persephoneS;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.1, 0, 1.5), n + 0.03, 0.1), 0);
  if (abs(dist()) < 0.06 && n > -0.12) swell(0.03 * sin(x * 13 + 6 * v + 5 * noise(x * 2, v * 2, 1, 5)));
  if (n > -0.5) {
    for (const [t, a, b, c, r] of PERSEPHONE_ROOTS) if (sirenNear(x - a, v - b, n - c, r)) { const d = persephoneTube(x, v, n, t); add(d + (d < 0.04 ? 0.018 * sin(x * 22 + v * 16 + 5 * noise(x * 4, v * 4, n * 4, 2)) : 0), 1); }
    carve(egg(x - 0.42, v + 0.86, n - 0.17, 0.14, 0.1, 0.16), 0.03, 8);
    // Knots in the wood, a bark ring round one of them on the right side.
    if (x > 0.2) {
      add(hypot(disc(x - 0.5, v - 0.6, 0.17, 0.14), n - 0.02) - 0.08, 4);
      add(egg(x - 0.82, v - 0.78, n + 0.02, 0.17, 0.17, 0.14), 4);
      add(hypot(hypot(y + 0.3, z - 0.42) - 0.15, x - 0.97) - 0.08, 1);
    }
    // The face, turned to the left and tipped down.
    if (n > 0 && sirenNear(x + 0.2, v - 0.1, n - 0.05, 0.6)) {
      let d = egg(x + 0.2, v - 0.14, n - 0.04, 0.33, 0.5, 0.32);
      d = smin(d, limb(x, v, n, -0.33, 0.3, 0.27, -0.4, 0.08, 0.4, 0.05, 0.085), 0.07);
      d = smin(d, egg(x + 0.29, v + 0.33, n - 0.18, 0.15, 0.12, 0.17), 0.1);
      d = smax(d, -egg(x + 0.17, v - 0.17, n - 0.4, 0.15, 0.07, 0.1), 0.06);
      d = smin(d, egg(x + 0.16, v - 0.18, n - 0.27, 0.11, 0.055, 0.075), 0.015);
      add(d, 6);
      add(egg(x + 0.34, v + 0.1, n - 0.3, 0.1, 0.042, 0.08), 7);
      add(egg(x + 0.33, v + 0.18, n - 0.28, 0.09, 0.045, 0.08), 7);
      add(persephoneTube(x, v, n, PERSEPHONE_TWIG), 1);
    }
    for (const [a, b, e, r, list] of PERSEPHONE_BLOOMS) if (sirenNear(x - a, v - b, n - e, r)) for (const [c, d, f, g] of list) melt(sqrt((x - c) ** 2 + (v - d) ** 2 + (n - f) ** 2) - g, 0.02, 5);
    for (const [a, b, e, c, s, l, w, R, m] of PERSEPHONE_LEAVES) if (sirenNear(x - a, v - b, n - e, l + 0.06)) persephoneLeaf(x - a, v - b, n - e, c, s, w, R, m);
    add(ball(x + 0.9, v + 0.6, n + 0.12, 0.18), 1);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Gaia’s Creature: Demi ---------------------------------------------------------------------------------------------
// A small white cat with jewels for eyes in a big knitted hood: one glittering ear flops to the side with a plaster on
// it, the other stands up, and both paws are raised beside the face out of puffy sleeves.

const DEMI_TOES = [[-0.2, 0.05], [-0.09, 0.19], [0.09, 0.19], [0.2, 0.05]];

model('e120dfa0', 'Gaia’s Creature', 'Demi', 'body stripe face rim jewel pad brow ear button sleeve coat', { button: 'stripe', brow: 'stripe' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.92, 0.2, 0, 0.5), 10);
  // The hood: a knitted block, ribbed on the slant, with two blue bands crossing on top and a blue back.
  const h = box(x, v - 0.3, n - 0.02, 0.96, 0.84, 0.62, 0.44);
  add(h, 0);
  if (h < 0.12) {
    if (h < 0.05) swell(0.014 * sin((x + v) * 36) * sin((x - v) * 36));
    if (n > 0) {
      paint(min(line(x, v, -0.62, 0.44, 0.1, 0.98, 0.055), line(x, v, -0.4, 0.98, 0.5, 0.36, 0.055)), 1);
      for (const [a, b] of [[0.64, 0.6], [0.82, 0.42]]) {
        const r = hypot(x - a, v - b);
        add(smax(r - 0.135, abs(h - 0.05) - 0.07, 0.05), 8);
        if (r < 0.1) paint(max(hypot(abs((x - a) * 0.8 - (v - b) * 0.6) - 0.05, (v - b) * 0.8 + (x - a) * 0.6) - 0.022, -h), 10);
      }
    }
    paint(0.64 - y, 1);
  }
  const X = x + 0.08, aX = abs(X), V = v + 0.12;
  if (sirenNear(X, V, n - 0.5, 0.75)) {
    add(smax(hypot(disc(X, V - 0.06, 0.58, 0.52), n - 0.54) - 0.09, V - 0.52, 0.1), 0);
    add(egg(X, V, n - 0.44, 0.65, 0.54, 0.37), 2);
    melt(egg(X, V + 0.18, n - 0.74, 0.26, 0.17, 0.12), 0.1, 2);
    if (n > 0.5) {
      // Eyes: a ring of glitter round a cut stone.
      const e = hypot(aX - 0.33, V - 0.1);
      add(egg(aX - 0.33, V - 0.1, n - 0.72, 0.215, 0.215, 0.13), 3);
      if (e < 0.22) add(smax(e - 0.14, n - 0.88 + 0.2 * abs(aX - 0.33) + 0.1 * abs(V - 0.1), 0.02), 4);
      add(egg(X, V + 0.08, n - 0.86, 0.065, 0.05, 0.05), 5);
      add(smax(poly(X, V, [-0.11, -0.17, 0, -0.2, 0.11, -0.17, 0.08, -0.33, 0, -0.38, -0.08, -0.33]), abs(n - 0.83) - 0.045, 0.03), 5);
      add(egg(aX - 0.31, V - 0.38, n - 0.7, 0.1, 0.065, 0.08), 6);
      // A band across the forehead.
      add(limb(X, V, n, -0.34, 0.52, 0.66, 0.3, 0.55, 0.66, 0.085), 2);
      paint(max(abs(X - 0.2) - 0.08, V - 0.72, 0.44 - V), 1);
    }
  }
  // Ears.
  const p = (x + 0.68) * 0.86 + (v - 0.78) * 0.51, q = (v - 0.78) * 0.86 - (x + 0.68) * 0.51, N = n - 0.62;
  if (sirenNear(p, q, N, 0.44)) {
    add(egg(p, q, N, 0.44, 0.25, 0.18), 7);
    add(max(min(rect(p + 0.2, q, 0.17, 0.05, 0.04), rect(p + 0.2, q, 0.05, 0.17, 0.04)), abs(N - 0.12) - 0.09), 2);
  }
  const k = (z - 1.62) * 0.8 + (y - 0.5) * 0.6, t = (y - 0.5) * 0.8 - (z - 1.62) * 0.6;
  add(box(x - 0.4 - 0.1 * k, k + 0.05, t, 0.27 - 0.04 * k, 0.41, 0.17, 0.15), 7);
  // The left paw hangs, the right one shows its pads; each comes out of a white cuff and a sleeve in puffs.
  if (sirenNear(x + 0.84, v + 0.46, n - 0.45, 0.48)) {
    add(egg(x + 0.84, v + 0.64, n - 0.36, 0.27, 0.25, 0.28), 9);
    add(egg(x + 0.84, v + 0.32, n - 0.56, 0.22, 0.26, 0.2), 2);
    for (const a of [-0.12, 0, 0.12]) add(ball(x + 0.84 - a, v + 0.53, n - 0.64 + abs(a), 0.08), 5);
  }
  if (sirenNear(x - 0.74, v + 0.4, n - 0.45, 0.72)) {
    add(egg(x - 0.8, v + 0.92, n - 0.26, 0.28, 0.17, 0.3), 9);
    add(egg(x - 0.78, v + 0.7, n - 0.4, 0.31, 0.19, 0.32), 9);
    add(egg(x - 0.76, v + 0.48, n - 0.47, 0.29, 0.17, 0.3), 9);
    add(egg(x - 0.74, v + 0.3, n - 0.5, 0.29, 0.12, 0.27) + 0.012 * sin(x * 40), 2);
    add(egg(x - 0.72, v + 0.0, n - 0.6, 0.29, 0.29, 0.2), 2);
    if (n > 0.6) {
      add(egg(x - 0.72, v + 0.09, n - 0.79, 0.14, 0.1, 0.05), 5);
      for (const [a, b] of DEMI_TOES) add(egg(x - 0.72 - a, v - b, n - 0.76, 0.065, 0.075, 0.05), 5);
    }
  }
  // Ruffles at the collar and a small tie.
  if (sirenNear(x, v + 0.66, n - 0.55, 0.64)) {
    add(egg(x + 0.08, v + 0.68 - 0.03 * abs(sin(x * 15)), n - 0.52, 0.5, 0.1, 0.2), 1);
    for (const a of [0, 0.1, 0.2]) add(limb(x, v, n, 0.58, -0.42 - a, 0.66, 0.36, -0.52 - a * 0.7, 0.72, 0.07, 0.02), 9);
    add(egg(abs(x + 0.1) - 0.08, v + 0.82, n - 0.5, 0.1, 0.06, 0.08), 1);
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- Gaia’s Creature: Gypsy --------------------------------------------------------------------------------------------
// A black cat with spirals for eyes and a witch's hat over one ear, sitting on a carved pumpkin. Sweets stick to the
// pumpkin's corners, a yellow cord hangs round its side and a small skull sits at the front right corner.

const gypsyC = cos(0.32), gypsyS = sin(0.32);
const GYPSY_FUR = [[-0.8, 0.0, -1.0, 0.04], [-0.8, -0.2, -1.02, -0.26], [-0.66, -0.42, -0.84, -0.56], [0.8, 0.0, 1.0, 0.04], [0.8, -0.2, 1.02, -0.26], [0.66, -0.42, 0.84, -0.56], [-0.72, 0.24, -0.9, 0.34]];
const GYPSY_CORD = [0.92, -0.52, 0.42, 0.06, 0.88, -0.48, 0.92, 0.055, 0.96, 0.0, 0.92, 0.055, 0.96, 0.2, 1.08, 0.05, 0.92, 0.08, 1.16, 0.05, 0.96, 0.0, 0.92, 0.055];
const GYPSY_SWEETS = [
  [-0.98, -0.5, 0.44, 0.17, 4], [-0.88, -0.74, 0.26, 0.17, 4], [-1.0, -0.28, 0.3, 0.16, 4], [-0.98, -0.3, 0.72, 0.13, 7], [-0.84, -0.8, 0.5, 0.1, 7], [-0.96, -0.02, 0.8, 0.12, 8],
  [0.98, 0.6, 0.78, 0.15, 3], [1.02, 0.42, 0.5, 0.15, 4], [0.94, 0.74, 0.5, 0.16, 4], [0.98, 0.3, 0.7, 0.14, 8],
];
const gypsyStar = (x, y, r) => { const a = atan2(x, y), t = abs(((a / (2 * PI)) * 5 + 5.5) % 1 - 0.5) * 2; return (hypot(x, y) - r * (0.45 + 0.55 * (1 - t) ** 1.3)) * 0.7; };

model('d450fd2d', 'Gaia’s Creature', 'Gypsy', 'body glow cat green hat red bone cord leaf patch', { leaf: 'green', patch: 'glow' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  // The pumpkin: a lobed block with a long front.
  add(wedge(x, y, z, 0.94, 0.3, 1.1, 0.42, 0.24), 0);
  if (dist() < 0.25) {
    swell(-0.035 * smooth(0.1, 0, abs(ax - 0.3)) * smooth(0.0, -0.3, v));
    if (n > 0.1) {
      melt(egg(x, v + 0.36, n - 0.36, 0.26, 0.3, 0.14), 0.08, 0);
      carve(egg(ax - 0.55, v + 0.36, n - 0.5, 0.26, 0.17, 0.18), 0.08, 0);
      add(egg(ax - 0.55, v + 0.38, n - 0.35, 0.2, 0.13, 0.11), 1);
      carve(max(disc(x, v + 0.64, 0.64, 0.32), -disc(x, v + 0.42, 0.84, 0.3), 0.33 - n), 0.04, 1);
      add(max(gypsyStar(x + 0.02, v + 0.32, 0.15), abs(n - 0.49) - 0.06), 5);
      add(max(gypsyStar(ax - 0.29, v + 0.54, 0.11), abs(n - 0.42) - 0.07), 3);
    }
    // Hollows in the right side.
    if (x > 0.6) for (const [a, b] of [[-0.3, 0.42], [0.3, 0.72], [0.5, 0.34]]) carve(egg(x - 1.0, y - a, z - b, 0.16, 0.15, 0.17), 0.06, 0);
  }
  // Sweets, cord, skull.
  if (ax > 0.5 && sirenNear(ax - 0.96, x < 0 ? y + 0.42 : y - 0.5, z - 0.55, 0.62)) for (const [a, b, c, r, m] of GYPSY_SWEETS) add(ball(x - a, y - b, z - c, r), m);
  if (sirenNear(x - 0.92, y + 0.16, z - 0.8, 0.6)) add(tube(x, y, z, GYPSY_CORD), 7);
  const sx = (x - 0.8) * 0.86 + (y + 0.8) * 0.5, sy = (y + 0.8) * 0.86 - (x - 0.8) * 0.5, sv = sy * 0.7 + (z - 0.42) * 0.7, sn = (z - 0.42) * 0.7 - sy * 0.7;
  if (sirenNear(sx, sv, sn, 0.45)) {
    add(egg(sx, sv - 0.04, sn, 0.29, 0.25, 0.24), 6);
    melt(box(sx, sv + 0.2, sn - 0.05, 0.15, 0.11, 0.16, 0.06), 0.08, 6);
    carve(egg(abs(sx) - 0.13, sv + 0.01, sn - 0.23, 0.095, 0.1, 0.12), 0.02, 5);
  }
  // The cat, turned a little towards the skull.
  const X = x * gypsyC + (y - 0.24) * gypsyS, Y = (y - 0.24) * gypsyC - x * gypsyS + 0.24, u = Y * C + Z * S - 0.6, w = Z * C - Y * S - 0.22, aX = abs(X);
  if (sirenNear(X, u * 1.2, w * 1.3, 1.05)) {
    const d = egg(X, u, w, 0.88, 0.62, 0.5);
    add(d, 2);
    if (d < 0.35) {
      for (const [a, b, e, f] of GYPSY_FUR) if (sirenNear(X - a, u - b, w - 0.1, 0.24)) melt(limb(X, u, w, a, b, 0.1, e, f, 0.1, 0.12, 0.015), 0.05, 2);
      if (w > 0.1) {
        const e = hypot(aX - 0.42, u - 0.04);
        if (e < 0.5) add(egg(aX - 0.42, u - 0.04, w - 0.44, 0.28, 0.26, 0.1), 3);
        if (e < 0.25) paint(max(coil(aX - 0.42, u - 0.04, 0, 0.26, 2, 0.036, X > 0 ? 0.2 : 0.4), 0.4 - w), 2);
        add(egg(aX - 0.1, u + 0.13, w - 0.5, 0.13, 0.075, 0.07), 2);
        add(egg(X, u + 0.02, w - 0.56, 0.095, 0.07, 0.07), 3);
        add(egg(X, u + 0.25, w - 0.49, 0.14, 0.13, 0.08), 5);
        add(egg(aX - 0.57, u + 0.32, w - 0.34, 0.16, 0.1, 0.09), 4);
        // An orange patch over the right eye, and a stitch beside it.
        add(egg(X - 0.26, u - 0.42, w - 0.35, 0.19, 0.1, 0.08), 9);
        add(egg(X - 0.24, u - 0.43, w - 0.41, 0.09, 0.055, 0.05), 1);
        const c = X - 0.5, g = u - 0.36;
        if (d < 0.05) paint(min(rect(c * 0.8 + g * 0.6, g * 0.8 - c * 0.6, 0.09, 0.02), rect(c * 0.8 + g * 0.6, g * 0.8 - c * 0.6, 0.02, 0.09)), 6);
      }
    }
    add(ball(aX - 0.48, u + 0.54, w - 0.36, 0.13), 2);
    // The ear without the hat.
    const p = (X - 0.69) * 0.8 - (u - 0.37) * 0.6, q = (u - 0.37) * 0.8 + (X - 0.69) * 0.6;
    if (sirenNear(p, q, w - 0.06, 0.28)) {
      add(egg(p, q, w - 0.06, 0.18, 0.24, 0.1), 2);
      if (w > 0.06) add(egg(p, q + 0.01, w - 0.14, 0.12, 0.17, 0.05), 5);
    }
  }
  // The hat sits askew and leans well back: a wide brim, a bent cone, a band with a white buckle.
  const a = X + 0.53, b = u - 0.4, c = w - 0.3;
  if (sirenNear(a, b - 0.2, c, 0.72)) {
    const f = a * 0.94 + b * 0.34, e = b * 0.94 - a * 0.34, k = e * 0.86 + c * 0.5, g = c * 0.86 - e * 0.5;
    add(egg(f, g, k - 0.12 * f * f, 0.48, 0.3, 0.075), 4);
    melt(tube(f, g, k, [0, 0, 0, 0.24, 0.03, 0, 0.25, 0.15, 0.02, 0, 0.36, 0.1, -0.14, 0, 0.43, 0.05]), 0.05, 4);
    add(slab(hypot(f, g) - 0.25, k, 0.06, 0.19, 0.02), 2);
    add(box(f - 0.03, g - 0.22, k - 0.14, 0.12, 0.08, 0.1, 0.02), 6);
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- Obscura: DALE OF THE DEAD ------------------------------------------------------------------------
// A soft pillow of a key with two flat buttons over its back edge, a cross cut in each for dead eyes, and three
// long cuts running down from them.

const DALE_EYES = [[-0.42, 0.55, 0.12], [0.34, 0.5, 0.2]];

model('56331607', 'Obscura', 'DALE OF THE DEAD', 'body eye cross cut', { eye: 'body', cross: 'eye', cut: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.82, 0.3, 0, 0.82), 0);
  if (z > 0.4) {
    // The cuts, none quite straight.
    for (let i = 0; i < 3; i++) carve(max(line(x, y, -0.45 + 0.4 * i, 0.3, -0.5 + 0.385 * i, -0.6 - 0.06 * (i % 2), 0.03), 0.7 - z), 0.03, 3);
    for (const [a, b, t] of DALE_EYES) {
      const p = x - a, q = y - b, r = hypot(p, q);
      if (r > 0.6) continue;
      add(egg(p, q, z - 0.86, 0.38, 0.38, 0.16), 1);
      const c = cos(0.78 + t), s = sin(0.78 + t), u = p * c + q * s, w = q * c - p * s;
      if (z > 0.86) carve(max(min(abs(u + 0.03 * w), abs(w)) - 0.028, r - 0.29), 0.02, 2);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Obscura: CyFurb v1 -------------------------------------------------------------------------------
// A low square key combed all over like fur, with a visor laid across it from edge to edge, two stubby ears behind
// that and a round beak in front.

/** Short strokes of fur that run out over every edge. */
const cyfurbFur = (x, y, z, k, h) => {
  const w = noise(x * 2.4, y * 2.4, z * 2.4, 6), o = abs(x) > abs(y), a = o ? y - 0.4 * abs(x) : x + 0.4 * abs(y), b = o ? x : y;
  const s = sin(a * k + 9 * w + 1.6 * sin(b * 7 + a * 5));
  swell(h * s * (0.15 + 1.3 * noise(x * 5, y * 5, z * 5, 9)) - 0.4 * h);
};

model('65fb79fe', 'Obscura', 'CyFurb v1', 'body visor ear beak slit', { visor: 'body', ear: 'body', beak: 'ear', slit: 'beak' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.88, 0.1, 0, 0.74), 0);
  if (dist() < 0.06) cyfurbFur(x, y, z, 34, 0.034);
  if (z > 0.4) {
    // Ears: rough little pyramids on the back corners, turned a little outwards.
    for (let i = -1; i < 2; i += 2) {
      const p = x - 0.62 * i, q = y - 0.7, h = z - 0.6;
      add(smax(smax(abs(p - 0.15 * i * h) * 0.88 + h * 0.42 - 0.31, abs(q) * 0.9 + h * 0.3 - 0.24, 0.05), -h, 0.04), 2);
    }
    // The visor, not quite flat, its right end pinched twice.
    const e = 0.03 * sin(x * 5 + 1) + 0.02 * sin(x * 11);
    add(box(x, y - 0.27 - 0.3 * e, z - 0.84 - 0.5 * e, 1.0, 0.2, 0.13, 0.06), 1);
    if (material() === 1 && dist() < 0.05) {
      swell(0.03 * (noise(x * 5, y * 7, 1, 5) - 0.5));
      if (x > 0.5) swell(-0.035 * clamp(1 - abs(y - 0.24 + 0.3 * (x - 0.8)) / 0.04) * smooth(0.62, 0.8, x));
    }
    // The beak, open by a crack.
    const r = hypot(x - 0.17, y + 0.4, z - 0.84);
    add(r - 0.36, 3);
    if (z > 0.7) carve(max(abs((y + 0.4) * C + (z - 0.84) * S - 0.06 + 0.12 * (x - 0.17)) - 0.036, 0.26 - r, r - 0.38), 0.03, 4);
  }
  return dist();
}, { step: 0.65 });

// --- Obscura: Oddbody ---------------------------------------------------------------------------------
// The same fur on a rounder key. Three wet eyes, no two alike, sit deep in folds of lid along the back; below them
// a ball of a beak, open by a crack.

const ODDBODY_EYES = [[-0.42, 0.34, 0.22, 0.25, 0.1], [0.1, 0.52, 0.16, 0.29, 0.04], [0.55, 0.28, 0.17, 0.3, 0.12]];

model('9f3b5aba', 'Obscura', 'Oddbody', 'body eye lid beak slit', { eye: 'body', lid: 'body', beak: 'eye', slit: 'beak' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.88, 0.17, 0, 0.8), 0);
  let near = 9;
  if (z > 0.5) for (const [a, b, p, q, t] of ODDBODY_EYES) near = min(near, disc(x - a - t * (y - b), y - b, p, q));
  if (dist() < 0.06) cyfurbFur(x, y, z, 32, 0.032 * smooth(0.1, 0.24, near));
  if (z > 0.5) {
    for (const [a, b, p, q, t] of ODDBODY_EYES) {
      const u = x - a - t * (y - b), w = y - b, d = disc(u, w, p, q);
      if (d > 0.34) continue;
      // A swollen lid all round, and two bags hanging under it.
      melt(hypot(d - 0.06, z - 0.79) - 0.075, 0.04, 2);
      if (w < 0.05) melt(hypot(disc(u, w + 0.09, p + 0.04, q + 0.03) - 0.065, z - 0.75) - 0.075, 0.03, 2);
      carve(egg(u, w, z - 0.92, p, q, 0.22), 0.03, 2);
      add(egg(u, w, z - 0.72, p * 1.04, q * 1.04, 0.14), 1);
    }
    const r = hypot(x + 0.06, y + 0.43, z - 0.88);
    add(r - 0.33, 3);
    if (z > 0.7) carve(max(abs((y + 0.43) * C + (z - 0.88) * S - 0.05 + 0.16 * (x + 0.06)) - 0.034, 0.23 - r, r - 0.35), 0.03, 4);
  }
  return dist();
}, { step: 0.65 });

// --- Obscura: TriFurb v1 ------------------------------------------------------------------------------
// The first one: a square key of combed fur, three beads in a row with the big one in the middle, and right
// under them two fat lips that gape at one corner.

const TRIFURB_ONE = [[-0.68, 0.36, 0.23], [-0.18, 0.37, 0.37], [0.38, 0.41, 0.24]];

model('bcb7bce0', 'Obscura', 'TriFurb v1', 'body bead lip gap', { bead: 'body', lip: 'bead', gap: 'lip' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.88, 0.13, 0, 0.74), 0);
  if (dist() < 0.06) cyfurbFur(x, y, z, 38, 0.034);
  if (z > 0.3) {
    for (const [a, b, r] of TRIFURB_ONE) {
      carve(ball(x - a, y - b, z - 0.92, r + 0.03), 0.06, 0);
      add(ball(x - a, y - b, z - 0.88, r), 1);
    }
    // The upper lip sags in the middle and stops short of the lower one on the right.
    const p = x + 0.1, r = min(egg(p + 0.02, y + 0.28 - 0.1 * p * p, z - 0.86, 0.5, 0.31, 0.34), egg(p - 0.05, y + 0.7, z - 0.76, 0.44, 0.27, 0.32));
    add(r, 2);
    if (z > 0.5) carve(max(abs((y + 0.44) * C + (z - 0.82) * S - 0.06 - 0.06 * p + 0.16 * p * p) - 0.03 - 0.06 * smooth(0.1, 0.5, p), -0.18 - r, r - 0.03), 0.04, 3);
  }
  return dist();
}, { step: 0.65 });

// --- Nightcaps: Wormface ------------------------------------------------------------------------------
// A face laid down in rings, like ripples or the lines on a map: two terraced mounds for eyes, a lower one for the
// mouth, and ridge after ridge running round the sides.

const WORMFACE_RINGS = [[-0.42, 0.4, 0.38, 0.17], [0.38, 0.42, 0.46, 0.24], [0.0, -0.34, 0.42, 0.07]];

model('dd0d5c4a', 'Nightcaps', 'Wormface', 'body ring', { ring: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.16, -0.03, 0.98), 0);
  if (dist() < 0.12) {
    // Ridges round the skirt, never level.
    const t = smooth(0.95, 0.8, z);
    if (t > 0) swell(0.032 * t * sin(z * 42 + 3.5 * noise(x * 2, y * 2, z, 3) + 1.4 * sin(3 * x + y)));
    if (z > 0.6) {
      let near = 9;
      for (const [a, b, r, h] of WORMFACE_RINGS) {
        const d = hypot(x - a, (y - b) * 1.05) + 0.012 * sin(3 * atan2(y - b, x - a) + a * 9);
        near = min(near, d - r);
        // Each mound climbs in steps to a flat round top.
        const s = clamp((r - d) / (r - 0.16)) * 3, f = floor(s);
        melt((z - 0.94 - h * (f + smooth(0.55, 1, s - f)) / 3) * 0.6 + 2 * max(0, d - r), 0.03, 1);
      }
      if (near > 0) swell(0.024 * sin(near * 44) * clamp(near * 12));
    }
  }
  return dist();
}, { step: 0.5 });

// --- Nightcaps: Collaboration Casts -------------------------------------------------------------------
// Three sculpts by friends, cast in this maker's colors. Schrodinger: a cat over the edge of its box, fur and a raised
// paw on the left, bare skull on the right. The Nuther Skull. And the Lettuce Rancher, a horned devil in glasses.

const castsCat = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const L = x < 0, m = L ? 1 : 7;
  begin();
  add(wedge(x, y, z, 0.9, 0.1, 0.94, 0.3, 0.08), 0);
  // The box is open in front: a hollow under the chin, a wall round it.
  carve(box(x - 0.1, v + 0.4, n - 0.4, 0.72, 0.24, 0.4, 0.08), 0.04, 4);
  pointEar(ax, y, z, 0.56, 0.46, 1.06, 0.36, 0.64, 0.2, m, L ? 2 : 7);
  add(smax(wedge(x * (L ? 1.05 : 1.14), y, z, 0.88, 0.32, 1.12, 0.46, 0.32), (L ? -0.32 : -0.26) - v, 0.1), m);
  // The wall of the box stands clear of the skull.
  if (x > 0.6) add(max(wedge(x, y, z, 0.92, 0.08, 1.12, 0.36, 0.06), 0.84 - x), 0);
  if (n > -0.2) {
    if (L) {
      add(smax(hypot(x + 0.44, v - 0.14) - 0.14, abs(n - 0.42) - 0.09, 0.04), 3);
      // The cheek hangs lowest by the middle.
      melt(egg(x + 0.17, v + 0.2, n - 0.4, 0.2, 0.2, 0.13), 0.06, 1);
      // The paw is as big as the cheek; four toes curl under.
      const p = x + 0.73, q = v + 0.34;
      add(egg(p, q, n - 0.36, 0.31, 0.32, 0.32), 5);
      for (let i = 0; i < 4; i++) {
        const t = -2.5 + 0.62 * i;
        add(egg(p - 0.24 * cos(t), q - 0.25 * sin(t), n - 0.5, 0.085, 0.09, 0.1), 5);
      }
    } else {
      // A socket with a rolled rim, one nostril, the teeth.
      melt(hypot(hypot(x - 0.37, v - 0.13) - 0.2, n - 0.44) - 0.035, 0.05, 12);
      carve(ball(x - 0.37, v - 0.13, n - 0.56, 0.2), 0.03, 8);
      carve(egg(x - 0.07, v + 0.1, n - 0.5, 0.04, 0.065, 0.09), 0.02, 8);
      add(egg(every(x - 0.28, 4, 0.145), v + 0.33 + 0.03 * sin(x * 21), n - 0.5 + 0.1 * x, 0.076, 0.12, 0.1), 6);
      // A paw of bone, two knuckles side by side.
      add(limb(x, v, n, 0.78, -0.16, 0.3, 0.76, -0.44, 0.42, 0.13), 7);
      add(min(ball(x - 0.62, v + 0.49, n - 0.42, 0.155), ball(x - 0.9, v + 0.47, n - 0.36, 0.155)), 12);
    }
  }
  if (ax < 0.03 && v > -0.3 && dist() < 0.05) swell(-0.035 * clamp(1 - ax / 0.022));
  return dist();
};

const castsCrack = (x, v) => min(line(x, v, -0.44, 0.92, -0.3, 0.62, 0.026), line(x, v, -0.3, 0.62, -0.1, 0.4, 0.03), line(x, v, -0.3, 0.62, -0.02, 0.7, 0.022), line(x, v, -0.3, 0.62, -0.6, 0.54, 0.022), line(x, v, -0.1, 0.4, 0.0, 0.28, 0.018));
const CASTC = cos(1), CASTS = sin(1);

const castsSkull = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * CASTC + Z * CASTS, n = Z * CASTC - y * CASTS;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.36, 0, 1.62), n - 0.56, 0.36), 0);
  if (n > 0) {
    melt(egg(x, v - 0.5, n - 0.2, 0.86, 0.5, 0.5), 0.16, 0);
    carve(egg(ax - 1.02, v - 0.2, n - 0.4, 0.12, 0.2, 0.3), 0.16, 0);
    melt(tube(ax, v, n, [0.1, 0.2, 0.6, 0.08, 0.44, 0.46, 0.57, 0.09, 0.8, 0.28, 0.44, 0.09, 0.86, 0.02, 0.38, 0.09]), 0.12, 12);
    carve(egg(ax - 0.76, v + 0.58, n - 0.62, 0.13, 0.24, 0.26), 0.1, 8);
    melt(tube(ax, v, n, [0.36, -0.3, 0.58, 0.09, 0.62, -0.25, 0.6, 0.11, 0.88, -0.18, 0.42, 0.13, 0.96, -0.06, 0.1, 0.1]), 0.1, 12);
    melt(egg(x, v + 0.62, n - 0.46, 0.62, 0.4, 0.32), 0.1, 0);
    // The jaw, a heavy bar that bows up in the middle.
    melt(limb(ax, v, n, 0, -0.93, 0.62, 0.66, -0.98, 0.44, 0.11, 0.13), 0.06, 12);
    const p = (ax - 0.42) * 0.99 - (v - 0.13) * 0.12, q = (v - 0.13) * 0.99 + (ax - 0.42) * 0.12;
    carve(egg(p, q, n - 0.74, 0.355, 0.295, 0.42), 0.06, 8);
    const h = poly(ax, v, [0, 0.02, 0.08, -0.1, 0.16, -0.34, 0.06, -0.39, 0, -0.32]);
    paint(max(h - 0.05, 0.4 - n), 12);
    carve(max(h, 0.46 - n), 0.03, 8);
    const arc = n - 0.78 + 0.5 * x * x, row = v + 0.66 - 0.24 * x * x;
    add(box(every(x, 8, 0.145), row, arc, 0.066, 0.11, 0.1, 0.05), 6);
    add(box(every(x, 8, 0.135), row + 0.225, arc + 0.03, 0.06, 0.075, 0.09, 0.045), 6);
    if (v > 0.2) sink(castsCrack(x, v), 0.04, 8, 0.02);
  }
  return dist();
};

const castsMouth = [0, 0.14, 0.2, 0.18, 0.36, 0.16, 0.4, 0.04, 0.27, -0.2, 0.13, -0.36, 0, -0.38];
const castsFingers = [0, 1, 2, 3].map((i) => [0.24 + i * 0.13, -0.42 - i * 0.02, 0.46 - i * 0.02, 0.07, 0.3 + i * 0.13, -0.64 - i * 0.02, 0.46 - i * 0.03, 0.075, 0.42 + i * 0.12, -0.82, 0.32 - i * 0.02, 0.07]);

const castsDevil = (X, y, z) => {
  const x = X / 1.07, ax = abs(x), Z = z - 0.6, v = (y * C + Z * S) / 1.07, n = Z * C - y * S;
  begin();
  add(wedge(X, y, z, 0.9, 0.12, 1.06, 0.1, 0.16), 0);
  if (dist() < 0.05) swell(0.03 * noise(x * 11, v * 11, n * 11, 8));
  if (n > -0.35) {
    melt(egg(x, v - 0.42, n - 0.02, 0.86, 0.62, 0.36), 0.05, 1);
    melt(egg(x, v + 0.12, n - 0.08, 0.6, 0.6, 0.34), 0.08, 1);
    // Horns like whipped cream: three turns, each smaller than the last.
    for (let i = 0; i < 4; i++) add(egg(ax - 0.33 - 0.012 * i, v - 0.9 - 0.085 * i, n - 0.2 - 0.07 * i, 0.17 - 0.036 * i, 0.075, 0.15 - 0.03 * i), 9);
    if (n > 0) {
      // Two leaves of an ear at each temple.
      if (ax > 0.5) melt(min(tube(ax, v, n, [0.68, 0.72, 0.2, 0.06, 0.78, 0.5, 0.24, 0.07, 0.68, 0.34, 0.3, 0.06]), tube(ax, v, n, [0.72, 0.28, 0.24, 0.07, 0.9, 0.2, 0.14, 0.07, 0.94, 0.02, 0.08, 0.05])), 0.03, 12);
      // Heavy brows, and bags that hang round under the glasses to the cheeks.
      melt(tube(ax, v, n, [0.08, 0.6, 0.42, 0.06, 0.34, 0.8, 0.38, 0.08, 0.62, 0.7, 0.26, 0.06]), 0.04, 1);
      melt(tube(ax, v, n, [0.1, 0.32, 0.44, 0.06, 0.34, 0.24, 0.44, 0.07, 0.6, 0.34, 0.32, 0.06]), 0.03, 12);
      melt(tube(ax, v, n, [0.44, 0.16, 0.38, 0.06, 0.52, 0.0, 0.36, 0.07, 0.36, -0.28, 0.38, 0.06]), 0.05, 1);
      // A mouth that runs to a point at the chin, two long fangs and a tongue in it.
      const o = poly(ax, v, castsMouth) - 0.02;
      melt(hypot(max(o, 0), n - 0.4 + 0.3 * x * x) - 0.075, 0.04, 1);
      carve(max(o, 0.14 - n), 0.03, 4);
      add(egg(x, v + 0.2, n - 0.2, 0.13, 0.15, 0.12), 1);
      add(limb(ax, v, n, 0.2, 0.12, 0.4, 0.16, -0.16, 0.44, 0.1, 0.02), 10);
      // Nose.
      melt(limb(x, v, n, 0, 0.5, 0.4, 0, 0.24, 0.6, 0.07, 0.1), 0.04, 12);
      // Glasses: lenses with a light across them.
      const p = (ax - 0.36) * 0.97 + (v - 0.52) * 0.24, q = (v - 0.52) * 0.97 - (ax - 0.36) * 0.24, r = disc(p, q, 0.19, 0.135);
      add(smax(r, abs(n - 0.4) - 0.09, 0.03), 7);
      add(hypot(r - 0.035, n - 0.45) - 0.066, 11);
      add(limb(ax, v, n, 0, 0.52, 0.52, 0.15, 0.52, 0.46, 0.05), 11);
      // One hand at the left edge; the other holds the cup, and smoke rolls out of it.
      if (x < -0.5) for (let i = 0; i < 4; i++) add(limb(x, v, n, -0.72, -0.06 - 0.13 * i, 0.32, -0.92, -0.12 - 0.15 * i, 0.16, 0.075), 13);
      if (x > 0.05 && v < 0.25) {
        const c = hypot(x - 0.62, v + 0.22);
        add(smax(c - 0.19, abs(n - 0.34) - 0.14, 0.04), 1);
        carve(egg(x - 0.62, v + 0.22, n - 0.52, 0.13, 0.13, 0.14), 0.02, 4);
        for (let i = 0; i < 4; i++) add(tube(x, v, n, castsFingers[i]), 5);
        add(tube(x, v, n, [0.42, -0.1, 0.5, 0.075, 0.6, 0.02, 0.5, 0.075, 0.78, -0.1, 0.46, 0.07, 0.8, -0.34, 0.42, 0.065, 0.92, -0.42, 0.3, 0.07]), 10);
        add(ring(x - 0.98, v + 0.28, n - 0.16, 0.1, 0.065), 10);
        add(ring(x - 0.94, v + 0.58, n - 0.2, 0.11, 0.07), 10);
      }
      add(egg(x + 0.2, v + 0.66, n - 0.28, 0.2, 0.2, 0.13), 11);
      carve(egg(x + 0.2, v + 0.66, n - 0.42, 0.12, 0.12, 0.1), 0.03, 4);
      add(ball(x + 0.2, v + 0.66, n - 0.33, 0.06), 11);
    }
  }
  return dist();
};

model('948560fe', 'Nightcaps', 'Collaboration Casts', 'body fur ear eye mouth paw tooth bone hole horn smoke frame ridge hand', {
  fur: 'body', ear: 'fur', mouth: 'body', paw: 'fur', tooth: 'bone', bone: 'body', hole: 'bone', horn: 'bone', smoke: 'horn', frame: 'body', ridge: 'bone', hand: 'paw',
}, castsCat, { step: 0.66, defaults: { eye: '#f1efec' }, shapes: {
  skull: { map: castsSkull, of: (name) => name.startsWith('Kobayashi Oxide Nutherskull') },
  devil: { map: castsDevil, of: (name) => name.includes('Lettuce Rancher') },
} });

// --- Nightcaps: Rangoon -------------------------------------------------------------------------------
// A crab rangoon: a square of dough gathered up from its four sides, so that its corners stand out as folded fins
// round one twist in the middle.

const rangoonFin = [0, 0, 1.16, 0, 1.3, 0.25, 1.4, 0.7, 1.41, 1.2, 1.32, 1.33, 1.0, 1.17, 0.5, 0.97, 0, 0.88];

model('42364da0', 'Nightcaps', 'Rangoon', 'body seam', { seam: 'body' }, (x, y, z) => {
  const r = hypot(x, y), t = PI / 4 + 1.1 * Math.exp(-r * r * 14), c = cos(t), s = sin(t);
  let p = abs(x * c + y * s), q = abs(y * c - x * s);
  if (q > p) [p, q] = [q, p];
  begin();
  // The pouch: straight at the foot, round above it, drawn in to the middle.
  const w = z < 0.3 ? 0.95 + 0.25 * z : 1.025 - 1.6 * (z - 0.3) ** 2;
  const a = max(abs(x), abs(y)), b = min(abs(x), abs(y)) / (a + 0.01);
  add(max((square(x, y) - w * (1 + 0.07 * (1 - b * b))) * 0.62, z - 1), 0);
  // The fins stand on its corners, thin along the top.
  const h = max(0, 1.2 - z + 0.1 * p);
  melt(smax(smax((q - 0.1 - 0.22 * h * h) * 0.86, poly(p, z, rangoonFin), 0.09), a - 0.92 - 0.28 * z, 0.08), 0.3, 0);
  if (z > 0.8) {
    carve(egg(x, y, z - 1.08, 0.13, 0.13, 0.13), 0.1, 0);
    // Two layers of dough meet along the top of each fin.
    if (p > 0.3 && dist() < 0.05) { const g = clamp(1 - q / 0.03); swell(-0.045 * g); if (g > 0.3 && z > 0.86 + 0.28 * p) paint(-1, 1); }
  }
  return max(dist(), -z);
}, { step: 0.55 });

// --- Nightcaps: Miscellaneous Sculpts -----------------------------------------------------------------
// Three one-offs. An old underbiter with two stubs of tusk, looking out of the mouth of a scaly hood that has eyes of
// its own. The Puppet Master, a scowling lump covered in patches. And a horned beast behind its own raised fist, a drum
// at its side.

const MISC_PORES = [[0.5, -0.44], [0.61, -0.52], [0.44, -0.57], [0.18, -0.68]];

const miscHood = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, r = hypot(x, v - 0.02);
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.12, 0.05, 0.14), 0);
  if (dist() < 0.05) { const o = ax > abs(y) ? y : x; swell(0.2 * scales(o, z, 0.3, 0.2) - 0.17); }
  if (n > -0.5) {
    // The hood: a dome behind, a thick lip in an arch round the face, gills inside the lip.
    melt(egg(x, v - 0.2, n + 0.06, 0.96, 0.9, 0.5), 0.1, 3);
    const a = smooth(-0.62, 0.1, v);
    melt(max(hypot(r - 0.88, n - 0.34) - 0.05 - 0.13 * a, -0.6 - v), 0.1, 3);
    carve(max(r - 0.78, 0.12 - n), 0.03, 4);
    if (material() === 4 && dist() < 0.05) swell(0.045 * sin(atan2(x, v - 0.02) * 26));
    add(egg((ax - 0.46) * 0.86 + (v - 1.0) * 0.5, (v - 1.0) * 0.86 - (ax - 0.46) * 0.5, n - 0.26, 0.3, 0.13, 0.18), 2);
  }
  if (n > 0) {
    // The face, sunk under its brow, two slits for a nose.
    add(egg(x, v - 0.08, n - 0.16, 0.6, 0.54, 0.36), 1);
    melt(tube(ax, v, n, [0, 0.3, 0.52, 0.08, 0.26, 0.38, 0.47, 0.08, 0.5, 0.24, 0.32, 0.07]), 0.06, 1);
    carve(egg(ax - 0.28, v - 0.18, n - 0.56, 0.2, 0.14, 0.16), 0.03, 6);
    add(egg(ax - 0.28, v - 0.18, n - 0.42, 0.19, 0.14, 0.14), 2);
    melt(egg(x, v - 0.04, n - 0.5, 0.13, 0.17, 0.12), 0.05, 1);
    carve(limb(ax, v, n, 0.045, 0.1, 0.64, 0.06, -0.02, 0.64, 0.028), 0.02, 6);
    if (v > 0.32 && material() === 1 && dist() < 0.04) swell(0.014 * sin(v * 46 + 2 * sin(x * 7)));
    // The jaw: as wide as the key, pushed far out, its lip drawn up in pleats.
    const w = v + 0.5, p = 0.06 * ax * ax;
    add(smax(box(x, w, n - 0.36, 0.76, 0.37, 0.52, 0.2), n - 0.88 + 0.35 * ax * ax + 0.5 * max(0, -w - 0.1), 0.1), 1);
    if (material() === 1 && dist() < 0.05 && v < -0.05) {
      swell(0.026 * sin(x * 26 + 2 * sin(x * 5)) * smooth(-0.42, -0.16, v + p));
      swell(-0.04 * clamp(1 - ax / 0.035));
      if (n > 0.3) for (const [a, b] of MISC_PORES) if (hypot(ax - a, v - b) < 0.034) swell(-0.05);
    }
    add(limb(ax, v, n, 0.38, -0.2, 0.66, 0.4, 0.0, 0.76, 0.09, 0.08), 5);
  }
  return max(dist(), -z);
};

const MISC_PATCHES = [[-0.8, -0.18, 0.13, 0.19], [-0.86, 0.34, 0.1, 0.14], [-0.68, -0.66, 0.13, 0.11], [-0.3, -0.7, 0.16, 0.09], [0.24, -0.74, 0.17, 0.08], [0.72, -0.6, 0.12, 0.14], [0.86, 0.02, 0.09, 0.17], [-0.36, 0.88, 0.16, 0.08], [0.4, 0.9, 0.14, 0.08]];

const miscPuppet = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, R = x > 0 ? 1 : 0;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.2, 0, 1.3), n - 0.42, 0.24), 0);
  // Combed clay round the sides, thick scales over the crown.
  if (n < 0.3 && dist() < 0.05) swell(0.012 * sin((ax > abs(y) ? y : x) * 34 + 9 * noise(x * 3, y * 3, z * 3, 5)));
  if (n > 0) {
    if (v > 0.6 && dist() < 0.05) swell(0.045 * noise(x * 5, v * 6, 2, 8));
    for (const [a, b, p, q] of MISC_PATCHES) if (abs(x - a) < 0.3 && abs(v - b) < 0.3) { const d = disc(x - a, v - b, p, q); raise(d, 0.05, 7); raise(abs(d + 0.02) - 0.025, 0.03, 7); }
    // Round eyes in heavy rims; the right one is half shut.
    const e = hypot(ax - 0.45, v - 0.26);
    carve(ball(ax - 0.45, v - 0.26, n - 0.56, 0.3), 0.05, 6);
    add(ball(ax - 0.45, v - 0.26, n - 0.4, 0.235), 2);
    add(hypot(e - 0.295, n - 0.44) - 0.045, 1);
    // Brows that dive to the nose.
    const b = 0.12 * R;
    melt(tube(ax, v, n, [0.05, 0.36 - 0.5 * b, 0.62, 0.08, 0.36, 0.58 - b, 0.6, 0.075, 0.8, 0.72 - b, 0.42, 0.07]), 0.05, 1);
    // A stub of a nose with two holes in it.
    melt(egg(x, v - 0.1, n - 0.5, 0.17, 0.18, 0.15), 0.08, 1);
    carve(ball(ax - 0.075, v - 0.1, n - 0.66, 0.065), 0.01, 6);
    // The mouth turned right down over a great round chin.
    melt(egg(x, v + 0.36, n - 0.36, 0.6, 0.3, 0.3), 0.08, 1);
    const m = v + 0.12 + 0.62 * ax * ax;
    melt(max(hypot(m - 0.07, n - 0.56 + 0.4 * ax * ax) - 0.075, ax - 0.62), 0.04, 1);
    melt(max(hypot(m + 0.1, n - 0.6 + 0.4 * ax * ax) - 0.085, ax - 0.56), 0.04, 1);
    carve(max(abs(m) - 0.02, 0.4 - n, ax - 0.62), 0.03, 6);
    // One square peg by the corner of it.
    add(box((x + 0.36) * 0.86 + (v + 0.03) * 0.5, (v + 0.03) * 0.86 - (x + 0.36) * 0.5, n - 0.56, 0.085, 0.075, 0.14, 0.02), 5);
  }
  return max(dist(), -z);
};

const miscBeast = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.0, 0.2, 0.16), 0);
  // A ribbed crest over the brow and a plain spike behind it.
  add(limb(x, y, z, 0.12, 0.62, 1.1, 0.16, 0.8, 1.62, 0.16, 0.05), 5);
  if (n > -0.3) {
    melt(egg(x, v - 0.34, n - 0.14, 0.9, 0.5, 0.46), 0.08, 1);
    const f = limb(x, v, n, 0, 0.62, 0.42, -0.04, 1.14, 0.5, 0.27, 0.04);
    add(f, 5);
    if (material() === 5 && dist() < 0.05 && x > -0.06) swell(0.025 * sin(x * 60 + v * 14));
  }
  if (n > 0 && v > -0.25) {
    for (let i = 0; i < 3; i++) melt(ball(ax - 0.36 - 0.17 * i, v - 0.6 + 0.05 * i, n - 0.46 + 0.1 * i, 0.1), 0.03, 1);
    // Eyes in long slots that run back along the head, a ridge above and one below.
    carve(egg(ax - 0.52, v - 0.27, n - 0.6, 0.38, 0.12, 0.26), 0.04, 6);
    add(ball(ax - 0.34, v - 0.26, n - 0.5, 0.135), 2);
    melt(tube(ax, v, n, [0.08, 0.32, 0.72, 0.09, 0.36, 0.42, 0.62, 0.09, 0.72, 0.4, 0.42, 0.09, 0.94, 0.26, 0.2, 0.09]), 0.05, 1);
    melt(tube(ax, v, n, [0.12, 0.06, 0.72, 0.1, 0.4, 0.09, 0.62, 0.08, 0.74, 0.13, 0.42, 0.09, 0.94, 0.2, 0.2, 0.09]), 0.05, 1);
    // A lumpy snout over a dark mouth.
    melt(egg(x, v - 0.14, n - 0.76, 0.19, 0.2, 0.15), 0.06, 1);
    melt(min(ball(ax - 0.1, v - 0.27, n - 0.84, 0.085), ball(ax - 0.13, v - 0.03, n - 0.8, 0.1)), 0.03, 1);
  }
  if (n > 0 && v < 0.15) {
    carve(egg(x, v + 0.15, n - 0.56, 0.66, 0.11, 0.34), 0.04, 6);
    // An arm across the body, the fist up at the left.
    melt(limb(x, v, n, 0.4, -0.46, 0.42, -0.4, -0.42, 0.46, 0.18, 0.17), 0.06, 1);
    add(egg(x + 0.62, v + 0.42, n - 0.52, 0.33, 0.28, 0.26), 1);
    for (let i = 0; i < 3; i++) melt(tube(x, v, n, [-0.84 + 0.21 * i, -0.17 + 0.03 * i, 0.58, 0.12, -0.82 + 0.2 * i, -0.38, 0.77, 0.12, -0.78 + 0.17 * i, -0.64, 0.62, 0.1]), 0.025, 1);
    // A foot under it all, three claws and a cuff of fur.
    melt(egg(x - 0.4, v + 0.72, n - 0.42, 0.24, 0.13, 0.16), 0.04, 1);
    for (let i = 0; i < 3; i++) add(limb(x, v, n, 0.26 + 0.14 * i, -0.78, 0.54, 0.24 + 0.15 * i, -0.96, 0.56, 0.085, 0.05), 5);
  }
  // The drum on its right side, turned half to the front, pleated round the rim.
  const p = x - 0.84, q = n - 0.24, d = p * 0.72 + q * 0.7, s = p * 0.7 - q * 0.72, o = v + 0.34, r = hypot(s, o);
  if (r < 0.7) {
    add(smax(r - 0.42 - 0.02 * sin(atan2(o, s) * 22), abs(d) - 0.16, 0.06), 1);
    add(smax(r - 0.29, abs(d) - 0.24, 0.05), 7);
    carve(max(abs(r - 0.315) - 0.02, 0.1 - d), 0.02, 6);
  }
  return max(dist(), -z);
};

model('aaa78ea8', 'Nightcaps', 'Miscellaneous Sculpts', 'body skin eye hood gill tusk hollow patch', {
  skin: 'body', eye: 'skin', hood: 'body', gill: 'hood', tusk: 'skin', hollow: 'body', patch: 'skin',
}, miscHood, { step: 0.6, shapes: {
  puppet: { map: miscPuppet, of: (name) => name === 'Puppet Master Prototype' },
  beast: { map: miscBeast, of: (name) => name === 'Unnamed 2' },
} });

// --- KeyForge: Miscellaneous --------------------------------------------------------------------------
// Four sculpts out of the workshop. A helmet with horns over a beard cut like planks, lying flat on a plain key; a
// bare skull without a jaw; a little lizard breaking out of its egg on a heap of stones; and a grinning hannya.

const FORGEC = cos(0.42), FORGES = sin(0.42);
const forgeBeard = [-0.7, 0.16, -0.76, -0.2, -0.8, -0.56, -0.52, -0.74, -0.06, -0.93, 0.5, -0.76, 0.8, -0.6, 0.74, -0.2, 0.7, 0.16];

const forgeHelmet = (x, y, z) => {
  const ax = abs(x), Z = z - 0.92, v = y * FORGEC + Z * FORGES, n = Z * FORGEC - y * FORGES;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.06, 0, 1.4), n - 0.06, 0.05), 0);
  if (n < -0.05) return dist();
  // The beard: planks that fan out from the nose, a shorter row lying over a longer one.
  const a = atan2(x, 0.3 - v), g = abs(a / 0.27 - round(a / 0.27)) * 0.27, r = hypot(x, v - 0.3);
  add(smax(poly(x, v, forgeBeard), n - 0.15 - 0.04 * smooth(0.1, 0.7, ax), 0.03), 1);
  if (v < 0.12 && material() === 1 && dist() < 0.05) swell(-0.06 * clamp(1 - g * r / 0.03));
  const t = poly(ax, v, [0, 0.1, 0.18, 0.04, 0.5, -0.34, 0.4, -0.52, 0.16, -0.44, 0, -0.6]);
  add(smax(t, n - 0.24, 0.03), 1);
  if (t < 0.02 && v < 0 && material() === 1 && dist() < 0.05) swell(-0.05 * clamp(1 - abs(g * r) / 0.026));
  // Cheek straps and the long wedge of a nose guard.
  add(smax(poly(ax, v, [0.12, 0.06, 0.12, -0.04, 0.74, 0.04, 0.74, 0.22]), n - 0.22, 0.03), 1);
  if (n > 0.1) carve(max(line(ax, v, 0.16, 0.0, 0.8, 0.12, 0.02), 0.16 - n), 0.02, 1);
  carve(max(poly(ax, v, [0.1, 0.12, 0.6, 0.24, 0.58, 0.34, 0.1, 0.34]), 0.06 - n), 0.02, 2);
  add(smax(poly(ax, v, [0, 0.4, 0.07, 0.4, 0.17, -0.1, 0, -0.24]), n - 0.4 + 0.7 * ax + 0.1 * v, 0.03), 1);
  // The helmet, its brow band and the strap over the top, all riveted.
  add(max(egg(x, v - 0.36, n - 0.02, 0.62, 0.56, 0.36), 0.34 - v), 1);
  add(smax(abs(x) - 0.1, max(egg(x, v - 0.36, n - 0.02, 0.8, 0.6, 0.42), 0.34 - v), 0.03), 1);
  add(smax(max(ax - 0.72, abs(v - 0.37) - 0.075), n - 0.42 + 0.34 * x * x, 0.04), 1);
  if (n > 0.1) add(min(ball(every(x, 6, 0.24), v - 0.37, n - 0.43 + 0.34 * x * x, 0.035), ball(x, every(v - 0.66, 2, 0.2), n - 0.4 + 0.5 * (v - 0.5) ** 2, 0.035)), 1);
  // Horns, out over the corners.
  add(tube(ax, v, n, [0.5, 0.56, 0.18, 0.15, 0.68, 0.68, 0.26, 0.12, 0.78, 0.86, 0.32, 0.07, 0.78, 0.98, 0.35, 0.02]), 4);
  return dist();
};

const forgeSkull = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.72, 0.18, 0, 1.0), 0);
  if (n < -0.2) return dist();
  add(egg(x, v - 0.61, n - 0.24, 0.65, 0.45, 0.46), 1);
  melt(egg(x, v - 0.3, n - 0.36, 0.52, 0.4, 0.34), 0.12, 1);
  // Brow, cheekbones that flare out to the sides, the block of the upper jaw.
  melt(tube(ax, v, n, [0, 0.46, 0.68, 0.08, 0.3, 0.56, 0.62, 0.09, 0.58, 0.44, 0.42, 0.08]), 0.08, 1);
  melt(tube(ax, v, n, [0.24, 0.04, 0.62, 0.1, 0.5, 0.12, 0.54, 0.11, 0.68, 0.26, 0.34, 0.09]), 0.07, 1);
  melt(smax(box(x, v + 0.12, n - 0.5, 0.36, 0.24, 0.26, 0.08), n - 0.76 + 0.8 * x * x, 0.06), 0.06, 1);
  // Hollows with corners to them.
  const p = ax - 0.32, q = v - 0.31 - 0.12 * p;
  carve(smax(rect(p, q, 0.19, 0.135, 0.07), 0.4 - n, 0.04), 0.05, 2);
  carve(max(poly(ax, v, [0, 0.16, 0.06, 0.16, 0.13, -0.02, 0.05, 0.02, 0, 0.08]) - 0.01, 0.52 - n), 0.02, 2);
  carve(max(line(every(x, 5, 0.135), v, 0, -0.32, 0, -0.14, 0.024), 0.5 - n), 0.02, 2);
  return dist();
};

const forgeEgg = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.56, 0.22, 0, 0.92), 0);
  if (dist() < 0.08 && z < 1.05) {
    // Stones: the nearest middle wins, with a crack where two are as near.
    let a = 9, b = 9;
    const u = abs(x) > abs(y) ? [y, x > 0 ? 3 : 7] : [x, y > 0 ? 5 : 1], k = z > 0.86 ? [x, 9] : u, w = z > 0.86 ? y : z;
    for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) {
      const e = floor(w / 0.36) + j, g = (e & 1) * 0.5, c = floor(k[0] / 0.46 - g) + i;
      const h = hypot(k[0] - 0.46 * (c + g + 0.1 + 0.8 * noise(c * 3.7, e * 5.1, k[1], 3)), w - 0.36 * (e + 0.1 + 0.8 * noise(c * 5.3, e * 2.9, k[1], 8)));
      if (h < a) { b = a; a = h; } else if (h < b) b = h;
    }
    swell(0.036 * smooth(0, 0.13, b - a) - 0.036);
  }
  if (z < 0.4) return dist();
  // The egg, broken open high up on one side.
  const f = -0.9 * x - 0.44 * y, s = 0.44 * x - 0.9 * y, as = abs(s);
  add(egg(x - 0.08, y - 0.08, z - 1.2, 0.64, 0.64, 0.92), 1);
  if (z > 0.8) {
    const t = atan2(s, z - 1.46), j = 0.05 * sin(t * 7) + 0.035 * sin(t * 13);
    carve(egg(f - 0.6, s - 0.08, z - 1.46, 0.5, 0.5 + j, 0.48 + j), 0.02, 2);
    // Neck, a flat head with a blunt snout, the lower jaw a little wider than the upper.
    add(limb(f, s, z, 0.1, 0, 1.2, 0.4, 0, 1.6, 0.24, 0.22), 3);
    const lower = min(egg(f - 0.5, s, z - 1.56, 0.34, 0.33, 0.12), egg(f - 0.82, s, z - 1.55, 0.3, 0.25, 0.1));
    add(lower, 3);
    add(smax(smin(egg(f - 0.48, s, z - 1.72, 0.34, 0.29, 0.22), egg(f - 0.82, s, z - 1.66, 0.29, 0.2, 0.16), 0.14), 1.635 - z, 0.03), 3);
    if (f > 0.42) paint(max(abs(z - 1.63) - 0.035, dist() - 0.06, lower - 0.05, 0.12 - as - 0.3 * max(0, f - 0.6)), 2);
    // An eye a side, big and round, with an upright slit.
    const p = f - 0.58, q = as - 0.2, r = z - 1.82, g = hypot(p, q, r), e = hypot(p, 0.75 * q - 0.66 * r);
    if (r > -0.14) {
      melt(g - 0.17, 0.05, 3);
      if (g < 0.24 && q + 0.7 * r > 0) { paint(e - 0.15, 2); paint(e - 0.115, 4); paint(hypot(p * 2.8, 0.75 * q - 0.66 * r) - 0.1, 2); }
    }
    paint(ball(f - 1.06, as - 0.08, z - 1.74, 0.035), 2);
    // Four fingers over the edge.
    for (let i = 0; i < 4; i++) add(tube(f, s, z, [0.36 + 0.05 * i, 0.4, 1.12, 0.07, 0.24 + 0.13 * i, 0.56 - 0.03 * i, 1.1, 0.055, 0.2 + 0.14 * i, 0.62 - 0.05 * i, 0.86, 0.045]), 3);
  }
  return dist();
};

const forgeGrin = [0, -0.2, 0.26, -0.16, 0.52, 0.04, 0.6, 0.02, 0.5, -0.24, 0.3, -0.42, 0, -0.48];
const FORGE_LOCKS = [[0.86, 0.62, 0.9, -0.3, 0.78, -0.96], [0.98, 0.5, 1.0, -0.3, 0.92, -0.98], [0.78, 0.1, 0.8, -0.4, 0.68, -0.94]];

const forgeHannya = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.26, 0, 1.4), n - 0.24, 0.24), 5);
  if (dist() > 0.95) return dist() - 0.75;
  // Long hair, combed back and hanging down both sides.
  if (dist() < 0.05) swell(0.007 * sin((ax > abs(y) ? y : x) * 34 + 5 * noise(x * 2, y * 2, z * 2, 4)));
  if (n < -0.1) return max(dist(), -z);
  if (ax > 0.4) for (const [a, b, c, d, e, f] of FORGE_LOCKS) add(tube(ax, v, n, [a, b, 0.16, 0.1, c, d, 0.28, 0.11, e, f, 0.3, 0.06]), 5);
  if (material() === 5 && dist() < 0.05) swell(0.01 * sin(ax * 54 + v * 6));
  if (v > 0.2) add(tube(ax, v, n, [0.4, 0.7, 0.38, 0.17, 0.52, 0.94, 0.5, 0.125, 0.7, 1.26, 0.6, 0.025]), 4);
  if (n > 0) {
    add(smax(egg(x, v - 0.22, n - 0.08, 0.72, 0.66, 0.46), n - 0.52, 0.1), 1);
    melt(egg(x, v + 0.36, n - 0.12, 0.56, 0.56, 0.4), 0.14, 1);
    if (dist() > 0.6) return dist() - 0.45;
    // Ears low at the sides.
    melt(egg(ax - 0.72, v - 0.12, n - 0.26, 0.09, 0.24, 0.12), 0.03, 1);
    // Brows that knot over the nose and swell towards the horns.
    if (v > -0.1) {
    carve(egg(ax - 0.34, v - 0.24, n - 0.68, 0.26, 0.17, 0.2), 0.05, 2);
    melt(tube(ax, v, n, [0.09, 0.37, 0.58, 0.08, 0.28, 0.53, 0.56, 0.11, 0.6, 0.56, 0.36, 0.08]), 0.05, 1);
    if (n > 0.3) carve(limb(ax, v, n, 0.035, 0.34, 0.68, 0.05, 0.54, 0.64, 0.03), 0.04, 1);
    add(egg(ax - 0.34, v - 0.235, n - 0.45, 0.22, 0.145, 0.16), 3);
    paint(max(hypot(ax - 0.32, v - 0.235) - 0.068, 0.45 - n), 2);
    melt(tube(ax, v, n, [0.12, 0.17, 0.56, 0.035, 0.33, 0.09, 0.58, 0.04, 0.54, 0.2, 0.46, 0.035]), 0.02, 1);
    }
    // Cheeks pushed up by the grin, a broad nose.
    melt(egg(ax - 0.47, v + 0.02, n - 0.46, 0.17, 0.13, 0.16), 0.06, 1);
    melt(limb(x, v, n, 0, 0.32, 0.56, 0, 0.0, 0.72, 0.075, 0.115), 0.04, 1);
    melt(egg(ax - 0.12, v + 0.01, n - 0.62, 0.09, 0.075, 0.1), 0.03, 1);
    // Wisps out from under the horns.
    if (v > 0.45) add(min(tube(ax, v, n, [0.12, 0.88, 0.36, 0.045, 0.24, 0.74, 0.52, 0.045, 0.32, 0.6, 0.62, 0.025]), tube(ax, v, n, [0.06, 0.9, 0.36, 0.045, 0.14, 0.74, 0.55, 0.04, 0.18, 0.62, 0.62, 0.02])), 5);
    if (v > 0.25) return dist();
    const o = poly(ax, v, forgeGrin);
    melt(hypot(max(o, 0), n - 0.52 + 0.4 * x * x) - 0.07, 0.03, 1);
    carve(max(o + 0.01, 0.3 - n), 0.02, 2);
    // Two rows of teeth bent with the lips, a fang either side.
    const w = v + 0.31 - 0.75 * x * x, t = n - 0.44 + 0.4 * x * x;
    if (o < 0.03) add(min(box(every(x, 6, 0.15), w - 0.07, t, 0.064, 0.068, 0.1, 0.03), box(every(x, 5, 0.15), w + 0.085, t + 0.01, 0.064, 0.058, 0.1, 0.03)), 6);
    add(limb(ax, v, n, 0.31, -0.14, 0.42, 0.29, -0.33, 0.5, 0.06, 0.02), 6);
    // The chin comes to a point.
    melt(egg(x, v + 0.74, n - 0.42, 0.2, 0.17, 0.2), 0.1, 1);
  }
  return max(dist(), -z);
};

model('7b2e5b80', 'KeyForge', 'Miscellaneous', 'body face hollow eye horn hair tooth', {
  face: 'body', hollow: 'body', eye: 'face', horn: 'face', hair: 'body', tooth: 'face',
}, forgeHelmet, { step: 0.62, shapes: {
  skull: { map: forgeSkull, of: (name) => name === 'Mulder' },
  egg: { map: forgeEgg, of: (name) => name === 'Unnamed 1' },
  hannya: { map: forgeHannya, of: (name) => name === 'Unnamed 3' },
} });
