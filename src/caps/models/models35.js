// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models28.js to models37.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models34.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Unknown Keycaps: Stoner “BrainDead” ----------------------------------------------------------------
// The Stoner, dead and buried: his key is a coffin with a lid you can write on and a clear shell full of brains
// round the back. Glasses over sinking lids, a ring in the nose, a cigarette, and two bony hands out of the sleeves.

model('fc250e75', 'Unknown Keycaps', 'Stoner “BrainDead”', 'body slab brain glass face lid eye ring stache smoke hand sleeve collar base', {
  slab: 'body', glass: 'face', lid: 'glass', sleeve: 'body', collar: 'base', base: 'body', smoke: 'ring',
}, (x, y, z) => {
  const ax = abs(x), v = y * 0.7 + (z - 0.86) * 0.714, n = (z - 0.86) * 0.7 - y * 0.714;
  begin();
  // A coffin: the back corners are cut off and the lid falls towards the face.
  const roof = (z - 1.44) * 0.93 - (y - 0.3) * 0.36;
  add(smax(smax(cap(x, y, z, 0.76, 0.05, 0, 1.62), roof, 0.05), (ax * 1.3 + y - 1.28 - 0.6 * (1.5 - z)) * 0.55, 0.05), 0);
  paint(max(-0.16 - roof - 0.34 * max(0, y), -0.05 - y), 2);
  paint(z - 0.16, 13);
  if (roof > -0.3) {
    if (material() === 2 && dist() < 0.05) swell(0.016 * sin(x * 17 + 5 * noise(x * 3, y * 3, z * 3, 4)) * sin(y * 15 + z * 9));
    add(smax(smax(rect(x, y + 0.24, 0.68, 0.66, 0.03), (ax * 1.3 + y - 0.98) * 0.6, 0.02), abs(roof) - 0.06, 0.03), 1);
  }
  if (n > 0) {
    // Head, set into the front of the key.
    add(egg(x, v + 0.62, n - 0.3, 0.72, 0.6, 0.42), 4);
    melt(egg(x, v + 0.94, n - 0.42, 0.42, 0.2, 0.26), 0.1, 4);
    add(limb(x, v, n, -0.5, -1.12, 0.42, 0.5, -1.12, 0.42, 0.13) - (ax < 0.5 ? 0.018 * sin(x * 36) : 0), 12);
    // Eyes nearly closed under big, heavy lids.
    const p = ax - 0.43, q = v + 0.3, d = hypot(p, q, n - 0.54);
    add(d - 0.32, 6);
    add(max(d - 0.36, 0.0 - q), 5);
    // Glasses: thick rims with a pin at each hinge, the arms hanging down the sides.
    const g = rect(p, q + 0.02, 0.44, 0.39, 0.33) + 0.05 * q;
    add(smax(abs(g) - 0.055, abs(n - 0.7 + 0.16 * ax * ax) - 0.1, 0.04), 3);
    add(box(x, v + 0.18, n - 0.74, 0.09, 0.08, 0.1, 0.03), 3);
    add(limb(ax, v, n, 0.88, -0.1, 0.6, 1.0, -0.08, 0.64, 0.085), 3);
    add(limb(ax, v, n, 0.86, -0.2, 0.52, 0.94, -0.62, 0.06, 0.08, 0.09), 3);
    // Nose with a ring through it.
    add(limb(x, v, n, 0, -0.42, 0.68, 0, -0.6, 0.82, 0.08, 0.13), 4);
    melt(egg(ax - 0.1, v + 0.65, n - 0.77, 0.08, 0.07, 0.08), 0.04, 4);
    add(hypot(hypot(x + 0.17, v + 0.6) - 0.075, n - 0.87) - 0.04, 7);
    // Shaggy moustache over a pouting lip, cigarette in the corner.
    add(tube(ax, v, n, [0, -0.76, 0.78, 0.11, 0.17, -0.8, 0.78, 0.155, 0.4, -0.9, 0.66, 0.09]) - 0.022 * sin(ax * 34 + v * 12), 8);
    add(limb(ax, v, n, 0, -0.95, 0.68, 0.2, -0.93, 0.64, 0.06, 0.04), 4);
    add(limb(x, v, n, 0.12, -0.88, 0.68, 0.36, -1.0, 0.74, 0.065), 9);
  }
  // Sleeves stand out of the front corners; the hands hang limp.
  if (ax > 0.4 && y < 0.1) {
    const s = limb(ax, v, n, 0.8, -1.0, 0.26, 0.86, -0.84, 0.56, 0.19, 0.225);
    add(max(s, (v + 0.84) * 0.5 + (n - 0.56) * 0.86 - 0.1), 11);
    carve(ball(ax - 0.87, v + 0.79, n - 0.68, 0.165), 0.02, 11);
    add(limb(ax, v, n, 0.86, -0.84, 0.58, 0.87, -0.72, 0.78, 0.1, 0.11), 10);
    // Fingers fanned out, thumb towards the face.
    add(tube(ax, v, n, [0.85, -0.7, 0.78, 0.075, 0.85, -0.5, 0.82, 0.055, 0.8, -0.34, 0.76, 0.05]), 10);
    add(tube(ax, v, n, [0.9, -0.7, 0.78, 0.075, 0.98, -0.52, 0.8, 0.055, 0.97, -0.38, 0.72, 0.05]), 10);
    add(tube(ax, v, n, [0.92, -0.74, 0.76, 0.07, 1.08, -0.62, 0.74, 0.055, 1.12, -0.5, 0.66, 0.045]), 10);
    add(tube(ax, v, n, [0.8, -0.74, 0.78, 0.065, 0.68, -0.64, 0.84, 0.055, 0.62, -0.7, 0.86, 0.045]), 10);
  }
  return dist();
}, { step: 0.6, defaults: { hand: '#eeece6', eye: '#ecebe4' } });

/// --- Backward Caps: Oh Face -----------------------------------------------------------------------------
// A tall, soft block with two big round eyes bulging out of deep bowls that nearly meet, folded brows that curl
// round them from the bridge of the nose, a fan of worry lines above and a small round “oh” right underneath.

model('aaae632', 'Backward Caps', 'Oh Face', 'body eye mouth', { mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.4, 1.34, 0.44, 0.4), 0);
  if (dist() > 0.55) return dist() - 0.4;
  melt(egg(x, v - 0.1, n + 0.02, 0.92, 0.86, 0.6), 0.2, 0);
  if (n > 0) {
    // Forehead: pleats that fan out from the bridge of the nose.
    if (v > 0.2 && dist() < 0.15) {
      const a = atan2(ax, v - 0.2), r = hypot(x, v - 0.2);
      swell(0.055 * cos(a * 10) * smooth(0.22, 0.4, r) * smooth(1.05, 0.75, r) * smooth(1.25, 0.9, a));
    }
    // Brows, dropping to the nose and rolling over the outside of the bowls.
    const p = ax - 0.47, q = v - 0.24;
    melt(tube(ax, v, n, [0.03, 0.24, 0.57, 0.07, 0.16, 0.54, 0.58, 0.09, 0.44, 0.72, 0.46, 0.11, 0.8, 0.58, 0.3, 0.09, 0.92, 0.28, 0.24, 0.06]), 0.12, 0);
    melt(hypot(hypot(p, q) - 0.42, n - 0.44 + 0.22 * p) - 0.06, 0.14, 0);
    carve(egg(p, q, n - 0.66 + 0.22 * p, 0.42, 0.41, 0.34), 0.05, 0);
    add(ball(p, q, n - 0.39, 0.32), 1);
    melt(hypot(disc(x, v + 0.33, 0.21, 0.2), n - 0.49) - 0.05, 0.12, 0);
    carve(egg(x, v + 0.33, n - 0.64, 0.18, 0.17, 0.27), 0.05, 2);
  }
  return dist();
}, { step: 0.7 });

// --- Backward Caps: Mehphisto ---------------------------------------------------------------------------
// A tired devil: round eyes under angry brows, a long moustache that curls up at the ends, a tuft on the chin,
// and two ram's horns rolled up on top.

model('19ac747c', 'Backward Caps', 'Mehphisto', 'body horn eye pupil stache beard', { horn: 'body', pupil: 'eye', stache: 'body', beard: 'stache' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.3, 1.2, 0.42, 0.34), 0);
  if (dist() > 0.75) return dist() - 0.6;
  melt(egg(x, v - 0.02, n, 0.88, 0.8, 0.52), 0.2, 0);
  // Horns: a ribbed cone leaning out from the middle, then the rolled end with its hollow.
  if (z > 0.8) {
    const t = clamp((z - 1.0) / 0.55);
    add(limb(ax, y, z, 0.34, 0.24, 1.0, 0.36, 0.48, 1.66, 0.28, 0.07) + 0.022 * sin(atan2(y - 0.34 - 0.24 * t, ax - 0.35) * 13) * (1 - 0.6 * t), 1);
    melt(limb(ax, y, z, 0.42, 0.52, 1.3, 0.8, 0.34, 1.22, 0.2, 0.23) + 0.014 * sin(ax * 30), 0.05, 1);
    carve(ball(ax - 0.87, y - 0.12, z - 1.28, 0.13), 0.03, 1);
  }
  if (n > 0) {
    // Eyes and brows.
    carve(egg(ax - 0.41, v - 0.06, n - 0.62, 0.32, 0.27, 0.2), 0.08, 0);
    add(ball(ax - 0.41, v - 0.05, n - 0.37, 0.28), 2);
    paint(ball(ax - 0.38, v - 0.04, n - 0.64, 0.11), 3);
    melt(tube(ax, v, n, [0.06, 0.12, 0.56, 0.07, 0.24, 0.27, 0.6, 0.085, 0.5, 0.35, 0.56, 0.085, 0.74, 0.2, 0.42, 0.07, 0.82, 0.02, 0.32, 0.05]), 0.05, 0);
    // Moustache: down from the nose, out, and a curl at each end.
    melt(egg(x, v + 0.06, n - 0.54, 0.11, 0.15, 0.12), 0.08, 0);
    add(tube(ax, v, n, [0, -0.22, 0.6, 0.075, 0.2, -0.25, 0.6, 0.085, 0.38, -0.4, 0.54, 0.075, 0.46, -0.58, 0.5, 0.06, 0.56, -0.68, 0.46, 0.05, 0.68, -0.62, 0.42, 0.045, 0.68, -0.5, 0.42, 0.04, 0.6, -0.5, 0.45, 0.035]) + 0.012 * sin((ax + v) * 40), 4);
    // Tuft of beard under the lip.
    add(limb(x, v, n, 0, -0.5, 0.48, 0.04, -0.72, 0.56, 0.17, 0.09) + 0.02 * sin(x * 52 + 1.5) + 0.05 * smooth(-0.66, -0.84, v), 5);
  }
  return dist();
}, { step: 0.6 });

// --- Rath: Doodle ---------------------------------------------------------------------------------------
// A shaggy dog that is one big head: a domed brow, small bright eyes, a broad moustache down to the desk and
// the tongue out.

model('22fb56ff', 'Rath', 'Doodle', 'body ear eye nose tongue', { ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(cap(x, y, z, 0.86, 0.4, 0, 1.5), egg(x, y - 0.3, z - 0.02, 1.16, 1.5, 1.5), 0.2), -z, 0.05), 0);
  // The front is a slope, and the moustache fills it from side to side.
  melt(egg(ax - 0.42, y + 0.6, z - 0.42, 0.42, 0.42, 0.46), 0.14, 0);
  melt(egg(x, y + 0.6, z - 0.7, 0.44, 0.44, 0.32), 0.1, 0);
  // Ears hang down the sides.
  melt(smax(egg(ax - 0.86, y - 0.14, z - 0.7, 0.15, 0.34, 0.56), -z, 0.05), 0.05, 1);
  if (dist() < 0.06) {
    const a = ax > 0.82 ? y * 26 + 5 * noise(y * 2, z * 1.5, 1, 4) : v > 0.1 ? x * 26 * (1 - 0.3 * v) + 6 * noise(x * 2, v * 1.4, 1, 3) : atan2(v - 0.1, ax) * 20 + 6 * noise(ax * 3, v * 3, 1, 5);
    swell(0.016 * sin(a) + 0.01 * noise(x * 7, y * 7, z * 7, 2) - 0.01);
  }
  if (n > 0) {
    carve(ball(ax - 0.32, v - 0.12, n - 0.76, 0.16), 0.06, 0);
    add(ball(ax - 0.33, v - 0.11, n - 0.6, 0.13), 2);
    add(smax(egg(x, v + 0.15, n - 0.99, 0.21, 0.14, 0.13), ax * 0.55 - v - 0.32, 0.05), 3);
  }
  // Mouth and tongue.
  carve(limb(x, y, z, 0, -1.1, 0.44, 0, -1.12, 0.0, 0.2, 0.22), 0.06, 0);
  add(smax(limb(x, y, z, 0, -0.86, 0.48, 0, -1.0, 0.18, 0.18, 0.185), ax - 0.165, 0.05), 4);
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a', nose: '#17151a', tongue: '#e89cb8' } });

/// --- CozCaps: Robear ------------------------------------------------------------------------------------
// A bear that has lost most of its fights: a soft square head with a big cupped ear on each back corner, odd round eyes under a
// sad brow with a stone set in it, a broad flat nose over a wide lip, one fang, a stone in the cheek, a claw through the torn ear.

const ROBEAR_NOSE = [-0.3, 0.2, 0.05, 0.2, 0.12, 0.05, 0.27, -0.32, 0.23, -0.43, -0.3, -0.46];

model('41fee59c', 'CozCaps', 'Robear', 'body brow left right patch thorn pin fang chunk dark', {
  brow: 'body', left: 'body', right: 'left', patch: 'body', thorn: 'body', pin: 'body', fang: 'body', chunk: 'body',
}, (x, y, z) => {
  const ax = abs(x), w = y + 0.05;
  begin();
  add(cap(x, y, z, 0.88, 0.3, 0, 0.88), 0);
  if (z < 0.2) return dist();
  if (dist() > 0.95) return dist() - 0.82;
  // One smooth pillow from ear to chin, fuller at the jaw.
  melt(egg(x, y + 0.02, z - 0.5, 0.98, 0.98, 0.6), 0.2, 0);
  melt(egg(ax - 0.4, y + 0.62, z - 0.66, 0.46, 0.34, 0.26), 0.16, 0);
  // Ears: wide shallow cups with a thin round edge; the right one is nicked and has a claw through it.
  const p = ax - 0.68, q = y - 0.66, er = hypot(p, q) + (x > 0 ? 0.05 * smooth(0.16, 0, abs(atan2(q, p) - 0.5)) : 0);
  if (er < 0.8) {
    const rise = z - 0.26 * (p + q);
    melt(smax(er - 0.4, abs(rise - 0.79) - 0.26, 0.12), 0.12, 0);
    carve(egg(p - 0.01, q - 0.01, rise - 1.12, 0.33, 0.33, 0.19), 0.05, 0);
    if (x > 0) add(limb(x, y, z, 0.82, 0.86, 1.02, 0.92, 0.92, 1.18, 0.09, 0.05), 5);
  }
  // Short fur, only just rough; the muzzle stays bare.
  const fr = hypot(x, w + 0.3);
  if (dist() < 0.05 && fr > 0.5 && er > 0.42 && z > 0.5) swell(0.03 * (noise(x * 11, w * 11, z * 11, 5) - 0.5) * smooth(0.5, 0.7, fr));
  // Eyes in soft hollows; the brow rises to the middle.
  carve(egg(ax - 0.42, w - 0.02, z - 1.2, 0.28, 0.22, 0.2), 0.12, 0);
  melt(limb(ax, w, z, 0.14, 0.36, 1.08, 0.62, 0.26, 0.96, 0.08, 0.07), 0.12, 0);
  add(egg(ax - 0.42, w - 0.04, z - 0.97, 0.17, 0.155, 0.15), x < 0 ? 2 : 3);
  // The stone in its setting between the brows, another in the left cheek.
  melt(hypot(disc(x - 0.04, w - 0.6, 0.14, 0.16), z - 1.06) - 0.045, 0.05, 0);
  add(egg(x - 0.04, w - 0.6, z - 1.05, 0.12, 0.14, 0.08), 1);
  add(egg(x + 0.74, w + 0.32, z - 0.8, 0.12, 0.13, 0.12), 4);
  // A scar down over the right eye.
  carve(tube(x, w, z, [0.3, 0.5, 1.09, 0.02, 0.46, 0.34, 1.07, 0.028, 0.48, 0.2, 1.06, 0.02]), 0.02, 0);
  // Broad nose: a wedge that widens to the front and is cut off flat over the lip.
  melt(egg(x, w + 0.36, z - 0.96, 0.42, 0.36, 0.24), 0.1, 0);
  melt(smax(poly(ax, w, ROBEAR_NOSE), z - 1.27 + 0.3 * (w + 0.44) + 0.4 * ax, 0.05), 0.05, 0);
  carve(egg(ax - 0.12, w + 0.49, z - 1.1, 0.06, 0.05, 0.05), 0.02, 9);
  add(ball(x - 0.2, w + 0.32, z - 1.17, 0.055), 6);
  // Two full lips under it, a shadow between nose and lip and one below, and the fang.
  melt(egg(ax - 0.19, w + 0.62, z - 0.99, 0.27, 0.14, 0.17), 0.05, 0);
  carve(limb(x, w, z, 0, -0.5, 1.17, 0, -0.68, 1.12, 0.025), 0.02, 0);
  carve(tube(ax, w, z, [0, -0.74, 1.05, 0.02, 0.26, -0.78, 1.01, 0.025, 0.56, -0.68, 0.94, 0.02]), 0.03, 9);
  add(limb(x, w, z, -0.38, -0.7, 0.98, -0.4, -0.88, 0.9, 0.07, 0.05), 7);
  // The mended corner of the jaw.
  if (x > 0.3 && y < -0.3) add(egg(x - 0.76, y + 0.72, z - 0.62, 0.2, 0.2, 0.24), 8);
  return dist();
}, { step: 0.6, defaults: { dark: '#1d181a' } });

// --- CozCaps: No Escape ---------------------------------------------------------------------------------
// A box of bricks with four slots in the top. Two fists have hold of the bars.

model('45ff2958', 'CozCaps', 'No Escape', 'body lid pit hand joint band', { lid: 'body', pit: 'lid', joint: 'body', hand: 'lid', band: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Nearly upright walls that swell in the middle.
  const w = 0.98 - 0.2 * (z - 0.5) * (z - 0.5), side = rect(x, y, w, w, 0.24);
  add(smax(smax(side, z - 1.24, 0.12), -z, 0.05), 0);
  if (z < 1.02 && dist() < 0.06) {
    const h = 0.29, r = floor(z / h), s = ((ax > abs(y) ? y : x) + (r & 1) * 0.35 + 0.1) / 0.7;
    const g = min(abs(z - round(z / h) * h), abs(s - round(s)) * 0.7) - 0.022;
    swell(-0.016 * smooth(0.02, 0, g));
    paint(g, 4);
  }
  paint(1.03 - z, 1);
  paint(abs(z - 0.96) - 0.06, 5);
  if (z > 0.6) {
    carve(max(rect(min(abs(ax - 0.16), abs(ax - 0.52)), y, 0.085, 0.6, 0.03), 0.94 - z), 0.02, 2);
    // A fist round the bar between each pair of slots: four fingers.
    const f = clamp(round((y - 0.02) / 0.12 + 1.5), 0, 3), o = y - 0.02 - (f - 1.5) * 0.12, l = f === 0 || f === 3 ? 0.11 : 0.15;
    add(limb(ax, o, z, 0.34 - l, 0, 1.25, 0.34 + l, 0, 1.25, 0.075), 3);
  }
  return dist();
}, { step: 0.6 });

// --- CozCaps: Skull Blank -------------------------------------------------------------------------------
// An ordinary low key with a small skull set into the top, a little above the middle.

model('619f33f1', 'CozCaps', 'Skull Blank', 'body skirt skull hole', { skirt: 'body', hole: 'skull' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.06, 0.05, 0.92), 0);
  paint(z - 0.42, 1);
  if (z > 0.7) {
    // No lower jaw: a round braincase, wide cheeks and a short, narrow snub of a face.
    const ax = abs(x), w = y - 0.12, h = z - 0.9;
    add(egg(x, w - 0.07, h, 0.3, 0.27, 0.22), 2);
    melt(egg(ax - 0.17, w + 0.1, h, 0.12, 0.09, 0.17), 0.05, 2);
    melt(egg(x, w + 0.21, h, 0.115, 0.11, 0.17), 0.05, 2);
    carve(egg(ax - 0.13, w + 0.04, h - 0.2, 0.1, 0.09, 0.14), 0.02, 3);
    carve(egg(x, w + 0.155, h - 0.19, 0.04, 0.05, 0.1), 0.015, 3);
  }
  return dist();
}, { step: 0.7 });

// --- Inkblot Caps: Manic Jack V2 ------------------------------------------------------------------------
// The old cartoon grin on a plain key, all in flat, cut-out relief: pie eyes under level brows, a button nose,
// and a bow tie between two collar points on the front.

const MANICJACK2_COLLAR = [0.78, 0.62, 0.64, 0.74, 0.58, 0.54, 0.44, 0.46, 0.04, 0.12, 0.1, 0.05, 0.72, 0.1, 0.66, 0.34];

model('e3c7ca84', 'Inkblot Caps', 'Manic Jack V2', 'body brow eye pupil nose lip tooth gap tie collar', {}, (x, y, z) => {
  const ax = abs(x), w = y - 0.04;
  begin();
  add(cap(x, y, z, 0.74, 0.04, 0.03, 1.06), 0);
  if (z > 0.8) {
    // Eyes with a slice cut out of each pupil.
    raise(disc(ax - 0.36, w - 0.3, 0.25, 0.26), 0.04, 2);
    const p = x - sign(x) * 0.36 - 0.04, q = w - 0.32;
    if (material() === 2) paint(max(disc(p, q, 0.18, 0.2), -0.93 * p - 0.37 * q - 0.82 * hypot(p, q)), 3);
    raise(rect(ax - 0.34, w - 0.585, 0.2, 0.065, 0.05), 0.1, 1);
    // Grin, wider at the ends, six teeth across.
    const g = w + 0.38 - 0.34 * x * x, d = rect(x, g, 0.64, 0.24, 0.22);
    raise(d - 0.05, 0.07, 5);
    raise(d + 0.02, 0.08, 6);
    if (material() === 6) sink(max(abs(abs(every(x, 6, 0.19)) - 0.095) - 0.013, abs(g + 0.01) - 0.19), 0.03, 7, 0.01);
    add(egg(x, w - 0.06, z - 1.08, 0.12, 0.12, 0.1), 4);
  }
  if (y < -0.4) {
    // Collar points on the front corners, the tie across the middle.
    raise(max(poly(ax, z, MANICJACK2_COLLAR), y + 0.5), 0.07, 9);
    add(egg((ax - 0.27) * 0.98 - (z - 0.66) * 0.2, y + 0.86, (z - 0.66) * 0.98 + (ax - 0.27) * -0.2, 0.21, 0.1, 0.11), 8);
    add(egg(x, y + 0.9, z - 0.62, 0.1, 0.09, 0.1), 8);
    add(ball(x, y + 0.94, z - 0.42, 0.075), 8);
  }
  return dist();
}, { step: 0.8, defaults: { brow: '#1b1a1e', eye: '#f4f2ee', pupil: '#17161a', nose: '#1b1a1e', lip: '#1b1a1e', tooth: '#f6f4f0', gap: '#b4b0ac', tie: '#f4f2ee', collar: '#1b1a1e' } });

