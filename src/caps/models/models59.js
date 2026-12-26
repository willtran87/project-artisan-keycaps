// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models58.js to models67.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands, tri, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models58.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, PI } = Math;

// Parts the unicorns of this maker share: a wound horn, a pointed ear at each top corner and a round hoof held up at each lower corner.
const starHorn = (x, v, n, a, b, r) => limb(x, v, n, a[0], a[1], a[2], b[0], b[1], b[2], r, 0.03) - 0.02 * sin((v * 0.9 + n * 0.4 + 0.16 * x) * 36);
const STAR_EAR = [0.56, 0.9, 0.92, 0.72, 0.88, 1.1];
const starEar = (ax, v, n, p, n0, m, inner) => {
  const e = poly(ax, v, p) - 0.07;
  add(smax(e, abs(n - n0) - 0.13, 0.09), m);
  paint(max(e + 0.13, n0 - n), inner);
};
const starHoof = (ax, v, n, px, pv, pn, r, arm, sole) => {
  add(limb(ax, v, n, px - 0.1, pv - 0.16, pn - 0.34, px, pv, pn - 0.06, r * 0.86, r * 0.92), arm);
  add(smax(hypot(ax - px, v - pv) - r, abs(n - pn) - 0.1, 0.09), sole);
};

// --- Goldenstar Keycap: Ridin’ Wolf --------------------------------------------------------------------------------------------------
// The wolf tucked up in bed as grandma: a flowered headscarf with the ears pushed through, a curly grey fringe, a long
// crumpled white muzzle with lipstick on it, rouged cheeks and clip-on earrings.

const RIDIN_BRIM = [0, 0.9, 0.4, 0.22, 0.36, 0.86, 0.36, 0.22, 0.7, 0.68, 0.24, 0.19, 0.92, 0.3, 0.1, 0.14, 0.96, -0.1, 0.02, 0.11, 0.88, -0.5, 0.06, 0.12, 0.7, -0.84, 0.16, 0.12];
const RIDIN_CURLS = [[0.08, 0.54, 0.54, 0.14], [0.24, 0.44, 0.6, 0.14], [0.44, 0.45, 0.55, 0.15], [0.62, 0.36, 0.48, 0.15], [0.74, 0.26, 0.28, 0.14], [0.8, 0.04, 0.22, 0.13], [0.72, -0.14, 0.24, 0.12]];

model('8f9f9c70', 'Goldenstar Keycap', 'Ridin’ Wolf', 'body fur face nose eye pupil lip blush clip cloak nostril', { cloak: 'body', pupil: 'nostril' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.22, 1.2, 0.2, 0.2), 0);
  // Only the snout stands far out from the block.
  if (dist() > 0.7) { const snout = egg(x, v + 0.1, n - 0.8, 0.62, 0.5, 0.55); if (snout > 0.1) return min(dist() - 0.55, snout); }
  // Round ears, the scarf rolled round them, thick fur inside.
  const e = hypot(ax - 0.76, v - 0.98) - 0.25;
  add(smax(e, abs(n - 0.16) - 0.13, 0.1), 0);
  if (n > 0.16) add(egg(ax - 0.76, v - 0.98, n - 0.22, 0.17, 0.18, 0.1) - 0.02 * sin(v * 44 + ax * 26), 1);
  if (n < -0.3) return dist();
  // Quilted cloak under the chin.
  if (v < -0.5) {
    add(egg(x, v + 0.84, n - 0.16, 0.76, 0.3, 0.32), 9);
    if (material() === 9 && dist() < 0.05) { const a = (x + v) * 4.4, b = (x - v) * 4.4; swell(-0.03 * smooth(0.12, 0, min(abs(a - round(a)), abs(b - round(b))))); }
  }
  add(tube(ax, v, n, RIDIN_BRIM), 0);
  // The fringe and the cheeks: one mass of curls.
  let f = egg(x, v - 0.28, n - 0.18, 0.86, 0.42, 0.36);
  if (f < 0.4) for (const [a, b, c, r] of RIDIN_CURLS) f = smin(f, ball(ax - a, v - b, n - c, r), 0.05);
  f = min(f, egg(ax - 0.62, v + 0.46, n - 0.34, 0.15, 0.24, 0.14));
  if (f < 0.05) f = (f - 0.03 * sin(hypot(ax * 1.1 - 0.4 * sin(v * 5), v + 0.2 * sin(ax * 9)) * 36 + 2.4 * noise(x * 5, v * 5, 1, 4))) * 0.8;
  add(f, 1);
  if (n > 0.1) {
    // Face: rouge under the eyes, then the muzzle, broad and long, sagging in folds.
    add(egg(x, v + 0.06, n - 0.3, 0.6, 0.42, 0.3), 2);
    add(egg(ax - 0.5, v + 0.05, n - 0.54, 0.15, 0.11, 0.13), 7);
    add(egg(ax - 0.4, v - 0.18, n - 0.55, 0.17, 0.13, 0.13), 4);
    paint(max(hypot(ax - 0.38, v - 0.17) - 0.065, 0.4 - n), 5);
    add(limb(ax, v, n, 0.22, 0.32, 0.64, 0.56, 0.3, 0.56, 0.06, 0.06), 1);
    
    const m = v > 0.9 ? 9 : smin(limb(x, v, n, 0, 0.32, 0.5, 0, -0.02, 0.8, 0.18, 0.26), egg(ax - 0.17, v + 0.26, n - 0.64, 0.4, 0.31, 0.4), 0.12);
    add(m < 0.03 ? m - 0.014 * sin((v - 0.5 * ax + 0.12 * noise(x * 4, v * 4, 2, 8)) * 32) : m, 2);
    add(egg(x, v - 0.1, n - 1.04, 0.22, 0.13, 0.15), 3);
    melt(egg(ax - 0.13, v - 0.04, n - 1.04, 0.11, 0.11, 0.13), 0.03, 3);
    carve(egg(ax - 0.11, v - 0.01, n - 1.16, 0.055, 0.055, 0.08), 0.02, 10);
    // Lipstick: a bow under the nose and a smear to each side.
    if (material() === 2) paint(min(line(ax, v, 0.03, -0.2, 0.16, -0.27, 0.05), disc(x, v + 0.39, 0.1, 0.045), disc(ax - 0.42, v + 0.28, 0.08, 0.05)), 6);
    add(box(ax - 0.72, v + 0.25, n - 0.42, 0.1, 0.055, 0.07, 0.03), 8);
  }
  return dist();
}, { step: 0.6, defaults: { nostril: '#2a1614' } });

// --- Goldenstar Keycap: Rorschach ----------------------------------------------------------------------------------------------------
// The unicorn cast in clear resin with an inkblot across its muzzle, the same on both sides of the seam. One big wave
// of a forelock breaks over to the right and curls back under itself.

const RORSCHACH_WAVE = [0.04, 0.56, 0.72, 0.13, 0.1, 0.84, 0.7, 0.18, 0.38, 0.96, 0.66, 0.2, 0.68, 0.8, 0.6, 0.15, 0.82, 0.54, 0.46, 0.04];
const RORSCHACH_HOOK = [0.04, 0.56, 0.72, 0.13, 0.12, 0.34, 0.74, 0.12, 0.32, 0.24, 0.72, 0.085, 0.44, 0.36, 0.7, 0.05];
const RORSCHACH_LEFT = [-0.06, 0.9, 0.5, 0.17, -0.3, 0.82, 0.54, 0.18, -0.36, 0.56, 0.58, 0.14, -0.14, 0.34, 0.6, 0.05];
const RORSCHACH_SIDE = [0.84, 0.66, 0.22, 0.16, 0.98, 0.34, 0.12, 0.15, 1.0, -0.02, 0.1, 0.13, 0.98, -0.36, 0.14, 0.05];

model('9a564504', 'Goldenstar Keycap', 'Rorschach', 'body mask hair horn eye hoof seam wave', { wave: 'hair', mask: 'body', hair: 'body', horn: 'hair', eye: 'body', hoof: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.16, 0.22, 0.26), 0);
  if (dist() > 1.0) return dist() - 0.88;
  if (n < -0.4) return dist();
  melt(box(x, v - 0.04, n - 0.08, 0.88, 0.76, 0.46, 0.42), 0.06, 0);
  if (n > 0) {
    // Forehead and muzzle, both part of the mask.
    melt(egg(x, v - 0.06, n - 0.34, 0.6, 0.38, 0.26), 0.08, 1);
    add(egg(x, v + 0.42, n - 0.34, 0.8, 0.45, 0.46), 1);
    carve(egg(ax - 0.29, v + 0.3, n - 0.78, 0.05, 0.06, 0.08), 0.03, 6);
    if (material() === 1 && dist() < 0.04) carve(max(ax - 0.01, v - 0.3), 0.025, 6);
    add(egg(ax - 0.72, v - 0.0, n - 0.42, 0.15, 0.22, 0.17), 4);
  }
  if (v > -0.55) {
    let d = min(tube(x, v, n, RORSCHACH_LEFT), tube(ax, v, n, RORSCHACH_SIDE));
    if (d < 0.08) d -= 0.02 * sin((v * 0.7 + 0.5 * ax + 0.3 * x * x) * 22);
    add(smax(egg(x, v - 0.8, n - 0.02, 0.88, 0.28, 0.4), 0.6 - v, 0.05), 0);
    add(d, 2);
    // The wave: a rolled crest, hollow on the inside, with the hook below it.
    add(min(tube(x, v, n, RORSCHACH_WAVE), tube(x, v, n, RORSCHACH_HOOK), egg(x - 0.42, v - 0.62, n - 0.46, 0.34, 0.26, 0.24)), 7);
    if (material() === 7) { carve(tube(x, v, n, [0.26, 0.6, 0.84, 0.05, 0.42, 0.76, 0.84, 0.07, 0.66, 0.64, 0.74, 0.04]), 0.05, 7); carve(tube(x, v, n, [0.12, 0.72, 0.9, 0.012, 0.36, 1.0, 0.88, 0.014, 0.64, 0.9, 0.78, 0.012]), 0.03, 7); }
    starEar(ax, v, n, STAR_EAR, 0.2, 2, 0);
    add(starHorn(x, v, n, [0, 0.96, 0.52], [0, 1.42, 0.72], 0.21), 3);
  }
  if (v < -0.3) {
    starHoof(ax, v, n, 0.82, -0.72, 0.46, 0.23, 0, 5);
    add(egg(ax - 0.27, v + 0.95, n - 0.3, 0.27, 0.14, 0.22), 0);
  }
  return dist();
}, { step: 0.62, defaults: { seam: '#3a3c42' } });

// --- Goldenstar Keycap: Let it Burn --------------------------------------------------------------------------------------------------
// The unicorn as a piñata: a red head papered over with yellow ruffles, fans of green, purple and blue for a mane, and
// flowers everywhere, the biggest one on the forehead.

const burnFlower = (u, w, n, r, k, petals, turn = 0) => { const a = atan2(w, u) + turn, h = hypot(u, w); return smax(h - r * (0.86 + 0.15 * abs(cos(a * petals * 0.5))), abs(n) - k, 0.04) * 0.85; };
const BURN_FANS = [[0.86, 0.5, 0.22, 0.4, 3], [0.98, 0.1, 0.08, 0.34, 5], [0.98, -0.16, 0.12, 0.38, 4]];
const BURN_MANE = [0.0, 1.0, 0.44, 0.17, -0.24, 0.86, 0.54, 0.17, -0.38, 0.66, 0.52, 0.12, -0.36, 0.5, 0.5, 0.05];

model('6e96491d', 'Goldenstar Keycap', 'Let it Burn', 'body yellow muzzle green blue violet white red black eye iris ring', { yellow: 'body', muzzle: 'violet', red: 'body', eye: 'white' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.28, 1.16, 0.24, 0.26), 0);
  if (dist() > 1.0) return dist() - 0.88;
  if (n < -0.4) return dist();
  melt(box(x, v - 0.04, n - 0.08, 0.88, 0.76, 0.46, 0.42), 0.06, 0);
  if (n > 0) {
    // Muzzle: a purple dome, yellow paper wrapped over the bridge and under the chin.
    const muzzle = egg(x, v + 0.36, n - 0.36, 0.76, 0.42, 0.5);
    add(muzzle, 2);
    const s = muzzle, a = v + 0.02 + 0.42 * x * x, c = v + 0.6 - 0.22 * x * x;
    add(smax(s - 0.045 - 0.012 * sin(x * 30), abs(a) - 0.1, 0.03), 1);
    add(smax(smax(s - 0.045, abs(c) - 0.075, 0.03), abs(ax - 0.42) - 0.24, 0.03), 1);
    if (material() === 1) paint(max(hypot(every(ax - 0.42, 4, 0.12), c) - 0.045, 0.3 - n), 7);
    if (material() === 2) paint(max(rect(ax - 0.22 - 0.2 * (v + 0.28), v + 0.28, 0.075, 0.085, 0.01), 0.3 - n), 6);
    // Bib with a scalloped red hem, blue paper below.
    add(egg(x, v + 0.98, n - 0.2, 0.62, 0.2, 0.3) - 0.02 * sin(x * 36), 4);
    const h = -0.88 + 0.05 * abs(sin(x * 9));
    add(smax(egg(x, v + 0.74, n - 0.3, 0.66, 0.26, 0.4), h - v, 0.03), 1);
    if (material() === 1 && v < -0.66) { paint(h + 0.045 - v < 0 ? 1 : -1, 7); paint(max(hypot(every(x, 7, 0.17), v - h - 0.11) - 0.035, 0.2 - n), 4); }
    // Wide open eyes and a dash of eyebrow.
    add(egg(ax - 0.55, v - 0.23, n - 0.43, 0.27, 0.22, 0.17), 9);
    paint(max(hypot(ax - 0.52, v - 0.21) - 0.15, 0.4 - n), 11);
    paint(max(hypot(ax - 0.52, v - 0.21) - 0.105, 0.4 - n), 10);
    paint(max(hypot(ax - 0.52, v - 0.21) - 0.052, 0.4 - n), 8);
    add(limb(ax, v, n, 0.52, 0.5, 0.45, 0.66, 0.5, 0.4, 0.05), 8);
    // Yellow fringe over the brow.
    const g = 0.36 + 0.1 * abs(x - 0.1);
    add(smax(box(x - 0.14, v - 0.5, n - 0.52 + 0.3 * x * x, 0.42, 0.2, 0.07, 0.03) - 0.014 * sin(x * 34), g - v, 0.03), 1);
    if (ax > 0.4 && v < 0.2) add(burnFlower(ax - 0.78, v + 0.22, n - 0.46, 0.18, 0.07, 8), 4);
  }
  if (v > -0.55) {
    // Mane: yellow in front, green behind it, and down the side one pleated fan after the other.
    let d = tube(x, v, n, BURN_MANE);
    if (d < 0.06) d -= 0.02 * sin((v + 0.6 * x) * 30);
    add(d, 1);
    const g = smax(egg(x, v - 0.86, n - 0.04, 0.8, 0.26, 0.42), 0.6 - v, 0.05);
    add(g < 0.06 ? g - 0.018 * sin(x * 30) : g, 3);
    if (ax > 0.5) for (const [px, pv, pn, r, m] of BURN_FANS) {
      const u = ax - px, w = v - pv, q = hypot(u, w);
      if (max(q - r, abs(n - pn) - 0.15) > 0.2) continue;
      const a = atan2(u, -w);
      add(smax(smax(q - r - 0.02 * cos(a * 14), abs(a - 0.1) * q - 0.55 * q, 0.03), abs(n - pn) - 0.1 - 0.03 * cos(a * 14), 0.04) * 0.8, m);
    }
    add(tube(ax, v, n, [0.86, 0.3, 0.28, 0.08, 0.94, -0.06, 0.28, 0.1, 0.9, -0.44, 0.24, 0.06]), 5);
    starEar(ax, v, n, STAR_EAR, 0.18, 0, 4);
    add(starHorn(x, v, n, [0, 0.98, 0.46], [-0.02, 1.4, 0.6], 0.15), 7);
    // White daisies below the ears.
    if (ax > 0.4 && v > 0.2) {
      add(burnFlower(ax - 0.76, v - 0.58, n - 0.44, 0.2, 0.06, 9), 6);
      add(ball(ax - 0.76, v - 0.58, n - 0.48, 0.075), 7);
    }
    // The big flower: blue and green outside, then white, then red round a white button.
    const u = x - 0.18, w = v - 0.76, k = n - 0.66;
    if (hypot(u, w, k) < 0.6) {
      const out = hypot(u, w) > 0.24;
      if (out) add(burnFlower(u, w, k, 0.4, 0.06, 10), w + 0.3 * u > -0.02 ? 4 : 3);
      else add(max(hypot(u, w) - 0.4, abs(k) - 0.06), 4);
      add(burnFlower(u, w, k - 0.08, 0.28, 0.05, 10, 0.3), 6);
      add(burnFlower(u, w, k - 0.15, 0.17, 0.045, 5), 7);
      add(ball(u, w, k - 0.18, 0.065), 6);
    }
  }
  if (v < -0.3) {
    starHoof(ax, v, n, 0.82, -0.7, 0.48, 0.23, 8, 8);
    paint(max(rect(ax - 0.8, v + 0.8, 0.11, 0.06, 0.01), 0.5 - n), 5);
    paint(max(rect(ax - 0.86, v + 0.62, 0.06, 0.08, 0.01), 0.5 - n), 7);
  }
  return dist();
}, { step: 0.6 });

// --- Goldenstar Keycap: Batcorn ------------------------------------------------------------------------------------------------------
// The unicorn in the bat's cowl: only the bare muzzle sticks out, under a wrinkled scowl and two blank white eyes. Tall
// ears, a tuft of brown mane at the back, a cape at the sides and the badge on the chest.

model('5bf1ffa5', 'Goldenstar Keycap', 'Batcorn', 'body muzzle eye mane cape collar chest badge bat hoof crease', { hoof: 'body', collar: 'cape', bat: 'body', crease: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.34, 1.2, 0.16, 0.3), 0);
  if (dist() > 1.0) return dist() - 0.88;
  // The cape hangs down both sides.
  if (v < 0.1) add(smax(box(ax - 0.86, v + 0.44, n + 0.1, 0.17, 0.5, 0.42, 0.12) - 0.02 * sin(n * 22), v + 0.1 + 0.4 * n, 0.04), 4);
  if (n < -0.4) return dist();
  melt(egg(x, v - 0.28, n - 0.04, 0.94, 0.74, 0.58), 0.08, 0);
  add(limb(ax, v, n, 0.72, 0.68, 0.1, 0.88, 1.18, 0.14, 0.27, 0.03), 0);
  carve(egg(ax - 0.79, v - 0.88, n - 0.38, 0.1, 0.24, 0.13), 0.04, 0);
  if (v > 0.6 && dist() > -0.2) add(egg(x, v - 0.98, n - 0.06, 0.34, 0.2, 0.42) - 0.045 * sin((n * 0.5 + ax * 1.1) * 24) * smooth(0.8, 1.0, v), 3);
  if (n > 0) {
    // Muzzle with its seam, two nostrils and a crooked mouth.
    add(egg(x, v + 0.28, n - 0.36, 0.84, 0.57, 0.54), 1);
    if (material() === 1 && dist() < 0.06) {
      const s = x - 0.03 * sin(v * 6);
      carve(max(min(abs(s) - 0.012, max(abs(abs(v + 0.36) - 0.035) - 0.01, ax - 0.09)), abs(v + 0.26) - 0.4), 0.03, 10);
      carve(egg(ax - 0.27, v + 0.12, n - 0.84, 0.04, 0.045, 0.08), 0.03, 10);
      carve(tube(x, v, n, [-0.58, -0.44, 0.62, 0.018, -0.44, -0.4, 0.72, 0.022, -0.3, -0.48, 0.76, 0.018]), 0.03, 10);
    }
    // The scowl: a thick roll over each eye, wrinkles bunched up between them.
    add(tube(ax, v, n, [0.06, 0.28, 0.72, 0.09, 0.26, 0.42, 0.7, 0.17, 0.54, 0.52, 0.56, 0.19, 0.8, 0.44, 0.34, 0.13]), 0);
    melt(tube(ax, v, n, [0.06, 0.24, 0.72, 0.08, 0.4, 0.2, 0.66, 0.08, 0.72, 0.0, 0.44, 0.09, 0.84, -0.34, 0.3, 0.08]), 0.05, 0);
    if (material() === 0 && dist() < 0.05 && ax < 0.5 && v > 0.1) swell(0.022 * sin((ax * 1.1 - 0.35 * v) * 40) * smooth(0.5, 0.1, ax));
    add(egg(ax - 0.66, v - 0.2, n - 0.5, 0.18, 0.16, 0.15), 2);
    // Collar, chest and badge.
    if (v < -0.5) {
      add(egg(x, v + 1.0, n - 0.2, 0.66, 0.26, 0.32), 6);
      add(tube(ax, v, n, [0, -0.84, 0.54, 0.075, 0.36, -0.79, 0.5, 0.075, 0.72, -0.66, 0.34, 0.08]) - 0.018 * sin((x + v * 2) * 28), 5);
      const b = disc(x, v + 0.99, 0.32, 0.15);
      add(smax(b, abs(n - 0.42) - 0.12, 0.03), 7);
      paint(max(min(max(disc(ax - 0.11, v + 0.97, 0.15, 0.07), -disc(ax - 0.1, v + 1.07, 0.06, 0.06), -disc(ax - 0.08, v + 0.89, 0.045, 0.045)), rect(x, v + 0.98, 0.035, 0.09)), 0.42 - n), 8);
    }
  }
  if (v < -0.3) {
    // Ribbed boots.
    const d = limb(ax, v, n, 0.68, -0.9, 0.18, 0.84, -0.62, 0.52, 0.19, 0.2);
    add(d < 0.05 ? d - 0.018 * sin((v * 0.6 + n * 0.8) * 46) : d, 9);
    add(smax(hypot(ax - 0.85, v + 0.6) - 0.17, abs(n - 0.6) - 0.1, 0.05), 9);
  }
  return dist();
}, { step: 0.6 });

// --- Goldenstar Keycap: Baby Blue ----------------------------------------------------------------------------------------------------
// A full gas mask on a camouflaged hood: one wide window filled with crystals, a pointed bridge running down into the
// round valve, and a big square filter on each side. Horn and ears poke through the wrapped cloth.

const BABYBLUE_GLASS = [0, 0.66, 0.42, 0.63, 0.66, 0.54, 0.8, 0.36, 0.82, 0.12, 0.72, -0.06, 0.56, -0.13, 0, -0.14];
const BABYBLUE_BRIDGE = [0, 0.34, 0.1, 0.26, 0.46, -0.24, 0.4, -0.4, 0.3, -0.84, 0, -0.88];
const BABYBLUE_WRAPS = [
  [0.06, 0.98, 0.38, 0.19, 0.4, 0.96, 0.4, 0.2, 0.74, 0.8, 0.28, 0.17],
  [0.2, 0.86, 0.46, 0.13, 0.5, 0.82, 0.44, 0.14, 0.86, 0.6, 0.2, 0.15],
  [0.86, 0.6, 0.12, 0.16, 0.95, 0.2, 0.06, 0.15, 0.94, -0.3, 0.04, 0.15, 0.86, -0.7, 0.06, 0.12],
];

model('5f749d15', 'Goldenstar Keycap', 'Baby Blue', 'body glass rim bridge valve filter band hose horn ear line boot', { valve: 'bridge', rim: 'bridge', boot: 'ear', line: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.2, 0.24, 0.16), 0);
  if (dist() > 1.0) return dist() - 0.88;
  if (n < -0.4) return dist();
  let d = 9;
  if (v > -0.8) for (const w of BABYBLUE_WRAPS) d = min(d, tube(ax, v, n, w));
  add(d, 0);
  if (material() === 0 && dist() < 0.03) paint(max(min(abs(v - 0.98 + 0.5 * ax * ax - 0.06 * sin(ax * 9)), abs(ax - 0.95 + 0.07 * sin(v * 8))) - 0.022, 0.1 - n), 10);
  if (v > 0.6) {
    // Ears folded forward like shells, the horn wound round and blunt.
    add(egg(ax - 0.74, v - 1.0, n - 0.2, 0.22, 0.2, 0.2), 9);
    carve(egg(ax - 0.72, v - 0.98, n - 0.4, 0.13, 0.11, 0.16), 0.04, 9);
    add(starHorn(x, v, n, [0, 0.9, 0.52], [0, 1.2, 0.84], 0.2), 8);
  }
  if (n > 0) {
    // The window in its rubber rim.
    const g = poly(ax, v, BABYBLUE_GLASS) - 0.08;
    add(hypot(g - 0.05, n - 0.54 + 0.3 * x * x) - 0.07, 2);
    add(smax(g, n - 0.55 + 0.3 * x * x, 0.05), 1);
    // The bridge: two planes that meet in a ridge.
    add(smax(poly(ax, v, BABYBLUE_BRIDGE) - 0.02, n - 0.86 - 0.16 * v + 0.42 * ax, 0.03), 3);
    // The valve: a six-sided plate, a ring with spokes and a button.
    const w = v + 0.52, r = hypot(x, w);
    add(smax(max(abs(w) - 0.34, ax * 0.87 + abs(w) * 0.5 - 0.33), n - 0.92, 0.04), 3);
    if (n > 0.8) {
      carve(max(r - 0.24, 0.87 - n), 0.02, 4);
      add(max(min(abs(r - 0.18) - 0.045, r - 0.09, max(min(abs(x + w), abs(x - w)) * 0.7 - 0.025, r - 0.2)), n - 0.93), 4);
    }
    // Filters, turned half outwards: a grey hose, an olive ring, a tapered pink block.
    const p = (ax - 0.52) * 0.8 + (n - 0.5) * 0.6, q = (n - 0.5) * 0.8 - (ax - 0.52) * 0.6, u = v + 0.56;
    add(smax(hypot(q, u) - 0.17 - 0.018 * sin(p * 60), abs(p) - 0.14, 0.03), 7);
    add(box(p - 0.2, u, q, 0.07, 0.3, 0.3, 0.06), 6);
    add(smax(box(p - 0.38, u, q, 0.13, 0.29, 0.29, 0.06), max(abs(u), abs(q)) + 0.5 * p - 0.48, 0.03), 5);
    if (p > 0.44) carve(max(abs(max(abs(u), abs(q)) - 0.2) - 0.015, 0.49 - p), 0.02, 5);
    add(limb(ax, v, n, 0.4, -0.22, 0.62, 0.52, -0.2, 0.58, 0.05), 4);
  }
  if (v < -0.4) {
    add(egg(ax - 0.76, v + 0.86, n - 0.12, 0.24, 0.2, 0.26), 11);
    add(egg(ax - 0.28, v + 0.98, n - 0.24, 0.28, 0.13, 0.24), 0);
  }
  return dist();
}, { step: 0.62 });

// --- Goldenstar Keycap: Darthcorn ----------------------------------------------------------------------------------------------------
// The dark helmet, broken open on one side. Left, the mask with its bulging lens and barred grille; right, a ragged
// hole with the unicorn's scarred pale face and one amber eye looking out.

const DARTH_HOLE = [0.08, 0.46, 0.24, 0.68, 0.52, 0.76, 0.78, 0.6, 0.88, 0.24, 0.85, -0.18, 0.7, -0.46, 0.44, -0.42, 0.28, -0.22, 0.1, -0.08, 0.16, 0.16];

model('5df6414a', 'Goldenstar Keycap', 'Darthcorn', 'body mask lens bar slot edge skin eye iris pupil scar hoof ear horn', { mask: 'body', bar: 'mask', slot: 'body', horn: 'body', ear: 'body', edge: 'bar', hoof: 'lens' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.2, 0.26, 0.24), 0);
  if (dist() > 1.0) return dist() - 0.88;
  if (n < -0.4) return dist();
  // The dome of the helmet and its flared rim down the sides.
  melt(egg(x, v - 0.36, n - 0.02, 0.92, 0.68, 0.6), 0.08, 0);
  add(tube(ax, v, n, [0.84, 0.44, 0.28, 0.1, 0.95, 0.0, 0.2, 0.1, 1.0, -0.44, 0.14, 0.1, 0.96, -0.74, 0.1, 0.1]), 0);
  if (v > 0.5) {
    starEar(ax, v, n, STAR_EAR, 0.18, 0, 12);
    add(starHorn(x, v, n, [0, 0.94, 0.48], [0, 1.4, 0.64], 0.17), 13);
  }
  // A ridge from the horn to the nose, a sweep of brow on each side.
  add(tube(x, v, n, [0, 0.9, 0.48, 0.05, 0, 0.6, 0.66, 0.05, 0, 0.26, 0.76, 0.055]), 0);
  if (n > 0) {
    const h = poly(x, v, DARTH_HOLE) + 0.035 * sin(atan2(v - 0.1, x - 0.5) * 11), L = x < 0.12 || h > 0.12;
    if (L) {
      add(smax(egg(x, v - 0.02, n - 0.3, 0.74, 0.62, 0.42), x - 0.3, 0.04), 1);
      // Brow, lens, cheek, all in planes.
      add(tube(ax, v, n, [0.04, 0.26, 0.76, 0.06, 0.34, 0.44, 0.68, 0.075, 0.74, 0.36, 0.42, 0.08]) + (x > 0.1 ? 1 : 0), 0);
      if (x < 0) {
        carve(egg(x + 0.39, v - 0.18, n - 0.7, 0.28, 0.19, 0.12), 0.05, 4);
        add(egg(x + 0.4, v - 0.18, n - 0.56, 0.25, 0.175, 0.18), 2);
        add(limb(x, v, n, -0.14, 0.02, 0.74, -0.74, -0.06, 0.42, 0.05), 1);
      }
    }
    // The grille: a barred triangle between two struts, a stud at each lower corner.
    const t = poly(ax, v, [0, 0.0, 0.05, 0.0, 0.34, -0.56, 0, -0.56]);
    if (t < 0.3 && h > 0.0) {
      add(smax(t, n - 0.74, 0.03), 4);
      add(smax(max(t, abs(every(x, 5, 0.115)) - 0.028), n - 0.8, 0.02), 3);
    }
    if (h > -0.02) {
      add(limb(ax, v, n, 0.05, 0.02, 0.8, 0.37, -0.58, 0.72, 0.055), 3);
      add(limb(ax, v, n, 0, -0.6, 0.72, 0.37, -0.6, 0.7, 0.05), 3);
      add(ball(ax - 0.38, v + 0.6, n - 0.72, 0.085), 3);
      add(limb(ax, v, n, 0.38, -0.6, 0.7, 0.8, -0.5, 0.42, 0.05), 3);
    }
    if (x > 0 && h < 0.35) {
      carve(max(h, 0.2 - n), 0.02, 5);
      if (h < 0.2) add(hypot(h, n - 0.62 + 0.5 * x * x) - 0.055 - 0.03 * noise(x * 13, v * 13, n * 13, 5), 5);
      // The face behind: brow and cheek swelling round a big eye.
      add(smax(egg(x - 0.44, v - 0.1, n - 0.26, 0.56, 0.72, 0.42), h - 0.03, 0.03), 6);
      melt(smax(egg(x - 0.34, v - 0.34, n - 0.5, 0.2, 0.18, 0.16), h - 0.02, 0.03), 0.05, 6);
      melt(smax(egg(x - 0.42, v + 0.22, n - 0.5, 0.28, 0.18, 0.16), h - 0.02, 0.03), 0.05, 6);
      add(egg(x - 0.58, v - 0.08, n - 0.58, 0.2, 0.24, 0.15), 7);
      paint(max(hypot(x - 0.55, v - 0.1) - 0.14, 0.4 - n), 8);
      paint(max(hypot(x - 0.55, v - 0.1) - 0.06, 0.4 - n), 9);
      if (material() === 6) paint(min(line(x, v, 0.4, 0.5, 0.72, 0.42, 0.028), line(x, v, 0.42, 0.42, 0.68, 0.36, 0.02), line(x, v, 0.5, 0.56, 0.5, 0.36, 0.022), line(x, v, 0.52, -0.24, 0.72, -0.16, 0.03)), 10);
    }
  }
  if (v < -0.3) {
    starHoof(ax, v, n, 0.74, -0.76, 0.5, 0.23, 0, 0);
    paint(max(hypot(ax - 0.74, v + 0.76) - 0.14, 0.52 - n), 11);
    add(tube(ax, v, n, [0, -0.82, 0.5, 0.09, 0.4, -0.8, 0.44, 0.09, 0.7, -0.66, 0.3, 0.08]), 0);
    add(egg(ax - 0.26, v + 0.98, n - 0.26, 0.27, 0.14, 0.24), 0);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17151a', scar: '#b03034' } });

// --- Goldenstar Keycap: Corntrooper --------------------------------------------------------------------------------------------------
// The white trooper's helmet with cat ears and a great dark quiff tumbling over the black brow band: slanted lenses, a
// frown full of grey teeth, a ribbed grille between two air holes, and a white hoof in each corner.

const TROOPER_LENS = [0.13, 0.17, 0.2, 0.28, 0.72, 0.15, 0.82, 0.02, 0.7, -0.06, 0.4, 0.02];
const TROOPER_FROWN = [0, -0.04, 0.2, -0.08, 0.5, -0.26, 0.68, -0.42, 0.46, -0.38, 0.24, -0.26, 0, -0.24];
const TROOPER_QUIFF = [-0.32, 1.12, 0.3, 0.14, -0.18, 1.2, 0.5, 0.24, 0.02, 1.04, 0.66, 0.24];

model('eaa3381d', 'Goldenstar Keycap', 'Corntrooper', 'body band lens mouth tooth grille hair inner tear hoof slot', { lens: 'band', mouth: 'band', grille: 'band', hair: 'band', inner: 'band', hoof: 'body', slot: 'band' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.22, 0.3, 0.2), 0);
  if (dist() > 1.0) return dist() - 0.88;
  // Round caps over the ears, a black plug in each.
  add(smax(hypot(y - 0.02, z - 0.66) - 0.24, abs(ax - 0.96) - 0.13, 0.07), 0);
  add(smax(hypot(y - 0.02, z - 0.66) - 0.09, abs(ax - 1.0) - 0.13, 0.03), 1);
  if (n < -0.4) return dist();
  melt(egg(x, v - 0.42, n - 0.02, 0.92, 0.62, 0.52), 0.08, 0);
  if (v > 0.6) starEar(ax, v, n, STAR_EAR, 0.2, 0, 7);
  if (n > 0) {
    // The lower face pushes forward into a snout over the frown.
    add(egg(x, v + 0.32, n - 0.3, 0.84, 0.56, 0.46), 0);
    melt(egg(x, v - 0.1, n - 0.5, 0.36, 0.2, 0.24), 0.12, 0);
    if (v > -0.2 && v < 0.5) {
      const l = poly(ax, v, TROOPER_LENS);
      if (l < 0.2) {
        const b = dist();
        carve(max(l, -b - 0.08), 0.03, 2);
        melt(hypot(l - 0.05, b) - 0.045, 0.03, 0);
      }
    }
    const f = poly(ax, v, TROOPER_FROWN);
    if (f < 0.2) {
      const b = dist(), k = every(x, 7, 0.17);
      carve(max(f, -b - 0.09), 0.03, 3);
      add(max(f + 0.012, abs(k) - 0.055, b + 0.03), 4);
      melt(hypot(f - 0.05, b) - 0.045, 0.03, 0);
    }
    // Grille and air holes.
    add(egg(x, v + 0.72, n - 0.58, 0.17, 0.2, 0.2) + 0.022 * sin(x * 72 + 1.6), 5);
    add(hypot(hypot(ax - 0.42, v + 0.74) - 0.13, n - 0.58) - 0.06, 0);
    add(egg(ax - 0.42, v + 0.74, n - 0.52, 0.13, 0.13, 0.09), 3);
    if (v < -0.7) { add(egg(x, v + 0.98, n - 0.26, 0.6, 0.18, 0.34), 0); sink(max(abs(v + 0.95 - 0.12 * x * x) - 0.03, abs(ax - 0.4) - 0.13), 0.06, 1, 0.02); }
    paint(max(poly(ax, v, [0.76, 0.0, 0.88, -0.02, 0.86, -0.18, 0.79, -0.15]), 0.1 - n), 8);
    // The band, highest in the middle.
    const band = max(abs(v - 0.49 + 0.19 * ax) - 0.07, ax - 0.9);
    if (band < 0.1) raise(band, 0.05, 1, 0.02);
  }
  // The quiff, wound like a shell at the back, falling in curls to the lenses.
  if (v > 0.1) {
    let q = tube(x, v, n, TROOPER_QUIFF);
    if (q < 0.08) q -= 0.026 * sin((x * 0.9 + v * 0.5 - n * 0.5) * 34);
    for (const [a, b, c, r] of [[0.22, 0.86, 0.72, 0.19], [0.0, 0.74, 0.8, 0.17], [0.24, 0.62, 0.78, 0.16], [0.04, 0.5, 0.78, 0.15], [0.22, 0.4, 0.74, 0.12], [0.1, 0.3, 0.74, 0.1]]) q = min(q, ball(x - a, v - b, n - c, r) - 0.012 * sin(hypot(x - a + 0.08, v - b - 0.06) * 60));
    add(q, 6);
  }
  if (v < -0.3) {
    starHoof(ax, v, n, 0.82, -0.76, 0.46, 0.24, 0, 9);
    paint(max(rect((ax - 0.8) * 0.9 + (v + 0.86) * 0.4, (v + 0.86) * 0.9 - (ax - 0.8) * 0.4, 0.11, 0.04, 0.02), 0.48 - n), 10);
  }
  return dist();
}, { step: 0.58, defaults: { tooth: '#6c6c70' } });

// --- Goldenstar Keycap: Hannyacorn ---------------------------------------------------------------------------------------------------
// A blue demon with brows rolled down over its glare, a horn on each and a third on the crown, biting on a fiery ball
// that has an eye of its own. Tusks out to the sides, both hands spread, guts spilling round the edges.

const HANNYA_BROW = [0.05, 0.28, 0.74, 0.08, 0.13, 0.52, 0.64, 0.13, 0.34, 0.42, 0.68, 0.17, 0.6, 0.41, 0.56, 0.165, 0.86, 0.34, 0.34, 0.13];
const HANNYA_LIP = [0, -0.09, 0.86, 0.075, 0.24, -0.13, 0.82, 0.075, 0.5, -0.12, 0.68, 0.075, 0.74, -0.04, 0.5, 0.075, 0.82, -0.18, 0.42, 0.06];

