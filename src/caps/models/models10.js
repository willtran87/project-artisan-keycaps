// Twenty more sculpts, modelled by eye from archive photos like those in models8.js.

import {
  begin, add, melt, carve, paint, swell, dist, smax, smin, clamp, smooth,
  ball, egg, box, limb, ring, disc, rect, line, poly, slab, cap, tube, coil,
} from '../../render/sdf.js';
import { every, square } from '../parts.js';
import { noise } from '../../render/noise.js';
import { model, C, S, wedge } from './models2.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, PI } = Math;

// --- Bro Caps: BroBot -------------------------------------------------------------------
// A robot's helmeted head lying back on a low plain base, with a tall slatted crest and two antennas.

model('4ec18040', 'Bro Caps', 'BroBot - BBV1', 'body eye', { }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.76, 0.02, 0, 0.64), 0);
  // The helmet; every plate on it is a piece of the same egg, a little further out.
  const e = egg(x, v - 0.1, n + 0.1, 0.7, 0.84, 0.68);
  add(e, 0);
  if (n > -0.4) {
    // Ear drums, then the antennas: cheek guards that run up into tall blades.
    add(max(hypot(v + 0.06, n - 0.05) - 0.29, abs(ax - 0.66) - 0.2), 0);
    add(max(hypot(v + 0.06, n - 0.05) - 0.16, abs(ax - 0.7) - 0.22), 0);
    add(slab(poly(ax, v, [0.46, -0.46, 0.74, -0.56, 0.76, -0.16, 0.68, 0.0, 0.66, 0.84, 0.56, 0.98, 0.54, 0.0]), n, 0.24 - 0.5 * max(0, -v), 0.62 - 0.12 * max(0, v), 0.03), 0);
    // Eyes under a brow that drops to the crest.
    const brow = v - 0.13 - 0.2 * ax;
    add(max(e - 0.02, abs(brow + 0.06) - 0.09, abs(ax - 0.27) - 0.2), 1);
    add(max(e - 0.09, abs(brow - 0.12) - 0.085, ax - 0.52), 0);
    // Crest: a tall shield, its slats framed.
    const crest = poly(ax, v, [-0.4, 0.04, 0.02, 0.18, 0.29, 0.42, 0.21, 1.08, -0.4, 1.08]);
    add(smax(crest, max(e - 0.24, n - 0.66), 0.03), 0);
    carve(max(crest + 0.095, min(0.16 - e, 0.56 - n)), 0.02, 1);
    if (crest < -0.09) { const f = v / 0.14; add(max(abs(f - round(f)) * 0.14 - 0.04, e - 0.21, n - 0.62), 1); }
    // Mouth plate: folded steel with a ridge down the middle.
    add(max(e - 0.1 + 0.16 * ax, abs(v + 0.24) - 0.24 + 0.14 * ax, ax - 0.42), 0);
    carve(max(min(max(abs(ax - 0.21) - 0.014, v + 0.2), abs(v + 0.2) - 0.016), 0.02 - e, ax - 0.44, abs(v + 0.25) - 0.22), 0.02, 0);
  }
  return dist();
}, { name: 'BroBot: BBV1', step: 0.75, defaults: { eye: '#e8301c' } });

// --- Dreadkeys: Dread --------------------------------------------------------------------------
// A soft key sloping towards you, with two deep hypnotised eyes that have started to run.

model('224dcbfa', 'Dreadkeys', 'Dread', 'body top eye drip', { top: 'body', eye: 'drip' }, (x, y, z) => {
  const ax = abs(x), h = (z - 0.92 - 0.26 * y) * 0.96;
  begin();
  add(smax(cap(x, y, z, 0.84, 0.05, 0, 1.24), h, 0.18), 0);
  if (z > 0.2) {
    paint(rect(x, y + 0.07, 0.78, 0.86, 0.22), 1);
    if (h > -0.4 && dist() < 0.6) {
      const p = ax - 0.42, q = y - 0.32, r = hypot(p, q);
      // Brow, nose and cheeks swell softly round the sockets.
      melt(egg(x, y - 0.24, h + 0.02, 0.12, 0.42, 0.12), 0.16, 1);
      carve(egg(p, q, h - 0.1, 0.33, 0.33, 0.3), 0.07, 1);
      let d = max(hypot(r - 0.3, h + 0.05) - 0.075, q + 0.06);
      add(coil(p, q, h + 0.13, 0.22, 2.1, 0.04, x > 0 ? 0.2 : 0.6), 2);
      // Drips off the lower lid, each a different length.
      const s = x > 0 ? 1 : 0;
      for (const [a, b] of [[-0.21, s ? 0.42 : 0.56], [-0.01, s ? 0.84 : 0.5], [0.19, s ? 0.56 : 0.66]]) {
        d = smin(d, limb(p, q, h, a, -0.24, -0.02, a, -b, -0.01, 0.055, 0.085), 0.06);
      }
      add(d, 3);
    }
  }
  return dist();
}, { defaults: { drip: '#f2efe8' } });

// --- Just Another Keymaker: Noodle ------------------------------------------------------------------
// A fat snake coiled up square, two cushions high, its broad head resting on its own back and turned a little to the
// right, with a bead of an eye on each side. The tail comes up from the right, goes round behind the head and curls up
// on top of it, the end sticking up like the bobble of a hat.

const NOODLE_TAIL = [0.9, -0.56, 0.6, 0.15, 0.92, -0.24, 0.8, 0.19, 0.88, 0.08, 0.96, 0.2, 0.76, 0.38, 1.08, 0.2, 0.54, 0.6, 1.16, 0.195, 0.26, 0.68, 1.23, 0.18, 0.02, 0.6, 1.29, 0.165, -0.18, 0.46, 1.33, 0.15, -0.36, 0.38, 1.36, 0.135];

model('194f64b1', 'Just Another Keymaker', 'Noodle', 'body tip eye tail', { tip: 'body', tail: 'body' }, (x, y, z) => {
  begin();
  // The coil underneath is as square as a key, the one on top of it a little smaller and rounder.
  add(cap(x, y, z, 0.95, 0.12, 0, 0.5), 0);
  if (z < 0.3) return dist();
  melt(hypot(max(rect(x, y - 0.01, 0.68, 0.68, 0.3), -0.2), z - 0.7) - 0.245, 0.04, 0);
  // Its head: flat and broad, the snout blunt.
  const p = x * 0.47 - (y + 0.02) * 0.88, q = (y + 0.02) * 0.47 + x * 0.88;
  add(egg(p, q, z - 1.02, 0.52, 0.49, 0.38), 0);
  melt(egg(p - 0.4, q, z - 0.98, 0.34, 0.3, 0.25), 0.16, 0);
  add(ball(p - 0.2, abs(q) - 0.385, z - 1.16, 0.145), 2);
  if (z > 0.4) add(tube(x, y, z, NOODLE_TAIL), 0);
  // The curl winds inwards and the tip stands up in the middle of it.
  if (z > 1.0) {
    const r = hypot(x + 0.36, y - 0.1), a = atan2(-0.36 - x, y - 0.1) / (2 * PI), t = a < 0 ? a + 1 : a;
    add(hypot(r - 0.28 + 0.12 * t, z - 1.36 - 0.08 * t) - 0.135 + 0.03 * t, 3);
    if (t < 0.4) add(hypot(r - 0.16 + 0.12 * t, z - 1.44 - 0.08 * t) - 0.105 + 0.03 * t, 3);
  }
  add(limb(x, y, z, -0.36, 0.1, 1.42, -0.37, 0.1, 1.7, 0.165, 0.045), 1);
  return dist();
}, { step: 0.8, defaults: { eye: '#141216' } });

