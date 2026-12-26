// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models38.js to models47.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, visage, hood, paw, strands, tri, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models41.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Smyleey x Godmade: Junkoo ---------------------------------------------------------------------------
// A shaggy bulldog of a bear in square 3D glasses, grinning from ear to ear with its spotted tongue stuck out.

const JUNKOO_TEETH = [[-0.5, -0.46, 0.075], [-0.33, -0.57, 0.09], [-0.13, -0.63, 0.06]];
const JUNKOO_PORES = [[-0.1, 0.05], [-0.13, -0.05], [-0.05, -0.1], [0.08, 0.06], [0.13, -0.02], [0.07, -0.1]];
const JUNKOO_JAW = [0, -0.93, 0.0, 0.13, 0.4, -0.86, 0.0, 0.13, 0.7, -0.64, -0.02, 0.12, 0.84, -0.34, -0.04, 0.09];

model('ce84c2a9', 'Smyleey x Godmade', 'Junkoo', 'body ear tuft strap frame lens nose spot mouth tongue tooth seam', { ear: 'body', tuft: 'body', strap: 'frame', nose: 'body', spot: 'body', tooth: 'tongue', seam: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = smax(wedge(x, y, z, 0.92, 0.34, 1.14, 0.3, 0.3), hypot(x * 0.8, v * 0.74, (n + 0.5) * 0.5) - 0.86, 0.2);
  if (b > 0.7) return b - 0.5;
  add(b, 0);
  // Ears on the back corners, cupped towards the front.
  add(egg(ax - 0.74, v - 0.78, n + 0.02, 0.22, 0.24, 0.17), 1);
  carve(egg(ax - 0.71, v - 0.73, n - 0.17, 0.11, 0.12, 0.13), 0.06, 1);
  if (n > -0.3) {
    if (n > 0) {
      melt(egg(ax - 0.4, v + 0.06, b - 0.04, 0.46, 0.42, 0.25), 0.06, 0);
      melt(tube(ax, v, b, JUNKOO_JAW), 0.06, 0);
    }
    melt(egg(x, v - 0.72, b, 0.56, 0.26, 0.12), 0.14, 0);
    // Fur combed away from the nose, and a patch of it on the forehead.
    if (dist() < 0.05 && material() === 0) {
      swell(0.011 * strands(x, v, 0.0, 24) * smooth(0.22, 0.4, hypot(x, v)) * smooth(1.1, 0.7, hypot(x, v)));
      paint(max(disc(x - 0.08 - 0.05 * sin(v * 16), v - 0.76, 0.24, 0.17), -n), 2);
      paint(max(disc(ax - 0.52, v + 0.02, 0.12, 0.11), 0.1 - n), 7);
    }
    if (n > 0) {
      const hi = v + 0.44 - 0.13 * x * x, lo = -0.79 + 0.66 * x * x - v;
      carve(max(smax(hi, lo, 0.1), -b - 0.16), 0.04, 8);
      for (const [a, c, r] of JUNKOO_TEETH) add(egg(x - a, v - c, b - 0.04, r, r * 1.2, 0.09), 10);
      add(egg(x - 0.26, v + 0.52, b - 0.16, 0.24, 0.2, 0.16), 9);
      if (material() === 9 && dist() < 0.05) {
        let d = abs(x - 0.26 - 0.2 * (v + 0.52)) - 0.014;
        for (const [a, c] of JUNKOO_PORES) d = min(d, hypot(x - 0.26 - a, v + 0.52 - c) - 0.022);
        sink(d, 0.035, 9, 0.02);
      }
      add(egg(x, v - 0.04, b - 0.27, 0.18, 0.145, 0.15), 6);
      carve(egg(ax - 0.08, v - 0.01, b - 0.42, 0.035, 0.03, 0.05), 0.02, 6);
    }
    // The strap, three twisted strands on each side, then the glasses.
    if (ax > 0.5) for (let i = -1; i < 2; i++) add(max(hypot(v - 0.4 - 0.075 * i - 0.02 * sin(ax * 9 + n * 7 + 2 * i), b - 0.03) - 0.045, 0.54 - ax), 3);
    const f = rect(x, v - 0.38, 0.6, 0.19, 0.05), g = rect(ax - 0.31, v - 0.38, 0.205, 0.115, 0.03);
    add(max(f, abs(b - 0.14) - 0.07), 4);
    carve(max(g, 0.15 - b), 0.02, 5);
    // Piping down the edge between face and side.
    if (ax > 0.6) add(max(hypot(b - 0.015, n + 0.04) - 0.07 - 0.014 * sin(v * 42), abs(v + 0.2) - 0.54), 11);
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#241f28' } });

// --- Smyleey x Godmade: Saytoon --------------------------------------------------------------------------
// A gopher with its mouth pulled wide open by two little fists, a slab of a tongue over the edge and eyes popping
// off the top corners.

const SAYTOON_LIP = [0, 0.2, 0.1, 0.12, 0.36, 0.26, 0.08, 0.11, 0.66, 0.3, 0.04, 0.12, 0.77, 0.08, 0.03, 0.1, 0.74, -0.26, 0.0, 0.1];

model('6777a997', 'Smyleey x Godmade', 'Saytoon', 'body eye iris nose mouth tooth tongue lip hand ear pad stripe band spot', { nose: 'body', lip: 'tongue', tooth: 'eye', hand: 'tongue', ear: 'body', pad: 'ear', stripe: 'eye', band: 'ear', spot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.86, 0.26, 1.08, 0.26, 0.26);
  if (b > 0.8) return b - 0.6;
  add(b, 0);
  if (dist() < 0.05) {
    if (ax > 0.7) paint(max(disc(y + 0.03 * sin(z * 30) + 0.12, z - 0.56, 0.1, 0.18), 0.84 - ax), 13);
    if (n > 0) raise(max(abs(ax - 0.84) - 0.085, v + 0.4), 0.015, 12, 0.02);
  }
  // Ears flat on the sides, three pads across the back of the head.
  add(egg(ax - 0.94, y - 0.44, z - 0.72, 0.12, 0.2, 0.24), 9);
  if (z > 0.8) {
    add(egg(every(x, 3, 0.22), y - 0.66, z - 1.07, 0.115, 0.22, 0.1), abs(x) < 0.11 ? 11 : 10);
    // Eyes in thick sockets, looking up and away.
    melt(egg(ax - 0.6, y - 0.24, z - 0.98, 0.34, 0.34, 0.24), 0.12, 0);
    add(ball(ax - 0.64, y - 0.23, z - 1.14, 0.265), 1);
    paint(ball(ax - 0.74, y - 0.14, z - 1.4, 0.15), 2);
  }
  if (n > -0.2) {
    const o = rect(x, v + 0.1, 0.68, 0.4, 0.16);
    carve(max(o, -0.08 - n), 0.05, 4);
    melt(tube(ax, v, b, SAYTOON_LIP), 0.08, 0);
    melt(egg(x, v - 0.28, b - 0.1, 0.3, 0.2, 0.16), 0.1, 0);
    // Buck teeth hang from the lip under the nose, one longer than the other.
    add(box(x + 0.1, v + 0.02 + 0.06 * x, b - 0.03, 0.095, 0.15, 0.07, 0.035), 5);
    add(box(x - 0.11, v + 0.07 + 0.06 * x, b - 0.03, 0.095, 0.2, 0.07, 0.035), 5);
    add(egg(x, v - 0.28, b - 0.28, 0.25, 0.21, 0.2), 3);
    carve(egg(x - 0.05, v - 0.13, b - 0.4, 0.09, 0.05, 0.08), 0.03, 3);
    // The tongue, thick at its edge and full of holes, hanging out over the front.
    const t = smax(disc(x, v + 0.64, 0.78, 0.52), v + 0.28 + 0.2 * x * x + 0.03 * sin(x * 9), 0.2), w = smax(t, abs(n - 0.3 + 0.24 * smooth(-0.75, -1.2, v)) - 0.13, 0.14);
    add(w, 6);
    if (material() === 6 && dist() < 0.06) {
      const q = v + 0.52;
      if (t < -0.12 && n > 0.3) {
        sink(max(abs(x + 0.03 * sin(v * 9)) - 0.014, -0.26 - q), 0.05, 6, 0.03);
        const i = floor(x * 7.5 + 40), j = floor(v * 7.5 + 40), h = noise(i * 3.7, j * 5.3, 1, 5), k = noise(i * 5.1, j * 2.9, 2, 5);
        if (h > 0.42) sink(hypot(x * 7.5 + 40 - i - 0.3 - 0.4 * k, v * 7.5 + 40 - j - 0.3 - 0.4 * h) / 7.5 - 0.022, 0.05, 6, 0.02);
      }
      paint(max(-t - 0.13 - 0.1 * smooth(-0.6, -0.95, v), v + 0.5), 7);
    }
    // Fists over the corners of the mouth.
    const f = every(v + 0.32, 3, 0.095), k = ax - 0.72;
    if (k > -0.3) add(limb(k, f, b, -0.08, 0, 0.15, 0.1, 0, 0.1, 0.07, 0.075), 8);
  }
  return dist();
}, { step: 0.6, defaults: { iris: '#1d1b20', mouth: '#241f28' } });

// --- Smyleey x Godmade: Patris ---------------------------------------------------------------------------
// A ghost under a sheet that spreads out to the corners of the key: halo on its head, a candle in one hand,
// and a rosary looped across its front from the other.

const PATRIS_ROSARY = [-2.0, 0.92, -1.35, 0.76, -1.0, 0.54, -0.6, 0.6, -0.25, 0.4, 0.15, 0.34, 0.55, 0.5, 0.95, 0.72, 1.35, 0.84, 1.9, 0.86];
const patrisLoop = (a) => { const p = PATRIS_ROSARY; for (let i = 2; i < p.length; i += 2) if (a < p[i]) return lerp(p[i - 1], p[i + 1], smooth(p[i - 2], p[i], a)); return p[p.length - 1]; };

model('97a106db', 'Smyleey x Godmade', 'Patris', 'body halo rosary eye mouth cross candle blob', { rosary: 'halo', mouth: 'eye', candle: 'body', blob: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * C + (z - 0.6) * S, a = atan2(x, -y);
  begin();
  // The sheet: a hem to the corners of the key, a steep skirt with folds, the head.
  add(cap(x, y, z, 0.5, 0.1, 0, 0.7), 0);
  const s = smooth(1.05, 0.4, z) * smooth(0.02, 0.3, z);
  melt(limb(x, y, z, 0, 0.0, 0.36, 0, 0.06, 1.1, 0.8, 0.6) - 0.05 * s * sin(a * 8 + 1.2), 0.2, 0);
  // Arms held up under it.
  melt(limb(x, y, z, -0.5, -0.1, 0.7, -0.88, -0.42, 0.66, 0.2, 0.15), 0.2, 0);
  melt(limb(x, y, z, 0.5, 0.0, 0.7, 0.88, 0.08, 0.66, 0.22, 0.17), 0.2, 0);
  if (dist() < 0.05 && z < 0.5) swell(0.04 * (noise(x * 4, y * 4, z * 4, 5) - 0.5));
  const b = dist();
  if (y < 0.4 && b < 0.2) add(hypot(b - 0.025, (z - patrisLoop(a)) * 0.8) - 0.043, 2);
  add(limb(x, y, z, -0.92, -0.42, 0.7, -0.88, -0.3, 1.66, 0.075, 0.06), 6);
  if (z > 0.5) {
    add(min(limb(x, y, z, 0.8, -0.02, 0.92, 1.12, 0.16, 1.0, 0.055, 0.05), limb(x, y, z, 0.9, 0.24, 0.98, 1.02, -0.14, 0.94, 0.05, 0.05)), 5);
    add(ring(x, y - 0.12, z - 1.6 + 0.14 * y, 0.33, 0.06), 1);
  }
  if (y < 0) {
    // Tall eyes and a small round mouth.
    if (z > 0.5) { carve(max(disc(ax - 0.185, v - 0.06, 0.105, 0.24), -b - 0.05), 0.03, 3); carve(max(disc(x, v + 0.34, 0.08, 0.08), -b - 0.05), 0.03, 4); }
    melt(min(ball(x - 0.72, y + 0.82, z - 0.22, 0.14), ball(x - 0.5, y + 0.9, z - 0.26, 0.085)), 0.03, 7);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1b1a1d' } });

// --- Smyleey x Godmade: Filii ----------------------------------------------------------------------------
// A skull standing on its head and melting into the key. Its jaws gape at the sky, full of tar, and three stone
// crosses are stuck in the holes.

const FILII_TEETH = [], FILII_CROSSES = [[-0.4, -0.16, 0.98, 0.92], [-0.3, 0.52, 1.1, 0.96], [0.6, 0.36, 0.9, 0.8]];
for (let i = 0; i < 8; i++) { const a = -2.95 + i * 0.27; FILII_TEETH.push([-0.22 + 0.52 * cos(a), -0.14 + 0.42 * sin(a)]); }
for (let i = 0; i < 3; i++) FILII_TEETH.push([0.32 + 0.02 * i, -0.3 + 0.13 * i]);
const FILII_FOLDS = [0.42, 0.02, 1.12, 0.08, 0.6, -0.16, 0.86, 0.1, 0.92, -0.2, 0.5, 0.07];
const FILII_WEB = [0.18, 0.3, 1.2, 0.09, 0.34, 0.66, 1.1, 0.09, 0.42, 0.86, 0.74, 0.08];

model('eda250c1', 'Smyleey x Godmade', 'Filii', 'body goo cross tooth hole', { tooth: 'cross', hole: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, fx = abs(x + 0.04);
  begin();
  add(cap(x, y, z, 0.86, 0.06, 0, 0.36), 0);
  melt(smax(egg(x, y - 0.06, z - 0.44, 0.9, 0.88, 0.76), max(n - 0.4, z - 1.14), 0.24), 0.14, 0);
  // Melted lumps round the foot.
  if (dist() < 0.14) swell(0.17 * smooth(0.95, 0.4, z) * (noise(x * 4.4, y * 4.4, z * 4.4, 3) - 0.42) * smooth(0.0, 0.4, ball(x, v + 0.2, n - 0.36, 0.42)));
  if (z > 0.4) melt(min(tube(x, y, z, FILII_FOLDS), tube(x, y, z, FILII_WEB)), 0.1, 0);
  if (z > 0.6) {
    // Rims round the three openings, then the tar in them.
    melt(hypot(disc(x + 0.22, y + 0.14, 0.52, 0.42), z - 1.1) - 0.085, 0.08, 0);
    melt(hypot(disc(x + 0.24, y - 0.6, 0.32, 0.2), z - 1.08) - 0.08, 0.08, 0);
    melt(hypot(disc(x - 0.56, y - 0.4, 0.26, 0.3), z - 0.92 + 0.4 * (x - 0.56)) - 0.08, 0.08, 0);
    carve(max(disc(x + 0.22, y + 0.14, 0.46, 0.36), 0.94 - z), 0.04, 1);
    carve(max(disc(x + 0.24, y - 0.6, 0.26, 0.14), 0.96 - z), 0.04, 1);
    carve(max(disc(x - 0.56, y - 0.4, 0.2, 0.24), 0.76 - z), 0.04, 1);
    for (const [a, c] of FILII_TEETH) add(egg(x - a, y - c, z - 1.18, 0.08, 0.08, 0.11), 3);
    for (const [a, c, h, k] of FILII_CROSSES) {
      const p = (x - a) / k, q = ((y - c) * 0.6 + (z - h) * 0.8) / k, r = ((y - c) * 0.8 - (z - h) * 0.6) / k;
      add(min(box(p, q - 0.34, r, 0.115, 0.44, 0.11, 0.05), box(p, q - 0.46, r, 0.32, 0.115, 0.11, 0.05)) * k, 2);
    }
  }
  if (n > 0) {
    // Face upside down: the nose under the teeth, the eyes near the ground.
    melt(limb(x, v, n, -0.08, -0.1, 0.38, -0.08, -0.36, 0.42, 0.13, 0.12), 0.1, 0);
    carve(max(poly(x + 0.08, v + 0.16, [-0.15, 0.11, 0.15, 0.11, 0.03, -0.17, -0.03, -0.17]), 0.3 - n), 0.03, 4);
    if (material() !== 4) add(limb(x, v, n, -0.08, -0.08, 0.42, -0.08, -0.3, 0.44, 0.035, 0.025), 0);
    melt(hypot(disc(fx - 0.48, v + 0.52, 0.26, 0.23), n - 0.32) - 0.085, 0.06, 0);
    carve(egg(fx - 0.48, v + 0.52, n - 0.4, 0.21, 0.18, 0.22), 0.04, 4);
    melt(tube(fx, v, n, [0.6, -0.26, 0.32, 0.09, 0.86, -0.16, 0.12, 0.08, 1.0, -0.14, -0.14, 0.05]), 0.08, 0);
  }
  return dist();
}, { step: 0.55 });

// --- Smyleey x Godmade: Sancti ---------------------------------------------------------------------------
// The third skull: crosses driven into both eyes, tar running down its cheeks, and a hand breaking out through
// the crown with two fingers raised.

const SANCTI_DRIPS = [[0.4, 0.06, 0.38, -0.36, 0.075], [0.54, 0.06, 0.58, -0.24, 0.06], [0.28, 0.06, 0.26, -0.14, 0.055]];
const SANCTI_BROW = [-0.66, 0.0, 0.92, 0.15, -0.34, -0.12, 1.12, 0.17, 0.08, -0.1, 1.1, 0.14, 0.6, 0.1, 0.96, 0.15, 0.94, 0.4, 0.7, 0.13];

model('317b9faf', 'Smyleey x Godmade', 'Sancti', 'body goo hand cross nail hole tooth', { cross: 'hand', nail: 'goo', hole: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A slumped mound with lumps of melted skin piled round the foot.
  add(smax(egg(x, y, z - 0.3, 1.02, 1.02, 0.86), smax(rect(x, y, 0.98, 0.98, 0.3), max(n - 0.36, z - 1.04), 0.2), 0.34), 0);
  if (dist() > 1.4) return dist() - 1.2;
  if (dist() < 0.2) { const w = smooth(0.9, 0.5, z) * smooth(0.36, 0.5, max(ax, y + 0.9)); swell(0.2 * w * (noise(x * 3.4, y * 3.4, z * 5, 6) - 0.4)); }
  // The brow is a sheet of skin that rises to a crooked ridge; tar lies behind it.
  melt(tube(x, y, z, SANCTI_BROW), 0.14, 0);
  if (z > 0.9) paint(0.12 - y - 0.1 * sin(x * 5), 1);
  if (n > 0) {
    // Nose, eyes, upper jaw and the open mouth.
    melt(limb(x, v, n, 0, 0.3, 0.36, 0, -0.06, 0.5, 0.14, 0.16), 0.08, 0);
    carve(max(tri(x, v - 0.02, 0.2), 0.42 - n), 0.03, 5);
    if (material() !== 5) add(limb(x, v, n, 0, 0.12, 0.52, 0, -0.08, 0.54, 0.02, 0.028), 0);
    carve(egg(ax - 0.42, v - 0.12, n - 0.42, 0.24, 0.17, 0.16), 0.05, 1);
    for (const [a, c, d, e, r] of SANCTI_DRIPS) add(limb(ax, v, n, a, c, 0.35, d + (x < 0 ? 0.03 : 0), e + (x < 0 ? 0.08 : 0), 0.36, r, r * 1.15), 1);
    melt(box(x, v + 0.24, n - 0.4, 0.34, 0.07, 0.12, 0.05), 0.05, 0);
    carve(max(rect(x, v + 0.58, 0.28, 0.24, 0.05), 0.1 - n), 0.04, 5);
    add(egg(every(x, 6, 0.1), v + 0.31, n - 0.44, 0.053, 0.075, 0.07), 6);
    add(tube(ax, v, n, [0.35, -0.2, 0.36, 0.07, 0.35, -0.86, 0.32, 0.085]), 0);
    // A cross beaten into each eye.
    add(box(ax - 0.44, v - 0.18, n - 0.64, 0.27, 0.09, 0.09, 0.04), 3);
    add(box(ax - 0.44, v - 0.18, n - 0.5, 0.08, 0.08, 0.2, 0.03), 3);
  }
  if (z > 0.8) {
    // Two crosses behind, a bar on the left and a standing one on the right.
    add(box(x + 0.6, y - 0.42, z - 1.12, 0.34, 0.085, 0.085, 0.04), 3);
    add(box(x - 0.78, y - 0.4, z - 1.06, 0.36, 0.085, 0.085, 0.04), 3);
    add(limb(x, y, z, 0.78, 0.38, 0.8, 0.78, 0.5, 1.48, 0.1, 0.095), 3);
    // The hand: two fingers up, two folded, the thumb across them.
    add(tube(x, y, z, [-0.12, 0.42, 1.0, 0.18, -0.13, 0.5, 1.38, 0.135, -0.16, 0.62, 1.86, 0.115]), 2);
    add(tube(x, y, z, [0.4, 0.46, 1.0, 0.17, 0.48, 0.54, 1.38, 0.13, 0.6, 0.64, 1.82, 0.11]), 2);
    add(min(limb(x, y, z, 0.03, 0.36, 1.1, 0.03, 0.3, 1.36, 0.13), limb(x, y, z, 0.27, 0.36, 1.1, 0.27, 0.3, 1.34, 0.13)), 2);
    add(tube(x, y, z, [0.44, 0.14, 1.0, 0.13, 0.36, 0.04, 1.2, 0.13, 0.17, 0.06, 1.42, 0.115]), 2);
    paint(ball(x - 0.18, y + 0.04, z - 1.5, 0.12), 4);
  }
  return dist();
}, { step: 0.6 });

// --- Mad Labs Keycaps: Sinister ----------------------------------------------------------------------------
// A grinning brute in a baseball cap pulled over its brow, headphones on, a heavy chain across the chest.

const SINISTER_CHAIN = [];
for (let i = 0; i < 15; i++) { const t = (i - 7) / 7, a = t * 1.3, dx = 1.3 * cos(a), dv = 1.16 * abs(t) ** 1.2 * sign(t), l = hypot(dx, dv); SINISTER_CHAIN.push([sin(a) * 1.0, -0.93 + 0.56 * abs(t) ** 2.2, dx / l, dv / l, i % 2]); }

model('5341c416', 'Mad Labs Keycaps', 'Sinister', 'body cap visor phone pad skin eye nose tooth mouth lip chain', { visor: 'cap', cap: 'body', phone: 'body', pad: 'phone', skin: 'body', nose: 'skin', lip: 'skin', chain: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.9, 0.3, 1.06, 0.3, 0.26);
  if (b > 0.9) return b - 0.75;
  add(b, 0);
  // Headphones: cups on the sides, pads against the face, the band up and over behind the cap.
  add(smax(hypot(v + 0.02, n - 0.16) - 0.33, abs(ax - 0.97) - 0.12, 0.08), 3);
  add(smax(hypot(v + 0.02, n - 0.16) - 0.2, abs(ax - 1.03) - 0.13, 0.05), 3);
  melt(smax(hypot(v - 0.02, n - 0.2) - 0.25, abs(ax - 0.76) - 0.1, 0.08), 0.03, 4);
  add(tube(ax, v, n, [0.95, 0.24, 0.1, 0.09, 0.92, 0.5, 0.0, 0.085, 0.72, 0.86, -0.08, 0.08, 0.0, 1.0, -0.1, 0.07]), 3);
  if (n > -0.4 && v > 0.05) {
    // The cap: a boxy crown, a button, and a bent visor that sticks out over the eyes.
    add(box(x * (1 + 0.22 * (v - 0.6)), v - 0.74, n - 0.1, 0.6, 0.34, 0.46, 0.24), 1);
    const u = 0.58 - 0.98 * x * x, h = n - 0.77 + 0.7 * x * x + 0.5 * (v - 0.58);
    melt(smax(smax(abs(h) - 0.06, ax - 0.7, 0.04), max(u - v, v - u - 0.3), 0.05) * 0.8, 0.05, 2);
  }
  if (n > 0) {
    // Face sunk under it.
    melt(egg(x, v + 0.12, n - 0.22, 0.74, 0.6, 0.34), 0.06, 5);
    melt(egg(x, v + 0.26, n - 0.4, 0.68, 0.36, 0.26), 0.08, 5);
    carve(egg(ax - 0.27, v - 0.15, n - 0.64, 0.17, 0.1, 0.14), 0.05, 9);
    add(egg(ax - 0.27, v - 0.14, n - 0.55, 0.1, 0.075, 0.08), 6);
    melt(limb(ax, v, n, 0.06, 0.2, 0.62, 0.38, 0.3, 0.52, 0.07, 0.07), 0.03, 5);
    add(egg(x, v - 0.03, n - 0.7, 0.1, 0.1, 0.1), 7);
    melt(egg(ax - 0.12, v + 0.02, n - 0.66, 0.085, 0.065, 0.08), 0.02, 7);
    // The grin.
    const x2 = x * x, hi = -0.13 + 0.2 * x2, lo = -0.47 + 1.32 * x2, grin = max(v - hi, lo - v) * 0.8;
    melt(hypot(max(grin - 0.03, 0), n - 0.63 + 0.3 * x2) - 0.05, 0.04, 10);
    carve(max(grin, 0.52 - n), 0.02, 9);
    if (grin < 0.1) {
      const t = every(x, 9, 0.118), c = (x - t) * (x - t), top = -0.13 + 0.2 * c, mid = -0.27 + 0.62 * c, low = -0.46 + 1.25 * c, d = 0.61 - 0.3 * c;
      add(box(t, v - (top + mid) / 2, n - d, 0.054, (top - mid) / 2, 0.08, 0.035), 8);
      const s = every(x, 8, 0.118), e = (x - s) * (x - s), m2 = -0.28 + 0.62 * e, l2 = -0.46 + 1.25 * e;
      if (m2 > l2) add(box(s, v - (m2 + l2) / 2, n - 0.6 + 0.3 * e, 0.054, (m2 - l2) / 2, 0.08, 0.035), 8);
    }
    // Folds round the mouth, the pushed-out lower lip and the chin.
    melt(tube(ax, v, n, [0.16, 0.04, 0.66, 0.045, 0.4, 0.06, 0.58, 0.06, 0.64, -0.08, 0.44, 0.07, 0.7, -0.34, 0.4, 0.075, 0.56, -0.54, 0.44, 0.06]), 0.03, 5);
    melt(egg(x, v + 0.74, n - 0.4, 0.44, 0.17, 0.24), 0.05, 5);
    melt(egg(x, v + 0.66, n - 0.62, 0.42, 0.135, 0.22), 0.02, 10);
    if (material() === 10 && v < -0.52) sink(max(ax - 0.014, v + 0.6), 0.04, 10, 0.03);
  }
  // Chain, flat links and links on edge by turns.
  if (v < -0.2 && b < 0.2 && b > -0.1) for (const [a, c, p, q, turn] of SINISTER_CHAIN) {
    const e = (x - a) * p + (v - c) * q, f = (v - c) * p - (x - a) * q;
    if (e * e + f * f < 0.06) add(turn ? hypot(max(abs(e) - 0.05, 0), f, b - 0.1) - 0.052 : hypot(rect(e, f, 0.115, 0.085, 0.08), b - 0.06) - 0.042, 11);
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#141216', eye: '#f0c040', tooth: '#ece8e0' } });

// --- Mad Labs Keycaps: Pillage The Village ---------------------------------------------------------------------
// A viking who is all beard: a ribbed helmet with a roped rim pulled down over bushy brows, a moustache that curls
// up on one side, and a round shield held out in front between two fists.

const PILLAGE_LIP = [-0.56, -0.72, 0.04, 0.08, -0.5, -0.42, 0.08, 0.1, -0.24, -0.26, 0.1, 0.09, 0.08, -0.2, 0.12, 0.09, 0.36, -0.02, 0.13, 0.1, 0.6, -0.12, 0.1, 0.11, 0.62, -0.4, 0.08, 0.1, 0.56, -0.7, 0.05, 0.08];

model('9cfc1f8b', 'Mad Labs Keycaps', 'Pillage The Village', 'body helm strap rim horn knob band brow beard shield boss', { helm: 'body', strap: 'helm', rim: 'helm', horn: 'helm', knob: 'body', band: 'horn', brow: 'body', beard: 'body', shield: 'body', boss: 'helm' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.9, 0.2, 1.04, 0.28, 0.2);
  if (b > 0.7) return b - 0.55;
  add(b, 0);
  const rim = v - 0.26 - 0.1 * x * x;
  if (rim < 0.05) {
    if (n > 0) {
      // Cheeks bunched up under the rim, a small nose in the V between them, the beard hanging inside the moustache.
      melt(egg(ax - 0.46, v - 0.06, b, 0.4, 0.17, 0.15), 0.06, 0);
      carve(max(poly(x, v, [-0.44, -0.8, -0.4, -0.4, -0.1, -0.24, 0.12, -0.18, 0.4, -0.06, 0.54, -0.2, 0.48, -0.8]), -b - 0.07), 0.07, 8);
      melt(tube(x, v, b, PILLAGE_LIP), 0.05, 0);
      add(smax(poly(ax, v, [-0.1, 0.26, 0.24, 0.24, 0.05, -0.14, -0.1, -0.14]), b - 0.2 + 0.3 * ax, 0.08), 0);
      carve(limb(ax, v, b, 0.32, 0.2, 0.18, 0.09, -0.12, 0.18, 0.035), 0.04, 0);
      add(tube(ax, v, b, [0.1, 0.03, 0.22, 0.05, 0.34, 0.12, 0.2, 0.09, 0.7, 0.15, 0.12, 0.05]), 7);
    }
    if (dist() < 0.05) {
      // Fur: combed out over the cheeks, straight down in the beard.
      const m = material(), front = n > 0 && b > -0.2 && ax < 0.9;
      if (m === 8) swell(0.024 * sin(x * 30 + 4 * noise(x * 4, v * 3, 1, 5)));
      else if (m === 0) swell(0.016 * (front ? strands(x, v, 0.3, 24) : sin(y * 26 - z * 9 + 5 * noise(x * 3, y * 3, z * 3, 5))));
      if (m === 7) swell(0.014 * sin(x * 40 + v * 24));
    }
  }
  // Helmet.
  if (v > 0) {
    paint(-rim, 1);
    const g = egg(x, v - 0.26, n + 0.1, 0.99, 0.78, 0.68);
    add(smax(g, -rim, 0.05), 1);
    if (dist() < 0.2) {
      raise(max(ax - 0.17, -rim), 0.035, 2);
      raise(max(abs(ax - 0.13) - 0.035, -rim), 0.075, 2);
      raise(max(ax - 0.035, -rim), 0.06, 2);
    }
    add(hypot(rim * 0.98, max(0, abs(g) - 0.03)) - 0.07 - 0.018 * sin(x * 28 + v * 28), 3);
    add(tube(ax, v, n, [0.7, 0.62, 0.14, 0.17, 0.86, 0.76, 0.24, 0.14, 0.9, 0.94, 0.32, 0.08, 0.83, 1.1, 0.38, 0.02]), 4);
  }
  // The shield, tipped up a little, with its rim and boss.
  if (y < -0.4) {
    const q = (y + 0.9) * 0.36 + (z - 0.24) * 0.93, h = (z - 0.24) * 0.36 - (y + 0.9) * 0.93, d = disc(x, q, 0.55, 0.27);
    add(smax(d, abs(h) - 0.09, 0.02), 9);
    add(smax(abs(d + 0.02) - 0.045, abs(h) - 0.12, 0.03), 10);
    add(egg(x, q, h - 0.08, 0.14, 0.12, 0.09), 10);
  }
  // Fists.
  if (v < -0.3) {
    const f = limb(ax, v, n, 0.8, -0.56, 0.14, 0.85, -0.84, 0.2, 0.15, 0.19);
    add(f, 5);
    add(max(f - 0.03, abs(v + 0.62 + 0.2 * (ax - 0.86)) - 0.065), 6);
  }
  return dist();
}, { step: 0.6 });

// --- Mad Labs Keycaps: Computer Love ---------------------------------------------------------------------------
// An android's face lying in an armoured collar: two arms run up either side of it and end in peaks behind the
// head, with a coloured plate over each ear.

const computerloveSeam = (u, v, a, b, c, d, e, f) => min(line(u, v, a, b, c, d, 0), line(u, v, c, d, e, f, 0));
const COMPUTERLOVE_ARM = [0.76, -0.88, 0.1, 0.78, -0.4, 0.14, 0.8, 0.1, 0.16, 0.74, 0.5, 0.2, 0.52, 0.86, 0.22];

model('4d2fbca6', 'Mad Labs Keycaps', 'Computer Love', 'body collar plate face eye iris lip port well', { collar: 'body', plate: 'body', face: 'body', eye: 'face', iris: 'eye', lip: 'face', port: 'face', well: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.03, 0.98, 0.2, 0.05);
  if (b > 1.0) return b - 0.85;
  add(b, 0);
  if (dist() < 0.06) {
    // Panels stepped into the sides.
    const u = ax > abs(y) ? y : x + 7, p = u * 3.1 + 0.6 * z, q = z * 3.4 - 0.5 * u, k = noise(floor(p) * 3.7, floor(q) * 5.1, 1, 6);
    swell(0.05 * (k - 0.5) - (min(p - floor(p), q - floor(q)) < 0.1 ? 0.03 : 0));
  }
  if (n > -0.5) {
    carve(max(disc(x, v - 0.0, 0.68, 0.86), 0.02 - n), 0.04, 8);
    // Collar arms, square in section, climbing towards the back.
    let d = 9; const p = COMPUTERLOVE_ARM;
    for (let i = 0; i < p.length - 3; i += 3) d = min(d, line(ax, v, p[i], p[i + 1], p[i + 3], p[i + 4], 0.115));
    const top = 0.3 + 0.26 * smooth(-0.6, 0.9, v);
    add(smax(d, max(n - top, -0.4 - n), 0.05), 1);
    add(max(poly(ax, v, [0.32, 0.72, 0.68, 0.62, 0.6, 1.08, 0.42, 1.12]), n - 0.62, -0.2 - n), 1);
    add(smax(max(abs(v + 0.86) - 0.085, ax - 0.78), max(n - 0.26, -0.4 - n), 0.04), 1);
    if (material() === 1 && dist() < 0.05) sink(min(abs(abs(v + 0.28) - 0.05) - 0.014, max(abs(ax - 0.34) - 0.05, v + 0.7)), 0.05, 1, 0.02);
    // Plates over the ears, and the posts at the back corners.
    const w = poly(ax, v, [0.84, 0.56, 1.0, 0.5, 1.16, 0.26, 1.02, 0.0, 0.84, -0.12]);
    add(smax(w, abs(n - 0.12 + 0.5 * (ax - 0.9)) - 0.15, 0.06), 2);
    add(box(ax - 0.9, v - 0.76, n + 0.16, 0.085, 0.13, 0.22, 0.03), 0);
  }
  if (n > 0.1) {
    visage(x * (1.02 + 0.32 * smooth(0.1, -0.85, v)), v, n, 1.1, -0.02, 0.36, 3, 4, 6);
    if (dist() < 0.05) {
      paint(max(disc(ax - 0.274, v - 0.112, 0.045, 0.045), 0.3 - n), 5);
      if (material() === 3) {
        // Seams in the shell and the socket on the forehead.
        sink(min(computerloveSeam(ax, v, 0.4, -0.12, 0.44, -0.26, 0.3, -0.42), computerloveSeam(ax, v, 0.6, 0.12, 0.44, 0.5, 0.26, 0.52)) - 0.016, 0.03, 3, 0.02);
        raise(max(abs(x) - 0.075, abs(v - 0.42) - 0.05), 0.03, 7);
      }
    }
  }
  return dist();
}, { step: 0.62 });

// --- Mad Labs Keycaps: Visitor -----------------------------------------------------------------------------------
// A grey alien looking out of the hatch of its capsule: deep eight-sided frame, ribbed corners, a round vent in
// each side.

const VISITOR_HATCH = [-0.1, 0.82, 0.55, 0.82, 0.55, 0.42, 0.66, 0.34, 0.66, -0.14, 0.34, -0.66, -0.1, -0.66];

model('18df72ea', 'Mad Labs Keycaps', 'Visitor', 'body frame well head eye plate', { frame: 'body', well: 'body', head: 'body', eye: 'head', plate: 'frame' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.9, 0.04, 1.2, 0.34, 0.06);
  if (b > 0.7) return b - 0.55;
  add(b, 0);
  if (dist() < 0.08) {
    if (ax > 0.86 && n < 0.3) {
      // Sides: the round vent, a box under it and plates.
      const r = hypot(y - 0.12, z - 0.56), a = atan2(z - 0.56, y - 0.12);
      if (r < 0.4) swell(r > 0.3 ? 0.05 : r > 0.25 ? -0.05 : r < 0.1 ? 0.03 : abs(sin(a * 3)) < 0.35 ? 0.02 : -0.05);
      else swell(abs(z - 0.3 - 0.1 * y) < 0.03 || abs(y + 0.42) < 0.03 ? -0.05 : rect(y + 0.62, z - 0.34, 0.14, 0.16) < 0 ? 0.05 : 0);
    } else if (y < -0.7 && n < 0.2) swell(abs(ax - 0.55) < 0.05 ? 0.05 : abs(z - 0.42) < 0.025 ? -0.04 : 0);
  }
  if (n > -0.35) {
    const h = poly(ax, v, VISITOR_HATCH);
    if (n > 0) {
      add(smax(h - 0.15, abs(n - 0.32) - 0.14, 0.04), 1);
      // Ribs fan over the lower corners.
      const q = ax - 0.76, w = v + 0.52, d = rect(q * 0.86 - w * 0.5, w * 0.86 + q * 0.5, 0.13, 0.27, 0.04), s = (w * 0.86 + q * 0.5) * 52;
      add(smax(d, abs(n - 0.3) - 0.1 - 0.024 * sin(s), 0.03), 1);
      // The latch at the bottom, and the posts at the top.
      add(smax(rect(x, v + 0.8, 0.44, 0.14, 0.03), n - 0.5, 0.03), 5);
      if (material() === 5) sink(max(abs(rect(x, v + 0.8, 0.24, 0.075, 0.02)) - 0.016, 0.3 - n), 0.04, 5, 0.02);
    }
    add(smax(rect(ax - 0.8, v - 0.8, 0.12, 0.27, 0.05), abs(n - 0.16) - 0.38, 0.06), 1);
    carve(max(h, -0.22 - n), 0.02, 2);
    // The head, big brow over a pointed chin.
    if (h < 0.1) {
      const k = 1 - 0.55 * smooth(0.0, -0.75, v);
      add(egg(x / k, v - 0.02, n + 0.06, 0.62, 0.64, 0.46) * 0.6, 3);
      melt(egg(x, v + 0.36, n - 0.18, 0.24, 0.26, 0.2), 0.12, 3);
      const p = (ax - 0.3) * 0.96 + (v + 0.1) * 0.28, q = (v + 0.1) * 0.96 - (ax - 0.3) * 0.28;
      melt(limb(ax, v, n, 0.05, -0.04, 0.42, 0.44, 0.1, 0.24, 0.05, 0.05), 0.08, 3);
      add(egg(p, q, n - 0.31, 0.215, 0.115, 0.1), 4);
      melt(limb(x, v, n, 0, -0.1, 0.36, 0, -0.34, 0.4, 0.04, 0.055), 0.05, 3);
      if (material() === 3) { carve(max(abs(v + 0.5 + 0.2 * x * x) - 0.02, ax - 0.12, 0.2 - n), 0.02, 2); }
    }
  }
  return dist();
}, { step: 0.6, defaults: { well: '#141417' } });

// --- Mad Labs Keycaps: Critical Damage ----------------------------------------------------------------------------
// A war robot with half its face shot away and the skull showing: a wedge of a crest over the brow, gun barrels at
// three corners and a bent bar across the front.

model('f8f134b7', 'Mad Labs Keycaps', 'Critical Damage', 'body helm crest visor mask eye skull hole gun bore guard bar knob', {
  helm: 'body', crest: 'helm', visor: 'helm', mask: 'body', skull: 'body', gun: 'body', guard: 'body', bar: 'body', knob: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.04, 1.02, 0.16, 0.06);
  if (b > 1.0) return b - 0.85;
  add(b, 0);
  if (dist() < 0.07) {
    const u = ax > abs(y) ? y : x + 7, p = u * 2.9, q = z * 3.2, k = noise(floor(p) * 3.7, floor(q) * 5.1, 1, 9);
    swell(0.06 * (k - 0.4) - (min(p - floor(p), q - floor(q)) < 0.1 ? 0.03 : 0));
  }
  if (n > -0.2) {
    // The hollow the head sits in, then the head: helmet above, mask on one side, skull on the other.
    carve(max(rect(x, v + 0.2, 0.74, 0.56, 0.08), 0.0 - n), 0.03, 7);
    add(smax(egg(x, v - 0.3, n - 0.04, 0.72, 0.68, 0.5), 0.06 - v, 0.05), 1);
    if (x < 0.06) {
      add(smax(smax(box(x + 0.26, v + 0.24, n - 0.18, 0.36, 0.4, 0.26, 0.1), x + 0.32 * abs(v + 0.2) - 0.06, 0.03), -v - 0.5 - 0.5 * x, 0.05), 4);
      sink(max(min(abs(v + 0.16 + 0.5 * x), abs(v + 0.26 + 0.5 * x), abs(v + 0.36 + 0.5 * x)) - 0.02, abs(x + 0.11) - 0.09), 0.05, 7, 0.02);
      carve(egg(x + 0.32, v - 0.0, n - 0.48, 0.24, 0.11, 0.12), 0.03, 7);
      const p = (x + 0.32) * 0.95 - (v - 0.0) * 0.3, q = (v - 0.0) * 0.95 + (x + 0.32) * 0.3;
      add(egg(p, q, n - 0.42, 0.19, 0.085, 0.07), 5);
    }
    if (x > -0.12) {
      const s = smin(egg(x - 0.26, v - 0.0, n - 0.18, 0.34, 0.3, 0.28), limb(x, v, n, 0.1, -0.1, 0.36, 0.16, -0.46, 0.36, 0.12, 0.13), 0.1);
      melt(smin(s, limb(x, v, n, 0.26, -0.22, 0.36, 0.56, -0.14, 0.24, 0.08, 0.06), 0.06), 0.02, 6);
      carve(egg(x - 0.32, v - 0.0, n - 0.46, 0.18, 0.15, 0.2), 0.03, 7);
      carve(max(poly(x - 0.05, v + 0.22, [0, 0.13, 0.08, -0.08, -0.05, -0.08]), 0.3 - n), 0.02, 7);
      add(egg(every(x - 0.18, 3, 0.09), v + 0.56, n - 0.42, 0.045, 0.075, 0.06), 6);
    }
    // Brim, crest and the hood behind it.
    add(smax(hypot(max(0, abs(disc(x, v + 0.08, 0.7, 0.32)) - 0.03), max(0, abs(n - 0.46 + 0.5 * x * x) - 0.14)) - 0.055, 0.08 - v, 0.03), 3);
    add(smax(poly(ax, v, [-0.1, 1.06, 0.3, 0.94, 0.42, 0.56, -0.1, 0.5]), n - 0.6 + 0.45 * ax, 0.04), 1);
    add(smax(poly(ax, v, [0, 0.62, 0.36, 0.6, 0.3, 0.42, 0.12, 0.08, 0, 0.06]), n - 0.78 + 0.5 * max(0, ax - 0.13) + 0.35 * max(0, v - 0.2), 0.03), 2);
    // Barrels: two at the back corners, a stepped one at the front left.
    for (const [a, c, h, r] of [[-0.72, 0.76, 0.62, 0.21], [0.74, 0.72, 0.58, 0.195]]) {
      const d = hypot(x - a, v - c);
      add(smax(d - r - (n < h - 0.14 ? 0.02 * sin(n * 40) - 0.03 : 0), max(n - h, -0.4 - n), 0.04), 8);
      carve(max(d - r * 0.62, h - 0.2 - n), 0.02, 9);
    }
    const g = hypot(x + 0.74, v + 0.42);
    add(smax(max(g - 0.31, (abs(x + 0.74) + abs(v + 0.42)) * 0.707 - 0.29), max(n - 0.34, -0.3 - n), 0.03), 8);
    add(smax(g - 0.24, max(n - 0.52, -0.3 - n), 0.03), 8);
    add(smax(g - 0.16, max(n - 0.7, -0.3 - n), 0.03), 8);
    carve(max(g - 0.09, 0.56 - n), 0.02, 9);
    // Plate and mouth guard, struts, a lump of rubble, the bar.
    add(smax(poly(x, v, [-0.5, -0.16, -0.42, -0.16, -0.32, -0.74, -0.56, -0.74]), n - 0.46, 0.03), 0);
    add(box(x + 0.02, v + 0.62, n - 0.42, 0.1, 0.15, 0.12, 0.03), 10);
    add(min(limb(x, v, n, 0.62, -0.1, 0.24, 0.92, -0.02, 0.14, 0.045), limb(x, v, n, 0.58, -0.42, 0.26, 0.9, -0.14, 0.18, 0.045), limb(x, v, n, 0.9, 0.02, 0.14, 0.94, -0.4, 0.14, 0.05)), 0);
    const e = ball(x - 0.82, v + 0.56, n - 0.24, 0.18);
    add(e < 0.05 ? (e - 0.05 * noise(x * 14, v * 14, n * 14, 4)) * 0.8 : e, 12);
    add(smax(max(abs(v + 0.8 + 0.03 * sin(x * 4)) - 0.08, ax - 0.98), max(n - 0.4, -0.3 - n), 0.03), 11);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#58b0c4', hole: '#151417', bore: '#151417' } });

// --- Mad Labs Keycaps: Dogo -------------------------------------------------------------------------
// A square-jawed bulldog in a foul mood: brow pulled down in a V, underbite, and a tusk at each
// corner of the mouth with drool running from it.

model('f308c68b', 'Mad Labs Keycaps', 'Dogo', 'body eye nose tusk drool shade', { nose: 'body', tusk: 'body', drool: 'body', shade: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.3, 1.15, 0.1, 0.2), 0);
  if (n > -0.6) {
    // Flat skull, wide jowls.
    melt(box(x * (1 + 0.16 * (v - 0.1)), v - 0.4, n - 0.1, 0.76, 0.5, 0.36, 0.26), 0.12, 0);
    melt(egg(ax - 0.52, v + 0.42, n - 0.12, 0.5, 0.52, 0.4), 0.12, 0);
    // Ears: folded cups standing out of the top corners.
    if (v > 0.3) {
      const p = (ax - 0.72) * 0.92 - (v - 0.7) * 0.36, q = (v - 0.7) * 0.92 + (ax - 0.72) * 0.36;
      const e = poly(p, q, [-0.3, -0.14, -0.16, 0.2, 0.01, 0.46, 0.15, 0.26, 0.22, -0.16]);
      melt(smax(e, abs(n - 0.14) - 0.12, 0.07), 0.05, 0);
      carve(max(e + 0.085, 0.13 - n, -q - 0.05), 0.04, 5);
    }
  }
  if (n > 0) {
    // Eyes under two heavy slabs of brow.
    carve(egg(ax - 0.44, v + 0.01, n - 0.6, 0.29, 0.17, 0.2), 0.08, 0);
    add(smax(egg(ax - 0.44, v + 0.03 - 0.2 * (ax - 0.44), n - 0.42, 0.25, 0.17, 0.11), v - 0.07 - 0.36 * (ax - 0.44), 0.03), 1);
    melt(tube(ax, v, n, [0.07, 0.05, 0.57, 0.1, 0.4, 0.2, 0.54, 0.12, 0.74, 0.36, 0.36, 0.1]), 0.06, 0);
    // Muzzle in two fat lobes, the nose on top of them.
    melt(egg(ax - 0.21, v + 0.36, n - 0.5, 0.27, 0.21, 0.24), 0.05, 0);
    melt(egg(x, v + 0.12, n - 0.5, 0.17, 0.2, 0.16), 0.06, 0);
    add(egg(x, v + 0.2 - 0.12 * ax, n - 0.72, 0.24, 0.135, 0.11), 2);
    // The mouth: a dark line that droops to the corners, the lower lip pushed out under it.
    const m = v + 0.57 + 0.16 * ax * ax;
    melt(tube(ax, v, n, [0, -0.69, 0.56, 0.1, 0.32, -0.71, 0.5, 0.1, 0.6, -0.73, 0.34, 0.08]), 0.05, 0);
    carve(max(abs(m) - 0.03, ax - 0.68, 0.36 - n), 0.02, 5);
    carve(egg(x, v + 0.9, n - 0.56, 0.2, 0.05, 0.1), 0.05, 0);
    // Drool, long on one side, then the tusks standing in it.
    add(tube(ax, v, n, [0.48, -0.55, 0.56, 0.06, 0.66, -0.58, 0.54, 0.09, 0.76, -0.62, 0.46, 0.08]), 4);
    if (x < 0) add(tube(x, v, n, [-0.72, -0.56, 0.52, 0.085, -0.77, -0.76, 0.46, 0.09, -0.75, -0.94, 0.4, 0.12]), 4);
    else add(tube(x, v, n, [0.72, -0.56, 0.5, 0.08, 0.75, -0.8, 0.42, 0.085]), 4);
    add(tube(ax, v, n, [0.62, -0.54, 0.56, 0.1, 0.7, -0.36, 0.58, 0.095, 0.69, -0.16, 0.58, 0.035]), 3);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Maison of the West: “Voir” Resin Drawn Blank ---------------------------------------------------
// A plain key with one cartoon eye drawn on it in resin, flush with the top.

model('9393cede', 'Maison of the West', '“Voir” Resin Drawn Blank', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0.04, 1.0), 0);
  return dist();
}, { step: 0.8 });

// --- Maison of the West: Thelonius ------------------------------------------------------------------
// A teddy bear sitting on top of the key in relief, one paw held out and the other waving.

const THELONIUS_LOW = [-0.2, 0.17, 1.03, 0.12, -0.46, 0.07, 1.05, 0.115, -0.58, 0.3, 1.05, 0.095];
const THELONIUS_HIGH = [0.24, 0.17, 1.03, 0.12, 0.47, 0.17, 1.05, 0.12, 0.57, 0.55, 1.05, 0.105];

model('f2a9768', 'Maison of the West', 'Thelonius', 'body bear belly leg foot muzzle eye', { belly: 'bear', leg: 'belly', foot: 'bear', muzzle: 'bear' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.1, 0.02, 1.0), 0);
  if (z > 0.8) {
    const e = (x - 0.01) + 0.04 * (y - 0.5);
    add(smin(tube(x, y, z, THELONIUS_LOW), tube(x, y, z, THELONIUS_HIGH), 0.02), 1);
    add(box(x - 0.02, y + 0.12, z - 0.98, 0.3 - 0.06 * y, 0.42, 0.21, 0.17), 2);
    add(egg(abs(e) - 0.2, y - 0.69, z - 1.04, 0.095, 0.09, 0.09), 1);
    add(egg(e, y - 0.52, z - 1.02, 0.25, 0.23, 0.22), 1);
    melt(egg(e + 0.03, y - 0.44, z - 1.2, 0.12, 0.1, 0.08), 0.02, 5);
    add(ball(e + 0.03, y - 0.48, z - 1.27, 0.045), 6);
    add(ball(abs(e + 0.02) - 0.11, y - 0.57, z - 1.2, 0.042), 6);
    // Legs spread, the soles turned to the typist.
    add(limb(x, y, z, -0.12, -0.44, 1.02, -0.4, -0.5, 1.05, 0.16, 0.14), 3);
    add(limb(x, y, z, 0.18, -0.44, 1.02, 0.36, -0.42, 1.05, 0.16, 0.16), 3);
    const a = (x + 0.52) * 0.87 - (y + 0.5) * 0.5, b = (y + 0.5) * 0.87 + (x + 0.52) * 0.5;
    add(egg(a, b, z - 1.06, 0.12, 0.2, 0.17), 4);
    const p = (x - 0.45) * 0.97 + (y + 0.43) * 0.24, q = (y + 0.43) * 0.97 - (x - 0.45) * 0.24;
    add(egg(p, q, z - 1.07, 0.14, 0.22, 0.18), 4);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1c181a' } });

// --- Maison of the West: Como La Flor ---------------------------------------------------------------
// A single long-stemmed rose laid across the key, the bloom hanging over its back corner.

const COMOLA_STEM = [-0.14, 0.55, 1.0, 0.075, -0.55, 0.46, 0.99, 0.075, -0.2, -0.26, 0.97, 0.075, 0.06, -0.7, 0.93, 0.08, 0.28, -0.84, 0.55, 0.075, 0.56, -0.97, 0.12, 0.05];

model('49b69cc2', 'Maison of the West', 'Como La Flor', 'body top rose stem', { top: 'body' }, (x, y, z) => {
  const c = cap(x, y, z, 0.74, 0.08, 0.03, 0.95);
  begin();
  add(c, 0);
  if (z > 0.8) paint(rect(x, y - 0.04, 0.64, 0.64, 0.12), 1);
  if (c < 0.3 && y < 0.95) {
    // The stem follows the key over its front edge.
    add(tube(x, y, z, COMOLA_STEM), 3);
    // Thorn at the bend and one leaf on its own stalk.
    add(limb(x, y, z, -0.55, 0.46, 1.02, -0.68, 0.6, 1.06, 0.075, 0.02), 3);
    const p = (x + 0.62) * 0.98 - (y + 0.2) * 0.17, q = (y + 0.2) * 0.98 + (x + 0.62) * 0.17;
    const leaf = max(hypot(p, q - 0.16) - 0.37, hypot(p, q + 0.16) - 0.37);
    add(smax(leaf, abs(c - 0.05) - 0.07, 0.05) + (abs(q) < 0.02 ? 0.02 : 0), 3);
    add(hypot(max(line(x, y, -0.4, -0.22, -0.2, -0.26, 0.0), 0), c - 0.03) - 0.07, 3);
  }
  if (z > 0.7) {
    // Calyx: a cup with one sepal up and one down.
    add(limb(x, y, z, -0.24, 0.55, 1.05, -0.06, 0.56, 1.12, 0.09, 0.19), 3);
    add(tube(x, y, z, [-0.08, 0.6, 1.16, 0.1, -0.08, 0.8, 1.14, 0.05, -0.12, 0.98, 1.12, 0.02]), 3);
    add(tube(x, y, z, [-0.08, 0.5, 1.14, 0.1, -0.1, 0.32, 1.1, 0.05, -0.17, 0.2, 1.06, 0.02]), 3);
    // The bloom lies on its side, petals wrapped round and open at the far end.
    const a = (x - 0.3) * 0.98 - (y - 0.56) * 0.17, b = (y - 0.56) * 0.98 + (x - 0.3) * 0.17, h = z - 1.16;
    if (hypot(a, b, h) < 0.75) {
      const s = a * 0.62 + h * 0.78, t = a * 0.78 - h * 0.62;
      add(egg(a, b, h, 0.42, 0.3, 0.27), 2);
      melt(egg(a - 0.13, b, h - 0.05, 0.27, 0.3, 0.25), 0.04, 2);
      if (dist() < 0.06 && material() === 2) {
        const r = hypot(t - 0.02, b), w = atan2(b, t - 0.02);
        const k = (r + 0.022 * w) / 0.135;
        if (s > 0.05 && r < 0.29) swell((abs(k - floor(k) - 0.5) - 0.25) * 0.14);
        else swell(-0.045 * smooth(0.03, 0.0, min(abs(b - 0.06 - 0.8 * (a + 0.1)), abs(b + 0.02 + 0.7 * (a + 0.16)))));
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- Maison of the West: Cretin ---------------------------------------------------------------------
// A blockhead of a skull with two ringed eyes; the coloured core of the key shows through the
// sockets, the nose and the gap above its slab of a lower jaw.

const CRETIN_NOSE = [0, 0.17, 0.09, 0.0, 0.1, -0.09, 0.05, -0.12, 0, -0.09];

model('80e2b918', 'Maison of the West', 'Cretin', 'body eye core nose', { nose: 'core' }, (x, y, z) => {
  const ax = abs(x), v = y * 0.94 + (z - 0.85) * 0.34, n = (z - 0.85) * 0.94 - y * 0.34;
  begin();
  // Skull block, standing back from the jaw.
  const w = 0.86 + 0.06 * (0.9 - z);
  add(smax(box(x, y - 0.18, z - 0.62, w, 0.78, 0.72, 0.16), n - 0.2, 0.12), 0);
  if (v < 0 && n > -0.6) carve(max(v + 0.3 - 0.05 * x * x, -0.36 - n), 0.05, 0);
  // Core in the gap, then the jaw round it with its corners turned up.
  add(box(x, v + 0.42, n + 0.2, 0.8, 0.24, 0.26, 0.05), 2);
  add(box(x, y + 0.74, z - 0.33, 0.98, 0.26, 0.33, 0.13), 0);
  melt(box(ax - 0.88, y + 0.42, z - 0.38, 0.1, 0.4, 0.38, 0.08), 0.06, 0);
  melt(limb(ax, y, z, 0.88, -0.66, 0.6, 0.9, -0.36, 0.78, 0.1, 0.07), 0.05, 0);
  add(box(x, y, z - 0.2, 0.95, 0.95, 0.2, 0.1), 0);
  if (n > -0.2 && v > -0.4) {
    // Eye rings: a raised lip, a deep bowl and the core at the bottom of it.
    const e = disc(ax - 0.37, v - 0.3 + 0.12 * (ax - 0.37), 0.235, 0.225);
    melt(hypot(e - 0.03, n - 0.2) - 0.085, 0.06, 0);
    carve(max(e + 0.02, 0.06 - n), 0.05, 0);
    add(max(e + 0.085, abs(n - 0.04) - 0.06), 1);
    // Nose: a pinched hole with a rim.
    const o = poly(ax, v + 0.12, CRETIN_NOSE);
    melt(hypot(o - 0.03, n - 0.21) - 0.06, 0.05, 0);
    carve(max(o - 0.015, 0.08 - n), 0.02, 3);
  }
  // Temples: a hollow with folds of skin running out of it.
  if (ax > 0.7) {
    const p = y - 0.1, q = z - 0.72;
    carve(egg(ax - 0.98, p, q, 0.13, 0.3, 0.24), 0.05, 0);
    if (dist() < 0.06 && hypot(p, q) < 0.34) swell(0.035 * sin(p * 26 + q * 12));
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Maison of the West: North Sole -----------------------------------------------------------------
// The ball of a trainer's sole on a square block: a pivot disc, rings round it, a fan of treads.

const NORTHSOLE_RAYS = [0.2, 0.22, 0.12, 0.07, 0.04, -0.08, -0.04, -0.23, -0.12, -0.42];

model('63a5c9b9', 'Maison of the West', 'North Sole', 'body sole', { sole: 'body' }, (x, y, z) => {
  begin();
  add(box(x, y, z - 0.34, 0.94, 0.94, 0.4, 0.1), 0);
  add(box(x, y, z - 0.8, 0.96, 0.96, 0.17, 0.09), 1);
  if (z > 0.78 && dist() < 0.12) {
    const u = x + 0.2, w = y - 0.1, r = hypot(u, w);
    const fan = x > 0 && w < 0.13 && w > -0.2 - 0.36 * (x - 0.05);
    let h = 0;
    if (r < 0.28) h = 0.02;
    else if (r < 0.345) h = -0.08;
    else if (fan) {
      let d = 9;
      for (let i = 0; i < 10; i += 2) d = min(d, line(x, y, 0.08, NORTHSOLE_RAYS[i], 0.98, NORTHSOLE_RAYS[i + 1], 0));
      h = -0.085 * smooth(0.045, 0.012, d);
    } else {
      const k = (r - 0.345) / 0.132;
      h = -0.055 * smooth(0.45, 1, abs((k - floor(k)) * 2 - 1));
      h -= 0.085 * smooth(0.045, 0.012, min(line(x, y, -0.98, 0.24, -0.46, 0.12, 0), line(x, y, -0.98, 0.1, -0.46, 0.1, 0)));
    }
    swell(h);
  }
  return dist();
}, { step: 0.6 });

// --- Maison of the West: South Sole -----------------------------------------------------------------
// The heel of the same sole: a round-ended channel, lugs fanning out from it and stepped treads above.

model('bb30caf8', 'Maison of the West', 'South Sole', 'body sole', { sole: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(box(x, y, z - 0.34, 0.94, 0.94, 0.4, 0.1), 0);
  add(box(x, y, z - 0.8, 0.96, 0.96, 0.17, 0.09), 1);
  if (z > 0.62 && dist() < 0.12) {
    const w = y + 0.08, slot = w > 0 ? ax : hypot(x, w), arc = w > 0 ? ax : hypot(x, w * 1.02);
    let d = 9;
    if (w > -0.02) {
      // Treads: every groove takes a step up halfway in and tips down towards the edge.
      const s = y + 0.16 * ax - (ax < 0.42 ? 0.1 : 0);
      d = min(d, abs(every(s - 0.45, 5, 0.235)));
      if (ax < 0.6) d = min(d, max(abs(ax - 0.42), abs(every(s - 0.45 + (ax < 0.42 ? 0.1 : 0) - 0.05, 5, 0.235)) - 0.06));
    } else {
      const a = atan2(-w, x), k = slot < 0.62 ? PI / 9 : PI / 14, q = a - k * round(a / k);
      d = min(d, abs(slot * sin(q)) - 0.014 * slot);
    }
    let h = 0;
    if (slot < 0.13) h = -0.1;
    else if (slot < 0.19) h = 0.02;
    else if (z > 0.78) h = -0.085 * smooth(0.036, 0.01, min(d, abs(arc - 0.62)));
    else h = arc > 0.7 ? -0.08 * smooth(0.04, 0.014, d) : 0;
    swell(h);
  }
  return dist();
}, { step: 0.55 });

// --- ProjectKey: Void Mask X ------------------------------------------------------------------------
// The Void Mask again with its helmet closed: a glossy visor with two horns swept out of it, held by
// broad plates at the temples, the bare teeth and the two cans below.

const VOIDX_RIDGE = [0, 0.72, 0.5, 0.07, 0.34, 0.74, 0.5, 0.08, 0.66, 0.88, 0.42, 0.08, 0.88, 1.08, 0.34, 0.03];
const VOIDX_PLATE = [0.58, -0.28, 0.72, 0.12, 0.84, 0.44, 1.06, 0.4, 1.08, -0.02, 0.96, -0.34];

model('cc9f1194', 'ProjectKey', 'Void Mask X', 'body dome pane tooth can can2 ring ring2 plug hole', { pane: 'dome', tooth: 'body', can: 'body', can2: 'can', ring: 'can', ring2: 'can2', plug: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.1, 0.9, 0.02, 0.1), 0);
  if (n < 0.1 && dist() < 0.05) swell(abs(every(z - 0.36, 2, 0.34)) < 0.02 || abs(every(ax > abs(y) ? y : x, 3, 0.5)) < 0.02 ? -0.03 : 0);
  if (n > -0.6 && v > -0.4) {
    // Helmet, fuller above the ridge that runs from horn to horn, narrowing down to the nose.
    const w = 0.84 - 0.34 * smooth(0.2, -0.3, v);
    const h = smax(box(x, v - 0.32, n - 0.02, w, 0.62, 0.46, 0.22), n - 0.5 + 0.34 * x * x, 0.08);
    add(h, 1);
    melt(egg(x, v - 0.82, n - 0.16, 0.6, 0.22, 0.34), 0.06, 1);
    melt(tube(ax, v, n, VOIDX_RIDGE), 0.07, 1);
    melt(limb(ax, v, n, 0.66, 0.7, 0.22, 0.91, 1.1, 0.32, 0.24, 0.015), 0.1, 1);
    if (n > 0.2 && v < 0.62) paint(ax - 0.66 + 0.3 * smooth(0.2, -0.3, v), 2);
  }
  if (n > -0.3) {
    // Temple plates: a tall flap with three holes, a round port behind it.
    add(smax(poly(ax, v, VOIDX_PLATE), abs(n - 0.1 - 0.25 * (0.9 - ax)) - 0.2, 0.06), 0);
    melt(limb(ax, v, n, 1.0, 0.4, 0.12, 1.02, -0.1, 0.18, 0.06, 0.09), 0.05, 0);
    if (n > 0.1) for (let i = 0; i < 3; i++) carve(ball(ax - 0.86 + 0.02 * i, v - 0.22 + 0.11 * i, n - 0.36, 0.045), 0.01, 9);
  }
  if (n > 0) {
    // Cheek bars, the arch of the nose and the snout.
    add(tube(ax, v, n, [0.2, -0.38, 0.52, 0.1, 0.52, -0.32, 0.44, 0.11, 0.86, -0.12, 0.28, 0.12]), 0);
    add(egg(x, v + 0.32, n - 0.42, 0.34, 0.16, 0.24), 0);
    carve(max(poly(ax, v, [0, 0.12, 0.12, -0.14, 0.07, -0.24, 0, -0.2]), 0.4 - n), 0.02, 9);
    add(tube(ax, v, n, [0, 0.16, 0.57, 0.075, 0.12, -0.02, 0.63, 0.075, 0.25, -0.22, 0.6, 0.09]), 0);
    add(box(x, v + 0.52, n - 0.36, 0.42, 0.14, 0.2, 0.08), 9);
    add(egg(every(x, 5, 0.105), v + 0.48, n - 0.6 + 0.5 * x * x, 0.055, 0.13, 0.07), 3);
    add(limb(ax, v, n, 0.31, -0.36, 0.56, 0.33, -0.6, 0.59, 0.075, 0.025), 3);
    add(box(x, v + 0.72, n - 0.46, 0.17, 0.11, 0.2, 0.05), 0);
    add(box(ax - 0.36, v + 0.66 - 0.4 * (ax - 0.36), n - 0.38, 0.15, 0.1, 0.2, 0.05), 0);
    add(ball(ax - 0.17, v + 0.9, n - 0.34, 0.1), 8);
    // Cans, a cross set into each lid.
    const u = ax - 0.76, w = v + 0.5, h = n - 0.4, s = u * 0.66 - w * 0.3 + h * 0.69;
    const a = u * 0.413 + w * 0.911, b = -u * 0.629 + w * 0.286 + h * 0.723, r = hypot(a, b), m = x > 0 ? 4 : 5;
    add(smax(r - 0.225, abs(s + 0.08) - 0.12, 0.03), m + 2);
    add(smax(r - 0.265, abs(s - 0.13) - 0.1, 0.04), m);
    carve(max(r - 0.185, 0.16 - s, 0.04 - min(abs(a + b), abs(a - b)) * 0.707), 0.01, m);
  }
  return dist();
}, { step: 0.6, defaults: { hole: '#1b1a1e' } });

// --- ProjectKey: GunDog -----------------------------------------------------------------------------
// The head of an armoured robot hound, built from flat plates: a faceted helmet, narrow eyes under
// it, a stub of a snout, and long guards swept back along both cheeks. It looks a little to one side.

/** An armour slat from a to b in plan, w to either side, its top falling away outwards from height h0 (h1 at b). */
const gundogSlat = (p, q, z, ax, ay, bx, by, w, h0, h1, deep) => {
  const dx = bx - ax, dy = by - ay, l = hypot(dx, dy), s = ((p - ax) * dx + (q - ay) * dy) / l, t = ((q - ay) * dx - (p - ax) * dy) / l;
  const top = lerp(h0, h1, s / l) - 0.55 * (t + w);
  return max(abs(s - l / 2 - 0.3 * t) - l / 2, abs(t) - w, (z - top) * 0.84, (z - top + 1.2 * (w - 0.05 - abs(t + 0.0)) * -1) * 0.6, top - deep - z);
};

model('42e427c9', 'ProjectKey', 'GunDog', 'body eye gap', { gap: 'body' }, (x, y, z) => {
  const p = x * 0.93 + y * 0.36, q = y * 0.93 - x * 0.36, ap = abs(p);
  begin();
  // Skirt with cut corners.
  add(max(box(x, y, z - 0.36, 1 - 0.14 * z, 1 - 0.14 * z, 0.36, 0.02), (abs(x) + abs(y)) * 0.707 - 1.26 + 0.12 * z), 0);
  if (z > 0.3) {
    add(max(ap - 0.76, abs(q) - 0.8, z - 0.96 + 0.2 * ap), 2);
    // Helmet: a tall crown cut in flat facets, the front one sloping down between the eyes.
    const c = q - 0.46;
    const crown = max(ap - 0.44, abs(c) - 0.54, (z - 1.56 + 0.62 * max(0, ap - 0.2)) * 0.85, (z - 1.6 + 0.75 * (c - 0.12)) * 0.8, (z - 1.34 - 0.72 * (c + 0.2)) * 0.81, (ap - 0.62 + 0.55 * max(0, -c - 0.02)) * 0.9);
    add(crown, 0);
    if (crown < 0.04 && z > 0.9 && c < 0.4) swell(min(abs(c + 0.12 + 0.35 * ap), abs(ap - 0.27 - 0.5 * max(0, c))) < 0.018 ? -0.035 : 0);
    // Eyes, set deep on either side of the bridge.
    add(egg(ap - 0.36, q + 0.02 - 0.3 * (ap - 0.36), z - 1.0, 0.19, 0.15, 0.13), 1);
    // Snout: a wedge of plates, stepping down to the nose.
    const d = q + 0.42;
    const snout = max(ap - 0.25 + 0.12 * max(0, -d), abs(d) - 0.46, (z - 1.22 - 0.34 * d + 0.7 * max(0, ap - 0.11)) * 0.8, (z - 1.28 - 1.5 * (d + 0.36)) * 0.55);
    add(snout, 0);
    if (snout < 0.04 && z > 0.8) swell(abs(d + 0.08 + (ap < 0.12 ? 0 : 0.8 * (ap - 0.12))) < 0.018 ? -0.035 : 0);
    // Cheek guards in overlapping slats: short ones high at the back, long ones running forwards.
    add(gundogSlat(-ap, q, z, -0.7, 0.88, -0.34, 0.14, 0.14, 1.36, 1.26, 0.6), 0);
    add(gundogSlat(-ap, q, z, -0.9, 0.62, -0.58, 0.1, 0.12, 1.12, 1.06, 0.6), 0);
    add(gundogSlat(-ap, q, z, -0.6, 0.06, -0.38, -0.96, 0.13, 1.2, 1.02, 0.7), 0);
    add(gundogSlat(-ap, q, z, -0.84, 0.02, -0.64, -0.84, 0.13, 0.98, 0.8, 0.7), 0);
  }
  return max(dist(), abs(x) - 1.12, abs(y) - 1.12, -z);
}, { step: 0.55, defaults: { eye: '#3c1c28' } });

// --- ProjectKey: Boney ------------------------------------------------------------------------------
// A small skull deep in a heavy hood, two flame-shaped horns growing through the cloth.

model('d6da4d51', 'ProjectKey', 'Boney', 'body skull horn eye hole', { horn: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.14, 1.12, 0.2, 0.2), 0);
  if (n > -0.6) {
    melt(egg(x, v - 0.02, n - 0.12, 0.88, 0.92, 0.5), 0.12, 0);
    // The hood comes to a corner on either side at the back.
    melt(limb(ax, v, n, 0.6, 0.56, 0.1, 1.04, 0.8, 0.02, 0.24, 0.03), 0.12, 0);
  }
  if (dist() < 0.14) {
    // Folds pulled round from the chin and hanging down the flanks.
    const f = n > 0.05 ? v + 0.62 - 0.55 * ax * ax : z * 0.8 - 0.35 * y;
    if (v < 0.15 || n < 0.05) swell(0.045 * sin(f * 14 + 0.8) * smooth(0.1, -0.2, v) * smooth(0.02, 0.3, z));
  }
  if (n > 0) {
    // Cloth gathered in two slack loops under the chin.
    melt(tube(ax, v, n, [0, -0.88, 0.44, 0.075, 0.42, -0.76, 0.42, 0.075, 0.82, -0.36, 0.26, 0.06]), 0.05, 0);
    melt(tube(ax, v, n, [0.3, -1.0, 0.3, 0.06, 0.72, -0.78, 0.26, 0.07, 1.0, -0.3, 0.02, 0.05]), 0.05, 0);
    const d = disc(x, v + 0.02 - 0.05 * ax, 0.62, 0.7);
    melt(hypot(d - 0.05, n - 0.5) - 0.095, 0.08, 0);
    carve(max(d, 0.02 - n), 0.06, 0);
    if (d < 0.1) {
      // Skull: a broad brow, cheekbones, upper teeth and no jaw.
      add(egg(x, v - 0.16, n - 0.18, 0.59, 0.5, 0.42), 1);
      melt(egg(ax - 0.36, v + 0.2, n - 0.3, 0.2, 0.17, 0.2), 0.05, 1);
      melt(box(x, v + 0.42, n - 0.36, 0.25, 0.2, 0.2, 0.09), 0.06, 1);
      melt(tube(ax, v, n, [0.04, 0.06, 0.62, 0.05, 0.28, 0.16, 0.6, 0.06, 0.5, 0.06, 0.44, 0.05]), 0.05, 1);
      carve(egg(ax - 0.29, v + 0.03, n - 0.66, 0.205, 0.175, 0.2), 0.03, 4);
      add(egg(ax - 0.29, v + 0.035, n - 0.49, 0.18, 0.15, 0.06), 3);
      carve(max(poly(ax, v + 0.25, [0, 0.11, 0.085, -0.06, 0.035, -0.09, 0, -0.04]), 0.36 - n), 0.02, 4);
      carve(max(abs(abs(every(x, 6, 0.09)) - 0.045) - 0.012, abs(v + 0.5) - 0.09, ax - 0.26, 0.46 - n), 0.01, 4);
    }
    // Horns.
    add(tube(ax, v, n, [0.74, 0.1, 0.4, 0.12, 0.8, 0.3, 0.5, 0.165, 0.78, 0.55, 0.56, 0.12, 0.83, 0.74, 0.56, 0.065, 0.93, 0.92, 0.54, 0.015]), 2);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#8c948c', hole: '#1c1a20' } });

// --- ProjectKey: 3 Eyes Ghost -----------------------------------------------------------------------
// A grinning hannya mask wrapped round a square key: a third eye in the forehead, a crest of leaves
// above it, long horns, and carved ornament down the sides.

const EYES3_BROW = [0.08, 0.06, 0.24, 0.08, 0.54, 0.2, 0.9, 0.42, 0.86, 0.54, 0.52, 0.46, 0.26, 0.32];

model('99ec6fde', 'ProjectKey', '3 Eyes Ghost', 'body horn eye mouth tooth', { horn: 'body', tooth: 'body', mouth: 'eye' }, (x, y, h) => {
  const z = h + 0.12, ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.08, 1.12, 0.12, 0.1), 0);
  add(box(x, y, h - 0.1, 0.92, 0.92, 0.12, 0.04), 0);
  // Side ornament: a medallion, with a band of triangles under it.
  if (n < 0.1 && dist() < 0.1) {
    const p = ax > abs(y) ? y : x, r = hypot(p - 0.02, z - 0.62);
    if (r < 0.34) swell(r > 0.26 ? 0.05 : r > 0.2 ? -0.04 : abs(p + z - 0.64) < 0.05 ? 0.05 : 0);
    else if (z < 0.26) swell(abs(p * 4 - floor(p * 4) - 0.5) * 2 < (z - 0.02) * 4 ? 0.03 : -0.03);
  }
  if (n > -0.4) {
    // Cheeks and the heavy jaw with a spur at each corner.
    melt(egg(ax - 0.52, v + 0.1, n - 0.14, 0.4, 0.3, 0.36), 0.08, 0);
    melt(egg(x, v + 0.74, n - 0.18, 0.64, 0.22, 0.38), 0.08, 0);
    melt(limb(ax, v, n, 0.72, -0.84, 0.32, 0.82, -0.5, 0.36, 0.13, 0.05), 0.05, 0);
    melt(limb(ax, v, n, 0.8, -0.34, 0.2, 0.98, 0.0, 0.12, 0.13, 0.04), 0.05, 0);
    // Crest: petals fanned over the crown.
    if (v > 0.3) {
      add(egg(x, v - 0.82, n - 0.34, 0.13, 0.26, 0.14), 0);
      add(egg((ax - 0.25) * 0.97 - (v - 0.78) * 0.24, (v - 0.78) * 0.97 + (ax - 0.25) * 0.24, n - 0.3, 0.12, 0.25, 0.14), 0);
      add(egg((ax - 0.46) * 0.87 - (v - 0.7) * 0.5, (v - 0.7) * 0.87 + (ax - 0.46) * 0.5, n - 0.26, 0.11, 0.24, 0.14), 0);
      add(tube(ax, v, n, [0.68, 0.6, 0.24, 0.16, 0.82, 0.82, 0.34, 0.13, 0.88, 1.02, 0.42, 0.095, 0.85, 1.2, 0.5, 0.055, 0.78, 1.32, 0.56, 0.012]), 1);
    }
  }
  if (n > 0) {
    const near = box(x, v + 0.12, n - 0.4, 0.92, 0.86, 0.46);
    if (near > 0.2) return max(min(dist(), near), -h);
    // Slit eyes under two leaf-shaped brows.
    carve(max(poly(ax, v, [0.16, 0.0, 0.36, 0.16, 0.74, 0.28, 0.66, 0.06, 0.36, -0.06]), 0.34 - n), 0.03, 2);
    add(smax(poly(ax, v, EYES3_BROW), abs(n - 0.5 + 0.28 * ax) - 0.12, 0.07), 0);
    melt(tube(ax, v, n, [0.16, -0.08, 0.56, 0.04, 0.4, -0.12, 0.54, 0.05, 0.72, 0.06, 0.4, 0.04]), 0.04, 0);
    // The third eye.
    const e = max(hypot(x, v - 0.24) - 0.36, hypot(x, v - 0.68) - 0.36);
    add(smax(e - 0.06, abs(n - 0.46) - 0.16, 0.06), 0);
    carve(max(e + 0.03, 0.46 - n), 0.02, 2);
    add(ball(x, v - 0.45, n - 0.5, 0.135), 0);
    carve(ball(x, v - 0.45, n - 0.65, 0.075), 0.01, 2);
    // Nose.
    melt(limb(x, v, n, 0, 0.14, 0.56, 0, -0.14, 0.72, 0.09, 0.12), 0.06, 0);
    melt(egg(ax - 0.13, v + 0.17, n - 0.64, 0.1, 0.075, 0.09), 0.03, 0);
    // A wide grin, corners pulled up into the cheeks, teeth above and below the dark.
    melt(egg(x, v + 0.46, n - 0.22, 0.66, 0.32, 0.34), 0.06, 0);
    const up = v + 0.38 - 0.5 * ax * ax, lo = v + 0.72 - 0.9 * ax * ax;
    melt(tube(ax, v, n, [0, -0.32, 0.6, 0.06, 0.26, -0.27, 0.56, 0.065, 0.5, -0.15, 0.46, 0.065, 0.7, -0.14, 0.34, 0.05]), 0.04, 0);
    melt(tube(ax, v, n, [0, -0.79, 0.54, 0.07, 0.3, -0.7, 0.5, 0.07, 0.6, -0.42, 0.42, 0.06, 0.72, -0.2, 0.32, 0.04]), 0.04, 0);
    carve(max(up, -lo, ax - 0.52, 0.4 - 0.3 * x * x - n), 0.02, 3);
    add(egg(every(x, 7, 0.125), up + 0.06, n - 0.52 + 0.35 * x * x, 0.056, 0.075, 0.07), 4);
    add(egg(every(x, 6, 0.125), lo - 0.05, n - 0.5 + 0.35 * x * x, 0.054, 0.065, 0.07), 4);
    add(limb(ax, v, n, 0.44, -0.5, 0.46, 0.45, -0.24, 0.5, 0.065, 0.02), 4);
    melt(egg(x, v + 0.86, n - 0.5, 0.18, 0.09, 0.1), 0.05, 0);
  }
  return max(dist(), -h);
}, { step: 0.5, defaults: { eye: '#1c181c' } });

// --- ProjectKey: Evil Bros - Red Oni ----------------------------------------------------------------
// An oni's skull under a head of cloud-like curls: a gem of a third eye set in a resin patch on the
// brow, a great resin beard boiling out from under the teeth, and a rope tied beneath it.

model('4f2a677c', 'ProjectKey', 'Evil Bros - Red Oni', 'body hair horn crest gem eye beard rope tooth', { crest: 'beard', gem: 'eye', rope: 'hair', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 0.98, 0.0, 0.14), 1);
  if (n < 0.34 && dist() < 0.3) {
    // Curls all over the back and the flanks.
    const h = floor(z / 0.27), p = ax > abs(y - 0.1) ? y + 0.13 * (h & 1) : x + 0.13 * (h & 1);
    melt(hypot(dist() - 0.0, p - 0.3 * round(p / 0.3), z - 0.27 * h - 0.135) - 0.15, 0.04, 1);
  }
  if (n > -0.5 && v > 0) {
    melt(egg(x, v - 0.4, n - 0.02, 0.82, 0.62, 0.44), 0.08, 1);
    if (n < 0.36) for (const [a, b, c, r] of [[0.8, 0.5, 0.0, 0.2], [0.62, 0.84, 0.04, 0.2], [0.24, 0.98, 0.06, 0.21], [0.86, 0.2, -0.04, 0.18]]) melt(ball(ax - a, v - b, n - c, r), 0.04, 1);
  }
  if (n > 0) {
    const near = box(x, v - 0.1, n - 0.4, 1.05, 1.12, 0.42);
    if (near > 0.2) return max(min(dist(), near), -z);
    // Face: brow, cheekbones and two spurs sweeping out past the temples.
    add(egg(x, v - 0.3, n - 0.2, 0.72, 0.54, 0.4), 0);
    melt(egg(ax - 0.42, v - 0.04, n - 0.3, 0.38, 0.28, 0.28), 0.08, 0);
    add(tube(ax, v, n, [0.62, 0.2, 0.4, 0.1, 0.84, 0.26, 0.34, 0.07, 0.96, 0.44, 0.3, 0.02]), 0);
    add(tube(ax, v, n, [0.66, -0.06, 0.36, 0.09, 0.88, 0.0, 0.3, 0.07, 1.02, 0.18, 0.26, 0.02]), 0);
    // Slanted eyes inside fat lids.
    const p = (ax - 0.38) * 0.92 + (v - 0.1) * 0.39, q = (v - 0.1) * 0.92 - (ax - 0.38) * 0.39, e = disc(p, q, 0.25, 0.12);
    melt(hypot(e - 0.045, n - 0.52) - 0.075, 0.05, 0);
    carve(max(e, 0.44 - n), 0.03, 5);
    melt(tube(ax, v, n, [0.1, 0.12, 0.62, 0.075, 0.34, 0.3, 0.62, 0.08, 0.62, 0.38, 0.46, 0.06]), 0.05, 0);
    // Nose bones and the upper teeth.
    melt(egg(x, v + 0.12, n - 0.62, 0.1, 0.14, 0.1), 0.05, 0);
    melt(egg(ax - 0.09, v + 0.21, n - 0.64, 0.075, 0.06, 0.07), 0.03, 0);
    // Horns.
    add(tube(ax, v, n, [0.52, 0.52, 0.42, 0.165, 0.66, 0.74, 0.52, 0.14, 0.7, 0.96, 0.62, 0.085, 0.64, 1.18, 0.7, 0.015]), 2);
    // Resin patch with the gem in it: one big drop and a small one.
    if (v > 0.1) {
      const g = disc(x, v - 0.56, 0.32, 0.36);
      if (g < 0.2) {
        add(egg(x, v - 0.56, n - 0.42, 0.3 + 0.03 * sin(v * 24), 0.38, 0.24), 3);
        add(egg(x + 0.02, v - 0.6, n - 0.66, 0.115, 0.16, 0.1), 4);
        add(ball(x - 0.06, v - 0.4, n - 0.7, 0.085), 4);
      }
    }
    // Beard: ropes of resin running outwards, over a dark mouth.
    if (v < 0.05) {
      const b = v + 0.52 - 0.12 * ax * ax;
      add(egg(x, b, n - 0.24, 0.96, 0.32, 0.44), 6);
      if (material() === 6 && dist() < 0.1) {
        const a = atan2(b - 0.34, x), r = hypot(x, b - 0.34);
        swell(0.05 * sin(a * 11 + 3 * sin(r * 6)) + 0.03 * sin(r * 22 + a * 4));
      }
      add(egg(every(x, 6, 0.1), v + 0.31 - 0.2 * x * x, n - 0.66 + 0.4 * x * x, 0.05, 0.08, 0.06), 8);
    }
  }
  // Rope under the beard.
  if (v < -0.5 && n > -0.3) {
    const t = x * 7;
    add(tube(ax, v, n, [0, -0.92, 0.36, 0.12, 0.5, -0.88, 0.3, 0.12, 0.92, -0.62, 0.08, 0.1]) + 0.02 * sin((t + v * 7) * 3), 7);
  }
  return max(dist(), -z);
}, { step: 0.5, name: 'Evil Bros: Red Oni', defaults: { eye: '#4c4448' } });

// --- Creasi Workshop: shared by Miki, Miki The Witch, Soul Grace, Dreva, Vega and Terminus ----------------
// Curves that know how far along and how far to the side a point lies, for strands of hair and for plaits.
// These sculpts have many parts, so the basic shapes are written out here in a quicker form.

const creasiLen = (a, b, c = 0) => sqrt(a * a + b * b + c * c);
const creasiEgg = (x, y, z, a, b, c) => {
  const p = x / a, q = y / b, r = z / c, k = sqrt(p * p + q * q + r * r);
  if (k < 1e-4) return -min(a, b, c);
  const s = p / a, t = q / b, w = r / c;
  return (k * (k - 1)) / sqrt(s * s + t * t + w * w);
};
const creasiLimb = (x, y, z, ax, ay, az, bx, by, bz, r1, r2 = r1) => {
  const a = bx - ax, b = by - ay, c = bz - az, px = x - ax, py = y - ay, pz = z - az;
  const t = clamp((px * a + py * b + pz * c) / (a * a + b * b + c * c)), i = px - a * t, j = py - b * t, k = pz - c * t;
  return sqrt(i * i + j * j + k * k) - r1 - (r2 - r1) * t;
};
/** A smooth curve through points x, v, n, radius; k pieces between two points. */
const creasiCurve = (p, k = 3) => {
  const m = p.length / 4, q = [], s = [], at = (i, j) => p[clamp(i, 0, m - 1) * 4 + j];
  for (let i = 0; i < m - 1; i++) for (let u = 0; u < k; u++) { const t = u / k; q.push([0, 1, 2, 3].map((j) => { const a = at(i - 1, j), b = at(i, j), c = at(i + 1, j), d = at(i + 2, j); return j === 3 ? lerp(b, c, t) : b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))); })); }
  q.push(p.slice(-4));
  const mid = [0, 1, 2].map((j) => { const l = q.map((e) => e[j]); return (max(...l) + min(...l)) / 2; });
  let r = 0, far = 0; for (const e of q) r = max(r, creasiLen(e[0] - mid[0], e[1] - mid[1], e[2] - mid[2]) + e[3]);
  // Each piece: start, direction, one over its length squared, radius and its change, way so far, length, one over its flat length.
  for (let i = 1; i < q.length; i++) { const [a, b, c, e] = q[i - 1], x = q[i][0] - a, y = q[i][1] - b, z = q[i][2] - c, l = creasiLen(x, y, z); s.push(a, b, c, x, y, z, 1 / (l * l), e, q[i][3] - e, far, l, 1 / (creasiLen(x, y) + 1e-6)); far += l; }
  return { s: Float64Array.from(s), x: mid[0], y: mid[1], z: mid[2], r };
};
let creasiFar = 0, creasiLat = 0;
const creasiPath = (x, y, z, { s }) => {
  let best = 9, at = 0, on = 0;
  for (let i = 0; i < s.length; i += 12) {
    const px = x - s[i], py = y - s[i + 1], pz = z - s[i + 2], a = s[i + 3], b = s[i + 4], c = s[i + 5];
    let t = (px * a + py * b + pz * c) * s[i + 6]; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const u = px - a * t, v = py - b * t, w = pz - c * t, d = sqrt(u * u + v * v + w * w) - s[i + 7] - s[i + 8] * t;
    if (d < best) { best = d; at = i; on = t; }
  }
  creasiFar = s[at + 9] + s[at + 10] * on; creasiLat = ((x - s[at]) * s[at + 4] - (y - s[at + 1]) * s[at + 3]) * s[at + 11];
  return best;
};
const creasiNear = (d) => d < dist() + 0.06;
/** True when a curve is too far away to matter here; a far one only counts as its ball. */
const creasiSkip = (x, v, n, c, m) => { const a = x - c.x, b = v - c.y, e = n - c.z, g = sqrt(a * a + b * b + e * e) - c.r; if (g > dist()) return true; if (g > 0.12) { add(g, m); return true; } return false; };
/** A lock of hair: grooves run along it. */
const creasiLock = (x, v, n, c, m, deep = 0.018, fine = 40) => { if (creasiSkip(x, v, n, c, m)) return; const d = creasiPath(x, v, n, c); add(d < 0.06 && deep ? d + deep * cos(creasiLat * fine) : d, m); };
/** A plait (side 0) or a twisted cord (side 1). */
const creasiCord = (x, v, n, c, m, pitch = 0.13, side = 0, deep = 0.045) => { if (creasiSkip(x, v, n, c, m)) return; const d = creasiPath(x, v, n, c); if (d > 0.08) return add(d, m); const f = (creasiFar + 0.8 * (side ? creasiLat : abs(creasiLat))) / pitch, g = 2 * abs(f - floor(f) - 0.5); add(d + deep * g * g, m); };
/** A young woman's face, eyes on v = 0.1, chin at -0.62; painted by each sculpt. */
const creasiFace = (u, v, n, m) => {
  const a = abs(u);
  add(creasiEgg(u, v - 0.12, n - 0.04, 0.5, 0.56, 0.42), m);
  melt(creasiEgg(u, v + 0.3, n - 0.12, 0.34, 0.33, 0.33), 0.24, m);
  if (n < 0.2) return;
  carve(creasiEgg(a - 0.23, v - 0.12, n - 0.58, 0.16, 0.08, 0.12), 0.08, m);
  melt(creasiLimb(u, v, n, 0, 0.1, 0.43, 0, -0.1, 0.51, 0.03, 0.05), 0.1, m);
  melt(creasiEgg(u, v + 0.31, n - 0.43, 0.13, 0.075, 0.08), 0.06, m);
};
/** A painted stroke through points x, v, x, v, … */
const creasiStroke = (x, v, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

// --- Creasi Workshop: Miki ------------------------------------------------------------------------------
// A sleeping face under a braided headband, a flower and a tuft of hair tied at the temple, a scarf and one
// shoulder with a square patch.

const mikiHead = creasiCurve([-0.14, 0.62, 0.6, 0.06, -0.07, 0.84, 0.5, 0.07, 0.02, 1.02, 0.3, 0.07, 0.08, 1.08, 0.0, 0.06]), mikiSide = creasiCurve([-0.14, 0.62, 0.6, 0.05, -0.3, 0.6, 0.54, 0.06, -0.46, 0.66, 0.42, 0.05]);
const mikiPlaitA = creasiCurve([-0.02, 0.9, 0.42, 0.09, 0.34, 0.92, 0.36, 0.12, 0.7, 0.74, 0.22, 0.125, 0.92, 0.44, 0.06, 0.115, 1.0, 0.14, -0.08, 0.08], 2), mikiPlaitB = creasiCurve([0.1, 1.04, 0.18, 0.1, 0.48, 1.04, 0.08, 0.12, 0.84, 0.82, -0.08, 0.125, 1.02, 0.46, -0.22, 0.1], 2);
const mikiFall = [
  [-0.04, 0.74, 0.54, 0.06, 0.34, 0.74, 0.52, 0.1, 0.7, 0.46, 0.38, 0.11, 0.8, 0.04, 0.34, 0.11, 0.78, -0.36, 0.36, 0.11, 0.6, -0.72, 0.44, 0.08, 0.36, -0.92, 0.48, 0.012],
  [0.0, 0.8, 0.46, 0.05, 0.46, 0.76, 0.42, 0.09, 0.78, 0.4, 0.28, 0.11, 0.88, -0.04, 0.24, 0.12, 0.9, -0.5, 0.2, 0.12, 0.78, -0.94, 0.26, 0.02],
].map((p) => creasiCurve(p));
const mikiShort = creasiCurve([0.42, 0.64, 0.5, 0.04, 0.65, 0.36, 0.46, 0.065, 0.66, 0.08, 0.48, 0.06, 0.55, -0.12, 0.54, 0.01]), mikiCheek = creasiCurve([-0.16, 0.7, 0.54, 0.04, -0.42, 0.5, 0.5, 0.07, -0.57, 0.14, 0.46, 0.065, -0.54, -0.26, 0.46, 0.055, -0.34, -0.62, 0.5, 0.04, -0.16, -0.72, 0.54, 0.01]);
const mikiCurl = creasiCurve([-0.6, 0.16, 0.34, 0.06, -0.68, -0.14, 0.36, 0.08, -0.6, -0.46, 0.42, 0.09, -0.32, -0.72, 0.52, 0.085, 0.0, -0.8, 0.56, 0.065, 0.12, -0.7, 0.58, 0.015]);
const mikiTuft = creasiCurve([-0.48, 0.5, 0.44, 0.11, -0.44, 0.76, 0.5, 0.18, -0.5, 0.96, 0.44, 0.185, -0.68, 1.09, 0.36, 0.125, -0.89, 1.06, 0.3, 0.06, -0.99, 0.9, 0.28, 0.012]), mikiTuftLow = creasiCurve([-0.48, 0.62, 0.46, 0.1, -0.6, 0.44, 0.52, 0.14, -0.68, 0.18, 0.52, 0.11, -0.62, -0.02, 0.52, 0.015]);

model('d9ce9a8f', 'Creasi Workshop', 'Miki', 'body skin lock braid tuft band flower core leaf coat trim scarf ink lip gem', { lock: 'body', braid: 'lock', tuft: 'braid', band: 'tuft', core: 'band', leaf: 'band', trim: 'band', scarf: 'coat', gem: 'core' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Long hair falling back over the key.
  add(wedge(x, y, z, 0.88, 0.24, 1.15, 0.02, 0.2), 0);
  melt(creasiEgg(x - 0.06, v - 0.3, n + 0.04, 0.88, 0.8, 0.46), 0.12, 0);
  if (dist() > 0.75) return dist() - 0.6;
  if (dist() < 0.05) swell(0.022 * sin((x * 1.1 - 0.35 * v + (x > 0.2 ? 0.5 * n : 0)) * 32));
  if (n < -0.4) return dist();
  if (v < -0.2 && n > -0.2) {
    // Shoulder with its patch, collar, and a scarf hanging in folds.
    add(box(x + 0.54, v + 0.76, n - 0.0, 0.52, 0.42, 0.5, 0.34), 9);
    if (n > 0.1 && creasiNear(rect(x + 0.7, v + 0.8, 0.4, 0.4))) {
      const p = (x + 0.7) * 0.9 + (v + 0.8) * 0.44, q = (v + 0.8) * 0.9 - (x + 0.7) * 0.44, r = rect(p, q, 0.25, 0.25, 0.03);
      raise(max(r, -0.075 - r), 0.045, 10);
      raise(rect(p, q, 0.09, 0.1, 0.01), 0.04, 10);
      raise(rect(p, q, 0.05, 0.06, 0.01), 0.065, 14);
    }
    const f = creasiEgg(x - 0.16, v + 0.86, n - 0.16, 0.3, 0.36, 0.38);
    add(f < 0.06 ? f + 0.03 * sin((x - 0.1 * v) * 34) : f, 11);
    add(tube(x, v, n, [-0.46, -0.46, 0.26, 0.1, -0.14, -0.74, 0.4, 0.1, 0.24, -0.74, 0.42, 0.1, 0.58, -0.44, 0.28, 0.1]), 9);
  }
  if (n > -0.1) {
    // The face is tipped to one side and a little turned.
    const a = (x - 0.07 + 0.1 * (n - 0.35)) / 1.24, b = (v - 0.02) / 1.18, h = (n - 0.08) / 1.18, u = a * 0.985 + b * 0.17, w = b * 0.985 - a * 0.17, au = abs(u);
    if (creasiNear(ball(u, w + 0.04, h - 0.1, 0.72))) {
      creasiFace(u, w, h, 1);
      if (h > 0.2 && material() === 1) {
        // Closed lids: a drooping lash line, a little red above its outer end, high thin brows.
        const e = au - 0.225, f = w - 0.075 - 0.12 * e - 2.2 * e * e;
        paint(max(abs(f - 0.045) - 0.026, abs(e - 0.03) - 0.1), 13);
        paint(max(abs(f) - 0.021, abs(e) - 0.125), 12);
        paint(creasiStroke(au, w, [0.09, 0.235, 0.22, 0.3, 0.35, 0.285], 0.027), 12);
        paint(max(disc(au - 0.045, w + 0.285, 0.075, 0.038), au - 0.125), 13);
        paint(disc(u, w + 0.345, 0.085, 0.042), 13);
      }
    }
    // Locks round the face.
    creasiLock(x, v, n, mikiCurl, 2);
    creasiLock(x, v, n, mikiCheek, 0);
    creasiLock(x, v, n, mikiShort, 0);
    for (const p of mikiFall) creasiLock(x, v, n, p, 2);
  }
  // Two plaits over the crown, the headband and its pendant.
  if (v > -0.1) {
    creasiCord(x, v, n, mikiPlaitB, 3, 0.15);
    creasiCord(x, v, n, mikiPlaitA, 3, 0.15);
    creasiCord(x, v, n, mikiHead, 5, 0.17, 1, 0.03);
    creasiCord(x, v, n, mikiSide, 5, 0.15, 1, 0.03);
    if (n > 0.3) {
      add(creasiEgg(x + 0.14, v - 0.6, n - 0.62, 0.11, 0.11, 0.07), 5);
      paint(creasiLen(x + 0.14, v - 0.6) - 0.05, 14);
      add(creasiEgg(x + 0.12, v - 0.45, n - 0.61, 0.045, 0.075, 0.05), 14);
    }
  }
  if (x < -0.1 && v > -0.4) {
    // Leaves, the flower turned outwards, and the tuft.
    add(creasiEgg((x + 0.96) * 0.7 + (v - 0.74) * 0.7, (v - 0.74) * 0.7 - (x + 0.96) * 0.7, n - 0.16, 0.08, 0.2, 0.05), 8);
    add(creasiEgg((x + 0.76) * 0.94 + (v + 0.04) * 0.34, (v + 0.04) * 0.94 - (x + 0.76) * 0.34, n - 0.36, 0.09, 0.2, 0.05), 8);
    const p = (x + 0.84) * 0.92 + (n - 0.3) * 0.38, h = (n - 0.3) * 0.92 - (x + 0.84) * 0.38, q = v - 0.34, r = creasiLen(p, q);
    if (r < 0.5) {
      const t = atan2(q, p), w = 0.016 * cos(t * 10);
      add(smax(r - 0.33 - 1.6 * w, abs(h - 0.0 - 0.25 * r) - 0.05, 0.04), 6);
      add(smax(r - 0.235 + w, abs(h - 0.08 - 0.2 * r) - 0.05, 0.04), 6);
      carve(max(abs(r - 0.24) - 0.014, 0.02 - h), 0.02, 6);
      add(creasiEgg(p, q, h - 0.14, 0.135, 0.135, 0.08) + 0.012 * cos(t * 6), 7);
    } else add(r - 0.42, 6);
    creasiLock(x, v, n, mikiTuftLow, 4, 0.022, 44);
    creasiLock(x, v, n, mikiTuft, 4, 0.024, 40);
  }
  return dist();
}, { step: 0.6, defaults: { ink: '#1f1b24', lip: '#d8404c' } });

// --- Creasi Workshop: Miki The Witch ----------------------------------------------------------------------
// Miki behind a mask of scales that grows into a crown of tall spikes, with two blades, a serpent's eye and
// bony fingers at the temple, a big lock and a cord on the other side.

const witchMask = [-0.1, -0.22, 0.02, -0.09, 0.14, -0.11, 0.24, -0.01, 0.38, -0.04, 0.48, 0.06, 0.62, 0.04, 0.7, 0.13, 0.88, 0.12, 0.94, 0.62, -0.56, 0.62, -0.54, 0.04, -0.42, -0.08, -0.28, -0.1];
const witchSpikes = [[-0.5, 0.44, 0.36, -0.6, 1.14, 0.16, 0.15], [-0.18, 0.54, 0.52, -0.22, 1.34, 0.36, 0.17], [0.24, 0.56, 0.52, 0.26, 1.4, 0.34, 0.17], [0.64, 0.5, 0.38, 0.7, 1.32, 0.2, 0.16], [0.88, 0.36, 0.14, 1.0, 0.94, -0.04, 0.12]];
const witchBig = creasiCurve([-0.74, -0.02, 0.38, 0.07, -0.86, 0.4, 0.38, 0.15, -0.84, 0.86, 0.34, 0.14, -0.66, 1.32, 0.26, 0.015]), witchSmall = creasiCurve([-0.56, 0.1, 0.54, 0.06, -0.62, 0.44, 0.52, 0.11, -0.56, 0.74, 0.48, 0.085, -0.42, 0.96, 0.44, 0.012]);
const witchBones = [[-0.68, 0.18, 0.54, 0.05, -0.62, -0.06, 0.6, 0.07, -0.58, -0.3, 0.58, 0.045, -0.5, -0.52, 0.54, 0.06], [-0.86, 0.06, 0.42, 0.05, -0.79, -0.16, 0.5, 0.07, -0.74, -0.4, 0.5, 0.045, -0.64, -0.64, 0.5, 0.055]].map((p) => creasiCurve(p, 1));
const witchLock = creasiCurve([0.62, 0.08, 0.52, 0.05, 0.84, -0.06, 0.44, 0.1, 0.9, -0.42, 0.38, 0.14, 0.76, -0.8, 0.42, 0.11, 0.48, -1.0, 0.46, 0.06, 0.28, -1.0, 0.48, 0.01]), witchTip = creasiCurve([0.62, 0.08, 0.54, 0.045, 0.64, -0.14, 0.58, 0.065, 0.46, -0.34, 0.62, 0.01]);
const witchChin = creasiCurve([-0.5, -0.28, 0.46, 0.05, -0.56, -0.52, 0.48, 0.085, -0.4, -0.72, 0.54, 0.07, -0.16, -0.74, 0.58, 0.01]), witchCord = creasiCurve([0.52, 0.14, 0.58, 0.055, 0.82, 0.1, 0.44, 0.06, 1.0, -0.16, 0.26, 0.06, 1.05, -0.5, 0.16, 0.06, 1.04, -0.9, 0.12, 0.05]);
const witchPlait = creasiCurve([0.06, 0.7, 0.42, 0.09, 0.04, 1.0, 0.26, 0.1, 0.02, 1.12, -0.04, 0.09]);

model('d5db95c9', 'Creasi Workshop', 'Miki The Witch', 'body crown skin lip lock cord scarf blade tine bone bird eye ink trim gem', { lock: 'body', cord: 'lock', scarf: 'body', blade: 'lock', tine: 'blade', bird: 'lock', trim: 'lock', gem: 'ink', bone: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.22, 1.1, 0.02, 0.18), 0);
  melt(creasiEgg(x - 0.04, v - 0.42, n + 0.08, 0.8, 0.7, 0.5), 0.1, 0);
  if (dist() > 0.8) return dist() - 0.65;
  if (dist() < 0.05 && (x > 0.5 || n < 0)) swell(0.02 * sin((x - 0.3 * v) * 26));
  // A plait over the bare crown.
  if (v > 0.4) creasiCord(x, v, n, witchPlait, 5, 0.15);
  if (v < -0.2 && n > -0.2) {
    // Scarf in rolls, bony links along the hem, the shoulder patch.
    add(tube(x, v, n, [-0.5, -0.94, 0.22, 0.12, 0.0, -1.06, 0.36, 0.12, 0.6, -0.92, 0.26, 0.12]), 6);
    add(tube(x, v, n, [-0.5, -0.76, 0.24, 0.12, 0.08, -0.94, 0.44, 0.12, 0.66, -0.68, 0.26, 0.12]), 6);
    add(tube(x, v, n, [-0.44, -0.54, 0.26, 0.1, 0.1, -0.82, 0.48, 0.1, 0.58, -0.5, 0.3, 0.1]), 6);
    if (v < -0.8 && n > 0.2) { const p = every(x + 0.02, 5, 0.19); add(creasiLimb(p, v, n, 0, -0.98, 0.5, 0.03, -1.1, 0.46, 0.05, 0.05), 9); add(creasiLimb(p, v, n, 0.03, -0.98, 0.5, 0.05, -0.87, 0.56, 0.035, 0.01), 9); }
    if (x < -0.3) {
      add(box(x + 0.76, v + 0.8, n - 0.02, 0.32, 0.34, 0.46, 0.22), 13);
      const p = (x + 0.78) * 0.96 + (v + 0.8) * 0.28, q = (v + 0.8) * 0.96 - (x + 0.78) * 0.28;
      if (n > 0.1) { const r = rect(p, q, 0.2, 0.22, 0.03); raise(max(r, -0.06 - r), 0.04, 9); paint(rect(p, q, 0.08, 0.1, 0.01), 14); }
    }
  }
  if (n > 0) {
    // Only nose, mouth and chin come out from under the mask.
    const a = (x - 0.1 + 0.1 * (n - 0.35)) / 1.26, b = (v + 0.05) / 1.2, h = (n - 0.13) / 1.2, u = a * 0.99 + b * 0.12, w = b * 0.99 - a * 0.12;
    if (v < 0.4 && creasiNear(ball(u, w + 0.1, h - 0.1, 0.7))) {
      creasiFace(u, w, h, 2);
      if (h > 0.2 && material() === 2) { paint(max(disc(abs(u) - 0.045, w + 0.285, 0.085, 0.036), abs(u) - 0.135), 3); paint(disc(u, w + 0.35, 0.095, 0.045), 3); }
    }
    creasiLock(x, v, n, witchChin, 4);
    creasiLock(x, v, n, witchTip, 4);
    creasiLock(x, v, n, witchLock, 4, 0.02, 34);
    creasiCord(x, v, n, witchCord, 5, 0.1, 1, 0.035);
  }
  // Eyes of the headdress, one on each side.
  if (abs(x) > 0.5 && v < 0.6 && v > -0.6) {
    add(creasiEgg(x + 0.88, v - 0.04, n - 0.14, 0.2, 0.34, 0.34), 10);
    if (n > 0.2) { const e = creasiLen(x + 0.91, v - 0.04); raise(e - 0.17, 0.03, 12); raise(e - 0.13, 0.045, 11); if (e < 0.065) paint(-1, 12); }
    add(creasiEgg(x - 0.88, v - 0.06, n - 0.04, 0.22, 0.32, 0.32), 10);
    if (x > 0.9) { const e = creasiLen(y + 0.02, z - 0.72); paint(e - 0.14, 12); paint(e - 0.105, 11); paint(e - 0.05, 12); }
  }
  // The mask: ribs sweep up from its point, each row of scales lapping over the next.
  if (v > -0.4) {
    if (n > -0.1 && creasiNear(box(x - 0.17, v - 0.22, n - 0.4, 0.8, 0.5, 0.42))) {
      const q = abs(x + 0.09), s = creasiEgg(x - 0.15, v - 0.24, n - 0.06, 0.84, 0.86, 0.7), g = (q * 1.05 + 0.3 * v) / 0.21, e = 2 * abs(g - floor(g) - 0.5), r = (v + 0.28 - 0.46 * q) / 0.23 - 0.45 * e * e;
      let d = smax(smax(s, poly(x, v, witchMask), 0.05), 0.1 - n, 0.04);
      if (d < 0.1) d += 0.06 * (r - floor(r)) - 0.03 + 0.014 * e * e - 0.05 * smooth(0.07, 0.0, q);
      add(d, 1);
    }
    if (v > 0.2) for (const [a, b, c, d, e, f, r] of witchSpikes) {
      if (!creasiNear(creasiLimb(x, v, n, a, b, c, d, e, f, r + 0.05, 0.08))) continue;
      melt(creasiLimb(x, v, n, a, b, c, d, e, f, r, 0.012), 0.12, 1);
      melt(creasiLimb(x, v, n, lerp(a, d, 0.42), lerp(b, e, 0.42), lerp(c, f, 0.42), lerp(a, d, 0.62), lerp(b, e, 0.62), lerp(c, f, 0.62), 0.045, 0.085), 0.03, 1);
    }
  }
  if (x < -0.2) {
    creasiLock(x, v, n, witchBig, 7, 0.018, 36);
    creasiLock(x, v, n, witchSmall, 8, 0.016, 36);
    for (const p of witchBones) creasiCord(x, v, n, p, 9, 0.24, 0, 0.02);
  }
  return dist();
}, { step: 0.6, defaults: { ink: '#1c1a20', lip: '#e0564a', eye: '#f2efe8' } });

// --- Creasi Workshop: Soul Grace --------------------------------------------------------------------------
// A face half hidden by a hand, glassy wings on either side of the hat, a serpent's eyes and small skulls
// below the wrist, a curling ribbon and a dark glass ball in the other corner.

const graceWing = [0.6, 0.06, 0.78, 0.1, 1.0, 0.38, 0.92, 0.38, 1.06, 0.6, 0.98, 0.57, 1.08, 0.79, 0.99, 0.75, 1.05, 0.96, 0.96, 0.91, 0.95, 1.12, 0.88, 1.05, 0.78, 1.27, 0.68, 1.2, 0.59, 1.04, 0.54, 0.82, 0.52, 0.44];
const graceBangs = [[0.02, 1.06, 0.42, 0.07, 0.3, 0.98, 0.5, 0.14, 0.58, 0.78, 0.48, 0.13, 0.62, 0.56, 0.5, 0.07, 0.48, 0.46, 0.56, 0.012], [0.04, 1.02, 0.46, 0.06, 0.18, 0.84, 0.58, 0.1, 0.38, 0.68, 0.61, 0.08, 0.56, 0.64, 0.54, 0.012], [-0.02, 1.04, 0.42, 0.08, -0.24, 0.92, 0.5, 0.12, -0.44, 0.7, 0.46, 0.09, -0.5, 0.46, 0.46, 0.03]].map((p) => creasiCurve(p));
const graceSide = [[0.68, 0.4, 0.14, 0.1, 0.86, 0.0, 0.14, 0.13, 0.96, -0.5, 0.06, 0.12, 0.98, -0.98, 0.1, 0.06], [0.62, 0.36, 0.3, 0.05, 0.74, 0.0, 0.3, 0.09, 0.78, -0.36, 0.28, 0.07]].map((p) => creasiCurve(p));
const graceRibbon = creasiCurve([0.52, -0.08, 0.62, 0.035, 0.44, 0.0, 0.6, 0.05, 0.54, 0.1, 0.56, 0.06, 0.66, -0.02, 0.52, 0.07, 0.56, -0.18, 0.54, 0.08, 0.46, -0.32, 0.56, 0.085, 0.54, -0.5, 0.54, 0.09, 0.36, -0.74, 0.54, 0.1, 0.0, -0.92, 0.5, 0.075, -0.32, -1.04, 0.44, 0.015]);
const graceSwoop = creasiCurve([0.42, -0.66, 0.54, 0.07, 0.6, -0.46, 0.52, 0.1, 0.84, -0.34, 0.42, 0.1, 1.02, -0.4, 0.24, 0.07, 1.08, -0.6, 0.12, 0.02]);
const graceSkulls = [[-0.98, -0.38, 0.26], [-0.8, -0.46, 0.46], [-0.6, -0.56, 0.54], [-0.72, -0.7, 0.44], [-0.94, -0.64, 0.26], [-0.88, -0.88, 0.28]];
const graceFingers = [0, 1, 2, 3].map((i) => { const p = -0.64 + 0.145 * i, q = 0.36 - 0.06 * i, h = 0.64 - 0.02 * abs(i - 1.5); return creasiCurve([p, q, h, 0.085, p + 0.1, q + 0.28, h + 0.06, 0.085, p + 0.2, q + 0.58 - 0.05 * abs(i - 1), h + 0.0, 0.055], 2); });

model('b6788e26', 'Creasi Workshop', 'Soul Grace', 'body skin hair hat bead band wing wingtwo hand lid eye bone ribbon orb iris ink lip', { wingtwo: 'wing', bead: 'hat', band: 'body', ribbon: 'lid', lid: 'hand', hat: 'hair', orb: 'ink' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.05, 0.02, 0.18), 0);
  // Hat, seen above its dark band.
  add(creasiEgg(x, v - 0.66, n + 0.06, 0.66, 0.6, 0.54), 3);
  if (dist() > 0.9) return dist() - 0.75;
  if (v > 0.6 && n < 0.45) for (let i = -1; i < 2; i++) add(ball(x - 0.32 * i, v - 1.15 + 0.12 * i * i, n - 0.22, 0.13), i ? 4 : 3);
  if (n > -0.2 && v < -0.1) {
    // Scarf in wide folds.
    add(tube(x, v, n, [-0.5, -0.84, 0.26, 0.16, 0.0, -1.0, 0.38, 0.16, 0.6, -0.86, 0.26, 0.16]), 0);
    add(tube(x, v, n, [-0.5, -0.56, 0.26, 0.13, 0.0, -0.8, 0.42, 0.13, 0.54, -0.56, 0.28, 0.13]), 0);
  }
  if (n > 0) {
    const u = (x - 0.08) / 1.2, w = (v - 0.24) / 1.2, h = (n - 0.06) / 1.2;
    if (creasiNear(ball(u, w + 0.04, h - 0.1, 0.72))) {
      creasiFace(u, w, h, 1);
      if (h > 0.2 && material() === 1) {
        // One eye, wide open, with a heavy lash and its lower lid.
        const e = u - 0.23, f = w - 0.09 - 0.12 * e;
        paint(disc(e, f, 0.13, 0.075), 10);
        paint(max(disc(e, f, 0.064, 0.075), f - 0.055), 14);
        paint(disc(e, f, 0.03, 0.036), 15);
        paint(max(abs(disc(e, f + 0.01, 0.135, 0.088)) - 0.024, 0.02 - f), 15);
        paint(line(e, f, 0.1, 0.04, 0.17, 0.09, 0.02), 15);
        paint(line(u, w, 0.1, 0.23, 0.36, 0.27, 0.024), 15);
        paint(max(disc(abs(u) - 0.045, w + 0.285, 0.085, 0.04), abs(u) - 0.13), 16);
        paint(disc(u, w + 0.35, 0.095, 0.045), 16);
      }
    }
    for (const p of graceBangs) creasiLock(x, v, n, p, 2, 0.018, 40);
  }
  if (x > 0.3) for (const p of graceSide) creasiLock(x, v, n, p, 2, 0.02, 36);
  if (v > 0.4) add(tube(x, v, n, [-0.72, 0.74, 0.12, 0.06, -0.46, 1.0, 0.32, 0.065, 0.0, 1.12, 0.44, 0.07, 0.46, 1.0, 0.34, 0.065, 0.74, 0.74, 0.14, 0.06]), 5);
  // Wings: a curved plate each, feathers fanning out from the foot, their tips free along the outer edge.
  if (ax > 0.3 && v > -0.05 && creasiNear(box(ax - 0.83, v - 0.77, n - 0.2, 0.36, 0.76, 0.24))) {
    const g = n - 0.36 + 0.42 * (ax - 0.5) + 0.1 * (v - 0.4) ** 2;
    let d = smax(poly(ax, v, graceWing), abs(g) - 0.07, 0.05) * 0.85;
    if (d < 0.08) { const t = (v - 1.15 * (ax - 0.5) + 0.5 * (ax - 0.5) ** 2) / 0.17, s = (ax - 0.5 - 0.12 * v) / 0.24, f = t - floor(t), g = s - floor(s); d += 0.075 * f + 0.02 * g - 0.045; }
    add(d, x < 0 ? 6 : 7);
  }
  if (n > -0.1 && x < 0.2) {
    // Back of the hand and four fingers laid over the eye.
    add(creasiLimb(x, v, n, -0.76, -0.08, 0.46, -0.46, 0.22, 0.56, 0.17, 0.215), 8);
    for (const p of graceFingers) creasiCord(x, v, n, p, 8, 0.2, 0, 0.02);
    // Two serpent's eyes with thick lids.
    if (creasiNear(box(x + 0.72, v + 0.16, n - 0.46, 0.28, 0.4, 0.28))) for (const [a, b, c, r] of [[-0.74, -0.1, 0.55, 0.14], [-0.5, -0.38, 0.57, 0.11]]) {
      const p = x - a, q = v - b, h = n - c;
      add(creasiEgg(p, q, h, r * 1.6, r * 1.45, r * 1.2), 9);
      carve(creasiEgg(p, q, h - r * 1.2, r * 1.2, r * 0.9, r * 0.8), 0.02, 15);
      add(creasiEgg(p, q, h - r * 0.55, r * 1.1, r * 1.0, r * 0.8), 10);
      if (material() === 10) paint(disc(p, q, 0.032, r * 0.8), 15);
    }
    if (v < -0.1) for (const [a, b, c] of graceSkulls) {
      if (!creasiNear(ball(x - a, v - b, n - c, 0.15))) continue;
      add(creasiLen(x - a, v - b - 0.02, n - c) - 0.11, 11); add(creasiEgg(x - a, v - b + 0.08, n - c - 0.02, 0.065, 0.06, 0.08), 11);
      if (n > c) paint(creasiLen(abs(x - a) - 0.045, v - b - 0.0) - 0.03, 15);
    }
  }
  if (x > -0.5 && v < 0.4) {
    add(ball(x - 0.76, v + 0.74, n - 0.2, 0.3), 13);
    creasiLock(x, v, n, graceRibbon, 12, 0.012, 34);
    creasiLock(x, v, n, graceSwoop, 12, 0.014, 34);
  }
  return dist();
}, { step: 0.6, defaults: { ink: '#1d1a22', iris: '#4a3a40', lip: '#d03c44', eye: '#efe9dc', bone: '#d8ccb8' } });

// --- Creasi Workshop: Vega --------------------------------------------------------------------------------
// A pilot with a glass visor pushed up on her helmet: a stack of lenses and clamps hides one eye, an ear
// piece with a braided hose hangs on the other side.

const vegaArch = [-0.7, 0.6, 0.28, 0.07, -0.5, 0.86, 0.46, 0.075, -0.08, 1.0, 0.56, 0.08, 0.36, 0.92, 0.5, 0.075, 0.6, 0.66, 0.36, 0.07], vegaGlass = [-0.6, 0.8, 0.18, 0.15, -0.36, 1.06, 0.32, 0.18, 0.0, 1.16, 0.38, 0.19, 0.34, 1.08, 0.32, 0.18, 0.56, 0.86, 0.2, 0.14];
const vegaDark = [[-0.04, 0.94, 0.52, 0.06, -0.08, 0.68, 0.6, 0.1, -0.02, 0.36, 0.64, 0.012], [0.0, 0.94, 0.5, 0.05, 0.12, 0.7, 0.6, 0.09, 0.2, 0.46, 0.63, 0.012], [-0.14, 0.9, 0.5, 0.05, -0.28, 0.6, 0.54, 0.09, -0.34, 0.3, 0.54, 0.02], [0.6, 0.56, 0.4, 0.05, 0.63, 0.14, 0.46, 0.08, 0.58, -0.14, 0.52, 0.075, 0.44, -0.4, 0.56, 0.01]].map((p) => creasiCurve(p));
const vegaLight = [[0.04, 0.92, 0.54, 0.06, 0.26, 0.76, 0.62, 0.13, 0.5, 0.52, 0.56, 0.02]].map((p) => creasiCurve(p));
const vegaTails = [[-0.7, 0.4, 0.2, 0.1, -0.92, 0.0, 0.2, 0.15, -1.0, -0.5, 0.16, 0.13, -0.86, -1.0, 0.22, 0.015], [0.8, 0.3, 0.1, 0.09, 0.98, -0.2, 0.04, 0.13, 1.04, -0.6, 0.02, 0.11, 0.96, -1.04, 0.1, 0.015]].map((p) => creasiCurve(p));
const vegaTailsLight = [[-0.66, 0.26, 0.3, 0.07, -0.76, -0.14, 0.36, 0.12, -0.7, -0.54, 0.4, 0.1, -0.42, -0.84, 0.46, 0.012], [0.8, 0.2, 0.22, 0.07, 0.88, -0.2, 0.22, 0.11, 0.92, -0.62, 0.2, 0.1, 0.84, -1.02, 0.24, 0.015]].map((p) => creasiCurve(p));
const vegaHose = creasiCurve([0.78, 0.26, 0.48, 0.065, 0.88, 0.02, 0.48, 0.065, 0.84, -0.26, 0.5, 0.065, 0.66, -0.5, 0.52, 0.065]);

model('f5a2744b', 'Creasi Workshop', 'Vega', 'body visor rim hair lock skin eye ink lip device knob pad hose box gem', { rim: 'body', lock: 'hair', knob: 'device', pad: 'knob', hose: 'device', box: 'device', gem: 'pad' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Coat below, the round shell of the helmet behind, two vents on it.
  add(wedge(x, y, z, 0.9, 0.24, 1.05, 0.04, 0.2), 0);
  melt(creasiEgg(x, v - 0.44, n + 0.16, 0.86, 0.76, 0.62), 0.1, 0);
  if (dist() > 0.8) return dist() - 0.65;
  if (n < 0.1 && v > 0.4) for (const [a, b, c] of [[-0.66, 0.78, -0.34], [0.52, 0.9, -0.36]]) {
    const p = x - a, q = (v - b) * 0.8 - (n - c) * 0.6, h = (v - b) * 0.6 + (n - c) * 0.8, r = creasiLen(p, q);
    add(smax(r - 0.2, abs(h) - 0.13, 0.05), 9); carve(max(r - 0.13, 0.05 - h), 0.03, 7); add(max(min(abs(p), abs(q)) - 0.035, r - 0.14, abs(h - 0.04) - 0.05), 10);
  }
  if (n > 0 && v < -0.3) {
    // Collar and the diamond on the chest.
    add(tube(x, v, n, [-0.5, -0.6, 0.2, 0.11, 0.0, -0.84, 0.38, 0.11, 0.52, -0.6, 0.2, 0.11]), 7);
    raise(abs(x - 0.02) * 0.75 + abs(v + 1.0) - 0.13, 0.05, 14);
    if (material() === 0) sink(min(abs(abs(x) - 0.42 + 0.3 * (v + 0.9)), abs(v + 1.02 - 0.3 * abs(x))) - 0.014, 0.03, 7, 0.02);
  }
  if (n > -0.2) for (const p of vegaTails) creasiLock(x, v, n, p, 3, 0.022, 40);
  if (n > 0) {
    const u = (x - 0.06 + 0.16 * (n - 0.4)) / 1.16, w = (v - 0.09) / 1.16, h = (n - 0.08) / 1.16;
    if (creasiNear(ball(u, w + 0.04, h - 0.1, 0.7))) {
      creasiFace(u, w, h, 5);
      if (h > 0.2 && material() === 5) {
        const e = u - 0.25, f = w - 0.1 - 0.16 * e;
        paint(disc(e, f, 0.14, 0.07), 6);
        paint(max(disc(e, f - 0.005, 0.055, 0.07), f - 0.05), 7);
        paint(max(abs(disc(e, f + 0.01, 0.145, 0.082)) - 0.02, 0.03 - f), 7);
        paint(line(e, f, 0.12, 0.03, 0.21, 0.08, 0.02), 7);
        paint(line(u, w, 0.1, 0.225, 0.39, 0.34, 0.024), 7);
        paint(max(disc(abs(u) - 0.045, w + 0.285, 0.075, 0.034), abs(u) - 0.12), 8);
        paint(disc(u, w + 0.345, 0.08, 0.038), 8);
      }
    }
    for (const p of vegaTailsLight) creasiLock(x, v, n, p, 4, 0.02, 40);
    for (const p of vegaDark) creasiLock(x, v, n, p, 3, 0.018, 44);
    for (const p of vegaLight) creasiLock(x, v, n, p, 4, 0.018, 44);
  }
  // Visor in its padded frame.
  if (v > 0.3) { add(tube(x, v, n, vegaGlass), 1); add(tube(x, v, n, vegaArch), 2); }
  if (n > 0 && x < 0.1 && creasiNear(box(x + 0.54, v - 0.06, n - 0.5, 0.52, 0.86, 0.4))) {
    // Left: knob on top, two boxes, a lens over the eye, and a long clamp down the cheek.
    const p = (x + 0.66) * 0.93 - (v - 0.44) * 0.37, q = (v - 0.44) * 0.93 + (x + 0.66) * 0.37;
    add(box(p + 0.08, q, n - 0.46, 0.26, 0.13, 0.2, 0.04), 9);
    if (material() === 9) carve(max(min(abs(p + 0.08) - 0.02, max(abs(q) - 0.05, abs(p + 0.22) - 0.05)), 0.6 - n), 0.02, 7);
    add(box(p - 0.06, q + 0.27, n - 0.5, 0.24, 0.12, 0.2, 0.04), 9);
    add(box(p - 0.0, q + 0.27, n - 0.68, 0.09, 0.09, 0.07, 0.03), 11);
    const r = creasiLen(x + 0.54, v - 0.72); add(smax(r - 0.18, abs(n - 0.58) - 0.13, 0.04), 10); carve(max(abs(r - 0.1) - 0.02, 0.66 - n), 0.02, 10); carve(max(r - 0.035, 0.66 - n), 0.02, 7);
    const s = creasiLen(x + 0.24, v - 0.32); add(smax(s - 0.175, abs(n - 0.66) - 0.13, 0.04), 9); add(creasiEgg(x + 0.24, v - 0.32, n - 0.79, 0.13, 0.13, 0.06), 11);
    add(box(x + 0.26, v - 0.05, n - 0.6, 0.12, 0.11, 0.13, 0.03), 9); carve(max(min(abs(x + 0.26 + v - 0.05), abs(x + 0.26 - v + 0.05)) - 0.025, creasiLen(x + 0.26, v - 0.05) - 0.075, 0.68 - n), 0.02, 7);
    const e = (x + 0.52) * 0.52 - (v + 0.22) * 0.85, o = (x + 0.52) * 0.85 + (v + 0.22) * 0.52;
    add(box(e, o, n - 0.56, 0.4, 0.12, 0.14, 0.04), 9);
    if (material() === 9 && abs(o) < 0.14 && abs(e) < 0.42) carve(max(abs(abs(e + 0.02) - 0.15) - 0.02, 0.65 - n), 0.02, 7);
    add(box(e - 0.24, o + 0.12, n - 0.6, 0.17, 0.08, 0.12, 0.03), 11);
  }
  if (x > 0.3 && creasiNear(box(x - 0.76, v - 0.1, n - 0.36, 0.36, 0.9, 0.36))) {
    // Right: ear piece with a slotted turret, hose, and the box it ends in.
    const r = creasiLen(x - 0.8, n - 0.3);
    add(smax(r - 0.2, abs(v - 0.8) - 0.14, 0.04), 9); add(smax(r - 0.16, abs(v - 0.96) - 0.06, 0.03), 9);
    if (material() === 9 && abs(v - 0.8) < 0.08) carve(max(abs(every(x - 0.8, 3, 0.13)) - 0.025, 0.4 - n), 0.03, 7);
    add(box(x - 0.78, v - 0.54, n - 0.34, 0.18, 0.12, 0.2, 0.04), 9);
    add(box(x - 0.76, v - 0.34, n - 0.42, 0.1, 0.12, 0.14, 0.03), 9);
    creasiCord(x, v, n, vegaHose, 12, 0.11, 0, 0.03);
    const p = (x - 0.6) * 0.9 + (v + 0.64) * 0.43, q = (v + 0.64) * 0.9 - (x - 0.6) * 0.43;
    add(box(p, q, n - 0.52, 0.21, 0.16, 0.15, 0.04), 13); carve(max(creasiLen(p + 0.03, q) - 0.065, 0.62 - n), 0.02, 7);
    add(box(p + 0.18, q, n - 0.52, 0.07, 0.11, 0.12, 0.03), 13);
    add(creasiLimb(x, v, n, 0.68, -0.76, 0.42, 0.78, -1.0, 0.32, 0.05), 11);
  }
  return dist();
}, { step: 0.6, defaults: { ink: '#1c1a20', lip: '#cc4c48', eye: '#f2efea', visor: '#2a2830' } });

// --- Creasi Workshop: Dreva -------------------------------------------------------------------------------
// An old wanderer in a heavy hood: scar over one eye, a great white beard, a feather and a banded horn
// under the rim, a lock of hair held by a bead, and a scaly collar.

const drevaRim = creasiCurve([-0.86, -0.94, 0.12, 0.05, -0.92, -0.4, 0.26, 0.09, -0.9, 0.12, 0.32, 0.1, -0.72, 0.62, 0.42, 0.12, -0.34, 0.88, 0.5, 0.13, 0.02, 0.86, 0.56, 0.12, 0.36, 0.92, 0.5, 0.13, 0.74, 0.66, 0.4, 0.12, 0.92, 0.12, 0.3, 0.1, 0.95, -0.4, 0.24, 0.09, 0.88, -0.94, 0.12, 0.05], 2);
const drevaMane = [
  [0.02, 0.06, 0.74, 0.05, 0.2, 0.05, 0.74, 0.1, 0.42, -0.08, 0.64, 0.1, 0.66, -0.12, 0.5, 0.07, 0.86, 0.02, 0.4, 0.012],
  [0.02, -0.36, 0.7, 0.08, 0.05, -0.62, 0.66, 0.09, 0.02, -0.92, 0.6, 0.01],
  [0.18, -0.34, 0.66, 0.08, 0.26, -0.58, 0.6, 0.09, 0.24, -0.86, 0.54, 0.01],
  [0.36, -0.28, 0.6, 0.08, 0.48, -0.5, 0.52, 0.08, 0.5, -0.74, 0.48, 0.01],
  [0.5, -0.24, 0.54, 0.08, 0.68, -0.38, 0.46, 0.07, 0.76, -0.56, 0.44, 0.01],
  [0.04, 0.0, 0.76, 0.05, 0.18, -0.06, 0.74, 0.09, 0.36, -0.22, 0.64, 0.09, 0.58, -0.3, 0.5, 0.07, 0.8, -0.2, 0.4, 0.012],
].map((p) => creasiCurve(p));
const drevaLock = creasiCurve([0.12, 0.86, 0.56, 0.05, 0.36, 0.74, 0.62, 0.09, 0.56, 0.44, 0.58, 0.09, 0.7, 0.14, 0.5, 0.08, 0.86, -0.08, 0.42, 0.05]);
const drevaHorn = creasiCurve([0.26, 0.92, 0.56, 0.1, 0.5, 0.8, 0.58, 0.13, 0.72, 0.56, 0.5, 0.11, 0.84, 0.3, 0.42, 0.05]);
const drevaTail = [[0.9, -0.14, 0.4, 0.05, 0.96, -0.36, 0.38, 0.09, 0.94, -0.66, 0.34, 0.012], [0.88, -0.14, 0.44, 0.04, 0.86, -0.36, 0.46, 0.07, 0.8, -0.58, 0.44, 0.012]].map((p) => creasiCurve(p));
const drevaCollar = creasiCurve([0.74, -0.2, 0.32, 0.06, 0.78, -0.56, 0.36, 0.08, 0.58, -0.84, 0.42, 0.09, 0.24, -0.94, 0.46, 0.085, 0.0, -0.96, 0.48, 0.08]);
const drevaNeck = creasiCurve([0.62, -0.46, 0.34, 0.09, 0.42, -0.7, 0.42, 0.1, 0.0, -0.8, 0.48, 0.1], 2);
const drevaScar = [-0.12, 0.76, -0.25, 0.6, -0.17, 0.5, -0.31, 0.32, -0.27, 0.2];

model('d8a57f13', 'Creasi Workshop', 'Dreva', 'body skin beard brow eye scar feather horn stripe bead tail collar neck stitch gem mouth', { brow: 'beard', stripe: 'beard', tail: 'beard', horn: 'feather', bead: 'stripe', neck: 'feather', stitch: 'collar', gem: 'collar' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  // Hood: heavy cloth with folds running back from the rim.
  add(wedge(x, y, z, 0.92, 0.16, 1.12, 0.1, 0.16), 0);
  melt(creasiEgg(x, v - 0.38, n + 0.04, 0.96, 0.82, 0.6), 0.1, 0);
  if (dist() > 0.7) return dist() - 0.55;
  if (dist() < 0.05) { swell(0.016 * sin(atan2(x, v + 0.2) * 13 + 2.4 * sin(n * 5))); if (x > 0.6 && y < 0.6) paint(max(abs(z - 0.8) - 0.13, abs(every(y - 0.06, 5, 0.2)) - 0.055), 13); }
  if (n < -0.1) return dist();
  carve(max(disc(x, v - 0.02, 0.84, 0.86), 0.16 - n), 0.05, 0);
  creasiLock(x, v, n, drevaRim, 0, 0.012, 26);
  if (v < 0) {
    creasiCord(ax, v, n, drevaNeck, 12, 0.15);
    creasiCord(ax, v, n, drevaCollar, 11, 0.11, 1, 0.03);
    add(creasiLimb(ax, v, n, 0.62, -0.2, 0.4, 0.72, -0.62, 0.46, 0.1, 0.03), 12);
    add(smax((abs(x) + abs(v + 0.94)) * 0.71 - 0.13, abs(n - 0.5) - 0.12, 0.05), 14);
  }
  if (creasiNear(box(x, v - 0.1, n - 0.4, 0.9, 0.95, 0.5))) {
    // A long furrowed face.
    add(creasiEgg(x, v - 0.3, n - 0.08, 0.58, 0.64, 0.5), 1);
    if (n > 0.2 && v > -0.1) {
      melt(creasiEgg(ax - 0.3, v - 0.2, n - 0.44, 0.17, 0.13, 0.13), 0.1, 1);
      melt(creasiLimb(ax, v, n, 0.1, 0.56, 0.6, 0.4, 0.6, 0.5, 0.07, 0.07), 0.08, 1);
      carve(creasiEgg(ax - 0.25, v - 0.43, n - 0.64, 0.17, 0.075, 0.12), 0.05, 1);
      add(creasiEgg(ax - 0.25, v - 0.42, n - 0.5, 0.12, 0.07, 0.07), x > 0 ? 2 : 1);
      if (x > 0) paint(max(disc(ax - 0.24, v - 0.425, 0.058, 0.06), 0.4 - n), 4);
      paint(max(line(ax, v, 0.13, x > 0 ? 0.45 : 0.41, 0.38, x > 0 ? 0.47 : 0.42, 0.022), 0.4 - n), 4);
      melt(creasiLimb(x, v, n, 0, 0.5, 0.58, 0, 0.18, 0.76, 0.055, 0.1), 0.07, 1);
      melt(creasiEgg(ax - 0.1, v - 0.16, n - 0.66, 0.075, 0.06, 0.08), 0.03, 1);
      add(tube(ax, v, n, [0.1, 0.53, 0.68, 0.045, 0.26, 0.6, 0.65, 0.065, 0.45, 0.53, 0.53, 0.03]), 3);
      if (material() === 1) { sink(abs(v - 0.72 + 0.05 * cos(ax * 12)) - 0.012 + max(0, ax - 0.3), 0.02, 1, 0.02); paint(creasiStroke(x, v, drevaScar, 0.044) + max(0, 0.3 - n), 5); }
      if (material() === 3) paint(creasiStroke(x, v, drevaScar, 0.044), 5);
    }
    // Beard: a fan of pointed locks, longest at the chin, under a sweeping moustache.
    if (v < 0.35) {
      const t = atan2(x, 0.12 - v), k = t * 5.2, f = k - floor(k), r = creasiLen(x, v - 0.12), e = abs(f - 0.5) * 2, R = 0.94 - 0.06 * cos(t * 3) - 0.2 * e - 0.05 * sin(floor(k) * 2.4), p = r / R;
      if (abs(t) < 1.75) {
        let d = max(n - 0.72 + 0.42 * p * p, 0.1 - n, r - R) * 0.7;
        if (d < 0.08) d += 0.045 * e * e * smooth(0.15, 0.5, p) + 0.012 * cos(k * 19);
        add(d, 2);
      } else add(max(0.12, abs(t) - 1.7), 2);
      carve(creasiEgg(x, v + 0.24, n - 0.74, 0.19, 0.075, 0.16), 0.04, 15);
      add(creasiEgg(x, v + 0.3, n - 0.64, 0.15, 0.05, 0.09), 1);
      for (const p2 of drevaMane) creasiLock(ax, v, n, p2, 2, 0.02, 46);
    }
    // Feather at one temple, banded horn and the long lock at the other.
    if (x < -0.1) { const p = (x + 0.56) * 0.66 + (v - 0.54) * 0.75, q = (v - 0.54) * 0.66 - (x + 0.56) * 0.75; add(smax(max(creasiLen(p, q - 0.2) - 0.36, creasiLen(p, q + 0.2) - 0.36), abs(n - 0.56 + 0.25 * (x + 0.5) ** 2 + 0.3 * abs(q)) - 0.05, 0.04), 6); if (material() === 6) sink(abs(q) - 0.012, 0.03, 6, 0.02); }
  }
  if (x > 0) {
    if (!creasiSkip(x, v, n, drevaHorn, 7)) { const d = creasiPath(x, v, n, drevaHorn), b = creasiFar / 0.15, i = floor(b), f = b - i; add(d + 0.03 * (2 * abs(f - 0.5)) ** 3, i % 2 ? 8 : 7); }
    creasiLock(x, v, n, drevaLock, 2, 0.018, 46);
    add(creasiEgg(x - 0.88, v + 0.08, n - 0.43, 0.115, 0.1, 0.11), 9);
    for (const p of drevaTail) creasiLock(x, v, n, p, 10, 0.016, 50);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#241d1c', scar: '#d8281c', mouth: '#4a2420' } });

// --- Creasi Workshop: Terminus ----------------------------------------------------------------------------
// A skull grinning behind a domed visor, a mohawk of curved tongues, drilled boxes at the temples and
// round filters at the front corners.

// Each tongue: foot, two points on the way, tip; n and width follow the same pattern for all.
const terminusTongue = (n) => ([a, b, c, d, e, f, g, h]) => creasiCurve([a, b, n, 0.09, c, d, n + 0.04, 0.16, e, f, n + 0.06, 0.1, g, h, n + 0.08, 0.005]);
const terminusBack = [[-0.3, 0.56, -0.6, 0.66, -0.88, 0.72, -1.1, 0.92], [-0.28, 0.62, -0.6, 0.82, -0.82, 0.95, -0.91, 1.17], [-0.18, 0.68, -0.42, 0.98, -0.56, 1.15, -0.57, 1.39], [-0.04, 0.72, -0.12, 1.06, -0.2, 1.25, -0.38, 1.43], [0.1, 0.7, 0.2, 1.06, 0.24, 1.25, 0.14, 1.45], [0.2, 0.66, 0.46, 0.96, 0.56, 1.15, 0.54, 1.39], [0.28, 0.62, 0.62, 0.8, 0.82, 0.93, 0.92, 1.16], [0.3, 0.56, 0.62, 0.64, 0.9, 0.7, 1.12, 0.9]].map(terminusTongue(-0.1));
const terminusFront = [[-0.24, 0.6, -0.4, 0.76, -0.52, 0.9, -0.7, 0.98], [0.04, 0.64, 0.06, 0.88, -0.02, 1.06, -0.22, 1.2], [0.24, 0.6, 0.38, 0.76, 0.48, 0.92, 0.46, 1.14]].map(terminusTongue(0.2));

model('24a29296', 'Creasi Workshop', 'Terminus', 'body skull void eye crest tongue box bolt disk nub plate', { tongue: 'crest', bolt: 'box', disk: 'box', nub: 'plate' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  // A slab of a base, armour rising round the jaw.
  add(box(x, y, z - 0.13, 1.0, 1.0, 0.13, 0.07), 0);
  add(wedge(x, y, z, 0.78, 0.12, 1.12, 0.0, 0.12), 0);
  add(creasiEgg(x, v - 0.3, n + 0.22, 0.72, 0.66, 0.5), 0);
  if (dist() > 0.95) return dist() - 0.7;
  if (z < 0.5) add(box(x, y + 0.72, z - 0.26, 0.86, 0.24, 0.2, 0.08), 0);
  // Pads and seams on the armour behind the boxes.
  add(box(ax - 0.86, y - 0.5, z - 0.62, 0.14, 0.26, 0.2, 0.08), 9);
  if (material() === 0 && dist() < 0.05 && z > 0.2) sink(min(abs(z - 0.42), abs(y - 0.12)) - 0.014, 0.035, 2, 0.02);
  if (n > -0.3 && creasiNear(box(ax - 0.76, v + 0.2, n - 0.3, 0.36, 0.86, 0.5))) {
    // Drilled box, bolt, filter with six holes, and a nub.
    const p = (ax - 0.82) * 0.97 - (v - 0.24) * 0.24, q = (v - 0.24) * 0.97 + (ax - 0.82) * 0.24;
    add(box(p, q, n - 0.08, 0.17, 0.25, 0.28, 0.05), 6);
    if (material() === 6) carve(max(creasiLen(abs(p) - 0.065, every(q, 3, 0.14)) - 0.038, 0.3 - n), 0.02, 2);
    if (material() === 6 && ax > 0.9) carve(max(creasiLen(every(n - 0.1, 2, 0.17), every(q, 3, 0.14)) - 0.04, 0.12 - p), 0.02, 2);
    add(creasiLimb(ax, v, n, 0.68, -0.18, 0.36, 0.9, -0.12, 0.24, 0.13, 0.13), 7);
    if (material() === 7) sink(rect(ax - 0.76, v + 0.16, 0.07, 0.018, 0.01), 0.04, 2, 0.02);
    const a = (ax - 0.78) * 0.9 - (n - 0.42) * 0.44, h = (n - 0.42) * 0.9 + (ax - 0.78) * 0.44, b = v + 0.64, r = creasiLen(a, b);
    add(smax(r - 0.27, abs(h) - 0.15, 0.05), 8);
    if (r < 0.3 && h > 0) { carve(max(abs(r - 0.225) - 0.014, 0.1 - h), 0.02, 8); const s = PI / 3, t = atan2(b, a), g = t - s * round(t / s); carve(max(creasiLen(r * cos(g) - 0.135, r * sin(g)) - 0.042, 0.07 - h), 0.02, 2); }
    add(creasiLimb(ax, v, n, 0.42, -0.86, 0.56, 0.54, -0.9, 0.5, 0.075, 0.075), 9);
  }
  if (n > -0.1 && creasiNear(box(x, v - 0.04, n - 0.2, 0.72, 0.84, 0.55))) {
    // The visor's dome, wide at the brow and narrow at the jaw, with the skull in it.
    const u = x * (1.05 - 0.22 * (v - 0.2)), au = abs(u);
    add(smax(creasiEgg(u, v - 0.06, n - 0.1, 0.68, 0.8, 0.52), 0.05 - n, 0.05), 1);
    if (n > 0.2) {
      melt(creasiLimb(au, v, n, 0.08, 0.36, 0.58, 0.44, 0.42, 0.42, 0.05, 0.06), 0.08, 1);
      melt(creasiEgg(au - 0.4, v + 0.08, n - 0.42, 0.15, 0.09, 0.12), 0.08, 1);
      carve(creasiEgg(au - 0.42, v + 0.34, n - 0.52, 0.09, 0.15, 0.12), 0.08, 1);
      carve(smax(creasiEgg(au - 0.3, v - 0.18, n - 0.62, 0.215, 0.19, 0.24), (v - 0.2 - 0.34 * (au - 0.12)) * 0.94, 0.05), 0.03, 2);
      add(creasiEgg(au - 0.32, v - 0.15, n - 0.36, 0.06, 0.05, 0.06), 3);
      carve(max(poly(au, v, [0, 0.12, 0.035, 0.1, 0.1, -0.1, 0.05, -0.14, 0, -0.09]) - 0.01, 0.46 - n), 0.02, 2);
      // Teeth.
      melt(creasiEgg(x, v + 0.38, n - 0.4, 0.34, 0.19, 0.2), 0.06, 1);
      if (v < -0.2) carve(max(min(abs(v + 0.385 - 0.25 * au * au) - 0.018, abs(abs(every(u, 6, 0.105)) - 0.0525) - 0.014), abs(v + 0.38) - 0.13, au - 0.31, 0.3 - n), 0.015, 2);
    }
    // Collar under the chin with its buckle.
    if (v < 0.1) {
      add(tube(ax, v, n, [0.7, 0.0, 0.26, 0.07, 0.6, -0.42, 0.42, 0.09, 0.32, -0.72, 0.54, 0.1, 0.0, -0.78, 0.58, 0.1]), 0);
      add(box(x, v + 0.8, n - 0.62, 0.17, 0.075, 0.09, 0.04), 10);
    }
  }
  if (v > 0.4) {
    for (const p of terminusBack) creasiLock(x, v, n, p, 4, 0.01, 26);
    for (const p of terminusFront) creasiLock(x, v, n, p, 5, 0.01, 26);
  }
  return dist();
}, { step: 0.6, defaults: { void: '#1b1719', eye: '#f07820' } });

// --- ProjectKey: Evil Bros: Blue Oni ----------------------------------------------------------------------
// An oni glaring over a moustache of glassy flames: a smooth horn on the brow, two more flames at the
// corners, overlapping locks behind, rope and studded leather below the lip.

const oniFlames = [
  [0.5, 0.44, 0.46, 0.09, 0.74, 0.56, 0.52, 0.11, 0.68, 0.82, 0.54, 0.11, 0.54, 0.98, 0.52, 0.075, 0.62, 1.26, 0.5, 0.01],
  [0.64, 0.46, 0.36, 0.08, 0.9, 0.62, 0.38, 0.1, 0.9, 0.88, 0.38, 0.08, 0.8, 1.08, 0.42, 0.01],
  [0.4, 0.5, 0.54, 0.05, 0.44, 0.72, 0.6, 0.08, 0.6, 0.78, 0.64, 0.06, 0.64, 0.64, 0.62, 0.03],
].map((p) => creasiCurve(p));
const oniBand = creasiCurve([0.14, -0.27, 0.68, 0.06, 0.4, -0.3, 0.64, 0.13, 0.72, -0.36, 0.5, 0.16, 1.0, -0.26, 0.28, 0.12, 1.1, -0.12, 0.2, 0.05]);
const oniWhiskers = [
  [0.3, -0.26, 0.74, 0.05, 0.42, -0.14, 0.74, 0.08, 0.36, 0.0, 0.7, 0.01],
  [0.5, -0.26, 0.68, 0.06, 0.68, -0.14, 0.62, 0.09, 0.62, 0.06, 0.58, 0.01],
  [0.74, -0.24, 0.54, 0.07, 0.94, -0.08, 0.46, 0.09, 0.88, 0.18, 0.42, 0.01],
  [0.94, -0.26, 0.38, 0.06, 1.1, -0.06, 0.3, 0.07, 1.08, 0.18, 0.28, 0.01],
  [0.32, -0.46, 0.68, 0.05, 0.5, -0.56, 0.64, 0.09, 0.7, -0.48, 0.58, 0.06, 0.66, -0.38, 0.6, 0.02],
  [0.62, -0.5, 0.54, 0.06, 0.82, -0.66, 0.44, 0.09, 1.04, -0.56, 0.32, 0.07, 1.12, -0.38, 0.26, 0.01],
  [0.4, -0.62, 0.62, 0.05, 0.58, -0.72, 0.56, 0.06, 0.76, -0.76, 0.48, 0.01],
].map((p) => creasiCurve(p, 2));
const oniLip = creasiCurve([0.62, -0.6, 0.52, 0.05, 0.34, -0.66, 0.62, 0.08, 0.0, -0.64, 0.68, 0.09], 2);
const oniRope = creasiCurve([0.8, -0.8, 0.42, 0.09, 0.4, -0.86, 0.54, 0.1, 0.0, -0.84, 0.58, 0.1], 2), oniKnot = creasiCurve([0.06, -0.84, 0.64, 0.08, 0.22, -0.96, 0.6, 0.08, 0.2, -1.1, 0.5, 0.08, 0.06, -1.06, 0.54, 0.07], 2);

model('1ba10ebb', 'ProjectKey', 'Evil Bros - Blue Oni', 'body face lid eye horn flame lip tooth mouth rope cloth stud nose', { lid: 'face', horn: 'face', flame: 'face', lip: 'face', tooth: 'face', nose: 'face', rope: 'body', cloth: 'body', stud: 'horn' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  // Hair in fat overlapping locks over the back and down the sides, leather in front.
  add(wedge(x, y, z, 0.9, 0.18, 1.0, 0.12, 0.16), y < -0.55 ? 10 : 0);
  melt(creasiEgg(x, v - 0.4, n + 0.06, 0.9, 0.74, 0.56), 0.1, v > -0.2 ? 0 : 10);
  if (dist() > 0.8) return dist() - 0.65;
  if (dist() < 0.09 && material() === 0) swell(0.13 * scales(x * 1.1 + 0.3 * z, (y - z) * 0.8, 0.42, 0.3) - 0.09);
  if (dist() < 0.05 && material() === 10) sink(abs(ax - 0.62 - 0.2 * v) - 0.012, 0.03, 10, 0.02);
  if (n > -0.1 && v < -0.5) {
    add(creasiEgg(ax - 0.86, v + 0.98, n - 0.3, 0.07, 0.07, 0.07), 11);
    creasiCord(ax, v, n, oniRope, 9, 0.11, 1, 0.03);
    creasiCord(ax, v, n, oniKnot, 9, 0.11, 1, 0.03);
  }
  if (n > -0.1 && creasiNear(box(x, v - 0.1, n - 0.4, 1.0, 0.95, 0.5))) {
    // The mask of the face, with cheeks and pointed ears.
    add(creasiEgg(x, v - 0.08, n - 0.02, 0.84, 0.76, 0.54), 1);
    melt(creasiLimb(ax, v, n, 0.8, 0.3, 0.26, 1.04, 0.56, 0.22, 0.12, 0.015), 0.06, 1);
    if (n > 0.2 && v > -0.5) {
      melt(creasiEgg(ax - 0.44, v + 0.1, n - 0.46, 0.26, 0.11, 0.13), 0.1, 1);
      // Eyes drawn up at the outer ends, in heavy lids.
      const p = (ax - 0.42) * 0.93 + (v - 0.13) * 0.37, q = (v - 0.13) * 0.93 - (ax - 0.42) * 0.37, e = max(creasiLen(p, q - 0.2) - 0.31, creasiLen(p, q + 0.17) - 0.28);
      if (e < 0.12 && material() === 1) paint(e - 0.07, 2);
      melt(tube(ax, v, n, [0.12, 0.1, 0.62, 0.06, 0.36, 0.3, 0.6, 0.085, 0.62, 0.44, 0.44, 0.08, 0.8, 0.44, 0.3, 0.04]), 0.06, e < 0.1 ? 2 : 1);
      carve(max(e, 0.36 - n), 0.03, 2);
      add(max(creasiEgg(p, q - 0.01, n - 0.42, 0.27, 0.16, 0.12), e - 0.0), 3);
      // Nose.
      melt(creasiLimb(x, v, n, 0, 0.12, 0.6, 0, -0.1, 0.74, 0.07, 0.11), 0.06, 1);
      melt(creasiEgg(ax - 0.13, v + 0.12, n - 0.66, 0.09, 0.08, 0.1), 0.03, 1);
      if (n > 0.6) paint(creasiLen(x, v + 0.09) - 0.085, 12);
    }
    // Open mouth with teeth and four fangs.
    if (v < 0) {
      carve(creasiEgg(x, v + 0.42, n - 0.66, 0.42, 0.15, 0.26), 0.04, 8);
      add(creasiEgg(every(x, 4, 0.12), v + 0.33, n - 0.62, 0.055, 0.07, 0.07), 7);
      add(creasiLimb(ax, v, n, 0.27, -0.3, 0.62, 0.27, -0.48, 0.68, 0.055, 0.012), 7);
      add(creasiLimb(ax, v, n, 0.16, -0.58, 0.64, 0.17, -0.42, 0.7, 0.05, 0.012), 7);
      add(creasiEgg(every(x, 2, 0.11), v + 0.54, n - 0.64, 0.05, 0.055, 0.06), 7);
      creasiLock(ax, v, n, oniLip, 6, 0.01, 50);
    }
  }
  if (n > 0.1 && v < 0.5) {
    add(creasiEgg(x, v + 0.46, n - 0.32, 0.96, 0.16, 0.34), 8);
    creasiCord(ax, v, n, oniBand, 5, 0.3, 1, 0.05);
    for (const p of oniWhiskers) creasiLock(ax, v, n, p, 5, 0);
  }
  if (v > 0.1) {
    for (const p of oniFlames) creasiLock(ax, v, n, p, 5, 0);
    add(creasiLimb(ax, v, n, 0.28, 0.44, 0.52, 0.3, 0.86, 0.42, 0.11, 0.015), 1);
    const h = creasiLimb(x, v, n, 0, 0.46, 0.66, 0, 1.0, 0.62, 0.2, 0.015);
    add(min(h, creasiLimb(x, v, n, 0, 0.46, 0.66, 0, 0.24, 0.66, 0.2, 0.1)), 4);
  }
  return dist();
}, { name: 'Evil Bros: Blue Oni', step: 0.6, defaults: { eye: '#8c8c8a', mouth: '#1c1a20' } });

// --- Fraktal Kaps: Fraktal Blank (KAT) --------------------------------------------------------------------
// A plain key in the KAT shape: sides that bulge before they lean in, a small top with a shallow bowl.

model('a919c9d3', 'Fraktal Kaps', 'Fraktal Blank (KAT)', 'body', {}, (x, y, z) => {
  const t = clamp(z / 1.12), w = 1 - 0.4 * t ** 1.75, r = 0.13, p = abs(x) - w + r, q = abs(y - 0.03 * t) - w + r;
  begin();
  add(smax(smax((creasiLen(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.86, z - 1.07 - 0.12 * (x * x + y * y), 0.1), -z, 0.04), 0);
  return dist();
}, { step: 0.85 });

// --- Fraktal Kaps: Grumpus ------------------------------------------------------------------------------
// A plain key in a foul mood: two leaves for brows, a drop for a nose and a long turned-down sausage of a mouth.

const grumpusKey = (x, y, z, tx, ty, h, tip, lean, corner, edge, dish, bulge = 1) => {
  const q = clamp(z / h), t = bulge === 1 ? q : q ** bulge, r = 0.1 + (corner - 0.1) * q, w = y - lean * t;
  const a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.92, u = x / tx;
  return smax(smax(side, (z - h - tip * w + dish * (1 - min(1, u * u))) * 0.97, edge), -z, 0.04);
};

model('e4743d78', 'Fraktal Kaps', 'Grumpus', 'body brow eye nose mouth', { brow: 'eye', nose: 'eye', mouth: 'eye' }, (x, y, z) => {
  begin();
  add(grumpusKey(x, y, z, 0.7, 0.72, 1.02, 0.05, 0.05, 0.13, 0.08, 0.04), 0);
  if (z > 0.9) {
    const ax = abs(x), h = z - 0.99 - 0.05 * y;
    // Leaf brows, pointed towards the nose, with a net of veins pressed in.
    const a = (ax - 0.26) * 0.68 + (y - 0.52) * 0.73, b = (y - 0.52) * 0.68 - (ax - 0.26) * 0.73;
    add(smax(disc(b, a, 0.125 + 0.17 * a, 0.29), abs(h) - 0.065, 0.05), 1);
    if (material() === 1 && dist() < 0.03) swell(-0.016 * smooth(0.35, 0.1, abs(abs((a + b) * 8 - round((a + b) * 8)))) - 0.016 * smooth(0.35, 0.1, abs((a - b) * 8 - round((a - b) * 8))));
    add(egg(ax - 0.27, y - 0.17, h, 0.12, 0.12, 0.09), 2);
    add(limb(x, y, h, 0, 0.16, 0, 0, -0.19, 0.03, 0.06, 0.165), 3);
    const m = y + 0.43 + 0.36 * x * x;
    add(limb(x, m, h, -0.46, 0, 0, 0.46, 0, 0, 0.092), 4);
  }
  return dist();
}, { step: 0.8, defaults: { eye: '#f1f0ee' } });

// --- Fraktal Kaps: Roz (Cherry) ------------------------------------------------------------------------------
// The bug-eyed alien of the tall Roz, face up in a low clear key: eyes in the far corners, folded cheeks,
// and a square jaw that shows through the front wall above the hollow of the key.

const rozCherryHead = [0, 0.6, 0.3, 0.62, 0.56, 0.56, 0.63, 0.3, 0.6, 0.06, 0.46, -0.1, 0.42, -0.3, 0.42, -0.74, 0, -0.76];

model('149bda72', 'Fraktal Kaps', 'Roz (Cherry)', 'body head eye pit hollow inside', { pit: 'head', hollow: 'body', inside: 'hollow' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.05, top = 0.98 + 0.08 * w;
  begin();
  const open = rect(x, w, 0.64, 0.67, 0.14);
  add(smax(grumpusKey(x, y, z, 0.7, 0.73, 0.98, 0.08, 0.05, 0.14, 0.05, 0), -max(open, top - 0.2 - z), 0.02), 0);
  paint(max(open, z - top + 0.03), 4);
  if (z > 0.6) {
    const t = z - top + 0.02, d = poly(ax, w, rozCherryHead), p = (ax - 0.36) * 0.94 + (w - 0.3) * 0.34, q = (w - 0.3) * 0.94 - (ax - 0.36) * 0.34;
    add(smax(max(d, open + 0.01), t + 0.08 + 0.12 * ax * ax, 0.14), 1);
    // Bulging eyes with a fold all round them, a ridge between, a long flat snout.
    melt(hypot(disc(p, q, 0.23, 0.17), t + 0.05) - 0.045, 0.05, 1);
    add(egg(p, q, t + 0.05, 0.19, 0.135, 0.13), 2);
    melt(limb(ax, w, t, 0.13, -0.02, -0.06, 0.52, 0.06, -0.1, 0.04, 0.045), 0.05, 1);
    melt(limb(x, w, t, 0, 0.5, -0.08, 0, 0.1, -0.06, 0.1, 0.07), 0.08, 1);
    melt(smax(rect(x, w + 0.26, 0.2 - 0.2 * w, 0.42, 0.14), abs(t + 0.06) - 0.09, 0.08), 0.1, 1);
    carve(egg(ax - 0.07, w + 0.14, t, 0.03, 0.055, 0.07), 0.01, 3);
    carve(egg(ax - 0.36, w + 0.36, t + 0.02, 0.05, 0.1, 0.07), 0.03, 3);
    carve(egg(x, w + 0.52, t, 0.24, 0.035, 0.07), 0.015, 3);
  }
  if (open > 0.012 && z < 0.96) {
    // The head shows through the walls, and below it the ribbed hollow of the key.
    if (ax > abs(w)) paint(rect(y - 0.24, z - 0.72, 0.4, 0.24, 0.16), 1);
    else if (y < 0) { paint(rect(x, z - 0.76, 0.44 + 0.15 * z, 0.17, 0.09), 1); paint(rect(x, z - 0.29, 0.76 - 0.3 * z, 0.18, 0.05), 5); }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b1a1e' } });

// --- Fraktal Kaps: Sunken Mortem -----------------------------------------------------------------------------
// A fat-headed skull set into the top of a plain key. Of the crossed bones only the knuckles come up in the corners.

const sunkenKey = (x, y, z) => grumpusKey(x, y, z, 0.72, 0.74, 1.04, 0.06, 0.05, 0.16, 0.07, 0.03);

model('103015f', 'Fraktal Kaps', 'Sunken Mortem', 'body skull socket tooth bone', { tooth: 'skull', bone: 'skull' }, (x, y, z) => {
  begin();
  add(sunkenKey(x, y, z), 0);
  if (z > 0.86) {
    const ax = abs(x), w = y - 0.1, h = z - 1.02 - 0.06 * y;
    // Knuckles: two lobes each and a stub that points at the skull.
    const s = w > 0.02 ? 1 : -1, p = ax - 0.45, q = s * w - (s > 0 ? 0.42 : 0.52), a = (p + q) * 0.707, b = (p - q) * 0.707;
    add(smax(min(disc(a - 0.05, abs(b) - 0.085, 0.1), rect(a + 0.07, b, 0.14, 0.065, 0.04)), abs(h) - 0.05, 0.04), 4);
    add(egg(x, w - 0.06, h + 0.07, 0.36, 0.32, 0.17), 1);
    melt(box(x, w + 0.24, h + 0.02, 0.2, 0.13, 0.09, 0.05), 0.07, 1);
    melt(egg(ax - 0.22, w + 0.1, h + 0.02, 0.12, 0.1, 0.09), 0.05, 1);
    carve(egg(ax - 0.155, w - 0.0, h - 0.08, 0.115, 0.125, 0.1), 0.02, 2);
    carve(max(poly(ax, w + 0.17, [0, 0.07, 0.055, -0.03, 0.03, -0.05, 0, -0.02]), 0.03 - h), 0.01, 2);
    if (w < -0.25) { paint(max(ax - 0.2, 0.02 - h), 3); carve(max(abs(every(x, 3, 0.115)) - 0.014, 0.03 - h), 0.01, 2); }
  }
  return dist();
}, { step: 0.75, defaults: { socket: '#2a1a1e' } });

// --- Fraktal Kaps: Aweigh! (KAT) -------------------------------------------------------------------------------
// An anchor caught in clear resin over a milky base. The front edge bends the light, so its arms are seen twice:
// once in the top and once, larger, through the front.

const AWEIGH_FLUKE = [0.4, -0.2, 0.62, 0.0, 0.69, -0.32, 0.55, -0.34];
const aweighAnchor = (u, w, r = 0.055) => {
  const au = abs(u);
  return min(abs(hypot(u, w - 0.53) - 0.12) - r * 0.75, line(au, w, 0, 0.27, 0.26, 0.27, r * 0.75), disc(au - 0.29, w - 0.27, r * 1.25), line(u, w, 0, 0.42, 0, -0.5, r),
    max(abs(hypot(u, w + 0.02) - 0.58) - r * 1.1, w + 0.2), poly(au, w, AWEIGH_FLUKE), poly(au, w, [0, -0.72, 0.11, -0.56, 0, -0.5]));
};

const AWEIGH_BENT = [0.42, 0.84, 0.58, 1.0, 0.74, 0.8, 0.62, 0.7];

model('168f7b2b', 'Fraktal Kaps', 'Aweigh! (KAT)', 'body anchor shell', { shell: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(grumpusKey(x, y, z, 0.6, 0.62, 1.0, 0.05, 0.08, 0.26, 0.1, 0, 1.7), 0);
  if (dist() < 0.2 && z > 0.5) {
    const t = rect(x, y - 0.08, 0.57, 0.6, 0.2), top = 0.99 + 0.05 * y;
    // Clear resin round the shoulders; the picture lies in the top.
    paint(max(0.74 + 0.05 * sin(x * 4) - z, -y - 0.55), 2);
    paint(max(t, top - 0.12 - z), 0);
    raise(max(aweighAnchor(x * 1.2, (y - 0.08) * 1.2, 0.07), t + 0.01, top - 0.2 - z), 0.035, 1, 0.02);
    if (y < -0.4 && t > 0.015) {
      const q = z - 0.72 - 0.3 * x * x;
      paint(max(abs(q) - 0.115 + 0.05 * ax, ax - 0.6), 1);
      paint(poly(ax, z, AWEIGH_BENT), 1);
      paint(poly(ax, z, [0, 0.55, 0.13, 0.66, 0, 0.7]), 1);
    } else if (ax > 0.6 && y > 0.05 && t > 0.015) paint(disc(y - 0.32, z - 0.78, 0.1, 0.07), 1);
  }
  return dist();
}, { step: 0.7 });

// --- Fraktal Kaps: Sunken Aweigh! --------------------------------------------------------------------------------
// The same anchor let into the top of a taller key, slung across it from corner to corner.

model('43dbbece', 'Fraktal Kaps', 'Sunken Aweigh!', 'body anchor', { }, (x, y, z) => {
  begin();
  add(sunkenKey(x, y, z), 0);
  if (z > 0.9 && dist() < 0.1) {
    const w = y - 0.06, u = x * 0.9 - w * 0.436, v = w * 0.9 + x * 0.436;
    raise(max(aweighAnchor(u * 1.04, v * 1.04 - 0.03, 0.066), rect(x, w, 0.7, 0.72, 0.1)), 0.03, 1, 0.02);
  }
  return dist();
}, { step: 0.75 });

// --- Raw Studio: Coeur ------------------------------------------------------------------------------------------------
// A human heart in relief on a plain key: two auricles, the great vessels cut open at the top,
// and branches running down over the chambers to the point.

const COEUR_LOBES = [[-0.14, -0.07, 0.31, 0.19, 0.16], [-0.02, -0.33, 0.33, 0.24, 0.18], [0.08, -0.5, 0.2, 0.2, 0.14], [0.24, -0.2, 0.24, 0.28, 0.16]];
const COEUR_WEB = [[0.12, 0.42, 0.04, 0.2, 0.1], [0.04, 0.2, 0.06, 0.04, 0.085], [0.06, 0.04, 0.3, -0.02, 0.06], [0.3, -0.02, 0.46, -0.08, 0.04], [0.02, 0.12, -0.18, 0.05, 0.045],
  [0.08, 0.02, 0.1, -0.24, 0.045], [0.1, -0.24, -0.04, -0.44, 0.03], [0.1, -0.24, 0.17, -0.46, 0.034], [0.3, -0.02, 0.33, -0.28, 0.032]];
const COEUR_TUBES = [[-0.27, 0.36, -0.33, 0.46, 0.11], [-0.1, 0.38, -0.12, 0.54, 0.08], [0.1, 0.4, 0.13, 0.52, 0.14], [0.34, 0.32, 0.44, 0.37, 0.1]];
const coeurShape = (x, w) => min(disc(x - 0.03, w + 0.14, 0.44, 0.38), line(x, w, 0.04, -0.3, 0.08, -0.56, 0.16), disc(x + 0.36, w - 0.14, 0.18, 0.24), disc(x - 0.36, w - 0.13, 0.17, 0.25), line(x, w, -0.33, 0.46, 0.42, 0.42, 0.14));

model('a78b9d00', 'Raw Studio', 'Coeur', 'body heart atrium auricle vessel hole halo', { atrium: 'heart', auricle: 'heart', vessel: 'heart', halo: 'body' }, (x, y, z) => {
  begin();
  add(grumpusKey(x, y, z, 0.72, 0.74, 1.0, 0.07, 0.05, 0.14, 0.05, 0.02), 0);
  if (z > 0.8 && dist() < 0.3) {
    const w = y - 0.01, h = z - 0.98 - 0.07 * y;
    if (dist() < 0.05) paint(coeurShape(x, w) - 0.075, 6);
    // Chambers: swollen lobes with deep creases between them.
    for (const [a, b, p, q, t] of COEUR_LOBES) melt(egg(x - a, w - b, h, p, q, t), 0.05, 1);
    if (dist() < 0.06) sink(min(line(x, w, -0.44, -0.12, -0.2, -0.17, 0.016), line(x, w, -0.2, -0.17, 0.02, -0.14, 0.016), line(x, w, -0.36, -0.36, -0.14, -0.32, 0.014), line(x, w, -0.14, -0.32, 0.04, -0.38, 0.014)), 0.05, 1, 0.03);
    // Auricles either side.
    add(egg(x + 0.36, w - 0.14, h - 0.02, 0.17, 0.23, 0.15), 2);
    add(egg((x - 0.36) * 0.97 + (w - 0.12) * 0.2, (w - 0.12) * 0.97 - (x - 0.36) * 0.2, h - 0.03, 0.15, 0.24, 0.15), 3);
    add(egg(x - 0.03, w - 0.24, h, 0.25, 0.2, 0.15), 4);
    // Vessels: a trunk and its branches lie on the chambers, four cut ends stand up at the back.
    if (dist() < 0.12) { let t = 9; for (const p of COEUR_WEB) t = min(t, line(x, w, p[0], p[1], p[2], p[3], p[4])); raise(t - 0.012, 0.04, 4, 0.05); if (h > 0) paint(max(t, dist() - 0.04), 4); }
    if (w > 0.2) for (const [a, b, c, e, r] of COEUR_TUBES) {
      melt(limb(x, w, h, a, b, 0.05, c, e, 0.09, r), 0.02, 4);
      carve(egg(x - c, w - e, h - 0.09 - r, r * 0.62, r * 0.62, r), 0.015, 5);
    }
  }
  return dist();
}, { step: 0.7, defaults: { hole: '#241a1c' } });

// --- Raw Studio: Camazotz ----------------------------------------------------------------------------------------
// The bat god wrapped in his own wings: ribbed ears as tall as the head, a folded leaf of a nose,
// slits for eyes and a wide grin of long teeth. The thumbs of the wings hook together under the chin.

const CAMAZOTZ_EAR = [0.56, 0.56, 0.47, 0.72, 0.56, 0.98, 0.66, 1.2, 0.72, 1.2, 0.86, 0.94, 0.95, 0.52, 0.93, 0.1, 0.86, -0.12, 0.8, 0.16, 0.7, 0.4];

const CAMAZOTZ_TEETH = [0.8, 1, 0.85, 1.05, 0.75, 0.95, 1.1, 0.7, 1.05, 0.8, 1];

model('15743f1a', 'Raw Studio', 'Camazotz', 'body face crown ear groove leaf nostril eye mouth tooth claw', {
  face: 'body', crown: 'face', ear: 'body', groove: 'ear', leaf: 'face', eye: 'face', nostril: 'mouth', tooth: 'face', claw: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The key behind, then the wings: a thick collar round the face, folded over itself in front.
  add(smax(wedge(x, y, z, 0.9, 0.14, 1.08, 0.1, 0.12), hypot(x * 0.8, v * 0.92) - 0.98, 0.12), 0);
  melt(egg(x, v + 0.06, n - 0.02, 1.02, 1.04, 0.6), 0.1, 0);
  if (dist() > 0.9) return dist() - 0.5;
  if (n > -0.2) {
    const R = hypot(x * 0.98, v - 0.02);
    if (v < 0.3) {
      melt(hypot(R - 0.84, n - 0.3) - 0.17, 0.08, 0);
      if (dist() < 0.08 && v < 0) swell(-0.035 * smooth(0.14, 0.0, abs(R - 0.98 + 0.14 * x)));
      add(limb(ax, v, n, 0.16, -0.9, 0.5, 0.14, -0.77, 0.62, 0.1, 0.05), 10);
    }
    melt(egg(x, v + 0.04, n - 0.28, 0.72, 0.74, 0.46), 0.02, 1);
    if (v > 0.45) paint(disc(x, v - 0.72, 0.44, 0.3), 2);
    // Ears.
    if (v > -0.4) {
      const e = poly(ax, v, CAMAZOTZ_EAR), m = n - 0.42 + 0.25 * (ax - 0.7);
      melt(smax(e - 0.13, abs(m) - 0.16, 0.16), 0.05, 3);
      if (dist() < 0.2) {
        const g = e + 0.005;
        carve(max(g, -0.02 - m), 0.05, 4);
        if (material() === 4) swell(0.03 * sin((v - 0.4 * ax) * 40));
      }
    }
  }
  if (n > 0.3) {
    // Nose: a leaf that stands on the brow, both sides rolled in round the nostrils.
    add(smax(poly(ax, v, [0, 0.72, 0.1, 0.56, 0.27, 0.28, 0.31, 0.04, 0.24, -0.12, 0, -0.16]) - 0.02, abs(n - 0.72 + 0.12 * v) - 0.09, 0.1), 5);
    melt(tube(ax, v, n, [0.05, 0.5, 0.74, 0.03, 0.2, 0.34, 0.8, 0.05, 0.26, 0.1, 0.84, 0.06, 0.18, -0.08, 0.86, 0.065, 0.05, -0.06, 0.88, 0.045, 0.045, 0.28, 0.84, 0.035]), 0.02, 5);
    carve(limb(ax, v, n, 0.1, 0.32, 0.86, 0.15, 0.08, 0.9, 0.05, 0.085), 0.02, 6);
    // Eyes: slits that climb outwards, a heavy lid over them.
    const p = (ax - 0.49) * 0.88 + (v - 0.14) * 0.47, q = (v - 0.14) * 0.88 - (ax - 0.49) * 0.47;
    carve(egg(p, q, n - 0.7, 0.2, 0.1, 0.14), 0.03, 8);
    add(egg(p, q, n - 0.6, 0.165, 0.065, 0.09), 7);
    melt(limb(p, q, n, -0.17, 0.08, 0.72, 0.15, 0.11, 0.6, 0.04), 0.03, 1);
    // The grin.
    if (v < 0.15) {
      const mid = -0.46 + 0.8 * x * x, half = 0.155 * sqrt(max(0, 1 - (x / 0.58) ** 2)), o = max(abs(v - mid) - half, ax - 0.57) * 0.75;
      melt(hypot(max(o, -0.02), n - 0.64) - 0.06, 0.07, 1);
      carve(max(o, 0.45 - n), 0.02, 8);
      const i = clamp(round(x / 0.108), -5, 5), a = i * 0.108, b = -0.46 + 0.8 * a * a, t = CAMAZOTZ_TEETH[i + 5], l = 0.16 * t * sqrt(1 - (a / 0.64) ** 2), k = 0.16 * (1 - t) * (i & 1 ? 1 : -1);
      add(egg(x - a, v - b - k, n - 0.62 + 0.4 * a * a, 0.05, l, 0.07), 9);
    }
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#1d1a1e' } });

// --- Raw Studio: Anubis -------------------------------------------------------------------------------------------
// The jackal in his headdress, taller than the key is wide: upright ears, painted eyes, feathered brows,
// discs at the temples, striped lappets down the front and a cross hanging from the collar.

model('8b47e5dd', 'Raw Studio', 'Anubis', 'body face liner eye brow disc boss rim stripe gap cross nose', {
  face: 'body', liner: 'face', eye: 'face', brow: 'liner', disc: 'liner', boss: 'eye', rim: 'body', stripe: 'rim', gap: 'body', cross: 'stripe', nose: 'face',
}, (X, Y, z) => {
  // The figure is drawn a size larger than the key it stands on.
  const K = 1.14, x = X / K, y = Y / K, ax = abs(x), Z = (z - 0.6) / K, v = y * C + Z * S - 0.03, n = Z * C - y * S;
  begin();
  // Headdress: a steep hood that spreads to the corners of the key.
  add(smax(cap(X, Y, z, 0.7, 0.3, 0, 1.6) / K, n - 0.36, 0.3), 0);
  add(cap(X, Y, z, 0.97, 0.05, 0, 0.24) / K, 0);
  if (dist() > 0.9) return (dist() - 0.5) * K;
  // Ears: tall and blunt, hollow in front.
  if (v > 0.4) {
    const p = ax - 0.37 - 0.05 * (v - 0.7), e = smax(abs(p) * 0.94 + max(0, v - 0.76) * 0.22 - 0.26, v - 1.25, 0.24);
    melt(smax(e, abs(n - 0.42) - 0.17, 0.14), 0.07, 1);
    carve(max(e + 0.12, 0.5 - n, 0.78 - v), 0.08, 1);
    if (x < 0 && v > 0.8) add(max(abs(abs(v - 0.94 + 0.3 * (x + 0.5)) - 0.08) - 0.035, e - 0.03, abs(n - 0.42) - 0.2, x + 0.42), 4);
  }
  if (n > -0.3) {
    // Discs at the temples.
    const t = (ax - 0.72) * 0.75 + (n - 0.2) * 0.66, u = (ax - 0.72) * 0.66 - (n - 0.2) * 0.75;
    add(smax(hypot(u, v - 0.12) - 0.18, abs(t) - 0.09, 0.05), 5);
    add(egg(u, v - 0.12, t - 0.08, 0.095, 0.095, 0.06), 6);
  }
  if (n > 0) {
    // Head: a flat skull, a long muzzle pushed forward and down.
    melt(egg(x, v - 0.36, n - 0.3, 0.6, 0.5, 0.38), 0.05, 1);
    melt(egg(ax - 0.28, v - 0.02, n - 0.42, 0.3, 0.32, 0.3), 0.08, 1);
    melt(limb(x, v, n, 0, 0.12, 0.6, 0, -0.26, 0.86, 0.26, 0.2), 0.12, 1);
    melt(limb(x, v, n, 0, -0.3, 0.6, 0, -0.42, 0.8, 0.24, 0.13), 0.05, 1);
    if (v < 0) {
      carve(tube(ax, v, n, [0, -0.36, 1.06, 0.022, 0.13, -0.37, 0.98, 0.022, 0.3, -0.3, 0.76, 0.02]), 0.03, 1);
      add(egg(x, v + 0.2, n - 1.02, 0.115, 0.08, 0.07), 11);
    }
    // Eyes: an almond in a thick painted line that runs on to the temple.
    const p = (ax - 0.36) * 0.94 + (v - 0.2) * 0.34, q = (v - 0.2) * 0.94 - (ax - 0.36) * 0.34;
    if (v > -0.1 && v < 0.75) {
      const e = min(max(disc(p, q + 0.1, 0.24, 0.185), disc(p, q - 0.1, 0.24, 0.185)), line(p, q, 0.12, 0.03, 0.34, 0.1, 0.025));
      raise(e - 0.045, 0.05, 2);
      sink(max(disc(p, q + 0.115, 0.22, 0.175), disc(p, q - 0.115, 0.22, 0.175)), 0.02, 3);
      // Brows: two feathers that sweep up from the bridge of the nose.
      const b = min(line(ax, v, 0.07, 0.4, 0.22, 0.47, 0.045), line(ax, v, 0.22, 0.47, 0.37, 0.64, 0.06), line(ax, v, 0.37, 0.64, 0.38, 0.84, 0.035));
      raise(b, 0.06, 4);
    }
    if (v < 0) {
      // Lappets: a band down each side of the chin, barred, with a raised edge.
      const a = (ax - 0.52) * 0.93 + (v + 0.55) * -0.36, l = (v + 0.55) * 0.93 + (ax - 0.52) * 0.36;
      melt(smax(rect(a, l - 0.04, 0.21, 0.5, 0.05), max(abs(n - 0.24 + 0.14 * l) - 0.18, -y - 0.9), 0.05), 0.02, 7);
      if (dist() < 0.08) { const s = l / 0.17; if (rect(a, l - 0.04, 0.15, 0.46) < 0 && n > 0.2) { paint(-1, abs(s - round(s)) < 0.25 ? 9 : 8); swell(-0.03); } }
      // Collar and cross.
      melt(smax(abs(v + 0.6 - 0.35 * x * x) - 0.09, max(ax - 0.36, abs(n - 0.42) - 0.18), 0.04), 0.03, 7);
      if (v > -0.72 && ax < 0.34 && dist() < 0.03) { const s = x / 0.13; if (abs(v + 0.6 - 0.35 * x * x) < 0.045 && abs(s - round(s)) < 0.32) paint(-1, 8); }
      add(smax(min(rect(x, v + 0.76, 0.055 + 0.25 * abs(v + 0.76), 0.18, 0.02), rect(x, v + 0.76, 0.17, 0.055 + 0.25 * ax, 0.02)), abs(n - 0.46) - 0.16, 0.03), 10);
    }
  }
  return dist() * K;
}, { step: 0.6 });

// --- Raw Studio: Snawfus v2 -----------------------------------------------------------------------------------------
// A white deer out of the Ozarks, broad in the muzzle like a moose: branching antlers with curled knobs, a flower
// on the brow, lashes fanned out under the eyes, scrolls on the corners and a row of petals for teeth.

const SNAWFUS_LASH = [[0.95, 0.42], [0.45, 0.4], [-0.02, 0.4], [-0.45, 0.4], [-0.95, 0.42]];

model('ff2e7303', 'Raw Studio', 'Snawfus v2', 'body antler nose nostril eye lash flower drop scroll curl tooth', {
  antler: 'body', nose: 'body', eye: 'lash', lash: 'body', flower: 'lash', drop: 'flower', scroll: 'lash', curl: 'body', tooth: 'lash',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.14, 1.2, 0.34, 0.24), -z, 0.04), 0);
  if (v > 0.3 && n > -0.4) {
    // Antlers: a thick beam from the crown with one tine inside, one standing tall and one out to the side.
    const t = tube(ax, v, n, [0.26, 0.64, 0.42, 0.15, 0.42, 0.82, 0.46, 0.18, 0.7, 0.85, 0.48, 0.125, 0.91, 1.04, 0.56, 0.085]);
    add(smin(t, min(limb(ax, v, n, 0.34, 0.78, 0.48, 0.24, 1.17, 0.56, 0.11, 0.085), limb(ax, v, n, 0.6, 0.85, 0.46, 0.58, 1.2, 0.55, 0.11, 0.08)), 0.06), 1);
    add(limb(ax, v, n, 0.79, 0.84, 0.56, 0.97, 0.74, 0.7, 0.09, 0.07), 1);
    add(coil(ax - 0.27, v - 1.11, n - 0.66, 0.13, 1.2, 0.035, 0.3), 1);
    // Ears stick out under them.
    melt(limb(ax, v, n, 0.62, 0.5, 0.2, 0.98, 0.56, 0.3, 0.17, 0.08), 0.06, 0);
  }
  if (n > 0) {
    // Head: broad forehead, cheeks, and a muzzle as wide as a hand.
    melt(egg(x, v - 0.2, n - 0.3, 0.68, 0.56, 0.36), 0.12, 0);
    melt(egg(x, v + 0.23, n - 0.58, 0.5, 0.32, 0.4), 0.12, 0);
    if (v < 0.1) {
      add(smax(poly(ax, v, [0, -0.06, 0.26, -0.04, 0.3, -0.14, 0.12, -0.3, 0, -0.33]) - 0.04, abs(n - 0.88) - 0.12, 0.08), 2);
      carve(egg((ax - 0.15) * 0.8 + (v + 0.12) * 0.6, (v + 0.12) * 0.8 - (ax - 0.15) * 0.6, n - 0.98, 0.09, 0.045, 0.08), 0.02, 3);
      carve(tube(ax, v, n, [0, -0.42, 0.96, 0.025, 0.2, -0.43, 0.9, 0.025, 0.42, -0.32, 0.66, 0.02]), 0.04, 3);
      // Petals along the foot, between two small curls.
      const a = atan2(x, -(v + 0.1)), i = clamp(round(a / 0.17), -3, 3) * 0.17, r = hypot(x, v + 0.1);
      const p = r * sin(a - i), q = r * cos(a - i);
      add(egg(p, q - 0.76, n - 0.42, 0.065, 0.12, 0.1), 10);
      add(coil(ax - 0.52, v + 0.88, n - 0.38, 0.13, 1.2, 0.05, 0.2), 9);
      // Scrolls on the corners, each with a tail that climbs the side.
      add(coil(ax - 0.71, v + 0.54, n - 0.4, 0.25, 1.4, 0.066, 0.0), 8);
      add(tube(ax, v, n, [0.94, -0.52, 0.36, 0.06, 0.94, -0.32, 0.34, 0.06, 0.86, -0.18, 0.34, 0.055, 0.93, -0.02, 0.3, 0.03]), 8);
    }
    if (v > -0.25) {
      const p = (ax - 0.42) * 0.92 + (v - 0.27) * 0.4, q = (v - 0.27) * 0.92 - (ax - 0.42) * 0.4;
      carve(egg(p, q, n - 0.7, 0.21, 0.125, 0.14), 0.04, 0);
      add(egg(p, q, n - 0.6, 0.165, 0.085, 0.08), 4);
      for (const [t, r] of SNAWFUS_LASH) { const s = sin(t + 0.35), c = -cos(t + 0.35); add(limb(ax, v, n, 0.44 + 0.21 * s, 0.24 + 0.18 * c, 0.6, 0.44 + r * 0.95 * s, 0.24 + r * 0.95 * c, 0.5, 0.05, 0.022), 5); }
      const a = atan2(x, v - 0.5), f = hypot(x, v - 0.5);
      raise(f - 0.12 - 0.04 * cos(a * 7), 0.06, 6);
      if (f < 0.045) sink(f - 0.035, 0.02, 0);
      raise(min(disc(x, v - 0.22, 0.06), poly(ax, v, [0, 0.36, 0.05, 0.22, 0, 0.17])), 0.05, 7);
    }
    if (material() === 0 && dist() < 0.05 && v > -0.2) swell(0.006 * sin(atan2(x, v + 0.5) * 34 + 3 * sin(v * 9)));
  }
  return dist();
}, { step: 0.6, defaults: { nostril: '#1b191d' } });

// --- Raw Studio: Baphomet ----------------------------------------------------------------------------------------------
// The goat, pleased with himself: heavy ribbed horns that curl out and forward, a pentagram on the brow, a small
// cross on the nose, a flourish under each eye, his tongue out, and a coat that hangs down over the key.

const BAPHOMET_HORN = [0.22, 0.68, 0.38, 0.2, 0.33, 0.95, 0.44, 0.215, 0.57, 1.06, 0.48, 0.21, 0.81, 0.95, 0.54, 0.185, 0.93, 0.72, 0.62, 0.15, 0.94, 0.53, 0.7, 0.11, 1.01, 0.4, 0.76, 0.035];
const baphometStar = (u, w, R, r) => { let d = 9; for (let i = 0; i < 5; i++) { const a = i * 0.4 * PI, b = a + 0.8 * PI; d = min(d, line(u, w, R * sin(a), R * cos(a), R * sin(b), R * cos(b), r)); } return d; };

model('bba43164', 'Raw Studio', 'Baphomet', 'body horn ear star cross eye flourish tongue beard hollow', {
  horn: 'body', ear: 'body', star: 'horn', cross: 'star', eye: 'star', flourish: 'star', tongue: 'body', beard: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.84, 0.16, 1.16, 0.3, 0.2), -z, 0.04), 0);
  if (v > 0.2 && n > -0.3) {
    add(tube(ax, v, n, BAPHOMET_HORN), 1);
    if (material() === 1 && dist() < 0.06) { const a = atan2(v - 0.68, ax - 0.57) * 3.4; swell(-0.028 * smooth(0.2, 0.05, abs(a - round(a)))); };
  }
  if (n > -0.2) melt(tube(ax, v, n, [0.6, 0.42, 0.3, 0.11, 0.8, 0.28, 0.4, 0.12, 0.84, 0.0, 0.46, 0.06]), 0.03, 2);
  if (n > 0) {
    // Head: wide between the horns, long and narrow below, lips pushed forward in a smile.
    melt(egg(x, v - 0.36, n - 0.34, 0.56, 0.48, 0.38), 0.1, 0);
    melt(limb(x, v, n, 0, 0.2, 0.52, 0, -0.22, 0.8, 0.36, 0.31), 0.12, 0);
    melt(egg(x, v + 0.36, n - 0.7, 0.36, 0.2, 0.32), 0.08, 0);
    if (dist() < 0.06 && (v < -0.5 || ax > 0.55)) swell(0.012 * sin(x * 24 + 4 * sin(v * 5 + ax * 3)));
    if (v < 0.1) {
      carve(tube(ax, v, n, [0, -0.36, 1.06, 0.024, 0.16, -0.38, 1.0, 0.024, 0.34, -0.26, 0.76, 0.02]), 0.04, 9);
      carve(limb(ax, v, n, 0.07, -0.18, 1.06, 0.17, -0.1, 1.0, 0.03, 0.022), 0.02, 9);
      add(smax(egg(x, v + 0.58, n - 0.9, 0.16, 0.21, 0.12), v + 0.42, 0.04), 7);
      if (material() === 7) carve(limb(x, v, n, 0, -0.4, 1.04, 0, -0.68, 1.0, 0.02), 0.03, 7);
      // Knots of the beard below.
      if (v < -0.6) for (let i = -1; i < 2; i += 2) add(tube(x * i, v, n, [0.2, -0.94, 0.38, 0.045, 0.32, -0.88, 0.42, 0.065, 0.44, -0.9, 0.4, 0.06, 0.5, -1.0, 0.32, 0.03]), 8);
    }
    if (v > -0.25) {
      const p = (ax - 0.4) * 0.9 + (v - 0.28) * 0.43, q = (v - 0.28) * 0.9 - (ax - 0.4) * 0.43;
      carve(egg(p, q, n - 0.72, 0.16, 0.085, 0.13), 0.04, 0);
      add(egg(p, q, n - 0.6, 0.125, 0.055, 0.07), 5);
      melt(limb(p, q, n, -0.17, 0.07, 0.68, 0.17, 0.08, 0.56, 0.045), 0.04, 0);
      // The flourish: a stroke from the nose that rolls up under the ear.
      const f = min(line(ax, v, 0.27, 0.1, 0.42, 0.0, 0.032), line(ax, v, 0.42, 0.0, 0.58, 0.02, 0.045), max(abs(hypot(ax - 0.61, v + 0.12) - 0.14) - 0.04, 0.44 - ax + (v < -0.1 ? 9 * (0.56 - ax) : 0)), disc(ax - 0.56, v + 0.15, 0.05));
      raise(f, 0.06, 6);
      const w = v - 0.56, s = baphometStar(x, w, 0.23, 0.035);
      raise(s, 0.06, 3);
      raise(min(abs(x) * 0.5 + abs(v - 0.12) * 1.6, abs(x) * 1.6 + abs(v - 0.12) * 0.6) - 0.075, 0.05, 4);
    }
  }
  return dist();
}, { step: 0.6, defaults: { hollow: '#1b191d' } });

// --- Raw Studio: Bastet ------------------------------------------------------------------------------------------------
// The cat goddess looking out of her headdress: a round-cornered face in a raised rim, painted eyes, the falcon's
// curl under one of them, and a rearing cobra between the ears. Bars run down the sides of the key.

model('80925a13', 'Raw Studio', 'Bastet', 'body face rim bar liner eye pupil nose dot cobra inner knot', {
  face: 'body', rim: 'body', bar: 'body', eye: 'face', pupil: 'liner', nose: 'liner', dot: 'liner', cobra: 'body', inner: 'liner', knot: 'liner',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v + 0.08;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.0, 0.1, 0.12), 0);
  if (dist() < 0.06) {
    // Bars of the headdress, spreading from the face.
    const s = ax > abs(w) ? w * 5.4 - (ax - 0.8) * 3 * w : x * 5.4 - (abs(w) - 0.8) * 3 * x, f = abs(s - round(s)), foot = max(-z + 0.12, 0.0);
    if (foot <= 0 && f < 0.32) paint(-1, 3); else if (foot <= 0) swell(-0.02 * smooth(0.32, 0.4, f));
  }
  if (n > -0.2) {
    const b = rect(x, w, 0.86, 0.84, 0.36);
    add(smax(b, abs(n - 0.14) - 0.16, 0.08), 2);
    melt(smax(rect(x, w, 0.79, 0.77, 0.38), n - 0.54 + 0.36 * (x * x + w * w), 0.16), 0.02, 1);
    if (v > 0.3) {
      // Ears, and the cobra between them.
      const p = ax - 0.6 - 0.12 * (v - 0.7), e = smax(abs(p) + (v - 0.62) * 0.4 - 0.21, 0.4 - v, 0.1) + 0.5 * max(0, v - 0.98);
      melt(smax(e, abs(n - 0.32) - 0.13, 0.1), 0.06, 1);
      carve(max(e + 0.09, 0.32 - n), 0.03, 10);
      if (material() === 10 && dist() < 0.04) swell(0.02 * sin(v * 42));
      add(egg(x, v - 0.56, n - 0.44, 0.32, 0.13, 0.2), 9);
      melt(egg(x, v - 0.8, n - 0.56, 0.21, 0.28, 0.13), 0.08, 9);
      if (material() === 9 && dist() < 0.05 && n > 0.56) { const r = disc(x, v - 0.8, 0.12, 0.2); swell(r < 0 ? -0.03 + 0.014 * sin(v * 50) : 0); }
    }
  }
  if (n > 0.2) {
    // Muzzle, chin, nose.
    melt(egg(x, v + 0.32, n - 0.42, 0.5, 0.32, 0.3), 0.2, 1);
    melt(egg(ax - 0.15, v + 0.29, n - 0.56, 0.2, 0.16, 0.18), 0.16, 1);
    melt(limb(x, v, n, 0, 0.22, 0.36, 0, -0.14, 0.6, 0.18, 0.14), 0.18, 1);
    if (v < 0.1) {
      sink(min(line(ax, v, 0, -0.2, 0, -0.38, 0.018), line(ax, v, 0, -0.38, 0.17, -0.48, 0.022), line(ax, v, 0.17, -0.48, 0.4, -0.42, 0.018)), 0.045, 1, 0.02);
      add(smax(poly(ax, v, [0, -0.06, 0.15, -0.07, 0.13, -0.14, 0, -0.24]) - 0.02, abs(n - 0.7) - 0.15, 0.06), 7);
      add(smax(rect(x, v + 0.88, 0.24, 0.08, 0.04), abs(n - 0.3) - 0.14, 0.04), 11);
    }
    if (v > -0.35 && v < 0.6) {
      const p = (ax - 0.44) * 0.93 + (v - 0.15) * 0.37, q = (v - 0.15) * 0.93 - (ax - 0.44) * 0.37, inside = max(disc(p, q + 0.07, 0.26, 0.2), disc(p, q - 0.07, 0.26, 0.2));
      let l = min(inside - 0.045, line(p, q, 0.2, 0.02, 0.38, 0.09, 0.035), line(p, q, -0.2, -0.02, -0.29, -0.07, 0.03));
      if (x < 0) l = min(l, line(ax, v, 0.36, -0.03, 0.4, -0.24, 0.03), line(ax, v, 0.42, -0.02, 0.6, -0.16, 0.03), max(abs(hypot(ax - 0.62, v + 0.23) - 0.075) - 0.028, 0.6 - ax - (v < -0.23 ? 1 : 0)));
      raise(l, 0.05, 4);
      paint(max(inside, 0.3 - n), 5);
      paint(max(inside, disc(p + 0.01, q, 0.085, 0.115), 0.3 - n), 6);
      raise(disc(ax - 0.27, v - 0.42, 0.075), 0.05, 8);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Hellbent Caps: peekaboo v2 -------------------------------------------------------------------------
// A shaggy cartoon somebody hiding behind a pair of gloves: fingertips meet in the middle, a button nose
// below them and the soles of both feet sticking out in front.

model('22c8d925', 'Hellbent Caps', 'peekaboo v2', 'body hand foot nose arm', { arm: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.26, 1.24, 0.3, 0.26), hypot(x * 0.8, v + 0.3) - 1.2, 0.16), 0);
  // Strands of fur that follow the outline.
  if (dist() < 0.06) swell(0.02 * smooth(0, 0.25, z) * sin(26 * hypot(x, v + 0.2) + 5 * noise(x * 1.6, y * 1.6, z * 1.6, 3)));
  if (n > -0.3) {
    add(egg(ax - 1.0, v - 0.32, n - 0.08, 0.14, 0.22, 0.2), 4);
    if (n > 0) {
      // Gloves: a rolled cuff, the back of the hand, three fat fingers.
      melt(egg(ax - 0.93, v - 0.32, n - 0.24, 0.115, 0.27, 0.23), 0.02, 1);
      add(egg(ax - 0.58, v - 0.34, n - 0.36, 0.32, 0.31, 0.23), 1);
      const k = clamp(round((v - 0.36) / 0.185), -1, 1);
      melt(limb(ax, v - 0.36 - k * 0.185, n, 0.5, 0, 0.44, 0.12 + 0.05 * abs(k), 0, 0.42, 0.112, 0.1), 0.015, 1);
      if (dist() < 0.05) sink(min(line(ax, v, 0.56, 0.44, 0.76, 0.42, 0.02), line(ax, v, 0.56, 0.27, 0.76, 0.26, 0.02)), 0.05, 1);
      // Nose with two nostrils.
      add(egg(x, v + 0.1, n - 0.36, 0.2, 0.16, 0.18), 3);
      carve(ball(ax - 0.075, v + 0.11, n - 0.54, 0.05), 0.02, 3);
      // Soles.
      add(egg((ax - 0.45) * 0.97 + (v + 0.5) * 0.24, (v + 0.5) * 0.97 - (ax - 0.45) * 0.24, n - 0.36, 0.27, 0.33, 0.22), 2);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Hellbent Caps: peek-a-boo --------------------------------------------------------------------------
// A tall shaggy block with a bare face near the top, two mittens over the eyes, a snout and a pair of
// hoofed feet turned out below it.

const PEEKABOO_FACE = [-0.2, 0.92, 0.2, 0.9, 0.46, 0.7, 0.6, 0.34, 0.52, 0.04, 0.26, -0.14, 0.1, -0.2, -0.2, -0.2];

model('d0d0a48a', 'Hellbent Caps', 'peek-a-boo', 'body face hand foot nose slit', { foot: 'hand' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.3, 1.5, 0.46, 0.3), hypot(x * 0.78, v + 0.2) - 1.17, 0.2), 0);
  if (dist() < 0.06) swell(0.016 * smooth(0, 0.25, z) * sin(26 * hypot(x * 0.8, v - 0.1) + 5 * noise(x * 1.6, y * 1.6, z * 1.6, 7)));
  if (n > 0) {
    const f = poly(ax, v, PEEKABOO_FACE);
    if (n > 0.2) {
      melt(hypot(f - 0.07, n - 0.46) - 0.08, 0.08, 0);
      add(smax(egg(x, v - 0.2, n - 0.26, 0.82, 0.92, 0.32), f + 0.02, 0.04), 1);
    }
    // Mittens, fingers curled over, the wrist trailing down outside.
    add(limb(ax, v, n, 0.84, 0.3, 0.42, 0.95, -0.04, 0.3, 0.14, 0.05), 2);
    melt(egg((ax - 0.66) * 0.97 - (v - 0.42) * 0.2, (v - 0.42) * 0.97 + (ax - 0.66) * 0.2, n - 0.5, 0.31, 0.29, 0.22), 0.05, 2);
    if (dist() < 0.05) sink(min(line(ax, v, 0.44, 0.52, 0.84, 0.6, 0.022), line(ax, v, 0.4, 0.4, 0.84, 0.47, 0.022), line(ax, v, 0.44, 0.28, 0.8, 0.34, 0.022)), 0.06, 2);
    add(egg(x, v - 0.1, n - 0.6, 0.21, 0.165, 0.17), 4);
    carve(egg(ax - 0.085, v - 0.1, n - 0.76, 0.05, 0.065, 0.06), 0.01, 5);
    // Feet: drops with a slit down the middle.
    add(limb(ax, v, (n - 0.46) * 1.5, 0.23, -0.14, 0, 0.48, -0.56, 0, 0.12, 0.305) / 1.5, 3);
    if (dist() < 0.05) sink(line(ax, v, 0.33, -0.3, 0.5, -0.66, 0.018), 0.08, 5);
  }
  return dist();
}, { step: 0.65, defaults: { slit: '#2a1a1e' } });

// --- Hellbent Caps: tired eyes --------------------------------------------------------------------------
// Two swollen eyes shut to a slit on top of a tall block, heavy bags under them that meet over the nose,
// and a big tongue lolling out to one side.

const TIREDEYES_TONGUE = [-0.4, -0.04, -0.2, -0.05, 0, -0.14, 0.3, -0.13, 0.64, -0.26, 0.66, -0.44, 0.5, -0.7, 0.24, -0.94, -0.24, -1.0, -0.62, -0.94, -0.84, -0.76, -0.88, -0.5, -0.66, -0.18];

model('f4b71650', 'Hellbent Caps', 'tired eyes', 'body eye wink tongue nose', { wink: 'eye', nose: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.22, 1.42, 0.46, 0.2), 0);
  if (n > 0) {
    // Bags, hanging out at the sides; the crease under them peaks in the middle.
    melt(egg(ax - 0.54, v - 0.36, n - 0.4, 0.42, 0.24, 0.19), 0.12, 0);
    if (dist() < 0.1) {
      sink(tube(ax, v, 0, [0, 0.44, 0, 0.028, 0.18, 0.34, 0, 0.032, 0.4, 0.13, 0, 0.034, 0.66, 0.1, 0, 0.034, 1.0, 0.26, 0, 0.028]), 0.09, 0);
      raise(tube(ax, v, 0, [0, 0.28, 0, 0.07, 0.2, 0.15, 0, 0.06, 0.38, 0.04, 0, 0.03]), 0.04, 0, 0.05);
    }
    melt(egg(x, v - 0.14, n - 0.48, 0.17, 0.12, 0.13), 0.04, 4);
    add(egg(ax - 0.47, v - 0.75, n - 0.42, 0.37, 0.31, 0.25), x < 0 ? 1 : 2);
    if (dist() < 0.05) sink(line(ax, v, 0.15, 0.82, 0.83, 0.67, 0.026), 0.09, x < 0 ? 1 : 2);
    const t = poly(x, v, TIREDEYES_TONGUE) - 0.07;
    if (t < 0.3) {
      raise(t - 0.02, 0.27, 3, 0.34);
      if (dist() < 0.05) sink(min(line(x, v, 0, -0.04, 0.05, -0.36, 0.028), line(x, v, 0.05, -0.36, -0.1, -0.7, 0.026), line(x, v, -0.1, -0.7, -0.2, -0.82, 0.022)), 0.07, 3);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Hellbent Caps: whistlin’ willie ----------------------------------------------------------------------
// A cartoon mouse of the twenties: a white heart-shaped face under a black hood with two stubby ears,
// tall eyes, a button nose, round cheeks and a small whistling mouth.

model('9578fca3', 'Hellbent Caps', 'whistlin’ willie', 'body face eye nose cheek ear mouth', { nose: 'eye', cheek: 'face', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.12, 0.22, 0.14), 0);
  if (n > -0.4) {
    // Hood: a roll over the brow that dips in the middle, and the ears at its ends.
    melt(tube(ax, v, n, [0, 0.62, 0.3, 0.14, 0.3, 0.8, 0.26, 0.17, 0.62, 0.8, 0.22, 0.17]), 0.1, 0);
    melt(limb(ax, v, n, 0.64, 0.78, 0.26, 0.8, 0.88, 0.26, 0.2, 0.2), 0.05, 5);
  }
  if (n > 0) {
    raise(smin(disc(ax - 0.4, v - 0.16, 0.43, 0.46), rect(x, v + 0.42, 0.8, 0.54, 0.2), 0.08), 0.18, 1, 0.14);
    add(egg(ax - 0.38, v - 0.1, n - 0.4, 0.15, 0.27, 0.12), 2);
    add(egg(x, v + 0.38, n - 0.42, 0.22, 0.21, 0.2), 3);
    melt(ball(ax - 0.64, v + 0.66, n - 0.34, 0.25), 0.05, 4);
    melt(egg(x, v + 0.79, n - 0.38, 0.13, 0.09, 0.12), 0.03, 1);
    if (dist() < 0.05) paint(max(disc(x, v + 0.77, 0.06, 0.05), 0.2 - n), 6);
  }
  return dist();
}, { step: 0.75, defaults: { mouth: '#4a3c44' } });

// --- Hellbent Caps: crybaby -----------------------------------------------------------------------------
// A sulking block: a curl of hair on top, wet eyes running down the cheeks, three loose tears and a wide
// turned-down mouth with two front teeth.

model('ca3220b3', 'Hellbent Caps', 'crybaby', 'body hair eye pupil tear tooth mouth', { tear: 'hair', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.36, 0.4, 0.2), 0);
  if (n > -0.2) {
    melt(egg(x, v - 0.94, n - 0.38, 0.33, 0.24, 0.28), 0.02, 1);
    melt(coil(x, (v - 0.95) * 1.1, n - 0.56, 0.31, 1.5, 0.105, 0.5), 0.02, 1);
  }
  if (n > 0) {
    // Eyes: a pool with a run below it, the pupil high up.
    raise(smin(disc(ax - 0.35, v - 0.4, 0.2, 0.29), line(ax, v, 0.35, 0.26, 0.36, 0.06, 0.11), 0.08), 0.045, 2);
    add(egg(ax - 0.35, v - 0.44, n - 0.43, 0.125, 0.14, 0.13), 3);
    melt(ball(x, v - 0.02, n - 0.42, 0.115), 0.06, 0);
    // Mouth: a fat sausage bent down at both ends.
    const m = hypot(max(ax - 0.5, 0), (v + 0.46 + 0.42 * x * x) * 0.95) - 0.15;
    raise(m - 0.09, 0.09, 0, 0.08);
    sink(m, 0.13, 6, 0.06);
    add(egg(ax - 0.092, v + 0.34, n - 0.48, 0.09, 0.125, 0.1), 5);
    // Tears: two on the left cheek, one on the right.
    const right = x > 0, outer = x < 1.05 * (v + 0.035) - 0.7, lean = right ? 0.5 : -0.62, up = right ? 0.866 : 0.785;
    const tx = right ? x - 0.72 : outer ? x + 0.8 : x + 0.61, tv = right ? v + 0.02 : outer ? v - 0.07 : v + 0.14;
    add(egg(tx * up + tv * lean, tv * up - tx * lean, n - 0.38, 0.1, 0.16, 0.11), 4);
  }
  return dist();
}, { step: 0.7 });

// --- Hot Keys Project: Tank -----------------------------------------------------------------------------
// The face of a war machine in armour plate: a crest running down to a sharp nose, slanted eyes, slabs
// at the temples and a boxy mouth guard that hangs over the front edge.

const tankC = cos(0.3), tankS = sin(0.3);
const TANK_CREST = [-0.2, 0.9, 0.29, 0.9, 0.14, 0.08, -0.2, 0.08];
const TANK_NOSE = [-0.2, 0.1, 0.15, 0.1, 0.09, -0.24, -0.2, -0.24];
const TANK_PLATE = [0.36, 0.9, 0.62, 0.9, 0.5, 0.5, 0.36, 0.22, 0.21, 0.2];
const TANK_CORNER = [0.7, 0.92, 0.94, 0.92, 0.94, 0.44, 0.76, 0.4, 0.6, 0.48];
const TANK_EYE = [0.19, -0.07, 0.24, 0.13, 0.72, 0.34, 0.6, -0.04];
const TANK_CHEEK = [0.93, 0.26, 0.84, 0.2, 0.7, -0.12, 0.5, -0.2, 0.62, -0.5, 0.62, -0.84, 0.93, -0.84];

model('25a15a24', 'Hot Keys Project', 'Tank', 'body eye crest jaw base gap', { crest: 'body', jaw: 'body', base: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * tankC + Z * tankS - 0.1, n = Z * tankC - y * tankS;
  if (n > 0.95) return n - 0.8;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.06, 0, 1.5), n - 0.34, 0.05), 0);
  if (dist() > 0.6) return dist() - 0.35;
  if (n < 0.1) {
    // Panel lines round the skirt.
    if (y < -0.75) sink(min(abs(rect(ax - 0.62, z - 0.34, 0.2, 0.1, 0.02)) - 0.018, rect(x, z - 0.34, 0.2, 0.1, 0.02)), 0.05, 0);
    if (x > 0.75) sink(min(abs(rect(y, z - 0.36, 0.6, 0.11, 0.02)) - 0.018, abs(z - 0.62) - 0.016), 0.05, 0);
    paint(z - 0.4, 4);
    return dist();
  }
  // Armour, each plate at its own height.
  const plate = (d, h, m) => add(slab(d, n, 0.2, h, 0.03), m);
  plate(poly(ax, v, TANK_PLATE), 0.42, 0);
  plate(poly(ax, v, TANK_CORNER), 0.45, 0);
  if (ax > 0.6 && v > 0.5) sink(disc(ax - 0.81, v - 0.7, 0.07), 0.04, 0);
  plate(poly(ax, v, TANK_CHEEK), 0.42, 0);
  const e = poly(ax, v, TANK_EYE);
  sink(e - 0.03, 0.06, 5, 0.01);
  plate(e, 0.4, 1);
  plate(poly(ax, v, TANK_NOSE), 0.49, 0);
  plate(poly(ax, v, TANK_CREST), 0.5, 2);
  if (v > 0.4) sink(max(poly(ax, v, [-0.2, 0.95, 0.12, 0.95, 0.09, 0.62, -0.2, 0.62]), 0.4 - v), 0.05, 2);
  // Mouth guard: a narrow step above a box with a sunken panel.
  plate(poly(ax, v, [-0.2, -0.27, 0.26, -0.27, 0.34, -0.5, -0.2, -0.5]), 0.5, 3);
  plate(rect(x, v + 0.7, 0.4, 0.26, 0.04), 0.58, 3);
  sink(rect(x, v + 0.72, 0.28, 0.12, 0.02), 0.045, 3, 0.02);
  // Pistons beside the mouth.
  add(limb(ax, v, n, 0.52, -0.9, 0.36, 0.9, -0.76, 0.36, 0.085), 0);
  return dist();
}, { step: 0.6, defaults: { gap: '#17161a' } });

// --- Hot Keys Project: Bucket Head ------------------------------------------------------------------------
// A plain key with a face painted on in thick strokes of a dry brush: two crosses and a lopsided smile.

model('e6104d28', 'Hot Keys Project', 'Bucket Head', 'body eye wink mouth', { wink: 'eye' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.03, 1.12), 0);
  if (z > 0.8 && dist() < 0.3) {
    const w = y - 0.04;
    raise(min(line(x, w, -0.5, 0.12, -0.14, 0.56, 0.065), line(x, w, -0.52, 0.48, -0.2, 0.12, 0.07), line(x, w, -0.3, 0.22, -0.12, 0.17, 0.028), line(x, w, -0.44, 0.05, -0.4, 0.14, 0.028)), 0.08, 1);
    raise(min(line(x, w, 0.15, 0.14, 0.48, 0.56, 0.06), line(x, w, 0.19, 0.5, 0.48, 0.13, 0.065), line(x, w, 0.4, 0.3, 0.58, 0.25, 0.03)), 0.08, 2);
    // The smile: fat on the left, running dry and split on the right.
    const p = x - 0.02, q = w + 0.27, r = hypot(p, q), a = atan2(p, -q);
    const t = 0.076 - 0.006 * a;
    raise(max(abs(r - 0.35) - t, abs(a + 0.2) - 1.45) * 0.95, 0.08, 3);
    if (a > 0.5) sink(max(abs(r - 0.35) - 0.012, 0.95 - a), 0.04, 3);
  }
  return dist();
}, { step: 0.8 });