model('16cfaaef', 'Goldenstar Keycap', 'Hannyacorn', 'body horn hair eye iris pupil lip tooth orb gut hand inner ring', { hand: 'body', inner: 'body', tooth: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.28, 1.18, 0.22, 0.24), 0);
  if (dist() > 1.0) return dist() - 0.88;
  if (n < -0.4) return dist();
  // Combed back hair.
  let d = smax(egg(x, v - 0.52, n + 0.02, 0.96, 0.58, 0.46), 0.44 - v - 0.4 * n, 0.05);
  if (d < 0.05) d = (d - 0.018 * sin(atan2(x, v - 0.2) * 24)) * 0.85;
  add(d, 2);
  if (v > 0.5) {
    starEar(ax, v, n, [0.54, 0.88, 0.94, 0.66, 0.96, 1.06], 0.16, 0, 11);
    add(starHorn(x, v, n, [0, 0.92, 0.48], [0, 1.34, 0.66], 0.15), 1);
    melt(ball(ax - 0.07, v - 0.94, n - 0.5, 0.1), 0.03, 1);
  }
  if (v < 0.1) {
    // Guts: wrinkled rolls out at the sides and along the bottom.
    let g = min(tube(ax, v, n, [0.88, -0.24, 0.08, 0.15, 1.0, -0.4, 0.02, 0.18, 0.94, -0.64, 0.02, 0.14]), tube(ax, v, n, [0.08, -0.98, 0.42, 0.13, 0.34, -0.94, 0.42, 0.14, 0.62, -0.92, 0.28, 0.13]));
    if (g < 0.05) g = (g - 0.022 * sin((ax * 0.8 + v * 0.7) * 34)) * 0.8;
    add(g, 9);
  }
  if (n > 0) {
    melt(egg(x, v - 0.12, n - 0.26, 0.82, 0.56, 0.4), 0.08, 0);
    melt(egg(ax - 0.52, v - 0.0, n - 0.42, 0.3, 0.2, 0.22), 0.08, 0);
    // Nose, broad and flat, its wings running out into the cheeks.
    melt(limb(x, v, n, 0, 0.42, 0.56, 0, 0.18, 0.88, 0.11, 0.18), 0.08, 0);
    melt(egg(ax - 0.2, v - 0.14, n - 0.8, 0.14, 0.1, 0.14), 0.04, 0);
    carve(egg(ax - 0.13, v - 0.07, n - 0.95, 0.06, 0.045, 0.08), 0.03, 5);
    melt(tube(ax, v, n, [0.22, 0.2, 0.74, 0.05, 0.42, 0.1, 0.66, 0.06, 0.7, 0.04, 0.5, 0.05]), 0.04, 0);
    // The glare.
    carve(egg(ax - 0.62, v - 0.14, n - 0.72, 0.23, 0.16, 0.14), 0.04, 0);
    add(egg(ax - 0.61, v - 0.11, n - 0.49, 0.24, 0.17, 0.17), 3);
    const e = max(hypot(ax - 0.56, v - 0.12), 0.36 - n);
    paint(e - 0.115, 12); paint(e - 0.085, 4); paint(e - 0.04, 5);
    add(tube(ax, v, n, HANNYA_BROW), 0);
    add(limb(ax, v, n, 0.36, 0.6, 0.7, 0.4, 0.92, 0.86, 0.13, 0.025), 1);
    // Mouth, wide round the ball.
    carve(max(rect(x, v + 0.46, 0.58, 0.36, 0.26), 0.2 - n), 0.04, 5);
    add(tube(ax, v, n, [0.66, -0.3, 0.42, 0.07, 0.6, -0.62, 0.42, 0.08, 0.4, -0.82, 0.48, 0.08, 0, -0.88, 0.5, 0.08]), 6);
    add(egg(x, v + 0.54, n - 0.66, 0.44, 0.4, 0.44), 8);
    const o = max(hypot(x, v + 0.5), 0.6 - n);
    paint(o - 0.24, 3); paint(o - 0.175, 12); paint(o - 0.135, 4); paint(o - 0.05, 5);
    add(tube(ax, v, n, HANNYA_LIP), 6);
    const w = every(x, 7, 0.13);
    add(egg(w, v + 0.25 + 0.1 * x * x, n - 0.82 + 0.3 * x * x, 0.076, 0.09, 0.1), 7);
    add(limb(ax, v, n, 0.52, -0.24, 0.62, 0.94, -0.4, 0.64, 0.15, 0.025), 7);
    add(limb(ax, v, n, 0.46, -0.76, 0.54, 0.54, -0.58, 0.66, 0.1, 0.03), 7);
  }
  if (v < -0.2 && ax > 0.4) {
    // Hands, fingers ending in round tips.
    add(limb(ax, v, n, 0.8, -0.92, 0.2, 0.84, -0.66, 0.44, 0.24, 0.18), 10);
    for (const [a, b] of [[0.78, -0.42], [0.96, -0.5], [1.03, -0.7]]) {
      melt(limb(ax, v, n, 0.84, -0.68, 0.48, a, b, 0.54, 0.075, 0.06), 0.04, 10);
      add(ball(ax - a, v - b, n - 0.55, 0.085), 10);
    }
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#1c1418' } });

// --- Goldenstar Keycap: Onicorn ------------------------------------------------------------------------------------------------------
// A red lion demon baring two rows of blunt teeth. Dark locks edged in yellow roll over the crown and curl round the
// two brow horns, the third horn stands up in the middle, and two black hooves are held up at the corners.

const ONICORN_LIP = [0, -0.33, 0.78, 0.08, 0.26, -0.24, 0.72, 0.08, 0.52, -0.12, 0.6, 0.08, 0.74, -0.2, 0.44, 0.07, 0.78, -0.48, 0.38, 0.06];
const ONICORN_LOCKS = [
  [0.08, 0.98, 0.42, 0.14, 0.12, 0.76, 0.62, 0.15, 0.16, 0.56, 0.66, 0.12, 0.26, 0.42, 0.62, 0.05],
  [0.16, 0.96, 0.38, 0.14, 0.44, 0.88, 0.5, 0.14, 0.66, 0.68, 0.46, 0.09, 0.66, 0.54, 0.44, 0.04],
  [0.76, 0.76, 0.2, 0.17, 0.95, 0.42, 0.12, 0.15, 0.98, 0.06, 0.1, 0.13, 0.9, -0.08, 0.2, 0.04],
  [0.98, 0.2, 0.0, 0.15, 1.02, -0.2, 0.02, 0.14, 0.9, -0.42, 0.18, 0.05],
];
const ONICORN_TRIM = [
  [0.2, 0.96, 0.56, 0.032, 0.24, 0.76, 0.74, 0.034, 0.27, 0.58, 0.73, 0.03, 0.3, 0.42, 0.64, 0.025],
  [0.2, 1.0, 0.52, 0.034, 0.46, 0.96, 0.6, 0.036, 0.72, 0.74, 0.52, 0.03],
  [0.8, 0.7, 0.36, 0.034, 0.92, 0.42, 0.27, 0.04, 0.94, 0.1, 0.23, 0.05, 0.86, -0.06, 0.24, 0.04],
  [0.96, -0.12, 0.16, 0.04, 0.96, -0.28, 0.17, 0.05, 0.86, -0.42, 0.2, 0.03],
];

model('53007f83', 'Goldenstar Keycap', 'Onicorn', 'body hair trim horn eye ring pupil tooth mouth hoof belly', { hoof: 'hair', belly: 'hair', trim: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.26, 1.18, 0.24, 0.24), 0);
  if (dist() > 1.0) return dist() - 0.88;
  if (n < -0.4) return dist();
  if (v > -0.6 && (ax > 0.7 || v > 0.3)) {
    let d = smax(egg(x, v - 0.6, n + 0.02, 0.9, 0.42, 0.42), 0.5 - v - 0.4 * n, 0.05);
    if (d < 0.06) d -= 0.025 * sin((v + 0.5 * ax + 0.4 * n) * 22);
    add(d, 1);
    if (d < 0.5) {
      for (const l of ONICORN_LOCKS) add(tube(ax, v, n, l), 1);
      for (const l of ONICORN_TRIM) add(tube(ax, v, n, l), 2);
    }
  }
  if (v > 0.5) {
    starEar(ax, v, n, [0.58, 0.88, 0.92, 0.7, 0.9, 1.1], 0.18, 0, 0);
    if (material() === 0 && n > 0.2) carve(egg(ax - 0.82, v - 0.92, n - 0.36, 0.08, 0.16, 0.09), 0.03, 0);
    add(starHorn(x, v, n, [0, 0.94, 0.5], [0, 1.36, 0.68], 0.17), 3);
  }
  if (n > 0) {
    melt(egg(x, v + 0.02, n - 0.26, 0.86, 0.6, 0.4), 0.08, 0);
    // Heavy brows coming down to the nose, which is broad and cut up by wrinkles.
    melt(egg(x, v + 0.04, n - 0.62, 0.3, 0.24, 0.26), 0.05, 0);
    if (material() === 0 && dist() < 0.05 && ax < 0.34 && v < 0.16) carve(min(abs(v - 0.02 + 0.6 * ax * ax) - 0.012, abs(v + 0.12 + 0.6 * ax * ax) - 0.012, max(ax - 0.012, v - 0.02)), 0.05, 0);
    add(egg(ax - 0.64, v - 0.03, n - 0.48, 0.21, 0.2, 0.18), 4);
    const e = max(hypot(ax - 0.6, v - 0.04), 0.36 - n);
    paint(e - 0.11, 5); paint(e - 0.078, 4); paint(e - 0.046, 6);
    const p = (ax - 0.4) * 0.92 + (v - 0.24) * 0.39, q = (v - 0.24) * 0.92 - (ax - 0.4) * 0.39;
    add(egg(p, q, n - 0.62 + 0.45 * p, 0.34, 0.14, 0.19), 0);
    // The mouth and both rows of teeth.
    carve(max(rect(x, v + 0.52, 0.74, 0.3, 0.18), 0.2 - n), 0.03, 8);
    add(tube(ax, v, n, ONICORN_LIP), 0);
    add(tube(ax, v, n, [0, -0.86, 0.6, 0.075, 0.44, -0.83, 0.54, 0.075, 0.72, -0.7, 0.4, 0.07]), 0);
    add(egg(every(x, 5, 0.19), v + 0.48 - 0.24 * x * x, n - 0.62 + 0.3 * x * x, 0.1, 0.115, 0.13), 7);
    add(egg(every(x, 6, 0.19), v + 0.68 - 0.1 * x * x, n - 0.6 + 0.3 * x * x, 0.1, 0.1, 0.13), 7);
    add(limb(ax, v, n, 0.58, -0.38, 0.52, 0.82, -0.54, 0.56, 0.16, 0.03), 7);
    // Brow horns in their yellow swirls.
    add(hypot(hypot(ax - 0.5, v - 0.5) - 0.16, n - 0.62) - 0.06, 2);
    add(limb(ax, v, n, 0.5, 0.5, 0.6, 0.6, 0.88, 0.88, 0.155, 0.025), 3);
  }
  if (v < -0.4) {
    add(egg(x, v + 1.0, n - 0.24, 0.64, 0.17, 0.3), 10);
    if (material() === 10) { paint(abs(ax - 0.36 + 0.3 * (v + 1)) - 0.05, 2); paint(max(ax - 0.2, v + 0.98), 0); }
    starHoof(ax, v, n, 0.82, -0.74, 0.5, 0.24, 1, 9);
    if (n > 0.5) carve(max(min(abs(ax - 0.82 + (v + 0.74) * 0.3), abs(v + 0.74 - (ax - 0.82) * 0.3)) - 0.012, hypot(ax - 0.82, v + 0.74) - 0.16), 0.03, 9);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#1c1618', mouth: '#1e1214' } });

// --- Goldenstar Keycap: Apex ---------------------------------------------------------------------------------------------------------
// The unicorn as a giant reptile in armour: a rough stone dome set in an angular brow, red eyes in the shadow under it,
// a cracked slab of a snout over a bare jawbone, and ribbed hoses clamped down both sides with two pipes at the back.

const APEX_BROW = [0, 0.2, 0.24, 0.24, 0.88, 0.42, 0.82, 0.98, 0.5, 1.08, 0, 1.06];
const APEX_SNOUT = [0, 0.4, 0.4, 0.36, 0.86, 0.28, 0.86, -0.28, 0.66, -0.5, 0.4, -0.5, 0.3, -0.6, 0, -0.62];

model('201dc0a3', 'Goldenstar Keycap', 'Apex', 'body dome eye jaw tooth horn hose clamp claw hole', { dome: 'body', hose: 'body', horn: 'jaw', tooth: 'jaw', claw: 'horn', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.18, 0.24, 0.2), 0);
  if (dist() > 1.0) return dist() - 0.88;
  if (n < -0.5) return dist();
  // Hoses down the sides, gold clamps on them.
  if (ax > 0.6) {
    for (const [a, c, f] of [[0.98, -0.12, 0], [0.92, 0.14, 0.5]]) {
      const h = tube(ax, v, n, [a - 0.1, 0.76, c, 0.11, a + 0.02, 0.4, c, 0.115, a + 0.04, -0.1, c + 0.02, 0.115, a, -0.6, c, 0.11, a - 0.08, -0.9, c - 0.04, 0.1]);
      add(h < 0.05 ? h - 0.02 * sin(v * 60) : h, 6);
      add(max(h - 0.035, min(abs(v - 0.5 + f), abs(v + 0.28 + f * 0.7)) - 0.06), 7);
    }
  }
  if (x < -0.5 && v > 0.3) for (const [a, b] of [[-0.98, 0.94], [-0.74, 1.08]]) {
    const d = limb(x, v, n, a, b - 0.5, 0, a, b, 0.24, 0.13, 0.14);
    add(d, 6);
    carve(limb(x, v, n, a, b, 0.3, a, b + 0.05, 0.5, 0.075), 0.02, 9);
  }
  if (v > 0.6) {
    if (x > 0) starEar(ax, v, n, STAR_EAR, 0.16, 0, 9);
    add(starHorn(x, v, n, [0, 1.02, 0.46], [0, 1.4, 0.6], 0.15), 5);
  }
  if (n > 0) {
    // Snout: flat planes, a ridge down the middle, cracks.
    add(smax(poly(ax, v, APEX_SNOUT) - 0.02, max(n + 0.62 * v - 0.86 + 0.42 * ax, n - 0.98 + 0.36 * ax), 0.04), 0);
    if (dist() < 0.05 && v < 0.3) carve(min(line(x, v, 0.04, 0.12, 0.3, -0.24, 0.014), line(x, v, 0.3, -0.24, 0.5, -0.3, 0.012), line(x, v, -0.4, -0.02, -0.06, -0.2, 0.014), line(x, v, -0.56, -0.24, -0.2, -0.36, 0.012)), 0.04, 9);
    carve(egg(ax - 0.13, v + 0.44, n - 1.02, 0.06, 0.045, 0.08), 0.03, 9);
    // Eyes sunk under the brow.
    carve(egg(ax - 0.54, v - 0.2, n - 0.66, 0.28, 0.17, 0.22), 0.04, 9);
    add(egg(ax - 0.54, v - 0.17, n - 0.54, 0.23, 0.16, 0.17), 2);
    const b = poly(ax, v, APEX_BROW);
    add(smax(b - 0.02, n - 0.9 + 0.3 * ax + 0.5 * max(0, v - 0.42), 0.05), 0);
    // The dome in its groove.
    const g = hypot(x / 0.56, (v - 0.76) / 0.3);
    if (g < 1.4) {
      carve(max(abs(g - 1) * 0.3 - 0.02, 0.4 - n), 0.03, 9);
      add(egg(x, v - 0.76, n - 0.4, 0.54, 0.29, 0.38), 1);
      if (material() === 1 && dist() < 0.05) swell(0.07 * (noise(x * 9, v * 9, n * 9, 11) - 0.5));
    }
    // Jawbone: a trough of bone round the snout, chipped along the edge, teeth standing in it.
    if (v < 0) {
      const j = tube(ax, v, n, [0.84, -0.46, 0.38, 0.09, 0.7, -0.64, 0.52, 0.14, 0.4, -0.76, 0.7, 0.17, 0, -0.8, 0.8, 0.17]);
      add(j < 0.04 ? j - 0.05 * (noise(x * 6, v * 6, n * 6, 7) - 0.5) : j, 3);
      add(egg(x, v + 1.04, n - 0.44, 0.13, 0.08, 0.1), 3);
      add(limb(every(x, 5, 0.105), v, n, 0, -0.68, 0.94, 0, -0.55, 0.96, 0.05, 0.04), 4);
      for (const [a, b2, c, r] of [[0.36, -0.64, 0.84, 0.095], [0.66, -0.52, 0.62, 0.08], [0.82, -0.42, 0.48, 0.08]]) add(limb(ax, v, n, a, b2, c, a, b2 + 0.17, c + 0.05, r, 0.045), 4);
    }
  }
  if (v < -0.3) {
    add(limb(ax, v, n, 0.7, -0.96, 0.1, 0.84, -0.74, 0.4, 0.2, 0.2), 0);
    for (const [a, b] of [[0.98, -0.66], [0.84, -0.88], [0.68, -0.94]]) add(limb(ax, v, n, a - 0.04, b + 0.03, 0.44, a, b - 0.06, 0.6, 0.08, 0.05), 8);
    add(egg(ax - 0.24, v + 1.0, n - 0.14, 0.3, 0.13, 0.22), 0);
  }
  if (material() === 0 && dist() < 0.03) swell(0.03 * (noise(x * 7, v * 7, n * 7, 3) - 0.5));
  return dist();
}, { step: 0.62, defaults: { hole: '#17171b' } });

import { onKey as b4Key, traced as b4Traced } from '../art/faces.js';

// --- Goldenstar Keycap: Gurokawa: Sweet Nightmare ------------------------------------------------------------------
// Four sweet monsters on soft cubes and a key to go with them. Bimorphis is a cat torn in two: strings of goo hold the
// halves together, the left with an eye and a stitched mouth, the right with three mouths one above the other.

const [GU_BODY, GU_FUR, GU_EAR, GU_EYE, GU_IRIS, GU_LID, GU_NOSE, GU_TOOTH, GU_MOUTH, GU_TONGUE, GU_GUT, GU_STRAND, GU_PAW] = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12];

/** The cube they all share. */
const guroCube = (x, y, z, h = 1.24) => { begin(); add(wedge(x, y, z, 0.94, 0.3, h, 0.36, 0.24), GU_BODY); };
/** A fringe of short tufts lying along the outline |x|, v: 0…1, pointed. */
const guroTufts = (a, k) => { const f = a * k; return 1 - abs(f - floor(f) - 0.5) * 2; };
const guroEar = (x, v, n, pts, m, inner, n0 = 0.12) => {
  const e = poly(x, v, pts) - 0.03;
  if (e > 0.2) return;
  add(smax(e, abs(n - n0) - 0.13, 0.08), m);
  carve(max(e + 0.1, n0 + 0.06 - n), 0.05, inner);
};
/** A mouth with a rim, a row of round teeth along its upper edge and a tongue. */
const guroMouth = (x, v, n, a, b, teeth, r) => {
  const d = disc(x, v, a, b);
  if (d > 0.25) return;
  melt(hypot(d - 0.05, n - 0.44) - 0.085, 0.06, GU_BODY);
  carve(max(d, 0.22 - n), 0.03, GU_MOUTH);
  for (let i = 0; i < teeth; i++) { const t = PI * (0.04 + (0.92 * i) / (teeth - 1)); add(egg(x - (a - r * 0.5) * cos(t), v - (b - r * 0.4) * sin(t), n - 0.44, r, r * 1.1, r * 1.1), GU_TOOTH); }
};

const guroBimorphis = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  guroCube(x, y, z);
  if (dist() > 0.5) return dist() - 0.36;
  if (dist() < 0.1 && ax > 0.7) { const f = guroTufts(v * 1.1 + ax * 0.3, 5); swell(0.045 * f); if (ax > 0.84 - 0.13 * f) paint(-1, GU_FUR); }
  if (n > -0.3) {
    guroEar(x, v, n, [-1.0, 1.04, -0.98, 0.6, -0.62, 0.8], GU_EAR, GU_EAR);
    guroEar(x, v, n, [0.98, 1.1, 0.96, 0.62, 0.52, 0.84], GU_EAR, GU_EAR);
  }
  if (n > 0) {
    // Tufts along the crown too.
    if (v > 0.8 && dist() < 0.1 && material() === GU_BODY) { const f = guroTufts(x, 5); swell(0.04 * f); if (v > 0.92 - 0.1 * f) paint(-1, GU_FUR); }
    // The rent between the halves: x of its two edges, and how far this point is inside.
    const l = -0.4 + 0.1 * v * v - 0.14 * v, r = 0.02 + 0.06 * v, mid = (l + r) / 2 + 0.02;
    if (ax > 0.7 && dist() < 0.1 && material() === GU_BODY) { const f = guroTufts(v + ax * 0.3, 5); swell(0.045 * f); if (ax > 0.86 - 0.12 * f) paint(-1, GU_FUR); }
    melt(egg(x + 0.74, v + 0.02, n - 0.26, 0.42, 0.86, 0.26), 0.08, GU_BODY);
    melt(egg(x - 0.42, v + 0.05, n - 0.26, 0.5, 0.9, 0.26), 0.08, GU_BODY);
    carve(max(l - x, x - r, 0.26 - n, abs(v) - 1.1), 0.04, GU_GUT);
    if (x > l - 0.16 && x < r + 0.16) {
      // Strings, thick where they leave the edge and thin in the middle.
      const s = 0.21, i = clamp(round((v + 0.02 * sin(x * 9)) / s), -4, 4), w = v - i * s - 0.05 * sin(i * 2.3) * (x - mid) * 6, u = abs(x - mid) / 0.24;
      add(max(hypot(w, n - 0.3 - 0.1 * u) - 0.028 - 0.055 * u * u, u - 1.15), GU_STRAND);
    }
    if (x < l + 0.1) {
      // Left half: a wide eye, half a nose, a whisker pad and a mouth sewn up with thick yarn.
      add(egg(x + 0.77, v - 0.1, n - 0.42, 0.25, 0.27, 0.12), GU_LID);
      add(smax(egg(x + 0.79, v - 0.24, n - 0.46, 0.2, 0.17, 0.12), 0.24 - v, 0.03), GU_PAW);
      add(egg(x + 0.77, v - 0.1, n - 0.5, 0.165, 0.185, 0.1), GU_EYE);
      if (material() === GU_EYE) paint(max(abs(hypot(x + 0.77, v - 0.1) - 0.085) - 0.032, -1), GU_IRIS);
      add(egg(x + 0.76, v - 0.56, n - 0.42, 0.085, 0.1, 0.07), GU_LID);
      melt(egg(x + 0.62, v + 0.26, n - 0.42, 0.24, 0.17, 0.16), 0.06, GU_BODY);
      add(egg(x + 0.5, v + 0.03, n - 0.54, 0.1, 0.1, 0.09), GU_NOSE);
      add(limb(x, v, n, -0.92, -0.56, 0.34, -0.28, -0.8, 0.44, 0.09, 0.08) + 0.018 * sin(x * 52 + v * 20), GU_PAW);
    } else if (x > r - 0.1) {
      melt(egg(x - 0.12, v + 0.4, n - 0.44, 0.2, 0.22, 0.14), 0.06, GU_BODY);
      add(egg(x - 0.02, v + 0.1, n - 0.54, 0.1, 0.12, 0.09), GU_NOSE);
      guroMouth(x - 0.36, v - 0.66, n, 0.17, 0.11, 4, 0.06);
      guroMouth(x - 0.5, v - 0.12, n, 0.3, 0.26, 6, 0.082);
      guroMouth(x - 0.52, v + 0.64, n, 0.27, 0.2, 5, 0.078);
      add(limb(x, v, n, 0.52, 0.1, 0.24, 0.64, -0.06, 0.44, 0.1, 0.11), GU_TONGUE);
      add(limb(x, v, n, 0.52, -0.68, 0.36, 0.54, -0.86, 0.54, 0.15, 0.14), GU_TONGUE);
      add(limb(x, v, n, 0.34, 0.6, 0.34, 0.42, 0.56, 0.46, 0.05, 0.05), GU_TONGUE);
    }
  }
  return dist();
};

/** Shigan: a grin from ear to ear, four eyes and a snout, fur all round and the skull split along the top. */
const guroShigan = (mitt, belly) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  guroCube(x, y, z);
  if (dist() > 0.5) return dist() - 0.36;
  if (n > -0.3) guroEar(ax, v, n, [0.98, 1.1, 1.0, 0.5, 0.5, 0.82], GU_EAR, GU_EAR);
  if (n > 0) {
    // A wreath of tufts, then the bald face in it.
    const a = atan2(x, v - 0.08), r = hypot(x * 0.98, (v - 0.1) * 1.06);
    if (v > -0.74) { melt(egg(x, v - 0.06, n - 0.1, 0.99, 0.86, 0.4), 0.06, GU_FUR); if (material() !== GU_EAR && dist() < 0.12 && r > 0.6) { const j = floor(r / 0.15), f = guroTufts(a + 0.09 * (j & 1), 4.4); swell(0.085 * sqrt(f) * (1 - (r / 0.15 - j) * 0.5) - 0.04); paint(-1, GU_FUR); } }
    melt(egg(x, v - 0.22, n - 0.26, 0.74, 0.66, 0.32), 0.05, GU_BODY);
    if (dist() > 0.5) return dist() - 0.36;
    melt(tube(ax, v, n, [0.12, 0.98, 0.32, 0.12, 0.3, 0.66, 0.5, 0.13, 0.42, 0.36, 0.5, 0.12]), 0.08, GU_BODY);
    // The split along the forehead, laced with goo.
    const w = 0.09 + 0.05 * clamp(v - 0.3);
    if (v > 0.26) { carve(max(ax - w, 0.42 - n), 0.03, GU_GUT); add(max(hypot(every(v - 0.68, 5, 0.15), n - 0.48) - 0.032 - 0.3 * x * x * 6, ax - 0.12), GU_STRAND); }
    // Eyes, two on each side, each with a mark over it.
    for (const [p, q, k] of [[0.36, 0.72, 0.125], [0.49, 0.34, 0.165]]) {
      add(egg(ax - p, v - q, n - 0.5, k * 1.3, k * 1.2, 0.12), GU_LID);
      add(egg(ax - p, v - q, n - 0.56, k, k, 0.11), GU_IRIS);
      paint(max(disc(ax - p + 0.01, v - q, k * 0.46, k * 0.55), 0.5 - n), GU_EYE);
    }
    add(egg(ax - 0.26, v - 0.93, n - 0.46, 0.09, 0.07, 0.07), GU_NOSE);
    add(egg(ax - 0.27, v - 0.52, n - 0.6, 0.09, 0.08, 0.06), GU_NOSE);
    // Grin.
    const top = v + 0.12 - 0.36 * x * x, low = v + 0.5 - 0.42 * x * x, grin = smax(smax(top, -low, 0.05), ax - 0.78, 0.05);
    melt(egg(x, v + 0.22, n - 0.36, 0.86, 0.44, 0.26), 0.05, GU_BODY);
    melt(hypot(grin - 0.05, n - 0.56 + 0.18 * x * x) - 0.075, 0.05, GU_BODY);
    carve(max(grin, 0.32 - n), 0.03, GU_MOUTH);
    if (grin < 0.06) {
      // Clenched teeth: a tusk at the left, then uppers and lowers locked in a zigzag.
      add(smax(grin + 0.035, n - 0.54 + 0.18 * x * x, 0.05), GU_TOOTH);
      const c = v + 0.31 - 0.39 * x * x, k = x < -0.3 ? 0.14 : 0.075, g = x < -0.3 ? 2.6 : 5, z1 = (guroTufts(x + 0.3, g) - 0.5) * 2 * k;
      if (material() === GU_TOOTH && dist() < 0.05) sink(abs(c - z1) * 0.6 - 0.021, 0.07, GU_MOUTH, 0.02);
    }
    add(tube(x, v, n, [0.36, -0.36, 0.5, 0.11, 0.58, -0.28, 0.56, 0.14, 0.72, -0.04, 0.52, 0.14, 0.66, 0.08, 0.52, 0.1]), GU_TONGUE);
    // Snout.
    add(smax(egg(x, v - 0.12, n - 0.66, 0.31, 0.21, 0.2), n - 0.82, 0.05), GU_PAW);
    if (material() === GU_PAW) sink(disc(ax - 0.12, v - 0.11, 0.06, 0.09), 0.08, GU_MOUTH, 0.02);
    if (v < -0.4) {
      // Fringe under the chin, a sweet-wrapper belly, two mitts.
      const c = v + 0.62 - 0.1 * x * x;
      add(egg(x, c, n - 0.3, 0.6, 0.12, 0.22) - 0.05 * guroTufts(x, 7), GU_GUT);
      if (v < -0.72 && material() === GU_BODY) { const g = noise(x * 3.4, v * 5, 1, 5); paint(-1, g < belly ? GU_PAW : g < 0.58 ? GU_FUR : mitt); }
      const b = egg(ax - 0.68, v + 0.74, n - 0.32, 0.27, 0.19, 0.22);
      add(b + (b < 0.06 ? 0.025 * sin((ax + v * 0.4) * 36) : 0), mitt);
    }
  }
  return dist();
};

const OPTIGON_EYES = [[-0.42, 0.32, 0.33, -0.2, 0.0, 0.13], [0.06, 0.55, 0.23, 0.0, 0.02, 0.1], [0.38, 0.14, 0.29, 0.02, 0.0, 0.12], [-0.28, 0.72, 0.15, -0.03, 0.03, 0.075], [0.48, 0.5, 0.18, 0.07, 0.03, 0.08], [-0.05, -0.08, 0.2, 0.0, -0.05, 0.09], [-0.4, -0.18, 0.18, 0.0, -0.03, 0.09], [0.44, -0.23, 0.18, 0.02, -0.02, 0.08], [-0.04, 0.24, 0.2, 9, 9, 0]];
/** Optigon: a cat whose face has frothed up into a bunch of glassy eyes; its belly is open and its brain shows. */
const guroOptigon = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  guroCube(x, y, z);
  if (dist() > 0.5) return dist() - 0.36;
  if (n > -0.3) {
    guroEar(ax, v, n, [0.92, 1.14, 1.0, 0.5, 0.42, 0.8], GU_PAW, GU_EAR, 0.16);
    const b = egg(x, v - 0.9, n - 0.12, 0.42, 0.16, 0.24);
    add(b + (b < 0.06 ? 0.04 * sin(x * 24 + 3 * sin(n * 12)) : 0), GU_LID);
  }
  if (n > 0) {
    const a = atan2(x, v - 0.2), f = guroTufts(a, 4.6);
    melt(egg(x, v - 0.14, n - 0.16, 0.92, 0.84, 0.42), 0.04, GU_BODY);
    if (dist() < 0.1) { const r = hypot(x, (v - 0.14) * 1.1); if (material() === GU_BODY) { swell(0.05 * f * smooth(0.7, 0.86, r) * smooth(-0.75, -0.5, v) * smooth(0, 0.2, n) + 0.02 * (noise(x * 11, v * 11, n * 8, 3) - 0.5)); if (r > 0.98 - 0.16 * f && v > -0.6) paint(-1, GU_FUR); } }
    if (dist() > 0.5) return dist() - 0.34;
    for (const [p, q, r, i, j, k] of OPTIGON_EYES) {
      const d = ball(x - p, v - q, n - 0.44, r);
      if (d < dist() + 0.02) { melt(d, 0.02, GU_EYE); if (d < 0.02 && material() === GU_EYE) paint(disc(x - p - i, v - q - j, k * 0.92, k), GU_IRIS); }
    }
    // A heart for a nose, two fangs under the lip.
    add(smax(egg(ax - 0.06, v + 0.43, n - 0.62, 0.1, 0.1, 0.1), -n, 0.02), GU_NOSE);
    add(limb(x, v, n, 0, -0.45, 0.62, 0, -0.54, 0.6, 0.085, 0.04), GU_NOSE);
    melt(egg(ax - 0.2, v + 0.56, n - 0.42, 0.26, 0.15, 0.16), 0.06, GU_BODY);
    add(limb(ax, v, n, 0.32, -0.62, 0.46, 0.33, -0.8, 0.5, 0.07, 0.012), GU_TOOTH);
    if (v < -0.4) {
      // Guts in fat loops, mitts holding the edge, a knitted band round one wrist.
      const g = v + 0.92 + 0.05 * sin(x * 16), q = every(x, 6, 0.24);
      add(min(egg(q, v + 0.8, n - 0.28, 0.14, 0.1, 0.16), egg(every(x, 5, 0.24), v + 0.98, n - 0.26, 0.14, 0.1, 0.16)), GU_GUT);
      if (material() === GU_GUT && dist() < 0.04) sink(abs(g) - 0.016, 0.04, GU_MOUTH, 0.01);
      const b = min(egg(ax - 0.64, v + 0.72, n - 0.42, 0.23, 0.21, 0.24), 9);
      add(b, GU_PAW);
      if (material() === GU_PAW && b < 0.03 && v < -0.7) sink(abs(abs(ax - 0.64) - 0.075) - 0.018, 0.05, GU_PAW, 0.02);
      if (x > 0) { const c = hypot(hypot((x - 0.86) * 1.0, v + 0.84) - 0.13, n - 0.3) - 0.1; add(c + (c < 0.06 ? 0.022 * sin((x + v) * 46) : 0), GU_STRAND); }
    }
  }
  return dist();
};

/** Eviscera: an owl's mask with a parrot's beak and blossoms for ears over a heap of guts; ribs show at the bottom. */
const guroEviscera = (star) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  guroCube(x, y, z, 1.28);
  if (dist() > 0.5) return dist() - 0.36;
  if (n > 0 && v < 0.1) {
    // Guts: three fat ropes winding from side to side.
    if (v > -0.7 && dist() < 0.1) paint(-1, GU_GUT);
    for (let i = 0; i < 3; i++) {
      const q = v + 0.17 + i * 0.2, w = 0.07 * sin(x * 14 + i * 2.4), d = hypot((q - w) * 0.76, n - 0.38 + 0.2 * x * x + i * 0.03) - 0.125;
      add(max(d, ax - 0.98), GU_GUT);
      if (d < 0.03 && material() === GU_GUT) { if (star) { if ((i + round(x * 2.2 + i * 0.4)) & 1) paint(-1, GU_TONGUE); sink(abs(q - w + 0.03 * sin(x * 14)) - 0.018, 0.04, GU_MOUTH, 0.01); } else paint(abs((q - w) * 0.76 - 0.01) - 0.045, GU_TONGUE); }
    }
    // Ribs, curving away from a green middle.
    if (v < -0.6) for (const [h, w] of [[0.78, 0.32], [0.94, 0.3], [1.1, 0.24]]) add(max(hypot(v + h - 0.12 * x * x, n - w + 0.1 * x * x) - 0.065, 0.14 - ax, ax - 0.92), GU_TOOTH);
    if (v < -0.7 && material() === GU_BODY && ax > 0.16) paint(-1, star ? GU_PAW : GU_MOUTH);
  }
  if (n > -0.4) {
    // The mask with its fringe of feathers.
    const a = atan2(x, v - 0.36), f = guroTufts(a, 6.4), r = hypot(x * 0.92, v - 0.36), m = egg(x, v - 0.36, n - 0.18, 0.98, 0.7, 0.44);
    add(m < 0.15 ? m - 0.07 * f * smooth(0.5, 0.66, r) : m, GU_BODY);
    if (material() === GU_BODY) paint(0.64 - 0.1 * f - r + 1.1 * max(0, v - 0.3), GU_FUR);
    // Blossoms.
    const p = ax - 0.68, q = v - 0.84, t = atan2(q, p), b = hypot(p, q), k = abs(sin(t * 2.5 + 0.4));
    add(smax(b - 0.24 - 0.07 * k, abs(n - 0.24 - b * 0.7) - 0.07 - 0.06 * k, 0.05), GU_EAR);
    if (material() === GU_EAR) paint(b - 0.13 - 0.06 * k, GU_LID);
  }
  if (n > 0) {
    for (const [p, q, g, h, k] of [[0.19, 0.66, 0.13, 0.09, 0.06], [0.48, 0.32, 0.25, 0.185, 0.14]]) {
      const c = ax - p, d = v - q, u = c * 0.95 + d * 0.3, w = d * 0.95 - c * 0.3;
      melt(egg(u, w, n - 0.5, g * 1.18, h * 1.25, 0.12), 0.04, GU_BODY);
      add(egg(u, w, n - 0.54, g, h, 0.12), GU_IRIS);
      const e = hypot(c, d);
      if (p < 0.3) paint(max(e - k, 0.5 - n), GU_EYE);
      else if (star) { const o = abs(u), i = abs(w), c4 = (sqrt(o) + sqrt(i * 1.5)) ** 2; if (c4 < 0.3) paint(0.5 - n, GU_EYE); }
      else if (e < k) { const s = (atan2(d, c) / (2 * PI) + e / 0.075); if (s - floor(s) < 0.58) paint(0.5 - n, GU_EYE); }
    }
    // Beak: a ridge with two slits, hooked over the guts.
    add(smax(egg(x, v + 0.04, n - 0.52, 0.28, 0.33, 0.36), -0.38 - v, 0.05), GU_NOSE);
    add(limb(x, v, n, 0, 0.12, 0.66, 0, -0.3, 0.76, 0.12, 0.07), GU_NOSE);
    if (material() === GU_NOSE) sink(min(line(ax, v, 0.09, 0.08, 0.13, -0.02, 0.022), line(ax, v, 0.02, -0.27, 0.16, -0.22, 0.018)), 0.05, GU_MOUTH, 0.01);
  }
  return dist();
};

/** The key that goes with them: pink skin torn open over a brain, an eye in the front and two pills on the corner. */
const guroKey = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0.02, 1.08), GU_BODY);
  const skin = x * 0.92 - 0.24 - 0.24 * y * (z > 0.9 ? 1 : 0) + 0.1 * noise(y * 5, z * 5, 1, 4) - 0.5 * smooth(-0.2, 0.3, y) * smooth(0.8, 1, z) + 0.9 * smooth(0.5, 0.7, y);
  if (dist() < 0.12) {
    if (skin > 0) {
      // Folds of brain: broad pale worms with dark grooves between them.
      const a = noise(x * 2.6 + 3, y * 2.6, z * 2.6, 8), b = noise(x * 2.6, y * 2.6 + 7, z * 2.6, 9), f = sin(a * 17 + b * 9);
      swell(-0.02 + 0.06 * smooth(-0.6, 0.3, f));
      paint(-1, f < -0.35 ? GU_GUT : b > 0.56 ? GU_LID : GU_STRAND);
    } else {
      swell(0.05 * smooth(-0.14, -0.02, skin));
      // Creases running over the edge.
      const d = min(line(x, z > 0.95 ? y : -0.76 - (1.0 - z), -0.5, -0.4, -0.16, -1.2, 0.02), line(x, z > 0.95 ? y : -0.76 - (1.0 - z), 0.1, -0.62, 0.02, -1.0, 0.015));
      if (y < -0.3) swell(-0.03 * smooth(0.06, 0, d));
    }
  }
  if (y < -0.4) {
    // An eye in a tear of the front.
    const u = (x + 0.12) / 1.2, w = (z - 0.52) / 1.2, t = min(disc(u, w, 0.3, 0.33), poly(u, w, [0.1, 0.24, 0.56, 0.06, 0.1, -0.24])), q = y + 0.88 - 0.24 * (z - 0.5);
    melt(hypot(t - 0.03, q + 0.03) - 0.05, 0.05, GU_BODY);
    carve(max(t, -q - 0.3, q - 0.14), 0.02, GU_GUT);
    add(egg(u, w, q - 0.04, 0.29, 0.32, 0.18), GU_EYE);
    if (material() === GU_EYE) paint(min(poly(u, w, [0.12, 0.2, -0.17, -0.02, -0.01, -0.02, -0.1, -0.22, 0.18, 0.04, 0.02, 0.04]) - 0.012, max(abs(sin(atan2(w, u) * 4.5 + 5 * hypot(u, w))) - 0.3, 0.24 - hypot(u, w))), GU_IRIS);
  }
  if (z > 0.95) {
    add(limb(x, y, z, -0.62, -0.38, 1.28, -0.32, -0.24, 1.34, 0.12, 0.12), GU_TOOTH);
    add(limb(x, y, z, -0.46, -0.56, 1.18, -0.16, -0.46, 1.18, 0.13, 0.13), GU_PAW);
    if (material() === GU_PAW && dist() < 0.03) swell(0.015 * sin((x + y * 0.3) * 40));
  }
  return dist();
};

