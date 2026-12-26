// A third set of forty sculpts by number of colorways, modelled by eye from archive photos.
// The other half is in models7.js. Like those in models2.js, they keep their archive ids.

import {
  begin, add, melt, carve, paint, swell, dist, material, smax, smin, smooth, clamp,
  ball, egg, box, limb, disc, rect, line, poly, slab, cap, tube, unrollY,
} from '../../render/sdf.js';
import { every, square, roundEar, bowTie } from '../parts.js';
import { noise } from '../../render/noise.js';
import { model, C, S, wedge } from './models2.js';

const { abs, max, min, hypot, sin, cos, atan2, round, exp } = Math;

/** The points of tube() rounded off: a curve through x, y, z, radius, ..., cut into k pieces between two points. */
export const bend = (p, k = 3) => {
  const out = [], n = p.length / 4, at = (i, c) => p[clamp(i, 0, n - 1) * 4 + c];
  for (let i = 0; i < n - 1; i++) for (let s = 0; s < k; s++) {
    const t = s / k;
    for (let c = 0; c < 4; c++) {
      const a = at(i - 1, c), b = at(i, c), d = at(i + 1, c), e = at(i + 2, c);
      out.push(b + 0.5 * t * (d - a + t * (2 * a - 5 * b + 4 * d - e + t * (3 * (b - d) + e - a))));
    }
  }
  return [...out, ...p.slice(-4)];
};

/** The same curve in short pieces that know how far they reach, so that rope() can pass over those that are far off. */
export const cord = (p, k) => {
  const q = bend(p, k), out = [];
  for (let i = 0; i < q.length - 4; i += 12) {
    const s = q.slice(i, i + 16), n = s.length / 4, mid = (c) => { let t = 0; for (let j = 0; j < n; j++) t += s[j * 4 + c] / n; return t; };
    const a = mid(0), b = mid(1), c = mid(2);
    let r = 0;
    for (let j = 0; j < n; j++) r = max(r, hypot(s[j * 4] - a, s[j * 4 + 1] - b, s[j * 4 + 2] - c) + s[j * 4 + 3]);
    out.push({ s, a, b, c, r });
  }
  return out;
};
/** Distance to a cord(); no more than what is there already plus k, the reach of melt(). */
export const rope = (x, y, z, pieces, k = 0) => {
  let d = dist() + k;
  for (const p of pieces) if (hypot(x - p.a, y - p.b, z - p.c) - p.r < d) d = min(d, tube(x, y, z, p.s));
  return d;
};

// --- Key Capital: Capthulhu -------------------------------------------------------------
// The Great Old One, brain and all. A smooth wedge of a brow scowls over four slanted eyes, two in each
// raised corner of the head; it narrows to a nose that splits into two thick arms, a big upside-down V
// round a small dark mouth with a row of knobbly teeth. More feelers hang down outside and along the flanks.

const CTHULHU_ARM = cord([0.02, 0.2, 0.46, 0.13, 0.12, -0.02, 0.54, 0.16, 0.31, -0.28, 0.55, 0.18, 0.48, -0.56, 0.5, 0.18, 0.52, -0.84, 0.44, 0.16, 0.38, -1.02, 0.38, 0.12]);
const CTHULHU_OUTER = cord([0.3, 0.14, 0.34, 0.1, 0.56, 0.02, 0.38, 0.14, 0.78, -0.2, 0.34, 0.16, 0.87, -0.52, 0.28, 0.16, 0.82, -0.84, 0.22, 0.14, 0.6, -1.06, 0.18, 0.11]);
const CTHULHU_SIDE = [
  [0.8, 0.02, 0.92, 0.12, 0.92, -0.06, 0.64, 0.14, 0.93, -0.26, 0.34, 0.14, 0.86, -0.56, 0.12, 0.12],
  [0.78, 0.34, 0.96, 0.13, 0.92, 0.26, 0.64, 0.14, 0.96, 0.1, 0.32, 0.14, 0.96, -0.06, 0.06, 0.12],
  [0.76, 0.66, 0.9, 0.13, 0.88, 0.62, 0.56, 0.14, 0.93, 0.5, 0.26, 0.14, 0.94, 0.4, 0.04, 0.12],
].map((p) => cord(p, 2));

