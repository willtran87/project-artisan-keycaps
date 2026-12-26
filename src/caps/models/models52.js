// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models48.js to models57.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, paw, strands, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models51.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Lo-Ki Caps: Grim Hipster ----------------------------------------------------------------------------
// Death in thick-rimmed glasses: a cowl with a headband under it, a skull's nose hanging in points over
// a short row of teeth, and a full beard spreading round the jaw.

const GRIMHIP_LENS = [0.13, 0.47, 0.7, 0.4, 0.55, 0.09, 0.22, 0.08];
const GRIMHIP_HOLE = [0.05, -0.34, 0.1, -0.12, 0.17, 0.0, 0.23, -0.14, 0.25, -0.32];

model('72084773', 'Lo-Ki Caps', 'Grim Hipster', 'body face band glasses eye beard tooth hole', {
  face: 'body', band: 'body', glasses: 'band', eye: 'glasses', beard: 'band', tooth: 'face', hole: 'face',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The cowl: round over the head, square at the foot, with a fold running over the crown.
  add(smax(wedge(x, y, z, 0.95, 0.2, 1.24, 0.4, 0.14), disc(x, v + 0.3, 1.12, 1.4), 0.16), 0);
  if (dist() > 0.5) return dist() - 0.35;
  if (n > 0) {
    if (v > 0.4) sink(abs(hypot(x * 0.96, v + 0.18) - 1.08) - 0.02, 0.05, 0, 0.05);
    const hole = smax(disc(x, v + 0.08, 0.87, 0.92), -v - 0.96, 0.1);
    carve(max(hole, 0.2 - n), 0.06, 0);
    // Beard: a fan of thick strands from ear to ear.
    const r = hypot(x, v + 0.28), a = atan2(x, -(v + 0.28));
    if (v < 0.1) add(smax(max(disc(x, v + 0.3, 0.82, 0.67), v + 0.14), n - 0.38 + 0.07 * smooth(0.5, 0.84, r) - 0.03 * sin(a * 19 + 1.2 * sin(r * 5)), 0.05), 5);
    // Skull: brow and cheekbones, the bones ending ragged over the beard.
    add(smax(smax(disc(x, v - 0.24, 0.84, 0.5), n - 0.38 + 0.12 * x * x, 0.08), -v - 0.17 - 0.05 * sin(ax * 15), 0.05), 1);
    melt(smax(smax(poly(ax, v, [0.2, 0.16, 0.86, 0.12, 0.88, -0.1, 0.62, -0.22, 0.5, -0.12, 0.36, -0.2, 0.2, -0.1]), n - 0.5 + 0.2 * ax, 0.1), 0.1 - n, 0.05), 0.04, 1);
    // Nose, widening downwards, open below in two arches with points between them.
    add(smax(poly(x, v, [-0.08, 0.42, 0.08, 0.42, 0.32, -0.28, 0.2, -0.4, -0.2, -0.4, -0.32, -0.28]), n - 0.62 + 0.36 * ax + 0.12 * abs(v + 0.16), 0.06), 1);
    carve(max(poly(ax, v, GRIMHIP_HOLE) - 0.01, 0.36 - n), 0.02, 7);
    // Jaw and teeth.
    add(egg(x, v + 0.56, n - 0.34, 0.33, 0.23, 0.29), 6);
    if (material() === 6) {
      const w = v + 0.56 - 0.1 * x * x;
      sink(abs(w) - 0.016, 0.05, 7, 0.02);
      if (abs(w) < 0.11) sink(abs(ax - 0.13 * round(ax / 0.13 - 0.5) - 0.065) - 0.011, 0.035, 7, 0.02);
    }
    // Headband, a crescent whose horns come down to the ears.
    add(smax(smax(disc(x, v + 0.15, 0.96, 0.95), -disc(x, v + 0.38, 1.02, 0.94), 0.03), abs(n - 0.36) - 0.15, 0.08), 2);
    // Glasses, a round eye staring out of each lens.
    if (v > -0.05 && v < 0.65) {
      const lens = poly(ax, v, GRIMHIP_LENS);
      add(smax(lens, n - 0.4, 0.02), 1);
      add(egg(ax - 0.4, v - 0.27, n - 0.4, 0.085, 0.09, 0.08), 4);
      add(smax(min(abs(lens) - 0.052, line(ax, v, 0, 0.5, 0.14, 0.45, 0.055), line(ax, v, 0.66, 0.37, 0.88, 0.24, 0.05)), abs(n - 0.38) - 0.1, 0.04), 3);
    }
  }
  return dist();
}, { step: 0.7 });

// The plain keys of Lo-Ki Caps: tx and ty the half size of the top, bow under 0 swells the sides.
const lokiKey = (x, y, z, tx, ty, h, tip, lean, bow, corner, edge, dish) => {
  const q = clamp(z / h), t = q - bow * q * (1 - q), r = 0.1 + (corner - 0.1) * q;
  const w = y - lean * t, a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.93, u = x / tx;
  return smax(smax(side, (z - h - tip * w + dish * (1 - min(1, u * u))) * 0.97, edge), -z, 0.04);
};

// Four wings and a round body between them, seen from above: how far (p, q) lies from each.
const pixieWing = (p, q) => { const a = abs(p) * 0.72 + abs(q) * 0.7, b = abs(p) * 0.7 - abs(q) * 0.72; return disc(a - 0.5, b, 0.35, 0.17 + 0.16 * clamp(a)); };

// --- Lo-Ki Caps: Pixie Blank ------------------------------------------------------------------------------
// A clear Cherry blank with a pixie cast into it: a glowing ball with four wings reaching for the corners.

model('7145f414', 'Lo-Ki Caps', 'Pixie Blank', 'body wing core', { wing: 'body', core: 'wing' }, (x, y, z) => {
  begin();
  add(lokiKey(x, y, z, 0.74, 0.76, 0.98, 0.01, 0.06, 0, 0.14, 0.05, 0.01), 0);
  if (z > 0.9) { paint(pixieWing(x, y - 0.06), 1); paint(disc(x, y - 0.06, 0.29), 2); }
  return dist();
}, { step: 0.8 });

// --- Lo-Ki Caps: Pixie Potion -----------------------------------------------------------------------------
// The round Potion jar on its back, a pixie caught in it: mouth to the rear, a thick rolled rim, a scooped foot.

model('6df99f37', 'Lo-Ki Caps', 'Pixie Potion', 'body wing core lip', { lip: 'body', wing: 'body', core: 'wing' }, (x, y, z) => {
  begin();
  const a = 0.05 * x * x, r = rect(x, z + a, 1, 1.12, 0.62);
  add(smax(smax(r + 0.01 + 0.03 * (y + 1), y - 0.58, 0.42), -y - 0.98 + 0.08 * z, 0.34), 0);
  carve(egg(x, y + 1.1, z + 0.02, 0.78, 0.26, 0.5), 0.05, 0);
  if (z > 0.6 && y > -0.92) { const q = (y + 0.18) * 0.92; paint(pixieWing(x * 0.95, q), 1); paint(disc(x, y + 0.18, 0.31), 2); }
  melt(max(r + 0.17, abs(y - 0.6) - 0.24), 0.05, 0);
  add(smax(rect(x, z - 0.66 + a, 1.04, 0.52, 0.46), abs(y - 0.87) - 0.15, 0.14), 3);
  return max(dist(), -z);
}, { step: 0.75 });

// --- Lo-Ki Caps: Pixie Potion V2 --------------------------------------------------------------------------
// The squat second jar with a pixie in it, its broad flat lid turned away from the typist.

model('f0a61bb5', 'Lo-Ki Caps', 'Pixie Potion V2', 'body wing core lid', { lid: 'body', wing: 'body', core: 'wing' }, (x, y, z) => {
  begin();
  const g = 1 - 0.05 * (y + 1);
  add(smax(rect(x, z, 0.98 * g, 1.12 + 0.03 * y, 0.62) * 0.96, abs(y + 0.2) - 0.8, 0.32), 0);
  if (z > 0.6 && y > -0.92) { paint(pixieWing(x * 0.86, (y + 0.16) * 0.92), 1); paint(disc(x, y + 0.16, 0.36, 0.3), 2); }
  melt(max(rect(x, z, 0.8, 0.98, 0.6), abs(y - 0.6) - 0.2), 0.06, 0);
  add(smax(rect(x, z, 0.95, 1.22, 0.72), abs(y - 0.85) - 0.15, 0.11), 3);
  return max(dist(), -z);
}, { step: 0.75 });

// --- Lo-Ki Caps: SA Blanks --------------------------------------------------------------------------------
// The tall blank with swelling sides and a deep dish, poured in two layers with something set in the upper one.

/** A flake with six arms, r long, lying at (u, w). */
const lokiFlake = (u, w, r) => { let d = 9; for (let i = 0; i < 3; i++) { const c = cos(i * PI / 3 + 0.2), s = sin(i * PI / 3 + 0.2), p = abs(u * c + w * s), q = abs(w * c - u * s); d = min(d, max(q - 0.028, p - r), max(abs(q - (p - r * 0.55)) - 0.028, p - r, r * 0.55 - p)); } return d; };

const lokiSet = {
  // One flake on the top, one on each side.
  snow: (x, y, z) => {
    if (z > 1.14) paint(lokiFlake(x + 0.02, y + 0.02, 0.27), 2);
    else if (y < -abs(x) * 0.98) paint(lokiFlake(x + 0.1, z - 0.62, 0.27), 3);
    else if (x > abs(y)) paint(lokiFlake(y - 0.05, z - 0.66, 0.27), 3);
    else paint(lokiFlake(abs(x) > abs(y) ? y : x, z - 0.6, 0.24), 3);
  },
  // Bits of foil floating under the top, a flake pressed into the front.
  foil: (x, y, z) => {
    const a = noise(x * 4.4, y * 4.4, z * 4.4, 4), b = noise(x * 5, y * 5, z * 5, 9);
    if (z > 0.8) { paint(0.63 - a, 2); paint(0.66 - b, 4); }
    if (y < -abs(x) * 0.98) paint(lokiFlake(x, z - 0.55, 0.24), 3);
  },
  // Colors stirred into each other.
  swirl: (x, y, z) => { const w = sin(3.2 * (x + 0.6 * y) + 2.4 * z + 5 * (noise(x * 1.6, y * 1.6, z * 1.6, 3) - 0.5)); paint(w - -0.45, 2); paint(0.55 - w, 3); paint(abs(w + 0.45) - 0.09, 4); },
  // A dark sky above, clouds hanging into it from below.
  sky: (x, y, z) => { const t = abs(x) > abs(y) ? y : x; paint(z - 0.5 - 0.17 * sin(t * 5 + 1) - 0.1 * sin(t * 11), 3); if (z > 0.5) { const w = noise(x * 1.9, y * 1.9, z * 1.9, 8); paint(0.58 - w, 2); paint(w - 0.36, 4); } },
};
const lokiBlank = (set) => (x, y, z) => { begin(); add(lokiKey(x, y, z, 0.68, 0.7, 1.28, 0, 0.05, -0.3, 0.24, 0.16, 0.07), 0); if (dist() < 0.06) set(x, y, z); return dist(); };

model('d930e36', 'Lo-Ki Caps', 'SA Blanks', 'body base light dark spark', { base: 'body' }, (x, y, z) => {
  begin();
  add(lokiKey(x, y, z, 0.68, 0.7, 1.28, 0, 0.05, -0.3, 0.24, 0.16, 0.07), 0);
  paint(z - 0.36 - 0.02 * sin(x * 3 + y * 4), 1);
  return dist();
}, { step: 0.8, shapes: {
  snow: { map: lokiBlank(lokiSet.snow), of: (name, at) => at === 0 },
  foil: { map: lokiBlank(lokiSet.foil), of: (name, at) => at === 1 },
  swirl: { map: lokiBlank(lokiSet.swirl), of: (name, at) => at === 4 },
  sky: { map: lokiBlank(lokiSet.sky), of: (name, at) => at === 5 },
} });

// --- Lo-Ki Caps: Cherry Blanks ----------------------------------------------------------------------------
// The low blank with flat walls and crisp edges, also poured in two layers.

const lokiPaint = {
  // Teal dots and two tan commas under the top.
  dots: (x, y, z) => {
    if (z < 0.88) return;
    paint(min(disc(x + 0.24, y - 0.36, 0.24), disc(x - 0.16, y - 0.08, 0.13), disc(x + 0.02, y + 0.42, 0.2)), 2);
    paint(min(max(disc(x - 0.42, y - 0.28, 0.24), -disc(x - 0.56, y - 0.36, 0.22)), max(disc(x + 0.42, y + 0.14, 0.24), -disc(x + 0.58, y + 0.2, 0.2))), 3);
  },
  // A flower of eight petals and rays, bright corners, white dust.
  mandala: (x, y, z) => {
    if (z > 0.88) {
      const r = hypot(x, y - 0.02), a = atan2(y - 0.02, x), k = a - round(a / (PI / 2)) * PI / 2, j = a - PI / 4 - round((a - PI / 4) / (PI / 2)) * PI / 2;
      paint(max(abs(r * sin(j)) - 0.05 - 0.05 * smooth(0.3, 0.6, r), abs(r - 0.42) - 0.22), 3);
      paint(disc(r * cos(k) - 0.42, r * sin(k), 0.15, 0.12), 2); paint(r - 0.21, 2);
      paint(disc(r * cos(k) - 0.64, r * sin(k), 0.07), 3);
      if (r > 0.45) paint(0.76 - noise(x * 16, y * 16, 1, 3), 5);
    }
    { const w = 1 - 0.25 * clamp(z / 0.98); paint((z > 0.9 ? 1.72 : 1.66 + 0.1 * sin(z * 16)) * w - abs(x) - abs(y - 0.02), 4); }
    if (z < 0.88 && y < 0) paint(disc(x, z - 0.6, 0.12, 0.09), 4);
  },
  // Layers cut through like a map, three rings of them on the top.
  layers: (x, y, z) => {
    if (z > 0.88) {
      const q = min(hypot(x - 0.1, y - 0.36), hypot(x + 0.26, y + 0.1), hypot(x - 0.26, y + 0.2)), s = rect(x, y, 0.72, 0.72, 0.2) + 0.05 * sin(atan2(y, x) * 5);
      paint(-1, q < 0.13 ? 2 : q < 0.22 ? 3 : s < -0.24 ? 0 : s < -0.13 ? 1 : 2);
    } else { const k = floor((z + 0.05 * sin(x * 4 + y * 3)) / 0.16) % 4; paint(-1, [0, 1, 2, 1][k < 0 ? 0 : k]); }
  },
};
const lokiCherry = (set) => (x, y, z) => { begin(); add(lokiKey(x, y, z, 0.74, 0.76, 0.98, 0.01, 0.06, 0, 0.13, 0.04, 0.012), 0); if (dist() < 0.06) set(x, y, z); return dist(); };

model('b7998d7b', 'Lo-Ki Caps', 'Cherry Blanks', 'body base dot ray corner dust', { base: 'body' }, (x, y, z) => {
  begin();
  add(lokiKey(x, y, z, 0.74, 0.76, 0.98, 0.01, 0.06, 0, 0.13, 0.04, 0.012), 0);
  paint(z - 0.4 - 0.02 * sin(x * 3 + y * 4), 1);
  return dist();
}, { step: 0.8, shapes: {
  dots: { map: lokiCherry(lokiPaint.dots), of: (name, at) => at === 0 },
  mandala: { map: lokiCherry(lokiPaint.mandala), of: (name, at) => at === 3 },
  layers: { map: lokiCherry(lokiPaint.layers), of: (name, at) => at === 5 },
} });

// --- MelonKeys: Sumo --------------------------------------------------------------------------------------
// A bulldog in a visor: heavy jowls under a flat nose, tusks standing up out of the lower jaw, a bone held
// crosswise in the mouth so that its ends stick out at both sides, and paws under the chin.

const SUMO_LIP = [0, 0.04, 0.5, 0.06, 0.3, 0.0, 0.48, 0.065, 0.62, -0.03, 0.36, 0.06, 0.78, 0.06, 0.22, 0.05];
const SUMO_JAW = [0, -0.44, 0.5, 0.12, 0.36, -0.43, 0.46, 0.12, 0.62, -0.36, 0.34, 0.1, 0.8, -0.24, 0.2, 0.05];
const SUMO_CHIN = [0, -0.68, 0.38, 0.13, 0.34, -0.66, 0.34, 0.12, 0.62, -0.54, 0.22, 0.08];
const SUMO_PITS = [[0.2, 0.17], [0.3, 0.25], [0.36, 0.13], [0.46, 0.23], [0.53, 0.12], [0.6, 0.22]];

model('9a79b167', 'MelonKeys', 'Sumo', 'body face visor frame lens button nose lip tusk fang tooth gum bone ear paw claw', {
  face: 'body', visor: 'body', frame: 'visor', button: 'lens', lip: 'face', fang: 'tusk', tooth: 'tusk', bone: 'body', ear: 'face', paw: 'face', claw: 'button',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.92, 0.24, 1.22, 0.14, 0.22);
  if (b > 0.65) return b - 0.4;
  add(b, 0);
  // Ears: short blunt points at the back of the crown.
  if (v > 0.7) add(smax(limb(ax, v, n, 0.46, 0.86, 0.1, 0.55, 1.06, 0.06, 0.25, 0.11), n - 0.24, 0.06), 13);
  if (material() === 13 && n > 0) sink(limb(ax, v, 0, 0.47, 0.9, 0, 0.54, 1.05, 0, 0.12, 0.04), 0.05, 13, 0.05);
  // Visor: the housing over the brow, a pod with a button on each temple, and the strap behind them.
  add(box(ax - 0.84, v - 0.56, n + 0.02, 0.17, 0.2, 0.44, 0.07), 2);
  if (n > 0) {
    add(box(ax - 0.67, v - 0.55, n - 0.24, 0.07, 0.26, 0.24, 0.06), 3);
    add(egg(ax - 0.87, v - 0.57, n - 0.44, 0.1, 0.1, 0.08), 5);
    const w = v - 0.72 + 0.24 * x * x;
    add(smax(rect(x, w, 0.62, 0.21, 0.14), abs(n - 0.2) - 0.26, 0.08), 2);
    if (material() === 2 && ax < 0.24) paint(abs(n - 0.4) - 0.2, 3);
    if (ax < 0.55) sink(rect(x, w + 0.01, 0.46, 0.085, 0.08), 0.07, 4, 0.03);
    // Jowls, pitted where the whiskers sit, with a groove between them, and the flat nose on top.
    melt(egg(ax - 0.37, v - 0.18, n - 0.34, 0.46, 0.27, 0.34), 0.05, 1);
    melt(egg(ax - 0.7, v - 0.12, n - 0.18, 0.24, 0.24, 0.26), 0.08, 1);
    if (dist() < 0.05 && material() === 1) for (const [p, q] of SUMO_PITS) sink(disc(ax - p, v - q, 0.03), 0.014, 1, 0.03);
    carve(limb(x, v, n, 0, 0.32, 0.72, 0, 0.0, 0.66, 0.03), 0.05, 1);
    if (v > 0.1) {
      add(egg(x, v - 0.41, n - 0.56, 0.26, 0.13, 0.16), 6);
      melt(egg(x, v - 0.31, n - 0.6, 0.1, 0.12, 0.12), 0.05, 6);
      carve(ball(ax - 0.13, v - 0.32, n - 0.7, 0.05), 0.03, 6);
    }
    // Mouth, teeth clenched, tusks in front of the lip.
    if (v < 0.25) {
      carve(smax(rect(x, v + 0.18, 0.68, 0.19, 0.1), 0.2 - n, 0.03), 0.04, 11);
      add(tube(ax, v, n, SUMO_LIP), 1);
      if (abs(v + 0.18) < 0.3) {
        add(box(every(x, 4, 0.135), v + 0.2, n - 0.34, 0.055, 0.14, 0.12, 0.04), 10);
        add(limb(ax, v, n, 0.35, -0.32, 0.38, 0.35, -0.08, 0.42, 0.1, 0.045), 9);
      }
      add(tube(ax, v, n, SUMO_CHIN), 0);
      add(tube(ax, v, n, SUMO_JAW), 7);
      add(limb(ax, v, n, 0.53, -0.3, 0.5, 0.6, 0.18, 0.68, 0.18, 0.03), 8);
      // The bone: a knuckle above and one below, on either side.
      add(min(egg(ax - 0.88, v - 0.02, n - 0.24, 0.18, 0.19, 0.22), egg(ax - 0.86, v + 0.34, n - 0.28, 0.18, 0.19, 0.22), egg(ax - 0.78, v + 0.16, n - 0.26, 0.16, 0.22, 0.18)), 12);
      // Paws.
      if (v < -0.4) {
        add(egg(ax - 0.7, v + 0.78, n - 0.18, 0.26, 0.25, 0.24), 14);
        const p = every(ax - 0.7, 3, 0.19);
        add(egg(p, v + 0.84, n - 0.32, 0.105, 0.18, 0.16), 14);
        add(egg(p, v + 0.92, n - 0.42, 0.068, 0.075, 0.07), 15);
      }
    }
  }
  return dist();
}, { step: 0.65, defaults: { gum: '#1d1a1e', nose: '#2a2024', lens: '#e8502c' } });

// --- MelonKeys: Mr.UtUt -----------------------------------------------------------------------------------
// A pig in a bad mood: a big creased forehead pressing down on the eyes, a plaster stuck on it, a knitted
// cap with round ears, and headphones over the cap.

const UTUT_SNOUT = [-0.12, -0.3, 0.12, -0.3, 0.36, -0.68, 0.32, -0.84, -0.32, -0.84, -0.36, -0.68];

model('fa36383', 'MelonKeys', 'Mr.UtUt', 'body snout hole eye spot plaster pad band ear phone joint', {
  hole: 'snout', plaster: 'band', pad: 'eye', ear: 'band', phone: 'band', joint: 'phone', spot: 'snout',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.32, 1.24, 0.2, 0.28), 0);
  if (dist() > 0.65) return dist() - 0.45;
  if (n > 0) {
    melt(egg(ax - 0.6, v + 0.6, n - 0.12, 0.36, 0.38, 0.36), 0.12, 0);
    // The forehead is one heavy fold, cut off at a slant over the eyes and creased where it meets the snout.
    const brow = (ax < 0.5 ? 0.5 * ax - 0.4 - v : -0.15 - 1.4 * (ax - 0.5) - v) * 0.7;
    add(smax(egg(x, v - 0.2, n - 0.06, 0.86, 0.66, 0.5), brow, 0.12), 0);
    if (v < 0.4) {
      if (dist() < 0.05 && brow < 0) { sink(line(ax, v, 0.05, -0.28, 0.1, 0.06, 0.012), 0.05, 0, 0.05); sink(line(ax, v, 0.14, -0.2, 0.36, 0.06, 0.012), 0.05, 0, 0.05); }
      add(smax(egg(ax - 0.33, v + 0.34, n - 0.32, 0.2, 0.15, 0.17), 0.01 - brow, 0.03), 3);
      raise(disc(ax - 0.7, v + 0.6, 0.12, 0.13), 0.03, 4);
      add(smax(poly(x, v, UTUT_SNOUT) - 0.07, abs(n - 0.4) - 0.3 + 0.12 * (v + 0.55), 0.12), 1);
      carve(egg(ax - 0.17, v + 0.68, n - 0.74, 0.085, 0.1, 0.13), 0.04, 2);
    }
    // Plaster, stuck on askew.
    const p = (x - 0.08) * 0.9 - (v - 0.24) * 0.43, q = (v - 0.24) * 0.9 + (x - 0.08) * 0.43;
    if (abs(p) < 0.5 && abs(q) < 0.4) {
      raise(rect(p, q, 0.35, 0.175, 0.12), 0.055, 5);
      if (material() === 5) sink(disc(abs(abs(p) - 0.24) - 0.035, abs(q) - 0.065, 0.02), 0.03, 5, 0.02);
      raise(rect(p, q, 0.15, 0.12, 0.08), 0.03, 6);
    }
  }
  // Cap: a knitted band over the forehead, its lower half smooth with a row of holes.
  const w = v - 0.66 + 0.4 * x * x;
  if (w > -0.2) {
    let d = smax(wedge(x, y, z, 0.95, 0.32, 1.32, 0.42, 0.28), -w, 0.08);
    if (d < 0.06) d -= w > 0.2 && w < 0.36 ? 0.012 * sin(atan2(x, v + 0.3) * 60) : w > 0.36 ? -0.04 : 0;
    add(d, 7);
    if (d < 0.06 && n > 0) { const a = atan2(x, v + 0.3); sink(hypot((a - 0.17 * round(a / 0.17)) * 1.05, w - 0.1) - 0.022, 0.04, 7, 0.02); }
  }
  add(egg(ax - 0.74, v - 0.92, n - 0.04, 0.24, 0.24, 0.22), 8);
  if (n > 0) sink(disc(ax - 0.75, v - 0.92, 0.12), 0.05, 8, 0.06);
  // Headphones: ribbed cushions on the sides, hung on a small block.
  const r = hypot(v - 0.08, n - 0.06);
  if (ax > 0.7 && r < 0.6) add(smax(r - 0.36 - 0.016 * sin(atan2(v - 0.08, n - 0.06) * 24), abs(ax - 0.98) - 0.13 + 0.09 * smooth(0.16, 0.12, r), 0.1), 9);
  add(box(ax - 0.95, v - 0.53, n - 0.08, 0.12, 0.13, 0.15, 0.05), 10);
  return dist();
}, { step: 0.65, defaults: { eye: '#f2efec' } });

// --- MelonKeys: R.Sensei ----------------------------------------------------------------------------------
// The old hermit: a bald square head with jug ears, half-moon sunglasses, white brows and a beard that
// hides the mouth. One fist holds a gnarled staff across the chest; the shell on the back shows at one side.

const SENSEI_BROW = [0.13, 0.43, 0.4, 0.025, 0.2, 0.58, 0.42, 0.06, 0.36, 0.72, 0.4, 0.09, 0.54, 0.7, 0.36, 0.1, 0.7, 0.58, 0.28, 0.06];
const SENSEI_BEARD = [0, -0.16, 0.14, -0.2, 0.42, -0.24, 0.62, -0.38, 0.7, -0.6, 0.56, -0.68, 0.5, -0.82, 0.3, -0.84, 0.14, -0.94, 0, -0.92];

model('951cefec', 'MelonKeys', 'R.Sensei', 'body brow lens shine bridge beard robe strap shell staff shirt', {
  brow: 'beard', shine: 'lens', bridge: 'lens', strap: 'robe', shell: 'strap', shirt: 'beard',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.94, 0.26, 1.0, 0.16, 0.2);
  if (b > 0.75) return b - 0.45;
  add(b, 6);
  // Head: a big soft block, a little wider at the crown.
  add(smax(wedge(x * (1.04 - 0.05 * v), y, z, 0.93, 0.34, 1.32, 0.3, 0.3), -v - 0.62 + 0.2 * n, 0.12), 0);
  add(egg(ax - 1.0, v - 0.06, n - 0.02, 0.16, 0.25, 0.15), 0);
  if (n > 0) carve(egg(ax - 1.04, v - 0.06, n - 0.2, 0.08, 0.15, 0.1), 0.04, 0);
  if (n > -0.1) {
    // Shell and straps on one side, the folds of the robe on the other.
    if (v < 0) {
      if (x > 0.4) {
        const p = x - 0.86, q = v + 0.62;
        add(egg(p, q, n - 0.16, 0.28, 0.34, 0.32), 8);
        if (material() === 8) sink(abs(hypot(p - 0.02, q) - 0.12) - 0.014, 0.05, 8, 0.03);
        add(tube(x, v, n, [1.04, -0.2, 0.04, 0.07, 0.84, -0.32, 0.3, 0.08, 0.68, -0.6, 0.38, 0.07, 0.56, -0.86, 0.36, 0.06]), 7);
      } else if (x < -0.4) add(tube(x, v, n, [-1.0, -0.3, 0.06, 0.12, -0.86, -0.44, 0.22, 0.14, -0.7, -0.86, 0.26, 0.14]), 6);
      add(tube(x, v, n, [-0.36, -1.0, 0.3, 0.07, 0, -1.03, 0.34, 0.08, 0.4, -0.99, 0.3, 0.07]), 10);
      // Staff, from the knob across under the beard.
      add(limb(x, v, n, -0.5, -0.74, 0.42, 0.74, -0.86, 0.34, 0.09, 0.075), 9);
      if (x < -0.3) {
        add(limb(x, v, n, -0.74, -0.62, 0.46, -0.44, -0.76, 0.46, 0.18, 0.1), 9);
        const w = egg(x + 0.78, v + 0.54, n - 0.46, 0.27, 0.24, 0.25);
        add(w - (w < 0.1 ? 0.035 * sin(x * 21 + 1) * sin(v * 19) * cos(n * 14) : 0), 9);
      }
    }
    if (n > 0) {
      melt(limb(x, v, n, 0, 0.22, 0.38, 0, -0.1, 0.55, 0.08, 0.13), 0.08, 0);
      melt(egg(ax - 0.1, v + 0.1, n - 0.48, 0.08, 0.08, 0.09), 0.04, 0);
      // Creases of a scowl over the glasses.
      if (v > 0.3 && v < 0.62) { sink(line(ax, v, 0.06, 0.36, 0.05, 0.56, 0.012), 0.04, 0, 0.05); sink(abs(hypot(ax - 0.42, v - 0.2) - 0.32) - 0.012, 0.03, 0, 0.05); }
      if (v > 0.3) add(tube(ax, v, n, SENSEI_BROW) - (dist() < 0.3 ? 0.014 * sin((ax * 0.8 + v) * 40) : 0), 1);
      // Beard, combed outwards from under the nose.
      if (v < 0) {
        const d = poly(ax, v, SENSEI_BEARD), a = atan2(x, -(v + 0.02)), r = hypot(x, v + 0.02);
        if (d < 0.3) add(smax(d - 0.02, n - 0.62 + 0.42 * x * x + 0.3 * (v + 0.5) * (v + 0.5) - 0.026 * sin(a * 15 + 2 * sin(r * 6)), 0.12), 5);
      }
      // Fist: four fingers over the staff.
      if (v < -0.5 && x < 0.1) { add(egg(x + 0.26, v + 0.82, n - 0.48, 0.27, 0.16, 0.18), 0); if (material() === 0) sink(abs(every(x + 0.27, 3, 0.12)) - 0.012, 0.04, 0, 0.03); }
      // Glasses.
      const p = ax - 0.43, lens = smax(disc(p, v - 0.2, 0.335, 0.4), v - 0.32 + 0.05 * ax, 0.06);
      add(smax(lens, abs(n - 0.42 + 0.12 * p) - 0.13, 0.07), 2);
      if (material() === 2) paint(max(abs((x > 0 ? p : -p) + 0.06 - 0.16 * (v - 0.1)) - 0.075, 0.4 - n), 3);
      add(limb(ax, v, n, 0, 0.27, 0.52, 0.16, 0.25, 0.5, 0.055, 0.055), 4);
      add(limb(ax, v, n, 0.74, 0.24, 0.32, 1.0, 0.26, 0.04, 0.045, 0.04), 4);
    }
  }
  return dist();
}, { step: 0.65, defaults: { beard: '#f4f2f2', staff: '#a4582c' } });

