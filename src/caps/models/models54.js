// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models48.js to models57.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, roundEar, paw, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models53.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- IISUDAS STUDIO: BOOM! -----------------------------------------------------------------------------------
// A dog's face splashed onto a puffy cloud of smoke: a round mask with drips all round its edge, square ears,
// a cross for one eye and a ring for the other, a drooping lip and the tongue out.

const boomPuff = (x, y, z) => { const p = (x + y) * 7.4 + 1.2 * sin(z * 6 + x * 2), q = z * 8.4 + (x - y) * 6 + 1.2 * sin((x + y) * 5); return sqrt(abs(sin(p) * sin(q))); };
const boomStar = (u, w, k) => { const a = atan2(w, u); return (hypot(u * 1.1, w * 0.86) - k * (0.62 + 0.42 * abs(cos(a * 3.5 + 0.35)) ** 2 * (0.85 + 0.25 * cos(a * 3 + 1)))) * 0.55; };

model('3cea294', 'IISUDAS STUDIO', 'BOOM!', 'body rim face ear inner star mark lip nose tongue tuft', {
  ear: 'rim', inner: 'mark', lip: 'face', tuft: 'rim', nose: 'star',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.22, 1.36, 0.2, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (dist() < 0.16) swell(0.15 * smooth(0, 0.2, z) * boomPuff(x, y, z) - 0.07);
  if (n > 0) {
    // Ears: flat paddles that widen outwards, with a hollow.
    const p = (ax - 0.76) * 0.6 + (v - 0.74) * 0.8, q = (v - 0.74) * 0.6 - (ax - 0.76) * 0.8, w = abs(q) - 0.19 - 0.14 * p;
    add(smax(max(w, abs(p) - 0.27) * 0.95, abs(n - 0.42) - 0.1, 0.07), 3);
    if (material() === 3 && n > 0.46) carve(max(w + 0.055, abs(p - 0.02) - 0.2, 0.47 - n), 0.02, 4);
    // The mask, domed, on a disc of the second color; round drips stand out from its edge.
    const m = v + 0.06, r = hypot(x, m), a = atan2(m, x), i = round(a * 20 / (2 * PI)), t = a - i * 2 * PI / 20;
    const drip = 0.86 + 0.04 * sin(i * 2.4);
    add(smax(r - 0.86, abs(n - 0.24) - 0.13, 0.05), 1);
    add(smax(egg(x, m, n - 0.2, 0.96, 0.96, 0.42), r - 0.76, 0.05), 2);
    if (r > 0.6) melt(limb(r * cos(t), r * sin(t), n, 0.7, 0, 0.36, drip, 0, 0.33, 0.06, 0.083), 0.04, 2);
    if (r < 0.8) {
      const h = dist();
      sink(boomStar(ax - 0.38, v - 0.17, 0.29), 0.03, 5, 0.015);
      const u = x - 0.38, e = v - 0.17;
      if (x < 0) add(max(min(rect(x + 0.38, e, 0.14, 0.046, 0.01), rect(x + 0.38, e, 0.046, 0.14, 0.01)), h - 0.035), 6);
      else add(max(abs(hypot(u, e * 0.8) - 0.09) - 0.038, h - 0.035), 6);
      // The lip droops over the mouth like a moustache; below it the tongue.
      melt(tube(ax, v, n, [0, -0.16, 0.67, 0.11, 0.2, -0.21, 0.65, 0.095, 0.42, -0.32, 0.54, 0.05]), 0.03, 7);
      melt(tube(ax, v, n, [0, -0.42, 0.6, 0.06, 0.28, -0.39, 0.57, 0.035]), 0.05, 2);
      add(limb(x, v, n, -0.12, -0.28, 0.66, -0.22, -0.47, 0.66, 0.085, 0.095), 9);
      add(egg(x, v + 0.09, n - 0.77, 0.11, 0.07, 0.06), 8);
    }
    // A tuft of hair on the forehead.
    if (v > 0.5) add(tube(x, v, n, [0.18, 0.66, 0.4, 0.075, 0.34, 0.78, 0.44, 0.075, 0.5, 0.74, 0.36, 0.05]), 10);
  }
  return dist();
}, { step: 0.6, defaults: { tongue: '#e0564c' } });

// --- IISUDAS STUDIO: Desert War Eagle ----------------------------------------------------------------------------
// An eagle in a flying jacket, goggles pushed up on its head: a hooked beak runs down the middle, open on both sides to
// show clenched teeth, a cigar in the corner, a ruff of white feathers round the face.

const WAREAGLE_RIDGE = [0, 0.44, 0.44, 0.13, 0, 0.18, 0.62, 0.22, 0, -0.1, 0.77, 0.18, 0, -0.3, 0.76, 0.1, 0, -0.42, 0.68, 0.05];

model('138098f7', 'IISUDAS STUDIO', 'Desert War Eagle', 'body feather beak tip tooth eye iris goggle lens cigar glove stud', {
  tip: 'beak', iris: 'goggle', glove: 'goggle', stud: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.16, 1.38, 0.26, 0.16), 0);
  if (dist() > 0.95) return dist() - 0.75;
  // Sleeves folded up the sides, a glove at the top of each, collar corners in front.
  melt(limb(ax, y, z, 0.96, -0.5, 0.3, 0.92, 0.34, 0.74, 0.15, 0.15), 0.04, 0);
  add(egg(ax - 0.93, y - 0.44, z - 1.02, 0.15, 0.17, 0.2), 10);
  if (n > -0.3) {
    // The ruff, its edge cut into points.
    const r = hypot(x, v + 0.05), a = atan2(x, v + 0.05), f = 0.12 * abs(((a * 3.9 + 40.3) % 1) - 0.5) * 2;
    add(box(x, v + 0.08, n - 0.12, 0.95 - f, 0.88 - f, 0.3, 0.24), 1);
    if (dist() < 0.06 && material() === 1) swell(0.06 * (noise(a * 9, r * 5, 1, 3) - 0.5));
    if (v < -0.6) {
      add(smax(poly(ax, v, [0.6, -1.06, 0.98, -1.06, 0.98, -0.66]), abs(n - 0.26) - 0.12, 0.03), 0);
      add(min(ball(ax - 0.8, v + 0.98, n - 0.38, 0.04), ball(ax - 0.9, v + 0.88, n - 0.38, 0.04)), 11);
    }
  }
  if (n > 0) {
    // The beak: two gaping lips joined in the middle, the hooked ridge over them.
    const g = disc((ax - 0.38) * 0.97 + (v + 0.24) * 0.22, (v + 0.24) * 0.97 - (ax - 0.38) * 0.22, 0.44, 0.35);
    add(smax(g, abs(n - 0.36) - 0.15, 0.08), 2);
    melt(egg(x, v + 0.52, n - 0.42, 0.22, 0.16, 0.14), 0.06, 2);
    const h = smax(g + 0.1, 0.17 - ax, 0.05);
    carve(max(h, 0.36 - n), 0.03, 4);
    // Teeth: two bulging patches with a grid of grooves.
    if (h < 0.05) {
      add(max(egg(ax - 0.44, v + 0.25, n - 0.36, 0.36, 0.3, 0.17), h), 4);
      if (material() === 4) carve(max(min(abs(every(ax - 0.45, 3, 0.16)) - 0.012, abs(v + 0.25 + 0.1 * (ax - 0.4)) - 0.014), 0.3 - n), 0.02, 4);
    }
    melt(limb(ax, v, n, 0.06, 0.2, 0.56, 0.56, 0.1, 0.44, 0.12, 0.07), 0.08, 2);
    add(tube(x, v, n, WAREAGLE_RIDGE), 2);
    if (material() === 2) paint(max(disc(x, v - 0.12, 0.1, 0.075), 0.7 - n), 3);
    // Eyes under a slanting brow.
    add(egg(ax - 0.48, v - 0.35, n - 0.42, 0.2, 0.14, 0.1), 5);
    if (material() === 5) paint(disc(ax - 0.44, v - 0.35, 0.085, 0.09), 6);
    melt(limb(ax, v, n, 0.24, 0.45, 0.46, 0.7, 0.55, 0.4, 0.045, 0.05), 0.02, 1);
    add(limb(x, v, n, -0.68, -0.32, 0.44, -0.98, -0.46, 0.62, 0.085, 0.1), 9);
    if (material() === 9) carve(limb(x, v, n, -1.0, -0.47, 0.63, -1.1, -0.52, 0.68, 0.06), 0.01, 9);
  }
  // Goggles on the crown, with a strap.
  if (v > 0.3) {
    add(smax(abs(v - 0.8) - 0.09, box(x, y, z - 0.6, 1.0, 1.0, 0.82, 0.3), 0.04), 7);
    const g = rect(ax - 0.36, v - 0.78 + 0.08 * ax, 0.34, 0.22, 0.13);
    add(smax(g, abs(n - 0.36) - 0.17, 0.06), 7);
    if (n > 0.4) carve(max(g + 0.075, 0.46 - n), 0.02, 8);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f4f0ea', tooth: '#f4f2ee' } });

// --- IISUDAS STUDIO: DEMON CAT --------------------------------------------------------------------------------
// A furry square cat with a crown pushed down between its ears, three frayed eyes in a row, two small horns,
// a moustache of a muzzle with a fang at each end and a row of stitches along the bottom.

const demoncatEye = (u, w) => { const a = atan2(w, u); return (hypot(u, w * 0.82) - 0.192 - 0.034 * cos(a * 5 + 0.6) - 0.012 * cos(a * 3)) * 0.8; };
const DEMONCAT_STITCH = [[-0.62, 0, 0.04], [-0.4, 0.05, 0], [-0.1, 0.2, 1], [0.16, 0, 0.02], [0.42, 0.2, 1]];
const demoncatStitch = (x, w) => { let d = 9; for (const [a, k, b] of DEMONCAT_STITCH) { d = min(d, line(x, w, a - (k || b) * 0.45, -0.1, a + (k || b) * 0.45, 0.1, 0.035)); if (b === 1) d = min(d, line(x, w, a + k * 0.45, -0.1, a - k * 0.45, 0.1, 0.035)); } return d; };

model('718fc969', 'IISUDAS STUDIO', 'DEMON CAT', 'body cheek inner crown horn eye pupil nose lobe fang whisker stitch', {
  cheek: 'body', horn: 'eye', lobe: 'eye', fang: 'horn', whisker: 'eye', stitch: 'eye', nose: 'inner', crown: 'eye',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.2, 1.36, 0.28, 0.18), (z - 1.34 + 0.55 * (y - 0.44)) * 0.876, 0.1), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n > -0.3 && v > 0.3) {
    // Cupped ears with a round-sided point, standing up from the crest.
    const p = (y - 0.4) * 0.3 + (z - 1.42) * 0.954, q = (z - 1.42) * 0.3 - (y - 0.4) * 0.954, u = ax - 0.72 - 0.1 * p;
    const e = smax(hypot(u - 0.26, p) - 0.51, hypot(u + 0.26, p) - 0.51, 0.05);
    melt(smax(e, abs(q) - 0.13, 0.1), 0.05, 0);
    if (q > 0) carve(max(egg(u, p - 0.06, q - 0.17, 0.155, 0.27, 0.17), -q), 0.03, 2);
  }
  if (n > 0) melt(egg(x, v + 0.02, n - 0.2, 0.76, 0.6, 0.32), 0.14, 0);
  if (dist() < 0.05 && material() === 0) {
    // Short fur, combed down and outwards.
    const s = n > 0.1 ? noise(x * 24, v * 7 + abs(x) * 5, 1, 4) : noise((x + y) * 20, z * 8 + 3, y * 3, 6);
    swell((n > 0.1 ? 0.045 * smooth(0.3, 0.75, hypot(x * 0.8, v - 0.1)) : 0.055) * (s - 0.5));
    if (n > 0.1) paint(v + 0.24 - 0.12 * cos(x * 5) + 0.06 * (s - 0.5), 1);
  }
  if (v > 0.4 && n > -0.3) {
    // The crown: a ridged band with blunt points.
    const c = hypot(x * 0.5, n - 0.12) - 0.28, h = 0.92 + 0.13 * abs(cos(x * PI / 0.29));
    add(smax(max(abs(c) - 0.055 - 0.018 * cos(v * 48), v - h, 0.68 - v, ax - 0.52), -n + 0.05, 0.03) * 0.8, 3);
  }
  if (n > 0) {
    add(limb(ax, v, n, 0.34, 0.5, 0.5, 0.4, 0.6, 0.62, 0.09, 0.06), 4);
    const u = every(x, 3, 0.44), e = v - 0.24 + 0.06 * ax;
    raise(demoncatEye(u / 1.16, e / 1.3) * 1.16, 0.08, 5, 0.05);
    if (material() === 5) paint(disc(u, e, 0.055, 0.12), 6);
    add(egg(x, v + 0.08, n - 0.64, 0.13, 0.09, 0.1), 7);
    // Muzzle: two drooping lobes, dotted, with fangs.
    const p = (ax - 0.33) * 0.95 - (v + 0.3) * 0.3, q = (v + 0.3) * 0.95 + (ax - 0.33) * 0.3;
    add(limb(ax, v, n, 0.55, -0.4, 0.5, 0.57, -0.58, 0.52, 0.065, 0.025), 9);
    add(egg(p - 0.05, q + 0.02, n - 0.5, 0.4, 0.21, 0.18), 8);
    if (material() === 8) carve(hypot(abs(p) - 0.09, q - 0.03 + 0.05 * sign(p)) - 0.024, 0.02, 7);
    if (x > 0.5) raise(line(x, every(v - 0.02 + 0.45 * (x - 0.6), 3, 0.105), 0.65, 0, 0.86, 0, 0.028), 0.05, 10, 0.02);
    if (v < -0.6) raise(demoncatStitch(x, v + 0.82), 0.06, 11, 0.03);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#1c1b20' } });

// --- IISUDAS STUDIO: MUTANT PANDA ------------------------------------------------------------------------------------
// A shaggy panda's head with a third eye on its forehead, all three goggling, and a wide open grin with the tongue out.

const mutantpandaUpper = (x) => -0.42 - 0.05 * abs(cos(x * 4.2 + 1.57)) + 0.1 * abs(x);
const mutantpandaMouth = (x, v) => { const q = x / 0.74; return max(v - mutantpandaUpper(x), -(v + 0.86 - 0.5 * q * q)) * 0.8; };
const mutantpandaTeeth = (x, v) => { const q = x / 0.74, t = 0.14 * abs(((x * 5.5 + 40.2) % 1) - 0.5) * 2; return min(-(v - mutantpandaUpper(x) + 0.13 - t), v + 0.86 - 0.5 * q * q - 0.07 + 0.6 * t) * 0.6; };

model('bc949f0e', 'IISUDAS STUDIO', 'MUTANT PANDA', 'body muzzle ear inner patch eye iris pupil nose mouth tongue tooth', {
  muzzle: 'body', patch: 'ear', pupil: 'ear', nose: 'ear', mouth: 'ear', iris: 'ear', tooth: 'muzzle', inner: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.4, 1.4, 0.3, 0.32), 0);
  if (dist() > 0.95) return dist() - 0.75;
  melt(egg(x, v - 0.24, n + 0.04, 0.94, 0.7, 0.6), 0.1, 0);
  if (dist() < 0.08) {
    const a = atan2(x, v + 0.1), r = hypot(x, v + 0.1);
    swell((0.1 * smooth(0, 0.4, z) * smooth(0.3, 0.8, r) + 0.02) * (noise(a * 7 + noise(x * 3, v * 3, n * 3, 2) * 2, r * 3, n > 0 ? 1 : n * 3, 9) - 0.5));
  }
  if (v > 0.2 && n > -0.3) {
    add(egg(ax - 0.78, v - 0.66, n - 0.26, 0.24, 0.27, 0.17), 2);
    if (material() === 2 && n > 0.3) carve(egg(ax - 0.76, v - 0.62, n - 0.46, 0.12, 0.16, 0.1), 0.03, 3);
  }
  if (n > 0) {
    // Muzzle: two fat lobes above, the jaw below, corners pulled up into the cheeks.
    melt(egg(x, v + 0.62, n - 0.26, 0.76, 0.38, 0.3), 0.05, 1);
    melt(egg(ax - 0.34, v + 0.32, n - 0.38, 0.4, 0.22, 0.26), 0.08, 1);
    melt(egg(ax - 0.74, v + 0.36, n - 0.26, 0.2, 0.2, 0.2), 0.08, 1);
    if (dist() < 0.3 && v < -0.1) {
      const b = dist(), d = mutantpandaMouth(x, v);
      carve(max(d, -b - 0.16), 0.03, 9);
      add(smax(max(d - 0.01, mutantpandaTeeth(x, v), ax - 0.64, 0.2 - ax), abs(b + 0.04) - 0.05, 0.02), 11);
      add(limb(x, v, n, 0.02, -0.58, 0.48, 0.02, -0.78, 0.6, 0.15, 0.17), 10);
      if (material() === 10) carve(limb(x, v, n, 0.02, -0.56, 0.68, 0.02, -0.84, 0.8, 0.02), 0.06, 10);
    }
    // Eyes: a dark patch, a white bulge, a dark middle. The third one has a frill.
    const third = v > 0.34 - 0.1 * ax && ax < 0.36, u = third ? x : ax - 0.5, e = third ? v - 0.52 : v - 0.12;
    const k = hypot(u, e * (third ? 0.84 : 1)), f = third ? 0.018 * cos(atan2(e, u) * 16) : 0;
    if (k < 0.5) {
      raise((k - (third ? 0.31 : 0.3) - f) * 0.9, 0.045, 4, 0.04);
      add(smax((k - 0.195) * 0.9, egg(u, e, n - 0.36, 0.3, 0.36, 0.28), 0.04), 5);
      if (material() === 5) paint(third ? disc(u, e, 0.075, 0.14) : k - 0.125, 6);
      if (material() === 6) paint(third ? disc(u, e, 0.05, 0.11) : disc(u + 0.02, e, 0.07, 0.09), 7);
    }
    add(egg(x, v + 0.08, n - 0.66, 0.2, 0.135, 0.14), 8);
  }
  return dist();
}, { step: 0.6, defaults: { tongue: '#e8606c', eye: '#f2f1f4' } });

// --- DCcaps: Piggie ------------------------------------------------------------------------------------
// A square pig: two googly eyes that touch, a snout that fills half the face, small ears and cloven feet at the corners.