/** Fur combed outwards from (cx, cy): grooves that run along it, a little wavy. */
const b4Fur = (x, v, n, cx, cy, h) => swell(h * sin(atan2(v - cy, x - cx) * 21 + 2.4 * noise(x * 4 + 9, v * 4 + 9, n * 4 + 9, 5)));

/** Optigon peeled: a skull under a hood of pulled-back fur, a coil in its eye socket, teeth bared over ribs and guts. */
const b4Peel = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  guroCube(x, y, z, 1.16);
  if (dist() > 0.7) return dist() - 0.55;
  if (v > 0.3 && n > -0.6) { melt(egg(x, v - 0.6, n - 0.02, 0.92, 0.5, 0.5), 0.1, GU_BODY); if (dist() < 0.08) b4Fur(x, v, n, 0, 0, 0.035); }
  if (n > -0.2 && v < 0.5) add(egg(ax - 0.98, v - 0.1, n - 0.14, 0.12, 0.24, 0.18), GU_EAR);
  if (n > 0) {
    // Ribs with raw flesh between them, over a green lip at the bottom.
    if (v < -0.34 && v > -0.95 && dist() < 0.1) paint(-1, GU_GUT);
    if (v < -0.35) {
      add(max(hypot(v + 0.62, n - 0.4) - 0.2, ax - 0.72), GU_GUT);
      for (const a of [0.2, 0.5, 0.8]) add(tube(ax, v, n, [a * 0.9, -0.5, 0.54, 0.075, a + 0.02, -0.72, 0.5, 0.075, a * 0.98, -0.94, 0.36, 0.05]), GU_PAW);
      add(max(hypot(v + 1.0, n - 0.3) - 0.11, ax - 0.86), GU_BODY);
    }
    // Skull: pink cranium, green muzzle with a hook at its end, a row of teeth and two pairs of fangs.
    add(egg(x, v - 0.16, n - 0.3, 0.76, 0.62, 0.42), GU_PAW);
    if (dist() < 0.05 && v > 0.42 && v < 0.74 && n > 0.3) paint(-1, GU_MOUTH);
    melt(egg(x, v + 0.24, n - 0.46, 0.62, 0.25, 0.36), 0.08, GU_BODY);
    melt(limb(x, v, n, 0, 0.02, 0.74, 0, -0.16, 0.92, 0.14, 0.18), 0.1, GU_BODY);
    add(limb(x, v, n, 0, -0.06, 1.0, 0, -0.32, 1.16, 0.12, 0.02), GU_NOSE);
    add(ball(every(x, 9, 0.135), v + 0.4 - 0.2 * x * x, n - 0.74 + 0.5 * x * x, 0.08), GU_TOOTH);
    add(limb(ax, v, n, 0.2, -0.34, 0.84, 0.25, -0.68, 0.94, 0.09, 0.012), GU_NOSE);
    add(limb(ax, v, n, 0.5, -0.32, 0.64, 0.56, -0.56, 0.72, 0.075, 0.012), GU_NOSE);
    // The open socket.
    const p = x - 0.38, q = v - 0.14, r = hypot(p, q);
    if (r < 0.4) { carve(egg(p, q, n - 0.8, 0.24, 0.22, 0.24), 0.04, GU_IRIS); if (dist() < 0.04 && n < 0.72) { const s = atan2(q, p) / (2 * PI) + r / 0.14; if (r < 0.2 && s - floor(s) < 0.42) paint(-1, GU_EYE); } }
    // The hood's rim, and a flap of it over the other eye.
    const h = tube(x, v, n, [-0.94, 0.0, 0.3, 0.13, -0.78, 0.44, 0.52, 0.19, -0.3, 0.7, 0.66, 0.2, 0.3, 0.76, 0.7, 0.19, 0.76, 0.56, 0.54, 0.17, 0.96, 0.12, 0.28, 0.1]);
    add(h + (h < 0.08 ? 0.035 * sin(x * 17 + v * 15) : 0), GU_FUR);
    const f = min(egg(x + 0.56, v - 0.1, n - 0.5, 0.36, 0.38, 0.24), limb(x, v, n, -0.36, 0.5, 0.64, -0.26, 0.16, 0.72, 0.2, 0.12));
    add(f + (f < 0.08 ? 0.03 * sin(x * 24 + v * 9) : 0), GU_FUR);
    add(egg(x + 0.6, v - 0.04, n - 0.66, 0.21, 0.23, 0.16), GU_LID);
    if (material() === GU_LID) { paint(disc(x + 0.6, v - 0.04, 0.14, 0.16), GU_TONGUE); paint(min(disc(x + 0.62, v - 0.12, 0.06, 0.045), disc(x + 0.6, v + 0.04, 0.08, 0.032)), GU_LID); }
  }
  return dist();
};

/** The pastel one: shaggy all over, wet eyes wherever there is room, a bare nose hole, and a row of milk teeth over the guts. */
const b4Shag = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  guroCube(x, y, z, 1.2);
  if (dist() > 0.6) return dist() - 0.48;
  if (n <= 0 && n > -0.5 && v > -0.4) { if (dist() < 0.06) { b4Fur(x, v, n, 0, 0, 0.04); paint(-1, v > 0.5 ? GU_EAR : GU_PAW); } }
  // A green horn in a tuft on the crown.
  add(egg(x + 0.04, v - 0.96, n - 0.12, 0.2, 0.14, 0.2), GU_PAW);
  add(limb(x, v, n, -0.04, 0.98, 0.16, -0.06, 1.24, 0.22, 0.12, 0.02), GU_NOSE);
  if (n > 0) {
    if (v < -0.36) {
      // Pink guts between green ribs.
      if (dist() < 0.1) paint(-1, GU_GUT);
      const q = every(v + 0.78, 2, 0.2);
      add(max(hypot(q + 0.012 * sin(x * 11), n - 0.3) - 0.105, ax - 0.8), GU_GUT);
      for (const a of [-0.88, -0.62, -0.34, 0.86]) add(tube(x, v, n, [a, -0.5, 0.42, 0.06, a * 1.02, -0.74, 0.5, 0.07, a * 0.8, -0.98, 0.4, 0.06]), GU_STRAND);
      add(ball(every(x + 0.28, 7, 0.16), v + 0.56, n - 0.56, 0.095), GU_TOOTH);
      add(limb(x, v, n, 0.12, -0.44, 0.6, 0.24, -0.82, 0.68, 0.085, 0.015), GU_TOOTH);
      add(limb(x, v, n, -0.12, -0.46, 0.6, -0.02, -0.74, 0.66, 0.07, 0.015), GU_TOOTH);
      add(limb(x, v, n, 0.84, -0.3, 0.44, 0.92, -0.66, 0.5, 0.08, 0.015), GU_TOOTH);
    }
    // The coat: salmon over lavender over raspberry, hanging in points along its edge.
    const e = 0.36 + 0.09 * abs(sin(x * 9 + 0.6)) + (x > 0.02 && x < 0.24 ? 0.1 : 0);
    add(smax(egg(x, v - 0.2, n - 0.12, 1.0, 0.86, 0.46), -v - e, 0.06), GU_BODY);
    if (dist() < 0.08) {
      b4Fur(x, v, n, 0.26, 0.24, v < 0.06 ? 0.026 : 0.045);
      if (material() === GU_BODY) { const w = 0.1 * noise(x * 5 + 9, v * 5 + 9, 1, 3); if (v < 0.04 + w) paint(-1, GU_FUR); else if (hypot(x - 0.1, v - 0.1) > 0.76 + w) paint(-1, GU_EAR); }
    }
    // Eyes, each in a wet almond.
    const eye = (a, b, r, k, s, d, m) => { const p = (x - a) * cos(r) + (v - b) * sin(r), q = (v - b) * cos(r) - (x - a) * sin(r), t = smax(hypot(p, q - s + k) - s, hypot(p, q + s - k) - s, 0.03); if (t < 0.2) { melt(hypot(t - 0.02, n - d) - 0.055, 0.03, GU_BODY); add(smax(t, n - d - 0.05 + 0.4 * hypot(p, q) ** 2, 0.04), m); } };
    eye(-0.36, 0.06, -0.1, 0.19, 0.5, 0.58, GU_IRIS);
    eye(-0.4, 0.56, 0.12, 0.13, 0.34, 0.5, GU_IRIS);
    eye(0.42, 0.66, -0.2, 0.13, 0.28, 0.46, GU_IRIS);
    eye(-0.88, -0.06, 1.4, 0.13, 0.3, 0.34, GU_IRIS);
    add(egg(x + 0.5, v - 0.04, n - 0.62, 0.145, 0.145, 0.07), GU_EYE);
    add(egg(x + 0.18, v - 0.07, n - 0.62, 0.105, 0.115, 0.07), GU_EYE);
    const u = x - 0.7, w = v - 0.24, r = hypot(u, w);
    add(egg(u, w, n - 0.4, 0.23, 0.21, 0.16), GU_PAW);
    if (material() === GU_PAW) { const s = atan2(w, u) / (2 * PI) + r / 0.15; if (s - floor(s) < 0.45) paint(-1, GU_IRIS); }
    // The nose hole: an arch, dark inside, with the two halves of the bone in it.
    const a = max(smax(abs(x - 0.44) - 0.22 + 0.5 * max(0, v + 0.12) ** 1.5, v - 0.12, 0.12), -0.5 - v);
    if (a < 0.2) {
      melt(hypot(a, n - 0.52) - 0.07, 0.04, GU_FUR);
      carve(max(a, 0.24 - n), 0.03, GU_MOUTH);
      add(limb(abs(x - 0.44), v, n, 0.05, 0.02, 0.34, 0.16, -0.44, 0.52, 0.06, 0.1), GU_TOOTH);
      add(egg(x - 0.44, v + 0.46, n - 0.5, 0.22, 0.12, 0.12), GU_TOOTH);
    }
  }
  return dist();
};

/** The key: clear resin over a drawing of eyes and drips, ripples on top and two pills on the corner. */
const b4GuroDrawing = b4Traced([
  1, 1, [-0.61, 0.11, -0.14, 0.12, -0.14, 0.74, -0.24, 1.06, -0.6, 1.04, -0.61, 0.66],
  1, 11, [0.03, 0.18, 0.45, 0.16, 0.48, 0.61, 0.34, 0.82, -0.02, 0.72, -0.22, 1.06, -0.37, 1.03, -0.11, 0.64],
  1, 11, [-0.59, 0.26, -0.3, 0.29, -0.31, 0.43, -0.49, 0.45, -0.59, 0.67, -0.66, 0.75],
  1, 1, [0.28, 0.95, 0.19, 1, 0.07, 1.01, -0.04, 0.98, -0.1, 0.92, -0.09, 0.85, 0, 0.8, 0.12, 0.79, 0.24, 0.82, 0.3, 0.88],
  1, 5, [-0.11, 0.03, -0.13, 0.22, -0.11, 0.38, -0.04, 0.36, -0.06, 0.21, -0.05, 0.02],
  1, 5, [-0.3, 0.35, -0.44, 0.39, -0.55, 0.48, -0.61, 0.68, -0.72, 0.96, -0.67, 0.98, -0.56, 0.7, -0.49, 0.51, -0.41, 0.45, -0.29, 0.42],
  1, 5, [-0.04, 0.15, -0.03, 0.37, 0.04, 0.51, 0.24, 0.54, 0.4, 0.43, 0.36, 0.37, 0.23, 0.47, 0.09, 0.45, 0.04, 0.34, 0.04, 0.14],
  1, 3, [0.27, 0.33, 0.2, 0.39, 0.13, 0.41, 0.07, 0.38, 0.05, 0.31, 0.07, 0.23, 0.14, 0.17, 0.21, 0.15, 0.28, 0.19, 0.3, 0.26],
  1, 5, [0.04, 0.8, 0.15, 0.77, 0.26, 0.89, 0.35, 0.99, 0.22, 1, 0.03, 0.99, -0.02, 0.93, 0.06, 0.78, 0, 0.76, -0.08, 0.93, 0, 1.03, 0.22, 1.05, 0.41, 1, 0.31, 0.86, 0.18, 0.72, 0.03, 0.74],
  1, 5, [-0.07, 0.7, -0.17, 0.81, -0.29, 0.83, -0.39, 0.77, -0.43, 0.65, -0.4, 0.5, -0.3, 0.37, -0.17, 0.33, -0.05, 0.4, -0.02, 0.55],
  1, 1, [-0.1, 0.68, -0.19, 0.77, -0.28, 0.79, -0.36, 0.74, -0.39, 0.64, -0.36, 0.52, -0.28, 0.42, -0.18, 0.39, -0.1, 0.44, -0.07, 0.56],
  1, 4, [-0.13, 0.67, -0.19, 0.73, -0.26, 0.75, -0.32, 0.72, -0.34, 0.64, -0.32, 0.55, -0.26, 0.48, -0.19, 0.46, -0.12, 0.5, -0.1, 0.58],
  1, 3, [-0.12, 0.56, -0.14, 0.59, -0.18, 0.6, -0.2, 0.58, -0.21, 0.55, -0.2, 0.51, -0.17, 0.48, -0.14, 0.47, -0.11, 0.48, -0.1, 0.52],
  1, 5, [-0.23, 0.91, -0.28, 0.95, -0.34, 0.96, -0.39, 0.93, -0.42, 0.88, -0.4, 0.82, -0.36, 0.78, -0.29, 0.77, -0.23, 0.8, -0.21, 0.85],
  1, 11, [-0.26, 0.88, -0.29, 0.91, -0.33, 0.92, -0.36, 0.9, -0.37, 0.87, -0.36, 0.83, -0.33, 0.8, -0.3, 0.8, -0.27, 0.82, -0.26, 0.85],
  2, 11, [-0.55, 0.17, -0.15, 0.13, -0.13, 0.85, -0.51, 0.96],
  2, 1, [-0.13, 0.4, 0.58, 0.28, 0.6, 1, -0.15, 1.03, -0.43, 0.98, -0.17, 0.82],
  2, 5, [-0.37, 0.48, -0.09, 0.38, 0.16, 0.41, 0.46, 0.41, 0.5, 0.35, 0.2, 0.34, -0.08, 0.3, -0.41, 0.42],
  2, 5, [-0.29, 0.59, -0.22, 0.82, -0.48, 0.96, -0.42, 1.05, -0.34, 1.03, -0.4, 0.97, -0.13, 0.82, -0.19, 0.56],
  2, 5, [-0.1, 0.84, -0.19, 1.03, -0.11, 1.03, -0.02, 0.83],
  2, 5, [0.11, 0.84, 0.07, 1.04, 0.15, 1.03, 0.2, 0.83],
  2, 5, [0.38, 0.66, 0.24, 0.92, 0.36, 1.06, 0.6, 0.94, 0.74, 0.7, 0.65, 0.71, 0.53, 0.94, 0.41, 1.02, 0.32, 0.9, 0.47, 0.66],
  2, 5, [0.35, 0.68, 0.25, 0.8, 0.1, 0.86, -0.04, 0.85, -0.14, 0.77, -0.16, 0.64, -0.06, 0.5, 0.11, 0.42, 0.28, 0.44, 0.37, 0.54],
  2, 1, [0.3, 0.68, 0.22, 0.77, 0.1, 0.82, -0.01, 0.81, -0.09, 0.75, -0.1, 0.64, -0.03, 0.54, 0.11, 0.47, 0.24, 0.49, 0.31, 0.57],
  2, 4, [0.25, 0.68, 0.19, 0.75, 0.1, 0.79, 0.02, 0.78, -0.04, 0.74, -0.04, 0.66, 0.01, 0.58, 0.11, 0.54, 0.2, 0.55, 0.26, 0.61],
  2, 3, [0.23, 0.59, 0.21, 0.62, 0.17, 0.64, 0.13, 0.64, 0.1, 0.62, 0.1, 0.58, 0.13, 0.55, 0.17, 0.53, 0.21, 0.53, 0.24, 0.56],
  0, 1, [0.52, -0.15, 0.32, -0.25, 0.04, -0.23, -0.2, -0.1, -0.32, 0.1, -0.27, 0.28, -0.06, 0.38, 0.21, 0.36, 0.46, 0.23, 0.57, 0.03],
  0, 11, [0.14, -0.31, 0.06, -0.41, -0.09, -0.47, -0.26, -0.48, -0.38, -0.42, -0.4, -0.33, -0.32, -0.23, -0.16, -0.17, 0.01, -0.16, 0.12, -0.22],
  0, 11, [0.53, 0.27, 0.47, 0.2, 0.36, 0.17, 0.26, 0.19, 0.19, 0.27, 0.19, 0.37, 0.25, 0.44, 0.36, 0.47, 0.46, 0.45, 0.53, 0.37],
  0, 5, [-0.24, -0.14, -0.05, -0.04, 0.05, -0.17, 0.26, -0.06, 0.44, -0.16, 0.48, -0.09, 0.26, 0.01, 0.05, -0.09, -0.05, 0.04, -0.27, -0.07],
  0, 5, [-0.06, 0.12, 0.1, 0.22, 0.22, 0.09, 0.43, 0.17, 0.57, 0.07, 0.61, 0.13, 0.44, 0.24, 0.24, 0.17, 0.11, 0.29, -0.1, 0.19],
  0, 5, [-0.36, -0.47, -0.18, -0.35, -0.03, -0.45, 0.18, -0.35, 0.3, -0.47, 0.55, -0.39, 0.53, -0.32, 0.31, -0.4, 0.18, -0.27, -0.03, -0.37, -0.18, -0.27, -0.4, -0.4],
  0, 5, [0.11, 0.43, 0.31, 0.35, 0.51, 0.45, 0.47, 0.52, 0.3, 0.42, 0.14, 0.5],
  3, 1, [0.61, 0.11, 0.14, 0.12, 0.14, 0.74, 0.24, 1.06, 0.6, 1.04, 0.61, 0.66],
  3, 11, [-0.03, 0.18, -0.45, 0.16, -0.48, 0.61, -0.34, 0.82, 0.02, 0.72, 0.22, 1.06, 0.37, 1.03, 0.11, 0.64],
  3, 11, [0.59, 0.26, 0.3, 0.29, 0.31, 0.43, 0.49, 0.45, 0.59, 0.67, 0.66, 0.75],
  3, 1, [-0.28, 0.95, -0.19, 1, -0.07, 1.01, 0.04, 0.98, 0.1, 0.92, 0.09, 0.85, 0, 0.8, -0.12, 0.79, -0.24, 0.82, -0.3, 0.88],
  3, 5, [0.11, 0.03, 0.13, 0.22, 0.11, 0.38, 0.04, 0.36, 0.06, 0.21, 0.05, 0.02],
  3, 5, [0.3, 0.35, 0.44, 0.39, 0.55, 0.48, 0.61, 0.68, 0.72, 0.96, 0.67, 0.98, 0.56, 0.7, 0.49, 0.51, 0.41, 0.45, 0.29, 0.42],
  3, 5, [0.04, 0.15, 0.03, 0.37, -0.04, 0.51, -0.24, 0.54, -0.4, 0.43, -0.36, 0.37, -0.23, 0.47, -0.09, 0.45, -0.04, 0.34, -0.04, 0.14],
  3, 3, [-0.27, 0.33, -0.2, 0.39, -0.13, 0.41, -0.07, 0.38, -0.05, 0.31, -0.07, 0.23, -0.14, 0.17, -0.21, 0.15, -0.28, 0.19, -0.3, 0.26],
  3, 5, [-0.04, 0.8, -0.15, 0.77, -0.26, 0.89, -0.35, 0.99, -0.22, 1, -0.03, 0.99, 0.02, 0.93, -0.06, 0.78, 0, 0.76, 0.08, 0.93, 0, 1.03, -0.22, 1.05, -0.41, 1, -0.31, 0.86, -0.18, 0.72, -0.03, 0.74],
  3, 5, [0.07, 0.7, 0.17, 0.81, 0.29, 0.83, 0.39, 0.77, 0.43, 0.65, 0.4, 0.5, 0.3, 0.37, 0.17, 0.33, 0.05, 0.4, 0.02, 0.55],
  3, 1, [0.1, 0.68, 0.19, 0.77, 0.28, 0.79, 0.36, 0.74, 0.39, 0.64, 0.36, 0.52, 0.28, 0.42, 0.18, 0.39, 0.1, 0.44, 0.07, 0.56],
  3, 4, [0.13, 0.67, 0.19, 0.73, 0.26, 0.75, 0.32, 0.72, 0.34, 0.64, 0.32, 0.55, 0.26, 0.48, 0.19, 0.46, 0.12, 0.5, 0.1, 0.58],
  3, 3, [0.12, 0.56, 0.14, 0.59, 0.18, 0.6, 0.2, 0.58, 0.21, 0.55, 0.2, 0.51, 0.17, 0.48, 0.14, 0.47, 0.11, 0.48, 0.1, 0.52],
  3, 5, [0.23, 0.91, 0.28, 0.95, 0.34, 0.96, 0.39, 0.93, 0.42, 0.88, 0.4, 0.82, 0.36, 0.78, 0.29, 0.77, 0.23, 0.8, 0.21, 0.85],
  3, 11, [0.26, 0.88, 0.29, 0.91, 0.33, 0.92, 0.36, 0.9, 0.37, 0.87, 0.36, 0.83, 0.33, 0.8, 0.3, 0.8, 0.27, 0.82, 0.26, 0.85],
  4, 11, [0.55, 0.17, 0.15, 0.13, 0.13, 0.85, 0.51, 0.96],
  4, 1, [0.13, 0.4, -0.58, 0.28, -0.6, 1, 0.15, 1.03, 0.43, 0.98, 0.17, 0.82],
  4, 5, [0.37, 0.48, 0.09, 0.38, -0.16, 0.41, -0.46, 0.41, -0.5, 0.35, -0.2, 0.34, 0.08, 0.3, 0.41, 0.42],
  4, 5, [0.29, 0.59, 0.22, 0.82, 0.48, 0.96, 0.42, 1.05, 0.34, 1.03, 0.4, 0.97, 0.13, 0.82, 0.19, 0.56],
  4, 5, [0.1, 0.84, 0.19, 1.03, 0.11, 1.03, 0.02, 0.83],
  4, 5, [-0.11, 0.84, -0.07, 1.04, -0.15, 1.03, -0.2, 0.83],
  4, 5, [-0.38, 0.66, -0.24, 0.92, -0.36, 1.06, -0.6, 0.94, -0.74, 0.7, -0.65, 0.71, -0.53, 0.94, -0.41, 1.02, -0.32, 0.9, -0.47, 0.66],
  4, 5, [-0.35, 0.68, -0.25, 0.8, -0.1, 0.86, 0.04, 0.85, 0.14, 0.77, 0.16, 0.64, 0.06, 0.5, -0.11, 0.42, -0.28, 0.44, -0.37, 0.54],
  4, 1, [-0.3, 0.68, -0.22, 0.77, -0.1, 0.82, 0.01, 0.81, 0.09, 0.75, 0.1, 0.64, 0.03, 0.54, -0.11, 0.47, -0.24, 0.49, -0.31, 0.57],
  4, 4, [-0.25, 0.68, -0.19, 0.75, -0.1, 0.79, -0.02, 0.78, 0.04, 0.74, 0.04, 0.66, -0.01, 0.58, -0.11, 0.54, -0.2, 0.55, -0.26, 0.61],
  4, 3, [-0.23, 0.59, -0.21, 0.62, -0.17, 0.64, -0.13, 0.64, -0.1, 0.62, -0.1, 0.58, -0.13, 0.55, -0.17, 0.53, -0.21, 0.53, -0.24, 0.56],
]);
const b4GuroKey = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.1, 0.02, 1.02), GU_BODY);
  if (dist() < 0.1) {
    if (z > 0.8) swell(0.05 * smooth(0.8, 1, z) * smooth(0.75, 0.4, max(abs(x), abs(y))) * (sin(y * 13 + 3 * sin(x * 3.4)) + 0.4));
    b4Key(x, y, z, 0.72, 1.02); b4GuroDrawing(x, y, z);
  }
  if (z > 0.9) {
    add(limb(x, y, z, -0.62, 0.16, 1.2, -0.28, 0.26, 1.22, 0.125, 0.125), GU_TOOTH);
    add(limb(x, y, z, -0.48, -0.16, 1.13, -0.1, -0.1, 1.13, 0.135, 0.135), GU_PAW);
    if (material() === GU_PAW && dist() < 0.03) swell(0.014 * sin((x + y * 0.3) * 42));
  }
  return dist();
};

model('ff2ec11', 'Goldenstar Keycap', 'Gurokawa - Sweet Nightmare', 'body fur ear eye iris lid nose tooth mouth tongue gut strand paw', { fur: 'body', ear: 'fur', lid: 'iris', nose: 'iris', tongue: 'iris', gut: 'iris', strand: 'fur', paw: 'ear' }, guroBimorphis, { name: 'Gurokawa: Sweet Nightmare', step: 0.6, defaults: { tooth: '#f6f2ee', mouth: '#5c1038', eye: '#f8f0f2', iris: '#d81e78' }, shapes: {
  peel: { map: b4Peel, of: (name, at) => at === 6 },
  shag: { map: b4Shag, of: (name, at) => at === 7 },
  drawing: { map: b4GuroKey, of: (name, at) => at === 10 || at === 11 },
  mint: { map: guroShigan(GU_BODY, 0.3), of: (name, at) => at === 2 },
  star: { map: guroEviscera(true), of: (name, at) => at === 8 },
  shigan: { map: guroShigan(GU_EAR, 0.42), of: (name) => name === 'Shigan - Kawa' },
  optigon: { map: guroOptigon, of: (name, at) => name.startsWith('Optigon') && at !== 6 && at !== 7 },
  eviscera: { map: guroEviscera(false), of: (name, at) => /^Eviscera - (Guro|Kawa)$/.test(name) && ![8, 10, 11].includes(at) },
  key: { map: guroKey, of: (name) => name === 'Eviscera - Gurokawa' },
} });

// --- Goldenstar Keycap: Cosmos: Expanse ------------------------------------------------------------------------
// A tall sandblasted black key with a drawing cut into its top and filled with opal. Every colorway has its own
// drawing: here the eye in the pyramid, below a hand, a butterfly, a ringed planet and a rocket leaving its world.

const EXPANSE_TOP = 1.2;

/** Opal poured into the hole d, standing a little proud of a dark groove. */
const expanseOpal = (d, h, m = 1) => { if (d < 0.1) { carve(max(d - 0.036, -0.07 - h), 0.015, 2); add(smax(d, h - 0.012, 0.045), m); } };
const expanseCut = (d, m = 2) => { if (d < 0.05) sink(d, 0.05, m, 0.01); };
/** An almond of gold with a blue iris. */
const expanseEye = (u, w, k) => {
  const e = max(hypot(u, w - 0.09 * k) - 0.19 * k, hypot(u, w + 0.09 * k) - 0.19 * k);
  if (e > 0.06) return;
  expanseCut(e - 0.03);
  paint(e, 3);
  paint(hypot(u, w) - 0.085 * k, 2);
  paint(hypot(u, w) - 0.066 * k, 4);
};

const expanseKey = (draw) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.1, 0.015, EXPANSE_TOP), 0);
  if (dist() < 0.04) swell(0.01 * noise(x * 26, y * 26, z * 26, 2));
  if (z > EXPANSE_TOP - 0.16 && dist() < 0.2) draw(x / 1.13, (y - 0.045) / 1.13, (z - EXPANSE_TOP + 0.012) / 1.13);
  return dist();
};

const expansePyramid = (u, w, h) => {
  const r = hypot(u, w);
  let a = atan2(w, u) - PI / 8; a -= (PI / 4) * round(a / (PI / 4));
  expanseCut(line(r * cos(a), r * sin(a), 0.5, 0, 0.6, 0, 0.026));
  expanseOpal(r - 0.445, h);
  expanseCut(abs(tri(u, w + 0.05, 0.34)) - 0.016);
  expanseCut(abs(hypot(u, w - 0.0) - 0.15) - 0.012);
  expanseEye(u, w, 0.95);
};
const expanseHand = (u, w, h) => {
  const d = min(smin(disc(u - 0.02, w + 0.13, 0.27, 0.31), min(line(u, w, -0.16, -0.05, -0.185, 0.27, 0.075), line(u, w, -0.03, 0, -0.045, 0.43, 0.078), line(u, w, 0.1, 0, 0.1, 0.38, 0.074)), 0.05), line(u, w, 0.21, -0.1, 0.31, 0.1, 0.066));
  expanseOpal(d, h);
  if (w > 0.06) expanseCut(min(line(u, w, -0.11, 0.17, -0.122, 0.36, 0.011), line(u, w, 0.03, 0.17, 0.03, 0.4, 0.011)));
  let a = atan2(w + 0.16, u - 0.02); a -= (PI / 4) * round(a / (PI / 4)); const r = hypot(u - 0.02, w + 0.16);
  expanseCut(line(r * cos(a), r * sin(a), 0.17, 0, 0.21, 0, 0.018));
  expanseEye(u - 0.02, w + 0.16, 1.1);
};
const expanseButterfly = (u, w, h) => {
  const p = u * 0.77 - w * 0.64, q = u * 0.64 + w * 0.77, ap = abs(p);
  expanseCut(min(line(ap, q, 0.02, 0.12, 0.09, 0.3, 0.018), line(ap, q, 0.09, 0.3, 0.17, 0.33, 0.018)));
  const d = min(poly(ap, q, [0.02, 0, 0.2, 0.19, 0.42, 0.27, 0.45, 0.14, 0.36, -0.02, 0.16, -0.06]) - 0.05, smin(disc(ap - 0.2, q + 0.19, 0.17, 0.13), disc(ap - 0.24, q + 0.29, 0.1, 0.09), 0.04), line(p, q, 0, -0.16, 0, 0.09, 0.036));
  expanseOpal(d, h);
};
const expansePlanet = (u, w, h) => {
  const p = u * 0.966 + w * 0.259, q = w * 0.966 - u * 0.259, s = u * 0.88 - w * 0.47, t = w * 0.88 + u * 0.47;
  expanseOpal(disc(s, t, 0.35, 0.085), h, 5);
  expanseOpal(disc(p, q, 0.54, 0.115), h, 5);
  const r = hypot(u, w - 0.01);
  if (r < 0.26) { paint(r - 0.255, 2); expanseOpal(r - 0.215, h + 0.0); }
  if (r < 0.215 && q < 0) expanseCut(abs(disc(p, q, 0.36, 0.1)) - 0.012);
};
const EXPANSE_STARS = [[-0.06, 0.4, 0.085, 3], [0.46, 0.1, 0.085, 3], [0.42, 0.46, 0.06, 3], [-0.2, 0.2, 0.055, 2]];
const EXPANSE_DOTS = [[-0.34, 0.33, 0.034, 2], [-0.38, 0.03, 0.045, 4], [0.42, 0.29, 0.032, 2], [0.42, -0.08, 0.03, 2]];
const expanseRocket = (u, w, h) => {
  for (const [a, b, r, m] of EXPANSE_STARS) { const p = abs(u - a), q = abs(w - b); if (p + q < 0.2) expanseCut((sqrt(p) + sqrt(q)) ** 2 - r * 1.15, m); }
  for (const [a, b, r, m] of EXPANSE_DOTS) expanseCut(hypot(u - a, w - b) - r, m);
  expanseOpal(poly(u, w, [0.23, 0.46, 0.13, 0.3, 0.06, 0.12, 0.12, 0.02, 0.12, -0.06, 0.2, -0.05, 0.22, 0.04, 0.31, 0.06, 0.3, 0.3]) - 0.02, h);
  expanseOpal(hypot(u, w + 0.24) - 0.29, h);
  const k = w + 0.24 - 0.2 * u;
  if (hypot(u, w + 0.24) < 0.27) expanseCut(min(abs(k - 0.1) - 0.012, abs(k - 0.0) - 0.014, abs(k + 0.05) - 0.01), 5);
};

/** Ouroboros: a big disc with a ring of runes, the snake's head just over its rim, and the eye in a triangle between two pink moons. */
const b4Ouroboros = (u, w, h) => {
  const r = hypot(u, w), s = PI / 13, a = atan2(w, u), b = a - s * round(a / s);
  expanseOpal(min(r - 0.52, line(u, w, 0.06, 0.52, 0.2, 0.545, 0.05)), h);
  if (r > 0.55) return;
  paint(min(abs(r - 0.45) - 0.02, abs(r - 0.27) - 0.014, max(abs(r - 0.36) - 0.045, abs(r * b) - 0.02)), 6);
  expanseCut(abs(tri(u, w + 0.03, 0.27)) - 0.018);
  if (r < 0.2) paint(min(hypot(u, w - 0.07) - 0.085, hypot(u, w + 0.07) - 0.085), 5);
  expanseEye(u, w, 0.72);
};
/** Helix: a round lid with a point on top, half shut over a pupil in its ring. */
const b4Helix = (u, w, h) => {
  const r = hypot(u, w);
  expanseOpal(min(r - 0.46, poly(u, w, [-0.13, 0.42, 0.05, 0.62, 0.15, 0.4])), h);
  if (r > 0.5) return;
  expanseCut(max(abs(w + 0.03) - 0.026, abs(u) - 0.44));
  if (w < -0.03) expanseCut(abs(r - 0.32) - 0.024);
  paint(hypot(u, w + 0.05) - 0.105, 4);
  expanseCut(hypot(u, w + 0.05) - 0.05);
};

model('2dbd2044', 'Goldenstar Keycap', 'Cosmos - Expanse', 'body opal groove gold iris deep rune', { deep: 'opal', rune: 'opal' }, expanseKey(expansePyramid), { name: 'Cosmos: Expanse', step: 0.7, defaults: { groove: '#0c0c12', gold: '#f0d21c', iris: '#4cc4dc' }, shapes: {
  ouroboros: { map: expanseKey(b4Ouroboros), of: (name, at) => at === 0 },
  helix: { map: expanseKey(b4Helix), of: (name, at) => at === 5 },
  hand: { map: expanseKey(expanseHand), of: (name) => name === 'Hand of God' },
  butterfly: { map: expanseKey(expanseButterfly), of: (name) => name === 'Butterfly Effect' },
  planet: { map: expanseKey(expansePlanet), of: (name) => name === 'Nebulon' },
  rocket: { map: expanseKey(expanseRocket), of: (name) => name === 'Odyssey' },
} });

// --- Goldenstar Keycap: Santa ---------------------------------------------------------------------------------
// Santa winking on a square key, one crossed-out eye wide open and his tongue hanging from under the moustache.
// Rudolph is the other cap: patched up, a stick in his mouth, on a key quilted in red and green.

const SANTA_BAND = [-0.94, -0.06, 0.28, 0.1, -0.88, 0.3, 0.34, 0.12, -0.6, 0.58, 0.4, 0.135, -0.1, 0.69, 0.42, 0.14, 0.4, 0.61, 0.42, 0.135, 0.74, 0.44, 0.36, 0.11];
const SANTA_BEARD = [-0.9, 0.0, 0.24, 0.1, -0.9, -0.36, 0.26, 0.17, -0.62, -0.74, 0.32, 0.23, 0, -0.86, 0.34, 0.22, 0.62, -0.74, 0.32, 0.23, 0.88, -0.32, 0.26, 0.19, 0.9, 0.06, 0.2, 0.1];

const santaFace = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.08, 0.32, 0.12), 0);
  if (dist() > 0.5) return dist() - 0.38;
  if (v < 0.1 - 0.3 * abs(x)) paint(-1, 1);
  if (n > 0) {
    add(egg(x + 0.04, v + 0.06, n - 0.18, 0.86, 0.74, 0.34), 2);
    // Fur band over the brow, the end of the hat falling to the right with its bobble.
    const b = tube(x, v, n, SANTA_BAND);
    add(b + (b < 0.06 ? 0.018 * sin(atan2(x, v + 0.4) * 30) : 0), 1);
    melt(limb(x, v, n, 0.74, 0.66, 0.28, 0.84, 0.36, 0.32, 0.16, 0.12), 0.08, 0);
    add(ball(x - 0.82, v - 0.16, n - 0.42, 0.175), 1);
    // Beard.
    const w = tube(x, v, n, SANTA_BEARD);
    add(w + (w < 0.08 ? 0.035 * sin(atan2(x, -v + 0.1) * 34 + 5 * noise(x * 5, v * 5, 1, 2)) : 0), 1);
    // Cheeks, nose, the open eye and the shut one.
    melt(egg(abs(x + 0.04) - 0.42, v + 0.2, n - 0.42, 0.24, 0.16, 0.14), 0.1, 2);
    carve(egg(x + 0.42, v - 0.06, n - 0.6, 0.22, 0.18, 0.12), 0.05, 2);
    add(ball(x + 0.42, v - 0.05, n - 0.4, 0.18), 3);
    paint(max(min(line(x + 0.42, v - 0.05, -0.08, -0.09, 0.08, 0.09, 0.034), line(x + 0.42, v - 0.05, -0.08, 0.09, 0.08, -0.09, 0.034)), 0.4 - n), 4);
    melt(egg(x - 0.32, v - 0.12, n - 0.44, 0.25, 0.13, 0.13), 0.06, 2);
    if (dist() < 0.06 && x > 0) sink(min(line(x, v, 0.12, 0.12, 0.34, 0.06, 0.024), line(x, v, 0.34, 0.06, 0.58, 0.14, 0.024)), 0.05, 4, 0.01);
    add(tube(x, v, n, [-0.7, 0.18, 0.44, 0.06, -0.54, 0.33, 0.5, 0.075, -0.26, 0.38, 0.54, 0.07]), 1);
    add(tube(x, v, n, [0.02, 0.38, 0.56, 0.07, 0.24, 0.37, 0.54, 0.075, 0.5, 0.27, 0.46, 0.05]), 1);
    melt(limb(x, v, n, -0.06, 0.16, 0.5, -0.07, -0.1, 0.64, 0.08, 0.2), 0.08, 2);
    melt(egg(abs(x + 0.07) - 0.16, v + 0.14, n - 0.54, 0.1, 0.09, 0.1), 0.03, 2);
    // Moustache with its tips turned up, a crooked grin, the tongue out.
    if (dist() < 0.06) sink(min(line(x, v, -0.44, -0.46, 0.1, -0.56, 0.035), line(x, v, 0.1, -0.56, 0.42, -0.4, 0.035)), 0.07, 4, 0.02);
    add(egg((x - 0.2) * 0.94 + (v + 0.56) * 0.34, (v + 0.56) * 0.94 - (x - 0.2) * 0.34, n - 0.52, 0.17, 0.22, 0.12), 5);
    if (material() === 5) sink(line(x, v, 0.14, -0.44, 0.23, -0.64, 0.02), 0.03, 5, 0.02);
    const u = x + 0.06, m = tube(abs(u), v, n, [0.0, -0.32, 0.62, 0.075, 0.26, -0.36, 0.6, 0.1, 0.46, -0.28, 0.52, 0.06, 0.54, -0.18, 0.48, 0.03]);
    add(m + (m < 0.06 ? 0.018 * sin(u * 40 + v * 26) : 0), 1);
  }
  return dist();
};