// --- Hot Keys Project: Dead Man ---------------------------------------------------------------------------
// A bone mask deep in a heavy cowl: hollow eyes, war paint on the cheeks and a small dark beak, with a
// scrolled plate on each lower corner.

const DEADMAN_HOLE = [-0.2, 0.7, 0.22, 0.68, 0.5, 0.53, 0.67, 0.22, 0.67, -0.12, 0.5, -0.48, 0.12, -0.88, 0, -0.95, -0.2, -0.95];
const DEADMAN_PLATE = [1.0, -0.32, 1.0, -1.02, 0.4, -1.02, 0.58, -0.76, 0.82, -0.48];

model('664982d4', 'Hot Keys Project', 'Dead Man', 'body mask eye slash beak plate', { beak: 'body', plate: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.2, 1.3, 0.34, 0.2), 0);
  // Cloth hangs in folds round the skirt.
  if (dist() < 0.06 && n < 0.3) swell(0.03 * sin(15 * (abs(y) > abs(x) ? x : y) + 2 * noise(x, y, z * 2, 4)) * smooth(0.95, 0.6, z));
  if (n > 0) {
    const f = poly(ax, v, DEADMAN_HOLE);
    // The cowl swells towards the opening and folds over its edge.
    melt(hypot(max(f - 0.12, 0), n - 0.4) - 0.14, 0.14, 0);
    if (v > 0.62 && dist() < 0.05) sink(line(x, v, 0.0, 0.6, 0.02, 1.1, 0.022), 0.05, 0);
    if (f > 0) {
      const p = poly(ax, v, DEADMAN_PLATE);
      raise(p, 0.07, 5);
      if (p < 0.02) {
        const r = hypot(ax - 0.72, v + 0.76);
        raise(max(abs(r - 0.13) - 0.035, p), 0.05, 5);
        sink(r - 0.06, 0.1, 5);
        sink(max(min(abs(r - 0.21) - 0.02, line(ax, v, 0.44, -0.98, 0.62, -0.92, 0.02), line(ax, v, 0.95, -0.6, 0.86, -0.42, 0.02)), p + 0.03), 0.06, 5);
      }
    }
    if (n > 0.02) carve(max(f, 0.06 - n), 0.04, 0);
    if (f < 0.1) {
      // Mask: a sloped forehead that breaks over the brow, a ridged nose, a long chin.
      add(smax(max(n - 0.45 + 0.3 * ax + 0.26 * max(0, v - 0.1), -0.1 - n), f + 0.035, 0.05), 1);
      melt(limb(ax, v, n, 0.04, 0.14, 0.46, 0.55, 0.45, 0.3, 0.065, 0.065), 0.06, 1);
      melt(limb(x, v, n, 0, 0.1, 0.44, 0, -0.1, 0.5, 0.06, 0.07), 0.05, 1);
      const p = (ax - 0.32) * 0.9 + (v - 0.14) * 0.43, q = (v - 0.14) * 0.9 - (ax - 0.32) * 0.43;
      sink(disc(p, q, 0.2, 0.1), 0.05, 2, 0.02);
      raise(min(line(ax, v, 0.27, -0.16, 0.56, -0.01, 0.042), line(ax, v, 0.29, -0.28, 0.5, -0.24, 0.036)), 0.04, 3);
      raise(line(ax, v, 0, -0.36, 0.13, -0.18, 0.052), 0.05, 4);
      if (dist() < 0.05) sink(line(ax, v, 0.36, -0.4, 0.12, -0.82, 0.022), 0.03, 1);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c181c' } });

// --- Hot Keys Project: Raiden ---------------------------------------------------------------------------
// The helmet of a battle robot, cut in flat planes: a jewel on the crown, a bent brow over a glowing
// visor, a keeled face plate and a fin at each back corner.

const RAIDEN_CROWN = [-0.2, 1.02, 0.36, 0.98, 0.74, 0.7, 0.82, 0.3, 0.5, 0.2, -0.2, 0.2];
const RAIDEN_GEM = [-0.02, 0.2, 0, 0.2, 0.42, 0.6, 0.08, 1.0, -0.02, 1.0];
const RAIDEN_BAND = [-0.2, 0.26, 0, 0.26, 0.44, 0.56, 0.86, 0.68, 0.95, 0.36, 0.84, 0.34, 0, 0.04, -0.2, 0.04];
const RAIDEN_VISOR = [-0.2, 0.1, 0, 0.1, 0.84, 0.44, 0.9, 0.1, 0, -0.3, -0.2, -0.3];
const RAIDEN_FACE = [-0.2, -0.24, 0, -0.24, 0.78, 0.1, 0.84, -0.04, 0.56, -0.46, 0.2, -0.7, -0.2, -0.7];

model('c9dd2136', 'Hot Keys Project', 'Raiden', 'body gem band visor fin knob tab', { band: 'body', fin: 'gem', knob: 'fin', tab: 'knob' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.06, 1.1, 0.2, 0.06), 0);
  if (n < 0) {
    if (y < -0.8) sink(line(ax, z, 0.36, 0.3, 0.6, 0.38, 0.04), 0.07, 0);
    if (x > 0.8) sink(min(line(y, z, -0.5, 0.36, -0.2, 0.44, 0.04), line(y, z, 0.1, 0.5, 0.5, 0.5, 0.02)), 0.07, 0);
  }
  if (n > -0.4) {
    add(slab(poly(ax, v, RAIDEN_CROWN), n, 0, 0.78 - 0.46 * ax - 0.3 * max(0, v - 0.6), 0.03), 0);
    // Fins: three-sided spikes standing up behind the brow.
    const h = clamp((v - 0.4) / 0.54), t = 0.24 * (1 - h);
    add(max(abs(ax - 0.9 - 0.05 * h) * 0.75 + abs(n - 0.24 - 0.16 * h) * 0.5 - t * 0.75, 0.32 - v, v - 0.96), 4);
  }
  if (n > 0) {
    add(slab(poly(ax, v, RAIDEN_FACE), n, 0, 0.66 - 0.44 * ax - 0.22 * max(0, -0.3 - v), 0.03), 0);
    add(slab(poly(ax, v, RAIDEN_VISOR), n, 0, 0.58 - 0.36 * ax, 0.02), 3);
    add(slab(poly(ax, v, RAIDEN_BAND), n, 0, 0.82 - 0.46 * ax, 0.03), 2);
    add(max(poly(ax, v, RAIDEN_GEM), 0.2 - n, (n - 1.02 + 0.66 * ax + 0.5 * abs(v - 0.52)) * 0.75), 1);
    // Collar: two more planes below the chin, blocks and a stud on each shoulder.
    add(slab(poly(ax, v, [-0.2, -0.56, 0.3, -0.56, 0.52, -0.98, -0.2, -0.98]), n, 0, 0.42 - 0.3 * ax, 0.03), 0);
    if (v < -0.7) sink(line(ax, v, 0, -0.84, 0.13, -0.82, 0.024), 0.06, 0);
    add(slab(line(ax, v, 0.92, 0.0, 0.6, -0.36, 0.085), n, 0, 0.44 - 0.1 * ax, 0.03), 0);
    add(slab(poly(ax, v, [0.5, -0.62, 0.68, -0.5, 0.96, -0.42, 0.96, -0.98, 0.6, -0.98]), n, -0.2, 0.32, 0.03), 0);
    add(box(ax - 0.6, v + 0.44, n - 0.36, 0.11, 0.09, 0.14, 0.02), 5);
    add(box(x, v + 0.6, n - 0.52, 0.13, 0.065, 0.16, 0.02), 6);
  }
  return dist();
}, { step: 0.65 });

