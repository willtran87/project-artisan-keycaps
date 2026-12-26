// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models48.js to models57.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, coil,
} from '../../render/sdf.js';
import { every, square, hood, roundEar, paw, strands, bowTie, tri, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models54.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Booper-Omniclectic: Winter Wok ----------------------------------------------------------------------------
// A small furry person bundled up for the cold: a parka with a thick fleece rim round the whole face, fan ears on the
// corners, a tuft of hair combed to one side and a drawstring with two toggles.

const winterWokHair = [0.32, 0.4, 0.5, 0.07, 0.14, 0.56, 0.46, 0.15, -0.34, 0.5, 0.42, 0.15, -0.94, 0.32, 0.2, 0.04];
const winterWokTuft = [0.2, 0.62, 0.36, 0.1, -0.16, 0.74, 0.3, 0.16, -0.6, 0.64, 0.24, 0.13, -1.0, 0.48, 0.06, 0.04];
const winterWokCord = [-0.3, 0.98, -0.06, 0.035, 0.04, 0.96, 0.08, 0.035, 0.36, 0.84, 0.17, 0.035, 0.62, 0.7, 0.2, 0.035, 0.78, 0.5, 0.2, 0.035, 0.84, 0.34, 0.16, 0.03];

model('25e4d625', 'Booper-Omniclectic', 'Winter Wok', 'body trim face hair ear inner eye glint nose lip cord bead', { hair: 'face', ear: 'face', inner: 'nose', lip: 'nose', bead: 'cord' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, w = v + 0.14;
  begin();
  roundEar(ax, y, z, 0.74, 0.5, 1.2, 0.38, 4, 5);
  if (dist() < 0.08) swell(0.022 * sin(atan2(z - 1.1, ax - 0.7) * 24));
  add(wedge(x, y, z, 0.92, 0.2, 1.16, 0.26, 0.16), 0);
  if (n < -0.4) return dist();
  if (dist() > 1) return dist() - 0.6;
  // Fleece rim, all lumps.
  const q = disc(x, w, 0.82, 0.74), r = hypot(q, n - 0.26) - 0.16;
  add(r < 0.12 ? r - 0.09 * (noise(x * 9, w * 9, n * 9, 4) - 0.4) : r, 1);
  const t = 0.035 * (noise(x * 16, w * 9, n * 9, 6) - 0.5);
  add(egg(x, w, n - 0.14, 0.78, 0.7, 0.36) - t, 2);
  melt(egg(x, w + 0.24, n - 0.42, 0.42, 0.28, 0.14), 0.1, 2);
  // Eyes like marbles, a wide snub nose, thick lips.
  add(egg(ax - 0.34, w - 0.27, n - 0.45, 0.2, 0.2, 0.12), 6);
  paint(max(hypot((x < 0 ? x + 0.34 : x - 0.34) + 0.05, w - 0.33) - 0.062, 0.4 - n), 7);
  melt(min(egg(x, w - 0.1, n - 0.58, 0.17, 0.12, 0.12), egg(ax - 0.14, w - 0.05, n - 0.55, 0.12, 0.09, 0.1)), 0.03, 8);
  carve(egg(ax - 0.095, w - 0.0, n - 0.68, 0.045, 0.045, 0.08), 0.02, 8);
  add(min(limb(ax, v, n, 0, -0.45, 0.57, 0.21, -0.49, 0.5, 0.06, 0.025), limb(ax, v, n, 0, -0.56, 0.54, 0.18, -0.54, 0.48, 0.06, 0.03)), 9);
  // Hair swept across the brow.
  const h = min(tube(x, v, n, winterWokHair), tube(x, v, n, winterWokTuft));
  add(h < 0.08 ? h - 0.02 * sin((v - 0.2 * x) * 34 + 6 * noise(x * 3, v * 3, 1, 3)) - 0.03 * (noise(x * 6, v * 14, n * 6, 5) - 0.5) : h, 3);
  // Drawstring over the hood.
  add(tube(x, v, n, winterWokCord), 10);
  add(limb(x, v, n, -0.02, 0.97, 0.1, 0.1, 0.94, 0.13, 0.095), 11);
  add(limb(x, v, n, 0.58, 0.74, 0.23, 0.68, 0.65, 0.24, 0.095), 11);
  return dist();
}, { step: 0.7, defaults: { glint: '#f4f6ff' } });

// --- D.Slime: Blue-eyes Toon Dragon -------------------------------------------------------------------------------
// A cartoon dragon, nearly all head: jaws wide open to the left, one goggling eye, a clawed hand raised on the right and
// two feet planted on a bank of curling smoke over a thin tile.

const toonDragonMouth = [-1.3, -0.4, -0.92, -0.25, -0.6, -0.13, -0.3, -0.04, -0.12, 0.14, 0.02, 0.4, 0.14, 0.3, 0.16, -0.1, 0.06, -0.5, -0.2, -0.8, -0.5, -1.3, -1.3, -1.3];
const toonDragonJaw = [0.02, 0.4, 0.3, 0.12, 0.24, 0.16, 0.36, 0.15, 0.3, -0.24, 0.46, 0.16, 0.14, -0.6, 0.56, 0.15, -0.14, -0.8, 0.62, 0.1, -0.34, -0.9, 0.62, 0.05];
const toonDragonLid = [-0.8, 0.14, 0.48, 0.04, -0.79, 0.34, 0.54, 0.07, -0.69, 0.5, 0.57, 0.085, -0.52, 0.56, 0.59, 0.09, -0.36, 0.49, 0.6, 0.08, -0.26, 0.34, 0.6, 0.07, -0.25, 0.14, 0.6, 0.055, -0.33, 0.0, 0.6, 0.04];
const TOON_DRAGON_TEETH = [
  [-1.0, -0.29, 0.46, -0.97, -0.49, 0.54, 0.12], [-0.79, -0.19, 0.56, -0.77, -0.44, 0.68, 0.135], [-0.55, -0.11, 0.62, -0.53, -0.28, 0.7, 0.115], [-0.34, -0.05, 0.64, -0.3, -0.19, 0.72, 0.1],
  [-0.18, 0.07, 0.64, -0.1, -0.05, 0.7, 0.085], [-0.08, 0.22, 0.62, 0.02, 0.15, 0.68, 0.07],
  [0.14, 0.0, 0.55, -0.01, 0.0, 0.64, 0.08], [0.13, -0.24, 0.6, -0.07, -0.18, 0.7, 0.11], [0.02, -0.52, 0.66, -0.24, -0.38, 0.76, 0.13], [-0.2, -0.76, 0.68, -0.47, -0.57, 0.77, 0.115],
];
const TOON_DRAGON_HAND = [[0.4, 0.1], [0.68, 0.28], [0.94, 0.02], [0.7, -0.32]];
const TOON_DRAGON_CURLS = [[-0.22, -0.84, 0.4, 0.22, 0], [0.1, -0.7, 0.44, 0.23, 0.4], [0.5, -0.46, 0.46, 0.24, 0.8], [0.84, -0.3, 0.42, 0.22, 0.2], [0.8, 0.14, 0.46, 0.25, 0.6], [0.86, 0.62, 0.42, 0.23, 0.1], [0.4, 0.8, 0.44, 0.23, 0.5]];

model('a8270e3b', 'D.Slime', 'Blue-eyes Toon Dragon', 'body claw horn tooth tongue mouth eye iris pupil smoke tile', { horn: 'claw', mouth: 'tongue' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(box(x, y, z - 0.09, 1.0, 1.0, 0.09, 0.03), 10);
  const far = box(x, y, z - 0.9, 1.2, 1.1, 0.9); if (far > 0.25) return far + 0.02;
  // Smoke: a low bank, curls rolling over the top of it.
  add(box(x, y, z - 0.26, 0.94, 0.94, 0.2, 0.17), 9);
  if (z < 0.8 && z > 0.2) for (let i = 0; i < TOON_DRAGON_CURLS.length; i++) {
    const c = TOON_DRAGON_CURLS[i], p = x - c[0], t = y - c[1], k = p * p + t * t;
    if (k < 0.2) add(coil(p, t, z - c[2] - 0.12 + 1.4 * k, c[3], 1.5, 0.062, c[4]), 9);
  }
  // Feet: three claws on the left corner, four on the right.
  if (y < -0.3 && z < 0.95) {
    add(min(egg(x + 0.74, y + 0.8, z - 0.26, 0.34, 0.28, 0.2), box(x - 0.58, y + 0.78, z - 0.28, 0.42, 0.26, 0.17, 0.12)), 0);
    const p = x < 0 ? every(x + 0.74, 3, 0.23) : every(x - 0.58, 4, 0.205);
    add(limb(p, y, z, 0, -0.96, 0.32, 0, -0.9, 0.54, 0.12, 0.04), 1);
  }
  // Body behind the head, then the head: a deep skull that runs down to a beak of a snout.
  add(egg(x - 0.2, y - 0.4, z - 0.6, 0.66, 0.52, 0.5), 0);
  const o = n > -0.5 && v < 0.6 && x < 0.4 ? poly(x, v, toonDragonMouth) : 0.2;
  let h = smin(egg(x + 0.12, v - 0.34, n - 0.04, 0.72, 0.56, 0.58), limb(x, v, n, -0.4, 0.14, 0.18, -1.02, -0.22, 0.26, 0.46, 0.17), 0.16);
  h = smax(h, -o, 0.05);
  add(h, 0);
  // Inside of the mouth, tongue, lower jaw.
  if (n > -0.4) add(max(egg(x + 0.26, v + 0.26, n - 0.1, 0.62, 0.62, 0.36), -v - 0.86), 5);
  if (n > 0.1) add(egg((x + 0.24) * 0.9 - (v + 0.3) * 0.43, (v + 0.3) * 0.9 + (x + 0.24) * 0.43, n - 0.42, 0.19, 0.32, 0.2), 4);
  if (n > -0.3) add(tube(x, v, n, toonDragonJaw), 0);
  if (n > 0.2) {
    if (x < 0.4 && v < 0.4) for (let i = 0; i < TOON_DRAGON_TEETH.length; i++) { const t = TOON_DRAGON_TEETH[i]; if (abs(x - t[0]) + abs(v - t[1]) < 0.55) add(limb(x, v, n, t[0], t[1], t[2], t[3], t[4], t[5], t[6], 0.022), 3); }
    // The eye under a heavy folded lid.
    add(egg(x + 0.52, v - 0.23, n - 0.56, 0.23, 0.29, 0.17), 6);
    paint(max(hypot(x + 0.58, v - 0.15) - 0.13, 0.5 - n), 7);
    paint(max(hypot(x + 0.62, v - 0.1) - 0.065, 0.5 - n), 8);
    paint(max(hypot(x + 0.55, v - 0.21) - 0.036, 0.5 - n), 6);
    if (abs(x + 0.52) + abs(v - 0.28) < 0.9 && n > 0.3) melt(tube(x, v, n, toonDragonLid), 0.07, 0);
  }
  // Horns: a short one far left, a tall one behind on the right, a crest between them.
  if (v > 0.1 && x < -0.2) {
    melt(limb(x, v, n, -0.5, 0.46, 0.0, -0.82, 0.56, 0.0, 0.18, 0.13), 0.08, 0);
    add(limb(x, v, n, -0.82, 0.56, 0.0, -1.14, 0.66, 0.02, 0.115, 0.02), 2);
  }
  if (v > 0 && x > 0) {
    melt(limb(x, v, n, 0.44, 0.2, -0.1, 0.62, 0.72, -0.14, 0.24, 0.15), 0.08, 0);
    add(limb(x, v, n, 0.62, 0.74, -0.14, 0.46, 1.04, -0.1, 0.135, 0.025), 2);
  }
  if (v > 0.4) melt(limb(x, v, n, 0.0, 0.62, 0.16, -0.12, 1.0, 0.04, 0.22, 0.02), 0.12, 0);
  // The near hand by the corner of the mouth, the other one raised and spread.
  if (n > 0 && x > -0.4) {
    if (v > 0) {
      add(limb(x, v, n, 0.3, 0.42, 0.4, 0.06, 0.4, 0.62, 0.16, 0.13), 0);
      add(limb(x, v, n, 0.04, 0.42, 0.68, -0.08, 0.46, 0.84, 0.095, 0.03), 1);
    }
    melt(limb(x, v, n, 0.28, -0.16, 0.36, 0.64, -0.04, 0.44, 0.17, 0.22), 0.06, 0);
    if (x > 0) for (let i = 0; i < 4; i++) {
      const a = TOON_DRAGON_HAND[i][0], b = TOON_DRAGON_HAND[i][1];
      if (hypot(x - a, v - b) > 0.4) continue;
      add(limb(x, v, n, 0.66, -0.03, 0.46, a, b, 0.6, 0.13, 0.15), 0);
      add(limb(x, v, n, a, b, 0.66, a * 1.02 - 0.02, b + 0.1, 0.86, 0.13, 0.04), 1);
    }
  }
  return max(dist(), -z);
}, { step: 0.75, defaults: { eye: '#f4f5fa', pupil: '#17161c' } });

// --- D.Slime: Lilith ----------------------------------------------------------------------------------------------
// A doll of a girl under a big bear helmet: panda patches and a stitched grin on its front, straight bangs under the rim,
// lined eyes, a cross at her neck and a toy held up in either hand.

const lilithLock = [0.7, 0.1, 0.3, 0.12, 0.7, -0.3, 0.3, 0.1, 0.62, -0.64, 0.32, 0.06], lilithStrap = [0.36, -0.62, 0.4, 0.09, 0.32, -0.8, 0.46, 0.08, 0.36, -1.0, 0.42, 0.07];
const lilithLash = [0.13, -0.18, 0.61, 0.025, 0.21, -0.03, 0.63, 0.035, 0.36, 0.0, 0.6, 0.04, 0.52, -0.08, 0.51, 0.04, 0.67, -0.01, 0.4, 0.02];

model('b5d64706', 'D.Slime', 'Lilith', 'body ear patch grin nose band hair skin eye lash dress panel strap cross frill toy lip', { patch: 'ear', nose: 'grin', band: 'grin', panel: 'grin', strap: 'dress', frill: 'panel', lash: 'hair' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.88, 0.1, 0, 0.7), n - 0.36, 0.06), 10);
  if (n > 0 && material() === 10) paint(0.36 - ax - 0.2 * (v + 0.9), 11);
  if (dist() > 1) return dist() - 0.4;
  // Hair and head.
  add(egg(x, v - 0.02, n + 0.0, 0.84, 0.72, 0.52), 6);
  add(egg(x, v + 0.18, n - 0.17, 0.67, 0.5, 0.45), 7);
  // Helmet: a dome that comes down over the brow, lower at the sides.
  const rim = 0.38 - 0.4 * x * x, e = egg(x, v - 0.5, n + 0.02, 0.96, 0.58, 0.68);
  add(smax(e, rim - v, 0.08), 0);
  add(egg(ax - 0.7, v - 0.92, n + 0.18, 0.28, 0.27, 0.24), 1);
  if (n > 0) {
    // Bangs in broad flat strands.
    const b = egg(x, v - 0.16, n - 0.14, 0.78, 0.36, 0.49);
    add(smax(max(b, rim - 0.21 + 0.06 * x * x - v), v - 0.56, 0.05), 6);
    if (material() === 6 && dist() < 0.05 && v > -0.1) swell(-0.025 * smooth(0.8, 1, abs(sin(x * 10))));
    add(tube(ax, v, n, lilithLock), 6);
    if (v > 0.2) {
      raise(disc((ax - 0.46) * 0.9 + (v - 0.72) * 0.43, (v - 0.72) * 0.9 - (ax - 0.46) * 0.43, 0.21, 0.26), 0.06, 2, 0.05);
      add(egg(x, v - 0.86, n - 0.6, 0.085, 0.07, 0.07), 4);
      if (e < 0.14 && disc(x, v - 0.64, 0.24, 0.13) < 0.05) {
        raise(disc(every(x, 4, 0.115), abs(v - 0.64 + 0.4 * x * x) - 0.055, 0.062, 0.05), 0.06, 3, 0.02);
      }
      raise(min(disc(ax - 0.8, v - 0.32, 0.075, 0.1), disc(ax - 0.7, v - 0.38, 0.06, 0.09)), 0.06, 5, 0.03);
    }
    // Eyes, lined in black and winged; a speck of a nose and mouth.
    add(egg(ax - 0.34, v + 0.17, n - 0.55, 0.19, 0.17, 0.08), 9);
    add(egg(ax - 0.34, v + 0.175, n - 0.585, 0.155, 0.135, 0.085), 8);
    add(tube(ax, v, n, lilithLash), 9);
    if (material() === 7) {
      paint(min(hypot(ax - 0.32, v + 0.41) - 0.032, line(ax, v, 0.5, -0.28, 0.58, -0.36, 0.02)), 9);
    }
    add(egg(x, v + 0.44, n - 0.57, 0.06, 0.036, 0.05), 16);
    // Collar, straps and cross.
    add(tube(ax, v, n, lilithStrap), 12);
    add(max(min(rect(x, v + 0.84, 0.035, 0.13), rect(x, v + 0.8, 0.1, 0.035)), abs(n - 0.4) - 0.06), 13);
    // Arms, frilled cuffs, hands, toys.
    add(limb(ax, v, n, 0.92, -0.72, 0.0, 0.8, -0.9, 0.34, 0.17, 0.15), 10);
    const a = atan2(v + 0.8, ax - 0.76);
    add(smax(hypot(ax - 0.76, v + 0.8) - 0.23 - 0.025 * sin(a * 9), abs(n - 0.46 - 0.02 * sin(a * 9)) - 0.06, 0.05), 14);
    add(limb(ax, v, n, 0.76, -0.78, 0.5, 0.78, -0.6, 0.62, 0.13, 0.13), 7);
    if (material() === 7 && v < -0.5) swell(-0.02 * smooth(0.5, 1, sin((v - 0.4 * ax) * 60)));
    const t = ball(ax - 0.9, v + 0.38, n - 0.5, 0.2);
    add(t, 15);
    add(ball(ax - 0.9 - 0.17 * sign(ax - 0.9), v + 0.22, n - 0.46, 0.07), 15);
    if (t < 0.03 && n > 0.5) {
      // A skull on the left, a grinning pumpkin on the right.
      if (x < 0) paint(min(hypot(abs(ax - 0.88) - 0.08, v + 0.38) - 0.052, hypot(ax - 0.88, v + 0.48) - 0.025), 9);
      else paint(min(poly(abs(ax - 0.88), v + 0.38, [0.03, 0.01, 0.13, 0.08, 0.12, 0.0]) - 0.012, max(abs(hypot(ax - 0.88, v + 0.36) - 0.115) - 0.022, v + 0.42)), 9);
    }
  }
  return dist();
}, { step: 0.65, defaults: { lash: '#1a181d', lip: '#d4705c' } });

// --- D.Slime: Rufus -----------------------------------------------------------------------------------------------
// A shaggy boar like a haystack: fur in long locks from crown to floor, two great tusks curling up beside it, a red snout
// with the tongue hanging to the ground, a leaf on top.

const rufusTusk = [0.4, -0.62, 0.62, 0.15, 0.7, -0.76, 0.6, 0.19, 0.9, -0.76, 0.76, 0.19, 1.01, -0.66, 1.0, 0.16, 1.01, -0.52, 1.24, 0.125, 0.94, -0.4, 1.44, 0.08, 0.82, -0.32, 1.6, 0.03];

/** One tier of fur: n locks hanging round the haystack from (R0, z0) over (R1, z1) to a point at (R2, z2). */
const rufusTier = (x, y, z, n, turn, R0, z0, R1, z1, R2, z2, q) => {
  const s = (2 * PI) / n; let a = atan2(y, x) + turn; const i = round(a / s), h = 0.5 + 0.5 * sin(((i + n) % n) * 12.9), r = hypot(x, y); a -= s * i;
  const p = r * cos(a), t = r * sin(a) + 0.1 * (h - 0.5) * (z0 - z), k = z2 - 0.14 * h;
  return smin(limb(p, t, z, R0, 0, z0, R1, 0, z1, q * 0.8, q), limb(p, t, z, R1, 0, z1, R2, 0, k, q, 0.03), 0.05) - 0.011 * sin(t * 50 + 3 * sin(z * 5 + i));
};

model('b979cb1f', 'D.Slime', 'Rufus', 'body tusk snout tongue nostril leaf', { tongue: 'snout', nostril: 'snout' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // A haystack: a dome over a skirt that spreads to the edge of the key, all of it hung with fur.
  add(smin(egg(x, y, z - 0.75, 0.76, 0.76, 0.98), box(x, y, z - 0.18, 0.88, 0.88, 0.22, 0.2), 0.3), 0);
  if (dist() < 0.5) {
    melt(rufusTier(x, y, z, 17, 0.2, 0.8, 0.66, 0.92, 0.4, 1.12, 0.12, 0.17), 0.02, 0);
    melt(rufusTier(x, y, z, 15, 0, 0.6, 1.2, 0.78, 0.9, 0.98, 0.5, 0.17), 0.02, 0);
    add(rufusTier(x, y, z, 11, 0.35, 0.1, 1.7, 0.5, 1.52, 0.86, 1.0, 0.16), 0);
  }
  add(tube(ax, y, z, rufusTusk), 1);
  if (y < 0) {
    // Snout and tongue, a lock of fur falling on either side.
    add(limb(ax, y, z, 0.12, -0.62, 1.0, 0.36, -1.02, 0.2, 0.13, 0.06) - 0.012 * sin((ax - 0.3 * z) * 55), 0);
    const p = (z - 0.72) * 0.86 + (y + 0.95) * 0.5, q = (y + 0.95) * 0.86 - (z - 0.72) * 0.5;
    add(smax(poly(ax, p, [0, 0.24, 0.13, 0.24, 0.21, 0.04, 0.26, -0.12, 0.18, -0.22, 0, -0.22]) - 0.03, abs(q) - 0.17, 0.06), 2);
    carve(egg(ax - 0.1, p, q + 0.2, 0.06, 0.1, 0.09), 0.02, 4);
    add(limb(x, y, z, 0, -0.94, 0.48, 0, -1.06, 0.1, 0.17, 0.15), 3);
    if (material() === 3 && dist() < 0.04) swell(-0.03 * smooth(0.7, 1, sin(z * 38)));
  }
  // The leaf, creased, lying on the crown.
  const u = x * 0.94 - (y + 0.05) * 0.34 + 0.02, w = (y + 0.05) * 0.94 + x * 0.34, m = z - 1.9 - 0.12 * u + 0.5 * u * u - 0.2 * abs(w);
  add(smax(max(hypot(u, w - 0.18) - 0.33, hypot(u, w + 0.18) - 0.33), abs(m) - 0.045, 0.04), 5);
  add(limb(x, y, z, 0.2, 0.05, 1.84, 0.34, 0.12, 1.96, 0.045, 0.035), 5);
  return max(dist(), -z);
}, { step: 0.6 });

// --- Gaia’s Creature: Capybara ------------------------------------------------------------------------------------
// A capybara soaking in a pool cut from rock: a loaf of a body with short combed fur, a great smooth muzzle that takes up
// the whole front, eyes shut, small cupped ears, front feet in the water and a fruit balanced on its head.

const capyMuzzleC = cos(0.98), capyMuzzleS = sin(0.98);

/** A top hat and an eyeglass, or a plumber's cap with a badge. Materials: 9 the hat, 10 its band or button, 11 gloves or glass. */
const capybaraHat = (hat, x, y, z) => {
  const Y = y - 0.24;
  if (hat === 'top') {
    const r = hypot(x, Y), h = z - 1.34;
    add(smax(r - 0.42, abs(h) - 0.03, 0.03), 9);
    add(ring(x, Y, h - 0.02, 0.41, 0.075), 9);
    add(smax(r - 0.25 - 0.13 * h * h - 0.02 * h, abs(h - 0.32) - 0.32, 0.05), 9);
    if (material() === 9 && r > 0.2 && r < 0.345 && h > 0.05) paint(abs(h - 0.15) - 0.075, 10);
    add(egg(x - 0.82, y - 0.06, z - 1.0, 0.09, 0.25, 0.25), 11);
    add(ring(y - 0.06, z - 1.0, x - 0.86, 0.25, 0.035), 13);
    if (material() === 11) paint(line(y - 0.06, z - 1.0, -0.1, -0.06, 0.08, -0.08, 0.03), 13);
  } else {
    const t = z - 1.54 - 0.12 * (Y + 0.1);
    add(smax(egg(x, Y - 0.04, t, 0.56, 0.5, 0.4), -t - 0.06, 0.06), 9);
    add(smax(egg(x, Y + 0.3, t + 0.03, 0.5, 0.48, 0.13), -1, 0.01), 9);
    const u = y * C + (z - 0.6) * S - 0.72, w = Y;
    paint(max(hypot(x, u) - 0.2, w), 11);
    if (material() === 11 && z > 1.5) paint(min(line(abs(x), u, 0.1, -0.1, 0.09, 0.09, 0.026), line(abs(x), u, 0.09, 0.09, 0, -0.03, 0.026)), 9);
    // Brown hair behind the ears.
    add(egg(abs(x) - 0.6, y - 0.42, z - 1.34, 0.17, 0.2, 0.14), 8);
  }
  return dist();
};

const capybara = (hat) => (x, y, z) => {
  const ax = abs(x), up = z;
  begin();
  // Rough-hewn slab, water lapping over its top.
  const b = box(x, y, z - 0.18, 1.0, 1.0, 0.18, 0.05);
  add(b < 0.12 ? b + 0.07 * noise(x * 2.6, y * 2.6, z * 3, 5) + 0.03 * noise(x * 7, y * 7, z * 7, 2) - 0.03 : b, 0);
  if (b < 0.1 && z > 0.25) paint(square(x, y) - 0.84 - 0.12 * noise(x * 4, y * 4, 1, 7), 1);
  // Body. Under a top hat it sits lower, to leave room for the hat.
  if (hat === 'top') z = 0.3 + (z - 0.3) * 1.2;
  const f = box(x, y - 0.12, z - 0.78, 0.76, 0.84, 0.74, 0.56);
  melt(f, 0.05, 2);
  melt(limb(ax, y, z, 0.7, -0.24, 0.4, 0.62, -0.72, 0.38, 0.2, 0.17), 0.06, 2);
  if (dist() < 0.05 && material() === 2) swell(0.035 * (noise(x * 13, (y + 0.3 * z) * 6, z * 13, 3) - 0.5));
  if (hat === 'top' && material() === 2 && dist() < 0.05 && abs(noise(x * 3.2 + 4, y * 3.2, z * 3.2, 11) - 0.5) < 0.028) paint(-1, 12);
  if (hat === 'cap' && z < 0.72 && y < 0.1) {
    // Bib and braces, sleeves and gloves.
    add(limb(ax, y, z, 0.76, -0.2, 0.44, 0.66, -0.62, 0.42, 0.22, 0.19), 13);
    add(egg(ax - 0.62, y + 0.84, z - 0.42, 0.21, 0.16, 0.15), 11);
    add(smax(box(x, y + 0.72, z - 0.4, 0.36, 0.14, 0.2, 0.06), -1, 0.01), 0);
    add(egg(ax - 0.27, y + 0.86, z - 0.54, 0.06, 0.05, 0.06), 10);
  }
  if (hat === 'top') {
    // White toes, each with a black nail.
    const q = every(ax - 0.62, 3, 0.15);
    melt(egg(q, y + 0.84, z - 0.4, 0.078, 0.13, 0.09), 0.02, 2);
    if (y < -0.8 && z < 0.6 && material() === 2) paint(disc(q, z - 0.45, 0.05, 0.062), 7);
  }
  if (!hat) add(limb(every(ax - 0.62, 4, 0.1), y, z, 0, -0.82, 0.46, 0, -0.95, 0.38, 0.055, 0.04), 7);
  // Muzzle: a smooth shield set into the fur, split below two pits.
  const v = y * capyMuzzleC + (z - 0.86) * capyMuzzleS, n = (z - 0.86) * capyMuzzleC - y * capyMuzzleS;
  if (n > 0) {
    const w = 0.62 - 0.14 * smooth(-0.1, 0.6, v) - 0.05 * smooth(-0.2, -0.6, v);
    const m = egg(x / w * 0.62, v, n - 0.5, 0.62, 0.58, 0.42);
    carve(m - 0.035, 0.02, 2);
    add(m, 3);
    if (m < 0.06) {
      if (v < 0.12) carve(max(ax - 0.016, 0.6 - n), 0.05, 3);
      carve(egg((ax - 0.17) * 0.9 - (v - 0.14) * 0.3, (v - 0.14) * 0.9 + (ax - 0.17) * 0.3, n - 0.9, 0.085, 0.07, 0.08), 0.03, 4);
      if (hat === 'top' && material() !== 2) paint(min(disc(ax - 0.17, v - 0.12, 0.07, 0.09), line(ax, v, 0.42, 0.34, 0.54, 0.28, 0.03), line(ax, v, 0.47, 0.2, 0.58, 0.15, 0.03)), 13);
    }
    if (hat === 'cap') add(tube(ax, v, n, [0.03, -0.13, 0.9, 0.1, 0.24, -0.2, 0.86, 0.14, 0.44, -0.14, 0.72, 0.1, 0.56, 0.02, 0.6, 0.04]), 12);
  }
  // Eyes shut to a slit, ears like little cups behind them.
  if (ax > 0.4) {
    melt(egg(ax - 0.62, y - 0.12, z - 1.2, 0.16, 0.2, 0.14), 0.08, 2);
    carve(limb(ax, y, z, 0.74, 0.0, 1.3, 0.76, 0.26, 1.26, 0.045), 0.03, 8);
    const p = (ax - 0.84) * 0.8 + (z - 1.24) * 0.6, q = (z - 1.24) * 0.8 - (ax - 0.84) * 0.6;
    add(smax(egg(p, q, y - 0.5, 0.25, 0.19, 0.15), -egg(p - 0.04, q, y - 0.36, 0.18, 0.13, 0.13), 0.03), 5);
    if (material() === 5) paint(max(egg(p - 0.04, q, y - 0.36, 0.2, 0.15, 0.15), y - 0.52), 6);
  }
  // The fruit and its leaves.
  if (hat) return max(capybaraHat(hat, x, y, up), -up);
  const o = z - 1.75, r = hypot(x, y - 0.2);
  add(egg(x, y - 0.2, o, 0.4, 0.4, 0.3) + 0.05 * smooth(0.16, 0, r) * (o > 0 ? 1 : 0), 9);
  if (o > 0.1) {
    add(ball(x - 0.05, y - 0.22, o - 0.3, 0.08), 10);
    add(egg((x + 0.15) * 0.96 + (y - 0.14) * 0.28, (y - 0.14) * 0.96 - (x + 0.15) * 0.28, o - 0.27 + 0.25 * r * r, 0.19, 0.11, 0.05), 10);
    add(egg(x - 0.15, y - 0.29, o - 0.28 + 0.25 * r * r, 0.13, 0.1, 0.05), 10);
  }
  return max(dist(), -z);
};