model('449a00df', 'DCcaps', 'Piggie', 'body snout eye pupil ear foot', { ear: 'body', foot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.34, 1.38, 0.3, 0.3), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n > -0.3) {
    // Ears, cupped towards the front, and feet with a slit in them.
    const p = (ax - 0.79) * 0.8 + (v - 0.76) * 0.6, q = (v - 0.76) * 0.8 - (ax - 0.79) * 0.6;
    melt(egg(p, q, n - 0.24, 0.21, 0.18, 0.17), 0.04, 4);
    if (material() === 4) carve(egg(p + 0.05, q + 0.05, n - 0.43, 0.11, 0.1, 0.13), 0.04, 4);
    melt(egg(ax - 0.84, v + 0.86, n - 0.16, 0.2, 0.2, 0.22), 0.04, 5);
    if (material() === 5) carve(max(abs((ax - 0.9) * 0.9 - (v + 0.86) * 0.3) - 0.014, v + 0.84, 0.2 - n), 0.02, 5);
  }
  if (n > 0) {
    // The snout: a wide bean, notched below, with a long crease for each nostril.
    const w = v + 0.2, d = smax(disc(x, w, 0.68, 0.53), -disc(x, w + 0.62, 0.2, 0.14), 0.12);
    add(smax(d, abs(n - 0.32) - 0.14, 0.14), 1);
    if (material() === 1) carve(max(abs(hypot(ax + 0.12, w * 0.8) - 0.5) - 0.022, abs(w - 0.02) - 0.24, 0.36 - n), 0.05, 1);
    add(egg(ax - 0.215, v - 0.51, n - 0.34, 0.225, 0.215, 0.15), 2);
    add(egg(ax - 0.19, v - 0.52, n - 0.43, 0.115, 0.115, 0.09), 3);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#fbfaf8', pupil: '#17151a' } });

// --- DCcaps: Baby Dragon ---------------------------------------------------------------------------------
// A warty dragon's head as one block: heavy brows over black eyes at the corners, a horn between them, two big nostrils
// above a beaked lip, and a fang hanging out at either end of the mouth.

const babydragonLip = (ax) => -0.34 + 0.16 * smooth(0, 0.24, ax) - 0.24 * smooth(0.36, 0.8, ax);
const babydragonBumps = (x, y, k, r, seed) => { const i = floor(x * k), j = floor(y * k), a = 0.3 + 0.4 * noise(i * 1.7, j * 2.3, 1, seed), b = 0.3 + 0.4 * noise(i * 2.9, j * 1.3, 1, seed + 1); return smooth(r, r * 0.4, hypot(x * k - i - a, y * k - j - b) / k); };

model('77e1d078', 'DCcaps', 'Baby Dragon', 'body horn fang eye hole', { fang: 'horn', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.32, 0.24, 0.26), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n > -0.5) {
    // The round jaw, brows drawn out into the corners, and the snout.
    melt(egg(x, v + 0.62, n - 0.1, 0.84, 0.44, 0.38), 0.08, 0);
    melt(limb(ax, v, n, 0.3, 0.42, 0.3, 0.86, 0.7, 0.2, 0.17, 0.11), 0.12, 0);
    if (n > 0) {
      const w = v - babydragonLip(ax);
      // The upper lip hangs over the jaw, in a beak in the middle and a jowl on either side.
      melt(smax(egg(x, v - 0.06, n - 0.16, 0.86, 0.5, 0.42), 0.03 - w, 0.08), 0.03, 0);
      melt(egg(x, v - 0.02, n - 0.4, 0.44, 0.28, 0.24), 0.12, 0);
      melt(egg(ax - 0.72, v + 0.26, n - 0.34, 0.2, 0.18, 0.2), 0.06, 0);
      carve(max(abs(w + 0.03) - 0.045, 0.24 - n), 0.05, 4);
      melt(egg(ax - 0.24, v - 0.1, n - 0.56, 0.18, 0.2, 0.13), 0.05, 0);
      carve(egg(ax - 0.23, v - 0.08, n - 0.68, 0.085, 0.13, 0.17), 0.02, 4);
      // Eyes: black hollows pressed in under the brow.
      const p = (ax - 0.7) * 0.9 + (v - 0.33) * 0.43, q = (v - 0.33) * 0.9 - (ax - 0.7) * 0.43;
      sink(smax(hypot(p, q + 0.13) - 0.22, hypot(p, q - 0.13) - 0.22, 0.03), 0.08, 3, 0.03);
    }
  }
  if (dist() < 0.07 && material() === 0) {
    // Pits all over, warts under the chin.
    if (n < 0) swell(-0.035 * babydragonBumps(y, z, 3.6, 0.075, 5));
    else if (v > -0.6) swell(-0.04 * smooth(1.1, 0.5, v) * babydragonBumps(x, v, 3.9, 0.055, 5));
    else swell(0.08 * smooth(0.12, 0.3, z) * babydragonBumps(x, v, 3.7, 0.12, 8));
  }
  if (n > 0) {
    add(limb(x, v, n, 0, 0.44, 0.42, 0, 0.78, 0.86, 0.21, 0.07), 1);
    add(limb(ax, v, n, 0.74, -0.42, 0.44, 0.78, -0.62, 0.52, 0.13, 0.08), 2);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#1c1c22' } });

// --- DCcaps: Neko ----------------------------------------------------------------------------------------
// A grumpy cat packed into a pillow: a wide furry head, folded ears, both hind feet turned up and the tail tucked between them.

const nekoFur = (x, v, n) => { const a = atan2(x, v + 0.05), r = hypot(x, v + 0.05); return 0.024 * (noise(a * 15 + noise(x * 4, v * 4, n * 4, 3) * 1.6, r * 6, n > 0 ? 1 : n * 5, 7) - 0.5); };

model('3768d6f7', 'DCcaps', 'Neko', 'body ear eye pupil nose muzzle leg foot pad tail', { ear: 'body', muzzle: 'body', leg: 'body', foot: 'body', tail: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.5, 1.34, 0.28, 0.4), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n > -0.4) {
    melt(box(x, v - 0.2, n - 0.12, 0.88, 0.62, 0.4, 0.36), 0.06, 0);
    melt(egg(ax - 0.5, v + 0.08, n - 0.36, 0.38, 0.3, 0.2), 0.12, 0);
    // Ears, pressed flat against the block.
    if (v > 0.2) {
      const e = poly(ax, v, [0.42, 0.64, 0.84, 0.93, 0.93, 0.38]) - 0.04;
      melt(smax(e, abs(n - 0.42) - 0.14, 0.08), 0.03, 0);
      if (n > 0.4) carve(max(poly(ax, v, [0.54, 0.64, 0.8, 0.82, 0.86, 0.46]), 0.44 - n), 0.05, 1);
    }
  }
  if (dist() < 0.06) swell(nekoFur(x, v, n));
  if (n > 0) {
    // Brow, slanted eyes, nose and two whisker pads.
    melt(limb(ax, v, n, 0.14, 0.28, 0.5, 0.52, 0.42, 0.44, 0.08, 0.07), 0.08, 0);
    const p = (ax - 0.34) * 0.93 + (v - 0.23) * 0.36, q = (v - 0.23) * 0.93 - (ax - 0.34) * 0.36;
    add(egg(p, q, n - 0.5, 0.18, 0.085, 0.07), 3);
    if (material() === 3) paint(max(disc(p + 0.01, q + 0.02, 0.125, 0.05), -disc(p + 0.02, q, 0.035, 0.09)), 2);
    melt(egg(ax - 0.19, v + 0.18, n - 0.54, 0.23, 0.17, 0.14), 0.04, 5);
    melt(egg(x, v + 0.34, n - 0.5, 0.12, 0.08, 0.1), 0.03, 5);
    add(egg(x, v + 0.02, n - 0.65, 0.135, 0.1, 0.08), 4);
    if (v < -0.2) {
      // Forelegs, hind feet with their pads, tail.
      melt(limb(ax, v, n, 0.62, -0.56, 0.28, 0.24, -0.56, 0.36, 0.15, 0.13), 0.02, 6);
      melt(tube(x, v, n, [0.5, -0.92, 0.22, 0.13, 0.1, -0.94, 0.28, 0.13, -0.3, -0.88, 0.3, 0.12]), 0.02, 9);
      add(egg(ax - 0.67, v + 0.69, n - 0.36, 0.28, 0.3, 0.17), 7);
      const f = ax - 0.68, g = v + 0.69, s = every(f, 4, 0.115);
      add(egg(f, g + 0.07, n - 0.48, 0.18, 0.15, 0.08), 8);
      add(egg(s, g - 0.16 + 0.9 * (f - s) * (f - s), n - 0.47, 0.06, 0.075, 0.07), 8);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e0b83c', pupil: '#1c1a1e', nose: '#f09a94', pad: '#e8c8d0' } });

// --- DCcaps: Cotton Ball ------------------------------------------------------------------------------------
// A lop-eared rabbit in the shape of a pillow, sitting with both soles towards you and a cotton ball between them.

model('c9f7e0c7', 'DCcaps', 'Cotton Ball', 'body ear eye nose pad fluff', { ear: 'body', pad: 'nose', fluff: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.56, 1.34, 0.28, 0.42), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (n > -0.5) {
    // Head, with the ears hanging down on both sides of it.
    melt(egg(x, v - 0.26, n - 0.06, 0.76, 0.66, 0.5), 0.05, 0);
    const e = tube(ax, v, n * 0.8, [0.3, 0.78, 0, 0.13, 0.68, 0.68, -0.01, 0.2, 0.84, 0.3, 0.0, 0.24, 0.88, -0.12, 0.0, 0.22]);
    melt(e, 0.03, 1);
    if (n > 0) {
      melt(egg(ax - 0.22, v - 0.02, n - 0.46, 0.27, 0.2, 0.18), 0.1, 0);
      add(egg(ax - 0.38, v - 0.32, n - 0.5, 0.135, 0.145, 0.1), 2);
      add(egg(x, v + 0.14, n - 0.63, 0.1, 0.075, 0.08), 3);
      // Forepaws.
      melt(limb(ax, v, n, 0.62, -0.42, 0.26, 0.26, -0.38, 0.4, 0.13, 0.12), 0.03, 0);
      if (v < -0.2) {
        // Soles with three toes, turned out a little.
        const p = (ax - 0.6) * 0.97 - (v + 0.8) * 0.24, q = (v + 0.8) * 0.97 + (ax - 0.6) * 0.24;
        add(egg(p, q, n - 0.36, 0.21, 0.24, 0.17), 4);
        add(min(egg(p, q - 0.27, n - 0.42, 0.105, 0.105, 0.11), egg(abs(p) - 0.17, q - 0.18, n - 0.4, 0.085, 0.085, 0.1)), 4);
        const b = ball(x, v + 0.8, n - 0.36, 0.255);
        add(b + (b < 0.06 ? 0.05 * noise(x * 15, v * 15, n * 15, 4) : 0), 5);
      }
    }
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1a171b' } });

// --- Maison of the West: Neighborhood Watch ------------------------------------------------------------------
// A plain keycap; the figure in the hat on its top is inlaid and different every time, so it comes with the artwork.

model('aab1cb94', 'Maison of the West', 'Neighborhood Watch', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.06, 0.04, 1.12), 0);
  return dist();
}, { step: 0.8 });

// --- Maison of the West: #132 ------------------------------------------------------------------------------------
// The shape-shifter that has turned into a keycap and kept its own face: two dots and a long wavy mouth.

const M132_MOUTH = [-0.5, 0.24, -0.45, 0.13, -0.34, 0.09, -0.16, 0.13, 0, 0.15, 0.16, 0.11, 0.34, 0.06, 0.45, 0.11, 0.49, 0.2];
const m132Mouth = (x, y) => { let d = 9; for (let i = 2; i < M132_MOUTH.length; i += 2) d = min(d, line(x, y, M132_MOUTH[i - 2], M132_MOUTH[i - 1], M132_MOUTH[i], M132_MOUTH[i + 1], 0.04)); return d; };

model('8937917a', 'Maison of the West', '#132', 'body mouth eye', { eye: 'mouth' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.08, 0.08, 1.12), 0);
  // Each side has a shallow panel with a round top.
  if (z < 1 && dist() < 0.06) {
    const u = abs(x) > abs(y) ? y : x;
    swell(-0.025 * smooth(0.02, -0.04, max(abs(u) - 0.84 + 0.24 * z, z - 0.86 + 0.3 * u * u, 0.08 - z)));
  }
  if (z > 0.9 && dist() < 0.1) {
    sink(m132Mouth(x, y), 0.035, 1, 0.02);
    sink(disc(abs(x) - 0.31, y - 0.33, 0.058), 0.035, 2, 0.02);
  }
  return dist();
}, { step: 0.7 });

// --- Maison of the West: El Tulipan ------------------------------------------------------------------------------
// A tulip in low relief on a plain keycap, its stem running down over the front edge.

const ELTULIPAN = [
  [-0.4, 0.36, -0.3, 0.35, -0.17, 0.22, -0.08, 0.02, -0.03, -0.3, 0, -0.62, -0.22, -0.52, -0.38, -0.28, -0.46, 0.05],
  [-0.15, 0.27, -0.02, 0.44, 0.1, 0.52, 0.22, 0.43, 0.32, 0.22, 0.26, 0, 0.18, -0.25, 0.11, -0.61, 0.03, -0.62, 0, -0.3, -0.05, 0.02],
  [0.35, 0.25, 0.46, 0.36, 0.55, 0.31, 0.57, 0, 0.48, -0.3, 0.33, -0.52, 0.14, -0.61, 0.21, -0.25, 0.29, 0],
];
const ELTULIPAN_BACK = [
  [-0.44, 0.1, -0.38, 0.4, -0.31, 0.6, -0.12, 0.45, 0, 0.42, 0.14, 0.5, 0.2, 0.61, 0.38, 0.54, 0.46, 0.36, 0.55, 0.28, 0.54, -0.1, 0.33, -0.48, 0.06, -0.62, -0.2, -0.5, -0.38, -0.25],
];

model('f2ad3cec', 'Maison of the West', 'El Tulipan', 'body petal back stem', { petal: 'body', back: 'petal', stem: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.05, 1.08), 0);
  if (z > 0.6 && dist() < 0.14) {
    const u = x + 0.05, w = y + 0.02;
    for (const p of ELTULIPAN_BACK) raise(poly(u, w, p), 0.03, 2, 0.02);
    for (const p of ELTULIPAN) raise(poly(u, w, p) + 0.012, 0.06, 1, 0.03);
    if (y < -0.4) raise(line(u, y, 0.06, -0.68, 0.09, -0.86, 0.055), 0.05, 3, 0.02);
  }
  return dist();
}, { step: 0.7 });

// --- Maison of the West: Fahrenheit 451 -----------------------------------------------------------------------
// Hot-rod flames licking up over the top and the two sides of a plain keycap; the gaps between them are sunk in.

const FAHRENHEIT = [
  -0.9, 0, -0.66, 0.03, -0.5, 0.13, -0.42, 0.33, -0.49, 0.62, -0.35, 0.3, -0.37, -0.04, -0.46, -0.28, -0.42, -0.42, -0.29, -0.48, -0.16, -0.42, -0.11, -0.28, -0.2, 0, -0.24, 0.24, -0.09, 0.6,
  -0.12, 0.27, -0.08, 0.05, 0.01, -0.03, 0.11, 0.07, 0.08, 0.23, 0.18, 0.42, 0.22, 0.13, 0.13, -0.24, 0.17, -0.38, 0.3, -0.45, 0.43, -0.38, 0.47, -0.26, 0.42, 0.07, 0.56, 0.56, 0.59, 0.33, 0.7, 0.23, 0.9, 0.2, 0.9, -1.2, -0.9, -1.2,
];

model('fd259aea', 'Maison of the West', 'Fahrenheit 451', 'body flame front', { flame: 'body', front: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.05, 1.08), 0);
  if (dist() < 0.1) {
    const ax = abs(x), side = ax > abs(y) && z < 1.0;
    if (side || z > 0.95) sink(-(side ? poly(y * 0.8, (z - 0.52) * 1.15, FAHRENHEIT) : poly(x, y, FAHRENHEIT)), 0.05, 0, 0.03);
    if (material() === 0) {
      if (z < 0.98 && -y > ax) paint(-1, 2);
      else if (y < 0.75) paint(side ? poly(y * 0.8, (z - 0.52) * 1.15, FAHRENHEIT) : z > 0.95 ? poly(x, y, FAHRENHEIT) : 1, 1);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Nubbinator: Generic Alien --------------------------------------------------------------------------
// A bald skull pressed out of a tall soft key: a brow that dips between two round sockets, a split nose, hollow cheeks.

const ALIEN_PLATE = [-0.3, 0.5, 0, 0.6, 0.2, 0.76, 0.5, 0.8, 0.78, 0.62, 0.86, 0.3, 0.7, 0.0, 0.44, -0.22, 0.36, -0.54, 0.1, -0.6, -0.3, -0.6];

model('cd35ff79', 'Nubbinator', 'Generic Alien', 'body face hollow', { face: 'body', hollow: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.34, 1.12, 0.34, 0.24), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (n > -0.1) {
    // Sunken cheeks beside the jaw, then the bone standing out of the key.
    carve(limb(ax, v, n, 0.9, 0.02, 0.42, 0.54, -0.44, 0.44, 0.15, 0.14), 0.08, 0);
    melt(smax(poly(ax, v, ALIEN_PLATE) - 0.02, abs(n - 0.24) - 0.17, 0.12), 0.05, 1);
    melt(limb(ax, v, n, 0.02, 0.5, 0.42, 0.44, 0.76, 0.3, 0.075, 0.06), 0.08, 1);
    melt(limb(ax, v, n, 0.44, 0.76, 0.3, 0.76, 0.5, 0.2, 0.06, 0.05), 0.08, 1);
    melt(limb(x, v, n, 0, 0.5, 0.42, 0, 0.2, 0.43, 0.08, 0.05), 0.06, 1);
    const p = (ax - 0.41) * 0.95 + (v - 0.4) * 0.3, q = (v - 0.4) * 0.95 - (ax - 0.41) * 0.3;
    carve(egg(p, q, n - 0.46, 0.275, 0.215, 0.3), 0.05, 2);
    carve(limb(ax, v, n, 0.065, 0.17, 0.44, 0.15, -0.03, 0.44, 0.035, 0.09), 0.02, 2);
  }
  return dist();
}, { step: 0.7 });

// --- Nubbinator: Don’t Panic --------------------------------------------------------------------------------
// Nothing but a clenched grin: a thick lip that sags in the middle, two rows of blocky teeth and a gap at the right end.

const PANIC_MOUTH = [-0.66, 0.2, -0.32, 0.31, 0.06, 0.18, 0.36, 0.25, 0.6, 0.3, 0.68, 0.02, 0.55, -0.34, 0.17, -0.5, -0.32, -0.46, -0.66, -0.26, -0.75, 0.0];
const PANIC_TEETH = [[-0.55, 0.03, 0.09, 0.11], [-0.31, 0.09, 0.13, 0.14], [0.01, 0.02, 0.12, 0.13], [0.28, -0.01, 0.12, 0.09], [-0.57, -0.21, 0.085, 0.12], [-0.31, -0.25, 0.145, 0.13], [0.0, -0.28, 0.105, 0.12], [0.27, -0.26, 0.135, 0.14]];

model('3a27763', 'Nubbinator', 'Don’t Panic', 'body gum tooth', { gum: 'body', tooth: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.24, 1.12, 0.36, 0.26), 0);
  if (dist() > 0.6) return dist() - 0.4;
  if (z > 0.8) carve(egg(x + 0.05, y - 0.42, z - 1.24, 0.4, 0.22, 0.18), 0.1, 0);
  if (n > -0.1) {
    const d = poly(x, v, PANIC_MOUTH);
    melt(hypot(max(d - 0.035, -0.03), n - 0.38) - 0.095, 0.1, 0);
    carve(max(d, 0.18 - n), 0.05, 1);
    if (d < 0.1) for (const [a, b, w, h] of PANIC_TEETH) add(smax(box(x - a + 0.06 * (v - b), v - b, n - 0.27, w, h, 0.15, 0.05), d - 0.01, 0.03), 2);
  }
  // A pinch in the clay at the front right corner.
  if (x > 0.5 && y < -0.4) melt(limb(x, y, z, 0.78, -0.8, 0.46, 0.88, -0.9, 0.1, 0.05, 0.08), 0.12, 0);
  return dist();
}, { step: 0.7 });

// --- Nubbinator: Deckerson -------------------------------------------------------------------------------
// A cassette for a face, headphones clamped over the key, and the tape pulled out in a tangle underneath.

const DECK_TAPE = [0.0, -0.23, 0.065, -0.17, -0.19, 0.085, -0.37, -0.28, 0.1, -0.42, -0.46, 0.1, -0.31, -0.63, 0.1, -0.13, -0.62, 0.095, -0.12, -0.47, 0.065];
const DECK_LOOSE = [-0.27, -0.62, 0.07, 0.1, -0.66, 0.06, 0.36, -0.76, 0.075, 0.52, -0.66, 0.085, 0.24, -0.46, 0.085];
const DECK_ENDS = [[-0.42, -0.05, -0.38, -0.3, 0.06], [0.44, -0.05, 0.4, -0.5, 0.075]];
const deckRun = (x, y, h, p) => { let d = 9; for (let i = 3; i < p.length; i += 3) d = min(d, limb(x, y, h, p[i - 3], p[i - 2], 0, p[i], p[i + 1], 0, p[i - 1], p[i + 2])); return d; };