// --- Hot Keys Project: Skull Bones ------------------------------------------------------------------------
// The pirate flag on a plain key: a skull in profile with a knotted headscarf over crossed bones.

const SKULLBONES_FACE = [0.0, 0.5, 0.36, 0.5, 0.4, 0.4, 0.44, 0.22, 0.38, 0.19, 0.42, 0.1, 0.41, -0.02, 0.32, -0.08, 0.14, -0.04, 0.04, 0.1];

model('526ac620', 'Hot Keys Project', 'Skull Bones', 'body skull scarf hole top', { scarf: 'skull', hole: 'body', top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.02, 1.08), 0);
  if (z > 0.8 && dist() < 0.3) {
    const w = (y - 0.01) / 0.88;
    paint(max(rect(x, y - 0.04, 0.66, 0.66, 0.1), 0.95 - z), 4);
    // Skull, facing right.
    raise(min(disc(x - 0.04, w - 0.38, 0.35, 0.29), poly(x, w, SKULLBONES_FACE) - 0.02), 0.1, 1, 0.06);
    raise(smax(disc(x - 0.0, w - 0.4, 0.37, 0.31), (x - 0.03 - 0.5 * (w - 0.18)) * 0.89, 0.02), 0.13, 2, 0.1);
    raise(min(line(x, w, -0.32, 0.46, -0.4, 0.3, 0.06), line(x, w, -0.4, 0.3, -0.36, 0.16, 0.05)), 0.12, 2, 0.05);
    raise(disc(x + 0.13, w - 0.14, 0.12, 0.13), 0.16, 2, 0.12);
    if (x < 0.25 && w > 0.05) sink(min(line(x, w, -0.08, 0.3, -0.26, 0.46, 0.018), line(x, w, 0.02, 0.32, 0.02, 0.62, 0.018)), 0.035, 2);
    sink(disc(x - 0.24, w - 0.35, 0.068, 0.095), 0.12, 3, 0.02);
    sink(min(disc(x - 0.37, w - 0.27, 0.032, 0.05), line(x, w, 0.14, 0.09, 0.44, 0.09, 0.022)), 0.12, 3, 0.02);
    for (const t of [0.23, 0.33]) sink(line(x, w, t, 0.03, t, 0.15, 0.015), 0.1, 3, 0.02);
    // Bones: the one from the left lies on top, the other shows on either side of it.
    const a = min(line(x, w, -0.4, -0.13, 0.42, -0.48, 0.062), disc(x + 0.43, w + 0.06, 0.085), disc(x + 0.49, w + 0.17, 0.085), disc(x - 0.44, w + 0.55, 0.085), disc(x - 0.5, w + 0.44, 0.085));
    const b = min(line(x, w, 0.14, -0.22, 0.4, -0.12, 0.06), disc(x - 0.42, w + 0.05, 0.08), disc(x - 0.48, w + 0.15, 0.08), line(x, w, -0.16, -0.38, -0.4, -0.47, 0.06), disc(x + 0.42, w + 0.55, 0.08), disc(x + 0.48, w + 0.45, 0.08));
    raise(b, 0.09, 1, 0.06);
    raise(a, 0.12, 1, 0.06);
  }
  return dist();
}, { step: 0.5 });

