// The second half of the 40 begun in models2.js.

import {
  begin, add, melt, carve, paint, swell, dist, smax, clamp, smooth,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, tube,
} from '../../render/sdf.js';
import { every, square, hood, roundEar, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { model, MORE, C, S, wedge } from './models2.js';

const { abs, max, min, hypot, sin, cos, atan2, round, floor, PI } = Math;

// --- Craftkey: Valis and Barlas ---------------------------------------------------
// Two blindfolded shamans with the same calm face, dressed very differently.

const shaman = (x, v, n, skin, wrap, lip) => {
  add(egg(x, v + 0.24, n - 0.3, 0.44, 0.58, 0.36), skin);
  melt(egg(x, v + 0.7, n - 0.46, 0.17, 0.12, 0.13), 0.16, skin);
  add(max(egg(x, v + 0.24, n - 0.3, 0.475, 0.62, 0.395), abs(v + 0.03) - 0.13), wrap);
  melt(limb(x, v, n, 0, 0.02, 0.64, 0, -0.34, 0.74, 0.04, 0.07), 0.05, skin);
  melt(egg(abs(x) - 0.07, v + 0.35, n - 0.67, 0.05, 0.045, 0.05), 0.03, skin);
  add(egg(x, v + 0.53, n - 0.6, 0.12, 0.05, 0.07), lip);
};

model('4e37614b', 'Craftkey', 'Valis', 'body face wrap lip mane head trim spot bobble suit button', { head: 'body', wrap: 'body', trim: 'mane', spot: 'trim', bobble: 'trim', suit: 'body', button: 'trim' }, (x, y, z) => {
  const far = hypot(x, y, z - 0.6) - 1.65;
  if (far > 0.25) return far;
  const ax = abs(x), Y = y - 0.02, Z = z - 0.86, v = Y * C + Z * S, n = Z * C - Y * S;
  begin();
  // The bust is the cap: round shoulders, hair hanging down on both sides.
  add(smax(cap(x, y, z, 0.96, 0.42, 0, 1.2), n - 0.26, 0.3), 0);
  add(egg(ax - 0.76, v + 0.36, n - 0.08, 0.22, 0.72, 0.36) - 0.014 * sin((v + ax) * 30), 4);
  shaman(x, v, n, 1, 2, 3);
  // Tall hat band, wider at the top, sewn all over with beads.
  const R = 0.88 + 0.16 * (v - 0.2), q = hypot(x, (n + 0.06) * 1.18), a = atan2(x, n + 0.06);
  add(smax(q - R, abs(v - 0.48) - 0.27, 0.04), 5);
  add(hypot(q - R - 0.005, v - 0.21) - 0.055, 6);
  const c = a * 8, row = (v - 0.5) / 0.115;
  if (abs(row) < 1.5) paint(hypot((c - round(c)) * 0.115, (row - round(row)) * 0.115) - 0.043, 7);
  // Tassels and pompoms beside the face.
  add(limb(ax, v, n, 0.52, 0.18, 0.5, 0.56, -0.26, 0.46, 0.07, 0.09) - 0.012 * sin(v * 44), 6);
  add(ball(ax - 0.56, v + 0.48, n - 0.44, 0.185), 8);
  // Banded collar with a brooch, and one more on the brow.
  add(egg(x, v + 1.02, n - 0.12, 0.72, 0.24, 0.32), 9);
  add(ball(x, v + 0.98, n - 0.43, 0.1), 10);
  add(egg(x, v - 0.13, n - 0.68, 0.15, 0.09, 0.08), 10);
  return dist();
}, { step: 0.8, defaults: { face: '#f0c4ae', lip: '#d8686a' } });

model('acf0b26b', 'Craftkey', 'Barlas', 'body face wrap lip plume mane skull socket bobble gear fang', { mane: 'plume', wrap: 'body', bobble: 'mane', gear: 'mane', fang: 'skull' }, (x, y, z) => {
  const far = hypot(x, y, z - 0.6) - 1.65;
  if (far > 0.25) return far;
  const ax = abs(x), Y = y - 0.02, Z = z - 0.8, v = Y * C + Z * S, n = Z * C - Y * S;
  begin();
  // One round head. Broad feathers lie over the crown and down the sides, two colours taking turns.
  add(smax(cap(x, y, z, 0.96, 0.42, 0, 1.3), n - 0.3, 0.45), 0);
  if (dist() < 0.3) {
    const a = atan2(ax, v + 0.05), i = clamp(round((a - 0.22) / 0.44), 0, 4), b = a - 0.22 - i * 0.44, r = hypot(x, v + 0.05);
    add(egg(r * sin(b), r * cos(b) - 0.74, n - 0.2 + 0.55 * max(0, r - 0.5), 0.19, 0.4, 0.17), i & 1 ? 5 : 4);
    const s = PI / 8, t = atan2(y, x), j = round(t / s), q = square(x, y);
    if (y > -0.55) add(egg(q * sin(t - j * s), z - 0.48, q * cos(t - j * s) - 0.94, 0.19, 0.46, 0.12), j & 1 ? 4 : 5);
  }
  shaman(x, v + 0.06, n, 1, 2, 3);
  // The bird skull: broad brow, big hollow eyes, beak down over the nose.
  add(egg(x, v - 0.36, n - 0.5, 0.56, 0.28, 0.27), 6);
  melt(limb(ax, v, n, 0.1, 0.48, 0.7, 0.56, 0.52, 0.44, 0.13, 0.1), 0.06, 6);
  melt(limb(x, v, n, 0, 0.3, 0.74, 0, -0.2, 0.84, 0.17, 0.03), 0.08, 6);
  carve(egg(ax - 0.3, v - 0.29, n - 0.76, 0.165, 0.13, 0.17), 0.03, 7);
  // Pompoms and long feathers hanging beside the face.
  add(ball(ax - 0.68, v - 0.06, n - 0.4, 0.17), 8);
  add(egg(ax - 0.6, v + 0.46, n - 0.36, 0.13, 0.4, 0.14), 4);
  // Collar: teeth on a cord around a cog.
  add(smax(hypot(v + 0.92, n - 0.22) - 0.12, ax - 0.7, 0.05), 0);
  add(limb(every(x, 8, 0.19), v, n, 0, -0.94, 0.33, 0, -1.12, 0.36, 0.06, 0.025), 10);
  add(max(hypot(x, v + 0.92) - 0.17 - 0.015 * sin(atan2(x, v + 0.92) * 8), abs(n - 0.34) - 0.1), 9);
  carve(max(abs(hypot(x, v + 0.92) - 0.08) - 0.022, 0.4 - n), 0.01, 9);
  return dist();
}, { step: 0.8, defaults: { face: '#f0c4ae', lip: '#d8867c', socket: '#2a2026' } });

// --- SodieCaps: Hero ------------------------------------------------------------------
// A great helm on a ruff of fur.

const TREFOIL = (u, v) => min(disc(u - 0.26, v, 0.13, 0.055), disc(u - 0.4, v, 0.06), disc(u - 0.34, v - 0.06, 0.055), disc(u - 0.34, v + 0.06, 0.055));
model('e7386da6', 'SodieCaps', 'Hero', 'body trim socket fur button', { trim: 'body', fur: 'body', button: 'fur' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.02, Z = z - 0.9, v = Y * C + Z * S, n = Z * C - Y * S;
  begin();
  add(cap(x, y, z, 0.92, 0.2, 0, 0.66), 3);
  if (dist() < 0.1) swell(0.03 * sin(x * 17 + (y - z) * 11 + 5 * noise(x * 2, y * 2, z * 3, 7)));
  const w = 1 + 0.08 * v, h = (square(x / (0.88 * w), (n + 0.08) / 0.62) - 1) * 0.62;
  add(smax(h, abs(v - 0.09) - 0.65, 0.05), 0);
  add(smax(h - 0.045, abs(v - 0.68) - 0.08, 0.03), 1);
  add(smax(h - 0.03, abs(v + 0.52) - 0.05, 0.03), 1);
  if (n > 0.2) {
    carve(down(TREFOIL(ax, v - 0.3), n, 0.38), 0.02, 2);
    carve(down(min(disc(ax - 0.32, v - 0.02, 0.035), disc(abs(ax - 0.32) - 0.085, v + 0.04, 0.035), disc(abs(ax - 0.32) - 0.05, v + 0.13, 0.035)), n, 0.38), 0.01, 2);
  }
  // Nasal bar, pointed at both ends like a blade.
  add(limb(x, v, n - 0.52, 0, 0.72, 0, 0, -0.52, 0, 0.08, 0.08), 1);
  add(limb(x, v, n, 0, 0.7, 0.5, 0, 0.92, 0.42, 0.075, 0.02), 1);
  add(limb(x, v, n, 0, -0.52, 0.52, 0, -0.74, 0.48, 0.08, 0.02), 1);
  const g = hypot(x + 0.44, v + 0.72);
  add(smax(g - 0.21, abs(n - 0.42) - 0.12, 0.04), 4);
  carve(max(abs(g - 0.12) - 0.022, 0.5 - n), 0.02, 4);
  return dist();
}, { step: 0.8, defaults: { socket: '#1d1b20' } });

// --- Alpha Keycaps: Tut ------------------------------------------------------------------
// A mummy peeping out of an ordinary cap.

model('95a2f229', 'Alpha Keycaps', 'Tut', 'body face brow patch eye pupil', { brow: 'face', patch: 'face', pupil: 'eye' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.78, 0.07, 0), 0);
  if (z > 0.7) {
    const v = y - 0.02;
    carve(down(rect(x, v, 0.57, 0.62, 0.17), z, 0.92), 0.03, 0);
    add(smax(rect(x, v, 0.53, 0.58, 0.15), hypot(x * 0.4, v * 0.3, z - 0.42) - 0.62, 0.05), 1);
    // Bandages: one round the brow, two crossing under the eyes.
    const top = 0.24 + 0.08 * x - v, low = v + 0.2 + 0.42 * x, back = v + 0.26 - 0.5 * x;
    const inside = max(rect(x, v, 0.56, 0.61, 0.16), 0.9 - z);
    paint(max(top, inside), 2);
    paint(max(low, inside), 3);
    if (z > 0.95 && inside < 0) carve(min(abs(top), abs(low), low > 0 ? abs(back) : 9, abs(v - 0.42 - 0.06 * x)) - 0.012, 0.03);
    add(egg(abs(x) - 0.21, v - 0.05, z - 1.03, 0.135, 0.195, 0.09), 4);
    paint(egg(abs(x) - 0.21, v - 0.04, z - 1.12, 0.065, 0.11, 0.09), 5);
  }
  return dist();
}, { defaults: { eye: '#1b191d' } });