model('bb026e2', 'Nubbinator', 'Deckerson', 'body can deck tape', { can: 'body', deck: 'body', tape: 'deck' }, (x, y, z) => {
  const ax = abs(x), roof = 1.0 + 0.13 * y, h = z - roof;
  begin();
  add(smax(cap(x, y, z, 0.7, 0.06, 0, 1.3), h, 0.08), 0);
  // The cups, the band over the back edge and the cable down the right side.
  add(egg(ax - 0.9, y - 0.04, z - 0.6, 0.19, 0.45, 0.43), 1);
  melt(egg(ax - 1.0, y - 0.04, z - 0.6, 0.18, 0.28, 0.27), 0.02, 1);
  if (y > 0.1) {
    add(tube(ax, y, z, [0.9, 0.2, 0.86, 0.08, 0.77, 0.45, 1.08, 0.08, 0.7, 0.76, 1.14, 0.075]), 1);
    add(box(x, y - 0.8, z - 1.14, 0.52, 0.07, 0.07, 0.04), 1);
  }
  if (x > 0.5) add(tube(x, y, z, [0.92, -0.2, 0.42, 0.08, 0.93, -0.5, 0.26, 0.08, 0.84, -0.66, 0.6, 0.075, 0.9, -0.76, 0.22, 0.085]), 1);
  if (h > -0.2 && h < 0.4) {
    const w = y - 0.3;
    if (y < 0.05) {
      add(deckRun(x, y, h - 0.02, DECK_TAPE), 3);
      add(deckRun(x, y, h - 0.02, DECK_LOOSE), 3);
      for (const [a, b, c, d, r] of DECK_ENDS) add(limb(x, y, h - 0.02, a, b, 0, c, d, 0, r, r), 3);
    }
    if (y > -0.25) {
      let d = max(rect(x, w, 0.67, 0.42, 0.06), -disc(ax - 0.22, w - 0.06, 0.115, 0.115));
      add(smax(d, h - 0.13, 0.03), 2);
      sink(rect(x, w - 0.29, 0.34, 0.045, 0.03), 0.045, 2, 0.02);
      const t = max(abs(w + 0.27) - 0.12, ax - 0.4 + 0.45 * (w + 0.27));
      raise(t, 0.05, 2, 0.015);
      sink(abs(t) - 0.02, 0.045, 2, 0.01);
      sink(min(disc(ax - 0.58, abs(w) - 0.34, 0.042), disc(ax - 0.09, w + 0.27, 0.036), disc(ax - 0.25, w + 0.29, 0.036)), 0.05, 2, 0.015);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Nubbinator: Buckling Springs Dolly ----------------------------------------------------------------
// Dolly again, combed: a furry block with little horns and an egg of a face, two sewn-on buttons over a button nose.

const BUCKLE_TEETH = [[-0.25, 0.08, 0.06, 0.065, 0.3], [-0.09, 0.07, 0.07, 0.09, -0.2], [0.09, 0.08, 0.07, 0.07, 0.25], [0.25, 0.07, 0.055, 0.075, -0.3], [-0.18, -0.12, 0.07, 0.065, -0.2], [0.0, -0.12, 0.075, 0.075, 0.2], [0.19, -0.11, 0.07, 0.06, -0.1]];

model('b8a2dc47', 'Nubbinator', 'Buckling Springs Dolly', 'body face horn ear eye nose tooth mouth', { face: 'body', horn: 'face', ear: 'face', eye: 'body', nose: 'eye', tooth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.36, 1.2, 0.34, 0.24), hypot(x * 0.8, y * 0.8, z * 0.34) - 1.0, 0.2), 0);
  // Short fur, lying downwards.
  if (dist() < 0.06) swell(0.035 * (noise(x * 14 + y * 5, y * 14, z * 5, 3) - 0.5));
  if (z > 0.8) add(tube(ax, v, n, [0.5, 0.72, 0.1, 0.13, 0.55, 0.9, 0.2, 0.11, 0.53, 1.1, 0.38, 0.035]), 2);
  add(hypot(disc(ax - 0.88, v - 0.0, 0.1, 0.17), n + 0.02) - 0.055, 3);
  if (n > 0) {
    add(egg(x, v + 0.03, n - 0.12, 0.74 - 0.12 * v, 0.84, 0.46), 1);
    // The mouth, a little crooked, with teeth that do not meet.
    const w = v + 0.49 - 0.1 * x;
    melt(hypot(disc(x, w, 0.37, 0.18), n - 0.46) - 0.05, 0.06, 1);
    carve(max(disc(x, w, 0.36, 0.175), 0.32 - n), 0.03, 7);
    if (abs(w) < 0.25) for (const [a, b, c, d, t] of BUCKLE_TEETH) add(box(x - a + t * (w - b), w - b, n - 0.42, c, d, 0.09, 0.03), 6);
    // Nose, then the buttons overlapping it.
    melt(limb(x, v, n, 0, 0.2, 0.58, 0, 0.02, 0.66, 0.11, 0.15), 0.03, 5);
    melt(egg(ax - 0.19, v - 0.0, n - 0.62, 0.14, 0.12, 0.13), 0.05, 5);
    carve(egg(ax - 0.12, v + 0.1, n - 0.7, 0.065, 0.055, 0.09), 0.02, 7);
    const p = ax - 0.34, q = v - 0.36, r = hypot(p, q);
    add(slab(r - 0.25, n, 0.3, 0.64, 0.07), 4);
    carve(max(min(abs(p + q), abs(p - q)) * 0.71 - 0.03, r - 0.16, 0.56 - n), 0.02, 7);
  }
  return dist();
}, { step: 0.65, defaults: { mouth: '#241a1c' } });

// --- BasilKeys: Cosmoboots --------------------------------------------------------------------------------
// The cat goes to space: ears and whiskers outside, its face behind a round visor, a heart and a switch box on the suit.

/** BasilKeys' soft key: t is how wide the top stays, h its height, edge how soft its rim. */
const cosmoBlock = (x, y, z, t, h, edge) => {
  const q = clamp(z / h), w = 1 + (t - 1) * (q - 0.05 * q * (1 - q)), r = 0.12 + 0.24 * q, a = abs(x) - w + r, b = abs(y - 0.03 * q) - w + r;
  return smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93, z - h, edge), -z, 0.04);
};
/** A cat's ear standing on a back corner; its hollow takes the material inner. */
const cosmoEar = (ax, y, z, size, m, inner) => {
  const p = ax - 0.6, v = ((y - 0.6) * 0.5 + (z - 0.94) * 0.866) / size, d = ((z - 0.94) * 0.5 - (y - 0.6) * 0.866) / size, u = p / size - 0.2 * v;
  melt((smax(smax(abs(u) * 0.9 + v * 0.44 - 0.3, -v - 0.12, 0.05) + 0.35 * max(0, v - 0.46), abs(d) - 0.15 + 0.1 * max(0, v), 0.14)) * size, 0.07, m);
  if (d > 0) paint(max(abs(u) * 0.9 + v * 0.44 - 0.19, 0.03 - v), inner);
};

model('5ab76fa4', 'BasilKeys', 'Cosmoboots', 'body earl earr inner ring chin glass eyel eyer muzzle nose heart box', { earl: 'body', earr: 'earl', inner: 'body', chin: 'ring', eyer: 'eyel', nose: 'heart' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.04, r = hypot(x, Y);
  begin();
  add(cosmoBlock(x, y, z, 0.82, 1.0, 0.32), 0);
  if (z > 0.6 && y > 0.1) cosmoEar(ax, y, z, 1.05, x < 0 ? 1 : 2, 3);
  if (z > 0.75 && r < 0.9) {
    add(max(r - 0.6, abs(z - 0.95) - 0.12), 6);
    add(ring(x, Y, z - 1.04, 0.62, 0.095), Y < -0.33 ? 5 : 4);
    if (r < 0.62) {
      raise(disc(ax - 0.21, Y - 0.22, 0.075), 0.035, 9);
      raise(disc(ax - 0.37, Y - 0.01, 0.09), 0.035, x < 0 ? 7 : 8);
      raise(min(disc(x, Y + 0.09, 0.2, 0.16), disc(ax - 0.08, Y + 0.2, 0.11, 0.1)), 0.05, 9, 0.05);
      raise(disc(x, Y + 0.04, 0.095, 0.08), 0.08, 10, 0.04);
    }
  }
  // On the edge above the front: the heart at the left, the switch box beside it.
  if (y < -0.4 && z > 0.4) {
    const u = x + 0.5, w = (z - 0.8) * 0.75 + (y + 0.82) * 0.66, k = abs(u - 0.0);
    raise(max(min(hypot(k - 0.075, w - 0.05) - 0.095, max((k + w) * 0.71 - 0.12, (k - w) * 0.71 - 0.12, w - 0.05)), -0.3 - w), 0.05, 11, 0.04);
    raise(rect(x - 0.18, w, 0.27, 0.105, 0.03), abs(x - 0.27) < 0.02 ? 0.04 : 0.07, 12, 0.025);
  }
  if (ax > 0.6 && z > 0.5) raise(min(line(y, z, 0.0, 0.84, 0.05, 0.62, 0.038), line(y, z, -0.18, 0.84, -0.26, 0.64, 0.038)), 0.045, 3, 0.025);
  return dist();
}, { step: 0.65 });

// --- BasilKeys: Purrgatory -----------------------------------------------------------------------------------
// Half a cat with its collar and bell, half its own skull.

const purrTeeth = [[0.115, -0.33, 0.055, 0.09], [0.245, -0.36, 0.06, 0.1], [0.39, -0.4, 0.07, 0.125]];

model('689817a2', 'BasilKeys', 'Purrgatory', 'body bone ear inner muzzle eye nose hole tooth collar bell', { ear: 'body', inner: 'muzzle', tooth: 'bone', hole: 'bone', bell: 'collar' }, (x, y, z) => {
  const ax = abs(x), cut = x - 0.03;
  begin();
  add(cosmoBlock(x, y, z, 0.72, 1.04, 0.36), 1);
  if (cut < 0.1) raise(cut, 0.028, 0, 0.02);
  if (z > 0.6) {
    if (y > 0.1) cosmoEar(ax, y, z, 1, x < 0 ? 2 : 1, x < 0 ? 3 : 1);
    if (cut < 0.04) {
      raise(max(disc(x + 0.13, y + 0.06, 0.18, 0.2), cut), 0.085, 4, 0.07);
      raise(max(disc(x + 0.08, y - 0.0, 0.095, 0.085), cut), 0.125, 6, 0.05);
      raise(disc(x + 0.47, y - 0.06, 0.095, 0.115), 0.035, 5);
      raise(disc(x + 0.31, y - 0.3, 0.075), 0.03, 4);
    } else {
      sink(disc(x - 0.45, y - 0.04, 0.145, 0.155), 0.13, 7, 0.03);
      sink(disc(x - 0.16, y + 0.04, 0.065, 0.075), 0.09, 7, 0.02);
      sink(disc(x - 0.24, y - 0.27, 0.065), 0.025, 1, 0.03);
      let d = 9; for (const [a, b, p, q] of purrTeeth) d = min(d, disc(x - a, y - b, p, q));
      sink(d - 0.035, 0.035, 7, 0.015);
      raise(d, 0.06, 8, 0.05);
    }
  }
  if (x < -0.6 && z > 0.5) raise(min(line(y, z, 0.1, 0.86, 0.12, 0.68, 0.034), line(y, z, -0.1, 0.86, -0.14, 0.7, 0.034)), 0.04, 4, 0.025);
  // The collar runs along the front edge up to the bell.
  if (y < -0.3 && cut < 0.12) {
    const w = (z - 0.72) * 0.8 + (y + 0.83) * 0.6;
    if (y < -0.5) raise(max(abs(w - 0.02 - 0.1 * x * x) - 0.085, cut + 0.06, -0.82 - x), 0.045, 9, 0.03);
    add(egg(x + 0.02, y + 0.87, z - 0.62, 0.11, 0.09, 0.12), 10);
  }
  return dist();
}, { step: 0.65 });

// --- BasilKeys: Beta Gertie -----------------------------------------------------------------------------------
// The first little hen, rounder than the later one: face low on the front, a pleated comb above it, pads for wings and tail.

model('66956166', 'BasilKeys', 'Beta Gertie', 'body comb beak eye wing', { wing: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cosmoBlock(x, y, z, 0.76, 1.14, 0.5), hypot(x * 0.84, y * 0.84, z * 0.74) - 1.0, 0.3), 0);
  if (z > 0.5) {
    // Comb, lying down the middle and pinched twice.
    melt(limb(x, y, z, 0, -0.12, 1.12, 0, -0.5, 1.0, 0.14, 0.12), 0.02, 1);
    if (material() === 1 && dist() < 0.05) swell(-0.03 * (1 - smooth(0, 0.04, abs(abs(y + 0.31) - 0.1))));
    add(ball(x, y + 0.79, z - 0.77, 0.135), 2);
    add(ball(ax - 0.31, y + 0.76, z - 0.82, 0.068), 3);
  }
  // Pads high on both flanks and at the back.
  if (ax > 0.6) raise(disc(y - 0.06, z - 0.7, 0.32, 0.25), 0.075, 4, 0.06);
  if (y > 0.5) raise(disc(x, z - 0.74, 0.3, 0.24), 0.075, 4, 0.06);
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a' } });

// --- BasilKeys: Blank ---------------------------------------------------------------------------------------
// A soft little pyramid with nothing on it but the resin.

model('d2bc975d', 'BasilKeys', 'Blank', 'body', {}, (x, y, z) => {
  begin();
  add(cosmoBlock(x, y, z, 0.6, 0.98, 0.5), 0);
  return dist();
}, { step: 0.7 });

// --- Inkblot Caps: Blank R1 -------------------------------------------------------------------------------
// The tall top-row key as a canvas: pictures dyed right into it, over the top and down the sides.

model('e628229c', 'Inkblot Caps', 'Blank R1', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0.05, 1.2), 0);
  return dist();
}, { step: 0.8 });

// --- Inkblot Caps: Blank V2 ----------------------------------------------------------------------------------
// The glove on a flat square key, thumb up to the far corner, with fingers that part.

const blankv2Cuff = [-0.38, 0.54, 0, 0.105, -0.57, 0.2, 0.02, 0.12, -0.53, -0.2, 0, 0.105];
const blankv2Thumb = [0.12, 0.3, 0, 0.2, 0.44, 0.44, 0.03, 0.13, 0.64, 0.64, 0.04, 0.15];
const blankv2Fingers = [[0.42, 0.1, 0.64, 0.1, 0.21], [0.36, -0.14, 0.57, -0.24, 0.205], [0.16, -0.24, 0.27, -0.45, 0.215]];
const blankv2Darts = [[-0.1, 0.31, 0.12, 0.32], [-0.15, 0.1, 0.07, 0.09], [-0.17, -0.08, 0.02, -0.17]];

model('1b4db622', 'Inkblot Caps', 'Blank V2', 'body glove dart', { glove: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.86, 0.04, 0, 0.92), 0);
  if (z > 0.7) {
    const h = z - 0.93;
    add(tube(x, y, h, blankv2Cuff), 1);
    add(egg(x - 0.07, y + 0.01, h, 0.53, 0.5, 0.3), 1);
    melt(tube(x, y, h, blankv2Thumb), 0.08, 1);
    for (const [a, b, c, d, r] of blankv2Fingers) melt(limb(x, y, h, a, b, 0.0, c, d, -0.03, r, r), 0.03, 1);
    for (const [a, b, c, d] of blankv2Darts) if (material() === 1) raise(line(x, y, a, b, c, d, 0.055), 0.025, 2, 0.02);
  }
  return dist();
}, { step: 0.7, defaults: { dart: '#1b1a1e' } });

// --- Inkblot Caps: Stalker --------------------------------------------------------------------------------
// Somebody hides in this key and keeps an eye on you: the top lifts like a lid, and the rim below it runs in thick drips.

const stalkerPie = (p, q, t) => max(hypot(p, q) - 0.12, -max(-(p * cos(t) + q * sin(t)), abs(q * cos(t) - p * sin(t)) - 0.55 * (p * cos(t) + q * sin(t))));

model('7651a9d7', 'Inkblot Caps', 'Stalker', 'body pit lip eye pupil other', { other: 'pupil' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.72, 0.08, 0, 1.1), 0);
  // The rim and its drips, on the front and both flanks.
  if (dist() < 0.2 && y < 0) {
    if (y < -0.5 && ax < 0.9) raise(min(rect(x, z - 0.58, 0.84, 0.11, 0.05), line(x, z, -0.48, 0.5, -0.48, 0.28, 0.08), disc(x + 0.48, z - 0.25, 0.125), line(x, z, -0.03, 0.5, -0.03, 0.15, 0.09), disc(x + 0.03, z - 0.15, 0.135), line(x, z, 0.42, 0.5, 0.42, 0.32, 0.075), disc(x - 0.42, z - 0.28, 0.12)), 0.05, 2, 0.04);
    if (ax > 0.6) raise(min(line(y, z, -0.8, 0.56, -0.44, 0.98, 0.085), line(y, z, -0.52, 0.8, -0.46, 0.45, 0.08), disc(y + 0.45, z - 0.42, 0.115)), 0.05, 2, 0.04);
  }
  // The opening: a sloping wall set back under the lid, with the eyes on it.
  const s = (z - 0.63) * 0.66 - (y + 0.83) * 0.75;
  carve(max(-s, ax - 0.66 + 0.12 * (z - 0.5), 0.63 - z), 0.04, 1);
  if (z > 0.6 && y < -0.3 && material() === 1) {
    const t = (y + 0.83) * 0.66 + (z - 0.63) * 0.75 - 0.22, p = ax - 0.23;
    raise(hypot(p, t) - 0.16, 0.025, 3, 0.015);
    if (material() === 3) paint(stalkerPie(x - (x < 0 ? -0.23 : 0.23), t, 0.7), x < 0 ? 4 : 5);
  }
  if (y < 0.7) add(smax(smax(rect(y - 0.03, z - 1.08 + 0.16 * min(0, y + 0.1), 0.61, 0.08, 0.07), ax - 0.74, 0.05), y - 0.5, 0.03), 0);
  return dist();
}, { step: 0.6, defaults: { pit: '#17161a', eye: '#f6f3f0' } });

// --- KrakenKap: Cacodemon v2 ---------------------------------------------------------------------------------------------
// The floating head again, rounder and meaner: heavy brows pressed down on a slit of an eye, a warty pad under it,
// a grin of upright teeth, two horns a side and a double fold of skin beneath the chin.

model('1a6cd0fc', 'KrakenKap', 'Cacodemon v2', 'body brow ridge bump eye iris pupil tooth horn nub claw fold flap maw', { brow: 'body', ridge: 'brow', bump: 'body', nub: 'horn', claw: 'horn', fold: 'body', flap: 'fold', pupil: 'iris' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.93, 0.36, 1.2, 0.38, 0.36), hypot(x, v + 0.02, n * 0.7) - 0.99, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.6;
  // Warts on the flanks and the back.
  if (dist() < 0.1) swell((0.07 * noise(x * 6.5, y * 6.5, z * 6.5, 3) - 0.03) * clamp(3 * (max(ax - 0.62, 0.1 - n, -0.3) + 0.12)));
  if (n > -0.3) {
    const g = -0.3 + 0.5 * x * x;
    // The V on the forehead and the brows it runs into.
    if (v > 0.45) {
      raise(ax * 0.8 + abs(v - 0.88) * 0.6 - 0.2, 0.09, 0, 0.1);
      raise(line(ax, v, 0, 0.58, 0.46, 0.96, 0.08), 0.1, 2, 0.1);
    }
    melt(tube(ax, v, n, [0.1, 0.42, 0.46, 0.1, 0.34, 0.54, 0.42, 0.13, 0.7, 0.44, 0.22, 0.1]), 0.06, 1);
    if (n > 0) {
      // Eye: a slit that curls up at both ends.
      const e = disc(x, v - 0.27 - 0.85 * x * x, 0.42, 0.13);
      carve(max(e - 0.02, 0.36 - n), 0.04, 1);
      add(max(e, abs(n - 0.4 + 0.25 * x * x) - 0.05), 4);
      if (material() === 4) { paint(disc(x, v - 0.27, 0.12, 0.14), 5); paint(disc(x, v - 0.27, 0.055, 0.075), 6); }
      // The pad under it, all bubbles.
      const p = v + 0.03 - 0.45 * x * x;
      melt(egg(x, p, n - 0.28, 0.68, 0.2, 0.28), 0.04, 3);
      if (dist() < 0.06 && material() === 3) swell(0.06 * abs(sin(x * 13 + 1.6 * sin(p * 14))) * abs(sin(p * 14 + 1.2)));
      // Lower jaw and the teeth that stand up out of it.
      carve(max(disc(x, v - g, 0.8, 0.15), 0.22 - n), 0.03, 13);
      melt(tube(ax, v, n, [0, -0.46, 0.41, 0.09, 0.4, -0.38, 0.35, 0.09, 0.78, -0.08, 0.12, 0.08]), 0.05, 1);
      const i = clamp(round(x / 0.155), -5, 5), a = i * 0.155, t = v - (-0.3 + 0.5 * a * a), h = 0.13 + 0.008 * abs(i) + 0.03 * (i & 1);
      add(smax(max(abs(x - a) - 0.078 * clamp((h - t) / h) ** 0.55, t - h, -t - 0.12) * 0.8, abs(n - 0.44 + 0.42 * x * x) - 0.05, 0.03), 7);
      // Folds under the chin, each hung from the corner claws and nipped up in the middle.
      melt(tube(ax, v, n, [0, -0.6, 0.38, 0.06, 0.3, -0.71, 0.37, 0.08, 0.56, -0.66, 0.29, 0.08, 0.8, -0.52, 0.14, 0.07]), 0.02, 11);
      melt(tube(ax, v, n, [0, -0.79, 0.35, 0.05, 0.28, -0.9, 0.33, 0.075, 0.56, -0.86, 0.24, 0.075, 0.76, -0.76, 0.14, 0.05]), 0.06, 12);
    }
  }
  add(tube(ax, v, n, [0.58, 0.62, 0.12, 0.17, 0.74, 0.84, 0.26, 0.115, 0.86, 1.02, 0.46, 0.025]), 8);
  add(tube(ax, v, n, [0.88, 0.48, 0.0, 0.11, 1.02, 0.62, 0.12, 0.075, 1.1, 0.78, 0.26, 0.02]), 9);
  add(tube(ax, v, n, [0.8, -0.48, 0.22, 0.12, 0.93, -0.68, 0.32, 0.095, 0.93, -0.94, 0.3, 0.025]), 10);
  return max(dist(), -z);
}, { step: 0.6, defaults: { tooth: '#f2efe8', eye: '#ece8d8', maw: '#1d171a' } });

