// Sculpts modelled by eye from archive photos, like those in models14.js. The 200
// of this set are in models24.js to models27.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, ball,
  egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube, lerp,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise } from './models14.js';
import { MORE } from './models26.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Bro Caps: BroBot BBV3 ---------------------------------------------------------------------
// The robot's face is the top of a tall key: crest at the back, mouth plate folded over the front edge,
// and an ear plate with a six-sided port on either side.

const brobotLine = (x, y, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, y, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };
const brobotMask = [-0.5, 0.26, 0.2, 0.26, 0.72, 0.38, 0.8, 0.38, 0.8, -0.04, 0.62, -0.06, 0.52, -0.2, -0.5, -0.2], brobotEye = [0.13, 0.08, 0.14, 0.2, 0.68, 0.32, 0.68, 0.07];
const brobotCrest = [-0.6, 0.13, 0.12, 0.15, 0.25, 0.24, 0.25, 1.2, -0.6, 1.2], brobotBrow = [0.25, 0.3, 0.32, 0.36, 0.42, 0.44, 0.76, 0.44], brobotJaw = [0.25, -0.36, 0.4, -0.36, 0.5, -0.48, 0.5, -0.8];

model('a0cfe16c', 'Bro Caps', 'BroBot - BBV3', 'body eye ear crest mouth hex mask brow', { ear: 'body', crest: 'ear', mouth: 'crest', hex: 'eye', mask: 'body', brow: 'body' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.04, ay = abs(Y);
  begin();
  const c = cap(x, y, z, 0.76, 0.02, 0, 1.2);
  add(c, 0);
  if (c > 0.3) return dist();
  // Armour on the skirt, higher at the corners.
  add(smax(c - 0.06, min(z - 0.72, max(z - 0.95, 0.5 - min(ax, ay))), 0.03), 0);
  if (z > 1.0) {
    carve(max(poly(ax, y, brobotMask), 1.13 - z), 0.01, 6);
    carve(max(poly(ax, y, brobotEye), 1.07 - z), 0.01, 1);
    if (c > -0.08) {
      if (y > 0.2 && ax > 0.24 && y < 0.5) paint(max(0.26 - y, y - 0.44, 1.14 - z), 7);
      const g = min(brobotLine(ax, y, brobotBrow, 0.022), brobotLine(ax, y, brobotJaw, 0.022), line(ax, y, 0.34, -0.2, 0.34, 0.02, 0.02), max(abs(y + 0.21) - 0.022, ax - 0.76));
      carve(max(g, 1.06 - z), 0.01);
      const r = min(hypot(ax - 0.61, y - 0.64), hypot(ax - 0.62, y + 0.3), hypot(ax - 0.62, y + 0.6));
      carve(max(abs(r - 0.055) - 0.02, 1.15 - z), 0.01);
    }
    add(box(x, y - 0.05, z - 1.15, 0.07, 0.14, 0.11, 0.02), 6);
  }
  // Crest and mouth: ribbed plates bent over the edge.
  add(max(c - 0.08, poly(ax, y, brobotCrest), 0.78 - z), 3);
  add(max(c - 0.08, ax - 0.25, y + 0.36, 0.74 - z), 4);
  if (z > 1.1) {
    carve(max(ax - 0.16, abs(every(y - 0.52, 3, 0.13)) - 0.026, 1.18 - z), 0.01);
    carve(max(ax - 0.16, abs(every(y + 0.56, 2, 0.13)) - 0.026, 1.18 - z), 0.01);
  }
  if (ax > 0.6 && z < 1.12) {
    add(max(c - 0.09, ay - 0.31 - 0.1 * (1 - z), z - 1.02, 0.1 - z), 2);
    carve(max(abs(every(Y, 3, 0.18)) - 0.032, 0.84 - z, 0.01 - c), 0.01);
    const w = abs(z - 0.48), h = max(ay * 0.866 + w * 0.5, w) - 0.19;
    carve(max(h, -c - 0.01), 0.01, 5);
    carve(max(hypot(abs(ay - 0.0) - 0.26, abs(z - 0.48) - 0.2) - 0.03, 0.04 - c), 0.01);
  }
  return dist();
}, { name: 'BroBot: BBV3', step: 0.7, defaults: { eye: '#e8301c' } });

// --- Lilith Project: MECHA 03 V2 -----------------------------------------------------------------
// A war machine's mask on a steep square key: a short ridged crown with a grab loop at each back corner, a deep jagged brow,
// a moustache of armour and a dripping jaw.

const mechaCrown = [-1, 0.67, 0, 0.67, 0.94, 0.6, 0.94, 1.8, -1, 1.8], mechaBrow = [-1, 0.62, 0, 0.62, 0.92, 0.55, 0.94, 0.42, 0.74, 0.45, 0.6, 0.35, 0.46, 0.34, 0.34, 0.18, 0.2, 0.18, 0.08, 0.03, -1, 0.03];
const mechaEye = [0.12, 0.05, 0.2, 0.17, 0.34, 0.16, 0.47, 0.31, 0.6, 0.32, 0.75, 0.42, 0.84, 0.29, 0.62, 0.15, 0.38, 0.03], mechaBand = [-1, -0.06, 0, -0.06, 0.14, -0.09, 0.36, -0.08, 0.58, 0.03, 0.82, 0.12, 0.8, -0.12, 0.66, -0.34, 0.54, -0.34, 0.42, -0.2, 0.28, -0.28, 0.14, -0.4, -1, -0.4];
const mechaJaw = [1.2, 0.26, 0.93, 0.26, 0.9, -0.08, 0.86, -0.2, 0.86, -0.5, 0.77, -0.5, 0.75, -0.3, 0.7, -0.44, 0.62, -0.44, 0.6, -0.64, 0.5, -0.64, 0.48, -0.4, 0.38, -0.48, 0.38, -0.88, -1, -0.88, -1, -1.5, 1.2, -1.5];

model('a012d86b', 'Lilith Project', 'MECHA 03 - V2', 'body crown loop brow eye band under mouth', { crown: 'body', loop: 'body', brow: 'body', eye: 'under', band: 'brow', under: 'body', mouth: 'under' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, f = n - 0.5 + 0.24 * ax;
  begin();
  const w = 1 - 0.09 * z, side = rect(x, y - 0.03 * z, w, w, 0.1), roof = z - 1.68 + 0.26 * ax;
  add(smax(smax(side, roof, 0.05), max(f + 0.08, -z), 0.04), 0);
  if (dist() > 0.4) return dist() - 0.28;
  // Buttresses up the flanks and the back.
  if (v > 0.68) paint(-1, 1);
  if (n < 0.4 && y > -0.75) add(max(side - 0.05, z - 1.06 + 0.2 * ax, roof, f + 0.16, 0.06 - abs(every(ax > abs(y) ? y : x, 4, 0.42))), 0);
  if (f > -0.2) {
    if (v < 0.5 && v > -0.9 && ax < 0.88) paint(-0.1 - f, 6);
    const plate = (p, h, m) => add(max(poly(ax, v, p), f - h, -0.2 - f, side - 0.02, roof - 0.02, -z), m);
    plate(mechaCrown, 0.05, 1);
    plate(mechaBrow, 0.07, 3);
    plate(mechaJaw, 0.06, 0);
    plate(mechaEye, -0.03, 4);
    plate(mechaBand, 0.13 - 0.1 * ax, 5);
    if (f > -0.04) {
      // Slashes in the brow, cuts in the crown, a fold down each side of the jaw.
      carve(max(min(line(ax, v, 0.24, 0.32, 0.36, 0.38, 0.028), line(ax, v, 0.26, 0.44, 0.38, 0.5, 0.028)), -f), 0.01);
      carve(max(min(line(ax, v, 0.18, 0.88, 0.34, 0.84, 0.024), max(ax - 0.022, 0.69 - v, v - 1.1)), 0.01 - f), 0.01);
      carve(max(line(ax, v, 0.5, -0.94, 0.78, -0.68, 0.028), -f), 0.01);
    }
    // The breather on the chin: three ribbed plates, standing proud, over a dark notch.
    const m = rect(x, v + 0.65, 0.36 - 0.14 * smooth(-0.62, -0.42, v), 0.23, 0.08);
    add(smax(m, max(f - 0.17 + 0.5 * x * x, -0.2 - f), 0.05), 7);
    if (f > 0) carve(max(abs(ax - 0.12) - 0.026, m + 0.02, 0.07 - f), 0.01);
    carve(max(rect(x, v + 1.0, 0.24, 0.12, 0.04), -0.1 - f), 0.01, 6);
  }
  // Grab loops on the corners of the crown.
  const l = line(ax, v, 0.46, 1.06, 0.8, 0.95, 0.13);
  add(smax(l, abs(n - 0.36) - 0.2, 0.04), 2);
  carve(max(l + 0.085, 0.48 - n), 0.01);
  return dist();
}, { name: 'MECHA 03: V2', step: 0.7 });

// --- Pixart Valley: Spaceboi ---------------------------------------------------------------------------
// A little robot lying on its back: a monitor for a head, a control panel for a chest, two stubby feet at the front.

const spaceboiC = cos(0.17), spaceboiS = sin(0.17);

model('d7436eab', 'Pixart Valley', 'Spaceboi', 'body frame gap screen eye eyeb panel box btn knob ear tab foot', { frame: 'body', screen: 'body', eyeb: 'eye', panel: 'body', box: 'frame', ear: 'frame', tab: 'frame', foot: 'frame', knob: 'btn' }, (x, y, z) => {
  const ax = abs(x), p = y * spaceboiC + (z - 1) * spaceboiS - 0.35, q = (z - 1) * spaceboiC - y * spaceboiS;
  begin();
  add(max(box(x, y + 0.02, z - 0.5, 0.84, 0.94, 0.5, 0.03), q + 0.06), 0);
  add(max(box(x, p, q + 0.4, 0.9, 0.58, 0.54, 0.04), 0.04 - z), 0);
  if (dist() > 0.4) return dist();
  if (q > -0.1) {
    // The monitor.
    const r = rect(x, p, 0.78, 0.47, 0.05);
    add(max(r, q - 0.24, -q), 1);
    carve(max(rect(x, p, 0.63, 0.33, 0.02), 0.13 - q), 0.01, 2);
    add(max(rect(x, p, 0.57, 0.27, 0.02), q - 0.18, -q), 3);
    const u = ax - 0.25;
    add(max(rect(u, p, 0.15, 0.2, 0), (abs(u) + abs(p) - 0.29) * 0.707, q - 0.23, -q), x < 0 ? 4 : 5);
    add(box(ax - 0.86, p, q - 0.1, 0.07, 0.24, 0.1, 0.02), 11);
    // Control panel: four slots, a square key and a round one.
    if (y < -0.1) {
      const w = p + 0.86;
      add(max(rect(x, w, 0.76, 0.21, 0.04), q - 0.02, -0.2 - q), 6);
      carve(max(rect(every(x + 0.4, 4, 0.15), w, 0.034, 0.12, 0), -0.06 - q), 0.01);
      add(max(rect(x - 0.42, w, 0.29, 0.17, 0.03), q - 0.06, -0.1 - q), 7);
      add(max(rect(x - 0.29, w, 0.11, 0.115, 0.02), q - 0.13, -0.1 - q), 8);
      add(max(hypot(x - 0.55, w) - 0.125, q - 0.13, -0.1 - q), 9);
    }
  }
  // Feet: ribbed bumpers.
  if (y < -0.8) {
    add(box(ax - 0.4, y + 0.97, z - 0.38, 0.33, 0.07, 0.25, 0.03), 12);
    carve(max(rect(ax - 0.4, z - 0.42, 0.25, 0.045, 0), y + 0.98), 0.01);
  }
  if (ax > 0.7) {
    add(box(ax - 0.86, y + 0.6, z - 0.62, 0.09, 0.16, 0.08, 0.02), 10);
    add(box(ax - 0.86, y + 0.6, z - 0.28, 0.09, 0.16, 0.1, 0.02), 10);
    add(box(ax - 0.84, y + 0.6, z - 0.45, 0.08, 0.08, 0.2, 0.02), 10);
    // Ear port.
    const a = abs(y - 0.4), b = abs(z - 0.62), o = max(a, b * 0.8, (a + b * 0.8) * 0.74);
    add(max(o - 0.27, ax - 0.98, 0.8 - ax), 10);
    carve(max(o - 0.13, 0.86 - ax), 0.01, 2);
    add(max(abs(a - 0.4) - 0.05, abs(b - 0.42) - 0.06, ax - 0.94, 0.8 - ax), 11);
  }
  return dist();
}, { step: 0.7, defaults: { gap: '#1c1b20', eye: '#2a2c32', btn: '#d8283c' } });

// --- Mastonon.kaps: KeyBob ---------------------------------------------------------------------------
// A square fellow with a barbecue in his head: two fat skewers sunk in the coals. His eyes sit right at the
// front edge under a rolled brow, the left one round and staring, the right one squinting. Bricks on his sides.

const keybobBrick = (y, z) => min(line(y, z, -0.42, 0.2, 0.36, 0.2, 0.034), line(y, z, -0.42, 0.42, 0.42, 0.42, 0.034), line(y, z, -0.24, 0.64, 0.4, 0.64, 0.034), line(y, z, -0.28, 0.84, 0.24, 0.84, 0.034),
  line(y, z, -0.42, 0.1, -0.42, 0.42, 0.034), line(y, z, -0.06, 0.2, -0.06, 0.42, 0.034), line(y, z, 0.36, 0.2, 0.36, 0.42, 0.034), line(y, z, -0.24, 0.42, -0.24, 0.64, 0.034), line(y, z, 0.12, 0.42, 0.12, 0.64, 0.034), line(y, z, 0.41, 0.42, 0.4, 0.64, 0.034), line(y, z, -0.06, 0.64, -0.06, 0.92, 0.034), line(y, z, 0.24, 0.64, 0.24, 0.84, 0.034));

model('e28165c6', 'Mastonon.kaps', 'KeyBob', 'body eye pupil meat stick coal brick', { meat: 'body', stick: 'body', coal: 'body' }, (x, y, z) => {
  const ax = abs(x), w = 1 - 0.06 * z, F = y < 0 ? 0.27 * z + 0.05 * sin(clamp(z / 0.9) * PI) : 0;
  begin();
  add(smax(rect(x, y - F, w, w, 0.14) * 0.95, max(z - 1.0, -z), 0.16), 0);
  if (dist() > 0.4) return dist() - 0.1;
  if (z > 0.6) {
    carve(max(rect(x, y - 0.22, 0.65, 0.48, 0.07), 0.78 - z), 0.04, 5);
    // Two skewers, two plump rolls of meat on each, half sunk.
    for (const o of [-0.02, 0.45]) {
      const Y = y - o;
      add(limb(x, Y, z, -0.76, 0, 0.99, 0.76, 0, 0.99, 0.055), 4);
      const m = egg(ax - 0.28, Y, z - 0.98, 0.3, 0.205, 0.17);
      add(m, 3);
      if (m < 0.06 && material() === 3) swell(0.014 * sin(ax * 30 + 1));
    }
  }
  if (y < -0.3) {
    // p runs up the slope of the face, q comes out of it.
    const p = (z - 0.62) * 0.96 + (y + 0.79) * 0.28, q = (z - 0.62) * 0.28 - (y + 0.79) * 0.96;
    const l = hypot(x + 0.46, p), r = hypot(x - 0.46, p + 0.03), k = p + 0.1 + 0.42 * (x - 0.46);
    // A roll of brow over each eye, pinched together above the nose.
    melt(max(hypot(l - 0.38, q - 0.02) - 0.1, 0.04 - p), 0.12, 0);
    melt(max(hypot(r - 0.38, q - 0.02) - 0.1, 0.04 - p), 0.12, 0);
    const a = egg(x + 0.46, p, q, 0.34, 0.34, 0.17), b = egg(x - 0.46, p + 0.03, q, 0.34, 0.33, 0.17);
    carve(a - 0.04, 0.03, 0); carve(max(b - 0.04, -k), 0.03, 0);
    add(a, 1); add(smax(b, -k, 0.02), 1);
    melt(limb(x, p, q, 0.16, -0.0, 0.03, 0.8, -0.27, 0.02, 0.07, 0.07), 0.08, 0);
    if (q > 0.05) { paint(disc(x + 0.36, p - 0.11, 0.1), 2); paint(disc(x - 0.42, p - 0.1, 0.095), 2); }
  }
  if (ax > 0.8 && dist() < 0.05) paint(keybobBrick(y - 0.05, z), 6);
  return dist();
}, { step: 0.7, defaults: { eye: '#efece4', pupil: '#17151a', brick: '#1d1c20' } });

// --- PrimeCaps: Al Bumen Sunny Side ----------------------------------------------------------------------
// A tall key whose top is one big window, tipped towards the typist, with a face filling it from edge to edge.

const alBumenC = cos(0.24), alBumenS = sin(0.24);

model('f3701ce5', 'PrimeCaps', 'Al Bumen - Sunny Side', 'body face eye rim', { face: 'body', eye: 'face', rim: 'body' }, (x, y, z) => {
  const ax = abs(x), t = z / 1.25, p = (y - 0.1) * alBumenC + (z - 1.22) * alBumenS, q = (z - 1.22) * alBumenC - (y - 0.1) * alBumenS;
  begin();
  add(smax(rect(x, y - 0.1 * t, 1 - 0.24 * t, 1 - 0.17 * t, 0.2) * 0.96, max(q, -z), 0.08), 0);
  if (q < -0.35 || dist() > 0.4) return dist();
  const r = rect(x, p, 0.61, 0.75, 0.18);
  paint(max(r - 0.1, -0.04 - q), 3);
  carve(max(r, -0.14 - q), 0.02, 0);
  if (r < 0.1) {
    add(smax(rect(x, p, 0.585, 0.725, 0.18), abs(q + 0.1) - 0.1, 0.06), 1);
    // Forehead, cheeks, brow, wide eyes a third of the way down, nose, a crooked smile and a chin.
    melt(egg(x, p - 0.52, q + 0.03, 0.46, 0.24, 0.12), 0.1, 1);
    melt(egg(ax - 0.31, p + 0.13, q + 0.02, 0.22, 0.27, 0.1), 0.1, 1);
    melt(limb(ax, p, q, 0.12, 0.37, 0.05, 0.47, 0.37, 0.0, 0.07, 0.05), 0.07, 1);
    carve(egg(ax - 0.29, p - 0.21, q - 0.13, 0.21, 0.1, 0.12), 0.05, 1);
    add(egg(ax - 0.29, p - 0.19, q - 0.005, 0.175, 0.08, 0.055), 2);
    melt(limb(x, p, q, 0, 0.34, 0.04, 0, -0.02, 0.14, 0.06, 0.09), 0.07, 1);
    melt(ball(ax - 0.1, p + 0.04, q - 0.06, 0.07), 0.04, 1);
    melt(egg(x, p + 0.33, q, 0.3, 0.15, 0.12), 0.08, 1);
    melt(egg(x, p + 0.58, q, 0.19, 0.1, 0.11), 0.07, 1);
    carve(max(abs(p + 0.32 - 0.035 * sin(x * 8)) - 0.024, ax - 0.27, 0.02 - q), 0.02, 1);
    carve(ball(x - 0.31, p + 0.31, q - 0.09, 0.06), 0.03, 1);
    carve(max(abs(p + 0.47) - 0.018, ax - 0.13, 0.05 - q), 0.04, 1);
  }
  return dist();
}, { name: 'Al Bumen: Sunny Side', step: 0.75 });

// --- Creasi Workshop: TOR07 ------------------------------------------------------------------------------
// A pilot's skull inside a round space helmet, goggles marked 07 pushed up on the glass, hoses crossing below the chin.

const tor07Band = [-1, 0.42, 0.2, 0.42, 0.34, 0.28, 0.6, 0.24, 0.6, 0.68, 0.36, 0.72, 0.24, 0.78, -1, 0.78], tor07Chin = [-1, -0.34, 0.2, -0.34, 0.2, -0.46, 0.11, -0.54, 0.18, -0.66, 0.18, -0.8, -1, -0.8];
const tor07HoseA = [0.68, -0.4, 0.44, 0.095, 0.56, -0.62, 0.46, 0.095, 0.3, -0.78, 0.42, 0.09], tor07HoseB = [0.52, -0.34, 0.5, 0.075, 0.38, -0.5, 0.52, 0.075, 0.22, -0.62, 0.48, 0.07];