// --- Level caps: Old Boy ------------------------------------------------------------------------------------
// A demon mask laid over a plain key: short horns, a forehead knotted into two great brows, eyes shut
// tight, a hooked nose, a lopsided leer with a tusk at each corner and a jutting chin.

const OLDBOY_BROW = [0.1, 0.42, 0.36, 0.4, 0.7, 0.42, 0.74, 0.62, 0.62, 0.84, 0.4, 0.82, 0.2, 0.66];
const OLDBOY_LID = [0.12, 0.26, 0.4, 0.27, 0.72, 0.3, 0.72, 0.08, 0.6, -0.08, 0.42, -0.08, 0.24, 0.06];
const OLDBOY_MOUTH = [-0.2, -0.2, 0.16, -0.16, 0.34, -0.26, 0.34, -0.36, 0.2, -0.62, 0.06, -0.76, -0.2, -0.76];
const OLDBOY_MASK = [-0.2, 0.92, 0.4, 0.92, 0.68, 0.82, 0.76, 0.42, 0.76, -0.08, 0.7, -0.48, 0.5, -0.82, 0.2, -1.03, -0.2, -1.03];

model('84e9a092', 'Level caps', 'Old Boy', 'body face brow nose jewel mouth tusk chin horn crown', { face: 'body', brow: 'face', nose: 'face', jewel: 'face', mouth: 'face', tusk: 'face', chin: 'face', horn: 'face', crown: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.08, 1.06, 0.16, 0.08), 0);
  if (n > -0.4) {
    add(egg(x, v - 0.98, n - 0.16, 0.26, 0.16, 0.24), 9);
    add(slab(poly(ax, v, OLDBOY_MASK), n, -0.3, 0.4 - 0.26 * ax * ax, 0.14), 1);
    melt(tube(ax, v, n, [0.46, 0.74, 0.34, 0.13, 0.58, 0.96, 0.42, 0.09, 0.62, 1.12, 0.46, 0.03]), 0.04, 8);
  }
  if (n > 0) {
    // Brows: a big pad above and a roll below on each side, drawn together over the nose.
    raise(poly(ax, v, OLDBOY_BROW) - 0.02, 0.2, 2, 0.2);
    raise(poly(ax, v, OLDBOY_LID) - 0.01, 0.16, 2, 0.16);
    if (dist() < 0.06) sink(line(ax, v, 0.1, 0.33, 0.76, 0.35, 0.02), 0.1, 2);
    add(tube(x, v, n, [0, 0.92, 0.42, 0.085, 0, 0.8, 0.44, 0.075, 0, 0.64, 0.44, 0.025]), 4);
    add(ball(x, v - 0.4, n - 0.44, 0.07), 4);
    // Nose: narrow at the top, wide wings, a tip that hangs over the lip.
    add(limb(x, v, n, 0, 0.26, 0.46, 0, -0.06, 0.62, 0.06, 0.13), 3);
    melt(tube(ax, v, n, [0, 0.0, 0.56, 0.12, 0.2, -0.04, 0.52, 0.1, 0.32, -0.13, 0.47, 0.055]), 0.05, 3);
    // Cheeks, the leer below the moustache, tusks and a chin with two stumps of teeth.
    melt(egg(ax - 0.56, v + 0.3, n - 0.3, 0.16, 0.24, 0.13), 0.08, 1);
    raise(poly(ax, v, OLDBOY_MOUTH) - 0.02, 0.17, 5, 0.18);
    if (dist() < 0.06) sink(min(line(ax, v + 0.56 - 0.5 * x * x, 0, 0, 0.36, 0, 0.024), line(x, v, 0, -0.24, 0, -0.48, 0.018)), 0.07, 5);
    add(tube(ax, v, n, [0.48, -0.6, 0.36, 0.11, 0.48, -0.48, 0.42, 0.075, 0.47, -0.3, 0.46, 0.03]), 6);
    add(egg(x, v + 0.88, n - 0.34, 0.25, 0.16, 0.19), 7);
    add(limb(ax, v, n, 0.12, -0.8, 0.42, 0.13, -0.7, 0.44, 0.07, 0.035), 7);
  }
  return dist();
}, { step: 0.65 });