// --- KrakenKap: Kong -----------------------------------------------------------------------------------------------------
// An ape's head as big as the key: hair all round a scowling face, a jaw that juts out under it with one tusk
// standing up, a plaster over the left brow and a sprig behind the ear.

const KONG_FACE = [-0.66, 0.5, -0.6, 0.72, -0.44, 0.84, -0.2, 0.84, -0.06, 0.7, 0.18, 0.67, 0.42, 0.8, 0.6, 0.74, 0.7, 0.52, 0.64, 0.24, 0.7, -0.1, 0.78, -0.5, 0.74, -0.76, 0.5, -0.96, 0, -1.04, -0.54, -0.94, -0.78, -0.72, -0.8, -0.44, -0.72, -0.06, -0.7, 0.28];

model('2a8c4660', 'KrakenKap', 'Kong', 'body hair ear ear2 sprig plaster tusk eye eye2 jaw hole', { ear: 'body', ear2: 'ear', eye2: 'eye', jaw: 'body', hole: 'body', tusk: 'plaster' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x / 0.95, y, z, 0.88, 0.3, 1.24, 0.38, 0.3) * 0.95, 1);
  if (dist() > 0.7) return dist() - 0.45;
  // Ears stand straight out from the sides.
  if (ax > 0.75 && v > -0.6) {
    const e = disc(ax - 0.98, v - 0.1, 0.19, 0.36);
    add(smax(e, abs(n - 0.08) - 0.1, 0.1), x < 0 ? 2 : 3);
    carve(max(disc(ax - 1.04, v - 0.1, 0.09, 0.23), 0.1 - n), 0.05, x < 0 ? 2 : 3);
  }
  if (dist() < 0.08 && material() === 1) { const a = atan2(x, v + 0.1), r = hypot(x, v + 0.1); swell(0.045 * abs(sin(a * 22 + 4 * noise(x * 4, v * 4, n * 4, 5) + r * 4)) * (0.5 + noise(x * 6, y * 6, z * 6, 8)) - 0.01); }
  if (n > -0.1) {
    const f = poly(x, v, KONG_FACE);
    if (f < 0.3) {
      add(smax(f, n - 0.44, 0.12), 0);
      if (n > 0.05) {
        // Forehead in folds, brows driven down at the nose.
        melt(egg(x, v - 0.52, n - 0.34, 0.56, 0.26, 0.17), 0.08, 0);
        melt(tube(ax, v, n, [0.12, 0.2, 0.52, 0.09, 0.38, 0.27, 0.5, 0.115, 0.66, 0.4, 0.36, 0.09]), 0.05, 0);
        // Muzzle and cheeks.
        melt(egg(x, v + 0.24, n - 0.32, 0.66, 0.26, 0.28), 0.08, 0);
        // Eyes deep under the brows.
        carve(egg(ax - 0.47, v - 0.09, n - 0.62, 0.23, 0.1, 0.22), 0.04, 10);
        add(egg(ax - 0.48, v - 0.09, n - 0.4, 0.17, 0.085, 0.1), x < 0 ? 7 : 8);
        melt(tube(ax, v, n, [0.26, -0.03, 0.5, 0.05, 0.5, -0.06, 0.46, 0.055, 0.68, -0.02, 0.36, 0.05]), 0.05, 0);
        // A flat nose.
        melt(egg(x, v - 0.03, n - 0.54, 0.13, 0.17, 0.14), 0.06, 0);
        melt(egg(ax - 0.12, v + 0.02, n - 0.55, 0.11, 0.09, 0.12), 0.05, 0);
        carve(egg(ax - 0.095, v + 0.03, n - 0.68, 0.045, 0.05, 0.09), 0.02, 10);
        for (const a of [0.05, 0.14]) sink(line(ax, v, a, 0.24, a * 1.6, 0.4, 0.016), 0.04, 10);
        sink(line(ax, v + 0.14 * ax, 0.08, 0.62, 0.42, 0.68, 0.014), 0.035, 10);
        // Jaw: one huge lower lip, creased from top to bottom, a dark line above it.
        const m = v + 0.46 + 0.07 * x + 0.1 * x * x;
        carve(max(abs(m) - 0.035, ax - 0.72, 0.3 - n), 0.05, 10);
        melt(smax(egg(x + 0.02, v + 0.74, n - 0.28, 0.77, 0.36, 0.38), m + 0.02, 0.1), 0.03, 9);
        if (material() === 9 && dist() < 0.05) { const c = x + 0.1 - 0.29 * round((x + 0.1) / 0.29); swell(-0.04 * smooth(0.04, 0, abs(c)) * smooth(0.62, 0.45, ax)); }
        add(tube(x, v, n, [0.42, -0.6, 0.52, 0.11, 0.44, -0.44, 0.64, 0.1, 0.48, -0.22, 0.66, 0.03]), 6);
        // The plaster.
        const p = (x + 0.38) * 0.87 + (v - 0.64) * 0.49, q = (v - 0.64) * 0.87 - (x + 0.38) * 0.49;
        if (f < 0.1) raise(rect(p, q, 0.23, 0.11, 0.05), 0.05, 5);
      }
    }
  }
  // Leaves in a bunch at the top left corner.
  if (x < -0.4 && v > 0.3) {
    const p = x + 0.86, q = v - 0.82, w = n - 0.2;
    let d = ball(p, q, w - 0.04, 0.1);
    for (const [a, b, c] of [[-0.14, 0.08, 0], [0.04, 0.16, 0], [0.17, 0.04, 0.02], [-0.1, -0.13, 0.04], [0.09, -0.12, 0.06]]) d = min(d, egg(p - a, q - b, w - c, 0.13, 0.12, 0.1));
    add(d, 4);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { plaster: '#f4f2ee', eye: '#f4f2ee' } });

// --- KrakenKap: BuBloe ---------------------------------------------------------------------------------------------------
// A lump with a skull pulled down over its head like a hat. Two gloved hands reach round from the back, one at the skull and
// one at the lip, and hold the mouth wide open.

const BUBLOE_SKULL = [-0.92, 0.5, -0.9, 0.84, -0.7, 1.06, 0.2, 1.1, 0.56, 0.98, 0.64, 0.7, 0.58, 0.5, 0.4, 0.4, 0.33, 0.18, 0.17, 0.18, 0.15, 0.32, 0.1, 0.1, -0.08, 0.05, -0.11, 0.24, -0.16, 0.04, -0.36, 0.0, -0.4, 0.22, -0.46, 0.12, -0.62, 0.16, -0.66, 0.36];
const BUBLOE_MOUTH = [-0.66, -0.26, -0.3, -0.24, 0.12, -0.12, 0.5, 0.04, 0.8, 0.26, 0.9, 0.1, 0.74, -0.24, 0.42, -0.54, 0.02, -0.62, -0.42, -0.52];
const BUBLOE_STAR = Array.from({ length: 20 }, (_, i) => { const k = i >> 1, r = k % 2 ? 0.1 : 0.25; return i % 2 ? r * cos(k * PI / 5 + 0.15) : r * sin(k * PI / 5 + 0.15); });

model('8fc87442', 'KrakenKap', 'BuBloe', 'body lip skull socket fang tooth mouth tongue star glove cuff drip splat', { lip: 'body', fang: 'skull', socket: 'skull', tongue: 'mouth', cuff: 'glove', splat: 'body', star: 'tongue' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.36, 1.22, 0.36, 0.34), 0);
  if (dist() > 0.7) return dist() - 0.45;
  // Arms: out of the back, round the sides.
  if (ax > 0.5) {
    if (x < 0) melt(tube(x, v, n, [-0.92, 0.5, -0.1, 0.13, -1.02, 0.12, 0.06, 0.14, -1.0, -0.3, 0.14, 0.15, -0.86, -0.42, 0.28, 0.13]), 0.05, 1);
    else melt(tube(x, v, n, [0.72, 0.36, 0.34, 0.13, 0.96, 0.32, 0.2, 0.15, 1.06, 0.0, 0.16, 0.13, 1.02, -0.4, 0.18, 0.14, 0.88, -0.62, 0.3, 0.13]), 0.05, 1);
  }
  if (n > -0.35) {
    const s = poly(x, v, BUBLOE_SKULL);
    if (n > 0.02) {
      // The mouth, a slot that climbs to the right, with a ridge below it.
      const m = poly(x, v, BUBLOE_MOUTH);
      melt(tube(x, v, n, [-0.66, -0.3, 0.32, 0.08, -0.44, -0.58, 0.4, 0.085, 0.02, -0.68, 0.42, 0.085, 0.46, -0.6, 0.4, 0.085, 0.78, -0.3, 0.32, 0.08]), 0.08, 0);
      carve(max(m, 0.12 - n), 0.05, 6);
      if (m < 0.1) {
        add(smax(m + 0.02, hypot((x - 0.08) * 0.7, v + 0.4, (n - 0.1) * 1.4) - 0.24, 0.05), 7);
        add(smax(poly(x - 0.08, v + 0.36, BUBLOE_STAR), abs(n - 0.32) - 0.08, 0.03), 8);
      }
      // Upper lip, thick as an arm, with a row of small teeth hung under it.
      melt(tube(x, v, n, [-0.64, -0.16, 0.38, 0.11, 0, 0.0, 0.46, 0.125, 0.48, 0.2, 0.42, 0.13, 0.9, 0.42, 0.24, 0.13]), 0.04, 1);
      const c = v + 0.18 - 0.33 * x - 0.12 * x * x, i = clamp(round((x - 0.04) / 0.115), -4, 4), u = x - 0.04 - i * 0.115;
      add(smax(rect(u, c, 0.054, 0.085, 0.025), abs(n - 0.4) - 0.07, 0.03), 5);
    }
    // The skull: a thick plate with four long teeth.
    if (s < 0.3) {
      raise(s, 0.11, material() === 3 ? 3 : 2, 0.08);
      if (material() === 2) {
        paint(max(v - 0.3 - 0.12 * x, -n), 4);
        carve(egg(x + 0.5, v - 0.63, n - 0.42, 0.115, 0.13, 0.2), 0.03, 3);
        carve(egg(x - 0.12, v - 0.76, n - 0.32, 0.18, 0.18, 0.2), 0.03, 3);
        carve(egg(abs(x + 0.2) - 0.06, v - 0.53, n - 0.5, 0.04, 0.07, 0.16), 0.02, 3);
      }
    }
    if (n > 0) {
      // Left hand, fingers spread up the skull.
      if (x < -0.2) {
        add(egg(x + 0.78, v + 0.1, n - 0.44, 0.19, 0.19, 0.13), 9);
        for (const [a, b, r] of [[-0.93, 0.36, 0.068], [-0.77, 0.4, 0.072], [-0.61, 0.32, 0.07], [-0.46, 0.08, 0.068]]) melt(limb(x, v, n, a * 0.35 - 0.5, 0.0, 0.5, a, b, 0.5, 0.075, r), 0.02, 9);
        add(limb(x, v, n, -0.88, -0.33, 0.36, -0.76, -0.29, 0.44, 0.13, 0.12), 10);
      } else if (x > 0.3) {
        // Right hand, hooked over the lower lip.
        add(egg(x - 0.74, v + 0.46, n - 0.46, 0.2, 0.18, 0.14), 9);
        for (const [a, b, r] of [[0.52, -0.28, 0.068], [0.66, -0.18, 0.07], [0.81, -0.16, 0.07], [0.95, -0.24, 0.062]]) melt(limb(x, v, n, a * 0.6 + 0.29, -0.42, 0.5, a, b, 0.5, 0.075, r), 0.02, 9);
        add(limb(x, v, n, 0.72, -0.7, 0.42, 0.94, -0.62, 0.32, 0.11, 0.12), 10);
      }
      // What runs over the lip, and a blot at the bottom.
      if (v < -0.4) {
        raise(min(line(x, v, -0.62, -0.54, 0.04, -0.7, 0.085), line(x, v, -0.6, -0.56, -0.56, -0.98, 0.085), line(x, v, -0.32, -0.66, -0.3, -0.84, 0.07), line(x, v, -0.06, -0.7, -0.04, -0.92, 0.065)), 0.045, 11, 0.06);
        raise(min(line(x, v, 0.14, -0.96, 0.44, -0.84, 0.075), disc(x - 0.3, v + 0.94, 0.14, 0.09)), 0.05, 12, 0.05);
      }
    }
  }
  if (dist() < 0.05 && material() === 2) swell(0.02 * (noise(x * 14, y * 14, z * 14, 4) - 0.5));
  return max(dist(), -z);
}, { step: 0.55, defaults: { tooth: '#f4f2ee', mouth: '#2a2228', drip: '#f0a030' } });

// --- MUBAI: Pilot Duck ---------------------------------------------------------------------------------------------------
// A duck in a flying helmet, goggles pushed up on its forehead. One eye is a spiral and the other a cross, and the wide bill
// sits on a scarf that fills the front.

model('667f2c75', 'MUBAI', 'Pilot Duck', 'body face eye spiral eye2 cross bill scarf goggle rim lens pad tag', { rim: 'goggle', eye2: 'eye', cross: 'spiral', pad: 'body', tag: 'pad', scarf: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.14, 0.3, 0.22), 0);
  if (dist() > 0.75) return dist() - 0.5;
  // Ear pads and tags on the sides, the goggle strap with its buckle behind them.
  if (ax > 0.7) {
    const s = ax - 0.99 + 0.1 * z;
    add(smax(disc(y + 0.12, z - 0.48, 0.32, 0.3), abs(s) - 0.06, 0.04), 11);
    carve(max(abs(disc(y + 0.12, z - 0.48, 0.32, 0.3) - 0.035) - 0.012, -0.02 - s), 0.02, 0);
    add(box(ax - 0.95, y + 0.7, z - 0.3, 0.05, 0.075, 0.12, 0.03), 12);
    add(smax(rect(y - 0.5, z - 0.72, 0.13, 0.42, 0.04), abs(s) - 0.08, 0.04), 8);
    add(box(ax - 0.95, y - 0.5, z - 0.6, 0.1, 0.17, 0.12, 0.04), 8);
  }
  if (n > -0.3) {
    // The face, a pale dome in the opening of the helmet.
    if (n > 0) {
      const f = disc(x, v - 0.1, 0.76, 0.62);
      melt(hypot(f - 0.05, n - 0.3) - 0.07, 0.06, 0);
      add(smax(egg(x, v - 0.1, n - 0.12, 0.76, 0.64, 0.4), f, 0.03), 1);
      // Eyes: painted buttons set in soft hollows.
      if (v > -0.3) {
        carve(egg(ax - 0.36, v - 0.16, n - 0.7, 0.25, 0.27, 0.24), 0.08, 1);
        const p = ax - 0.36, q = v - 0.16, e = disc(p, q, 0.215, 0.25);
        if (x < 0) {
          add(smax(e, abs(n - 0.42) - 0.06, 0.03), 2);
          const r = hypot(p, q * 0.85), a = atan2(q, x + 0.36) / (2 * PI), t = r / 0.095 - a;
          if (material() === 2 && r < 0.18 && t - floor(t) < 0.48) paint(-1, 3);
        } else {
          add(smax(e, abs(n - 0.42) - 0.06, 0.03), 4);
          if (material() === 4) paint(min(line(p, q, -0.075, -0.085, 0.075, 0.085, 0.034), line(p, q, -0.075, 0.085, 0.075, -0.085, 0.034)), 5);
        }
      }
      // Scarf in folds below the bill.
      melt(egg(x, v + 0.64, n - 0.22, 0.78, 0.46, 0.32), 0.02, 7);
      if (material() === 7 && dist() < 0.06) swell(0.025 * sin(v * 26 + 5 * x * x + 1.5 * x));
      // The bill: a broad plate sloping out to a rolled edge, its ends turned up.
      const b = v + 0.34 + 0.14 * smooth(0.12, 0.5, ax) - 0.09 * smooth(0.55, 0.78, ax), d = disc(x, b, 0.77, 0.23), h = 0.5 - 0.5 * (b - 0.1) - 0.2 * x * x;
      add(smax(d, abs(n - h + 0.12) - 0.14, 0.06) * 0.85, 6);
      melt((hypot(d + 0.01, n - h) - 0.055) * 0.85, 0.05, 6);
    }
    // Goggles.
    const gx = ax - 0.4, gv = v - 0.82, r = hypot(gx, gv);
    melt(limb(ax, v, n, 0, 0.78, 0.2, 0.3, 0.8, 0.2, 0.1, 0.12), 0.03, 8);
    add(smax(r - 0.33, abs(n - 0.2) - 0.18, 0.06), 8);
    melt(limb(ax, v, n, 0.6, 0.7, 0.2, 0.92, 0.6, -0.06, 0.16, 0.12), 0.05, 8);
    add(hypot(r - 0.255, n - 0.4) - 0.075, 9);
    add(smax(r - 0.24, hypot(r, n - 0.1) - 0.32, 0.02), 10);
  }
  return dist();
}, { step: 0.6, defaults: { lens: '#1a1b22', bill: '#f0a848' } });

// --- MUBAI: BB-Bear v2 ---------------------------------------------------------------------------------------------------
// The bear again, buttoned into a hooded suit: a wide furry face in the round of the hood, a bottle held in both paws
// and two soles sticking out below.