model('bf0b27ba', 'Creasi Workshop', 'TOR07', 'body glass band num pod lens frame skull cheek cuff hose chin ear void', { glass: 'body', num: 'lens', pod: 'band', frame: 'body', cheek: 'pod', cuff: 'band', hose: 'frame', chin: 'cheek', ear: 'cuff' }, (x, y, z) => {
  // Built a little small in the leaning frame, then scaled up to fill the key.
  const k = 1.12, X = x / k, ax = abs(X), Z = z - 0.6, v = (y * C + Z * S + 0.1) / k, n = (Z * C - y * S + 0.02) / k;
  begin();
  add(cap(x, y, z, 0.9, 0.2, 0, 0.5) / k, 0);
  if (n < -0.7) return dist() * k;
  add(egg(X, v - 0.02, n + 0.12, 0.9, 0.94, 0.72), 0);
  add(egg(X, v - 0.58, n - 0.12, 0.56, 0.48, 0.56), 1);
  // Ear drums and the bolts at the corners.
  add(smax(hypot(v - 0.14, n + 0.06) - 0.28, abs(ax - 0.84) - 0.15, 0.05), 12);
  carve(max(abs(hypot(v - 0.14, n + 0.06) - 0.15) - 0.03, 0.95 - ax), 0.01);
  if (n > 0) {
    // The opening, its rim, and the jaw of the skull.
    const o = disc(X, v - 0.02, 0.52, 0.42);
    melt(smax(o - 0.09, abs(n - 0.4) - 0.18, 0.05), 0.02, 6);
    carve(max(o, 0.24 - n), 0.02, 13);
    if (o < 0.1) {
      add(egg(X, v - 0.2, n - 0.32, 0.32, 0.26, 0.26), 7);
      carve(egg(X, v - 0.2, n - 0.58, 0.06, 0.08, 0.1), 0.02, 13);
      const g = smax(egg(X, v + 0.09, n - 0.38, 0.29, 0.21, 0.24), max(v - 0.08, -0.27 - v), 0.04);
      add(g, 7);
      if (g < 0.05 && v < 0.06 && v > -0.24) carve(max(min(abs(X * 10 - round(X * 10)) / 10 - 0.013, abs(v + 0.07) - 0.02), n - 0.8), 0.01, 13);
    }
    // Shoulder plates, cuffs, hoses, chin plate.
    add(limb(ax, v, n, 0.74, 0.22, 0.28, 0.73, -0.14, 0.36, 0.18, 0.18), 8);
    add(smax(limb(ax, v, n, 0.74, -0.18, 0.38, 0.62, -0.38, 0.42, 0.22), abs((v + 0.28) * 0.84 + (ax - 0.68) * 0.54) - 0.11, 0.03), 9);
    const h = min(tube(ax, v, n, tor07HoseA), tube(ax, v, n, tor07HoseB));
    add(h, 10);
    if (material() === 10 && h < 0.03) { const s = (v - ax * 0.7) * 3.4 + 0.2; paint(abs(s - round(s)) - 0.17, 9); }
    add(max(poly(ax, v, tor07Chin), abs(n - 0.42) - 0.2 + 0.3 * ax * ax), 11);
    const e = hypot(ax - 0.8, v + 0.62);
    add(smax(e - 0.18, abs(n - 0.2) - 0.22, 0.03), 12);
    if (n > 0.36) paint(e - 0.1, 5);
    // Goggles.
    const f = n - 0.82 + 0.4 * ax * ax;
    if (v > 0.1) {
      add(smax(poly(ax, v, tor07Band), max(f, -0.32 - f), 0.03), 2);
      const u = ax - 0.74 + 0.12 * (v - 0.45), w = v - 0.45, d = max(rect(u, w, 0.18, 0.29, 0.03), (abs(u) + abs(w) - 0.39) * 0.707);
      add(smax(d, max(f - 0.1, -0.4 - f), 0.03), 4);
      carve(max(rect(abs(u) - 0.075, w, 0.045, 0.17, 0.04), 0.06 - f), 0.01, 5);
      if (f > -0.1) {
        carve(max(min(hypot(ax - 0.36, v - 0.6), hypot(ax - 0.47, v - 0.5), hypot(ax - 0.36, v - 0.43)) - 0.04, -0.05 - f), 0.01, 5);
        const zero = abs(rect(X + 0.115, v - 0.6, 0.06, 0.1, 0.02)) - 0.024, seven = min(line(X, v, 0.05, 0.7, 0.18, 0.7, 0.026), line(X, v, 0.18, 0.7, 0.1, 0.5, 0.026));
        add(max(min(zero, seven), f - 0.03, -0.1 - f), 3);
      }
    }
  }
  return dist() * k;
}, { step: 0.7, defaults: { lens: '#7ad8e8', skull: '#e4dcc4', void: '#1a181c' } });

// --- B.o.B Handcraft: Space Marine -----------------------------------------------------------------------
// A bald visitor's head like a big marble, two thirds as wide as the key, in the round collar of a space suit; lamps, grilles
// and a belt squeezed in below it.

const bobMarineC = cos(0.3), bobMarineS = sin(0.3), bobMarineChest = [-1, -0.46, 0.3, -0.46, 0.54, -0.22, 0.7, -0.02, 0.9, -0.04, 0.92, -0.9, -1, -0.9], bobMarineGrille = [0.42, -0.58, 0.5, -0.47, 0.74, -0.47, 0.87, -0.54, 0.87, -0.84, 0.42, -0.84];

model('78a89d79', 'B.o.B Handcraft', 'Space Marine', 'body mask eye', { mask: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.95, v = y * bobMarineC + Z * bobMarineS, n = Z * bobMarineC - y * bobMarineS, u = v - 0.12, r = hypot(x, u);
  begin();
  add(smax(cap(x, y, z, 0.88, 0.08, 0, 1.3), n + 0.16, 0.14), 0);
  if (n > -0.5) {
    // Collar.
    add(smax(r - 0.88, max(n - 0.08, -0.5 - n), 0.06), 0);
    add(hypot(r - 0.81, n - 0.12) - 0.1, 0);
    add(smax(poly(ax, v, bobMarineChest), max(n - 0.13, -0.3 - n), 0.05), 0);
    carve(max(r - 0.72, -0.2 - n), 0.02, 0);
    if (n > 0) {
      // Seams, belt buckle, lamps and grilles.
      carve(max(line(ax, v, 0.3, -0.5, 0.36, -0.92, 0.024), 0.06 - n), 0.02, 0);
      const b = rect(x, v + 0.69, 0.24, 0.14, 0.04);
      add(smax(abs(b + 0.02) - 0.03, max(n - 0.19, -n), 0.02), 0);
      add(smax(rect(x, v + 0.69, 0.09, 0.04, 0.01), max(n - 0.19, -n), 0.02), 0);
      const l = hypot(ax - 0.75, v + 0.24);
      add(smax(l - 0.15, max(n - 0.19, -n), 0.03), 0);
      carve(max(abs(l - 0.09) - 0.022, 0.13 - n), 0.02, 0);
      const g = poly(ax, v, bobMarineGrille);
      add(smax(g, max(n - 0.19, -n), 0.03), 0);
      const k = ax - 0.64 + 0.25 * (v + 0.66);
      carve(max(abs(every(k, 3, 0.13)) - 0.03, g + 0.05, 0.11 - n), 0.01, 0);
    }
    const m = egg(x, u, n - 0.04, 0.68, 0.68, 0.55);
    add(m, 1);
    // Slanted almond eyes and a small mouth.
    if (n > 0.1) {
      const p = ax - 0.31, q = u - 0.08, a = p * 0.82 + q * 0.57, b = q * 0.82 - p * 0.57;
      paint(max(disc(a, b, 0.24, 0.165), m - 0.03), 2);
      carve(max(disc(x, u + 0.31, 0.16, 0.045), -m - 0.06), 0.02, 1);
    }
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#26262c' } });

// --- Booper-Omniclectic: Cosmonaut v3 ------------------------------------------------------------------------
// A great round visor in a thick helmet, three ports on the chest, and one arm like a segmented hose laid along the front.

const cosmonautV3Arm = [-0.44, -0.5, 0.6, 0.13, -0.68, -0.5, 0.58, 0.14, -0.88, -0.64, 0.5, 0.125, -0.78, -0.84, 0.48, 0.125, -0.4, -0.91, 0.52, 0.125, 0.0, -0.93, 0.54, 0.125, 0.4, -0.9, 0.52, 0.125, 0.74, -0.76, 0.48, 0.125, 0.92, -0.48, 0.4, 0.12, 1.02, -0.18, 0.22, 0.11, 1.03, 0.04, 0.0, 0.1];

model('80db30a9', 'Booper-Omniclectic', 'Cosmonaut v3', 'body visor helm ring pad hose hole', { visor: 'body', helm: 'body', ring: 'helm', pad: 'helm', hose: 'body', hole: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.9, 0.1, 0, 0.5), 0);
  if (n > -0.8) {
    add(smax(rect(x, v + 0.44, 0.8, 0.4, 0.1), abs(n - 0.2) - 0.34, 0.1), 0);
    const q = v - 0.3, d = disc(x, q, 0.68, 0.64);
    add(egg(x, q, n - 0.02, 0.92, 0.82, 0.56), 2);
    melt(hypot(d - 0.09, n - 0.44) - 0.13, 0.05, 2);
    add(hypot(d - 0.0, n - 0.48) - 0.075, 3);
    add(max(egg(x, q, n - 0.34, 0.72, 0.68, 0.5), d), 1);
    // Ear pads.
    const e = hypot((v - 0.24) * 0.72, n - 0.16);
    add(smax(e - 0.2, abs(ax - 0.9) - 0.12, 0.05), 4);
    carve(max(abs(e - 0.12) - 0.02, 0.99 - ax), 0.01);
    if (n > 0.2 && v < -0.3) {
      const s = disc(x + 0.12, v + 0.55, 0.085), t = disc(x - 0.13, v + 0.55, 0.085), k = abs(x - 0.44), w = abs(v + 0.56);
      carve(max(min(s, t, max(k * 0.866 + w * 0.5, w) - 0.13), 0.42 - n), 0.02, 6);
    }
    const h = tube(x, v, n, cosmonautV3Arm);
    add(h, 5);
    if (material() === 5 && h < 0.05) swell(-0.045 * smooth(0.75, 1, abs(cos(atan2(v + 0.42, x * 0.75) * 7))));
  }
  return dist();
}, { step: 0.7 });

// --- CozCaps: No Escape v3 ------------------------------------------------------------------------------------
// A soft little chest of brick under a slotted lid. Two openings with a bar down the middle of each, a small blocky fist
// round either bar, and a small padlock hanging from the lip of the lid.

model('a522fbf', 'CozCaps', 'No Escape v3', 'body lid pit hand lock hole', { lid: 'body', pit: 'lid', hand: 'lid', lock: 'body', hole: 'lock' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.04;
  begin();
  const w = 1 - 0.18 * z, c = smax(smax(rect(x, y - 0.04 * z, w, w, 0.12 + 0.14 * z) * 0.97, z - 1.08, 0.08), -z, 0.04);
  add(c, 0);
  if (c > 0.3) return c - 0.18;
  // Courses of brick, only just scratched in.
  if (z < 0.86 && c < 0.06) {
    const h = 0.26, r = floor(z / h), s = ((ax > abs(Y) ? y : x) + (r & 1) * 0.33 + 0.06) / 0.66;
    swell(-0.014 * smooth(0.035, 0, min(abs(z - round(z / h) * h), abs(s - round(s)) * 0.66) - 0.02));
  }
  add(smax(c - 0.03, 0.88 - z, 0.04), 1);
  if (z > 0.7) {
    carve(max(rect(ax - 0.37, Y, 0.25, 0.62, 0.08), 0.8 - z), 0.02, 2);
    add(box(ax - 0.37, Y, z - 0.93, 0.075, 0.62, 0.12, 0.02), 1);
    // Fists, four fingers each.
    const o = Y - 0.12, k = every(o, 4, 0.095);
    add(smin(limb(ax - 0.37, k, z, -0.12, 0, 1.1, 0.12, 0, 1.1, 0.066), box(ax - 0.37, o, z - 1.05, 0.15, 0.17, 0.09, 0.05), 0.03), 3);
  }
  if (y < -0.5 && ax < 0.4) {
    const f = y + 0.86 - 0.2 * (z - 0.72);
    add(smax(min(rect(x, z - 0.86, 0.12, 0.13, 0.04), disc(x, z - 0.72, 0.14, 0.13)), abs(f) - 0.1, 0.05), 4);
    if (material() === 4) carve(max(min(disc(x, z - 0.74, 0.055, 0.06), rect(x, z - 0.67, 0.028, 0.07, 0)), f + 0.05), 0.01, 5);
  }
  return dist();
}, { step: 0.6 });

// --- Bro Caps: Stump II ---------------------------------------------------------------------------------------
// A tall tree stump with a wide ragged rim and rings in the hollow on top. Two bunches of shaggy bark hang from the rim
// over half-shut eyes; below them a long lazy smile with a dark slit and a thick lower lip. The bark runs down in long folds.

model('64d97c5b', 'Bro Caps', 'Stump II', 'body eye hollow knob mouth', { eye: 'body', hollow: 'body', knob: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), t = z / 1.5, w = 1 - 0.34 * t + 0.04 * smooth(1.2, 1.5, z), Y = y - 0.12 * t, a = atan2(Y, x);
  begin();
  const rag = 1.5 + 0.05 * sin(a * 7 + 1) * sin(a * 3 + 0.6);
  add(smax(rect(x, Y, w, w, 0.2) * 0.93, max((z - rag) * 0.8, -z), 0.1), 0);
  if (dist() > 0.4) return dist() - 0.15;
  const s = 0.7 * square(x, y - 0.12) + 0.3 * hypot(x, y - 0.12);
  if (z > 1.0) carve(max(s - 0.56, 1.36 - z - 0.013 * sin(s * 42)), 0.05, 2);
  // Broken-off branches.
  add(limb(ax, y, z, 0.6, 0.05, 0.86, 0.86, 0.03, 0.94, 0.12, 0.11), 0);
  add(limb(ax, y, z, 0.8, 0.03, 0.92, 0.91, 0.02, 0.96, 0.08), 3);
  // p runs up the sloping front, q comes out of it.
  const p = (y + 1) * 0.302 + z * 0.953, q = z * 0.302 - (y + 1) * 0.953;
  let calm = 0;
  if (q > -0.3 && ax < 0.95 && p > 0.15) {
    const u = ax - 0.34, e = p - 0.97, c = p - 0.52 - 0.34 * x * x;
    calm = smooth(0.08, -0.02, rect(x, p - 0.8, 0.7, 0.48, 0.2));
    // A small knot of a nose.
    melt(egg(x, p - 0.88, q, 0.09, 0.14, 0.09), 0.08, 0);
    // The smile: a dark slit that turns up at the ends, the lower lip rolled out under it.
    melt(max(hypot(c + 0.12, q - 0.02) - 0.1 + 0.05 * (x / 0.7) ** 2, ax - 0.7), 0.05, 0);
    carve(max(abs(c) - 0.055 + 0.03 * (x / 0.68) ** 2, ax - 0.68, -0.14 - q), 0.02, 4);
    // Half-shut eyes in their sockets, a bag under each.
    const o = max(hypot(u, e + 0.1), hypot(u, e - 0.1)) - 0.24;
    melt(smax(abs(o - 0.06) - 0.035, max(abs(q - 0.02) - 0.05, e + 0.02), 0.03), 0.04, 0);
    carve(max(o - 0.02, -0.02 - q), 0.03, 0);
    add(smax(o, max(q - 0.09 + u * u, -0.1 - q, e - 0.07), 0.02), 1);
    // The shaggy brows, from the rim down to the lids.
    const b = smax(egg(u, p - 1.32, q - 0.01, 0.31, 0.38, 0.11), 1.05 + 0.35 * u * u + 0.02 * sin(u * 40) - p, 0.06);
    if (b < dist() + 0.05) { melt(b, 0.04, 0); if (b < 0.04 && material() === 0) swell(-0.035 * smooth(0.6, 1, abs(sin(u * 15 + 0.4)))); }
  }
  if (dist() < 0.07 && material() !== 1 && material() !== 2 && material() !== 4 && calm < 1) {
    const g = (ax > abs(Y) ? y * 11 : x * 11) + 3 * noise(x * 2, y * 2, z * 0.9, 4);
    swell((0.02 - 0.06 * (1 - smooth(0, 0.55, abs(sin(g)))) * smooth(0.15, 0.45, noise(x * 4, y * 4, z * 0.8, 7))) * (1 - calm));
  }
  return dist();
}, { step: 0.55 });

// --- Nubbinator: Heart -----------------------------------------------------------------------------------------
// A human heart as wide as the key and leaning back on it, its point over the front edge, a crown of sawn-off vessels on
// top. Only the corners of a steep four-sided base show behind it.

const heartVeins = [
  [0.02, 0.66, -0.05, 0.32, 0.07, 0.0, -0.02, -0.34, 0.08, -0.62], [-0.05, 0.32, -0.27, 0.12, -0.33, -0.2, -0.27, -0.46], [-0.27, 0.12, -0.47, 0.0],
  [0.07, 0.0, 0.25, -0.2, 0.28, -0.46], [0.14, 0.62, 0.32, 0.34, 0.45, 0.06, 0.42, -0.24], [0.32, 0.34, 0.24, 0.1], [0.45, 0.06, 0.58, -0.1], [-0.02, -0.34, -0.17, -0.52],
  [-0.2, 0.62, -0.4, 0.36, -0.54, 0.12],
];
const heartLines = (x, p) => { let d = 9; for (const v of heartVeins) for (let i = 2; i < v.length; i += 2) d = min(d, line(x, p, v[i - 2], v[i - 1], v[i], v[i + 1], 0)); return d; };
/** A vessel cut off square, with a hole down the middle. */
const heartStump = (x, y, z, ax, ay, az, bx, by, bz, r, m, hole) => {
  const l = hypot(bx - ax, by - ay, bz - az), p = (bx - ax) / l, q = (by - ay) / l, s = (bz - az) / l;
  melt(limb(x, y, z, ax, ay, az, bx, by, bz, r * 0.9, r), 0.05, m);
  const t = (x - bx) * p + (y - by) * q + (z - bz) * s;
  melt(hypot(hypot(x - bx - p * t, y - by - q * t, z - bz - s * t) - r * 0.78, t - r * 0.62) - r * 0.36, 0.03, m);
  carve(limb(x, y, z, bx + p * r * 0.3, by + q * r * 0.3, bz + s * r * 0.3, bx + p * r * 2, by + q * r * 2, bz + s * r * 2, r * 0.5), 0.02, hole);
};

model('5eb26380', 'Nubbinator', 'Heart', 'body heart vein vessel hole', { heart: 'body', vein: 'heart', vessel: 'heart', hole: 'vessel' }, (x, y, z) => {
  begin();
  add(cap(x / 0.92, (y - 0.02) / 0.92, z / 0.92, 0.22, 0.03, 0, 1.2) * 0.92, 0);
  // The heart lies back against the key: p runs up it, q comes out of it.
  const p = (y + 0.3) * 0.6 + (z - 0.9) * 0.8, q = (z - 0.9) * 0.6 - (y + 0.3) * 0.8;
  const X = (x - 0.02 + 0.08 * p) / 1.2;
  melt(limb(X, p, q, 0, -0.26, -0.2, 0, 0.42, -0.12, 0.74, 0.52), 0.04, 1);
  if (q > 0 && dist() < 0.12) { const d = heartLines(X * 1.05, p + 0.12); swell(0.035 * smooth(0.02, 0.15, d) - 0.035); carve(max(d - 0.028, -dist() - 0.06), 0.03, 2); }
  if (z > 1.0) {
    y -= 0.2; x = (x + 0.04) * 1.02; y *= 0.96; z = 1.3 + (z - 1.2) * 1.04;
    // Atria either side, the great arch between them, and the stumps.
    melt(egg(x + 0.02, y + 0.02, z - 1.42, 0.34, 0.34, 0.3), 0.08, 3);
    melt(egg(x - 0.32, y + 0.02, z - 1.5, 0.23, 0.24, 0.21), 0.05, 3);
    melt(tube(x, y, z, [-0.18, -0.36, 1.26, 0.09, -0.2, -0.28, 1.5, 0.12, -0.1, -0.16, 1.7, 0.13, 0.12, -0.04, 1.74, 0.13, 0.26, 0.12, 1.62, 0.12]), 0.03, 3);
    heartStump(x, y, z, -0.3, -0.06, 1.44, -0.44, -0.16, 1.68, 0.165, 3, 4);
    heartStump(x, y, z, 0.38, -0.1, 1.5, 0.52, -0.24, 1.56, 0.14, 3, 4);
    heartStump(x, y, z, -0.1, 0.0, 1.76, -0.12, 0.04, 1.96, 0.115, 3, 4);
    heartStump(x, y, z, 0.16, 0.06, 1.76, 0.2, 0.12, 1.94, 0.115, 3, 4);
  }
  return max(dist(), -z);
}, { step: 0.7 });

// --- KBK-KWK: Wrapped ------------------------------------------------------------------------------------------
// A key bound tight in bandage: four strips over the top and down both sides, arches on the front, one torn end on top.

const wrappedRows = [-1.3, -0.44, -0.1, 0.22, 0.52, 1.3], wrappedHoles = [0.38, -0.58, 0.05, -0.42, -0.24, 0.045, -0.33, -0.31, 0.04, 0.3, 0.04, 0.035, -0.5, -0.6, 0.03];

model('46952780', 'KBK-KWK', 'Wrapped', 'body gap', { gap: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.1, 0, 1.02), 0);
  if (dist() > 0.16) return dist() - 0.1;
  const ax = abs(x), top = z > 0.92, front = !top && y < 0 && -y > ax, back = !top && y > ax;
  let f, q, u, i = 0;
  if (front) {
    // Arches, one inside the other.
    q = hypot(x * 0.86 + 0.02, (z + 0.12) * 1.02) - 0.02 * sin(x * 5); u = atan2(x, z + 0.1);
    i = floor(q / 0.2); f = q / 0.2 - i; f = min(f, 1 - f) * 0.2;
  } else if (back) {
    // The maker's badge.
    q = hypot(x, z - 0.5); u = atan2(x, z - 0.5); f = q < 0.42 ? abs(q - 0.36) : abs(q - 0.52);
    const fx = abs(x), fz = z - 0.5; f = min(f, max(0, disc(fx - 0.12, fz - 0.1, 0.05, 0.07)), max(0, abs(fz + 0.12 + 0.6 * x * x) - 0.02 + max(0, fx - 0.18)));
  } else {
    u = top ? x : 0.76 + (1 - z);
    q = (top ? y + 0.03 * sin(x * 3 + 1) : (y - 0.04) / (1 + 0.32 * (1 - z)) + 0.03 * sin(2.3 * (x > 0 ? 1 : -1) + 1) - 0.1 * (1 - z)) - 0.03;
    f = 9;
    for (let k = 0; k < 6; k++) { const d = abs(q - wrappedRows[k]); if (q > wrappedRows[k]) i = k; f = min(f, d); }
  }
  const w = noise(u * 2.2, q * 3, i, 4), edge = f - 0.012 - 0.022 * w;
  // Cloth puffed up between the seams, drawn into long wrinkles that fade towards the middle of a strip.
  swell((top ? 1 : 0.7 * smooth(0, 0.25, z)) * (0.06 * smooth(0, front ? 0.08 : 0.05, edge) - 0.045 + 0.03 * smooth(0.4, 0.7, noise(u * 1.8 + 7, q * 17, i, 6)) * (front ? 1 : smooth(0.1, 0.55, abs(u - 0.05))) * smooth(0.02, 0.07, edge)));
  if (edge < 0.004 && w > 0.34) paint(-1, 1);
  if (top) {
    for (let k = 0; k < 15; k += 3) carve(max(disc(x - wrappedHoles[k], y - wrappedHoles[k + 1], wrappedHoles[k + 2] * 1.3, wrappedHoles[k + 2]), 0.93 - z), 0.02, 0);
    // The torn end: a crumpled tongue lying across the back strip, frayed on its right.
    const e = noise(x * 9, y * 9, 1, 8);
    melt(egg(x + 0.36, y - 0.36 + 0.3 * (x + 0.3), z - 1.03, 0.36, 0.15, 0.17) - 0.04 * e, 0.03, 0);
    carve(egg(x + 0.1, y - 0.33, z - 1.17, 0.085, 0.07, 0.12), 0.02, 0);
  }
  return dist();
}, { step: 0.55 });

