// Sculpts modelled by eye from archive photos, like those in models14.js: the last of the archive, many of them
// mixed bags with a shape for each cap. This set is in models80.js to models89.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, posts, strands, bowTie, tri, bones } from '../parts.js';
import { onKey, face, across, along, traced } from '../art/faces.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { borrow, lend } from '../borrow.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sign, PI } = Math;

// --- Bro Caps: Froper ---------------------------------------------------------------------------------
// A frog deep in a hooded cloak: only its wide mouth looks out, the upper jaw round, the lower one running to a point.
// The cloak falls in long folds beside the opening, its hem curls in at the two near corners, and the maker's oval badge sits on the back.
// Four of them have something painted on the frog: a cross, two stripes, the marks of a mask, or stars.

const h19Hem = [-0.5, 0.5, 0, 0.5, 0.36, 0.45, 0.62, 0.28, 0.76, 0, 0.79, -0.34, 0.72, -0.62, 0.57, -0.74, 0.46, -0.64, 0.3, -0.77, 0, -0.83, -0.5, -0.83];
const h19Star = (u, v, r) => { const s = (2 * PI) / 5; let a = atan2(u, v); a = abs(a - s * round(a / s)); const h = hypot(u, v); return h * cos(a) * 0.62 + h * sin(a) * 0.78 - r; };

const h19Froper = (mark) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, edge = 0.5 + 0.2 * smooth(-0.3, 0.6, v);
  begin();
  add(smax(smax(cap(x, y, z, 0.9, 0.36, 0, 1.62), n - edge, 0.26), hypot(x * 0.84, (y - 0.04) * 0.84, z * 0.4) - 1.01, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (y > 0.3 && z > 0.8) { const b = disc(x, (y - 0.62) * 0.7 - (z - 1.32) * 0.7, 0.38, 0.19); add(max(b, dist() - 0.05 + 0.03 * smooth(0.02, 0.04, abs(b + 0.07))), 0); }
  if (n > -0.3) {
    const e = poly(ax, v, h19Hem);
    if (e > 0 && dist() < 0.1) swell(0.034 * sin(e * 26 + 1.4 * v) * smooth(0.04, 0.12, e) * smooth(0.42, 0.26, e) * smooth(0.36, 0.62, ax) * smooth(-0.6, 0, v));
    melt(hypot(e - 0.03, n - edge + 0.02) - 0.065, 0.08, 0);
    carve(max(e, -0.12 - n), 0.05, 0);
    if (e < 0.05) {
      // The frog: one egg, narrowing below the mouth, with a wedge cut out of it.
      const low = max(0, -v - 0.12), q = ax * (1 + 0.85 * low);
      const d = egg(q, v + 0.14, n - 0.25, 0.78, v > -0.14 ? 0.57 : 0.66, 0.68) * 0.82, t = 1 - (ax / 0.66) ** 2;
      melt(d, 0.02, 1);
      carve(max(v + 0.11 - 0.03 * t, -0.14 - 0.22 * t - v, -egg(ax, v + 0.14, n - 0.15, 0.72, 0.54, 0.47)), 0.03, 2);
      if (material() === 2) paint(ax - 0.36, 3);
      if (material() === 1 && mark) mark(x, v, n);
    }
  }
  return dist();
};

model('49a22d03', 'Bro Caps', 'Froper', 'body skin mouth tongue mark slit', { skin: 'body', mouth: 'skin', tongue: 'mouth', mark: 'skin', slit: 'mark' }, h19Froper(), { step: 0.5, shapes: {
  // A cross high on the head.
  cross: { map: h19Froper((x, v) => paint(min(line(x, v, -0.15, 0.06, 0.15, 0.34, 0.045), line(x, v, -0.15, 0.34, 0.15, 0.06, 0.045)), 4)), step: 0.7, of: (name, at) => at === 20 },
  // Two stripes running back over the head.
  stripes: { map: h19Froper((x, v) => paint(max(abs(abs(x) - 0.17) - 0.03 - 0.12 * (v - 0.08), 0.08 - v), 4)), step: 0.7, of: (name, at) => at === 23 },
  // Marks of a mask: two spikes pointing down to the mouth, a small dark slit on the lower jaw.
  mask: { map: h19Froper((x, v) => { paint(max(abs(abs(x) - 0.31) - 0.26 * (v - 0.04), 0.05 - v), 4); paint(disc(x, v + 0.5, 0.11, 0.04), 5); }), step: 0.7, of: (name, at) => at === 24 },
  // Stars, two on each jaw.
  stars: { map: h19Froper((x, v) => paint(min(h19Star(abs(x) - 0.3, v - 0.16, 0.075), h19Star(abs(x) - 0.3, v + 0.44, 0.09)), 4)), step: 0.7, of: (name, at) => at === 10 },
} });

// --- Bro Caps: Gramms ---------------------------------------------------------------------------------
// An old lady with a face as wide as the key: a huge combed-up pile of hair, a great nose with folds beside it, a wart
// between heavy-lidded eyes, a thin sour mouth, ball earrings, and a dress with a dark collar and a round brooch.
// The other one wears the same face painted as a white mask: dark ovals for eyes, a dash and a drop under each.

const h19Gramms = (mask) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(cap(x, y, z, 0.88, 0.2, 0, 1.1), n - 0.3, 0.12), y - 0.1, 0.02), 0);
  if (n > 0) paint(-0.84 - v + 0.1 * ax, 1);
  // Hair: combed back from the face in fine strands, right down to the back of the key.
  const h = smax(smax(smin(egg(x, y - 0.14, z - 0.8, 1.02, 0.88, 0.86), cap(x, y, z, 0.96, 0.3, 0, 1.0) - 0.03, 0.2), n - 0.26 - 0.44 * smooth(0.45, 0.9, v), 0.14), max(-z, -0.2 - y - 0.5 * (z - 0.3)), 0.06);
  if (h < 0.1) add((h + 0.016 * sin(atan2(v + 0.1, x) * 34 + 1.2 * sin(n * 3)) * smooth(0.35, 0.65, hypot(x, v))) * 0.85, 2); else add(h - 0.03, 2);
  // Ears with their earrings.
  melt(egg(ax - 0.86, v - 0.08, n - 0.26, 0.12, 0.19, 0.12), 0.03, 3);
  add(ball(ax - 0.86, v + 0.2, n - 0.34, 0.155), 11);
  add(egg(x - 0.03, v + 0.72, n - 0.34, 0.17, 0.13, 0.13), 10);
  if (n > 0.1) {
    let d = smin(egg(x, v - 0.1, n - 0.3, 0.8, 0.56, 0.38), egg(x, v + 0.24, n - 0.32, 0.6, 0.38, 0.36), 0.16);
    if (d < 0.3) {
      d = smax(d, -egg(ax - 0.37, v - 0.26, n - 0.74, 0.23, 0.17, 0.16), 0.08);          // sockets
      d = smin(d, limb(ax, v, n, 0.16, 0.4, 0.62, 0.6, 0.42, 0.46, 0.075, 0.06), 0.1);     // brow
      d = smin(d, tube(x, v, n, [0.02, 0.3, 0.64, 0.08, 0.03, 0.12, 0.78, 0.13, 0.04, 0.0, 0.84, 0.165]), 0.1);
      d = smin(d, egg(abs(x - 0.03) - 0.16, v + 0.02, n - 0.72, 0.12, 0.09, 0.11), 0.05);
      d = smin(d, limb(ax, v, n, 0.26, -0.06, 0.64, 0.46, -0.4, 0.5, 0.05, 0.075), 0.08);  // folds
      d = smin(d, egg(x - 0.02, v + 0.33, n - 0.62, 0.3, 0.13, 0.1), 0.06);
      d = smax(d, -(abs(hypot(x - 0.02, v + 0.82) - 0.5) + max(0, ax - 0.3, 0.55 - n) - 0.03), 0.03);
      d = smin(d, egg(x, v + 0.54, n - 0.56, 0.2, 0.12, 0.13), 0.08);
      add(d * 0.85, 3);
      if (mask) {
        if (material() === 3) {
          paint(disc((ax - 0.39) * 0.94 + (v - 0.24) * 0.34, (v - 0.24) * 0.94 - (ax - 0.39) * 0.34, 0.2, 0.125), 13);
          paint(line(ax, v, 0.33, 0.05, 0.47, 0.04, 0.032), 13);
          paint(poly(ax, v, [0.28, -0.02, 0.5, -0.02, 0.44, -0.18, 0.33, -0.34, 0.35, -0.16]), 14);
          paint(poly(ax, v, [0.34, 0.42, 0.52, 0.42, 0.42, 0.55]), 14);
          paint(line(x, v, -0.08, -0.52, 0.12, -0.52, 0.035), 13);
          paint(line(x, v, -0.07, -0.61, 0.11, -0.61, 0.035), 14);
        }
      } else {
        const e = egg(ax - 0.38, v - 0.25, n - 0.58, 0.19, 0.12, 0.11), g = v - 0.25 - 0.09 + 1.6 * (ax - 0.38) ** 2;
        if (material() === 3) paint(max(disc(ax - 0.38, v - 0.27, 0.25, 0.19), 0.24 - v), 4);
        add(e, 5);
        if (material() === 5) { paint(disc(x - sign(x) * 0.36, v - 0.27, 0.085, 0.09), 6); paint(disc(x - sign(x) * 0.36, v - 0.27, 0.045, 0.05), 7); paint(-g, 8); }
        add(ball(x - 0.01, v - 0.42, n - 0.7, 0.085), 9);
        if (material() === 3) paint(disc(x - 0.02, v + 0.33 + 0.9 * x * x, 0.3, 0.09), 12);
      }
    }
  }
  return dist();
};

model('c9010328', 'Bro Caps', 'Gramms', 'body collar hair skin shade white iris pupil lash wart gem pearl lip hole mark', { collar: 'body', hair: 'body', shade: 'skin', lash: 'pupil', wart: 'skin', gem: 'body', pearl: 'body', lip: 'skin', hole: 'pupil', mark: 'shade' }, h19Gramms(false), { step: 0.6, defaults: { white: '#f0eeea', pupil: '#1c1b1f', iris: '#5a3418' }, shapes: {
  mask: { map: h19Gramms(true), step: 0.6, of: (name, at) => at === 0 },
} });

// --- Bro Caps: Miscellaneous ----------------------------------------------------------------------------
// Prototypes and first casts. The base is Vlad: a bald brute of a vampire, brows pulled down to the nose, ears coming to a
// point, folds running round a wide open snarl with two pairs of fangs.

/** Head on a key: a block with a leaning front, rounded off at the top. */
const h19Head = (x, y, z, top, soft, h, cut, R, dome = 9) => smax(smax(smax(cap(x, y, z, top, soft, 0, h), (z - 0.6) * C - y * S - cut, 0.26), hypot(x, y - 0.04, z * 0.46) - R, 0.2), hypot(x, max(0, z - 0.62) * 1.1, max(0, y - 0.1) * 0.7) - dome, 0.12);

/** All that stands out from such a face lies inside this egg: away from it and from the block nothing else needs measuring. */
const h19Far = (x, v, n, a, b, c) => min(dist(), egg(x, v - 0.02, n - 0.36, a, b, c) * 0.8);

const h19Vlad = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(h19Head(x, y, z, 0.96, 0.3, 1.7, 0.48, 1.18, 0.98), 0);
  if (dist() > 0.5) return dist() - 0.3;
  melt(limb(ax, y, z, 0.9, 0.1, 0.56, 1.02, 0.34, 1.06, 0.16, 0.03), 0.06, 0);
  if (z < 0.5) paint(max(v + 0.86 - 0.25 * x * x, y - 0.3), 4);
  carve(limb(ax, y, z, 1.0, -0.04, 0.62, 1.08, 0.18, 0.92, 0.08, 0.02), 0.04, 0);
  const far = h19Far(x, v, n, 1.0, 1.12, 0.74);
  if (far > 0.1) return far;
  if (n > 0.1) {
    melt(egg(x, v - 0.16, n - 0.2, 0.88, 0.92, 0.46), 0.1, 0);
    melt(egg(x, v + 0.32, n - 0.42, 0.64, 0.46, 0.34), 0.08, 0);
    // Folds beside the nose and round the mouth.
    melt(tube(ax, v, n, [0.18, 0.12, 0.74, 0.06, 0.46, 0, 0.74, 0.085, 0.62, -0.34, 0.62, 0.085, 0.46, -0.68, 0.58, 0.06]), 0.05, 0);
    melt(tube(ax, v, n, [0.46, 0.18, 0.66, 0.05, 0.74, 0.04, 0.52, 0.07, 0.84, -0.36, 0.42, 0.07, 0.62, -0.8, 0.42, 0.05]), 0.05, 0);
    // Eyes under a scowl.
    if (v > -0.05) {
    carve(egg(ax - 0.36, v - 0.36, n - 0.8, 0.24, 0.13, 0.2), 0.06, 0);
    add(egg(ax - 0.37, v - 0.35, n - 0.62, 0.16, 0.095, 0.09), 1);
    if (material() === 1) paint(disc(ax - 0.35, v - 0.36, 0.055, 0.06), 2);
    melt(tube(ax, v, n, [0.09, 0.42, 0.78, 0.09, 0.34, 0.56, 0.72, 0.1, 0.6, 0.6, 0.54, 0.07]), 0.08, 0);
    carve(tube(ax, v, n, [0.06, 0.5, 0.8, 0.03, 0.12, 0.72, 0.74, 0.03, 0.16, 0.92, 0.66, 0.015]), 0.04, 0);
    carve(tube(ax, v, n, [0.26, 0.64, 0.76, 0.025, 0.36, 0.8, 0.68, 0.025, 0.42, 0.96, 0.58, 0.015]), 0.04, 0);
    }
    // A broad nose.
    if (ax < 0.5 && v > -0.35) {
    melt(tube(x, v, n, [0, 0.36, 0.74, 0.07, 0, 0.16, 0.84, 0.11, 0, 0.05, 0.88, 0.15]), 0.06, 0);
    melt(egg(ax - 0.16, v - 0.02, n - 0.8, 0.1, 0.09, 0.1), 0.03, 0);
    carve(ball(ax - 0.09, v + 0.08, n - 0.94, 0.05), 0.03, 2);
    }
    // The snarl.
    const m = rect(x, v + 0.36 - 0.12 * x * x, 0.42, 0.21, 0.15);
    if (m < 0.2) {
      melt(hypot(m - 0.02, n - 0.74 + 0.4 * x * x) - 0.05, 0.05, 0);
      carve(max(m, 0.5 - n), 0.03, 2);
      add(box(every(x, 6, 0.105), v + 0.25, n - 0.64 + 0.3 * x * x, 0.045, 0.1, 0.06, 0.03), 3);
      add(box(every(x, 6, 0.1), v + 0.48, n - 0.62 + 0.3 * x * x, 0.042, 0.085, 0.06, 0.03), 3);
      add(limb(ax, v, n, 0.33, -0.18, 0.66, 0.31, -0.44, 0.74, 0.065, 0.015), 3);
      add(limb(ax, v, n, 0.24, -0.56, 0.66, 0.24, -0.33, 0.74, 0.06, 0.015), 3);
    }
    melt(egg(x, v + 0.74, n - 0.52, 0.28, 0.13, 0.15), 0.05, 0);
    if (dist() < 0.04 && material() === 0) swell(0.007 * sin(44 * v + 3 * sin(3 * x)) * smooth(0.68, 0.8, v) * smooth(0.3, 0.45, n) + 0.012 * sin(hypot(x, v + 0.3) * 44) * smooth(0.35, 0.5, ax) * smooth(0.3, 0.1, v));
  }
  return dist();
};

// A dead face stretched over a square block: slack lids, a rotted nose, the upper teeth bare, a slit across the lower lip,
// one cheek hanging in cords and the other eaten through. The front of the key below the chin is full of holes.
const h19Brototype = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(h19Head(x, y, z, 0.96, 0.2, 1.62, 0.48, 1.26, 1.04), 0);
  if (dist() > 0.4) return dist() - 0.25;
  melt(egg(ax - 0.95, y - 0.12, z - 0.66, 0.09, 0.17, 0.26), 0.05, 0);
  carve(egg(ax - 1.04, y - 0.06, z - 0.7, 0.06, 0.08, 0.15), 0.03, 2);
  if (z < 0.4 && y < -0.7) { const w = every(x + (floor(z / 0.13) & 1) * 0.1, 9, 0.2); carve(hypot(w, z - (floor(z / 0.13) + 0.5) * 0.13, y + 1.0) - 0.052, 0.02, 2); }
  const far = h19Far(x, v, n, 1.0, 1.12, 0.6);
  if (far > 0.1) return far;
  if (n > 0.1) {
    melt(egg(x, v - 0.1, n - 0.2, 0.86, 0.9, 0.42), 0.1, 0);
    carve(egg(ax - 0.38, v - 0.26, n - 0.74, 0.27, 0.17, 0.18), 0.07, 0);
    melt(egg(ax - 0.38, v - 0.25, n - 0.56, 0.21, 0.13, 0.12), 0.03, 0);
    carve(max(abs(v - 0.23 + 0.5 * (ax - 0.38) ** 2) - 0.028, abs(ax - 0.38) - 0.17, 0.6 - n), 0.02, 2);
    melt(limb(ax, v, n, 0.12, 0.42, 0.72, 0.64, 0.5, 0.5, 0.09, 0.07), 0.06, 0);
    carve(limb(ax, v, n, 0.06, 0.44, 0.76, 0.12, 0.72, 0.66, 0.03, 0.015), 0.04, 0);
    melt(tube(x, v, n, [0, 0.34, 0.66, 0.07, 0, 0.1, 0.74, 0.09, 0, -0.04, 0.72, 0.1]), 0.08, 0);
    carve(egg(ax - 0.1, v + 0.1, n - 0.74, 0.065, 0.11, 0.16), 0.03, 2);
    melt(egg(ax - 0.6, v + 0.02, n - 0.46, 0.2, 0.12, 0.16), 0.08, 0);
    // Cords on one cheek, pits in the other.
    if (x > 0) for (let i = 0; i < 3; i++) carve(tube(x, v, n, [0.44 + i * 0.13, -0.16 + 0.03 * i, 0.68 - 0.1 * i, 0.03, 0.5 + i * 0.12, -0.44, 0.63 - 0.1 * i, 0.045, 0.46 + i * 0.12, -0.8, 0.6 - 0.1 * i, 0.02]), 0.03, 2);
    else { carve(ball(x + 0.52, v + 0.2, n - 0.64, 0.08), 0.03, 2); carve(ball(x + 0.68, v + 0.36, n - 0.52, 0.08), 0.03, 2); carve(ball(x + 0.42, v + 0.32, n - 0.68, 0.05), 0.03, 2); carve(ball(x + 0.66, v + 0.1, n - 0.56, 0.06), 0.03, 2); }
    // Bare upper teeth over a thin lip with a cut in it.
    melt(egg(x + 0.02, v + 0.46, n - 0.42, 0.5, 0.3, 0.28), 0.06, 0);
    carve(max(rect(x + 0.02, v + 0.42, 0.42, 0.12, 0.08), 0.58 - n), 0.02, 2);
    add(box(every(x + 0.02, 7, 0.115), v + 0.41, n - 0.64 + 0.5 * x * x, 0.05, 0.11, 0.06, 0.03), 3);
    melt(tube(x, v, n, [-0.44, -0.5, 0.56, 0.05, 0, -0.6, 0.7, 0.075, 0.42, -0.52, 0.56, 0.05]), 0.03, 0);
    melt(egg(x, v + 0.84, n - 0.48, 0.3, 0.14, 0.14), 0.06, 0);
    carve(limb(x, v, n, 0.12, -0.58, 0.76, -0.12, -0.86, 0.64, 0.03, 0.02), 0.03, 2);
  }
  if (dist() < 0.05 && material() === 0) {
    const w = noise(x * 10, v * 5, n * 7, 3);
    swell(0.034 * (w - 0.5) + 0.008 * sin(40 * v + 4 * sin(3 * x)) * smooth(0.55, 0.7, v));
    if (w < 0.3) paint(-1, 2);
    if (z < 0.42 && y < -0.7) paint(-1, 4);
  }
  return dist();
};

// The painted one: a grey skull with no jaw, half buried in brown earth. One socket is black and its eye hangs out of it
// on a cord, the other still stares.
const h19Proto = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.9, 0.08, 0, 0.56), 0);
  if (dist() > 1.3) return dist() - 1.1;
  melt(egg(x, y - 0.42, z - 0.46, 0.9, 0.52, 0.6), 0.1, 0);
  melt(min(ball(ax - 0.84, y + 0.46, z - 0.6, 0.2), ball(ax - 0.88, y - 0.05, z - 0.6, 0.2)), 0.08, 0);
  if (dist() < 0.12) swell(0.12 * (noise(x * 6, y * 6, z * 6, 5) - 0.5));
  let d = smin(egg(x, v - 0.42, n - 0.34, 0.84, 0.7, 0.62), egg(x, v + 0.12, n - 0.46, 0.64, 0.54, 0.42), 0.16);
  if (d < 0.3) {
    d = smin(d, limb(ax, v, n, 0.36, -0.14, 0.74, 0.66, 0.02, 0.5, 0.1, 0.1), 0.1);
    d = smin(d, limb(ax, v, n, 0.08, 0.24, 0.86, 0.58, 0.22, 0.68, 0.09, 0.08), 0.08);
    d = smin(d, egg(ax - 0.84, v - 0.2, n - 0.22, 0.1, 0.18, 0.12), 0.04);
    add(d, 1);
    carve(egg(x + 0.35, v - 0.0, n - 0.8, 0.2, 0.15, 0.3), 0.02, 2);
    carve(egg(x - 0.35, v - 0.04, n - 0.86, 0.19, 0.14, 0.2), 0.04, 1);
    add(egg(x - 0.35, v - 0.03, n - 0.72, 0.17, 0.12, 0.1), 3);
    if (material() === 3) { paint(disc(x - 0.35, v - 0.03, 0.09), 4); paint(disc(x - 0.35, v - 0.03, 0.048), 5); }
    carve(max(poly(ax, v, [-0.05, -0.12, 0.04, -0.12, 0.13, -0.34, 0.06, -0.38, 0, -0.33, -0.05, -0.33]), 0.5 - n), 0.02, 2);
    if (material() === 1 && dist() < 0.05) swell(0.02 * (noise(x * 8, v * 8, n * 8, 3) - 0.5));
    const q = v + 0.63 - 0.45 * x * x;
    add(box(every(x, 9, 0.115), q, n - 0.76 + 0.45 * x * x, 0.05, 0.095, 0.08, 0.025), 6);
  }
  if (x < 0) {
    add(tube(x, v, n, [-0.36, 0.0, 0.74, 0.08, -0.41, -0.16, 0.9, 0.075, -0.42, -0.4, 0.92, 0.07]), 7);
    add(ball(x + 0.43, v + 0.55, n - 0.88, 0.145), 3);
    if (material() === 3) paint(ball(x + 0.49, v + 0.6, n - 1.0, 0.09), 5);
  }
  return dist();
};

// Torb: a dwarf smith in a steel helmet with a raised brim, a riveted patch over one eye, a potato nose, bushy brows, and
// moustache and beard in big rounded locks that fill the front of the key; a red plate under the beard and a red badge behind.
const h19Torb = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(h19Head(x, y, z, 0.94, 0.26, 1.5, 0.24, 1.2), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (n < 0.34) paint(max(0.5 - z, -0.1 - y), 1);
  if (z < 0.46 && dist() < 0.05) swell(0.02 * smooth(0.03, 0.06, abs(z - 0.24)));
  add(box(x, y + 0.98, z - 0.16, 0.34, 0.06, 0.15, 0.05), 9);
  if (y > 0.5) add(smax(disc(x, z - 0.86, 0.3, 0.24), dist() - 0.04, 0.03), 9);
  const r = disc(x, v + 0.02, 0.96, 0.9);
  add(smax(smax(abs(r + 0.02) - 0.075, abs(n - 0.36) - 0.24, 0.05), -0.16 - v, 0.05), 1);
  add(smax(smax(egg(x, y - 0.14, z - 0.82, 0.97, 0.88, 0.86), n - 0.34, 0.08), 0.5 - z, 0.04), 1);
  const far = h19Far(x, v + 0.12, n, 1.08, 1.14, 0.7);
  if (far > 0.1) return far;
  if (n > 0) {
    let d = smax(egg(x, v - 0.16, n - 0.26, 0.76, 0.66, 0.38), r + 0.06, 0.05);
    d = smin(d, tube(x, v, n, [0, 0.36, 0.62, 0.08, 0, 0.16, 0.76, 0.12, 0, 0.06, 0.82, 0.155]), 0.08);
    d = smin(d, egg(ax - 0.15, v - 0.04, n - 0.74, 0.1, 0.09, 0.1), 0.04);
    d = smin(d, egg(x, v + 0.32, n - 0.46, 0.34, 0.28, 0.24), 0.06);
    d = smax(d, -egg(x - 0.38, v - 0.27, n - 0.74, 0.18, 0.12, 0.16), 0.05);
    add(d, 2);
    carve(ball(ax - 0.075, v + 0.06, n - 0.92, 0.045), 0.02, 2);
    // Open mouth: teeth above, a heavy lip below.
    carve(max(disc(x, v + 0.22, 0.25, 0.11), 0.5 - n), 0.03, 8);
    add(box(every(x, 5, 0.09), v + 0.19, n - 0.66, 0.04, 0.07, 0.05, 0.025), 5);
    add(tube(x, v, n, [-0.25, -0.31, 0.64, 0.06, 0, -0.37, 0.74, 0.095, 0.25, -0.31, 0.64, 0.06]), 6);
    // One eye, one patch.
    add(egg(x - 0.37, v - 0.26, n - 0.54, 0.14, 0.085, 0.09), 7);
    if (material() === 7) paint(disc(x - 0.35, v - 0.26, 0.055, 0.065), 8);
    const p = (x + 0.36) * 0.94 - (v - 0.28) * 0.34, q = (v - 0.28) * 0.94 + (x + 0.36) * 0.34;
    add(smax(rect(p, q, 0.26, 0.2, 0.09), abs(n - 0.66 + 0.4 * p * p) - 0.09, 0.05), 4);
    carve(ball(abs(p) - 0.15, q - 0.06 * sign(p), n - 0.72, 0.035), 0.01, 8);
    // Hair: brows, moustache, beard.
    let h = min(tube(ax, v, n, [0.17, 0.44, 0.72, 0.065, 0.36, 0.55, 0.68, 0.09, 0.6, 0.5, 0.54, 0.07]), tube(ax, v, n, [0.24, -0.1, 0.78, 0.075, 0.46, -0.16, 0.76, 0.12, 0.7, -0.12, 0.6, 0.12, 0.9, -0.02, 0.46, 0.07]));
    h = min(h, egg(ax - 0.5, v + 0.56, n - 0.42, 0.38, 0.3, 0.36), egg(ax - 0.24, v + 0.82, n - 0.42, 0.3, 0.26, 0.32), egg(ax - 0.84, v + 0.46, n - 0.16, 0.26, 0.34, 0.34));
    h = min(h, egg(ax - 0.62, v + 0.84, n - 0.26, 0.28, 0.24, 0.3));
    add(smax(h, -egg(x, v + 0.32, n - 0.8, 0.33, 0.24, 0.4), 0.06), 3);
  }
  return dist();
};

// Swine: a boar's face squeezed onto the top of a square block of clay, ears at the two far corners, a wrinkled brow,
// eyes screwed up, a big round snout, short tusks and a double chin.
const h19Swine = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(h19Head(x, y, z, 0.95, 0.08, 1.4, 0.38, 1.32), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (dist() < 0.05) swell(0.006 * sin(x * 30 + 3 * sin(z * 4) + 20 * y) * smooth(0.4, 0.1, n));
  melt(limb(ax, v, n, 0.62, 0.56, 0.4, 0.84, 1.0, 0.62, 0.27, 0.02), 0.06, 0);
  carve(limb(ax, v, n, 0.58, 0.52, 0.66, 0.76, 0.84, 0.72, 0.17, 0.03), 0.04, 2);
  const far = h19Far(x, v, n, 1.0, 1.12, 0.68);
  if (far > 0.1) return far;
  if (n > 0.1) {
    melt(egg(x, v + 0.02, n - 0.2, 0.8, 0.86, 0.4), 0.1, 0);
    melt(egg(ax - 0.52, v + 0.18, n - 0.42, 0.26, 0.22, 0.2), 0.07, 0);
    carve(egg(ax - 0.32, v - 0.12, n - 0.7, 0.2, 0.09, 0.14), 0.05, 0);
    add(egg(ax - 0.32, v - 0.11, n - 0.54, 0.13, 0.06, 0.08), 1);
    melt(limb(ax, v, n, 0.09, 0.2, 0.7, 0.56, 0.34, 0.52, 0.09, 0.06), 0.04, 0);
    melt(limb(ax, v, n, 0.12, 0.42, 0.62, 0.44, 0.52, 0.52, 0.07, 0.05), 0.04, 0);
    melt(ball(x, v - 0.56, n - 0.52, 0.09), 0.05, 0);
    // Snout.
    melt(limb(x, v, n, 0, 0.14, 0.6, 0, -0.16, 0.76, 0.14, 0.2), 0.08, 0);
    const s = disc(x, v + 0.22, 0.27, 0.22);
    melt(smax(s, abs(n - 0.78) - 0.12, 0.05), 0.03, 0);
    carve(max(s + 0.055, 0.87 - n), 0.03, 0);
    carve(egg(ax - 0.1, v + 0.22, n - 0.9, 0.055, 0.085, 0.13), 0.02, 2);
    // Lips, tusks, chins.
    melt(tube(ax, v, n, [0, -0.5, 0.68, 0.07, 0.28, -0.44, 0.66, 0.1, 0.56, -0.34, 0.5, 0.08]), 0.04, 0);
    carve(tube(ax, v, n, [0, -0.6, 0.72, 0.035, 0.3, -0.55, 0.68, 0.035, 0.62, -0.42, 0.5, 0.02]), 0.03, 2);
    melt(tube(ax, v, n, [0, -0.7, 0.62, 0.08, 0.34, -0.66, 0.56, 0.08, 0.66, -0.48, 0.42, 0.05]), 0.04, 0);
    melt(tube(ax, v, n, [0, -0.9, 0.46, 0.07, 0.42, -0.84, 0.42, 0.08, 0.8, -0.5, 0.3, 0.05]), 0.04, 0);
    add(limb(ax, v, n, 0.36, -0.6, 0.66, 0.42, -0.38, 0.8, 0.065, 0.015), 3);
  }
  return dist();
};

// Winston: an ape's head sunk into a square block, a heavy domed brow, round caps at the temples, oblong glasses, flat nose,
// a wide grin on a big muzzle and locks of fur down the sides of the face.
const h19Winston = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(h19Head(x, y, z, 0.95, 0.06, 1.4, 0.34, 1.34), 0);
  if (dist() > 0.6) return dist() - 0.4;
  const far = h19Far(x, v, n, 1.1, 1.14, 0.56);
  if (far > 0.1) return far;
  if (n > 0) {
    melt(egg(x, v - 0.02, n - 0.2, 0.74, 0.84, 0.34), 0.05, 0);
    melt(egg(x, v - 0.66, n - 0.3, 0.52, 0.34, 0.36), 0.03, 0);
    melt(tube(ax, v, n, [0, 0.32, 0.68, 0.09, 0.26, 0.32, 0.66, 0.1, 0.5, 0.42, 0.54, 0.1, 0.6, 0.64, 0.42, 0.08]), 0.03, 0);
    // Temples: a cap in a ring.
    const t = hypot(ax - 0.8, v - 0.5);
    add(smax(t - 0.25, abs(n - 0.36) - 0.14 + 0.05 * smooth(0.03, 0.015, abs(t - 0.14)), 0.04), 0);
    // Muzzle, nose, grin.
    melt(egg(x, v + 0.36, n - 0.4, 0.6, 0.44, 0.34), 0.05, 0);
    melt(egg(x, v + 0.08, n - 0.68, 0.18, 0.11, 0.12), 0.05, 0);
    carve(ball(ax - 0.08, v + 0.12, n - 0.8, 0.045), 0.02, 2);
    const g = v + 0.56 - 0.55 * x * x;
    carve(max(abs(g) - 0.075, ax - 0.5, 0.52 - n), 0.02, 2);
    add(max(box(every(x, 10, 0.095), g, n - 0.62 + 0.5 * x * x, 0.04, 0.07, 0.06, 0.02), ax - 0.47), 3);
    melt(egg(x, v + 0.84, n - 0.44, 0.34, 0.1, 0.16), 0.04, 0);
    // Glasses.
    const e = rect(ax - 0.28, v - 0.12, 0.2, 0.11, 0.03);
    if (e < 0) paint(max(e, 0.4 - n), 2);
    add(max(abs(e) - 0.035, abs(n - 0.68) - 0.09), 1);
    add(box(x, v - 0.13, n - 0.7, 0.09, 0.03, 0.06, 0.02), 1);
    // Fur.
    for (let i = 0; i < 4; i++) melt(limb(ax, v, n, 0.64 + 0.02 * i, 0.2 - i * 0.24, 0.42, 0.8 - 0.05 * i, 0.0 - i * 0.24, 0.36, 0.085, 0.04), 0.02, 0);
  }
  return dist();
};

// A plain key with a clenched fist inlaid on top, seen from the knuckles.
const h19Fist = traced([0, 1, [-0.57, 0.05, -0.58, 0.19, -0.31, 0.33, -0.08, 0.4, 0.36, 0.41, 0.55, 0.31, 0.55, 0.15, 0.55, -0.13, 0.57, -0.27, 0.48, -0.47, 0.38, -0.51, 0.09, -0.46, -0.24, -0.35, -0.45, -0.27, -0.52, -0.14], 0, 0, [-0.56, 0.03, -0.48, 0.12, -0.3, 0.08, -0.13, 0.2, -0.01, 0.17, 0.16, 0.28, 0.34, 0.18, 0.41, 0.22, 0.57, 0.14, 0.59, 0.21, 0.41, 0.3, 0.35, 0.24, 0.15, 0.36, -0.04, 0.23, -0.17, 0.28, -0.34, 0.15, -0.52, 0.2, -0.63, 0.09], 0, 0, [-0.37, 0.12, -0.32, -0.16, -0.25, -0.15, -0.29, 0.12], 0, 0, [-0.07, 0.21, -0.08, -0.1, 0, -0.11, 0.01, 0.2], 0, 0, [0.29, 0.23, 0.2, -0.1, 0.28, -0.14, 0.37, 0.21], 0, 0, [-0.52, -0.22, -0.27, -0.19, -0.03, -0.18, 0.24, -0.16, 0.56, -0.16, 0.55, -0.08, 0.22, -0.08, -0.04, -0.1, -0.29, -0.11, -0.54, -0.15], 0, 0, [-0.48, -0.3, -0.27, -0.35, 0.03, -0.33, 0.26, -0.28, 0.47, -0.28, 0.57, -0.17, 0.52, -0.11, 0.44, -0.22, 0.25, -0.2, 0.01, -0.26, -0.27, -0.28, -0.48, -0.23], 0, 0, [-0.01, -0.29, 0.07, -0.5, 0.15, -0.47, 0.07, -0.28], 0, 0, [0.39, -0.27, 0.44, -0.33, 0.39, -0.48, 0.46, -0.52, 0.52, -0.33, 0.45, -0.23]]);

model('1dc1a4be', 'Bro Caps', 'Miscellaneous', 'body p1 p2 p3 p4 p5 p6 p7 p8 p9 beard white pupil', { p1: 'body', p2: 'body', p3: 'body', p4: 'body', p5: 'body', p6: 'body', p7: 'body', p8: 'body', p9: 'body', beard: 'body', white: 'body', pupil: 'body' }, h19Vlad, { step: 0.7, shapes: {
  fist: { map: (x, y, z) => { begin(); add(cap(x, y, z, 0.66, 0.08, 0.05, 1.15), 0); if (dist() < 0.05) { onKey(x, y, z, 0.66, 1.15); h19Fist(x, y, z); } return dist(); }, step: 0.9, of: (name, at) => at === 0 },
  proto: { map: h19Proto, step: 0.6, of: (name, at) => at === 1 },
  brototype: { map: h19Brototype, step: 0.6, of: (name, at) => at >= 2 && at <= 4 },
  torb: { map: h19Torb, step: 0.7, of: (name, at) => at >= 9 && at <= 11 },
  traitor: borrow('k260e7e3f', (name, at) => at === 12),
  swine: { map: h19Swine, step: 0.6, of: (name, at) => at === 13 },
  winston: { map: h19Winston, step: 0.6, of: (name, at) => at === 14 },
} });

// --- Alee Keycaps: Custom ---------------------------------------------------------------------------------
// Heads of cartoon girls on a square block of their own hair. All share one head: the hair is a shell with a window
// cut out for the face, and each girl brings her own window, hairband, clips, eyes and collar.

// Hair down the sides: long and flaring to the corners, a bob that curls in under the chin, tails hanging clear of the ears.
const H20_LONG = [0.72, 0.62, 0.2, 0.2, 0.88, 0.2, 0.26, 0.16, 0.9, -0.3, 0.28, 0.16, 0.84, -0.66, 0.28, 0.15, 0.62, -0.94, 0.22, 0.12, 0.4, -1.04, 0.14, 0.08];
const H20_CORNER = [0.86, 0.0, 0.1, 0.2, 0.92, -0.5, 0.04, 0.22, 0.88, -0.86, -0.02, 0.2];
const H20_BOB = [0.72, 0.62, 0.2, 0.2, 0.88, 0.2, 0.28, 0.16, 0.9, -0.3, 0.3, 0.16, 0.8, -0.7, 0.32, 0.14, 0.56, -0.98, 0.28, 0.08];
const H20_TAIL = [0.94, 0.1, -0.12, 0.1, 0.98, -0.4, 0.0, 0.13, 0.86, -0.8, 0.14, 0.2, 0.82, -1.02, 0.14, 0.2];

// Windows: the hair's edge round the face, the tips of the fringe pointing down.
const H20_BLUNT = [-0.68, -1.3, -0.68, 0.14, -0.55, 0.17, -0.5, 0.07, -0.33, 0.05, -0.3, 0.2, -0.26, 0.03, -0.1, 0, -0.07, 0.16, -0.03, 0.01, 0.16, 0.03, 0.2, 0.3, 0.25, 0.05, 0.42, 0.07, 0.46, 0.24, 0.52, 0.16, 0.68, 0.14, 0.68, -1.3];
const H20_PARTED = [-0.68, -1.3, -0.68, 0.2, -0.56, 0.2, -0.52, 0.09, -0.36, 0.08, -0.33, 0.2, -0.3, 0.08, -0.09, 0.08, -0.04, 0.5, 0.01, 0.08, 0.2, 0.08, 0.23, 0.2, 0.26, 0.08, 0.46, 0.09, 0.5, 0.2, 0.68, 0.2, 0.68, -1.3];
const H20_SOFT = [-0.64, -1.3, -0.64, 0.27, -0.47, 0.18, -0.41, 0.12, -0.27, 0.14, -0.23, 0.29, -0.19, 0.05, -0.02, 0.05, 0.04, 0.24, 0.12, 0.1, 0.34, 0.14, 0.38, 0.32, 0.46, 0.2, 0.62, 0.24, 0.64, -1.3];
const H20_SPIKY = [-0.4, -1.3, -0.64, -0.6, -0.68, 0.02, -0.6, 0.11, -0.54, 0.08, -0.46, 0.22, -0.32, 0.07, -0.2, 0.2, -0.04, -0.02, 0.04, 0.15, 0.13, -0.05, 0.25, 0.18, 0.36, 0.06, 0.46, 0.22, 0.58, 0.04, 0.68, 0.02, 0.64, -0.6, 0.4, -1.3];
const H20_SWEPT = [-0.25, -1.3, -0.52, -0.78, -0.56, -0.5, -0.66, -0.55, -0.64, -0.28, -0.7, -0.24, -0.66, 0.08, -0.47, 0.34, -0.38, 0.3, -0.28, 0.08, -0.03, -0.14, -0.13, 0.14, -0.1, 0.33, -0.05, 0.32, 0.02, 0.14, 0.18, 0.02, 0.4, -0.04, 0.6, -0.05, 0.64, -0.3, 0.57, -0.32, 0.6, -0.56, 0.52, -0.78, 0.25, -1.3];
const H20_GAP = [0.07, 0.33, 0.16, 0.12, 0.3, 0.08, 0.38, 0.1, 0.2, 0.3];
const H20_VEIL = [-0.66, -1.3, -0.66, -0.29, 0.1, -0.12, 0.11, 0.49, 0.56, 0.18, 0.58, -0.26, 0.68, -0.3, 0.64, -1.3];
const H20_ANDROID = [-0.3, -1.3, -0.56, -0.82, -0.62, -0.62, -0.7, -0.62, -0.62, -0.42, -0.72, -0.38, -0.64, -0.2, -0.72, -0.18, -0.42, 0.16, -0.28, -0.06, -0.07, -0.34, 0.12, -0.47, 0.14, -0.3, 0.2, -0.12, 0.25, -0.36, 0.35, -0.17, 0.52, -0.34, 0.6, -0.36, 0.55, -0.6, 0.62, -0.62, 0.52, -0.82, 0.3, -1.3];
const H20_ARCH = [-1.2, -1.3, -1.2, -0.05, -0.76, 0.04, -0.68, -0.06, -0.6, 0.06, -0.52, -0.06, -0.42, 0.1, -0.29, 0.14, -0.29, 0.5, -0.16, 0.66, 0.06, 0.66, 0.2, 0.5, 0.22, 0.14, 0.36, 0.1, 0.46, -0.05, 0.56, 0.06, 0.64, -0.06, 0.76, 0.04, 1.2, -0.05, 1.2, -1.3];

// Eyes shut and content: a thick arc with a flick; the outer end can be red.
const h20Shut = (ax, v) => {
  const d = min(line(ax, v, 0.17, -0.28, 0.27, -0.2, 0.026), line(ax, v, 0.27, -0.2, 0.42, -0.18, 0.04), line(ax, v, 0.42, -0.18, 0.62, -0.26, 0.045), line(ax, v, 0.4, -0.18, 0.46, -0.11, 0.022));
  raise(d, 0.028, ax > 0.53 ? 4 : 3, 0.02);
};

// Open eyes, w by h: white, iris with a lighter foot, pupil, two glints, a heavy upper lash; `lid` lowers the lash.
const h20Open = (w, h, lid = 0, cx = 0.41, cy = -0.25) => (ax, v, x) => {
  const p = ax - cx, q = v - cy, o = disc(p, q, w * 1.3, h);
  if (o > 0.14 || dist() > 0.05) return;
  const i = disc(p + 0.01, q, w, h * 1.02), top = h * (1 - lid), under = q - top + 0.5 * p * p / w, g = x < 0 ? -p : p;
  paint(max(o, under), 5); paint(max(i, under), 6); paint(max(i + 0.02, q + h * 0.3), 25); paint(max(disc(p + 0.01, q - 0.01, w * 0.45, h * 0.5), under), 7);
  paint(disc(g + 0.05, q - h * 0.42, 0.045, 0.05), 8); paint(disc(g - 0.05, q + h * 0.48, 0.03, 0.03), 8);
  paint(line(p, q, -w * 0.3, -h, w * 0.8, -h * 0.85, 0.018), 4);
  paint(min(line(p, q, -w * 1.15, top - 0.12, -w * 0.4, top, 0.026), line(p, q, -w * 0.4, top, w * 0.5, top, 0.036), line(p, q, w * 0.5, top, w * 1.45, top - 0.13, 0.036), line(p, q, w * 1.3, top - 0.1, w * 1.75, top - 0.04, 0.022)), 3);
};

// win: windows in the hair; cuts: grooves; side: hair beside the face; ear: 1 round, 2 pointed; skirt: material of the block;
// mask: painted on the face before the eyes; under: collar; more: ornaments.
const h20Head = ({ win, cuts = [], side = H20_LONG, eyes = h20Shut, ear = 1, skirt = 0, mask, under, more }) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.13, 0.98, 0.16, 0.2), skirt);
  if (dist() > 0.9) return dist() - 0.55;
  if (n < -0.35) return dist();
  add(smax(egg(x, v - 0.14, n - 0.04, 0.9, 0.94, 0.48), -0.1 - n, 0.1), 0);
  if (n > -0.1) {
    // Face: wide at the eyes, small chin, a button of a nose.
    const f = smax(disc(x, v + 0.2, 0.8 + 0.1 * v, 0.74), max((n - 0.73 + 0.24 * (x * x + (v + 0.2) ** 2)) * 0.92, -n), 0.3);
    if (f < 0.3) {
      add(f, 1); melt(ball(x, v + 0.43, n - 0.69, 0.04), 0.09, 1);
      if (dist() < 0.08 && n > 0.2) {
        paint(disc(ax - 0.5, v + 0.5, 0.14, 0.1), 10);
        if (mask) mask(x, v, ax);
        if (eyes) eyes(ax, v, x);
        paint(min(line(ax, v, 0, -0.64, 0.06, -0.67, 0.02), line(ax, v, 0.06, -0.67, 0.15, -0.635, 0.018)), 9);
      }
    }
    if (ear) add(ear === 1 ? egg(ax - 1.05, v + 0.16, n - 0.3, 0.11, 0.19, 0.12) : limb(ax, v, n, 1.0, -0.22, 0.32, 1.14, 0.06, 0.24, 0.12, 0.03), 2);
    // The shell of hair, its locks and the hair down the sides.
    const h = smin(egg(x, v - 0.16, n - 0.12, 0.92, 0.92, 0.64), f - 0.08 + 0.5 * max(0, v) ** 2, 0.1);
    if (h < 0.15) {
      let w = 9, g = 0;
      for (const p of win) w = min(w, poly(x, v, p));
      for (let i = 0; i < cuts.length; i += 4) g = max(g, smooth(0.045, 0, line(x, v, cuts[i], cuts[i + 1], cuts[i + 2], cuts[i + 3], 0)));
      add(smax(smax(h + 0.015 * g + 0.03 * smooth(0.09, 0, w), -w, 0.03), -n, 0.03), 0);
    } else add(h, 0);
    melt(tube(ax, v, n, side), 0.05, 0);
    if (side === H20_LONG) melt(tube(ax, v, n, H20_CORNER), 0.08, 0);
  }
  if (under) under(x, ax, v, n);
  if (more) more(x, ax, v, n);
  return dist();
};

// A band over the crown from ear to ear, at depth c, r wide.
const h20Band = (x, v, n, c, r, thick, m, low = -0.12) => { const h = egg(x, v - 0.16, n - 0.12, 0.92, 0.92, 0.64); if (h < 0.2) add(smax(smax(h - thick, abs(n - c) - r, 0.04), low - v, 0.03), m); };
// Places round the crown: n of them from angle a to b. Returns the nearest one's x and v offset.
const h20Crown = (x, v, count, a, b, R) => { const s = (b - a) / (count - 1), k = clamp(round((atan2(v - 0.16, x) - a) / s), 0, count - 1), q = a + s * k; return [x - R * cos(q), v - 0.16 - R * sin(q)]; };
const h20Bow = (p, q, n, w, m) => add(smax(bowTie(p, q * 1.6, w) * 0.7, abs(n) - 0.09, 0.05), m);
const h20Tie = (x, ax, v, n) => add(box(x, v + 1.0, n - 0.28, 0.13, 0.16, 0.14, 0.04), 15);

// A head sitting in a padded hood with a colored lining.
const h20Hooded = (head) => (x, y, z) => {
  const h = head(x / 0.86, y / 0.86, (z - 0.1) / 0.86) * 0.86, m = material(), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(box(x, y, z - 0.6, 1.14, 1.14, 0.62, 0.34), n - 0.2, 0.2), 22);
  carve(smax(square(x, v - 0.02) - 0.94, 0 - n, 0.1), 0.12, v > 0.3 && abs(x) > 0.5 ? 23 : 22);
  add(h, m);
  return dist();
};

// The girl with the hairband and two horns; the deep cleft in her fringe can be colored.
const h20Horned = (o = {}) => h20Head({ win: [H20_BLUNT], cuts: [-0.3, 0.2, -0.32, 0.42, -0.07, 0.16, -0.1, 0.5, 0.46, 0.24, 0.42, 0.5, -0.55, 0.17, -0.5, 0.45], under: h20Tie, ...o, more: (x, ax, v, n) => {
  if (n > 0.3 && dist() < 0.06) paint(line(x, v, 0.2, 0.16, 0.17, 0.44, 0.04), 16);
  h20Band(x, v, n, 0.2, 0.08, 0.05, 11);
  add(limb(ax, v, n, 0.6, 0.86, 0.24, 0.65, 1.12, 0.28, 0.095, 0.02), 12);
} });

// Pink bob with a black bow on the fringe and a big red one under the chin.
const h20Bowed = (eyes) => h20Head({ win: [H20_PARTED], cuts: [-0.33, 0.2, -0.32, 0.42, 0.23, 0.2, 0.22, 0.42, -0.52, 0.2, -0.5, 0.4, 0.5, 0.2, 0.48, 0.4], eyes, ear: 0, under: (x, ax, v, n) => { h20Bow(x, v + 1.02, n - 0.42, 0.36, 15); }, more: (x, ax, v, n) => {
  h20Bow(x + 0.03, v - 0.56, n - 0.76, 0.4, 18); add(egg(x + 0.03, v - 0.56, n - 0.82, 0.08, 0.1, 0.07), 18);
} });

// White hair with a plait over the crown, pointed ears, a flower on one side (f) and a ruffle on the other, a green jewel at the collar.
const h20Elf = (f) => h20Head({ win: [H20_SOFT], cuts: [-0.23, 0.29, -0.26, 0.6, 0.04, 0.24, 0.02, 0.6, 0.38, 0.32, 0.3, 0.62], eyes: h20Open(0.14, 0.2), ear: 2, under: (x, ax, v, n) => {
  add(smax(abs(x) + abs(v + 0.98) * 0.8 - 0.12, abs(n - 0.32) - 0.12, 0.03), 15);
}, more: (x, ax, v, n) => {
  const [p, q] = h20Crown(x, v, 10, 0.3, PI - 0.3, 0.9); add(egg(p, q, n - 0.12, 0.155, 0.155, 0.15), 11);
  const X = x * f;
  if (X > 0) {
    const a = X - 0.9, b = v - 0.42, s = (2 * PI) / 5, t = atan2(b, a), k = s * round((t - 0.3) / s) + 0.3, r = hypot(a, b), u = r * cos(t - k), w = r * sin(t - k);
    add(egg(u - 0.13, w, n - 0.44, 0.13, 0.09, 0.07), 20); if (dist() < 0.05 && material() === 20) paint(disc(u - 0.15, w, 0.075, 0.045), 21);
    add(ball(a, b, n - 0.48, 0.05), 20);
  } else add(min(ball(-X - 0.92, v - 0.6, n - 0.3, 0.13), ball(-X - 1.0, v - 0.42, n - 0.3, 0.12), ball(-X - 0.9, v - 0.28, n - 0.36, 0.1)), 20);
} });

// Dark bob with a golden hairband, a golden rose at one ear and long golden earrings.
const h20Rose = (eyes) => h20Head({ win: [H20_SPIKY], cuts: [-0.46, 0.22, -0.4, 0.6, -0.2, 0.2, -0.18, 0.6, 0.04, 0.15, 0.03, 0.6, 0.25, 0.18, 0.22, 0.6, 0.46, 0.22, 0.4, 0.6], side: H20_BOB, eyes, more: (x, ax, v, n) => {
  h20Band(x, v, n, 0.16, 0.08, 0.06, 11, 0.1);
  const r = hypot(x - 1.0, v - 0.3);
  add(egg(x - 1.0, v - 0.3, n - 0.24, 0.17, 0.22, 0.15) - 0.02 * sin(atan2(v - 0.3, x - 1.0) * 5 + r * 30), 19);
  add(limb(ax, v, n, 0.98, -0.42, 0.26, 0.98, -0.66, 0.24, 0.05, 0.085), 19);
} });

// Swept fringe with bare forehead either side, two bars and a ribbon at one temple, fine brows.
const h20Swept = (eyes, under) => h20Head({ win: [H20_SWEPT, H20_GAP], cuts: [-0.38, 0.3, -0.2, 0.7, -0.08, 0.33, -0.08, 0.7, 0.1, 0.36, 0.0, 0.7], side: H20_BOB, eyes, under, mask: (x, v, ax) => paint(line(ax, v, 0.3, 0.05, 0.62, 0.05, 0.02), 24), more: (x, ax, v, n) => {
  if (n > 0.2) add(min(limb(x, v, n, 0.38, 0.08, 0.8, 0.7, 0.46, 0.58, 0.05), limb(x, v, n, 0.54, 0.0, 0.74, 0.82, 0.32, 0.54, 0.05)), 17);
  add(limb(x, v, n, 0.74, 0.88, 0.14, 1.04, 0.3, 0.18, 0.12, 0.07), 17);
} });

// A curtain of hair over one eye, crossed clip on the other side, a frilled maid's band with black ribbon through it, black ruff. s = -1 mirrors her.
const h20Maid = (s) => { const head = h20Head({ win: [H20_VEIL], cuts: [-0.5, -0.24, -0.46, 0.5, -0.3, -0.2, -0.26, 0.55, -0.1, -0.16, -0.08, 0.6], side: H20_BOB, eyes: (ax, v, x) => { if (x > 0) h20Shut(ax, v); }, mask: (x, v) => paint(line(x, v, 0.16, 0.08, 0.42, 0.07, 0.018), 24), under: (x, ax, v, n) => {
  add(egg(x, v + 1.0, n - 0.36, 0.32, 0.18, 0.16) - 0.02 * sin(x * 34), 15);
}, more: (x, ax, v, n) => {
  h20Band(x, v, n, 0.16, 0.06, 0.05, 11, 0.4);
  const [p, q] = h20Crown(x, v, 5, 0.55, PI - 0.4, 1.0); add(ball(p, q, n - 0.18, 0.13) - 0.015 * sin(p * 40) * sin(q * 40), 20);
  const [a, b] = h20Crown(x, v, 4, 0.55 + 0.27, PI - 0.4 - 0.27, 0.95); if (dist() < 0.05 && material() === 11) paint(max(hypot(a, b) - 0.1, abs(n - 0.2) - 0.04), 18);
  const c = x - 0.37, d = v - 0.52; add(smax(min(rect(c, d, 0.17, 0.045), rect(c, d, 0.045, 0.17)), abs(n - 0.72) - 0.06, 0.03), 17);
  add(egg(x - 1.0, v - 0.3, n - 0.2, 0.12, 0.26, 0.14) - 0.025 * sin(v * 30), 17);
} }); return s > 0 ? head : (x, y, z) => head(-x, y, z); };

// White bob falling over a black blindfold, black hairband, a mole on the chin, black dress with a studded collar.
const h20Blind = h20Head({ win: [H20_ANDROID], cuts: [-0.42, 0.16, -0.2, 0.7, 0.2, -0.12, 0.05, 0.6, 0.35, -0.17, 0.2, 0.6], side: H20_BOB, eyes: null, ear: 0, skirt: 13, mask: (x, v) => {
  const d = poly(x, v, [-0.95, -0.9, -0.24, -0.44, 0.9, -0.44, 0.9, 0.4, -0.95, 0.4]);
  raise(d, 0.03, 18, 0.02); if (material() === 18) sink(min(line(x, v, -0.8, -0.3, -0.3, -0.36, 0.012), line(x, v, -0.8, -0.55, -0.3, -0.4, 0.012)), 0.015, 18, 0.01);
  paint(disc(x - 0.24, v + 0.7, 0.036, 0.036), 3);
}, more: (x, ax, v, n) => {
  h20Band(x, v, n, 0.3, 0.1, 0.05, 11, 0.02);
  if (v < -0.8) add(ball(every(x, 6, 0.24), v + 1.02 - 0.16 * x * x, n - 0.24, 0.045), 19);
} });

// Hair parted over a high forehead, tied up in two bunches (ribbons or loops of hair) and hanging in tails, golden earrings.
const h20Bunches = (loops) => h20Head({ win: [H20_ARCH], cuts: [-0.42, 0.1, -0.34, 0.75, -0.6, 0.06, -0.52, 0.6, 0.36, 0.1, 0.28, 0.75, 0.56, 0.06, 0.48, 0.6], side: H20_TAIL, skirt: 13, under: (x, ax, v, n) => {
  add(smax(poly(ax, v, [0, -0.7, 0.5, -0.7, 0.42, -1.2, 0, -1.2]), abs(n - 0.12) - 0.14, 0.04), 14); add(limb(ax, v, n, 0.02, -1.02, 0.26, 0.4, -0.9, 0.24, 0.035), 15);
}, more: (x, ax, v, n) => {
  const p = ax - 0.84, q = v - 0.72, m = n - 0.02;
  if (loops) add(min(egg(p, q, m, 0.24, 0.26, 0.2), tube(ax, v, n, [0.92, 0.9, 0, 0.1, 1.08, 0.66, 0, 0.1, 1.04, 0.3, 0, 0.09, 0.94, 0.16, 0, 0.07])), 18);
  else { add(egg(p, q, m, 0.24, 0.24, 0.2) - 0.02 * sin((p + q) * 26), 18); add(egg(p - 0.12, q + 0.26, m, 0.13, 0.2, 0.14), 18); }
  add(ball(ax - 0.93, v + 0.42, n - 0.3, 0.06), 19); add(hypot(hypot(ax - 0.93, v + 0.55) - 0.06, n - 0.3) - 0.03, 19);
} });

model('9b17ff7f', 'Alee Keycaps', 'Custom', 'body face ear lash tint white iris pupil glint mouth cheek band horn skirt collar tie streak clip bow gold frill petal hood lining brow glow', {
  ear: 'face', tint: 'lash', cheek: 'face', band: 'body', horn: 'band', skirt: 'body', collar: 'skirt', tie: 'collar', streak: 'body', clip: 'band', bow: 'lash', gold: 'band', frill: 'band', petal: 'clip', hood: 'body', lining: 'horn', brow: 'lash', glow: 'iris',
}, h20Horned(), { step: 0.6, defaults: { lash: '#1f1a1e', white: '#f1efec', pupil: '#1b191e', glint: '#f6f2ea', mouth: '#b9786c', iris: '#5a7a90' }, shapes: {
  // Horns and open, heavy-lidded eyes.
  awake: { map: h20Horned({ eyes: h20Open(0.14, 0.15, 0.3) }), step: 0.6, of: (name, at) => at === 2 || at === 21 },
  // The horned girl in a pink hood.
  hoodie: { map: h20Hooded(h20Horned()), step: 0.6, of: (name, at) => at === 18 },
  bowOpen: { map: h20Bowed(h20Open(0.15, 0.2)), step: 0.6, of: (name, at) => at === 3 },
  bowShut: { map: h20Bowed(h20Shut), step: 0.6, of: (name, at) => at === 6 },
  elf: { map: h20Elf(-1), step: 0.6, of: (name, at) => at === 1 || at === 5 },
  elfRight: { map: h20Elf(1), step: 0.6, of: (name, at) => at === 22 },
  roseOpen: { map: h20Rose(h20Open(0.12, 0.17, 0.15)), step: 0.6, of: (name, at) => at === 4 },
  roseShut: { map: h20Rose(h20Shut), step: 0.6, of: (name, at) => at === 13 },
  sweptOpen: { map: h20Swept(h20Open(0.13, 0.2)), step: 0.6, of: (name, at) => at === 0 },
  // The same girl in a blazer with a white collar and a red tie.
  sweptShut: { map: h20Swept(h20Shut, (x, ax, v, n) => { add(box(ax - 0.2, v + 1.0, n - 0.24, 0.2, 0.16, 0.14, 0.04), 14); h20Tie(x, ax, v, n); }), step: 0.6, of: (name, at) => at === 15 },
  maid: { map: h20Maid(1), step: 0.6, of: (name, at) => at === 10 },
  maidLeft: { map: h20Maid(-1), step: 0.6, of: (name, at) => at === 11 },
  blind: { map: h20Blind, step: 0.6, of: (name, at) => at === 17 },
  ribbons: { map: h20Bunches(false), step: 0.6, of: (name, at) => at === 19 },
  loops: { map: h20Bunches(true), step: 0.6, of: (name, at) => at === 20 },
} });

// --- Bro Caps: Two Time -------------------------------------------------------------------------------------
// Long wavy hair down over the corners of the key and a headset with colored rings. The caps carry the portrait of a
// real person: it is left out here, the front stays a plain smooth oval in the resin of the face.

model('cef1d1b9', 'Bro Caps', 'Two Time', 'body top cup ring base', { top: 'body', cup: 'body', ring: 'cup', base: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.16, 1.16, 0.2, 0.18), 4);
  if (dist() > 0.7) return dist() - 0.4;
  // Hair: a thick roll over the crown, locks down both sides that end in tufts on the front corners.
  const s = hypot(x / 0.66, (v + 0.08) / 0.78), w = noise(x * 2.4, v * 2.4, n * 2.4, 5);
  let d = smin(egg(x, v - 0.62, n - 0.06, 0.88, 0.52, 0.46), tube(ax, v, n, [0.6, 0.66, 0.2, 0.26, 0.9, 0.2, 0.08, 0.2, 0.92, -0.4, 0.02, 0.18, 0.82, -0.8, 0.1, 0.25, 0.78, -0.96, 0.04, 0.2]), 0.12);
  if (d < 0.2) d -= (0.035 * sin(s * 24 + 9 * w) + 0.012 * sin(s * 55 + 20 * w)) * smooth(0.2, 0.06, d) * smooth(0.2, 0.5, s) * smooth(1.05, 0.75, v);
  add(d, 0);
  // Hair on the back and the sides of the key as well.
  if (n < 0.1 && dist() < 0.08) { swell(0.02 * sin((ax > abs(y) ? y : x) * 20 + 8 * noise(x * 2, y * 2, z * 2, 4)) * smooth(0.05, 0.25, z)); if (y > -0.9 && z > 0.12) paint(-0.01, 0); }
  // The plain oval.
  add(smax(disc(x, v + 0.18, 0.62 + 0.08 * v, 0.7), max((n - 0.53 + 0.24 * (x * x + (v + 0.18) ** 2)) * 0.9, -n), 0.24), 1);
  // Headset: a cup with its cushion ring over each ear.
  add(egg(ax - 0.92, v + 0.12, n - 0.22, 0.17, 0.29, 0.22), 2);
  add(hypot(hypot((v + 0.12) / 1.25, n - 0.26) - 0.17, ax - 0.76) - 0.055, 3);
  return dist();
}, { step: 0.72 });

// --- Bad Habit Caps: Lunar Junkart ---------------------------------------------------------------------------
// A moon buggy as a key: a sloping windscreen, cushions on the roof, a ribbed tank along either side whose hose bends down to the
// louvred flank, and a bumper with a hinge cut into it.

const h20Canopy = (ax, y, z) => smax(smax((ax - 0.7 + 0.42 * (z - 0.45)) * 0.92, (-0.65 * (y + 0.9) + 0.7 * (z - 0.45)) * 1.04, 0.04), max(z - 1.12, y - 0.6, 0.42 - z), 0.04);

model('d19ff956', 'Bad Habit Caps', 'Lunar Junkart', 'body canopy glass hatch ring eye pad strip rib tank snow end hose box frame louver bumper post flange slot', {
  canopy: 'body', glass: 'canopy', hatch: 'glass', ring: 'hatch', eye: 'ring', pad: 'body', strip: 'pad', rib: 'pad', tank: 'body', snow: 'tank', end: 'tank', hose: 'tank', box: 'body', frame: 'flange', louver: 'body', bumper: 'body', post: 'flange', flange: 'body',
}, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.84, 0.02, 0), z - 0.52, 0.06), 0);
  if (dist() > 1.3) return dist() - 1.1;
  if (y < -0.7 && dist() < 0.08) paint(max(ax - 0.7, 0.1 - z), 16);
  // Flanks: a frame round three louvers.
  if (ax > 0.7 && z < 0.6) {
    const r = rect(y - 0.1, z - 0.29, 0.76, 0.2, 0.06);
    if (r < 0.1) { carve(max(r, 0.88 - 0.15 * z - ax), 0.02, 15); add(max(abs(every(z - 0.3, 3, 0.125) + 0.4 * (ax - 0.9)) - 0.03, r, ax - 0.95 + 0.15 * z), 15); add(max(abs(r) - 0.035, abs(ax - 0.98 + 0.16 * z) - 0.045), 14); }
  }
  // Bumper: posts at the corners, two slots with the hinge between them.
  if (y < -0.6 && z < 0.6) {
    add(box(ax - 0.78, y + 0.9 - 0.12 * z, z - 0.26, 0.055, 0.07, 0.26, 0.03), 17);
    carve(box(ax - 0.17, y + 1.0, z - 0.1, 0.06, 0.16, 0.28, 0.02), 0.02, 19);
    add(box(x, y + 0.97, z - 0.14, 0.1, 0.07, 0.15, 0.03), 17);
  }
  add(max(smax(square(x, y) - 1.04, abs(z - 0.05) - 0.05, 0.03), 0.23 - ax - 9 * max(0, y + 0.7)), 18);
  // Windscreen, with a round hatch that some of them pick out.
  const c = h20Canopy(ax, y, z); add(c, 1);
  if (abs(c) < 0.05 && y < 0) {
    const t = (z - 0.45) / 0.65, u = (z - 0.74) * 1.42;
    if (t > 0) { paint(max(ax - 0.58 + 0.28 * t, 0.06 - t, t - 0.72 + 0.12 * noise(x * 5, y, z * 5, 3)), 2); paint(max(ax * 0.8 + abs(u) * 0.55 - 0.34, abs(u) - 0.32, ax - 0.34), 3); paint(abs(hypot(x, u) - 0.17) - 0.045, 4); paint(hypot(x, u) - 0.12, 5); }
  }
  if (z > 0.8) {
    // Roof: a strip of three, four cushions, two ribbed rolls.
    add(box(every(x, 3, 0.2), y + 0.13, z - 1.14, 0.092, 0.08, 0.06, 0.035), 7);
    add(egg(ax - 0.18, y - 0.08, z - 1.16, 0.18, 0.15, 0.16), 6);
    add(egg(ax - 0.19, y - 0.34, z - 1.2, 0.19, 0.16, 0.17), 6);
    add(limb(ax, y, z, 0.2, 0.52, 1.16, 0.2, 0.8, 1.06, 0.2, 0.18) - 0.018 * sin(y * 44), 8);
  }
  // Tanks, fat at the back, and their hoses.
  if (ax > 0.3 && z > 0.4) {
    const k = limb(ax, y, z, 0.74, -0.18, 1.0, 0.74, 0.72, 1.08, 0.2, 0.28);
    if (k < 0.1) add(smax(k - 0.02 * sin(y * 32), y - 0.86, 0.05), y > 0.72 ? 11 : z > 1.14 + 0.4 * (noise(x * 4, y * 4, z * 4, 5) - 0.5) ? 10 : 9); else add(k, 9);
    const g = tube(ax, y, z, [0.74, -0.24, 0.98, 0.17, 0.77, -0.48, 0.9, 0.14, 0.8, -0.52, 0.68, 0.125, 0.82, -0.34, 0.6, 0.12]);
    add(g - 0.018 * sin(atan2(z - 0.78, y + 0.26) * 13), 12);
    add(box(ax - 0.76, y - 0.32, z - 0.66, 0.15, 0.42, 0.12, 0.03), 13);
    if (dist() < 0.05 && material() === 13) paint(max(abs(abs(z - 0.66) - 0.05) - 0.018, abs(y - 0.32) - 0.34, 0.86 - ax), 14);
  }
  return dist();
}, { step: 0.85, defaults: { slot: '#17171a' } });

// --- Sonder Caps: Benny the Butcher -----------------------------------------------------------------------
// A gravestone of a key with a long glum face: round eyes in deep slanting sockets, a wedge of a nose and a
// wide mouth pulled down at both corners between fat lips. Most colorways paint something on top of it.

/** `mark` paints on the finished face; `mouth` false leaves the mouth and nose out; `deep` is the depth of the sockets. */
const h21Benny = (mark, mouth = true, deep = 0.2) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.84, 0.1, 1.3, 0.34, 0.12), rect(x, v + 1, 0.9, 1.97, 0.44), 0.1), 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (n > 0.2 && v > -0.93) paint(dist() - 0.1, 1);
  if (n > 0) {
    // Sockets lean in at the top; a soft rim runs round each.
    const p = ax - 0.41, q = v - 0.42, a = p * 0.95 + q * 0.31, b = q * 0.95 - p * 0.31, s = disc(a, b, 0.25, 0.33);
    melt(hypot(s - 0.03, n - 0.33) - 0.05, 0.08, 10);
    carve(egg(a, b, n - 0.42, 0.27, 0.34, deep), 0.05, 2);
    add(ball(ax - 0.39, v - 0.44, n - 0.25, 0.185), 3);
    paint(hypot(x + 0.38, v - 0.44, n - 0.45) - 0.09, 4);
    paint(hypot(x - 0.41, v - 0.44, n - 0.45) - 0.09, 4);
    if (mouth) {
      melt(max(limb(ax, v, n, 0, 0.42, 0.28, 0.07, -0.12, 0.4, 0.07, 0.13), -v - 0.2), 0.1, 7);
      const e = v + 0.56 + 0.52 * x * x, d = rect(x, e, 0.6, 0.18, 0.17);
      melt(hypot(d, n - 0.34) - 0.055, 0.05, 5);
      carve(max(d + 0.05, 0.25 - n), 0.04, 6);
      melt(egg(x, e + 0.075, n - 0.25, 0.42, 0.055, 0.06), 0.04, 5);
    }
  }
  if (mark && dist() < 0.05) mark(x, y, z, v, n);
  return dist();
};

/** Round spots [x, v, radius, …] on the face. */
const h21Spots = (x, v, list, m) => { for (let i = 0; i < list.length; i += 3) paint(hypot(x - list[i], v - list[i + 1]) - list[i + 2], m); };

const h21BennyBlood = [-0.5, 0.78, 0.13, -0.62, 0.7, 0.09, 0.3, 0.82, 0.09, 0.42, 0.78, 0.05, 0.62, 0.22, 0.07, 0.28, 0.12, 0.08, 0.42, 0.06, 0.05, 0.02, -0.18, 0.08, -0.62, -0.36, 0.11, -0.72, -0.72, 0.09, -0.28, -0.76, 0.08, 0.66, -0.62, 0.07, 0.74, -0.86, 0.08, 0.6, -0.1, 0.05,
  -0.36, 0.0, 0.05, -0.74, 0.06, 0.06, 0.34, -0.3, 0.05, 0.08, -0.92, 0.06, -0.5, -0.94, 0.05, 0.42, -0.94, 0.06, -0.1, 0.86, 0.05, -0.7, -0.12, 0.05, 0.78, -0.3, 0.05];
const h21BennyRun = [0.62, 0.36, 0.78, 0.3, 0.74, 0.02, 0.7, -0.14, 0.76, -0.38, 0.64, -0.44, 0.56, -0.2, 0.46, 0.02, 0.36, 0.1, 0.44, 0.24];
const h21BennyPatch = [0.36, 0.72, 0.62, 0.7, 0.76, 0.84, 0.74, 0.3, 0.72, 0.1, 0.8, -0.26, 0.68, -0.2, 0.62, -0.02, 0.58, -0.04, 0.54, -0.38, 0.44, -0.4, 0.44, -0.06, 0.34, 0.0, 0.26, -0.18, 0.18, -0.14, 0.24, 0.12, 0.4, 0.14, 0.62, 0.36];
const h21BennyDiamond = [0.44, 1.0, 0.62, 0.62, 0.78, 0.34, 0.62, 0.16, 0.46, -0.24, 0.28, 0.06, 0.12, 0.34, 0.24, 0.66];
const h21BennyX = 0;
const h21Wave = (x, v, at, w, k = 0.03) => abs(v - at - k * sin(x * 9) - 0.02 * sin(x * 23)) - w;

model('b83eb06f', 'Sonder Caps', 'Benny the Butcher', 'body face socket eye pupil lip mouth nose mark spot rim', { face: 'body', socket: 'face', pupil: 'eye', lip: 'face', mouth: 'lip', nose: 'face', mark: 'face', spot: 'mark', rim: 'lip' }, h21Benny(null), { step: 0.75, shapes: {
  // Leatherface: raw red round one eye, at the mouth and on a cheek.
  raw: { map: h21Benny((x, y, z, v, n) => {
    if (n < 0.15) return;
    if (x < -0.38) paint(max(abs(hypot(x + 0.41, (v - 0.42) * 0.85) - 0.33) - 0.07, -x - 0.85), 8);
    paint(max(noise(x * 9, v * 9, 1, 4) > 0.5 ? -1 : 1, rect(x, v + 0.66, 0.68, 0.3, 0.2)), 8);
    h21Spots(x, v, [0.5, -0.2, 0.08, 0.38, -0.28, 0.05], 8);
  }), step: 0.75, of: (name, at) => at === 1 },
  // Bateman: spattered with blood.
  spatter: { map: h21Benny((x, y, z, v, n) => { if (n > 0.1 && material() !== 3 && material() !== 4) h21Spots(x, v, h21BennyBlood, 8); }), step: 0.75, of: (name, at) => at === 3 },
  // Cheshire: broad stripes across.
  stripes: { map: h21Benny((x, y, z, v) => { if (material() < 3 || material() === 5 || material() === 10) paint(min(h21Wave(x, v, 0.9, 0.12, 0.01), h21Wave(x, v, 0.12, 0.17, 0.02), h21Wave(x, v, -1.12, 0.2, 0.01)), 8); }), step: 0.75, of: (name, at) => at === 8 },
  // Corpse Paint: black round the outside of the eyes, running down in fingers, and black gaps for teeth.
  corpse: { map: h21Benny((x, y, z, v, n) => {
    if (n < 0.1 || material() === 3 || material() === 4) return;
    paint(poly(abs(x), v, h21BennyPatch), 8);
    const t = every(x, 4, 0.27);
    paint(min(rect(t, v + 0.86, 0.055, 0.16, 0.05), disc(t, v + 0.78, 0.1, 0.06), disc(t, v + 0.97, 0.09, 0.05)), 8);
  }), step: 0.75, of: (name, at) => at === 9 },
  // Maskara: paint run down both cheeks.
  runs: { map: h21Benny((x, y, z, v, n) => { if (n > 0.1 && material() !== 3) paint(poly(abs(x), v, h21BennyRun), 8); }), step: 0.75, of: (name, at) => at === 11 },
  // Dropped the Ball: two short black tears.
  tears: { map: h21Benny((x, y, z, v, n) => { if (n > 0.1 && material() !== 3) paint(min(rect(abs(x) - 0.44, v - 0.02, 0.1, 0.09, 0.05), rect(abs(x) - 0.38, v + 0.12, 0.045, 0.13, 0.04), rect(abs(x) - 0.5, v + 0.08, 0.04, 0.12, 0.04)), 8); }), step: 0.75, of: (name, at) => at === 13 },
  // Skeletor: a smooth yellow skull face, a black nose hole and a stitched mouth.
  stitched: { map: h21Benny((x, y, z, v, n) => {
    if (n < 0.1) return;
    const e = v + 0.56 + 0.3 * x * x, t = every(x, 6, 0.2);
    paint(tri(x, v + 0.03, 0.21), 8);
    paint(min(max(abs(e) - 0.045, abs(x) - 0.62), max(abs(t - 0.35 * abs(e)) - 0.045, abs(e) - 0.21)), 8);
  }, false, 0.17), step: 0.75, of: (name, at) => at === 14 },
  // Killa Beez: black stripes all the way round, the middle one twirled like a moustache.
  bee: { map: h21Benny((x, y, z, v) => {
    if (material() === 3 || material() === 4) return;
    paint(min(h21Wave(x, v, 0.83, 0.075), h21Wave(x, v, -0.98, 0.065), h21Wave(x, v, -0.02, 0.075, 0.02), rect(abs(x) - 0.12, v + 0.08, 0.1, 0.08, 0.06)), 8);
  }, true, 0.1), step: 0.75, of: (name, at) => at === 15 },
  // Zooted: a pale film running down from the eyes.
  haze: { map: h21Benny((x, y, z, v, n) => { if (n > 0.1 && material() < 3) paint(max(disc(abs(x) - 0.5, v + 0.02, 0.2, 0.3), 0.52 - noise(x * 7, v * 5, 1, 6)), 8); }), step: 0.75, of: (name, at) => at === 16 },
  // UV Spectrum Creeper: a warm glow from the forehead down over the nose.
  glow: { map: h21Benny((x, y, z, v, n) => { const m = material(); if (n > 0.1 && (m < 2 || m === 10)) paint(poly(abs(x), v, [-1, 0.86, 0.26, 0.82, 0.12, 0.55, 0.1, 0.2, 0.3, -0.08, 0.26, -0.24, -1, -0.24]), 7); }), step: 0.75, of: (name, at) => at === 7 },
  // Beetle Juice: blots of black along the hem and sides, green mould on the corners.
  blots: { map: h21Benny((x, y, z, v, n) => {
    if (material() > 1) return;
    paint(min(egg(x - 0.86, v - 0.1, n - 0.1, 0.16, 0.5, 0.3), egg(x + 0.8, v + 0.72, n - 0.3, 0.2, 0.24, 0.3)), 9);
    if (v < -0.8 || n < 0.05) paint(noise(x * 3.4, y * 3.4 + 0.5, z * 3.4, 9) > 0.56 ? -1 : 1, 8);
  }), step: 0.75, of: (name, at) => at === 17 },
  // Arthur Fleck: clown paint, blue diamonds over the eyes and a big smeared red mouth.
  clown: { map: h21Benny((x, y, z, v, n) => {
    if (n < 0.1 || material() === 3 || material() === 4) return;
    paint(poly(abs(x), v, h21BennyDiamond), 2);
    paint(rect(x, v + 0.56 + 0.52 * x * x, 0.68, 0.25, 0.2), 5);
    if (x < -0.4) paint(max(noise(x * 11, v * 11, 2, 3) > 0.54 ? -1 : 1, disc(x + 0.68, v + 0.4, 0.26, 0.26)), 5);
    if (v > -0.2) paint(max(disc(x, v + 0.1, 0.17, 0.15), 0.4 - n), 7);
  }), step: 0.75, of: (name, at) => at === 18 },
  // H-E Double Hockey Sticks: a goalie's mask with red darts and rows of holes over a dark skirt.
  goalie: { map: h21Benny((x, y, z, v, n) => {
    const ax = abs(x), m = material();
    if (m === 0) return paint(noise(x * 6 + 0.3, y * 6, z * 6, 4) > 0.68 ? -1 : 1, 9);
    if (n < 0.1 || m === 3 || m === 4) return;
    paint(min(poly(ax, v, [-1, 0.96, 0.17, 0.96, 0, 0.68, -1, 0.68]), poly(ax, v, [0.86, 0.08, 0.86, -0.18, 0.4, -0.06])), 8);
    paint(min(hypot(every(x, 5, 0.3), v + 0.93) - 0.05, hypot(ax - 0.74, v + 0.4) - 0.05, hypot(ax - 0.11, v - 0.56) - 0.045, hypot(ax - 0.06, v + 0.16) - 0.045), 9);
  }), step: 0.75, of: (name, at) => at === 19 },
} });

// --- Hunger Work Studio: Binge-face Protokeys -------------------------------------------------------------
// Twenty first tries, each squeezed out of clay by hand on a plain key and seldom twice the same: gaping
// mouths, crossed eyes, buck teeth under big moustaches. All share one list of parts.

/**
 * A key with a leaning front that `build(x, v, n, ax, y, z)` sculpts a face on: x right, v up, n out. `size` blows
 * the face up, the clay of the face covers the key down to height `skin`, and `lump` is how roughly it was squeezed.
 */
const h21Proto = (build, top = 0.82, soft = 0.16, h = 1.2, cut = 0.26, k = 0.16, size = 1, skin = 9, lump = 0) => (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, top, soft, h, cut, k), 0);
  if (dist() > 0.75) return dist() - 0.5;
  if (z > skin + 0.05 * sin(x * 5 + y * 4)) paint(-1, 1);
  if (n > -0.35) build(x / size, v / size, n, abs(x) / size, y, z);
  if (lump && dist() < 0.07 && material() !== 4 && material() !== 2) swell(lump * (noise(x * 4.5, v * 4.5, n * 4.5, 7) - 0.6));
  return dist();
};

/** Wrinkled lids round (a, b), `w` to each side, one fold for every height in `list`. */
const h21Lids = (x, v, n, a, b, w, c, list, m, r = 0.045) => {
  const far = hypot(x - a, v - b, n - c) - w - 0.3;
  if (far > 0.2) return add(far, m);
  for (const q of list) add(tube(x, v, n, [a - w, b + q * 0.35, c - 0.07, r * 0.8, a - w * 0.4, b + q, c, r, a + w * 0.4, b + q, c, r, a + w, b + q * 0.35, c - 0.07, r * 0.8]), m);
};

/** An eyeball at (a, b, c) that looks towards (g, h); `r` its size, `w` that of the pupil. */
const h21Eye = (x, v, n, a, b, c, r, g = 0, h = 0, w = 0.42) => {
  add(ball(x - a, v - b, n - c, r), 2);
  if (w) paint(hypot(x - a - g * r, v - b - h * r, n - c - r * 0.95) - r * w, 3);
};

/** Teeth [x, v, n, half width, half height, …]. */
const h21Teeth = (x, v, n, list, m = 4) => {
  for (let i = 0; i < list.length; i += 5) add(box(x - list[i], v - list[i + 1], n - list[i + 2], list[i + 3], list[i + 4], 0.08, min(list[i + 3], list[i + 4]) * 0.62), m);
};

/** A fold, brow or lip: a tube melted onto the face. */
const h21Fold = (x, v, n, list, m, k = 0.04) => melt(tube(x, v, n, list), k, m);

/** A moustache from a tube, combed into strands. */
const h21Tache = (x, v, n, list, m = 9) => { const far = box(x - 0.5, v + 0.2, n - 0.28, 0.64, 0.52, 0.36); if (far > 0.2) return add(far, m); const d = tube(x, v, n, list); add(d < 0.06 ? d + 0.014 * sin((v + abs(x) * 0.25) * 46) : d, m); };

// Proto2: nothing but mouth, ringed with teeth, and a red tongue hanging out over the edge.
const h21Gape = h21Proto((x, v, n, ax) => {
  const m = disc(x, v - 0.08, 0.66, 0.84);
  melt(hypot(m - 0.09, n - 0.3) - 0.1, 0.08, 5);
  carve(max(m, -0.12 - n), 0.07, 6);
  const a = atan2((v - 0.08) / 0.84, x / 0.66), i = clamp(round((a - PI / 2) / 0.31), -7, 7), b = PI / 2 + i * 0.31;
  if (abs(i) !== 5) add(egg(x - 0.62 * cos(b), v - 0.08 - 0.78 * sin(b), n - 0.3, 0.085, 0.09, 0.14), 4);
  const f = 0.42 - 0.4 * max(0, v + 0.25) ** 2 - 0.9 * max(0, -0.6 - v) ** 2;
  add(smax(rect(x - 0.03, v + 0.3, 0.38 - 0.05 * v, 0.68, 0.26), abs(n - f) - 0.15, 0.12) + 0.05 * clamp(1 - abs(x - 0.03) / 0.06), 7);
}, 0.86, 0.3, 1.25, 0.32, 0.18, 1.1, 0.3, 0.04);

// Old Greg: a green face with painted lips looking out of long wet hair.
const h21Greg = h21Proto((x, v, n, ax) => {
  const d = smax(rect(x, v - 0.02, 0.86, 1.0, 0.5), abs(n - 0.2) - 0.28, 0.18);
  add(d < 0.08 ? d - 0.05 * noise(max(ax, v * 0.8) * 13 + 3 * noise(x * 2, v * 2, 1, 2), v * 1.5, 2, 5) - 0.02 * sin(max(ax * 1.1, v * 0.9 + 0.1) * 40) : d, 14);
  add(egg(x, v - 0.02, n - 0.32, 0.67, 0.84, 0.4), 1);
  melt(egg(x, v + 0.56, n - 0.5, 0.2, 0.13, 0.15), 0.08, 1);
  carve(egg(ax - 0.28, v - 0.2, n - 0.7, 0.22, 0.17, 0.2), 0.06, 11);
  add(egg(ax - 0.28, v - 0.19, n - 0.52, 0.12, 0.07, 0.07), 2);
  melt(limb(x, v, n, 0, 0.36, 0.6, 0, -0.08, 0.76, 0.07, 0.115), 0.08, 1);
  add(limb(ax, v, n, 0.06, -0.26, 0.69, 0.34, -0.34, 0.53, 0.085, 0.035), 5);
  add(limb(ax, v, n, 0, -0.42, 0.68, 0.28, -0.38, 0.55, 0.11, 0.045), 5);
}, 0.86, 0.24, 1.2, 0.2, 0.2, 1.05);

// USBehemoth: a plug for a skull, two squashed eyes and a jaw full of pegs.
const h21Usb = h21Proto((x, v, n, ax) => {
  add(box(x, v - 0.74, n - 0.4, 0.72, 0.34, 0.34, 0.07), 8);
  carve(max(abs(x - 0.36) - 0.04, 0.62 - n, 0.46 - v), 0.03, 8);
  carve(egg(ax - 0.42, v - 0.17, n - 0.46, 0.44, 0.22, 0.2), 0.04, 11);
  h21Lids(ax, v + 0.1 * (0.42 - ax), n, 0.44, 0.17, 0.36, 0.36, [0.17, 0.06, -0.06, -0.16], 10, 0.05);
  add(limb(ax, v, n, 0.1, 0.2, 0.3, 0.8, 0.42, 0.26, 0.09, 0.08), 1);
  carve(box(x, v + 0.24, n - 0.44, 0.78, 0.13, 0.2, 0.1), 0.04, 6);
  const q = every(x, 7, 0.225);
  add(egg(q, v + 0.27, n - 0.3, 0.1, 0.17, 0.14), 4);
  const j = limb(x, v, n, -0.66, -0.58, 0.24, 0.66, -0.58, 0.24, 0.19);
  melt(j < 0.1 ? j - 0.03 * noise(x * 8, v * 8, n * 8, 4) : j, 0.06, 1);
}, 0.86, 0.06, 1.15, 0.2, 0.08, 1.05, 0.55, 0.03);

// Nigel: one huge blank eye, one squint, a lump of a nose, and two buck teeth under a moustache.
const h21Nigel = h21Proto((x, v, n) => {
  const r = hypot(x - 0.46, v - 0.32);
  melt(hypot(r - 0.35, n - 0.34) - 0.14, 0.08, 1);
  add(egg(x - 0.46, v - 0.32, n - 0.28, 0.28, 0.28, 0.17), 2);
  h21Fold(x, v, n, [-0.3, 0.88, 0.2, 0.16, 0.2, 0.86, 0.26, 0.16, 0.6, 0.78, 0.22, 0.14], 1, 0.1);
  h21Fold(x, v, n, [-0.94, 0.5, 0.2, 0.1, -0.62, 0.68, 0.34, 0.14, -0.2, 0.58, 0.34, 0.08], 8);
  carve(egg(x + 0.58, v - 0.32, n - 0.42, 0.26, 0.17, 0.16), 0.04, 11);
  h21Eye(x, v, n, -0.56, 0.32, 0.2, 0.13, 0, 0, 0.4);
  h21Fold(x, v, n, [-0.86, 0.14, 0.26, 0.07, -0.58, 0.06, 0.34, 0.09, -0.34, 0.14, 0.36, 0.05], 13);
  melt(egg(x + 0.1, v - 0.02, n - 0.44, 0.31, 0.38, 0.28), 0.1, 13);
  melt(egg(abs(x + 0.1) - 0.25, v + 0.12, n - 0.4, 0.15, 0.17, 0.17), 0.05, 13);
  carve(egg(abs(x + 0.1) - 0.17, v + 0.24, n - 0.58, 0.06, 0.06, 0.1), 0.03, 11);
  h21Tache(abs(x + 0.03), v, n, [0.04, -0.46, 0.42, 0.07, 0.36, -0.36, 0.42, 0.12, 0.74, -0.26, 0.3, 0.14, 1.0, -0.4, 0.12, 0.06]);
  h21Teeth(x, v, n, [-0.21, -0.68, 0.24, 0.19, 0.17, 0.21, -0.68, 0.24, 0.19, 0.17]);
}, 0.86, 0.2, 1.22, 0.24, 0.18, 1.08, 0.52, 0.04);

// Glissant in a Box: a small frightened face at the bottom of a square frame.
const h21Box = h21Proto((x, v, n, ax) => {
  const q = rect(x, v - 0.02, 0.8, 0.86, 0.06);
  add(smax(abs(q + 0.02) - 0.075, abs(n - 0.3) - 0.22, 0.05) - 0.02 * noise(x * 7, v * 7, 1, 3), 12);
  carve(max(q + 0.09, 0.08 - n), 0.03, 6);
  add(smax(rect(x, v - 0.02, 0.7, 0.74, 0.16), abs(n) - 0.17, 0.08), 1);
  h21Fold(ax, v, n, [0.08, 0.44, 0.22, 0.09, 0.34, 0.54, 0.24, 0.1, 0.6, 0.44, 0.18, 0.08], 8);
  melt(hypot(hypot(ax - 0.34, v - 0.22) - 0.2, n - 0.18) - 0.055, 0.04, 1);
  h21Eye(x, v, n, -0.34, 0.22, 0.14, 0.15, 0, -0.1, 0.46);
  h21Eye(x, v, n, 0.34, 0.22, 0.14, 0.15, 0, -0.1, 0.46);
  melt(limb(x, v, n, 0, 0.3, 0.22, 0, -0.02, 0.32, 0.05, 0.08), 0.05, 1);
  carve(box(x, v + 0.23, n - 0.28, 0.52, 0.11, 0.14, 0.09), 0.03, 6);
  add(egg(every(x, 6, 0.165), v + 0.21, n - 0.18, 0.078, 0.085, 0.09), 4);
  h21Fold(ax, v, n, [0, -0.44, 0.24, 0.12, 0.44, -0.42, 0.22, 0.11, 0.6, -0.3, 0.16, 0.05], 5);
}, 0.86, 0.05, 1.3, 0.16, 0.06);

// Proto1: a round pit of a mouth with a full set of long teeth, the eyes pushed up onto the crown.
const h21Pit = h21Proto((x, v, n, ax) => {
  const V = v + 0.28, m = disc(x, V, 0.78, 0.6);
  melt(hypot(m - 0.06, n - 0.34) - 0.12, 0.08, 5);
  h21Fold(ax, v, n, [0, 0.42, 0.52, 0.08, 0.4, 0.36, 0.48, 0.09, 0.84, 0.02, 0.32, 0.08], 10);
  carve(max(m, -0.06 - n), 0.06, 6);
  if (m < 0.3) {
    const a = atan2(V / 0.56, x / 0.78), up = a > 0, s = 0.34, i = clamp(round(((up ? a : -a) - PI / 2) / s), -4, 4), b = (PI / 2 + i * s) * (up ? 1 : -1);
    const u = x - 0.66 * cos(b), w = V - (up ? 0.36 : 0.42) * sin(b), p = u * sin(b) - w * cos(b), q = w * sin(b) + u * cos(b);
    add(egg(p, q, n - 0.26, 0.1, 0.21, 0.13), 4);
  }
  carve(egg(ax - 0.42, v - 0.7, n - 0.56, 0.27, 0.16, 0.22), 0.05, 11);
  h21Eye(x, v, n, -0.42, 0.69, 0.28, 0.17, 0, 0, 0);
  h21Eye(x, v, n, 0.42, 0.69, 0.28, 0.17, 0, 0, 0);
  h21Fold(ax, v, n, [0.12, 0.74, 0.42, 0.07, 0.42, 0.9, 0.4, 0.1, 0.78, 0.74, 0.24, 0.07], 8);
  h21Fold(ax, v, n, [0.16, 0.6, 0.42, 0.05, 0.42, 0.53, 0.44, 0.06, 0.74, 0.58, 0.3, 0.05], 1);
}, 0.88, 0.24, 1.25, 0.28, 0.18, 1.05, 0.3, 0.04);

// Duckerson: a long face with sunken eyes, a puckered mouth studded round its rim, and lobes for ears.
const h21Duck = h21Proto((x, v, n, ax) => {
  add(egg(ax - 0.78, v + 0.22, n - 0.12, 0.24, 0.48, 0.26), 1);
  melt(egg(x, v + 0.36, n - 0.22, 0.62, 0.62, 0.32), 0.12, 1);
  carve(egg(ax - 0.4, v - 0.44, n - 0.46, 0.33, 0.27, 0.3), 0.06, 11);
  melt(hypot(disc(ax - 0.4, v - 0.44, 0.25, 0.2), n - 0.3) - 0.045, 0.04, 1);
  h21Eye(x, v, n, -0.4, 0.44, 0.16, 0.14, 0, 0, 0);
  h21Eye(x, v, n, 0.4, 0.44, 0.16, 0.14, 0, 0, 0);
  h21Fold(ax, v, n, [0, 0.62, 0.38, 0.09, 0.4, 0.8, 0.36, 0.11, 0.8, 0.6, 0.2, 0.09], 8);
  melt(limb(x, v, n, 0, 0.6, 0.4, 0, 0.14, 0.52, 0.08, 0.12), 0.06, 13);
  melt(egg(ax - 0.13, v - 0.12, n - 0.44, 0.08, 0.07, 0.1), 0.04, 13);
  const m = hypot(x, v + 0.38), a = atan2(v + 0.38, x), s = PI / 6, b = a - s * round(a / s);
  carve(egg(x, v + 0.38, n - 0.6, 0.25, 0.25, 0.2), 0.04, 6);
  add(egg(m * cos(b) - 0.29, m * sin(b), n - 0.52, 0.07, 0.065, 0.07), 10);
  add(egg(x, v + 0.38, n - 0.4, 0.09, 0.08, 0.08), 4);
}, 0.86, 0.26, 1.2, 0.16, 0.2, 1.08, 0.6, 0.05);

// The JD Carp: a fish all lips, wrapped in a skin as crumpled as foil.
const h21Carp = h21Proto((x, v, n, ax) => {
  const w = 0.16 * noise(x * 3.6 + v, v * 7, n * 4, 2) + 0.05 * noise(x * 9, v * 13, 3, 6);
  // Smooth jaw below, foil above, and the mouth a long dark gash between them.
  melt(limb(ax, v, n, 0, -0.72, 0.3, 0.7, -0.6, 0.2, 0.22, 0.16), 0.08, 5);
  add(smax(rect(x, v - 0.24 - 0.12 * x * x, 0.86, 0.6, 0.3), abs(n - 0.12) - 0.28, 0.2) - w, 1);
  melt(limb(ax, v, n, 0, -0.28, 0.44, 0.76, -0.1, 0.26, 0.15, 0.1) - w * 0.8, 0.05, 1);
  carve(tube(ax, v, n, [0, -0.5, 0.56, 0.085, 0.5, -0.42, 0.46, 0.08, 0.92, -0.2, 0.26, 0.05]), 0.03, 6);
  carve(limb(ax, v, n, 0.24, 0.12, 0.52, 0.66, 0.26, 0.42, 0.075, 0.055), 0.04, 11);
  h21Fold(ax, v, n, [0.2, 0.28, 0.44, 0.06, 0.44, 0.42, 0.42, 0.09, 0.74, 0.36, 0.28, 0.06], 1);
  if (material() === 1 && dist() < 0.05) paint(noise(x * 2.6, v * 4, 1, 8) + 0.25 * noise(x * 9, v * 12, 1, 5) - 0.35 * v > 0.72 ? -1 : 1, 8);
}, 0.86, 0.16, 1.15, 0.12, 0.14);

// Larry: goggling over bronze bags, a tuft on top, one ear, two silver teeth.
const h21Larry = h21Proto((x, v, n, ax) => {
  add(egg(x + 0.94, v - 0.02, n - 0.1, 0.16, 0.24, 0.16), 10);
  for (const c of [-0.1, 0.02, 0.14]) add(limb(x, v, n, c - 0.1, 0.98, 0.2, c, 0.42, 0.36, 0.09, 0.05), 14);
  carve(egg(ax - 0.4, v - 0.12, n - 0.48, 0.32, 0.22, 0.22), 0.05, 11);
  h21Eye(x, v, n, -0.38, 0.14, 0.22, 0.17, 0.2, 0, 0.5);
  h21Eye(x, v, n, 0.42, 0.14, 0.22, 0.17, 0.1, 0, 0.5);
  h21Fold(ax, v, n, [0.08, 0.3, 0.4, 0.05, 0.36, 0.42, 0.4, 0.075, 0.74, 0.28, 0.24, 0.05], 8);
  h21Fold(ax, v, n, [0.12, 0, 0.38, 0.045, 0.4, -0.12, 0.4, 0.06, 0.74, 0.06, 0.26, 0.05], 1);
  melt(limb(x, v, n, 0, 0.32, 0.34, 0, -0.12, 0.5, 0.07, 0.12), 0.05, 13);
  h21Tache(ax, v, n, [0.03, -0.32, 0.44, 0.08, 0.3, -0.42, 0.44, 0.14, 0.66, -0.36, 0.34, 0.14, 0.96, -0.1, 0.14, 0.07]);
  h21Teeth(x, v, n, [-0.21, -0.72, 0.2, 0.19, 0.13, 0.21, -0.72, 0.2, 0.19, 0.13]);
}, 0.84, 0.24, 1.25, 0.24, 0.2, 1.07, 0.55, 0.06);

// Curley: one eye squeezed shut in a nest of wrinkles, gold brows and a gold moustache rolled up at the ends.
const h21Curley = h21Proto((x, v, n, ax) => {
  carve(egg(x - 0.42, v - 0.2, n - 0.46, 0.27, 0.27, 0.22), 0.05, 11);
  h21Eye(x, v, n, 0.42, 0.22, 0.2, 0.17, 0, 0, 0);
  h21Fold(x, v, n, [0.18, 0.06, 0.36, 0.05, 0.42, -0.02, 0.4, 0.06, 0.68, 0.08, 0.28, 0.05], 1);
  h21Lids(x, v + 0.12 * (x + 0.42), n, -0.42, 0.2, 0.32, 0.36, [0.24, 0.12, 0.01, -0.1, -0.21], 1, 0.05);
  h21Fold(x, v, n, [-0.78, 0.52, 0.22, 0.07, -0.44, 0.64, 0.34, 0.11, -0.12, 0.5, 0.38, 0.06], 8);
  h21Fold(x, v, n, [0.12, 0.5, 0.38, 0.06, 0.42, 0.62, 0.36, 0.1, 0.78, 0.44, 0.22, 0.07], 8);
  for (const c of [-0.08, 0.04, 0.15]) melt(limb(x, v, n, c - 0.04, 0.94, 0.16, c, 0.66, 0.3, 0.09, 0.06), 0.03, 14);
  melt(limb(x, v, n, 0, 0.5, 0.36, 0, -0.1, 0.46, 0.05, 0.08), 0.04, 13);
  h21Tache(ax, v, n, [0.03, -0.24, 0.44, 0.07, 0.36, -0.36, 0.42, 0.13, 0.74, -0.3, 0.3, 0.13, 0.98, -0.04, 0.14, 0.09, 0.9, 0.16, 0.16, 0.05]);
  h21Teeth(x, v, n, [-0.23, -0.66, 0.2, 0.19, 0.15, 0.2, -0.7, 0.2, 0.19, 0.16]);
}, 0.84, 0.2, 1.2, 0.24, 0.16, 1.07, 0.55, 0.05);

// Moe: two lilac eyes under bronze brows drawn together, a thin nose, and two small teeth.
const h21Moe = h21Proto((x, v, n, ax) => {
  h21Fold(ax, v, n, [0, 0.74, 0.28, 0.13, 0.4, 0.8, 0.26, 0.12, 0.72, 0.9, 0.1, 0.14], 14, 0.12);
  melt(egg(x + 0.1, v - 0.94, n - 0.16, 0.26, 0.15, 0.15), 0.06, 14);
  carve(egg(ax - 0.42, v - 0.2, n - 0.48, 0.29, 0.25, 0.24), 0.05, 11);
  h21Eye(x, v, n, -0.42, 0.2, 0.2, 0.19, 0, 0, 0.36);
  h21Eye(x, v, n, 0.42, 0.2, 0.2, 0.19, 0.1, -0.1, 0.36);
  h21Fold(ax, v, n, [0.09, 0.26, 0.42, 0.055, 0.26, 0.52, 0.4, 0.085, 0.52, 0.6, 0.34, 0.08, 0.78, 0.44, 0.2, 0.05], 8);
  h21Fold(ax, v, n, [0.16, 0.0, 0.38, 0.05, 0.42, -0.1, 0.4, 0.06, 0.74, 0.02, 0.24, 0.05], 1);
  h21Fold(ax, v, n, [0.2, -0.12, 0.38, 0.045, 0.44, -0.22, 0.4, 0.05, 0.8, -0.1, 0.22, 0.05], 1);
  melt(limb(x, v, n, 0, 0.36, 0.38, 0, -0.1, 0.46, 0.05, 0.07), 0.04, 1);
  add(ball(x, v + 0.2, n - 0.46, 0.09), 13);
  h21Tache(ax, v, n, [0.04, -0.36, 0.42, 0.07, 0.4, -0.44, 0.4, 0.12, 0.76, -0.32, 0.28, 0.12, 0.98, 0.0, 0.12, 0.07]);
  h21Teeth(x, v, n, [-0.14, -0.62, 0.3, 0.1, 0.1, 0.16, -0.66, 0.3, 0.12, 0.11]);
}, 0.84, 0.2, 1.2, 0.24, 0.16, 1.07, 0.55, 0.05);

// Moustachio: a square head with a drooping nose, half a moustache on each side and six teeth in a row.
const h21Moust = h21Proto((x, v, n, ax) => {
  h21Fold(ax, v, n, [0, 0.76, 0.26, 0.16, 0.4, 0.82, 0.26, 0.17, 0.74, 0.76, 0.12, 0.17], 14, 0.14);
  carve(egg(ax - 0.42, v - 0.36, n - 0.46, 0.3, 0.24, 0.24), 0.05, 11);
  h21Eye(x, v, n, -0.4, 0.38, 0.16, 0.16, 0.1, 0.1, 0.4);
  h21Eye(x, v, n, 0.44, 0.36, 0.16, 0.16, 0, 0, 0);
  h21Fold(ax, v, n, [0.2, 0.2, 0.34, 0.05, 0.44, 0.1, 0.36, 0.06, 0.74, 0.2, 0.24, 0.05], 1);
  h21Fold(ax, v, n, [0.2, 0.04, 0.32, 0.05, 0.48, -0.06, 0.34, 0.06, 0.78, 0.04, 0.2, 0.05], 1);
  melt(limb(x, v, n, 0, 0.6, 0.32, 0, 0.0, 0.5, 0.1, 0.17), 0.05, 13);
  melt(egg(ax - 0.19, v + 0.04, n - 0.42, 0.14, 0.13, 0.15), 0.04, 13);
  add(smax(egg(ax - 0.46, v + 0.26, n - 0.34, 0.38, 0.13, 0.15), v + 0.18 + 0.1 * (ax - 0.46), 0.05), 9);
  add(box(every(x, 6, 0.27), v + 0.53, n - 0.22, 0.1, 0.115, 0.1, 0.05), 4);
}, 0.88, 0.12, 1.2, 0.22, 0.12, 1.08, 0.55, 0.05);

// Swirley: a curl of hair on the brow, sore red eyes at odds with each other and teeth all along the chin.
const h21Swirl = h21Proto((x, v, n, ax) => {
  add(smax(rect(x, v - 0.06, 0.9, 0.9, 0.3), abs(n - 0.12) - 0.24, 0.16), 1);
  add(coil(x - 0.1, v - 0.68, n - 0.36, 0.34, 1.6, 0.075, 0.3), 14);
  h21Fold(x, v, n, [-0.8, 0.58, 0.26, 0.045, -0.56, 0.68, 0.36, 0.07, -0.34, 0.5, 0.4, 0.07, -0.1, 0.28, 0.44, 0.06], 8, 0.02);
  h21Fold(x, v, n, [0.24, 0.34, 0.4, 0.05, 0.54, 0.4, 0.36, 0.09, 0.84, 0.28, 0.22, 0.05], 8, 0.02);
  for (const [a, b] of [[-0.48, 0.12], [0.52, -0.02]]) {
    const d = disc(x - a, v - b - 0.1 * (x - a), 0.27, 0.18);
    add(hypot(d, n - 0.35) - 0.05, 11);
    carve(max(d, 0.3 - n), 0.02, 2);
    h21Eye(x, v, n, a, b, 0.16, 0.22, 0, 0, 0.42);
    paint(hypot(x - a, v - b, n - 0.38) - 0.045, 6);
  }
  melt(egg(x, v + 0.3, n - 0.42, 0.2, 0.26, 0.24), 0.1, 1);
  melt(egg(ax - 0.17, v + 0.42, n - 0.4, 0.1, 0.1, 0.12), 0.05, 1);
  h21Fold(ax, v, n, [0.22, -0.54, 0.38, 0.07, 0.5, -0.46, 0.38, 0.12, 0.84, -0.36, 0.2, 0.06], 9, 0.03);
  add(egg(every(x, 7, 0.245), v + 0.84, n - 0.2, 0.105, 0.14, 0.13), 4);
}, 0.88, 0.14, 1.15, 0.1, 0.14, 1.05, 0.5, 0.03);

// Under Delight: a crooked laugh as wide as the key, three great teeth above, a row below and a tongue in the corner.
const h21Delight = h21Proto((x, v, n, ax) => {
  add(smax(rect(x, v - 0.02, 0.86, 0.94, 0.34), abs(n - 0.12) - 0.26, 0.16), 1);
  const e = v + 0.34 - 0.12 * x - 0.22 * x * x, d = rect(x, e, 0.76, 0.33, 0.28);
  melt(hypot(d, n - 0.36) - 0.08, 0.05, 1);
  h21Fold(x, v, n, [-0.72, 0.0, 0.34, 0.05, -0.4, 0.02, 0.44, 0.06, 0.0, -0.04, 0.46, 0.06, 0.4, 0.1, 0.42, 0.06, 0.74, 0.26, 0.28, 0.05], 5, 0.02);
  carve(max(d + 0.03, 0.02 - n), 0.04, 6);
  add(egg(x - 0.66, e - 0.04, n - 0.3, 0.27, 0.27, 0.2), 7);
  h21Teeth(x, v, n, [-0.48, -0.16, 0.36, 0.14, 0.13, -0.15, -0.2, 0.38, 0.15, 0.14, 0.18, -0.13, 0.38, 0.15, 0.13, 0.44, 0.02, 0.34, 0.09, 0.09]);
  add(egg(every(x + 0.02, 7, 0.16), e + 0.27, n - 0.34, 0.085, 0.1, 0.1), 4);
  carve(egg(x + 0.44, v - 0.4, n - 0.5, 0.24, 0.18, 0.18), 0.05, 11);
  h21Eye(x, v, n, -0.44, 0.4, 0.26, 0.17, 0.1, 0.1, 0.42);
  h21Fold(x, v, n, [-0.72, 0.52, 0.28, 0.045, -0.46, 0.7, 0.38, 0.055, -0.18, 0.66, 0.4, 0.04], 8, 0.02);
  carve(egg(x - 0.46, v - 0.62, n - 0.44, 0.26, 0.24, 0.16), 0.04, 11);
  add(egg(x - 0.46, v - 0.62, n - 0.27, 0.2, 0.2, 0.15), 2);
  h21Fold(x, v, n, [0.2, 0.8, 0.34, 0.07, 0.46, 0.92, 0.3, 0.09, 0.72, 0.76, 0.22, 0.07], 1, 0.05);
  melt(limb(x, v, n, 0.02, 0.7, 0.38, 0.04, 0.26, 0.58, 0.09, 0.14), 0.07, 13);
}, 0.86, 0.14, 1.15, 0.1, 0.14, 1.03, 0.5, 0.03);

// Spamray: a pink dandy with ink-black brows, a moustache like a brush and four teeth in a red grin.
const h21Spam = h21Proto((x, v, n, ax) => {
  const r = rect(x, v - 0.3, 0.8, 0.7, 0.3);
  add(smax(r, abs(n - 0.12) - 0.26, 0.16), 1);
  add(smax(limb(x, v, n, 0.02, 0.96, 0.22, 0.26, 0.78, 0.36, 0.16, 0.07), -1, 0.01) - 0.02 * sin(x * 40), 14);
  carve(egg(ax - 0.42, v - 0.36, n - 0.5, 0.22, 0.14, 0.16), 0.05, 1);
  h21Eye(x, v, n, -0.42, 0.36, 0.24, 0.15, 0.1, 0, 0.36);
  h21Eye(x, v, n, 0.42, 0.36, 0.24, 0.15, 0.1, 0, 0.36);
  h21Fold(ax, v, n, [0.18, 0.52, 0.42, 0.075, 0.46, 0.64, 0.38, 0.09, 0.76, 0.54, 0.24, 0.05], 8, 0.02);
  melt(limb(x, v, n, 0, 0.6, 0.38, 0, 0.06, 0.6, 0.08, 0.14), 0.07, 13);
  melt(egg(ax - 0.13, v - 0.02, n - 0.5, 0.09, 0.08, 0.1), 0.04, 13);
  h21Tache(ax, v, n, [0.03, -0.12, 0.44, 0.1, 0.38, -0.14, 0.42, 0.17, 0.72, -0.06, 0.28, 0.17, 0.88, 0.1, 0.12, 0.12]);
  h21Fold(ax, v, n, [0, -0.7, 0.34, 0.09, 0.44, -0.6, 0.32, 0.09, 0.84, -0.32, 0.18, 0.05], 5, 0.02);
  h21Fold(ax, v, n, [0, -0.56, 0.32, 0.08, 0.44, -0.48, 0.3, 0.08, 0.72, -0.34, 0.2, 0.05], 7, 0.02);
  h21Teeth(x, v, n, [-0.5, -0.36, 0.34, 0.12, 0.13, -0.18, -0.4, 0.38, 0.13, 0.15, 0.16, -0.4, 0.38, 0.13, 0.15, 0.5, -0.36, 0.34, 0.12, 0.13]);
}, 0.84, 0.16, 1.15, 0.12, 0.14, 1.04, 0.72);

// Curley Jefferson: furious brows over popping eyes, a red nose and clenched teeth in thick pink lips.
const h21Jeff = h21Proto((x, v, n, ax) => {
  add(egg(ax - 0.92, v - 0.2, n - 0.02, 0.12, 0.3, 0.2), 14);
  add(smax(rect(x, v - 0.06, 0.84, 0.88, 0.34), abs(n - 0.14) - 0.26, 0.18), 1);
  carve(egg(ax - 0.44, v - 0.28, n - 0.52, 0.29, 0.2, 0.2), 0.05, 11);
  h21Eye(x, v, n, -0.44, 0.27, 0.24, 0.18, 0.1, 0, 0.3);
  h21Eye(x, v, n, 0.44, 0.27, 0.24, 0.18, 0.1, 0, 0.3);
  h21Fold(ax, v, n, [0.26, 0.38, 0.42, 0.04, 0.46, 0.45, 0.42, 0.055, 0.68, 0.38, 0.32, 0.04], 10, 0.02);
  h21Fold(ax, v, n, [0.13, 0.48, 0.44, 0.09, 0.42, 0.64, 0.4, 0.09, 0.72, 0.72, 0.28, 0.05], 8, 0.02);
  melt(limb(x, v, n, 0, 0.42, 0.4, 0, 0.12, 0.52, 0.08, 0.1), 0.08, 1);
  melt(egg(x, v - 0.02, n - 0.52, 0.14, 0.12, 0.14), 0.04, 13);
  melt(egg(ax - 0.12, v + 0.02, n - 0.46, 0.08, 0.07, 0.1), 0.03, 13);
  paint(egg(ax - 0.7, v + 0.02, n - 0.36, 0.16, 0.12, 0.3), 17);
  const d = rect(x, v + 0.42, 0.4, 0.22, 0.18);
  melt(hypot(d, n - 0.42) - 0.09, 0.05, 5);
  carve(max(d + 0.02, 0.32 - n), 0.03, 6);
  if (d < 0.1) { const t = every(x, 4, 0.18), w = abs(v + 0.42); add(box(t, w - 0.1, n - 0.36, 0.08, 0.09, 0.08, 0.03), 4); }
}, 0.86, 0.18, 1.15, 0.12, 0.16, 1.05, 0.55, 0.03);

// Protocat: a cat with its eyes screwed up, a red nose and two rows of little pink teeth all the way round.
const h21Cat = h21Proto((x, v, n, ax, y, z) => {
  melt(limb(ax, v, n, 0.6, 0.74, 0.12, 0.76, 0.94, 0.1, 0.2, 0.11), 0.12, 14);
  h21Fold(ax, v, n, [0, 0.7, 0.32, 0.12, 0.4, 0.8, 0.32, 0.11, 0.7, 0.8, 0.2, 0.12], 14, 0.1);
  carve(egg(ax - 0.42, v - 0.32, n - 0.46, 0.34, 0.27, 0.22), 0.05, 11);
  h21Lids(ax, v + 0.12 * (ax - 0.42), n, 0.43, 0.31, 0.29, 0.36, [0.17, 0.03, -0.11, -0.22], 10, 0.05);
  melt(limb(x, v, n, 0, 0.7, 0.34, 0, 0.08, 0.5, 0.1, 0.13), 0.06, 1);
  add(smax(poly(ax, v, [-1, 0.14, 0.24, 0.1, 0.13, -0.04, 0.09, -0.24, -1, -0.24]), abs(n - 0.46) - 0.14, 0.05), 13);
  h21Fold(ax, v, n, [0.06, -0.14, 0.42, 0.08, 0.4, -0.14, 0.42, 0.12, 0.8, -0.02, 0.2, 0.08], 1);
  const b = 0.05 * ax * ax;
  carve(max(rect(x, v + 0.52 - b, 0.86, 0.09, 0.05), 0.16 - n), 0.03, 6);
  add(egg(every(x, 8, 0.215), v + 0.37 - b, n - 0.25, 0.105, 0.115, 0.12), 4);
  add(egg(every(x, 7, 0.225), v + 0.68 - b, n - 0.22, 0.095, 0.095, 0.1), 4);
}, 0.88, 0.14, 1.2, 0.2, 0.12, 1.06, 0.55, 0.05);

// A Rose by Any Other Brain: a sleeping face, green and gold, with a red rose where its cheek should be.
const h21Rose = h21Proto((x, v, n, ax) => {
  add(egg(x + 0.08, v - 0.18, n - 0.2, 0.84, 0.82, 0.42), 1);
  melt(egg(x + 0.36, v + 0.5, n - 0.12, 0.42, 0.42, 0.24), 0.14, 1);
  for (const [a, b, s] of [[-0.46, 0.22, -0.55], [0.2, 0.62, -0.5]]) {
    const p = (x - a) * cos(s) + (v - b) * sin(s), q = (v - b) * cos(s) - (x - a) * sin(s);
    const g = a < 0 ? 1 : 0.8;
    carve(egg(p, q, n - 0.62, 0.4 * g, 0.3 * g, 0.24), 0.05, 1);
    melt(egg(p, q + 0.01, n - 0.44, 0.34 * g, 0.2 * g, 0.2), 0.03, 1);
    if (n > 0.4) paint(disc(p, q - 0.02, 0.37 * g, 0.24 * g), 10);
    // The lashes: a sagging dark line under the lid, and a crease above it.
    const l = tube(p, q, n, [-0.38 * g, 0.03, 0.5, 0.03, -0.18 * g, -0.13 * g, 0.55, 0.045, 0.16 * g, -0.14 * g, 0.56, 0.045, 0.38 * g, 0.0, 0.5, 0.03]);
    carve(l, 0.02, 11);
    carve(tube(p, q, n, [-0.34 * g, 0.1, 0.5, 0.025, 0, 0.22 * g, 0.58, 0.035, 0.34 * g, 0.08, 0.5, 0.025]), 0.02, 11);
  }
  melt(limb(x, v, n, -0.16, 0.66, 0.58, -0.02, 0.24, 0.68, 0.06, 0.12), 0.05, 13);
  // The rose: petals laid round each other.
  const p = x - 0.5, q = v + 0.2, r = hypot(p, q * 0.92), d = egg(p, q, n - 0.36, 0.52, 0.56, 0.38);
  if (d < 0.1) {
    let t = atan2(q, p) / (2 * PI); t -= floor(t);
    const f = r / 0.15 - t + 0.5 * noise(p * 5, q * 5, 1, 4), g = f - floor(f);
    add(d - 0.07 * g + 0.02, 15);
    if (g < 0.2) paint(r - 0.54, 16);
  } else add(d, 15);
  melt(egg(x - 0.3, v + 0.82, n - 0.12, 0.34, 0.2, 0.16), 0.05, 15);
}, 0.84, 0.2, 1.1, 0.1, 0.16, 1.05, 0.62, 0.03);

// Lumber-Chap: a bearded woodsman in a checked cap, orange shirt and blue braces.
const h21Lumber = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x), w = v - 0.06;
  begin();
  add(cap(x, y, z, 0.6, 0.24, 0, 0.8), 0);
  if (dist() > 1.1) return dist() - 0.7;
  if (z < 0.9) paint(abs(ax - 0.56 - 0.26 * (0.7 - z)) - 0.13, 12);
  if (v < -0.75) return dist();
  // The head, on a neck as wide as itself.
  add(box(x, w - 0.24, n - 0.32, 0.43, 0.72, 0.36, 0.24), 1);
  add(egg(ax - 0.47, w - 0.3, n - 0.22, 0.09, 0.16, 0.11), 1);
  const t = smax(limb(ax, w, n, 0, -0.04, 0.42, 0, -0.36, 0.42, 0.5, 0.36), w - 0.14 - 0.55 * max(0, ax - 0.22), 0.06);
  melt(t < 0.06 ? t - 0.022 * sin(x * 30 + 5 * noise(x * 3, v * 5, 1, 3)) : t, 0.03, 9);
  add(limb(ax, w, n, 0.02, 0.1, 0.92, 0.28, 0.0, 0.78, 0.07, 0.06), 9);
  add(limb(ax, w, n, 0, -0.08, 0.91, 0.12, -0.1, 0.87, 0.05, 0.035), 5);
  carve(egg(ax - 0.19, w - 0.38, n - 0.72, 0.13, 0.08, 0.09), 0.04, 1);
  add(egg(ax - 0.19, w - 0.37, n - 0.62, 0.09, 0.055, 0.06), 2);
  paint(hypot(ax - 0.19, w - 0.37) - 0.045, 3);
  melt(limb(x, w, n, 0, 0.44, 0.66, 0, 0.2, 0.8, 0.055, 0.095), 0.04, 1);
  add(limb(ax, w, n, 0.08, 0.49, 0.7, 0.32, 0.5, 0.6, 0.055, 0.04), 8);
  add(limb(x, w, n, -0.26, 0.66, 0.66, 0.14, 0.62, 0.7, 0.085, 0.05), 9);
  add(smax(egg(x, w - 0.9, n - 0.3, 0.5, 0.42, 0.45), 0.68 - w, 0.06), 14);
  add(tube(ax, w, n, [0, 0.72, 0.74, 0.1, 0.32, 0.74, 0.62, 0.1, 0.49, 0.78, 0.3, 0.1]), 14);
  return dist();
};

const h21At = (map, ...at) => ({ map, step: 0.75, of: (name, k) => at.includes(k) });

model('43d79c2', 'Hunger Work Studio', 'Binge-face Protokeys', 'body face eye pupil tooth lip mouth tongue brow tache ridge socket rim nose hair petal fold cheek',
  { face: 'body', pupil: 'mouth', lip: 'face', tongue: 'lip', brow: 'face', tache: 'brow', ridge: 'brow', socket: 'mouth', rim: 'tooth', nose: 'face', hair: 'body', petal: 'lip', fold: 'mouth', cheek: 'face' }, h21Gape, { step: 0.65, defaults: { mouth: '#16181a' }, shapes: {
    greg: h21At(h21Greg, 1), usb: h21At(h21Usb, 2), nigel: h21At(h21Nigel, 3), box: h21At(h21Box, 4), pit: h21At(h21Pit, 5), duck: h21At(h21Duck, 6, 12), carp: h21At(h21Carp, 7),
    larry: h21At(h21Larry, 8), curley: h21At(h21Curley, 9), moe: h21At(h21Moe, 10), moust: h21At(h21Moust, 11), swirl: h21At(h21Swirl, 13), delight: h21At(h21Delight, 14),
    spam: h21At(h21Spam, 15), jeff: h21At(h21Jeff, 16), cat: h21At(h21Cat, 17), rose: h21At(h21Rose, 18), lumber: h21At(h21Lumber, 19),
  } });

// --- Grimey as Fuck: Miscellaneous ----------------------------------------------------------
// Test pulls and prototypes from Grimey's bench: early Grimaces, Trash Pandas and Typebeasts, a melting three-eyed
// blob, a Furby and two flat keys.

// Prototype Glob: a pillow of a key under a skin that hangs in points, with a heart-shaped mouth and three crossed-out eyes.
const h22GlobSkin = [-0.52, 0.6, -0.3, 0.86, 0.06, 0.9, 0.26, 0.76, 0.32, 0.48, 0.52, 0.42, 0.9, 0.38, 1.02, 0.18, 0.9, -0.1, 0.82, -0.34, 0.96, -0.8, 0.68, -0.6, 0.44, -0.64, 0.16, -0.84, -0.04, -0.68, -0.22, -0.8, -0.4, -0.68, -0.68, -0.84, -0.72, -0.5, -0.92, -0.24, -0.96, 0.12, -0.8, 0.28, -0.6, 0.34];
const h22GlobMouth = [-0.5, 0, -0.4, 0.22, -0.17, 0.35, -0.02, 0.37, 0.23, 0.27, 0.36, 0.08, 0.41, -0.15, 0.34, -0.35, 0.21, -0.38, 0.08, -0.25, -0.05, -0.17, -0.17, -0.25, -0.29, -0.38, -0.42, -0.37, -0.49, -0.2].map((v) => v * 1.06);
const h22Glob = (x, y, z) => {
  begin();
  const b = cap(x, y, z, 0.94, 0.26, 0, 1.02);
  add(b, 0);
  if (b > 0.4) return b - 0.25;
  // Under the skin a second one, its hem at half height.
  const a = atan2(y, x), q = max(abs(x), abs(y));
  if (b < 0.12) swell(0.05 * smooth(-0.03, 0.03, z - 0.4 - 0.14 * abs(sin(a * 3.5 + 0.6))));
  if (z > 0.35 && q < 1.15) {
    raise(poly(x, y, h22GlobSkin), 0.07, 0, 0.05);
    for (const [ex, ey, w, h] of [[-0.05, 0.69, 0.25, 0.16], [-0.78, 0.0, 0.17, 0.2], [0.76, 0.13, 0.22, 0.19]]) {
      const u = x - ex, v = y - ey, d = disc(u, v, w, h);
      if (d > 0.2) continue;
      melt(hypot(d - 0.065, b - 0.09) - 0.06, 0.03, 0);
      melt(egg(u, v, b - 0.03, w * 0.95, h * 0.95, 0.22), 0.01, 2);
      sink(min(line(u, v, -0.06, -0.06, 0.06, 0.06, 0.022), line(u, v, -0.06, 0.06, 0.06, -0.06, 0.02)), 0.03, 3, 0.02);
    }
    if (q < 0.75) {
      const m = poly(x, y, h22GlobMouth);
      carve(max(m, 0.7 - z), 0.04, 1);
      melt(hypot(m - 0.03, b - 0.1) - 0.1, 0.03, 0);
      add(egg(x + 0.27, (y + 0.08) * 0.9 + (x + 0.27) * 0.3, z - 0.82, 0.08, 0.14, 0.14), 0);
      add(egg(x - 0.04, y - 0.06, z - 0.82, 0.08, 0.18, 0.16), 0);
      add(egg(x - 0.23, y + 0.12, z - 0.82, 0.07, 0.13, 0.14), 0);
    }
    for (const [u, v] of [[-0.78, -0.62], [0.78, -0.55], [0.6, 0.6], [-0.7, 0.52]]) melt(ball(x - u, y - v, b - 0.03, 0.055), 0.04, 0);
  }
  return dist();
};

// Trash Panda v2, revisions 5 and 6: the finished sculpt with a broader muzzle, a bigger nose, full cheeks and a fat tongue.
const h22PandaSix = (() => { const body = lend('k848c6294'), c = cos(0.56), s = sin(0.56); return (x, y, z) => {
  const q = box(x, y, z - 1, 1.24, 1.24, 1.2);
  if (q > 0.3) return q;
  const d = body(x, y, z), ax = abs(x), Z = z - 0.6, v = y * c + Z * s - 0.08, n = Z * c - y * s;
  if (n < 0 || v > 0.4) return d;
  melt(egg(ax - 0.7, v + 0.55, n - 0.16, 0.24, 0.32, 0.2) - 0.012 * sin((v + ax * 0.6) * 30), 0.06, 2);
  melt(limb(x, v, n, 0, 0.2, 0.36, 0, -0.18, 0.58, 0.14, 0.24), 0.08, 3);
  melt(egg(ax - 0.26, v + 0.36, n - 0.5, 0.36, 0.23, 0.27), 0.05, 3);
  if (v < -0.3) carve(limb(x, v, n, 0, -0.28, 0.84, 0, -0.6, 0.72, 0.025), 0.04, 3);
  if (n > 0.5) carve(min(ball(ax - 0.34, v + 0.32, n - 0.77, 0.04), ball(ax - 0.44, v + 0.42, n - 0.7, 0.04)), 0.02, 3);
  add(egg(x, v + 0.12, n - 0.8, 0.22, 0.15, 0.13), 4);
  carve(ball(ax - 0.09, v + 0.15, n - 0.91, 0.05), 0.02, 9);
  add(limb(ax, v, n, 0.3, -0.54, 0.52, 0.3, -0.76, 0.5, 0.085, 0.03), 11);
  add(box(x, v + 0.8, n - 0.5, 0.17, 0.22, 0.1, 0.09) + 0.035 * clamp(1 - ax / 0.05), 8);
  return dist();
}; })();

// Prototype: Grimace v2 with hypnotic spirals for eyes.
const h22GrimSpiral = (() => { const body = lend('k27990dcf'), c = cos(0.62), s = sin(0.62); return (x, y, z) => {
  const d = body(x, y, z);
  if (d < 0.05 && material() === 2 && z > 0.8) {
    const ax = abs(x) - 0.5, v = y * C + (z - 0.6) * S - 0.42, r = hypot(ax, v), t = r / 0.066 - atan2(v, ax) / (2 * PI);
    if (ax > 0.1 && v < -0.3) paint(-1, 8); else if (t - floor(t) < 0.5) paint(-1, 9);
  }
  return d;
}; })();

// Typebeast v2 prototypes: a heavy snout, three ball eyes in front of a rolled brow, bulbs of teeth in a loose jaw.
const h22Brow = [0.36, -0.74, 0.76, 0.13, 0.7, -0.4, 0.76, 0.14, 0.93, 0.02, 0.78, 0.14, 0.9, 0.36, 1.02, 0.17, 0.72, 0.46, 1.28, 0.2, 0.38, 0.52, 1.46, 0.21, 0, 0.54, 1.5, 0.21];
const h22JawSide = [0.86, -0.62, 0.72, 0.07, 0.97, -0.42, 0.34, 0.085, 1.0, -0.05, 0.26, 0.09, 0.99, 0.3, 0.42, 0.09, 0.95, 0.64, 0.82, 0.08];
const h22JawEdge = [0.3, -0.92, 0.72, 0.06, 0.36, -1.0, 0.32, 0.08, 0.62, -1.0, 0.16, 0.085, 0.9, -0.9, 0.26, 0.08, 0.92, -0.72, 0.66, 0.06];
const h22Fur = (x, y, z, k) => (abs(x) > abs(y) ? sin(y * 26 + 3 * sin(z * 7 + y * 3)) : sin(x * 26 + 3 * sin(z * 7 + x * 3))) * k;
const h22Beast = (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.84, 0.18, 0, 1.0), far = min(b, egg(x, y, z - 1.0, 1.12, 1.2, 0.85));
  if (far > 0.25) return far - 0.08;
  add(b, 0);
  if (z < 0.6 && b < 0.08) swell(h22Fur(x, y, z, 0.028) * smooth(0.6, 0.3, z));
  if (z > 0.4) {
    melt(egg(x, y - 0.36, z - 0.8, 0.88, 0.64, 0.76), 0.12, 0);
    melt(egg(x, y + 0.06, z - 0.98, 0.82, 0.62, 0.42), 0.08, 0);
    // Snout: a long soft box with a bar of a nose across its end.
    if (y < 0.25) {
      const q = y + 0.52, h = z - 1.1 + 0.12 * q;
      melt(box(ax, q, h, 0.5 - 0.06 * q, 0.56, 0.37, 0.24), 0.1, 0);
      melt(limb(ax, y, z, 0, -1.02, 1.38, 0.36, -0.98, 1.36, 0.14, 0.13), 0.04, 0);
      carve(limb(ax, y, z, 0.2, -1.16, 1.18, 0.34, -1.14, 1.15, 0.05), 0.05, 0);
    }
    if (max(b, -0.4) < 0.75) melt(tube(ax, y, z, h22Brow), 0.07, 0);
    if (z > 1) {
      carve(egg(ax - 0.48, y - 0.08, z - 1.42, 0.28, 0.24, 0.2), 0.08, 0);
      add(min(ball(ax - 0.48, y - 0.02, z - 1.42, 0.23), ball(x, y - 0.1, z - 1.56, 0.19)), 1);
    }
  }
  if (z < 1 && max(ax, -y) > 0.6) {
    // Bulbs in the jaw, and the lip that hangs in loops round them.
    carve(box(ax - 0.95, y + 0.1, z - 0.52, 0.16, 0.6, 0.16, 0.1), 0.06, 2);
    carve(egg(ax - 0.6, y + 0.98, z - 0.46, 0.24, 0.14, 0.26), 0.06, 2);
    add(min(egg(ax - 0.64, y + 0.94, z - 0.38, 0.17, 0.15, 0.23), egg(ax - 0.9, y + 0.48, z - 0.56, 0.13, 0.13, 0.22), egg(ax - 0.92, y + 0.08, z - 0.5, 0.13, 0.14, 0.22), egg(ax - 0.92, y - 0.22, z - 0.62, 0.12, 0.11, 0.17), egg(x, y + 0.94, z - 0.62, 0.14, 0.1, 0.17)), 1);
    melt(min(tube(ax, y, z, h22JawSide), tube(ax, y, z, h22JawEdge)), 0.05, 0);
    // Strands run down from the lip between the loops.
    melt(limb(ax, y, z, 0.1, -0.98, 0.42, 0.15, -1.0, 0.05, 0.07, 0.05), 0.05, 0);
  }
  return max(dist(), -z);
};
// The second one: blunter, nostrils rolled into curls, small round ears curled behind the eyes, a scaly back and a row of bulbs in front.
const h22Ear = [0.72, 0.06, 1.24, 0.1, 0.84, 0.12, 1.38, 0.12, 0.8, 0.36, 1.42, 0.13, 0.84, 0.56, 1.24, 0.13, 0.92, 0.46, 1.0, 0.12, 0.92, 0.12, 0.8, 0.12, 0.74, -0.3, 0.74, 0.13, 0.4, -0.66, 0.78, 0.12];
const h22BeastTwo = (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.86, 0.16, 0, 1.0), far = min(b, egg(x, y, z - 1.0, 1.15, 1.2, 0.85));
  if (far > 0.25) return far - 0.08;
  add(b, 0);
  melt(egg(x, y - 0.34, z - 0.84, 0.9, 0.68, 0.8), 0.14, 0);
  if (dist() < 0.08 && y > -0.75) swell(0.04 * (noise(x * 8, y * 8, z * 8, 5) - 0.4));
  if (z > 0.55) {
    melt(egg(x, y + 0.02, z - 1.0, 0.72, 0.6, 0.42), 0.08, 0);
    const h = z - 1.1 + 0.1 * (y + 0.46);
    melt(egg(ax, y + 0.46, h, 0.54, 0.62, 0.42), 0.08, 0);
    // Curls for nostrils.
    if (y < -0.6) {
      add(hypot(hypot(ax - 0.27, h - 0.02) - 0.11, y + 0.98 - 0.4 * ax * ax) - 0.06, 0);
      carve(ball(ax - 0.27, y + 1.02, h - 0.02, 0.07), 0.02, 2);
      melt(limb(ax, y, z, 0.1, -0.98, 1.36, 0.3, -0.78, 1.4, 0.07, 0.09), 0.05, 0);
    }
    // Eyes, and the ears that roll round behind them.
    melt(tube(ax, y, z, h22Ear), 0.04, 0);
    carve(egg(ax - 0.84, y - 0.3, z - 1.2, 0.16, 0.13, 0.14), 0.05, 0);
    add(min(ball(ax - 0.5, y + 0.02, z - 1.42, 0.25), ball(x, y - 0.1, z - 1.56, 0.18)), 1);
  }
  if (z < 1 && max(ax, -y) > 0.6) {
    // Jaw: a hollow all round, bulbs along the front, one tooth and two bubbles on the sides.
    carve(max(square(x, y) - 1.1, abs(z - 0.52) - 0.17, 0.82 - square(x, y), y - 0.7), 0.08, 2);
    add(min(egg(every(x, 4, 0.42), y + 0.92, z - 0.46, 0.19, 0.16, 0.25), box(ax - 0.86, y + 0.52, z - 0.56, 0.14, 0.15, 0.22, 0.09), egg(ax - 0.9, y + 0.08, z - 0.52, 0.13, 0.16, 0.13), egg(ax - 0.93, y - 0.36, z - 0.54, 0.12, 0.17, 0.15)), 1);
    // A forked tendon at each front corner.
    melt(min(tube(ax, y, z, [0.92, -0.62, 0.42, 0.07, 0.94, -0.72, 0.26, 0.08, 0.92, -0.92, 0.1, 0.07]), tube(ax, y, z, [0.94, -0.66, 0.34, 0.07, 1.0, -0.44, 0.2, 0.07, 1.02, -0.1, 0.12, 0.06])), 0.05, 0);
  }
  return max(dist(), -z);
};
// The third: a dog's muzzle with a small folded nose, freckles and a curled tongue; eyes in cups, a bulb in a ring at each corner.
const h22Cheek = [0.2, -0.5, 0.86, 0.16, 0.56, -0.5, 0.86, 0.17, 0.86, -0.16, 0.84, 0.17, 0.92, 0.24, 0.94, 0.15, 0.78, 0.5, 1.14, 0.14];
const h22BeastThree = (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.84, 0.16, 0, 0.98), far = min(b, egg(x, y, z - 1.0, 1.12, 1.25, 0.8));
  if (far > 0.25) return far - 0.08;
  add(b, 0);
  if (b < 0.08) swell(h22Fur(x, y, z, 0.026) * smooth(0.8, 0.6, z));
  if (z > 0.5) {
    melt(egg(x, y - 0.3, z - 0.84, 0.86, 0.62, 0.56), 0.1, 0);
    // A crest of tufts behind the eyes.
    if (y > 0.2) melt(smax(hypot(y - 0.62 + 0.2 * x * x, z - 1.2 + 0.4 * x * x) - 0.17 - 0.05 * sin(x * 24), ax - 0.9, 0.05), 0.05, 0);
    melt(tube(ax, y, z, h22Cheek), 0.1, 0);
    // Cups and the balls in them.
    for (const [a, c, h] of [[0.52, 0.02, 1.14], [0, 0.2, 1.3]]) {
      const u = ax - a, q = hypot(u, y - c);
      if (q > 0.45) continue;
      melt(egg(u, y - c, z - h, 0.32, 0.32, 0.2), 0.05, 0);
      carve(ball(u, y - c, z - h - 0.2, 0.22), 0.03, 2);
      melt(hypot(q - 0.25, z - h - 0.12) - 0.07, 0.03, 0);
      add(ball(u, y - c, z - h - 0.18, 0.19), 1);
    }
    if (y < 0) {
      // Muzzle: a bridge and two round lips, freckled.
      melt(limb(x, y, z, 0, -0.1, 1.18, 0, -0.6, 1.2, 0.2, 0.26), 0.08, 0);
      add(egg(ax - 0.26, y + 0.74, z - 1.0, 0.37, 0.4, 0.4), 0);
      if (dist() < 0.05) for (const [a, c, h] of [[0.4, -1.05, 1.14], [0.52, -0.98, 0.94], [0.3, -1.13, 0.96]]) carve(ball(ax - a, y - c, z - h, 0.045), 0.02, 2);
      // The nose, folded down over the middle, and its nostrils.
      melt(tube(ax, y, z, [0, -0.84, 1.42, 0.15, 0.18, -0.96, 1.42, 0.14, 0.27, -1.1, 1.26, 0.08]), 0.03, 0);
      carve(ball(ax - 0.15, y + 1.08, z - 1.45, 0.06), 0.02, 2);
      add(tube(x, y, z, [0, -0.94, 0.74, 0.1, -0.05, -1.08, 0.66, 0.12, -0.14, -1.14, 0.76, 0.05]), 0);
    }
  }
  if (z < 0.9 && max(ax, -y) > 0.55) {
    // The corner bulbs, half ringed, and a small tooth in a hole on each side.
    const u = (ax - 0.72) * 0.72 + (y + 0.74) * 0.7, w = (ax - 0.72) * 0.7 - (y + 0.74) * 0.72;
    add(ball(u, w - 0.1, z - 0.55, 0.2), 1);
    melt(max(hypot(hypot(u, z - 0.58) - 0.27, w - 0.2) - 0.065, z - 0.68), 0.03, 0);
    carve(egg(ax - 0.96, y - 0.12, z - 0.46, 0.16, 0.26, 0.17), 0.05, 2);
    add(egg(ax - 0.9, y - 0.06, z - 0.46, 0.13, 0.12, 0.18), 1);
  }
  return max(dist(), -z);
};

// Furby blank: a round-eyed face looking out of a thick coat of leafy tufts.
const h22Furby = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.8, 0.2, 1.06, 0.3, 0.16);
  add(b, 0);
  if (b > 0.5) return b - 0.3;
  const r = hypot(x, (v - 0.02) * 0.95);
  if (b < 0.16) {
    // Tufts like leaves on the sides, long strands round the face.
    const u = abs(x) > abs(y) ? y : x;
    if (r > 0.6) swell(0.07 * scales(u, z, 0.26, 0.2) * smooth(0.95, 0.75, z) + 0.014 * sin(u * 50));
    const a = atan2(v, x), m = smooth(0.52, 0.66, r) * smooth(1.05, 0.84, r) * smooth(-0.1, 0.1, n);
    swell(m * (0.09 + 0.045 * sin(a * 30 + 3 * sin(a * 5) + r * 4)));
  }
  if (n > 0 && r < 0.95) {
    melt(egg(x, v - 0.04, n - 0.16, 0.66, 0.6, 0.24), 0.05, 0);
    // Eyes: a lid, a ball, a ring and a pupil.
    const ax = abs(x), e = hypot(ax - 0.34, v - 0.2);
    if (e < 0.4) {
      carve(egg(ax - 0.34, v - 0.2, n - 0.5, 0.24, 0.24, 0.16), 0.04, 0);
      add(ball(ax - 0.34, v - 0.2, n - 0.32, 0.2), 0);
      add(hypot(e - 0.25, n - 0.38) - 0.045, 0);
      sink(max(abs(e - 0.11) - 0.022), 0.035, 1, 0.01);
      sink(e - 0.045, 0.05, 1, 0.01);
    }
    const t = hypot(x, v - 0.5);
    if (t < 0.2) { add(hypot(t - 0.08, n - 0.38) - 0.03, 0); add(ball(x, v - 0.5, n - 0.36, 0.05), 0); }
    // An open beak with the tongue in it.
    const w = v + 0.2, d = disc(x, w, 0.2, 0.2);
    add(hypot(disc(x, w + 0.02, 0.3, 0.29), n - 0.38) - 0.035, 0);
    melt(egg(x, w, n - 0.4, 0.27, 0.26, 0.22), 0.03, 0);
    carve(max(disc(x, w, 0.15, 0.13), 0.42 - n), 0.04, 1);
    add(egg(x, w + 0.06, n - 0.48, 0.1, 0.08, 0.08), 0);
    melt(limb(x, v, n, 0, -0.02, 0.5, 0, -0.12, 0.62, 0.09, 0.05), 0.04, 0);
    if (d < 0.5 && ax < 0.5) for (const q of [-0.12, 0.12]) add(limb(x, v, n, q, -0.52, 0.34, q * 1.4, -0.62, 0.32, 0.045), 0);
  }
  return dist();
};

// Prototype Logo Blank: a tall plain key with the three shaking blobs of the logo pressed into it as outlines.
const h22Logo = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.1, 0.05, 1.2), 0);
  if (z > 1.0) for (const [a, b, t] of [[0, 0.27, 0], [-0.3, -0.19, 0.12], [0.3, -0.2, -0.2]]) {
    const c = cos(t), s = sin(t), p = (x - a) * c + (y - b) * s, q = (y - b) * c - (x - a) * s;
    if (abs(p) > 0.36 || abs(q) > 0.36) continue;
    const d = smin(disc(p, q - 0.03, 0.2, 0.14), disc(abs(p) - 0.11, q + 0.06 + (p > 0 ? 0.03 : 0), 0.1, 0.1), 0.06);
    sink(d, 0.02, 0, 0.02);
    sink(abs(d) - 0.022, 0.06, 1, 0.02);
    sink(min(line(p, q, -0.055, -0.055, 0.055, 0.055, 0.02), line(p, q, -0.055, 0.055, 0.055, -0.055, 0.02)), 0.06, 1, 0.02);
    const r = hypot(p, q), e = atan2(q, p);
    sink(max(abs(r - 0.27) - 0.018, abs(abs(e - 0.85) - 1.45) - 0.4), 0.04, 1, 0.02);
  }
  return dist();
};

// JAV Test Blank: a tall scooped key; blurred squares on the top, bare skin below them that runs down in drips over black.
const h22Blur = ['41213', '12344', '34125', '21242', '43524'];
const h22Mosaic = (x, y, z) => {
  begin();
  add(smax(cap(x, y, z, 0.68, 0.08, 0, 1.3), 0.3 - hypot(x, z - 2.36 - 0.06 * y) + 0.84, 0.05), 0);
  if (dist() > 0.05) return dist();
  const a = abs(x) > abs(y) ? y * 1.1 : x, side = abs(x) > abs(y) ? (x > 0 ? 7 : 3) : y > 0 ? 5 : 0;
  const drip = 0.1 * sin(a * 9 + side) + 0.16 * (noise(a * 15 + side, side, 0.5, 3) - 0.5) + 0.62 * max(0, noise(a * 24 + side * 3, 4, 0.5, 8) - 0.52);
  paint(z - 0.58 + drip, 5);
  const w = 0.05 * sin(y * 11 + 1), u = (x + w) / 0.29 + 2.5, t = 2.5 - (y + 0.04 * sin(x * 9)) / 0.29;
  if (z > 1.06 && max(abs(x), abs(y - 0.03)) < 0.8) paint(-1, +h22Blur[clamp(floor(t), 0, 4)][clamp(floor(u), 0, 4)] === 5 ? 6 : +h22Blur[clamp(floor(t), 0, 4)][clamp(floor(u), 0, 4)]);
  return dist();
};

model('475fcb07', 'Grimey as Fuck', 'Miscellaneous', 'body p1 p2 p3 p4 p5 p6 mask blaze muzzle nose eye ear inner tongue mouth goo tooth bone throat web tuft gum swirl hat brim frame lens iris jaw lip lining', { p1: 'body', p2: 'body', p3: 'body', p4: 'body', p5: 'body', p6: 'body' }, h22Glob, { step: 0.7, shapes: {
  h22Grim: borrow('kbe905c75', (name, at) => at === 0),
  h22Panda: { map: h22PandaSix, step: 0.55, mats: ['body', 'mask', 'blaze', 'muzzle', 'nose', 'eye', 'ear', 'inner', 'tongue', 'mouth', 'goo', 'tooth'], of: (name, at) => at > 2 && at < 9 },
  h22Spiral: { map: h22GrimSpiral, step: 0.5, mats: ['body', 'bone', 'eye', 'tooth', 'throat', 'ear', 'web', 'tuft', 'gum', 'swirl'], of: (name, at) => at === 9 },
  h22Boi: borrow('kc9566a28', (name, at) => at === 10),
  h22Furby: { map: h22Furby, step: 0.6, of: (name, at) => at === 11 },
  h22BeastA: { map: h22Beast, step: 0.6, of: (name, at) => at === 12 },
  h22BeastB: { map: h22BeastTwo, step: 0.6, of: (name, at) => at === 13 },
  h22BeastC: { map: h22BeastThree, step: 0.6, of: (name, at) => at === 14 },
  h22Logo: { map: h22Logo, step: 0.8, of: (name, at) => at === 15 },
  h22Blur: { map: h22Mosaic, step: 0.8, of: (name, at) => at === 16 },
} });

// --- Hello Caps: Misc. Unreleased -------------------------------------------------------------
// Sculpts that never went on sale: a kraken, a mask, a chameleon, a burgling cat, two skulls and two flat keys.

// Kraken: an octopus sprawled over a low plain key, its arms rolled up along the front edge.
const h22Arms = [
  [-0.3, 0.3, 0.86, 0.2, -0.66, 0.42, 0.84, 0.17, -0.92, 0.14, 0.8, 0.15, -0.82, -0.14, 0.78, 0.13, -0.6, -0.06, 0.8, 0.11],
  [-0.2, -0.1, 0.84, 0.18, -0.5, -0.36, 0.84, 0.16, -0.9, -0.42, 0.74, 0.13, -0.98, -0.7, 0.62, 0.11, -0.74, -0.8, 0.72, 0.09],
  [0.0, -0.3, 0.84, 0.18, -0.2, -0.56, 0.8, 0.16, -0.46, -0.72, 0.76, 0.12, -0.3, -0.92, 0.64, 0.1, -0.06, -0.8, 0.74, 0.08],
  [0.2, -0.26, 0.86, 0.18, 0.3, -0.66, 0.78, 0.15, 0.62, -0.84, 0.68, 0.12, 0.92, -0.82, 0.64, 0.1, 1.02, -0.6, 0.72, 0.07],
  [0.34, 0.2, 0.86, 0.18, 0.56, 0.56, 0.84, 0.16, 0.88, 0.5, 0.8, 0.14, 0.92, 0.1, 0.76, 0.13, 0.76, -0.22, 0.76, 0.12, 0.96, -0.42, 0.7, 0.08],
];
const h22Cups = [[-0.72, 0.16, 0.92], [-0.76, 0.0, 0.9], [-0.66, 0.1, 0.92], [-0.96, -0.58, 0.72], [-0.86, -0.84, 0.72], [-0.7, -0.88, 0.76], [-0.42, -0.86, 0.72], [-0.3, -0.76, 0.76], [-0.16, -0.92, 0.7], [0.36, -0.82, 0.76], [0.54, -0.94, 0.7], [0.72, -0.95, 0.68], [0.9, -0.92, 0.68], [1.0, -0.76, 0.76], [0.8, 0.34, 0.92], [0.8, 0.16, 0.9], [0.78, -0.02, 0.88], [0.68, -0.14, 0.86], [0.92, -0.3, 0.8]];
const h22Kraken = (x, y, z) => {
  begin();
  const b = cap(x, y, z, 0.84, 0.1, 0.03, 0.66);
  add(b, 0);
  const far = box(x, y + 0.08, z - 0.92, 1.12, 1.0, 0.42, 0.2);
  if (far > 0.12) return min(b, far);
  let d = 9;
  for (const t of h22Arms) d = min(d, tube(x, y, z, t));
  d -= 0.035;
  add(d, 1);
  melt(egg(x, y + 0.06, z - 0.72, 0.72, 0.62, 0.22), 0.08, 1);
  // The bag of the head slumps back to the left; the brow and its two eyes look out to the right.
  melt(limb(x, y, z, -0.26, 0.5, 0.9, 0.0, 0.1, 0.92, 0.38, 0.36), 0.08, 1);
  melt(limb(x, y, z, 0.04, -0.06, 0.94, 0.36, -0.24, 0.88, 0.3, 0.2), 0.08, 1);
  for (const [a, c, h] of [[0.0, -0.3, 1.1], [0.36, -0.03, 1.12]]) {
    melt(ball(x - a, y - c, z - h, 0.14), 0.05, 1);
    add(ball(x - a, y - c + 0.05, z - h - 0.04, 0.11), 2);
    paint(ball(x - a, y - c + 0.15, z - h - 0.1, 0.07), 3);
  }
  if (d < 0.1) { let c = 9; for (const [p, q, r] of h22Cups) c = min(c, ball(x - p, y - q, z - r - 0.03, 0.055)); add(c, 4); }
  return dist();
};

// A face pressed into a tall plain key: slit eyes, a straight nose, no mouth, and a red burn over one eye that runs down the cheek.
const h22Burn = [0.1, 0.18, 0.1, 0.4, 0.2, 0.5, 0.4, 0.52, 0.54, 0.44, 0.65, 0.24, 0.6, 0.17, 0.3, 0.16];
const h22Drip = [0.18, 0.07, 0.52, 0.1, 0.48, -0.1, 0.4, -0.24, 0.42, -0.36, 0.26, -0.54, 0.14, -0.58, 0.08, -0.48, 0.18, -0.32, 0.26, -0.22];
const h22Mask = (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.7, 0.06, 0, 1.1);
  add(b, 0);
  if (z > 0.8 && b < 0.4) {
    const h = z - 1.1;
    // Brows over a deep slit, a nose with a wide foot, cheekbones under the eyes.
    melt(limb(ax, y, h, 0.14, 0.32, 0.0, 0.62, 0.3, -0.02, 0.1, 0.08), 0.05, 0);
    carve(limb(ax, y, h, 0.16, 0.16, 0.08, 0.72, 0.16, 0.06, 0.1, 0.08), 0.03, 0);
    melt(limb(ax, y, h, 0.24, 0.02, -0.02, 0.6, 0.06, -0.04, 0.08, 0.06), 0.05, 0);
    melt(limb(x, y, h, 0, 0.44, 0.0, 0, 0.0, 0.08, 0.05, 0.08), 0.05, 0);
    melt(limb(x, y, h, -0.22, -0.07, 0, 0.2, -0.07, 0, 0.07), 0.04, 0);
    if (x > 0) {
      const r = min(poly(x, y, h22Burn), poly(x, y, h22Drip));
      raise(r, 0.03, 0, 0.03);
      paint(r, 1);
    }
    add(ball(ax - 0.38, y - 0.17, h - 0.02, 0.075), 2);
  }
  return dist();
};

// Chameleon: the key is its body, pebbled all over; a wide slit of a mouth, eyes on turrets, a horn on the snout and two-toed feet.
const h22Lizard = (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.74, 0.12, 0, 1.0);
  add(b, 0);
  if (min(b, egg(x, y, z - 0.95, 1.2, 1.25, 0.75)) > 0.2) return min(b, egg(x, y, z - 0.95, 1.2, 1.25, 0.75)) - 0.05;
  melt(egg(ax, y + 0.14, z - 0.88, 0.8, 0.86, 0.42), 0.12, 0);
  melt(egg(ax, y + 0.66, z - 0.84, 0.5, 0.36, 0.3), 0.12, 0);
  melt(limb(x, y, z, 0, -0.86, 1.06, 0, -1.04, 1.28, 0.2, 0.14), 0.08, 0);
  // The mouth runs round the snout and lifts at the corners.
  carve(max(abs(z - 0.68 - 0.1 * smooth(-0.4, 0.4, y)) - 0.045, y - 0.36, 0.5 - hypot(x, y)), 0.03, 3);
  // Turrets.
  melt(limb(ax, y, z, 0.34, -0.02, 1.12, 0.72, -0.1, 1.38, 0.3, 0.22), 0.07, 0);
  const e = ball(ax - 0.86, y + 0.14, z - 1.56, 0.1);
  if (dist() < 0.05) {
    swell(0.02 * (noise(x * 13, y * 13, z * 13, 7) - 0.3) + 0.012 * sin(x * 30) * sin(y * 30) * sin(z * 26));
    const s = noise(x * 2.6 + 3, y * 2.6, z * 2.6, 9), t = smooth(0.7, 0.2, hypot(x + 0.12, y + 0.3)) * smooth(1.0, 1.2, z);
    if (material() === 0 && s + 0.42 * t > 0.72) paint(-1, 1);
  }
  paint(e, 2);
  // Feet clasping the edge.
  melt(limb(ax, y, z, 0.86, -0.24, 0.42, 1.02, -0.28, 0.3, 0.14, 0.12), 0.05, 0);
  melt(min(limb(ax, y, z, 1.02, -0.3, 0.3, 1.06, -0.42, 0.1, 0.1, 0.07), limb(ax, y, z, 1.02, -0.26, 0.3, 1.06, -0.14, 0.12, 0.09, 0.06)), 0.03, 0);
  return max(dist(), -z);
};

// Cat burglar: a cat peering through the eyeholes of a mask, corded ears, both paws pulled up under its chin.
const h22CordEar = [0.42, 0.62, 0.34, 0.055, 0.5, 0.86, 0.32, 0.055, 0.68, 1.06, 0.26, 0.05, 0.86, 1.04, 0.2, 0.05, 0.94, 0.86, 0.16, 0.055, 0.9, 0.56, 0.18, 0.055];
const h22CordPaw = [0.17, -0.3, 0.52, 0.045, 0.3, -0.16, 0.52, 0.05, 0.52, 0.02, 0.48, 0.055, 0.8, -0.02, 0.4, 0.055, 0.96, -0.2, 0.3, 0.05, 0.96, -0.46, 0.24, 0.05, 0.8, -0.62, 0.3, 0.05];
const h22Burglar = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.14, 0.36, 0.26), 0);
  if (dist() > 0.7) return dist() - 0.5;
  // Hair combed down the head, spreading on the chin.
  if (dist() < 0.08) swell(0.014 * sin((v < -0.3 ? atan2(v + 0.1, x) * 0.7 : x) * 40 + 2 * sin(v * 6)));
  if (n > -0.3) {
    const e = poly(ax, v, [0.44, 0.52, 0.54, 0.86, 0.78, 1.1, 0.92, 0.86, 0.9, 0.5]);
    if (v > 0.4) {
      melt(smax(e, abs(n - 0.14) - 0.12, 0.06), 0.04, 0);
      sink(e + 0.09, 0.05, 1, 0.03);
      add(tube(ax, v, n, h22CordEar), 0);
    }
    // Eyeholes, square with round corners, and the cord that hems the mask.
    const h = rect(ax - 0.42, v - 0.24, 0.13, 0.12, 0.07);
    sink(h, 0.06, 1, 0.03);
    add(hypot(h - 0.03, n - 0.4) - 0.045, 0);
    add(limb(ax, v, n, 0, 0.09, 0.44, 0.5, 0.08, 0.4, 0.045), 0);
    // Muzzle in three bumps.
    add(min(egg(ax - 0.13, v + 0.08, n - 0.44, 0.14, 0.1, 0.11), egg(x, v - 0.0, n - 0.46, 0.1, 0.08, 0.1)), 0);
    melt(tube(ax, v, n, [0, -0.32, 0.44, 0.045, 0.17, -0.3, 0.46, 0.045]), 0.02, 0);
    // Paws, each in its own loop of cord.
    const p = ax - 0.66, q = v + 0.32, m = n - 0.42;
    add(tube(ax, v, n, h22CordPaw), 0);
    add(egg(p, q, m, 0.27, 0.27, 0.25), 0);
    if (m > 0) {
      add(egg(p, q + 0.08, m - 0.23, 0.1, 0.08, 0.06), 2);
      add(min(ball(p, q - 0.08, m - 0.23, 0.055), ball(abs(p) - 0.13, q - 0.02, m - 0.2, 0.055)), 2);
    }
  }
  return max(dist(), -z);
};

// Schrodinger blank: a flat key with one strip of the dissected cat let into it: ribs, a row of teeth and a loop of gut.
const h22Strip = (x, y, z) => {
  begin();
  const b = cap(x, y, z, 0.68, 0.08, 0.04);
  add(b, 0);
  const s = smax(max(-0.02 - x, x - 0.6, 0.56 - z, y - 0.7), smax(b - 0.16, z - 1.1, 0.03), 0.03);
  add(s, 1);
  if (s < 0.05 && material() === 1) {
    if (z > 1.0) {
      const u = x - 0.29;
      // The spine down one side, ribs slanting from it, more so towards the front.
      let g = abs(x - 0.13) - 0.018;
      if (y > -0.2) for (const [a, k] of [[0.5, 0.0], [0.32, 0.08], [0.14, 0.2], [-0.04, 0.42]]) g = min(g, max(abs(y - a + k * (x - 0.13)) - 0.018, 0.13 - x));
      if (y < -0.1) g = max(g, -0.12 - y);
      g = min(g, max(abs(abs(y + 0.32) - 0.045) - 0.014, abs(u) - 0.24), max(abs(every(u, 5, 0.09)) - 0.012, abs(y + 0.32) - 0.05), line(x, y, 0.13, -0.14, 0.02, -0.24, 0.018));
      // The gut, folded once.
      const c = min(max(abs(disc(x - 0.36, y + 0.54, 0.17, 0.08)) - 0.018, 0.2 - x), max(abs(disc(x - 0.2, y + 0.5, 0.12, 0.1)) - 0.018, x - 0.24), line(x, y, 0.1, -0.7, 0.4, -0.72, 0.018));
      g = min(g, c);
      sink(g, 0.045, 2, 0.02);
    } else {
      swell(0.012 * sin((x > 0.58 ? y * 0.6 + z : z) * 48));
      if (y < -0.7) paint(sin(z * 48), 2);
    }
  }
  return dist();
};

// Misfit: a grinning skull with a crooked bite, cut into the top of a plain key and set over to one side.
const h22Fit = (l) => l.map((v) => v * 1.06);
const h22Skull = h22Fit([-0.45, -0.11, -0.55, 0.04, -0.62, 0.25, -0.6, 0.41, -0.48, 0.58, -0.24, 0.68, 0.07, 0.69, 0.3, 0.65, 0.47, 0.53, 0.56, 0.34, 0.61, 0.16, 0.65, 0.03, 0.65, -0.08, 0.56, -0.16, 0.3, -0.21, 0.06, -0.25, -0.17, -0.25, -0.32, -0.22, -0.44, -0.16]);
const h22Jaw = h22Fit([-0.47, -0.37, -0.49, -0.44, -0.42, -0.56, -0.29, -0.64, 0.02, -0.67, 0.35, -0.65, 0.54, -0.6, 0.59, -0.51, 0.58, -0.36, 0.5, -0.26, 0.35, -0.35, 0.18, -0.38, -0.05, -0.41, -0.21, -0.4, -0.36, -0.36]);
const h22Holes = [[-0.39, 0.19, -0.35, 0.26, -0.26, 0.27, -0.07, 0.23, -0.01, 0.15, -0.08, 0.01, -0.22, -0.05, -0.32, -0.03, -0.39, 0.06], [0.09, 0.21, 0.23, 0.27, 0.41, 0.26, 0.5, 0.18, 0.46, 0.08, 0.35, 0.02, 0.24, 0.02, 0.14, 0.1], [-0.07, -0.17, 0, -0.04, 0.04, -0.02, 0.12, -0.09, 0.18, -0.14, 0.08, -0.12, 0, -0.17]].map(h22Fit);
const h22Misfit = (x, y, z) => {
  begin();
  const b = cap(x, y, z, 0.7, 0.08, 0, 1.1);
  add(b, 0);
  if (z > 0.9 && b < 0.2) {
    const s = min(poly(x, y, h22Skull), poly(x, y, h22Jaw)), t = y + 0.3 - 0.14 * x * x - 0.1 * x;
    sink(max(-s, s - 0.06), 0.07, 1, 0.03);
    if (s < 0) swell(0.02 * smooth(0, 0.12, -s));
    // The bite: a dark gap between the jaws with teeth standing in it every which way.
    if (s > -0.02 && abs(t) < 0.13 && x > -0.5 && x < 0.62) {
      sink(max(abs(t) - 0.11, abs(x - 0.06) - 0.54), 0.07, 1, 0.02);
      const i = round((x - 0.06) / 0.13), u = x - 0.06 - i * 0.13;
      if (abs(i) < 5) add(box(u, t - (i & 1 ? 0.035 : -0.025), z - 1.05, 0.05, 0.075, 0.06, 0.03), 2);
    }
    for (const h of h22Holes) sink(poly(x, y, h), 0.1, 1, 0.03);
  }
  return dist();
};

// No name: a tall block of a key whose front is a skull, a row of teeth along the foot.
const h22Block = (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.74, 0.08, 0.06, 1.3);
  add(b, 0);
  if (z < 1.05 && b < 0.2) {
    const h = -y - 0.96 + 0.2 * z;
    if (y < -0.4) {
      // Eyes like leaves, each hollow with a little step in it, and a pointed nose.
      const c = cos(0.35), s = sin(0.35), u = ax - 0.4, w = z - 0.74, e = disc(u * c + w * s, w * c - u * s, 0.25, 0.19);
      sink(e, 0.06, 0, 0.03);
      sink(abs(e) - 0.026, 0.1, 1, 0.02);
      sink(poly(ax, z, [0, 0.6, 0.11, 0.38, 0.05, 0.36, 0, 0.44]), 0.09, 1, 0.02);
      melt(limb(ax, z, h, 0.16, 1.0, -0.02, 0.66, 0.96, -0.04, 0.05), 0.06, 0);
    }
    // Cheeks drawn in over the teeth, which go round the corners.
    const t = abs(x) > abs(y) ? y : x, g = 0.3 + (ax > 0.7 ? 0.1 * smooth(-0.4, -0.9, y) : 0);
    if (y < 0.75) carve(max(abs(z - g + 0.02) - 0.03, b - 0.2, -b - 0.05), 0.04, 1);
    if (z < 0.36 && y < 0.8) {
      add(max(egg(every(t, 7, 0.27), z - 0.13, b + 0.05, 0.13, 0.17, 0.1), -z), 2);
      if (dist() > -0.02 && material() === 0) paint(b - 0.03, 1);
    }
    if (ax > 0.6) sink(max(abs(line(y, z, -0.1, 0.4, 0.5, 0.86, 0.12)) - 0.02, z - 1.0), 0.03, 1, 0.02);
  }
  return dist();
};

// Bubbly blank: thick slime poured over a plain key, bubbles in the pool on top and tongues of it down the sides.
const h22Lobes = { 0: [[-0.52, 0.16, 0.16], [0.1, 0.22, 0.42], [0.42, 0.14, 0.2]], 2: [[-0.5, 0.17, 0.4], [0.05, 0.13, 0.22], [0.45, 0.2, 0.34]], 3: [[-0.4, 0.2, 0.36], [0.2, 0.15, 0.2]], 5: [[-0.3, 0.16, 0.2], [0.25, 0.22, 0.4]] };
const h22Slime = (x, y, z) => {
  begin();
  const b = cap(x, y, z, 0.74, 0.1, 0, 1.0);
  add(b, 0);
  if (b > 0.5) return b - 0.3;
  const a = abs(x) > abs(y) ? y : x, side = abs(x) > abs(y) ? (x > 0 ? 2 : 5) : y > 0 ? 3 : 0;
  let hem = 0.66 - 0.04 * sin(a * 8 + side);
  for (const [p, w, l] of h22Lobes[side]) hem -= l * smooth(w, w * 0.45, abs(a - p));
  const s = smax(b - 0.075 - 0.03 * smooth(hem + 0.14, hem, z), (hem - z) * 0.6, 0.08);
  add(s, z < 0.46 + 0.05 * sin(a * 11) ? 2 : 1);
  if (z > 0.9) {
    // One bubble on its own puddle, two small ones.
    melt(egg(x + 0.38, y - 0.12, z - 1.08, 0.3, 0.27, 0.09), 0.04, 1);
    add(ball(x + 0.38, y - 0.14, z - 1.2, 0.2), 1);
    melt(ball(x + 0.1, y - 0.46, z - 1.1, 0.14), 0.04, 1);
    melt(ball(x - 0.28, y - 0.02, z - 1.09, 0.14), 0.04, 1);
  }
  return dist();
};

model('c50abbb', 'Hello Caps', 'Misc. Unreleased', 'body p1 p2 p3 p4', { p1: 'body', p2: 'body', p3: 'body', p4: 'body' }, h22Mask, { step: 0.8, shapes: {
  h22Kraken: { map: h22Kraken, step: 0.7, of: (name, at) => at === 0 },
  h22Lizard: { map: h22Lizard, step: 0.7, of: (name, at) => at === 2 },
  h22Burglar: { map: h22Burglar, step: 0.6, of: (name, at) => at === 3 },
  h22Strip: { map: h22Strip, step: 0.8, of: (name, at) => at === 4 },
  h22Misfit: { map: h22Misfit, step: 0.8, of: (name, at) => at === 5 },
  h22Block: { map: h22Block, step: 0.7, of: (name, at) => at === 6 },
  h22Slime: { map: h22Slime, step: 0.7, of: (name, at) => at === 7 },
} });

// --- Hunger Work Studio: Miscellaneous ----------------------------------------------------------
// Clay sketches and one-offs: a knight, a man in a rage, a toothy old gent, a parrot, a derpling and other faces.

// Knight: a helmet that comes down in a wide nose guard and two cheek flaps; only nose, mouth and chin look out.
const h22Visor = [0, 0.18, 0.24, 0.1, 0.46, -0.08, 0.5, -0.4, 0.42, -0.8, 0.2, -1.0, 0, -1.05];
const h22Knight = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.74, 0.1, 1.24, 0.34, 0.14), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (n > 0) {
    melt(egg(x, v - 0.5, n - 0.12, 0.68, 0.56, 0.52), 0.16, 0);
    const f = poly(ax, v, h22Visor);
    // The opening is deep under the visor and runs out flat towards the chin.
    carve(max(f, 0.24 - 0.16 * v - n), 0.05, 1);
    if (f < 0.1) {
      add(egg(x, v + 0.44, n - 0.14, 0.46, 0.6, 0.26), 0);
      melt(limb(x, v, n, 0, 0.18, 0.42, 0, -0.02, 0.58, 0.09, 0.11), 0.06, 0);
      melt(ball(ax - 0.1, v + 0.02, n - 0.48, 0.08), 0.04, 0);
      carve(ball(ax - 0.06, v + 0.11, n - 0.56, 0.04), 0.02, 2);
      // Lips, parted, the corners down.
      melt(egg(x, v + 0.23 + 0.35 * x * x, n - 0.4, 0.34, 0.06, 0.06), 0.04, 0);
      carve(egg(x, v + 0.33 + 0.45 * x * x, n - 0.42, 0.34, 0.055, 0.12), 0.02, 2);
      melt(egg(x, v + 0.44 + 0.3 * x * x, n - 0.38, 0.28, 0.07, 0.08), 0.05, 0);
      melt(egg(x, v + 0.7, n - 0.28, 0.32, 0.2, 0.13), 0.1, 0);
    }
    // Nose guard, flaring over the brows and down into the cheek flaps, and the slots beside it.
    melt(limb(x, v, n, 0, 0.86, 0.5, 0, 0.34, 0.66, 0.16, 0.2), 0.08, 0);
    melt(tube(ax, v, n, [0, 0.3, 0.68, 0.13, 0.26, 0.2, 0.6, 0.12, 0.52, 0.0, 0.44, 0.09, 0.58, -0.34, 0.34, 0.07, 0.5, -0.86, 0.2, 0.05]), 0.07, 0);
    carve(limb(ax, v, n, 0.25, 0.72, 0.68, 0.34, 0.36, 0.72, 0.045, 0.07), 0.05, 1);
  }
  return dist();
};

// Me Mad: a face screwed up in rage, black slits for eyes and a wide mouth full of teeth.
const h22Mad = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.12, 1.24, 0.34, 0.14), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (n > 0) {
    melt(egg(x, v + 0.04, n - 0.12, 0.8, 0.98, 0.42), 0.1, 0);
    melt(egg(x, v + 0.62, n - 0.34, 0.56, 0.26, 0.24), 0.1, 0);
    // Brows, lids, and nothing behind them.
    melt(tube(ax, v, n, [0.12, 0.62, 0.5, 0.1, 0.4, 0.82, 0.42, 0.12, 0.74, 0.68, 0.28, 0.1]), 0.08, 0);
    melt(tube(ax, v, n, [0.2, 0.42, 0.5, 0.06, 0.46, 0.44, 0.48, 0.07, 0.7, 0.46, 0.34, 0.06]), 0.06, 0);
    carve(egg(ax - 0.43, v - 0.58 + 0.12 * (ax - 0.43), n - 0.5, 0.25, 0.09, 0.24), 0.03, 1);
    // A snarling nose, creased at the bridge.
    melt(limb(x, v, n, 0, 0.66, 0.46, 0, 0.32, 0.62, 0.1, 0.16), 0.06, 0);
    melt(ball(ax - 0.15, v - 0.27, n - 0.56, 0.11), 0.04, 0);
    carve(ball(ax - 0.09, v - 0.18, n - 0.66, 0.05), 0.02, 2);
    if (n > 0.3) sink(max(abs(abs(v - 0.62) - 0.05) - 0.014, ax - 0.13), 0.05, 2, 0.03);
    // The mouth: a box with an upper row of slabs and a few crooked stumps below.
    const m = rect(x, v + 0.15 - 0.1 * x * x, 0.55, 0.24, 0.12);
    if (m < 0.2) {
      melt(hypot(m - 0.05, n - 0.5 + 0.18 * x * x) - 0.07, 0.06, 0);
      carve(max(m, 0.2 - n), 0.04, 2);
      add(box(every(x, 6, 0.17), v + 0.06 - 0.1 * x * x, n - 0.34 + 0.2 * x * x, 0.077, 0.15, 0.08, 0.03), 3);
      const i = clamp(round(x / 0.15), -3, 3);
      add(egg(x - i * 0.15, v + 0.35 - 0.1 * x * x + 0.02 * (i & 1), n - 0.38 + 0.2 * x * x, 0.06, 0.09, 0.08), 0);
    }
    // Folds from the nose round the mouth.
    melt(tube(ax, v, n, [0.24, 0.24, 0.52, 0.05, 0.6, 0.2, 0.42, 0.07, 0.76, -0.14, 0.3, 0.07, 0.68, -0.5, 0.28, 0.06]), 0.07, 0);
  }
  return dist();
};

// Curley Jefferson: a clay head on a black key: rolled cap, big ears, handlebar moustache, a wide grin.
const h22Curley = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S - 0.02, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.74, 0.05, 1.12, 0.16, 0.06), 0);
  const far = egg(x, v, n - 0.36, 1.05, 1.08, 0.62);
  if (far > 0.2) return min(dist(), far);
  if (n < -0.3) return dist();
  add(egg(x, v - 0.06, n - 0.3, 0.64, 0.8, 0.4), 1);
  melt(egg(x, v + 0.56, n - 0.34, 0.36, 0.3, 0.26), 0.12, 1);
  // The cap: two rolls and a flat crown.
  add(egg(x, v - 0.74, n - 0.24, 0.6, 0.26, 0.34), 1);
  melt(tube(ax, v, n, [0, 0.66, 0.62, 0.1, 0.4, 0.62, 0.5, 0.1, 0.64, 0.5, 0.24, 0.09]), 0.03, 1);
  melt(tube(ax, v, n, [0, 0.82, 0.54, 0.08, 0.36, 0.78, 0.44, 0.08, 0.58, 0.68, 0.22, 0.08]), 0.02, 1);
  // Ears.
  const e = disc(ax - 0.76, v - 0.14, 0.17, 0.27);
  add(smax(e, abs(n - 0.2) - 0.07, 0.05), 1);
  add(hypot(e + 0.02, n - 0.27) - 0.05, 1);
  sink(max(e + 0.1, 0.1 - n), 0.05, 2, 0.03);
  if (n > 0.2) {
    // Eyes under wrinkled brows, no pupils.
    carve(egg(ax - 0.29, v - 0.24, n - 0.68, 0.18, 0.13, 0.13), 0.05, 1);
    add(egg(ax - 0.29, v - 0.23, n - 0.54, 0.12, 0.075, 0.09), 1);
    add(tube(ax, v, n, [0.14, 0.22, 0.62, 0.03, 0.29, 0.34, 0.63, 0.035, 0.46, 0.22, 0.54, 0.03]), 1);
    add(tube(ax, v, n, [0.15, 0.18, 0.62, 0.025, 0.3, 0.12, 0.63, 0.03, 0.46, 0.2, 0.54, 0.025]), 1);
    melt(tube(ax, v, n, [0.1, 0.36, 0.66, 0.05, 0.3, 0.48, 0.62, 0.055, 0.5, 0.36, 0.5, 0.04]), 0.04, 1);
    // Nose, cheeks.
    melt(limb(x, v, n, 0, 0.32, 0.66, 0, 0.0, 0.84, 0.07, 0.12), 0.05, 1);
    melt(ball(ax - 0.13, v - 0.0, n - 0.74, 0.085), 0.03, 1);
    carve(ball(ax - 0.07, v + 0.1, n - 0.84, 0.05), 0.02, 2);
    melt(egg(ax - 0.4, v + 0.02, n - 0.54, 0.17, 0.13, 0.13), 0.07, 1);
    // Grin, then the moustache over it.
    const m = disc(x, v + 0.36 - 0.5 * x * x, 0.3, 0.1);
    carve(max(m, 0.4 - n), 0.03, 2);
    add(egg(every(x, 6, 0.085), v + 0.35 - 0.5 * x * x, n - 0.6 + 0.4 * x * x, 0.04, 0.075, 0.06), 3);
    melt(tube(ax, v, n, [0, -0.5, 0.68, 0.055, 0.2, -0.47, 0.64, 0.05, 0.38, -0.32, 0.54, 0.04]), 0.04, 1);
    add(tube(ax, v, n, [0.02, -0.18, 0.76, 0.06, 0.2, -0.24, 0.72, 0.075, 0.38, -0.26, 0.6, 0.06, 0.5, -0.14, 0.52, 0.025]), 1);
    melt(tube(ax, v, n, [0.2, -0.04, 0.66, 0.03, 0.46, -0.16, 0.54, 0.045, 0.48, -0.44, 0.44, 0.045]), 0.06, 1);
  }
  return dist();
};

// Kiibohd pad: a cushioned key with a tiny keypad on it, twelve holes and two loose ends of a cable.
const h22Pad = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.16, 0.06, 1.05), 0);
  if (z > 0.9 && dist() < 0.4) {
    const v = y + 0.03;
    melt(slab(rect(x, v, 0.42, 0.4, 0.06), z, 0.9, 1.16, 0.05), 0.03, 0);
    if (abs(x) < 0.5 && v < 0.45) sink(rect(every(x, 3, 0.24), every(v, 4, 0.18), 0.045, 0.032, 0.02), 0.05, 1, 0.02);
    const ax = abs(x);
    melt(tube(ax, y, z, [0.24, 0.36, 1.06, 0.07, 0.3, 0.5, 1.08, 0.075, 0.18, 0.56, 1.05, 0.06]), 0.02, 0);
  }
  return dist();
};

// Noko cap: a plain key with a jagged, hand-drawn N cut into the top.
const h22N = [-0.65, -0.05, -0.55, -0.14, -0.48, -0.05, -0.39, 0.19, -0.25, 0.36, -0.13, 0.48, -0.09, 0.46, -0.08, 0.32, 0.01, 0.12, 0.1, 0, 0.2, 0.11, 0.3, 0.31, 0.39, 0.43, 0.52, 0.43, 0.65, 0.37, 0.52, 0.3, 0.43, 0.16, 0.36, -0.05, 0.29, -0.2, 0.18, -0.35, 0.06, -0.46, -0.07, -0.5, 0, -0.39, -0.05, -0.25, -0.15, -0.12, -0.24, 0.03, -0.3, -0.04, -0.34, -0.18, -0.43, -0.29, -0.55, -0.36, -0.66, -0.32, -0.59, -0.21].map((v) => v * 1.12);
const h22Noko = (x, y, z) => {
  begin();
  const b = cap(x, y, z, 0.74, 0.08, 0.02, 1.04);
  add(b, 0);
  if (z > 0.86) {
    if (z > 0.92) paint(-1, 2);
    if (b < 0.1) {
      const g = poly(x, y - 0.03, h22N);
      sink(g, 0.09, 1, 0.05);
      // A soft ridge down the middle of each stroke.
      if (g < -0.03) melt(z - 0.95 - 0.35 * min(0.1, -g), 0.02, 1);
    }
  }
  return dist();
};

// Linnie: a parrakeet's head that fills the key: big ringed eyes, a hooked beak, feathers combed back into a ruff.
const h22Linnie = (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.88, 0.14, 0, 0.42);
  add(b, 0);
  const far = egg(x, y, z - 0.8, 1.1, 1.35, 1.0);
  if (min(b, far) > 0.2) return min(b, far) - 0.05;
  add(egg(x, y - 0.1, z - 0.74, 0.86, 0.86, 0.84), 0);
  melt(egg(ax - 0.22, y + 0.44, z - 0.96, 0.42, 0.42, 0.4), 0.12, 0);
  const h = dist(), r = hypot(y + 0.2, z - 1.12);
  if (h < 0.1 && r > 0.36) {
    // Feathers: fine on crown and cheek, a ruff of long ones round the neck.
    const a = atan2(z - 1.12, y + 0.2), k = smooth(0.36, 0.46, r);
    swell(k * 0.034 * (noise(a * 9, r * 3, ax, 4) - 0.5));
    if (y < 0.75) swell(0.05 * k * smooth(0.0, 0.05, z - 0.36 - 0.3 * noise(y * 6, x * 6, 1, 4) - 0.12 * y) * smooth(1.0, 0.6, z));
    if (z < 0.6) swell(0.03 * (noise((ax > abs(y) ? y : x) * 12, z * 3, sign(x), 5) - 0.5));
  }
  // Eyes on the sides of the head: a hollow, a bead, a thick ring.
  if (ax > 0.25 && r < 0.45) {
    carve(max(r - 0.23, -h - 0.12), 0.03, 3);
    add(hypot(r, (h + 0.08) * 1.1) - 0.15, 2);
    add(hypot(r - 0.265, h - 0.03) - 0.07, 0);
  }
  // Beak: a cere with two nostrils, the hook, the lower half tucked under it.
  if (y < -0.35) {
    carve(limb(x, y, z, 0, -0.94, 0.86, 0, -0.96, 0.4, 0.3, 0.2), 0.06, 3);
    add(tube(ax, y, z, [0.06, -0.62, 0.72, 0.18, 0.05, -0.86, 0.6, 0.15, 0, -0.96, 0.68, 0.07]), 1);
    add(tube(x, y, z, [0, -0.6, 1.24, 0.28, 0, -0.84, 1.14, 0.27, 0, -0.99, 0.92, 0.19, 0, -1.06, 0.66, 0.1, 0, -1.03, 0.46, 0.04]), 1);
    add(hypot(hypot(y + 0.82, z - 1.2) - 0.075, ax - 0.25) - 0.04, 1);
    carve(limb(ax, y, z, 0.2, -0.82, 1.2, 0.4, -0.82, 1.2, 0.06), 0.02, 3);
  }
  // Claws over the front edge.
  add(limb(every(x, 4, 0.2), y, z, 0, -0.84, 0.24, 0, -1.02, 0.1, 0.09, 0.05), 0);
  return max(dist(), -z);
};

// Far out Phil: a rumpled face in white clay on a black key, one eye drooping, a lip that slides off to the right.
const h22Phil = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S - 0.06, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.78, 0.08, 1.1, 0.2, 0.08);
  add(b, 0);
  if (n < -0.1 || box(x, v, n - 0.4, 0.95, 0.95, 0.5, 0.2) > 0.2) return b;
  add(smax(rect(x, v - 0.04, 0.76, 0.78, 0.18), abs(n - 0.24) - 0.14, 0.08), 1);
  // Eyes: a ball each in thick rolled lids, pouches below.
  for (const [a, c, k] of [[-0.42, 0.52, 1], [0.38, 0.46, 1.1]]) {
    const u = (x - a) / k, w = (v - c) / k;
    if (hypot(u, w) > 0.5) continue;
    carve(egg(u, w, n - 0.42, 0.22, 0.17, 0.14), 0.04, 2);
    add(ball(u, w + 0.01, n - 0.34, 0.125), 3);
    paint(max(abs(hypot(u, w + 0.01) - 0.075) - 0.018, 0.3 - n), 2);
    melt(tube(u, w, n, [-0.26, -0.04, 0.4, 0.05, -0.12, 0.13, 0.46, 0.065, 0.1, 0.15, 0.46, 0.065, 0.29, -0.02, 0.4, 0.05]), 0.02, 1);
    melt(tube(u, w, n, [-0.3, 0.08, 0.38, 0.06, -0.1, 0.27, 0.44, 0.07, 0.16, 0.28, 0.44, 0.07, 0.36, 0.1, 0.38, 0.06]), 0.02, 1);
    melt(tube(u, w, n, [-0.24, -0.1, 0.4, 0.035, 0, -0.17, 0.46, 0.045, 0.24, -0.1, 0.4, 0.035]), 0.02, 1);
    melt(tube(u, w, n, [-0.28, -0.22, 0.38, 0.05, -0.02, -0.31, 0.42, 0.06, 0.2, -0.22, 0.42, 0.04]), 0.03, 1);
  }
  // Nose: a lump with a bent bridge.
  melt(limb(x, v, n, -0.02, 0.52, 0.36, -0.08, 0.2, 0.44, 0.1, 0.19), 0.08, 1);
  melt(egg(x + 0.09, v - 0.12, n - 0.44, 0.29, 0.18, 0.19), 0.04, 1);
  carve(egg(abs(x + 0.09) - 0.12, v - 0.0, n - 0.56, 0.055, 0.035, 0.06), 0.02, 2);
  // Cheeks hang in rolls; lips, the lower one pushed out.
  melt(tube(x, v, n, [0.12, -0.08, 0.42, 0.05, 0.46, 0.02, 0.44, 0.08, 0.72, -0.12, 0.34, 0.09, 0.68, -0.44, 0.3, 0.08]), 0.03, 1);
  melt(tube(x, v, n, [-0.26, -0.1, 0.44, 0.06, -0.54, -0.08, 0.42, 0.1, -0.56, -0.36, 0.38, 0.11, -0.34, -0.7, 0.3, 0.08]), 0.03, 1);
  add(egg(x - 0.2, v + 0.5, n - 0.36, 0.46, 0.27, 0.2), 1);
  carve(egg(x - 0.16, v + 0.46, n - 0.62, 0.2, 0.09, 0.12), 0.06, 1);
  melt(tube(x, v, n, [-0.3, -0.17, 0.44, 0.045, -0.06, -0.24, 0.52, 0.06, 0.24, -0.15, 0.54, 0.075, 0.52, -0.2, 0.42, 0.06]), 0.02, 1);
  if (n > 0.3) sink(min(line(x, v, -0.3, -0.24, -0.06, -0.33, 0.026), line(x, v, -0.06, -0.33, 0.24, -0.26, 0.03), line(x, v, 0.24, -0.26, 0.56, -0.3, 0.026)), 0.08, 2, 0.02);
  return dist();
};

// Hungrkey, a failed proto: a frog of a thing, all mouth: slab teeth above, snags below, the tongue lolling out over the edge.
const h22Frog = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = cap(x, y, z, 0.7, 0.06, 0, 0.9), far = egg(x, v, n - 0.36, 1.15, 1.25, 0.75);
  add(b, 0);
  if (far > 0.2) return min(b, far);
  add(smax(egg(x, v - 0.02, n - 0.16, 0.94, 0.94, 0.5), -n - 0.1, 0.08), 1);
  if (n > 0) {
    // The mouth: a deep bowl with a thin rim.
    const m = max(disc(x, v - 0.02, 0.8, 0.84), v - 0.06 - 0.14 * x * x);
    carve(max(m, 0.2 - n), 0.05, 2);
    melt(max(hypot(disc(x, v - 0.02, 0.84, 0.88), n - 0.3) - 0.075, v - 0.1), 0.03, 1);
    // Upper half of the head overhangs it, then the eyes, bulging in rolled lids.
    melt(tube(ax, v, n, [0, 0.12, 0.62, 0.15, 0.5, 0.16, 0.52, 0.14, 0.88, 0.22, 0.28, 0.1]), 0.1, 1);
    melt(egg(ax - 0.48, v - 0.58, n - 0.46, 0.35, 0.34, 0.3), 0.08, 1);
    const e = hypot(ax - 0.49, v - 0.58);
    if (e < 0.4) {
      carve(max(e - 0.2, 0.62 - n), 0.03, 2);
      add(ball(ax - 0.49, v - 0.58, n - 0.58, 0.2), 1);
      add(hypot(e - 0.24, n - 0.68) - 0.045, 1);
      carve(ball(ax - 0.52, v - 0.57, n - 0.8, 0.065), 0.02, 2);
    }
    melt(limb(ax, v, n, 0.24, 0.3, 0.66, 0.66, 0.3, 0.56, 0.035), 0.04, 1);
    // Teeth.
    add(box(every(x, 6, 0.235), v + 0.09 - 0.14 * x * x, n - 0.46 + 0.26 * x * x, 0.108, 0.15, 0.1, 0.05), 3);
    for (const [p, q, r] of [[-0.62, -0.38, 0.7], [-0.5, -0.6, 0.5], [0.56, -0.5, -0.6], [-0.3, -0.74, 0.3]]) add(limb(x, v, n, p, q, 0.28, p * 0.78 + 0.02 * r, q + 0.16, 0.38, 0.11, 0.03), 3);
    // Tongue.
    const t = tube(x, v, n, [-0.02, -0.24, 0.3, 0.2, 0.08, -0.6, 0.52, 0.22, 0.2, -0.94, 0.52, 0.17, 0.24, -1.08, 0.44, 0.11]);
    add(t, 4);
    if (t < 0.05) sink(line(x, v, 0.0, -0.4, 0.22, -1.04, 0.018), 0.04, 4, 0.03);
  }
  return dist();
};

// No name, not complete: a small sour face perched on a black key, its long nose dripping down over the front.
const h22Nosey = (x, y, z) => {
  const ax = abs(x);
  begin();
  const b = cap(x, y, z, 0.62, 0.05, 0.02, 1.02);
  add(b, 0);
  if (z < 0.5 || box(x, y + 0.14, z - 1.14, 0.85, 1.0, 0.7, 0.2) > 0.15) return min(b, max(0.2, 0.56 - z));
  add(egg(ax - 0.14, y - 0.06, z - 1.22, 0.52, 0.42, 0.4), 1);
  melt(egg(ax - 0.42, y + 0.22, z - 1.06, 0.26, 0.24, 0.2), 0.06, 1);
  // Eyes in slack lids.
  carve(egg(ax - 0.38, y + 0.38, z - 1.34, 0.18, 0.16, 0.1), 0.03, 2);
  add(egg(ax - 0.38, y + 0.28, z - 1.32, 0.12, 0.09, 0.065), 1);
  melt(tube(ax, y, z, [0.2, -0.34, 1.35, 0.035, 0.38, -0.34, 1.48, 0.05, 0.6, -0.24, 1.35, 0.04]), 0.02, 1);
  melt(tube(ax, y, z, [0.2, -0.38, 1.3, 0.03, 0.38, -0.46, 1.2, 0.05, 0.58, -0.3, 1.28, 0.035]), 0.02, 1);
  // The nose and its wings.
  add(tube(x, y, z, [0, 0.12, 1.6, 0.12, 0, -0.32, 1.5, 0.14, 0.02, -0.7, 1.2, 0.17, 0.05, -0.94, 0.8, 0.14, 0.07, -1.0, 0.6, 0.09]), 1);
  add(egg(ax - 0.24, y + 0.6, z - 1.06, 0.14, 0.17, 0.2), 1);
  melt(limb(ax, y, z, 0.16, -0.3, 1.62, 0.24, -0.4, 1.3, 0.05, 0.03), 0.03, 1);
  return dist();
};

// BS Chode: a whole key of clay, a scowling head without a neck; huge lips pulled up at one corner, a cleft down the chin.
const h22Lips = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.26, 1.4, 0.42, 0.24), 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (n > 0.1) {
    melt(egg(x, v - 0.6, n - 0.26, 0.74, 0.44, 0.34), 0.12, 0);
    // Eyes: the left one round and staring, the right one narrowed.
    carve(egg(x + 0.46, v - 0.44, n - 0.66, 0.2, 0.17, 0.14), 0.05, 1);
    add(ball(x + 0.46, v - 0.44, n - 0.48, 0.155), 2);
    paint(hypot(x + 0.45, v - 0.45) - 0.03, 1);
    carve(egg(x - 0.42, v - 0.56 - 0.2 * (x - 0.42), n - 0.64, 0.22, 0.11, 0.14), 0.04, 1);
    add(egg(x - 0.42, v - 0.55 - 0.2 * (x - 0.42), n - 0.52, 0.18, 0.09, 0.1), 2);
    paint(hypot(x - 0.45, v - 0.56) - 0.03, 1);
    // Brows driven together, wrinkles between.
    melt(tube(x, v, n, [-0.74, 0.62, 0.42, 0.07, -0.44, 0.7, 0.58, 0.09, -0.14, 0.52, 0.64, 0.08]), 0.04, 0);
    melt(tube(x, v, n, [0.12, 0.46, 0.64, 0.08, 0.36, 0.72, 0.6, 0.09, 0.68, 0.72, 0.42, 0.07]), 0.04, 0);
    melt(tube(x, v, n, [-0.68, 0.36, 0.46, 0.04, -0.46, 0.26, 0.6, 0.05, -0.24, 0.36, 0.62, 0.04]), 0.03, 0);
    melt(tube(x, v, n, [0.2, 0.42, 0.62, 0.05, 0.44, 0.4, 0.6, 0.06, 0.68, 0.48, 0.46, 0.04]), 0.03, 0);
    if (n > 0.3 && dist() < 0.05) sink(min(line(x, v, 0.04, 0.72, 0.1, 0.98, 0.016), line(x, v, -0.7, 0.8, -0.3, 0.84, 0.016), line(x, v, 0.3, 0.88, 0.6, 0.86, 0.016)), 0.04, 1, 0.03);
    melt(limb(x, v, n, -0.02, 0.6, 0.6, -0.04, 0.32, 0.76, 0.08, 0.13), 0.05, 0);
    melt(ball(abs(x + 0.04) - 0.11, v - 0.3, n - 0.66, 0.08), 0.03, 0);
    // The lips, slung up to the right.
    const c = cos(0.2), s = sin(0.2), u = (x - 0.02) * c + (v - 0.03) * s, w = (v - 0.03) * c - (x - 0.02) * s, k = 0.24 * (1 - 0.35 * u);
    if (w > -0.5) {
      melt(egg(u, w, n - 0.52, 0.76, k + 0.1, 0.2), 0.08, 0);
      add(egg(u, w, n - 0.62, 0.68, k, 0.24), 3);
      sink(max(abs(w - 0.03 + 0.1 * u * u) - 0.022, abs(u) - 0.6), 0.09, 1, 0.05);
      if (material() === 3 && dist() < 0.05) swell(0.008 * sin(u * 34 + w * 8));
    }
  }
  // The cleft, and folds of the neck on both flanks.
  if (v < -0.1 && n > 0) carve(limb(x, y, z, 0.12, -0.84, 0.66, 0.16, -1.05, 0.0, 0.09, 0.05), 0.1, 0);
  if (z < 0.6 && dist() < 0.06) swell(0.03 * (noise(x * 4, y * 4, z * 5, 3) - 0.5));
  return max(dist(), -z);
};

// Derpling: a see-through blob of a beast inlaid in the top of a plain key: two ears, two dots, a jagged mouth, stubby legs.
const h22Derp = [
  [2, [-0.56, -0.07, -0.53, 0.08, -0.44, 0.22, -0.45, 0.31, -0.54, 0.38, -0.62, 0.41, -0.65, 0.49, -0.57, 0.59, -0.45, 0.57, -0.35, 0.49, -0.28, 0.45, -0.34, 0.59, -0.29, 0.65, -0.17, 0.6, -0.1, 0.55, 0.1, 0.61, 0.3, 0.56, 0.44, 0.46, 0.52, 0.31, 0.55, 0.11, 0.51, -0.07, 0.44, -0.3, 0.38, -0.4, 0.36, -0.64, 0.27, -0.58, 0.15, -0.47, 0.09, -0.54, 0.03, -0.68, -0.03, -0.68, -0.1, -0.58, -0.19, -0.47, -0.27, -0.45, -0.34, -0.55, -0.39, -0.65, -0.46, -0.44, -0.54, -0.26]],
  [1, [-0.09, 0.02, -0.06, -0.05, -0.02, 0, 0.02, -0.05, 0.08, -0.01, 0.13, -0.06, 0.18, -0.02, 0.25, -0.07, 0.3, -0.03, 0.36, -0.06, 0.38, -0.17, 0.32, -0.15, 0.22, -0.19, 0.07, -0.18, -0.07, -0.16]],
  [1, [0.36, -0.17, 0.4, -0.16, 0.41, -0.42, 0.36, -0.5, 0.33, -0.36]],
  [1, [-0.06, 0.4, 0, 0.4, 0.02, 0.27, -0.04, 0.26]], [1, [0.39, 0.37, 0.45, 0.37, 0.45, 0.25, 0.4, 0.25]],
];
const h22Derpling = (x, y, z) => {
  begin();
  const b = cap(x, y, z, 0.76, 0.1, 0.05, 1.04);
  add(b, 0);
  if (z > 0.86 && b < 0.05) {
    const Y = y - 0.03;
    if (poly(x / 1.12, Y / 1.12, h22Derp[0][1]) < 0) swell(0.02);
    for (const [m, l] of h22Derp) paint(poly(x / 1.12, Y / 1.12, l), m);
  }
  return dist();
};

model('1013ceb0', 'Hunger Work Studio', 'Miscellaneous', 'body p1 p2 p3 p4', { p1: 'body', p2: 'body', p3: 'body', p4: 'body' }, h22Noko, { step: 0.8, shapes: {
  h22Knight: { map: h22Knight, step: 0.7, of: (name, at) => at === 0 },
  h22Mad: { map: h22Mad, step: 0.6, of: (name, at) => at === 1 },
  h22Curley: { map: h22Curley, step: 0.6, of: (name, at) => at === 2 },
  h22Pad: { map: h22Pad, step: 0.8, of: (name, at) => at === 3 },
  h22Linnie: { map: h22Linnie, step: 0.6, of: (name, at) => at === 5 || at === 6 },
  h22Phil: { map: h22Phil, step: 0.6, of: (name, at) => at === 8 },
  h22Frog: { map: h22Frog, step: 0.6, of: (name, at) => at === 9 },
  h22Nosey: { map: h22Nosey, step: 0.7, of: (name, at) => at === 10 },
  h22Lips: { map: h22Lips, step: 0.6, of: (name, at) => at === 11 },
  h22Derpling: { map: h22Derpling, step: 0.8, of: (name, at) => at === 12 },
} });

// --- Tech. Stoned. Amish.: Miscellaneous ----------------------------------------------------------------
// Bucky, a one-eyed monster with three horns and two buck teeth, and the maker's odd ends: his cousin Spike,
// plain keys in cold-cast metal, three sets with patterned tops, and a plague doctor.

const h23Bucky = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.16, 0.44, 0.26), 0);
  if (dist() > 0.7) return dist() - 0.5;
  if (z > 0.75) {
    melt(limb(x, y, z, 0, 0.56, 1.02, 0, 0.72, 1.3, 0.24, 0.15), 0.12, 0);
    melt(limb(ax, y, z, 0.6, 0.46, 0.94, 0.7, 0.54, 1.12, 0.19, 0.13), 0.1, 0);
    add(limb(x, y, z, 0, 0.7, 1.3, 0, 0.76, 1.46, 0.145, 0.1), 1);
    add(limb(ax, y, z, 0.7, 0.53, 1.13, 0.75, 0.57, 1.27, 0.135, 0.095), 1);
  }
  if (n > 0.1) {
    // The eye bulges out of a low mound with a crease round it.
    const e = v - 0.3, r = hypot(x, e);
    melt(egg(x, e, n - 0.4, 0.36, 0.34, 0.14), 0.08, 0);
    if (dist() < 0.06) sink(abs(r - 0.29) - 0.02, 0.04, 0, 0.04);
    add(egg(x, e, n - 0.5, 0.19, 0.19, 0.15), 2);
    if (material() === 2) paint(disc(x, e, 0.09), 3);
    // The mouth: a wide slot, two square teeth from above and a thin under-lip.
    carve(max(rect(x, v + 0.27, 0.44, 0.17, 0.07), 0.3 - n), 0.03, 5);
    add(box(ax - 0.17, v + 0.2, n - 0.4, 0.125, 0.125, 0.12, 0.03), 4);
    melt(tube(ax, v, n, [0, -0.5, 0.43, 0.05, 0.32, -0.48, 0.42, 0.05, 0.5, -0.36, 0.4, 0.03]), 0.04, 0);
  }
  return dist();
};

// Spike: a flat square face, three glassy horns, a black bead of an eye and two thorny teeth in a slot; pocked on one cheek.
const h23Tooth = [-0.2, 0.16, -0.07, 0.22, 0.09, 0.22, 0.21, 0.15, 0.26, 0.0, 0.1, -0.05, 0.02, -0.28, -0.11, -0.06, -0.26, 0.0];
const h23Spike = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.9, 0.12, 0, 0.96), 0);
  if (z > 0.6 && dist() < 0.5) {
    if (dist() < 0.1) {
      for (const [a, b, r] of [[0.46, 0.2, 0.17], [0.6, -0.24, 0.2], [-0.4, 0.34, 0.2]]) raise(disc(x - a, y - b, r), 0.03, 0, 0.06);
      for (const [a, b, r] of [[-0.75, -0.16, 0.08], [-0.6, -0.42, 0.06], [-0.76, -0.62, 0.08], [-0.82, -0.38, 0.05]]) sink(hypot(x - a, y - b) - r, 0.06, 0, 0.05);
      paint(min(disc(x + 0.36, y + 0.84, 0.2, 0.12), disc(x - 0.68, y + 0.84, 0.18, 0.12)) + 0.05 * noise(x * 9, y * 9, 0, 2) - 0.02, 7);
    }
    for (const [a, b, r, t] of [[-0.7, 0.54, 0.24, 0.12], [0.7, 0.48, 0.24, 0.12], [0.02, 0.7, 0.3, 0.17]]) add(limb(x, y, z, a, b, 0.96, a * 1.03, b + 0.05, 1.12 + t, r, r * 0.62), 1);
    melt(ring(x, y - 0.02, z - 0.96, 0.26, 0.045), 0.05, 0);
    add(egg(x, y - 0.02, z - 0.95, 0.24, 0.24, 0.14), 3);
    carve(max(rect(x - 0.08, y + 0.55, 0.42, 0.13, 0.04), 0.72 - z), 0.03, 5);
    add(slab(min(poly(x + 0.28, y + 0.5, h23Tooth), poly(0.44 - x, y + 0.48, h23Tooth)), z, 0.8, 1.06, 0.06), 4);
  }
  return dist();
};

/** A plain key; `top` is the material of its upper face. */
const h23Key = (w, soft, dish, h, draw) => (x, y, z) => {
  begin();
  add(cap(x, y, z, w, soft, dish, h), 0);
  paint(max(square(x, y - 0.04) - w - 0.03, h - dish - 0.07 - z), 6);
  if (draw && dist() < 0.05) { onKey(x, y, z, w, h); draw(x, y, z); }
  return dist();
};

// Carbon Aztec Gold: the gold is poured into the top like a pillow, full of little pits.
const h23Pits = [[-0.14, 0.26, 0.07], [0.0, 0.34, 0.04], [0.02, 0.16, 0.05], [-0.26, 0.1, 0.04], [0.34, -0.34, 0.06], [0.2, -0.42, 0.04], [-0.42, -0.4, 0.05], [0.44, 0.44, 0.05]];
const h23Aztec = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0, 0.98), 0);
  if (z > 0.8 && dist() < 0.2) {
    const d = rect(x, y - 0.04, 0.62, 0.62, 0.14);
    add(smax(d, z - 1.02 - 0.015 * noise(x * 7, y * 7, 1, 4), 0.06), 6);
    if (d < 0 && dist() < 0.05) for (const [a, b, q] of h23Pits) sink(disc(x - a, y - b, q, q * 0.7), 0.05, 5, 0.02);
  }
  return dist();
};

// Blobs of green patina over the copper, on the top and down the sides.
const h23Patina = traced([
  0, 7, [-0.24, 0.38, -0.23, 0.57, -0.05, 0.67, 0.24, 0.64, 0.42, 0.45, 0.44, 0.29, 0.31, 0.15, 0.1, 0.17, -0.1, 0.24],
  0, 8, [0.44, 0.29, 0.52, 0.39, 0.57, 0.13, 0.59, -0.23, 0.45, -0.28, 0.37, -0.15, 0.39, 0.09],
  0, 7, [-0.6, -0.16, -0.59, 0.04, -0.44, 0.12, -0.27, 0.07, -0.12, -0.09, 0.02, -0.21, 0.19, -0.22, 0.15, -0.34, -0.08, -0.43, -0.33, -0.42, -0.53, -0.31],
  0, 8, [-0.02, -0.64, 0.05, -0.53, 0.22, -0.44, 0.3, -0.47, 0.33, -0.64, 0.13, -0.68],
  ...[1, 2, 3, 4].flatMap((f) => [
    f, 7, [-0.62, 0.17, -0.5, 0.17, -0.27, 0.39, -0.11, 0.6, -0.14, 0.76, -0.29, 0.85, -0.45, 0.77, -0.57, 0.51].map((c, i) => (f > 2 && i % 2 === 0 ? -c : c)),
    f, 8, [0.26, 0.22, 0.36, 0.16, 0.43, 0.32, 0.37, 0.46, 0.27, 0.42].map((c, i) => (f > 2 && i % 2 === 0 ? -c : c)),
  ]),
]);

// Cotton Candy Camo: black pools and lilac patches on sky blue, over a black key.
const h23Camo = traced([
  0, 8, [0.12, 0.64, 0.6, 0.64, 0.61, 0.4, 0.45, 0.27, 0.24, 0.25, 0.12, 0.39, 0.03, 0.55],
  0, 8, [-0.63, 0.17, -0.44, -0.05, -0.25, -0.12, -0.17, -0.32, -0.35, -0.41, -0.43, -0.55, -0.61, -0.59],
  0, 8, [0.23, 0.02, 0.43, 0.14, 0.4, -0.17, 0.34, -0.38, 0.17, -0.41, 0.09, -0.23, 0.13, -0.02],
  0, 7, [-0.45, 0.47, -0.26, 0.57, -0.02, 0.56, 0.12, 0.39, 0.08, 0.19, 0.24, 0.16, 0.39, 0.27, 0.42, 0.17, 0.23, 0.04, 0, 0, -0.03, -0.14, 0.11, -0.32, 0.02, -0.39, -0.15, -0.35, -0.17, -0.17, -0.22, -0.02, -0.3, 0.17, -0.44, 0.27],
]);

// Summer Drip: a red flame runs down a turquoise top, smoky where the two meet.
const h23Drip = traced([
  0, 8, [-0.2, 0.56, 0.02, 0.5, 0.07, 0.28, -0.06, 0.18, -0.24, 0.06, -0.3, 0.24],
  0, 7, [-0.04, 0.69, 0.08, 0.48, 0.09, 0.29, -0.07, 0.19, -0.23, 0.08, -0.34, -0.1, -0.26, -0.3, -0.11, -0.49, -0.05, -0.67, 0.05, -0.67, 0.15, -0.5, 0.29, -0.36, 0.44, -0.1, 0.42, 0.15, 0.27, 0.34, 0.17, 0.5, 0.08, 0.68],
]);

// Bloody Mess: red splashes on a coal black top.
const h23Mess = traced([
  0, 7, [-0.49, 0.48, -0.3, 0.54, -0.14, 0.47, 0, 0.29, -0.18, 0.23, -0.38, 0.28],
  0, 7, [0.36, -0.15, 0.31, -0.2, 0.25, -0.21, 0.18, -0.2, 0.14, -0.15, 0.14, -0.09, 0.19, -0.05, 0.25, -0.03, 0.32, -0.05, 0.36, -0.09],
  0, 7, [-0.26, -0.04, -0.29, -0.07, -0.34, -0.08, -0.38, -0.07, -0.41, -0.04, -0.41, 0, -0.39, 0.04, -0.34, 0.05, -0.29, 0.04, -0.26, 0],
  0, 7, [0.42, 0.19, 0.39, 0.16, 0.35, 0.15, 0.31, 0.16, 0.29, 0.19, 0.29, 0.22, 0.31, 0.25, 0.36, 0.26, 0.4, 0.25, 0.42, 0.22],
  0, 7, [-0.72, -0.27, -0.4, -0.25, -0.18, -0.09, 0.15, 0.1, 0.22, 0.01, 0.01, -0.17, -0.21, -0.32, -0.27, -0.47, -0.16, -0.68, -0.7, -0.68],
  0, 7, [0.76, -0.09, 0.49, -0.24, 0.31, -0.45, 0.2, -0.68, 0.7, -0.68],
]);

// "The Doctor": a plague doctor under a flat wide-brimmed hat, his long beak hanging over the front and his cloak falling in folds behind.
const h23Doctor = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.56, 0.1, 0, 0.72), 0);
  if (dist() > 1.3) return dist() - 1.1;
  // The cloak: shoulders heaped up at the back and sides, creased from top to bottom.
  const g = smin(egg(ax - 0.5, y - 0.36, z - 0.4, 0.5, 0.56, 0.66), egg(x, y - 0.5, z - 0.5, 0.72, 0.46, 0.7), 0.2);
  melt(max(g, -z), 0.08, 0);
  if (dist() < 0.2 && y > -0.5) for (let i = 0; i < 5; i++) melt(max(limb(ax, y, z, 0.62 - 0.05 * i, 0.12 + 0.14 * i, 1.0, 1.0 - (i > 3 ? 0.3 : 0), -0.24 + 0.32 * i, 0.06, 0.05, 0.11), -z), 0.03, 0);
  if (z > 0.2) {
    // The mask: a deep flat-sided beak that narrows to a point over the front edge.
    const t = clamp((0.0 - y) / 1.05), w = 0.47 * (1 - t) ** 0.8 + 0.045, top = 1.42 - 0.95 * t ** 1.7, low = 0.55 - 0.22 * t;
    if (y < 0.4) add(smax(smax((ax - w) * 0.8, max(z - top, low - z) * 0.7, 0.08), max(-1.04 - y, y - 0.35), 0.05), 1);
    melt(tube(x, y, z, [0, -0.42, 1.3, 0.06, 0, -0.68, 0.98, 0.055, 0, -0.9, 0.62, 0.05, 0, -1.05, 0.32, 0.035]), 0.05, 1);
    melt(limb(x, y, z, 0, 0.08, 0.7, 0, 0.04, 1.16, 0.49, 0.47), 0.05, 1);
    const e = hypot(y + 0.26, z - 1.0);
    if (ax > 0.1) { melt(max(hypot(e - 0.12, ax - w) - 0.035, 0.1 - ax), 0.03, 1); carve(max(e - 0.09, 0.12 - ax), 0.02, 3); }
  }
  if (z > 1.1) { // the hat, pushed back a little
    const r = hypot(x, y - 0.06), H = z + 0.16 * y;
    add(smax(r - 0.96, abs(H - 1.44 + 0.05 * r * r) - 0.045, 0.05), 6);
    add(smax((r - 0.55 - 0.16 * (H - 1.42)) * 0.95, max(H - 1.8, 1.4 - H), 0.03), 6);
    paint(max(r - 0.62, abs(H - 1.47) - 0.035), 5);
  }
  return dist();
};

model('f8b59c12', 'Tech. Stoned. Amish.', 'Miscellaneous', 'body horn eye pupil tooth mouth top p1 p2', { horn: 'body', eye: 'horn', pupil: 'eye', tooth: 'body', mouth: 'body', top: 'body', p1: 'top', p2: 'p1' }, h23Bucky, {
  step: 0.7,
  shapes: {
    spike: { map: h23Spike, step: 0.6, of: (name, at) => at === 2 },
    cherry: { map: h23Key(0.76, 0.05, 0.04, 0.88), step: 0.8, of: (name, at) => at === 3 || at === 9 || at === 12 },
    patina: { map: h23Key(0.68, 0.04, 0.06, 1.08, h23Patina), step: 0.8, of: (name, at) => at === 4 },
    plain: { map: h23Key(0.74, 0.07, 0.05, 1.0), step: 0.8, of: (name, at) => at === 5 || at === 6 || at === 7 || at === 10 },
    aztec: { map: h23Aztec, step: 0.8, of: (name, at) => at === 8 },
    doctor: { map: h23Doctor, step: 0.6, of: (name, at) => at === 11 },
    camo: { map: h23Key(0.76, 0.08, 0, 1.0, h23Camo), step: 0.8, of: (name, at) => at === 13 },
    drip: { map: h23Key(0.76, 0.08, 0, 1.0, h23Drip), step: 0.8, of: (name, at) => at === 14 },
    mess: { map: h23Key(0.76, 0.08, 0, 1.0, h23Mess), step: 0.8, of: (name, at) => at === 15 },
  },
});

// --- Hunger Work Studio: Sir WASDson ---------------------------------------------------------------------
// Four keys make one gentleman: head on W, waistcoat on S, gloved hands on A and D. This is the head: one eye
// half shut, a monocle in the other, and a moustache that hangs over the sides above four broad teeth.

model('3885091e', 'Hunger Work Studio', 'Sir WASDson', 'body face', { face: 'body' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.04, h = z - 1.0;
  begin();
  add(cap(x, y, z, 0.76, 0.07, 0, 1.0), 0);
  if (z > 0.4) {
    // The moustache hangs down over both sides of the key.
    add(tube(ax, w, z, [0.62, -0.32, 0.95, 0.13, 0.78, -0.46, 0.84, 0.12, 0.86, -0.56, 0.62, 0.05]), 1);
    melt(limb(ax, w, z, 0.72, 0.42, 0.92, 0.78, -0.2, 0.84, 0.05, 0.09), 0.08, 1);
  }
  if (z > 0.75) {
    // The teeth: two broad ones and a small one on each side, right up to the front edge.
    carve(max(rect(x, w + 0.6, 0.7, 0.3, 0.05), 0.95 - z), 0.03, 1);
    add(box(ax - 0.215, w + 0.5, h - 0.01, 0.2, 0.25, 0.08, 0.05), 1);
    add(box(ax - 0.545, w + 0.58, h - 0.0, 0.115, 0.17, 0.08, 0.05), 1);
    // It covers the whole upper lip and ends in an arch over the teeth.
    melt(smax(poly(ax, w, [-0.1, -0.24, 0.05, -0.24, 0.36, -0.36, 0.66, -0.58, 0.8, -0.62, 0.84, -0.3, 0.74, 0.04, 0.3, 0.1, -0.1, 0.1]) - 0.02, h - 0.12, 0.08), 0.03, 1);
    // The nose, straight, with a round tip.
    melt(limb(x, w, h, 0, 0.6, 0.04, 0, 0.16, 0.12, 0.1, 0.15), 0.05, 1);
    add(egg(x, w - 0.08, h - 0.15, 0.2, 0.18, 0.16), 1);
    // The tired eye between its lids.
    const p = x + 0.4, q = w - 0.3;
    carve(egg(p, q, h - 0.05, 0.25, 0.14, 0.1), 0.04, 1);
    add(egg(p, q - 0.01, h + 0.01, 0.17, 0.075, 0.08), 1);
    add(tube(x, w, h, [-0.66, 0.3, 0.02, 0.045, -0.42, 0.43, 0.05, 0.06, -0.2, 0.33, 0.04, 0.045]), 1);
    add(tube(x, w, h, [-0.62, 0.23, 0.01, 0.03, -0.42, 0.14, 0.03, 0.035, -0.22, 0.2, 0.03, 0.03]), 1);
    // Brows along the back edge.
    add(tube(x, w, h, [-0.7, 0.48, 0.02, 0.07, -0.42, 0.58, 0.04, 0.08, 0.0, 0.58, 0.04, 0.08]), 1);
    add(tube(x, w, h, [0.0, 0.58, 0.04, 0.08, 0.42, 0.62, 0.04, 0.07, 0.68, 0.54, 0.02, 0.06]), 1);
    // The monocle, a flat glass in a thick ring.
    const d = hypot(x - 0.47, w - 0.26);
    add(slab(d - 0.3, h, -0.1, 0.07, 0.03), 1);
    add(hypot(d - 0.28, h - 0.09) - 0.05, 1);
    add(egg(x - 0.47, w - 0.26, h - 0.06, 0.12, 0.12, 0.06), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Stupid Fruit: Misc ----------------------------------------------------------------------------------
// Faces that never became a cap, still in clay on the master key, with the first clear blank and one head that was cast.

/** Calls `draw` with a face plane that leans back by 0.35: v up the face, n out of it. */
const h23C = cos(0.35), h23S = sin(0.35);
const h23Slope = (x, y, z, w, soft, h, cut, k) => smax(cap(x, y, z, w, soft, 0, h), (z - 0.6) * h23C - y * h23S - cut, k);

// #1: a branch with a knotty end creeps over a printed L key, with two leaves on it.
const h23Leaf = (p, q, h, a, b) => { // half as long as a, half as wide as b, bent down at the edges, with ribs
  const u = p / a, e = max((abs(q) - b * max(0, 1 - u * u) ** 0.7) * 0.75, abs(p) - a), H = h + 0.35 * q * q / b;
  if (e > 0.3 || abs(H) > 0.4) return;
  add(smax(e, abs(H) - 0.075 + 0.045 * smooth(0.045, 0.01, min(abs(q), abs(((p - 0.8 * abs(q) + 4) % 0.17) - 0.085))), 0.04), 6);
};
const h23Branch = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.07, 0.03, 1.05), 0);
  if (dist() > 0.7) return dist() - 0.4;
  if (z > 1.0) paint(min(line(x, y, -0.62, -0.16, -0.62, -0.38, 0.035), line(x, y, -0.62, -0.38, -0.47, -0.38, 0.035)), 7);
  let d = tube(x, y, z, [-0.46, 0.78, 1.0, 0.13, -0.36, 0.42, 1.12, 0.14, -0.2, 0.02, 1.13, 0.16, -0.04, -0.4, 1.1, 0.22, 0.08, -0.68, 0.94, 0.3]);
  d = smin(d, box(x - 0.1, y + 0.8, z - 0.66, 0.5 - 0.12 * smooth(0.8, 0.3, z), 0.22, 0.36, 0.2), 0.15);
  d = smin(d, tube(x, y, z, [-0.1, 0.0, 1.1, 0.12, 0.3, 0.02, 1.16, 0.1, 0.64, -0.02, 1.14, 0.17]), 0.1);
  d = smin(d, ball(x - 0.36, y + 0.95, z - 0.86, 0.17), 0.1);
  if (d < 0.1) d += 0.035 * abs(sin(16 * (x + 0.35 * y) + 5 * noise(x * 2.4, y * 2.4, z * 2.4, 4))) - 0.02;
  add(d, 5);
  carve(ball(x - 0.36, y + 1.12, z - 0.88, 0.09), 0.05, 5);
  if (z > 0.6) {
    h23Leaf((x - 0.24) * 0.89 - (y - 0.54) * 0.45, (x - 0.24) * 0.45 + (y - 0.54) * 0.89, z - 1.12, 0.52, 0.31);
    const X = x + 0.74, H = z - 0.98; // the lower leaf hangs over the left edge
    h23Leaf(y - 0.2, -X * 0.64 - H * 0.77 - 0.02, H * 0.64 - X * 0.77 - 0.06, 0.36, 0.27);
  }
  return dist();
};

// #2: two starfish for eyes over a yawning mouth, the lips wrapped in folds.
const h23Star = (u, v, r) => (hypot(u, v) - r * (0.8 + 0.2 * cos(5 * atan2(u, v)))) * 0.75;
const h23Stars = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * h23C + Z * h23S, n = Z * h23C - y * h23S;
  begin();
  add(h23Slope(x, y, z, 0.84, 0.2, 1.16, 0.44, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // Folds round the corners of the mouth, one behind the other.
  if (v < 0.1 && dist() < 0.1) swell(0.016 * sin(30 * hypot(x * 0.9, v + 0.1, 0.3 * n)) * smooth(0.55, 0.75, hypot(x, v + 0.25)) * smooth(0.1, -0.2, v));
  if (n > -0.2) {
    melt(egg(x, v + 0.32, n - 0.26, 0.76, 0.52, 0.34), 0.08, 0);
    melt(tube(ax, v, n, [0, 0.12, 0.5, 0.13, 0.38, 0.04, 0.48, 0.13, 0.66, -0.2, 0.32, 0.1]), 0.05, 0);
    carve(max(smax(disc(x, v + 0.44, 0.6, 0.36), -v - 0.72, 0.1), 0.3 - n), 0.05, 4);
    melt(tube(ax, v, n, [0, -0.78, 0.36, 0.1, 0.4, -0.68, 0.36, 0.1, 0.62, -0.38, 0.36, 0.08]), 0.04, 0);
    melt(egg(x - 0.05, v + 0.62, n - 0.4, 0.27, 0.27, 0.2), 0.02, 0);
    if (v > 0.2) raise(max(h23Star((ax - 0.42) * 0.96 - (v - 0.7) * 0.28, (v - 0.7) * 0.96 + (ax - 0.42) * 0.28, 0.42), 0.02 - n), 0.07, 2, 0.05);
  }
  return dist();
};

// #6: a lumpy brown face with one eye modelled and one a black bead, craters on one cheek and bubbles on the other.
const h23Craters = [[-0.8, -0.3, 0.88, 0.09], [-0.58, -0.46, 0.96, 0.12], [-0.86, -0.6, 0.66, 0.1], [-0.6, -0.76, 0.76, 0.13], [-0.28, -0.7, 0.86, 0.12], [-0.8, -0.92, 0.36, 0.1], [-0.44, -0.9, 0.46, 0.12], [-0.1, -0.86, 0.6, 0.1], [0.14, -0.96, 0.3, 0.1]];
const h23Bubbles = [[0.86, -0.06, 0.78, 0.15], [0.94, -0.4, 0.62, 0.16], [0.8, -0.6, 0.76, 0.15], [0.93, -0.72, 0.4, 0.15], [0.62, -0.82, 0.68, 0.14], [0.99, -0.16, 0.44, 0.13], [0.72, -0.96, 0.32, 0.14]];
const h23Lumpy = (x, y, z) => {
  const Z = z - 0.6, n = Z * h23C - y * h23S;
  let v = y * h23C + Z * h23S;
  begin();
  add(h23Slope(x, y, z, 0.86, 0.16, 1.18, 0.42, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (n > 0.15 && dist() < 0.32) {
    const h = (n - 0.42) / 1.18, u = (x - 0.08) / 1.18, V = v; v = (V + 0.16) / 1.18;
    // Brows and cheekbones round both sockets.
    carve(min(egg(u + 0.42, v - 0.66, h - 0.06, 0.27, 0.23, 0.14), egg(u - 0.4, v - 0.7, h - 0.06, 0.28, 0.26, 0.15)), 0.08, 0);
    melt(min(hypot(hypot(u + 0.42, v - 0.66) - 0.27, h - 0.02) - 0.045, hypot(hypot(u - 0.4, v - 0.7) - 0.28, h - 0.02) - 0.045), 0.06, 0);
    add(egg(u + 0.42, v - 0.64, h + 0.02, 0.17, 0.14, 0.1), 0);
    if (dist() < 0.05) sink(abs(disc(u + 0.42, v - 0.64, 0.1, 0.08)) - 0.015, 0.04, 0, 0.03);
    add(ball(u - 0.38, v - 0.71, h - 0.02, 0.13), 3);
    // A broad nose with two bulbs.
    melt(limb(u, v, h, -0.04, 0.78, 0.0, 0, 0.48, 0.06, 0.09, 0.18), 0.06, 0);
    melt(egg(u, v - 0.38, h - 0.06, 0.22, 0.18, 0.16), 0.03, 0);
    add(egg(u + 0.27, v - 0.35, h - 0.03, 0.13, 0.14, 0.12), 0);
    add(egg(u - 0.27, v - 0.39, h - 0.03, 0.13, 0.14, 0.12), 0);
    // Wrinkles under the left eye, and a crooked mouth.
    if (dist() < 0.05) for (let i = 0; i < 3; i++) sink(line(x, v, -0.66, 0.34 - 0.1 * i, -0.42, 0.36 - 0.11 * i, 0.012), 0.04, 0, 0.04);
    melt(tube(u, v, h, [-0.44, -0.12, 0.0, 0.05, -0.14, 0.09, 0.07, 0.07, 0.1, 0.08, 0.08, 0.07, 0.46, 0.06, 0.0, 0.04]), 0.04, 0);
    melt(tube(u, v, h, [-0.42, -0.16, 0.0, 0.05, 0.0, -0.1, 0.07, 0.075, 0.24, -0.04, 0.05, 0.07, 0.46, 0.04, 0.0, 0.04]), 0.03, 0);
    if (dist() < 0.05) sink(min(line(u, v, -0.44, -0.14, -0.05, 0.0, 0.014), line(u, v, -0.05, 0.0, 0.42, 0.04, 0.014)), 0.06, 4, 0.03);
  }
  if (dist() < 0.08 && x < 0.4 && y < 0) for (const [a, b, c, r] of h23Craters) { // craters with a raised rim
    const q = hypot(x - a, y - b, z - c) - r;
    if (q < 0.1) { raise(abs(q) - 0.02, 0.035, 0, 0.05); sink(q + 0.035, 0.06, 4, 0.03); }
  }
  if (x > 0.4 && y < 0.2 && dist() < 0.4) for (const [a, b, c, r] of h23Bubbles) add(ball(x - a, y - b, z - c, r), 0);
  return dist();
};

// #20: two huge round eyes, one hollow and one a flat disc, a drop of a nose between them and nothing below.
const h23Goggle = (x, y, z) => {
  const Z = z - 0.6, v = y * h23C + Z * h23S, n = Z * h23C - y * h23S, ax = abs(x);
  begin();
  add(h23Slope(x, y, z, 0.88, 0.14, 1.12, 0.36, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (v > 0 && n > 0) {
    const h = n - 0.36, L = disc(x + 0.45, v - 0.6, 0.38, 0.48), R = disc(x - 0.47, v - 0.63, 0.38, 0.45);
    // The mask with the eyes in it lies on the cheeks like a thick rag.
    melt(slab(min(L, R, rect(x, v - 0.6, 0.5, 0.36, 0.1)) - 0.06, h, -0.3, 0.13, 0.08), 0.02, 0);
    carve(egg(x + 0.45, v - 0.6, h - 0.16, 0.34, 0.44, 0.28), 0.04, 0);
    if (dist() < 0.05) sink(abs(R + 0.05) - 0.016, 0.05, 0, 0.04);
    melt(limb(x, v, h, 0.01, 0.92, 0.06, 0.02, 0.5, 0.1, 0.07, 0.09), 0.08, 0);
    melt(limb(x, v, h, 0.02, 0.56, 0.1, 0.04, 0.16, 0.12, 0.07, 0.18), 0.03, 0);
  }
  return dist();
};

// The first blank that worked: a clear key still standing on its sprues.
const h23Blank = (x, y, z) => {
  const ax = abs(x), ay = abs(y), k = 0.88;
  begin();
  add(cap(x / k, y / k, (z - 0.42) / k, 0.62, 0.07, 0.03, 1.02) * k, 0);
  melt(box(x, y, z - 0.45, 0.93, 0.93, 0.05, 0.04), 0.03, 0);
  add(min(limb(ax, ay, z, 0.86, 0.86, 0.09, 0.84, 0.84, 0.46, 0.1, 0.09), limb(ax, y, z, 0.9, 0.05, 0.18, 0.86, 0.05, 0.46, 0.09, 0.08), limb(x, ay, z, 0.04, 0.9, 0.18, 0.04, 0.86, 0.46, 0.09, 0.08)), 0);
  add(min(ball(ax - 0.88, ay - 0.88, z - 0.1, 0.12), ball(ax - 0.92, y - 0.05, z - 0.18, 0.11), ball(x - 0.04, ay - 0.92, z - 0.18, 0.11)), 0);
  return dist();
};

// A Head Of My Time: a bald little head with hollow eyes, one nostril and a wide muzzle, on a dark key.
const h23Head = (x, y, z) => {
  const ax = abs(x), Z = z - 1.12, Y = y - 0.06, v = Y * 0.87 + Z * 0.5, n = Z * 0.87 - Y * 0.5;
  begin();
  add(cap(x, y, z, 0.64, 0.03, 0, 0.72), 1);
  if (z < 0.45) return dist();
  let d = egg(x, v - 0.08, n + 0.06, 0.78, 0.72, 0.68);
  d = smin(d, box(x, v + 0.44, n - 0.12, 0.66, 0.28, 0.46, 0.26), 0.12);
  add(d, 0);
  if (v > 0.4) paint(0.62 + 0.05 * noise(x * 9, v * 9, n * 9, 3) - v + 0.35 * n, 8);
  melt(egg(ax - 0.84, v - 0.12, n - 0.04, 0.17, 0.21, 0.12), 0.05, 0);
  carve(egg(ax - 0.87, v - 0.11, n - 0.17, 0.09, 0.13, 0.12), 0.04, 0);
  if (n > 0.2) {
    carve(egg(ax - 0.32, v - 0.12, n - 0.66, 0.26, 0.27, 0.3), 0.05, 2);
    melt(egg(x, v + 0.22, n - 0.62, 0.15, 0.16, 0.14), 0.08, 0);
    carve(egg(x, v + 0.32, n - 0.74, 0.1, 0.07, 0.1), 0.04, 3);
    carve(ball(x - 0.02, v + 0.74, n - 0.36, 0.1), 0.04, 3);
  }
  return dist();
};

// #11: all mouth. White slabs of eyes, a long nose with wide nostrils and a wine red gullet, outlined in black paint.
const h23EyeL = [-0.8, 0.8, -0.2, 0.74, -0.2, 0.42, -0.34, 0.2, -0.76, 0.18];
const h23EyeR = [0.22, 0.76, 0.8, 0.72, 0.8, 0.14, 0.54, 0.04, 0.26, 0.2];
const h23Maw = [-0.42, 0.14, 0.42, 0.12, 0.62, -0.14, 0.68, -0.52, 0.58, -0.74, -0.6, -0.72, -0.72, -0.48, -0.6, -0.08];
const h23Gullet = (x, y, z) => {
  const ax = abs(x), r = 0.03 * noise(x * 8, y * 8, z * 8, 6);
  begin();
  add(cap(x, y, z, 0.86, 0.07, 0, 1.0), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (dist() < 0.06) {
    const m = poly(x, y, h23Maw);
    if (z > 0.86) { paint(m - 0.09 - r, 5); paint(min(poly(x, y, h23EyeL), poly(x, y, h23EyeR)) - 0.05 - r, 5); paint(min(poly(x, y, h23EyeL), poly(x, y, h23EyeR)) + r, 2); }
    else if (y < -0.5) paint(min(hypot(ax - 0.98 + 0.14 * z, y + 0.98 - 0.18 * z) - 0.12 - 2 * r, z < 0.7 || y > -0.75 ? 9 : abs(z - 0.92) - 0.09 - 2 * r), 5); // paint run down the front corners
  }
  if (z > 0.6) {
    carve(max(poly(x, y, h23Maw), 0.74 - z), 0.04, 4);
    if (dist() < 0.05 && z < 0.8 && material() === 4) swell(0.012 * sin(y * 40 + 2 * sin(x * 3)));
    melt(limb(x, y, z, 0.04, 0.8, 1.0, 0.0, 0.26, 1.16, 0.13, 0.15), 0.04, 0);
    melt(limb(ax, y, z, 0, 0.14, 1.16, 0.32, 0.08, 1.06, 0.14, 0.15), 0.04, 0);
  }
  return dist();
};

// #14: a long clay face slapped over a white key: ringed eyes, a big nose, a pout and a row of curls.
const h23Clay = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.68, 0.03, 0, 1.0), n - 0.46, 0.04), 1);
  if (dist() > 0.8) return dist() - 0.5;
  add(max(box(x, v, n - 0.22, 0.66 + 0.05 * smooth(0, -0.7, v), 1.0, 0.44, 0.3), 0.03 - z), 0);
  if (dist() < 0.5) {
    if (v > 0.6) melt(max(limb(every(x, 6, 0.19), v, n, 0, 0.99, 0.34, 0, 0.78, 0.62, 0.09, 0.05), ax - 0.6), 0.03, 8);
    if (n > 0.3) {
      const h = n - 0.66, e = hypot(ax - 0.3, v - 0.42);
      carve(max(e - 0.2, -0.13 - h), 0.05, 0);
      add(slab(e - 0.105, h, -0.3, -0.05, 0.05), 3);
      melt(limb(x, v, h, 0.02, 0.4, 0.0, 0.02, -0.04, 0.16, 0.1, 0.17), 0.08, 0);
      melt(limb(ax, v, h, 0, -0.04, 0.12, 0.16, -0.1, 0.04, 0.1, 0.08), 0.05, 0);
      if (dist() < 0.05) sink(tube(ax, v, 0, [0.2, 0.02, 0, 0.012, 0.25, -0.12, 0, 0.016, 0.2, -0.24, 0, 0.012]), 0.05, 0, 0.04);
      // The pout: thick lips round a shallow trough.
      const u = x - 0.02, q = v + 0.54 - 0.05 * u;
      melt(egg(u, q, h + 0.02, 0.6, 0.3, 0.2), 0.06, 0);
      carve(max(smax(disc(u, q + 0.02, 0.48, 0.2), q - 0.11 - 0.05 * cos(u * 9), 0.05), -0.02 - h), 0.05, 4);
      melt(limb(u, q, h, -0.26, -0.03, 0.0, 0.28, -0.02, 0.0, 0.05), 0.06, 4);
    }
  }
  return dist();
};

model('c073b2d6', 'Stupid Fruit', 'Misc', 'body block eye pupil mouth line leaf mark hair', { block: 'body', eye: 'body', pupil: 'eye', mouth: 'body', line: 'body', leaf: 'line', mark: 'line', hair: 'body' }, h23Branch, {
  step: 0.6,
  shapes: {
    stars: { map: h23Stars, step: 0.6, of: (name, at) => at === 1 },
    lumpy: { map: h23Lumpy, step: 0.6, of: (name, at) => at === 2 },
    goggle: { map: h23Goggle, step: 0.7, of: (name, at) => at === 3 },
    blank: { map: h23Blank, step: 0.8, of: (name, at) => at === 4 },
    head: { map: h23Head, step: 0.7, of: (name, at) => at === 5 },
    gullet: { map: h23Gullet, step: 0.6, of: (name, at) => at === 6 },
    clay: { map: h23Clay, step: 0.6, of: (name, at) => at === 7 },
  },
});

// --- PrimeCaps: Collaboration Casts -------------------------------------------------------------
// Other makers' caps cast by PrimeCaps, most of them in solid metal. The base shape is Bogan's blank key whose whole
// front is a wide open mouth: a gum with a crowded upper row, a lower row with one tooth missing, strings of slime between.

const h24Low = [-0.7, -0.5, -0.3, -0.1, 0.1, 0.5, 0.7];
const h24Maw = (wet) => (x, y, z) => {
  const Z = z - 0.6, v = y * 0.66 + Z * 0.7513, n = Z * 0.66 - y * 0.7513, ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.72, 0.03, 0.04, 1.08), n - 0.46, 0.05), 0);
  if (n > -0.2) {
    // Polar coordinates round the middle of the lower row; r is the arch of the mouth.
    const q = v + 0.9, r = (ax ** 2.6 + max(0, q * 0.9) ** 2.6) ** (1 / 2.6), t = atan2(x, q * 0.84), arch = (q > 0 ? r : ax) - 0.84;
    melt(max(hypot(r - 0.88, n - 0.42) - 0.055, 0.12 - q), 0.1, 0);
    carve(max(arch, 0.02 - n), 0.05, 2);
    add(max(hypot((r - 0.79) * 0.9, n - 0.42) - 0.1, 0.1 - q), 4);
    // The upper row hangs from the arch.
    const j = clamp(round(t / 0.29 + 0.5), -3, 4), i = (j - 0.5) * 0.29, k = 0.655 * (1 + 0.1 * sin(2 * i) ** 2), c = cos(i * 0.5), s = sin(i * 0.5);
    const u = x - k * sin(i), w = q - (k * cos(i)) / 0.84 - 0.02 * (j & 1);
    add(smax(rect(u * c - w * s, u * s + w * c, 0.102, 0.125, 0.06), abs(n - 0.47) - 0.1, 0.08), 1);
    // The lower row, on its own gum.
    add(limb(ax, q, n, 0, -0.1, 0.3, 0.72, -0.02, 0.3, 0.1), 6);
    for (const a of h24Low) add(box(x - a, q + 0.02 - 0.16 * a * a, n - 0.4, 0.09, 0.145, 0.095, 0.055), 1);
    // The back of the throat: palate, uvula, strings from jaw to jaw.
    melt(egg(x, q - 0.62, n - 0.12, 0.44, 0.14, 0.14), 0.06, 3);
    melt(limb(x, q, n, 0.0, 0.56, 0.2, 0.0, 0.34, 0.26, 0.07, 0.11), 0.05, 3);
    if (wet) add(min(limb(x, q, n, 0.2, 0.56, 0.32, 0.26, 0.08, 0.4, 0.075, 0.11), limb(x, q, n, 0.5, 0.46, 0.32, 0.46, 0.08, 0.4, 0.09, 0.13), limb(x, q, n, 0.2, 0.24, 0.34, 0.5, 0.24, 0.36, 0.08)), 5);
    if (wet) add(min(limb(x, q, n, -0.36, 0.52, 0.28, -0.42, 0.08, 0.38, 0.1, 0.13), limb(x, q, n, -0.62, 0.36, 0.34, -0.62, 0.08, 0.4, 0.07, 0.09)), 6);
  }
  return dist();
};
model('89c634c1', 'PrimeCaps', 'Collaboration Casts', 'body tooth mouth throat gum slime low face eye ring brow bow hand muzzle pupil nose claw ear horn hat brim hair mole left right mask strap wink',
  { tooth: 'body', mouth: 'body', throat: 'mouth', gum: 'body', slime: 'mouth', low: 'gum', face: 'body', eye: 'body', ring: 'body', brow: 'body', bow: 'body', hand: 'body', muzzle: 'body', pupil: 'eye', nose: 'body', claw: 'body', ear: 'body', horn: 'body', hat: 'body', brim: 'hat', hair: 'body', mole: 'body', left: 'body', right: 'body', mask: 'body', strap: 'body', wink: 'body' },
  h24Maw(true), { step: 0.7, shapes: {
    // The same open mouth in bare metal, without the slime.
    dry: { map: h24Maw(false), of: (name, at) => at === 10 },
    earl: borrow('kf435ef60', (name, at) => at < 2),
    wolf: borrow('bigbadwolf', (name, at) => at === 2 || at === 3),
    dante: borrow('k36728b40', (name, at) => at === 4 || at === 5),
    introvert: borrow('k636fd77d', (name, at) => at === 6 || at === 7),
    mate: borrow('kcfca1547', (name, at) => at === 11),
  } });

// --- Simulacra Caps: Geektator --------------------------------------------------------------------
// A grim officer who is half machine: one cheek is torn open over rods and teeth, that eye is a bare lens, and a tall
// peaked cap with the maker's round S badge sits low on the brow.
// The real cap also has a small square moustache that makes it a caricature of a real person; it is left out on purpose.

const h24S = [0.085, 0.08, 0.02, 0.105, -0.055, 0.095, -0.08, 0.052, -0.04, 0.012, 0.04, -0.012, 0.08, -0.052, 0.055, -0.095, -0.02, -0.105, -0.085, -0.08];
const h24Letter = (u, v) => { let d = 9; for (let i = 0; i < 18; i += 2) d = min(d, line(u, v, h24S[i], h24S[i + 1], h24S[i + 2], h24S[i + 3], 0.03)); return d; };
model('c782b8a2', 'Simulacra Caps', 'Geektator', 'body hat crown visor cord badge letter machine eye collar pipe',
  { hat: 'body', crown: 'hat', visor: 'hat', cord: 'visor', badge: 'hat', letter: 'eye', machine: 'body', eye: 'machine', collar: 'body', pipe: 'hat' }, (x, y, z) => {
    const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    // The coat collar is the foot of the key.
    add(cap(x / 0.84, (y - 0.06) / 0.88, z, 0.86, 0.12, 0, 0.52) * 0.84, 9);
    if (dist() < 0.06 && z < 0.62) swell(0.03 * sin(z * 17 + ax * 5) * smooth(0.02, 0.16, z) * smooth(0.5, 0.36, z));
    // Head: skull, jaw, chin, ears.
    melt(egg(x, v + 0.16, n + 0.04, 0.76, 0.66, 0.66), 0.05, 0);
    melt(egg(x, v + 0.58, n - 0.12, 0.61, 0.5, 0.52), 0.14, 0);
    if (ax > 0.55) {
      melt(egg(ax - 0.77, v + 0.2, n + 0.02, 0.1, 0.23, 0.17), 0.03, 0);
      carve(egg(ax - 0.84, v + 0.18, n - 0.08, 0.05, 0.14, 0.08), 0.03, 0);
    }
    if (n > 0.1 && v < 0.24) {
      // Brows drawn down to the nose, deep sockets, hard cheekbones.
      carve(egg(ax - 0.3, v + 0.13, n - 0.74, 0.21, 0.11, 0.16), 0.06, 0);
      melt(tube(ax, v, n, [0.05, -0.08, 0.66, 0.055, 0.26, 0.0, 0.64, 0.06, 0.52, 0.02, 0.48, 0.05]), 0.05, 0);
      melt(tube(x, v, n, [0, -0.06, 0.62, 0.055, 0, -0.34, 0.76, 0.085, 0, -0.42, 0.74, 0.08]), 0.05, 0);
      melt(egg(ax - 0.09, v + 0.42, n - 0.68, 0.065, 0.06, 0.07), 0.03, 0);
      melt(egg(ax - 0.4, v + 0.38, n - 0.46, 0.17, 0.12, 0.13), 0.1, 0);
      // The living eye, half shut.
      if (x > 0) { add(egg(x - 0.31, v + 0.15, n - 0.56, 0.14, 0.085, 0.09), 0); melt(tube(x, v, n, [0.16, -0.17, 0.6, 0.02, 0.3, -0.09, 0.66, 0.03, 0.46, -0.16, 0.56, 0.02]), 0.02, 0); }
      // A thin mouth pulled down at the ends, and a square chin.
      melt(egg(x, v + 0.74, n - 0.56, 0.27, 0.13, 0.1), 0.08, 0);
      carve(limb(ax, v, n, 0, -0.71, 0.69, 0.24, -0.77, 0.6, 0.032), 0.02, 0);
      melt(limb(ax, v, n, 0, -0.78, 0.63, 0.12, -0.79, 0.61, 0.035), 0.03, 0);
      melt(egg(x, v + 0.94, n - 0.44, 0.25, 0.13, 0.17), 0.08, 0);
      // The torn cheek: a ragged hole with rods, a hinge and a row of metal teeth in it.
      const r = 0.05 * (noise(x * 9, v * 9, 2, 6) - 0.5);
      if (x < 0.02) {
        const hole = max(disc(x + 0.44, v + 0.47, 0.27, 0.3), 0.2 - n) + r;
        if (hole < 0.12) {
          const b = dist();
          carve(max(hole, -b - 0.1), 0.03, 7);
          add(smax(hole, abs(b + 0.02) - 0.035, 0.03) + 9 * (hole < -0.05), 7);
          add(max(tube(x, v, n, [-0.26, -0.3, 0.56, 0.05, -0.42, -0.44, 0.5, 0.045, -0.28, -0.66, 0.54, 0.05]), hole), 7);
          add(max(tube(x, v, n, [-0.6, -0.28, 0.4, 0.045, -0.5, -0.5, 0.42, 0.04, -0.38, -0.74, 0.46, 0.045]), hole), 7);
          const g = (x + 0.5) * 0.8 - (v + 0.6) * 0.6, h = (x + 0.5) * 0.6 + (v + 0.6) * 0.8;
          add(box(every(h, 4, 0.085), g, n - 0.42, 0.026, 0.1, 0.09, 0.02), 7);
        }
        // Its eye is a lens in a slot.
        add(egg(x + 0.31, v + 0.14, n - 0.56, 0.18, 0.1, 0.075), 8);
      } else {
        // A second, smaller tear on the other jaw.
        const hole = max(disc(x - 0.5, v + 0.68, 0.1, 0.14), 0.1 - n) + r;
        if (hole < 0.1) { const b = dist(); carve(max(hole, -b - 0.05), 0.02, 7); add(max(abs(every(v + 0.68, 3, 0.09)) - 0.024, hole, b + 0.025), 7); }
      }
    }
    if (v > -0.12) {
      // The cap: a band, a flared crown with piping under it, a short visor and a twisted cord.
      const V = v + 0.13 * x * x, e = disc(x, n + 0.02, 0.86, 0.66), t = smooth(0.76, 1.06, V);
      add(smax(e - 0.02 * smooth(0.3, 0.8, V), abs(V - 0.55) - 0.34, 0.05), 1);
      add(hypot(e - 0.035, V - 0.8) - 0.045, 10);
      add(smax(smax(disc(x, n - 0.02 * t, 0.84 + 0.32 * t, 0.64 + 0.18 * t), V - 1.17 + 0.1 * n * n, 0.12), 0.8 - V, 0.05), 2);
      if (n > 0) {
        const w = V - 0.24 + 0.75 * (n - 0.6);
        add(smax(smax(disc(x, n - 0.14, 0.93, 0.74), abs(w * 0.8) - 0.055, 0.06), 0.16 - n, 0.04), 3);
        add(hypot(e - 0.03, V - 0.36) - 0.045 - 0.012 * sin(atan2(x, n) * 34 + V * 50), 4);
        // Badge in a wreath.
        if (ax < 0.5 && e < 0.12) {
          const p = v - 0.59, q = hypot(x, p);
          add(smax(q - 0.19, e - 0.05, 0.03), 1);
          add(smax(max(abs(q - 0.3) - 0.055 - 0.02 * sin(atan2(p, ax) * 16), 0.16 - ax), e - 0.035, 0.03), 1);
          add(hypot(q - 0.185, e - 0.05) - 0.025, 1);
          paint(max(q - 0.16, -n), 5);
          add(max(h24Letter(x, p), e - 0.085), 6);
        }
      }
    }
    return dist();
  }, { step: 0.6 });

// --- Sandun: Other Sculpts --------------------------------------------------------------------------
// The base shape is Emergency Landing: a small round capsule has crashed into a grey moon full of craters, and its pilot
// has walked away from it. Kind 0 leaves a cat's paw prints, kind 1 those of a chick.

const h24Pits = [-0.42, -0.36, 0.13, 0.42, -0.42, 0.2, 0.5, 0.42, 0.1, 0.1, 0.5, 0.07, -0.02, -0.86, 0.09];
const h24Moon = (kind) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.2, 0.04), 10);
  if (dist() < 0.12) {
    swell(0.05 * (noise(x * 3, y * 3, z * 3, 5) - 0.5) + 0.02 * (noise(x * 9, y * 9, z * 9, 8) - 0.5));
    onKey(x, y, z, 0.76);
    const f = face(), a = across(), b = along();
    if (f === 0) {
      for (let i = 0; i < 12; i += 3) { const r = hypot(a - h24Pits[i], b - h24Pits[i + 1]), R = h24Pits[i + 2]; if (r < R * 1.5) { sink(r - R, R * 0.45, 1, 0.04); swell(0.03 * smooth(0.035, 0, abs(r - R - 0.02))); } }
      // Prints, left and right by turns, from the wreck to the front edge.
      const s = b + 0.62, k = clamp(round((0.62 - s) / 0.17), 0, 3), p = a + 0.04 - 0.05 * k - (k & 1 ? 0.075 : -0.075), q = s - 0.62 + 0.17 * k - 0.0;
      const d = kind ? min(line(p, q, 0, 0.06, 0, -0.06, 0.018), line(abs(p), q, 0, 0.02, 0.055, -0.05, 0.016)) : min(disc(p, q - 0.015, 0.05, 0.04), disc(abs(p) - 0.04, q + 0.045, 0.022, 0.024));
      if (d < 0.05) sink(d, 0.03, 5, 0.01);
    } else {
      const w = 0.62, u = a - w * round(a / w), c = b - 0.42 - 0.5 * round((b - 0.42) / 0.5), i = round(a / w) * 3 + round((b - 0.42) / 0.5) * 7 + f * 5, R = i % 3 ? 0.05 + 0.06 * abs(sin(i * 12.9)) : 0.001;
      const r = hypot(u - 0.09 * sin(i * 4.7), c - 0.07 * sin(i * 7.1));
      if (r < R * 1.5) { sink(r - R, R * 0.3, 1, 0.04); swell(0.02 * smooth(0.035, 0, abs(r - R - 0.02))); }
    }
  }
  // The capsule, tipped over on the back left corner, with a wall of dust pushed up round it.
  const u = x + 0.42, t = y - 0.44, h = z - 1.12, g = u * 0.8 - t * 0.42 - h * 0.42;
  melt(ring(u, t, z - 1.0, 0.27, 0.05), 0.08, 10);
  if (hypot(u, t, h) < 0.5) {
    add(ball(u, t, h, 0.27), abs(g) < 0.115 ? 2 : g < 0 ? 3 : 4);
    carve(abs(abs(g) - 0.12) - 0.012 + 9 * (ball(u, t, h, 0.25) < 0), 0.01);
  }
  return dist();
};

// Stone-rough sides of a key, for the two gods in metal.
const h24Block = (x, y, z, top, h) => {
  add(cap(x, y, z, top, 0.14, 0, h), 0);
  if (dist() < 0.08) swell(0.03 * (noise(x * 5, y * 5, z * 11, 4) - 0.5) + 0.018 * sin(z * 34 + 6 * noise(x * 3, y * 3, z * 2, 7)) * smooth(h, h - 0.2, z));
};

// Anubis: the head of a jackal stretched out over the front of the key, sharp ears up, the lined headcloth falling to both sides.
const h24Anubis = (x, y, z) => {
  const ax = abs(x);
  begin();
  h24Block(x, y, z, 0.76, 0.8);
  // Headcloth: a hump behind, and two long rounded flaps that slope down to the front corners.
  melt(egg(x, y - 0.42, z - 0.8, 0.76, 0.5, 0.42), 0.06, 1);
  const s = (y + 0.12) * 0.86 + (z - 0.72) * 0.5, t = (z - 0.72) * 0.86 - (y + 0.12) * 0.5, f = rect(s, t, 0.74, 0.25, 0.2);
  add(smax(f, abs(ax - 0.8 + 0.18 * (z - 0.6)) - 0.13, 0.08), 1);
  if (ax > 0.6 && f < -0.03 && dist() < 0.05) swell(-0.03 * smooth(0.25, 0.75, sin(f * 62) * 0.5 + 0.5));
  if (z > 0.6) {
    // Skull, brow, long muzzle, nose.
    melt(egg(x, y - 0.06, z - 1.16, 0.47, 0.5, 0.33), 0.06, 0);
    melt(limb(x, y, z, 0, -0.22, 1.16, 0, -0.92, 0.98, 0.29, 0.165), 0.12, 0);
    melt(limb(x, y, z, 0, -0.2, 1.36, 0, -0.9, 1.1, 0.09, 0.07), 0.1, 0);
    add(egg(x, y + 1.04, z - 1.1, 0.115, 0.09, 0.085), 2);
    carve(egg(ax - 0.05, y + 1.12, z - 1.1, 0.03, 0.04, 0.03), 0.01, 2);
    carve(max(limb(ax, y, z, 0.1, -1.06, 0.92, 0.3, -0.44, 1.0, 0.02), 0.06 - ax), 0.03, 0);
    if (dist() < 0.05 && y > -0.9 && y < 0.1) swell(0.012 * sin(y * 40 + ax * 22) * smooth(0.12, 0.2, ax));
    // Eyes lined in the Egyptian way.
    carve(egg(ax - 0.36, y + 0.27, z - 1.25, 0.1, 0.15, 0.08), 0.03, 0);
    add(egg(ax - 0.31, y + 0.27, z - 1.23, 0.07, 0.085, 0.055), 3);
    melt(tube(ax, y, z, [0.24, -0.46, 1.27, 0.03, 0.32, -0.27, 1.36, 0.045, 0.42, 0.02, 1.27, 0.03]), 0.02, 0);
    melt(tube(ax, y, z, [0.3, -0.42, 1.12, 0.025, 0.42, -0.22, 1.12, 0.03, 0.5, 0.06, 1.12, 0.025]), 0.02, 0);
    // Band over the forehead with a knot of beads at each temple.
    melt(max(abs(hypot(x * 0.95, (z - 1.0) * 1.0) - 0.5) - 0.04, abs(y - 0.2) - 0.06), 0.03, 1);
    add(min(ball(ax - 0.56, y - 0.1, z - 1.0, 0.075), ball(ax - 0.62, y + 0.02, z - 0.92, 0.055), ball(ax - 0.62, y - 0.18, z - 0.94, 0.055)), 1);
    // Ears.
    const e = z - 1.3, w = 0.215 * (1 - max(0, e) / 0.62) * (1 + 0.5 * max(0, e)), o = ax - 0.33 - 0.12 * e, k = y - 0.34 - 0.22 * e;
    add(smax(smax((hypot(o, k * 0.9) - w) * 0.85, -e - 0.14, 0.04), -(hypot(o * 1.25, k + 0.16) - w * 0.95 + 0.05) * 0.8, 0.03), 4);
  }
  return dist();
};

// Horus: a falcon's head lying in the top of the key, the big hooked beak to the front inside the smooth rim of its hood. From a
// knot of beads at each temple a leaf-shaped end of the headcloth hangs down to the front corner.
const h24Horus = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.16, 1.1, 0.26, 0.16), 0);
  if (dist() < 0.08 && n < 0.2) swell(0.03 * (noise(x * 5, y * 5, z * 9, 4) - 0.5) + 0.016 * sin(z * 34 + 6 * noise(x * 3, y * 3, z * 2, 7)));
  if (n > -0.1) {
    melt(egg(x, v - 0.2, n - 0.18, 0.66, 0.6, 0.48), 0.05, 0);
    // Bands of the headcloth over the back of the head.
    if (v > 0.35 && dist() < 0.05) swell(0.045 * smooth(0.2, 0.8, 0.5 + 0.5 * sin((hypot(x * 0.8, v + 0.1) - 0.8 * n) * 34)) * smooth(0.35, 0.45, v));
    // The leaves: a raised edge round a sunken blade.
    const p = (ax - 0.72) * 0.94 + (v + 0.3) * 0.34, q = (v + 0.3) * 0.94 - (ax - 0.72) * 0.34, f = disc(p, q, 0.17 * (1 - 0.45 * q), 0.4);
    if (f < 0.1) { raise(f, 0.1, 1, 0.04); sink(f + 0.055, 0.05, 1, 0.03); raise(rect(p, q, 0.02, 0.26, 0.02), 0.035, 1, 0.02); }
    // The rim of the hood.
    add(max(hypot(hypot(x, (v + 0.02) * 0.92) - 0.6, n - 0.32) - 0.055, v - 0.3), 1);
    add(min(ball(ax - 0.74, v - 0.2, n - 0.32, 0.1), ball(ax - 0.62, v - 0.26, n - 0.4, 0.07), ball(ax - 0.83, v - 0.08, n - 0.28, 0.065)), 1);
    if (n > 0.1) {
      // Round eyes under heavy brows that sweep back.
      carve(egg(ax - 0.33, v - 0.18, n - 0.7, 0.23, 0.19, 0.17), 0.05, 0);
      add(egg(ax - 0.34, v - 0.17, n - 0.54, 0.13, 0.12, 0.1), 3);
      melt(tube(ax, v, n, [0.1, 0.2, 0.72, 0.06, 0.36, 0.4, 0.6, 0.08, 0.64, 0.32, 0.36, 0.05]), 0.03, 0);
      melt(tube(ax, v, n, [0.2, 0.05, 0.62, 0.035, 0.38, 0.01, 0.54, 0.04, 0.6, 0.14, 0.36, 0.03]), 0.02, 0);
      // Beak: broad at the root, hooked over at the tip.
      melt(tube(x, v, n, [0, 0.3, 0.58, 0.15, 0, 0.04, 0.78, 0.22, 0, -0.24, 0.8, 0.17, 0, -0.5, 0.6, 0.05]), 0.03, 2);
      carve(egg(ax - 0.14, v - 0.02, n - 0.94, 0.04, 0.06, 0.06), 0.02, 2);
      carve(max(limb(ax, v, n, 0.08, -0.36, 0.7, 0.25, -0.06, 0.62, 0.025), 0.06 - ax), 0.02, 2);
    }
  }
  return dist();
};
model('ab1c4b5', 'Sandun', 'Other Sculpts', 'body pit ball left right print cloth nose eye ear rock', { rock: 'body', pit: 'body', ball: 'body', left: 'body', right: 'left', print: 'body', cloth: 'body', nose: 'body', eye: 'body', ear: 'body' },
  h24Moon(1), { step: 0.7, shapes: {
    paws: { map: h24Moon(0), step: 0.7, of: (name, at) => at === 0 },
    anubis: { map: h24Anubis, step: 0.6, mats: ['body', 'cloth', 'nose', 'eye', 'ear'], of: (name, at) => at === 4 || at === 5 },
    horus: { map: h24Horus, step: 0.6, mats: ['body', 'cloth', 'nose', 'eye', 'ear'], of: (name, at) => at === 3 || at === 6 },
  } });

// --- Goldenstar Keycap: Xeno ------------------------------------------------------------------------------------------------
// An alien curled up on its side, seen from above: a long glossy skull arches over the top, the backbone runs
// round the outside, and the sides of the key are rows of pods. What is painted on the skull differs.

const h25Star = (u, v, r) => { const a = atan2(v, u) + 0.3, s = PI / 2.5, b = a - s * round(a / s); return hypot(u, v) * (1 + 0.9 * abs(b)) - r; };
const h25Comet = [-0.86, 0.02, -0.72, 0.0, -0.6, 0.16, -0.36, 0.5, -0.22, 0.6, -0.34, 0.6, -0.26, 0.72, -0.4, 0.68, -0.4, 0.78, -0.56, 0.62, -0.76, 0.3];
const h25Flame = [-0.66, 0.12, -0.52, 0.12, -0.4, 0.3, -0.28, 0.4, -0.32, 0.44, -0.16, 0.58, -0.3, 0.56, -0.28, 0.64, -0.42, 0.56, -0.56, 0.4, -0.66, 0.24];
const h25Pattern = {
  plain: () => {},
  fire: (x, y, r, a) => {
    if (r > 0.89 - 0.28 * smooth(2.2, 1.1, a) + 0.045 * sin(a * 15) + 0.02 * sin(a * 37)) paint(-1, 10);
    const f = poly(x, y, h25Flame); paint(f - 0.035, 11); paint(f, 10);
  },
  crack: (x, y, r, a) => { paint(abs(r - 0.7 - 0.035 * sin(a * 9) - 0.03 * sin(a * 23)) - 0.02, 10); paint(max(abs(sin(a * 11 + 6 * r)) - 0.12, abs(r - 0.7) - 0.11), 10); },
  comet: (x, y) => {
    paint(poly(x, y, h25Comet), 10); paint(max(poly(x, y, h25Comet), y - 0.2 + 0.3 * x + 0.2), 11);
    paint(min(h25Star(x + 0.13, y - 0.7, 0.1), h25Star(x - 0.39, y - 0.6, 0.11)), 11); paint(min(h25Star(x - 0.14, y - 0.7, 0.11), h25Star(x - 0.57, y - 0.43, 0.1)), 10);
  },
};
const h25Xeno = (pattern) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.9, 0.12, 0, 0.94), 4);
  if (dist() > 0.5) return dist() - 0.32;
  // Pods standing all round the sides.
  const side = abs(x) > abs(y), U = side ? y : x, W = side ? abs(x) : abs(y);
  const pu = every(U, 8, 0.225), pz = z - 0.52, pw = W - 0.99 + 0.1 * z;
  melt(egg(pu, pw, pz, 0.112, 0.085, 0.44), 0.02, 4);
  paint(max(disc(pu, pz - 0.05, 0.072, 0.25), -pw), 5);
  if (z < 0.6) return dist();
  x *= 0.935; y *= 0.935;
  const X = x - 0.02, Y = y - 0.06, r = hypot(X, Y); let a = atan2(Y, X); if (a < -0.95) a += 2 * PI;
  carve(max(r - 0.78, 0.9 - z), 0.05, 12);
  // The backbone, thin at the tail tip on the right, broad where it reaches the hips; its spikes reach into the corners.
  const wide = smooth(3.0, 4.3, a), r1 = 0.83 - 0.21 * wide, r2 = min(0.9 / max(abs(cos(a)), abs(sin(a))) ** 0.75, 1.1), r0 = (r1 + r2) / 2, w = (r2 - r1) / 2;
  const da = round((a - 0.3) / 0.16) * 0.16 + 0.3, sp = r * (a - da), sr = r - r0, bone = da > 0.29 && da < 5.1;
  add(hypot(max(abs(sr) - w + 0.05, 0), max(z - 0.97, 0)) - 0.05, 12);
  add(egg(sr, sp, z - (bone ? 0.99 : 0.94), w, 0.07, 0.115), bone ? 2 : 4);
  if (material() === 2) paint(r0 + w * 0.35 - r, 3);
  // Hips, ribs and the two pipes on the back.
  add(egg(x - 0.46, y + 0.42, z - 0.92, 0.38, 0.33, 0.2) + 0.012 * smooth(0.3, 1, sin((x - y) * 24)), 0);
  add(egg(x - 0.6, y + 0.0, z - 0.94, 0.27, 0.32, 0.2) + 0.04 * smooth(-0.1, 1, sin((y + 0.45 * x) * 38)), 0);
  add(min(limb(x, y, z, 0.5, 0.26, 1.0, 0.72, 0.4, 1.12, 0.06, 0.08), limb(x, y, z, 0.6, 0.12, 1.0, 0.88, 0.19, 1.1, 0.06, 0.08)), 9);
  paint(min(hypot(x - 0.75, y - 0.42, z - 1.18), hypot(x - 0.91, y - 0.2, z - 1.16)) - 0.045, 12);
  // Sinews inside the curl.
  if (r < 0.5) {
    const cx = x - 0.28, cy = y - 0.14, cr = hypot(cx, cy);
    add(egg(x - 0.0, y - 0.16, z - 0.92, 0.24, 0.24, 0.09) + 0.03 * smooth(-0.2, 1, sin((x - 0.6 * y) * 42)), 12);
    add(max(hypot(cr - 0.2, z - 1.02) - 0.075, -cy - 0.12) + 0.025 * smooth(0, 1, sin(atan2(cy, cx) * 11)), 8);
    add(egg(x - 0.0, y + 0.06 - 0.3 * x, z - 0.99, 0.2, 0.085, 0.1) + 0.02 * smooth(0, 1, sin(x * 46)), 8);
    add(egg(x - 0.26, y + 0.2 , z - 0.97, 0.2, 0.13, 0.12) + 0.02 * smooth(0, 1, sin((y + 0.5 * x) * 46)), 8);
  }
  // Folded arms and legs, with a long hand laid on the backbone.
  add(tube(x, y, z, [0.42, 0.24, 1.06, 0.09, 0.27, 0.02, 1.12, 0.06, -0.06, -0.14, 1.1, 0.05, -0.17, -0.28, 1.08, 0.065]), 0);
  add(tube(x, y, z, [-0.1, -0.24, 1.08, 0.06, 0.12, -0.46, 1.12, 0.062, -0.2, -0.46, 1.14, 0.055, -0.44, -0.42, 1.14, 0.07]), 14);
  add(limb(x, abs(y + 0.41 - 0.12 * (x + 0.5)), z, -0.44, 0.03, 1.14, -0.6, 0.05, 1.1, 0.035, 0.028), 14);
  // The face: a cheek with slits, bare teeth in an open mouth, the blunt snout and a hooked jaw.
  if (x < 0.05) {
    add(egg(x + 0.38, y - 0.01, z - 1.0, 0.23, 0.25, 0.2), 6);
    add(tube(x, y, z, [-0.26, -0.14, 1.08, 0.085, -0.36, -0.34, 1.08, 0.08, -0.56, -0.37, 1.06, 0.065]), 6);
    add(egg(x + 0.52, y + 0.2, z - 1.02, 0.17, 0.13, 0.1), 12);
    add(limb(x, y, z, -0.6, 0.0, 1.06, -0.73, -0.16, 1.06, 0.075, 0.09), 6);
    if (dist() < 0.05 && material() === 6) sink(min(line(x, y, -0.52, 0.1, -0.28, 0.12, 0.03), line(x, y, -0.5, 0.01, -0.27, -0.03, 0.03)), 0.05, 8);
    add(egg(every(x + 0.51, 3, 0.09), y + 0.13 + 0.4 * (x + 0.51), z - 1.1, 0.036, 0.055, 0.06), 13);
    add(egg(abs(x + 0.5) - 0.05, y + 0.285, z - 1.09, 0.036, 0.045, 0.06), 13);
  }
  // Two plaited bands under the skull, then the skull itself.
  if (r > 0.25) {
    const over = max(0.3 - a, a - 2.75, 0) * r;
    add(smax(hypot(max(abs(r - 0.505) - 0.04, 0), over, z - 1.02) - 0.05, 0.016 - abs((a / 0.22 - round(a / 0.22)) * 0.22 * r), 0.03), 7);
    add(hypot(r - 0.395, max(over, (a - 2.3) * r), z - 0.99) - 0.055 + 0.025 * smooth(0, 1, sin(a * 28)), 8);
    const b = clamp(a, 0.36, 3.08);
    add(hypot(r - 0.7, max(0.36 - a, a - 3.08, 0) * r, z - 1.08) - 0.085 - 0.06 * smooth(0.3, 1.6, b), 1);
  }
  if (material() === 1 && dist() < 0.04) pattern(X, Y, r, a);
  return dist();
};
model('77c6e521', 'Goldenstar Keycap', 'Xeno', 'body dome spine tip rim pod face neck sinew pipe mark mark2 gap tooth hand', {
  spine: 'body', tip: 'spine', rim: 'body', pod: 'rim', face: 'body', neck: 'body', sinew: 'body', pipe: 'body', mark: 'dome', mark2: 'mark', tooth: 'face', hand: 'body',
}, h25Xeno(h25Pattern.plain), { step: 0.7, defaults: { gap: '#131216' }, shapes: {
  // Flames licking back over the skull.
  fire: { map: h25Xeno(h25Pattern.fire), step: 0.7, of: (name, at) => at === 0 },
  // The skull crazed with fine cracks.
  crack: { map: h25Xeno(h25Pattern.crack), step: 0.7, of: (name, at) => at === 1 || at === 6 },
  // A comet and stars on a night-black skull.
  comet: { map: h25Xeno(h25Pattern.comet), step: 0.7, of: (name, at) => at === 3 },
} });

// --- Goldenstar Keycap: Grinch ----------------------------------------------------------------------------------------------
// The green spoilsport in a stolen Santa hat: a huge crooked grin, angry brows, the hat's tail and bobble
// hanging down one side, and a thick scarf wound round below.

/** One flat turn of a knitted scarf from a to b; it lies n0 out of the face and tilts towards its middle. */
const h25Band = (x, v, n, ax, ay, bx, by, wa, wb, n0, tilt) => {
  const px = x - ax, py = v - ay, dx = bx - ax, dy = by - ay, l = hypot(dx, dy), t = clamp((px * dx + py * dy) / (l * l), -0.05, 1.05), q = (px * dy - py * dx) / l;
  return smax(smax(abs(q) - wa - (wb - wa) * t, abs(px * dx + py * dy - l * l / 2) / l - l / 2, 0.08), abs(n - n0 - tilt * (t - 0.5) + 0.25 * q) - 0.13, 0.1) + 0.008 * sin(q * 45);
};
const h25Mouth = [-0.76, 0.12, -0.52, -0.1, -0.25, -0.21, 0.02, -0.23, 0.28, -0.16, 0.48, 0.0, 0.62, 0.15, 0.55, -0.1, 0.36, -0.33, 0.05, -0.46, -0.25, -0.44, -0.52, -0.28];
model('acca1e71', 'Goldenstar Keycap', 'Grinch', 'body scarf face brow eye pupil tooth fur hat pom mouth brow2 pupil2', { scarf: 'body', pom: 'fur', brow2: 'brow', pupil2: 'pupil' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 0.95, 0.06, 0.2), 0);
  if (dist() > 1.0) return dist() - 0.85;
  // Hat over the back of the head, its tail down the right side.
  add(egg(x - 0.14, v - 0.3, n + 0.24, 0.86, 0.82, 0.62), 8);
  melt(tube(x, v, n, [0.2, 0.86, 0.16, 0.22, 0.62, 0.62, 0.26, 0.25, 0.84, 0.3, 0.22, 0.2, 0.92, 0.08, 0.16, 0.12]), 0.12, 8);
  // Head.
  add(egg(x + 0.05, v - 0.02, n - 0.08, 0.87, 0.82, 0.52), 2);
  melt(egg(x + 0.04, v + 0.62, n - 0.16, 0.46, 0.38, 0.38), 0.2, 2);
  if (n > -0.1 && dist() < 0.35) {
    melt(egg(x + 0.04, v + 0.8, n - 0.34, 0.27, 0.13, 0.17), 0.1, 2);
    carve(egg(abs(x + 0.02) - 0.34, v - 0.3, n - 0.68, 0.24, 0.18, 0.18), 0.08, 2);
    // The muzzle runs up into a small nose; cheeks bunch up over the ends of the grin.
    melt(egg(x + 0.03, v + 0.02, n - 0.48, 0.5, 0.2 , 0.24), 0.12, 2);
    melt(limb(x, v, n, -0.02, 0.0, 0.64, 0.0, 0.24, 0.62, 0.13, 0.085), 0.08, 2);
    melt(limb(x, v, n, -0.72, 0.2, 0.32, -0.46, 0.02, 0.5, 0.12, 0.1), 0.06, 2);
    melt(limb(x, v, n, 0.58, 0.24, 0.34, 0.4, 0.06, 0.5, 0.12, 0.1), 0.06, 2);
    melt(egg(x + 0.04, v + 0.56, n - 0.5, 0.36, 0.09, 0.1), 0.08, 2);
    if (dist() < 0.12) {
      const m = poly(x, v, h25Mouth);
      sink(m, 0.13, 10, 0.05);
      const tx = every(x + 0.06, 7, 0.125);
      add(smax(rect(tx, v + 0.3 - 0.42 * (x + 0.06) ** 2, 0.056, 0.12, 0.03), max(m + 0.01, abs(n - 0.5 + 0.3 * x * x) - 0.12), 0.03), 6);
    }
    add(ball(abs(x + 0.02) - 0.34, v - 0.3, n - 0.42, 0.18), 4);
    paint(max(hypot(abs(x + 0.02) - 0.32, v - 0.25) - 0.075, 0.45 - n), x < 0 ? 5 : 12);
    add(smax(poly(x, v, [-0.8, 0.66, -0.68, 0.47, -0.16, 0.4, -0.14, 0.48, -0.34, 0.56]), abs(n - 0.53 + 0.3 * x * x) - 0.13, 0.05), 3);
    add(smax(poly(x, v, [0.08, 0.41, 0.42, 0.47, 0.6, 0.6, 0.4, 0.6, 0.1, 0.49]), abs(n - 0.53 + 0.3 * x * x) - 0.13, 0.05),11);
  }
  // Fur band: lumps over the brow, on round the back of the head.
  add(tube(x, v, n, [-1.0, 0.04, 0.02, 0.12, -0.96, 0.36, 0.1, 0.15, -0.74, 0.7, 0.2, 0.17, -0.4, 0.9, 0.26, 0.17, 0.0, 0.92, 0.3, 0.12]) + 0.03 * sin(x * 15 + 1) * sin(v * 15) , 7);
  if (y > -0.2) add(tube(x, y, z, [-0.96, 0.0, 0.66, 0.12, -0.98, 0.45, 0.76, 0.15, -0.7, 0.88, 0.84, 0.15, 0.0, 1.0, 0.88, 0.15, 0.74, 0.88, 0.88, 0.15, 0.99, 0.45, 0.88, 0.14, 0.97, 0.1, 0.9, 0.1]) + 0.025 * sin(x * 15 + 1) * sin(y * 15), 7);
  add(egg(x - 0.95, v + 0.12, n - 0.22, 0.18, 0.23, 0.2) + 0.012 * sin(x * 40) * sin(v * 40), 9);
  // Scarf: two crossed turns, the ends of a second color in some.
  add(h25Band(x, v, n, -1.0, -0.56, -0.2, -0.98, 0.17, 0.15, 0.16, 0.32), 0);
  add(h25Band(x, v, n, 1.04, -0.92, 0.0, -1.0, 0.16, 0.11, 0.2, 0.28), 0);
  add(h25Band(x, v, n, -0.74, -1.04, -0.06, -0.88, 0.14, 0.08, 0.3, 0.14), 1);
  add(h25Band(x, v, n, 1.04, -0.56, 0.34, -0.72, 0.18, 0.12, 0.2, 0.26), 1);
  return dist();
}, { step: 0.85, defaults: { mouth: '#1c1412' } });

// --- Bhomass Caps: Salamandong ----------------------------------------------------------------------------------------------
// The square stone-textured key this figure sits on, in its resins. The figure is an adult joke and is left out.

model('accab7b7', 'Bhomass Caps', 'Salamandong', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.05, 1.0), 0);
  if (dist() < 0.08) {
    swell(0.05 * (noise(x * 4, y * 4, z * 4, 7) - 0.5) + 0.025 * (noise(x * 9, y * 9, z * 9, 3) - 0.5));
    paint(0.72 + 0.2 * (noise(x * 3, y * 3, z * 3, 5) - 0.5) - z, 1);
  }
  return dist();
}, { step: 0.7 });

// --- MelonKeys: Melonaurus Fossil -------------------------------------------------------------------------------------------
// A slab of dark rock, longer than it is wide, with the bones of a small tyrannosaur curled up in it.

const h25Spine = [0.2, 0.86, 0.32, 0.8, 0.46, 0.68, 0.56, 0.5, 0.6, 0.3, 0.6, 0.05, 0.58, -0.2, 0.54, -0.45, 0.42, -0.68, 0.2, -0.8, -0.05, -0.8, -0.28, -0.68, -0.42, -0.48, -0.48, -0.18];
const h25Curl = (u, v) => { // nearest place on the backbone: distance and length along it
  let d = 9, s = 0, run = 0;
  for (let i = 0; i < h25Spine.length - 2; i += 2) {
    const ax = h25Spine[i], ay = h25Spine[i + 1], dx = h25Spine[i + 2] - ax, dy = h25Spine[i + 3] - ay, l = hypot(dx, dy), t = clamp(((u - ax) * dx + (v - ay) * dy) / (l * l)), e = hypot(u - ax - dx * t, v - ay - dy * t);
    if (e < d) { d = e; s = run + t * l; } run += l;
  }
  return [d, s];
};
const h25Skull = [-0.46, 0.76, -0.45, 0.88, -0.34, 0.93, -0.28, 1.0, -0.1, 0.98, 0.0, 1.03, 0.14, 1.02, 0.2, 0.94, 0.16, 0.74, 0.04, 0.72, -0.12, 0.8, -0.3, 0.8];
const h25Stain = [-0.44, 0.7, -0.3, 0.62, -0.42, 0.48, -0.32, 0.3, -0.36, 0.14, -0.26, 0.04, -0.3, -0.08, -0.42, 0.0, -0.46, 0.18, -0.62, 0.3, -0.58, 0.5];
model('b9e82627', 'MelonKeys', 'Melonaurus Fossil', 'body bone stain', { stain: 'body' }, (x, y, z) => {
  const u = x / 1.06 + 0.05, v = y / 1.06 - 0.01;
  begin();
  const edge = 0.03 * sin(y * 5 + 1) + 0.02 * sin(y * 11 + x * 3);
  add(smax(rect(x, y, 0.76 + edge - 0.06 * z, 1.1 - 0.05 * z, 0.42) * 0.96, max(z - 0.86, -z), 0.1), 0);
  if (dist() > 0.4) return dist() - 0.28;
  if (dist() < 0.1) { swell(0.02 * (noise(x * 10, y * 10, z * 10, 3) - 0.5)); paint(max(poly(u + 0.08 * (noise(x * 7, y * 7, 1, 2) - 0.5), v, h25Stain), 0.7 - z), 2); }
  if (z < 0.7) return dist();
  const T = z - 0.86;
  // Backbone and tail, ringed all along; long ribs in the middle of it.
  const [d, s] = h25Curl(u, v), w = s < 0.5 ? 0.1 : 0.12 - 0.09 * smooth(1.9, 3.2, s);
  add(hypot(d, T * 0.95) - w + 0.028 * smooth(-0.2, 1, sin(s * 62)), 1);
  if (v > -0.24 && v < 0.42) add(smax(egg(u - 0.5, v - 0.06, T, 0.22, 0.36, 0.15), abs(v - 0.06) - 0.28, 0.05) + 0.035 * smooth(-0.3, 0.9, sin(v * 78 + u * 5)), 1);
  // Skull with its windows and teeth, and the jaw dropped open below.
  const sk = poly(u, v, h25Skull);
  let h = smax(sk, abs(T) - 0.13, 0.06);
  h = smax(h, -max(min(disc(u + 0.26, v - 0.91, 0.06, 0.04), disc(u + 0.1, v - 0.91, 0.055, 0.055), disc(u - 0.05, v - 0.93, 0.05, 0.065)), -0.02 - T), 0.03);
  add(h, 1);
  if (v < 0.86 && u < 0) add(egg(every(u + 0.29, 5, 0.075), v - 0.765, T - 0.03, 0.026, 0.05, 0.05), 1);
  add(min(limb(u, v, T, 0.12, 0.64, 0.0, -0.06, 0.52, 0.02, 0.13, 0.085), limb(u, v, T, -0.06, 0.52, 0.02, -0.34, 0.46, 0.02, 0.08, 0.075)), 1);
  // Arm, folded leg and the three-toed foot.
  add(tube(u, v, T, [0.56, 0.36, 0.02, 0.075, 0.27, 0.4, 0.05, 0.065, 0.22, 0.09, 0.05, 0.05, -0.08, 0.23, 0.04, 0.045, -0.17, 0.2, 0.04, 0.05, -0.16, 0.08, 0.02, 0.03]), 1);
  add(limb(u, v, T, -0.17, 0.2, 0.02, -0.25, 0.12, 0.0, 0.035, 0.02), 1);
  add(tube(u, v, T, [0.5, -0.34, 0.04, 0.12, 0.06, -0.06, 0.08, 0.085, 0.2, -0.46, 0.07, 0.08, -0.06, -0.24, 0.06, 0.06, -0.24, -0.22, 0.05, 0.065]), 1);
  add(limb(u, v, T, 0.52, -0.34, 0.04, 0.47, -0.56, 0.04, 0.13, 0.1), 1);
  add(min(limb(u, v, T, -0.12, -0.26, 0.05, -0.1, -0.42, 0.04, 0.06, 0.05), limb(u, v, T, -0.22, -0.24, 0.05, -0.28, -0.34, 0.02, 0.055, 0.035)), 1);
  return dist();
}, { step: 0.7 });

// --- Bowbie: Poppy ----------------------------------------------------------------------------------------------------------
// A pillow-soft square rabbit lying on its back: ears at the far edge, four paws up, a bobble tail at the front.

const h25Poppy = (kind) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * 0.955 + Z * 0.296, n = Z * 0.955 - y * 0.296, cat = kind > 1;
  begin();
  add(smax(box(x, v, n - 0.02, 0.96, 0.98, 0.5, 0.44), -z, 0.05), 0);
  melt(smax(box(x, y, z - 0.35, 0.95, 0.95, 0.5, 0.36), -z, 0.05), 0.1, 0);
  // Ears, hollow towards the front.
  const ev = (v - 0.7) * 0.92 + (n - 0.46) * 0.392, ed = (n - 0.46) * 0.92 - (v - 0.7) * 0.392, eu = ax - 0.5 - 0.16 * ev;
  const e = disc(eu, ev - 0.2, 0.2 - 0.09 * ev, 0.36);
  if (e < 0.4) { melt(smax(e, abs(ed) - 0.085, 0.09), 0.05, 1); carve(max(e + 0.06, 0.06 - ed), 0.03, 2); }
  melt(ball(x, v + 1.0, n - 0.14, 0.13), 0.04, 3);
  if (n < 0.1) return dist();
  const eye = disc(ax - 0.42, v - 0.1, 0.1, 0.12);
  if (cat && dist() < 0.05) {
    if (kind === 4) { // Calico: a dark blaze down the forehead and mustard patches along both sides.
      paint(poly(x, v, [-0.3, 1.3, -0.2, 0.4, -0.15, 0.04, 0.15, 0.04, 0.2, 0.4, 0.3, 1.3]), 9);
      paint(min(disc(ax - 0.97, v - 0.45, 0.14, 0.24), disc(ax - 0.98, v - 0.02, 0.12, 0.17), disc(ax - 0.97, v + 0.42, 0.13, 0.2)), 11);
    }
    const wy = v + 0.09 - (ax - 0.5) * 0.12;
    if (abs(ax - 0.52) < 0.2) paint(min(line(ax, v, 0.36, -0.08, 0.68, -0.02, 0.028), line(ax, v, 0.36, -0.2, 0.68, -0.2, 0.028)), 5);
  }
  if (cat) {
    // White tummy; the small hands hold it from above.
    raise(disc(x, v + 0.66, 0.36, 0.27), 0.05, 10, 0.05);
    if (kind === 3 && dist() < 0.05) paint(min(...[[-0.13, -0.56], [0.13, -0.56], [-0.22, -0.7], [0, -0.72], [0.22, -0.7]].map(([p, q]) => max(disc(x - p, v - q, 0.075, 0.07), -disc(x - p, v - q + 0.06, 0.05, 0.045)))), 5);
    if (kind === 2) {
      raise(max(abs(v + 0.27 - 0.25 * ax * ax) - 0.05, ax - 0.3), 0.07, 11);
      add(ball(x, v + 0.42, n - 0.56, 0.1), 9); paint(max(line(x, v, 0, -0.42, 0, -0.5, 0.02), 0.56 - n), 5);
    }
  }
  // Muzzle and nose.
  add(egg(ax - 0.11, v + 0.06, n - 0.5, 0.17, 0.145, 0.1), 6);
  melt(egg(x, v, n - 0.51, 0.17, 0.1, 0.09), 0.06, 6);
  add(egg(x, v - 0.06, n - 0.59, 0.08, 0.05, 0.045), 7);
  // Eyes.
  add(smax(eye, n - 0.58, 0.05), 4);
  if (material() === 4) {
    if (kind === 0) paint(min(disc(ax - 0.42 + 0.03 * sign(x), v - 0.15, 0.042, 0.045), disc(ax - 0.42 - 0.04 * sign(x), v - 0.05, 0.026, 0.028)), 8);
    if (kind === 1) paint(hypot(ax - 0.42, v - 0.1) * (1 + 0.8 * abs(sin(2 * atan2(v - 0.1, ax - 0.42)))) - 0.068, 8);
    if (kind === 2) { paint(disc(ax - 0.42, v - 0.1, 0.062, 0.072), 5); paint(disc(ax - 0.42, v - 0.12, 0.025, 0.025), 8); }
    if (kind === 3) paint(disc(ax - 0.42, v - 0.1, 0.055, 0.07), 5);
    if (kind === 4) paint(disc(ax - 0.42, v - 0.1, 0.035, 0.11), 5);
  }
  // Hands and feet, the feet with four pads each.
  add(limb(ax, v, n, 0.31, -0.29, 0.52, 0.2, cat ? -0.42 : -0.38, 0.52, cat ? 0.055 : 0.08, 0.09), 12);
  raise(line(ax, v, 0.7, -0.46, 0.56, -0.8, 0.15), 0.07, 13, 0.06);
  if (dist() < 0.05 && material() === 13) paint(min(disc(ax - 0.685, v + 0.5, 0.075, 0.055), ball(ax - 0.6, v + 0.43, 0, 0.036), ball(ax - 0.67, v + 0.385, 0, 0.036), ball(ax - 0.755, v + 0.4, 0, 0.036)), 14);
  return dist();
};
model('a6f884a7', 'Bowbie', 'Poppy', 'body ear inner tail eye pupil muzzle nose glint blaze belly patch hand foot bean', {
  ear: 'body', inner: 'ear', tail: 'body', pupil: 'eye', nose: 'eye', hand: 'muzzle', foot: 'muzzle', bean: 'nose', blaze: 'pupil', belly: 'muzzle', patch: 'body',
}, h25Poppy(0), { step: 0.8, defaults: { eye: '#17151a', glint: '#f4f2f0' }, shapes: {
  // Star-shaped lights in the eyes.
  star: { map: h25Poppy(1), step: 0.8, of: (name, at) => at === 5 },
  // Blue robot-cat suit: collar and bell, whiskers, white tummy.
  bell: { map: h25Poppy(2), step: 0.8, of: (name, at) => at === 1 },
  // Forest-spirit suit: whiskers and chevrons on a pale tummy.
  spirit: { map: h25Poppy(3), step: 0.8, of: (name, at) => at === 2 },
  // Calico cat.
  calico: { map: h25Poppy(4), step: 0.8, of: (name, at) => at === 3 },
} });

/** Distance to pen strokes, each [half the width, x, y, x, y, …]. */
const h26Pen = (u, v, strokes) => {
  let d = 9;
  for (const p of strokes) for (let i = 1; i < p.length - 2; i += 2) d = min(d, line(u, v, p[i], p[i + 1], p[i + 2], p[i + 3], p[0]));
  return d;
};

/** A plain key with a picture of (across, up) painted on it: low, tall, and one with a wide soft top. */
const h26Key = (top, soft, h) => (draw) => (x, y, z) => {
  begin();
  add(cap(x, y, z, top, soft, 0.05, h), 0);
  if (draw && dist() < 0.05) { onKey(x, y, z, top, h); draw(across(), along(), face()); }
  return dist();
};
const h26Low = h26Key(0.74, 0.06, 1), h26Tall = h26Key(0.7, 0.16, 1.14), h26Wide = h26Key(0.76, 0.1, 1.08);

// --- Amano Studio: Blanks -----------------------------------------------------------------------------
// Plain keys that carry a picture on top, for MX and for Topre switches. The portraits of film actors are left off.

// White key, black down the left side with a ragged border.
const h26Halves = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0.05, 1), 0);
  if (dist() < 0.05) paint(x + 0.16 + 0.1 * y + 0.09 * (noise(y * 5, z * 5, 1, 7) - 0.5), 1);
  return dist();
};

// Neapolitan ice cream: chocolate down one side, strawberry down the other, two cherries and sprinkles.
const h26Helado = (u, v, f) => {
  if (f) return;
  paint(-1, 2);
  paint(poly(u, v, [0.7, 0.7, 0.7, -0.7, 0.3, -0.7, 0.48, -0.31, 0.44, 0.3, 0.3, 0.7]), 5);
  paint(poly(u, v, [-0.7, 0.7, -0.42, 0.7, -0.52, 0.47, -0.55, 0.26, -0.44, 0.05, -0.5, -0.2, -0.52, -0.42, -0.34, -0.7, -0.7, -0.7]), 6);
  paint(h26Pen(u, v, [[0.035, -0.33, 0.56, -0.1, 0.5], [0.035, -0.22, -0.06, -0.27, -0.24]]), 6);
  paint(h26Pen(u, v, [[0.035, -0.06, -0.14, 0.18, -0.2], [0.035, 0.06, -0.33, 0.09, -0.5], [0.035, -0.38, 0.06, -0.48, -0.1]]), 7);
  paint(h26Pen(u, v, [[0.032, -0.05, 0.2, 0.08, 0.46, 0.5, 0.52], [0.032, 0.36, 0.1, 0.34, 0.34, 0.5, 0.52]]), 4);
  paint(disc(u + 0.07, v - 0.16, 0.18), 4);
  paint(disc(u - 0.37, v - 0.03, 0.17), 4);
  paint(min(disc(u + 0.12, v - 0.22, 0.045, 0.06), disc(u - 0.32, v - 0.09, 0.045, 0.06)), 5);
};

// The bearded one who points, and his friend with the glasses: line drawings in black pen.
const h26Pointer = [
  [0.028, -0.26, 0.32, -0.23, 0.45, -0.13, 0.51, 0.05, 0.54, 0.24, 0.53, 0.38, 0.45, 0.44, 0.32, 0.5, 0.15, 0.53, -0.01, 0.51, -0.18, 0.43, -0.34, 0.32, -0.43, 0.17, -0.47, 0.03, -0.4, -0.01, -0.32,
    -0.03, -0.21, -0.17, -0.1, -0.24, -0.04, -0.26, 0.1, -0.28, 0.21, -0.26, 0.32],
  [0.022, -0.12, 0.32, 0.02, 0.38, 0.27, 0.43], [0.02, -0.15, 0.2, -0.01, 0.22], [0.02, 0.22, 0.22, 0.39, 0.22],
  [0.026, 0.05, 0.1, 0.06, -0.08, 0.16, -0.07, 0.19, 0.04],
  [0.028, -0.26, -0.05, -0.49, -0.04, -0.58, -0.01, -0.52, -0.11, -0.54, -0.19, -0.41, -0.22, -0.23, -0.37, -0.12, -0.54, -0.09, -0.68], [0.024, 0.53, -0.15, 0.66, -0.23],
];
const h26Glasses = [
  [0.028, -0.6, 0.26, -0.54, 0.42, -0.42, 0.55, -0.22, 0.61, -0.06, 0.6, 0.12, 0.52, 0.25, 0.37, 0.32, 0.23, 0.3, 0.05, 0.31, -0.1, 0.21, -0.25, 0.25, -0.41, 0.35, -0.6],
  [0.022, -0.38, 0.44, -0.17, 0.5, 0.04, 0.42],
  [0.03, -0.63, 0.24, -0.24, 0.25, -0.26, 0.06, -0.38, 0.03, -0.58, 0.02], [0.03, -0.24, 0.25, -0.08, 0.25, 0.22, 0.26, 0.25, 0.12, 0.15, 0.03, -0.06, 0.03, -0.08, 0.25],
  [0.026, -0.2, 0.2, -0.26, -0.09, -0.04, -0.08, -0.05, 0.02],
  [0.026, -0.6, -0.39, -0.49, -0.52, -0.36, -0.6, -0.19, -0.63, -0.04, -0.61, 0.13, -0.55], [0.02, -0.56, -0.29, -0.46, -0.35],
];

// A sentence written by hand in four rows that run up the left side, over the top and down the right.
const h26Glyphs = {
  T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]], h: [[0, 1, 0, 0], [0, 0.5, 0.5, 0.6, 0.9, 0.4, 0.9, 0]], e: [[0.05, 0.32, 0.9, 0.4, 0.6, 0.66, 0.15, 0.55, 0.05, 0.2, 0.4, 0, 0.9, 0.08]],
  F: [[0.1, 0, 0.1, 1, 1, 1], [0.1, 0.55, 0.75, 0.55]], i: [[0.5, 0, 0.5, 0.6], [0.5, 0.88, 0.5, 0.92]], t: [[0.5, 1, 0.5, 0], [0.05, 0.62, 0.95, 0.66]],
  n: [[0.1, 0.6, 0.1, 0], [0.1, 0.42, 0.55, 0.62, 0.9, 0.42, 0.9, 0]], s: [[0.9, 0.6, 0.25, 0.55, 0.8, 0.22, 0.1, 0]], G: [[1, 0.9, 0.45, 1, 0, 0.5, 0.4, 0, 1, 0.1, 1, 0.45, 0.55, 0.45]],
  r: [[0.15, 0.6, 0.15, 0], [0.15, 0.4, 0.5, 0.6, 0.95, 0.52]], a: [[0.9, 0.5, 0.4, 0.62, 0.05, 0.3, 0.4, 0, 0.9, 0.18], [0.9, 0.6, 0.9, 0]],
  m: [[0, 0.6, 0, 0], [0, 0.45, 0.3, 0.6, 0.5, 0.4, 0.5, 0], [0.5, 0.4, 0.8, 0.6, 1, 0.4, 1, 0]], P: [[0.1, 0, 0.1, 1, 0.85, 0.9, 0.8, 0.55, 0.1, 0.48]], c: [[0.9, 0.55, 0.4, 0.62, 0.05, 0.3, 0.4, 0, 0.9, 0.05]],
  u: [[0.05, 0.6, 0.1, 0.1, 0.5, 0, 0.9, 0.15], [0.9, 0.6, 0.9, 0]], l: [[0.5, 1, 0.5, 0]], g: [[0.9, 0.5, 0.4, 0.62, 0.05, 0.3, 0.4, 0, 0.9, 0.18], [0.9, 0.6, 0.85, -0.32, 0.15, -0.3]],
  y: [[0.05, 0.6, 0.5, 0.1], [0.95, 0.6, 0.2, -0.35]], p: [[0.1, 0.6, 0.1, -0.35], [0.1, 0.5, 0.6, 0.62, 0.9, 0.3, 0.5, 0, 0.1, 0.1]], o: [[0.5, 0.62, 0.05, 0.3, 0.5, 0, 0.95, 0.3, 0.5, 0.62]],
};
const h26Rows = [['TheFitnessGram', -1.14, 0.3], ['Pacer Test is a', -1.34, 0], ['multistage aero', -1.42, -0.3], ['capacity test  ', -1.26, -0.59]];
const h26Text = (u, v, f) => {
  if (f === 1 || f === 3) return;
  const s = f ? (f === 2 ? -0.64 - v : 0.64 + v) : u, w = f ? (f === 2 ? -u : u) : v;
  for (const [text, from, base] of h26Rows) {
    if (w < base - 0.09 || w > base + 0.25) continue;
    const i = floor((s - from) / 0.165), glyph = h26Glyphs[text[i]];
    if (glyph) for (const g of glyph) for (let k = 0; k < g.length - 2; k += 2) paint(line((s - from) / 0.165 - i, (w - base) / 0.165, g[k] * 0.72 + 0.14, g[k + 1] * 1.3, g[k + 2] * 0.72 + 0.14, g[k + 3] * 1.3, 0.13), 3);
  }
};

// KEY over CON in fat blocks on a slate square, with a cable that runs round the corner to its plug.
const h26Block = (u, v, x, y) => rect(u - x, v - y, 0.15, 0.21, 0.02);
const h26Keycon = (u0, v0, f) => {
  const u = u0 / 0.88, v = (v0 - 0.02) / 0.88;
  if (f || max(abs(u), abs(v)) > 0.6) return;
  paint(rect(u, v, 0.58, 0.58, 0.08), 2);
  const a = v - 0.27, b = v + 0.2;
  let k = max(h26Block(u, a, -0.35, 0), -rect(u + 0.33, abs(a) - 0.18, 0.03, 0.09), -rect(u + 0.2, a, 0.05, 0.035));
  k = min(k, max(h26Block(u, a, 0.01, 0), -rect(u - 0.13, a - 0.075, 0.09, 0.025), -rect(u - 0.13, a + 0.075, 0.09, 0.025)));
  k = min(k, max(h26Block(u, a, 0.37, 0), -rect(u - 0.37, a - 0.17, 0.035, 0.1), -rect(abs(u - 0.37) - 0.15, a + 0.14, 0.06, 0.1)));
  paint(k, 4);
  k = max(h26Block(u, b, -0.35, 0), -rect(u + 0.25, b, 0.09, 0.045));
  k = min(k, max(h26Block(u, b, 0.01, 0), -rect(u - 0.01, b, 0.035, 0.1)));
  k = min(k, max(h26Block(u, b, 0.37, 0), -rect(u - 0.35, b + 0.14, 0.035, 0.1), -rect(u - 0.41, b - 0.17, 0.03, 0.07)));
  paint(k, 5);
  paint(h26Pen(u, v, [[0.02, 0.53, 0.2, 0.53, -0.49, -0.3, -0.49]]), 6);
  paint(rect(u + 0.36, v + 0.49, 0.08, 0.035), 4);
  paint(rect(u + 0.47, v + 0.49, 0.025, 0.02), 5);
};

model('614008d5', 'Amano Studio', 'Blanks', 'body left pic ink one two line dash', { left: 'body', pic: 'body', one: 'body', two: 'body', line: 'ink', dash: 'one' }, h26Low(), {
  step: 0.8, defaults: { ink: '#1c1b1f' },
  shapes: {
    topre: { map: h26Tall(), step: 0.8, of: (name, at) => at === 1 },
    halves: { map: h26Halves, step: 0.8, of: (name, at) => at === 2 },
    helado: { map: h26Low(h26Helado), step: 0.8, of: (name, at) => at === 3 },
    pointer: {
      map: h26Tall((p, q, f) => { const u = p / 0.9, v = (q + 0.02) / 0.9; if (!f) paint(min(h26Pen(u, v, h26Pointer), disc(u + 0.07, v - 0.1, 0.075, 0.045), disc(u - 0.31, v - 0.1, 0.085, 0.045), disc(u - 0.18, v + 0.25, 0.12, 0.085)), 3); }),
      step: 0.8, of: (name, at) => at === 4,
    },
    glasses: {
      map: h26Low((p, q, f) => {
        const u = (p - 0.08) / 0.9, v = q / 0.9;
        if (!f) paint(min(h26Pen(u, v, h26Glasses), disc(u + 0.44, v - 0.14, 0.07, 0.045), disc(u - 0.07, v - 0.15, 0.08, 0.045), disc(u + 0.15, v + 0.34, 0.07), abs(disc(u + 0.15, v + 0.35, 0.16, 0.15)) - 0.022), 3);
      }),
      step: 0.8, of: (name, at) => at === 5,
    },
    text: { map: h26Low(h26Text), step: 0.8, of: (name, at) => at === 6 },
    keycon: { map: h26Low(h26Keycon), step: 0.8, of: (name, at) => at === 7 },
    keycontall: { map: h26Tall(h26Keycon), step: 0.8, of: (name, at) => at === 8 },
  },
});

// --- Amano Studio: Commissions ------------------------------------------------------------------------
// Keynu, the HHKB dog: round ears, a snub muzzle in deep folds of cheek, a crooked smile and the tongue out.

const h26Keynu = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.22, 0, 0.92), 0);
  if (z < 0.4) return dist();
  melt(egg(x, y - 0.02, z - 0.74, 0.88, 0.88, 0.46), 0.1, 0);
  // Ears that grow out of the back corners, with a dent in front.
  melt(egg(ax - 0.62, y - 0.6, z - 1.08, 0.27, 0.19, 0.31), 0.12, 0);
  carve(egg(ax - 0.61, y - 0.42, z - 1.2, 0.11, 0.1, 0.13), 0.05, 0);
  if (dist() > 0.4) return dist();
  // A fold round each cheek and one under the chin.
  if (y < 0.4) carve(hypot(hypot(x, y - 0.06) - 0.68, z - 1.04 + 0.14 * (y + 0.6)) - 0.04, 0.06, 0);
  melt(egg(x, y + 0.1, z - 1.14, 0.42, 0.32, 0.2), 0.05, 0);
  carve(hypot(h26Pen(x, y, [[0, -0.38, -0.12, -0.24, -0.3, 0.02, -0.37, 0.3, -0.28, 0.4, -0.1]]), z - 1.2) - 0.05, 0.03, 2);
  add(egg(x - 0.2, y + 0.44, z - 1.17, 0.14, 0.2, 0.09), 7);
  add(egg(x, y, z - 1.35, 0.12, 0.1, 0.08), 6);
  add(egg(ax - 0.31, y - 0.27, z - 1.17, 0.1, 0.1, 0.07), 5);
  if (z > 1.1) sink(abs(hypot(ax - 0.12, y - 0.47) - 0.07) - 0.018, 0.03, 0);
  return dist();
};

// Labubu: a wooden top with a pen drawing of big eyes and a grin full of teeth.
const h26Labubu = (u0, v, f) => {
  if (f) return;
  const u = u0, au = abs(u);
  paint(-1, 1);
  paint(disc(au - 0.48, v - 0.13, 0.07), 4);
  // The grin: a curve with a row of pointed teeth under it.
  const g = 0.9 * u * u - 0.42, saw = abs(((u * 7.2 + 20) % 1) - 0.5) * 2;
  if (au < 0.46) { paint(max(v - g - 0.02, g - 0.02 - 0.14 * (1 - saw) - v), 2); paint(max(v - g + 0.02, g + 0.03 - 0.12 * (1 - saw) - v), 3); }
  paint(line(au, v, 0.46, -0.23, 0.52, -0.08, 0.024), 2);
  const e = disc(au - 0.25, v - 0.14, 0.13, 0.23);
  paint(e, 2);
  paint(disc(au - 0.25, v - 0.22, 0.085, 0.1), 3);
  paint(disc(au - 0.25, v - 0.19, 0.05, 0.08), 2);
  paint(disc(au - 0.25, v - 0.05, 0.05, 0.05), 3);
  paint(disc(u, v, 0.05, 0.06), 2);
  paint(h26Pen(u, v, [[0.022, -0.26, 0.58, -0.12, 0.5, 0, 0.58, 0.12, 0.5, 0.26, 0.58]]), 2);
};

// The Esc key of the 2024 set: a white-faced figure in red, inked in quick strokes over a cream key.
const h26Ink = (u, v, f) => {
  if (f === 1) { if (v < 0.2) paint(min(rect(u + 0.42, v - 0.04, 0.045, 0.09), rect(u + 0.27, v - 0.05, 0.045, 0.09), rect(u + 0.12, v - 0.06, 0.045, 0.09)), 2); return; }
  if (f) return;
  paint(-1, 1);
  paint(disc(u + 0.36, v - 0.35, 0.17, 0.13), 8);
  paint(poly(u, v, [0.02, -0.46, 0.4, -0.52, 0.56, -0.62, 0.0, -0.62]), 8);
  paint(poly(u, v, [-0.13, 0.23, 0.08, 0.28, 0.13, 0.05, 0.06, -0.22, -0.22, -0.26, -0.18, 0.01]), 4);
  paint(disc(u - 0.31, v + 0.05, 0.13, 0.15), 4);
  paint(h26Pen(u, v, [[0.028, -0.1, 0.38, -0.2, 0.12, -0.26, -0.16, -0.07, -0.42, 0.25, -0.56], [0.026, 0.12, -0.02, 0.19, -0.26, 0.38, -0.38], [0.026, 0.38, 0.16, 0.47, -0.12, 0.36, -0.3], [0.022, -0.06, 0.06, -0.08, -0.28],
    [0.022, -0.5, 0.26, -0.36, 0.22, -0.22, 0.28]]), 2);
  paint(disc(u - 0.14, v - 0.36, 0.23, 0.23), 2);
  paint(disc(u - 0.14, v - 0.35, 0.18, 0.18), 3);
  paint(min(disc(u - 0.06, v - 0.41, 0.045), disc(u - 0.23, v - 0.3, 0.045), disc(u - 0.18, v - 0.56, 0.1, 0.05)), 2);
};

model('12c7b1c4', 'Amano Studio', 'Commissions', 'body top ink white red eye nose tongue puff', { top: 'body', white: 'body', red: 'body', eye: 'body', nose: 'body', tongue: 'body', puff: 'red' }, h26Keynu, {
  step: 0.7, defaults: { ink: '#2a2024' },
  shapes: {
    labubu: { map: h26Tall(h26Labubu), step: 0.8, of: (name, at) => at === 0 },
    ink: { map: h26Tall(h26Ink), step: 0.8, of: (name, at) => at === 1 },
  },
});

/** A little smaller, so nothing leaves the picture when it turns. */
const h26Fit = (f, k = 0.96) => (x, y, z) => f(x / k, y / k, z / k) * k;

// --- Amano Studio: Gesture ----------------------------------------------------------------------------
// A hand that has crept up the corner of a plain key: the wrist at the foot, five fingers spread over the top.

const h26Hand = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0, 0.98), 0);
  const p = (x + y) * 0.707 + 0.8, q = (x - y) * 0.707;
  if (max(abs(p - 0.7) - 1.2, abs(q) - 1.1) > 0.3) return dist();
  // Wrist and a broad flat palm.
  melt(tube(x, y, z, [-1.0, -1.0, 0.02, 0.14, -0.96, -0.96, 0.34, 0.15, -0.8, -0.8, 0.8, 0.2]), 0.05, 1);
  melt(egg(p - 0.16, q, z - 1.08 - 0.14 * p, 0.46, 0.4, 0.21), 0.12, 1);
  // Four long fingers, bent at the knuckles, and the thumb along the front edge.
  let d = tube(x, y, z, [-0.68, -0.52, 1.08, 0.16, -0.8, -0.12, 1.22, 0.16, -0.78, 0.16, 1.16, 0.12, -0.86, 0.38, 1.26, 0.09]);
  d = min(d, tube(x, y, z, [-0.56, -0.44, 1.14, 0.17, -0.44, 0.06, 1.3, 0.18, -0.3, 0.42, 1.28, 0.14, -0.22, 0.8, 1.44, 0.1]));
  d = min(d, tube(x, y, z, [-0.46, -0.48, 1.14, 0.17, -0.06, 0.04, 1.3, 0.18, 0.24, 0.24, 1.26, 0.14, 0.44, 0.56, 1.42, 0.1]));
  d = min(d, tube(x, y, z, [-0.46, -0.6, 1.12, 0.17, 0.08, -0.28, 1.26, 0.17, 0.42, -0.18, 1.2, 0.13, 0.76, 0.02, 1.32, 0.1]));
  d = min(d, tube(x, y, z, [-0.62, -0.76, 0.96, 0.17, -0.1, -0.78, 1.04, 0.17, 0.3, -0.72, 1.06, 0.14, 0.72, -0.6, 1.16, 0.1]));
  melt(d, 0.09, 1);
  return dist();
};

// The same idea on a blue key with a cat's face: the fingers hold the corner and leave the top free.
const h26NubCat = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0.02, 1.02), 0);
  if (dist() < 0.04) {
    onKey(x, y, z, 0.74, 1.02);
    if (!face()) {
      const u = across() - 0.03, v = along();
      paint(h26Pen(abs(u), v, [[0.026, 0.5, 0.24, 0.44, 0.52, 0.2, 0.38]]), 2);
      paint(disc(abs(u) - 0.33, v - 0.1, 0.055), 2);
      paint(line(abs(u), v, 0, 0.04, 0.09, 0.09, 0.022), 2);
      paint(line(abs(u), v, 0, 0.04, 0.08, -0.01, 0.022), 2);
    }
  }
  if (x > 0.5 || y > 0.6) return dist();
  melt(tube(x, y, z, [-0.98, -0.98, 0.04, 0.14, -0.94, -0.94, 0.4, 0.17, -0.84, -0.86, 0.72, 0.18]), 0.05, 1);
  melt(tube(x, y, z, [-0.88, -0.8, 0.72, 0.15, -0.9, -0.3, 0.92, 0.14, -0.86, 0.22, 1.02, 0.12]), 0.04, 1);
  melt(tube(x, y, z, [-0.84, -0.84, 0.76, 0.15, -0.66, -0.6, 1.08, 0.14, -0.44, -0.28, 1.12, 0.11]), 0.04, 1);
  melt(tube(x, y, z, [-0.8, -0.88, 0.7, 0.15, -0.3, -0.92, 0.8, 0.13, 0.26, -0.86, 0.82, 0.11]), 0.04, 1);
  return dist();
};

model('4612ae44', 'Amano Studio', 'Gesture', 'body hand ink', { hand: 'body' }, h26Fit(h26Hand, 0.92), {
  step: 0.7, defaults: { ink: '#22262e' }, shapes: { nubcat: { map: h26Fit(h26NubCat, 0.93), step: 0.7, of: (name, at) => at === 0 } },
});

// --- Amano Studio: Naughty Dawg -----------------------------------------------------------------------
// A hound's head laid over the key: two bumps on the brow, folded ears, hollow eyes, heavy lips over a wide-open mouth.

model('1537364c', 'Amano Studio', 'Naughty Dawg', 'body head eye snout jaw mouth nose', { head: 'body', eye: 'body', snout: 'head', jaw: 'head', mouth: 'eye', nose: 'snout' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.84, 0.1, 1.2, 0.32, 0.08), 0);
  if (n < -0.05) return dist();
  // Skull, brow bumps and the ears folded down at the sides.
  melt(egg(x, v - 0.28, n - 0.2, 0.76, 0.6, 0.44), 0.04, 1);
  melt(egg(ax - 0.21, v - 0.76, n - 0.38, 0.23, 0.17, 0.2), 0.06, 1);
  melt(tube(ax, v, n, [0.5, 0.66, 0.36, 0.14, 0.82, 0.44, 0.36, 0.17, 0.95, 0.12, 0.32, 0.17, 0.84, -0.12, 0.34, 0.14]), 0.05, 1);
  carve(tube(ax, v, n, [0.56, 0.44, 0.6, 0.05, 0.74, 0.16, 0.56, 0.06]), 0.05, 1);
  // Eyes, tall and slanting towards each other.
  const e = ax - 0.25 - 0.18 * (0.3 - v);
  carve(egg(e, v - 0.36, n - 0.7, 0.17, 0.23, 0.17), 0.04, 1);
  add(egg(e, v - 0.36, n - 0.52, 0.155, 0.21, 0.13), 2);
  // The chin, creased and as heavy as the head; the gap of the mouth; the broad lip that hangs over it.
  add(egg(x, v + 0.5, n - 0.3, 0.52, 0.3, 0.3), 5);
  const f = every(x, 5, 0.2);
  add(smax(egg(x, v + 0.82, n - 0.26, 0.58, 0.32, 0.4), 0.05 - hypot(abs(f) - 0.1, n - 0.66 + 0.3 * x * x), 0.05), 4);
  melt(limb(x, v, n, 0, 0.3, 0.52, 0, 0.0, 0.7, 0.16, 0.2), 0.12, 1);
  add(smax(egg(x, v + 0.1 + 0.3 * x * x, n - 0.48, 0.64, 0.27, 0.34), -(hypot(x, n - 0.86) - 0.05), 0.05), 3);
  melt(egg(x, v - 0.06, n - 0.62, 0.34, 0.2, 0.22), 0.1, 1);
  add(egg(x, v + 0.02, n - 0.86, 0.15, 0.1, 0.08), 6);
  return dist();
}, { step: 0.6 });

// --- Amano Studio: Misc. Sculpts ----------------------------------------------------------------------
// Flamie: a grinning drop of fire in clay, round-cheeked, on a square key.

const h26Flamie = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.8, 0.05, 0, 0.86), 0);
  if (z < 0.6) return dist();
  const t = max(0, y - 0.35);
  melt(smax(egg(x * (1 + 1.1 * t), y + 0.04 - 0.1 * t, z - 0.84, 0.76, 0.86, 0.36), 0.6 - z, 0.04), 0.04, 1);
  add(egg(ax - 0.12, y - 0.24, z - 1.17, 0.1, 0.17, 0.07), 1);
  add(egg(ax - 0.1, y - 0.21, z - 1.23, 0.05, 0.09, 0.03), 2);
  carve(hypot(h26Pen(ax, y, [[0, 0, -0.46, 0.22, -0.41, 0.4, -0.25, 0.5, -0.02]]), z - 1.14 + 0.2 * x * x + 0.24 * y * y) - 0.045, 0.03, 2);
  carve(hypot(h26Pen(ax, y, [[0, 0.42, 0.02, 0.58, -0.02]]), z - 1.08) - 0.035, 0.03, 2);
  return dist();
};

// Edgar: a face as wide as the key, straight fringe down to the brows, eyes shut to slits, a long nose and a lopsided smile.
const h26Edgar = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.92, 0.3, 0, 0.8), 0);
  if (z < 0.4) return dist();
  melt(smax(rect(x, y - 0.03, 0.84, 0.84, 0.42), z - 1.06 + 0.22 * (x * x + y * y), 0.16), 0.06, 0);
  // The fringe, cut straight across and combed forwards.
  if (y > 0.2) add(smax(smax(rect(x, y - 0.62, 0.84, 0.36, 0.26), z - 1.2 + 0.24 * (x * x + (y - 0.3) * (y - 0.3)), 0.08), 0.32 - y - 0.1 * ax + 0.02 * sin(x * 24), 0.03) + 0.018 * sin(x * 30 + 2 * sin(y * 3)), 1);
  // Lids drooping outwards, heavy cheeks, the nose hanging to one side over the smile.
  carve(egg(ax - 0.44, y - 0.24 + 0.24 * (ax - 0.4), z - 1.06, 0.36, 0.06, 0.12), 0.05, 2);
  melt(egg(ax - 0.44, y - 0.04, z - 0.95, 0.28, 0.13, 0.12), 0.08, 0);
  carve(hypot(h26Pen(x, y, [[0, -0.3, -0.3, 0.04, -0.4, 0.3, -0.36, 0.46, -0.14]]), z - 1.02 + 0.2 * x * x) - 0.055, 0.05, 2);
  melt(limb(x, y, z, -0.04, 0.26, 1.04, 0.1, -0.14, 1.16, 0.1, 0.18), 0.06, 0);
  carve(max(abs(hypot(x, y - 0.12) - 0.9) - 0.02, y + 0.4, 0.66 - z), 0.03, 0);
  return dist();
};

// An early Toppy: a small smiling face deep in a ragged hood of fur, mitts up at both sides.
const h26Toppy = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.05, 0, 0.84), 0);
  if (z < 0.5) return dist();
  const a = atan2(y - 0.08, x), r = hypot(x, y - 0.08) - 0.07 * abs(sin(a * 4.5 + 0.5));
  melt(hypot(r - 0.68, (z - 0.9) * 0.9) - 0.17 + 0.012 * sin(a * 20), 0.05, 0);
  // Face: eyes and smile high up, the cheeks big and round, a beard combed down from them.
  melt(egg(x, y - 0.06, z - 0.84, 0.58, 0.6, 0.36), 0.03, 1);
  carve(hypot(r - 0.56, z - 1.05) - 0.045, 0.04, 2);
  if (y < 0.05) carve(max(hypot(every(x, 5, 0.18), z - 1.12 + 0.25 * x * x + 0.35 * y * y) - 0.03, hypot(x, y) - 0.44), 0.04, 1);
  carve(egg(ax - 0.1, y - 0.4, z - 1.12, 0.05, 0.065, 0.08), 0.03, 2);
  carve(hypot(h26Pen(ax, y, [[0, 0, 0.17, 0.17, 0.2, 0.3, 0.31]]), z - 1.17) - 0.045, 0.03, 2);
  melt(egg(ax - 0.74, y + 0.4, z - 0.88, 0.14, 0.2, 0.14), 0.04, 0);
  carve(egg(x, y + 0.8, z - 0.86, 0.09, 0.09, 0.1), 0.03, 2);
  return dist();
};

// A playing card: a big spade in the middle, an A with a small one in two corners.
const h26Spade = (u, v, k) => min(poly(u / k, v / k, [0, 1, -0.38, 0.42, -0.82, 0.08, 0.82, 0.08, 0.38, 0.42]), hypot(abs(u / k) - 0.43, v / k + 0.12) - 0.44, poly(u / k, v / k, [0, 0.1, -0.1, -0.5, -0.34, -0.95, 0.34, -0.95, 0.1, -0.5])) * k;
const h26Ace = (u0, v0, f) => {
  if (f || abs(u0) > 0.7) return;
  paint(h26Spade(u0 - 0.02, v0 + 0.02, 0.28), 2);
  const s = u0 < 0 ? 1 : -1, u = u0 * s, v = v0 * s;
  paint(h26Spade(u + 0.46, v, 0.15), 2);
  paint(h26Pen(u + 0.42, v - 0.4, [[0.036, -0.17, -0.18, 0, 0.19, 0.17, -0.18], [0.028, -0.1, -0.08, 0.1, -0.08]]), 2);
};

// The inside of a key turned over: a cross-shaped stem, a skyline on the floor, palms and a sports car on the walls.
const h26Skyline = [-0.62, -0.62, -0.62, -0.12, -0.5, -0.12, -0.5, 0.18, -0.45, 0.42, -0.4, 0.18, -0.4, -0.12, -0.34, -0.12, -0.34, -0.36, -0.27, -0.36, -0.27, -0.14, -0.2, -0.08, -0.13, -0.14, -0.13, -0.42,
  0, -0.42, 0, -0.26, 0.14, -0.26, 0.14, -0.3, 0.26, -0.3, 0.26, -0.42, 0.32, -0.42, 0.32, -0.08, 0.38, 0.14, 0.44, -0.08, 0.44, -0.4, 0.5, -0.4, 0.5, -0.12, 0.62, -0.12, 0.62, -0.62];
const h26Palm = (u, v, x, y, k) => {
  const p = (u - x) / k, q = (v - y) / k, a = atan2(q - 0.5, p), r = hypot(p, q - 0.5);
  return min(line(p, q, -0.06, -0.5, 0.02, 0.5, 0.07), r - 0.18 - 0.32 * abs(cos(a * 2.5 + 0.4))) * k * 0.7;
};
const h26Stem = (x, y, z) => {
  const ax = abs(x), ay = abs(y), w = 0.64 + 0.22 * clamp((z - 0.2) / 0.6), o = 0.78 + 0.24 * (z / 0.8);
  begin();
  add(smax(smax(rect(x, y, o, o, 0.12) * 0.96, z - 0.8, 0.05), -z, 0.05), 0);
  carve(max(rect(x, y, w, w, 0.08) * 0.94, 0.2 - z), 0.03, 1);
  add(max(min(rect(x, y, 0.26, 0.085), rect(x, y, 0.085, 0.26)), z - 0.5, 0.15 - z), 3);
  if (dist() < 0.03) {
    if (z > 0.48 && max(ax, ay) < 0.3) paint(min(hypot(x, y), hypot(ax - 0.17, y), hypot(x, ay - 0.17)) - 0.035, 2);
    if (z < 0.24 && max(ax, ay) > 0.1) paint(poly(x, y, h26Skyline), 2);
    if (z > 0.24 && z < 0.76 && max(ax, ay) < w + 0.03) {
      if (ax > ay) paint(min(h26Palm(y, z, 0.32, 0.4, 0.46), h26Palm(y, z, -0.3, 0.38, 0.5)), 2);
      else if (y > 0) paint(min(abs(poly(x, z, [-0.36, 0.38, -0.38, 0.5, -0.2, 0.54, -0.1, 0.66, 0.14, 0.66, 0.24, 0.54, 0.38, 0.5, 0.38, 0.38])) - 0.02, disc(ax - 0.22, z - 0.38, 0.075)), 2);
      else paint(abs(every(z - 0.5, 5, 0.12)) - 0.015, 2);
    }
  }
  return dist();
};

model('aa8702d2', 'Amano Studio', 'Misc. Sculpts', 'body face ink stem', { face: 'body', ink: 'body', stem: 'body' }, h26Flamie, {
  step: 0.7,
  shapes: {
    edgar: { map: h26Edgar, step: 0.6, of: (name, at) => at === 1 },
    toppy: { map: h26Toppy, step: 0.6, of: (name, at) => at === 2 },
    ace: { map: h26Wide(h26Ace), step: 0.8, of: (name, at) => at === 3 },
    stem: { map: h26Stem, step: 0.7, of: (name, at) => at === 4 },
  },
});

// --- Amano Studio: Collaborations ---------------------------------------------------------------------
// The S everybody drew on their school books, standing up from the top of a tall key.

const h26S = [0, 0.5, 0.18, 0.34, 0.18, 0.1, 0.12, 0, 0.18, -0.1, 0.18, -0.34, 0, -0.5, -0.18, -0.34, -0.18, -0.1, -0.12, 0, -0.18, 0.1, -0.18, 0.34];
model('73b4f555', 'Amano Studio', 'Collaborations', 'body logo', { logo: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.1, 0.06, 1.1), 0);
  if (z > 0.95 && dist() < 0.2) {
    const u = x, v = y - 0.06, b = dist();
    const slots = min(line(u, v, 0, 0.17, 0, 0.29, 0.045), line(u, v, 0, -0.17, 0, -0.29, 0.045), line(u, v, -0.2, 0.09, -0.02, -0.03, 0.022), line(u, v, 0.2, -0.09, 0.02, 0.03, 0.022));
    add(smax(max(poly(u, v, h26S), -slots), b - 0.1, 0.03), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Clack Factory: Misc / Markings -------------------------------------------------------------------
// The marks the maker leaves on the sides of his skulls. The key is turned round, so that its marked back faces the typist.

const h26Skull = lend('k3b9cdc41');
const h26Turned = (mark) => (x, y, z) => {
  const d = h26Skull(-x, -y, z);
  if (d > 0.3) return d;
  if (y < -0.5 && z < 0.96 && dist() < 0.06 && abs(x) < 0.95) mark(x, z);
  return dist();
};
const h26Dots = (...at) => h26Turned((x, z) => { for (const [a, b] of at) paint(hypot(x - a, z - b) - 0.075, 4); });

// A drilled hole for a second, beside the round CF stamp.
const h26Second = h26Turned((x, z) => {
  carve(hypot(x + 0.56, z - 0.42) - 0.1, 0.02, 4);
  const u = x - 0.1, v = z - 0.46, r = hypot(u, v);
  sink(r - 0.28, 0.03, 5);
  if (r < 0.25) paint(h26Pen(u, v, [[0.03, -0.04, 0.12, -0.17, 0.1, -0.17, -0.1, -0.04, -0.12], [0.03, 0.06, -0.14, 0.06, 0.12, 0.18, 0.12], [0.03, 0.06, 0.0, 0.15, 0.0]]), 0);
});

// The mark of 2026: a round dent with a few specks in it.
const h26Specks = (u, v) => min(hypot(u, v), hypot(u + 0.08, v - 0.03), hypot(u + 0.02, v + 0.09), hypot(u - 0.08, v + 0.04), hypot(u - 0.05, v - 0.09), hypot(u + 0.09, v + 0.08), hypot(u + 0.08, v - 0.1)) - 0.024;
const h26New = h26Turned((x, z) => {
  const u = x + 0.02, v = z - 0.36, r = hypot(u, v);
  sink(r - 0.2, 0.04, 5);
  if (r < 0.17) paint(h26Specks(u, v), 4);
});

// Two round marks: the specks high on the left, the initials of the other maker low on the right.
const h26Collab = h26Turned((x, z) => {
  const r = hypot(x + 0.42, z - 0.7), s = hypot(x - 0.18, z - 0.34);
  sink(min(r - 0.2, s - 0.19), 0.03, 5);
  if (r < 0.18) paint(h26Specks(x + 0.42, z - 0.7) - 0.006, 4);
  if (s < 0.17) paint(h26Pen(x - 0.18, z - 0.34, [[0.026, -0.1, 0.11, -0.1, -0.09, 0.02, -0.1], [0.024, 0.02, 0.06, 0.1, 0.1], [0.02, 0.03, -0.01, 0.05, -0.02]]), 4);
});

// A one-off: two holes drilled side by side.
const h26OneOff = h26Turned((x, z) => carve(hypot(abs(x + 0.12) - 0.19, z - 0.22) - 0.085, 0.02, 4));

// The bags the Hallow Rot skulls came in: coarse jute, tied at the neck, with a jack-o'-lantern stamped on the front.
const h26Bag = (x, y, z) => {
  const t = z / 1.3, belly = 0.76 - 0.06 * t - 0.36 * smooth(0.76, 1.06, t) + 0.32 * smooth(1.04, 1.24, t);
  const deep = 0.46 - 0.28 * t * t * (t < 1 ? 1 : 0.9) + 0.14 * smooth(1.04, 1.24, t);
  const a = atan2(y, x), fold = smooth(0.8, 1.05, t) * 0.035 * sin(a * 9);
  begin();
  add(smax(smax((hypot(x / belly, (y - 0.1 * t) / deep) - 1) * min(belly, deep) * 0.8 + fold, z - 1.68 + 0.08 * sin(x * 7), 0.05), 0.02 - z, 0.12), 0);
  if (dist() < 0.05) {
    // Holes between the threads.
    const p = every(x, 21, 0.1), q = every(z - 0.9, 21, 0.1);
    if (max(abs(p), abs(q)) < 0.026) paint(-1, 5);
    if (y < 0 && z < 1.1) {
      const u = x + 0.04, v = z - 0.66, o = disc(u, v, 0.27, 0.36);
      if (max(abs(p), abs(q)) >= 0.026) paint(o, 6);
      paint(h26Pen(u, v, [[0.03, -0.3, -0.24, -0.2, -0.1, -0.1, -0.24, 0, -0.1, 0.1, -0.24, 0.2, -0.1, 0.3, -0.24], [0.028, -0.2, 0.1, 0.18, 0.07]]), 4);
    }
  }
  const n = hypot(x / 0.42, (y - 0.1) / 0.24);
  add(hypot((n - 1) * 0.24, z - 1.36) - 0.055, 7);
  add(tube(x, y, z, [0.34, -0.08, 1.36, 0.05, 0.66, -0.2, 1.3, 0.05, 0.86, -0.22, 1.02, 0.05, 0.78, -0.26, 0.78, 0.05, 0.62, -0.26, 1.0, 0.05, 0.4, -0.14, 1.34, 0.05]), 7);
  return dist();
};

model('50f0a565', 'Clack Factory', 'Misc / Markings', 'body skull eye nose dot stamp paint cord', { skull: 'body', eye: 'body', nose: 'eye', stamp: 'body', dot: 'body', paint: 'dot', cord: 'body' },
  h26Dots([-0.53, 0.58], [-0.66, 0.2], [-0.24, 0.27]), {
    step: 0.7,
    shapes: {
      conduit: { map: h26Dots([-0.72, 0.16], [-0.42, 0.16], [-0.62, 0.48]), step: 0.7, of: (name, at) => at === 1 || at === 2 },
      vent: { map: h26Dots([-0.5, 0.7], [-0.68, 0.33], [-0.34, 0.38]), step: 0.7, of: (name, at) => at === 3 },
      ventlater: { map: h26Dots([-0.22, 0.38], [-0.54, 0.62], [-0.1, 0.64]), step: 0.7, of: (name, at) => at === 4 },
      second: { map: h26Second, step: 0.6, of: (name, at) => at === 5 },
      oneoff: { map: h26OneOff, step: 0.6, of: (name, at) => at === 6 },
      mark: { map: h26New, step: 0.6, of: (name, at) => at === 7 },
      collab: { map: h26Collab, step: 0.6, of: (name, at) => at === 8 },
      bag: { map: h26Bag, step: 0.5, of: (name, at) => at === 9 },
    },
  });

// --- Clackeys: Microsoft Game Pass --------------------------------------------------------------------
// Halo: the helmet of the Master Chief, gold visor under a heavy peak, on a block of dark machinery.

const h26Chief = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.84, 0.05, 0, 0.72), 0);
  if (z < 0.78 && dist() < 0.12) {
    // Machinery: plates of different heights with dark slots between them.
    const s = abs(x) > abs(y) ? y : x, side = abs(x) > abs(y) ? sign(x) * 2 : sign(y), i = floor((s + 0.05) / 0.23), j = floor(z / 0.17 + (i & 1) * 0.5);
    const k = noise(i * 3.1 + side, j * 2.3, side * 4.1, 5);
    swell(0.12 * (k - 0.5));
    if (k < 0.36) paint(-1, 3);
  }
  if (z < 0.4) return dist();
  // Dome, cheek guards and mouthpiece.
  add(egg(x, y - 0.1, z - 0.98, 0.62, 0.66, 0.62), 1);
  melt(egg(ax - 0.42, y + 0.3, z - 0.76, 0.2, 0.36, 0.22), 0.06, 1);
  melt(box(x, y + 0.52, z - 0.7, 0.26, 0.2, 0.16, 0.08), 0.05, 1);
  // Visor: two gold bulges, pinched in the middle, in a dark frame.
  carve(egg(x, y + 0.66, z - 1.12, 0.6, 0.42, 0.28), 0.03, 3);
  add(smin(egg(ax - 0.25, y + 0.42, z - 1.09, 0.3, 0.32, 0.24), egg(x, y + 0.42, z - 1.08, 0.4, 0.26, 0.18), 0.06), 2);
  // The peak, thick and flat, and the ridge along the top.
  melt(smax(rect(x, y + 0.36, 0.56, 0.42, 0.26), abs(z - 1.42 + 0.44 * x * x) - 0.055, 0.04), 0.05, 1);
  melt(smax(rect(x, y - 0.04, 0.13, 0.6, 0.1), z - 1.68 + 0.4 * (y - 0.06) * (y - 0.06), 0.05), 0.03, 1);
  if (y < -0.5 && z < 0.86) carve(max(abs(abs(x) - 0.1) - 0.035, abs(z - 0.7) - 0.09, y + 0.5), 0.02, 3);
  return dist();
};

// Minecraft: a block of grass, all in squares.
const h26Grass = (x, y, z) => {
  begin();
  add(box(x, y, z - 0.76, 0.78, 0.78, 0.76, 0.02), 1);
  if (dist() > 0.04) return dist();
  const g = 0.0975;
  if (z > 1.5) { paint(-1, noise(floor(x / g) * 3.7, floor(y / g) * 3.7, 1, 3) > 0.64 ? 2 : 0); return dist(); }
  const s = abs(x) > abs(y) ? y * sign(x) : -x * sign(y), i = floor(s / g), side = abs(x) > abs(y) ? sign(x) * 2 : sign(y);
  const edge = 1.36 - g * floor(3.4 * noise(i * 2.9, side * 5.1, 2, 9));
  if (z > edge) { paint(-1, 0); return dist(); }
  const k = noise(i * 4.1 + side * 7, floor(z / g) * 4.3, side, 11);
  if (k > 0.76) paint(-1, 3); else if (k < 0.27) paint(-1, 4);
  return dist();
};

// Age of Empires IV: a block of sandstone with IV cut deep into the top, a gate, columns and windows round the sides.
const h26Age = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.05, 0, 1.08), 0);
  if (dist() > 0.12) return dist();
  if (z > 0.94) {
    const u = x, v = y - 0.04;
    const iv = min(rect(u + 0.46, v, 0.085, 0.44), rect(u + 0.46, abs(v) - 0.4, 0.15, 0.06), line(abs(u - 0.26), v, 0.29, 0.38, 0.04, -0.38, 0.085));
    carve(max(abs(iv - 0.05) - 0.045, 0.98 - z), 0.02, 1);
    paint(max(iv, 1.0 - z), 2);
    return dist();
  }
  // u runs to the right on every side, as one looks at it.
  const side = abs(x) > abs(y), u = side ? y * sign(x) : -x * sign(y), b = dist();
  const row = floor(z / 0.13), course = abs(z - (row + 0.5) * 0.13) - 0.05, joint = abs(every(u + (row & 1) * 0.11, 9, 0.22));
  if (side ? x < 0 : y < 0) {
    // Columns, and to the right of them a brick wall; two small windows over both.
    if (u > 0.12) { paint(-1, 1); if (course > 0.006 || joint > 0.1) paint(-1, 3); } else if (z < 0.78) carve(max(abs(every(u + 0.42, 5, 0.17)) - 0.035, abs(z - 0.42) - 0.3, -b - 0.07), 0.03, 3);
    carve(max(min(hypot(u + 0.2, z - 0.84), hypot(u - 0.06, z - 0.84)) - 0.06, -b - 0.1), 0.02, 4);
  } else {
    const d = min(rect(u - 0.25, z - 0.22, 0.17, 0.2), hypot(u - 0.25, z - 0.42) - 0.17);
    carve(max(d, -b - 0.12), 0.02, 4);
    if (d < 0.09 && d > 0) raise(d - 0.08, 0.03, 2);
    else if (course > 0.01) paint(-1, 3);
    if (z > 0.72) carve(max(abs(every(u, 5, 0.3)) - 0.06, abs(z - 0.84) - 0.07, -b - 0.06), 0.02, 3);
  }
  return dist();
};

// Hades: the gorgon maid. A pale green face with big red eyes in a nest of snakes, a white frill and a red rose on top.
const h26Snakes = [
  [-0.84, -0.7, 0.72, 0.15, -0.9, -0.3, 0.92, 0.16, -0.72, 0.0, 1.04, 0.15, -0.88, 0.32, 1.0, 0.13], [-0.4, -0.86, 0.78, 0.13, -0.68, -0.6, 1.02, 0.15, -0.58, -0.26, 1.12, 0.12],
  [-0.62, 0.3, 1.12, 0.15, -0.5, 0.66, 1.12, 0.15, -0.8, 0.78, 0.94, 0.12], [-0.3, 0.5, 1.2, 0.13, -0.16, 0.82, 1.06, 0.14, 0.2, 0.82, 1.02, 0.12],
];
const h26Gorgon = (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.88, 0.14, 0, 0.92), 0);
  if (z < 0.5) return dist();
  let d = 9;
  for (const t of h26Snakes) d = min(d, tube(x, y, z, t), tube(-x, y, z, t));
  add(d, 1);
  if (dist() < 0.02 && material() === 1 && sin((x + y) * 24) * sin((x - y) * 24) > 0.5) paint(-1, 0);
  add(egg(x, y + 0.12, z - 0.92, 0.56, 0.62, 0.36), 2);
  if (z > 1) {
    // Big eyes in rosy lids, white muzzle with a pink nose.
    paint(egg(ax - 0.27, y - 0.04, z - 1.2, 0.21, 0.17, 0.3), 6);
    add(egg(ax - 0.23, y - 0.05, z - 1.2, 0.12, 0.12, 0.07), 3);
    paint(ball(ax - 0.2, y - 0.09, z - 1.27, 0.04), 4);
  }
  melt(egg(x, y + 0.4, z - 1.12, 0.3, 0.23, 0.17), 0.04, 4);
  add(egg(x, y + 0.27, z - 1.28, 0.1, 0.07, 0.05), 6);
  carve(hypot(h26Pen(ax, y, [[0, 0, -0.42, 0.16, -0.46]]), z - 1.27) - 0.025, 0.02, 0);
  // Frill of the maid's cap, and the rose with its rolled petals.
  const r = hypot(x * 0.95, y + 0.14), a = atan2(y + 0.14, x);
  if (y > 0.05) add(smax(hypot(r - 0.7 - 0.04 * sin(a * 14), (z - 1.18) * 0.6) - 0.11, 0.2 - y, 0.05), 4);
  const p = x + 0.08, q = (y - 0.52) * 0.8 - (z - 1.3) * 0.6, o = (z - 1.3) * 0.8 + (y - 0.52) * 0.6;
  if (hypot(p, q) < 0.5) add(egg(p, q, o, 0.25, 0.25, 0.17) + 0.03 * sin(hypot(p, q) * 42 + atan2(q, p)), 5);
  return dist();
};

// Flight Simulator: a jet engine set into a white key, spiral on the spinner, badge on the front.
const h26Engine = (x, y, z) => {
  const r = hypot(x, y);
  begin();
  add(cap(x, y, z, 0.62, 0.14, 0, 1.1), 0);
  melt(smax(r - 0.86 + 0.24 * smooth(0.8, 1.35, z), max(0.74 - z, z - 1.34), 0.12), 0.12, 0);
  carve(smax(r - 0.54, 1.08 - z, 0.05), 0.03, 1);
  add(hypot(r - 0.6, z - 1.32) - 0.065, 2);
  if (r < 0.56 && z > 0.9) {
    // Fan blades, swept, then the cone with its white swirl.
    const a = atan2(y, x) + r * 1.1, n = 18, k = (a * n) / (2 * PI), f = k - floor(k);
    add(max(r - 0.55, z - 1.08 - 0.06 * f), 1);
    if (dist() < 0.02 && f > 0.8) paint(-1, 3);
    add(egg(x, y, z - 1.08, 0.17, 0.17, 0.16), 1);
    if (r < 0.17) paint(coil(x, y, 0, 0.17, 1.2, 0.032, 0.2), 4);
  }
  if (y < -0.6 && z < 0.92) {
    const v = (z - 0.46) * 1.04, d = hypot(x, v) - 0.33;
    raise(d, 0.03, 1);
    if (d < 0) {
      paint(d + 0.035, 5);
      paint(max(d + 0.035, x + 0.03), 6);
      paint(max(h26Pen(x, v, [[0.05, -0.2, -0.26, -0.12, 0.17, 0.0, 0.17], [0.04, -0.17, 0.0, -0.05, 0.0]]), d + 0.035), 7);
      paint(h26Pen(x, v, [[0.045, 0.21, 0.12, 0.13, 0.18, 0.08, 0.06, 0.18, -0.05, 0.13, -0.17, 0.03, -0.14]]), 4);
    }
  }
  return dist();
};

// Back 4 Blood: one of the Ridden. Sinews all over the skull, white eyes, no nose, a snarl of bad teeth.
const h26Ridden = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.24, 1.42, 0.46, 0.16), hypot(x * 0.86, v * 0.72, n * 0.4) - 0.9, 0.16), 0);
  if (dist() > 0.4) return dist();
  // Sinews: ridges that flow back from the face.
  const q = hypot(x * 1.15, v + 0.1), w = sin(atan2(v + 0.1, x) * 21 + 3 * sin(q * 5 + x * 3) + 4 * noise(x * 3, v * 3, n * 2, 4));
  const free = n > 0 ? smooth(0.6, 0.76, q) : 1;
  swell(0.035 * w * free - 0.02 * free);
  if (w < -0.45 && free > 0.4 && dist() < 0.03) paint(-1, 1);
  if (n > 0) {
    // Brows drawn together, cheekbones, eyes that glow, a hole for a nose.
    melt(egg(x, v + 0.08, n - 0.32, 0.62, 0.78, 0.34), 0.06, 0);
    melt(limb(ax, v, n, 0.07, 0.16, 0.68, 0.5, 0.44, 0.5, 0.09, 0.08), 0.06, 0);
    melt(egg(ax - 0.42, v + 0.12, n - 0.5, 0.18, 0.13, 0.15), 0.06, 0);
    const e = v - 0.12 - 0.35 * (ax - 0.25);
    carve(egg(ax - 0.27, e, n - 0.74, 0.2, 0.12, 0.17), 0.04, 1);
    add(egg(ax - 0.27, e, n - 0.6, 0.14, 0.07, 0.07), 2);
    carve(egg(ax - 0.05, v + 0.12, n - 0.7, 0.05, 0.09, 0.12), 0.03, 1);
    if (v > 0.45) carve(max(abs(every(x + 0.05 * sin(v * 9), 5, 0.17)) - 0.012, ax - 0.4), 0.03, 0);
    // The snarl, wider on one side.
    const c = v + 0.46 - 0.12 * x, m = disc(x - 0.05, c, 0.38, 0.17);
    carve(max(m, 0.44 - n), 0.04, 1);
    add(max(m + 0.02, abs(c) - 0.13, abs(n - 0.5) - 0.06, abs(every(x, 8, 0.1)) - 0.04), 3);
    carve(max(abs(c) - 0.025, abs(x - 0.05) - 0.33, 0.48 - n), 0.02, 1);
    carve(max(abs(m - 0.12) - 0.014, 0.5 - n, 0.16 - ax), 0.03, 1);
  }
  return dist();
};

// Skyrim: the helmet of the Dragonborn, nose guard and two dark eyes, ribbed horns at the sides, wrapped in scales.
const h26Dovah = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.8, 0.2, 0, 0.98), 0);
  // The coat of scales, with a thick roll under the chin.
  melt(smax(egg(x, y + 0.42, z - 0.66, 0.88, 0.56, 0.32), y - 0.4, 0.1), 0.12, 0);
  if (dist() < 0.06) {
    const s = abs(x) > abs(y) ? y : x, k = scales(s, z + 0.12 * abs(s), 0.19, 0.15);
    swell(0.05 * k - 0.03);
    if (k < 0.55) paint(-1, 3);
  }
  if (z < 0.5) return dist();
  // Helmet: the crown behind, the raised spectacles with their dark eyes, and the nose guard that ends in a point.
  add(egg(x, y - 0.24, z - 1.12, 0.54, 0.56, 0.54), 1);
  melt(egg(x, v - 0.2, n - 0.28, 0.58, 0.5, 0.42), 0.05, 1);
  if (dist() < 0.4) {
    melt(limb(x, y, z, 0, 0.7, 1.4, 0, 0.0, 1.63, 0.06, 0.07), 0.04, 2);
    if (n > 0.2) {
      const eye = poly(ax, v, [0.08, 0.22, 0.42, 0.32, 0.46, 0.06, 0.32, -0.08, 0.12, -0.04]);
      add(smax(abs(eye - 0.05) - 0.06, n - 0.76 + 0.5 * x * x, 0.04), 2);
      carve(max(eye, 0.42 - n), 0.03, 3);
      melt(smax(poly(ax, v, [0, 0.46, 0.09, 0.3, 0.08, 0, 0.14, -0.2, 0, -0.38]), n - 0.84, 0.05), 0.03, 2);
    }
  }
  // Horns, ribbed, curling down from the temples and forwards.
  const h = tube(ax, y, z, [0.48, 0.2, 1.32, 0.15, 0.74, 0.2, 1.42, 0.14, 0.94, 0.02, 1.32, 0.12, 1.0, -0.22, 1.12, 0.09, 0.94, -0.42, 1.04, 0.05]);
  add(h < 0.1 ? h + 0.016 * sin((y - z * 0.8 - ax) * 30) : h, 2);
  return dist();
};

// The mark of the racing series: a long slanting bar with two short ones hanging from it, a second row and a square.
const h26Mark = [
  [-0.22, 0.4, 0.7, 0.28, 0.56, 0.07, -0.38, 0.16], [0.5, 0.14, 0.58, 0.04, 0.44, -0.2, 0.23, -0.16], [0.24, 0.12, 0.33, 0.09, 0.17, -0.2, -0.02, -0.18],
  [-0.62, 0.11, -0.12, 0.09, -0.24, -0.16, -0.4, -0.13, -0.33, 0.03, -0.6, 0.04], [-0.56, -0.02, -0.3, -0.05, -0.42, -0.32, -0.68, -0.29],
].map((p) => p.map((c) => c * 0.92));

// Forza: a mirror-bright key with facets, glossy black lid, the red mark of the racing series on it.
const h26Forza = (x, y, z) => {
  begin();
  add(smax(cap(x, y, z, 0.72, 0.04, 0, 1.12), (abs(x) + abs(y - 0.03)) * 0.707 - 1.2 + 0.36 * z, 0.03), 0);
  if (dist() > 0.08) return dist();
  if (z > 0.96) {
    const e = smax(rect(x, y - 0.04, 0.72, 0.72, 0.05), (abs(x) + abs(y - 0.03)) * 0.707 - 0.84, 0.03);
    paint(e + 0.06, 1);
    paint(e + 0.06 < 0 ? min(...h26Mark.map((p) => poly(x * 0.9, y * 0.9, p))) : 1, 2);
  } else {
    // Bars of light and dark, as the grille around it is mirrored in the sides.
    const s = abs(x) > abs(y) ? y : x, b = sin(z * 21 + s * 2.4 + 2 * sin(s * 3));
    if (b > 0.45) paint(-1, 3); else if (b < -0.55) paint(-1, 4);
  }
  return dist();
};

model('5c038983', 'Clackeys', 'Microsoft Game Pass', 'body p1 p2 p3 p4 p5 p6 p7', { p1: 'body', p2: 'body', p3: 'body', p4: 'body', p5: 'body', p6: 'body', p7: 'body' }, h26Chief, {
  step: 0.6,
  shapes: {
    grass: { map: h26Grass, step: 0.9, of: (name, at) => at === 1 },
    age: { map: h26Age, step: 0.6, of: (name, at) => at === 2 },
    gorgon: { map: h26Gorgon, step: 0.6, of: (name, at) => at === 3 },
    engine: { map: h26Engine, step: 0.6, of: (name, at) => at === 4 },
    ridden: { map: h26Ridden, step: 0.5, of: (name, at) => at === 5 },
    dovah: { map: h26Dovah, step: 0.5, of: (name, at) => at === 6 },
    forza: { map: h26Forza, step: 0.8, of: (name, at) => at === 7 },
  },
});