// --- Nubbinator: Dolly -------------------------------------------------------------------------------
// A shaggy, boxy thing with short horns, wearing somebody else's face with buttons for eyes.

model('56d7bed4', 'Nubbinator', 'Dolly', 'body face horn ear eye nose tooth mouth', { face: 'body', horn: 'body', ear: 'face', eye: 'horn', nose: 'eye', tooth: 'body', mouth: 'face' }, (x, y, z) => {
  const Z = z - 0.6;
  let ax = abs(x), v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.1, 0.3, 0.2), 0);
  if (dist() < 0.12) swell(0.04 * noise(x * 10, y * 10, z * 10, 1) - 0.02);
  add(tube(ax, y, z, [0.5, 0.56, 1.0, 0.2, 0.57, 0.68, 1.24, 0.14, 0.5, 0.78, 1.42, 0.04]), 2);
  add(egg(ax - 0.92, v - 0.14, n - 0.02, 0.12, 0.2, 0.17), 3);
  carve(egg(ax - 1.0, v - 0.14, n - 0.13, 0.08, 0.12, 0.1), 0.03, 3);
  if (n > 0) {
    // The face: broad cheeks, a heavy jaw, a mouth pulled down at both ends.
    add(smax(egg(x, v + 0.02, n - 0.12, 0.7 - 0.08 * v, 0.8, 0.46), abs(v + 0.02) - 0.76, 0.1), 1);
    const p = ax - 0.29, q = v - 0.34, r = hypot(p, q);
    add(slab(r - 0.24, n, 0.3, 0.6, 0.07), 4);
    carve(max(min(abs(p + q), abs(p - q)) * 0.71 - 0.03, r - 0.17, 0.53 - n), 0.02, 4);
    melt(limb(ax, v, n, 0, 0.2, 0.6, 0.03, 0.03, 0.64, 0.1, 0.13), 0.03, 5);
    melt(ball(ax - 0.14, v - 0.02, n - 0.6, 0.09), 0.04, 5);
    carve(ball(ax - 0.09, v + 0.07, n - 0.68, 0.05), 0.02, 5);
    const w = v + 0.36 + 0.5 * x * x - 0.08 * x;
    melt(egg(x, w, n - 0.42, 0.52, 0.29, 0.12), 0.04, 1);
    carve(max(egg(x, w, n - 0.6, 0.45, 0.21, 0.32), 0.34 - n), 0.04, 7);
    // Crooked teeth, four above and three below.
    const i = round(clamp((x + 0.3) / 0.2, 0, 3)), u = x + 0.3 - i * 0.2, j = round(clamp((x + 0.2) / 0.2, 0, 2)), o = x + 0.2 - j * 0.2;
    add(box(u + 0.3 * w * (i & 1 ? 1 : -1), w - 0.13, n - 0.44, 0.06, 0.07 + 0.03 * (i & 1), 0.09, 0.03), 6);
    add(box(o, w + 0.17, n - 0.42, 0.06, 0.05 + 0.03 * (j & 1), 0.09, 0.03), 6);
  }
  return dist();
}, { step: 0.7, defaults: { mouth: '#241a1c' } });

// --- Aero Keys: Aerophant -------------------------------------------------------------------------------
// An elephant's head cut to the shape of the key: a flat forehead whose lower edge is a scowling brow, small eyes set
// far apart under arched lids, and between them a very broad trunk that swells down the front and curls up in the lower
// right corner. Blunt stumps of tusks stick out beside it, the ears lie flat against the sides, and the back carries a
// round stamp.

const AERO_TRUNK = [0, 0.42, -0.02, 0.24, 0, 0.1, 0.12, 0.29, 0, -0.3, 0.24, 0.36, 0.1, -0.62, 0.22, 0.34, 0.42, -0.86, 0.16, 0.23, 0.72, -0.94, 0.14, 0.18, 0.9, -0.84, 0.18, 0.15, 0.93, -0.68, 0.26, 0.135];
model('37680a22', 'Aero Keys', 'Aerophant', 'body eye tusk coin', { eye: 'tusk', coin: 'body' }, (x, y, z) => {
  // v runs up the face, n comes out of it: it leans back 60 degrees.
  const ax = abs(x), Z = z - 0.55, v = y * 0.866 + Z * 0.5, n = Z * 0.866 - y * 0.5;
  begin();
  const low = 0.3 - 0.2 * smooth(0.36, 0.08, v);
  add(smax(smax(cap(x, y, z, 0.86, 0.08, 0, 1.2), n - low, 0.06), 0.67 * ax + 0.742 * n - 0.66, 0.05), 0);
  if (dist() > 0.5) return dist() - 0.25;
  // Ears, with a thick rim along the front.
  const e = rect(v - 0.18, n + 0.34, 0.6, 0.44, 0.26), side = ax - 0.985 + 0.117 * z;
  melt(smax(e, abs(side) - 0.035 - 0.04 * smooth(-0.13, -0.05, e), 0.05), 0.03, 0);
  if (y > 0.7) add(max(min(abs(hypot(x, z - 0.42) - 0.17) - 0.03, line(ax, z - 0.42, 0, 0.08, 0.07, -0.07, 0.025)), y - 1.06 + 0.1 * z), 0);
  if (n > -0.1) {
    // Eyes in deep sockets, a slanting brow over each and the frown between them.
    carve(egg(ax - 0.47, v - 0.13, n - 0.28, 0.27, 0.22, 0.2), 0.05, 0);
    add(egg(ax - 0.47, v - 0.11, n - 0.08, 0.15, 0.13, 0.15), 1);
    melt(tube(ax, v, n, [0.16, 0.16, 0.26, 0.06, 0.44, 0.27, 0.27, 0.07, 0.68, 0.33, 0.2, 0.06, 0.78, 0.16, 0.06, 0.05]), 0.06, 0);
    // Cheeks running down into the sheaths of the tusks.
    melt(limb(ax, v, n, 0.52, -0.12, -0.02, 0.56, -0.42, 0.13, 0.13, 0.17), 0.12, 0);
    add(limb(ax, v, n, 0.56, -0.44, 0.2, 0.57, -0.53, 0.36, 0.14, 0.115), 2);
    // The trunk, with a few wrinkles across it.
    const t = tube(x, v, n, AERO_TRUNK), w = sin((v - 0.7 * max(0, x) + 0.35 * x * x) * 19);
    melt(t + 0.015 * smooth(0.75, 1, w) * smooth(0.12, -0.05, v), 0.05, 0);
    carve(egg(x - 0.94, v + 0.54, n - 0.32, 0.075, 0.1, 0.08), 0.02, 0);
    paint(disc(x, v - 0.66, 0.14), 3);
  }
  return max(dist(), -z);
}, { step: 0.75, defaults: { tusk: '#f0ebe0' } });

// --- Destroyer Caps: Boofus Grimm -----------------------------------------------------------------------------
// A tall pointed hood on a square foot, with two goggling eyes far too big for it, one bigger than the other.