// --- MelonKeys: Windbreaker -------------------------------------------------------------------------------
// An eagle's head as wide as the key: a hooked beak with the corners of the mouth drawn far out, blank eyes
// under brows that curl into spirals, a horned crown, and a braid down each side.

const WINDBR_FAN = [
  [0.3, 0.24, 0.54, 0.055, 0.5, 0.33, 0.54, 0.065, 0.76, 0.5, 0.4, 0.05],
  [0.4, 0.44, 0.5, 0.07, 0.58, 0.53, 0.48, 0.085, 0.82, 0.68, 0.32, 0.06],
  [0.36, 0.56, 0.46, 0.07, 0.52, 0.68, 0.44, 0.085, 0.7, 0.84, 0.28, 0.06],
];
const WINDBR_TUFT = [[0.86, 0.56, 0.12, 0.5], [0.82, 0.76, 0.08, 0.7], [0.7, 0.92, 0.06, 0.95], [0.52, 1.0, 0.06, 1.2]];
const WINDBR_SWOOP = [
  [0.14, -0.46, 0.44, 0.07, 0.42, -0.42, 0.44, 0.09, 0.66, -0.52, 0.34, 0.09, 0.76, -0.72, 0.22, 0.05],
  [0.14, -0.52, 0.42, 0.07, 0.38, -0.54, 0.42, 0.08, 0.56, -0.68, 0.34, 0.08, 0.62, -0.88, 0.24, 0.05],
  [0.2, -0.58, 0.4, 0.06, 0.34, -0.66, 0.4, 0.07, 0.42, -0.8, 0.34, 0.07, 0.44, -0.96, 0.26, 0.04],
];