model('76d73db0', 'Gaia’s Creature', 'Capybara', 'body water fur muzzle nostril ear inner claw lid fruit leaf patch mark trim', { muzzle: 'fur', ear: 'fur', inner: 'ear', lid: 'nostril' }, capybara(), { step: 0.65, defaults: { claw: '#f0dca8' }, shapes: {
  monsieur: { map: capybara('top'), of: (name) => name === 'Monsieur' },
  plumber: { map: capybara('cap'), of: (name) => name === 'Super Bros' },
} });

// --- Gaia’s Creature: Fezla ---------------------------------------------------------------------------------------
// A lump of polished stone with a mouth: a heavy pale underjaw rolled over at the lip, a domed snout above it, small
// teeth on both, and a duck sitting in between, looking out.

const FEZLA_TEETH = [[-0.76, -0.68, 0.92, -0.86, -0.72, 1.24, 0.12], [0.62, -0.78, 0.92, 0.68, -0.84, 1.22, 0.12], [-0.86, -0.86, 0.82, -0.96, -1.0, 0.96, 0.1], [0.16, -0.94, 0.9, 0.16, -1.04, 1.06, 0.085], [-0.54, -0.28, 1.54, -0.7, -0.56, 1.46, 0.15], [0.44, -0.3, 1.54, 0.56, -0.6, 1.44, 0.15]];

