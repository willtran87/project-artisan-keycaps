// Twenty more sculpts, modelled by eye from archive photos like those in models6.js.

import {
  begin, add, melt, carve, paint, swell, dist, smax, clamp,
  ball, egg, box, limb, disc, rect, line, poly, slab, cap, tube, unrollY, smin, material,
} from '../../render/sdf.js';
import { every, square, visage, roundEar, pointEar, bowTie } from '../parts.js';
import { noise } from '../../render/noise.js';
import { model, C, S, wedge } from './models2.js';

const { abs, max, min, hypot, sin, cos, atan2, round } = Math;

// --- Fraktal Kaps: Dolly v1 --------------------------------------------------------
// A sheep, or something wearing one: a domed cap with little horns, a bulging face low
// on the front, buttons for eyes and thick lips stuck open on crooked teeth.

model('26d1b51e', 'Fraktal Kaps', 'Dolly v1', 'body face horn eye nose tooth mouth', { face: 'body', horn: 'body', eye: 'horn', nose: 'horn', tooth: 'horn', mouth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(smax(wedge(x, y, z, 0.8, 0.1, 1.3, 0.3, 0.3), hypot(x * 0.92, y * 0.62, z * 0.9) - 1.08, 0.16), 0);
  if (dist() < 0.06) swell(0.035 * noise(x * 7, y * 7, z * 7, 3) - 0.015);
  add(tube(ax, y, z, [0.46, 0.28, 1.06, 0.18, 0.58, 0.4, 1.26, 0.14, 0.54, 0.56, 1.46, 0.035]), 2);
  melt(tube(ax, y, z, [0.84, 0.0, 0.82, 0.07, 0.9, 0.14, 0.72, 0.09, 0.93, 0.06, 0.5, 0.07]), 0.03, 2);
  if (n > 0) {
    melt(egg(x, v + 0.2, n - 0.18, 0.72, 0.78, 0.4), 0.05, 1);
    // Buttons with a cross cut in each.
    const p = ax - 0.28, q = v - 0.21, r = hypot(p, q), t = n + 0.16 * q + 0.14 * p;
    add(slab(r - 0.2, t, 0.3, 0.6, 0.06), 3);
    carve(slab(r - 0.13, t, 0.55, 1, 0.02), 0.03, 3);
    add(slab(max(min(abs(p + q), abs(p - q)) * 0.71 - 0.035, r - 0.13), t, 0.3, 0.59, 0.03), 3);
    melt(egg(x, v + 0.1, n - 0.55, 0.18, 0.14, 0.17), 0.05, 4);
    carve(ball(ax - 0.08, v + 0.14, n - 0.72, 0.045), 0.02, 4);
    // Mouth stuck half open on a few crooked teeth, one corner lower than the other.
    const m = v + 0.53 - 0.14 * x, e = rect(x, m, 0.29 - 0.4 * m, 0.16, 0.1);
    melt(hypot(e - 0.03, n - 0.5) - 0.1, 0.12, 1);
    carve(max(e, 0.4 - n), 0.04, 6);
    const i = round(x / 0.14 + 0.5) & 1;
    add(box(every(x, 4, 0.14), m - 0.12 + 0.03 * i, n - 0.43, 0.066, 0.08, 0.1, 0.035), 5);
    add(box(every(x, 5, 0.14), m + 0.12 - 0.04 * (i ^ 1), n - 0.43, 0.066, 0.07, 0.1, 0.035), 5);
  }
  return dist();
}, { step: 0.75 });

// --- Key Capital: Salem ---------------------------------------------------------------
// A cat, or what is left of one: a skull mask with pricked ears laid on the front of a
// plain key, its four broad teeth jutting out over the skirt.