// --- Azi Keycaps: Barkey v2 -------------------------------------------------------------------
// A skull looking out of a hollow log.

model('60905cc4', 'Azi Keycaps', 'Barkey v2', 'body skull eye nose knob', { skull: 'body', eye: 'skull', nose: 'skull', knob: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0, 1.0), 0);
  if (dist() < 0.12) {
    const u = z < 0.96 && ax > abs(y) ? y : x;
    swell(0.026 * (abs(sin(u * 11 + 3 * noise(x * 2, y * 2, z * 2, 5))) - 0.5));
    // A diamond cut into the front.
    if (y < -0.7 && abs(abs(x * 0.8) + abs(z - 0.42) - 0.21) < 0.045) swell(-0.05);
  }
  if (z > 0.5) {
    carve(egg(x, y - 0.04, z - 1.3, 0.78, 0.7, 0.44), 0.03, 0);
    melt(egg(x, y - 0.12, z - 0.86, 0.74, 0.56, 0.3), 0.02, 1);
    melt(egg(x, y + 0.26, z - 0.94, 0.44, 0.28, 0.22), 0.05, 1);
    // Cheekbones running down past the lower log.
    add(limb(ax, y, z, 0.66, 0.0, 0.86, 0.72, -0.66, 0.74, 0.2, 0.06), 1);
    // Big round eyes that fill their sockets.
    carve(egg(ax - 0.29, y - 0.08, z - 1.26, 0.26, 0.22, 0.2), 0.03, 1);
    add(egg(ax - 0.29, y - 0.08, z - 1.06, 0.215, 0.18, 0.1), 2);
    carve(down(poly(ax, y + 0.18, [0, 0.12, 0.09, -0.03, 0.03, -0.07, 0, 0]), z, 1.08), 0.02, 3);
    carve(max(abs(every(x, 5, 0.14)) - 0.02, abs(y + 0.38) - 0.1, 1.0 - z), 0.02, 1);
    // Bark above and below, split into planks, with pegs through the top.
    const grain = 0.022 * sin(x * 30);
    add(smax(hypot(y - 0.7, z - 0.98) - 0.19 - grain, ax - 0.66, 0.03), 0);
    add(smax(hypot(y + 0.68, z - 0.9) - 0.19 - grain, ax - 0.5, 0.03), 0);
    add(limb(ax, y, z, 0.48, -0.64, 0.98, 0.56, -0.46, 1.16, 0.11, 0.03), 0);
    add(smax(hypot(ax - 0.42, z - 1.1) - 0.1, abs(y - 0.76) - 0.17, 0.02), 4);
  }
  return dist();
}, { step: 0.7 });