const santaRudolph = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.06, 0.26, 0.16), 0);
  if (dist() > 0.6) return dist() - 0.45;
  // The quilt: a ring of padded patches, red and green by turns.
  { const a = (atan2(v + 0.02, x) / PI) * 8 + 0.35, i = floor(a), r = max(abs(x), abs(v + 0.05)), odd = (i + (r > 0.86 ? 1 : 0)) & 1;
    if (odd) paint(-1, 6);
    if (dist() < 0.1) swell(0.05 * min(1, 5 * min(a - i, 1 - a + i), 14 * abs(r - 0.86))); }
  if (n > 0) {
    // Head and the great round muzzle.
    add(egg(x - 0.04, v - 0.3, n - 0.24, 0.6, 0.5, 0.36), 2);
    melt(egg(x - 0.06, v + 0.28, n - 0.32, 0.68, 0.58, 0.46), 0.08, 2);
    // Ears, antlers and a small bowler.
    for (const [p, q] of [[-0.74, 0.36], [0.82, 0.42]]) {
      add(egg(x - p, v - q, n - 0.3, 0.16, 0.24, 0.16), 0);
      add(egg(x - p * 1.04, v - q - 0.02, n - 0.42, 0.075, 0.15, 0.09), 1);
    }
    add(limb(x, v, n, -0.42, 0.56, 0.36, -0.58, 0.92, 0.42, 0.105, 0.1), 7);
    add(limb(x, v, n, 0.5, 0.58, 0.36, 0.7, 0.92, 0.42, 0.105, 0.1), 7);
    add(egg(x - 0.04, v - 0.72, n - 0.5, 0.4, 0.15, 0.1), 0);
    add(egg(x - 0.04, v - 0.84, n - 0.54, 0.23, 0.18, 0.17), 0);
    if (material() === 0 && dist() < 0.05 && n > 0.45) sink(abs(disc(x - 0.04, v - 0.84, 0.24, 0.2)) - 0.016, 0.04, 4, 0.02);
    // One eye half shut, the other crossed out.
    add(ball(x + 0.28, v - 0.37, n - 0.52, 0.185), 3);
    add(ball(x - 0.38, v - 0.4, n - 0.5, 0.205), 3);
    if (material() === 3) paint(min(line(x, v, -0.36, 0.35, -0.16, 0.38, 0.036), line(x, v, 0.28, 0.29, 0.48, 0.51, 0.034), line(x, v, 0.28, 0.5, 0.48, 0.3, 0.034)), 4);
    // Nose with two nostrils cut from below.
    add(egg(x - 0.08, v - 0.17, n - 0.72, 0.21, 0.13, 0.11), 5);
    if (material() === 5) paint(disc(abs(x - 0.08) - 0.075, v - 0.08, 0.04, 0.05), 2);
    // Plasters: a cross on one cheek, a strip on the other.
    if (dist() < 0.1) {
      raise(min(rect((x + 0.38) * 0.8 - (v + 0.2) * 0.6, (v + 0.2) * 0.8 + (x + 0.38) * 0.6, 0.08, 0.27, 0.05), rect((x + 0.38) * 0.7 + (v + 0.2) * 0.72, (v + 0.2) * 0.7 - (x + 0.38) * 0.72, 0.08, 0.26, 0.05)), 0.035, 1, 0.02);
      raise(rect((x - 0.56) * 0.97 + (v + 0.04) * 0.24, (v + 0.04) * 0.97 - (x - 0.56) * 0.24, 0.07, 0.27, 0.05), 0.035, 1, 0.02);
      // A sour mouth.
      sink(min(line(x, v, -0.32, -0.64, 0.06, -0.5, 0.032), line(x, v, 0.06, -0.5, 0.5, -0.6, 0.032)), 0.06, 4, 0.01);
    }
    add(limb(x, v, n, 0.1, -0.54, 0.64, 0.56, -0.7, 0.56, 0.055, 0.065), 8);
  }
  return dist();
};

model('f52d0524', 'Goldenstar Keycap', 'Santa', 'body fur skin eye mark tongue green antler stick', { green: 'body', antler: 'skin', stick: 'antler' }, santaFace, { step: 0.66, defaults: { eye: '#f4f1ec', mark: '#1a171a' }, shapes: {
  rudolph: { map: santaRudolph, of: (name) => name === 'Rudolph' },
} });

// --- Goldenstar Keycap: Metal projects ---------------------------------------------------------------------------
// Caps cast in gold, silver and bronze. Komanui is a lion mask with jewelled eyes and its jaws open; the others are
// a roaring dog, a jewelled skull on its stem, a horned devil and a plumed helmet, the last two on square plinths.

const METAL_CURLS = [[0.9, -0.06, 0.1], [0.97, -0.27, 0.115], [0.9, -0.47, 0.105]];
const METAL_CROWN = [[0.24, 0.72, 0.1], [0.46, 0.7, 0.105], [0.66, 0.6, 0.09]];

const metalLion = (bead) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(egg(x, v + 0.08, n + 0.02, 0.92, 0.86, 0.56), -z, 0.05), 0);
  add(smax(hypot(x, y) - 0.8, max(z - 0.55, -z), 0.05), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Ringed knob on the crown, a row of beads, ears like flames.
  const t = (v - 0.62) / 0.5;
  if (t > -0.4) melt(smax(hypot(x, n - 0.14) - lerp(0.24, 0.07, clamp(t)) - 0.025 * sin(v * 44), v - 1.13, 0.05), 0.04, 0);
  for (const [a, b, r] of METAL_CROWN) melt(ball(ax - a, v - b, n - 0.2, r), 0.02, 0);
  const e = tube(ax, v, n, [0.74, 0.34, 0.2, 0.16, 0.98, 0.5, 0.18, 0.16, 1.09, 0.78, 0.12, 0.04]);
  melt(e + (e < 0.06 ? 0.03 * sin((ax - v * 0.7) * 34) : 0), 0.03, 0);
  for (const [a, b, r] of METAL_CURLS) add(ball(ax - a, v - b, n - 0.12, r), 0);
  if (n > 0) {
    // Swirling brow, arched over bulging eyes.
    melt(egg(ax - 0.56, v - 0.02, n - 0.42, 0.3, 0.32, 0.2), 0.06, 0);
    melt(tube(ax, v, n, [0.12, 0.12, 0.6, 0.07, 0.32, 0.3, 0.62, 0.09, 0.6, 0.38, 0.52, 0.09, 0.84, 0.22, 0.36, 0.06]), 0.04, 0);
    melt(tube(ax, v, n, [0.06, 0.24, 0.58, 0.06, 0.18, 0.46, 0.54, 0.07, 0.4, 0.54, 0.46, 0.06, 0.5, 0.42, 0.52, 0.04]), 0.03, 0);
    if (dist() < 0.05) sink(abs(disc(ax - 0.55, v - 0.01, 0.2, 0.22)) - 0.01, 0.04, 3, 0.02);
    add(egg(ax - 0.55, v - 0.01, n - 0.57, 0.14, 0.16, 0.09), 1);
    // A ball of a nose between two small ones.
    add(egg(x, v + 0.13, n - 0.74, 0.28, 0.22, 0.22), 0);
    add(ball(ax - 0.32, v + 0.2, n - 0.62, bead), x > 0 ? 8 : 9);
    // Open jaws: an arched lip with square teeth over a round trough.
    const lip = 0.12 * (1 - (x / 0.8) ** 2);
    melt(limb(ax, v + 0.4 - lip, n, 0, 0, 0.6, 0.78, -0.1, 0.3, 0.13, 0.1), 0.05, 0);
    const mouth = max(disc(x, v + 0.72, 0.62, 0.27), v + 0.46 - lip);
    carve(max(mouth, 0.06 - n), 0.03, 3);
    const q = every(x, 7, 0.185);
    add(box(q, v + 0.55 - lip, n - 0.54 + 0.4 * x * x, 0.066, 0.085, 0.07, 0.02), 4);
    const j = disc(x, v + 0.68, 0.66, 0.34);
    if (v < -0.62) {
      add(hypot(j, n - 0.36 - 0.14 * clamp(-v - 0.62)) - 0.085, 0);
      if (dist() < 0.05 && material() === 0 && j < 0.01) sink(abs(every(atan2(x, -v - 0.6), 11, 0.24)) - 0.03, 0.05, 3, 0.02);
    }
    melt(limb(ax, v, n, 0.8, -0.5, 0.26, 0.72, -0.78, 0.26, 0.12, 0.13), 0.04, 0);
  }
  return dist();
};

/** The face the dogs share, on a head that faces along n. */
const b4DogFace = (x, ax, v, n) => {
  melt(egg(x, v - 0.4, n - 0.32, 0.78, 0.5, 0.32), 0.1, 0);
  // Brow in heavy folds, driven down to the nose.
  melt(tube(ax, v, n, [0.1, 0.5, 0.64, 0.09, 0.34, 0.76, 0.56, 0.1, 0.62, 0.86, 0.42, 0.09, 0.8, 0.7, 0.32, 0.05]), 0.05, 0);
  melt(tube(ax, v, n, [0.06, 0.74, 0.54, 0.06, 0.24, 0.94, 0.42, 0.07, 0.5, 0.98, 0.3, 0.05]), 0.03, 0);
  carve(egg(ax - 0.5, v - 0.56, n - 0.68, 0.2, 0.14, 0.14), 0.06, 3);
  add(ball(ax - 0.5, v - 0.57, n - 0.54, 0.125), 1);
  melt(tube(ax, v, n, [0.26, 0.42, 0.62, 0.05, 0.5, 0.39, 0.62, 0.06, 0.74, 0.5, 0.46, 0.05]), 0.03, 0);
  // The mouth gapes from the jowls to the chin.
  carve(max(rect(x, v + 0.36, 0.62, 0.42, 0.32), 0.1 - n), 0.05, 3);
  // Cheeks stretched into long folds round it.
  for (const [R, t] of [[0.72, 0.055], [0.87, 0.05]]) { const q = disc(x, v + 0.22, R, R * 0.92); if (v < 0.36) melt(max(hypot(q, n - 0.62 + R * 0.38) - t, v - 0.34), 0.04, 0); }
  // Jowls pitted with whisker holes, a wet nose above.
  const jowl = egg(ax - 0.24, v - 0.12, n - 0.64, 0.33, 0.2, 0.22);
  melt(jowl, 0.04, 0);
  melt(egg(ax - 0.5, v - 0.02, n - 0.5, 0.16, 0.13, 0.16), 0.06, 0);
  if (jowl < 0.03 && dist() < 0.05 && v < 0.24 && v > -0.04) { const i = round((v - 0.05) / 0.14), u = ax - 0.27 - 0.07 * (i & 1); sink(hypot(every(u, 3, 0.15), v - 0.05 - i * 0.14) - 0.034, 0.05, 3, 0.02); }
  add(egg(x, v - 0.36, n - 0.76, 0.19, 0.12, 0.14), 0);
  if (material() === 0) sink(disc(ax - 0.09, v - 0.34, 0.05, 0.035), 0.06, 3, 0.02);
  // Teeth: four fangs and the small ones between.
  add(limb(ax, v, n, 0.4, 0.0, 0.52, 0.38, -0.32, 0.58, 0.1, 0.02), 4);
  add(limb(every(x, 3, 0.2), v, n, 0, 0, 0.6, 0, -0.13, 0.62, 0.085, 0.05), 4);
  add(limb(ax, v, n, 0.46, -0.68, 0.42, 0.45, -0.4, 0.52, 0.1, 0.02), 4);
  add(limb(every(x, 4, 0.19), v, n, 0, -0.76, 0.46, 0, -0.62, 0.52, 0.08, 0.045), 4);
  melt(tube(ax, v, n, [0, -0.84, 0.46, 0.12, 0.42, -0.76, 0.4, 0.12, 0.62, -0.5, 0.36, 0.09]), 0.03, 0);
};

const metalDog = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, r = hypot(x, v * 0.96);
  begin();
  add(smax(egg(x, v, n + 0.06, 1.02, 1.02, 0.66), -z, 0.05), 0);
  add(smax(hypot(x, y) - 0.8, max(z - 0.55, -z), 0.05), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Collar with studs round the back edge.
  add(hypot(r - 1.0, n - 0.0) - 0.1, 2);
  { const a = atan2(v, x), s = PI / 9, b = a - s * round(a / s); add(ball(r * cos(b) - 1.02, r * sin(b), n - 0.09, 0.055), 7); }
  // Ears.
  melt(smax(egg(ax - 0.84, v - 0.66, n - 0.2, 0.22, 0.24, 0.14), -egg(ax - 0.84, v - 0.62, n - 0.34, 0.1, 0.12, 0.1), 0.04), 0.05, 0);
  if (n > 0) b4DogFace(x, ax, v, n);
  return dist();
};

/** Which stone sits where on the skull's crown: all one kind, the American flag, or a loose scatter. */
const b4Stones = {
  plain: () => 1,
  flag: (x, i, j) => (x < 0.02 && j > 3 ? ((i * 2 + j) % 5 === 0 ? 5 : 1) : j & 1 ? 6 : 5),
  loose: (x, i, j) => { const h = noise(i * 0.9 + 20, j * 0.9 + 20, 3, 4); return h > 0.5 ? 1 : h > 0.42 ? 5 : 6; },
};

const metalSkull = (stones, low = 0) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(limb(x, y, z, 0, -0.1, 0, 0, 0, 0.8, 0.3, 0.3), 0);
  add(smax(egg(x, v - 0.32, n - 0.02, 0.92, 0.74, 0.8), -0.12 - z, 0.05), 0);
  if (dist() > 0.95) return dist() - 0.7;
  melt(egg(x, v - 0.08, n - 0.34, 0.66, 0.46, 0.44), 0.08, 0);
  melt(box(x, v + 0.5, n - 0.3, 0.42, 0.36, 0.34, 0.14), 0.08, 0);
  // Scrollwork: ridges that curl over the temples and the jaw.
  const w = noise(x * 3.4, v * 3.4, n * 3.4, 6), crown = v - 0.46 - 0.1 * cos(ax * 5) + 0.3 * max(0, 0.3 - n), f = sin(w * 30 + ax * 5);
  if (n > 0.1) {
    melt(tube(ax, v, n, [0.1, 0.2, 0.78, 0.08, 0.36, 0.3, 0.74, 0.09, 0.62, 0.18, 0.56, 0.08, 0.66, -0.1, 0.48, 0.09]), 0.04, 0);
    carve(egg(ax - 0.33, v - 0.03, n - 0.8, 0.22, 0.2, 0.36), 0.05, 3);
    carve(max(poly(ax, v, [0, -0.08, 0.13, -0.32, 0, -0.27]), 0.4 - n), 0.04, 3);
    // Teeth, clenched.
    if (v < -0.36) {
      if (dist() < 0.1) paint(max(abs(v + 0.64) - 0.2, ax - 0.4, 0.3 - n), 0);
      carve(max(abs(v + 0.64) - 0.03, ax - 0.4, 0.4 - n), 0.02, 3);
      carve(max(abs(abs(every(x, 6, 0.13)) - 0.065) - 0.02, abs(v + 0.64) - 0.17, 0.5 - n), 0.02, 3);
    }
  }
  if (dist() < 0.1 && crown < 0 && material() === 0 && z > 0.3 && !(v < -0.42 && n > 0.3)) { swell(0.05 * f); if (f < -0.62) paint(-1, 3); }
  // Stones set close together over the crown, parted by a plain pointed band.
  if (crown > -0.12 - low && dist() < 0.1) {
    const band = low ? 1 : abs(v - 0.62 - 0.62 * abs(x - 0.06) + 0.1) - 0.05, front = n - 0.3;
    if (crown > -0.03 - low && (band > 0.04 || front < 0)) {
      const a = atan2(x, n + 0.2) * 1.05, b = atan2(v - 0.1, hypot(x, n + 0.2)) , q = 0.17, j = round(b / 0.145), c = max(0.12, cos(b)), h = (a * c) / q + 0.5 * (j & 1), d = hypot((h - round(h)) * q, b - j * 0.145);
      swell(0.05 * smooth(0.075, 0.03, d));
      if (d < 0.062) paint(-1, stones(x, round(h), j)); else paint(d - 0.2, 3);
    } else swell(0.04);
  }
  return dist();
};

/** A square plinth with a plain edge. */
const metalPlinth = (x, y, z, a) => { add(box(x, y, z - 0.12, a, a, 0.12, 0.03), 0); };

const metalDevil = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  metalPlinth(x, y, z, 0.8);
  // Bull neck flaring down to the plinth, with a square head on it.
  add(smax(box(x, v + 0.42, n + 0.12, 0.5, 0.62, 0.42, 0.16), -z, 0.04), 0);
  melt(limb(ax, v, n, 0.6, -0.86, 0.16, 0.44, -0.4, 0.2, 0.13, 0.1), 0.05, 0);
  melt(limb(ax, v, n, 0.5, -0.2, 0.1, 0.62, 0.06, 0.06, 0.2, 0.2), 0.06, 0);
  if (v > -0.3) {
    // Horns: thick and gnarled, bowed out and then together, the tips flicked apart.
    const h = tube(ax, v, n, [0.58, 0.02, 0.1, 0.26, 0.62, 0.24, 0.1, 0.29, 0.5, 0.5, 0.08, 0.25, 0.35, 0.76, 0.06, 0.18, 0.26, 0.96, 0.06, 0.115, 0.28, 1.09, 0.06, 0.075, 0.4, 1.17, 0.06, 0.03]);
    const g = h < 0.1 ? noise(ax * 14 + v * 6, v * 4.5, n * 11, 3) : 0.5;
    add(h - 0.08 * (g - 0.5), 0);
    if (h < 0.06 && g < 0.27) paint(-1, 3);
  }
  if (n > 0) {
    // Crest between the horns, slanting brows over slits of eyes.
    add(smax(poly(x, v, [-0.3, -0.14, 0, 0.14, 0.3, -0.14, 0, -0.34]) - 0.02, abs(n - 0.32) - 0.12, 0.05), 0);
    melt(limb(ax, v, n, 0.06, -0.3, 0.42, 0.48, -0.1, 0.3, 0.07, 0.09), 0.03, 0);
    carve(egg((ax - 0.27) * 0.92 + (v + 0.27) * 0.38, (v + 0.27) * 0.92 - (ax - 0.27) * 0.38, n - 0.4, 0.13, 0.045, 0.14), 0.02, 3);
    melt(egg(x, v + 0.36, n - 0.36, 0.1, 0.09, 0.09), 0.04, 0);
    // The mouth: a black hole full of fangs.
    const m = disc(x, v + 0.6, 0.34, 0.225);
    melt(hypot(m - 0.04, n - 0.28) - 0.075, 0.04, 0);
    carve(max(m, 0.04 - n), 0.03, 3);
    add(limb(ax, v, n, 0.18, -0.4, 0.3, 0.16, -0.68, 0.36, 0.08, 0.015), 4);
    add(limb(ax, v, n, 0.25, -0.78, 0.28, 0.24, -0.58, 0.34, 0.065, 0.015), 4);
    add(limb(ax, v, n, 0.085, -0.82, 0.3, 0.085, -0.67, 0.34, 0.065, 0.015), 4);
  }
  return dist();
};

const HELM_PLUME = [
  [-0.76, 1.42, -0.6, 1.8, -0.14, 1.84, 0.26, 1.62, 0.12], [-0.04, 1.76, -0.2, 1.96, 0.02, 2.06, 0.22, 1.94, 0.1],
  [0.14, 1.84, 0.54, 1.72, 0.78, 1.46, 1.14, 1.54, 0.13], [0.3, 1.44, 0.68, 1.3, 0.74, 0.98, 0.98, 0.86, 0.12], [0.96, 0.86, 1.12, 0.9, 1.14, 1.06, 1.02, 1.14, 0.075],
];
/** The helmet lies with its profile towards you, looking left: t runs up it from the plinth. */
const metalHelm = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, t = (v + 1.0) / 1.0, d = n + 0.1;
  begin();
  metalPlinth(x, y, z, 0.84);
  add(smax(box(x - 0.02, t - 0.45, d, 0.4, 0.4, 0.32, 0.08), -z, 0.04), 0);
  add(limb(x, y, z, 0, 0, 0, 0, 0.3, 0.7, 0.4, 0.4), 0);
  if (dist() > 1.1) return dist() - 0.95;
  add(egg(x + 0.08, t - 1.18, d, 0.66, 0.56, 0.5), 0);
  if (dist() > 0.75) return dist() - 0.6;
  // Neck guard, flaring at the back.
  add(smax(poly(x, t, [0.14, 1.3, 0.62, 1.2, 0.68, 0.74, 0.96, 0.58, 0.72, 0.44, 0.24, 0.52]) - 0.03, d - 0.42, 0.06), 0);
  if (d > 0.1) {
    if (dist() < 0.05 && x > 0.28 && t < 0.9) swell(0.016 * sin(hypot(x - 0.1, t - 1.3) * 60));
    // The gap for the eyes, and under it the angular guard over the mouth.
    add(smax(poly(x, t, [-0.68, 1.1, -0.1, 1.1, 0.04, 0.74, -0.66, 0.74]), d - 0.36, 0.05), 3);
    
    add(smax(poly(x, t, [-0.76, 0.76, -0.42, 0.8, 0.12, 0.74, 0.08, 0.5, -0.5, 0.56, -0.56, 0.28, -0.76, 0.28]) - 0.015, d - 0.5, 0.04), 0);
    // Winged brow rolled into a curl, a medallion at its end.
    add(tube(x, t, d, [-0.88, 0.74, 0.3, 0.05, -0.82, 1.04, 0.4, 0.1, -0.56, 1.24, 0.5, 0.11, -0.2, 1.3, 0.54, 0.1, 0.1, 1.42, 0.54, 0.09, 0.24, 1.36, 0.52, 0.07, 0.22, 1.24, 0.5, 0.04]), 0);
    add(tube(x, t, d, [-0.66, 1.06, 0.46, 0.05, -0.34, 1.12, 0.54, 0.085, 0.02, 1.08, 0.54, 0.04]), 0);
    { const r = hypot(x + 0.42, t - 1.22); add(hypot(r - 0.09, d - 0.62) - 0.04, 0); }
    { const r = hypot(x - 0.13, t - 0.97); add(smax(r - 0.14, abs(d - 0.52) - 0.07, 0.02), 0); if (r < 0.15 && d > 0.5) sink(min(abs(x - 0.13), abs(t - 0.97)) - 0.018, 0.05, 3, 0.01); }
    // A ridge of spikes from the brow down the neck.
    { const cx = x + 0.1, cz = t - 1.12, r = hypot(cx, cz), a = atan2(cz, cx), s = 0.27, b = a - s * round(a / s); if (a > -0.95 && a < 2.6) { add(limb(r * cos(b), r * sin(b), d, 0.5, 0, 0.46, 0.76, 0, 0.6, 0.095, 0.012), 0); add(hypot(r - 0.5, d - 0.42) - 0.06, 0); } }
  }
  // Plume: long locks, three strands to each, sweeping back and curling at the ends.
  if (dist() > 0.02) for (const p of HELM_PLUME) {
    const k = p[8], o = limb(x, t, d, (p[0] + p[2]) / 2, (p[1] + p[3]) / 2, 0.15, (p[4] + p[6]) / 2, (p[5] + p[7]) / 2, 0.15, 0.5);
    if (o > dist()) continue;
    for (let j = -1; j < 2; j++) {
      const w = j * k * 1.05, h = 0.22 - 0.05 * j * j;
      const e = tube(x, t - w, d, [p[0], p[1] - w * 0.5, h - 0.04, k * 0.4, p[2], p[3], h, k * 0.62, p[4], p[5], h, k * 0.6, p[6], p[7] - w * 0.8, h - 0.06, k * 0.25]);
      add(e, 0);
    }
  }
  return dist();
};

/** Slark: a fishman's grin looking out of the rim of a smooth round hood, long spines swept back from his brow, on a plinth. */
const b4Slark = (x, y, z) => {
  const ax = abs(x), Y = y - 0.02, Z = z - 0.82, v = Y * 0.574 + Z * 0.819, n = Z * 0.574 - Y * 0.819;
  begin();
  metalPlinth(x, y, z, 0.86);
  add(smax(hypot(x, y - 0.06) - lerp(0.8, 0.56, clamp((z - 0.22) / 0.5)), max(z - 0.8, -z), 0.08), 0);
  if (dist() < 0.05 && z > 0.26) swell(0.022 * sin(atan2(x, -y) * 13 + z * 9));
  melt(egg(x, v - 0.02, n + 0.14, 0.76, 0.74, 0.74), 0.12, 0);
  // Spines: one long pair, a pair of short horns on the brow, and folded fins along the hood.
  add(tube(ax, v, n, [0.42, 0.42, 0.4, 0.1, 0.54, 0.74, 0.24, 0.085, 0.65, 0.96, 0.0, 0.065, 0.72, 1.06, -0.2, 0.02]), 0);
  add(tube(ax, v, n, [0.2, 0.46, 0.5, 0.09, 0.27, 0.7, 0.56, 0.075, 0.24, 0.88, 0.62, 0.02]), 0);
  for (const [a, b, c, d] of [[0.62, 0.62, 0.92, 0.0], [0.72, 0.36, 1.0, -0.16], [0.74, 0.08, 1.02, -0.3]]) melt(limb(ax, v, n, 0.5, b * 0.62, 0.42, a + 0.14, b * 1.1, d, 0.075, 0.03), 0.03, 0);
  if (n > 0) {
    const r = disc(x, v + 0.1, 0.5, 0.58);
    add(hypot(r, n - 0.44) - 0.085, 2);
    add(egg(x, v + 0.1, n - 0.26, 0.5, 0.58, 0.36), 0);
    // Heavy brow, bead eyes, a flat nose, and jaws full of needles.
    melt(tube(ax, v, n, [0, 0.12, 0.66, 0.08, 0.2, 0.2, 0.62, 0.09, 0.42, 0.12, 0.46, 0.06]), 0.05, 0);
    carve(ball(ax - 0.24, v - 0.02, n - 0.68, 0.13), 0.03, 3);
    add(ball(ax - 0.24, v - 0.02, n - 0.56, 0.095), 1);
    melt(egg(ax - 0.07, v + 0.08, n - 0.66, 0.09, 0.07, 0.08), 0.03, 0);
    melt(egg(x, v + 0.5, n - 0.5, 0.4, 0.2, 0.26), 0.05, 0);
    const m = v + 0.3 - 0.4 * x * x;
    carve(max(abs(m) - 0.115, ax - 0.4, 0.4 - n), 0.03, 3);
    add(limb(every(x, 6, 0.13), m, n, 0, 0.12, 0.62 - 0.5 * x * x, 0, -0.02, 0.66 - 0.5 * x * x, 0.055, 0.012), 4);
    add(limb(every(x, 5, 0.14), m, n, 0, -0.14, 0.64 - 0.5 * x * x, 0, 0.03, 0.68 - 0.5 * x * x, 0.055, 0.012), 4);
  }
  return dist();
};

/** Doom with his horns up: twice as tall as the head, thick and gnarled, closing in and flicking apart at the tips. */
const b4Doom = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  metalPlinth(x, y, z, 0.8);
  add(smax(box(x, v + 0.6, n - 0.02, 0.56, 0.42, 0.36, 0.14), -z, 0.04), 0);
  melt(limb(ax, v, n, 0.66, -0.92, 0.14, 0.52, -0.6, 0.2, 0.13, 0.12), 0.05, 0);
  if (v > -0.5) {
    const h = tube(ax, v, n, [0.5, -0.2, 0.1, 0.27, 0.53, 0.12, 0.1, 0.31, 0.47, 0.42, 0.1, 0.27, 0.34, 0.76, 0.08, 0.19, 0.24, 1.02, 0.06, 0.12, 0.24, 1.18, 0.04, 0.08, 0.32, 1.28, 0.02, 0.055, 0.46, 1.33, 0.02, 0.02]);
    const g = h < 0.1 ? noise(ax * 15 + v * 5, v * 4, n * 12, 3) : 0.5;
    add(h - 0.08 * (g - 0.5), 0);
    if (h < 0.06 && g < 0.25) paint(-1, 3);
  }
  if (n > 0) {
    // A pointed crest in the gap, brows slanting down to slits of eyes, cheekbones.
    add(smax(poly(x, v, [-0.24, -0.3, 0, 0.0, 0.24, -0.3, 0, -0.44]) - 0.02, abs(n - 0.36) - 0.12, 0.04), 0);
    melt(limb(ax, v, n, 0.05, -0.47, 0.46, 0.5, -0.3, 0.38, 0.055, 0.08), 0.03, 0);
    carve(egg((ax - 0.26) * 0.93 + (v + 0.46) * 0.36, (v + 0.46) * 0.93 - (ax - 0.26) * 0.36, n - 0.42, 0.13, 0.036, 0.12), 0.02, 3);
    melt(limb(ax, v, n, 0.14, -0.56, 0.4, 0.46, -0.6, 0.34, 0.05, 0.07), 0.03, 0);
    const m = disc(x, v + 0.72, 0.26, 0.135);
    melt(hypot(m - 0.03, n - 0.38) - 0.06, 0.04, 0);
    carve(max(m, 0.12 - n), 0.02, 3);
    add(limb(every(x, 4, 0.13), v, n, 0, -0.6, 0.38, 0, -0.71, 0.42, 0.05, 0.012), 4);
    add(limb(every(x, 4, 0.13), v, n, 0, -0.86, 0.38, 0, -0.75, 0.42, 0.05, 0.012), 4);
  }
  return dist();
};

// LC's helmet, traced from its photo (0-250 grid): x runs from the visor, t up from the plinth.
const b4Lc = (...p) => p.map((c, i) => (i & 1 ? (237 - c) * 0.0098 : (c - 122) * 0.0118));
const b4LcTube = (d, ...p) => { const o = []; for (let i = 0; i < p.length; i += 3) o.push((p[i] - 122) * 0.0118, (237 - p[i + 1]) * 0.0098, d, p[i + 2]); return o; };
const B4_LC = {
  body: b4Lc(80, 242, 80, 215, 62, 186, 62, 160, 72, 122, 90, 102, 112, 94, 140, 94, 160, 110, 173, 130, 178, 160, 178, 196, 194, 204, 182, 232, 168, 242),
  fan: b4Lc(57, 166, 60, 142, 70, 120, 88, 102, 98, 112, 100, 140, 96, 156, 78, 166),
  visor: b4Lc(154, 112, 166, 118, 176, 136, 180, 162, 154, 160, 148, 140),
  tusk: b4LcTube(0.5, 60, 187, 0.05, 78, 180, 0.09, 98, 163, 0.11, 112, 142, 0.105, 120, 116, 0.09, 121, 82, 0.025),
  low: b4LcTube(0.46, 82, 196, 0.05, 92, 210, 0.06, 112, 221, 0.065, 138, 217, 0.06, 160, 200, 0.03),
  neck: b4LcTube(0, 112, 98, 0.2, 105, 78, 0.15, 103, 62, 0.13, 100, 46, 0.03),
  crest: b4Lc(126, 60, 130, 34, 133, 5, 156, 5, 163, 34, 166, 70, 157, 104, 144, 98, 140, 76),
  plume: b4Lc(112, 62, 109, 42, 112, 20, 121, 11, 131, 16, 131, 52, 120, 64),
  hair: [0, 1, 2, 3].map((i) => b4LcTube(0.4 - i * 0.02, 158 + i * 5, 164, 0.05, 156 + i * 6, 196, 0.06, 160 + i * 6, 222 - i * 7, 0.065, 178 + i * 5, 226 - i * 8, 0.03)),
};
/** Grooves that run out from a point, cut into what is there already. */
const b4Rays = (x, t, px, py, w, deep) => swell(deep * sin(atan2(t - (237 - py) * 0.0098, x - (px - 122) * 0.0118) * w));
const b4Crest = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, t = v + 0.95, d = n + 0.06;
  begin();
  metalPlinth(x, y, z, 0.7);
  add(smax(smax(poly(x, t, B4_LC.body), abs(d) - 0.4, 0.36), -z, 0.04), 2);
  add(limb(x, y, z, 0, 0, 0, 0, 0.3, 0.6, 0.36, 0.34), 2);
  if (dist() > 1.6) return dist() - 1.2;
  if (t > 1.2) {
    // The crest: a knob, one short feather and a tall fan of long ones.
    melt(tube(x, t, d, B4_LC.neck), 0.05, 0);
    if (dist() < 0.05) swell(0.02 * sin(t * 40));
    const f = smax(poly(x, t, B4_LC.crest), abs(d - 0.02) - 0.1, 0.06), p = smax(poly(x, t, B4_LC.plume), abs(d - 0.12) - 0.09, 0.06);
    if (f < dist()) { add(f, 0); if (f < 0.05) b4Rays(x, t, 118, 92, 34, 0.032); }
    if (p < dist()) { add(p, 0); if (p < 0.05) swell(0.02 * sin((t + x * 0.4) * 50)); }
  }
  if (d > 0) {
    // Ribbed shell at the nape, a round shell of feathers in the middle with a scroll in it.
    const f = smax(poly(x, t, B4_LC.fan), d - 0.42, 0.06);
    if (f < dist() + 0.05) { add(f, 0); if (dist() < 0.05) b4Rays(x, t, 72, 172, 22, 0.026); }
    const u = x - 0.1, w = t - 0.62, r = hypot(u, w);
    if (r < 0.46) { const e = egg(u, w, d - 0.3, 0.42, 0.4, 0.2); melt(e, 0.03, 2); if (dist() < 0.04 && r > 0.08) { const g = sin(atan2(w, u) * 11 + r * 7); swell(0.03 * g); if (g < -0.72) paint(-1, 3); } }
    add(hypot(hypot(u + 0.02, w - 0.06) - 0.09, d - 0.52) - 0.034, 0);
    // Visor with a scroll and a dark slit.
    add(smax(poly(x, t, B4_LC.visor), d - 0.46, 0.05), 1);
    if (material() === 1 && dist() < 0.05) { const p = x - 0.5, q = t - 0.95, s = hypot(p, q); sink(min(abs(s - 0.11) - 0.016, s - 0.035, max(abs(q - 0.17) - 0.02, abs(p) - 0.12), abs(q + 0.16) - 0.014), 0.05, 3, 0.01); }
    // The long tusk, ringed along its outer edge, and the scrolls under it.
    const k = tube(x, t, d, B4_LC.tusk);
    add(k + (k < 0.05 ? 0.012 * sin((t + x) * 60) : 0), 4);
    add(tube(x, t, d, B4_LC.low), 0);
    { const p = x + 0.44, q = t - 0.4; add(hypot(hypot(p, q) - 0.075, d - 0.46) - 0.034, 0); }
    if (x > 0.24 && t < 0.85) for (const h of B4_LC.hair) add(tube(x, t, d, h), 0);
    if (x < 0 && t < 0.4 && dist() < 0.04 && material() === 2) b4Rays(x, t, 78, 192, 16, 0.016);
  }
  return dist();
};

const B4_STAR = Array.from({ length: 20 }, (_, k) => { const i = k >> 1, a = PI / 2 + (i * PI) / 5, r = i & 1 ? 0.42 : 1; return r * (k & 1 ? sin(a) : cos(a)); });
/** The dog as a finger ring: he looks forward, and the band runs round behind him with a star on each shoulder. */
const b4Ring = (x, y, z) => {
  const k = 0.82, X = x / k, Y = (y + 0.2) / k, Z = (z - 0.76) / k, ax = abs(X), v = Y * 0.5 + Z * 0.866, n = Z * 0.5 - Y * 0.866;
  begin();
  const q = hypot(ax, n + 0.56) - 0.76, h = lerp(0.6, 0.32, clamp(-n / 1.2));
  add(smax(abs(q) - 0.08, abs(v + 0.04) - h, 0.05), 0);
  if (n < 0.1 && q > -0.1 && dist() < 0.12) {
    const s = 0.8 * (atan2(n + 0.56, ax) + 0.28), w = v + 0.04, p = hypot(s, w);
    if (p < 0.5) { const f = poly(s / 0.3, w / 0.3, B4_STAR) * 0.3; raise(abs(p - 0.4) - 0.035, 0.04, 0); if (p < 0.36) { sink(-f, 0.05, 3, 0.01); } }
  }
  add(smax(egg(x / k, v, n + 0.02, 0.94, 0.92, 0.6), -n - 0.3, 0.1), 0);
  if (dist() > 0.9) return (dist() - 0.6) * k;
  // Claws of the setting where head and band meet, and small ears laid back.
  melt(egg(ax - 0.84, v - 0.3, n + 0.12, 0.12, 0.2, 0.2), 0.04, 0);
  melt(egg(ax - 0.84, v + 0.34, n + 0.12, 0.12, 0.2, 0.2), 0.04, 0);
  melt(smax(egg(ax - 0.62, v - 0.78, n - 0.08, 0.2, 0.18, 0.16), -egg(ax - 0.62, v - 0.76, n - 0.22, 0.1, 0.09, 0.1), 0.04), 0.05, 0);
  if (n > 0) {
    b4DogFace(X, ax, v, n);
    // Deep furrows fanning out from the brow over the skull.
    if (v > 0.3 && dist() < 0.05 && material() === 0) swell(0.024 * sin(ax * 26 + v * 9));
  }
  return dist() * k;
};


model('80611223', 'Goldenstar Keycap', 'Metal projects', 'body gem collar deep tooth gem2 gem3 stud bead bead2', { collar: 'body', tooth: 'body', gem2: 'gem', gem3: 'gem', stud: 'collar', bead: 'body', bead2: 'body' }, metalLion(0.11), { step: 0.55, defaults: { gem: '#1f6a52', deep: '#191517' }, shapes: {
  slark: { map: b4Slark, of: (name, at) => at === 0 },
  doom: { map: b4Doom, of: (name, at) => at === 2 },
  crystal: { map: metalLion(0.21), of: (name, at) => at === 6 },
  crest: { map: b4Crest, of: (name, at) => at === 8 },
  flag: { map: metalSkull(b4Stones.flag, 0.16), of: (name, at) => at === 9 },
  ring: { map: b4Ring, of: (name, at) => at === 10 || at === 14 },
  loose: { map: metalSkull(b4Stones.loose, 0.04), of: (name, at) => at === 16 },
  dog: { map: metalDog, of: (name) => ['kerberus#1', 'Kerberus #2', 'Kerberus #3'].includes(name) },
  skull: { map: metalSkull(b4Stones.plain), of: (name) => ['Unnamed 2', 'Unnamed 4', 'Unnamed 5'].includes(name) },
  devil: { map: metalDevil, of: (name, at) => (name === 'Doom' || name === 'Slark') && at !== 0 && at !== 2 },
  helm: { map: metalHelm, of: (name) => name === 'CK' },
} });