// --- Artkey: Gift Caps v2 --------------------------------------------------------------------------------------
// A plump little parcel: ribbon both ways round, a big bow, sprigs of fir and two bunches of berries.

/** One loop of the bow, or a loose end: u runs away from the knot, w across the ribbon, h up. */
const giftLoop = (x, y, h, a, long, m) => {
  const u = x * cos(a) + y * sin(a), w = y * cos(a) - x * sin(a);
  add(smax(abs(disc(u - long / 2, h - 0.17 - 0.12 * u, long / 2, 0.14)) - 0.03, abs(w) - 0.05 - 0.27 * clamp(u, 0, 0.55), 0.03), m);
};
const giftTail = (x, y, h, a, long, m) => {
  const u = x * cos(a) + y * sin(a), w = y * cos(a) - x * sin(a);
  add(smax(max(abs(h - 0.13 - 0.03 * sin(u * 9)) - 0.035, u - long + 0.25 * w, -u), abs(w) - 0.04 - 0.24 * max(0, u), 0.03), m);
};
/** A sprig: a flat pointed leaf cut into needles. */
const giftSprig = (x, y, h, ax, ay, a, long, wide, m) => {
  const p = x - ax, q = y - ay, u = p * cos(a) + q * sin(a), w = q * cos(a) - p * sin(a), t = u / long;
  if (u < -0.2 || u > long + 0.2 || abs(w) > wide + 0.2) return;
  const d = disc(t - 0.5, w / long, 0.52, wide / long) * long, k = u * 15 - abs(w) * 12;
  add(smax(d + 0.025 * abs(sin(k)), abs(h - 0.06) - 0.05 - 0.025 * abs(cos(k)) + 0.05 * smooth(0.03, 0, abs(w)), 0.02), m);
};

model('61e46e78', 'Artkey', 'Gift Caps v2', 'body ribbon leaf berry', { }, (x, y, z) => {
  const X = x - 0.1, Y = y - 0.04;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.3, 0, 1.02), hypot(x * 0.8, y * 0.8, z - 0.2) - 1.02, 0.2), 0);
  if (dist() > 0.75) return dist() - 0.5;
  if (dist() < 0.05 && z < 0.95) {
    // Paper folded in at the front: two flaps meeting under a fold.
    if (y < -0.5) { const d = min(line(abs(X), z, 0.75, 0.82, 0.1, 0.42, 0), line(abs(X), z, 0.1, 0.42, 0.95, 0.12, 0)); swell(0.03 * smooth(0, 0.12, d) - 0.03); }
    if (abs(x) > 0.5 && abs(y) < abs(x)) { const d = min(line(abs(Y), z, 0.75, 0.82, 0.1, 0.42, 0), line(abs(Y), z, 0.1, 0.42, 0.95, 0.12, 0)); swell(0.03 * smooth(0, 0.12, d) - 0.03); }
  }
  raise(abs(Y + 0.03 * x) - 0.12, 0.035, 1); raise(abs(X - 0.02 * y) - 0.12, 0.035, 1);
  if (z > 0.4) {
    const h = z - 1.0 + 0.1 * (X * X + Y * Y);
    giftSprig(X, Y, h - 0.03, -0.12, 0.2, 2.32, 0.72, 0.15, 2); giftSprig(X, Y, h - 0.05, -0.08, 0.26, 1.92, 0.6, 0.13, 2);
    giftSprig(X, Y, h - 0.03, 0.12, 0.24, 1.2, 0.55, 0.13, 2); giftSprig(X, Y, h - 0.02, 0.06, -0.22, -1.25, 0.5, 0.12, 2);
    giftLoop(X, Y, h, 0.5, 0.58, 1); giftLoop(X, Y, h, 2.86, 0.64, 1);
    giftTail(X, Y, h, -2.3, 0.6, 1); giftTail(X, Y, h, -0.72, 0.52, 1);
    add(egg(X, Y, h - 0.2, 0.12, 0.11, 0.13), 1);
    add(min(ball(X + 0.09, Y - 0.32, h - 0.2, 0.09), ball(X - 0.08, Y - 0.31, h - 0.22, 0.09), ball(X - 0.02, Y - 0.18, h - 0.27, 0.095)), 3);
    add(min(ball(X + 0.09, Y + 0.22, h - 0.2, 0.09), ball(X - 0.08, Y + 0.23, h - 0.2, 0.09), ball(X - 0.02, Y + 0.36, h - 0.16, 0.085)), 3);
  }
  return dist();
}, { step: 0.6 });

// --- BG Caps: Captured -----------------------------------------------------------------------------------------
// A steep key under a cloth, held from below by four fingers that pinch the folds together on top.

const capturedFingers = [
  [-0.42, -1.0, 0.02, 0.14, -0.35, -0.86, 0.42, 0.135, -0.28, -0.7, 0.86, 0.135, -0.2, -0.36, 1.1, 0.115], [0.46, -1.0, 0.02, 0.14, 0.41, -0.86, 0.42, 0.135, 0.33, -0.7, 0.86, 0.135, 0.22, -0.34, 1.1, 0.115],
  [-1.0, -0.14, 0.2, 0.14, -0.86, -0.06, 0.62, 0.135, -0.7, 0.03, 0.98, 0.135, -0.36, 0.2, 1.13, 0.115], [1.0, -0.04, 0.12, 0.14, 0.87, 0.08, 0.6, 0.135, 0.68, 0.18, 1.02, 0.14, 0.24, 0.36, 1.15, 0.115],
];

model('2ecb5f4f', 'BG Caps', 'Captured', 'body finger nail', { finger: 'body', nail: 'finger' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.56, 0.1, 0, 1.06), 0);
  if (dist() > 0.35) return dist() - 0.2;
  if (dist() < 0.14) {
    // Folds: spokes round the middle of the top, running on down the sides as drapes.
    const a = atan2(y - 0.02, x), r = hypot(x, y - 0.02), w = noise(cos(a) * 3, sin(a) * 3, 1, 3);
    swell(0.04 * sin(a * 10 + 11 * w + 2 * r) * smooth(0.12, 0.45, r) * smooth(-0.1, 0.8, z) - 0.02 + 0.05 * smooth(0.3, 0, r));
  }
  for (const f of capturedFingers) {
    const d = tube(x, y, z, f);
    if (d > 0.3) { add(d, 1); continue; }
    // Knuckles, and the nail on the outside of the tip.
    const k = min(1, hypot(x - f[8], y - f[9], z - f[10]) / 0.2), g = min(1, hypot(x - f[4], y - f[5], z - f[6]) / 0.16);
    add(d - 0.022 * (1 - k * k) - 0.018 * (1 - g * g), 1);
    const ux = f[12] - f[8], uy = f[13] - f[9], uz = f[14] - f[10], l = hypot(ux, uy, uz), X = x - f[12], Y = y - f[13], Z = z - f[14];
    const t = (X * ux + Y * uy + Z * uz) / l;
    add(max(egg(t + 0.01, hypot(X - ux / l * t, Y - uy / l * t), Z - uz / l * t - 0.075, 0.16, 0.1, 0.07), -0.17 - t), 2);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Hunger Work Studio: Hand-e-Cap ----------------------------------------------------------------------------
// An open right hand held up out of the key, palm to the player: the heel fills the front edge, four long thick
// fingers fan out at the top, set towards the left, and the thumb stands upright on the right, well clear of them.

/** Fingers from the little one to the index: across, up the hand, out of the palm, thickness. */
const handecapFingers = [
  [-0.6, 0.7, 0.0, 0.17, -0.7, 1.08, 0.05, 0.145, -0.79, 1.36, 0.03, 0.115], [-0.34, 0.85, 0.0, 0.18, -0.42, 1.3, 0.07, 0.155, -0.48, 1.65, 0.04, 0.12],
  [0.0, 0.88, 0.0, 0.185, -0.03, 1.38, 0.07, 0.16, -0.06, 1.79, 0.03, 0.125], [0.33, 0.85, 0.0, 0.18, 0.38, 1.3, 0.07, 0.155, 0.43, 1.68, 0.04, 0.12],
];

model('48cc1c8c', 'Hunger Work Studio', 'Hand-e-Cap', 'body hand', { hand: 'body' }, (x, y, z) => {
  // The palm lies on a steep plane rising from the front edge: v runs up it, n comes out of it.
  const v = (y + 0.86) * 0.682 + (z - 0.55) * 0.731, n = (z - 0.55) * 0.682 - (y + 0.86) * 0.731;
  begin();
  add(smax(cap(x, y, z, 0.7, 0.08, 0, 1.5), max(n + 0.06, (z - 1.12) * 0.963 + (y + 0.15) * 0.27), 0.08), 0);
  if (n > -0.6 && z > 0.3) {
    melt(smax(box(x + 0.09, v - 0.46, n + 0.05, 0.79, 0.58, 0.21, 0.18), 0.6 * v - 0.88 - x, 0.1), 0.05, 1);
    for (const f of handecapFingers) melt(tube(x, v, n, f), 0.05, 1);
    // The thumb and its root, the pad across from it, the pads under the fingers and the hollow between them all.
    melt(tube(x, v, n, [0.42, 0.26, 0.02, 0.26, 0.68, 0.6, 0.08, 0.22, 0.8, 0.95, 0.13, 0.165, 0.84, 1.16, 0.13, 0.15, 0.89, 1.34, 0.1, 0.115]), 0.12, 1);
    melt(egg(x + 0.46, v - 0.32, n - 0.08, 0.38, 0.36, 0.17), 0.14, 1);
    melt(egg(x + 0.14, v - 0.84, n - 0.1, 0.56, 0.14, 0.12), 0.1, 1);
    carve(egg(x + 0.04, v - 0.56, n - 0.3, 0.3, 0.2, 0.17), 0.12, 1);
    if (dist() < 0.06 && material() === 1) {
      // Lines of the hand, folds at the finger joints, nails on the far side.
      const life = min(line(x, v, 0.02, 0.0, 0.03, 0.28, 0), line(x, v, 0.03, 0.28, 0.2, 0.56, 0), line(x, v, 0.2, 0.56, 0.52, 0.76, 0));
      const heart = min(line(x, v, -0.86, 0.6, -0.3, 0.62, 0), line(x, v, -0.3, 0.62, 0.12, 0.76, 0), line(x, v, -0.6, 0.38, 0.1, 0.56, 0));
      if (n > 0) swell(-0.026 * smooth(0.07, 0, min(life, heart)) - 0.01 * smooth(0.05, 0, abs(v - 0.06 - 0.1 * x * x)));
      for (const f of handecapFingers) if (abs(x - f[4]) < 0.16) swell(-0.02 * (smooth(0.04, 0, abs(v - f[5] + 0.12)) + smooth(0.04, 0, abs(v - 0.45 * f[5] - 0.55 * f[9]))) - (n < 0 ? 0.03 * smooth(0.03, -0.02, disc(x - f[8], v - f[9] - 0.02, 0.075, 0.09)) : 0));
      if (x > 0.62) swell(-0.02 * smooth(0.04, 0, abs(v - 1.08)) - (n < 0.1 ? 0.03 * smooth(0.03, -0.02, disc(x - 0.88, v - 1.36, 0.075, 0.09)) : 0));
    }
  }
  return max(dist(), -z);
}, { step: 0.65 });

// --- KBK-KWK: Death Lives v2 -----------------------------------------------------------------------------------
// A plain key boarded up from edge to edge of its top: fat rough planks above and below, and a skull's eyes and nose
// peeking out of the gap between them.

model('23294236', 'KBK-KWK', 'Death Lives v2', 'body face socket eye', { face: 'body', socket: 'face', eye: 'socket' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.78, 0.14, 0, 1.02), 0);
  if (z > 0.6) {
    const w = y - 0.03, t = z - 1.02;
    paint(max(rect(x, w, 0.76, 0.8, 0.06), -0.13 - t), 1);
    // The gap: bone at the bottom of it, two big sockets with something inside, two nostrils.
    carve(max(rect(x, w - 0.03, 0.72, 0.26, 0.05), -0.13 - t), 0.03, 1);
    carve(max(disc(ax - 0.4, w - 0.06, 0.27, 0.23), -0.36 - t), 0.03, 2);
    add(max(disc(ax - 0.4, w - 0.04, 0.18, 0.12), abs(t + 0.33) - 0.05), 3);
    carve(max(disc(ax - 0.065, w + 0.07, 0.045, 0.075), -0.32 - t), 0.01, 2);
    // Two long planks, then a short one at either end between riveted blocks.
    const grain = 0.03 * (noise(x * 2, w * 14, 1, 4) - 0.5);
    const plank = (v, cy, a, h, top) => add(smax(rect(x, v - cy, a, h, 0.05), max(t - top, -0.2 - t), 0.06) - grain, 1);
    plank(w - 0.03 * x, 0.37, 0.72, 0.14, 0.09);
    plank(w + 0.02 * x, -0.33, 0.73, 0.14, 0.1);
    plank(w, 0.67, 0.5, 0.09, 0.04);
    plank(w, -0.65, 0.48, 0.12, 0.05);
    for (const [q, h] of [[0.67, 0.09], [-0.65, 0.12]]) {
      add(smax(rect(ax - 0.62, w - q, 0.1, h, 0.03), max(t - 0.02, -0.2 - t), 0.04), 1);
      carve(max(disc(ax - 0.62, w - q, 0.045), -0.08 - t), 0.01, 2);
    }
  }
  return dist();
}, { step: 0.7 });

// --- KeyForge: Spook -------------------------------------------------------------------------------------------
// A ghost all of fur on a round-shouldered key: a big pale skull of a face high on the top, two deep sockets, cheeks pinched in under
// them, a long muzzle running down over the front, and soft strands flowing out from it to every edge.

/** How far inside the pale part of the face a point is, ragged along the strands. */
const spookFace = (x, y, s) => min(disc(x, y - 0.38, 0.68, 0.54), poly(abs(x), y, [0, 0.4, 0.62, 0.24, 0.5, -0.1, 0.46, -0.5, 0.32, -0.8, 0, -0.88])) + (0.02 + 0.13 * smooth(0.25, 0.6, hypot(x, y - 0.25))) * s;

model('62d18adb', 'KeyForge', 'Spook', 'body face eye', { face: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x), Y = y - 0.32;
  begin();
  add(cap(x, y, z, 0.8, 0.36, 0, 0.98), 0);
  if (dist() > 0.3) return dist() - 0.15;
  // Skull, eye rims, pinched cheeks, and the ridge that runs down into the muzzle.
  melt(egg(x, y - 0.36, z - 0.86, 0.6, 0.48, 0.28), 0.14, 0);
  melt(limb(x, y, z, 0, 0.2, 0.98, 0, -0.56, 0.82, 0.1, 0.26), 0.2, 0);
  const e = hypot(ax - 0.26, Y * 1.1);
  if (z > 0.7) { carve(egg(ax - 0.42, y - 0.0, z - 1.08, 0.15, 0.17, 0.16), 0.12); melt(hypot(e - 0.21, z - 1.04) - 0.045, 0.14, 0); }
  // Strands start under the eyes and droop as they reach the edge.
  const r = hypot(x, y - 0.25), a = atan2(x, -(y - 0.25)), b = a * (1 - 0.12 * r), s = noise(b * 6 + 9, r * 1.3, 0, 5) + 0.45 * noise(b * 13 + 30, r * 1.5, 1, 7) - 0.72;
  if (dist() < 0.15) swell(0.07 * s * smooth(0, 0.4, z) * smooth(0.1, 0.5, r) * smooth(0.18, 0.28, e));
  if (z > 0.4 && spookFace(x, y, 1.8 * s) < 0) paint(-1, 1);
  if (z > 0.7) carve(egg(ax - 0.26, Y, z - 1.12, 0.165, 0.145, 0.22), 0.03, 2);
  return dist();
}, { step: 0.6 });

// --- LandCaps: Throne ------------------------------------------------------------------------------------------
// A throne hammered together out of swords: a wide low seat between two arms, and behind it a tall round fan of blades, tips
// showing all the way round, bound together by swords laid across it.

const throneSwords = [-0.72, 0.42, 0.7, 0.72, -0.78, 0.86, 0.66, 1.12, -0.56, 1.3, 0.74, 0.52, -0.34, 1.54, 0.5, 1.5];
const throneStraps = [-0.6, 0.2, 0.24, -0.66, -0.24, 0.3, 0.6, -0.4, 0.6, 0.1, -0.36, -0.75, -0.54, -0.3, -0.6, -0.65, 0.48, -1.05, 0.6, -0.65, -0.48, -1.2, 0.36, -0.75, -0.24, -1.4];
const THRONE = 0.74;

model('e191627b', 'LandCaps', 'Throne', 'body hilt', { hilt: 'body' }, (X, Q, W) => {
  const k = THRONE, x = X / k, y = Q / k + 0.1, z = W / k, ax = abs(x);
  begin();
  add(smax(cap(x, y, z, 0.7, 0.05, 0, 1.3), z - 0.68 - 0.05 * y, 0.08), 0);
  // Arms: low walls with rods up the outside, pommels on the end of each.
  add(smax(max(abs(ax - 0.76 + 0.14 * (z - 0.7)) - 0.1, abs(y + 0.06) - 0.7), z - 1.0 - 0.22 * y, 0.06), 0);
  if (ax > 0.5) {
    if (dist() < 0.06) { const g = y * 3.4 + z * 0.9, f = g - round(g); swell(0.06 * (0.25 - f * f) * 4 - 0.03); }
    add(min(ball(ax - 0.77, y + 0.82, z - 0.86, 0.1), ball(ax - 0.84, y + 0.9, z - 0.6, 0.11), ball(ax - 0.9, y + 0.98, z - 0.28, 0.1), ball(ax - 0.75, y + 0.36, z - 0.96, 0.08)), 1);
  }
  // Flat blades strapped over the seat and down the front.
  if (dist() < 0.08 && ax < 0.66 && y < 0.35) {
    const w = z > 0.6 ? y : -0.84 - (0.68 - z); let d = 9;
    for (let i = 0; i < throneStraps.length - 3; i += 4) d = min(d, line(x, w, throneStraps[i], throneStraps[i + 1], throneStraps[i + 2], throneStraps[i + 3], 0.065));
    raise(d, 0.05, 0);
  }
  // The back: blades side by side round a fan, every tip free. It leans away, so t is measured across it.
  const q = (z - 0.6) * 0.96 + (y - 0.4) * 0.28, t = (y - 0.4) * 0.96 - (z - 0.6) * 0.28, r = hypot(x, q), a = atan2(x, q);
  if (abs(t) < 0.5 && r < 2.4) {
    const c = cos(a), s = sin(a), A = s ** 2 + (c / 1.12) ** 2, B = -1.88 * c / 1.254, D = (0.94 / 1.12) ** 2 - 1, i = clamp(round(a / 0.19), -8, 8);
    const R = (-B + sqrt(max(0, B * B - 4 * A * D))) / (2 * A) - 0.05 * (i & 1), g = abs(a - i * 0.19) * r;
    add(max(g - min(0.1 * r + 0.015, (R - r) * 0.5), abs(t) - 0.13 + 0.6 * g, -q - 0.1) * 0.62, 0);
    add(max(r - R + 0.35, abs(t) - 0.09, -q - 0.1), 0);
    if (q > 0.1) {
      let d = 9;
      for (let j = 0; j < throneSwords.length; j += 4) {
        const [u0, v0, u1, v1] = [throneSwords[j], throneSwords[j + 1], throneSwords[j + 2], throneSwords[j + 3]];
        d = min(d, hypot(line(x, q, u0, v0, u1, v1, 0), t + 0.14) - 0.05, hypot(x - u0, q - v0, t + 0.15) - 0.085);
      }
      add(d, 1);
    }
  } else add(max(abs(t) - 0.2, r - 2.3), 0);
  return max(dist(), -z) * k;
}, { step: 0.8 });

// --- CYSM: Boba ------------------------------------------------------------------------------------------------
// A rough block of ice with two tapioca pearls pressed into the top, the small one gaping at nothing, the big one blushing.

model('a239470d', 'CYSM', 'Boba', 'body small big eye cheek mouth', { big: 'small', cheek: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.82, 0.06, 0, 0.92), 0);
  if (dist() < 0.12) {
    // Runny walls; on top a lip round a shallow square.
    const b = rect(x, y - 0.03, 0.62, 0.62, 0.12) + 0.05 * (noise(x * 4, y * 4, 1, 3) - 0.5);
    swell(0.07 * (noise(x * 2.6, y * 2.6, z * 1.6, 5) - 0.5) + 0.05 * (z > 0.8 ? smooth(0.0, 0.07, b) - 0.6 : 0));
  }
  if (z > 0.6) {
    for (const [cx, cy, cz, R, m, turn] of [[-0.22, 0.47, 0.98, 0.35, 1, 0.12], [0.13, -0.18, 0.98, 0.43, 2, 0.5]]) {
      const p = x - cx, u = y - cy, h = z - cz;
      if (m === 2) add(egg(p, u, h, R, R * 0.96, R * 0.94), m); else add(ball(p, u, h, R), m);
      // The face looks up and a little towards the typist.
      const c = cos(turn), s = sin(turn), q = (u * c + h * s) / R, o = h * c - u * s, f = p / R - 0.12;
      if (o > 0.1 && dist() < 0.1) {
        paint(disc(abs(f) - 0.42, q - 0.14, 0.14), 3);
        if (m === 2) paint(disc(abs(f) - 0.62, q + 0.2, 0.17, 0.13), 4);
        carve(max(disc(f, q + 0.2, 0.14, 0.12) * R, 0.72 * R - o), 0.015, 5);
      }
    }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { eye: '#f4f2f0', mouth: '#141214' } });

// --- CYSM: Avo -------------------------------------------------------------------------------------------------
// Half an avocado that is the whole top of the key: a square base drawn up into a tall oval with a soft rim, the stone
// smiling in the lower half, with two round cheeks.