const SALEM = [-0.2, 0.68, 0.3, 0.7, 0.58, 0.84, 0.86, 1.12, 0.84, 0.72, 0.72, 0.2, 0.72, -0.12, 0.86, -0.38, 0.92, -0.76, -0.2, -0.76];
model('6f565229', 'Key Capital', 'Salem', 'body skull eye nose tooth', { skull: 'body', nose: 'eye', tooth: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.08, 1.02, 0.24, 0.1), 0);
  if (n > -0.2) {
    add(slab(poly(ax, v, SALEM) + 0.02, n + 0.08 * ax * ax, -0.02, 0.44, 0.16), 1);
    // Big oval sockets, the bridge of the nose running down between them.
    const sock = disc(ax - 0.31, v - 0.23, 0.245, 0.34);
    melt(hypot(sock - 0.02, n - 0.38) - 0.05, 0.06, 1);
    carve(max(sock, 0.2 - n), 0.06, 1);
    add(egg(ax - 0.31, v - 0.23, n - 0.26, 0.23, 0.325, 0.19), 2);
    carve(max(poly(ax, v, [-0.02, 0.02, 0.02, 0.02, 0.1, -0.15, -0.02, -0.12]), 0.36 - n), 0.02, 3);
    melt(box(every(x, 4, 0.435), v + 0.56 + 0.3 * n - 0.1, n - 0.24, 0.222, 0.25, 0.23, 0.1), 0.06, 4);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#161418' } });

// --- Matae Keycaps: Shibakey --------------------------------------------------------------
// Chin down, paws up: a wide, smooth dog's head lying on the key, white cheeks sweeping
// out from the muzzle and a paw at each front corner.

model('f436029c', 'Matae Keycaps', 'Shibakey', 'body cheek ear eye nose pad', { cheek: 'pad', ear: 'pad', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.1, 0.86, 0.16, 0.12), 0);
  pointEar(ax, y, z, 0.64, 0.4, 1.1, 0.34, 0.5, 0.3, 0, 2);
  if (n > -0.3) {
    paint(max(ax - 0.27, v + 0.3, 0.05 - n), 1);
    // The head bulges out over the chest; the white part stands a little proud of it.
    add(egg(x, v - 0.18, n - 0.06, 0.98, 0.72, 0.58), 0);
    if (v < 0.4) {
      const w = max(v - 0.2 + 0.62 * ax - 0.8 * ax * ax, -0.42 - v);
      swell(0.035 * clamp(-w / 0.05));
      paint(w, 1);
    }
    melt(egg(x, v - 0.03, n - 0.54, 0.24, 0.16, 0.14), 0.08, 1);
    add(egg(x, v - 0.11, n - 0.67, 0.1, 0.07, 0.06), 4);
    if (n > 0.5) paint(min(line(ax, v, 0, 0.06, 0, -0.02, 0.014), line(ax, v, 0, -0.02, 0.13, -0.05, 0.016)), 4);
    add(ball(ax - 0.37, v - 0.22, n - 0.5, 0.14), 3);
    add(ball(ax - 0.34, v - 0.28, n - 0.615, 0.035), 1);
    add(egg(ax - 0.2, v - 0.48, n - 0.57, 0.08, 0.09, 0.05), 1);
    // Paws held up beside the chin.
    const px = ax - 0.64, py = v + 0.62, pn = n - 0.32;
    add(egg(px, py, pn, 0.32, 0.36, 0.26), 0);
    add(egg(px, py + 0.09, pn - 0.2, 0.15, 0.11, 0.075), 5);
    const a = atan2(py + 0.09, px), t = clamp(round((a - 0.35) / 0.8), 0, 3) * 0.8 + 0.35;
    add(egg(px - 0.2 * cos(t), py + 0.09 - 0.21 * sin(t), pn - 0.2, 0.072, 0.085, 0.065), 5);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#1c1a1e', pad: '#f4f0e8' } });

// --- Bad Habit Caps: The Tiki-Key ------------------------------------------------------------
// A mask with two big leaves for eyebrows, a nose as long as its face and tombstones for teeth.

model('b0b3735f', 'Bad Habit Caps', 'The Tiki-Key', 'body nose panel leaf tooth eye', { nose: 'body', panel: 'nose', leaf: 'nose', tooth: 'panel', eye: 'panel' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.08, 0.98, 0.16, 0.08), 0);
  if (dist() > 0.7) return dist() - 0.45;
  // A fan of plumes along the back, uneven at the top.
  const f = every(x, 7, 0.24), i = round((x - f) / 0.24);
  add(limb(f, v, n, 0, 0.3, 0.08, f * 0.1, 0.9 - 0.2 * x * x + 0.05 * sin(i * 5), 0.06 - 0.05 * ax, 0.13, 0.11), 0);
  if (dist() < 0.05 && v > 0.2) swell(0.012 * sin(x * 60));
  // Jaw, with a frilled gum along it.
  add(box(x, v + 0.92 + 0.12 * x * x, n - 0.24, 0.98, 0.19, 0.3, 0.1), 0);
  add(limb(ax, v, n, 0, -0.72, 0.5, 0.9, -0.84, 0.46, 0.085) - 0.012 * sin(x * 38), 0);
  // Two teeth a side, wider at the gum end than the jaw can hold, neither quite straight.
  const far = ax > 0.55, tx = ax - (far ? 0.72 : 0.38) + (far ? 0.12 : -0.1) * (v + 0.5), tv = v + 0.5 + (far ? 0.03 : 0);
  add(box(tx * (1 + 0.5 * tv), tv, n - 0.34, 0.16, far ? 0.16 : 0.19, 0.16, 0.05), 4);
  add(ball(ax - 0.38, v + 0.2, n - 0.3, 0.17), 5);
  // Leaves, ribbed, broad at the temples and coming to a point beside the nose.
  const p = (ax - 0.6) * 0.83 + (v - 0.2) * 0.56, q = (v - 0.2) * 0.83 - (ax - 0.6) * 0.56;
  const w = 0.27 * (1 + 0.35 * p);
  add(egg(p, q, n - 0.34, 0.5, w, 0.2) - 0.016 * sin((p + abs(q) * 0.8) * 46) + 0.03 * clamp(1 - abs(q) / 0.03), 3);
  // The nose starts as wide as the forehead and reaches down between the teeth.
  const h = clamp((v + 0.52) / 1.45), t = 0.13 + 0.03 * clamp(1 - h * 6) + 0.21 * h ** 2.4;
  add(smax(smax(ax - t, abs(v - 0.21) - 0.76, 0.05), abs(n - 0.32 - 0.22 * (1 - h * 0.7)) - 0.17, 0.06) * 0.85, 1);
  paint(max(ax - t + 0.075, abs(v - 0.27) - 0.64), 2);
  if (dist() < 0.04 && ax < t - 0.06 && v < 0.5) swell(-0.014 * clamp(1 - abs(v - 0.16 * round(v / 0.16)) / 0.02));
  return dist();
}, { step: 0.62 });

// --- Deathcaps: Topre Blanks/Sets -----------------------------------------------------------------
// The Topre key cap itself: tall, with a deep round dish.

model('1465d85d', 'Deathcaps', 'Topre Blanks/Sets', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.66, 0.05, 0.02, 1.1), 0);
  carve(ball(x, y - 0.06, z - 3.02, 2.0), 0.05, 0);
  return dist();
});

// --- Just Another Keymaker: Spooder v2 ----------------------------------------------------------------
// A jumping spider with its legs tucked in: round abdomen behind, a cushion of a head in
// front, a row of stubby fingers under its eyes.

model('df6a9e7d', 'Just Another Keymaker', 'Spooder v2', 'body back leg eye', { back: 'body', leg: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.8, 0.2, 0, 0.5), 2);
  add(egg(x, y - 0.38, z - 0.8, 0.86, 0.68, 0.68), 1);
  // Three legs a side swept back like wing ribs, and a thick one at each front corner.
  add(tube(ax, y, z, [0.6, -0.1, 0.62, 0.16, 0.94, 0.2, 0.62, 0.15, 1.05, 0.52, 0.58, 0.09]), 2);
  add(tube(ax, y, z, [0.62, -0.16, 0.42, 0.18, 0.97, 0.16, 0.4, 0.16, 1.07, 0.56, 0.38, 0.1]), 2);
  add(tube(ax, y, z, [0.66, -0.2, 0.22, 0.2, 0.99, 0.14, 0.2, 0.16, 1.05, 0.6, 0.18, 0.12]), 2);
  add(tube(ax, y, z, [0.7, -0.2, 0.56, 0.2, 0.84, -0.54, 0.5, 0.23, 0.82, -0.82, 0.16, 0.19]), 2);
  // Its head, the flat top folded over at the front like a cushion.
  add(box(x, y + 0.36, z - 0.56, 0.72, 0.46, 0.42, 0.26), 0);
  melt(box(x, v - 0.1, n - 0.4, 0.78, 0.3, 0.24, 0.22), 0.1, 0);
  carve(egg(x, v - 0.12, n - 0.8, 0.62, 0.19, 0.22), 0.1, 0);
  if (y < 0) {
    for (const a of [0.15, 0.44]) add(tube(ax, y, z, [a, -0.7, 0.52, 0.15, a * 1.06, -0.86, 0.34, 0.155, a * 1.1, -0.9, 0.1, 0.12]), 2);
    add(ball(ax - 0.265, y + 0.76, z - 0.68, 0.22), 3);
    add(ball(ax - 0.64, y + 0.65, z - 0.72, 0.12), 3);
    add(ball(ax - 0.79, y + 0.46, z - 0.68, 0.085), 3);
    add(ball(ax - 0.8, y + 0.32, z - 0.86, 0.1), 3);
  }
  return dist();
}, { step: 0.85, defaults: { eye: '#121014' } });