model('3e19af1e', 'Key Capital', 'Capthulhu', 'body eye brain brow mouth tooth', { brain: 'body', brow: 'body', mouth: 'body', tooth: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.8, 0.3, 1.08, 0.26, 0.24), 0);
  // The bare brain: two halves, folded crosswise.
  const e = egg(ax - 0.25, y - 0.46, z - 1.0, 0.33, 0.44, 0.27);
  add(e < 0.15 ? e - 0.035 * abs(sin(y * 17 - ax * 5 + 1.2 * sin(ax * 11))) : e, 2);
  if (ax > 0.4) for (const f of CTHULHU_SIDE) add(rope(ax, y, z, f), 0);
  if (n > -0.5) {
    // Raised corners with the eyes let into them.
    melt(egg(ax - 0.66, v - 0.5, n - 0.12, 0.3, 0.27, 0.34), 0.1, 0);
    add(rope(ax, v, n, CTHULHU_OUTER), 0);
    // The brow is broad above and runs down into the nose.
    melt(egg(x, v - 0.56, n - 0.2, 0.44, 0.18, 0.24), 0.08, 3);
    melt(limb(ax, v, n, 0.02, 0.34, 0.4, 0.48, 0.54, 0.34, 0.13, 0.12), 0.12, 3);
    add(rope(ax, v, n, CTHULHU_ARM), 0);
    melt(limb(x, v, n, 0, 0.5, 0.38, 0, 0.02, 0.56, 0.17, 0.13), 0.08, 3);
    for (const [a, b, c, r] of [[0.36, 0.24, 0.42, 1], [0.74, 0.42, 0.4, 0.9]]) {
      const p = (ax - a) * 0.88 + (v - b) * 0.47, q = (v - b) * 0.88 - (ax - a) * 0.47;
      carve(egg(p, q, n - c - 0.06, 0.19 * r, 0.125 * r, 0.1), 0.03, 0);
      add(egg(p, q, n - c + 0.02, 0.17 * r, 0.1 * r, 0.1), 1);
    }
    carve(egg(x, v + 0.44, n - 0.5, 0.24, 0.22, 0.3), 0.05, 4);
    add(egg(every(x, 5, 0.13), v + 0.72 - 0.4 * x * x, n - 0.42, 0.07, 0.1, 0.11), 5);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#d8e03c' } });

// --- Navacaps: Dethmask G2 ----------------------------------------------------------------
// A horned mask lying on a rough block: round like a pumpkin and nearly as wide as the key,
// creased from the nose up, with slit eyes and a hem of big round teeth.

model('e74f5994', 'Navacaps', 'Dethmask G2', 'body face mask horn eye tooth', { face: 'body', mask: 'face', horn: 'mask', tooth: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.88, 0.14, 1.0, 0.28, 0.14), 0);
  if (dist() < 0.05) swell(0.03 * noise(x * 8, y * 8, z * 8, 4));
  add(limb(ax, y, z, 0.52, 0.48, 0.92, 0.64, 0.7, 1.4, 0.25, 0.02), 3);
  if (n > -0.2) {
    // Teeth first, so that the lip of the mask laps over them.
    add(egg(abs(ax - 0.21) - 0.21, v + 0.64 - 0.12 * x * x, n - 0.34 + 0.16 * x * x, 0.215, 0.23, 0.2), 5);
    const a = atan2(x, v + 0.3), up = clamp((v - 0.12) * 4);
    add(egg(x, v - 0.12, n - 0.08, 0.95, 0.83, 0.44) - 0.028 * up * cos(a * 13), 1);
    // Cheeks and brow bulge round deep, slanting eyes.
    melt(egg(ax - 0.52, v + 0.3, n - 0.32, 0.38, 0.24, 0.18), 0.08, 1);
    melt(limb(ax, v, n, 0.12, 0.08, 0.52, 0.72, 0.36, 0.3, 0.09, 0.1), 0.08, 1);
    const p = (ax - 0.42) * 0.93 + (v - 0.02) * 0.36, q = (v - 0.02) * 0.93 - (ax - 0.42) * 0.36;
    carve(egg(p, q, n - 0.56, 0.26, 0.13, 0.2), 0.04, 1);
    add(egg(p, q, n - 0.4, 0.2, 0.1, 0.08), 4);
    melt(limb(x, v, n, 0, 0.74, 0.26, 0, 0.0, 0.52, 0.09, 0.1), 0.06, 2);
    carve(egg(x, v + 0.2, n - 0.56, 0.075, 0.11, 0.14), 0.03, 1);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#dce4e8' } });

// --- Nightcaps: Skeletal Eggface v3 --------------------------------------------------------
// Eggface with the skin off: a long skull that fills the top of a tall, soft key and runs over the front edge. Big
// sunken sockets with an almond eye left in each, a nose bridge over the hole, a last pair of lips, and under them
// the long roots of the teeth in a narrow chin.

const skullBump = (x, y, a, b) => exp(-((x / a) ** 2) - (y / b) ** 2);
model('fe925bcc', 'Nightcaps', 'Skeletal Eggface v3', 'body skull eye iris', { skull: 'body', iris: 'eye' }, (x, y, z) => {
  const key = smax(cap(x, y, z, 0.72, 0.2, 0, 1.4), 0.471 * (z - 0.05) - 0.882 * (y + 1), 0.16);
  begin();
  if (z < 0.4 || key > 0.4) { add(smax(key, (z - 1.05) * 0.8, 0.2), 0); return dist(); }
  const ax = abs(x), u = ax - 0.4, e = y - 0.25, h = z - 1.1, w = y + 0.16 - 0.2 * x * x;
  const top = 1.1 - 0.16 * x * x + 0.07 * skullBump(line(ax, y, 0.14, 0.44, 0.56, 0.46, 0), 0, 0.09, 1) + 0.1 * skullBump(ax - 0.52, y - 0.02, 0.17, 0.09)
    - 0.08 * skullBump(ax - 0.62, y + 0.36, 0.16, 0.2) + 0.05 * skullBump(x, y + 0.12, 0.3, 0.12);
  add(smax(key, (z - top) * 0.8, 0.2), 0);
  // The jaw is a block of its own that hangs over the edge.
  melt(limb(ax, y, z, 0, -0.43, 0.85, 0.13, -0.43, 0.85, 0.28), 0.06, 0);
  paint(max(smin(disc(x, y - 0.3, 0.8, 0.58), rect(x, y + 0.29, 0.41, 0.46, 0.2), 0.16), 0.58 + 0.22 * smooth(0.4, 0.6, ax) + 0.4 * smooth(0.5, 0.8, y) - z), 1);
  if (z < 0.6) return dist();
  melt(limb(x, y, h, 0, 0.44, 0.02, 0, 0.1, 0.16, 0.065, 0.1), 0.09, 1);
  // Sockets, each with a notch cracked into the brow above it.
  carve(egg(u, e, h - 0.08, 0.28, 0.2, 0.24), 0.05, 2);
  carve(max(line(ax, y, 0.32, 0.4, 0.35, 0.64, 0.02), 0.0 - h), 0.02, 2);
  add(smax(smax(hypot(u, e + 0.15), hypot(u, e - 0.17), 0.03) - 0.24, h + 0.05 + u * u + 2 * e * e, 0.03), 3);
  carve(egg(ax - 0.09 + 0.4 * (y - 0.03), y - 0.03, h - 0.1, 0.07, 0.12, 0.14), 0.02, 2);
  // Lips, then the roots: gaps wide at the gum and closing towards the chin.
  melt(tube(ax, w, h, [0, 0.03, 0.09, 0.035, 0.2, 0.03, 0.07, 0.035, 0.42, 0.01, -0.03, 0.02]), 0.02, 1);
  melt(tube(ax, w, h, [0, -0.06, 0.09, 0.04, 0.2, -0.055, 0.07, 0.038, 0.38, -0.02, -0.02, 0.02]), 0.02, 1);
  carve(max(abs(w + 0.014) - 0.012, ax - 0.42, -0.04 - h), 0.015, 2);
  const gum = y + 0.53 + 0.04 * sin(x * 21 + 1) - 0.1 * smooth(0.25, 0.36, ax);
  carve(max(abs(abs(every(x, 5, 0.14)) - 0.07) - 0.09 * clamp(gum) - 0.004, -gum, y + 0.265, ax - 0.37, 0.84 - z), 0.02, 2);
  return dist();
}, { step: 0.75, defaults: { eye: '#1c181a' } });

// --- Keyzen: Lemi ------------------------------------------------------------------------------
// A cross little bear in a bow tie. The whole cap is one soft, round-cheeked head: big dish
// ears on the corners, roof-beam brows over half-moon eyes, a zigzag mouth, two paws in front.

model('6172dc20', 'Keyzen', 'Lemi', 'body inner horn brow eye mouth bow bean blush', { inner: 'brow', mouth: 'brow', bow: 'brow', bean: 'horn', blush: 'eye' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  roundEar(ax, y, z, 0.66, 0.5, 1.12, 0.33, 0, 1);
  add(limb(ax, y, z, 0.27, 0.36, 1.04, 0.29, 0.42, 1.38, 0.12, 0.015), 2);
  const s = smin(wedge(x, y, z, 0.88, 0.5, 1.18, 0.46, 0.4), egg(x, y + 0.02, z - 0.54, 1.0, 1.0, 0.6), 0.14);
  add(s, 0);
  if (n > 0.1) {
    // Features stand t proud of the cheeks.
    const f = (d, t = 0.05) => smax(d, s - t, 0.03);
    // Brows like roof beams, half an eye under each.
    const p = (ax - 0.47) * 0.93 + (v - 0.2) * 0.36, q = (v - 0.2) * 0.93 - (ax - 0.47) * 0.36;
    add(f(max(disc(p, q + 0.02, 0.19, 0.24), q)), 4);
    add(f(rect(p, q, 0.24, 0.075, 0.02), 0.1), 3);
    add(f(min(line(ax, v, 0, -0.22, 0.12, -0.08, 0.036), line(ax, v, 0.12, -0.08, 0.25, -0.22, 0.036), line(ax, v, 0.25, -0.22, 0.37, -0.1, 0.036))), 5);
    add(f(disc(ax - 0.68, v + 0.18, 0.11, 0.07)), 8);
    add(f(bowTie(x, v + 0.5, 0.23), 0.09), 6);
    // Paws resting on the front edge.
    add(egg(ax - 0.68, v + 0.7, n - 0.42, 0.3, 0.25, 0.27), 0);
    add(egg(every(ax - 0.68, 3, 0.15), v + 0.66, n - 0.68 + 0.8 * (ax - 0.68) ** 2, 0.065, 0.07, 0.05), 7);
    add(egg(ax - 0.68, v + 0.83, n - 0.64, 0.13, 0.07, 0.05), 7);
  }
  return dist();
}, { step: 0.85, defaults: { eye: '#f0eeec' } });

// --- LAZERCAPS: Sleepkey ---------------------------------------------------------------------------
// Tucked in with a teddy bear. The key is the bed: a pillow over the back third, a quilt stitched in squares over the
// rest and down the sides, its edge turned over in a roll. A big round head lies on the pillow with its chin on the
// roll, eyes shut like coffee beans, in a nightcap with a band and a bobble; a small bear looks out beside it.

model('6a643538', 'LAZERCAPS', 'Sleepkey', 'body trim sheet face helmet knob bear dot seam', { trim: 'body', sheet: 'body', face: 'body', helmet: 'trim', knob: 'trim', bear: 'body', dot: 'bear', seam: 'body' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const bed = wedge(x, y, z, 0.92, 0.14, 1.0, 0.3, 0.16), w = v - 0.08 - 0.04 * sin(x * 3.2 + 0.5) - 0.07 * x * x;
  if (bed > 0.9) return bed - 0.6;
  // Seams run up the quilt and across it, over the front edge and down the sides.
  let d = bed, seam = 0;
  if (w < 0.05 && bed < 0.1) {
    const p = abs(x) > 0.87 ? abs(((n + 9.06) % 0.36) - 0.18) : abs(every(x - 0.02 * sin(v * 6), 5, 0.36)), q = abs(((w + 9.185) % 0.31) - 0.155);
    seam = smooth(0.05, 0.012, min(p, q));
    d += 0.042 * seam - 0.026;
  }
  add(d, w > 0 ? 2 : seam > 0.4 ? 8 : 0);
  // The pillow, plump and soft.
  add(smax(box(x, v - 0.56, n - 0.12, 0.92, 0.42, 0.3, 0.2), egg(x, v - 0.56, n - 0.02, 1.15, 0.66, 0.42), 0.1), 2);
  add(limb(x, w + 0.01, n + 0.1 * x * x, -0.93, 0, 0.38, 0.93, 0, 0.38, 0.105), 1);
  if (n < 0) return dist();
  // The sleeper.
  const X = x + 0.13, ex = abs(X) - 0.225, V = v - 0.46;
  const head = egg(X, V, n - 0.42, 0.5, 0.43, 0.38);
  add(head, 3);
  if (head < 0.15) {
    add(egg(ex, V + 0.05, n - 0.75, 0.15, 0.125, 0.11), 3);
    carve(max(line(ex, V, -0.13, -0.05, 0.13, -0.05, 0.016), 0.6 - n), 0.02, 7);
    carve(max(line(abs(X), V, 0, -0.225, 0.1, -0.195, 0.014), 0.5 - n), 0.02, 7);
  }
  // Nightcap, band and bobble.
  add(smax(head - 0.045, 0.17 - V - 0.25 * X * X, 0.04), 4);
  add(hypot(head - 0.045, V - 0.18 + 0.25 * X * X) - 0.052, 1);
  add(ball(x + 0.72, v - 0.27, n - 0.38, 0.13), 5);
  // The bear.
  const bx = x - 0.62;
  add(egg(bx, v - 0.31, n - 0.42, 0.21, 0.185, 0.18), 6);
  add(ball(abs(bx) - 0.15, v - 0.47, n - 0.42, 0.08), 6);
  melt(egg(bx, v - 0.26, n - 0.59, 0.095, 0.075, 0.05), 0.02, 6);
  add(ball(bx, v - 0.285, n - 0.635, 0.037), 7);
  add(ball(abs(bx) - 0.09, v - 0.365, n - 0.575, 0.034), 7);
  return dist();
}, { step: 0.75 });

// --- Booper-Omniclectic: Blanks ------------------------------------------------------------------------
// A plain cap with the maker's mark on the front.

model('ebc7be8d', 'Booper-Omniclectic', 'Blanks', 'body top mark', { top: 'body', mark: 'body' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.74, 0.05, 0.05, 1.0), 0);
  if (z > 0.86) paint(-1, 1);
  if (y < -0.6 && z < 0.86 && dist() < 0.1) {
    const q = unrollY(y, z) + 1.52, d = min(abs(hypot(x, q) - 0.25) - 0.03, poly(x, q, [-0.06, 0.15, 0.06, 0.15, 0.03, -0.03, -0.03, -0.03]), hypot(x, q + 0.11) - 0.045);
    swell(-0.05 * clamp(0.5 - d / 0.03));
    paint(d, 2);
  }
  return dist();
});