// --- Inkblot Caps: Stalker V2 ---------------------------------------------------------------------------
// Somebody hides in this key: the front edge of the top lifts like a hatch, and eyes look out from the dark.

model('85571a1', 'Inkblot Caps', 'Stalker V2', 'body pit', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.08, 0, 1.1), 0);
  // The opening: a sloping wall set back under the hatch.
  const s = (z - 0.58) * 0.66 - (y + 0.83) * 0.75;
  carve(max(-s, abs(x) - 0.68 + 0.12 * (z - 0.5), 0.58 - z), 0.02, 1);
  // The hatch, a thick lip that stands out over it and curls up a little.
  if (y < 0.7) add(smax(smax(rect(y - 0.03, z - 1.08 + 0.16 * min(0, y + 0.1), 0.61, 0.08, 0.07), abs(x) - 0.72, 0.05), y - 0.5, 0.03), 0);
  return dist();
}, { step: 0.6, defaults: { pit: '#17161a' } });

// --- Inkblot Caps: Manic Jack ---------------------------------------------------------------------------
// The first Jack, laid on by hand in thick rolls: bulging pie eyes, one brow up, a grin inside a fat black line,
// a bow tie and a collar low on the front.

const MANICJACK1_COLLAR = [0.8, 0.46, 0.66, 0.6, 0.6, 0.42, 0.48, 0.4, 0.1, 0.12, 0.14, 0.05, 0.72, 0.08, 0.7, 0.28];

model('d47cb3c4', 'Inkblot Caps', 'Manic Jack', 'body brow eye pupil nose lip tooth tie collar', {}, (x, y, z) => {
  const ax = abs(x), w = y - 0.04;
  begin();
  add(cap(x, y, z, 0.74, 0.12, 0.0, 1.1), 0);
  if (z > 0.8) {
    // Domed eyes; the pupils sit on top with a slice missing.
    add(egg(ax - 0.31, w - 0.27, z - 1.09, 0.225, 0.235, 0.13), 2);
    const p = x - sign(x) * 0.31 - 0.045, q = w - 0.28;
    if (material() === 2) paint(max(disc(p, q, 0.165, 0.19), -0.93 * p - 0.37 * q - 0.8 * hypot(p, q)), 3);
    add(x < 0 ? limb(x, w, z, -0.46, 0.555, 1.13, -0.2, 0.53, 1.15, 0.075) : limb(x, w, z, 0.16, 0.52, 1.15, 0.4, 0.63, 1.13, 0.075), 1);
    // The grin: a rope of black round the teeth.
    const g = w + 0.37 - 0.56 * x * x, d = rect(x, g, 0.55, 0.2, 0.18);
    raise(d, 0.04, 6);
    if (material() === 6) sink(max(abs(abs(every(x, 5, 0.2)) - 0.1) - 0.013, abs(g + 0.02) - 0.16), 0.03, 6, 0.01);
    add(hypot(d, z - 1.12 + 0.05 * x * x) - 0.058, 5);
    add(egg(x, w - 0.04, z - 1.13, 0.115, 0.115, 0.1), 4);
  }
  if (y < -0.4) {
    raise(max(poly(ax, z, MANICJACK1_COLLAR), y + 0.5), 0.06, 8);
    add(egg((ax - 0.24) * 0.98 - (z - 0.62) * 0.2, y + 0.9, (z - 0.62) * 0.98 + (ax - 0.24) * -0.2, 0.2, 0.1, 0.11), 7);
    add(egg(x, y + 0.93, z - 0.6, 0.09, 0.09, 0.09), 7);
    add(ball(x, y + 0.97, z - 0.36, 0.07), 8);
  }
  return dist();
}, { step: 0.8, defaults: { brow: '#1b1a1e', eye: '#f4f2ee', pupil: '#17161a', nose: '#1b1a1e', lip: '#1b1a1e', tooth: '#f6f4f0', tie: '#1b1a1e', collar: '#1b1a1e' } });

// --- Rath: Teenroot -------------------------------------------------------------------------------------
// The sapling as a sulky teenager: a tall face of bark, slanted eyes under a hard brow, clenched teeth and a
// crown of splintered planks.

const TEENROOT_PLANK = [-1.2, 1.0, -0.58, 1.18, -0.24, 1.12, -0.1, 1.32, 0.3, 1.24, 0.58, 1.08, 1.2, 0];

model('6b490b22', 'Rath', 'Teenroot', 'body eye mouth tooth', { mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  // Which plank this is, and how far the next crack is.
  const t = x + 0.05 * sin(v * 4 + 1);
  let i = 0;
  while (i < 10 && t > TEENROOT_PLANK[i + 2]) i += 2;
  const crack = min(t - TEENROOT_PLANK[i], TEENROOT_PLANK[i + 2] - t);
  begin();
  const top = TEENROOT_PLANK[i + 1] + 0.12 * min(crack, 0.1) + 0.2 * (t - TEENROOT_PLANK[i]);
  add(smax(wedge(x, y, z, 0.86, 0.22, 1.9, 0.42, 0.24), (v - top) * 0.8, 0.08), 0);
  if (dist() < 0.06) {
    const high = smooth(0.44, 0.74, v + 0.12 * noise(x * 5, 1, 1, 5));
    swell(-0.065 * high * smooth(0.05, 0, crack) + (0.005 + 0.013 * high) * sin(x * 48 + 9 * noise(x * 2, v * 2, 1, 3)));
    if (n < 0.1) swell(0.012 * sin(y * 28 + 6 * noise(x, z * 2, y, 4)));
  }
  if (n > 0) {
    // Hard brows, low in the middle, and wide slanted eyes.
    carve(egg(ax - 0.48, v - 0.1, n - 0.58, 0.33, 0.22, 0.22), 0.06, 0);
    const p = (ax - 0.48) * 0.95 + (v - 0.08) * 0.3, q = (v - 0.08) * 0.95 - (ax - 0.48) * 0.3;
    add(egg(p, q, n - 0.35, 0.29, 0.21, 0.18), 1);
    melt(tube(ax, v, n, [0.1, 0.14, 0.42, 0.1, 0.4, 0.35, 0.43, 0.13, 0.78, 0.47, 0.3, 0.12]), 0.16, 0);
    // The bridge of the nose, and a short muzzle.
    melt(limb(x, v, n, 0, 0.16, 0.42, 0, -0.2, 0.46, 0.12, 0.13), 0.12, 0);
    // Teeth clenched in a small square mouth, off to one side.
    const m = rect(x - 0.06, v + 0.46, 0.24, 0.16, 0.09);
    melt(hypot(m - 0.03, n - 0.42) - 0.06, 0.06, 0);
    carve(max(m, 0.34 - n), 0.03, 2);
    add(smax(rect(x - 0.06, abs(v + 0.46) - 0.075, 0.2, 0.055, 0.04), abs(n - 0.36) - 0.07, 0.03), 3);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#17151a', mouth: '#1d1a1c', tooth: '#efeae0' } });

// --- Rath: Leaf -----------------------------------------------------------------------------------------
// A plain low key with one plump leaf lying on it, its tip at the front edge, puffed up between the veins.

const LEAF_EDGE = [-0.4, -0.68, 0, -0.68, 0.16, -0.56, 0.38, -0.32, 0.51, -0.04, 0.54, 0.2, 0.46, 0.43, 0.26, 0.58, 0, 0.6, -0.4, 0.6];

model('24d43f04', 'Rath', 'Leaf', 'body leaf', { leaf: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0.02, 0.96), 0);
  if (z > 0.8 && dist() < 0.3) {
    const u = x + 0.05 - 0.07 * sin(y * 2.4), au = abs(u), d = poly(au, y, LEAF_EDGE);
    if (d < 0.1) {
      // Veins leave the middle rib and bend towards the tip.
      const s = (y + 0.42 * au + 0.35 * au * au) / 0.2, f = abs(s - round(s)) * 2;
      const puff = 0.11 * sqrt(clamp(-d / 0.2)) + 0.05, dent = max(0.055 * smooth(0.6, 0, f) * smooth(0.02, 0.12, -d), 0.055 * smooth(0.075, 0.01, au));
      add(smax(d, z - 0.96 - puff + dent, 0.06), 1);
    }
  }
  return dist();
}, { step: 0.7 });

/// --- Rath: Plague Doctor ----------------------------------------------------------------------------------
// A tall smooth hood with its tip flopped over to one side like a wave. The mask fills the opening from rim to rim: two
// goggles on short stalks at the upper corners and between them a beak that takes up the whole middle and points out over the front.

const DOCTOR_TIP = [-0.4, 0.5, 0.16, 0.26, -0.14, 0.78, 0.22, 0.28, 0.16, 1.0, 0.28, 0.22, 0.44, 1.08, 0.32, 0.15, 0.66, 0.98, 0.34, 0.1, 0.72, 0.84, 0.34, 0.04];
const DOCTOR_MASK = [-0.4, -0.59, 0.5, -0.59, 0.64, -0.5, 0.66, -0.36, 0.56, 0.0, 0.5, 0.26, 0.4, 0.44, 0.2, 0.54, -0.4, 0.54];

const doctorC = cos(0.45), doctorS = sin(0.45);

model('3c436cad', 'Rath', 'Plague Doctor', 'body mask rim lens', { mask: 'body', rim: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.8, v = y * doctorC + Z * doctorS, n = Z * doctorC - y * doctorS;
  begin();
  add(smax(smax(cap(x, y, z, 0.8, 0.26, 0, 1.52), n - 0.46, 0.2), rect(x, v + 0.3, 1.02, 1.12, 0.78), 0.14), 0);
  if (v > 0.2) melt(tube(x, v, n, DOCTOR_TIP), 0.12, 0);
  if (n > -0.1) {
    const w = v + 0.04, hole = rect(ax * (1 + 0.24 * w), w, 0.7, 0.7, 0.3);
    melt(hypot(hole - 0.03, n - 0.44) - 0.055, 0.08, 0);
    carve(max(hole, 0.28 - n), 0.05, 0);
    const m = poly(ax, v, DOCTOR_MASK) - 0.06;
    if (m < 0.5) {
      add(smax(m, n - 0.64 + 0.28 * x * x, 0.2), 1);
      // The beak grows out of the whole middle of the mask.
      melt(limb(x, v, n, 0, 0.26, 0.24, 0, -0.68, 0.86, 0.47, 0.07), 0.3, 1);
      const p = ax - 0.41, q = v - 0.33, r = n - 0.48, t = p * 0.42 + q * 0.3 + r * 0.857, e = sqrt(max(p * p + q * q + r * r - t * t, 0));
      add(smax(e - 0.21, abs(t - 0.08) - 0.26, 0.05), 2);
      carve(max(e - 0.165, 0.28 - t), 0.02, 3);
      add(max(e - 0.17, hypot(e, t + 0.02) - 0.34), 3);
    }
  }
  return dist();
}, { step: 0.7, defaults: { lens: '#17161a' } });

// --- SM caps: SM X GSK - Shi ------------------------------------------------------------------------------
// A wide-eyed child under a furry lion's head: round lion eyes, a nose and a horn above, scaly flaps beside the face.

const SHI_FACE = [-0.4, -0.76, 0, -0.76, 0.2, -0.7, 0.58, -0.4, 0.72, -0.1, 0.68, 0.3, -0.4, 0.3];

model('e845a814', 'SM caps', 'SM X GSK - Shi', 'body ring iris spark nose horn fang face eye flap trim robe', { iris: 'eye', horn: 'nose', flap: 'body', trim: 'flap', robe: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.2, 0.3, 0.16), 0);
  if (dist() > 0.9) return dist() - 0.65;
  // Scales on the shoulders and down the sides, a plain robe between them.
  if (dist() < 0.05 && v < 0) {
    if (n > 0.2 && ax < 0.42) paint(-1, 11);
    swell(0.05 * scales(n > 0.2 ? x : y, n > 0.2 ? v : z, 0.2, 0.15) - 0.02);
  }
  if (n > -0.5) {
    const f = poly(ax, v, SHI_FACE);
    if (f < 0.4) add(smax(f, n - 0.58 + 0.34 * x * x + 0.2 * (v + 0.1) ** 2, 0.16), 7);
    if (ax > 0.5) {
      add(box(ax - 0.88 + 0.12 * v, v + 0.24, n - 0.26, 0.16 - 0.08 * v, 0.42, 0.2, 0.08), 9);
      carve(box(ax - 0.86 + 0.1 * v, v + 0.3, n - 0.5, 0.075, 0.28, 0.07, 0.04), 0.03, 9);
    }
    if (n > 0.1 && v < -0.4) add(tube(ax, v, n, [0.72, -0.44, 0.36, 0.08, 0.56, -0.68, 0.38, 0.085, 0.34, -0.9, 0.32, 0.085, 0.24, -1.08, 0.24, 0.08]), 10);
    // The lion's head: a thick roll of fur combed outwards from the eyes.
    const lo = 0.13 + 0.06 * cos(ax * 5.2), h = box(x, v - 0.5 - lo * 0.5, n - 0.14, 1.0, 0.5 - lo * 0.5, 0.46, 0.2);
    if (h < 0.12) {
      const p = ax - 0.45, q = v - 0.52, r = hypot(p, q), a = atan2(q, p);
      add(h - 0.036 * sin(a * 12 + r * 11) * smooth(0.18, 0.34, r) * (0.7 + 0.3 * sin(r * 22 + 2 * a)), 0);
    } else add(h, 0);
    if (n > 0.2 && v > -0.6) {
      // Tufts hanging over the child's brow.
      const u = every(x, 7, 0.19), i = clamp(round(x / 0.19), -3, 3), k = 0.24 - 0.1 * abs(i) + 0.05 * (i & 1);
      if (v < 0.5) add(limb(u, v, n, 0, 0.3 + 0.2 * k, 0.5, 0.02 * i, 0.06 + 0.3 * k, 0.59, 0.12, 0.035), 0);
      carve(egg(ax - 0.46, v - 0.52, n - 0.7, 0.29, 0.28, 0.16), 0.04, 0);
      melt(limb(ax, v, n, 0.12, 0.56, 0.56, 0.24, 0.9, 0.46, 0.14, 0.13) , 0.05, 0);
      add(egg(ax - 0.46, v - 0.52, n - 0.5, 0.265, 0.255, 0.18), 1);
      if (material() === 1 && dist() < 0.05) { paint(disc(ax - 0.45, v - 0.52, 0.19), 2); paint(disc(ax - 0.45, v - 0.53, 0.07), 3); }
      add(min(egg(x, v - 0.42, n - 0.68, 0.14, 0.14, 0.15), egg(ax - 0.14, v - 0.36, n - 0.67, 0.1, 0.085, 0.1)), 4);
      add(limb(x, v, n, 0, 0.84, 0.5, 0, 1.14, 0.6, 0.12, 0.02), 5);
      add(limb(ax, v, n, 0.56, 0.12, 0.54, 0.62, -0.08, 0.6, 0.075, 0.02), 6);
      // The child: big round eyes with two sparks each and a little round mouth.
      if (v < 0.2) {
        const e = disc(ax - 0.31, v + 0.12, 0.18, 0.19), w = x - 0.31 * sign(x);
        if (e < 0.05) raise(e, 0.02, 8);
        if (material() === 8 && dist() < 0.05) paint(min(disc(w + 0.02, v + 0.03, 0.06), disc(w - 0.06, v + 0.16, 0.042)), 3);
        if (hypot(x, v + 0.48) < 0.2) {
          melt(egg(x, v + 0.48, n - 0.5, 0.11, 0.11, 0.08), 0.05, 7);
          carve(egg(x, v + 0.48, n - 0.62, 0.06, 0.07, 0.14), 0.02, 7);
        }
      }
    }
  }
  return dist();
}, { name: 'SM X GSK: Shi', step: 0.6, defaults: { ring: '#f2f0ec', spark: '#ffffff', nose: '#c8302c', fang: '#f4f2ee', face: '#f0e6e0', eye: '#17151a' } });

// --- SM caps: Bang Bang -------------------------------------------------------------------------------------
// A skull lost in a square bush of curls, a flat hat with a smaller skull on it pushed over one ear.

const BANGBANG_FRONT = [
  [-0.82, 0.86, 0.15], [-0.52, 0.9, 0.2], [-0.18, 0.92, 0.2], [0.14, 0.86, 0.16], [0.9, 0.84, 0.14],
  [-0.84, 0.56, 0.18], [-0.5, 0.56, 0.2], [-0.2, 0.58, 0.18], [0.1, 0.54, 0.17], [0.84, 0.46, 0.19],
  [-0.86, 0.22, 0.18], [-0.56, 0.24, 0.17], [0.46, 0.36, 0.19], [0.58, 0.1, 0.18], [0.88, 0.14, 0.18],
  [-0.84, -0.12, 0.19], [-0.58, -0.08, 0.16], [0.52, -0.2, 0.18], [0.86, -0.2, 0.19],
  [-0.84, -0.48, 0.2], [-0.52, -0.38, 0.19], [0.48, -0.52, 0.19], [0.82, -0.56, 0.2],
  [-0.62, -0.76, 0.19], [-0.32, -0.86, 0.18], [0.0, -0.9, 0.18], [0.32, -0.84, 0.18], [0.64, -0.86, 0.18], [-0.88, -0.86, 0.14], [0.92, -0.9, 0.12],
];
const BANGBANG_SIDE = [[-0.72, 0.26, 0.2], [-0.34, 0.2, 0.2], [0.06, 0.24, 0.21], [0.46, 0.2, 0.2], [0.8, 0.26, 0.18], [-0.42, 0.56, 0.2], [-0.02, 0.62, 0.2], [0.36, 0.58, 0.2], [0.72, 0.62, 0.2], [0.22, 0.96, 0.2], [0.58, 0.98, 0.2]];
const BANGBANG_TOP = [[-0.7, 0.62, 0.2], [-0.36, 0.7, 0.22], [0, 0.66, 0.21], [0.36, 0.7, 0.22], [0.7, 0.62, 0.2]];
/** One curl: a bud with a groove winding into its middle. */
const bangbangCurl = (p, q, t, r, turn) => { const e = hypot(p, q); return egg(p, q, t, r, r, r * 0.85) - 0.022 * sin(atan2(q, p) + turn - e * 52); };

model('165f674b', 'SM caps', 'Bang Bang', 'body lock skull socket tooth hat badge', { lock: 'body', tooth: 'skull', badge: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.2, 1.38, 0.3, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.65;
  if (dist() < 0.45) {
    if (n > 0.05) for (let i = 0; i < 30; i++) {
      const c = BANGBANG_FRONT[i], p = x - c[0], q = v - c[1];
      if (abs(p) < 0.3 && abs(q) < 0.3) add(bangbangCurl(p, q, n - 0.36 + 0.14 * c[0] * c[0], c[2], i * 2.1), hypot(c[0] + 0.05, c[1] + 0.05) < 0.78 ? 1 : 0);
    }
    if (ax > 0.6) for (let i = 0; i < 11; i++) {
      const c = BANGBANG_SIDE[i], p = y - c[0], q = z - c[1];
      if (abs(p) < 0.3 && abs(q) < 0.3) add(bangbangCurl(p, q, ax - 0.94 + 0.13 * c[1], c[2], i * 1.7), 0);
    }
    if (z > 0.9) for (let i = 0; i < 5; i++) { const c = BANGBANG_TOP[i]; add(bangbangCurl(x - c[0], y - c[1], z - 1.3, c[2], i * 2.9), 0); }
  }
  if (n > 0.1) {
    const a = x + 0.05 + 0.06 * v, b = v + 0.1, aa = abs(a);
    if (hypot(a, b) < 0.9) {
      // The skull: a high round brow, wide cheekbones, a square jaw full of teeth.
      add(smin(egg(a, b - 0.12, n - 0.4, 0.42, 0.38, 0.36), box(a, b + 0.34, n - 0.44, 0.24, 0.22, 0.2, 0.12), 0.14), 2);
      melt(tube(aa, b, n, [0.12, 0.1, 0.74, 0.06, 0.34, 0.08, 0.6, 0.06, 0.4, -0.1, 0.5, 0.07, 0.2, -0.2, 0.64, 0.05]), 0.05, 2);
      carve(egg(aa - 0.2, b + 0.02, n - 0.76, 0.145, 0.14, 0.24), 0.03, 3);
      carve(max(poly(aa, b, [0, -0.12, 0.07, -0.25, 0, -0.22]), 0.5 - n), 0.02, 3);
      const t = every(a, 5, 0.092);
      add(min(egg(t, b + 0.35, n - 0.6 + a * a * 0.8, 0.05, 0.075, 0.07), egg(t, b + 0.49, n - 0.58 + a * a * 0.8, 0.05, 0.065, 0.07)), 4);
    }
    // The hat, tipped forward, and its own skull.
    const p = x - 0.52, q = v - 0.86, r = hypot(p, q);
    if (r < 0.6) {
      add(smax(r - 0.37, abs(n - 0.52 + 0.1 * p) - 0.05, 0.05), 5);
      add(hypot(r - 0.35, n - 0.57 + 0.1 * p) - 0.05, 5);
      const g = p - 0.02, h = q + 0.02, ag = abs(g);
      add(smin(egg(g, h - 0.06, n - 0.68, 0.215, 0.2, 0.24), box(g, h + 0.17, n - 0.7, 0.115, 0.1, 0.16, 0.05), 0.08), 6);
      carve(egg(ag - 0.09, h + 0.02, n - 0.92, 0.065, 0.065, 0.12), 0.02, 3);
      carve(max(abs(h + 0.17) - 0.014, ag - 0.1, 0.8 - n), 0.01, 3);
    }
  }
  return dist();
}, { step: 0.6, defaults: { socket: '#17151a', hat: '#2a272c' } });

// --- SM caps: SM X GSK - Lion dance V1.5 ---------------------------------------------------------------
// A grinning child inside the dancing lion: big ringed eyes under curling brows, two gems, rolled curls, a drooping lip and paws.

