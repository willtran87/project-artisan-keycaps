// The next 40 sculpts, modelled by eye from archive photos like those in models8.js.
// The second half is in models15.js.

import './models13.js';
import {
  begin, add, melt, carve, paint, swell, dist, smax, smooth,
  ball, egg, box, limb, disc, rect, line, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, pointEar } from '../parts.js';
import { noise } from '../../render/noise.js';
import { model as sculpt, MORE, C, S, wedge } from './models2.js';
import { fuguEye, fuguPout, fuguThorns } from './models.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, floor, PI } = Math;

/** Adds a sculpt. Far from it, the distance to the box it fits in is all a ray needs. */
export const model = (id, maker, archive, mats, fallback, map, more) => sculpt(id, maker, archive, mats, fallback, (x, y, z) => {
  const d = box(x, y, z - 1.0, 1.24, 1.24, 1.2);
  return d > 0.35 ? d : map(x, y, z);
}, more);

/** Lift a shape drawn on the face h clear of whatever is there already. */
export const raise = (d, h, m, k = 0.03) => { const b = dist(); add(smax(d, b - h, k), m); };

/** Sink a shape drawn on the face h deep. */
export const sink = (d, h, m, k = 0.03) => { const b = dist(); carve(max(d, -b - h), k, m); };

// --- Nightcaps: Fugu v1.5 ----------------------------------------------------------------
// A pufferfish, puffed up and unhappy about it: a leaning pillow with the left eye wide open and round and the right one
// squinting under a straight heavy lid. A crown of fat thorns along the back, one at each cheek, a row of four low on the
// front, a small pursed mouth, and ribbed fins that stand out from the sides like ears.

const FUGU15_CROWN = [
  [-0.86, 0.5, 0.96, -0.2, 0.06, 0.13, 0.17], [-0.6, 0.82, 1.06, -0.1, 0.14, 0.2, 0.18], [-0.2, 0.9, 1.1, -0.02, 0.14, 0.22, 0.18], [0.22, 0.9, 1.1, 0.03, 0.14, 0.22, 0.18], [0.62, 0.82, 1.06, 0.1, 0.14, 0.2, 0.18], [0.86, 0.52, 0.96, 0.2, 0.08, 0.14, 0.17],
  [0.02, 0.62, 1.14, 0, 0.06, 0.22, 0.17], [0.44, 0.58, 1.12, 0.04, 0.06, 0.22, 0.16],
];
const FUGU15_LOW = [
  [-0.84, -0.16, 0.74, -0.24, -0.02, 0.1, 0.18], [0.84, -0.34, 0.68, 0.22, -0.08, 0.12, 0.17],
  [-0.62, -0.62, 0.6, -0.1, -0.22, 0.13, 0.17], [-0.18, -0.74, 0.56, -0.02, -0.24, 0.13, 0.17], [0.3, -0.74, 0.56, 0.04, -0.24, 0.13, 0.17],
  [-0.4, 0.92, 0.6, -0.03, 0.15, 0.08], [0.4, 0.92, 0.6, 0.03, 0.15, 0.08],
];
model('f80e68ed', 'Nightcaps', 'Fugu v1.5', 'body eye spike mouth fin', { spike: 'body', mouth: 'body', fin: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.88, 0.3, 0, 1.25), (z - 0.98 - 0.28 * y) * 0.95, 0.4), 0);
  if (dist() > 0.45) return dist() - 0.32;
  if (z > 0.1) melt(egg(x, y - 0.03, z - 0.68 - 0.26 * y, 0.88, 0.88, 0.42), 0.16, 0);
  if (ax > 0.7) {
    const p = ax - 0.72, q = (y - 0.1) * 0.77 + (z - 0.66) * 0.64, h = (z - 0.66) * 0.77 - (y - 0.1) * 0.64 + 0.2 * p, r = hypot(p, q), f = abs(cos(atan2(q, p) * 5));
    if (r < 0.7) melt(smax(r - 0.45 - 0.05 * f, abs(h) - 0.015 - 0.055 * f, 0.03), 0.03, 4);
  }
  if (z > 0.6) {
    fuguEye(-(x + 0.44), y - 0.3, 0.5, 0.31, 0.26, 0.21, 0.215, 0, 1);
    fuguEye(x - 0.42, y - 0.1, 0.12, 0.33, 0.17, 0.05, 0.175, 0, 1);
    fuguPout(x + 0.07, y + 0.22, 0.12, 0, 3);
  }
  melt(fuguThorns(x, y, z, y > 0.3 && z > 0.8 ? FUGU15_CROWN : FUGU15_LOW), 0.11, 2);
  return dist();
}, { step: 0.7 });

// --- Nightcaps: Dreaming Eggface v3 --------------------------------------------------------
// The Eggface asleep on a tall key: a long oval face over the whole top, the front left bare for painting.