model('a7f0eea2', 'MelonKeys', 'Windbreaker', 'body cheek braid beak slit eye swirl feather tip crown gem chin dot', {
  cheek: 'body', braid: 'body', slit: 'beak', swirl: 'feather', tip: 'feather', gem: 'crown', chin: 'crown', dot: 'feather',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.94, 0.34, 1.22, 0.2, 0.3);
  if (b > 0.65) return b - 0.45;
  add(b, 0);
  if (ax > 0.6 && v < 0.75) {
    // Each braid is a string of slanting links.
    const q = v + 0.12 - 0.25 * clamp(round((v + 0.12) / 0.25), -3, 2), c = ax - 0.87;
    add(egg(c * 0.8 + q * 0.6, q * 0.8 - c * 0.6, n - 0.04, 0.2, 0.11, 0.2), 2);
  }
  if (v > 0.35) for (const [p, q, h, t] of WINDBR_TUFT) {
    const a = (ax - p) * cos(t) + (v - q) * sin(t), c = (v - q) * cos(t) - (ax - p) * sin(t);
    add(egg(a, c, n - h, 0.19, 0.145, 0.18), a > 0.05 ? 8 : 7);
  }
  if (n > 0) {
    if (v > -0.3 && v < 0.5) {
      melt(egg(ax - 0.5, v - 0.02, n - 0.12, 0.36, 0.3, 0.26), 0.06, 1);
      if (dist() < 0.05 && material() === 1) swell(0.01 * sin((v * 1.4 + ax * 0.6 + 0.1 * sin(ax * 9)) * 34));
      add(egg(ax - 0.51, v - 0.13, n - 0.42, 0.155, 0.15, 0.14), 5);
    }
    // Beak: ridge and hook, the upper bill running out to both sides, a dark slit, a thin lower bill.
    if (v < 0.5) {
      add(limb(ax, v, n, 0.1, -0.36, 0.44, 0.76, -0.29, 0.26, 0.11, 0.055), 3);
      add(limb(ax, v, n, 0.1, -0.24, 0.46, 0.78, -0.21, 0.26, 0.05, 0.03), 4);
      add(smax(poly(ax, v, [0, 0.24, 0.2, 0.14, 0.4, 0.02, 0.86, -0.12, 0.86, -0.21, 0.4, -0.2, 0, -0.26]) - 0.03, abs(n - 0.42 + 0.2 * ax) - 0.2, 0.14), 3);
      add(tube(x, v, n, [0, 0.14, 0.42, 0.18, 0, -0.1, 0.55, 0.2, 0, -0.32, 0.6, 0.17, 0, -0.5, 0.57, 0.11, 0, -0.7, 0.48, 0.03]), 3);
      carve(egg(ax - 0.21, v + 0.0, n - 0.62, 0.03, 0.055, 0.06), 0.03, 4);
    }
    if (v < -0.3) {
      for (const p of WINDBR_SWOOP) { const d = tube(ax, v, n, p); add(d, v < p[9] - 0.04 ? 8 : 7); }
      // Bib of three strips, a bead on each.
      const p = every(x, 3, 0.165);
      add(box(p, v + 0.82, n - 0.32, 0.08, 0.24, 0.1, 0.04), 11);
      add(egg(p, v + 0.78, n - 0.42, 0.05, 0.06, 0.05), 12);
    }
    if (v > 0.1) {
      for (const p of WINDBR_FAN) { const d = tube(ax, v, n, p); add(d, ax > p[4] + 0.08 ? 8 : 7); }
      add(egg(ax - 0.21, v - 0.38, n - 0.46, 0.2, 0.2, 0.14), 7);
      add(hypot(hypot(ax - 0.21, v - 0.38) - 0.15, n - 0.6) - 0.055, 6);
      add(ball(ax - 0.21, v - 0.38, n - 0.6, 0.05), 6);
      // Crown: two horns curling in, a peak between them, a stone on the front.
      add(tube(ax, v, n, [0.1, 0.68, 0.5, 0.13, 0.3, 0.74, 0.48, 0.14, 0.39, 0.9, 0.42, 0.12, 0.36, 1.04, 0.38, 0.08, 0.28, 1.13, 0.36, 0.04]), 9);
      add(limb(x, v, n, 0, 0.68, 0.48, 0, 1.0, 0.46, 0.2, 0.05), 9);
      add(smax(smax(abs(x) * 0.85 + (v - 0.7) * 0.5 - 0.08, -v + 0.57, 0.02), abs(n - 0.6) - 0.12, 0.03), 10);
    }
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#f2efea' } });

// --- MelonKeys: Minotaurs ---------------------------------------------------------------------------------
// A bull squaring up: most of it is muzzle, with nostrils you could lose a finger in, a scowl over small
// eyes, stub horns, a tuft of hair, and both fists up under the chin.

const MINOT_HORN = [0.68, 0.6, 0.26, 0.15, 0.8, 0.64, 0.32, 0.19, 0.88, 0.78, 0.32, 0.14, 0.84, 0.92, 0.3, 0.05];
const MINOT_HAIR = [
  [0.0, 0.52, 0.56, 0.06, -0.05, 0.62, 0.54, 0.14, 0.0, 0.8, 0.46, 0.18, 0.12, 0.96, 0.36, 0.08],
  [-0.14, 0.74, 0.42, 0.15, -0.26, 0.92, 0.32, 0.16, -0.42, 1.02, 0.26, 0.05],
  [0.0, 0.9, 0.32, 0.17, -0.02, 1.08, 0.2, 0.15, -0.14, 1.2, 0.16, 0.04],
  [0.2, 0.74, 0.42, 0.14, 0.3, 0.9, 0.32, 0.15, 0.46, 0.96, 0.28, 0.04],
  [0.18, 0.96, 0.28, 0.13, 0.26, 1.12, 0.18, 0.05],
];
const MINOT_ARM = [0.98, -0.34, 0.04, 0.14, 0.95, -0.56, 0.2, 0.16, 0.82, -0.72, 0.32, 0.15];

model('ef79a4ca', 'MelonKeys', 'Minotaurs', 'body muzzle nose rim nostril lip chin brow lid eye horn ear hair arm wrap glove belly', {
  muzzle: 'body', nose: 'muzzle', rim: 'muzzle', nostril: 'muzzle', lip: 'muzzle', chin: 'body', brow: 'muzzle', lid: 'body', ear: 'horn', hair: 'horn', arm: 'body', wrap: 'arm', glove: 'arm', belly: 'horn',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const b = wedge(x, y, z, 0.88, 0.26, 1.05, 0.02, 0.24);
  if (b > 0.75) return b - 0.5;
  add(b, 0);
  add(egg(x, v - 0.04, n - 0.0, 1.04, 0.78, 0.5), 0);
  add(limb(ax, v, n, 0.84, 0.44, 0.06, 1.05, 0.58, 0.0, 0.13, 0.1), 11);
  if (n > 0) carve(egg(ax - 1.0, v - 0.54, n - 0.16, 0.07, 0.1, 0.08), 0.03, 11);
  if (v > 0.4) {
    add(tube(ax, v, n, MINOT_HORN), 10);
    for (const p of MINOT_HAIR) add(tube(x, v, n, p), 12);
  }
  if (n > -0.2 && v < 0.05) {
    add(tube(ax, v, n, MINOT_ARM), 13);
    if (v < -0.4) {
      add(limb(ax, v, n, 0.73, -0.75, 0.38, 0.69, -0.76, 0.4, 0.18, 0.18), 14);
      add(egg(ax - 0.45, v + 0.76, n - 0.48, 0.27, 0.23, 0.23), 15);
      if (material() === 15) { sink(line(ax, v, 0.34, -0.7, 0.58, -0.68, 0.014), 0.05, 15, 0.04); sink(line(ax, v, 0.42, -0.7, 0.4, -0.86, 0.012), 0.04, 15, 0.04); }
      add(box(every(x, 3, 0.115), v + 0.82, n - 0.32, 0.052, 0.2, 0.1, 0.04), 16);
    }
  }
  if (n > 0) {
    // Cheeks, with a deep fold between them and the muzzle.
    melt(egg(ax - 0.74, v + 0.02, n - 0.2, 0.3, 0.36, 0.28), 0.08, 0);
    // Muzzle: a broad dome with the nostrils blown up on it.
    add(egg(x, v + 0.14, n - 0.32, 0.66, 0.38, 0.4), 1);
    melt(egg(ax - 0.4, v + 0.14, n - 0.54, 0.25, 0.26, 0.2), 0.05, 1);
    if (material() === 1) { const r = disc(ax - 0.42, v + 0.17, 0.17, 0.17); paint(max(r - 0.09, v + 0.12 + 0.6 * (0.5 - ax)), 3); }
    carve(egg(ax - 0.43, v + 0.19, n - 0.76, 0.135, 0.14, 0.2), 0.05, 4);
    // Ridge of the nose, cracked across the top, its color spreading over the muzzle.
    if (material() === 1) paint(max(ax - 0.27 + 0.5 * abs(v - 0.02), 0.45 - n), 2);
    melt(tube(x, v, n, [0, 0.24, 0.56, 0.13, 0, 0.0, 0.7, 0.17, 0, -0.26, 0.68, 0.19]), 0.05, 2);
    if (material() === 2) { sink(line(ax, v, 0, 0.02, 0.18, 0.14, 0.014), 0.05, 2, 0.04); sink(line(ax, v, 0.16, 0.02, 0.13, -0.3, 0.01), 0.03, 2, 0.05); }
    // Lips.
    if (v < -0.3) {
      add(tube(ax, v, n, [0, -0.46, 0.68, 0.06, 0.34, -0.45, 0.6, 0.06, 0.6, -0.34, 0.42, 0.05]), 5);
      add(tube(ax, v, n, [0, -0.59, 0.56, 0.08, 0.3, -0.57, 0.52, 0.07, 0.56, -0.46, 0.38, 0.04]), 6);
    }
    // Scowl.
    if (v > 0.1) {
      melt(egg(ax - 0.44, v - 0.29, n - 0.36, 0.22, 0.16, 0.15), 0.04, 8);
      add(smax(egg(ax - 0.45, v - 0.28, n - 0.46, 0.14, 0.11, 0.1), v - 0.27 - 0.4 * (ax - 0.36), 0.03), 9);
      melt(tube(ax, v, n, [0.08, 0.25, 0.54, 0.12, 0.22, 0.38, 0.47, 0.16, 0.4, 0.46, 0.36, 0.12]), 0.06, 7);
    }
  }
  return dist();
}, { step: 0.5, defaults: { eye: '#f2efec' } });

// --- MelonKeys: Aviator ------------------------------------------------------------------------------------
// A jowly pilot with goggles pushed up on his leather cap, biting on a cigar under a drooping moustache.

const aviatorPear = (x, v, a, b, c, d) => smin(disc(x, v - 0.2, a, b), disc(x, v + 0.42, c, d), 0.24);
const AVIATOR_TACHE = [-0.14, -0.13, 0, -0.1, 0.14, -0.13, 0.36, -0.3, 0.56, -0.62, 0.62, -0.88, 0.5, -0.86, 0.42, -0.6, 0.28, -0.46, 0, -0.4, -0.28, -0.46];
const AVIATOR_GOATEE = [-0.1, -0.64, 0.08, -0.66, 0.18, -0.8, 0.2, -0.94, 0.08, -1.08, -0.08, -1.08];
const AVIATOR_BROW = [0.1, 0.26, 0.26, 0.24, 0.5, 0.32, 0.54, 0.42, 0.44, 0.52, 0.2, 0.44];

model('ac2db02', 'MelonKeys', 'Aviator', 'body rim strap goggle ring lens skin hair teeth cigar beard eye ball', { ring: 'lens', beard: 'strap', cigar: 'beard', ball: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S - 0.1;
  begin();
  add(wedge(x, y, z, 0.9, 0.04, 1.14, -0.12, 0.06), 0);
  if (n < -0.6) return dist();
  // The leather cap, narrow at the top and wide round the jowls, with a ribbed strap running over it.
  const p = (aviatorPear(x, v, 0.7, 0.76, 0.98, 0.64) - 0.2 * max(0.2 - n, 0)) * 0.94;
  melt(smax(p, n - 0.24, 0.2), 0.05, 0);
  if (n < 0.15) {
    add(smax(p - 0.085, max(abs(n + 0.05) - 0.13, -0.4 - v), 0.03), 2);
    if (material() === 2 && dist() < 0.05) swell(0.022 * sin(atan2(v - 0.1, x) * 44));
  }
  if (dist() > 0.95) return dist() - 0.6; // nothing on the face stands out further
  if (n > -0.15) {
    const f = aviatorPear(x, v, 0.56, 0.49, 0.84, 0.56);
    // A piped edge with stitches all round the face, and a seam that runs back from it.
    if (n < 0.24 && n > 0 && ax > 0.5) add(max(abs(v - 0.06 - 0.3 * (0.2 - n)) - 0.05, p - 0.028, -0.1 - p), 1);
    add(hypot(f - 0.055, n - 0.26) - 0.085, 1);
    if (material() === 1 && dist() < 0.04 && v > -0.2) carve(hypot(f - 0.05, (atan2(v - 0.1, x) * 11 - floor(atan2(v - 0.1, x) * 11) - 0.5) * 0.07, n - 0.36) - 0.026, 0.01, 11);
    if (f < 0.12 && n > 0) {
      add(egg(x, v - 0.13, n - 0.16, 0.57, 0.54, 0.34), 6);
      melt(egg(x, v + 0.42, n - 0.16, 0.86, 0.57, 0.4), 0.2, 6);
      melt(egg(ax - 0.5, v + 0.46, n - 0.2, 0.33, 0.36, 0.3), 0.2, 6);
      // Narrow eyes under heavy lids.
      carve(egg(ax - 0.31, v - 0.17, n - 0.54, 0.16, 0.09, 0.12), 0.05, 6);
      add(egg(ax - 0.31, v - 0.16, n - 0.42, 0.14, 0.08, 0.08), 12);
      add(egg(ax - 0.3, v - 0.15, n - 0.48, 0.1, 0.085, 0.07), 11);
      melt(limb(ax, v, n, 0.17, 0.215, 0.5, 0.45, 0.24, 0.42, 0.035, 0.035), 0.03, 6);
      // A broad nose, brows and moustache combed in strands.
      melt(limb(x, v, n, 0, 0.3, 0.46, 0, 0.0, 0.64, 0.11, 0.15), 0.08, 6);
      melt(egg(ax - 0.14, v + 0.02, n - 0.58, 0.1, 0.09, 0.1), 0.04, 6);
      if (v > 0.1) raise(poly(ax, v, AVIATOR_BROW), 0.06, 7, 0.05);
      else raise(poly(ax, v, AVIATOR_TACHE), 0.09, 7, 0.07);
      if (material() === 7 && dist() < 0.05) swell(0.012 * sin(v > 0.15 ? v * 60 - ax * 34 : atan2(x, 0.3 - v) * 44));
      // Mouth: a dark gap, clenched teeth, and the cigar pointing out of its corner.
      carve(egg(x, v + 0.5, n - 0.66, 0.36, 0.12, 0.2), 0.04, 11);
      add(limb(x, v, n, -0.3, -0.48, 0.56, 0.28, -0.6, 0.58, 0.075, 0.075) - 0.012 * sin(x * 62), 8);
      add(smax(hypot(x - 0.3 - 0.12 * (n - 0.7), v + 0.45) - 0.13, abs(n - 0.7) - 0.17, 0.04), 9);
      // Goatee.
      if (v < -0.5) raise(poly(ax, v, AVIATOR_GOATEE), 0.09, 10, 0.06);
      if (material() === 10 && dist() < 0.05) swell(0.016 * sin(x * 50));
    }
  }
  // Goggles, up on the forehead.
  if (v > 0.5) {
    const g = hypot(ax - 0.27, v - 0.96), h = n - 0.17;
    add(smax(g - 0.26, abs(h) - 0.19, 0.07), 3);
    add(hypot(g - 0.145, h - 0.19) - 0.045, 4);
    add(egg(ax - 0.27, v - 0.96, h - 0.19, 0.115, 0.115, 0.1), 5);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#1a171a' } });

// --- ARKEYS: DV-02, MN-03, FO-03, SC-03 and KR-03 ---------------------------------------------------------
// Helmets that lie on their backs on a block of panels and pipes, looking up at the typist.

const arkeysBed = (x, y, z, m) => {
  add(smax(cap(x, y, z, 0.93, 0.02, 0, 1.12), (z - 0.6) * C - y * S - 0.02, 0.05), m);
  if (dist() > 0.12) return;
  // Raised plates of uneven length, in rows.
  const top = z > 1.05 || (z - 0.6) * C - y * S > -0.04, p = abs(x) > abs(y) && !top ? y : x, q = top ? y : z, j = floor(q * 5.2 + 0.3), k = p * 2.6 + 0.37 * j, i = floor(k);
  const e = max(abs(k - i - 0.5) * 2 - 0.84, (abs(q * 5.2 + 0.3 - j - 0.5) * 2 - 0.7) * 0.6);
  swell(0.055 * (0.35 + noise(i * 5.7, j * 3.9, 1, 4)) * smooth(0.12, -0.08, e));
};

const DV02_OPENING = [-0.4, 0.33, 0.04, 0.35, 0.12, 0.4, 0.32, 0.42, 0.5, 0.34, 0.62, 0.1, 0.74, -0.24, 0.9, -1.1, -0.4, -1.1];
const DV02_GRILLE = [0, -0.02, 0.06, -0.04, 0.4, -0.58, 0, -0.58];

// A dome that opens into a wide bell, with round glasses, a long triangle of a grille and a tray of mesh for a chin.
model('85e9f212', 'ARKEYS', 'DV-02', 'body base face eye grille hollow', { base: 'body', face: 'body', eye: 'face', grille: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  arkeysBed(x, y, z, 1);
  if (n < -0.55) return dist();
  const w = v > 0.45 ? 0.66 : 0.66 + 0.39 * (0.45 - v), o = poly(ax, v, DV02_OPENING);
  let h = egg(x, v - 0.5, n - 0.02, 0.67, 0.66, 0.68);
  h = smin(h, smax(smax((ax - w) * 0.92, smax(v - 0.5, -0.8 - v, 0.08), 0.1), abs(n - 0.02) - 0.36, 0.26), 0.1);
  h = smax(h, -max(o, 0.02 - n), 0.05);
  add(h, 0);
  if (n > 0 && o < 0.03 && n < 0.06) paint(-1, 5);
  if (n > 0) {
    // The ridge over the dome ends in a point between the eyes.
    if (v > 0.3) { const s = 0.075 + 0.06 * (v - 0.35); raise(max(ax - s, 0.33 - v), 0.05, 0, 0.02); carve(max(abs(ax - s - 0.03) - 0.018, 0.34 - v, 0.2 - n), 0.015, 5); }
    if (o < 0.12) {
      add(egg(x, v + 0.1, n - 0.04, 0.58, 0.6, 0.4), 2);
      melt(smax(poly(ax, v, [-0.4, 0.1, 0.56, 0.0, 0.58, -0.2, 0.46, -0.66, -0.4, -0.66]), abs(n - 0.14) - 0.26, 0.12), 0.08, 2);
      melt(tube(x, v, n, [0, 0.3, 0.4, 0.07, 0, 0.12, 0.5, 0.08, 0, 0.0, 0.6, 0.1]), 0.07, 2);
      // Bulging glasses in deep sockets.
      carve(egg(ax - 0.33, v - 0.12, n - 0.5, 0.24, 0.2, 0.17), 0.03, 5);
      add(egg(ax - 0.33, v - 0.11, n - 0.4, 0.195, 0.155, 0.13), 3);
      melt(limb(ax, v, n, 0.06, 0.0, 0.6, 0.45, -0.58, 0.47, 0.075, 0.06), 0.04, 2);
      const g = poly(ax, v, DV02_GRILLE);
      if (g < 0.1) {
        carve(max(g, 0.34 - n), 0.02, 5);
        add(max(g, abs(every(x, 7, 0.108)) - 0.025, abs(n - 0.42 - 0.14 * (v + 0.58)) - 0.08), 4);
      }
      add(limb(x, v, n, -0.46, -0.63, 0.45, 0.46, -0.63, 0.45, 0.05), 2);
      // Mesh chin, and two rods that end in balls.
      add(smax(poly(ax, v, [-0.4, -0.66, 0.5, -0.66, 0.38, -0.98, -0.4, -0.98]), abs(n - 0.12) - 0.26, 0.05), 2);
      if (dist() < 0.04 && v < -0.7 && v > -0.95 && ax < 0.38) carve(max(abs(every(x, 9, 0.085)) - 0.022, abs(every(v + 0.82, 4, 0.062)) - 0.016, 0.33 - n), 0.01, 5);
      add(limb(ax, v, n, 0.64, -0.26, 0.32, 0.51, -0.6, 0.45, 0.042, 0.045), 2);
      add(ball(ax - 0.49, v + 0.63, n - 0.47, 0.085), 2);
    }
  }
  return dist();
}, { step: 0.6 });

// The bounty hunter: a smooth dome, a T of black glass and hollow cheeks.
const MN03_BAR = [0, 0.18, 0.76, 0.18, 0.76, 0.1, 0.135, -0.03, 0, -0.03];

model('6a53df85', 'ARKEYS', 'MN-03', 'body base visor ear', { base: 'body', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  arkeysBed(x, y, z, 1);
  if (n < -0.55) return dist();
  const tube2 = (((ax / (0.84 + 0.04 * v)) ** 2.6 + (abs(n) / 0.6) ** 2.6) ** 0.385 - 1) * 0.58;
  add(egg(x, v - 0.24, n, 0.85, 0.86, 0.67), 0);
  // Cheeks fall away behind a curved edge and rise again towards the ears.
  const d = ax - 0.25 - 0.47 * Math.exp(4 * min(v, 0));
  const hollow = n > 0 && v < 0.1 ? 0.17 * smooth(0, 0.05, d) * (1 - 0.65 * smooth(0.08, 0.4, d)) * smooth(0.06, -0.06, v) : 0;
  add(smax((tube2 + hollow) * 0.9, max(v - 0.3, -1.08 + 0.24 * ax - v), 0.05), 0);
  add(smax(tube2 - 0.035, abs(v - 0.235) - 0.04, 0.03), 0);
  if (n > 0) {
    if (v > 0.25) raise(max(ax - 0.06, 0.28 - v), 0.035, 0, 0.03);
    sink(min(poly(ax, v, MN03_BAR), rect(ax, v + 0.6, 0.125, 0.62)), 0.09, 2, 0.02);
  }
  // Ear pieces: a plate with a smaller one on it.
  add(box(ax - 0.86, v - 0.06, n - 0.06, 0.07, 0.21, 0.16, 0.03), 3);
  add(box(ax - 0.91, v - 0.02, n - 0.06, 0.07, 0.11, 0.1, 0.03), 3);
  return dist();
}, { step: 0.6, defaults: { visor: '#161417' } });

// The newer trooper: a black frame runs round the eyes and mouth in one line, and the chin is wide.
const FO03_FRAME = [-0.4, 0.4, 0.8, 0.4, 0.79, 0.18, 0.72, 0.04, 0.75, -0.2, 0.55, -0.6, 0.44, -0.58, 0.28, -0.44, 0.1, -0.35, -0.4, -0.34];
const FO03_PLATE = [0, 0.34, 0.09, 0.31, 0.3, 0.13, 0.54, 0.04, 0.64, -0.06, 0.62, -0.24, 0.51, -0.47, 0.43, -0.46, 0.28, -0.32, 0.1, -0.23, 0, -0.22];

model('a53f89f1', 'ARKEYS', 'FO-03', 'body base eye band vent bolt', { base: 'body', band: 'eye', vent: 'band', bolt: 'vent' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  arkeysBed(x, y, z, 1);
  if (n < -0.55) return dist();
  add(egg(x, v - 0.4, n - 0.02, 0.82, 0.76, 0.72), 0);
  melt(egg(x, v + 0.2, n - 0.0, 0.88, 0.8, 0.62), 0.05, 0);
  // Jaw: wide, lower than the mouth and pushed forward.
  melt(tube(ax, v, n, [0.8, 0.1, 0.1, 0.1, 0.84, -0.3, 0.16, 0.16, 0.74, -0.7, 0.24, 0.2]), 0.08, 0);
  melt(smax(egg(x, v + 0.62, n - 0.2, 0.86, 0.52, 0.44), -1.08 - v, 0.1), 0.08, 0);
  if (n > 0) {
    melt(limb(x, v, n, 0, 0.26, 0.5, 0, -0.18, 0.6, 0.12, 0.14), 0.16, 0);
    melt(limb(ax, v, n, 0.0, -0.62, 0.62, 0.4, -0.74, 0.5, 0.1, 0.1), 0.14, 0);
    const f = poly(ax, v, FO03_FRAME), p = poly(ax, v, FO03_PLATE);
    if (f < 0.1) sink(max(f, 0.012 - p), 0.075, 3, 0.02);
    paint(max(f + 0.05, 0.05 - p, 0.1 - v), 2);
    // Slots on the jaw, and a bolt on one side only.
    paint(max(abs(ax - 0.83 + 0.1 * (v + 0.42)) - 0.09, abs(every(v + 0.42 - 0.35 * (ax - 0.83), 5, 0.07)) - 0.018), 4);
    const b = hypot(x - 0.6, v + 0.8);
    if (b < 0.14) { carve(max(abs(b - 0.06) - 0.022, 0.2 - n), 0.01, 5); }
  }
  // The edge of the dome sits on a black band.
  add(smax(egg(x, v - 0.4, n - 0.02, 0.835, 0.775, 0.745), abs(v - 0.41) - 0.045, 0.02), 3);
  return dist();
}, { step: 0.6 });

// The scout: a big hinged visor frame stands round the face like an open door.
const SC03_JAW = [-0.4, 0.5, 0.64, 0.4, 0.68, -0.4, 0.62, -0.64, 0.3, -1.14, -0.4, -1.14];
const SC03_LENS = [0, 0.12, 0.5, 0.12, 0.57, 0.04, 0.48, -0.28, 0.38, -0.36, 0.22, -0.17, 0.13, -0.09, 0, -0.07];

model('47e92ebb', 'ARKEYS', 'SC-03', 'body base face eye slot pipe', { base: 'body', face: 'body', pipe: 'slot' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  arkeysBed(x, y, z, 1);
  if (n < -0.55) return dist();
  add(smax(egg(x, v - 0.45, n - 0.0, 0.74, 0.66, 0.68), 0.4 - v, 0.04), 0);
  add(egg(ax - 0.93, v + 0.12, n - 0.04, 0.14, 0.3, 0.3), 0);
  // The face, far back under the frame, runs down to a pointed muzzle.
  add(smax(poly(ax, v, SC03_JAW), abs(n) - 0.34 + 0.2 * ax * ax, 0.1), 2);
  if (n > 0) {
    melt(tube(x, v, n, [0, -0.2, 0.3, 0.2, 0, -0.55, 0.4, 0.24, 0, -0.95, 0.42, 0.22]), 0.1, 0);
    melt(limb(ax, v, n, 0.2, -0.5, 0.3, 0.6, -0.66, 0.16, 0.12, 0.08), 0.08, 0);
    sink(poly(ax, v, SC03_LENS), 0.06, 3, 0.02);
    if (v < -0.36 && material() === 2) paint(-1, 0);
    paint(max(abs(every(x, 3, 0.09)) - 0.024, abs(v - 0.23) - 0.08), 4);
    paint(max(hypot(every(x, 3, 0.09), v + 0.24) - 0.03, 0.3 - n), 4);
    const c = smax(ax - 0.135, v + 0.46, 0.14);
    if (c < 0.1) {
      carve(max(c, 0.42 - n), 0.02, 4);
      add(box(x, every(v + 0.84, 3, 0.2), n - 0.48, 0.075, 0.075, 0.09, 0.03), 5);
    }
  }
  // The frame: a deep brow and two straight sides.
  const f = smax(rect(x, v + 0.06, 0.92, 0.7, 0.18), -smax(ax - 0.7, v - 0.4, 0.1), 0.03);
  add(smax(f, abs(n - 0.26) - 0.48 + 0.34 * ax * ax, 0.06), 0);
  return dist();
}, { step: 0.6 });

// The dark knight: ribbed silver round the eyes, scratched cheeks, a heavy black muzzle.
const KR03_HOLE = [-0.4, 0.33, 0.52, 0.33, 0.68, 0.22, 0.73, 0.0, 0.6, -0.6, 0.5, -1.2, -0.4, -1.2];
const KR03_CHEEK = [0.24, 0.0, 0.46, -0.04, 0.72, 0.05, 0.68, -0.24, 0.54, -0.46, 0.38, -0.26];
const KR03_MASK = [-0.35, -0.26, 0.35, -0.26, 0.6, -0.44, 0.58, -0.62, 0.4, -1.1, 0, -1.13, -0.4, -1.1];

model('ffdcc202', 'ARKEYS', 'KR-03', 'body base rim eye cheek mask gap', { base: 'body', cheek: 'rim', mask: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  arkeysBed(x, y, z, 1);
  if (n < -0.55) return dist();
  add(smax(egg(x, v - 0.4, n - 0.0, 0.84, 0.69, 0.66), 0.38 - v, 0.04), 0);
  add(egg(x, v + 0.1, n - 0.02, 0.78, 0.8, 0.42), 6);
  if (n > -0.1) {
    const o = poly(ax, v, KR03_HOLE);
    // Ribs that follow the edge of the opening; wide on the brow, narrow at the jaw.
    const r = o / (0.23 + 0.07 * smooth(0.1, 0.4, v) - 0.08 * smooth(0, -0.7, v));
    add(smax(smax(abs(r - 0.5) * 0.2 - 0.1, abs(n - 0.24) - 0.48 + 0.34 * ax * ax, 0.05), -0.72 - v, 0.04), 2);
    if (dist() < 0.05 && material() === 2 && n > 0) { const g = abs(r * 3 - floor(r * 3) - 0.5) * 2; swell(-0.02 * smooth(0.5, 0.9, g)); if (g > 0.62) paint(-1, 6); }
    if (o < 0.1 && n > 0) {
      add(smax(rect(x, v - 0.14, 0.62, 0.14, 0.08), n - 0.52 + 0.2 * x * x, 0.06), 3);
      add(smax(poly(ax, v, KR03_CHEEK), n - 0.5 + 0.2 * x * x, 0.04), 4);
      if (material() === 4) paint(min(disc(ax - 0.47, v + 0.08, 0.05, 0.035), disc(ax - 0.58, v + 0.02, 0.035), disc(ax - 0.6, v + 0.19, 0.045, 0.06), disc(ax - 0.47, v + 0.24, 0.035, 0.05)), 6);
    }
    // Ridged nose over the muzzle.
    add(smax(poly(ax, v, [-0.18, 0.07, 0.18, 0.07, 0.36, -0.3, -0.36, -0.3]), n - 0.6 + 0.5 * x * x, 0.05), 5);
    if (v > -0.24 && v < 0.0) carve(max(abs(every(v + 0.14, 3, 0.065)) - 0.012, ax - 0.27, 0.45 - n), 0.01, 6);
    add(smax(poly(ax, v, KR03_MASK), n - 0.68 + 0.45 * x * x + 0.12 * (v + 0.6) * (v + 0.6), 0.09), 5);
    carve(max(rect(x + 0.23, v + 0.9, 0.09, 0.02), 0.3 - n), 0.01, 6);
  }
  return dist();
}, { step: 0.6, defaults: { gap: '#141316' } });

// --- Fraktal Kaps: Fraktal Blank (DSA) ----------------------------------------------------------------------
// A plain key in the DSA shape: low, the same on all sides, with a round bowl in the top.

model('d96d488f', 'Fraktal Kaps', 'Fraktal Blank (DSA)', 'body', {}, (x, y, z) => {
  const t = clamp(z / 0.86), w = 1 - 0.36 * t ** 1.35, r = 0.11 + 0.07 * t, p = abs(x) - w + r, q = abs(y) - w + r;
  begin();
  add(smax(smax((hypot(max(p, 0), max(q, 0)) + min(max(p, q), 0) - r) * 0.86, z - 0.76 - 0.13 * (x * x + y * y), 0.06), -z, 0.04), 0);
  return dist();
}, { step: 0.85 });

// --- Fraktal Kaps: Zouwu (v1) ---------------------------------------------------------------------------------
// The first beast: a square block of fur whose whole top is a roaring face, with a heart for a nose, fat
// whisker pads over two rows of crooked teeth, and a forked tongue hanging over the edge.

const zouwuHeart = (ax, v) => smin(disc(ax - 0.125, v - 0.34, 0.135, 0.12), poly(ax, v, [0, 0.4, 0.2, 0.36, 0.24, 0.28, 0, 0.06]), 0.05);
const ZOUWU_BROW = [0.13, 0.4, 0.5, 0.085, 0.3, 0.6, 0.46, 0.1, 0.5, 0.76, 0.34, 0.1, 0.7, 0.72, 0.26, 0.09, 0.81, 0.54, 0.22, 0.08, 0.82, 0.34, 0.2, 0.05];

model('bcf3a3ec', 'Fraktal Kaps', 'Zouwu (v1)', 'body brow eye nose pad mouth tooth tongue', { brow: 'body', eye: 'brow', nose: 'brow', pad: 'brow', tooth: 'brow', tongue: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.1, 1.14, 0.1, 0.14), 0);
  // Coarse fur, combed outwards from the nose and broken into short tufts.
  if (dist() < 0.14) {
    const a = atan2(v - 0.1, x), r = hypot(x, v - 0.1), e = n > 0.0 ? 0 : (n + 1) * 3;
    swell((0.026 * sin(a * 34 + 5 * noise(r * 6, a * 2, e, 7)) * (0.5 + noise(a * 7, r * 10, e, 3)) + 0.09 * (noise(x * 8, y * 8, z * 8, 5) - 0.45)) * clamp(r * 2.2 - 0.6));
  }
  if (n > -0.3) {
    melt(egg(x, v - 0.2, n - 0.0, 0.7, 0.56, 0.36), 0.1, 0);
    if (dist() < 0.05 && v > 0.42 && ax < 0.34) swell(0.02 * sin(x * 50 / (0.6 + v)));
    // Eyes with a ring pressed in, under brows that climb steeply from the nose and curl down outside.
    carve(egg(ax - 0.52, v - 0.45, n - 0.42, 0.21, 0.17, 0.18), 0.05, 0);
    add(egg(ax - 0.51, v - 0.44, n - 0.26, 0.145, 0.13, 0.12), 2);
    if (n > 0.3) { const q = hypot(ax - 0.5, v - 0.44); carve(max(abs(q - 0.075) - 0.014, 0.2 - n), 0.01, 0); }
    add(tube(ax, v, n, ZOUWU_BROW), 1);
    // Whisker pads and the heart, which has a raised edge.
    add(egg(ax - 0.38, v - 0.04, n - 0.34, 0.37, 0.205, 0.26), 4);
    carve(min(ball(ax - 0.36, v - 0.02, n - 0.58, 0.028), ball(ax - 0.46, v - 0.05, n - 0.57, 0.028), ball(ax - 0.44, v + 0.05, n - 0.57, 0.028)), 0.01, 5);
    const h = zouwuHeart(ax * 0.86, 0.22 + (v - 0.22) * 0.86);
    add(smax(h, abs(n - 0.4) - 0.22, 0.05), 3);
    carve(max(h + 0.055, 0.52 - n), 0.02, 3);
    // Mouth, with a crooked row of teeth above and short ones along the jaw.
    const m = poly(ax, v, [0, -0.14, 0.62, -0.24, 0.6, -0.36, 0.3, -0.95, 0, -1.0]);
    if (m < 0.2) {
      add(smax(m - 0.07, abs(n - 0.1) - 0.24, 0.08), 0);
      carve(max(m, 0.16 - n), 0.03, 5);
      const i = round(x / 0.115), t = x - i * 0.115;
      if (abs(i) < 6) add(box(t, v + 0.18 + 0.2 * x * x + 0.015 * sin(i * 7), n - 0.4, 0.047, 0.075 + 0.02 * sin(i * 4.1), 0.09, 0.03), 6);
      const s = (0.58 - ax) * 0.5 + (-0.4 - v) * 0.86, q = (0.58 - ax) * 0.86 - (-0.4 - v) * 0.5;
      if (s > -0.08 && s < 0.5) add(box(every(s - 0.2, 4, 0.115), q - 0.05, n - 0.3, 0.043, 0.075, 0.07, 0.025), 6);
    }
    add(tube(abs(x), v, n, [0.13, -0.44, 0.28, 0.13, 0.135, -0.68, 0.44, 0.15, 0.13, -0.9, 0.4, 0.145, 0.12, -1.0, 0.28, 0.12]), 7);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Fraktal Kaps: Aweigh! (SA) -------------------------------------------------------------------------------
// An anchor caught in clear resin on a tall key. The walls bend the light: the anchor shows again, squeezed, in the
// right side, and the curve of its arms once more along the front.

const aweighKey = (x, y, z, tx, ty, h, tip, lean, corner, edge, bowl, bulge) => {
  const q = clamp(z / h), t = q ** bulge, r = 0.1 + (corner - 0.1) * q, w = y - lean * t;
  const a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  return smax(smax((hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.9, (z - h - tip * w - bowl * (x * x + w * w)) * 0.95, edge), -z, 0.04);
};
const AWEIGH_BARB = [0.38, -0.2, 0.68, 0.06, 0.76, -0.34, 0.56, -0.4];
const AWEIGH_BENT_BARB = [-0.5, 0.86, -0.3, 0.7, -0.02, 0.84, -0.2, 0.96];
const aweighSaAnchor = (u, w) => {
  const au = abs(u);
  return min(abs(hypot(u, w - 0.55) - 0.135) - 0.062, line(au, w, 0, 0.25, 0.34, 0.25, 0.055), disc(au - 0.38, w - 0.25, 0.085), line(u, w, 0, 0.42, 0, -0.5, 0.08),
    max(abs(hypot(u, w + 0.0) - 0.6) - 0.095, w + 0.2), poly(au, w, AWEIGH_BARB), poly(au, w, [0, -0.78, 0.12, -0.62, 0, -0.52]));
};

model('d05fe199', 'Fraktal Kaps', 'Aweigh! (SA)', 'body anchor shell', { shell: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(aweighKey(x, y, z, 0.62, 0.64, 1.28, 0.07, 0.06, 0.24, 0.1, 0.12, 1.55), 0);
  if (dist() < 0.2 && z > 0.4) {
    const w = y - 0.06, t = rect(x, w, 0.55, 0.57, 0.16), top = 1.24 + 0.07 * w;
    // Clear resin round the shoulders; the picture lies in the top.
    paint(max(0.98 - z, t < 0 ? 9 : -1), 2);
    raise(max(aweighSaAnchor(x * 1.3, w * 1.27), t - 0.02, top - 0.16 - z), 0.035, 1, 0.02);
    if (t > 0.03) {
      if (y < -0.4 && -y > ax) paint(max(abs(z - 1.0 - 0.26 * x * x) - 0.062 + 0.03 * ax, ax - 0.58), 1);
      else if (ax > 0.5) paint(min(max(abs(z - 1.13) - 0.035, abs(w) - 0.42), line(w, z, 0.2, 1.12, 0.2, 0.86, 0.05), disc(w - 0.2, z - 0.84, 0.085, 0.075), line(w, z, -0.46, 1.1, -0.34, 0.86, 0.07), poly(w, z, AWEIGH_BENT_BARB)), 1);
    }
  }
  return dist();
}, { step: 0.7 });

// --- Fraktal Kaps: Sunken Ankura ----------------------------------------------------------------------------------
// A stocky anchor with short square arms and arrowheads for flukes, let into the top at a slant.

const ankuraKey = (x, y, z) => aweighKey(x, y, z, 0.72, 0.74, 1.04, 0.06, 0.05, 0.16, 0.07, 0.02, 1);
const ANKURA_ARM = [0, -0.17, 0.26, -0.08, 0.48, -0.06, 0.62, 0.32, 0.24, 0.38, 0.33, 0.19, 0.08, 0.1, 0, 0.1];
const ankuraShape = (u, w) => min(max(hypot(u, w - 1.12) - 0.18, 0.065 - hypot(u, w - 1.13)), line(u, w, 0, 0.98, 0, 0, 0.095), rect(u, w - 0.7, 0.35, 0.085, 0.02), poly(abs(u), w, ANKURA_ARM));

model('6b47520b', 'Fraktal Kaps', 'Sunken Ankura', 'body anchor', { }, (x, y, z) => {
  begin();
  add(ankuraKey(x, y, z), 0);
  if (z > 0.9 && dist() < 0.1) {
    const p = x + 0.08, q = y + 0.42, u = p * 0.92 - q * 0.39, w = q * 0.92 + p * 0.39;
    raise(max(ankuraShape(u, w), rect(x, y - 0.06, 0.7, 0.72, 0.1)), 0.03, 1, 0.02);
  }
  return dist();
}, { step: 0.75 });

// --- Fraktal Kaps: Tree of Life (KAT) -------------------------------------------------------------------------
// A tree caught in clear resin: its leafy crown lies in the small top, the trunk bends down over the front edge,
// and rows of zigzag run round the core below.

const treeKatKey = (x, y, z, tx, ty, h, tip, lean, corner, edge, dish, bulge = 1) => {
  const q = clamp(z / h), t = bulge === 1 ? q : q ** bulge, r = 0.1 + (corner - 0.1) * q, w = y - lean * t;
  const a = abs(x) - 1 - (tx - 1) * t + r, b = abs(w) - 1 - (ty - 1) * t + r;
  const side = (hypot(max(a, 0), max(b, 0)) + min(max(a, b), 0) - r) * 0.92, u = x / tx;
  return smax(smax(side, (z - h - tip * w + dish * (1 - min(1, u * u))) * 0.97, edge), -z, 0.04);
};

const TREEKAT_VEINS = [[0, -0.5, 0, 0.1, 0.0, 0.52], [0.0, -0.34, 0.14, -0.12, 0.31, 0.08], [0.0, -0.14, 0.12, 0.08, 0.24, 0.3], [0.0, 0.08, 0.08, 0.26, 0.13, 0.46]];
const treeKatCrown = (u, w) => smin(disc(u, w - 0.07, 0.41 - 0.14 * w, 0.6), line(u, w, 0, -0.3, 0, -0.7, 0.1), 0.12);

model('a2389c02', 'Fraktal Kaps', 'Tree of Life (KAT)', 'body tree vein zig shell', { tree: 'body', vein: 'tree', zig: 'body', shell: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(treeKatKey(x, y, z, 0.62, 0.64, 1.02, 0.05, 0.08, 0.24, 0.1, 0, 1.7), 0);
  if (dist() > 0.2) return dist();
  const w = y - 0.08, t = rect(x, w, 0.58, 0.61, 0.2);
  // Zigzag cut into the walls, row over row, under the clear shoulders.
  if (z < 0.8) {
    const a = ax > abs(w) ? y : x, f = (a + 4.1) / 0.36, g = abs(f - floor(f) - 0.5) * 2, q = (z - 0.2 * g + 1) / 0.29, k = abs(q - round(q)) * 0.29;
    if (z > 0.12 && z < 0.74) carve(max(0.05 - k, -dist() - 0.03, 0.1 - z, z - 0.72), 0.015, 3);
  }
  paint(max(0.78 + 0.04 * sin(x * 4) - z, 0.03 - t), 4);
  if (z > 0.3) {
    raise(max(treeKatCrown(x, w), 0.86 - z), 0.075, 1, 0.04);
    if (z > 0.86) for (const p of TREEKAT_VEINS) sink(max(min(line(ax, w, p[0], p[1], p[2], p[3], 0.017), line(ax, w, p[2], p[3], p[4], p[5], 0.015)), treeKatCrown(x, w) + 0.04), 0.04, 2, 0.02);
    if (z > 0.86 && treeKatCrown(x, w) < -0.06) { const a = every(ax - 0.2 - 0.1 * w, 3, 0.115), b = w * 9 + ax * 4, c = (b - round(b)) / 9; if (hypot(a, c) < 0.028) swell(-0.02); }
    // The trunk, bent by the edge of the resin, with two roots at its foot.
    if (y < 0) {
      raise(max(abs(x) - 0.1 - 0.12 * smooth(0.74, 0.5, z), 0.5 - z - 0.3 * ax), 0.05, 1, 0.03);
    }
    // Seen again, squeezed, through the side.
    if (ax > 0.62 && t > 0.03) paint(max(abs(z - 0.79 + 0.05 * y) - 0.055, abs(y - 0.12) - 0.42), 1);
  }
  return dist();
}, { step: 0.6 });

// --- Fraktal Kaps: Mortem (SA) ------------------------------------------------------------------------------------
// Skull and crossbones under the clear top of a tall key. The edge bends the light, so half of the skull is seen
// a second time in the right wall.

model('7d5ed9be', 'Fraktal Kaps', 'Mortem (SA)', 'body shell skull socket bone', { shell: 'body', bone: 'skull' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(treeKatKey(x, y, z, 0.68, 0.7, 1.24, 0.06, 0.06, 0.16, 0.09, 0.03), 0);
  paint(z - 0.07, 1);
  if (z > 0.1 && dist() < 0.3) {
    const w = y - 0.08, t = rect(x, w, 0.6, 0.62, 0.12), top = 1.215 + 0.06 * w, h = z - top;
    // A clear border runs round the top and down the corners.
    paint(max(0.02 - t, 1.1 - z), 1);
    paint(max(abs(ax - abs(y - 0.05 * z)) - 0.05, z - 1.12), 1);
    if (h > -0.12) {
      const s = w > 0.12 ? 1 : -1, p = ax - 0.46, q = s * (w - 0.12) - 0.35, a = (p + q) * 0.707, b = (p - q) * 0.707;
      add(smax(min(disc(a - 0.03, abs(b) - 0.075, 0.09), rect(a + 0.14, b, 0.16, 0.055, 0.04)), abs(h) - 0.045, 0.04), 4);
      const k = w - 0.16;
      add(egg(x, k - 0.05, h + 0.06, 0.34, 0.29, 0.17), 2);
      melt(box(x, k + 0.23, h + 0.02, 0.19, 0.11, 0.09, 0.05), 0.06, 2);
      melt(egg(ax - 0.22, k + 0.1, h + 0.03, 0.12, 0.1, 0.09), 0.05, 2);
      carve(egg(ax - 0.15, k + 0.01, h - 0.08, 0.11, 0.12, 0.1), 0.02, 3);
      carve(max(poly(ax, k + 0.16, [0, 0.06, 0.055, -0.03, 0.03, -0.05, 0, -0.02]), 0.03 - h), 0.01, 3);
      if (k < -0.22) carve(max(abs(every(x, 3, 0.115)) - 0.014, 0.03 - h), 0.01, 3);
    } else if (x > 0.6 && t > 0) {
      paint(disc(y - 0.24, z - 0.93, 0.3, 0.22), 2);
      paint(disc(y - 0.26, z - 0.88, 0.12, 0.09), 3);
      paint(min(line(y, z, 0.55, 0.95, 0.6, 0.72, 0.05), disc(y - 0.54, z - 0.66, 0.06), disc(y - 0.67, z - 0.68, 0.06)), 4);
      paint(min(line(y, z, -0.2, 1.0, -0.26, 0.74, 0.06), disc(y + 0.34, z - 0.68, 0.075), disc(y + 0.2, z - 0.66, 0.075)), 4);
    }
  }
  return dist();
}, { step: 0.75, defaults: { socket: '#2a1a1e' } });

// --- Fraktal Kaps: Dragonscale Aweigh! -------------------------------------------------------------------------------
// The woven dragonscale top laid over an anchor: bars and gaps break up its outline, and the arms show once more in the front.

const SCALEAWEIGH_FLUKE = [0.4, -0.2, 0.62, 0.02, 0.7, -0.32, 0.55, -0.36];
const scaleAweighAnchor = (u, w, r) => {
  const au = abs(u);
  return min(abs(hypot(u, w - 0.52) - 0.12) - r * 0.85, line(au, w, 0, 0.25, 0.28, 0.25, r * 0.85), disc(au - 0.3, w - 0.25, r * 1.25), line(u, w, 0, 0.42, 0, -0.5, r),
    max(abs(hypot(u, w + 0.02) - 0.56) - r * 1.2, w + 0.18), poly(au, w, SCALEAWEIGH_FLUKE));
};

model('8d748108', 'Fraktal Kaps', 'Dragonscale Aweigh!', 'body scale pit bar anchor ghost', { scale: 'body', pit: 'scale', bar: 'anchor', ghost: 'body' }, (x, y, z) => {
  begin();
  add(treeKatKey(x, y, z, 0.74, 0.76, 1.0, 0.05, 0.05, 0.12, 0.05, 0.02), 0);
  if (z > 0.6 && dist() < 0.1) {
    const w = y - 0.05, edge = rect(x, w, 0.73, 0.75, 0.1);
    if (z > 0.86 && edge < 0.02) {
      // Two sets of bars woven crosswise, with square gaps between them; each bar shifts the picture below it a little.
      const a = (x + w) * 0.707 / 0.24, b = (x - w) * 0.707 / 0.24, i = floor(a), j = floor(b), p = a - i - 0.5, q = b - j - 0.5, gap = max(abs(p), abs(q)) * 0.24 - 0.07;
      const o = (i + j) & 1 ? 0.02 : -0.02, cu = (i + j + 1) * 0.1697, cw = (i - j) * 0.1697;
      paint(-1, scaleAweighAnchor(x * 1.04 + o, w * 1.04 + 0.02 - o, 0.085) < 0 ? 3 : 1);
      if (abs(cu) < 0.66 && abs(cw) < 0.68) carve(max(gap, 0.945 + 0.05 * w - z), 0.012, scaleAweighAnchor(cu * 1.04, cw * 1.04 + 0.02, 0.095) < 0.02 ? 4 : 2);
      // Seams where one bar dives under the next.
      if (gap > 0.02) { const u = abs(p) > 0.3 && ((i + round(p + 0.5) + j) & 1) ? abs(abs(q) - 0.36) : abs(q) > 0.3 && !((i + j + round(q + 0.5)) & 1) ? abs(abs(p) - 0.36) : 9; if (u < 0.09) swell(-0.009); }
    } else if (y < -0.5) paint(max(abs(z - 0.8 - 0.22 * x * x) - 0.075 + 0.05 * abs(x), abs(x) - 0.62), 5);
  }
  return dist();
}, { step: 0.7 });

// --- ALMONDcaps: Glibi ----------------------------------------------------------------------------------------
// A face crammed into a round-cornered window: blank white eyes in baggy lids, a boxer's nose, painted cheeks
// and a great pair of lips around the few teeth that are left.

const GLIBI_UPPER = [-0.54, -0.5, 0.3, 0.05, -0.26, -0.36, 0.37, 0.11, -0.02, -0.28, 0.41, 0.12, 0.07, -0.33, 0.41, 0.1, 0.16, -0.27, 0.41, 0.12, 0.38, -0.35, 0.36, 0.11, 0.62, -0.46, 0.28, 0.05];
const GLIBI_LOWER = [-0.54, -0.5, 0.3, 0.05, -0.34, -0.7, 0.36, 0.11, -0.1, -0.83, 0.39, 0.14, 0.18, -0.83, 0.39, 0.14, 0.42, -0.69, 0.36, 0.11, 0.62, -0.46, 0.28, 0.05];

model('3474b8de', 'ALMONDcaps', 'Glibi', 'body face eye lip mouth tooth gold blush', { }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, e = x + (x < 0 ? 0.6 : -0.66), ev = v - (x < 0 ? 0.14 : 0.2), u = x - 0.06;
  begin();
  add(wedge(x, y, z, 0.95, 0.16, 1.2, 0.14, 0.2), 0);
  if (n > -0.2) {
    const d = rect(x, v + 0.1, 0.92, 0.95, 0.42);
    add(smax(egg(x, v + 0.12, n + 0.02, 1.04, 1.08, 0.36), d + 0.02, 0.03), 1);
    add(hypot(d, n - 0.18) - 0.075, 0);
    if (d < 0) {
      // Forehead creases, bridge and a broad flat nose.
      melt(limb(u, v, n, 0, 0.5, 0.28, 0, 0.12, 0.38, 0.13, 0.15), 0.12, 1);
      melt(egg(u, v - 0.07, n - 0.44, 0.22, 0.17, 0.17), 0.06, 1);
      melt(egg(abs(u) - 0.28, v - 0.04, n - 0.38, 0.14, 0.13, 0.14), 0.05, 1);
      carve(egg(abs(u) - 0.14, v + 0.09, n - 0.46, 0.07, 0.035, 0.07), 0.02, 4);
      carve(limb(abs(u), v, n, 0.12, 0.42, 0.38, 0.09, 0.66, 0.34, 0.03, 0.02), 0.05, 1);
      // Eyes, lids and the bags under them.
      carve(egg(e, ev, n - 0.38, 0.2, 0.12, 0.12), 0.05, 1);
      add(ball(e, ev, n - 0.33, 0.15), 2);
      const o = x < 0 ? -e : e;
      melt(tube(o, ev, n, [-0.28, -0.02, 0.38, 0.035, -0.1, 0.11, 0.42, 0.045, 0.1, 0.16, 0.38, 0.045, 0.26, 0.06, 0.27, 0.035]), 0.03, 1);
      melt(tube(o, ev, n, [-0.28, -0.05, 0.38, 0.03, -0.1, -0.15, 0.41, 0.045, 0.1, -0.15, 0.38, 0.045, 0.27, 0.02, 0.26, 0.03]), 0.03, 1);
      melt(tube(o, ev, n, [-0.2, -0.17, 0.3, 0.03, 0.02, -0.25, 0.31, 0.04, 0.22, -0.16, 0.24, 0.03]), 0.06, 1);
      // Cheeks and mouth.
      paint(max(min(disc(x + 0.71, v + 0.48, 0.15, 0.21), disc(x - 0.74, v + 0.4, 0.14, 0.21)), 0.1 - n), 7);
      melt(egg(x - 0.05, v + 0.55, n - 0.16, 0.58, 0.42, 0.2), 0.12, 1);
      carve(egg(x - 0.05, v + 0.56, n - 0.42, 0.46, 0.2, 0.2), 0.03, 4);
      for (const [a, c, r] of [[-0.26, -0.55, 0.085], [0.14, -0.53, 0.085], [0.29, -0.53, 0.085]]) add(egg(x - a, v - c, n - 0.33, r, r * 1.05, 0.08), 5);
      add(egg(x + 0.09, v + 0.54, n - 0.35, 0.085, 0.09, 0.08), 6);
      add(tube(x, v, n, GLIBI_UPPER), 3);
      add(tube(x, v, n, GLIBI_LOWER), 3);
    }
  }
  return dist();
}, { step: 0.6, defaults: { mouth: '#16100f', eye: '#f6faf0', tooth: '#dfe3e2', gold: '#d8cc18' } });

// --- ALMONDcaps: Gypsy -----------------------------------------------------------------------------------------
// A round-cheeked woman under a wound turban with a brooch: slanting eyes, broad nose, full lips, and dark curls down both sides.

const GYPSY_HAIR = [
  [0.8, 0.18, 0.22, 0.07, 0.86, 0.0, 0.22, 0.075, 0.8, -0.22, 0.22, 0.075, 0.87, -0.44, 0.2, 0.08, 0.81, -0.64, 0.22, 0.065],
  [0.96, 0.06, 0.08, 0.075, 1.04, -0.14, 0.06, 0.075, 0.97, -0.34, 0.08, 0.08, 1.05, -0.54, 0.04, 0.075, 0.99, -0.72, 0.06, 0.06],
];
const gypsyHem = (x) => 0.5 - 0.52 * x * x;

model('e2ab4f8', 'ALMONDcaps', 'Gypsy', 'body turban ring gem brow eye pupil lip hair bead', {
  turban: 'body', ring: 'turban', gem: 'ring', brow: 'body', eye: 'body', pupil: 'eye', lip: 'body', hair: 'body', bead: 'hair',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.9, 0.3, 1.16, 0.06, 0.25), hypot(x, max(v + 0.2, 0)) - 1.08, 0.12), 8);
  if (dist() > 0.7) return dist() - 0.5;
  paint(gypsyHem(x) - v, 1);
  // Turban: folds that run in to the brooch.
  if (v > -0.35) {
    const hem = gypsyHem(x), t = (v - hem) / 0.56, b = smax(egg(x, v - 0.26, n + 0.1, 1.05, 0.76, 0.47), hem - v, 0.07);
    add(b - (b < 0.1 ? 0.022 * sin(t * 13 + 2.2 * ax) * smooth(0.1, 0.35, ax) : 0), 1);
  }
  if (n > -0.15) {
    add(egg(x, v + 0.3, n - 0.02, 0.84, 0.84, 0.4), 0);
    if (v < 0.5) {
      // Cheeks, chin and the nose.
      melt(egg(ax - 0.36, v + 0.4, n - 0.24, 0.27, 0.22, 0.16), 0.14, 0);
      melt(egg(x, v + 0.96, n - 0.2, 0.2, 0.13, 0.14), 0.1, 0);
      melt(limb(x, v, n, 0, 0.1, 0.36, 0, -0.26, 0.47, 0.065, 0.115), 0.09, 0);
      melt(egg(ax - 0.17, v + 0.32, n - 0.43, 0.11, 0.09, 0.1), 0.04, 0);
      carve(egg(ax - 0.09, v + 0.4, n - 0.5, 0.05, 0.03, 0.06), 0.02, 0);
      // Almond eyes, raised at the outer corner, between heavy lids.
      const p = ax - 0.42, q = v + 0.05 - 0.14 * p;
      carve(egg(p, q, n - 0.47, 0.25, 0.14, 0.1), 0.05, 0);
      add(egg(p, q, n - 0.32, 0.23, 0.14, 0.13), 5);
      paint(max(disc(x - (x < 0 ? -0.38 : 0.46), q - 0.01, 0.075), 0.3 - n), 6);
      melt(tube(p, q, n, [-0.23, -0.02, 0.38, 0.022, -0.06, 0.15, 0.42, 0.034, 0.12, 0.14, 0.37, 0.034, 0.27, 0.02, 0.27, 0.02]), 0.02, 0);
      melt(tube(p, q, n, [-0.21, -0.05, 0.38, 0.02, 0.0, -0.165, 0.41, 0.032, 0.16, -0.12, 0.35, 0.03, 0.27, 0.0, 0.27, 0.02]), 0.03, 0);
      add(tube(ax, v, n, [0.2, 0.2, 0.4, 0.05, 0.4, 0.27, 0.37, 0.06, 0.64, 0.18, 0.27, 0.04]), 4);
      // Lips with a sideways smile.
      const m = v + 0.66 - 0.09 * x;
      melt(tube(ax, m, n, [0, 0.06, 0.45, 0.075, 0.11, 0.09, 0.44, 0.07, 0.4, 0.0, 0.31, 0.025]), 0.02, 7);
      melt(tube(ax, m, n, [0, -0.09, 0.45, 0.09, 0.17, -0.08, 0.42, 0.08, 0.4, 0.0, 0.31, 0.025]), 0.015, 7);
      carve(tube(ax, m, n, [0, 0.0, 0.54, 0.03, 0.19, 0.0, 0.51, 0.028, 0.38, 0.02, 0.39, 0.025]), 0.02, 7);
    }
  }
  if (ax > 0.6 && v < 0.35) {
    for (const h of GYPSY_HAIR) add(tube(ax, v, n, h) - 0.014 * sin(v * 30 + ax * 14), 8);
    add(coil(ax - 0.8, v + 0.82, n - 0.17, 0.17, 1.7, 0.045), 8);
  }
  if (v < -0.8) for (const [a, c, h] of [[0.3, -1.05, 0.22], [0.52, -1.0, 0.2]]) add(hypot(hypot(ax - a, v - c) - 0.045, n - h) - 0.04, 9);
  // The brooch.
  add(ring(x, v - 0.74, n - 0.29, 0.155, 0.065), 2);
  add(egg(x, v - 0.74, n - 0.27, 0.14, 0.14, 0.09), 3);
  return dist();
}, { step: 0.6 });

// --- ALMONDcaps: Beezus -------------------------------------------------------------------------------------
// A cheerful bee: a big smooth head with bulging eyes and an open smile, a plaited wreath between two feelers,
// and a short body of three gathered rings with three pairs of stubby legs.

const beezusCollar = (x) => -0.24 + 0.2 * x * x;

model('9918a78f', 'ALMONDcaps', 'Beezus', 'body stripe collar mouth eye pupil wreath feeler leg wing', {
  stripe: 'body', collar: 'body', mouth: 'body', eye: 'body', pupil: 'eye', wreath: 'body', feeler: 'body', leg: 'feeler', wing: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.86, 0.3, 1.1, 0.12, 0.25), hypot(x, max(v + 0.1, 0)) - 0.9, 0.1), 0);
  // Gathered rings, drawn in between.
  if (v < 0.1) {
    const r = disc(x, n + 0.2, 0.98, 0.64);
    add(smax(disc(x, n + 0.2, 0.93, 0.59), abs(v + 0.66) - 0.46, 0.12), 0);
    for (const c of [-0.38, -0.71, -1.02]) {
      const b = smax(r, abs(v - c) - 0.125, 0.12);
      add(b < 0.06 ? b - 0.01 * sin(x * 44 + 2 * sin(v * 9)) : b, 1);
    }
    for (const [a, c, h] of [[0.6, -0.38, 0.32], [0.62, -0.7, 0.33], [0.58, -0.98, 0.34]]) {
      add(limb(ax, v, n, a - 0.04, c, h - 0.05, a + 0.08, c + 0.02, h + 0.12, 0.09, 0.115), 8);
    }
  }
  if (v > -0.5) {
    // Wings folded behind the head.
    const g = egg(ax - 1.0, v - 0.2, n + 0.02, 0.19, 0.44, 0.13);
    add(g - (g < 0.06 ? 0.014 * sin((v + ax) * 26) : 0), 9);
    const h = egg(x, v - 0.18, n + 0.02, 0.96, 0.74, 0.56), k = beezusCollar(x);
    add(smax(h, k - v, 0.03), 0);
    add(smax(egg(x, v - 0.12, n + 0.02, 1.03, 0.8, 0.63), abs(v - k) - 0.05, 0.03), 2);
    if (n > 0) {
      sink(smax(disc(x, v - 0.1, 0.34, 0.21), v - 0.21 - 0.4 * x * x, 0.05), 0.07, 3, 0.03);
      add(ball(ax - 0.77, v - 0.38, n - 0.27, 0.2), 4);
      paint(disc(ax - 0.75, v - 0.37, 0.09) + (n < 0.35 ? 1 : 0), 5);
    }
    // Two strands twisted into a wreath.
    if (v > 0.4) {
      const c = 0.8 - 0.3 * x * x, e = 0.02 + 0.56 * sqrt(max(0.01, 1 - (x / 0.96) ** 2 - ((c - 0.18) / 0.74) ** 2));
      const lim = ax - 0.72;
      for (const f of [0, PI]) add(smax(hypot(v - c - 0.065 * sin(x * 12 + f), n - e - 0.05 * cos(x * 12 + f)) * 0.8 - 0.06, lim, 0.05), 6);
      add(limb(ax, v, n, 0.24, 0.86, 0.12, 0.4, 1.1, 0.2, 0.065, 0.07), 7);
      add(ball(ax - 0.44, v - 1.17, n - 0.23, 0.115), 7);
    }
  }
  return dist();
}, { step: 0.6 });