// --- DCcaps: MooMoo ----------------------------------------------------------------------------------------
// A cow squeezed into a soft cube: a wide muzzle with two big black nostrils, bulging eyes set close together,
// two horns, and ears and hooves as bumps on the corners.

model('3273417b', 'DCcaps', 'MooMoo', 'body muzzle nostril horn pupil', { horn: 'muzzle', pupil: 'nostril' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.16, 0.32, 0.3), 0);
  if (n > -0.5) {
    // Ears on the top corners, cloven hooves on the bottom ones.
    melt(limb(ax, v, n, 0.7, 0.66, 0.14, 0.86, 0.82, 0.14, 0.19, 0.1), 0.1, 0);
    melt(limb(ax, v, n, 0.66, -0.76, 0.2, 0.74, -0.9, 0.28, 0.13, 0.11), 0.05, 0);
    melt(limb(ax, v, n, 0.78, -0.62, 0.18, 0.92, -0.72, 0.22, 0.13, 0.11), 0.05, 0);
  }
  if (n > 0) {
    add(limb(ax, v, n, 0.48, 0.64, 0.3, 0.42, 0.98, 0.5, 0.17, 0.055), 3);
    // Eyes: white balls with a black bead on each.
    melt(egg(ax - 0.23, v - 0.42, n - 0.36, 0.2, 0.2, 0.2), 0.05, 0);
    add(egg(ax - 0.235, v - 0.45, n - 0.52, 0.12, 0.12, 0.08), 4);
    // Muzzle, dipping in the middle of its upper edge.
    const e = smin(disc(ax - 0.36, v + 0.36, 0.44, 0.38), rect(x, v + 0.4, 0.44, 0.31, 0.1), 0.26);
    melt(smax(e, egg(x, v + 0.36, n - 0.1, 1.1, 0.8, 0.44), 0.12), 0.03, 1);
    const q = hypot(ax - 0.48, v + 0.34);
    add(hypot(q - 0.1, n - 0.5) - 0.075, 2);
    paint(q - 0.16, 2);
  }
  return dist();
}, { step: 0.7, defaults: { nostril: '#17151a' } });

// --- DCcaps: Old Bloke --------------------------------------------------------------------------------------
// An old schnauzer whose head is the whole key: bushy brows curling round both eyes, a big round nose, a beard
// that parts at the chin, and ears folded down the sides.

const oldBlokeBrow = [0.32, 0.56, 0.44, 0.08, 0.42, 0.74, 0.42, 0.12, 0.66, 0.79, 0.36, 0.13, 0.86, 0.62, 0.3, 0.12, 0.89, 0.36, 0.26, 0.07];
const oldBlokeEar = [0.6, 0.9, 0.06, 0.12, 0.86, 0.84, 0.02, 0.17, 0.98, 0.5, 0.0, 0.16, 1.0, 0.1, 0.02, 0.14, 0.98, -0.18, 0.04, 0.08];

model('422188b5', 'DCcaps', 'Old Bloke', 'body brow eye nose beard ear', { brow: 'beard', beard: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.34, 1.22, 0.3, 0.3), 0);
  if (dist() < 0.06 && v > 0.1 && n > -0.3) swell(0.013 * sin(x * 34 + 3 * sin(v * 5) + ax * 6));
  if (n > -0.5) melt(tube(ax, v, n, oldBlokeEar), 0.03, 5);
  if (n > 0) {
    // Muzzle: the beard spreads from the nose to both edges and hangs below the chin.
    const a = atan2(x, 0.1 - v), r = hypot(x, v - 0.1), hair = sin(a * 21 + 2.4 * noise(x * 5, v * 5, 1, 4) * 3 + r * 3);
    melt(egg(x, v + 0.2, n - 0.36, 0.42, 0.42, 0.34), 0.12, 4);
    melt(egg(ax - 0.34, v + 0.5, n - 0.3, 0.55, 0.52, 0.34), 0.08, 4);
    carve(limb(x, v, n, 0.08, -0.72, 0.68, 0.1, -1.12, 0.46, 0.02, 0.09), 0.08, 4);
    if (material() === 4 && dist() < 0.08) swell(0.034 * hair * clamp(r * 2.4 - 0.5) * smooth(0, 0.2, z));
    // Eyes and the brows round them.
    carve(egg(ax - 0.51, v - 0.42, n - 0.5, 0.33, 0.31, 0.2), 0.06, 0);
    add(ball(ax - 0.52, v - 0.42, n - 0.38, 0.245), 2);
    const b = tube(ax, v, n, oldBlokeBrow);
    melt(b + (b < 0.08 ? 0.012 * sin((ax + v) * 34) : 0), 0.03, 1);
    add(egg(x, v - 0.1, n - 0.72, 0.29, 0.25, 0.2), 3);
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#1c1c22', nose: '#1c1c20' } });

// --- DCcaps: Dog ----------------------------------------------------------------------------------------------
// A corgi sitting up on its haunches: big ears, a white blaze and muzzle, the tongue out, both soles
// turned towards you and a button on its belly.

model('414956d5', 'DCcaps', 'Dog', 'body blaze inner eye iris nose tongue paw pad belly button', { inner: 'body', paw: 'blaze', pad: 'paw', belly: 'blaze', button: 'belly', iris: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.42, 1.14, 0.2, 0.36), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n > -0.4) {
    // Ears, standing out over the corners.
    if (v > 0.1) {
      const e = poly(ax, v, [0.3, 0.6, 0.68, 0.98, 0.94, 1.04, 0.98, 0.78, 0.8, 0.34]) - 0.05;
      melt(smax(e, abs(n - 0.2) - 0.14, 0.09), 0.05, 0);
      if (n > 0.16) carve(max(e + 0.13, 0.24 - n), 0.05, 2);
    }
    melt(egg(x, v - 0.24, n - 0.22, 0.74, 0.58, 0.36), 0.08, 0);
    melt(egg(ax - 0.42, v + 0.02, n - 0.36, 0.34, 0.26, 0.2), 0.1, 0);
    if (dist() < 0.06) swell(0.03 * (noise(atan2(x, v - 0.1) * 13, hypot(x, v - 0.1) * 5, n * 3, 5) - 0.5));
  }
  if (n > 0) {
    // White: a stripe up the forehead, spots over the eyes, a ruff on the cheeks.
    paint(min(limb(x, v, 0, 0, 0.88, 0, 0, 0.3, 0, 0.09, 0.15), disc(ax - 0.27, v - 0.49, 0.17, 0.085), disc(ax - 0.3, v + 0.08 + 0.05 * sin(ax * 40), 0.32, 0.19)), 1);
    melt(egg(x, v + 0.08, n - 0.56, 0.36, 0.25, 0.27), 0.09, 1);
    melt(egg(ax - 0.2, v + 0.16, n - 0.6, 0.2, 0.15, 0.17), 0.05, 1);
    add(egg(x, v - 0.02, n - 0.84, 0.165, 0.13, 0.1), 5);
    // Eyes.
    carve(egg(ax - 0.33, v - 0.33, n - 0.68, 0.15, 0.12, 0.12), 0.05, 0);
    add(egg(ax - 0.33, v - 0.32, n - 0.52, 0.15, 0.125, 0.11), 4);
    if (material() === 4) paint(disc(ax - 0.325, v - 0.325, 0.105, 0.105), 3);
    // Smile and tongue.
    if (dist() < 0.06) sink(line(ax, v, 0, -0.3, 0.42, -0.2, 0.024), 0.05, 5, 0.01);
    if (v < 0) {
      melt(egg(x, v + 0.8, n - 0.28, 0.46, 0.36, 0.2), 0.05, 9);
      add(egg(x, v + 0.4, n - 0.62, 0.155, 0.17, 0.13), 6);
      add(smax(hypot(x, v + 0.8) - 0.11, abs(n - 0.46) - 0.07, 0.03), 10);
      if (material() === 10) sink(min(line(x, v + 0.8, -0.05, -0.05, 0.05, 0.05, 0.016), line(x, v + 0.8, -0.05, 0.05, 0.05, -0.05, 0.016)), 0.04, 10, 0.01);
      // Forepaws hang down, hind feet show four toes and a pad.
      add(limb(ax, v, n, 0.5, -0.4, 0.4, 0.33, -0.52, 0.54, 0.13, 0.14), 7);
      const p = (ax - 0.7) * 0.98 - (v + 0.74) * 0.18, q = (v + 0.74) * 0.98 + (ax - 0.7) * 0.18;
      melt(egg(p, q, n - 0.3, 0.29, 0.32, 0.22), 0.02, 7);
      add(egg(p, q + 0.09, n - 0.48, 0.17, 0.16, 0.09), 8);
      add(min(egg(abs(p) - 0.075, q - 0.19, n - 0.46, 0.07, 0.085, 0.1), egg(abs(p) - 0.205, q - 0.09, n - 0.43, 0.065, 0.085, 0.1)), 8);
    }
  }
  return dist();
}, { step: 0.62, defaults: { eye: '#17131a', nose: '#17151a', tongue: '#c02c34' } });

// --- DCcaps: Old Bloke v2 ----------------------------------------------------------------------------------
// An old schnauzer fast asleep: a combed beard as wide as the key, a leathery nose on top of it, and two bushy brows
// hanging over his closed eyes.

const oldBlokeHair = (x, v) => { const a = atan2(x, 0.7 - v), r = hypot(x, v - 0.7); return 0.045 * (noise(a * 21 + 1.8 * noise(x * 4, v * 4, 1, 3), r * 4.4, 1, 7) - 0.5); };

model('a182ea6', 'DCcaps', 'Old Bloke v2', 'body ear beard brow nose lid', { ear: 'body', beard: 'body', brow: 'beard' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.26, 1.28, 0.32, 0.26), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Small ears, folded over at the top corners.
  melt(egg(ax - 0.7, v - 0.92, n - 0.06, 0.21, 0.2, 0.17), 0.05, 1);
  if (n > -0.2) {
    carve(limb(ax, v, n, 0.62, 0.86, 0.27, 0.78, 0.96, 0.24, 0.05, 0.06), 0.05, 1);
    // Closed eyes, a dark line in the shade of the brows.
    melt(egg(ax - 0.42, v - 0.5, n - 0.3, 0.27, 0.15, 0.1), 0.06, 0);
    carve(tube(ax, v, n, [0.18, 0.55, 0.44, 0.03, 0.42, 0.5, 0.42, 0.06, 0.72, 0.36, 0.36, 0.035]), 0.03, 5);
    const b = smin(egg(x, v + 0.2, n - 0.26, 0.9, 0.7, 0.46), egg(x, v + 0.6, n - 0.24, 0.6, 0.48, 0.42), 0.12);
    if (b < 0.08) {
      add(b + oldBlokeHair(x, v), 2);
      if (material() === 2) carve(limb(x, v, n, 0, 0.3, 0.72, 0, -0.14, 0.74, 0.028), 0.03, 5);
    } else add(b - 0.03, 2);
    const w = tube(ax, v, n, [0.2, 0.7, 0.4, 0.12, 0.44, 0.8, 0.4, 0.165, 0.68, 0.74, 0.36, 0.155, 0.82, 0.56, 0.3, 0.11]);
    add(w + (w < 0.06 ? 0.024 * (noise(ax * 16 + v * 6, v * 4, 1, 5) - 0.5) : 0), 3);
    const s = egg(x, v - 0.36, n - 0.68, 0.26, 0.22, 0.18);
    add(s + (s < 0.05 ? 0.02 * (noise(x * 22, v * 22, n * 22, 9) - 0.5) : 0), 4);
  }
  return dist();
}, { step: 0.6, defaults: { nose: '#1d1c20', lid: '#2e2c30' } });

// --- DCcaps: Stuart ----------------------------------------------------------------------------------------
// A plain yellow key with one goggled eye on top, the strap running down both sides and a pocket badge on the front.

model('6765298c', 'DCcaps', 'Stuart', 'body ring white pupil strap badge', { badge: 'strap' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.03, r = hypot(x, Y);
  begin();
  add(cap(x, y, z, 0.64, 0.12, 0, 0.98), 0);
  if (ax > 0.36) {
    const b = dist();
    add(smax(max(abs(Y) - 0.1, 0.4 - z), b - 0.055, 0.03), 4);
    add(box(ax - 0.49, Y, z - 1.02, 0.07, 0.13, 0.06, 0.03), 1);
  }
  if (z > 0.7) {
    add(smax(r - 0.44, abs(z - 1.0) - 0.2, 0.05), 1);
    carve(max(r - 0.31, 1.02 - z), 0.03, 1);
    add(egg(x, Y, z - 1.0, 0.33, 0.33, 0.15), 2);
    if (material() === 2) paint(hypot(x, Y - 0.02) - 0.115, 3);
  }
  if (y < -0.5) {
    const d = smax(disc(x, z - 0.72, 0.4, 0.58), z - 0.7, 0.03);
    raise(d, 0.08, 5);
    sink(max(d + 0.08, z - 0.62), 0.05, 5);
    if (d < 0) { raise(disc(ax - 0.14, z - 0.47, 0.125, 0.13), 0.05, 5); }
  }
  return dist();
}, { step: 0.7, defaults: { white: '#f4f2ee', pupil: '#17151a', strap: '#1d1c20' } });

// --- DCcaps: Exoboy (Artkey x DCcaps) -------------------------------------------------------------------------
// The little astronaut again, with a cloak of a suit that flares out at the corners: a big round helmet leaning back, a glossy face
// with two tall eyes, a padded mouthpiece, a row of slots and a buckle on the hip.

model('f491a01a', 'DCcaps', 'Exoboy (Artkey x DCcaps)', 'body rim face eye pad slot buckle', { rim: 'body', pad: 'body', buckle: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), t = clamp(1 - z / 0.9), w = 0.68 + 0.34 * t ** 1.6;
  begin();
  const qx = ax - w + 0.2, qy = ay - w + 0.2, dip = 0.12 * t * max(0, 1 - (min(ax, ay) / 0.75) ** 2);
  add(smax(smax((hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - 0.2 + dip) * 0.8, z - 0.9, 0.2), -z, 0.04), 0);
  // v runs up the helmet, n sticks out of it.
  const v = (y - 0.2) * 0.83 + (z - 0.98) * 0.56, n = (z - 0.98) * 0.83 - (y - 0.2) * 0.56;
  add(egg(x, v, n, 0.88, 0.76, 0.46), 1);
  melt(ring(x * 0.97, v * 1.1, n - 0.2, 0.76, 0.13), 0.05, 1);
  if (n > 0) {
    carve(max(rect(x, v - 0.02, 0.69, 0.6, 0.5), 0.14 - n), 0.03, 5);
    add(smax(rect(x, v + 0.03, 0.64, 0.59, 0.44), egg(x, v, n - 0.1, 0.84, 0.8, 0.5), 0.12), 2);
    if (material() === 2) paint(rect(ax - 0.27, v - 0.05, 0.14, 0.245, 0.135), 3);
  }
  add(tube(ax, v, n, [0, -0.6, 0.48, 0.19, 0.24, -0.59, 0.47, 0.19, 0.42, -0.52, 0.42, 0.16]), 4);
  // Suit: slots, ear knobs, stub arms, buckle.
  if (y < -0.4 && dist() < 0.1) sink(rect(every(x + 0.02, 6, 0.17), z - 0.5, 0.055, 0.085, 0.05), 0.09, 5, 0.02);
  add(egg(ax - 0.91, y - 0.1, z - 0.94, 0.11, 0.2, 0.2), 1);
  add(limb(ax, y, z, 0.86, -0.22, 0.72, 0.93, -0.5, 0.46, 0.11, 0.14), 0);
  if (y < -0.5) {
    const p = x - 0.4, q = z - 0.27;
    add(box(p, y + 0.86, q - 0.05, 0.17, 0.13, 0.045, 0.03), 6);
    add(box(abs(p) - 0.12, y + 0.88, q + 0.05, 0.04, 0.12, 0.13, 0.03), 6);
    add(ball(p, y + 0.93, q + 0.08, 0.095), 6);
  }
  return dist();
}, { step: 0.65, defaults: { face: '#f4f3f4', eye: '#151418', slot: '#1c1b20' } });

// --- DCcaps: Cat-Dog-Hamster ------------------------------------------------------------------------------------
// A square furry head that could be any of the three: ears pressed flat into the corners, beady eyes under a frown, a button
// of a nose and two fat whisker pads over a small chin.

const catDogFur = (x, v, n) => { const a = atan2(x, v - 0.1), r = hypot(x, v - 0.1); return 0.014 * (noise(a * 16 + noise(x * 4, v * 4, n * 4, 3) * 1.5, r * 6, n > 0 ? 1 : n * 5, 7) - 0.5); };

model('1e5f5829', 'DCcaps', 'Cat-Dog-Hamster', 'body ear eye nose muzzle inner', { ear: 'body', muzzle: 'body', inner: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.34, 1.3, 0.3, 0.3), 0);
  if (dist() > 0.9) return dist() - 0.7;
  if (n > -0.3) {
    melt(box(x, v + 0.02, n - 0.1, 0.88 - 0.05 * v, 0.88, 0.34, 0.32), 0.08, 0);
    melt(egg(x, v + 0.42, n - 0.24, 0.92, 0.52, 0.32), 0.14, 0);
    if (v > 0.2) {
      // Ears, open towards you and leaning back into the corners.
      const e = poly(ax, v, [0.44, 0.68, 0.62, 0.78, 0.86, 0.98, 0.92, 0.64, 0.82, 0.42]) - 0.03;
      melt(smax(e, abs(n - 0.38) - 0.13, 0.08), 0.04, 1);
      if (n > 0.3) carve(max(poly(ax, v, [0.58, 0.66, 0.81, 0.86, 0.83, 0.6, 0.78, 0.5]) - 0.01, 0.42 - n), 0.05, 5);
    }
  }
  if (dist() < 0.05) swell(catDogFur(x, v, n));
  if (n > 0) {
    // Eyes with a corner drawn in towards the nose, and the brow over them.
    melt(limb(ax, v, n, 0.17, 0.24, 0.42, 0.6, 0.46, 0.4, 0.08, 0.07), 0.08, 0);
    add(ball(ax - 0.46, v - 0.16, n - 0.46, 0.17), 2);
    add(limb(ax, v, n, 0.44, 0.12, 0.5, 0.26, 0.08, 0.48, 0.08, 0.05), 2);
    if (v < 0.1) {
      const w = egg(ax - 0.31, v + 0.42, n - 0.5, 0.36, 0.25, 0.22);
      melt(w, 0.03, 4);
      if (w < 0.06) for (const k of [-0.09, 0.05]) carve(limb(ax, v, n, 0.4, -0.42 + k, 0.7, 0.68, -0.4 + 1.5 * k, 0.56, 0.025), 0.03, 4);
      melt(egg(x, v + 0.7, n - 0.44, 0.18, 0.14, 0.14), 0.06, 4);
    }
    add(egg(x, v + 0.12, n - 0.64, 0.145, 0.135, 0.12), 3);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- DCcaps: Chic Cap ----------------------------------------------------------------------------------------
// A chicken as a soft white pillow: a tall two-lobed comb at the back, two beads for eyes, a round beak and a heart-shaped wattle.

model('2a8f7346', 'DCcaps', 'Chic Cap', 'body comb wattle beak eye', { wattle: 'comb' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.74, 0.34, 0, 0.98), 0);
  melt(egg(x, y - 0.02, z - 0.62, 0.8, 0.8, 0.54), 0.1, 0);
  // Comb, a heart standing on its point.
  const p = (z - 1.42) * 0.94 + (y - 0.56) * 0.34, q = (y - 0.56) * 0.94 - (z - 1.42) * 0.34;
  add(egg((ax - 0.13) * 0.98 - p * 0.18, p * 0.98 + (ax - 0.13) * 0.18 - 0.04, q, 0.225, 0.42, 0.18), 1);
  melt(egg(x, p + 0.12, q, 0.2, 0.34, 0.17), 0.04, 1);
  if (material() !== 1 && n > 0) paint(disc(x, v - 0.72, 0.26, 0.16), 1);
  if (n > 0) {
    add(ball(ax - 0.41, v - 0.42, n - 0.4, 0.145), 4);
    add(ball(x, v - 0.2, n - 0.52, 0.25), 3);
    const h = poly(ax, v, [0, -0.1, 0.22, -0.15, 0.38, -0.38, 0.38, -0.64, 0.22, -0.76, 0, -0.64]) - 0.06, b = dist();
    add(smax(h, b - 0.13, 0.1), 2);
    if (h < 0 && b < 0.2) carve(limb(x, v, n, 0, -0.1, n - b + 0.14, 0, -0.52, n - b + 0.14, 0.03), 0.05, 2);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1d1a1c' } });

// --- DCcaps: Chipmunk ----------------------------------------------------------------------------------------
// A grumpy chipmunk in a top hat: small round ears beside the brim, narrowed eyes, full cheeks and one crooked tooth in a smirk.

model('49aa52f5', 'DCcaps', 'Chipmunk', 'body hat ear eye nose tooth mouth', { ear: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.34, 1.22, 0.24, 0.3), 0);
  if (n > -0.3) {
    // Cheeks and brow.
    melt(egg(ax - 0.48, v + 0.42, n - 0.16, 0.52, 0.5, 0.38), 0.12, 0);
    melt(egg(x, v - 0.3, n - 0.14, 0.78, 0.46, 0.32), 0.1, 0);
    melt(egg(ax - 0.76, v - 0.72, n - 0.08, 0.19, 0.2, 0.13), 0.04, 2);
    carve(egg(ax - 0.76, v - 0.73, n - 0.22, 0.1, 0.11, 0.08), 0.04, 2);
    if (n > 0) {
      // Eyes, tipped down towards the nose, a heavy lid above and a bag below.
      const p = (ax - 0.5) * 0.92 + (v - 0.28) * 0.39, q = (v - 0.28) * 0.92 - (ax - 0.5) * 0.39;
      melt(egg(p, q - 0.02, n - 0.36, 0.3, 0.22, 0.13), 0.06, 0);
      melt(limb(p, q, n, -0.24, 0.13, 0.5, 0.2, 0.17, 0.42, 0.06, 0.05), 0.05, 0);
      add(smax(egg(p, q, n - 0.42, 0.22, 0.16, 0.13), q - 0.09, 0.03), 3);
      // Muzzle and mouth.
      melt(egg(ax - 0.17, v + 0.04, n - 0.52, 0.21, 0.24, 0.17), 0.04, 0);
      melt(egg(x - 0.04, v + 0.58, n - 0.42, 0.44, 0.19, 0.2), 0.05, 0);
      const s = tube(x, v, n, [-0.14, -0.34, 0.66, 0.075, 0.12, -0.38, 0.66, 0.11, 0.36, -0.3, 0.6, 0.085, 0.52, -0.14, 0.52, 0.045]);
      carve(s, 0.03, 6);
      add(egg(x, v - 0.13, n - 0.68, 0.13, 0.115, 0.1), 4);
      add(box((x - 0.03) * 0.98 + (v + 0.34) * 0.17, (v + 0.34) * 0.98 - (x - 0.03) * 0.17, n - 0.63, 0.115, 0.12, 0.06, 0.035), 5);
    }
  }
  // Hat, tipped back a little.
  const X = x + 0.04, py = y - 0.34, pz = z - 1.24, h = pz * 0.94 + py * 0.34, q = py * 0.94 - pz * 0.34, r = hypot(X, q);
  if (h > -0.4) {
    add(smax((r - 0.34 - 0.1 * h) * 0.98, abs(h - 0.36) - 0.38, 0.06), 1);
    add(smax(hypot(X * 0.95, q) - 0.54, abs(h - 0.02 - 0.22 * X * X) - 0.045, 0.05) * 0.9, 1);
    add(ring(X, q, h - 0.1, 0.36, 0.05), 1);
  }
  return dist();
}, { step: 0.6, defaults: { hat: '#232127', eye: '#19171c', nose: '#19171c', tooth: '#f4f0e6' } });

// --- DCcaps: Classic Van --------------------------------------------------------------------------------------
// The front of an old camper van: a split windscreen under the roof, a white V with the round badge, two lamps with their
// indicators and a curved bumper.

const VAN_PANEL = [0, -0.52, 0.1, -0.46, 0.3, -0.16, 0.56, 0.1, 0.9, 0.24, 0.92, 1.1, 0, 1.1];

model('87d16284', 'DCcaps', 'Classic Van', 'body trim glass lamp badge blinker', { badge: 'lamp' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, bow = n + 0.1 * x * x;
  begin();
  add(smax(smax(wedge(x, y, z, 0.84, 0.22, 1.38, 0.5, 0.2), bow - 0.36, 0.14), v + 0.2 * x * x - 1.0, 0.1), 0);
  // Roof, a lip standing out over the windscreen and the sides.
  const b = dist();
  if (v > 0.1) add(smax(b - 0.045, 0.82 - 0.16 * x * x - v - 0.25 * max(0, -n), 0.05), 1);
  if (n > 0) {
    add(smax(smax(poly(ax, v, VAN_PANEL), b - 0.04, 0.03), 0.02 - n, 0.03), 1);
    add(smax(smax(rect(x, v - 0.93 + 0.18 * x * x, 0.84, 0.11, 0.1), bow - 0.46, 0.06), 0.1 - n, 0.03), 1);
    carve(max(rect(ax - 0.41, v - 0.56 + 0.05 * x * x, 0.345, 0.21, 0.06), 0.33 - bow), 0.03, 2);
    // Badge.
    const V = v - 0.05, r = hypot(x, V);
    if (r < 0.35) {
      raise(abs(r - 0.225) - 0.035, 0.05, 4);
      raise(min(line(ax, V, 0, 0.02, 0.09, 0.2, 0.026), line(ax, V, 0, -0.03, 0.07, -0.17, 0.026), line(ax, V, 0.07, -0.17, 0.18, 0.08, 0.026)), 0.035, 4);
    }
    add(egg(ax - 0.6, v + 0.28, bow - 0.36, 0.2, 0.2, 0.12), 3);
    add(egg(ax - 0.62, v - 0.03, bow - 0.35, 0.09, 0.085, 0.07), 5);
    // Bumper.
    add(tube(ax, v, bow, [0, -0.66, 0.38, 0.12, 0.5, -0.7, 0.38, 0.115, 0.86, -0.79, 0.36, 0.09]), 1);
  }
  return dist();
}, { step: 0.65, defaults: { trim: '#f3f0e8', glass: '#4c5674', lamp: '#646a78', blinker: '#f59a2c' } });

// --- DCcaps: Cute Cthulhu --------------------------------------------------------------------------------------
// A domed head with two big round eyes under a frown, and a beard of fat tentacles spreading out over the front of the key.

const CUTE_CTHULHU = [[-0.6, -0.92, -0.98, -0.8, 0.16], [-0.42, -0.68, -0.66, -1.02, 0.17], [-0.18, -0.38, -0.34, -1.06, 0.17], [0.0, -0.08, 0.02, -1.0, 0.16], [0.14, 0.2, 0.32, -1.08, 0.15], [0.34, 0.46, 0.62, -1.0, 0.16], [0.5, 0.74, 0.96, -0.84, 0.14], [0.6, 0.86, 1.06, -0.54, 0.13]];

model('f9e8f025', 'DCcaps', 'Cute Cthulhu', 'body eye beard', { beard: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.3, 1.42, 0.3, 0.26), hypot(max(ax - 0.36, 0), max(v - 0.36, 0)) - 0.6, 0.12), 0);
  if (n > -0.2) {
    // Round sockets, brows that run together in a V, a furrow up the forehead.
    melt(ring(ax - 0.48, v - 0.34, n - 0.32, 0.31, 0.075), 0.06, 0);
    melt(tube(ax, v, n, [0.06, 0.24, 0.42, 0.075, 0.26, 0.56, 0.4, 0.075, 0.5, 0.7, 0.34, 0.07]), 0.05, 0);
    if (n > 0) {
      carve(limb(x, v, n, 0, 0.38, 0.38, 0, 0.72, 0.34, 0.035, 0.02), 0.05, 0);
      carve(limb(ax, v, n, 0.06, 0.62, 0.36, 0.2, 0.84, 0.26, 0.025), 0.05, 0);
      add(ball(ax - 0.48, v - 0.34, n - 0.32, 0.25), 1);
    }
    // Beard.
    if (v < 0.3) {
      melt(egg(x, v + 0.22, n - 0.28, 0.78, 0.36, 0.34), 0.08, 2);
      melt(box(x, v + 0.62, n - 0.24, 0.92 - 0.12 * v * v, 0.42, 0.28, 0.2), 0.06, 2);
      let d = 9;
      for (const [a, b, c, e, r] of CUTE_CTHULHU) d = min(d, tube(x, v, n, [a, -0.12, 0.42 - 0.1 * a * a, 0.1, b, e * 0.52, 0.52 - 0.24 * b * b, r, c, e, 0.4 - 0.2 * c * c, r * 0.85]));
      melt(d, 0.05, 2);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1b1a1e' } });

// --- DCcaps: Hipooo --------------------------------------------------------------------------------------------
// A hippo that is mostly snout: a wide pillow of a muzzle with two ringed nostrils on top, pink eyes deep in their sockets, tiny
// pierced ears and two teeth on the lower lip.

model('de4df02f', 'DCcaps', 'Hipooo', 'body eye tooth mouth socket', { mouth: 'body', socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x / 0.9, (y - 0.08) / 0.9, z / 0.9, 0.86, 0.24, 1.46, 0.4, 0.18) * 0.9, 0);
  add(ball(ax - 0.72, v - 0.84, n - 0.16, 0.18), 0);
  if (n > -0.3) {
    carve(ball(ax - 0.73, v - 0.84, n - 0.36, 0.1), 0.03, 3);
    carve(egg(ax - 0.35, v - 0.5, n - 0.42, 0.23, 0.3, 0.3), 0.05, 4);
    add(egg(ax - 0.35, v - 0.36, n - 0.26, 0.17, 0.2, 0.15), 1);
    // Lower lip, then the muzzle over it.
    melt(limb(ax, v, n, 0, -0.9, 0.36, 0.36, -0.9, 0.34, 0.17, 0.17), 0.05, 0);
    const m = smin(limb(ax, v, n, 0, -0.34, 0.36, 0.66, -0.47, 0.24, 0.38, 0.4), egg(x, v + 0.36, n - 0.36, 0.92, 0.39, 0.4), 0.1);
    carve(max(m - 0.04, v + 0.5, ax - 0.42), 0.04, 3);
    add(m, 0);
    add(limb(ax, v, n, 0.42, -0.74, 0.52, 0.42, -0.9, 0.5, 0.125, 0.105), 2);
    // Nostrils.
    const p = ax - 0.44, q = (v - 0.04) * 0.9 - (n - 0.62) * 0.43, o = (n - 0.62) * 0.9 + (v - 0.04) * 0.43;
    melt(ball(p, q, o, 0.15), 0.03, 0);
    carve(ball(p, q, o - 0.15, 0.08), 0.03, 3);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f2b8d4', tooth: '#f4f2ee' } });

// --- DCcaps: Mini Reaper -----------------------------------------------------------------------------------------
// The first little reaper: a smooth skull with tall oval eyes and a row of slits for teeth, set into a thick arched hood with the
// maker's two letters pressed into the front.

const MINI_REAPER_ONE = [0, 0.3, 0.7, 0.2, 0.76, -0.24, 0.72, -0.34, 0.48, -0.38, 0.42, -0.72, 0.36, -0.77, 0, -0.77];

model('9d890d51', 'DCcaps', 'Mini Reaper', 'body rim skull socket stamp', { rim: 'body', skull: 'body', socket: 'skull', stamp: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.2, 1.62, 0.64, 0.12), hypot(max(ax - 0.36, 0), max(v - 0.42, 0)) - 0.62, 0.1), 0);
  if (n > 0) {
    if (n > 0.4) paint(-0.72 - v, 1);
    const well = smax(hypot(max(ax - 0.26, 0), max(v - 0.34, 0)) - 0.54, max(-0.72 - v, ax - 0.8), 0.14);
    carve(max(well, 0.2 - n), 0.08, 1);
    const V = v * 1.06 - 0.05, front = n + 0.16 * x * x + 0.1 * V * V;
    add(slab(smin(rect(x, V - 0.2, 0.68, 0.6, 0.42), poly(ax, V, MINI_REAPER_ONE), 0.04), front, 0.1, 0.66, 0.1), 2);
    const p = (ax - 0.37) * 0.99 + (V - 0.12) * 0.12, q = (V - 0.12) * 0.99 - (ax - 0.37) * 0.12;
    carve(egg(p, q, n - 0.7, 0.215, 0.29, 0.17), 0.05, 3);
    carve(egg((ax - 0.085) - 0.4 * (V + 0.28), V + 0.28, n - 0.64, 0.042, 0.065, 0.1), 0.02, 3);
    if (V > -0.8 && material() === 2) carve(max(min(line(x, V, -0.21, -0.8, -0.18, -0.52, 0.024), line(x, V, 0.07, -0.8, 0.07, -0.56, 0.024), line(x, V, 0.31, -0.8, 0.28, -0.52, 0.024)), 0.5 - n), 0.02, 3);
  }
  if (y < -0.75 && z < 0.7) {
    const w = z - 0.33, D = min(line(x, w, -0.28, -0.15, -0.28, 0.15, 0.04), max(abs(disc(x + 0.26, w, 0.21, 0.16)) - 0.04, -0.28 - x)), c = max(abs(disc(x - 0.24, w, 0.18, 0.16)) - 0.04, x - 0.32);
    sink(min(D, c), 0.05, 4, 0.02);
  }
  return dist();
}, { step: 0.7 });

// --- DCcaps: Orc -------------------------------------------------------------------------------------------
// An orc's head with the face on top of a tall, plain block. The jaw juts out furthest, two tusks stand up at each
// corner of the mouth, the pointed ears lie back along the sides.

const ORC_EAR = [0.88, -0.2, 0.82, 0.1, 0.96, 0.0, 0.92, 0.2, 1.02, 0.28, 1.08, 0.15, 1.06, 0.48, 1.18, 0.07, 1.05, 0.64, 1.26, 0.015];
const ORC_LIP = [0.0, -0.4, 0.34, 0.15, 0.36, -0.38, 0.33, 0.16, 0.7, -0.27, 0.22, 0.13];

model('b51d1131', 'DCcaps', 'Orc', 'body tusk eye socket ear mouth', { ear: 'body', mouth: 'socket' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1.2, v = y * 0.94 + Z * 0.342, n = Z * 0.94 - y * 0.342;
  begin();
  add(cap(x, y, z, 0.93, 0.34, 0, 1.3), 0);
  if (dist() > 0.9) return dist() - 0.7;
  // Skull and heavy jaw.
  melt(egg(x, v - 0.28, n + 0.14, 0.84, 0.62, 0.44), 0.16, 0);
  melt(egg(x, v + 0.5, n + 0.1, 0.96, 0.44, 0.46), 0.18, 0);
  // Ears, flat against the sides with the tip towards the back.
  if (ax > 0.6) {
    add(tube(ax, y, z, ORC_EAR), 4);
    if (ax > 0.95) carve(limb(ax, y, z, 1.13, -0.06, 0.96, 1.16, 0.32, 1.12, 0.11, 0.04), 0.04, 4);
  }
  if (n > -0.1) {
    // Mouth: a dark line between the cheeks and the lip that sticks out under it.
    carve(max(abs(v + 0.2 - 0.16 * ax * ax) - 0.035, ax - 0.78, 0.16 - n), 0.05, 5);
    melt(tube(ax, v, n, ORC_LIP), 0.08, 0);
    melt(egg(ax - 0.34, v + 0.05, n - 0.2, 0.32, 0.13, 0.14), 0.1, 0);
    // Scowl: thick brow, folds over the nose, small eyes far back.
    carve(egg((ax - 0.42) * 0.95 + (v - 0.24) * 0.3, (v - 0.24) * 0.95 - (ax - 0.42) * 0.3, n - 0.34, 0.25, 0.11, 0.16), 0.05, 3);
    add(egg(ax - 0.42, v - 0.23, n - 0.21, 0.13, 0.085, 0.09), 2);
    melt(limb(ax, v, n, 0.08, 0.3, 0.33, 0.66, 0.47, 0.18, 0.1, 0.09), 0.07, 0);
    if (dist() < 0.06) {
      sink(max(abs(ax - 0.07 - 0.35 * (v - 0.36)) - 0.018, abs(v - 0.46) - 0.13), 0.05, 0, 0.03);
      sink(max(abs(v - 0.62 + 0.25 * ax * ax) - 0.015, ax - 0.5), 0.03, 0, 0.03);
    }
    // Pug nose.
    melt(egg(x, v - 0.08, n - 0.34, 0.17, 0.12, 0.13), 0.06, 0);
    carve(egg(ax - 0.085, v - 0.07, n - 0.47, 0.05, 0.04, 0.07), 0.02, 5);
    // Tusks.
    add(limb(ax, v, n, 0.66, -0.26, 0.28, 0.7, 0.03, 0.4, 0.1, 0.03), 1);
    add(limb(ax, v, n, 0.44, -0.28, 0.36, 0.44, -0.09, 0.46, 0.075, 0.03), 1);
  }
  return dist();
}, { step: 0.65, defaults: { tusk: '#efe9d8', eye: '#1b1719', socket: '#1b1719' } });

// --- DCcaps: Sad Cat ---------------------------------------------------------------------------------------
// The square head of a cat close to tears: huge black eyes under lids that droop outwards, folded ears at the
// corners, full cheeks with the whiskers cut into them. Some wear a patch over each eye.

const SADCAT_EAR = [0.44, 0.96, 0.52, 0.78, 0.74, 0.7, 1.08, 0.66, 1.06, 0.84, 0.9, 1.0];