model('30271caa', 'Nightcaps', 'Dreaming Eggface v3', 'body face lid lip', { face: 'body', lid: 'face', lip: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * 0.88 + Z * 0.475, n = Z * 0.88 - y * 0.475;
  begin();
  add(smax(cap(x, y, z, 0.76, 0.14, 0, 1.22), n - 0.42, 0.16), 0);
  if (n > 0) {
    const p = v - 0.1, lash = p - 0.09 - 0.9 * (ax - 0.3) ** 2;
    melt(egg(x, p, n - 0.36, 0.69 - 0.1 * smooth(0, -0.6, p), 0.74, 0.2), 0.05, 1);
    // Wide closed lids under soft brows, each ending in a line of lashes.
    carve(egg(ax - 0.3, p - 0.2, n - 0.64, 0.27, 0.16, 0.13), 0.08, 1);
    add(smax(egg(ax - 0.3, p - 0.16, n - 0.45, 0.22, 0.14, 0.11), -lash, 0.03), 2);
    melt(limb(ax, p, n, 0.08, 0.34, 0.52, 0.48, 0.36, 0.44, 0.04, 0.03), 0.08, 1);
    melt(limb(x, p, n, 0, 0.28, 0.52, 0, -0.04, 0.58, 0.04, 0.07), 0.09, 1);
    melt(egg(ax - 0.08, p + 0.06, n - 0.55, 0.06, 0.05, 0.05), 0.04, 1);
    // A full mouth.
    add(egg(x, p + 0.27, n - 0.53, 0.23, 0.05, 0.065), 3);
    add(egg(x, p + 0.36, n - 0.51, 0.19, 0.06, 0.075), 3);
  }
  return dist();
}, { step: 0.8 });

// --- Resin Party: Topre Fn+Esc Sets ------------------------------------------------------------
// Two plain keys for a Topre board. This is one of them.

model('52c7a49d', 'Resin Party', 'Topre Fn+Esc Sets', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.1, 0.05, 0.96), 0);
  paint(max(rect(x, y - 0.04, 0.68, 0.68, 0.12), 0.88 - z), 1);
  return dist();
});

// --- Sludgekidd: Goopi The Cat ---------------------------------------------------------------------
// A cat that has been into something. Its head is the whole key and melts over a square foot; fangs and tongue hang out.

model('851cace3', 'Sludgekidd', 'Goopi The Cat', 'body face ear eye goo tongue', { face: 'body', ear: 'face', eye: 'face', goo: 'face', tongue: 'goo' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.94, 0.2, 0, 0.34), 0);
  // The melted lower half, all runs and lumps.
  melt(smax(egg(x, y, z - 0.3, 1.0, 1.0, 0.85), z - 0.84, 0.2) - 0.035 * sin(atan2(y, x) * 11) * smooth(0.9, 0.6, z), 0.06, 0);
  if (z > 0.1) {
    pointEar(ax, y, z, 0.6, 0.34, 1.1, 0.34, 0.52, 0.16, 2, 1);
    const head = egg(x, v - 0.08, n - 0.02, 0.95, 0.86, 0.66);
    add(head, 1);
    if (head > 0.45) return min(dist(), head - 0.25); // the features stay close to the head
    if (n < -0.1) return dist();
    melt(limb(ax, v, n, 0.14, 0.76, 0.32, 0.11, 0.52, 0.54, 0.12, 0.08), 0.06, 1);
    melt(limb(ax, v, n, 0.42, 0.76, 0.32, 0.34, 0.52, 0.54, 0.12, 0.08), 0.06, 1);
    // One eye is having a worse day than the other.
    for (const [a, b, r] of [[-0.42, 0.18, 0.26], [0.43, 0.18, 0.22]]) {
      melt(hypot(hypot(x - a, v - b) - r, n - 0.57) - 0.065, 0.05, 1);
      add(egg(x - a, v - b, n - 0.5, r * 0.94, r * 0.94, 0.21), 3);
      sink(hypot(x - a * 0.95, v - b) - 0.05, 0.05, 3, 0.02);
    }
    // Nose on a fat muzzle, a gaping mouth under it.
    melt(egg(ax - 0.25, v + 0.26, n - 0.58, 0.29, 0.18, 0.2), 0.05, 1);
    add(egg(x, v + 0.1, n - 0.76, 0.12, 0.08, 0.08), 1);
    for (const [a, b, r] of [[-0.42, -0.7, 0.085], [-0.2, -0.6, 0.065], [0.42, -0.7, 0.085]]) add(limb(x, v, n, a, -0.36, 0.62, a, b, 0.58, r, r * 0.4), 4);
    add(limb(x, v, n, 0.1, -0.42, 0.58, 0.12, -0.66, 0.64, 0.15, 0.14), 5);
  }
  return dist();
}, { step: 0.7 });

// --- Artkey: Voodoo --------------------------------------------------------------------------------------
// Badly stitched, and the tongue will not stay in: it fills the lower slit and flops over the left cheek.

