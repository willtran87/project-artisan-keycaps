// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models38.js to models47.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models39.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sign, PI } = Math;

// --- Bro Caps: Mortal ----------------------------------------------------------------------------
// A robot's face lying on the top of the key. The left half still has its plates: a brow bar folded over
// the edge, one eye, a jaw. The right half is broken open, and a skull looks out of the hole.

const MORTAL_C = cos(0.34), MORTAL_S = sin(0.34);
const MORTAL_FOREHEAD = [-1.1, 0.66, -0.16, 0.66, -0.2, 1.2, -1.1, 1.2];
const MORTAL_CHEEK = [-0.74, 0.4, 0.06, 0.4, 0.12, 0.12, 0.02, -0.1, -0.1, -0.24, -0.5, -0.27, -0.7, -0.12];
const MORTAL_EYE = [-0.47, 0.35, -0.08, 0.35, -0.14, 0.13, -0.36, 0.08];
const MORTAL_JAW = [-0.7, -0.44, -0.52, -0.38, -0.1, -0.33, 0.02, -0.26, 0.05, -0.4, 0.12, -0.5, 0.1, -1.3, -0.86, -1.3];
const MORTAL_JAW_RIGHT = [0.18, -0.54, 0.24, -0.31, 0.36, -0.29, 0.42, -0.39, 0.6, -0.3, 0.68, -0.1, 0.78, -0.2, 0.9, 0.02, 1.2, 0.0, 1.2, -1.3, 0.16, -1.3];
const MORTAL_CREST = [-0.2, 1.02, 0.16, 1.04, 0.17, 0.74, 0.06, 0.58, -0.08, 0.6, -0.18, 0.74];
const MORTAL_SHARD = [[0.93, 0.02, 0.15, 0.1], [0.96, 0.36, 0.13, 0.15], [0.94, 0.68, 0.14, 0.11], [0.74, 1.0, 0.15, 0.13], [0.4, 1.06, 0.12, 0.1]];

model('800c510a', 'Bro Caps', 'Mortal', 'body skirt crest eye ear chin skull socket gap', { skirt: 'body', chin: 'crest', socket: 'skull', gap: 'body' }, (x, y, z) => {
  const Z = z - 1, v = y * MORTAL_C + Z * MORTAL_S, n = Z * MORTAL_C - y * MORTAL_S;
  begin();
  const e = cap(x, y, z, 0.82, 0.03, 0, 1.6);
  if (max(e, n) > 0.6) return max(e, n) - 0.4;
  add(smax(e, n + 0.08, 0.04), n > -0.2 ? 0 : 1);
  // The disc over the ear, on a band along the side.
  add(smax(hypot(y + 0.46, z - 0.52) - 0.33, abs(x + 0.97 - 0.1 * z) - 0.09, 0.05), 4);
  add(smax(rect(y - 0.2, z - 0.62, 0.66, 0.13, 0.04), abs(x + 0.96 - 0.1 * z) - 0.05, 0.04), 4);
  if (n > -0.35) {
    // The hole, with the skull in it.
    carve(max(egg(x - 0.42, v - 0.34, n - 0.06, 0.5, 0.74, 0.42), -0.3 - n), 0.05, 8);
    const plate = (d, h, m) => add(smax(max(e, n - h), max(d, -0.2 - n), 0.05), m);
    plate(poly(x, v, MORTAL_FOREHEAD), 0.07 - 0.25 * max(0, v - 0.86), 0);
    plate(poly(x, v, MORTAL_CHEEK), 0.03, 0);
    plate(poly(x, v, MORTAL_JAW), 0.05 - 0.35 * max(0, -0.84 - v), 0);
    plate(poly(x, v, MORTAL_JAW_RIGHT), 0.07 - 0.35 * max(0, -0.84 - v), 0);
    // Eye under the bar, and a small vent on the cheek.
    carve(max(poly(x, v, MORTAL_EYE) - 0.02, -n - 0.02), 0.01, 8);
    add(smax(poly(x, v, MORTAL_EYE), abs(n - 0.0) - 0.05, 0.03), 3);
    add(box(x + 0.52, v + 0.13 - 0.1 * x, n - 0.03, 0.11, 0.055, 0.05, 0.02), 0);
    add(smax(max(e - 0.09, n - 0.17 + 0.3 * max(0, -0.86 - x)), max(rect(x + 0.52, v - 0.48 + 0.04 * x, 0.55, 0.125, 0.02), -0.4 - n), 0.05), 0);
    // The torn edge of the jaw below the hole.
    const torn = poly(x, v, MORTAL_JAW_RIGHT);
    add(smax(max(e, n - 0.15 + 0.1 * noise(x * 7, 1, 1, 4)), max(torn, -0.075 - torn, -0.56 - v, -0.2 - n), 0.03), 0);
    // Broken plates standing round the back of the hole.
    for (const [a, b, r, h] of MORTAL_SHARD) add(smax(max(e - 0.03, n - h), max(rect(x - a, v - b, r, r * 1.05, 0.03) + 0.4 * abs((x - a) * 0.5 + (v - b) * 0.6), -0.3 - n), 0.04), 0);
    // Skull: a dome, one deep socket under a heavy brow, a cheekbone, the edge of the nose.
    const X = x - 0.42, V = v - 0.36;
    add(egg(X, V - 0.16, n + 0.08, 0.42, 0.52, 0.46), 6);
    melt(egg(X - 0.02, V + 0.32, n + 0.04, 0.34, 0.32, 0.3), 0.12, 6);
    melt(tube(X, V, n, [-0.26, 0.06, 0.24, 0.05, 0.02, 0.17, 0.33, 0.06, 0.32, 0.08, 0.2, 0.05]), 0.07, 6);
    melt(limb(X, V, n, 0.32, -0.12, 0.16, 0.06, -0.24, 0.26, 0.07, 0.05), 0.06, 6);
    carve(egg(X - 0.04, V + 0.02, n - 0.36, 0.2, 0.145, 0.22), 0.05, 7);
    carve(egg(X + 0.2, V + 0.2, n - 0.26, 0.055, 0.1, 0.12), 0.03, 7);
    carve(egg(X - 0.08, V + 0.42, n - 0.27, 0.12, 0.035, 0.07), 0.03, 7);
    // Crest and chin.
    add(smax(poly(x, v, MORTAL_CREST) + 0.25 * max(0, n), n - 0.24 + 0.2 * abs(x), 0.05), 2);
  }
  add(box(x - 0.13, y + 0.89, z - 0.72, 0.17, 0.12, 0.16, 0.05), 5);
  return dist();
}, { step: 0.7 });

// --- Bro Caps: Space Bunny -----------------------------------------------------------------------
// A bunny with heavy eyelids and one great pair of teeth, looking out of a round helmet as wide as the key.
// Two ribbed ears stand behind it, four hoses run from the collar down into a base full of machinery.

const BUNNY_C = cos(0.3), BUNNY_S = sin(0.3);
const BUNNY_HOSE = [[-0.5, -0.72, 0.72, -0.62, -0.98, 0.56, -0.66, -1.08, 0.3, -0.5, -1.02, 0.16], [-0.2, -0.86, 0.68, -0.2, -1.06, 0.5, -0.24, -1.08, 0.28, -0.2, -0.98, 0.12], [0.32, -0.82, 0.68, 0.38, -1.04, 0.5, 0.42, -1.08, 0.28, 0.4, -0.98, 0.12], [0.66, -0.6, 0.78, 0.88, -0.84, 0.62, 0.96, -0.96, 0.36, 0.86, -0.98, 0.14]];

model('66454962', 'Bro Caps', 'Space Bunny', 'body face eye lid pupil muzzle tooth ear hose cuff', { lid: 'face', cuff: 'hose', ear: 'hose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.95, v = y * BUNNY_C + Z * BUNNY_S, n = Z * BUNNY_C - y * BUNNY_S, w = v + 0.03, r = hypot(x, w);
  begin();
  const e = cap(x, y, z, 0.84, 0.05, 0, 1.5);
  if (e > 0.7) return e - 0.45;
  add(smax(e, n + 0.02, 0.06), 0);
  // Machinery on the walls.
  if (z < 0.9 && dist() < 0.2) {
    const side = abs(x) > abs(y), u = side ? y : x, k = z - 0.42;
    add(smax(side ? hypot(u + 0.62, k + 0.04) - 0.16 : hypot(u - 0.08, k + 0.02) - 0.13, e - 0.07, 0.04), 0);
    add(smax(min(rect(u - 0.3, k + 0.12, 0.2, 0.09, 0.03), side ? rect(u - 0.12, k - 0.18, 0.4, 0.06, 0.02) : 9), e - 0.06, 0.03), 0);
    add(smax(min(hypot(u - 0.62, k - 0.04), hypot(u - 0.62, k + 0.2)) - 0.06, e - 0.07, 0.03), 0);
    if (abs(z - 0.13) < 0.02) swell(-0.03);
  }
  if (n > -0.5) {
    // Ears: a shell of the suit round a fan of ribs, one at each back corner.
    const u = (ax * 0.72 + w * 0.694) - 1.04, t = w * 0.72 - ax * 0.694, f = rect(u, t, 0.24, 0.27 + 0.18 * u, 0.15);
    add(smax(f - 0.07, max(n - 0.17, -0.5 - n), 0.08), 0);
    if (f < 0.1) add(smax(f, max(n - 0.24 - 0.02 * sin(40 * atan2(t, u + 0.95)), -n), 0.08), 7);
    // Collar, then the glass with the face in it.
    add(smax(abs(r - 0.76) - 0.1, max(n - 0.17, -0.3 - n), 0.07), 0);
    carve(hypot(r - 0.79, n - 0.19) - 0.03, 0.03, 0);
    const d = egg(x, w, n + 0.14, 0.68, 0.68, 0.52);
    add(d, 1);
    if (d < 0.25 && n > 0.05) {
      const p = ax - 0.28, q = w - 0.15 + 0.12 * p;
      melt(limb(ax, w, n, 0.1, 0.35, 0.3, 0.42, 0.3, 0.22, 0.05, 0.04), 0.06, 1);
      add(smax(disc(p, q, 0.18, 0.165), d - 0.035, 0.03), 2);
      if (material() === 2) paint(disc(p + 0.03, q - 0.01, 0.105, 0.125), 4);
      add(smax(max(disc(p, q, 0.195, 0.185), 0.03 - q - 0.2 * p), d - 0.06, 0.03), 3);
      // Two round cheeks under the nose, and the teeth.
      add(box(x, w + 0.47, n - 0.24, 0.1, 0.12, 0.07, 0.03) + 0.025 * clamp(1 - ax / 0.025), 6);
      add(egg(ax - 0.165, w + 0.23, n - 0.3, 0.175, 0.165, 0.13), 5);
    }
  }
  for (const h of BUNNY_HOSE) {
    add(limb(x, y, z, h[0], h[1], h[2], h[0] + 0.55 * (h[3] - h[0]), h[1] + 0.55 * (h[4] - h[1]), h[2] + 0.55 * (h[5] - h[2]), 0.115), 9);
    add(min(limb(x, y, z, h[0], h[1], h[2], h[3], h[4], h[5], 0.085), limb(x, y, z, h[3], h[4], h[5], h[6], h[7], h[8], 0.085), limb(x, y, z, h[6], h[7], h[8], h[9], h[10], h[11], 0.085)), 8);
  }
  return dist();
}, { step: 0.7, defaults: { pupil: { c: '#17151a', matte: true }, tooth: '#f2eee6', eye: { c: '#f2eee6', matte: true } } });

// --- Bro Caps: Sharkgirl -------------------------------------------------------------------------
// A girl grinning out of a shark hood: the shark's teeth hang over her forehead, its small round eyes sit
// high up on the hood, a lock of hair falls down each side to a square clip.

const SHARKGIRL_C = cos(0.42), SHARKGIRL_S = sin(0.42);
const SHARKGIRL_TEETH = [-0.6, -0.43, -0.26, -0.09, 0.08, 0.25, 0.43, 0.6];
const SHARKGIRL_MOUTH = [-0.26, -0.36, 0, -0.39, 0.27, -0.29, 0.25, -0.46, 0.13, -0.59, -0.03, -0.6, -0.17, -0.5];

model('35d2d0c6', 'Bro Caps', 'Sharkgirl', 'body trim spot fang face hair clip eye other glint lash tooth mouth tag', { trim: 'body', fang: 'face', clip: 'fang', other: 'eye', lash: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.92, v = y * SHARKGIRL_C + Z * SHARKGIRL_S, n = Z * SHARKGIRL_C - y * SHARKGIRL_S;
  begin();
  const e = smax(cap(x, y, z, 0.84, 0.16, 0, 1.55), n - 0.02, 0.22);
  if (e > 0.6) return e - 0.35;
  add(e, 0);
  // The shark's head, one thick fold of cloth over the brow.
  melt(egg(x, v - 0.62, n + 0.02, 0.82, 0.42, 0.28), 0.12, 0);
  melt(tube(ax, v, n, [0, 0.36, 0.14, 0.14, 0.4, 0.31, 0.11, 0.14, 0.72, 0.1, 0.0, 0.12, 0.84, -0.3, -0.06, 0.1, 0.72, -0.72, -0.05, 0.1]), 0.1, 0);
  if (dist() < 0.06) swell(0.05 * noise(x * 2.6, y * 3.4, z * 2.6, 4) + 0.018 * sin(v * 16 + 5 * noise(x * 2, v * 2, 1, 8)) * smooth(0.3, 0.75, ax) - 0.03);
  // Gills cut into the sides.
  if (ax > 0.7) carve(max(abs(every(y + 0.3 + 0.3 * (z - 0.6), 3, 0.17)) - 0.028, abs(z - 0.62) - 0.17, 0.82 - ax), 0.03, 0);
  if (n > -0.3) {
    add(ball(ax - 0.58, v - 0.72, n - 0.17, 0.095), 2);
    // Behind the face it is dark; the locks lie in there.
    const locks = poly(ax, v, [0.4, 0.3, 0.72, 0.2, 0.86, -0.3, 0.8, -0.74, 0.54, -0.7, 0.3, -0.5]);
    paint(max(locks - 0.14, -0.05 - n), 1);
    add(smax(locks, n - 0.12 - 0.02 * sin(ax * 22 + v * 5), 0.06), 5);
    const f = egg(x, v + 0.16, n + 0.06, 0.66, 0.58, 0.38);
    add(f, 4);
    if (n > 0.08 && f < 0.2) {
      const p = ax - 0.3, q = v + 0.08 - 0.12 * p, o = disc(p, q, 0.17, 0.2);
      if (o < 0.05) {
        add(smax(max(o - 0.035, -0.03 - q), f - 0.02, 0.02), 10);
        const i = disc(p, q + 0.01, 0.16, 0.19);
        add(smax(i, f - 0.03, 0.02), x < 0 ? 7 : 8);
        if (material() === 7 || material() === 8) paint(min(hypot(x + 0.3 * (x < 0 ? 1 : -1) - 0.05, q - 0.07) - 0.06, hypot(x + 0.3 * (x < 0 ? 1 : -1) + 0.07, q + 0.085) - 0.036), 9);
      }
      const m = poly(x, v + 0.02, SHARKGIRL_MOUTH) - 0.015;
      if (m < 0.04) {
        carve(max(m, -f - 0.05), 0.02, 12);
        paint(max(m, -f - 0.09, -(v + 0.49 - 0.2 * x)), 11);
        add(limb(x, v, n, -0.17, -0.41, 0.24, -0.13, -0.55, 0.24, 0.05, 0.012), 11);
      }
    }
    // Teeth along the edge of the hood.
    for (let i = 0; i < 8; i++) { const a = SHARKGIRL_TEETH[i], b = 0.35 - 0.42 * a * a; add(limb(x, v, n, a, b, 0.25 - 0.3 * a * a, a * 0.93, b - 0.17, 0.27 - 0.3 * a * a, 0.092, 0.012), 3); }
    add(box(ax - 0.72, v + 0.62, n - 0.13, 0.09, 0.09, 0.09, 0.04), 6);
    // The hood closes under the chin, with a tag hanging there.
    carve(line(ax, v, 0, -1.2, 0.02, -0.72, 0.02) + max(0, 0.02 - n), 0.04, 0);
    add(smax(poly(x, v, [-0.09, -0.7, 0.09, -0.7, 0.07, -0.88, 0, -0.94, -0.07, -0.88]), abs(n - 0.06) - 0.06, 0.02), 13);
  }
  return dist();
}, { step: 0.7, defaults: { glint: '#f6f2ea', tooth: '#f6f2ea', mouth: '#c42430', tag: '#3c3c40' } });

// --- Bro Caps: The Betrayer ----------------------------------------------------------------------
// The demon hunter: teeth bared, a strip of cloth over burning eyes, long hair down to the base, pointed ears
// and two great ringed horns that swing out from the temples and curl up.

const BETRAYER_HORN = [0.26, 0.1, 1.3, 0.17, 0.56, -0.04, 1.39, 0.175, 0.83, -0.02, 1.45, 0.16, 0.95, 0.18, 1.57, 0.135, 0.88, 0.4, 1.69, 0.115, 0.76, 0.54, 1.8, 0.09, 0.63, 0.62, 1.89, 0.065];

// How far along the horn a point lies, for its rings.
const betrayerReach = (x, y, z) => {
  const h = BETRAYER_HORN; let best = 9, at = 0, far = 0;
  for (let i = 0; i < h.length - 4; i += 4) {
    const a = h[i + 4] - h[i], b = h[i + 5] - h[i + 1], c = h[i + 6] - h[i + 2], l = hypot(a, b, c);
    const t = clamp(((x - h[i]) * a + (y - h[i + 1]) * b + (z - h[i + 2]) * c) / (l * l)), d = hypot(x - h[i] - a * t, y - h[i + 1] - b * t, z - h[i + 2] - c * t);
    if (d < best) { best = d; at = far + l * t; }
    far += l;
  }
  return at;
};
const BETRAYER_MOUTH = [-0.25, -0.14, -0.1, -0.03, 0.1, -0.03, 0.25, -0.14, 0.22, -0.29, 0.08, -0.33, -0.08, -0.33, -0.22, -0.29];

model('637418d6', 'Bro Caps', 'The Betrayer', 'body hair face ear horn band eye tooth maw', { hair: 'body', ear: 'face', band: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const e = wedge(x, y, z, 0.8, 0.16, 1.24, 0.34, 0.2);
  const far = ball(ax - 0.62, y - 0.26, z - 1.56, 0.74);
  if (e > 0.6 && far > 0.2) return min(e - 0.35, far);
  add(e, 0);
  melt(egg(x, y - 0.22, z - 0.98, 0.62, 0.62, 0.5), 0.12, 1);
  // Hair: long strands from the parting down over the shoulders.
  melt(tube(ax, v, n, [0.34, 0.6, 0.4, 0.15, 0.66, 0.24, 0.26, 0.16, 0.74, -0.26, 0.26, 0.17, 0.66, -0.8, 0.32, 0.17]), 0.1, 1);
  if (dist() < 0.08) { const g = noise(x * 2, y * 2, z * 2, 3); swell(0.035 * sin(ax * 26 + 5 * g + 3 * v) - 0.02); if (v < -0.1 && z < 0.7) paint(-1, 0); }
  // Neck, down to the base.
  add(smax(rect(x, v + 0.8, 0.24 + 0.04 * sin(v * 7), 0.42, 0.05), abs(n - 0.24) - 0.18, 0.08), 2);
  if (n > -0.1) {
    // Ears.
    add(smax(poly(ax, v, [0.56, 0.1, 0.78, 0.13, 1.1, 0.36, 1.02, 0.02, 0.86, -0.2, 0.62, -0.3]) - 0.045, abs(n - 0.36 + 0.3 * (ax - 0.6)) - 0.11, 0.1), 3);
    carve(max(poly(ax, v, [0.68, -0.02, 0.8, 0.0, 0.96, 0.12, 0.88, -0.04, 0.74, -0.16]), 0.38 - 0.3 * (ax - 0.6) - n), 0.08, 3);
    // The head.
    if (egg(x, v + 0.02, n - 0.5, 0.62, 0.76, 0.6) < dist() + 0.05) {
      add(egg(x, v - 0.16, n - 0.34, 0.55, 0.56, 0.42), 2);
      melt(egg(x, v + 0.24, n - 0.44, 0.46, 0.38, 0.32), 0.12, 2);
      melt(egg(x, v + 0.49, n - 0.62, 0.21, 0.14, 0.15), 0.08, 2);
      melt(limb(ax, v, n, 0.4, 0.08, 0.56, 0.2, 0.02, 0.7, 0.1, 0.08), 0.08, 2);
      // Brow drawn down over the eyes; the cloth goes across below it.
      carve(egg(ax - 0.22, v - 0.19, n - 0.82, 0.17, 0.075, 0.12), 0.05, 2);
      melt(tube(ax, v, n, [0.03, 0.26, 0.8, 0.07, 0.24, 0.34, 0.74, 0.075, 0.44, 0.38, 0.56, 0.06]), 0.05, 2);
      if (material() === 2) paint(max(abs(v - 0.21 - 0.1 * ax) - 0.12, 0.3 - n, ax < 0.07 ? 0.1 : -1), 5);
      add(egg(ax - 0.22, v - 0.19 - 0.25 * (ax - 0.22), n - 0.71, 0.115, 0.05, 0.06), 6);
      // Nose.
      melt(tube(x, v, n, [0, 0.26, 0.77, 0.06, 0, 0.06, 0.88, 0.085]), 0.06, 2);
      melt(ball(ax - 0.09, v - 0.05, n - 0.81, 0.06), 0.04, 2);
      // Mouth: lips pulled back into folds, two clenched rows.
      const m = poly(x, v, BETRAYER_MOUTH);
      melt(smax(abs(m - 0.045) - 0.045, abs(n - 0.72) - 0.1, 0.06), 0.05, 2);
      carve(max(m, 0.6 - n), 0.03, 8);
      add(smax(max(m + 0.015, abs(abs(v + 0.18) - 0.068) - 0.055, 0.014 - abs(every(x, 6, 0.085))), abs(n - 0.68) - 0.09, 0.03), 7);
      carve(tube(ax, v, n, [0.17, 0.08, 0.84, 0.025, 0.36, -0.1, 0.74, 0.03, 0.34, -0.34, 0.68, 0.025]), 0.05, 2);
    }
  }
  // Horns, with three spurs near the root.
  const h = tube(ax, y, z, BETRAYER_HORN);
  if (h < 0.1) { const q = betrayerReach(ax, y, z) * 11, f = q - floor(q); add((h + 0.036 * abs(f - 0.5) - 0.01) * 0.9, 4); } else add(h, 4);
  if (z > 1.2) for (let i = 0; i < 3; i++) add(limb(ax, y, z, 0.36 + 0.17 * i, 0.12 - 0.02 * i, 1.46 + 0.03 * i, 0.4 + 0.17 * i, 0.3, 1.74 + 0.02 * i, 0.075, 0.015), 4);
  return dist();
}, { step: 0.6, defaults: { tooth: '#ece6d4', maw: '#1c1418' } });