// --- ALMONDcaps: Dwermy ------------------------------------------------------------------------------------------
// A round-headed bottom dweller on a square foot: a twisted horn, eyes that bulge out at the sides, wrinkles over
// a row of blunt teeth, four fangs below, and tusks curling up out of warty pads.

const DWERMY_TUSK = [0.52, -0.36, 0.6, 0.1, 0.66, -0.24, 0.6, 0.11, 0.7, -0.04, 0.55, 0.085, 0.6, 0.12, 0.55, 0.045];

model('39bca08f', 'ALMONDcaps', 'Dwermy', 'body horn eye tooth fang tusk pad spot mouth', {
  horn: 'body', eye: 'body', tooth: 'body', fang: 'tooth', tusk: 'fang', pad: 'body', spot: 'body', mouth: 'body',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x / 0.87, y / 0.87, z, 0.84, 0.12, 0, 0.36) * 0.87, 0);
  melt(egg(x, v + 0.12, n - 0.08, 1.0, 0.92, 0.74), 0.06, 0);
  // Horn: a soft cone wound like a rope.
  if (v > 0.45) {
    const t = clamp((v - 0.6) / 0.86), q = n - 0.3 * t, r = hypot(x - 0.03 * sin(t * 5), q);
    melt(limb(x, v, n, 0, 0.5, -0.02, 0, 0.68, 0.02, 0.36, 0.32), 0.12, 0);
    const a = atan2(q, x), w = sin(t * 17 - a);
    add(smax((r - 0.3 * (1 - t) ** 0.8 - 0.075 - 0.035 * w) * 0.72, abs(v - 1.05) - 0.42, 0.12), 1);
  }
  if (n > -0.4) {
    // Eyes in deep cups.
    melt(egg(ax - 0.82, v - 0.18, n - 0.02, 0.33, 0.28, 0.36), 0.08, 0);
    add(egg(ax - 0.83, v - 0.36, n - 0.17, 0.31, 0.3, 0.32), 2);
    melt(tube(ax, v, n, [0.52, 0.5, 0.36, 0.05, 0.54, 0.24, 0.5, 0.06, 0.72, 0.13, 0.5, 0.06, 1.0, 0.18, 0.28, 0.06]), 0.05, 0);
  }
  if (n > 0) {
    if (v > 0.2) { paint(disc(x, v - 0.52, 0.1, 0.085), 7); paint(disc(ax - 0.2, v - 0.58, 0.06), 7); paint(disc(x, v - 0.32, 0.05, 0.045), 7); }
    // Muzzle with wrinkles, and the hole of the mouth.
    melt(egg(x, v - 0.02, n - 0.42, 0.5, 0.2, 0.36), 0.14, 0);
    if (v > 0.0 && v < 0.22 && dist() < 0.05) swell(0.007 * sin(x * 38) * smooth(0.5, 0.4, ax));
    melt(egg(x, v + 0.52, n - 0.36, 0.5, 0.2, 0.34), 0.12, 0);
    carve(egg(x, v + 0.26, n - 0.8, 0.46, 0.2, 0.26), 0.04, 8);
    add(egg(every(x, 5, 0.165), v + 0.12, n - 0.7, 0.085, 0.085, 0.09), 3);
    const f = every(x, 4, 0.16);
    add(smax(egg(f, v + 0.45, n - 0.68, 0.088, 0.22, 0.1), -v - 0.56, 0.03), 4);
    const p = egg(ax - 0.5, v + 0.42, n - 0.52, 0.19, 0.15, 0.17);
    add(p < 0.06 ? p - 0.022 * sin(x * 40) * sin(v * 40) : p, 6);
    add(tube(ax, v, n, DWERMY_TUSK), 5);
    // Folds under the chin.
    if (v < -0.68 && v > -0.94 && dist() < 0.06) swell(0.014 * sin((v - 0.4 * x * x) * 50) * smooth(0.65, 0.4, ax));
  }
  return dist();
}, { step: 0.55 });

// --- ALMONDcaps: Captain Almond ----------------------------------------------------------------------------------
// A square-headed hero with fat cheeks: the mask pulled down to the nose with a big letter on the brow, small
// pursed lips and a cleft chin.

const captainEdge = (ax) => -0.07 - 0.17 * smooth(0.05, 0.46, ax) + 0.3 * smooth(0.5, 1.05, ax);
const CAPTAIN_HOLE = [0.12, 0.2, 0.16, 0.33, 0.28, 0.4, 0.44, 0.38, 0.6, 0.27, 0.77, 0.08, 0.58, 0.02, 0.38, 0.0, 0.2, 0.06];

model('7b0a3b24', 'ALMONDcaps', 'Captain Almond', 'body mask letter eye pupil lip', { mask: 'body', letter: 'body', eye: 'body', pupil: 'eye', lip: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.95, 0.1, 1.2, 0.14, 0.14), 0);
  if (dist() > 0.7) return dist() - 0.45;
  // Ears low at the sides.
  melt(egg(ax - 1.0, v + 0.12, n + 0.05, 0.1, 0.2, 0.12), 0.05, 0);
  if (n > -0.3) {
    melt(egg(x, v + 0.12, n + 0.02, 0.98, 0.98, 0.32), 0.12, 0);
    // Cheeks, jaw and the two halves of the chin.
    melt(egg(ax - 0.52, v + 0.52, n - 0.1, 0.44, 0.36, 0.3), 0.14, 0);
    melt(egg(ax - 0.1, v + 0.92, n - 0.14, 0.15, 0.17, 0.13), 0.12, 0);
    carve(tube(ax, v, n, [0.24, -0.78, 0.44, 0.03, 0.44, -0.9, 0.38, 0.045, 0.72, -0.84, 0.3, 0.03]), 0.08, 0);
    carve(limb(ax, v, n, 0.24, -0.34, 0.42, 0.34, -0.56, 0.44, 0.03, 0.03), 0.09, 0);
    // The mask, a second skin.
    const m = max(captainEdge(ax) - v, (ax - 0.93) * 0.7 + (v - 0.8) * 0.7);
    if (m < 0.12) {
      melt(egg(ax - 0.42, v - 0.36, n - 0.12, 0.5, 0.34, 0.2), 0.1, 0);
      raise(m, 0.06, 1, 0.03);
    }
    if (v > -0.2 && v < 0.6) {
      const h = poly(ax, v, CAPTAIN_HOLE) - 0.02;
      carve(max(h, 0.18 - n), 0.03, 0);
      if (h < 0.03) {
        add(egg(ax - 0.41, v - 0.19, n - 0.19, 0.33, 0.2, 0.16), 3);
        add(egg(ax - 0.38, v - 0.22, n - 0.29, 0.13, 0.12, 0.09), 4);
      }
    }
    // The letter.
    if (v > 0.3) raise(max(min(line(ax, v, 0.09, 0.95, 0.27, 0.54, 0.075), rect(x, v - 0.7, 0.18, 0.04), rect(x, v - 0.93, 0.15, 0.06)), v - 1.0, 0.52 - v), 0.11, 2, 0.02);
    // Button nose and pursed lips.
    melt(egg(x, v + 0.17, n - 0.42, 0.1, 0.09, 0.1), 0.04, 0);
    melt(egg(ax - 0.12, v + 0.2, n - 0.38, 0.075, 0.065, 0.08), 0.03, 0);
    carve(egg(ax - 0.065, v + 0.25, n - 0.46, 0.035, 0.025, 0.05), 0.02, 0);
    melt(tube(ax, v, n, [0, -0.43, 0.42, 0.06, 0.09, -0.41, 0.42, 0.055, 0.22, -0.5, 0.36, 0.025]), 0.02, 5);
    melt(tube(ax, v, n, [0, -0.58, 0.42, 0.075, 0.11, -0.57, 0.41, 0.06, 0.22, -0.5, 0.36, 0.025]), 0.02, 5);
    carve(limb(ax, v, n, 0, -0.5, 0.52, 0.22, -0.5, 0.46, 0.028), 0.02, 5);
  }
  return dist();
}, { step: 0.6 });

// --- ALMONDcaps: Alpacalypse -------------------------------------------------------------------------------------
// An alpaca at the end of days: curls all round, wrinkled lids, a third eye over a cross on the brow, and a face
// mask with the sign for death, its strings pulled back to the corners.

const ALPACALYPSE_STEP = PI / 16;
const ALPACALYPSE_CURLS = Array.from({ length: 32 }, (_, i) => {
  const a = i * ALPACALYPSE_STEP, c = cos(a), s = sin(a), k = (c ** 6 + s ** 6) ** (-1 / 6), w = sin(i * 7.3);
  return [c * k * 0.97, s * k * 0.97 - 0.1, 0.06 + 0.03 * w - 0.12 * max(0, s), 0.115 + 0.022 * sin(i * 4.1)];
});
const ALPACALYPSE_TUFTS = [[0.78, 0.68, 0.17, 0.13], [0.6, 0.8, 0.13, 0.12], [0.86, 0.5, 0.18, 0.11], [0.84, -0.9, 0.24, 0.12], [0.68, -1.0, 0.26, 0.11]];
const ALPACALYPSE_STRINGS = [[0.42, -0.36, 0.45, 0.042, 0.68, -0.25, 0.36, 0.042, 0.92, -0.14, 0.26, 0.042, 1.13, -0.04, 0.06, 0.045], [0.42, -0.8, 0.36, 0.036, 0.7, -0.68, 0.3, 0.036, 0.9, -0.42, 0.27, 0.036, 1.04, -0.1, 0.17, 0.036]];
const ALPACALYPSE_SIGN = [[-0.95, 0.85, 0.95, 0.85], [-0.35, 0.85, -0.85, 0.0], [-0.55, 0.35, 0.0, 0.35], [0.0, 0.35, -0.25, -0.4], [-0.25, -0.4, -0.85, -0.95], [-0.5, 0.0, -0.3, -0.2], [0.4, 0.55, 0.4, -0.75], [0.4, -0.75, 0.95, -0.75], [0.95, -0.75, 0.95, -0.45], [0.42, -0.05, 0.85, 0.2]];

model('5831fd7d', 'ALMONDcaps', 'Alpacalypse', 'body wool eye third cross nose muzzle mask sign string', {
  wool: 'body', eye: 'body', third: 'eye', cross: 'body', nose: 'body', muzzle: 'body', mask: 'body', sign: 'mask', string: 'mask',
}, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.93, 0.2, 1.2, 0.08, 0.2), 1);
  // Small ears at the back corners.
  if (v > 0.6) { melt(egg(ax - 0.58, v - 0.96, n + 0.1, 0.15, 0.17, 0.12), 0.03, 0); }
  if (n < -0.25) return dist();
  if (dist() > 0.75) return dist() - 0.5;
  const oval = rect(x, v + 0.05, 0.86 - 0.14 * v, 0.9, 0.55);
  if (oval > -0.16) {
    let d = 9;
    const i = round(atan2(v + 0.1, x) / ALPACALYPSE_STEP) + 32;
    for (let j = i - 1; j < i + 2; j++) { const [a, c, h, r] = ALPACALYPSE_CURLS[j % 32]; d = min(d, ball(x - a, v - c, n - h, r)); }
    for (const [a, c, h, r] of ALPACALYPSE_TUFTS) d = min(d, ball(ax - a, v - c, n - h, r));
    melt(d, 0.03, 1);
  }
  add(smax(egg(x, v + 0.05, n, 1.15, 1.25, 0.42), oval, 0.12), 0);
  if (n > 0.05) {
    // Third eye in a pointed hood.
    melt(tube(ax, v, n, [0, 0.83, 0.28, 0.06, 0.16, 0.73, 0.32, 0.055, 0.36, 0.53, 0.36, 0.045]), 0.05, 0);
    add(ball(x, v - 0.67, n - 0.31, 0.145), 3);
    melt(tube(ax, v, n, [0, 0.53, 0.38, 0.035, 0.16, 0.56, 0.37, 0.035, 0.34, 0.5, 0.36, 0.035]), 0.04, 0);
    // Folded lids over round eyes.
    const e = ax - 0.58, w = v - 0.07 - 0.05 * x;
    melt(tube(e, w, n, [-0.34, 0.2, 0.42, 0.05, -0.1, 0.3, 0.38, 0.07, 0.16, 0.2, 0.3, 0.06, 0.26, 0.04, 0.24, 0.04]), 0.06, 0);
    melt(tube(e, w, n, [-0.3, 0.06, 0.42, 0.04, -0.08, 0.15, 0.42, 0.06, 0.14, 0.1, 0.34, 0.05]), 0.04, 0);
    carve(ball(e, w, n - 0.46, 0.16), 0.05, 0);
    add(ball(e, w, n - 0.36, 0.145), 2);
    // A four-pointed cross.
    const p = (x + v - 0.32) * 0.707, q = (v - 0.32 - x) * 0.707, s = min(abs(p) + 0.3 * abs(q), abs(q) + 0.3 * abs(p)) - 0.1;
    raise(max(s, hypot(p, q) - 0.29), 0.1, 4, 0.02);
    // Muzzle, nose, mask.
    add(egg(x, v + 0.4, n - 0.2, 0.53, 0.52, 0.42), 6);
    const d = rect(x, v + 0.58, 0.45, 0.27, 0.08);
    raise(d, 0.055, 7, 0.02);
    if (d < 0) {
      const a = x / 0.32, c = (v + 0.58) / 0.19;
      let l = 9;
      for (const [x0, y0, x1, y1] of ALPACALYPSE_SIGN) l = min(l, line(a, c, x0, y0, x1, y1, 0.1));
      raise(l * 0.19, 0.025, 8, 0.01);
    }
    add(tube(ax, v, n, ALPACALYPSE_STRINGS[0]), 9);
    add(tube(ax, v, n, ALPACALYPSE_STRINGS[1]), 9);
    melt(tube(ax, v, n, [0, -0.26, 0.64, 0.065, 0.05, -0.11, 0.6, 0.08, 0.17, -0.06, 0.56, 0.08, 0.24, -0.16, 0.54, 0.05]), 0.02, 5);
  } else if (ax > 0.8) add(tube(ax, v, n, ALPACALYPSE_STRINGS[0]), 9);
  return dist();
}, { step: 0.55 });

// --- Rath: Girlscout ----------------------------------------------------------------------------------------------
// A shaggy little bear lying flat on the key: eyes in round hollows, a button nose between them and one crooked tooth.

const GIRLSCOUT_C = cos(0.36), GIRLSCOUT_S = sin(0.36);

model('139f9dbe', 'Rath', 'Girlscout', 'body ear hem eye nose tooth', { ear: 'body', hem: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * GIRLSCOUT_C + Z * GIRLSCOUT_S, n = Z * GIRLSCOUT_C - y * GIRLSCOUT_S;
  begin();
  add(smax(cap(x, y, z, 0.84, 0.14, 0, 1.12), n - 0.2, 0.2), 0);
  // Ears: thick tufts on the back corners.
  if (v > 0.2) melt(limb(ax, v, n, 0.58, 0.78, 0.08, 0.84, 0.46, -0.02, 0.25, 0.2), 0.05, 1);
  if (n > -0.1) {
    melt(egg(x, v + 0.06, n - 0.02, 0.7, 0.62, 0.34), 0.16, 0);
    // Hollows with a raised lid round them.
    const p = ax - 0.55, q = v - 0.12, r = hypot(p, q * 1.05);
    melt(hypot(r - 0.28, n - 0.23) - 0.05, 0.14, 0);
    carve(egg(p, q, n - 0.4, 0.23, 0.22, 0.17), 0.05, 0);
    // The ridge of the snout runs down from the brow and spreads out into the lip.
    melt(limb(x, v, n, 0, 0.6, 0.18, 0, 0.0, 0.36, 0.1, 0.12), 0.14, 0);
    melt(egg(x, v + 0.18, n - 0.3, 0.34, 0.2, 0.17), 0.1, 0);
    carve(tube(ax, v, n, [0, -0.38, 0.4, 0.03, 0.2, -0.42, 0.38, 0.035, 0.46, -0.34, 0.33, 0.025]), 0.05, 0);
  }
  // Fur combed outwards from the face.
  if (dist() < 0.05) {
    const r = hypot(x, v), a = atan2(v + 0.05, x), k = smooth(0.64, 0.95, r) * smooth(0.1, 0.45, ax + max(0, -v));
    swell(0.02 * k * (0.8 * sin(a * 40 + 4 * noise(x * 3, v * 3, z * 2, 5)) + 0.6 * sin(a * 23 + 9 * r + 4 * noise(x * 2, v * 2, z, 9))));
  }
  paint(max(z - 0.4 + 0.12 * sin(x * 19) + 0.08 * sin(x * 31), y + 0.6), 2);
  if (n > 0) {
    add(ball(ax - 0.55, v - 0.12, n - 0.27, 0.135), 3);
    add(egg(x, v - 0.04, n - 0.48, 0.14, 0.11, 0.09), 4);
    add(limb(x, v, n, 0.33, -0.36, 0.36, 0.3, -0.56, 0.42, 0.075, 0.03), 5);
  }
  return dist();
}, { step: 0.6, defaults: { eye: '#131214', nose: '#131214', tooth: '#f2ece4' } });

// --- Rath: Jason --------------------------------------------------------------------------------------------------
// A goalkeeper's mask blown up into a pillow of a key: two round eye holes, a triangle on the brow, air holes down
// the cheeks and either side of the mouth, and stubs of the straps.

const JASON_HOLES = [[0.34, -0.42, 0.11], [0.34, -0.69, 0.105], [0.33, -0.94, 0.09], [0.6, -0.06, 0.09], [0.8, 0.12, 0.075], [0.84, -0.14, 0.075], [0.28, 0.86, 0.08]];

/** The snowman: the same lump of a head, but coal for eyes, a carrot, and a few more pieces of coal. */
const jasonSnow = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.96, 0.34, 1.22, 0.16, 0.34), (square(x, v + 0.1) - 1.0) * 0.9, 0.16), 0);
  melt(egg(x, v + 0.1, n + 0.05, 1.02, 1.04, 0.42), 0.2, 0);
  if (dist() < 0.05) swell(0.02 * (noise(x * 4, y * 4, z * 4, 5) - 0.5));
  if (n > -0.1) {
    add(egg(ax - 0.38, v - 0.24, n - 0.27, 0.2, 0.2, 0.12), 2);
    add(tube(x, v, n, [-0.12, 0.0, 0.34, 0.1, 0.12, -0.04, 0.44, 0.075, 0.36, -0.1, 0.44, 0.025]), 4);
    raise(disc(ax - 0.72, v + 0.06, 0.1), 0.04, 3, 0.04);
    raise(disc(ax - 0.34, v + 0.42, 0.11), 0.04, 3, 0.04);
  }
  return dist();
};

model('b1031d54', 'Rath', 'Jason', 'body brow eye hole mark strap', { brow: 'body', eye: 'body', hole: 'body', mark: 'body', strap: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.96, 0.34, 1.22, 0.16, 0.34), (square(x, v + 0.1) - 1.0) * 0.9, 0.16), 0);
  add(min(box(ax - 0.98, v - 0.24, n + 0.12, 0.07, 0.13, 0.1, 0.02), box(x, v - 0.98, n + 0.2, 0.16, 0.08, 0.12, 0.02)), 5);
  melt(egg(x, v + 0.1, n + 0.05, 1.02, 1.04, 0.42), 0.2, 0);
  if (n > -0.1) {
    // Brow and the ridge of the nose.
    melt(egg(ax - 0.36, v - 0.44, n - 0.2, 0.3, 0.12, 0.16), 0.12, 0);
    melt(limb(x, v, n, 0, 0.3, 0.3, 0, -0.04, 0.38, 0.07, 0.1), 0.14, 0);
    sink(smax(v - 0.6, (ax - 0.3) * 0.62 + (0.6 - v) * 0.78, 0.05) - 0.035, 0.05, 1, 0.02);
    sink(disc(ax - 0.36, v - 0.2, 0.19), 0.09, 2, 0.04);
    sink(disc(x, v + 0.14, 0.15, 0.05), 0.05, 3, 0.04);
    for (const [a, c, r] of JASON_HOLES) if (abs(v - c) < 0.2) sink(disc(ax - a, v - c, r), 0.06, 3, 0.03);
    sink(disc((ax - 0.72) * 0.94 + (v + 0.46) * 0.34, (v + 0.46) * 0.94 - (ax - 0.72) * 0.34, 0.095, 0.17), 0.02, 4, 0.03);
  }
  return dist();
}, { step: 0.7, shapes: {
  snowman: { map: jasonSnow, of: (name) => name === 'Snowman' },
} });

// --- Rath: Grim ----------------------------------------------------------------------------------------------
// A small reaper: a pointed hood with its tip curled over to one side, and a flat bone-shaped skull lying in the opening.

const GRIM_TIP = [0, 0.16, 1.2, 0.36, -0.02, 0.46, 1.48, 0.26, 0.1, 0.66, 1.66, 0.18, 0.32, 0.7, 1.7, 0.14, 0.47, 0.6, 1.6, 0.1];