model('39f11f54', 'MUBAI', 'BB-Bear v2', 'body fur ear inner muzzle nose ring eye bottle lid sole', { ear: 'fur', inner: 'muzzle', ring: 'fur', sole: 'muzzle', lid: 'bottle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.28, 1.14, 0.28, 0.28), 0);
  if (dist() > 0.75) return dist() - 0.5;
  if (n > -0.4) {
    // Ears push out through the corners of the hood.
    if (v > 0.3) {
      const e = hypot(ax - 0.86, v - 0.78);
      add(smax(e - 0.21, abs(n - 0.06) - 0.11, 0.1), 2);
      carve(egg(ax - 0.87, v - 0.79, n - 0.22, 0.13, 0.13, 0.12), 0.03, 3);
    }
    if (n > -0.1) {
      const f = disc(x, v - 0.26, 0.76, 0.54);
      melt(egg(x, v - 0.28, n - 0.02, 0.96, 0.76, 0.4), 0.1, 0);
      melt(hypot(f - 0.07, n - 0.3) - 0.11, 0.06, 0);
      {
        carve(max(f, 0.2 - n), 0.08, 0);
        add(smax(f + 0.01, egg(x, v - 0.26, n - 0.06, 0.8, 0.6, 0.4), 0.05), 1);
        if (material() === 1 && dist() < 0.05) { const a = atan2(v - 0.2, x); swell(0.03 * (noise(a * 13, hypot(x, v - 0.2) * 8, 1, 3) - 0.5) * smooth(0.25, 0.6, hypot(x, v - 0.2))); }
        const p = ax - 0.31, q = v - 0.4;
        add(egg(p, q, n - 0.42, 0.135, 0.15, 0.08), 6);
        paint(max(disc(p - 0.01, q, 0.09, 0.115), 0.44 - n), 7);
        // Muzzle in two soft halves, the nose on top.
        add(smin(egg(x, v - 0.0, n - 0.4, 0.43, 0.27, 0.25), egg(x, v - 0.16, n - 0.42, 0.24, 0.18, 0.22), 0.14), 4);
        if (material() === 4 && n > 0.5) carve(max(ax - 0.004, v - 0.24), 0.03, 4);
        add(egg(x, v - 0.32, n - 0.58, 0.17, 0.09, 0.12), 5);
      }
      if (v < 0.1) {
        // Sleeves, paws, soles.
        melt(limb(ax, v, n, 0.94, -0.24, 0.08, 0.68, -0.46, 0.34, 0.2, 0.2), 0.03, 0);
        add(egg(ax - 0.41, v + 0.47, n - 0.48, 0.17, 0.21, 0.19), 1);
        add(egg(ax - 0.5, v + 0.8, n - 0.32, 0.31, 0.21, 0.24), 1);
        add(egg(ax - 0.5, v + 0.81, n - 0.46, 0.265, 0.175, 0.14), 10);
        if (material() === 1 && dist() < 0.04) swell(0.02 * (noise(x * 16, v * 9, n * 9, 6) - 0.5));
        // The bottle, wider at the bottom.
        const w = 0.23 - 0.16 * (v + 0.52);
        add(smax(max(abs(x) - w, abs(v + 0.54) - 0.27) * 0.96, abs(n - 0.5) - 0.24 + 0.8 * x * x, 0.14), 8);
        add(egg(x, v + 0.23, n - 0.6, 0.15, 0.1, 0.13), 9);
      }
    }
  }
  // Creases where the suit gathers on the flanks.
  if (ax > 0.85 && dist() < 0.06 && material() === 0) swell(0.03 * smooth(0.6, 0.2, z) * sin(z * 16 + y * 5));
  return dist();
}, { step: 0.6, defaults: { eye: '#23262c', nose: '#26292f', muzzle: '#f4f2f0' } });

// --- MUBAI: Vesalius -----------------------------------------------------------------------------------------------------
// A sour face behind two frosted rings, a cap with its peak turned up over them and HELLO written on the front of it.

const VESALIUS_WORD = [[-0.5, 0, -0.5, 0.26], [-0.34, 0, -0.34, 0.26], [-0.5, 0.13, -0.34, 0.13], [-0.22, 0.09, -0.06, 0.09], [-0.06, 0.09, -0.08, 0.17], [-0.08, 0.17, -0.2, 0.17], [-0.2, 0.17, -0.22, 0.04], [-0.22, 0.04, -0.07, 0], [0.07, 0, 0.07, 0.26], [0.19, 0, 0.19, 0.26], [0.32, 0.03, 0.32, 0.15], [0.32, 0.15, 0.47, 0.15], [0.47, 0.15, 0.47, 0.03], [0.47, 0.03, 0.32, 0.03]];

model('27437161', 'MUBAI', 'Vesalius', 'body face ring lens cross brim cap word edge panel tab frown', { frown: 'face', brim: 'body', cap: 'body', panel: 'cap', tab: 'ring', edge: 'cap', word: 'edge' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.14, 1.1, 0.3, 0.16), 0);
  // The cap: a dome over the back half with a tab above a separate panel on each side.
  if (y > -0.1) {
    add(smax(cap(x, y, z, 0.86, 0.34, 0, 1.36) - 0.02, 0.24 - y, 0.06), 6);
    if (material() === 6) { paint(z - 0.86, 10); paint(z - 0.66, 9); }
    if (ax > 0.6) carve(max(abs(z - 0.66) - 0.012, 0.2 - y, 0.05 - dist() - 0.09), 0.03, material());
  }
  if (n > 0) {
    // Face plate, drawn down at the corners of the mouth.
    const f = poly(ax, v, [0, 0.34, 0.66, 0.34, 0.82, 0.08, 0.82, -0.36, 0.68, -0.68, 0.4, -0.82, 0, -0.82]);
    melt(hypot(f - 0.07, n - 0.26) - 0.08, 0.08, 0);
    add(smax(f, n - 0.42 + 0.12 * ax * ax, 0.1), 1);
    if (f < 0.1) {
      melt(egg(x, v + 0.1, n - 0.32, 0.5, 0.26, 0.24), 0.12, 1);
      melt(egg(x, v + 0.56 + 0.3 * x * x, n - 0.28, 0.6, 0.2, 0.22), 0.14, 1);
      const m = v + 0.2 + 0.56 * ax;
      if (n > 0.2) sink(max(abs(m) - 0.022, ax - 0.56), 0.05, 11, 0.04);
      add(box(x, v - 0.1, n - 0.5, 0.13, 0.15, 0.16, 0.05), 1);
    }
    // Rings like iced biscuits round dark lenses, the left one dripping.
    const p = ax - 0.43, q = v - 0.12, r = hypot(p, q), a = atan2(q, p);
    if (r < 0.5) {
      const R = 0.345 + 0.018 * sin(a * 7 + (x < 0 ? 1 : 0)) + 0.012 * sin(a * 11);
      add(smax(r - R, abs(n - 0.46) - 0.12, 0.08), 2);
      add(hypot(r - 0.245, n - 0.58) - 0.05, 2);
      carve(max(r - 0.205, 0.5 - n), 0.02, 3);
      add(smax(r - 0.145, abs(n - 0.5) - 0.03, 0.03), 3);
      if (x > 0 && material() === 3) paint(min(line(p, q, -0.08, 0, 0.08, 0, 0.026), line(p, q, 0, -0.08, 0, 0.08, 0.026)), 4);
    }
    if (x < 0) add(tube(x, v, n, [-0.5, -0.14, 0.5, 0.05, -0.52, -0.25, 0.47, 0.04, -0.52, -0.3, 0.46, 0.055]), 2);
  }
  // The peak, a bent plate from one side to the other.
  if (z > 0.6) {
    const top = 1.24 + 0.36 * (0.35 - y) - 0.46 * x * x, front = -0.1 + 0.42 * x * x;
    add(smax(max(ax - 0.95, front - y, y - 0.4) * 0.9, abs(z - top) * 0.78 - 0.045, 0.05), 5);
  }
  // The word, standing up from the front of the cap.
  if (z > 1.1 && y > 0.3) {
    let w = 9;
    for (const [a, b, c, d] of VESALIUS_WORD) w = min(w, line(x * 0.86, y - 0.46, a, b, c, d, 0));
    raise(w - 0.085, 0.03, 8, 0.02);
    raise(w - 0.036, 0.035, 7, 0.02);
  }
  return dist();
}, { step: 0.55, defaults: { lens: '#1b1d24', cross: '#1b1d24' } });

// --- okeydokey studio: Froggo --------------------------------------------------------------------------------------------
// A frog made of almost nothing: a tall smooth key with two bumps on its front edge for eyes, sloping away behind.

const FROGGO_SPOTS = [[-0.42, 0.02, 0.13], [-0.12, 0.32, 0.09], [0.22, 0.2, 0.1], [0.46, 0.42, 0.11]];