// --- Nightcaps: Bombking ---------------------------------------------------------------------------
// All grin.

model('f5e4ff62', 'Nightcaps', 'Bombking v1.5', 'body eye mouth tooth', { eye: 'body', mouth: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), curve = 0.5 * x * x;
  begin();
  add(cap(x, y, z, 0.92, 0.12, 0, 0.74), 0);
  if (z > 0.4) {
    // Lower jaw: a lip that bends right round the front, bared to its gums.
    const low = y + 0.7 - curve, up = y + 0.24 - curve;
    melt(max(hypot(low, z - 0.72) - 0.17, ax - 0.86), 0.08, 0);
    // The head above it, ridged like a flame, hangs over the open mouth.
    const ridge = 0.022 * sin(atan2(x, y + 0.4) * 17);
    melt(smax(egg(x, y - 0.2, z - 0.76, 0.92, 0.78, 0.62) - ridge, -up, 0.1), 0.05, 0);
    melt(max(hypot(up - 0.06, z - 1.04) - 0.11, ax - 0.8), 0.08, 0);
    carve(max(abs(y + 0.46 - curve) - 0.17, ax - 0.86, 0.62 - z, z - 0.98), 0.05, 2);
    const e = every(x, 12, 0.135);
    if (ax < 0.84) {
      add(limb(e, y - curve, z, 0, -0.27, 1.02, 0, -0.39, 0.88, 0.068, 0.02), 3);
      add(limb(e, y - curve, z, 0, -0.64, 0.82, 0, -0.6, 0.96, 0.066, 0.025), 3);
    }
    // Scowl over slit eyes, a blunt snout, and a crown of spikes round the back.
    melt(limb(ax, y, z, 0.12, -0.02, 1.32, 0.66, 0.24, 1.18, 0.09, 0.07), 0.06, 0);
    melt(egg(x, y + 0.1, z - 1.24, 0.18, 0.13, 0.1), 0.06, 0);
    add(egg(ax - 0.44, y + 0.05, z - 1.15, 0.17, 0.08, 0.1), 1);
    melt(limb(x, y, z, 0, 0.6, 1.16, 0, 1.0, 1.7, 0.25, 0.02), 0.08, 0);
    melt(limb(ax, y, z, 0.4, 0.54, 1.12, 0.6, 0.92, 1.62, 0.24, 0.02), 0.08, 0);
    melt(limb(ax, y, z, 0.7, 0.3, 0.98, 1.06, 0.56, 1.42, 0.22, 0.02), 0.08, 0);
  }
  return dist();
}, { step: 0.75 });

// --- DeagCaps: Bean -----------------------------------------------------------------------------------
// A small round imp with twisted horns.

model('6aeca484', 'DeagCaps', 'Bean', 'body antlerL antlerR eye cheek mouth arm belly', { antlerL: 'body', antlerR: 'antlerL', cheek: 'body', arm: 'body', belly: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Soft as dough: a rounded cube, highest at the back.
  add(smax(cap(x, y, z, 0.93, 0.4, 0, 1.16), (z - 1.06) * 0.95 - y * 0.32, 0.4), 0);
  melt(egg(x, y + 0.04, z - 0.56, 0.98, 0.97, 0.58), 0.16, 0);
  add(limb(ax, y, z, 0.62, 0.46, 1.0, 0.9, 0.64, 1.46, 0.31, 0.08) - 0.012 * sin(z * 30 - ax * 6 + y * 6), x < 0 ? 1 : 2);
  if (z > 0.2) {
    // A cat's muzzle over a small open mouth; n is the height above the skin.
    const n = dist();
    add(egg(x, y + 0.26, n, 0.13, 0.12, 0.05), 5);
    melt(egg(ax - 0.1, y + 0.13, n, 0.14, 0.08, 0.07), 0.02, 0);
    add(egg(ax - 0.4, y - 0.02, n, 0.1, 0.15, 0.05), 3);
    add(egg(ax - 0.6, y + 0.16, n, 0.11, 0.065, 0.045), 4);
    // Stubby arms resting on the tummy.
    melt(limb(ax, y, z, 0.72, -0.7, 0.8, 0.54, -0.86, 0.64, 0.16, 0.13), 0.1, 6);
    paint(max(hypot(x, (z - 0.2) * 1.1) - 0.5, y + 0.6), 7);
  }
  return dist();
}, { defaults: { eye: '#1b191d', mouth: '#d8505c' } });

// --- Alpha Keycaps: Prayge ---------------------------------------------------------------------------------

model('d4bde7d0', 'Alpha Keycaps', 'Prayge', 'body hand suit', { suit: 'body', hand: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.07, 0), 0);
  if (z > 0.8) {
    // Two hands pressed together, seen from the side, fingers up.
    const u = (x * 0.98 + y * 0.12) / 1.18, v = y * 0.98 - x * 0.12;
    melt(egg(u, v + 0.12, z - 1.05, 0.25, 0.3, 0.14), 0.02, 1);
    for (let i = 0; i < 4; i++) add(limb(u, v, z, -0.15 + i * 0.1, 0, 1.12, -0.11 + i * 0.085, 0.6 - 0.05 * (i - 1.4) ** 2 * 1.6, 1.1, 0.062, 0.045), 1);
    add(limb(u, v, z, 0.18, -0.12, 1.1, 0.34, 0.2, 1.08, 0.07, 0.045), 1);
    add(limb(u, v, z, -0.22, -0.08, 1.04, -0.24, 0.34, 1.04, 0.06, 0.045), 1);
    add(egg(u + 0.32, v + 0.44, z - 1.04, 0.24, 0.13, 0.13), 2);
    add(egg(u - 0.18, v + 0.5, z - 1.05, 0.32, 0.17, 0.16), 2);
  }
  return dist();
});

// --- Artkey: Bull and Exmor ------------------------------------------------------------------------------------

///////// The second bull sulks: hair on the forehead wound up like a fingerprint, brows pulled down over small eyes,
// a drooping nose with two gaping nostrils and a sour mouth. The beard springs from beside the nose, over and
// down in thick strands; behind it wavy locks run back along the sides.