// --- Bro Caps: Thurrg ----------------------------------------------------------------------------
// A monster sewn together: the whole key is his face, hollow-eyed and heavy-browed, the scalp stapled on
// along the hairline, a bolt in each side of the neck.

const THURRG_C = cos(0.3), THURRG_S = sin(0.3);

model('79920258', 'Bro Caps', 'Thurrg', 'body hair eye staple bolt lip gash', { bolt: 'staple', lip: 'body', gash: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1, v = y * THURRG_C + Z * THURRG_S, n = Z * THURRG_C - y * THURRG_S;
  begin();
  const e = smax(cap(x, y, z, 0.8, 0.2, 0, 1.6), n + 0.06, 0.24);
  if (e > 0.5) return e - 0.28;
  add(e, 0);
  // Ears and bolts on the sides.
  melt(smax(egg(y - 0.02, z - 0.6, ax - 0.9, 0.17, 0.24, 0.14), 0.05 - hypot(y - 0.0, z - 0.6, ax - 1.04), 0.06), 0.05, 0);
  add(limb(ax, y, z, 0.85, -0.42, 0.42, 1.02, -0.42, 0.42, 0.085), 4);
  add(smax(hypot(y + 0.42, z - 0.42) - 0.12, abs(ax - 1.02) - 0.05, 0.03), 4);
  if (n > -0.5) {
    // Jaw, chin, cheekbones and the slab of a forehead.
    melt(egg(x, v - 0.4, n + 0.1, 0.72, 0.3, 0.22), 0.12, 0);
    melt(egg(ax - 0.56, v + 0.12, n + 0.08, 0.22, 0.26, 0.2), 0.12, 0);
    melt(egg(x, v + 0.76, n + 0.08, 0.36, 0.17, 0.24), 0.12, 0);
    melt(egg(ax - 0.56, v + 0.62, n + 0.14, 0.24, 0.26, 0.24), 0.12, 0);
    // Eyes far back under the brow.
    carve(egg(ax - 0.35, v - 0.08, n - 0.12, 0.24, 0.13, 0.2), 0.08, 0);
    add(egg(ax - 0.35, v - 0.06, n - 0.045, 0.175, 0.105, 0.085), 2);
    melt(tube(ax, v, n, [0.04, 0.17, 0.17, 0.09, 0.24, 0.3, 0.17, 0.1, 0.5, 0.24, 0.12, 0.09, 0.68, 0.04, 0.04, 0.06]), 0.05, 0);
    melt(limb(ax, v, n, 0.16, 0.17, 0.12, 0.54, 0.13, 0.07, 0.05, 0.05), 0.03, 0);
    melt(limb(ax, v, n, 0.22, -0.08, 0.09, 0.5, -0.06, 0.05, 0.045, 0.04), 0.03, 0);
    // Nose, broad and hooked.
    melt(tube(x, v, n, [0, 0.2, 0.17, 0.08, 0, -0.02, 0.25, 0.1, 0, -0.14, 0.24, 0.12]), 0.07, 0);
    melt(ball(ax - 0.14, v + 0.14, n - 0.15, 0.085), 0.05, 0);
    carve(ball(ax - 0.09, v + 0.25, n - 0.18, 0.045), 0.03, 6);
    // Folds from the nose round the mouth.
    melt(tube(ax, v, n, [0.24, -0.1, 0.11, 0.05, 0.44, -0.24, 0.07, 0.06, 0.54, -0.46, 0.02, 0.06]), 0.12, 0);
    carve(tube(ax, v, n, [0.22, -0.19, 0.17, 0.02, 0.36, -0.32, 0.16, 0.022, 0.44, -0.54, 0.14, 0.015]), 0.04, 0);
    // A wide mouth, down at the corners.
    melt(egg(x, v + 0.42, n + 0.02, 0.4, 0.2, 0.15), 0.1, 0);
    const m = v + 0.46 + 0.7 * x * x - 0.08 * x;
    melt(smax(hypot(m - 0.055, n - 0.13) - 0.045, ax - 0.3, 0.08), 0.05, 5);
    melt(smax(hypot(m + 0.06, n - 0.13) - 0.055, ax - 0.26, 0.08), 0.05, 5);
    carve(smax(hypot(m, n - 0.19) - 0.034, ax - 0.34, 0.04), 0.02, 6);
    if (dist() < 0.05 && v < 0.52) swell(0.012 * sin(v * 40 + 3 * noise(x * 3, v * 3, 1, 5)) * smooth(0.28, 0.36, v) + 0.02 * noise(x * 6, y * 6, z * 6, 3) - 0.01);
  }
  // The scalp, lying over the skin in locks.
  const edge = 0.56 - 0.25 * smooth(0.6, 1, ax) + 0.05 * sin(x * 23 + 3 * noise(x * 3, 1, 1, 6)) - 0.3 * max(0, -n - 0.12), lock = 0.018 * sin(x * 30 + 9 * noise(x * 2.4, y * 2.4, z * 2, 9)) + 0.06 * noise(x * 6, y * 3, z * 3, 2);
  add(smax(e - 0.12 - lock, max(edge - v, hypot(x, y) - 1.36), 0.05) * 0.9, 1);
  if (n > -0.2) {
    for (let i = -2; i < 3; i++) {
      const a = 0.3 * i + 0.03, h = 0.17 - 0.1 * a * a;
      add(limb(x, v, n, a, 0.41, h - 0.02, a, 0.62, h + 0.02, 0.034), 3);
      add(min(ball(x - a, v - 0.4, n - h + 0.03, 0.055), ball(x - a, v - 0.63, n - h - 0.02, 0.055)), 3);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#dcdcd4' } });

// --- Bro Caps: NeckBeard -------------------------------------------------------------------------
// A square head with a small pinched face in the middle of the top, and a beard that takes over from the nose
// down and hangs off the front to the base.

const NECKBEARD_C = cos(0.24), NECKBEARD_S = sin(0.24);

model('260e7e3f', 'Bro Caps', 'NeckBeard', 'body beard white pupil', { white: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 1.05, v = y * NECKBEARD_C + Z * NECKBEARD_S, n = Z * NECKBEARD_C - y * NECKBEARD_S;
  begin();
  const e = smax(cap(x, y, z, 0.82, 0.1, 0, 1.6), n, 0.16);
  if (e > 0.5) return e - 0.3;
  add(e, 0);
  // Ears, low on the sides.
  melt(egg(ax - 0.9, y - 0.06, z - 0.58, 0.07, 0.13, 0.19), 0.05, 0);
  carve(egg(ax - 0.99, y - 0.05, z - 0.6, 0.05, 0.06, 0.11), 0.03, 0);
  if (n > -0.2) {
    // Eyes close together, in shallow hollows; a nose like a button.
    carve(egg(ax - 0.23, v - 0.2, n - 0.06, 0.17, 0.1, 0.12), 0.08, 0);
    add(egg(ax - 0.24, v - 0.2, n + 0.035, 0.135, 0.075, 0.08), 2);
    if (material() === 2) paint(disc(ax - 0.225, v - 0.2, 0.07, 0.075), 3);
    melt(limb(ax, v, n, 0.1, 0.27, 0.0, 0.36, 0.26, -0.03, 0.045, 0.035), 0.05, 0);
    melt(tube(x, v, n, [0, 0.22, 0.0, 0.05, 0, 0.06, 0.07, 0.075, 0, -0.02, 0.09, 0.1]), 0.06, 0);
    melt(ball(ax - 0.09, v + 0.02, n - 0.03, 0.065), 0.04, 0);
  }
  // The beard: thick, its locks lapping over each other all the way down.
  const top = -0.06 - 0.5 * ax * ax + 0.06 * smooth(0.16, 0.0, ax), b = y - top - 0.25 * max(0, 0.9 - z) * smooth(0.6, 0.95, ax);
  const d = smax(smax(e - 0.07 - 0.04 * smooth(1.05, 0.7, z), hypot(x, y) - 1.4, 0.12), b, 0.12);
  if (d < 0.12) { const u = x + 0.3 * noise(x * 3, y * 3, z * 3, 7), w = y + z + 0.4 * noise(x * 3.5, y * 3.5, z * 3.5, 2); add((d - 0.07 * scales(u, w, 0.12, 0.27) - 0.06 * noise(x * 8, (y + z) * 3, 1, 4) + 0.07) * 0.8, 1); } else add(d - 0.03, 1);
  if (n > -0.2) add(egg(x, v + 0.03, n - 0.1, 0.095, 0.09, 0.09), 0);
  return dist();
}, { step: 0.6, defaults: { pupil: '#1c1a1e' } });

// --- Jelly Key: Artifact series: Cities of tomorrow ----------------------------------------------
// Thin layers of metal and resin cut like a map: silver lines round coloured fields, wells with clockwork
// standing in them, and at the near corner a pool of opal that runs down to the base.

const TOMORROW_GEAR = [[-0.46, -0.06, 0.14, 9], [-0.72, -0.48, 0.12, 8], [0.3, 0.2, 0.12, 8], [0.5, -0.06, 0.14, 10], [0.24, -0.12, 0.13, 9], [0.52, 0.24, 0.09, 7], [0.7, -0.46, 0.11, 8]];

model('9cbf2f79', 'Jelly Key', 'Artifact series – Cities of tomorrow (2019/05/20)', 'body line opal field green orange well pit gear back glass', { glass: 'back', well: 'pit' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.64, 0.2, 0, 1.45);
  add(e, 0);
  if (e > 0.06) return e;
  // p runs across the near corner, q away from it; f is the distance from the great well.
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, a = p - 0.34, b = q + 0.02, t = atan2(b, a), wave = noise(x * 2.6, y * 2.6, z * 2, 4) - 0.5;
  const f = hypot(a, b) + 0.9 * max(0, 1.28 - z) + 0.05 * sin(3 * t + 1) + 0.16 * wave - 0.09 * Math.exp(-((p / 0.12) ** 2)) * smooth(-0.5, -0.9, q);
  const k = z / 0.15 + 0.1, g = k - floor(k), lens = hypot(p + 0.5 - 0.45 * clamp((-q) / 0.8), q - clamp(q, -0.75, 0)) - lerp(0.25, 0.08, clamp(-q / 0.8));
  if (g < 0.42) { paint(-1, 1); if (z < 1) swell(0.012); }
  if (f < 0.34) paint(-1, 7);
  else if (f < 0.64) {
    const c = t * 1.1 + 0.4, i = floor(c);
    if (f < 0.38 || f > 0.6 || c - i < 0.12) { paint(-1, 1); swell(0.02); } else paint(-1, [5, 4, 3, 5, 4, 3, 5][i + 4] ?? 5);
  } else if (f < 0.9) { const s = (f - 0.64) / 0.13, i = floor(s); if (s - i < 0.4) { paint(-1, 1); swell(0.015); } else paint(-1, i === 0 ? 0 : i === 1 ? 5 : 3); }
  else if (f < 1.34 && p > -0.75) paint(-1, f < 0.94 || f > 1.29 ? 1 : 3);
  else if (z < 1.0 && z > 0.13 && abs(p - 0.02) < 0.5 - 0.3 * max(0, 0.5 - z) + 0.16 * wave && x > 0 && y < 0) { paint(-1, 2); swell(0.01 * noise(x * 14, y * 14, z * 14, 2)); }
  // Clear resin over the back corner, with a tile of opal under it.
  if (z > 0.95 && f > 0.62 && q > 0.36 + 0.3 * wave) paint(-1, q < 0.41 + 0.3 * wave ? 1 : max(abs(p + 0.3) - 0.3, abs(q - 0.62) - 0.17) < 0 ? 9 : 10);
  // The long well, and a field on the left shoulder.
  if (z > 0.9 && lens < 0.07 && f > 0.42) { paint(-1, lens < 0 ? 6 : 1); swell(lens < 0 ? -0.02 : 0.02); }
  if (z > 0.9 && disc(p + 1.0, q + 0.36, 0.13, 0.2) < 0.04) paint(-1, disc(p + 1.0, q + 0.36, 0.13, 0.2) < 0 ? 5 : 1);
  if (z > 0.95) for (const [i, j, r, n] of TOMORROW_GEAR) {
    const u = p - i, w = q - j, c = hypot(u, w);
    if (c > r + 0.05) continue;
    if (c < r + 0.014 * sign(sin(n * atan2(w, u)))) { paint(-1, c > 0.35 * r && c < 0.62 * r ? 7 : 8); swell(c < 0.3 * r ? 0.04 : 0.02); } else paint(-1, 7);
  }
  return dist();
}, { name: 'Artifact series: Cities of tomorrow', step: 0.6 });

// --- Jelly Key: Artifact series: Forbidden Realm -------------------------------------------------
// Layers of pale wood with a moss landscape on top under clear resin, and water that fills the near corner.

const FORBIDDEN_MOSS = [[-0.58, 0.0, 0.32, 0.34], [-0.72, -0.38, 0.16, 0.22], [0.02, 0.22, 0.34, 0.24], [0.62, -0.04, 0.3, 0.26], [0.9, -0.3, 0.14, 0.24], [-0.1, 0.62, 0.22, 0.16], [0.3, 0.5, 0.2, 0.14]];
const FORBIDDEN_SLAB = [[-0.54, 0.08, 0.19, 0.25, 0.5], [0.06, 0.2, 0.25, 0.15, 0], [0.66, 0.2, 0.22, 0.12, -0.6], [0.1, 0.62, 0.2, 0.13, 0.4], [-0.92, -0.3, 0.1, 0.16, 0]];

model('4756e181', 'Jelly Key', 'Artifact series – Forbidden Realm (2017/12/29)', 'body seam haze moss shade slab rim lake deep swirl', { haze: 'body', slab: 'body', rim: 'seam' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.62, 0.2, 0, 1.42);
  add(e, 0);
  if (e > 0.05) return e;
  const p = (x + y) * 0.7071, q = (y - x) * 0.7071, a = noise(x * 5, y * 5, z * 5, 7) - 0.5, b = noise(x * 13, y * 13, z * 13, 3) - 0.5;
  const k = z / 0.172, g = k - floor(k);
  if (g > 0.62) { paint(-1, 1); swell(-0.015); }
  if (z > 1.0 + 0.12 * a) {
    paint(-1, 2);
    for (const [i, j, r, s] of FORBIDDEN_MOSS) if (disc(p - i, q - j, r, s) + 0.2 * a + 0.08 * b < 0) { paint(-1, b > 0.04 ? 3 : 4); break; }
    for (const [i, j, r, s, t] of FORBIDDEN_SLAB) { const u = p - i, w = q - j, d = disc(u + t * w, w, r, s) + 0.08 * a; if (d < 0) { paint(-1, d > -0.035 && w < 0.02 ? 6 : 5); break; } }
  }
  const lake = max(abs(p - 0.04) - 0.68 + 0.14 * a, z > 1.1 ? q + 0.16 + 0.5 * (p - 0.04) ** 2 + 0.16 * a : -1, 0.36 - z, x < -0.2 || y > 0.35 ? 1 : -1);
  if (lake < 0) {
    paint(-1, z < 0.74 + 0.2 * a ? 8 : 7);
    const s = noise(x * 2.4 + 3 * a * 0.4, y * 2.4 + z, z * 2.4 - a, 11), c = abs(s * 6 - round(s * 6));
    if (z > 0.72 && c < 0.13 + 0.1 * smooth(0.8, 1.3, z)) paint(-1, 9);
  }
  return dist();
}, { name: 'Artifact series: Forbidden Realm', step: 0.7 });

// --- Jelly Key: The rejuvenation ages of lost cities keycaps -------------------------------------
// Blocks of an abandoned town with moss on every roof, crowded round a clearing at the near corner;
// the ground falls away below them to the base.

const REJUVENATION_BLOCK = [
  // x, y, half width, half depth, top, bare roof
  [-0.6, 0.6, 0.15, 0.14, 1.36, 0], [-0.24, 0.64, 0.12, 0.1, 1.24, 0], [0.08, 0.6, 0.13, 0.15, 1.38, 0], [0.42, 0.64, 0.14, 0.11, 1.3, 1], [0.74, 0.48, 0.13, 0.19, 1.22, 0],
  [-0.66, 0.22, 0.12, 0.15, 1.26, 0], [-0.32, 0.28, 0.14, 0.15, 1.38, 0], [0.06, 0.22, 0.11, 0.12, 1.2, 1], [0.38, 0.28, 0.15, 0.13, 1.38, 0], [0.8, 0.1, 0.14, 0.13, 1.2, 1],
  [-0.68, -0.16, 0.13, 0.12, 1.2, 1], [-0.32, -0.1, 0.12, 0.13, 1.3, 0], [0.0, -0.12, 0.1, 0.1, 1.14, 1], [0.44, -0.04, 0.11, 0.1, 1.2, 0], [0.86, -0.2, 0.1, 0.12, 1.02, 0],
  [-0.72, -0.56, 0.12, 0.14, 1.08, 0], [-0.4, -0.58, 0.14, 0.12, 1.16, 1], [-0.06, -0.72, 0.12, 0.1, 1.04, 1], [0.9, -0.5, 0.08, 0.1, 0.9, 1],
];

// Cracks between cells: how much nearer the nearest seed is than the next one.
const rejuvenationCrack = (u, w) => {
  const i = floor(u), j = floor(w); let a = 9, b = 9;
  for (let s = -1; s < 2; s++) for (let t = -1; t < 2; t++) {
    const h = sin((i + s) * 12.9898 + (j + t) * 78.233) * 43.7585, k = sin((i + s) * 39.346 + (j + t) * 11.135) * 73.156;
    const d = hypot(i + s + h - floor(h) - u, j + t + k - floor(k) - w);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return b - a;
};

model('22cbec70', 'Jelly Key', 'The rejuvenation ages of lost cities keycaps (2019/11/30)', 'body vein pool moss shade wall pane', { pool: 'body', shade: 'moss' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.66, 0.15, 0, 1.4);
  if (e > 0.4) return e - 0.1;
  const a = noise(x * 4, y * 4, z * 4, 6), b = noise(x * 13, y * 13, z * 13, 2), pit = hypot(x - 0.42, y + 0.46);
  const T = 0.98 - 0.14 * smooth(0.46, 0.4, pit) - 0.34 * smooth(0.55, 0.72, x) * smooth(-0.5, -0.3, y) + 0.08 * (a - 0.5);
  add(max(e, (z - T) * 0.8), 0);
  if (dist() < 0.05) {
    const side = z < T - 0.04;
    if (!side) { if (pit < 0.4 + 0.3 * (a - 0.5)) { paint(-1, 2); swell(0.05 * (b - 0.5)); } else { paint(-1, b > 0.5 ? 3 : 4); swell(0.05 * (b - 0.5)); } }
    else if (z > min(0.8, T - 0.1) + 0.5 * (a - 0.5) || (a > 0.63 && z > 0.42)) { paint(-1, b > 0.5 ? 3 : 4); swell(0.02 * (b - 0.5)); }
    else { const u = abs(x) > abs(y) ? y + 9 : x; if (rejuvenationCrack(u * 3.4, z * 4) < 0.11) { paint(-1, 1); swell(0.008); } }
  }
  if (z > 0.6) for (let i = 0; i < REJUVENATION_BLOCK.length; i++) {
    const [m, n, w, h, top, bare] = REJUVENATION_BLOCK[i], p = abs(x - m), q = abs(y - n), g = max(p - w, q - h);
    if (g > 0.3) { add(g - 0.1, 5); continue; }
    const d = max(g, z - top - 0.06 * (a - 0.5), e + 0.01);
    if (d >= dist()) continue;
    add(d, 5);
    if (d > 0.04) continue;
    if (z > top - 0.03) {
      // Roof: a rim of stone, moss inside and spilling over.
      if (bare) { if (g < -0.045) { paint(-1, a > 0.5 ? 3 : 6); swell(-0.03); } } else if (g < -0.03 || a > 0.56) { paint(-1, b > 0.42 ? 3 : 4); swell(0.04 * b); }
    } else {
      const s = p - w > q - h ? y - n : x - m, r = (z - top) / 0.19, f = r - floor(r);
      if (abs(s * 7 - round(s * 7)) < 0.24 && f > 0.4) { paint(-1, 6); swell(-0.02); }
      if (a > 0.72 || z < T + 0.05 * b) paint(-1, b > 0.5 ? 3 : 4);
    }
  }
  return dist();
}, { name: 'The rejuvenation ages of lost cities keycaps', step: 0.6, defaults: { pane: '#4c4238' } });

// --- Jelly Key: Confectionery Woods ----------------------------------------------------------------------------------------
// A tall clear block with a hill of icing in it. Sweets are heaped on the hill, an arch of rippled candy
// stands behind them, and the foot is poured in another flavor.

const CONFECTIONERY_SWEETS = [
  // x, y, radius, kind
  [-0.32, 0.17, 0.13, 5], [-0.5, 0.0, 0.11, 6], [-0.27, -0.2, 0.13, 7], [-0.48, -0.27, 0.12, 5], [0.34, 0.03, 0.12, 5], [0.0, -0.36, 0.11, 6], [-0.17, 0.33, 0.1, 7], [-0.25, -0.47, 0.11, 5], [0.5, -0.16, 0.09, 7], [0.18, 0.25, 0.1, 6], [-0.5, -0.5, 0.09, 7],
];
const CONFECTIONERY_SPILL = [[-0.66, -0.74, 0.96, 0.12, 5], [-0.42, -0.78, 0.86, 0.11, 6], [-0.8, -0.78, 0.72, 0.13, 5], [-0.56, -0.82, 0.62, 0.12, 7], [-0.3, -0.8, 0.7, 0.09, 5], [-0.78, -0.86, 0.46, 0.11, 6]];

model('f1e90d58', 'Jelly Key', 'Confectionery Woods series (2018/08/28)', 'body foot line hill arch sweet drop gem lolly swirl bean cane', { line: 'foot', arch: 'hill', drop: 'sweet', gem: 'sweet', swirl: 'sweet', bean: 'gem', cane: 'swirl' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.13, 0, 1.3), 0);
  if (dist() > 0.3) return dist() - 0.12;
  // Layers seen through the sides: the foot, a thin line, the hill, then clear resin.
  const a = abs(x) > abs(y) ? y + 3 : x, w = sin(a * 3.1 + 0.8);
  if (z < 1.2) {
    if (z < 0.98 + 0.12 * w + 0.07 * noise(a * 5, 1, 1, 4)) paint(-1, 3);
    if (z < 0.33 + 0.05 * w) paint(-1, 2);
    if (z < 0.24 + 0.05 * w) paint(-1, 1);
    if (y < -0.5 && x < 0) for (const [p, q, h, r, m] of CONFECTIONERY_SPILL) add(ball(x - p, y - q, z - h, r), m);
    return dist();
  }
  // The hilltop seen from above, with the arch curving round the back of it.
  if (hypot(x + 0.02, y + 0.04) < 0.66 + 0.06 * sin(atan2(y, x) * 5)) paint(-1, 3);
  const r = hypot(x - 0.04, y + 0.02), t = z - 1.3;
  if (r > 0.3 && y > 0.1) add(smax(max(abs(r - 0.54) - 0.17, 0.16 - y), t - 0.05 - 0.007 * sin(atan2(y, x) * 26), 0.04), 4);
  for (const [p, q, k, m] of CONFECTIONERY_SWEETS) add(egg(x - p, y - q, t - 0.01, k, k, 0.08), m);
  // A round lollipop with a swirl in it, a jelly bean, and two sticks of rock.
  const u = x - 0.04, v = y - 0.0, l = hypot(u, v);
  add(egg(u, v, t, 0.24, 0.24, 0.13), 8);
  if (material() === 8 && sin(atan2(v, u) * 3 + l * 22) > 0.1) paint(-1, 9);
  add(limb(x, y, t * 1.2, 0.2, -0.34, 0.03, 0.44, -0.4, 0.03, 0.1), 10);
  for (const [p, q, c, s] of [[-0.46, 0.4, 0.5, 0.86], [0.42, 0.22, 0.86, -0.5]]) {
    const i = (x - p) * c + (y - q) * s, j = (y - q) * c - (x - p) * s;
    add(box(i, j, t - 0.03, 0.15, 0.065, 0.06, 0.03), 8);
    if (material() === 8 && abs(i) < 0.18 && abs(j) < 0.1 && sin(i * 40) > 0) paint(-1, 11);
  }
  return dist();
}, { name: 'Confectionery Woods series', step: 0.7 });