// --- KBK-KWK: Wrapped II ----------------------------------------------------------------------------------
// A key bandaged by someone in a hurry: broad strips laid across it, torn at the ends and
// worn into holes, the key showing between them.

model('52225ce2', 'KBK-KWK', 'Wrapped II', 'body wrap', { wrap: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.16, 0, 1.0), 0);
  if (dist() > 0.2) return dist() - 0.09;
  // Unroll the key front to back; strips lie across it, and round the sides at a slant.
  const side = abs(x) > abs(y) && z < 0.95;
  const q = (side ? y * 0.6 + (z - 1) * 0.7 : unrollY(y, z)) + 0.05 + 0.15 * x * sin(round(y * 1.6) * 2.3 + 1);
  const i = round(q / 0.44), f = q - i * 0.44, k = sin(i * 2.4 + 1);
  // How far each strip reaches to either side before it frays into fingers.
  const fray = 0.16 * sin(f * 42 + i) + 0.1 * noise(q * 6, i, 0, 4), reach = max(x - 0.68 - 0.3 * k, -x - 0.7 + 0.3 * sin(i * 1.7)) + fray;
  const d = max(abs(f) - 0.09 - 0.12 * noise(x * 2.5, i * 3.7, 0, 2), reach);
  const hx = x / 0.17 + i * 0.37, holes = hypot((hx - round(hx)) * 0.17, (f - 0.05 * sin(round(hx) * 5 + i)) * 1.1) - 0.045 * clamp(sin(round(hx) * 7.3 + i * 2.1) * 3);
  const t = max(d, -holes);
  if (t < 0) { paint(-1, 1); swell(0.05 * clamp(-t / 0.04) + 0.008 * sin(f * 38 + 5 * noise(x * 2, f * 3, i, 3))); }
  return dist();
}, { step: 0.6 });

// --- SodieCaps: Blanks (Cherry Style) ---------------------------------------------------------------------------
// The plain key everyone starts from: low, square and slightly scooped.

model('571c13a4', 'SodieCaps', 'Blanks (Cherry Style)', 'body', {}, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.02, 0.06, 0.9), 0);
  return dist();
});

// --- Bludgeoned Kaps: Dante ------------------------------------------------------------------------------------------
// Abandon all hope: a square-headed man whose face fills the key, small horns at the
// corners, bushy brows, about to say something.

model('534645b', 'Bludgeoned Kaps', 'Dante', 'body eye horn mouth tooth', { eye: 'body', horn: 'body', mouth: 'body', tooth: 'body' }, (X, y, z) => {
  const Z = z - 0.6, V = y * C + Z * S, n = Z * C - y * S, k = 1.2, x = X / k, ax = abs(x), v = (V - 0.1) / k;
  begin();
  add(wedge(X, y, z, 0.9, 0.16, 1.3, 0.3, 0.4), 0);
  melt(tube(abs(X), y, z, [0.7, 0.62, 1.08, 0.19, 0.82, 0.68, 1.28, 0.13, 0.86, 0.78, 1.46, 0.03]), 0.06, 2);
  add(egg(abs(X) - 0.97, y - 0.1, z - 0.7, 0.14, 0.2, 0.32), 0);
  carve(egg(abs(X) - 1.09, y - 0.02, z - 0.72, 0.1, 0.1, 0.2), 0.04, 0);
  if (n > 0) {
    // Cheekbones, and brows in tufts that slope towards the nose.
    melt(egg(ax - 0.5, v + 0.1, n - 0.26, 0.26, 0.22, 0.17), 0.12, 0);
    carve(egg(ax - 0.38, v - 0.13, n - 0.5, 0.27, 0.15, 0.2), 0.08, 0);
    melt(tube(ax, v, n, [0.1, 0.27, 0.38, 0.075, 0.38, 0.41, 0.36, 0.085, 0.66, 0.3, 0.27, 0.06]), 0.06, 0);
    if (v > 0.18 && v < 0.55 && dist() < 0.05) swell(0.007 * sin((ax * 1.4 - v) * 26));
    add(egg(ax - 0.38, v - 0.13, n - 0.28, 0.17, 0.1, 0.1), 1);
    melt(tube(ax, v, n, [0.2, 0.15, 0.34, 0.03, 0.38, 0.24, 0.37, 0.038, 0.58, 0.12, 0.28, 0.03]), 0.03, 0);
    melt(tube(ax, v, n, [0.2, 0.08, 0.34, 0.03, 0.38, 0.0, 0.35, 0.038, 0.58, 0.08, 0.28, 0.03]), 0.04, 0);
    melt(limb(x, v, n, 0, 0.32, 0.34, 0, -0.16, 0.54, 0.09, 0.12), 0.08, 0);
    melt(ball(ax - 0.13, v + 0.18, n - 0.44, 0.09), 0.05, 0);
    carve(egg(ax - 0.08, v + 0.27, n - 0.51, 0.035, 0.03, 0.05), 0.02, 3);
    // Mouth turned down at the corners.
    melt(egg(x, v + 0.48, n - 0.28, 0.44, 0.22, 0.16), 0.1, 0);
    const m = v + 0.45 + 0.5 * x * x;
    melt(limb(ax, v, n, 0, -0.37, 0.46, 0.34, -0.45, 0.36, 0.055, 0.035), 0.04, 0);
    carve(egg(x, m, n - 0.48, 0.3, 0.05, 0.18), 0.03, 3);
    add(box(every(x + 0.02, 4, 0.09), m - 0.03, n - 0.37, 0.034, 0.03, 0.05, 0.015), 4);
    melt(limb(ax, v, n, 0, -0.54, 0.46, 0.24, -0.55, 0.38, 0.06, 0.035), 0.04, 0);
    melt(egg(x, v + 0.76, n - 0.27, 0.26, 0.14, 0.16), 0.1, 0);
  }
  return dist();
}, { step: 0.85 });

// --- Bowbie: Bearbie -----------------------------------------------------------------------------------------------------
// A teddy pressed into the top of a key.