const avoShape = (x, y) => rect(x * (1 + 0.14 * y), y - 0.02, 0.64, 0.82, 0.5) * 0.9;

model('b6ab6498', 'CYSM', 'Avo', 'body rim flesh pit cheek eye', { rim: 'body' }, (x, y, z) => {
  begin();
  const d = avoShape(x, y), t = clamp(z / 0.96);
  add(smax(smax(lerp(rect(x, y, 1, 1, 0.12), d - 0.13, t * (0.7 + 0.3 * t)) * 0.92, z - 0.96, 0.12), -z, 0.04), 0);
  if (dist() > 0.5) return dist() - 0.38;
  if (z > 0.6) {
    melt(smax(d - 0.09, z - 1.02, 0.12), 0.06, 1);
    paint(max(d - 0.12, 0.86 - z), 1);
    carve(max(d, 0.95 - z), 0.04, 2);
    // The stone, face turned a little towards the typist.
    const Y = y + 0.14, q = Y * 0.95 + (z - 0.96) * 0.3, o = (z - 0.96) * 0.95 - Y * 0.3;
    add(egg(x, Y, z - 0.96, 0.4, 0.4, 0.34), 3);
    if (o > 0.05) {
      add(egg(abs(x) - 0.29, q + 0.06, o - 0.19, 0.09, 0.08, 0.08), 4);
      carve(ball(abs(x) - 0.17, q - 0.1, o - 0.31, 0.055), 0.015, 5);
      carve(max(abs(hypot(x, q - 0.02) - 0.14) - 0.024, q + 0.04, 0.2 - o), 0.015, 5);
    }
  }
  return dist();
}, { step: 0.72 });

// --- Goldenstar Keycap: Froggo ---------------------------------------------------------------------------------
// A toad the shape of its key: heavy brows, slit eyes, a mouth turned right down over a warty throat, one arm across it and a crown on top.

const froggoWarts = [-0.5, -0.36, 0.09, -0.24, -0.26, 0.07, -0.62, -0.62, 0.08, -0.34, -0.6, 0.1, -0.12, -0.44, 0.07, -0.16, -0.84, 0.08, -0.5, -0.86, 0.07];

model('b724f920', 'Goldenstar Keycap', 'Froggo', 'body throat lip eye pupil arm toe spur crown wart nostril lid', { lip: 'throat', toe: 'arm', spur: 'arm', wart: 'body', lid: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.16, 1.32, 0.24, 0.2), 0);
  if (dist() > 0.65) return dist() - 0.4;
  if (dist() < 0.06 && n < 0.2) swell(0.03 * noise(x * 6, y * 6, z * 6, 3) - 0.015);
  if (n > -0.4) {
    // Throat: a bag that fills the lower half.
    const m = 0.13 - 0.62 * (x + 0.14) * (x + 0.14);
    add(smax(egg(x + 0.06, v + 0.52, n - 0.04, 0.94, 0.62, 0.48), v - m, 0.05), 1);
    if (y < 0 || abs(x) > 0.8) paint(max(v - m + 0.1, -n - 0.1), 1);
    for (let i = 0; i < froggoWarts.length; i += 3) if (material() === 1) melt(egg(x - froggoWarts[i], v - froggoWarts[i + 1], n - 0.42 + 0.22 * (froggoWarts[i] ** 2 + (froggoWarts[i + 1] + 0.52) ** 2), froggoWarts[i + 2], froggoWarts[i + 2], 0.09), 0.06, 1);
    // Lips: the upper one an overhang, the lower a fat crescent.
    melt(tube(x, v, n, [-0.94, -0.14, 0.12, 0.08, -0.62, 0.08, 0.34, 0.1, -0.16, 0.22, 0.44, 0.1, 0.3, 0.1, 0.38, 0.1, 0.66, -0.12, 0.24, 0.1, 0.94, -0.3, 0.1, 0.07]), 0.07, 0);
    add(tube(x, v, n, [-0.86, -0.34, 0.14, 0.05, -0.6, -0.1, 0.36, 0.08, -0.16, 0.05, 0.47, 0.1, 0.18, -0.1, 0.42, 0.09, 0.44, -0.36, 0.34, 0.05]), 2);
    if (v > 0.05) {
      // Snout between the eyes, nostrils flared.
      melt(egg(x, v - 0.42, n - 0.26, 0.26, 0.3, 0.26), 0.1, 0);
      melt(ball(ax - 0.14, v - 0.38, n - 0.47, 0.085), 0.05, 0);
      carve(egg(ax - 0.17, v - 0.37, n - 0.56, 0.05, 0.045, 0.07), 0.02, 10);
      carve(egg(ax - 0.62, v - 0.46, n - 0.42, 0.27, 0.25, 0.22), 0.06, 0);
      add(egg(ax - 0.62, v - 0.46, n - 0.25, 0.235, 0.235, 0.23), 3);
      paint(max(disc(ax - 0.6, v - 0.46, 0.055, 0.15), 0.3 - n), 4);
      // Brows knotted over them and bags under.
      melt(tube(ax, v, n, [0.24, 0.58, 0.34, 0.09, 0.46, 0.79, 0.34, 0.14, 0.72, 0.8, 0.28, 0.14, 0.95, 0.62, 0.1, 0.1]), 0.05, 0);
      melt(tube(ax, v, n, [0.3, 0.32, 0.4, 0.06, 0.5, 0.2, 0.38, 0.065, 0.74, 0.21, 0.32, 0.06, 0.93, 0.36, 0.14, 0.06]), 0.05, 11);
      add(min(ball(ax - 0.46, v - 0.88, n - 0.44, 0.07), ball(ax - 0.68, v - 0.86, n - 0.39, 0.065), ball(ax - 0.86, v - 0.74, n - 0.24, 0.06)), 9);
    }
    // The arm: shoulder at the right, hand flat on the throat.
    if (x > -0.3) {
      add(smin(tube(x, v, n, [0.6, -0.12, 0.34, 0.23, 0.68, -0.36, 0.42, 0.19]), tube(x, v, n, [0.68, -0.36, 0.42, 0.17, 0.4, -0.56, 0.52, 0.12, 0.2, -0.66, 0.5, 0.11]), 0.08), 5);
      melt(min(limb(x, v, n, 0.2, -0.66, 0.5, -0.06, -0.64, 0.46, 0.065, 0.055), limb(x, v, n, 0.2, -0.66, 0.5, 0.04, -0.84, 0.44, 0.065, 0.055), limb(x, v, n, 0.22, -0.66, 0.5, 0.26, -0.88, 0.42, 0.065, 0.055)), 0.04, 5);
      add(min(ball(x + 0.09, v + 0.64, n - 0.46, 0.075), ball(x - 0.03, v + 0.86, n - 0.44, 0.075), ball(x - 0.27, v + 0.9, n - 0.42, 0.075)), 6);
      add(egg(x - 0.66 + 0.3 * (v + 0.24), v + 0.24, n - 0.58, 0.07, 0.13, 0.06), 7);
      // The foot tucked in behind it.
      add(min(limb(x, v, n, 0.92, -0.12, 0.1, 1.0, -0.4, 0.12, 0.12, 0.09), limb(x, v, n, 1.0, -0.4, 0.12, 0.92, -0.58, 0.2, 0.065), limb(x, v, n, 1.0, -0.4, 0.12, 1.05, -0.62, 0.06, 0.065)), 5);
      add(min(ball(x - 0.91, v + 0.61, n - 0.21, 0.075), ball(x - 1.06, v + 0.65, n - 0.05, 0.075)), 6);
    }
  }
  // A crown of stubby points, sunk between the brows.
  if (z > 1.0) {
    const p = x, q = y - 0.4, a = atan2(q, p);
    // Open at the back: a bent band with five points.
    const j = clamp(round((a + PI / 2) / 0.62), -2, 2) * 0.62 - PI / 2;
    add(smax(max(abs(hypot(p / 1.3, q) - 0.24) - 0.06, q - 0.12), abs(z - 1.38) - 0.13, 0.04) * 0.8, 8);
    melt(limb(p, q, z, 0.31 * cos(j), 0.24 * sin(j), 1.42, 0.37 * cos(j), 0.29 * sin(j), 1.6, 0.09, 0.065), 0.04, 8);
  }
  return dist();
}, { step: 0.6, defaults: { pupil: '#17151a', nostril: '#262226' } });

// --- Bad and Booj Keys: Warbl ----------------------------------------------------------------------
// A thick square mask clipped over a darker key: slanted eyes, a pinched nose and two wide ruffled lips.

const WARBL_EYE = [0.12, 0.12, 0.5, 0.42, 0.98, 0.52, 0.98, 0.2, 0.5, 0.13];
const WARBL_UPPER = [0, 0.02, 0.5, 0.085, 0.26, 0.0, 0.52, 0.09, 0.52, -0.12, 0.52, 0.095, 0.78, -0.06, 0.42, 0.095, 0.98, 0.08, 0.24, 0.08, 1.07, -0.02, 0.06, 0.07, 1.05, -0.2, -0.02, 0.06];
const WARBL_LOWER = [0, -0.52, 0.5, 0.1, 0.3, -0.45, 0.52, 0.1, 0.6, -0.58, 0.5, 0.1, 0.84, -0.48, 0.38, 0.09, 1.01, -0.32, 0.22, 0.08, 1.05, -0.2, -0.02, 0.06];

model('cc2d4cab', 'Bad and Booj Keys', 'Warbl', 'body face mouth tooth eye pupil', { face: 'body', mouth: 'body', tooth: 'mouth', eye: 'face', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.06, 1.34, 0.14, 0.08), 0);
  if (n > -0.5) {
    add(smax(rect(x, v - 0.02, 0.93 - 0.06 * v, 0.95, 0.14), abs(n - 0.14) - 0.24, 0.1), 1);
    // The jaw sticks out further than the forehead.
    melt(smax(egg(x, v + 0.68, n - 0.24, 0.9, 0.3, 0.26), ax - 0.92, 0.06), 0.08, 1);
    if (n > 0) {
      // Brows run down to the nose, cheeks bunch up under the eyes.
      melt(tube(ax, v, n, [0.04, 0.26, 0.42, 0.1, 0.42, 0.52, 0.38, 0.1, 0.86, 0.66, 0.3, 0.08]), 0.1, 1);
      melt(tube(ax, v, n, [0, 0.1, 0.46, 0.1, 0.4, 0.08, 0.44, 0.09, 0.84, 0.12, 0.34, 0.08]), 0.08, 1);
      carve(max(poly(ax, v, WARBL_EYE), 0.2 - n), 0.04, 4);
      paint(max(hypot(ax - 0.42, v - 0.24) - 0.09, n - 0.3), 5);
      carve(limb(ax, v, n, 0.07, 0.16, 0.58, 0.13, 0.4, 0.5, 0.03, 0.02), 0.04, 1);
    }
    carve(max(abs(v + 0.26 + 0.02 * cos(x * 9)) - 0.17, 0.17 - n), 0.04, 2);
    if (material() === 2) paint(max(rect(x, v + 0.24, 0.76, 0.12, 0.04), n - 0.3), 3);
    melt(tube(ax, v, n, WARBL_UPPER), 0.03, 1);
    melt(tube(ax, v, n, WARBL_LOWER), 0.03, 1);
  }
  return dist();
}, { step: 0.75 });

// --- Level caps: Rat King -----------------------------------------------------------------------------
// A tall key split open down the front, packed to the brim with tangled rats. A crumpled crown lies at the back.

// Bodies: place, angle, half length, half width, height, material. Heads: place, direction, height, material.
const RATKING_BODY = [
  [-0.36, 0.42, 1.5, 0.26, 0.17, 0.26, 3], [0.36, 0.5, 0.9, 0.26, 0.2, 0.26, 1], [0.02, 0.44, 1.4, 0.26, 0.15, 0.24, 2], [-0.43, -0.22, 1.66, 0.36, 0.19, 0.3, 1], [0.32, -0.04, 0.95, 0.38, 0.2, 0.28, 3],
  [0.22, -0.52, 0.5, 0.46, 0.2, 0.3, 2], [-0.54, -0.8, 1.75, 0.3, 0.18, 0.26, 3], [0.64, -0.8, 1.9, 0.28, 0.17, 0.26, 3], [-0.02, -0.98, 0.1, 0.36, 0.17, 0.26, 1],
].map(([a, b, t, ...o]) => [a, b, cos(t), sin(t), ...o]);
const RATKING_HEAD = [[-0.3, 0.52, 0.85, 0.53, 0.38, 3], [0.33, 0.34, 0.3, -0.95, 0.46, 1], [-0.08, 0.16, -0.2, -0.98, 0.48, 2], [-0.46, 0.08, -0.55, 0.83, 0.44, 1], [0.36, -0.82, -0.92, -0.4, 0.46, 2]];
const RATKING_TAIL = [[0.6, 0.24, 0.42, 0.05, 0.64, 0.04, 0.46, 0.045, 0.6, -0.2, 0.46, 0.03], [0.36, -0.34, 0.5, 0.05, 0.12, -0.66, 0.56, 0.055, -0.2, -0.66, 0.54, 0.05, -0.32, -0.5, 0.5, 0.03]];

model('e6e8f0b1', 'Level caps', 'Rat King', 'body rat kin cub gap eye crown', { kin: 'rat', cub: 'rat', gap: 'rat', crown: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.62, 0.02, 1.26, 0.38, 0.05), 0);
  carve(max(abs(x) - 0.6 + 0.14 * v, 0.17 - n, v - 0.72), 0.03, 4);
  if (n > -0.1) {
    for (const [a, b, c, d, l, w, h, m] of RATKING_BODY) {
      const p = (x - a) * c + (v - b) * d, q = (x - a) * d - (v - b) * c, f = hypot(p, q, n - h) - l;
      if (f > 0.2) { add(f, m); continue; }
      add(egg(p, q, n - h, l, w, 0.2) - 0.009 * sin(q * 38 + 5 * p * p), m);
    }
    for (const t of RATKING_TAIL) add(tube(x, v, n, t), 1);
    for (const [a, b, c, d, k, m] of RATKING_HEAD) {
      const p = (x - a) * c + (v - b) * d, q = abs((x - a) * d - (v - b) * c), h = n - k;
      if (hypot(p, q, h) > 0.6) continue;
      // A wedge of a snout, round ears, one bead of an eye on each side.
      add(limb(p, q, h, -0.02, 0, 0, 0.27, 0, -0.02, 0.17, 0.06), m);
      add(egg(p + 0.1, q - 0.17, h - 0.09, 0.09, 0.09, 0.06), m);
      carve(egg(p + 0.09, q - 0.18, h - 0.16, 0.055, 0.055, 0.05), 0.02, m);
      add(ball(p - 0.1, q - 0.095, h - 0.1, 0.042), 5);
    }
  }
  if (z > 1.1) {
    // The crown: a crushed band with one point left standing.
    add(box(x, y - 0.5, z - 1.29, 0.5, 0.12, 0.09, 0.04) + 0.008 * sin(x * 21), 6);
    melt(limb(x, y, z, 0.05, 0.5, 1.32, 0.12, 0.52, 1.86, 0.25 + 0.022 * sin(atan2(y - 0.5, x - 0.05) * 6), 0.03), 0.06, 6);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1b171a' } });

// --- Booper-Omniclectic: Zombie Kitty -----------------------------------------------------------------
// A long-haired cat's head as big as the key, ears spread to the far corners and a mane of fine strands all round the face.
// One eye is a bead, the other an empty socket sewn round with stitches.

const ZOMBIEKITTY_RIP = [0.12, 0.44, 0.16, 0.84, 0.3, 0.6, 0.58, 0.54, 0.74, 0.4, 0.78, 0.12, 0.64, -0.12, 0.36, -0.16, 0.12, 0.0, 0.04, 0.24];
const ZOMBIEKITTY_STITCH = [[0.05, 0.46, 0.17, 0.49], [0.06, 0.66, 0.18, 0.66], [0.25, 0.8, 0.34, 0.73], [0.43, 0.65, 0.45, 0.56], [0.65, 0.57, 0.63, 0.49], [0.72, 0.29, 0.81, 0.31], [0.68, 0.0, 0.76, -0.05], [0.48, -0.1, 0.51, -0.19]];
const ZOMBIEKITTY_DOTS = [[0.17, -0.18], [0.3, -0.14], [0.25, -0.27], [0.38, -0.24]];
const ZOMBIEKITTY_EAR = [0.4, 0.76, 0.62, 0.98, 0.98, 1.12, 1.0, 0.86, 0.93, 0.5], ZOMBIEKITTY_INNER = [0.56, 0.78, 0.7, 0.93, 0.92, 1.03, 0.92, 0.86, 0.86, 0.64];

model('8430d83f', 'Booper-Omniclectic', 'Zombie Kitty', 'body eye rim hole nose fang stitch ear muzzle', { rim: 'body', hole: 'body', nose: 'body', ear: 'body', muzzle: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.2, 0.3, 0.26), 0);
  if (n > 0) {
    melt(egg(x, v - 0.06, n - 0.12, 0.8, 0.78, 0.36), 0.16, 0);
    // Long fur combed round the face and down into a beard, in fine uneven locks.
    if (dist() < 0.1) {
      const r = hypot(x * 0.95, v - 0.08), g = r * Math.exp(0.24 * atan2(ax, -v));
      swell((0.03 * (0.4 + noise(x * 3, v * 3, 2, 9)) * sin(g * 34 + 16 * noise(x * 2.4, v * 2.4, 3, 4)) + 0.05 * (noise(x * 4, v * 4, 1, 6) - 0.5)) * smooth(0.6, 0.76, r) * (1 - smooth(0.45, 0.65, v)));
    }
    melt(limb(x, v, n, 0, 0.56, 0.36, 0, 0.04, 0.5, 0.13, 0.12), 0.14, 0);
    // Muzzle, chin and nose.
    melt(egg(x, v + 0.48, n - 0.38, 0.32, 0.16, 0.16), 0.05, 8);
    melt(egg(ax - 0.23, v + 0.22, n - 0.47, 0.28, 0.19, 0.18), 0.03, 8);
    const w = v - 0.0;
    add(smax(max(ax - 0.15 - 0.5 * w, w - 0.08, -w - 0.13), abs(n - 0.6) - 0.12, 0.05), 4);
    carve(tube(ax, v, n, [0, -0.34, 0.63, 0.03, 0.22, -0.45, 0.56, 0.035, 0.52, -0.32, 0.42, 0.03]), 0.03, 8);
    for (const [a, b] of ZOMBIEKITTY_DOTS) if (hypot(ax - a, v - b) < 0.02) paint(0.4 - n, 6);
    add(limb(x, v, n, -0.32, -0.36, 0.56, -0.34, -0.62, 0.52, 0.075, 0.015), 5);
    // The bead eye in its lids, the socket in a torn patch.
    carve(egg(x + 0.38, v - 0.34, n - 0.55, 0.27, 0.22, 0.14), 0.05, 0);
    add(egg(x + 0.38, v - 0.34, n - 0.42, 0.195, 0.17, 0.165), 1);
    const h = hypot(x - 0.42, v - 0.32), q = v - 0.12;
    if (h < 0.8) {
      raise(poly(x, q, ZOMBIEKITTY_RIP), 0.02, 2);
      melt(hypot(h - 0.27, n - 0.45) - 0.065, 0.04, 2);
      carve(egg(x - 0.42, v - 0.32, n - 0.52, 0.23, 0.23, 0.3), 0.03, 3);
      let s = 9;
      for (const [a, b, c, d] of ZOMBIEKITTY_STITCH) s = min(s, line(x, q, a, b, c, d, 0.022));
      raise(s, 0.03, 6);
    }
  } else if (dist() < 0.05) swell(0.016 * sin((ax > abs(y) ? y : x) * 27 + 5 * z + 12 * noise(x * 1.7, y * 1.7, z * 1.7, 4)) * smooth(1.2, 0.9, z));
  if (v > 0.3) {
    // Broad ears on the far corners, hollow in front.
    const k = n - 0.2 - 0.1 * (v - 0.8);
    melt(smax(poly(ax, v, ZOMBIEKITTY_EAR), abs(k) - 0.15, 0.12), 0.05, 0);
    carve(max(poly(ax, v, ZOMBIEKITTY_INNER), 0.03 - k), 0.05, 7);
  }
  return dist();
}, { step: 0.6, defaults: { fang: '#f2ece0', stitch: '#1b1a1e' } });

// --- Nubbinator: Visitor --------------------------------------------------------------------------------
// A gaunt face with a wide brow and a long chin fills the mouth of a soft cowl. Its thick edge ripples like dough,
// and the cloth runs straight down from it to a square foot.

const VISITOR_RIM = [0.02, 0.86, 0.28, 0.96, 0.5, 0.84, 0.54, 0.62, 0.72, 0.42, 0.72, 0.1, 0.5, -0.22, 0.16, -0.42, -0.2, -0.42, -0.52, -0.2, -0.7, 0.12, -0.7, 0.46, -0.58, 0.72, -0.46, 0.96, -0.22, 0.98];