model('19255d43', 'Artkey', 'Voodoo', 'body slit eye tongue stitch', { tongue: 'body', stitch: 'body', eye: 'tongue' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 1.0, 0.4, 1.2, 0.44, 0.3), hypot(x * 0.84, y * 0.84, z * 0.4) - 1.0, 0.2), 0);
  if (n > 0) {
    // Two slits that meet on the left: an eye in the upper one, a mouth in the lower.
    const up = 0.4 - 0.1 * x - 0.24 * x * x, lo = -0.14 - 0.3 * x;
    const eyeSlit = max(abs(v - up) - 0.05 - 0.15 * smooth(-0.3, 0.42, x) * smooth(0.95, 0.6, x), abs(x - 0.02) - 0.8);
    const mouth = max(abs(v - lo) - 0.2 + 0.1 * abs(x), abs(x) - 0.8);
    sink(eyeSlit, 0.2, 1, 0.05);
    sink(mouth, 0.2, 1, 0.05);
    add(egg(x - 0.46, v - 0.32, n - 0.42, 0.15, 0.13, 0.13), 2);
    // Lip between them.
    melt(tube(x, v, n, [-0.68, 0.2, 0.4, 0.05, -0.2, 0.22, 0.5, 0.08, 0.3, 0.08, 0.48, 0.09, 0.78, -0.1, 0.32, 0.05]), 0.05, 0);
    // The tongue: a fat drop, its tip curled up.
    const t = (x + 0.06) * 0.97 - (v + 0.3) * 0.26, u = (v + 0.3) * 0.97 + (x + 0.06) * 0.26;
    melt(egg(t, u + 0.08 * t, n - 0.46, 0.68, 0.31 - 0.2 * smooth(-0.1, 0.65, t), 0.25), 0.04, 3);
    melt(egg(x + 0.66, v + 0.38, n - 0.54, 0.25, 0.23, 0.2), 0.07, 3);
    // Stitches across the outer edge of each, thick as staples.
    const k = 0.25, i = Math.round(x / k), w = i * k, s = x - w;
    if (abs(i) < 4) {
      const a = 0.4 - 0.1 * w - 0.24 * w * w + 0.06, b = min(-0.14 - 0.3 * w - 0.2, i < 1 ? -0.62 : i < 2 ? -0.52 : 0);
      if (i < 1 || i > 2) raise(rect(s - 0.15 * (v - a), v - a, 0.062, 0.17, 0.04), 0.09, 4);
      if (i > -3) raise(rect(s + 0.15 * (v - b), v - b, 0.062, 0.14, 0.04), 0.09, 4);
    }
  }
  return dist();
}, { step: 0.7, defaults: { slit: '#19171b' } });

// --- Bad and Booj Keys: Daffy v2 ------------------------------------------------------------------------------
// A duck in a very bad temper. The key is its head: square crown, brows like a V, and a bill as wide as the key.

model('42b4891b', 'Bad and Booj Keys', 'Daffy v2', 'body bill eye pupil brow', { brow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.14, 0.36, 0.2), 0);
  if (z > 0.9) melt(limb(x, y, z, 0.0, 0.32, 1.08, 0.16, 0.24, 1.2, 0.1, 0.05), 0.08, 0);
  if (n > -0.3) {
    add(egg(ax - 0.44, v + 0.03, n - 0.32, 0.28, 0.25, 0.18), 2);
    paint(max(disc(ax - 0.39, v + 0.05, 0.13, 0.14), 0.2 - n), 3);
    // Brows driven down to the middle.
    melt(tube(ax, v, n, [0.0, 0.02, 0.44, 0.13, 0.34, 0.24, 0.44, 0.13, 0.74, 0.36, 0.22, 0.11]), 0.06, 4);
    // The bill slopes out over the front edge and droops at the corners.
    const p = y + 0.5, q = z - 0.7 + 0.3 * x * x, t = -0.86 * p - 0.51 * q, s = 0.86 * q - 0.51 * p;
    melt(egg(x, t - 0.14, s, 1.0, 0.54, 0.17), 0.03, 1);
    melt(limb(x, t, s, 0, -0.3, 0.02, 0, 0.3, 0.08, 0.15, 0.12), 0.14, 1);
    add(egg(x, y + 0.7, z - 0.2, 0.84, 0.42, 0.17), 1);
    carve(ball(ax - 0.12, t + 0.02, s - 0.22, 0.05), 0.02, 1);
  }
  return dist();
}, { step: 0.7, defaults: { bill: '#dc6c24', eye: '#f1efec', pupil: '#17151a' } });

// --- Jelly Key: Night Hunter -------------------------------------------------------------------------------------
// The bulldog of the Dream Walkers: a skull set well back, small eyes slanting up under a heavy brow, a short flat
// muzzle, and a great underbite. The lower lip juts out over the front feet with a grin of bold teeth behind it.