// --- Fraktal Kaps: Gulp -------------------------------------------------------------------------------------
// A toad with a throat full of folds. The throat is the cap: a round barrel pleated from the
// lip to the desk on every side, with a flat head and two bulging eyes on top.

model('5aef4808', 'Fraktal Kaps', 'Gulp', 'body eye lip belly', { eye: 'body', lip: 'body', belly: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const low = 0.26 - 0.22 * ax ** 4 - v;
  add(wedge(x, y, z, 0.86, 0.46, 1.02, 0.4, 0.36), 0);
  melt(egg(x, v + 0.3, n - 0.06, 0.94, 0.8, 0.56), 0.12, 0);
  if (dist() < 0.3) swell(0.06 * (abs(cos(atan2(x, 0.35 - y) * 7)) - 0.6) * clamp(low * 5));
  if (low > 0) paint(-1, 3);
  // Eyes on their stalks, a nostril each, and the brow between them.
  melt(ball(ax - 0.42, v - 0.62, n - 0.16, 0.32), 0.1, 0);
  melt(egg(x, v - 0.42, n - 0.22, 0.6, 0.24, 0.3), 0.1, 0);
  add(ball(ax - 0.41, v - 0.6, n - 0.35, 0.175), 1);
  carve(ball(ax - 0.08, v - 0.44, n - 0.53, 0.04), 0.02, 0);
  melt(tube(ax, v, n, [0, 0.28, 0.54, 0.07, 0.3, 0.29, 0.5, 0.075, 0.62, 0.24, 0.36, 0.08, 0.86, 0.12, 0.16, 0.08, 0.95, -0.02, -0.06, 0.06]), 0.03, 2);
  return dist();
}, { step: 0.75 });