model('758d0880', 'Bowbie', 'Bearbie', 'body ear eye muzzle cheek bow paw pad', { ear: 'pad', cheek: 'pad', bow: 'pad', paw: 'body', muzzle: 'pad' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.86, 0.12, 0, 0.94), 0);
  if (dist() > 0.7) return dist() - 0.5;
  roundEar(ax, y, z, 0.68, 0.64, 1.02, 0.34, 0, 1);
  if (z > 0.7) {
    const T = z - 0.94;
    melt(egg(x, y - 0.28, T + 0.1, 0.76, 0.5, 0.2), 0.1, 0);
    add(egg(ax - 0.42, y - 0.4, T - 0.07, 0.14, 0.165, 0.15), 2);
    add(ball(ax - 0.38, y - 0.47, T - 0.2, 0.045), 3);
    add(egg(x, y - 0.15, T - 0.09, 0.32, 0.2, 0.13), 3);
    add(egg(x, y - 0.26, T - 0.2, 0.08, 0.06, 0.05), 2);
    if (z > 1.02) paint(min(line(ax, y, 0, 0.24, 0, 0.1, 0.018), hypot(ax - 0.065, max(y - 0.1, 0)) - 0.085 > 0 || y > 0.1 ? 1 : abs(hypot(ax - 0.065, y - 0.1) - 0.065) - 0.018), 2);
    add(egg(ax - 0.62, y - 0.14, T - 0.03, 0.15, 0.065, 0.06), 4);
    add(slab(bowTie(x, y + 0.2, 0.22), z, 0.8, 1.06, 0.06), 5);
    add(ball(x, y + 0.2, T - 0.09, 0.065), 5);
    // Arms are only a crease; the feet have all the toes.
    melt(tube(ax, y, z, [0.74, -0.08, 0.9, 0.09, 0.54, -0.2, 0.93, 0.075, 0.66, -0.34, 0.9, 0.08]), 0.05, 0);
    add(egg(ax - 0.53, y + 0.58, T, 0.3, 0.25, 0.115), 6);
    add(egg(ax - 0.53, y + 0.67, T - 0.09, 0.18, 0.115, 0.07), 7);
    add(ball(every(ax - 0.53, 4, 0.13), y + 0.46 + 0.9 * (ax - 0.53) ** 2, T - 0.09, 0.055), 7);
  }
  return dist();
}, { step: 0.85, defaults: { eye: '#17151a' } });

// --- Goldenstar Keycap: Hungercorn ------------------------------------------------------------------------------------------------
// Something with a face inside its mouth, and another mouth inside that.

const CORN_C = cos(0.95), CORN_S = sin(0.95);
model('212fd3f3', 'Goldenstar Keycap', 'Hungercorn', 'body hood face eye pupil tooth tongue nail mouth', { hood: 'body', face: 'body', tooth: 'nail', tongue: 'hood', mouth: 'pupil' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.68, v = y * CORN_C + Z * CORN_S, n = Z * CORN_C - y * CORN_S - 0.06;
  begin();
  add(smax(cap(x, y, z, 0.92, 0.3, 0, 1.34), n - 0.18, 0.2), 0);
  if (dist() < 0.05 && n < 0.2) swell(0.015 * sin((y + ax * 0.6) * 24));
  if (n > -0.35) {
    // The outer mouth: a thick hood with flat teeth under its lip.
    const lip = tube(ax, v, n, [0, 0.82, 0.2, 0.15, 0.46, 0.74, 0.22, 0.15, 0.8, 0.44, 0.2, 0.14, 0.92, 0.02, 0.2, 0.13, 0.84, -0.44, 0.26, 0.13, 0.62, -0.78, 0.32, 0.13]);
    add(egg(x, v - 0.02, n - 0.04, 0.8, 0.74, 0.28), 2);
    add(lip, 1);
    add(egg(every(x, 7, 0.18), v - 0.7 + 0.42 * x * x, n - 0.36, 0.1, 0.105, 0.085), 7);
    add(egg(every(x, 3, 0.25), v - 0.52 + 0.6 * x * x, n - 0.32, 0.15, 0.15, 0.15), 1);
    // Inner face, a broad muzzle sewn up the middle with an eye at each edge.
    melt(egg(x, v - 0.12, n - 0.2, 0.66, 0.34, 0.3), 0.05, 2);
    carve(limb(x, v, n, 0, 0.4, 0.46, 0, 0.0, 0.52, 0.014), 0.02, 4);
    paint(max(min(abs(x + (v - 0.18) * 0.6), abs(x - (v - 0.18) * 0.6)) - 0.016, abs(v - 0.18) - 0.07, 0.3 - n), 4);
    add(egg(ax - 0.61, v - 0.1, n - 0.32, 0.18, 0.2, 0.15), 3);
    paint(max(disc(ax - 0.59, v - 0.09, 0.055, 0.1), 0.3 - n), 4);
    melt(tube(ax, v, n, [0.44, 0.22, 0.37, 0.05, 0.6, 0.31, 0.36, 0.055, 0.78, 0.16, 0.28, 0.05]), 0.02, 2);
    // Its mouth, teeth above and a great lolling tongue.
    add(egg(x, v + 0.42, n - 0.2, 0.64, 0.42, 0.24), 8);
    const w = every(x, 7, 0.17);
    add(egg(w, v + 0.09 + 0.42 * x * x, n - 0.49 + 0.3 * x * x, 0.1, 0.115, 0.11), 5);
    add(egg(x, v + 0.5, n - 0.42, 0.42, 0.38, 0.3) - 0.03 * noise(x * 9, v * 9, 1, 3), 6);
    // Claws curl round from behind; stubby feet below.
    for (const [px, pv, pn] of [[0.84, -0.22, 0.38], [0.8, -0.46, 0.42], [0.68, -0.68, 0.44]]) add(egg(ax - px, v - pv, n - pn, 0.105, 0.115, 0.09), 7);
    add(ball(ax - 0.74, v + 0.8, n - 0.34, 0.23), 0);
  }
  return dist();
}, { step: 0.7, defaults: { pupil: '#17131a', nail: '#f0e0b0' } });

// --- Nightcaps: Eggface, Nest Egg ----------------------------------------------------------------------------------------------------------
// The whole egg this time, as wide as the key and nearly as tall again, low in its nest.

