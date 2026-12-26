// Sculpts modelled by eye from archive photos, like those in models14.js. The 500
// of this set are in models58.js to models67.js.

import {
  begin, add, melt, carve, paint, swell, dist, material, clamp, smax, smin, smooth, lerp,
  ball, egg, box, limb, ring, disc, rect, line, poly, down, slab, cap, scales, tube,
  coil,
} from '../../render/sdf.js';
import { every, square, hood, pointEar, paw, strands, bones } from '../parts.js';
import { noise } from '../../render/noise.js';
import { C, S, wedge } from './models2.js';
import { model, raise, sink } from './models14.js';
import { MORE } from './models57.js';

export { MORE };

const { abs, max, min, hypot, sin, cos, atan2, round, floor, sqrt, sign, PI } = Math;

// --- Jelly Key: Shangri La Flows series -----------------------------------------------------------
// A tall clear key filled with one block of rock, cracked all the way down its sides. The rivers and the moss on it
// are painted, since every landscape runs differently.

model('755c79dc', 'Jelly Key', 'Shangri La Flows series (2017/7/10)', 'body crack stone', { stone: 'body' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.62, 0.09, 0, 1.25);
  add(e, 0);
  if (e > 0.05) return e;
  const u = abs(x) > abs(y) ? y + 4 * sign(x) : x, wide = noise(x * 2.3, y * 2.3, z * 2.3, 6);
  if (z > 1.2) {
    // Ledges on the top, broken by short cracks that run with the slope.
    const p = (x + y) * 0.7071, q = (y - x) * 0.7071;
    if (noise(p * 9, q * 3.4, 2, 4) > 0.66) paint(-1, 1); else if (wide > 0.52) paint(-1, 2);
  } else {
    const run = noise(u * 13 + 2.4 * wide + 1.5 * z, z * 2.6, 3, 9);
    if (run > 0.66 - 0.06 * smooth(0.9, 0.2, z)) paint(-1, 1); else if (noise(u * 5, z * 2.4, 5, 2) > 0.55) paint(-1, 2);
  }
  return dist();
}, { name: 'Shangri La Flows series', step: 0.7 });

// --- Jelly Key: Vicious Orc -----------------------------------------------------------------------
// A face lying on top of a low block: thick brows over sunken eyes, a snub nose, a heavy lower jaw along the front with
// a rough wart on it, one long tusk, one broken off, and hair rolled up in fat locks at the back.

// Points along each part, every one x, y, z, radius.
const ORC_FOLD = [0.18, -0.2, 1.05, 0.04, 0.42, -0.27, 1.04, 0.05, 0.68, -0.16, 0.99, 0.04], ORC_TUSK = [0.68, -0.6, 1.06, 0.2, 0.88, -0.28, 1.24, 0.185, 0.94, 0.04, 1.4, 0.15, 0.85, 0.32, 1.5, 0.09];
const ORC_BROW = [-0.78, 0.17, 1.02, 0.1, -0.46, 0.27, 1.12, 0.115, -0.14, 0.2, 1.17, 0.1], ORC_BROW2 = [0.12, 0.2, 1.17, 0.1, 0.42, 0.3, 1.13, 0.115, 0.66, 0.24, 1.06, 0.105, 0.76, 0.08, 1.0, 0.08];
const ORC_LOCK = [-0.86, 0.86, 0.94, 0.16, -0.5, 0.86, 1.14, 0.19, -0.1, 0.84, 1.24, 0.19, 0.2, 0.66, 1.24, 0.13, 0.08, 0.5, 1.2, 0.09];
const ORC_KNOT = [-0.36, 0.66, 1.26, 0.12, -0.12, 0.58, 1.28, 0.13, 0.06, 0.52, 1.22, 0.09], ORC_STRAND = [0.08, 0.86, 1.18, 0.1, 0.36, 0.88, 1.16, 0.09, 0.54, 0.72, 1.12, 0.07];

model('f9a4a0a8','Jelly Key', 'Vicious Orc (2016/12/25)', 'body hair brow eye tusk tooth wart socket', { brow: 'hair', tooth: 'tusk', wart: 'brow' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.24, 0, 0.92), 0);
  if (dist() > 0.95) return dist() - 0.6;
  const lip = z - 1.02 - 0.2 * x + 0.05 * cos(4 * x + 0.4), run = y + 0.82 - 0.06 * x * x, jaw = smax(smax(ax - 0.95 + 0.06 * z, abs(run) - 0.2, 0.24), lip, 0.2);
  if (z < 0.72) melt(jaw, 0.07, 0);
  else {
    // Cheeks and forehead, then the sockets.
    melt(egg(x, y - 0.12, z - 0.84, 0.78, 0.68, 0.27), 0.12, 0);
    const p = (ax - 0.4) * 0.97 - (y + 0.02) * 0.24, q = (y + 0.02) * 0.97 + (ax - 0.4) * 0.24;
    carve(egg(p, q, z - 1.12, 0.3, 0.19, 0.17), 0.06, 7);
    add(egg(p, q, z - 1.0, 0.235, 0.14, 0.11), 3);
    // Folds under the eyes.
    add(tube(ax, y, z, ORC_FOLD), 0);
    // Nose: a narrow bridge, a snub tip, two big nostrils.
    melt(limb(x, y, z, -0.01, 0.14, 1.05, 0, -0.24, 1.16, 0.08, 0.11), 0.07, 0);
    melt(egg(ax - 0.1, y + 0.27, z - 1.1, 0.08, 0.08, 0.08), 0.04, 0);
    carve(egg(ax - 0.065, y + 0.36, z - 1.12, 0.045, 0.06, 0.07), 0.02, 7);
    // Brows, the left one a straight bar, the right one bent round the eye.
    add(tube(x, y, z, x < -0.01 ? ORC_BROW : ORC_BROW2), 2);
    // Mouth, then the jaw: the whole front of the block, standing up past the lips and climbing to the right.
    carve(egg(x - 0.05, y + 0.56, z - 1.06, 0.62, 0.11, 0.14), 0.04, 7);
    melt(jaw, 0.07, 0);
    add(egg(x - 0.08, y + 0.57, z - 1.06, 0.13, 0.11, 0.13), 5);
    add(egg(x - 0.31, y + 0.57, z - 1.09, 0.12, 0.11, 0.13), 5);
    add(egg(x + 0.17, y + 0.62, z - 1.0, 0.09, 0.08, 0.1), 5);
    // The broken tusk ends in a flat cut, the other one bends up past the eye.
    const cut = (y + 0.44) * 0.6 + (z - 1.24) * 0.8;
    add(smax(limb(x, y, z, -0.6, -0.7, 0.9, -0.52, -0.4, 1.3, 0.2, 0.19), cut, 0.04), 4);
    if (box(x - 0.8, y + 0.2, z - 1.24, 0.34, 0.62, 0.4) < dist()) add(tube(x, y, z, ORC_TUSK), 4);
  }
  // Hair.
  if (box(x + 0.26, y - 0.7, z - 1.12, 0.94, 0.46, 0.44) < dist()) {
    add(smax(limb(x, y, z, -0.92, 0.62, 0.98, -0.26, 0.5, 1.24, 0.19, 0.16), 0.93 * (x + 0.42) - 0.3 * (y - 0.55), 0.04), 1);
    add(tube(x, y, z, ORC_LOCK), 1);
    add(tube(x, y, z, ORC_KNOT), 1);
    add(tube(x, y, z, ORC_STRAND), 1);
    if (material() === 1 && dist() < 0.05) swell(0.024 * sin(15 * y + 6 * x) - 0.012);
    // The knot is rolled round a hole.
    carve(ball(x + 0.02, y - 0.7, z - 1.36, 0.1), 0.05, 1);
  }
  // The wart, scratched all over.
  if (y < -0.6) {
    const w = egg(x - 0.36, y + 0.98, z - 0.72, 0.25, 0.14, 0.24);
    if (w < 0.08) add(w - 0.045 * noise(x * 6 + z * 4, z * 20 - x * 10, 2, 3), 6); else add(w, 6);
  }
  return max(dist(), -z);
}, { name: 'Vicious Orc', step: 0.65, defaults: { socket: '#1a1718' } });

// --- Jelly Key: Umbrella --------------------------------------------------------------------------
// The eight-part umbrella sign cut through a whole key: the corners solid, clear red windows between them.

model('db0a8a5a', 'Jelly Key', 'Umbrella (2018/03/28)', 'body panel seam hub glow', { seam: 'body', hub: 'seam', glow: 'body' }, (x, y, z) => {
  begin();
  const ax = abs(x), ay = abs(y - 0.03 * z), near = min(ax, ay), far = max(ax, ay), e = cap(x, y, z, 0.7, 0.15, 0, 1.05);
  add(e, 0);
  if (e > 0.08) return e;
  // d is how far a point lies inside its corner piece.
  const d = near * 0.9135 - far * 0.4067;
  if (z > 0.9 && far < 0.16) paint(-1, 3);
  else if (d > 0.04) { paint(-1, 1); swell(0.02 * smooth(0.04, 0.09, d)); }
  else if (d > -0.025) paint(-1, 2);
  // Light from the switch shows low down in the windows.
  else if (z < 0.56 && z > 0.07 && rect(near, z - 0.3, 0.3, 0.22, 0.03) + 0.05 * noise(x * 9, y * 9, z * 12, 4) < 0.015 && abs(z - 0.42) > 0.025) paint(-1, 4);
  return dist();
}, { name: 'Umbrella', step: 0.75 });

// --- Jelly Key: W -------------------------------------------------------------------------------
// A white foot under a clear block, and in the block a thick letter W of ink that has run and clotted.

const JELLYW = [-0.6, 0.46, -0.13, -0.5, -0.2, 0.42, 0.16, -0.48, 0.54, 0.42];

model('ffbb34f3', 'Jelly Key', 'W (2013/11/16)', 'body block ink clot line', { clot: 'ink', line: 'block' },(x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.76, 0.12, 0, 0.98);
  add(e, 0);
  if (e > 0.05 || z < 0.48) return e;
  paint(-1, 1);
  const n = noise(x * 5, y * 5, z * 5, 3), t = noise(x * 11, y * 11, z * 11, 8);
  if (z > 0.93) {
    let d = 9;
    for (let i = 2; i < JELLYW.length; i += 2) d = min(d, line(x, y, JELLYW[i - 2], JELLYW[i - 1], JELLYW[i], JELLYW[i + 1], 0.105));
    if (d + 0.03 * (t - 0.5) < 0) paint(-1, n > 0.56 ? 3 : 2);
  } else {
    // Seen from the side, the letter is a torn band under the edge.
    const front = -y > abs(x), u = front ? x - 0.04 : y + 0.2, half = front ? 0.68 : 0.5, low = 0.52 + 0.14 * noise(u * 5, 2, 3, 5);
    if (abs(u) < half - 0.12 * t && z > low && z < 0.87 && t < 0.72) paint(-1, n > 0.52 ? 3 : 2);
    else if (z < 0.53) paint(-1, 4);
  }
  return dist();
}, { name: 'W', step: 0.75 });

// --- Jelly Key: Trass & Lava ----------------------------------------------------------------------
// A black key with smoke caught in the clear top of it. The smoke hangs over the edge in round lobes. It came in the
// low Cherry shape and in the taller Topre one.

const trassKey = (h, top) => (x, y, z) => {
  begin();
  const e = cap(x, y, z, top, 0.1, 0.03, h);
  add(e, 0);
  if (e > 0.05) return e;
  const u = abs(x) > abs(y) ? y + 3 * sign(x) : x, hang = 0.13 + 0.17 * noise(u * 2.6, 1, 2, 5) + 0.05 * abs(sin(u * 7)), low = h - hang - z;
  if (low > 0) return dist();
  // Smoke: sheets with one bright edge that thin out to the other side, wound about by two layers of noise.
  const a = noise(x * 1.9, y * 1.9, z * 1.9, 3) - 0.5, b = noise(x * 1.9 + 6, y * 1.9, z * 1.9, 4) - 0.5, j = noise(x * 4.5 + 3 * b, y * 4.5 + 3 * a, z * 4.5, 2);
  let s = 0.9 * (x + 0.5 * y) + 2.2 * a + 0.9 * j, r = 0.8 * (y - 0.7 * x) + 2.4 * b + 0.7 * j; s -= floor(s); r -= floor(r);
  const thread = min(s, r + 0.04) * (0.7 + 0.9 * noise(x * 3.4, y * 3.4, z * 3.4, 8));
  const hot = min(hypot(x - 0.52, y + 0.42, (z - h) * 0.8) - 0.24, hypot(x + 0.12, y - 0.28, (z - h) * 0.8) - 0.09, hypot(x - 0.3, y - 0.06, (z - h) * 0.8) - 0.02) + 0.5 * (j - 0.5);
  if (hot < 0 && thread > 0.06 && (thread < 0.34 || noise(x * 9, y * 9, z * 9, 6) > 0.5)) paint(-1, 4);
  else if (thread < 0.1) paint(-1, 1);
  else if (thread < 0.25) paint(-1, 2);
  else if (thread < 0.42 || low > -0.035) paint(-1, 3);
  return dist();
};

model('c8425860', 'Jelly Key', 'Trass & Lava (2013/10/28)', 'body smoke haze dim ember', { haze: 'smoke', dim: 'haze', ember: 'dim' }, trassKey(0.95, 0.72), { name: 'Trass & Lava', step: 0.75, shapes: {
  topre: { map: trassKey(1.18, 0.66), of: (name) => name === 'Topre' },
} });

// --- Jelly Key: Artifact series: Infinite Abyss ---------------------------------------------------
// Sheets of pale wood, and over the top of them a pool that runs from pink into a dark red middle. A few scraps of the
// wood still show through it, and on the right it hangs down in a comb of ragged fingers.

const ABYSS_SEAM = [0.13, 0.35, 0.43, 0.65, 0.88, 0.97, 1.17];

model('24db7f4e', 'Jelly Key', 'Artifact series – Infinite Abyss (2016/4/5)', 'body seam char pool mid deep', { mid: 'pool', deep: 'mid' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.62, 0.12, 0, 1.34);
  add(e, 0);
  if (e > 0.05) return e;
  const a = noise(x * 2.2, y * 2.2, z * 2.2, 5) - 0.5, b = noise(x * 9, y * 9, z * 9, 3) - 0.5;
  let wood = 9;
  if (z > 1.29) {
    wood = min(disc(x + 0.56, y - 0.02, 0.15, 0.22), disc(x - 0.3, y - 0.62, 0.24, 0.1), poly(x, y, [-0.2, -0.75, -0.16, -0.44, -0.03, -0.42, 0.12, -0.52, 0.46, -0.6, 0.6, -0.75])) + 0.09 * b;
  } else if (y < 0 && -y > abs(x)) {
    // In front the resin only laps over the left half of the edge.
    wood = 0.34 * smooth(-0.35, 0.1, x) + 1.14 - z + 0.06 * b;
  } else if (x > 0 && x > abs(y)) {
    // It goes back one sheet at a time, every sheet a finger of its own length.
    const step = floor(z / 0.09), finger = (step & 1 ? 0.13 : -0.13) + 0.2 * (noise(step * 3.1, 2, 1, 6) - 0.5);
    if (z > 0.72) wood = 1.55 * (1.16 - z) - 0.4 * smooth(-0.6, 0.0, y) + 0.3 * smooth(0.3, 0.7, y) + finger;
  }
  if (wood > 0.03 && (z > 1.29 || wood < 9)) wood = 9;
  if (z > 1.29 ? wood > 0.025 : wood !== 9 ? wood < -0.025 : false) {
    // The dark middle runs from the far side past the centre to the near corner in a slow S.
    const s = abs(x - 0.2 + 0.3 * sin(3.6 * y + 0.4) + 0.5 * a) - 0.02 * sin(9 * y), w = sin(9 * (x + 0.5 * y) + 13 * a);
    paint(-1, s < 0.2 ? 5 : s < 0.3 || abs(w) < 0.2 ? 4 : 3);
  } else if (wood !== 9 && abs(wood) < 0.03) paint(-1, 2);
  else if (z < 1.29) {
    for (let i = 0; i < ABYSS_SEAM.length; i++) if (abs(z - ABYSS_SEAM[i] - 0.02 * a) < (i % 3 ? 0.022 : 0.045)) { paint(-1, i % 3 === 1 && b > -0.1 ? 2 : 1); break; }
  }
  return dist();
}, { name: 'Artifact series: Infinite Abyss', step: 0.7, defaults: { char: '#5a3a28' } });

// --- Jelly Key: Artifact series: Raindance Temple -------------------------------------------------
// Dyed sheets of wood glued into a tall block, with a square moat cut into the pale lid and a short slit through the
// lid in front and behind.

const RAINDANCE = [
  // lower edge of each sheet, material
  [1.17, 0], [1.09, 3], [1.02, 2], [0.95, 3], [0.88, 2], [0.8, 3], [0.72, 0], [0.61, 4], [0.47, 5], [0.38, 0], [0.33, 6], [0.2, 4], [0.14, 0], [-1, 6],
];

model('27060b85', 'Jelly Key', 'Artifact series – Raindance Temple (2016/4/5)', 'body moat teal deep red orange tan', { deep: 'teal' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.64, 0.14, 0, 1.32);
  add(e, 0);
  if (e > 0.06) return e;
  if (z < 1.24) {
    const w = z + 0.012 * sin(x * 5 + y * 3);
    for (let i = 0; i < RAINDANCE.length; i++) if (w > RAINDANCE[i][0]) { paint(-1, RAINDANCE[i][1]); break; }
  }
  const v = y - 0.04, r = rect(x, v, 0.42, 0.42, 0.13);
  if (z > 1.1) {
    const moat = min(abs(r) - 0.045, max(abs(x) - 0.022, abs(abs(v) - 0.56) - 0.1));
    carve(max(moat, 1.16 - z), 0.02, 1);
    // The wall that catches the light is dyed blue.
    if (material() === 1 && r > 0.02 && (v > 0.3 || x < -0.3) && z > 1.17) paint(-1, 3);
  }
  return dist();
}, { name: 'Artifact series: Raindance Temple', step: 0.6 });

// --- Jelly Key: Canada Flag -----------------------------------------------------------------------
// A tall white key with the flag laid over it: a leaf in the middle and a glittering red band down each side.

const CANADA_LEAF = [0, 1, 0.14, 0.7, 0.3, 0.79, 0.21, 0.34, 0.43, 0.57, 0.49, 0.43, 0.75, 0.48, 0.66, 0.27, 0.78, 0.19, 0.4, -0.12, 0.46, -0.27, 0.06, -0.2, 0.06, -0.62, 0, -0.62];

model('b5f4a1e8', 'Jelly Key', 'Canada Flag (2013/12/13)', 'body band leaf', { leaf: 'band' }, (x, y, z) => {
  begin();
  const ax = abs(x), e = cap(x, y, z, 0.78, 0.17, 0.03, 1.2);
  add(e, 0);
  if (e > 0.05) return e;
  if (z > 1.08 && poly(ax / 0.52, (y + 0.1) / 0.52, CANADA_LEAF) < 0) paint(-1, 2);
  // The bands end half way down, in front with a notch at their inner corner.
  const inner = 0.42 + 0.05 * smooth(1.15, 0.75, z) - 0.05 * smooth(0.72, 0.62, z), low = 0.56 + (ax > abs(y) ? 0 : 0.07 * smooth(0.5, 0.62, ax) - 0.1 * smooth(0.95, 0.7, ax));
  if (ax > inner && z > low) paint(-1, 1);
  return dist();
}, { name: 'Canada Flag', step: 0.75 });

// --- Jelly Key: Charming Mermaid ------------------------------------------------------------------
// A small mermaid under clear resin, her white hair floating out to both sides, her tail a curve of red and violet
// glitter. The pool she lies in has a mossy gold edge, the key around it is grey-blue sand.

model('cb92f2d3', 'Jelly Key', 'Charming Mermaid (2017/02/20)', 'body rim sea hair skin band tail scale', { scale: 'tail' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.88, 0.18, 0, 0.96);
  add(e, 0);
  if (e > 0.1) return e - 0.04;
  const pool = rect(x, y - 0.03, 0.8, 0.78, 0.22), n = noise(x * 4, y * 4, 1, 4);
  if (z > 0.76 && pool + 0.1 * n < 0.12) paint(-1, 1);
  if (z < 0.76) return dist();
  carve(max(pool, 0.86 - z), 0.05, 2);
  if (material() === 2 && pool + 0.7 * (noise(x * 3.4, y * 3.4, 2, 6) - 0.42) > -0.08) paint(-1, 1);
  if (pool < 0.05) {
    const h = z - 0.86;
    let g = min(egg(x + 0.11, y - 0.32, h, 0.32, 0.31, 0.09), tube(x, y, h, [-0.2, 0.52, 0.03, 0.1, -0.5, 0.42, 0.02, 0.11, -0.6, 0.12, 0.01, 0.1, -0.52, -0.12, 0, 0.06]), tube(x, y, h, [0.0, 0.54, 0.03, 0.11, 0.24, 0.42, 0.03, 0.13, 0.33, 0.2, 0.01, 0.1, 0.16, 0.02, 0.0, 0.07]));
    g = min(g, egg(x - 0.42, y - 0.34, h, 0.16, 0.13, 0.05));
    if (g < 0.05) g -= 0.02 * sin(26 * hypot(x + 0.1, y - 0.1) + 5 * n) - 0.005;
    add(smax(g, pool + 0.02, 0.03), 3);
    // Tail first, so that the hips lie over it.
    const t = tube(x, y, h, [0.1, -0.56, 0.02, 0.13, 0.4, -0.52, 0.02, 0.18, 0.58, -0.24, 0.02, 0.16, 0.44, 0.06, 0.01, 0.09]);
    if (t < 0.05) add(smax(t - 0.025 * noise(x * 14, y * 14, 3, 2), pool + 0.02, 0.03), x + 0.35 * y < 0.23 + 0.12 * n ? 6 : 7); else add(t, 6);
    // The figure.
    melt(limb(x, y, h, -0.14, 0.06, 0.05, -0.1, -0.18, 0.05, 0.06, 0.08), 0.04, 4);
    melt(egg(x + 0.09, y + 0.24, h - 0.04, 0.17, 0.14, 0.1), 0.05, 4);
    melt(limb(x, y, h, -0.07, -0.3, 0.04, 0.02, -0.56, 0.04, 0.11, 0.14), 0.05, 4);
    add(tube(x, y, h, [-0.22, -0.2, 0.05, 0.06, -0.34, -0.42, 0.05, 0.055, -0.56, -0.44, 0.04, 0.075]), 4);
    add(egg(x + 0.16, y - 0.2, h - 0.08, 0.14, 0.19, 0.1), 4);
    add(tube(x, y, h, [-0.31, 0.26, 0.1, 0.035, -0.23, 0.38, 0.12, 0.045, -0.08, 0.38, 0.12, 0.045, -0.02, 0.29, 0.1, 0.03]), 5);
  }
  return dist();
}, { name: 'Charming Mermaid', step: 0.65 });

// --- Jelly Key: Crystal Chronicles ----------------------------------------------------------------
// A slice through a pine cone set in glowing blue: tight brown scales in the middle, then ring after ring of longer ones
// that drift apart and go on down the sides.

const CHRONICLE = [
  // where each ring starts, how many scales it has
  0, 1, 0.1, 4, 0.21, 6, 0.33, 7, 0.47, 7, 0.64, 8, 0.85, 8, 1.08, 9, 1.33, 9, 1.6, 10, 1.9, 10,
];

model('e57d67f0', 'Jelly Key', 'Crystal Chronicles (2016/10/30)', 'body scale edge core', { core: 'scale' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.66, 0.12, 0, 1.15);
  add(e, 0);
  if (e > 0.05) return e;
  const p = x + 0.12, q = y + 0.06, a = atan2(q, p), wob = noise(x * 2.4, y * 2.4, z * 2.4, 5) - 0.5, R = hypot(p, q) + 0.5 * max(0, 1.13 - z) + 0.16 * wob;
  let i = 0; while (i < 9 && R > CHRONICLE[2 * i + 2]) i++;
  const from = CHRONICLE[2 * i], w = CHRONICLE[2 * i + 2] - from, f = (R - from) / w - 0.5, n = CHRONICLE[2 * i + 1];
  if (i === 0) { paint(-1, 3); return dist(); }
  let k = (a / (2 * PI)) * n + i * 0.62 + 0.5 * R; const j = floor(k); k -= j; const u = 2 * k - 1, odd = noise(j * 5.3, i * 7.1, 3, 4) - 0.5;
  // A scale is a crescent: thick in the middle, sharp at both ends, its back to the rim. No two are the same size.
  const thick = (i < 3 ? 0.47 : i === 3 ? 0.36 : 0.27 + 0.18 * odd) * (1 - abs(u) ** 1.8), off = (abs(f - 0.12 + 0.34 * u * u - 0.12 * u) - thick) * w;
  if (off < -0.008) paint(-1, i < 3 ? 3 : 1); else if (off < 0.022) paint(-1, 2);
  return dist();
}, { name: 'Crystal Chronicles', step: 0.75, defaults: { edge: '#0e1c2c' } });

// --- Jelly Key: First Light -----------------------------------------------------------------------
// Golden resin full of slow swirls, poured against a piece of burl wood that keeps the far corner and comes down the
// right side. The resin turns red towards the left foot.

model('998e759c', 'Jelly Key', 'First Light (2016/12/21)', 'body light ember wood grain bark', { light: 'body', ember: 'body', grain: 'wood', bark: 'grain' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.64, 0.1, 0, 1.16);
  add(e, 0);
  if (e > 0.05) return e;
  const a = noise(x * 2.4, y * 2.4, z * 2.4, 5) - 0.5, b = noise(x * 8, y * 8, z * 8, 3) - 0.5;
  // Everything behind a wavy line from the left corner to the right one is wood; on the right side it reaches further forward lower down.
  const line2 = y - 0.95 * x * smooth(0.2, 0.7, z) - 0.1 - 0.1 * sin(6.5 * (x + 0.2)) + 0.12 * b + 0.16 * a + (x > 0.6 && z < 1.1 ? 0.4 * smooth(1.1, 0.4, z) : 0);
  if (line2 > 0) {
    const g = sin(11 * line2 + 6 * a + 3 * b);
    if (line2 < 0.045) paint(-1, 5);
    else if (x > 0.5 && z < 1.05 && noise(y * 7, z * 7, 2, 8) > 0.6) paint(-1, 5);
    else paint(-1, abs(g) < 0.22 ? 4 : 3);
    return dist();
  }
  const warm = 0.75 * (x + 0.45) + 0.9 * (z - 0.42) + 0.5 * a;
  if (warm < 0 && y < 0.4) paint(-1, 2);
  else if (abs(sin(5.5 * (0.45 * x + 0.8 * y + 1.1 * z) + 8 * a + 2 * b)) < 0.3) paint(-1, 1);
  return dist();
}, { name: 'First Light', step: 0.75 });

// --- Jelly Key: Golden Rooster Emblem -------------------------------------------------------------
// A fat golden chick looking straight up: a block that rounds off into a dome, a glossy black eye on each shoulder, the
// beak a small bump between them, a red comb standing up at the back and two stubs of wings in front.

model('47518269', 'Jelly Key', 'Golden Rooster Emblem', 'body comb eye blush beak wing', { beak: 'body', wing: 'body', blush: 'comb' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Square with round corners at the foot, a true dome by the time it reaches the eyes.
  const t = smooth(0.5, 1.4, z), wide = lerp((ax ** 4 + abs(y) ** 4) ** 0.25, hypot(x, y), t), up = max(z - 0.72, 0);
  add(smax(egg(wide, 0, up, 1.02 - 0.08 * z, 1, 1.05) * 0.85, -z, 0.05), 0);
  if (dist() > 0.5) return dist() - 0.28;
  melt(egg(ax - 0.76, y + 0.7, z - 0.88, 0.15, 0.15, 0.13), 0.04, 5);
  if (z > 0.9) {
    // The comb is a flat plate of three lobes, the lowest the smallest.
    if (y > 0.3) {
      const d = min(disc(y - 0.74, z - 1.78, 0.19), disc(y - 0.98, z - 1.5, 0.19), disc(y - 1.03, z - 1.2, 0.13), rect(y - 0.7, z - 1.44, 0.18, 0.24, 0.1));
      add(smax(d, ax - 0.15, 0.1), 1);
    }
    // Eyes, longer than they are wide, leaning back.
    const p = (y - 0.36) * 0.9 - (z - 1.42) * 0.42, q = (z - 1.42) * 0.9 + (y - 0.36) * 0.42;
    add(egg(ax - 0.57, p, q, 0.17, 0.26, 0.2), 2);
    add(egg(x, y - 0.1, z - 1.78, 0.17, 0.13, 0.11), 4);
    add(egg(x, y + 0.07, z - 1.75, 0.11, 0.1, 0.1), 4);
    if (ax > 0.4 && dist() < 0.05 && material() === 0) { const s = every(y + 0.04, 3, 0.085); paint(max(abs(s) - 0.02, abs(z - 1.5 + 0.3 * s) - 0.05), 3); }
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#17151a' } });

// --- Jelly Key: Honored Samurai ----------------------------------------------------------------------------------
// A clear key over swirls of gold glitter: a red war mask with a white moustache looks up out of it, a gold crest on
// the helmet and red cloth hanging down on both sides. Below the gold the resin is pink.

const honoredMask = [-0.34, 0.16, -0.38, -0.1, -0.33, -0.36, -0.27, -0.56, -0.14, -0.7, 0.14, -0.7, 0.27, -0.56, 0.33, -0.36, 0.38, -0.1, 0.34, 0.16];
const honoredCloth = [0.34, 0.4, 0.6, 0.46, 0.7, 0.1, 0.7, -0.42, 0.56, -0.56, 0.42, -0.34, 0.4, -0.1];

model('37c86f9b', 'Jelly Key', 'Honored Samurai (2017/02/20)', 'body gold mask cloth hair crest mouth edge', { cloth: 'mask', crest: 'gold', edge: 'gold' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.04;
  begin();
  add(cap(x, y, z, 0.8, 0.12, 0, 1.08), 0);
  if (dist() > 0.3) return dist() - 0.1;
  if (z > 0.62 + 0.05 * sin(x * 5 + y * 3)) paint(-1, 1);
  if (z < 0.8) return dist();
  // The clear top, seen into: the picture lies below a thin bright edge.
  const r = rect(x, w, 0.76, 0.76, 0.1);
  if (abs(r) < 0.025) paint(-1, 7);
  carve(max(r + 0.03, 0.92 - z), 0.03, 1);
  if (r > 0.05) return dist();
  if (dist() < 0.05) swell(0.03 * sin(7 * hypot(x + 0.5, w - 0.7) + 5 * noise(x * 2.4, w * 2.4, 1, 4)));
  const q = z - 0.92;
  // Cloth beside the face, in folds.
  add(smax(poly(ax, w + 0.05 * sign(x), honoredCloth), q - 0.12 - 0.05 * sin(w * 9 + ax * 8), 0.07), 3);
  // The mask: hollow eyes, nose, moustache over a dark mouth, a heavy chin.
  add(smax(poly(x, w, honoredMask), q - 0.2 + 0.7 * x * x + 0.12 * max(0, -w - 0.4), 0.1), 2);
  carve(egg(ax - 0.17, w + 0.0, q - 0.2, 0.115, 0.06, 0.1), 0.03, 6);
  melt(limb(x, w, q, 0, 0.06, 0.17, 0, -0.1, 0.26, 0.05, 0.08), 0.05, 2);
  carve(egg(x, w + 0.38, q - 0.2, 0.19, 0.065, 0.1), 0.02, 6);
  melt(egg(x, w + 0.57, q - 0.14, 0.18, 0.11, 0.1), 0.04, 2);
  add(tube(ax, w, q, [0, -0.27, 0.24, 0.035, 0.13, -0.21, 0.23, 0.055, 0.24, -0.25, 0.19, 0.05, 0.35, -0.38, 0.11, 0.025]), 4);
  // White hair under the red brim of the helmet, and the crest: a square badge on a pair of horns.
  add(tube(ax, w, q, [0, 0.16, 0.14, 0.055, 0.24, 0.13, 0.12, 0.065, 0.34, -0.02, 0.05, 0.05]), 4);
  add(tube(ax, w, q, [0, 0.31, 0.18, 0.09, 0.24, 0.27, 0.15, 0.09, 0.44, 0.12, 0.08, 0.06]), 3);
  add(tube(ax, w, q, [0, 0.45, 0.22, 0.07, 0.2, 0.47, 0.2, 0.07, 0.44, 0.64, 0.14, 0.02]), 5);
  add(box((x + w - 0.55) * 0.7, (x - w + 0.55) * 0.7, q - 0.23, 0.11, 0.11, 0.08, 0.02), 5);
  if (abs(hypot(x, w - 0.55) - 0.055) < 0.018) paint(-1, 1);
  if (rect(x, w + 0.55, 0.04, 0.06) < 0) paint(-1, 5);
  return dist();
}, { name: 'Honored Samurai', step: 0.65, defaults: { mouth: '#2a0a10', hair: '#f4eeea' } });

// --- Jelly Key: Hypercube ----------------------------------------------------------------------------------------
// Only the edges of a keycap, glossy and black, with nothing between them. Clear bars run from the four uprights to
// the stem in the middle.

model('fc790aee', 'Jelly Key', 'Hypercube (2017/3/8)', 'body bar shine', { shine: 'body' }, (x, y, z) => {
  const ax = abs(x), w = abs(y - 0.037 * z), k = clamp(z / 1.08), wide = 1 - 0.24 * k;
  begin();
  add(cap(x, y, z, 0.76, 0.03, 0, 1.08), 0);
  if (dist() > 0.3) return dist() - 0.05;
  const open = wide - 0.2, up = max(0.18 - z, z - 0.9);
  // Light runs along the edges of the beams.
  if (z > 1.0 ? abs(max(ax, w) - 0.63) < 0.022 : abs(z - 0.95) < 0.022) paint(-1, 2);
  carve(min(smax(ax - open, up, 0.06), smax(w - open, up, 0.06), smax(ax - open, w - open, 0.06)), 0.04, 0);
  if (z < 0.24 && z > 0.13 && min(ax, w) < 0.66 && abs(max(ax, w) - 0.86) < 0.025) paint(-1, 2);
  const p = (x + y) * 0.7071, q = (x - y) * 0.7071;
  add(min(box(p, q, z - 0.58, 1.12, 0.1, 0.07, 0.02), box(q, p, z - 0.58, 1.12, 0.1, 0.07, 0.02), box(x, y, z - 0.36, 0.16, 0.16, 0.32, 0.03)), 1);
  return dist();
}, { name: 'Hypercube', step: 0.8 });

// --- Jelly Key: Japan Flag ---------------------------------------------------------------------------------------
// A milky white key with a clearer coat over its shoulders and one red sun in the middle of the top.

model('7c791d5', 'Jelly Key', 'Japan Flag (2018/03/28)', 'body coat sun', { coat: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.1, 0.02, 1.16), 0);
  if (z > 0.72 + 0.07 * sin(x * 3.1 + 0.6) + 0.06 * sin(y * 3.7) - 0.04 * sin(x * 7)) paint(-1, 1);
  if (z > 1.0) paint(disc(x, y - 0.05, 0.38 + 0.012 * sin(atan2(y, x) * 3), 0.37), 2);
  return dist();
}, { name: 'Japan Flag', step: 0.85 });

// --- Jelly Key: Jelly Hazard ( -----------------------------------------------------------------------------------
// The first Jelly Hazard: a tall plain key, frosted all over, with a cloudier heart showing through its sides and a thin
// clear foot.

model('cee5526a', 'Jelly Key', 'Jelly Hazard (', 'body top heart foot', { top: 'body', heart: 'body', foot: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.64, 0.12, 0.05, 1.2), 0);
  const side = abs(x) > abs(y) ? y - 0.03 : x;
  if (z > 1.08) paint(max(abs(x), abs(y - 0.04)) - 0.6, 1);
  else if (z < 0.13) paint(-1, 3);
  else paint(rect(side, z - 0.3, 0.86 - 0.26 * z, 0.5, 0.2), 2);
  return dist();
}, { step: 0.8 });

// --- Jelly Key: Jelly Saga: Christmas Treat ----------------------------------------------------------------------
// A plain key poured in layers like a stick of rock: white on top, two red bands round the sides.

model('ed967530', 'Jelly Key', 'Jelly Saga – Christmas Treat (2016/4/5)', 'body red', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.13, 0.02, 1.14), 0);
  const q = z - 0.05 * abs(x * y) + 0.012 * sin(x * 5 + 2) + 0.012 * sin(y * 4);
  if ((q > 0.76 && q < 1.0) || (q > 0.14 && q < 0.45)) paint(-1, 1);
  return dist();
}, { name: 'Jelly Saga: Christmas Treat', step: 0.85 });

// --- Jelly Key: JingleKey ----------------------------------------------------------------------------------------
// Layers poured inside a clear key: light green, dark green with fine lines, a red ring, and an orange middle stirred
// round like a rose. The clear resin pulls the picture a little towards the front.

model('d511a7b9', 'Jelly Key', 'JingleKey (2016/4/5)', 'body leaf pine red rim swirl line', { leaf: 'body', rim: 'swirl', line: 'pine' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.08, 0, 1.14), 0);
  if (dist() > 0.05) return dist();
  // l is the height at which a layer seems to lie; it drops towards the front.
  const l = z - 0.26 * smooth(0.3, 0.95, z) * y + 0.03 * x * x * y * y;
  if (l > 1.02) {
    paint(-1, l < 1.055 ? 4 : 5);
    if (z > 1.1) {
      const u = x + 0.04, v = y + 0.06, a = atan2(v, u), r = (abs(u) ** 3 + abs(v) ** 3) ** (1 / 3) + 0.025 * sin(a * 3 + 1), f = r / 0.17 - a / (2 * PI);
      if (r < 0.52 && f - floor(f) < 0.26) { paint(-1, 4); swell(-0.012); }
    }
  } else if (l > 0.86) paint(-1, 3);
  else if (l > 0.55) paint(-1, abs(l - 0.7) < 0.02 ? 6 : 2);
  else if (z > 0.1) paint(-1, abs(l - 0.47) < 0.016 ? 2 : 1);
  return dist();
}, { name: 'JingleKey', step: 0.8 });

// --- Jelly Key: Justice 4 Medusa ---------------------------------------------------------------------------------
// A blue face with its eyes shut, a black fringe and a red flower in it, lying on a frosted block among pale green
// stones, some of which hang over the edge.

const medusaStones = [
  -1.02, 0.34, 0.2, -0.78, 0.62, 0.17, -0.84, 0.02, 0.16, -0.88, -0.28, 0.14, -0.78, -0.6, 0.19, -0.48, -0.9, 0.17, -0.12, -0.99, 0.2, 0.26, -0.88, 0.16,
  0.52, -0.62, 0.19, 0.58, -0.28, 0.14, 0.8, -0.38, 0.13, 0.62, 0.02, 0.17, 0.56, 0.34, 0.15, 0.76, 0.54, 0.16, 0.5, 0.74, 0.17, -0.5, 0.88, 0.14, 0.72, -0.84, 0.13, 0.82, 0.2, 0.12,
];

model('7d8ab78d', 'Jelly Key', 'Justice 4 Medusa (2017/02/23)', 'body stone face hair flower', { stone: 'body' }, (x, y, z) => {
  // v runs up the top, which tips a little to the front; n comes out of it.
  const Z = z - 0.86, v = y * 0.97 + Z * 0.243, n = Z * 0.97 - y * 0.243;
  begin();
  add(smax(cap(x, y, z, 0.86, 0.12, 0, 1.2), n, 0.1), 0);
  if (n < -0.25) return dist();
  if (n > 0.9) return dist() - 0.05;
  if (dist() < 0.05 && n > -0.08) swell(0.08 * noise(x * 6, v * 6, 1, 8));
  // Stones, each with a few flat sides.
  for (let i = 0; i < medusaStones.length; i += 3) {
    const r = medusaStones[i + 2], a = i * 1.7, p = x - medusaStones[i], q = v - medusaStones[i + 1];
    if (p * p + q * q > 0.16) continue;
    const s = p * cos(a) + q * sin(a), t = q * cos(a) - p * sin(a), h = n - 0.04;
    add(smax(egg(s, t, h, r * 1.2, r * 0.9, r * 1.05), max(abs(s) * 0.6 + h * 0.8, abs(t) * 0.75 + h * 0.66) - r * 0.84, 0.03), 1);
  }
  // The face.
  const k = 1.1, X = x + 0.12, u = X / k, au = abs(u), c = (v + 0.2) / k;
  add(egg(u, c, n - 0.02, 0.53, 0.66, 0.42), 2);
  if (dist() < 0.25) {
    carve(egg(au - 0.23, c - 0.13, n - 0.45, 0.18, 0.1, 0.13), 0.08, 2);
    melt(limb(au, c, n, 0.07, 0.25, 0.41, 0.4, 0.24, 0.26, 0.055, 0.04), 0.06, 2);
    melt(limb(u, c, n, 0, 0.24, 0.42, 0, -0.08, 0.55, 0.06, 0.095), 0.05, 2);
    melt(egg(au - 0.1, c + 0.1, n - 0.44, 0.08, 0.06, 0.07), 0.03, 2);
    melt(egg(au - 0.24, c - 0.12, n - 0.33, 0.14, 0.06, 0.06), 0.02, 2);
    melt(egg(au - 0.32, c + 0.12, n - 0.26, 0.14, 0.17, 0.1), 0.08, 2);
    melt(egg(u, c + 0.28, n - 0.41, 0.21, 0.055, 0.08), 0.02, 2);
    melt(egg(u, c + 0.395, n - 0.39, 0.17, 0.06, 0.08), 0.02, 2);
    melt(egg(u, c + 0.57, n - 0.28, 0.16, 0.1, 0.1), 0.08, 2);
  }
  // Fringe, combed down in locks, and the flower.
  add(smax(egg(X, v - 0.4, n - 0.08, 0.61, 0.46, 0.45), 0.24 + 0.05 * abs(sin(X * 15)) - 0.2 * X * X - v, 0.04), 3);
  if (material() === 3 && dist() < 0.05) swell(0.02 * sin(X * 34 + 3 * v));
  const fx = X - 0.05, fy = v - 0.57, a = atan2(fy, fx), i = round(a / 0.7854) * 0.7854;
  add(ball(fx - 0.17 * cos(i), fy - 0.17 * sin(i), n - 0.5, 0.078), 4);
  add(ring(fx, fy, n - 0.5, 0.12, 0.045), 4);
  return dist();
}, { name: 'Justice 4 Medusa', step: 0.65 });

// --- Jelly Key: Minion Orc ---------------------------------------------------------------------------------------
// A brute that is all jaw: a dark red face with two narrow eyes and a grin of fat interlocking teeth, in a hide of
// plates and spikes. Broken pieces of gold armour cover its chin.

const minionSpikes = [
  0.66, -0.1, 0.7, 1.17, -0.18, 0.72, 0.27, 0.64, 0.36, 0.9, 1.17, 0.44, 1.14, 0.26, 0.4, 0.44, 1.05, 0.64, 0.64, 1.56, 0.24, 0.66, 0.7, 0.4, 1.06, 1.06, 0.6, 0.25, 0, 0.6, 1.0, 0, 0.92, 1.4, 0.24,
];
const minionBrow = [0, 0.27, 0.42, 0.08, 0.16, 0.4, 0.45, 0.1, 0.44, 0.46, 0.41, 0.12, 0.72, 0.34, 0.3, 0.12, 0.8, -0.05, 0.22, 0.1, 0.8, -0.5, 0.18, 0.09];
const minionCracks = [-0.42, 0, -0.36, 0.28, -0.36, 0.28, -0.72, 0.4, -0.36, 0.28, -0.1, 0.36, -0.1, 0.36, -0.06, 0.7, -0.1, 0.36, 0.14, 0.2, 0.14, 0.2, 0.1, 0, 0.14, 0.2, 0.44, 0.34, 0.44, 0.34, 0.4, 0.7, 0.44, 0.34, 0.8, 0.22];
/** One fat tooth, seen from in front: s runs from its point up to its root. */
const minionTooth = (a, s, n) => smax(smax(abs(a) * 0.9 - s * 0.36 - 0.125, abs(s) - 0.148, 0.12), abs(n - 0.36) - 0.17 + 2.4 * (a * a + s * s), 0.08);

model('f924b5d8', 'Jelly Key', 'Minion Orc (2017/3/29)', 'body face armor tooth eye gum crack', { gum: 'eye', crack: 'eye' }, (x, y, z) => {
  // v runs up the face, n comes out of it.
  const ax = abs(x), Z = z - 0.75, v = y * 0.84 + Z * 0.543, n = Z * 0.84 - y * 0.543;
  const far = box(x, y, z - 0.9, 1.2, 1.2, 0.95); if (far > 0.3) return far;
  begin();
  const e = smax(cap(x, y, z, 0.68, 0.2, 0, 1.24), n - 0.38, 0.18);
  add(e, 1);
  // The hide comes round the face on three sides, thick over the brows, with a point between the eyes.
  const open = smax(ax - 0.74, v - 0.38 + 0.12 * max(0, 1 - ax / 0.2), 0.12);
  add(smax(smax(e - 0.06, -open, 0.06), -y - 0.98, 0.05), 0);
  melt(tube(ax, v, n, minionBrow), 0.06, 0);
  if (y > -0.5) add(egg(ax - 0.86, y - 0.4, z - 0.24, 0.29, 0.5, 0.32), 0);
  for (let i = 0; i < minionSpikes.length; i += 7) {
    const d = limb(ax, y, z, minionSpikes[i], minionSpikes[i + 1], minionSpikes[i + 2], minionSpikes[i + 3], minionSpikes[i + 4], minionSpikes[i + 5], minionSpikes[i + 6], 0.015);
    melt(d, 0.04, 0);
  }
  // Plates on the flanks.
  if (ax > 0.7 && material() === 0 && dist() < 0.06) { const p = rect(y + 0.5 + 0.3 * z, z - 0.32, 0.3, 0.13, 0.08); if (abs(p) < 0.03) swell(-0.05); }
  if (y < 0.4 && ax < 0.85) {
    if (n > 0) {
      // Eyes, and a grin with two rows of teeth that lock together.
      carve(smax(line(ax, v, 0.24, 0.25, 0.56, 0.22, 0.085), 0.2 - n, 0.04), 0.04, 4);
      const m = rect(x, v + 0.24, 0.72, 0.26, 0.2);
      melt(smax(abs(m - 0.03) - 0.05, abs(n - 0.36) - 0.08, 0.06), 0.06, 1);
      carve(smax(m, 0.27 - n, 0.04), 0.03, 5);
      add(minionTooth(every(x + 0.085, 4, 0.345), v + 0.14, n), 3);
      add(minionTooth(every(x - 0.085, 4, 0.345), -v - 0.35, n), 3);
    }
    // Gold plates, broken along the top and cracked through.
    if (y < -0.4) {
      const top = 0.5 + 0.09 * sin(x * 7 + 0.6) + 0.07 * sin(x * 17);
      add(smax(smax(e - 0.055, z - top, 0.03), ax - 0.76, 0.04), 2);
      if (material() === 2 && dist() < 0.04) { let c = 9; for (let i = 0; i < minionCracks.length; i += 4) c = min(c, line(x, z, minionCracks[i], minionCracks[i + 1], minionCracks[i + 2], minionCracks[i + 3], 0.018)); if (c < 0) { paint(-1, 6); swell(-0.03); } }
    }
  }
  return max(dist(), -z);
}, { name: 'Minion Orc', step: 0.6, defaults: { tooth: '#f0ead8', eye: '#1e0a10' } });

// --- Jelly Key: Pitbull Dog --------------------------------------------------------------------------------------
// The whole key is the dog's head: heavy folds over small tired eyes, a big black nose, white jowls with whisker spots,
// a chin that sticks out below them and small ears folded at the corners.

const pitbullSpots = [0.42, -0.36, 0.56, -0.4, 0.5, -0.5];

model('567db300', 'Jelly Key', 'Pitbull Dog (2016/10/19)', 'body ear eye nose jowl mark crease', { ear: 'body', crease: 'body', mark: 'jowl' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.94, 0.36, 1.2, 0.36, 0.3), hypot(x * 0.88, v * 0.86) - 0.98, 0.2), 0);
  // Ears, folded forward.
  if (y > 0) { add(egg(ax - 0.86, v - 0.76, n - 0.18, 0.19, 0.18, 0.16), 1); carve(egg(ax - 0.88, v - 0.72, n - 0.36, 0.08, 0.09, 0.09), 0.05, 6); }
  if (n > -0.1) {
    // Loose cheeks, brow pads, the roll over the muzzle.
    melt(egg(ax - 0.76, v + 0.1, n - 0.24, 0.24, 0.5, 0.24), 0.1, 0);
    melt(egg(ax - 0.36, v - 0.5, n - 0.3, 0.42, 0.29, 0.16), 0.2, 0);
    carve(egg(ax - 0.56, v - 0.16, n - 0.62, 0.22, 0.12, 0.16), 0.08, 0);
    melt(tube(ax, v, n, [0.0, 0.08, 0.56, 0.11, 0.3, -0.02, 0.54, 0.1, 0.62, -0.28, 0.42, 0.09, 0.74, -0.6, 0.24, 0.07]), 0.04, 0);
    // Chin first, then the jowls over it.
    add(egg(x, v + 0.8, n - 0.34, 0.42, 0.2, 0.26), 0);
    paint(egg(x, v + 0.68, n - 0.5, 0.17, 0.1, 0.3), 5);
    add(egg(ax - 0.34, v + 0.44, n - 0.46, 0.38, 0.3, 0.25), 4);
    if (material() === 4) {
      if (v > -0.3 + 0.3 * (ax - 0.4) ** 2) paint(-1, 0);
      for (let i = 0; i < 6; i += 2) if (hypot(ax - pitbullSpots[i], v - pitbullSpots[i + 1]) < 0.026) paint(-1, 2);
    }
    // Mouth: two dark lines falling away from the nose.
    carve(tube(ax, v, n, [0, -0.38, 0.72, 0.035, 0.14, -0.56, 0.7, 0.035, 0.4, -0.72, 0.56, 0.03]), 0.03, 2);
    add(egg(x, v + 0.17, n - 0.7, 0.29, 0.22, 0.17), 3);
    if (material() === 3) carve(egg(ax - 0.13, v + 0.19, n - 0.86, 0.07, 0.075, 0.08), 0.04, 2);
    // Eyes under heavy lids, each with a glint.
    add(egg(ax - 0.57, v - 0.17, n - 0.5, 0.14, 0.115, 0.1), 2);
    add(tube(ax, v, n, [0.38, 0.17, 0.52, 0.04, 0.54, 0.3, 0.55, 0.05, 0.76, 0.17, 0.42, 0.04]), 0);
    add(ball(ax - 0.53, v - 0.2, n - 0.585, 0.032), 5);
    if (disc(x, v - 0.46, 0.1) < 0) paint(-1, 5);
    if (disc(x, v - 0.12, 0.07, 0.045) < 0) paint(-1, 5);
    // Creases over the pads, between them and down the cheeks.
    if (material() === 0 && dist() < 0.04) {
      const c = min(line(ax, v, 0.05, 0.62, 0.36, 0.84, 0.026), line(ax, v, 0.36, 0.84, 0.66, 0.8, 0.026), line(ax, v, 0.03, 0.34, 0.03, 0.24, 0.026), line(ax, v, 0.88, 0.3, 0.86, -0.36, 0.024), line(ax, v, 0.74, -0.06, 0.86, -0.5, 0.024));
      if (c < 0) { paint(-1, 6); swell(-0.03); }
    }
  }
  return max(dist(), -z);
}, { name: 'Pitbull Dog', step: 0.65, defaults: { eye: '#17161a', nose: '#1c1b1f' } });

// --- Jelly Key: Reindeer Fiesta ----------------------------------------------------------------------------------
// A reindeer looking out of a Christmas tree: a shaggy brown face with blank white eyes and an enormous red nose, antlers
// through the branches, fringes of snow and a star on top.

const reindeerTiers = [0.0, 0.62, 1.1, 0.68, 0.42, 1.02, 0.9, 0.44, 0.88, 1.42, 0.62, 0.24, 1.26, 1.76, 0.38, 0.1];
const reindeerStar = Array.from({ length: 20 }, (_, i) => { const k = i >> 1, a = PI / 2 + (k * PI) / 5, r = k & 1 ? 0.14 : 0.27; return (i & 1 ? sin(a) : cos(a)) * r; });

model('96f2ad60', 'Jelly Key', 'Reindeer Fiesta (2017/12/24)', 'body snow fur eye nose antler star', { eye: 'snow' }, (x, y, z) => {
  const far = box(x, y, z - 1.05, 1.16, 1.16, 1.08); if (far > 0.3) return far;
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, a = atan2(x, -y), r2 = hypot(x, y), r4 = (x ** 4 + y ** 4) ** 0.25;
  const front = smooth(1.7, 0.9, abs(a));
  begin();
  for (let i = 0; i < 16; i += 4) {
    const lo = reindeerTiers[i], hi = reindeerTiers[i + 1], t = (z - lo) / (hi - lo), sq = i === 0 ? 0.75 : i === 4 ? 0.4 : 0, r = r2 + (r4 - r2) * sq;
    const hang = 0.05 * sin(a * 5 + i) + 0.03 * sin(a * 11 + i * 2), R = reindeerTiers[i + 2] + (reindeerTiers[i + 3] - reindeerTiers[i + 2]) * t;
    const d = smax((r - R) * 0.82, max(lo + (i ? hang : 0) - z, z - hi - 0.05), 0.07);
    if (d < dist()) add(d, t < (i ? 0.26 : 0.12) * front - 0.04 + 0.7 * max(0, noise(a * 2.4, i, 1, 5) - 0.62) + 0.04 * sin(a * 9 + i) + 0.05 * sin(a * 23) ? 1 : 0);
  }
  if (dist() < 0.06) swell(material() === 1 ? 0.035 + 0.012 * sin(a * 30) : 0.03 * sin(a * 34 + 5 * sin(z * 9)));
  // Snow lying on the branches either side of the face.
  if (z > 0.6) add(limb(ax, y, z, 0.5, -0.02, 1.32, 0.82, -0.26, 0.84, 0.07, 0.19) - 0.05 * noise(ax * 5, y * 9, z * 4, 6), 1);
  if (z > 0.3 && y < 0.6) {
    const h = egg(x, v + 0.06, n - 0.48, 0.6, 0.6, 0.42);
    add(h, 2);
    if (material() === 2 && dist() < 0.05) { const b = atan2(x, v + 0.08), q = hypot(x, v + 0.08) * 13; swell(0.035 * sin(b * 22 + 2 * sin(q)) * sin(q + b * 2)); }
    add(egg(ax - 0.215, v - 0.2, n - 0.88, 0.2, 0.19, 0.15), 3);
    add(egg(x, v + 0.13, n - 0.94, 0.28, 0.24, 0.23), 4);
    carve(egg(x, v + 0.31, n - 1.13, 0.09, 0.05, 0.08), 0.06, 4);
  }
  if (z > 1.0) {
    add(tube(ax, y, z, [0.4, 0.2, 1.15, 0.1, 0.6, 0.22, 1.5, 0.13, 0.58, 0.22, 1.82, 0.14]), 5);
    add(limb(ax, y, z, 0.62, 0.22, 1.44, 0.9, 0.16, 1.54, 0.11, 0.11), 5);
    if (material() === 5 && dist() < 0.05) swell(0.05 * (noise(x * 11, y * 11, z * 11, 3) - 0.5));
    const p = (z - 1.84) * 0.8 + (y + 0.02) * 0.6, q = (y + 0.02) * 0.8 - (z - 1.84) * 0.6;
    add(smax(poly(x, p, reindeerStar) - 0.05, abs(q) - 0.14 + 0.25 * hypot(x, p), 0.08), 6);
  }
  return max(dist(), -z);
}, { name: 'Reindeer Fiesta', step: 0.6 });

// --- Jelly Key: Retro TV series: Pac Man -------------------------------------------------------------------------
// A little grey television lying on its back: vents in the sides, three buttons in front, and a maze under the glass with
// three ghosts in their house and Pac-Man on the way round.

const pacWalls = [
  -0.2, 0.7, 0.36, 0.7, -0.16, 0.7, -0.16, 0.54, 0.66, 0.66, 0.66, 0.46, 0.7, 0.12, 0.7, -0.42, 0.7, -0.14, 0.48, -0.14, -0.66, 0.52, -0.66, 0.16, -0.62, -0.12, -0.62, -0.66, -0.62, -0.38, -0.26, -0.38,
  -0.06, -0.66, 0.44, -0.66, 0.16, -0.66, 0.16, -0.46,
];

model('62161f39', 'Jelly Key', 'Retro TV series – Pac Man (2017/11/2)', 'body rim screen wall pac ghost1 ghost2 ghost3 button vent', { rim: 'body', button: 'rim' }, (x, y, z) => {
  const ax = abs(x), w = y - 0.03;
  begin();
  add(cap(x, y, z, 0.92, 0.16, 0, 1.02), 0);
  if (dist() > 0.3) return dist() - 0.12;
  // A line under the frame, slots in the sides, buttons.
  if (z > 0.84) paint(-1, 1);
  if (z < 0.95) carve(max(abs(z - 0.83) - 0.018, abs(dist()) - 0.035), 0.02, 9);
  if (ax > 0.7) { const k = every(y - 0.16, 5, 0.18); carve(max(line(k, z, 0, 0.27, 0, 0.62, 0.05), 0.86 - ax), 0.02, 9); }
  if (y < -0.7) for (const b of [0.1, 0.42, 0.74]) add(box(x - b, y + 0.98 - 0.03 * z, z - 0.46, 0.125, 0.1, 0.165, 0.07), 8);
  if (z < 0.8) return dist();
  // The picture under a glass that swells up in the middle.
  const r = rect(x, w, 0.82, 0.82, 0.2);
  carve(max(r, 0.9 - z), 0.03, 1);
  const dome = 1.0 + 0.09 * (1 - (x * x + w * w) / 0.9);
  add(smax(r + 0.02, z - dome, 0.05), 2);
  if (material() === 2 && r > -0.07) paint(-1, 3);
  const q = z - dome, u = x / 0.86, t = w / 0.86;
  let d = 9;
  for (let i = 0; i < pacWalls.length; i += 4) d = min(d, rect(u - (pacWalls[i] + pacWalls[i + 2]) / 2, t - (pacWalls[i + 1] + pacWalls[i + 3]) / 2, abs(pacWalls[i] - pacWalls[i + 2]) / 2 + 0.08, abs(pacWalls[i + 1] - pacWalls[i + 3]) / 2 + 0.08, 0.02));
  d = min(d, max(abs(rect(u - 0.06, t - 0.2, 0.49, 0.19)) - 0.035, 0));
  add(smax(d * 0.86, abs(q) - 0.06, 0.03), 3);
  // Ghosts, round on top and ragged below, and Pac-Man.
  const g = every(u - 0.06, 3, 0.3), j = round((u - 0.06) / 0.3) + 1, s = t - 0.2;
  add(smax(max(min(hypot(g, s - 0.02) - 0.13, rect(g, s + 0.04, 0.13, 0.08)), -0.11 + 0.03 * sin(g * 72) - s) * 0.86, abs(q) - 0.1, 0.03), 5 + clamp(j, 0, 2));
  const px = u - 0.22, py = t + 0.2;
  add(smax(max(hypot(px, py) - 0.15, px * 0.64 - abs(py) * 0.77 + 0.02) * 0.86, abs(q) - 0.1, 0.03), 4);
  return dist();
}, { name: 'Retro TV series: Pac Man', step: 0.65, defaults: { vent: '#2c2c30', pac: '#f0c420', ghost1: '#f4ece8', ghost2: '#b41c24', ghost3: '#f07c30' } });

// --- Jelly Key: Rooster Emblem -----------------------------------------------------------------------------------
// A plump white rooster that is all head: two big black eyes on the shoulders of the key, a small flat beak between them,
// a red comb at the back, dashes of red under the eyes, stubby feet and wings in low relief.

const roosterWing = [0.0, 0.5, 0.24, 0.62, 0.48, 0.56, 0.12, 0.34, 0.36, 0.38, 0.56, 0.32, 0.28, 0.18];

model('e7f76072', 'Jelly Key', 'Rooster Emblem (2016/4/5)', 'body comb eye beak blush', { blush: 'comb' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  // Square at the foot, rounder and rounder towards the top.
  const h = clamp(z / 1.46), e = 1 - 0.36 * h, k = 0.1 + 0.42 * h, p0 = ax - e + k, q0 = abs(y - 0.04 * h) - e + k;
  const side = (hypot(max(p0, 0), max(q0, 0)) + min(max(p0, q0), 0) - k) * 0.94;
  add(smax(smax(side, egg(x, y - 0.12, z - 0.1, 1.5, 1.5, 1.36), 0.45), -z, 0.04), 0);
  if (dist() > 0.5 && z < 1.2) return dist() - 0.2;
  // Feet at the front corners, wings on the flanks.
  if (y < 0) melt(egg(ax - 0.62, y + 0.62, z - 0.7, 0.21, 0.21, 0.15), 0.08, 0);
  if (ax > 0.6) for (let i = 0; i < 14; i += 2) melt(ball(ax - 0.96 + 0.3 * roosterWing[i + 1], y - roosterWing[i], z - roosterWing[i + 1], 0.11), 0.03, 0);
  if (z > 0.6) {
    const p = (ax - 0.5) * 0.78 - (z - 1.16) * 0.62, q = y - 0.28;
    if (z > 0.8) paint(disc(p, q * 0.94 + 0.2 * p, 0.21, 0.27), 2);
    if (y < 0 && y > -0.4) paint(min(line(ax, y, 0.5, -0.1, 0.47, -0.2, 0.018), line(ax, y, 0.59, -0.08, 0.56, -0.18, 0.018), line(ax, y, 0.68, -0.06, 0.65, -0.16, 0.018)), 4);
    melt(egg(x, y - 0.04, z - 1.4, 0.11, 0.17, 0.12), 0.02, 3);
    add(min(egg(ax - 0.17, y - 0.68, z - 1.4, 0.14, 0.14, 0.24), egg(x, y - 0.7, z - 1.5, 0.16, 0.14, 0.32)), 1);
  }
  return dist();
}, { name: 'Rooster Emblem', step: 0.7, defaults: { eye: '#131216' } });

// --- Jelly Key: Starry Night ----------------------------------------------------------------------------------------------
// A plain see-through key of midnight blue with dust hanging in it like a night sky.

model('fb6e94c0', 'Jelly Key', 'Starry Night (2015/7/31)', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.06, 0.05, 1.12), 0);
  return dist();
}, { name: 'Starry Night', step: 0.85 });

// --- Jelly Key: Terix ----------------------------------------------------------------------------------------------------
// The first one: falling blocks piled up in the lower half of a milky clear key, one bright piece caught under the top.

const TERIX1_FRONT = ['rrr.pc.g', 'rrrr..cy', 'uu.rr..k', 'uuc...uu', 'uccc..uu', 'yyyyyyyr'];
const TERIX1_SIDE = ['gg.yy...', 'yyyyy...', 'kkkk....', 'uuu.....', 'uu.....r', 'rrrrrrr.'];

model('ee21dfd1', 'Jelly Key', 'Terix (2016/11/18)', 'body red yellow blue cyan green pink purple', { cyan: 'blue', pink: 'red', purple: 'blue' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.04, 1.14), 0);
  if (dist() < 0.05) {
    const w = 1 - 0.27 * z, front = abs(y) > abs(x);
    if (z > 1.04) {
      // The top: the end of the red piece at the left, yellow and green showing through at the right front.
      if (x < -0.42 && y > -0.62 && y < 0.02 + 0.03 * sin(x * 9)) paint(-1, 6);
      else if (y < -0.44 && x > 0.4) paint(-1, 5);
      else if (x > 0.44 && y > -0.36 && y < 0.2) paint(-1, 2);
    } else {
      const s = (front ? (y < 0 ? x : -x) : x > 0 ? y : -y) / w, i = clamp(floor((s + 1) * 4), 0, 7), j = clamp(floor((1.06 - z) / 0.177), 0, 5);
      const m = ' ryucgkp'.indexOf((front ? TERIX1_FRONT : TERIX1_SIDE)[j][i]);
      if (m > 0) paint(-1, m);
    }
  }
  return dist();
}, { name: 'Terix', step: 0.8 });

// --- Jelly Key: The Abandoned Maze -----------------------------------------------------------------------------------------------
// Old copper all over: the four sides are a labyrinth of round bars, the top a finer one that has cracked away along its edges.

const abandonedMazeWall = (a, b, seed) => {
  // Every crossing sends one bar out, to the right or upwards.
  const i = floor(a), j = floor(b), p = a - i, q = b - j;
  const turn = (g, h) => noise(g * 7.31, h * 5.17, seed, 21) > 0.52;
  return min(
    turn(i, j) ? hypot(p, 0) : q, turn(i + 1, j) ? 1 - p : hypot(1 - p, q), turn(i, j + 1) ? hypot(p, 1 - q) : 1 - q, hypot(p, q), hypot(1 - p, 1 - q),
  );
};

model('d26b28ad', 'Jelly Key', 'The Abandoned Maze', 'body groove', { groove: 'body' }, (x, y, z) => {
  begin();
  const e = cap(x, y, z, 0.72, 0.12, 0, 1.08);
  add(e, 0);
  if (e > 0.12) return e - 0.06;
  const w = 1 - 0.26 * z, ax = abs(x), ay = abs(y - 0.03), roof = z > 1.0;
  if (roof) {
    const d = abandonedMazeWall(x * 9 + 20, y * 9 + 20, 3), rim = max(ax, ay);
    if (d > 0.3) { swell(-0.02); paint(-1, 1); }
    // A flake still stands in the middle; the edge is cracked.
    const f = poly(x + 0.02, y - 0.02, [-0.16, -0.06, 0.0, 0.1, 0.2, 0.07, 0.1, -0.09]);
    if (f < 0) { paint(-1, 0); swell(0.05 * smooth(0, -0.05, f)); }
    if (abs(rim - 0.585) < 0.035 && noise(x * 5, y * 5, 2, 5) > 0.42) { swell(-0.07); paint(-1, 1); }
  } else {
    const side = ax > ay, u = (side ? y : x) / w, c = min(ax, ay) / w;
    // Rungs wrap round the corners.
    const d = c > 0.86 ? min(abs(z * 7.2 - round(z * 7.2)), 1) : abandonedMazeWall(u * 7 + (side ? 60 : 30) + (x + y > 0 ? 9 : 0), z * 7.2 + 5, side ? 8 : 5);
    if (d < 0.3) swell(0.045 * sqrt(1 - (d / 0.3) ** 2)); else paint(-1, 1);
  }
  return dist();
}, { step: 0.5 });

// --- Jelly Key: USA Flag ----------------------------------------------------------------------------------------------------------
// The flag laid over a white key: nine stars on a blue field at the back, stripes that cross the top and run down the right side,
// the front one a broad band of glitter over the edge.

const USA1_STAR = Array.from({ length: 20 }, (_, i) => { const k = i >> 1, a = PI / 2 + (k * PI) / 5, r = k & 1 ? 0.052 : 0.118; return (i & 1 ? sin(a) : cos(a)) * r; });

model('67618eff', 'Jelly Key', 'USA Flag (2016/12/21)', 'body glitter red white blue star', { red: 'glitter', white: 'body', star: 'white' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.11, 0, 1.12), 0);
  if (dist() > 0.05) return dist();
  const w = 1 - 0.232 * z, u = x / w, v = (y - 0.036 * z) / w, front = -v > abs(u) && z < 1.02;
  if (front) { if (z > 0.68 - 0.03 * u) paint(-1, 1); else if (z > 0.65 - 0.03 * u) swell(-0.012); }
  else if (v < -0.93 && z < 0.68) paint(-1, 0);
  else if (v < (z > 1.02 ? -0.5 : -0.56)) paint(-1, z > 0.86 ? 1 : 2);
  else if (v < -0.12) paint(-1, 3);
  else if (u < 0.3 && (z > 0.8 || u > -0.8)) paint(-1, 4);
  else paint(-1, v < 0.24 ? 2 : v < 0.6 ? 3 : 2);
  if (z > 1.0 && y > -0.02 && x < 0.22) add(slab(poly(every(x + 0.27, 3, 0.27), every(y - 0.34, 3, 0.25), USA1_STAR), z, 1.05, 1.15, 0.02), 5);
  return dist();
}, { name: 'USA Flag', step: 0.75 });

// --- Jelly Key: Uzumaki ---------------------------------------------------------------------------------------------------------
// Clear resin packed with rolls of paper: their ends stand in rows round the sides, loose orange strands swirl under the top.

// along the side, height, radius, material
const UZUMAKI_FRONT = [-0.95, 0.5, 0.17, 1, -0.93, 0.86, 0.17, 1, -0.66, 0.92, 0.17, 2, -0.62, 0.2, 0.23, 2, -0.42, 0.62, 0.25, 1, -0.16, 0.22, 0.2, 1, 0.02, 0.95, 0.16, 3, 0.08, 0.56, 0.22, 4, 0.3, 0.2, 0.23, 1, 0.56, 0.95, 0.26, 2, 0.56, 0.54, 0.24, 4, 0.8, 0.2, 0.22, 1];
const UZUMAKI_SIDE = [-0.9, 0.22, 0.2, 1, -0.86, 0.6, 0.18, 4, -0.5, 0.22, 0.2, 1, -0.42, 0.62, 0.25, 2, -0.44, 0.98, 0.15, 3, -0.06, 0.26, 0.21, 1, 0.06, 0.7, 0.24, 1, 0.05, 1.0, 0.13, 3, 0.4, 0.3, 0.21, 1, 0.48, 0.86, 0.18, 1, 0.76, 0.5, 0.22, 2, 0.82, 0.14, 0.17, 1];
const UZUMAKI_TOP = [-0.42, 0.5, 0.2, 2, 0.5, 0.52, 0.17, 4, 0.5, -0.5, 0.26, 2, 0.16, 0.12, 0.2, 3, -0.52, -0.42, 0.18, 2];
/** The last roll in the list that covers this point, else nothing. Its winding shows as a line. */
const uzumakiRolls = (a, b, list, ink) => {
  for (let i = list.length - 4; i >= 0; i -= 4) {
    const p = a - list[i], q = b - list[i + 1], r = hypot(p, q), R = list[i + 2] * (1 + 0.05 * sin(3 * atan2(q, p) + i));
    if (r > R) continue;
    const t = r / 0.085 - atan2(q, p) / (2 * PI) + i, f = t - floor(t);
    paint(-1, r > 0.03 && r < R - 0.02 && f < 0.36 ? (list[i + 3] === 2 ? 6 : ink) : list[i + 3]);
    swell(r > R - 0.025 ? -0.012 : f < 0.36 ? 0 : 0.008);
    return true;
  }
  return false;
};

model('4ce22361', 'Jelly Key', 'Uzumaki (2018/03/21)', 'body white red pink pale line dark strand', { pale: 'white', line: 'pale', dark: 'red', strand: 'red' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.07, 0.03, 1.12), 0);
  if (dist() > 0.04) return dist();
  const w = 1 - 0.27 * z;
  if (z > 1.05) {
    const s = noise(x * 3, y * 3, 1, 4), r = hypot(x * 0.8 + 0.1, y - 0.1), a = sin(r * 26 + 7 * s + 2.5 * atan2(y, x));
    const band = r > 0.16 && r < 0.62 && noise(x * 2.4 + 4, y * 2.4, 2, 8) > 0.34;
    if (band && a > -0.15) { paint(-1, 7); swell(a > 0.6 ? 0.008 : 0); }
    else if (!uzumakiRolls(x, y, UZUMAKI_TOP, 5)) { if (r < 0.75) paint(-1, s > 0.45 ? 3 : 4); }
  } else {
    const side = abs(x) > abs(y - 0.03);
    uzumakiRolls((side ? (x > 0 ? y : -y) : y < 0 ? x : -x) / w, z, side ? UZUMAKI_SIDE : UZUMAKI_FRONT, 5);
  }
  return dist();
}, { name: 'Uzumaki', step: 0.75 });

// --- Jelly Key: Uzumaki Princess ----------------------------------------------------------------------------------------------
// A white, cloudy key with four paper rolls under the top, a small red blossom between them, and a red ribbon along the front edge
// that smokes away down the side.

const PRINCESS_ROLLS = [-0.36, -0.08, 0.29, 1, 0.4, 0.26, 0.24, 1, -0.38, 0.45, 0.2, 2, 0.47, -0.28, 0.21, 2];

model('24db5823', 'Jelly Key', 'Uzumaki Princess (2018/03/10)', 'body red roll line dark smoke', { roll: 'body', line: 'body', dark: 'red', smoke: 'red' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.08, 0.03, 1.16), 0);
  if (dist() > 0.04) return dist();
  const w = 1 - 0.26 * z, n1 = noise(x * 3, y * 3, z * 3, 4), n2 = noise(x * 7, y * 7, z * 7, 6);
  if (z > 1.07) {
    for (let i = 0; i < 16; i += 4) {
      const p = x - PRINCESS_ROLLS[i], q = y - PRINCESS_ROLLS[i + 1], r = hypot(p, q), R = PRINCESS_ROLLS[i + 2], red = PRINCESS_ROLLS[i + 3] === 1;
      if (r > R) continue;
      const t = r / 0.085 - atan2(q, p) / (2 * PI) + i, f = t - floor(t);
      paint(-1, f < 0.38 && r < R - 0.02 ? (red ? 4 : 3) : red ? 1 : 2);
      swell(r > R - 0.025 ? -0.012 : f < 0.38 ? 0 : 0.008);
      return dist();
    }
    const p = x - 0.06, q = y + 0.1, a = atan2(q, p);
    if (hypot(p, q) < 0.13 + 0.03 * sin(a * 5)) paint(-1, hypot(p, q) < 0.05 ? 4 : 1);
    else if (line(x, y, 0.1, 0.02, 0.02, 0.36, 0.035) < 0 || line(x, y, 0.1, 0.02, 0.2, 0.24, 0.03) < 0) paint(-1, 1);
    else if (y < -0.46 && x > -0.68 && x < 0.55) paint(-1, 1);
    else if (n1 > 0.58) paint(-1, 5);
  } else if (y < 0 && -y > abs(x)) {
    // The ribbon under the front edge, and its smoke below.
    const u = x / w, low = 0.8 - 0.06 * u + 0.05 * n2;
    if (z > low && u > -0.96) paint(-1, n2 > 0.7 ? 4 : 1);
    else {
      const c = 0.56 - 0.1 * u + 0.09 * sin(u * 5), s = abs(z - c) + 0.16 * (n2 - 0.5) + 0.3 * abs(n1 - 0.45);
      if (s < 0.09) paint(-1, s < 0.045 ? 1 : 5);
      else if (z > 0.3 && n1 > 0.63) paint(-1, 5);
    }
  } else if (x > 0) {
    const u = y / w;
    if (rect(u + 0.52, z - 0.62, 0.2, 0.17, 0.03) < 0) paint(-1, u > -0.6 ? 5 : 1);
    else if (abs(z - 0.5 - 0.3 * (u + 0.8)) + 0.3 * abs(n1 - 0.5) + 0.12 * (n2 - 0.5) < 0.07) paint(-1, 5);
  } else if (n1 > 0.62) paint(-1, 5);
  return dist();
}, { name: 'Uzumaki Princess', step: 0.75 });

// --- Jelly Key: League of Legends: Kindred ---------------------------------------------------------------------------------------------
// The lamb and the wolf on a plain frosted block: her horned mask looks down over his, a drooping ear at her side, and under
// both his open jaws, with a mane that streams back round the corner.

/** How far a point is from the box a part fits in, so that rays can skip it. */
const kindredNear = (a, b, c, p, q, r) => max(abs(a) - p, abs(b) - q, abs(c) - r);
/** The outline of his mask. */
const KINDRED_MASK = [-0.64, -0.02, -0.52, 0.17, -0.32, 0.14, -0.04, 0.28, -0.08, 0.06, -0.12, -0.14, -0.34, -0.2, -0.56, -0.15];
// where the mane ends in tips: x, v, n
const KINDRED_TIPS = [1.0, 0.5, -0.06, 1.06, 0.24, 0.0, 1.06, -0.04, 0.04, 1.0, -0.3, 0.1, 0.8, -0.5, 0.2, 0.5, -0.64, 0.3];

model('5044316', 'Jelly Key', 'League of Legends – Kindred (2016/10/30)', 'body mask eye rim horn fur shade wolf ear jaw mouth tooth mark', { shade: 'fur', rim: 'mask', horn: 'mask', wolf: 'mask', ear: 'fur', jaw: 'fur', mark: 'eye' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.84, 0.05, 0, 0.6), 0);
  // The mane: strands fan out from his muzzle and are swept back to the right.
  const g = egg(x - 0.14, v - 0.14, n - 0.08, 0.92, 0.78, 0.54), a = atan2(v + 0.2, x + 1.15);
  const e = g < 0.2 ? 0.034 * sin(a * 38 + 2.5 * sin(x * 4)) + 0.018 * sin(a * 67 + x * 5) : 0;
  add(max(min(g, box(x - 0.06, y - 0.27, z - 0.62, 0.86, 0.68, 0.5, 0.42)) - e * smooth(-0.5, 0, x), 0.42 - z) * 0.9, 5);
  const tips = kindredNear(x - 0.72, v - 0.02, n - 0.12, 0.46, 0.78, 0.34);
  if (tips > 0.1) add(tips, 5);
  else for (let i = 0; i < 18; i += 3) {
    const p = KINDRED_TIPS[i], q = KINDRED_TIPS[i + 1], r = KINDRED_TIPS[i + 2];
    melt(limb(x, v, n, p * 0.72 - 0.04, q * 0.72 + 0.06, r + 0.14, p, q - 0.03, r, 0.13, 0.035) - e * 0.5, 0.05, 5);
  }
  if (e < -0.024 && x > -0.35 && material() === 5) paint(-1, 6);
  if (n < -0.1) return dist();
  // His jaws, open to the left, with a row of teeth in each.
  const jaws = kindredNear(x + 0.28, v + 0.38, n - 0.48, 0.64, 0.36, 0.26);
  if (jaws > 0.12) add(jaws, 9);
  else {
    const mouth = poly(x, v, [-0.02, -0.34, -0.72, -0.31, -0.68, -0.52, -0.3, -0.5]);
    if (mouth < 0.2) add(smax(mouth, abs(n - 0.42) - 0.12, 0.04), 10);
    melt(tube(x, v, n, [0.1, -0.2, 0.5, 0.17, -0.3, -0.2, 0.56, 0.14, -0.62, -0.25, 0.54, 0.1, -0.74, -0.27, 0.52, 0.085]), 0.05, 9);
    melt(tube(x, v, n, [0.16, -0.42, 0.46, 0.15, -0.2, -0.54, 0.52, 0.105, -0.56, -0.62, 0.5, 0.085, -0.66, -0.58, 0.51, 0.075]), 0.05, 9);
    if (x < 0 && v < -0.2 && v > -0.7) for (let i = 0; i < 4; i++) {
      const t = -0.66 + i * 0.145;
      add(limb(x, v, n, t, -0.32, 0.58, t + 0.01, -0.41, 0.57, 0.04, 0.015), 11);
      add(limb(x, v, n, t + 0.06, -0.55 + 0.02 * i, 0.55, t + 0.05, -0.46, 0.57, 0.036, 0.013), 11);
    }
  }
  // His mask over the muzzle, with one round hollow eye, and the ear behind it.
  const his = kindredNear(x + 0.34, v - 0.04, n - 0.58, 0.31, 0.25, 0.16);
  if (his > 0.12) add(his, 7);
  else {
    const m = poly(x, v, KINDRED_MASK);
    add(smax(m, abs(n - 0.6 + 0.35 * (x + 0.3) ** 2) - 0.12, 0.09), 7);
    carve(egg((x + 0.36) * 0.94 + (v + 0.01) * 0.34, (v + 0.01) * 0.94 - (x + 0.36) * 0.34, n - 0.74, 0.15, 0.1, 0.12), 0.03, 10);
  }
  {
    const p = (x - 0.24) * 0.93 + (v - 0.1) * 0.37, q = (v - 0.1) * 0.93 - (x - 0.24) * 0.37;
    const f = max(abs(q) - 0.17 * smooth(-0.3, -0.04, p) * (1 - smooth(-0.04, 0.46, p) * 0.9), abs(p - 0.08) - 0.38) * 0.8;
    if (f < 0.3) { add(smax(f, abs(n - 0.66) - 0.08, 0.05), 8); carve(max(f + 0.05, 0.69 - n), 0.02, 12); }
  }
  // Her drooping ear on the left.
  const lop = kindredNear(x + 0.65, v - 0.28, n - 0.38, 0.27, 0.45, 0.18);
  add(lop > 0.12 ? lop : tube(x, v, n, [-0.5, 0.56, 0.36, 0.1, -0.7, 0.36, 0.36, 0.14, -0.74, 0.12, 0.38, 0.12, -0.68, -0.02, 0.4, 0.075]), 4);
  // Her mask: a broad brow, narrowing to a small muzzle that points down to the left.
  const her = kindredNear(x + 0.04, v - 0.68, n - 0.48, 0.6, 0.52, 0.46);
  if (her > 0.12) add(her, 1);
  else {
    const h = egg(x + 0.02, v - 0.78, n - 0.44, 0.56, 0.38, 0.38);
    add(h, 1);
    melt(limb(x, v, n, -0.1, 0.66, 0.64, -0.18, 0.46, 0.7, 0.22, 0.165), 0.1, 1);
    for (const s of [-1, 1]) {
      const p = x + 0.07 - s * 0.3, q = v - 0.74 - 0.02 * s;
      const r = hypot(p * 0.95, q);
      if (r < 0.3) {
        carve(egg(p, q, n - 0.82, 0.17, 0.15, 0.13), 0.03, 3);
        add(ball(p, q, n - 0.66, 0.115), 2);
        // A crease under each eye runs back to the cheek.
        if (dist() < 0.05 && abs(r - 0.235) < 0.02 && q < -0.06) { swell(-0.03); paint(-1, 3); }
      }
    }
    // The bridge of the nose, nostrils, and the sign on her forehead.
    melt(limb(x, v, n, -0.06, 0.98, 0.7, -0.18, 0.5, 0.82, 0.05, 0.07), 0.09, 1);
    if (n > 0.6) {
      // Creases down both sides of the muzzle, and its dark tip.
      if (abs(abs(x + 0.11 + 0.3 * (0.6 - v)) - 0.17) < 0.016 && v < 0.62 && v > 0.42) { swell(-0.03); paint(-1, 3); }
      if (v < 0.4 && (abs(x + 0.2) < 0.02 || hypot(abs(x + 0.2) - 0.075, v - 0.37) < 0.03)) paint(-1, 3);
      if (min(line(x, v, -0.05, 0.94, -0.03, 1.08, 0.035), line(x, v, -0.13, 1.0, 0.06, 0.98, 0.032)) < 0) paint(-1, 12);
    }
  }
  // Horns: a stub at the left, a long pointed one swept to the right.
  if (v > 0.6) {
    add(tube(x, v, n, [0.34, 1.0, 0.4, 0.13, 0.58, 1.08, 0.4, 0.1, 0.82, 1.18, 0.42, 0.03]), 4);
    add(limb(x, v, n, -0.36, 1.02, 0.42, -0.5, 1.2, 0.44, 0.1, 0.045), 4);
  }
  return dist();
}, { name: 'League of Legends: Kindred', step: 0.6 });

// --- Jelly Key: Daruma Doll series -------------------------------------------------------------------------------------------------
// The wishing doll looks out of a cloak that hangs in soft folds round its face: fat brows, bulging eyes, a clover of a nose,
// whiskers combed over the cheeks, and five leaves on the hem below.

// The face as the photos of the whole series show it: club-shaped brows that crowd down on the nose, an eye peering out
// under each, a fan of folds on the cheek, tufts of moustache at both ends of the upper lip and a long, tight mouth.
// `cape`: hood and back in a color of their own; `dots`: spots all over the cloak and a mole on one cheek.
const B5_FAN = [[0.58, -0.17], [0.72, -0.1], [0.83, 0.03], [0.86, 0.2]];
const b5Daruma = (cape, dots) => (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The cloak: square below, heaped up behind, with folds running down it.
  const fold = 0.05 * sin(8 * atan2(v - 0.1, x) + 1) + 0.02 * sin(x * 13 + v * 4);
  add(smax(cap(x, y, z, 0.8, 0.36, 0, 1.52), n - 0.5, 0.2) - fold * smooth(0.2, 0.8, z), 0);
  melt(egg(x + 0.14, v - 0.88, n - 0.14, 0.56, 0.3, 0.4) - fold, 0.16, 0);
  if (dist() < 0.05) {
    if (cape) paint(0.02 - v + 0.16 * (noise(x * 3, y * 3, z * 3, 5) - 0.5), 11);
    if (dots) {
      const side = ax > 0.7 && n < 0.45, p = side ? y : x, q = side ? z : y - z * 0.7, i = round(p / 0.36), j = round(q / 0.36), h = i * 2.3 + j * 4.1;
      if (side || v > 0.3) paint(disc(p - i * 0.36 - 0.07 * sin(h), q - j * 0.36 - 0.07 * cos(h * 1.7), 0.095 + 0.02 * sin(h * 3)), 12);
    }
  }
  if (n < 0) return dist();
  // The opening, dipping in the middle of its upper edge, with an uneven lip.
  const g = atan2(v - 0.08, x), wob = 0.03 * sin(5 * g + 0.6) + 0.018 * sin(11 * g) + 0.1 * smooth(0.34, 0, ax) * smooth(0.3, 0.7, v);
  const o = disc(x, v - 0.06, 0.82, 0.73) + wob;
  melt(hypot(o - 0.03, n - 0.5) - 0.06, 0.06, 1);
  carve(max(o, 0.34 - n), 0.05, 4);
  if (o < 0.12) {
    melt(egg(x, v - 0.04, n - 0.26, 0.76, 0.68, 0.17), 0.05, 4);
    // Folds spread over the cheeks, a small knob beside each eye.
    if (ax > 0.3 && abs(v) < 0.6) {
      for (const [p, q] of B5_FAN) add(limb(ax, v, n, 0.46, 0.13, 0.42, p, q, 0.38, 0.045, 0.066), 2);
      add(ball(ax - 0.79, v - 0.37, n - 0.4, 0.06), 2);
      if (dots) paint(hypot(x - 0.62, v + 0.12) - 0.075, 13);
    }
    // Eyes, and the brows that press down on them.
    add(egg(ax - 0.56, v - 0.26, n - 0.45, 0.17, 0.125, 0.13), 6);
    add(tube(ax, v, n, [0.17, 0.36, 0.55, 0.155, 0.35, 0.48, 0.55, 0.145, 0.55, 0.56, 0.5, 0.12, 0.72, 0.53, 0.43, 0.09]), 3);
    // A broad nose with round wings.
    add(egg(x, v - 0.11, n - 0.55, 0.22, 0.18, 0.18), 5);
    melt(ball(ax - 0.26, v + 0.01, n - 0.51, 0.125), 0.04, 5);
    // Upper lip: a long fold, bristling at both ends.
    const r = v + 0.24 + 0.2 * ax * ax;
    melt(egg(x, r, n - 0.42, 0.7, 0.1, 0.13), 0.03, 4);
    if (dist() < 0.06 && ax > 0.3 && ax < 0.62 && abs(r) < 0.12 && material() !== 2) { paint(-1, 10); swell(0.03 + 0.022 * sin((r * 2 + ax * 0.8) * 26)); }
    // The mouth: narrow lips pressed together, drawn out to points.
    const w = v + 0.52 - 0.1 * ax * ax;
    add(egg(x, w, n - 0.44, 0.5, 0.135, 0.13), 7);
    if (dist() < 0.05 && material() === 7) {
      const k = 1 - (x / 0.46) ** 2;
      if (min(abs(w - 0.045 * k), abs(w + 0.045 * k)) < 0.02) { swell(-0.035); paint(-1, 8); }
    }
  }
  // Claws below the opening: one upright in the middle, a pair lying aslant on either side.
  if (v < -0.5) {
    const b = dist();
    for (const [p, q, t] of [[0, -0.86, 0], [0.32, -0.84, 0.75], [0.56, -0.8, 1.0]]) {
      const c = cos(t), s = sin(t), i = (ax - p) * c - (v - q) * s, j = (v - q) * c + (ax - p) * s;
      add(egg(i, j, b, 0.075, 0.19, 0.09), 9);
    }
  }
  return dist();
};

model('6ab5f4d6', 'Jelly Key', 'Daruma Doll series (2018/08/20)', 'body rim face brow pit nose eye lip line leaf tash hood spot mole', { rim: 'body', face: 'brow', nose: 'brow', lip: 'brow', line: 'pit', tash: 'face', hood: 'body', spot: 'body', mole: 'face' }, b5Daruma(), { name: 'Daruma Doll series', step: 0.6, shapes: {
  cape: { map: b5Daruma(true), of: (name, at) => at === 2 || at === 6 || at === 7 || at === 10 || at === 11 || at === 14 },
  dots: { map: b5Daruma(false, true), of: (name, at) => at === 8 },
} });

// --- Jelly Key: Arowana --------------------------------------------------------------------------------------------------------------
// One golden arowana bending its long body under a see-through top, over a pale pool ringed with silt. Blossoms float at the left,
// and white and green swirls climb the sides like waves.

const AROWANA_FISH = [-0.36, 0.2, 0, 0.05, -0.16, 0.36, 0, 0.085, 0.1, 0.36, 0, 0.12, 0.25, 0.16, 0, 0.145, 0.2, -0.08, 0, 0.155, 0.1, -0.28, 0, 0.14, 0.08, -0.42, 0, 0.1];
const AROWANA_PETALS = [[-0.56, 0.34, 0.09, 5], [-0.42, 0.5, 0.07, 6], [-0.56, 0.1, 0.075, 5], [-0.12, 0.6, 0.1, 6], [0.06, 0.62, 0.08, 6], [-0.28, 0.6, 0.07, 5], [-0.6, -0.14, 0.07, 5], [0.52, -0.5, 0.07, 5]];

// The three brighter ones hold a red-finned koi, or a brown one, in clear resin with fine threads of color turning through it:
// lime under a rosy far corner; all aqua, with white ripples round the pool; or green, teal, pink and peach side by side.
const a5Koi = (kind) => (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.08, 0.03, 1.14), 0);
  if (dist() > 0.36) return dist() - 0.14;
  if (dist() < 0.05) {
    const n1 = noise(x * 1.6 + 3, y * 1.6, z * 1.6, 11), n2 = noise(x * 5, y * 5, z * 3, 14), far = (y - x) * 0.7 + 0.8 * (n1 - 0.5), wide = (x + y) * 0.7 + 0.5 * (n2 - 0.5), r = hypot(x, y);
    // Soft bends laid over one another, so that the threads run in long curls instead of around patches.
    const bend = 1.3 * sin(2.3 * x + 1.5 * y + 2.6 * z + kind) + 0.9 * sin(3.4 * y - 1.9 * x + 3.1 * z + 2 * kind) + 0.5 * sin(5.2 * z + 4.1 * x - 3.3 * y);
    const s = abs(sin(3.1 * bend + 2 * far)), fine = 0.12 + 0.2 * smooth(0.35, 0.75, n2), top = z > 1.05;
    if (kind === 3) paint(-1, far > 0.34 ? 9 : z < 0.3 + 0.4 * n2 ? 3 : wide > 0.12 ? 0 : 4);
    else if (kind === 1) paint(-1, far > 0.4 ? 9 : n2 > 0.55 ? 4 : 0);
    else paint(-1, z < 0.2 + 0.4 * n2 ? 4 : n2 > 0.6 ? 9 : 0);
    if (top && r < 0.5 + 0.1 * n2 && kind !== 3) paint(-1, 7);
    // The threads run closer together at the near corner.
    if (s < (top ? 0.1 : fine + 0.2 * smooth(0.75, 0.2, hypot(x - 0.85, y + 0.85)))) paint(-1, kind === 3 && far > 0.2 ? 5 : 10);
    if (kind === 2 && z > 0.72 && !top && sin(9 * bend + 14 * z) > 0.6) paint(-1, 3);
  }
  if (z < 1.05) return dist();
  const t = z - 1.13, f = tube(x, y, t * 1.15, AROWANA_FISH);
  if (f < 0.5) {
    add(f, 1);
    // A tail of two round lobes, broad fins by the head, one along the back.
    add(min(limb(x, y, t * 2, -0.36, 0.2, 0, -0.56, 0.06, 0.02, 0.06, 0.12), limb(x, y, t * 2, -0.38, 0.22, 0, -0.56, 0.32, 0.02, 0.05, 0.11)), 2);
    add(limb(x, y, t * 2, 0.2, -0.2, 0, 0.46, -0.36, 0.02, 0.06, 0.09), 2);
    add(limb(x, y, t * 2, 0.02, -0.22, 0, -0.2, -0.36, 0.02, 0.06, 0.09), 2);
    add(limb(x, y, t * 2, 0.38, 0.08, 0, 0.26, 0.4, 0, 0.05, 0.05), 2);
    if (material() === 1 && f < 0.03) {
      const s = scales(x + y, x - y, 0.13, 0.11);
      if (y > -0.26) { swell(0.03 * s - 0.015); if (s < 0.66) paint(-1, 11); }
      if (hypot(abs(x - 0.09) - 0.08, y + 0.38) < 0.034) paint(-1, 8);
    }
  }
  return dist();
};

model('e2d521ed', 'Jelly Key', 'Arowana (2018/08/05)', 'body fish fin foam deep petal bud pool silt back swirl scale', { swirl: 'foam', scale: 'fish', fin: 'fish', deep: 'body', petal: 'foam', bud: 'petal', pool: 'body', silt: 'fish', back: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.08, 0.03, 1.14), 0);
  if (dist() > 0.36) return dist() - 0.14;
  if (z < 1.05) {
    if (dist() < 0.05) {
      const side = abs(x) > abs(y), u = side ? y : x, k = side ? 40 : 0;
      const n1 = noise(u * 2.6 + k, z * 1.6, 1, 11), n2 = noise(u * 7 + k, z * 3.5, 2, 14);
      const s = sin(u * 9 + 13 * n1 + 3.5 * n2 + 2 * z), h = 0.3 + 0.75 * noise(u * 3 + k, 1.5, 4, 17) + 0.16 * n2;
      // Waves of paint, highest at the front corner.
      if (hypot(x - 0.86, y + 0.86) < 0.2 + 0.05 * s && z > 0.25) paint(-1, 5);
      else if (z < h && s > 0.3) { paint(-1, 3); swell(0.012); }
      else if (z < h * 0.8 || n1 > 0.62) paint(-1, 4);
      else if (y > 0.2 || (x > 0.5 && z > 0.6)) paint(-1, 9);
    }
    return dist();
  }
  const t = z - 1.13, r = hypot(x * 1.05 - 0.02, y + 0.06), a = noise(x * 5, y * 5, 1, 9);
  if (dist() < 0.05) {
    if (r < 0.54 + 0.06 * a) paint(-1, r > 0.52 && a > 0.5 ? 8 : 7);
    else if (y > 0.1 || x > 0.35) paint(-1, 9);
  }
  for (const [p, q, c, m] of AROWANA_PETALS) {
    const u = x - p, v = y - q;
    if (hypot(u, v) < c * 1.6) add(egg(u, v, t, c * (1 + 0.25 * sin(3 * atan2(v, u) + p * 9)), c, 0.045), m);
  }
  const f = tube(x, y, t * 1.15, AROWANA_FISH);
  if (f < 0.4) {
    add(f, 1);
    // Tail fan, side fins by the head, and the long fin on the back.
    add(limb(x, y, t * 2, -0.36, 0.2, 0, -0.52, 0.02, 0.02, 0.05, 0.1), 2);
    add(limb(x, y, t * 2, 0.2, -0.2, 0, 0.42, -0.34, 0.02, 0.05, 0.075), 2);
    add(limb(x, y, t * 2, 0.02, -0.22, 0, -0.18, -0.34, 0.02, 0.05, 0.075), 2);
    add(limb(x, y, t * 2, 0.38, 0.08, 0, 0.28, 0.36, 0, 0.05, 0.04), 2);
    if (material() === 1 && f < 0.03) {
      const s = scales(x + y, x - y, 0.12, 0.1);
      if (y > -0.26) swell(0.02 * s - 0.01);
      if (hypot(abs(x - 0.09) - 0.08, y + 0.38) < 0.034) paint(-1, 8);
    }
  }
  return dist();
}, { name: 'Arowana', step: 0.6, shapes: {
  lime: { map: a5Koi(1), of: (name, at) => at === 1 },
  aqua: { map: a5Koi(2), of: (name, at) => at === 2 },
  spring: { map: a5Koi(3), of: (name, at) => at === 3 },
} });

// --- Jelly Key: Jelly Saga series ------------------------------------------------------------------------------------------------------
// A cloudy white key poured in two layers: ink has run along the line between them, red and brown in front, blue at the left.

import { onKey as b6Key, traced as b6Traced } from '../art/faces.js';

// Jelly Saga, one-off casts: ink swirled over a white key. Traced from their photos, from the near corner; the sides
// that no photo shows repeat the ones that are seen.
const b6SagaKoi = b6Traced([
  0, 2, [-0.16, 0.32, 0.32, 0.65, 0.62, 0.62, 0.56, -0.17, 0.59, -0.49, 0.42, -0.53, 0.37, -0.04],
  0, 5, [-0.53, 0.1, -0.28, 0.08, 0.01, 0.06, 0.24, 0.02, 0.22, 0.08, -0.03, 0.15, -0.32, 0.16, -0.55, 0.15],
  0, 5, [0.29, 0.04, 0.43, 0.21, 0.58, 0.41, 0.54, 0.45, 0.35, 0.29, 0.19, 0.13],
  0, 5, [0.33, -0.33, 0.37, -0.16, 0.5, -0.03, 0.45, 0.02, 0.3, -0.1, 0.28, -0.3],
  0, 5, [0.57, -0.52, 0.6, -0.19, 0.53, -0.15, 0.47, -0.47],
  1, 2, [-0.44, 0.57, -0.09, 0.35, 0.19, 0.4, 0.38, 0.65, 0.48, 0.81, 0.64, 0.89, 0.6, 0.97, 0.36, 0.89, 0.05, 0.83, -0.32, 0.82],
  1, 3, [-0.38, 0.59, -0.18, 0.47, 0.1, 0.46, 0.3, 0.56, 0.42, 0.79, 0.18, 0.74, -0.1, 0.7, -0.32, 0.72],
  1, 3, [0.53, 0.3, 0.65, 0.04, 0.68, 0.56, 0.59, 0.57],
  1, 2, [0.56, 0.64, 0.7, 0.55, 0.65, 0.88, 0.55, 0.93],
  4, 2, [-0.43, 0.64, -0.15, 0.66, 0.14, 0.66, 0.26, 0.6, 0.3, 0.65, 0.35, 0.85, 0.5, 0.87, 0.46, 0.62, 0.21, 0.38, 0.01, 0.47, -0.24, 0.51, -0.49, 0.54],
  4, 2, [-0.6, 0.24, -0.51, 0.12, -0.45, 0.7, -0.56, 0.7],
  4, 3, [-0.44, 0.62, -0.18, 0.62, 0.11, 0.61, 0.26, 0.51, 0.33, 0.62, 0.44, 0.8, 0.38, 0.91, 0.42, 0.93, 0.5, 0.82, 0.41, 0.59, 0.22, 0.39, 0.05, 0.53, -0.21, 0.56, -0.48, 0.56],
  4, 3, [-0.62, 0.09, -0.53, 0.39, -0.56, 0.65],
  3, 2, [0.44, 0.57, 0.09, 0.35, -0.19, 0.4, -0.38, 0.65, -0.48, 0.81, -0.64, 0.89, -0.6, 0.97, -0.36, 0.89, -0.05, 0.83, 0.32, 0.82],
  3, 3, [0.38, 0.59, 0.18, 0.47, -0.1, 0.46, -0.3, 0.56, -0.42, 0.79, -0.18, 0.74, 0.1, 0.7, 0.32, 0.72],
  3, 3, [-0.53, 0.3, -0.65, 0.04, -0.68, 0.56, -0.59, 0.57],
  3, 2, [-0.56, 0.64, -0.7, 0.55, -0.65, 0.88, -0.55, 0.93],
  2, 2, [0.43, 0.64, 0.15, 0.66, -0.14, 0.66, -0.26, 0.6, -0.3, 0.65, -0.35, 0.85, -0.5, 0.87, -0.46, 0.62, -0.21, 0.38, -0.01, 0.47, 0.24, 0.51, 0.49, 0.54],
  2, 2, [0.6, 0.24, 0.51, 0.12, 0.45, 0.7, 0.56, 0.7],
  2, 3, [0.44, 0.62, 0.18, 0.62, -0.11, 0.61, -0.26, 0.51, -0.33, 0.62, -0.44, 0.8, -0.38, 0.91, -0.42, 0.93, -0.5, 0.82, -0.41, 0.59, -0.22, 0.39, -0.05, 0.53, 0.21, 0.56, 0.48, 0.56],
  2, 3, [0.62, 0.09, 0.53, 0.39, 0.56, 0.65],
]);
const b6SagaSplash = b6Traced([
  1, 5, [-0.58, 0.69, -0.47, 0.46, -0.17, 0.23, 0.18, 0.15, 0.26, 0.55, 0.37, 0.75, 0.63, 0.65, 0.62, 0.8, 0.36, 0.87, 0.08, 0.94, -0.21, 1.03, -0.38, 1.01, -0.44, 0.86],
  1, 3, [-0.57, 0.74, -0.42, 0.55, -0.2, 0.46, 0, 0.47, 0.2, 0.31, 0.26, 0.63, 0.3, 0.82, 0.11, 0.92, -0.08, 0.91, -0.21, 0.85, -0.33, 0.95, -0.42, 0.88],
  1, 4, [-0.42, 0.7, -0.28, 0.55, -0.08, 0.59, 0.06, 0.65, 0.1, 0.6, -0.04, 0.51, -0.28, 0.47, -0.46, 0.66],
  1, 4, [-0.14, 0.78, 0.07, 0.79, 0.15, 0.89, -0.01, 0.93],
  1, 0, [-0.12, 0.57, 0.04, 0.53, 0.11, 0.62, -0.05, 0.66],
  1, 5, [-0.62, 0.97, -0.45, 0.92, -0.45, 0.88, -0.62, 0.94],
  4, 5, [-0.35, 0.6, -0.17, 0.41, 0.05, 0.35, 0.12, 0.1, 0.37, 0.26, 0.47, 0.58, 0.45, 0.77, 0.31, 0.79, 0.15, 0.85, 0.09, 1.02, -0.06, 1.01, -0.1, 0.87, -0.3, 0.8],
  4, 3, [-0.31, 0.63, -0.16, 0.49, 0.06, 0.43, 0.15, 0.17, 0.36, 0.35, 0.42, 0.61, 0.33, 0.73, 0.13, 0.75, -0.03, 0.82, -0.23, 0.83, -0.32, 0.75],
  4, 4, [0.12, 0.14, 0.15, 0.43, 0.31, 0.62, 0.38, 0.58, 0.25, 0.43, 0.18, 0.16],
  4, 0, [-0.19, 0.57, -0.01, 0.51, 0.18, 0.57, 0, 0.62],
  4, 2, [0.59, 0.25, 0.64, 0.44, 0.62, 0.83, 0.53, 0.83, 0.52, 0.55],
  4, 5, [-0.63, 0.62, -0.55, 0.76, -0.4, 0.87, -0.55, 0.89, -0.54, 0.97, -0.64, 0.99],
  3, 5, [0.58, 0.69, 0.47, 0.46, 0.17, 0.23, -0.18, 0.15, -0.26, 0.55, -0.37, 0.75, -0.63, 0.65, -0.62, 0.8, -0.36, 0.87, -0.08, 0.94, 0.21, 1.03, 0.38, 1.01, 0.44, 0.86],
  3, 3, [0.57, 0.74, 0.42, 0.55, 0.2, 0.46, 0, 0.47, -0.2, 0.31, -0.26, 0.63, -0.3, 0.82, -0.11, 0.92, 0.08, 0.91, 0.21, 0.85, 0.33, 0.95, 0.42, 0.88],
  3, 4, [0.42, 0.7, 0.28, 0.55, 0.08, 0.59, -0.06, 0.65, -0.1, 0.6, 0.04, 0.51, 0.28, 0.47, 0.46, 0.66],
  3, 4, [0.14, 0.78, -0.07, 0.79, -0.15, 0.89, 0.01, 0.93],
  3, 0, [0.12, 0.57, -0.04, 0.53, -0.11, 0.62, 0.05, 0.66],
  3, 5, [0.62, 0.97, 0.45, 0.92, 0.45, 0.88, 0.62, 0.94],
  2, 5, [0.35, 0.6, 0.17, 0.41, -0.05, 0.35, -0.12, 0.1, -0.37, 0.26, -0.47, 0.58, -0.45, 0.77, -0.31, 0.79, -0.15, 0.85, -0.09, 1.02, 0.06, 1.01, 0.1, 0.87, 0.3, 0.8],
  2, 3, [0.31, 0.63, 0.16, 0.49, -0.06, 0.43, -0.15, 0.17, -0.36, 0.35, -0.42, 0.61, -0.33, 0.73, -0.13, 0.75, 0.03, 0.82, 0.23, 0.83, 0.32, 0.75],
  2, 4, [-0.12, 0.14, -0.15, 0.43, -0.31, 0.62, -0.38, 0.58, -0.25, 0.43, -0.18, 0.16],
  2, 0, [0.19, 0.57, 0.01, 0.51, -0.18, 0.57, 0, 0.62],
  2, 2, [-0.59, 0.25, -0.64, 0.44, -0.62, 0.83, -0.53, 0.83, -0.52, 0.55],
  2, 5, [0.63, 0.62, 0.55, 0.76, 0.4, 0.87, 0.55, 0.89, 0.54, 0.97, 0.64, 0.99],
]);
const b6SagaCurl = b6Traced([
  0, 2, [-0.47, -0.4, -0.52, -0.14, -0.46, 0.06, -0.11, 0.25, 0.1, 0.32, 0.14, 0.09, 0.04, 0.03, -0.12, -0.01, -0.26, -0.13, -0.16, -0.26, -0.22, -0.49],
  0, 2, [0.08, 0.38, 0.24, 0.61, 0.44, 0.6, 0.41, 0.35],
  0, 3, [-0.44, -0.41, -0.49, -0.21, -0.38, -0.03, -0.33, -0.17, -0.16, -0.21, -0.17, -0.39, -0.33, -0.43],
  0, 3, [-0.17, -0.32, 0.15, -0.08, 0.11, -0.03, -0.22, -0.28],
  0, 3, [0.03, 0.01, -0.01, 0.23, 0.1, 0.31, 0.22, 0.13, 0.37, -0.07, 0.54, -0.15, 0.45, -0.23, 0.25, -0.08, 0.18, 0.03],
  0, 4, [0.04, 0.03, 0.02, 0.2, 0.1, 0.24, 0.15, 0.07],
  0, 3, [0.39, 0.37, 0.3, 0.21, 0.37, -0.01, 0.57, -0.09, 0.68, 0.08, 0.63, 0.12, 0.54, -0.04, 0.4, 0.01, 0.36, 0.18, 0.44, 0.33],
  1, 2, [0.16, 0.25, 0.28, 0.07, 0.61, 0.04, 0.62, 0.69, 0.5, 0.68, 0.25, 0.45],
  1, 3, [0.41, 0.54, 0.56, 0.51, 0.62, 0.51, 0.62, 0.71, 0.53, 0.66],
  1, 2, [-0.43, 0.08, -0.39, 0.37, -0.3, 0.33, -0.33, 0.03],
  1, 2, [-0.61, 0.19, -0.46, 0.81, -0.38, 0.77, -0.53, 0.14],
  4, 2, [-0.13, 0.1, 0.22, 0.09, 0.19, 0.26, 0.06, 0.4, -0.09, 0.5, -0.15, 0.28],
  4, 3, [0.1, 0.97, 0.12, 1.12, 0.17, 1.13, 0.15, 0.98],
  4, 3, [-0.63, 0.08, -0.58, 0.11, -0.59, 0.53, -0.63, 0.68],
  4, 2, [-0.53, 0.71, -0.1, 0.74, 0.09, 0.62, 0.04, 0.56, -0.13, 0.68, -0.56, 0.65],
  2, 2, [-0.62, 0.07, 0.62, -0.01, 0.62, 0.24, 0.19, 0.37, -0.22, 0.49, -0.58, 0.43],
  2, 4, [-0.39, 0.46, -0.33, 0.55, -0.4, 0.69, -0.32, 0.7, -0.27, 0.53, -0.34, 0.41],
  2, 3, [-0.4, 0.68, -0.42, 0.92, -0.44, 1.15, -0.3, 1.1, -0.31, 0.88, -0.32, 0.65],
  2, 3, [0.16, 0.98, 0.39, 0.91, 0.51, 0.95, 0.48, 1.08, 0.28, 1.12, 0.13, 1.09],
  2, 3, [0.22, 0.62, 0.15, 0.85, 0.13, 1.06, 0.18, 1.04, 0.19, 0.84, 0.26, 0.61],
  3, 2, [0.29, 0.19, 0.59, 0.13, 0.62, 0.47, 0.64, 0.69, 0.48, 0.59, 0.36, 0.45],
  3, 3, [0.54, 0.48, 0.63, 0.53, 0.64, 0.69, 0.53, 0.6],
  3, 2, [-0.27, -0.02, -0.27, 0.38, -0.18, 0.42, -0.17, 0.03],
]);
const b6SagaTurned = b6Traced([
  0, 2, [-0.57, -0.5, -0.61, 0.33, -0.57, 0.47, -0.26, 0.35, -0.31, 0.08, -0.25, -0.1, 0.01, -0.29, 0.03, -0.44, -0.12, -0.62, -0.49, -0.6],
  0, 3, [-0.35, 0.39, -0.13, 0.35, 0.04, 0.43, 0.04, 0.62, -0.17, 0.69, -0.16, 0.64, 0.01, 0.59, -0.01, 0.48, -0.16, 0.4, -0.36, 0.45],
  0, 3, [-0.24, 0, -0.09, 0.15, 0.12, 0.3, 0.29, 0.55, 0.24, 0.6, 0.05, 0.38, -0.18, 0.26, -0.34, 0.12],
  0, 4, [-0.32, 0.08, -0.17, 0.2, -0.06, 0.13, -0.05, 0.05, -0.2, 0.05],
  0, 3, [-0.29, -0.13, -0.23, 0, 0.04, -0.27, 0.04, -0.41, -0.13, -0.34],
  0, 3, [-0.04, 0.19, 0.23, -0.14, 0.26, -0.11, -0.01, 0.21],
  0, 3, [-0.01, -0.42, 0.06, -0.27, 0.21, -0.33, 0.12, -0.14, 0.24, -0.16, 0.46, -0.18, 0.41, -0.3, 0.38, -0.41, 0.26, -0.47, 0.11, -0.43],
  1, 2, [-0.62, 0.07, 0.62, -0.01, 0.62, 0.24, 0.19, 0.37, -0.22, 0.49, -0.58, 0.43],
  1, 4, [-0.39, 0.46, -0.33, 0.55, -0.4, 0.69, -0.32, 0.7, -0.27, 0.53, -0.34, 0.41],
  1, 3, [-0.4, 0.68, -0.42, 0.92, -0.44, 1.15, -0.3, 1.1, -0.31, 0.88, -0.32, 0.65],
  1, 3, [0.16, 0.98, 0.39, 0.91, 0.51, 0.95, 0.48, 1.08, 0.28, 1.12, 0.13, 1.09],
  1, 3, [0.22, 0.62, 0.15, 0.85, 0.13, 1.06, 0.18, 1.04, 0.19, 0.84, 0.26, 0.61],
  4, 2, [0.29, 0.19, 0.59, 0.13, 0.62, 0.47, 0.64, 0.69, 0.48, 0.59, 0.36, 0.45],
  4, 3, [0.54, 0.48, 0.63, 0.53, 0.64, 0.69, 0.53, 0.6],
  4, 2, [-0.27, -0.02, -0.27, 0.38, -0.18, 0.42, -0.17, 0.03],
  3, 2, [-0.13, 0.1, 0.22, 0.09, 0.19, 0.26, 0.06, 0.4, -0.09, 0.5, -0.15, 0.28],
  3, 3, [0.1, 0.97, 0.12, 1.12, 0.17, 1.13, 0.15, 0.98],
  3, 3, [-0.63, 0.08, -0.58, 0.11, -0.59, 0.53, -0.63, 0.68],
  3, 2, [-0.53, 0.71, -0.1, 0.74, 0.09, 0.62, 0.04, 0.56, -0.13, 0.68, -0.56, 0.65],
  2, 2, [-0.13, 0.1, 0.22, 0.09, 0.19, 0.26, 0.06, 0.4, -0.09, 0.5, -0.15, 0.28],
  2, 3, [0.1, 0.97, 0.12, 1.12, 0.17, 1.13, 0.15, 0.98],
  2, 3, [-0.63, 0.08, -0.58, 0.11, -0.59, 0.53, -0.63, 0.68],
  2, 2, [-0.53, 0.71, -0.1, 0.74, 0.09, 0.62, 0.04, 0.56, -0.13, 0.68, -0.56, 0.65],
]);
const b6SagaCut = b6Traced([
  1, 2, [-0.65, 0.54, -0.33, 0.25, 0.26, 0.25, 0.5, 0.68, 0.61, 0.75, 0.61, 1, 0.03, 1.05, -0.61, 1.07],
  1, 3, [-0.64, 0.68, -0.48, 0.69, -0.31, 0.4, -0.06, 0.34, 0.18, 0.4, 0.32, 0.63, 0.38, 0.58, 0.28, 0.28, -0.02, 0.21, -0.36, 0.32, -0.51, 0.65, -0.62, 0.62],
  1, 3, [-0.3, 0.65, -0.07, 0.59, 0.19, 0.48, 0.2, 0.43, -0.07, 0.54, -0.29, 0.59],
  1, 3, [0.15, 0.55, 0.09, 0.99, 0.13, 0.98, 0.19, 0.54],
  1, 4, [0.2, 1.02, 0.36, 1.03, 0.49, 1.05, 0.53, 1, 0.39, 0.97, 0.23, 0.96],
  1, 3, [-0.27, 0.82, 0.03, 0.69, 0.02, 0.64, -0.27, 0.77],
  4, 2, [-0.34, 0.54, -0.21, 0.43, -0.02, 0.37, -0.06, 0.3, -0.27, 0.36, -0.4, 0.48],
  4, 2, [-0.04, 0.31, 0.26, 0.38, 0.51, 0.57, 0.53, 0.53, 0.26, 0.31, -0.06, 0.24],
  4, 2, [-0.25, 0.97, -0.12, 0.69, 0.21, 0.56, 0.54, 0.65, 0.53, 0.59, 0.18, 0.49, -0.17, 0.64, -0.31, 0.93],
  4, 2, [0.05, 0.96, 0.24, 0.91, 0.55, 0.98, 0.55, 0.93, 0.22, 0.85, 0.02, 0.91],
  4, 3, [-0.35, 0.56, -0.22, 0.43, -0.04, 0.36, -0.08, 0.31, -0.26, 0.38, -0.4, 0.51],
  2, 2, [-0.74, 0.34, -0.33, 0.06, 0.03, 0.18, 0.51, 0.52, 0.62, 0.73, 0.63, 1.02, 0.27, 0.87, -0.13, 0.45, -0.51, 0.37, -0.71, 0.5],
  2, 3, [-0.72, 0.46, -0.52, 0.4, -0.27, 0.41, -0.05, 0.54, -0.01, 0.49, -0.22, 0.34, -0.5, 0.33, -0.71, 0.41],
  2, 3, [-0.06, 0.54, 0.03, 0.75, 0.02, 0.99, 0.07, 0.96, 0.08, 0.71, 0, 0.5],
  2, 3, [-0.09, 0.35, 0.09, 0.56, 0.21, 0.79, 0.41, 0.98, 0.47, 0.93, 0.34, 0.69, 0.22, 0.44, -0.02, 0.26],
  2, 4, [0.2, 0.45, 0.33, 0.63, 0.52, 0.92, 0.57, 0.88, 0.39, 0.59, 0.25, 0.4],
  3, 2, [-0.34, 0.54, -0.21, 0.43, -0.02, 0.37, -0.06, 0.3, -0.27, 0.36, -0.4, 0.48],
  3, 2, [-0.04, 0.31, 0.26, 0.38, 0.51, 0.57, 0.53, 0.53, 0.26, 0.31, -0.06, 0.24],
  3, 2, [-0.25, 0.97, -0.12, 0.69, 0.21, 0.56, 0.54, 0.65, 0.53, 0.59, 0.18, 0.49, -0.17, 0.64, -0.31, 0.93],
  3, 2, [0.05, 0.96, 0.24, 0.91, 0.55, 0.98, 0.55, 0.93, 0.22, 0.85, 0.02, 0.91],
  3, 3, [-0.35, 0.56, -0.22, 0.43, -0.04, 0.36, -0.08, 0.31, -0.26, 0.38, -0.4, 0.51],
  0, 2, [-0.39, 0.32, -0.1, 0.19, 0.21, 0.26, 0.44, 0.07, 0.4, 0.03, 0.19, 0.18, -0.1, 0.13, -0.41, 0.28],
  0, 2, [-0.31, -0.28, 0.01, -0.16, 0.14, -0.34, 0.1, -0.38, -0.01, -0.24, -0.29, -0.32],
  0, 3, [0.12, -0.03, 0.32, -0.18, 0.28, -0.22, 0.09, -0.07],
]);
const b6SagaCutTurned = b6Traced([
  1, 2, [-0.74, 0.34, -0.33, 0.06, 0.03, 0.18, 0.51, 0.52, 0.62, 0.73, 0.63, 1.02, 0.27, 0.87, -0.13, 0.45, -0.51, 0.37, -0.71, 0.5],
  1, 3, [-0.72, 0.46, -0.52, 0.4, -0.27, 0.41, -0.05, 0.54, -0.01, 0.49, -0.22, 0.34, -0.5, 0.33, -0.71, 0.41],
  1, 3, [-0.06, 0.54, 0.03, 0.75, 0.02, 0.99, 0.07, 0.96, 0.08, 0.71, 0, 0.5],
  1, 3, [-0.09, 0.35, 0.09, 0.56, 0.21, 0.79, 0.41, 0.98, 0.47, 0.93, 0.34, 0.69, 0.22, 0.44, -0.02, 0.26],
  1, 4, [0.2, 0.45, 0.33, 0.63, 0.52, 0.92, 0.57, 0.88, 0.39, 0.59, 0.25, 0.4],
  4, 2, [-0.64, 0.58, -0.21, 0.32, 0.33, 0.27, 0.64, 0.73, 0.63, 1.02, 0.51, 1.1, -0.2, 0.98, -0.62, 0.93],
  4, 3, [-0.51, 0.67, -0.28, 0.58, -0.02, 0.45, 0.28, 0.46, 0.58, 0.81, 0.62, 0.77, 0.3, 0.34, -0.07, 0.32, -0.34, 0.48, -0.56, 0.6],
  4, 3, [-0.19, 0.62, 0.09, 0.57, 0.3, 0.55, 0.29, 0.5, 0.07, 0.52, -0.21, 0.57],
  4, 3, [0.27, 0.57, 0.22, 0.98, 0.25, 1, 0.31, 0.59],
  4, 4, [0.31, 1.03, 0.48, 1.04, 0.61, 1.05, 0.6, 1, 0.48, 0.99, 0.3, 0.98],
  3, 2, [-0.34, 0.54, -0.21, 0.43, -0.02, 0.37, -0.06, 0.3, -0.27, 0.36, -0.4, 0.48],
  3, 2, [-0.04, 0.31, 0.26, 0.38, 0.51, 0.57, 0.53, 0.53, 0.26, 0.31, -0.06, 0.24],
  3, 2, [-0.25, 0.97, -0.12, 0.69, 0.21, 0.56, 0.54, 0.65, 0.53, 0.59, 0.18, 0.49, -0.17, 0.64, -0.31, 0.93],
  3, 2, [0.05, 0.96, 0.24, 0.91, 0.55, 0.98, 0.55, 0.93, 0.22, 0.85, 0.02, 0.91],
  3, 3, [-0.35, 0.56, -0.22, 0.43, -0.04, 0.36, -0.08, 0.31, -0.26, 0.38, -0.4, 0.51],
  2, 2, [-0.34, 0.54, -0.21, 0.43, -0.02, 0.37, -0.06, 0.3, -0.27, 0.36, -0.4, 0.48],
  2, 2, [-0.04, 0.31, 0.26, 0.38, 0.51, 0.57, 0.53, 0.53, 0.26, 0.31, -0.06, 0.24],
  2, 2, [-0.25, 0.97, -0.12, 0.69, 0.21, 0.56, 0.54, 0.65, 0.53, 0.59, 0.18, 0.49, -0.17, 0.64, -0.31, 0.93],
  2, 2, [0.05, 0.96, 0.24, 0.91, 0.55, 0.98, 0.55, 0.93, 0.22, 0.85, 0.02, 0.91],
  2, 3, [-0.35, 0.56, -0.22, 0.43, -0.04, 0.36, -0.08, 0.31, -0.26, 0.38, -0.4, 0.51],
  0, 2, [-0.39, 0.32, -0.1, 0.19, 0.21, 0.26, 0.44, 0.07, 0.4, 0.03, 0.19, 0.18, -0.1, 0.13, -0.41, 0.28],
  0, 2, [-0.31, -0.28, 0.01, -0.16, 0.14, -0.34, 0.1, -0.38, -0.01, -0.24, -0.29, -0.32],
  0, 3, [0.12, -0.03, 0.32, -0.18, 0.28, -0.22, 0.09, -0.07],
]);
const b6SagaShore = b6Traced([
  0, 1, [-0.72, 0.72, 0.72, 0.72, 0.72, -0.72, -0.72, -0.72],
  2, 1, [-0.8, -0.15, 0.8, -0.15, 0.8, 0.52, 0.3, 0.6, 0, 0.5, -0.35, 0.58, -0.8, 0.5],
  2, 6, [0.79, 0.46, 0.3, 0.55, 0, 0.45, -0.35, 0.53, -0.79, 0.46, -0.81, 0.54, -0.35, 0.6, 0, 0.55, 0.3, 0.61, 0.81, 0.54],
  0, 2, [0.15, 0.11, 0.3, 0.52, 0.62, 0.66, 0.65, -0.66, 0.29, -0.64, 0.22, -0.28],
  0, 0, [-0.4, 0.3, 0.04, 0.46, 0.56, 0.51, 0.49, 0.64, -0.02, 0.58, -0.46, 0.42],
  1, 1, [-0.66, -0.03, 0.65, -0.03, 0.64, 0.41, 0.36, 0.61, 0.18, 0.6, 0.01, 0.7, -0.19, 0.65, -0.41, 0.69, -0.63, 0.57],
  1, 7, [-0.17, 0.14, -0.06, 0.08, -0.01, 0.17, -0.11, 0.26, -0.18, 0.23],
  1, 2, [0.16, 0.24, 0.65, -0.05, 0.64, 0.54, 0.45, 0.6, 0.23, 0.61, 0.1, 0.55],
  1, 6, [-0.65, 0.62, -0.4, 0.69, -0.21, 0.66, 0.02, 0.72, 0.04, 0.68, -0.19, 0.6, -0.37, 0.62, -0.63, 0.56],
  1, 5, [0.04, 0.6, 0.18, 0.58, 0.19, 0.76, 0.24, 0.88, 0.17, 0.96, 0.11, 0.86],
  1, 5, [0.3, 0.75, 0.37, 0.74, 0.42, 0.94, 0.37, 1.01, 0.33, 0.89],
  1, 3, [0.15, 0.55, 0.34, 0.57, 0.5, 0.52, 0.64, 0.41, 0.64, 0.76, 0.54, 0.8, 0.37, 0.73, 0.2, 0.66],
  1, 3, [0.41, 0.8, 0.47, 0.82, 0.44, 0.99],
  1, 4, [0.18, 0.66, 0.35, 0.75, 0.53, 0.79, 0.64, 0.78, 0.65, 0.71, 0.55, 0.73, 0.38, 0.69, 0.2, 0.63],
  4, 2, [-0.66, -0.04, 0.65, -0.02, 0.62, 0.78, 0.18, 0.73, -0.28, 0.65, -0.67, 0.69],
  4, 3, [-0.67, 0.56, -0.51, 0.62, -0.28, 0.65, -0.12, 0.64, 0.07, 0.67, 0.22, 0.58, 0.42, 0.61, 0.61, 0.46, 0.62, 0.78, 0.45, 0.85, 0.29, 0.75, 0.06, 0.84, -0.14, 0.81, -0.21, 0.98, -0.27, 0.86, -0.53, 0.88, -0.65, 0.81],
  4, 3, [-0.62, 0.05, -0.54, 0.3, -0.49, 0.54, -0.41, 0.58, -0.46, 0.33, -0.53, 0.09],
  4, 4, [-0.66, 0.7, -0.49, 0.77, -0.26, 0.79, -0.03, 0.81, 0.15, 0.8, 0.56, 0.81, 0.52, 0.75, 0.1, 0.72, -0.11, 0.69, -0.33, 0.69, -0.55, 0.68, -0.67, 0.63],
  4, 5, [0.03, 0.84, 0.17, 0.89, 0.08, 1.01, 0.02, 1],
  4, 5, [0.27, 0.33, 0.24, 0.54, 0.3, 0.57, 0.33, 0.36],
  3, 1, [0.66, -0.03, -0.65, -0.03, -0.64, 0.41, -0.36, 0.61, -0.18, 0.6, -0.01, 0.7, 0.19, 0.65, 0.41, 0.69, 0.63, 0.57],
  3, 7, [0.17, 0.14, 0.06, 0.08, 0.01, 0.17, 0.11, 0.26, 0.18, 0.23],
  3, 2, [-0.16, 0.24, -0.65, -0.05, -0.64, 0.54, -0.45, 0.6, -0.23, 0.61, -0.1, 0.55],
  3, 6, [0.65, 0.62, 0.4, 0.69, 0.21, 0.66, -0.02, 0.72, -0.04, 0.68, 0.19, 0.6, 0.37, 0.62, 0.63, 0.56],
  3, 5, [-0.04, 0.6, -0.18, 0.58, -0.19, 0.76, -0.24, 0.88, -0.17, 0.96, -0.11, 0.86],
  3, 5, [-0.3, 0.75, -0.37, 0.74, -0.42, 0.94, -0.37, 1.01, -0.33, 0.89],
  3, 3, [-0.15, 0.55, -0.34, 0.57, -0.5, 0.52, -0.64, 0.41, -0.64, 0.76, -0.54, 0.8, -0.37, 0.73, -0.2, 0.66],
  3, 3, [-0.41, 0.8, -0.47, 0.82, -0.44, 0.99],
  3, 4, [-0.18, 0.66, -0.35, 0.75, -0.53, 0.79, -0.64, 0.78, -0.65, 0.71, -0.55, 0.73, -0.38, 0.69, -0.2, 0.63],
]);

// Two of them are cut like a stone: a plane across every corner and a narrower one along every edge of the top.
const b6Saga = (draw, stone) => (x, y, z) => {
  const ax = abs(x), ay = abs(y);
  begin();
  add(cap(x, y, z, 0.7, 0.09, 0.02, 1.12), 0);
  if (stone) {
    carve(1.155 + 0.02 * sign(x) - (ax + ay) * 0.451 - z * 0.771, 0.02, 6);
    carve(1.115 + 0.02 * sign(x * y) - max(ax, ay) * 0.796 - z * 0.605, 0.02, 1);
  }
  if (dist() < 0.05 && material() === 0) { b6Key(x, y, z, 0.7, 1.12); draw(x, y, z, 0.07); }
  return dist();
};

model('1d293e2c', 'Jelly Key', 'Jelly Saga series (2016/12/11)', 'body cloud blush ink dark rust sky smoke', { cloud: 'body', blush: 'ink', dark: 'ink', rust: 'ink', sky: 'cloud', smoke: 'cloud' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.7, 0.09, 0.02, 1.12), 0);
  if (dist() > 0.05) return dist();
  const n1 = noise(x * 2.2, y * 2.2, z * 2.2, 5), n2 = noise(x * 6, y * 6, z * 6, 9), n3 = noise(x * 15, y * 15, z * 5, 3);
  // u runs round the key from the back left corner by the front to the back right one.
  const front = -y > abs(x), left = -x > abs(y), u = front ? x : left ? -2 - y : 2 + y;
  const line0 = 0.46 + 0.07 * sin(u * 3.4 + 1) + 0.3 * (n2 - 0.5), d = z - line0;
  if (d < 0) {
    // Under the line only drips.
    const drip = 0.05 + 0.3 * max(0, n3 - 0.4) + 0.14 * n2;
    if (u > -0.45 && u < 2.6 && d > -drip) paint(-1, u < 0.1 && n3 > 0.35 ? 5 : d > -0.05 ? 4 : 3);
    else if (u <= -0.45 && d > -0.08 && n3 > 0.35) paint(-1, 6);
    return dist();
  }
  paint(-1, 1);
  const warm = smooth(-0.75, 0.1, x + 0.35 * (n1 - 0.5) * 3 - 0.25 * y);
  if (u > -0.1 && d < 0.06 + 0.22 * n2) paint(-1, d < 0.05 && n2 > 0.4 ? 4 : 3);
  else if (u > -0.45 && u <= -0.1 && d < 0.1) paint(-1, n3 > 0.5 ? 4 : 5);
  else if (u <= -0.45 && d < 0.05 + 0.16 * n2 && n3 > 0.25) paint(-1, 6);
  else if (z < 1.05) { if (warm > 0.5) paint(-1, 2); }
  else {
    const s = sin(9 * n1 + 5 * hypot(x + 0.2, y - 0.5));
    if (x - y > 0.3 + 1.6 * (n1 - 0.5) + 0.12 * s) paint(-1, s > 0.8 ? 7 : 2);
    else if (s > 0.55) paint(-1, 7);
  }
  return dist();
}, { name: 'Jelly Saga series', step: 0.8, shapes: {
  koi: { map: b6Saga(b6SagaKoi), of: (name, at) => at === 1 || at === 6 },
  splash: { map: b6Saga(b6SagaSplash), of: (name, at) => at === 2 || at === 7 },
  cut: { map: b6Saga(b6SagaCut, true), of: (name, at) => at === 3 },
  curl: { map: b6Saga(b6SagaCurl), of: (name, at) => at === 4 },
  shore: { map: b6Saga(b6SagaShore), of: (name, at) => at === 5 },
  cutturned: { map: b6Saga(b6SagaCutTurned, true), of: (name, at) => at === 8 },
  turned: { map: b6Saga(b6SagaTurned), of: (name, at) => at === 9 },
} });

// --- Jelly Key: Mono Kaleidoscope gaming kit ----------------------------------------------------------------------------------
// A matte key cut like a grip: slanting bars across the top that notch its edge, and two grooves round the shoulders.

model('e231682e', 'Jelly Key', 'Mono Kaleidoscope gaming kit (2019/11/17)', 'body groove', { groove: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.68, 0.05, 0, 1.12), 0);
  if (dist() > 0.12) return dist() - 0.03;
  if (z > 0.95) {
    // p runs across the diagonal of the top, q along it.
    const p = (x + y) * 0.707, q = (y - x) * 0.707, a = (p + 0.31 * q) * 0.955;
    carve(max(min(abs(every(q + 0.04, 4, 0.5)), abs(every(a, 4, 0.56))) - 0.042, 1.035 - z), 0.02, 1);
  } else if (z > 0.55) {
    const e = abs(every(z - 0.78, 2, 0.21));
    if (e < 0.05) { swell(-0.05 * smooth(0.05, 0.02, e)); if (e < 0.042) paint(-1, 1); }
  }
  return dist();
}, { name: 'Mono Kaleidoscope gaming kit', step: 0.5 });

// --- Jelly Key: Puptopia ----------------------------------------------------------------------------------------------------------------
// A round-headed puppy looking out of a box, one paw over the edge. The box is folded card, stitched at the corners, or a crate
// of thin boards. On its head lies a leaf, once a bow, and the golden one goes bare.

const PUPTOPIA_LEAF = [-0.42, -0.02, -0.26, 0.12, -0.1, 0.16, 0.02, 0.24, 0.16, 0.18, 0.3, 0.06, 0.34, -0.06, 0.2, -0.1, 0.12, -0.2, 0, -0.14, -0.14, -0.2, -0.24, -0.1];
const puptopia = (x, y, z, { crate, bare, bow, big, plain, side = -1 }) => {
  begin();
  const ax = abs(x), ay = abs(y), wide = max(ax, ay);
  // The box is hollow, with a scoop cut in the front edge for the chin.
  const flare = 0.95 + 0.04 * z;
  let d = smax(rect(x, y, flare, flare, 0.09), max(z - 0.8, -z), 0.03);
  d = smax(d, -max(rect(x, y, flare - 0.1, flare - 0.1, 0.05), 0.2 - z), 0.02);
  d = smax(d, -max(hypot(x, (z - 0.84) * 1.1) - 0.2, y), 0.03);
  add(d, 1);
  if (dist() < 0.05) {
    if (crate) {
      const k = z / 0.2, f = k - floor(k);
      if (f < 0.42 && z < 0.78) paint(-1, 10);
    } else if (y < -0.8 && !bare) { if (abs(ax - 0.74) < 0.024 && z > 0.08 && z < 0.74 && (z * 7.5) % 1 < 0.6) paint(-1, 9); }
    if (!crate && ax > 0.88 && abs(line(y, z, -0.5, 0.78, 0.05, 0.42, 0)) < 0.02) swell(-0.03);
    if (wide < 0.87) paint(-1, 10);
  }
  // The badge.
  if (y < -0.7 && z < 0.6 && !plain) {
    const p = x - side * 0.4, q = z - 0.3;
    add(smax(rect(p, q, 0.22, 0.135, 0.09), abs(y + 0.98) - 0.055, 0.03), 7);
    if (material() === 7) {
      const j = min(line(p, q, -0.02, 0.06, -0.02, -0.05, 0.022), line(p, q, -0.02, -0.055, -0.09, -0.04, 0.022));
      const k = min(line(p, q, 0.05, 0.065, 0.05, -0.065, 0.02), line(p, q, 0.06, 0, 0.13, 0.06, 0.02), line(p, q, 0.06, 0, 0.13, -0.06, 0.02));
      if (min(j, k) < 0) paint(-1, 8);
    }
  }
  if (z < 0.3) return dist();
  // A paw hooked over the right front corner.
  add(egg(x - 0.76, y + 0.8, z - 0.92, 0.2, 0.2, 0.2), 6);
  if (dist() < 0.3) for (const t of [-0.12, 0, 0.12]) melt(egg(x - 0.76 - t, y + 0.93, z - 0.9 - 0.04 * cos(t * 9), 0.08, 0.1, 0.13), 0.02, 6);
  // Chest and head.
  const far = hypot(x, y + 0.1, z - 1.25) - 1.12;
  if (far > 0.15) { add(far, 0); return dist(); }
  const Z = z - 1.22, f = -(y + 0.02) * 0.82 + Z * 0.57, w = Z * 0.82 + (y + 0.02) * 0.57;
  add(egg(x, y + 0.2, z - 0.66, 0.5, 0.56, 0.36), 0);
  melt(egg(x, y + 0.06, z - 1.24, 0.85, 0.82, 0.66), 0.1, 0);
  // Full cheeks, low down.
  melt(egg(x, y + 0.3, z - 1.02, 0.84, 0.58, 0.42), 0.2, 0);
  // Ears stand wide apart, hollow in front.
  {
    // q runs up the ear, t out of its hollow side.
    const q = (y - 0.12) * 0.62 + (z - 1.66) * 0.785, t = (z - 1.66) * 0.62 - (y - 0.12) * 0.785, p = ax - 0.56 - 0.16 * q;
    if (z > 1.3) {
      const e = smax(smax((abs(p) - 0.34 * (1 - q / 0.56)) * 0.84, -q - 0.2, 0.05), q - 0.4, 0.1);
      melt(smax(e, abs(t) - 0.12, 0.14), 0.07, 0);
      if (e < -0.06 && t > 0.02 && q > -0.12 && dist() < 0.06) { paint(-1, 2); swell(-min(0.05, -0.6 * (e + 0.06))); }
    }
  }
  if (f > 0.3) {
    // Muzzle, nose, eyes and a smile.
    melt(egg(x, w + 0.06, f - 0.7, 0.2, 0.15, 0.14), 0.12, 0);
    add(egg(x, w - 0.02, f - 0.84, 0.085, 0.06, 0.05), 4);
    const u = ax - 0.31, t = w - 0.11, b = dist();
    if (big) { add(egg(u, t, b, 0.115, 0.115, 0.05), 3); if (hypot(u + 0.03, t - 0.04) < 0.03) paint(-1, 8); }
    else add(egg(u, t, b, 0.056, 0.095, 0.04), 3);
    if (dist() < 0.04 && min(line(x, w, 0, -0.03, 0, -0.1, 0.02), abs(hypot(ax - 0.075, w + 0.1) - 0.075) - 0.022, w > -0.1 ? 1 : 9) < 0 && w > -0.2 && (w < -0.09 || ax < 0.022)) paint(-1, 9);
  }
  if (z < 1.6 || bare) return dist();
  if (bow) {
    // The bow sits by the left ear, as she sees it.
    const p = (x - 0.3) * 0.98 - (z - 1.92) * 0.18, q = (z - 1.92) * 0.98 + (x - 0.3) * 0.18, r = y + 0.18;
    add(smax(egg(abs(p) - 0.22, q, r, 0.23, 0.19, 0.12), -max(abs(p) - 0.06, 0) + 0.0, 0.02), 5);
    add(poly(abs(p), q, [0, 0.05, 0.36, 0.19, 0.42, 0.02, 0.36, -0.19, 0, -0.05]) < 0 ? abs(r) - 0.1 : 9, 5);
    add(egg(p, q, r + 0.04, 0.08, 0.1, 0.12), 5);
  } else {
    // The leaf lies over the brow, veins and all.
    const p = x + 0.05, q = (y + 0.06) * 0.9 + (z - 1.86) * 0.44, h = (z - 1.86) * 0.9 - (y + 0.06) * 0.44 + 0.2 * p * p + 0.25 * q * q;
    const l = max(abs(p) - 0.6, abs(q) - 0.4, abs(h) - 0.25) > 0 ? 9 : poly(p, q, PUPTOPIA_LEAF);
    if (l < 0.3) {
      add(smax(l, abs(h - 0.02) - 0.05, 0.05) * 0.8, 5);
      if (material() === 5 && min(abs(q - 0.12 * p), abs(abs(q - 0.12 * p) - 0.7 * (p + 0.02 - 0.24 * round((p + 0.02) / 0.24))) * 0.8) < 0.015) swell(-0.025);
    }
    add(limb(x, y, z, -0.4, -0.02, 1.86, -0.56, -0.08, 1.92, 0.035, 0.045), 5);
  }
  return dist();
};

// Coats painted on five of the puppies: a pink patch on one eye; an apricot head with rosy cheeks; a grey ear and a grey eye;
// and a fox with a white blaze that widens over the muzzle and the chest.
const a5Pup = (coat, how) => (x, y, z) => {
  const d = puptopia(x, y, z, how), m = material();
  if (d > 0.08 || z < 0.7 || (m !== 0 && m !== 2)) return d;
  const w = (z - 1.22) * 0.82 + (y + 0.02) * 0.57, f = (z - 1.22) * 0.57 - (y + 0.02) * 0.82, ax = abs(x), q = 0.16 * (noise(x * 9, y * 9, z * 9, 3) - 0.5);
  if (coat === 'pink') { if (f > 0 && m === 0) paint(disc(x + 0.36, w - 0.18, 0.3, 0.32) + q, 11); }
  else if (coat === 'apricot') { if (m === 0) { paint(0.02 - w + 0.1 * smooth(0.3, 0, ax) - 0.3 * smooth(0.5, 0.8, ax) + 1.6 * q, 11); if (f > 0) paint(disc(ax - 0.52, w + 0.14, 0.17, 0.12) + q, 12); } }
  else if (coat === 'grey') {
    if (x > 0.2 && z > 1.7 - 0.2 * (x - 0.5)) paint(-1, m === 2 ? 12 : 11);
    else if (m === 0) paint(min(f > 0 ? disc(x + 0.4, w - 0.1, 0.23, 0.25) : 9, disc(y - 0.2, z - 1.1, 0.34, 0.3) + (x > 0.5 ? 0 : 9)), 11);
  } else if (coat === 'fox' && m === 0) paint(f > 0.1 ? 0.11 + 0.62 * smooth(0.12, -0.42, w) - ax : 0.95 - z, 11);
  return d;
};

model('804f429f', 'Jelly Key', 'Puptopia Artisan Keycap Series – First of many (2017/11/12)', 'body box inner eye nose leaf paw badge word seam gap spot cheek', { spot: 'body', cheek: 'body', inner: 'body', paw: 'body', word: 'badge', gap: 'box' }, (x, y, z) => puptopia(x, y, z, {}), { name: 'Puptopia Artisan Keycap Series: First of many', step: 0.6, defaults: { eye: '#1a171a', nose: '#1a171a', seam: '#2a2226', leaf: '#b4d43c' }, shapes: {
  pink: { map: a5Pup('pink', { plain: true }), of: (name, at) => at === 5 },
  apricot: { map: a5Pup('apricot', { crate: true }), of: (name, at) => at === 6 },
  grey: { map: a5Pup('grey', {}), of: (name, at) => at === 8 },
  fox: { map: a5Pup('fox', {}), of: (name, at) => at === 9 },
  gold: { map: (x, y, z) => puptopia(x, y, z, { bare: true }), of: (name) => name === 'Year of the Dog' },
  crate: { map: (x, y, z) => puptopia(x, y, z, { crate: true }), of: (name) => /^Puptopia [23] /.test(name) },
  bow: { map: (x, y, z) => puptopia(x, y, z, { bow: true, big: true }), of: (name) => name === "Valentine's Adora-box 1" },
  right: { map: (x, y, z) => puptopia(x, y, z, { side: 1 }), of: (name) => name === 'Puptopia 7 (never sale before)' },
} });

// --- Jelly Key: Special holiday keycaps for Christmas ------------------------------------------------------------------------------
// Two kinds. The fir: snow and a twisted sugar rope wind down it from a glass ball, with presents piled at the corners and a
// log cabin at the foot. The television: a fat screen with a greeting in gold wire, let into a clear hood.

// x, y, z, radius, material
const HOLIDAY_BALLS = [[0.34, -0.5, 1.12, 0.125, 10], [-0.42, -0.62, 0.92, 0.125, 11], [-0.62, -0.1, 1.14, 0.12, 12], [-0.86, -0.36, 0.5, 0.115, 11]];
const holidayGift = (x, y, z, a, h, m) => {
  const d = box(x, y, z - h / 2, a, a, h / 2, 0.05);
  add(d, m);
  add(max(min(abs(x), abs(y)) - 0.045, box(x, y, z - h / 2, a + 0.02, a + 0.02, h / 2 + 0.02, 0.05)), 8);
};

const holidayFir = (x, y, z) => {
  begin();
  const k = smooth(1.0, 0.1, z), ax = abs(x), ay = abs(y), r = lerp(hypot(x, y), (ax ** 5 + ay ** 5) ** 0.2, k), a = atan2(y, x);
  const R = 0.98 - 0.43 * z;
  if (z < 1.7 && r - R < 0.3) {
    // One turn of the spiral: needles, a bank of snow, the rope.
    const t = (z + 0.1 + 0.5 * (a / (2 * PI) + 0.5)) / 0.5, f = t - floor(t), s = f * 0.5;
    let h = -0.05, m = 0;
    const n1 = noise(x * 6, y * 6, z * 6, 5), n2 = noise(x * 13, y * 13, z * 13, 8);
    if (f < 0.28) h = 0.03 + 0.09 * sqrt(max(0, 1 - ((f - 0.14) / 0.15) ** 2)), m = 2;
    else if (f < 0.6 + 0.2 * (n1 - 0.5)) h = 0.04 + 0.06 * sqrt(max(0, 1 - ((f - 0.48) / 0.2) ** 2)) + 0.12 * (n1 - 0.5) + 0.06 * (n2 - 0.5), m = 1;
    else h = 0.03 * sin(a * 40 + 3 * sin(z * 9)) - 0.03;
    if (m === 2) { const p = a * 1.75 + s * 4, q = p - floor(p); if (q < 0.34) m = 3; else if (q > 0.5 && q < 0.8) m = 4; }
    if (z < 0.16 + 0.1 * n1) { h = 0.05 + 0.1 * n1; m = 1; }
    add((r - R - h) * 0.72, m);
  } else add(max(r - R - 0.1, z - 1.7), 0);
  // A collar of needles under the ball.
  if (z > 1.4) add(smax(r - 0.42 + 0.55 * (z - 1.5) - 0.045 * sin(a * 11), max(z - 1.76, 1.5 - z), 0.04) * 0.8, 0);
  add(ball(x, y, z - 1.88, 0.215), 5);
  for (const [p, q, h, b, m] of HOLIDAY_BALLS) add(ball(x - p, y - q, z - h, b), m);
  // Presents: two on the near left corner, a round and a square one at the right, one behind.
  if (y < -0.3 && z < 1) {
    if (x < 0) { holidayGift(x + 0.81, y + 0.81, z, 0.235, 0.36, 6); holidayGift(x + 0.8, y + 0.8, z - 0.36, 0.155, 0.24, 7); add(min(ball(x + 0.72, y + 0.88, z - 0.64, 0.06), ball(x + 0.86, y + 0.76, z - 0.64, 0.06)), 8); }
    else { holidayGift(x - 0.83, y + 0.83, z, 0.2, 0.46, 9); holidayGift(x - 0.82, y + 0.6, z - 0.46, 0.14, 0.2, 6); add(ball(x - 0.83, y + 0.86, z - 0.51, 0.07), 8); }
  } else if (x < -0.4 && y > 0.4 && z < 1) holidayGift(x + 0.83, y - 0.82, z, 0.2, 0.46, 7);
  // The cabin.
  if (y < -0.3 && ax < 0.75 && z < 1.05) {
    const p = x - 0.16, q = y + 0.82, roof = z - 0.72 + 0.95 * abs(p);
    add(max(rect(p, q, 0.27, 0.22), roof * 0.72, -z), 14);
    if (material() === 14 && dist() < 0.03) { if (rect(p, z - 0.2, 0.075, 0.13) < 0) { swell(-0.05); paint(-1, 15); } else if (abs(z * 9 - round(z * 9)) < 0.16) swell(-0.025); }
    add(max(abs(roof * 0.72 - 0.05) - 0.055, abs(q) - 0.3, abs(p) - 0.43), p < 0 ? 13 : 14);
    add(box(p - 0.2, q - 0.02, z - 0.8, 0.07, 0.08, 0.14, 0.02), 14);
    // Logs along the foot.
    add(egg(every(x - 0.16, 7, 0.13), y + 1.06, z - 0.06, 0.07, 0.07, 0.06), 14);
  }
  return max(dist(), -z);
};

/** Letters of gold wire: pen strokes with x, y pairs, in a box one wide and up to two high. */
const HOLIDAY_WIRE = {
  M: [[0, 0, 0.12, 1.7, 0.5, 0.5, 0.88, 1.7, 1, 0]], C: [[0.95, 1.4, 0.6, 1.7, 0.15, 1.3, 0.05, 0.5, 0.4, 0, 1, 0.25]],
  e: [[0, 0.5, 0.85, 0.6, 0.6, 1, 0.15, 0.85, 0.05, 0.3, 0.45, 0, 1, 0.2]], r: [[0.15, 0, 0.2, 0.95, 0.3, 0.6, 0.85, 0.95]], y: [[0.05, 1, 0.2, 0.3, 0.75, 0.4, 0.9, 1, 0.7, -0.6, 0.2, -0.7]],
  h: [[0.1, 0, 0.15, 1.7], [0.12, 0.6, 0.6, 1, 0.8, 0.6, 0.8, 0]], i: [[0.4, 0, 0.45, 0.95], [0.46, 1.45, 0.47, 1.5]], s: [[0.85, 0.9, 0.3, 0.9, 0.75, 0.35, 0.5, 0, 0.05, 0.12]],
  t: [[0.4, 1.6, 0.4, 0.15, 0.8, 0.05], [0.05, 1.05, 0.85, 1.1]], m: [[0.05, 0, 0.1, 0.95, 0.4, 0.85, 0.45, 0.1, 0.55, 0.9, 0.85, 0.85, 0.95, 0]], a: [[0.85, 0.9, 0.2, 0.85, 0.1, 0.15, 0.6, 0.1, 0.85, 0.9, 0.95, 0]],
  l: [[0.1, 0.3, 0.7, 1.4, 0.45, 1.8, 0.25, 0.4, 0.55, 0, 0.95, 0.25]], o: [[0.5, 1, 0.1, 0.6, 0.35, 0.02, 0.8, 0.3, 0.75, 0.85, 0.5, 1]],
};
// word, left end, foot, letter width, height of a small letter, spacing
const HOLIDAY_MERRY = [['Merry', -0.42, 0.14, 0.145, 0.16, 0.18], ['Christmas', -0.64, -0.3, 0.115, 0.17, 0.145]], HOLIDAY_HELLO = [['hello', -0.52, -0.22, 0.2, 0.25, 0.215]];
const holidayWire = (s, t, rows) => {
  let d = 9;
  for (const [word, a, b, w, h, step] of rows) {
    const q = (t - b - 0.12 * s) / h;
    if (q < -1.2 || q > 2.2) continue;
    const i = floor((s - a) / step);
    for (let j = max(0, i - 1); j <= min(word.length - 1, i + 1); j++) {
      const p = (s - a - j * step);
      for (const v of HOLIDAY_WIRE[word[j]]) for (let c = 2; c < v.length; c += 2) d = min(d, line(p, q * h, v[c - 2] * w, v[c - 1] * h, v[c] * w, v[c + 1] * h, rows.length > 1 ? 0.02 : 0.034));
    }
  }
  return d;
};
const HOLIDAY_FLAKES = [-0.38, 0.36, 0.1, 0.42, 0.38, 0.12, -0.6, -0.02, 0.09, 0.02, 0.06, 0.07, 0.6, 0.02, 0.09, -0.22, -0.4, 0.09, 0.56, 0.24, 0.06];

const holidayTelly = (x, y, z, rows, hat) => {
  // f comes out of the screen, w runs up it.
  const ax = abs(x), f = -0.92 * (y + 1.02) + 0.392 * (z - 0.3), w = 0.392 * (y + 1.02) + 0.92 * (z - 0.3);
  begin();
  const side = ax - 1.0 + 0.14 * max(0, z - 0.36), roof = z - 1.6 + 0.4 * (y - 0.02) ** 2 + 0.2 * x * x;
  add(smax(smax(smax(side, y - 1.0 + 0.2 * z, 0.6), f, 0.24), smax(roof * 0.85, -z, 0.02), 0.44), 0);
  if (dist() > 0.3) return dist() - 0.1;
  const back = y + 0.12 + 0.24 * smooth(0.55, 0.95, ax) - 0.3 * clamp(z - 1.2, -0.7, 0.4), low = z - 0.36;
  if (low > 0 && back > 0) {
    // Behind the frame the hood is clear, with frosted roundels at the sides and leaves and berries hanging in it.
    paint(-1, 16);
    const c = hypot(y - 0.28, z - 0.82);
    if (ax > 0.6 && c < 0.31) { paint(-1, 17); if (c > 0.26 || abs(sin(3 * atan2(z - 0.82, y - 0.28))) * c < 0.04) { paint(-1, 1); swell(0.012); } }
    else { const p = noise(x * 3.4, y * 3.4, z * 3.4, 8); if (p > 0.66) paint(-1, 4); else if (p < 0.3) paint(-1, 3); else if (p > 0.47 && p < 0.52) paint(-1, 1); }
  } else if (low < 0 && low > -0.28) {
    // Trim round the foot: green with yellow windows.
    const u = ax > 0.86 ? y : x;
    if (ax > 0.86 || abs(x) < 0.56) {
      const c = every(u, 5, 0.22);
      paint(-1, 4);
      if (low > -0.13 && abs(c) < 0.05) paint(-1, 7); else if (abs(low + 0.14) < 0.015 || (low < -0.14 && abs(every(u, 4, 0.28)) < 0.014)) paint(-1, 1);
    } else if (rect(ax - 0.74, z - 0.22, 0.09, 0.09, 0.03) < 0) { paint(-1, 7); swell(0.02); }
  }
  if (low > 0 && abs(back) < 0.03) { swell(0.02); paint(-1, 1); }
  if (y < 0.4) {
    const s = rect(x, w - 0.7, 0.78, 0.54, 0.3);
    if (s < 0.1) {
      add(smax(abs(s) - 0.05, f - 0.05, 0.05), 0);
      add(max(s - 0.02, f - 0.02), 18);
      add(smax(egg(x, w - 0.7, f + 0.16, 1.06, 0.78, 0.28), s + 0.03, 0.03), 19);
      if (dist() < 0.04 && material() === 19) {
        const t = w - 0.7, d = holidayWire(x, t, rows);
        if (d < 0) { paint(-1, 8); swell(0.02); }
        else if (hat && poly(x, t, [-0.42, 0.16, -0.12, 0.28, -0.3, 0.42, -0.47, 0.32]) < 0) paint(-1, t < 0.2 + 0.4 * (x + 0.42) ? 1 : 3);
        else for (let i = 0; i < HOLIDAY_FLAKES.length; i += 3) {
          const p = x - HOLIDAY_FLAKES[i], q = t - HOLIDAY_FLAKES[i + 1], c = HOLIDAY_FLAKES[i + 2];
          if (hypot(p, q) < c * (0.8 + 0.25 * cos(6 * atan2(q, p)))) paint(-1, 1);
        }
      }
    }
  }
  return dist();
};

model('ebb01460', 'Jelly Key', 'Special holiday keycaps for Christmas (2021/12/15)', 'body snow rope stripe leaf orb gift parcel ribbon present ball bauble bulb roof log door hood frost bezel screen', {}, holidayFir, { name: 'Special holiday keycaps for Christmas', step: 0.55, defaults: { snow: '#f6f5f2', stripe: '#d02430', leaf: '#1f8a44', ribbon: '#b88a34', log: '#a4582a', door: '#4a2412', roof: '#1a9cb0', gift: '#dc2832', parcel: '#f0b41c', present: '#18acc4', orb: '#a8dcf8', rope: '#f6f5f2', ball: '#c8c8ce', bauble: '#c8c8ce', bulb: '#c8c8ce', screen: '#1a1a1e', bezel: '#1a1a1e', hood: '#d8dad8', frost: '#ec98a4' }, shapes: {
  merry: { map: (x, y, z) => holidayTelly(x, y, z, HOLIDAY_MERRY), of: (name) => name === 'Red Palette from Santa' || name === 'Merry Green Christmas' },
  hello: { map: (x, y, z) => holidayTelly(x, y, z, HOLIDAY_HELLO, true), of: (name) => name === "Season's Greetings" },
} });

// --- Jelly Key: The year of the cat (rabbit) ---------------------------------------------------------------
// Four lucky cats. The first waves: a big head tipped to one side under a silk cap, one eye wide open and one shut, a paw up
// beside its cheek, two feet with their pads out, a flower and a purse in its lap.

const YEARCAT_PATCH = [0.0, 0.9, 0.12, 0.42, 0.1, 0.22, 0.24, 0.0, 0.7, -0.02, 0.82, -0.16, 1.3, -0.2, 1.3, 0.9];

const yearcatFract = (t) => t - floor(t);

/** A paw seen from below: one large pad and four toes. */
const yearcatPaw = (u, w, n, r, m) => {
  add(egg(u, w, n, r, r * 1.02, r * 0.8), m);
  if (n < 0 || dist() > 0.1) return;
  add(egg(u, w + r * 0.26, n - r * 0.66, r * 0.46, r * 0.36, r * 0.26), 7);
  add(egg(abs(u) - r * 0.22, w - r * 0.5, n - r * 0.58, r * 0.17, r * 0.23, r * 0.22), 7);
  add(egg(abs(u) - r * 0.62, w - r * 0.2, n - r * 0.5, r * 0.17, r * 0.23, r * 0.22), 7);
};

/** A blossom of k round petals, seen from the front. */
const yearcatBloom = (p, q, r, k) => hypot(p, q) - r * (0.78 + 0.22 * cos(k * atan2(p, q)));

const YEARCAT_TAIL = [0.6, 0.94, 0.18, 0.12, 0.98, 0.62, 0.3, 0.12, 1.08, 0.1, 0.32, 0.115, 1.0, -0.36, 0.2, 0.11];

const yearcatWealth = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The robe, sitting down, and the tail lying round its right side.
  add(cap(x, y, z, 0.8, 0.4, 0, 0.8), 10);
  if (dist() > 1.1) return dist() - 0.95;
  add(tube(x, y, z, YEARCAT_TAIL), 0);
  // The head, tipped to the right: p runs across the face, q up it.
  const hx = x - 0.06, hv = v - 0.36, p = hx * 0.984 - hv * 0.18, q = hx * 0.18 + hv * 0.984, ap = abs(p);
  pointEar(-x, y, z, 0.5, 0.52, 1.1, 0.33, 0.5, 0.12, 2, 3);
  pointEar(x, y, z, 0.84, 0.3, 0.98, 0.36, 0.52, 0.4, 0, 3);
  const g = smin(egg(p, q, n - 0.08, 0.92, 0.7, 0.58), egg(p, q + 0.16, n - 0.1, 0.98, 0.5, 0.56), 0.1);
  add(g, 0);
  if (g < 0.06 && material() === 0 && n > -0.5) {
    paint(poly(p, q, YEARCAT_PATCH), 1);
    if (n > 0) {
      // Marks: dots on the brow, blots on the cheeks, the shut eye.
      paint(min(disc(p + 0.1, q - 0.44, 0.085), disc(p - 0.16, q - 0.36, 0.1, 0.07)), 21);
      paint(min(line(p, q, 0.42, -0.34, 0.54, -0.44, 0.085), line(p, q, 0.62, -0.22, 0.76, -0.3, 0.075), disc(p + 0.86, q + 0.02, 0.07)), 6);
      paint(disc(p + 0.62, q + 0.1, 0.17, 0.13), 7);
      paint(min(line(p, q, -0.56, 0.22, -0.4, 0.14, 0.035), line(p, q, -0.4, 0.14, -0.28, 0.02, 0.035)), 14);
      paint(line(p, q, -0.6, 0.34, -0.42, 0.32, 0.04), 9);
      paint(min(line(abs(p), q, 0.0, -0.2, 0.09, -0.25, 0.02), line(abs(p), q, 0.09, -0.25, 0.16, -0.2, 0.02)), 14);
    }
  }
  if (n > 0) {
    add(egg(p, q + 0.1, n - 0.66, 0.085, 0.065, 0.06), 6);
    // The open eye, with a bright crescent low on it.
    const e = p - 0.47, f = q - 0.07, d = disc(e, f, 0.29, 0.27);
    if (d < 0.15) {
      raise(d, 0.05, 14, 0.04);
      if (material() === 14 && d < -0.03 && dist() < 0.05) { paint(-1, 5); paint(disc(e - 0.02, f - 0.01, 0.225, 0.22), 4); paint(min(disc(e - 0.13, f + 0.14, 0.08, 0.06), disc(e + 0.08, f - 0.13, 0.055)), 5); }
    }
  }
  // The cap: six silk panels, a rolled brim and a button.
  if (v > 0.5) {
    const a = p - 0.16, b = q - 0.6, c = n - 0.12, r = hypot(a, c);
    add(smax(egg(a, b, c, 0.4, 0.44, 0.4), -b, 0.03) + 0.022 * abs(cos(3 * atan2(a, c))) ** 8 * smooth(0, 0.2, r), 8);
    add(smax(r - 0.45, abs(b + 0.02) - 0.085, 0.08), 9);
    add(ball(a, b - 0.44, c, 0.075), 15);
  }
  if (v < 0.5 && n > -0.3) {
    // The waving arm, two feet, and the paw that holds the flower.
    add(limb(x, v, n, -0.82, -0.5, 0.2, -0.86, -0.06, 0.44, 0.2, 0.17), 10);
    yearcatPaw(x + 0.88, v - 0.16, n - 0.52, 0.22, 0);
    add(smax(egg(x, v + 0.8, n - 0.3, 0.5, 0.36, 0.36), -z, 0.03), 13);
    if (material() === 13 && n > 0) { const d = yearcatBloom(x + 0.1, v + 0.86, 0.17, 5); paint(d, 12); paint(hypot(x + 0.1, v + 0.86) - 0.05, 15); }
    yearcatPaw(x + 0.74, v + 0.82, n - 0.42, 0.26, 0);
    yearcatPaw(x - 0.72, v + 0.84, n - 0.42, 0.27, 0);
    add(limb(x, v, n, 0.98, -0.38, 0.12, 0.46, -0.44, 0.52, 0.18, 0.16), 0);
    const fr = hypot(x - 0.06, v + 0.42), fa = fr < 0.5 ? atan2(x - 0.06, v + 0.42) : 0;
    if (fr < 0.5) add(smax(yearcatBloom(x - 0.06, v + 0.42, 0.27, 7), abs(n - 0.68 - 0.3 * fr) - 0.05, 0.04) + 0.015 * cos(14 * fa) * smooth(0.06, 0.2, fr), 11);
    add(limb(x, v, n, 0.06, -0.46, 0.6, 0.08, -0.74, 0.56, 0.1, 0.17), 11);
    add(min(egg(x + 0.32, v + 0.36, n - 0.66, 0.11, 0.17, 0.1), egg(x + 0.34, v + 0.62, n - 0.64, 0.12, 0.17, 0.1)), 12);
    add(ball(x + 0.24, v + 0.48, n - 0.72, 0.07), 12);
  }
  return max(dist(), -z);
};

// A cat asleep under a lion dance mask with rabbit ears: huge eyes in scalloped lids, a ribbed bridge between them, a fat white
// lip across the front, and the cat's own face looking out below it.

const yearcatMouser = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(egg(x, y - 0.06, z - 0.46, 1.04, 1.02, 0.96), n - 0.5, 0.3), 0);
  if (dist() > 1.0) return dist() - 0.8;
  // A blossom on the flank.
  if (ax > 0.7 && z > 0.4) { const d = yearcatBloom(y - 0.12, z - 0.72, 0.25, 4); if (d < 0.06) { raise(d, 0.04, 11, 0.03); paint(max(hypot(y - 0.12, z - 0.72) - 0.06, -dist() - 0.02), 15); } }
  // White fur round the foot of the key.
  add(smax(hypot(rect(x, y, 0.95, 0.95, 0.45), z - 0.1) - 0.14, -z, 0.03), 5);
  if (v > 0.5) {
    // Ears with a frill sewn round them.
    const u = ax - 0.42 - 0.3 * (v - 0.9), w = v - 0.94, d = disc(u, w, 0.25, 0.36), a = atan2(u, w);
    add(smax(d + 0.02 * cos(a * 14) * smooth(0.2, 0.3, hypot(u, w)) - 0.02, abs(n + 0.04) - 0.07, 0.05), 20);
    add(smax(d + 0.07, abs(n - 0.02) - 0.09, 0.05), 9);
    if (n > 0) carve(smax(d + 0.14, 0.05 - n, 0.02), 0.03, 3);
  }
  if (n > -0.2) {
    // Eyelids like petals, the eyes in front of them.
    const e = ax - 0.48, f = v - 0.3, r = hypot(e, f), a = atan2(e, f + 0.05);
    add(smax(r - 0.46 - 0.05 * abs(cos(a * 4)), abs(n - 0.4) - 0.13, 0.08), 16);
    add(egg(e, f, n - 0.42, 0.38, 0.38, 0.3), 5);
    if (material() === 5 && dist() < 0.05 && r < 0.45) { paint(disc(e - (x < 0 ? 0.03 : 0.04) * sign(x) * -1, f - 0.0, 0.32, 0.33), 4); paint(disc(x < 0 ? -e + 0.06 : e + 0.06, f - 0.19, 0.075), 5); }
    // The bridge: four rolls, a sprig on top, and a tuft on the brow.
    const k = every(v - 0.3, 4, 0.15), i = round((v - 0.3) / 0.15 + 1.5);
    add(egg(x, k, n - 0.58 + 0.12 * abs(v - 0.2), 0.16, 0.095, 0.16), i & 1 ? 17 : 1);
    add(egg(ax - 0.07, v - 0.64, n - 0.5, 0.12, 0.07, 0.08), 12);
    add(min(egg(x, v - 0.82, n - 0.34, 0.24, 0.13, 0.16), egg(ax - 0.17, v - 0.76, n - 0.36, 0.12, 0.1, 0.12)), 8);
    // The lip.
    add(tube(ax, v, n, [0.06, -0.12, 0.62, 0.19, 0.5, -0.34, 0.54, 0.21, 0.94, -0.62, 0.2, 0.2]) + 0.014 * cos(ax * 14), 5);
    add(limb(ax, v, n, 0.1, -0.24, 0.68, 0.07, -0.42, 0.7, 0.09, 0.04), 5);
    if (ax < 0.9 && v < -0.02 && v > -0.24) paint(poly(ax, v, [0.62, -0.04, 0.8, -0.06, 0.74, -0.24]), 12);
    // The cat underneath, chin on the edge of the key, and its paws.
    add(smax(egg(x, v + 0.74, n - 0.24, 0.62, 0.36, 0.4), -z, 0.03), 18);
    if (material() === 18 && dist() < 0.05) {
      paint(max(abs(x) - 0.13 + 0.1 * (v + 0.6), v + 0.62), 5);
      paint(disc(ax - 0.36, v + 0.7, 0.19, 0.19), 14); paint(disc(x < 0 ? ax - 0.32 : ax - 0.4, v + 0.63, 0.05), 5);
    }
    add(egg(x, v + 0.76, n - 0.64, 0.07, 0.05, 0.05), 6);
    add(smax(egg(ax - 0.86, v + 0.84, n - 0.24, 0.24, 0.2, 0.26), -z, 0.03), 5);
    add(egg(every(ax - 0.86, 3, 0.13), v + 0.86, n - 0.46, 0.065, 0.1, 0.08), 7);
  }
  return max(dist(), -z);
};

// A cat on a striped cushion, a hamster asleep on its head and a blossom on its cheek.

const yearcatQueen = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The cushion: a fat square roll, plain corners with a flower, three stripes along each side.
  const sq = rect(x, y, 1.1, 1.1, 0.34);
  add(smax(hypot(max(sq + 0.24, 0), z - 0.24) - 0.25, -z, 0.03), 19);
  if (dist() > 1.1) return dist() - 0.95;
  if (dist() < 0.06) {
    const t = ax > abs(y) ? y : x, at = abs(t);
    if (at < 0.46) { paint(-1, at < 0.18 ? 10 : 17); swell(0.02 * abs(cos((at - 0.18) * 11))); }
    else if (z > 0.2) paint(yearcatBloom(ax - 0.8, abs(y) - 0.86, 0.24, 3), 9);
  }
  // The body lies behind the head, the tail up on its right.
  add(egg(x, y - 0.4, z - 0.62, 0.84, 0.66, 0.5), 0);
  add(tube(x, y, z, [0.6, 0.86, 0.5, 0.17, 0.9, 0.5, 0.62, 0.17, 0.94, 0.1, 0.5, 0.15]), yearcatFract(y * 2.6 + 0.2) < 0.5 ? 1 : 17);
  pointEar(ax, y, z, 0.62, 0.28, 1.02, 0.3, 0.46, 0.35, 2, 3);
  const g = smin(egg(x, v - 0.22, n - 0.08, 0.84, 0.6, 0.56), egg(x, v + 0.1, n - 0.14, 0.98, 0.5, 0.56), 0.12);
  add(g, 0);
  if (g < 0.06 && material() === 0) paint(max(0.16 - v + 0.2 * smooth(0.5, 0.9, ax), 0.1 - ax + 0.5 * (0.3 - v) * (v < 0.3 ? 1 : 0)), 1);
  if (n > -0.2) {
    if (g < 0.06 && n > 0.2) { paint(min(disc(x + 0.06, v - 0.44, 0.09, 0.075), disc(x + 0.86, v + 0.12, 0.13, 0.16)), 6); paint(min(line(ax, v, 0.0, -0.1, 0.08, -0.15, 0.02), line(ax, v, 0.08, -0.15, 0.15, -0.1, 0.02)), 14); }
    add(egg(x, v - 0.0, n - 0.65, 0.085, 0.065, 0.06), 6);
    const e = ax - 0.42, f = v - 0.12, d = disc(e, f, 0.25, 0.27), o = x < 0 ? -e : e;
    if (d < 0.15) { raise(d, 0.05, 14, 0.04); if (material() === 14 && d < -0.03 && dist() < 0.05) { paint(-1, 5); paint(disc(o, f - 0.02, 0.2, 0.215), 4); paint(min(disc(o - 0.08, f + 0.13, 0.085, 0.06), disc(o + 0.07, f - 0.1, 0.055)), 5); } }
    // Blossom on the cheek; a frill, a bow and a bell under the chin.
    const b = yearcatBloom(x - 0.5, v + 0.33, 0.28, 5);
    if (b < 0.1) { raise(b, 0.05, 11, 0.03); if (hypot(x - 0.5, v + 0.33) < 0.08 && dist() < 0.05) paint(-1, 17); }
    add(limb(ax, v, n, 0.12, -0.68, 0.4, 0.84, -0.56, 0.12, 0.14, 0.15), 0);
    add(egg(ax - 0.16, v + 0.68, n - 0.53, 0.15, 0.11, 0.09), 17);
    add(ball(x, v + 0.7, n - 0.59, 0.11), 9);
  }
  if (z > 1.0) {
    // The hamster: head to the left, body to the right, arms round the brow.
    const h = egg(x - 0.2, v - 0.98, n - 0.18, 0.32, 0.24, 0.26), k = egg(x + 0.12, v - 0.86, n - 0.34, 0.25, 0.2, 0.22);
    add(h, x > 0.2 ? 1 : 0);
    add(k, v > 0.92 - 0.6 * abs(x + 0.12) ? 1 : 0);
    if (k < 0.04 && n > 0.4) { paint(line(abs(x + 0.12), v, 0.08, 0.84, 0.15, 0.86, 0.02), 14); paint(disc(abs(x + 0.12) - 0.15, v - 0.79, 0.05), 7); paint(disc(x + 0.12, v - 0.8, 0.035), 6); }
    add(ball(abs(x + 0.12) - 0.18, v - 1.03, n - 0.3, 0.08), 6);
    add(limb(x, v, n, 0.12, 0.84, 0.36, 0.26, 0.66, 0.44, 0.08, 0.07), 0);
    add(limb(x, v, n, -0.32, 0.8, 0.38, -0.36, 0.64, 0.46, 0.07, 0.065), 0);
  }
  return max(dist(), -z);
};

/** The one with odd eyes: a black pupil in each. */
const a5QueenOdd = (x, y, z) => {
  const d = yearcatQueen(x, y, z), Z = z - 0.6, v = y * C + Z * S;
  if (material() === 4) paint(disc((x < 0 ? -1 : 1) * (abs(x) - 0.42) - 0.01, v - 0.13, 0.1, 0.13), 14);
  return d;
};

// A cat with its mouth stuffed full of gold, coming up out of a purse: the neck of the purse is a fat rope round its cheeks,
// tied with a flower knot.

const YEARCAT_GOLD = [[-0.24, 0.0, 0.66, 0.31, -0.35], [0.16, 0.14, 0.58, 0.23, 0.5], [0.33, -0.08, 0.58, 0.23, 0.9], [0.07, -0.24, 0.62, 0.26, 0.1], [-0.3, -0.26, 0.54, 0.22, -0.4]];

const yearcatFortune = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smin(cap(x, y, z, 0.8, 0.3, 0, 0.66), egg(ax - 0.8, abs(y) - 0.8, z - 0.2, 0.3, 0.3, 0.26), 0.2), -z, 0.03), 19);
  if (dist() > 1.1) return dist() - 0.95;
  if (material() === 19 && dist() < 0.05) paint(hypot(ax - 0.9, abs(y) - 0.9, z - 0.3) - 0.26, 18);
  // Rope: a ruffled ring that leans back with the face, a string of beads below it.
  const r = hypot(x / 1.03, (v - 0.06) / 0.74), a = atan2(x, v), t = (r - 1) * 0.86, back = n + 0.0 + 0.4 * v;
  add((hypot(t, back) - 0.15 - 0.03 * cos(a * 9)) * 0.8, 10);
  add((hypot(t - 0.05, back + 0.24) - 0.12 - 0.03 * cos(a * 16)) * 0.75, 9);
  pointEar(ax, y, z, 0.52, 0.5, 1.2, 0.27, 0.42, 0.15, 2, 3);
  const g = smin(egg(x, v - 0.5, n - 0.06, 0.8, 0.56, 0.54), egg(x, v + 0.02, n - 0.06, 0.9, 0.64, 0.58), 0.2);
  add(g, 0);
  if (n > 0) {
    if (g < 0.06 && material() === 0) { paint(max(0.42 - v, 0.14 - ax + 0.3 * (v - 0.4)), 1); paint(egg(ax - 0.72, v - 0.18, n - 0.2, 0.12, 0.13, 0.4), 6); paint(min(line(ax, v, 0.74, 0.02, 0.88, 0.0, 0.05), line(ax, v, 0.72, -0.13, 0.86, -0.18, 0.05)), 1); }
    // The mouth and the ingots in it.
    carve(max(disc(x, v + 0.04, 0.54, 0.42), 0.32 - n), 0.05, 14);
    for (const [px, pv, pn, k, turn] of YEARCAT_GOLD) {
      const s = sin(turn), c = cos(turn), i = (x - px) * c + (v - pv) * s, j = (v - pv) * c - (x - px) * s, h = n - pn + 0.06;
      add(smax(egg(i, j, h, k, k * 0.66, 0.14), h - 0.06 - 0.5 * i * i, 0.03), 17);
      add(egg(i, j, h - 0.04, k * 0.56, k * 0.4, 0.11), 17);
    }
    add(egg(every(x + 0.02, 4, 0.23), v + 0.46 - 0.3 * x * x, n - 0.52, 0.1, 0.08, 0.08), 9);
    // Muzzle, nose and the eyes, as large as the ingots.
    add(egg(ax - 0.12, v - 0.3, n - 0.68, 0.15, 0.125, 0.13), 7);
    add(egg(x, v - 0.44, n - 0.64, 0.11, 0.075, 0.08), 6);
    const e = ax - 0.41, f = v - 0.6;
    add(egg(e, f, n - 0.42, 0.33, 0.33, 0.28), 16);
    if (material() === 16) { paint(disc(e, f - 0.04, 0.29, 0.285), 4); paint(disc(x < 0 ? -e + 0.06 : e + 0.06, f - 0.2, 0.065), 5); }
    // The knot.
    const kx = x - 0.12, kv = v + 0.74, kr = hypot(kx, kv);
    if (kr < 0.6) {
      const ka = atan2(kx, kv), kb = kr - 0.2 - 0.07 * cos(4 * ka + 0.6);
      add(hypot(kb, n - 0.46) - 0.055, 12);
      add(smax(kb, abs(n - 0.42) - 0.05, 0.03), 9);
      add(ball(kx, kv, n - 0.48, 0.065), 12);
      add(tube(kx, kv, n, [0.16, -0.16, 0.42, 0.05, 0.36, -0.22, 0.38, 0.045, 0.52, -0.14, 0.32, 0.045]), 12);
    }
  }
  return max(dist(), -z);
};

model('ee4f0e30', 'Jelly Key', 'The year of the cat (rabbit) (2023/01/14)', 'body patch ear inner eye white mark pad hat brim suit flower bow bag line button lid gold face cushion frill brow', {
  frill: 'white', brow: 'mark', ear: 'body', mark: 'flower', lid: 'white', suit: 'hat', bag: 'hat', brim: 'bow', cushion: 'suit', face: 'patch', button: 'gold',
}, yearcatWealth, { name: 'The year of the cat (rabbit)', step: 0.7,
  defaults: { frill: '#f6f2ea', brow: '#dc3438', eye: '#1c1a22', white: '#f6f2ea', inner: '#e8606c', pad: '#f0909c', line: '#1e1a20', gold: '#f0b428', button: '#f0b428', patch: '#f08c28', face: '#f0943c', hat: '#dc3030', suit: '#d42c2c', cushion: '#d42c2c', bag: '#d03034', flower: '#dc3034', mark: '#dc3438', bow: '#4cb0d4', brim: '#4cb0d4', lid: '#f8f0ea' },
  shapes: {
    odd: { map: a5QueenOdd, of: (name, at) => at === 10 },
    mouser: { map: yearcatMouser, of: (name) => /Longevity Mouser/.test(name) },
    queen: { map: yearcatQueen, of: (name, at) => /Lucky Tabby Queen/.test(name) && at !== 10 },
    fortune: { map: yearcatFortune, of: (name) => /Kitty of Fortune/.test(name) },
  },
});

// --- Jelly Key: Full Moon ----------------------------------------------------------------------------------------
// Caps for the mid-autumn festival. Four are a dancing lion: ropes of white fur over wide eyes and down the sides of an open
// mouth, square teeth along the lower lip, studs on the chin. The others are a carp lantern and moon cakes shaped like a
// rabbit, a peach and a peony.

const FULLMOON_LIP = [0, 0.5, 0.64, 0.17, 0.4, 0.38, 0.64, 0.2, 0.78, 0.2, 0.42, 0.24, 0.96, -0.06, 0.2, 0.19];
const FULLMOON_BROW = [0.1, 0.7, 0.58, 0.1, 0.24, 1.0, 0.36, 0.13, 0.6, 1.08, 0.2, 0.15, 0.92, 0.78, 0.14, 0.17, 0.94, 0.5, 0.24, 0.17];
const FULLMOON_STUDS = [[0.0, -0.7, 0.54], [0.38, -0.62, 0.5], [0.72, -0.38, 0.4]];

const fullmoonLion = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The cloth of the costume with two rolls of fur round it.
  add(cap(x, y, z, 0.86, 0.2, 0, 0.8), 1);
  if (dist() > 1.1) return dist() - 0.95;
  const sq = rect(x, y, 0.94, 0.94, 0.3), curl = dist() < 0.15 ? 0.05 * noise(x * 11, y * 11, z * 11, 3) : 0;
  const zig = 0.36 + 0.1 * abs(((ax > abs(y) ? y : x) * 1.6 + 8) % 1 - 0.5) * 2;
  add((hypot(sq, z - 0.08) - 0.09 - curl) * 0.9, 0);
  add((hypot(sq + 0.05, z - zig) - 0.08 - curl) * 0.8, 0);
  // Ruffled ears at the sides, with a round lining.
  if (ax > 0.6) {
    const e = hypot(y + 0.02, z - 0.68), a = atan2(y + 0.02, z - 0.68);
    add(smax(e - 0.3 - 0.03 * cos(a * 9), abs(ax - 0.96) - 0.09, 0.05) + 0.014 * cos(a * 18), 13);
    add(egg(y + 0.02, z - 0.68, ax - 1.04, 0.13, 0.13, 0.06), 8);
  }
  if (n < -0.4) return max(dist(), -z);
  // The mask: a red dome, the jaw thrust out below it.
  add(egg(x, v - 0.5, n + 0.02, 0.86, 0.66, 0.6), 1);
  add(egg(x, v + 0.18, n - 0.16, 0.9, 0.6, 0.52), 11);
  carve(max(disc(x, v + 0.06, 0.66, 0.44), 0.24 - n), 0.05, 9);
  if (n > 0) {
    add(egg(x, v + 0.16, n - 0.3, 0.44, 0.27, 0.17), 10);
    if (material() === 10 && dist() < 0.05) { const k = disc(x, v + 0.14, 0.31, 0.17); if (abs(k) < 0.028) paint(-1, 8); else if (k < 0) paint(-1, 9); }
    // Lower teeth, set side by side along the lip, and the studs below them.
    const a = atan2(x / 0.74, -(v + 0.02) / 0.5), i = round(a / 0.36), b = a - i * 0.36, r = hypot(x / 0.74, (v + 0.02) / 0.5);
    if (abs(i) < 5) add(box(b * 0.64, (r - 1) * 0.58, n - 0.54 + 0.16 * x * x, 0.108, 0.12, 0.12, 0.03), 12);
    for (const [sx, sv, sn] of FULLMOON_STUDS) { const d = ball(ax - sx, v - sv, n - sn, 0.085); add(d, 7); if (d < 0.03 && n > sn + 0.055) paint(-1, 8); }
  }
  if (v > -0.35) {
    // Upper lip and brows: ropes of fur with the strands running along them.
    const rope = min(tube(ax, v, n, FULLMOON_LIP), tube(ax, v, n, FULLMOON_BROW));
    add((rope - (rope < 0.12 ? 0.022 * sin(ax * 16 + v * 26 + 3 * noise(x * 4, v * 4, n * 4, 2)) : 0.022)) * 0.9, 0);
    if (ax < 0.8) add(ball(every(x, 8, 0.175), v - 0.21 + 0.24 * x * x, n - 0.68 + 0.3 * x * x, 0.095), 12);
    // Eyes: black, ringed with white, in blue lids.
    const e = ax - 0.5, f = v - 0.76;
    add(egg(e, f, n - 0.32, 0.34, 0.31, 0.26), 5);
    add(egg(e + 0.01, f + 0.01, n - 0.42, 0.29, 0.27, 0.24), 2);
    if (material() === 2 && dist() < 0.05) { const k = hypot(e + 0.02, f + 0.02); if (k < 0.09) paint(-1, 4); else if (abs(k - 0.18) < 0.027) paint(-1, 3); }
    // A silver ball for a nose, blue studs beside it, a copper boss on the forehead.
    add(ball(x, v - 0.6, n - 0.76, 0.15), 6);
    add(min(ball(ax - 0.23, v - 0.62, n - 0.68, 0.085), ball(x, v - 0.82, n - 0.62, 0.08)), 7);
    if (material() === 7 && n > 0.72) paint(-1, 8);
    add(limb(ax, v, n, 0.12, 0.96, 0.42, 0.3, 1.18, 0.22, 0.1, 0.08), 5);
    add(egg(x, v - 1.04, n - 0.42, 0.2, 0.18, 0.17), 8);
  }
  return max(dist(), -z);
};

// The carp: a ball of clear glittering resin with a ring for a mouth, painted eyes on its cheeks, whiskers, a cloth collar,
// scales in rows down to a foot of bubbles, and a bright tail standing up at the back.
const fullmoonCarp = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.86, 0.3, 0, 0.7), 18);
  if (dist() > 1.1) return dist() - 0.95;
  const t = ax > abs(y) ? y : x, s = ax > abs(y) ? ax : abs(y);
  if (dist() < 0.08 && z > 0.14) {
    const k = scales(t, z, 0.36, 0.22);
    swell(0.07 * k - 0.03);
    if (k > 0.72) paint(-1, 15); else if (k < 0.62) paint(-1, 5);
  }
  // Bubbles round the foot, large and small.
  add(smax(rect(x, y, 0.98, 0.98, 0.3), abs(z - 0.08) - 0.08, 0.06), 1);
  const pa = atan2(x, -y), pi = round(pa / (PI / 13)), pb = pi * PI / 13, pr = 0.97 / (sin(pb) ** 6 + cos(pb) ** 6) ** (1 / 6);
  add(ball(x - pr * sin(pb), y + pr * cos(pb), z - 0.1 - 0.07 * ((pi + 13) % 3), 0.085 + 0.03 * ((pi + 14) % 2)), 20);
  // The head, with a pleated collar under it that comes to a point at each side of the front.
  const a = atan2(x, -y), g = egg(x, y - 0.02, z - 0.84, 0.88, 0.9, 0.72);
  add(smax(egg(x, y - 0.02, z - 0.72, 1.0, 1.02, 0.62) - 0.014 * cos(a * 34), abs(z - 0.62 - 0.1 * cos(a * 5)) - 0.11, 0.04) * 0.9, 17);
  add(g, 0);
  if (n > 0) {
    // Mouth: a fat ring clear of the head; two whiskers rise beside it.
    const mv = v - 0.24, tilt = n - 0.84 + 0.16 * mv;
    add(ring(x, mv, tilt, 0.29, 0.09), 14);
    add(limb(ax, v, n, 0.16, 0.42, 0.72, 0.22, 0.46, 0.84, 0.08, 0.08), 14);
    add(tube(ax, v, n, [0.36, 0.4, 0.8, 0.05, 0.46, 0.5, 0.74, 0.085, 0.52, 0.68, 0.64, 0.08, 0.72, 0.82, 0.44, 0.03]), 15);
    // Eyes: a round plate, a cloud of blue on it, rings of white and yellow round a black pupil.
    const e = ax - 0.72, f = v + 0.02, tip = (n - 0.58 + 0.62 * e) * 0.85;
    if (hypot(e, f) < 0.8) {
      const u = e * 1.1, w = f - 0.1 * e, d = disc(u, w, 0.38, 0.42);
      add(smax(d, abs(tip) - 0.08, 0.05), 16);
      const c = yearcatBloom(u + 0.03, w + 0.06, 0.37, 5);
      add(smax(c, abs(tip - 0.06) - 0.07, 0.04), 5);
      const k = hypot(u + 0.05, w + 0.1);
      add(egg(u + 0.05, w + 0.1, tip - 0.11, 0.23, 0.23, 0.1), 3);
      if (material() === 3 && dist() < 0.05) { if (k < 0.125) paint(-1, 2); else if (k > 0.18) paint(-1, 15); if (hypot(u + 0.09, w + 0.06) < 0.05) paint(-1, 3); }
      if (material() === 16 && w > 0.22 && abs(every(u, 3, 0.15)) < 0.028) paint(-1, 3);
    }
  }
  if (y > 0 && z > 0.7) {
    // The tail: ruffles of cloth with clear petals over them.
    const px = x - 0.26, py = y - 0.84, qa = atan2(px, z - 1.16), qr = hypot(px, z - 1.16), wave = 0.03 * cos(qa * 9);
    add(smax(qr - 0.5 - wave, abs(py + wave) - 0.06, 0.05) * 0.9, 17);
    add(smax(qr - 0.45 - wave, abs(py + 0.12 + wave) - 0.05, 0.05) * 0.9, 14);
    add(min(egg(px, py + 0.12, z - 1.64, 0.2, 0.16, 0.28), egg(abs(px) - 0.28, py + 0.14, z - 1.5, 0.19, 0.15, 0.23), egg(px, py + 0.26, z - 1.42, 0.2, 0.14, 0.2)), 19);
  }
  return max(dist(), -z);
};

// The rabbit: a smooth bun with two ears pressed into its back, dots for eyes low on the front, a round tail.
const fullmoonRabbit = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(smin(egg(x, y, z - 0.5, 1.06, 1.06, 0.8), cap(x, y, z, 0.8, 0.7, 0, 0.84), 0.2), -z, 0.05), 0);
  if (dist() > 0.8) return dist() - 0.6;
  melt(ball(x, y - 0.92, z - 0.82, 0.24), 0.05, 0);
  if (n > 0) {
    const e = ax - 0.31 - 0.1 * (v - 0.3), w = v - 0.32, d = disc(e, w, 0.2, 0.46);
    if (d < 0.25) {
      melt(egg(e, w, n - 0.52, 0.3, 0.58, 0.18), 0.16, 0);
      carve(egg(e, w - 0.02, n - 0.79, 0.18, 0.43, 0.25), 0.1);
      if (dist() < 0.05) paint(disc(e, w - 0.02, 0.15, 0.4), 21);
    }
    raise(disc(ax - 0.29, v + 0.5, 0.075, 0.1), 0.03, 2, 0.03);
    raise(disc(ax - 0.56, v + 0.57, 0.13, 0.095), 0.025, 22, 0.03);
  }
  return dist();
};

// The peach: two round halves with a crease from the tip at the top down the front, and one leaf at the lower right.
const fullmoonPeach = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const lobe = egg(ax - 0.12, y, z - 0.52, 0.94, 1.02, 0.72);
  add(smax(lobe, -z, 0.08), 0);
  if (dist() > 0.8) return dist() - 0.6;
  melt(limb(x, y, z, 0, 0.34, 0.9, 0, 0.5, 1.56, 0.36, 0.03), 0.34, 0);
  if (dist() < 0.12 && y < 0.5) { const k = smooth(0.5, 0.1, y); swell(-0.1 * k * smooth(0.3, 0, ax) ** 2); paint(ax - 0.03 - 0.05 * k, 21); }
  // The leaf lies along the edge, folded down its middle.
  if (n > -0.2 && v < 0) {
    const lx = x - 0.6, lv = v + 0.76, p = lx * 0.9 + lv * 0.43, q = lv * 0.9 - lx * 0.43, t = p / 0.52;
    const d = abs(q + 0.04 * sin(p * 5)) - 0.23 * (1 - t * t) ** 1 * (abs(t) < 1 ? 1 : 0);
    if (abs(p) < 0.6) { raise(max(d, abs(p) - 0.52) * 0.8, 0.09, 23, 0.05); if (material() === 23 && dist() < 0.05) swell(-0.035 * smooth(0.05, 0, abs(q)) - 0.012 * cos(p * 22 + abs(q) * 16)); }
  }
  return dist();
};

// The peony: rows of broad petals, each with a blunt point, closing over a heap of yellow seeds.
const FULLMOON_ROWS = [[1.12, 0.46, 1.04, 0.72, 8, 0.5], [1.0, 0.5, 1.0, 1.0, 8, 0], [0.84, 0.54, 0.94, 1.17, 7, 0.4], [0.64, 0.6, 0.84, 1.28, 6, 0]];
const fullmoonPeony = (x, y, z) => {
  const r = hypot(x, y), sq = 0.5 * r + 0.5 * square(x, y), a0 = atan2(x, -y);
  begin();
  add(smax(egg(r, 0, z - 0.6, 0.62, 0.62, 0.5), -z, 0.03), 21);
  if (egg(sq, 0, z - 0.54, 1.12, 1.12, 0.86) > 0.6) return egg(sq, 0, z - 0.54, 1.12, 1.12, 0.86) * 0.8 - 0.1;
  for (const [R, zc, h, top, k, ph] of FULLMOON_ROWS) {
    const s = 2 * PI / k, a = a0 / s + ph, b = (a - round(a)) * 2, ab = abs(b);
    // Petals overlap like slates; the edge of each falls away from its point.
    const shell = egg(sq, 0, z - zc, R, R, h * 0.72) + 0.09 * ab * ab, edge = z - top + 0.46 * ab ** 1.5;
    const p = smax(smax(shell, edge * 0.8, 0.06), 0.2 - r, 0.05);
    add((smax(p, -shell - 0.16, 0.03) + (shell > -0.05 ? 0.012 * cos(b * 11) * ab : 0)) * 0.8, 0);
  }
  carve(egg(r, 0, z - 1.34, 0.33, 0.33, 0.34), 0.05, 21);
  if (r < 0.36) {
    const g = 0.15, j = round(y / g), o = x + (j & 1) * g / 2, i = round(o / g);
    if (hypot(i * g - (j & 1) * g / 2, j * g) < 0.3) add(ball(o - i * g, y - j * g, z - 1.12 + 0.8 * r * r, 0.095), 24);
  }
  return max(dist(), -z);
};

// The other three lions: a disc of cloth sewn on each front corner, and a plain pleated fringe where the ears are.
const a5MoonLion = (x, y, z) => {
  const d = fullmoonLion(x, y, z);
  if (d > 0.45) return d - 0.25;
  if (material() === 8 && abs(x) > 0.86 && z < 0.95) paint(-1, 13);
  if (material() === 1 && z > 0.75) paint(-1, 0);
  // Wide open eyes: the black rolled up in the white.
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, e = abs(x) - 0.5, f = v - 0.75;
  add(egg(e, f, n - 0.3, 0.42, 0.39, 0.26), 5);
  add(egg(e, f, n - 0.4, 0.32, 0.29, 0.27), 3);
  if (material() === 3 && dist() < 0.05 && n > 0) { const k = hypot(e + 0.02, f - 0.05); paint(k - 0.23, 2); paint(k - 0.09, 4); }
  const p = (abs(x) - 0.84) * 0.68 - (y + 0.86) * 0.68 + (z - 0.36) * 0.27, q = (abs(x) - 0.84) * 0.707 + (y + 0.86) * 0.707, w = (z - 0.36) * 0.963 - ((abs(x) - 0.84) * 0.707 - (y + 0.86) * 0.707) * 0.27;
  add(egg(q, w, p - 0.06, 0.34, 0.31, 0.13), 1);
  if (material() === 1 && dist() < 0.05) paint(max(abs(hypot(q, w) - 0.22) - 0.035, 0.02 - p), 11);
  add(egg(q, w, p - 0.13, 0.17, 0.16, 0.1), 25);
  return max(dist(), -z);
};

/** A small flower of five round petals lying in p, q; n points out of it. */
const a5Bloom = (p, q, n, r, m, eye) => { const e = hypot(p, q); add(smax(e - r * (0.8 + 0.22 * cos(5 * atan2(p, q))), abs(n) - 0.07, 0.06) * 0.85, m); add(egg(p, q, n - 0.06, r * 0.3, r * 0.3, 0.06), eye); };

// The other two lanterns: the eyes are ringed in white, not in the color of the whiskers.
const a5MoonCarp = (x, y, z) => {
  const d = fullmoonCarp(x, y, z);
  if (material() === 15 && z > 0.6) { const Z = z - 0.6, v = y * C + Z * S, ax = abs(x); if (hypot(ax - 0.72, v + 0.02) < 0.34) paint(-1, 5); }
  return d;
};

// The second rabbit wears a yellow flower beside its ear.
const a5MoonRabbit = (x, y, z) => {
  const d = fullmoonRabbit(x, y, z);
  if (d > 0.4) return d - 0.2;
  const X = x + 0.92, Y = y + 0.24, Z = z - 0.84, n = -X * 0.86 - Y * 0.2 + Z * 0.47, p = Y * 0.92 - X * 0.2 - Z * 0.0, q = Z * 0.88 + X * 0.46;
  if (abs(X) < 0.5) a5Bloom(p, q, n, 0.29, 24, 24);
  return dist();
};

/** A leaf with its middle at a, b of the plane p, q, turned by t; l is half its length, w half its width. */
const a5Leaf = (p, q, a, b, t, l, w) => {
  const c = cos(t), s = sin(t), i = (p - a) * c + (q - b) * s, j = (q - b) * c - (p - a) * s, k = clamp(i / l, -1, 1);
  if (hypot(i, j) > l * 1.4) return;
  raise(max(abs(j) - w * (1 - k * k) * (1 - 0.35 * k), abs(i) - l) * 0.8, 0.1, 23, 0.06);
  if (material() === 23 && dist() < 0.05) swell(-0.045 * smooth(0.05, 0, abs(j)) - 0.02 * smooth(0.6, 1, cos(i * 26 - abs(j) * 20)));
};
/** The heap of round seeds in the middle of a flower, its top at h. */
const a5Seeds = (x, y, z, R, h) => {
  const g = 0.15, j = round(y / g), o = x + (j & 1) * g / 2, i = round(o / g);
  if (hypot(i * g - (j & 1) * g / 2, j * g) < R) add(ball(o - i * g, y - j * g, z - h + 0.6 * (x * x + y * y), 0.095), 24);
};

// The tulip: five broad petals wound round each other, each one tucked under the next, and two leaves on the front.
const a5MoonTulip = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, r = hypot(x, y);
  begin();
  add(smax(egg(0.8 * r + 0.2 * square(x, y), 0, z - 0.46, 1.07, 1.07, 0.88), -z, 0.05), 0);
  if (dist() > 0.8) return dist() - 0.6;
  if (dist() < 0.2) {
    const k = (atan2(x, -y) + 0.85 * r - 0.25 + 2 * PI) / (2 * PI / 5), i = floor(k), f = k - i;
    paint(-1, [27, 30, 29, 28, 27][0] + [0, 4, 3, 2, 1][((i % 5) + 5) % 5]);
    swell((0.13 * f * f * smooth(1, 0.9, f) + 0.02 * sin(f * 19 + 2 * r) - 0.05) * smooth(0.2, 0.5, r) * smooth(-0.1, 0.45, z));
    if (f > 0.965 || f < 0.012) paint(-1, 21);
  }
  carve(egg(r, 0, z - 1.42, 0.42, 0.42, 0.4), 0.06, 21);
  if (r < 0.5) a5Seeds(x, y, z, 0.32, 1.17);
  if (n > 0) { a5Leaf(x, v, 0.9, -0.36, 1.0, 0.36, 0.17); a5Leaf(x, v, 0.4, -0.42, 1.95, 0.42, 0.29); }
  return dist() * 0.9;
};

// Niji: six puffed petals in the colours of the rainbow, a drop pressed into each, white round it.
const a5MoonNiji = (x, y, z) => {
  const r = hypot(x, y), k = atan2(x, -y) / (PI / 3), i = round(k), b = (k - i) * PI / 3, u = r * cos(b), w = r * sin(b);
  begin();
  add(smax(egg(r, 0, z - 0.4, 0.72, 0.72, 0.62), -z, 0.05), 0);
  const far = egg(r, 0, z - 0.45, 1.14, 1.14, 0.82);
  if (far > 0.6) return far - 0.1;
  // A petal is an egg that widens outwards; the back ones have a frilled edge.
  const back = abs(k) > 1.5 ? 0.03 * cos(b * 26) * smooth(0.7, 1, r) : 0;
  const d = smax(egg(u - 0.6, w / (0.55 + 0.45 * clamp(u, 0, 1)), z - 0.34, 0.54, 0.53, 0.76) * 0.8, -z, 0.06) - back;
  add(d, 27 + ((i + 6) % 6));
  const h = u - 0.56, e = disc(h, w * (1 + 0.5 * (0.2 - h)), 0.3, 0.22);
  if (z > 0.6 && dist() < 0.1) { if (e > -0.02 && e < 0.11) paint(-1, 0); carve(egg(h, w * (1 + 0.5 * (0.2 - h)), z - 1.12, 0.32, 0.24, 0.2), 0.08); }
  add(egg(r, 0, z - 0.9, 0.24, 0.24, 0.26), 24);
  a5Seeds(x, y, z, 0.26, 1.13);
  // A little bud on two leaves at the back.
  if (y > 0.2 && z > 0.6) {
    const X = x - 0.34, Y = y - 0.56;
    add(min(egg(X + 0.14, Y - 0.06, z - 1.1, 0.19, 0.12, 0.09), egg(X - 0.14, Y + 0.1, z - 1.08, 0.18, 0.13, 0.09), egg(X, Y - 0.16, z - 1.08, 0.12, 0.16, 0.08)), 23);
    add(min(egg(X + 0.05, Y, z - 1.17, 0.13, 0.08, 0.08), egg(X - 0.1, Y - 0.04, z - 1.16, 0.09, 0.08, 0.07)), 24);
  }
  return dist() * 0.9;
};

model('e0bae835', 'Jelly Key', 'Full Moon artisan keycaps', 'body base eye white pupil lid nose stud gem mouth tongue lip tooth ruffle ring horn plate collar scale tail bubble inner blush leaf seed disc tuft p1 p2 p3 p4 p5 p6', {
  disc: 'gem', tuft: 'ruffle', p1: 'body', p2: 'body', p3: 'body', p4: 'body', p5: 'body', p6: 'body', stud: 'lid', plate: 'ring', ruffle: 'lip', tongue: 'base', bubble: 'white', inner: 'body', scale: 'ring', horn: 'gem', blush: 'inner', pupil: 'base',
}, fullmoonLion, { name: 'Full Moon', step: 0.6,
  defaults: { eye: '#1a1a20', white: '#f4f2ee', tooth: '#f6f3ec', mouth: '#5c1418', gem: '#e0a030', horn: '#f4b41c', leaf: '#ccf050', seed: '#f4ac1c', nose: '#c4c6c8', base: '#d42420', pupil: '#d83028', tongue: '#d02c20', lid: '#24508c', stud: '#24508c', lip: '#e07c1c', ruffle: '#e8501c', ring: '#ee8420', plate: '#ee8420', scale: '#e89428', collar: '#1c9c74', tail: '#d81c24', bubble: '#c4dce8' },
  shapes: {
    lion: { map: a5MoonLion, of: (name, at) => at === 1 || at === 2 || at === 3 },
    bunny: { map: a5MoonRabbit, of: (name, at) => at === 6 },
    tulip: { map: a5MoonTulip, of: (name, at) => at === 7 },
    rainbow: { map: a5MoonNiji, of: (name, at) => at === 9 },
    lantern: { map: a5MoonCarp, of: (name, at) => at === 11 || at === 12, step: 0.4 },
    carp: { map: fullmoonCarp, of: (name, at) => /Lantern/.test(name) && at !== 11 && at !== 12, step: 0.4 },
    rabbit: { map: fullmoonRabbit, of: (name) => /^Usa /.test(name) },
    peach: { map: fullmoonPeach, of: (name) => /^Momo/.test(name) },
    peony: { map: fullmoonPeony, of: (name) => /^Kaou/.test(name) },
  },
});

// --- Jelly Key: Decade of Artistry -------------------------------------------------------------------------
// Three birthday cakes, each cast twice. The first is a square sponge with a small face on its front, two round feet, thick
// glossy icing running down the corners and a cherry in a hollow on top.

const DECADE_EDGE = [-1.2, 0.3, -0.98, 0.04, -0.84, 0.06, -0.76, 0.36, -0.62, 0.4, -0.5, 0.7, -0.26, 0.76, 0.06, 0.7, 0.34, 0.8, 0.56, 0.72, 0.68, 0.36, 0.74, 0.04, 1.2, 0.02];

/** The height a row of points has at t. */
const decadeAt = (t, p) => { let i = 2; while (i < p.length - 2 && t > p[i]) i += 2; const k = clamp((t - p[i - 2]) / (p[i] - p[i - 2])); return lerp(p[i - 1], p[i + 1], k * k * (3 - 2 * k)); };

const decadeSlice = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const front = 0.64 * z - 0.77 * y, sponge = smax(cap(x, y, z, 0.78, 0.14, 0, 1.0), front - 0.85, 0.1);
  if (sponge > 1.2) return sponge - 1.05;
  add(sponge, 1);
  // Icing: a second skin over the sponge that ends in drips; it pools where the long ones reach the desk.
  const low = y < 0 && -y > ax - 0.1 ? decadeAt(x, DECADE_EDGE) : 0.3 + 0.16 * sin(y * 5 + 1.4 * sign(x)) + 0.08 * sin(y * 11);
  const top = smin(cap(x, y, z, 0.8, 0.26, 0, 1.12), hypot(max(rect(x, y, 0.66, 0.66, 0.36), 0) * 1, z - 0.98) - 0.2, 0.1) - 0.07, skin = smax(top, front - 0.905, 0.16);
  add(smax(skin, (low - z) * 0.72, 0.1), 0);
  melt(smax(min(egg(x - 0.83, y + 0.9, z - 0.02, 0.23, 0.17, 0.13), egg(x + 0.89, y + 0.89, z - 0.02, 0.17, 0.15, 0.12)), -z, 0.02), 0.08, 0);
  // The hollow, a ring of lighter cream in it, and the cherry.
  if (z > 0.7) {
    carve(egg(x, y - 0.12, z - 1.3, 0.68, 0.62, 0.36), 0.12, 0);
    add(egg(x, y - 0.1, z - 0.98, 0.5, 0.46, 0.1), 1);
    add(ball(x, y - 0.14, z - 1.36, 0.45), 2);
    melt(limb(x, y, z, 0.02, 0.16, 1.72, 0.1, 0.22, 1.88, 0.12, 0.02), 0.18, 2);
  }
  if (n > 0 && y < -0.4) {
    // The face, and a row of toes between the feet.
    raise(disc(ax - 0.27, v + 0.56, 0.105, 0.105), 0.03, 3, 0.03);
    raise(disc(ax - 0.45, v + 0.66, 0.1, 0.06), 0.015, 4, 0.02);
    if (dist() < 0.03) paint(disc(x, v + 0.64, 0.1, 0.055), 5);
    add(smax(egg(every(x, 3, 0.26), y + 1.0, z - 0.06, 0.15, 0.1, 0.12), -z, 0.02), 6);
    const e = ax - 0.6, f = v + 0.98, r = hypot(e, f), m = x < 0 ? 7 : 9;
    add(smax(r - 0.2, abs(n - 0.36) - 0.1, 0.07), m);
    if (r < 0.12 && n > 0.36) { carve(max(r - 0.1, 0.43 - n), 0.02, m + 1); }
  }
  return max(dist(), -z);
};

// The second is a present: a stitched box with the lid pushed open by a hand with a grin across its palm, white balloons
// and dabs of cream squeezed out round it, a ribbon tied over the lid.

const DECADE_CREAM = [[-0.9, 0.02, 0.32, 0.19], [-0.62, 0.3, 0.2, 0.17], [0.72, -0.3, 0.44, 0.13], [0.84, -0.06, 0.36, 0.16], [0.72, 0.16, 0.36, 0.14], [0.92, 0.2, 0.2, 0.16], [0.64, -0.52, 0.46, 0.12]];

const decadeGift = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const t = ax > abs(y) ? y : x, run = t * 4.2 - floor(t * 4.2) < 0.62;
  add(cap(x, y, z, 0.98, 0.02, 0, 0.48), 0);
  if (dist() > 1.4) return dist() - 1.25;
  if (dist() < 0.05) { if (run && z < 0.46 && abs(abs(z - 0.25) - 0.135) < 0.032) { paint(-1, 11); swell(0.015); } else if (z < 0.44) swell(0.03 * noise(x * 9, y * 9, z * 9, 5) - 0.015); }
  add(cap(x, y, z, 0.86, 0.1, 0, 0.54), 18);
  // The hand: palm, thumb and four fingers with slits between them.
  if (n > -0.2) {
    const h = smin(rect(x - 0.02, v + 0.04, 0.55, 0.66, 0.14), line(x, v, -0.42, -0.24, -0.74, 0.14, 0.13), 0.1);
    add(smax(h, abs(n - 0.44) - 0.13, 0.05), 15);
    if (n > 0.4) {
      if (v > 0.1) carve(max(line(every(x - 0.02, 3, 0.29), v, 0, 0.26, 0, 0.7, 0.036), 0.46 - n), 0.02, 18);
      const q = v + 0.16 - 0.1 * (x - 0.02) ** 2, s = max(disc(x - 0.02, v + 0.16, 0.38, 0.34), q);
      if (s < 0.1) carve(max(s, 0.49 - n), 0.03, 16);
    }
    // Balloon figures and blobs.
    const o = disc(x + 0.86, v + 0.32, 0.13, 0.22);
    add(hypot(o, n - 0.46) - 0.095, 17);
    for (const [a, b, c, r] of DECADE_CREAM) add(ball(x - a, v - b, n - c, r), 17);
  }
  // The lid, hinged at the back: d runs down it to the front, m out of it, tipped a little to the right.
  if (z > 0.6) {
    const lx = x + 0.12 * (z - 1.2), lz = z - 1.16 + 0.1 * x, ly = y - 0.46, d = -ly * 0.86 + lz * 0.5, m = ly * 0.5 + lz * 0.86, al = abs(lx);
    const lid = box(lx, d, m, 0.96, 0.56, 0.17, 0.04);
    add(lid, 12);
    if (lid < 0.05) { const w = al > 0.93 ? d : lx, k = w * 4.2 + 0.3; if (k - floor(k) < 0.62 && abs(abs(m) - 0.095) < 0.032 && (d > 0.5 || al > 0.9)) { paint(-1, 13); swell(0.012); } else swell(0.03 * noise(x * 9, y * 9, z * 9, 5) - 0.015); }
    // Ribbon and bow.
    add(box(lx + 0.24, d, m, 0.17, 0.62, 0.23, 0.07) + 0.014 * cos(lx * 40), 14);
    add(box(lx - 0.88, d + 0.06, m, 0.13, 0.62, 0.23, 0.07), 14);
    const bx = lx + 0.2, bd = d - 0.14;
    add(egg(bx, bd, m - 0.28, 0.17, 0.2, 0.14), 14);
    add(egg(bx - 0.42, bd + 0.06, m - 0.32, 0.4, 0.22, 0.17), 14);
    add(egg(bx + 0.38, bd + 0.02, m - 0.3, 0.32, 0.2, 0.15), 14);
    if (material() === 14 && dist() < 0.04 && m > 0.24) swell(-0.02 * abs(cos((abs(bx) * 0.4 + bd * 1.6) * 16)) ** 6);
  }
  return max(dist(), -z);
};

// The third is a round cake with a hand throwing the horns and laughing, the maker's name in cream round its front, a string
// of pearls at the foot, and candles in the shape of a one and a nought.

const DECADE_LETTERS = [
  [1, 1, 1, -0.6, 0.5, -1, 0, -0.6], [1, 1, 0, 1, 0, -1, 1, -1, 0, -1, 0, 0, 0.8, 0], [0, 1, 0, -1, 1, -1], [0, 1, 0, -1, 1, -1],
  [0, 1, 0.5, 0, 1, 1, 0.5, 0, 0.5, -1], [0, 1, 0, -1, 0, 0, 1, 1, 0, 0, 1, -1], [1, 1, 0, 1, 0, -1, 1, -1, 0, -1, 0, 0, 0.8, 0], [0, 1, 0.5, 0, 1, 1, 0.5, 0, 0.5, -1],
];

const decadeHorns = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Cake, icing with a wavy hem, pearls.
  const t = ax > abs(y) ? y : x, dome = smax(smin(cap(x, y, z, 0.84, 0.5, 0, 0.94), egg(x, y, z - 0.38, 1.02, 1.02, 0.66), 0.1), -z, 0.03);
  add(dome, 1);
  if (dist() > 1.3) return dist() - 1.15;
  add(smax(dome - 0.055, (0.46 + 0.08 * sin(t * 6.4 + 0.8) - z) * 0.8, 0.09), 0);
  const pa = atan2(x, -y), i = round(pa / (PI / 11)), pb = i * PI / 11, pr = 1.03 / (sin(pb) ** 4 + cos(pb) ** 4) ** 0.25;
  add(egg((x - pr * sin(pb)) * cos(pb) + (y + pr * cos(pb)) * sin(pb), (x - pr * sin(pb)) * sin(pb) - (y + pr * cos(pb)) * cos(pb), z - 0.15, 0.175, 0.15, 0.155), i & 1 ? 20 : 19);
  if (n > -0.3) {
    // The hand: palm, thumb, first and last fingers up, two folded down.
    const hx = (x - 0.02) / 1.14, hv = (v - 0.08) / 1.14;
    let h = smin(rect(hx, hv - 0.26, 0.42, 0.44, 0.34), line(hx, hv, -0.3, 0.2, -0.56, 0.6, 0.13), 0.12);
    h = smin(smin(h, line(hx, hv, -0.22, 0.5, -0.24, 1.06, 0.125), 0.05), line(hx, hv, 0.36, 0.5, 0.44, 0.93, 0.125), 0.06);
    add(smax(h, abs(n - 0.4) - 0.16, 0.09), 15);
    add(min(egg(hx - 0.0, hv - 0.68, n - 0.52, 0.13, 0.16, 0.14), egg(hx - 0.23, hv - 0.68, n - 0.52, 0.12, 0.16, 0.14)), 15);
    if (n > 0.36) {
      const m = max(disc(hx, hv - 0.32, 0.34, 0.32), hv - 0.32 - 0.24 * hx * hx);
      if (m < 0.15) {
        carve(max(m, 0.46 - n), 0.03, 16);
        add(smax(max(m + 0.05, 0.2 - hv + 0.2 * hx * hx), n - 0.55, 0.03), 3);
        add(egg(hx + 0.0, hv - 0.1, n - 0.48, 0.17, 0.08, 0.06), 17);
      }
      if (line(abs(hx - 0.01), hv, 0.08, 0.43, 0.2, 0.47, 0.03) < 0) paint(-1, 3);
    }
    // Pearls beside the palm, a bow under it.
    add(egg(ax - 0.68 - 0.1 * (v + 0.1), every(v - 0.12, 3, 0.19), n - 0.46 + 0.1 * ax, 0.13, 0.095, 0.1), 19);
    if (abs(hx) < 0.4 && v < 0) raise(min(max(disc(abs(hx) - 0.13, hv + 0.27, 0.14, 0.1), abs(hv + 0.27) - 0.05 - 0.4 * abs(hx)), disc(hx, hv + 0.27, 0.05)), 0.09, 23, 0.05);
    // The name.
    if (v < 0 && n > 0.1 && dist() < 0.2) {
      let d = 9, m = 0;
      const k = clamp(round((x + 0.0) / 0.222 + 3.5), 0, 7);
      for (let j = max(0, k - 1); j <= min(7, k + 1); j++) {
        const cx = (j - 3.5) * 0.222, tilt = -0.36 * cx, u = x - cx, w = v + 0.52 - 0.2 * cx * cx, p = (u + w * tilt * -1) / 0.085 / 2 + 0.5, q = (w - u * -tilt) / 0.115, L = DECADE_LETTERS[j];
        for (let e = 2; e < L.length; e += 2) { const g = line(p * 0.15, q * 0.115, L[e - 2] * 0.15, L[e - 1] * 0.115, L[e] * 0.15, L[e + 1] * 0.115, 0.034); if (g < d) { d = g; m = j === 1 || j === 3 || j === 5 ? 22 : 21; } }
      }
      raise(d, 0.06, m, 0.03);
    }
  }
  if (z > 0.7) {
    // The candles, bent like balloons, a flame on each.
    add(tube(x, y, z, [-1.0, 0.36, 1.02, 0.11, -0.82, 0.42, 1.28, 0.14, -0.7, 0.4, 0.82, 0.14]), 24);
    add(hypot(disc(x - 0.8, v - 0.68, 0.14, 0.23), n - 0.12) - 0.09, 24);
    add(limb(x, y, z, -0.8, 0.44, 1.5, -0.76, 0.46, 1.74, 0.1, 0.015), 25);
    add(limb(x, v, n, 0.8, 0.99, 0.12, 0.82, 1.18, 0.12, 0.1, 0.015), 25);
  }
  return max(dist(), -z);
};

model('5d5331e', 'Jelly Key', 'Decade of Artistry artisan keycaps (2025/06/17)', 'body cake cherry eye cheek mouth toe foot heel boot sole stitch lid thread ribbon hand grin cream inside pearl bead text letter bow candle flame', {
  toe: 'cake', foot: 'cake', boot: 'toe', stitch: 'lid', thread: 'body', bead: 'pearl', letter: 'text', text: 'pearl', bow: 'pearl', flame: 'pearl', cream: 'pearl', grin: 'hand',
}, decadeSlice, { name: 'Decade of Artistry', step: 0.6,
  defaults: { eye: '#f4f1ea', cake: '#f8f0e4', cherry: '#ec6466', cheek: '#f4b0ac', mouth: '#f0d8b8', toe: '#f08c3c', foot: '#f8f0e4', heel: '#f4a824', boot: '#f07c20', sole: '#cc2c20', lid: '#f0ece4', stitch: '#f0ece4', ribbon: '#d01c24', hand: '#e02428', grin: '#a01418', inside: '#3a1c1c', candle: '#1e1c22', cream: '#f4ecd8', pearl: '#f4ecd8', bead: '#f4ecd8', text: '#f4ecd8', letter: '#f4ecd8', bow: '#f4ecd8', flame: '#f4ecd8' },
  shapes: {
    gift: { map: decadeGift, of: (name) => /Cream Box|Ribbon Wish/.test(name) },
    horns: { map: decadeHorns, of: (name) => /Twilight Cake|Jelly Anthem/.test(name) },
  },
});

// --- Jelly Key: Midnight Mischief / Happy Halloween --------------------------------------------------------
// Four of these are a teapot made from a pumpkin: stones set in its ribs, a wilted flower for a lid, a curled handle, a spout,
// and a skirt of leaves with dark tips.

// Three of the pots are rounder: a fatter pumpkin with larger stones, a smaller lid with a fluted stalk, seams on the leaves.
const a5Pot = (x, y, z) => mischiefPot(x, y, z, true);
const mischiefPot = (x, y, z, fat = false) => {
  const r = hypot(x, y), sq = square(x, y), a0 = atan2(x, -y);
  begin();
  // Foot and leaves in two rows.
  add(cap(x / 0.9, y / 0.9, z, 0.8, 0.3, 0, 0.4) * 0.9, 6);
  const far = egg(r, 0, z - 0.6, 1.24, 1.24, 0.9);
  if (far > 1.0) return far * 0.8 - 0.2;
  for (let j = 0; j < 2; j++) {
    const s = PI / 6, i = round(a0 / s + j * 0.5) - j * 0.5, b = a0 - i * s, R = 0.5 * r + 0.5 * sq, p = R * cos(b) - 0.9 + 0.08 * j, q = R * sin(b), h = z - 0.24 - 0.12 * j;
    const u = p * 0.86 - h * 0.51, w = p * 0.51 + h * 0.86, d = egg(u, q, w, 0.32 - 0.04 * j, 0.215, 0.16);
    add(d, u + 0.6 * q * q > 0.15 ? 8 : 7);
    if (abs(u + 0.6 * q * q - 0.15) < (fat ? 0.035 : 0.02) && dist() < 0.04) { swell(-0.03); if (fat) paint(-1, 32); }
    if (fat && dist() < 0.04 && d < 0.04 && abs(u + 0.6 * q * q + 0.06) < 0.022) paint(-1, 32);
  }
  // Twelve ribs, every second one in the other color.
  const k = a0 / (PI / 6), i = round(k), b = (k - i) * PI / 6, g = abs(k - i) * 2;
  const pump = (fat ? egg(r, 0, z - 0.76, 1.0, 1.0, 0.56) : egg(r, 0, z - 0.72, 0.93, 0.93, 0.5)) + 0.1 * g ** 3 * smooth(0.1, 0.6, r) - 0.02;
  add(pump * 0.8, i & 1 ? 1 : 0);
  if (dist() < 0.05 && pump < 0.06) swell(0.018 * noise(a0 * 26, z * 4, 1, 6) - 0.01);
  // Stones, longer than wide, in a raised rim.
  if (fat) {
    const e = r * sin(b), f = r * cos(b) - 0.94, t = f * 0.42 - (z - 0.86) * 0.9, o = f * 0.9 + (z - 0.86) * 0.42;
    add(hypot(disc(e, t, 0.125, 0.19), o) - 0.045, i & 1 ? 1 : 0);
    add(egg(e, t, o, 0.125, 0.19, 0.09), 5);
    if (material() < 2 && dist() < 0.04 && noise(a0 * 26, z * 2.2, r * 2.2, 6) > 0.63) paint(-1, 33);
  } else {
  const e = r * sin(b), f = r * cos(b) - 0.83, t = f * 0.62 - (z - 0.92) * 0.78, o = f * 0.78 + (z - 0.92) * 0.62;
  add(hypot(disc(e, t, 0.115, 0.18), o) - 0.045, i & 1 ? 1 : 0);
  add(egg(e, t, o + 0.0, 0.115, 0.175, 0.08), 5);
  }
  if (fat) {
    if (z > 0.9) {
      const lf = sqrt(abs(cos(a0 * 5.5))), lr = 0.46 + 0.13 * lf, st = hypot(x - 0.03, y - 0.1 * (z - 1.2));
      add(smax(egg(r, 0, z - 0.78, 1.04, 1.04, 0.6) - 0.03 - 0.09 * lf * smooth(0.1, 0.35, r), (r - lr) * 0.9, 0.12) * 0.7, 2);
      add(smax(smin(st - 0.17 - 0.03 * cos(a0 * 9), hypot(max(r - 0.08, 0), z - 1.3) - 0.17, 0.12), z - 1.66 + 0.1 * x, 0.04) * 0.85, 3);
      if (material() === 3 && dist() < 0.04 && cos(a0 * 9) < -0.6 && z < 1.62) paint(-1, 4);
    }
    if (x < -0.4) { const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S; add(coil(-(x + 0.9), v - 0.6, n - 0.2, 0.25, 1.5, 0.075, 0.25), 3); add(limb(x, v, n, -1.08, 0.44, 0.18, -0.92, 0.06, 0.0, 0.08, 0.11), 3); }
    if (x > 0.5) { add(tube(x, y, z, [0.86, 0.2, 0.86, 0.16, 1.0, 0.24, 1.0, 0.15, 1.0, 0.28, 1.18, 0.1, 1.07, 0.28, 1.34, 0.12]), 3); carve(limb(x, y, z, 1.09, 0.27, 1.4, 1.13, 0.25, 1.7, 0.07, 0.1), 0.02, 4); }
    return max(dist(), -z);
  }
  if (z > 0.9) {
    // The lid: folded petals that hang down round a fluted stalk.
    const lf = sqrt(abs(cos(a0 * 5.5))), lr = 0.5 + 0.13 * lf, st = hypot(x, y - 0.12 * (z - 1.2));
    add(smax(egg(r, 0, z - 0.76, 0.96, 0.96, 0.53) - 0.02 - 0.09 * lf * smooth(0.1, 0.35, r), (r - lr) * 0.9, 0.12) * 0.7, 2);
    add(smax(smin(st - 0.16 - 0.025 * cos(a0 * 8), hypot(max(r - 0.08, 0), z - 1.26) - 0.2, 0.14), z - 1.56 + 0.14 * x, 0.05) * 0.85, z > 1.54 - 0.14 * x && st < 0.12 ? 6 : 2);
  }
  // Handle and spout.
  if (x < -0.4) { const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S; add(coil(-(x + 0.88), v - 0.66, n - 0.12, 0.27, 1.5, 0.08, 0.25), 3); add(limb(x, v, n, -1.08, 0.5, 0.1, -0.86, 0.16, -0.02, 0.08, 0.1), 3); }
  if (x > 0.5) {
    add(tube(x, y, z, [0.78, 0.3, 0.8, 0.2, 0.94, 0.36, 1.0, 0.17, 0.96, 0.42, 1.28, 0.1, 1.02, 0.42, 1.48, 0.12]), 3);
    carve(limb(x, y, z, 1.04, 0.41, 1.54, 1.07, 0.38, 1.8, 0.07, 0.1), 0.02, 4);
  }
  return max(dist(), -z);
};

// Two are a stoppered flask: thick clear glass, square at the foot, half full of curling slime, and a skull afloat in it with
// the bones of its hands beside it.
const mischiefFlask = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, r = hypot(x, y);
  begin();
  const h = clamp(z / 1.3), w = 1.03 - 0.58 * h * h, side = rect(x, y, w, w, 0.56 * w) * 0.84;
  const glass = smax(smax(side, z - 1.36, 0.4), 0.03 - z, 0.12);
  add(glass, 0);
  if (dist() > 1.0) return dist() - 0.8;
  if (z > 1.0) {
    // Neck, lip and a crumbling cork.
    add(smax(r - 0.3, z - 1.6, 0.04), 0);
    add(hypot(max(r - 0.28, 0), z - 1.56) - 0.11, 0);
    const c = smax(r - 0.29, abs(z - 1.8) - 0.22, 0.1);
    add(c, 9);
    if (c < 0.06 && material() === 9) { const q = noise(x * 6, y * 6, z * 6, 8); swell(0.05 * q - 0.03); if (q < 0.36) paint(-1, 10); }
  }
  if (glass < 0.3 && z < 1.0) {
    // Slime up to a wavy line, its curls pressed against the glass.
    const side = ax > abs(y), t = side ? y : x;
    add(max(glass - 0.015, z - 0.74 - 0.05 * sin(t * 5 + 1), 0.2 - z), 11);
    const front = n > 0 && -y > x * 0.7, o = glass - 0.02;
    if (front) add(min(coil(x + 0.56, v + 0.66, o, 0.24, 1.4, 0.065, 0.3), coil(0.26 - x, v + 0.7, o, 0.27, 1.5, 0.07, 0.1), coil(x + 0.12, v + 0.86, o, 0.15, 1.1, 0.055, 0.6)), 12);
    else if (x > 0.5) add(min(coil(y + 0.36, z - 0.56, o, 0.22, 1.3, 0.06, 0.4), coil(0.3 - y, z - 0.5, o, 0.22, 1.3, 0.06, 0.1)), 12);
  }
  if (n > 0 && v > -0.6) {
    // The skull, turned to the left: its brow runs back to the right, the jaw hangs open over the slime.
    const p = (x + 0.02) / 1.2, q = (v - 0.02) / 1.2, o = glass + 0.02;
    add(egg(p - 0.08, q - 0.12, o + 0.1, 0.52, 0.34, 0.24), 13);
    melt(egg(p + 0.26, q + 0.04, o, 0.25, 0.2, 0.16), 0.08, 13);
    melt(box(p + 0.27, q + 0.24, o, 0.18, 0.12, 0.13, 0.05), 0.05, 13);
    carve(egg(p + 0.36, q - 0.08, o - 0.16, 0.1, 0.11, 0.14), 0.03, 14);
    carve(egg(p + 0.02, q - 0.05, o - 0.18, 0.15, 0.16, 0.18), 0.03, 14);
    carve(egg(p + 0.24, q + 0.07, o - 0.17, 0.035, 0.05, 0.1), 0.01, 14);
    if (dist() < 0.05 && material() === 13 && q < -0.14 && p < -0.06) { if (abs(q + 0.25) < 0.022 || (abs(every(p + 0.27, 4, 0.095)) < 0.016 && abs(q + 0.25) < 0.1)) { paint(-1, 14); swell(-0.02); } }
    // Hand bones to the right of it and under the chin, a wisp of slime curling up between.
    add(min(limb(x, v, o, 0.2, -0.3, 0.02, 0.52, -0.18, 0.02, 0.065), ball(x - 0.2, abs(v + 0.3) - 0.06, o - 0.02, 0.08), ball(x - 0.54, abs(v + 0.18) - 0.06, o - 0.02, 0.08)), 13);
    add(egg(every(x + 0.62, 3, 0.12), v + 0.4, o - 0.02, 0.055, 0.1, 0.06), 13);
    add(tube(x, v, o, [0.3, -0.5, 0.02, 0.1, 0.62, -0.32, 0.02, 0.09, 0.66, 0.0, 0.02, 0.08, 0.52, 0.08, 0.02, 0.06]), 12);
  }
  return max(dist(), -z);
};

// Two are a cat dressed as a ghost: the sheet falls in folds to the ground, one great eye fills the skull mask, the tongue
// hangs out below its teeth, and both paws are up with the pads showing.
const MISCHIEF_MASK = [0, 0.98, 0.34, 0.95, 0.66, 0.78, 0.84, 0.5, 0.82, 0.24, 0.66, 0.08, 0.5, 0.06, 0.46, -0.1, 0.38, -0.17, 0, -0.2];

const mischiefCat = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const fold = z < 0.6 ? 0.05 * cos((ax > abs(y) ? y : x) * 8.5) * smooth(0.6, 0.05, z) : 0;
  add(smax(smin(wedge(x, y, z, 0.8, 0.5, 1.34, 0.32, 0.4), egg(x, v - 0.44, n - 0.02, 0.92, 0.7, 0.5), 0.2) - fold, -z, 0.04) * 0.92, 0);
  if (dist() > 1.0) return dist() - 0.8;
  melt(egg(ax - 0.76, v + 0.2, n - 0.02, 0.36, 0.5, 0.44), 0.14, 0);
  pointEar(ax, y, z, 0.6, 0.5, 1.28, 0.3, 0.46, 0.12, 15, 16);
  if (n > 0) {
    const m = poly(ax, v, MISCHIEF_MASK) - 0.02;
    if (m < 0.2) {
      raise(m, 0.07, 17, 0.07);
      // Slits between the teeth, whisker marks on the cheeks.
      if (dist() < 0.05 && material() === 17) {
        if (ax < 0.4 && v < 0.06 && abs(every(x, 2, 0.26)) < 0.028) { paint(-1, 21); swell(-0.03); }
        paint(min(line(ax, v, 0.56, 0.34, 0.6, 0.22, 0.026), line(ax, v, 0.65, 0.36, 0.69, 0.24, 0.026), line(ax, v, 0.74, 0.38, 0.77, 0.28, 0.024)), 22);
      }
      // The eye: an almond ring, the iris, a slit pupil.
      const f = v - 0.56, d = disc(x, f + 0.1 * x * x, 0.44, 0.27);
      raise(d, 0.06, 18, 0.05);
      const i = disc(x, f + 0.06 * x * x, 0.33, 0.2);
      if (i < 0.1) { raise(i, 0.05, 19, 0.06); if (dist() < 0.05 && material() === 19) { paint(disc(x, f, 0.075, 0.185), 20); paint(min(disc(x + 0.14, f - 0.08, 0.05), disc(x - 0.12, f + 0.1, 0.035)), 23); } }
    }
    add(smax(tube(x, v, n, [0, -0.12, 0.5, 0.15, 0, -0.34, 0.56, 0.165]), 0.3 - n, 0.03), 24);
    if (material() === 24 && abs(x) < 0.025 && v > -0.4) swell(-0.02);
    // Arms and paws.
    melt(egg(ax - 0.7, v + 0.28, n - 0.36, 0.25, 0.25, 0.22), 0.06, 0);
    if (n > 0.4) {
      const px = ax - 0.68, pv = v + 0.27, near = min(disc(px, pv + 0.07, 0.1, 0.08), disc(abs(px) - 0.055, pv - 0.09, 0.045, 0.06), disc(abs(px) - 0.15, pv - 0.03, 0.04, 0.055));
      if (near < 0.1) raise(near, 0.02, 25, 0.02);
    }
  }
  return max(dist(), -z);
};

// Three are a pumpkin broken open: ribs rise to a torn lip in front, the back stands up over it like a hood, and in the slime
// between them lie a small horned skull, two bones and an eyeball. Vines are wound round the foot.
const MISCHIEF_VINES = [
  [-0.94, 0.1, 0.5, 0.1, -0.96, -0.4, 0.34, 0.12, -0.7, -0.8, 0.14, 0.13, -0.1, -0.94, 0.24, 0.12, 0.5, -0.92, 0.12, 0.13, 0.86, -0.7, 0.3, 0.12, 1.0, -0.1, 0.5, 0.13, 0.94, 0.42, 0.74, 0.14, 0.7, 0.76, 1.0, 0.11],
  [-1.0, 0.24, 0.3, 0.11, -0.98, -0.3, 0.14, 0.13, -0.6, -0.9, 0.32, 0.1, 0.1, -0.94, 0.1, 0.11, 0.66, -0.88, 0.3, 0.1, 0.98, -0.4, 0.2, 0.13, 1.0, 0.24, 0.42, 0.13, 0.86, 0.7, 0.6, 0.12],
];

const mischiefHusk = (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, r = hypot(x, y), a = atan2(x, -y);
  begin();
  const far = egg(r, 0, z - 0.68, 1.06, 1.06, 0.78);
  if (far > 0.8) return far * 0.8 - 0.3;
  const k = a / (PI / 7), g = abs(k - round(k)) * 2;
  add((egg(r, 0, z - 0.68, 1.0, 1.0, 0.78) + 0.09 * g ** 3) * 0.8, 0);
  if (dist() < 0.06) { const q = noise(a * 24, z * 3, 2, 4); swell(0.03 * q - 0.015); if (q > 0.62) paint(-1, 1); }
  // The hole, its edge torn where the ribs end; behind it the shell curls over like a hood.
  carve((egg(x + 0.14, y + 0.02, z - 1.3, 0.76, 0.66, 0.56) + 0.05 * cos(a * 14)) * 0.8, 0.05, 26);
  add(smax(egg(x + 0.08, y - 0.06, z - 0.7, 0.8, 0.76, 0.24) + 0.02 * sin(x * 9) * sin(y * 8), r - 0.86, 0.05), 26);
  if (z > 0.8 && y > -0.2) {
    const h = egg(x - 0.12, y - 0.2, z - 0.84, 0.92, 0.84, 0.78), b = atan2(x - 0.1, z - 0.8), lip = -y * 0.8 - 0.6 * x + 0.34 + 0.05 * abs(sin(b * 9));
    add(smax(max(abs(h + 0.06) - 0.07 + 0.02 * cos(b * 18), 0.94 - z), lip, 0.05) * 0.8, 0);
    if (material() === 0 && dist() < 0.05 && abs(cos(b * 27)) < 0.3) paint(-1, 1);
  }
  if (n > 0 && z > 0.6 && r < 0.95) {
    // Skull, horns, sockets.
    const p = x + 0.02, q = v - 0.42;
    add(egg(p, q, n - 0.44, 0.31, 0.28, 0.28), 13);
    melt(box(p, q + 0.24, n - 0.48, 0.17, 0.11, 0.16, 0.06), 0.06, 13);
    const s = min(disc(abs(p) - 0.13, q + 0.03, 0.09, 0.1), disc(p, q + 0.15, 0.03, 0.04));
    if (s < 0.1 && n > 0.5) { if (s < 0) { paint(-1, 14); swell(-0.04 * smooth(0, -0.04, s)); } if (abs(every(p, 4, 0.08)) < 0.012 && q < -0.25) paint(-1, 14); }
    add(limb(abs(p), q, n, 0.15, 0.2, 0.48, 0.23, 0.36, 0.52, 0.09, 0.03), 27);
    // Bones, eyeball.
    add(min(limb(x, v, n, -0.32, 0.04, 0.48, 0.06, -0.02, 0.54, 0.06), ball(x + 0.34, abs(v - 0.05) - 0.06, n - 0.48, 0.075), ball(x - 0.09, abs(v + 0.02) - 0.06, n - 0.54, 0.075)), 28);
    add(min(limb(x, v, n, -0.52, 0.22, 0.3, -0.48, 0.44, 0.28, 0.055), ball(abs(x + 0.53) - 0.055, v - 0.2, n - 0.32, 0.07), ball(abs(x + 0.47) - 0.055, v - 0.46, n - 0.28, 0.07)), 29);
    const ex = x - 0.37, ev = v - 0.15;
    add(ball(ex, ev, n - 0.6, 0.18), 23);
    if (material() === 23) { const ed = hypot(ex + 0.05, ev + 0.03); if (ed < 0.055) paint(-1, 20); else if (ed < 0.115) paint(-1, 19); }
  }
  if (z < 1.2 && r > 0.7) {
    // Vines, ridged like rope, with a curl at the front and leaves at the corners.
    let d = 9; for (const l of MISCHIEF_VINES) d = min(d, tube(x, y, z, l));
    d = min(d, coil(x - 0.42, z - 0.36, y + 0.98 - 0.2 * z, 0.2, 1.2, 0.07, 0.2), coil(x + 0.96, y - 0.1, z - 0.42, 0.17, 1.2, 0.06, 0.6));
    add(d + (d < 0.06 ? 0.022 * sin(x * 22 + y * 17 + z * 34) : 0), 30);
    for (const [lx, ly, lz, s] of [[0.84, -0.62, 0.66, 1], [-0.72, -0.9, 0.26, -1], [0.06, -1.04, 0.16, 1]]) {
      const p = x - lx, q = (y - ly) * 0.6 + (z - lz) * 0.8, o = (z - lz) * 0.6 - (y - ly) * 0.8, u = p * 0.8 - s * q * 0.6, w = q * 0.8 + s * p * 0.6;
      add(egg(u, w, o - 0.04 - abs(u) * 0.2, 0.12, 0.21, 0.045) + 0.01 * cos(w * 34), 31);
    }
  }
  return max(dist(), -z);
};

// Bone Jar: the skull is large and grins straight out of the front, a hand of bones clutches at the glass below it, and the
// violet slime is full of flecks.
const a5Jar = (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S, r = hypot(x, y);
  begin();
  const h = clamp(z / 1.3), w = 1.03 - 0.56 * h * h, side = rect(x, y, w, w, 0.56 * w) * 0.84;
  const glass = smax(smax(side, z - 1.36, 0.4), 0.03 - z, 0.12);
  add(glass, 0);
  if (dist() > 1.0) return dist() - 0.8;
  if (z > 1.0) {
    add(smax(r - 0.3, z - 1.5, 0.04), 0);
    add(hypot(max(r - 0.28, 0), z - 1.46) - 0.1, 0);
    // The cork swells over the lip like a crust of bread.
    const c = min(smax(r - 0.29, abs(z - 1.58) - 0.14, 0.04), egg(r, 0, z - 1.74, 0.4, 0.4, 0.17));
    add(c, 9);
    if (c < 0.06 && material() === 9) { const q = noise(x * 6, y * 6, z * 6, 8); swell(0.06 * q - 0.03); if (q < 0.4) paint(-1, 10); }
  }
  const o = glass - 0.02;
  if (glass < 0.3 && z < 1.0) {
    const t = ax > abs(y) ? y : x, edge = 0.7 + 0.08 * sin(t * 5 + 1) + (ax > abs(y) ? 0.06 * x : 0);
    add(max(o, z - edge, 0.16 - z), 11);
    if (material() === 11 && dist() < 0.05) {
      const q = noise(x * 7, y * 7, z * 7, 4), k = sin(9 * noise(x * 1.8, y * 1.8, z * 1.8, 7) + 6 * z);
      if (abs(k) < 0.16) paint(-1, 12); if (q > 0.74) paint(-1, 33);
    }
  }
  if (y > 0.1 && z < 1.5) {
    // The back of the skull, close behind the glass, with the seam that runs down it.
    const p = x + 0.02, q = Z * S - y * C + 0.06, e = egg(p, q, o + 0.12, 0.5, 0.36, 0.28);
    add(e, 13);
    if (material() === 13 && e < 0.03) { const l = abs(p + 0.03 * sin(q * 34)); if (l < 0.022 && q < 0.16) { paint(-1, 14); swell(-0.012); } }
  }
  if (n > 0 && v > -0.75) {
    const p = x + 0.04, q = v - 0.0;
    add(egg(p, q - 0.06, o + 0.08, 0.6, 0.38, 0.3), 13);
    melt(box(p, q + 0.32, o + 0.02, 0.27, 0.15, 0.16, 0.08), 0.12, 13);
    melt(egg(abs(p) - 0.36, q + 0.12, o, 0.16, 0.12, 0.15), 0.06, 13);
    carve(egg((abs(p) - 0.26) * 0.96 - (q - 0.0) * 0.2, q - 0.0, o - 0.2, 0.17, 0.16, 0.18), 0.03, 14);
    carve(egg(p, q + 0.17, o - 0.16, 0.05, 0.07, 0.12), 0.01, 32);
    // The grin: two rows of teeth in a dark mouth.
    const m = q + 0.34 - 0.5 * p * p;
    if (dist() < 0.05 && material() === 13 && abs(m) < 0.12 && abs(p) < 0.32) { if (abs(m) > 0.095 || abs(m) < 0.02 || abs(every(p, 5, 0.12)) > 0.045 || abs(p) > 0.29) { paint(-1, 32); swell(-0.02); } }
    // Bones: a hand at the lower left, a joint at the upper right.
    add(min(limb(x, v, o, 0.56, 0.06, 0.02, 0.72, 0.22, 0.0, 0.06), ball(abs(x - 0.72 + 0.4 * (v - 0.2)) - 0.06, v - 0.24 - 0.0 * x, o, 0.08)), 13);
    add(egg(every(x + 0.5 - 0.3 * (v + 0.52), 4, 0.12), v + 0.54 - 0.3 * (x + 0.5), o - 0.02, 0.05, 0.13, 0.06), 13);
    add(egg(x + 0.6, v + 0.38, o, 0.16, 0.08, 0.06), 13);
  }
  return max(dist(), -z);
};

let a5P = 0, a5Q = 0, a5O = 0;
/** Turns a point to look along the way p out of the key, tipped up by t: a5P runs right, a5Q up, a5O out. */
const a5Aim = (x, y, z, p, t) => { const s = sin(p), c = cos(p), o = x * s - y * c; a5P = x * c + y * s; a5Q = z * cos(t) - o * sin(t); a5O = o * cos(t) + z * sin(t); };
/** A bone from a to b with a double knuckle at each end. */
const a5Bone = (x, y, z, ax, ay, az, bx, by, bz, r, m) => {
  const l = hypot(bx - ax, by - ay), dx = (bx - ax) / l, dy = (by - ay) / l, k = (x - ax) * dx + (y - ay) * dy, s = (y - ay) * dx - (x - ax) * dy, e = z - (k < l / 2 ? az : bz);
  add(min(limb(x, y, z, ax, ay, az, bx, by, bz, r), ball(abs(k - l / 2) - l / 2, abs(s) - r * 0.95, e, r * 1.25)), m);
};

// The ghoul and the toxic one are broken open much further: the front is torn down to half height, the back stands up like a hood
// that comes round on one side, and the slime spills over the lip.
const a5Husk = (toxic) => (x, y, z) => {
  const r = hypot(x, y), a = atan2(x, -y), to = toxic ? -0.35 : 0.4, t = x * sin(to) - y * cos(to);
  begin();
  const far = egg(r, 0, z - 0.72, 1.06, 1.06, 0.92);
  if (far > 0.8) return far * 0.8 - 0.3;
  const k = a / (PI / 7), g = abs(k - round(k)) * 2, lip = 0.95 - 0.22 * g ** 1.5 + 0.05 * sin(round(k) * 4.1), edge = 0.06 - 0.55 * (z - 1.05) + 0.05 * sin(z * 17) + 0.04 * sin(a * 11);
  const h = z > 0.78 ? egg(x, y, z - 0.78, 1.0, 1.0, 0.86) : egg(r, 0, z - 0.78, 1.0, 1.0, 0.94), e = h + 0.09 * g ** 3 * smooth(0.1, 0.5, r);
  add(smax(abs(e + 0.075) - 0.075, min(z - lip, t - edge), 0.05) * 0.75, 0);
  if (dist() < 0.06) { if (e < -0.09) paint(-1, 26); else { const q = noise(a * 24, z * 3, 2, 4); swell(0.03 * q - 0.015); if (q > 0.62) paint(-1, 1); } }
  // The slime, higher at the back, with drips over the lip.
  add(smax(e + 0.1, z - 0.82 - 0.12 * (0.4 - t) - 0.02 * sin(x * 9) * sin(y * 8), 0.05) * 0.8, 26);
  if (material() === 26 && dist() < 0.04 && noise(x * 8, y * 8, z * 8, 3) > 0.76) paint(-1, 33);
  if (y < 0 && z > 0.3 && r > 0.6) add(toxic ? min(tube(x, y, z, [0.04, -0.78, 0.88, 0.12, 0.05, -0.93, 0.82, 0.08, 0.05, -0.99, 0.64, 0.07]), tube(x, y, z, [-0.62, -0.5, 0.88, 0.12, -0.72, -0.62, 0.8, 0.08, -0.77, -0.67, 0.5, 0.06])) : min(tube(x, y, z, [0.2, -0.74, 0.86, 0.09, 0.22, -0.94, 0.78, 0.06, 0.23, -0.99, 0.45, 0.05]), tube(x, y, z, [-0.24, -0.74, 0.86, 0.1, -0.26, -0.93, 0.8, 0.06, -0.27, -0.97, 0.66, 0.05])), 26);
  if (z > 0.6 && r < 1) {
    // The skull with its ears, round sockets, a nose and a few teeth.
    if (toxic) a5Aim(x - 0.02, y - 0.02, z - 1.12, 0.0, 0.5); else a5Aim(x + 0.06, y - 0.0, z - 1.12, 0.3, 0.5);
    const u = a5P, q = a5Q, o = a5O, au = abs(u);
    if (hypot(u, q, o) < 0.75) {
      add(smin(egg(u, q, o, 0.41, 0.37, 0.36), box(u, q + 0.3, o - 0.1, 0.18, 0.1, 0.18, 0.06), 0.08), 13);
      if (material() === 13 && dist() < 0.05 && o > 0) {
        const s = min(disc(au - 0.18, q + 0.02, toxic ? 0.09 : 0.115, 0.125), max(au * 1.3 + q + 0.12, -0.24 - q));
        if (s < 0) { paint(-1, 14); swell(-0.03 * smooth(0, -0.04, s)); }
        if (q < -0.29 && abs(every(u, 4, 0.09)) < 0.015) paint(-1, toxic ? 14 : 26);
      }
      add(limb(au, q, o, 0.2, 0.26, 0.08, 0.27, 0.42, 0.1, 0.12, 0.05), 27);
    }
    if (toxic) { a5Bone(x, y, z, -0.48, -0.5, 1.0, -0.04, -0.6, 0.98, 0.065, 28); a5Bone(x, y, z, -0.56, -0.16, 1.04, -0.54, 0.16, 1.16, 0.065, 29); }
    else a5Bone(x, y, z, -0.58, -0.42, 1.0, -0.14, -0.62, 0.98, 0.07, 28);
    // The eyeball lies on its side, red at the back.
    const ex = x - (toxic ? 0.36 : 0.46), ey = y + (toxic ? 0.5 : 0.28), ez = z - 1.04;
    add(ball(ex, ey, ez, 0.2), 23);
    if (material() === 23 && dist() < 0.05) {
      const i = (ex * (toxic ? -0.6 : 0.5) - ey * 0.6 + ez * 0.6) / 0.2 / 1.0, j = ex * (toxic ? 0.8 : -0.8) - ey * 0.2 + ez * 0.4;
      if (i > 0.9) paint(-1, 20); else if (i > 0.62) paint(-1, 19); else if (j > 0.1 && noise(x * 16, y * 16, z * 16, 5) > 0.5) paint(-1, 16);
    }
  }
  if (z < 1.2 && r > 0.7) {
    let d = 9; for (const l of MISCHIEF_VINES) d = min(d, tube(x, y, z, l));
    d = min(d, coil(x - 0.2, z - 0.3, y + 1.0 - 0.2 * z, 0.23, 1.2, 0.075, 0.2), coil(x - 1.0, z - 0.62, y + 0.1, 0.2, 1.2, 0.07, 0.6), toxic ? 9 : tube(x, y, z, [-0.96, -0.3, 0.4, 0.13, -1.02, 0.04, 0.8, 0.13, -0.96, 0.32, 1.02, 0.12, -0.76, 0.6, 0.86, 0.1]));
    add(d + (d < 0.06 ? 0.025 * sin(x * 24 + y * 19 + z * 36) : 0), 30);
    for (const [lx, ly, lz, s] of [[0.84, -0.66, 0.5, 1], [-0.76, -0.86, 0.42, -1]]) {
      const p = x - lx, q = (y - ly) * 0.6 + (z - lz) * 0.8, o = (z - lz) * 0.6 - (y - ly) * 0.8, u = p * 0.8 - s * q * 0.6, w = q * 0.8 + s * p * 0.6;
      add(egg(u, w, o - 0.04 - abs(u) * 0.2, 0.15, 0.24, 0.05) + 0.01 * cos(w * 34), 31);
    }
  }
  return max(dist(), -z);
};

model('9f775a', 'Jelly Key', 'Midnight Mischief / Happy Halloween (2025/10/31)', 'body rib lid stem hole gem foot leaf tip cork crumb slime curl skull socket ear inner mask rim iris pupil tooth mark white tongue pad goo horn bone twig vine sprig edge speck', {
  edge: 'pupil', speck: 'curl',
  rib: 'body', stem: 'lid', hole: 'stem', tip: 'leaf', ear: 'body', curl: 'slime', rim: 'iris', mark: 'pupil', tooth: 'pupil', crumb: 'cork', horn: 'socket', bone: 'socket', twig: 'bone', sprig: 'vine', goo: 'slime',
}, mischiefPot, { name: 'Midnight Mischief / Happy Halloween', step: 0.6,
  defaults: { lid: '#50585c', stem: '#5c6468', hole: '#2c3032', tip: '#1c7c40', crumb: '#a86c38', curl: '#4c8c4c', goo: '#2c5c34', rim: '#ec3c1c', mark: '#1c1a20', tooth: '#1c1a20', horn: '#2c7cac', bone: '#2c9cd8', twig: '#58c42c', sprig: '#c0a034', foot: '#6c5038', skull: '#efe8d8', socket: '#3a3634', cork: '#d8a468', white: '#f4f1ea', pupil: '#1c1a20', gem: '#e89020', inner: '#d83034', tongue: '#ec7cac', pad: '#f4f0f4', iris: '#c8dc30', slime: '#2c5c34', vine: '#2c8c8c', leaf: '#5cb04c', mask: '#f4f2ee' },
  shapes: {
    fatpot: { map: a5Pot, of: (name, at) => at === 0 || at === 3 || at === 4 },
    jar: { map: a5Jar, of: (name, at) => at === 1 },
    ghoul: { map: a5Husk(false), of: (name, at) => at === 8 },
    toxic: { map: a5Husk(true), of: (name, at) => at === 9 },
    flask: { map: mischiefFlask, of: (name) => /Soul Bottle/.test(name) },
    cat: { map: mischiefCat, of: (name) => /Eyeball Spirit|Cyclops Cat/.test(name) },
    husk: { map: mischiefHusk, of: (name) => /Witchy/.test(name) },
  },
});

// --- Jelly Key: Yuletide Treasure ----------------------------------------------------------------------------------------
// Christmas keepsakes, a different one for almost every color: a snow globe in a wreath, a gift box with a merry-go-round
// inside, a television in a Santa hat, a stove full of presents, and Santa as a gingerbread man in a paper cup.

const yuleTree = (s, t, d, a, b, h, r) => { const k = clamp((t - b) / h), e = hypot(s - a, d - 0.5) - r * (1 - k); return max(e * 0.8, b - t, t - b - h) - 0.02 - (abs(e) < 0.1 ? 0.03 * sin(t * 40 + s * 24) * (1 - k) : 0); };

// Firs round the sides and the back of a globe, so that it isn't empty from behind. They follow the curve of the glass:
// [way round, foot, height, half the width].
const YULE_WOODS = [[-0.15, -0.12, 0.5, 0.2], [0.55, -0.06, 0.66, 0.25], [1.2, -0.16, 0.48, 0.19], [1.85, -0.04, 0.72, 0.26], [2.55, -0.14, 0.52, 0.2], [3.2, -0.08, 0.6, 0.22]];
const yuleWoods = (x, y, Y, m, balls) => {
  const R = hypot(x, y, Y), across = hypot(x, y), way = atan2(y, x), t = 0.85 * Math.asin(clamp(Y / R, -1, 1));
  for (const [p, b, h, r] of YULE_WOODS) {
    const turn = way - p - 2 * PI * round((way - p) / (2 * PI)), k = (t - b) / h;
    if (abs(turn) > 0.7 || k < -0.3 || k > 1.3) continue;
    // Three tiers of branches, each wider at its foot.
    const s = turn * across, w = r * (1 - clamp(k)) * 0.75 + 0.09 * r * 4 * (1 - (clamp(k, 0, 0.999) * 3) % 1) * (1 - 0.5 * clamp(k)), o = (R - 0.82) * 1.7;
    add(max((hypot(s, o) - w) * 0.55, b - t, t - b - h), m);
    if (balls) { add(ball(s + 0.08, t - b - 0.12 * h / 0.5, R - 0.92, 0.045), 4); add(ball(s - 0.05, t - b - 0.3 * h / 0.5, R - 0.9, 0.045), 4); }
  }
};

// The globe: a square foot with a fir garland on it, colored balls and a bow in front. The snowman stands facing you.
const yuleGlobe = (x, y, z) => {
  const q = square(x, y), a = atan2(y, x);
  begin();
  add(ball(x, y, z - 1.2, 0.85), 8);
  if (z > 1.1) { if (dist() > 0.2) return dist() - 0.02; } else {
    add(smax(q - 1.04 + 0.12 * z, z - 0.34, 0.1), 0);
    if (material() === 0) paint(z - 0.13, 1);
    if (q > 1.35) return dist() - 0.12;
    // Garland, thick with needles, and what hangs in it.
    const g = hypot(q - 0.87, (z - 0.44) * 0.9) - 0.18;
    add(g < 0.12 ? (g - 0.045 * sin(a * 38 + z * 22) * sin(z * 26 + q * 20)) * 0.7 : g - 0.04, 5);
    const i = round(a / 0.4488 - 0.5), b = (i + 0.5) * 0.4488, R = (1.0 - 0.04 * (i & 1)) * (1 / ((cos(b) ** 4 + sin(b) ** 4) ** 0.25));
    if (abs(b + PI / 2) > 0.7) add(ball(x - R * cos(b), y - R * sin(b), z - 0.48 - 0.1 * (i & 1), 0.135), [2, 4, 6][((i % 3) + 3) % 3]);
    // Bow.
    const bx = (x + 0.02) * 0.8, by = (y + 1.08) * 0.8, bz = (z - 0.46) * 0.8, ab = abs(bx);
    add(egg(ab - 0.17, by, bz - 0.06, 0.17, 0.09, 0.12), 2);
    add(limb(ab, by, bz, 0.04, 0, -0.04, 0.17, 0.0, -0.28, 0.07, 0.08), 2);
    add(ball(bx, by + 0.04, bz + 0.01, 0.085), 2);
  }
  if (dist() < 0.12) {
    const Y = z - 1.2, s = 0.955 * x + 0.296 * y, t = -0.255 * x + 0.823 * y + 0.506 * Y, d = 0.15 * x - 0.484 * y + 0.862 * Y - 0.17;
    if (d > 0) {
      if (material() === 8) paint(t + 0.2 + 0.05 * sin(s * 7 + 1) + 0.1 * s * s, 7);
      // Fir trees to the left and right.
      add(yuleTree(s, t, d, -0.38, -0.06, 0.62, 0.2), 5);
      add(yuleTree(s, t, d, 0.42, -0.18, 0.5, 0.19), 5);
      add(egg(s + 0.44, t + 0.24, d - 0.56, 0.15, 0.13, 0.12), 5);
      for (const [p, w, h] of [[-0.5, 0.06, 0.62], [-0.3, 0.2, 0.7], [0.5, -0.02, 0.6], [-0.36, -0.28, 0.67]]) add(ball(s - p, t - w, d - h, 0.05), 4);
      // The snowman, bundled up to the nose.
      const u = s + 0.03, w = t - 0.02;
      const c = min(egg(u, w + 0.2, d - 0.6, 0.29, 0.2, 0.2), limb(abs(u), w, d, 0.18, -0.12, 0.62, 0.32, -0.26, 0.62, 0.1, 0.08));
      add(c, 3);
      if (material() === 3 && c < 0.03) paint(0.02 - sin(u * 30 + abs(w + 0.2) * 14), 2);
      add(egg(u, w - 0.09, d - 0.64, 0.21, 0.17, 0.19), 3);
      if (dist() < 0.03 && material() === 3 && w > -0.03) { paint(disc(abs(u) - 0.075, w - 0.13, 0.032, 0.04), 10); paint(disc(u + 0.01, w - 0.06, 0.085, 0.045), 11); }
      const o = egg(u, w - 0.3, d - 0.58, 0.22, 0.19, 0.2);
      add(o, 2);
      add(limb(abs(u), w, d, 0, 0.21, 0.78, 0.2, 0.2, 0.66, 0.055), 2);
      if (material() === 2 && dist() < 0.03) paint(0.3 - sin(u * 40), 3);
      add(ball(u + 0.02, w - 0.52, d - 0.5, 0.1), 2);
    } else if (material() === 8) paint(z - 1.1 - 0.36 * smooth(0, 0.75, 0.73 * hypot(x, y) + 0.68 * Y - 0.12) - 0.03 * sin(x * 7 + 1) * sin(y * 6), 7);
    yuleWoods(x, y, Y, 5, true);
  }
  return max(dist(), -z);
};

// The gift box: a painted lid with a scalloped edge and a great bow on it, a clear middle with a wooden horse, a painted foot.
const YULE_HORSE = [-0.24, 0.32, 0.12, 0.32, 0.2, 0.52, 0.3, 0.55, 0.42, 0.38, 0.36, 0.33, 0.28, 0.38, 0.26, 0.06, 0.24, -0.1, 0.17, -0.1, 0.16, 0.1, -0.12, 0.1, -0.14, -0.1, -0.21, -0.1, -0.24, 0.1, -0.34, 0.02, -0.32, 0.28];
const yuleBox = (x, y, z) => {
  // It narrows towards the lid, and the lid sits a little back, so that the clear middle shows.
  const k = 1.12 - 0.36 * clamp(z / 1.24), o = 0.1 * clamp((z - 0.28) / 0.95), Y = y - o;
  const ax = abs(x), ay = abs(Y), side = ax > ay, s = side ? (x > 0 ? Y : -Y) : (Y < 0 ? x : -x), cut = (ax + ay) * 0.707;
  begin();
  const hull = smax(box(x, Y, 0, k, k, 1, 0.08), cut - k * 1.26, 0.05) * 0.9;
  add(smax(hull, z - 0.3, 0.05), 0);
  add(smax(hull + 0.05, max(0.2 - z, z - 1.24), 0.04), 8);
  const lid = smax(box(x, Y, 0, 0.84, 0.84, 1, 0.08), cut - 1.06, 0.05);
  add(smax(lid, abs(z - 1.33) - 0.14, 0.05), 0);
  if (dist() < 0.04) {
    if (z < 0.34) {
      // Foot: red edges, hearts and stars between them.
      const p = every(s, 5, 0.42), i = round(s / 0.42);
      paint(z - 0.05, 2);
      paint(i & 1 ? min(hypot(abs(p) - 0.05, z - 0.17) - 0.055, abs(p) + abs(z - 0.13) - 0.075) : disc(p, z - 0.15, i ? 0.11 : 0.06, 0.05), 2);
      if (z > 0.24) paint(-1, 2);
    } else if (z < 1.2) {
      paint(0.44 - z, 7);
      if (!side && Y < 0) {
        const a = s + 0.02, h = poly(a * 0.86, (z - 0.56) * 0.95, YULE_HORSE), g = poly((s + 0.62) * 1.2, (z - 0.62) * 1.05, YULE_HORSE);
        if (h < 0) { swell(0.03); paint(-1, 9); paint(disc(a, z - 0.84, 0.13, 0.09), 10); paint(rect(a + 0.36, z - 0.68, 0.08, 0.15), 10); paint(line(a, z, 0.15, 0.92, 0.42, 0.94, 0.03), 10); paint(z - 0.51, 10); }
        else if (abs(a) < 0.025 && z > 0.9) paint(-1, 4);
        else if (g < 0) paint(-1, 11);
      } else if (x > 0) { const g = poly((s + 0.05) * 0.95, (z - 0.56) * 0.95, YULE_HORSE); if (g < 0) { paint(-1, 5); paint(disc(s, z - 0.84, 0.12, 0.09), 10); } }
    } else if (z < 1.44) {
      // Berries and leaves on the lid's edge.
      const p = every(s, 5, 0.3), i = round(s / 0.3);
      if (i & 1) paint(min(hypot(abs(p) - 0.045, z - 1.28) - 0.048, hypot(p, z - 1.35) - 0.045), 2); else paint(disc(p, z - 1.31, 0.075 + 0.02 * sin(atan2(z - 1.31, p) * 8)), 5);
    } else if (sin(atan2(Y, x) * 4 + 0.4) > 0) paint(-1, 2); // red and white wedges on top
  }
  if (z > 1.15) {
    // Scallops round the rim, then the bow.
    const e = every(s, 6, 0.26);
    if (lid < 0.3) add(hypot(e, lid + 0.02, z - 1.44) - 0.075, 5);
    const p = x * 0.96 + Y * 0.28, r = Y * 0.96 - x * 0.28 - 0.04, h = z - 1.6, b = abs(p);
    add(smax(egg(b - 0.4, r - 0.04, h, 0.4, 0.28 + 0.1 * b, 0.24), -egg(b - 0.52, r + 0.32, h - 0.04, 0.16, 0.18, 0.1), 0.05), 6);
    add(egg(p, r, h - 0.05, 0.16, 0.18, 0.22), 6);
    add(smax(egg(b - 0.26, r + 0.4, h + 0.1, 0.18, 0.3, 0.12), -r - 0.62, 0.05), 6);
    if (material() === 6 && dist() < 0.04) swell(0.02 * sin(b * 16 + r * 10));
  }
  return max(dist(), -z);
};

// The television: a cream shell with a big sloping screen, a rabbit's-ear aerial, and a hat hung over one corner.
const YULE_HAT = [0.56, -0.16, 1.4, 0.38, 0.7, 0.1, 1.62, 0.31, 0.88, 0.24, 1.58, 0.2, 1.04, 0.22, 1.42, 0.1];
const yuleTv = (x, y, z, line_ = 2, pom = 3, bars = [2, 4, 10], low = 0) => {
  const ax = abs(x), f = -0.8 * (y + 1.0) + 0.6 * (z - 0.34), w = 0.6 * (y + 1.0) + 0.8 * (z - 0.34);
  begin();
  const side = ax - 0.98 + 0.14 * max(0, z - 0.36), roof = z - 1.42 + 0.12 * (y - 0.1) ** 2 + 0.06 * x * x;
  add(smax(smax(smax(side, y - 0.98 + 0.16 * z, 0.3), f, 0.14), smax(roof * 0.9, 0.34 - z, 0.03), 0.2), 0);
  add(smax(box(x, y - 0.02, 0, 0.9, 0.9, 1, 0.12), z - 0.4, 0.02), 0);
  if (dist() > 0.75) return dist() - 0.5;
  if (dist() < 0.04) {
    if (z < 0.36) {
      // Slots, bars and lamps along the foot.
      if (y < -0.7) {
        paint(abs(rect(x + 0.42, z - 0.2, 0.32, 0.09, 0.03)) - 0.025, line_);
        paint(min(rect(x - 0.12, z - 0.2, 0.09, 0.035), rect(x - 0.12, z - 0.2, 0.035, 0.09)), 4);
        paint(hypot(x - 0.42, z - 0.16) - 0.09, 5);
      } else if (x > 0.7) { const i = floor((z - 0.05) / 0.09); if (abs(y + 0.2) < 0.42 && z > 0.05 && z < 0.32 && (z - 0.05) / 0.09 - i < 0.66) paint(-1, bars[clamp(i, 0, 2)]); }
    } else if (ax > 0.7) {
      paint(min(abs(f + 0.1) - 0.02, max(abs(z - 0.46) - 0.02, y + 0.6)), line_);
      // The handle: a rounded opening through the cheek.
      if (x > 0) { const e = rect(y - 0.3, z - 0.84, 0.3, 0.26, 0.12); if (e < 0) { swell(-0.08 * smooth(0, -0.05, e)); if (e < -0.03) paint(-1, 5); } }
    }
  }
  if (y < 0.7) {
    // Screen, sunk a little into a red-edged frame.
    const v = w - 0.62, e = rect(x + 0.02 + 0.03 * v, v, 0.78, 0.54, 0.2);
    if (e < 0.12 && f > -0.4) {
      if (dist() < 0.04 && z > 0.36) paint(abs(e - 0.035) - 0.04, line_);
      carve(max(e + 0.03, -f - 0.05), 0.03, 1);
      if (material() === 1 && dist() < 0.04) {
        // A thin red scene behind glass, glitter settled along the bottom.
        paint(v + 0.3 + 0.05 * sin(x * 9), 13);
        paint(poly(x, v, [-0.02, -0.16, 0.36, -0.24, 0.62, 0.16, 0.4, -0.04]), 13);
        paint(max(abs(disc(x + 0.06, v - 0.22, 0.46, 0.17)) - 0.028, v - 0.24), 7);
        paint(line(x, v, -0.64, -0.1, -0.6, 0.34, 0.03), 7);
      }
    }
  }
  if (z > 1.1) {
    // Aerial.
    add(smax(hypot(x + 0.02, y - 0.42) - 0.18, z - 1.52, 0.04), 12);
    for (const [p, r] of [[-0.24, 0.5], [0.2, 0.62]]) { add(limb(x, y, z, 0, 0.42, 1.48, p, r, 1.92 - low, 0.055, 0.05), 12); add(ball(x - p, y - r, z - 1.97 + low, 0.09), 12); }
  }
  // Santa hat, its fur edge tipped over the corner of the screen.
  const hz = z + 0.6 * low;
  add(tube(x, y, hz, YULE_HAT), 2);
  const p = (x - 0.52) * 0.36 + (y + 0.24) * 0.6 + (hz - 1.3) * 0.714, r = hypot(x - 0.52 - 0.36 * p, y + 0.24 - 0.6 * p, hz - 1.3 - 0.714 * p);
  { const d = hypot(r - 0.4, p * 0.8) - 0.12; add(d < 0.08 ? d - 0.035 * noise(x * 14, y * 14, z * 14, 3) + 0.015 : d, 3); }
  { const d = ball(x - 1.06, y - 0.2, hz - 1.3, 0.14); add(d < 0.08 ? d - 0.03 * noise(x * 14, y * 14, z * 14, 3) + 0.01 : d, pom); }
  return max(dist(), -z);
};

// The stove: a plump square body, a thick dark collar round the open top, presents inside, a glowing door in front.
const A4_STOVE = { collar: 5, door: 2, pane: 2, seam: 1, star: 4, foot: 2, gauge: 4, dial: 5, loop: 4, hole: 10, leaf: 5 };
const yuleStove = (x, y, z, m = A4_STOVE) => {
  // It narrows towards the top and leans back, so that the whole front faces you.
  const Y = y - 0.24 * z, ax = abs(x), k = 0.97 - 0.2 * z + 0.12 * sin(clamp(z / 0.9) * PI), hull = (square(x, Y) - k) * 0.86;
  const T = z - 0.06 * y, r = square(x, Y);
  begin();
  add(smax(hull, T - 1.16, 0.12), 0);
  add(smax(abs(r - 0.7) - 0.12, abs(T - 1.22) - 0.13, 0.12), m.collar);
  carve(max(r - 0.57, 1.04 - T), 0.03, m.fill ?? 3);
  if (dist() > 0.55) return dist() - 0.32;
  if (m.fill !== undefined) {
    // Snow drifted to the front, or a pale pool with a ring drawn on it.
    if (r < 0.62 && T > 0.9 && dist() < 0.04) { if (m.fill === 7) paint(abs(disc(x + 0.04, Y, 0.46, 0.4)) - 0.02, 10); else paint(Y - 0.36 + 0.5 * noise(x * 7, Y * 7, 1, 4), 7); }
    if (m.ovals && ax > 0.6) paint(disc(Y - 0.02, z - 0.56, 0.15, 0.24), m.foot);
  } else if (T > 0.8 && r < 0.65) {
    // Presents and a bauble, set in clear resin.
    const q = Y + 0.12;
    add(egg(x + 0.33, q - 0.06, T - 1.08, 0.21, 0.16, 0.15), 6);
    if (material() === 6) paint(x + 0.35, 2);
    add(box((x - 0.02) * 0.9 + (q + 0.1) * 0.4, (q + 0.1) * 0.9 - (x - 0.02) * 0.4, T - 1.08, 0.18, 0.16, 0.12, 0.04), 4);
    add(ball(abs(x - 0.02) - 0.075, q + 0.1, T - 1.23, 0.08), 11);
    add(ball(x - 0.36, q - 0.06, T - 1.08, 0.16), 2);
    if (material() === 2 && x > 0.2) paint(abs(q - 0.1) - 0.05, 12);
  }
  if (Y < -0.3) {
    const front = (d, h, k) => smax(d, abs(hull - 0.02) - h, k);
    // Door with a star in its window.
    const e = rect(x + 0.22, z - 0.52, 0.34, 0.4, 0.15);
    add(front(e, 0.09, 0.05), m.door);
    if (material() === m.door && dist() < 0.05 && e < 0) {
      if (e < -0.09) { swell(-0.03); paint(-1, m.pane); if (hypot(x + 0.22, z - 0.5) < 0.16 + 0.07 * cos(atan2(x + 0.22, z - 0.5) * 5)) paint(-1, m.star); }
      else paint(abs(e + 0.09) - 0.018, m.seam);
    }
    // Gauges and a peppermint lollipop.
    add(front(abs(disc(x + 0.72, z - 0.8, 0.09, 0.17)) - 0.05, 0.08, 0.04), m.gauge);
    if (hull < 0.06) paint(disc(x + 0.72, z - 0.8, 0.06, 0.13), m.dial);
    add(front(abs(hypot(x - 0.4, z - 0.54) - 0.12) - 0.05, 0.1, 0.04), m.loop);
    if (hull < 0.06) paint(hypot(x - 0.4, z - 0.54) - 0.09, m.hole);
    add(egg(x - 0.42, hull - 0.06, z - 0.98, 0.27, 0.14, 0.27), 3);
    if (material() === 3 && dist() < 0.04) paint(sin(atan2(z - 0.98, x - 0.42) * 6 + hypot(z - 0.98, x - 0.42) * 14) - 0.05, 2);
    add(egg(x - 0.4, hull - 0.05, z - 0.71, 0.15, 0.09, 0.07), 5);
  }
  // Feet at the corners, bright leaves above the front ones.
  add(egg(ax - 0.76, y + 0.78, z - 0.2, 0.28, 0.25, 0.22), m.foot);
  add(egg(ax - 0.78, y - 0.76, z - 0.18, 0.24, 0.24, 0.2), m.foot);
  if (m.ovals) return max(dist(), -z);
  add(limb(x, y, z, 0.92, -0.62, 0.48, 0.94, -0.42, 0.88, 0.13, 0.04), m.foot);
  add(limb(x, y, z, 1.0, -0.36, 0.3, 1.02, -0.26, 0.54, 0.09, 0.03), 5);
  add(limb(x, y, z, -0.92, -0.62, 0.5, -0.92, -0.42, 0.86, 0.12, 0.04), m.foot);
  return max(dist(), -z);
};

// The sweet: Santa iced on a star of gingerbread, lying slantwise in a pleated paper cup.
const YULE_STAR = [[-0.08, 0.2, -0.56, 0.2], [0.08, 0.2, 0.56, 0.24], [-0.12, -0.1, -0.36, -0.54], [0.12, -0.1, 0.4, -0.5]];
const yuleSanta = (x, y, z) => {
  const a = atan2(y, x), q = square(x, y);
  begin();
  // Paper, spreading a little and pleated all round.
  const R = 0.88 + 0.17 * clamp(z / 0.7);
  add(smax((q - R) * 0.9, z - 0.66, 0.05), 0);
  if (dist() > 0.7) return dist() - 0.4;
  if (dist() < 0.08) swell(0.028 * sin(a * 28) * smooth(0.4, 0.7, q));
  if (z < 0.3) return max(dist(), -z);
  carve(max(q - 0.8, 0.56 - z), 0.05, 0);
  if (q < 1.25) {
    // p runs along the arms, w up to the hat.
    const p = x * 0.88 + y * 0.475, w = y * 0.88 - x * 0.475 + 0.06, h = z - 0.62;
    let s = 9;
    for (const [b, c, d, e] of YULE_STAR) s = smin(s, line(p, w, b, c, d, e, 0.23), 0.16);
    s = smin(s, disc(p, w - 0.0, 0.42, 0.38), 0.1);
    const hd = hypot(p, w - 0.58) - 0.42;
    const base = min(s, hd) - 0.07;
    add(smax(base * 0.9, abs(h - 0.02) - 0.15, 0.09) - (base < 0.08 ? 0.02 * noise(x * 9, y * 9, z * 9, 2) : 0), 11);
    // Icing: coat, belt, buckle.
    add(smax(s + 0.0, abs(h - 0.15) - 0.13, 0.12), 2);
    if (dist() < 0.05 && material() === 2) { const b = abs(w - 0.02 - 0.05 * sin(p * 5)) - 0.055; if (b < 0) { paint(-1, 10); swell(0.02); } }
    add(hypot(hypot(p - 0.0, w - 0.02) - 0.07, h - 0.3) - 0.03, 4);
    // Head: beard, face, hat with its bobble.
    if (w > 0.1) {
      add(egg(p, w - 0.5, h - 0.2, 0.41, 0.35, 0.22), 3);
      add(egg(p, w - 0.64, h - 0.27, 0.29, 0.17, 0.18), 9);
      add(egg(abs(p) - 0.12, w - 0.49, h - 0.42, 0.16, 0.075, 0.07), 3);
      add(ball(p, w - 0.57, h - 0.47, 0.075), 9);
      paint(max(disc(abs(p) - 0.14, w - 0.655, 0.042, 0.05), 0.3 - h), 10);
      add(egg(p + 0.02, w - 0.88, h - 0.2, 0.37, 0.19, 0.22), 2);
      add(tube(abs(p), w, h, [0, 0.8, 0.38, 0.065, 0.22, 0.77, 0.33, 0.065, 0.38, 0.69, 0.22, 0.065]), 3);
      add(ball(p - 0.4, w - 0.84, h - 0.24, 0.13), 3);
    }
  }
  return max(dist(), -z);
};

// More keepsakes: globes with a snowman in a knitted hat, boxes with white horses, sweets in a pleated cup, a hat and a sleigh.

/** The globe again, kind 0 on a white foot in a garland, 1 on a red foot under icing with golden balls, 2 all in gold with a bow. */
const a4Globe = (kind) => (x, y, z) => {
  const q = square(x, y), a = atan2(y, x);
  begin();
  add(ball(x, y, z - 1.13, 0.85), 8);
  if (z > 1.1) { if (dist() > 0.2) return dist() - 0.02; } else {
    add(smax(q - 1.06 + (kind === 2 ? 0.26 : 0.12) * z, z - (kind === 2 ? 0.46 : 0.3), 0.12), 0);
    if (material() === 0 && dist() < 0.05) paint(kind === 1 ? abs(z - 0.09) - 0.04 : kind === 2 ? -1 : z - 0.12, kind === 2 ? 0 : 1);
    if (q > 1.35) return dist() - 0.12;
    if (kind === 1) {
      // Icing with a wavy hem, balls pressed into it and hanging from it.
      const hem = 0.33 - 0.08 * abs(sin(a * 6 + 0.6)) + 0.03 * sin(a * 5), e = smax(q - 1.0 + 0.4 * (z - 0.25), max(z - 0.62, hem - z), 0.12);
      add(e < 0.08 ? e - 0.03 * noise(x * 11, y * 11, z * 11, 4) : e - 0.02, 3);
      const i = round(a / 0.4488), b = i * 0.4488, R = (i & 1 ? 0.96 : 1.03) / ((cos(b) ** 4 + sin(b) ** 4) ** 0.25);
      add(ball(x - R * cos(b), y - R * sin(b), z - (i & 1 ? 0.52 : 0.27), i & 1 ? 0.085 : 0.105), 4);
      const j = round(a / 0.4488 - 0.5), c = (j + 0.5) * 0.4488, Q = 0.99 / ((cos(c) ** 4 + sin(c) ** 4) ** 0.25);
      add(ball(x - Q * cos(c), y - Q * sin(c), z - 0.38, 0.07), 4);
    } else {
      const g = hypot(q - (kind ? 0.84 : 0.87), (z - (kind ? 0.52 : 0.46)) * 0.9) - (kind ? 0.14 : 0.17);
      add(g < 0.12 ? (g - 0.045 * sin(a * 38 + z * 22) * sin(z * 26 + q * 20)) * 0.7 : g - 0.04, 5);
      if (!kind) { const i = round(a / 0.3307 - 0.5), b = (i + 0.5) * 0.3307, R = (1.1 - 0.08 * (i & 1)) / ((cos(b) ** 4 + sin(b) ** 4) ** 0.25); if (abs(b + PI / 2 + 0.24) > 0.38) add(ball(x - R * cos(b), y - R * sin(b), z - 0.3 - 0.22 * (i & 1), i % 3 ? 0.1 : 0.14), [4, 6, 2][((i % 3) + 3) % 3]); }
      // The bow, left of the middle.
      const bx = (x + 0.24) * 0.8, by = (y + (kind ? 1.04 : 1.08)) * 0.8, bz = (z - 0.42) * 0.8, ab = abs(bx);
      add(egg(ab - 0.17, by, bz - 0.06, 0.17, 0.09, 0.12), 2);
      add(limb(ab, by, bz, 0.04, 0, -0.04, 0.15, 0.0, -0.26, 0.07, 0.08), 2);
      add(ball(bx, by + 0.04, bz + 0.01, 0.085), 2);
    }
  }
  if (dist() < 0.12) {
    // The scene leans towards you, and the snow is banked up under it.
    const Y = z - 1.13, s = 0.955 * x + 0.296 * y, t = -0.2 * x + 0.65 * y + 0.73 * Y + 0.06, d = 0.216 * x - 0.7 * y + 0.68 * Y - 0.12;
    if (material() === 8) paint(z - 1.0 - 0.36 * smooth(0, 0.75, max(d, 0.73 * hypot(x, y) + 0.68 * Y - 0.16)) - 0.03 * sin(x * 7 + 1) * sin(y * 6), 7);
    if (d > 0) {
      // Firs: one on each side, one behind with a ball on top.
      add(yuleTree(s, t, d, -0.46, -0.16, 0.48, 0.18), 17);
      add(yuleTree(s, t, d, 0.5, -0.2, 0.56, 0.22), 17);
      add(yuleTree(s, t, d, 0.16, 0.0, 0.58, 0.26), 17);
      for (const [p, w, h] of [[-0.5, -0.06, 0.64], [0.56, -0.04, 0.6], [0.46, 0.12, 0.6], [0.44, -0.12, 0.7], [0.2, 0.6, 0.46]]) add(ball(s - p, t - w, d - h, 0.055), kind === 0 && p > 0.5 ? 2 : 4);
      // The snowman: a coat, a scarf with one end hanging down, a face, a knitted hat with a bobble.
      const u = s + 0.03, w = t - 0.0;
      add(min(egg(u, w + 0.26, d - 0.6, 0.3, 0.27, 0.2), limb(abs(u), w, d, 0.2, -0.14, 0.62, 0.38, -0.3, 0.64, 0.1, 0.085)), 16);
      add(egg(u, w - 0.12, d - 0.64, 0.24, 0.2, 0.2), 3);
      if (dist() < 0.03 && material() === 3 && w > -0.03) paint(disc(abs(u) - 0.09, w - 0.14, 0.036, 0.042), 10);
      add(limb(u, w, d, -0.02, 0.09, 0.82, -0.1, 0.07, 0.94, 0.045, 0.015), 11);
      const f = min(egg(u, w + 0.04, d - 0.68, 0.27, 0.1, 0.18), limb(u, w, d, 0.08, -0.08, 0.82, 0.1, -0.36, 0.8, 0.075, 0.085));
      add(f, 15);
      if (material() === 15 && f < 0.04) swell(0.014 * sin(u * 40 + w * 30));
      const o = min(egg(u, w - 0.36, d - 0.56, 0.24, 0.2, 0.21), hypot(max(abs(u) - 0.17, 0), w - 0.25, d - 0.66 + 0.5 * u * u) - 0.085);
      add(o, 14);
      if (material() === 14 && o < 0.04) swell(0.018 * sin(u * 44));
      add(ball(u - 0.05, w - 0.54, d - 0.54, 0.11), kind === 1 ? 14 : 3);
    }
    yuleWoods(x, y, Y, 17, kind !== 1);
  }
  return max(dist(), -z);
};

/** The box again with a round stage and white horses in it. c: foot, its edge, its ornament, lid, dots on it, the wedges on top; `cap` lays a red hat on the lid. */
const a4Box = ([foot, edge, orn, lidm, dot, leaf, wedgem], cap) => (x, y, z) => {
  const k = 1.08 - 0.28 * clamp(z / 1.24), o = 0.1 * clamp((z - 0.28) / 0.95), Y = y - o;
  const ax = abs(x), ay = abs(Y), side = ax > ay, s = side ? (x > 0 ? Y : -Y) : (Y < 0 ? x : -x), cut = (ax + ay) * 0.707;
  begin();
  const hull = smax(box(x, Y, 0, k, k, 1, 0.08), cut - k * 1.26, 0.05) * 0.9;
  add(smax(hull, z - 0.3, 0.05), foot);
  add(smax(hull + 0.05, max(0.2 - z, z - 1.24), 0.04), 8);
  const lid = smax(box(x, Y, 0, 0.9, 0.9, 1, 0.08), cut - 1.13, 0.05);
  add(smax(lid, abs(z - 1.33) - 0.14, 0.05), lidm);
  if (dist() < 0.04) {
    if (z < 0.34) {
      // Foot: hearts and stars between two lines.
      const p = every(s, 5, 0.42), i = round(s / 0.42);
      paint(i & 1 ? abs(min(hypot(abs(p) - 0.055, z - 0.17) - 0.055, abs(p) + abs(z - 0.13) - 0.075)) - 0.024 : disc(p, z - 0.15, i ? 0.07 : 0.05, 0.05), orn);
      paint(min(z - 0.045, 0.25 - z), edge);
    } else if (z < 1.2) {
      paint(0.5 - z, 7);
      // A horse on the front and on every side, each on its pole.
      const a = s - (Y < 0 && !side ? -0.3 : 0), h = poly(a * 1.06, (z - 0.6) * 1.1, YULE_HORSE), a2 = s - 0.42, g = !side && Y < 0 ? poly(-a2 * 1.2, (z - 0.62) * 1.2, YULE_HORSE) : 9;
      if (h < 0 || g < 0) { swell(0.03); paint(-1, 3); const b = h < 0 ? a : -a2; paint(disc(b, z - 0.88, 0.12, 0.1), 2); paint(line(b, z, 0.16, 0.86, 0.3, 1.1, 0.03), 4); paint(line(b, z, -0.32, 0.7, -0.26, 0.9, 0.035), 4); }
      else if (abs(a) < 0.022 || abs(a2) < 0.022 && g < 9) paint(-1, 4);
      else if (abs(s - 0.08) < 0.11 && !side) paint(-1, edge === 4 ? 2 : 8);
    } else if (z < 1.44) {
      const p = every(s, 7, 0.24), i = round(s / 0.24);
      if (i & 1) paint(min(hypot(abs(p) - 0.04, z - 1.26) - 0.042, hypot(p, z - 1.33) - 0.04), dot); else paint(hypot(p, z - 1.27) - 0.075 * (0.75 + 0.35 * cos(atan2(z - 1.27, p) * 6)), leaf);
      paint(disc(p, z - 1.4, 0.05), i & 1 ? leaf : dot);
    } else if (sin(atan2(Y, x) * 4 + 0.4) > 0.2) paint(-1, wedgem);
  }
  if (z > 1.12) {
    if (cap && Y < -0.4) { const p = x - 0.34, q = Y + 0.84; add(smax(egg(p, q, z - 1.36, 0.3, 0.17, 0.24), 1.28 - z, 0.03), 2); add(egg(p - 0.24, q + 0.06, z - 1.28, 0.08, 0.07, 0.07), 3); }
    const p = x * 0.96 + Y * 0.28, r = Y * 0.96 - x * 0.28 - 0.04, h = z - 1.54, b = abs(p);
    add(smax(egg(b - 0.4, r - 0.04, h, 0.4, 0.28 + 0.1 * b, 0.24), -egg(b - 0.52, r + 0.32, h - 0.04, 0.16, 0.18, 0.1), 0.05), 6);
    add(egg(p, r, h - 0.05, 0.16, 0.18, 0.22), 6);
    add(smax(egg(b - 0.26, r + 0.4, h + 0.1, 0.18, 0.3, 0.12), -r - 0.62, 0.05), 6);
    if (material() === 6 && dist() < 0.04) swell(0.02 * sin(b * 16 + r * 10));
  }
  return max(dist(), -z);
};

/** Two more stoves: a red one full of snow on golden feet, a cream one with a pale pool in it on green feet. */
const A4_GLOW = { fill: 2, collar: 14, door: 1, pane: 2, seam: 0, star: 4, foot: 4, gauge: 3, dial: 4, loop: 3, hole: 4, leaf: 5 };
const A4_DUST = { fill: 7, collar: 1, door: 3, pane: 4, seam: 3, star: 11, foot: 5, gauge: 2, dial: 5, loop: 2, hole: 5, leaf: 5, ovals: true };

/** Sweets in a cup of thick pleated paper, leaning a little to the right: an iced gingerbread man, or a snowman on a biscuit. */
const A4_GINGER = [[0.1, 0.12, 0.6, 0.02, 0.2], [0.1, -0.3, 0.34, -0.68, 0.22]];
const a4Sweet = (snowman) => (x, y, z) => {
  const a = atan2(y, x), q = square(x, y), R = 0.86 + 0.2 * clamp(z / 0.7), ply = cos((abs(x) > abs(y) ? y / abs(x) : x / (abs(y) + 1e-9)) * PI * 5.5);
  begin();
  add(smax((q - R) * 0.9, z - 0.68, 0.05), 0);
  if (dist() > 0.7) return dist() - 0.4;
  if (dist() < 0.1) swell(0.026 * ply * smooth(0.4, 0.7, q));
  if (z < 0.3) return max(dist(), -z);
  carve(max(q - 0.96, 0.44 + 0.2 * q - 0.03 * ply * smooth(0.35, 0.6, q) - z), 0.04, 0);
  if (q > 1.25) return max(dist(), -z);
  // p runs across the figure, w up to its head.
  const p = (x * 0.88 - y * 0.475) / 1.12, w = (y * 0.88 + x * 0.475) / 1.12, h = z - 0.68, ap = abs(p);
  if (snowman) {
    // The biscuit, two twigs of it for arms, then the icing.
    const body = smin(disc(p, w + 0.46, 0.48, 0.42), disc(p - 0.02, w - 0.14, 0.48, 0.44), 0.1);
    add(smax(min(body - 0.05, line(p, w, -0.4, -0.1, -0.64, 0.24, 0.11), line(p, w, -0.5, 0.1, -0.76, 0.06, 0.08), line(p, w, 0.5, -0.2, 0.74, 0.0, 0.11), line(p, w, -0.4, 0.5, -0.62, 0.66, 0.12)), abs(h) - 0.13, 0.08), 11);
    if (material() === 11 && dist() < 0.05) swell(0.03 * noise(x * 11, y * 11, z * 11, 3) - 0.01);
    add(smax(body + 0.03, abs(h - 0.12) - 0.16, 0.14), 3);
    if (material() === 3 && dist() < 0.04 && h > 0.1) {
      paint(min(disc(p, w + 0.44, 0.055), disc(p + 0.02, w + 0.64, 0.055)), 18);
      const e = ap - 0.2, f = w - 0.14; paint(max(abs(hypot(e, f) - 0.085) - 0.026, -f), 10);
      paint(max(abs(hypot(p, w + 0.02) - 0.075) - 0.024, w + 0.03), 10);
      paint(disc(ap - 0.31, w - 0.0, 0.09, 0.075), 13);
    }
    add(limb(p, w, h, -0.04, 0.09, 0.3, 0.08, 0.1, 0.34, 0.065, 0.03), 4);
    add(smax(max(abs(w + 0.2 + 0.12 * p * p) - 0.07, ap - 0.46), abs(h - 0.16) - 0.19, 0.08), 15);
    add(smax(rect(p - 0.3, w + 0.46, 0.09, 0.22, 0.05), abs(h - 0.18) - 0.16, 0.06), 15);
    // The hat: a roll of fur, a tail falling to the left, the bobble.
    add(smax(disc(p - 0.02, w - 0.42, 0.48, 0.4), max(abs(h - 0.14) - 0.17, 0.42 - w), 0.1), 14);
    add(tube(p, w, h, [-0.02, 0.72, 0.14, 0.12, -0.36, 0.68, 0.14, 0.12, -0.58, 0.52, 0.12, 0.08]), 14);
    add(tube(p, w, h, [-0.44, 0.3, 0.16, 0.1, 0.0, 0.4, 0.22, 0.12, 0.48, 0.3, 0.16, 0.11]), 3);
    add(ball(p + 0.66, w - 0.46, h - 0.12, 0.13), 3);
  } else {
    let s = 9;
    for (const [b, c, d, e, r] of A4_GINGER) s = smin(s, line(ap, w, b, c, d, e, r), 0.1);
    s = smin(s, disc(p, w - 0.0, 0.36, 0.4), 0.1);
    const hd = disc(p, w - 0.52, 0.46, 0.4), base = min(s, hd), d = smax(base, abs(h - 0.04) - 0.2, 0.18);
    add(d, 11);
    if (d < 0.1 && h > 0) {
      // Zigzags of icing at the wrists, the ankles and over the brow.
      const zig = (u, v) => abs(v - 0.05 * (abs(((u * 5) % 1 + 1) % 1 - 0.5) * 4 - 1)) - 0.035;
      const i = min(max(zig(w, ap - 0.6), abs(w - 0.02) - 0.2), max(zig(ap * 0.88 + w * 0.3, (w + 0.62) * 0.9 - (ap - 0.34) * 0.4), abs(ap - 0.32) - 0.22), max(zig(p, w - 0.8 + 0.5 * p * p), ap - 0.36));
      if (i < 0.05) raise(i, 0.05, 3, 0.03);
      if (material() === 11 && dist() < 0.04) { paint(disc(ap - 0.18, w - 0.56, 0.06, 0.065), 10); paint(max(abs(hypot(p, w - 0.52) - 0.15) - 0.028, w - 0.45), 3); }
    }
    add(ball(p, w + 0.1, h - 0.25, 0.075), 5); add(ball(p, w + 0.32, h - 0.25, 0.075), 5);
    add(egg(ap - 0.17, w - 0.16, h - 0.27, 0.18, 0.12 + 0.05 * ap, 0.1), 2); add(ball(p, w - 0.16, h - 0.32, 0.08), 2);
    add(min(egg(p - 0.26, w - 0.8, h - 0.2, 0.13, 0.07, 0.06), egg(p - 0.42, w - 0.68, h - 0.18, 0.07, 0.12, 0.06)), 5); add(ball(p - 0.36, w - 0.8, h - 0.22, 0.065), 2);
  }
  return max(dist(), -z);
};

/** A red hat with a wide brim: a dished top, a ribbed green band, two children in red hugging a wreath in front, white bows at the sides. */
const a4Hat = (x, y, z) => {
  begin();
  const q = square(x, y), r = rect(x, y, 1.13, 1.13, 0.6), t = z - 0.12 - (y < 0 ? 0.08 : 0.16) * smooth(0.85, 1.14, q);
  add(smax(r, abs(t) - 0.07, 0.07), 0);
  add(max(rect(x, y, 0.92, 0.92, 0.2), z - 0.14), 0);
  if (dist() > 1.1) return dist() - 0.95;
  const w = 0.77 + 0.05 * smooth(0.5, 1.0, z), c = rect(x, y, w, w, 0.3);
  add(smax(c, z - 1.02, 0.06), 0);
  if (c < 0.06 && dist() < 0.05 && z > 0.2 && z < 0.94) {
    if (z < 0.66) { paint(-1, 5); swell(0.02 * sin(z * 56)); }
    else paint(abs(z - 0.78 - 0.045 * (abs(((x + y) * 3 % 1 + 1) % 1 - 0.5) * 4 - 1)) - 0.028, 3);
  }
  add(hypot(c + 0.04, z - 1.02) - 0.085, 0);
  if (z > 0.8) carve(max(c + 0.1, 0.94 - z), 0.06, 0);
  if (y < -0.5) {
    // The children, the wreath between them with peppermints in it, a red bow under it.
    for (const s of [-1, 1]) {
      const X = x + 0.06 - 0.36 * s;
      if (abs(X) > 0.6) continue;
      add(min(egg(X, y + 0.92, z - 0.42, 0.2, 0.17, 0.27), limb(X, y, z, 0, -1.0, 0.52, -0.2 * s, -1.08, 0.46, 0.085, 0.07)), 2);
      add(ball(X + 0.05 * s, y + 0.97, z - 0.77, 0.15), 9);
      add(egg(X, y + 0.88, z - 0.88, 0.17, 0.17, 0.15), 2); add(limb(X, y, z, 0.02 * s, -0.86, 0.96, 0.2 * s, -0.9, 0.84, 0.09, 0.06), 2);
      add(tube(X, y, z, [-0.13, -1.0, 0.84, 0.045, 0, -1.08, 0.84, 0.045, 0.13, -1.0, 0.84, 0.045]), 3);
      add(egg(X + 0.05 * s, y + 1.0, z - 0.63, 0.14, 0.12, 0.05), 3);
    }
    const p = x + 0.06, k = hypot(p, z - 0.46), e = atan2(z - 0.46, p);
    add(smax(k - 0.18, abs(y + 1.02) - 0.07, 0.04), 3); if (material() === 3 && k < 0.18 && y < -1.0) paint(sin((p + z * 0.8) * 26), 2);
    add(hypot(k - 0.22, y + 1.07) - 0.068 - 0.012 * cos(e * 8), 6);
    add(min(egg(abs(p) - 0.14, y + 1.1, z - 0.15, 0.14, 0.07, 0.08), ball(p, y + 1.14, z - 0.16, 0.06)), 2);
  }
  // White bows on the band.
  const ax = abs(x), b = y + 0.46, h = z - 0.46;
  if (ax > 0.6) { add(min(egg(ax - 0.9, abs(b) - 0.13, h - 0.03 - 0.3 * abs(b), 0.07, 0.13, 0.1), limb(ax, abs(b), h, 0.9, 0.02, 0, 0.93, 0.18, -0.22, 0.05)), 3); add(ball(ax - 0.93, b, h, 0.07), 3); }
  return smax(dist(), -z, 0.02);
};

/** A reindeer as a sleigh on wooden runners: a red seat inside a golden rim, high at the back, the head looking over the front. */
const a4Rocker = (x, y, z) => {
  const ax = abs(x);
  begin();
  // Runners, bent up at both ends and carved like bark.
  const run = 0.13 + 0.26 * (y - 0.05) ** 2, d0 = max(egg(ax - 0.74, 0, z - run, 0.19, 1, 0.15), abs(y - 0.0) - 1.06);
  add(d0 < 0.08 ? d0 * 0.8 + 0.016 * sin(z * 60 + ax * 40 + 3 * sin(y * 6)) : d0 * 0.8, 11);
  if (material() === 11 && dist() < 0.05) paint(sin(z * 60 + ax * 40 + 3 * sin(y * 6)) - 0.5, 18);
  add(box(x, y - 0.02, z - 0.2, 0.68, 0.7, 0.2, 0.08), 0);
  // The hull.
  const rim = 0.98 + 0.4 * smooth(0.3, 0.8, y) + 0.12 * smooth(-0.3, -0.7, y), e = rect(x, y - 0.12 - 0.08 * z, 0.74, 0.8, 0.34), belly = e + 0.34 * smooth(0.85, 0.1, z);
  add(smax(belly * 0.9, z - rim, 0.04), 0);
  if (z > 0.5) {
    carve(max(e + 0.14, 0.62 - z, -0.46 - y), 0.05, 2);
    add((hypot(e + 0.05, (z - rim) * 0.8) - 0.075) * 0.85, 4);
  }
  // Strap and buckle on the flank.
  if (ax > 0.5 && z > 0.3 && z < 1.05) { const p = y - 0.42, g = z - 0.7; if (e > -0.3 && z < 1.0 && ax > 0.42 + 0.3 * smooth(0.3, 0.8, z)) { raise(max(abs(p) - 0.07, abs(z - 0.68) - 0.3), 0.04, 4, 0.02); raise(abs(rect(p, g, 0.12, 0.13, 0.04)) - 0.035, 0.08, 12, 0.03); } }
  if (y < -0.2) {
    // Collar with bells.
    const k = belly - 0.02, c = z - 0.86 + 0.28 * smooth(-0.35, -0.9, y);
    add(hypot(k, c) - 0.05, 12);
    for (const [a, b, h] of [[0, -0.86, 0.52], [0.26, -0.82, 0.55], [0.5, -0.7, 0.62], [0.68, -0.48, 0.7]]) add(ball(ax - a, y - b, z - h, 0.085), 4);
    // Neck, head, muzzle.
    melt(limb(x, y, z, 0, -0.5, 0.8, 0, -0.68, 1.12, 0.38, 0.32), 0.1, 0);
    melt(egg(x, y + 0.74, z - 1.24, 0.38, 0.36, 0.34), 0.08, 0);
    melt(egg(x, y + 0.98, z - 1.1, 0.28, 0.24, 0.23), 0.1, 0);
    if (material() === 0 && dist() < 0.04 && y < -1) sink(line(ax, z, 0, 1.0, 0.19, 1.05, 0.02), 0.03, 17, 0.02);
    add(egg(x, y + 1.18, z - 1.2, 0.13, 0.07, 0.09), 17);
    add(egg(ax - 0.29, y + 0.93, z - 1.36, 0.15, 0.15, 0.17), 12);
    if (material() === 12 && y < -0.7 && z > 1.1 && ax > 0.1) { paint(ball(ax - 0.33, y + 1.03, z - 1.37, 0.15), 3); paint(ball(ax - 0.33, y + 1.08, z - 1.36, 0.08), 10); }
    // Ears and antlers.
    melt(limb(ax, y, z, 0.32, -0.6, 1.4, 0.68, -0.48, 1.46, 0.13, 0.05), 0.05, 0);
    add(tube(ax, y, z, [0.18, -0.64, 1.48, 0.09, 0.42, -0.54, 1.6, 0.085, 0.56, -0.62, 1.78, 0.04]), 17);
    add(limb(ax, y, z, 0.36, -0.56, 1.56, 0.26, -0.76, 1.74, 0.075, 0.03), 17);
  }
  return max(dist(), -z);
};

model('b6bba747', 'Jelly Key', 'Yuletide Treasure artisan keycaps (2025/11/16)', 'body rim red white gold green lime snow glass skin dark cookie silver frost hat scarf coat fir line', { rim: 'red', hat: 'red', scarf: 'red', coat: 'white', fir: 'green', line: 'red' }, yuleGlobe, { name: 'Yuletide Treasure', step: 0.4, defaults: {
  red: '#d02020', white: '#f2f0ec', gold: '#f0bc20', green: '#1c6438', snow: '#f0f2f4', skin: '#f0cca4', dark: '#221e20', cookie: '#a45c24', silver: '#b4b4b8', lime: '#38b450', glass: '#a4acb4', frost: '#f0d8d8',
}, shapes: {
  ebenezer: { map: a4Globe(0), of: (name, at) => at === 0 }, frost: { map: a4Globe(1), of: (name, at) => at === 2 }, orb: { map: a4Globe(2), of: (name, at) => at === 17 },
  tiny: { map: a4Box([5, 2, 3, 0, 2, 5, 2], true), step: 0.6, of: (name, at) => at === 4 }, steed: { map: a4Box([2, 4, 4, 2, 4, 4, 3]), step: 0.6, of: (name, at) => at === 5 },
  statics: { map: (x, y, z) => yuleTv(x, y, z, 18, 10, [2, 4, 10], 0.18), step: 0.6, of: (name, at) => at === 6 }, mulled: { map: (x, y, z) => yuleTv(x, y, z, 18, 3, [4, 4, 4], 0.18), step: 0.6, of: (name, at) => at === 8 },
  glow: { map: (x, y, z) => yuleStove(x, y, z, A4_GLOW), step: 0.6, of: (name, at) => at === 9 }, dust: { map: (x, y, z) => yuleStove(x, y, z, A4_DUST), step: 0.6, of: (name, at) => at === 11 },
  ginger: { map: a4Sweet(false), step: 0.6, of: (name, at) => at === 12 }, delight: { map: a4Sweet(true), step: 0.6, of: (name, at) => at === 14 },
  soldier: { map: a4Hat, step: 0.6, of: (name, at) => at === 15 }, rocker: { map: a4Rocker, step: 0.55, of: (name, at) => at === 16 },
  box: { map: yuleBox, step: 0.6, of: (name) => name === 'Merry Box' },
  tv: { map: yuleTv, step: 0.6, of: (name) => name === 'Classic Christmas' },
  stove: { map: yuleStove, step: 0.6, of: (name) => name === 'Candy Cane' },
  santa: { map: yuleSanta, step: 0.6, of: (name) => name === 'Santas Nap' },
} });

// --- Goldenstar Keycap: Xiaoqinglin ------------------------------------------------------------------------------------
// A young qilin dressed up for a festival: a fat stitched muzzle, one eye showing under a long parting of hair, a ribbed
// horn, a big flower, and two wide sleeves, one of them holding a fan.

const QINGLIN_FALL = [0.16, 0.96, 0.12, 0.13, -0.24, 0.84, 0.3, 0.19, -0.6, 0.6, 0.32, 0.22, -0.84, 0.34, 0.2, 0.13];
const QINGLIN_LOCK = [0.1, 0.9, 0.36, 0.07, -0.2, 0.62, 0.52, 0.12, -0.4, 0.38, 0.52, 0.1, -0.68, 0.2, 0.4, 0.04];
const QINGLIN_SWEEP = [0.12, 0.96, 0.2, 0.13, 0.36, 0.84, 0.32, 0.16, 0.62, 0.68, 0.32, 0.13, 0.84, 0.56, 0.2, 0.05];
const QINGLIN_PETALS = [[11, 0.27, 0.06, 0.1], [9, 0.19, 0.15, 0.09], [6, 0.09, 0.21, 0.08]]; // how many, how far out, how high, how long
const QINGLIN_CUFF = [-0.92, 0.46, 0.02, 0.15, -0.95, 0.1, 0.08, 0.17, -0.9, -0.3, 0.14, 0.19, -0.8, -0.66, 0.2, 0.2, -0.5, -0.88, 0.28, 0.13];
const QINGLIN_ARM = [0.88, 0.36, 0.06, 0.13, 0.93, 0.02, 0.2, 0.18, 0.95, -0.34, 0.24, 0.17, 0.92, -0.56, 0.26, 0.17];

model('5df8e008', 'Goldenstar Keycap', 'Xiaoqinglin', 'body muzzle hair streak horn flower eye lash sleeve cuff fan collar', {
  muzzle: 'body', streak: 'hair', cuff: 'sleeve', collar: 'sleeve',
}, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.26, 1.1, 0.08, 0.2), 8);
  if (dist() > 1) return dist() - 0.65;
  if (n > -0.5) {
    // Head and muzzle.
    add(egg(x - 0.04, v - 0.2, n - 0.02, 0.84, 0.78, 0.5), 0);
    melt(egg(x - 0.2, v + 0.3 - 0.12 * (x - 0.2), n - 0.26, 0.62, 0.37, 0.42), 0.05, 1);
    // Hair, combed over from a parting under the horn.
    for (const p of [QINGLIN_FALL, QINGLIN_SWEEP]) { const d = tube(x, v, n, p); add(d < 0.07 ? d - 0.014 * sin((v * 0.8 + abs(x - 0.12) * 0.62) * 42) : d, 2); }
    { const d = tube(x, v, n, QINGLIN_LOCK); add(d < 0.07 ? d - 0.016 * sin((v * 0.8 - x * 0.6) * 50) : d, sin((v * 0.84 - x * 0.55) * 26 + 1.2) > 0.1 ? 3 : 2); }
    if (n > 0.1) {
      // The one eye, with thick lashes on its outer side.
      add(egg(x + 0.46, v - 0.02, n - 0.4, 0.21, 0.2, 0.17), 7);
      add(egg(x + 0.35, v - 0.03, n - 0.45, 0.2, 0.2, 0.17), 6);
      if (dist() < 0.04) {
        if (material() === 6) { paint(disc(x + 0.36, v - 0.0, 0.055, 0.085), 7); paint(disc(x + 0.4, v - 0.09, 0.04), 3); }
        if (material() < 2) {
          // The seam down the middle and round the muzzle, a nostril and a small open mouth.
          sink(abs(x - 0.32 + 0.12 * v) - 0.012, 0.025, material(), 0.02);
          sink(max(line(x, v, -0.1, -0.6, 0.12, -0.61, 0.035), -0.2), 0.05, 7, 0.02);
          sink(disc(x - 0.04, v + 0.18, 0.05, 0.025), 0.04, material(), 0.02);
        }
      }
    }
    // Collar, one fold over the other.
    add(tube(x, v, n, [-0.6, -0.76, 0.24, 0.08, 0.0, -0.9, 0.34, 0.1, 0.5, -0.76, 0.32, 0.09, 0.76, -0.56, 0.3, 0.06]), 11);
    add(tube(x, v, n, [-0.44, -0.72, 0.36, 0.05, 0.06, -0.77, 0.42, 0.06, 0.56, -0.62, 0.38, 0.05]), 3);
    // Sleeves.
    { const d = tube(x, v, n, QINGLIN_CUFF); add(d < 0.06 ? d - 0.022 * sin(x * 24 + v * 9) : d, 8); }
    if (material() === 8 && x < -0.6 && v > 0.28) paint(-1, 9);
    add(tube(x, v, n, QINGLIN_ARM), 8);
    add(egg(x - 0.9, v + 0.62, n - 0.3, 0.19, 0.16, 0.17), 9);
    add(ball(x - 0.88, v + 0.56, n - 0.46, 0.055), 4);
    // A hand holding the fan.
    const fx = x + 0.55, fv = v + 0.68, r = hypot(fx, fv), a = atan2(fx + 0.3 * fv, fv);
    if (fv > -0.12 && r < 0.75) add(smax(max(r - 0.56, abs(a + 0.06) - 0.72) * 0.9, abs(n - 0.46 - 0.024 * sin(a * 24)) - 0.045, 0.03), 10);
    add(egg(x + 0.5, v + 0.68, n - 0.46, 0.17, 0.13, 0.14), 1);
  }
  // Flower: rows of petals round a dome.
  { const p = x - 0.68, q = v - 0.86, s = n - 0.16, r = hypot(p, q); add(egg(p, q, s, 0.27, 0.27, 0.2), 5); if (r < 0.5) for (const [m, R, h, k] of QINGLIN_PETALS) { const w = (2 * PI) / m, a = atan2(q, p), i = a - w * round(a / w); add(egg(r * cos(i) - R, r * sin(i), s - h - 0.3 * (r - R), k, 0.075, 0.05), 5); } }
  // Horn.
  { const d = limb(x, v, n, 0.14, 0.9, 0.3, 0.17, 1.32, 0.4, 0.2, 0.04); add(d < 0.06 ? (d - 0.022 * sin(v * 42 + x * 12)) * 0.9 : d, 4); }
  return max(dist(), -z);
}, { step: 0.6, defaults: { lash: '#1c1a22', horn: '#b8863a' } });

// --- Goldenstar Keycap: Voidreaver: Vessel -------------------------------------------------------------------------------
// The beast that swallowed the dolls: a scowling ape's head with its jaws wrenched open round a doll of clear resin, one
// more doll sitting on its crown, a third at the back corner and a fourth stuck to its cheek, a thick mane between them.

const VOIDVESSEL_LIP = [0, 0.03, 0.72, 0.13, 0.36, 0.02, 0.66, 0.13, 0.7, -0.08, 0.46, 0.13, 0.88, -0.32, 0.2, 0.11];
const VOIDVESSEL_JAW = [0.86, -0.3, 0.12, 0.13, 0.84, -0.62, 0.22, 0.15, 0.54, -0.9, 0.24, 0.15, 0, -1.0, 0.22, 0.14];
const VOIDVESSEL_BROW = [0.1, 0.56, 0.5, 0.1, 0.34, 0.8, 0.4, 0.11, 0.62, 0.86, 0.28, 0.1, 0.82, 0.68, 0.2, 0.07];
const VOIDVESSEL_BAG = [0.2, 0.46, 0.54, 0.06, 0.46, 0.43, 0.5, 0.07, 0.8, 0.52, 0.26, 0.06];

const VOIDVESSEL_FANGS = [[0.74, -0.46, 0.4, 0.105], [0.7, -0.68, 0.44, 0.11], [0.5, -0.84, 0.46, 0.1]];
const VOIDVESSEL_MANE = [[0.92, 0.5, -0.14, 0.2], [0.95, 0.14, -0.1, 0.2], [0.94, -0.22, -0.08, 0.2], [0.92, -0.56, -0.06, 0.19], [0.0, 0.92, 0.2, 0.16], [0.3, 0.94, 0.06, 0.18], [0.62, 0.86, -0.06, 0.19]];

/** A doll's round head with stubby arms, k times life size. */
const voidvesselDoll = (p, q, s, k) => min(ball(p, q, s, 0.25 * k), limb(abs(p), q, s, 0.1 * k, -0.24 * k, 0, 0.3 * k, -0.3 * k, 0.06 * k, 0.1 * k, 0.06 * k));

model('c681192e', 'Goldenstar Keycap', 'Voidreaver - Vessel', 'body lip nose eye tooth cave goo mane', { lip: 'body', nose: 'lip', tooth: 'body', mane: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.3, 1.1, 0.06, 0.2), 0);
  if (dist() > 0.95) return dist() - 0.68;
  if (n > -0.4) {
    // Skull and cheeks, creased from the nose outwards.
    melt(egg(x, v - 0.34, n - 0.04, 0.82, 0.62, 0.42), 0.08, 0);
    melt(egg(x, v - 0.16, n - 0.3, 0.7, 0.3, 0.44), 0.14, 0);
    if (dist() < 0.06) swell(0.028 * smooth(0.2, 0.45, ax) * sin(atan2(v - 0.7, ax - 0.1) * 13 + 2 * sin(hypot(ax, v - 0.6) * 4)));
  }
  if (n > 0) {
    // Mouth, wide open.
    carve(egg(x, v + 0.44, n - 0.48, 0.7, 0.46, 0.44), 0.05, 5);
    if (v < 0.2) melt(tube(ax, v, n, VOIDVESSEL_JAW), 0.05, 0);
    if (v < 0.6) melt(tube(ax, v, n, VOIDVESSEL_LIP), 0.04, 1);
    if (v < 0.4) for (let i = 0; i < 4; i++) { const a = 0.1 + 0.185 * i; add(box(ax - a, v + 0.15 + 0.3 * a * a, n - 0.66 + 0.4 * a * a, 0.08, 0.12, 0.08, 0.05), 4); }
    if (v < 0.1) for (const [a, b, c, r] of VOIDVESSEL_FANGS) add(box(ax - a, v - b, n - c, r, r, r, 0.045), 4);
    // The doll on its tongue, a ring sunk into its face.
    const dv = v + 0.55, e = egg(x, dv, n - 0.48, 0.5, 0.42, 0.44);
    add(e, 6);
    if (e < 0.06) { const r = hypot(x, (dv + 0.08) * 0.95); swell(0.035 * smooth(0.06, 0.02, abs(r - 0.17)) - 0.03 * smooth(0.12, 0.06, r) + 0.03 * smooth(0.08, 0.03, hypot(ax - 0.26, dv - 0.22))); }
    // Broad nose with a hard ridge under it.
    melt(egg(ax - 0.14, v - 0.36, n - 0.68, 0.18, 0.12, 0.13), 0.05, 0);
    carve(egg(ax - 0.15, v - 0.31, n - 0.8, 0.07, 0.05, 0.08), 0.03, 5);
    add(limb(ax, v, n, 0.0, 0.17, 0.76, 0.19, 0.28, 0.74, 0.045, 0.035), 2);
    // Slanted eyes under heavy brows.
    if (v > 0) {
      carve(egg(ax - 0.48, v - 0.62 - 0.12 * (ax - 0.5), n - 0.56, 0.25, 0.17, 0.2), 0.05, 5);
      add(egg(ax - 0.48, v - 0.62 - 0.15 * (ax - 0.5), n - 0.42, 0.21, 0.145, 0.16), 3);
      melt(tube(ax, v, n, VOIDVESSEL_BROW), 0.05, 0);
      melt(tube(ax, v, n, VOIDVESSEL_BAG), 0.03, 0);
    }
  }
  // Mane: fat curls down both flanks and over the crown.
  if (ax > 0.5 || v > 0.4) for (const [a, b, c, r] of VOIDVESSEL_MANE) {
    const d = ball(ax - a, v - b, n - c, r);
    if (d < 0.14) melt(d - 0.03 * sin((ax - a) * 22 + sin((v - b) * 12) * 3), 0.1, 7);
  }
  add(voidvesselDoll(x + 0.1, v - 1.18, n - 0.16, 1.1), 6);
  if (dist() < 0.04 && material() === 6 && v > 0.9 && x < 0.3) { const p = abs(x + 0.1) - 0.1, q = v - 1.2; paint(max(abs(abs(p) - abs(q)) - 0.022, hypot(p, q) - 0.07, 0.26 - n), 5); }
  add(voidvesselDoll(x - 0.86, v - 0.9, n + 0.02, 0.92), 6);
  add(egg(x - 1.02, v + 0.02, n - 0.02, 0.17, 0.34, 0.28), 6);
  return max(dist(), -z);
}, { name: 'Voidreaver: Vessel', step: 0.68, defaults: { cave: '#171216' } });

// --- Goldenstar Keycap: Lexie ------------------------------------------------------------------------------------------
// An owl with a beetle for a hat: two polished wing cases that part over the crown, antlers grown from the middle, feather
// ears, and below them a broad pale face with slanted eyes and a ribbed beak, set in a collar of moss.

const LEXIE_ANTLER = [0.12, 0.27, 0.5, 0.06, 0.46, 0.27, 0.58, 0.12, 0.74, 0.46, 0.54, 0.15, 0.86, 0.8, 0.44, 0.11, 0.78, 1.16, 0.4, 0.03];
const LEXIE_FUR = [0.9, 0.14, 0.04, 0.14, 0.92, -0.3, 0.1, 0.16, 0.8, -0.78, 0.16, 0.16, 0.4, -0.93, 0.28, 0.14, 0, -0.95, 0.3, 0.13];

model('7855e5e7', 'Goldenstar Keycap', 'Lexie', 'body shell gap antler ear brow mask eye shine blush beak claw', { gap: 'shell', brow: 'ear', beak: 'antler', claw: 'beak' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.28, 1.08, 0.06, 0.2), 0);
  if (dist() > 1) return dist() - 0.65;
  if (n > -0.4) {
    { const d = tube(ax, v, n, LEXIE_FUR); melt(d < 0.1 ? d - 0.05 * noise(x * 7, v * 7, n * 7, 4) + 0.01 : d, 0.05, 0); }
    // Wing cases over a plain back.
    if (v > -0.2) {
      const low = (0.14 + 0.2 * ax - v) * 0.96;
      add(smax(egg(x, v - 0.52, n + 0.02, 0.9, 0.56, 0.5), low, 0.06), 2);
      add(smax(smax(egg(x, v - 0.52, n + 0.02, 0.96, 0.62, 0.58), low - 0.03, 0.08), 0.012 + 0.24 * max(0, v - 0.46) - ax, 0.06), 1);
    }
  }
  if (n > 0) {
    // The face, a wide mask with a lip along its lower edge.
    const m = rect(x, v + 0.33, 0.86, 0.45, 0.26);
    add(smax(m, egg(x, v + 0.3, n - 0.04, 1.14, 0.8, 0.54), 0.07), 6);
    add(tube(ax, v, n, [0, -0.78, 0.42, 0.035, 0.4, -0.79, 0.38, 0.035, 0.76, -0.7, 0.26, 0.03]), 10);
    // Eyes, their upper edge cut by the frown.
    const e = smax(egg(ax - 0.45, v + 0.15, n - 0.44, 0.27, 0.26, 0.17), (v + 0.01 - 0.42 * (ax - 0.45)) * 0.9, 0.05);
    add(e, 7);
    if (dist() < 0.03) {
      if (material() === 7) { const s = ax - 0.45 + (x < 0 ? -0.05 : 0.05); paint(disc(s, v + 0.12, 0.075, 0.07), 8); paint(disc(ax - 0.45, v + 0.29, 0.05, 0.05), 8); }
      else if (material() === 6) paint(disc(ax - 0.52, v + 0.54, 0.14, 0.08), 9);
    }
    // Beak: a wide shield narrowing to a point, ribbed down the middle.
    const b = poly(ax, v, [0, -0.19, 0.24, -0.17, 0.24, -0.27, 0.11, -0.56, 0.05, -0.8, 0, -0.82]);
    add(smax(b * 0.9, n - 0.72 + 0.5 * ax - (ax < 0.09 && v < -0.24 ? 0.03 * sin(v * 48) - 0.02 : 0), 0.04), 10);
    // Tufts for eyebrows.
    if (v > -0.3) { const u = every(ax - 0.6, 4, 0.15), k = ax - 0.6 - u; add(egg(u, v - 0.13 + 0.3 * k + 0.1 * u, n - 0.46 + 0.3 * k, 0.09, 0.14, 0.1), 5); }
  }
  // Feather ears and antlers.
  add(min(limb(ax, v, n, 0.7, 0.2, 0.3, 1.06, 0.46, 0.2, 0.1, 0.03), limb(ax, v, n, 0.74, 0.16, 0.26, 1.08, 0.26, 0.14, 0.08, 0.03)), 4);
  const h = min(tube(ax, v, n, LEXIE_ANTLER), limb(ax, v, n, 0.76, 0.56, 0.56, 0.58, 0.86, 0.6, 0.1, 0.03));
  add(h < 0.06 ? h - 0.01 * sin(ax * 20 + v * 9 + 2 * sin(v * 7)) : h, 3);
  add(egg(ax - 0.86, v + 0.94, n - 0.02, 0.17, 0.12, 0.16), 11);
  return max(dist(), -z);
}, { step: 0.62, defaults: { eye: '#1c1a1f', shine: '#f4f2ee' } });

// --- Goldenstar Keycap: Mixie ------------------------------------------------------------------------------------------
// A scarecrow of a girl: a square face with a carrot nose and a wide grin, bunches of dreadlocks, a horned hat with two
// hollow buttons on its brow, and a checked scarf wound round the whole key.

const MIXIE_ROLL = [0, -0.84, 0.24, 0.12, 0.5, -0.82, 0.22, 0.12, 0.84, -0.68, 0.04, 0.13, 0.96, -0.36, -0.2, 0.13];
const MIXIE_LOCKS = [[0.7, -0.52, 0.36], [0.84, -0.5, 0.3], [0.97, -0.4, 0.22], [1.07, -0.24, 0.14], [1.1, -0.06, 0.08]];

model('fe373ef', 'Goldenstar Keycap', 'Mixie', 'body face hat brim horn tip knob hair eye nose mouth', { tip: 'horn', horn: 'hat', brim: 'hat' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // Scarf: a wide lower turn and a narrower one above it.
  add(cap(x, y, z, 0.96, 0.06, 0, 0.42), 0);
  add(smax(smax(cap(x, y, z, 0.86, 0.1, 0, 1.1), z - 0.62 - 0.18 * (y + 1), 0.08), min(v + 0.7, n - 0.1), 0.05), 0);
  if (dist() > 1.4) return dist() - 1.1;
  add(tube(ax, v, n, MIXIE_ROLL), 0);
  if (dist() < 0.05 && n > -0.3) swell(-0.05 * smooth(0.035, 0, abs(v + 0.86 - 0.3 * max(0, ax - 0.6))));
  // Head.
  add(smax(cap(x, y, z, 0.74, 0.12, 0, 1.24), n - 0.32, 0.08), 1);
  // Hat, its rim round the forehead, a seam over the middle.
  const h = smax(cap(x, y, z, 0.84, 0.18, 0, 1.34), n - 0.4 - 0.1 * max(0, v - 0.3), 0.14);
  add(smax(h, (0.18 - v) * 0.98, 0.05), 2);
  if (dist() < 0.04 && material() === 2 && ax < 0.06) swell(-0.03 * smooth(0.03, 0.0, ax));
  add(smax(h - 0.06, abs(v - 0.17) - 0.075, 0.06), 3);
  if (v > 0.3) {
    // Horns at the corners, each with a second, shorter point.
    const p = min(limb(ax, v, n, 0.66, 0.7, 0.08, 0.86, 1.22, 0.12, 0.22, 0.025), limb(ax, v, n, 0.8, 0.74, 0.0, 1.1, 0.88, 0.04, 0.15, 0.025));
    melt(p, 0.08, 4);
    if (material() === 4) paint(min(0.97 - v, 0.96 - ax), 5);
    // Buttons, hollow in the middle.
    const b = ball(ax - 0.4, v - 0.58, n - 0.54, 0.175);
    add(smax(b, -ball(ax - 0.4, v - 0.56, n - 0.76, 0.09), 0.05), 6);
  }
  if (n > 0) {
    // Locks fanned out from the temples.
    for (const [a, b, c] of MIXIE_LOCKS) add(smax(limb(ax, v, n, 0.7, 0.12, 0.28, a, b, c, 0.05, 0.11), (ax - 0.7) * (a - 0.7) + (v - 0.12) * (b - 0.12) - (a - 0.7) ** 2 - (b - 0.12) ** 2, 0.03), 7);
    // Eyes like flat buttons, the nose a ribbed carrot, a grin from side to side.
    add(smax(disc(ax - 0.35, v + 0.08, 0.175), abs(n - 0.32) - 0.13, 0.07), 8);
    const q = limb(x, v, n, 0, 0.1, 0.42, 0, -0.34, 0.5, 0.115, 0.115);
    add(q < 0.05 ? q - 0.014 * sin(v * 52) : q, 9);
    add(tube(ax, v, n, [0, -0.58, 0.33, 0.06, 0.24, -0.56, 0.33, 0.06, 0.48, -0.45, 0.32, 0.04]), 10);
  }
  return max(dist(), -z);
}, { step: 0.64, defaults: { eye: '#1d1b1f' } });

// --- Goldenstar Keycap: Franky ------------------------------------------------------------------------------------------
// The monster's head as a flat-topped block: three staples along the seam in his forehead, a brow like a shelf over tired
// eyes, hardly any nose, and a wide mouth with six teeth left in it.

const FRANKY_BROW = [0, 0.2, 0.36, 0.09, 0.3, 0.24, 0.42, 0.12, 0.62, 0.24, 0.36, 0.12, 0.9, 0.14, 0.12, 0.09];
const FRANKY_BAG = [0.18, -0.13, 0.38, 0.045, 0.42, -0.21, 0.38, 0.055, 0.74, -0.11, 0.28, 0.045];
const FRANKY_TEETH = [[-0.51, 0.065], [-0.37, 0.075], [-0.16, 0.09], [0.12, 0.09], [0.34, 0.07], [0.48, 0.065]];

model('4b4fc1', 'Goldenstar Keycap', 'Franky', 'body light hollow hair eye tooth staple', { light: 'body', hollow: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.96, 0.14, 1.2, 0.18, 0.14), 0);
  if (dist() > 0.7) return dist() - 0.45;
  // Ears low on the sides.
  melt(egg(ax - 1.02, v - 0.02, n - 0.04, 0.12, 0.2, 0.14), 0.05, 0);
  if (n > -0.1) {
    if (dist() < 0.06) swell(0.03 * noise(x * 6, v * 6, n * 6, 9) - 0.015);
    // Jowls, lips and a square chin.
    melt(egg(ax - 0.62, v + 0.28, n - 0.12, 0.32, 0.3, 0.24), 0.1, 0);
    melt(egg(x, v + 0.24, n - 0.18, 0.5, 0.14, 0.24), 0.08, 0);
    melt(egg(x, v + 0.78, n - 0.1, 0.52, 0.22, 0.3), 0.1, 0);
    melt(tube(ax, v, n, [0, -0.58, 0.36, 0.09, 0.4, -0.55, 0.32, 0.09, 0.7, -0.4, 0.2, 0.06]), 0.06, 0);
    carve(egg(ax - 0.45, v + 0.02, n - 0.48, 0.34, 0.2, 0.26), 0.05, 2);
    carve(smax(disc(x, v + 0.42 - 0.08 * x * x, 0.72, 0.1), 0.12 - n, 0.03), 0.04, 2);
    add(egg(ax - 0.44, v + 0.01, n - 0.3, 0.24, 0.16, 0.15), 4);
    melt(tube(ax, v, n, FRANKY_BROW), 0.05, 1);
    melt(tube(ax, v, n, FRANKY_BAG), 0.04, 1);
    // Nose, turned up so far that it is all nostrils.
    melt(limb(x, v, n, 0, 0.1, 0.44, 0, -0.08, 0.54, 0.09, 0.13), 0.05, 1);
    melt(egg(ax - 0.11, v + 0.14, n - 0.48, 0.08, 0.1, 0.1), 0.04, 1);
    carve(limb(ax, v, n, 0.05, -0.08, 0.68, 0.08, -0.17, 0.6, 0.03, 0.045), 0.02, 2);
    for (const [a, r] of FRANKY_TEETH) add(egg(x - a, v + 0.43 - 0.08 * a * a, n - 0.36 + 0.24 * a * a, r, r * 1.2, 0.09), 5);
    if (dist() < 0.05 && v > 0.2) {
      // The seam, and a fresh cut over one eye.
      sink(max(abs(v - 0.62 - 0.02 * sin(x * 9)) - 0.018, abs(x - 0.08) - 0.62), 0.05, 2, 0.02);
      sink(min(line(x, v, 0.2, 0.46, 0.54, 0.3, 0.018), line(x, v, 0.48, 0.42, 0.42, 0.3, 0.014)), 0.05, 2, 0.02);
    }
    for (const a of [-0.36, 0, 0.38]) add(box(x - a, v - 0.63, n - 0.2, 0.075, 0.115, 0.075, 0.03), 6);
  }
  // Hair: a flat black mat whose edge hangs over the forehead in uneven points.
  const w = 0.93 + 0.05 * sin(x * 13 + 1) + 0.045 * sin(x * 23);
  add(smax(wedge(x, y, z, 0.96, 0.14, 1.2, 0.18, 0.14) - 0.02 - 0.09 * noise(x * 5, y * 5, z * 5, 2), (w - v) * 0.8, 0.05), 3);
  if (z < 0.16) paint(-1, 3);
  return max(dist(), -z);
}, { step: 0.62, defaults: { hair: '#1f1d20', eye: '#17151a' } });

// --- Goldenstar Keycap: Acedia --------------------------------------------------------------------------------------------
// A lump of folded skin that is nearly all mouth: loose gums with small teeth hang in a gape as wide as the face, and two
// tiny eyes sit far out at the edges.

const ACEDIA_GAPE = [-0.62, 0.3, -0.3, 0.24, 0.1, 0.2, 0.5, 0.26, 0.72, 0.16, 0.66, -0.1, 0.42, -0.42, 0.16, -0.64, -0.14, -0.62, -0.32, -0.36, -0.4, -0.06];
const ACEDIA_UPPER = [-0.58, 0.18, 0.26, 0.09, -0.28, 0.12, 0.36, 0.11, 0.12, 0.08, 0.4, 0.11, 0.46, 0.12, 0.34, 0.1, 0.66, 0.08, 0.24, 0.07];
const ACEDIA_LOWER = [-0.34, -0.16, 0.24, 0.09, -0.26, -0.42, 0.34, 0.13, 0.0, -0.54, 0.4, 0.14, 0.26, -0.44, 0.36, 0.13, 0.5, -0.16, 0.24, 0.09];
const ACEDIA_PEGS = [[-0.52, 0.09, 0.32, 0.06], [-0.38, 0.05, 0.38, 0.065], [-0.22, 0.02, 0.44, 0.07], [0.02, 0.01, 0.46, 0.075], [0.22, 0.03, 0.44, 0.07], [0.42, 0.05, 0.4, 0.065], [0.58, 0.05, 0.32, 0.055], [-0.32, -0.24, 0.34, 0.07], [-0.24, -0.44, 0.46, 0.09], [0.0, -0.56, 0.52, 0.1], [0.24, -0.46, 0.48, 0.095], [0.42, -0.26, 0.38, 0.07]];
const ACEDIA_FOLDS = [
  [-0.84, 0.12, 0.2, 0.1, -0.72, -0.12, 0.3, 0.13, -0.62, -0.42, 0.32, 0.1], [-0.92, -0.12, 0.08, 0.1, -0.84, -0.46, 0.14, 0.12, -0.58, -0.76, 0.24, 0.1, -0.1, -0.92, 0.28, 0.08],
  [0.74, -0.2, 0.26, 0.12, 0.62, -0.52, 0.3, 0.12, 0.3, -0.8, 0.34, 0.11, -0.16, -0.8, 0.34, 0.1, -0.46, -0.6, 0.32, 0.08], [0.96, -0.3, 0.0, 0.12, 0.88, -0.6, 0.06, 0.12, 0.62, -0.84, 0.14, 0.1],
  [-0.5, 0.46, 0.3, 0.12, -0.1, 0.38, 0.38, 0.13, 0.3, 0.42, 0.38, 0.12, 0.6, 0.36, 0.3, 0.09], [-0.6, 0.78, 0.12, 0.1, -0.16, 0.66, 0.24, 0.13, 0.34, 0.74, 0.18, 0.11, 0.74, 0.62, 0.1, 0.1],
];

model('e361291e', 'Goldenstar Keycap', 'Acedia', 'body mask gum tooth inner tongue eye mark', { mask: 'body', mark: 'mask', gum: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.94, 0.24, 1.14, 0.12, 0.22), 0);
  if (dist() > 0.7) return dist() - 0.42;
  // Rolls of skin over the back and the sides.
  if (dist() < 0.1) swell(0.045 * smooth(0.1, 0.35, z) * sin(z * 11 + 2.4 * sin(y * 4 + 1) + 1.6 * sin(x * 5)) - 0.01);
  if (n > -0.2) {
    const p = x + 0.05 * sin(v * 8 + 1) + 0.03 * sin(v * 17), q = v + 0.05 * sin(x * 7) + 0.03 * sin(x * 15 + 2);
    for (const f of ACEDIA_FOLDS) melt(tube(p, q, n, f) * 0.9, 0.09, 0);
    if (dist() < 0.06) swell(0.05 * noise(x * 5, v * 5, n * 5, 3) - 0.02);
    melt(egg(x - 0.84, v - 0.0, n - 0.12, 0.24, 0.3, 0.24), 0.05, 0);
    // The pale face lies over all of it, with a ragged edge.
    if (dist() < 0.05) paint(max(disc(x - 0.05, v + 0.02, 1.0, 0.94) + 0.16 * (noise(x * 3.4, v * 3.4, 2, 5) - 0.35), 0.0 - n), 1);
  }
  if (n > -0.1) {
    const g = poly(x, v, ACEDIA_GAPE) - 0.05;
    carve(smax(g, 0.02 - n, 0.06), 0.06, 4);
    if (g < 0.2) {
      const t = egg(x - 0.1, v + 0.22, n - 0.06, 0.42, 0.24, 0.16);
      add(t < 0.08 ? (t - 0.035 * sin(x * 24) * sin(v * 26 + x * 7)) * 0.9 : t, 5);
      const u = tube(x, v, n, ACEDIA_UPPER), l = tube(x, v, n, ACEDIA_LOWER);
      add(min(u, l), 2);
      for (const [a, b, c, r] of ACEDIA_PEGS) add(egg(x - a, v - b, n - c, r, r * 1.1, r), 3);
    }
    // Eyes no bigger than beads.
    add(egg(x + 0.84, v - 0.36, n - 0.2, 0.105, 0.18, 0.12), 6);
    { const p = (x - 0.6) * 0.92 + (v - 0.46) * 0.38, q = (v - 0.46) * 0.92 - (x - 0.6) * 0.38; add(egg(p, q, n - 0.38, 0.17, 0.11, 0.12), 6); }
    if (dist() < 0.04 && material() < 2) paint(disc((x + 0.06) * 0.8 + (v - 0.44) * 0.6, (v - 0.44) * 0.8 - (x + 0.06) * 0.6, 0.13, 0.065), 7);
  }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#1a191d', inner: '#1f1b1f' } });

// --- Goldenstar Keycap: Pudge --------------------------------------------------------------------------------------------
// The butcher: a wide doughy face with a chin like two loaves, a stone-grey nose, black eyes in sore red rims, a strap
// stapled over one of them, bloody stumps of teeth, and thick green locks laid round it like a wreath.

const PUDGE_HAIR = [0.98, -0.24, -0.1, 0.12, 1.0, 0.16, -0.02, 0.18, 0.88, 0.54, 0.06, 0.22, 0.56, 0.82, 0.12, 0.23, 0, 0.94, 0.16, 0.22];
const PUDGE_LIDS = [0.2, 0.08, 0.36, 0.05, 0.32, -0.06, 0.42, 0.045, 0.5, -0.09, 0.42, 0.045, 0.66, 0.02, 0.34, 0.045, 0.7, 0.14, 0.28, 0.03];
const PUDGE_STUMPS = [[-0.54, 0.1, -0.34], [-0.3, 0.12, -0.35], [0.22, 0.11, -0.37], [0.45, 0.105, -0.34], [0.66, 0.08, -0.28]];

model('6e3bf61', 'Goldenstar Keycap', 'Pudge', 'body hair nose eye rim tooth blood dark strap plate', { rim: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.24, 1.1, 0.08, 0.2), 0);
  if (dist() > 0.9) return dist() - 0.55;
  if (n > -0.5) {
    melt(egg(x, v + 0.0, n - 0.0, 0.92, 0.84, 0.4), 0.1, 0);
    // Chin in two loaves, then the cheeks hanging over the mouth.
    melt(egg(ax - 0.42, v + 0.72, n - 0.12, 0.5, 0.36, 0.46), 0.05, 0);
  }
  if (n > 0) {
    carve(smax(disc(x, v + 0.37 - 0.24 * x * x, 0.86, 0.115), 0.16 - n, 0.03), 0.04, 7);
    melt(egg(ax - 0.36, v + 0.14, n - 0.3, 0.4, 0.17, 0.24), 0.06, 0);
    if (ax < 0.05 && v < -0.48) carve(max(ax - 0.022, 0.34 - n, -0.72 - v), 0.04, 7);
    // Brow in folds, with the eyes sunk below it.
    melt(tube(ax, v, n, [0.08, 0.27, 0.46, 0.11, 0.42, 0.38, 0.46, 0.13, 0.8, 0.24, 0.2, 0.1]), 0.08, 0);
    if (v > 0.44 && dist() < 0.05) swell(0.025 * sin(v * 34 + 3 * ax * ax));
    carve(egg(ax - 0.46, v - 0.1, n - 0.54, 0.27, 0.2, 0.28), 0.05, 4);
    add(egg(ax - 0.46, v - 0.1, n - 0.24, 0.24, 0.17, 0.14), 3);
    add(tube(ax, v, n, PUDGE_LIDS), 4);
    { const d = egg(x, v - 0.07, n - 0.58, 0.22, 0.19, 0.2); add(d < 0.06 ? d - 0.04 * noise(x * 11, v * 11, n * 11, 6) + 0.02 : d, 2); }
    for (const [a, r, b] of PUDGE_STUMPS) add(egg(x - a, v - b, n - 0.5 + 0.34 * a * a, r, r * 1.15, 0.1), 5);
    if (material() === 5) paint(-(v + 0.37 - 0.2 * x * x + 0.03 * sin(x * 40)), 6);
    // The strap over his left eye, and a riveted plate on the chin.
    if (x > 0) {
      if (dist() < 0.1) raise(max(abs(x - 0.52 + 0.1 * (v - 0.4)) - 0.075, abs(v - 0.46) - 0.24), 0.06, 8, 0.02);
      if (dist() < 0.1) raise(max(abs(x - 0.5) - 0.05, abs(v + 0.15) - 0.07), 0.05, 8, 0.02);
      add(limb(x, v, n, 0.38, 0.4, 0.66, 0.66, 0.46, 0.56, 0.045), 9);
      const p = (x - 0.8) * 0.9 - (v + 0.78) * 0.42, q = (v + 0.78) * 0.9 + (x - 0.8) * 0.42;
      add(box(p, q, n - 0.36 + 0.5 * p, 0.13, 0.19, 0.07, 0.03), 9);
      if (material() === 9 && q < 0.2 && x > 0.6) paint(abs(p) - 0.05, 8);
    }
  }
  // Ear, tucked in behind the hair.
  add(egg(ax - 0.98, v + 0.34, n + 0.06, 0.1, 0.17, 0.13), 0);
  // Locks: a rope of hair round the head, deeply ribbed.
  if (v > -0.6) { const d = tube(ax, v, n, PUDGE_HAIR); add(d < 0.09 ? (d - 0.05 * sin(atan2(v - 0.1, ax) * 17 + (x > 0 ? 0 : 1.4) - n * 4)) * 0.8 : d - 0.03, 1); }
  return max(dist(), -z);
}, { step: 0.6, defaults: { eye: '#17151a', dark: '#241416', tooth: '#ece6e0', blood: '#c41c20' } });