const DANCE_BROW = [0.1, 0.52, 0.62, 0.07, 0.22, 0.78, 0.58, 0.12, 0.48, 0.9, 0.5, 0.15, 0.76, 0.8, 0.4, 0.14, 0.92, 0.6, 0.32, 0.12, 1.04, 0.56, 0.28, 0.07];
const DANCE_MUZZLE = [0, 0.14, 0.56, 0.12, 0.36, 0.13, 0.52, 0.11, 0.8, 0.22, 0.36, 0.1];
const DANCE_LIP = [-0.5, -0.56, 0.5, 0.06, -0.3, -0.72, 0.58, 0.1, 0, -0.76, 0.6, 0.12, 0.3, -0.72, 0.58, 0.1, 0.5, -0.56, 0.5, 0.06];

model('4f5f8069', 'SM caps', 'SM X GSK - Lion dance V1.5', 'body ring pupil spark nose gem stone fang face curl lip paw nail robe', {
  gem: 'lip', lip: 'body', nail: 'body', robe: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.15, 0.26, 0.18), 13);
  if (dist() > 0.9) return dist() - 0.65;
  if (dist() < 0.05 && v < 0) swell(0.05 * scales(n > 0.2 ? x : y, n > 0.2 ? v : z, 0.24, 0.17) - 0.02);
  if (n > -0.5) {
    // The hat, widest over the eyes.
    const h = box(x, v - 0.44, n - 0.12, 0.96 - 0.12 * smooth(0.3, 0, v), 0.42, 0.42, 0.28);
    add(h, 0);
    add(smax(egg(x, v + 0.26, n - 0.1, 0.66, 0.62, 0.5), v - 0.2, 0.04), 8);
    if (n > 0) {
      if (v > 0.1) melt(tube(ax, v, n, DANCE_BROW), 0.1, 0);
      if (v < 0.6) melt(tube(ax, v, n, DANCE_MUZZLE), 0.1, 0);
      if (material() === 0 && dist() < 0.05) swell(0.011 * sin(hypot(ax - 0.44, v - 0.44) * 48 + 1.5 * sin(v * 9)));
      // Eyes.
      const p = ax - 0.44, q = v - 0.45;
      carve(egg(p, q, n - 0.7, 0.3, 0.28, 0.2), 0.05, 0);
      add(egg(p, q, n - 0.46, 0.28, 0.26, 0.2), 1);
      if (material() === 1 && dist() < 0.05) {
        paint(disc(p + 0.02, q, 0.19, 0.19), 2);
        paint(min(disc(x - 0.42 * sign(x) - 0.07, v - 0.54, 0.08), disc(x - 0.42 * sign(x) + 0.09, v - 0.34, 0.055)), 3);
      }
      // Nose with its two wings, a small gem on the bridge and a big one on the crown.
      add(min(egg(x, v - 0.3, n - 0.68, 0.12, 0.13, 0.13), egg(ax - 0.12, v - 0.24, n - 0.66, 0.085, 0.07, 0.08)), 4);
      add(egg(x, v - 0.58, n - 0.58, 0.1, 0.11, 0.1), 5);
      add(egg(x, v - 0.58, n - 0.65, 0.055, 0.06, 0.07), 6);
      add(egg(x, v - 0.92, n - 0.5, 0.2, 0.18, 0.18), 5);
      add(egg(x, v - 0.92, n - 0.62, 0.11, 0.1, 0.1), 6);
      add(limb(ax, v, n, 0.56, 0.08, 0.54, 0.54, -0.1, 0.58, 0.08, 0.035), 7);
      if (v < 0.1) {
        // The grin: a wide slot with two rows of teeth in it, higher at the corners.
        if (hypot(x, v + 0.24) < 0.6) {
          melt(egg(x, v + 0.09, n - 0.6, 0.06, 0.05, 0.06), 0.05, 8);
          const w = v + 0.36 - 0.5 * x * x, m = rect(x, w, 0.36, 0.13, 0.1);
          melt(hypot(m - 0.03, n - 0.56 + 0.4 * x * x) - 0.035, 0.05, 8);
          carve(max(m, 0.52 - 0.4 * x * x - n), 0.03, 8);
          const g = rect(every(x, 6, 0.11), abs(w) - 0.056, 0.05, 0.05, 0.02);
          add(smax(max(g, m + 0.01), n - 0.57 + 0.4 * x * x, 0.02), 3);
        }
        // Two rolled curls on either side.
        if (ax > 0.3) {
          const cx = ax - 0.76, up = v > -0.29, cy = v + (up ? 0.12 : 0.46);
          add(min(coil(cx, cy, n - 0.39, 0.205, 1.6, 0.075, up ? 0.2 : 0.7), egg(cx, cy, n - 0.29, 0.225, 0.225, 0.1)), 9);
        }
        if (v < -0.2) add(tube(x, v, n, DANCE_LIP), 10);
        add(limb(ax, v, n, 0.5, -0.64, 0.54, 0.46, -0.48, 0.62, 0.075, 0.03), 7);
        // Paws with three claws each.
        if (ax > 0.3 && v < -0.3) {
          add(egg(ax - 0.78, v + 0.84, n - 0.34, 0.24, 0.22, 0.24), 11);
          add(limb(every(ax - 0.74, 3, 0.13), v, n, 0, -0.78, 0.6, 0, -0.98, 0.52, 0.07, 0.05), 12);
        }
      }
    }
  }
  return dist();
}, { name: 'SM X GSK: Lion dance V1.5', step: 0.6, defaults: { ring: '#f4f2ee', stone: '#f4f2ee', fang: '#f6f4f0', paw: '#f2efea', spark: '#f6f4f0', pupil: '#17151a', face: '#ecd8d2' } });

// --- 404Artisans: ELI ---------------------------------------------------------------------------------------
// A sulking cat in a block of thick fur: wide flat face, slanted eyes, bat's ears, one paw waving and the other hanging over the edge.

const ELI_CREST = [[-0.62, 0.62, -0.82, 0.8, 0.14], [-0.44, 0.74, -0.56, 1.0, 0.16], [-0.22, 0.8, -0.28, 1.1, 0.17], [0.02, 0.82, 0.02, 1.16, 0.18], [0.26, 0.82, 0.32, 1.1, 0.17], [0.48, 0.76, 0.6, 1.02, 0.16], [0.66, 0.66, 0.84, 0.82, 0.13]];
const ELI_RUFF = [[-0.2, -0.56, -0.26, -0.88, 0.19], [0.06, -0.54, 0.02, -1.0, 0.2], [0.34, -0.52, 0.42, -0.86, 0.19], [-0.08, -0.74, -0.14, -1.06, 0.14], [0.2, -0.72, 0.24, -1.04, 0.15]];