model('196c1f1b', 'Destroyer Caps', 'Boofus Grimm', 'body tip rim eye', { tip: 'body', rim: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Square at the hem, running up to a point that leans back a little.
  const t = clamp(z / 2), cy = 0.42 * t ** 1.3, w = 0.96 - 0.42 * t - 0.5 * t ** 2;
  const q = min(1, 0.3 + 0.8 * t), r = (abs(x) ** (2 / q) + abs(y - cy) ** (2 / q)) ** (q / 2);
  add(smax((r - w) * 0.72, z - 1.96, 0.12), 0);
  paint(1.46 + 0.07 * sin(x * 9) - z, 1);
  if (n > -0.3 && y < 0.5) {
    // Two deep cups set side by side, looking slightly apart.
    const s = x > 0 ? 1 : -1, p = abs(x) - 0.4 - 0.02 * s, u = v - 0.02 - 0.03 * s, R = 0.44 + 0.03 * s, h = n - 0.14 * p;
    melt(slab(hypot(p, u) - R + 0.1 * max(0, 0.6 - h), h, -0.5, 0.66, 0.08), 0.05, 2);
    carve(egg(p, u, h - 0.7, R - 0.09, R - 0.09, 0.46), 0.03, 2);
    add(ball(p, u, h - 0.36, 0.215 + 0.04 * s), 3);
  }
  return max(dist(), -z);
}, { step: 0.75, defaults: { eye: '#1c1a20' } });

// --- Kaphaus: Krab -------------------------------------------------------------------------------------------------
// A crab tucked into the shape of a key: ribs of folded legs down the sides, two slabs of claw shut across the
// front, and a shell drawn out to a spike either side, highest behind the eyes.

const SHELL = [-0.9, 0.98, 0.88, 0.94, 0.92, 0.7, 1.08, 0.42, 0.88, 0.0, 0.76, -0.38, 0.52, -0.66, -0.9, -0.7];