const BULLHORN = [0.62, 0.42, 0.1, 0.19, 0.76, 0.58, 0.18, 0.26, 0.84, 0.8, 0.24, 0.23, 0.78, 0.98, 0.32, 0.17, 0.64, 1.06, 0.42, 0.11, 0.54, 1.12, 0.5, 0.065, 0.52, 1.24, 0.54, 0.02];
/** A strand of hair: 1 along its back, 0 in the groove to the next one. */
const strand = (p) => { const f = p - floor(p) - 0.5; return 1 - 4 * f * f; };
model('a6172380', 'Artkey', 'Bull v2', 'body horn mane brow eye nose muzzle ear nostril', { mane: 'body', brow: 'body', horn: 'body', nose: 'body', muzzle: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The head is the cap. b walks along the side and on round the back.
  const hull = wedge(x, y, z, 0.92, 0.4, 1.26, 0.2, 0.3), b = y > ax ? 2 * y - ax : y;
  if (hull > 0.85) return hull - 0.65;
  add(hull < 0.1 ? hull - 0.11 * strand(z * 4.6 - 1.1 * b + 0.45 * sin(b * 6.5 + z * 3)) + 0.05 + 0.08 * smooth(-0.05, -0.3, v) : hull, 2);
  const beard = max(smax(hull - 0.035, v + 0.16, 0.12), -z);
  add(beard < 0.1 ? beard - 0.09 * strand(hypot(x * 0.95, v + 0.92, 0.6 * (n - 0.3)) * 6.6 + 0.3 * sin(v * 9 + ax * 3)) + 0.05 : beard, 2);
  if (n > 0) {
    // Face, with folds of skin beside the nose.
    const face = egg(x, v + 0.04, n - 0.12, 0.68, 0.5, 0.38);
    add(face < 0.08 ? face - 0.03 * strand((ax * 0.5 + v * 0.8) * 7) : face, 0);
    // Forehead: one swirl of hair over heavy brows that meet in a crease.
    const w = v - 0.54, mop = egg(x, w, n - 0.12, 0.5, 0.52, 0.44);
    add(mop < 0.1 ? mop - 0.05 * strand(hypot(x * 1.15, w + 0.05 * sin(x * 9)) * 9 - atan2(x, w) / (2 * PI)) + 0.02 : mop, 2);
    melt(tube(ax, v, n, [0.09, 0.14, 0.46, 0.13, 0.36, 0.26, 0.42, 0.14, 0.62, 0.42, 0.22, 0.1]) - 0.02 * strand(v * 9 - ax * 4), 0.04, 3);
    const p = (ax - 0.36) * 0.94 + (v + 0.0) * 0.34, q = (v + 0.0) * 0.94 - (ax - 0.36) * 0.34;
    carve(egg(p, q + 0.01, n - 0.52, 0.21, 0.11, 0.18), 0.04, 0);
    add(egg(p, q, n - 0.39, 0.16, 0.09, 0.1), 4);
    // The nose.
    add(egg(ax - 0.37, v + 0.48, n - 0.44, 0.27, 0.23, 0.26), 5);
    melt(limb(x, v, n, 0, 0.04, 0.42, 0, -0.34, 0.58, 0.14, 0.3), 0.12, 5);
    carve(egg(ax - 0.39, v + 0.54, n - 0.68, 0.16, 0.15, 0.22), 0.04, 8);
    // Lips, turned down, over a tuft of beard.
    add(egg(x, v + 0.8, n - 0.34, 0.5, 0.2, 0.26), 6);
    melt(tube(ax, v, n, [0, -0.73, 0.6, 0.07, 0.24, -0.78, 0.56, 0.08, 0.52, -0.95, 0.36, 0.06]), 0.03, 6);
    add(tube(ax, v, n, [0, -0.91, 0.6, 0.085, 0.24, -0.95, 0.55, 0.075, 0.42, -1.03, 0.42, 0.05]), 6);
    add(egg(x, v + 1.1, n - 0.38, 0.27, 0.2, 0.2) - 0.03 * strand(x * 8 + 0.5), 2);
  }
  if (v > 0) add(tube(ax, v, n, BULLHORN), 1);
  // Ears hang down below the horns and curl up at the tip.
  add(tube(ax, v, n, [0.78, 0.2, 0.18, 0.1, 0.9, 0.02, 0.24, 0.13, 0.86, -0.16, 0.26, 0.08, 0.76, -0.16, 0.28, 0.04]), 7);
  return dist();
}, { step: 0.75, defaults: { eye: '#c8242c', nostril: '#2a1a20' } });

model('2ff9a1d7', 'Artkey', 'Exmor', 'body visor rim ring button knob', { rim: 'ring', ring: 'body', button: 'ring', knob: 'button' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.04, q = square(x, Y);
  begin();
  add(cap(x, y, z, 0.94, 0.26, 0, 0.72), 0);
  add(max(cap(x, y, z, 0.955, 0.26, 0, 0.735), abs(x) - 0.04, y), 2); // front seam
  if (z > 0.4) {
    // Most of the cap is glass: a tall dome with softly squared shoulders.
    add((hypot((2 * q + hypot(x, Y)) / 2.46, (z - 0.72) / 0.98) - 1) * 0.72, 1);
    add(hypot(q - 0.83, z - 0.76) - 0.095, 2);
    add(egg(ax - 0.86, Y, z - 0.94, 0.09, 0.26, 0.22), 2);
  }
  // Fat ribbed hose across the front of the collar.
  add(smax(hypot(y + 0.78, z - 0.84) - 0.23 - 0.024 * sin(x * 34), ax - 0.42, 0.05), 3);
  // Valves on the suit.
  add(ball(x + 0.62, y + 0.96, z - 0.4, 0.13), 5);
  add(ring(x + 0.32, (z - 0.34) * 0.97 + (y + 1.0) * 0.2, y + 1.0, 0.09, 0.055), 4);
  add(smax(hypot(y + 0.96, z - 0.36) - 0.13 - 0.02 * sin(x * 52), abs(x - 0.5) - 0.22, 0.04), 5);
  add(ball(ax - 1.0, abs(y - 0.1) - 0.26, z - 0.38, 0.12), 4);
  return dist();
}, { step: 0.8 });

// --- Destroyer Caps: RAWR --------------------------------------------------------------------------------------------
// A mouth with a cap attached.