model('79d6091b', 'Jelly Key', 'The Dream Walkers – Night Hunter (2022/06/18)', 'body mask face rim eye pupil jaw tooth ear nose foot', { mask: 'body', rim: 'face', ear: 'mask', nose: 'pupil', foot: 'body', jaw: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, rise = 0.12 * y;
  const room = box(x, y + 0.09, z - 0.83, 1.05, 1.12, 0.84);
  if (room > 0.12) return room;
  begin();
  add(cap(x, y, z, 0.96, 0.26, 0, 0.62), 0);
  // The jaw climbs towards the back. Its lip is a scoop, the teeth stand close under the muzzle.
  paint(0.42 + rise - z, 6);
  melt(egg(x, y + 0.72, z - 0.44, 0.84, 0.46, 0.26), 0.08, 6);
  carve(egg(x, y + 0.34, z - 0.74, 0.7, 0.42, 0.24), 0.05, 6);
  const u = every(x, 6, 0.26), i = x - u;
  add(box(u, y + 0.88 - 0.4 * i * i, z - 0.74 - 0.12 * i * i, 0.118, 0.095, 0.2, 0.085), 7);
  add(egg(ax - 0.87, every(y + 0.24, 3, 0.27), z - 0.76 - rise, 0.11, 0.125, 0.19), 7);
  if (z > 0.6) {
    // Skull, with small ears folded back.
    add(egg((ax - 0.82) * 0.9 - (z - 1.3) * 0.4, y - 0.64, (z - 1.3) * 0.9 + (ax - 0.82) * 0.4, 0.09, 0.16, 0.2), 8);
    add(smax(smax(box(x, y - 0.2, z - 1.06, 0.92, 0.78, 0.52, 0.48), egg(x, y - 0.2, z - 0.94, 1.06, 0.98, 0.64), 0.14), 0.92 + rise - z, 0.08), 1);
    // Muzzle, jowls and nose, all kept clear of the teeth.
    melt(egg(x, y + 0.4, z - 1.12, 0.44, 0.3, 0.24), 0.1, 2);
    melt(egg(ax - 0.27, y + 0.5, z - 1.04, 0.28, 0.17, 0.19), 0.05, 2);
    add(egg(x, y + 0.64, z - 1.22, 0.16, 0.1, 0.1), 9);
    if (n > 0.2) {
      const p = (ax - 0.43) * 0.87 - (v - 0.36) * 0.49, q = (v - 0.36) * 0.87 + (ax - 0.43) * 0.49;
      raise(disc(p, q, 0.2, 0.29), 0.035, 3, 0.05);
      raise(disc(p, q, 0.14, 0.22), 0.05 + 0.06 * max(0, 1 - (p * p) / 0.02 - (q * q) / 0.05), 4, 0.04);
      paint(max(disc(p + 0.02, q + 0.02, 0.07, 0.12)), 5);
      // The brow comes down over the inner half of each eye.
      const b = dist();
      add(smax(line(ax, v, 0.04, 0.36, 0.66, 0.64, 0.12), b - 0.13 * smooth(0.2, 0.5, n), 0.13), 1);
    }
  }
  // Front feet at the corners.
  add(egg(ax - 0.78, y + 0.92, z - 0.14, 0.24, 0.2, 0.16), 10);
  for (const t of [0.63, 0.78, 0.93]) add(egg(ax - t, y + 1.06, z - 0.1, 0.085, 0.1, 0.11), 10);
  return dist();
}, { name: 'The Dream Walkers: Night Hunter', step: 0.7, defaults: { eye: '#f1efec', pupil: '#17151a', tooth: '#f1ece0' } });

// --- Nightcaps: Wormwood -----------------------------------------------------------------------------------------------
// A soft key cut from a knotty log: three shallow swirls on top, one of them big, and growth layers down the sides.

const KNOTS = [[0.31, 0.36, 1], [-0.44, 0.04, 1.35], [0.05, -0.48, 1.35]];

model('e4843e20', 'Nightcaps', 'Wormwood', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.2, 0.02, 1.08), 0);
  if (dist() < 0.05) {
    let d = 9;
    for (const [a, b, k] of KNOTS) d = min(d, hypot(x - a, y - b) * k);
    const grain = 1.6 * noise(x * 2.4, y * 2.4, z * 2.4, 5), side = smooth(1.0, 0.9, z);
    swell(0.008 * sin(d * 40 + grain) * (1 - side) + 0.012 * sin(z * 34 + 3 * grain) * side - 0.004);
  }
  return dist();
}, { step: 0.75 });

// --- Nubbinator: Dolly v2/FN Sets ----------------------------------------------------------------------------------------
// A shaggy little devil, all head, with a crooked smile. The plain key it came with is left out.

model('3cf894e0', 'Nubbinator', 'Dolly v2/FN Sets', 'body face horn eye', { face: 'body', horn: 'face', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const room = box(x, y, z - 0.81, 1.03, 1.03, 0.82);
  if (room > 0.12) return room; // it fits in a small box: no need to look closer from outside
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.5, 1.1, 0.24, 0.3), egg(x, y, z - 0.3, 1.14, 1.14, 0.86), 0.14), 0);
  if (n > -0.5) {
    // Fat horns with a twist in them.
    add(tube(ax, v, n, [0.52, 0.56, 0.06, 0.24, 0.6, 0.8, 0.2, 0.19, 0.62, 1.02, 0.4, 0.05]) - 0.022 * sin((v + n * 0.6 + ax * 0.4) * 30), 2);
    // Ears like cup handles.
    add(hypot(disc(ax - 0.84, v + 0.04, 0.1, 0.24), n - 0.1) - 0.055, 1);
    melt(egg(x, v + 0.2, n - 0.02, 0.78 - 0.06 * v, 0.96, 0.53), 0.04, 1);
    // Brow over round eyes, a broad nose with wide nostrils.
    melt(limb(ax, v, n, 0.0, 0.44, 0.46, 0.48, 0.4, 0.36, 0.09, 0.07), 0.08, 1);
    carve(egg(ax - 0.31, v - 0.17, n - 0.58, 0.2, 0.17, 0.14), 0.05, 1);
    add(egg(ax - 0.31, v - 0.17, n - 0.41, 0.18, 0.15, 0.1), 3);
    melt(limb(x, v, n, 0, 0.34, 0.46, 0, -0.06, 0.62, 0.07, 0.13), 0.08, 1);
    melt(egg(ax - 0.18, v + 0.12, n - 0.58, 0.14, 0.12, 0.12), 0.05, 1);
    carve(egg(ax - 0.14, v + 0.19, n - 0.7, 0.08, 0.06, 0.09), 0.03, 1);
    // The smile goes up on one side only.
    const w = v + 0.56 - 0.14 * smooth(0, 0.5, x) - 0.24 * x * x;
    melt(egg(x, v + 0.52, n - 0.36, 0.54, 0.24, 0.2), 0.08, 1);
    carve(max(abs(w) - 0.045, abs(x - 0.02) - 0.46, 0.2 - n), 0.04, 1);
    melt(tube(x, w, n, [-0.4, -0.09, 0.42, 0.04, 0, -0.1, 0.53, 0.06, 0.42, -0.08, 0.4, 0.04]), 0.04, 1);
  }
  // Fur, thickest on the back and under the chin.
  if (dist() < 0.05) swell(0.035 * (noise(x * 13, y * 13, z * 6, 3) - 0.5) * smooth(-0.1, -0.7, n > 0.1 ? v : -1));
  return dist();
}, { step: 0.65 });