// --- Jelly Key: Syrup & Shaved Ice ------------------------------------------------------------------------------------------
// Syrup poured over crushed ice: a sharp-edged clear key, dark swirls under the top, frosty grains round the foot.

// Soft clouds, 0 to 1, drawn out into wisps, with grain in them so that their edges fade.
const syrupCloud = (u, w, k) => {
  const p = 0.8 * u + 0.6 * w + 0.7 * noise(u * 1.9, w * 1.9, k, 5), q = 0.8 * w - 0.6 * u + 0.7 * noise(u * 1.9 + 7, w * 1.9, k, 8);
  return 0.5 * noise(p * 2.6, q * 3.6, k, 3) + 0.27 * noise(p * 5, q * 9, k, 4) + 0.23 * noise(u * 19, w * 19, k, 6);
};

model('63238b94', 'Jelly Key', 'Syrup & Shaved Ice series (2018/03/08)', 'body top ink glow ice frost', { top: 'body', ink: 'top', glow: 'body', frost: 'ice' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.045, 0.015, 1.14), 0);
  if (dist() > 0.1) return dist() - 0.03;
  if (z > 1.08) {
    // Dark, cloudy syrup.
    const n = syrupCloud(x, y, 1.5);
    paint(-1, n > 0.6 ? 3 : n < 0.43 ? 2 : 1);
    return dist();
  }
  const a = abs(x) > abs(y) ? y + (x > 0 ? 4 : 9) : x, n = noise(a * 2.4, z * 2.4, 1, 7), g = noise(a * 13, z * 13, 2, 4), f = syrupCloud(a, z * 0.8, 4.5);
  if (f + 0.7 * (z - 0.9) > 0.55) paint(-1, 1);
  // Ice at the foot, grain by grain, stained by the syrup higher up and palest along the bottom edge.
  const e = 0.4 + 0.5 * (n - 0.4) + 0.5 * (g - 0.5);
  if (z < e) { paint(-1, g > 1.05 - 1.5 * z || z > e - 0.07 ? 5 : 4); swell(0.02 * (g - 0.5)); }
  else if (z < e + 0.16 && g > 0.56) paint(-1, 5);
  return dist();
}, { name: 'Syrup & Shaved Ice series', step: 0.8 });

// --- Jelly Key: Dragons of Eden: the Descendants ------------------------------------------------------------------------------
// A dragon's egg, scaled like a pine cone, bursting out of a pool between leaning slabs of rock.
// The pool spills over at the front corner.

const DESCENDANTS_SLAB = [
  // x, y, top, turn, half length, half width
  [-0.52, 0.6, 1.26, 0.5, 0.27, 0.2], [0.02, 0.76, 1.12, -0.2, 0.24, 0.16], [0.46, 0.62, 1.2, -0.7, 0.32, 0.17], [0.7, 0.26, 1.08, -1.2, 0.34, 0.17], [-0.74, 0.12, 1.02, 1.3, 0.24, 0.17],
].map(([a, b, h, t, l, w]) => [a, b, h, cos(t), sin(t), l, w]);
const DESCENDANTS_DROPS = [[-0.42, 0.42, 1.32, 0.06], [-0.24, 0.52, 1.46, 0.075], [0.0, 0.54, 1.44, 0.06], [0.24, 0.46, 1.3, 0.055]];

model('4b4d1d98', 'Jelly Key', 'Dragons of Eden: the Descendants (2020/02/05)', 'body rock crack moss slab pool swirl egg gap splash drop fall', { slab: 'rock', swirl: 'pool', splash: 'pool', drop: 'splash', fall: 'pool' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.76, 0.16, 0, 1.24);
  if (e > 0.5) return e - 0.24;
  const px = x + 0.0, py = y + 0.02, r = hypot(px, py), a = atan2(py, px);
  // The spillway points at the front right corner.
  const c = (x - y) * 0.707, s = (x + y) * 0.707, way = c > 0 ? abs(s) : 9;
  // Rocks: a jagged rim, lower towards the front, hollowed out for the pool.
  const rim = z < 0.5 ? 0.9 : 0.88 + 0.16 * smooth(-0.5, 0.7, y) + 0.16 * (noise(a * 5, 1, 1, 6) - 0.5) + 0.1 * (noise(x * 7, y * 7, 1, 2) - 0.5);
  add(smax(e, (z - rim) * 0.8, 0.05), 1);
  carve(smax(r - 0.62 - 0.04 * sin(a * 6 + 1), 0.76 - z, 0.06), 0.05, 5);
  if (way < 0.4 && c > 0.4) carve(max(way - 0.14 - 0.02 * sin(z * 9), 0.7 - z, 0.4 - c), 0.05, 11);
  if (dist() < 0.06) {
    if (material() === 1) {
      // Upright blocks on the sides, split by dark cracks, moss in between.
      const u = abs(x) > abs(y) ? y + 5 : x, k = u * 3.8 + 0.3 * sin(z * 5 + u * 3), i = floor(k), f = min(k - i, 1 - k + i), h = noise(i * 3.3, 1.5, 1, 9), low = smooth(rim, rim - 0.14, z), cross = abs(z - 0.25 - 0.5 * h - 0.12 * (k - i)), t = noise(u * 7, z * 6, y * 3, 12);
      swell(low * (0.06 * smooth(0, 0.24, f) * smooth(0, 0.09, cross) + 0.05 * (h - 0.5) - 0.02));
      if (low > 0.2 && (f < 0.08 || cross < 0.025)) paint(-1, 2);
      else if (f < 0.24 && t > 0.44) paint(-1, h > 0.5 ? 3 : 0);
      if (t > 0.72) paint(-1, 3);
      if (way < 0.17 && c > 0.8) { paint(-1, 11); swell(-0.03); }
    } else if (z < 0.9) {
      const w = noise(x * 3, y * 3, 1, 4);
      if (material() === 5 && sin(r * 17 + a * 2 + 8 * w) > 0.3) paint(-1, 6);
    }
  }
  if (z > 0.6) {
    for (const [p, q, h, i, j, l, w] of DESCENDANTS_SLAB) {
      const u = (x - p) * i + (y - q) * j, v = (y - q) * i - (x - p) * j, d = box(u, v, z - h + 0.4 + 0.3 * v, l, w, 0.42, 0.05);
      if (d < 0.1) { const g = abs(sin(u * 19 + 3 * v)); add((d + 0.022 * (1 - g) + 0.02 * noise(x * 8, y * 8, z * 8, 3)) * 0.8, 4); if (material() === 4 && g < 0.2) paint(-1, 2); }
    }
    // The splash: a ragged crown of petals, high behind the egg and low in front of it.
    const E = hypot(x + 0.06, y - 0.16), A = atan2(y - 0.16, x + 0.06), R = E - 0.4 - 0.16 * (z - 0.76), tall = 0.95 + 0.1 * sin(A) + 0.1 * sin(A * 5 + 0.6) + 0.05 * sin(A * 11);
    if (abs(R) < 0.2) add(smax(abs(R) - 0.045, z - tall, 0.05) * 0.7, 9);
    // The egg leans back a little.
    const X = x + 0.08 + 0.14 * (z - 1.0), Y = y - 0.18 - 0.2 * (z - 1.0), Z = z - 1.06, g = egg(X, Y, Z, 0.27, 0.27, 0.42);
    if (g < 0.1) {
      const b = atan2(Y, X), t = Z * 6.2 + 0.3, o = floor(t), m = (b * 8) / (2 * PI) + (o & 1) * 0.5, q = 2 * abs(m - floor(m) - 0.5), up = t - o, lip = up - 0.35 - 0.6 * (1 - q);
      add((g - (lip > 0 ? 0.005 : 0.05 + 0.05 * lip)) * 0.8, lip > 0 ? 8 : 7);
    } else add(g, 7);
    for (const [p, q, h, k] of DESCENDANTS_DROPS) { add(ball(x - p, y - q, z - h, k), 10); add(limb(x, y, z, p, q, h, p * 0.9, q * 0.8, 1.0, 0.028), 10); }
  }
  return max(dist(), -z);
}, { name: 'Dragons of Eden: the Descendants', step: 0.55 });

// --- Jelly Key: Sphincter Cell Master -------------------------------------------------------------------------------------------
// A shaggy brute with three goggles strapped to its head, a pointed nose, and thick lips round a mouth full of odd teeth.

const SPHINCTER_TEETH = [[-0.64, -0.22, 0.12, 0.09], [-0.38, -0.25, 0.13, 0.11], [-0.35, -0.47, 0.12, 0.1], [-0.61, -0.45, 0.13, 0.11], [0.2, -0.4, 0.17, 0.13], [0.21, -0.22, 0.1, 0.1], [0.43, -0.14, 0.12, 0.1], [0.45, -0.4, 0.07, 0.12]];
const SPHINCTER_CUPS = [[-0.56, 0.12, 0.35, -0.12, -0.2], [0.56, 0.12, 0.35, 0.12, -0.2], [0, 0.74, 0.3, 0, 0.1]];

model('654712c7', 'Jelly Key', 'Sphincter Cell Master (2018/09/09)', 'body lip gum tooth gold nose cup lens strap dot buckle ear', { gold: 'tooth', nose: 'ear', dot: 'cup', bolt: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The head: square at the foot, a long face sloping back to the goggles.
  add(smax(cap(x, y, z, 0.84, 0.22, 0, 1.08), n - 0.52 - 0.06 * smooth(0.7, 0, ax), 0.16), 0);
  if (dist() < 0.12 && z < 1.02) {
    // Long hair combed down and away from the nose, ragged at the hem.
    const front = n > 0.3 || (y < 0 && -y > ax), u = front ? x * (1 + 0.25 * v) : y, h = noise(u * 15, (front ? v : z) * 2.2, front ? 1 : 5, 3);
    swell(0.13 * (h - 0.45) + 0.05 * smooth(0.45, 0, z));
    carve(max(z - 0.02 - 0.1 * noise(u * 11, 3, front ? 1 : 5, 8), -0.2 - z), 0.02, 0);
  }
  if (n > 0) {
    // Mouth: two round ends and a narrower middle that arches under the nose.
    const m = smin(disc(ax - 0.48, v + 0.33, 0.33, 0.31), rect(x, v + 0.36, 0.42, 0.16), 0.12);
    if (m < 0.3) {
      carve(max(m, 0.4 - n), 0.03, 2);
      add(hypot(m, n - 0.53) - 0.085, 1);
      for (const [p, q, a, b] of SPHINCTER_TEETH) add(box(x - p, v - q, n - 0.49, a, b, 0.09, 0.06), 3);
      add(box(x - 0.64, v + 0.32, n - 0.5, 0.11, 0.16, 0.1, 0.07), 4);
    }
    add(limb(x, v, n, 0, 0.02, 0.62, 0, -0.17, 0.66, 0.13, 0.05), 5);
  }
  // Ears stick out behind the strap.
  if (ax > 0.6 && y > 0.2) {
    add(egg(ax - 0.95, y - 0.66, z - 0.98, 0.2, 0.12, 0.28), 11);
    carve(egg(ax - 0.98, y - 0.53, z - 1.0, 0.12, 0.09, 0.18), 0.03, 11);
  }
  // Strap: a plate under the goggles, a band with holes in it down each side, held by a buckle.
  const plate = smin(rect(x, y - 0.08, 0.86, 0.24, 0.1), disc(x, y - 0.45, 0.34, 0.5), 0.12);
  add(smax(plate, abs(z - 1.05) - 0.1, 0.05), 8);
  if (ax > 0.6 && z < 1.1) {
    const side = cap(x, y, z, 0.84, 0.22, 0, 1.08), w = y - 0.02;
    add(smax(max(side - 0.075, -0.1 - side), abs(w) - 0.19, 0.04), 8);
    if (material() === 8 && z < 0.72 && hypot(abs(w) - 0.09, every(z - 0.36, 4, 0.17)) < 0.048) paint(-1, 9);
    add(smax(max(side - 0.12, -0.05 - side), abs(max(abs(w) - 0.2, abs(z - 0.84) - 0.07)) - 0.045, 0.03), 10);
  }
  add(hypot(hypot(x, y - 0.36) - 0.1, z - 1.2) - 0.055, 10);
  paint(max(hypot(x, y - 0.36) - 0.07, z - 1.24, 1.1 - z), 2);
  // Goggles: fat rubber cups with something glittering in the bottom.
  for (const [p, q, R, i, j] of SPHINCTER_CUPS) {
    const h = z - 1.22, a = x - p - i * h, b = y - q - j * h, r = hypot(a, b);
    if (r > R + 0.3) continue;
    add(smax(r - R - 0.12 * h, abs(h) - 0.25, 0.09) * 0.95, 6);
    carve(smax(r - R + 0.1, 0.12 - h, 0.03), 0.03, 6);
    paint(max(r - R + 0.085, 0.05 - h, h - 0.155), 7);
  }
  return max(dist(), -z);
}, { name: 'Sphincter Cell Master', step: 0.65, defaults: { gum: '#3a2226', tooth: '#f4f2ee', buckle: '#b8bac0' } });

// --- Jelly Key: Flag series, Stars and Stripes ------------------------------------------------------------------------------------
// Five stars on a blue key, and a striped cloth draped over the front of it that falls in folds to a wavy hem.

const FLAG_STAR = Array.from({ length: 20 }, (_, i) => { const k = i >> 1, a = PI / 2 + (k * PI) / 5, r = k & 1 ? 0.066 : 0.15; return (i & 1 ? sin(a) : cos(a)) * r; });

model('6957a005', 'Jelly Key', 'Flag series – USA Flag – Stars and Stripes (2024/07/30)', 'body star red white', { white: 'star' }, (x, y, z) => {
  begin();
  const ax = abs(x), e = cap(x, y, z, 0.74, 0.12, 0, 1.12);
  add(e, 0);
  if (e > 0.4) return e - 0.2;
  // Stars: two behind three.
  if (z > 1.0 && y > 0.05) {
    const row = y > 0.33, p = row ? ax - 0.22 : every(x, 3, 0.44), q = y - (row ? 0.5 : 0.2), d = poly(p, q, FLAG_STAR);
    add(smax(d, z - 1.17 - 0.12 * max(0, 0.1 - hypot(p, q)), 0.03), 1);
  }
  // The cloth: a runs round the key, so that the folds go on past the corners.
  const front = -y > ax, a = front ? x : (x > 0 ? 1 : -1) * (2 + y), fall = clamp(1.12 - z), g = a * 9.5 + 1.3 * sin(a * 2.3), fold = (0.5 + 0.5 * sin(g + 0.6 * z)) ** 1.5;
  const over = e - 0.045 - 0.015 * fold - 0.13 * fall * fold, edge = y + 0.08 + 0.02 * sin(x * 9) + 0.06 * fall * sin(z * 5);
  const hem = 0.07 + 0.05 * sin(a * 6 + 1) + 0.04 * sin(a * 13);
  add(smax(smax(over, edge, 0.04), hem - z, 0.03) * 0.75, 3);
  if (material() === 3) {
    const s = -0.06 - y + 1.12 - z + 0.07 * sin(g) * (0.2 + fall) + 0.02 * sin(a * 4), k = s / 0.165;
    if (!(floor(k) & 1)) paint(-1, 2);
  }
  return max(dist(), -z);
}, { name: 'Flag series: USA Flag: Stars and Stripes', step: 0.65 });

// --- Jelly Key: Mediterranean Beach Resort ----------------------------------------------------------------------------------------------
// A whitewashed two story house with grass on both roofs. Door and window in front, stairs up the side to the upper floor.

// The one-storey houses: a single box with a lawn for a roof, two rows of windows in front and the stairs outside on the right.
const resortOnestory = (x, y, z) => {
  begin();
  const t = clamp(z / 1.22), w = 1 - 0.27 * t, side = rect(x, y - 0.03 * t, w, w, 0.13) * 0.96;
  if (side > 0.4) return side - 0.1;
  add(smax(smax(side, z - 1.22, 0.05), -z, 0.04), 0);
  if (dist() < 0.05) {
    if (z > 1.17) paint(-1, 3);
    else if (noise(x * 3 + 3, y * 3, z * 3, 5) + 0.3 * noise(x * 9, y * 9, z * 9, 2) > 0.86) paint(-1, 1);
  }
  if (y < -0.6 && x < 0.7) carve(max(min(rect(x + 0.42, z - 0.34, 0.14, 0.2, 0.03), rect(x - 0.12, z - 0.34, 0.14, 0.2, 0.03), rect(x + 0.38, z - 0.8, 0.12, 0.13, 0.03), rect(x - 0.1, z - 0.8, 0.12, 0.13, 0.03)), -0.13 - side), 0.02, 2);
  if (x > 0.4) {
    // Steps climb towards the back; the wall is cut away above them.
    const i = floor((y + 0.7) / 0.15), h = clamp(0.06 + 0.1 * i, 0, 1.0);
    carve(max(0.8 - 0.1 * t - x, h - z, -0.72 - y, z - 1.06), 0.02);
    if (x > 0.72 && z < h - 0.01 && z > h - 0.055 && material() < 2) paint(-1, 2);
    carve(max(min(rect(y + 0.42, z - 0.62, 0.09, 0.1, 0.02), rect(y + 0.12, z - 0.86, 0.09, 0.1, 0.02), rect(y + 0.66, z - 0.3, 0.07, 0.09, 0.02)), 0.6 - x), 0.02, 2);
  }
  if (z > 1.0) {
    const h = noise(x * 21, y * 21, z * 9, 3), g = noise(x * 15, y * 15, z * 6, 7);
    add(smax(rect(x, y - 0.03, 0.61, 0.61, 0.07), max(z - 1.23, 1.1 - z), 0.02) * 0.8 - 0.06 * h + 0.01, h > 0.66 ? 5 : g < 0.4 ? 6 : 4);
  }
  return dist();
};