model('5e2c8b7b', 'DCcaps', 'Sad Cat', 'body left right eye rim nose glint', { left: 'body', right: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.46, 1.24, 0.3, 0.34), 0);
  if (dist() > 0.9) return dist() - 0.7;
  melt(box(x, v - 0.32, n - 0.06, 0.9, 0.62, 0.38, 0.24), 0.1, 0);
  melt(egg(ax - 0.54, v + 0.42, n - 0.14, 0.54, 0.44, 0.44), 0.16, 0);
  if (dist() < 0.07) {
    const a = atan2(x, v + 0.1), r = hypot(x, v + 0.1);
    swell(0.026 * (noise(a * 16 + noise(x * 4, v * 4, n * 4, 5) * 1.5, r * 5, n > 0 ? 1 : n * 5, 9) - 0.5));
  }
  if (n > 0) {
    // Muzzle, mouth and chin.
    melt(egg(ax - 0.27, v + 0.36, n - 0.5, 0.31, 0.2, 0.16), 0.08, 0);
    melt(egg(x, v + 0.68, n - 0.42, 0.28, 0.13, 0.12), 0.1, 0);
    if (dist() < 0.06) {
      sink(min(line(ax, v, 0, -0.47, 0.13, -0.54, 0.024), line(ax, v, 0.13, -0.54, 0.28, -0.64, 0.02)), 0.07, 0, 0.03);
      const w = every(v + 0.36 + 0.1 * (ax - 0.3), 2, 0.12);
      sink(max(abs(w) - 0.02, abs(ax - 0.42) - 0.2), 0.06, 0, 0.025);
    }
    // Eyes and the lids over them.
    carve(egg(ax - 0.47, v - 0.07, n - 0.54, 0.31, 0.27, 0.2), 0.05, 4);
    add(egg(ax - 0.47, v - 0.07, n - 0.42, 0.265, 0.235, 0.18), 3);
    if (material() === 3) paint(min(disc(x - 0.47 + 0.08, v - 0.13, 0.05), disc(x + 0.47 + 0.08, v - 0.13, 0.05)), 6);
    add(limb(ax, v, n, 0.24, 0.33, 0.54, 0.82, 0.16, 0.4, 0.08, 0.075), 0);
    melt(limb(ax, v, n, 0.24, 0.4, 0.46, 0.82, 0.24, 0.32, 0.1, 0.09), 0.08, 0);
    add(egg(x, v + 0.12, n - 0.64, 0.155, 0.09, 0.1), 5);
    melt(egg(x, v + 0.19, n - 0.61, 0.08, 0.07, 0.09), 0.03, 5);
  }
  // Ears folded forward over the corners.
  if (v > 0.3) {
    carve(limb(ax, v, n, 0.52, 0.68, 0.5, 1.0, 0.54, 0.4, 0.07), 0.05);
    melt(smax(poly(ax, v, SADCAT_EAR) - 0.05, abs(n - 0.42) - 0.14, 0.08), 0.03, 0);
  }
  if (material() === 0) paint(max(0.2 + 0.1 * (0.95 - v) - ax, 0.27 - 0.36 * smooth(0.62, 0.88, ax) - v + 0.02 * sin(ax * 40)), x < 0 ? 1 : 2);
  return dist();
}, { step: 0.6, defaults: { eye: '#17161b', rim: '#17161b', nose: '#e2a5b4', glint: '#f4f6fa' } });

// --- DCcaps: Dickey ------------------------------------------------------------------------------------------
// A long-nosed monkey on a shaggy block: the pale face is two round lobes over the hanging nose, which has a groove
// down the middle and a dimple near the tip. Small ears like buttons on both sides.

const DICKEY_BROW = [0.08, 0.5, 0.15, 0.61, 0.28, 0.64, 0.4, 0.53];

model('e2113d22', 'DCcaps', 'Dickey', 'body face brow eye ear', { ear: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.8, v = y * 0.94 + Z * 0.342, n = Z * 0.94 - y * 0.342;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.3, 0, 1.3), n - 0.3 + 0.12 * (x * x + v * v), 0.24), 0);
  if (dist() > 0.8) return dist() - 0.6;
  const f = smin(disc(ax - 0.25, v - 0.46, 0.29, 0.31), disc(x, v - 0.2, 0.24, 0.3), 0.08);
  const g = min(f, disc(x, v + 0.3, 0.36, 0.5));
  if (n > 0 && dist() < 0.06) {
    // Short strokes of fur that run out from the face, which lies in a dent.
    if (g < 0.4) sink(g - 0.07, 0.07, 0, 0.06);
    if (g > 0.1) {
      const a = atan2(v + 0.05, x) * 5.5, i = round(a), r = hypot(x, v + 0.05);
      sink(max(abs(a - i + 0.12 * sin(r * 9)) * r / 5.5 - 0.02, abs(((r * 2.7 + 0.1 + (i & 1) * 0.5) % 1) - 0.5) * 0.37 - 0.09), 0.05, 0, 0.02);
    }
  }
  add(egg(ax - 0.95, v - 0.06, n + 0.04, 0.14, 0.27, 0.22), 4);
  carve(egg(ax - 1.06, v - 0.06, n - 0.14, 0.06, 0.15, 0.1), 0.03, 4);
  if (n > 0) {
    add(smax(f, abs(n - 0.26) - 0.13, 0.08), 1);
    melt(egg(x, v + 0.34, n - 0.26, 0.33, 0.46, 0.25), 0.05, 1);
    if (dist() < 0.06) {
      sink(line(x, v, 0, -0.02, 0, -0.46, 0.022), 0.05, 1, 0.025);
      carve(egg(x, v + 0.6, n - 0.5, 0.085, 0.07, 0.1), 0.03, 1);
      let b = 9;
      for (let i = 2; i < 8; i += 2) b = min(b, line(ax, v, DICKEY_BROW[i - 2], DICKEY_BROW[i - 1], DICKEY_BROW[i], DICKEY_BROW[i + 1], 0.038));
      raise(b, 0.03, 2, 0.02);
      if (material() === 1) paint(disc(ax - 0.2, v - 0.36, 0.095, 0.105), 3);
    }
  }
  return dist();
}, { step: 0.65, defaults: { brow: '#1c1a1e', eye: '#1c1a1e' } });

// --- P.Craft Studio: A1_Limited Raffle: Shinuki ----------------------------------------------------------------
// A shaggy beast mask that fills the whole key: round ears, a third eye on the forehead, brows that roll into a spiral,
// skulls for pupils and a pale moustache over two rows of teeth with a tusk swinging out on each side.

const SHINUKI_LIP = [0, -0.35, 0.72, 0.08, 0.3, -0.38, 0.62, 0.1, 0.62, -0.36, 0.42, 0.12, 0.88, -0.24, 0.18, 0.13, 0.98, 0.0, -0.06, 0.08];
const SHINUKI_BROW = [0.36, 0.1, 0.66, 0.085, 0.54, 0.14, 0.58, 0.085, 0.76, 0.26, 0.44, 0.075, 0.88, 0.36, 0.34, 0.06, 0.97, 0.52, 0.28, 0.035];
const SHINUKI_TUSK = [0.42, -0.56, 0.5, 0.1, 0.68, -0.6, 0.52, 0.12, 0.9, -0.55, 0.48, 0.09, 1.12, -0.42, 0.44, 0.03];
const SHINUKI_FANG = [0.36, -0.54, 0.58, 0.08, 0.48, -0.66, 0.6, 0.085, 0.52, -0.84, 0.54, 0.03];
const SHINUKI_STREAK = [0.16, 0.76, 0.44, 0.03, 0.12, 0.64, 0.49, 0.035, 0.21, 0.52, 0.49, 0.035, 0.18, 0.36, 0.56, 0.03];
const SHINUKI_ARM = [0.98, -0.3, 0.02, 0.09, 0.86, -0.56, 0.2, 0.1, 0.6, -0.72, 0.32, 0.1];

model('89d7d192', 'P.Craft Studio', 'A1_Limited Raffle - Shinuki', 'body ear inner gem ridge brow socket white skull nose lip teeth bar disc frame arm nail streak flame', {
  inner: 'teeth', gem: 'teeth', ridge: 'body', socket: 'teeth', white: 'ridge', skull: 'teeth', lip: 'ear', nose: 'teeth', disc: 'teeth', bar: 'lip', frame: 'brow', arm: 'ridge', nail: 'lip', streak: 'body', flame: 'ridge',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.2) return n - 1.0;
  begin();
  add(wedge(x, y, z, 0.96, 0.16, 1.12, 0.08, 0.16), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Head: a broad skull that runs down into a snout.
  melt(egg(x, v - 0.32, n - 0.06, 0.92, 0.72, 0.42), 0.08, 0);
  melt(egg(x, v - 0.02, n - 0.4, 0.42, 0.34, 0.34), 0.16, 0);
  if (dist() < 0.07 && v > -0.3) swell(0.024 * sin(atan2(x, v + 0.5) * 24 + 2.5 * sin(v * 9 + ax * 4)) * smooth(-0.3, 0, v));
  if (ax > 0.7) {
    add(smax(hypot(v - 0.02, n + 0.08) - 0.2, abs(ax - 0.96) - 0.1, 0.04), 14);
    add(hypot(hypot(v - 0.02, n + 0.02) - 0.1, ax - 1.05) - 0.06, 13);
  }
  if (v < -0.2) {
    add(tube(ax, v, n, SHINUKI_ARM), 15);
    add(box(ax - 0.8, v + 0.8, n - 0.22, 0.16, 0.13, 0.14, 0.05), 15);
    add(egg(ax - 0.74, v + 0.78, n - 0.38, 0.09, 0.065, 0.06), 16);
    add(egg(ax - 0.6, v + 0.9, n - 0.3, 0.07, 0.1, 0.08), 15);
  }
  if (n > 0) {
    // Moustache, with tufts at both ends.
    if (v < 0.25) add(tube(ax, v, n, SHINUKI_LIP) - 0.018 * sin(ax * 26 + v * 9), 10);
    if (v < -0.2) {
      const q = n - 0.6 + 0.42 * x * x;
      add(box(x, v + 0.6, q, 0.42, 0.18, 0.12, 0.05), 11);
      if (dist() < 0.05 && material() === 11) {
        sink(abs(v + 0.62) - 0.02, 0.07, 11, 0.02);
        sink(abs(every(x, 5, 0.155)) - 0.018, 0.05, 11, 0.02);
      }
      add(tube(ax, v, n, SHINUKI_FANG), 11);
      add(tube(ax, v, n, SHINUKI_TUSK), 11);
      add(limb(ax, v, n, 0, -0.86, 0.52, 0.42, -0.83, 0.46, 0.065, 0.075), 12);
    }
    // Nose.
    add(egg(x, v + 0.14, n - 0.8, 0.17, 0.09, 0.12), 9);
    melt(egg(x, v + 0.22, n - 0.8, 0.085, 0.1, 0.09), 0.04, 9);
    // Eyes: a rim, a dark ball and a skull for a pupil.
    if (v < 0.25) {
      add(egg(ax - 0.62, v + 0.08, n - 0.42, 0.26, 0.23, 0.14), 6);
      add(egg(ax - 0.61, v + 0.05, n - 0.48, 0.215, 0.19, 0.14), 7);
      add(egg(ax - 0.59, v + 0.03, n - 0.6, 0.11, 0.1, 0.09), 8);
      add(box(ax - 0.59, v + 0.13, n - 0.61, 0.06, 0.055, 0.06, 0.02), 8);
      if (n > 0.6) carve(egg(abs(ax - 0.59) - 0.05, v + 0.04, n - 0.69, 0.034, 0.036, 0.06), 0.01, 7);
    }
    // Brows: a rope that rolls up at the inner end.
    if (v > -0.1) {
      add(tube(ax, v, n, SHINUKI_BROW), 5);
      if (ax < 0.65) add(coil(ax - 0.33, v - 0.13, n - 0.7, 0.13, 1.2, 0.05, 0.75), 5);
      add(egg((ax - 0.5) * 0.8 + (v - 0.33) * 0.6, (v - 0.33) * 0.8 - (ax - 0.5) * 0.6, n - 0.52, 0.17, 0.075, 0.08), 18);
    }
    // Third eye in its folds.
    if (ax < 0.4 && v > 0) {
      add(smax(egg(x, v - 0.36, n - 0.5, 0.2, 0.34, 0.12), -0.02 - 0.03 * sin(hypot(x * 1.5, v - 0.36) * 40), 0.03), 4);
      add(egg(x, v - 0.38, n - 0.58, 0.1, 0.135, 0.09), 3);
    }
    if (v > 0.2 && ax < 0.4) add(tube(ax, v, n, SHINUKI_STREAK), 17);
  }
  // Ears.
  if (v > 0.4) {
    const p = ax - 0.54, q = v - 0.76, r = q > 0 ? hypot(p, q * 0.8) : abs(p), t = n - 0.28 + 0.3 * q;
    add(smax(r - 0.23, max(abs(t) - 0.2, -0.1 - q), 0.07), 1);
    carve(max(r - 0.12, 0.08 - t, -0.3 - q), 0.02, 2);
    if (material() === 2 && dist() < 0.05) swell(0.016 * sin(q * 48));
    add(limb(ax, y, z, 0.36, 0.94, 1.08, 0.94, 0.94, 1.02, 0.07), 14);
  }
  return max(dist(), -z);
}, { name: 'A1_Limited Raffle: Shinuki', step: 0.65 });

// --- P.Craft Studio: A3_Limited Raffle: Neko --------------------------------------------------------------------
// A cat behind a flat mask with a raised rim. A skull with a crossbone sits between the ears of the mask, two fists
// with thick cuffs rest under it, two more paws are thrown up behind it.

const RAFFLENEKO_MASK = [-0.3, -0.65, 0.17, -0.64, 0.23, -0.56, 0.68, -0.43, 0.74, -0.2, 0.79, 0.28, 0.64, 0.6, 0.4, 0.42, 0.3, 0.32, -0.3, 0.32];
const RAFFLENEKO_HOOD = [-0.3, -0.72, 0.3, -0.68, 0.76, -0.5, 0.84, -0.2, 0.9, 0.3, 0.66, 0.78, 0.4, 0.58, -0.3, 0.6];
const RAFFLENEKO_EYE = [0.2, -0.17, 0.27, -0.07, 0.37, -0.01, 0.48, 0.0];

model('becc1cd3', 'P.Craft Studio', 'A3_Limited Raffle - Neko', 'body mask ear skull hole knob nose muzzle eye paw pad cuff spike disc ring fore spot braid buckle', {
  ear: 'body', hole: 'body', knob: 'skull', nose: 'skull', muzzle: 'hole', eye: 'spike', pad: 'muzzle', paw: 'mask', cuff: 'skull', disc: 'body', ring: 'mask', fore: 'body', spot: 'spike', braid: 'mask', buckle: 'mask',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.2) return n - 1.0;
  begin();
  add(wedge(x, y, z, 0.95, 0.16, 1.1, 0.04, 0.14), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Sides: a round lid, braids of fur, spikes.
  if (ax > 0.6) {
    add(smax(hypot(v - 0.06, n + 0.08) - 0.24, abs(ax - 0.94) - 0.08, 0.04), 14);
    add(smax(hypot(v - 0.06, n + 0.08) - 0.17, abs(ax - 0.96) - 0.1, 0.03), 13);
    const i = clamp(round((-0.42 - v) / 0.15), 0, 3);
    add(egg(ax - 0.92, v + 0.42 + 0.15 * i, n - 0.1, 0.13, 0.1, 0.14), 17);
    add(limb(ax, v, n, 0.82, -0.2, 0.3, 1.06, -0.12, 0.28, 0.13, 0.03), 12);
    add(limb(ax, v, n, 0.82, -0.28, 0.3, 0.98, -0.36, 0.3, 0.11, 0.03), 12);
  }
  // Raised paws at the back corners.
  if (v > 0.3) {
    const p = (ax - 0.8) * 0.94 - (v - 0.72) * 0.34, q = (v - 0.72) * 0.94 + (ax - 0.8) * 0.34;
    add(egg(p, q, n - 0.1, 0.2, 0.28, 0.24), 15);
    if (n > 0.1) paint(min(disc(p, q - 0.13, 0.075), disc(p, q + 0.09, 0.08)), 16);
    add(egg(every(x, 5, 0.14), v - 0.95, n - 0.1, 0.08, 0.12, 0.14), 17);
  }
  if (n > 0) {
    // Hood and mask.
    add(smax(poly(ax * 0.94, v, RAFFLENEKO_HOOD) - 0.02, abs(n - 0.2 + 0.08 * x * x) - 0.16, 0.08), 0);
    const d = poly(ax * 0.94, v, RAFFLENEKO_MASK), t = n - 0.36 + 0.1 * x * x;
    add(smax(d - 0.02, abs(t) - 0.08, 0.05), 1);
    add(smax(abs(d + 0.015) - 0.035, abs(t - 0.05) - 0.08, 0.04), 1);
    if (n > 0.3 && material() === 1) {
      paint(poly(ax, v, [0.44, 0.33, 0.66, 0.53, 0.75, 0.29]), 2);
      let e = 9;
      for (let i = 2; i < 8; i += 2) e = min(e, line(ax, v, RAFFLENEKO_EYE[i - 2], RAFFLENEKO_EYE[i - 1], RAFFLENEKO_EYE[i], RAFFLENEKO_EYE[i + 1], 0.042));
      paint(e, 8);
    }
    add(egg(ax - 0.1, v + 0.36, n - 0.47, 0.125, 0.1, 0.1), 7);
    add(egg(x, v + 0.45, n - 0.46, 0.055, 0.055, 0.06), 7);
    add(egg(x, v + 0.25, n - 0.5, 0.085, 0.07, 0.09), 6);
    // Skull and bones.
    if (v > 0) {
      add(egg(ax - 0.36, v - 0.87, n - 0.34, 0.14, 0.12, 0.14), 5);
      add(egg(ax - 0.44, v - 0.76, n - 0.34, 0.13, 0.11, 0.13), 5);
      add(egg(x, v - 0.65, n - 0.4, 0.36, 0.27, 0.26), 3);
      melt(box(x, v - 0.43, n - 0.47, 0.24, 0.12, 0.15, 0.07), 0.05, 3);
      if (material() === 3 && n > 0.45) {
        carve(egg(ax - 0.175, v - 0.63, n - 0.66, 0.095, 0.075, 0.12), 0.02, 4);
        carve(egg(x, v - 0.53, n - 0.68, 0.035, 0.05, 0.08), 0.01, 4);
        sink(max(abs(every(x, 3, 0.13)) - 0.016, v - 0.41), 0.05, 3, 0.02);
      }
    }
    // Fists in their cuffs, belt with a buckle.
    if (v < -0.4) {
      add(egg(ax - 0.62, v + 0.8, n - 0.2, 0.3, 0.22, 0.17), 11);
      add(egg(ax - 0.54, v + 0.7, n - 0.38, 0.24, 0.19, 0.2), 9);
      add(egg(ax - 0.64, v + 0.71, n - 0.54, 0.085, 0.12, 0.06), 10);
      add(egg(ax - 0.44, v + 0.71, n - 0.54, 0.085, 0.12, 0.06), 10);
      add(egg(ax - 0.31, v + 0.7, n - 0.43, 0.055, 0.09, 0.07), 10);
      add(box(x, v + 0.87, n - 0.2, 0.13, 0.06, 0.08, 0.03), 18);
      add(limb(ax, v, n, 0.16, -0.8, 0.2, 0.3, -0.72, 0.26, 0.05), 18);
    }
  }
  return max(dist(), -z);
}, { name: 'A3_Limited Raffle: Neko', step: 0.65 });

// --- P.Craft Studio: A6_Limited Raffle: Unit M-S ------------------------------------------------------------------
// The head of a war machine: a plated helmet that comes down to a point, a tall red horn in a round collar, a
// guard that spreads like a moustache over the open mouth, and three knuckles at each corner.

const UNITS_HELM = [-0.2, -0.24, 0.12, -0.24, 0.4, -0.08, 0.76, 0.16, 1.0, 0.54, 0.88, 0.94, -0.2, 0.96];
const UNITS_PLATE = [-0.2, -0.22, 0.11, -0.22, 0.2, 0.0, 0.32, 0.26, 0.6, 0.4, 0.74, 0.52, 0.66, 0.92, -0.2, 0.94];
const UNITS_GUARD = [-0.3, -0.32, 0, -0.54, 0.36, -0.28, 0.62, -0.2, 0.96, -0.28, 0.86, -0.1, 0.98, 0.1, 0.64, -0.01, 0.4, 0.0, 0.12, -0.26, -0.3, -0.26];
const UNITS_BEAK = [-0.36, -0.24, 0, -0.56, 0.36, -0.24, 0.38, 0.0, 0.12, -0.26, -0.12, -0.26, -0.38, 0.0];
const UNITS_JAW = [0.52, -0.36, 0.44, 0.07, 0.44, -0.6, 0.46, 0.07, 0.26, -0.78, 0.5, 0.07, 0.1, -0.86, 0.5, 0.06];

const unitBlock = (x, v, n, cx, cv, cn, c, s, a, b, h, r) => box((x - cx) * c + (v - cv) * s, (v - cv) * c - (x - cx) * s, n - cn, a, b, h, r);

model('37d470a1', 'P.Craft Studio', 'A6_Limited Raffle - Unit M-S', 'body wing finger collar horn strip bar block tab guard beak tusk eye knuckle hand jaw tongue lapel maw disc corner', {
  wing: 'body', finger: 'collar', strip: 'collar', bar: 'horn', tab: 'guard', beak: 'guard', tusk: 'block', eye: 'horn', knuckle: 'tab', hand: 'wing', jaw: 'guard', tongue: 'horn', lapel: 'wing', disc: 'horn', corner: 'jaw',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.35) return n - 1.2;
  begin();
  add(wedge(x, y, z, 0.96, 0.12, 1.08, 0.02, 0.12), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (ax > 0.7) {
    add(smax(hypot(v + 0.05, n - 0.1) - 0.14, abs(ax - 1.0) - 0.07, 0.03), 19);
    add(tube(ax, v, n, [0.95, 0.4, 0.05, 0.06, 0.99, 0.0, 0.18, 0.06, 0.96, -0.5, 0.12, 0.06]), 15);
  }
  if (n < 0) return max(dist(), -z);
  // Mouth: a dark hollow with the tongue in front of it.
  carve(box(x, v + 0.52, n - 0.2, 0.4, 0.22, 0.2, 0.06), 0.03, 18);
  if (v < 0) {
    for (let i = 0; i < 2; i++) add(limb(ax, v, n, 0.1, -0.74, 0.24, 0.28 - 0.06 * i, -0.54 - 0.1 * i, 0.22, 0.045), 16);
    add(unitBlock(ax, v, n, 0.3, -0.42, 0.24, 1, 0, 0.08, 0.09, 0.1, 0.03), 17);
    add(tube(ax, v, n, UNITS_JAW), 15);
    add(box(ax - 0.1, v + 0.7, n - 0.44, 0.045, 0.16, 0.1, 0.03), 17);
    add(limb(x, v, n, 0, -0.56, 0.46, 0, -0.88, 0.56, 0.08, 0.12), 16);
    // Hands at the corners, three knuckles each.
    add(unitBlock(ax, v, n, 0.74, -0.56, 0.26, 0.77, 0.64, 0.24, 0.17, 0.17, 0.05), 14);
    const p = (ax - 0.72) * 0.77 + (v + 0.52) * 0.64, q = (v + 0.52) * 0.77 - (ax - 0.72) * 0.64;
    add(egg(every(p, 3, 0.175), q, n - 0.42, 0.075, 0.12, 0.09), 13);
    add(limb(ax, v, n, 0.44, -0.62, 0.5, 0.36, -0.82, 0.5, 0.09, 0.05), 14);
    add(unitBlock(ax, v, n, 0.74, -0.78, 0.08, 0.77, 0.64, 0.2, 0.18, 0.16, 0.06), 14);
    add(unitBlock(ax, v, n, 0.76, -0.82, 0.18, 0.77, -0.64, 0.16, 0.065, 0.12, 0.03), 20);
  }
  // Helmet: wings, and the plate that lies on them.
  add(smax(poly(ax, v, UNITS_HELM) - 0.02, abs(n - 0.24 + 0.2 * ax * ax) - 0.2, 0.05), 1);
  const e = poly(ax, v, UNITS_PLATE);
  add(smax(e - 0.01, abs(n - 0.32 + 0.2 * ax * ax) - 0.18, 0.04), 0);
  if (material() === 0 && dist() < 0.05 && v > 0) sink(abs(e + 0.07) - 0.016, 0.05, 0, 0.02);
  if (v > 0.8) add(egg(x + 0.1, v - 0.93, n - 0.4, 0.1, 0.1, 0.12), 7);
  if (v < 0.3) {
    carve(egg((ax - 0.68) * 0.87 - (v + 0.02) * 0.5, (v + 0.02) * 0.87 + (ax - 0.68) * 0.5, n - 0.3, 0.2, 0.08, 0.14), 0.03, 18);
    add(egg((ax - 0.66) * 0.87 - (v + 0.02) * 0.5, (v + 0.02) * 0.87 + (ax - 0.66) * 0.5, n - 0.18, 0.15, 0.06, 0.08), 12);
    // Guard, and the curved spikes on its shoulders.
    add(smax(poly(ax, v, UNITS_GUARD) - 0.02, abs(n - 0.44 + 0.34 * ax * ax - 0.12 * (0.4 - ax)) - 0.11, 0.04), 9);
    add(smax(poly(x, v, UNITS_BEAK) - 0.015, abs(n - 0.48 + 0.34 * ax * ax - 0.12 * (0.4 - ax)) - 0.11, 0.04), 10);
    add(tube(ax, v, n, [0.94, 0.12, 0.32, 0.07, 0.83, 0.03, 0.38, 0.065, 0.76, -0.1, 0.4, 0.02]), 11);
  }
  if (v > -0.2) {
    add(unitBlock(ax, v, n, 0.29, 0.07, 0.46, 0.62, 0.78, 0.22, 0.105, 0.09, 0.03), 2);
    if (material() === 2 && dist() < 0.05) sink(max(abs(every((ax - 0.16) * 0.78 - (v + 0.05) * 0.62, 3, 0.05)) - 0.012, abs(v) - 0.05), 0.04, 2, 0.02);
    add(unitBlock(ax, v, n, 0.47, 0.27, 0.46, 0.8, -0.6, 0.11, 0.07, 0.09, 0.03), 8);
    add(unitBlock(ax, v, n, 0.58, 0.4, 0.42, 0.8, -0.6, 0.135, 0.075, 0.09, 0.03), 7);
    add(unitBlock(ax, v, n, 0.42, 0.79, 0.4, 0.97, 0.24, 0.16, 0.065, 0.13, 0.03), 6);
    add(unitBlock(ax, v, n, 0.62, 0.64, 0.32, 0.97, -0.24, 0.04, 0.1, 0.1, 0.02), 8);
    // Collar, strip and horn.
    add(smax(hypot(ax, v - 0.52) - 0.3, abs(n - 0.42) - 0.1, 0.05), 3);
    add(limb(ax, v, n, 0.17, 0.62, 0.52, 0.12, 0.36, 0.56, 0.09, 0.06), 3);
    add(box(x, v - 0.2, n - 0.5, 0.075 + 0.1 * clamp(v - 0.1), 0.16, 0.12, 0.04), 5);
    add(tube(x, v, n, [0, 0.4, 0.5, 0.11, 0, 0.56, 0.54, 0.17, 0, 0.8, 0.6, 0.11, 0, 1.12, 0.66, 0.025]), 4);
  }
  return max(dist(), -z);
}, { name: 'A6_Limited Raffle: Unit M-S', step: 0.65, defaults: { maw: '#2a2b30' } });

// --- P.Craft Studio: A7_Limited Raffle: Unit M-M ------------------------------------------------------------------
// The other machine: a V of two horns and two red feathers over a hooked beak, plated cheeks with a slot in each,
// a round red mouthpiece with a bar hanging from it, and two fists on the lower edge.

const UNITM_FIN = [-0.2, 0.08, 0.14, 0.1, 0.32, 0.16, 0.52, 0.2, 0.53, 0.33, 0.77, 0.62, 0.94, 0.96, 0.84, 0.94, 0.62, 0.78, 0.36, 0.48, 0.14, 0.34, -0.2, 0.3];
const UNITM_CHIN = [0, -0.78, 0.2, -0.6, 0.2, -0.36, -0.2, -0.36, -0.2, -0.6];
const UNITM_FEATHER = [0.16, 0.16, 0.24, 0.2, 0.3, 0.46, 0.42, 0.62, 0.52, 0.86, 0.48, 1.0, 0.38, 0.92, 0.2, 0.66, 0.15, 0.42];
const UNITM_CHEEK = [0.8, 0.5, 0.82, 0.24, 0.7, 0.06, 0.74, -0.22, 0.54, -0.42, 0.36, -0.6, 0.2, -0.56, 0.18, -0.22, 0.36, -0.06, 0.42, 0.2, 0.56, 0.5];

model('a3575683', 'P.Craft Studio', 'A7_Limited Raffle - Unit M-M', 'body shell slot fin feather crest strip side beak eye mouth tongue chin pad paw toe cuff tuft ball disc', {
  shell: 'body', feather: 'crest', beak: 'fin', eye: 'crest', mouth: 'crest', tongue: 'beak', chin: 'slot', pad: 'slot', side: 'slot', strip: 'crest', paw: 'shell', toe: 'body', cuff: 'slot', tuft: 'cuff', ball: 'fin', disc: 'crest',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.2) return n - 1.0;
  begin();
  add(wedge(x, y, z, 0.95, 0.14, 1.08, 0.04, 0.14), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (ax > 0.6) {
    add(smax(hypot(v - 0.12, n - 0.02) - 0.2, abs(ax - 0.95) - 0.08, 0.04), 0);
    add(smax(hypot(v - 0.12, n - 0.02) - 0.13, abs(ax - 1.0) - 0.07, 0.03), 19);
    add(limb(ax, v, n, 0.84, -0.08, 0.28, 1.08, -0.02, 0.28, 0.14, 0.03), 17);
    add(limb(ax, v, n, 0.8, -0.2, 0.3, 0.98, -0.24, 0.3, 0.12, 0.05), 17);
    add(ball(ax - 0.94, v + 0.32, n - 0.14, 0.13), 18);
    if (v > 0.2) add(egg(ax - 0.84, v - 0.62, n - 0.06, 0.2, 0.28, 0.2) - 0.015 * sin(v * 40), 17);
  }
  if (n < 0 && v < 0.6) return max(dist(), -z);
  // Skull cap with the strip running back over it.
  add(egg(x, v - 0.62, n - 0.04, 0.7, 0.42, 0.42), 1);
  if (ax < 0.4) {
    const h = egg(x, v - 0.62, n - 0.04, 0.74, 0.46, 0.47);
    add(smax(h, ax - 0.2, 0.03), 7);
    add(smax(h - 0.05, ax - 0.11, 0.03), 6);
  }
  if (n > 0) {
    // Face behind the cheeks, eyes under the beak.
    add(egg(x, v + 0.08, n - 0.14, 0.6, 0.4, 0.26), 0);
    add(egg((ax - 0.3) * 0.95 - (v - 0.1) * 0.3, (v - 0.1) * 0.95 + (ax - 0.3) * 0.3, n - 0.44, 0.17, 0.075, 0.08), 9);
    const c = poly(ax, v, UNITM_CHEEK);
    add(smax(c - 0.03, abs(n - 0.4 + 0.24 * ax * ax) - 0.15, 0.05), 1);
    if (material() === 1 && dist() < 0.05) sink(rect(ax - 0.58, v - 0.18, 0.08, 0.1, 0.04), 0.1, 2, 0.02);
    add(unitBlock(ax, v, n, 0.52, -0.1, 0.46, 0.9, 0.42, 0.15, 0.085, 0.08, 0.04), 2);
    if (material() === 2 && dist() < 0.05) sink(max(abs(v + 0.1 - 0.46 * (ax - 0.52)) - 0.022, abs(ax - 0.52) - 0.08), 0.04, 2, 0.02);
    if (v < 0) {
      // Mouthpiece, bar, chin.
      add(smax(poly(x, v, UNITM_CHIN), abs(n - 0.34) - 0.12, 0.05), 12);
      add(egg(x, v + 0.24, n - 0.44, 0.23, 0.21, 0.19), 10);
      if (material() === 10 && dist() < 0.05) sink(min(abs(ax - 0.09 - 0.12 * (v + 0.2)) - 0.012, abs(v + 0.12 - 0.3 * ax) - 0.012), 0.035, 10, 0.02);
      add(limb(x, v, n, 0, -0.36, 0.56, 0, -0.64, 0.56, 0.075), 11);
      add(box(ax - 0.28, v + 0.44, n - 0.44, 0.075, 0.17, 0.1, 0.04), 13);
      // Fists and cuffs.
      add(egg(ax - 0.67, v + 0.76, n - 0.18, 0.29, 0.22, 0.19), 16);
      add(egg(ax - 0.59, v + 0.64, n - 0.38, 0.24, 0.2, 0.2), 14);
      add(egg(ax - 0.68, v + 0.68, n - 0.54, 0.08, 0.1, 0.06), 15);
      add(egg(ax - 0.5, v + 0.68, n - 0.55, 0.085, 0.1, 0.06), 15);
      add(box(x, v + 0.88, n - 0.18, 0.13, 0.05, 0.08, 0.03), 18);
    }
    if (v > -0.1) {
      // Horns, feathers, crest and beak.
      add(smax(poly(ax, v, UNITM_FIN) - 0.02, abs(n - 0.5 - 0.1 * v) - 0.09, 0.05), 3);
      const f = poly(ax, v, UNITM_FEATHER);
      add(smax(f - 0.015, abs(n - 0.58 - 0.08 * v) - 0.1, 0.05), 4);
      if (material() === 4 && dist() < 0.05) sink(line(ax, v, 0.27, 0.44, 0.44, 0.84, 0.018), 0.03, 4, 0.03);
      add(box(x, v - 0.56, n - 0.54, 0.15, 0.13, 0.1, 0.05), 5);
      add(box(x, v - 0.38, n - 0.58, 0.09, 0.12, 0.1, 0.04), 5);
      add(tube(x, v, n, [0, 0.3, 0.6, 0.1, 0, 0.18, 0.69, 0.1, 0, 0.05, 0.66, 0.035]), 8);
      add(egg(x, v - 0.3, n - 0.68, 0.055, 0.1, 0.07), 5);
    }
  }
  return max(dist(), -z);
}, { name: 'A7_Limited Raffle: Unit M-M', step: 0.65 });

// --- P.Craft Studio: Limited Raffle: Wukong ----------------------------------------------------------------------
// The monkey king in a very bad mood: a mask with four gems and a horn at each temple under a mop of curls, brows that
// roll up over sleepy eyes, a wide muzzle with the corners pulled down, fur round the jaw and a scaly robe.

const WUKONG_MASK = [-0.3, 0.42, 0, 0.42, 0.2, 0.56, 0.46, 0.5, 0.74, 0.66, 0.92, 0.94, 0.9, 0.5, 0.8, 0.2, -0.3, 0.1];
const WUKONG_BROW = [0.17, 0.08, 0.14, 0.09, 0.32, 0.08, 0.13, 0.1, 0.52, 0.12, 0.04, 0.085, 0.7, 0.2, -0.1, 0.045];
const WUKONG_LIP = [0, -0.4, 0.31, 0.1, 0.26, -0.42, 0.27, 0.11, 0.5, -0.56, 0.12, 0.055];
const WUKONG_MOUTH = [0, -0.505, 0.38, 0.025, 0.26, -0.53, 0.33, 0.025, 0.44, -0.6, 0.16, 0.025];
const WUKONG_COLLAR = [1.04, 0.0, -0.62, 0.05, 1.0, -0.34, -0.42, 0.09, 0.84, -0.7, -0.2, 0.1, 0.42, -0.94, -0.1, 0.09, 0, -1.02, -0.08, 0.07];

model('b5dbe13e', 'P.Craft Studio', 'Limited Raffle - Wukong', 'body hair horn gem brow lid eye nose muzzle ear hollow beard block robe collar', {
  horn: 'body', nose: 'body', muzzle: 'body', ear: 'horn', hollow: 'body', beard: 'hair', block: 'body', collar: 'robe',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.16, n = Z * C - y * S - 0.8;
  begin();
  add(cap(x, y, z, 0.86, 0.3, 0, 0.95), 13);
  if (dist() > 1.1) return dist() - 0.8;
  if (dist() < 0.07) swell(0.05 * abs(sin(x * 10 + (y - 1) * 7) * sin(z * 12 + x * 3 + y * 3)));
  if (v < 0.4) add(tube(ax, v, n, WUKONG_COLLAR), 14);
  const head = smax(egg(x, y - 0.1, z - 1.02, 0.84, 0.8, 0.78), n - 0.02, 0.3);
  if (head > 0.35) add(head - 0.25, 0);
  else {
    // Curls over the whole back of the head, skin in front of them.
    const cut = (0.62 - v + 0.8 * (n + 0.1)) * 0.75;
    if (cut < 0.15) {
      let h = egg(x, y - 0.18, z - 1.12, 0.82, 0.76, 0.78);
      h -= h > 0.2 ? 0.12 : 0.12 * sqrt(abs(sin(x * 10 + 0.8 * sin(v * 6)) * sin((v - n * 0.3) * 12 + 1.2 * sin(x * 5))));
      add(max(h * 0.9, cut), 1);
    } else add(cut, 1);
    add(head, 0);
    melt(egg(x, v + 0.02, n + 0.18, 0.82, 0.54, 0.26), 0.1, 0);
    // Fur along the jaw.
    const j = v > 0.3 ? v : egg(x, v + 0.42, n + 0.2, 0.68, 0.4, 0.34);
    if (j < 0.12) add((j - 0.05 * abs(sin(x * 15 + sin(v * 9)) * sin(v * 15 + sin(x * 9)))) * 0.85, 11); else add(j - 0.05, 11);
    if (n > -0.7) {
      // Mask over the forehead.
      if (v > 0) {
        const m = poly(ax, v, WUKONG_MASK);
        add(smax(m - 0.03, abs(n - 0.02 + 0.42 * ax * ax + 0.3 * max(0, v - 0.3)) - 0.09, 0.06), 0);
        melt(tube(ax, v, n, [0, 0.46, 0.06, 0.07, 0.2, 0.58, 0.02, 0.065, 0.46, 0.54, -0.08, 0.06, 0.72, 0.66, -0.24, 0.075]), 0.05, 2);
        add(limb(ax, v, n, 0.72, 0.62, -0.24, 0.9, 0.98, -0.28, 0.1, 0.03), 2);
        add(egg(ax - 0.36, v - 0.33, n - 0.0, 0.12, 0.155, 0.11), 3);
        add(egg((ax - 0.68) * 0.94 - (v - 0.42) * 0.34, (v - 0.42) * 0.94 + (ax - 0.68) * 0.34, n + 0.18, 0.12, 0.165, 0.11), 3);
      }
      if (n > -0.45) {
        // Brows and half-closed eyes.
        carve(egg(ax - 0.4, v + 0.06, n - 0.08, 0.22, 0.11, 0.12), 0.05, 5);
        add(egg((ax - 0.41) * 0.97 + (v + 0.08) * 0.2, (v + 0.08) * 0.97 - (ax - 0.41) * 0.2, n - 0.03, 0.22, 0.115, 0.08), 5);
        if (material() === 5) paint(max(disc(ax - 0.41, v + 0.1, 0.15, 0.08), v + 0.05), 6);
        add(tube(ax, v, n, WUKONG_BROW), 4);
        add(ball(ax - 0.17, v - 0.12, n - 0.15, 0.115), 4);
        // Nose and muzzle.
        melt(limb(x, v, n, 0, 0.08, 0.06, 0, -0.14, 0.2, 0.07, 0.085), 0.06, 7);
        melt(egg(ax - 0.08, v + 0.17, n - 0.18, 0.08, 0.055, 0.07), 0.03, 7);
        melt(egg(x, v + 0.33, n - 0.07, 0.54, 0.21, 0.26), 0.05, 8);
        melt(tube(ax, v, n, WUKONG_LIP), 0.03, 8);
        melt(egg(x, v + 0.58, n - 0.17, 0.34, 0.1, 0.15), 0.03, 8);
        if (v < -0.4) carve(tube(ax, v, n, WUKONG_MOUTH), 0.04, 8);
      }
      // Ears.
      if (ax > 0.55) {
        add(egg(ax - 0.94, v - 0.0, n + 0.42, 0.24, 0.32, 0.12), 9);
        carve(egg(ax - 0.98, v - 0.0, n + 0.28, 0.14, 0.21, 0.09), 0.03, 10);
        add(limb(ax, v, n, 0.8, -0.22, -0.4, 0.72, -0.36, -0.34, 0.1, 0.06), 10);
      }
    }
  }
  // The square ends that stand on the collar.
  add(box((ax - 0.82) * 0.9 - (v + 0.56) * 0.44, (v + 0.56) * 0.9 + (ax - 0.82) * 0.44, n + 0.06, 0.115, 0.17, 0.1, 0.04), 12);
  return max(dist(), -z);
}, { name: 'Limited Raffle: Wukong', step: 0.5 });