const EGG_C = cos(1.1), EGG_S = sin(1.1);
model('1e1d612c', 'Nightcaps', 'Eggface - Nest Egg', 'body nest eye', { nest: 'body', eye: 'body' }, (x, y, z) => {
  const Z = z - 0.45, v = y * EGG_C + Z * EGG_S, n = Z * EGG_C - y * EGG_S;
  begin();
  add(cap(x, y, z, 0.88, 0.2, 0, 0.24), 1);
  // Folds of cloth, or roots, wound round the bottom.
  const a = atan2(y, x), R = hypot(x, y) * 0.4 + square(x, y) * 0.6;
  add(hypot(R - 0.85 - 0.03 * sin(a * 5), (z - 0.16 - 0.04 * sin(a * 3 + 1)) * 0.9) - 0.15 - 0.025 * sin(a * 7 + (z + R) * 17), 1);
  add(hypot(R - 0.86, z - 0.33 - 0.05 * sin(a * 4 + 0.6)) - 0.075 - 0.02 * sin(a * 9 - z * 19), 1);
  const t = 1 + 0.2 * max(0, z - 0.6);
  add(egg(x * t, (y - 0.02) * t, z - 0.78, 0.98, 0.96, 1.07) * 0.86, 0);
  // One calm face low on the front, the nest parting for its chin.
  if (y < 0 && z < 1.3) {
    visage(x, v, n, 0.92, -0.02, 0.83, 0, 2, 0);
    paint(max(disc(abs(x) - 0.255, v - 0.095 - 0.15 * (abs(x) - 0.255), 0.15, 0.07), 0.6 - n), 2);
  }
  return dist();
}, { name: 'Eggface: Nest Egg', step: 0.8 });

// --- trmk: Kepler ----------------------------------------------------------------------------------------------------------------------------------
// A square head with one enormous wet eye, a mop of thick hair swept to one side, and a
// frill of beads over its feet.

const KEP_C = cos(0.86), KEP_S = sin(0.86), KEPLER = [-0.76, -1.4, -0.78, -0.34, -0.64, 0.0, -0.3, 0.3, 0.1, 0.52, 0.46, 0.6, 0.66, 0.36, 0.78, -0.06, 0.82, -1.4];
model('e13958c2', 'trmk', 'Kepler', 'body hair lid eye pupil tear shirt trim', { lid: 'body', tear: 'lid', shirt: 'body', trim: 'tear', hair: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.66, v = y * KEP_C + Z * KEP_S, n = Z * KEP_C - y * KEP_S - 0.08;
  begin();
  const head = smax(cap(x, y, z, 0.88, 0.12, 0, 1.24), n - 0.26, 0.16);
  add(head, 0);
  if (head > 0.5) return head - 0.3;
  // The lower lip of the block, two feet under it and the beads between.
  melt(box(x, v + 0.76, n - 0.14, 0.9, 0.2, 0.2, 0.08), 0.04, 6);
  add(egg(ax - 0.36, y + 0.88, z - 0.08, 0.36, 0.19, 0.14), 0);
  if (n > 0) add(egg(every(x, 9, 0.2), v + 0.96, n - 0.3, 0.115, 0.1, 0.12), 7);
  // Ropes of hair fall from a parting right of the middle, lower on one cheek than the other.
  const low = (x < 0 ? 0.34 : 0.46) + 0.05 * sin(n * 13) - z, edge = n > 0 ? max(-poly(x, v, KEPLER), low) : low;
  const comb = (n > 0.1 && ax < 0.86) || z > 1.1 ? atan2(x - 0.4, 1.3 - v) * 25 + 5 * noise(x * 1.8, v * 1.2, 1, 7) : (ax > 0.75 && y < 0.8 ? n * 22 + z * 4 : x * 22 + z * 3);
  if (max(head, edge) < 0.35) add(smax(head - 0.07 - 0.05 * abs(cos(comb)) - 0.025 * sin(comb * 0.29), edge + 0.06 * cos(comb * 0.7), 0.06), 1);
  if (n > 0) {
    const w = v + 0.06, X = x + 0.02;
    melt(egg(X, w, n - 0.24, 0.48, 0.38, 0.17), 0.08, 2);
    carve(egg(X, w, n - 0.52, 0.37, 0.24, 0.22), 0.05, 2);
    add(egg(X, w, n - 0.22, 0.36, 0.27, 0.22), 3);
    paint(max(hypot(X, w) - 0.16, 0.3 - n), 4);
    melt(tube(abs(X), v, n, [0, 0.2, 0.4, 0.055, 0.24, 0.15, 0.35, 0.05, 0.42, -0.04, 0.26, 0.035]), 0.03, 2);
    // Tears pooling under it.
    add(limb(x, v, n, 0.02, -0.24, 0.34, 0.05, -0.5, 0.32, 0.055, 0.085), 5);
    add(limb(x, v, n, -0.1, -0.24, 0.34, -0.12, -0.38, 0.32, 0.05, 0.07), 5);
    add(limb(x, v, n, 0.14, -0.22, 0.33, 0.19, -0.38, 0.31, 0.045, 0.065), 5);
  }
  return dist();
}, { step: 0.7, defaults: { eye: '#ece8e4', pupil: '#201c20' } });

// --- Bogan Caps: Goonblank ---------------------------------------------------------------------------------------------------------------------------
// An innocent blank until you see the front of it: the whole sloping face is an open
// mouth, teeth hung from the arch and standing along the bottom edge.