// --- Level caps: Sailor Doom ----------------------------------------------------------------------------
// A schoolgirl hero in a square block of hair: a parted fringe, a tiara with a little skull on it, a long ridged nose
// and a ruffled collar under a wide chin.

const DOOM_FACE = [0, 0.66, 0.5, 0.6, 0.73, 0.2, 0.76, -0.16, 0.7, -0.46, 0.52, -0.66, 0, -0.84];
const DOOM_LOCK = [0.05, 0.8, 0.4, 0.13, 0.26, 0.88, 0.42, 0.19, 0.56, 0.74, 0.46, 0.2, 0.7, 0.46, 0.46, 0.16, 0.7, 0.2, 0.46, 0.06];
const DOOM_LOCK2 = [0.08, 0.72, 0.52, 0.09, 0.3, 0.74, 0.56, 0.12, 0.5, 0.56, 0.56, 0.11, 0.55, 0.36, 0.54, 0.04];
const DOOM_CURL = [0.9, 0.3, 0.12, 0.14, 0.95, -0.2, 0.2, 0.17, 0.92, -0.62, 0.28, 0.22, 0.7, -0.92, 0.32, 0.19, 0.36, -1.02, 0.34, 0.16, 0, -1.06, 0.34, 0.13];
const DOOM_COLLAR = [0, -0.7, 0.5, -0.6, 0.58, -0.78, 0.44, -0.9, 0.34, -0.83, 0.2, -0.98, 0.1, -0.88, 0, -0.96];