model('6840c8ae', 'Kaphaus', 'Krab', 'body claw leg eye dome', { claw: 'body', leg: 'body', dome: 'body' }, (x, y, z) => {
  const ax = abs(x), key = cap(x, y, z, 0.86, 0.06, 0, 0.8);
  begin();
  const f = clamp(round((y - 0.2) / 0.21), -2, 3), rib = y - 0.2 - f * 0.21;
  add(max(key + 0.09, z - 0.5), 2);
  add(limb(ax, rib, z, 0.84, 0, 0.46, 0.93, 0, 0.06, 0.1, 0.09), 2);
  // Claws, flush with the front corners, their tips parting towards the desk.
  add(smax(smax(cap(x, y, z, 0.8, 0.3, 0, 0.76) - 0.03, y + 0.4 + 0.5 * (z - 0.4), 0.16), max(0.03 + 0.26 * (0.5 - z), 0.03) - ax, 0.1), 1);
  carve(max(abs(ax - 0.42 - 0.6 * (0.8 - z) ** 2) - 0.016, y + 0.7, 0.12 - z), 0.05, 1);
  if (z > 0.3) {
    // The shell falls away to the sides and the back; a rounded dome sits over the eyes.
    const roof = z - 1.02 + 0.32 * ax * ax + 0.3 * max(0, y + 0.1);
    add(smax(smax(poly(ax, y, SHELL), roof * 0.9, 0.06), 0.54 - z, 0.04), 0);
    melt(egg(x, y + 0.13, z - 0.8, 0.6, 0.62, 0.4), 0.14, 4);
    paint(max(disc(x, y + 0.12, 0.6, 0.6), 0.62 - z), 4);
    add(ball(ax - 0.27, y + 0.6, z - 1.0, 0.15), 3);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#141216' } });

// --- Lividity: Dwight ------------------------------------------------------------------------------------------------
// Someone's face stretched over a lump of coral, from the back edge right down to the front of the key.

const PITS = [[0.72, -0.56, 0.13], [-0.72, -0.6, 0.12], [0.9, -0.1, 0.1], [-0.9, -0.16, 0.1], [0.5, -0.94, 0.1], [-0.52, -0.96, 0.09]];

model('86b89bea', 'Lividity', 'Dwight', 'body face eye dot', { face: 'body', eye: 'face', dot: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const lump = wedge(x, y, z, 0.86, 0.24, 1.04, 0.3, 0.26);
  add(lump, 0);
  if (lump > 0.6) return lump - 0.4;
  // Smooth skin: broad from brow to cheekbones, narrow at the chin.
  const skin = n > -0.5 ? poly(ax, v, [-0.9, 1.05, 0.72, 1.02, 0.86, 0.6, 0.88, 0.16, 0.66, -0.3, 0.42, -0.82, 0.3, -0.94, -0.9, -0.97]) : 9;
  if (lump < 0.16 && skin > -0.12) swell(0.05 * noise(x * 7, y * 7, z * 7, 2) - 0.04 + 0.03 * noise(x * 13, y * 13, z * 13, 4));
  // Little tubes growing at the corners.
  for (const [a, b, r] of PITS) {
    const h = a * a > 0.6 ? 0.02 : 0.2;
    add(egg(x - a, v - b, n - h, r, r, r), 0);
    carve(ball(x - a * 1.02, v - b - 0.01, n - h - r * 0.8, r * 0.6), 0.02, 0);
  }
  add(ball(ax - 0.8, v - 0.76, n + 0.16, 0.14), 0);
  if (n > -0.5) {
    add(smax(lump - 0.07, skin * 0.9, 0.1), 1);
    melt(egg(x, v - 0.1, n - 0.1, 0.8, 0.95, 0.33), 0.2, 1);
    carve(egg(ax - 0.32, v - 0.28, n - 0.5, 0.21, 0.2, 0.2), 0.08, 2);
    melt(egg(x, v - 0.02, n - 0.42, 0.13, 0.15, 0.14), 0.1, 1);
    carve(ball(ax - 0.07, v + 0.06, n - 0.54, 0.045), 0.02, 1);
    carve(egg(x + 0.03, v + 0.32, n - 0.42, 0.11, 0.035, 0.12), 0.03, 1);
    paint(max(hypot(ax - 0.52, v + 0.14) - 0.09, 0.2 - n), 3);
  }
  return dist();
}, { step: 0.7 });

// --- Sludgekidd: Bheezleboi ----------------------------------------------------------------------------------------------
// One eye, two horns, tusks growing up out of its jaw, and more tongue than mouth.

model('8e98102a', 'Sludgekidd', 'Bheezleboi', 'body horn brow eye gum tooth tusk tongue stud', { brow: 'body', gum: 'brow', tooth: 'horn', tusk: 'horn', tongue: 'gum', stud: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.36, 1.08, 0.28, 0.3), 0);
  add(tube(ax, y, z, [0.64, 0.5, 0.86, 0.23, 0.82, 0.58, 1.1, 0.19, 0.88, 0.68, 1.32, 0.13, 0.8, 0.78, 1.5, 0.04]), 1);
  if (n > -0.1) {
    // A wrinkled lid hooped over the one eye, tucked in behind the gums.
    carve(egg(x, v - 0.4, n - 0.4, 0.33, 0.22, 0.2), 0.05, 0);
    melt(tube(ax, v, n, [0, 0.62, 0.24, 0.12, 0.26, 0.55, 0.26, 0.12, 0.46, 0.36, 0.26, 0.09, 0.58, 0.16, 0.22, 0.05]) - 0.01 * sin(ax * 40), 0.03, 2);
    add(ball(x, v - 0.4, n - 0.28, 0.17), 3);
    // Tongue, dented down the middle and hanging over the front edge.
    add(smax(egg(x, v + 0.56, n - 0.24, 0.44, 0.5, 0.34), v + 0.16, 0.06) + 0.05 * clamp(1 - ax / 0.05), 7);
    // Gums and the row of teeth they hold.
    const u = every(x, 4, 0.27), k = 0.24 * x * x;
    add(egg(u, v - 0.12 + k, n - 0.42 + k, 0.17, 0.13, 0.17), 4);
    add(box(u, v + 0.1 + k, n - 0.42 + k, 0.128, 0.16, 0.14, 0.1), 5);
    add(tube(ax, v, n, [0.58, -0.86, 0.3, 0.19, 0.64, -0.56, 0.4, 0.17, 0.68, -0.26, 0.44, 0.12, 0.62, 0.0, 0.46, 0.04]), 6);
    add(egg(ax - 0.84, v - 0.08, n - 0.12, 0.17, 0.19, 0.14), 8);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#dcd8d0' } });

// --- Jelly Key: Octopian ----------------------------------------------------------------------------------------------------
// A round mask nearly as wide as the key: a smooth dome of a forehead with one great eye, over a gaping mouth.
// Slim arms lie apart round its edge, a row of suckers along each and the tips curling in; two at the lower right are bare.

const ARMS = [
  [0.97, -0.28, 0.0, 0.13, 0.9, -0.54, 0.12, 0.15, 0.74, -0.74, 0.16, 0.12],
  [0.68, -0.98, 0.04, 0.13, 0.38, -0.98, 0.14, 0.14, 0.14, -0.92, 0.2, 0.09],
  [0.02, 0.98, 0.1, 0.11, -0.46, 0.92, 0.16, 0.135, -0.77, 0.7, 0.18, 0.135, -0.91, 0.38, 0.18, 0.125, -0.92, 0.12, 0.22, 0.105, -0.74, 0.02, 0.38, 0.06],
  [0.95, 0.56, 0.02, 0.12, 0.84, 0.79, 0.14, 0.135, 0.6, 0.94, 0.18, 0.13, 0.34, 0.96, 0.26, 0.11, 0.2, 0.82, 0.38, 0.06],
  [0.98, 0.3, 0.06, 0.12, 0.93, 0.08, 0.2, 0.115, 0.76, -0.01, 0.38, 0.06],
  [-0.97, -0.24, 0.04, 0.12, -0.92, -0.52, 0.14, 0.135, -0.74, -0.8, 0.18, 0.13, -0.5, -0.92, 0.24, 0.08],
  [-0.34, -1.1, 0.12, 0.14, -0.24, -0.92, 0.28, 0.12, -0.16, -0.7, 0.44, 0.06],
];

/** Suckers in one row along the upper side of an arm, evenly spaced from its root. */
const cups = (x, y, z, v) => {
  let d = 9, s = 0.1;
  for (let i = 0; i < v.length - 8; i += 4) {
    const dx = v[i + 4] - v[i], dy = v[i + 5] - v[i + 1], dz = v[i + 6] - v[i + 2], l = hypot(dx, dy, dz), a = -floor(-s / 0.2), b = floor((s + l) / 0.2);
    if (a <= b) {
      const t = (clamp(round((s + clamp(((x - v[i]) * dx + (y - v[i + 1]) * dy + (z - v[i + 2]) * dz) / l, 0, l)) / 0.2), a, b) * 0.2 - s) / l, r = v[i + 3] + (v[i + 7] - v[i + 3]) * t;
      d = min(d, ball(x - v[i] - dx * t, y - v[i + 1] - dy * t, z - v[i + 2] - dz * t - r * 0.75, r * 0.78));
    }
    s += l;
  }
  return d;
};

model('db706829', 'Jelly Key', 'The Dream Walkers – Octopian (2022/05/21)', 'body face iris eye lip mouth tooth tongue arm cup', { iris: 'face', eye: 'cup', lip: 'face', tongue: 'mouth', arm: 'body', cup: 'arm' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.3, 0.92, 0.04, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.65;
  if (n > -0.3) {
    const dome = egg(x, v - 0.02, n - 0.02, 0.8, 0.84, 0.5), xx = x * x;
    add(dome, 1);
    // The mouth: a bowl with a thick rolled rim, under an upper lip that dips in the middle.
    const w = v + 0.05, jaw = -0.04 - 0.3 * xx, r = hypot(x, w), rim = 0.32;
    carve(max(smax(r - 0.62, v + jaw, 0.05), 0.04 - n), 0.03, 5);
    add(max(hypot(r - 0.69, n - rim) - 0.095, v - 0.14), 4);
    melt(limb(ax, v + jaw - 0.1, n, 0, 0, 0.46, 0.6, 0, 0.3, 0.1, 0.07), 0.08, 1);
    add(egg(x, v + 0.5, n - 0.1, 0.34, 0.2, 0.14), 7);
    // Big pointed teeth, broad enough to touch at the gum, five above and five below.
    add(limb(every(x, 5, 0.23), v + jaw, n + 0.22 * xx, 0, 0.02, 0.4, 0, -0.12, 0.43, 0.13, 0.04), 6);
    const t = atan2(x, -w), i = clamp(round(t / 0.42), -2, 2);
    add(limb(r * (t - i * 0.42), r, n, 0, 0.63, rim, 0, 0.5, rim + 0.05, 0.13, 0.04), 6);
    // One great round eye ringed like a target, and a smaller lobe either side.
    const e = hypot(x, v - 0.44), o = hypot(ax - 0.53, v - 0.25);
    add(smax(dome - 0.05, e - 0.3, 0.04), 2);
    if (e < 0.075 || abs(e - 0.18) < 0.035) paint(e - 0.3, 3);
    add(smax(dome - 0.07, o - 0.15, 0.06), 2);
    paint(o - 0.065, 3);
    if (r > 0.5) for (let a = 0; a < 7; a++) { const d = tube(x, v, n, ARMS[a]); add(d, 8); if (a > 1 && d < 0.25) add(cups(x, v, n, ARMS[a]), 9); }
  }
  return dist();
}, { name: 'The Dream Walkers: Octopian', step: 0.6, defaults: { mouth: '#2a1018', tooth: '#f2ede2' } });

// --- SodieCaps: Fubsy --------------------------------------------------------------------------------------------------------
// A seal pup, mostly key: a pillow with small almond eyes and a wide drooping muzzle.

model('d1f10f76', 'SodieCaps', 'Fubsy', 'body muzzle eye nose', { muzzle: 'body', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.5, 1.12, 0.36, 0.4), 0);
  if (n > 0) {
    // Cheeks and a chin under the skin.
    melt(egg(x, v + 0.24, n - 0.24, 0.52, 0.46, 0.22), 0.2, 0);
    const p = (ax - 0.38) * 0.97 - (v - 0.08) * 0.24, q = (v - 0.08) * 0.97 + (ax - 0.38) * 0.24;
    carve(egg(p, q, n - 0.46, 0.19, 0.13, 0.13), 0.07, 0);
    add(egg(p, q, n - 0.32, 0.135, 0.09, 0.1), 2);
    melt(limb(ax, v, n, 0.28, 0.21, 0.32, 0.5, 0.17, 0.26, 0.03, 0.03), 0.1, 0);
    // Two fat whisker pads falling away from the bridge of the nose, a lip between them.
    melt(egg(x, v + 0.5, n - 0.4, 0.18, 0.1, 0.13), 0.05, 1);
    melt(limb(ax, v, n, 0.02, -0.02, 0.36, 0.28, -0.29, 0.42, 0.14, 0.175), 0.05, 1);
    melt(egg(x, v + 0.33, n - 0.42, 0.1, 0.12, 0.15), 0.04, 1);
    carve(max(ax - 0.012, abs(v + 0.36) - 0.08, 0.5 - n), 0.02, 1);
    melt(smax(egg(x, v + 0.17, n - 0.53, 0.18, 0.13, 0.12), ax * 0.8 - v - 0.35, 0.05), 0.02, 3);
    carve(egg(ax - 0.07, v + 0.16, n - 0.64, 0.025, 0.035, 0.05), 0.015, 3);
  }
  return dist();
}, { defaults: { eye: '#17151a' } });

// --- Soom Caps: Soomblank ---------------------------------------------------------------------------------------------------------
// A plain key with a cat's face inlaid in the top.

/** The cat's head: a round square with two short, wide-set ears. */
const kitty = (u, w) => min(rect(u, w + 0.09, 0.47, 0.38, 0.32), poly(abs(u), w, [0.16, 0.24, 0.44, -0.1, 0.45, 0.4, 0.4, 0.44, 0.35, 0.42]) - 0.025);

model('5d145184', 'Soom Caps', 'Soomblank', 'body plate line cat ink', { plate: 'body', ink: 'line' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.05, 0.02, 1.0), 0);
  if (dist() < 0.05 && z > 0.8) swell(0.004 * noise(x * 26, y * 26, 0, 2));
  if (z > 0.75) {
    paint(rect(x, y - 0.04, 0.66, 0.66, 0.16), 1);
    const u = x / 1.1, w = (y - 0.04) / 1.1, d = kitty(u, w) * 1.1;
    if (d < 0.05) { paint(-1, 2); swell(-0.022); }
    if (d < -0.02) { paint(-1, 3); swell(0.03); }
    paint(min(disc(abs(u) - 0.2, w + 0.06, 0.04, 0.055), line(abs(u), w, 0, -0.15, 0.08, -0.2, 0.02), line(u, w, 0, -0.1, 0, -0.15, 0.022)), 4);
  }
  return dist();
}, { defaults: { line: '#17161c' } });