const LIPS = [0.92, 0.5, 0.02, 0.085, 0.1, 0.56, 0.05, 0.095, -0.5, 0.48, 0.05, 0.1, -0.76, 0.2, 0.05, 0.1, -0.78, -0.18, 0.04, 0.1, -0.56, -0.52, 0.04, 0.1, -0.1, -0.64, 0.04, 0.1, 0.92, -0.6, 0.0, 0.09];
model('92223e8c', 'Destroyer Caps', 'RAWR', 'body lip tooth mouth eye bobble', { lip: 'body', tooth: 'body', mouth: 'body', eye: 'lip', bobble: 'eye' }, (x, y, z) => {
  // The top slopes a little towards you and is nearly all mouth: u, v lie on it and n stands out of it.
  const Z = z - 1.0, v = y * 0.955 + Z * 0.296, n = Z * 0.955 - y * 0.296;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.12, 0, 1.4), n, 0.1), 0);
  if (z > 0.4) {
    melt(limb(x, v, n, 0.6, 0.66, -0.06, 0.86, 0.86, 0.06, 0.18, 0.04), 0.1, 0);
    carve(down(max(rect(x - 0.3, v + 0.04, 1.06, 0.56, 0.36), x - 0.8), n, -0.26), 0.04, 3);
    add(tube(x, v, n, LIPS), 1);
    // Six crooked, three-sided teeth, each as long as the mouth is half open.
    for (const [a, b, r, t] of [[-0.36, -0.3, 0.17, -0.1], [0.12, 0.08, 0.18, -0.16], [0.6, 0.56, 0.16, -0.08]]) add(limb(x, v, n, a, 0.42, -0.12, b, t, -0.02, r, 0.03), 2);
    for (const [a, b, r, t] of [[-0.44, -0.3, 0.16, 0.0], [-0.06, -0.1, 0.18, 0.04], [0.38, 0.32, 0.19, 0.06], [0.72, 0.74, 0.14, -0.1]]) add(limb(x, v, n, a, -0.48, -0.12, b, t, -0.03, r, 0.03), 2);
    add(ball(x + 0.62, v - 0.72, n - 0.12, 0.26), 4);
    add(ball(x + 0.1, v - 0.76, n - 0.08, 0.2), 5);
  }
  return dist();
}, { step: 0.85 });

// --- Wheat Keys: Pine Blank ----------------------------------------------------------------------------------------------

model('2eb663de', 'Wheat Keys', 'Pine Blank', 'body tree trunk', { trunk: 'tree' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0.02), 0);
  if (z > 0.8) {
    const u = x / 1.28, v = (y - 0.06) / 1.2, t = (v + 0.36) / 0.92, tier = t * 6 + abs(u) * 1.6;
    add(slab(rect(u, v + 0.42, 0.07 - 0.12 * (v + 0.42), 0.13, 0.02), z, 0.9, 1.13, 0.03), 2);
    // Boughs: a triangle with a ragged edge, combed with needles.
    const w = 0.32 * (1 - t) + 0.13 * (1 - (tier - floor(tier))) * (1.1 - t);
    const d = max((abs(u) - w) * 0.8, -v - 0.4 - 0.1 * abs(u), v - 0.56);
    add(slab(d, z, 0.9, 1.13 + 0.015 * sin((v * 1.6 + abs(u) * 1.4) * 30), 0.03), 1);
  }
  return dist();
}, { step: 0.8 });

// --- Booper-Omniclectic: Keywok and Colonel ---------------------------------------------------------------------------------

model('308237e9', 'Booper-Omniclectic', 'Keywok', 'body face eye nose lip ear tuft button', { eye: 'body', nose: 'face', lip: 'nose', ear: 'face', tuft: 'ear', button: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The hood is the cap, drawn snugly round a big shaggy face.
  add(wedge(x, y, z, 0.92, 0.36, 1.32, 0.42, 0.34), 0);
  if (dist() > 0.7) return dist() - 0.5; // clear of the ears
  if (n > 0) {
    melt(hypot(disc(x, v + 0.16, 0.86, 0.88), n - 0.33) - 0.08, 0.26, 0);
    melt(limb(x, v, n, -0.6, 0.52, 0.36, 0.3, 0.74, 0.44, 0.06, 0.05), 0.05, 0);
    add(egg(x, v + 0.17, n - 0.28, 0.79, 0.81, 0.36) - 0.009 * strands(x, v, -0.1, 19) * min(1, 1.4 * hypot(x, v + 0.1)), 1);
    carve(egg(ax - 0.33, v - 0.02, n - 0.72, 0.22, 0.21, 0.14), 0.05, 1);
    add(egg(ax - 0.33, v - 0.02, n - 0.56, 0.19, 0.18, 0.08), 2);
    add(egg(x, v + 0.2, n - 0.64, 0.2, 0.14, 0.12), 3);
    melt(egg(x, v + 0.32, n - 0.64, 0.1, 0.11, 0.1), 0.05, 3);
    add(egg(x, v + 0.52, n - 0.6, 0.28, 0.065, 0.09), 4);
    add(egg(x, v + 0.64, n - 0.56, 0.23, 0.065, 0.09), 4);
    for (const [bx, bv] of [[0.42, 0.56], [-0.16, 0.76]]) add(egg(x - bx, v - bv, n - 0.44, 0.1, 0.1, 0.08), 7);
  }
  roundEar(ax, y, z, 0.76, 0.52, 1.18, 0.36, 5, 6);
  return dist();
}, { step: 0.8 });

model('7f78572f', 'Booper-Omniclectic', 'Colonel', 'body ring visor nose muzzle tooth pupil', { ring: 'body', visor: 'ring', nose: 'body', muzzle: 'body', pupil: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A soft cushion pinched at the far corners, and one face right across it.
  add(wedge(x, y, z, 0.92, 0.34, 1.2, 0.42, 0.34), 0);
  melt(limb(ax, y, z, 0.6, 0.54, 0.96, 0.84, 0.74, 1.1, 0.28, 0.15), 0.2, 0);
  if (n > 0) {
    // A moustache as wide as the cap: two heavy lobes combed down and out from the nose.
    const w = 0.01 * sin(26 * atan2(v + 0.02, ax + 0.12) + 7 * hypot(ax, v));
    add(egg(ax * 0.96 + (v + 0.44) * 0.28 - 0.42, (v + 0.44) * 0.96 - ax * 0.28 + 0.12, n - 0.36, 0.56, 0.4, 0.29) - w, 4);
    add(box(ax - 0.085, v + 0.56, n - 0.6, 0.075, 0.17, 0.07, 0.02), 5);
    melt(egg(ax - 0.14, v + 0.22, n - 0.58, 0.2, 0.13, 0.12), 0.06, 4);
    add(egg(x, v - 0.0, n - 0.54, 0.25, 0.15, 0.15), 3);
    add(limb(x, v, n, 0, -0.1, 0.62, 0, -0.26, 0.64, 0.05, 0.03), 3);
    carve(ball(ax - 0.13, v + 0.06, n - 0.69, 0.06), 0.03, 3);
    // Monocle on one side, a wink on the other.
    melt(limb(x, v, n, 0.2, 0.44, 0.44, 0.66, 0.5, 0.36, 0.1, 0.07), 0.1, 0);
    carve(limb(x, v, n, 0.3, 0.24, 0.52, 0.68, 0.34, 0.42, 0.05, 0.03), 0.04, 6);
    add(ring(x + 0.52, v - 0.32, n - 0.42, 0.24, 0.065), 1);
    add(egg(x + 0.52, v - 0.32, n - 0.38, 0.23, 0.23, 0.08), 2);
  }
  return dist();
}, { step: 0.8, defaults: { tooth: '#f4f1ea' } });