model('9a29be69', 'Jelly Key', 'Mediterranean Beach Resort (2017/07/29)', 'body vein recess rim grass leaf moss', { vein: 'body', recess: 'vein', rim: 'body' }, (x, y, z) => {
  begin();
  const t = clamp(z / 1.45), w = 1 - 0.25 * t, Y = y - 0.03 * t, side = rect(x, Y, w, w, 0.15) * 0.96;
  if (side > 0.4) return side - 0.1;
  // Two boxes, one behind and above the other.
  const wall = y - 0.14 - 0.06 * (z - 0.95), roof = min(z - 0.95, max(z - 1.45, -wall));
  add(smax(smax(side, roof, 0.05), -z, 0.04), 0);
  if (dist() < 0.05) {
    if (abs(roof) < 0.06 && side > -0.09) paint(-1, 3);
    if (x > 0.3 && noise(x * 3 + 3, y * 3, z * 3, 5) + 0.3 * noise(x * 9, y * 9, z * 9, 2) > 0.8) paint(-1, 1);
  }
  // Stairs on the right: the wall behind them is set back, with two openings on the upper floor.
  if (x > 0.4 && y > -0.8) {
    const i = floor((y + 0.76) / 0.17), step = y > 0.43 ? 0.8 : 0.1 + 0.1 * i;
    carve(max(0.68 - x, step - z, -0.76 - y), 0.02);
    if (material() < 2 && x > 0.68 && z < step - 0.02 && z > step - 0.06 && y < 0.5) paint(-1, 2);
    const q = min(rect(y - 0.36, z - 1.14, 0.085, 0.16, 0.03), rect(y - 0.62, z - 1.14, 0.075, 0.16, 0.03));
    carve(max(q, 0.56 - x), 0.02, 2);
  }
  if (y < 0.3) {
    // Door, window with a bar down it, and a doorway behind the grass.
    if (y < -0.6) {
      const door = rect(x + 0.44, z - 0.26, 0.15, 0.36, 0.03), pane = rect(x - 0.26, z - 0.42, 0.15, 0.23, 0.02), d = min(door, pane);
      carve(max(d, -0.12 - side), 0.02, 2);
      if (d < 0) add(max(min(rect(x + 0.44, z - 0.22, 0.09, 0.28, 0.01), abs(x - 0.26) - 0.03), -0.2 - side, side + 0.08), 1);
    }
    carve(max(rect(x + 0.05, z - 1.13, 0.14, 0.17, 0.02), wall - 0.08, 0.9 - z), 0.02, 2);
  }
  // Grass, clipped flat but shaggy, inside a low parapet.
  if (z > 0.88) {
    const h = noise(x * 21, y * 21, z * 9, 3), g = noise(x * 15, y * 15, z * 6, 7), low = max(rect(x + 0.09, y + 0.32, 0.66, 0.4, 0.07), z - 0.97), high = max(rect(x + 0.03, y - 0.47, 0.6, 0.22, 0.06), z - 1.47);
    add(smax(min(low, high), 0.86 - z, 0.02) * 0.8 - 0.05 * h + 0.01, h > 0.66 ? 5 : g < 0.4 ? 6 : 4);
  }
  return dist();
}, { name: 'Mediterranean Beach Resort', step: 0.6, shapes: {
  onestory: { map: resortOnestory, step: 0.45, of: (name) => name.endsWith('One Story House') },
} });

// --- Jelly Key: Asteroid Mining -----------------------------------------------------------------------------------------------------------
// A tall clear key whose top is left as it broke: a rough field of sharp facets that flash white.

const asteroidPoint = (i, j) => clamp((noise(i * 5.31 + 0.5, j * 7.17 + 0.5, 3.5, 21) - 0.5) * 2 + 0.5);
const asteroidField = (u, w) => {
  const i = floor(u), j = floor(w), p = u - i, q = w - j, b = asteroidPoint(i + 1, j), c = asteroidPoint(i, j + 1);
  if (p + q < 1) { const a = asteroidPoint(i, j); return a + p * (b - a) + q * (c - a); }
  const d = asteroidPoint(i + 1, j + 1); return d + (1 - p) * (c - d) + (1 - q) * (b - d);
};

model('b0c7e696', 'Jelly Key', 'Asteroid Mining (2017/03/28)', 'body foot shine crystal glint fleck spark', { foot: 'body', shine: 'body', crystal: 'body', glint: 'crystal', fleck: 'body', spark: 'fleck' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.58, 0.05, 0, 1.5);
  if (z > 0.75) {
    const u = 4.7 * (x * 0.92 + y * 0.38) + 0.5 * sin(y * 4), w = 4.7 * (y * 0.92 - x * 0.38) + 0.5 * sin(x * 5), h = asteroidField(u, w), top = 1.02 + 0.13 * smooth(0.5, -0.2, hypot(x + 0.1, y - 0.25)) + 0.22 * (h - 0.4);
    add(smax(e, (z - top) * 0.7, 0.02), 0);
    if (z > top - 0.05) {
      const k = noise(floor(u) * 3.7 + (u - floor(u) + w - floor(w) < 1 ? 0.3 : 1.9), floor(w) * 5.3, 1.5, 4);
      paint(-1, k > 0.55 ? 4 : 3);
      return dist();
    }
  } else add(e, 0);
  if (dist() < 0.05) {
    // The skirt shows through as a brighter line, and slips of film hang in the resin.
    const a = abs(x) > abs(y) ? y + 4 : x, l = 0.46 - 0.03 * sin(a * 2);
    if (z < l) paint(-1, 1); else if (z < l + 0.045) paint(-1, 2);
    const i = floor(a * 7 + z * 3), j = floor(z * 8 - a * 2), f = noise(i * 3.1, j * 4.7, 1, 13);
    if (z < 0.95 && noise(a * 2, z * 2, 1, 8) > 0.38 && f > 0.57) paint(-1, f > 0.72 ? 6 : 5);
  }
  return dist();
}, { name: 'Asteroid Mining', step: 0.7 });

// --- Jelly Key: Fusion ------------------------------------------------------------------------------------------------------------------------
// Half pine, half resin: broken wood with strong upright grain, and clear resin full of white smoke poured over the ragged edge.

model('687343df', 'Jelly Key', 'Fusion series (2018/03/02)', 'body deep smoke wood grain bark', { deep: 'body', smoke: 'body', bark: 'grain' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.79, 0.075, 0, 1.16), 0);
  if (dist() > 0.08) return dist() - 0.02;
  const side = abs(x) > abs(y), a = side ? y + (x > 0 ? 2 : 7) : x;
  // Where the wood ends: lowest at the front right corner, climbing towards the back.
  const edge = (side && x > 0 ? 0.47 + 0.17 * (y + 1) : 0.59 - 0.06 * x) + 0.12 * (noise(a * 4, 1, 1, 5) - 0.5) + 0.07 * (noise(a * 13, 2, 1, 6) - 0.5);
  if (z < edge) {
    const g = a * (side ? 6.5 : 5.2) + 0.5 * z + 1.2 * noise(a * 1.6, z * 0.7, 1, 3), f = g - floor(g), wide = 0.2 + 0.22 * noise(floor(g) * 3.3, 1.5, 1, 4);
    paint(-1, z > edge - 0.035 ? 5 : f < wide ? 4 : 3);
    return dist();
  }
  const [u, w] = z > 1.08 ? [x, y] : side ? [x > 0 ? 1.8 - z : z - 1.8, y] : [x, y > 0 ? 1.8 - z : z - 1.8];
  const n = syrupCloud(u, w, 2.5), low = z < 1.0 ? 0.3 * smooth(edge + 0.26, edge, z) : 0;
  if (n + low > 0.555) paint(-1, 2); else if (n < 0.44) paint(-1, 1);
  return dist();
}, { name: 'Fusion series', step: 0.8 });

// --- PrimeCaps: Klacken v2 -----------------------------------------------------------------------------------------------
// An octopus sitting on a plain block: a smooth sack of a head that hangs back, ringed eyes on two bumps,
// one arm curled up like a horn at the front and one rolled up along each side.

const KLACKEN2_FRONT = [-0.1, -0.62, 0.86, 0.2, 0.06, -0.86, 0.7, 0.18, 0.36, -0.98, 0.62, 0.15, 0.6, -0.86, 0.72, 0.125, 0.6, -0.68, 0.94, 0.1, 0.44, -0.66, 1.0, 0.075];
const KLACKEN2_LEFT = [-0.16, -0.72, 0.84, 0.17, -0.44, -0.86, 0.66, 0.15, -0.8, -0.72, 0.62, 0.13, -1.0, -0.38, 0.7, 0.12, -0.98, -0.12, 0.88, 0.1, -0.86, -0.18, 1.02, 0.075];
const KLACKEN2_SIDE = [0.4, -0.3, 0.96, 0.19, 0.72, -0.44, 0.76, 0.16, 0.95, -0.16, 0.66, 0.15, 1.0, 0.22, 0.74, 0.14, 0.92, 0.42, 0.96, 0.12, 0.8, 0.2, 1.06, 0.1, 0.8, 0.06, 0.96, 0.075];
const KLACKEN2_BACK = [-0.5, 0.1, 0.8, 0.16, -0.84, 0.3, 0.66, 0.15, -0.86, 0.68, 0.64, 0.13, -0.5, 0.88, 0.62, 0.12, 0.3, 0.9, 0.62, 0.12, 0.74, 0.76, 0.64, 0.14];
const klackenDots = (p, dx, dy, dz, gap) => { const o = []; for (let i = 0; i < p.length; i += 3) { if (i + 5 >= p.length) break; const a = [p[i] + dx, p[i + 1] + dy, p[i + 2] + dz], b = [p[i + 3] + dx, p[i + 4] + dy, p[i + 5] + dz], n = max(1, round(hypot(b[0] - a[0], b[1] - a[1], b[2] - a[2]) / gap)); for (let k = 0; k < n; k++) for (let c = 0; c < 3; c++) o.push(lerp(a[c], b[c], k / n)); } return o; };
/** Melts an arm in, but only works it out close to the ball (cx, cy, cz, R) that holds it. */
const klackenArm = (x, y, z, p, cx, cy, cz, R, m = 0) => { if (ball(x - cx, y - cy, z - cz, R) < dist() + 0.05) melt(tube(x, y, z, p), 0.05, m); };
const klackenBalls = (x, y, z, l, r) => { let d = 9; for (let i = 0; i < l.length; i += 3) d = min(d, ball(x - l[i], y - l[i + 1], z - l[i + 2], r)); return d; };
const KLACKEN2_CUPS = klackenDots([0.8, -0.52, 0.72, 1.06, -0.2, 0.6, 1.12, 0.2, 0.66, 1.04, 0.44, 0.88], 0, 0, 0, 0.13).concat(klackenDots([-0.3, -0.96, 0.6, -0.56, -0.96, 0.56, -0.9, -0.78, 0.56, -1.1, -0.42, 0.62], 0, 0, 0, 0.13));
const KLACKEN2_SPOTS = [[0.34, 0.2, 1.6, 0.13], [0.5, 0.56, 1.42, 0.14], [-0.1, 0.36, 1.68, 0.13], [-0.5, 0.36, 1.46, 0.14], [0.08, 0.8, 1.44, 0.13], [-0.12, -0.78, 1.0, 0.12], [0.34, -1.06, 0.62, 0.13], [-0.78, -0.82, 0.72, 0.12], [0.84, -0.3, 0.86, 0.12], [0.94, 0.36, 1.06, 0.13], [-0.98, -0.1, 0.98, 0.12]];

model('9e93e77c', 'PrimeCaps', 'Klacken v2', 'body base eye pupil spot cup', { base: 'body', eye: 'body', pupil: 'body', spot: 'body', cup: 'spot' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.06, 0, 0.6), 1);
  if (dist() > 1.3) return dist() - 1.15;
  if (z > 0.3) {
    add(smax(egg(x, y, z - 0.66, 0.86, 0.86, 0.24), 0.5 - z, 0.06), 0);
    // The head: a sack behind, a short trunk running down between the eyes.
    melt(egg(x, y - 0.26, z - 1.2, 0.62, 0.72, 0.5), 0.06, 0);
    melt(limb(x, y, z, 0, -0.22, 1.24, 0, -0.62, 0.86, 0.42, 0.26), 0.12, 0);
    klackenArm(x, y, z, KLACKEN2_LEFT, -0.58, -0.45, 0.82, 0.66);
    klackenArm(x, y, z, KLACKEN2_SIDE, 0.7, -0.02, 0.86, 0.68);
    klackenArm(x, y, z, KLACKEN2_FRONT, 0.24, -0.78, 0.8, 0.56);
    if (y > -0.2) melt(tube(x, y, z, KLACKEN2_BACK), 0.05, 0);
    if (dist() < 0.16) add(klackenBalls(x, y, z, KLACKEN2_CUPS, 0.062), 5);
    // Eyes on bumps, each a disc inside a ring.
    const f = ball(ax - 0.38, y + 0.38, z - 1.34, 0.27), r = hypot(ax - 0.48, y + 0.56, z - 1.5);
    melt(f, 0.08, 0);
    if (r < 0.35) {
      melt(max(abs(r - 0.2) - 0.035, f - 0.05), 0.02, 0);
      add(max(r - 0.17, f - 0.02), 2);
      if (material() === 2) paint(abs(r - 0.085) - 0.028, 3);
    }
    if (dist() < 0.05 && material() === 0) for (const [a, b, c, r] of KLACKEN2_SPOTS) { let s = ball(x - a, y - b, z - c, r); if (s < 0.03) { s += 0.05 * (noise(x * 9, y * 9, z * 9, 4) - 0.5); if (s < 0) { paint(-1, 4); swell(s > -0.05 ? 0.014 : 0); break; } } }
  }
  return dist();
}, { step: 0.6 });

// --- PrimeCaps: Nobo -----------------------------------------------------------------------------------------------------
// An old pilot: a weathered face with a big moustache in a riveted helmet, one long goggle glass on the left, a round
// lamp on the right, headphones, and a double band under the chin.

const NOBO_GLASS = [-0.8, 0.5, -0.74, 0.8, -0.42, 0.97, -0.12, 0.96, -0.16, 0.76, -0.54, 0.5];

model('243a34ee', 'PrimeCaps', 'Nobo', 'body helmet glass rim lamp lens gear phone skin brow eye stache lip band hose collar', { helmet: 'body', lamp: 'rim', gear: 'phone', band: 'phone', collar: 'helmet', brow: 'stache', hose: 'body', lip: 'skin', lens: 'glass' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, u = x - 0.06, au = abs(u), ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.36, 0.11, 0.14), 0);
  if (dist() > 0.6) return dist() - 0.42;
  paint(0.3 - v, 1);
  if (n > -0.35) {
    // The face sits back in the opening of the helmet.
    add(egg(u, v + 0.1, n - 0.02, 0.82, 0.88, 0.44), 8);
    const open = disc(u, v + 0.12, 0.78, 0.72 - 0.06 * u);
    if (v > -0.35) add(smax(smax(rect(x, v - 0.36, 0.94, 0.62, 0.2), n - 0.4 + 0.08 * ax, 0.1), max(-open, -0.3 - n), 0.04), 1);
  }
  if (n > -0.1) {
    // Headphones, ribbed discs at cheek height.
    const p = egg(ax - 0.95, v + 0.06, n - 0.16, 0.17, 0.27, 0.26);
    if (p < 0.3) { add(p + 0.02 * (p < 0.06 ? abs(sin(v * 26)) : 0), 7); melt(hypot(disc(ax - 0.93, v + 0.06, 0.13, 0.24), n - 0.29) - 0.03, 0.02, 7); }
    // Neck: a ribbed hose on the left, a flap in the middle, the chin band above them.
    add(egg(u - 0.02, v + 0.92, n - 0.12, 0.62, 0.18, 0.2), 15);
    const h = tube(x, v, n, [-0.86, -0.4, 0.2, 0.12, -0.74, -0.7, 0.26, 0.12, -0.46, -0.92, 0.28, 0.11]);
    add(h - (h < 0.05 ? 0.02 * sin((v - x) * 36) : 0), 14);
    add(tube(u, v, n, [-0.88, -0.32, 0.24, 0.06, -0.58, -0.62, 0.38, 0.06, 0, -0.75, 0.46, 0.06, 0.58, -0.62, 0.38, 0.06, 0.86, -0.34, 0.24, 0.06]), 13);
    add(tube(u, v, n, [-0.9, -0.45, 0.18, 0.055, -0.6, -0.74, 0.32, 0.055, 0, -0.87, 0.4, 0.055, 0.6, -0.74, 0.32, 0.055, 0.88, -0.46, 0.18, 0.055]), 13);
  }
  if (n > 0.05 && dist() < 0.45) {
    if (v > 0.35) {
      // Rolled hem of the helmet, the long glass, the round lamp and the barrel beside it.
      const g = poly(x, v, NOBO_GLASS);
      add(smax(g - 0.05, abs(n - 0.36) - 0.09, 0.05), 3);
      add(smax(g + 0.02, abs(n - 0.38) - 0.1, 0.08), 2);
      const l = limb(x, v, n, 0.62, 0.72, 0.34, 0.88, 0.56, 0.24, 0.13);
      add(l - (l < 0.05 ? 0.02 * sin(x * 38) : 0), 6);
      const r = hypot(x - 0.36, v - 0.78);
      add(smax(r - 0.22, n - 0.5, 0.04), 4);
      add(hypot(r - 0.18, n - 0.5) - 0.05, 4);
      add(egg(x - 0.36, v - 0.78, n - 0.48, 0.115, 0.115, 0.08), 5);
      const k = hypot(x + 0.86, v - 0.72);
      add(smax(k - 0.17 + 0.02 * sin(atan2(v - 0.72, x + 0.86) * 12), n - 0.34, 0.05), 6);
      for (const [a, b] of [[-0.02, 0.84], [-0.02, 0.68], [-0.7, 0.34], [-0.5, 0.42]]) melt(ball(x - a, v - b, n - 0.39 + 0.08 * ax, 0.04), 0.02, 1);
    }
    if (v < 0.62 && au < 0.85) {
      const a = au / 1.2, b = (v + 0.02) / 1.2, h = (n - 0.34) / 1.2 + 0.34;
      // Brow, sunken eyes, cheeks and the folds beside a long nose.
      melt(1.2 * limb(a, b, h, 0.06, 0.36, 0.42, 0.44, 0.36, 0.34, 0.07), 0.08, 8);
      carve(1.2 * egg(a - 0.25, b - 0.24, h - 0.52, 0.17, 0.085, 0.16), 0.05, 8);
      melt(1.2 * egg(a - 0.4, b - 0.02, h - 0.32, 0.18, 0.14, 0.12), 0.08, 8);
      add(1.2 * egg(a - 0.25, b - 0.235, h - 0.33, 0.115, 0.055, 0.07), 10);
      melt(1.2 * limb(a, b, h, 0.13, 0.16, 0.42, 0.4, 0.14, 0.34, 0.035), 0.04, 8);
      add(1.2 * tube(a, b, h, [0.09, 0.35, 0.49, 0.05, 0.24, 0.41, 0.46, 0.065, 0.46, 0.32, 0.36, 0.045]), 9);
      melt(1.2 * tube(u / 1.2, b, h, [0, 0.36, 0.44, 0.055, 0, 0.12, 0.54, 0.075, 0, -0.04, 0.6, 0.105]), 0.05, 8);
      melt(1.2 * egg(a - 0.11, b + 0.05, h - 0.5, 0.065, 0.07, 0.09), 0.03, 8);
      carve(1.2 * tube(a, b, h, [0.2, 0.0, 0.5, 0.015, 0.36, -0.14, 0.46, 0.02, 0.46, -0.34, 0.4, 0.015]), 0.06, 8);
      // Moustache and the mouth under it.
      add(1.2 * egg(u / 1.2, b + 0.42, h - 0.41, 0.24, 0.07, 0.08), 12);
      const m = 1.2 * tube(a, b, h, [0, -0.2, 0.52, 0.085, 0.2, -0.24, 0.52, 0.105, 0.42, -0.36, 0.41, 0.055]);
      add(m - (m < 0.05 ? 0.016 * sin(a * 44 + b * 24) : 0), 11);
    }
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#1a1618' } });

// --- PrimeCaps: Prime Cruisers -------------------------------------------------------------------------------------------
// An old American car in a low clear block with crisp edges: breakfast on the hood, two round lamps,
// a chrome bumper right across the front and a chrome flash along each side.

model('a4fbd949', 'PrimeCaps', 'Prime Cruisers', 'body nose chrome slot lamp side glass', { side: 'body', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), front = -y > ax - 0.02 + 0.04;
  begin();
  add(cap(x, y, z, 0.68, 0.0, 0, 0.94), 0);
  if (dist() > 0.12) return dist() - 0.04;
  const t = z / 0.94, wide = 1 - 0.32 * t;
  if (z < 0.92 && front) {
    // Bumper: a chrome tray with a long rounded slot in it and a row of teeth in the slot.
    const s = rect(x, z - 0.27, 0.68, 0.1, 0.1);
    if (z < 0.5 - 0.03 * ax) {
      paint(-1, 2);
      swell(0.03);
      if (s < 0.06 && s > 0) swell(0.02);
      if (s < 0) { swell(-0.03); paint(-1, 3); if (abs(z - 0.27) < 0.035 || abs(every(x, 9, 0.15)) < 0.03) { paint(-1, 2); swell(0.03); } }
    } else {
      const r = hypot(ax - 0.52, z - 0.68);
      paint(-1, 1);
      if (r < 0.16) { swell(0.02); paint(r - 0.12, 4); }
    }
  } else if (z < 0.92 && ax > abs(y)) {
    // The flash: broad and ribbed at the back, down to a point at the front bumper.
    const q = (y + 0.9) / 1.5, mid = 0.24 + 0.36 * clamp(q), half = 0.02 + 0.13 * clamp(q) ** 1.6;
    if (abs(z - mid) < half && q > 0) { paint(-1, abs(z - mid) < 0.02 && q > 0.45 ? 3 : 2); swell(0.02); }
    else if (z < mid) paint(-1, 5);
  } else if (z < 0.92) paint(-1, z < 0.4 ? 2 : 0);
  if (z > 0.9) {
    if (y > 0.56 && ax < 0.52) { paint(-1, abs(sin(x * 26)) > 0.35 ? 2 : 3); }
    if (rect(x, y - 0.04, 0.63, 0.63, 0.02) > 0) paint(-1, 6);
  }
  if (abs(abs(x) - abs(y - 0.04 * t)) < 0.03 && ax > wide - 0.05) paint(-1, 6);
  return dist();
}, { step: 0.7, defaults: { chrome: { c: '#d8dce2', flake: '#ffffff', density: 0.05 }, slot: '#8c909a', glass: { c: '#f0f3f5', clear: 0.5 } } });

// --- PrimeCaps: Xenotype -------------------------------------------------------------------------------------------------
// A skull under a long glossy dome, two tall slots for eyes, rising out of a collar over a grinning jaw. Hands held up at
// the front corners, armored shoulders behind them, stubby pipes at the back.