// --- Fraktal Kaps: Dragonscale Gamer Sets ----------------------------------------------------------------------------------------------
// Grip for the fingers: rows of chevrons cut across the top.

model('74ced37d', 'Fraktal Kaps', 'Dragonscale Gamer Sets', 'body scale', { scale: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.03, 0.03, 0.98), 0);
  if (z > 0.82 && rect(x, y - 0.04, 0.74, 0.74, 0.04) < 0) {
    paint(-1, 1);
    const f = (x + 4) / 0.36, zig = abs(f - floor(f) - 0.5) * 2, q = (y + 4) / 0.21 + zig * 0.75, g = abs(q - round(q));
    const w = abs(f - round(f)) * 0.36;
    if (dist() < 0.08) swell(0.055 * clamp((g - 0.16) * 9) * clamp(w * 40 - 0.4) - 0.02);
  }
  return dist();
}, { step: 0.65 });

// --- MelonKeys: SS DM ------------------------------------------------------------------------------------------------------------------------
// A rider's whole head: a round helmet with a whipped-cream horn, glaring eyes under a curtain of hair, a mask below.

model('82484cf2', 'MelonKeys', 'SS DM', 'body swirl band hair face eye pupil shine mask vent', { swirl: 'band', shine: 'face', vent: 'band', mask: 'body', band: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.4, 1.06, 0.2, 0.26), 0);
  if (dist() > 1) return dist() - 0.8; // the cone stands well clear of the key
  if (n > -0.5) {
    // Face, then the hair over it: parted by a window that slants down to the nose, so that the eyes glare.
    const xx = x * x, brim = 0.29 + 0.62 * ax - 0.85 * xx, lip = -0.3 - 0.62 * ax + 0.25 * xx;
    add(smax(egg(x, v + 0.12, n - 0.06, 0.84, 0.66, 0.36), v - brim, 0.04), 4);
    const gap = poly(ax, v, [-0.9, -0.1, 0.02, -0.06, 0.32, 0.17, 0.52, 0.09, 0.57, -0.7, -0.9, -0.7]);
    const lock = 0.02 * sin((ax < 0.5 ? x * 1.4 - 1.2 * v * x : ax + 0.12 * v) * 30);
    add(smax(smax(egg(x, v + 0.2, n - 0.06, 0.95, 0.9, 0.44) - lock, v - brim, 0.04), max(-gap, -0.9 - v), 0.05), 3);
    // Big slanted eyes with a shine in each.
    const p = ax - 0.27, q = v + 0.1 - 0.22 * p;
    add(max(egg(p, q, n - 0.38, 0.21, 0.2, 0.09), q - 0.13), 5);
    paint(max(hypot(p + 0.02, q + 0.01) - 0.085, 0.3 - n), 6);
    paint(max(hypot(x - (x > 0 ? 0.31 : -0.21), v + 0.05) - 0.05, 0.3 - n), 7);
    // Helmet, wound round, and the cone of cream standing on it.
    add(smax(egg(x, v - 0.36, n + 0.06, 0.95, 0.68, 0.62), brim - v, 0.05), 0);
    if (dist() < 0.06 && v > brim) swell(0.02 * sin((v + 0.5 * x) * 16));
    const a = x - 0.28, b = v - 0.72, up = n - 0.3 + 0.3 * b, r = hypot(a, b);
    if (r < 0.6) {
      add((r - 0.33 + 0.5 * up) * 0.88, 0);
      const f = r / 0.19 - atan2(b, a) / (2 * PI);
      if (dist() < 0.08 && r < 0.36 && up > 0 && abs(f - round(f)) < 0.24) { swell(0.035); paint(-1, 1); }
    }
    // The mask: a peak over the nose, a slanting plate with an eye in it.
    add(smax(egg(x, v + 0.48, n - 0.02, 0.92, 0.66, 0.52), v - lip, 0.04), 8);
    add(egg(x, v + 0.63 + 0.3 * xx, n - 0.5, 0.38, 0.18, 0.12), 9);
    add(ring(x, v + 0.63, n - 0.6, 0.11, 0.035), 2);
    // Goggle straps: a wavy one along the brim, an M across the mask.
    add(max(hypot(v - brim, n - 0.48 + 0.36 * xx) * 0.85 - 0.085, ax - 0.92), 2);
    add(max(hypot(v - lip, n - 0.54 + 0.4 * xx) * 0.8 - 0.07, ax - 0.72), 2);
    add(limb(ax, v, n, 0.7, -0.6, 0.34, 0.84, -0.42, 0.24, 0.06, 0.05), 2);
  }
  return dist();
}, { step: 0.65, defaults: { face: '#f2e6dc', pupil: '#1a1418', shine: '#f8f6f2' } });

// --- Rubrehose: Acid Wolf -----------------------------------------------------------------------------------------------------------------------
// A cartoon wolf from the days of rubber limbs, all head: tall wiggly eyes, a drooping muzzle right across the key,
// round ears at the back corners and a shaggy beard.