model('2f94b008', 'Nubbinator', 'Visitor', 'body face hole', { face: 'body', hole: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.28, 0, 0.95), n - 0.4, 0.3), 0);
  const d = poly(x, v, VISITOR_RIM);
  melt(smax(wedge(x, y, z, 0.88, 0.3, 1.9, 0.34, 0.24), d - 0.17, 0.2), 0.16, 0);
  if (n > -0.1) {
    // Soft folds where the cowl gathers on the chest.
    melt(tube(x, v, n, [-0.74, -0.44, 0.28, 0.1, -0.24, -0.66, 0.36, 0.11, 0.3, -0.62, 0.36, 0.11, 0.78, -0.4, 0.26, 0.1]), 0.16, 0);
    melt(hypot(d - 0.04, n - 0.4) - 0.115, 0.08, 0);
    carve(max(d + 0.02, 0.06 - n), 0.12, 0);
    // Wide skull, cheekbones, long chin.
    const k = 1.12, au = ax / k, w = (v - 0.3) / k + 0.3, h = n / k;
    add(egg(au, w - 0.36, h - 0.14, 0.5, 0.33, 0.28) * k, 1);
    melt(limb(au, w, h, 0.08, 0.14, 0.2, 0.02, -0.24, 0.3, 0.23, 0.19) * k, 0.1, 1);
    if (n > 0.1) {
      melt(egg(au - 0.32, w - 0.14, h - 0.24, 0.14, 0.1, 0.13) * k, 0.08, 1);
      carve(egg(au - 0.25, w - 0.36 + 0.12 * (au - 0.25), h - 0.44, 0.14, 0.095, 0.2) * k, 0.04, 2);
      melt(egg(x / k, w - 0.2, h - 0.41, 0.11, 0.13, 0.09) * k, 0.06, 1);
      carve(egg(au - 0.055, w - 0.17, h - 0.51, 0.04, 0.06, 0.08) * k, 0.02, 2);
      melt(egg(au, w - 0.0, h - 0.42, 0.18, 0.12, 0.09) * k, 0.06, 1);
      carve(tube(au, w, h, [0, -0.01, 0.52, 0.028, 0.17, -0.06, 0.44, 0.026]) * k, 0.03, 2);
      melt(egg(x / k, w + 0.24, h - 0.42, 0.13, 0.12, 0.1) * k, 0.08, 1);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Bro Caps: Pandaboo ----------------------------------------------------------------------------------
// A big-eyed girl in a zipped-up panda suit. The panda's own face is pulled down over her forehead.

const PANDABOO_HAIR = [0, 0.8, 1, 0.8, 1, -0.34, 0.78, -0.62, 0.46, -0.84, 0.54, -0.6, 0.42, -0.52, 0.53, -0.3, 0.52, -0.06, 0.4, 0.1, 0.2, 0.2, 0, 0.24];

model('31d93775', 'Bro Caps', 'Pandaboo', 'body patch ear nose hair face eye pupil shine paw zip mouth', { ear: 'body', patch: 'ear', paw: 'body', zip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.26, 1.12, 0.34, 0.2), 0);
  // Sleeves folded at the front corners, the zip between them.
  if (z < 0.6 && y < -0.4) {
    melt(egg(ax - 0.76, y + 0.84, z - 0.24, 0.26, 0.2, 0.2), 0.02, 9);
    add(box(x, y + 0.97, z - 0.2, 0.04, 0.07, 0.24, 0.02), 10);
    add(box(x, y + 0.96, z - 0.4, 0.07, 0.09, 0.08, 0.03), 10);
  }
  if (n > -0.5) {
    melt(egg(x, v - 0.6, n - 0.02, 0.8, 0.42, 0.42), 0.12, 0);
    // Round ears with a dent.
    const e = hypot(ax - 0.72, v - 0.93);
    melt(smax(e - 0.27, abs(n - 0.02) - 0.13, 0.1), 0.04, 2);
    carve(egg(ax - 0.73, v - 0.94, n - 0.2, 0.15, 0.15, 0.13), 0.04, 2);
  }
  if (n > 0) {
    // The opening of the hood, hair inside it, then the smooth round face.
    const o = rect(x, v + 0.22, 0.84, 0.64, 0.5);
    melt(hypot(o - 0.02, n - 0.32) - 0.08, 0.06, 0);
    carve(max(o + 0.03, 0.12 - n), 0.04, 0);
    add(egg(x, v + 0.24, n - 0.12, 0.68, 0.64, 0.42), 5);
    add(smax(egg(x, v + 0.2, n - 0.14, 0.83, 0.7, 0.46), poly(ax, v, PANDABOO_HAIR), 0.05) + 0.012 * sin(ax * 30 + v * 9), 4);
    if (material() === 5) {
      const p = x - sign(x) * 0.29, q = v + 0.06, d = disc(p, q, 0.17, 0.2);
      paint(d - 0.03, 8);
      paint(max(d - 0.035, 0.08 - q), 7);
      paint(d + 0.012, 6);
      paint(disc(p, q, 0.085, 0.11), 7);
      paint(hypot(p + 0.055, q - 0.085) - 0.058, 8);
      paint(hypot(p - 0.055, q + 0.1) - 0.04, 8);
      paint(line(ax, v, 0, -0.52, 0.07, -0.55, 0.026), 11);
    }
    // The panda: muzzle, nose and patches round the eyes.
    melt(egg(x, v - 0.58, n - 0.42, 0.29, 0.18, 0.2), 0.08, 0);
    melt(egg(ax - 0.1, v - 0.5, n - 0.55, 0.13, 0.1, 0.09), 0.03, 0);
    add(egg(x, v - 0.67, n - 0.61, 0.13, 0.08, 0.08), 3);
    const s = (ax - 0.46) * 0.8 + (v - 0.72) * 0.6, t = (v - 0.72) * 0.8 - (ax - 0.46) * 0.6;
    if (n > 0.1) raise(disc(s, t, 0.13, 0.19), 0.02, 1);
  }
  return dist();
}, { step: 0.7, defaults: { nose: '#1c1b1f', face: '#f0cdbc', pupil: '#17151a', shine: '#fbfaf8', mouth: '#8a4038' } });

// --- Rubrehose: Mona Lucy ----------------------------------------------------------------------------------
// The famous portrait as a key: a horned cartoon devil with folded hands, sitting in a framed window.

const MONALUCY_HORN = [0.19, 0.33, 1.0, 0.09, 0.33, 0.32, 1.03, 0.085, 0.44, 0.42, 1.05, 0.065, 0.42, 0.58, 1.05, 0.035];

model('16361664', 'Rubrehose', 'Mona Lucy', 'body rim back suit hood skin horn eye glove', { rim: 'body', hood: 'suit', horn: 'skin', glove: 'skin' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.06, t = clamp(z / 1.06);
  begin();
  add(smax(smax(rect(x, y - 0.05 * t, 1 - 0.34 * t, 1 - 0.23 * t, 0.12) * 0.96, z - 1.06, 0.08), -z, 0.04), 0);
  if (z > 0.6) {
    const f = rect(x, w, 0.55, 0.67, 0.12);
    paint(max(f - 0.12, 0.94 - z), 1);
    carve(max(f, 0.83 - z), 0.04, 1);
    if (z < 0.9 && f < 0) paint(f + 0.02, 2);
    if (f < 0.1) {
      // Body in a plain jumper, sloping shoulders, arms crossed low.
      add(egg(x, w + 0.36, z - 0.8, 0.4, 0.42, 0.24), 3);
      melt(limb(x, w, z, 0, 0.02, 0.92, 0, -0.14, 0.92, 0.12, 0.17), 0.08, 3);
      add(tube(x, w, z, [0.27, -0.1, 0.92, 0.1, 0.39, -0.42, 0.95, 0.12, 0.08, -0.54, 1.02, 0.09]), 3);
      add(tube(x, w, z, [-0.27, -0.1, 0.92, 0.1, -0.38, -0.36, 0.95, 0.11, -0.02, -0.46, 1.06, 0.085]), 3);
      add(limb(x, w, z, -0.03, -0.46, 1.09, 0.17, -0.55, 1.08, 0.095, 0.075), 8);
      add(limb(x, w, z, -0.38, -0.6, 0.98, -0.18, -0.59, 1.02, 0.07, 0.075), 8);
      if (material() === 8) swell(0.01 * sin((w + x * 0.4) * 52));
      // Horned head: black cap, white mask with full cheeks.
      add(tube(ax, w, z, MONALUCY_HORN), 6);
      add(egg(x, w - 0.31, z - 0.98, 0.245, 0.28, 0.17), 4);
      melt(egg(x, w - 0.28, z - 1.05, 0.2, 0.25, 0.16), 0.02, 5);
      melt(egg(ax - 0.115, w - 0.12, z - 1.07, 0.155, 0.11, 0.13), 0.03, 5);
      if (z > 1.04) { paint(disc(ax - 0.08, w - 0.28, 0.042, 0.095), 7); paint(line(ax, w, 0, 0.07, 0.08, 0.085, 0.018), 7); }
    }
  }
  return dist();
}, { step: 0.8, defaults: { back: '#1c1b1f', eye: '#17151a' } });

// --- Alpha Keycaps: Lickely ----------------------------------------------------------------------------------
// A hand lying across a low key, thumb out to the left, with a mouth full of teeth in its palm and the tongue out.

const LICKELY_TEETH = [[0.04, 0.33], [0.11, 0.245], [0.21, 0.19], [0.32, 0.17], [0.43, 0.2]];

model('e625ee97', 'Alpha Keycaps', 'Lickely', 'body hand nail tooth lip tongue tip', { nail: 'hand', lip: 'hand', tip: 'hand' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.08, 0.02, 0.94), 0);
  if (z > 0.75) {
    // Wrist, sliced off at the edge, running out into the thumb.
    add(max(tube(x, y, z, [0.7, 0.68, 0.98, 0.18, 0.3, 0.62, 1.0, 0.16, -0.02, 0.54, 1.0, 0.15, -0.3, 0.52, 1.03, 0.115, -0.54, 0.54, 1.02, 0.11]), x - 0.66), 1);
    // Palm and four fingers.
    melt(egg(x + 0.07, y - 0.26, z - 0.98, 0.27, 0.3, 0.17), 0.08, 1);
    melt(limb(x, y, z, 0.02, 0.12, 0.98, 0.34, 0.14, 0.97, 0.13, 0.11), 0.08, 1);
    melt(tube(x, y, z, [-0.18, 0.28, 1.0, 0.15, -0.38, -0.08, 1.05, 0.125, -0.44, -0.36, 1.04, 0.12, -0.4, -0.66, 0.98, 0.085]), 0.06, 1);
    melt(tube(x, y, z, [0.0, 0.12, 1.02, 0.12, 0.08, -0.2, 1.06, 0.1, 0.06, -0.46, 0.98, 0.08]), 0.05, 1);
    melt(tube(x, y, z, [0.12, 0.1, 1.04, 0.1, 0.25, -0.12, 1.08, 0.09, 0.53, -0.22, 1.0, 0.07]), 0.02, 1);
    melt(tube(x, y, z, [0.1, -0.02, 1.0, 0.1, 0.23, -0.3, 1.04, 0.085, 0.5, -0.4, 0.98, 0.07]), 0.02, 1);
    add(egg(x + 0.56, y - 0.56, z - 1.09, 0.1, 0.06, 0.055), 2);
    if (material() === 1) paint(min(ball(x + 0.4, y + 0.64, z - 0.97, 0.25), ball(x, y + 0.54, z - 0.98, 0.18)), 6);
    // The mouth: gum, five square teeth, a fat tongue.
    carve(egg(x - 0.32, y - 0.36, z - 1.18, 0.34, 0.16, 0.2), 0.03, 4);
    add(tube(x, y, z, [0.0, 0.36, 1.06, 0.055, 0.1, 0.22, 1.08, 0.06, 0.3, 0.135, 1.05, 0.055, 0.46, 0.17, 1.0, 0.04]), 4);
    for (const [a, b] of LICKELY_TEETH) add(box(x - a, y - b, z - 1.11, 0.052, 0.05, 0.07, 0.025), 3);
    add(tube(x, y, z, [0.2, 0.38, 1.08, 0.1, 0.38, 0.36, 1.16, 0.125, 0.55, 0.44, 1.18, 0.1, 0.74, 0.58, 1.14, 0.03]), 5);
  }
  return dist();
}, { step: 0.75, defaults: { tooth: '#f4f0ea' } });

// --- Hellbent Caps: the golden boy -----------------------------------------------------------------------------
// A tall soft block with a small smug face high up on it, bulging eyes and a swept quiff that ends in a point.

model('aa48a51e', 'Hellbent Caps', 'the golden boy', 'body hair eye pupil crease', { hair: 'body', eye: 'body', pupil: 'eye', crease: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.92, 0.36, 1.42, 0.34, 0.3), rect(x, v - 0.1, 0.96, 1.22, 0.5), 0.2), 0);
  if (n > 0) {
    melt(egg(x, v + 0.4, n - 0.1, 0.84, 0.72, 0.4), 0.2, 0);
    // Little nose, crooked smile with a crease at its right end, short raised brows.
    melt(egg(x - 0.02, v + 0.12, n - 0.46, 0.12, 0.08, 0.09), 0.06, 0);
    carve(tube(ax, v, n, [0.0, -0.21, 0.56, 0.022, 0.09, -0.18, 0.54, 0.024]), 0.02, 4);
    carve(tube(x, v, n, [-0.38, -0.32, 0.46, 0.03, -0.1, -0.38, 0.5, 0.035, 0.22, -0.36, 0.49, 0.035, 0.42, -0.26, 0.44, 0.03]), 0.03, 4);
    carve(tube(x, v, n, [0.4, -0.18, 0.44, 0.024, 0.46, -0.3, 0.44, 0.028, 0.43, -0.44, 0.45, 0.022]), 0.03, 4);
    raise(line(ax, v, 0.16, 0.37, 0.42, 0.39, 0.035), 0.04, 4);
    add(egg(ax - 0.31, v - 0.08, n - 0.42, 0.215, 0.215, 0.2), 2);
    if (material() === 2) paint(hypot(ax - 0.29, v - 0.09) - 0.085, 3);
  }
  // Hair: a band round the back, the wave across the top and its point.
  if (v > -0.2) {
    const f = 0.54 + 0.06 * x - 0.24 * x * x;
    const top = smax(wedge(x, y, z, 0.96, 0.36, 1.46, 0.42, 0.24), f - v - 0.04, 0.1);
    const wave = tube(x, v, n, [0.98, 0.34, 0.0, 0.12, 0.72, 0.58, 0.22, 0.17, 0.24, 0.78, 0.32, 0.21, -0.2, 0.96, 0.34, 0.25, -0.44, 1.18, 0.38, 0.2, -0.6, 1.36, 0.38, 0.05]);
    const h = smin(top, wave, 0.12);
    if (h < 0.1) add(h - 0.02 * sin((v - 0.62 + 0.55 * x + 0.35 * x * x) * 27 + 3 * noise(x * 2.4, v * 2.4, n * 2.4, 7)), 1);
    else add(h, 1);
  }
  return dist();
}, { step: 0.65 });

// --- Inkblot Caps: Manic Jack V3 ----------------------------------------------------------------------------------
// A plain key whose broad top tips towards you and is all face: pie eyes under fat brows, a button nose and a grin
// taller than the eyes. The bow tie hangs just below its front edge, over a collar.

const MANICJACK_COLLAR = [0.98, 0.72, 0.8, 0.78, 0.74, 0.6, 0.6, 0.54, 0.12, 0.1, 0.5, 0.04, 0.94, 0.26];

model('94c0fa12', 'Inkblot Caps', 'Manic Jack V3', 'body brow eye pupil nose lip tooth tie collar', {}, (x, y, z) => {
  const ax = abs(x), w = y - 0.02, t = 1.0 + 0.2 * y;
  begin();
  add(smax(cap(x, y, z, 0.74, 0.04, 0.0, 1.3), (z - t) * 0.98, 0.07), 0);
  if (z > t - 0.2) {
    // Eyes with a slice cut out of each pupil.
    raise(disc(ax - 0.3, w - 0.35, 0.225, 0.25), 0.06, 2);
    const p = x - sign(x) * 0.3 - 0.025, q = w - 0.35;
    if (material() === 2) paint(max(disc(p, q, 0.17, 0.2), -0.93 * p - 0.37 * q - 0.86 * hypot(p, q)), 3);
    raise(line(ax, w, 0.13, 0.56, 0.45, 0.67, 0.065), 0.1, 1);
    // Grin, round at the ends and deep in the middle, five teeth across.
    const g = w + 0.42 - 0.42 * x * x, d = rect(x, g, 0.55, 0.235 - 0.1 * x * x, 0.19);
    raise(d - 0.07, 0.07, 5);
    raise(d + 0.005, 0.1, 6);
    if (material() === 6) paint(max(abs(abs(every(x, 4, 0.2)) - 0.1) - 0.018, abs(g + 0.03) - 0.13), 5);
    add(egg(x, w - 0.06, z - t - 0.04, 0.12, 0.12, 0.1), 4);
  }
  if (y < -0.4) {
    // Collar points on the front corners, the tie across the middle.
    raise(max(poly(ax, z, MANICJACK_COLLAR), y + 0.5), 0.06, 8);
    add(egg((ax - 0.27) * 0.98 - (z - 0.62) * 0.2, y + 0.88, (z - 0.62) * 0.98 + (ax - 0.27) * -0.2, 0.22, 0.12, 0.12), 7);
    add(egg(x, y + 0.91, z - 0.58, 0.11, 0.11, 0.11), 7);
    add(ball(x, y + 0.94, z - 0.35, 0.075), 7);
  }
  return dist();
}, { step: 0.8, defaults: { brow: '#1b1a1e', eye: '#f4f2ee', pupil: '#17161a', nose: '#1b1a1e', lip: '#1b1a1e', tooth: '#f6f4f0', tie: '#f4f2ee', collar: '#1b1a1e' } });

// --- Rath: Grom --------------------------------------------------------------------------------------------------------
// A small spook in a hood. The tip of the hood flops over to one side, and a flat face with two angry eyes floats inside it.

const GROM_HOOD = [-0.92, -1.3, -0.9, 0.0, -0.74, 0.42, -0.4, 0.82, -0.02, 1.0, 0.26, 1.0, 0.5, 0.8, 0.74, 0.42, 0.9, 0.0, 0.92, -1.3];
const GROM_HOLE = [-0.6, -0.42, -0.62, 0.06, -0.42, 0.52, 0.42, 0.52, 0.62, 0.06, 0.6, -0.42];
const GROM_FACE = [-0.54, -0.34, -0.5, 0.16, -0.36, 0.44, 0.36, 0.44, 0.5, 0.16, 0.54, -0.34];

model('e3edf9f6', 'Rath', 'Grom', 'body pit face eye', { pit: 'body', face: 'body', eye: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.12, 0, 0.62), 0);
  melt(smax(wedge(x, y, z, 0.8, 0.2, 1.7, 0.42, 0.12), poly(x, v, GROM_HOOD) - 0.06, 0.16), 0.08, 0);
  if (n > -0.4) {
    // The tip, blown over to the right.
    melt(tube(x, v, n, [-0.3, 0.86, 0.18, 0.2, 0.0, 1.04, 0.32, 0.2, 0.3, 1.2, 0.4, 0.16, 0.54, 1.22, 0.42, 0.12, 0.72, 1.1, 0.42, 0.08]), 0.12, 0);
    melt(egg(x + 0.04, v - 0.76, n - 0.42, 0.42, 0.12, 0.14), 0.1, 0);
    const o = poly(x, v, GROM_HOLE) - 0.17;
    melt(hypot(o - 0.05, n - 0.38) - 0.08, 0.08, 0);
    carve(max(o, 0.06 - n), 0.05, 1);
    const f = poly(x, v, GROM_FACE) - 0.13;
    add(smax(f, abs(n - 0.16 + 0.08 * (x * x + v * v)) - 0.2, 0.05), 2);
    if (material() === 2) raise(max(disc(ax - 0.33, v - 0.08, 0.2, 0.15), (v - 0.1 - 0.4 * (ax - 0.33)) * 0.93), 0.06, 3);
  }
  return dist();
}, { step: 0.75 });

// --- Hunger Work Studio: Hoot -----------------------------------------------------------------------
// An owl glaring up from a low key. The forehead is one smooth plate drawn out to a point at both back corners; its
// edge is the brow, a strong V down to the long beak. Flat round eyes below it, broad toes over the front edge.

const hootToes = [0.24, 0.48, 0.72];