// --- Lo-Ki Caps: Telepunk V1.5 ----------------------------------------------------------------------------------
// A television with an attitude: the picture tube fills the top left, dials down the side, and
// two round speakers below with a hand on each. The screens are painted in art4.js.

model('961dac28', 'Lo-Ki Caps', 'Telepunk V1.5', 'body screen knob hand', { hand: 'body', knob: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.9, 0.12, 1.08, 0.3, 0.1), 0);
  add(limb(ax, v, n, 0.76, 0.72, 0.1, 0.94, 0.92, 0.16, 0.12, 0.02), 0);
  if (n > 0) {
    const u = x + 0.18, w = v - 0.3;
    add(slab(rect(u, w, 0.71, 0.57, 0.17), n, 0.1, 0.4, 0.05), 0);
    add(slab(rect(u, w, 0.6, 0.46, 0.15), n + 0.2 * (u * u + w * w), 0.2, 0.52, 0.05), 1);
    // Dials.
    add(slab(disc(x - 0.72, v - 0.6, 0.11), n, 0.1, 0.4, 0.03), 2);
    add(slab(disc(x - 0.72, v - 0.35, 0.11), n, 0.1, 0.42, 0.03), 2);
    add(slab(rect(x - 0.72, v - 0.07, 0.1, 0.13, 0.03), n, 0.1, 0.42, 0.03), 2);
    // Two fat speakers with badges, and the hands below them.
    add(egg(ax - 0.47, v + 0.64, n - 0.2, 0.5, 0.34, 0.28), 0);
    add(slab(disc(x + 0.36, v + 0.48, 0.15), n, 0.3, 0.51, 0.03), 2);
    carve(max(min(line(abs(x + 0.36), v + 0.48, 0, 0.1, 0.07, -0.1, 0.014), line(x + 0.36, v + 0.51, -0.06, 0, 0.06, 0, 0.014)), 0.48 - n), 0.01, 0);
    add(slab(disc(x - 0.4, v + 0.48, 0.11), n, 0.3, 0.51, 0.03), 2);
    // The left one points; the right one does not.
    const h = v + 0.8;
    add(egg(ax - 0.62, h, n - 0.42, 0.22, 0.14, 0.13), 3);
    if (x < 0) add(min(limb(x, h, n, -0.5, 0.05, 0.5, -0.18, 0.04, 0.48, 0.055, 0.045), limb(x, h, n, -0.6, 0.06, 0.5, -0.5, 0.2, 0.46, 0.055, 0.04)), 3);
    else add(min(limb(x, h, n, 0.6, 0.06, 0.52, 0.56, 0.32, 0.48, 0.055, 0.045), limb(x, h, n, 0.5, 0, 0.5, 0.36, 0.08, 0.48, 0.055, 0.04)), 3);
    add(egg(every(ax - 0.64, 3, 0.1), h + 0.05, n - 0.54, 0.045, 0.085, 0.05), 3);
  }
  return dist();
}, { step: 0.85, defaults: { screen: '#7c98a0' } });

// --- Booper-Omniclectic: Amelia v2 --------------------------------------------------------------------------------
// A manatee in a flying helmet, enjoying the wind. The face fills the cap inside a thin
// fur rim; goggles rest on the brow and two small ears stick out behind them.

model('2c653928', 'Booper-Omniclectic', 'Amelia v2', 'body face nose trim lens lash', { trim: 'body', nose: 'body', lens: 'trim', lash: 'face', face: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.92, 0.4, 1.08, 0.36, 0.3), 0);
  add(limb(ax, y, z, 0.66, 0.68, 0.9, 0.82, 0.84, 1.24, 0.2, 0.04), 1);
  if (n > -0.4) {
    // Fur-lined rim round the face.
    add(hypot(rect(x, v + 0.23, 0.87, 0.78, 0.5), n - 0.3) - 0.085, 0);
    add(box(x, v + 0.23, n - 0.06, 0.86, 0.77, 0.5, 0.36), 1);
    melt(egg(ax - 0.34, v + 0.52, n - 0.42, 0.48, 0.38, 0.32), 0.14, 1);
    melt(limb(x, v, n, 0, 0.3, 0.42, 0, -0.12, 0.6, 0.2, 0.17), 0.24, 1);
    melt(egg(ax - 0.45, v - 0.06, n - 0.5, 0.26, 0.17, 0.12), 0.1, 1);
    // A broad nose over the split lip.
    add(slab(poly(ax, v, [0, -0.13, 0.2, -0.13, 0.22, -0.19, 0.07, -0.36, 0, -0.38]) - 0.02, n, 0.5, 0.8, 0.08), 2);
    carve(limb(x, v, n, 0, -0.38, 0.8, 0, -0.95, 0.62, 0.02), 0.06, 1);
    // Eyes closed; lashes at the corners.
    add(tube(ax, v, n, [0.24, 0.12, 0.62, 0.03, 0.34, 0.02, 0.665, 0.042, 0.5, 0.0, 0.66, 0.045, 0.66, 0.1, 0.57, 0.034]), 5);
    add(min(limb(ax, v, n, 0.58, 0.03, 0.62, 0.78, 0.05, 0.48, 0.024), limb(ax, v, n, 0.66, 0.1, 0.57, 0.78, 0.22, 0.46, 0.024)), 5);
    carve(ball(every(ax - 0.44, 2, 0.16), every(v + 0.48, 2, 0.14), n - 0.76, 0.028), 0.02, 5);
  }
  // Goggles pushed up on the forehead.
  const p = (ax - 0.45) * 0.97 + (v - 0.74) * 0.24, w = (v - 0.74) * 0.97 - (ax - 0.45) * 0.24, h = n - 0.18;
  add(limb(ax, v, n, 0, 0.74, 0.14, 0.84, 0.5, 0.0, 0.12, 0.1), 3);
  add(egg(p, w, h + 0.06, 0.42, 0.28, 0.16), 3);
  add(hypot(disc(p, w, 0.31, 0.18), h - 0.04) - 0.07, 3);
  add(egg(p, w, h - 0.02, 0.29, 0.17, 0.1), 4);
  return dist();
}, { step: 0.85, defaults: { nose: '#4a3438' } });