model('106918d1', 'okeydokey studio', 'Froggo', 'body eye dot halo cheek nostril spot', { dot: 'body', halo: 'body', spot: 'body' }, (x, y, z) => {
  const ax = abs(x), t = max(0, y + 0.34), w = 1 - 0.23 * z;
  begin();
  const dip = 0.26 * smooth(0.34, 0, ax) * smooth(0.7, -0.3, y);
  const roof = (z - 1.62 + dip + 0.68 * t * t + 0.5 * max(0, ax - 0.42) ** 2) * (0.95 - 0.36 * clamp(t));
  const wall = smax(smax(ax - w, y - 1 + 0.06 * z, 0.3), (-y - 1 + 0.33 * z) * 0.95, 0.16);
  add(smax(smax(wall, roof, 0.34), -z, 0.04), 0);
  if (dist() < 0.05) {
    if (y < 0 && z > 0.6) {
      const q = (z - 1.24) * 0.78, e = hypot(ax - 0.37, q) - 0.2;
      paint(disc(ax - 0.56, q + 0.18, 0.125, 0.115), 4);
      paint(e, 3); paint(e + 0.055, 2); paint(e + 0.118, 1);
      paint(disc(ax - 0.085, q + 0.06, 0.035, 0.03), 5);
    }
    if (z > 0.6 && y > -0.3) for (const [a, b, r] of FROGGO_SPOTS) paint(disc(x - a, y - b, r * 1.15, r), 6);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#2a2a2c' } });

// --- okeydokey studio: Birdo ---------------------------------------------------------------------------------------------
// A gull shaped like a key: a tall egg of a head at the front, a low back behind it with a dark tip on each wing, and one
// long eyebrow.

const birdoFront = (z) => -0.22 - 0.62 * sqrt(max(0, 1 - ((z - 0.95) / 1.02) ** 2));

model('ff98665f', 'okeydokey studio', 'Birdo', 'body head brow eye beak cheek wing', { head: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // A low key whose back falls away, and the head growing up out of the front of it.
  add(smax(smax(smax(ax - 1 + 0.18 * z, y - 1 + 0.06 * z, 0.24), (-y - 1 + 0.17 * z) * 0.98, 0.2), (z - 1.1 + 0.42 * max(0, y + 0.1) + 0.2 * x * x) * 0.88, 0.24), 0);
  melt(egg(x, y + 0.22, z - 0.95, 0.74, 0.62, 1.02), 0.3, 0);
  // Folded wings, a swelling on each side with a dark tip.
  melt(egg(ax - 0.84, y - 0.44, z - 0.46, 0.1, 0.46, 0.24), 0.12, 0);
  if (dist() < 0.05) {
    if (y > 0.3 && ax > 0.6) paint(rect(y - 0.66, z - 0.52, 0.23, 0.2, 0.12), 6);
    paint(max(1.0 - 0.1 * smooth(0.6, 0, ax) - z, hypot(x, y + 0.22) - 0.8), 1);
  }
  if (y < -0.2 && z > 0.8) {
    if (z < 1.75) raise(tube(x, z, 0, [-0.4, 1.62, 0, 0.026, -0.16, 1.53, 0, 0.045, 0.36, 1.5, 0, 0.06]), 0.03, 2, 0.02);
    raise(disc(ax - 0.28, z - 1.27, 0.07, 0.08), 0.02, 3, 0.02);
    if (dist() < 0.04) paint(disc(ax - 0.48, z - 1.1, 0.105, 0.1), 5);
    const b = birdoFront(1.2);
    add(limb(x, y, z, 0, b + 0.05, 1.26, 0, b - 0.12, 1.12, 0.16, 0.07), 4);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#3a3438', brow: '#38323a', beak: '#f4c040' } });

// --- okeydokey studio: Gus -----------------------------------------------------------------------------------------------
// A ghost the shape of a key with two stubs for arms, balancing a pumpkin on its head.

model('2caef320', 'okeydokey studio', 'Gus', 'body eye cheek pumpkin stem rib', { rib: 'body' }, (x, y, z) => {
  const ax = abs(x), h = clamp(z / 1.36), w = 0.97 - 0.36 * h - 0.2 * h * h;
  begin();
  add(smax(smax(smax(ax - w, abs(y) - w, 0.26) * 0.93, z - 1.36, 0.36), -z, 0.04), 0);
  if (z < 1.3) {
    melt(limb(ax, y, z, 0.66, -0.52, 0.76, 0.9, -0.72, 0.84, 0.17, 0.115), 0.16, 0);
    if (y < 0) {
      const f = -w;
      add(ball(ax - 0.24, y - f - 0.01, z - 0.98, 0.095), 1);
      if (dist() < 0.05) {
        paint(disc(ax - 0.43, z - 0.84, 0.105, 0.075), 2);
        paint(min(line(x, z, 0, 0.3, 0, 0.62, 0.05), line(ax, z, 0.17, 0.56, 0.31, 0.62, 0.045), line(ax, z, 0.17, 0.36, 0.31, 0.32, 0.045)), 5);
      }
    }
  }
  if (z > 1.1) {
    const r = hypot(x, y), a = atan2(x, -y), k = a * 7 / (2 * PI), c = abs(k - round(k) ) * 2;
    add(egg(x, y, z - 1.52, 0.47, 0.47, 0.31) + 0.05 * smooth(0.3, 0, c) * smooth(0, 0.3, r) + 0.06 * smooth(0.2, 0, r), 3);
    add(tube(x, y, z, [0, 0, 1.78, 0.2, 0, 0.0, 1.92, 0.11, 0.03, 0.0, 2.06, 0.06]) + 0.02 * cos(a * 5) * smooth(1.9, 1.75, z), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1e2026', pumpkin: '#f08c38', stem: '#a8c8a0' } });

// --- SM caps: SM X GSK - Lion dance -------------------------------------------------------------------------
// A calm little face with dots for eyes under the dancing lion's head: big ringed eyes, two gems, rolled curls, a furry lip and paws.

const LIONDANCE_BROW = [0.1, 0.5, 0.62, 0.07, 0.2, 0.76, 0.58, 0.12, 0.46, 0.9, 0.5, 0.15, 0.76, 0.82, 0.4, 0.14, 0.92, 0.6, 0.32, 0.13, 1.0, 0.36, 0.28, 0.1];
const LIONDANCE_FRINGE = [0, 0.23, 0.55, 0.11, 0.34, 0.18, 0.54, 0.11, 0.66, 0.08, 0.44, 0.12, 0.94, 0.12, 0.3, 0.1];
const LIONDANCE_LIP = [-0.54, -0.5, 0.52, 0.07, -0.33, -0.69, 0.6, 0.12, 0, -0.75, 0.62, 0.14, 0.33, -0.69, 0.6, 0.12, 0.54, -0.5, 0.52, 0.07];

model('7d97b593', 'SM caps', 'SM X GSK - Lion dance', 'body ring pupil spark nose gem stone fang face look curl lip tusk paw nail robe', {
  gem: 'body', stone: 'spark', curl: 'body', lip: 'body', tusk: 'fang', paw: 'fang', nail: 'body', robe: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.15, 0.26, 0.18), 15);
  if (dist() > 0.9) return dist() - 0.65;
  if (dist() < 0.05 && v < 0) swell(0.05 * scales(n > 0.2 ? x : y, n > 0.2 ? v : z, 0.24, 0.17) - 0.02);
  if (n > -0.5) {
    // The lion's head, widest over the eyes.
    add(box(x, v - 0.46, n - 0.12, 0.96 - 0.1 * smooth(0.3, 0, v), 0.44, 0.42, 0.28), 0);
    // The face below it: smooth, broad, nearly flat.
    add(smax(egg(x, v + 0.24, n - 0.14, 0.64, 0.66, 0.5), v - 0.22, 0.04), 8);
    if (n > 0) {
      if (v > 0.1) melt(tube(ax, v, n, LIONDANCE_BROW), 0.1, 0);
      if (v < 0.6) melt(tube(ax, v, n, LIONDANCE_FRINGE), 0.1, 0);
      if (material() === 0 && dist() < 0.05) swell(0.014 * sin(hypot(ax - 0.44, v - 0.46) * 44 + 1.5 * sin(v * 9)));
      const p = ax - 0.44, q = v - 0.47;
      carve(egg(p, q, n - 0.7, 0.29, 0.27, 0.2), 0.05, 0);
      add(egg(p, q, n - 0.46, 0.27, 0.25, 0.2), 1);
      if (material() === 1 && dist() < 0.05) {
        paint(disc(p + 0.02, q, 0.19, 0.19), 2);
        paint(min(disc(x - 0.42 * sign(x) - 0.03, v - 0.59, 0.08), disc(x - 0.42 * sign(x) + 0.05, v - 0.35, 0.055)), 3);
      }
      // Nose with two curled wings, a small gem on the bridge and a big one with a frilled setting on the crown.
      add(min(egg(x, v - 0.33, n - 0.7, 0.115, 0.14, 0.14), egg(ax - 0.13, v - 0.4, n - 0.66, 0.085, 0.065, 0.08)), 4);
      add(egg(x, v - 0.62, n - 0.58, 0.115, 0.115, 0.1), 5);
      add(egg(x, v - 0.62, n - 0.66, 0.06, 0.06, 0.07), 6);
      const g = egg(x, v - 0.94, n - 0.48, 0.2, 0.18, 0.18);
      add(g < 0.1 ? g - 0.014 * sin(atan2(v - 0.94, x) * 11) : g, 5);
      add(egg(x, v - 0.94, n - 0.62, 0.115, 0.105, 0.12), 6);
      add(limb(ax, v, n, 0.55, 0.06, 0.56, 0.53, -0.09, 0.6, 0.085, 0.045), 7);
      if (v < 0.1) {
        // Two dots and a shallow bar for a mouth.
        const e = disc(ax - 0.22, v + 0.12, 0.11, 0.125);
        if (e < 0.05) raise(e, 0.018, 9);
        if (hypot(x, v + 0.36) < 0.35) carve(max(line(x, v, -0.13, -0.38, 0.13, -0.38, 0.052), 0.53 - n), 0.015, 8);
        if (ax > 0.3) {
          const up = v > -0.3 + 0.5 * (ax - 0.8), cx = ax - (up ? 0.86 : 0.7), cy = v + (up ? 0.1 : 0.42);
          add(min(coil(cx, cy, n - 0.38, 0.205, 1.6, 0.075, up ? 0.2 : 0.7), egg(cx, cy, n - 0.28, 0.225, 0.225, 0.1)), 10);
        }
        if (v < -0.2) { const l = tube(x, v, n, LIONDANCE_LIP); add(l < 0.1 ? l - 0.011 * sin(v * 50 + 3 * sin(x * 5)) : l, 11); }
        add(limb(ax, v, n, 0.52, -0.6, 0.54, 0.47, -0.42, 0.64, 0.085, 0.04), 12);
        if (ax > 0.3 && v < -0.4) {
          add(egg(ax - 0.76, v + 0.86, n - 0.34, 0.24, 0.21, 0.24), 13);
          add(limb(every(ax - 0.72, 3, 0.135), v, n, 0, -0.8, 0.6, 0, -1.0, 0.52, 0.07, 0.05), 14);
        }
      }
    }
  }
  return dist();
}, { name: 'SM X GSK: Lion dance', step: 0.6, defaults: { ring: '#f4f2ee', fang: '#f6f4f0', spark: '#f6f4f0', pupil: '#17151a', face: '#f0ecea', look: '#17151a' } });

// --- SM caps: Blind Faith -----------------------------------------------------------------------------------
// A nun with a cloth bound over her eyes: an oval face in a tight wimple, a heavy veil falling in folds to the corners,
// a string of beads with a little cross under her chin.

const BLIND_CROSS = [-0.08, -1.02, 0.43, 0.035, -0.08, -1.24, 0.27, 0.035];

model('d30cff2c', 'SM caps', 'Blind Faith', 'body coif face lip band bead', { coif: 'body', lip: 'face', band: 'body', bead: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, q = v - 0.1;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.2, 0.24, 0.26), 0);
  if (dist() > 0.9) return dist() - 0.65;
  const e = disc(x, q, 0.57, 0.76);
  if (n > -0.5) {
    // The veil lies close round the head, then runs down over the shoulders.
    melt(egg(x, q, n - 0.04, 0.88, 0.98, 0.42), 0.34, 0);
    melt(hypot(e - 0.21, (n - 0.36) * 0.8) - 0.1, 0.16, 0);
  }
  if (dist() < 0.07) {
    // Folds follow the head at the top and fall to the corners below it.
    const r = hypot(x, q), k = smooth(-0.35, -0.75, q + 0.5 * max(0, ax - 0.6));
    swell((0.03 * sin(e * 34 + 1.6 * sin(atan2(x, q) * 2 + 0.7)) * (1 - k) + 0.045 * sin(atan2(x, q + 0.1) * 17 + 1.2 * sin(r * 6)) * k) * smooth(0.2, 0.34, e) * smooth(0.15, 0.4, z) * smooth(-0.35, 0.05, n));
  }
  if (n > 0) {
    carve(max(e - 0.09, 0.3 - n), 0.05, 0);
    // The wimple: two flat turns of cloth lying one on the other.
    add(hypot(max(0, abs(e - 0.09) - 0.045), n - 0.43 + 0.1 * x * x) - 0.06, 1);
    add(hypot(e - 0.035 + 0.02 * sin(atan2(x, q) * 3), n - 0.5 + 0.12 * x * x) - 0.045, 1);
    if (e < 0.12) {
      add(egg(x, q, n - 0.24, 0.6, 0.79, 0.33), 2);
      melt(limb(x, q, n, 0, 0.2, 0.55, 0, -0.13, 0.71, 0.05, 0.075), 0.07, 2);
      melt(egg(ax - 0.08, q + 0.14, n - 0.62, 0.055, 0.05, 0.05), 0.03, 2);
      melt(egg(x, q + 0.57, n - 0.46, 0.17, 0.11, 0.1), 0.08, 2);
      melt(egg(ax - 0.33, q + 0.16, n - 0.42, 0.17, 0.2, 0.12), 0.08, 2);
      add(limb(ax, q, n, 0, -0.32, 0.595, 0.17, -0.345, 0.54, 0.04, 0.022), 3);
      add(limb(ax, q, n, 0, -0.42, 0.585, 0.13, -0.4, 0.545, 0.05, 0.022), 3);
      // The cloth over the eyes, in three soft folds.
      const w = q - 0.2 + 0.1 * x, t = n - 0.24 - 0.33 * sqrt(max(0, 1 - (x / 0.64) ** 2 - (q / 0.88) ** 2));
      add(smax(max(abs(w) - 0.195 - 0.02 * sin(x * 7), e - 0.03), abs(t - 0.04) - 0.07 - 0.024 * sin(w * 32 + 2 * sin(x * 4)), 0.04), 4);
    }
    // Beads and cross.
    if (q < -0.5) {
      const a = atan2(x, -q), k = 0.095, i = clamp(round(a / k), -7, 7) * k;
      add(ball(x - 0.86 * sin(i), q + 0.99 * cos(i), n - 0.5 + 0.14 * i * i, 0.045), 5);
      add(min(tube(x, q, n, BLIND_CROSS), limb(x, q, n, -0.18, -1.11, 0.39, 0.02, -1.11, 0.39, 0.04)), 5);
    }
  }
  return dist();
}, { step: 0.6 });

// --- SM caps: Dudu ------------------------------------------------------------------------------------------
// A worried boar laid out on a plain key: cloven ears at the back corners, ring eyes, a drooping snout, two tusks, and a
// neckerchief tied on the front.

const DUDU_TUSK = [0.4, -0.4, 0.92, 0.07, 0.56, -0.36, 0.95, 0.105, 0.7, -0.2, 0.96, 0.1, 0.73, 0.0, 0.98, 0.07, 0.67, 0.14, 1.0, 0.02];
const DUDU_BOW = [0.08, 0.02, 0, 0.09, 0.32, 0.1, 0.03, 0.17, 0.62, 0.17, 0.02, 0.2, 0.8, 0.2, -0.02, 0.15];
const DUDU_TAIL = [0.08, -0.05, 0, 0.08, 0.3, -0.12, 0.02, 0.13, 0.56, -0.15, 0.01, 0.14, 0.7, -0.14, -0.02, 0.1];

const dudu = (bow) => (x, y, z) => {
  const ax = abs(x), zz = z - 0.1 * (y + 0.2);
  begin();
  add(cap(x, y, z, 0.66, 0.05, 0, 0.94), 0);
  add(smax(cap(x, y, z, 0.7, 0.07, 0, 1.0), 0.84 - z, 0.03), 1);
  if (z > 0.75) {
    // Ears folded like cloven hooves.
    const p = ax - 0.45, q = y - 0.6;
    add(egg(p, q, z - 1.12, 0.14, 0.13, 0.22), 2);
    carve(max(abs(p + 0.1 * (z - 1.1)) - 0.018, abs(y - 0.5) - 0.12, 1.02 - z), 0.02, 2);
    // Brows raised in the middle, twisted like cord.
    const b = limb(ax, y, z, 0.24, 0.42, 1.02, 0.44, 0.31, 1.02, 0.06, 0.055);
    add(b < 0.05 ? b - 0.01 * sin((ax - y) * 60) : b, 3);
    const m = hypot(x, y - 0.38), s = m - 0.075 - 0.02 * sin(atan2(y - 0.38, x) * 5);
    if (s < 0.1) raise(max(s, 0.028 - m), 0.012, 4, 0.01);
    // Eyes: flat rings with a bead pressed into them.
    const r = hypot(ax - 0.33, y - 0.09);
    add(smax(r - 0.17, abs(z - 1.02) - 0.06, 0.06), 5);
    add(egg(ax - 0.325, y - 0.09, z - 1.08, 0.075, 0.075, 0.04), 6);
    // Snout: a kidney with its ends hanging down.
    const u = y + 0.27 + 0.75 * x * x;
    add(egg(x, u, z - 1.02, 0.43, 0.225, 0.18) * 0.78, 7);
    carve(egg(ax - 0.145, u + 0.0, z - 1.2, 0.065, 0.09, 0.1), 0.02, 8);
    add(tube(ax, y, z, DUDU_TUSK), 9);
  }
  if (bow && y < -0.4) {
    // The neckerchief lies on the front slope.
    const w = (z - 0.64) * 0.95 - (y + 0.86) * 0.3, t = -(y + 0.86) * 0.95 - (z - 0.64) * 0.3 - 0.03;
    const f = 0.07 * abs(sin(atan2(w - 0.02 - 0.06 * ax, t + 0.08) * 3.2 + 1.3 * ax)) - 0.04, g = min(tube(ax, w, t, DUDU_BOW), tube(ax, w, t, DUDU_TAIL));
    add(g < 0.12 ? (g - f) * 0.8 : g - 0.03, 10);
    add(egg(x, w - 0.01, t - 0.1, 0.13, 0.22, 0.14) - 0.02 * sin(x * 46 + 1.5), 10);
  }
  return dist();
};

model('24230edf', 'SM caps', 'Dudu', 'body top ear brow mark eye pupil snout nostril tusk bow', {
  top: 'body', ear: 'top', mark: 'top', nostril: 'snout', tusk: 'brow',
}, dudu(true), { step: 0.7, defaults: { brow: '#26242a', eye: '#26242a', pupil: '#5aa0e0', bow: '#c8b09a' }, shapes: {
  bare: { map: dudu(false), of: (name) => name === 'Porco Rosso' },
} });

// --- Stone Keys: Goggles ------------------------------------------------------------------------------------
// A tall plain key with a pair of thick-rimmed glasses caught under the clear top, the temples folding down its sides.

const GOGGLES_LENS = [0.14, 0.34, 0.6, 0.4, 0.62, 0.18, 0.52, 0.0, 0.3, -0.04, 0.18, 0.06];

model('93cda8f', 'Stone Keys', 'Goggles', 'body shell frame lens swirl', { shell: 'body', frame: 'body', swirl: 'lens' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.72, 0.1, 0.03, 1.2), 0);
  if (dist() > 0.05) return dist();
  // The clear skin shows where the light catches the edges.
  const t = clamp(z / 1.2), w = 1 - 0.28 * t, cx = ax - w, cy = abs(y - 0.04 * t) - w;
  paint(max(-cx - 0.06, -cy - 0.06), 1);
  paint(z - 0.07, 1);
  if (z > 1.08) {
    paint(max(abs(max(cx, cy) + 0.02) - 0.035, 1.1 - z), 1);
    const l = poly(ax, y, GOGGLES_LENS) - 0.03;
    paint(min(l - 0.062, rect(x, y - 0.32, 0.2, 0.055, 0.02), line(ax, y, 0.55, 0.37, 0.8, 0.34, 0.055)), 2);
    paint(l, 3);
    if (l < 0) {
      const p = x - 0.385 * sign(x), q = (y - 0.17) * 1.1, r = hypot(p, q), a = atan2(q, p) / (2 * PI), k = r / 0.092 - a;
      paint(max(abs(k - round(k)) - 0.26, r - 0.21), 4);
    }
  } else if (ax > abs(y)) paint(line(y, z, 0.32, 1.12, 0.16, 0.86, 0.07), 2);
  return dist();
}, { step: 0.85 });

// --- Stone Keys: Bad Pig ------------------------------------------------------------------------------------
// A square pig with a smirk: a heavy brow, tiny eyes out at the edges, a round snout and a row of human teeth from cheek to cheek.

const BADPIG_TEETH = [[-0.62, 0.075, 0.12], [-0.48, 0.085, 0.15], [-0.31, 0.095, 0.17], [-0.12, 0.105, 0.185], [0.09, 0.11, 0.185], [0.29, 0.095, 0.17], [0.46, 0.085, 0.15], [0.61, 0.075, 0.12]];

model('bb730989', 'Stone Keys', 'Bad Pig', 'body snout muzzle eye tooth gum', { snout: 'body', muzzle: 'body', gum: 'muzzle' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.36, 1.26, 0.38, 0.32), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (n > 0) {
    // Brow and cheeks swell round the eyes.
    melt(egg(x, v - 0.66, n - 0.24, 0.72, 0.3, 0.24), 0.14, 0);
    melt(egg(ax - 0.62, v + 0.04, n - 0.3, 0.28, 0.24, 0.22), 0.12, 0);
    const c = v + 0.42 - 0.34 * x * x;
    paint(disc(x, v + 0.52, 0.84, 0.6) - 0.14 * noise(x * 6, v * 6, 1, 3), 2);
    // Upper lip and lower lip, open along the smile.
    melt(hypot(max(0, ax - 0.6), c - 0.12, n - 0.4 + 0.22 * x * x) - 0.12, 0.09, 2);
    melt(hypot(max(0, ax - 0.5), c + 0.31, n - 0.36 + 0.22 * x * x) - 0.1, 0.1, 2);
    carve(max(rect(x, c + 0.07, 0.72, 0.19 - 0.12 * x * x, 0.1), 0.34 - 0.22 * x * x - n), 0.03, 5);
    for (let i = 0; i < 8; i++) { const [a, r, h] = BADPIG_TEETH[i]; if (abs(x - a) < 0.2) add(egg(x - a, c + 0.03, n - 0.4 + 0.22 * a * a, r * 1.12, h, 0.11), 4); }
    // The snout, a thick disc with a dished end.
    const q = v - 0.15, d = disc(x, q, 0.5, 0.41);
    add(smax(d, abs(n - 0.46 - 0.12 * q) - 0.24, 0.16), 1);
    carve(egg(x, q, n - 0.79 - 0.12 * q, 0.4, 0.31, 0.1), 0.05, 1);
    carve(egg(ax - 0.17, q - 0.02, n - 0.74 - 0.12 * q, 0.115, 0.13, 0.14), 0.04, 1);
    // Eyes in soft sockets.
    carve(egg(ax - 0.69, v - 0.33, n - 0.54, 0.18, 0.14, 0.16), 0.07, 0);
    add(egg(ax - 0.69, v - 0.325, n - 0.37, 0.14, 0.105, 0.1), 3);
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- Stone Keys: City Pigeon --------------------------------------------------------------------------------
// A pigeon as a rounded block: bead eyes bulging from both sides, a craggy cere and a hooked beak hanging down the front.

const PIGEON_CERE = [[0, 0.24, 0.42, 0.22, 0.17, 0.16], [-0.11, 0.09, 0.5, 0.17, 0.17, 0.16], [0.12, 0.05, 0.5, 0.17, 0.19, 0.15], [0.02, 0.37, 0.36, 0.12, 0.1, 0.1]];

model('23aadd2', 'Stone Keys', 'City Pigeon', 'body rim eye cere beak', { rim: 'body', beak: 'cere' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.22, 0.36, 0.32), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (dist() < 0.06) swell(0.035 * (noise(x * 3, y * 3, z * 3, 6) - 0.5));
  // Eyes sit right on the edge, the right one a little larger.
  const R = x > 0 ? 0.21 : 0.185;
  melt(egg(ax - 0.8, v - 0.28, n - 0.12, 0.2, R + 0.1, R + 0.1), 0.08, 1);
  add(egg(ax - 0.93, v - 0.27, n - 0.2, R * 1.05, R * 1.08, R * 1.08), 2);
  if (n > 0) {
    for (const [a, b, c, p, q, r] of PIGEON_CERE) melt(egg(x - a, v - b, n - c, p, q, r), 0.04, 3);
    if (material() === 3 && dist() < 0.05) swell(0.03 * (noise(x * 9, v * 9, n * 9, 2) - 0.5));
    // The beak: a ridge along the top, the tip hooked over a short lower half.
    add(tube(x, v, n, [0, 0.02, 0.52, 0.15, 0.01, -0.2, 0.64, 0.165, 0.02, -0.42, 0.62, 0.13, 0.02, -0.58, 0.5, 0.06]), 4);
    add(limb(x, v, n, 0.01, -0.14, 0.42, 0.02, -0.46, 0.42, 0.13, 0.08), 4);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#17151a' } });

// --- Tech. Stoned. Amish.: Time -----------------------------------------------------------------------------
// An hourglass set into the top of the key: two thick plates, two thin posts, and the glass running down to a thread between them.

model('80572206', 'Tech. Stoned. Amish.', 'Time', 'body frame post glass sand pit', { frame: 'body', post: 'frame', glass: 'frame', sand: 'glass', pit: 'body' }, (x, y, z) => {
  const ax = abs(x), h = 1.08;
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0, h), 0);
  if (z > 0.7) {
    const q = y - 0.05, i = 0.06 + 0.66 * max(0, sqrt(q * q + 0.012) - 0.1);
    paint(max(rect(x, q, 0.68, 0.7, 0.06), 1.0 - z), 1);
    carve(max(rect(x, q, 0.51, 0.52, 0.04), h - 0.2 - z), 0.02, 5);
    add(limb(ax, q, z, 0.435, -0.55, h - 0.08, 0.435, 0.55, h - 0.08, 0.075), 2);
    // Glass, round in section, with the sand heaped in its lower half.
    const g = max((ax - i) * 0.7, h - 0.24 - z, abs(q) - 0.54);
    add(smax(g, z - h + 0.03 + 0.12 * min(1, (ax / i) ** 2), 0.04), 3);
    if (material() === 3) paint(max(ax - 0.03 + 0.46 * (q + 0.02), q - 0.03), 4);
    // Plates.
    add(box(x + 0.01, q - 0.58, z - h + 0.03, 0.7, 0.135, 0.13, 0.07), 1);
    add(box(x - 0.01, q + 0.6, z - h + 0.03, 0.68, 0.125, 0.13, 0.07), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Tech. Stoned. Amish.: Digman v1 ------------------------------------------------------------------------
// A smooth round dome on a thin square slab, two tall eyes and a wide mouth like a bill.

model('9a971c43', 'Tech. Stoned. Amish.', 'Digman v1', 'body eye lip', { eye: 'body', lip: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(box(x, y, z - 0.18, 0.98, 0.98, 0.2, 0.03), 0);
  melt(limb(x, y, z, 0, 0.16, 0.2, 0, 0.16, 0.82, 0.78, 0.77), 0.06, 0);
  if (y < 0) {
    const Q = z - 1.22, P = y + 0.52, u = P * 0.82 - Q * 0.57, w = Q * 0.82 + P * 0.57;
    add(egg(ax - 0.29, u + 0.0, w, 0.12, 0.1, 0.27), 1);
    // The mouth, corners a little higher than the middle.
    const m = z - 0.8 - 0.22 * x * x, b = y + 0.68 - 0.34 * x * x;
    add(egg(x, b, m, 0.47, 0.2, 0.14), 2);
    if (material() === 2) carve(max(abs(m - 0.03) - 0.014, ax - 0.36, y + 0.74), 0.02, 2);
  }
  return max(dist(), -z);
}, { step: 0.85 });

// --- Tech. Stoned. Amish.: Digman v2.5 ----------------------------------------------------------------------
// The dome again, higher, on a deep sloping foot, with narrow eyes set close and a small full pout.

model('d17ebbb7', 'Tech. Stoned. Amish.', 'Digman v2.5', 'body foot eye lip', { foot: 'body', eye: 'body', lip: 'foot' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.02, 0, 0.58), 1);
  if (dist() < 0.05) swell(0.025 * (noise(x * 4, y * 4, z * 4, 7) - 0.5));
  melt(limb(x, y, z, 0, 0.12, 0.4, 0, 0.12, 0.98, 0.78, 0.78), 0.04, 0);
  if (y < 0) {
    const Q = z - 1.42, P = y + 0.53, u = P * 0.84 - Q * 0.54, w = Q * 0.84 + P * 0.54;
    // Each eye bulges out of a shallow rim.
    melt(hypot(max(0, disc(ax - 0.225, w, 0.115, 0.29)), u - 0.0) - 0.05, 0.05, 0);
    add(egg(ax - 0.225, u + 0.03, w + 0.02, 0.085, 0.09, 0.225), 2);
    const m = z - 1.0, b = y + 0.68 - 0.3 * x * x;
    add(egg(x, b, m - 0.05 + 0.25 * x * x, 0.37, 0.2, 0.12), 3);
    add(egg(x, b, m + 0.09 - 0.3 * x * x, 0.33, 0.21, 0.115), 3);
  }
  return max(dist(), -z);
}, { step: 0.85 });

// --- Unbranded.caps: Symmetry -------------------------------------------------------------------------------
// Parts of faces strewn over a low rounded pyramid: three eyes, two ears, a nose, a mouth with its tongue out, square tabs round the sides.

/** Where a part sits: its middle, the way it looks, its turn. Gives the three axes to measure it along. */
const symmetryPlace = (px, py, pz, nx, ny, nz, turn) => {
  const l = hypot(nx, ny, nz), a = nx / l, b = ny / l, c = nz / l, r = hypot(a, c), k = cos(turn), s = sin(turn);
  const u = [c / r, 0, -a / r], w = [(-a * b) / r, r, (-b * c) / r];
  return [px, py, pz, ...u.map((e, i) => k * e + s * w[i]), ...w.map((e, i) => k * e - s * u[i]), a, b, c];
};
const SYMMETRY_EYES = [[symmetryPlace(-0.4, 0.42, 1.02, -0.3, -0.3, 1, 0.05), 1, 0.37, 0.11], [symmetryPlace(0.18, -0.06, 1.05, 0.08, -0.45, 1, 0.12), 2, 0.33, 0.095], [symmetryPlace(0.26, 0.68, 0.98, 0.1, 0.05, 1, -0.1), 3, 0.29, 0.1]];
const SYMMETRY_MOUTH = symmetryPlace(-0.38, -0.55, 0.84, -0.3, -0.85, 0.8, -0.42);
const SYMMETRY_EARS = [[symmetryPlace(-0.72, 0.66, 0.78, -0.7, -0.1, 0.8, -0.5), 4, 0.2], [symmetryPlace(0.56, -0.62, 0.74, 0.4, -0.85, 0.7, 0.6), 5, 0.25]];
const SYMMETRY_TABS = [[-0.62, 0.36, 0.3], [-0.2, 0.42, -0.2], [0.18, 0.36, 0.25], [0.5, 0.33, -0.1], [0.82, 0.38, 0.35]];
const SYMMETRY_NOSE = symmetryPlace(0.7, 0.26, 0.96, 0.4, -0.3, 1, 0.24);
let symU = 0, symV = 0, symN = 0;
const symmetryAt = (f, x, y, z) => { const p = x - f[0], q = y - f[1], r = z - f[2]; symU = p * f[3] + q * f[4] + r * f[5]; symV = p * f[6] + q * f[7] + r * f[8]; symN = p * f[9] + q * f[10] + r * f[11]; };

model('a518d0b1', 'Unbranded.caps', 'Symmetry', 'body eyel eyer nose eara earb mouth tongue tooth iris pit tab', {
  eyel: 'body', eyer: 'eyel', nose: 'eyel', eara: 'eyel', earb: 'eara', mouth: 'eyel', tongue: 'mouth', tooth: 'mouth', iris: 'eyel', pit: 'body', tab: 'body',
}, (x, y, z) => {
  begin();
  add(smax(cap(x, y, z, 0.6, 0.24, 0, 1.04), hypot(x * 0.77, y * 0.77, z) - 1.12, 0.2), 0);
  if (dist() > 0.55) return dist() - 0.3;
  if (dist() < 0.06) swell(0.04 * (noise(x * 3, y * 3, z * 3, 11) - 0.5));
  if (z > 0.5) {
    for (let i = 0; i < 3; i++) {
      const [f, m, w, r] = SYMMETRY_EYES[i];
      symmetryAt(f, x, y, z);
      if (hypot(symU, symV, symN) > w + 0.35) continue;
      const u = symU, q = symV, t = symN;
      melt(egg(u, q, t + 0.04, w * 1.12, w * 0.86, 0.15), 0.16, m);
      // Lids: an almond cut out of the mound, a crease round it.
      const o = hypot(u, abs(q) + 0.66 * w) - 1.04 * w;
      if (dist() < 0.06) swell(0.03 * smooth(0.07, 0.02, abs(o - 0.045)));
      carve(max(o, 0.01 - t), 0.02, 10);
      add(smax(hypot(u, q) - r, abs(t - 0.04) - 0.07, 0.03), 9);
      if (material() === 9) paint(hypot(u, q) - 0.032, 10);
    }
    // Nose: a straight ridge, an overhanging tip, wings with the nostrils under them.
    symmetryAt(SYMMETRY_NOSE, x, y, z);
    if (hypot(symU, symV, symN) < 0.8) {
      const u = symU, q = symV, t = symN;
      melt(egg(u, q + 0.02, t, 0.2 - 0.12 * q, 0.42, 0.14), 0.12, 3);
      melt(limb(u, q, t, 0, 0.34, 0.06, 0, -0.18, 0.22, 0.06, 0.12), 0.08, 3);
      melt(egg(abs(u) - 0.15, q + 0.18, t - 0.08, 0.115, 0.13, 0.12), 0.05, 3);
      carve(egg(abs(u) - 0.115, q + 0.31, t - 0.08, 0.065, 0.08, 0.07), 0.02, 10);
    }
  }
  for (const [f, m, r] of SYMMETRY_EARS) {
    symmetryAt(f, x, y, z);
    if (hypot(symU, symV, symN) > 0.7) continue;
    // Ears: a rolled rim, wide above and narrow at the lobe, round a hollow.
    const u = symU + 0.12 * symV, q = symV, e = disc(u, q, r * (0.8 + 0.45 * q), r * 1.2);
    melt(max(e, abs(symN - 0.02) - 0.1), 0.06, m);
    melt(hypot(e + 0.045, symN - 0.12) - 0.06, 0.03, m);
    carve(egg(u + 0.02, q - 0.03, symN - 0.17, r * 0.42, r * 0.7, 0.13), 0.03, m);
    add(egg(u + r * 0.3, q + 0.02, symN - 0.1, 0.05, 0.09, 0.05), m);
  }
  symmetryAt(SYMMETRY_MOUTH, x, y, z);
  if (hypot(symU, symV, symN) < 0.95) {
    // Mouth: full lips with a peak above, a row of upper teeth, the tongue hanging out to one side.
    const u = symU, q = symV, t = symN, o = max(hypot(u, q + 0.62) - 0.76, hypot(u, q - 0.62) - 0.76);
    melt(hypot(max(0, abs(o - 0.07) - 0.06), t - 0.0 - 0.03 * cos(u * 7)) - 0.085, 0.1, 6);
    carve(max(o, -0.02 - t), 0.02, 10);
    const k = every(u, 6, 0.125);
    add(max(rect(k, q - 0.05, 0.048, 0.085, 0.02), abs(t - 0.06) - 0.06, o + 0.012), 8);
    const w = u + 0.04;
    add(smax(rect(w, q + 0.28, 0.165, 0.34, 0.16), abs(t - 0.13 + 0.55 * max(0, -q - 0.22) ** 2 + 0.6 * w * w) - 0.065, 0.06), 7);
  }
  // Square tabs stuck round the slopes.
  if (z < 0.65) {
    const side = abs(x) > abs(y), a = side ? y : x, sgn = side ? sign(x) : sign(y), b = 1 - 0.36 * z, d = (side ? abs(x) : abs(y)) - b;
    for (const [p, h, r] of SYMMETRY_TABS) {
      const s = (a * sgn - p), g = z - h, c = cos(r), k = sin(r);
      if (abs(s) < 0.3) add(box(s * c - g * k, g * c + s * k, d, 0.095, 0.105, 0.075, 0.012), 11);
    }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Unbranded.caps: Special Editions ---------------------------------------------------------------------
// Sleepy, wide awake: a smooth square key with a flat tilted face, pointed ears at the far corners, one lock of hair
// between them, two tall oval eyes and round feet on the front.

const specialC = cos(0.42), specialS = sin(0.42);

model('bf5124b', 'Unbranded.caps', 'Special Editions', 'body ear eye curl tip foot', { ear: 'body', curl: 'body', tip: 'curl', foot: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * specialC + (z - 0.94) * specialS, n = (z - 0.94) * specialC - y * specialS;
  begin();
  add(smax(cap(x, y, z, 0.76, 0.1, 0, 1.4), n, 0.1), 0);
  melt(tube(ax, v, n, [0.46, 0.62, -0.15, 0.2, 0.72, 0.76, -0.1, 0.18, 0.87, 0.92, -0.01, 0.06]), 0.12, 0);
  melt(limb(ax, y, z, 0.84, 0.52, 1.1, 0.9, -0.12, 0.62, 0.13, 0.06), 0.14, 0);
  if (n > -0.3) {
    const p = ax - 0.67, q = v - 0.7, t = max(abs(p - 0.42 * q) * 0.88 + (q - 0.03) * 0.42 - 0.1, -0.1 - q);
    raise(max(t, -0.12 - n), 0.018, 1, 0.01);
    melt(tube(x, v, n, [-0.12, 0.76, -0.13, 0.19, -0.07, 0.64, -0.09, 0.17, 0.02, 0.52, -0.05, 0.11, 0.14, 0.46, -0.03, 0.04]), 0.04, 3);
    if (material() === 3) paint(max(abs(x + 0.06 - 0.3 * (v - 0.6)) - 0.12, abs(v - 0.62) - 0.1), 4);
    add(egg(ax - 0.29, v - 0.12, n, 0.165, 0.27, 0.09), 2);
    carve(max(abs(v + 0.24 - 0.9 * x * x) - 0.01, ax - 0.12, -0.02 - n), 0.015, 0);
  }
  add(egg((ax - 0.48) * 0.95 - (z - 0.27) * 0.3, y + 0.92, (z - 0.27) * 0.95 + (ax - 0.48) * 0.3, 0.43, 0.24, 0.27), 5);
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f1ea' } });

// --- Unbranded.caps: Bread --------------------------------------------------------------------------------
// The same cat baked into a slice of bread: the crust stands up as a rim round a sunken face, wider at the two top
// lobes than below them.

const breadSlice = (ax, v) => smax(rect(ax, v - 0.01, 0.71, 0.73, 0.17), 0.13 - hypot(ax - 0.79, v - 0.34), 0.08);

model('3d7a183d', 'Unbranded.caps', 'Bread', 'body face curl', { face: 'body', curl: 'face' }, (x, y, z) => {
  const ax = abs(x), v = y * specialC + (z - 0.94) * specialS, n = (z - 0.94) * specialC - y * specialS;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.1, 0, 1.4), n, 0.1), 0);
  // The upper crust bulges out over the sides.
  melt(limb(ax, v, n, 0.74, 0.76, -0.16, 0.8, 0.5, -0.16, 0.17, 0.14), 0.08, 0);
  melt(limb(ax, y, z, 0.8, 0.42, 1.0, 0.9, -0.1, 0.62, 0.12, 0.05), 0.12, 0);
  if (n > -0.3) {
    const w = breadSlice(ax, v);
    sink(w, 0.04, 1, 0.02);
    // The lock of hair pushes up between the ears.
    raise(smin(line(x, v, -0.05, 0.58, -0.02, 0.54, 0.15), line(x, v, 0.0, 0.54, 0.15, 0.44, 0.07), 0.08), 0.035, 2, 0.05);
  }
  return dist();
}, { step: 0.7 });

// --- Zouabi Co.: Duskey ------------------------------------------------------------------------------------
// A little reaper: a bone mask with a ridge down the middle, two deep glassy eyes and a row of square teeth, under a
// thick soft hood.

const duskeyMask = [0, 0.78, 0.26, 0.66, 0.54, 0.52, 0.8, 0.38, 0.92, 0.16, 0.9, -0.04, 0.76, -0.24, 0.58, -0.38, 0.58, -0.45, 0.7, -0.5, 0.6, -0.74, 0.34, -0.82, 0.33, -0.64, 0.17, -0.64, 0.16, -0.86, 0, -0.88];

model('62df0411', 'Zouabi Co.', 'Duskey', 'body face eye', { face: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.2, 1.05, 0.1, 0.26), 0);
  if (dist() > 0.8) return dist() - 0.5;
  melt(egg(x, v - 0.3, n - 0.02, 0.95, 0.82, 0.62), 0.14, 0);
  // Cloth falling in folds down the sides.
  if (dist() < 0.12 && ax > 0.5) swell(0.022 * sin(7 * z + 9 * y + 2 * sin(4 * y)) * smooth(0.6, 0.85, ax) * smooth(0.15, 0.4, z));
  if (n > -0.2) {
    const m = poly(ax, v, duskeyMask) - 0.02, f = n - 0.52 + 0.2 * ax + 0.1 * v * v;
    carve(max(smin(m, disc(x, v, 0.86, 0.7), 0.1) - 0.03, -0.14 - f), 0.05, 0);
    melt(tube(ax, v, n, [0, 0.95, 0.42, 0.11, 0.18, 0.84, 0.5, 0.1, 0.46, 0.74, 0.44, 0.12, 0.8, 0.5, 0.32, 0.1, 0.97, 0.16, 0.16, 0.1, 0.96, -0.3, 0.04, 0.08]), 0.08, 0);
    add(smax(m, abs(f) - 0.1, 0.05), 1);
    const p = ax - 0.44, q = v - 0.04, a = p * 0.97 + q * 0.2, b = q * 0.97 - p * 0.2, e = disc(a, b, 0.25, 0.3);
    carve(max(e, -0.02 - f), 0.04, 1);
    add(smax(e + 0.01, f - 0.05 + 1.0 * (a * a + b * b), 0.03), 2);
  }
  return dist();
}, { step: 0.6 });

// --- Zouabi Co.: PoChan ------------------------------------------------------------------------------------
// A penguin chick laughing with its eyes shut: white face in two round lobes, a stripe from the forehead to the beak and
// two fat round flippers at the front corners.

const pochan = (hat) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v - 0.14;
  begin();
  add(wedge(x, y, z, 0.9, 0.34, 1.28, 0.32, 0.26), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (n > -0.2) {
    const lobe = smin(disc(ax - 0.4, w - 0.12, 0.44, 0.54), disc(x, w + 0.16, 0.8, 0.52), 0.1);
    melt(hypot(lobe - 0.03, n - 0.26) - 0.09, 0.12, 0);
    add(smax(lobe, n - 0.55 + 0.26 * (x * x + w * w), 0.16), 1);
    if (n > 0.2) {
      const p = ax - 0.49, q = w - 0.12;
      raise(max(abs(hypot(p, max(q, 0)) - 0.185) - 0.052, -q - 0.15), 0.045, 4, 0.03);
      raise(disc(ax - 0.6, w + 0.2, 0.13, 0.095), 0.035, 5, 0.03);
    }
    add(limb(x, v, n, 0, 0.82, 0.36, 0, 0.26, 0.56, 0.2, 0.085), 3);
    add(egg(x, w + 0.04, n - 0.6, 0.19, 0.14, 0.17), 6);
    add(egg(x, w + 0.14, n - 0.56, 0.14, 0.1, 0.13), 6);
  }
  if (hat && v > 0.4) {
    // A Santa hat perched on the crown, its tip folded over to one side.
    add(smin(limb(x, v, n, 0.06, 0.74, 0.46, 0.0, 0.94, 0.4, 0.3, 0.2), limb(x, v, n, 0.0, 1.0, 0.4, -0.32, 0.94, 0.46, 0.16, 0.08), 0.08), 8);
    add(tube(x, v, n, [-0.3, 0.64, 0.6, 0.1, 0.04, 0.6, 0.74, 0.1, 0.4, 0.66, 0.6, 0.1]) + 0.012 * sin(x * 26), 9);
    add(ball(x + 0.4, v - 0.86, n - 0.5, 0.115), 9);
  }
  // Feet between the flippers.
  add(egg(ax - 0.19, y + 0.86, z - 0.22, 0.2, 0.2, 0.2), 7);
  add(egg(ax - 0.8, v + 0.6, n - 0.34, 0.33, 0.34, 0.32), 2);
  return dist();
};

model('c51acd84', 'Zouabi Co.', 'PoChan', 'body face flipper stripe eye cheek beak foot hat brim', { flipper: 'body', stripe: 'flipper', foot: 'flipper' }, pochan(false), { step: 0.65, defaults: { eye: '#1c1a1d', cheek: '#ee8a80', beak: '#ecc83c' }, shapes: {
  santa: { map: pochan(true), of: (name) => name === 'Starfire Christmas' },
} });

// --- Zouabi Co.: Teddi -------------------------------------------------------------------------------------
// A bear cub licking honey off its paws: both big arms meet under the muzzle, the ears are glossy black domes and a
// crescent moon lies between the eyes.

const teddiArm = [0.13, -0.24, 0.28, -0.26, 0.66, -0.46, 0.84, -0.66, 0.84, -0.96, 0.13, -0.98];

/** The faceless guest: a white mask in a black shroud, two dark eyes with marks above and below them. */
const teddiFaceless = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.34, 1.12, 0.3, 0.32), egg(x, v + 0.02, n + 0.3, 1.18, 1.16, 1.0), 0.12), 0);
  if (dist() > 0.8) return dist() - 0.5;
  // Folds of the shroud round the mask.
  if (dist() < 0.05) swell(0.02 * sin(atan2(v - 0.1, x) * 14) * smooth(0.7, 0.95, hypot(x, v)));
  if (n > 0) {
    const f = smin(disc(x, v - 0.16, 0.7, 0.62), disc(x, v + 0.34, 0.5, 0.42), 0.16);
    add(smax(f, egg(x, v, n - 0.1, 1.05, 1.1, 0.42), 0.09), 1);
    if (dist() < 0.06 && material() === 1) {
      sink(disc(ax - 0.31, v - 0.06, 0.17, 0.2), 0.035, 3, 0.03);
      paint(disc(ax - 0.36, v - 0.14, 0.055), 4);
      paint(min(disc(ax - 0.31, v - 0.42, 0.045, 0.1), disc(ax - 0.33, v + 0.3, 0.04, 0.12)), 5);
      paint(disc(x, v + 0.42, 0.16, 0.035), 2);
    }
  }
  return dist();
};

model('aacd9b0f', 'Zouabi Co.', 'Teddi', 'body face ear eye shine moon claw', { moon: 'face', shine: 'claw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 1.0, 0.06, 0.26), 0);
  if (dist() > 0.8) return dist() - 0.5;
  melt(egg(x, v - 0.32, n - 0.06, 0.74, 0.56, 0.5), 0.14, 0);
  melt(ball(ax - 0.72, v - 0.76, n - 0.1, 0.34), 0.06, 0);
  if (n > 0) {
    add(egg(ax - 0.73, v - 0.76, n - 0.32, 0.22, 0.22, 0.17), 2);
    add(egg(x, v - 0.14, n - 0.32, 0.72, 0.44, 0.38), 1);
    raise(max(disc(x, v - 0.7, 0.32, 0.23), -disc(x, v - 0.82, 0.22, 0.18)), 0.05, 5, 0.04);
    add(egg(ax - 0.42, v - 0.5, n - 0.52, 0.2, 0.2, 0.14), 3);
    if (material() === 3) paint(max(disc(ax - 0.38, v - 0.55, 0.1), 0.4 - n), 4);
    add(egg(x, v - 0.42, n - 0.62, 0.09, 0.065, 0.07), 3);
  }
  // Arms: one mitt pressed against the other.
  if (v < 0.2) add(max(smax(poly(ax, v, teddiArm) - 0.14, abs(n - 0.24) - 0.32 + 0.12 * ax, 0.26), -z), 0);
  if (n > 0.3) add(min(ball(x + 0.02, v + 0.06, n - 0.7, 0.095), ball(x + 0.13, v + 0.13, n - 0.68, 0.085), ball(x - 0.11, v + 0.12, n - 0.7, 0.085), ball(x - 0.03, v + 0.19, n - 0.72, 0.08)), 6);
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a', ear: '#17151a' }, shapes: {
  faceless: { map: teddiFaceless, of: (name) => name === 'FACELESS' },
} });

// --- Zy.cap: Blanktronault ---------------------------------------------------------------------------------
// A plain sculpted key with a cratered crescent moon on top and a tiny astronaut sitting in it.

const blankMoon = (x, y) => smax(disc(x - 0.12, y + 0.06, 0.57), 0.47 - hypot(x + 0.12, y - 0.24), 0.04);
const blankCraters = [[0.02, -0.4, 0.085], [0.26, -0.3, 0.1], [0.46, -0.1, 0.08], [0.52, 0.14, 0.06], [-0.2, -0.3, 0.075], [0.14, -0.5, 0.05], [0.42, -0.34, 0.055], [-0.34, -0.12, 0.05]];

/** The same astronaut lying back in the hollow of a crescent moon, legs crossed. */
const blankCrescent = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.1, 0.03, 1.05), 0);
  if (z < 0.8) return dist();
  const c = smax(disc(x - 0.08, y - 0.04, 0.6), -disc(x + 0.2, y - 0.16, 0.47), 0.05);
  add(smax(c, abs(z - 1.05) - 0.17, 0.09), 1);
  if (material() === 1 && dist() < 0.06) for (const [a, b, r] of [[0.52, 0.1, 0.09], [0.36, -0.28, 0.1], [0.08, -0.46, 0.08], [0.46, 0.34, 0.06], [-0.2, -0.38, 0.05], [0.6, -0.12, 0.045], [0.24, -0.46, 0.05]]) { const d = hypot(x - a, y - b); if (d < r + 0.06) { swell(0.02 * smooth(r + 0.05, r, d) - 0.05 * smooth(r, r * 0.4, d)); paint(d - r * 0.75, 2); } }
  const px = x + 0.22, py = y - 0.36, pz = z - 1.23;
  add(ball(px, py, pz, 0.19), 3);
  add(egg(px + 0.02, py + 0.09, pz - 0.07, 0.15, 0.135, 0.135), 4);
  add(min(egg(px + 0.17, py + 0.02, pz + 0.04, 0.05, 0.08, 0.09), egg(px - 0.18, py - 0.03, pz + 0.02, 0.05, 0.08, 0.09)), 5);
  add(tube(x, y, z, [-0.12, 0.16, 1.14, 0.13, 0.02, -0.04, 1.13, 0.125]), 3);
  add(tube(x, y, z, [-0.24, 0.16, 1.14, 0.07, -0.44, 0.1, 1.16, 0.065, -0.54, 0.22, 1.18, 0.06]), 3);
  add(tube(x, y, z, [0.02, 0.18, 1.16, 0.07, 0.16, 0.12, 1.24, 0.065, 0.12, -0.04, 1.26, 0.06]), 3);
  add(tube(x, y, z, [-0.02, -0.08, 1.14, 0.09, -0.1, -0.24, 1.24, 0.08, -0.04, -0.36, 1.18, 0.085]), 3);
  add(tube(x, y, z, [0.08, -0.08, 1.14, 0.09, 0.2, -0.18, 1.26, 0.08, 0.28, -0.3, 1.2, 0.085]), 3);
  if (material() === 3 && dist() < 0.05) paint(min(max(abs(y + 0.18) - 0.03, x + 0.0), abs(hypot(x + 0.4, y - 0.12) - 0.1) - 0.02, max(abs(x - 0.18) - 0.02, 0.0 - y)), 7);
  add(box(x + 0.05, y - 0.06, z - 1.25, 0.1, 0.075, 0.05, 0.02), 6);
  return dist();
};