model('414f3267', 'Hunger Work Studio', 'Hoot', 'body eye pupil claw', { pupil: 'body', claw: 'body' }, (x, y, z) => {
  const ax = abs(x), h = z - 0.92 - 0.12 * y;
  begin();
  // The face is a plate on a rougher block.
  add(smax(cap(x, y, z, 0.88, 0.1, 0, 1.12), h + 0.09, 0.12), 0);
  if (dist() < 0.05 && z < 0.72) swell(0.03 * noise((abs(x) > abs(y) ? y : x) * 9, z * 2.5, 1, 5) - 0.01);
  if (y < -0.5) melt(limb(ax, y, z, 0, -0.9, 0.3, 0.8, -0.9, 0.3, 0.1), 0.05, 0);
  melt(egg(ax - 0.9, y + 0.42, z - 0.4, 0.15, 0.44, 0.36), 0.08, 0);
  if (z > 0.35) {
    add(slab(rect(x, y - 0.13, 0.88 - 0.05 * smooth(0.5, -0.3, y), 0.71 + 0.018 * cos(x * 24), 0.14), h, -0.4, 0, 0.12), 0);
    const u = ax - 0.46, w = y - 0.11, r = hypot(u, w);
    melt(hypot(r - 0.33, h + 0.01) - 0.045, 0.05, 0);
    carve(max(r - 0.29, -0.09 - h), 0.03, 0);
    add(egg(u, w, h + 0.1, 0.3, 0.3, 0.1), 1);
    add(smax(hypot(u + 0.05, w - 0.09) - 0.14, h - 0.045, 0.05), 2);
    if (dist() < 0.05 && material() === 0 && h > -0.1) swell(0.034 * noise(r * 3.5, atan2(w, u) * 7, 1, 3) * smooth(0.36, 0.44, r) * smooth(0.14, 0.26, ax) - 0.01);
    // Forehead and brow in one: highest along the middle, thin and turned up at the ear points.
    const edge = 0.1 + 0.36 * hypot(x, 0.12) + 0.42 * x * x, tip = smooth(0.6, 1.0, ax);
    const crown = smax(smax((edge - y) * 0.75, h - 0.17 + 0.07 * smooth(0.05, 0.6, ax) - 0.13 * tip * tip, 0.06), smax(y - 0.91 + 0.06 * smooth(0.2, 0.6, ax) - 0.15 * tip * tip, ax - 0.99, 0.04), 0.1);
    melt(smax(crown, -0.4 - h + 0.3 * tip, 0.04), 0.05, 0);
    // The beak stands clear between two grooves.
    carve(tube(ax, y, h, [0.17, 0.06, 0.06, 0.03, 0.2, -0.12, 0.04, 0.045, 0.13, -0.44, 0.02, 0.035]), 0.03, 0);
    add(tube(x, y, h, [0, 0.24, 0.08, 0.1, 0, 0.02, 0.16, 0.165, 0, -0.26, 0.18, 0.135, 0, -0.56, 0.04, 0.045]), 0);
    // Three toes a side, hooked over the edge.
    for (const t of hootToes) add(egg(ax - t, y + 0.84, z - 0.56, 0.125, 0.17, 0.17), 3);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#a81c38' } });

// --- EzKeys: Dragon Eye -----------------------------------------------------------------------------
// One slanted eye in a scaly socket, plumbed in: a strap with three buttons and three hoses above it,
// a cuff at the lower corner of the eye and a double hose round to a buckle.

const DRAGON_BLOCKS = [[-0.76, 0.24, 0.7], [-0.41, 0.5, 0.52], [0.0, 0.67, 0.34]], DRAGON_CUFFS = [[0.44, -0.44, 0.5], [0.79, -0.13, 1.05]];
const DRAGON_HOSES = [
  [-0.76, 0.42, 0.42, 0.085, -0.84, 0.66, 0.36, 0.09, -0.78, 0.98, 0.0, 0.08],
  [-0.42, 0.62, 0.46, 0.085, -0.5, 0.82, 0.3, 0.09, -0.46, 1.02, -0.08, 0.08],
  [-0.04, 0.78, 0.4, 0.085, -0.14, 0.92, 0.2, 0.09, -0.16, 1.06, -0.12, 0.08],
];
const DRAGON_PIPES = [[0.6, -0.5, 0.42, 0.08, 0.7, -0.68, 0.42, 0.08, 0.56, -0.8, 0.4, 0.08, -0.4, -0.82, 0.4, 0.075], [0.9, -0.24, 0.24, 0.075, 0.93, -0.72, 0.28, 0.08, 0.76, -0.97, 0.3, 0.08, -0.4, -1.0, 0.3, 0.075]];

model('a5acf796', 'EzKeys', 'Dragon Eye', 'body eye pupil strap button hose cuff plate fin pipe buckle lash streak', { strap: 'body', button: 'strap', hose: 'strap', cuff: 'strap', plate: 'button', fin: 'strap', pipe: 'hose', buckle: 'strap', pupil: 'eye', streak: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.16, 0.3, 0.14), 0);
  const p = x * 0.93 + v * 0.367, q = v * 0.93 - x * 0.367;
  if (n > -0.4) {
    const e = disc(p, q + 0.02, 0.68, 0.46), a = atan2(q, p * 0.75);
    if (n > 0) {
      // Socket and lids.
      melt(hypot(e - 0.08, n - 0.33) - 0.12, 0.08, 0);
      carve(max(e, 0.1 - n), 0.04, 11);
      add(egg(p, q + 0.02, n - 0.2, 0.68, 0.46, 0.27), 1);
      if (material() === 1) {
        // Iris: streaks round a slit.
        if (noise(a * 5, hypot(p, q * 1.4) * 2.2, 1, 6) > 0.52) paint(-1, 12);
        paint(-0.03 - e, 11);
        paint(max(abs(p + 0.03) - 0.085 * clamp(1 - (q / 0.44) ** 2) ** 0.8 - 0.012, abs(q) - 0.4), 2);
      }
    }
    // Overlapping scales, fanned out from the eye.
    if (dist() < 0.06 && material() === 0) swell(0.06 * scales(a, -e, 0.36, 0.2) - 0.035);
    for (const h of DRAGON_HOSES) if (v > 0.2) { const d = tube(x, v, n, h); if (d < 0.1) add(d - 0.018 * sin(v * 44), 5); }
    if (n > 0) {
      for (const [cx, cv, t] of DRAGON_BLOCKS) {
        const c = cos(t), s = sin(t), u = (x - cx) * c + (v - cv) * s, w = (v - cv) * c - (x - cx) * s;
        if (u * u + w * w > 0.25) continue;
        add(box(u, w, n - 0.44, 0.21, 0.19, 0.13, 0.05), 3);
        add(box(u, w, n - 0.56, 0.11, 0.125, 0.07, 0.03), 4);
      }
      for (const [cx, cv, t] of DRAGON_CUFFS) {
        const c = cos(t), s = sin(t), u = (x - cx) * c + (v - cv) * s, w = (v - cv) * c - (x - cx) * s;
        if (u * u + w * w > 0.25) continue;
        add(box(u, w, n - 0.4, 0.24, 0.14, 0.13, 0.05), 6);
        add(box(u, w, n - 0.45, 0.145, 0.165, 0.13, 0.05), 7);
      }
    }
    if (v < -0.1) {
      for (const h of DRAGON_PIPES) { const d = tube(x, v, n, h); if (d < 0.1) add(d - 0.016 * sin((abs(v + 0.9) < 0.14 && x < 0.62 ? x : v) * 44), 9); }
      add(box(x + 0.28, v + 0.9, n - 0.4, 0.12, 0.17, 0.12, 0.04), 10);
      carve(box(x + 0.28, v + 0.9, n - 0.53, 0.06, 0.08, 0.05, 0.02), 0.02, 11);
    }
    // Fins like shells on two corners.
    const f = egg(x + 0.82, v + 0.68, n - 0.26, 0.24, 0.32, 0.2);
    if (f < 0.1) add(f - 0.025 * sin(atan2(v + 1.1, x + 0.45) * 22), 8);
    const g = egg(x - 0.95, v - 0.56, n - 0.05, 0.15, 0.36, 0.34);
    if (g < 0.1) add(g - 0.025 * sin(atan2(v - 0.05, x - 0.6) * 20), 8);
  }
  return dist();
}, { step: 0.6, defaults: { lash: '#1d1a1c' } });

// --- Lividity: Astird -------------------------------------------------------------------------------
// A one-eyed beaver: a soft block of a head with short combed fur, a heavy lid over the big ball of an eye, puffed cheeks,
// buck teeth right down at the front edge, curled ears and two little horns between them.

const astirdNose = [-1, 0.14, 0.12, 0.13, 0.24, 0.04, 0.28, -0.07, 0.21, -0.12, 0.13, -0.09, 0.07, -0.19, -1, -0.19];

model('2682e46e', 'Lividity', 'Astird', 'body ear horn eye nose tooth dot', { ear: 'body', horn: 'ear', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.36, 1.22, 0.3, 0.3), 0);
  if (n > -0.5) {
    // Ears: thick folded rims with a hollow.
    if (v > 0.1) {
      const e = min(hypot(ax - 0.77, (v - 0.76) * 0.95) - 0.32, limb(ax, v, 0, 0.93, 0.7, 0, 0.95, 0.3, 0, 0.13, 0.09));
      melt(smax(e, abs(n + 0.02) - 0.16, 0.1), 0.03, 1);
      carve(egg(ax - 0.71, v - 0.72, n - 0.18, 0.19, 0.23, 0.17), 0.05, 1);
      add(limb(ax, v, n, 0.2, 0.92, 0.06, 0.22, 1.05, 0.12, 0.13, 0.1), 2);
    }
    // Puffed cheeks that reach down to the front edge.
    if (n > -0.3) melt(egg(ax - 0.3, v + 0.28, n - 0.16, 0.56, 0.5, 0.4), 0.16, 0);
    if (n > 0) {
      melt(egg(x, v + 0.05, n - 0.3, 0.42, 0.34, 0.28), 0.14, 0);
      carve(limb(x, v, n, 0, -0.26, 0.62, 0, -0.62, 0.6, 0.03), 0.06, 0);
    }
    if (dist() < 0.05 && material() === 0) {
      // Fur in short strokes that run out from the nose.
      const r = hypot(x, v), a = atan2(x, v), f = noise(r * 6.5, a * 11, 2, 4);
      swell(-0.028 * smooth(0.5, 0.62, f) * smooth(0.3, 0.44, r) * smooth(0.0, 0.12, z));
    }
    if (n > 0) {
      // A smooth lid hoods the eye.
      melt(egg(x, v - 0.6, n - 0.26, 0.46, 0.38, 0.34), 0.05, 0);
      melt(tube(ax, v, n, [0, 0.83, 0.48, 0.1, 0.25, 0.75, 0.46, 0.1, 0.4, 0.54, 0.38, 0.09, 0.42, 0.38, 0.36, 0.05]), 0.05, 0);
      carve(max(disc(x, v - 0.49, 0.29, 0.27), 0.3 - n), 0.04, 0);
      add(ball(x, v - 0.48, n - 0.44, 0.26), 3);
      add(smax(poly(ax * 0.96, (v - 0.04) * 0.76, astirdNose), abs(n - 0.58) - 0.15 + 0.5 * ax * ax, 0.07), 4);
      for (const [a, b] of [[0.42, -0.2], [0.6, -0.26], [0.46, -0.37]]) carve(egg(ax - a, v - b, n - 0.62, 0.042, 0.042, 0.2), 0.01, 6);
      add(box(ax - 0.135, v + 0.8, n - 0.43, 0.125, 0.15, 0.14, 0.05), 5);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1d1c20', tooth: '#efe8da', dot: '#1d1a1c' } });

// --- KeyKollectiv: Key-Wala/Kill-Wala ---------------------------------------------------------------
// A gummy koala on its back: a great smooth head half as long as the key, long nose, fat round arms and legs, lying on a low
// slab of the same resin.

model('7c91b963', 'KeyKollectiv', 'Key-Wala/Kill-Wala', 'body head ear nose arm leg belly', { head: 'body', ear: 'head', nose: 'head', arm: 'head', leg: 'arm', belly: 'head' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.9, 0.2, 0, 0.56), 0);
  if (z > 0.15) {
    // The belly lies lower than the limbs, with a seam down it and a fold to each side.
    add(box(x, y + 0.4, z - 0.56, 0.58, 0.52, 0.26, 0.2), 6);
    if (dist() < 0.06 && material() === 6) { carve(tube(ax, y, z, [0.12, -0.1, 0.86, 0.03, 0.13, -0.36, 0.86, 0.03, 0.1, -0.84, 0.84, 0.03]), 0.04, 6); carve(limb(ax, y, z, 0.13, -0.36, 0.86, 0.36, -0.3, 0.86, 0.028), 0.04, 6); }
    // Ears with a hollow.
    add(smax(hypot(ax - 0.82, y - 0.83) - 0.28, abs(z - 0.84) - 0.17, 0.16), 2);
    if (material() === 2) carve(egg(ax - 0.85, y - 0.87, z - 1.08, 0.19, 0.19, 0.17), 0.03, 2);
    // Head: a soft bun, fullest in the middle.
    add(smin(box(x, y - 0.41, z - 0.74, 0.78, 0.53, 0.4, 0.38), egg(x, y - 0.4, z - 0.8, 0.72, 0.52, 0.46), 0.12), 1);
    add(egg(ax - 0.69, y + 0.19, z - 0.74, 0.35, 0.33, 0.4), 4);
    add(egg(ax - 0.62, y + 0.75, z - 0.62, 0.38, 0.33, 0.48), 5);
    if (z > 0.8) {
      // Eyes are shallow tall buttons, the nose a long pad.
      const e = disc(ax - 0.36, y - 0.42, 0.12, 0.18);
      if (material() === 1) carve(max(abs(e) - 0.014, 1.0 - z), 0.035, 1);
      add(egg(x, y - 0.32, z - 1.16, 0.18, 0.27, 0.15), 3);
    }
  }
  return dist();
}, { step: 0.7 });

// --- MFC: Coqui v2 ----------------------------------------------------------------------------------
// A tree frog up to its belly in the top of a tall sharp-edged key, eyes set wide under two raised brows.

model('9a643ca', 'MFC', 'Coqui v2', 'body top frog belly eye pupil', { top: 'body', belly: 'frog', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.72, 0.03, 0, 1.0), 0);
  if (z > 0.85) {
    paint(0.93 - z, 1);
    // One ripple where the frog breaks the surface.
    const r = disc(x, y + 0.06, 0.55, 0.62);
    melt(max(hypot(r - 0.05, z - 0.985) - 0.045, abs(y) - 0.75), 0.05, 1);
    melt(egg(x, y - 0.12, z - 1.06, 0.46, 0.56, 0.36), 0.03, 2);
    melt(limb(ax, y, z, 0.42, -0.04, 1.06, 0.56, -0.28, 1.05, 0.12, 0.1), 0.05, 2);
    // Head: a broad blunt wedge, mouth from side to side.
    melt(egg(x, y + 0.26, z - 1.32, 0.5, 0.42, 0.25), 0.1, 2);
    melt(limb(ax, y, z, 0.1, -0.5, 1.4, 0.24, -0.16, 1.55, 0.1, 0.12), 0.08, 2);
    add(egg(x, y + 0.29, z - 1.1, 0.46, 0.4, 0.2), 3);
    // Eyes bulge from the sides.
    melt(ball(ax - 0.36, y + 0.22, z - 1.42, 0.2), 0.05, 2);
    add(ball(ax - 0.42, y + 0.32, z - 1.48, 0.15), 4);
    paint(ball(ax - 0.47, y + 0.43, z - 1.6, 0.11), 5);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#1d1c20' } });

// --- Ritual Master: Caffeinated Watcher -------------------------------------------------------------
// The Watcher wide awake: the same smooth pillow with two soft dents, but the eyes are whole round balls
// that stand right out of them.

model('bb154a47', 'Ritual Master', 'Caffeinated Watcher', 'body eye foot', { foot: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.93, 0.26, 1.12, 0.38, 0.26), hypot(x * 0.68, y * 0.68, z * 0.58) - 1.0, 0.2), 0);
  paint(z - 0.3 - 0.04 * sin(x * 3) - 0.04 * sin(y * 4 + 1), 2);
  if (n > 0) {
    // The dent is deepest at the eye and runs out gently below it, too flat to catch the light.
    const w = v - 0.33, u = ax - 0.44 - 0.12 * w;
    swell(-0.07 * smooth(1, 0, hypot(u / (u > 0 ? 0.62 : 0.42), w / (w > 0 ? 0.36 : 0.85))));
    add(ball(ax - 0.44, v - 0.33, n - 0.38, 0.25), 1);
  }
  return dist();
}, { step: 0.8, defaults: { eye: '#f1efec' } });

// --- Simulacra Caps: Kheyno -------------------------------------------------------------------------
// A rhino's head and shoulders growing out of the key: two horns, trumpet ears, rolls of neck down both sides.

const KHEYNO_ROLLS = [
  [0.6, 0.62, 0.9, 0.09, 0.72, 0.1, 0.86, 0.11, 0.7, -0.42, 0.7, 0.11, 0.5, -0.84, 0.44, 0.07],
  [0.76, 0.68, 0.7, 0.09, 0.88, 0.05, 0.62, 0.11, 0.85, -0.52, 0.46, 0.11, 0.68, -0.92, 0.24, 0.06],
  [0.88, 0.74, 0.42, 0.08, 1.0, 0.0, 0.34, 0.1, 0.97, -0.6, 0.22, 0.09, 0.84, -0.96, 0.08, 0.05],
];

model('71bfec5f', 'Simulacra Caps', 'Kheyno', 'body head horn ear eye hollow', { head: 'body', horn: 'head', ear: 'head', hollow: 'head' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.6, 0.12, 0, 0.9), 0);
  if (dist() < 0.3 && ax > 0.3) for (const k of KHEYNO_ROLLS) melt(tube(ax, y, z, k), 0.03, 0);
  if (z > 0.3) {
    // Skull, cheeks and the long square muzzle.
    melt(egg(x, y - 0.16, z - 0.88, 0.66, 0.66, 0.42), 0.1, 1);
    melt(limb(x, y, z, 0, -0.05, 0.96, 0, -0.62, 0.86, 0.46, 0.36), 0.1, 1);
    melt(egg(ax - 0.27, y + 0.74, z - 0.86, 0.28, 0.31, 0.25), 0.06, 1);
    melt(egg(x, y + 0.72, z - 0.54, 0.38, 0.32, 0.13), 0.04, 1);
    // Brows over small sharp eyes, a crease under each.
    melt(limb(ax, y, z, 0.28, -0.34, 1.16, 0.52, 0.02, 1.16, 0.08, 0.1), 0.06, 1);
    carve(egg(ax - 0.52, y + 0.24, z - 1.04, 0.13, 0.13, 0.08), 0.03, 5);
    add(egg(ax - 0.47, y + 0.21, z - 1.02, 0.1, 0.11, 0.075), 4);
    carve(tube(ax, y, z, [0.42, -0.5, 1.04, 0.025, 0.6, -0.34, 0.92, 0.03, 0.68, -0.04, 0.96, 0.02]), 0.04, 1);
    // Nostrils and the long mouth.
    carve(egg(ax - 0.38, y + 0.92, z - 0.98, 0.085, 0.085, 0.09), 0.03, 5);
    carve(tube(ax, y, z, [0, -1.06, 0.66, 0.035, 0.3, -1.0, 0.66, 0.04, 0.5, -0.7, 0.72, 0.04, 0.58, -0.46, 0.66, 0.02]), 0.03, 5);
    // Horns, both curling back.
    carve(min(hypot(hypot(x, y + 0.68) - 0.29, z - 1.16) - 0.045, hypot(hypot(x, y + 0.18) - 0.25, z - 1.22) - 0.04), 0.03, 1);
    add(tube(x, y, z, [0, -0.68, 1.14, 0.27, 0, -0.74, 1.42, 0.2, 0, -0.64, 1.74, 0.13, 0, -0.42, 2.08, 0.025]), 2);
    add(tube(x, y, z, [0, -0.18, 1.18, 0.22, 0, -0.16, 1.44, 0.15, 0, 0.0, 1.74, 0.03]), 2);
    // Ears stand on the back corners, open to the front.
    add(tube(ax, y, z, [0.52, 0.62, 0.98, 0.13, 0.64, 0.68, 1.2, 0.19, 0.74, 0.76, 1.46, 0.09]), 3);
    carve(egg(ax - 0.68, y - 0.54, z - 1.28, 0.1, 0.12, 0.18), 0.03, 5);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#e8b020' } });

// --- Wheat Keys: Slug Menace ------------------------------------------------------------------------
// A slug draped over the key like a wet cloth: two short fat stalks drawn out of its top corners, four beads for eyes,
// a waist, and a wavy hem that flares out over a ribbed foot.

model('fa4448b9', 'Wheat Keys', 'Slug Menace', 'body ear eye foot', { ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const f = box(x, y + 0.36, z - 0.22, 0.74, 0.5, 0.22, 0.1);
  add(f, 3);
  if (f < 0.05) swell(0.03 * sin((y < -0.7 ? x : y) * 40 + 5 * noise(x * 3, y * 3, z * 4, 2)));
  // The body narrows at the waist and flares out at the hem, lowest on the corners.
  const t = clamp(z / 1.1), front = smooth(-0.5, -0.8, y), w = 0.73 + (0.17 + 0.21 * smooth(0.1, -0.8, y)) * (1 - t) ** 2;
  const hem = 0.05 + front * (0.44 - 0.14 * clamp(1 - (ax / 0.42) ** 2) - 0.4 * smooth(0.62, 0.98, ax));
  const side = rect(x, y + 0.03 + 0.05 * front * (1 - t), w, w + 0.06, 0.34);
  const face = n - 0.28 - 0.3 * smooth(0.25, -0.75, v) + 0.16 * x * x - 0.06 * front * cos(x * 9) - 0.1 * front * smooth(0.22, 0.0, z - hem);
  melt(smax(smax(smax(side, face, 0.24) * 0.85, z - 1.12, 0.24), hem - z, 0.1), 0.01, 0);
  if (v > -0.3) {
    melt(tube(ax, v, n, [0.52, 0.42, 0.04, 0.26, 0.68, 0.68, 0.12, 0.23, 0.83, 0.88, 0.2, 0.175]), 0.26, 0);
    paint(max(hypot(ax - 0.9, (v - 0.94) * 1.1) - 0.4, 0.42 - ax), 1);
    if (n > 0) { add(ball(ax - 0.31, v - 0.4, n - 0.31, 0.075), 2); add(ball(ax - 0.47, v - 0.29, n - 0.32, 0.07), 2); }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#1d1c20' } });

// --- Zorbcaps: Orxplorer v2 -------------------------------------------------------------------------
// The explorer again with an even bigger jaw: more than half of a soft square key is chin. The rest of the face is let
// into the back of the top: a strap slung across the brow, one open eye, the other behind a big round eyeglass.

const orxplorerTwoPores = [[-0.56, -0.14], [-0.46, -0.1], [-0.46, -0.22], [-0.56, -0.27], [0.42, -0.4], [0.52, -0.36], [0.44, -0.52], [0.54, -0.48]];
const orxplorerTwoC = cos(0.3), orxplorerTwoS = sin(0.3);

model('550d892', 'Zorbcaps', 'Orxplorer v2', 'body strap rim lens eye tooth', { strap: 'body', rim: 'strap', eye: 'lens', lens: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * orxplorerTwoC + Z * orxplorerTwoS, n = Z * orxplorerTwoC - y * orxplorerTwoS, w = 1 - 0.21 * z;
  begin();
  add(smax(cap(x, y, z, 0.72, 0.28, 0, 1.34), n - 0.4, 0.24), 0);
  // Ears folded flat against the sides.
  if (ax > 0.6) {
    const e = egg((y - 0.34) * 0.96 + (z - 0.72) * 0.28, 0, (z - 0.72) * 0.96 - (y - 0.34) * 0.28, 0.33, 1, 0.24);
    melt(egg(ax - 0.87, (y - 0.34) * 0.96 + (z - 0.7) * 0.28, (z - 0.7) * 0.96 - (y - 0.34) * 0.28, 0.14, 0.31, 0.25), 0.05, 0);
    carve(max(e + 0.13, 0.95 - ax), 0.05, 0);
  }
  // The chin swells towards the front.
  if (n > -0.3) melt(egg(x, v + 0.45, n - 0.14, 0.72, 0.46, 0.38), 0.2, 0);
  if (n > 0.1) {
    // The face lies lower than chin and brow, whose edges are uneven.
    carve(smax(max(ax - 0.74, v - 0.56), max(0.01 + 0.03 * sin(x * 6) - v, 0.28 - n), 0.08), 0.04, 0);
    // Forehead creased from the nose up.
    if (v > 0.5 && dist() < 0.06) carve(line(ax, v, 0.04, 0.6, 0.16, 0.82, 0.012), 0.06, 0);
    // Cheeks, a flat snout with two holes.
    melt(limb(ax, v, n, 0.5, 0.12, 0.26, 0.72, 0.24, 0.22, 0.1, 0.1), 0.1, 0);
    melt(limb(x, v, n, -0.04, 0.44, 0.32, -0.03, 0.22, 0.4, 0.05, 0.1), 0.03, 0);
    carve(egg(abs(x + 0.03) - 0.055, v - 0.12, n - 0.44, 0.04, 0.05, 0.1), 0.02, 0);
    // The open eye between two lids.
    carve(egg(x + 0.36, v - 0.31, n - 0.42, 0.2, 0.14, 0.16), 0.04, 0);
    add(ball(x + 0.36, v - 0.31, n - 0.32, 0.12), 4);
    melt(tube(x, v, n, [-0.15, 0.3, 0.38, 0.035, -0.36, 0.46, 0.4, 0.05, -0.6, 0.3, 0.34, 0.035]), 0.03, 0);
    // Strap, from the left temple down to the glass and up again.
    add(smax(min(line(x, v, -0.95, 0.7, -0.5, 0.64, 0.1), line(x, v, -0.5, 0.64, 0.3, 0.42, 0.1), line(x, v, 0.36, 0.42, 0.95, 0.76, 0.085)), smax(abs(n - 0.36) - 0.1, ax - w - 0.03, 0.06), 0.05), 1);
    for (const [a, b] of orxplorerTwoPores) if (dist() < 0.05) carve(max(disc(x - a, v - b, 0.027), 0.2 - n), 0.015, 0);
    add(min(box(x + 0.32, v - 0.05, n - 0.4, 0.115, 0.08, 0.08, 0.04), box(x - 0.24, v - 0.05, n - 0.4, 0.115, 0.08, 0.08, 0.04)), 5);
    // The eyeglass.
    const g = hypot(x - 0.36, v - 0.36);
    add(smax(g - 0.27, abs(n - 0.4) - 0.16, 0.06), 2);
    carve(max(g - 0.165, 0.42 - n), 0.03, 2);
    add(egg(x - 0.36, v - 0.36, n - 0.42, 0.15, 0.15, 0.1), 3);
  }
  return dist();
}, { step: 0.65, defaults: { eye: '#17151a' } });

// --- KUG: Monarch v2 --------------------------------------------------------------------------------
// A tall plain key with a three-pointed crown lying on top and a wrinkled eyeball rolling out from under it.

const monarchCrown = [-1, -0.1, 0.33, -0.1, 0.38, 0.22, 0.5, 0.66, 0.31, 0.7, 0.28, 0.46, 0.15, 0.46, 0.14, 0.72, -1, 0.72];

model('2d472d00', 'KUG', 'Monarch v2', 'body crown lid eye', { crown: 'body', lid: 'crown', eye: 'lid' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.68, 0.1, 0.03, 1.08), 0);
  if (z > 0.85) {
    add(slab(poly(ax, y, monarchCrown), z, 0.9, 1.3 + 0.08 * y, 0.05), 1);
    const Y = y + 0.28, Z = z - 1.18, r = hypot(x, Y, Z);
    carve(r - 0.43, 0.03);
    if (r < 0.6) {
      // A slit between folds that all run together at its corners.
      const w = Y * 0.62 + Z * 0.78, u = x * 0.9 + w * 0.44, q = w * 0.9 - x * 0.44, m = Z * 0.62 - Y * 0.78, e = max(disc(u, q - 0.05, 0.25, 0.14), -m);
      add(r - 0.32, 3);
      const k = (q - 0.05) / max(0.2, sqrt(max(0, 0.42 - u * u * 1.6)));
      add(smax(r - 0.37 - (r < 0.42 ? 0.02 * sin(k * 30 + 3.4 * noise(x * 3.5, y * 3.5, z * 3.5, 3)) : 0), -e, 0.05), 2);
    }
  }
  return dist();
}, { step: 0.6 });

// --- Nightcaps: Half-Shell v2 ----------------------------------------------------------------------
// A gnarled turtle shell grown over a square key: long scutes down the middle, shorter ones on the flanks, a rolled rim.

const halfShellMid = [[-0.67, 0.4, 0.115], [-0.27, 0.34, 0.14], [0.2, 0.38, 0.155], [0.66, 0.3, 0.12]];
const halfShellSide = [[0.68, -0.5, 0.6, 0.22, 0.105], [0.7, -0.04, 0.2, 0.25, 0.12], [0.67, 0.42, -0.25, 0.23, 0.105]];
const halfShellRim = [[0, -0.95, 0.34, 0.68], [0.6, -0.93, 0.26, 0.56], [0.95, -0.66, 0.24, 0.6], [0.99, -0.2, 0.2, 0.55], [0.99, 0.22, 0.2, 0.6], [0.93, 0.66, 0.24, 0.55]];
const halfShellTop = (x, y) => 0.54 + 0.76 * sqrt(max(0, 1 - (abs(x) / 1.04) ** 2.2 - (abs(y - 0.1) / 1.08) ** 2.3));

model('2a371de2', 'Nightcaps', 'Half-Shell v2', 'body scute side rim', { scute: 'body', side: 'body', rim: 'side' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.9, 0.12, 0, 0.72), 0);
  if (z < 0.25) return dist();
  // The dome.
  melt(smax((z - halfShellTop(x, y)) * 0.6, max(ax, abs(y - 0.05)) - 0.92, 0.12), 0.05, 0);
  if (dist() > 0.3) return dist() - 0.1;
  // The rolled rim is a chain of plates.
  for (const [a, b, w, c] of halfShellRim) {
    const s = abs(b) > ax || a < 0.6 ? 1 : 0;
    const d = s ? hypot(max(abs((a ? ax : x) - a) - w + 0.1, 0), y - b, (z - c) * 0.9) : hypot(max(abs(y - b) - w + 0.1, 0), ax - a + 0.04, (z - c) * 0.9);
    melt(d - 0.12, 0.05, 3);
  }
  // Scutes: long pills, each sunk in its own raised collar.
  for (const [b, w, h] of halfShellMid) {
    const t = halfShellTop(0, b), a = b * 0.6, q = y - b, k = z - t, u = q * cos(a) - k * sin(a), n = k * cos(a) + q * sin(a), e = max(ax - w + h, 0);
    melt(hypot(e, u, n + 0.03) - h - 0.065, 0.06, 0);
    carve(hypot(e, u, n - 0.16) - h - 0.035, 0.03, 0);
    add(hypot(e, u, n * 0.95) - h, 1);
  }
  for (const [a, b, t, w, h] of halfShellSide) {
    const k = z - halfShellTop(a, b), p = ax - a, q = y - b, r = p * cos(t) - q * sin(t), u = p * sin(t) + q * cos(t), l = r * 0.84 - k * 0.55, n = k * 0.84 + r * 0.55, e = max(abs(l) - w + h, 0);
    melt(hypot(e, u, n + 0.03) - h - 0.055, 0.06, 0);
    carve(hypot(e, u, n - 0.14) - h - 0.03, 0.03, 0);
    add(hypot(e, u, n) - h, 2);
  }
  return dist();
}, { step: 0.55 });