// --- Goldenstar Keycap: M-107 -----------------------------------------------------------------------------------------
// A tired tiger holding up a sign. The head overhangs like a cushion as wide as the cap, with
// the sign, the paws and the overalls below. Its stripes, hair and make-up are in art4.js.

model('8ac2dc0f', 'Goldenstar Keycap', 'M-107', 'body face muzzle brow eye pupil nose board panel paw pad bolt', { face: 'body', muzzle: 'face', brow: 'muzzle', paw: 'muzzle', panel: 'board', pad: 'nose', bolt: 'paw' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  roundEar(ax, y, z, 0.64, 0.5, 1.2, 0.23, 9, 9);
  add(cap(x, y, z, 0.9, 0.2, 0, 0.72), 0);
  // Head, with heavy cheeks.
  if (v > -0.7) {
    add(smax(box(x, y - 0.02, z - 0.8, 0.9, 0.88, 0.42, 0.36), n - 0.44, 0.24), 1);
    melt(egg(x, v - 0.26, n - 0.1, 0.88, 0.62, 0.42) - 0.008 * sin(ax * 40 + v * 22), 0.1, 1);
    melt(egg(ax - 0.5, v + 0.04, n - 0.3, 0.38, 0.26, 0.24), 0.1, 1);
  }
  if (dist() > 0.6) return dist() - 0.4; // room for the sign and the paws
  if (n > 0) {
    // Eyes half shut.
    add(ball(ax - 0.36, v - 0.33, n - 0.38, 0.22), 4);
    paint(ball(ax - 0.35, v - 0.31, n - 0.63, 0.105), 5);
    add(smax(ball(ax - 0.36, v - 0.33, n - 0.38, 0.25), 0.41 - v - 0.12 * (ax - 0.36), 0.02), 1);
    add(smax(ball(ax - 0.36, v - 0.33, n - 0.38, 0.24), v - 0.19, 0.02), 1);
    add(limb(ax, v, n, 0.2, 0.61, 0.42, 0.58, 0.67, 0.28, 0.1, 0.09), 3);
    melt(egg(ax - 0.15, v + 0.02, n - 0.46, 0.24, 0.17, 0.18), 0.06, 2);
    add(egg(x, v - 0.12, n - 0.62, 0.125, 0.085, 0.08), 6);
    add(egg(x, v + 0.18, n - 0.58, 0.05, 0.07, 0.05), 6);
    // The sign, screwed to a frame.
    add(slab(rect(x, v + 0.5, 0.78, 0.26, 0.03), n, 0.1, 0.58, 0.03), 7);
    add(slab(rect(x, v + 0.5, 0.58, 0.16, 0.02), n, 0.1, 0.615, 0.02), 8);
    add(ball(ax - 0.67, abs(v + 0.5) - 0.17, n - 0.58, 0.045), 11);
    add(egg(ax - 0.76, v + 0.82, n - 0.42, 0.25, 0.26, 0.24), 9);
    add(egg(ax - 0.72, v + 0.93, n - 0.6, 0.12, 0.1, 0.08), 10);
  }
  return dist();
}, { step: 0.8, defaults: { pupil: '#221f22' } });

// --- Win Keys: Goober v2 --------------------------------------------------------------------------------------------------
// A glossy skull, dripping, with a button for an eye. A tall soft block with a flat crown; the
// face leans back less than usual: one wide socket, one shut eye, a row of teeth below the drips.

const GC = cos(1), GS = sin(1);

model('7a72ca28', 'Win Keys', 'Goober v2', 'body socket eye tooth drip line', { drip: 'body', socket: 'drip' }, (x, y, z) => {
  const Z = z - 0.6, v = y * GC + Z * GS, n = Z * GC - y * GS;
  begin();
  const w = smax(cap(x, y, z, 0.92, 0.36, 0, 1.34), n - 0.62, 0.3);
  add(w + 0.12, 4);
  // The shell runs down in drips of different lengths.
  const edge = -0.22 - 0.13 * cos((x + 0.1) * 9.5) - 0.06 * sin(x * 5) + 0.12 * y;
  add(smax(w, (edge - v) * 0.8, 0.1), 0);
  if (dist() > 0.4) return dist() - 0.2;
  if (n > 0) {
    // The good eye in its socket, a hole for a nose, and the lid of the shut eye.
    carve(egg(x - 0.4, v - 0.26, n - 0.74, 0.4, 0.46, 0.32), 0.05, 1);
    add(egg(x - 0.42, v - 0.24, n - 0.5, 0.28, 0.35, 0.14), 2);
    const u = x - 0.41, q = v - 0.24;
    paint(max(min(line(u, q, -0.08, -0.12, 0.08, 0.12, 0.03), line(u, q, 0.09, -0.09, -0.09, 0.09, 0.03)), 0.42 - n), 5);
    carve(egg(x + 0.12, v + 0.06, n - 0.66, 0.09, 0.15, 0.16), 0.05, 1);
    carve(tube(x, v, n, [-0.36, 0.56, 0.63, 0.05, -0.6, 0.44, 0.61, 0.07, -0.64, 0.18, 0.59, 0.09, -0.46, -0.02, 0.62, 0.07]), 0.05, 1);
    // One row of enormous teeth.
    add(box(every(x, 6, 0.29), v + 0.56 - 0.1 * x * x, n - 0.52 + 0.12 * x * x, 0.132, 0.17, 0.2, 0.08), 3);
  }
  return dist();
}, { step: 0.75, defaults: { line: '#1c1a20', tooth: '#d8d4cc' } });

// --- Artkey: Dracodile ----------------------------------------------------------------------------------------------------------
// A crocodile in a crash helmet: a round shell with a ribbed crown, knobbly horns and ear
// guards, a visor right across the middle, and the scaly snout and cheeks filling the front.