model('b5b75e70', 'Rath', 'Grim', 'body skull eye hole', { hole: 'body', skull: 'body', eye: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.46, 0.34, 1.5, 0.4, 0.2), 0);
  melt(tube(x, y, z, GRIM_TIP), 0.16, 0);
  if (n > -0.1) {
    // The opening, wider at the bottom, with a rolled edge.
    const o = smax(smax(disc(x, v + 0.12, 0.8, 0.9), ax * 0.86 + v * 0.5 - 0.68, 0.3), -(v + 0.66 + 0.03 * sin(x * 6)), 0.24);
    melt(smax(hypot(o - 0.05, n - 0.4) - 0.09, -0.95 - y, 0.1), 0.1, 0);
    carve(max(o, 0.06 - n), 0.07, 3);
    // Skull: a round head on a jaw like the end of a bone.
    const s = min(rect(x, v - 0.1, 0.45, 0.47, 0.36), rect(x, v + 0.33, 0.52, 0.12, 0.06), disc(ax - 0.52, v + 0.32, 0.15, 0.15), rect(x, v + 0.48, 0.34, 0.11, 0.07));
    add(smax(s, abs(n - 0.17) - 0.17, 0.04), 1);
    const e = disc(ax - 0.2, v - 0.08, 0.125, 0.165);
    if (e < 0.05 && n > 0.2) sink(e, 0.035, 2, 0.02);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Rath: KidBuu --------------------------------------------------------------------------------------------
// A square head with a scowl: thick brows drawn down over black eyes, a wide open grin, studs for ears and one feeler on top.

const KIDBUU_EYE = [0.14, 0.27, 0.74, 0.6, 0.8, 0.38, 0.48, 0.19];
const KIDBUU_MOUTH = [-0.5, 0.1, -0.2, 0.05, 0.2, 0.05, 0.5, 0.1, 0.4, -0.4, 0.22, -0.5, -0.22, -0.5, -0.4, -0.4];
const KIDBUU_FEELER = [0, 0.1, 1.02, 0.36, 0, 0.24, 1.4, 0.27, 0.02, 0.38, 1.78, 0.19, 0.06, 0.48, 2.0, 0.145];

model('319b15a5', 'Rath', 'KidBuu', 'body eye teeth tongue mouth', { teeth: 'body', tongue: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.38, 1.2, 0.42, 0.3), 0);
  // Ear studs with a dent in the end.
  add(smax(hypot(v - 0.06, n + 0.06) - 0.18, ax - 1.12, 0.05), 0);
  carve(ball(ax - 1.16, v - 0.06, n + 0.06, 0.1), 0.02, 0);
  if (n > 0) {
    // Face, a little rounded.
    melt(egg(x, v + 0.22, n - 0.06, 0.86, 0.66, 0.43), 0.12, 0);
    // Eyes, set deep under the brows.
    const e = poly(ax, v, KIDBUU_EYE) - 0.02;
    if (e < 0.1) { carve(max(e - 0.02, 0.3 - n), 0.04, 0); add(smax(e, abs(n - 0.28) - 0.12, 0.05), 1); }
    // Mouth with a bar of teeth above and below, and the tongue between them.
    const m = poly(x, v, KIDBUU_MOUTH) - 0.02;
    if (m < 0.16) {
      melt(hypot(m - 0.03, n - 0.47) - 0.06, 0.08, 0);
      carve(max(m, 0.28 - n), 0.04, 4);
      const up = v + 0.08 - 0.3 * x * x, low = v + 0.42 - 0.2 * x * x;
      add(smax(max(m - 0.01, abs(up) - 0.075), n - 0.5, 0.04), 2);
      add(smax(max(m - 0.01, abs(low) - 0.055), n - 0.47, 0.04), 2);
      add(egg(x, v + 0.26, n - 0.38, 0.27, 0.09, 0.12), 3);
    }
  }
  // Brows, and the folds between them.
  melt(tube(ax, v, n, [0.1, 0.38, 0.52, 0.11, 0.4, 0.57, 0.48, 0.155, 0.7, 0.69, 0.3, 0.17]), 0.06, 0);
  melt(limb(ax, v, n, 0.08, 0.42, 0.52, 0.2, 0.78, 0.42, 0.09, 0.13), 0.03, 0);
  carve(limb(x, v, n, 0, 0.3, 0.62, 0, 0.6, 0.64, 0.02, 0.035), 0.04, 0);
  melt(tube(x, y, z, KIDBUU_FEELER), 0.14, 0);
  carve(ball(ax - 0.4, v - 0.86, n - 0.34, 0.07), 0.02, 4);
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Rath: Freddie -------------------------------------------------------------------------------------------
// A burnt man's face filling a pillow of a key: pale eyes under a frown, a hooked nose, bared crooked teeth, holes in the skin all round.

const FREDDIE_TEETH = [
  [-0.28, 0.09, 0.072, 0.25], [-0.09, 0.07, 0.08, -0.15], [0.11, 0.09, 0.078, 0.2], [0.3, 0.07, 0.066, -0.2],
  [-0.2, -0.11, 0.074, -0.2], [0.0, -0.13, 0.074, 0.2], [0.2, -0.1, 0.074, -0.1],
];
// Holes: a place on the face plane, or (y, z) on the right flank, and a radius. Kept as directions from inside the head.
const freddieDir = (x, y, z, r) => { const l = hypot(x, y, z - 0.35); return [x / l, y / l, (z - 0.35) / l, r / l]; };
const FREDDIE_HOLES = [
  ...[[-0.78, 0.52, 0.1], [-0.84, 0.12, 0.09], [-0.82, -0.28, 0.1], [-0.76, -0.62, 0.1], [-0.46, -0.86, 0.11], [-0.06, -0.96, 0.09], [0.36, -0.88, 0.11], [0.72, -0.64, 0.11], [0.82, -0.26, 0.09], [0.78, 0.16, 0.08], [0.72, 0.56, 0.1],
    [-0.5, 0.78, 0.1], [-0.12, 0.92, 0.1], [0.3, 0.84, 0.11], [-0.28, 0.64, 0.06], [0.12, 0.64, 0.06], [-0.6, -0.42, 0.06], [0.62, -0.4, 0.06]].map(([x, v, r]) => { const n = 0.42 - 0.2 * x * x - 0.12 * v * v; return freddieDir(x, v * C - n * S, 0.6 + v * S + n * C, r); }),
  ...[[-0.6, 0.28, 0.1], [-0.28, 0.52, 0.11], [0.02, 0.26, 0.1], [0.26, 0.6, 0.12], [0.52, 0.28, 0.1], [-0.02, 0.82, 0.09], [-0.32, 0.12, 0.08], [0.58, 0.74, 0.09]].map(([y, z, r]) => freddieDir(0.94, y, z, r)),
  ...[[-0.5, 0.16, 0.09], [0.0, 0.12, 0.1], [0.46, 0.16, 0.09]].map(([x, z, r]) => freddieDir(x, -0.96, z, r)),
].flat();

const freddieHole = (x, y, z) => {
  const l = hypot(x, y, z - 0.35), a = x / l, b = y / l, c = (z - 0.35) / l;
  let d = 9;
  for (let i = 0; i < FREDDIE_HOLES.length; i += 4) d = min(d, hypot(a - FREDDIE_HOLES[i], b - FREDDIE_HOLES[i + 1], c - FREDDIE_HOLES[i + 2]) - FREDDIE_HOLES[i + 3]);
  return d * l + 0.1 * (noise(x * 8, y * 8, z * 8, 7) - 0.5);
};

model('23b68f8', 'Rath', 'Freddie', 'body spot eye teeth mouth', { spot: 'body', eye: 'body', teeth: 'body', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.88, 0.6, 1.25, 0.38, 0.45), (x ** 4 + y ** 4) ** 0.25 - 1.02 + 0.12 * z * z, 0.2), 0);
  if (n > 0) {
    // Forehead, cheekbones and jaw.
    melt(egg(x, v - 0.56, n - 0.2, 0.66, 0.32, 0.27), 0.16, 0);
    melt(egg(ax - 0.54, v + 0.06, n - 0.28, 0.2, 0.15, 0.2), 0.12, 0);
    melt(egg(x, v + 0.7, n - 0.22, 0.46, 0.24, 0.22), 0.14, 0);
    // Eye hollows, the brow over them, and the eyes.
    carve(egg(ax - 0.38, v - 0.17, n - 0.54, 0.24, 0.15, 0.2), 0.08, 0);
    melt(tube(ax, v, n, [0.1, 0.33, 0.48, 0.075, 0.36, 0.43, 0.48, 0.085, 0.68, 0.34, 0.38, 0.07]), 0.1, 0);
    add(egg(ax - 0.38, v - 0.17, n - 0.38, 0.165, 0.11, 0.12), 2);
    melt(limb(ax, v, n, 0.2, 0.04, 0.46, 0.55, 0.05, 0.4, 0.035, 0.03), 0.04, 0);
    // Nose: narrow bridge, thick hooked tip.
    melt(tube(x, v, n, [0, 0.3, 0.46, 0.06, 0, 0.08, 0.62, 0.1, 0, -0.2, 0.75, 0.14, 0, -0.3, 0.66, 0.115]), 0.08, 0);
    if (v > 0.3) carve(limb(ax, v, n, 0.05, 0.3, 0.62, 0.07, 0.52, 0.56, 0.015, 0.015), 0.05, 0);
    melt(egg(ax - 0.15, v + 0.22, n - 0.52, 0.1, 0.1, 0.13), 0.05, 0);
    // Folds from the nose down past the mouth.
    melt(tube(ax, v, n, [0.22, -0.12, 0.46, 0.06, 0.48, -0.34, 0.42, 0.08, 0.57, -0.62, 0.3, 0.07]), 0.06, 0);
    // Bared teeth.
    const m = disc(x - 0.02, v + 0.57 - 0.06 * x, 0.46, 0.24);
    if (m < 0.15) {
      melt(hypot(m - 0.03, n - 0.4) - 0.045, 0.05, 0);
      carve(max(m, 0.22 - n), 0.04, 4);
      for (const [a, b, r, t] of FREDDIE_TEETH) {
        const q = v + 0.57 - b - 0.06 * x, p = x - 0.02 - a - t * q;
        add(smax(max(abs(p) - r + 0.25 * max(0, abs(q) - 0.03), abs(q) - 0.105 + 0.5 * max(0, 0.04 - abs(p))), abs(n - 0.36) - 0.12, 0.05) * 0.85, 3);
      }
    }
  }
  if (dist() < 0.06 && material() === 0) {
    // Skin: stretched wrinkles everywhere, holes outside the face.
    swell(0.05 * (noise(x * 4, y * 9, z * 9, 3) - 0.5) * smooth(-0.3, 0.2, disc(x, v + 0.12, 0.66, 0.74)));
    const h = freddieHole(x, y, z);
    if (h < 0) { swell(-0.25 * min(0.1, -h)); paint(-1, 1); }
  }
  return dist();
}, { step: 0.55 });

// --- Zorbcaps: Goblin ----------------------------------------------------------------------------------------
// A grinning head on a tall key: underbite with two big fangs and a row of small teeth, slanted eyes, a crumpled nose, horns at the back.

const goblinC = cos(0.5), goblinS = sin(0.5);
const GOBLIN_TEETH = [[-0.55, -0.26, 0.38, 0.155], [-0.29, -0.4, 0.19, 0.115], [-0.09, -0.45, 0.22, 0.1], [0.1, -0.45, 0.2, 0.1], [0.3, -0.4, 0.21, 0.115], [0.55, -0.26, 0.38, 0.155]];

model('b62043fc', 'Zorbcaps', 'Goblin', 'body eye teeth horn mouth', { eye: 'body', teeth: 'body', horn: 'teeth', mouth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.86, v = y * goblinC + Z * goblinS, n = Z * goblinC - y * goblinS;
  begin();
  add(cap(x, y, z, 0.54, 0.14, 0, 0.9), 0);
  if (z > 0.3) {
    melt(box(x, v - 0.02, n + 0.14, 0.8, 0.78, 0.3, 0.3), 0.06, 0);
    // Ears laid back along the sides, with a hollow.
    melt(limb(ax, y, z, 0.82, -0.3, 0.6, 1.08, 0.34, 0.76, 0.17, 0.045), 0.06, 0);
    if (ax > 0.86) sink(line(y, z, -0.26, 0.64, 0.14, 0.72, 0.07), 0.06, 0);
    add(limb(ax, y, z, 0.5, 0.52, 1.08, 0.57, 0.7, 1.46, 0.17, 0.03), 3);
  }
  if (n > -0.3) {
    // Lower lip: a thick roll that runs up to the corners of the eyes, with a fold under it.
    const u = disc(x, v - 0.12, 0.82, 0.76);
    melt(smax(hypot(u, n - 0.12) - 0.19, v - 0.14, 0.12), 0.04, 0);
    melt(smax(hypot(u - 0.02, n + 0.14) - 0.12, v + 0.2, 0.12), 0.02, 0);
    // Brows and cheeks round the eyes.
    const p = (ax - 0.43) * 0.97 - (v - 0.27) * 0.24, q = (v - 0.27) * 0.97 + (ax - 0.43) * -0.24, e = disc(p, q, 0.28, 0.2);
    melt(hypot(e - 0.06, n - 0.16) - 0.085, 0.05, 0);
    // Mouth.
    const m = max(u + 0.14, v + 0.0 - 0.1 * smooth(0.1, 0.5, ax));
    carve(max(m, 0.1 - n), 0.05, 4);
    // Nose, with creases above it.
    melt(egg(x, v - 0.02, n - 0.22, 0.2, 0.14, 0.2), 0.05, 0);
    melt(egg(ax - 0.16, v + 0.02, n - 0.2, 0.09, 0.085, 0.12), 0.03, 0);
    for (let i = 0; i < 3; i++) melt(limb(ax, v, n, 0, 0.19 + i * 0.14, 0.27, 0.15 + 0.03 * i, 0.25 + i * 0.16, 0.2, 0.065, 0.05), 0.015, 0);
    melt(limb(ax, v, n, 0.26, 0.56, 0.17, 0.62, 0.58, 0.08, 0.11, 0.1), 0.05, 0);
    if (e < 0.1) { carve(max(e, 0.1 - n), 0.03, 0); add(egg(p, q, n - 0.12, 0.27, 0.19, 0.13), 1); }
    if (v < 0.25) for (const [a, b, h, r] of GOBLIN_TEETH) add(limb(x, v, n, a, b, 0.2, a * 1.06, b + h, 0.3, r, 0.02), 2);
  }
  return dist();
}, { step: 0.65 });

// --- Zorbcaps: Lamm ------------------------------------------------------------------------------------------
// A creature hiding under a hammered stone dome: big round eyes in a small flat head low at the front, and a paw at each corner.

const LAMM_FACETS = (() => {
  const l = [], N = 58;
  for (let i = 0; i < N; i++) {
    const k = clamp(1 - (0.76 * (i + 0.35)) / N + 0.02 * sin(i * 4.7), 0.05, 1), a = i * 2.39996 + 0.16 * sin(i * 2.9), s = sqrt(1 - k * k), p = s * cos(a), q = s * sin(a);
    const e = lerp(1.2, 2, smooth(0.24, 0.42, k));
    l.push(p, q, k, hypot((abs(p) ** e + abs(q) ** e) ** (1 / e) * 0.98, 1.28 * k) - 0.012 * sin(i * 7.1));
  }
  return l;
})();

model('4f9cccfb', 'Zorbcaps', 'Lamm', 'body head eye', { head: 'body', eye: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // The dome: flat facets, each a little hollow.
  let a = -9, b = -9;
  for (let i = 0; i < LAMM_FACETS.length; i += 4) {
    const d = x * LAMM_FACETS[i] + y * LAMM_FACETS[i + 1] + z * LAMM_FACETS[i + 2] - LAMM_FACETS[i + 3];
    if (d > a) { b = a; a = d; } else if (d > b) b = d;
  }
  add(smax(smax(a, max(ax, abs(y)) - 1.02, 0.08), -z, 0.02), 0);
  if (dist() < 0.08) swell(-0.06 * smooth(0, 0.16, a - b));
  if (z < 0.6) melt(cap(x, y, z, 0.7, 0.1, 0, 0.3), 0.12, 0);
  if (z < 0.6 && y < 0) {
    // Paws, three toes each.
    const p = ax - 0.9, q = -y - 0.95;
    melt(limb(ax, y, z, 0.76, -0.8, 0.16, 0.9, -0.94, 0.1, 0.18, 0.14), 0.08, 0);
    if (dist() < 0.06 && p + q > -0.02 && z < 0.24) swell(-0.03 * smooth(0.035, 0, abs(abs(p - q) - 0.07)));
  }
  if (y < -0.1) {
    // The head, tilted back with the dome.
    const v = (y + 0.78) * 0.76 + (z - 0.6) * 0.65, n = (z - 0.6) * 0.76 - (y + 0.78) * 0.65;
    melt(smax(egg(x, v, n + 0.02, 0.62, 0.46, 0.38), n - 0.22, 0.12), 0.02, 1);
    for (const s of [-1, 1]) {
      melt(egg((x * s - 0.46) * 0.8 - (v - 0.36) * 0.6, (v - 0.36) * 0.8 + (x * s - 0.46) * 0.6, n - 0.12, 0.15, 0.2, 0.13), 0.03, 1);
      carve(ball(x * s - 0.5, v - 0.4, n - 0.27, 0.09), 0.03, 1);
    }
    // Brow, eyes, and a small muzzle between them.
    carve(egg(ax - 0.27, v + 0.01, n - 0.27, 0.21, 0.19, 0.13), 0.05, 1);
    melt(limb(ax, v, n, 0.12, 0.23, 0.17, 0.38, 0.24, 0.13, 0.05, 0.05), 0.08, 1);
    add(ball(ax - 0.27, v + 0.01, n - 0.14, 0.17), 2);
    melt(egg(x, v + 0.13, n - 0.18, 0.1, 0.08, 0.09), 0.04, 1);
    if (n > 0.1) sink(min(line(ax, v, 0, -0.21, 0.07, -0.18, 0.012), line(ax, v, 0, -0.15, 0, -0.21, 0.01)), 0.04, 1, 0.01);
  }
  return dist();
}, { step: 0.7 });

// --- Zorbcaps: Golem v1 --------------------------------------------------------------------------------------
// A soft-edged key of clay with a face cut into the top: a brow that drops between two slots of eyes, and a lip with nicks in it.

const GOLEM_ONE_NICKS = [[-0.4, 0.028, 0.1], [-0.17, 0.035, 0.17], [0.13, 0.03, 0.12], [0.39, 0.035, 0.15]];

model('fcc2f092', 'Zorbcaps', 'Golem v1', 'body plate band eye', { plate: 'body', band: 'body', eye: 'band' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.72, 0.2, 0, 1.2), 0);
  if (z > 0.5 && dist() < 0.3) {
    paint(1.08 - z + 0.06 * noise(x * 3, y * 3, z * 3, 5), 1);
    // The groove under the brow, open at both sides.
    const brow = y - 0.24 + 0.26 * smooth(0.27, 0.21, ax), lip = -0.17 + 0.03 * sin(x * 8 + 1) - y, g = max(brow, lip);
    carve(max(g, 1.02 - z), 0.03, 2);
    if (ax > 0.5) carve(max(g, 0.98 - 0.28 * z - ax), 0.03, 2);
    // Eyes: slots under the brow.
    carve(max(rect(ax - 0.45, y - 0.14, 0.17, 0.085, 0.03), 0.76 - z), 0.02, 3);
    for (const [a, w, h] of GOLEM_ONE_NICKS) carve(max((abs(x - a - 0.08 * (y + 0.17)) - w * clamp((y + 0.17 + h) / h)) * 0.9, y + 0.1, 1.08 - z), 0.015);
  }
  if (dist() < 0.05) swell(0.014 * (noise(x * 3.6, y * 3.6, z * 3.6, 4) - 0.5));
  return dist();
}, { step: 0.7 });

// --- Zorbcaps: Entling v1 ------------------------------------------------------------------------------------
// A stump of soft wood: grain running down a sloping front, two flat round eyes set wide apart, a thin smile and a twig on one side.

const ENTLING_ONE_SMILE = [-0.27, 0.05, -0.22, -0.04, -0.11, -0.11, 0.02, -0.13, 0.15, -0.1, 0.25, -0.03, 0.28, 0.05];
const ENTLING_ONE_CRACKS = [-0.42, 0.95, -0.36, 0.62, -0.36, 0.62, -0.62, 0.66, 0.08, 1.0, 0.02, 0.6, 0.44, 0.95, 0.36, 0.7, -0.1, 0.5, -0.14, 0.2, 0.16, 0.45, 0.12, 0.18, -0.6, -0.1, -0.64, -0.6, 0.5, -0.1, 0.46, -0.55];

model('37f3dc43', 'Zorbcaps', 'Entling v1', 'body eye other smile', { eye: 'body', other: 'eye', smile: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The block, with a torn far edge.
  const i = floor(x * 3.6 + 20.3), far = 0.94 + 0.12 * noise(i * 4.7, 2, 3, 8) - 0.12 * x * x;
  add(smax(smax(wedge(x, y, z, 0.86, 0.24, 1.3, 0.4, 0.2), n - 0.44 + 0.12 * x * x, 0.2), v - far, 0.05), 0);
  // Twigs, broken off short.
  melt(limb(x, y, z, 0.78, 0.36, 0.84, 1.02, 0.4, 0.92, 0.24, 0.17), 0.05, 0);
  if (dist() < 0.07) {
    const u = n > 0.2 ? x : (ax > abs(y) ? y + 3 : x + 7), w = n > 0.2 ? v : z;
    const g = noise(u * 11 + 0.8 * sin(w * 3), w * 1.4, 2, 6);
    swell(0.045 * (g - 0.5) * smooth(-0.95, -0.5, v));
    if (g < 0.3 && noise(u * 5, w * 2, 1, 9) > 0.55) swell(-0.02);
  }
  if (n > 0) {
    let c = 9;
    for (let k = 0; k < ENTLING_ONE_CRACKS.length; k += 4) c = min(c, line(x, v, ENTLING_ONE_CRACKS[k], ENTLING_ONE_CRACKS[k + 1], ENTLING_ONE_CRACKS[k + 2], ENTLING_ONE_CRACKS[k + 3], 0.012));
    sink(c, 0.05, 0, 0.02);
    // Eyes: flat plugs, not quite round.
    const p = ax - 0.6, q = v - 0.34, r = max(hypot(p, q) - 0.205, abs(p) * 0.87 + abs(q) * 0.5 - 0.19, abs(q) - 0.18);
    if (r < 0.15) { sink(r - 0.03, 0.05, 0, 0.02); add(smax(r, abs(n - 0.34) - 0.12, 0.04), x < 0 ? 1 : 2); }
    let d = 9;
    for (let k = 2; k < ENTLING_ONE_SMILE.length; k += 2) d = min(d, line(x, v, ENTLING_ONE_SMILE[k - 2], ENTLING_ONE_SMILE[k - 1], ENTLING_ONE_SMILE[k], ENTLING_ONE_SMILE[k + 1], 0.028));
    sink(d, 0.08, 3, 0.02);
  }
  return dist();
}, { step: 0.6 });

// --- Zorbcaps: Zparkey ---------------------------------------------------------------------------------------
// A dead chameleon as a dome: one hooded eye left, the skin torn away over the other so that the skull and its ribs show,
// a crest that starts in a point above the snout, warts along the jaw and a foot at the corner.

const ZPARKEY_WARTS = [
  -0.72, 0.34, 0.07, -0.55, 0.42, 0.06, -0.38, 0.36, 0.07, -0.62, 0.2, 0.06, -0.44, 0.22, 0.07, -0.24, 0.26, 0.06, -0.3, 0.44, 0.05, -0.76, 0.16, 0.05, -0.12, 0.38, 0.05,
  -0.1, 0.18, 0.06, 0.08, 0.28, 0.055, 0.24, 0.17, 0.06, 0.4, 0.27, 0.055, -0.28, 0.12, 0.05,
];
const ZPARKEY_FLANK = [-0.5, 0.3, 0.06, -0.34, 0.2, 0.07, -0.18, 0.32, 0.06, 0, 0.2, 0.07, 0.16, 0.3, 0.06, 0.32, 0.2, 0.07, 0.5, 0.3, 0.06, 0.64, 0.2, 0.06];

model('acf9a2f8', 'Zorbcaps', 'Zparkey', 'body bone hollow', { hollow: 'body' }, (x, y, z) => {
  const ax = abs(x), v = (y + 0.7) * 0.5 + (z - 0.7) * 0.866, n = (z - 0.7) * 0.5 - (y + 0.7) * 0.866;
  begin();
  add(smax(cap(x, y, z, 0.5, 0.6, 0, 1.7), egg(x, y - 0.08, z, 1.3, 1.3, 1.34), 0.3), 0);
  if (dist() > 0.6) return dist() - 0.4;
  // Feet at the front corners.
  const fa = (ax - y) * 0.7071 - 1.13, fb = (ax + y) * 0.7071;
  melt(box(fa + 0.2 * z, fb, z - 0.2, 0.2, 0.2, 0.26, 0.1) , 0.06, 0);
  if (dist() < 0.06 && y < -0.7 && ax > 0.7) for (const h of [0.1, 0.2]) if (abs(fb) < 0.2) swell(-0.055 * smooth(0.03, 0, abs(z - h)));
  // The tear, and what lies under it.
  const t = x < -0.3 ? 9 : min(egg(x - 0.34, v - 0.08, n, 0.4, 0.4, 0.5), egg(x - 0.74, y + 0.16, z - 0.86, 0.5, 0.62, 0.44), egg(x - 0.6, y + 0.5, z - 0.84, 0.34, 0.34, 0.42)) + 0.045 * sin(x * 13 + z * 11 + y * 9);
  if (t < 0.2) {
    melt(smax(abs(t) - 0.05, dist() - 0.035, 0.05), 0.04, 0);
    const b = dist();
    carve(max(t, -b - 0.2), 0.03, 2);
    // Skull: the socket and the cheek behind it, then a wedge of dark, then plates of bone lying close together.
    const e = hypot(x - 0.3, v - 0.06), w = atan2(x, 0.12 - y) - 0.25 * (z - 0.8);
    add(max(t + 0.01, b + 0.02 + 0.5 * max(0, 0.6 - z), -b - 0.24), 1);
    melt(smax(egg(x - 0.44, y + 0.44, z - 0.8, 0.42, 0.42, 0.44), max(t, (w - 0.86) * 0.7), 0.05), 0.04, 1);
    add(hypot(e - 0.26, n - 0.08) - 0.07, 1);
    carve(max(e - 0.215, -0.14 - n), 0.03, 2);
    carve(max((abs(w - 0.94) - 0.035 - 0.1 * clamp((z - 0.65) / 0.4)) * 0.75, t - 0.02, -b - 0.2), 0.02, 2);
    const u = every(w - 1.5, 4, 0.27);
    if (w > 1.05 && material() === 1) { swell(-0.04 * smooth(-0.13, 0.13, u)); if (abs(u) > 0.117 && w < 1.95) paint(-1, 2); }
  }
  // Snout with its nostrils, folds round it and up to the crest.
  melt(egg(x + 0.08, v - 0.06, n - 0.04, 0.16, 0.13, 0.13), 0.08, 0);
  carve(ball(abs(x + 0.08) - 0.06, v - 0.07, n - 0.17, 0.028), 0.02, 0);
  if (x < 0.3 && n > -0.6) for (const [a, b] of [[-0.42, 0.02], [-0.42, -0.1], [-0.32, 0.36], [-0.16, 0.42]]) melt(limb(x, v, n, -0.16, 0.06, 0.06, a, b, -0.02, 0.04, 0.03), 0.03, 0);
  // The hooded eye.
  const p = x + 0.52, q = v - 0.28, w = n + 0.06, e = hypot(p, q);
  melt(egg(p, q, w, 0.38, 0.33, 0.22), 0.05, 0);
  if (e < 0.45) {
    carve(hypot(e - 0.255, w - 0.22) - 0.055, 0.03, 0);
    add(ball(p, q, w - 0.14, 0.215), 0);
    if (dist() < 0.05 && e < 0.21) swell(-0.05 * smooth(0.04, 0, abs(q + 0.06 - 0.6 * p * p)));
  }
  // Crest.
  const c = egg(x, y - 0.08, z, 1.3, 1.3, 1.36);
  melt(smax(max(abs(x) - 0.03 - 0.12 * smooth(-0.42, 0.1, y), c - 0.04 * smooth(0, -0.4, y) + 0.1 * smooth(0, 0.6, y), -0.46 - y), 0.9 - z, 0.04), 0.04, 0);
  add(limb(x, y, z, 0, -0.24, 1.14, 0, -0.5, 1.32, 0.14, 0.025), 0);
  if (dist() < 0.05 && z > 0.8 && x < 0.3 && e > 0.4) swell(-0.03 * smooth(0.5, 0.75, sin(atan2(y + 0.55, x + 0.02) * 13)) * smooth(0.1, 0.2, abs(x)));
  // Warts.
  if (z < 0.6) {
    if (y < -0.5) for (let i = 0; i < ZPARKEY_WARTS.length; i += 3) melt(ball(x - ZPARKEY_WARTS[i], z - ZPARKEY_WARTS[i + 1], y + 0.99 - 0.36 * ZPARKEY_WARTS[i + 1], ZPARKEY_WARTS[i + 2]), 0.02, 0);
    if (x > 0.5) for (let i = 0; i < ZPARKEY_FLANK.length; i += 3) melt(ball(y - ZPARKEY_FLANK[i], z - ZPARKEY_FLANK[i + 1], x - 0.99 + 0.36 * ZPARKEY_FLANK[i + 1], ZPARKEY_FLANK[i + 2]), 0.02, 0);
  }
  return dist();
}, { step: 0.6 });

// --- Atelier Rng: Eddy ---------------------------------------------------------------------------------------
// An old cartoon bear on a furry key: goggling eyes, thick arched brows, a drop of a nose and a grin from ear to ear.

model('b3f91169', 'Atelier Rng', 'Eddy', 'body eye ink lip mouth fang tongue ear', { eye: 'body', ink: 'body', lip: 'body', mouth: 'body', fang: 'eye', tongue: 'mouth', ear: 'lip' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.12, 1.3, 0.32, 0.12), 0);
  if (dist() < 0.09) {
    // Fur: tufts lying over each other, round the sides and under the chin.
    if (n < 0.27) { const u = ax > abs(y) ? y : x; swell(0.09 * (scales(u, z + 0.03 * sin(u * 9), 0.27, 0.22) - 0.6)); }
    else if (v < -0.6 || ax > 0.78) swell(0.06 * (scales(x, v, 0.24, 0.2) - 0.6));
  }
  // Ears.
  add(smax(hypot(ax - 0.74, v - 0.86) - 0.23, abs(n - 0.18) - 0.12, 0.08), 0);
  carve(ball(ax - 0.74, v - 0.86, n - 0.34, 0.15), 0.03, 7);
  if (n > 0) {
    // Mouth, with the lip all round it.
    const top = v + 0.34 - 0.62 * x * x, m = smax(disc(x, v + 0.06, 0.72, 0.82), top, 0.06);
    melt(egg(x, v + 0.34, n - 0.16, 0.74, 0.6, 0.3), 0.1, 0);
    carve(max(m, 0.22 - n), 0.05, 4);
    add(smax(egg(x, v + 0.72, n - 0.24, 0.24, 0.17, 0.16), m, 0.03), 6);
    add(smax(hypot(disc(x, v + 0.06, 0.78, 0.88), n - 0.38) - 0.095, v - 0.12, 0.08), 3);
    add(limb(ax, v, n, 0.44, -0.18, 0.42, 0.42, -0.42, 0.44, 0.075, 0.025), 5);
    // Upper lip: a moustache of a muzzle, thickest under the nose.
    melt(tube(ax, v, n, [0, -0.17, 0.5, 0.19, 0.3, -0.16, 0.48, 0.14, 0.62, 0.0, 0.42, 0.11, 0.82, 0.16, 0.32, 0.09]), 0.03, 3);
    // Eyes.
    melt(egg(ax - 0.4, v - 0.34, n - 0.3, 0.37, 0.36, 0.2), 0.03, 0);
    add(egg(ax - 0.4, v - 0.34, n - 0.36, 0.31, 0.3, 0.2), 1);
    add(smax(rect(ax - 0.47, v - 0.34, 0.07, 0.17, 0.065), abs(n - 0.5) - 0.09, 0.03), 2);
    add(tube(ax, v, n, [0.14, 0.68, 0.42, 0.06, 0.34, 0.8, 0.42, 0.075, 0.56, 0.78, 0.4, 0.07, 0.72, 0.62, 0.36, 0.05]), 2);
    // Nose.
    add(smin(egg(x, v + 0.04, n - 0.68, 0.2, 0.12, 0.13), egg(x, v + 0.16, n - 0.66, 0.1, 0.13, 0.12), 0.06), 2);
  }
  return dist();
}, { step: 0.6 });