const xenotypeHand = (ax, y, z) => {
  const p = ax - 0.76, w = (y + 0.82) * 0.28 + (z - 0.56) * 0.96, f = (z - 0.56) * 0.28 - (y + 0.82) * 0.96;
  let d = smin(egg(p, w - 0.02, f, 0.18, 0.21, 0.1), limb(p, w, f, 0, -0.1, -0.04, 0.02, -0.5, -0.12, 0.13, 0.17), 0.06);
  d = smin(d, limb(p, w, f, -0.13, 0.12, 0, -0.17, 0.42, 0.04, 0.056, 0.05), 0.04);
  d = smin(d, limb(p, w, f, -0.03, 0.16, 0, -0.04, 0.54, 0.02, 0.058, 0.052), 0.04);
  d = smin(d, limb(p, w, f, 0.07, 0.15, 0, 0.09, 0.5, 0.02, 0.056, 0.05), 0.04);
  d = smin(d, limb(p, w, f, 0.15, 0.08, 0, 0.2, 0.36, 0.05, 0.05, 0.046), 0.04);
  return smin(d, limb(p, w, f, -0.12, -0.08, 0.06, -0.27, 0.16, 0.12, 0.062, 0.052), 0.04);
};

model('e9d0b15f', 'PrimeCaps', 'Xenotype', 'body dome slot collar tooth mouth hand pad pipe', { collar: 'body', hand: 'body', pad: 'body', pipe: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.12, 0, 0.55), 0);
  if (dist() > 1.3) return dist() - 1.15;
  // Jaw, sloping forward so that the teeth show, open between two rows.
  if (y < -0.3) {
    melt(egg(x, y + 0.7, z - 0.32, 0.5, 0.42, 0.42), 0.08, 0);
    const a = (y + 0.94) * 0.64 + (z - 0.42) * 0.77, b = (z - 0.42) * 0.64 - (y + 0.94) * 0.77;
    carve(max(rect(x, a, 0.37, 0.24, 0.14), -0.08 - b), 0.03, 5);
    add(egg(every(x, 4, 0.16), a - 0.13, b - 0.02 + 0.3 * x * x, 0.062, 0.125, 0.09), 4);
    add(egg(every(x, 4, 0.15), a + 0.15, b - 0.02 + 0.3 * x * x, 0.056, 0.1, 0.08), 4);
  }
  // Shoulders: round armor with a brow and a slit, slabs under them, pipes behind.
  const p = egg(ax - 0.82, y - 0.1, z - 0.78, 0.28, 0.36, 0.34);
  if (p < dist() + 0.1) {
    add(p, 7);
    carve(limb(ax, y, z, 0.86, -0.2, 1.0, 1.1, 0.12, 0.9, 0.05), 0.04, 7);
    carve(limb(ax, y, z, 0.6, 0.12, 1.12, 1.08, 0.3, 0.92, 0.035), 0.04, 7);
    melt(limb(ax, y, z, 0.74, -0.14, 1.06, 1.06, 0.02, 0.98, 0.055), 0.03, 7);
  }
  add(box(ax - 0.92, y + 0.24, z - 0.4, 0.14, 0.2, 0.18, 0.05), 0);
  add(box(ax - 0.94, y - 0.3, z - 0.34, 0.14, 0.24, 0.2, 0.05), 0);
  add(limb(ax, y, z, 0.88, 0.62, 0.4, 0.9, 0.72, 1.12, 0.13, 0.115), 8);
  if (y < -0.1) add(xenotypeHand(ax, y, z), 6);
  // The dome lies back. t runs along it from the face to the crown, q out of it.
  const t = (y + 0.2) * 0.848 + (z - 0.82) * 0.53, q = (z - 0.82) * 0.848 - (y + 0.2) * 0.53;
  add(limb(x, y, z, 0, -0.2, 0.82, 0, 0.36, 1.17, 0.47, 0.54), 1);
  if (q > 0 && dist() < 0.3) {
    const e = rect(ax - 0.17 - 0.05 * t, t - 0.0, 0.07, 0.25, 0.07);
    if (material() === 1 && dist() < 0.06) swell(0.03 * smooth(0.1, 0.03, abs(e - 0.03)));
    carve(max(e, 0.24 - q), 0.02, 2);
    carve(max(poly(ax, t, [0, -0.24, 0.05, -0.36, 0, -0.33]), 0.1 - q), 0.01, 2);
  }
  add(tube(ax, y, z, [0.56, 0.0, 0.84, 0.08, 0.52, -0.38, 0.76, 0.1, 0.3, -0.64, 0.7, 0.11, 0, -0.72, 0.69, 0.11]) - 0.015 * sin(z * 50 + x * 9), 3);
  return dist();
}, { step: 0.6, defaults: { slot: '#17151a', mouth: '#1a1718' } });

// --- PrimeCaps: Fat Cunt -------------------------------------------------------------------------------------------------
// A very fat man's head cut like a gem on top: flat planes for a brow, bead eyes close to a knob of a nose,
// a long upper lip over an open mouth, great round cheeks and folds of chin down to the desk.

model('d6577e61', 'PrimeCaps', 'Fat Cunt', 'body eye nose lip mouth ear', { nose: 'body', lip: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The block, with its upper corners planed off flat.
  const planes = max(n - 0.44, ax * 0.62 + n * 0.785 - 0.68, v * 0.62 + n * 0.785 - 0.8, ax * 0.55 + v * 0.55 + n * 0.63 - 1.04, ax * 0.72 + v * 0.69 - 1.13);
  add(smax(cap(x, y, z, 0.94, 0.02, 0, 1.36), planes, 0.03), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (n > -0.35) {
    // Under the brow everything is set back, then filled with flesh.
    const under = v - 0.4 + 0.06 * ax;
    carve(max(under, 0.12 - n, -1.3 - v), 0.04, 0);
    melt(egg(ax - 0.57, v + 0.02, n - 0.14, 0.34, 0.37, 0.36), 0.04, 0);
    melt(egg(ax - 0.52, v + 0.6, n - 0.12, 0.36, 0.25, 0.32), 0.03, 0);
    melt(tube(ax, v, n, [1.0, -0.1, 0.0, 0.1, 0.94, -0.56, 0.06, 0.15, 0.62, -0.92, 0.12, 0.17, 0.0, -1.06, 0.2, 0.15]), 0.05, 0);
    melt(egg(x, v + 0.8, n - 0.24, 0.27, 0.17, 0.28), 0.03, 0);
    add(egg(ax - 1.0, v - 0.24, n - 0.04, 0.15, 0.25, 0.14), 5);
    carve(egg(ax - 1.04, v - 0.24, n - 0.18, 0.07, 0.14, 0.09), 0.03, 5);
  }
  if (n > 0) {
    add(ball(ax - 0.23, v - 0.27, n - 0.4, 0.115), 1);
    // Mouth: a hole with a full lower lip, the long upper lip hanging over it like a tongue.
    carve(max(disc(x, v + 0.36, 0.25, 0.15), 0.12 - n), 0.03, 4);
    add(tube(ax, v, n, [0, -0.54, 0.5, 0.085, 0.16, -0.49, 0.47, 0.08, 0.28, -0.34, 0.38, 0.05]), 3);
    add(smax(smax(rect(x, v + 0.03, 0.17 + 0.06 * (0.1 - v), 0.24, 0.08), n - 0.6 - 0.12 * v, 0.1), -n, 0.01), 0);
    // The nose: a knob with two nostril wings.
    melt(limb(x, v, n, 0, 0.4, 0.42, 0, 0.23, 0.63, 0.09, 0.13), 0.04, 2);
    melt(egg(ax - 0.115, v - 0.18, n - 0.56, 0.075, 0.07, 0.08), 0.03, 2);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a', mouth: '#1c1719' } });

// --- PrimeCaps: Paradise Palm Blank --------------------------------------------------------------------------------------
// A plain key with a frosted top, and a palm tree standing up from it: seven ragged fronds on a trunk that leans.

const PALM_CROWN = [-0.03, 0.6, 0.02, 0.44, 0.1, 0.47, 0.3, 0.5, 0.22, 0.38, 0.51, 0.33, 0.35, 0.23, 0.47, 0.1, 0.36, 0.11, 0.41, -0.1, 0.32, 0.0, 0.27, -0.12, 0.2, 0.02, 0.12, 0.04, 0.05, -0.06, -0.03, 0.02, -0.12, 0.02, -0.2, -0.05, -0.33, -0.2, -0.28, -0.05, -0.39, -0.03, -0.31, 0.08, -0.43, 0.13, -0.31, 0.19, -0.36, 0.25, -0.51, 0.38, -0.27, 0.36, -0.16, 0.43];
const PALM_TRUNK = [-0.02, 0.06, 0.12, 0.06, 0.13, -0.1, 0.18, -0.34, 0.18, -0.49, -0.13, -0.49, -0.1, -0.4, -0.04, -0.28, -0.01, -0.12];

model('73641870', 'PrimeCaps', 'Paradise Palm Blank', 'body top leaf trunk', { top: 'body', trunk: 'leaf' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.73, 0.06, 0.03, 1.08), 0);
  if (z > 0.9 && dist() < 0.3) {
    const e = rect(x, y - 0.04, 0.65, 0.65, 0.1);
    if (dist() < 0.05) swell(-0.02 * smooth(0.04, 0.0, abs(e)));
    paint(e, 1);
    const p = x / 1.14, q = (y - 0.03) / 1.12;
    raise(poly(p, q, PALM_TRUNK) * 1.1, 0.07, 3, 0.03);
    raise(poly(p, q, PALM_CROWN) * 1.1, 0.08, 2, 0.03);
  }
  return dist();
}, { step: 0.7 });

// --- PrimeCaps: SA Kizushi -----------------------------------------------------------------------------------------------
// Sushi for one under a tall clear block: a wooden board with a piece of nigiri on it, a white dish, ginger and wasabi
// along the back, and a pair of chopsticks in front.

model('ae53a090', 'PrimeCaps', 'SA Kizushi', 'body glass board rice fish belt dish soy ginger wasabi stick', { board: 'body', belt: 'fish' }, (x, y, z) => {
  begin();
  add(smax(cap(x, y, z, 0.68, 0.08, 0, 1.26), hypot(x * 0.8, y * 0.8, z * 0.44) - 1.03, 0.1), 0);
  if (dist() > 0.4) return dist() - 0.15;
  paint(0.84 - z, 1);
  // The chopsticks show a second time through the front wall.
  if (y < -0.6 && dist() < 0.02) paint(min(rect(x, z - 0.98, 0.42, 0.022, 0.02), rect(x, z - 1.08, 0.4, 0.022, 0.02)), 10);
  // Inside the clear walls: the board and everything on it.
  carve(max(rect(x, y - 0.04, 0.66, 0.66, 0.14), 0.98 - z), 0.03, 1);
  add(max(rect(x, y - 0.04, 0.62, 0.62, 0.12), z - 1.0, 0.8 - z), 2);
  if (z > 0.85) {
    const u = (x + 0.02) * 0.985 + (y - 0.06) * 0.17, w = (y - 0.06) * 0.985 - (x + 0.02) * 0.17, h = z - 1.0;
    add(box(u, w + 0.02, h - 0.06, 0.33, 0.19, 0.1, 0.06) - (dist() < 0.2 ? 0.02 * noise(x * 16, y * 16, z * 16, 5) : 0), 3);
    add(smax(egg(u, w - 0.03, h - 0.11, 0.38, 0.17, 0.17), 0.14 - h - 0.1 * abs(u), 0.03), 4);
    if (material() === 4) paint(abs(u) - 0.075, 5);
    add(box(x + 0.02, y - 0.49, h - 0.03, 0.19, 0.12, 0.06, 0.03), 6);
    carve(max(rect(x + 0.02, y - 0.49, 0.13, 0.065, 0.02), 0.04 - h), 0.01, 7);
    add(box((x - 0.4) * 0.85 + (y - 0.46) * 0.52, (y - 0.46) * 0.85 - (x - 0.4) * 0.52, h - 0.04 - 0.04 * sin(x * 20), 0.13, 0.09, 0.05, 0.03), 8);
    add(egg(x + 0.42, y - 0.46, h - 0.02, 0.1, 0.09, 0.09) - (dist() < 0.2 ? 0.03 * noise(x * 14, y * 14, z * 14, 3) : 0), 9);
    add(limb(x, y, h, -0.44, -0.26, 0.035, 0.46, -0.3, 0.035, 0.04, 0.055), 10);
    add(limb(x, y, h, -0.44, -0.4, 0.035, 0.46, -0.4, 0.035, 0.04, 0.055), 10);
  }
  return dist();
}, { step: 0.65, defaults: { glass: { c: '#c8b4a0', clear: 0.6 }, dish: '#ecebe8', soy: '#b4b2b0', ginger: '#e49cc4', wasabi: '#a8d0a4', stick: '#dcb48c', rice: '#f4f0ec' } });

// --- PrimeCaps: Klacken v3 -----------------------------------------------------------------------------------------------
// The octopus again, squatter and rough all over: bigger eyes pushed out sideways, ringed marks on its back, arms folded in
// bands across the front with their tips rolled up, rows of cups along the side and two fingertips standing up behind them.

const KLACKEN3_BAND = [-0.94, -0.3, 0.96, 0.1, -0.92, -0.62, 0.92, 0.12, -0.66, -0.88, 0.76, 0.12, -0.34, -1.0, 0.6, 0.11, -0.1, -1.02, 0.52, 0.08];
const KLACKEN3_FRONT = [-0.26, -0.7, 0.86, 0.18, 0.02, -0.9, 0.72, 0.18, 0.34, -0.96, 0.66, 0.15];
const KLACKEN3_SIDE = [0.42, -0.4, 0.92, 0.17, 0.72, -0.44, 0.76, 0.15, 0.96, -0.12, 0.7, 0.15, 1.02, 0.26, 0.72, 0.13, 1.0, 0.52, 0.8, 0.1];
const KLACKEN3_BACK = [-0.5, 0.1, 0.8, 0.16, -0.88, 0.3, 0.68, 0.15, -0.86, 0.7, 0.66, 0.13, -0.5, 0.88, 0.64, 0.12, 0.3, 0.9, 0.64, 0.12, 0.76, 0.78, 0.66, 0.13];
const KLACKEN3_CUPS = klackenDots([0.8, -0.5, 0.88, 0.98, -0.2, 0.86, 1.04, 0.1, 0.86, 1.06, 0.44, 0.88], 0, 0, 0, 0.17).concat(klackenDots([0.86, -0.56, 0.74, 1.08, -0.22, 0.72, 1.14, 0.1, 0.72, 1.12, 0.4, 0.74], 0, 0, 0, 0.17));
const KLACKEN3_MARKS = [[0.5, 0.14, 1.44, 0.14], [0.36, 0.62, 1.48, 0.14], [-0.08, 0.3, 1.62, 0.14], [-0.5, 0.22, 1.42, 0.14], [-0.26, 0.74, 1.46, 0.12]];

model('e994d7ea', 'PrimeCaps', 'Klacken v3', 'body base eye pupil mark cup tip', { base: 'body', eye: 'body', pupil: 'eye', mark: 'body', cup: 'body', tip: 'cup' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.78, 0.06, 0, 0.62), 1);
  if (dist() > 1.3) return dist() - 1.15;
  if (z > 0.3) {
    add(smax(egg(x, y, z - 0.68, 0.86, 0.86, 0.24), 0.52 - z, 0.06), 0);
    melt(egg(x, y - 0.3, z - 1.18, 0.6, 0.62, 0.44), 0.06, 0);
    melt(limb(x, y, z, 0, -0.26, 1.16, 0, -0.62, 0.88, 0.42, 0.28), 0.12, 0);
    klackenArm(x, y, z, KLACKEN3_FRONT, 0.04, -0.84, 0.76, 0.52);
    klackenArm(x, y, z, KLACKEN3_SIDE, 0.76, 0.02, 0.8, 0.72);
    if (x > 0) {
      add(limb(x, y, z, 0.92, 0.3, 0.86, 1.02, 0.62, 1.1, 0.11, 0.07), 0);
      add(limb(x, y, z, 0.84, 0.42, 0.9, 0.9, 0.78, 1.18, 0.11, 0.07), 0);
    }
    if (y > -0.2) melt(tube(x, y, z, KLACKEN3_BACK), 0.05, 0);
    if (ball(x + 0.56, y + 0.68, z - 0.76, 0.7) < dist()) add(tube(x, y, z, KLACKEN3_BAND), 6);
    // The rolled-up tip at the front, cups inside the roll.
    const v = y * C + (z - 0.6) * S, n = (z - 0.6) * C - y * S;
    if (abs(x - 0.42) < 0.8 && n > 0) add(coil(x - 0.42, v + 0.62, n - 0.66, 0.29, 1.25, 0.085, 0.3), 6);
    if (dist() < 0.16) add(klackenBalls(x, y, z, KLACKEN3_CUPS, 0.07), 5);
    // Eyes: big balls out at the sides, a lidded ring on each.
    const f = ball(ax - 0.42, y + 0.38, z - 1.32, 0.29), r = hypot(ax - 0.53, y + 0.57, z - 1.5);
    melt(f, 0.07, 0);
    if (r < 0.35) {
      melt(max(abs(r - 0.2) - 0.035, f - 0.045), 0.02, 0);
      add(max(r - 0.17, f - 0.01), 2);
      melt(max(abs(r - 0.095) - 0.03, f - 0.045), 0.01, 2);
      if (material() === 2) paint(min(r - 0.055, abs(r - 0.15) - 0.02), 3);
    }
    if (dist() < 0.05 && material() === 0) {
      for (const [a, b, c, q] of KLACKEN3_MARKS) { const s = hypot(x - a, y - b, z - c); if (s < q) { paint(-1, s > 0.045 && s < 0.085 ? 3 : 4); swell(s < 0.045 || s > 0.085 ? 0.015 : -0.012); break; } }
      if (z > 0.9) { const w = noise(x * 13, y * 13, z * 13, 6); if (w < 0.32) swell(-0.09 * (0.32 - w)); }
    }
  }
  return dist();
}, { step: 0.55 });

// --- PrimeCaps: Rexy -----------------------------------------------------------------------------------------------------
// A tyrannosaur's head in profile that covers the whole key: round skull with a scaly ridge down the back of it, a ring
// for an eye, teeth hanging over a heavy lower jaw, wrinkled neck below.

const REXY_SHAPE = [-1.0, -1.4, -1.0, 0.36, -0.84, 0.68, -0.42, 0.88, 0.1, 0.98, 0.52, 0.98, 0.84, 0.82, 0.99, 0.5, 1.0, -1.4];
const REXY_SKULL = [-1.0, 0.06, -1.0, 0.4, -0.8, 0.7, -0.4, 0.88, 0.1, 0.96, 0.5, 0.96, 0.8, 0.8, 0.95, 0.5, 0.95, 0.12, 0.74, 0.0, 0.5, 0.1, 0.2, 0.08, -0.3, 0.12, -0.7, 0.08];
const REXY_JAW = [-0.96, -0.1, -0.5, -0.04, 0.0, -0.06, 0.4, 0.02, 0.72, 0.04, 0.88, -0.2, 0.78, -0.5, 0.5, -0.58, 0.1, -0.44, -0.5, -0.34, -0.92, -0.34];
const REXY_RIDGE = [0.3, 0.98, 0.3, 0.07, 0.6, 0.92, 0.32, 0.08, 0.83, 0.72, 0.32, 0.085, 0.93, 0.4, 0.3, 0.085, 0.93, 0.0, 0.28, 0.08, 0.92, -0.4, 0.22, 0.07];
const REXY_TEETH = [[-0.92, 0.1, 0.17], [-0.78, 0.11, 0.13], [-0.64, 0.11, 0.13], [-0.48, 0.12, 0.19], [-0.32, 0.12, 0.19], [-0.17, 0.12, 0.14]];

model('779b1695', 'PrimeCaps', 'Rexy', 'body skull ridge gum tooth eye pupil', { skull: 'body', ridge: 'body', gum: 'skull', pupil: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.14, 1.5, 0.12, 0.1), smax(poly(x, v, REXY_SHAPE) * 0.9, -0.5 - n, 0.1), 0.1), 0);
  melt(smax(cap(x, y, z, 0.84, 0.08, 0, 0.8), n - 0.12, 0.08), 0.04, 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (n > -0.1) {
    // Neck, creased on the slant.
    if (dist() < 0.06 && v < -0.3 && z > 0.01) swell(0.03 * smooth(0.0, 0.16, z) * sin((v * 0.8 + x * 0.5) * 21 + 4 * noise(x * 2.4, v * 2.4, 1, 5)) * smooth(-1.3, -0.5, x + v * 0.3));
    const j = poly(x, v, REXY_JAW);
    add(smax(j * 0.9, n - 0.42 - 0.05 * x, 0.14), 0);
    melt(egg(x - 0.56, v + 0.24, n - 0.28, 0.32, 0.3, 0.24), 0.08, 0);
    const s = poly(x, v, REXY_SKULL);
    add(smax(s * 0.9, n - 0.48 - 0.04 * x + 0.14 * max(0, abs(v - 0.45) - 0.2), 0.16), 1);
    melt(tube(x, v, n, REXY_RIDGE) - (dist() < 0.2 ? 0.025 * sin(atan2(v - 0.2, x - 0.2) * 22) : 0), 0.03, 2);
  }
  if (n > 0.05) {
    // Hollow cheek between eye and jaw, a brow over the eye, the roll of the upper lip.
    carve(egg(x - 0.3, v - 0.28, n - 0.60, 0.26, 0.1, 0.12), 0.1, 1);
    carve(egg(x + 0.42, v - 0.46, n - 0.62, 0.34, 0.09, 0.12), 0.1, 1);
    melt(limb(x, v, n, 0.02, 0.8, 0.46, 0.52, 0.8, 0.46, 0.06), 0.06, 1);
    melt(tube(x, v, n, [-0.96, 0.16, 0.4, 0.07, -0.5, 0.2, 0.44, 0.075, -0.08, 0.2, 0.46, 0.07]), 0.06, 3);
    melt(tube(x, v, n, [-0.08, 0.2, 0.46, 0.06, 0.4, 0.16, 0.48, 0.06, 0.72, 0.08, 0.46, 0.06]), 0.05, 1);
    if (dist() < 0.05 && v > 0.3 && material() === 1) swell(0.05 * (noise(x * 5, v * 5, 1, 8) - 0.5));
    const e = hypot(x - 0.33, v - 0.62);
    add(max(e - 0.1, n - 0.57), 5);
    add(hypot(e - 0.075, n - 0.56) - 0.035, 5);
    if (e < 0.06) paint(-1, 6);
    carve(ball(x - 0.68, v - 0.32, n - 0.52, 0.065), 0.03, 1);
    for (const [a, b, l] of REXY_TEETH) add(limb(x, v, n, a, b, 0.44, a - 0.02, b - l, 0.5, 0.062, 0.022), 4);
  }
  return dist();
}, { step: 0.55, defaults: { tooth: '#f2f0ec', eye: '#f0eeec' } });