// --- Phage Caps: Damnation ----------------------------------------------------------------------------------------------------
// A tall key, its top leaning forward, with an upturned cross that runs down over its front edge, and a six-pointed star in one stroke over that.

const HEX = [0, 0.36, 0.3, -0.15, -0.3, 0.17, 0, -0.34, 0.3, 0.17, -0.3, -0.15, 0, 0.36];

model('be8e35bb', 'Phage Caps', 'Damnation (Phage x Death Caps)', 'body top cross star', { top: 'body', cross: 'body' }, (x, y, z) => {
  const q = z * (1 - 0.2 * y); // the top leans towards the typist
  begin();
  add(cap(x, y, q, 0.7, 0.1, 0, 1.2) * 0.92, 0);
  if (q > 0.7) {
    const w = y - 0.04, s = w - 0.1;
    paint(max(rect(x, w, 0.66, 0.66, 0.1), 1.1 - q), 1);
    raise(min(rect(x, w + 0.08, 0.11, 0.7, 0.01), rect(x, w + 0.38, 0.44, 0.1, 0.01)), 0.045, 2, 0.015);
    if (q > 1) {
      let d = 9;
      for (let i = 0; i < 12; i += 2) d = min(d, line(x * 0.84, s * 0.93, HEX[i], HEX[i + 1], HEX[i + 2], HEX[i + 3], 0.05));
      add(slab(d, q, 1.04, 1.32, 0.02) * 0.92, 3);
    }
  }
  return dist();
}, { step: 0.75, defaults: { star: '#1a181c' } });

// --- 8o8keys: TT v2 --------------------------------------------------------------------------------------------------------------
// A tired little bear whose eyes have started to run. Its front hangs down like a sheet with four soft scallops.