model('aefeb800', 'Rubrehose', 'Acid Wolf', 'body fur mask eye ink muzzle nose tooth jaw ear', { fur: 'body', mask: 'body', ink: 'mask', muzzle: 'body', jaw: 'mask', tooth: 'eye', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.26, 1.06, 0.18, 0.22), 0);
  if (dist() > 0.8) return dist() - 0.6; // the muzzle stands well clear of the key
  if (n > -0.5) {
    // Tufts lying back along the brow and cheeks, one over the other.
    for (const [a, b, c, d] of [[0.44, 0.72, 0.62, 1.0], [0.5, 0.5, 0.84, 0.72], [0.54, 0.3, 0.92, 0.42], [0.56, 0.12, 0.94, 0.16]]) add(limb(ax, v, n, a, b, 0.1, c, d, 0.02, 0.15, 0.07), 1);
    // Ears.
    add(egg(ax - 0.8, v - 0.8, n - 0.0, 0.2, 0.21, 0.16), 9);
    carve(ball(ax - 0.81, v - 0.78, n - 0.18, 0.12), 0.04, 9);
    // Eyes run together under one brow, each a long slot with a rim.
    add(egg(ax - 0.23, v - 0.48, n - 0.16, 0.32, 0.5, 0.32), 2);
    carve(egg(ax - 0.23, v - 0.48, n - 0.5, 0.145, 0.33, 0.12), 0.03, 3);
    add(egg(ax - 0.23, v - 0.48, n - 0.34, 0.15, 0.33, 0.1), 3);
    paint(max(abs(ax - 0.23 - 0.05 * sin(v * 26)) - 0.035, abs(v - 0.48) - 0.24, 0.36 - n), 4);
    // Beard: locks hanging from the lower jaw.
    add(egg(x, v + 0.5, n - 0.14, 0.76, 0.3, 0.34), 8);
    const i = clamp(round(x / 0.27), -3, 3), l = x - i * 0.27;
    const o = i & 1 ? 1 : -1, dn = 0.035 * i * i;
    add(limb(l, v, n, 0.02 * o, -0.6, 0.38 - dn, 0.06 * o, -0.92 + 0.04 * o, 0.34 - dn, 0.13, 0.07), 1);
    add(limb(every(x, 6, 0.29), v, n, 0, -0.86, 0.22 - 0.1 * x * x, 0.04 * o, -1.08, 0.08 - 0.1 * x * x, 0.15, 0.08), 1);
    // The muzzle runs from cheek to cheek and overhangs the jaw.
    melt(egg(x, v + 0.14 - 0.1 * x * x, n - 0.16, 0.9, 0.42, 0.46), 0.1, 5);
    melt(egg(ax - 0.3, v + 0.14, n - 0.4, 0.34, 0.3, 0.2), 0.12, 5);
    melt(egg(ax - 0.72, v + 0.1, n - 0.24, 0.2, 0.28, 0.2), 0.08, 5);
    add(egg(x, v - 0.1, n - 0.64, 0.2, 0.14, 0.14), 6);
    // A tusk either side, growing up out of the jaw.
    add(limb(ax, v, n, 0.72, -0.56, 0.3, 0.76, -0.2, 0.42, 0.1, 0.04), 7);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#f4f0e4', ink: '#141216' } });

// --- haoN: Slain -----------------------------------------------------------------------------------------------------------------------------------
// A dragon's head the size of the key: nostrils at the front edge of the top, a great almond eye on either side,
// ribbed horns at the back corners, and a mouth open down the front with its tongue out.

const HORN = [0.3, 0.72, 1.02, 0.15, 0.58, 0.58, 0.94, 0.17, 0.76, 0.34, 0.8, 0.07];
const SCALES = [[0.33, -0.1, 0.16, 0.3], [0.33, 0.42, 0.16, 0.3], [0.54, 0.2, 0.13, 0.32]];

model('950cd3c8', 'haoN', 'Slain', 'body plate snout eye socket horn tooth gum tongue', { plate: 'body', snout: 'body', socket: 'snout', gum: 'socket', tooth: 'horn', tongue: 'gum' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The lip runs back from the nose, dips under the eye and falls away to the back corner; below it all is gum.
  const side = clamp((y + 0.7) / 1.5), lip = 0.56 - 0.38 * side ** 0.8;
  const roof = (z - 0.98 - 0.16 * y + 0.12 * ax * ax) * 0.98, skull = smax(cap(x, y, z, 0.46, 0.14, 0, 1.24), roof, 0.24);
  add(skull, 0);
  if (skull > 0.5) return skull - 0.3;
  if (skull < 0.1 && z < lip) { paint(-1, 7); swell(0.02 * sin((ax > 0.8 ? y - 0.5 * z : ax + 0.4 * z) * 15) - 0.05); }
  add(hypot(skull - 0.02, z - lip) - 0.09 + 0.03 * side, 0);
  // Eyes, set in the slope of each side.
  const e = (y - 0.1) * 0.97 + (z - 0.6) * 0.26, h = (z - 0.6) * 1.05 - (y - 0.1) * 0.26;
  const lid = max(hypot(e, h + 0.46) - 0.68, hypot(e, h - 0.46) - 0.68);
  if (ax > 0.4) {
    add(max(hypot(lid - 0.02, skull - 0.01) - 0.06, 0.2 - z), 0);
    carve(max(lid, -0.1 - skull), 0.03, 4);
    add(max(egg(e + 0.04, h, skull + 0.07, 0.3, 0.19, 0.12), lid + 0.06), 3);
    paint(max(hypot(e + 0.04, h) - 0.055, -0.06 - skull), 4);
  }
  if (z > 0.6) {
    // Plates down the middle, each tucked under the last, with broad scales either side.
    const k = clamp(floor((y + 0.34) / 0.23), 0, 4), f = y + 0.34 - k * 0.23, m = 0.09 - 0.22 * f;
    if (y > -0.36 && y < 0.8) add(slab(max(ax - 0.17 - 0.015 * k + 0.4 * max(0, 0.1 - f), abs(f - 0.115) - 0.115), -roof, -m, 0.3, 0.04), 1);
    for (const [a, b, p, q] of SCALES) add(egg((ax - a) * 0.86 - (y - b) * 0.5, (y - b) * 0.86 + (ax - a) * 0.5, skull + 0.03, p, q, 0.09), 0);
    // Ribbed horns, broad and flat.
    add(tube(ax, y, z, HORN) - 0.014 * sin((y - 0.7 * ax) * 44), 5);
    // Nostrils: two thick almond rings, tilted outwards.
    const u = (ax - 0.27) * 0.9 + (y + 0.54) * 0.42, w = (y + 0.54) * 0.9 - (ax - 0.27) * 0.42, o = disc(u, w, 0.2, 0.11);
    add(hypot(o, skull - 0.04) - 0.08, 2);
    carve(max(o + 0.05, -0.08 - skull), 0.03, 4);
  }
  if (y < -0.2 && z < 0.8) {
    // The tongue lolls down the front between two pairs of fangs; more teeth follow along the sides.
    add(tube(x, y, z, [0, -0.72, 0.48, 0.17, 0.0, -0.9, 0.36, 0.2, 0.03, -1.02, 0.1, 0.17]) + 0.05 * clamp(1 - ax / 0.05), 8);
    add(limb(ax, y, z, 0.34, -0.84, 0.42, 0.35, -0.98, 0.2, 0.09, 0.04), 6);
    add(limb(ax, y, z, 0.62, -0.82, 0.4, 0.66, -0.96, 0.1, 0.14, 0.06), 6);
    add(limb(ax, y, z, 0.88, -0.42, 0.34, 0.98, -0.44, 0.1, 0.1, 0.04), 6);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#1c1418' } });

// --- KBK-KWK: Konspire --------------------------------------------------------------------------------------------------------------------------------
// A woman looking up out of a deep hood, whose mouth comes to a point over her brow.

model('8c4d3181', 'KBK-KWK', 'Konspire', 'body face eye hair', { face: 'body', hair: 'body', eye: 'face' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.1, 0.3, 0.26), 0);
  const ax = abs(x), o = v > -0.14 ? hypot(ax + 0.34, (v + 0.14) * 1.0) - 0.92 : disc(x, v + 0.14, 0.58, 0.74);
  // Rough cloth.
  if (dist() < 0.05 && o > 0.2) swell(0.024 * noise(x * 12, y * 12, z * 12, 4) - 0.012);
  if (n > -0.1) {
    // The rolled edge of the hood and the hollow behind it.
    melt(egg(x, v - 0.02, n + 0.02, 0.9, 0.98, 0.42), 0.16, 0);
    melt(hypot(o - 0.08, n - 0.36 + 0.06 * v) - 0.11, 0.12, 0);
    carve(max(o, 0.06 - n), 0.06, 0);
    const u = x + 0.02, au = abs(u);
    add(egg(u, v + 0.12, n - 0.02, 0.52 + 0.08 * v, 0.82, 0.4), 1);
    if (n > 0.1) {
      melt(egg(au - 0.27, v + 0.24, n - 0.26, 0.17, 0.24, 0.13), 0.12, 1);
      carve(egg(au - 0.22, v - 0.05, n - 0.52, 0.17, 0.11, 0.14), 0.08, 1);
      add(egg(au - 0.22, v - 0.04, n - 0.34, 0.135, 0.08, 0.1), 2);
      melt(limb(au, v, n, 0.1, 0.17, 0.4, 0.36, 0.17, 0.3, 0.04, 0.03), 0.09, 1);
      melt(limb(u, v, n, 0, 0.12, 0.4, 0, -0.26, 0.5, 0.045, 0.075), 0.08, 1);
      melt(egg(au - 0.075, v + 0.29, n - 0.43, 0.05, 0.05, 0.06), 0.04, 1);
      melt(egg(u, v + 0.5, n - 0.38, 0.17, 0.045, 0.08), 0.03, 1);
      melt(egg(u, v + 0.6, n - 0.36, 0.13, 0.045, 0.08), 0.03, 1);
      melt(egg(u, v + 0.78, n - 0.26, 0.17, 0.11, 0.13), 0.1, 1);
    }
    // A lock of hair swept across one side of the forehead.
    add(tube(x, v, n, [-0.48, 0.1, 0.24, 0.05, -0.34, 0.36, 0.34, 0.09, 0.0, 0.58, 0.34, 0.09]), 3);
  }
  return dist();
}, { step: 0.85 });

// --- KeyForge: Mulder v3 ----------------------------------------------------------------------------------------------------------------------------------
// A jawless skull growing out of the front of a soft key, all rims and ridges, with flowers, leaves and scrolls
// carved over the rest and one great dahlia on the back.

const SPRIGS = [[-0.76, -0.88, 0], [0.76, -0.88, 0], [0, -1.04, 0], [-0.36, 0.76, 0], [0.36, 0.76, 0], [-0.8, 0.5, 1], [0.8, 0.5, -1], [-0.8, 0.02, 2], [0.8, 0.02, -2], [-0.68, -0.48, 0], [0.68, -0.48, 0], [0, -0.74, 2], [-0.38, -0.86, 1], [0.38, -0.86, -1]];

/** One carved motif: 0 a flower with four petals, 1 a scroll with a leaf, 2 three leaves on a stem; negative ones are mirrored. */
const motif = (u, w, kind) => {
  if (kind < 0) { u = -u; kind = -kind; }
  const r = hypot(u, w);
  if (r > 0.3) return r - 0.24;
  const g = atan2(w, u);
  if (!kind) return r - 0.17 * (0.36 + 0.64 * abs(cos(g * 2)));
  if (kind < 2) return min(abs(r - 0.11 - 0.04 * (g / PI)) - 0.036, disc((u + 0.12) * 0.7 - (w - 0.12) * 0.7, (u + 0.12) * 0.7 + (w - 0.12) * 0.7, 0.05, 0.12));
  return min(disc(u, w - 0.07, 0.06, 0.14), disc(abs(u) * 0.6 + (w + 0.08) * 0.8 - 0.1, abs(u) * 0.8 - (w + 0.08) * 0.6, 0.12, 0.05));
};

model('f01fd9d1', 'KeyForge', 'Mulder v3', 'body skull socket flower', { skull: 'body', flower: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.32, 1.1, 0.26, 0.26), 0);
  if (dist() > 0.7) return dist() - 0.5;
  if (dist() < 0.15) {
    // The carving stands a little proud: laid out by hand on the front, in a running pattern round the sides.
    let d = 1, m = 1;
    if (n > 0) {
      for (const [a, b, k] of SPRIGS) d = min(d, motif(x - a, v - b, k));
      for (const s of [1, -1]) { const p = (x + s * (v - 0.8)) * 0.71, q = (v - 0.8 - s * x) * 0.71; d = min(d, max(abs(p) - 0.16, abs(q) - 0.035), abs(abs(p) - 0.17) + abs(abs(q) - 0.03) * 0.6 - 0.05); }
    } else {
      const r = hypot(x, z - 0.56), g = atan2(z - 0.56, x);
      if (y > 0.5 && r < 0.6 && ax < 0.7) { d = r - 0.42 - 0.05 * cos(g * 14); m = 3; }
      else {
        const p = (ax > 0.86 || (ax > 0.7 && y < 0.8) ? y : x) / 0.44 + 0.5, q = (z > 1 ? y : z - 0.06) / 0.44, i = floor(p), j = floor(q);
        d = motif((p - i - 0.5) * 0.44, (q - j - 0.5) * 0.44, ((i + 2 * j) % 3 + 3) % 3);
      }
      if (m === 3 && d < 0) swell(0.05 * abs(sin(r * 14)) * (0.6 + 0.4 * cos(g * 14 + (r > 0.22 ? 0 : 3))));
    }
    if (d < 0) { paint(-1, m); swell(0.045 * clamp(-d * 40)); }
  }
  if (n > 0) {
    // Deep sockets with rolled rims, a sharp bridge between them, brows that curl up at the ends.
    const p = ax - 0.31, q = v - 0.2, e = disc(p, q, 0.25, 0.23);
    melt(egg(x, v - 0.06, n - 0.14, 0.56, 0.5, 0.26), 0.1, 0);
    add(hypot(e - 0.03, n - 0.38 + 0.3 * p) - 0.085, 1);
    add(limb(x, v, n, 0, 0.34, 0.42, 0, -0.04, 0.52, 0.09, 0.085), 1);
    add(tube(ax, v, n, [0.06, 0.4, 0.46, 0.07, 0.34, 0.5, 0.42, 0.075, 0.6, 0.38, 0.28, 0.06, 0.7, 0.5, 0.2, 0.035]), 1);
    // Cheekbones run down to the upper jaw and its row of teeth.
    add(limb(ax, v, n, 0.5, -0.02, 0.32, 0.24, -0.26, 0.42, 0.075, 0.1), 1);
    melt(egg(x, v + 0.26, n - 0.36, 0.33, 0.2, 0.17), 0.04, 1);
    add(box(every(x, 6, 0.105), v + 0.47 - 0.3 * x * x, n - 0.38 + 0.6 * x * x, 0.046, 0.1, 0.12, 0.035), 1);
    carve(egg(p, q, n - 0.5, 0.2, 0.18, 0.42), 0.03, 2);
    carve(max(poly(ax, v, [0.02, -0.08, 0.06, -0.08, 0.13, -0.26, 0.03, -0.24]), 0.3 - n), 0.03, 2);
  }
  return dist();
}, { step: 0.7, defaults: { socket: '#17151b' } });