// --- Atelier Rng: Mechssenger --------------------------------------------------------------------------------
// A pilot in a heavy helmet: the domed visor hides his eyes, a hose runs down each cheek and a toothed dial sits on either side.

const MECHSSENGER_HOSE = [0.66, 0.1, 0.3, 0.12, 0.69, -0.24, 0.38, 0.12, 0.62, -0.58, 0.34, 0.12, 0.44, -0.86, 0.2, 0.11];

/** A mouse's or a duck's face worn over the forehead, the messenger's own chin below it. Materials: 1 cap, 7 mask, 8 eye, 9 nose, 10 mouth. */
const mechssengerHead = (head, x, v, n) => {
  const ax = abs(x);
  if (head === 'mouse') {
    add(egg(x, v - 0.46, n - 0.04, 0.72, 0.58, 0.56), 1);
    add(egg(ax - 0.7, v - 0.86, n - 0.06, 0.36, 0.33, 0.13), 1);
    // Mask: two high arches over the eyes, wide cheeks, a pointed snout.
    if (n > 0) {
      const f = smin(smin(disc(ax - 0.24, v - 0.52, 0.25, 0.34), disc(ax - 0.4, v - 0.14, 0.36, 0.2), 0.08), disc(x, v - 0.1, 0.5, 0.26), 0.08);
      add(smax(f, egg(x, v - 0.3, n - 0.12, 0.98, 0.72, 0.62), 0.07), 7);
      melt(egg(x, v - 0.24, n - 0.68, 0.24, 0.16, 0.2), 0.08, 7);
      add(egg(x, v - 0.34, n - 0.88, 0.14, 0.1, 0.1), 9);
      if (dist() < 0.05 && material() === 7) paint(disc(ax - 0.25, v - 0.5, 0.115, 0.17), 8);
      carve(smax(smax(disc(x, v - 0.16, 0.42, 0.24), v - 0.08 - 0.5 * x * x, 0.02), 0.4 - n, 0.02), 0.03, 10);
    }
  } else {
    add(egg(x, v - 0.46, n - 0.06, 0.78, 0.56, 0.58), 7);
    // The sailor's cap, slipped to one side.
    add(smax(egg(x + 0.26, v - 0.88, n - 0.14, 0.58, 0.2, 0.42), -1, 0.01), 1);
    melt(egg(x + 0.42, v - 0.98, n - 0.1, 0.4, 0.17, 0.3), 0.06, 1);
    if (n > 0) {
      paint(disc(ax - 0.26, v - 0.52, 0.12, 0.18), 8);
      // The bill, spread wide, corners turned up.
      const b = 0.14 + 0.3 * x * x;
      add(smax(egg(x, v - b, n - 0.62, 0.66, 0.16, 0.4), -1, 0.01), 9);
      add(egg(x, v - b + 0.12, n - 0.54, 0.5, 0.09, 0.34), 10);
      melt(egg(x, v - 0.3, n - 0.66, 0.2, 0.14, 0.16), 0.08, 9);
    }
  }
};

const mechssenger = (head) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.16, 1.15, 0.2, 0.16), 0);
  // Dials on the sides: a round housing with a toothed wheel in it.
  const p = y + 0.36, q = z - 0.44, r = hypot(p, q);
  if (ax > 0.7) {
    const w = ax + 0.16 * z;
    add(smax(r - 0.44, w - 1.09, 0.08), 0);
    carve(max(r - 0.36, 1.02 - w), 0.03, 6);
    add(smax(r - 0.27 - 0.05 * clamp(2 * sin(atan2(q, p) * 8), -1, 1), abs(w - 1.02) - 0.06, 0.02), 5);
    carve(max(r - 0.1, 0.99 - w), 0.02, 6);
    // Vents above and behind them.
    if (y > 0.05 && dist() < 0.05) swell(0.03 * sign(sin(z * 26 + y * 8)) * smooth(0.2, 0.17, abs(y - 0.45)) * smooth(0.5, 0.6, z));
  }
  if (n > -0.3) {
    carve(max(rect(x, v + 0.7, 0.64, 0.84, 0.1), 0.1 - n), 0.06, 6);
    if (material() === 6 && dist() < 0.05 && v < -0.6) swell(0.03 * sin(v * 40 + 6 * x * x));
    // Face: what the visor leaves free.
    add(egg(x, v + 0.22, n - 0.04, 0.56, 0.62, 0.42), 2);
    if (!head) melt(egg(ax - 0.28, v + 0.2, n - 0.32, 0.2, 0.16, 0.14), 0.1, 2);
    melt(egg(x, v + 0.72, n - 0.3, 0.17, 0.12, 0.13), 0.1, 2);
    if (!head) melt(limb(x, v, n, 0, 0.1, 0.46, 0, -0.2, 0.6, 0.06, 0.085), 0.05, 2);
    melt(egg(ax - 0.09, v + 0.22, n - 0.5, 0.065, 0.055, 0.07), 0.03, 2);
    melt(limb(ax, v, n, 0, -0.42, 0.47, 0.17, -0.45, 0.42, 0.05, 0.025), 0.02, 2);
    melt(limb(ax, v, n, 0, -0.52, 0.46, 0.13, -0.5, 0.42, 0.055, 0.03), 0.02, 2);
    if (!head && material() === 2) paint(min(disc((ax - 0.33) * 0.95 + (v + 0.2) * 0.3, v + 0.2 - (ax - 0.33) * 0.3, 0.1, 0.06), disc((ax - 0.27) * 0.95 + (v + 0.36) * 0.3, v + 0.36 - (ax - 0.27) * 0.3, 0.08, 0.05)), 3);
    add(tube(ax, v, n, MECHSSENGER_HOSE) - 0.02 * sin(v * 52 + ax * 10), 4);
    if (head) { mechssengerHead(head, x, v, n); return dist(); }
    // Visor.
    add(smax(smax(egg(x, v - 0.3, n + 0.2, 0.92, 1.0, 0.9), ax - 0.76, 0.1), max(0.0 - v + 0.05 * x * x, v - 1.06), 0.06), 1);
  }
  return dist();
};

model('b15e9daa', 'Atelier Rng', 'Mechssenger', 'body visor face patch hose gear collar mask eye nose mouth', { collar: 'body', gear: 'body', hose: 'body', patch: 'face' }, mechssenger(), { step: 0.6, shapes: {
  mouse: { map: mechssenger('mouse'), of: (name) => name === 'Mic-key' },
  duck: { map: mechssenger('duck'), of: (name) => name === 'Duc-key' },
} });

// --- Atelier Rng: Space Rabbit ----------------------------------------------------------------------------
// A rabbit's face behind the square window of a space suit: ears in two fat tubes with collars, a ribbed hose
// between them, dials and bolted plates down both sides, padded armour in front.

const rabbitEars = [0.45, 0.56, 1.1, 0.22, 0.47, 0.7, 1.62, 0.205];

