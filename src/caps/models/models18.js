// The next 40 sculpts, modelled by eye from archive photos like those in models14.js.
// The second half is in models19.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, smax, smooth, clamp, ball, egg, box, limb, disc, rect, line,
  slab, cap, tube, coil, poly,
} from '../../render/sdf.js';
import { every } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models17.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, PI } = Math;

// --- KeyCravings: Uruk-Key --------------------------------------------------------------------
// An orc's face laid over a thin square plate and filling it: scowling brow, big almond eyes, a hooked
// nose, two bold tusks standing up out of a broad jaw, short horns in pairs at the top corners.

const cu = cos(0.22), su = sin(0.22);
model('c84b93b4', 'KeyCravings', 'Uruk-Key / Multishot Series', 'body horn eye nose tusk scar', { horn: 'body', nose: 'body', tusk: 'horn', scar: 'tusk' }, (x, y, z) => {
  const ax = abs(x), v = y * cu + (z - 0.5) * su, n = (z - 0.5) * cu - y * su;
  begin();
  add(cap(x, y, z, 0.96, 0.05, 0, 0.26), 0);
  if (z > 0.05) {
    // Skull, cheeks and jaw as one smooth mask, with a few soft folds over the crown.
    melt(egg(x, v - 0.36, n + 0.02, 0.78, 0.62, 0.46), 0.06, 0);
    melt(box(x, v + 0.36, n + 0.06, 0.8, 0.5, 0.42, 0.34), 0.14, 0);
    if (dist() < 0.06 && v > 0.3) swell(0.018 * sin(v * 21 - 5 * ax * ax + 1.5) * smooth(0.3, 0.45, v));
    if (n > 0.2) carve(line(x, v, 0.0, 0.3, -0.05, 0.72, 0.016) + max(0, 0.3 - n), 0.05, 0);
    // Short thick horns, one pair on the temples and one on the crown.
    add(tube(ax, v, n, [0.76, 0.3, 0.12, 0.17, 0.9, 0.44, 0.38, 0.14, 0.95, 0.6, 0.62, 0.025]), 1);
    add(tube(ax, v, n, [0.46, 0.72, 0.1, 0.16, 0.55, 0.84, 0.38, 0.13, 0.57, 0.97, 0.64, 0.025]), 1);
    // Cheeks folding out into ragged ears, hollow below the eye.
    melt(limb(ax, v, n, 0.5, -0.22, 0.12, 0.94, 0.0, 0.1, 0.24, 0.09), 0.12, 0);
    carve(limb(ax, v, n, 0.66, -0.22, 0.48, 0.92, -0.06, 0.28, 0.15, 0.05), 0.08, 0);
    if (n > 0) {
      // Eyes slanting to the nose under a hard brow.
      const p = (ax - 0.37) * 0.95 + (v - 0.1) * 0.31, q = (v - 0.1) * 0.95 - (ax - 0.37) * 0.31;
      carve(egg(p, q, n - 0.5, 0.33, 0.2, 0.2), 0.05, 0);
      add(egg(p, q + 0.01, n - 0.3, 0.3, 0.165, 0.18), 2);
      melt(tube(ax, v, n, [0.0, 0.2, 0.47, 0.09, 0.34, 0.37, 0.44, 0.08, 0.68, 0.46, 0.24, 0.06]), 0.09, 0);
      // Hooked nose with two nostrils.
      add(tube(x, v, n, [0, 0.08, 0.46, 0.08, 0, -0.08, 0.56, 0.12, 0, -0.27, 0.48, 0.05]), 3);
      carve(egg(ax - 0.05, v + 0.13, n - 0.68, 0.028, 0.06, 0.06), 0.015, 3);
      // Broad jaw thrust out below a slack mouth.
      carve(tube(ax, v, n, [0, -0.44, 0.52, 0.09, 0.5, -0.47, 0.44, 0.06]), 0.08, 0);
      melt(tube(ax, v, n, [0, -0.71, 0.4, 0.2, 0.46, -0.67, 0.36, 0.2, 0.74, -0.52, 0.16, 0.14]), 0.05, 0);
      add(tube(ax, v, n, [0.35, -0.6, 0.44, 0.18, 0.4, -0.4, 0.56, 0.15, 0.35, -0.08, 0.6, 0.03]), 4);
      // The stitch.
      raise(min(line(x, v, 0.25, 0.52, 0.41, 0.68, 0.03), line(x, v, 0.25, 0.68, 0.41, 0.52, 0.03)), 0.025, 5, 0.015);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Level caps: Lurker --------------------------------------------------------------------------
// Bones laid out on top of the key: a broad slab for a brow, two long blades leaning together under it
// like a tall A, and four teeth over a chin between their points.

model('3910fcf', 'Level caps', 'Lurker', 'body bone star hole jaw tooth', { bone: 'body', hole: 'body', jaw: 'bone', tooth: 'jaw', star: 'body' }, (x, y, z) => {
  const w = y - 0.03, ax = abs(x);
  begin();
  add(cap(x, y, z, 0.74, 0.08, 0.02, 1.08), 0);
  if (z > 0.7) {
    // Sockets, then what looks out of them.
    carve(egg(ax - 0.42, w - 0.12, z - 1.16, 0.24, 0.2, 0.16), 0.04, 3);
    const p = x + 0.44, q = w - 0.13, a = abs(p), b = abs(q);
    add(slab(min(a * 3.0 + b - 0.23, a + b * 3.0 - 0.23, hypot(p, q) - 0.065) * 0.5, z, 0.9, 1.11, 0.02), 2);
    add(egg(x - 0.42, w - 0.14, z - 1.0, 0.075, 0.075, 0.08), 3);
    // Beam and blades.
    add(box(x, w - 0.52 + 0.03 * x, z - 1.05, 0.64, 0.165, 0.13, 0.07), 1);
    melt(limb(ax, w, z, 0.0, 0.4, 1.08, 0.1, 0.12, 1.1, 0.13, 0.1), 0.12, 1);
    melt(limb(ax, w, z, 0.09, 0.2, 1.08, 0.58, -0.62, 1.05, 0.135, 0.05), 0.06, 1);
    // Barbs, all on the one side.
    for (const [c, d, e, f] of [[0.44, -0.02, 0.7, 0.22], [0.42, -0.14, 0.71, 0.05], [0.46, -0.28, 0.7, -0.1]]) add(limb(x, w, z, c, d, 1.07, e, f, 1.06, 0.06, 0.014), 1);
    // The jaw: a scrap of lip, a gap, four teeth and the chin.
    add(egg(x, w + 0.13, z - 1.04, 0.19, 0.13, 0.09), 4);
    carve(ball(x, w - 0.03, z - 1.12, 0.055), 0.02, 3);
    add(egg(x, w + 0.54, z - 1.02, 0.36, 0.19, 0.13), 4);
    carve(egg(x, w + 0.25, z - 1.14, 0.2, 0.05, 0.1), 0.02, 3);
    const u = every(x, 4, 0.155);
    add(egg(u, w + 0.38 - 0.5 * (x - u) ** 2, z - 1.12, 0.074, 0.115, 0.09), 5);
  }
  return dist();
}, { step: 0.65 });

// --- Nightcaps: Eggface v3 -----------------------------------------------------------------------
// The Eggface awake: a broad, flat-sided face as wide as the top of the key, eyes wide open, full lips
// and a round nose; the front below the chin is left plain for painting.

model('75072193', 'Nightcaps', 'Eggface v3', 'body face eye lip nose', { face: 'body', eye: 'face', lip: 'face', nose: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.14, 1.14, 0.22, 0.16), 0);
  if (n > -0.1) {
    // Flat at the temples, rounded at the chin, running up into the top edge.
    const o = v > 0.24 ? rect(x, v - 0.34, 0.66, 0.6, 0.24) : disc(x, v - 0.24, 0.66, 0.84);
    melt(smax(o, n - 0.38 + 0.2 * x * x + 0.16 * (v - 0.16) ** 2, 0.2), 0.05, 1);
    carve(egg(ax - 0.3, v - 0.28, n - 0.5, 0.27, 0.17, 0.2), 0.08, 1);
    melt(tube(ax, v, n, [0.1, 0.48, 0.35, 0.045, 0.3, 0.54, 0.32, 0.05, 0.54, 0.46, 0.2, 0.03]), 0.08, 1);
    add(egg(ax - 0.3, v - 0.27, n - 0.24, 0.2, 0.12, 0.13), 2);
    // Lids round the open eye.
    melt(tube(ax, v, n, [0.12, 0.26, 0.31, 0.02, 0.3, 0.39, 0.34, 0.034, 0.5, 0.27, 0.24, 0.02]), 0.02, 1);
    melt(tube(ax, v, n, [0.13, 0.25, 0.31, 0.02, 0.3, 0.155, 0.33, 0.024, 0.5, 0.26, 0.24, 0.02]), 0.02, 1);
    melt(limb(x, v, n, 0, 0.42, 0.36, 0, 0.12, 0.46, 0.05, 0.075), 0.07, 1);
    melt(egg(x, v - 0.05, n - 0.46, 0.15, 0.11, 0.13), 0.04, 4);
    melt(tube(ax, v, n, [0, -0.2, 0.41, 0.055, 0.14, -0.18, 0.4, 0.055, 0.34, -0.23, 0.3, 0.02]), 0.02, 3);
    melt(tube(ax, v, n, [0, -0.31, 0.4, 0.07, 0.14, -0.3, 0.38, 0.06, 0.32, -0.24, 0.3, 0.02]), 0.02, 3);
    melt(egg(x, v + 0.48, n - 0.27, 0.2, 0.11, 0.12), 0.1, 1);
  }
  return dist();
}, { step: 0.82 });

// --- PrimeCaps: Xenolurv ---------------------------------------------------------------------------
// Lurvana's cousin from space: a wide glass dome bulges out of the whole upper half, with the face showing through it
// from below: long eyes, a snout and a broad jaw. Ribbed hoses run down either side of it. Under the glass two smooth
// hands lie folded over a ribbed slit like an eye, a round gem in the middle of it, and two bony arms reach round from
// the sides to hold a small knotted thing in their long fingers.

model('c3ef1417', 'PrimeCaps', 'Xenolurv', 'body visor knob dark rib held arm', { visor: 'body', knob: 'body', dark: 'body', rib: 'body', held: 'body', arm: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const key = wedge(x, y, z, 0.9, 0.24, 1.04, 0.16, 0.26);
  if (key > 0.8) return key - 0.55;
  add(key, 3);
  if (key < 0.08) swell(0.03 * abs(sin(z * 13 + 0.5 * ax)) - 0.01);
  if (n < -0.9) return dist();
  // Collar round the glass, a hose down either edge of it.
  melt(smax(rect(x, v - 0.38, 0.93, 0.65, 0.3), abs(n + 0.08) - 0.28, 0.14), 0.04, 0);
  add(tube(ax, v, n, [0.8, 0.82, 0.04, 0.09, 0.9, 0.6, 0.12, 0.11, 0.93, 0.2, 0.14, 0.12, 0.93, -0.16, 0.06, 0.1]), 4);
  if (material() === 4 && dist() < 0.05) swell(0.025 * sin(v * 48) - 0.01);
  // The dome, and what shows through it.
  const u = v - 0.42, f = max(smax(rect(x, u, 0.84, 0.58, 0.4), (n - 0.6 + 0.3 * x * x + 0.6 * u * u) * 0.8, 0.2), -0.1 - n);
  add(f, 1);
  if (f < 0.1) {
    carve(egg(ax - 0.36, v - 0.56 + 0.12 * (ax - 0.36), f, 0.19, 0.085, 0.05), 0.04, 1);
    carve(egg(ax - 0.42, v - 0.17 - 0.3 * (ax - 0.42), f, 0.2, 0.12, 0.045), 0.05, 1);
    melt(egg(x, v - 0.46, f, 0.11, 0.1, 0.05), 0.04, 1);
    melt(egg(x, v - 0.22, f, 0.2, 0.05, 0.04), 0.03, 1);
    melt(egg(x, v - 0.08, f, 0.18, 0.05, 0.04), 0.03, 1);
  }
  if (n > -0.3 && v < 0.2) {
    add(egg(x, v + 0.8, n - 0.02, 0.86, 0.4, 0.34), 3);
    // The slit: ribs all round, the gem between them.
    add(egg(x, v + 0.42, n - 0.08, 0.96, 0.36, 0.36), 4);
    if (material() === 4 && dist() < 0.06) swell(0.045 * sin(atan2(v + 0.4, x * 0.5) * 12) * clamp(hypot(x, v + 0.4) * 4 - 0.6));
    melt(hypot(hypot(x, v + 0.4) - 0.22, n - 0.42) - 0.055, 0.03, 4);
    add(ball(x, v + 0.4, n - 0.44, 0.195), 2);
    // The upper hands, smooth as pebbles.
    add(tube(ax, v, n, [0.22, -0.08, 0.42, 0.09, 0.5, -0.14, 0.44, 0.155, 0.84, -0.26, 0.22, 0.14]), 6);
    // Bony arms, long fingers and the thing they hold.
    if (v < -0.2) {
      add(tube(ax, v, n, [0.98, -0.34, -0.02, 0.12, 0.96, -0.56, 0.12, 0.1, 0.72, -0.74, 0.32, 0.075]), 6);
      add(ball(ax - 0.7, v + 0.75, n - 0.34, 0.115), 6);
      for (const [b, c] of [[-0.66, 0.45], [-0.78, 0.48], [-0.9, 0.42]]) add(tube(ax, v, n, [0.62, -0.76, 0.36, 0.07, 0.42, b, c, 0.062, 0.2, b - 0.06, c + 0.03, 0.045]), 6);
      add(min(ball(ax - 0.13, v + 0.67, n - 0.48, 0.105), ball(x, v + 0.76, n - 0.54, 0.12), limb(x, v, n, 0.03, -0.8, 0.44, -0.03, -1.02, 0.36, 0.15, 0.08)), 5);
    }
  }
  return dist();
}, { step: 0.68, defaults: { dark: '#1d1b1e' } });

// --- Rath: BBroot ------------------------------------------------------------------------------------
// A little tree with big eyes: a soft, nearly smooth block with a ball eye at either side and a small
// open muzzle low down, ending at the top in a row of blunt splinters.

model('22484dc5', 'Rath', 'BBroot', 'body eye mouth crown', { crown: 'body', mouth: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.26, 1.12, 0.3, 0.26), 0);
  if (n > -0.8) {
    // Splinters: blunt fingers side by side along the back edge, grooves running down from between them.
    const i = floor(x / 0.2 + 0.5), u = x - 0.2 * i, h = 0.05 * sin(i * 2.6 + 1);
    if (abs(i) < 5) melt(limb(u, v, n, 0, 0.48, 0.12, 0, 0.88 + h - 0.012 * i * i, -0.04, 0.115, 0.105) * 0.9, 0.09, 0);
    paint(0.76 + 0.03 * sin(x * 17) - v, 3);
    if (dist() < 0.05 && v > -0.6) swell(-0.022 * smooth(0.055, 0.1, abs(u)) * smooth(0.45, 0.8, v) + 0.0035 * sin(x * 36 + 5 * noise(x * 2, v * 1.6, 1, 5)));
    if (n > 0) {
      // A soft brow and muzzle, then the eyes.
      melt(egg(x, v + 0.5, n - 0.2, 0.34, 0.26, 0.16), 0.16, 0);
      melt(egg(ax - 0.56, v + 0.03, n - 0.18, 0.31, 0.31, 0.16), 0.08, 0);
      add(ball(ax - 0.56, v + 0.02, n - 0.25, 0.255), 1);
      const w = v + 0.52;
      sink(max(disc(x, w - 0.07, 0.19, 0.2), w - 0.06), 0.06, 2, 0.03);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Ritual Master: Blind Watcher ----------------------------------------------------------------------
// A smooth pebble with two large oval thumb prints side by side in its brow. Whatever it watches with is
// at the bottom of them.

model('1992da93', 'Ritual Master', 'Blind Watcher', 'body socket eye', { socket: 'body', eye: 'socket' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.36, 1.12, 0.3, 0.4), 0);
  if (n > -0.2) {
    melt(egg(ax - 0.4, v - 0.28, n - 0.12, 0.42, 0.48, 0.23), 0.12, 0);
    const p = (ax - 0.4) * 0.98 - (v - 0.26) * 0.17, q = (v - 0.26) * 0.98 + (ax - 0.4) * 0.17;
    carve(egg(p, q, n - 0.44, 0.32, 0.4, 0.3), 0.08, 1);
    add(egg(p, q - 0.02, n - 0.1, 0.17, 0.2, 0.11), 2);
  }
  return dist();
}, { step: 0.8 });

// --- SodieCaps: Sheetfaced Pilgrim ---------------------------------------------------------------------
// A ghost the old way: a square block under a soft sheet with two round holes. One gentle fold comes down
// between the eyes and parts below them, others hang along the edges and down the sides.

model('41f6d983', 'SodieCaps', 'Sheetfaced Pilgrim', 'body socket eye', { socket: 'body', eye: 'socket' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.18, 1.1, 0.25, 0.2), 0);
  if (n > -0.8) {
    melt(tube(x, v, n, [0, 0.9, 0.0, 0.08, 0, 0.6, 0.22, 0.07, 0, 0.22, 0.25, 0.055, 0, 0.02, 0.24, 0.06]), 0.16, 0);
    melt(tube(ax, v, n, [0, 0.04, 0.25, 0.06, 0.12, -0.3, 0.23, 0.05, 0.26, -0.8, 0.22, 0.05, 0.3, -1.1, 0.19, 0.05]), 0.14, 0);
    melt(tube(ax, v, n, [0.7, 0.86, -0.04, 0.09, 0.7, 0.5, 0.18, 0.06, 0.68, 0, 0.2, 0.05, 0.7, -0.5, 0.18, 0.05, 0.74, -1.05, 0.16, 0.06]), 0.16, 0);
    // Pleats down the sides.
    if (ax > 0.7 && z < 1.0 && dist() < 0.08) swell(0.03 * smooth(-0.5, 0.9, sin(y * 11 + 1.4)) * smooth(0.7, 0.86, ax));
    if (n > 0) {
      const p = ax - 0.35, q = v - 0.32, r = hypot(p, q);
      melt(hypot(r - 0.23, n - 0.22) - 0.035, 0.08, 0);
      carve(egg(p, q, n - 0.31, 0.23, 0.22, 0.2), 0.03, 1);
      add(egg(p, q, n - 0.13, 0.17, 0.12, 0.09), 2);
    }
  }
  return dist();
}, { step: 0.7, defaults: { socket: '#17151a' } });