// --- PrimeCaps: Skullvana ------------------------------------------------------------------------------------------------
// The enlightened sloth as a skeleton: a half mask of bone with three eyes hangs over an empty belly, thin arms run in to a
// heart, both hands are raised, and the hood comes to a point over it all.

const skullvanaHeart = (u, v, r) => { const a = abs(u) / r, b = v / r; return (b > 0.1 && hypot(a - 0.45, b - 0.25) < 0.55 ? hypot(a - 0.45, b - 0.25) - 0.52 : max((a - b) * 0.707 - 0.72, b - 0.55, a - 0.97)) * r; };
const SKULLVANA_MASK = [0, 0.86, 0.3, 0.8, 0.58, 0.62, 0.74, 0.36, 0.76, 0.1, 0.7, 0.02, 0.56, 0.12, 0.36, 0.14, 0.24, 0.06, 0.24, -0.16, 0.18, -0.25, 0, -0.27];

const skullvanaHood = (tiger) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.3, 0.14, 0.12), 0);
  if (dist() > 0.7) return dist() - 0.5;
  // The hood, drawn up to a blunt point.
  add(smax(egg(x, v - 0.26, n - 0.06, 0.96, 0.94, 0.43), (ax * 0.5 + v - 1.12) * 0.85, 0.12), 0);
  if (n > -0.15) {
    add(egg(x, v + 0.72, n - 0.06, 0.84, 0.36, 0.34), 10);
    add(egg(x, v + 0.08, n - 0.16, 0.8, 0.5, 0.36), 2);
    melt(tube(ax, v, n, [0, -0.54, 0.4, 0.05, 0.44, -0.5, 0.34, 0.06, 0.8, -0.24, 0.2, 0.07, 0.9, 0.1, 0.12, 0.08]), 0.05, 0);
  }
  if (n > 0) {
    // Mask, thick enough to stand off the hollow behind it.
    if (v > -0.4) {
      // Drawn a fifth larger than the numbers say.
      const a = ax / 1.18, b = (v - 0.02) / 1.13, h = (n - 0.42) / 1.15 + 0.42, w = x / 1.18;
      const m = poly(a, b, SKULLVANA_MASK);
      add(1.13 * smax(m * 0.95, h - 0.54 + 0.22 * w * w + 0.24 * max(0, b - 0.4), 0.1), 1);
      melt(1.13 * tube(a, b, h, [0.12, 0.42, 0.52, 0.05, 0.34, 0.54, 0.5, 0.06, 0.64, 0.42, 0.42, 0.06]), 0.06, 1);
      melt(1.13 * tube(a, b, h, [0.16, 0.14, 0.52, 0.05, 0.42, 0.18, 0.5, 0.065, 0.7, 0.26, 0.38, 0.055]), 0.05, 1);
      carve(1.13 * egg(a - 0.42, b - 0.36, h - 0.52, 0.19, 0.105, 0.14), 0.04, 1);
      add(1.13 * egg(a - 0.42, b - 0.35, h - 0.42, 0.14, 0.08, 0.09), 3);
      melt(1.13 * hypot(disc(w, b - 0.66, 0.15, 0.11), h - 0.46) - 0.035, 0.03, 1);
      add(1.13 * egg(w, b - 0.66, h - 0.42, 0.135, 0.095, 0.1), 4);
      carve(1.13 * max(min(disc(a - 0.045, b - 0.27, 0.055, 0.085)), 0.42 - h), 0.02, 5);
      // Upper jaw: a small mouth and a lip.
      melt(1.13 * egg(w, b + 0.08, h - 0.42, 0.24, 0.17, 0.18), 0.05, 6);
      carve(1.13 * max(rect(w, b + 0.02, 0.1, 0.028, 0.02), 0.5 - h), 0.015, 2);
      melt(1.13 * limb(w, b, h, -0.12, -0.13, 0.56, 0.12, -0.13, 0.56, 0.045), 0.03, 6);
    }
    if (v < -0.1) {
      add(limb(ax, v, n, 0.16, -0.62, 0.42, 0.74, -0.42, 0.34, 0.05, 0.065), 7);
      add(limb(ax, v, n, 0.16, -0.74, 0.4, 0.76, -0.6, 0.32, 0.05, 0.065), 7);
      add(limb(ax, v, n, 0.1, -0.9, 0.36, 0.7, -0.84, 0.26, 0.05, 0.06), 7);
      add(smax(skullvanaHeart(x, v + 0.67, 0.25), abs(n - 0.42) - 0.12, 0.1), 9);
      // Hands: a loose fist, finger and thumb closed in a ring.
      const h = ax - 0.82, w = v + 0.42;
      add(egg(h, w, n - 0.3, 0.2, 0.25, 0.2), 8);
      carve(limb(h, w, n, -0.02, -0.08, 0.5, 0.0, 0.1, 0.5, 0.045), 0.05, 8);
      melt(tube(h, w, n, [-0.13, -0.14, 0.4, 0.06, -0.12, 0.06, 0.44, 0.055, -0.04, 0.2, 0.44, 0.05]), 0.03, 8);
      melt(tube(h, w, n, [0.12, -0.16, 0.4, 0.055, 0.13, 0.04, 0.42, 0.055, 0.04, 0.2, 0.42, 0.05]), 0.03, 8);
    }
  }
  if (tiger && material() === 0 && dist() < 0.05) {
    const v = y * C + (z - 0.6) * S, a = atan2(x, v + 0.2), s = noise(a * 2 + 9, hypot(x, v) * 2 + z, 1, 4);
    paint(max(abs(((a * 3.2 + 1.6 * s + 20) % 1) - 0.5) - 0.17, 0.36 - noise(x * 4, y * 4, z * 4, 6)), 11);
  }
  return dist();
};

model('91fbc87b', 'PrimeCaps', 'Skullvana', 'body mask hollow eye third nose jaw bone hand heart belly stripe', { mask: 'body', third: 'eye', nose: 'eye', jaw: 'mask', bone: 'mask', hand: 'bone', belly: 'body', hollow: 'body', heart: 'hollow' }, skullvanaHood(false), { step: 0.6, shapes: {
  tiger: { map: skullvanaHood(true), of: (name) => name === 'Unnamed 1' },
} });

// --- Frumpzkeys: Kindred v1 ----------------------------------------------------------------------------
// A clear key with a tray set into its top. A carved wolf mask with one scarred eye lies in the tray.

/** The Cherry blank these keys are poured in: h tall, corners r0 wide at the foot and r1 at the top. */
const frumpzBlank = (x, y, z, h, tx, ty, lean, r0, r1, edge, tip, dish) => {
  const t = clamp(z / h), r = r0 + (r1 - r0) * t, w = y - lean * t;
  const a = abs(x) - 1 + (1 - tx) * t + r, b = abs(w) - 1 + (1 - ty) * t + r, u = min(1, abs(x) / tx);
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.94;
  return smax(smax(side, (z - h - tip * w + dish * (1 - u * u)) * 0.97, edge), -z, 0.04);
};

const KINDRED_MASK = [
  -0.42, 0.74, -0.21, 0.5, -0.08, 0.43, 0.08, 0.43, 0.21, 0.5, 0.42, 0.74, 0.34, 0.34, 0.35, 0.18, 0.46, 0.0, 0.38, -0.14, 0.26, -0.17, 0.17, -0.31,
  0.1, -0.37, 0.09, -0.57, 0, -0.63, -0.085, -0.57, -0.12, -0.36, -0.3, -0.22, -0.39, -0.13, -0.47, 0.03, -0.36, 0.17, -0.35, 0.32,
];