model('178a82d2', 'Zy.cap', 'Blanktronault', 'body moon crater suit visor phone pack band', { crater: 'moon', band: 'phone' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.1, 0.03, 1.05), 0);
  if (z < 0.8) return dist();
  x /= 1.13; y /= 1.13; z = 1.05 + (z - 1.05) / 1.13;
  add(smax(blankMoon(x, y), abs(z - 1.05) - 0.18, 0.12), 1);
  if (material() === 1) for (const [a, b, r] of blankCraters) { const d = hypot(x - a, y - b); if (d < r + 0.06) { swell(0.02 * smooth(r + 0.05, r, d) - 0.05 * smooth(r, r * 0.4, d)); paint(d - r * 0.75, 2); } }
  // Helmet, arms and chest pack.
  const px = x + 0.18, py = y - 0.34, pz = z - 1.25;
  add(ball(px, py, pz, 0.2), 3);
  add(egg(px - 0.01, py + 0.09, pz - 0.07, 0.155, 0.145, 0.145), 4);
  add(min(egg(px + 0.2, py + 0.05, pz + 0.04, 0.05, 0.08, 0.09), egg(px - 0.18, py - 0.08, pz + 0.02, 0.05, 0.08, 0.09)), 5);
  add(tube(x, y, z, [-0.12, 0.14, 1.12, 0.13, -0.04, -0.02, 1.13, 0.12]), 3);
  add(tube(x, y, z, [-0.28, 0.14, 1.14, 0.07, -0.38, 0.0, 1.16, 0.07, -0.27, -0.12, 1.2, 0.065]), 3);
  add(tube(x, y, z, [0.0, 0.2, 1.14, 0.07, 0.17, 0.26, 1.18, 0.07, 0.24, 0.14, 1.22, 0.065]), 3);
  if (material() === 3) paint(min(max(abs(y + 0.03 - 0.3 * (x + 0.33)) - 0.022, x + 0.2), max(abs(y - 0.2 + 0.2 * (x - 0.2)) - 0.022, 0.13 - x)), 7);
  add(box((x + 0.02) * 0.9 + (y - 0.02) * 0.44, (y - 0.02) * 0.9 - (x + 0.02) * 0.44, z - 1.24, 0.115, 0.09, 0.06, 0.02), 6);
  return dist();
}, { step: 0.7, defaults: { suit: '#f2f1ee', visor: '#1b1c20' }, shapes: {
  crescent: { map: blankCrescent, of: (name, at) => at === 4 || name === 'Master Sculpt' },
} });