model('f6c984df', 'Level caps', 'Sailor Doom', 'body face rim eye pupil shine chain gem hole collar', { rim: 'face', chain: 'body', gem: 'chain', collar: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.14, 1.2, 0.3, 0.16), 0);
  if (n < -0.3) return dist();
  // Heavy curls down the sides and round under the chin.
  const c = tube(ax, v, n, DOOM_CURL);
  if (c < 0.3) add((c - 0.09 * abs(sin(5 * atan2(ax, -v - 0.1) + 4 * n)) + 0.045) * 0.9, 0);
  // Face: two planes that meet in a ridge from the brow to the tip of the nose, then fall back to the chin.
  const f = poly(ax, v, DOOM_FACE);
  if (f < 0.4) {
    const ridge = smin(0.6 + 0.3 * (0.42 - v), 0.88 + (v + 0.5) * 0.9, 0.1);
    add(smax(f, n - ridge + 0.26 * ax + 0.12 * ax * ax, 0.1) * 0.85, 1);
    melt(egg(x, v + 0.47, n - 0.8, 0.12, 0.13, 0.11), 0.12, 1);
  }
  add(egg(ax - 0.84, v + 0.12, n - 0.34, 0.12, 0.21, 0.13), 1);
  carve(egg(ax - 0.88, v + 0.1, n - 0.48, 0.06, 0.12, 0.07), 0.03, 1);
  if (n > 0) {
    const e = disc(ax - 0.35, v + 0.07, 0.2, 0.205);
    if (e < 0.2) {
      raise(e, 0.014, 2);
      if (material() === 2) paint(disc(ax - 0.35, v + 0.08, 0.17, 0.172), 3);
      if (material() === 3) {
        paint(disc(ax - 0.345, v + 0.075, 0.095, 0.105), 4);
        const p = x < 0 ? x + 0.35 : x - 0.35;
        paint(min(disc(p + 0.045, v + 0.01, 0.055), disc(p - 0.055, v + 0.15, 0.034)), 5);
      }
    }
    if (v < -0.5) add(smax(poly(ax, v, DOOM_COLLAR), abs(n - 0.46 - 0.03 * sin(ax * 22)) - 0.1, 0.05), 9);
    // Tiara, and the skull that hangs in the middle of it.
    if (v > 0.1 && ax < 0.8) {
      raise(min(line(ax, v, 0, 0.32, 0.36, 0.46, 0.035), line(ax, v, 0.36, 0.46, 0.64, 0.5, 0.035)), 0.045, 6);
      add(smin(egg(x, v - 0.34, n - 0.68, 0.11, 0.1, 0.08), egg(x, v - 0.24, n - 0.68, 0.06, 0.06, 0.06), 0.03), 7);
      if (material() === 7) paint(disc(ax - 0.045, v - 0.33, 0.03, 0.035), 8);
    }
    if (v > -0.1) melt(tube(ax, v, n, DOOM_LOCK2), 0.02, 0);
  }
  if (v > -0.3) add(tube(ax, v, n, DOOM_LOCK), 0);
  return dist();
}, { step: 0.7, defaults: { pupil: '#17151a', shine: '#f6f4f0', hole: '#17151a', eye: '#f1efec' } });