// --- P.Craft Studio: Limited Raffle: Sandy --------------------------------------------------------------------------
// The river demon: a long face that ends in a beak of a nose, leafy brows over sleepy eyes, a knobbly bald crown in a
// band, tall pointed ears with rings on them. Dark locks run down both cheeks into the collar, skulls hang below it.

const SANDY_NOSE = [-0.3, 0.12, 0.05, 0.12, 0.13, -0.05, 0.32, -0.28, 0.46, -0.46, 0.43, -0.54, 0.2, -0.56, 0.0, -0.64, -0.3, -0.56];
const SANDY_BROW = [0.1, 0.0, 0.18, 0.13, 0.24, 0.25, 0.32, 0.18, 0.48, 0.27, 0.66, 0.36, 0.62, 0.18, 0.46, 0.07, 0.28, 0.01];
const SANDY_LOCK = [0.6, 0.72, -0.36, 0.09, 0.7, 0.44, -0.24, 0.1, 0.71, 0.1, -0.16, 0.09, 0.62, -0.22, -0.1, 0.1, 0.62, -0.5, -0.08, 0.09, 0.36, -0.8, -0.02, 0.09, 0.12, -0.94, 0.0, 0.08];
const SANDY_COLLAR = [0.98, -0.02, -0.46, 0.08, 0.94, -0.36, -0.26, 0.12, 0.74, -0.7, -0.1, 0.13, 0.46, -0.92, -0.08, 0.11];
const SANDY_EAR = [0.74, -0.2, 0.8, 0.22, 0.95, 0.6, 1.07, 0.74, 1.11, 0.54, 1.04, 0.2, 0.86, -0.2];