model('ba3e20a', '404Artisans', 'ELI', 'body face ear eye paw pad chest nose', { ear: 'face', paw: 'face', pad: 'paw', chest: 'body', nose: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.22, 0.2, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.65;
  if (dist() < 0.09) {
    // Locks of fur hanging down all round.
    const u = ax > abs(y) && n < 0.15 ? y : x, w = z * 4.6 + 0.6 * sin(u * 5), row = floor(w), f = w - row, a = u * 2.5 + 0.5 * (row & 1), t = abs(a - round(a)) * 2;
    swell(0.15 * (1 - t) * (1 - 0.65 * f) + 0.02 * (1 - f) - 0.04);
  }
  if (n > -0.5) {
    if (v > 0.3) for (const [a, b, c, d, r] of ELI_CREST) melt(limb(x, v, n, a, b, 0.26, c, d, 0.1, r, 0.03), 0.03, 0);
    if (n > 0 && v < -0.3) for (const [a, b, c, d, r] of ELI_RUFF) melt(limb(x, v, n, a, b, 0.3, c, d, 0.36, r, 0.05), 0.03, 6);
    // Bat's ears, hollow, with two ribs.
    const p = ax - 0.72, q = v - 0.44, t = p * 0.78 + q * 0.62, s = q * 0.78 - p * 0.62;
    if (hypot(p, q) < 0.6) {
      const e = poly(t, s, [-0.1, -0.2, 0.1, -0.2, 0.42, 0.06, 0.2, 0.16, 0.04, 0.24, -0.12, 0.16]);
      add(smax(e, abs(n - 0.24) - 0.07, 0.04), 2);
      carve(max(e + 0.05, 0.27 - n, 0.02 - abs(s - 0.35 * t)), 0.02, 2);
    }
    // The face.
    add(egg(x, v - 0.1, n - 0.2, 0.7, 0.5, 0.42), 1);
    if (n > 0.1) {
      melt(egg(ax - 0.4, v + 0.16, n - 0.36, 0.3, 0.2, 0.26), 0.08, 1);
      if (dist() < 0.4) {
        const p = ax - 0.36, q = v - 0.08, s = p * 0.95 + q * 0.3, t = q * 0.95 - p * 0.3;
        melt(tube(ax, v, n, [0.08, 0.17, 0.62, 0.05, 0.3, 0.28, 0.58, 0.07, 0.56, 0.31, 0.42, 0.05]), 0.08, 1);
        carve(limb(x, v, n, 0, 0.34, 0.68, 0, 0.6, 0.6, 0.06, 0.05), 0.1, 1);
        carve(egg(s, t, n - 0.7, 0.21, 0.145, 0.14), 0.04, 1);
        add(egg(s, t, n - 0.52, 0.2, 0.13, 0.1), 3);
        // Small pursed muzzle.
        melt(egg(ax - 0.09, v + 0.12, n - 0.62, 0.115, 0.1, 0.13), 0.03, 1);
        melt(egg(x, v + 0.25, n - 0.6, 0.09, 0.06, 0.1), 0.03, 1);
        add(egg(x, v + 0.0, n - 0.7, 0.07, 0.05, 0.07), 7);
      }
    }
    // Paws: the right one up, pads out, the left one over the edge.
    const a = x - 0.9, b = v + 0.02, c = n - 0.36;
    if (hypot(a, b, c) < 0.6) {
      add(egg(a, b + 0.06, c, 0.23, 0.25, 0.2), 4);
      for (let i = 0; i < 4; i++) { const w = 0.0 + i * 0.75, k = a - 0.03 - 0.2 * cos(w), l = b - 0.04 - 0.26 * sin(w); add(ball(k, l, c - 0.06, 0.105), 4); add(egg(k, l, c - 0.15, 0.06, 0.065, 0.05), 5); }
      add(egg(a, b + 0.06, c - 0.18, 0.12, 0.11, 0.06), 5);
    }
    const g = x + 0.58, h = v + 0.5;
    if (hypot(g, h, n - 0.4) < 0.6) {
      melt(egg(g, h - 0.02, n - 0.42, 0.23, 0.17, 0.2), 0.02, 4);
      add(egg(every(g, 4, 0.115), h + 0.1, n - 0.52, 0.075, 0.12, 0.11), 4);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

/// --- 404Artisans: INKM -----------------------------------------------------------------------------------------
// A bulldog cub whose face is the key: a high smooth forehead, slanted eyes half shut under a heavy brow, a tiny nose, a flat
// two-lobed muzzle with a small mouth in it, full cheeks and small round ears at the corners.

model('41d59108', '404Artisans', 'INKM', 'body muzzle nose eye ear brow lid mouth', { muzzle: 'body', ear: 'body', brow: 'body', lid: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.34, 1.26, 0.3, 0.3), rect(x, v + 0.04, 1.02, 1.04, 0.5), 0.16), 0);
  if (dist() > 0.8) return dist() - 0.55;
  if (n > -0.6) {
    // Ears, cupped towards the front.
    const e = disc(ax - 0.8, v - 0.8, 0.25, 0.27);
    if (e < 0.4) {
      melt(smax(e, abs(n - 0.08) - 0.14, 0.1), 0.08, 4);
      carve(max(e + 0.09, 0.14 - n), 0.06, 4);
    }
  }
  if (n > -0.1) {
    melt(egg(x, v - 0.02, n - 0.04, 1.0, 0.98, 0.52), 0.16, 0);
    if (dist() < 0.75) {
      // Cheeks, the seam over the skull and the frown.
      melt(egg(ax - 0.6, v + 0.46, n - 0.22, 0.38, 0.38, 0.28), 0.14, 0);
      if (v > 0.3) carve(tube(ax, v, n, [0.44, 0.98, 0.22, 0.02, 0.5, 0.7, 0.44, 0.022, 0.48, 0.44, 0.52, 0.015]), 0.03, 0);
      melt(tube(ax, v, n, [0.05, 0.02, 0.55, 0.05, 0.26, 0.1, 0.54, 0.08, 0.6, 0.19, 0.43, 0.08, 0.86, 0.1, 0.27, 0.05]), 0.1, 0);
      add(egg((ax - 0.32) * 0.96 + (v - 0.36) * 0.28, (v - 0.36) * 0.96 - (ax - 0.32) * 0.28, n - 0.52, 0.11, 0.065, 0.08), 5);
      const p = ax - 0.56, q = v + 0.04 - 0.16 * p;
      carve(egg(p, q + 0.02, n - 0.6, 0.25, 0.15, 0.2), 0.05, 6);
      add(smax(egg(p, q + 0.01, n - 0.4, 0.22, 0.135, 0.13), q - 0.075, 0.03), 3);
      // The muzzle, the nose on top of it, the mouth.
      add(smin(egg(ax - 0.26, v + 0.49, n - 0.35, 0.38, 0.33, 0.27), egg(x, v + 0.4, n - 0.38, 0.28, 0.26, 0.24), 0.12), 1);
      add(smax(egg(x, v + 0.12, n - 0.6, 0.15, 0.1, 0.11), v + 0.05, 0.04), 2);
      paint(max(disc(x, v + 0.52, 0.09, 0.05), 0.3 - n), 7);
    }
  }
  return dist();
}, { step: 0.7, defaults: { nose: '#1b191e', eye: '#1b191e', mouth: '#1b191e' } });

// --- 404Artisans: #094 ----------------------------------------------------------------------------------------
// The grinning ghost squeezed into a block: pointed ears, slit eyes, a slanting row of teeth and a long tongue out to one side.

const G094_CHEEK = [0.42, 0.1, 0.42, 0.05, 0.56, -0.12, 0.38, 0.06, 0.44, -0.5, 0.38, 0.06, 0.16, -0.78, 0.36, 0.05];
const G094_FOLD = [-0.92, 0.3, 0.3, 0.05, -0.7, 0.42, 0.44, 0.07, -0.36, 0.22, 0.56, 0.08, -0.24, 0.14, 0.6, 0.08, -0.08, 0.26, 0.56, 0.08, 0.2, 0.5, 0.46, 0.08, 0.46, 0.48, 0.36, 0.05];

model('7ff111d9', '404Artisans', '#094', 'body eye pupil tooth tongue mouth', {}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, a = x + 0.2;
  begin();
  add(wedge(x, y, z, 0.9, 0.2, 1.2, 0.26, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.7;
  // Ears.
  melt(limb(ax, y, z, 0.6, 0.5, 1.1, 0.95, 0.57, 1.52, 0.28, 0.06), 0.2, 0);
  melt(egg(x + 0.05, y - 0.3, z - 1.12, 0.62, 0.42, 0.3), 0.2, 0);
  if (n > -0.4) {
    melt(egg(a, v + 0.02, n - 0.12, 0.76, 0.8, 0.42), 0.2, 0);
    if (n > 0) {
      // Folds sweeping back from the brow.
      if (v > 0 && dist() < 0.45) {
        melt(tube(x, v, n, G094_FOLD), 0.08, 0);
        melt(tube(x, v, n, [-0.24, 0.2, 0.56, 0.06, -0.2, 0.5, 0.48, 0.07, -0.3, 0.86, 0.28, 0.05]), 0.08, 0);
        melt(tube(x, v, n, [-0.08, 0.4, 0.5, 0.04, 0.16, 0.74, 0.36, 0.06, 0.34, 0.92, 0.2, 0.04]), 0.08, 0);
        melt(tube(x, v, n, [-0.4, 0.4, 0.5, 0.04, -0.62, 0.7, 0.34, 0.06, -0.7, 0.88, 0.2, 0.04]), 0.08, 0);
      }
      // Eyes: slanted triangles with a slit.
      const r = -0.02 + poly(x - 0.1, v - 0.1, [-0.26, -0.08, -0.1, -0.12, 0.16, 0.02, 0.24, 0.26, 0.02, 0.14]), l = -0.02 + poly(-x - 0.56, v - 0.08, [-0.2, -0.08, 0, -0.12, 0.2, 0.04, 0.22, 0.22, 0, 0.1]);
      const e = min(r, l);
      if (e < 0.15) {
        sink(e, 0.05, 1);
        if (material() === 1) paint(min(disc((x - 0.12) * 0.94 - (v - 0.12) * 0.34, (v - 0.12) * 0.94 + (x - 0.12) * 0.34, 0.04, 0.13), disc((x + 0.58) * 0.94 + (v - 0.08) * 0.34, (v - 0.08) * 0.94 - (x + 0.58) * 0.34, 0.035, 0.11)), 2);
      }
      // The mouth, higher on the right.
      const w = v + 0.2 - 0.16 * a - 0.22 * a * a;
      carve(max(poly(a, w, [-0.52, 0.04, 0.56, 0.06, 0.58, -0.14, 0.4, -0.46, 0.05, -0.62, -0.34, -0.54, -0.5, -0.24]), 0.22 - n), 0.05, 5);
      if (v < 0.3) melt(tube(x, v, n, G094_CHEEK), 0.06, 0);
      if (hypot(a, w) < 0.9) {
        const t = every(a - 0.02, 7, 0.16);
        add(egg(t, w + 0.04, n - 0.56 + 0.24 * a * a, 0.09, 0.115 + 0.035 * smooth(0.3, 0.48, abs(a)), 0.1), 3);
        add(egg(every(a - 0.26, 4, 0.12), w + 0.44 - 0.5 * (a - 0.05) ** 2, n - 0.42, 0.07, 0.09, 0.08), 3);
        add(tube(a, w, n, [0.1, -0.3, 0.24, 0.18, 0.02, -0.34, 0.5, 0.2, -0.12, -0.5, 0.6, 0.19, -0.22, -0.66, 0.52, 0.14]), 4);
        if (material() === 4) carve(line(a, w, 0.02, -0.3, -0.22, -0.7, 0.02) + (n < 0.5 ? 1 : 0), 0.03, 4);
      }
    }
    // Hands: one up on either side, and a fat foot in the right corner.
    for (const [p, q, k, f] of [[0.9, 0.12, 0.36, 1], [-0.94, 0.2, 0.24, -1], [0.74, -0.64, 0.4, 1]]) {
      const i = x - p, j = v - q;
      if (hypot(i, j, n - k) > 0.65) continue;
      const big = q < 0 ? 1.7 : f > 0 ? 1.25 : 1;
      melt(egg(i, j, n - k, 0.13 * big, 0.14 * big, 0.14 * big), 0.06, 0);
      for (let h = 0; h < 3; h++) { const w = f > 0 ? 0.35 + h * 0.75 : PI - 0.35 - h * 0.75; melt(limb(i, j, n - k, 0.08 * big * cos(w), 0.08 * big * sin(w), 0.05, 0.2 * big * cos(w), 0.2 * big * sin(w), 0.1, 0.062 * big, 0.05 * big), 0.02, 0); }
    }
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17151a', mouth: '#241a26', tooth: '#f4f1ea', tongue: '#ec94a8' } });

// --- Dalifu Caps: Frank v2 --------------------------------------------------------------------------------------
// The monster's whole head, tipped back on a plain key: closed eyes, a long nose, the corners of the mouth right down,
// five clamps along the scalp and a bolt through the neck.

const FRANK2_CLAMPS = [[0, 0.76, 0.52, 0], [0.4, 0.69, 0.45, 0.25], [0.72, 0.46, 0.24, 0.6]];

model('84852284', 'Dalifu Caps', 'Frank v2', 'body hair clamp bolt eye base lip', { hair: 'body', clamp: 'body', bolt: 'clamp', eye: 'body', base: 'hair', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.8, 0.2, 0, 0.44), 5);
  // Skull, jaw and the neck running down to a point.
  add(egg(x, v - 0.16, n - 0.02, 0.88, 0.94, 0.58), 0);
  melt(egg(x, v + 0.3, n - 0.1, 0.76, 0.6, 0.48), 0.14, 0);
  melt(limb(x, v, n, 0, -0.52, 0.12, 0, -0.96, 0.2, 0.52, 0.22), 0.14, 0);
  if (dist() > 0.6) return dist() - 0.4;
  const lock = 0.03 * sin(ax * 23 + 2) + 0.02 * sin(ax * 41), hair = max(0.66 - 0.5 * ax * ax + lock - v, 0.02 - v + 0.25 * smooth(0.4, 0.1, n), 0.55 * ax - 0.5 - v);
  if (ax > 0.55) {
    // Ears low on the head, bolts below them.
    melt(egg(ax - 0.93, v + 0.14, n - 0.06, 0.15, 0.3, 0.18), 0.05, 0);
    carve(egg(ax - 0.98, v + 0.12, n - 0.23, 0.07, 0.18, 0.08), 0.04, 0);
    const p = ax - 0.72, q = v + 0.62, r = n - 0.24, t = p * 0.86 - q * 0.42 + r * 0.28, e = sqrt(max(p * p + q * q + r * r - t * t, 0));
    add(smax(e - 0.13, abs(t - 0.08) - 0.2, 0.04), 3);
  }
  if (n > 0.1 && dist() < 0.4) {
    if (v > -0.2) {
      // Brow, drawn up in the middle, and heavy closed lids.
      melt(tube(ax, v, n, [0.09, 0.5, 0.58, 0.07, 0.34, 0.45, 0.56, 0.09, 0.62, 0.26, 0.4, 0.07]), 0.06, 0);
      carve(limb(x, v, n, 0, 0.42, 0.7, 0, 0.6, 0.64, 0.035, 0.02), 0.04, 0);
      carve(egg(ax - 0.35, v - 0.2, n - 0.68, 0.27, 0.18, 0.2), 0.05, 0);
      melt(egg(ax - 0.35, v - 0.21, n - 0.45, 0.225, 0.13, 0.13), 0.02, 4);
      carve(tube(ax, v, n, [0.16, 0.16, 0.57, 0.03, 0.35, 0.11, 0.6, 0.036, 0.56, 0.08, 0.48, 0.03]), 0.02, 4);
      melt(tube(ax, v, n, [0.2, 0.04, 0.54, 0.03, 0.38, -0.03, 0.52, 0.04, 0.58, -0.02, 0.4, 0.03]), 0.03, 0);
      melt(limb(x, v, n, 0, 0.4, 0.56, 0, -0.04, 0.76, 0.075, 0.12), 0.06, 0);
      melt(egg(ax - 0.12, v + 0.07, n - 0.62, 0.08, 0.07, 0.1), 0.03, 0);
    }
    if (v < 0.1) {
      carve(tube(ax, v, n, [0.22, -0.06, 0.62, 0.025, 0.4, -0.3, 0.58, 0.04, 0.46, -0.52, 0.48, 0.025]), 0.05, 0);
      carve(egg(ax - 0.58, v + 0.26, n - 0.5, 0.1, 0.24, 0.12), 0.1, 0);
      melt(tube(ax, v, n, [0, -0.27, 0.62, 0.065, 0.18, -0.31, 0.6, 0.055, 0.34, -0.46, 0.5, 0.03]), 0.03, 6);
      melt(tube(ax, v, n, [0, -0.47, 0.58, 0.07, 0.16, -0.49, 0.56, 0.055, 0.28, -0.54, 0.49, 0.03]), 0.03, 6);
      carve(tube(ax, v, n, [0, -0.375, 0.69, 0.034, 0.18, -0.41, 0.64, 0.034, 0.38, -0.57, 0.52, 0.03]), 0.03, 6);
    }
  }
  if (dist() < 0.1 && hair < 0.1 && material() === 0) {
    swell(clamp(-hair / 0.05) * (0.05 + 0.016 * sin(atan2(x, v + 0.5 + 0.4 * n) * 58 + 3 * noise(x * 3, v * 3, n * 3, 2))));
    paint(hair, 1);
  }
  for (const [a, b, c, t] of FRANK2_CLAMPS) {
    const p = ax - a, q = v - b, s = sin(t), k = cos(t);
    add(box(p * k - q * s, q * k + p * s, n - c, 0.065, 0.14, 0.1, 0.04), 2);
  }
  return dist();
}, { step: 0.6 });

// --- Dalifu Caps: Martian King ---------------------------------------------------------------------------
// A bug-eyed skull with its brain spilling out on both sides, all grin, a frill of fingers under each cheek.

const MARTIAN_FRILL = [[0.58, -0.5], [0.68, -0.44], [0.77, -0.35], [0.82, -0.24]];

model('112113ec', 'Dalifu Caps', 'Martian King', 'body brain face eye pupil nose lip tooth frill', { brain: 'body', face: 'body', eye: 'face', nose: 'face', lip: 'face', tooth: 'face', frill: 'brain' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, V = v, N = n;
  begin();
  add(wedge(x, y, z, 0.8, 0.34, 1.12, 0.2, 0.26), 0);
  const far = egg(x, v, n - 0.3, 1.3, 1.3, 0.75);
  if (far > 0.15) return min(dist(), far);
  if (n > -0.35) {
    // Two swollen lobes, wormed all over.
    const b = egg(ax - 0.5, v - 0.47, n - 0.26, 0.54, 0.5, 0.42);
    add(b, 1);
    if (dist() < 0.06 && material() === 1) swell(0.036 * abs(sin(14 * noise(ax * 3.2, v * 3.2, n * 3.2, 4))) - 0.022);
    if (n > 0) {
      const ax = abs(x) / 1.08, v = (V - 0.03) / 1.08, n = (N - 0.3) / 1.08 + 0.3;
      // Forehead between the lobes, then the skull under it.
      melt(egg(x / 1.08, v - 0.5, n - 0.3, 0.33, 0.5, 0.36), 0.05, 2);
      melt(egg(x / 1.08, v + 0.06, n - 0.34, 0.5, 0.38, 0.34), 0.06, 2);
      if (dist() > 0.8) return dist() - 0.6;
      melt(egg(ax - 0.27, v - 0.27, n - 0.53, 0.2, 0.15, 0.17), 0.06, 2);
      carve(egg(x / 1.08, v - 0.4, n - 0.74, 0.045, 0.26, 0.12), 0.08, 2);
      carve(ball(ax - 0.31, v - 0.03, n - 0.84, 0.21), 0.05, 2);
      // Cheekbones, thrown out wide.
      melt(tube(ax, v, n, [0.12, -0.17, 0.64, 0.07, 0.38, -0.2, 0.66, 0.085, 0.6, -0.08, 0.48, 0.1]), 0.04, 2);
      melt(limb(x / 1.08, v, n, 0, 0.16, 0.6, 0, -0.06, 0.74, 0.06, 0.07), 0.05, 2);
      if (n > 0.6) sink(poly(ax, v, [0, 0.03, 0.09, -0.15, 0, -0.12]), 0.06, 5, 0.02);
      add(ball(ax - 0.31, v - 0.03, n - 0.66, 0.17), 3);
      if (material() === 3 && n > 0.7) paint(disc(ax - 0.31, v - 0.02, 0.058), 4);
      // Jaw: lips drawn back off two full rows of teeth.
      melt(egg(x / 1.08, v + 0.34, n - 0.5, 0.38, 0.14, 0.24), 0.06, 2);
      melt(egg(x / 1.08, v + 0.76, n - 0.42, 0.36, 0.12, 0.27), 0.05, 2);
      melt(limb(ax, v, n, 0.46, -0.2, 0.34, 0.34, -0.72, 0.4, 0.08, 0.09), 0.06, 2);
      add(tube(ax, v, n, [0, -0.35, 0.76, 0.05, 0.19, -0.36, 0.72, 0.05, 0.37, -0.47, 0.56, 0.04]), 6);
      add(tube(ax, v, n, [0, -0.73, 0.74, 0.05, 0.19, -0.71, 0.7, 0.05, 0.37, -0.57, 0.56, 0.04]), 6);
      const t = every(x / 1.08, 6, 0.115), gum = v + 0.54;
      add(smax(egg(x / 1.08, v + 0.53, n - 0.42, 0.39, 0.42, 0.35), abs(gum) - 0.17, 0.03) + 0.05 * smooth(0.036, 0.057, abs(t)) + 0.05 * smooth(0.022, 0, abs(gum)), 7);
      // Frill.
      for (const [a, b2] of MARTIAN_FRILL) add(limb(ax, v, n, 0.46, -0.24, 0.32, a, b2, 0.36, 0.05, 0.075), 8);
    }
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17151a' } });

// --- Dalifu Caps: Carol ----------------------------------------------------------------------------------
// A shaggy wild thing, more mouth than head: a broad upper lip hung with small teeth, a bearded jaw, two horns and two paws.

const CAROL_HORN = [0.56, 0.84, 0.2, 0.12, 0.72, 0.94, 0.28, 0.115, 0.8, 1.08, 0.4, 0.085, 0.75, 1.22, 0.54, 0.03];

model('58017f1e', 'Dalifu Caps', 'Carol', 'body muzzle nose eye pupil lid horn tooth mouth beard paw claw', { muzzle: 'body', lid: 'body', horn: 'body', beard: 'body', paw: 'body', mouth: 'muzzle', claw: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.2, 1.12, 0.16, 0.16), 0);
  const far = egg(x, v, n - 0.2, 1.4, 1.65, 0.85);
  if (far > 0.15) return min(dist(), far) - 0.03;
  if (n > -0.4) {
    melt(egg(x, v - 0.1, n - 0.1, 0.98, 0.94, 0.42), 0.1, 0);
    if (n > 0) {
      // Upper lip: a dome that runs from the nose out to the corners of the grin.
      const q = 0.08 + 0.12 * x * x, low = -0.36 + 0.78 * x * x;
      add(smax(egg(x, v - 0.1, n - 0.2, 0.88, 0.54, 0.52), q - v, 0.07), 1);
      if (v > 0.2 && v < 0.6 && ax < 0.1) swell(-0.02 * smooth(0.025, 0, ax));
      // Jaw with its beard, then the open mouth between.
      const jaw = tube(ax, v, n, [0, -0.5, 0.48, 0.155, 0.34, -0.42, 0.44, 0.15, 0.66, -0.16, 0.32, 0.12, 0.86, 0.14, 0.2, 0.07]);
      add(jaw - (jaw < 0.06 ? 0.02 * sin(atan2(x, v - 0.7) * 50 + 3 * noise(x * 4, v * 4, 1, 2)) : 0), 9);
      carve(max(v - q - 0.02, (low - v) * 0.7, ax - 0.82, 0.4 - 0.34 * x * x - n), 0.03, 8);
      // Small teeth, no two quite alike.
      if (v < 0.3 && v > -0.25) {
        const i = clamp(round(x / 0.165 - 0.5), -5, 4), c = (i + 0.5) * 0.165, l = 0.14 + 0.04 * sin(i * 7.3), g = 0.06 + 0.12 * c * c, f = 0.62 - 0.46 * c * c;
        add(limb(x, v, n, c, g, f, c * 0.98, g - l, f - 0.01, 0.068, 0.014), 7);
      }
      // Eyes in folds of skin, the nose squeezed between them.
      melt(egg(ax - 0.29, v - 0.7, n - 0.44, 0.24, 0.18, 0.16), 0.05, 5);
      add(ball(ax - 0.29, v - 0.71, n - 0.55, 0.135), 3);
      if (material() === 3) paint(disc(ax - 0.27, v - 0.71, 0.06), 4);
      melt(tube(ax, v, n, [0.12, 0.8, 0.5, 0.045, 0.3, 0.88, 0.48, 0.05, 0.48, 0.77, 0.42, 0.045]), 0.03, 0);
      add(egg(x, v - 0.63, n - 0.7, 0.14, 0.13, 0.14), 2);
      add(egg(ax - 0.11, v - 0.6, n - 0.66, 0.065, 0.065, 0.07), 2);
      // Paws held up at the bottom corners.
      melt(egg(ax - 0.62, v + 0.78, n - 0.38, 0.24, 0.17, 0.2), 0.03, 10);
      const t = every(ax - 0.62, 3, 0.15);
      melt(ball(t, v + 0.84, n - 0.54, 0.09), 0.015, 10);
      add(limb(t, v, n, 0, -0.88, 0.6, 0, -0.95, 0.64, 0.04, 0.015), 11);
    }
    add(tube(ax, v, n, CAROL_HORN), 6);
  }
  // Fur hangs in locks everywhere else.
  if (dist() < 0.08 && material() === 0) {
    const a = n > 0.12 ? atan2(x, 0.5 - v) * 9 : (abs(x) > abs(y) ? y : x) * 13, f = n > 0.12 ? v : z;
    swell(0.045 * abs(sin(a + 3.4 * noise(x * 2.5, f * 2.5, 1, 7))) - 0.025);
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#f4f2ec', pupil: '#17151a', tooth: '#f3efe2', nose: '#17151a' } });

// --- T-Lab: Troy -----------------------------------------------------------------------------------------
// A wolf in a sheep's coat: the sheep's smiling face, horns and trotters make the hood, and a sour wolf glares out below.

const TROY_WOOL = [];
for (let i = 0; i < 15; i++) { const a = (i / 15) * 2 * PI + 0.1; TROY_WOOL.push([0.58 * cos(a), 0.44 + 0.42 * sin(a), 0.42 - 0.06 * abs(cos(a)), 0.135 + 0.03 * sin(i * 5.1)]); }
const TROY_CHEEK = [0.2, 0.0, 0.6, -0.04, 0.86, -0.12, 0.72, -0.24, 0.82, -0.34, 0.66, -0.42, 0.7, -0.56, 0.52, -0.6, 0.44, -0.8, 0.2, -0.86];

model('d7f3649c', 'T-Lab', 'Troy', 'body face horn hoof tuft eye wolf iris pupil nose paw brow fang', { face: 'body', horn: 'body', hoof: 'horn', tuft: 'horn', wolf: 'face', nose: 'horn', paw: 'horn', brow: 'wolf', iris: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.3, 0.24, 0.12), 0);
  if (dist() > 0.8) return dist() - 0.5;
  if (dist() < 0.09) swell(0.07 * smooth(0.35, 0.7, noise(x * 4.2, y * 4.2, z * 4.2, 5)) - 0.02);
  const far = egg(x, v, n - 0.3, 1.4, 1.4, 0.75);
  if (far > 0.15) return min(dist(), far);
  if (n > -0.3) {
    // Horns: ribbed, rolled outwards, the tip up.
    const h = tube(ax, v, n, [0.66, 0.66, 0.26, 0.17, 0.86, 0.62, 0.3, 0.2, 0.94, 0.82, 0.26, 0.15, 0.9, 1.02, 0.24, 0.05]);
    add(h + (h < 0.05 ? 0.018 * cos(atan2(v - 0.78, ax - 0.7) * 11) : 0), 2);
    if (n > 0) {
      // The hood: a cushion with a rope of wool round the face.
      melt(egg(x, v - 0.44, n - 0.2, 0.66, 0.56, 0.32), 0.06, 0);
      if (v > -0.25) for (const [a, b, c, r] of TROY_WOOL) melt(ball(x - a, v - b, n - c, r), 0.025, 0);
      add(egg(x, v - 0.45, n - 0.4, 0.5, 0.35, 0.25), 1);
      add(egg(ax - 0.22, v - 0.49, n - 0.61, 0.11, 0.12, 0.05), 5);
      add(egg(x, v - 0.41, n - 0.65, 0.055, 0.04, 0.04), 9);
      if (n > 0.5 && v < 0.45) sink(min(line(x, v, 0, 0.39, 0, 0.34, 0.012), abs(hypot(ax - 0.06, v - 0.355) - 0.06) - 0.012 + (v > 0.35 ? 1 : 0)), 0.03, 1, 0.01);
      // The forelock, curled like whipped cream.
      melt(egg(x - 0.02, v - 0.86, n - 0.46, 0.25, 0.17, 0.2), 0.03, 4);
      add(tube(x, v, n, [-0.2, 0.8, 0.58, 0.07, 0, 0.75, 0.66, 0.085, 0.18, 0.82, 0.6, 0.075, 0.1, 0.93, 0.6, 0.06, -0.02, 0.88, 0.66, 0.045]), 4);
      // Trotters hang down on either side.
      add(egg(ax - 0.76, v - 0.18, n - 0.42, 0.18, 0.17, 0.2), 0);
      add(egg(ax - 0.86, v - 0.13, n - 0.58, 0.085, 0.11, 0.09), 3);
      carve(line(ax, v, 0.86, 0.13, 0.88, 0.3, 0.012) + (n < 0.55 ? 1 : 0), 0.02, 3);
      if (v < 0.25) {
        // The wolf: torn cheek fur, a scowl, heavy jowls.
        const p = ax / 1.14, q = v / 1.14, h = (n - 0.3) / 1.14 + 0.3;
        add(smax(poly(p, q, TROY_CHEEK), abs(h - 0.32) - 0.16 + 0.14 * p, 0.05), 6);
        melt(egg(p, q + 0.36, h - 0.36, 0.52, 0.42, 0.3), 0.08, 6);
        carve(egg(p - 0.29, q + 0.2, h - 0.76, 0.18, 0.15, 0.14), 0.04, 6);
        add(ball(p - 0.28, q + 0.22, h - 0.56, 0.16), 7);
        if (material() === 7) paint(disc(p - 0.26, q + 0.23, 0.064), 8);
        // A shock of hair for a brow, low in the middle.
        melt(tube(p, q, h, [0.0, -0.13, 0.56, 0.08, 0.3, -0.01, 0.52, 0.07, 0.58, 0.05, 0.4, 0.04]), 0.06, 11);
        if (material() === 6) paint(-0.12 + 0.26 * p - q + 0.02 * sin(p * 60), 11);
        melt(limb(p, q, h, 0, -0.1, 0.58, 0, -0.34, 0.7, 0.1, 0.12), 0.05, 6);
        melt(egg(p, q + 0.46, h - 0.58, 0.32, 0.17, 0.24), 0.05, 6);
        melt(egg(p - 0.22, q + 0.57, h - 0.56, 0.2, 0.17, 0.2), 0.07, 6);
        melt(egg(p, q + 0.78, h - 0.4, 0.32, 0.12, 0.2), 0.05, 6);
        if (h > 0.4) sink(min(line(p, q, 0, -0.44, 0, -0.58, 0.014), line(p, q, 0, -0.6, 0.2, -0.66, 0.026), line(p, q, 0.2, -0.66, 0.42, -0.78, 0.024)), 0.08, 8, 0.02);
        add(limb(p, q, h, 0.2, -0.66, 0.7, 0.2, -0.79, 0.7, 0.048, 0.02), 12);
        add(egg(p, q + 0.3, h - 0.78, 0.15, 0.1, 0.12), 9);
        melt(egg(p - 0.09, q + 0.33, h - 0.77, 0.08, 0.07, 0.1), 0.03, 9);
        // Ribbed cuffs on the paws that hold the coat shut.
        const e = limb(ax, v, n, 0.74, -0.58, 0.42, 1.0, -0.52, 0.26, 0.17, 0.15);
        add(e + (e < 0.05 ? 0.018 * cos((v - 0.2 * ax) * 42) : 0), 10);
        for (const a of [0.7, 0.86]) add(egg(ax - a, v + 0.79, n - 0.46, 0.08, 0.095, 0.1), 3);
      }
    }
  }
  return dist();
}, { step: 0.55, defaults: { eye: '#17151a', pupil: '#17151a', fang: '#f3efe2' } });

// --- T-Lab: JawZ -----------------------------------------------------------------------------------------
// A square little brute in a hood: a grin as wide as the cap, saw teeth, eyes looking both ways, fists up, striped trousers.

model('5929b032', 'T-Lab', 'JawZ', 'body face eye pupil nose lip mouth tooth fist belly pants stripe foot', { eye: 'face', nose: 'face', lip: 'face', mouth: 'lip', tooth: 'eye', fist: 'body', belly: 'face', pants: 'body', stripe: 'pants', foot: 'fist' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.14, 1.3, 0.22, 0.1), 0);
  // A small spike on each elbow.
  add(limb(ax, v, n, 0.86, -0.28, 0.0, 1.14, -0.4, 0.0, 0.14, 0.02), 0);
  if (n > 0) {
    // The face fills the opening of the hood.
    add(smax(rect(x, v - 0.42, 0.9, 0.58, 0.28), abs(n - 0.2) - 0.16 + 0.1 * x * x, 0.08), 1);
    if (v > 0.5) {
      melt(egg(x, v - 0.72, n - 0.34, 0.2, 0.1, 0.12), 0.06, 1);
      add(egg(x, v - 0.7, n - 0.44, 0.1, 0.05, 0.05), 4);
    }
    // Mouth: nearly straight on top, a deep bow below.
    const s = x * x, top = 0.36 + 0.14 * s, low = -0.11 + 0.2 * s + 1.0 * s * s, d = max((v - top) * 0.95, (low - v) * 0.62, ax - 0.8);
    melt(hypot(max(d - 0.03, -0.3), n - 0.38 + 0.1 * s) - 0.075, 0.03, 5);
    if (d < 0.1) {
      carve(max(d, 0.33 - 0.1 * s - n), 0.03, 6);
      // Upper teeth: one saw blade, longest in the middle.
      const w = 0.32, u = every(x, 5, w) / w, edge = top - 0.07 - (0.33 - 0.36 * s) * (0.5 + 0.5 * cos(u * 6.28)) ** 0.8;
      add(smax(max((edge - v) * 0.55, v - top), abs(n - 0.36 + 0.1 * s) - 0.06, 0.03), 7);
    }
    // Eyes low on the corners of the head, turned outwards.
    add(egg(ax - 0.6, v - 0.7, n - 0.32, 0.23, 0.245, 0.15), 2);
    if (material() === 2) paint(disc(x < 0 ? ax - 0.62 : ax - 0.56, v - (x < 0 ? 0.65 : 0.73), 0.095), 3);
    if (v < 0.05) {
      // Belly with a cross for a navel, arms and fists.
      melt(egg(x, v + 0.42, n - 0.24, 0.5, 0.3, 0.25), 0.03, 9);
      if (n > 0.4 && v > -0.62) sink(min(line(x, v, -0.05, -0.5, 0.05, -0.4, 0.014), line(x, v, -0.05, -0.4, 0.05, -0.5, 0.014)), 0.03, 9, 0.01);
      add(tube(ax, v, n, [0.92, -0.34, 0.12, 0.15, 0.8, -0.42, 0.3, 0.14, 0.74, -0.3, 0.42, 0.11]), 0);
      add(egg(ax - 0.72, v + 0.22, n - 0.52, 0.17, 0.17, 0.15), 8);
      if (material() === 8 && dist() < 0.05) swell(-0.02 * smooth(0.35, 0, abs(sin(atan2(v + 0.3, ax - 0.68) * 2.5))));
      // Trousers, bulging at the knees, with a rolled waistband.
      add(smin(egg(ax - 0.5, v + 0.88, n - 0.22, 0.52, 0.28, 0.3), tube(ax, v, n, [0, -0.72, 0.42, 0.06, 0.5, -0.64, 0.4, 0.07, 0.94, -0.56, 0.18, 0.07]), 0.05), 10);
      if (material() === 10 && v < -0.7 + 0.1 * ax) paint(sin(ax * 19 + 0.4), 11);
      add(egg(ax - 0.36, v + 0.96, n - 0.5, 0.2, 0.13, 0.12), 12);
    }
  }
  // The trousers go round to the sides.
  if (material() === 0) { paint(max(z - 0.36, -9), 10); if (material() === 10) paint(sin((abs(x) > abs(y) ? y : x) * 19), 11); }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17151a' } });

// --- T-Lab: Toni -----------------------------------------------------------------------------------------
// A kid in ring goggles with the tongue out at one corner of a smirk, a horned skull for a hat, a scarf wound round the neck.

model('c7a1759a', 'T-Lab', 'Toni', 'body face hat rim hole horn ring lens star nose tongue hair button smirk', { smirk: 'face', hat: 'body', rim: 'hat', hole: 'hair', horn: 'hat', ring: 'hat', lens: 'ring', star: 'face', nose: 'hat', tongue: 'nose', hair: 'hat', button: 'ring' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.26, 1.2, 0.2, 0.2), 0);
  const far = egg(x, v, n - 0.2, 1.4, 1.45, 0.8);
  if (far > 0.15) return min(dist(), far);
  if (n > -0.45) {
    // Rough hair down the sides.
    const h = egg(ax - 0.76, v - 0.1, n + 0.02, 0.22, 0.46, 0.36);
    add(h - (h < 0.06 ? 0.05 * noise(x * 9, v * 9, n * 9, 3) : 0), 11);
    // Head, with an ear low on each side.
    add(egg(x, v + 0.08, n - 0.18, 0.84, 0.7, 0.46), 1);
    melt(egg(ax - 0.76, v + 0.42, n - 0.2, 0.14, 0.13, 0.11), 0.04, 1);
    melt(egg(ax - 0.38, v + 0.4, n - 0.32, 0.36, 0.28, 0.24), 0.12, 1);
    // The hat: a skull with its own sockets, nostrils and a row of blunt teeth on the brow.
    const lip = 0.5 + 0.06 * x * x, w = every(x, 4, 0.17);
    add(smax(egg(x, v - 0.64, n - 0.12, 0.9, 0.5, 0.52), lip - v, 0.08), 2);
    add(tube(ax, v, n, [0.36, 0.54, 0.52, 0.09, 0.62, 0.54, 0.4, 0.1, 0.86, 0.48, 0.16, 0.1]), 2);
    add(tube(ax, v, n, [0.64, 0.8, 0.24, 0.17, 0.78, 0.96, 0.34, 0.125, 0.86, 1.18, 0.5, 0.025]), 5);
    if (n > 0.2) {
      melt(limb(w, v, n, 0, 0.56, 0.54, 0, 0.45, 0.61, 0.09, 0.075), 0.02, 2);
      add(hypot(disc(ax - 0.31, v - 0.8, 0.19, 0.17), n - 0.58 + 0.3 * (v - 0.7)) - 0.055, 3);
      carve(egg(ax - 0.31, v - 0.8, n - 0.64, 0.155, 0.135, 0.17), 0.03, 4);
      carve(egg(ax - 0.065, v - 0.67, n - 0.67, 0.04, 0.055, 0.08), 0.02, 4);
      // Goggles: a ring on each eye with a tab below and one at the temple.
      const p = ax - 0.45, q = v - 0.13, k = n - 0.58 + 0.24 * p;
      add(max(hypot(p, q) - 0.185, abs(k) - 0.05), 7);
      add(smax(abs(hypot(p, q) - 0.2) - 0.045, abs(k) - 0.085, 0.03), 6);
      add(box(p, q + 0.265, k, 0.035, 0.05, 0.05, 0.015), 6);
      add(box(p - 0.25, q - 0.02, k + 0.02, 0.05, 0.04, 0.05, 0.015), 6);
      if (material() === 7 && k > 0) paint(sqrt(abs(p)) + sqrt(abs(q)) - 0.4, 8);
      // Button nose; the smirk runs up to the right and ends in the tongue.
      add(egg(x, v + 0.08, n - 0.65, 0.125, 0.09, 0.1), 9);
      sink(min(line(x, v, -0.38, -0.3, -0.22, -0.43, 0.022), line(x, v, -0.22, -0.43, 0.04, -0.44, 0.026), line(x, v, 0.04, -0.44, 0.3, -0.35, 0.024)), 0.06, 13, 0.02);
      raise(line(x, v, 0.29, -0.38, 0.38, -0.51, 0.08), 0.07, 10, 0.05);
    }
    // Scarf: thick rolls laid over each other.
    if (v < -0.3) {
      add(tube(x, v, n, [-0.98, -0.62, 0.02, 0.12, -0.6, -0.78, 0.28, 0.13, 0, -0.85, 0.38, 0.12, 0.6, -0.76, 0.3, 0.13, 0.98, -0.58, 0.04, 0.12]) + 0.016 * sin(x * 22 + v * 26), 0);
      add(tube(x, v, n, [-0.98, -0.84, 0.06, 0.11, -0.3, -1.0, 0.32, 0.12, 0.4, -0.97, 0.34, 0.12, 0.98, -0.78, 0.1, 0.11]) + 0.016 * sin(x * 22 - v * 26), 0);
      const p = x - 0.68, q = v + 0.76, k = n - 0.46;
      add(smax(hypot(p, q) - 0.14, abs(k) - 0.06, 0.03), 12);
      if (material() === 12 && k > 0) sink(min(disc(abs(p) - 0.045, q, 0.026), abs(hypot(p, q) - 0.105) - 0.012), 0.03, 12, 0.01);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Bad Habit Caps: The Deem v2 -------------------------------------------------------------------------
// A demon that is nearly all grin: brows blown back like flames, a broad nose, crooked teeth from edge to edge.

const DEEM2_BROW = [
  [0.14, 0.48, 0.64, 0.09, 0.15, 0.7, 0.58, 0.105, 0.22, 0.92, 0.42, 0.08, 0.14, 1.1, 0.28, 0.02],
  [0.17, 0.48, 0.64, 0.09, 0.31, 0.72, 0.56, 0.11, 0.46, 0.9, 0.4, 0.085, 0.44, 1.1, 0.24, 0.02],
  [0.2, 0.48, 0.64, 0.09, 0.45, 0.65, 0.53, 0.11, 0.68, 0.78, 0.36, 0.085, 0.76, 1.0, 0.18, 0.02],
  [0.23, 0.48, 0.62, 0.085, 0.55, 0.54, 0.5, 0.1, 0.82, 0.6, 0.28, 0.08, 1.0, 0.8, 0.08, 0.02],
];
const DEEM2_MOUTH = [0, 0.08, 0.28, 0.13, 0.5, 0.3, 0.72, 0.44, 0.78, 0.3, 0.6, -0.34, 0.44, -0.42, 0, -0.42];
const DEEM2_TEETH = [[0.09, -0.02, 0.09, 0.13], [0.265, 0.02, 0.092, 0.16], [0.44, 0.11, 0.09, 0.19], [0.6, 0.21, 0.08, 0.2], [0.08, -0.28, 0.078, 0.11], [0.23, -0.27, 0.075, 0.11], [0.37, -0.23, 0.073, 0.12], [0.5, -0.14, 0.07, 0.15]];

model('dbf0671c', 'Bad Habit Caps', 'The Deem v2', 'body brow tooth mouth lip tab curl eye', { brow: 'body', tooth: 'body', lip: 'body', tab: 'body', curl: 'body', eye: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.12, 1.24, 0.24, 0.1), ax - 0.92 - 0.06 * v, 0.1), 0);
  const far = egg(x, v, n - 0.2, 1.5, 1.55, 0.95);
  if (far > 0.15) return min(dist(), far);
  if (n > -0.35) {
    // Flames of hair up the sides and along the back.
    const i = clamp(round((v - 0.45) / 0.24), -1, 2), c = 0.45 + i * 0.24;
    melt(limb(ax, v, n, 0.8, c - 0.06, 0.06, 1.12 - 0.08 * i, c + 0.18, 0.0, 0.17, 0.02), 0.03, 0);
    if (n > 0) {
      // Face: cheeks pushed up by the grin, a square chin with a cleft.
      melt(egg(ax - 0.6, v - 0.3, n - 0.3, 0.32, 0.26, 0.22), 0.1, 0);
      melt(box(x, v + 0.56, n - 0.28, 0.62, 0.24, 0.26, 0.16), 0.1, 4);
      const d = poly(ax, v, DEEM2_MOUTH);
      melt(hypot(d - 0.04, n - 0.48 + 0.12 * ax) - 0.085, 0.05, v < 0.2 && ax < 0.3 && v > 0 ? 0 : 4);
      carve(max(d, 0.26 - n), 0.04, 3);
      if (d < 0.1) for (const [a, b, w, h] of DEEM2_TEETH) add(egg(ax - a, v - b, n - 0.4 + 0.1 * ax, w, h, 0.14), 2);
      melt(egg(ax - 0.27, v + 0.6, n - 0.5, 0.31, 0.17, 0.14), 0.04, 4);
      // Nose with flared wings, over small eyes.
      add(ball(ax - 0.36, v - 0.37, n - 0.52, 0.1), 7);
      melt(egg(x, v - 0.29, n - 0.62, 0.16, 0.16, 0.2), 0.05, 0);
      melt(egg(ax - 0.2, v - 0.23, n - 0.58, 0.13, 0.105, 0.14), 0.03, 0);
      carve(ball(ax - 0.12, v - 0.17, n - 0.76, 0.06), 0.03, 3);
      // Brows.
      if (v > 0.3) for (const t of DEEM2_BROW) add(tube(ax, v, n, t), 1);
      // Clips beside the jaw, scrolls below it.
      add(box(ax - 0.88, v + 0.42, n - 0.24, 0.17, 0.1, 0.12, 0.03), 5);
      add(egg(ax - 0.72, v + 0.82, n - 0.26, 0.26, 0.2, 0.24), 6);
      add(coil(ax - 0.72, v + 0.82, n - 0.44, 0.2, 1.4, 0.05, 0.3), 6);
    }
  }
  return dist();
}, { step: 0.55, defaults: {} });

// --- Bad Habit Caps: The Deem v1 -------------------------------------------------------------------------
// The older demon: brows that wind up into two snail-shell horns, clenched teeth in a thick lip, two more shells on the chin.

const DEEM1_FOLDS = [];
for (let i = 0; i < 3; i++) { const k = i * 0.17; DEEM1_FOLDS.push([0.17 + k * 0.3, 0.38 + k, 0.67 - k * 0.4, 0.12 - k * 0.1, 0.42, 0.35 + k * 1.05, 0.69 - k * 0.4, 0.13 - k * 0.1, 0.72, 0.46 + k * 0.9, 0.44, 0.09, 0.94 - k * 0.3, 0.64 + k * 0.8, 0.14, 0.04]); }

/** A pointed snail shell from (a, b, c) to (d, e, f). */
const deem1Shell = (x, v, n, a, b, c, d, e, f, r) => {
  const l = hypot(d - a, e - b, f - c), t = ((x - a) * (d - a) + (v - b) * (e - b) + (n - c) * (f - c)) / l;
  const g = limb(x, v, n, a, b, c, d, e, f, r, 0.045);
  return g < 0.08 ? g + 0.02 * cos((t / l) * 26 + atan2(x - a - (d - a) * (t / l), v - b - (e - b) * (t / l) - (n - c) + (f - c) * (t / l))) : g;
};

model('42f936a6', 'Bad Habit Caps', 'The Deem v1', 'body brow horn tooth mouth lip knob eye', { brow: 'body', horn: 'brow', tooth: 'body', mouth: 'body', lip: 'body', knob: 'horn', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.14, 1.12, 0.2, 0.12), 0);
  const far = egg(x, v, n - 0.3, 1.5, 1.6, 0.95);
  if (far > 0.15) return min(dist(), far);
  if (n > -0.35) {
    // Ragged locks all down the sides.
    const i = clamp(round((v + 0.1) / 0.26), -3, 2), c = -0.1 + i * 0.26;
    melt(tube(ax, v, n, [0.7, c + 0.2, 0.16, 0.12, 0.9, c + 0.06, 0.1, 0.11, 1.08, c - 0.1, 0.08, 0.02]), 0.03, 0);
    if (n > 0) {
      melt(egg(ax - 0.42, v - 0.56, n - 0.28, 0.44, 0.34, 0.32), 0.06, 1);
      if (v > 0.15) for (const t of DEEM1_FOLDS) melt(tube(ax, v, n, t), 0.012, 1);
      add(deem1Shell(ax, v, n, 0.42, 0.76, 0.42, 0.52, 1.16, 0.6, 0.29), 2);
      // Small eyes under the folds, a bent nose between.
      add(ball(ax - 0.37, v - 0.2, n - 0.54, 0.105), 7);
      melt(limb(x, v, n, 0, 0.5, 0.52, 0, 0.27, 0.74, 0.08, 0.14), 0.03, 0);
      melt(egg(ax - 0.16, v - 0.23, n - 0.6, 0.11, 0.095, 0.13), 0.03, 0);
      carve(ball(ax - 0.1, v - 0.16, n - 0.76, 0.05), 0.02, 4);
      // The mouth, a long slot bowed upwards.
      const q = v + 0.02 + 0.16 * x * x, d = rect(x, q, 0.62, 0.17, 0.12), f = 0.52 - 0.2 * x * x;
      melt(egg(x, v + 0.1, n - 0.24, 0.84, 0.42, 0.3), 0.08, 0);
      melt(hypot(d - 0.04, n - f) - 0.09, 0.04, 5);
      carve(max(d, f - 0.12 - n), 0.03, 4);
      if (d < 0.1) {
        const p = q - 0.005;
        add(egg(every(x, 8, 0.148), p > 0 ? p - 0.09 : p + 0.075, n - f + 0.05, 0.078, 0.105, 0.11), 3);
      }
      // Chin: two bosses that carry the lower shells, then the beard hanging in folds.
      melt(egg(ax - 0.3, v + 0.46, n - 0.4, 0.32, 0.2, 0.24), 0.08, 0);
      melt(box(x, v + 0.76, n - 0.22, 0.8, 0.36, 0.16, 0.08), 0.08, 0);
      if (v < -0.45 && dist() < 0.12) swell(0.08 * smooth(-0.45, -0.75, v) * (abs(sin(x * 6.2 + 0.9 * sin(v * 2.6))) - 0.4));
      add(deem1Shell(ax, v, n, 0.52, -0.44, 0.5, 0.62, -0.46, 0.92, 0.2), 6);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Cantoclicks: Steamed Bun ----------------------------------------------------------------------------
// Three square steamer trays stacked up, each held by a clasp in the middle of its sides, and three buns in the top one.

const steamerTray = (x, y, z, a, z0, z1) => {
  const s = min(abs(x), abs(y)), k = s < 0.17 ? 0.045 : 0;
  return min(box(x, y, z - (z0 + z1) / 2, a, a, (z1 - z0) / 2, 0.05), max(box(x, y, z - (z0 + z1) / 2, a + 0.045, a + 0.045, (z1 - z0) / 2, 0.03), s - 0.17, (k ? 0.012 : 0) - abs(s - 0.09)));
};
const STEAMED_BUNS = [[-0.1, 0.27, 2], [-0.28, -0.24, 3], [0.3, -0.12, 4]];

model('b2ef5e85', 'Cantoclicks', 'Steamed Bun', 'body trim bun bunL bunR floor tip', { trim: 'body', bunL: 'bun', bunR: 'bun', floor: 'body', tip: 'bun' }, (x, y, z) => {
  begin();
  add(steamerTray(x, y, z, 0.98, 0.0, 0.4), 0);
  add(steamerTray(x, y, z, 0.88, 0.44, 0.78), 0);
  add(steamerTray(x, y, z, 0.78, 0.82, 1.3), 0);
  add(box(x, y, z - 0.415, 1.015, 1.015, 0.05, 0.02), 1);
  add(box(x, y, z - 0.795, 0.915, 0.915, 0.05, 0.02), 1);
  if (z > 0.85) {
    carve(box(x, y, z - 1.35, 0.65, 0.65, 0.35, 0.04), 0.02, 0);
    if (z < 1.06 && max(abs(x), abs(y)) < 0.66) { paint(-1, 5); swell(0.016 * cos(x * 24)); }
    for (const [a, b, m] of STEAMED_BUNS) {
      const p = x - a, q = y - b, h = z - 1.16, r = hypot(p, q);
      if (r > 0.6) continue;
      const t = clamp((h + 0.05) / 0.35);
      add(smin(egg(p, q, h, 0.33, 0.33, 0.3), limb(p, q, h, 0, 0, 0.2, 0, 0, 0.3, 0.09, 0.03), 0.08) + 0.014 * smooth(0.02, 0.1, r) * t * cos(atan2(q, p) * 7 + r * 8), m);
      if (h > 0.2) paint(r - 0.07, 6);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Cantoclicks: Panda Bun ------------------------------------------------------------------------------
// A steamer tray and its base with one bun in it, and the bun is a panda looking up.

model('a75effc4', 'Cantoclicks', 'Panda Bun', 'body trim head ear patch nose cheek floor', { trim: 'body', ear: 'patch', nose: 'patch', cheek: 'head', floor: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(steamerTray(x, y, z, 0.98, 0.0, 0.4), 0);
  add(steamerTray(x, y, z, 0.86, 0.45, 0.94), 0);
  add(box(x, y, z - 0.425, 1.0, 1.0, 0.045, 0.02), 1);
  if (z > 0.45) {
    carve(box(x, y, z - 1.0, 0.72, 0.72, 0.35, 0.04), 0.02, 0);
    if (z < 0.72 && max(abs(x), abs(y)) < 0.73) { paint(-1, 7); swell(0.016 * cos(x * 24)); }
    // The head lies back; w runs up its face, h comes out of it.
    const Y = y + 0.02, K = z - 1.06, w = Y * 0.78 + K * 0.63, h = K * 0.78 - Y * 0.63;
    add(egg(x, w, h, 0.58, 0.52, 0.5), 2);
    add(egg(ax - 0.42, w - 0.42, h - 0.12, 0.18, 0.165, 0.13), 3);
    if (h > 0.1) {
      if (material() === 2) {
        const p = (ax - 0.23) * 0.8 + (w - 0.02) * 0.6, q = (w - 0.02) * 0.8 - (ax - 0.23) * 0.6;
        paint(disc(p, q, 0.12, 0.175), 4);
        paint(disc(ax - 0.36, w + 0.17, 0.07, 0.05), 6);
      }
      add(egg(x, w + 0.11, h - 0.48, 0.075, 0.055, 0.045), 5);
    }
  }
  return dist();
}, { step: 0.7 });

// --- LAZERCAPS: ESC Wiz ----------------------------------------------------------------------------------
// The wizard's whole head as a tall key: bald flat crown, bristling brows, and a beard that fans out over the front.

model('4a2aeb7b', 'LAZERCAPS', 'ESC Wiz', 'body face brow eye pupil beard', { face: 'body', brow: 'beard', eye: 'face', pupil: 'eye', beard: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const far = egg(x, v, n - 0.1, 1.45, 1.55, 0.85);
  // Robe: a stepped foot with folds up the sides.
  add(wedge(x, y, z, 0.78, 0.1, 0.86, 0.36, 0.1), 0);
  add(box(x, y, z - 0.12, 1.0, 1.0, 0.13, 0.06), 0);
  if (dist() < 0.08 && z > 0.2) swell(0.03 * sin(z * 17 + (abs(x) > abs(y) ? y : x) * 5 * sign(x)));
  if (far > 0.15) return min(dist(), max(far, z - 1.6));
  // Head.
  add(smax(wedge(x, y - 0.04, z, 0.68, 0.1, 1.42, 0.36, 0.08), 0.62 - z, 0.04), 1);
  if (n > -0.2) {
    add(egg(ax - 0.82, v - 0.36, n - 0.08, 0.12, 0.23, 0.15), 1);
    carve(egg(ax - 0.9, v - 0.37, n - 0.17, 0.065, 0.14, 0.08), 0.03, 1);
    if (n > 0.1) {
      // Eyes under a heavy brow.
      carve(egg(ax - 0.29, v - 0.52, n - 0.48, 0.22, 0.15, 0.12), 0.05, 1);
      add(egg(ax - 0.29, v - 0.52, n - 0.37, 0.18, 0.125, 0.09), 3);
      if (material() === 3) paint(disc(ax - 0.28, v - 0.52, 0.058), 4);
      const b = tube(ax, v, n, [0.12, 0.71, 0.42, 0.055, 0.3, 0.79, 0.4, 0.08, 0.54, 0.76, 0.34, 0.045]);
      add(b + (b < 0.04 ? 0.012 * sin(ax * 60 + v * 30) : 0), 2);
      melt(limb(x, v, n, 0, 0.62, 0.36, 0, 0.34, 0.54, 0.07, 0.135), 0.04, 1);
      melt(egg(ax - 0.1, v - 0.33, n - 0.46, 0.07, 0.07, 0.08), 0.03, 1);
      melt(egg(ax - 0.42, v - 0.36, n - 0.34, 0.16, 0.1, 0.1), 0.05, 1);
      // Beard in long strands, the moustache over it.
      const a = atan2(x, 0.42 - v), e = smax(smin(egg(x, v + 0.24, n - 0.3, 0.84, 0.48, 0.38), egg(x, v + 0.62, n - 0.36, 0.38, 0.42, 0.28), 0.1), v - 0.12 - 0.1 * ax, 0.05);
      add(e - (e < 0.07 ? 0.035 * abs(sin(a * 12 + 3 * noise(x * 3, v * 3, 1, 5))) - 0.012 : 0), 5);
      const m = tube(ax, v, n, [0.04, 0.22, 0.68, 0.08, 0.24, 0.17, 0.7, 0.125, 0.5, 0.2, 0.58, 0.105, 0.74, 0.36, 0.42, 0.03]);
      add(m + (m < 0.05 ? 0.014 * sin(v * 70 + ax * 20) : 0), 5);
      // Sleeves meet under the beard, a hand at each corner.
      if (v < -0.5) {
        melt(limb(ax, v, n, 0.98, -0.62, 0.16, 0.5, -1.0, 0.3, 0.13, 0.1), 0.05, 0);
        const h = ax - 0.64;
        add(egg(h, v + 0.9, n - 0.4, 0.14, 0.1, 0.09), 1);
        add(ball(every(h, 3, 0.09), v + 0.97, n - 0.42, 0.05), 1);
      }
    }
  }
  return dist();
}, { step: 0.6 });

// --- LAZERCAPS: Clackling ---------------------------------------------------------------------------
// Something trapped in a tall key: one glass eye on top, both hands hooked into its mouth, drool down the front.

model('2114a17a', 'LAZERCAPS', 'Clackling', 'body eye iris pupil mouth drool hand', { iris: 'eye', mouth: 'body', hand: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.64, 0.14, 0, 1.22), 0);
  if (z > 0.3 && dist() < 0.5) {
    // Glass eye in a low socket.
    const e = hypot(x, y - 0.24);
    melt(hypot(e - 0.37, z - 1.2) - 0.05, 0.08, 0);
    add(egg(x, y - 0.24, z - 1.22, 0.36, 0.36, 0.2), 1);
    if (z > 1.2) { paint(hypot(x, y - 0.22) - 0.26, 2); paint(hypot(x, y - 0.19) - 0.13, 3); }
    // Upper lip with two nostrils, and the mouth pulled wide below it.
    melt(egg(x, y + 0.24, z - 1.16, 0.44, 0.13, 0.13), 0.12, 0);
    carve(ball(ax - 0.07, y + 0.24, z - 1.29, 0.045), 0.02, 4);
    carve(egg(x, y + 0.47, z - 1.22, 0.44, 0.14, 0.26), 0.05, 4);
    if (y > -0.43 && y < -0.3 && ax < 0.4 && z > 0.9) swell(0.014 * sin(x * 40));
    if (y < -0.5) {
      // Drool: a sheet over the lower lip, four uneven drips and one drop on its own.
      const w = 1.18 - z;
      let d = rect(x, w - 0.12, 0.5, 0.2, 0.14);
      d = smin(d, min(line(x, w, -0.4, 0.2, -0.41, 0.34, 0.075), line(x, w, -0.15, 0.2, -0.13, 0.42, 0.11), line(x, w, 0.2, 0.2, 0.22, 0.63, 0.075), line(x, w, 0.42, 0.2, 0.43, 0.36, 0.055)), 0.12);
      raise(max(min(d, disc(x + 0.42, w - 0.62, 0.085, 0.12)), y + 0.56), 0.1, 5, 0.1);
    }
    // Four fingers a side curl over the corner of the mouth; the arm runs back along the flank.
    if (ax > 0.3) {
      const f = min(limb(ax, y, z, 0.66, -0.3, 1.16, 0.46, -0.37, 1.27, 0.058, 0.05), limb(ax, y, z, 0.69, -0.43, 1.12, 0.41, -0.5, 1.26, 0.058, 0.05), limb(ax, y, z, 0.71, -0.56, 1.04, 0.44, -0.62, 1.18, 0.058, 0.05), limb(ax, y, z, 0.72, -0.68, 0.94, 0.52, -0.72, 1.05, 0.055, 0.048));
      add(f, 6);
      melt(egg(ax - 0.75, y + 0.48, z - 1.0, 0.12, 0.2, 0.17), 0.02, 6);
      add(tube(ax, y, z, [0.8, -0.5, 0.92, 0.085, 0.88, -0.32, 0.78, 0.085, 0.87, 0.0, 0.88, 0.085, 0.79, 0.3, 1.02, 0.065]), 6);
    }
  }
  return dist();
}, { step: 0.7, defaults: { pupil: '#141318' } });

// --- ProjectKey: Kitsune ----------------------------------------------------------------------------
// A fox in a gas mask: big ears, slanted eyes drawn out along the muzzle, a filter can on each cheek.

const KITSUNE_EAR = [0.16, 0.62, 0.36, 0.98, 0.62, 1.25, 0.8, 1.04, 0.94, 0.5, 0.5, 0.34];
const KITSUNE_INNER = [0.38, 0.7, 0.48, 0.94, 0.63, 1.1, 0.74, 0.94, 0.81, 0.6, 0.58, 0.5];
const KITSUNE_EYE = [0.86, 0.36, 0.7, 0.42, 0.56, 0.32, 0.4, 0.24, 0.24, 0.14, 0.15, -0.08, 0.12, -0.36, 0.19, -0.34, 0.26, -0.08, 0.38, 0.04, 0.54, 0.06, 0.64, 0.18, 0.76, 0.2];

model('394b9e29', 'ProjectKey', 'Kitsune', 'body face tip inner stripe brow nose tuft can hub pipe', { face: 'body', inner: 'face', stripe: 'face', brow: 'tip', nose: 'brow', tuft: 'tip', hub: 'can', pipe: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.05, 1.05, 0.06, 0.06), v > 0 ? 1 : 0);
  if (n > -0.5) {
    // Ears.
    if (v > 0.2) {
      const e = poly(ax, v, KITSUNE_EAR);
      add(smax(e, abs(n - 0.18) - 0.14, 0.06), 1);
      carve(max(poly(ax, v, KITSUNE_INNER), 0.17 - n), 0.04, 3);
      if (v > 0.98 - 0.25 * (ax - 0.66)) paint(e - 0.02, 2);
    }
    // Skull, cheeks and muzzle.
    melt(egg(x, v - 0.26, n - 0.12, 0.72, 0.52, 0.42), 0.1, 1);
    melt(egg(ax - 0.62, v - 0.0, n - 0.12, 0.38, 0.26, 0.26), 0.08, 1);
    melt(limb(x, v, n, 0, 0.16, 0.34, 0, -0.42, 0.67, 0.32, 0.175), 0.14, 1);
    melt(egg(ax - 0.1, v + 0.56, n - 0.64, 0.13, 0.12, 0.17), 0.04, 1);
    // Fur swept back in waves below the eye.
    melt(tube(ax, v, n, [0.98, 0.24, 0.04, 0.05, 0.8, 0.1, 0.26, 0.07, 0.56, -0.02, 0.4, 0.06, 0.36, -0.16, 0.5, 0.04]), 0.05, 1);
    melt(tube(ax, v, n, [1.02, 0.1, 0.0, 0.05, 0.86, -0.06, 0.2, 0.075, 0.6, -0.16, 0.34, 0.06]), 0.05, 1);
    if (ax > 0.7) paint(hypot(ax - 0.95, v - 0.08) - 0.13, 7);
    if (n > 0.1) {
      sink(poly(ax, v, KITSUNE_EYE), 0.07, 4, 0.04);
      melt(tube(ax, v, n, [0.78, 0.46, 0.3, 0.04, 0.5, 0.38, 0.48, 0.06, 0.26, 0.24, 0.56, 0.05, 0.12, 0.04, 0.62, 0.03]), 0.05, 1);
      add(egg(ax - 0.23, v - 0.42, n - 0.53, 0.085, 0.065, 0.06), 5);
      add(egg(x, v + 0.46, n - 0.83, 0.15, 0.1, 0.09), 6);
    }
  }
  if (v < 0.1 && n > -0.3) {
    // The bar between the cans, with two studs under it.
    add(box(x, v + 0.77, n - 0.4, 0.36, 0.11, 0.18, 0.05), 10);
    add(box(ax - 0.3, v + 0.77, n - 0.44, 0.05, 0.14, 0.2, 0.04), 10);
    add(egg(ax - 0.22, v + 0.98, n - 0.3, 0.1, 0.07, 0.08), 9);
    // Cans, turned outwards, with a stepped lid.
    const p = ax - 0.68, q = v + 0.52, h = n - 0.5, s = p * 0.54 + h * 0.84, r = hypot(p * 0.84 - h * 0.54, q);
    add(smax(r - 0.38, abs(s + 0.2) - 0.22, 0.05) + (abs(s + 0.2) < 0.02 ? 0.03 : 0), 8);
    carve(max(abs(r - 0.235) - 0.055, -0.05 - s), 0.02, 8);
    paint(max(r - 0.17, -0.05 - s), 9);
    carve(max(rect(p * 0.84 - h * 0.54, q, 0.03, 0.09, 0.02), -0.05 - s), 0.02, 0);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- ProjectKey: Space Skull v1 ---------------------------------------------------------------------
// A skull under a clear horned dome, sunk to its cheekbones in a high collar of pipes, vents and ribs.

const SPACESKULL_RIM = [0, 0.98, -0.02, 0.1, 0.62, 0.86, 0.06, 0.12, 0.84, 0.42, 0.12, 0.13, 0.8, -0.06, 0.18, 0.12, 0.88, -0.42, 0.38, 0.15, 0.5, -0.58, 0.54, 0.13, 0.2, -0.68, 0.6, 0.12, 0, -0.66, 0.6, 0.12];
const SPACESKULL_FACE = [-0.3, 0.76, 0.4, 0.7, 0.64, 0.4, 0.62, 0.04, 0.52, -0.16, 0.54, -0.4, 0.36, -0.8, -0.3, -0.9];
const SPACESKULL_SOCKET = [0.09, -0.18, 0.15, -0.02, 0.34, 0.04, 0.47, -0.06, 0.45, -0.24, 0.28, -0.32, 0.12, -0.28];

model('83d71789', 'ProjectKey', 'Space Skull v1', 'body skull horn eye glass', { skull: 'body', glass: 'body', horn: 'glass' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smin(wedge(x, y, z, 0.9, 0.05, 1.05, 0.1, 0.08), smax(cap(x, y, z, 0.88, 0.05, 0, 1.1), max(n - 0.44, v + 0.5), 0.08), 0.06), 0);
  if (dist() < 0.12) {
    // Curved ribs across the lower front, and a wheel with a cross in it on each flank.
    if (y < -0.7 && z < 0.6 && ax < 0.62) swell(0.045 * sin((z + 0.4 * x * x) * 30) * smooth(0.04, 0.1, ax));
    const p = y + 0.06, q = z - 0.34, r = hypot(p, q);
    if (ax > 0.75 && r < 0.33) swell(r > 0.23 ? 0.08 : min(abs(p + q), abs(p - q)) < 0.065 ? 0.03 : -0.08);
  }
  if (n > -0.6) {
    // Collar: a smooth rim, high at the front corners, where the vents are, and low at the temples.
    add(tube(ax, v, n, SPACESKULL_RIM), 0);
    const p = (ax - 0.76) * 0.8 + (v + 0.6) * 0.6, q = (v + 0.6) * 0.8 - (ax - 0.76) * 0.6;
    add(box(p, q, n - 0.36, 0.24, 0.17, 0.24, 0.04) + (n > 0.52 && q > -0.11 && q < 0.11 && abs(every(p, 3, 0.14)) < 0.038 ? 0.09 : 0), 0);
    // One round joint under each vent.
    add(ball(ax - 0.5, v + 0.88, n - 0.34, 0.14), 0);
    carve(ball(ax - 0.5, v + 0.88, n - 0.5, 0.07), 0.02, 0);
    // A short pipe end stands beside each temple.
    const a = ax - 0.93, b = v - 0.2, h = n - 0.02, t = a * 0.6 + h * 0.8, c = hypot(a * 0.8 - h * 0.6, b);
    add(smax(abs(c - 0.17) - 0.055, abs(t) - 0.15, 0.03), 0);
  }
  if (n > -0.2) {
    // Dome, with the skull showing through it.
    const d = smax(egg(x, v - 0.13, n - 0.06, 0.82, 0.9, 0.74), -n - 0.1, 0.1);
    add(d, 4);
    if (n > 0.1 && d < 0.2) {
      paint(poly(ax, v, SPACESKULL_FACE), 1);
      melt(limb(ax, v, n, 0.1, 0.02, 0.68, 0.44, 0.04, 0.56, 0.05, 0.06), 0.08, 1);
      melt(egg(ax - 0.42, v + 0.4, n - 0.44, 0.13, 0.1, 0.12), 0.08, 1);
      carve(max(poly(ax, v, SPACESKULL_SOCKET) - 0.02, 0.44 - n), 0.03, 3);
      carve(max(poly(ax, v, [0.012, -0.28, 0.05, -0.28, 0.1, -0.44, 0.03, -0.46]), 0.4 - n), 0.02, 3);
      carve(max(rect(ax - 0.17, v + 0.6, 0.05, 0.06, 0.02), 0.44 - n), 0.02, 3);
    }
    // Horns out of the top corners, bent outwards and up.
    add(tube(ax, v, n, [0.46, 0.56, 0.46, 0.17, 0.62, 0.72, 0.62, 0.13, 0.78, 0.8, 0.76, 0.1, 0.88, 0.94, 0.84, 0.065, 0.86, 1.1, 0.9, 0.02]), 2);
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { eye: '#1b181e' } });

// --- Wheat Keys: Arbor ------------------------------------------------------------------------------
// A tree in relief on a low key: two round clumps of leaves over a stout forked trunk with spread roots.

const ARBOR_TRUNK = [-0.02, -0.2, 0.97, 0.15, -0.04, -0.38, 0.97, 0.13, -0.04, -0.56, 0.97, 0.15], ARBOR_FORK = [-0.05, -0.2, 0.98, 0.11, -0.24, 0.0, 0.98, 0.09, -0.34, 0.14, 0.98, 0.08], ARBOR_ARM = [0.03, -0.2, 0.98, 0.11, 0.2, -0.02, 0.98, 0.09, 0.32, 0.1, 0.98, 0.08];

model('38fc2a62', 'Wheat Keys', 'Arbor', 'body leaf bark', { bark: 'leaf' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.79, 0.08, 0.02, 0.95), 0);
  if (z > 0.75 && dist() < 0.4) {
    const t = min(tube(x, y, z, ARBOR_TRUNK), tube(x, y, z, ARBOR_FORK), tube(x, y, z, ARBOR_ARM), limb(x, y, z, -0.02, -0.15, 0.98, -0.01, 0.1, 0.98, 0.055), limb(x, y, z, -0.06, -0.52, 0.94, -0.3, -0.7, 0.92, 0.13, 0.08), limb(x, y, z, 0.0, -0.52, 0.94, 0.19, -0.7, 0.92, 0.13, 0.08));
    add(t, 2);
    if (t < 0.04) swell(0.016 * sin((x + 0.3 * y * x) * 44 + 3 * noise(x * 4, y * 4, 1, 4)));
    let d = min(egg(x + 0.27, y - 0.36, z - 0.94, 0.44, 0.4, 0.28), egg(x - 0.35, y - 0.24, z - 0.94, 0.41, 0.35, 0.25), egg(x - 0.04, y - 0.44, z - 0.94, 0.36, 0.32, 0.28));
    // Two gaps between the leaves and the fork.
    d = smax(d, 0.075 - min(hypot(x + 0.13, y - 0.02), hypot(x - 0.1, y + 0.0)), 0.04);
    if (d < 0.12) d -= 0.085 * noise(x * 9.5, y * 9.5, z * 9.5, 5) - 0.035;
    add(d, 1);
  }
  return dist();
}, { step: 0.6 });

// --- Wheat Keys: Resin Lord -------------------------------------------------------------------------
// A stump with three deep eyes: a cracked slab of bark in front, a second one behind it, both split into points on top.

const RESINLORD_FRONT = [-0.86, 0.5, -0.8, 0.82, -0.66, 0.98, -0.5, 0.82, -0.42, 0.96, -0.24, 1.12, -0.04, 0.9, 0.06, 1.0, 0.22, 1.1, 0.4, 0.84, 0.48, 0.88, 0.62, 0.92, 0.76, 0.6, 0.88, 0.42, 0.86, 0.12, 0.74, -0.08, 0.82, -0.28, 0.7, -0.5, 0.78, -0.74, 0.72, -0.98, 0.44, -1.12, -0.1, -1.18, -0.6, -1.12, -0.86, -0.94, -0.92, -0.4, -0.88, 0.1, -0.96, 0.26];
const RESINLORD_BACK = [-1.0, 0.5, -0.9, 0.92, -0.72, 1.16, -0.52, 0.98, -0.2, 1.26, 0.1, 1.02, 0.34, 1.2, 0.56, 0.98, 0.76, 1.14, 1.0, 0.72, 1.04, -1.3, -1.02, -1.3];
const RESINLORD_CRACKS = [[-0.04, 0.95, 0.08, 0.7, 0.0, 0.58, 0.14, 0.44, 0.24, 0.36], [-0.86, -0.04, -0.62, 0.14, -0.44, 0.2, -0.32, 0.42], [0.28, 0.06, 0.1, 0.0, -0.08, -0.12, -0.08, -0.32], [0.86, 0.3, 0.68, 0.1, 0.74, -0.14], [-0.74, -0.54, -0.68, -0.72, -0.42, -0.8, -0.22, -0.89, 0.1, -0.87, 0.4, -0.7]];
const RESINLORD_JAW = [-0.76, -0.56, -0.66, -0.74, -0.42, -0.82, -0.22, -0.91, 0.1, -0.89, 0.44, -0.64, 0.56, -0.9, 0.7, -1.4, -0.92, -1.4, -0.92, -0.7];
const RESINLORD_EYES = [[-0.32, 0.6], [0.42, 0.22], [-0.08, -0.5]];
const resinlordCrack = (x, v) => { let d = 9; for (const p of RESINLORD_CRACKS) for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], 0.034)); return d; };

model('e6ad83b0', 'Wheat Keys', 'Resin Lord', 'body core eye back', { core: 'body', back: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // What fills the gap between the slabs shows on the lower half of the right side.
  add(box(x, v + 0.4, n + 0.25, 0.78, 0.98, 0.5, 0.06), 3);
  add(smax(poly(x, v, [0.4, 0.05, 0.84, 0.12, 0.92, -0.3, 0.9, -1.3, 0.4, -1.3]), abs(n + 0.14) - 0.3, 0.05), 1);
  add(smax(poly(x, v, RESINLORD_BACK), abs(n + 0.64) - 0.16, 0.06), 3);
  const f = poly(x, v, RESINLORD_FRONT);
  add(smax(f, abs(n - 0.18) - 0.23 + 0.06 * x * x, 0.07), 0);
  // Lower jaw: a fold of bark that stands forward and ends in a point.
  if (n > 0) raise(max(poly(x, v, RESINLORD_JAW), f), 0.08, 0, 0.04);
  if (dist() < 0.06) {
    // Grain running down the bark, broken up so that it never lines up.
    if (material() !== 1) swell(0.04 * smooth(0.35, 0.75, noise(x * 13 + 2 * noise(x * 2, v * 2, 1, 3), v * 2.6, n * 9, 8)) - 0.03);
    if (n > 0.2) sink(resinlordCrack(x, v), 0.13, 0, 0.03);
  }
  if (n > 0) for (const [a, b] of RESINLORD_EYES) {
    const r = hypot(x - a, v - b);
    if (r > 0.45) continue;
    carve(max(r - 0.2 - 0.25 * max(0, n - 0.26), 0.08 - n), 0.05, 0);
    add(egg(x - a, v - b, n - 0.1, 0.165, 0.165, 0.14), 2);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Artzeikaps: Smunkey ----------------------------------------------------------------------------
// A square monkey with a hood of hair, a mask round the eyes, a nose like an egg and its tail rolled up in front.

model('c593c0c5', 'Artzeikaps', 'Smunkey', 'body mask eye pupil muzzle ear tail line', { muzzle: 'mask', ear: 'mask', pupil: 'eye', tail: 'body', line: 'tail' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.24, 1.12, 0.22, 0.2), 0);
  if (n > -0.3) {
    // Ears on the top corners.
    add(egg(ax - 0.86, v - 0.7, n - 0.06, 0.2, 0.25, 0.16), 0);
    if (n > 0) { carve(egg(ax - 0.87, v - 0.7, n - 0.24, 0.13, 0.17, 0.09), 0.03, 5); }
    // Cheeks and shoulders in folds.
    melt(egg(ax - 0.62, v + 0.12, n - 0.18, 0.36, 0.21, 0.24), 0.06, 0);
    melt(egg(x, v + 0.62, n - 0.02, 0.92, 0.42, 0.36), 0.05, 0);
    melt(egg(x, v - 0.3, n - 0.2, 0.8, 0.34, 0.24), 0.06, 0);
    if (n > 0.1) paint(disc(ax - 0.44, v - 0.27 - 0.14 * (ax - 0.4), 0.46, 0.28), 1);
    // Hood with a thick hem over the eyes.
    add(egg(x, v - 0.82, n - 0.06, 0.82, 0.32, 0.46), 0);
    melt(tube(ax, v, n, [0, 0.6, 0.48, 0.065, 0.44, 0.6, 0.44, 0.065, 0.8, 0.44, 0.24, 0.055, 0.94, 0.24, 0.1, 0.04]), 0.04, 0);
  }
  if (n > 0) {
    // Almond eyes, the outer corner higher.
    const p = (ax - 0.56) * 0.96 + (v - 0.28) * 0.28, q = (v - 0.28) * 0.96 - (ax - 0.56) * 0.28;
    add(egg(p, q, n - 0.38, 0.2, 0.125 - 0.1 * p, 0.12), 2);
    paint(max(hypot(ax - 0.54, v - 0.28) - 0.06, 0.4 - n), 3);
    // Muzzle: narrow between the eyes, heavy at the bottom.
    add(tube(x, v, n, [0, 0.4, 0.42, 0.18, 0, 0.16, 0.56, 0.27, 0, -0.1, 0.52, 0.41]), 4);
    carve(egg(ax - 0.12, v + 0.06 - 0.5 * (ax - 0.12), n - 0.92, 0.06, 0.085, 0.12), 0.02, 4);
    carve(max(abs(v + 0.36 - 0.9 * x * x) - 0.022, ax - 0.24, 0.5 - n), 0.02, 4);
    // Tail: rolled up at the left, its end run round the foot of the key.
    if (v < -0.2) {
      add(egg(x + 0.5, v + 0.7, n - 0.26, 0.46, 0.36, 0.16), 6);
      const u = x + 0.5, w = (v + 0.7) * 1.25;
      add(coil(u, w, n - 0.4 + 0.45 * (u * u + w * w), 0.38, 2, 0.06, 0.6), 7);
      add(tube(x, v, n, [-0.4, -1.04, 0.2, 0.06, 0.2, -1.03, 0.24, 0.055, 0.66, -0.98, 0.22, 0.05, 0.86, -0.78, 0.18, 0.045, 0.88, -0.5, 0.16, 0.03]), 7);
    }
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#17151a' } });

// --- Artzeikaps: Chomper ----------------------------------------------------------------------------
// A squat little beast that is mostly mouth: eyes on the corners of its head, tiny claws, a fat tail wound round its feet.

const CHOMPER_JAW = [-0.3, 0.22, 0.26, 0.36, 0.5, 0.34, 0.76, 0.4, 0.88, 0.62, 1.1, 0.72, 1.1, -0.06, 0.74, -0.24, -0.3, -0.3];

model('4dc4786c', 'Artzeikaps', 'Chomper', 'body jaw eye pupil glint crest claw tooth tail', { jaw: 'body', crest: 'jaw', claw: 'jaw', tooth: 'claw', tail: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.24, 1.0, -0.06, 0.2), 0);
  // Tail: a fat roll all round the foot.
  add(box(x, y + 0.02, z - 0.34, 1.04, 1.04, 0.35, 0.33), 8);
  melt(limb(ax, v, n, 0, -0.62, 0.22, 0.66, -0.6, 0.18, 0.37, 0.35), 0.08, 8);
  if (v > -0.6) {
    // Head: broad and flat, with a bump under each eye.
    add(box(x, v - 0.36, n - 0.08, 0.92, 0.6, 0.48, 0.34), 0);
    melt(egg(ax - 0.58, v - 0.66, n - 0.3, 0.33, 0.32, 0.3), 0.08, 0);
    if (n > 0) {
      melt(egg(x, v - 0.02, n - 0.42, 0.7, 0.28, 0.24), 0.12, 0);
      raise(smax(poly(ax, v, CHOMPER_JAW), -n, 0.02), 0.075, 1, 0.07);
      add(egg(ax - 0.6, v - 0.68, n - 0.42, 0.245, 0.265, 0.2), 2);
      paint(max(hypot(ax - 0.58, v - 0.66) - 0.18, 0.4 - n), 3);
      paint(max(hypot(x - (x > 0 ? 0.52 : -0.62), v - 0.75) - 0.06, 0.4 - n), 4);
      add(max(poly(x, v, [-0.04, 0.16, 0.08, 0.42, 0.2, 0.2]), abs(n - 0.66) - 0.1), 7);
    }
    // Crest of three soft scales.
    add(egg(x, v - 0.92, n - 0.3, 0.11, 0.17, 0.24), 5);
    add(egg(ax - 0.13, v - 0.94, n - 0.22, 0.1, 0.13, 0.2), 5);
    // Arms, with three claws each.
    add(tube(ax, v, n, [0.98, -0.14, 0.18, 0.16, 0.86, -0.24, 0.42, 0.15, 0.68, -0.14, 0.62, 0.13]), 0);
    if (n > 0.3) add(min(limb(ax, v, n, 0.64, -0.1, 0.7, 0.5, -0.12, 0.76, 0.07, 0.035), limb(ax, v, n, 0.64, -0.04, 0.7, 0.52, 0.06, 0.76, 0.07, 0.035), limb(ax, v, n, 0.68, 0.02, 0.7, 0.62, 0.17, 0.74, 0.07, 0.035)), 6);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#f4f2ee', pupil: '#17151a', glint: '#fbfaf6' } });

// --- BKM Caps: Bait - Collab w/ Slimescholar --------------------------------------------------------
// A face, one eye squinting and one popping, looking out of the open mouth of a warty frog.

const BAIT_LIP = [0.02, 0.81, 0.36, 0.085, -0.33, 0.63, 0.38, 0.085, -0.57, 0.2, 0.4, 0.08, -0.73, -0.31, 0.42, 0.08, -0.73, -0.56, 0.42, 0.085, -0.4, -0.71, 0.46, 0.08, 0, -0.83, 0.48, 0.085, 0.43, -0.78, 0.46, 0.085, 0.78, -0.54, 0.42, 0.085, 0.85, -0.18, 0.4, 0.08, 0.78, 0.14, 0.38, 0.085, 0.47, 0.54, 0.38, 0.085, 0.02, 0.81, 0.36, 0.085];
const BAIT_MOUTH = [0.02, 0.81, -0.33, 0.63, -0.57, 0.2, -0.73, -0.31, -0.73, -0.56, -0.4, -0.71, 0, -0.83, 0.43, -0.78, 0.78, -0.54, 0.85, -0.18, 0.78, 0.14, 0.47, 0.54];

model('d00ce5b9', 'BKM Caps', 'Bait - Collab w/ Slimescholar', 'body lip face bulb dot squint ball iris pupil tooth gap', { lip: 'body', face: 'body', bulb: 'body', dot: 'bulb', squint: 'face', ball: 'tooth', iris: 'squint' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.1, 0.24, 0.16), 0);
  // Warts, thickest round the foot.
  if (dist() < 0.1 && (v < -0.5 || (ax > 0.75 && v < 0.35))) {
    const a = (ax > 0.8 && n < 0.1 ? x * 0 + n : x) * 4.4 + 0.4 * sin(v * 9), b = v * 4.4, i = floor(a), j = floor(b);
    swell(0.06 * smooth(0.6, 0.05, hypot(a - i - 0.5 + 0.3 * (noise(i, j, 1, 3) - 0.5), b - j - 0.5 + 0.3 * (noise(i, j, 5, 3) - 0.5))) * smooth(0.1, 0.9, noise(i * 3, j * 3, 2, 5) + 0.4));
  }
  if (n > -0.4 && v > 0.3) {
    melt(egg(ax - 0.66, v - 0.78, n - 0.1, 0.32, 0.32, 0.26), 0.08, 0);
    add(ball(ax - 0.71, v - 0.83, n - 0.22, 0.29), 3);
    paint(max(hypot(ax - 0.66, v - 0.76) - 0.09, 0.3 - n), 4);
  }
  if (n > 0) {
    const m = poly(x, v, BAIT_MOUTH);
    melt(smax(m - 0.1, abs(n - 0.2) - 0.16, 0.1), 0.08, 0);
    carve(max(m, 0.16 - n), 0.03, 10);
    if (m < 0.1) {
      // The face inside.
      add(egg(x - 0.02, v + 0.06, n - 0.18, 0.78, 0.82, 0.27), 2);
      melt(tube(x, v, n, [-0.56, 0.2, 0.32, 0.06, -0.3, 0.2, 0.44, 0.07, -0.08, 0.11, 0.47, 0.05]), 0.08, 2);
      melt(tube(x, v, n, [0.1, 0.18, 0.46, 0.04, 0.26, 0.34, 0.44, 0.05, 0.54, 0.31, 0.34, 0.05]), 0.08, 2);
      melt(tube(x, v, n, [0.01, 0.1, 0.46, 0.06, 0.02, -0.18, 0.56, 0.095]), 0.05, 2);
      melt(egg(abs(x - 0.02) - 0.09, v + 0.2, n - 0.5, 0.065, 0.06, 0.07), 0.03, 2);
      add(egg(x + 0.29, v + 0.01 + 0.1 * (x + 0.29), n - 0.4, 0.17, 0.07, 0.06), 5);
      paint(max(hypot(x + 0.27, v + 0.01) - 0.04, 0.4 - n), 8);
      melt(tube(x, v, n, [-0.48, -0.1, 0.32, 0.045, -0.28, -0.14, 0.42, 0.055, -0.1, -0.1, 0.45, 0.04]), 0.04, 2);
      melt(hypot(hypot(x - 0.35, v - 0.06) - 0.22, n - 0.4) - 0.045, 0.04, 2);
      add(ball(x - 0.35, v - 0.06, n - 0.4, 0.215), 6);
      paint(max(hypot(x - 0.33, v - 0.05) - 0.11, 0.4 - n), 7);
      paint(max(hypot(x - 0.33, v - 0.05) - 0.05, 0.4 - n), 8);
      // Bared upper teeth, like a string of beads.
      const w = v + 0.47 + 0.8 * x * x;
      carve(max(disc(x - 0.02, w + 0.05, 0.31, 0.085), 0.34 - n), 0.02, 10);
      add(ball(every(x - 0.02, 6, 0.1), w, n - 0.43 + 0.4 * x * x, 0.062), 9);
      melt(tube(ax, v, n, [0, -0.6, 0.42, 0.04, 0.24, -0.63, 0.36, 0.035]), 0.05, 2);
    }
    // Lips, with a knot where the corner folds over.
    add(tube(x, v, n, BAIT_LIP), 1);
    melt(ball(x - 0.76, v - 0.16, n - 0.4, 0.12), 0.03, 1);
    melt(limb(x, v, n, 0.76, 0.16, 0.4, 0.92, 0.24, 0.3, 0.075, 0.05), 0.03, 1);
    melt(tube(x, v, n, [-0.7, -0.52, 0.42, 0.1, -0.84, -0.38, 0.34, 0.07, -0.88, -0.18, 0.26, 0.05]), 0.03, 1);
  }
  return max(dist(), -z);
}, { name: 'Bait: Collab w/ Slimescholar', step: 0.55, defaults: { gap: '#241c22', pupil: '#1f1a1e' } });

// --- BKM Caps: Pleuro -------------------------------------------------------------------------------
// The smooth blunt head of a newt: a long mouth right round the snout, two pinprick nostrils and beads for eyes on the sides.

model('9aac6aec', 'BKM Caps', 'Pleuro', 'body eye mouth nostril', { nostril: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.9, 0.12, 0, 1.06), n - 0.5, 0.3), 0);
  // The head swells out of the key, round in front and overhanging the foot.
  const w = z - 0.62 + 0.1 * x * x, u = ((ax / 1.0) ** 2.4 + (abs(min(y - 0.1, 0)) / 1.31) ** 2.4) ** (1 / 2.4);
  melt(smax((u - 1) * 0.95, smax(egg(x, y - 0.25, z - 0.42, 1.5, 1.62, 0.7), y - 0.7, 0.2), 0.3), 0.12, 0);
  if (dist() < 0.4) {
    melt(smax(tube(ax, y, z, [0, -1.02, 0.44, 0.15, 0.42, -0.94, 0.42, 0.15, 0.74, -0.64, 0.4, 0.13, 0.86, -0.36, 0.4, 0.08]), y + 0.2, 0.1), 0.12, 0);
    // Mouth, cut deep and running well back along the cheeks.
    carve(max(abs(w) - 0.026, y + 0.36, -dist() - 0.1), 0.035, 2);
    if (n > 0) sink(hypot(ax - 0.25, v - 0.04) - 0.045, 0.07, 3, 0.04);
    // Wrinkles scratched into the back of the neck.
    if (z > 0.8 && y > 0.05) for (let i = -2; i < 3; i++) sink(max(abs(x - i * 0.17 - 0.025 * sin(y * 16 + i * 2)) - 0.017, abs(y - 0.5 - 0.05 * sin(i * 5)) - 0.27 - 0.06 * sin(i * 7), 0.03 - abs(abs(y - 0.48 - 0.05 * sin(i * 3)) - 0.13)), 0.05, 0, 0.03);
    add(ball(ax - 0.83, y - 0.04, z - 0.88, 0.175), 1);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- T-Art Universe: Bull 1.5 -----------------------------------------------------------------------
// A bull with a glass visor for a forehead: ball-jointed horns, a wide snout with a ring in it, feet at the corners.

const BULL_GLASS = [-0.3, 0.74, 0.7, 0.76, 0.86, 0.66, 0.9, 0.34, 0.84, 0.02, 0.72, -0.06, 0.34, -0.08, 0.2, 0.02, -0.3, 0.02];

model('f9730532', 'T-Art Universe', 'Bull 1.5', 'body frame visor horn ring stud foot plate nostril', { frame: 'body', horn: 'body', stud: 'ring', foot: 'stud', plate: 'stud' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smax(cap(x, y, z, 0.92, 0.08, 0, 1.4), n - 0.2, 0.1), v - 0.88, 0.1), v > -0.1 ? 1 : 0);
  if (dist() > 0.75) return dist() - 0.45;
  if (n > -0.6 && v > -0.3) {
    // Frame, a vent on top, a plate on each flank.
    add(box(x, v - 0.34, n - 0.14, 0.95, 0.5, 0.24, 0.1), 1);
    add(smax(poly(ax, v, [-0.3, 0.98, 0.42, 0.98, 0.54, 0.8, -0.3, 0.8]), abs(n - 0.16) - 0.2, 0.04), 1);
    add(box(ax - 1.0, v - 0.26, n - 0.08, 0.06, 0.25, 0.16, 0.04), 7);
    if (n > 0) {
      const g = poly(ax, v, BULL_GLASS);
      carve(smax(g - 0.02, 0.28 - n, 0.03), 0.02, 1);
      add(smax(g, egg(x, v - 0.32, n + 0.1, 1.5, 1.0, 0.56), 0.05), 2);
    }
    // Horns: a ball in each corner and a short hook standing on it.
    add(ball(ax - 0.84, v - 0.86, n - 0.1, 0.23), 3);
    melt(tube(ax, v, n, [0.9, 0.96, 0.2, 0.13, 0.9, 1.12, 0.26, 0.075, 0.84, 1.24, 0.28, 0.02]), 0.04, 3);
    carve(hypot(hypot(ax - 0.84, v - 0.82) - 0.15, n - 0.33) - 0.02, 0.03, 3);
  }
  if (v < 0.25) {
    // Feet, cheeks and the great soft snout.
    add(egg(ax - 0.72, v + 0.99, n - 0.22, 0.24, 0.13, 0.24), 6);
    melt(egg(ax - 0.62, v + 0.46, n - 0.2, 0.36, 0.42, 0.28), 0.06, 0);
    melt(egg(x, v + 0.5, n - 0.3, 0.62, 0.42, 0.38), 0.08, 0);
    melt(egg(x, v + 0.86, n - 0.28, 0.58, 0.18, 0.28), 0.04, 0);
    if (n > 0.1) {
      // Brows that sweep up and out from the bridge of the nose.
      melt(tube(ax, v, n, [0.0, -0.13, 0.6, 0.1, 0.3, -0.13, 0.56, 0.1, 0.62, -0.18, 0.4, 0.1, 0.84, -0.1, 0.24, 0.05]), 0.07, 0);
      melt(limb(x, v, n, 0, -0.18, 0.6, 0, -0.5, 0.7, 0.13, 0.14), 0.06, 0);
      // Nostrils: deep slanted hollows in a thick curl.
      const p = (ax - 0.36) * 0.94 - (v + 0.46) * 0.34, q = (v + 0.46) * 0.94 + (ax - 0.36) * 0.34, h = disc(p, q, 0.115, 0.16);
      melt(hypot(h - 0.07, n - 0.58) - 0.085, 0.05, 0);
      carve(max(h, 0.42 - n), 0.04, 8);
      melt(tube(ax, v, n, [0, -0.8, 0.56, 0.05, 0.3, -0.84, 0.5, 0.05, 0.6, -0.68, 0.38, 0.05, 0.72, -0.5, 0.3, 0.03]), 0.04, 0);
      carve(max(abs(v + 0.9 - 0.5 * x * x) - 0.02, ax - 0.5, 0.4 - n), 0.03, 0);
      add(egg(ax - 0.8, v + 0.42, n - 0.36, 0.09, 0.075, 0.09), 5);
      add(tube(ax, v, n, [0, -0.76, 0.78, 0.085, 0.18, -0.71, 0.76, 0.085, 0.31, -0.58, 0.68, 0.075, 0.33, -0.46, 0.56, 0.05]), 4);
    }
  }
  return max(dist(), -z);
}, { step: 0.55, defaults: { visor: '#40a0a0', ring: '#e8b43c', nostril: '#1c1a20' } });

// --- T-Art Universe: Bunniez ----------------------------------------------------------------------
// A buck-toothed rabbit behind goggles as wide as the key, ears flopping forward over the strap.

const BUNNIEZ_EAR = [0.42, 0.6, 0.4, 0.8, 0.5, 1.06, 0.62, 1.19, 0.74, 1.13, 0.92, 0.92, 0.98, 0.76, 0.86, 0.7, 0.78, 0.6];
const BUNNIEZ_GLASS = [-0.5, 0.5, 0.5, 0.52, 0.84, 0.48, 0.88, 0.2, 0.82, -0.12, 0.5, -0.17, 0.2, -0.15, 0.15, -0.04, -0.15, 0.0];
const BUNNIEZ_NOSE = [-0.3, -0.25, 0.12, -0.25, 0.24, -0.32, 0.22, -0.42, 0.1, -0.56, -0.3, -0.58];

model('d8e30d96', 'T-Art Universe', 'Bunniez', 'body shell ear badge visor muzzle nose tooth paw pin fist hollow', { muzzle: 'body', badge: 'shell', pin: 'badge', fist: 'pin', paw: 'pin', hollow: 'ear' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.22, 0.06, 0.2), v > -0.16 ? 1 : 0);
  if (dist() > 0.8) return dist() - 0.5;
  // Goggles: a bowed frame with a pad on either end and a plate on the strap.
  add(smax(rect(x, v - 0.25, 0.98, 0.45, 0.18), max(n - 0.44 + 0.2 * ax * ax, -0.4 - n), 0.1), 1);
  add(box(ax - 0.98, v - 0.18, n - 0.08, 0.1, 0.34, 0.26, 0.08), 1);
  if (v > 0.4) {
    add(smax(poly(ax, v, [-0.4, 0.86, 0.24, 0.86, 0.3, 0.56, -0.4, 0.56]) - 0.01, abs(n - 0.24) - 0.24, 0.07), 3);
    // Ears: folded over at the outside, hollow in front.
    const e = poly(ax, v, BUNNIEZ_EAR) - 0.02;
    add(smax(e, abs(n - 0.1) - 0.15, 0.14), 2);
    melt(limb(ax, v, n, 0.55, 1.05, 0.2, 0.9, 0.84, 0.26, 0.09, 0.1), 0.08, 2);
    carve(egg(ax - 0.66, v - 0.83, n - 0.34, 0.16, 0.18, 0.15), 0.05, 11);
    add(egg(ax - 0.84, v - 0.62, n - 0.28, 0.13, 0.09, 0.12), 9);
  }
  if (n > 0 && v > -0.3) {
    const g = poly(ax, v, BUNNIEZ_GLASS);
    carve(smax(g - 0.035, 0.26 - n, 0.03), 0.02, 1);
    add(smax(g, n - 0.58 + 0.24 * ax * ax + 0.12 * (v - 0.2) * (v - 0.2), 0.07), 4);
  }
  if (v < 0.1) {
    // The grin: wide cheeks, a soft muzzle, a chin of ragged fur.
    add(egg(x, v + 0.5, n - 0.06, 0.9, 0.44, 0.44), 0);
    melt(egg(ax - 0.52, v + 0.36, n - 0.3, 0.44, 0.27, 0.31), 0.06, 0);
    melt(egg(x, v + 0.74, n - 0.26, 0.5, 0.23, 0.34), 0.08, 0);
    if (dist() < 0.05 && v < -0.62) swell(0.022 * sin(x * 26 + 4 * sin(v * 9)) * smooth(-0.62, -0.8, v));
    if (n > 0.2) {
      melt(egg(ax - 0.19, v + 0.46, n - 0.46, 0.27, 0.18, 0.25), 0.05, 5);
      carve(tube(ax, v, n, [0.02, -0.63, 0.74, 0.03, 0.26, -0.66, 0.66, 0.04, 0.5, -0.56, 0.6, 0.04, 0.68, -0.36, 0.52, 0.03]), 0.05, 0);
      add(smax(poly(ax, v, BUNNIEZ_NOSE) - 0.01, abs(n - 0.68 + 0.6 * ax * ax) - 0.13, 0.1), 6);
      add(box(ax - 0.075, v + 0.72, n - 0.6, 0.07, 0.1, 0.07, 0.03), 7);
    }
    // Fists on the cheeks, big feet at the bottom corners.
    add(egg(ax - 0.93, v + 0.42, n - 0.24, 0.11, 0.1, 0.12), 10);
    const p = ax - 0.74, q = v + 0.74;
    add(egg(p * 0.8 + q * 0.6, q * 0.8 - p * 0.6, n - 0.2, 0.36, 0.19, 0.28), 8);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { tooth: '#f4f0ea', visor: '#1c1a22' } });

// --- 8o8keys: peepo -------------------------------------------------------------------------------
// A sad frog filling the key: heavy lids over big wet eyes, long flat lips, two little arms.

const PEEPO_LIP = [0, -0.1, 0.5, 0.17, 0.42, -0.12, 0.46, 0.165, 0.68, -0.23, 0.36, 0.14];

model('393ba763', '8o8keys', 'peepo', 'body eye pupil lip arm lid', { lip: 'body', arm: 'body', lid: 'body', eye: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.3, 1.22, 0.12, 0.3), 0);
  if (dist() > 0.8) return dist() - 0.5;
  // Two domes of forehead with a crease between them, and a round belly.
  melt(egg(ax - 0.33, v - 0.68, n - 0.02, 0.56, 0.5, 0.44), 0.08, 0);
  melt(egg(x, v + 0.45, n - 0.02, 0.86, 0.62, 0.42), 0.16, 0);
  if (n > 0.05) {
    carve(limb(x, v, n, 0, 1.2, 0.34, 0, 0.6, 0.55, 0.03), 0.1, 0);
    // Eyes, the lid across the top of each, the bag below it.
    add(egg(ax - 0.36, v - 0.42, n - 0.26, 0.34, 0.27, 0.26), 1);
    add(egg(ax - 0.33, v - 0.42, n - 0.36, 0.215, 0.215, 0.2), 2);
    melt(tube(ax, v, n, [0.06, 0.62, 0.46, 0.09, 0.34, 0.72, 0.49, 0.12, 0.68, 0.64, 0.38, 0.11, 0.88, 0.5, 0.22, 0.07]), 0.03, 5);
    melt(tube(ax, v, n, [0.03, 0.4, 0.46, 0.06, 0.2, 0.22, 0.48, 0.06, 0.44, 0.16, 0.44, 0.06, 0.68, 0.26, 0.34, 0.05, 0.8, 0.42, 0.26, 0.04]), 0.03, 5);
    add(tube(ax, v, n, PEEPO_LIP), 3);
    if (material() === 3 && dist() < 0.05) swell(-0.035 * smooth(0.045, 0, abs(v + 0.1 + 0.02 * ax + 0.2 * max(0, ax - 0.3))) * smooth(0.72, 0.6, ax));
  }
  // Arms hang down the sides and turn in at the hands.
  melt(tube(ax, v, n, [0.84, -0.12, 0.08, 0.13, 0.86, -0.5, 0.26, 0.135, 0.64, -0.8, 0.38, 0.145]), 0.03, 4);
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#f2f0ea' } });

// --- 8o8keys: peepoLove ---------------------------------------------------------------------------
// The same frog, happier: wide round eyes, a lopsided smile, and a heart hugged to one cheek.

const PEEPOLOVE_LIP = [0.0, -0.5, 0.52, 0.14, 0.34, -0.45, 0.54, 0.15, 0.6, -0.32, 0.46, 0.15, 0.74, -0.19, 0.36, 0.14];

model('61a38b1b', '8o8keys', 'peepoLove', 'body eye pupil lip heart arm lid', { lip: 'body', arm: 'body', lid: 'body', heart: 'lip', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.26, 1.24, 0.14, 0.28), 0);
  if (dist() > 0.8) return dist() - 0.5;
  melt(egg(ax - 0.24, v - 0.66, n - 0.02, 0.66, 0.54, 0.4), 0.14, 0);
  melt(egg(x, v + 0.4, n - 0.02, 0.9, 0.7, 0.42), 0.16, 0);
  if (n > 0.05) {
    carve(limb(x, v, n, 0, 1.2, 0.36, 0, 0.66, 0.5, 0.01), 0.1, 0);
    add(egg(ax - 0.42, v - 0.3, n - 0.26, 0.38, 0.33, 0.28), 1);
    add(egg(ax - 0.4, v - 0.29, n - 0.4, 0.215, 0.225, 0.18), 2);
    // Lids: a straight heavy one above, a thin round one below.
    melt(tube(ax, v, n, [0.03, 0.48, 0.48, 0.08, 0.34, 0.63, 0.46, 0.1, 0.66, 0.57, 0.38, 0.09, 0.86, 0.38, 0.24, 0.06]), 0.03, 6);
    melt(tube(ax, v, n, [0.03, 0.24, 0.48, 0.055, 0.17, 0.02, 0.48, 0.05, 0.42, -0.07, 0.46, 0.05, 0.7, 0.03, 0.36, 0.045, 0.85, 0.28, 0.22, 0.04]), 0.03, 6);
    add(tube(x, v, n, PEEPOLOVE_LIP), 3);
    if (material() === 3 && dist() < 0.05) swell(-0.035 * smooth(0.045, 0, abs(v + 0.49 - 0.42 * x * x - 0.04 * x)) * smooth(0.76, 0.66, x));
  }
  // Heart, tilted a little, with a hand coming round either side of it.
  const p = ((x + 0.5) * 0.98 - (v + 0.47) * 0.16) * 0.9, q = ((v + 0.47) * 0.98 + (x + 0.5) * 0.16) * 0.9, ap = abs(p);
  const h = smin(hypot(ap - 0.22, q - 0.17) - 0.25, poly(ap, q, [-0.2, 0.2, 0.2, 0.3, 0.42, 0.08, 0.24, -0.24, 0, -0.48, -0.2, -0.28]), 0.08);
  add(smax(h, abs(n - 0.52) - 0.17, 0.16), 4);
  add(egg(x + 0.96, v + 0.62, n - 0.34, 0.18, 0.2, 0.22), 5);
  add(egg(x + 0.28, v + 0.92, n - 0.42, 0.23, 0.17, 0.22), 5);
  return max(dist(), -z);
}, { step: 0.65, defaults: { eye: '#f2f0ea', pupil: '#15141a' } });

// --- Bhomass Caps: ehg ----------------------------------------------------------------------------
// A fried egg melting over a key: the white sags down the sides and pulls to points at the corners,
// and the yolk has a small worried face.

const EHG_MOUTH = [-0.13, -0.03, -0.08, 0.035, 0.02, 0.05, 0.1, 0.02, 0.15, -0.05, 0.08, -0.03, 0.0, -0.02, -0.07, -0.065];

model('4dc94607', 'Bhomass Caps', 'ehg', 'body white yolk eye pupil', { white: 'body', yolk: 'white', eye: 'yolk', pupil: 'eye' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0, 0.92), 0);
  if (dist() > 0.6) return dist() - 0.35;
  // The white hangs lower at the corners and in one long drip on every side.
  const side = abs(x) > abs(y), u = side ? y * sign(x) : -x * sign(y), k = side ? (x > 0 ? 1 : 2) : y < 0 ? 0 : 3;
  const hem = 0.6 + 0.13 * sin(u * 4.6 + k * 1.9 + 0.6) - 0.3 * smooth(0.5, 0.85, abs(u)) + 0.07 * sin(u * 9 + k * 2.4);
  const edge = 0.035 * cos(u * 3.6);
  add(smax(cap(x, y, z, 0.78, 0.14, 0.02, 0.99) - 0.06 + edge * smooth(1.1, 0.7, z), hem - z, 0.1), 1);
  melt(limb(abs(x), abs(y - 0.03), z, 0.62, 0.62, 0.92, 0.78, 0.78, 0.98, 0.14, 0.05), 0.16, 1);
  // A shallow moat, and the yolk standing in it.
  const p = x, q = y - 0.03, t = z - 0.92, r = hypot(p, q);
  if (z > 0.7) {
    melt(hypot(r - 0.61, t - 0.07) - 0.07, 0.1, 1);
    carve(egg(p, q, t - 0.2, 0.62, 0.62, 0.2), 0.03, 1);
    add(egg(p, q, t + 0.05, 0.57, 0.57, 0.48), 2);
    if (r < 0.5) {
      const ap = abs(p), top = -0.05 + 0.48 * sqrt(max(0, 1 - (r * r) / 0.325));
      // Lidded eyes, a button of a nose, and a mouth with a wavy lip.
      melt(hypot(hypot(ap - 0.24, q - 0.1) - 0.11, t - top) - 0.03, 0.03, 2);
      add(egg(ap - 0.24, q - 0.1, t - top + 0.01, 0.105, 0.1, 0.06), 3);
      add(ball(ap - 0.235, q - 0.095, t - top - 0.045, 0.042), 4);
      melt(egg(p, q - 0.02, t - top, 0.05, 0.05, 0.05), 0.04, 2);
      const m = poly(p * 0.85, (q + 0.15) * 0.85, EHG_MOUTH);
      melt(hypot(max(m - 0.03, -0.05), t - top) - 0.035, 0.03, 2);
      carve(max(m - 0.012, top - 0.07 - t), 0.015, 2);
    }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Bhomass Caps: Cursed Tantrum -----------------------------------------------------------------
// A furious baby with horns, blindfolded, its face squeezed into a block of rubble.

const TANTRUM_BROW = [-0.1, 0.44, 0, 0.34, 0.1, 0.44, 0.24, 0.55, 0.42, 0.59, 0.62, 0.53, 0.8, 0.38, 0.96, 0.18, 0.96, -1, -0.1, -1];

model('6d76546d', 'Bhomass Caps', 'Cursed Tantrum', 'body skin hair horn band cross mouth', { skin: 'body', hair: 'skin', horn: 'body', band: 'body', cross: 'band', mouth: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.18, 0.02, 0.16), 0);
  if (dist() > 0.75) return dist() - 0.5;
  // Rubble all round the head.
  if (dist() < 0.12) swell(0.1 * (noise(x * 3.4, y * 3.4, z * 3.4, 6) - 0.4));
  const lump = min(egg(ax - 0.88, v + 0.66, n - 0.1, 0.2, 0.2, 0.22), egg(ax - 0.6, v + 0.95, n - 0.16, 0.2, 0.12, 0.18), egg(ax - 0.96, v + 0.22, n + 0.04, 0.13, 0.18, 0.18), egg(ax - 0.9, v - 0.62, n + 0.08, 0.15, 0.16, 0.16));
  melt(lump, 0.06, 0);
  // Horns.
  add(tube(ax, v, n, [0.6, 0.7, 0.2, 0.17, 0.72, 0.9, 0.26, 0.115, 0.72, 1.06, 0.3, 0.06, 0.66, 1.17, 0.33, 0.025]), 3);
  if (n > -0.1) {
    // One big round head, cheeks and chin all fat.
    add(egg(x, v - 0.06, n - 0.06, 0.93, 0.9, 0.56), 1);
    melt(egg(x, v + 0.4, n - 0.16, 0.88, 0.5, 0.54), 0.08, 1);
    melt(egg(x, v + 0.76, n - 0.4, 0.3, 0.16, 0.18), 0.1, 1);
    if (n > 0.1 && dist() < 0.2) {
      // The hairline comes to a point between the brows; a cross is cut above it.
      if (material() === 1) raise(-poly(ax, v, TANTRUM_BROW), 0.045, 2);
      raise(min(rect(x, v - 0.68, 0.13, 0.045), rect(x, v - 0.68, 0.045, 0.13)), 0.035, 5, 0.015);
      const w = v - 0.05 - 0.03 * sin(x * 5 + 1);
      raise(rect(x, w, 1.1, 0.225, 0.05), 0.075, 4, 0.05);
      if (material() === 4 && dist() < 0.05) swell(0.022 * sin(w * 17 + 2.4 * sin(x * 2.4 + 0.8) + x * 2));
      // Nose, and the mouth pulled into a crooked bow.
      melt(ball(x, v + 0.27, n - 0.7, 0.085), 0.03, 1);
      const m = smin(disc(x + 0.12, v + 0.52, 0.12, 0.1), disc(x - 0.14, v + 0.57, 0.12, 0.1), 0.12) + 0.01;
      if (abs(m) < 0.2) melt(hypot(max(m - 0.025, -0.05), n - 0.67 + 0.5 * x * x) - 0.05, 0.04, 1);
      carve(max(m, 0.605 - 0.5 * x * x - n), 0.02, 6);
    }
  }
  return max(dist(), -z);
}, { step: 0.5 });

// --- Craftkey: Misa -------------------------------------------------------------------------------
// A round little doll with her hands folded: heavy bangs under a bow, rolled curls, and two long
// tails of hair that each hold a plush toy against her skirt.

const MISA_TAIL = [0.7, 0.62, 0.52, 0.2, 0.88, 0.2, 0.6, 0.22, 0.9, -0.24, 0.56, 0.22, 0.86, -0.7, 0.42, 0.2];
const MISA_CUFF = [0.02, -0.3, 0.24, -0.24, 0.52, -0.3, 0.6, -0.46, 0.4, -0.62, 0.16, -0.58, 0.04, -0.44];

model('7602683d', 'Craftkey', 'Misa', 'body face eye glint mouth bow gem dress frill tie plush bead', { bead: 'bow', gem: 'bow', tie: 'bow', frill: 'dress', plush: 'frill' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(box(x, y, z - 0.62, 0.92, 0.92, 0.92, 0.6), -z, 0.05), 0);
  const e0 = dist();
  if (e0 > 0.5) return e0 - 0.28;
  if (e0 < 0.06) swell(0.014 * sin(atan2(x, v - 0.9) * 22));
  if (n > 0.1) {
    raise(max(ax - 0.7, v + 0.2), 0.03, 7);
    add(egg(x, v - 0.15, n - 0.86, 0.5, 0.42, 0.28), 1);
    // Eyes, each with a spark on the same side, and an open smile.
    const px = x - 0.25 * sign(x);
    add(egg(px, v - 0.27, n - 1.03, 0.125, 0.155, 0.1), 2);
    add(ball(px + 0.045, v - 0.335, n - 1.11, 0.038), 3);
    if (v < 0.12 && ax < 0.2) raise(max(disc(x, v - 0.045, 0.1, 0.11), v - 0.055), 0.02, 4, 0.01);
    // Bangs combed down to an uneven edge, locks at the temples.
    const f = sin(ax * 21 + 0.6);
    const bang = max(ax - 0.62, 0.48 + 0.03 * f - 0.36 * smooth(0.38, 0.6, ax) - v, v - 0.85);
    add(smax(bang, n - 1.13 + 0.7 * max(0, v - 0.42) + 0.3 * ax * ax - 0.02 * f, 0.08), 0);
  }
  add(tube(ax, v, n, MISA_TAIL), 0);
  if (material() === 0 && dist() < 0.05 && ax > 0.6) swell(0.012 * sin((ax + 0.3 * v) * 40));
  if (v > 0.3) {
    // Rolled curls either side of the bow, ribbons at the temples.
    add(min(coil(ax - 0.4, v - 0.96, n - 0.55, 0.18, 1.5, 0.07, 0.2), coil(ax - 0.68, v - 0.8, n - 0.52, 0.15, 1.4, 0.06, 0.5)), 0);
    if (n > 0.3) add(smax(poly(ax, v - 0.1, [-0.1, 0.8, 0.04, 0.8, 0.26, 0.94, 0.3, 0.66, 0.04, 0.74, -0.1, 0.74]) - 0.03, abs(n - 0.74) - 0.12, 0.07), 5);
    add(egg(x, v - 0.88, n - 0.86, 0.09, 0.09, 0.07), 6);
    add(min(egg(ax - 0.55, v - 0.62, n - 0.88, 0.075, 0.08, 0.07), egg(ax - 0.65, v - 0.35, n - 0.88, 0.075, 0.08, 0.07)), 5);
    add(egg(ax - 0.61, v - 0.48, n - 0.9, 0.08, 0.075, 0.07), 11);
  }
  if (v < 0.1 && n > 0) {
    const s = 0.02 * sin(atan2(ax - 0.26, v + 0.4) * 9);
    add(smax(poly(ax, v, MISA_CUFF) - 0.02 + s, abs(n - 0.96) - 0.13, 0.08), 8);
    add(smax(poly(ax, v, [-0.1, -0.34, 0.08, -0.42, 0.2, -0.86, 0.08, -0.93, -0.1, -0.93]), n - 1.08 - 0.5 * (v + 0.4), 0.05), 9);
    add(limb(ax, v, n, 0.2, -0.4, 1.06, 0.05, -0.12, 1.18, 0.1, 0.055), 1);
    // The toys: round heads with two ears and a paw held out.
    add(egg(ax - 0.78, v + 0.44, n - 0.8, 0.22, 0.24, 0.2), 10);
    melt(min(ball(ax - 0.65, v + 0.2, n - 0.84, 0.08), ball(ax - 0.92, v + 0.22, n - 0.78, 0.08), ball(ax - 0.62, v + 0.62, n - 0.88, 0.085)), 0.03, 10);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { glint: '#f6f4f6', eye: '#1e1b24', mouth: '#d02c3c' } });

// --- Craftkey: Bl!nk ------------------------------------------------------------------------------
// A pocket monitor with a mood: a glass screen sunk into a thick soft frame, a drop-shaped ear on
// either side, and a step round the foot. The pictures on the glass are in art15.js.

model('d5298d6', 'Craftkey', 'Bl!nk', 'body screen ear base', { ear: 'body', base: 'body' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.05;
  begin();
  add(cap(x, y, z, 0.8, 0.16, 0, 1.2) + 0.03, 0);
  add(slab(rect(x, y, 1.0, 1.0, 0.26), z, 0, 0.2, 0.06), 3);
  if (dist() < 0.2) carve(max(abs(z - 0.215) - 0.018, 0.86 - max(ax, abs(y))), 0.02, 3);
  if (z > 0.9) {
    const s = rect(x, w, 0.62, 0.64, 0.17);
    melt(hypot(max(s - 0.06, -0.06), z - 1.15) - 0.05, 0.04, 0);
    carve(max(s, 1.1 - z), 0.03, 1);
  }
  melt(limb(ax, y, z, 0.93, -0.12, 0.5, 0.87, 0.02, 0.94, 0.21, 0.07), 0.02, 2);
  return dist();
}, { step: 0.75 });

// --- KBK-KWK: WARus I -----------------------------------------------------------------------------
// The first walrus: a torn hide pulled over a plain key, ball eyes under a folded brow, a hole in
// the crown, and the key showing through the arch between two long tusks.

const WARUSONE_HIDE = [-0.3, -0.16, 0.16, -0.17, 0.34, -0.26, 0.56, -0.34, 0.7, -0.5, 1.3, -0.54, 1.3, 1.6, -0.3, 1.6];
const WARUSONE_GUTS = [0.14, 0.36, 0.05, 0.07, 0.3, 0.5, 0.09, 0.08, 0.48, 0.44, 0.1, 0.08, 0.42, 0.28, 0.1, 0.08, 0.26, 0.24, 0.07, 0.07, 0.34, 0.1, 0.05, 0.065, 0.54, 0.14, 0.05, 0.07, 0.62, 0.3, 0.02, 0.06];

model('dfb3398b', 'KBK-KWK', 'WARus I', 'body hide eye tusk hollow', { hide: 'body', tusk: 'hide', eye: 'body', hollow: 'hide' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const key = wedge(x, y, z, 0.76, 0.24, 1.22, 0.28, 0.3);
  add(key, 0);
  if (key > 0.42) return key - 0.32;
  // Hide: a clean edge on one side, shreds hanging from the other.
  const shred = x > 0 ? 0.07 * abs(sin(x * 13)) * smooth(0.02, 0.12, x) * smooth(0.75, 0.6, x) : 0;
  add(smax(max(poly(ax, v, WARUSONE_HIDE) - shred, y - 0.2 - 1.6 * max(0, z - 0.6) + 0.12 * sin(z * 17)), key - 0.075, 0.07), 1);
  if (z > 0.8) melt(egg(x, v - 0.68, n - 0.02, 0.72, 0.52, 0.4), 0.12, 1);
  if (n > -0.1 && key > -0.3) {
    melt(egg(ax - 0.52, v + 0.06, n - 0.32, 0.36, 0.28, 0.22), 0.08, 1);
    melt(egg(ax - 0.76, v + 0.28, n - 0.26, 0.2, 0.24, 0.2), 0.08, 1);
    if (dist() < 0.05 && v < 0.2 && material() === 1) swell(0.02 * sin(ax * 24 + 6 * noise(x * 3, v * 3, 1, 4)) * smooth(0.0, -0.3, v));
    // Folds of brow, dipping to a knot over the nose.
    melt(tube(ax, v, n, [0, 0.46, 0.44, 0.08, 0.2, 0.53, 0.45, 0.085, 0.5, 0.57, 0.4, 0.1, 0.84, 0.4, 0.22, 0.08]), 0.04, 1);
    melt(tube(ax, v, n, [0, 0.62, 0.43, 0.05, 0.24, 0.7, 0.41, 0.06, 0.6, 0.74, 0.27, 0.05]), 0.03, 1);
    carve(min(tube(ax, v, n, [0, 0.55, 0.52, 0.022, 0.22, 0.625, 0.51, 0.028, 0.52, 0.675, 0.4, 0.024]), tube(ax, v, n, [0.06, 0.72, 0.46, 0.02, 0.26, 0.78, 0.42, 0.024, 0.5, 0.82, 0.32, 0.02]), limb(x, v, n, 0, 0.3, 0.54, 0.02, 0.44, 0.55, 0.022)), 0.02, 4);
    carve(egg(ax - 0.46, v - 0.31, n - 0.46, 0.24, 0.22, 0.2), 0.04, 4);
    add(ball(ax - 0.46, v - 0.31, n - 0.38, 0.195), 2);
    melt(tube(ax, v, n, [0.2, 0.3, 0.42, 0.045, 0.32, 0.1, 0.44, 0.05, 0.56, 0.08, 0.42, 0.05, 0.7, 0.26, 0.32, 0.045]), 0.03, 1);
    // Two raw nostrils, and pits where the whiskers were.
    melt(egg(x, v - 0.12, n - 0.36, 0.17, 0.2, 0.14), 0.06, 1);
    carve(egg(ax - 0.085, v - 0.08, n - 0.52, 0.055, 0.09, 0.12), 0.015, 4);
    if (x < 0) carve(min(ball(x + 0.62, v - 0.0, n - 0.53, 0.05), ball(x + 0.48, v + 0.06, n - 0.55, 0.05), ball(x + 0.64, v + 0.14, n - 0.53, 0.05), ball(x + 0.36, v + 0.02, n - 0.55, 0.04)), 0.015, 4);
  }
  // The wound at the back of the crown.
  const q = y - 0.12, t = z - 1.25 + 0.25 * max(0, x - 0.3);
  if (x > -0.1 && z > 0.9) {
    const r = hypot(x - 0.38, q - 0.3), a = atan2(q - 0.3, x - 0.38);
    carve(egg(x - 0.38, q - 0.3, t - 0.06, 0.3, 0.28, 0.15), 0.04, 4);
    melt(hypot(r - 0.33 - 0.03 * sin(a * 7), t + 0.0) - 0.05, 0.03, 1);
    add(tube(x, q, t, WARUSONE_GUTS), 1);
  }
  melt(tube(ax, y, z, [0.82, -0.78, 0.7, 0.13, 0.89, -0.94, 0.42, 0.14, 0.94, -1.03, 0.07, 0.05]), 0.04, 3);
  return max(dist(), -z);
}, { step: 0.55 });

// --- KBK-KWK: Boxhead II --------------------------------------------------------------------------
// A robot's face punched into a key: square sockets, a stitched slot of teeth, a patch bolted over
// the top edge and an arrow on its flank.

const BOXHEAD_ARROW = [0.44, 0, 0.06, 0.2, 0.06, 0.1, -0.4, 0.1, -0.4, -0.1, 0.06, -0.1, 0.06, -0.2];

model('5f747e29', 'KBK-KWK', 'Boxhead II', 'body socket eye mouth tooth plate arrow', { socket: 'body', mouth: 'socket', plate: 'body', arrow: 'body', eye: 'body', tooth: 'eye' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.04;
  begin();
  add(cap(x, y, z, 0.76, 0.05, 0, 0.98), 0);
  if (dist() > 0.4) return dist() - 0.25;
  if (z > 0.6) {
    if (dist() < 0.05) swell(0.012 * (noise(x * 7, y * 7, z * 7, 4) - 0.5));
    // Sockets and mouth, their edges chewed like a zip.
    sink(rect(ax - 0.33, w - 0.2, 0.215, 0.205, 0.03) + 0.012 * sin((x + w) * 40), 0.2, 1, 0.02);
    sink(rect(x - 0.03, w + 0.34, 0.44, 0.165, 0.02) + 0.016 * sin(x * 48), 0.2, 3, 0.02);
    add(egg(ax - 0.33, w - 0.2, z - 0.87, 0.175, 0.175, 0.075), 2);
    add(egg(every(x - 0.04, 4, 0.165), w + 0.3 + 0.02 * sin(x * 9), z - 0.86, 0.056, 0.075, 0.08), 4);
    // Rivets.
    carve(min(hypot(x + 0.62, w + 0.58), hypot(x - 0.48, w - 0.56), hypot(x - 0.6, w - 0.55), hypot(x - 0.55, w - 0.46)) - 0.035 + max(0, 0.9 - z), 0.015, 1);
    // The patch, bent over the top edge, with a long slot in it.
    const p = x + 0.02 + 0.12 * w, q = w - 0.62 - 0.05 * x;
    add(smax(rect(p, q, 0.37, 0.17, 0.08), abs(z - 0.98) - 0.09, 0.04), 5);
    if (material() === 5) carve(max(min(line(p, q, -0.12, 0.03, 0.24, -0.02, 0.022), hypot(p + 0.26, q + 0.05) - 0.03), 1.02 - z), 0.015, 5);
  }
  // Arrow lying along the right flank, a scratch along the left.
  if (x > 0.6) raise(max(poly(y, z - 0.5, BOXHEAD_ARROW), abs(y) - 0.7), 0.05, 6);
  if (x < -0.6 && dist() < 0.05) swell(-0.03 * smooth(0.04, 0.01, abs(z - 0.52 - 0.3 * y)) * smooth(0.4, 0.3, abs(y)));
  return dist();
}, { step: 0.7 });

// --- Fraktal Kaps: Micro Hexopus ------------------------------------------------------------------
// Six legs, a glass marble of a head, two stub eyes and a spout.

const HEXOPUS_LEG = [0.16, 0, 0.36, 0.2, 0.5, 0, 0.17, 0.155, 0.82, 0, 0.13, 0.13, 1.03, 0, 0.3, 0.11, 1.08, 0, 0.56, 0.1, 1.03, 0, 0.68, 0.105];

model('6b3770cb', 'Fraktal Kaps', 'Micro Hexopus', 'body head eye spout', { head: 'body', eye: 'head', spout: 'eye' }, (x, y, z) => {
  const ax = abs(x), s = PI / 3;
  let a = atan2(x, -y) - 0.22;
  a -= s * round(a / s);
  const r = hypot(x, y), p = r * cos(a), q = r * sin(a);
  begin();
  add(limb(x, y, z, 0, 0, 0.78, 0, 0, 0.26, 0.21, 0.32), 0);
  melt(tube(p, q, z, HEXOPUS_LEG), 0.09, 0);
  melt(ball(x, y - 0.02, z - 1.24, 0.6), 0.07, 1);
  // The face looks up a little.
  const d = y + 0.02, u = z - 1.24;
  melt(limb(ax, d, u, 0.28, -0.4, 0.22, 0.37, -0.61, 0.32, 0.115, 0.1), 0.02, 2);
  melt(limb(x, d, u, 0, -0.44, -0.08, 0, -0.75, -0.06, 0.16, 0.13), 0.03, 3);
  return max(dist(), -z);
}, { step: 0.8 });

// --- Fraktal Kaps: Dragonscale Blanks -------------------------------------------------------------
// A plain key with rows of zigzag bars standing over dark pits, right to the edge of the top.

model('4ebf5e17', 'Fraktal Kaps', 'Dragonscale Blanks', 'body scale pit', { scale: 'body', pit: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.03, 0.03, 1.02), 0);
  if (z > 0.84 && dist() < 0.1) {
    const w = y - 0.04, edge = rect(x, w, 0.76, 0.76, 0.05);
    if (edge < 0) {
      const f = (x + 4.05) / 0.46, t = f - floor(f), zig = abs(t - 0.5) * 2;
      const q = (w + 4) / 0.265 + zig * 0.8, g = abs(q - round(q)) * 0.265;
      paint(-1, 1);
      if (z > 0.9) carve(max(0.07 - g, abs(x) - 0.68, abs(w) - 0.7, 0.93 - z), 0.015, 2);
    }
  }
  return dist();
}, { step: 0.7 });