model('a7911027', 'Atelier Rng', 'Space Rabbit', 'body face eye tongue ear', { face: 'body', eye: 'face', tongue: 'face', ear: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.92, v = y * 0.9 + Z * 0.436, n = Z * 0.9 - y * 0.436;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.05, 0, 1.24), n, 0.08), 0);
  if (dist() > 0.95) return dist() - 0.75;
  if (dist() < 0.12 && n < -0.06) {
    // Armour on the walls: a ledge at the foot, hoses, pads.
    const f = abs(y) > ax, u = f ? x : y, k = every(u, f ? 5 : 4, f ? 0.36 : 0.44);
    if (z < 0.2) swell(0.03);
    else if (z < 0.42) swell(0.045 - 0.05 * (abs(z - 0.31) / 0.11) ** 3 - (abs(abs(k) - 0.18) < 0.025 ? 0.04 : 0));
    else if (z < 0.66) swell(0.05 * sin((z - 0.42) * 26) * (abs(u) < 0.2 ? 0 : 1) + (abs(u) < 0.2 ? 0.035 : 0));
    else swell(rect(k, z - 0.86, 0.14, 0.15, 0.03) < 0 ? 0.04 : 0);
  }
  if (z > 0.35) {
    // Frame: a dial above, a plate with two bolts below it, a ribbed hose down to the corner.
    const d = hypot(v - 0.46, n + 0.12);
    if (ax > 0.6) {
      add(smax(d - 0.19, abs(ax - 0.86) - 0.13, 0.04), 0);
      if (d < 0.19 && ax > 0.9) { const r = abs(d - 0.1); if (r < 0.03 && dist() < 0.08) swell(-0.035); }
      add(box(ax - 0.86, v - 0.06, n + 0.03, 0.14, 0.17, 0.13, 0.04), 0);
      if (n > 0) for (let i = -1; i < 2; i += 2) add(ring(ax - 0.86, v - 0.06 - i * 0.08, n - 0.1, 0.045, 0.026), 0);
      melt(limb(ax, v, n, 0.85, -0.2, 0, 0.87, -0.66, -0.06, 0.1, 0.1) - 0.022 * cos(v * 44), 0.03, 0);
    }
    // Bottom rail with a slotted plate in the middle.
    if (v < -0.55) { add(box(x, v + 0.79, n + 0.03, 0.66, 0.06, 0.07, 0.04), 0); add(box(x, v + 0.8, n + 0.01, 0.2, 0.08, 0.1, 0.03), 0); if (dist() < 0.05 && ax < 0.15 && n > 0) swell(-0.03 * (abs(every(x, 3, 0.1)) < 0.026 ? 1 : 0)); }
    // The window and the face in it.
    const w = rect(x, v + 0.06, 0.67, 0.65, 0.04), u = v + 0.06;
    if (w < 0.2 && n > -0.4) {
      carve(max(w, -0.14 - n), 0.02, 0);
      const e = min(0.67 - ax, 0.65 - abs(u));
      add(max(w + 0.012, n + 0.03 - 0.02 * sin((ax > abs(u) ? u : x) * 44) * smooth(0.18, 0.04, e)), 1);
      add(smax(smin(egg(x, u - 0.03, n + 0.06, 0.63, 0.66, 0.36), box(x, u, n + 0.1, 0.62, 0.6, 0.26, 0.24), 0.1), w + 0.05, 0.05), 1);
      if (n > -0.02) {
        // Broad brow, wide cheeks that sag to either side of a small split nose.
        melt(egg(ax - 0.2, u + 0.2, n - 0.26, 0.29, 0.21, 0.16), 0.1, 1);
        melt(egg(x, u - 0.1, n - 0.24, 0.2, 0.32, 0.12), 0.14, 1);
        const p = (ax - 0.31) * 0.96 + (u - 0.17) * 0.28, q = (u - 0.17) * 0.96 - (ax - 0.31) * 0.28;
        carve(egg(p, q, n - 0.42, 0.2, 0.11, 0.17), 0.05, 1);
        add(egg(p, q, n - 0.24, 0.165, 0.095, 0.07), 2);
        add(egg(x, u + 0.05, n - 0.4, 0.1, 0.055, 0.06), 1);
        carve(limb(ax, u, n, 0, -0.1, 0.45, 0, -0.27, 0.45, 0.022), 0.03, 1);
        carve(limb(ax, u, n, 0, -0.27, 0.45, 0.26, -0.39, 0.34, 0.025), 0.03, 1);
        add(egg(x, u + 0.38, n - 0.32, 0.085, 0.12, 0.08), 3);
      }
    }
  }
  if (z > 0.8) {
    add(tube(ax, y, z, rabbitEars), 4);
    add(limb(ax, y, z, 0.45, 0.56, 1.1, 0.455, 0.6, 1.24, 0.265, 0.265), 0);
    add(limb(x, y, z, -0.3, 0.64, 1.22, 0.3, 0.64, 1.22, 0.14) - 0.016 * cos(x * 52), 0);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Atelier Rng: ZKU -------------------------------------------------------------------------------------
// A mobile suit's helmet with one round eye in a black slot, small windows at the temples, and a fat pipe right
// across the snout over a slatted grille.

const zkuPipe = [0, -0.26, 0.63, 0.205, 0.5, -0.27, 0.59, 0.205, 0.56, -0.28, 0.54, 0.155, 0.84, -0.32, 0.32, 0.155, 1.03, -0.34, 0.1, 0.13];

model('c4b9ebbd', 'Atelier Rng', 'ZKU', 'body base slot eye groove', { groove: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.96, 0.08, 0, 0.3), 1);
  // The helmet: a broad dome above, a jaw that narrows below.
  const hull = smax(box(x, v - 0.0, n + 0.12 + 0.07 * smooth(-0.4, -0.56, v), 0.96, 1.06, 0.72, 0.42), ax - 0.96 - 0.5 * min(0, v + 0.42), 0.24);
  add(max(hull, 0.14 - z), 0);
  if (dist() > 0.7) return dist() - 0.5;
  // The dome is beaten into flat panels, with a seam on either side of the crown.
  if (material() === 0 && v > 0.3 && dist() < 0.06) { swell(0.05 * (abs(every(x, 5, 0.36)) + abs(every(v - 0.6, 3, 0.3)) - 0.12)); sink(abs(ax - 0.36) - 0.014, 0.05, 4, 0.02); }
  if (n > -0.3) {
    // Peak over the slot, and the slot itself.
    const top = 0.33 - 0.1 * x * x;
    melt(max(abs(v - top - 0.06) - 0.05, hull - 0.05, -n), 0.05, 0);
    carve(max(rect(x, v - 0.12 + 0.05 * x * x, 0.66, 0.185, 0.05), -hull - 0.17), 0.02, 2);
    carve(max(rect(ax - 0.84 + 0.18 * (v - 0.05), v - 0.05, 0.065, 0.2, 0.04), -hull - 0.2, -n - 0.1), 0.02, 2);
    add(smax(hypot(x, v - 0.12) - 0.135, abs(n - 0.46) - 0.1, 0.03), 3);
    // Cheek plate under the slot, then the pipe with its collars.
    if (v < 0.1) {
      melt(max(abs(v + 0.1) - 0.04, hull - 0.045, ax - 0.76, -n), 0.03, 0);
      add(tube(ax, v, n, zkuPipe), 0);
      if (v < -0.4 && v > -0.5 && dist() < 0.03 && n < 0.62 && ax < 0.7) paint(tube(ax, v + 0.05, n - 0.02, zkuPipe) - 0.02, 4);
      add(limb(ax, v, n, 0.63, -0.29, 0.45, 0.68, -0.295, 0.42, 0.19), 0);
      add(limb(ax, v, n, 0.82, -0.32, 0.31, 0.86, -0.325, 0.28, 0.185), 0);
      add(ball(ax - 1.02, v + 0.34, n - 0.1, 0.155), 0);
      // Grille.
      const g = rect(x, v + 0.66, 0.31 - 0.1 * (v + 0.66), 0.25, 0.05);
      add(smax(g, abs(n - 0.58 - 0.12 * v) - 0.2, 0.03), 0);
      if (g < 0) carve(max(g + 0.06, 0.58 - n, abs(every(v + 0.67, 4, 0.105)) - 0.026), 0.015, 4);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { base: '#1c1b1f', slot: '#17151a', eye: '#d42434' } });

// --- Atelier Rng: Chubby Beaver ---------------------------------------------------------------------------
// A fat beaver sitting with its feet out: heavy-lidded eyes looking aside, a broad muzzle with two long teeth,
// and its flat tail standing up behind.

model('b6abbd54', 'Atelier Rng', 'Chubby Beaver', 'body tan eye pupil glint nose tooth tail belly pad', { belly: 'tan', pad: 'tan' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.5, 0.3, 0, 0.55), 0);
  melt(egg(x, y - 0.12, z - 0.3, 0.9, 0.86, 0.78), 0.2, 0);
  melt(egg(x, v + 0.36, n - 0.1, 0.84, 0.64, 0.62), 0.24, 0);
  add(egg(x, y - 0.74, z - 1.5, 0.29, 0.1, 0.54), 7);
  if (dist() > 0.95) return dist() - 0.75;
  melt(egg(x, v - 0.4, n - 0.2, 0.62, 0.57, 0.5), 0.2, 0);
  if (dist() < 0.06) {
    if (material() === 0) swell(0.07 * (noise(x * 12, z * 5 + 2 * noise(x * 4, y * 4, z * 4, 2), y * 9, 4) - 0.5));
    if (material() === 7) swell(-0.02 * (abs(x * 8 - floor(x * 8) - 0.5) < 0.12 || abs(z * 7 - floor(z * 7) - 0.5) < 0.12 ? 1 : 0));
  }
  // Ears.
  add(egg(ax - 0.44, v - 0.88, n - 0.24, 0.155, 0.155, 0.1), 1);
  carve(ball(ax - 0.44, v - 0.88, n - 0.38, 0.08), 0.03, 1);
  if (n > 0) {
    if (v > -0.35) {
      // Eyes: tan lids hang over the outer half.
      const p = ax - 0.29, q = v - 0.53;
      add(egg(p, q, n - 0.56, 0.24, 0.255, 0.18), 1);
      carve(egg(p, q + 0.045, n - 0.8, 0.19, 0.19, 0.17), 0.02, 2);
      add(egg(p, q + 0.045, n - 0.64, 0.19, 0.19, 0.08), 2);
      const px = x - (x > 0 ? 0.23 : -0.31), py = v - 0.5;
      if (material() === 2) { paint(disc(px, py, 0.12, 0.145), 3); paint(hypot(px + 0.03, py - 0.055) - 0.045, 4); }
      // Muzzle, nose, teeth.
      add(egg(ax - 0.16, v - 0.13, n - 0.66, 0.26, 0.2, 0.22), 1);
      melt(egg(x, v - 0.22, n - 0.68, 0.22, 0.17, 0.18), 0.06, 1);
      if (material() === 1 && ax < 0.44 && v < 0.24 && n > 0.6 && dist() < 0.05) { swell(0.008 * sin(v * 50 + ax * 14)); carve(max(ax - 0.014, v - 0.2), 0.02, 9); }
      add(egg(x, v - 0.31, n - 0.86, 0.14, 0.09, 0.09), 5);
      add(box(ax - 0.082, v + 0.13, n - 0.72, 0.078, 0.17, 0.05, 0.025), 6);
    }
    if (v < 0) {
      paint(max(disc(x, v + 0.62, 0.42, 0.4), -n), 8);
      // Arms hang at the sides, paws in front.
      melt(limb(ax, v, n, 0.62, -0.04, 0.3, 0.86, -0.26, 0.28, 0.18, 0.14), 0.05, 0);
      add(egg(ax - 0.9, v + 0.36, n - 0.32, 0.14, 0.16, 0.12), 1);
      if (ax > 0.76) add(egg(every(ax - 0.9, 3, 0.09), v + 0.48, n - 0.36, 0.05, 0.1, 0.07), 1);
      // Feet, soles to the front.
      const f = ax - 0.56, g = v + 0.72;
      melt(egg(f, g, n - 0.42, 0.25, 0.28, 0.2), 0.06, 0);
      add(egg(f, g, n - 0.6, 0.21, 0.29, 0.12), 1);
      if (material() === 1) paint(max(abs(every(g + 0.05 + 0.3 * f, 3, 0.15)) - 0.026, abs(f) - 0.13, 0.62 - n), 9);
      add(egg(every(f, 4, 0.11), g - 0.25 + 1.2 * f * f, n - 0.62, 0.062, 0.08, 0.08), 1);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#f4f1ea', pupil: '#1b1816', glint: '#ffffff', nose: '#1b1816' } });

// --- Bhomass Caps: Tantrum --------------------------------------------------------------------------------
// The furious baby without its blindfold: eyes squeezed shut, a crooked howl of a mouth, two small horns, a hairline
// that comes to a point. The round head lies face up on a slab of rubble.

const TANTRUM_HAIR = [-0.3, 0.4, 0, 0.4, 0.07, 0.46, 0.2, 0.58, 0.38, 0.62, 0.56, 0.56, 0.7, 0.42, 0.79, 0.2, 0.84, -0.05, 1.1, -0.05, 1.1, 1.2, -0.3, 1.2];

model('2cb9c101', 'Bhomass Caps', 'Tantrum', 'body skin hair horn mouth', { skin: 'body', hair: 'skin', horn: 'skin', mouth: 'skin' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.66, v = y * 0.94 + Z * 0.34 + 0.05, n = Z * 0.94 - y * 0.34;
  begin();
  add(cap(x, y, z, 0.95, 0.03, 0, 0.5), 0);
  if (dist() < 0.14) swell(0.1 * (noise(x * 3.6, y * 3.6, z * 3.6, 6) - 0.4));
  // Head, jowls, chin, ears.
  add(egg(x, v - 0.06, n - 0.08, 0.88, 0.82, 0.68), 1);
  if (dist() > 0.6) return dist() - 0.4;
  melt(egg(ax - 0.34, v + 0.32, n - 0.16, 0.5, 0.42, 0.5), 0.14, 1);
  melt(egg(x, v + 0.66, n - 0.24, 0.26, 0.15, 0.2), 0.12, 1);
  melt(egg(ax - 0.87, v + 0.1, n - 0.2, 0.12, 0.15, 0.12), 0.05, 1);
  if (n > 0.2 && dist() < 0.25) {
    if (dist() < 0.12) raise(poly(ax, v, TANTRUM_HAIR), 0.06, 2, 0.02);
    // Shut eyes: a round lid pressed down on a crease and a bag.
    const p = ax - 0.36, q = v - 0.21, e = disc(p, q, 0.2, 0.165);
    melt(egg(p, q, n - 0.62, 0.19, 0.155, 0.17), 0.02, 1);
    if (abs(e) < 0.1) { sink(abs(e + 0.01) - 0.012 - 0.022 * smooth(0.02, -0.1, q), 0.04, q < -0.02 ? 4 : 1, 0.015); }
    melt(limb(ax, v, n, 0.22, -0.03, 0.7, 0.5, -0.02, 0.62, 0.035, 0.035), 0.04, 1);
    add(ball(x, v + 0.06, n - 0.76, 0.095), 1);
    // The mouth: high on one side, sagging on the other, with a thick lip.
    const m = smin(disc(x + 0.03, v + 0.36, 0.12, 0.075), disc(x - 0.16, v + 0.28, 0.1, 0.05), 0.1);
    if (m < 0.2) { melt(hypot(max(m - 0.02, -0.05), n - 0.71) - 0.045, 0.06, 1); carve(max(m, 0.58 - n), 0.02, 4); }
  }
  add(tube(ax, v, n, [0.58, 0.72, 0.3, 0.15, 0.62, 0.86, 0.5, 0.1, 0.64, 0.92, 0.66, 0.055, 0.61, 0.94, 0.76, 0.03]), 3);
  return max(dist(), -z);
}, { step: 0.6 });

// --- Bhomass Caps: Corn on the cAHHHb ---------------------------------------------------------------------
// A quarter of a cob, kernels in rows round the arch, with a splat thrown across it that has a wailing face.

const cobSplat = [0.11, 0.8, 0.35, 0.68, 0.72, 0.6, 0.8, 0.32, 1.0, 0.16, 0.88, -0.06, 0.94, -0.28, 0.72, -0.38, 0.74, -0.76, 0.48, -0.56, 0.14, -0.42, -0.2, -0.4, -0.26, -0.12, -0.6, 0.08, -0.24, 0.26, -0.2, 0.56];

/** Kernels in a grid; p and q count kernels. Returns 0 in the gaps, 1 on the crown. */
const cobKernel = (p, q) => { const a = 2 * abs(p - floor(p) - 0.5), b = 2 * abs(q - floor(q) - 0.5); return (1 - a ** 5) * (1 - b ** 5); };

model('3dfdcda1', 'Bhomass Caps', 'Corn on the cAHHHb', 'body base splat gap hollow', { base: 'body', splat: 'body', gap: 'body', hollow: 'splat' }, (x, y, z) => {
  const Z = z - 0.24;
  begin();
  const arch = Z > 0 ? disc(x, Z, 0.95, 0.9) : abs(x) - 0.95;
  add(smax(smax(arch, abs(y) - 0.97 + 0.1 * z, 0.1), -z, 0.04), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (z < 0.2) paint(-1, 1);
  if (dist() < 0.14 && z > 0.2 && abs(y) < 0.97 && arch > -0.12) {
    const k = cobKernel(atan2(x, max(Z, 0.001)) * 2.55 + 0.5, y * 4 + 0.02 * sin(x * 9));
    swell(0.1 * k - 0.03); if (k < 0.32) paint(-1, 3);
  }
  if (z > 0.35) {
    const s = poly(x, y, cobSplat) - 0.035;
    if (s < 0.3) {
      // The splat lies over the kernels in one smooth skin, thicker towards the middle.
      add(smax(s, arch - 0.13 + 0.05 * smooth(-0.3, 0, s), 0.09), 2);
      const p = (x - 0.31) * 0.95 - (z - 1.1) * 0.31, h = (z - 1.1) * 0.95 + (x - 0.31) * 0.31, w = y - 0.1 - 0.06 * p, ap = abs(p);
      if (s < 0.05 && h > -0.4) {
        // Sockets under a brow, a long nose, a small open mouth.
        melt(egg(p, w + 0.02, h - 0.05, 0.38, 0.52, 0.16), 0.14, 2);
        carve(egg(ap - 0.2, w - 0.12, h - 0.25, 0.135, 0.1, 0.14), 0.05, 4);
        melt(tube(p, w, h, [0, 0.28, 0.18, 0.05, 0, 0.1, 0.24, 0.055, 0, -0.1, 0.33, 0.085]), 0.05, 2);
        melt(egg(p, w + 0.32, h - 0.17, 0.15, 0.13, 0.1), 0.05, 2);
        carve(egg(p, w + 0.32, h - 0.28, 0.095, 0.08, 0.12), 0.02, 4);
      }
    }
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Bhomass Caps: Mumi v2 --------------------------------------------------------------------------------
// The mummy's head again, higher out of its slab of rubble, wrapped in fewer, flatter bandages: they cross over the eyes and
// once more over the mouth. The slab is strewn with pebbles.

const mumi2Band = (p) => (x, w) => { let d = 9; for (let i = 3; i < p.length; i += 3) { const ax = p[i - 3], ay = p[i - 2], ex = p[i] - ax, ey = p[i + 1] - ay, t = clamp(((x - ax) * ex + (w - ay) * ey) / (ex * ex + ey * ey)); d = min(d, hypot(x - ax - ex * t, w - ay - ey * t) - lerp(p[i - 1], p[i + 2], t)); } return d; };

const mumi2Wraps = [
  [-0.82, 0.16, 0.045, -0.62, 0.52, 0.055, -0.3, 0.77, 0.06, 0.05, 0.89, 0.06, 0.45, 0.9, 0.03],
  [-0.8, 0.38, 0.07, -0.3, 0.53, 0.095, 0.2, 0.56, 0.1, 0.82, 0.44, 0.085],
  [-0.84, -0.14, 0.07, -0.45, -0.05, 0.09, 0.0, 0.1, 0.095, 0.4, 0.2, 0.09, 0.84, 0.22, 0.07],
  [-0.74, 0.46, 0.07, -0.3, 0.33, 0.09, 0.1, 0.15, 0.1, 0.45, -0.04, 0.1, 0.84, -0.2, 0.08],
  [-0.78, -0.18, 0.05, -0.5, -0.4, 0.08, -0.15, -0.58, 0.09, 0.3, -0.7, 0.075],
  [-0.68, -0.58, 0.07, -0.2, -0.57, 0.1, 0.25, -0.51, 0.095, 0.72, -0.33, 0.06],
].map(mumi2Band);
const mumi2Stones = [-0.8, 0.8, 0.075, 0.86, 0.6, 0.08, 0.7, 0.86, 0.055, 0.88, 0.78, 0.045, -0.82, -0.72, 0.09, 0.62, -0.84, 0.09, 0.78, -0.7, 0.055, 0.86, -0.54, 0.045];

model('1caa487b', 'Bhomass Caps', 'Mumi v2', 'body wrap face stone', { wrap: 'body', face: 'body', stone: 'body' }, (x, y, z) => {
  const w = y - 0.02;
  begin();
  add(cap(x, y, z, 0.94, 0.02, 0, 0.55), 0);
  if (dist() < 0.14) swell(0.09 * (noise(x * 4.2, y * 4.2, z * 4.2, 8) - 0.45) + 0.05 * (noise(x * 10, y * 10, z * 10, 2) - 0.5));
  if (z < 0.85) for (let i = 0; i < 24; i += 3) add(ball(x - mumi2Stones[i], y - mumi2Stones[i + 1], z - 0.6, mumi2Stones[i + 2]), 3);
  const f = egg(x, w, z - 0.46, 0.84, 0.93, 0.8);
  add(f, 2);
  if (z > 0.5 && f < 0.3) {
    // Sunken cheeks, nose, lips and chin.
    carve(egg(abs(x) - 0.33, w + 0.2, z - 1.28, 0.2, 0.14, 0.14), 0.1, 2);
    melt(tube(x, w, z, [0, 0.16, 1.26, 0.06, 0, -0.16, 1.37, 0.115]), 0.06, 2);
    melt(egg(abs(x) - 0.1, w + 0.19, z - 1.28, 0.08, 0.07, 0.07), 0.03, 2);
    melt(egg(x, w + 0.7, z - 0.98, 0.21, 0.05, 0.08), 0.04, 2);
    melt(egg(x, w + 0.79, z - 0.88, 0.19, 0.05, 0.08), 0.03, 2);
    for (let i = 0; i < 6; i++) { const d = mumi2Wraps[i](x, w); if (d < 0.2) raise(d, 0.06, 1, 0.02); }
  }
  return max(dist(), 0.012 - z);
}, { step: 0.6 });

// --- Bhomass Caps: Cornom ---------------------------------------------------------------------------------
// A corn cob with ragged white eyes, a grin and a long tongue that swings up over one of them. The lower corners are plain key.

const cornomTongue = [-0.14, -0.66, 0.5, 0.13, 0.16, -0.67, 0.62, 0.18, 0.44, -0.55, 0.66, 0.2, 0.62, -0.28, 0.62, 0.2, 0.68, 0.04, 0.58, 0.18, 0.67, 0.34, 0.58, 0.13, 0.74, 0.62, 0.54, 0.035];
const cornomRag = (x, v, a, b, s) => { const t = atan2(v / b, x / a); return disc(x, v, a, b) - 0.03 * sin(t * 6 + s) - 0.022 * sin(t * 11 + 2 * s); };

model('29a84c7c', 'Bhomass Caps', 'Cornom', 'body eye tongue base mouth tooth gum', { eye: 'body', tongue: 'body', base: 'body', mouth: 'body', tooth: 'eye', gum: 'mouth' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.05, 0, 0.6), 3);
  const arch = disc(x, n + 0.36, 0.93, 0.9);
  add(max(smax(arch, abs(v + 0.02) - 0.97 + 0.12 * abs(x), 0.2), 0.05 - z), 0);
  if (dist() > 0.7) return dist() - 0.45;
  if (material() === 0 && dist() < 0.14 && z > 0.1 && n > -0.45) { const k = cobKernel(atan2(x, n + 0.36) * 2.4 + 0.5, v * 4.1); swell(0.09 * k - 0.03); }
  if (n > 0) {
    // The grin: a dark split between two lips.
    const m = v + 0.5 + 0.17 * smooth(-0.8, 0.0, x) - 0.1 * smooth(0.2, 0.8, x);
    if (abs(m) < 0.4 && abs(x) < 0.85) {
      melt(max(hypot(abs(m) - 0.125, arch - 0.02) - 0.055, abs(x) - 0.76), 0.04, 0);
      carve(max(smax(abs(m) - 0.085, abs(x) - 0.72, 0.1), -arch - 0.16), 0.02, 4);
      if (x < 0.2) {
        add(egg(every(x + 0.32, 6, 0.13), m - 0.03, arch + 0.02, 0.035, 0.07, 0.05), 5);
        add(egg(x + 0.52, m + 0.05, arch + 0.04, 0.09, 0.05, 0.05), 6);
      }
    }
    add(smax(min(cornomRag(x + 0.46, v - 0.28, 0.37, 0.45, 1), cornomRag(x - 0.5, v - 0.36, 0.36, 0.44, 3)), arch - 0.17, 0.1), 1);
    const t = tube(x, v, n, cornomTongue);
    add(t, 2);
    if (material() === 2 && t < 0.05) carve(tube(x, v, n, [0.1, -0.66, 0.84, 0.03, 0.43, -0.54, 0.89, 0.04, 0.61, -0.28, 0.85, 0.04, 0.67, 0.04, 0.79, 0.035, 0.66, 0.32, 0.73, 0.015]), 0.05, 2);
  }
  return max(dist(), -z);
}, { step: 0.6 });

// --- Bhomass Caps: SQSH -----------------------------------------------------------------------------------
// An ordinary tall key that somebody pressed down on: its four corners have crumpled into folds, the top is untouched.

model('71fcf05f', 'Bhomass Caps', 'SQSH', 'body top fold', { top: 'body', fold: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y - 0.04 * z);
  begin();
  add(cap(x, y, z, 0.7, 0.05, 0.1, 1.22), 0);
  if (dist() > 0.3) return dist() - 0.12;
  // Folds: rolls that hang over one another, deepest right on the corner.
  const t = smooth(0.42, 0.1, abs(ax - ay)) * smooth(0.02, 0.14, z) * smooth(1.04, 0.9, z);
  if (t > 0 && ax + ay > 0.9) { const f = (z - 0.1 + 0.12 * abs(ax - ay)) / 0.205, g = f - floor(f); swell(t * (0.17 * sin(PI * g ** 0.7) - 0.05)); if ((g < 0.14 || g > 0.9) && t > 0.25) paint(-1, 2); }
  if (z > 1.07) paint(-1, 1);
  return max(dist(), -z);
}, { step: 0.55 });

// --- Creasi Workshop: Naha --------------------------------------------------------------------------------
// A sulking child on a quilted cushion, in a knitted frog hat with fat lips and goggle eyes, a plaster on the brow,
// striped locks, a cockerel in one fist and a squid in a ribbed sleeve in the other.

const nahaBrim = [-0.7, 0.4, 0.24, 0.1, -0.56, 0.5, 0.46, 0.11, -0.3, 0.58, 0.64, 0.115, 0, 0.61, 0.69, 0.115, 0.3, 0.58, 0.64, 0.115, 0.56, 0.5, 0.46, 0.11, 0.7, 0.4, 0.24, 0.1];
const nahaLips = [[-0.44, 0.8, 0.5, 0.07, -0.28, 0.95, 0.52, 0.085, 0, 0.93, 0.6, 0.075, 0.28, 0.95, 0.52, 0.085, 0.44, 0.8, 0.5, 0.07], [-0.44, 0.8, 0.5, 0.07, -0.24, 0.76, 0.62, 0.075, 0, 0.77, 0.66, 0.07, 0.24, 0.76, 0.62, 0.075, 0.44, 0.8, 0.5, 0.07]];
const nahaLocks = [[0.52, 0.4, 0.42, 0.1, 0.66, 0.2, 0.46, 0.12, 0.66, -0.02, 0.44, 0.07], [0.62, 0.42, 0.26, 0.1, 0.84, 0.22, 0.28, 0.12, 0.86, -0.06, 0.26, 0.06], [0.64, 0.46, 0.08, 0.1, 0.94, 0.3, 0.06, 0.12, 1.02, 0.02, 0.04, 0.06], [0.6, 0.56, -0.08, 0.1, 0.92, 0.5, -0.14, 0.11, 1.06, 0.26, -0.18, 0.05]];

/** A fist seen from the knuckles: three grooves between four fingers. */
const nahaFist = (a, b, c, m) => { const d = egg(a, b, c, 0.23, 0.22, 0.2); if (d > dist() + 0.05) return; add(d, m); if (d < 0.05 && c > 0) carve(limb(a, every(b, 3, 0.105), c, -0.16, 0, 0.17, 0.2, 0, 0.13, 0.02), 0.03, m); };

model('e09ebf28', 'Creasi Workshop', 'Naha', 'body skin hat lips brim goggle pupil hair stripe shirt trim bird comb beak eye cone sleeve bottle sock shoe lace patch mouth', { trim: 'shirt', bottle: 'cone', beak: 'comb' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Cushion, buttoned into diamonds.
  add(wedge(x, y, z, 0.86, 0.14, 1.0, 0.02, 0.14), 0);
  add(egg(x, v - 0.56, n - 0.04, 0.64, 0.58, 0.56), 2);
  if (dist() > 0.95) return dist() - 0.75;
  if (material() === 0 && dist() < 0.06) { const u = ax > abs(y) ? y : x, a = (u + z) * 2.6, b = (u - z) * 2.6; swell(0.05 * min(abs(a - round(a)), abs(b - round(b))) - 0.012); }
  if (v > 0.2) {
    if (material() === 2 && dist() < 0.04) swell(0.01 * sin(x * 70) * sin(v * 60));
    const b = tube(x, v, n, nahaBrim);
    add(b < 0.06 ? b + 0.03 * abs(cos(x * 19 / (1 + 0.35 * x * x))) ** 6 : b, 4);
    if (n > 0.2) { add(min(tube(x, v, n, nahaLips[0]), tube(x, v, n, nahaLips[1])), 3); }
    const g = ball(ax - 0.43, v - 1.06, n - 0.3, 0.25);
    add(g, 5);
    if (material() === 5) paint(ball(ax - 0.46, v - 1.02, n - 0.56, 0.075), 6);
  }
  if (n < -0.4) return max(dist(), -z);
  // Striped locks on both sides.
  if (ax > 0.35 && v > -0.3 && ball(ax - 0.76, v - 0.24, n - 0.12, 0.7) < dist()) for (let i = 0; i < 4; i++) add(tube(ax, v, n, nahaLocks[i]), i & 1 ? 8 : 7);
  if (n > 0 && v > -0.35 && v < 0.62 && ax < 0.7 && ball(x, v - 0.2, n - 0.4, 0.7) < dist()) {
    // Face: cross little eyes under a straight brow, jaw set.
    add(egg(x, v - 0.2, n - 0.28, 0.58, 0.48, 0.44), 1);
    melt(egg(ax - 0.27, v - 0.0, n - 0.44, 0.28, 0.22, 0.22), 0.08, 1);
    const p = ax - 0.25, q = v - 0.25;
    add(egg(p, q, n - 0.64, 0.15, 0.11, 0.08), 14);
    if (material() === 14) paint(hypot(p + 0.01, q + 0.005) - 0.042, 6);
    add(limb(ax, v, n, 0.06, 0.29, 0.74, 0.42, 0.39, 0.62, 0.05, 0.05), 1);
    melt(egg(x, v - 0.1, n - 0.78, 0.11, 0.075, 0.08), 0.03, 1);
    if (n > 0.5 && dist() < 0.05) sink(min(line(ax, v, 0, -0.02, 0.13, -0.035, 0.022), line(ax, v, 0.13, -0.035, 0.23, -0.1, 0.022)), 0.05, 22, 0.015);
    const a = (x - 0.08) * 0.92 + (v - 0.36) * 0.39, b = (v - 0.36) * 0.92 - (x - 0.08) * 0.39;
    add(smax(rect(a, b, 0.17, 0.065, 0.055), abs(n - 0.75 + 0.4 * x * x) - 0.05, 0.03), 21);
  }
  if (v < 0.5) {
    // Jumper with a patterned collar, sleeves out to both fists.
    add(egg(x, v + 0.32, n - 0.2, 0.62, 0.42, 0.42), 9);
    add(limb(ax, v, n, 0.46, -0.2, 0.3, 0.74, -0.42, 0.42, 0.2, 0.19), 9);
    const c = tube(ax, v, n, [0, -0.32, 0.62, 0.085, 0.24, -0.29, 0.56, 0.085, 0.44, -0.18, 0.4, 0.08]);
    add(c, 10);
    if (c < 0.03) { const t = x * 7; carve(max(abs(v + 0.31 - 0.05 * (4 * abs(t - floor(t) - 0.5) - 1)) - 0.012, 0.4 - n), 0.02, 9); }
    // Feet: socks in shoes tied with bows.
    const f = ax - 0.2, g = v + 0.76;
    if (ball(f, v + 0.66, n - 0.62, 0.4) < dist()) {
    add(egg(f, v + 0.53, n - 0.62, 0.105, 0.13, 0.14), 18);
    add(egg(f, g, n - 0.6, 0.165, 0.2, 0.22), 19);
    add(ring(f, v + 0.6, n - 0.66, 0.1, 0.05), 19);
    if (n > 0.6) { add(min(ring(abs(f) - 0.065, g - 0.02, n - 0.82, 0.042, 0.02), limb(abs(f), g, n, 0.01, 0, 0.83, 0.07, -0.09, 0.79, 0.022)), 20); }
    }
    if (x < 0 && ball(x + 0.8, v + 0.1, n - 0.45, 0.78) < dist()) {
      // The cockerel: plump behind, wide-eyed, its beak open.
      add(egg(x + 0.95, v + 0.24, n - 0.12, 0.2, 0.36, 0.3) - 0.02 * sin(v * 26 + x * 10), 11);
      const a = x + 0.72, b = v - 0.0;
      add(egg(a, b, n - 0.56, 0.2, 0.24, 0.22), 11);
      add(limb(a, b, n, 0, -0.1, 0.55, 0.02, -0.34, 0.52, 0.17, 0.14), 11);
      for (let i = -1; i < 2; i += 2) { const h = ball(a - 0.0 - i * 0.12, b - 0.07, n - 0.7, 0.115); add(h, 14); if (material() === 14) paint(ball(a - i * 0.125, b - 0.07, n - 0.82, 0.036), 6); }
      add(tube(a, b, n, [0, 0.16, 0.62, 0.075, -0.04, 0.32, 0.6, 0.095, -0.12, 0.42, 0.56, 0.06]), 12);
      add(limb(a, b, n, 0.0, -0.05, 0.78, 0.02, -0.14, 0.9, 0.07, 0.025), 13);
      add(limb(a, b, n, 0.0, -0.13, 0.76, 0.02, -0.21, 0.83, 0.05, 0.025), 13);
      nahaFist(x + 0.7, v + 0.5, n - 0.62, 1);
    } else if (x >= 0 && ball(x - 0.52, v + 0.4, n - 0.72, 0.7) < dist()) {
      // The squid: a pointed cap in a pleated cuff on a round body.
      const a = x - 0.19, b = v + 0.03, p = a * 0.62 - b * 0.785, q = a * 0.785 + b * 0.62, h = n - 0.86 + 0.24 * p, d = hypot(q + 0.05 * sin(p * 9), h);
      add(smax((d - 0.02 - 0.45 * clamp(p, 0, 0.46)) * 0.9, abs(p - 0.2) - 0.24, 0.05), 15);
      add(smax(d - 0.235 - 0.016 * cos(atan2(h, q) * 14), abs(p - 0.48) - 0.085, 0.05), 16);
      add(limb(x, v, n, 0.5, -0.38, 0.74, 0.68, -0.66, 0.64, 0.19, 0.17), 17);
      nahaFist(x - 0.78, v + 0.68, n - 0.66, 1);
    }
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { pupil: '#17151a', eye: '#f6f3ec', mouth: '#7c3a30' } });

// --- Creasi Workshop: shared by Mirage, Chitara, Liora and Miki Nudira --------------------------------------
// Curves that know how far along and how far to the side a point lies, for locks of hair and plaits, and the face
// all four sculpts wear. The basic shapes are written out in a quicker form, since there are many parts.

const mirageLen = (a, b, c = 0) => sqrt(a * a + b * b + c * c);
const mirageEgg = (x, y, z, a, b, c) => {
  const p = x / a, q = y / b, r = z / c, k = sqrt(p * p + q * q + r * r);
  if (k < 1e-4) return -min(a, b, c);
  const s = p / a, t = q / b, w = r / c;
  return (k * (k - 1)) / sqrt(s * s + t * t + w * w);
};
const mirageLimb = (x, y, z, ax, ay, az, bx, by, bz, r1, r2 = r1) => {
  const a = bx - ax, b = by - ay, c = bz - az, px = x - ax, py = y - ay, pz = z - az;
  const t = clamp((px * a + py * b + pz * c) / (a * a + b * b + c * c)), i = px - a * t, j = py - b * t, k = pz - c * t;
  return sqrt(i * i + j * j + k * k) - r1 - (r2 - r1) * t;
};
/** A smooth curve through points x, v, n, radius; k pieces between two points. */
const mirageCurve = (p, k = 3) => {
  const m = p.length / 4, q = [], s = [], at = (i, j) => p[clamp(i, 0, m - 1) * 4 + j];
  for (let i = 0; i < m - 1; i++) for (let u = 0; u < k; u++) { const t = u / k; q.push([0, 1, 2, 3].map((j) => { const a = at(i - 1, j), b = at(i, j), c = at(i + 1, j), d = at(i + 2, j); return j === 3 ? lerp(b, c, t) : b + 0.5 * t * (c - a + t * (2 * a - 5 * b + 4 * c - d + t * (3 * (b - c) + d - a))); })); }
  q.push(p.slice(-4));
  const mid = [0, 1, 2].map((j) => { const l = q.map((e) => e[j]); return (max(...l) + min(...l)) / 2; });
  let r = 0, far = 0; for (const e of q) r = max(r, mirageLen(e[0] - mid[0], e[1] - mid[1], e[2] - mid[2]) + e[3]);
  // Each piece: start, direction, one over its length squared, radius and its change, way so far, length, one over its flat length.
  for (let i = 1; i < q.length; i++) { const [a, b, c, e] = q[i - 1], x = q[i][0] - a, y = q[i][1] - b, z = q[i][2] - c, l = mirageLen(x, y, z); s.push(a, b, c, x, y, z, 1 / (l * l), e, q[i][3] - e, far, l, 1 / (mirageLen(x, y) + 1e-6)); far += l; }
  return { s: Float64Array.from(s), x: mid[0], y: mid[1], z: mid[2], r };
};
let mirageFar = 0, mirageLat = 0;
const miragePath = (x, y, z, { s }) => {
  let best = 9, at = 0, on = 0;
  for (let i = 0; i < s.length; i += 12) {
    const px = x - s[i], py = y - s[i + 1], pz = z - s[i + 2], a = s[i + 3], b = s[i + 4], c = s[i + 5];
    let t = (px * a + py * b + pz * c) * s[i + 6]; t = t < 0 ? 0 : t > 1 ? 1 : t;
    const u = px - a * t, v = py - b * t, w = pz - c * t, d = sqrt(u * u + v * v + w * w) - s[i + 7] - s[i + 8] * t;
    if (d < best) { best = d; at = i; on = t; }
  }
  mirageFar = s[at + 9] + s[at + 10] * on; mirageLat = ((x - s[at]) * s[at + 4] - (y - s[at + 1]) * s[at + 3]) * s[at + 11];
  return best;
};
const mirageNear = (d) => d < dist() + 0.06;
/** True when a curve is too far away to matter here; a far one only counts as its ball. */
const mirageSkip = (x, v, n, c, m) => { const a = x - c.x, b = v - c.y, e = n - c.z, g = sqrt(a * a + b * b + e * e) - c.r; if (g > dist()) return true; if (g > 0.12) { add(g, m); return true; } return false; };
/** A lock of hair: grooves run along it. */
const mirageLock = (x, v, n, c, m, deep = 0.018, fine = 40) => { if (mirageSkip(x, v, n, c, m)) return; const d = miragePath(x, v, n, c); add(d < 0.06 && deep ? d + deep * cos(mirageLat * fine) : d, m); };
/** A plait (side 0) or a twisted cord (side 1). */
const mirageCord = (x, v, n, c, m, pitch = 0.13, side = 0, deep = 0.045) => { if (mirageSkip(x, v, n, c, m)) return; const d = miragePath(x, v, n, c); if (d > 0.08) return add(d, m); const f = (mirageFar + 0.8 * (side ? mirageLat : abs(mirageLat))) / pitch, g = 2 * abs(f - floor(f) - 0.5); add(d + deep * g * g, m); };
/** A young woman's face, eyes on v = 0.1 at e to each side, chin at -0.62; every sculpt paints it itself. */
const mirageFace = (u, v, n, m, e = 0.24) => {
  const a = abs(u);
  add(mirageEgg(u, v - 0.12, n - 0.04, 0.5, 0.56, 0.42), m);
  melt(mirageEgg(u, v + 0.3, n - 0.12, 0.35, 0.33, 0.33), 0.24, m);
  if (n < 0.2) return;
  if (e) carve(mirageEgg(a - e, v - 0.12, n - 0.58, 0.17, 0.09, 0.13), 0.08, m);
  melt(mirageLimb(u, v, n, 0, 0.1, 0.43, 0, -0.08, 0.5, 0.03, 0.055), 0.1, m);
  melt(mirageEgg(u, v + 0.31, n - 0.43, 0.13, 0.075, 0.08), 0.06, m);
};
/** Full lips: a bow above, a rounder half below. */
const mirageLips = (u, v, k = 1) => min(max(disc(abs(u) - 0.045 * k, v + 0.27, 0.085 * k, 0.04 * k), abs(u) - 0.13 * k), disc(u, v + 0.335, 0.095 * k, 0.05 * k));
/** A painted stroke through points x, v, x, v, … */
const mirageStroke = (x, v, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(x, v, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

// --- Creasi Workshop: Mirage --------------------------------------------------------------------------------
// A cat-eared queen of the desert: a smooth hood drawn to a point over the forehead, a rearing cobra, a straight
// fringe with two pointed locks, banded lappets either side of a beaded collar, feathers down the flanks.

const mirageSide = mirageCurve([0.55, 0.52, 0.52, 0.06, 0.62, 0.2, 0.52, 0.085, 0.6, -0.06, 0.54, 0.08, 0.42, -0.27, 0.6, 0.012]);
const mirageWing = [[0.94, 0.42, -0.14, 0.08, 1.02, 0.02, -0.06, 0.12, 1.04, -0.5, 0.02, 0.12, 1.02, -1.0, 0.06, 0.05], [0.94, 0.3, -0.42, 0.1, 1.02, -0.05, -0.32, 0.13, 1.04, -0.6, -0.24, 0.1]].map((p) => mirageCurve(p, 2));
const mirageAsp = mirageCurve([0.98, 0.3, 0.14, 0.05, 1.05, 0.12, 0.14, 0.075, 1.0, -0.1, 0.2, 0.06, 1.06, -0.36, 0.14, 0.015], 2);
const mirageEar = [0.42, 0.94, 0.62, 1.02, 0.85, 1.17, 0.94, 1.14, 1.01, 0.9, 1.0, 0.6], mirageInner = [0.65, 0.89, 0.84, 1.06, 0.92, 0.89, 0.9, 0.7];

model('d97e14f5', 'Creasi Workshop', 'Mirage', 'body skin hair eye lid lip cobra core ear band collar wing', { ear: 'hair', band: 'hair', cobra: 'hair', core: 'lid', collar: 'ear', wing: 'cobra' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.2, 0.02, 0.2), 0);
  melt(mirageEgg(x, v - 0.24, n, 0.95, 0.84, 0.72), 0.12, 0);
  if (dist() > 0.7) return dist() - 0.55;
  carve(max(disc(ax - 0.27, v - 0.05, 0.39, 0.8), 0.12 - n), 0.05, 0);
  if (dist() < 0.05) swell(0.014 * sin(atan2(x, v + 1.6) * 60));
  // Quilted rows behind, feathers and a snake down the flanks.
  if (material() === 0 && y > 0.3 && n < -0.2 && dist() < 0.05) paint(abs(every(y - 0.7, 3, 0.2)) - 0.075, 11);
  if (ax > 0.7 && v < 0.6) { for (const p of mirageWing) mirageLock(ax, v, n, p, 11, 0.022, 44); mirageLock(ax, v, n, mirageAsp, 7, 0); }
  // Ears: a dark shell round a ribbed hollow.
  if (v > 0.4 && ax > 0.3) {
    const e = poly(ax, v, mirageEar) - 0.03, h = n - 0.02 + 0.3 * (ax - 0.7) - 0.05;
    add(smax(e, abs(h) - 0.12, 0.06), 0);
    if (h > 0) { const i = poly(ax, v, mirageInner); sink(i, 0.07, 8, 0.03); if (material() === 8 && dist() < 0.05) swell(0.02 * cos((v - 0.7 * ax) * 42)); }
  }
  if (n < -0.1) return dist();
  if (v < 0.1) {
    // Collar with beads, the ankh, and the lappets bound with rings.
    add(tube(ax, v, n, [0.62, -0.5, 0.2, 0.1, 0.4, -0.78, 0.36, 0.12, 0, -0.88, 0.42, 0.13]), 10);
    if (material() === 10 && dist() < 0.05) { const r = mirageLen(x * 0.9, v + 0.2); raise(max(abs(r - 0.6) - 0.035, abs(every(atan2(x, -v - 0.2), 9, 0.22)) - 0.06), 0.02, 9); sink(min(abs(r - 0.54), abs(r - 0.68)) - 0.01, 0.03, 0, 0.02); }
    add(smax(abs(mirageLen(x, v + 0.8) - 0.1) - 0.045, abs(n - 0.58) - 0.06, 0.04), 7);
    add(box(x, v + 0.97, n - 0.54, 0.16, 0.045, 0.07, 0.03), 7);
    const l = mirageLimb(ax, v, n, 0.74, -0.34, 0.36, 0.66, -0.98, 0.34, 0.2, 0.15), f = (v + 0.42) / -0.125, i = floor(f);
    if (l < 0.1) add(l + 0.035 * (2 * abs(f - i - 0.5)) ** 3, i >= 0 && i < 6 && !(i & 1) ? 9 : 0); else add(l, 0);
  }
  if (mirageNear(box(x, v - 0.1, n - 0.3, 0.72, 0.85, 0.6))) {
    const u = x / 1.3, w = (v - 0.15) / 1.18, h = (n - 0.06) / 1.2;
    mirageFace(u, w, h, 1, 0.25);
    if (h > 0.2 && material() === 1) {
      // Wide calm eyes under heavy pale lids.
      const e = abs(u) - 0.255, f = w - 0.115 - 0.12 * e;
      paint(disc(e, f - 0.03, 0.165, 0.095), 4);
      paint(max(disc(e, f + 0.015, 0.125, 0.085), f - 0.035), 3);
      paint(mirageLips(u, w, 1.1), 5);
    }
    // Fringe cut straight, then the locks at the cheeks.
    const s = mirageEgg(x, v - 0.3, n - 0.1, 0.7, 0.66, 0.56);
    if (s < 0.3) add(smax(smax(s + 0.022 * cos(x * 48), 0.44 - 0.12 * x * x - v, 0.04), 0.1 - n, 0.05), 2); else add(s, 2);
    mirageLock(ax, v, n, mirageSide, 2, 0.016, 44);
  }
  if (v > 0.5 && ax < 0.4) {
    // The cobra rears over the point of the hood.
    add(mirageEgg(x, v - 0.96, n - 0.66, 0.16, 0.26, 0.13), 6);
    add(mirageEgg(x, v - 0.88, n - 0.77, 0.065, 0.18, 0.06), 7);
    add(mirageEgg(x, v - 1.12, n - 0.77, 0.085, 0.09, 0.1), 6);
  }
  return dist();
}, { step: 0.7, defaults: { lid: '#f0ece4', lip: '#d84a54', eye: '#2a2226' } });

// --- Creasi Workshop: Chitara ------------------------------------------------------------------------------
// A warrior looking out of a beast's jaws: blunt fangs over her eyes, tusks curling in from the cheeks, a flared
// crest like a tail fin, knots of cord behind the ears and a feathered eye on each side of the helmet.

const chitaraCrest = [0, 0.4, 0.2, 0.42, 0.27, 0.66, 0.3, 0.88, 0.42, 1.1, 0.6, 1.26, 0.5, 1.3, 0.3, 1.18, 0.12, 1.08, 0, 1.06];
const chitaraRim = mirageCurve([0, 0.5, 0.7, 0.085, 0.3, 0.45, 0.66, 0.09, 0.58, 0.42, 0.56, 0.1, 0.78, 0.2, 0.42, 0.1, 0.84, -0.14, 0.32, 0.1], 2);
const chitaraTusk = mirageCurve([0.84, 0.1, 0.42, 0.05, 0.84, -0.2, 0.5, 0.11, 0.66, -0.42, 0.62, 0.1, 0.44, -0.46, 0.7, 0.065, 0.28, -0.42, 0.74, 0.012]), chitaraTuskB = mirageCurve([0.86, -0.12, 0.42, 0.05, 0.76, -0.4, 0.52, 0.08, 0.56, -0.52, 0.6, 0.055, 0.42, -0.53, 0.64, 0.01]);
const chitaraJaw = mirageCurve([0.96, -0.24, 0.24, 0.1, 0.82, -0.48, 0.38, 0.13, 0.58, -0.74, 0.48, 0.13, 0.28, -0.86, 0.54, 0.12, 0, -0.88, 0.56, 0.12], 2);
const chitaraHorn = mirageCurve([0.8, -0.02, 0.4, 0.05, 0.88, 0.22, 0.4, 0.12, 0.94, 0.44, 0.32, 0.12, 1.0, 0.6, 0.2, 0.07, 1.02, 0.7, 0.08, 0.012]);
const chitaraCords = [[0.62, 0.72, 0.18, 0.08, 0.82, 0.94, 0.12, 0.1, 0.98, 0.94, -0.1, 0.09, 1.0, 0.78, -0.24, 0.06], [0.62, 0.72, 0.18, 0.08, 0.66, 0.98, 0.1, 0.1, 0.72, 1.06, -0.1, 0.1, 0.8, 0.98, -0.32, 0.06], [0.62, 0.72, 0.18, 0.08, 0.9, 0.74, 0.16, 0.1, 1.04, 0.7, -0.02, 0.08, 1.04, 0.58, -0.2, 0.05]].map((p) => mirageCurve(p, 2));
const chitaraTail = mirageCurve([1.0, -0.36, -0.04, 0.08, 1.02, -0.6, 0.02, 0.09, 1.0, -0.86, 0.06, 0.06], 2);

model('cf239726', 'Creasi Workshop', 'Chitara', 'body skin lip tooth crest tusk jaw horn cord disk star fringe', { tusk: 'crest', horn: 'crest', cord: 'horn', fringe: 'star', disk: 'horn', jaw: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  // The helmet: a broad skull of a beast with its mouth wide open.
  add(wedge(x, y, z, 0.88, 0.24, 1.14, 0.06, 0.2), 0);
  melt(mirageEgg(x, v - 0.3, n - 0.02, 0.92, 0.66, 0.66), 0.12, 0);
  if (dist() > 0.95) return dist() - 0.8;
  carve(max(disc(x, v + 0.12, 0.74, 0.62), 0.1 - n), 0.05, 0);
  if (dist() < 0.05 && v > 0.4) sink(max(abs(abs(x) - 0.42) - 0.012, 0.1 - n), 0.03, 0, 0.02);
  if (ax > 0.5) {
    if (v > 0.3) for (const p of chitaraCords) mirageCord(ax, v, n, p, 8, 0.13, 1, 0.035);
    if (v < 0) mirageCord(ax, v, n, chitaraTail, 8, 0.13, 1, 0.035);
    // The eye: a dished plate with a star, a ring, and feathers laid round it like rays.
    const p = (ax - 1.0) * 0.8 + (n - 0.04) * 0.6, a = (n - 0.04) * 0.8 - (ax - 1.0) * 0.6, b = v - 0.1, r = mirageLen(a, b);
    if (mirageNear(max(r - 0.5, abs(p) - 0.12))) {
      const t = atan2(b, a) * 2.55, f = abs(t - round(t));
      add(smax(r - 0.46 + 0.05 * f, abs(p) - 0.07 + 0.09 * f, 0.04), round(t) & 1 ? 11 : 9);
      add(hypot(r - 0.27, p - 0.06) - 0.055, 8);
      add(mirageEgg(a, b, p, 0.25, 0.25, 0.13), 9);
      if (material() === 9 && r < 0.24) paint(sqrt(abs(a)) + sqrt(abs(b)) - 0.44, 10);
    }
  }
  if (n < -0.1) return dist();
  if (mirageNear(box(x, v + 0.12, n - 0.3, 0.76, 0.66, 0.6))) {
    // Only nose, full lips and chin are seen; the dark gum shows above and below.
    mirageFace(x / 1.5, (v - 0.26) / 1.3, (n - 0.12) / 1.2, 1, 0);
    if (material() === 1 && v > 0.44) paint(-1, 0);
    if (n > 0.3 && material() === 1) { paint(mirageLips(x / 1.5, (v - 0.26) / 1.3, 1.25), 2); paint(max(abs(ax - 0.07) - 0.035, abs(v - 0.045) - 0.022), 2); }
    for (const [a, b, r] of [[0.28, 0.27, 0.095], [0.52, 0.25, 0.11]]) add(mirageEgg(ax - a, v - b, n - 0.72 + 0.4 * a, r, 0.15, 0.1), 3);
    for (const [a, b] of [[0.12, -0.7], [0.36, -0.64]]) add(mirageEgg(ax - a, v - b, n - 0.62 + 0.3 * a, 0.08, 0.115, 0.08), 3);
  }
  mirageLock(ax, v, n, chitaraRim, 0, 0);
  if (v < 0.3) {
    mirageLock(ax, v, n, chitaraTuskB, 5, 0.012, 46);
    mirageLock(ax, v, n, chitaraTusk, 5, 0.016, 46);
    mirageLock(ax, v, n, chitaraJaw, 6, 0);
    if (v < -0.4) { add(box(ax - 0.76, v + 0.8, n - 0.06, 0.25, 0.28, 0.3, 0.12), 6); add(mirageEgg(ax - 0.82, v + 0.78, n - 0.37, 0.085, 0.085, 0.06), 7); if (n < 0.5) add(box(x, v + 0.98, n - 0.2, 0.6, 0.12, 0.26, 0.08), 0); }
  }
  mirageLock(ax, v, n, chitaraHorn, 7, 0);
  if (v > 0.3 && ax < 0.7) {
    // The crest: flat, hollow in front, pleated at its foot.
    const s = poly(ax, v, chitaraCrest) - 0.03, h = n - 0.7 + 0.42 * (v - 0.5) - 0.25 * ax * ax;
    let d = smax(s, abs(h) - 0.1, 0.07);
    if (d < 0.05 && v < 0.85) d += 0.02 * cos(ax * 42) * smooth(0.85, 0.6, v);
    add(d, 4);
  }
  return dist();
}, { step: 0.7, defaults: { lip: '#d84a50', tooth: '#d8d0c4' } });

// --- Creasi Workshop: Liora ---------------------------------------------------------------------------------
// An elf with a beast's skull for a crown: its horns are wound with ribbon and curl down past her ears, two thick
// plaits hang in front, blades of paint cross her cheeks, a collar of feathers closes under the chin.

const lioraHorn = mirageCurve([0.34, 0.8, 0.52, 0.12, 0.56, 0.96, 0.48, 0.15, 0.82, 0.84, 0.32, 0.16, 0.99, 0.52, 0.12, 0.14, 1.04, 0.18, -0.06, 0.1, 0.98, -0.1, -0.14, 0.02]);
const lioraPlait = mirageCurve([0.72, 0.56, 0.34, 0.11, 0.82, 0.24, 0.36, 0.16, 0.82, -0.2, 0.38, 0.175, 0.8, -0.62, 0.38, 0.165, 0.76, -0.94, 0.36, 0.12, 0.74, -1.08, 0.34, 0.05], 2);
const lioraLong = mirageCurve([0.56, 0.42, 0.56, 0.02, 0.68, 0.14, 0.58, 0.07, 0.66, -0.16, 0.62, 0.08, 0.5, -0.4, 0.66, 0.05, 0.36, -0.48, 0.67, 0.012]), lioraShort = mirageCurve([-0.72, -0.2, 0.52, 0.05, -0.58, -0.3, 0.6, 0.065, -0.4, -0.31, 0.66, 0.012]);
const lioraBeast = [0, 1.08, 0.2, 1.12, 0.4, 1.02, 0.42, 0.82, 0.28, 0.66, 0.17, 0.5, 0.15, 0.36, 0.08, 0.28, 0, 0.27];
const lioraSocket = [0.12, 0.74, 0.3, 0.86, 0.33, 0.76, 0.22, 0.64];

model('636a49e', 'Creasi Workshop', 'Liora', 'body skin eye ink lip skull horn band plait blade collar feather', { horn: 'skull', blade: 'band', collar: 'skull', feather: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  // Hair falling back over the key.
  add(wedge(x, y, z, 0.86, 0.22, 1.1, 0.0, 0.2), 0);
  melt(mirageEgg(x, v - 0.24, n + 0.12, 0.88, 0.76, 0.48), 0.12, 0);
  if (dist() > 1.0) return dist() - 0.85;
  if (dist() < 0.05) swell(0.018 * sin((ax * 1.2 - 0.3 * v) * 34));
  if (n > -0.1 && mirageNear(box(x, v + 0.1, n - 0.3, 0.7, 0.8, 0.55))) {
    const u = x / 1.3, w = (v + 0.06) / 1.2, h = (n - 0.06) / 1.2;
    mirageFace(u, w, h, 1, 0.27);
    if (h > 0.2 && material() === 1) {
      // Large eyes under a heavy winged lash, straight brows.
      const e = abs(u) - 0.275, f = w - 0.12 - 0.1 * e;
      paint(disc(e, f, 0.15, 0.088), 5);
      paint(disc(e + 0.01, f, 0.09, 0.09), 2);
      paint(mirageLen(e + 0.01, f + 0.005) - 0.042, 3);
      paint(max(disc(e - 0.01, f - 0.012, 0.18, 0.115), 0.06 - f + 0.6 * max(0, e - 0.05) ** 1.5), 3);
      paint(mirageStroke(abs(u), w, [0.11, 0.3, 0.24, 0.355, 0.41, 0.33], 0.021), 3);
      paint(mirageLips(u, w, 1.05), 4);
    }
  }
  if (v < -0.3 && n > -0.2) {
    // The collar's rolled edge and feathers pointing up under it.
    add(tube(ax, v, n, [0.62, -0.58, 0.28, 0.07, 0.36, -0.86, 0.42, 0.08, 0, -0.95, 0.46, 0.08]), 10);
    const r = mirageLen(x, v + 0.2), t = atan2(x, -v - 0.2) * 4.6, f = abs(t - round(t));
    add(smax(r - 0.98 + 0.12 * f, abs(n - 0.24 - 0.05 * f) - 0.12, 0.05), 11);
  }
  // Ears stick out behind the plaits.
  if (ax > 0.6 && v < 0.4 && v > -0.6) { const e = mirageLimb(ax, v, n, 0.74, -0.16, 0.2, 1.16, 0.02, -0.02, 0.16, 0.012); melt(e, 0.04, 1); }
  if (ax > 0.45) mirageCord(ax, v, n, lioraPlait, 8, 0.2, 0, 0.055);
  if (v > -0.3 && !mirageSkip(ax, v, n, lioraHorn, 6)) { const d = miragePath(ax, v, n, lioraHorn), g = mirageFar; add(d + 0.012 * sin(g * 42), (g > 0.2 && g < 0.36) || (g > 0.46 && g < 0.6) ? 7 : 6); if (material() === 7 && dist() < 0.04) swell(0.022); }
  if (v < 0.6 && n > 0.3) { mirageLock(x, v, n, lioraLong, 9, 0); mirageLock(x, v, n, lioraShort, 9, 0); }
  if (v > 0.15 && ax < 0.55 && n > 0) {
    // The skull lies on her brow, muzzle down.
    const s = poly(ax, v, lioraBeast) - 0.02, t = 0.94 - 0.1 * (v - 0.7) - 0.75 * ax * ax - 0.42 * max(0, 0.5 - v);
    add(smax(s, abs(n - t + 0.2) - 0.2, 0.09), 5);
    if (material() === 5 && dist() < 0.1 && n > 0.4) {
      melt(mirageLimb(ax, v, n, 0.14, 0.88, t - 0.02, 0.38, 0.92, t - 0.06, 0.05, 0.05), 0.05, 5);
      sink(poly(ax, v, lioraSocket), 0.13, 3, 0.02);
      sink(mirageEgg(ax - 0.055, v - 0.42, 0, 0.028, 0.06, 1), 0.08, 3, 0.02);
      sink(max(ax - 0.012, 0.6 - v), 0.03, 3, 0.02);
      sink(max(line(ax, v, 0.13, 0.62, 0.11, 0.42, 0.012)), 0.03, 3, 0.02);
    }
    for (const a of [0.05, 0.12]) add(mirageLimb(ax, v, n, a, 0.36, 0.76, a, 0.24, 0.74, 0.035, 0.008), 5);
  }
  return dist();
}, { step: 0.7, defaults: { ink: '#2a2028', lip: '#d8464a', skull: '#d8c0a0' } });

// --- Creasi Workshop: Miki Nudira ---------------------------------------------------------------------------
// Miki as a sea slug: a ruffled fan stands up from her crown, two fleshy frills roll over her eyes and meet at the
// nose, fangs at the corners of the mouth, long locks curl in under the chin over a scarf and a collar with eyes.

const nudiraLeft = mirageCurve([-0.16, 0.12, 0.68, 0.04, -0.3, 0.3, 0.66, 0.1, -0.54, 0.42, 0.56, 0.12, -0.78, 0.36, 0.46, 0.1, -0.82, 0.12, 0.42, 0.04]);
const nudiraRight = mirageCurve([-0.02, 0.12, 0.7, 0.04, 0.12, 0.36, 0.68, 0.11, 0.36, 0.56, 0.6, 0.14, 0.66, 0.58, 0.44, 0.12, 0.88, 0.42, 0.34, 0.05]);
const nudiraLocks = [[0.6, 0.4, 0.48, 0.05, 0.76, 0.04, 0.48, 0.11, 0.78, -0.42, 0.48, 0.12, 0.6, -0.8, 0.52, 0.1, 0.32, -0.98, 0.56, 0.06, 0.12, -0.96, 0.58, 0.012], [-0.74, 0.26, 0.42, 0.05, -0.74, -0.08, 0.46, 0.11, -0.66, -0.44, 0.52, 0.11, -0.48, -0.68, 0.58, 0.08, -0.3, -0.72, 0.62, 0.012]].map((p) => mirageCurve(p));
const nudiraInner = mirageCurve([0.56, 0.3, 0.56, 0.06, 0.58, 0.04, 0.6, 0.1, 0.5, -0.2, 0.62, 0.07, 0.36, -0.28, 0.64, 0.012]);
const nudiraStrap = mirageCurve([-0.94, -0.06, 0.24, 0.05, -0.96, -0.36, 0.32, 0.09, -0.84, -0.72, 0.4, 0.09, -0.6, -1.02, 0.42, 0.05], 2);
const nudiraFall = [[0.84, 0.3, 0.24, 0.06, 0.94, -0.1, 0.26, 0.12, 0.96, -0.6, 0.24, 0.13, 0.86, -1.06, 0.2, 0.06], [0.98, 0.2, 0.0, 0.1, 1.04, -0.3, 0.02, 0.13, 1.02, -0.9, 0.04, 0.08]].map((p) => mirageCurve(p));

model('4d953797', 'Creasi Workshop', 'Miki Nudira', 'body fan frill rim skin lip tooth lock horn scarf collar strap', { rim: 'frill', horn: 'lock', strap: 'collar' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.2, 1.1, 0.02, 0.18), 0);
  melt(mirageEgg(x, v - 0.16, n + 0.04, 0.88, 0.76, 0.5), 0.1, 0);
  if (dist() > 0.9) return dist() - 0.75;
  if (dist() < 0.05) {
    swell(0.02 * sin((x - 0.3 * v) * 30));
    // Eyes down the side of the cloak.
    if (x > 0.7) for (const [a, b] of [[0.0, 0.72], [0.42, 0.62]]) { const r = mirageLen(y - a, z - b); paint(r - 0.11, 6); paint(r - 0.06, 9); }
  }
  if (v > -0.1) {
    // The fan: ribs spread from the brow and end in a scalloped lip.
    const a = x - 0.03, b = v - 0.02, r = mirageLen(a, b), t = atan2(a, b), s = cos(t * 13 + 1.4 * sin(r * 5 + t * 2)), R = 1.14 + 0.028 * s - 0.1 * max(0, abs(t) - 0.9);
    let d = max(smax(r - R, abs(n - 0.42 + 0.3 * r * r - 0.12 * smooth(0.8, 1.15, r)) - 0.13, 0.08), abs(t) - 1.72) * 0.8;
    if (d < 0.08) d += 0.026 * s * smooth(0.25, 0.7, r) + 0.012 * sin(t * 34 + r * 9);
    add(d, 1);
  }
  if (n < -0.25) return dist();
  if (v < -0.2) {
    // Scarf in rolls, then the collar with its row of eyes.
    add(mirageEgg(x, v + 0.98, n - 0.06, 0.74, 0.3, 0.42), 10);
    if (material() === 10 && n > 0.2) for (const [a, b, r] of [[-0.3, -1.0, 0.1], [-0.02, -1.08, 0.06], [0.2, -1.02, 0.085]]) { const e = mirageLen(x - a, v - b) - r; raise(e, 0.03, 6); paint(e + r * 0.5, 9); }
    for (const [b, c] of [[-0.62, 0.42], [-0.78, 0.44]]) add(tube(x, v, n, [-0.6, b + 0.3, c - 0.16, 0.08, -0.3, b + 0.06, c, 0.095, 0.05, b, c + 0.05, 0.1, 0.36, b + 0.07, c, 0.095, 0.64, b + 0.32, c - 0.16, 0.08]), 9);
    if (x < -0.5) { add(box(x + 0.84, v + 0.76, n - 0.06, 0.18, 0.3, 0.3, 0.1), 10); mirageLock(x, v, n, nudiraStrap, 11, 0); if (n > 0) raise(rect(x + 0.88, v + 0.42, 0.075, 0.09, 0.02), 0.03, 11); }
  }
  if (n > 0 && mirageNear(box(x, v + 0.2, n - 0.36, 0.66, 0.5, 0.5))) {
    // Nose, mouth and chin below the frills.
    const u = x / 1.22, w = (v - 0.07) / 1.2, h = (n - 0.12) / 1.2;
    mirageFace(u, w, h, 4, 0);
    if (material() === 4 && v > 0.14) paint(-1, 2);
    if (h > 0.2 && material() === 4) paint(mirageLips(u, w, 1.05), 5);
  }
  if (n > 0.1 && v > -0.4 && v < 0.9) {
    // Frills: a drooping web of folds under a thick rolled edge, one on each side.
    for (const [a, b, p, q, c] of [[-0.44, 0.16, 0.36, 0.28, nudiraLeft], [0.38, 0.25, 0.43, 0.33, nudiraRight]]) {
      const e = mirageEgg(x - a, v - b, n - 0.48, p, q, 0.27);
      add(e < 0.06 ? e + 0.026 * sin(atan2(v + 0.12, x + 0.1) * 15) : e, 2);
      mirageLock(x, v, n, c, 3, 0.012, 40);
    }
    for (const [a, b, r] of [[0.24, -0.03, 0.065], [0.43, 0.0, 0.075], [-0.36, -0.04, 0.065]]) add(mirageLimb(x, v, n, a, b, 0.74 - 0.3 * abs(a), a + 0.02, b - 0.17, 0.76 - 0.3 * abs(a), r, 0.02), 6);
  }
  mirageLock(x, v, n, nudiraInner, 7, 0.012, 46);
  mirageLock(x, v, n, nudiraLocks[0], 8, 0.016, 44);
  mirageLock(x, v, n, nudiraLocks[1], 7, 0.016, 44);
  if (x > 0.5) for (const p of nudiraFall) mirageLock(x, v, n, p, 0, 0.02, 44);
  return dist();
}, { step: 0.7, defaults: { tooth: '#f4f0ea', lip: '#e05450' } });

// --- Dwarf Factory: The Haunted 4 --------------------------------------------------------------------------
// A tall clear key with a drowned scene cast inside, a different one in each: the artwork draws what lies in the resin.

model('7048954c', 'Dwarf Factory', 'The Haunted 4', 'body', {}, (x, y, z) => { begin(); add(cap(x, y, z, 0.68, 0.08, 0.05, 1.3), 0); return dist(); }, { step: 0.8 });

// --- Dwarf Factory: The Camper Badge -----------------------------------------------------------------------
// A scout's badge with a thick bound rim, sewn on top of a bundle: something soft hangs over a firmer block.
// Each one is dressed as a different piece of camping gear, a log pile, a bedroll, a rucksack or a stump under a map.

model('1223edb3', 'Dwarf Factory', 'The Camper Badge', 'body lower rim patch', { lower: 'body', patch: 'body' }, (x, y, z) => {
  const ax = abs(x), ay = abs(y), q = max(ax, ay), t = clamp(z / 0.95);
  begin();
  // The block below, and what is draped over it with an uneven hem.
  add(smax(smax(max(ax, ay) - 0.95 + 0.1 * t, (ax + ay) * 0.707 - 1.26, 0.1), z - 0.5, 0.05), 1);
  const s = ay > ax ? x : y + 3, hem = 0.42 + 0.05 * sin(s * 5.2 + 0.6) + 0.03 * sin(s * 11.3);
  const w = 1.05 - 0.37 * smooth(0.3, 1.02, z);
  add(smax(smax(smax(ax - w, ay - w, 0.3), z - 0.95, 0.12), hem - z, 0.05) * 0.8, 0);
  if (dist() < 0.06) {
    if (material() === 0) swell(0.04 * (noise(x * 3, y * 3, z * 5, 11) - 0.5) + 0.01 * sin(s * 13 + 3 * noise(x * 2, y * 2, z * 2, 3)));
    else swell(0.045 * (noise(s * 9, z * 2.2, 3, 5) - 0.5));
  }
  if (z > 0.7) {
    // The badge: a square with its corners cut, a woven field, a rim bound with cord.
    const e = max(q - 0.64, (ax + ay) * 0.707 - 0.77), h = z - 1.0 - 0.05 * y;
    add(smax(e, abs(h + 0.06) - 0.1, 0.03), 3);
    if (material() === 3 && dist() < 0.05) swell(0.004 * sin(x * 60) * sin(y * 60));
    const r = hypot(e, h - 0.02) - 0.1;
    if (r < 0.1) {
      const cut = (ax + ay) * 0.707 - 0.77 > q - 0.64, a = cut ? (ax - ay) * 0.707 : ay > ax ? x : y;
      add(r - 0.02 * cos(a * 52), 2);
    } else add(r - 0.02, 2);
  }
  return max(dist(), -z);
}, { step: 0.65, defaults: { rim: '#2c3038' } });

// --- Dwarf Factory: G2 Esports Keycap ----------------------------------------------------------------------
// The team's samurai: a steel shield of a mask cut with a G and a 2, one red eye with a scar across it, under a
// wide pointed brim with a pair of curved horns, armour flaring out on both sides.

const g2Brim = [0, 0.03, 0.26, 0.22, 0.6, 0.4, 1.05, 0.71, 1.04, 0.79, 0.62, 0.84, 0.36, 0.96, 0, 0.98];
const g2Horn = [0.09, 0.25, 0.2, 0.2, 0.42, 0.33, 0.6, 0.56, 0.62, 0.78, 0.47, 1.08, 0.38, 1.0, 0.4, 0.74, 0.32, 0.54, 0.12, 0.4];
const g2Mask = [0, -0.93, 0.26, -0.76, 0.46, -0.46, 0.55, -0.08, 0.57, 0.4, 0, 0.4];
const g2Trim = [0.55, 0.42, 0.68, 0.46, 0.76, 0.14, 0.92, -0.14, 1.12, -0.36, 1.0, -0.47, 0.76, -0.22, 0.62, 0.06];
const g2Flap = [0.5, 0.1, 0.62, 0.04, 0.76, -0.24, 1.0, -0.47, 1.1, -0.42, 1.07, -0.62, 0.86, -0.8, 0.62, -0.92, 0.42, -0.72];
// The G on the left half of the mask, the 2 on the right: the dark cuts between the bars.
const g2G = [-0.41, 0.1, -0.2, -0.04, -0.18, -0.13, -0.38, -0.12], g2Hook = [-0.35, -0.29, -0.17, -0.36, -0.17, -0.66, -0.27, -0.55, -0.26, -0.42, -0.33, -0.39];
const g2Two = [0.52, -0.22, 0.3, -0.34, 0.28, -0.42, 0.25, -0.6, 0.13, -0.66, 0.15, -0.42, 0.28, -0.3];
/** The thin seams: across the middle, and down the left cheek. */
const g2Seam = (x, v) => min(line(x, v, -0.19, -0.13, 0, -0.21, 0.016), line(x, v, 0, -0.21, 0.2, -0.17, 0.016), line(x, v, -0.38, -0.12, -0.32, -0.36, 0.012));

model('f18bad17', 'Dwarf Factory', 'G2 Esports Keycap', 'body back brim hex horn mask ink eye trim flap', { back: 'body', flap: 'body', brim: 'body', hex: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, ax = abs(x);
  begin();
  add(wedge(x, y, z, 0.88, 0.14, 1.26, 0.16, 0.1), 0);
  if (dist() > 1.1) return dist() - 0.9;
  if (dist() < 0.06) {
    // Shoulders in their own color, the lower hem too; a row of vents down each side.
    if (v > 0.4 || (z < 0.42 && y < -0.5 && ax < 0.62)) paint(-1, 1);
    if (ax > 0.7 && y > -0.5) sink(max(abs(z - 0.72), abs(y - 0.06) - 0.5) - 0.015, 0.03, 6, 0.02);
    if (ax > 0.7) sink(max(hypot(every(z - 0.42, 3, 0.15), every(y - 0.1, 4, 0.2)) - 0.045, abs(y - 0.1) - 0.44), 0.04, 6, 0.02);
  }
  if (n > -0.2) {
    // Armour flaring from under the mask, a curved bar along its upper edge.
    add(smax(poly(ax, v, g2Flap), abs(n - 0.06 - 0.26 * (1.1 - ax)) - 0.16, 0.05), 9);
    if (material() === 9 && n > 0.1) sink(min(rect(ax - 0.88, v + 0.52, 0.06, 0.02, 0), rect(ax - 0.92, v + 0.57, 0.02, 0.06, 0)), 0.05, 6, 0.015);
    if (material() === 9 && n > 0.1) sink(line(ax, v, 0.6, -0.14, 0.72, -0.76, 0.012), 0.03, 6, 0.02);
    add(smax(poly(ax, v, g2Trim), abs(n - 0.14 - 0.26 * (1.1 - ax)) - 0.15, 0.05), 8);
    // The mask, ridged down the middle.
    const m = poly(ax, v, g2Mask), s = 0.56 - 0.2 * ax - 0.16 * max(0, -v - 0.3);
    add(smax(m, abs(n - s + 0.2) - 0.2, 0.05), 5);
    if (material() === 5 && n > 0.2 && dist() < 0.08) {
      sink(ax - 0.014, 0.05, 6, 0.015);
      sink(min(poly(x, v, g2G), poly(x, v, g2Hook), poly(x, v, g2Two), g2Seam(x, v)), 0.07, 6, 0.015);
      // Red eye in its slot, the scar running through it.
      const e = (x - 0.27) * 0.72 + (v + 0.03) * 0.69, f = (v + 0.03) * 0.72 - (x - 0.27) * 0.69;
      sink(disc(e, f, 0.17, 0.085), 0.03, 6, 0.015);
      raise(disc(e, f + 0.01, 0.135, 0.058), 0.02, 7, 0.02);
      paint(min(line(x, v, 0.4, 0.24, 0.34, 0.08, 0.016), line(x, v, 0.22, -0.16, 0.14, -0.34, 0.016)), 6);
    }
    if (v > -0.05) {
      // Brim like a low roof, the plated dome, the horns with a ring between them.
      const b = poly(ax, v, g2Brim), t = 0.8 - 0.42 * ax - 0.1 * abs(v - 0.4);
      add(smax(b, abs(n - t + 0.12) - 0.12, 0.05), 2);
      if (material() === 2 && ax > 0.8) sink(line(ax, v, 0.9, 0.73, 0.98, 0.75, 0.022), 0.05, 6, 0.02);
      const q = v - 0.72, r = max(ax * 0.9 + abs(q) * 0.45, abs(q));
      add(smax(r - 0.32, n - 0.95 + 0.5 * hypot(x, q) ** 2, 0.06) , 3);
      if (material() === 3) { const h = max(ax * 0.9 + abs(q - 0.04) * 0.45, abs(q - 0.04)); sink(max(abs(h - 0.17) - 0.012, -q - 0.14), 0.04, 6, 0.02); sink(max(min(ax, abs(abs(q) - 0.55 * ax)) - 0.012, 0.18 - h), 0.04, 6, 0.02); }
      add(max(hypot(hypot(x, q) - 0.36, n - 0.76) - 0.035, q + 0.08), 4);
      add(smax(poly(ax, v, g2Horn), abs(n - 0.86 + 0.24 * ax) - 0.12, 0.05), 4);
    }
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { ink: '#1b1a1f', eye: '#e0302c' } });

// --- Dwarf Factory: ArtiSanta Factory ----------------------------------------------------------------------
// A snow globe on a chimney: red bricks between pale stone corners, a hearth with two stockings in front, a
// garland with colored lights all round. Santa, a snowman or a tree with a bear stands in the glass.

model('6c4a401b', 'Dwarf Factory', 'ArtiSanta Factory', 'body stone foot brick dark garland red white gold bronze', {}, (x, y, z) => {
  // The walls spread a little towards the bottom, so that they can be seen from above.
  const k = 1 / (0.99 - 0.14 * clamp(z / 0.8)), X = x * k, Y = y * k, ax = abs(X), ay = abs(Y), q = max(ax, ay), cut = (ax + ay) * 0.707;
  begin();
  add(ball(x, y, z - 1.34, 0.8), 0);
  if (z > 1.0) return min(dist(), hypot(max(q - 1.05, 0), z - 0.84));
  if (q > 1.4) return min(dist(), q - 1.2);
  // The glass sits in a round wooden foot.
  add(hypot(hypot(x, y) - 0.54, z - 0.8) - 0.07, 2);
  // Stone slab with its corners cut off, a corner post under each, the brickwork set back between them.
  add(smax(max(q - 1.0, cut - 1.19), abs(z - 0.72) - 0.065, 0.03), 1);
  add(max(q - 0.98, cut - 1.16, z - 0.7, 0.76 - min(ax, ay)), 1);
  if (z < 0.7) {
    const s = ay > ax ? X : Y;
    add(max(q - 0.94, cut - 1.17, z - 0.7), 3);
    if (material() === 3 && dist() < 0.05) {
      const row = floor((z - 0.1) / 0.19), a = z - 0.1 - 0.19 * (row + 0.5), b = every(s + (row & 1 ? 0.2 : 0), 7, 0.4);
      sink(-rect(a, b, 0.078, 0.18, 0.02), 0.035, 4, 0.02);
    }
    if (Y > -0.8 || ax > 0.8) add(max(q - 1.0, cut - 1.19, z - 0.1), 1);
    if (Y < -0.5) {
      // The hearth: arched, dark, with the stockings hung in front.
      const arch = smax(ax - 0.7, z - 0.6, 0.2);
      carve(max(arch, -0.66 - Y), 0.02, 4);
      for (const [p, m] of [[-0.36, 5], [0.24, 6]]) {
        const u = X - p, w = Y + 0.95;
        add(limb(u, w, z, 0, 0, 0.52, 0.0, 0, 0.27, 0.12, 0.11), m);
        add(limb(u, w, z, 0.0, 0, 0.23, 0.17, -0.04, 0.14, 0.115, 0.1), m);
        add(limb(u, w, z, -0.05, 0, 0.55, 0.05, 0, 0.55, 0.115), 7);
        paint(limb(u, w, z, 0.19, -0.04, 0.12, 0.3, -0.05, 0.1, 0.11), 7);
        paint(ball(u + 0.12, w, z - 0.17, 0.1), 7);
      }
    }
  }
  if (z > 0.42 && q > 0.8) {
    // Garland looping along the slab's edge, a light every so often.
    const s = ay > ax ? X : Y, f = every(s, 2, 0.92), g = 0.72 - 0.13 * (1 - (f / 0.46) ** 2), h = hypot(max(q - 1.02, cut - 1.22), z - g) * 0.9;
    add(h - 0.045, 5);
    const j = clamp(round(s / 0.46 - 0.5) + 0.5, -1.5, 1.5), i = (j + 1.5 + (ay > ax ? (Y < 0 ? 0 : 2) : X > 0 ? 1 : 3)) % 4;
    add(hypot(s - j * 0.46, max(q - 1.06, cut - 1.26), z - 0.6 + 0.06 * (i & 1)) - 0.09, [8, 6, 9, 8][i]);
  }
  return max(dist(), -z);
}, { step: 0.7, defaults: { stone: '#b4b2a4', foot: '#6a3222', brick: '#d8483a', dark: '#3e2826', garland: '#1c7a54', red: '#d8302e', white: '#efeeea', gold: '#e4b020', bronze: '#b0743c' } });