const GOON_C = cos(0.85), GOON_S = sin(0.85);
/** The nearest of eight teeth hung from an arch of radius R, seen flat; t is the angle along it. */
const hung = (x, q, t, R, gap, a, b) => {
  const j = clamp(round(t / gap + 0.5), -3, 4), i = (j - 0.5) * gap, k = R * (1 + 0.1 * sin(2 * i) ** 2);
  const u = x - k * sin(i), w = q - (k * cos(i)) / 0.84 - 0.025 * (j & 1), c = cos(i * 0.5), s = sin(i * 0.5);
  return rect(u * c - w * s, u * s + w * c, a, b, 0.055);
};
model('aaf50b3e', 'Bogan Caps', 'Goonblank', 'body tooth mouth tongue', { mouth: 'body', tooth: 'body', tongue: 'mouth' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * GOON_C + Z * GOON_S, n = Z * GOON_C - y * GOON_S;
  begin();
  add(smax(cap(x, y, z, 0.72, 0.03, 0, 1.08), n - 0.46, 0.05), 0);
  if (n > -0.2) {
    // Polar coordinates round the middle of the bottom lip; r is the arch of the mouth.
    const q = v + 0.9, r = (ax ** 2.6 + max(0, q * 0.9) ** 2.6) ** (1 / 2.6), t = atan2(x, q * 0.84);
    const arch = (q > 0 ? r : ax) - 0.84;
    melt(max(hypot(r - 0.86, n - 0.42) - 0.06, 0.12 - q), 0.1, 0);
    carve(max(arch, 0.04 - n), 0.05, 2);
    // Gums, teeth, and what dangles at the back.
    add(max(hypot((r - 0.75) * 0.8, n - 0.4) - 0.1, -q), 2);
    add(smax(hung(x, q, t, 0.67, 0.29, 0.1, 0.15), abs(n - 0.45) - 0.1, 0.07), 1);
    add(box(every(x, 8, 0.2), q + 0.02 - 0.2 * x * x, n - 0.39, 0.094, 0.13, 0.095, 0.055), 1);
    melt(limb(ax, q, n, 0, 0.54, 0.3, 0.28, 0.44, 0.22, 0.1, 0.065), 0.04, 3);
    melt(limb(x, q, n, 0, 0.5, 0.3, 0, 0.3, 0.34, 0.075, 0.105), 0.05, 3);
    add(egg(x, q - 0.04, n - 0.04, 0.42, 0.2, 0.12), 3);
  }
  return dist();
}, { step: 0.75 });

// --- trmk: Nell & Herc -----------------------------------------------------------------------------------------------------------------------------------------
// A small round-faced girl under a bear: its head is her hood and takes the upper half.