// --- Suited Up Keycaps: Snapper ------------------------------------------------------------------------------------------------

/** Rings of blunt pyramids standing on a dome: rows of [count, radius, height, size, tilt, phase]. */
const facets = (x, y, z, rows) => {
  let d = 9;
  const q = hypot(x, y), a0 = atan2(y, x);
  for (const [n, R, h, s, tilt, phase] of rows) {
    const g = (2 * PI) / n, a = a0 + phase - g * round((a0 + phase) / g);
    const p = q * cos(a) - R, t = q * sin(a), k = z - h;
    const out = p * cos(tilt) - k * sin(tilt), up = p * sin(tilt) + k * cos(tilt);
    d = min(d, max((abs(out) + abs(t) + up * 1.5 - s) * 0.48, -up - 0.12));
  }
  return d;
};

const SCUTES = [[1, 0, 1.24, 0.42, 0, 0], [6, 0.46, 1.06, 0.4, 0.55, 0.52], [9, 0.8, 0.68, 0.36, 1.0, 0]];
model('5e4c1e74', 'Suited Up Keycaps', 'Snapper', 'body plate head eye foot trim', { plate: 'body', head: 'body', eye: 'head', foot: 'body', trim: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.36, 0, 0.42), 0);
  melt(egg(x, y + 0.04, z - 0.34, 0.98, 0.96, 0.38) - 0.016 * sin((x + y) * 24), 0.08, 0);
  // The shell is most of the cap: a few big blunt pyramids, and its rim slung across the front.
  const Y = y - 0.16, dome = egg(x, Y, z - 0.42, 0.95, 0.86, 0.74);
  add(dome, 1);
  for (const [k, R, h, s, tilt, phase] of SCUTES) {
    const g = (2 * PI) / k, a0 = atan2(Y, x) + phase, a = a0 - g * round(a0 / g), q = hypot(x, Y);
    const p = q * cos(a) - R, t = q * sin(a), w = z - h;
    melt(limb(p, t, w, 0, 0, -0.18, s * 0.46 * sin(tilt), 0, s * 0.46 * cos(tilt), s * 0.98, 0.07), 0.05, 1);
  }
  add(smax(dome - 0.16, abs(x * 0.5 + Y * 0.866 + 0.3) - 0.09, 0.05), 5);
  // Thick wrinkled neck and a big beaked head turned to one side.
  add(limb(x, y, z, -0.1, -0.3, 0.6, -0.26, -0.66, 0.8, 0.42, 0.35) - 0.016 * sin((y - z * 0.4) * 34), 2);
  add(egg(x + 0.3, y + 0.76, z - 0.9, 0.37, 0.35, 0.29), 2);
  melt(limb(x, y, z, -0.32, -0.94, 0.9, -0.36, -1.1, 0.76, 0.2, 0.08), 0.06, 2);
  carve(max(abs(z - 0.8 + 0.2 * (y + 1)) - 0.018, y + 0.8, abs(x + 0.32) - 0.33), 0.02, 2);
  add(ball(abs(x + 0.3) - 0.26, y + 0.88, z - 1.02, 0.08), 3);
  add(limb(abs(x + 0.3), y, z, 0.12, -0.92, 1.15, 0.32, -0.74, 1.14, 0.06, 0.05), 2);
  // Forelegs planted on the corners, with claws.
  add(limb(x, y, z, 0.58, -0.46, 0.52, 0.68, -0.78, 0.24, 0.34, 0.27) - 0.016 * sin(y * 34), 4);
  add(limb(x, y, z, -0.8, -0.36, 0.46, -0.8, -0.74, 0.22, 0.27, 0.24) - 0.016 * sin(y * 34), 4);
  add(limb(every(x - 0.7, 3, 0.16), y, z, 0, -0.96, 0.18, 0, -1.12, 0.09, 0.08, 0.03), 4);
  add(limb(every(x + 0.82, 3, 0.14), y, z, 0, -0.9, 0.17, 0, -1.05, 0.08, 0.07, 0.03), 4);
  return dist();
}, { step: 0.75 });

// --- Bro Caps: Last Pilot ----------------------------------------------------------------------------------------------------------
// A girl in the cockpit of something with teeth.

model('9b1bc32f', 'Bro Caps', 'Last Pilot', 'body gum tooth mane face eye glint knob lip', { gum: 'body', mane: 'gum', lip: 'face', knob: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v0 = y * C + Z * S, n = Z * C - y * S, v = v0 + 0.08;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.28, 0.46, 0.2), 0);
  if (dist() > 0.6) return dist() - 0.4; // clear of the lamp and the earphones
  add(smax(hypot(y + 0.02, z - 0.6) - 0.52, abs(ax - 0.96) - 0.09, 0.05), 0);
  add(smax(hypot(y + 0.02, z - 0.6) - 0.3, abs(ax - 1.03) - 0.07, 0.03), 0);
  // Lamp in a collar on top of the helmet.
  add(limb(x, y, z, 0, 0.42, 1.2, 0, 0.3, 1.32, 0.23, 0.2), 0);
  add(ball(x, y - 0.26, z - 1.38, 0.19), 7);
  if (n > -0.1) {
    // The jaws take up most of the cap and the pilot's face fills them.
    const top = v - 0.5 + 0.2 * x * x, low = v + 0.68 - 0.16 * x * x;
    carve(down(max(top, -low, ax - 0.74), n, 0.1), 0.06, 1);
    melt(max(hypot(top - 0.08, n - 0.44) - 0.14, ax - 0.78), 0.05, 0);
    melt(max(hypot(low + 0.08, n - 0.4) - 0.13, ax - 0.78), 0.05, 1);
    add(limb(ax, v, n, 0.46, 0.4, 0.34, 0.6, -0.5, 0.22, 0.16, 0.12), 3);
    add(egg(x, v - 0.34, n - 0.26, 0.54, 0.22, 0.26), 3);
    add(egg(x, v + 0.07, n - 0.16, 0.54, 0.58, 0.36), 4);
    melt(egg(x, v + 0.17, n - 0.5, 0.05, 0.06, 0.06), 0.05, 4);
    add(egg(ax - 0.23, v - 0.0, n - 0.43, 0.16, 0.18, 0.09), 5);
    paint(ball(x + (x < 0 ? 0.28 : -0.18), v - 0.08, n - 0.5, 0.07), 6);
    paint(max(abs(v + 0.33) - 0.025, ax - 0.1, 0.3 - n), 8);
    const e = every(x, 7, 0.215);
    add(egg(e, top + 0.02, n - 0.54, 0.112, 0.15, 0.13), 2);
    add(egg(e, low - 0.0, n - 0.5, 0.108, 0.13, 0.13), 2);
  }
  return dist();
}, { step: 0.8, defaults: { tooth: '#f0ead8', glint: '#f8f6f0', face: '#f4c6a4' } });