model('48538713', 'P.Craft Studio', 'Limited Raffle - Sandy', 'body crown band brow lid eye nose cheek ear tip ring lock robe collar skull', {
  nose: 'body', cheek: 'body', ear: 'body', tip: 'ear', ring: 'brow', robe: 'collar', skull: 'robe', band: 'collar',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.2, n = Z * C - y * S - 0.8;
  begin();
  add(cap(x, y, z, 0.88, 0.3, 0, 0.9), 12);
  if (dist() > 1.1) return dist() - 0.8;
  if (v < 0.4) add(tube(ax, v, n, SANDY_COLLAR), 13);
  // Skulls on the shoulders.
  add(ball(ax - 0.84, v + 0.72, n + 0.12, 0.17), 14);
  carve(egg(abs(ax - 0.84) - 0.06, v + 0.73, n - 0.04, 0.045, 0.05, 0.07), 0.02, 11);
  const head = smax(egg(x, v - 0.16, n + 0.56, 0.72, 0.98, 0.64), n - 0.0, 0.24);
  if (head > 0.45) add(head - 0.32, 0);
  else {
    add(head, 0);
    melt(egg(x, v + 0.36, n + 0.2, 0.6, 0.44, 0.24), 0.1, 0);
    // Lumpy crown in its band.
    if (v > 0.2) {
      const c = (v - 0.5 - 1.3 * ax * ax - 0.25 * n) * 0.7;
      add(smax(egg(x, v - 0.16, n + 0.56, 0.77, 1.04, 0.7), abs(c) - 0.055, 0.05), 2);
      add(max(egg(x, v - 0.72, n + 0.18, 0.32, 0.26, 0.26), -c), 1);
      melt(egg(x + 0.17, v - 0.96, n + 0.34, 0.3, 0.24, 0.28), 0.02, 1);
      melt(egg(x - 0.2, v - 0.9, n + 0.36, 0.3, 0.24, 0.26), 0.02, 1);
      // Creases on the forehead.
      if (material() === 0 && dist() < 0.05) sink(max(abs(v - 0.36 - 0.05 * sin(ax * 16)) - 0.014, ax - 0.4), 0.025, 0, 0.02);
    }
    // Hair behind the ears and the locks in front of them.
    add(tube(ax, v, n, SANDY_LOCK) - 0.02 * sin(v * 22), 11);
    add(ball(ax - 0.62, y - 0.3, z - 1.3, 0.2) - 0.03 * sin(z * 22), 11);
    if (n > -0.45 && v < 0.75) {
      // Eyes under the brows.
      if (v < 0.1) paint(egg(ax - 0.36, v + 0.12, n, 0.32, 0.26, 0.4), 7);
      carve(egg(ax - 0.36, v + 0.0, n - 0.06, 0.24, 0.12, 0.13), 0.05, 4);
      add(egg((ax - 0.37) * 0.95 - (v + 0.02) * 0.3, (v + 0.02) * 0.95 + (ax - 0.37) * 0.3, n + 0.04, 0.2, 0.1, 0.09), 4);
      if (material() === 4) paint(max(disc((ax - 0.37) * 0.95 - (v + 0.03) * 0.3, (v + 0.03) * 0.95 + (ax - 0.37) * 0.3, 0.14, 0.075), (v + 0.03) * 0.95 + (ax - 0.37) * 0.3 - 0.03), 5);
      add(smax(poly(ax, v, SANDY_BROW) - 0.02, abs(n - 0.09 + 0.36 * ax * ax) - 0.09, 0.06), 3);
      // The nose: a ridge that spreads into wide wings and hangs over the mouth.
      const w = poly(ax, v, SANDY_NOSE), h = 0.08 + 0.3 * smooth(0.12, -0.5, v) - 0.62 * ax * smooth(0.1, -0.2, v);
      melt(smax(w - 0.03, (n - h) * 0.8, 0.07), 0.04, 6);
      melt(egg(x, v + 0.7, n - 0.02, 0.34, 0.1, 0.16), 0.04, 6);
      melt(egg(x, v + 0.8, n + 0.06, 0.24, 0.12, 0.16), 0.06, 0);
      if (dist() < 0.05) sink(max(abs(v + 0.63 - 0.2 * ax) - 0.022, ax - 0.4), 0.06, 11, 0.03);
    }
  }
  // Ears with three rings on the outer edge.
  if (ax > 0.6) {
    add(smax(poly(ax, v, SANDY_EAR) - 0.03, abs(n + 0.42) - 0.08, 0.06), 8);
    if (material() === 8) paint(0.36 - v, 9);
    carve(limb(ax, v, n, 0.86, 0.02, -0.32, 1.03, 0.58, -0.3, 0.06, 0.03), 0.04);
    const i = clamp(round((v - 0.12) / 0.13), -1, 1);
    add(box((ax - 1.0 - 0.04 * i) * 0.92 - (v - 0.12 - 0.13 * i) * 0.38, (v - 0.12 - 0.13 * i) * 0.92 + (ax - 1.0 - 0.04 * i) * 0.38, n + 0.4, 0.12, 0.05, 0.14, 0.02), 10);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Sandy', step: 0.5 });

/** Like tube(), and remembers how far along the nearest point lies: 0 at the root, 1 at the tip. */
let pigsyAlong = 0;
const pigsyTube = (x, v, n, p) => {
  let d = 9; const m = p.length / 4 - 1;
  for (let i = 0; i < m; i++) {
    const j = 4 * i, dx = p[j + 4] - p[j], dy = p[j + 5] - p[j + 1], dz = p[j + 6] - p[j + 2], a = x - p[j], b = v - p[j + 1], c = n - p[j + 2];
    const t = clamp((a * dx + b * dy + c * dz) / (dx * dx + dy * dy + dz * dz)), e = hypot(a - dx * t, b - dy * t, c - dz * t) - lerp(p[j + 3], p[j + 7], t);
    if (e < d) { d = e; pigsyAlong = (i + t) / m; }
  }
  return d;
};

/** Is this point close to a part? If not, its outer bound is all the drawing needs. */
const pigsyNear = (d) => { if (d < 0.12) return true; add(d, 0); return false; };

/** Draws what follows k times as large: call with k before it and 1 / k after it, and divide the coordinates by k. */
const pigsyZoom = (k) => swell(dist() * (1 - 1 / k));

/** Round tufts in staggered rows, 0 to 1. */
const pigsyTuft = (u, w) => { const j = floor(w), p = u + 0.5 * (j & 1), q = p - floor(p) - 0.5, r = w - j - 0.5; return max(0, 1 - 4 * (q * q + r * r)); };

// --- P.Craft Studio: Limited Raffle: Pigsy --------------------------------------------------------------
// A pig with a sour look: two ribbed horns curling up from its forehead, a lock of hair between them, heavy
// brows, a big snout over a wrinkled lip. Tall ears and thick braids hang down beside the head.

const PIGSY_HORN = [0.34, 0.32, 0.8, 0.05, 0.4, 0.5, 0.76, 0.16, 0.54, 0.68, 0.62, 0.2, 0.74, 0.74, 0.5, 0.15, 0.88, 0.86, 0.44, 0.085, 0.9, 1.04, 0.42, 0.03];
const PIGSY_LOCK = [0, 1.0, 0.3, 0.1, 0.05, 0.84, 0.62, 0.16, 0.06, 0.6, 0.8, 0.175, -0.02, 0.4, 0.88, 0.12, -0.12, 0.24, 0.88, 0.03];
const PIGSY_BRAID = [0.72, 0.5, 0.26, 0.12, 0.8, 0.2, 0.34, 0.125, 0.8, -0.16, 0.42, 0.125, 0.74, -0.5, 0.46, 0.125, 0.6, -0.86, 0.44, 0.12];

model('c0156a35', 'P.Craft Studio', 'Limited Raffle - Pigsy', 'body snout brow jowl horn hair eye ear tip braid cuff wrap cloth slot', {
  snout: 'brow', jowl: 'brow', ear: 'body', tip: 'ear', braid: 'hair', cuff: 'cloth', wrap: 'cuff', cloth: 'brow', eye: 'horn',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.3) return n - 1.1;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.1, 0.08, 0.2), 12);
  if (dist() > 1.25) return dist() - 1.03;
  if (dist() < 0.06) swell(0.03 * sin(v * 9 + ax * 5 + 1.4 * sin(ax * 7)));
  if (n > -0.5) {
    // Hair at the back, a coat in lumps below it.
    if (v > -0.25) { const h = egg(x, v - 0.42, n - 0.02, 0.96, 0.6, 0.44); add(h < 0.1 ? h - 0.09 * pigsyTuft(ax * 3.6, v * 4 + ax) + 0.02 : h - 0.05, 5); }
    add(egg(ax - 0.92, v + 0.42, n - 0.2, 0.17, 0.32, 0.24), 12);
    add(tube(ax, v, n, [0.98, -0.5, 0.26, 0.13, 0.88, -0.78, 0.32, 0.15, 0.6, -1.0, 0.36, 0.1]), 12);
    if (n > 0) {
      // Ears: long leaves standing out beside the braids.
      if (pigsyNear(max(0.62 - ax, v - 0.55))) {
        const e = tube(ax, v, n, [0.92, -0.32, 0.36, 0.09, 1.0, 0.02, 0.38, 0.12, 1.02, 0.26, 0.42, 0.13, 1.12, 0.42, 0.44, 0.06]);
        add(e, v > 0.22 ? 8 : 7);
        carve(limb(ax, v, n, 0.95, -0.18, 0.5, 1.03, 0.24, 0.57, 0.05, 0.07), 0.04, v > 0.22 ? 8 : 7);
        const b = pigsyTube(ax, v, n, PIGSY_BRAID), t = pigsyAlong;
        add(b - 0.03 * abs(sin(t * 19)), t > 0.3 && t < 0.56 ? 10 : t > 0.78 ? 11 : 9);
        if (material() === 10 && dist() < 0.05) swell(0.015 * sin(v * 48));
      }
      // Head.
      add(egg(x, v - 0.08, n - 0.28, 0.72, 0.86, 0.54), 0);
      melt(egg(x, v + 0.42, n - 0.42, 0.66, 0.42, 0.38), 0.12, 0);
      if (n > 0.4 && v < 0.5) {
        melt(egg(ax - 0.36, v + 0.16, n - 0.62, 0.18, 0.16, 0.16), 0.1, 0);
        // Wrinkled lip.
        if (dist() < 0.06 && v < -0.24) swell(0.034 * sin((v + 0.9 * x * x) * 40) * smooth(0.44, 0.28, ax) * smooth(-0.86, -0.72, v));
        // Eyes half shut under the brows.
        carve(egg(ax - 0.4, v - 0.04, n - 0.88, 0.2, 0.09, 0.13), 0.03, 0);
        add(egg(ax - 0.4, v - 0.04, n - 0.72, 0.17, 0.085, 0.1), 6);
        paint(max(egg(ax - 0.4, v - 0.02, n - 0.8, 0.2, 0.03, 0.2), 0.7 - n), 13);
        add(tube(ax, v, n, [0.24, 0.12, 0.86, 0.09, 0.38, 0.15, 0.84, 0.12, 0.52, 0.2, 0.74, 0.115, 0.64, 0.34, 0.56, 0.07]), 2);
        add(egg((ax - 0.46) * 0.8 + (v + 0.46) * 0.6, (v + 0.46) * 0.8 - (ax - 0.46) * 0.6, n - 0.72, 0.11, 0.15, 0.1), 3);
        // The snout, flat in front and pointed above.
        const s = smin(egg(x, v + 0.16, n - 0.84, 0.36, 0.2, 0.3), egg(x, v, n - 0.82, 0.16, 0.14, 0.26), 0.12);
        add(smax(s, n - 1.0, 0.07), 1);
        carve(egg((ax - 0.135) * 0.94 + (v + 0.17) * 0.34, (v + 0.17) * 0.94 - (ax - 0.135) * 0.34, n - 1.01, 0.07, 0.1, 0.13), 0.03, 13);
      }
      if (v > 0) {
        const h = pigsyTube(ax, v, n, PIGSY_HORN), t = pigsyAlong;
        add(h - 0.022 * sin(t * 48) * smooth(0.04, 0.2, t) * smooth(0.95, 0.7, t), 4);
        const l = pigsyTube(x, v, n, PIGSY_LOCK);
        add(l - 0.005 * sin((x + 0.3 * v) * 44), 5);
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Pigsy', step: 0.7, defaults: { slot: '#1b2426' } });

// --- P.Craft Studio: Limited Raffle: Mumpi --------------------------------------------------------------
// The mummy of a bulldog. Bandages cross over its nose and brow, a plate with an ankh hangs from the cloth on its head,
// round discs sit over the ears of the cloth, and pleated lappets hang down each side.

const MUMPI_CLOTH = [0, 1.3, 0.62, 1.3, 0.54, 0.84, 0.34, 0.76, 0.24, 0.46, 0, 0.44];
const MUMPI_SHIELD = [0, 0.02, 0.1, 0.12, 0.25, 0.56, 0.2, 0.78, 0, 0.82];
const MUMPI_EAR = [0.38, 0.42, 0.44, 0.76, 0.82, 1.08, 0.92, 0.7, 0.82, 0.36];
const MUMPI_LAPPET = [0.72, 0, 1.0, 0, 1.05, -0.4, 1.06, -0.66, 0.9, -0.94, 0.74, -1.06, 0.64, -0.94, 0.7, -0.5];

model('79a71750', 'P.Craft Studio', 'Limited Raffle - Mumpi', 'body wrap ear inner cloth shield ankh eye tooth spike disc dome lappet trim back stripe ring', {
  wrap: 'body', ear: 'body', inner: 'ear', shield: 'back', ankh: 'dome', disc: 'back', lappet: 'cloth', trim: 'lappet', spike: 'ankh', stripe: 'trim', ring: 'ear', tooth: 'spike',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.35) return n - 1.12;
  begin();
  add(wedge(x, y, z, 0.94, 0.14, 1.12, 0.1, 0.14), 14);
  if (dist() > 1.2) return dist() - 0.98;
  if (z > 0.8 && ax < 0.68) { paint(-1, 4); swell(0.02 * sin(ax * 22 + y * 3)); }
  if (n < 0.3 && ax > 0.7 && abs(every(y + 0.5 * z, 4, 0.5)) < 0.09) { paint(-1, 15); swell(0.02); }
  if (n > -0.4) {
    // Pleated lappets with their edge turned up.
    if (pigsyNear(max(0.6 - ax, v - 0.1))) {
      const l = poly(ax, v, MUMPI_LAPPET);
      add(smax(l, abs(n - 0.34 + 0.35 * (ax - 0.8)) - 0.13, 0.06) - 0.016 * sin(v * 30 + ax * 14), l > -0.075 && (ax > 0.86 || v < -0.8) ? 13 : 12);
    }
    // Discs over the ears.
    const h = (ax - 0.88) * 0.8 + (n - 0.42) * 0.6, a = (ax - 0.88) * 0.6 - (n - 0.42) * 0.8;
    add(smax(hypot(a, v - 0.08) - 0.27, abs(h) - 0.12, 0.08), 10);
    add(egg(a, v - 0.08, h - 0.08, 0.18, 0.19, 0.12), 11);
    if (n > 0) {
      // Collar with spikes, then the head that fills the key.
      add(tube(ax, v, n, [0, -0.94, 0.5, 0.13, 0.5, -0.86, 0.42, 0.13]), 14);
      add(limb(ax, v, n, 0.48, -0.84, 0.56, 0.56, -1.07, 0.56, 0.12, 0.015), 9);
      add(egg(x, v + 0.02, n - 0.18, 0.78, 0.92, 0.58), 0);
      melt(egg(x, v + 0.74, n - 0.44, 0.52, 0.24, 0.34), 0.06, 0);
      if (n > 0.3 && v < 0.5) {
        // Jowls and brow, two heavy lobes each, and deep-set eyes between them.
        melt(egg((ax - 0.33) * 0.94 - (v + 0.5) * 0.34, (v + 0.5) * 0.94 + (ax - 0.33) * 0.34, n - 0.66, 0.36, 0.23, 0.28), 0.03, 0);
        carve(egg(ax - 0.42, v + 0.19, n - 0.92, 0.26, 0.1, 0.18), 0.03, 0);
        add(egg((ax - 0.42) * 0.95 - (v + 0.2) * 0.3, (v + 0.2) * 0.95 + (ax - 0.42) * 0.3, n - 0.75, 0.2, 0.1, 0.1), 7);
        const p = (ax - 0.35) * 0.92 + (v - 0.1) * 0.39, q = (v - 0.1) * 0.92 - (ax - 0.35) * 0.39;
        melt(egg(p, q - 0.02, n - 0.73, 0.43, 0.23, 0.27), 0.015, 0);
        // The bandages that cross on the nose.
        raise(line(x, v, -0.5, -0.72, 0.16, -0.24, 0.085), 0.05, 1, 0.03);
        raise(line(x, v, -0.02, -0.34, 0.62, -0.62, 0.1), 0.085, 1, 0.03);
        add(limb(ax, v, n, 0.27, -0.66, 0.84, 0.28, -0.9, 0.9, 0.085, 0.015), 8);
      }
      if (v > 0) {
        // Ears, a ring in one of them.
        const e = poly(ax, v, MUMPI_EAR);
        add(smax(e - 0.03, abs(n - 0.46) - 0.16, 0.07), 2);
        carve(max(e + 0.1, 0.44 - n), 0.04, 3);
        if (x > 0) { add(limb(x, v, n, 0.68, 0.56, 0.62, 0.84, 0.46, 0.6, 0.065, 0.065), 16); add(limb(x, v, n, 0.6, 0.44, 0.7, 0.72, 0.32, 0.72, 0.06, 0.06), 6); }
        // Cloth, plate and ankh.
        raise(poly(ax, v, MUMPI_CLOTH), 0.075, 4, 0.05);
        raise(poly(ax, v, MUMPI_SHIELD) - 0.02, 0.13, 5, 0.04);
        raise(min(abs(disc(x, v - 0.65, 0.075, 0.09)) - 0.032, rect(x, v - 0.5, 0.15, 0.036), rect(x, v - 0.36, 0.04, 0.18)), 0.06, 6, 0.02);
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Mumpi', step: 0.6 });

// --- P.Craft Studio: Limited Raffle: Vampi --------------------------------------------------------------
// A bulldog vampire in a felt hat, pulled down so far that only one eye shows. A moustache and pointed beard, fangs,
// a collar of spikes, a ring in its ear and a cape with a rolled collar.

const VAMPI_HAT = [-0.4, 0.42, 0.56];
const VAMPI_CAPE = [0.36, 0.98, 0.16, 0.14, 0.72, 0.82, 0.26, 0.17, 0.88, 0.42, 0.34, 0.17, 0.88, -0.34, 0.42, 0.17];
const VAMPI_HEM = [0.4, 1.1, 0.12, 0.05, 0.8, 0.95, 0.22, 0.05, 1.0, 0.5, 0.36, 0.05, 1.02, -0.4, 0.44, 0.05];
const VAMPI_STACHE = [0, -0.3, 0.98, 0.08, 0.16, -0.38, 0.97, 0.135, 0.38, -0.45, 0.86, 0.125, 0.56, -0.38, 0.72, 0.08, 0.6, -0.25, 0.7, 0.03];
const VAMPI_BEARD = [0, -0.5, 0.17, -0.62, 0.2, -0.7, 0, -0.92];
const VAMPI_EAR = [0.42, 0.28, 0.44, 0.86, 0.62, 1.08, 0.84, 1.04, 0.78, 0.6, 0.68, 0.22];

model('b1ec710b', 'P.Craft Studio', 'Limited Raffle - Vampi', 'body jowl hat band brow ear eye pupil nose stache beard spike ring stud cape hem coat collar', {
  jowl: 'coat', brow: 'body', ear: 'body', beard: 'stache', coat: 'cape', collar: 'cape', hem: 'cape', nose: 'spike', stud: 'collar', band: 'spike',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.5) return n - 1.3;
  begin();
  add(wedge(x, y, z, 0.95, 0.16, 1.1, 0.04, 0.16), 16);
  if (dist() > 1.4) return dist() - 1.2;
  if (n > -0.4) {
    // Cape rolled over the shoulders.
    add(tube(ax, v, n, VAMPI_HEM), 15);
    add(smax(tube(ax, v, n, VAMPI_CAPE), -0.42 - v, 0.03), 14);
    if (n > 0) {
      add(tube(ax, v, n, [0, -0.96, 0.46, 0.12, 0.5, -0.8, 0.4, 0.13, 0.74, -0.46, 0.3, 0.12]), 17);
      add(limb(ax, v, n, 0.36, -0.86, 0.54, 0.46, -1.06, 0.6, 0.12, 0.015), 11);
      add(limb(ax, v, n, 0.7, -0.52, 0.42, 0.92, -0.62, 0.52, 0.12, 0.015), 11);
      // Head with a heavy muzzle.
      add(egg(x, v - 0.06, n - 0.26, 0.64, 0.76, 0.5), 0);
      const p = abs(x + 0.03);
      if (n > 0.3 && v < 0.45) {
        melt(egg(p - 0.26, v + 0.4, n - 0.6, 0.32, 0.25, 0.26), 0.1, 0);
        add(egg(x, v + 0.62, n - 0.52, 0.42, 0.24, 0.3), 1);
        // The eye that shows, under a thick brow.
        carve(egg(ax - 0.35, v + 0.04, n - 0.92, 0.21, 0.14, 0.17), 0.04, 0);
        add(egg(ax - 0.35, v + 0.04, n - 0.76, 0.185, 0.13, 0.12), 6);
        paint(max(disc(ax - 0.35, v + 0.06, 0.06, 0.065), 0.6 - n), 7);
        add(limb(ax, v, n, 0.12, 0.06, 0.9, 0.52, 0.27, 0.66, 0.105, 0.085), 4);
        // Nose, moustache, beard and fangs.
        add(egg(x + 0.03, v + 0.18, n - 0.94, 0.15, 0.095, 0.12), 8);
        add(pigsyTube(p, v, n, VAMPI_STACHE) - 0.008 * sin(pigsyAlong * 30 + v * 50), 9);
        add(smax(poly(p, v, VAMPI_BEARD) - 0.03, abs(n - 0.74 + 0.5 * p) - 0.15, 0.08), 10);
        add(limb(p, v, n, 0.27, -0.48, 0.86, 0.29, -0.7, 0.88, 0.075, 0.012), 11);
      }
      // Ear and its rings.
      if (x > 0) {
        const e = poly(x, v, VAMPI_EAR);
        add(smax(e - 0.02, abs(n - 0.42) - 0.15, 0.08), 5);
        carve(max(e + 0.1, 0.44 - n), 0.05, 5);
        add(limb(x, v, n, 0.62, 0.58, 0.64, 0.8, 0.5, 0.6, 0.065, 0.065), 12);
        add(limb(x, v, n, 0.58, 0.44, 0.66, 0.7, 0.35, 0.66, 0.065, 0.065), 13);
      }
    }
    // The hat. t runs up through it, a along its longer side.
    const X = x - VAMPI_HAT[0], V = v - VAMPI_HAT[1], N = n - VAMPI_HAT[2];
    const t = -0.66 * X + 0.5 * V + 0.56 * N, a = 0.604 * X + 0.797 * V, b = -0.446 * X + 0.338 * V - 0.828 * N;
    const r = disc(a, b, 0.92, 0.7), w = t - 0.1 * a * a;
    add(smax(r, abs(w) - 0.05, 0.05), 2);
    add(smax(disc(a, b, 0.62 - 0.12 * t, 0.5 - 0.14 * t), max(-0.02 - t, t - 0.62 + 0.13 * smooth(0.16, 0, abs(b + 0.05)) + 0.12 * a * a), 0.12), 2);
    add(smax(disc(a, b, 0.65, 0.53), abs(t - 0.15) - 0.1, 0.03), 3);
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Vampi', step: 0.7 });

// --- P.Craft Studio: Limited Raffle: Debuto -------------------------------------------------------------
// A demon with a wide grin and a mane that sweeps back over the whole key. Two thick horns rise from its forehead
// on either side of a dark crest of hair, one eye is crossed out, and tusks hang from the corners of its mouth.

const DEBUTO_HORN = [0.28, 0.17, 0.78, 0.135, 0.31, 0.46, 0.84, 0.13, 0.46, 0.62, 0.78, 0.13, 0.72, 0.65, 0.62, 0.11, 0.85, 0.74, 0.54, 0.065, 0.88, 0.92, 0.52, 0.035];
const DEBUTO_LOCKS = [
  [0.42, 0.42, 0.6, 0.12, 0.72, 0.3, 0.52, 0.17, 0.86, 0.0, 0.4, 0.17, 0.8, -0.28, 0.38, 0.1],
  [0.5, 0.5, 0.46, 0.12, 0.86, 0.4, 0.34, 0.17, 1.0, 0.08, 0.2, 0.15, 0.92, -0.24, 0.26, 0.08],
  [0.4, 0.7, 0.3, 0.14, 0.8, 0.76, 0.14, 0.16, 1.02, 0.52, 0.04, 0.12],
];
const DEBUTO_RIBBON = [1.0, -0.16, 0.2, 0.06, 0.92, -0.42, 0.34, 0.075, 0.82, -0.62, 0.4, 0.07, 0.86, -0.92, 0.36, 0.09];
const DEBUTO_SASH = [0.6, 0.5, 0.68, 0.06, 0.84, 0.42, 0.56, 0.075, 1.04, 0.3, 0.34, 0.085, 1.08, 0.06, 0.22, 0.07];
const DEBUTO_LIP = [0, -0.36, 0.95, 0.065, 0.16, -0.32, 0.92, 0.075, 0.34, -0.35, 0.8, 0.075, 0.5, -0.38, 0.64, 0.05];
const DEBUTO_JAW = [0, -0.79, 0.84, 0.07, 0.24, -0.74, 0.8, 0.07, 0.42, -0.56, 0.7, 0.05, 0.48, -0.42, 0.64, 0.03];

model('82361d4c', 'P.Craft Studio', 'Limited Raffle - Debuto', 'body hair crest horn brow eye star lip teeth tusk beard ribbon sash arc plate roll bead', {
  crest: 'hair', brow: 'hair', lip: 'hair', teeth: 'star', beard: 'horn', tusk: 'horn', ribbon: 'horn', arc: 'horn', sash: 'hair', plate: 'hair', roll: 'hair', bead: 'star', eye: 'star',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.35) return n - 1.15;
  begin();
  add(wedge(x, y, z, 0.96, 0.06, 1.12, 0.06, 0.1), 14);
  if (dist() > 1.25) return dist() - 1.05;
  if (n > -0.5) {
    // Mane: wavy locks that fan out towards the back.
    if (v > -0.2) { const h = egg(x, v - 0.52, n + 0.02, 1.0, 0.62, 0.36); add(h < 0.08 ? h - 0.022 * sin(atan2(x, v + 0.3) * 26 + 2.4 * sin(v * 5)) : h - 0.03, 1); }
    if (ax > 0.25) for (let i = 0; i < 3; i++) { const d = pigsyTube(ax, v, n, DEBUTO_LOCKS[i]); add(d < 0.1 ? d - 0.02 * sin((ax * (0.6 + 0.3 * i) + v * (0.7 - 0.2 * i)) * 44) : d - 0.02, 1); }
    add(tube(ax, v, n, DEBUTO_SASH), 12);
    add(tube(ax, v, n, DEBUTO_RIBBON), 11);
    add(tube(x, v, n, [-0.56, 0.96, 0.04, 0.07, -0.1, 1.02, 0.18, 0.075, 0.3, 0.98, 0.2, 0.08, 0.64, 0.8, 0.22, 0.06]), 13);
    if (n > 0) {
      add(limb(ax, v, n, 0.56, -0.74, 0.42, 0.84, -0.5, 0.3, 0.15, 0.13) - 0.018 * sin((ax + v) * 40), 15);
      add(tube(ax, v, n, [0, -1.06, 0.34, 0.04, 0.34, -1.02, 0.36, 0.04, 0.64, -0.94, 0.38, 0.04]) - 0.012 * sin(ax * 60), 16);
      // Face, furry at the cheeks.
      add(egg(x, v + 0.28, n - 0.28, 0.68, 0.72, 0.54), 0);
      if (dist() < 0.05 && ax > 0.4) swell(0.012 * sin(v * 50 + 12 * ax));
      if (n > 0.35 && v < 0.35) {
        melt(limb(ax, v, n, 0.1, 0.03, 0.82, 0.42, 0.16, 0.68, 0.1, 0.09), 0.08, 0);
        melt(limb(x, v, n, 0, 0.08, 0.82, 0, -0.13, 0.94, 0.07, 0.09), 0.06, 0);
        melt(egg(ax - 0.095, v + 0.14, n - 0.9, 0.08, 0.06, 0.08), 0.04, 0);
        melt(egg(ax - 0.4, v + 0.16, n - 0.7, 0.18, 0.1, 0.13), 0.06, 0);
        // Eyes: slits under a brow that ends in a knob beside the nose.
        add(egg((ax - 0.38) * 0.95 + (v - 0.02) * 0.3, (v - 0.02) * 0.95 - (ax - 0.38) * 0.3, n - 0.77, 0.15, 0.08, 0.09), 5);
        add(tube(ax, v, n, x > 0 ? [0.18, 0.0, 0.86, 0.085, 0.36, 0.11, 0.82, 0.06, 0.54, 0.26, 0.62, 0.035] : [0.18, 0.0, 0.86, 0.085, 0.24, 0.05, 0.84, 0.065]), 4);
        if (x < 0) { const p = ax - 0.4, q = v - 0.09; raise(min(line(p, q, -0.15, -0.13, 0.15, 0.16, 0.04), line(p, q, -0.12, 0.14, 0.13, -0.15, 0.04)), 0.09, 6, 0.03); }
        // The grin: two rows of round teeth between black lips.
        const g = max(disc(x, v + 0.38, 0.46, 0.38), v + 0.36 - 0.1 * ax);
        if (g < 0.12) {
          add(smax(egg(x, v + 0.46, n - 0.4, 0.5, 0.42, 0.42), g, 0.03), 7);
          const r = v < -0.56 ? 0.68 : 0.46, k = every(x + (v < -0.56 ? 0.07 : 0), 7, 0.14);
          if (material() === 8 || dist() > -0.02) add(max(egg(k, v + r, n - 0.82 + 0.7 * x * x, 0.085, 0.125, 0.1), g), 8);
        }
        add(tube(ax, v, n, DEBUTO_LIP), 7);
        add(tube(ax, v, n, DEBUTO_JAW), 7);
        add(tube(ax, v, n, [0.44, -0.36, 0.72, 0.09, 0.56, -0.48, 0.76, 0.07, 0.62, -0.68, 0.78, 0.015]), 9);
        add(egg(x, v + 0.92, n - 0.66, 0.31, 0.14, 0.22) - 0.012 * sin(x * 46), 10);
      }
      // Crest and horns.
      if (v > -0.15) {
        const c = smax(egg(x, v - 0.5, n - 0.36, 0.44, 0.56, 0.46), abs(x) - 0.08 - 0.62 * max(0, v + 0.02), 0.08);
        add(c < 0.08 ? c - 0.016 * sin(atan2(x, v + 0.35) * 48) : c - 0.02, 2);
        add(tube(ax, v, n, DEBUTO_HORN), 3);
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Debuto', step: 0.65 });

// --- P.Craft Studio: Limited Raffle: Grandmaster Rua ----------------------------------------------------
// The turtle master grown old: a long wrinkled face with a pointed chin, a headband with a metal plate across a knobbly
// crown, all under the big shell. He holds a money bag in one hand; a fat drop-shaped knob sticks out at the other side.

const GRANDRUA_SCUTE = [-0.62, 1.0, 1.1, -0.05, 1.0, 1.1, 0.56, 1.02, 1.1, -0.34, 0.55, 1.25, 0.3, 0.58, 1.25, 0.78, 0.5, 1.15, -0.78, 0.45, 1.1, -0.72, 0.05, 1.05, 0.74, 0.08, 1.05, 1.0, 0.72, 0.62, 1.0, 0.2, 0.55, 0.9, -0.2, 0.9, 1.0, -0.3, 0.45, 1.0, 0.9, 0.2, -1.0, 0.72, 0.6, -1.0, 0.2, 0.55, -0.9, -0.2, 0.9, 1.0, -0.72, 0.3];
const GRANDRUA_EDGE = [0, 0.9, 0.42, 0.09, 0.4, 0.82, 0.42, 0.09, 0.7, 0.54, 0.4, 0.09, 0.88, 0.12, 0.34, 0.09, 0.94, -0.4, 0.2, 0.07];

model('d4a77b94', 'P.Craft Studio', 'Limited Raffle - Grandmaster Rua', 'body seam edge robe lid eye band plate beard hem strand knob stem bag tie tag hand slot', {
  edge: 'seam', robe: 'seam', lid: 'body', beard: 'body', hem: 'edge', strand: 'beard', knob: 'edge', stem: 'robe', bag: 'edge', tie: 'bag', tag: 'robe', hand: 'body', plate: 'edge', band: 'robe',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.35) return n - 1.12;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.1, 0, 1.24), n - 0.16, 0.12), 1);
  if (dist() > 1.15) return dist() - 0.96;
  if (dist() < 0.05) {
    if (v < 0.4 && n > 0.02 && ax < 0.92) paint(-1, 3);
    else if (v < -0.45) paint(-1, 1);
    else {
      let a = 9, b = 9;
      for (let i = 0; i < GRANDRUA_SCUTE.length; i += 3) { const d = hypot(x - GRANDRUA_SCUTE[i], y - GRANDRUA_SCUTE[i + 1], z - GRANDRUA_SCUTE[i + 2]); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
      swell(0.035 * smooth(0.04, 0.16, b - a)); paint(0.1 - b + a, 2);
    }
  }
  if (n > -0.1) {
    add(tube(ax, v, n, GRANDRUA_EDGE), 2);
    add(tube(ax, v, n, [0, -0.98, 0.38, 0.075, 0.4, -0.94, 0.36, 0.075, 0.74, -0.8, 0.3, 0.07]), 9);
    add(tube(ax, v, n, [0.68, 0.1, 0.24, 0.16, 0.78, -0.3, 0.26, 0.17, 0.6, -0.72, 0.28, 0.17, 0, -0.84, 0.32, 0.16]), 3);
    // The knob on its stem, and a cord beside the face.
    if (x > 0.4) {
      add(tube(x, v, n, [0.6, 0.38, 0.56, 0.065, 0.72, 0.05, 0.54, 0.07, 0.66, -0.4, 0.5, 0.065]), 10);
      add(limb(x, v, n, 0.76, -0.3, 0.46, 1.04, -0.38, 0.44, 0.11, 0.11), 12);
      add(limb(x, v, n, 0.9, -0.12, 0.6, 1.18, -0.2, 0.62, 0.18, 0.025), 11);
      melt(limb(x, v, n, 0.72, -0.08, 0.54, 0.9, -0.12, 0.6, 0.07, 0.1), 0.06, 11);
    }
    // Hand and money bag.
    if (x < -0.3 && pigsyNear(box(x + 0.78, v + 0.48, n - 0.5, 0.32, 0.5, 0.34))) {
      const p = x + 0.78, q = v + 0.54, h = n - 0.5;
      add(egg(p, q, h, 0.21, 0.23, 0.2), 13);
      add(limb(p, q, h, 0, 0.18, 0, -0.03, 0.36, 0.02, 0.08, 0.13), 13);
      add(ring(p, h, q - 0.21, 0.09, 0.045), 14);
      raise(rect(p - 0.02, q, 0.1, 0.12, 0.04), 0.03, 15, 0.02);
      add(limb(p, q, h, -0.17, -0.23, 0, 0.18, -0.25, 0.02, 0.1, 0.1), 16);
      for (let i = -1; i < 2; i++) add(limb(p, q, h, 0.15 * i, -0.24, 0.1, 0.2 * i, -0.06, 0.2 - 0.06 * abs(i), 0.06, 0.04), 16);
    }
    if (n > 0) {
      // Head: broad above, narrowing to the chin.
      const w = 1 + 0.32 * smooth(0.1, -0.8, v);
      add(egg(x * w, v - 0.06, n - 0.32, 0.68, 0.82, 0.52) / w, 0);
      if (v > 0.3) { const h = egg(x, v - 0.42, n - 0.38, 0.65, 0.46, 0.46); add(h < 0.1 ? h - 0.075 * pigsyTuft(x * 2.6, (v - 0.4) * 3.1) + 0.02 : h - 0.03, 0); }
      if (n > 0.4 && v < 0.5) {
        melt(egg(x, v + 0.32, n - 0.6, 0.46, 0.4, 0.38), 0.12, 0);
        if (dist() < 0.05 && v < 0.2) swell(0.014 * sin(ax * 30 + 7 * v) * smooth(-0.3, -0.1, v));
        carve(ball(ax - 0.07, v + 0.2, n - 0.99, 0.022), 0.015, 17);
        // Tired eyes under heavy lids.
        const p = (ax - 0.38) * 0.97 - (v - 0.02) * 0.24, q = (v - 0.02) * 0.97 + (ax - 0.38) * 0.24;
        carve(egg(p, q, n - 0.88, 0.2, 0.12, 0.17), 0.03, 0);
        add(egg(p, q + 0.02, n - 0.72, 0.18, 0.1, 0.11), 5);
        add(smax(egg(p, q, n - 0.73, 0.2, 0.12, 0.13), 0.015 - q, 0.02), 4);
        // The beak of a mouth, turned down at the corners, and the chin.
        melt(tube(ax, v, n, [0, -0.4, 0.92, 0.12, 0.22, -0.45, 0.86, 0.12, 0.42, -0.62, 0.64, 0.07]), 0.04, 0);
        add(egg(x, v + 0.7, n - 0.62, 0.34, 0.17, 0.26), 0);
        add(limb(x, v, n, 0, -0.74, 0.76, 0, -1.02, 0.7, 0.18, 0.025) - 0.01 * cos(x * 44), 8);
        carve(tube(ax, v, n, [0, -0.54, 0.95, 0.042, 0.22, -0.59, 0.87, 0.042, 0.44, -0.76, 0.62, 0.035]), 0.02, 17);
      }
      // Headband with its plate.
      if (v > 0) {
        const s = 0.92 - 0.6 * x * x - 0.45 * x * x * x * x;
        add(smax(rect(x, v - 0.3 - 0.12 * x * x, 0.71, 0.14, 0.03), abs(n - s) * 0.75 - 0.08, 0.03), 6);
        add(smax(rect(x, v - 0.31, 0.37, 0.135, 0.03), abs(n - s) - 0.13, 0.03), 7);
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Grandmaster Rua', step: 0.65, defaults: { slot: '#1a1a1e' } });

// --- P.Craft Studio: Limited Raffle: Rhino --------------------------------------------------------------
// A rhino wearing the hide of a bigger beast as a helmet. One eye scowls, the other is behind a round goggle with a small
// skull on it, and the horn takes up half the face. Mail at the neck, bones on the straps, fur at the arms.

const RHINO_MASK = [0, 0.16, 0.1, 0.18, 0.2, 0.32, 0.32, 0.26, 0.46, 0.24, 0.6, 0.3, 0.84, 0.32, 0.9, 0.62, 0.7, 1.1, 0, 1.2];
const RHINO_MAIL = [0.7, 0.05, 0.4, 0.1, 0.71, -0.4, 0.46, 0.14, 0.5, -0.86, 0.46, 0.14, 0, -1.0, 0.44, 0.12];
const RHINO_STRAP = [0.76, 0.1, 0.34, 0.08, 0.88, -0.2, 0.36, 0.095, 0.88, -0.62, 0.4, 0.1, 0.66, -0.92, 0.42, 0.1, 0.3, -1.04, 0.4, 0.09];

model('34faa77', 'P.Craft Studio', 'Limited Raffle - Rhino', 'body mask lens iris horn lip eye goggle pad skull mail strap bone peg tuft claw fur coat slot', {
  mask: 'coat', horn: 'goggle', lip: 'body', strap: 'coat', peg: 'coat', tuft: 'horn', claw: 'bone', fur: 'tuft', skull: 'bone', lens: 'bone', iris: 'horn', eye: 'bone', pad: 'coat',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.45) return n - 1.25;
  begin();
  add(wedge(x, y, z, 0.94, 0.24, 1.1, 0.04, 0.18), 17);
  if (dist() > 1.4) return dist() - 1.2;
  if (v > 0.2 && dist() < 0.12) { swell(0.07 * pigsyTuft(atan2(x, y) * 5, z * 4.4)); paint(-1, 16); }
  if (n > -0.4) {
    add(tube(ax, v, n, RHINO_STRAP), 11);
    // Arms: a tuft of fur with a claw under it.
    const f = egg(ax - 0.98, v + 0.4, n - 0.2, 0.17, 0.32, 0.22);
    add(f < 0.1 ? f - 0.05 * pigsyTuft(v * 5, n * 5 + ax * 3) + 0.01 : f - 0.03, 14);
    add(limb(ax, v, n, 1.0, -0.66, 0.24, 0.94, -0.98, 0.3, 0.1, 0.05), 15);
    if (n > 0) {
      const l = tube(ax, v, n, RHINO_MAIL); add(l < 0.08 ? l - 0.016 * sin(v * 46 + ax * 14) * sin(ax * 46 - v * 14) : l - 0.015, 10);
      // Head, lips and jaw.
      add(egg(x, v + 0.26, n - 0.26, 0.66, 0.72, 0.54), 0);
      if (n > 0.3 && v < 0.35) {
        melt(egg(x, v + 0.62, n - 0.5, 0.44, 0.26, 0.32), 0.1, 0);
        melt(tube(ax, v, n, [0, -0.78, 0.82, 0.1, 0.24, -0.74, 0.76, 0.1, 0.44, -0.54, 0.6, 0.07]), 0.04, 5);
        melt(tube(ax, v, n, [0.28, -0.6, 0.76, 0.07, 0.46, -0.44, 0.62, 0.06]), 0.04, 0);
        carve(tube(ax, v, n, [0, -0.66, 0.98, 0.03, 0.26, -0.65, 0.88, 0.03, 0.48, -0.5, 0.68, 0.025]), 0.02, 18);
        if (x < 0) {
          // The bare eye, under an angry brow.
          melt(limb(ax, v, n, 0.12, -0.02, 0.86, 0.46, 0.14, 0.62, 0.09, 0.08), 0.05, 0);
          carve(egg((ax - 0.35) * 0.93 + (v + 0.1) * 0.36, (v + 0.1) * 0.93 - (ax - 0.35) * 0.36, n - 0.86, 0.19, 0.09, 0.12), 0.02, 18);
          add(egg((ax - 0.36) * 0.93 + (v + 0.1) * 0.36, (v + 0.1) * 0.93 - (ax - 0.36) * 0.36, n - 0.73, 0.16, 0.085, 0.09), 6);
          if (n > 0.6) paint(ball(ax - 0.29, v + 0.12, 0, 0.04), 18);
        } else {
          // Goggle.
          const h = (x - 0.4) * 0.36 + (n - 0.74) * 0.93, p = (x - 0.4) * 0.93 - (n - 0.74) * 0.36, q = v + 0.12, r = disc(p, q, 0.3, 0.3);
          add(smax(r, abs(h) - 0.12, 0.04), 8);
          add(hypot(r + 0.02, h - 0.09) - 0.055, 7);
          // Its little skull.
          add(egg(p, q - 0.03, h - 0.13, 0.14, 0.125, 0.07), 9);
          add(box(p, q + 0.09, h - 0.13, 0.07, 0.06, 0.055, 0.03), 9);
          if (h > 0.12) paint(min(disc(abs(p) - 0.05, q - 0.01, 0.034, 0.04), rect(p, q + 0.1, 0.012, 0.05)), 18);
        }
        // The horn: broad root, tip curving up.
        add(smin(egg(x, v + 0.5, n - 0.82, 0.32, 0.22, 0.26), tube(x, v, n, [0, -0.44, 0.88, 0.25, 0, -0.14, 1.04, 0.165, 0, 0.17, 1.12, 0.025]), 0.1), 4);
      }
      // The hide: domed crown, eyes under a frown, a snout that hangs between them.
      if (v > -0.1 && pigsyNear(max(ax - 1.04, 0.14 - v))) {
        const e = egg(x, v - 0.46, n - 0.28, 0.84, 0.5, 0.54);
        add(e > 0.15 ? e : smax(e, poly(ax, v, RHINO_MASK), 0.05), 1);
        melt(limb(ax, v, n, 0.72, 0.56, 0.34, 0.86, 0.46, 0.3, 0.16, 0.14), 0.1, 1);
        melt(limb(ax, v, n, 0.5, 0.32, 0.62, 0.74, 0.36, 0.5, 0.09, 0.1), 0.06, 1);
        melt(limb(x, v, n, 0, 0.62, 0.78, 0, 0.3, 0.96, 0.09, 0.13), 0.08, 1);
        melt(limb(ax, v, n, 0.06, 0.31, 0.96, 0.2, 0.38, 0.86, 0.08, 0.05), 0.04, 1);
        carve(egg(ax - 0.35, v - 0.5, n - 0.9, 0.22, 0.14, 0.2), 0.03, 18);
        add(egg(ax - 0.35, v - 0.5, n - 0.72, 0.2, 0.135, 0.12), 2);
        if (n > 0.6) { paint(disc(ax - 0.31, v - 0.49, 0.13, 0.115), 3); paint(disc(ax - 0.31, v - 0.49, 0.05, 0.05), 18); }
        melt(limb(ax, v, n, 0.12, 0.56, 0.88, 0.52, 0.72, 0.66, 0.065, 0.06), 0.04, 1);
      }
      // Bones on a peg.
      add(egg(ax - 0.76, v - 0.24, n - 0.62, 0.12, 0.12, 0.11), 12);
      add(limb(ax, v, n, 0.76, 0.22, 0.62, 0.68, 0.0, 0.66, 0.08, 0.055), 12);
      add(egg(ax - 0.67, v + 0.04, n - 0.66, 0.085, 0.1, 0.09), 13);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Rhino', step: 0.7, defaults: { slot: '#17161c' } });

// --- P.Craft Studio: Limited Raffle: GoShaman -----------------------------------------------------------
// A troll witch doctor: long nose with a ring in it, a sharp chin and a mean grin, under a three-eyed skull with four spikes.
// Big ears, heavy locks with rings on them, a bone tied at the neck and a string of claws.

const SHAMAN_EAR = [0.34, -0.12, 0.36, 0.16, 0.62, 0.32, 1.02, 0.52, 0.94, 0.24, 0.72, -0.02, 0.5, -0.2];
const SHAMAN_LOCKS = [
  [0.5, 0.76, 0.1, 0.12, 0.8, 0.54, 0.1, 0.12, 0.92, 0.16, 0.22, 0.105, 0.84, -0.32, 0.4, 0.085],
  [0.6, 0.86, -0.1, 0.12, 0.94, 0.58, -0.1, 0.12, 1.04, 0.14, 0.08, 0.105, 0.98, -0.36, 0.26, 0.085],
  [0.4, 0.88, 0.0, 0.12, 0.7, 0.68, 0.16, 0.12, 0.8, 0.26, 0.3, 0.105, 0.7, -0.32, 0.46, 0.08],
];
const SHAMAN_BANDS = [[0.56, -0.14, 0.62], [0.68, -0.02, 0.6], [0.78, 0.12, 0.52]];

/** The face, k times as large. */
const shamanFace = (x, v, n, k) => {
  const ax = abs(x);
  pigsyZoom(k);
  add(limb(x, v, n, 0, 0.06, 0.44, 0, -0.5, 0.62, 0.45, 0.24), 0);
  melt(limb(x, v, n, 0, -0.5, 0.72, 0, -0.76, 0.84, 0.17, 0.07), 0.08, 0);
  if (n > 0.4 && v < 0.35) {
    melt(egg(ax - 0.25, v + 0.12, n - 0.78, 0.13, 0.11, 0.12), 0.06, 0);
    melt(limb(ax, v, n, 0.1, 0.02, 0.9, 0.36, 0.17, 0.74, 0.05, 0.05), 0.05, 0);
    const p = (ax - 0.22) * 0.9 + (v - 0.0) * 0.43, q = (v - 0.0) * 0.9 - (ax - 0.22) * 0.43;
    add(egg(p, q + 0.02, n - 0.84, 0.13, 0.06, 0.07), 6);
    // The grin, drawn up at the corners.
    const g = max(v + 0.34 - 0.9 * x * x, -(v + 0.55 - 1.7 * x * x), ax - 0.35);
    if (g < 0.1) {
      raise(g, 0.05, 7, 0.02);
      sink(max(abs(v + 0.42 - 1.4 * x * x) - 0.016, ax - 0.3), 0.04, 15, 0.01);
      sink(max(abs(abs(every(x, 6, 0.1)) - 0.05) - 0.01, g), 0.025, 7, 0.01);
    }
    add(limb(x, v, n, 0, 0.1, 0.86, 0, -0.14, 1.08, 0.08, 0.11), 0);
    melt(egg(x, v + 0.17, n - 1.1, 0.135, 0.115, 0.13), 0.04, 0);
    melt(egg(ax - 0.1, v + 0.17, n - 0.98, 0.075, 0.06, 0.08), 0.03, 0);
    add(smax(hypot(hypot(x, v + 0.24) - 0.09, n - 1.09) - 0.038, v + 0.23, 0.02), 8);
  }
  pigsyZoom(1 / k);
};

/** The skull it wears: dome, three eyes, nose holes and a row of teeth over the brow of the wearer. */
const shamanSkull = (x, v, n, k) => {
  const ax = abs(x);
  pigsyZoom(k);
  const w = 1 - 0.12 * smooth(0.9, 0.4, v);
  add(smax(egg(x * w, v - 0.62, n - 0.4, 0.64, 0.5, 0.52), 0.24 + 0.1 * ax - v, 0.06), 1);
  melt(box(x, v - 0.38, n - 0.8, 0.29, 0.14, 0.17, 0.08), 0.08, 1);
  melt(limb(ax, v, n, 0.44, 0.4, 0.68, 0.56, 0.42, 0.58, 0.13, 0.11), 0.06, 1);
  add(box(every(x, 5, 0.105), v - 0.21 - 0.3 * x * x, n - 0.88 + 0.6 * x * x, 0.05, 0.075, 0.08, 0.035), 5);
  for (let j = 0; j < 2; j++) {
    const a = j ? x : ax - 0.32, b = j ? v - 0.97 : v - 0.67, d = hypot(a, b, n - (j ? 0.68 : 0.8));
    carve(d - 0.16, 0.03, 1); add(d - 0.145, 2); if (n > 0.6) paint(hypot(a, b - (j ? 0.03 : 0.02)) - 0.062, 3);
  }
  carve(egg(ax - 0.05, v - 0.5, n - 0.98, 0.035, 0.065, 0.08), 0.02, 1);
  add(limb(ax, v, n, 0.52, 0.38, 0.7, 0.8, 0.14, 0.84, 0.13, 0.015), 4);
  add(limb(ax, v, n, 0.5, 0.86, 0.38, 0.76, 0.95, 0.42, 0.12, 0.015), 4);
  pigsyZoom(1 / k);
};

model('b11546f5', 'P.Craft Studio', 'Limited Raffle - GoShaman', 'body mask iris pupil spike teeth eye grin ring ear lock band bone cord claw slot', {
  iris: 'spike', teeth: 'spike', bone: 'spike', claw: 'bone', ear: 'body', ring: 'grin', band: 'mask', cord: 'lock', eye: 'spike', grin: 'teeth',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.6) return n - 1.4;
  begin();
  add(wedge(x, y, z, 0.86, 0.5, 0.9, 0.0, 0.3), 0);
  if (dist() > 1.55) return dist() - 1.36;
  if (n > -0.5) {
    melt(egg(ax - 0.64, v + 0.6, n - 0.06, 0.42, 0.46, 0.4), 0.1, 0);
    // Locks falling over the shoulders.
    if (pigsyNear(max(0.3 - ax, -0.42 - v))) { let d = 9; for (let i = 0; i < 3; i++) d = min(d, pigsyTube(ax, v, n, SHAMAN_LOCKS[i])); add(d - 0.014 * sin(v * 26 + ax * 9), 10); }
    add(egg(x, v - 0.46, n - 0.1, 0.6, 0.46, 0.3), 10);
    if (n > 0) {
      // Necklace and claws, the bone at the throat.
      add(tube(ax, v, n, [0, -0.86, 0.5, 0.05, 0.34, -0.8, 0.48, 0.05, 0.62, -0.56, 0.44, 0.05]), 13);
      const k = every(x, 3, 0.34), i = abs(x) > 0.17 ? 1 : 0;
      add(tube(k, v + 0.8 - 0.07 * i, n - 0.56, [0, -0.02, 0, 0.085, 0.015, -0.14, 0.06, 0.075, 0, -0.26, 0.1, 0.02]), 14);
      add(limb(ax, v, n, 0.1, -0.68, 0.62, 0.5, -0.56, 0.6, 0.075, 0.095), 12);
      add(egg(ax - 0.58, v + 0.45, n - 0.6, 0.11, 0.1, 0.1), 12);
      add(egg(ax - 0.6, v + 0.63, n - 0.58, 0.1, 0.1, 0.1), 12);
      // Ears, hollow in front.
      if (pigsyNear(max(0.3 - ax, -0.24 - v, v - 0.56, abs(n - 0.42) - 0.24))) {
        const e = poly(ax, v, SHAMAN_EAR);
        add(smax(e - 0.02, abs(n - 0.5 + 0.12 * ax) - 0.1, 0.07), 9);
        carve(max(e + 0.09, 0.44 - n), 0.05, 9);
      }
      for (let j = 0; j < 3; j++) { const [a, b, c] = SHAMAN_BANDS[j]; add(limb(ax, v, n, a - 0.05, b - 0.09, c, a + 0.03, b + 0.09, c, 0.07, 0.07), 11); }
      if (pigsyNear(max(ax - 0.62, v - 0.5, -1.1 - v))) shamanFace(x / 1.24, (v + 0.02) / 1.2, n / 1.1, 1.16);
      if (pigsyNear(max(ax - 1.02, 0.12 - v))) shamanSkull(x / 1.14, (v - 0.13) / 1.02, n / 1.06, 1.06);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: GoShaman', step: 0.7, defaults: { slot: '#18161a' } });

// --- P.Craft Studio: Limited Raffle: Keyborg ------------------------------------------------------------
// Half man, half machine: a stern face with slicked-back hair and a lens where one eye was, set deep in the collar of his
// armour. A cannon sits on one shoulder, with a jointed arm below it.

const KEYBORG_PATCH = [0.05, 0.1, 0.16, 0.28, 0.3, 0.5, 0.56, 0.46, 0.56, -0.2, 0.34, -0.3, 0.22, -0.2, 0.12, -0.06];
const KEYBORG_HOOD = [-0.2, 0.86, 0.26, 0.09, -0.36, 0.46, 0.44, 0.09, -0.36, 0.0, 0.56, 0.09, -0.24, -0.46, 0.64, 0.1, -0.02, -0.8, 0.64, 0.1];
const KEYBORG_HOOD2 = [-0.3, 0.96, 0.12, 0.09, -0.52, 0.5, 0.28, 0.09, -0.52, 0.0, 0.42, 0.09, -0.38, -0.5, 0.52, 0.09, -0.14, -0.88, 0.54, 0.09];
const KEYBORG_HOOD3 = [0.7, 0.88, 0.22, 0.1, 0.9, 0.44, 0.32, 0.1, 0.94, -0.04, 0.38, 0.1, 0.78, -0.5, 0.5, 0.1, 0.5, -0.84, 0.58, 0.1];

/** Head and hair, k times as large. */
const keyborgHead = (X, v, n, k) => {
  const p = abs(X);
  pigsyZoom(k);
  // Head.
  add(egg(X, v + 0.06, n - 0.34, 0.46, 0.68, 0.5), 0);
  melt(egg(X, v + 0.5, n - 0.52, 0.34, 0.24, 0.32), 0.08, 0);
  if (n > 0.35 && v < 0.45) {
    melt(limb(p, v, n, 0.07, 0.1, 0.88, 0.36, 0.2, 0.7, 0.065, 0.06), 0.05, 0);
    melt(limb(X, v, n, 0, 0.08, 0.86, 0, -0.2, 1.0, 0.055, 0.085), 0.06, 0);
    melt(egg(p - 0.09, v + 0.22, n - 0.92, 0.065, 0.055, 0.08), 0.03, 0);
    melt(egg(p - 0.32, v + 0.14, n - 0.66, 0.12, 0.09, 0.13), 0.06, 0);
    carve(egg((p - 0.21) * 0.95 + (v - 0.02) * 0.3, (v - 0.02) * 0.95 - (p - 0.21) * 0.3, n - 0.88, 0.13, 0.07, 0.12), 0.03, 0);
    if (X < 0) add(egg((p - 0.22) * 0.95 + (v - 0.02) * 0.3, (v - 0.02) * 0.95 - (p - 0.22) * 0.3, n - 0.77, 0.11, 0.055, 0.07), 2);
    // Folds beside the nose, tight mouth, square chin.
    carve(tube(p, v, n, [0.16, -0.18, 0.94, 0.02, 0.26, -0.36, 0.84, 0.022]), 0.04, 0);
    melt(tube(p, v, n, [0, -0.38, 0.92, 0.055, 0.18, -0.42, 0.82, 0.04]), 0.03, 0);
    melt(tube(p, v, n, [0, -0.51, 0.9, 0.06, 0.15, -0.52, 0.82, 0.04]), 0.03, 0);
    carve(tube(p, v, n, [0, -0.445, 1.0, 0.024, 0.2, -0.48, 0.88, 0.022]), 0.015, 15);
    melt(egg(p - 0.08, v + 0.66, n - 0.72, 0.13, 0.1, 0.14), 0.06, 0);
    // The plate over the other side of his face, and the lens.
    if (X > 0) {
      raise(poly(X, v, KEYBORG_PATCH), 0.055, 3, 0.03);
      add(egg(X - 0.27, v - 0.01, n - 0.86, 0.16, 0.125, 0.11), 4);
    }
  }
  // Hair combed straight back.
  if (v > 0.1) {
    const h = smax(egg(X, v - 0.46, n - 0.36, 0.5, 0.48, 0.52), 0.3 + 0.5 * X * X - v, 0.05);
    add(h < 0.08 ? h - 0.014 * sin((X * (1 - 0.4 * (v - 0.4)) + 0.02 * sin(v * 14)) * 56) : h - 0.015, 1);
  }
  pigsyZoom(1 / k);
};

model('bd95b901', 'P.Craft Studio', 'Limited Raffle - Keyborg', 'body hair eye patch lens pod hood clasp gun barrel strip suit rim gear hub slot', {
  patch: 'suit', lens: 'clasp', pod: 'lens', strip: 'clasp', gear: 'clasp', hub: 'hood', rim: 'suit', gun: 'suit', barrel: 'hood', eye: 'clasp',
}, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.4) return n - 1.2;
  begin();
  add(wedge(x, y, z, 0.95, 0.26, 1.1, 0.06, 0.18), 11);
  if (dist() > 1.35) return dist() - 1.16;
  const X = x - 0.23;
  if (n > -0.4) {
    // Collar in two folds round the head.
    add(tube(x, v, n, KEYBORG_HOOD2), 6);
    add(tube(x, v, n, KEYBORG_HOOD), 6);
    add(tube(x, v, n, KEYBORG_HOOD3), 6);
    add(limb(x, v, n, -0.24, 0.92, 0.2, 0.66, 0.88, 0.2, 0.11, 0.11), 6);
    if (x < 0 && pigsyNear(max(x + 0.2, -1.1 - v, -0.1 - n))) {
      // Cannon: a boxy housing with bright strips round a blunt barrel.
      const a = x + 0.74, b = v - 0.46;
      add(box(a, b, n - 0.34, 0.3, 0.33, 0.28, 0.1), 8);
      add(smax(max(abs(a) + 0.45 * abs(b), abs(b)) - 0.2, abs(n - 0.68) - 0.2, 0.04), 9);
      carve(max(rect(a, b, 0.05, 0.085, 0.04), 0.7 - n), 0.02, 15);
      add(box(a, b - 0.29, n - 0.5, 0.15, 0.055, 0.14, 0.03), 10);
      add(box(a, b + 0.29, n - 0.5, 0.13, 0.05, 0.14, 0.03), 10);
      add(box(a - 0.3 - 0.1 * b, b + 0.02, n - 0.44, 0.055, 0.25, 0.14, 0.04), 10);
      add(box(a + 0.3, b + 0.12, n - 0.36, 0.05, 0.2, 0.12, 0.04), 10);
      // Upper arm and joint.
      add(tube(x, v, n, [-0.82, 0.02, 0.2, 0.2, -0.7, -0.16, 0.34, 0.22, -0.56, -0.4, 0.38, 0.2]) - 0.014 * sin(v * 34 - x * 12), 11);
      const c = x + 0.62, d = v + 0.7, h = (n - 0.42) * 0.92 - c * 0.38, r = hypot(c * 0.92 + (n - 0.42) * 0.38, d);
      add(smax(r - 0.27, abs(h) - 0.17, 0.08), 12);
      add(hypot(r - 0.16, h - 0.14) - 0.075 - 0.014 * sin(atan2(d, c) * 12), 13);
      add(smax(r - 0.1, abs(h - 0.1) - 0.13, 0.04), 14);
    }
    add(egg(x - 0.8, v + 0.76, n - 0.3, 0.24, 0.16, 0.2), 10);
    if (n > 0) {
      keyborgHead((x - 0.24) / 1.12, (v + 0.02) / 1.12, n / 1.06, 1.1);
      add(egg(x - 0.82, v - 0.06, n - 0.52, 0.1, 0.19, 0.16), 5);
      // Clasp under the chin.
      add(box(X, v + 0.88, n - 0.68, 0.19, 0.12, 0.12, 0.07) - 0.012 * sin(X * 50), 7);
      carve(max(rect(X, v + 0.86, 0.1, 0.022), 0.72 - n), 0.02, 15);
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: Keyborg', step: 0.7, defaults: { slot: '#18171c' } });

// --- P.Craft Studio: A5_Limited Raffle: Jester ----------------------------------------------------------
// A small robot in red armour with a painted cat face: closed eyes, a wide painted smile, a star on the brow. White rings
// over the ears, a medic's cross on the helmet, spikes at the cheeks and two round fists in white cuffs.

const JESTER_BROW = [0, 0.45, 0.86, 0.085, 0.34, 0.39, 0.78, 0.09, 0.64, 0.2, 0.62, 0.085];
const JESTER_FRAME = [0.64, 0.2, 0.62, 0.08, 0.74, -0.08, 0.58, 0.075, 0.62, -0.36, 0.64, 0.08, 0.33, -0.57, 0.72, 0.08, 0, -0.64, 0.74, 0.08];

model('2cd8f403', 'P.Craft Studio', 'A5_Limited Raffle - Jester', 'body frame mask nose tip ringed emblem spike cuff fang gap', {
  frame: 'gap', nose: 'frame', tip: 'body', ringed: 'mask', emblem: 'mask', spike: 'body', cuff: 'mask', fang: 'mask',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.3) return n - 1.1;
  begin();
  add(wedge(x, y, z, 0.88, 0.34, 1.12, 0.1, 0.2), 10);
  if (dist() > 1.15) return dist() - 0.95;
  if (n > -0.7) {
    // Armour on the flanks: a long curved plate from the back, pods below it.
    add(tube(ax, y, z, [0.72, 0.86, 0.86, 0.12, 0.96, 0.5, 0.72, 0.12, 1.02, 0.1, 0.46, 0.09]), 0);
    add(egg(ax - 0.98, y + 0.24, z - 0.36, 0.13, 0.2, 0.17), 0);
    add(egg(ax - 0.96, y - 0.3, z - 0.24, 0.12, 0.24, 0.14), 0);
    add(egg(ax - 0.9, v + 0.66, n - 0.12, 0.17, 0.14, 0.18), 1);
    if (pigsyNear(max(-0.1 - v, ax - 1.05))) {
      // Helmet in plates, with round lobes at the back corners.
      const h = egg(x, v - 0.46, n - 0.2, 0.86, 0.62, 0.56);
      add(h, 0);
      melt(egg(ax - 0.6, v - 0.84, n - 0.12, 0.28, 0.24, 0.24), 0.08, 0);
      if (dist() < 0.08 && n > 0) {
        sink(min(abs(line(ax, v, 0.12, 0.62, 0.7, 0.5, 0)) - 0.02, line(ax, v, 0.3, 0.68, 0.36, 1.0, 0.03)), 0.05, 10, 0.02);
        sink(line(ax, v, 0.26, 0.52, 0.56, 0.42, 0.04), 0.09, 10, 0.03);
        raise(rect(x, v - 0.62, 0.065, 0.16, 0.03), 0.05, 0, 0.03);
        raise(max(ax * 0.866 + abs(v - 0.84) * 0.5, abs(v - 0.84)) - 0.2, 0.06, 6, 0.03);
        if (material() === 6) paint(min(rect(x, v - 0.84, 0.13, 0.045), rect(x, v - 0.84, 0.045, 0.13)), 0);
      }
      // A pod with a bolt over each temple.
      add(egg(ax - 0.76, v - 0.42, n - 0.42, 0.17, 0.14, 0.18), 0);
      add(ball(ax - 0.8, v - 0.43, n - 0.58, 0.06), 9);
    }
    if (n > 0) {
      // Ear rings on red discs.
      const a = (ax - 0.94) * 0.62 - (n - 0.36) * 0.78, h = (ax - 0.94) * 0.78 + (n - 0.36) * 0.62, r = hypot(a, v - 0.04);
      add(smax(r - 0.2, abs(h) - 0.12, 0.05), 0);
      add(hypot(r - 0.12, h - 0.12) - 0.065, 5);
      if (pigsyNear(max(v - 0.62, -0.7 - v, ax - 0.94, 0.2 - n))) {
        // Face in a knobbly dark frame.
        add(egg(x, v + 0.09, n - 0.36, 0.72, 0.58, 0.48), 2);
        add(tube(ax, v, n, JESTER_FRAME) - 0.012 * sin((v - ax) * 34), 1);
        add(tube(ax, v, n, JESTER_BROW), abs(ax - 0.2) < 0.06 ? 0 : 1);
        add(egg(ax - 0.07, v + 0.23, n - 0.83, 0.09, 0.07, 0.08), 3);
        add(egg(x, v + 0.15, n - 0.86, 0.08, 0.055, 0.06), 4);
        // Spikes at the cheeks, a fang between them.
        add(limb(ax, v, n, 0.72, 0.24, 0.58, 0.84, 0.3, 0.6, 0.08, 0.05), 9);
        add(limb(ax, v, n, 0.74, -0.16, 0.6, 0.96, -0.24, 0.68, 0.11, 0.015), 7);
        add(limb(ax, v, n, 0.66, -0.4, 0.62, 0.88, -0.52, 0.7, 0.115, 0.015), 7);
        add(limb(ax, v, n, 0.44, -0.5, 0.66, 0.5, -0.66, 0.78, 0.07, 0.015), 7);
      }
      if (v < -0.3) {
        // Chest plates and fists.
        add(egg(x, v + 0.8, n - 0.34, 0.5, 0.26, 0.28), 1);
        for (let i = 0; i < 2; i++) raise(abs(v + 0.74 + 0.17 * i - 0.5 * ax) - 0.035, 0.035, 0, 0.02);
        add(limb(ax, v, n, 0.9, -0.42, 0.3, 0.62, -0.72, 0.46, 0.14, 0.14), 1);
        const p = ax - 0.55, q = v + 0.76, k = n - 0.58;
        add(egg(p, q, k, 0.21, 0.18, 0.19), 0);
        if (dist() < 0.05 && material() === 0) swell(-0.035 * smooth(0.03, 0.005, abs(abs(p) - 0.07)) * smooth(0.1, -0.05, q));
        add(hypot(disc(p - 0.02, q + 0.07, 0.21, 0.17), k + 0.04) - 0.06, 8);
      }
    }
  }
  return max(dist(), -z);
}, { name: 'A5_Limited Raffle: Jester', step: 0.65, defaults: { gap: '#2c2e3c' } });

// --- P.Craft Studio: Limited Raffle: King Lionel --------------------------------------------------------
// Lionel as king: a crown set with stones, the largest a square one in front, over a dark peak. A pale, scarred face with a
// broad nose, dark beard and braids with studded cuffs; behind him the hoop of his hood and a black fleece.

const KINGLION_HOOP = [0, 1.06, 0.34, 0.085, 0.46, 0.98, 0.36, 0.085, 0.8, 0.7, 0.4, 0.085, 0.92, 0.2, 0.44, 0.085, 0.88, -0.36, 0.5, 0.085];
const KINGLION_HEM = [0, 1.18, 0.22, 0.08, 0.54, 1.08, 0.24, 0.08, 0.92, 0.76, 0.26, 0.08, 1.05, 0.2, 0.3, 0.08, 1.0, -0.4, 0.36, 0.08];
const KINGLION_STONES = [0.3, 0.42, 0.08, 0.49, 0.42, 0.09, 0.68, 0.42, 0.08];

/** The face, k times as large. */
const kinglionFace = (x, v, n, k) => {
  const ax = abs(x);
  pigsyZoom(k);
  add(egg(x, v + 0.2, n - 0.36, 0.52, 0.46, 0.48), 0);
  if (n > 0.35 && v < 0.4) {
    melt(egg(ax - 0.34, v + 0.27, n - 0.66, 0.16, 0.11, 0.14), 0.12, 0);
    melt(limb(ax, v, n, 0.12, 0.06, 0.84, 0.42, 0.1, 0.68, 0.07, 0.06), 0.05, 0);
    // Heavy muzzle with a flat nose.
    melt(limb(x, v, n, 0, 0.1, 0.8, 0, -0.16, 0.96, 0.09, 0.12), 0.08, 0);
    melt(egg(x, v + 0.24, n - 0.94, 0.17, 0.085, 0.12), 0.05, 0);
    melt(egg(x, v + 0.43, n - 0.72, 0.36, 0.17, 0.22), 0.08, 0);
    add(egg(x, v + 0.6, n - 0.68, 0.17, 0.09, 0.14), 0);
    carve(tube(ax, v, n, [0, -0.5, 0.98, 0.028, 0.16, -0.52, 0.92, 0.03, 0.36, -0.6, 0.74, 0.03]), 0.02, 10);
    carve(egg(ax - 0.08, v + 0.29, n - 1.05, 0.035, 0.025, 0.05), 0.015, 10);
    const p = (ax - 0.28) * 0.97 - (v + 0.05) * 0.24, q = (v + 0.05) * 0.97 + (ax - 0.28) * 0.24;
    carve(egg(p, q, n - 0.94, 0.21, 0.12, 0.2), 0.02, 9);
    add(egg(p, q, n - 0.76, 0.19, 0.11, 0.08), 9);
    if (n > 0.6) paint(disc(p, q, 0.13, 0.065), 10);
  }
  pigsyZoom(1 / k);
};

model('3e6d6318', 'P.Craft Studio', 'Limited Raffle - King Lionel', 'body fleece hoop hem hair crown stone peak ear socket eye beard braid cuff stud', {
  fleece: 'peak', hem: 'fleece', hair: 'beard', crown: 'peak', stone: 'body', ear: 'body', beard: 'peak', braid: 'beard', cuff: 'peak', stud: 'body', eye: 'peak', socket: 'hoop',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  if (n > 1.45) return n - 1.25;
  begin();
  add(wedge(x, y, z, 0.94, 0.3, 1.16, 0.12, 0.22), 1);
  if (dist() > 1.35) return dist() - 1.12;
  if (dist() < 0.12) swell(0.09 * pigsyTuft((abs(x) > abs(y) ? y : x) * 4.4, z * 4.4) - 0.01);
  if (n > -0.2) {
    add(tube(ax, v, n, KINGLION_HEM), 3);
    add(tube(ax, v, n, KINGLION_HOOP), 2);
    add(egg(ax - 0.76, v + 0.86, n - 0.3, 0.2, 0.15, 0.18), 14);
    if (n > 0) {
      // Hair standing up inside the crown.
      if (v > 0.2) { const h = egg(x, v - 0.54, n - 0.26, 0.72, 0.44, 0.42); add(h < 0.1 ? h - 0.075 * pigsyTuft(x * 3.8, v * 3) : h - 0.05, 4); }
      // Ears, beard, and the face.
      add(egg((ax - 0.72) * 0.96 + (v + 0.02) * 0.26, (v + 0.02) * 0.96 - (ax - 0.72) * 0.26, n - 0.56, 0.17, 0.22, 0.1), 8);
      carve(egg((ax - 0.73) * 0.96 + (v + 0.02) * 0.26, (v + 0.02) * 0.96 - (ax - 0.73) * 0.26, n - 0.67, 0.09, 0.14, 0.09), 0.03, 8);
      add(egg(x, v + 0.12, n - 0.2, 0.66, 0.6, 0.44), 11);
      const b = egg(x, v + 0.74, n - 0.4, 0.58, 0.32, 0.4); add(b < 0.08 ? b - 0.02 * sin(ax * 30 + v * 5) : b - 0.02, 11);
      kinglionFace(x / 1.2, (v + 0.02) / 1.18, n / 1.1, 1.14);
      // Braids, their cuffs set with two square studs.
      if (pigsyNear(max(0.4 - ax, v - 0.2, -1.1 - v, 0.2 - n))) {
        add(limb(ax, v, n, 0.66, 0.1, 0.62, 0.69, -0.32, 0.64, 0.085, 0.1) - 0.014 * sin(v * 44), 12);
        add(smax(hypot(ax - 0.7, n - 0.62) - 0.16, abs(v + 0.46) - 0.13, 0.04), 13);
        add(box((abs(ax - 0.7) - 0.095 + v + 0.46) * 0.707, (abs(ax - 0.7) - 0.095 - v - 0.46) * 0.707, n - 0.75, 0.066, 0.066, 0.07, 0.02), 14);
        add(limb(ax, v, n, 0.7, -0.6, 0.58, 0.66, -0.94, 0.48, 0.095, 0.13) - 0.012 * sin(ax * 60), 12);
      }
      // Peak and crown.
      if (v > 0) {
        add(tube(ax, v, n, [0, 0.18, 1.02, 0.065, 0.42, 0.22, 0.88, 0.065, 0.82, 0.34, 0.54, 0.065]), 7);
        add(tube(ax, v, n, [0, 0.28, 0.98, 0.05, 0.42, 0.32, 0.84, 0.05, 0.8, 0.43, 0.52, 0.05]), 2);
        const s = 0.93 - 0.62 * x * x, u = v - 0.12 * x * x, e = abs(n - s) * 0.72 - 0.05, k = every(x, 5, 0.38);
        add(smax(min(rect(x, u - 0.44, 0.82, 0.13), max((abs(k) + (u - 0.54) * 0.5) * 0.9 - 0.14, 0.5 - u)), e, 0.03), 5);
        if (e < 0.2) {
          for (let i = 0; i < KINGLION_STONES.length; i += 3) add(ball(ax - KINGLION_STONES[i], u - KINGLION_STONES[i + 1], (n - s - 0.07) * 0.8, KINGLION_STONES[i + 2]), 6);
          if (ax > 0.2) add(ball(k, u - 0.6, (n - s - 0.04) * 0.8, 0.06), 6);
          add(box((x + u - 0.52) * 0.707, (x - u + 0.52) * 0.707, (n - s - 0.09) * 0.8, 0.16, 0.16, 0.08, 0.03), 6);
        }
      }
    }
  }
  return max(dist(), -z);
}, { name: 'Limited Raffle: King Lionel', step: 0.65 });