// --- Nightcaps: Eggface v1.ii ------------------------------------------------------------------------------
// An early Eggface: a tall key whose whole sloping top is the face, in low soft relief, with narrow open
// eyes and a long smile. The sides below it are plain.

const ce = cos(0.32), se = sin(0.32);
model('a64f5fd', 'Nightcaps', 'Eggface v1.ii', 'body face eye lip nose', { face: 'body', eye: 'face', lip: 'face', nose: 'face' }, (x, y, z) => {
  const ax = abs(x), v = y * ce + (z - 1.05) * se, n = (z - 1.05) * ce - y * se;
  begin();
  add(smax(cap(x, y, z, 0.6, 0.14, 0, 1.36), n - 0.02 + 0.1 * x * x, 0.2), 0);
  paint(-0.2 - n, 1);
  if (n > -0.3) {
    melt(egg(x, v - 0.08, n + 0.14, 0.56, 0.72, 0.24), 0.14, 1);
    carve(egg(ax - 0.29, v - 0.27, n - 0.2, 0.22, 0.12, 0.15), 0.09, 1);
    melt(tube(ax, v, n, [0.1, 0.42, 0.1, 0.045, 0.3, 0.46, 0.07, 0.045, 0.5, 0.38, 0.0, 0.03]), 0.09, 1);
    add(egg(ax - 0.29, v - 0.26, n - 0.02, 0.17, 0.07, 0.07), 2);
    melt(limb(x, v, n, 0, 0.36, 0.1, 0, 0.06, 0.2, 0.045, 0.07), 0.08, 4);
    melt(egg(ax - 0.05, v - 0.01, n - 0.16, 0.09, 0.07, 0.08), 0.05, 4);
    // The smile, corners tucked up.
    melt(tube(ax, v, n, [0, -0.19, 0.13, 0.045, 0.18, -0.17, 0.11, 0.04, 0.35, -0.1, 0.04, 0.02]), 0.03, 3);
    melt(tube(ax, v, n, [0, -0.29, 0.12, 0.055, 0.17, -0.25, 0.1, 0.045, 0.33, -0.13, 0.04, 0.02]), 0.03, 3);
    melt(egg(x, v + 0.46, n - 0.04, 0.2, 0.11, 0.1), 0.12, 1);
  }
  return dist();
}, { step: 0.75 });