model('95d107ca', 'trmk', 'Nell & Herc', 'body muzzle nose eye fang face hair lip blush collar', { muzzle: 'fang', collar: 'body', blush: 'lip', nose: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.16, 0.84, 0.14, 0.16), 9);
  if (dist() < 0.1) swell(0.06 * noise(x * 8, y * 8, z * 8, 9));
  // The bear, worn low, its brim standing out over her forehead.
  roundEar(ax, y, z, 0.74, 0.62, 1.16, 0.18, 0, 7);
  add(smax(wedge(x, y, z, 0.96, 0.24, 1.2, 0.5, 0.3) - 0.02, -0.04 - 0.22 * x * x - v, 0.16), 0);
  if (dist() < 0.05 && v > -0.2) swell(0.014 * noise(x * 13, v * 8, n * 8, 4));
  if (n > -0.1) {
    melt(egg(x, v - 0.24, n - 0.44, 0.44, 0.32, 0.27), 0.05, 1);
    add(egg(x, v - 0.4, n - 0.66, 0.17, 0.14, 0.13), 2);
    carve(ball(ax - 0.06, v - 0.35, n - 0.79, 0.03), 0.02, 2);
    carve(max(abs(v - 0.08) - 0.024, ax - 0.29, 0.5 - n), 0.02, 2);
    add(limb(ax, v, n, 0.29, 0.1, 0.58, 0.3, -0.06, 0.6, 0.05, 0.014), 4);
    add(ball(ax - 0.48, v - 0.5, n - 0.5, 0.095), 3);
    // Nell, all cheeks, her fringe parted off the middle and tied in a bun at each side.
    add(egg(x, v + 0.5, n - 0.29, 0.74, 0.46, 0.4), 5);
    add(limb(x, v, n, 0.2, -0.06, 0.48, -0.62, -0.32, 0.36, 0.15, 0.13) - 0.022 * sin((v * 0.95 - x * 0.31) * 36), 6);
    add(limb(x, v, n, 0.2, -0.06, 0.48, 0.64, -0.3, 0.36, 0.14, 0.13) - 0.022 * sin((v * 0.89 + x * 0.46) * 36), 6);
    add(ball(ax - 0.76, v + 0.46, n - 0.26, 0.17) - 0.016 * sin((ax + v) * 40), 6);
    add(ball(ax - 0.33, v + 0.52, n - 0.62, 0.095), 3);
    add(egg(ax - 0.47, v + 0.71, n - 0.5, 0.12, 0.08, 0.07), 8);
    add(ball(ax - 0.07, v + 0.7, n - 0.65, 0.09), 7);
    add(ball(x, v + 0.79, n - 0.62, 0.08), 7);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#17151a', fang: '#f6f2ec', face: '#f0c8b0' } });

// --- YoungsterHarris: Hang In There (HIT) Blank ----------------------------------------------------------------------------------------------------------------------
// A blank with a rope across the top.

model('edb7e2a5', 'YoungsterHarris', 'Hang In There (HIT) Blank', 'body rope', { rope: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  add(cap(x, y, z, 0.76, 0.05, 0.04, 0.96), 0);
  if (z > 0.6) {
    const d = min(
      tube(ax, y, z, [0.03, 0.36, 1.02, 0.07, 0.16, 0.12, 0.98, 0.07, 0.25, -0.18, 0.97, 0.075, 0.26, -0.38, 0.97, 0.075, 0.17, -0.58, 0.97, 0.075, 0.0, -0.66, 0.97, 0.075]),
      tube(x, y, z, [0, 0.36, 1.03, 0.075, 0, 0.62, 1.0, 0.075, 0, 0.86, 0.86, 0.07]),
      tube(x, y, z, [-0.1, 0.34, 1.06, 0.06, 0.06, 0.42, 1.09, 0.065, 0.3, 0.5, 1.02, 0.045]),
    );
    // Two strands laid round each other.
    const along = y > 0.3 ? y * 1.2 : atan2(y + 0.12, x) * 0.3 * (x < 0 ? -1 : 1);
    add(d - 0.01 - 0.012 * sin(along * 40 + (ax - 0.2) * 20), 1);
  }
  return dist();
}, { step: 0.75 });

// --- Bogan Caps: Blindbag V2 ------------------------------------------------------------------------------------------------------------------------------------------------
// A face stretched over the front of a key: scalp pulled to a point at each corner, big
// hollow eyes, and from the middle down nothing but mouth.

const BAG = [-0.2, 0.64, 0.3, 0.64, 0.58, 0.76, 0.86, 1.04, 0.82, 0.62, 0.72, 0.2, 0.76, -0.1, 0.92, -0.6, 0.96, -1.02, -0.2, -1.02];
model('29fc687', 'Bogan Caps', 'Blindbag V2', 'body face eye tooth mouth tongue gum', { face: 'body', gum: 'mouth', tongue: 'gum' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * GOON_C + Z * GOON_S, n = Z * GOON_C - y * GOON_S;
  begin();
  add(smax(cap(x, y, z, 0.8, 0.06, 0, 1.08), n - 0.3, 0.06), 0);
  if (n > -0.2) {
    add(slab(poly(ax, v, BAG) + 0.02, n + 0.1 * ax * ax, -0.02, 0.46, 0.14), 1);
    // Sockets with heavy bags under them.
    const e = hypot(ax - 0.28, (v - 0.34) * 0.9);
    melt(hypot(e - 0.21, n - 0.43) - 0.055, 0.06, 1);
    melt(tube(ax, v, n, [0.1, 0.16, 0.42, 0.05, 0.3, 0.06, 0.44, 0.06, 0.52, 0.14, 0.38, 0.04]), 0.06, 1);
    carve(max(e - 0.19, 0.24 - n), 0.05, 1);
    add(egg(ax - 0.28, v - 0.34, n - 0.24, 0.18, 0.2, 0.12), 2);
    // The mouth, measured as in Goonblank: r is its arch, t the angle along it.
    const q = v + 0.92, r = (ax ** 2.4 + max(0, q * 0.9) ** 2.4) ** (1 / 2.4), t = atan2(x, q * 0.84);
    add(max(hypot(r - 0.86, n - 0.44) - 0.09 - 0.02 * cos(t * 25), -q), 1);
    carve(max((q > 0 ? r : ax) - 0.82, 0.04 - n), 0.05, 4);
    add(max(hypot((r - 0.75) * 0.8, n - 0.4) - 0.1, -q), 6);
    add(smax(hung(x, q, t, 0.67, 0.27, 0.095, 0.17), abs(n - 0.48) - 0.1, 0.07), 3);
    // Tonsils, tongue, and the lower teeth crowded into the corners.
    add(tube(ax, q, n, [0.28, 0.42, 0.18, 0.07, 0.08, 0.44, 0.24, 0.07, 0, 0.3, 0.28, 0.08]), 6);
    add(egg(ax - 0.15, q - 0.08, n - 0.3, 0.26, 0.17, 0.2), 5);
    add(box(every(ax - 0.62, 3, 0.16), q - 0.06 - 0.2 * (ax - 0.4), n - 0.38, 0.078, 0.12, 0.09, 0.05), 3);
  }
  return dist();
}, { step: 0.7, defaults: { tooth: '#f2ead8', mouth: '#2a1820' } });

// --- Hunger Work Studio: Hungerkey -------------------------------------------------------------------------------------------------------------------------------------------------------
// The first of the Hunger family: an ape's head thrown right back. The eyes are deep holes at the
// foot of the front slope, the nose lies above them, and behind the arched upper lip the whole back
// half of the key is mouth: it gapes from wall to wall, dips at the corners, and a fat tongue spills over the jaw.

/** The rim of the mouth, right half: from the middle of the upper lip down the cheek and round the jaw. */
const HUNGER_LIP = [0, -0.07, 1.25, 0.06, 0.34, -0.03, 1.22, 0.06, 0.62, 0.09, 1.06, 0.065, 0.82, 0.29, 0.8, 0.07, 0.9, 0.56, 0.7, 0.065, 0.82, 0.85, 0.76, 0.06, 0.44, 0.96, 0.68, 0.06, 0, 0.97, 0.64, 0.06];
const HUNGER_JAW = [[0.8, 0.6, 0.6], [0.76, 0.76, 0.6], [0.62, 0.86, 0.58]];

/** Spots on the tongue, off to one side: across, and along it from the throat to the tip. */
const HUNGER_SPOTS = [[-0.33, 0.54], [-0.08, 0.62], [0.28, 0.56], [0.12, 0.82], [0.38, 0.86], [-0.23, 0.84], [-0.4, 1.04], [0.02, 1.08], [0.28, 1.14], [-0.2, 1.3], [0.15, 1.38]];

model('ecd6c20', 'Hunger Work Studio', 'Hungerkey', 'body eye pupil tooth tongue mouth spot hair', { eye: 'body', pupil: 'eye', mouth: 'body', spot: 'tongue', hair: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  // The face slopes up to the lip, the mouth slopes down again behind it.
  add(smax(smax(cap(x, y, z, 0.9, 0.12, 0, 1.6), n - 0.5, 0.16), (z - 1.24 + 0.64 * y) * 0.84, 0.06), 0);
  if (dist() > 0.6) return dist() - 0.3;
  if (z > 0.35) {
    carve(limb(ax, y, z, 0.64, 0.42, 1.24, 1.3, 0.46, 1.06, 0.4), 0.12, 0);
    melt(tube(ax, y, z, HUNGER_LIP), 0.06, 0);
    // The mouth itself, hollowed out under the lip as well.
    const gape = smax(box(x, y - 0.42, z - 1.12, 0.83, 0.51, 0.78, 0.3), 0.4 * x * x - 0.04 - y, 0.05);
    carve(gape, 0.03, 5);
    carve(egg(x, y - 0.2, z - 0.78, 0.64, 0.4, 0.3), 0.04, 5);
    paint(max(gape, dist() - 0.05) + 0.03, 5);
    melt(limb(x, y, z, 0, 0.0, 1.06, 0, 0.17, 0.98, 0.05, 0.07), 0.04, 5);
    if (material() === 5) swell(0.012 * sin(hypot(y - 0.75, z - 0.8) * 60));
    for (let i = 0, t = every(x, 9, 0.152), c = x - t; i < 1; i++) add(limb(t, y - 0.38 * c * c, z + 0.46 * c * c, 0, -0.03, 1.23, 0, 0.05, 1.38, 0.07, 0.048), 3);
    for (const [a, b, c] of HUNGER_JAW) add(limb(ax, y, z, a, b, c, a - 0.03, b - 0.01, c + 0.24, 0.085, 0.055), 3);
    // The tongue: two long lobes with a crease between them, up out of the throat and over the jaw.
    const lobe = tube(ax, y, z, [0.19, 0.38, 0.5, 0.2, 0.21, 0.54, 0.92, 0.235, 0.21, 0.78, 0.98, 0.23, 0.17, 1.02, 0.74, 0.17]);
    add(smin(lobe, tube(x, y, z, [0, 0.38, 0.5, 0.18, 0, 0.54, 0.87, 0.19, 0, 0.78, 0.93, 0.19, 0, 1.0, 0.72, 0.13]), 0.06), 4);
    if (material() === 4 && dist() < 0.05) for (const [a, b] of HUNGER_SPOTS) paint(hypot(x - a, y - 0.6 * (z - 1.2) - b) - 0.07, 6);
  }
  if (n > 0.1 && y < -0.04) {
    // A broad flat nose with two nostrils; heavy folds run from it over the cheeks and round the eyes.
    melt(egg(x, v - 0.07, n - 0.47, 0.25, 0.19, 0.2), 0.08, 0);
    melt(egg(ax - 0.21, v - 0.05, n - 0.5, 0.13, 0.13, 0.13), 0.05, 0);
    carve(egg(ax - 0.16, v - 0.03, n - 0.64, 0.07, 0.055, 0.12), 0.03, 5);
    melt(hypot(hypot(ax - 0.16, (v - 0.03) * 1.15) - 0.1, n - 0.63) - 0.04, 0.04, 0);
    melt(tube(ax, v, n, [0.26, 0.2, 0.5, 0.05, 0.46, 0.08, 0.5, 0.07, 0.84, 0.04, 0.4, 0.05]), 0.09, 0);
    melt(tube(ax, v, n, [0.2, -0.06, 0.5, 0.05, 0.44, -0.12, 0.5, 0.065, 0.84, -0.24, 0.38, 0.05]), 0.09, 0);
    if (dist() < 0.05) {
      swell(0.004 * sin(v * 30 + 9 * ax * ax + 4 * noise(x * 4, v * 4, 1, 5)) * clamp(ax * 4 - 0.8) * clamp(v * 6 + 2.4));
    }
    // Eyes: deep round holes in a rolled rim, each with a ball at the bottom.
    const e = hypot(ax - 0.46, v + 0.52);
    melt(hypot(e - 0.245, n - 0.47) - 0.065, 0.08, 0);
    carve(max(e - 0.205, 0.22 - n), 0.05, 1);
    add(egg(ax - 0.46, v + 0.52, n - 0.25, 0.2, 0.2, 0.12), 2);
    // A tuft of hair stands between them.
    const t = ax + 0.07 * noise(x * 12, v * 9, 1, 3) + 0.14 * abs(v + 0.42);
    if (v < -0.1 && t < 0.2 && material() === 0) { swell(0.02 * clamp(4 - t * 20) * (0.6 + sin(x * 48 + 6 * noise(x * 3, v * 5, 2, 6)))); if (t < 0.18) paint(-1, 7); }
  } else if (z < 0.75 && dist() < 0.05) swell(0.006 * sin((x + y) * 24 + 2.5 * sin(z * 9 + x * 3)) * clamp((0.75 - z) * 5) * clamp(z * 5 - 0.6)); // fur on the sides
  if (material() === 0 && z < 0.55 && ax > 0.8 && y < -0.3 && z - 0.3 * noise(x * 8, y * 8, z * 3, 7) < 0.3 - 0.4 * (y + 0.6)) paint(-1, 7);
  return dist();
}, { step: 0.65 });

// --- Resin Party: Microdose -------------------------------------------------------------------------------------------------------------------------------------------------------------------
// Take one, twice daily.

model('6b2c9354', 'Resin Party', 'Microdose', 'body pill half', { half: 'pill' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.72, 0.05, 0.05, 1.0), 0);
  if (z > 0.7) {
    const p = (x + 0.02) * 0.87 + (y - 0.04) * 0.5, q = (y - 0.04) * 0.87 - (x + 0.02) * 0.5;
    add(limb(p, q, z, 0, -0.32, 1.02, 0, 0.0, 1.02, 0.275), 2);
    add(limb(p, q, z, 0, 0.0, 1.02, 0, 0.32, 1.02, 0.295), 1);
    if (q < -0.03) paint(limb(p, q, z, 0, -0.32, 1.02, 0, 0.0, 1.02, 0.325), 2);
  }
  return dist();
});