model('85a9def6', 'Artkey', 'Dracodile', 'body skin snout lens crest eye tooth disc rim', { snout: 'skin', disc: 'body', rim: 'disc' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.86, 0.44, 1.12, 0.34, 0.3), 0);
  // Round guards over the ears.
  const r = hypot(y + 0.02, z - 0.66);
  add(smax(r - 0.42, abs(ax - 0.9) - 0.08, 0.05), 8);
  add(smax(r - 0.28, abs(ax - 0.94) - 0.08, 0.04), 7);
  const lumps = dist() < 0.4 ? 0.055 * noise(x * 11, v * 11, n * 11, 8) : 0.03;
  if (n > -0.4) {
    // Cheeks, snout and lower jaw.
    add(egg(ax - 0.48, v + 0.7, n - 0.14, 0.52, 0.42, 0.42) - lumps, 1);
    add(egg(x, v + 0.44, n - 0.34, 0.6, 0.32, 0.36) - lumps, 2);
    melt(egg(ax - 0.17, v + 0.28, n - 0.6, 0.18, 0.15, 0.15), 0.06, 2);
    add(ball(ax - 0.18, v + 0.27, n - 0.74, 0.06), 5);
    add(tube(ax, v, n, [0, -0.84, 0.46, 0.06, 0.34, -0.76, 0.46, 0.06, 0.66, -0.56, 0.42, 0.05]), 0);
    add(limb(ax, v, n, 0.3, -0.66, 0.58, 0.31, -0.84, 0.58, 0.06, 0.015), 6);
    add(limb(ax, v, n, 0.12, -0.7, 0.62, 0.12, -0.84, 0.62, 0.05, 0.015), 6);
    // Claws gripping the front corners.
    add(tube(every(ax - 0.72, 3, 0.17), v, n, [0, -0.86, 0.34, 0.1, 0, -0.98, 0.42, 0.075, 0, -1.1, 0.36, 0.02]), 4);
    // The visor in its frame.
    const g = n + 0.14 * x * x;
    add(slab(rect(x, v - 0.16, 0.86, 0.36, 0.12), g, 0.1, 0.44, 0.06), 0);
    add(slab(rect(x, v - 0.16, 0.77, 0.27, 0.08), g, 0.2, 0.53, 0.08), 3);
  }
  // Ribbed crown between two pairs of horns.
  add(egg(x, y - 0.4, z - 0.98, 0.3, 0.5, 0.32) - 0.04 * sin(y * 32), 0);
  add(ball(ax - 0.36, y - 0.02 - 0.24 * round(clamp((y - 0.02) / 0.24, 0, 3)), z - 1.08, 0.1), 4);
  add(limb(ax, y, z, 0.5, 0.2, 1.06, 0.62, 0.6, 1.14, 0.17, 0.19), 4);
  add(limb(ax, y, z, 0.74, 0.5, 0.94, 0.86, 0.78, 1.16, 0.16, 0.07), 4);
  return dist();
}, { step: 0.7, defaults: { eye: '#f0a030', tooth: '#e8e0c0', lens: '#c8d0d4' } });

// --- Deathcaps: Revenant ------------------------------------------------------------------------------------------------------------
// Three eyes and a jaw that has started to run. The skull is the whole front of the cap: three
// wells with heavy rims, hollow cheeks, and a scalloped arch of teeth over a sunken chin.

model('190a2d37', 'Deathcaps', 'Revenant', 'body skull socket eye', { skull: 'body', socket: 'skull' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const s = smax(wedge(x, y, z, 0.86, 0.3, 1.12, 0.36, 0.24), hypot(x, max(v, 0) * 0.94) - 1.0, 0.2);
  add(s, 1);
  if (n > -0.3) {
    // The upper jaw ends in short teeth; below them the chin is cut back and fluted.
    const u = abs((x / 0.2 + 10) % 1 - 0.5) * 2, lip = v + 0.5 + 0.34 * x * x + 0.13 * u;
    if (v < 0) swell(0.035 * (1 - u) * clamp(1 - abs(v + 0.44) * 3.2));
    carve(max(lip * 0.8, -0.13 - 0.03 * u - s, 0.16 - z), 0.05, 0);
    // Hollows under the cheekbones, and at the temples.
    melt(limb(ax, v, n, 0.24, -0.1, 0.4, 0.86, -0.3, 0.2, 0.13, 0.13), 0.1, 1);
    carve(egg(ax - 0.56, v + 0.4, n - 0.5, 0.16, 0.11, 0.26), 0.1, 1);
    // Heavy rims round deep wells.
    for (const [px, py, a, b, h] of [[0.44, 0.22, 0.34, 0.28, 0.36], [0, 0.66, 0.31, 0.24, 0.27]]) {
      const u = (px ? ax : x) - px, w = v - py, q = disc(u, w, a, b);
      melt(hypot(q, n - h) - 0.085, 0.08, 1);
      carve(egg(u, w, n - h - 0.1, a * 0.92, b * 0.92, 0.34), 0.04, 2);
      add(ball(u, w, n - h + 0.17, 0.085), 3);
    }
    melt(limb(ax, v, n, 0.05, 0.28, 0.46, 0.16, -0.14, 0.5, 0.07, 0.07), 0.06, 1);
    carve(egg(x, v + 0.04, n - 0.58, 0.14, 0.24, 0.26), 0.04, 2);
  }
  paint(min(n + 0.06, z - 0.22), 0);
  return dist();
}, { step: 0.7, defaults: { eye: '#e8e4dc' } });

// --- LazyCaps: Battle Bear ----------------------------------------------------------------------------------------------------------------
// Chewed, stitched and still laughing. A round teddy's head as big as the cap: one tall ear,
// one torn off, a coat button for an eye, an egg of a nose over a wide open mouth.

/** Patches: x, v, n, then the cosine and sine of their tilt. */
const PATCHES = [-0.3, 0.7, 0.3, 0.98, 0.2, -0.56, 0.22, 0.46, 0.9, -0.43, -0.66, -0.14, 0.44, 0.9, 0.43, -0.86, -0.3, 0.26, 0.2, 0.98, -0.6, -0.66, 0.44, 0.8, -0.6, -0.1, -0.86, 0.42, 0.98, -0.2, 0.82, -0.36, 0.3, 0.9, 0.43];

model('41702443', 'LazyCaps', 'Battle Bear', 'body nose eye button mouth tongue stitch lip inner', { stitch: 'button', lip: 'body', inner: 'body', mouth: 'body', button: 'body', nose: 'body', tongue: 'mouth' }, (x, y, z) => {
  const Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.82, 0.55, 1.2, 0.44, 0.4), 0);
  melt(egg(x, v - 0.1, n + 0.02, 0.92, 0.86, 0.56), 0.1, 0);
  roundEar(x, y, z, 0.46, 0.5, 1.3, 0.34, 0, 0);
  // Stuffing bursts out where the other ear was, and at the side.
  melt(egg(x + 0.68, v - 0.68, n + 0.12, 0.24, 0.26, 0.24), 0.03, 8);
  melt(egg(x - 0.9, v - 0.3, n + 0.02, 0.13, 0.26, 0.18), 0.03, 8);
  if (dist() > 0.7) return dist() - 0.5; // the nose stands well clear of the rest
  if (n > -0.2) {
    add(ball(x + 0.36, v - 0.42, n - 0.44, 0.15), 2);
    // A coat button where the other eye was.
    const u = x - 0.32, w = v - 0.44;
    add(slab(hypot(u, w) - 0.25, n, 0.2, 0.56, 0.03), 3);
    add(hypot(hypot(u, w) - 0.215, n - 0.56) - 0.04, 3);
    carve(max(hypot(abs(u) - 0.07, abs(w) - 0.07) - 0.035, 0.48 - n), 0.01, 4);
    if (dist() > 0.3) swell(0.12);
    else {
      // Mouth wide open, tongue in one corner.
      const m = smax(disc(x, v + 0.24, 0.62, 0.44), v + 0.16 - 0.5 * x * x, 0.1);
      melt(hypot(max(m, 0), n - 0.52 + 0.1 * x * x) - 0.065, 0.04, 7);
      carve(max(m, 0.4 - n), 0.04, 4);
      add(smax(min(egg(x - 0.16, v + 0.46, n - 0.44, 0.17, 0.13, 0.13), egg(x - 0.32, v + 0.4, n - 0.44, 0.15, 0.13, 0.13)), m, 0.04), 5);
      // Patches and stitches down one side and under the chin.
      for (let i = 0; i < 35; i += 5) {
        const p = x - PATCHES[i], q = v - PATCHES[i + 1], c = PATCHES[i + 3], s = PATCHES[i + 4];
        add(box(p * c + q * s, q * c - p * s, n - PATCHES[i + 2], 0.14, 0.075, 0.1, 0.03), 6);
      }
    }
    add(egg(x, v - 0.1, n - 0.62, 0.42, 0.28, 0.27), 1);
  }
  return dist();
}, { step: 0.85, defaults: { eye: '#f0eeea' } });