model('703c7487', '8o8keys', 'TT v2', 'body face eye pupil drip beard ear', { face: 'body', beard: 'face', ear: 'body', drip: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.06, 0.14, 0.16), 0);
  if (n > -0.4) {
    // Ears folded over the back corners.
    add(egg((ax - 0.78) * 0.9 - (v - 0.76) * 0.4, (v - 0.76) * 0.9 + (ax - 0.78) * 0.4, n - 0.06, 0.24, 0.17, 0.18), 6);
    // The sheet.
    const u = every(x, 4, 0.36) / 0.18, hem = -v - 0.72 - 0.09 * (1 - u * u);
    melt(smax(smax(ax - 0.76, max(n - 0.25 + 0.03 * u * u * smooth(-0.3, -0.7, v), z - 1.03, y - 0.82), 0.2), hem, 0.09), 0.05, 0);
    paint(max(rect(x, v, 0.74, 0.92, 0.24), hem - 0.04, 0.05 - n), 1);
    if (v < -0.36 - 0.05 * sin(x * 9)) paint(max(ax - 0.76, hem - 0.04, 0.02 - n), 5);
    for (const [a, b, p, q] of [[-0.33, 0.4, 0.21, 0.27], [0.32, 0.29, 0.2, 0.21]]) {
      const s = a < 0 ? -1 : 1, f = v - b + q * 0.62, g = x - a - s * 0.03;
      add(egg(x - a, v - b, n - 0.23, p, q, 0.13), 2);
      paint(max(disc(x - a - 0.06, v - b - 0.06, 0.085, 0.09), 0.2 - n), 3);
      // A heavy bag under each, brimming over on the outside.
      add(smax(egg(g, f, n - 0.25, 0.3, 0.22, 0.16), f + 0.02 - 1.5 * g * g, 0.04), 4);
      melt(limb(x, f, n, a + s * 0.1, -0.12, 0.3, a + s * 0.11, -0.48, 0.27, 0.075, 0.095), 0.06, 4);
    }
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#f1efec' } });

// --- Artkey: Sphynix -----------------------------------------------------------------------------------------------------------------
// A hairless cat under a pair of headphones. Its face is the whole key, muzzle almost down on the desk, big ears at the
// back corners, cans at the cheeks and the cable looped under the chin.

model('846322fe', 'Artkey', 'Sphynix', 'body face ear eye pupil nose muzzle phone knob paw jewel', { muzzle: 'face', nose: 'face', phone: 'body', knob: 'phone', paw: 'face', jewel: 'knob' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.34, 1.06, 0.18, 0.26), 0);
  // Headphones: band over the back of the head, cans, cable.
  add(tube(ax, y, z, [0.94, -0.1, 0.74, 0.08, 0.84, 0.5, 1.0, 0.1, 0, 0.7, 1.12, 0.11]), 7);
  add(egg(x, y - 0.56, z - 1.24, 0.22, 0.17, 0.14), 10);
  add(egg(ax - 0.81, v + 0.28, n - 0.26, 0.2, 0.36, 0.28), 7);
  add(egg(ax - 0.91, v + 0.28, n - 0.33, 0.14, 0.22, 0.2), 8);
  add(tube(ax, y, z, [0.88, -0.62, 0.4, 0.08, 0.54, -0.93, 0.26, 0.08, 0, -1.02, 0.2, 0.08]), 7);
  melt(egg(ax - 0.68, y + 0.68, z - 0.1, 0.32, 0.34, 0.24), 0.12, 9);
  if (z > 0.1) {
    pointEar(ax, y, z, 0.58, 0.24, 1.0, 0.4, 0.64, 0.3, 1, 2);
    // Broad wrinkled brow, long nose, square muzzle.
    melt(egg(x, v - 0.02, n + 0.04, 0.84, 0.9, 0.58), 0.04, 1);
    if (dist() < 0.05 && v > 0.2) swell(0.008 * sin((v - 0.4 * ax) * 40) * smooth(0.55, 0.25, ax));
    melt(egg(x, v + 0.54, n - 0.4, 0.44, 0.34, 0.3), 0.1, 6);
    melt(limb(x, v, n, 0, 0.26, 0.42, 0, -0.32, 0.6, 0.13, 0.12), 0.14, 1);
    // Slanted eyes under a frown.
    carve(egg(ax - 0.42, v - 0.0, n - 0.58, 0.23, 0.14, 0.14), 0.07, 1);
    add(egg((ax - 0.42) * 0.95 + (v + 0.02) * 0.3, (v + 0.02) * 0.95 - (ax - 0.42) * 0.3, n - 0.4, 0.185, 0.13, 0.1), 3);
    paint(max(disc(ax - 0.4, v + 0.02, 0.05, 0.11), 0.34 - n), 4);
    melt(limb(ax, v, n, 0.12, 0.08, 0.52, 0.62, 0.24, 0.32, 0.06, 0.05), 0.06, 1);
    add(egg(x, v + 0.4, n - 0.69, 0.145, 0.1, 0.08), 5);
    carve(max(abs(v + 0.62 - 0.35 * ax) - 0.016, ax - 0.3, 0.3 - n), 0.02, 6);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#e8d04c', pupil: '#17151a' } });

// --- BKM Caps: War Face -----------------------------------------------------------------------------------------------------------------
// Show me your war face: a soft pillow, eyes out at the edges in heavy rings, rivets for brows and gritted teeth.

model('9d9849fb', 'BKM Caps', 'War Face', 'body ring eye pupil stud tooth', { ring: 'body', eye: 'body', stud: 'body', tooth: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.4, 1.06, 0.16, 0.3), 0);
  if (n > -0.2) {
    melt(hypot(hypot(ax - 0.63, v - 0.17) - 0.245, n - 0.16) - 0.105, 0.04, 1);
    add(ball(ax - 0.63, v - 0.17, n - 0.12, 0.225), 2);
    paint(max(hypot(ax - 0.62, v - 0.17) - 0.1, 0.24 - n), 3);
    // Rivets over the brow and one on each cheek.
    for (const [a, b, r] of [[0.27, 0.5, 0.115], [0.49, 0.7, 0.145], [0.78, 0.72, 0.165], [0.72, -0.52, 0.17]]) add(egg(ax - a, v - b, n - (b < 0 ? 0.17 : a > 0.7 ? 0.07 : 0.13), r, r, 0.1), 4);
    // Nose.
    melt(limb(x, v, n, 0, 0.5, 0.12, 0, 0.0, 0.26, 0.08, 0.12), 0.1, 0);
    melt(egg(ax - 0.14, v + 0.02, n - 0.18, 0.1, 0.09, 0.1), 0.05, 0);
    // Teeth, clenched, in a mouth that turns down.
    const w = v + 0.44 + 0.34 * x * x;
    melt(hypot(max(rect(x, w, 0.4, 0.14, 0.1), 0), n - 0.14) - 0.075, 0.05, 0);
    add(smax(rect(x, w, 0.39, 0.135, 0.08), n - 0.25, 0.05), 5);
    carve(max(min(abs(w) - 0.014, 0.056 - abs(every(x, 6, 0.13))), 0.18 - n, rect(x, w, 0.4, 0.14, 0.05)), 0.015, 5);
    // Folds beside the mouth.
    melt(tube(ax, v, n, [0.24, -0.08, 0.14, 0.05, 0.5, -0.26, 0.1, 0.06, 0.56, -0.6, 0.06, 0.05]), 0.08, 0);
  }
  return dist();
}, { step: 0.7, defaults: { pupil: '#17151a' } });

// --- Booper-Omniclectic: Monkey -----------------------------------------------------------------------------------------------------------
// A chimp looking up at you from a plain skirt of a key: deep round sockets, saucer ears, and a muzzle as wide as its skull.