// --- Level caps: Joypie -------------------------------------------------------------------------------------
// A square baby: a huge smooth forehead with one curl on top, and low down a tiny face with fat cheeks and a kissing mouth.

model('178c62aa', 'Level caps', 'Joypie', 'body tuft brow wisp eye shine nose lip mouth', { tuft: 'body', brow: 'body', wisp: 'body', nose: 'body', lip: 'body', mouth: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.16, 1.24, 0.42, 0.2), 0);
  // Ears low on the sides, a wisp of hair above each.
  add(egg(ax - 1.0, v + 0.36, n - 0.16, 0.15, 0.23, 0.18), 0);
  carve(egg(ax - 1.06, v + 0.34, n - 0.33, 0.075, 0.13, 0.1), 0.03, 0);
  const w = egg(ax - 0.98, v - 0.08, n - 0.2, 0.17, 0.14, 0.2);
  add(w < 0.1 ? w - 0.025 * sin((v - 0.4 * n) * 40) : w, 3);
  if (n > 0) {
    melt(egg(x, v - 0.28, n - 0.2, 0.82, 0.6, 0.4), 0.14, 0);
    // Cheeks and chin make a wavy lower edge; the middle of the face lies in between.
    melt(egg(ax - 0.58, v + 0.64, n - 0.42, 0.34, 0.32, 0.3), 0.08, 0);
    melt(egg(x, v + 0.78, n - 0.44, 0.24, 0.24, 0.26), 0.07, 0);
    carve(egg(ax - 0.39, v + 0.24, n - 0.76, 0.24, 0.2, 0.16), 0.08, 0);
    add(egg(ax - 0.39, v + 0.26, n - 0.56, 0.185, 0.195, 0.15), 4);
    if (material() === 4) { const p = x < 0 ? x + 0.36 : x - 0.42; paint(disc(p, v + 0.18, 0.075, 0.06), 5); }
    melt(egg(x, v + 0.36, n - 0.58, 0.15, 0.2, 0.16), 0.12, 0);
    add(smin(egg(x, v + 0.44, n - 0.74, 0.1, 0.075, 0.09), egg(ax - 0.08, v + 0.47, n - 0.7, 0.055, 0.05, 0.06), 0.04), 6);
    // Lips pushed forward.
    melt(egg(x, v + 0.68, n - 0.62, 0.2, 0.15, 0.14), 0.06, 0);
    add(smin(egg(ax - 0.06, v + 0.62, n - 0.74, 0.12, 0.055, 0.08), egg(x, v + 0.735, n - 0.73, 0.13, 0.055, 0.08), 0.02), 7);
    carve(egg(x, v + 0.675, n - 0.84, 0.07, 0.03, 0.08), 0.02, 8);
    add(egg((ax - 0.43) * 0.96 + (v - 0.22) * 0.26, (v - 0.22) * 0.96 - (ax - 0.43) * 0.26, n - 0.52, 0.14, 0.08, 0.1), 2);
  }
  // The curl: a pointed leaf combed into strands.
  const t = v - 0.72, c = egg(x + 0.08 * t, t, n - 0.34, 0.22 * (1.05 - 0.3 * abs(t)), 0.4, 0.22);
  add(c < 0.1 ? (c + 0.035 * abs(sin((x + 0.25 * t * t) * 26))) * 0.8 : c * 0.8, 1);
  return dist();
}, { step: 0.7, defaults: { eye: '#1d1c20', shine: '#f4f2ee' } });

// --- Level caps: Rabbot ---------------------------------------------------------------------------------------
// A robot rabbit lying on a plain key: a square head with goggles in a visor, a soft muzzle with buck teeth, one ear up and
// one folded over, a slotted jaw, and two fingertips holding on at each side.

const RABBOT_C = cos(0.42), RABBOT_S = sin(0.42);

model('e3697cc9', 'Level caps', 'Rabbot', 'body head visor ring lens muzzle tooth nose paw ear slot', { head: 'body', visor: 'head', ring: 'visor', muzzle: 'head', tooth: 'muzzle', paw: 'body', ear: 'body', slot: 'head', nose: 'slot' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.86, v = y * RABBOT_C + Z * RABBOT_S, n = Z * RABBOT_C - y * RABBOT_S;
  begin();
  add(cap(x, y, z, 0.8, 0.02, 0, 0.84), 0);
  if (n < -0.4) return dist();
  // Fingertips.
  add(limb(ax, v, n, 0.6, -0.16, 0.12, 0.9, -0.2, 0.3, 0.17, 0.12), 8);
  add(limb(ax, v, n, 0.56, -0.5, 0.1, 0.82, -0.56, 0.26, 0.16, 0.12), 8);
  add(box(x, v - 0.06, n - 0.08, 0.72, 0.74, 0.26, 0.14), 1);
  melt(egg(x, v + 0.24, n - 0.16, 0.66, 0.5, 0.3), 0.1, 1);
  // One ear stands, the other lies over the corner with its hollow showing.
  add(limb(x, v, n, -0.42, 0.7, 0.2, -0.36, 0.92, 0.62, 0.17, 0.07), 9);
  const p = (x - 0.76) * 0.72 - (v - 0.62) * 0.69, q = (v - 0.62) * 0.72 + (x - 0.76) * 0.69;
  add(egg(p, q, n - 0.38, 0.44, 0.23 - 0.1 * p, 0.15) * 0.85, 9);
  carve(egg(p - 0.06, q, n - 0.55, 0.27, 0.11, 0.12), 0.04, 9);
  if (n > 0) {
    // Padded brow, then the visor: a sunk panel in a raised frame.
    melt(egg(every(x + 0.06, 5, 0.22), v - 0.66, n - 0.32, 0.12, 0.1, 0.12), 0.04, 1);
    const f = rect(x, v - 0.27, 0.62, 0.29, 0.08);
    add(smax(abs(f) - 0.045, abs(n - 0.34) - 0.09, 0.03), 2);
    if (f < 0) add(max(f, abs(n - 0.28) - 0.09), 2);
    const e = hypot(ax - 0.31, v - 0.25);
    add(hypot(e - 0.2, n - 0.42) - 0.055, 3);
    add(max(e - 0.2, abs(n - 0.36) - 0.06 + 0.4 * e * e), 4);
    // Muzzle: two puffs swept up at the ends, a nose above and buck teeth below.
    melt(limb(x, v, n, 0, 0.42, 0.3, 0, 0.02, 0.44, 0.07, 0.11), 0.05, 5);
    melt(tube(ax, v, n, [0.08, -0.12, 0.5, 0.15, 0.26, -0.13, 0.44, 0.14, 0.46, -0.03, 0.34, 0.08]), 0.04, 5);
    add(box(ax - 0.062, v + 0.35, n - 0.5, 0.055, 0.12, 0.07, 0.03), 6);
    carve(tube(ax, v, n, [0, -0.06, 0.68, 0.03, 0, -0.18, 0.66, 0.03, 0.14, -0.27, 0.6, 0.03]), 0.03, 5);
    add(egg(x, v + 0.01, n - 0.6, 0.09, 0.06, 0.06), 7);
    // Cheeks and jaw, with slots along the bottom.
    melt(egg(ax - 0.36, v + 0.36, n - 0.36, 0.2, 0.13, 0.13), 0.04, 1);
    carve(box(ax - 0.2, v + 0.3, n - 0.5, 0.07, 0.05, 0.08, 0.02), 0.03, 10);
    if (v < -0.4) {
      add(box(x, v + 0.6, n - 0.2, 0.62, 0.1, 0.2, 0.05), 1);
      carve(box(every(x, 4, 0.28), v + 0.62, n - 0.42, 0.06, 0.05, 0.08, 0.01), 0.01, 10);
    }
  }
  return dist();
}, { step: 0.75, defaults: { lens: '#2a2a30' } });