// --- Suited Up Keycaps: Keybuto I --------------------------------------------------------------------
// A samurai on a tall, tapering key. The back half is the helmet: a brim that hangs low in the middle and sweeps back
// to both sides, two more folds lapped over it and a round crest on top. In its shadow the mask of a snarling old man:
// slanting brows, a big broad nose, a mouth torn open at the corners with one fat lip round it, a ball of a chin.

const kc = cos(0.55), ks = sin(0.55), hc = cos(0.3), hs = sin(0.3);

model('ee7121b', 'Suited Up Keycaps', 'Keybuto I', 'body helm crest mask', { helm: 'body', crest: 'helm', mask: 'body' }, (x, y, z) => {
  const ax = abs(x), Y = y + 0.1, Z = z - 0.92, v = Y * kc + Z * ks, n = Z * kc - Y * ks;
  begin();
  add(smax(cap(x, y, z, 0.74, 0.12, 0, 1.24), n - 0.01, 0.06), 0);
  if (dist() > 0.8) return dist() - 0.5;
  const f = min(1, -n * 40 - 0.2);
  if (dist() < 0.12 && f > 0) {
    // Broad plates lapped along the sides; in front two rows of panels between laced corner strips.
    if (ax > abs(y - 0.04) + 0.02) { const u = (y + 0.96 - 0.1 * z) * 1.8, k = u - floor(u); swell(f * (k < 0.9 ? 0.03 - 0.045 * k - 0.03 * max(0, k * 10 - 8) : 0.03 - 0.7 * (1 - k))); }
    else if (y < 0) {
      const p = ax - 0.66 + 0.16 * z, r = z / 0.15 + 0.4 * p;
      if (min(abs(p), p > 0 ? abs(r - round(r)) * 0.15 : min(abs(z - 0.27), abs(ax - (z > 0.27 ? 0.22 : 0.0)))) < 0.024) swell(-0.035 * f);
    }
  }
  if (n < -0.4) return dist();
  // A rolled neck guard frames the mask.
  if (v < 0.4) add(hypot(disc(x, v + 0.08, 0.72, 0.8), n + 0.05) - 0.12 - 0.008 * sin(ax * 26 - v * 18), 0);
  if (v < 0.5) {
    // The mask: one mass, wide at the brows and narrow at the chin, with the muzzle bulging out of it.
    // It was modelled a little smaller than it is; X and V enlarge it.
    const X = ax / 1.05, V = (v - 0.3) / 1.1 + 0.3;
    melt(egg(X, V + 0.1, n, 0.6 + 0.22 * (V + 0.1), 0.64, 0.2), 0.08, 3);
    melt(egg(X, V + 0.27, n - 0.08, 0.46, 0.3, 0.19), 0.14, 3);
    if (n > 0) {
      const p = (X - 0.4) * 0.93 + (V - 0.25) * 0.36, q = (V - 0.25) * 0.93 - (X - 0.4) * 0.36;
      melt(box(p, q, n - 0.17 + 0.3 * p, 0.27, 0.12, 0.12, 0.04), 0.03, 3);
      carve(limb(p, q, n, -0.12, -0.17, 0.22, 0.17, -0.16, 0.13, 0.06, 0.05), 0.015, 3);
      melt(limb(X, V, n, 0, 0.22, 0.24, 0, 0.01, 0.32, 0.13, 0.2), 0.05, 3);
      melt(ball(X - 0.18, V + 0.05, n - 0.26, 0.12), 0.06, 3);
      const t = min(1, X / 0.32), m = hypot(X - 0.32 * t, (V + 0.27 + 0.07 * t) * 0.85) - 0.012 - 0.095 * t * t, b = dist();
      const g = min(abs(m - 0.05), line(X, V, 0.28, 0.06, 0.46, -0.2, 0));
      melt(hypot(g, b) - 0.06, 0.03, 3);
      melt(egg(X, V + 0.61, n - 0.07, 0.27, 0.16, 0.24), 0.03, 3);
      carve(limb(X, V, n, 0.13, -0.19, 0.38, 0.12, -0.04, 0.33, 0.07, 0.05), 0.03, 3);
      carve(max(m, 0.06 - n), 0.03, 3);
      paint(max(m - 0.03, n - 0.15), 0);
    }
  }
  if (z > 0.8 && y > -0.4) {
    // The helmet lies flatter than the mask: p runs back over it, q stands on it. The rolls of the brim are bent, more and
    // more the further back they lie, and end over flaps folded back at the sides.
    const p = (y - 0.5) * hc + (z - 1.5) * hs, q = (z - 1.5) * hc - (y - 0.5) * hs, xx = x * x, Q = q + 0.22 * xx;
    const s = 1 / hypot(1, 1.6 * x), s2 = 1 / hypot(1, 3.6 * x);
    add(smax(smax(rect(x, p + 0.08, 0.8, 0.42, 0.34), q + 0.02 + (0.25 + max(0, p)) * xx, 0.2), max((-0.5 + 0.8 * xx - p) * s, -0.45 - q), 0.06), 1);
    melt(egg(x, p - 0.02, q + 0.06, 0.52, 0.34, 0.17), 0.08, 1);
    for (let i = 0; i < 2; i++) add(box(ax - 0.78 + 0.05 * i, p + 0.12 - 0.24 * i, q + 0.3 - 0.07 * i, 0.15, 0.2, 0.12, 0.05), 1);
    add(smax(disc((p + 0.44 - 0.8 * xx) * s, Q + 0.02, 0.19, 0.13), ax - 0.84, 0.16), 1);
    add(smax(hypot((p + 0.61 - 0.8 * xx) * s, Q + 0.07) - 0.045, ax - 0.78, 0.05), 1);
    add(smax(disc((p + 0.29 - 1.8 * xx) * s2, Q - 0.02, 0.11, 0.11), p - 0.2, 0.16), 1);
    const o = p - 0.05, r = hypot(x, o), a = atan2(o, x);
    if (r < 0.5) {
      add(smax(r - 0.265, abs(q - 0.05) - 0.14, 0.05), 2);
      if (q > 0.1) {
        carve(max(hypot(r * every(a, 15, PI / 7.5), r - 0.195) - 0.026, 0.15 - q), 0.01, 2);
        carve(max(abs(r - 0.1 - 0.012 * a) - 0.026, 0.15 - q), 0.015, 2);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- Unbranded.caps: Sleepy --------------------------------------------------------------------------------
// A square cat lying on its back: a smooth key with a flat face, two pointed ears at the far corners with
// folds running down the sides from them, one soft lock between them and round feet on the front.

const cz = cos(0.42), sz = sin(0.42);
model('9d739748', 'Unbranded.caps', 'Sleepy', 'body ear eye curl foot', { ear: 'eye', curl: 'body', foot: 'body' }, (x, y, z) => {
  const ax = abs(x), v = y * cz + (z - 0.94) * sz, n = (z - 0.94) * cz - y * sz;
  begin();
  add(smax(cap(x, y, z, 0.72, 0.12, 0, 1.4), n, 0.14), 0);
  // Ears standing out of the far corners, each one the end of a fold.
  melt(tube(ax, v, n, [0.44, 0.62, -0.12, 0.2, 0.72, 0.8, -0.06, 0.17, 0.86, 0.96, 0.02, 0.05]), 0.14, 0);
  melt(limb(ax, y, z, 0.8, 0.52, 1.1, 0.86, -0.12, 0.62, 0.13, 0.06), 0.14, 0);
  if (n > -0.3) {
    const p = ax - 0.68, q = v - 0.74, t = max(abs(p - 0.42 * q) * 0.88 + (q - 0.02) * 0.42 - 0.085, -0.1 - q);
    raise(max(t, -0.12 - n), 0.014, 1, 0.01);
    // The lock, lying flat and falling to one side.
    melt(tube(x, v, n, [-0.14, 0.86, -0.1, 0.19, -0.1, 0.7, -0.05, 0.16, 0.0, 0.54, -0.02, 0.1, 0.13, 0.46, -0.01, 0.035]), 0.05, 3);
    add(egg(ax - 0.27, v - 0.12, n - 0.0, 0.135, 0.23, 0.075), 2);
    // A smile that barely shows.
    carve(max(abs(v + 0.22 - 0.9 * x * x) - 0.018, ax - 0.13, -0.06 - n), 0.02, 0);
  }
  add(egg((ax - 0.42) * 0.94 - (z - 0.3) * 0.3, y + 0.88, (z - 0.3) * 0.94 + (ax - 0.42) * 0.3, 0.29, 0.19, 0.3), 4);
  return dist();
}, { step: 0.76 });

// --- Archetype: Sýn -------------------------------------------------------------------------------------------
// A skull with the lid off. A riveted strap keeps the brain in.

model('1d571eff', 'Archetype', 'Sýn', 'body brain strap rivet cup disc eye pupil', { cup: 'strap', disc: 'rivet', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Slab at the back and a neck of stacked collars.
  add(cap(x, y, z, 0.86, 0.06, 0, 0.62), 0);
  if (z < 0.5 && dist() < 0.06) swell(0.03 * abs(sin(z * 13)) - 0.02);
  add(smax(rect(x, z - 0.8, 0.84, 0.64, 0.32), abs(y - 0.88) - 0.06, 0.05), 0);
  if (n > -0.9) {
    // Brain: a pillow folded up on itself in long squiggles, split down the middle.
    const b = box(x, y - 0.3, z - 0.84, 0.8, 0.6, 0.62, 0.34);
    add(b, 1);
    if (b < 0.06 && material() === 1) {
      const s = x > 0 ? 1 : -1, q = y > 0.3 ? y - 1.2 * min(0, z - 1.2) : y, p = ax - 1.2 * min(0, z - 1.2) * smooth(0.55, 0.7, ax);
      const w = sin(8 * q + 2.2 * sin(p * 6.5 + s + 0.8 * sin(q * 4)) + s);
      swell(0.03 - 0.07 * (1 - smooth(0.08, 0.6, abs(w))) - 0.05 * (1 - smooth(0.02, 0.07, ax)));
    }
    // The skull itself, from the strap down.
    melt(smax(egg(x, y + 0.44, z - 0.72, 0.84, 0.52, 0.52), z - 1.2, 0.1), 0.04, 0);
    melt(tube(ax, v, n, [0, 0.02, 0.62, 0.12, 0.34, 0.0, 0.62, 0.13, 0.74, -0.08, 0.42, 0.13]), 0.08, 0);
    melt(egg(ax - 0.52, v + 0.36, n - 0.46, 0.24, 0.12, 0.2), 0.06, 0);
    carve(egg(ax - 0.5, v + 0.16, n - 0.72, 0.22, 0.2, 0.2), 0.05, 0);
    add(ball(ax - 0.5, v + 0.16, n - 0.58, 0.165), 6);
    paint(max(hypot(ax - 0.47, v + 0.18) - 0.045, 0.6 - n), 7);
    // Nose: a raised keyhole with two nostrils.
    const k = max(ax * 0.9 + (v + 0.2) * 0.5 - 0.09, -v - 0.42);
    melt(max(k - 0.03, abs(n - 0.62) - 0.13), 0.06, 0);
    carve(max(ax * 0.9 + (v + 0.2) * 0.5 - 0.075, -v - 0.37, 0.024 - ax, 0.6 - n), 0.02, 0);
    // Upper jaw: two square teeth proud of the cheeks, and a gap under them.
    melt(box(ax - 0.17, v + 0.54, n - 0.62, 0.14, 0.15, 0.24, 0.05), 0.04, 0);
    carve(max(ax - 0.03, abs(v + 0.62) - 0.12, 0.5 - n), 0.02, 0);
    carve(max(ax - 0.34, abs(v + 0.8) - 0.05, 0.3 - n), 0.03, 0);
    carve(egg(ax - 0.62, v + 0.58, n - 0.42, 0.17, 0.13, 0.16), 0.05, 0);
    // Strap over the join, with rivets and an ear cup at each end.
    add(smax(rect(x, z - 0.8, 0.88, 0.7, 0.36), abs(y + 0.2) - 0.1, 0.05), 2);
    for (const a of [0, 0.42]) add(ball(ax - a, y + 0.25, z - 1.49, 0.065), 3);
    add(ball(ax - 0.8, y + 0.25, z - 1.36, 0.065), 3);
    add(smax(hypot(y + 0.2, z - 0.6) - 0.25, abs(ax - 0.86) - 0.12, 0.05), 4);
    add(smax(abs(hypot(y + 0.2, z - 0.6) - 0.13) - 0.045, abs(ax - 0.9) - 0.12, 0.03), 5);
  }
  return dist();
}, { step: 0.55 });

// --- BoomSnap Caps: Backspace To The Future ----------------------------------------------------------------
// The car from the film, and nothing under it: the sides run straight down to the desk with the wheels let
// into them. The real one is a long backspace, so this one is stubbier. The panel on the hood is often its own colour.

model('a7268757', 'BoomSnap Caps', 'Backspace To The Future', 'body glass tube bumper jet wheel hood', { glass: 'body', bumper: 'tube', wheel: 'body', jet: 'tube', tube: 'body', hood: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Hood, windscreen, roof and engine deck in one roof line; the cabin leans in above the waist.
  const h = y < -0.26 ? 0.64 + 0.16 * (y + 1) / 0.74 : y < 0.04 ? 0.8 + 0.36 * (y + 0.26) / 0.3 : y < 0.4 ? 1.16 : 1.16 - 0.4 * (y - 0.4);
  const w = 0.92 - 0.8 * max(0, z - 0.7) - 0.1 * max(0, -y - 0.7);
  const hull = smax(smax((ax - w) * 0.9, abs(y) - 0.99, 0.14), (z - h) * 0.76, 0.08);
  add(smax(hull, -z, 0.03), 0);
  if (dist() < 0.05) {
    // Engine louvres, gaps round the doors, a sill along the bottom.
    if (y > 0.48 && ax < 0.42 && z > h - 0.08) swell(0.02 * sin(y * 40));
    if (ax > 0.5 && z < 1.1 && z > 0.3 && (abs(y + 0.16) < 0.02 || abs(y - 0.36) < 0.02)) swell(-0.025);
    if (z < 0.17) swell(-0.05);
  }
  if (z > 0.1) {
    if (y < -0.26 && z > h - 0.1) { const p = rect(x, y + 0.6, 0.47 + 0.06 * y, 0.27, 0.04); if (abs(p - 0.02) < 0.022) swell(-0.03); paint(p, 6); }
    if (y > -0.28 && y < 0.06) sink(rect(x, 0, 0.5, 1, 0.05), 0.02, 1, 0.02);
    if (z > 0.78) sink(max(rect(y - 0.12, z - 0.97, 0.22, 0.1, 0.03), 0.45 - ax), 0.025, 1, 0.02);
    // Wheels under flared arches, down on the desk.
    const t = hypot(abs(y) - 0.56, z - 0.32), a = atan2(z - 0.32, abs(y) - 0.56);
    melt(max(hypot(t - 0.33, ax - 0.9) - 0.075, 0.3 - z), 0.05, 0);
    carve(max(t - 0.3, 0.8 - ax), 0.03, 0);
    add(smax(t - 0.27, abs(ax - 0.86) - 0.1, 0.03), 5);
    if (material() === 5 && t < 0.2 && ax > 0.9) swell(-0.03 + 0.03 * sin(a * 9) * smooth(0.04, 0.1, t));
    // Lamps and a bumper wrapped round the nose.
    if (y < -0.8) sink(max(rect(ax - 0.52, z - 0.57, 0.2, 0.05, 0.02), y + 0.86), 0.06, 0, 0.015);
    add(tube(ax, y, z, [0, -1.02, 0.4, 0.1, 0.66, -0.99, 0.4, 0.1, 0.9, -0.84, 0.42, 0.07]), 3);
    // Glowing coil from the roof down to the back wheels.
    add(tube(ax, y, z, [0, 0.42, 1.17, 0.06, 0.52, 0.42, 1.13, 0.07, 0.78, 0.52, 0.86, 0.07, 0.86, 0.82, 0.74, 0.07, 0.88, 0.98, 0.5, 0.06]), 2);
    // Two big jets and their plumbing.
    const u = y - 0.82, s = z - 1.14, p = u * 0.86 + s * 0.5, q = s * 0.86 - u * 0.5;
    add(box(ax - 0.27, p, q, 0.215, 0.21, 0.2, 0.09), 4);
    carve(box(ax - 0.27, p - 0.2, q, 0.14, 0.08, 0.12, 0.05), 0.03, 4);
    add(limb(ax, y, z, 0.16, 0.48, 1.12, 0.24, 0.7, 1.1, 0.08, 0.1), 4);
  }
  return dist();
}, { step: 0.55 });

// --- Girlycaps Studios: Mecha-01 ----------------------------------------------------------------------------------
// A small pilot looking out of a very large round helmet that fills the key: a wide face low in the front,
// big eyes, a fringe, a chevron over the brow, and a jaw bar along the bottom.

model('8eff3112', 'Girlycaps Studios', 'Mecha-01', 'body face eye pupil brow hair lock mane crest gem vent slat stud hub panel core puff chin', {
  lock: 'hair', mane: 'hair', vent: 'gem', brow: 'crest', slat: 'vent', stud: 'gem', hub: 'gem', core: 'gem', puff: 'gem', chin: 'gem', panel: 'crest', crest: 'body',
}, (x, y, z) => {
  // The face stands more upright than on most caps: v runs up it, n comes out of it.
  const ax = abs(x), Y = y + 0.12, Z = z - 0.45, v = Y * 0.6 + Z * 0.8, n = Z * 0.6 - Y * 0.8;
  begin();
  add(cap(x, y, z, 0.88, 0.16, 0, 0.62), 0);
  // Helmet: a dome as wide as the key, plates lapped over the back.
  melt(egg(x, y - 0.16, z - 0.68, 0.96, 0.9, 0.8), 0.1, 0);
  if (dist() < 0.05 && y > 0.2 && z > 0.5) swell(0.02 * smooth(0.0, 0.5, sin(z * 13 + 3 * abs(y))));
  // Sides: a round hub over a panel with a stone in it.
  if (ax > 0.6) {
    const r = hypot(y - 0.2, z - 0.94), a = atan2(z - 0.94, y - 0.2);
    add(smax(r - 0.26, abs(ax - 0.78) - 0.18, 0.08), 0);
    add(max(abs(r - 0.13) - 0.055, abs(ax - 0.84) - 0.18, r < 0.2 && a > -0.5 && a < 0.7 ? 0.05 : -1), 13);
    raise(max(rect(y - 0.1 + 0.2 * (z - 0.44), z - 0.44, 0.3, 0.24, 0.1), 0.7 - ax), 0.05, 14, 0.03);
    sink(max((abs(y - 0.08) + abs(z - 0.44)) * 0.7 - 0.13, 0.7 - ax), 0.03, 0, 0.02);
    add(max((abs(y - 0.08) + abs(z - 0.44)) * 0.7 - 0.1, abs(ax - 0.9) - 0.09), 15);
  }
  if (n > -0.4) {
    // Face sunk in the opening.
    carve(max(disc(x, v + 0.04, 0.76, 0.56), 0.24 - n), 0.05, 0);
    add(egg(x, v + 0.1, n - 0.2, 0.76, 0.6, 0.5), 1);
    add(tube(ax, v, n, [0.7, 0.26, 0.34, 0.09, 0.78, -0.04, 0.32, 0.11, 0.74, -0.3, 0.32, 0.07]), 6);
    // Rim of the helmet, arched, coming to points at the cheeks.
    melt(tube(ax, v, n, [0, 0.5, 0.6, 0.12, 0.42, 0.45, 0.54, 0.13, 0.78, 0.22, 0.36, 0.14, 0.88, -0.12, 0.22, 0.08]), 0.05, 0);
    // Fringe.
    const f = x + 0.05, cut = 0.14 + 0.08 * abs(sin(f * 7)) + 0.4 * x * x;
    add(max(egg(x, v - 0.32, n - 0.44, 0.52, 0.26, 0.24), (cut - v) * 0.7), 5);
    if (material() === 5 && dist() < 0.03 && abs(sin(f * 7)) < 0.16) swell(-0.03);
    if (material() === 5 && x > 0.1) paint(-1, 7);
    if (n > 0.3) {
      // Eyes, brows and a flat little mouth.
      paint(disc(ax - 0.38, v + 0.08, 0.19, 0.2), 2);
      add(ball(ax - 0.38 + (x > 0 ? 0.03 : -0.03), v + 0.06, n - 0.62, 0.065), 3);
      raise(max(abs(disc(ax - 0.38, v + 0.07, 0.26, 0.27)) - 0.026, 0.07 - v + 0.2 * (ax - 0.38)), 0.02, 4, 0.02);
      carve(max(abs(v + 0.36 - 0.6 * x * x) - 0.016, ax - 0.11, 0.5 - n), 0.02, 1);
    }
    // Jaw bar with bolt holes, chin plate, cheek pads.
    add(smax(smax(abs(v + 0.76) - 0.18, ax - 0.9 - 0.2 * (v + 0.66), 0.04), abs(n - 0.36) - 0.26, 0.06), 0);
    for (const [a, b] of [[0.42, -0.68], [0.64, -0.82], [0.5, -0.84]]) carve(ball(ax - a, v - b, n - 0.64, 0.05), 0.02, 0);
    if (material() === 0 && dist() < 0.05 && v < -0.55 && abs(ax - 0.4 - 0.5 * (-0.66 - v)) < 0.02) swell(-0.035);
    add(smax(max(ax * 0.45 + (v + 0.5) * 0.9, -v - 0.74, ax - 0.31), abs(n - 0.52) - 0.17, 0.04), 17);
    add(smax((abs(ax - 0.7) * 1.1 + abs(v + 0.46) * 0.8) * 0.74 - 0.18, abs(n - 0.56) - 0.21, 0.07), 16);
    // Crest over the brow: a chevron with a stone hanging in it.
    add(smax(max((v - 0.9 + ax * 1.05) * 0.7, 0.5 - v + 0.1 * ax, (ax * 0.9 + (v - 0.66) * 0.55 - 0.05) * -1), abs(n - 0.56) - 0.2, 0.05), 8);
    add(max(ax * 0.9 + (v - 0.66) * 0.5 - 0.075, 0.48 - v, abs(n - 0.56) - 0.19), 9);
    add(ball(ax - 0.76, v - 0.3, n - 0.5, 0.09), 12);
    // Striped vents on raised pods.
    const p = (ax - 0.53) * 0.86 + (v - 0.78) * 0.5, q = (v - 0.78) * 0.86 - (ax - 0.53) * 0.5;
    melt(box(p, q, n - 0.36, 0.18, 0.28, 0.24, 0.09), 0.06, 0);
    add(max(rect(p, q, 0.125, 0.22, 0.05), abs(n - 0.5) - 0.13), p > 0.0 ? 10 : 11);
    if (material() > 9 && material() < 12) swell(-0.02 * smooth(0.5, 0.95, cos(q * 36)));
  }
  // Two fins and a lens on the crown.
  melt(box(ax - 0.2, y - 0.3, z - 1.44, 0.1, 0.3, 0.13, 0.08), 0.03, 0);
  add(egg(x, y - 0.18, z - 1.42, 0.12, 0.2, 0.13), 7);
  return dist();
}, { step: 0.6, defaults: { eye: '#1d1c24', face: '#ecd8b8', pupil: '#f1efec' } });

// --- Girlycaps Studios: Eldamar -------------------------------------------------------------------------------------
// An elf in a helm of smooth leaves lapped one over the other: the front one a mask whose long cheek blades run down to
// points on both sides of a heart-shaped face with closed eyes, a tall pointed crest rising from the nose. Behind the helm
// rolls of feathers fan out on both sides, and two broad leaves meet under the chin. The whole front leans back.

// Outlines on the leaning front from the middle to the right.
const ELF_OPEN = [-0.2, 0.06, 0, 0.06, 0.07, 0.19, 0.17, 0.33, 0.3, 0.42, 0.44, 0.43, 0.56, 0.36, 0.65, 0.22, 0.52, 0.17, 0.43, 0.05, 0.37, -0.14, 0.32, -0.42, 0.24, -0.9, 0.24, -1.2, -0.2, -1.2];
const ELF_MASK = [-0.2, 0.44, 0.1, 0.47, 0.25, 0.6, 0.46, 0.68, 0.72, 0.72, 0.79, 0.52, 0.78, 0.34, 0.7, 0.14, 0.57, -0.06, 0.48, -0.3, 0.42, -0.6, 0.29, -0.97, 0.2, -0.6, -0.2, -0.5];
const ELF_LEAF = [-0.2, 0.74, 0.12, 0.76, 0.26, 0.9, 0.44, 1.0, 0.7, 1.06, 0.92, 0.8, 0.95, 0.54, 0.9, 0.28, 0.77, 0.04, 0.65, -0.2, 0.55, -0.45, 0.4, -0.8, -0.2, -0.5];
const ELF_SHAWL = [-0.2, 1.06, 0.3, 1.1, 0.6, 1.2, 0.92, 1.24, 1.02, 1.0, 1.05, 0.7, 1.02, 0.4, 0.92, 0.14, 0.8, -0.1, 0.69, -0.34, 0.5, -0.66, -0.2, -0.5];
const ELF_CREST = [0.03, 0.5, 0.2, 0.58, 0.55, 0.62, 0.9, 0.67, 1.2, 0.65, 1.5, 0.5, 1.3, 0.3, 1.0, 0.1, 0.3, 0.2];
const ELF_COLLAR = [0, -0.6, 0.3, -0.4, 0.5, -0.5, 0.64, -0.7, 0.8, -0.86, 1.04, -0.95, 0.99, -1.1, 0.8, -1.3, 0, -1.3, 0.02, -1.12, 0.2, -0.8];

model('5878ce6e', 'Girlycaps Studios', 'Eldamar', 'body face wing collar', { face: 'body', wing: 'body', collar: 'wing' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * 0.825 + Z * 0.565, n = Z * 0.825 - y * 0.565, far = box(x, y, z - 1.08, 1.06, 1.06, 1.08);
  if (far > 0.2) return far;
  begin();
  // The block, and the back of the helm coming down over the feathers in a slant.
  add(smax(box(x, y - 0.02, z - 0.62, 0.82, 0.92, 0.62, 0.14), n - 0.12, 0.12), ax > 0.45 && n > 0 && z < 0.7 + 0.42 * y ? 2 : 0);
  add(smax(smax(ax - 0.98, 0.8 + 0.42 * y - z, 0.08), max((z - 1.36 + 0.1 * ax + 0.7 * max(0, y - 0.66)) * 0.85, y - 0.96, n - 0.03), 0.12) * 0.9, 0);
  // Feathers: rolls from under the helm round the corner and back, the lowest a fat curl.
  if (max(0.4 - ax, z - 1.2) < dist()) for (let i = 0; i < 5; i++) {
    const b = i ? -0.64 + 0.18 * i : -0.7, c = i ? 0.38 + 0.085 * i : 0.3, r = i ? 0.115 : 0.15;
    add(min(limb(ax, y, z, 0.98 - r, b, c, 0.87, 0.85, 0.14 + 0.2 * i, r, 0.12), limb(ax, y, z, 0.98 - r, b, c, 0.5, b + 0.03, c - (i ? 0.12 : 0.05), r, i ? 0.08 : 0.12)), 2);
  }
  // s: height over the curved front of the helm.
  const s = n - 0.44 + 0.36 * x * x + 0.12 * (v - 0.1) ** 2;
  if (s < -0.4 && v > -0.4) return dist();
  if ((s - 0.2) * 0.8 < dist()) {
    // Each leaf swells a little inside its outline, and dips where the one above it begins.
    const a = poly(ax, v, ELF_MASK), b = poly(ax, v, ELF_LEAF), c = poly(ax, v, ELF_SHAWL);
    const leaf = (d, over, h) => add(smax(d, max((s - h - 0.05 * smooth(0, 0.16, -d) + 0.1 * smooth(0.12, 0, over)) * 0.75, -0.4 - s, y - 0.98, 0.6 + 0.42 * y - z), 0.03), 0);
    leaf(c, b, -0.1); leaf(b, a, 0.02); leaf(a, 1, 0.12);
  }
  const o = ax < 0.8 && s < 0.4 ? poly(ax, v, ELF_OPEN) : 1;
  if (o < 0.3) carve(max(o, -0.2 - s), 0.02, 0);
  // Two leaves folded under the chin, and the point of the helm between them.
  if (v < -0.4) {
    const d = poly(ax, v, ELF_COLLAR);
    add(smax(max(d, -z, -1 - y, ax - 1), (n - 0.2 - 0.12 * smooth(0, 0.25, -d)) * 0.8, 0.04), 3);
    add(max((ax - 0.62 * (v + 1.2)) * 0.85, n - 0.25 + 0.6 * ax, -z, -0.4 - n), 0);
  }
  if (o < 0.3) {
    const a = ax - 0.36, t = s + 0.03 + 0.25 * x * x + 0.02 * smooth(0.38, 0.12, hypot(a, v - 0.1));
    if (o - 0.03 < dist()) {
      // Closed lids, cut off along the lashes, a slim nose, a small mouth over a narrow chin.
      add(max(o - 0.03, t * 0.9, -0.4 - s, (-0.86 - v + 0.6 * ax) * 0.85), 1);
      add(max(egg(a, v - 0.2 + 0.12 * a, s + 0.08, 0.25, 0.15, 0.15), o - 0.03, (0.12 - 0.12 * a + 1.3 * a * a - v) * 0.8), 1);
      melt(limb(x, v, t, 0, 0.2, -0.02, 0, -0.12, 0.09, 0.05, 0.07), 0.04, 1);
      melt(egg(x, v + 0.42, t + 0.05, 0.2, 0.17, 0.1), 0.05, 1);
      carve(max(abs(v + 0.4) - 0.026, ax - 0.15, -0.06 - t), 0.01, 1);
    }
  }
  if ((ax - 0.17) * 0.8 < dist()) {
    const d = poly(v, n, ELF_CREST), w = v < 0.9 ? 0.02 + 0.15 * smooth(0, 0.9, v) : 0.17 * (1 - ((v - 0.9) / 0.62) ** 2);
    add(max(d, (ax - min(w, 0.01 - 0.6 * d)) * 0.8), 0);
  }
  return dist();
}, { step: 0.6 });

// --- Jelly Key: 8-bit series, Enigma Path ------------------------------------------------------------------------------
// One room of a castle, built from little steps: rose window, knight, skeleton, and what runs under the floor.

model('3c148391', 'Jelly Key', '8-bit series – Enigma Path artisan keycaps (2024/12/11)', 'body frame brick rose petal pane arch pillar flame niche vine knight plume skeleton torch chest barrel water vault corner ledge slot', {
  corner: 'frame', ledge: 'body', slot: 'brick', brick: 'body', arch: 'body', pillar: 'body', vault: 'arch', pane: 'petal', niche: 'body', frame: 'body', rose: 'arch', petal: 'rose', vine: 'niche',
}, (x, Y, Z) => {
  // The scene leans back towards the far edge: y runs up it, z comes out of it.
  const y = Y * 0.9 + (Z - 0.68) * 0.435, z = (Z - 0.68) * 0.9 - Y * 0.435 + 1;
  begin();
  // The block, its corners cut in little steps.
  const p = floor(Z / 0.13) * 0.13, side = 1 - 0.1 * Z, e = max(abs(x) - side, abs(Y) - side, (abs(x) + abs(Y)) * 0.707 - 1.29 + 0.05 * (p - 0.5));
  add(max(e * 0.9, z - 1, -Z), 0);
  if (z > 0.62) {
    const u = x / 1.1, w = y / 1.1;
    paint(max(0.62 - w, 0.8 - z), 1);
    paint(max(min(max(0.5 - u, 0.3 - w), 0.86 - w), 0.8 - z), 19);
    // Room behind the window, niche to the right of it.
    const gable = max(abs(u + 0.13) - 0.4, w - 0.8 + abs(u + 0.13) * 0.62, -0.34 - w);
    carve(max(gable, 0.9 - z), 0.02, 5);
    const nook = max(rect(u - 0.64, w + 0.02, 0.17, 0.36, 0.06), 0.9 - z);
    carve(nook, 0.02, 9);
    // Tracery and glass.
    const g = u + 0.13, r = hypot(g, w - 0.24), a = atan2(w - 0.24, g);
    add(max(r - 0.36, abs(z - 0.94) - 0.04), 3);
    const k = a / (PI / 5), l = (k - round(k)) * (PI / 5) * r;
    add(max(disc(r - 0.21, l, 0.115, 0.05), abs(z - 0.96) - 0.05), 4);
    add(max(r - 0.05, abs(z - 0.96) - 0.05), 3);
    add(max(abs(abs(g) - 0.13) - 0.018, abs(w + 0.22) - 0.14, abs(z - 0.93) - 0.03), 3);
    // Arch round it on two pillars with fires on top.
    add(max(abs(gable + 0.03) - 0.05, 0.1 - w, abs(z - 1.0) - 0.1), 6);
    for (const c of [-0.56, 0.31]) {
      add(box(u - c, w - 0.02, z - 0.98, 0.075, 0.38, 0.13), 7);
      add(box(u - c, w - 0.42, z - 1.0, 0.1, 0.05, 0.14), 7);
      add(limb(u, w, z, c, 0.5, 1.1, c + 0.03, 0.66, 1.12, 0.085, 0.02), 8);
    }
    // Vines curling up the niche.
    add(tube(u, w, z, [0.62, -0.32, 0.95, 0.028, 0.72, -0.12, 0.95, 0.028, 0.58, 0.04, 0.95, 0.028, 0.7, 0.24, 0.95, 0.028]), 10);
    for (const [c, d] of [[0.57, -0.14], [0.71, 0.08]]) add(max(abs(hypot(u - c, w - d) - 0.055) - 0.024, abs(z - 0.95) - 0.035), 10);
    // Roof blocks, floor ledge, bricks.
    if (w > 0.7) add(box(every(u, 4, 0.36), w - 0.8, z - 1.02, 0.12, 0.035, 0.05), 2);
    add(box(u + 0.08, w + 0.4, z - 1.02, 0.78, 0.055, 0.1), 20);
    add(box(every(u + 0.1, 8, 0.16), w + 0.4, z - 1.05, 0.055, 0.03, 0.09), 21);
    for (const [c, d] of [[-0.68, -0.54], [-0.58, -0.62], [-0.7, -0.7], [0.38, -0.55], [0.64, -0.66]]) add(box(u - c, w - d, z - 1.0, 0.065, 0.03, 0.045), 2);
    // Two culverts with water standing in them.
    for (const c of [-0.38, 0.06]) {
      const d = max(abs(u - c) - 0.11, min(w + 0.62, 9)), o = min(d, hypot(u - c, w + 0.62) - 0.11);
      add(max(abs(o - 0.03) - 0.035, abs(z - 1.0) - 0.07, -0.88 - w), 18);
      carve(max(o, 0.84 - z), 0.01, 17);
    }
    // Knight: a helmet with a slotted visor, red plume and glove.
    add(box(u + 0.62, w + 0.17, z - 1.08, 0.16, 0.15, 0.17, 0.07), 11);
    if (material() === 11 && z > 1.1 && abs(w + 0.2) < 0.055 && abs(every(u + 0.6, 3, 0.09)) < 0.018) swell(-0.05);
    add(box(u + 0.64, w - 0.03, z - 1.12, 0.12, 0.05, 0.1, 0.04), 12);
    add(box(u + 0.8, w + 0.28, z - 1.06, 0.06, 0.07, 0.1, 0.03), 12);
    // Skeleton holding a light.
    add(box(u - 0.2, w + 0.08, z - 1.1, 0.1, 0.095, 0.12, 0.035), 13);
    if (material() === 13 && z > 1.15 && hypot(abs(u - 0.2) - 0.045, w + 0.08) < 0.027) swell(-0.06);
    add(box(u - 0.2, w + 0.25, z - 1.08, 0.025, 0.09, 0.07), 13);
    for (const d of [-0.21, -0.27]) add(box(u - 0.2, w - d, z - 1.08, 0.085, 0.014, 0.06), 13);
    add(limb(abs(u - 0.2), w, z, 0.03, -0.32, 1.08, 0.07, -0.38, 1.08, 0.025, 0.025), 13);
    add(limb(u, w, z, 0.42, -0.24, 1.14, 0.42, -0.1, 1.14, 0.05, 0.035), 14);
    // Chest and barrel.
    add(box(u - 0.62, w + 0.42, z - 1.05, 0.13, 0.12, 0.14, 0.02), 15);
    if (material() === 15 && z > 1.15 && rect(u - 0.62, w + 0.42, 0.085, 0.075, 0) < 0 && abs(w + 0.42) > 0.02) swell(-0.04);
    add(box(u - 0.36, w + 0.76, z - 0.98, 0.12, 0.05, 0.1, 0.03), 16);
  }
  return dist();
}, { step: 0.55, name: '8-bit series: Enigma Path', defaults: { knight: '#585c64', plume: '#cc2430', skeleton: '#ece4d0', chest: '#a4682c', flame: '#f07c1c', torch: '#f4a02c', barrel: '#cc4428', water: '#1c4448' } });

// --- okeydokey studio: Spook --------------------------------------------------------------------------------------------
// The same square animal as Stripes, playing ghost under a sheet.

model('7f6eed89', 'okeydokey studio', 'Spook', 'body eye cheek ear arm', { cheek: 'body', ear: 'body', arm: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.78, 0.14, 1.12, 0.3, 0.14), 0);
  swell(0.12 * smooth(0.1, 0.75, ax) * smooth(0.35, 0.85, v) * smooth(-0.8, 0.1, n));
  if (n > 0) {
    sink(disc(ax - 0.54, v - 0.66, 0.075, 0.075), 0.05, 3, 0.015);
    add(ball(ax - 0.35, v - 0.23, n - 0.28, 0.115), 1);
    raise(disc(ax - 0.63, v - 0.18, 0.09, 0.055), 0.008, 2, 0.01);
    carve(ball(ax - 0.07, v - 0.2, n - 0.3, 0.026), 0.012, 0);
  }
  // Sleeves hanging down the front, two folds in each, hems scalloped.
  if (y < -0.2) {
    const hem = 0.13 + 0.045 * cos((ax - 0.56) * 24), u = ax - 0.55 - 0.1 * (0.5 - z);
    raise(max(rect(u, 0, 0.29, 1, 0.02), z - 0.86, hem - z), 0.075, 4, 0.03);
    if (material() === 4 && dist() < 0.04 && abs(abs(u) - 0.1) < 0.02 && z < 0.62 && z > 0.36) swell(-0.03);
    carve(max(egg(every(u, 2, 0.26), y + 1.02, z - 0.08, 0.11, 0.09, 0.075)), 0.03, 4);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a' } });