model('7dcf60a5', 'Booper-Omniclectic', 'Monkey', 'body face muzzle eye ring brain', { face: 'body', muzzle: 'face', eye: 'face', ring: 'eye', brain: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.56, 0.06, 0, 0.94), 0);
  if (n > -0.5) {
    add(egg((ax - 0.76) * 0.94 - (n - 0.1) * 0.34, v - 0.12, (n - 0.1) * 0.94 + (ax - 0.76) * 0.34, 0.22, 0.34, 0.12), 1);
    carve(egg(ax - 0.8, v - 0.12, n - 0.24, 0.12, 0.24, 0.1), 0.04, 1);
    melt(egg(x, v - 0.32, n - 0.12, 0.66, 0.62, 0.5), 0.08, 1);
    paint(max(0.58 - v, hypot(x, v - 0.6) - 0.5), 5);
    // One heavy brow over both sockets, ringed eyes.
    melt(tube(ax, v, n, [0, 0.42, 0.56, 0.08, 0.28, 0.56, 0.48, 0.09, 0.54, 0.36, 0.38, 0.08]), 0.07, 1);
    carve(egg(ax - 0.25, v - 0.29, n - 0.68, 0.22, 0.21, 0.17), 0.06, 1);
    add(ball(ax - 0.24, v - 0.27, n - 0.46, 0.155), 3);
    if (n > 0.5) paint(abs(hypot(ax - 0.24, v - 0.27) - 0.06) - 0.03, 4);
    // Muzzle, flat nose and a long level mouth.
    melt(egg(x, v + 0.36, n - 0.28, 0.6, 0.48, 0.46), 0.08, 2);
    melt(limb(x, v, n, 0, 0.18, 0.56, 0, -0.06, 0.66, 0.08, 0.12), 0.06, 2);
    carve(egg(ax - 0.065, v + 0.1, n - 0.78, 0.04, 0.035, 0.05), 0.02, 2);
    carve(max(abs(v + 0.5 - 0.22 * x * x) - 0.022, ax - 0.44, 0.3 - n), 0.04, 2);
  }
  return dist();
}, { step: 0.7 });

// --- Crystal Pieces: Batonion ---------------------------------------------------------------------------------------------------------------
// The good dog again, working nights.

/** A dog in a cowl, a visor, a cape and a suit. badge(x, v) draws what is on its chest. */
export const heroDog = (x, y, z, badge) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.28, 1.0, 0.06, 0.26), 5);
  if (n > -0.6) {
    // Shoulders wrapped in the cape.
    add(egg(ax - 0.6, v - 0.04, n + 0.02, 0.38, 0.4, 0.34), 8);
    add(egg(x, v + 0.42, n - 0.04, 0.84, 0.54, 0.46), 5);
    if (dist() < 0.05 && v < 0 && ax < 0.7) carve(max(abs(ax - 0.5 - 0.3 * v) - 0.012, 0.1 - n), 0.02, 5);
    // Cowl with short pointed ears.
    pointEar(ax, y, z, 0.46, 0.46, 1.14, 0.2, 0.4, 0.1, 0, 0);
    add(egg(x, v - 0.38, n - 0.08, 0.7, 0.56, 0.46), 0);
    add(egg(x, v - 0.16, n - 0.18, 0.58, 0.42, 0.42), 1);
    paint(max(0.3 - v - 0.5 * x * x, egg(x, v - 0.16, n - 0.18, 0.62, 0.46, 0.46)), 0);
    add(smax(rect(x, v - 0.4 - 0.05 * x * x, 0.58, 0.17, 0.06), abs(n - 0.45 + 0.34 * x * x) - 0.16, 0.05), 2);
    // Muzzle, open mouth, tongue.
    add(egg(ax - 0.12, v - 0.06, n - 0.6, 0.155, 0.12, 0.11), 1);
    add(egg(x, v - 0.17, n - 0.69, 0.125, 0.09, 0.085), 3);
    add(egg(x, v + 0.08, n - 0.58, 0.08, 0.1, 0.06), 4);
    add(slab(badge(x, v + 0.34), n, 0.3, 0.55, 0.02), 6);
    // Fat paws over the edge.
    for (const a of [0.32, 0.72]) for (const b of [-0.085, 0, 0.085]) add(egg(ax - a - b, v + 0.76, n - 0.4 + 0.3 * a * a, 0.064, 0.13, 0.13), 7);
  }
  return dist();
};
export const HERO = ['body face visor nose tongue suit badge paw cape', { paw: 'face', suit: 'body', cape: 'suit' }];

const bat = (x, w) => {
  const a = abs(x), top = w - 0.09 + 0.1 * smooth(0.05, 0.16, a) - 0.18 * smooth(0.02, 0, abs(a - 0.045)) * 0.4;
  return max(top, a - 0.4 - 0.4 * w, -w - 0.17 + 0.07 * abs(sin(a * 14)) + 0.24 * a);
};

model('e8f302cd', 'Crystal Pieces', 'Batonion', ...HERO, (x, y, z) => heroDog(x, y, z, bat), { step: 0.65, defaults: { face: '#f1efec', nose: '#17151a', tongue: '#d83c2c' } });

// --- Deathcaps: Oculon --------------------------------------------------------------------------------------------------------------------------
// One big eye in a key wrapped up in bands of skin: they arch over it like a brow and sweep down below it from the right.