// --- Level caps: ApeDHD ------------------------------------------------------------------------------------------
// An ape that cannot stop screaming: slit eyes on top of a creased snout, a row of teeth with fangs, a fat tongue that fills
// the whole mouth, and a lower jaw full of folds.

const APE_CHEEK = [0.74, 0.14, 0.36, 0.1, 0.92, -0.06, 0.22, 0.08, 0.96, -0.36, 0.18, 0.08, 0.86, -0.66, 0.24, 0.12];

model('66a032ec', 'Level caps', 'ApeDHD', 'body face eye slit tooth tongue maw jaw fang', { slit: 'eye', tooth: 'face', maw: 'body', jaw: 'face', fang: 'tooth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.1, 1.16, 0.06, 0.1), 0);
  if (dist() < 0.05) swell(0.03 * noise(x * 7, y * 7, z * 7, 5));
  if (n < -0.25) return dist();
  // Upper half of the head: heavy lids, a short wide snout, a lip that hangs like an apron.
  if (v > -0.3) {
    let d = egg(x, v - 0.5, n - 0.14, 0.84, 0.42, 0.42);
    d = smin(d, egg(ax - 0.4, v - 0.62, n - 0.34, 0.3, 0.22, 0.2), 0.08);
    d = smin(d, egg(ax - 0.66, v - 0.3, n - 0.18, 0.27, 0.34, 0.26), 0.06);
    d = smin(d, egg(x, v - 0.3, n - 0.42, 0.5, 0.22, 0.32), 0.1);
    d = smin(d, egg(ax - 0.17, v - 0.24, n - 0.64, 0.21, 0.11, 0.13), 0.05);
    d = smin(d, tube(ax, v, n, [0, 0.17, 0.72, 0.065, 0.22, 0.11, 0.7, 0.075, 0.42, 0.15, 0.62, 0.07, 0.62, 0.05, 0.52, 0.09, 0.8, -0.04, 0.36, 0.08]), 0.04);
    if (d < 0.08) d += 0.05 * abs(sin(v * 13 + 7 * noise(x * 2.6, v * 2.6, n * 2, 11) + 3 * ax)) * smooth(0.06, 0.2, abs(v - 0.4) + 0.4 * ax);
    add(d * 0.85, 1);
    carve(egg((ax - 0.09) * 0.9 + (v - 0.4) * 0.4, (v - 0.4) * 0.9 - (ax - 0.09) * 0.4, n - 0.76, 0.05, 0.08, 0.12), 0.04, 6);
    // Eyes: short slots in a raised rim, steep and close to the nose at their lower ends.
    const e = line(ax, v, 0.33, 0.54, 0.44, 0.74, 0);
    add(smax(e - 0.1, abs(n - 0.5 + 0.35 * (v - 0.6)) - 0.09, 0.05), 2);
    if (material() === 2) paint(e - 0.045, 3);
  }
  if (v < 0.3) {
    // The mouth: dark at the back, filled from side to side by the tongue, which swells out between the jaws in lobes.
    add(egg(x, v + 0.2, n - 0.08, 0.86, 0.44, 0.24), 6);
    let t = egg(x, v + 0.14, n - 0.3, 0.8, 0.26, 0.36);
    t = smin(t, egg(x + 0.28, v + 0.37, n - 0.4, 0.42, 0.23, 0.32), 0.05);
    t = smin(t, egg(x - 0.32, v + 0.4, n - 0.4, 0.42, 0.24, 0.32), 0.05);
    if (t < 0.08) t += 0.035 * abs(sin(x * 9 + 6 * noise(x * 3, v * 3, n * 3, 4))) + 0.05 * noise(x * 8, v * 8, n * 8, 8) - 0.02;
    add(t * 0.85, 5);
    // Lower jaw.
    let j = egg(x, v + 0.88, n - 0.16, 0.86, 0.26, 0.36);
    j = smin(j, tube(ax, v, n, [0, -0.78, 0.5, 0.12, 0.36, -0.76, 0.46, 0.12, 0.7, -0.66, 0.34, 0.12]), 0.06);
    j = smin(j, tube(ax, v, n, APE_CHEEK), 0.05);
    if (j < 0.08) j += 0.06 * abs(sin(x * 9 + 6 * noise(x * 2, v * 3, n * 2, 21) + 4 * v)) * smooth(0.0, 0.25, abs(v + 0.55));
    add(j * 0.85, 7);
    // Teeth: small worn ones in the middle, a fang each side, a pair standing up from below.
    const w = every(x, 6, 0.13), u = 0.025 * sin(x * 30);
    if (ax < 0.45) add(box(w, v - 0.03 + u, n - 0.7 + 0.3 * x * x, 0.055, 0.085, 0.07, 0.03), 4);
    add(limb(ax, v, n, 0.5, 0.08, 0.62, 0.45, -0.22, 0.76, 0.1, 0.03), 4);
    add(limb(ax, v, n, 0.72, 0.0, 0.46, 0.73, -0.18, 0.52, 0.08, 0.03), 4);
    add(tube(ax, v, n, [0.7, -0.74, 0.42, 0.11, 0.6, -0.58, 0.6, 0.1, 0.56, -0.44, 0.68, 0.04]), 8);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#c8202a' } });

// --- Noob Studio: Psychan ------------------------------------------------------------------------------------------
// A boy in a duck suit, dozing: his round head bulges out of the hood, the duck's bill stands up over his brow with its
// startled eyes behind, and his two bare arms hang on to the sides.

const PSYCHAN_BROW = [0.14, 0.2, 0.3, -0.02, 0.58, 0.02];
const PSYCHAN_FINGERS = [[-0.1, 0.13], [-0.035, 0.17], [0.03, 0.16], [0.09, 0.11]];

model('c30890a0', 'Noob Studio', 'Psychan', 'body face brow lip bill eye pupil tuft arm', { arm: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.16, 1.02, 0.4, 0.2), 0);
  // The hood opening is a thick soft lip round the head.
  if (n > -0.1) melt(hypot(disc(x, v + 0.24, 0.72, 0.64), (n - 0.36) * 0.8) - 0.1, 0.16, 0);
  if (z > 0.8) {
    const r = disc(ax - 0.42, y - 0.56, 0.22, 0.21);
    raise(r, 0.03, 5);
    if (material() === 5) paint(disc(ax - 0.39, y - 0.58, 0.085, 0.09), 6);
    raise(min(line(ax, y, 0, 0.6, 0.0, 0.78, 0.04), line(ax, y, 0, 0.64, 0.13, 0.74, 0.035)), 0.035, 7);
    // Bill: a visor bent round the forehead, highest in the middle.
    const w = y - 0.2 + 0.5 * x * x - 0.16 * (z - 1.1);
    add(smax(smax(ax - 0.56 + 0.3 * (z - 1.05), z - 1.56 + 0.34 * ax, 0.14), abs(w) - 0.075, 0.07) * 0.82, 4);
  }
  if (n > 0) {
    add(egg(x, v + 0.24, n - 0.36, 0.71, 0.64, 0.48), 1);
    if (material() === 1 && dist() < 0.2) {
      raise(min(line(ax, v, PSYCHAN_BROW[0], PSYCHAN_BROW[1], PSYCHAN_BROW[2], PSYCHAN_BROW[3], 0.065), line(ax, v, PSYCHAN_BROW[2], PSYCHAN_BROW[3], PSYCHAN_BROW[4], PSYCHAN_BROW[5], 0.065)), 0.035, 2);
      raise(rect(ax - 0.36, v + 0.24, 0.24, 0.062 + 0.01 * sin(x * 48), 0.03), 0.03, 2);
      raise(disc(x, v + 0.61, 0.125, 0.18), 0.012, 1);
      sink(disc(x, v + 0.61, 0.1, 0.155), 0.02, 3);
    }
  }
  // Arms with a small open hand each.
  if (ax > 0.6) {
    add(limb(ax, y, z, 1.0, -0.82, 0.1, 0.96, -0.44, 0.62, 0.135, 0.075), 8);
    melt(egg(ax - 0.95, y + 0.38, z - 0.7, 0.08, 0.11, 0.11), 0.04, 8);
    for (const [a, h] of PSYCHAN_FINGERS) add(limb(ax, y, z, 0.95, -0.38 + a * 0.7, 0.74, 0.92, -0.33 + a, 0.76 + h, 0.034, 0.026), 8);
  }
  return dist();
}, { step: 0.7, defaults: { brow: '#1d1c20', pupil: '#1d1c20', tuft: '#1d1c20', lip: '#d8202c', eye: '#f4f2ee' } });

// --- Noob Studio: Dora ------------------------------------------------------------------------------------------------
// The robot cat dressed up as another cat: a fleecy hood with its own ears and shut eyes, his round face with whiskers in
// the opening, fists at the lower corners and a bell between them.

model('6d1a295', 'Noob Studio', 'Dora', 'body ear crown face eye ink nose lip arm fist bell belly mark dot', { ear: 'body', belly: 'body', arm: 'crown', dot: 'mark' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.3, 1.36, 0.46, 0.26), hypot(x * 0.8, (v + 0.02) * 0.86, (n + 0.2) * 0.9) - 1.0, 0.2), 0);
  if (y < -0.6) paint(disc(x, z - 0.2, 0.44, 0.26), 11);
  // Broad round-tipped ears on the corners, most of their front in another color.
  if (v > 0.2) {
    const p = (ax - 0.72) * 0.86 - (v - 0.76) * 0.5, q = (v - 0.76) * 0.86 + (ax - 0.72) * 0.5, e = smax(abs(p) * 0.84 + q * 0.54 - 0.2, -q - 0.16, 0.16);
    melt(smax(e, abs(n - 0.2) - 0.18, 0.12), 0.08, 0);
    paint(max(e + 0.05, 0.2 - n), 1);
  }
  if (n > 0) {
    // The rolled edge of the hood.
    melt(hypot(disc(x, v + 0.09, 0.83, 0.64), n - 0.42) - 0.11, 0.14, 0);
    if (dist() < 0.05 && material() === 0) swell(0.03 * (noise(x * 9, v * 9, n * 9, 6) - 0.5));
    add(egg(x, v + 0.09, n - 0.4, 0.8, 0.615, 0.28), 3);
    if (material() === 3) paint(-disc(x, v + 0.27, 0.84, 0.55), 2);
    if (dist() < 0.2) {
      const p = disc(ax - 0.2, v - 0.16, 0.2, 0.24);
      raise(p, 0.035, 4);
      if (material() === 4) paint(disc(ax - 0.15, v - 0.13, 0.065, 0.125), 5);
      raise(min(line(ax, v, 0.48, -0.05, 0.7, -0.01, 0.045), line(ax, v, 0.48, -0.2, 0.7, -0.21, 0.045), line(ax, v, 0.46, -0.35, 0.65, -0.42, 0.045)), 0.03, 5);
      raise(disc(x, v + 0.41, 0.13, 0.17), 0.01, 3);
      sink(disc(x, v + 0.41, 0.105, 0.145), 0.025, 7);
    }
    add(ball(x, v + 0.12, n - 0.7, 0.11), 6);
  }
  // The hood's own face, asleep.
  if (n > -0.3) {
    if (v > 0.45) {
      if (material() === 0) paint(min(line(ax, v, 0.14, 0.76, 0.52, 0.84, 0.045), line(ax, v, 0.24, 0.92, 0.42, 0.68, 0.045)), 12);
      raise(rect(x, v - 0.79, 0.065, 0.1, 0.02), 0.035, 13);
    }
  }
  if (v < -0.4) {
    add(ball(ax - 0.82, v + 0.78, n - 0.44, 0.24), 8);
    add(ball(ax - 0.84, v + 0.8, n - 0.6, 0.165), 9);
    add(ball(x, v + 0.87, n - 0.5, 0.155), 10);
    if (material() === 10) { carve(max(abs(v + 0.86) - 0.012, 0.5 - n), 0.02, 10); carve(max(abs(x) - 0.018, v + 0.89, 0.5 - n), 0.02, 10); }
  }
  return dist();
}, { step: 0.75, defaults: { face: '#f1f3f1', eye: '#f1f3f1', ink: '#1d1c20', nose: '#dc2230', lip: '#dc2230', mark: '#2a262c', fist: '#f4f5f6', bell: '#f2c21e', crown: '#3aa6e4' } });

// --- Noob Studio: kitties ---------------------------------------------------------------------------------------------------
// A cat's head as a soft block with a pointed ear on each corner, and the bow that sits on the right one.

const noobKitty = (x, y, z, ax, v, n) => {
  add(smax(wedge(x, y, z, 0.93, 0.32, 1.12, 0.4, 0.3), hypot(x * 0.78, (v + 0.06) * 0.84, (n + 0.24) * 0.9) - 0.985, 0.2), 0);
  if (n > -0.4) melt(egg(x, v + 0.06, n - 0.06, 0.95, 0.82, 0.42), 0.16, 0);
  if (v > 0) melt(limb(ax, v, n, 0.58, 0.46, 0.08, 0.87, 0.95, 0.06, 0.4, 0.06), 0.1, 0);
};
const noobBow = (x, v, n, bow, knot) => {
  const p = (x - 0.62) * 0.87 - (v - 0.74) * 0.5, q = (v - 0.74) * 0.87 + (x - 0.62) * 0.5, ap = abs(p), N = n - 0.4 + 0.3 * p;
  if (hypot(p, q) > 0.8) return;
  const d = smax(smax(ap - 0.43, abs(q) - 0.1 - 0.4 * ap, 0.18), abs(N) - 0.14, 0.12);
  add(d * 0.9, bow);
  carve(limb(ap, q, N, 0.14, 0, 0.16, 0.28, 0.02, 0.17, 0.035, 0.05), 0.05, bow);
  add(egg(p, q, N - 0.06, 0.125, 0.115, 0.13), knot);
};

// --- Noob Studio: Dead Kitty -------------------------------------------------------------------------------------------------
// The kitty with half her face gone: fur, star and whiskers on the left, and on the right a bare skull with a tear of blood.

const DEAD_STAR = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.075 : 0.18, a = (i * PI) / 5 + 0.15; return [r * sin(a), r * cos(a)]; }).flat();

model('61aba1b', 'Noob Studio', 'Dead Kitty', 'body skull bow knot eye pupil star nose whisker tear', { bow: 'body', knot: 'bow', nose: 'eye', whisker: 'nose', tear: 'pupil', star: 'pupil' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  noobKitty(x, y, z, ax, v, n);
  if (n > -0.1 && dist() < 0.3) {
    // The skull: a tall dome that ends in a block of teeth and a cheek.
    if (x > -0.15) {
      const dome = max(disc(x - 0.26, v - 0.1, 0.62, 0.7), 0.03 - x);
      const s = min(smin(dome, disc(x - 0.54, v + 0.56, 0.25, 0.25), 0.04), rect(x - 0.22, v + 0.62, 0.19, 0.2, 0.06));
      sink(s - 0.035, 0.07, 0);
      raise(s, 0.075, 1, 0.1);
      if (material() === 1) {
        carve(egg(x - 0.1, v + 0.16, n - 0.56, 0.09, 0.12, 0.09), 0.04, 1);
        carve(max(disc(x - 0.46, v - 0.12, 0.2, 0.22), 0.4 - n) + 0.17, 0.12, 1);
        const a = x - 0.22, b = v + 0.62;
        if (abs(a) < 0.2 && abs(b) < 0.2) sink(min(abs(every(a, 2, 0.125)) - 0.016, abs(b) - 0.022), 0.05, 1);
        sink(min(line(x, v, 0.64, -0.26, 0.74, -0.44, 0.012), line(x, v, 0.76, -0.3, 0.63, -0.4, 0.012)), 0.03, 1);
        raise(smin(disc(x - 0.5, v + 0.24, 0.075, 0.08), line(x, v, 0.49, -0.14, 0.485, -0.08, 0.012), 0.08), 0.04, 9);
      }
    }
    if (x < 0.02) {
      const e = hypot(x + 0.5, v - 0.28);
      raise(e - 0.165, 0.045, 4);
      raise(e - 0.085, 0.07, 5);
      raise(poly(x + 0.52, v + 0.12, DEAD_STAR), 0.045, 6);
      raise(max(disc(x, v + 0.1, 0.17, 0.14), x + 0.015), 0.06, 7, 0.06);
      raise(min(line(x, v, -1.0, 0.1, -0.78, 0.2, 0.05), line(x, v, -1.02, -0.18, -0.78, -0.06, 0.05), line(x, v, -1.0, -0.46, -0.76, -0.32, 0.05)), 0.045, 8);
    }
  }
  noobBow(x, v, n, 2, 3);
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f2ee', pupil: '#d8242a' } });

// --- Noob Studio: Bad Kitty -----------------------------------------------------------------------------------------------------
// The same kitty in one piece and in a mood: button nose, whiskers and bow are shaped, the rest of her face is painted on.

// Three more, dressed up. Kichita: round eyes, a zip down the forehead with a handle behind it, and her tongue out.
const badDress = {
  kichita(x, y, z) {
    const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    noobKitty(x, y, z, ax, v, n);
    if (v > 0.6) add(tube(ax, v, n, [0, 1.0, 0.0, 0.07, 0.2, 0.98, 0.0, 0.07, 0.26, 0.76, 0.0, 0.07]), 12);
    if (n > -0.1 && dist() < 0.3) {
      raise(disc(ax - 0.44, v - 0.06, 0.2, 0.2), 0.05, 5, 0.05);
      raise(disc(ax - 0.42, v - 0.05, 0.1, 0.1), 0.075, 6);
      raise(rect(x, v - 0.45, 0.075, 0.34, 0.03), 0.045, 7);
      raise(hypot(x, every(v - 0.45, 5, 0.14)) - 0.05, 0.085, 1);
      raise(min(line(ax, v, 0.8, 0.12, 1.0, 0.16, 0.055), line(ax, v, 0.8, -0.1, 1.02, -0.13, 0.055), line(ax, v, 0.77, -0.34, 0.96, -0.44, 0.055)), 0.055, 4);
      melt(egg(ax - 0.16, v + 0.24, n - 0.46, 0.22, 0.13, 0.13), 0.06, 0);
      sink(line(x, v, 0, -0.18, 0, -0.34, 0.015), 0.05, 0, 0.02);
      add(limb(x, v, n, 0.01, -0.4, 0.44, 0.03, -0.62, 0.48, 0.13, 0.12), 8);
      sink(max(abs(x - 0.02) - 0.014, v + 0.42, -0.62 - v), 0.03, 8, 0.02);
    }
    noobBow(x, v, n, 1, 2);
    return dist();
  },
  // The forest spirit: grey, with a leaf on its head, and the kitty looking out between its teeth.
  neighbor(x, y, z) {
    const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    noobKitty(x, y, z, ax, v, n);
    if (v > 0.5) {
      add(limb(x, v, n, -0.2, 0.86, 0.1, -0.2, 1.06, 0.14, 0.04, 0.035), 11);
      add(egg(x + 0.2, v - 0.96, n - 0.16, 0.26, 0.1, 0.12), 11);
    }
    if (n > -0.1 && dist() < 0.3) {
      raise(disc(ax - 0.44, v - 0.5, 0.115, 0.115), 0.05, 5, 0.04);
      raise(disc(ax - 0.42, v - 0.49, 0.05, 0.055), 0.07, 6);
      raise(disc(x, v - 0.54, 0.12, 0.06), 0.06, 12, 0.04);
      const m = rect(x, v + 0.04, 0.58, 0.36, 0.26);
      raise(m, 0.02, 9);
      raise(max(m, 0.17 - v), 0.075, 10, 0.03);
      if (material() === 10) sink(abs(every(x, 7, 0.17)) - 0.012, 0.03, 10, 0.01);
      raise(max(m, v + 0.24), 0.075, 10, 0.03);
      if (material() === 10 && v < 0) sink(abs(every(x, 6, 0.18)) - 0.012, 0.03, 10, 0.01);
      raise(disc(ax - 0.28, v + 0.02, 0.09, 0.115), 0.04, 6, 0.03);
      raise(disc(x, v + 0.09, 0.07, 0.05), 0.045, 3, 0.03);
      raise(disc(x, v + 0.72, 0.36, 0.2), 0.03, 9, 0.03);
      if (material() === 9 && v < -0.5) for (const [a, b] of [[-0.18, -0.66], [0, -0.62], [0.18, -0.66]]) paint(max(abs(hypot(x - a, v - b + 0.05) - 0.06) - 0.018, b - 0.05 - v), 0);
    }
    noobBow(x, v, n, 1, 2);
    return dist();
  },
  // Poison: a grinning ghost with spikes on its head on the left, her own bones on the right.
  poison(x, y, z) {
    const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    noobKitty(x, y, z, ax, v, n);
    if (v > 0.4) for (const [a, b, r] of [[-0.42, 0.98, 0.16], [-0.2, 1.04, 0.16], [0.0, 1.0, 0.14]]) melt(limb(x, v, n, a * 0.9, b - 0.3, 0.14, a, b, 0.1, r, 0.03), 0.04, 0);
    if (n > -0.1 && dist() < 0.3) {
      if (x > -0.2) {
        const s = max(smin(disc(x - 0.3, v - 0.1, 0.62, 0.68), rect(x - 0.36, v + 0.6, 0.36, 0.26, 0.12), 0.1), 0.03 - x);
        raise(s, 0.07, 9, 0.08);
        raise(disc(x - 0.44, v - 0.1, 0.21, 0.24), 0.085, 12, 0.03);
        raise(disc(x - 0.46, v - 0.1, 0.07, 0.09), 0.11, 6, 0.03);
        const t = every(x - 0.37, 4, 0.155);
        raise(rect(t, v + 0.46 - 0.12 * (x - 0.37), 0.066, 0.13, 0.05), 0.12, 10, 0.03);
      }
      if (x < 0.02) {
        raise(poly(x, v, [-0.72, 0.42, -0.2, 0.16, -0.28, 0.0, -0.58, 0.0, -0.72, 0.18]) - 0.02, 0.045, 8, 0.04);
        raise(disc(x + 0.42, v - 0.14, 0.055), 0.07, 5);
        const g = poly(x, v, [-0.84, -0.12, -0.5, -0.32, -0.1, -0.42, -0.1, -0.66, -0.42, -0.68, -0.76, -0.46]) - 0.02;
        raise(g, 0.045, 5, 0.03);
        if (g < 0) sink(min(abs(((x * 0.94 - v * 0.34 + 4) / 0.17) % 1 - 0.5) * 0.17 - 0.013, 9), 0.035, 5, 0.01);
      }
      raise(disc(x + 0.02, v + 0.1, 0.085, 0.1), 0.1, 3, 0.05);
    }
    noobBow(x, v, n, 1, 2);
    return dist();
  },
};

model('1c5209c0', 'Noob Studio', 'Bad Kitty', 'body bow knot nose whisker eye pupil zip tongue face tooth leaf dark', { knot: 'bow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  noobKitty(x, y, z, ax, v, n);
  if (n > -0.1 && dist() < 0.3) {
    raise(disc(x, v + 0.14, 0.14, 0.105), 0.06, 3, 0.07);
    raise(min(line(ax, v, 0.8, 0.08, 1.0, 0.13, 0.045), line(ax, v, 0.8, -0.14, 1.02, -0.17, 0.045), line(ax, v, 0.77, -0.36, 0.96, -0.47, 0.045)), 0.045, 4);
  }
  noobBow(x, v, n, 1, 2);
  return dist();
}, { step: 0.75, defaults: { whisker: '#1d1c20', nose: '#f2b41e', bow: '#d8222e' }, shapes: {
  kichita: { map: badDress.kichita, of: (name) => name === 'Kichita' },
  neighbor: { map: badDress.neighbor, of: (name) => name === 'My Neighbor' },
  poison: { map: badDress.poison, of: (name) => name === 'Poison' },
} });

// --- Noob Studio: Pika-Ino ----------------------------------------------------------------------------------------------------------
// An electric mouse scowling out of a boar's head: rolling eyes, a snout with tusks for a peak, and shaggy fur all round.

/** One ring of tufts round the face: each a spike from radius r0 to r1 that droops towards its tip. */
const pikaTufts = (x, v, n, r0, r1, n0, n1, step, phase, r) => {
  const V = (v + 0.36) / 0.8, a = atan2(x, -V), i = clamp(round(a / step - phase), -ceilPika(2.3 / step + phase), ceilPika(2.3 / step - phase)), b = (i + phase) * step, s = sin(b), c = -cos(b) * 0.8;
  return limb(x, v + 0.36, n, s * r0, c * r0, n0, s * r1, c * r1 - 0.1, n1, r, 0.02) * 0.9;
};
const ceilPika = (t) => floor(t);

model('b4feb41b', 'Noob Studio', 'Pika-Ino', 'body ear eye iris pupil snout nostril tusk face ink shine cheek', { ear: 'body', iris: 'eye', nostril: 'snout', cheek: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.3, 1.14, 0.36, 0.26), 0);
  // Fur on the flanks and along the front, two rows deep.
  add(limb(ax, every(y - 0.05, 5, 0.32), z, 0.82, 0.04, 0.74, 1.03, -0.05, 0.42, 0.15, 0.03), 0);
  add(limb(ax, every(y + 0.1, 5, 0.32), z, 0.88, 0.04, 0.42, 1.08, -0.05, 0.1, 0.15, 0.03), 0);
  if (y < -0.5) add(limb(every(x, 6, 0.3), y, z, 0, -0.84, 0.36, 0, -1.06, 0.08, 0.15, 0.03), 0);
  if (n > -0.5) {
    melt(egg(x, v - 0.46, n - 0.06, 0.8, 0.52, 0.42), 0.1, 0);
    // Ears folded over at the tips.
    add(limb(ax, v, n, 0.7, 0.72, 0.0, 0.9, 0.98, 0.1, 0.15, 0.1), 0);
    add(limb(ax, v, n, 0.9, 1.0, 0.14, 1.06, 0.82, 0.24, 0.1, 0.04), 1);
  }
  if (n > 0) {
    if (v < 0.4) {
      add(pikaTufts(x, v, n, 0.84, 1.06, 0.22, 0.3, 0.3, 0.5, 0.13), 0);
      add(pikaTufts(x, v, n, 0.72, 0.94, 0.4, 0.44, 0.33, 0, 0.12), 0);
    }
    // Boar's eyes, looking out and up.
    add(egg(ax - 0.5, v - 0.52, n - 0.36, 0.25, 0.265, 0.13), 2);
    if (material() === 2) { paint(disc(ax - 0.56, v - 0.56, 0.15, 0.16), 3); paint(disc(ax - 0.59, v - 0.57, 0.072, 0.08), 4); }
    // The mouse's face.
    add(egg(x, v + 0.5, n - 0.37, 0.74, 0.44, 0.33), 8);
    if (material() === 8 && dist() < 0.15) {
      const p = (ax - 0.37) * 0.94 + (v + 0.36) * 0.34, q = (v + 0.36) * 0.94 - (ax - 0.37) * 0.34;
      raise(disc(p, q, 0.17, 0.115), 0.02, 9);
      if (material() === 9) paint(disc(ax - 0.34, v + 0.345, 0.055), 10);
      raise(disc(ax - 0.53, v + 0.6, 0.14, 0.15), 0.02, 11);
      raise(smax(disc(x, v + 0.5, 0.1, 0.08), v + 0.45, 0.04), 0.04, 9);
      sink(line(ax, v, 0, -0.68, 0.15, -0.73, 0.022), 0.04, 8);
    }
    // Snout, broad at the bottom, with a tusk at each side.
    if (v > -0.4) {
      melt(egg(x, v - 0.18, n - 0.42, 0.32, 0.3, 0.26), 0.08, 0);
      const t = smax((hypot(x, 0.12) - 0.05) * 0.84 + (v - 0.42) * 0.54, -(v + 0.07), 0.2);
      add(smax(t - 0.06, abs(n - 0.62 + 0.1 * v) - 0.18, 0.08), 5);
      if (material() === 5) carve(limb(ax, v, n, 0.065, 0.2, 0.82, 0.145, 0.05, 0.82, 0.035, 0.065), 0.02, 6);
      add(tube(ax, v, n, [0.34, -0.08, 0.6, 0.07, 0.43, -0.09, 0.66, 0.085, 0.48, 0.0, 0.69, 0.065, 0.47, 0.14, 0.68, 0.025]), 7);
    }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f2ee', pupil: '#17151a', tusk: '#f4f2ee', ink: '#17151a', shine: '#f6f4f0', face: '#fcd424' } });

// --- SodieCaps: Chainsawjams ----------------------------------------------------------------------------------------------------------
// A small dog in a bear hoodie with a saw blade down the middle of its forehead; the drawstring hangs out under the chin.

model('533323', 'SodieCaps', 'Chainsawjams', 'body inner face rim eye nose blade tooth cord knot', { inner: 'body', nose: 'face', tooth: 'blade', knot: 'cord' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.26, 1.12, 0.4, 0.22), 0);
  if (v > 0.2 && n > -0.4) {
    // Round ears with a flat disc inside.
    const e = hypot(ax - 0.72, v - 0.72);
    melt(smax(e - 0.29, abs(n - 0.2) - 0.13, 0.08), 0.05, 0);
    carve(max(e - 0.2, 0.26 - n), 0.03, 1);
    add(smax(e - 0.19, abs(n - 0.2) - 0.09, 0.03), 1);
  }
  if (n > 0) {
    // The opening comes to a point at the bottom, with a sewn edge.
    const o = smin(disc(x, v + 0.17, 0.77, 0.61), max(ax * 0.57 - v * 0.82 - 0.75, ax - 0.75, v + 0.2), 0.08);
    if (o < 0.4) {
      melt(hypot(o - 0.03, n - 0.4) - 0.075, 0.05, 0);
      const f = smax(egg(x, v + 0.2, n - 0.26, 0.87, 0.79, 0.42), o + 0.01, 0.04);
      add(f, 2);
      if (material() === 2) {
        melt(egg(ax - 0.15, v + 0.46, n - 0.66, 0.2, 0.125, 0.15), 0.05, 2);
        melt(egg(x, v + 0.65, n - 0.6, 0.15, 0.09, 0.1), 0.04, 2);
        carve(tube(ax, v, n, [0, -0.5, 0.84, 0.02, 0.12, -0.585, 0.78, 0.024, 0.32, -0.57, 0.68, 0.015]), 0.03, 2);
        add(smin(egg(x, v + 0.36, n - 0.79, 0.085, 0.055, 0.06), egg(x, v + 0.42, n - 0.8, 0.03, 0.05, 0.03), 0.03), 5);
        melt(limb(x, v, n, 0, 0.1, 0.58, 0, -0.3, 0.74, 0.08, 0.07), 0.06, 2);
        raise(disc(ax - 0.42, v + 0.03, 0.17, 0.125), 0.02, 3);
        raise(disc(ax - 0.41, v + 0.03, 0.125, 0.1), 0.04, 4);
      }
    }
  }
  // Creased cloth.
  if (dist() < 0.05 && material() === 0) swell(0.02 * (abs(sin(9 * noise(x * 3, y * 3, z * 3, 9) + z * 5)) + noise(x * 8, y * 8, z * 8, 2) - 1));
  // The blade: a disc on edge with a thick toothed rim.
  const p = v - 0.32, q = n - 0.48, r = hypot(p, q);
  if (r < 0.9) {
    const a = atan2(p, q) * 3.2, g = abs(a - round(a));
    add(max(r - 0.57, ax - 0.06), 6);
    add(smax(abs(r - 0.59) - 0.05 + 0.07 * g, ax - 0.1 + 0.05 * g, 0.03), 7);
  }
  if (v < -0.7) {
    add(limb(ax, v, n, 0.12, -0.86, 0.44, 0.27, -0.94, 0.42, 0.045, 0.045), 8);
    add(limb(ax, v, n, 0.27, -0.94, 0.42, 0.3, -1.08, 0.38, 0.05, 0.075), 8);
    add(box(x, v + 0.93, n - 0.44, 0.09, 0.055, 0.06, 0.03), 9);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a', rim: '#17151a' } });