// --- Pixart Valley: Nyanko -------------------------------------------------------------------------
// A cat drawn in raised pixels on a square block: outline with two ears, a tuft over one eye, two paws over the edge.

const nyankoGrid = [
  'LL...........RR',
  'LLLL.......RRRR',
  'L..LLL...RRR..R',
  'LHHHHLLRRR....R',
  'lHHHHHH.......R',
  'lHHHH.........r',
  'lHHEs.....Es..r',
  'l..EE..N..EE..r',
  'l.............r',
  'l..M...M...M..r',
  'll.MM.MMM.MM.rr',
  '.l..MMM.MMM..r.',
  'PPPP.......PPPP',
  'P..P.......P..P',
  'P..P.BBBBB.P..P',
  'PPPP.......PPPP',
];
const nyankoKey = { L: 1, R: 2, l: 3, r: 4, H: 5, E: 6, s: 7, N: 8, M: 9, P: 10, B: 11 };
const nyankoMap = nyankoGrid.map((r) => [...r].map((c) => nyankoKey[c] ?? 0));
const nyankoTop = (y) => 1.02 + 0.16 * y;

model('87970fb6', 'Pixart Valley', 'Nyanko', 'body earL earR sideL sideR hair eye shine nose mouth paw bar', { earR: 'earL', sideL: 'earL', sideR: 'sideL', shine: 'body' }, (x, y, z) => {
  begin();
  // A stepped foot under a square block.
  add(box(x, y, z - 0.1, 1.02, 1.02, 0.12, 0.09), 0);
  add(box(x, y, z - 0.2, 0.93, 0.93, 0.16, 0.07), 0);
  const top = (z - nyankoTop(y)) * 0.985;
  add(smax(max(abs(x), abs(y)) - 0.86, max(top, -z), 0.04), 0);
  if (dist() > 0.3) return dist() - 0.13;
  if (top > -0.12) {
    const k = 0.1147, i0 = round((x + 0.86) / k - 0.5), j0 = round((0.9 - y) / k - 0.5);
    for (let j = j0 - 1; j < j0 + 2; j++) for (let i = i0 - 1; i < i0 + 2; i++) {
      const m = nyankoMap[j]?.[i];
      if (!m) continue;
      const h = m === 10 ? 0.12 : m === 6 || m === 7 || m === 8 ? 0.1 : 0.075;
      add(box(x + 0.86 - (i + 0.5) * k, y - 0.9 + (j + 0.5) * k, top + 0.05, k / 2 + 0.002, k / 2 + 0.002, h + 0.05, 0.012), m);
    }
  }
  // Flanks: three bars, a fin behind them and a block in front. Pads and a block on the front.
  const s = abs(x) - 0.86;
  if (s > -0.05) {
    for (const b of [-0.28, -0.04, 0.2]) add(box(s, y - b, z - 0.6, 0.05, 0.075, 0.2, 0.012), 10);
    add(smax(poly(y, z, [0.38, 0.95, 0.76, 1.02, 0.76, 0.6]), s - 0.05, 0.02), 9);
    add(box(s, y + 0.6, z - 0.5, 0.05, 0.12, 0.12, 0.012), 11);
  }
  if (y < -0.8) {
    add(box(x, y + 0.86, z - 0.55, 0.2, 0.05, 0.13, 0.012), 11);
    add(box(abs(x) - 0.58, y + 0.86, z - 0.58, 0.13, 0.05, 0.09, 0.012), 9);
  }
  return dist();
}, { step: 0.7 });

// --- CozCaps: Lil Boss --------------------------------------------------------------------------------
// A teddy who has been in a fight: one good eye, a holed patch strapped over the other, a cigar in the grin.

const lilBossStrap = [-0.13, 0.92, 0.84, 0.1, -0.06, 0.72, 0.98, 0.11, 0.1, 0.5, 1.08, 0.08, 0.24, 0.4, 1.08, 0.05];
const lilBossTail = [0.72, 0.04, 1.02, 0.08, 0.9, -0.1, 0.92, 0.1, 0.98, -0.3, 0.74, 0.05];

model('87d21aca', 'CozCaps', 'Lil Boss', 'body eye nose patch pill mouth tooth fur ear', { patch: 'body', pill: 'body', tooth: 'body', fur: 'body', ear: 'body', nose: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.92, 0.2, 0, 0.84), 0);
  if (z < 0.3) return dist();
  if (dist() > 0.5) return dist() - 0.3;
  // The face swells out of the key, chin first; a paw is tucked under each cheek.
  melt(egg(x, y - 0.04, z - 0.62, 0.94, 0.94, 0.4), 0.12, 0);
  melt(egg(x + 0.02, y + 0.46, z - 0.72, 0.72, 0.5, 0.32), 0.08, 0);
  melt(egg(ax - 0.8, y + 0.8, z - 0.56, 0.2, 0.2, 0.2), 0.03, 0);
  // Ears on the back corners, the right one ragged.
  const er = hypot(ax - 0.72, y - 0.74), e = x > 0 ? 8 : 0;
  melt(smax(er - 0.31 - (x > 0 ? 0.014 * cos(atan2(y - 0.74, x - 0.72) * 18) : 0), abs(z - 0.84) - 0.16, 0.1), 0.04, e);
  carve(egg(ax - 0.71, y - 0.73, z - 1.05, 0.21, 0.21, 0.17), 0.04, e);
  // Fur on the forehead.
  if (dist() < 0.05 && y > 0.3) swell(0.014 * sin(atan2(y + 0.2, x) * 36 + 5 * noise(x * 5, y * 5, 1, 3)) * smooth(0.3, 0.5, y));
  // The good eye under a heavy brow.
  melt(limb(x, y, z, -0.7, 0.4, 0.88, -0.22, 0.3, 1.02, 0.09), 0.08, 0);
  carve(egg(x + 0.46, y - 0.11, z - 1.08, 0.26, 0.15, 0.13), 0.04, 0);
  paint(disc(x + 0.47, y - 0.15, 0.33, 0.3) + 0.03 * sin(atan2(y - 0.15, x + 0.47) * 13), 7);
  add(egg(x + 0.45, y - 0.11, z - 0.97, 0.17, 0.105, 0.09), 1);
  melt(tube(x, y, z, [-0.7, 0.07, 0.94, 0.03, -0.46, 0.255, 1.02, 0.04, -0.22, 0.11, 1.02, 0.03]), 0.03, 7);
  // Mouth, cigar and nose.
  carve(tube(x, y, z, [-0.2, -0.6, 1.03, 0.085, 0.1, -0.57, 1.05, 0.07, 0.42, -0.55, 0.99, 0.02]), 0.02, 5);
  for (const a of [0.0, 0.11, 0.21]) add(box(x - a, y + 0.585, z - 0.98, 0.046, 0.05 - a * 0.1, 0.05, 0.02), 6);
  add(limb(x, y, z, -0.24, -0.54, 0.9, -0.27, -0.64, 1.11, 0.145), 4);
  carve(egg(x + 0.275, y + 0.66, z - 1.26, 0.09, 0.09, 0.045), 0.01, 4);
  add(egg(x - 0.02, y + 0.14, z - 1.05, 0.23, 0.165, 0.14), 2);
  // Stitches under the patch.
  carve(max(min(line(x, y, 0.42, -0.14, 0.42, -0.36, 0.022), line(x, y, 0.58, -0.16, 0.58, -0.36, 0.022)), 0.86 - z), 0.03, 5);
  // The patch: a tilted oval with a big hole pressed in and three small ones above it, strapped corner to corner.
  add(min(tube(x, y, z, lilBossStrap), tube(x, y, z, lilBossTail)), 3);
  const p = (x - 0.46) * 0.83 + (y - 0.24) * -0.56, q = (x - 0.46) * 0.56 + (y - 0.24) * 0.83, h = z - 0.99 + 0.14 * p;
  add(egg(p, q, h, 0.39, 0.32, 0.15), 3);
  if (material() === 3 && z > 0.9) {
    carve(egg(p - 0.02, q + 0.08, h - 0.2, 0.145, 0.12, 0.12), 0.02, 3);
    carve(min(egg(p + 0.14, q - 0.13, h - 0.18, 0.055, 0.055, 0.09), egg(p, q - 0.19, h - 0.165, 0.055, 0.055, 0.09), egg(p - 0.15, q - 0.13, h - 0.17, 0.055, 0.055, 0.09)), 0.02, 3);
  }
  return dist();
}, { step: 0.65, defaults: { mouth: '#2a1a1e' } });

// --- Frumpzkeys: Ninja Turtle v1 ------------------------------------------------------------------
// A turtle's shell for a key: a long dome that hides all but the corners of a low base, with a bandana tied across it low down.

const ninjaTurtleSeams = [0, 0.4, 0.25, 0.4, 0.25, 0.4, 0.42, 0.2, 0.42, 0.2, 0.25, -0.02, 0.25, -0.02, 0, -0.02, 0.42, 0.2, 0.66, 0.2, 0.25, 0.4, 0.33, 0.64, 0.25, -0.02, 0.3, -0.24, 0.3, -0.24, 0.6, -0.24, 0.3, -0.24, 0.25, -0.46, 0.25, -0.46, 0, -0.46, 0.25, -0.46, 0.36, -0.66];
const ninjaTurtleTop = (r) => 0.6 + 0.56 * sqrt(max(0, 1 - r * r * 0.86));

model('9b0e97a9', 'Frumpzkeys', 'Ninja Turtle v1', 'body shell band', { shell: 'body', band: 'shell' }, (x, y, z) => {
  const ax = abs(x), w = y + 0.02;
  begin();
  add(cap(x, y, z, 0.86, 0.2, 0, 0.74), 0);
  if (z < 0.35) return dist();
  const r = ((ax / 0.88) ** 2.4 + (abs(w) / 1.0) ** 2.4) ** (1 / 2.4);
  // Notched rim, then the seams between the plates.
  const a = atan2(x, w) * 18 / (2 * PI), notch = smooth(0.1, 0.03, abs(a - round(a))) * smooth(0.82, 0.9, r) * smooth(0.52, 0.62, z);
  add(smax((r - 1) * 0.8 + 0.07 * notch, max((z - ninjaTurtleTop(min(r, 1))) * 0.62, 0.5 - z), 0.06), 1);
  if (material() === 1 && dist() < 0.1) {
    let d = abs(r - 0.84) * 0.7 + 0.01;
    if (r < 0.84) for (let i = 0; i < ninjaTurtleSeams.length; i += 4) d = min(d, line(ax * 0.92, w * 0.86, ninjaTurtleSeams[i], ninjaTurtleSeams[i + 1], ninjaTurtleSeams[i + 2], ninjaTurtleSeams[i + 3], 0));
    swell(-0.07 * smooth(0.055, 0.0, d) + 0.02 * smooth(0.04, 0.12, d));
    swell(0.012 * noise(x * 6, y * 6, 1, 4));
  }
  const t = ninjaTurtleTop(min(hypot(ax * 1.02, 0.42), 1)) - 0.02, b = w + 0.42 - 0.07 * x;
  add(smax(smax(abs(b) - 0.12, max(z - t - 0.13, t - 0.24 - z), 0.07), ax - 0.93, 0.08), 2);
  return dist();
}, { step: 0.8 });

// --- alheckz: Goji --------------------------------------------------------------------------------------
// The king of the monsters as a cube: glaring eyes under heavy brows, a short snout, a full row of teeth over a studded jaw.

const gojiBrow = [0.07, 0.3, 0.76, 0.085, 0.2, 0.46, 0.72, 0.1, 0.46, 0.63, 0.6, 0.1, 0.78, 0.66, 0.44, 0.09];
const gojiLip = [0, -0.24, 0.84, 0.1, 0.32, -0.28, 0.76, 0.1, 0.62, -0.22, 0.6, 0.085, 0.88, -0.12, 0.4, 0.07];
const gojiJaw = [0, -0.64, 0.7, 0.08, 0.4, -0.62, 0.64, 0.08, 0.7, -0.54, 0.52, 0.075, 0.92, -0.36, 0.32, 0.06];

model('ec21ae85', 'alheckz', 'Goji', 'body white iris pupil tooth mouth ridge', { ridge: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.16, 1.3, 0.46, 0.14), 0);
  if (dist() > 0.6) return dist() - 0.35;
  // Heavy folds fan out from the brows and break up into scutes over the skull.
  if (v > 0.45 && dist() < 0.15) {
    const w = v + 0.1, a = atan2(ax + 0.06, w) * 7, f = a - round(a), r = hypot(ax, w) * 3.4 + 0.5 * (round(a) & 1), g = r - round(r);
    melt(max(dist() - 0.085 + 0.34 * f * f + 0.26 * g * g * smooth(0.65, 0.9, v), 0.56 - v, ax - 0.9), 0.05, 6);
  }
  const s = every(v - 0.16, 4, 0.25);
  melt(limb(ax, s, n, 0.8, -0.04, 0.02, 1.08, 0.08, -0.04, 0.14, 0.035), 0.06, 6);
  if (n > -0.1) {
    // Muzzle with a swollen, split upper lip.
    melt(egg(x, v + 0.02, n - 0.46, 0.66, 0.36, 0.38), 0.12, 0);
    melt(egg(ax - 0.22, v + 0.08, n - 0.72, 0.25, 0.2, 0.24), 0.04, 0);
    melt(tube(ax, v, n, gojiLip), 0.06, 0);
    // Mouth, then the lower lip and a jaw of rounded studs.
    carve(egg(x, v + 0.46, n - 0.68, 0.88, 0.17, 0.3), 0.04, 5);
    melt(tube(ax, v, n, gojiJaw), 0.04, 0);
    const u = every(x, 8, 0.215);
    melt(egg(u, v + 0.8, n - 0.46 + 0.12 * ax * ax, 0.105, 0.13, 0.13), 0.03, 6);
    for (let i = 0; i < 5; i++) {
      const a = 0.2 * i, t = 0.84 - 0.5 * a * a, l = i === 1 ? 0.23 : 0.17;
      add(limb(ax, v, n, a, -0.29 + 0.1 * a * a, t, a, -0.29 - l + 0.12 * a * a, t + 0.05, 0.1, 0.028), 4);
    }
    // Round staring eyes.
    carve(egg(ax - 0.42, v - 0.36, n - 0.68, 0.28, 0.22, 0.2), 0.05, 0);
    const p = ax - 0.42, q = v - 0.36;
    add(egg(p, q, n - 0.5, 0.27, 0.2, 0.2), 1);
    if (material() === 1) { const r = hypot(ax - 0.4, q); paint(r - 0.15, 2); paint(r - 0.068, 3); }
    melt(tube(ax, v, n, gojiBrow), 0.03, 6);
    melt(limb(ax, v, n, 0.2, 0.16, 0.64, 0.68, 0.18, 0.54, 0.06), 0.05, 0);
    // A blunt snout with two nostrils.
    melt(limb(x, v, n, 0, 0.32, 0.68, 0, 0.14, 0.88, 0.1, 0.13), 0.05, 0);
    melt(egg(ax - 0.11, v - 0.11, n - 0.92, 0.1, 0.12, 0.1), 0.03, 0);
    carve(egg(ax - 0.085, v - 0.1, n - 1.04, 0.05, 0.075, 0.08), 0.02, 5);
  }
  if (dist() < 0.05 && material() === 0) swell(0.03 * (noise(x * 9, v * 9, n * 9, 6) - 0.4));
  return dist();
}, { step: 0.6, defaults: { mouth: '#1c1418', pupil: '#17151a', white: '#f4f0ea', tooth: '#f4f0e4' } });