// --- Maison of the West: La Rosa ----------------------------------------------------------------------------------------------------------------------------
// A paper-cut rose nearly as big as the top it is set into, its stem hanging over the front edge.

const PETALS = [[0.02, 0.12, 0.13, 0.12], [-0.08, 0.06, 0.16, 0.19], [0.13, 0.05, 0.15, 0.2], [0.03, -0.06, 0.24, 0.2], [0.02, 0.18, 0.29, 0.24], [-0.19, 0.06, 0.22, 0.28], [0.22, 0.06, 0.21, 0.27]];
const SEPALS = [[-0.36, -0.34, -0.2, -0.2, 0.04, -0.28, 0.02, -0.46, -0.14, -0.62, -0.3, -0.52], [-0.46, -0.02, -0.42, 0.16, -0.1, 0.1, 0.02, -0.3, -0.24, -0.26], [0.48, 0.02, 0.43, 0.18, 0.05, 0.1, -0.06, -0.3, 0.2, -0.3, 0.42, -0.14]];
const LEAVES = [[0.0, -0.44, 0.26, -0.28, 0.66, -0.2, 0.56, -0.42, 0.3, -0.52], [0.04, -0.46, 0.3, -0.52, 0.5, -0.7, 0.24, -0.72], [-0.16, -0.5, -0.04, -0.5, 0.04, -0.88, -0.06, -0.92]];