// --- Zy.cap: Gozbat ----------------------------------------------------------------------------------------
// A ghost looking out of a bat: a glossy window in the bat's open mouth, four teeth round it, goggling eyes and a snout
// on the upper edge, ears behind, wings folded on the flanks and two paws on the front.

const gozWing = [0.5, 0.86, 0.02, 0.78, -0.62, 0.1, -0.36, 0.22, -0.1, 0.08, 0.12, 0.22, 0.34, 0.1];
const gozWindow = (x, v) => rect(x, v + 0.04, 0.68, 0.6, 0.32);
const gozHood = [0.02, 0.44, 0.22, 0.3, 0.42, 0.06, 0.42, -0.32, 0.24, -0.6, -0.3, -0.6, -0.5, -0.32, -0.48, 0.04, -0.2, 0.32];

model('4f3a8104', 'Zy.cap', 'Gozbat', 'body inner rim fang eye pupil nose back hood ghost wing paw knob', { inner: 'body', rim: 'body', eye: 'fang', paw: 'rim', wing: 'rim', knob: 'fang' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.06, 0.28, 0.16), 0);
  if (dist() > 0.8) return dist() - 0.45;
  if (v > 0.4) {
    const p = (ax - 0.76) * 0.9 - (v - 0.82) * 0.43, q = (v - 0.82) * 0.9 + (ax - 0.76) * 0.43, e = disc(p, q, 0.21, 0.32);
    melt(smax(e, abs(n - 0.06) - 0.12, 0.1), 0.05, 0);
    carve(max(e + 0.075, 0.06 - n), 0.03, 1);
  }
  // Wings folded on the flanks: a skin stretched between an arm and its fingers.
  if (ax > 0.7 && z < 1.05) {
    raise(max(poly(y, z, gozWing), 0.04 - z), 0.03, 10, 0.02);
    raise(min(line(y, z, 0.5, 0.86, 0.02, 0.78, 0.05), line(y, z, 0.02, 0.78, -0.6, 0.12, 0.045), line(y, z, 0.05, 0.76, -0.1, 0.1, 0.04), line(y, z, 0.14, 0.8, 0.34, 0.12, 0.04)), 0.08, 10, 0.04);
  }
  if (n < -0.1) return dist();
  const w = gozWindow(x, v), r2 = x * x + (v + 0.04) ** 2;
  add(hypot(w - 0.06, n - 0.34 + 0.05 * v) - 0.115, 2);
  if (w < 0.1) {
    add(smax(w - 0.02, n - 0.6 + 0.36 * r2, 0.08), 7);
    if (material() === 7) {
      paint(poly(x, v, gozHood) - 0.06, 8);
      paint(min(disc(x + 0.04, v + 0.2, 0.32, 0.24), disc(abs(x + 0.04) - 0.15, v + 0.38, 0.17, 0.15), poly(x, v, [-0.26, -0.08, 0.18, -0.08, -0.03, 0.2])), 9);
      const u = abs(x + 0.04) - 0.165, t = v + 0.2;
      paint(min(max(abs(hypot(u, max(t, 0)) - 0.075) - 0.034, -t - 0.07), disc(x + 0.04, v + 0.29, 0.035)), 5);
    }
  }
  // Teeth.
  add(limb(ax, v, n, 0.6, 0.55, 0.44, 0.55, 0.39, 0.5, 0.11, 0.04), 3);
  add(limb(ax, v, n, 0.55, -0.66, 0.44, 0.52, -0.49, 0.52, 0.11, 0.04), 3);
  if (v > 0.3) {
    // Goggle eyes on the lip, pupils rolled up and out, the snout between them.
    add(ball(ax - 0.27, v - 0.78, n - 0.36, 0.24), 2);
    add(ball(ax - 0.28, v - 0.8, n - 0.44, 0.21), 4);
    add(egg(ax - 0.34, v - 0.93, n - 0.57, 0.085, 0.085, 0.06), 5);
    add(box(x, v - 0.68, n - 0.56, 0.12, 0.1, 0.12, 0.08), 6);
    carve(ball(ax - 0.05, v - 0.68, n - 0.69, 0.03), 0.02, 6);
  }
  if (v < -0.5) {
    // Paw prints on the front, and a tuft at the lip.
    const p = ax - 0.6, q = v + 0.9, m = n - 0.36;
    add(min(egg(p, q + 0.05, m, 0.1, 0.09, 0.09), ball(p + 0.1, q - 0.05, m, 0.05), ball(p + 0.0, q - 0.09, m - 0.02, 0.055), ball(p - 0.1, q - 0.05, m, 0.05)), 11);
    add(min(ball(ax - 0.07, v + 0.82, n - 0.44, 0.07), ball(x, v + 0.76, n - 0.46, 0.075)), 12);
  }
  return dist();
}, { step: 0.65, defaults: { pupil: '#1b1a1e', nose: '#24262a' } });

// --- Zy.cap: Nifffy ----------------------------------------------------------------------------------------
// A stout treasure hunter in a knitted hood, both hands on a round belly: a pale face with eyes far apart, a ribbed quiff
// under a strap, a knot at the chin, a checkered cloak and loot spilling out from under its feet.

model('cb438fed', 'Zy.cap', 'Nifffy', 'body face eye shine hair strap belly arm cuff cloak flap base gem', { strap: 'cuff', shine: 'face', gem: 'cuff' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.96, 0.1, 0, 0.32), 11);
  add(smax(cap(x, y, z, 0.74, 0.2, 0, 1.0), -0.3 - y, 0.12), 9);
  melt(egg(x, y - 0.14, z - 0.52, 0.96, 0.84, 0.6), 0.06, 9);
  if (dist() > 0.8) return dist() - 0.62;
  // Hood, knitted in rows of scales.
  const h = egg(x, v - 0.46, n - 0.14, 0.76, 0.58, 0.56), face = n > 0 ? smin(disc(ax - 0.29, v - 0.43, 0.36, 0.27), disc(x, v - 0.28, 0.42, 0.19), 0.05) : 9;
  if (h < 0.1 && face > 0) { const s = scales(atan2(x, n - 0.0) * 0.8 + 4, 2 - v, 0.22, 0.16); add(h - 0.035 * s, 0); } else add(h, 0);
  if (x > 0) add(egg((x - 0.84) * 0.9 - (v - 0.1) * 0.4, (v - 0.1) * 0.9 + (x - 0.84) * 0.4, n - 0.06, 0.16, 0.34, 0.12), 10);
  if (n > -0.2) {
    if (n > 0) sink(face, 0.035, 1, 0.03);
    add(egg(ax - 0.33, v - 0.42, n - 0.62, 0.15, 0.16, 0.07), 2);
    if (material() === 2) paint(min(disc(ax - 0.29, v - 0.49, 0.055), disc(ax - 0.37, v - 0.35, 0.035, 0.03)), 3);
    // Quiff.
    if (v > 0.4 && abs(x) < 0.55) {
      const t = tube(x, v, n, [-0.04, 0.98, 0.2, 0.22, 0.03, 0.88, 0.42, 0.29, 0.03, 0.73, 0.56, 0.24]);
      add(t < 0.1 ? t - 0.025 * sin(x * 32) : t, 4);
      add(smax(tube(x, v, n, [-0.04, 0.98, 0.2, 0.26, 0.03, 0.88, 0.42, 0.33]), abs((v - 0.93) * 0.4 - (n - 0.32) * 0.92) - 0.055, 0.03), 5);
    }
    // Belly, and the knot over it.
    if (v < 0.35) add(egg(x, v + 0.36, (n - 0.44) - 0.1 * (v + 0.36), 0.58, 0.36, 0.16), 6);
    if (n > 0.35 && abs(v) < 0.45 && ax < 0.5) add(min(ball(x, v - 0.02, n - 0.68, 0.085), limb(ax, v, n, 0.04, 0.02, 0.68, 0.2, 0.06, 0.64, 0.05, 0.075), limb(x, v, n, 0.02, 0.0, 0.68, 0.07, -0.2, 0.64, 0.05, 0.07)), 0);
  }
  // Arms round the belly, cuffs and fingers.
  if (v < 0.35 && v > -0.8) add(tube(ax, v, n, [0.82, -0.06, 0.06, 0.2, 0.9, -0.34, 0.26, 0.17, 0.68, -0.38, 0.5, 0.14]), 7);
  if (n > 0 && v < 0 && v > -0.75) {
    add(smax(limb(ax, v, n, 0.9, -0.34, 0.26, 0.68, -0.38, 0.5, 0.21, 0.19), abs((ax - 0.78) * -0.67 + (n - 0.39) * 0.74) - 0.05, 0.04), 8);
    if (n > 0.25) for (const c of [-0.28, -0.37, -0.46]) add(limb(ax, v, n, 0.64, c, 0.54, 0.46, c - 0.02, 0.6, 0.062, 0.045), 7);
  }
  // Legs, then the loot.
  if (y < -0.2 && z < 0.8) {
    add(egg(ax - 0.68, y + 0.74, z - 0.32, 0.28, 0.26, 0.24), 7);
    add(egg(ax - 0.74, y + 0.94, z - 0.36, 0.15, 0.1, 0.2), 7);
  }
  if (y < -0.7 && z < 0.5) {
    add(ball(ax - 0.27, y + 0.95, z - 0.17, 0.14), 11);
    add(egg(ax - 0.27, y + 1.05, z - 0.18, 0.09, 0.06, 0.09), 3);
    add(egg(ax - 0.27, y + 1.09, z - 0.17, 0.055, 0.04, 0.055), 2);
    add(min(ball(x, y + 0.98, z - 0.26, 0.08), ball(ax - 0.1, y + 1.0, z - 0.1, 0.07), ball(ax - 0.42, y + 0.98, z - 0.07, 0.06)), 12);
  }
  if (ax > 0.7 && z < 0.4) add(ball(ax - 0.98, every(y + 0.1, 5, 0.22), z - 0.12 - 0.05 * sin(y * 9), 0.09), 12);
  return dist();
}, { step: 0.65, defaults: { eye: '#1d1a1c' } });

// --- Booper-Omniclectic: Grumbles --------------------------------------------------------------------------
// The furry forest warrior in a very bad mood: a round shaggy face under one long scowl, a broad nose, tight lips, big
// fringed ears and a cord with two beads across the hood.

const grumblesCord = [-0.3, 0.98, 0.1, 0.035, 0.0, 0.92, 0.26, 0.035, 0.3, 0.86, 0.3, 0.035, 0.56, 0.72, 0.34, 0.035, 0.78, 0.5, 0.32, 0.035, 0.86, 0.24, 0.28, 0.03];

model('f83f46bc', 'Booper-Omniclectic', 'Grumbles', 'body face ear inner fringe eye iris pupil nose lip cord bead', { ear: 'face', inner: 'nose', fringe: 'face', iris: 'eye', pupil: 'eye', lip: 'nose', cord: 'body', bead: 'cord' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Ears with a pleated rim.
  roundEar(ax, y, z, 0.75, 0.54, 1.24, 0.37, 2, 3);
  if (dist() < 0.08) swell(0.011 * sin(atan2(z - 1.18, ax - 0.71) * 20));
  add(wedge(x, y, z, 0.94, 0.26, 1.2, 0.24, 0.2), 0);
  if (n < -0.3) return dist();
  const w = v + 0.12;
  melt(hypot(disc(x, w, 0.88, 0.84), n - 0.22) - 0.07, 0.06, 0);
  const head = egg(x, w, n - 0.1, 0.85, 0.81, 0.42), t = head < 0.25 ? 0.005 * strands(x, w, 0.1, 22) + 0.045 * noise(x * 13, w * 9, n * 12, 4) : 0.05;
  add(head - t, 1);
  if (head > 0.5) { add(tube(x, v, n, grumblesCord), 10); return min(dist(), head - 0.35); }
  // Cheeks and muzzle.
  melt(egg(x, w + 0.24, n - 0.44, 0.42, 0.32, 0.16) - t, 0.08, 1);
  // Tousled fringe.
  const f = x + 0.5 * (v - 0.6);
  add(egg(every(f, 6, 0.19), v - 0.58 - 0.07 * sin(round(f / 0.19) * 2.4), n - 0.4 + 0.24 * x * x, 0.13, 0.22, 0.12) - t, 4);
  if (n > 0) {
    // Eyes sunk under a brow that comes down to the nose.
    carve(egg(ax - 0.37, v - 0.14, n - 0.64, 0.24, 0.17, 0.14), 0.05, 1);
    add(egg(ax - 0.37, v - 0.12, n - 0.46, 0.23, 0.2, 0.13), 5);
    if (material() === 5) { paint(max(disc(ax - 0.35, v - 0.12, 0.13), 0.4 - n), 6); paint(max(disc(ax - 0.35, v - 0.13, 0.05), 0.4 - n), 7); }
    melt(tube(ax, v, n, [0.1, 0.24, 0.56, 0.11, 0.34, 0.4, 0.52, 0.11, 0.58, 0.47, 0.38, 0.09]) - t, 0.07, 1);
    melt(limb(x, v, n, 0, 0.3, 0.5, 0, 0.08, 0.6, 0.12, 0.12), 0.08, 1);
    // Nose and lips.
    add(smin(egg(x, v + 0.0, n - 0.67, 0.2, 0.15, 0.16), egg(ax - 0.12, v + 0.05, n - 0.63, 0.11, 0.1, 0.11), 0.06), 8);
    carve(egg(ax - 0.08, v + 0.12, n - 0.72, 0.045, 0.035, 0.05), 0.02, 8);
    add(min(limb(ax, v, n, 0, -0.39, 0.66, 0.28, -0.46, 0.54, 0.07, 0.035), limb(ax, v, n, 0, -0.53, 0.63, 0.25, -0.5, 0.53, 0.08, 0.035)), 9);
  }
  add(tube(x, v, n, grumblesCord), 10);
  add(ball(x - 0.02, v - 0.93, n - 0.3, 0.12), 11);
  add(ball(x - 0.58, v - 0.72, n - 0.38, 0.12), 11);
  return dist();
}, { step: 0.65, defaults: { eye: '#f4f1ea' } });

// --- Booper-Omniclectic: Amelia ----------------------------------------------------------------------------
// The first manatee pilot: a broad smooth face with the eyes squeezed shut, plump lips split under a small nose, in a
// leather helmet with the goggles pushed up on the brow.

model('1d5ab560', 'Booper-Omniclectic', 'Amelia', 'body face nose lash lens goggle', { face: 'body', lash: 'face', lens: 'body', goggle: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.36, 1.08, 0.36, 0.28), 0);
  add(limb(ax, y, z, 0.66, 0.68, 0.9, 0.8, 0.82, 1.16, 0.2, 0.08), 0);
  if (n > -0.4) {
    // The face swells out of the helmet, narrow at the brow and widest at the cheeks.
    const o = smin(disc(ax, v - 0.0, 0.78, 0.66), disc(ax - 0.36, v + 0.4, 0.53, 0.47), 0.2);
    melt(hypot(o - 0.05, n - 0.24) - 0.09, 0.1, 0);
    add(smax(o, n - 0.52 + 0.2 * (x * x + (v + 0.15) ** 2), 0.24), 1);
    melt(egg(ax - 0.42, v + 0.42, n - 0.24, 0.42, 0.4, 0.32), 0.26, 1);
    melt(limb(x, v, n, 0, 0.24, 0.32, 0, -0.2, 0.5, 0.17, 0.15), 0.24, 1);
    melt(egg(ax - 0.13, v + 0.42, n - 0.5, 0.21, 0.17, 0.17), 0.14, 1);
    melt(egg(ax - 0.46, v - 0.14, n - 0.36, 0.26, 0.12, 0.12), 0.16, 1);
    // A wide soft nose, and the short split under it.
    add(smax(poly(ax, v, [-0.1, -0.11, 0.15, -0.1, 0.19, -0.18, 0.06, -0.33, -0.1, -0.35]) - 0.03, egg(x, v + 0.22, n - 0.5, 0.3, 0.26, 0.2), 0.06), 2);
    if (v < -0.3) carve(limb(ax, v, n, 0, -0.36, 0.7, 0, -0.6, 0.66, 0.014), 0.05, 1);
    if (v < -0.4) carve(limb(ax, v, n, 0, -0.6, 0.66, 0.2, -0.66, 0.6, 0.014), 0.04, 1);
    // Eyes squeezed shut.
    sink(min(line(ax, v, 0.3, 0.05, 0.44, 0.07, 0.03), line(ax, v, 0.44, 0.07, 0.62, 0.16, 0.028), line(ax, v, 0.5, 0.09, 0.66, 0.07, 0.02)), 0.02, 3, 0.01);
  }
  // Goggles.
  const p = (ax - 0.43) * 0.97 + (v - 0.74) * 0.24, w = (v - 0.74) * 0.97 - (ax - 0.43) * 0.24, h = n - 0.18;
  melt(limb(ax, v, n, 0, 0.74, 0.14, 0.84, 0.5, 0.0, 0.12, 0.1), 0.03, 0);
  add(egg(p, w, h + 0.06, 0.42, 0.28, 0.16), 0);
  add(hypot(disc(p, w, 0.33, 0.2), h - 0.05) - 0.065, 5);
  add(egg(p, w, h - 0.03, 0.3, 0.18, 0.1), 4);
  return dist();
}, { step: 0.7 });