// --- Artkey: Voidwalker --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------
// A helmet with a screen for eyes and a skull underneath.

model('45303993', 'Artkey', 'Voidwalker', 'body frame screen skull mouth disc ring tab knob hose', { frame: 'body', skull: 'body', disc: 'body', ring: 'disc', tab: 'ring', knob: 'ring', hose: 'tab', mouth: 'frame' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.05, 1.02, 0.34, 0.06), 0);
  if (dist() > 0.7) return dist() - 0.4;
  // Speakers over the ears.
  const e = disc(ax - 0.9, v + 0.06, 0.21, 0.37);
  add(slab(e, n, -0.1, 0.36, 0.05), 6);
  add(slab(e + 0.055, n, 0, 0.41, 0.03), 5);
  add(slab(e + 0.13, n, 0, 0.45, 0.03), 6);
  if (n > -0.3) {
    add(slab(rect(x, v + 0.0, 0.62, 0.78, 0.06), n, 0, 0.42, 0.04), 1);
    carve(max(rect(x, v + 0.0, 0.54, 0.7, 0.05), 0.24 - n), 0.03, 4);
    add(box(x, v - 0.24, n - 0.24, 0.52, 0.42, 0.2, 0.06), 2);
    // The bottom half of a face, cheekbones curling down at the ends.
    add(egg(x, v + 0.32, n - 0.32, 0.34, 0.17, 0.16), 3);
    melt(tube(ax, v, n, [0, -0.29, 0.38, 0.1, 0.28, -0.26, 0.38, 0.1, 0.46, -0.32, 0.36, 0.095, 0.5, -0.42, 0.34, 0.06]), 0.04, 3);
    carve(poly(ax, v, [0.01, -0.18, 0.06, -0.31, 0.01, -0.3]) + max(0, 0.4 - n), 0.02, 4);
    add(box(every(x, 4, 0.15), v + 0.49, n - 0.36, 0.07, 0.125, 0.1, 0.035), 3);
    // Tabs above and below, and a valve with a hose off to one side.
    add(box(x, v - 0.86, n - 0.1, 0.34, 0.15, 0.2, 0.05), 7);
    carve(ball(ax - 0.2, v - 0.86, n - 0.32, 0.03), 0.02, 4);
    add(box(x, v + 0.84, n - 0.3, 0.36, 0.15, 0.18, 0.05), 7);
    add(ball(x + 0.02, v + 0.82, n - 0.52, 0.16), 8);
    const t = tube(x, v, n, [0.2, -0.92, 0.4, 0.09, 0.56, -0.96, 0.36, 0.1, 0.82, -0.78, 0.32, 0.1, 0.88, -0.46, 0.3, 0.09]);
    add(t - 0.014 * sin(atan2(v + 0.4, x - 0.3) * 34), 9);
  }
  return dist();
}, { step: 0.8, defaults: { screen: '#1c2026' } });