model('73101446', 'Frumpzkeys', 'Kindred v1', 'body shell rim mask eye', { shell: 'body', rim: 'shell', eye: 'body' }, (x, y, z) => {
  begin();
  add(frumpzBlank(x, y, z, 1.06, 0.76, 0.78, 0.05, 0.08, 0.14, 0.06, 0.05, 0.02), 1);
  if (z > 0.86) {
    const q = y - 0.05, r = rect(x, q, 0.66, 0.68, 0.1);
    paint(r, 2);
    paint(abs(r - 0.012) - 0.02, 0);
    paint(rect(x, q, 0.58, 0.61, 0.03), 0);
    // The mask: a flat rim that swells to a ridge down the snout.
    const m = poly(x, q + 0.04, KINDRED_MASK), k = clamp(-m / 0.2), b = dist();
    if (m < 0.2) {
      add(smax(m, b - 0.05 - 0.1 * k * (2 - k), 0.03) * 0.8, 3);
      const e = min(disc((abs(x) - 0.19) * 0.92 + (q + 0.02) * 0.38, (q + 0.02) * 0.92 - (abs(x) - 0.19) * 0.38, 0.115, 0.095), line(x, q, -0.22, -0.05, -0.42, -0.22, 0.032));
      carve(max(e, 0.02 - b), 0.02, 4);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Frumpzkeys: RuneBlank v1 ---------------------------------------------------------------------------
// A grey rune stone drowned in a clear key. The sign on it is painted, and its foot shows through the front.

const runeBlankStone = (x, y, z, r, bent) => {
  if (z > 0.86) {
    const q = y - 0.04, d = disc(x, q, r);
    paint(d + 0.02 * noise(x * 5, q * 5, 1, 3) - 0.01, 1);
  }
  // The stone again, bent by the front wall.
  if (bent && z < 0.92 && y < -0.5) { paint(max(disc(x, z - 0.86, r * 0.9, 0.26), z - 0.84), 4); paint(max(disc(x, z - 0.86, r * 0.98, 0.3), -disc(x, z - 0.88, r * 0.92, 0.23), z - 0.8), 2); }
};

model('ef713149', 'Frumpzkeys', 'RuneBlank v1', 'body stone foot well dome', { foot: 'stone', well: 'body', dome: 'stone' }, (x, y, z) => {
  begin();
  add(frumpzBlank(x, y, z, 1.04, 0.72, 0.76, 0.05, 0.1, 0.13, 0.06, 0.05, 0.06), 0);
  // The hollow underneath, seen through the walls.
  const s = abs(y) > abs(x) ? abs(x) : abs(y);
  if (z < 0.5) paint(max(s - 0.72 + 0.4 * z, 0.1 - z, z - 0.42), 3);
  runeBlankStone(x, y, z, 0.5, true);
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Sharingan v1 ------------------------------------------------------------------------------
// The red eye with its three commas on a thin disc, sunk in the clear upper half of the key.

const SHARINGAN_DOTS = [1.13, 3.25, 5.38].map((a) => [0.36 * cos(a), 0.36 * sin(a), 0.45 * cos(a - 0.2), 0.45 * sin(a - 0.2), 0.45 * cos(a - 0.52), 0.45 * sin(a - 0.52)]);
const sharinganLines = (x, y) => {
  const r = hypot(x, y);
  let d = min(abs(r - 0.57) - 0.034, abs(r - 0.36) - 0.017, r - 0.1);
  for (const [a, b, p, q, s, t] of SHARINGAN_DOTS) d = min(d, hypot(x - a, y - b) - 0.108, limb(x, y, 0, a, b, 0, p, q, 0, 0.08, 0.04), limb(x, y, 0, p, q, 0, s, t, 0, 0.04, 0.01));
  return d;
};

model('78486b08', 'Frumpzkeys', 'Sharingan v1', 'body shell iris inner line', { shell: 'body', inner: 'iris' }, (x, y, z) => {
  begin();
  add(frumpzBlank(x, y, z, 1.14, 0.72, 0.76, 0.06, 0.08, 0.16, 0.06, 0.06, 0.05), 0);
  paint(0.6 + 0.05 * noise(x * 3, y * 3, 1, 5) - z, 1);
  if (z > 0.94) {
    const q = y - 0.05, r = hypot(x, q);
    paint(rect(x, q, 0.62, 0.66, 0.06), 0);
    paint(r - 0.57, 2);
    paint(r - 0.36, 3);
    if (r < 0.65) paint(sharinganLines(x, q), 4);
  } else {
    // The edge of the disc, bent by the walls.
    if (y < -0.6) { paint(max(disc(x, z - 0.88, 0.5, 0.17), z - 0.86), 4); paint(max(disc(x, z - 0.88, 0.42, 0.12), z - 0.84), 2); }
    if (abs(x) > 0.6) paint(disc(y - 0.02, z - 0.84, 0.44, 0.06), 4);
  }
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Cherry Blank v5 -----------------------------------------------------------------------------
// The crisp Cherry blank again, a little taller, with a deep scoop that bends the front edge.

model('be087376', 'Frumpzkeys', 'Cherry Blank v5', 'body', {}, (x, y, z) => {
  begin();
  add(frumpzBlank(x, y, z, 1.08, 0.64, 0.72, 0.06, 0.06, 0.1, 0.045, 0.08, 0.09), 0);
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Runeclack v2 ----------------------------------------------------------------------------------
// The helm in one round-shouldered block: a cord tied round the brow, two horns above it, and a face
// that is one hole, two lobes for the eyes running down into the mouth.

/** Half of the hole, from the bar over the nose round the eye and down to the chin. */
const RUNECLACK_TWO = [-0.2, 0.3, 0.2, 0.35, 0.46, 0.33, 0.57, 0.2, 0.57, 0.04, 0.45, -0.09, 0.32, -0.22, 0.26, -0.42, 0.29, -0.62, 0.25, -0.76, -0.2, -0.76];
const RUNECLACK_THREE = [-0.2, 0.3, 0.2, 0.36, 0.44, 0.38, 0.57, 0.3, 0.55, 0.12, 0.42, 0.0, 0.3, -0.14, 0.25, -0.32, 0.27, -0.46, 0.2, -0.56, -0.2, -0.56];

model('bb34c68a', 'Frumpzkeys', 'Runeclack v2', 'body slot band horn', { slot: 'body', band: 'body', horn: 'band' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.3, 1.26, 0.42, 0.22), egg(x, y - 0.1, max(0, z - 0.5), 1.25, 1.5, 1.02), 0.15), 0);
  if (n > -0.7) {
    // The cord, pressed round the block.
    const b = dist(), r = v - 0.53 + 0.14 * x * x;
    if (abs(r) < 0.3) add((hypot(r, max(b, -0.06) - 0.02) - 0.105) * 0.9, 2);
    add(tube(ax, v, n, [0.66, 0.62, 0.14, 0.18, 0.8, 0.85, 0.19, 0.115, 0.97, 1.11, 0.25, 0.014]), 3);
  }
  if (n > 0) {
    const d = poly(ax, v + 0.09, RUNECLACK_TWO) - 0.05, bar = limb(x, v, 0, 0, 0.37, 0, 0, -0.19, 0, 0.14, 0.055);
    const e = smax(d, -bar, 0.05);
    if (abs(e) < 0.2) swell(0.05 * smooth(0.2, 0.03, abs(e)));
    if (e < 0.1) sink(e, 0.13, 1, 0.05);
  }
  return dist();
}, { step: 0.6 });

// --- Frumpzkeys: Skulb v1 -------------------------------------------------------------------------------------------
// A cartoon skull with a thick outline, bulb-headed and short in the jaw, sunk in the clear upper half of the key.

const skulbOutline = (ax, v) => {
  const dome = disc(ax, v - 0.18, 0.455, 0.46), brow = max(rect(ax, v + 0.06, 0.4, 0.22, 0.08));
  const cheek = disc(ax - 0.33, v + 0.2, 0.14, 0.14), jaw = rect(ax, v + 0.42, 0.265, 0.22, 0.03);
  return smin(smin(dome, brow, 0.08), smin(cheek, jaw, 0.05), 0.06);
};

model('3efd8b16', 'Frumpzkeys', 'Skulb v1', 'body shell skull line', { shell: 'body', skull: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(frumpzBlank(x, y, z, 1.14, 0.72, 0.76, 0.06, 0.08, 0.16, 0.06, 0.06, 0.05), 0);
  paint(0.58 + 0.05 * noise(x * 3, y * 3, 1, 8) - z, 1);
  if (z > 0.94) {
    const q = y - 0.04, v = q + 0.0, d = skulbOutline(ax, v);
    paint(rect(x, q, 0.62, 0.68, 0.06), 0);
    paint(d, 3);
    paint(d + 0.06, 2);
    paint(disc(ax - 0.215, v + 0.1, 0.135, 0.13), 3);
    paint(limb(ax, v, 0, 0.055, -0.33, 0, 0.03, -0.26, 0, 0.03, 0.014), 3);
    paint(min(line(ax, v, 0.09, -0.44, 0.09, -0.56, 0.017), line(x, v, 0, -0.47, 0, -0.56, 0.017), line(ax, v, 0, -0.55, 0.24, -0.55, 0.018)), 3);
  }
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Serenity v2 --------------------------------------------------------------------------------------------
// The peace sign as a thick disc with its own color behind the bars, floating in the clear upper half of a taller key.

const serenityTwoSign = (x, w) => { const r = hypot(x, w), ax = abs(x); return min(abs(r - 0.52) - 0.062, max(min(ax - 0.058, line(ax, w, 0, 0, 0.38, -0.36, 0.055)), r - 0.52)); };

model('db1e54ec', 'Frumpzkeys', 'Serenity v2', 'body shell sign field', { shell: 'body', field: 'body' }, (x, y, z) => {
  begin();
  add(frumpzBlank(x, y, z, 1.12, 0.72, 0.76, 0.06, 0.08, 0.16, 0.06, 0.06, 0.05), 0);
  paint(0.56 + 0.05 * noise(x * 3, y * 3, 1, 9) - z, 1);
  if (z > 0.92) {
    const q = y - 0.05, r = hypot(x, q);
    paint(rect(x, q, 0.62, 0.66, 0.06), 0);
    paint(r - 0.52, 3);
    if (r < 0.62) { const s = serenityTwoSign(x, q); raise(s, 0.022, 2, 0.015); }
  } else {
    if (y < -0.6) paint(max(disc(x, z - 0.86, 0.47, 0.15), -disc(x, z - 0.94, 0.5, 0.12), z - 0.85), 2);
    if (abs(x) > 0.6) paint(max(disc(y - 0.02, z - 0.8, 0.42, 0.07)), 2);
  }
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: RuneBlank v1.5 ---------------------------------------------------------------------------------------------
// The rune stone in a softer clear key. The maker's letters are pressed into the resin from below, so they read backwards.

model('6c08c4f7', 'Frumpzkeys', 'RuneBlank v1.5', 'body stone well mark', { well: 'body', mark: 'body' }, (x, y, z) => {
  begin();
  add(frumpzBlank(x, y, z, 1.0, 0.72, 0.76, 0.05, 0.12, 0.2, 0.09, 0.05, 0.05), 0);
  const s = abs(y) > abs(x) ? abs(x) : abs(y);
  if (z < 0.46) paint(max(s - 0.7 + 0.4 * z, 0.1 - z, z - 0.4), 2);
  if (z > 0.86) {
    const p = x + 0.52, q = y - 0.52;
    const k = min(line(p, q, 0.1, -0.1, 0.1, 0.1, 0.02), line(p, q, 0.1, 0, 0, 0.1, 0.02), line(p, q, 0.1, 0, 0, -0.1, 0.02), line(p, q, 0.31, -0.1, 0.31, 0.1, 0.02), line(p, q, 0.19, 0.1, 0.31, 0.1, 0.02), line(p, q, 0.21, 0.01, 0.31, 0.01, 0.02));
    paint(k, 3);
  }
  runeBlankStone(x, y, z, 0.47, false);
  return dist();
}, { step: 0.8 });

// --- Frumpzkeys: Runeclack v3 -------------------------------------------------------------------------------------------------------
// The helm on a real keycap: a flat front below the chin, cheeks poured round a wide hole, long horns and a thick cord.

model('cc33f61c', 'Frumpzkeys', 'Runeclack v3', 'body slot band horn', { slot: 'body', band: 'body', horn: 'band' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.8, 0.16, 1.22, 0.52, 0.05), egg(x, y - 0.1, max(0, z - 0.5), 1.25, 1.5, 1.02), 0.15), 0);
  if (n > -0.7) {
    const b = dist(), r = v - 0.49 + 0.2 * x * x;
    if (abs(r) < 0.3) add((hypot(r, max(b, -0.06) - 0.03) - 0.1) * 0.9, 2);
    add(tube(ax, v, n, [0.6, 0.55, 0.16, 0.16, 0.77, 0.79, 0.2, 0.1, 1.0, 1.08, 0.24, 0.012]), 3);
  }
  if (n > 0) {
    const d = poly(ax, v + 0.12, RUNECLACK_THREE) - 0.05, bar = limb(x, v, 0, 0, 0.36, 0, 0, -0.14, 0, 0.14, 0.055);
    const e = smax(d, -bar, 0.05);
    if (abs(e) < 0.22) swell(0.07 * smooth(0.22, 0.03, abs(e)));
    if (e < 0.1) sink(e, 0.15, 1, 0.05);
  }
  return dist();
}, { step: 0.6 });

// --- MelonKeys: Suika ---------------------------------------------------------------------------------------------
// A fat street cat in a thief's mask, square as the key it sits on, with a whole fish across its mouth and its claws out.

const SUIKA_FISH = [-0.52, -0.27, 0.6, 0.16, -0.2, -0.4, 0.62, 0.17, 0.14, -0.4, 0.62, 0.15, 0.42, -0.27, 0.56, 0.08];
const SUIKA_CLAW = [[-0.2, 0.0], [0, 0.04], [0.2, 0.0]];

model('589e5ed1', 'MelonKeys', 'Suika', 'body top mask eye nose muzzle fish iris tooth chin ear inner paw claw', { top: 'body', chin: 'muzzle', muzzle: 'body', ear: 'body', paw: 'body', claw: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.42, 1.3, 0.34, 0.3), 0);
  if (n > -0.4) {
    // Jowls spread wider than the skull.
    melt(egg(ax - 0.4, v + 0.2, n - 0.16, 0.6, 0.62, 0.36), 0.16, 0);
    if (v > 0.4) paint(0.56 - v, 1);
    // Ears.
    if (v > 0.35) {
      const p = ax - 0.54 - 0.12 * (v - 0.8), e = smax(smax((abs(p) - 0.25 * (1.16 - (v - 0.72) / 0.5)) * 0.86, hypot(p, v - 0.8) - 0.3, 0.06), 0.6 - v, 0.08);
      add(smax(e, abs(n - 0.2) - 0.13, 0.1), 10);
      if (material() === 10) { paint(max(e + 0.085, 0.2 - n), 11); if (material() === 11) swell(-0.03); }
    }
    // Mask: a strap round the head that widens to goggles.
    const w = 0.12 + 0.1 * smooth(0.8, 0.5, ax), m = abs(v - 0.44 + 0.05 * ax) - w, b = dist();
    if (m < 0.1) add(smax(m, b - 0.035 - 0.05 * smooth(0.8, 0.6, ax), 0.04) * 0.9, 2);
  }
  if (n > 0) {
    // Goggle rims, slit through in the middle by the brow.
    if (v > 0.05) {
      melt(egg(ax - 0.36, v - 0.42, n - 0.44, 0.31, 0.22, 0.15), 0.06, 2);
      carve(egg(ax - 0.36, v - 0.42, n - 0.62, 0.17, 0.13, 0.12), 0.05, 2);
      add(egg(ax - 0.36, v - 0.42, n - 0.5, 0.125, 0.1, 0.08), 3);
    }
    add(smax(abs(x) - 0.1 * smooth(0.42, 0.62, v), max(abs(v - 0.6) - 0.13, n - 0.56), 0.04), 1);
    if (v < 0.42) {
      // Muzzle, nose, chin.
      melt(egg(ax - 0.23, v + 0.03, n - 0.52, 0.28, 0.21, 0.23), 0.05, 5);
      add(egg(x, v - 0.21, n - 0.66, 0.19 - 0.3 * clamp(0.19 - v, 0, 0.3), 0.1, 0.13), 4);
      carve(ball(ax - 0.1, v - 0.15, n - 0.78, 0.04), 0.03, 4);
      // Mouth: a hollow the fish lies in.
      carve(egg(x, v + 0.33, n - 0.6, 0.62, 0.2, 0.16), 0.06, 0);
      add(tube(x, v, n, SUIKA_FISH), 6);
      const t = x - 0.42, q = v + 0.22;
      add(smax(smin(disc(t * 0.8 + q * 0.6 - 0.2, q * 0.8 - t * 0.6, 0.27, 0.115), disc(t * 0.86 - q * 0.5 - 0.2, q * 0.86 + t * 0.5, 0.25, 0.115), 0.03), abs(n - 0.55 + 0.25 * t) - 0.055, 0.04), 6);
      if (material() === 6 && x > 0.44) swell(0.012 * sin(atan2(q, t) * 22));
      if (material() === 6 && x > -0.3 && x < 0.42) swell(0.014 * sin((x + v) * 26) * sin((x - v) * 26));
      if (x < -0.3) { add(ball(x + 0.53, v + 0.23, n - 0.71, 0.085), 7); paint(ball(x + 0.54, v + 0.23, n - 0.8, 0.045), 4); }
      add(egg(x, v + 0.62, n - 0.52, 0.36, 0.15, 0.18), 9);
      melt(egg(x, v + 0.74, n - 0.36, 0.5, 0.18, 0.18), 0.08, 0);
      add(limb(ax, v, n, 0.36, -0.14, 0.7, 0.37, -0.32, 0.75, 0.075, 0.03), 8);
      add(limb(ax, v, n, 0.2, -0.56, 0.68, 0.21, -0.4, 0.76, 0.07, 0.03), 8);
      // Creases that fan out from the muzzle over the cheeks.
      if (material() === 0 && abs(dist()) < 0.05 && ax > 0.3) swell(0.02 * sin(v * 24 - 9 * (ax - 0.3) * (v + 0.02)) * smooth(0.36, 0.55, ax));
    }
  }
  // Paws at the front corners.
  if (z < 0.8 && y < 0 && ax > 0.3) {
    add(egg(ax - 0.82, y + 0.8, z - 0.3, 0.32, 0.3, 0.26), 12);
    for (const [a, h] of SUIKA_CLAW) {
      const g = ax - 0.83 - a, o = abs(a) * 0.4;
      add(limb(g, y, z, 0, -0.84 + o, 0.44 + h, 0, -1.05 + o, 0.18, 0.1, 0.1), 12);
      add(limb(g, y, z, 0, -1.02 + o, 0.4 + h, 0, -1.14 + o, 0.2 + h, 0.05, 0.035), 13);
    }
  }
  return dist();
}, { step: 0.6, defaults: { nose: '#1b191c', iris: '#f2efe6', tooth: '#efe9d6', inner: '#d8c8c0' } });

// --- MelonKeys: Blasé ------------------------------------------------------------------------------------------------------
// An ape who has seen it all: a block of combed fur, heavy lids, a wide flat nose, and a muzzle that is mostly drooping mouth.

model('624ea85c', 'MelonKeys', 'Blasé', 'body face lid eye pupil nose muzzle lip mouth ear inner chest', { face: 'muzzle', lid: 'face', nose: 'face', lip: 'muzzle', mouth: 'lip', ear: 'face', inner: 'ear', chest: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.2, 1.42, 0.4, 0.18), 0);
  if (dist() < 0.08) {
    // Fur, combed down and round the face.
    const a = n > 0 ? atan2(x, v + 0.1) : 3 * (y + z * 0.3), r = hypot(x, v);
    const k = n > 0 ? smooth(0.35, -0.05, v) : 0;
    swell((0.034 + 0.02 * k) * smooth(1, 0.65, ax) * (lerp(noise(a * 17 + 1.6 * sin(r * 5), r * 2, 1, 4), noise(r * 11 + 0.8 * sin(a * 3), a * 1.6, 2, 5), k) - 0.5));
    paint(max(v + 0.86 - 0.12 * ax, -n), 11);
  }
  // Ears stand off the sides.
  {
    const p = (ax - 1) * 0.86 - (n - 0.06) * 0.5, s = (ax - 1) * 0.5 + (n - 0.06) * 0.86, e = disc(p, v - 0.32, 0.22, 0.34);
    if (e < 0.2 && ax > 0.6) { add(smax(e, abs(s) - 0.1, 0.09), 9); carve(hypot(max(e + 0.15, 0), s - 0.12) - 0.085, 0.03, 10); }
  }
  if (n > 0) {
    // Beard ruff.
    melt(egg(x, v + 0.42, n - 0.3, 0.86, 0.5, 0.24), 0.12, 0);
    // Bare skin round the eyes, humped over each brow.
    melt(egg(x, v - 0.42, n - 0.38, 0.56, 0.35, 0.14), 0.05, 1);
    melt(egg(ax - 0.29, v - 0.5, n - 0.37, 0.36, 0.33, 0.17), 0.12, 1);
    carve(egg(ax - 0.31, v - 0.45, n - 0.6, 0.23, 0.15, 0.14), 0.05, 1);
    add(egg(ax - 0.31, v - 0.45, n - 0.46, 0.19, 0.13, 0.12), 3);
    if (material() === 3) paint(disc(ax - 0.3, v - 0.42, 0.055, 0.07), 4);
    // Upper lids hang half shut, sagging at the outer ends; bags below.
    add(smax(egg(ax - 0.31, v - 0.47, n - 0.45, 0.225, 0.17, 0.165), 0.485 - 0.16 * (ax - 0.31) - v, 0.03), 2);
    melt(tube(ax, v, n, [0.14, 0.36, 0.52, 0.04, 0.32, 0.3, 0.55, 0.05, 0.5, 0.36, 0.46, 0.035]), 0.04, 1);
    if (v < 0.5) {
      // Nose: a thin bridge that spreads into two wide nostrils.
      add(limb(x, v, n, 0, 0.5, 0.5, 0, 0.2, 0.68, 0.075, 0.15), 5);
      melt(egg(ax - 0.25, v - 0.14, n - 0.62, 0.23, 0.14, 0.16), 0.07, 5);
      carve(egg(ax - 0.2, v - 0.07, n - 0.78, 0.09, 0.055, 0.1), 0.02, 8);
      // Muzzle.
      const g = x * (1 + 0.45 * (v + 0.34));
      add(smax(egg(g, v + 0.34, n - 0.42, 0.82, 0.52, 0.37), rect(g, v + 0.33, 0.74, 0.43, 0.28), 0.1), 6);
      const k = -0.31 - 0.4 * x * x;
      if (material() === 6 && abs(dist()) < 0.1) {
        swell(0.05 * smooth(0.13, 0.0, abs(v - k + 0.1)) * smooth(0.66, 0.48, ax));
        paint(max(abs(v - k + 0.09) - 0.09, ax - 0.58), 7);
      }
      if (n > 0.5) carve(max(abs(v - k) - 0.028, ax - 0.62, -dist() - 0.08) * 0.8, 0.03, 8);
    }
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#f2efe8', pupil: '#17151a' } });

// --- MelonKeys: Exodia ---------------------------------------------------------------------------------------------------
// The sealed giant's head on a square key: striped headcloth swept down both sides, a cobra shield between the eyes, two broad
// plumes laid over the crown, and a grin of clenched teeth in a jaw like a wedge.

const EXODIA_BAND = [0.14, 0.48, 0.36, 0.14, 0.42, 0.56, 0.32, 0.22, 0.68, 0.42, 0.25, 0.23, 0.79, 0.12, 0.2, 0.23, 0.79, -0.18, 0.2, 0.22, 0.68, -0.42, 0.26, 0.21, 0.5, -0.64, 0.33, 0.05];
const EXODIA_PLUME = [0.06, 0.62, 0.2, 0.58, 0.62, 0.72, 0.9, 0.84, 0.94, 0.98, 0.78, 1.1, 0.4, 1.04, 0.12, 0.82];

model('d2ca7581', 'MelonKeys', 'Exodia', 'body wing crest cobra stripe band brow rim eye face mouth tooth chin fold scarf spiral', {
  wing: 'body', cobra: 'crest', brow: 'face', rim: 'mouth', face: 'body', fold: 'body', scarf: 'fold', spiral: 'crest',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.94, 0.2, 1.2, 0.24, 0.2);
  if (b > 0.8) return b - 0.5;
  add(b, 0);
  if (n > -0.8 && v > 0.45) {
    // Plumes, broad at the end, each creased along two quills, and a stone between them.
    const w = poly(ax, v, EXODIA_PLUME) - 0.03;
    if (w < 0.2) {
      const t = (v - 0.62) * 0.92 - (ax - 0.06) * 0.42;
      add(smax(w, b - 0.12 + 0.25 * max(0, w + 0.1) + 0.035 * smooth(0.03, 0.008, min(abs(t - 0.05), abs(t - 0.19))), 0.08), 1);
    }
    add(egg(x, v - 0.98, b - 0.04, 0.13, 0.11, 0.08), 1);
  }
  if (n > -0.1) {
    // Headcloth: pleats that change color all the way round, ending in a lapel beside the jaw.
    const h = tube(ax, v, n, EXODIA_BAND);
    if (h < 0.3) {
      const r = hypot(ax - 0.4, v - 0.02), t = atan2(v - 0.02, ax - 0.4) / 0.4 + 2.0 * abs(r - 0.44) + 0.1, f = t - floor(t);
      add(h + 0.04 * f - 0.012, (floor(t) & 1) ? 5 : 4);
    }
    if (v < 0) {
      // Two folds of cloth crossing under the chin.
      const d = v + 0.98 - 0.72 * ax;
      add(smax(smax(abs(d - 0.03) - 0.075, abs(ax - 0.5) - 0.3, 0.05), abs(b - 0.02) - 0.08, 0.05), 13);
      add(smax(smax(abs(d - 0.2) - 0.09, ax - 0.7, 0.05), abs(b - 0.05) - 0.1, 0.05), 14);
      for (const a of [-0.52, 0, 0.52]) if (abs(x - a) < 0.3) add(coil((x - a) * (a > 0 ? -1 : 1), v + 0.87, b - 0.09, 0.17, 1.4, 0.055, 0.25), 15);
    }
    // Face, as broad as the headcloth leaves it.
    add(egg(x, v + 0.02, n - 0.18, 0.68, 0.56, 0.27), 9);
    melt(egg(ax - 0.44, v + 0.05, n - 0.4, 0.15, 0.1, 0.1), 0.05, 9);
    if (v < 0.16) {
      carve(max(poly(ax, v, [0, 0.0, 0.18, 0.0, 0.38, 0.0, 0.28, -0.24, 0.12, -0.44, 0, -0.44]) - 0.02, 0.33 - n), 0.03, 10);
      melt(tube(ax, v, n, [0.56, 0.05, 0.36, 0.055, 0.36, -0.28, 0.44, 0.07, 0.08, -0.54, 0.48, 0.085]), 0.04, 9);
      // Three teeth over three, clenched.
      const p = every(x, 3, 0.12), q = every(v + 0.19, 2, 0.165);
      add(box(p, q, n - 0.42, 0.058, 0.08, 0.12, 0.045), 11);
      add(egg(x, v + 0.5, n - 0.5, 0.15, 0.115, 0.14), 12);
    }
    // Eyes slanting in towards the shield, pleated brows over them.
    const p = (ax - 0.39) * 0.95 - (v - 0.15) * 0.3, q = (v - 0.15) * 0.95 + (ax - 0.39) * 0.3;
    add(egg(p, q + 0.03, n - 0.43, 0.2, 0.12, 0.1), 7);
    add(smax(egg(p, q, n - 0.51, 0.14, 0.115, 0.1), q - 0.05, 0.02), 8);
    if (v > 0) {
      const d = tube(ax, v, n, [0.12, 0.14, 0.5, 0.06, 0.34, 0.31, 0.5, 0.09, 0.64, 0.29, 0.38, 0.08]);
      add(d < 0.05 ? d + 0.012 * sin(ax * 46) : d, 6);
      // The shield, with a snake's head standing out of it.
      const s = poly(ax, v, [0, 0.02, 0.17, 0.36, 0.16, 0.6, 0, 0.7]) - 0.04;
      add(smax(s, abs(n - 0.42) - 0.15, 0.06), 2);
      if (material() === 2 && dist() < 0.04 && s > -0.09) swell(0.035 * smooth(-0.1, -0.05, s));
      add(egg(x, v - 0.52, n - 0.58, 0.1, 0.1, 0.1), 3);
      melt(limb(x, v, n, 0, 0.48, 0.55, 0, 0.26, 0.55, 0.07, 0.03), 0.03, 3);
    }
  }
  return dist();
}, { step: 0.6, defaults: { tooth: '#f0ebe4' } });

// --- MelonKeys: Suika v2 -------------------------------------------------------------------------------------------------
// A round-cheeked face looking out of a cat hood: headband with a plate buckled on, a fringe between the eyes, sidelocks
// hooked over the cheeks, and a rope under the chin tied in a bow.

model('c97a81c4', 'MelonKeys', 'Suika v2', 'body ear inner plate buckle face hair eye iris glint nose rope lock tail', {
  ear: 'body', buckle: 'body', hair: 'body', lock: 'hair', tail: 'lock', nose: 'iris',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.2, 0.26, 0.22), 0);
  if (dist() > 0.8) return dist() - 0.45;
  if (v > 0.5) {
    const p = (ax - 0.79) * 0.94 - (v - 0.82) * 0.34, q = (v - 0.82) * 0.94 + (ax - 0.79) * 0.34;
    const e = smax(abs(p) * 0.92 + q * 0.42 - 0.2, -q - 0.2, 0.12) + 0.5 * max(0, q - 0.18);
    add(smax(e, abs(n - 0.16) - 0.16, 0.12), 1);
    if (material() === 1) sink(disc(p, q + 0.02, 0.085, 0.14), 0.07, 2, 0.03);
  }
  if (n > -0.4) {
    // Sidelocks: one that hooks forward over the cheek, a fat one below it.
    add(tube(ax, v, n, [0.92, 0.16, 0.06, 0.12, 0.98, -0.02, 0.16, 0.13, 0.84, -0.14, 0.34, 0.11, 0.6, -0.12, 0.5, 0.03]), 12);
    add(egg(ax - 0.94, v + 0.4, n - 0.14, 0.15, 0.22, 0.2), 13);
  }
  if (n > -0.05) {
    melt(egg(x, v + 0.06, n - 0.12, 0.82, 0.68, 0.3), 0.08, 0);
    carve(egg(x, v + 0.06, n - 0.56, 0.76, 0.6, 0.24), 0.04, 0);
    add(egg(x, v + 0.07, n - 0.2, 0.78, 0.58, 0.29), 5);
    // Muzzle, eyes.
    melt(egg(ax - 0.12, v + 0.3, n - 0.42, 0.18, 0.13, 0.14), 0.08, 5);
    add(smax(egg(x, v + 0.15, n - 0.56, 0.115, 0.09, 0.08), abs(x) * 0.7 - (v + 0.24), 0.04), 10);
    const p = ax - 0.37, q = v - 0.01, lid = q - 0.19 - 0.22 * p;
    add(smax(egg(p, q, n - 0.44, 0.25, 0.245, 0.13), lid, 0.02), 7);
    paint(max(disc(p + 0.03, q - 0.02, 0.16, 0.185), 0.44 - n), 8);
    const g = x - (x < 0 ? -0.37 : 0.37);
    add(ball(g + 0.07, v - 0.09, n - 0.58, 0.08), 9);
    if (v > 0) {
      // Fringe, parted into strands that meet in one point.
      const h = poly(x, v, [-0.5, 0.56, -0.38, 0.3, -0.22, 0.34, 0.0, 0.05, 0.14, 0.3, 0.32, 0.3, 0.46, 0.56]);
      add(smax(h - 0.02, abs(n - 0.48) - 0.13, 0.08), 6);
      if (material() === 6 && dist() < 0.04) swell(0.022 * sin(atan2(x, v + 0.12) * 17));
      // Headband, plate, and a link of chain at either end.
      add(tube(ax, v, n, [0.5, 0.62, 0.34, 0.08, 0.98, 0.5, 0.1, 0.08]), 0);
      add(box(x, v - 0.72, n - 0.36, 0.5, 0.22, 0.17, 0.05), 3);
      const k = (ax - 0.69) * 0.95 - (v - 0.52) * 0.3, w = (v - 0.52) * 0.95 + (ax - 0.69) * 0.3;
      add(hypot(rect(k, w, 0.16, 0.1, 0.08), n - 0.38) - 0.055, 4);
    }
    if (v < 0) {
      // The rope, twisted, and its bow.
      const r = tube(ax, v, n, [0.74, -0.24, 0.36, 0.07, 0.66, -0.48, 0.4, 0.1, 0.4, -0.67, 0.44, 0.115, 0, -0.74, 0.46, 0.1]);
      add(r < 0.06 ? r - 0.026 * sin(atan2(ax, -v) * 17 + (hypot(ax, v) - 0.75) * 14) : r, 11);
      const s = (ax - 0.26) * 0.94 - (v + 0.85) * 0.34, t = (v + 0.85) * 0.94 + (ax - 0.26) * 0.34;
      add(egg(s, t, n - 0.39, 0.24, 0.14, 0.14), 11);
      if (material() === 11 && ax > 0.14) sink(abs(t) - 0.02 - 0.05 * smooth(0, 0.14, s), 0.06, 11, 0.02);
      add(egg(x, v + 0.8, n - 0.52, 0.1, 0.12, 0.11), 11);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f1ee', glint: '#fbfaf8' } });

// --- MelonKeys: Sumo v2 --------------------------------------------------------------------------------------------------
// A bear with a patch over one eye, hair falling over the other in a loose hand of strands, a big soft muzzle,
// and both paws on the edge of the key with their claws showing.

const SUMO2_LOCKS = [
  [-0.94, 0.14, 0.1, 0.12, -0.95, -0.06, 0.14, 0.16, -0.82, -0.3, 0.26, 0.05],
  [-0.52, 0.66, 0.3, 0.06, -0.76, 0.5, 0.26, 0.18, -0.93, 0.22, 0.18, 0.12],
  [-0.04, 0.88, 0.16, 0.06, -0.2, 0.68, 0.32, 0.18, -0.46, 0.5, 0.38, 0.06],
  [-0.24, 1.02, 0.0, 0.05, -0.38, 0.92, 0.08, 0.13, -0.56, 0.78, 0.2, 0.05],
];
const SUMO2_FRINGE = [
  [-0.1, 0.12, 0.64, 0.085, 0.02, 0.34, 0.6, 0.13, 0.28, 0.54, 0.46, 0.11, 0.56, 0.7, 0.28, 0.03],
  [0.05, 0.08, 0.66, 0.085, 0.18, 0.3, 0.62, 0.12, 0.44, 0.46, 0.46, 0.11, 0.8, 0.58, 0.26, 0.03],
  [0.18, 0.12, 0.64, 0.07, 0.32, 0.3, 0.58, 0.1, 0.54, 0.36, 0.44, 0.09, 0.84, 0.36, 0.28, 0.03],
];
const SUMO2_CLAWS = [[-0.78, -0.48, 0.36, 0.6], [-0.58, -0.68, 0.46, 0.75], [-0.33, -0.86, 0.46, 0.95], [0.78, -0.1, 0.36, -0.25], [0.67, -0.36, 0.44, -0.05], [0.56, -0.62, 0.44, 0.15]];

model('ef219b5c', 'MelonKeys', 'Sumo v2', 'body face muzzle nose patch hair fringe eye iris glint ear inner paw claw tuft bib', {
  face: 'body', muzzle: 'face', hair: 'body', fringe: 'hair', ear: 'body', paw: 'body', tuft: 'claw', bib: 'hair', patch: 'body',
}, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.24, 1.2, 0.2, 0.22);
  if (b > 0.65) return b - 0.4;
  add(b, 0);
  if (v > 0.55) {
    // Ears lean apart on the crown: blunt points, open towards the front.
    for (const s of [-1, 1]) {
      const a = x - (s < 0 ? -0.62 : 0.48), p = a * 0.9 - s * (v - 0.86) * 0.44, q = (v - 0.86) * 0.9 + s * a * 0.44;
      if (hypot(p, q) > 0.6) continue;
      const e = smax(abs(p) * 0.94 + q * 0.3 - 0.22, abs(q) - 0.24, 0.2);
      add(smax(e, abs(n - 0.16) - 0.15, 0.12), 10);
      if (material() === 10) sink(disc(p - 0.03 * s, q + 0.03, 0.085, 0.13), 0.07, 11, 0.04);
    }
  }
  if (n > -0.2) {
    if (x < 0.2 && v > -0.5) for (const p of SUMO2_LOCKS) add(tube(x, v, n, p), 5);
    if (x > 0.4) add(limb(x, v, n, 0.96, 0.2, 0.14, 0.76, 0.12, 0.34, 0.15, 0.1), 14);
    if (v < -0.5) add(egg(x - 0.02, v + 0.88, n - 0.26, 0.27, 0.14, 0.2), 15);
    if (n > 0) {
      if (max(abs(x - 0.08) - 0.75, abs(v + 0.1) - 0.7) < 0) {
        melt(egg(x - 0.1, v + 0.08, n - 0.14, 0.66, 0.56, 0.28), 0.06, 1);
        // Muzzle in two cheeks under a big nose.
        melt(egg(abs(x) - 0.19, v + 0.36, n - 0.42, 0.28, 0.25, 0.26), 0.05, 2);
        melt(egg(x, v + 0.2, n - 0.46, 0.32, 0.2, 0.25), 0.08, 2);
        carve(limb(x, v, n, 0, -0.32, 0.76, 0, -0.52, 0.66, 0.02), 0.04, 2);
        add(smax(egg(x, v + 0.17, n - 0.68, 0.2, 0.165, 0.13), abs(x) * 0.75 - (v + 0.36), 0.08), 3);
        // The one eye that shows, scowling.
        const p = x - 0.46, q = v - 0.07;
        add(smax(egg(p, q, n - 0.4, 0.22, 0.2, 0.15), q - 0.13 - 0.35 * p, 0.02), 7);
        paint(max(disc(p + 0.02, q, 0.125, 0.14), 0.4 - n), 8);
        add(ball(p + 0.02, q - 0.09, n - 0.56, 0.072), 9);
      }
      // Patch, strapped up under the hair.
      if (v > -0.3 && x < 0.6) {
        const s = (x + 0.42) * 0.8 + (v - 0.14) * 0.6, t = (v - 0.14) * 0.8 - (x + 0.42) * 0.6;
        add(smax(rect(s, t, 0.4, 0.27, 0.26), abs(n - 0.4 + 0.12 * (s * s + t * t)) - 0.1, 0.07), 4);
        add(smax(rect(s - 0.62, t - 0.02, 0.36, 0.15, 0.03), b - 0.1 + 0.05 * (s - 0.4), 0.05), 4);
      }
      if (v > 0) for (const f of SUMO2_FRINGE) add(tube(x, v, n, f), 6);
    }
    // Paws: three thick fingers, a claw lying on each.
    if (v < 0.25 && abs(x) > 0.1) {
      add(x > 0 ? egg(x - 0.92, v + 0.4, n - 0.14, 0.24, 0.42, 0.32) : egg(x + 0.68, v + 0.8, n - 0.14, 0.4, 0.26, 0.32), 12);
      for (const [a, c, h, t] of SUMO2_CLAWS) {
        if (hypot(x - a, v - c) > 0.45) continue;
        const p = (x - a) * cos(t) + (v - c) * sin(t), q = (v - c) * cos(t) - (x - a) * sin(t);
        melt(a < 0 ? limb(x, v, n, a - 0.01, c - 0.01, h - 0.05, a - 0.05, c - 0.2, h - 0.16, 0.145, 0.15) : limb(x, v, n, a + 0.02, c, h - 0.05, a + 0.2, c - 0.04, h - 0.14, 0.14, 0.15), 0.05, 12);
        add(egg(p, q, n - h - 0.06, a < 0 ? 0.085 : 0.11, a < 0 ? 0.11 : 0.085, 0.08), 13);
      }
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f1ee', glint: '#fbfaf8', nose: '#1f1d21' } });

// --- MelonKeys: Rush -----------------------------------------------------------------------------------------------------
// The robot dog: helmet with a gem and round ear pads, two tall eyes that nearly touch, a muzzle as wide as the key
// with the tongue hanging out of it, and both forepaws up.

const RUSH_DOOR = [0, 0.26, 0.12, 0.42, 0.32, 0.5, 0.54, 0.42, 0.64, 0.18, 0.5, -0.1, 0, -0.1];

model('68e07c7e', 'MelonKeys', 'Rush', 'body ear inner gem pad button mask eye iris pupil nose muzzle tongue arm paw box knob foot mouth', {
  ear: 'body', inner: 'gem', pad: 'ear', mask: 'eye', arm: 'body', paw: 'muzzle', box: 'arm', knob: 'button', foot: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.9, 0.2, 1.24, 0.16, 0.2);
  if (b > 0.8) return b - 0.45;
  add(b, 0);
  paint(z - 0.22, 17);
  
  // Ear pads.
  const pv = v - 0.14, pn = n - 0.06, pr = disc(pv, pn, 0.42, 0.37);
  add(smax(pr, abs(ax - 1.0) - 0.16, 0.08), 4);
  add(smax(disc(pv, pn, 0.23, 0.2), abs(ax - 1.04) - 0.165, 0.05), 5);
  if (n > -0.3) {
    // The helmet, a thick shell that comes down to a peak between the eyes.
    if (v > -0.15) add(smax(smax(b - 0.11, n > 0 ? 0.02 - poly(ax, v, RUSH_DOOR) : -1, 0.08), -0.02 - v, 0.08), 0);
    if (v > 0.45) {
      // Ears that stand up from the edge of the crown, a block and the gem between them.
      const p = (ax - 0.42) * 0.97 - (v - 0.88) * 0.24, q = (v - 0.88) * 0.97 + (ax - 0.42) * 0.24;
      const e = smax(abs(p) * 0.92 + q * 0.44 - 0.17, -q - 0.16, 0.1) + 0.4 * max(0, q - 0.26);
      add(smax(e, abs(n - 0.34) - 0.15, 0.12), 1);
      if (material() === 1) sink(disc(p, q + 0.02, 0.075, 0.12), 0.06, 2, 0.03);
      add(box(x, v - 1.0, n - 0.14, 0.12, 0.09, 0.15, 0.05), 3);
      add(egg(x, v - 0.66, n - 0.3, 0.155, 0.155, 0.12), 3);
    }
    if (n > 0) {
      // Eyes in a heart-shaped hollow.
      add(egg(ax - 0.29, v - 0.24, n - 0.1, 0.36, 0.38, 0.2), 6);
      add(egg(ax - 0.29, v - 0.22, n - 0.25, 0.26, 0.29, 0.16), 7);
      paint(max(disc(ax - 0.2, v - 0.23, 0.105, 0.18), 0.26 - n), 8);
      paint(max(disc(ax - 0.19, v - 0.21, 0.052, 0.1), 0.26 - n), 9);
      // The whole lower face is muzzle: an upper lip from ear to ear, corners up, two soft lumps in the middle.
      melt(egg(x, v + 0.2, n - 0.12, 0.8, 0.32, 0.28), 0.03, 11);
      add(tube(ax, v, n, [0, -0.08, 0.42, 0.17, 0.32, -0.12, 0.42, 0.14, 0.62, -0.02, 0.32, 0.12, 0.88, 0.1, 0.16, 0.09]), 11);
      melt(egg(ax - 0.13, v + 0.12, n - 0.54, 0.18, 0.14, 0.16), 0.05, 11);
      add(smax(egg(x, v - 0.1, n - 0.64, 0.2, 0.14, 0.13), abs(x) * 0.7 - (v + 0.09), 0.06), 10);
    }
    if (v < 0) {
      // Lower lip and tongue.
      melt(tube(ax, v, n, [0, -0.45, 0.36, 0.1, 0.34, -0.39, 0.36, 0.085, 0.66, -0.23, 0.28, 0.07, 0.86, -0.04, 0.16, 0.05]), 0.05, 11);
      carve(tube(ax, v, n, [0, -0.3, 0.5, 0.05, 0.34, -0.265, 0.48, 0.05, 0.66, -0.13, 0.38, 0.045, 0.82, -0.01, 0.28, 0.03]), 0.02, 18);
      add(smax(tube(x, v, n, [0.02, -0.24, 0.42, 0.2, 0.03, -0.46, 0.5, 0.235, 0.04, -0.64, 0.48, 0.21]), n - 0.66, 0.08), 12);
      if (material() === 12) carve(limb(x, v, n, 0.02, -0.3, 0.7, 0.04, -0.68, 0.68, 0.03), 0.05, 12);
      // Chest box, arms and paws.
      add(box(x - 0.02, v + 0.86, n - 0.28, 0.22, 0.14, 0.16, 0.05), 15);
      add(tube(ax, v, n, [0.92, -0.4, 0.04, 0.17, 0.82, -0.6, 0.26, 0.24, 0.6, -0.76, 0.34, 0.2]), 13);
      add(egg(ax - 0.47, v + 0.8, n - 0.42, 0.23, 0.22, 0.2), 14);
      if (material() === 14 && n > 0.4) sink(abs(abs(ax - 0.42) - 0.075) - 0.014 + 0.2 * max(0, v + 0.78), 0.05, 14, 0.02);
      add(egg(ax - 0.97, v + 0.52, n - 0.36, 0.09, 0.12, 0.1), 16);
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f2ef', pupil: '#1c1b1f', mouth: '#6c3438' } });

// --- MelonKeys: Battle Kid -----------------------------------------------------------------------------------------------
// The blue bomber's helmet, its shell creased all over like old leather and drawn down to a point between the eyes: crest,
// round lamp, pads over the ears, and the collar of the suit closed under the chin.

const BATTLEKID_DOOR = [0, -0.04, 0.28, 0.15, 0.54, 0.36, 0.67, 0.14, 0.65, -0.28, 0.46, -0.52, 0, -0.62];

model('5cb3f9e6', 'MelonKeys', 'Battle Kid', 'body crest ring gem pad button face eye iris collar clasp suit knob stud lip', {
  ring: 'crest', pad: 'ring', button: 'gem', collar: 'ring', clasp: 'gem', suit: 'body', knob: 'crest', stud: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.2, 0.18, 0.22), 11);
  if (dist() > 0.8) return dist() - 0.45;
  // Folds of the suit.
  if (v < -0.6 && dist() < 0.05) swell(0.007 * sin((v - 0.16 * ax) * 34));
  // Helmet: a thick shell, cut off above the shoulders, with the face let into it.
  const shell = smax(min(wedge(x, y, z, 0.98, 0.3, 1.28, 0.36, 0.24), egg(x, v - 0.34, n - 0.02, 0.94, 0.7, 0.54)), -0.6 - v, 0.08);
  const door = n > 0 ? poly(ax, v, BATTLEKID_DOOR) - 0.02 : 1;
  let s = smax(shell, 0.02 - door, 0.06);
  if (s < 0.06) {
    const k = noise(x * 3.2 + 3, y * 3.2, z * 3.2, 5) - 0.5, j = noise(x * 3.6, y * 3.6 + 7, z * 3.6, 9) - 0.5;
    s += 0.05 * smooth(0.045, 0.0, min(abs(k), abs(j)));
  }
  add(s, 0);
  add(egg(ax - 0.84, v - 0.82, n + 0.2, 0.19, 0.19, 0.2), 12);
  // Ear pads, a ring round a button.
  const r = hypot(v + 0.02, n - 0.02);
  add(smax(r - 0.33, abs(ax - 0.96) - 0.14, 0.07), 4);
  add(smax(r - 0.17, abs(ax - 1.0) - 0.15, 0.05), 5);
  if (n > 0) {
    if (door < 0.2) {
      melt(egg(x, v + 0.14, n - 0.03, 0.72, 0.68, 0.36), 0.01, 6);
      melt(egg(x, v + 0.16, n - 0.36, 0.08, 0.05, 0.05), 0.08, 6);
      // Eyes run up under the visor; one corner of the mouth is higher.
      const p = ax - 0.36, q = v - 0.0;
      add(smax(egg(p, q, n - 0.31, 0.24, 0.26, 0.13), door + 0.01, 0.02), 7);
      paint(max(disc(p + 0.05, q - 0.01, 0.11, 0.165), 0.32 - n), 8);
      if (material() === 6 && dist() < 0.04) paint(tube(x, v, n, [-0.14, -0.36, 0.38, 0.02, 0.02, -0.36, 0.39, 0.026, 0.16, -0.32, 0.37, 0.02]), 14);
    }
    if (v > 0.2) {
      const q = hypot(x, v - 0.5);
      add(smax(q - 0.26 + 0.012 * cos(6 * atan2(v - 0.5, x)), abs(n - 0.47) - 0.14, 0.06), 2);
      add(ball(x, v - 0.5, n - 0.6, 0.12), 3);
      add(egg(x - 0.5, v - 0.6, n - 0.44, 0.09, 0.065, 0.07), 13);
    }
    // Collar with its clasp.
    if (v < 0) {
      add(tube(ax, v, n, [0, -0.62, 0.34, 0.11, 0.26, -0.6, 0.36, 0.12, 0.5, -0.47, 0.36, 0.12, 0.68, -0.2, 0.3, 0.07]), 9);
      add(smax(poly(ax, v, [0.2, -0.56, 0.62, -0.4, 0.74, -0.68, 0.5, -0.74, 0.3, -0.68]) - 0.03, abs(n - 0.24) - 0.12, 0.05), 9);
      add(smax(poly(ax, v, [0, -0.62, 0.16, -0.68, 0.16, -0.75, 0, -0.83]) - 0.03, abs(n - 0.4) - 0.13, 0.05), 10);
    }
  }
  // Crest: a blunt wedge standing on the crown.
  if (v > 0.6) add(smax(poly(x, v, [-0.2, 0.8, -0.27, 0.98, -0.12, 1.12, 0.16, 1.12, 0.27, 0.98, 0.2, 0.8]) - 0.03, abs(n - 0.16) - 0.2, 0.06), 1);
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f2ef', iris: '#1d1c20', lip: '#a86c58' } });

// --- MelonKeys: Little One -----------------------------------------------------------------------------------------------
// A floating guide with a pillow of hair: round ringed eyes, both fists held under the nose with the cuffs spilling out below,
// a star clipped on one side, and a question mark standing on the band across the crown.

const LITTLEONE_HOOK = [-0.16, 0.78, 0.52, 0.07, -0.08, 0.92, 0.5, 0.08, 0.07, 0.94, 0.5, 0.085, 0.17, 0.82, 0.52, 0.085, 0.1, 0.7, 0.56, 0.08, 0.0, 0.64, 0.58, 0.075, -0.01, 0.56, 0.6, 0.07];
const LITTLEONE_STAR = [0, 0.23, 0.065, 0.065, 0.2, 0.05, 0.075, -0.06, 0.06, -0.38, -0.05, -0.08, -0.2, 0.0, -0.07, 0.07];

model('c6ed65c0', 'MelonKeys', 'Little One', 'body face brow eye lens glint cheek nose hand cuff robe star hat mark foot', {
  brow: 'body', hand: 'face', cheek: 'nose', cuff: 'mark', foot: 'mark', hat: 'mark',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const pillow = smax(wedge(x, y, z, 0.96, 0.4, 1.3, 0.2, 0.36), hypot(x * 0.8, y * 0.8, (z - 0.5) * 0.5) - 1.04, 0.2);
  add(pillow, 10);
  if (dist() > 0.8) return dist() - 0.5;
  // Hair over everything above the shoulders, in swept tufts at the back corners.
  add(smax(egg(x, v - 0.22, n + 0.16, 1.02, 0.86, 0.6), -0.36 - v + 0.2 * n, 0.08), 0);
  if (v > 0) {
    melt(limb(ax, v, n, 0.56, 0.7, 0.04, 0.9, 0.88, -0.12, 0.3, 0.1), 0.1, 0);
    melt(limb(ax, v, n, 0.76, 0.3, 0.04, 1.02, 0.42, -0.1, 0.28, 0.1), 0.08, 0);
  }
  if (n > -0.2) {
    add(smax(egg(x, v + 0.06, n - 0.02, 0.96, 0.74, 0.46), rect(x, v + 0.04, 0.74, 0.5, 0.4), 0.06), 1);
    if (n > 0) {
      // Eyes: a dark ring in a wide iris, light in the middle and along the lower edge.
      const p = ax - 0.36, q = v - 0.02, r = hypot(p, q);
      add(egg(p, q, n - 0.38, 0.23, 0.235, 0.11), 3);
      if (material() === 3 && n > 0.38) {
        if (r < 0.15) paint(-1, r < 0.07 ? 5 : 4);
        else if (q < -0.11) paint(r - 0.205, 5);
      }
      add(tube(ax, v, n, [0.12, 0.18, 0.46, 0.03, 0.28, 0.31, 0.47, 0.045, 0.46, 0.29, 0.43, 0.045, 0.62, 0.12, 0.36, 0.03]), 2);
      add(egg(ax - 0.43, v + 0.31, n - 0.4, 0.13, 0.09, 0.07), 6);
      melt(egg(x, v + 0.24, n - 0.46, 0.16, 0.08, 0.08), 0.06, 1);
      add(egg(x, v + 0.29, n - 0.52, 0.125, 0.085, 0.09), 7);
    }
    if (v < 0) {
      // Cuffs in three scallops a side, then the fists.
      add(egg(ax - 0.2, v + 0.64, n - 0.34, 0.2, 0.2, 0.18), 9);
      add(egg(ax - 0.42, v + 0.64, n - 0.32, 0.19, 0.19, 0.17), 9);
      add(egg(ax - 0.62, v + 0.6, n - 0.26, 0.14, 0.15, 0.15), 9);
      add(egg(ax - 0.165, v + 0.48, n - 0.5, 0.17, 0.135, 0.14), 8);
      if (material() === 8 && v < -0.48) sink(abs(every(ax - 0.165, 3, 0.09)) - 0.012, 0.03, 8, 0.02);
      add(egg(ax - 0.14, v + 0.95, n - 0.22, 0.16, 0.09, 0.14), 14);
    }
    // Hair falling past the cheeks, its ends curling in, and one long point between the eyes.
    if (v < 0.75) {
      add(tube(ax, v, n, [0.5, 0.52, 0.3, 0.16, 0.8, 0.2, 0.28, 0.18, 0.86, -0.12, 0.32, 0.18, 0.74, -0.4, 0.38, 0.12, 0.52, -0.5, 0.42, 0.02]), 0);
      if (v > 0) {
        add(tube(x, v, n, [0.0, 0.6, 0.34, 0.2, 0.05, 0.36, 0.5, 0.12, 0.07, 0.1, 0.56, 0.02]), 0);
        add(tube(x, v, n, [-0.2, 0.6, 0.34, 0.18, -0.46, 0.4, 0.4, 0.12, -0.62, 0.14, 0.38, 0.03]), 0);
        add(tube(x, v, n, [0.26, 0.6, 0.34, 0.18, 0.48, 0.38, 0.42, 0.12, 0.64, 0.12, 0.38, 0.03]), 0);
      }
    }
    if (v > 0) {
      add(smax(poly(x - 0.62, v - 0.44, LITTLEONE_STAR) - 0.02, abs(n - 0.42) - 0.12, 0.05), 11);
      // The band, turned up at both ends, and the mark on it.
      if (v > 0.5) add(tube(x, v, n, [-0.66, 1.02, 0.02, 0.05, -0.34, 0.9, 0.22, 0.18, 0, 0.86, 0.3, 0.21, 0.36, 0.9, 0.24, 0.18, 0.74, 0.97, 0.06, 0.08]), 12);
      add(tube(x, v, n, LITTLEONE_HOOK), 13);
      add(box(x + 0.02, v - 0.39, n - 0.6, 0.09, 0.075, 0.08, 0.04), 13);
    }
  }
  return dist();
}, { step: 0.6, defaults: { lens: '#1b1a20', glint: '#f2f1f4' } });

// --- Resin Party: Microdose V2 -------------------------------------------------------------------------------------------
// A clear key with a flat picture of a capsule cast in under the top: two colors, one outline, a gleam on the upper half.

model('e03b079d', 'Resin Party', 'Microdose V2', 'body skirt rim pill half gleam', { skirt: 'body', gleam: 'rim' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.06, 0.05, 1.08), 0);
  if (z < 0.98) paint(-1, 1);
  else {
    // p runs across the capsule, q along it.
    const u = x, w = y - 0.04, p = (u - w) * 0.707, q = (u + w) * 0.707, d = line(p, q, 0, -0.38, 0, 0.38, 0.3);
    if (d < 0) paint(-1, d > -0.075 || abs(q) < 0.035 ? 2 : q > 0 ? 3 : 4);
    paint(min(line(p, q, -0.13, 0.38, -0.09, 0.49, 0.045), line(p, q, -0.09, 0.49, 0.02, 0.54, 0.045)), 5);
  }
  return dist();
}, { step: 0.85 });

// --- KeyKollectiv: Snackeys Series 1: Fruit ------------------------------------------------------------------------------
// A plain key poured in layers like a slice of fruit: rind at the foot, flesh above it, the seeds hanging in the top.

model('3526b2ba', 'KeyKollectiv', 'Snackeys Series 1 - Fruit', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.09, 0.07, 1.16), 0);
  return dist();
}, { name: 'Snackeys Series 1: Fruit', step: 0.85 });