// --- Nightcaps: the smaller Eggfaces -------------------------------------------------------------------------------------------------

/** A face k times life size that grows out of a surface at zt with no edge round it. Eyes, brows and nose only. */
const mien = (x, y, z, k, zt, skin, eye) => {
  const u = x / k, au = abs(u), v = y / k, h = (z - zt) / k;
  melt(egg(u, v - 0.02, h + 0.3, 0.62, 0.66, 0.34) * k, 0.24 * k, skin);
  carve(egg(au - 0.31, v - 0.15, h - 0.25, 0.23, 0.15, 0.2) * k, 0.1 * k);
  melt(limb(au, v, h, 0.13, 0.33, 0.12, 0.56, 0.35, 0.02, 0.055, 0.035) * k, 0.08 * k, skin);
  melt(limb(u, v, h, 0, 0.28, 0.1, 0, -0.06, 0.22, 0.05, 0.085) * k, 0.08 * k, skin);
  melt(egg(au - 0.095, v + 0.08, h - 0.14, 0.065, 0.055, 0.06) * k, 0.03 * k, skin);
  add(egg(au - 0.31, v - 0.13, h - 0.07, 0.175, 0.1, 0.08) * k, eye);
};

model('cfaf36bb', 'Nightcaps', 'Eggface - Piccolo', 'body face eye lip', { face: 'body', eye: 'face', lip: 'face' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.13, 0), 0);
  // The far half of a soft cap is the face: wide eyes, and lips pursed to whistle.
  if (z > 0.7) {
    paint(max(square(x, y - 0.06) - 0.72, 0.88 - z), 1);
    mien(x, y - 0.24, z, 1.02, 1.01, 1, 2);
    melt(hypot(hypot(x, (y + 0.12) * 0.9) - 0.07, z - 1.14) - 0.055, 0.05, 3);
  }
  return dist();
}, { name: 'Eggface: Piccolo' });

model('54fa6cae', 'Nightcaps', 'Eggface - Faceted', 'body face eye lip brow', { face: 'body', eye: 'face', lip: 'face', brow: 'face' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Cut like a gem: ridges climb from the front corners to the corners of the mouth, and on to the brow.
  add(smax(max(ax * 0.955 + z * 0.295 - 0.955, y * 0.955 + z * 0.295 - 0.975), max(ax * 0.619 - y * 0.342 + z * 0.707 - 0.961, z * 0.592 - y * 0.806 - 0.806, z - 1.05, -z), 0.03), 0);
  if (z > 0.6) {
    paint(0.93 - z, 1);
    mien(x, y - 0.3, z, 0.98, 1.0, 1, 2);
    melt(limb(ax, y, z, 0, -0.03, 1.13, 0.22, -0.05, 1.03, 0.055, 0.03), 0.03, 3);
    melt(limb(ax, y, z, 0, -0.14, 1.1, 0.15, -0.11, 1.03, 0.06, 0.035), 0.03, 3);
    paint(max(abs(y - 0.59) - 0.05, abs(ax - 0.33) - 0.21), 4);
  }
  return dist();
}, { name: 'Eggface: Faceted' });

// --- Amidst The Clouds: Cloud Cap ----------------------------------------------------------------------------------------------------------

const puff = (u, v) => min(disc(u + 0.02, v - 0.14, 0.32), disc(u + 0.4, v + 0.04, 0.2), disc(u - 0.4, v + 0.05, 0.2), rect(u, v + 0.12, 0.4, 0.13, 0.1));
const swirl = (u, v) => {
  const r = hypot(u + 0.02, v - 0.1), a = (atan2(v - 0.1, u + 0.02) + PI) / (2 * PI), t = r / 0.13 - a;
  return r < 0.24 ? (abs(t - round(t)) - 0.24) * 0.13 : 9;
};
model('edc3824c', 'Amidst The Clouds', 'Cloud Cap', 'body tile logo', { tile: 'body', logo: 'tile' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0.03), 0);
  if (z > 0.8) {
    paint(max(rect(x, y - 0.03, 0.72, 0.72, 0.12), 0.98 - z), 1);
    // A filled, puffy cloud: outline, curl and the flick of its tail stand a little higher.
    const v = y - 0.08, d = puff(x, v);
    add(slab(min(d, poly(x, v, [0.24, -0.2, -0.16, -0.2, -0.34, -0.42, 0.02, -0.32])), z, 0.9, 1.1, 0.05), 2);
    add(slab(min(abs(d + 0.035) - 0.035, swirl(x, v)), z, 0.9, 1.16, 0.04), 2);
  }
  return dist();
});

// --- Nightcaps: Moondrop -------------------------------------------------------------------------------------------------------------------------

model('bd9f6479', 'Nightcaps', 'Moondrop', 'body tile logo', { tile: 'body', logo: 'tile' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.06, 0.03), 0);
  if (z > 0.8) {
    paint(max(rect(x, y - 0.03, 0.66, 0.68, 0.14), 0.98 - z), 1);
    // A slim drop, straight-sided up to its point.
    add(slab(limb(x, y, 0, 0, -0.26, 0, 0, 0.66, 0, 0.26, 0.005), z, 0.92, 1.12, 0.05), 2);
  }
  return dist();
});

// --- trmk: Ominous --------------------------------------------------------------------------------------------------------------------------------------

model('f3b6ddd8', 'trmk', 'Ominous', 'body eye ring gate', { ring: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.02, Z = z - 0.78, v = Y * C + Z * S, n = Z * C - Y * S;
  begin();
  // The iron head is the cap: four smooth sides drawn up to a rounded crown.
  add(smax(cap(x, y, z, 0.76, 0.2, 0, 1.3), n - 0.42, 0.24), 0);
  // Fin over the brow, rising to a point at the back.
  melt(limb(x, v, n, 0, 0.2, 0.44, 0, 0.62, 0.42, 0.05, 0.09), 0.08, 0);
  melt(limb(x, v, n, 0, 0.56, 0.4, 0, 0.98, 0.5, 0.13, 0.02), 0.08, 0);
  carve(egg(ax - 0.33, v - 0.14, n - 0.56, 0.23, 0.21, 0.14), 0.05, 0);
  add(ring(ax - 0.33, v - 0.14, n - 0.42, 0.185, 0.04), 2);
  add(egg(ax - 0.33, v - 0.14, n - 0.4, 0.17, 0.17, 0.07), 1);
  // Grille: an arched visor over the mouth, its lower edge running out to the corners of the jaw.
  const arch = max(disc(x, v + 0.62, 0.52, 0.46), -v - 0.74);
  add(slab(arch, n, 0, 0.5 - 0.3 * x * x, 0.1), 0);
  melt(limb(ax, v, n, 0.46, -0.6, 0.3, 0.86, -0.98, 0.1, 0.13, 0.1), 0.08, 0);
  const slot = every(x, 6, 0.145);
  carve(max(line(slot, v, 0, -0.38 - 0.7 * x * x, 0, -0.62, 0.038), 0.3 - n), 0.02, 3);
  return dist();
}, { step: 0.85, defaults: { gate: '#17161a' } });