model('66faf305', 'Maison of the West', 'La Rosa', 'body rose leaf', {}, (x, y, z) => {
  const c = cap(x, y, z, 0.74, 0.05, 0.02, 1.0);
  begin();
  add(c, 0);
  if (z > 0.7 && c < 0.2) {
    const u = (x + 0.05) / 1.28, w = (y - 0.18) / 1.28;
    let leaf = 9;
    for (const l of LEAVES) leaf = min(leaf, poly(x, y, l));
    add(smax(leaf - 0.01, c - 0.02, 0.02), 2);
    // Petals in the order they lie, topmost first; the first one under the point wins.
    let near = 9, all = 9;
    for (const [a, b, p, q] of PETALS) { const d = disc(u - a, w - b, p, q); all = min(all, d); if (near === 9 && d < 0) near = d; }
    for (const l of SEPALS) { const d = poly(u, w, l) - 0.03; all = min(all, d); if (near === 9 && d < 0) near = d; }
    add(smax(all * 1.28, c - 0.045, 0.02), 1);
    const eye = hypot(u - 0.02, (w - 0.12) * 1.2), t = atan2((w - 0.12) * 1.2, u - 0.02) / (2 * PI), g = eye / 0.07 - t;
    if (all < 0 && dist() < 0.05 && (near > -0.022 || (eye < 0.12 && abs(g - round(g)) < 0.2))) swell(-0.045);
  }
  return dist();
}, { step: 0.75 });

// --- Suited Up Keycaps: Keybuto III ----------------------------------------------------------------------------------------------------------------------------------
// A samurai's helmet and war mask set into a box of laced armour: a wide visor with a forked crest standing on it,
// curled plates at the temples, a square scowling face and a rope knotted under the chin.

const FORK = [-0.2, 0.24, 0.2, 0.24, 0.4, 0.38, 0.5, 0.62, 0.66, 0.98, 0.4, 1.06, 0.28, 0.74, 0.16, 0.54, -0.2, 0.5];

model('35edabb2', 'Suited Up Keycaps', 'Keybuto III', 'body helm crest gem face mouth tooth tongue curl rope eye', { helm: 'body', crest: 'helm', gem: 'tooth', face: 'body', tongue: 'face', curl: 'helm', rope: 'body', eye: 'face' }, (x, y, z) => {
  const ax = abs(x), xx = x * x, Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const box0 = wedge(x, y, z, 0.86, 0.1, 1.0, 0.16, 0.14);
  add(box0, 0);
  if (box0 > 0.9) return box0 - 0.7; // the crest stands well clear of the armour
  // Laced plates in rows down the sides and the back, each row lapping over the next.
  if (box0 < 0.1 && (ax > 0.76 || y > 0.7)) { const f = z / 0.23, g = (ax > 0.76 && y < 0.8 ? y : x) / 0.2; swell(0.05 * (1 - f + floor(f)) - 0.03 * clamp(1 - abs(g - round(g)) * 9) - 0.02); }
  if (n > -0.5) {
    // Plates hanging either side of the face, and the rope.
    add(box(ax - 0.72, v + 0.44, n - 0.14, 0.13, 0.42, 0.14, 0.05) + 0.02 * clamp(sin(v * 26) * 2), 0);
    add(tube(ax, v, n, [0, -0.95, 0.28, 0.08, 0.3, -0.86, 0.3, 0.07, 0.54, -0.62, 0.28, 0.06]) - 0.012 * sin((ax * 1.4 - v) * 30), 9);
    // Helmet bowl; the visor is highest in the middle and sweeps down to the temples.
    add(smax(egg(x, v - 0.46, n + 0.06, 0.8, 0.54, 0.56), 0.26 - 0.3 * xx - v, 0.05), 1);
    add(max(hypot((v - 0.25 + 0.32 * xx) * 0.75, n - 0.5 + 0.38 * xx) - 0.1, ax - 0.84), 1);
    add(tube(ax, v, n, [0.68, 0.2, 0.26, 0.1, 0.88, 0.26, 0.24, 0.11, 0.99, 0.1, 0.24, 0.1, 0.84, -0.04, 0.27, 0.09]), 8);
    if (v > 0) {
      // The crest: a fork with blunt ends, a flower and a gem where it joins.
      add(smax(poly(ax, v, FORK), abs(n - 0.61 - 0.06 * v) - 0.07, 0.04), 2);
      const r = hypot(x, v - 0.42);
      if (r < 0.5) add(smax(r - 0.2 - 0.025 * cos(atan2(v - 0.42, x) * 7), abs(n - 0.66) - 0.1, 0.05), 2);
      add(egg(x, v - 0.42, n - 0.75, 0.1, 0.1, 0.08), 3);
    }
    if (v > 0.45 || n < -0.1) return dist();
    // The mask, broad at the brow and narrow at the chin.
    add(smax(box(x, v + 0.3, n - 0.14, 0.58 + 0.12 * v, 0.62, 0.35, 0.16), egg(x, v + 0.26, n - 0.02, 0.74, 0.8, 0.51), 0.08), 4);
    carve(egg(ax - 0.26, v + 0.01, n - 0.54, 0.17, 0.11, 0.12), 0.05, 4);
    add(egg(ax - 0.26, v + 0.01, n - 0.42, 0.125, 0.065, 0.06), 10);
    melt(tube(ax, v, n, [0.06, 0.05, 0.52, 0.07, 0.28, 0.13, 0.49, 0.075, 0.5, 0.1, 0.34, 0.05]), 0.04, 4);
    melt(limb(x, v, n, 0, 0.08, 0.5, 0, -0.18, 0.58, 0.07, 0.11), 0.05, 4);
    melt(egg(ax - 0.12, v + 0.2, n - 0.54, 0.08, 0.07, 0.08), 0.03, 4);
    // Folds run from the nose round a mouth that is turned down and roaring.
    const w = v + 0.47 + 0.7 * xx;
    melt(tube(ax, v, n, [0.16, -0.24, 0.48, 0.07, 0.38, -0.38, 0.4, 0.08, 0.42, -0.62, 0.32, 0.06]), 0.05, 4);
    melt(egg(x, w + 0.14, n - 0.42, 0.34, 0.08, 0.1), 0.04, 4);
    carve(max(egg(x, w, n - 0.52, 0.36, 0.14, 0.32), 0.32 - n), 0.03, 5);
    add(box(every(x, 5, 0.105), w - 0.08, n - 0.4 + 0.3 * xx, 0.045, 0.04, 0.06, 0.02), 6);
    add(egg(x, w + 0.08, n - 0.34, 0.2, 0.06, 0.1), 7);
    melt(limb(x, v, n, 0, -0.72, 0.38, 0, -0.86, 0.38, 0.13, 0.08), 0.06, 4);
  }
  return dist();
}, { step: 0.7, defaults: { mouth: '#1a1014', tooth: '#f0e8d8' } });