// --- Fraktal Kaps: Daisy ---------------------------------------------------------------------------
// A shaggy lump of fleece with a smooth oval face let into it: button eyes, a crooked open mouth, two horns, thin ears.

model('40676a5f', 'Fraktal Kaps', 'Daisy', 'body face eye cross nose mouth tooth lip horn ear', { cross: 'body', nose: 'face', lip: 'face', horn: 'eye', ear: 'horn' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, a = atan2(y, x), R = hypot(x, y);
  begin();
  // Fleece: a dome whose hem hangs in uneven locks.
  const hem = 0.96 + 0.09 * cos(a * 9 + 0.6) * smooth(0.6, 0.15, z);
  add(smax(smax(square(x, y) - hem + 0.2 * smooth(0.25, 1.1, z), egg(x, y - 0.06, z - 0.3, 1.12, 1.14, 0.98), 0.12), max(-z, n - 0.5), 0.14), 0);
  if (dist() > 0.5) return dist() - 0.3;
  if (dist() < 0.1) {
    const c = noise(x * 7.5, y * 7.5, z * 7.5, 3) + 0.5 * noise(x * 15, y * 15, z * 15, 5);
    swell(0.13 * (c - 0.62));
  }
  if (n > -0.3) {
    // Horns and ears.
    add(limb(ax, v, n, 0.44, 0.76, 0.42, 0.55, 1.04, 0.5, 0.16, 0.05), 8);
    const q = v - 0.2, p = ax - 0.74;
    add(smax(hypot(hypot(p, q * 0.72) - 0.2, n - 0.5 + 0.4 * p) - 0.052, -p - 0.02, 0.04), 9);
    // The face.
    add(egg(x, v - 0.06, n - 0.46, 0.6, 0.72, 0.36), 1);
    if (material() === 1 || dist() < 0.3) {
      melt(egg(ax - 0.26, v - 0.0, n - 0.72, 0.2, 0.15, 0.12), 0.08, 1);
      melt(limb(x, v, n, 0, 0.3, 0.82, 0, 0.08, 0.92, 0.055, 0.095), 0.05, 4);
      melt(egg(ax - 0.085, v - 0.05, n - 0.88, 0.08, 0.06, 0.065), 0.03, 4);
      // Button eyes with four petal holes.
      const u = ax - 0.28, w = v - 0.35, h = n - 0.84 + 0.26 * (ax - 0.28), r = hypot(u, w);
      add(smax(r - 0.215, abs(h) - 0.055, 0.05), 2);
      if (r < 0.27) {
        carve(ball(u, w, h - 0.32, 0.29), 0.02, 2);
        const i = (x > 0 ? 0.55 : 0.2), f = u * cos(i) + w * sin(i), g = w * cos(i) - u * sin(i);
        carve(max(min(disc(abs(f) - 0.085, g, 0.062, 0.038), disc(f, abs(g) - 0.085, 0.038, 0.062)), -0.02 - h), 0.012, 3);
      }
      // Mouth, slightly askew, teeth above and below.
      const mx = x - 0.02, mv = v + 0.3 + 0.12 * x, m = disc(mx, mv, 0.27, 0.17);
      melt(hypot(m, n - 0.77 + 0.4 * mx * mx) - 0.068, 0.03, 7);
      carve(max(m, 0.62 - n), 0.02, 5);
      const t = every(mx, 4, 0.12);
      add(box(t, abs(mv + 0.005) - 0.1, n - 0.7 + 0.4 * mx * mx, 0.054, 0.056, 0.07, 0.025) + max(0, m - 0.01), 6);
    }
  }
  return dist();
}, { step: 0.55, defaults: { mouth: '#241418', tooth: '#efe8dc' } });

// --- Level caps: Betchi -----------------------------------------------------------------------------
// A face put together wrong on a round smooth pillow: one closed eye where it belongs, the other on the cheek, lips over it,
// a long nose that comes right out, and a bottle neck at the back edge.

model('4dc840f8', 'Level caps', 'Betchi', 'body face neck', { face: 'body', neck: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.36, 1.3, 0.36, 0.34), hypot(x * 0.74, y * 0.74, z * 0.55) - 1.0, 0.25), 0);
  if (dist() > 0.7) return dist() - 0.4;
  melt(egg(x, v - 0.02, n - 0.12, 0.9, 0.92, 0.42), 0.2, 0);
  if (n > 0) {
    // Heavy closed eye on the left with a fold over it.
    carve(egg(x + 0.5, v - 0.3, n - 0.72, 0.36, 0.32, 0.18), 0.12, 0);
    melt(egg(x + 0.48, v - 0.3, n - 0.42, 0.24, 0.21, 0.17), 0.05, 0);
    melt(tube(x, v, n, [-0.8, 0.2, 0.28, 0.04, -0.7, 0.5, 0.32, 0.055, -0.46, 0.63, 0.4, 0.055, -0.22, 0.55, 0.44, 0.04]), 0.08, 0);
    carve(tube(x, v, n, [-0.72, 0.2, 0.46, 0.022, -0.48, 0.12, 0.56, 0.028, -0.26, 0.2, 0.56, 0.02]), 0.03, 0);
    // Lips on the right, over the edge.
    const c = (x - 0.6) * 0.94 + (v - 0.48) * 0.34, d = (v - 0.48) * 0.94 - (x - 0.6) * 0.34;
    melt(smin(egg(abs(c) - 0.1, d - 0.1, n - 0.36, 0.24, 0.12, 0.21), egg(c, d + 0.1, n - 0.36, 0.29, 0.125, 0.21), 0.03), 0.05, 0);
    carve(egg(c, d - 0.005, n - 0.6, 0.33, 0.05, 0.16), 0.03, 0);
    // The second eye, low on the right.
    melt(egg(x - 0.62, v + 0.24, n - 0.32, 0.3, 0.22, 0.23), 0.08, 0);
    carve(tube(x, v, n, [0.38, -0.22, 0.52, 0.022, 0.62, -0.34, 0.54, 0.03, 0.88, -0.22, 0.38, 0.022]), 0.03, 0);
    // The nose comes a long way out, to a point.
    melt(limb(x, v, n, -0.04, 0.32, 0.42, -0.1, -0.16, 0.64, 0.08, 0.18), 0.2, 0);
    melt(limb(x, v, n, -0.1, -0.18, 0.62, -0.14, -0.42, 0.88, 0.22, 0.1), 0.1, 0);
    melt(egg(x + 0.33, v + 0.3, n - 0.54, 0.13, 0.13, 0.15), 0.07, 0);
    melt(egg(x - 0.12, v + 0.33, n - 0.54, 0.13, 0.13, 0.15), 0.07, 0);
    carve(egg(x + 0.27, v + 0.45, n - 0.66, 0.07, 0.07, 0.12), 0.04, 0);
    carve(egg(x - 0.02, v + 0.47, n - 0.66, 0.07, 0.07, 0.12), 0.04, 0);
  }
  paint(max(rect(x, v - 0.04, 0.96, 0.96, 0.5), -n), 1);
  // Bottle neck, ribbed, tipped back.
  const p = x + 0.04, q = y - 0.62, k = z - 1.02, h = q * 0.435 + k * 0.9, l = q * 0.9 - k * 0.435, r = hypot(p, l);
  if (r < 0.5) {
    add(smax(r - 0.27 - 0.014 * cos(atan2(p, l) * 16), abs(h - 0.18) - 0.24, 0.04), 2);
    carve(ball(p, l, h - 0.58, 0.24), 0.03, 2);
  }
  return dist();
}, { step: 0.6 });

// --- Artkey: Carpagon ---------------------------------------------------------------------------------
// Two carp stacked one on the other, both all mouth, with a ruffled lily pad for a hat.

const carpagonMouth = (x, v, n, v0, a, b, n0, r, lip, band, core) => {
  const m = disc(x, v - v0 + 0.32 * x * x, a, b), h = n - n0 + 0.5 * x * x;
  carve(max(m, -0.3 - h) + 0.02, 0.05, lip);
  add(max(m + 0.05, abs(h + 0.27) - 0.06), core);
  if (band) add(hypot(disc(x, v - v0 + 0.05 + 0.32 * x * x, a * 0.68, b * 0.5), h + 0.13) - r * 0.6, band);
  else add(egg(x, v - v0 + 0.02 + 0.32 * x * x, h + 0.2, a * 0.5, b * 0.42, 0.13), core);
  melt(hypot(m, h) - r, 0.04, lip);
};

model('67b843fc', 'Artkey', 'Carpagon', 'body lip band core eye scale gill head lip2 core2 pad star', { band: 'lip', gill: 'body', scale: 'body', lip2: 'lip', core2: 'core', eye: 'core' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The lower carp is the key itself, round all over.
  add(smax(cap(x, y, z, 0.84, 0.34, 0, 0.98), n - 0.46 + 0.3 * x * x, 0.3), 0);
  if (dist() > 0.95) return dist() - 0.7;
  if (z < 0.86 && y > 0.02) {
    paint(-1, 5);
    if (dist() < 0.06) swell(0.05 * scales(ax > abs(y) ? y : x, -z, 0.24, 0.17) - 0.03);
  }
  melt(limb(ax, y, z, 0.9, -0.04, 0.3, 0.8, 0.0, 0.9, 0.075) - 0.015 * sin(z * 50), 0.03, 6);
  // The upper carp sits on its back.
  add(egg(x, y - 0.24, z - 1.0, 0.8, 0.7, 0.52), 7);
  melt(limb(x, v, n, 0, 0.28, 0.35, 0, 0.36, 0.3, 0.42), 0.12, 7);
  // Eyes on the flanks, a big one below and a smaller one above.
  for (const [a, b, c, r, m] of [[0.86, -0.34, 0.64, 0.125, 0], [0.65, -0.08, 1.14, 0.1, 7]]) {
    const u = ax - a, w = y - b, h = z - c;
    melt(ball(u, w, h, r + 0.055), 0.03, m);
    carve(ball(u - 0.12, w + 0.08, h - 0.08, r * 0.95), 0.02, m);
    add(ball(u - 0.035, w + 0.025, h - 0.025, r), 4);
  }
  if (n > 0) {
    carpagonMouth(x, v, n, -0.4, 0.74, 0.35, 0.62, 0.105, 1, 2, 3);
    melt(limb(ax, v, n, 0.78, -0.58, 0.34, 0.8, -0.82, 0.24, 0.07, 0.03), 0.05, 1);
    carpagonMouth(x, v, n, 0.32, 0.5, 0.22, 0.82, 0.09, 8, 0, 9);
    melt(limb(ax, v, n, 0.5, 0.2, 0.7, 0.55, 0.06, 0.62, 0.05, 0.02), 0.04, 8);
  }
  // Lily pad.
  const py = y - 0.46, k = z - 1.5 + 0.2 * py, a = atan2(py, x) + 0.3, r = hypot(x, py), e = r - 0.55 - 0.07 * abs(cos(a * 3.5));
  add(smax(e, abs(k + 0.12 * r * r - 0.03 * cos(a * 7) * r) - 0.055, 0.05), 10);
  if (material() === 10 && k > -0.06) paint(r - 0.28 - 0.09 * cos(a * 5 + 1), 11), paint(r - 0.085, 10);
  return dist();
}, { step: 0.55 });

// --- Dreadkeys: The Gravel Knight ----------------------------------------------------------------
// A square-headed brute behind a tall riveted helm that comes to a point over a long nose guard. Staring eyes in deep lids,
// a chin made of rubble, fangs growing up out of it.

const gravelKnightFang = [[-0.72, 0.29, 0.14], [-0.17, 0.27, 0.125], [0.15, 0.24, 0.11], [0.74, 0.31, 0.14]];

model('9758882', 'Dreadkeys', 'The Gravel Knight', 'body helm face eye pupil tooth hole top gum', { helm: 'body', face: 'body', eye: 'face', tooth: 'face', top: 'helm', gum: 'body', pupil: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const hull = wedge(x, y, z, 0.88, 0.14, 1.5, 0.42, 0.12);
  add(hull, 0);
  if (hull > 0.6) return hull - 0.4;
  const edge = 0.4 + 0.06 * sin(ax * 4 - 0.4), jaw = -0.38 + 0.05 * sin(x * 9 + 1) + 0.04 * sin(x * 17) + 0.1 * x * x;
  // Helm: a thick band all the way round with an uneven rim, open on top.
  if (v > 0.3) {
    paint(-1, 1);
    melt(smax(hull - 0.07, edge - v, 0.04), 0.02, 1);
    carve(max(rect(x, y - 0.72, 0.64, 0.14, 0.1), 1.36 - z - 0.04 * sin(x * 6)), 0.05, 7);
    if (material() === 7 && dist() < 0.06) swell(0.09 * (noise(x * 5, y * 5, z * 5, 9) - 0.5));
  }
  // Rubble chin, ragged along the top.
  melt(smax(max(hull - 0.11 - 0.05 * noise(x * 4, v * 4, n * 4, 2), max(ax - 1.08, abs(y) - 1.08, hypot(x, y) - 1.36)), v - jaw, 0.08), 0.03, 0);
  if (n > -0.3 && v > jaw - 0.04 && v < edge) {
    if (material() === 0) paint(jaw + 0.06 - v, 0), paint(v < jaw + 0.07 ? -1 : 1, 8), paint(v >= jaw + 0.07 ? -1 : 1, 2);
    // Face: sunken sockets, round eyes deep between thick lids, cheekbones.
    const p = ax - 0.44, q = v - 0.02;
    carve(egg(p, q, n - 0.52, 0.34, 0.33, 0.3), 0.05, 2);
    add(egg(p, q, n - 0.32, 0.2, 0.2, 0.17), 3);
    if (material() === 3) paint(hypot(p, q) - 0.095, 4);
    melt(tube(ax, v, n, [0.18, 0.06, 0.36, 0.04, 0.32, 0.2, 0.44, 0.06, 0.56, 0.24, 0.42, 0.075, 0.78, 0.04, 0.28, 0.05]), 0.05, 2);
    melt(tube(ax, v, n, [0.2, -0.04, 0.36, 0.03, 0.4, -0.2, 0.36, 0.04, 0.62, -0.17, 0.34, 0.05]), 0.08, 2);
    // Curled ears at the corners.
    melt(ring(v + 0.02, n - 0.12, ax - 0.91, 0.13, 0.055), 0.03, 2);
  }
  if (n > 0) {
    // Nose guard, a shade off straight, with its holes; it rises to a point over the brow.
    const g = x - 0.03 + 0.05 * v;
    melt(smax(box(g, v - 0.48, n - 0.5, 0.15 - 0.03 * smooth(0.6, 0.0, v), 0.58, 0.2, 0.05), max(-v - 0.1, z - 1.6), 0.04), 0.02, 1);
    if (v > 0.6) melt(limb(ax, v, n, 0, 1.03, 0.32, 0.5, 0.92, 0.32, 0.1, 0.07), 0.08, 1);
    const f = every(v - 0.79, 3, 0.18);
    carve(max(hypot(g, f) - 0.06, 0.56 - n), 0.015, 6);
    carve(max(line(g, v, 0, 0.06, 0, 0.16, 0.035), 0.56 - n), 0.015, 6);
    for (const [a, b] of [[-0.4, 0.68], [-0.74, 0.66], [0.44, 0.68], [0.76, 0.66]]) carve(max(hypot(x - a, v - b) - 0.06, 0.34 - n), 0.015, 6);
    // Fangs.
    for (const [a, l, r] of gravelKnightFang) add(limb(x, v, n, a, -0.4, 0.62 - 0.16 * a * a, a * 0.98, -0.4 + l, 0.66 - 0.16 * a * a, r, 0.025), 5);
    // A crack that runs out like a dribble.
    carve(min(line(x, v, -0.08, -0.4, -0.08, -0.6, 0.038), line(x, v, -0.08, -0.6, -0.17, -0.74, 0.033), line(x, v, -0.08, -0.6, -0.01, -0.71, 0.03)) + max(0, 0.42 - n), 0.02, 8);
  }
  if (dist() < 0.05 && material() < 2) swell((material() ? 0.02 : 0.04) * (noise(x * 8, v * 8, n * 8, 6) - 0.5));
  return dist();
}, { step: 0.55, defaults: { hole: '#1c1a1e' } });

// --- Artkey: Pumpskull --------------------------------------------------------------------------------
// Skulls and bony hands crawling out from between heaped pumpkins: one skull biting the next, which sticks out its tongue.

/** A gourd: ribs meet at its stem (sx, sv), given from its own middle. */
const pumpskullGourd = (x, v, n, a, b, c, ra, rb, rc, sx, sv, k) => {
  const u = x - a, w = v - b, h = n - c, d = egg(u, w, h, ra, rb, rc);
  return d > 0.12 ? d - 0.05 : d + 0.05 * (1 - abs(cos(atan2(w - sv, u - sx) * k))) ** 2;
};
/** A squat skull with angled sockets and a row of big teeth. */
const pumpskullHead = (x, v, n, a, b, c, k, teeth) => {
  const u = (x - a) / k, w = (v - b) / k, h = (n - c) / k, au = abs(u);
  add(smax(egg(u, w - 0.1, h, 1.0, 0.72, 0.7), w - 0.66, 0.1) * k, 2);
  melt(box(u, w + 0.52, h - 0.1, 0.72, 0.28, 0.46, 0.18) * k, 0.12 * k, 2);
  melt(limb(au, w, h, 0.2, 0.3, 0.68, 0.86, 0.5, 0.42, 0.16, 0.14) * k, 0.08 * k, 2);
  carve(egg(au - 0.46, w - 0.06, h - 0.74, 0.32, 0.28, 0.34) * k, 0.03, 3);
  add(ball(au - 0.44, w - 0.06, h - 0.52, 0.125) * k, 4);
  carve(smax(poly(au, w, [0, 0.02, 0.17, -0.26, 0, -0.2]), 0.4 - h, 0.05) * k, 0.01, 3);
  const t = every(u, teeth, 1.36 / teeth);
  carve(max(abs(abs(t) - 0.68 / teeth) - 0.05, abs(w + 0.62) - 0.26, 0.3 - h) * k, 0.015, 3);
};

const pumpskullVineA = [-0.95, 0.62, 0.42, 0.05, -0.84, 0.44, 0.56, 0.075, -0.62, 0.36, 0.66, 0.08, -0.48, 0.48, 0.76, 0.075, -0.52, 0.72, 0.68, 0.045];
const pumpskullVineB = [0.1, 0.98, 0.42, 0.05, 0.22, 0.84, 0.6, 0.075, 0.28, 0.66, 0.66, 0.06, 0.32, 0.54, 0.62, 0.03];
const pumpskullVineC = [-0.62, -0.6, 0.5, 0.06, -0.55, -0.76, 0.46, 0.08, -0.42, -0.94, 0.38, 0.03];

model('ad3156b6', 'Artkey', 'Pumpskull', 'body vine bone socket glint tongue gap', { socket: 'gap', glint: 'socket' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const hull = wedge(x, y, z, 0.88, 0.3, 1.24, 0.3, 0.3);
  add(hull, 6);
  if (hull > 0.6) return hull - 0.42;
  // The skirt of the key is pumpkin too, ribbed from top to bottom.
  const a = atan2(x, -y - 0.1);
  add(max(hull - 0.06 + 0.05 * (1 - abs(cos(a * 5))) ** 2, min(z - 0.62, 9)), 0);
  add(pumpskullGourd(x, v, n, -0.26, 0.62, 0.2, 0.62, 0.46, 0.5, -0.1, 0.42, 5), 0);
  add(pumpskullGourd(x, v, n, -0.72, 0.1, 0.16, 0.42, 0.44, 0.4, -0.1, 0.4, 5), 0);
  add(pumpskullGourd(x, v, n, -0.46, -0.72, 0.18, 0.52, 0.4, 0.38, -0.1, 0.36, 5), 0);
  add(pumpskullGourd(x, v, n, 0.62, -0.6, 0.16, 0.46, 0.4, 0.38, 0.0, 0.36, 5), 0);
  if (n > 0) {
    pumpskullHead(x, v, n, 0.1, 0.22, 0.46, 0.42, 5);
    pumpskullHead(x, v, n, 0.12, -0.32, 0.54, 0.33, 4);
    add(limb(x, v, n, 0.13, -0.54, 0.68, 0.14, -0.72, 0.7, 0.11, 0.12), 5);
    carve(max(abs(x - 0.135) - 0.012, 0.76 - n, v + 0.6), 0.02, 5);
    // A fist on the left: four fingers curled over the edge.
    const f = every(x + 0.55, 4, 0.12);
    add(egg(x + 0.55, v + 0.26, n - 0.42, 0.25, 0.21, 0.22), 2);
    melt(tube(f, v, n, [0, -0.16, 0.58, 0.06, 0, -0.31, 0.66, 0.07, 0, -0.46, 0.56, 0.055]), 0.02, 2);
    // A small cracked skull on the right, seen from above, teeth at its foot.
    add(egg(x - 0.74, v + 0.05, n - 0.4, 0.26, 0.24, 0.28), 2);
    melt(box(every(x - 0.75, 4, 0.11), v + 0.29, n - 0.46, 0.05, 0.08, 0.1, 0.03), 0.02, 2);
    if (n > 0.5) { const s = atan2(v + 0.03, x - 0.74) * 5 / (2 * PI), r = hypot(x - 0.74, v + 0.03); carve(max(abs(s - round(s)) * r * 1.26 - 0.012, r - 0.13), 0.02, 3); }
    // An arm reaching up behind it, hand open.
    add(limb(x, v, n, 0.78, 0.26, 0.34, 0.7, 0.62, 0.44, 0.12, 0.11), 2);
    melt(egg(x - 0.66, v - 0.72, n - 0.46, 0.18, 0.15, 0.13), 0.05, 2);
    const g = every(x - 0.64, 4, 0.105);
    melt(limb(g, v, n, 0, 0.78, 0.46, 0, 0.94, 0.54, 0.052, 0.058), 0.015, 2);
  }
  // Vines.
  const t = min(tube(x, v, n, pumpskullVineA), tube(x, v, n, pumpskullVineB), tube(x, v, n, pumpskullVineC));
  add(t < 0.06 ? t - 0.012 * sin((x + v) * 46) : t, 1);
  return dist();
}, { step: 0.55, defaults: { gap: '#1e1a22' } });