// --- Navacaps: Taka ------------------------------------------------------------------------------------------------------------------------------------------

const CREST = [[0, 0.56, 0.52, 0.19, 0.34], [0.31, 0.78, 0.42, 0.17, 0.23], [0.6, 0.84, 0.32, 0.16, 0.19], [0.84, 0.72, 0.18, 0.13, 0.17]];
model('7d20ddeb', 'Navacaps', 'Taka G2', 'body face mane eye beak', { face: 'body', mane: 'body', beak: 'mane' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.24, 1.18, 0.44, 0.26), 0);
  if (dist() > 0.5) return dist() - 0.35; // nothing below stands out further than that
  if (n > -0.1) {
    // A square, soft head: brows in a V, feathers combed out from the beak, plump cheeks.
    const f = strands(x, v, -0.1, 19);
    melt(egg(x, v + 0.14, n - 0.2, 0.86, 0.72, 0.36), 0.08, 0);
    if (dist() < 0.08) swell(0.01 * f);
    paint(hypot(x / 0.9, (v + 0.1) / 0.8) - 0.96 + 0.05 * f, 1);
    melt(limb(ax, v, n, 0.1, 0.2, 0.54, 0.7, 0.54, 0.3, 0.13, 0.11), 0.12, 1);
    carve(egg(ax - 0.36, v - 0.1, n - 0.66, 0.21, 0.13, 0.12), 0.05, 1);
    const p = (ax - 0.38) * 0.92 + (v - 0.14) * 0.4, q = (v - 0.14) * 0.92 - (ax - 0.38) * 0.4;
    add(egg(p, q, n - 0.53, 0.16, 0.13, 0.11), 3);
    // Broad hooked beak in the very middle.
    add(egg(x, v + 0.16, n - 0.54, 0.34, 0.2, 0.21), 4);
    melt(limb(x, v, n, 0, -0.24, 0.62, 0, -0.62, 0.62, 0.23, 0.02), 0.12, 4);
    carve(ball(ax - 0.13, v + 0.07, n - 0.72, 0.04), 0.02, 4);
    // A crest of fat leaf-shaped feathers along the far edge; the longest dips between the brows.
    if (v > 0.15) for (const [a, b, c, w, l] of CREST) add(egg(ax - a, v - b - 0.12 * (ax - a), n - c + 0.5 * (v - b), w, l, 0.17), 2);
  }
  // Coloured down at the back of each side.
  if (ax > 0.7) for (const [b, c] of [[0.5, 0.92], [0.2, 0.84], [0.3, 0.52], [0.56, 0.46]]) add(egg(ax - 1.0 + 0.1 * z, y - b + 0.3 * (z - c), z - c, 0.1, 0.16, 0.25), 2);
  return dist();
}, { step: 0.7, defaults: { eye: '#1b191d' } });

// --- Fraktal Kaps: two anchors ------------------------------------------------------------------------------------------------------------------------------------

/** An anchor: w is the shaft's half-width; its arms are the part below cut of a circle of radius r round (0, c), belly thicker in the middle. */
const anchor = (u, v, w, r, c, cut, belly, fluke) => {
  const au = abs(u), q = hypot(u, v - c);
  const arc = max(abs(q - r + belly * 0.5) - w * 1.1 - belly * max(0, 1 - au / r), v - cut);
  return min(abs(hypot(u, v - 0.56) - 0.1) - w * 0.72, line(u, v, 0, 0.44, 0, c - r + 0.04, w), line(au, v, 0, 0.26, 0.21, 0.26, w * 0.95), arc, poly(au, v, fluke));
};
model('8ccefedc', 'Fraktal Kaps', 'Ankura', 'body tile logo', { tile: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.07, 0.02), 0);
  if (z > 0.8) {
    paint(0.97 - z, 1);
    // As tall as the top itself, thick, with broad barbed flukes.
    add(slab(anchor(x, y - 0.03, 0.08, 0.45, -0.02, -0.18, 0.03, [0.22, -0.24, 0.47, 0.06, 0.62, -0.36, 0.42, -0.34]), z, 0.9, 1.18, 0.07), 2);
  }
  return dist();
});

model('2aeab68', 'Fraktal Kaps', 'Aweigh! (Cherry)', 'body floor logo', { floor: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.06, 0.02), 0);
  if (z > 0.8) {
    paint(0.95 - z, 1);
    // Slender shaft, but arms that swell like a crescent and hook up at the ends.
    add(slab(anchor(x, y - 0.03, 0.064, 0.62, 0.08, -0.24, 0.05, [0.38, -0.3, 0.48, -0.02, 0.66, -0.28, 0.5, -0.38]), z, 0.9, 1.17, 0.07), 2);
  }
  return dist();
}, { name: 'Aweigh!' });

// --- Nightcaps: Shellthulhu -------------------------------------------------------------------------------------------------------------------------------------------
// A faceted shell sitting on a heap of bubbles.

const FACETS = [[1, 0, 1.26, 0.4, 0, 0], [6, 0.44, 1.12, 0.42, 0.45, 0.5], [10, 0.74, 0.88, 0.38, 0.85, 0]];
model('a0d90451', 'Nightcaps', 'Shellthulhu', 'body plate rim', { plate: 'body', rim: 'plate' }, (x, y, z) => {
  const s = (2 * PI) / 13, a = atan2(y, x), i = round(a / s), q = square(x, y), b = a - i * s;
  begin();
  add(cap(x, y, z, 0.76, 0.16, 0, 0.66), 0);
  add(egg(q * cos(b) - 0.84, q * sin(b), z - 0.36 - 0.06 * (i & 1), 0.24, 0.23, 0.32), 0);
  add(limb(q * cos(b), q * sin(b), z, 0.72, 0, 0.62, 0.95, 0.12 * (i & 1 ? 1 : -1), 0.16, 0.18, 0.12), 0);
  if (z > 0.4) {
    add(egg(x, y, z - 0.7, 0.8, 0.8, 0.5), 1);
    add(facets(x, y, z, FACETS), 1);
    melt(smax(hypot(q - 0.84, z - 0.72 - 0.05 * sin(a * 5)) - 0.085, -z, 0.02), 0.03, 2);
  }
  return dist();
}, { step: 0.75 });

export { MORE };