// --- TinyMakesThings: Yeti -----------------------------------------------------------------------------------------------------------------------
// All fur and feet: a shaggy soft block, a smooth hollow of a face high up with tufts
// pointing into it from above and below, and two fat feet sitting in front.

model('c715ed5c', 'TinyMakesThings', 'Yeti', 'body face paw bean nose', { face: 'body', paw: 'body', bean: 'paw', nose: 'face' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  const s = wedge(x, y, z, 0.9, 0.5, 1.14, 0.44, 0.34);
  add(s, 0);
  if (dist() < 0.2) swell(0.07 * noise(x * 7, y * 7, z * 7, 3) + 0.03 * noise(x * 15, y * 15, z * 15, 5) - 0.01);
  if (n > -0.1) {
    // The face, with a fringe of tufts above and a beard of them below.
    const w = v - 0.48, t = abs(((x / 0.24 + 10.5) % 1) - 0.5) * 2, g = 0.4 * x * x;
    const f = smax(smax(w - 0.36 + g + 0.1 * t, -w - 0.36 + g + 0.12 * (1 - t), 0.02) * 0.8, ax - 0.62, 0.05);
    carve(max(f, -0.06 - s), 0.03, 1);
    add(ball(ax - 0.29, w - 0.05, s + 0.03, 0.1), 4);
    melt(egg(x, w + 0.06, s + 0.07, 0.21, 0.14, 0.13), 0.05, 1);
    add(egg(x, w + 0.03, s - 0.06, 0.115, 0.08, 0.08), 4);
    // Two big feet, soles and toes towards you.
    add(egg(ax - 0.42, v + 0.46, n - 0.38, 0.41, 0.36, 0.34), 2);
    add(egg(ax - 0.42, v + 0.55, n - 0.69, 0.2, 0.16, 0.1), 3);
    for (const [px, py] of [[-0.25, -0.41], [-0.1, -0.28], [0.1, -0.28], [0.25, -0.41]]) add(egg(ax - 0.42 - px, v - py, n - 0.66 + 2 * px * px, 0.08, 0.085, 0.09), 3);
  }
  return dist();
}, { step: 0.7 });

// --- Amidst The Clouds: OctoBoi ------------------------------------------------------------------------------------------------------------------------
// A sleepy octopus with its arms folded: the head is the cap, from two stubby horns at the
// back down to the eyes, and fat arms wrap the sides and cross along the front edge.

model('5b5c5543', 'Amidst The Clouds', 'OctoBoi', 'body arm eye pupil', { arm: 'body' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.26, 1.1, 0.42, 0.3), 0);
  melt(limb(ax, y, z, 0.54, 0.56, 0.86, 0.7, 0.76, 1.12, 0.24, 0.17), 0.14, 0);
  melt(egg(ax - 0.44, v + 0.1, n - 0.38, 0.28, 0.28, 0.13), 0.08, 0);
  add(egg(ax - 0.45, v + 0.1, n - 0.47, 0.205, 0.205, 0.085), 2);
  paint(egg(ax - 0.44, v + 0.09, n - 0.57, 0.09, 0.095, 0.06), 3);
  // Arms down both sides, elbows at the front corners, hands meeting under the chin.
  add(tube(ax, y, z, [0.82, 0.84, 0.26, 0.18, 0.86, 0.36, 0.44, 0.18, 0.88, -0.2, 0.36, 0.18, 0.86, -0.7, 0.24, 0.18]), 1);
  add(tube(ax, y, z, [0.84, 0.76, 0.16, 0.2, 0.88, -0.1, 0.18, 0.18, 0.84, -0.78, 0.18, 0.22]), 1);
  add(tube(ax, v, n, [0.86, -0.46, 0.06, 0.16, 0.76, -0.68, 0.24, 0.19, 0.46, -0.74, 0.34, 0.18, 0.2, -0.84, 0.36, 0.16, 0.06, -0.93, 0.32, 0.1]), 1);
  add(tube(ax, v, n, [0.8, -0.9, 0.12, 0.2, 0.5, -0.98, 0.18, 0.18, 0.08, -1.02, 0.2, 0.16]), 1);
  carve(ball(every(ax - 0.48, 5, 0.12), v + 0.8 - 0.14 * (ax - 0.48), n - 0.52, 0.03), 0.02, 1);
  carve(ball(ax - 1.06, every(y - 0.05, 5, 0.17), z - 0.38, 0.045), 0.02, 1);
  return dist();
}, { step: 0.85, defaults: { pupil: '#f0ece4', eye: '#201e22' } });

// --- Artkey: Kibou ----------------------------------------------------------------------------------------------------------------------------------------
// Keyboard first, breakfast later. A tall flat-fronted cap takes the top half, its peak over a
// strip of face; ten fingers hang on to a keyboard as wide as the key, cable dangling.