model('dc56168f', 'Deathcaps', 'Oculon', 'body eye pupil', { eye: 'body', pupil: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, a = x - 0.06, b = v - 0.24;
  begin();
  add(wedge(x, y, z, 0.9, 0.34, 1.12, 0.3, 0.3), 0);
  if (dist() < 0.12) {
    const above = hypot(a * 0.8, b + 0.1), fan = (b - 0.1 + 0.18 * x * x) / (3.2 - x), t = smooth(-0.2, 0.05, b + 0.2 * x);
    const f = abs(sin(above * 12 + 0.6)) * t * smooth(1.15, 0.8, above) + abs(sin(fan * 31 + 0.8 * noise(x * 2, y * 2, z * 2, 4))) * (1 - t);
    swell((0.08 * f - 0.05) * smooth(-1.1, -0.2, n) * smooth(0, 0.3, z));
  }
  if (n > 0) {
    // Lids, the ball between them, and a deep pupil.
    const lid = max(hypot(a, b + 0.32) - 0.62, hypot(a, b - 0.32) - 0.6);
    melt(hypot(lid - 0.05, n - 0.34) - 0.075, 0.05, 0);
    carve(max(lid, 0.24 - n), 0.05, 1);
    add(smax(egg(a, b, n - 0.2, 0.6, 0.4, 0.23), lid - 0.02, 0.03), 1);
    paint(max(hypot(a - 0.02, b) - 0.15, 0.2 - n), 2);
    carve(ball(a - 0.02, b, n - 0.48, 0.12), 0.03, 2);
  }
  return dist();
}, { step: 0.6 });

// --- Klaykaps: Kuma-o-nigiri ---------------------------------------------------------------------------------------------------------------------
// A rice-ball bear hugging its own seaweed: a pale muzzle high up between wide eyes, thin arms straight across.

model('ff8dc2a6', 'Klaykaps', 'Kuma-o-nigiri', 'body nori nose eye muzzle arm ear', { muzzle: 'body', arm: 'body', eye: 'nose', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.18, 1.08, 0.2, 0.18), 0);
  if (n > -0.4) {
    // Round ears on the top edge.
    add(egg(ax - 0.46, v - 0.78, n - 0.12, 0.2, 0.19, 0.17), 0);
    paint(max(disc(ax - 0.46, v - 0.78, 0.13, 0.12), 0.18 - n), 6);
    // Nori down the front.
    raise(rect(x, v + 0.56, 0.5, 0.74, 0.04), 0.045, 1);
    // Muzzle, nose, eyes set wide.
    add(egg(x, v - 0.5, n - 0.16, 0.3, 0.24, 0.17), 4);
    add(egg(x, v - 0.61, n - 0.29, 0.135, 0.095, 0.08), 2);
    add(egg(ax - 0.56, v - 0.42, n - 0.17, 0.095, 0.095, 0.08), 3);
    // Stubby arms.
    add(limb(ax, v, n, 0.88, -0.12, 0.08, 0.4, -0.12, 0.25, 0.1, 0.105), 5);
  }
  return dist();
}, { step: 0.75, defaults: { nori: '#17171b', nose: '#17151a' } });

// --- Tokkipee: WASD and Arrow Sets ------------------------------------------------------------------------------------------------------------------
// Four plain keys for the left hand. This is one of them.

model('e37def6d', 'Tokkipee', 'WASD and Arrow Sets (MX)', 'body top', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.1, 0.06, 1.08), 0);
  paint(max(rect(x, y - 0.04, 0.63, 0.63, 0.12), 0.98 - z), 1);
  return dist();
});

// --- Clack Factory: 420s --------------------------------------------------------------------------------------------------------------------------------
// A tall key with a leaf cut into it: seven slim leaflets on a stalk, nearly as big as the top.

const LEAF = [[0, 0.74, 0.068], [0.58, 0.68, 0.066], [1.2, 0.54, 0.056], [1.95, 0.3, 0.042]];
const leaf = (x, w) => {
  const a = abs(x); let d = line(a, w, 0, 0, 0, -0.24, 0.026);
  for (const [t, len, r] of LEAF) { const p = a * sin(t) + w * cos(t), q = a * cos(t) - w * sin(t); const u = p / len; if (u > 0 && u < 1.2) d = min(d, abs(q) - r * (1 - (2.1 * u - 1.1) ** 2)); }
  return d;
};

model('952b6b3b', 'Clack Factory', '420s', 'body leaf rim', { leaf: 'body', rim: 'leaf' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.16, 0.05, 1.2), 0);
  if (z > 0.9) {
    const d = leaf(x * 0.93, (y + 0.17) * 0.93);
    if (d < 0.05) { paint(d - 0.042, 2); paint(d + 0.002, 1); swell(-0.025 * smooth(0.03, 0.0, d)); }
  }
  return dist();
}, { step: 0.8 });

// --- Gothcaps: Sunken Hellcap ----------------------------------------------------------------------------------------------------------------------------
// The pentacle again, in low relief under a skin of clear resin.

const POINTS = [0, 1, 2, 3, 4].map((i) => { const a = PI / 2 + (i * 4 * PI) / 5; return [0.52 * cos(a), 0.52 * sin(a)]; });

model('4142e22d', 'Gothcaps', 'Sunken Hellcap', 'body top seal', { top: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.1, 0, 1.1), 0);
  if (z > 0.7) {
    const w = y - 0.04, r = hypot(x, w);
    paint(max(rect(x, w, 0.72, 0.72, 0.12), 0.84 - z), 1);
    let d = abs(r - 0.56) - 0.05;
    for (let i = 0; i < 5; i++) { const [ax, ay] = POINTS[i], [bx, by] = POINTS[(i + 1) % 5]; d = min(d, line(x, w, ax, ay, bx, by, 0.045)); }
    if (z > 1.0) raise(d, 0.04, 2, 0.015);
  }
  return dist();
}, { step: 0.85, defaults: { seal: '#1a181c' } });