model('205e2fa4', 'Gaia’s Creature', 'Fezla', 'body jaw tooth duck beak eye crystal', { tooth: 'jaw', duck: 'tooth', crystal: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The stone: snout, saddle, second hump, one corner at the back drawn out to a point.
  add(smax(box(x, y - 0.42, z - 0.5, 0.86, 0.52, 0.6, 0.3), -z, 0.05), 0);
  melt(egg(x + 0.06, y - 0.12, z - 1.5, 0.7, 0.58, 0.46), 0.24, 0);
  melt(egg(x - 0.12, y - 0.52, z - 1.0, 0.8, 0.5, 0.5), 0.2, 0);
  melt(limb(x, y, z, 0.6, 0.6, 0.9, 1.04, 1.02, 0.94, 0.26, 0.03), 0.16, 0);
  // Hollows in its flank, stones left in them.
  if (x > 0.3) {
    carve(egg(x - 0.84, y - 0.06, z - 1.04, 0.2, 0.17, 0.2), 0.08, 0);
    carve(egg(x - 0.86, y - 0.5, z - 1.08, 0.18, 0.15, 0.17), 0.08, 0);
    add(ball(x - 0.72, y - 0.04, z - 1.02, 0.12), 6);
  }
  // Mouth, then the underjaw with a foot at each corner.
  carve(egg(x + 0.06, y + 0.62, z - 1.12, 0.66, 0.62, 0.42), 0.06, 0);
  const j = smax(box(x, y + 0.46, z - 0.2, 0.96, 0.5, 0.52, 0.2), -z, 0.04);
  add(j, 1);
  melt(limb(x, y, z, -0.7, -0.76, 0.76, 0.7, -0.74, 0.73, 0.25, 0.27), 0.05, 1);
  melt(ball(ax - 0.76, y + 0.8, z - 0.18, 0.26), 0.14, 1);
  carve(limb(x, y, z, -0.9, -1.1, 0.46, 0.9, -1.1, 0.42, 0.13), 0.2, 1);
  for (const [a, b, c, d, e, f, q] of FEZLA_TEETH) if (abs(x - a) < 0.5) melt(limb(x, y, z, a, b, c, d, e, f, q, 0.025), 0.03, 2);
  // The duck.
  if (y < 0.1) {
    const X = x + 0.06;
    add(egg(X, y + 0.38, z - 1.12, 0.56, 0.48, 0.48), 3);
    add(ball(abs(X) - 0.29, y + 0.68, z - 1.4, 0.08), 5);
    const b = X + 0.05;
    add(egg(b, y + 0.83 + 0.5 * b * b, z - 1.21 + 0.25 * (y + 0.8), 0.29, 0.26, 0.1), 4);
    melt(egg(b, y + 0.79, z - 1.12 + 0.3 * (y + 0.8), 0.22, 0.2, 0.08), 0.015, 4);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#1a181c', beak: '#f89c24' } });

// --- Gaia’s Creature: Yutu ----------------------------------------------------------------------------------------
// The moon rabbit with its teeth in a mooncake: a fluted square cake with a rope of crust round the rim, and a round
// white rabbit sprawled over the far corner of it, ears laid back.

/** How far a point lies outside the cake's fluted outline. */
const yutuFlute = (x, y) => { const u = min(abs(x), abs(y)); return rect(x, y, 0.92, 0.92, 0.16) - 0.075 * abs(cos(u * 7.9)); };
const YUTU_PETALS = [[-0.1, 1.5], [0.7, 1.0], [1.5, 0.5], [2.3, 1.0], [3.1, 1.5]];

model('d07406c5', 'Gaia’s Creature', 'Yutu', 'body cake rim top flower ear inner eye nose tooth blush paw', { top: 'cake', flower: 'rim', ear: 'body', blush: 'nose', paw: 'body' }, (x, y, z) => {
  begin();
  const e = yutuFlute(x, y);
  add(smax(e, max(z - 0.56, -z), 0.05), 1);
  if (z > 0.3) {
    paint(max(e + 0.1, 0.4 - z), 3);
    add(hypot(e + 0.05, z - 0.57) - 0.075, 2);
    // A flower pressed into the top, its petals spreading from the rabbit's mouth.
    if (z < 0.8 && x - y < 1.9) {
      const X = x + 0.42, Y = y + 0.36, r = hypot(X, Y);
      let d = 9;
      for (const [t] of YUTU_PETALS) { const a = -t - 0.05, p = X * cos(a) + Y * sin(a), q = Y * cos(a) - X * sin(a); d = min(d, abs(disc(p - 0.24, q, 0.17, 0.1)) - 0.028); }
      d = min(d, abs(hypot(x - 0.42, y + 0.62) - 0.12) - 0.03, abs(hypot(x + 0.62, y - 0.42) - 0.12) - 0.03, hypot(x - 0.42, y + 0.62) - 0.04, hypot(x + 0.62, y - 0.42) - 0.04, line(x, y, 0.1, -0.7, 0.3, -0.7, 0.03), line(x, y, -0.7, 0.1, -0.7, 0.3, 0.03));
      add(smax(d, abs(z - 0.56) - 0.05, 0.03), 4);
    }
  }
  // The rabbit faces the near left corner: p runs forward, q to its left.
  const p = -0.69 * x - 0.724 * y, q = 0.724 * x - 0.69 * y, aq = abs(q);
  if (z > 0.1) {
    add(egg(p + 0.36, q, z - 1.12, 0.7, 0.72, 0.74), 0);
    melt(egg(p + 0.56, q, z - 0.6, 0.6, 0.72, 0.56), 0.14, 0);
    melt(limb(p, q, z, 0.0, 0, 1.24, 0.3, 0, 1.12, 0.46, 0.32), 0.2, 0);
    melt(egg(p - 0.4, aq - 0.25, z - 0.92, 0.32, 0.29, 0.27), 0.05, 0);
    carve(limb(p, q, z, 0.76, 0, 1.12, 0.7, 0, 0.8, 0.02), 0.08, 0);
    add(box(p - 0.68, aq - 0.075, z - 0.7, 0.05, 0.07, 0.15, 0.03), 9);
    add(egg(p - 0.6, q, z - 1.3, 0.09, 0.11, 0.09), 8);
    add(ball(p - 0.24, aq - 0.44, z - 1.4, 0.175), 7);
    add(ball(p - 0.58, aq - 0.42, z - 0.93, 0.125), 10);
    add(egg(p - 0.12, aq - 0.66, z - 0.76, 0.2, 0.15, 0.18), 11);
    // Ears laid back along the head.
    const s = (p + 0.42) * 0.84 + (z - 1.58) * 0.54, t = (z - 1.58) * 0.84 - (p + 0.42) * 0.54, u = (aq - 0.44) * 0.93 - t * 0.36 + 0.15 * s, w = t * 0.93 + (aq - 0.44) * 0.36;
    add(egg(s, u, w - 0.02, 0.43, 0.26, 0.13), 5);
    if (material() === 5) paint(max(disc(s + 0.03, u, 0.33, 0.165), 0.02 - w), 6);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#1a181c', tooth: '#fbfaf6' } });

// --- Hot Keys Project: Berserker ----------------------------------------------------------------------------------
// The first of the fighting robots: a blade of a crest running down to a point between slit eyes, plated helmet, a
// ribbed mouth between two heavy bars, a round bolt on either side and a base cast full of machinery.

const berserkerOneCrest = [0, 0.86, 0.16, 0.78, 0.22, 0.5, 0.17, 0.0, 0, -0.24], berserkerOneEye = [0.13, -0.12, 0.23, 0.1, 0.54, 0.26, 0.55, 0.0], berserkerOneMouth = [0, -0.3, 0.44, -0.2, 0.36, -0.5, 0.22, -0.86, 0, -0.86];
const berserkerOneFace = [0, 0.1, 0.16, 0.2, 0.62, 0.3, 0.56, -0.08, 0.36, -0.12, 0.0, -0.32];
const berserkerOneHelm = [0, 0.96, 0.4, 0.86, 0.72, 0.6, 0.86, 0.24, 0.8, 0.02, 0.58, 0.24, 0.2, 0.26, 0, 0.3];

model('160efb', 'Hot Keys Project', 'Berserker', 'body crest eye face mouth base disc panel', { crest: 'body', face: 'body', mouth: 'body', base: 'body', disc: 'body', panel: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Base, its rim wavy with cast detail.
  const c = cap(x, y, z, 0.94, 0.1, 0, 0.4);
  add(c, 5);
  if (c < 0.08 && c > -0.08 && z < 0.4) swell(0.018 * sin((ax > abs(y) ? y : x) * 15 + 1) * smooth(0.02, 0.12, z));
  // Head.
  add(smax(wedge(x, y, z, 0.8, 0.26, 1.26, 0.26, 0.16), 0.26 - z, 0.05), 0);
  // Discs over the ears.
  if (ax > 0.6) {
    const e = hypot(y - 0.02, z - 0.68);
    add(smax(e - 0.26, abs(ax - 0.9) - 0.12, 0.04), 6);
    carve(max(abs(e - 0.14) - 0.03, 0.98 - ax), 0.02, 6);
  }
  if (n > 0) {
    // Helmet in overlapping plates.
    const h = poly(ax, v, berserkerOneHelm);
    add(smax(h, abs(n - 0.24) - 0.17 + 0.16 * ax * ax, 0.07), 0);
    sink(min(line(ax, v, 0.24, 0.42, 0.52, 0.56, 0.018), line(ax, v, 0.52, 0.56, 0.5, 0.82, 0.018), line(ax, v, 0.4, 0.3, 0.8, 0.42, 0.018)), 0.05, 0);
    if (material() === 0) paint(poly(ax, v, [0.3, 0.5, 0.52, 0.6, 0.48, 0.78, 0.26, 0.82]), 7);
    // Face plate and slit eyes.
    add(smax(poly(ax, v, berserkerOneFace), n - 0.35 + 0.1 * ax, 0.04), 3);
    const e = poly(ax, v, berserkerOneEye);
    carve(max(e, 0.27 - n), 0.02, 2);
    // Mouth plate in steps, with ribs below.
    const m = poly(ax, v, berserkerOneMouth);
    add(smax(m, n - 0.4 + 0.2 * ax, 0.04), 4);
    if (m < 0) sink(min(line(ax, v, 0, -0.44, 0.3, -0.38, 0.018), line(ax, v, 0, -0.54, 0.28, -0.48, 0.018), line(ax, v, 0, -0.64, 0.24, -0.58, 0.018)), 0.05, 4);
    // A heavy bar down either cheek, its outer edge notched.
    const g = line(ax, v, 0.76, 0.0, 0.4, -0.8, 0.16);
    add(smax(max(g, v - 0.06 - 0.3 * (ax - 0.76), -v - 0.86), n - 0.56 + 0.2 * ax, 0.05), 0);
    sink(max(abs(line(ax, v, 0.76, 0.0, 0.4, -0.8, 0.1)) - 0.014, 0.34 - ax), 0.03, 0);
    add(smax(rect((ax - 0.76) * 0.91 - (v + 0.5) * 0.41, (v + 0.5) * 0.91 + (ax - 0.76) * 0.41, 0.12, 0.26, 0.03), n - 0.32 + 0.06 * abs(sin(v * 20)), 0.05), 0);
    // The crest, folded along its middle, two chevrons across it.
    const k = poly(ax, v, berserkerOneCrest);
    add(smax(k, n - 0.6 + 0.4 * ax - 0.06 * smooth(-0.2, 0.5, v), 0.03), 1);
    if (k < 0) sink(min(line(ax, v, 0, 0.5, 0.2, 0.62, 0.018), line(ax, v, 0, 0.26, 0.2, 0.38, 0.018)), 0.05, 1);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#58d06c' } });

// --- Hot Keys Project: Dark Warrior -----------------------------------------------------------------------
// A dark lord's helmet set into a square key: a dome with a crest and two horns, slanted eyes under the
// brow, and a breathing mask with its grille between two bolts.

const DARKW_OPEN = [-0.2, 0.06, 0, 0.06, 0.66, 0.24, 0.79, -0.2, 0.71, -0.56, 0.42, -0.83, -0.2, -0.83];
const DARKW_HORN = [0.14, 0.12, 0.56, 0.26, 0.76, 0.6, 0.67, 1.0, 0.58, 0.98, 0.56, 0.64, 0.38, 0.42, 0.14, 0.33];
const DARKW_EYE = [0.09, -0.02, 0.62, 0.17, 0.56, -0.04, 0.4, -0.17, 0.2, -0.16];
const DARKW_GRILLE = [-0.2, -0.24, 0, -0.24, 0.09, -0.42, 0.33, -0.66, -0.2, -0.66];

model('f0b0ce66', 'Hot Keys Project', 'Dark Warrior', 'body dome horn ridge gem face grille slit eye', { dome: 'body', ridge: 'horn', gem: 'ridge', grille: 'face', slit: 'grille' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const key = wedge(x, y, z, 0.92, 0.05, 1.14, 0.24, 0.07);
  if (key > 0.8) return key - 0.58;
  add(key, 0);
  // A knob on each flank, folds of cloth at the foot.
  melt(egg(ax - 0.97, v - 0.03, n - 0.08, 0.13, 0.1, 0.13), 0.06, 0);
  if (n > 0 && v < -0.84 && dist() < 0.05) swell(0.009 * sin(x * 22));
  if (n > -0.2) {
    const open = poly(ax, v, DARKW_OPEN);
    melt(smax(egg(x, v - 0.4, n - 0.02, 0.76, 0.72, 0.56), 0.02 + 0.27 * ax - v, 0.05), 0.04, 1);
    if (v > 0) {
      raise(poly(ax, v, DARKW_HORN) - 0.015, 0.075, 2);
      raise(rect(x, v - 0.76, 0.1, 0.42, 0.02), 0.1, 3);
      if (material() === 3) sink(abs(ax - 0.04) - 0.012, 0.03, 3);
    }
    // The opening with its rim, and the mask inside.
    add(smax(abs(open - 0.03) - 0.045, abs(n - 0.22) - 0.14, 0.05), 0);
    if (n > 0) {
      carve(max(open, 0.08 - n), 0.03, 0);
      add(slab(open + 0.02, n, 0, 0.4 - 0.36 * ax - 0.1 * max(0, -0.3 - v), 0.04), 5);
      add(tube(ax, v, n, [0.66, 0.0, 0.18, 0.05, 0.58, -0.28, 0.23, 0.06, 0.5, -0.56, 0.27, 0.05]), 5);
      sink(line(ax, v, 0.42, -0.14, 0.5, -0.3, 0.014), 0.05, 5);
      carve(max(poly(ax, v, DARKW_EYE) - 0.02, 0.17 - n), 0.02, 8);
      melt(limb(ax, v, n, 0, 0.0, 0.42, 0, -0.24, 0.42, 0.06, 0.05), 0.05, 5);
      const g = poly(ax, v, DARKW_GRILLE);
      add(slab(g - 0.075, n, 0.1, 0.52 - 0.34 * ax, 0.03), 6);
      if (n > 0.2) { carve(max(g + 0.0, 0.42 - 0.34 * ax - n), 0.02, 7); add(max(abs(every(x, 5, 0.12)) - 0.03, g, n - 0.48 + 0.34 * ax), 6); }
      add(tube(ax, v, n, [0, -0.71, 0.46, 0.055, 0.4, -0.71, 0.36, 0.05]), 6);
      add(slab(disc(ax - 0.49, v + 0.69, 0.1), n, 0.1, 0.4, 0.03), 6);
      if (n > 0.3) carve(ball(ax - 0.49, v + 0.69, n - 0.42, 0.055), 0.02, 7);
      if (v > 0) add(slab(poly(ax, v, [-0.2, 0.46, 0.1, 0.46, 0.22, 0.34, 0.19, 0.18, 0.1, -0.06, -0.2, -0.06]) - 0.01, n, 0.1, 0.76 - 0.5 * ax - 0.1 * abs(v - 0.2), 0.04), 4);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1c1a20' } });

// --- Hot Keys Project: Raven --------------------------------------------------------------------------------
// An armoured robot with its visor pushed up: four round lamps on the visor, a pair of goggles below it,
// and an engine with two exhausts on either side.

const RAVEN_ARM = [-0.2, 0.28, -0.08, 0.12, 0.16, 0.14, 0.32, 0.36, 0.3, 0.46, 0.44, 0.48, 0.46, 0.6, 0.58, 0.62, 0.6, 0.76, 0.74, 0.8, 0.8, 1.1, 0.7, 1.3, 0.05, 1.14, 0.02, 1.0, -0.1, 0.96, -0.08, 0.84, -0.18, 0.8, -0.16, 0.66, -0.26, 0.62, -0.22, 0.46];

model('47d8ccbf', 'Hot Keys Project', 'Raven', 'body visor lamp goggle lens engine nose', { visor: 'body', lens: 'goggle', nose: 'engine' }, (x, y, z) => {
  const ax = abs(x);
  // s runs up the front slope, m comes out of it.
  const s = (y + 1) * 0.63 + (z - 0.12) * 0.776, m = (z - 0.12) * 0.63 - (y + 1) * 0.776;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.04, 0, 1.06), m, 0.04), 0);
  if (s < 0.3 && m > -0.1) { sink(abs(s - 0.14) - 0.014, 0.04, 0); raise(disc(ax - 0.62, s - 0.04, 0.09, 0.07), 0.05, 0); }
  // The arm the visor turns on, stepped along both edges.
  add(slab(poly(y, z, RAVEN_ARM), ax, 0.76, 1.03, 0.03), 1);
  if (ax > 0.9) { const r = hypot(y - 0.02, z - 0.34); sink(min(abs(r - 0.15) - 0.018, max(abs((y - 0.02) * 0.7 + (z - 0.34) * 0.7) - 0.018, r - 0.14)), 0.05, 1); sink(min(line(y, z, 0.18, 0.62, 0.36, 1.02, 0.016), line(y, z, 0.36, 1.02, 0.6, 1.06, 0.016)), 0.04, 1); }
  // The visor, tipped a little towards the front.
  const p = (y - 0.42) * 0.94 + (z - 1.2) * 0.34, q = (z - 1.2) * 0.94 - (y - 0.42) * 0.34;
  if (z > 0.8 && y > -0.4) {
    add(slab(max(rect(x, p, 0.9, 0.42, 0.04), ax * 0.6 + abs(p) * 0.8 - 0.78), q, -0.3, 0.08, 0.03), 1);
    if (q > 0) {
      carve(max(rect(x, p + 0.42, 0.13, 0.13, 0.02), 0.0 - q), 0.02, 1);
      sink(min(line(ax, p, 0.13, -0.26, 0.3, -0.05, 0.016), line(ax, p, 0, -0.05, 0.3, -0.05, 0.016)), 0.04, 1);
    }
    for (const [a, b, r] of [[0.56, -0.14, 0.26], [0.27, 0.2, 0.135]]) {
      const d = hypot(ax - a, p - b);
      add(slab(d - r, q, 0, 0.17, 0.03), 2);
      add(slab(d - r * 0.68, q, 0, 0.23, 0.02), 2);
      if (q > 0.12) carve(max(abs(d - r * 0.36) - 0.02, 0.19 - q), 0.01, 2);
    }
  }
  if (m > -0.3) {
    // Goggles looking up at you.
    const f = (y + 0.3) * 0.86 + (z - 1.01) * 0.5, g = (z - 1.01) * 0.86 - (y + 0.3) * 0.5, d = hypot(ax - 0.47, f);
    add(slab(d - 0.34, g, -0.3, 0.2, 0.04), 3);
    if (g > 0) carve(max(d - 0.255, 0.1 - g), 0.02, 4);
    // Engine: a crested block with a pointed boss, and the exhausts.
    for (const [h, k, e] of [[0.36, 0.13, 0.78], [0.67, 0.17, 0.84]]) {
      add(limb(ax, s, m, 0.2, h, k, e, h, k, 0.165), 5);
      if (material() === 5 && ax > 0.6) sink(max(abs(ax - e + 0.05) - 0.018, abs(s - h) - 0.17), 0.04, 5);
    }
    add(slab(poly(ax, s, [-0.2, 0.16, 0.16, 0.16, 0.3, 0.36, 0.36, 0.74, 0.22, 1.06, -0.2, 1.06]), m, 0, 0.47 - 0.55 * max(0, ax - 0.1) - 0.3 * max(0, s - 0.7), 0.03), 5);
    add(egg(x, s - 0.42, m - 0.42, 0.15, 0.3, 0.13), 6);
    if (m > 0.4) sink(abs(s - 0.36) - 0.018, 0.05, 6);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Hunger Work Studio: Hindsight ------------------------------------------------------------------------
// A screaming face whose skull has been swapped for a great hexagonal nut with a glass eye in it, held in
// place by the man's own hands.

model('9f073c2', 'Hunger Work Studio', 'Hindsight', 'body hand nut glass eye mouth tooth', { hand: 'body', tooth: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.1, 1.14, 0.42, 0.12), 0);
  paint(max(-0.3 - y + 0.25 * (1 - z), 0.5 - ax), 1);
  if (ax > 0.7 && y > -0.3 && dist() < 0.05) swell(0.022 * sin(y * 15 + 2 * sin(z * 4)) * smooth(0.1, 0.4, z));
  if (n > 0 && v < 0.35) {
    // Nose between two deep folds, cheeks pulled back.
    melt(limb(x, v, n, 0, 0.0, 0.42, 0, -0.36, 0.58, 0.09, 0.15), 0.1, 0);
    melt(egg(ax - 0.17, v + 0.4, n - 0.48, 0.12, 0.1, 0.12), 0.05, 0);
    melt(tube(ax, v, n, [0.2, -0.3, 0.46, 0.05, 0.5, -0.5, 0.44, 0.07, 0.66, -0.88, 0.3, 0.07]), 0.07, 0);
    melt(tube(ax, v, n, [0.58, -0.34, 0.38, 0.05, 0.78, -0.54, 0.3, 0.05, 0.86, -0.88, 0.16, 0.05]), 0.06, 0);
    // Eyes torn wide open, the brows knotted between them.
    carve(egg(ax - 0.47, v + 0.07, n - 0.56, 0.3, 0.2, 0.17), 0.05, 0);
    add(egg(ax - 0.47, v + 0.08, n - 0.36, 0.215, 0.145, 0.16), 4);
    melt(tube(ax, v, n, [0.09, -0.06, 0.5, 0.06, 0.24, 0.1, 0.48, 0.06, 0.46, 0.17, 0.46, 0.055, 0.68, 0.1, 0.38, 0.05, 0.82, -0.06, 0.28, 0.045]), 0.03, 0);
    add(tube(ax, v, n, [0.25, -0.17, 0.44, 0.03, 0.46, -0.25, 0.46, 0.038, 0.7, -0.15, 0.36, 0.03]), 0);
    if (n > 0.2) sink(min(line(ax, v, 0.04, 0.16, 0.05, -0.02, 0.016), line(ax, v, 0.62, -0.3, 0.82, -0.42, 0.014), line(ax, v, 0.42, -0.35, 0.6, -0.62, 0.016), line(ax, v, 0.72, -0.2, 0.86, -0.26, 0.014)), 0.06, 0);
    // The mouth, wide open, a row of teeth along the bottom.
    carve(max(rect(x, v + 0.76, 0.46, 0.15, 0.13), 0.12 - n), 0.05, 5);
    add(tube(ax, v, n, [0, -0.6, 0.48, 0.05, 0.3, -0.61, 0.44, 0.05, 0.5, -0.74, 0.36, 0.05]), 0);
    add(egg(every(x, 5, 0.17), v + 0.89, n - 0.3, 0.085, 0.1, 0.09), 6);
  }
  if (z > 0.6 && y > -0.6) {
    // The nut, one corner to the front.
    const w = y - 0.34, hex = max(ax, ax * 0.5 + abs(w) * 0.866) - 0.535, r = hypot(x, w);
    add(slab(hex, z, 0.8, 1.34, 0.02), 2);
    carve(max(r - 0.42, 1.2 - z), 0.02, 2);
    add(egg(x, w, z - 1.18, 0.4, 0.4, 0.2), 3);
    // Four fingers on either side.
    const i = clamp(round((y - 0.36) / 0.27 + 0.5), -1, 2), b = 0.36 + (i - 0.5) * 0.27;
    melt(tube(ax, y, z, [1.0, b, 0.55, 0.12, 0.9, b, 1.02, 0.135, 0.78, b + 0.01, 1.2, 0.125, 0.62, b * 0.8 + 0.08, 1.26, 0.1]), 0.03, 1);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Hunger Work Studio: SkEarleton (Fraktal Kaps x HWS) -----------------------------------------------------
// Earl in his dungarees and bow tie, his square head split down the middle: moustache on the left, bare skull on
// the right. One hand wears a black glove, the other is bones.

const EARL_BROW = [-0.94, 0.94, 0, 0.94, 0, 0.36, -0.72, 0.42, -0.76, 0.82];
const EARL_SKULL = [0, 1.02, 0.86, 1.0, 0.98, 0.72, 0.94, 0.2, 1.0, 0.06, 0.9, -0.12, 0.86, -0.72, 0.7, -0.92, 0.36, -0.86, 0.1, -1.04, 0, -1.02];

model('9557018a', 'Hunger Work Studio', 'SkEarleton (Fraktal Kaps x HWS)', 'body hood skin eye stache tooth skull socket glove bone', { skin: 'body', eye: 'skin', skull: 'tooth', glove: 'stache', bone: 'skull', socket: 'stache' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  const u = (x + 0.02) / 0.82, w = (v - 0.27) / 0.73;
  begin();
  // Corduroy sides.
  add(wedge(x, y, z, 0.94, 0.08, 1.12, 0.12, 0.08), 0);
  if (dist() < 0.05 && ax > abs(y) && n < 0.05) swell(0.014 * sin((y + 0.25 * z) * 24));
  if (n > -0.2) {
    if (v < -0.3) {
      // Bib and collar, buttons at the corners.
      raise(max(v + 0.6 - 0.5 * ax, -v - 0.92, ax - 0.7), 0.03, 0);
      raise(max(abs(v + 0.64 - 0.5 * ax) - 0.03, ax - 0.72), 0.06, 0);
      raise(disc(ax - 0.8, v + 0.78, 0.075), 0.05, 0);
      add(egg(ax - 0.14, v + 0.63, n - 0.28, 0.16, 0.09, 0.1), 4);
      raise(disc(x, v + 0.79, 0.045), 0.05, 0);
      // Glove and bones.
      add(egg(x + 0.44, v + 0.88, n - 0.2, 0.17, 0.13, 0.12), 8);
      add(limb(x, v, n, -0.5, -0.84, 0.22, -0.5, -0.68, 0.22, 0.07, 0.06), 8);
      add(limb(x, v, n, -0.4, -0.86, 0.22, -0.28, -0.84, 0.22, 0.09, 0.07), 8);
      for (let i = 0; i < 3; i++) { add(limb(x, v, n, 0.34, -0.93 + 0.115 * i, 0.24, 0.46, -0.93 + 0.115 * i, 0.26, 0.05), 9); add(limb(x, v, n, 0.55, -0.92 + 0.115 * i, 0.26, 0.66, -0.9 + 0.1 * i, 0.22, 0.045), 9); }
    }
    // The head: a slab with the hood round its edge.
    add(smax(rect(u, w, 1, 1, 0.12) * 0.75, abs(n - 0.16) - 0.26, 0.08), 1);
    melt(egg(u + 1.02, w + 0.1, n - 0.2, 0.17, 0.26, 0.2) * 0.75, 0.04, 1);
    if (n > 0.2) {
      if (u < 0.1) {
        const cut = u + 0.01;
        // The peak of his cap, then the lid over a round eye.
        raise(max(rect(u + 0.34, w - 0.1, 0.44, 0.78, 0.12), cut) * 0.75, 0.05, 2);
        raise(max(rect(u + 0.36, w - 0.6, 0.38, 0.27, 0.12), cut) * 0.75, 0.09, 2);
        add(egg(u + 0.32, w - 0.2, n - 0.47, 0.21, 0.155, 0.13) * 0.75, 3);
        if (n > 0.5) paint(disc(u + 0.3, w - 0.19, 0.075, 0.08), 4);
        add(limb(u, w, n, -0.66, 0.37, 0.48, -0.06, 0.4, 0.52, 0.055) * 0.75, 2);
        // Jaw first, then the teeth and the moustache over them.
        add(max(limb(u, w, n, -0.68, -0.72, 0.46, 0.1, -0.74, 0.5, 0.17), cut) * 0.75, 2);
        add(max(box(u + 0.29, w + 0.41, n - 0.53, 0.3, 0.16, 0.16, 0.05), cut) * 0.75, 5);
        if (material() === 5) sink((abs(u + 0.35) - 0.01) * 0.75, 0.03, 5, 0.01);
        add(max(tube(u, w, n, [-0.8, -0.0, 0.48, 0.07, -0.5, -0.13, 0.58, 0.115, -0.2, -0.07, 0.6, 0.12, 0, -0.1, 0.6, 0.12]) + 0.012 * sin(w * 50), cut) * 0.75, 4);
      }
      // The skull half.
      raise(poly(u, w, EARL_SKULL) * 0.75, 0.2, 6, 0.07);
      if (u > -0.1) {
        melt(limb(u, w, n, 0.12, 0.62, 0.56, 0.84, 0.6, 0.52, 0.08, 0.1) * 0.75, 0.05, 6);
        melt(limb(u, w, n, 0.66, 0.02, 0.58, 0.98, 0.04, 0.48, 0.1, 0.08) * 0.75, 0.05, 6);
        carve(max(rect(u - 0.4, w - 0.34, 0.23, 0.19, 0.06) * 0.75, 0.4 - n), 0.05, 7);
        carve(max(poly(u, w, [0, 0.26, 0.08, 0.0, 0, -0.02]) * 0.75, 0.45 - n), 0.02, 7);
        // Teeth in two rows, the jaw hooked round behind them.
        carve(max(line(u, w, 0.6, -0.2, 0.62, -0.6, 0.055) * 0.75, 0.34 - n), 0.02, 7);
        add(box(u - 0.25, w + 0.47, n - 0.57, 0.245, 0.33, 0.13, 0.04) * 0.75, 6);
        if (abs(w + 0.47) < 0.33 && u < 0.5) sink(min(abs(w + 0.48) - 0.016, abs(abs(u - 0.25) - 0.085) - 0.01) * 0.75, 0.03, 6, 0.01);
        sink(line(u, w, 0.3, 0.98, 0.46, 0.78, 0.014) * 0.75, 0.04, 6);
      }
    }
  }
  return max(dist(), -z);
}, { step: 0.55 });

// --- Noob Studio: OG Dead Kitty and Evil Kitty ----------------------------------------------------------------
// The first dead kitty: one half a smooth cat, the other a hollow with her skull lying in it. The evil one has
// grown a horn, and her eye has turned into a spiral.

const undeadStar = Array.from({ length: 10 }, (_, i) => { const r = i % 2 ? 0.072 : 0.165, a = (i * PI) / 5 + 0.1; return [r * sin(a), r * cos(a)]; }).flat();

const undeadKitty = (x, y, z, ax, v, n, skull, hole) => {
  add(smax(wedge(x, y, z, 0.94, 0.24, 1.14, 0.34, 0.24), hypot(x * 0.68, (v + 0.06) * 0.68, (n + 0.24) * 0.9) - 1.0, 0.2), 0);
  if (n > -0.5) melt(box(x, v + 0.02, n - 0.02, 0.96, 0.88, 0.4, 0.3) - 0.04 * (1 - x * x) * (1 - v * v), 0.1, 0);
  if (v > 0) melt(limb(ax, v, n, 0.66, 0.6, 0.08, 0.85, 1.0, 0.06, 0.26, 0.07), 0.1, 0);
  if (n < -0.1 || dist() > 0.35 || x < -0.2) return;
  // The hollow, then the skull: brow, cheek and a block of teeth.
  sink(smax(rect(x - 0.36, v + 0.02, 0.62, 0.84, 0.36), -0.08 - x, 0.03), 0.1, 0);
  const dome = smax(disc(x - 0.28, v - 0.1, 0.68, 0.76), -0.04 - x, 0.05);
  const s = smin(smin(dome, disc(x - 0.62, v + 0.42, 0.31, 0.38), 0.12), rect(x - 0.13, v + 0.62, 0.17, 0.17, 0.06), 0.03);
  raise(s, 0.09, skull, 0.06);
  if (material() !== skull) return;
  carve(egg(x - 0.46, v - 0.14, n - 0.52, 0.2, 0.22, 0.15), 0.02, hole);
  carve(egg(x - 0.1, v + 0.18, n - 0.55, 0.085, 0.115, 0.16), 0.02, hole);
};

/** Two rows of teeth at the lower left of the skull. */
const undeadTeeth = (x, v, n, m) => {
  const a = x - 0.13, b = v + 0.62;
  if (abs(a) > 0.4 || abs(b) > 0.4) return;
  add(box(every(a, 3, 0.13), abs(b) - 0.085, n - 0.42, 0.06, 0.08, 0.15, 0.03), m);
};

const undeadBow = (x, v, n, bow, knot) => {
  const p = (x - 0.62) * 0.86 - (v - 0.74) * 0.51, q = (v - 0.74) * 0.86 + (x - 0.62) * 0.51, ap = abs(p), N = n - 0.44 + 0.25 * p;
  if (hypot(p, q) > 0.8) return 9;
  add(smax(smax(ap - 0.46, abs(q) - 0.08 - 0.46 * ap, 0.22), abs(N) - 0.15, 0.1) * 0.9, bow);
  carve(limb(ap, q, N, 0.14, 0, 0.18, 0.26, 0.0, 0.19, 0.03, 0.05), 0.05, bow);
  if (knot !== undefined) add(slab(hypot(p, q) - 0.13, N, 0, 0.23, 0.04), knot);
  return N;
};

model('f43cb2f', 'Noob Studio', 'OG Dead Kitty', 'body ear skull bow knot eye pupil star nose whisker tear hollow', { hollow: 'skull', ear: 'body', knot: 'bow', pupil: 'eye', nose: 'eye', whisker: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  undeadKitty(x, y, z, ax, v, n, 2, 11);
  if (v > 0.6) paint(hypot(ax - 0.86, v - 1.0, n - 0.08) - 0.27, 1);
  if (n > -0.1 && dist() < 0.4) {
    if (x > -0.1) {
      undeadTeeth(x, v, n, 2);
      raise(smin(disc(x - 0.4, v + 0.24, 0.085, 0.1), line(x, v, 0.4, -0.14, 0.42, -0.06, 0.015), 0.1), 0.06, 10);
      sink(min(line(x, v, 0.52, -0.3, 0.68, -0.5, 0.014), line(x, v, 0.7, -0.33, 0.54, -0.44, 0.014)), 0.04, 2);
    }
    if (x < 0.0) {
      const e = hypot(x + 0.55, v - 0.26);
      raise(e - 0.125, 0.07, 5, 0.05);
      raise(e - 0.075, 0.09, 6);
      raise(poly(x + 0.55, v + 0.08, undeadStar) - 0.012, 0.055, 7);
      raise(max(disc(x + 0.12, v + 0.06, 0.13, 0.12), x + 0.125), 0.08, 8, 0.06);
      raise(min(line(x, v, -0.96, 0.27, -0.77, 0.28, 0.042), line(x, v, -1.0, 0.03, -0.78, 0.09, 0.042), line(x, v, -1.0, -0.22, -0.78, -0.12, 0.042)), 0.05, 9);
    }
  }
  undeadBow(x, v, n, 3, 4);
  return dist();
}, { step: 0.65 });

model('9c9ffa43', 'Noob Studio', 'Evil Kitty', 'body skull horn bow knot eye pupil star nose whisker curl tear hollow', { hollow: 'skull', horn: 'bow', knot: 'skull', eye: 'skull', nose: 'skull', star: 'bow', whisker: 'bow', pupil: 'bow', tear: 'curl' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  undeadKitty(x, y, z, ax, v, n, 1, 12);
  if (n > -0.1 && dist() < 0.4) {
    if (x > -0.1) {
      undeadTeeth(x, v, n, 1);
      const r = hypot(x - 0.42, v - 0.12);
      raise(r - 0.21, 0.09, 10);
      if (material() === 10 && r < 0.22) { let a = atan2(v - 0.12, x - 0.42) / (2 * PI); a -= floor(a); let k = (r - 0.02) / 0.085 - a; k -= round(k); sink(max(abs(k) * 0.085 - 0.016, r - 0.17), 0.06, 10); }
      raise(smin(disc(x - 0.45, v + 0.28, 0.08, 0.09), line(x, v, 0.45, -0.2, 0.46, -0.1, 0.015), 0.1), 0.06, 11);
      sink(min(line(x, v, 0.58, -0.3, 0.72, -0.44, 0.012), line(x, v, 0.72, -0.28, 0.58, -0.42, 0.012)), 0.04, 1);
    }
    if (x < 0.05) {
      const e = hypot(x + 0.53, v - 0.24);
      raise(e - 0.155, 0.06, 5, 0.05);
      raise(hypot(x + 0.55, v - 0.25) - 0.095, 0.085, 6);
      raise(poly(x + 0.55, v + 0.13, undeadStar) - 0.014, 0.06, 7);
      raise(max(disc(x + 0.12, v + 0.1, 0.15, 0.15), x + 0.125), 0.08, 8, 0.06);
      raise(min(line(x, v, -0.96, 0.2, -0.78, 0.22, 0.048), line(x, v, -1.0, -0.04, -0.79, 0.02, 0.048), line(x, v, -1.0, -0.29, -0.79, -0.19, 0.048)), 0.05, 9);
    }
  }
  // The horn stands in front of her ear.
  if (x < 0) add(limb(x, v, n, -0.32, 0.66, 0.32, -0.4, 1.14, 0.6, 0.2, 0.02) * 0.92, 2);
  const N = undeadBow(x, v, n, 3);
  if (N < 1) {
    // A little skull for a knot, dents in the ribbon.
    const p = (x - 0.62) * 0.86 - (v - 0.74) * 0.51, q = (v - 0.74) * 0.86 + (x - 0.62) * 0.51;
    if (material() === 3 && N > 0.05) sink(abs(disc(abs(p) - 0.31, q, 0.1, 0.09)) - 0.014, 0.04, 3);
    add(egg(x - 0.6, v - 0.76, N - 0.16, 0.13, 0.12, 0.12), 4);
    add(box(x - 0.6, v - 0.65, N - 0.16, 0.07, 0.06, 0.1, 0.03), 4);
    carve(egg(abs(x - 0.6) - 0.055, v - 0.75, N - 0.28, 0.034, 0.036, 0.05), 0.01, 3);
  }
  return dist();
}, { step: 0.65 });

// --- Noob Studio: ExtraMew -------------------------------------------------------------------------------------
// Somebody small in a cat suit, leaning out of the key on two white paws: goggles pushed up on the hood, eyes
// squeezed shut, and a bow with a bell under the chin.

const mewFringe = [-0.74, -0.3, -0.7, 0.05, -0.4, 0.32, 0, 0.38, 0.44, 0.3, 0.72, 0.02, 0.74, -0.32, 0.62, -0.18, 0.56, -0.02, 0.36, 0.06, 0.24, -0.02, 0.1, -0.06, -0.02, -0.02, -0.2, -0.12, -0.36, -0.08, -0.48, -0.2, -0.58, -0.18];

model('b29f4ff6', 'Noob Studio', 'ExtraMew', 'body ear face hair ink blush muzzle nose goggle lens strap paw bow bell badge heart', { nose: 'bow', strap: 'goggle', lens: 'ear', heart: 'bow', badge: 'goggle', blush: 'bow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.24, 1.14, 0.3, 0.22), 0);
  if (ax > 0.8 && x > 0) {
    // A heart in a ring on the flank.
    const r = hypot(y - 0.3, z - 0.55);
    raise(r - 0.28, 0.03, 14);
    raise(r - 0.2, 0.035, 0);
    raise(min(disc(abs(y - 0.3) - 0.065, z - 0.6, 0.08), poly(abs(y - 0.3), z - 0.55, [-0.1, 0.05, 0.13, 0.02, 0, -0.16])), 0.05, 15);
  }
  if (n > -0.5) {
    melt(egg(x, v - 0.02, n - 0.08, 0.92, 0.88, 0.5), 0.14, 0);
    if (v > 0.3) {
      // Ears.
      const p = ax - 0.66 - 0.2 * (v - 0.7), q = v - 0.72, e = smax((abs(p) - 0.25 * (1 - q / 0.42)) * 0.83, -q - 0.12, 0.1);
      melt(smax(e, abs(n - 0.22) - 0.13, 0.09), 0.05, 0);
      paint(max(e + 0.06, 0.24 - n), 1);
      // The hood has a cat's face of its own.
      if (n > 0.2) {
        add(egg(ax - 0.09, v - 0.52, n - 0.57, 0.12, 0.09, 0.08), 6);
        add(egg(x, v - 0.6, n - 0.6, 0.065, 0.05, 0.07), 7);
        add(egg(x, v - 0.43, n - 0.58, 0.065, 0.06, 0.06), 5);
        raise(disc(ax - 0.27, v - 0.62, 0.06), 0.03, 4);
        raise(min(line(ax, v, 0.36, 0.72, 0.46, 0.76, 0.024), line(ax, v, 0.3, 0.8, 0.36, 0.88, 0.024)), 0.02, 1);
        raise(rect(x, v - 0.88, 0.24, 0.05, 0.03), 0.05, 10);
      }
    }
    if (n > 0) {
      // Goggles, on a strap that runs down the side.
      const g = hypot(ax - 0.6, v - 0.47);
      raise(limb(ax, v, 0, 0.72, 0.36, 0, 0.9, 0.12, 0, 0.09), 0.07, 10);
      add(smax(g - 0.21, abs(n - 0.36) - 0.18, 0.06), 8);
      carve(max(g - 0.135, 0.44 - n), 0.03, 9);
      // The window with the face in it.
      const f = disc(x, v + 0.16, 0.76, 0.5);
      carve(max(f, 0.2 - n), 0.08, 0);
      add(smax(disc(x, v + 0.16, 0.76, 0.5), abs(n - 0.24) - 0.28 + 0.12 * x * x, 0.08), 2);
      if (material() === 2) {
        raise(poly(x, v, mewFringe) - 0.01, 0.075 + 0.02 * sin((x + 0.5 * v) * 22), 3, 0.05);
        raise(min(line(ax, v, 0.46, -0.13, 0.25, -0.25, 0.042), line(ax, v, 0.25, -0.25, 0.47, -0.35, 0.042)), 0.025, 4);
        raise(min(line(ax, v, 0, -0.44, 0.09, -0.5, 0.028), line(ax, v, 0.09, -0.5, 0.18, -0.44, 0.028)), 0.025, 4);
        if (material() === 2) paint(disc(ax - 0.47, v + 0.46, 0.085, 0.06), 5);
      }
    }
    // Sleeves and paws.
    add(limb(ax, v, n, 0.8, -0.6, 0.05, 0.86, -0.76, 0.42, 0.26, 0.23), 0);
    add(egg(ax - 0.88, v + 0.8, n - 0.6, 0.23, 0.2, 0.2), 11);
    if (material() === 11 && n > 0.6) sink(abs(ax - 0.88 - 0.0) < 0.3 ? min(line(ax, v, 0.81, -0.8, 0.8, -1.0, 0.013), line(ax, v, 0.95, -0.8, 0.96, -1.0, 0.013)) : 9, 0.04, 11);
    // Bow and bell.
    if (v < -0.5) {
      add(smax(smax(ax - 0.5, abs(v + 0.8) - 0.07 - 0.26 * ax, 0.1), abs(n - 0.52 + 0.15 * ax) - 0.09, 0.08), 12);
      add(ball(x, v + 0.86, n - 0.62, 0.165), 13);
      if (n > 0.6 && ax < 0.17) sink(min(abs(v + 0.84) - 0.013, max(ax - 0.014, v + 0.86)), 0.04, 13);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { ink: '#1b191d', muzzle: '#f6f3ee', paw: '#f6f3ee' } });

// --- Phage Caps: Rubbreh and Hold This --------------------------------------------------------------------------
// The tall Phage blank twice more. One has the rubber dome out of a cheap keyboard cast into its clear top,
// the other a big black L, underlined.

model('898b93f3', 'Phage Caps', 'Rubbreh', 'body rubber cup hole', { cup: 'rubber', hole: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.05, 0.04, 1.12), 0);
  if (z > 0.7) {
    const w = y - 0.02, r = hypot(x, w), t = hypot(x, w - 0.06);
    // The skirt of the dome, which shows through the resin below the edge of the top as well.
    paint(max(min(disc(x, z - 1.04, 0.54, 0.19), disc(y - 0.02, z - 1.04, 0.52, 0.17)), z - 1.03), 1);
    carve(max(r - 0.67, 0.98 - z), 0.02, 0);
    add(max(r - 0.66, z - 1.0 - 0.16 * smooth(0.6, 0.36, r)), 1);
    add(slab(t - 0.36, z, 0.9, 1.25, 0.05), 2);
    carve(max(t - 0.245, 1.04 - z), 0.03, 3);
  }
  return dist();
}, { step: 0.7 });

model('32ca65bf', 'Phage Caps', 'Hold This', 'body legend', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.09, 1.12), 0);
  if (z > 0.95) {
    const w = y - 0.04;
    sink(abs(rect(x, w, 0.6, 0.6, 0.1)) - 0.012, 0.02, 0);
    paint(min(rect(x + 0.19, w - 0.08, 0.1, 0.38, 0.01), rect(x - 0.04, w + 0.21, 0.33, 0.09, 0.01), rect(x - 0.03, w + 0.43 + 0.04 * x, 0.32, 0.04, 0.01)), 1);
  }
  return dist();
}, { step: 0.8, defaults: { legend: '#1d1b22' } });

// --- Phage Caps: Descent ------------------------------------------------------------------------------
// The tall Phage blank with a raised lip at the back. A two-armed spiral winds down into the clear pane on top.

model('85f3d1ba', 'Phage Caps', 'Descent', 'body top spiral groove', { top: 'body', spiral: 'top', groove: 'spiral' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.71, 0.05, 0.07, 1.12), 0);
  if (z > 0.8) {
    melt(limb(abs(x), y, z, 0, 0.7, 1.08, 0.5, 0.7, 1.09, 0.07), 0.08, 0);
    const p = (0.02 - x) * 0.96, q = y - 0.06, r = hypot(p, q);
    paint(max(rect(x, y - 0.02, 0.6, 0.61, 0.1), 0.98 - z), 1);
    if (r < 0.6 && z > 0.95) {
      const a = atan2(q, p) / (2 * PI);
      // The outline wavers where the arms end.
      paint(r - 0.42 - 0.03 * sin(a * 4 * PI + 0.6), 2);
      const t = r / 0.24 - a + 0.06, w = (t - round(t)) * 0.24;
      sink(max(abs(w) - 0.045, r - 0.43, 0.05 - r), 0.09, 3, 0.03);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Phage Caps: Glutton ------------------------------------------------------------------------------
// A one-eyed glutton with a crater in its forehead, folds of skin at the temples, and five big teeth that hang over its chin.

const GLUTTON_TEETH = [[-0.62, -0.46, 0.38, 0.15, 0.19, 0.3], [-0.33, -0.44, 0.52, 0.155, 0.21, 0.1], [-0.03, -0.4, 0.58, 0.14, 0.21, -0.05], [0.26, -0.43, 0.54, 0.14, 0.19, -0.15], [0.56, -0.47, 0.4, 0.15, 0.18, -0.3]];
const GLUTTON_PITS = [[-0.44, -0.08, 0.5, 0.07], [-0.32, -0.16, 0.54, 0.055], [-0.52, -0.2, 0.46, 0.05], [0.42, -0.14, 0.5, 0.06], [0.66, -0.12, 0.38, 0.085], [-0.78, -0.24, 0.28, 0.08], [0.5, 0.0, 0.48, 0.045]];

model('28070115', 'Phage Caps', 'Glutton', 'body eye tooth pit', { eye: 'body', tooth: 'body', pit: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.3, 1.26, 0.28, 0.34), hypot((x ** 4 * 0.5 + max(0, v + 0.1) ** 4 * 0.62) ** 0.25, n * 0.4) - 0.88, 0.26), 0);
  if (dist() > 0.55) return dist() - 0.36;
  // Forehead and upper jaw stand out over a plain chin.
  melt(egg(x, v - 0.55, n - 0.12, 0.7, 0.5, 0.4), 0.16, 0);
  melt(tube(ax, v, n, [0, -0.24, 0.3, 0.26, 0.5, -0.28, 0.2, 0.22, 0.82, -0.3, 0.0, 0.2]), 0.14, 0);
  if (v > -0.5 && dist() < 0.06) swell(0.09 * smooth(-0.5, -0.3, v) * (noise(x * 4, v * 4, n * 4, 9) - 0.5));
  if (n > 0.1) {
    // Loose skin at the temples, hanging in two short folds.
    melt(tube(ax, v, n, [0.5, 0.46, 0.4, 0.06, 0.66, 0.38, 0.36, 0.1, 0.78, 0.2, 0.26, 0.07]), 0.05, 0);
    melt(tube(ax, v, n, [0.46, 0.26, 0.4, 0.05, 0.6, 0.14, 0.38, 0.09, 0.76, 0.02, 0.24, 0.06]), 0.05, 0);
    melt(hypot(disc(x - 0.05, v - 0.64, 0.36, 0.3), n - 0.48) - 0.09, 0.08, 0);
    carve(egg(x - 0.05, v - 0.64, n - 0.6, 0.32, 0.27, 0.3), 0.05, 0);
    melt(tube(ax, v, n, [0, 0.35, 0.54, 0.08, 0.28, 0.28, 0.46, 0.08, 0.4, 0.1, 0.38, 0.07]), 0.06, 0);
    carve(egg(x + 0.02, v - 0.14, n - 0.56, 0.3, 0.2, 0.28), 0.05, 3);
    add(egg(x + 0.03, v - 0.13, n - 0.48, 0.19, 0.18, 0.19), 1);
    for (const [a, c, h, r] of GLUTTON_PITS) carve(ball(x - a, v - c, n - h, r), 0.04, 3);
    for (const [a, c, h, p, q, t] of GLUTTON_TEETH) {
      const u = (x - a) + t * (v - c), w = v - c;
      add(egg(u * (1 + 0.9 * max(0, w)), w, n - h, p, q, 0.13), 2);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Clack Factory: Birds ------------------------------------------------------------------------------
// The head of an eagle lying across a low key, screaming to the left. Its beak and its ruff of feathers reach past the edge.

const birdsHead = [-0.42, 0.42, -0.62, 0.7, -0.34, 0.98, 0.12, 1.12, 0.62, 1.02, 0.94, 0.66, 1.04, 0.14, 1.0, -0.4, 0.84, -0.84, 0.5, -0.64, 0.24, -0.5, 0.0, -0.26, 0.02, 0.1];
const birdsBeak = [-0.08, 0.36, -0.4, 0.6, -0.64, 0.6, -0.88, 0.44, -1.04, 0.1, -1.04, -0.38, -0.86, -0.16, -0.72, 0.04, -0.46, 0.14, 0.04, 0.12];
const birdsJaw = [0.1, 0.08, 0.06, -0.22, -0.26, -0.56, -0.66, -0.66, -0.48, -0.42, -0.14, -0.18];

model('b6934db0', 'Clack Factory', 'Birds', 'body head beak tongue eye pupil mouth', { head: 'body', beak: 'body', tongue: 'beak', pupil: 'eye', mouth: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.73, 0.06, 0.02, 0.86), 0);
  if (z < 0.4) return dist();
  const u = x + 0.3, w = y - 0.22, a = atan2(w, u), r = hypot(u, w);
  const f = scales(a + 0.05 * sin(r * 9), -r + 0.05 * sin(a * 7), 0.15, 0.36) + 0.22 * sin(a * 41 + 4 * noise(x * 3, y * 3, 1, 3));
  // Head: a flat dome with a ragged edge.
  const edge = poly(x, y, birdsHead) + (r > 0.7 ? 0.09 * abs(sin(a * 10.5)) - 0.03 : 0);
  add(smax(edge, max(z - 1.36 + 0.24 * ((x - 0.2) ** 2 + (y - 0.36) ** 2), 0.66 - z), 0.24), 1);
  if (material() === 1 && dist() < 0.06) swell(0.075 * smooth(0.28, 0.6, r) * (f - 0.5));
  if (x < 0.5) {
    add(max(rect(x + 0.2, y + 0.06, 0.24, 0.26, 0.1), abs(z - 0.86) - 0.08), 6);
    add(smax(poly(x, y, birdsJaw), abs(z - 0.98) - 0.13, 0.12), 2);
    add(tube(x, y, z, [0.0, 0.0, 1.0, 0.075, -0.3, -0.08, 1.1, 0.085, -0.56, -0.26, 1.06, 0.06]), 3);
    add(smax(poly(x, y, birdsBeak), abs(z - 1.0 - 0.1 * smooth(-1, -0.4, x)) - 0.2, 0.2), 2);
    carve(egg(x + 0.44, y - 0.46, z - 1.34, 0.08, 0.04, 0.1), 0.03, 2);
    // A heavy brow over the eye.
    carve(egg(x - 0.02, y - 0.48, z - 1.36, 0.19, 0.13, 0.12), 0.05, 1);
    add(egg(x - 0.02, y - 0.47, z - 1.27, 0.115, 0.105, 0.1), 4);
    paint(max(hypot(x + 0.02, y - 0.48) - 0.062, 1.29 - z), 5);
    melt(limb(x, y, z, -0.24, 0.47, 1.28, 0.24, 0.66, 1.31, 0.055, 0.07), 0.07, 1);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#d8d020' } });

// --- Clack Factory: DarkSide ---------------------------------------------------------------------------
// A dark lord's helmet: a smooth dome that flares into a skirt, two bulging lenses and a barred triangle for a mouth.

model('ba6360d6', 'Clack Factory', 'DarkSide', 'body mask lens grille slot tip', { mask: 'body', lens: 'body', grille: 'mask', slot: 'grille', tip: 'mask' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A skirt that flares at the back and sides, wings beside the face, the dome on top.
  const w = 0.84 + 0.22 * smooth(0.8, 0.05, z);
  add(smax(smax(rect(x, y, w, w, 0.34), z - 0.82, 0.3), n - 0.2, 0.2), 0);
  if (dist() > 1.0) return dist() - 0.75;
  melt(smax(smax(ax - 0.8 - 0.22 * smooth(0.3, -0.75, v), n - 0.4 + 0.1 * ax, 0.2), max(v - 0.3, -0.3 - n, -0.98 - y, -0.02 - z), 0.1), 0.1, 0);
  melt(egg(x, v - 0.3, n + 0.02, 0.86, 0.8, 0.76), 0.1, 0);
  if (n > 0) {
    // Ridge along the crown.
    if (v > 0.5 && dist() < 0.05) swell(0.035 * smooth(0.1, 0.07, ax));
    const wide = 0.66 + 0.25 * smooth(0.3, -0.8, v), open = max(ax - wide, hypot(ax, max(0, v - 0.02)) - 0.64);
    melt(smax(hypot(open - 0.04, n - 0.52 + 0.14 * smooth(0, -0.9, v) + 0.14 * ax) - 0.075, -0.98 - y, 0.05), 0.08, 0);
    carve(max(open, 0.14 - n), 0.05, 0);
    if (open < 0.12) {
      // Mask: the cheeks slope back from the mouth.
      add(smax(egg(x, v + 0.0, n, 0.8, 0.76, 0.44), open + 0.02, 0.06), 1);
      melt(smax(poly(ax, v, [0, 0.16, 0.12, 0.08, 0.7, -0.14, 0.5, -0.6, 0.26, -0.86, 0, -0.9]), n - 0.62 + 0.34 * ax + 0.26 * max(0, v + 0.3), 0.08), 0.05, 1);
      melt(limb(ax, v, n, 0.06, 0.32, 0.44, 0.58, 0.44, 0.26, 0.07, 0.06), 0.05, 1);
      add(egg((ax - 0.36) * 0.98 + (v - 0.18) * 0.2, (v - 0.18) * 0.98 - (ax - 0.36) * 0.2, n - 0.42, 0.27, 0.2, 0.17), 2);
      // Mouth.
      const m = poly(ax, v, [0, 0.0, 0.44, -0.52, 0, -0.54]);
      carve(max(m, 0.4 - n), 0.02, 4);
      add(max(m, abs(every(x, 5, 0.145)) - 0.036, abs(n - 0.46) - 0.08), 3);
      add(tube(ax, v, n, [0, 0.03, 0.62, 0.055, 0.46, -0.52, 0.54, 0.05, 0, -0.54, 0.62, 0.05]), 1);
      add(limb(ax, v, n, 0.46, -0.52, 0.52, 0.7, -0.12, 0.3, 0.045, 0.04), 1);
      add(egg(x, v - 0.03, n - 0.64, 0.085, 0.08, 0.06), 5);
      add(ball(ax - 0.48, v + 0.52, n - 0.55, 0.055), 5);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Clack Factory: Checkey ----------------------------------------------------------------------------
// The tall key with tread plate for a top: pairs of raised bars, laid crosswise from one patch to the next. The maker's mark is on the back.

model('ac2b3871', 'Clack Factory', 'Checkey', 'body top bar', { top: 'body', bar: 'top' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.07, 0.04, 1.14), 0);
  if (z > 1.0) {
    const t = rect(x, y - 0.04, 0.61, 0.61, 0.12);
    paint(t, 1);
    const p = (x + y) * 0.7071 / 0.44, q = (x - y) * 0.7071 / 0.44, i = floor(p), j = floor(q), odd = (i + j) & 1;
    const s = (p - i - 0.5) * 0.44, r = (q - j - 0.5) * 0.44, a = odd ? s : r, b = odd ? r : s;
    raise(max(line(a, abs(b), -0.15, 0.075, 0.15, 0.075, 0.04), t), 0.05, 2, 0.04);
  } else if (y > 0.5 && z > 0.2) {
    const u = -x, w = z - 0.56;
    raise(min(abs(hypot(u, w) - 0.24) - 0.025, max(abs(hypot(u + 0.09, w) - 0.08) - 0.025, u + 0.06), rect(u - 0.05, w, 0.022, 0.1), rect(u - 0.11, w - 0.08, 0.07, 0.022), rect(u - 0.1, w, 0.055, 0.02)), 0.03, 0);
  }
  return dist();
}, { step: 0.7 });

// --- Jibii: Don' Apache --------------------------------------------------------------------------------
// The old gentleman again, wrapped in a square of cloth: a wide lumpy face, two round lenses, a great moustache
// that comes to a point on either side, and one paw over the edge.

const apache = (xmas) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.12, 1.16, 0.26, 0.14), 0);
  if (dist() > 0.9) return dist() - 0.6;
  // Folds in the cloth where it is gathered at the corners.
  if (dist() < 0.06) swell(0.011 * sin(atan2(v - 0.5, ax - 0.4) * 9) * smooth(0.6, 0.95, max(ax, v)));
  if (n > -0.1) {
    const f = smin(min(rect(x, v - 0.3, 0.76, 0.44, 0.28), rect(x, v + 0.1, 0.6, 0.6, 0.24)), disc(ax - 0.46, v + 0.2, 0.52, 0.48), 0.16);
    add(smax(egg(x, v - 0.02, n - 0.02, 1.3, 1.08, 0.58), f, 0.24), 1);
    melt(egg(ax - 0.58, v + 0.2, n - 0.32, 0.4, 0.38, 0.26), 0.14, 1);
    if (n > 0.2) {
      // A furrowed forehead.
      melt(egg(ax - 0.27, v - 0.42, n - 0.46, 0.21, 0.18, 0.13), 0.05, 1);
      if (material() === 1 && dist() < 0.05) swell(0.012 * sin((v - 0.7 * ax) * 40) * smooth(0.55, 0.8, ax));
      add(egg((ax - 0.62) * 0.8 + (v - 0.62) * 0.6, (v - 0.62) * 0.8 - (ax - 0.62) * 0.6, n - 0.36, 0.2, 0.12, 0.11), 2);
      if (!xmas) add(egg(ax - 0.27, v - 0.45, n - 0.58, 0.075, 0.075, 0.05), 3);
      add(smax(hypot(ax - 0.29, v - 0.06) - 0.2, abs(n - 0.64) - 0.07, 0.06), 4);
      add(limb(ax, v, n, 0, 0.1, 0.68, 0.16, 0.08, 0.67, 0.045), 4);
      if (xmas) {
        // A red ball of a nose, combed cheeks, and the hat: its brim runs down over one eye.
        add(ball(x, v + 0.04, n - 0.74, 0.16), 5);
        add(egg(ax - 0.27, v + 0.33, n - 0.56, 0.32, 0.24, 0.2), 6);
        if (material() === 6 && dist() < 0.04) swell(0.014 * sin((v + 0.5 * ax) * 40));
        add(egg(x, v + 0.62, n - 0.5, 0.14, 0.07, 0.08), 7);
        const p = x * 0.88 + (v - 0.5) * 0.47, q = (v - 0.5) * 0.88 - x * 0.47;
        add(smax(egg(p, q - 0.12, n - 0.22, 0.8, 0.62, 0.52), 0.06 - q, 0.05), 11);
        if (material() === 11 && dist() < 0.05) swell(0.02 * sin(p * 9 + q * 16));
        const b = smax(rect(p, q - 0.02, 0.84, 0.13, 0.12), egg(p, q, n - 0.18, 0.92, 0.8, 0.64), 0.06);
        add(b < 0.05 ? b - 0.012 * sin(p * 34) * cos(q * 34) : b, 12);
        return dist();
      }
      add(egg(x, v + 0.11, n - 0.68, 0.13, 0.08, 0.09), 5);
      add(egg(x - 0.02, v + 0.49, n - 0.55, 0.15, 0.06, 0.07), 7);
      add(tube(ax, v, n, [0.09, -0.16, 0.68, 0.1, 0.29, -0.28, 0.66, 0.185, 0.52, -0.34, 0.6, 0.155, 0.74, -0.25, 0.52, 0.09, 0.88, -0.1, 0.44, 0.035]), 6);
      if (material() === 6 && dist() < 0.04) swell(0.011 * sin((v + 0.5 * ax) * 46));
    }
    add(smax(egg(x + 0.06, v + 0.88, n - 0.12, 0.54, 0.2, 0.27), -y - 1.0, 0.05) + 0.012 * cos(x * 30), 8);
    // Paw.
    add(egg(x - 0.56, v + 0.7, n - 0.46, 0.28, 0.2, 0.17), 9);
    add(egg(abs(x - 0.52) - 0.125, v + 0.63, n - 0.6, 0.105, 0.12, 0.08), 10);
  }
  return dist();
};

model('f87d3e6', 'Jibii', 'Don\' Apache', 'body face ear dot lens nose stache mouth bib paw claw hat brim', { ear: 'stache', dot: 'stache', nose: 'lens', bib: 'stache', paw: 'face', claw: 'stache' }, apache(false), { step: 0.6, shapes: {
  santa: { map: apache(true), of: (name) => name === 'Christmas' },
} });

// --- Jibii: Don' Lark ----------------------------------------------------------------------------------
// A jowly gentleman on a square body: a hat pushed over one ear, a monocle on a ribbed cord, a bow tie between two round paws.

model('c72844ac', 'Jibii', 'Don\' Lark', 'body face ear hat band lens cord eye nose bow knot', { ear: 'hat', nose: 'eye', bow: 'hat', knot: 'bow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.12, 1.14, 0.14, 0.12), 0);
  if (dist() > 1.2) return dist() - 0.95;
  if (n > -0.3) {
    add(egg(ax - 0.72, v + 0.84, n - 0.2, 0.25, 0.22, 0.24), 0);
    // Face: one broad cushion, heavier below.
    const f = smin(rect(x, v - 0.11, 0.84, 0.71, 0.3), disc(ax - 0.44, v + 0.22, 0.53, 0.5), 0.12);
    add(smax(f, n - 0.5 + 0.16 * v + 0.1 * (ax - 0.3) ** 2 - 0.05 * smooth(0, 0.3, ax) * smooth(0, -0.3, v), 0.3), 1);
    add(egg(x + 0.66, v - 0.7, n - 0.32, 0.17, 0.13, 0.14), 2);
    if (n > 0.1) {
      melt(egg(x, v + 0.12, n - 0.42, 0.26, 0.17, 0.16), 0.1, 1);
      carve(egg(x, v + 0.46, n - 0.62, 0.06, 0.16, 0.12), 0.08, 1);
      add(egg(x, v + 0.14, n - 0.61, 0.14, 0.09, 0.08), 8);
      add(egg(x - 0.36, v + 0.03, n - 0.55, 0.11, 0.105, 0.08), 7);
      add(smax(hypot(x + 0.36, v + 0.0) - 0.2, abs(n - 0.64) - 0.05, 0.05), 5);
      const c = tube(x, v, n, [-0.46, -0.16, 0.62, 0.07, -0.6, -0.34, 0.6, 0.085, -0.8, -0.4, 0.5, 0.09, -1.0, -0.32, 0.3, 0.085]);
      add(c + 0.022 * sin(x * 32), 6);
      add(egg(ax - 0.17, v + 0.83, n - 0.42, 0.17, 0.095, 0.08), 9);
      add(egg(x, v + 0.83, n - 0.46, 0.08, 0.085, 0.08), 10);
    }
    // The hat, tipped back: a rolled brim, a band, a crown with a crease in it.
    const px = x - 0.26, pv = v - 0.56, pn = n - 0.5, h = pv * 0.78 + pn * 0.62 + px * 0.14, w = pv * 0.62 - pn * 0.78, r = hypot(px * 0.94, w);
    if (r < 0.9) {
      add(smax(r - 0.54, abs(h - 0.3 * r * r) - 0.05, 0.06) * 0.85, 3);
      add(ring(px * 0.94, w, h - 0.09, 0.5, 0.055) * 0.9, 3);
      add(smax(r - 0.37 + 0.12 * h, abs(h - 0.24) - 0.26, 0.18), 3);
      carve(egg(px, w + 0.12, h - 0.54, 0.085, 0.32, 0.13), 0.08, 3);
      add(smax(r - 0.38, abs(h - 0.1) - 0.05, 0.03), 4);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Jibii: MAD ----------------------------------------------------------------------------------------
// A round-cheeked flyer with goggles pushed up on its forehead, hearts in both lenses, a sweet in the corner of its
// mouth, a wafer on one cheek and a plaster on the other.

const madHeart = (u, w) => min(poly(abs(u), w, [0, -0.17, 0.165, 0.02, 0.1, 0.09, 0, 0.05]), hypot(abs(u) - 0.082, w - 0.045) - 0.088);

model('7728a278', 'Jibii', 'MAD', 'body face ear rim heart strap eye nose sweet wafer grid patch bow', { ear: 'nose', wafer: 'face', grid: 'wafer', patch: 'face', bow: 'rim' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.14, 0.1, 0.12), 0);
  if (dist() > 1.0) return dist() - 0.75;
  if (n > -0.3) {
    add(egg(ax - 0.72, v + 0.84, n - 0.2, 0.25, 0.22, 0.24), 0);
    add(egg(ax - 0.72, v - 0.76, n - 0.2, 0.2, 0.2, 0.16), 2);
    const f = smin(rect(x, v - 0.3, 0.84, 0.54, 0.34), disc(ax - 0.38, v + 0.26, 0.58, 0.54), 0.14), hd = smax(f, n - 0.5 + 0.16 * v + 0.12 * ax * ax, 0.36);
    add(hd, 1);
    // Strap: a pale band with a stripe along each edge.
    const st = abs(v - 0.44 + 0.2 * ax);
    add(smax(hd - 0.05, st - 0.19, 0.04), 1);
    if (v > 0 && dist() < 0.03) paint(abs(st - 0.14) - 0.055, 5);
    if (n > 0.1) {
      add(egg(ax - 0.31, v + 0.07, n - 0.53, 0.105, 0.105, 0.09), 6);
      melt(egg(x, v + 0.3, n - 0.48, 0.2, 0.13, 0.13), 0.08, 1);
      add(egg(x, v + 0.29, n - 0.62, 0.14, 0.08, 0.075), 7);
      add(limb(x, v, n, 0.1, -0.54, 0.62, 0.38, -0.64, 0.72, 0.12, 0.18), 8);
      // Goggles.
      add(limb(ax, v, n, 0, 0.46, 0.56, 0.2, 0.46, 0.56, 0.07), 1);
      const gx = ax - 0.46, gv = v - 0.46, gn = n - 0.54 + 0.24 * gx, g = hypot(gx, gv);
      add(smax(g - 0.35, abs(gn) - 0.14, 0.05), 1);
      add(hypot(g - 0.33, gn - 0.09) - 0.08, 3);
      add(smax(madHeart(gx / 1.2, gv / 1.2) * 1.2, abs(gn - 0.14) - 0.05, 0.03), 4);
      // Wafer and plaster.
      const wx = (x + 0.68) * 0.85 + (v + 0.5) * 0.53, wv = (v + 0.5) * 0.85 - (x + 0.68) * 0.53, wn = n - 0.5 - 0.5 * (x + 0.68);
      add(box(wx, wv, wn, 0.28, 0.28, 0.08, 0.05), 9);
      add(max(box(wx, wv, wn - 0.05, 0.215, 0.215, 0.08, 0.03), 0.045 - hypot(every(wx, 3, 0.135), every(wv, 3, 0.135))), 10);
      const cx = (x - 0.72) * 0.96 + (v + 0.2) * 0.28, cv = (v + 0.2) * 0.96 - (x - 0.72) * 0.28;
      add(box(cx, cv, n - 0.5 + 0.55 * (x - 0.72), 0.17, 0.145, 0.1, 0.05), 11);
      add(max(bowTie(x + 0.05, v + 0.9, 0.22) * 0.8, abs(n - 0.24) - 0.12), 12);
    }
  }
  return dist();
}, { step: 0.55 });

// --- Smyleey x Godmade: Gemoeey -------------------------------------------------------------------------
// A stone head as square as the key, blank-eyed under heavy painted brows, holding its cheeks in both hands.

const GEMOEEY_FINGERS = [[0.68, -0.98, 0.3, 0.64, -0.4, 0.44], [0.91, -0.92, 0.12, 0.86, -0.14, 0.3], [1.04, -0.8, -0.14, 1.02, 0.06, 0.06]];

model('9a45a1b', 'Smyleey x Godmade', 'Gemoeey', 'body brow eye hand nail', { nail: 'brow' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.14, 1.22, 0.32, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.55;
  // Lines of hair scratched across the crown.
  if (v > 0.5 && dist() < 0.05) swell(0.006 * sin(v * 60 + 3 * sin(x * 3 + 1)) * smooth(0.52, 0.66, v));
  if (n > 0) {
    // Hollows either side of the nose, then nose and lips.
    carve(egg(ax - 0.4, v + 0.06, n - 0.44, 0.34, 0.36, 0.2), 0.12, 0);
    melt(tube(ax, v, n, [0, 0.42, 0.3, 0.12, 0, 0.1, 0.42, 0.11, 0, -0.22, 0.54, 0.15]), 0.07, 0);
    melt(egg(ax - 0.13, v + 0.26, n - 0.44, 0.1, 0.09, 0.12), 0.04, 0);
    melt(limb(ax, v, n, 0.24, -0.26, 0.34, 0.52, -0.6, 0.28, 0.05, 0.06), 0.07, 0);
    melt(tube(ax, v, n, [0, -0.52, 0.42, 0.13, 0.3, -0.58, 0.36, 0.1]), 0.05, 0);
    melt(tube(ax, v, n, [0, -0.76, 0.42, 0.14, 0.28, -0.72, 0.36, 0.1]), 0.05, 0);
    carve(tube(ax, v, n, [0, -0.645, 0.56, 0.035, 0.36, -0.64, 0.44, 0.03]), 0.03, 0);
    add(egg(ax - 0.4, v + 0.1, n - 0.32, 0.2, 0.24, 0.16), 2);
    add(tube(ax, v, n, [0.14, 0.3, 0.42, 0.09, 0.4, 0.42, 0.4, 0.13, 0.76, 0.46, 0.3, 0.09]) + 0.012 * sin((v - 0.4 * ax) * 60), 1);
  }
  if (v < 0.3) for (const [a, b, c, d, e, f] of GEMOEEY_FINGERS) {
    add(limb(ax, v, n, a, b, c, d, e, f, 0.135, 0.11) - 0.007 * cos((v - b) * 20), 3);
    add(egg(ax - d - 0.02, v - e, n - f - 0.07, 0.085, 0.13, 0.07), 4);
  }
  return dist();
}, { step: 0.6 });

// --- Smyleey x Godmade: Rush-B --------------------------------------------------------------------------
// A bulldog in a hat with ear flaps: a roll of brim across its forehead, brows like flames, and a muzzle with the teeth pointing up.

const rushbBrow = [0.04, 0.24, 0.03, 0.44, 0.13, 0.62, 0.24, 0.58, 0.36, 0.65, 0.46, 0.57, 0.62, 0.59, 0.68, 0.48, 0.87, 0.38, 0.6, 0.24, 0.32, 0.29];

model('6a402b6', 'Smyleey x Godmade', 'Rush-B', 'body muzzle brow eye pupil nose tooth brim band hat flap badge', { muzzle: 'body', pupil: 'eye', tooth: 'nose', band: 'body', flap: 'hat', badge: 'band' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.12, 1.24, 0.24, 0.14), 0);
  if (dist() > 0.9) return dist() - 0.6;
  paint(0.78 - v, 9);
  // Ear flaps down the sides, fleece in the middle, a badge on the fleece.
  const fl = rect(v - 0.22, n + 0.22, 0.5, 0.32, 0.16);
  add(smax(fl, abs(ax - 0.95) - 0.1, 0.06), 10);
  add(smax(fl + 0.08, abs(ax - 0.98) - 0.11, 0.04) - (abs(ax - 1.05) < 0.1 ? 0.04 * (noise(v * 13, n * 13, 1, 4) - 0.4) : 0), 10);
  add(smax(hypot(v - 0.18, n + 0.2) - 0.14, abs(ax - 1.02) - 0.12, 0.04), 11);
  if (n > 0) {
    add(limb(ax, v, n, 0, 0.72, 0.28, 0.82, 0.68, 0.18, 0.09), 8);
    add(limb(ax, v, n, 0, 0.88, 0.26, 0.86, 0.84, 0.16, 0.135), 7);
    add(egg(x, v - 0.98, n - 0.3, 0.14, 0.09, 0.12), 11);
    // Eyes sunk under the brows.
    carve(egg(ax - 0.33, v - 0.1, n - 0.34, 0.27, 0.2, 0.16), 0.08, 0);
    add(egg(ax - 0.34, v - 0.1, n - 0.3, 0.215, 0.175, 0.15), 3);
    paint(max(disc(ax - 0.33, v - 0.09, 0.125, 0.1), 0.34 - n), 4);
    add(smax(poly(ax, v, rushbBrow) - 0.02, n - 0.46 + 0.4 * abs(v - 0.36), 0.14), 2);
    if (material() === 2 && dist() < 0.05) swell(0.018 * sin(atan2(v - 0.02, ax - 0.34) * 13 + 5 * v));
    // Cheek folds, then the jowls.
    melt(tube(ax, v, n, [0.52, -0.08, 0.26, 0.07, 0.74, -0.34, 0.24, 0.08, 0.74, -0.74, 0.24, 0.08]), 0.06, 0);
    add(egg(x, v + 0.82, n - 0.2, 0.62, 0.22, 0.3), 0);
    add(egg(ax - 0.5, v + 0.87, n - 0.52, 0.08, 0.12, 0.08), 6);
    add(egg(x, v + 0.26, n - 0.38, 0.4, 0.27, 0.3), 1);
    melt(egg(ax - 0.33, v + 0.53, n - 0.38, 0.43, 0.39, 0.34), 0.07, 1);
    if (material() === 1) carve(limb(x, v, n, 0, -0.38, 0.72, 0, -0.84, 0.66, 0.03), 0.04, 1);
    add(smax(poly(ax, v + 0.28, [0, 0.14, 0.17, 0.1, 0.19, 0.0, 0.05, -0.14, 0, -0.15]) - 0.03, abs(n - 0.7) - 0.09, 0.06), 5);
  }
  return dist();
}, { step: 0.55 });

// --- Smyleey x Godmade: Junkii Skuleey ---------------------------------------------------------------
// Junkii with half the face gone: on one side the glasses, the ear and the tongue up the cheek, on the
// other a bare skull with a big empty socket and the stump of an ear.

const SKULEEY_TONGUE = [-0.3, -0.5, 0.5, 0.11, -0.5, -0.36, 0.64, 0.14, -0.68, -0.1, 0.6, 0.17, -0.7, 0.12, 0.5, 0.16];
const SKULEEY_TEETH = [[-0.34, -0.68, 0.2, 0.09, 0.62], [-0.06, -0.72, 0.24, 0.11, 0.68], [0.22, -0.7, 0.21, 0.1, 0.68], [0.46, -0.64, 0.14, 0.075, 0.62], [-0.14, -0.31, -0.16, 0.075, 0.7], [0.08, -0.35, -0.15, 0.08, 0.72], [0.3, -0.34, -0.12, 0.065, 0.68]];

model('9057b285', 'Smyleey x Godmade', 'Junkii Skuleey', 'body hair frame lens eye nose tongue mouth tooth inner skull socket', { inner: 'lens', nose: 'hair', skull: 'body', socket: 'skull', tooth: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The key: a rough block, its edges uneven.
  add(smax(wedge(x, y, z, 0.88, 0.14, 1.1, 0.34, 0.2), -0.92 - v, 0.14), 0);
  if (dist() > 0.7) return dist() - 0.52;
  if (dist() < 0.08 && n < 0.2) { const u = ax > abs(y) ? y : x; swell(0.022 * sin(u * 9 + z * 5) + 0.03 * (noise(u * 5, z * 6, 1, 3) - 0.5)); }
  melt(egg(x, v - 0.3, n - 0.02, 0.84, 0.66, 0.44), 0.12, 0);
  // Jaw, and the cheek the tongue lies on.
  melt(egg(x, v + 0.6, n - 0.26, 0.98, 0.36, 0.48), 0.06, 0);
  if (x < 0.3) melt(egg(x + 0.64, v + 0.2, n - 0.24, 0.36, 0.4, 0.38), 0.1, 0);
  if (n > 0) {
    melt(egg(x + 0.06, v + 0.05, n - 0.42, 0.4, 0.26, 0.28), 0.05, 0);
    // Mouth.
    const c = -0.5 + 0.42 * x * x + 0.1 * x, k = 0.17 * sqrt(max(0, 1 - (x * x) / 0.55));
    const m = max((abs(v - c) - k) * 0.7, ax - 0.72);
    if (m < 0.2) carve(max(m, 0.2 - n), 0.05, 7);
  }
  if (x > -0.35 && n > -0.35 && dist() < 0.6) {
    // The skull: a brain case far back, a snout that comes forward, a stump on the crown.
    const e = smin(egg(x - 0.56, v - 0.28, n - 0.3, 0.56, 0.5, 0.42), limb(x, v, n, 0.4, 0.04, 0.5, 0.02, -0.2, 0.68, 0.32, 0.15), 0.1);
    add(smax(e, (v - 0.12) * 0.78 - (x + 0.02) * 0.95, 0.06), 10);
    if (n > 0.2) carve(egg((x - 0.47) * 0.9 + (v - 0.1) * 0.42, (v - 0.1) * 0.9 - (x - 0.47) * 0.42, n - 0.86, 0.36, 0.25, 0.42), 0.05, 11);
    melt(limb(x, v, n, 0.86, 0.46, 0.5, 0.86, 0.6, 0.84, 0.18, 0.1), 0.02, 10);
    // Lower jaw bone.
    if (x > -0.2) melt(tube(x, v, n, [0.02, -0.78, 0.68, 0.09, 0.4, -0.76, 0.62, 0.12, 0.76, -0.58, 0.44, 0.13, 0.96, -0.3, 0.16, 0.14]), 0.05, 10);
  }
  if (n > 0.3 && v < 0 && v > -0.95 && ax < 0.7 && dist() < 0.3) for (const [a, b, h, r, m] of SKULEEY_TEETH) add(limb(x, v, n, a, b, m - 0.02, a, b + h, m, r, 0.03), 8);
  if (v > 0.4) {
    if (x < 0) {
      melt(smax(hypot(x + 0.62, v - 0.9) - 0.25, abs(n - 0.12) - 0.16, 0.1), 0.05, 0);
      if (n > 0) carve(egg(x + 0.62, v - 0.92, n - 0.32, 0.14, 0.15, 0.14), 0.03, 9);
    }
    if (n > -0.1) {
      // Hair, combed across.
      const h = egg((x - 0.24) * 0.94 - (v - 0.84) * 0.34, (v - 0.84) * 0.94 + (x - 0.24) * 0.34, n - 0.26, 0.46, 0.22, 0.2);
      if (h < dist() + 0.08) melt((h - 0.045 * abs(sin((v * 1.1 + 0.5 * x + 0.12 * sin(x * 9)) * 17))) * 0.75, 0.03, 1);
    }
  }
  // Glasses, broken off at the skull: one square lens and an arm.
  if (x < 0.34 && v > -0.1 && v < 0.8) {
    const w = v - 0.4 + 0.1 * x, t = n - 0.62 + 0.1 * x * x, f = rect(x + 0.3, w, 0.5, 0.205, 0.05), l = rect(x + 0.42, w, 0.27, 0.12, 0.03);
    if (n > 0.2 && f < 0.2) {
      add(smax(f, abs(t) - 0.1, 0.03), 2);
      carve(max(l, 0.0 - t), 0.015, 3);
      if (l < 0) { add(max(l, abs(t + 0.04) - 0.06), 3); add(egg(x + 0.4, w + 0.01, t, 0.1, 0.085, 0.07), 4); }
    }
    add(limb(x, v, n, -0.78, 0.48, 0.52, -1.0, 0.5, -0.3, 0.062, 0.055), 2);
  }
  if (n > 0.3 && x < 0.3) {
    const g = tube(x, v, n, SKULEEY_TONGUE);
    if (g < dist() + 0.06) { add(g, 6); if (material() === 6 && dist() < 0.05) swell(-0.05 * clamp(1 - abs(line(x, v, -0.42, -0.44, -0.71, 0.08, 0)) / 0.035)); }
    add(egg(x + 0.1, v - 0.06, n - 0.74, 0.15, 0.12, 0.13), 5);
    for (const a of [-0.2, -0.09]) add(limb(x, v, n, a, 0.02, 0.78, a * 1.1, -0.08, 0.74, 0.055, 0.03), 5);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e4e4e4' } });

// --- KeyForge: Sabre V2 ------------------------------------------------------------------------------
// The second sabre-toothed cat: shaggy down to the foot of the key, a heavy muzzle that hangs over two
// fangs, hair between them, and a scar straight through one eye.

/** The pelt: two layers of pointed tufts, staggered, that run outwards. a = angle, r = way from the face. */
const sabrev2Tuft = (a, r, N, o) => {
  const t = r / 0.38 + o, f = t - floor(t), c = (a * N) / (2 * PI) + o + 0.5 * (floor(t) & 1), e = abs(c - round(c)) * 2;
  return max(0, 1 - e / (1.15 - f * 0.95)) * (0.25 + 0.75 * f) * smooth(1, 0.93, f);
};

model('57c6dc34', 'KeyForge', 'Sabre V2', 'body tip face cheek fang beard eye wink scar hollow', { tip: 'body', face: 'body', cheek: 'body', fang: 'face', beard: 'body', wink: 'eye', scar: 'body', hollow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.18, 1.16, 0.36, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.75;
  melt(egg(x, v - 0.06, n - 0.02, 0.92, 0.88, 0.46), 0.12, 0);
  const w = v - 0.14, bare = disc(ax, v - 0.18, 0.7, 0.46);
  if (dist() < 0.16 && bare > -0.1) {
    const a = atan2(x, w) + 0.2 * (noise(x * 2.4, v * 2.4, z * 2.4, 5) - 0.5), r = hypot(x, w) + 0.85 * max(0, 0.4 - n);
    const k = max(sabrev2Tuft(a, r, 24, 0), sabrev2Tuft(a, r, 24, 0.5));
    if (k > 0.52) paint(-1, 1);
    swell((0.105 * k - 0.035) * smooth(-0.1, 0.12, bare));
  }
  if (v > 0.4) {
    melt(smax(hypot(ax - 0.76, v - 0.78) - 0.18, abs(n - 0.26) - 0.12, 0.1), 0.06, 0);
    carve(egg(ax - 0.75, v - 0.76, n - 0.42, 0.09, 0.1, 0.08), 0.04, 9);
  }
  if (n > 0.2) {
    // Flat cheeks, a broad bridge, brows like two bars pulled down to it.
    melt(egg(ax - 0.36, v - 0.12, n - 0.36, 0.4, 0.38, 0.22), 0.08, 3);
    melt(egg(x, v - 0.26, n - 0.42, 0.24, 0.44, 0.24), 0.12, 2);
    const p = (ax - 0.4) * 0.95 + (v - 0.27) * 0.31, q = (v - 0.27) * 0.95 - (ax - 0.4) * 0.31;
    carve(egg(p, q, n - 0.66, 0.24, 0.12, 0.14), 0.04, 9);
    add(egg(p, q + 0.01, n - 0.56, 0.19, 0.08, 0.07), x > 0 ? 7 : 6);
    melt(tube(ax, v, n, [0.14, 0.38, 0.62, 0.11, 0.42, 0.51, 0.6, 0.165, 0.72, 0.58, 0.4, 0.12]), 0.05, 2);
    // The scar, a cut above the eye and one below it.
    if (x > 0) carve(max(min(poly(x - 0.42, v, [-0.06, 0.48, 0, 0.78, 0.06, 0.48, 0, 0.38]), poly(x - 0.42, v, [-0.06, 0.1, 0, 0.18, 0.06, 0.1, 0, -0.16])), -dist() - 0.09), 0.015, 8);
    // Muzzle: a wide nose over two whisker pads, the fangs, a curtain of hair between them.
    add(box(x, v + 0.55, n - 0.6, 0.23, 0.26, 0.1, 0.06) - 0.018 * sin(x * 44), 5);
    add(egg(x, v + 0.4, n - 0.72, 0.25, 0.1, 0.12), 9);
    add(limb(ax, v, n, 0.34, -0.26, 0.8, 0.34, -0.86, 0.82, 0.15, 0.09), 4);
    add(egg(ax - 0.24, v + 0.17, n - 0.7, 0.36, 0.29, 0.33), 2);
    if (dist() < 0.04 && material() === 2 && ax > 0.24) swell(0.014 * sin((v + 0.5 * ax) * 36));
    carve(max(ax - 0.02, abs(v + 0.24) - 0.15, 0.8 - n), 0.02, 9);
    melt(box(x, v - 0.0, n - 0.92, 0.27 - 0.7 * max(0, -v), 0.13, 0.13, 0.08), 0.03, 2);
    carve(ball(ax - 0.15, v + 0.06, n - 1.06, 0.08), 0.02, 9);
  }
  return dist();
}, { step: 0.55 });

// --- KeyForge: Bumpy ---------------------------------------------------------------------------------
// A square lump covered in warts, with big wet eyes under worried brows, one tooth in a small open mouth
// and two paws up on the edge.

/** Warts of different sizes, one in every cell: how far the skin is pushed out at (p, q). */
const bumpyWarts = (p, q, s) => {
  const i = floor(p), j = floor(q); let h = 0;
  for (let a = i - 1; a <= i + 1; a++) for (let b = j - 1; b <= j + 1; b++) {
    const r = 0.3 + 0.34 * noise(a * 5.3, b * 7.1, 3, s), u = p - a - 0.25 - 0.5 * noise(a * 3.7, b * 2.9, 1, s), w = q - b - 0.25 - 0.5 * noise(a * 2.3, b * 4.7, 2, s);
    h = max(h, r * r - u * u - w * w);
  }
  return sqrt(h);
};

model('35e86f63', 'KeyForge', 'Bumpy', 'body bump face eye paw mouth tooth', { bump: 'body', face: 'body', paw: 'face', tooth: 'face', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.18, 0.36, 0.16), 0);
  const front = n > 0.24 && v < 0.78;
  if (dist() < 0.1) {
    const h = n > 0.24 ? bumpyWarts(x * 3.4 + 40, v * 3.4, 2) * (front ? 0.5 : 0.8) : ax > abs(y - 0.05) ? bumpyWarts(y * 3.4 + 9 * (x > 0 ? 1 : -1), z * 3.4, 4) : bumpyWarts(x * 3.4 + 70, z * 3.4, 6);
    if (h > 0.27) paint(-1, 1);
    swell(0.15 * h - 0.02);
    // The crust that runs across the top of the forehead.
    if (n > 0 && v > 0.74 + 0.05 * sin(x * 9) + 0.03 * sin(x * 23)) swell(0.03);
  }
  if (n > 0) {
    // The mask of the face: bridge and snout, and one thick roll that goes from the brows round the eyes to the lip.
    add(smax(egg(x, v - 0.05, n - 0.2, 0.92, 0.72, 0.42), n - 0.5, 0.1), 2);
    melt(tube(x, v, n, [0, 0.66, 0.34, 0.2, 0, 0.26, 0.46, 0.2, 0, -0.04, 0.6, 0.24]), 0.16, 2);
    carve(ball(ax - 0.47, v - 0.1, n - 0.62, 0.3), 0.03, 2);
    add(ball(ax - 0.46, v - 0.08, n - 0.48, 0.28), 3);
    melt(tube(ax, v, n, [0.21, 0.76, 0.42, 0.1, 0.25, 0.62, 0.54, 0.135, 0.38, 0.53, 0.59, 0.145, 0.55, 0.45, 0.57, 0.14, 0.71, 0.33, 0.49, 0.125, 0.82, 0.14, 0.4, 0.11, 0.81, -0.06, 0.38, 0.1, 0.66, -0.24, 0.42, 0.11, 0.46, -0.35, 0.5, 0.11, 0.28, -0.5, 0.56, 0.11, 0, -0.58, 0.6, 0.115]), 0.08, 2);
    // Snout, mouth, the tooth.
    carve(egg(x, v + 0.35, n - 0.74, 0.28, 0.2, 0.3), 0.03, 5);
    melt(egg(ax - 0.1, v + 0.08, n - 0.68, 0.2, 0.14, 0.18), 0.05, 2);
    add(box(x, v + 0.32, n - 0.68, 0.08, 0.12, 0.08, 0.025), 6);
    // Paws.
    add(limb(ax, v, n, 0.74, -0.8, 0.34, 0.64, -0.68, 0.46, 0.19, 0.21), 4);
    const u = ax - 0.62; add(egg(every(u, 4, 0.12), v + 0.5 + 1.2 * u * u, n - 0.54, 0.066, 0.1, 0.085), 4);
  }
  return dist();
}, { step: 0.55, defaults: { mouth: '#1c181c' } });

// --- Mad Labs Keycaps: Snitch ------------------------------------------------------------------------
// The stitched-up head of a stuffed animal: eyes in a furious slant, a sewn grin, one torn ear, the
// forehead split and mended, and a rope tied round the foot of it.

const SNITCH_SEAMS = [-0.82, -0.42, -0.54, -0.24, -0.47, -0.66, -0.36, -0.36, -0.17, -0.72, -0.16, -0.44, 0.15, -0.72, 0.16, -0.43, 0.34, -0.64, 0.56, -0.38, 0.34, -0.4, 0.55, -0.62, 0.64, -0.14, 0.82, -0.4];

const SNITCH_EAR = [0.46, 0.95, 0.64, 1.03, 0.86, 1.03, 1.04, 0.97, 0.98, 0.76, 0.88, 0.62, 0.68, 0.64];

model('350f36cd', 'Mad Labs Keycaps', 'Snitch', 'body eye seam rope inner mend slit', { rope: 'body', inner: 'body', mend: 'body', seam: 'body', eye: 'body', slit: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // A crumpled foot, the rope, and the head bulging over both.
  add(smax(cap(x, y, z, 0.94, 0.06, 0, 0.6), z - 0.36, 0.05), 0);
  if (dist() < 0.05) swell(0.02 * sin((ax > abs(y) ? y : x) * 14 + z * 9));
  const sq = rect(x, y, 0.93, 0.93, 0.26);
  const rope = hypot(sq, z - 0.33) - 0.062;
  if (rope < 0.05) add(rope - 0.016 * sin((x + y) * 30 + z * 40), 3); else add(rope, 3);
  add(smax(wedge(x, y, z, 0.84, 0.34, 1.24, 0.34, 0.34), 0.34 - z, 0.12), 0);
  melt(egg(x, v + 0.36, n - 0.16, 0.94, 0.5, 0.46), 0.16, 0);
  // Ears on the back corners, wide open and pointed at the outside.
  if (v > 0.3) {
    const d = smax(poly(ax, v, SNITCH_EAR) - 0.05, abs(n - 0.08 - 0.25 * (ax - 0.8)) - 0.17, 0.1);
    melt(d, 0.08, 0);
    if (n > 0) carve(max(poly(ax, v, SNITCH_EAR) + 0.06, 0.1 - n), 0.06, 4);
    if (x > 0) carve(max(poly(x, v, [0.94, 0.94, 0.88, 1.3, 1.04, 1.3]), -0.4 - n), 0.02, 4);
  }
  if (n > 0) {
    // Cheeks, brows rolled into a deep V, a button of a nose.
    melt(egg(ax - 0.46, v + 0.42, n - 0.36, 0.46, 0.33, 0.32), 0.16, 0);
    melt(tube(ax, v, n, [0.04, 0.12, 0.46, 0.13, 0.2, 0.13, 0.52, 0.12, 0.42, 0.27, 0.46, 0.15, 0.6, 0.42, 0.34, 0.13, 0.7, 0.56, 0.2, 0.1]), 0.2, 0);
    melt(tube(ax, v, n, [0.06, 0.36, 0.42, 0.06, 0.24, 0.5, 0.4, 0.07, 0.44, 0.6, 0.3, 0.05]), 0.14, 0);
    sink(poly(ax, v, [0.13, -0.11, 0.38, 0.08, 0.72, 0.36, 0.76, 0.12, 0.6, -0.1, 0.36, -0.18]) - 0.02, 0.07, 1, 0.03);
    melt(limb(x, v, n, 0, 0.06, 0.54, 0, -0.15, 0.7, 0.09, 0.13), 0.06, 0);
    // The grin: a thin seam and the stitches across it.
    const c = v + 0.56 - 0.46 * x * x;
    if (v < 0) sink(max(abs(c) - 0.018, ax - 0.84), 0.04, 6, 0.02);
    if (v < 0) { let d = 9; for (let i = 0; i < SNITCH_SEAMS.length; i += 4) d = min(d, line(x, v, SNITCH_SEAMS[i], SNITCH_SEAMS[i + 1], SNITCH_SEAMS[i + 2], SNITCH_SEAMS[i + 3], 0.04)); raise(d, 0.05, 2, 0.03); }
    if (v > 0.5) {
      // Forehead: a mended cut on one side, an open one on the other.
      let d = line(x, v, -0.36, 1.0, -0.06, 0.7, 0.022);
      for (const t of [0.1, 0.45, 0.8]) d = min(d, line(x, v, -0.36 + 0.3 * t - 0.09, 1.0 - 0.3 * t - 0.07, -0.36 + 0.3 * t + 0.09, 1.0 - 0.3 * t + 0.05, 0.026));
      raise(d, 0.04, 5, 0.02);
    }
  }
  if (v > 0.5) carve(max(poly(x, v, [0.22, 0.64, 0.12, 1.06, 0.2, 1.4, 0.32, 1.06]), -dist() - 0.14), 0.02, 6);
  return dist();
}, { step: 0.6 });

// --- Mad Labs Keycaps: Virus -------------------------------------------------------------------------
// A machine skull breaking out of an armoured hatch: a square base with sloping lids, clamps and a turbine
// on either side, and a breathing mask bolted over the jaw.

model('f41c9d1b', 'Mad Labs Keycaps', 'Virus', 'body lid skull eye mask socket tooth clamp', { lid: 'body', skull: 'body', eye: 'skull', mask: 'body', tooth: 'skull', clamp: 'body', socket: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Base: a straight foot with vents, lids sloping up from it.
  add(box(x, y, z - 0.19, 0.99, 0.99, 0.21, 0.05), 0);
  if (dist() < 0.06) {
    const u = ax > abs(y) ? y : x, q = abs(z - 0.2);
    if (rect(abs(u) - 0.42, q, 0.3, 0.1, 0.03) < 0) swell(-0.045);
    if (abs(z - 0.2 - 0.25 * u) < 0.03 && abs(u) < 0.74) swell(0.045);
    
  }
  add(smax(cap(x, y, z, 0.56, 0.02, 0, 0.98), z - 0.88, 0.04), 1);
  if (dist() < 0.05 && min(abs(ax - 0.34 - 0.3 * abs(y)), abs(abs(y) - 0.86)) < 0.022) swell(-0.03);
  // Turbines at the back corners, two upright clamps in front of them.
  const t = hypot(y - 0.46, z - 0.7), th = atan2(z - 0.7, y - 0.46), side = ax - 0.88 + 0.4 * (z - 0.7);
  add(smax(t - 0.35 + 0.02 * sin(th * 12), abs(side) - 0.1, 0.03), 7);
  if (material() === 7 && t < 0.26 && dist() < 0.05) swell(t < 0.1 ? 0.02 : -0.06 * (0.5 + 0.5 * sin(th * 6 + t * 9)));
  const lean = ax - 0.95 + 0.1 * (z - 0.5), prong = max(0.62 - z, abs(y + 0.36) - 0.06);
  add(smax(box(lean, y + 0.36, z - 0.5, 0.085, 0.2, 0.5, 0.03), -max(-prong, 0.86 - z), 0.02), 7);
  if (material() === 7 && y < 0 && z > 0.25 && z < 0.8 && dist() < 0.05 && rect(y + 0.36, (z * 6 - floor(z * 6) - 0.5) / 6, 0.1, 0.035) < 0) swell(-0.05);
  if (n > -0.3) {
    // Skull.
    add(egg(x, v - 0.4, n - 0.34, 0.54, 0.56, 0.52), 2);
    melt(egg(ax - 0.2, v + 0.02, n - 0.5, 0.3, 0.26, 0.28), 0.1, 2);
    melt(box(x, v + 0.24, n - 0.5, 0.24, 0.2, 0.26, 0.12), 0.08, 2);
    if (n > 0.2) {
      carve(egg(ax - 0.24, v - 0.08, n - 0.86, 0.17, 0.145, 0.24), 0.04, 5);
      add(ball(ax - 0.24, v - 0.08, n - 0.72, 0.115), 3);
      melt(limb(ax, v, n, 0.06, 0.2, 0.82, 0.4, 0.27, 0.68, 0.06, 0.07), 0.05, 2);
      carve(max(poly(ax, v, [0, -0.04, 0.09, -0.2, 0.03, -0.22, 0, -0.18]) - 0.01, 0.5 - n), 0.02, 5);
      // Teeth, then the mask: a box under them, hoses round to the ears.
      if (abs(v + 0.32) < 0.2) add(box(every(x, 5, 0.095), v + 0.33, n - 0.7, 0.04, 0.075, 0.07, 0.02), 6);
    }
    add(box(x, v + 0.56, n - 0.62, 0.21 + 0.3 * (v + 0.56), 0.14, 0.17, 0.05), 4);
    if (material() === 4 && dist() < 0.05 && n > 0.72 && ax < 0.13 && abs(v + 0.56) < 0.08 && sin(v * 60) > 0) swell(-0.04);
    add(tube(ax, v, n, [0.22, -0.52, 0.56, 0.1, 0.4, -0.36, 0.56, 0.135, 0.52, -0.1, 0.36, 0.1, 0.56, 0.12, 0.2, 0.1]), 4);
    if (material() === 4 && ax > 0.2 && dist() < 0.05) swell(0.018 * sin((v - 0.6 * ax) * 46));
  }
  return dist();
}, { step: 0.6, defaults: {} });

// --- Mystic World: Bellion ---------------------------------------------------------------------------
// A temple lion with its lip pulled up on one side: whisker pads like brushes, a clover of a nose, a jewel
// set in a V on the brow, and a mane tied up in knots and braids over a square block.

const BELLION_JAW = [-0.88, -0.2, 0.3, 0.1, -0.86, -0.62, 0.42, 0.1, -0.5, -0.92, 0.5, 0.1, 0.1, -0.98, 0.52, 0.1, 0.62, -0.86, 0.5, 0.1, 0.86, -0.5, 0.42, 0.1, 0.9, -0.12, 0.3, 0.1];

model('ed1efc35', 'Mystic World', 'Bellion', 'body mane tuft face band gem nose eye pupil tooth fang mouth clasp', { fang: 'tooth', clasp: 'band', gem: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.14, 1.2, 0.3, 0.14), 0);
  if (dist() > 0.8) return dist() - 0.62;
  if (dist() < 0.08) {
    // Hair over the top half, folds in the sides below it.
    if (z > 0.72 + 0.1 * y || v > 0.5) { paint(-1, 1); swell(0.04 * sin(ax > abs(y) + 0.1 && n < 0.1 ? y * 18 + z * 9 : x * 19 + 5 * y * sign(x))); }
    else if (n < 0.24) swell(0.025 * sin(y * 7 + z * 9 + x * 3));
  }
  if (n > -0.4) {
    // Braids down both sides.
    if (ax > 0.6) { const h = every(v - 0.3, 5, 0.2); add(egg(ax - 0.93, h + 0.35 * (ax - 0.93), n - 0.16, 0.14, 0.13, 0.17), abs(v - 0.7) < 0.1 ? 12 : 2); }
  }
  if (n > -0.1 && v > 0.3) {
    // Horns with a clasp and a tuft at the end.
    add(tube(ax, v, n, [0.3, 0.6, 0.48, 0.075, 0.31, 0.74, 0.46, 0.08, 0.38, 0.86, 0.4, 0.08]), 2);
    add(egg(ax - 0.36, v - 0.82, n - 0.4, 0.15, 0.1, 0.13), 12);
    const g = egg((ax - 0.58) * 0.9 - (v - 0.94) * 0.4, (v - 0.94) * 0.9 + (ax - 0.58) * 0.4, n - 0.24, 0.27, 0.19, 0.2);
    if (g < dist() + 0.05) { add(g - 0.03 * sin(atan2(v - 0.82, ax - 0.36) * 16), 2); }
  }
  if (n > 0) {
    // Face: ears laid back, brows down, straps under the eyes.
    add(egg(x, v - 0.12, n - 0.26, 0.72, 0.42, 0.26), 3);
    if (v > -0.3) {
      add(limb(ax, v, n, 0.52, 0.36, 0.42, 0.68, 0.72, 0.34, 0.18, 0.04), 3);
      if (ax > 0.4 && v > 0.3) carve(limb(ax, v, n, 0.55, 0.42, 0.64, 0.66, 0.64, 0.46, 0.075, 0.03), 0.03, 3);
      const p = (ax - 0.42) * 0.95 + (v - 0.13) * 0.31, q = (v - 0.13) * 0.95 - (ax - 0.42) * 0.31;
      carve(egg(p, q, n - 0.66, 0.25, 0.15, 0.2), 0.03, 11);
      add(egg(p, q, n - 0.54, 0.21, 0.14, 0.12), 7);
      if (material() === 7) paint(hypot(p + 0.03, q) - 0.09, 8);
      melt(tube(ax, v, n, [0.16, 0.14, 0.62, 0.07, 0.4, 0.33, 0.62, 0.085, 0.7, 0.4, 0.42, 0.07]), 0.02, 3);
      for (const a of [-0.06, -0.17]) add(tube(ax, v, n, [0.18, a, 0.6, 0.05, 0.48, a - 0.03, 0.58, 0.07, 0.8, a + 0.08, 0.36, 0.07]), 4);
      // The V on the brow and its jewel.
      add(smax(poly(ax, v, [-0.1, 0.0, 0, 0.03, 0.2, 0.25, 0.41, 0.62, 0.25, 0.74, 0.12, 0.62, -0.1, 0.62]), n - 0.86 + 0.3 * v, 0.04), 4);
      add(smax(poly(ax, v, [-0.1, 0.2, 0, 0.2, 0.14, 0.44, 0.11, 0.66, 0, 0.74, -0.1, 0.74]), n - 0.97 + 0.3 * v + 0.35 * ax, 0.02), 5);
    }
    // Jaw: a rolled lip of the block's own color, the open corner of the mouth, lower lip.
    if (v < 0.2) add(tube(x, v, n, BELLION_JAW), 0);
    if (v < 0) {
      add(max(poly(x, v, [-0.6, -0.4, 0.7, -0.3, 0.74, -0.72, 0.3, -0.9, -0.5, -0.86]), n - 0.52), 11);
      if (x > -0.2) for (const h of [-0.55, -0.71]) add(egg(every(x - 0.24, 5, 0.12), v - h, n - 0.54, 0.056, 0.09, 0.08), 9);
      add(tube(x, v, n, [-0.52, -0.74, 0.5, 0.09, -0.1, -0.86, 0.58, 0.1, 0.42, -0.84, 0.56, 0.085]), 3);
      add(limb(x, v, n, 0.6, -0.4, 0.62, 0.63, -0.84, 0.62, 0.1, 0.03), 10);
      add(limb(x, v, n, -0.56, -0.6, 0.62, -0.57, -0.9, 0.6, 0.08, 0.025), 10);
      // Whisker pads, combed back from the nose, the right one lifted.
      const l = egg((x + 0.39) * 0.97 - (v + 0.48) * 0.24, (v + 0.48) * 0.97 + (x + 0.39) * 0.24, n - 0.52, 0.45, 0.29, 0.34);
      const r = egg((x - 0.36) * 0.97 - (v + 0.3) * 0.24, (v + 0.3) * 0.97 + (x - 0.36) * 0.24, n - 0.52, 0.45, 0.25, 0.34);
      const b = x < 0 ? l : r, u = min(l, r);
      if (u < dist() + 0.05) add(u - (b < 0.06 ? 0.011 * sin(atan2(v + 0.26, ax + 0.3) * 46 + 2 * sin(ax * 9)) * smooth(0.16, 0.36, ax) : 0), 3);
    }
    // Nose.
    add(smin(egg(ax - 0.15, v + 0.14, n - 0.82, 0.155, 0.13, 0.16), egg(x, v + 0.06, n - 0.88, 0.14, 0.18, 0.16), 0.03), 6);
  }
  return dist();
}, { step: 0.55, defaults: { pupil: '#17151a', mouth: '#1c1618' } });

// --- Mystic World: Space Kid -------------------------------------------------------------------------
// A little astronaut sitting in the front of a space pack: a helmet nearly as wide as the key, soles
// turned to the typist, a box of buttons on the chest.

model('8e636dc6', 'Mystic World', 'Space Kid', 'body panel helmet visor ear suit boot chest button', { panel: 'helmet', suit: 'helmet', boot: 'ear', chest: 'ear', button: 'helmet' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The pack: a soft box with plates on the sides and the top.
  add(wedge(x, y, z, 0.88, 0.14, 1.2, 0.2, 0.16), 0);
  if (n < 0.3) {
    const s = max(ax - 1.08, 0.84 - ax);
    add(smax(rect(y - 0.02, z - 0.34, 0.34, 0.2, 0.08), s, 0.05), 1);
    if (material() === 1 && dist() < 0.05) swell(-0.05 * smooth(0.2, 0.9, sin(y * 34)));
    add(min(limb(ax, y, z, 0.88, -0.1, 0.72, 0.84, 0.0, 1.02, 0.11), limb(ax, y, z, 0.88, 0.2, 0.74, 0.84, 0.3, 1.0, 0.085)), 1);
    if (material() === 1 && z > 0.6 && dist() < 0.05) swell(-0.02 * smooth(0.5, 1, sin(z * 40)));
    add(box(ax - 0.36, y - 0.62, z - 1.16, 0.26, 0.14, 0.08, 0.05), 1);
  }
  if (n > -0.3) {
    // Helmet, the glass in its frame, the ear cups.
    const w = v - 0.32;
    add(box(x, w, n - 0.34, 0.87, 0.62, 0.36, 0.3), 2);
    const g = rect(x, w, 0.7, 0.46, 0.24);
    if (n > 0.3) {
      carve(max(g, 0.5 - n), 0.05, 2);
      add(smax(g, n - 0.74 + 0.26 * x * x + 0.34 * w * w, 0.06), 3);
      melt(hypot(g - 0.09, n - 0.68) - 0.085, 0.04, 2);
    }
    const e = hypot(w + 0.08, n - 0.36);
    add(smax(e - 0.27, abs(ax - 0.93) - 0.13, 0.08), 4);
    if (e < 0.18 && ax > 0.9 && material() === 4 && dist() < 0.05) swell(-0.03);
    if (v < 0) {
      // The kid: a round belly, short arms, boots with a zigzag in the sole.
      add(egg(x, v + 0.54, n - 0.3, 0.46, 0.4, 0.3), 5);
      add(limb(ax, v, n, 0.36, -0.36, 0.4, 0.6, -0.52, 0.44, 0.13, 0.13), 4);
      add(limb(ax, v, n, 0.24, -0.74, 0.3, 0.38, -0.8, 0.56, 0.17, 0.17), 5);
      const p = (ax - 0.41) * 0.94 - (v + 0.79) * 0.34, q = (v + 0.79) * 0.94 + (ax - 0.41) * 0.34;
      add(smax(rect(p, q, 0.25, 0.21, 0.13), abs(n - 0.62) - 0.14, 0.06), 6);
      if (n > 0.6) sink(min(line(p, q, -0.08, 0.06, 0.06, 0.02, 0.026), line(p, q, 0.06, 0.02, -0.04, -0.06, 0.026), line(p, q, -0.04, -0.06, 0.09, -0.08, 0.026)), 0.05, 6, 0.02);
      add(box(x, v + 0.5, n - 0.58, 0.2, 0.17, 0.09, 0.05), 7);
      add(min(ball(ax - 0.085, v + 0.44, n - 0.66, 0.066), box(x, v + 0.58, n - 0.66, 0.1, 0.05, 0.05, 0.03)), 8);
    }
  }
  return dist();
}, { step: 0.65 });

// --- Nuhz Caps: Meowlin ------------------------------------------------------------------------------
// A small cat wizard in a hood that is the whole key: wide sleeves at the bottom corners, both paws on a
// crystal ball, a bell under the chin.

model('3207d474', 'Nuhz Caps', 'Meowlin', 'body inner face eye glint nose tongue bell sleeve paw orb', { inner: 'body', face: 'body', paw: 'face', sleeve: 'body', tongue: 'nose', bell: 'sleeve', glint: 'eye', nose: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.1, 1.28, 0.36, 0.16), 0);
  // Ears, sunk into the front corners.
  if (v > 0.4) {
    const e = smax(hypot(ax - 0.7, v - 0.84) - 0.25, (ax - 0.7) * 0.5 + (v - 0.84) * 0.6 - 0.16, 0.1);
    melt(smax(e, abs(n - 0.3) - 0.2, 0.12), 0.03, 0);
    carve(smax(e + 0.11, 0.4 - n, 0.03), 0.05, 1);
  }
  if (n > 0) {
    // The hood: a thick rim round the opening, dipping to a point in the middle.
    const o = disc(x, v - 0.3, 0.7, 0.45) + 0.1 * clamp(1 - ax / 0.26) * smooth(0.4, 0.66, v);
    melt(egg(x, v - 0.32, n - 0.22, 0.92, 0.66, 0.34), 0.08, 0);
    carve(max(o, 0.2 - n), 0.08, 0);
    // Face.
    add(egg(x, v - 0.26, n - 0.18, 0.7, 0.44, 0.3), 2);
    melt(egg(ax - 0.17, v - 0.09, n - 0.4, 0.26, 0.17, 0.17), 0.08, 2);
    add(egg(ax - 0.34, v - 0.35, n - 0.42, 0.155, 0.17, 0.09), 3);
    add(ball(ax - 0.33, v - 0.3, n - 0.485, 0.05), 4);
    add(egg(x, v - 0.17, n - 0.57, 0.12 - 0.3 * max(0, 0.17 - v), 0.075, 0.06), 5);
    add(egg(x, v + 0.02, n - 0.52, 0.11, 0.09, 0.07), 6);
    // Bell, ball, sleeves with the paws reaching out of them.
    add(ball(x, v + 0.2, n - 0.5, 0.085), 7);
    if (v < 0.1) {
      const p = (ax - 0.68) * 0.94 - (v + 0.58) * 0.34, q = (v + 0.58) * 0.94 + (ax - 0.68) * 0.34, s = disc(p, q, 0.33, 0.4);
      add(smax(s, abs(n - 0.2) - 0.36, 0.1), 0);
      carve(max(s + 0.1, 0.42 - n), 0.04, 0);
      add(hypot(s + 0.055, n - 0.56) - 0.065, 8);
      add(limb(ax, v, n, 0.78, -0.66, 0.38, 0.54, -0.42, 0.6, 0.18, 0.18), 9);
      add(egg(ax - 0.37 - 0.3 * abs(v + 0.42), every(v + 0.42, 3, 0.12), n - 0.68, 0.1, 0.07, 0.09), 9);
      add(ball(x, v + 0.66, n - 0.46, 0.4), 10);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#17151a' } });

// --- Nuhz Caps: Dandi --------------------------------------------------------------------------------
// A shaggy little ox: a round white face in the middle of a square pelt cut in big scallops, horns on the
// two top corners, tongue out.

model('2faec9a6', 'Nuhz Caps', 'Dandi', 'body horn face eye glint nose tongue', { horn: 'face', tongue: 'nose' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 1.14, 0.34, 0.2), 0);
  const w = v - 0.06, r = hypot(x, w);
  if (dist() < 0.16) {
    if (v < -0.28 && ax < 0.86 - 0.3 * max(0, v + 0.5)) {
      // Below the face the pelt lies in layers, one step under the other.
      const t = (r - 0.6) / 0.15; swell(0.03 * smooth(1, 0.55, t - floor(t)) * smooth(0.55, 0.7, r));
    }
    // Three big scallops down each side.
    const k = (v - 0.1) / 0.36, e = (k - round(k)) * 2;
    if (v > -0.62 && v < 0.66) swell(0.15 * sqrt(max(0, 1 - e * e)) * smooth(0.55, 0.95, ax) - 0.05 * smooth(0.55, 0.95, ax));
  }
  if (n > 0) {
    melt(hypot(disc(x, w, 0.71, 0.67), n - 0.38) - 0.085, 0.08, 0);
    add(egg(x, w, n - 0.28, 0.69, 0.65, 0.35), 2);
    melt(egg(ax - 0.15, v + 0.16, n - 0.5, 0.24, 0.18, 0.17), 0.1, 2);
    add(egg(ax - 0.31, v - 0.21, n - 0.52, 0.135, 0.165, 0.09), 3);
    add(ball(ax - 0.31 + (x > 0 ? 0.03 : -0.03), v - 0.27, n - 0.595, 0.06), 4);
    // Nose: wide on top, a short stem below.
    add(smin(egg(x, v - 0.01, n - 0.64, 0.19, 0.085, 0.07), limb(x, v, n, 0, -0.04, 0.63, 0, -0.17, 0.63, 0.08, 0.04), 0.06), 5);
    if (v < -0.16 && dist() < 0.04 && material() === 2) carve(tube(ax, v, n, [0, -0.18, 0.7, 0.02, 0.08, -0.28, 0.68, 0.02, 0.22, -0.3, 0.62, 0.015]), 0.02, 2);
    add(egg(x, v + 0.52, n - 0.58, 0.14, 0.18, 0.09), 6);
  }
  if (v > 0.4) add(tube(ax, v, n, [0.48, 0.8, 0.3, 0.14, 0.66, 0.78, 0.36, 0.21, 0.86, 0.88, 0.36, 0.16, 0.96, 1.06, 0.34, 0.07]), 1);
  return dist();
}, { step: 0.6, defaults: { eye: '#1b191d', glint: '#f8f8f8' } });

// --- Obscura: Trifurb v2.5 ----------------------------------------------------------------------------
// A low square key wrinkled like gathered cloth, three beads along the back and a bigger split one in the middle.

const TRIFURB_BEADS = [[-0.6, 0.52, 0.225], [-0.05, 0.59, 0.29], [0.51, 0.52, 0.225]];

model('7353f6', 'Obscura', 'Trifurb v2.5', 'body bead slit', { bead: 'body', slit: 'bead' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.86, 0.12, 0, 0.74), 0);
  if (dist() < 0.06) {
    // Wrinkles lie across the top and hang down the sides.
    const w = noise(x * 2.2, y * 2.2, z * 2, 4), t = smooth(0.62, 0.74, z);
    const a = sin(y * 27 + 6 * w + 1.2 * x), b = sin((abs(x) > abs(y) ? y : x) * 27 + 5 * w);
    swell((0.024 * a * t + 0.02 * b * (1 - t)) * (0.4 + 0.9 * noise(x * 3, y * 5, z * 3, 9)) - 0.01);
  }
  if (z > 0.3) {
    for (const [a, b, r] of TRIFURB_BEADS) add(ball(x - a, y - b, z - 0.88, r), 1);
    const r = hypot(x + 0.06, y + 0.15, z - 0.8);
    add(r - 0.405, 1);
    if (z > 0.8) carve(max(abs(y + 0.15 - 0.02 + 0.2 * (x + 0.06) ** 2) - 0.036, 0.3 - r), 0.03, 2);
  }
  return dist();
}, { step: 0.7 });

// --- Obscura: MultiPass v1.0 --------------------------------------------------------------------------
// The first one: a key drawn up into four sockets, holding a bud with a single slit, a knot that pokes up over
// the corner, a small curl, and a long tongue with one groove that slides out from under its hood.

const multipassOneTongue = [0.34, 0.08, 0.84, 0.28, 0.54, -0.06, 0.93, 0.34, 0.72, -0.32, 0.86, 0.31, 0.8, -0.56, 0.72, 0.21, 0.8, -0.72, 0.58, 0.13];
const multipassOneGroove = [0.3, 0.26, 1.1, 0.03, 0.6, 0.06, 1.27, 0.05, 0.86, -0.24, 1.14, 0.05, 0.95, -0.54, 0.88, 0.04];

model('4957475d', 'Obscura', 'MultiPass v1.0', 'body head', { head: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.8, 0.18, 0, 0.7), 0);
  if (dist() > 0.9) return dist() - 0.65;
  // The corners pulled up out of the key.
  melt(limb(x, y, z, -0.1, 0.1, 0.45, -0.54, 0.52, 0.8, 0.32, 0.25), 0.22, 0);
  melt(limb(x, y, z, 0.1, 0.1, 0.45, 0.42, 0.62, 0.8, 0.32, 0.22), 0.22, 0);
  melt(limb(x, y, z, -0.1, -0.1, 0.45, -0.52, -0.5, 0.66, 0.32, 0.2), 0.22, 0);
  melt(limb(x, y, z, 0.05, 0.0, 0.5, 0.36, 0.06, 0.78, 0.34, 0.33), 0.22, 0);
  // Upper left: the bud.
  melt(ring(x + 0.54, y - 0.52, z - 0.96, 0.27, 0.075), 0.04, 0);
  add(egg(x + 0.54, y - 0.52, z - 1.04, 0.25, 0.25, 0.24), 1);
  if (z > 0.95) carve(max(abs(x + 0.54 + 0.12 * (y - 0.52)) - 0.024, hypot(x + 0.54, y - 0.52) - 0.27), 0.04, 1);
  // Upper right: a ring, and a knot out of it with a notch in its end.
  melt(ring(x - 0.42, y - 0.6, z - 0.98, 0.21, 0.12), 0.03, 1);
  add(tube(x, y, z, [0.36, 0.52, 0.98, 0.13, 0.44, 0.6, 1.16, 0.145, 0.58, 0.68, 1.22, 0.14]), 1);
  melt(min(ball(x - 0.6, y - 0.8, z - 1.2, 0.13), ball(x - 0.72, y - 0.66, z - 1.16, 0.13)), 0.03, 1);
  // Lower left: a curl that comes over the ring and points down the front.
  melt(ring(x + 0.46, y + 0.44, z - 0.84, 0.21, 0.085), 0.04, 0);
  add(tube(x, y, z, [-0.42, -0.38, 0.84, 0.1, -0.46, -0.5, 1.0, 0.115, -0.56, -0.68, 0.94, 0.1, -0.62, -0.8, 0.78, 0.075]), 1);
  // Lower right: the hood, open towards the corner, and the tongue.
  const h = hypot(x - 0.42, y + 0.02);
  melt(max(ring(x - 0.42, y + 0.02, z - 1.02 - 0.16 * (y - x + 0.44), 0.38, 0.085), 0.9 * (x - y - 0.62)), 0.05, 0);
  if (h < 0.36 && z > 0.8) carve(egg(x - 0.42, y + 0.02, z - 1.1, 0.32, 0.32, 0.22), 0.04, 0);
  add(tube(x, y, z, multipassOneTongue), 1);
  if (z > 0.6) carve(tube(x, y, z, multipassOneGroove), 0.02, 1);
  return max(dist(), -z);
}, { step: 0.65 });

// --- Resin Party: Not Dead, Yet -----------------------------------------------------------------------
// A corpse still wearing its hair: two deep round sockets with an eye left in each, a hole for a nose, and a
// top row of teeth hanging over the front of the key. No jaw.

model('4a48234d', 'Resin Party', 'Not Dead, Yet', 'body hair bone socket eye tooth cheek', { hair: 'body', bone: 'body', socket: 'body', eye: 'body', tooth: 'body', cheek: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.22, 1.22, 0.36, 0.2), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (n > -0.3) {
    // Forehead, then the brow arched over both sockets.
    melt(egg(x, v - 0.56, n - 0.2, 0.62, 0.42, 0.28), 0.12, 2);
    melt(tube(ax, v, n, [0, 0.18, 0.46, 0.09, 0.2, 0.31, 0.48, 0.08, 0.42, 0.35, 0.42, 0.08, 0.66, 0.14, 0.3, 0.09]), 0.08, 2);
    // Upper jaw and cheekbones.
    melt(egg(x, v + 0.56, n - 0.3, 0.48, 0.36, 0.22), 0.12, 0);
    melt(egg(ax - 0.6, v + 0.33 - 0.2 * (ax - 0.6), n - 0.3, 0.22, 0.14, 0.17), 0.14, 6);
  }
  if (n > 0) {
    carve(egg(ax - 0.34, v - 0.03, n - 0.52, 0.285, 0.27, 0.34), 0.05, 3);
    add(ball(ax - 0.34, v - 0.01, n - 0.32, 0.14), 4);
    // The nose: a bridge that stops short, and a hole parted down the middle.
    melt(limb(x, v, n, 0, 0.14, 0.44, 0, -0.18, 0.5, 0.07, 0.07), 0.05, 2);
    carve(max(poly(ax, v, [-0.1, -0.14, 0.05, -0.16, 0.18, -0.42, 0.08, -0.51, -0.1, -0.47]) - 0.02, 0.28 - n), 0.03, 3);
    melt(limb(x, v, n, 0, -0.18, 0.46, 0, -0.48, 0.44, 0.03, 0.03), 0.02, 2);
    // Teeth, worn uneven.
    const i = clamp(round(x / 0.165), -3, 3), q = x - i * 0.165, u = 0.025 * sin(i * 2.7);
    add(box(q, v + 0.84 + u + 0.04 * x * x, n - 0.38 + 0.4 * x * x, 0.083, 0.14 - 0.01 * abs(i), 0.14, 0.065), 5);
    melt(max(hypot(v + 0.72, n - 0.4 + 0.4 * x * x) - 0.1, ax - 0.56), 0.08, 5);
  }
  // Hair combed over from a parting on the right, long down the left side.
  if (z > 0.25 && dist() < 0.12) {
    const e = 0.66 - v + 0.1 * sin(x * 7 + 1) * smooth(0.7, 0.3, ax) - 0.95 * max(0, -x - 0.52) - 0.7 * max(0, x - 0.62), a = atan2(v - 0.5 - 0.25 * n, x - 0.22);
    if (e < 0.06) {
      raise(max(e, 0.42 - z - 0.3 * x), 0.055 + 0.02 * sin(a * 19 + 5 * noise(x * 3, y * 3, z * 3, 2) + 5 * hypot(x - 0.22, v - 0.5)), 1, 0.05);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Resin Party: Two-Flat ----------------------------------------------------------------------------
// A Chicago two-flat cut down to a key: a bay window, an arched door at the top of its steps, and a flat roof
// behind a parapet with the stair hut on it.

const twoFlatPlan = [-0.96, 0.98, -0.96, -0.64, -0.68, -0.94, -0.18, -0.94, 0.08, -0.58, 0.96, -0.58, 0.96, 0.98];

/** One window: s along the wall, o out of it. */
const twoFlatWindow = (s, z, o, w, h) => {
  const f = rect(s, z, w, h, 0.02);
  add(max(abs(f) - 0.045, abs(o) - 0.055), 1);
  carve(max(f, -o - 0.06), 0.01, 2);
  if (f < 0.02) add(max(abs(z - 0.02) - 0.024, f, abs(o + 0.02) - 0.03), 1);
};

model('2f28cc0', 'Resin Party', 'Two-Flat', 'body trim glass roof', { trim: 'body', glass: 'body', roof: 'body' }, (x, y, z) => {
  x /= 0.95; y /= 0.95; z /= 0.95;
  const p = poly(x, y, twoFlatPlan);
  begin();
  add(slab(p, z, 0, 1.3, 0.03), 0);
  if (dist() > 0.7) return 0.95 * (dist() - 0.45);
  carve(max(p + 0.12, 1.14 - z), 0.01, 3);
  // Cornice in two steps, a belt under the windows, courses round the foot.
  add(slab(p - 0.045, z, 1.2, 1.31, 0.02), 1);
  carve(max(p + 0.12, 1.14 - z), 0.01, 3);
  add(slab(p - 0.035, z, 1.03, 1.09, 0.02), 1);
  add(slab(p - 0.04, z, 0.35, 0.43, 0.02), 1);
  if (z < 0.34 && dist() < 0.1) swell(0.03);
  if (y < -0.4) {
    // Bay: the front window and one on each slanting side, small arches in the foot.
    if (x < 0.2) {
      twoFlatWindow(x + 0.43, z - 0.73, -y - 0.94, 0.175, 0.21);
      const l = (x + 0.82) * 0.73 - (y + 0.79) * 0.68, lo = -(x + 0.82) * 0.68 - (y + 0.79) * 0.73, r = (x + 0.05) * 0.585 + (y + 0.76) * 0.81, ro = (x + 0.05) * 0.81 - (y + 0.76) * 0.585;
      if (x < -0.6) twoFlatWindow(l, z - 0.73, lo, 0.1, 0.21);
      if (x > -0.25) twoFlatWindow(r, z - 0.73, ro, 0.115, 0.21);
      carve(max(min(rect(x + 0.43, z - 0.17, 0.14, 0.09), disc(x + 0.43, z - 0.25, 0.14, 0.07)), -y - 0.94 - 0.3, y + 0.9), 0.01, 2);
      // Two bushes by the wall.
      add(min(ball(x + 0.8, y + 0.98, z - 0.08, 0.1), ball(x + 0.62, y + 1.0, z - 0.07, 0.085), ball(x + 0.1, y + 0.92, z - 0.08, 0.09)), 0);
    } else {
      // The door under its arch.
      const u = x - 0.56, a = min(rect(u, z - 0.62, 0.2, 0.22), disc(u, z - 0.83, 0.2, 0.15));
      add(max(abs(a) - 0.045, abs(y + 0.59) - 0.06), 1);
      carve(max(a, y + 0.52, -y - 0.9), 0.01, 2);
      if (a < 0) { add(max(rect(abs(u) - 0.095, z - 0.56, 0.066, 0.12), abs(y + 0.53) - 0.03), 1); add(max(abs(u) - 0.012, abs(y + 0.53) - 0.03, a), 1); }
    }
    // Steps between two sloping walls.
    if (x > 0.0) {
      const t = clamp((-0.6 - y) / 0.44), top = 0.4 * (1 - t), st = 0.4 * (1 - floor(t * 5 + 0.001) / 5);
      add(max(abs(x - 0.56) - 0.27, abs(y + 0.79) - 0.25, z - st) * 0.6, 0);
      add(max(abs(abs(x - 0.56) - 0.31) - 0.05, abs(y + 0.79) - 0.27, (z - top - 0.12) * 0.75), 1);
    }
  }
  // The hut at the back, its roof a slope.
  if (z > 1.0 && y > 0) {
    add(max(rect(x - 0.36, y - 0.66, 0.3, 0.24, 0.02), z - 1.6 + 0.32 * (y - 0.42)) * 0.92, 0);
    carve(max(abs(rect(x - 0.36, z - 1.32, 0.12, 0.15)) - 0.014, abs(y - 0.42) - 0.03), 0.01, 0);
  }
  return 0.95 * max(dist(), -z);
}, { step: 0.7 });

// --- BoomSnap Caps: Blanks ----------------------------------------------------------------------------
// A plain key with a scooped top. The layers and what was poured in or melted on make each one.

// What was poured on each blank: outlines on the faces of the key, traced by eye. Each is a face (0 top, 1 front, 2 left,
// 3 back, 4 right), a material and a closed outline, across and then up (top) or down from the edge (sides).
const SNAP_POURS = {
  spill: [
    0, 2, [-0.64, 0.69, 0.7, 0.7, 0.66, 0.02, 0.38, 0.04, 0.16, -0.05, -0.09, 0.02, -0.35, 0.13, -0.62, 0.25],
    0, 3, [0.35, 0.7, 0.73, 0.7, 0.66, 0.04, 0.52, 0.06, 0.4, 0.28, 0.31, 0.47],
    0, 0, [-0.03, 0.41, 0.14, 0.54, 0.34, 0.34, 0.39, 0.04, 0.16, -0.05, -0.08, 0.02, -0.14, 0.17],
    0, 1, [-0.65, 0.72, -0.01, 0.73, -0.02, 0.62, -0.17, 0.52, -0.41, 0.44, -0.63, 0.45],
    0, 2, [-0.71, -0.18, -0.51, -0.27, -0.37, -0.39, -0.46, -0.56, -0.67, -0.55],
    0, 1, [-0.39, 0.12, -0.09, 0, 0.16, -0.06, 0.39, 0.04, 0.68, 0.02, 0.69, -0.72, 0.46, -0.62, 0.27, -0.59, 0.18, -0.65, -0.01, -0.68, -0.37, -0.66, -0.04, -0.53, -0.14, -0.4, -0.27, -0.35, -0.25, -0.14],
    0, 0, [0.19, -0.62, 0.35, -0.59, 0.47, -0.67, 0.44, -0.78, 0.24, -0.74],
    1, 2, [-0.66, -0.01, 0.71, -0.1, 0.66, 0.61, 0.54, 0.68, 0.41, 0.52, 0.31, 0.37, -0.04, 0.34, -0.29, 0.26],
    1, 1, [-0.43, -0.06, 0.28, 0.04, 0.27, 0.18, -0.06, 0.16, -0.34, 0.1],
    1, 0, [0.23, -0.08, 0.47, -0.05, 0.44, 0.11, 0.3, 0.12],
    1, 1, [-0.53, 0.58, -0.55, 0.25, -0.66, 0.19, -0.68, 0.51],
    1, 1, [0.52, 0.6, 0.66, 0.6, 0.66, 0.74, 0.53, 0.73],
    2, 1, [-0.66, 0, -0.17, -0.05, -0.31, 0.32, -0.65, 0.41],
    2, 2, [-0.17, -0.05, 0.13, -0.05, 0.01, 0.24, -0.31, 0.32],
    2, 1, [0.12, -0.04, 0.52, -0.09, 0.32, 0.22, -0.06, 0.33],
    2, 2, [0.49, 0.01, 0.79, 0.02, 0.59, 0.31, 0.34, 0.35],
    2, 1, [0.8, 0.54, 0.7, 0.69, 0.56, 0.81, 0.48, 0.77, 0.5, 0.65, 0.61, 0.49, 0.74, 0.47],
    3, 2, [0.66, -0.01, -0.71, -0.1, -0.66, 0.61, -0.54, 0.68, -0.41, 0.52, -0.31, 0.37, 0.04, 0.34, 0.29, 0.26],
    3, 1, [0.43, -0.06, -0.28, 0.04, -0.27, 0.18, 0.06, 0.16, 0.34, 0.1],
    3, 0, [-0.23, -0.08, -0.47, -0.05, -0.44, 0.11, -0.3, 0.12],
    3, 1, [0.53, 0.58, 0.55, 0.25, 0.66, 0.19, 0.68, 0.51],
    3, 1, [-0.52, 0.6, -0.66, 0.6, -0.66, 0.74, -0.53, 0.73],
    4, 1, [0.66, 0, 0.17, -0.05, 0.31, 0.32, 0.65, 0.41],
    4, 2, [0.17, -0.05, -0.13, -0.05, -0.01, 0.24, 0.31, 0.32],
    4, 1, [-0.12, -0.04, -0.52, -0.09, -0.32, 0.22, 0.06, 0.33],
    4, 2, [-0.49, 0.01, -0.79, 0.02, -0.59, 0.31, -0.34, 0.35],
    4, 1, [-0.8, 0.54, -0.7, 0.69, -0.56, 0.81, -0.48, 0.77, -0.5, 0.65, -0.61, 0.49, -0.74, 0.47],
  ],
  blobs: [
    0, 1, [-0.69, 0.55, -0.35, 0.48, -0.03, 0.4, 0.21, 0.32, 0.4, 0.15, 0.62, -0.06, 0.71, 0.78, -0.67, 0.8],
    0, 2, [-0.35, 0.46, 0, 0.36, -0.03, 0.01, -0.15, -0.07, -0.34, -0.04, -0.41, 0.2],
    0, 1, [-0.46, -0.26, -0.29, -0.34, -0.11, -0.21, 0.03, 0, 0.02, 0.09, -0.11, -0.07, -0.28, -0.18, -0.44, -0.13],
    0, 2, [0.18, 0.13, 0.5, 0.06, 0.55, -0.39, 0.61, -0.52, 0.41, -0.66, 0.28, -0.8, 0.22, -0.68, 0.31, -0.4, 0.27, -0.13],
    0, 1, [0.18, 0.13, 0.31, -0.05, 0.34, -0.29, 0.32, -0.49, 0.36, -0.47, 0.39, -0.22, 0.34, 0.05, 0.21, 0.23],
    0, 0, [0.52, 0, 0.66, -0.11, 0.65, -0.52, 0.53, -0.49],
    0, 2, [0.22, -0.53, 0.14, -0.65, 0.04, -0.58, 0.01, -0.43, 0.05, -0.26, 0.17, -0.28, 0.26, -0.38],
    0, 1, [-0.66, -0.61, -0.4, -0.43, -0.2, -0.42, 0, -0.61, 0.07, -0.8, 0.04, -0.8, -0.7, -0.8],
    0, 1, [0.4, -0.7, 0.67, -0.59, 0.62, -0.8, 0.39, -0.8],
    1, 1, [-0.66, -0.04, -0.03, -0.02, -0.05, 0.15, -0.19, 0.24, -0.3, 0.33, -0.43, 0.49, -0.53, 0.49, -0.6, 0.29],
    1, 2, [0.06, -0.04, 0.33, -0.05, 0.32, 0.21, 0.28, 0.44, 0.21, 0.69, 0.11, 0.71, -0.01, 0.64, -0.07, 0.45, 0.08, 0.29],
    1, 1, [0.33, -0.05, 0.68, -0.06, 0.64, 0.24, 0.4, 0.34, 0.32, 0.22],
    1, 1, [-0.22, 0.41, -0.05, 0.41, -0.01, 0.64, -0.09, 0.76, -0.14, 0.85, -0.18, 0.74, -0.24, 0.66],
    1, 2, [-0.08, 0.54, -0.12, 0.58, -0.16, 0.56, -0.2, 0.51, -0.18, 0.46, -0.13, 0.44, -0.09, 0.47],
    1, 2, [-0.13, 0.89, -0.15, 0.91, -0.17, 0.92, -0.18, 0.87, -0.17, 0.82, -0.15, 0.8, -0.14, 0.84],
    1, 1, [0.34, 0.8, 0.28, 0.83, 0.21, 0.83, 0.19, 0.75, 0.21, 0.68, 0.27, 0.66, 0.32, 0.72],
    2, 1, [-0.25, 0.01, 0.58, 0.56, -0.18, 0.89, -0.5, 0.97, -0.55, 0.84],
    2, 2, [0.05, 0.65, -0.09, 0.83, -0.28, 0.89, -0.44, 0.9, -0.49, 0.78, -0.39, 0.62, -0.08, 0.47],
    3, 1, [0.66, -0.04, 0.03, -0.02, 0.05, 0.15, 0.19, 0.24, 0.3, 0.33, 0.43, 0.49, 0.53, 0.49, 0.6, 0.29],
    3, 2, [-0.06, -0.04, -0.33, -0.05, -0.32, 0.21, -0.28, 0.44, -0.21, 0.69, -0.11, 0.71, 0.01, 0.64, 0.07, 0.45, -0.08, 0.29],
    3, 1, [-0.33, -0.05, -0.68, -0.06, -0.64, 0.24, -0.4, 0.34, -0.32, 0.22],
    3, 1, [0.22, 0.41, 0.05, 0.41, 0.01, 0.64, 0.09, 0.76, 0.14, 0.85, 0.18, 0.74, 0.24, 0.66],
    3, 2, [0.08, 0.54, 0.12, 0.58, 0.16, 0.56, 0.2, 0.51, 0.18, 0.46, 0.13, 0.44, 0.09, 0.47],
    3, 2, [0.13, 0.89, 0.15, 0.91, 0.17, 0.92, 0.18, 0.87, 0.17, 0.82, 0.15, 0.8, 0.14, 0.84],
    3, 1, [-0.34, 0.8, -0.28, 0.83, -0.21, 0.83, -0.19, 0.75, -0.21, 0.68, -0.27, 0.66, -0.32, 0.72],
    4, 1, [-0.66, -0.04, -0.03, -0.02, -0.05, 0.15, -0.19, 0.24, -0.3, 0.33, -0.43, 0.49, -0.53, 0.49, -0.6, 0.29],
    4, 2, [0.06, -0.04, 0.33, -0.05, 0.32, 0.21, 0.28, 0.44, 0.21, 0.69, 0.11, 0.71, -0.01, 0.64, -0.07, 0.45, 0.08, 0.29],
    4, 1, [0.33, -0.05, 0.68, -0.06, 0.64, 0.24, 0.4, 0.34, 0.32, 0.22],
    4, 1, [-0.22, 0.41, -0.05, 0.41, -0.01, 0.64, -0.09, 0.76, -0.14, 0.85, -0.18, 0.74, -0.24, 0.66],
    4, 2, [-0.08, 0.54, -0.12, 0.58, -0.16, 0.56, -0.2, 0.51, -0.18, 0.46, -0.13, 0.44, -0.09, 0.47],
    4, 2, [-0.13, 0.89, -0.15, 0.91, -0.17, 0.92, -0.18, 0.87, -0.17, 0.82, -0.15, 0.8, -0.14, 0.84],
    4, 1, [0.34, 0.8, 0.28, 0.83, 0.21, 0.83, 0.19, 0.75, 0.21, 0.68, 0.27, 0.66, 0.32, 0.72],
  ],
  web: [
    0, 3, [-0.67, 0.69, -0.4, 0.63, -0.46, 0.07, -0.39, -0.06, -0.48, -0.12, -0.64, 0.02],
    0, 1, [-0.18, 0.49, -0.07, 0.48, 0.02, 0.38, 0.16, 0.35, 0.35, 0.37, 0.42, 0.52, 0.44, 0.8, 0.58, 0.72, 0.53, 0.46, 0.65, 0.38, 0.62, 0.26, 0.5, 0.28, 0.41, 0.09, 0.27, 0.13, 0.11, 0.13, -0.01, 0.23, -0.09, 0.38, -0.19, 0.41],
    0, 1, [-0.64, -0.04, -0.34, -0.04, 0.03, -0.11, 0.42, -0.18, 0.43, -0.11, 0.04, -0.06, -0.33, 0.04, -0.63, 0.12],
    0, 1, [-0.6, -0.05, -0.43, -0.27, -0.35, -0.56, -0.38, -0.8, -0.24, -0.79, -0.27, -0.52, -0.37, -0.21, -0.52, 0.07],
    0, 1, [0.14, -0.2, 0.07, -0.45, 0, -0.6, -0.22, -0.66, -0.18, -0.8, 0.04, -0.69, 0.11, -0.47, 0.17, -0.21],
    0, 1, [0.27, 0.12, 0.21, -0.12, 0.23, -0.13, 0.3, 0.11],
    0, 1, [-0.36, 0.43, -0.38, 0.41, -0.42, 0.43, -0.42, 0.47, -0.41, 0.51, -0.37, 0.5, -0.35, 0.47],
    0, 1, [0.4, -0.13, 0.65, -0.15, 0.66, -0.37, 0.64, -0.61, 0.51, -0.74, 0.33, -0.73, 0.3, -0.56, 0.45, -0.4],
    1, 1, [-0.44, -0.01, 0.1, -0.08, 0.07, 0.16, -0.13, 0.45, -0.27, 0.49, -0.4, 0.24],
    1, 1, [-0.37, 0.36, -0.28, 0.64, -0.37, 1.01, -0.32, 1.06, -0.23, 0.66, -0.29, 0.28],
    1, 1, [0.27, 0.01, 0.66, -0.04, 0.56, 0.25, 0.35, 0.23],
    1, 1, [0.21, 0.61, 0.42, 0.64, 0.59, 0.51, 0.56, 0.27, 0.41, 0.47, 0.21, 0.55],
    1, 1, [-0.64, 0.41, -0.47, 0.8, -0.42, 1.05, -0.65, 0.93],
    1, 1, [0.03, 0.72, 0.01, 0.74, -0.02, 0.72, -0.03, 0.67, -0.02, 0.63, 0.02, 0.62, 0.03, 0.67],
    1, 1, [0.12, 0.85, 0.23, 1.04, 0.45, 0.98, 0.45, 0.91, 0.25, 0.91, 0.13, 0.8],
    2, 1, [0.44, -0.01, -0.1, -0.08, -0.07, 0.16, 0.13, 0.45, 0.27, 0.49, 0.4, 0.24],
    2, 1, [0.37, 0.36, 0.28, 0.64, 0.37, 1.01, 0.32, 1.06, 0.23, 0.66, 0.29, 0.28],
    2, 1, [-0.27, 0.01, -0.66, -0.04, -0.56, 0.25, -0.35, 0.23],
    2, 1, [-0.21, 0.61, -0.42, 0.64, -0.59, 0.51, -0.56, 0.27, -0.41, 0.47, -0.21, 0.55],
    2, 1, [0.64, 0.41, 0.47, 0.8, 0.42, 1.05, 0.65, 0.93],
    2, 1, [-0.03, 0.72, -0.01, 0.74, 0.02, 0.72, 0.03, 0.67, 0.02, 0.63, -0.02, 0.62, -0.03, 0.67],
    2, 1, [-0.12, 0.85, -0.23, 1.04, -0.45, 0.98, -0.45, 0.91, -0.25, 0.91, -0.13, 0.8],
    3, 1, [0.44, -0.01, -0.1, -0.08, -0.07, 0.16, 0.13, 0.45, 0.27, 0.49, 0.4, 0.24],
    3, 1, [0.37, 0.36, 0.28, 0.64, 0.37, 1.01, 0.32, 1.06, 0.23, 0.66, 0.29, 0.28],
    3, 1, [-0.27, 0.01, -0.66, -0.04, -0.56, 0.25, -0.35, 0.23],
    3, 1, [-0.21, 0.61, -0.42, 0.64, -0.59, 0.51, -0.56, 0.27, -0.41, 0.47, -0.21, 0.55],
    3, 1, [0.64, 0.41, 0.47, 0.8, 0.42, 1.05, 0.65, 0.93],
    3, 1, [-0.03, 0.72, -0.01, 0.74, 0.02, 0.72, 0.03, 0.67, 0.02, 0.63, -0.02, 0.62, -0.03, 0.67],
    3, 1, [-0.12, 0.85, -0.23, 1.04, -0.45, 0.98, -0.45, 0.91, -0.25, 0.91, -0.13, 0.8],
    4, 1, [-0.44, -0.01, 0.1, -0.08, 0.07, 0.16, -0.13, 0.45, -0.27, 0.49, -0.4, 0.24],
    4, 1, [-0.37, 0.36, -0.28, 0.64, -0.37, 1.01, -0.32, 1.06, -0.23, 0.66, -0.29, 0.28],
    4, 1, [0.27, 0.01, 0.66, -0.04, 0.56, 0.25, 0.35, 0.23],
    4, 1, [0.21, 0.61, 0.42, 0.64, 0.59, 0.51, 0.56, 0.27, 0.41, 0.47, 0.21, 0.55],
    4, 1, [-0.64, 0.41, -0.47, 0.8, -0.42, 1.05, -0.65, 0.93],
    4, 1, [0.03, 0.72, 0.01, 0.74, -0.02, 0.72, -0.03, 0.67, -0.02, 0.63, 0.02, 0.62, 0.03, 0.67],
    4, 1, [0.12, 0.85, 0.23, 1.04, 0.45, 0.98, 0.45, 0.91, 0.25, 0.91, 0.13, 0.8],
  ],
  streaks: [
    0, 1, [-0.8, 0.8, 0.8, 0.8, 0.76, -0.8, -0.77, -0.8],
    0, 0, [-0.02, 0.57, 0.28, 0.62, 0.36, 0.32, 0.52, 0.25, 0.69, 0.3, 0.67, -0.2, 0.5, -0.23, 0.32, -0.18, 0.08, -0.2, 0.05, 0.1, 0.21, 0.16, 0.04, 0.36],
    0, 1, [0.34, -0.09, 0.47, 0.04, 0.51, -0.01, 0.52, 0.02, 0.46, 0.09, 0.32, -0.03],
    1, 1, [-0.8, -0.12, 0.8, -0.12, 0.64, 0.41, 0.43, 0.47, 0.23, 0.41, 0.02, 0.47, -0.2, 0.44, -0.4, 0.51, -0.66, 0.48],
    1, 1, [-0.54, 0.45, -0.44, 0.84, -0.42, 0.84, -0.48, 0.45],
    1, 1, [-0.37, 0.44, -0.28, 0.96, -0.23, 0.96, -0.24, 0.43],
    1, 1, [-0.15, 0.42, -0.1, 0.96, -0.05, 0.96, -0.04, 0.42],
    1, 1, [0.28, 0.4, 0.24, 0.87, 0.26, 0.87, 0.37, 0.4],
    1, 1, [0.49, 0.39, 0.48, 0.67, 0.49, 0.66, 0.54, 0.39],
    1, 1, [-0.32, 1.01, -0.18, 1.02, -0.02, 1.02, -0.02, 1, -0.18, 0.99, -0.32, 0.99],
    2, 1, [0.8, -0.12, -0.8, -0.12, -0.64, 0.41, -0.43, 0.47, -0.23, 0.41, -0.02, 0.47, 0.2, 0.44, 0.4, 0.51, 0.66, 0.48],
    2, 1, [0.54, 0.45, 0.44, 0.84, 0.42, 0.84, 0.48, 0.45],
    2, 1, [0.37, 0.44, 0.28, 0.96, 0.23, 0.96, 0.24, 0.43],
    2, 1, [0.15, 0.42, 0.1, 0.96, 0.05, 0.96, 0.04, 0.42],
    2, 1, [-0.28, 0.4, -0.24, 0.87, -0.26, 0.87, -0.37, 0.4],
    2, 1, [-0.49, 0.39, -0.48, 0.67, -0.49, 0.66, -0.54, 0.39],
    2, 1, [0.32, 1.01, 0.18, 1.02, 0.02, 1.02, 0.02, 1, 0.18, 0.99, 0.32, 0.99],
    3, 1, [0.8, -0.12, -0.8, -0.12, -0.64, 0.41, -0.43, 0.47, -0.23, 0.41, -0.02, 0.47, 0.2, 0.44, 0.4, 0.51, 0.66, 0.48],
    3, 1, [0.54, 0.45, 0.44, 0.84, 0.42, 0.84, 0.48, 0.45],
    3, 1, [0.37, 0.44, 0.28, 0.96, 0.23, 0.96, 0.24, 0.43],
    3, 1, [0.15, 0.42, 0.1, 0.96, 0.05, 0.96, 0.04, 0.42],
    3, 1, [-0.28, 0.4, -0.24, 0.87, -0.26, 0.87, -0.37, 0.4],
    3, 1, [-0.49, 0.39, -0.48, 0.67, -0.49, 0.66, -0.54, 0.39],
    3, 1, [0.32, 1.01, 0.18, 1.02, 0.02, 1.02, 0.02, 1, 0.18, 0.99, 0.32, 0.99],
    4, 1, [-0.8, -0.12, 0.8, -0.12, 0.64, 0.41, 0.43, 0.47, 0.23, 0.41, 0.02, 0.47, -0.2, 0.44, -0.4, 0.51, -0.66, 0.48],
    4, 1, [-0.54, 0.45, -0.44, 0.84, -0.42, 0.84, -0.48, 0.45],
    4, 1, [-0.37, 0.44, -0.28, 0.96, -0.23, 0.96, -0.24, 0.43],
    4, 1, [-0.15, 0.42, -0.1, 0.96, -0.05, 0.96, -0.04, 0.42],
    4, 1, [0.28, 0.4, 0.24, 0.87, 0.26, 0.87, 0.37, 0.4],
    4, 1, [0.49, 0.39, 0.48, 0.67, 0.49, 0.66, 0.54, 0.39],
    4, 1, [-0.32, 1.01, -0.18, 1.02, -0.02, 1.02, -0.02, 1, -0.18, 0.99, -0.32, 0.99],
  ],
  confetti: [
    0, 1, [-0.8, 0.8, 0.8, 0.8, 0.79, -0.8, -0.74, -0.8],
    0, 2, [-0.28, 0.3, -0.44, 0.21, -0.62, 0.23, -0.67, 0.39, -0.53, 0.48, -0.33, 0.47],
    0, 2, [0.12, 0.28, -0.08, 0.23, -0.19, 0.46, -0.11, 0.66, 0.11, 0.71, 0.19, 0.46],
    0, 2, [-0.56, -0.19, -0.7, -0.11, -0.67, 0.07, -0.54, 0.13, -0.39, 0.04, -0.44, -0.13],
    0, 2, [-0.41, 0.09, -0.42, 0.23, -0.35, 0.37, -0.23, 0.31, -0.21, 0.17, -0.29, 0.04],
    0, 2, [-0.34, 0.08, -0.21, 0.28, 0, 0.29, 0.14, 0.15, -0.01, -0.03, -0.22, -0.08],
    0, 2, [-0.01, 0.08, 0.2, 0.09, 0.38, -0.04, 0.43, -0.19, 0.22, -0.17, 0.02, -0.07],
    0, 2, [-0.13, 0.08, 0.01, -0.01, 0.04, -0.19, -0.01, -0.33, -0.15, -0.22, -0.2, -0.04],
    0, 2, [-0.24, -0.06, -0.2, -0.23, -0.23, -0.41, -0.36, -0.4, -0.43, -0.26, -0.38, -0.07],
    0, 2, [-0.27, -0.42, -0.34, -0.65, -0.54, -0.74, -0.7, -0.7, -0.61, -0.48, -0.42, -0.35],
    0, 2, [0.04, -0.49, -0.09, -0.58, -0.25, -0.57, -0.26, -0.39, -0.16, -0.28, 0.01, -0.32],
    0, 2, [0.37, -0.7, 0.24, -0.73, 0.18, -0.6, 0.24, -0.48, 0.38, -0.46, 0.42, -0.6],
    0, 2, [0.56, -0.24, 0.53, -0.35, 0.48, -0.32, 0.45, -0.23, 0.47, -0.09, 0.52, -0.07, 0.57, -0.11],
    0, 3, [-0.12, -0.69, -0.2, -0.72, -0.3, -0.73, -0.35, -0.68, -0.31, -0.63, -0.23, -0.6, -0.16, -0.64],
    1, 1, [-0.8, -0.12, 0.79, -0.12, 0.76, 0.37, -0.71, 0.36],
    1, 3, [-0.03, 0.17, -0.11, 0.23, -0.22, 0.25, -0.3, 0.16, -0.27, 0.07, -0.18, 0.01, -0.08, 0.08],
    2, 1, [-0.8, -0.12, 0.79, -0.12, 0.76, 0.37, -0.71, 0.36],
    3, 1, [-0.8, -0.12, 0.79, -0.12, 0.76, 0.37, -0.71, 0.36],
    4, 1, [-0.8, -0.12, 0.79, -0.12, 0.76, 0.37, -0.71, 0.36],
  ],
  storm: [
    0, 1, [-0.78, 0.37, -0.27, 0.26, -0.03, 0.17, -0.05, -0.24, 0.14, -0.4, 0.23, -0.47, 0.43, -0.55, 0.66, -0.8, -0.73, -0.8],
    0, 1, [-0.23, 0.78, 0.41, 0.79, 0.33, 0.37, 0.23, 0.29, 0.09, 0.4, -0.03, 0.56],
    0, 2, [-0.8, 0.77, -0.48, 0.71, -0.26, 0.56, -0.31, 0.38, -0.51, 0.22, -0.69, 0.33],
    0, 2, [-0.27, 0.52, -0.08, 0.5, 0.09, 0.41, 0.1, 0.44, -0.08, 0.62, -0.27, 0.6],
    0, 2, [0.3, 0.53, 0.45, 0.63, 0.74, 0.71, 0.73, 0.42, 0.52, 0.39, 0.4, 0.31],
    0, 2, [0.53, 0.11, 0.72, 0.21, 0.7, -0.65, 0.6, -0.54],
    0, 1, [0.2, -0.12, 0.36, -0.16, 0.44, -0.39, 0.27, -0.34],
    0, 2, [0.22, -0.36, 0.41, -0.39, 0.38, -0.52, 0.25, -0.49],
    1, 1, [-0.77, -0.11, 0.73, -0.12, 0.72, 0.01, 0.33, 0.11, 0.13, 0.15, 0.13, 0.39, -0.04, 0.32, -0.14, 0.38, -0.21, 0.53, -0.34, 0.47, -0.45, 0.6, -0.59, 0.6, -0.62, 0.79],
    1, 0, [-0.24, 0.45, -0.3, 0.52, -0.39, 0.49, -0.47, 0.42, -0.43, 0.33, -0.35, 0.3, -0.25, 0.34],
    1, 3, [-0.48, 0.38, -0.39, 0.3, -0.26, 0.31, -0.2, 0.53, -0.18, 0.52, -0.22, 0.23, -0.41, 0.21, -0.5, 0.31],
    1, 3, [-0.11, 0.07, 0.04, 0.17, -0.04, 0.34, -0.14, 0.33],
    1, 3, [0.45, 0.51, 0.38, 0.63, 0.29, 0.63, 0.26, 0.47, 0.28, 0.29, 0.38, 0.24, 0.45, 0.34],
    1, 3, [-0.07, 0.93, 0.03, 0.87, 0.11, 0.77, 0.09, 0.74, 0.01, 0.81, -0.08, 0.9],
    1, 3, [-0.41, 0.74, -0.42, 0.76, -0.44, 0.75, -0.45, 0.73, -0.44, 0.71, -0.43, 0.7, -0.41, 0.71],
    3, 1, [0.77, -0.11, -0.73, -0.12, -0.72, 0.01, -0.33, 0.11, -0.13, 0.15, -0.13, 0.39, 0.04, 0.32, 0.14, 0.38, 0.21, 0.53, 0.34, 0.47, 0.45, 0.6, 0.59, 0.6, 0.62, 0.79],
    3, 0, [0.24, 0.45, 0.3, 0.52, 0.39, 0.49, 0.47, 0.42, 0.43, 0.33, 0.35, 0.3, 0.25, 0.34],
    3, 3, [0.48, 0.38, 0.39, 0.3, 0.26, 0.31, 0.2, 0.53, 0.18, 0.52, 0.22, 0.23, 0.41, 0.21, 0.5, 0.31],
    3, 3, [0.11, 0.07, -0.04, 0.17, 0.04, 0.34, 0.14, 0.33],
    3, 3, [-0.45, 0.51, -0.38, 0.63, -0.29, 0.63, -0.26, 0.47, -0.28, 0.29, -0.38, 0.24, -0.45, 0.34],
    3, 3, [0.07, 0.93, -0.03, 0.87, -0.11, 0.77, -0.09, 0.74, -0.01, 0.81, 0.08, 0.9],
    3, 3, [0.41, 0.74, 0.42, 0.76, 0.44, 0.75, 0.45, 0.73, 0.44, 0.71, 0.43, 0.7, 0.41, 0.71],
    4, 1, [0.77, -0.11, -0.73, -0.12, -0.72, 0.01, -0.33, 0.11, -0.13, 0.15, -0.13, 0.39, 0.04, 0.32, 0.14, 0.38, 0.21, 0.53, 0.34, 0.47, 0.45, 0.6, 0.59, 0.6, 0.62, 0.79],
    4, 0, [0.24, 0.45, 0.3, 0.52, 0.39, 0.49, 0.47, 0.42, 0.43, 0.33, 0.35, 0.3, 0.25, 0.34],
    4, 3, [0.48, 0.38, 0.39, 0.3, 0.26, 0.31, 0.2, 0.53, 0.18, 0.52, 0.22, 0.23, 0.41, 0.21, 0.5, 0.31],
    4, 3, [0.11, 0.07, -0.04, 0.17, 0.04, 0.34, 0.14, 0.33],
    4, 3, [-0.45, 0.51, -0.38, 0.63, -0.29, 0.63, -0.26, 0.47, -0.28, 0.29, -0.38, 0.24, -0.45, 0.34],
    4, 3, [0.07, 0.93, -0.03, 0.87, -0.11, 0.77, -0.09, 0.74, -0.01, 0.81, 0.08, 0.9],
    4, 3, [0.41, 0.74, 0.42, 0.76, 0.44, 0.75, 0.45, 0.73, 0.44, 0.71, 0.43, 0.7, 0.41, 0.71],
    2, 2, [-0.8, -0.1, 0.8, -0.1, 0.8, 1.2, -0.8, 1.2],
  ],
  seam: [
    0, 1, [-0.17, 0.75, 0.06, 0.41, 0.05, 0.23, -0.01, 0.1, 0.06, -0.07, 0.09, -0.3, 0.1, -0.38, 0.01, -0.5, -0.17, -0.58, 0.29, -0.74, 0.68, -0.71, 0.76, -0.33, 0.73, 0.68],
  ],
};

const snapPoured = (name) => {
  const list = SNAP_POURS[name], faces = [0, 1, 2, 3, 4].map((f) => list.flatMap((v, i) => (i % 3 === 0 && v === f ? [[list[i + 1], list[i + 2]]] : [])));
  return (x, y, z) => {
    begin();
    add(cap(x, y, z, 0.64, 0.07, 0, 1.1), 0);
    if (z > 0.7) carve(hypot(x, z - 3.66 - 0.05 * y) - 2.61, 0.05, 0);
    if (dist() > 0.06) return dist();
    const k = 0.64 / (1 - 0.36 * clamp(z / 1.1)), Y = y - 0.04 * clamp(z / 1.1), lid = z > 1.0, ns = abs(Y) > abs(x);
    const f = lid ? 0 : ns ? (Y < 0 ? 1 : 3) : x < 0 ? 2 : 4, w = 0.03 * (noise(x * 9, y * 9, z * 9, 3) - 0.5);
    const u = lid ? x : k * (f === 1 ? x : f === 3 ? -x : f === 2 ? -Y : Y), v = lid ? Y : 1.06 - z;
    for (const [m, line] of faces[f]) paint(poly(u + w, v - w, line), m);
    return dist();
  };
};
/** Layers around the right edge of the top: blue, a paler blue, a thin red one. */
const snapLayers = (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.07, 0, 1.1), 0);
  if (z > 0.7) carve(hypot(x, z - 3.66 - 0.05 * y) - 2.61, 0.05, 0);
  const d = hypot((x - 0.68) * 0.95, (z - 1.06) * 1.25) + 0.05 * sin(y * 6 + 0.6) + 0.05 * y;
  paint(d - 0.7, 1); paint(d - 0.56, z < 0.82 ? 3 : 2);
  return dist();
};

model('c8c9f935', 'BoomSnap Caps', 'Blanks', 'body top band chip', { top: 'body', chip: 'band' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.07, 0, 1.1), 0);
  if (z > 0.7) carve(hypot(x, z - 3.66 - 0.05 * y) - 2.61, 0.05, 0);
  paint(0.7 - z, 1);
  return dist();
}, { step: 0.75, shapes: {
  band: {
    map: (x, y, z) => { begin(); add(cap(x, y, z, 0.64, 0.07, 0, 1.1), 0); if (z > 0.7) carve(hypot(x, z - 3.66 - 0.05 * y) - 2.61, 0.05, 0); const h = z + 0.03 * sin(x * 4 + y * 3); paint(0.66 - h, 2); paint(0.76 - h, 1); return dist(); },
    of: (name, at) => at === 4 || at === 12,
  },
  spill: { map: snapPoured('spill'), of: (name, at) => at === 2 },
  blobs: { map: snapPoured('blobs'), of: (name, at) => at === 5 },
  web: { map: snapPoured('web'), of: (name, at) => at === 6 },
  streaks: { map: snapPoured('streaks'), of: (name, at) => at === 8 },
  confetti: { map: snapPoured('confetti'), of: (name, at) => at === 11 },
  storm: { map: snapPoured('storm'), of: (name, at) => at === 13 },
  seam: { map: snapPoured('seam'), of: (name, at) => at === 15 },
  layers: { map: snapLayers, of: (name, at) => at === 16 },
  gear: {
    map: (x, y, z) => {
      begin(); add(cap(x, y, z, 0.64, 0.07, 0, 1.1), 0); if (z > 0.7) carve(hypot(x, z - 3.66 - 0.05 * y) - 2.61, 0.05, 0);
      paint(0.5 + 0.05 * sin(x * 5) - z, 1);
      if (z > 0.8) { const r = hypot(x, y - 0.05), a = atan2(y - 0.05, x); paint(max(r - 0.47 - 0.05 * sign(sin(a * 18)), -min(disc(x + 0.16, y - 0.22, 0.13), disc(x - 0.2, y - 0.02, 0.1), disc(x + 0.06, y + 0.2, 0.12))), 2); }
      return dist();
    },
    of: (name, at) => at === 17,
  },
} });

// --- BoomSnap Caps: Mini Keyper -----------------------------------------------------------------------
// The little car that did the Italian job, blown up to fill a key: round lamps, a pinched bonnet, a big upright
// windscreen, and a pale roof with a button on it.

const miniKeyperSide = [-0.98, 0.02, -1.0, 0.34, -0.9, 0.56, -0.28, 0.78, 0.12, 1.26, 0.26, 1.32, 0.72, 1.3, 0.84, 1.2, 0.98, 0.66, 1.0, 0.02];

model('72cdc4cf', 'BoomSnap Caps', 'Mini Keyper', 'body roof button glass lamp grille', { roof: 'body', button: 'roof', glass: 'body', lamp: 'body', grille: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Wide at the sills, narrow at the roof.
  add(smax(poly(y, z, miniKeyperSide) - 0.02, ax - 0.95 + 0.52 * max(0, z - 0.55) + 0.05 * smooth(0.4, 0, z), 0.14), 0);
  if (dist() > 0.8) return dist() - 0.55;
  if (z > 1.12) paint(1.19 - z - 0.04 * smooth(0.15, 0.35, y), 1);
  // Windscreen, side and rear glass, framed by the pillars.
  sink(max(poly(y, z, [-0.34, 0.82, 0.02, 1.2, 0.3, 1.16, 0.1, 0.78]), ax - 0.78 + 0.52 * (z - 0.6)), 0.035, 3);
  if (ax > 0.5 && y > -0.2) {
    sink(min(poly(y, z, [-0.02, 0.8, 0.14, 1.1, 0.34, 1.12, 0.34, 0.8]), poly(y, z, [0.42, 0.8, 0.42, 1.12, 0.68, 1.1, 0.8, 0.8])) + 0.02, 0.035, 3);
    if (dist() < 0.04) swell(-0.03 * smooth(0.03, 0.01, abs(rect(y - 0.14, z - 0.42, 0.26, 0.34, 0.05))) * smooth(0.8, 0.7, z));
  }
  // Wipers lying at its foot.
  if (y < 0 && z > 0.7) add(min(limb(x, y, z, -0.42, -0.3, 0.85, -0.04, -0.27, 0.87, 0.028), limb(x, y, z, 0.1, -0.3, 0.85, 0.48, -0.27, 0.87, 0.028)), 0);
  // Wings swell over the wheels and run back from the lamps; the bonnet lies between two grooves.
  melt(limb(ax, y, z, 0.68, -0.8, 0.42, 0.76, -0.2, 0.56, 0.23, 0.17), 0.08, 0);
  if (z > 0.5 && y < -0.26 && dist() < 0.05) swell(-0.045 * smooth(0.045, 0.015, abs(ax - 0.3 - 0.12 * (y + 0.6))));
  if (ax > 0.6) for (const w of [-0.6, 0.6]) {
    const r = hypot(y - w, z - 0.16);
    melt(max(abs(r - 0.29) - 0.05, 0.8 - ax, ax - 1.02), 0.05, 0);
    carve(max(r - 0.23, 0.9 - ax), 0.03, 0);
    add(smax(r - 0.2, ax - 0.93, 0.05), 0);
  }
  if (y < -0.5) {
    // Lamps, the badge on the nose, a barred grille and the bumper.
    add(egg(ax - 0.67, y + 0.86, z - 0.43, 0.2, 0.21, 0.19), 4);
    if (dist() < 0.05) swell(-0.035 * smooth(0.03, 0.01, abs(hypot(ax - 0.67, z - 0.44) - 0.2)) * smooth(-0.72, -0.8, y));
    carve(max(rect(x, z - 0.36, 0.34, 0.12, 0.08), y + 0.96), 0.02, 5);
    add(max(abs(every(z - 0.36, 3, 0.075)) - 0.018, ax - 0.33, abs(y + 0.97) - 0.03), 5);
    add(ball(x, y + 0.92, z - 0.56, 0.075), 0);
    add(box(x, y + 0.98, z - 0.13, 0.86, 0.07, 0.055, 0.04), 0);
  }
  add(limb(x, y, z, 0, 0.42, 1.28, 0, 0.42, 1.4, 0.085, 0.075), 2);
  return max(dist(), -z);
}, { step: 0.65 });

// --- Nork: N3ko ---------------------------------------------------------------------------------------
// A pillow of a kitten sitting up on the key: broad square head, cross little eyes, both arms resting on its
// belly, and two soles stuck out in front with every pad showing.

const N3KO_BEANS = [[-0.115, 0.02], [-0.07, 0.115], [0.02, 0.15], [0.105, 0.115]];

/** What the N3ko dressed up as somebody else wears on its head. Materials: 11 hood, ears or hat, 12 cheeks, 13 patches, 14 trim, 15 muzzle. */
const n3koWear = (who, x, v, n) => {
  const ax = abs(x), head = box(x, v - 0.34, n - 0.02, 0.85, 0.52, 0.45, 0.42);
  if (who === 'panda') {
    // Pale muzzle, brown stripes from the eyes to the jaw, a spot over each eye, tufts below the ears.
    add(tube(ax, v, n, [0.84, 0.74, 0.02, 0.09, 0.98, 0.58, 0.04, 0.05]), 14);
    if (n > 0.1) { paint(disc((ax - 0.52) * 0.9 - (v + 0.02) * 0.42, (v + 0.02) * 0.9 + (ax - 0.52) * 0.42, 0.13, 0.34), 13); paint(disc(ax - 0.75, v + 0.02, 0.11, 0.26), 14); paint(disc(x, v + 0.02, 0.27, 0.22), 15); paint(disc(ax - 0.25, v - 0.5, 0.085, 0.07), 14); }
  } else if (who === 'bunny' || who === 'jester' || who === 'xeno') {
    // A tight hood; its opening is round, or comes down in a point over the forehead.
    let o = disc(x, v - 0.1, 0.69, who === 'xeno' ? 0.58 : 0.5);
    if (who === 'jester') o = max(o, v - 0.32 - 0.62 * min(ax, 0.32));
    add(smax(head - 0.075, max(-o, 0) > 0 && n > 0 ? -o : -1, 0.07), 11);
    if (who === 'bunny') {
      add(tube(x, v, n, [-0.08, 0.86, 0.06, 0.18, -0.42, 1.0, 0.1, 0.19, -0.74, 0.98, 0.14, 0.17, -0.98, 0.84, 0.18, 0.09]), 11);
      melt(egg(x - 0.34, v - 0.9, n - 0.2, 0.3, 0.28, 0.27), 0.03, 11);
      melt(tube(x, v, n, [0.6, 0.78, 0.1, 0.12, 0.84, 0.4, 0.12, 0.12, 0.88, -0.1, 0.12, 0.1]), 0.06, 11);
      const p = x + 0.7, q = v - 0.6, a = atan2(q, p);
      if (hypot(p, q) < 0.5) { add(egg(hypot(p, q) - 0.13, 0, n - 0.44, 0.1, 0.1, 0.07) - 0.035 * cos(a * 5), 14); add(ball(p, q, n - 0.49, 0.065), 5); }
      add(egg(ax - 0.15, v + 0.27, n - 0.5, 0.17, 0.09, 0.09) - 0.012 * sin(x * 50), 9);
    } else if (who === 'jester') {
      add(tube(x, v, n, [-0.5, 0.74, 0.0, 0.26, -0.74, 0.94, 0.04, 0.15, -0.91, 1.03, 0.08, 0.06]), 11); add(ball(x + 0.93, v - 1.03, n - 0.09, 0.09), 11);
      add(tube(x, v, n, [0.5, 0.74, 0.0, 0.26, 0.78, 0.88, 0.02, 0.15, 1.0, 0.92, 0.04, 0.06]), 11); add(ball(x - 1.02, v - 0.92, n - 0.05, 0.095), 11);
      // The little skull on the brow.
      const g = min(disc(x, v - 0.68, 0.165, 0.13), rect(x, v - 0.55, 0.09, 0.07, 0.03));
      if (g < 0.15 && n > 0.2) { raise(g, 0.05, 14, 0.03); if (material() === 14) paint(min(disc(ax - 0.07, v - 0.67, 0.042, 0.05), disc(x, v - 0.59, 0.02, 0.03)), 3); }
    } else {
      // Teeth along the upper edge, ribs like a folded wing down the sides.
      const a = atan2(x, v - 0.1), k = clamp(round(a / 0.26), -5, 5) * 0.26;
      if (n > 0 && abs(a) < 1.6) add(egg((x - 0.68 * sin(k)) * cos(k) - (v - 0.1 - 0.57 * cos(k)) * sin(k), (v - 0.1 - 0.57 * cos(k)) * cos(k) + (x - 0.68 * sin(k)) * sin(k), n - 0.42 + 0.25 * k * k * 0.3, 0.075, 0.095, 0.08), 14);
      for (let i = 0; i < 4; i++) add(limb(ax, v, n, 0.86, 0.36 - 0.1 * i, 0.12 - 0.12 * i, 0.98 - 0.02 * i, -0.72 + 0.12 * i, 0.02 - 0.14 * i, 0.085, 0.06), 11);
    }
  } else if (who === 'dog') {
    // One ear thrown up, the other hanging, and a few curls between them.
    add(tube(x, v, n, [-0.76, 0.66, 0.0, 0.1, -0.7, 0.92, 0.0, 0.15, -0.42, 1.1, 0.02, 0.15, -0.14, 1.18, 0.02, 0.06]), 11);
    add(tube(x, v, n, [0.68, 0.8, 0.04, 0.1, 0.9, 0.6, 0.1, 0.15, 0.97, 0.26, 0.14, 0.17, 0.95, 0.0, 0.16, 0.1]), 11);
    add(min(ball(x - 0.1, v - 0.86, n - 0.05, 0.1), ball(x + 0.06, v - 0.89, n - 0.05, 0.1), ball(x - 0.25, v - 0.84, n - 0.05, 0.085)), 0);
  } else if (who === 'pup') melt(tube(ax, v, n, [0.56, 0.8, 0.02, 0.1, 0.86, 0.66, 0.08, 0.17, 1.0, 0.3, 0.14, 0.18, 1.02, -0.12, 0.18, 0.17, 1.0, -0.34, 0.2, 0.1]), 0.03, 11);
  else if (who === 'purin') {
    melt(tube(ax, v, n, [0.5, 0.82, 0.02, 0.1, 0.8, 0.8, 0.06, 0.15, 0.98, 0.56, 0.1, 0.17, 0.98, 0.26, 0.14, 0.13]), 0.03, 0);
    add(egg(x - 0.02, v - 0.92, n - 0.02, 0.33, 0.12, 0.3), 11); add(limb(x, v, n, 0, 1.0, 0, 0.03, 1.08, 0, 0.04), 11);
  }
  if (n > 0.2 && (who === 'bunny' || who === 'pup')) paint(disc(ax - 0.5, v + 0.1, 0.1, 0.07), 12);
};

const n3ko = (who) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, cat = who === 'cat' || who === 'panda' || who === 'xeno';
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.1, 0.12, 0.16), 8);
  if (dist() > 0.7) return dist() - 0.45;
  if (z > 0.3) melt(box(x, y - 0.24, z - 0.84, 0.86, 0.66, 0.4, 0.3), 0.04, 0);
  if (n > -0.5) {
    // Belly.
    melt(egg(x, v + 0.55, n - 0.12, 0.56, 0.42, 0.26), 0.1, 8);
    // Ears on the corners, cupped.
    if (v > 0.5 && cat) {
      const u = ax - 0.6 - 0.12 * (v - 0.8), e = smax((abs(u) - 0.32 * (1 - (v - 0.76) / 0.42)) * 0.8, 0.6 - v, 0.1);
      melt(smax(e, abs(n + 0.0) - 0.17, 0.14), 0.1, who === 'panda' ? 14 : who === 'xeno' ? 11 : 0);
      carve(max(e + 0.12, 0.11 - n), 0.04, 1);
    }
    // Head: flat across the top, full in the cheeks, the muzzle pushed forward.
    melt(box(x, v - 0.34, n - 0.02, 0.85, 0.52, 0.45, 0.42), 0.06, 0);
    if (v < 0.0 && v > -0.42 && ax < 0.4) paint(max(disc(x, v + 0.24, 0.3, 0.14), 0.1 - n), 9);
    if (who !== 'cat') n3koWear(who, x, v, n);
    melt(limb(x, v, n, 0, 0.2, 0.36, 0, -0.02, 0.5, 0.16, 0.17), 0.2, 0);
    melt(egg(ax - 0.12, v + 0.07, n - 0.48, 0.17, 0.12, 0.14), 0.1, 0);
    if (n > 0.2) {
      // The brow comes down hard towards the nose.
      const p = ax - 0.38, q = v - 0.14 - 0.24 * p;
      carve(egg(p, q, n - 0.56, 0.22, 0.13, 0.16), 0.08, 0);
      add(egg(p, q, n - 0.41, 0.165, 0.105, 0.09), 2);
      paint(max(disc(p - 0.012, q, 0.13, 0.095), 0.4 - n), 3);
      paint(max(min(disc(x - 0.36, v - 0.17, 0.045, 0.04), disc(x + 0.42, v - 0.17, 0.045, 0.04)), 0.4 - n), 4);
      melt(limb(ax, v, n, 0.18, 0.2, 0.46, 0.52, 0.32, 0.4, 0.05, 0.05), 0.08, 0);
      add(smax(tri(x, 0.06 - v, 0.145), abs(n - 0.65) - 0.05, 0.05), 5);
      carve(max(min(line(ax, v, 0, -0.03, 0, -0.1, 0.014), line(ax, v, 0, -0.1, 0.07, -0.145, 0.015)), 0.4 - n), 0.01, 6);
    }
    // Arms in from the sides, fists nearly meeting.
    const s = limb(ax, v, n, 0.88, -0.22, 0.1, 0.62, -0.34, 0.32, 0.2, 0.21);
    add(s, 7);
    if (who === 'xeno') add(limb(x, v, n, 0.6, -0.3, 0.34, -0.12, -0.12, 0.6, 0.2, 0.17), 0);
    add(limb(ax, v, n, 0.58, -0.36, 0.34, 0.29, -0.42, 0.44, 0.205, 0.18), who === 'panda' ? 13 : 0);
    if (ax < 0.24 && dist() < 0.05) swell(-0.03 * smooth(0.02, 0.006, abs(abs(v + 0.42) - 0.06)));
    // Legs splayed, soles to the front.
    if (v < -0.3) {
      const fx = ax - 0.7, fv = v + 0.76, a = fx * 0.82 + fv * 0.57, b = fv * 0.82 - fx * 0.57;
      add(smax(egg(a, b, n - 0.36, 0.42, 0.23, 0.17), n - 0.5, 0.06), 0);
      // a runs towards the toes: four beans along the end, one split pad below them.
      if (n > 0.3) {
        const t = a - 0.14, g = min(disc(t + 0.02, b, 0.075, 0.09), disc(t - 0.03, abs(b) - 0.05, 0.05, 0.055));
        carve(max(g, 0.44 - n), 0.02, 10);
        for (const [i, j] of N3KO_BEANS) paint(max(disc(t - j - 0.04, b - i * 1.25, 0.034, 0.036), 0.38 - n), 10);
      }
    }
  }
  return max(dist(), -z);
};

model('dfe51160', 'Nork', 'N3ko', 'body ear eye pupil shine nose mouth sleeve shirt collar pad hood cheek patch trim muzzle', { ear: 'body', nose: 'body', sleeve: 'body', shirt: 'body', collar: 'shirt', pad: 'body' }, n3ko('cat'), { step: 0.6, defaults: { eye: '#f4f2ee', pupil: '#1b191f', shine: '#ffffff', mouth: '#4a3034' }, shapes: {
  panda: { map: n3ko('panda'), of: (name, at) => at === 0 },
  bunny: { map: n3ko('bunny'), of: (name, at) => at === 1 },
  jester: { map: n3ko('jester'), of: (name) => name === 'Kuromi' },
  dog: { map: n3ko('dog'), of: (name, at) => at === 3 },
  pup: { map: n3ko('pup'), of: (name, at) => at === 4 },
  purin: { map: n3ko('purin'), of: (name, at) => at === 6 },
  xeno: { map: n3ko('xeno'), of: (name) => name === 'Xenomorph' },
} });

// --- Nork: Stella -------------------------------------------------------------------------------------
// A girl in a peaked cap looking out of a padded block, long hair on both sides, chin just above her two fists.
// A round clip sits over her left temple; the other ear is bare.

model('a6baf5c', 'Nork', 'Stella', 'body hat peak hair skin eye iris pupil line lip glove clip cuff', { peak: 'hat', glove: 'skin', clip: 'body', cuff: 'body', lip: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.2, 1.3, 0.12, 0.14), 0);
  if (dist() > 0.7) return dist() - 0.5;
  if (n > -0.3) {
    // The padded edge of the block.
    melt(max(abs(rect(x, v - 0.06, 0.8, 0.86, 0.24)) - 0.02, abs(n - 0.1) - 0.02) - 0.075, 0.08, 0);
    // Hair, combed straight down in locks.
    const h = tube(ax, v, n, [0.56, 0.5, 0.18, 0.2, 0.73, 0.1, 0.22, 0.19, 0.71, -0.24, 0.24, 0.21, 0.7, -0.5, 0.22, 0.2, 0.66, -0.82, 0.18, 0.16]);
    add(h - 0.016 * sin(ax * 40 + 9 * noise(x * 2, v * 1.8, n * 2, 5)), 3);
    // Face: round, with a small chin.
    add(egg(x, v - 0.1, n - 0.24, 0.66, 0.5, 0.4), 4);
    melt(egg(x, v + 0.13, n - 0.36, 0.44, 0.27, 0.27), 0.1, 4);
    // Ear on one side, clip on the other.
    add(egg(x - 0.92, v - 0.02, n - 0.22, 0.1, 0.17, 0.12), 4);
    if (x > 0.7) carve(egg(x - 0.94, v - 0.03, n - 0.35, 0.045, 0.1, 0.06), 0.03, 4);
    add(smax(hypot(x + 0.88, v - 0.14) - 0.16, abs(n - 0.28) - 0.12, 0.08), 11);
    if (n > 0.25) {
      const p = ax - 0.29, q = v - 0.11 - 0.12 * p;
      carve(egg(p, q, n - 0.68, 0.22, 0.15, 0.12), 0.06, 4);
      add(egg(p, q, n - 0.51, 0.195, 0.145, 0.13), 5);
      if (material() === 5) {
        const e = disc(p, q, 0.195, 0.145);
        paint(disc(ax - 0.28, q, 0.108, 0.116), 6);
        paint(disc(ax - 0.28, q, 0.058, 0.064), 7);
        if (q > 0.04) paint(-e - 0.045, 8);
      }
      paint(max(line(ax, v, 0.42, 0.19, 0.55, 0.27, 0.024), 0.3 - n), 8);
      // Nose and a sulky mouth.
      melt(limb(x, v, n, 0, 0.12, 0.6, 0, -0.04, 0.67, 0.045, 0.075), 0.07, 4);
      add(min(egg(ax - 0.055, v + 0.19, n - 0.62, 0.085, 0.038, 0.05), egg(x, v + 0.255, n - 0.6, 0.095, 0.04, 0.05)), 9);
    }
    // Fringe cut straight under the peak.
    if (v > 0.1 && v < 0.6) add(smax(egg(x, v - 0.4, n - 0.24, 0.66, 0.3, 0.42), 0.27 - 0.24 * x * x - v, 0.03) - 0.014 * sin(x * 52), 3);
    // The hat, and its peak curving down at both ends.
    add(smax(egg(x, v - 0.5, n - 0.12, 0.84, 0.54, 0.54), 0.5 - 0.3 * x * x - v, 0.05), 1);
    add(tube(ax, v, n, [0, 0.47, 0.66, 0.085, 0.36, 0.43, 0.58, 0.085, 0.66, 0.31, 0.4, 0.08, 0.84, 0.17, 0.2, 0.06]), 2);
    // Fists, knuckles out, with the cuffs under them.
    add(egg(ax - 0.3, v + 0.72, n - 0.36, 0.22, 0.12, 0.14), 12);
    const f = box(ax - 0.29, v + 0.52, n - 0.52, 0.265, 0.175, 0.16, 0.14);
    add(f, 10);
    if (f < 0.05) { const g = (ax - 0.29) / 0.13, k = abs(g - round(g - 0.5) - 0.5); if (abs(g) < 1.9) swell(-0.034 * smooth(0.36, 0.5, k > 0.5 ? 1 - k : 0.5 - abs(0.5 - k) > 0.36 ? 0.5 : k)); }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f4f0ec', iris: '#3c8c94', pupil: '#17151a', line: '#2a1e22' } });

// --- BG Caps: Captured V2 -----------------------------------------------------------------------------
// A tall smooth key pinched from behind by a whole hand: two fingers over the left side, two over the back, and
// the thumb coming in from the right. The skin of the key gathers under the tips.

const capturedTwoFingers = [
  [-1.0, -0.34, 0.14, 0.14, -0.9, -0.38, 0.62, 0.145, -0.74, -0.4, 1.06, 0.15, -0.36, -0.34, 1.16, 0.12], [-1.0, 0.14, 0.14, 0.14, -0.9, 0.1, 0.66, 0.145, -0.72, 0.06, 1.12, 0.15, -0.34, 0.02, 1.2, 0.12],
  [-0.34, 1.0, 0.2, 0.14, -0.32, 0.9, 0.74, 0.15, -0.28, 0.72, 1.18, 0.15, -0.15, 0.36, 1.23, 0.125], [0.2, 1.0, 0.2, 0.14, 0.2, 0.9, 0.74, 0.15, 0.22, 0.72, 1.18, 0.15, 0.2, 0.36, 1.23, 0.125],
  [0.99, -0.42, 0.1, 0.13, 0.94, -0.26, 0.6, 0.155, 0.8, -0.12, 1.06, 0.175, 0.38, -0.02, 1.2, 0.15],
];

model('a969a4d0', 'BG Caps', 'Captured V2', 'body finger nail', { finger: 'body', nail: 'finger' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.06, 0, 1.1), 0);
  if (dist() > 0.4) return dist() - 0.25;
  if (dist() < 0.14 && y > -0.9) {
    // The front stays smooth; folds run in to the middle of the top and down the sides and back.
    const X = x, Y = y - 0.08, a = atan2(Y, X), r = hypot(X, Y), w = noise(cos(a) * 3, sin(a) * 3, 1, 3), g = smooth(-0.5, 0.0, y);
    swell(g * (0.045 * sin(a * 11 + 9 * w + 2 * r) * smooth(0.1, 0.4, r) * smooth(0.0, 0.8, z) - 0.02) - 0.05 * smooth(0.34, 0, r) * smooth(0.9, 1.05, z));
  }
  for (const f of capturedTwoFingers) {
    const d = tube(x, y, z, f);
    if (d > 0.3) { add(d, 1); continue; }
    // Knuckles, and a nail lying on top of the tip.
    const k = min(1, hypot(x - f[8], y - f[9], z - f[10]) / 0.22), g = min(1, hypot(x - f[4], y - f[5], z - f[6]) / 0.18);
    add(d - 0.02 * (1 - k * k) - 0.016 * (1 - g * g), 1);
    const ux = f[12] - f[8], uy = f[13] - f[9], l = hypot(ux, uy), t = ((x - f[12]) * ux + (y - f[13]) * uy) / l, s = ((x - f[12]) * uy - (y - f[13]) * ux) / l;
    add(max(egg(t + 0.01, s, z - f[14] - 0.07, 0.17, 0.122, 0.082), -0.15 - t), 2);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- BG Caps: Sad Zombie v1 ---------------------------------------------------------------------------
// The first zombie: skull bare on one side with the brain showing through, a hole of an eye, a small dull one under
// a heavy lid, and a mouth turned down over a great slab of a jaw.

const sadZombieOneMouth = [-0.86, -0.62, -0.72, -0.32, -0.46, -0.13, -0.1, -0.08, 0.4, -0.1, 0.8, -0.12, 1.2, -0.16, 1.2, -0.42, 0.72, -0.32, 0.3, -0.27, -0.1, -0.28, -0.42, -0.38, -0.66, -0.62];

model('d4a92e08', 'BG Caps', 'Sad Zombie v1', 'body bone brain ball eye hole tooth socket', { bone: 'body', brain: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.12, 1.2, 0.4, 0.14), 0);
  if (dist() > 0.9) return dist() - 0.7;
  if (n > -0.2 && n < 1) {
    // Brow over the good eye, cheeks, upper lip, and the jaw below them.
    melt(tube(x, v, n, [0.14, 0.54, 0.42, 0.1, 0.5, 0.7, 0.47, 0.16, 0.86, 0.6, 0.32, 0.13]), 0.1, 0);
    melt(egg(x - 0.62, v - 0.2, n - 0.36, 0.28, 0.17, 0.14), 0.1, 0);
    melt(tube(x, v, n, [-0.84, -0.18, 0.3, 0.12, -0.46, 0.0, 0.42, 0.11, 0.1, 0.02, 0.46, 0.1, 0.8, 0.0, 0.34, 0.11]), 0.1, 0);
    melt(tube(x, v, n, [-0.5, -0.66, 0.42, 0.18, 0.0, -0.52, 0.5, 0.22, 0.46, -0.54, 0.46, 0.21, 0.8, -0.66, 0.3, 0.16]), 0.12, 0);
    if (dist() < 0.06) swell(0.045 * (noise(x * 8, v * 3.4, n * 5, 3) - 0.5) + 0.03 * (noise(x * 3, v * 11, n * 6, 8) - 0.5));
  }
  // Bare skull round the socket and up over the crown, standing a little proud of the skin.
  const edge = 0.07 * sin(x * 9 + 2) + 0.06 * sin(v * 11 + z * 5), b = smin(disc(x + 0.52, v - 0.4, 0.5, 0.44), max(x - 0.24 - edge, 0.56 - v + edge), 0.12);
  if (z > 0.3 && dist() < 0.1) raise(max(b, 0.42 - z + 0.4 * (y + 0.2) + edge), 0.045, 1, 0.05);
  // The hole in the crown, and the brain in it.
  if (z > 0.7) {
    const c = rect(x + 0.42, y - 0.45, 0.42, 0.34, 0.14) + 0.03 * sin(x * 11) + 0.03 * sin(y * 13);
    carve(max(c, 1.02 - z), 0.03, 1);
    if (c < 0.1) {
      const w = sin(x * 13 + 4 * sin(y * 6 + 1)) * sin(y * 12 + 3 * sin(x * 7));
      add(smax(c + 0.03, z - 1.23, 0.1) - 0.045 * abs(w) ** 0.6 + 0.02, 2);
    }
  }
  if (n > 0.05) {
    melt(hypot(hypot(x + 0.47, v - 0.42) - 0.3, n - 0.4) - 0.08, 0.16, 1);
    carve(egg(x + 0.47, v - 0.42, n - 0.56, 0.25, 0.25, 0.32), 0.04, 7);
    add(ball(x + 0.47, v - 0.42, n - 0.28, 0.17), 3);
    carve(egg(x - 0.52, v - 0.44, n - 0.52, 0.22, 0.13, 0.16), 0.04, 5);
    add(egg(x - 0.53, v - 0.42, n - 0.42, 0.17, 0.12, 0.12), 4);
    // The nose has gone: two slits under a ridge.
    melt(limb(x, v, n, 0.03, 0.5, 0.42, 0.03, 0.34, 0.48, 0.06, 0.08), 0.08, 0);
    carve(max(min(line(x, v, 0.0, 0.32, -0.09, 0.14, 0.035), line(x, v, 0.06, 0.32, 0.15, 0.14, 0.035)), 0.32 - n), 0.02, 5);
  }
  if (n > -0.5) {
    carve(max(poly(x, v, sadZombieOneMouth), 0.24 - n - 0.6 * max(0, x - 0.4)), 0.04, 5);
    add(box(x + 0.02, v + 0.17, n - 0.42, 0.085, 0.09, 0.08, 0.03), 6);
    add(box(x - 0.5, v + 0.18, n - 0.38, 0.08, 0.085, 0.08, 0.03), 6);
    add(box(x + 0.5, v + 0.36, n - 0.38, 0.075, 0.09, 0.08, 0.03), 6);
    add(box(x - 0.92, v + 0.24, n - 0.02, 0.05, 0.1, 0.1, 0.03), 6);
  }
  return dist();
}, { step: 0.6, defaults: { ball: '#2a2630', eye: '#f0ece0', socket: '#1d1a24', hole: '#1d1a24', tooth: '#eeeade' } });

// --- Slime Scholar: HOUSE SLIMESCURA (ObsuraxSlime) ---------------------------------------------------
// Obscura's four sockets grown onto a Slime Scholar block: a bud split in a cross, a glassy curl, a small knot, and a
// ribbed leaf lying in the biggest one. The foot of the key stays dark.

const slimescuraLeaf = [0.18, 0.16, 0.84, 0.2, 0.34, -0.08, 0.92, 0.31, 0.52, -0.38, 0.84, 0.23, 0.68, -0.68, 0.66, 0.08];

/** A pod with ribs running along it: lies at (a, b, c), turned by w, as long as l. */
const slimePod = (x, y, z, a, b, c, w, l, r, m) => {
  const p = (x - a) * cos(w) + (y - b) * sin(w), q = (y - b) * cos(w) - (x - a) * sin(w), t = clamp(0.5 - q / l / 2), d = egg(p, q, z - c, r * (0.75 + 0.5 * t), l, 0.17);
  add(d < 0.06 ? d + 0.03 * smooth(0.035, 0.0, min(abs(p), abs(abs(p) - r * 0.45 * sin(PI * clamp(t, 0.05, 0.95))))) : d, m);
};

/** The one-off houses: each its own thing on the same crooked key. */
const slimeHouse = {
  // Three glass eyes round one corner, three ribbed pods fanned out below them.
  spider: (x, y, z) => {
    const s = (x + y) * 0.7071, t = (y - x) * 0.7071;
    begin();
    add(cap(x, y, z, 0.84, 0.16, 0, 0.8), 0);
    if (dist() > 0.9) return dist() - 0.65;
    melt(egg(s, t - 0.35, z - 0.62, 0.8, 0.62, 0.36), 0.16, 1);
    if (dist() < 0.05) swell(0.05 * (noise(x * 4, y * 4, z * 4, 6) - 0.5));
    paint(0.6 + 0.12 * noise(x * 3, y * 3, 1, 8) - z, 1);
    add(ball(s, t - 0.86, z - 1.02, 0.25), 2);
    add(ball(abs(s) - 0.5, t - 0.52, z - 0.98, 0.2), 2);
    slimePod(s, t, z + 0.32 * clamp(-t - 0.1, 0, 1), 0, -0.2, 0.86, 0, 0.62, 0.24, 5);
    slimePod(abs(s), t, z + 0.3 * clamp(-t, 0, 1), 0.47, -0.06, 0.82, -0.36, 0.54, 0.21, 5);
    return max(dist(), -z);
  },
  // A shallow tray: three glass eyes in one corner, dark pods in the other.
  lighthouse: (x, y, z) => {
    begin();
    add(cap(x, y, z, 0.9, 0.08, 0, 0.82), 0);
    if (dist() > 0.9) return dist() - 0.65;
    if (dist() < 0.05) swell(0.03 * (noise(x * 5, y * 5, z * 5, 6) - 0.5));
    carve(smax(rect(x, y - 0.03, 0.75, 0.75, 0.14), 0.64 + 0.08 * noise(x * 4, y * 4, 1, 3) - z, 0.06), 0.05, 1);
    for (const [a, b, r] of [[-0.42, 0.42, 0.25], [0.14, 0.46, 0.23], [-0.46, -0.16, 0.23]]) { melt(ring(x - a, y - b, z - 0.7, r, 0.06), 0.05, 1); add(ball(x - a, y - b, z - 0.86, r), 2); }
    slimePod(x, y, z, 0.56, 0.2, 0.84, 0.25, 0.42, 0.17, 3);
    slimePod(x, y, z, 0.24, -0.16, 0.86, 0.7, 0.38, 0.19, 4);
    slimePod(x, y, z, -0.06, -0.52, 0.84, 1.1, 0.44, 0.17, 3);
    return max(dist(), -z);
  },
  // A frog of a thing: two pearls for eyes over one big round socket, warts down the right side.
  socket: (x, y, z) => {
    const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    add(wedge(x, y, z, 0.9, 0.3, 1.1, 0.3, 0.28), 0);
    if (dist() > 0.9) return dist() - 0.65;
    add(ball(x + 0.5, v - 0.86, n - 0.12, 0.2), 2);
    add(ball(x - 0.2, v - 0.9, n - 0.12, 0.25), 2);
    if (n > 0) {
      paint(-v - 0.32 + 0.3 * noise(x * 4, v * 4, 1, 5), 1);
      const p = x + 0.26, q = v - 0.2, r = hypot(p, q);
      melt(hypot(r - 0.4, n - 0.3) - 0.075, 0.05, 3);
      carve(egg(p, q, n - 0.5, 0.36, 0.36, 0.34), 0.03, 4);
    }
    if (x > 0.5 && n > -0.3) for (let i = 0; i < 12; i++) add(ball(x - 0.74 - 0.12 * (i % 3), v - 0.5 + 0.13 * i - 0.05 * (i % 3), n - 0.3 + 0.13 * (i % 3) + 0.03, 0.062), 5);
    return max(dist(), -z);
  },
  // A face pressed into the key: two swirling sockets and a long row of gums.
  gums: (x, y, z) => {
    const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
    begin();
    add(wedge(x, y, z, 0.88, 0.1, 1.1, 0.26, 0.12), 0);
    if (dist() > 0.9) return dist() - 0.65;
    if (n > 0) {
      paint(-v - 0.62 + 0.1 * noise(x * 4, v * 4, 1, 5), 1);
      for (const [a, b, r] of [[-0.36, 0.42, 0.34], [0.46, 0.3, 0.26]]) {
        const p = x - a, q = v - b, d = hypot(p, q * 1.15);
        if (d < r + 0.25) {
          melt(hypot(d - r, n - 0.28) - 0.07, 0.06, 1);
          carve(egg(p, q * 1.15, n - 0.44, r, r, 0.26), 0.04, 3);
          melt(hypot(d - r * 0.62, n - 0.2) - 0.04, 0.03, 3);
          add(ball(p, q, n - 0.16, r * 0.42), 2);
        }
      }
      melt(limb(x, v, n, 0.12, 0.5, 0.3, 0.1, 0.06, 0.38, 0.06, 0.09), 0.06, 1);
      // Teeth hang along a curve from the left cheek to the right one.
      const m = v + 0.3 - 0.32 * x * x - 0.1 * x, i = clamp(round(x / 0.155), -5, 5);
      carve(smax(abs(m) - 0.2, abs(x) - 0.86, 0.05), 0.03, 4);
      add(egg(x - i * 0.155, m, n - 0.24 + 0.04 * abs(i) * 0.2, 0.082, 0.2, 0.12), 5);
    }
    return max(dist(), -z);
  },
};

model('183c1797', 'Slime Scholar', 'HOUSE SLIMESCURA (ObsuraxSlime)', 'body top bud curl knot leaf', { top: 'body', bud: 'top', curl: 'top', knot: 'top', leaf: 'top' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.84, 0.16, 0, 0.72), 0);
  if (dist() > 0.9) return dist() - 0.65;
  if (dist() < 0.05) swell(0.05 * (noise(x * 3, y * 3, z * 3, 6) - 0.5));
  melt(limb(x, y, z, -0.1, 0.1, 0.45, -0.52, 0.52, 0.76, 0.34, 0.25), 0.2, 0);
  melt(limb(x, y, z, 0.1, 0.1, 0.45, 0.5, 0.58, 0.74, 0.34, 0.23), 0.2, 0);
  melt(limb(x, y, z, -0.1, -0.1, 0.45, -0.6, -0.5, 0.62, 0.34, 0.2), 0.2, 0);
  paint(0.46 + 0.14 * noise(x * 3, y * 3, 1, 8) + 0.12 * smooth(-0.6, -1, y) - z, 1);
  // Upper left: the split bud.
  melt(ring(x + 0.52, y - 0.52, z - 0.92, 0.28, 0.065), 0.04, 2);
  add(egg(x + 0.52, y - 0.52, z - 1.0, 0.25, 0.25, 0.26), 2);
  if (z > 0.95) carve(max(min(abs(x + 0.52 + 0.1 * (y - 0.52)), abs(y - 0.54 + 0.5 * (x + 0.52) ** 2)) - 0.022, hypot(x + 0.52, y - 0.52) - 0.24), 0.04, 2);
  // Upper right: a curl out of a ring.
  melt(ring(x - 0.5, y - 0.56, z - 0.92, 0.25, 0.075), 0.04, 3);
  add(tube(x, y, z, [0.38, 0.5, 0.96, 0.13, 0.52, 0.58, 1.14, 0.145, 0.74, 0.7, 1.18, 0.12, 0.84, 0.68, 1.06, 0.08]), 3);
  // Lower left: a knot.
  melt(ring(x + 0.6, y + 0.48, z - 0.8, 0.2, 0.08), 0.04, 4);
  add(tube(x, y, z, [-0.54, -0.38, 0.82, 0.09, -0.6, -0.52, 0.94, 0.105, -0.68, -0.64, 0.86, 0.08]), 4);
  // Lower right: the ribbed leaf in its rim.
  melt(max(ring(x - 0.34, y + 0.06, z - 0.88 + 0.16 * (x - 0.34 - y - 0.06), 0.38, 0.06), x - y - 0.95), 0.05, 5);
  const f = tube(x, y, z, slimescuraLeaf);
  add(f, 5);
  if (f < 0.05 && z > 0.6) {
    const s = (x - 0.36) * 0.83 + (y + 0.14) * 0.55, t = (x - 0.36) * 0.55 - (y + 0.14) * 0.83;
    swell(-0.035 * smooth(0.034, 0.008, min(abs(s - 0.02), abs(abs(s) - 0.17 * smooth(0.75, 0.0, t)))) * smooth(-0.22, 0.0, t));
  }
  return max(dist(), -z);
}, { step: 0.65, shapes: {
  spider: { map: slimeHouse.spider, of: (name) => name === 'Spectral Space Spider' },
  lighthouse: { map: slimeHouse.lighthouse, of: (name) => name === 'Lambent Light House' },
  socket: { map: slimeHouse.socket, of: (name, at) => at === 4 },
  gums: { map: slimeHouse.gums, of: (name, at) => at === 5 },
} });