model('ed54fdd2', 'Artkey', 'Kibou', 'body helmet trim mane face eye hand key tongue ear', { trim: 'helmet', key: 'hand', tongue: 'key', ear: 'face', mane: 'helmet' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(cap(x, y, z, 0.94, 0.16, 0, 0.84), 0);
  add(smax(box(x, y - 0.06, z - 0.76, 0.82, 0.86, 0.4, 0.24), n - 0.34, 0.1), 4);
  // Headphones, then the hat: flat in front, flat on top.
  add(egg(ax - 0.9, y - 0.12, z - 0.88, 0.12, 0.34, 0.32), 9);
  add(smax(smax(box(x, y - 0.16, z - 1.0, 0.88, 0.76, 0.42, 0.2), n - 0.46 + 0.1 * x * x, 0.1), 0.34 - v, 0.06), 1);
  if (n > -0.4) {
    add(box(x, v - 0.31 + 0.12 * x * x, n - 0.32 + 0.1 * x * x, 0.9, 0.055, 0.32, 0.05), 2);
    // Nose, wary eyes, hair falling over one side.
    add(egg(x, v + 0.09, n - 0.42, 0.14, 0.13, 0.14), 4);
    add(ball(ax - 0.27, v - 0.05, n - 0.34, 0.13), 5);
    for (const [px, qx, qy] of [[-0.72, -0.8, -0.18], [-0.54, -0.62, -0.08], [-0.34, -0.42, 0.04], [0.7, 0.78, -0.14]]) add(limb(x, v, n, px, 0.22, 0.42, qx, qy, 0.44, 0.14, 0.05), 3);
    // The keyboard, a row of keys along its back edge, and both hands.
    add(box(x, v + 0.84, n - 0.2, 0.97, 0.25, 0.36, 0.1), 0);
    carve(max(abs(v + 0.84) - 0.018, 0.5 - n), 0.03, 0);
    add(box(every(x, 9, 0.2), v + 0.54, n - 0.32, 0.084, 0.07, 0.26, 0.025), 7);
    for (const i of [0, 1, 2, 3]) add(limb(ax, v, n, 0.26 + i * 0.17, -0.26 - i * 0.01, 0.46 - i * 0.02, 0.24 + i * 0.175, -0.48, 0.66 - i * 0.02, 0.095, 0.088), 6);
    add(tube(x, v, n, [-0.86, -0.54, 0.56, 0.065, -0.9, -0.7, 0.62, 0.07, -0.84, -0.9, 0.62, 0.07, -0.68, -0.94, 0.62, 0.065, -0.62, -0.82, 0.62, 0.055]), 8);
  }
  return dist();
}, { step: 0.75, defaults: { eye: '#e8e4e0' } });

// --- DELLA KEY: 5. Della ---------------------------------------------------------------------------------------------------------------------------------------
// A calf folded up small, with glass horns: a plump pillow with a crease under its belly,
// hooves tucked on the front corners. The special editions are painted in art4.js.

model('80a581d8', 'DELLA KEY', '5. Della', 'body horn hoof nose patch', { hoof: 'body', nose: 'body', patch: 'body' }, (x, y, z) => {
  const ax = abs(x);
  begin();
  const s = smax(cap(x, y, z, 0.84, 0.3, 0, 1.02), square(x, y) * 0.92 + z * 0.1 - 0.96, 0.1);
  add(s, 0);
  if (y < -0.3 && z < 0.7) carve(max(abs(z - 0.46 - 0.06 * sin(x * 5 + 0.6)) - 0.03, ax - 0.74, -0.09 - s), 0.08, 0);
  const a = atan2(y - 0.6, ax - 0.56);
  add(limb(ax, y, z, 0.54, 0.58, 0.96, 0.66, 0.74, 1.46, 0.29, 0.07) + 0.025 * abs(sin(a * 3)), 1);
  if (z > 0.5) {
    // Patch by the ear, cloven hooves at the front corners.
    melt(smax(min(disc(x - 0.02, y - 0.46, 0.23, 0.19), disc(x + 0.14, y - 0.36, 0.17)), s - 0.05, 0.05), 0.02, 4);
    const u = (ax - 0.55) * 0.94 + (y + 0.6) * 0.34, w = (y + 0.6) * 0.94 - (ax - 0.55) * 0.34;
    add(smax(disc(abs(u) - 0.105, w, 0.1, 0.23), s - 0.07, 0.08), 2);
    add(egg(x, y + 0.34, z - 1.01, 0.085, 0.065, 0.05), 3);
    melt(egg(x, y + 0.32, z - 0.94, 0.3, 0.2, 0.1), 0.06, 0);
  }
  return dist();
}, { defaults: { horn: '#c8d4e0' } });

// --- Glyco Caps: Bhole Blank ---------------------------------------------------------------------------------------------------------------------------------------
// The name says it all.

model('204c7028', 'Glyco Caps', 'GAF x Glyco: Bhole Blank', 'body top hole', { top: 'body', hole: 'top' }, (x, y, z) => {
  begin();
  add(cap(x, y, z, 0.76, 0.05, 0.0, 1.0), 0);
  if (z > 0.88) {
    paint(-1, 1);
    if (dist() < 0.15) {
      const r = hypot(x, y), a = atan2(y, x);
      const pleat = abs(sin(a * 7 + 0.8 * sin(a * 3))) ** 0.6 * clamp((0.66 + 0.1 * sin(a * 5) - r) * 5) * clamp(r * 9);
      swell(-0.12 * exp(-r * r * 26) - 0.05 * exp(-r * r * 5) - 0.045 * (1 - pleat) * clamp((0.68 - r) * 5));
    }
    paint(hypot(x, y) - 0.05, 2);
  }
  return dist();
}, { step: 0.75 });

// --- Keycat: Puffy ------------------------------------------------------------------------------------------------------------------------------------------------------
// A pufferfish mid-puff: the belly is a great round bowl that hides all but the corners of
// the block behind it; tiny spikes on the crown, a ribbed disc of a fin on each side.

model('f9979363', 'Keycat', 'Puffy', 'body belly spike eye fin lip', { belly: 'body', spike: 'body', fin: 'body', lip: 'belly' }, (x, y, z) => {
  const ax = abs(x), Z = z - 0.6, v = y * C + Z * S, n = Z * C - y * S;
  begin();
  add(wedge(x, y, z, 0.84, 0.34, 1.12, 0.2, 0.3), 0);
  melt(egg(x, v + 0.12, n - 0.16, 0.97, 0.98, 0.6), 0.06, v < 0 ? 1 : 0);
  if (v < 0 && n > 0.1) paint(egg(x, v + 0.12, n - 0.16, 1.0, 1.0, 0.63), 1);
  if (v > 0.42 && z > 0.8 && dist() < 0.12) {
    // Little spikes, staggered, all over the crown.
    const j = round((v - 0.6) / 0.17), qv = v - 0.6 - 0.17 * clamp(j, -1, 1), qx = every(x + (j & 1 ? 0.11 : 0), 8, 0.22);
    melt((hypot(qx, qv) + 0.7 * max(dist(), -0.05) - 0.055) * 0.75, 0.02, 2);
  }
  if (n > 0) {
    add(ball(ax - 0.43, v - 0.3, n - 0.61, 0.125), 3);
    add(hypot(hypot(x, v - 0.1) - 0.11, n - 0.76) - 0.055, 5);
    carve(ball(x, v - 0.1, n - 0.83, 0.1), 0.02, 5);
  }
  // Ribbed fins held out at the sides.
  const a = atan2(v - 0.08, ax - 0.68);
  add(egg(ax - 0.88, v - 0.08, n - 0.36, 0.2, 0.25, 0.17) - 0.016 * sin(a * 14), 4);
  return dist();
}, { step: 0.8, defaults: { eye: '#1c1a20' } });
