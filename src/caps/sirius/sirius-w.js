// Costumes of Artkey's Sirius, group w: see sirius.js for the dog under them.

import {
  costume, dog, plate, VISOR, FUR, MUZZLE, NOSE, PAD, SUIT, PAW, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, smax, smin, smooth, box, disc, poly, line, egg, limb, tube, coil } from '../../render/sdf.js';
import { every } from '../parts.js';
import { supple, wave } from '../models/models2.js';

const { abs, max, min, sqrt, sin, cos, atan2, round, PI } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** Math.hypot is slow where the game has not put its own in its place. */
const hypot = (a, b, c = 0) => sqrt(a * a + b * b + c * c), ball = (x, y, z, r) => hypot(x, y, z) - r;

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** A ring painted on the ear cups, seen from the side: R across its middle, t wide. */
const badge = (ax, v, n, R, t, part) => { if (ax > 0.98) tint(abs(hypot(v - 0.1, n - 0.04) - R) - t, PAD, part); };

/** Whether all that lies within r of a point is too far off to matter. */
const off = (x, v, n, a, b, c, r) => hypot(x - a, v - b, n - c) - r > dist() + 0.06;

/** The jowls: how far off they are, and where on them a place lies, 1 at their edge. */
const jowls = (x, v, n) => egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58);
const rim = (x, v) => hypot(x / 0.85, (v + 0.37) / 0.6);

/** A frame of its own for what stands askew at o: T runs along u, P across it as near to s as can be, Q is the third way. */
const stand = (ox, ov, on, ux, uv, un, sx = 1, sv = 0, sn = 0) => {
  const l = hypot(ux, uv, un), u = [ux / l, uv / l, un / l], k = sx * u[0] + sv * u[1] + sn * u[2], w = [sx - k * u[0], sv - k * u[1], sn - k * u[2]], m = hypot(...w), p = w.map((c) => c / m);
  return { o: [ox, ov, on], u, p, q: [u[1] * p[2] - u[2] * p[1], u[2] * p[0] - u[0] * p[2], u[0] * p[1] - u[1] * p[0]] };
};
let P = 0, Q = 0, T = 0;
const into = ({ o, u, p, q }, x, v, n) => { const a = x - o[0], b = v - o[1], c = n - o[2]; P = a * p[0] + b * p[1] + c * p[2]; Q = a * q[0] + b * q[1] + c * q[2]; T = a * u[0] + b * u[1] + c * u[2]; };

/** A leaf with a point at either end, W to each side of its middle line and L long each way. */
const leaf = (p, t, W, L) => { const R = (L * L + W * W) / (2 * W); return hypot(abs(p) + R - W, t) - R; };

/** Several smooth tubes, for `strands`: hair, vines, arms. */
const locks = (...l) => l.map((t) => supple(t, 2));
const strands = (x, v, n, list, part, k = 0.04, groove = 0, a = 26, b = 26) => { for (const t of list) { if (hypot(x - t.mid[0], v - t.mid[1], n - t.mid[2]) - t.r > dist() + k) continue; const d = tube(x, v, n, t); if (d < dist() + k) melt(groove && d < 0.1 ? d + groove * sin(x * a + v * b) : d, k, part); } };

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Starry Infusion: a broken teapot. Its white lid with a knob sits on the crown, the spout on the left and the handle, mended
// with gold, on the right; in between blue resin has run over the whole face, with bubbles and flowered shards in it.
const POT_LID = stand(0.03, 0.72, 0.44, 0.03, 0.76, 0.65);
const POT_SPOUT = supple([-0.44, 0.2, 0.5, 0.2, -0.6, 0.4, 0.58, 0.27, -0.72, 0.68, 0.56, 0.18, -0.86, 0.9, 0.52, 0.11, -1.0, 1.05, 0.5, 0.11], 2);
const POT_HANDLE = supple([0.42, 0.72, 0.4, 0.09, 0.52, 0.98, 0.42, 0.095, 0.74, 1.08, 0.44, 0.095, 0.93, 0.95, 0.46, 0.095, 0.96, 0.72, 0.46, 0.09, 0.92, 0.52, 0.46, 0.09], 2);
const POT_LUMPS = [[0.4, 0.13, 0.48, 0.27], [0, 0.3, 0.56, 0.24], [0.62, -0.17, 0.43, 0.24], [0.22, -0.38, 0.61, 0.24], [0, -0.6, 0.56, 0.18]];
const POT_BUBBLES = [[-0.98, 0.02, 0.5, 0.17], [-0.86, -0.14, 0.5, 0.09], [0.8, 0.14, 0.62, 0.17], [0.62, 0.32, 0.6, 0.1], [-0.42, 0.98, 0.3, 0.13], [-0.3, 0.8, 0.5, 0.1], [-0.62, 0.86, 0.3, 0.12], [0.72, 0.72, 0.3, 0.13]];
const POT_CHIPS = [[[0.16, 0.12, 0.34, 0.0, 0.52, 0.06, 0.58, 0.26, 0.4, 0.34, 0.22, 0.28], GEAR], [[-0.32, 0.2, -0.14, 0.12, -0.02, 0.22, -0.08, 0.36, -0.28, 0.34], HORN], [[0.02, 0.26, 0.14, 0.3, 0.12, 0.42, -0.02, 0.4], HORN]];
const mum = (p, q, R) => {
  const r = hypot(p, q);
  if (r > R * 2.2) return;
  paint(min(disc(p + R, q - R * 0.7, R * 0.6, R * 0.4), disc(p - R * 1.1, q + R * 0.4, R * 0.6, R * 0.42)), EXTRA);
  paint(r - R * (0.92 + 0.1 * cos(atan2(q, p) * 8)), MARK); paint(r - R * 0.3, TRIM);
};
const starryinfusion = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.24, 0.07, HORN);
  if (n > -0.1) for (const [a, b, c, r] of POT_LUMPS) { const d = hypot(ax - a, v - b, n - c) - r; if (d < dist() + 0.2) melt(d, 0.2, FUR); }
  if (!off(x, v, n, 0, -0.2, 0.84, 0.16)) add(egg(x, v + 0.2 - 0.2 * ax, n - 0.84, 0.15, 0.09, 0.08), NOSE);
  const j = jowls(x, v, n);
  if (v < 0.1 && j < 0.3) {
    const zig = x * 2.3 + 0.3, up = -0.76 + 0.52 * smooth(0.25, 0.85, ax) + 0.34 * abs(zig - round(zig));
    add(smax(j - 0.055, (v - up) * 0.6, 0.02), GEAR);
    if (material() === GEAR && dist() < 0.05) { mum(x + 0.6, v + 0.42, 0.14); mum(x - 0.62, v + 0.4, 0.14); mum(x - 0.2, v + 0.76, 0.1); }
  }
  if (n > 0.2 && material() === FUR && dist() < 0.05) for (const [c, m] of POT_CHIPS) if (poly(x, v, c) < 0) { paint(-1, m); if (m === GEAR) mum(x - 0.36, v - 0.16, 0.11); }
  if (v < -0.3) return;
  for (const [a, b, c, r] of POT_BUBBLES) add(hypot(x - a, v - b, n - c) - r, VISOR);
  into(POT_LID, x, v, n);
  const r = hypot(P, Q);
  if (hypot(r, T) - 0.6 < dist()) {
    add(smax(r - 0.47, abs(T) - 0.07, 0.04), GEM);
    add(smax(r - 0.44, abs(T - 0.075) - 0.03, 0.02), TRIM);
    add(egg(P, Q, T - 0.07, 0.41, 0.41, 0.16), GEAR);
    if (material() === GEAR && dist() < 0.05) mum(P + 0.1, Q + 0.21, 0.16);
    add(min(ball(P, Q, T - 0.36, 0.115), limb(P, Q, T, 0, 0, 0.15, 0, 0, 0.3, 0.1, 0.06)), GEAR);
  }
  const s = wave(x, v, n, POT_SPOUT, 0);
  if (s < dist()) {
    add(max(s, (v - 1.02) * 0.8 - (x + 0.98) * 0.5), GEAR);
    if (s < 0.05) mum(x + 0.58, v - 0.38, 0.15); paint(max(abs(x + 0.8 - 0.75 * (0.7 - v)) - 0.03, 0.62 - v), TRIM);
    carve(max(ball(x + 1.04, v - 1.09, n - 0.52, 0.075)), 0.03, HORN);
  }
  const g = wave(x, v, n, POT_HANDLE, 0);
  if (g < dist()) { add(max(g, 0.5 - v), GEAR); paint(max(0.74 - v, 0.76 - x), TRIM); }
};

// Jin Chan: the money toad. Its green head is a hood with the mouth wide open, a big coin on its lip, an ingot on its crown
// and two curved stacks of coins for a mustache. A gold and black dog looks out; a coin on a red cord hangs under its chin.
const CHAN_COIN = stand(-0.36, 0.34, 0.8, -0.18, 0.6, 0.78);
const CHAN_WARTS = [[0.3, 0.66, 0.05], [0.42, 0.56, 0.045], [0.22, 0.82, 0.05], [0.4, 0.86, 0.05], [0.56, 0.98, 0.06], [0.08, 0.7, 0.04]];
const CHAN_INGOT = [0, -0.16, 0.17, -0.16, 0.32, 0.18, 0.26, 0.19, 0.17, 0.09, 0, 0.09];
const jinchan = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.2, 0.03, IRIS);
  if (v < 0 && dist() < 0.05) { tint(0.8 - rim(x, v) + 0.04 * sin(atan2(v + 0.2, x) * 22), FUR, EXTRA); tint(max(rim(x, v) - 0.82, v + 0.24), FUR, MUZZLE); }
  if (v < -0.3 && ax > 0.5) { const p = every(v + 0.72, 3, 0.24), q = ax - 0.78 - 0.2 * p; add(ball(q, p, n - 0.3, 0.055), TOOTH); }
  // The dog's mask of black and gold.
  if (n > 0.3 && v > -0.4 && v < 0.5) {
    carve(egg(ax - 0.3, v - 0.04 + 0.3 * (ax - 0.3), n - 0.72, 0.2, 0.13, 0.14), 0.04, IRIS);
    melt(limb(ax, v, n, 0.07, 0.02, 0.76, 0.5, 0.18, 0.64, 0.06, 0.05), 0.04, LID); melt(limb(ax, v, n, 0.1, -0.12, 0.74, 0.52, -0.1, 0.62, 0.05, 0.04), 0.04, LID);
    tint(max(abs(x) - 0.035, v + 0.24, -0.42 - v), MUZZLE, NOSE);
  }
  if (v < -0.5) {
    const c = hypot(x, v + 0.98), m = n - 0.56;
    add(smax(c - 0.24, abs(m) - 0.05, 0.03), HORN);
    if (c < 0.26) { carve(max(abs(c - 0.17) - 0.02, 0.03 - m), 0.02); carve(max(abs(x), abs(v + 0.98)) - 0.05, 0.01, IRIS); }
    add(limb(x, v, n, 0, -0.72, 0.6, 0.02, -0.98, 0.64, 0.045), PAD); add(egg(every(x, 3, 0.11), v + 1.19 - 0.04 * cos(x * 20), n - 0.6, 0.075, 0.07, 0.07), PAD);
  }
  if (v < -0.5) return;
  // The stacks of coins, an arc from the corner of the mouth down and out.
  if (v < 0.45 && ax > 0.1) {
    const p = ax - 0.98, q = v - 0.32, a = atan2(-q, -p), R = 0.5, top = 0.76 - 0.34 * smooth(0.4, 1.0, ax), d = hypot(hypot(p, q) - R, (n - top) * 0.9) - 0.15;
    if (d < 0.2) add(smax(d + 0.022 * sin(a * 34), max(-0.2 - a, a - 1.45) * 0.5, 0.03) * 0.8, HORN);
    add(ball(ax - 1.0, v - 0.1, n - 0.42, 0.1), GEM);
  }
  // The toad.
  if (h > 0.9) return;
  const edge = 0.5 - 0.6 * ax * ax, s = min(h - 0.12, egg(x, v - 0.66, n - 0.3, 0.72, 0.32, 0.64));
  add(smax(h - 0.08, (edge - 0.16 - v) * 0.6, 0.03), MARK);
  if (s < 0.3) {
    add(smax(s, (edge - v) * 0.65, 0.06), GEAR);
    // A fat lip, a fold over it, warts and nostrils.
    add(smax(abs(v - edge) * 0.7 - 0.055, abs(s) - 0.07, 0.06), GEAR);
    if (n > 0) { carve(max(hypot((v - edge - 0.15) * 0.7, s) - 0.025, ax - 0.7), 0.04); for (const [a, b, r] of CHAN_WARTS) melt(hypot(ax - a, v - b, s) - r, 0.03, GEAR); }
    melt(ball(ax - 0.13, v - 0.76, n - 0.88, 0.085), 0.05, GEAR); carve(ball(ax - 0.14, v - 0.75, n - 0.99, 0.06), 0.03, IRIS);
  }
  // Its eyes bulge at the temples, a roll of skin round each.
  melt(ball(ax - 0.7, v - 0.64, n - 0.38, 0.29), 0.06, GEAR);
  add(ball(ax - 0.73, v - 0.6, n - 0.5, 0.21), EYE);
  if (material() === EYE) { paint(disc(ax - 0.75, v - 0.6, 0.032, 0.13), IRIS); paint(hypot(x - Math.sign(x) * 0.75 + 0.07, v - 0.68) - 0.03, TOOTH); }
  melt(limb(ax, v, n, 0.48, 0.66, 0.66, 0.92, 0.8, 0.5, 0.08, 0.07), 0.03, GEAR); melt(limb(ax, v, n, 0.52, 0.52, 0.68, 0.92, 0.44, 0.52, 0.055, 0.05), 0.03, GEAR);
  // The ingot, then the coin.
  if (v > 0.6) { const a = x - 0.05, q = v - 1.04; add(smax(poly(abs(a), q, CHAN_INGOT), abs(n - 0.56) - 0.17, 0.04), HORN); add(egg(a, q - 0.08, n - 0.56, 0.15, 0.09, 0.12), HORN); }
  into(CHAN_COIN, x, v, n);
  const r = hypot(P, Q);
  if (hypot(r, T) - 0.45 < dist()) { add(smax(r - 0.4, abs(T) - 0.055, 0.03), HORN); if (r < 0.42 && T > 0 && T < 0.12) { tint(abs(r - 0.3) - 0.022, HORN, MARK); tint(max(abs(P), abs(Q)) - 0.075, HORN, MARK); } }
};

// Forbidden Fruit: a big glossy red mouth where the eyes would be, teeth showing, with a tongue that hangs down over the
// muzzle. Green vines on the left, striped pink and yellow arms on the right, a gray hand on each side, pink fingers behind.
const FRUIT_VINES = locks(
  [0.3, 0.98, 0.3, 0.12, -0.05, 1.02, 0.5, 0.14, -0.36, 0.9, 0.6, 0.12, -0.5, 0.64, 0.64, 0.11, -0.4, 0.42, 0.66, 0.08],
  [-0.4, 0.3, 0.62, 0.1, -0.64, 0.44, 0.6, 0.11, -0.94, 0.36, 0.5, 0.1, -0.98, 0.1, 0.46, 0.09, -0.74, 0.04, 0.58, 0.08, -0.6, 0.2, 0.66, 0.05],
  [0.2, 1.0, 0.34, 0.14, 0.5, 0.96, 0.4, 0.15, 0.78, 0.78, 0.38, 0.12, 0.96, 0.72, 0.36, 0.03]);
const FRUIT_ARMS = locks(
  [0.52, 0.5, 0.5, 0.13, 0.78, 0.68, 0.46, 0.13, 1.02, 0.54, 0.42, 0.12, 0.96, 0.28, 0.44, 0.11, 0.68, 0.24, 0.52, 0.09],
  [0.6, 0.12, 0.56, 0.12, 0.86, 0.04, 0.5, 0.13, 0.98, -0.2, 0.44, 0.12, 0.8, -0.38, 0.46, 0.05]);
const FRUIT_FINGERS = locks([-0.2, 0.86, 0.0, 0.1, -0.5, 1.0, 0.06, 0.1, -0.86, 1.18, 0.06, 0.05], [-0.4, 0.8, 0.0, 0.1, -0.76, 0.86, 0.06, 0.1, -1.1, 0.98, 0.06, 0.05], [-0.1, 0.9, 0.0, 0.1, -0.24, 1.1, 0.04, 0.09, -0.3, 1.2, 0.06, 0.05], [-0.7, 0.4, 0.2, 0.1, -1.0, 0.5, 0.24, 0.1, -1.14, 0.7, 0.24, 0.05]);
const FRUIT_HANDS = [[-0.68, 0.62, 0.7, [[-0.76, 0.88, 0.74], [-0.6, 0.92, 0.76], [-0.44, 0.8, 0.78]]], [0.66, -0.2, 0.68, [[0.46, -0.02, 0.8], [0.62, 0.04, 0.82], [0.78, -0.06, 0.78], [0.86, -0.24, 0.7]]]];
const forbiddenfruit = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.2, 0.05, GEM);
  if (v < -0.4 && ax > 0.45) tint(sin(ax * 14 + v * 9) * 0.1, SUIT, x > 0 ? GEM : MARK);
  if (v > -0.4) {
    if (x < 0.4) strands(x, v, n, FRUIT_FINGERS, HAIR, 0.03);
    // The red flesh, then the lips on it.
    if (h < 0.5) add(smax(h - 0.13, max(disc(x - 0.16, v - 0.46, 0.68, 0.56) * 0.8, -0.05 - n), 0.12), GEAR);
    if (n > 0.2 && !off(x, v, n, 0.12, 0.5, 0.8, 0.75)) {
      const a = x - 0.12, b = v - 0.52, p = a * 0.96 + b * 0.28, q = b * 0.96 - a * 0.28 + 0.12 * p * p, e = disc(p, q, 0.42, 0.12), top = 0.84 - 0.3 * p * p;
      const fat = q > 0 ? 0.19 - 0.06 * smooth(0.1, 0, abs(p)) : 0.15, lip = hypot(e - fat * 0.8, n - top) - fat * smooth(0.75, 0.3, abs(p));
      melt(lip, 0.05, GEAR);
      if (e < 0.03 && n > 0.3) { carve(max(e, top - 0.12 - n), 0.03, MARK); add(smax(egg(every(p, 6, 0.12), q - 0.08, n - top + 0.02, 0.064, 0.1, 0.06), e - 0.03, 0.02), TOOTH); }
    }
    strands(x, v, n, FRUIT_VINES, EXTRA, 0.03, 0.012, 30, -30);
    if (x > 0.3) { strands(x, v, n, FRUIT_ARMS, TRIM, 0.03); tint(sin(atan2(v - (v > 0.12 ? 0.46 : -0.16), x - 0.8) * 7), TRIM, GEM); }
    for (const [a, b, c, tips] of FRUIT_HANDS) if (!off(x, v, n, a, b, c, 0.45)) { add(egg(x - a, v - b, n - c, 0.16, 0.19, 0.12), HORN); for (const [p, q, m] of tips) { melt(limb(x, v, n, a, b, c, p, q, m, 0.08, 0.06), 0.03, HORN); add(ball(x - p, v - q, n - m, 0.085), HORN); } }
  }
  if (n > 0.3) {
    // The tongue, broad and round at its end.
    add(smin(egg(x - 0.16, v + 0.32, n - 0.94, 0.3, 0.44, 0.12), limb(x, v, n, 0.13, 0.46, 0.76, 0.15, 0.0, 0.92, 0.17, 0.2), 0.12) * 0.9, TONGUE);
    if (material() === TONGUE) carve(max(line(x, v, 0.14, 0.3, 0.17, -0.42, 0.014), 0.86 - n), 0.04);
  }
};

// Gleeful Gallop: a brown horse's head lies across the forehead, grinning to the left, with a googly eye and a blond mane that
// hangs down on the right. The dog wears golden shutter shades and has pink hair.
const GALLOP_MANE = locks(
  [0.2, 0.92, 0.5, 0.14, 0.12, 1.1, 0.5, 0.13, 0.26, 1.2, 0.48, 0.08, 0.42, 1.12, 0.5, 0.03], [0.3, 0.9, 0.44, 0.15, 0.42, 1.08, 0.44, 0.13, 0.62, 1.12, 0.42, 0.08, 0.76, 1.0, 0.42, 0.03],
  [0.4, 0.86, 0.36, 0.15, 0.68, 0.96, 0.34, 0.14, 0.9, 0.86, 0.3, 0.09, 1.0, 0.7, 0.3, 0.03], [0.62, 0.7, 0.4, 0.16, 0.8, 0.46, 0.5, 0.16, 0.7, 0.2, 0.62, 0.14, 0.76, -0.04, 0.62, 0.1, 0.62, -0.16, 0.66, 0.03],
  [0.74, 0.66, 0.24, 0.17, 0.96, 0.4, 0.32, 0.15, 0.9, 0.1, 0.42, 0.12, 0.98, -0.1, 0.4, 0.04], [0.5, 0.5, 0.56, 0.12, 0.6, 0.24, 0.68, 0.12, 0.5, 0.06, 0.76, 0.03]);
const GALLOP_PINK = locks([-0.44, 0.34, 0.56, 0.14, -0.7, 0.28, 0.44, 0.17, -0.88, 0.08, 0.36, 0.14, -0.78, -0.14, 0.44, 0.04], [-0.3, 0.38, 0.62, 0.1, -0.56, 0.5, 0.5, 0.14, -0.86, 0.42, 0.34, 0.12, -1.0, 0.24, 0.32, 0.03], [0.4, -0.2, 0.72, 0.03, 0.62, -0.28, 0.62, 0.1, 0.86, -0.18, 0.46, 0.1, 0.94, 0.0, 0.4, 0.03]);
const GALLOP_ROPE = supple([0.3, 0.34, 0.86, 0.045, 0.34, 0.12, 0.86, 0.045, 0.56, -0.06, 0.78, 0.045, 0.78, -0.02, 0.68, 0.045]);
const gleefulgallop = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.28, 0.05, GEM); if (ax > 1) tint(max(abs(n - 0.04) - 0.03, abs(v - 0.1) - 0.14), PAD, MARK);
  if (n > 0.2 && v < 0.5 && v > -0.3 && dist() > n - 1) {
    const g = poly(ax, v, [0.07, 0.0, 0.1, 0.2, 0.76, 0.26, 0.74, -0.04, 0.5, -0.12, 0.2, -0.1]);
    add(smax(g, abs(n - 0.75 + 0.4 * ax * ax) - 0.05, 0.02) * 0.9, VISOR); tint(max(g + 0.02, 0.4 - sin(v * 62)), VISOR, GEM); tint(-g - 0.035, VISOR, GEM);
  }
  if (v < -0.5) { const p = abs(x + 0.02); add(smax(poly(p, v + 0.96, [0, 0.05, 0.3, 0.13, 0.3, -0.13, 0, -0.05]), abs(n - 0.42) - 0.12, 0.05), TRIM); add(egg(p, v + 0.96, n - 0.5, 0.08, 0.09, 0.09), TRIM); return; }
  strands(x, v, n, GALLOP_PINK, TRIM, 0.04, 0.012, 20, 34);
  // Reins from the horse's chin across the face.
  if (n > 0.2 && v < 0.6) { const l = line(x, v, -0.34, 0.42, 0.62, 0.0, 0.075), t = h - 0.2; add(smax(l, abs(t) - 0.05, 0.03) * 0.9 + 0.008 * sin((x * 0.4 + v) * 80), HORN); add(wave(x, v, n, GALLOP_ROPE, 0.02) + 0.008 * sin((x - v) * 60), EXTRA); }
  if (v < -0.35) return;
  strands(x, v, n, GALLOP_MANE, HAIR, 0.04, 0.014, 34, -14);
  // The head of the horse: skull, cheek and nose, and a jaw that hangs open.
  if (limb(x, v, n, 0.35, 0.42, 0.55, -0.95, 0.74, 0.72, 0.68, 0.34) > dist()) return;
  let d = smin(egg(x - 0.1, v - 0.7, n - 0.62, 0.48, 0.3, 0.3), limb(x, v, n, -0.1, 0.74, 0.68, -0.78, 0.82, 0.72, 0.24, 0.135), 0.1);
  d = smin(d, egg(x + 0.9, v - 0.83, n - 0.72, 0.18, 0.16, 0.18), 0.08); d = smin(d, egg(x - 0.18, v - 0.46, n - 0.66, 0.31, 0.27, 0.27), 0.08);
  d = smin(d, limb(x, v, n, -0.02, 0.48, 0.66, -0.8, 0.54, 0.74, 0.15, 0.09), 0.06); d = smin(d, limb(x, v, n, 0.4, 0.62, 0.46, 0.5, 0.16, 0.4, 0.26, 0.3), 0.1);
  add(d, GEAR);
  if (d < 0.2) {
    carve(egg(x + 0.96, v - 0.88, n - 0.9, 0.06, 0.05, 0.07), 0.03, MARK);
    add(box(x + 0.72, v - 0.665, n - 0.74, 0.24, 0.075, 0.09, 0.03) + 0.008 * cos(x * 78), TOOTH); tint(abs(v - 0.665) - 0.012, TOOTH, MARK);
  }
  if (!off(x, v, n, 0.02, 0.76, 0.86, 0.3)) { melt(hypot(hypot(x - 0.02, v - 0.76) - 0.19, n - 0.88) - 0.05, 0.05, GEAR); add(ball(x - 0.02, v - 0.76, n - 0.83, 0.18), EYE); if (material() === EYE) paint(hypot(x - 0.05, v - 0.71) - 0.1, IRIS); }
  if (!off(x, v, n, 0.76, 0.76, 0.6, 0.4)) { const p = (x - 0.76) * 0.96 + (v - 0.78) * 0.26, q = (v - 0.78) * 0.96 - (x - 0.76) * 0.26; add(smax(leaf(q, p, 0.15, 0.34), abs(n - 0.66) - 0.07, 0.05), GEAR); carve(max(leaf(q, p, 0.09, 0.25), 0.68 - n), 0.03, TONGUE); }
};

// Petal Predator: an orchid mantis. Two claws like petals, green outside and pink along the edge, stand up from the cheeks;
// between them are its long pink eyes, a green head, and a pair of yellow wings that curl towards each other on top.
const MANTIS_CLAW = stand(0.72, 0.32, 0.68, 0.7, 1.22, -0.1, 0.8, -0.46, 0.38), MANTIS_EYE = stand(0.34, 0.42, 0.7, 0.24, 0.86, 0.0, 1, 0, -0.3);
const MANTIS_WING = [0.7, 0.66, 0.84, 0.86, 0.74, 0.9, 0.72, 1.02, 0.6, 1.06, 0.5, 1.17, 0.32, 1.22, 0.1, 1.23, 0.24, 1.12, 0.32, 0.96, 0.32, 0.7];
const MANTIS_LEGS = locks([0.5, -0.46, 0.62, 0.05, 0.74, -0.36, 0.56, 0.09, 0.9, -0.1, 0.42, 0.1, 0.86, 0.1, 0.36, 0.05], [0.62, -0.56, 0.5, 0.05, 0.86, -0.4, 0.42, 0.09, 1.02, -0.12, 0.3, 0.08, 1.0, 0.1, 0.24, 0.04]);
const petalpredator = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.2, 0.04, MARK);
  if (v < -0.2 && dist() < 0.05) { const r = rim(x, v), a = atan2(v + 0.2, x); tint(0.9 - r + 0.05 * sin(a * 24), FUR, GEAR); tint(0.42 + 0.34 * abs(sin(a * 5)) - r, FUR, TONGUE); }
  if (v < -0.65) return;
  if (ax > 0.35) strands(ax, v, n, MANTIS_LEGS, GEAR, 0.03);
  if (v < -0.4) return;
  // The green head with its knobs, and the pale face in the middle.
  if (h < 0.5) {
    add(smax(h - 0.1, 0.2 - v, 0.06), GEAR);
    for (const [a, b, r] of [[0, 0.78, 0.15], [0.16, 0.66, 0.11], [0.17, 0.88, 0.12], [0, 0.95, 0.12]]) melt(hypot(ax - a, v - b, h - 0.12) - r, 0.03, HAIR);
    add(plate(poly(ax, v, [-0.4, 0.1, 0.09, 0.14, 0.12, 0.36, 0.09, 0.52, -0.4, 0.54]), h, -0.1, 0.19, 0.05), EXTRA);
    if (material() === EXTRA) carve(max(abs(v - 0.36) - 0.014, 0.1 - h), 0.03);
  }
  // Wings.
  if (v > 0.5) { const w = poly(ax, v, MANTIS_WING); add(smax(w, abs(n - 0.4 + 0.3 * (ax - 0.4)) - 0.07, 0.06) * 0.85, HORN); if (material() === HORN) carve(max(line(ax, v, 0.5, 0.7, 0.36, 1.12, 0.018), 0.42 - n), 0.05); }
  if (ax > 0.4 && v > 0) add(smax(poly(ax, v, [0.8, 0.1, 1.06, 0.2, 1.16, 0.4, 1.08, 0.56, 0.84, 0.6]) + 0.015 * sin(atan2(v - 0.3, ax - 0.6) * 24), abs(n - 0.1) - 0.08, 0.05), TRIM);
  into(MANTIS_EYE, ax, v, n);
  if (hypot(P, Q, T) - 0.55 < dist()) {
    const w = 0.19 - 0.06 * smooth(0, 0.5, T);
    add(smax(egg(P + 0.08, T, Q, w + 0.09, 0.5, 0.2), egg(P - 0.08, T, Q, w + 0.09, 0.5, 0.2), 0.04), GEM);
    if (material() === GEM) { paint(0.34 - T, HORN); paint(disc(P - 0.02, T + 0.12, 0.055, 0.14), IRIS); paint(disc(P - 0.03, T + 0.07, 0.018, 0.03), TOOTH); }
  }
  into(MANTIS_CLAW, ax, v, n);
  if (hypot(P, Q, T) - 0.78 < dist()) {
    // Pink along the inner edge, a toothed furrow, then green to the outer one; the tip is white.
    const b = P + 0.18 * (T * T - 0.2), l = leaf(b, T, 0.26, 0.72), k = Q + 0.35 * b * b, z = 0.018 * sin(T * 40);
    add(smax(l, abs(k) - 0.07 + 0.05 * smooth(0.05, 0, abs(b + 0.03 + z)) + 0.014 * smooth(0.02, 0.1, b) * sin(T * 24 + b * 14), 0.05) * 0.75, GEAR);
    if (l < 0.06 && material() === GEAR) { paint(b + 0.05 + z, TRIM); paint(abs(b + 0.03 + z) - 0.02, MARK); paint(0.62 - T, TOOTH); }
  }
};

// Vermillion Fortune: the god of wealth smiles under a red and golden crown with two rubies, scrolls and turquoise balls.
// Black mustache and goatee, golden clouds on the ear cups, red tassels at the temples.
const FORT_CROWN = [0, 0.38, 0.3, 0.31, 0.58, 0.12, 0.84, -0.14, 0.98, 0.06, 1.06, 0.62, 0.9, 0.56, 0.74, 0.74, 0.52, 0.86, 0.32, 1.04, 0, 1.2];
const FORT_EDGE = [0, 0.38, 0.3, 0.31, 0.58, 0.12, 0.84, -0.14], FORT_SCROLLS = [[0.44, 0.42, 0.13, 0.2], [0.7, 0.2, 0.13, 0.6], [0.82, 0.46, 0.1, 0.1]];
const FORT_BEARD = locks([0.05, -0.28, 0.84, 0.05, 0.2, -0.24, 0.84, 0.065, 0.36, -0.36, 0.76, 0.06, 0.46, -0.52, 0.66, 0.04, 0.6, -0.5, 0.58, 0.015]);
const FORT_HAIR = locks([0.72, 0.1, 0.4, 0.12, 0.8, -0.2, 0.42, 0.12, 0.76, -0.5, 0.42, 0.09, 0.84, -0.76, 0.42, 0.03]);
const cloud = (p, q) => min(hypot(abs(p) - 0.12, q - 0.0) - 0.12, hypot(p, q - 0.13) - 0.13, box(p, q + 0.04, 0, 0.16, 0.08, 1, 0.05));
const vermillionfortune = (x, v, n, ax, h) => {
  if (v < -0.2) tint(0.86 - rim(x, v), FUR, EXTRA);
  if (v < -0.3 && ax > 0.4 && dist() < 0.05) tint(0.3 - sin((ax + v) * 30) * sin((ax - v) * 30), SUIT, TRIM);
  if (n > 0.2 && v < 0.5) {
    melt(egg(ax - 0.42, v + 0.09, n - 0.6, 0.21, 0.12, 0.13), 0.05, LID);
    if (v > -0.2) { const e = min(max(abs(hypot(ax - 0.4, v + 0.13) - 0.18) - 0.034, -0.03 - v), line(ax, v, 0.56, -0.02, 0.68, 0.04, 0.026)); if (dist() < 0.1) paint(e, IRIS); add(plate(line(ax, v, 0.18, 0.17, 0.5, 0.23, 0.035), h, -0.05, 0.07), IRIS); }
    if (v < 0) { strands(ax, v, n, FORT_BEARD, IRIS, 0.02); add(min(limb(x, v, n, 0, -0.56, 0.7, 0, -0.88, 0.62, 0.085, 0.015), limb(ax, v, n, 0.04, -0.58, 0.69, 0.13, -0.76, 0.64, 0.06, 0.015)), IRIS); }
  }
  if (ax > 0.5) {
    strands(ax, v, n, FORT_HAIR, HAIR, 0.03, 0.01, 60, 8);
    // Tassel and cloud.
    add(ball(ax - 0.82, v - 0.0, n - 0.6, 0.075), TRIM); add(ball(ax - 0.82, v + 0.12, n - 0.6, 0.06), TRIM);
    if (v < 0 && v > -0.6) add(limb(ax, v, n, 0.82, -0.2, 0.6, 0.84, -0.44, 0.6, 0.045, 0.085) + 0.008 * sin(ax * 90), GEM);
    const c = cloud(ax - 1.0, v + 0.08); add(smax(c, abs(n - 0.42) - 0.07, 0.03), GEAR); add(hypot(max(abs(c) - 0.01, 0), n - 0.49) - 0.035, TRIM);
  }
  if (v < -0.25) return;
  // The crown: a red cap behind, the plate before it, gold on that.
  add(smax(egg(x, v - 0.4, n - 0.06, 0.86, 0.72, 0.66), max(0.35 - 0.7 * ax * ax - v), 0.04), GEAR);
  for (const [a, b, c, r] of [[-0.24, 1.06, 0.36, 0.11], [0.26, 1.06, 0.36, 0.12], [0.05, 1.12, 0.3, 0.12]]) add(ball(x - a, v - b, n - c, r), EXTRA);
  const top = 0.78 - 0.42 * ax * ax - 0.3 * max(0, v - 0.4) ** 2, m = n - top;
  if (abs(m) > 0.5 && dist() < 0.3) return;
  const c = poly(ax, v, FORT_CROWN);
  add(smax(c, abs(m) - 0.05, 0.03) * 0.8, GEAR);
  if (max(abs(m) - 0.22, c - 0.1) * 0.8 > dist()) return;
  let e = 9; for (let i = 0; i < 6; i += 2) e = min(e, line(ax, v, FORT_EDGE[i], FORT_EDGE[i + 1], FORT_EDGE[i + 2], FORT_EDGE[i + 3], 0));
  add((hypot(e, m - 0.05) - 0.055 - 0.012 * sin((ax - v) * 60)) * 0.8, TRIM);
  // Flames round the upper stone, a rim on the plate, scrolls beside it.
  const p = ax, q = v - 0.7; let f = 9;
  if (hypot(p, q) - 0.52 < dist()) for (const [a, l, w] of [[0, 0.42, 0.11], [0.62, 0.36, 0.085], [1.25, 0.3, 0.07], [1.9, 0.27, 0.06]]) { const s = p * cos(a) - q * sin(a), t = q * cos(a) + p * sin(a); f = min(f, abs(leaf(s, t - 0.16, w, l * 0.72))); }
  f = min(f, max(abs(c + 0.03), 0.3 - ax));
  add((hypot(f, m - 0.05) - 0.03) * 0.8, TRIM);
  for (const [a, b, R, turn] of FORT_SCROLLS) if (hypot(ax - a, v - b, m) - 0.2 < dist()) add(coil(ax - a, v - b, m - 0.05, R, 1.3, 0.03, turn) * 0.8, TRIM);
  add(ball(ax - 0.44, v - 0.62, m - 0.05, 0.05), MARK); add(ball(ax - 0.64, v - 0.42, m - 0.05, 0.05), MARK);
  for (const [b, r] of [[0.7, 0.15], [0.36, 0.105]]) { const l = hypot(x, v - b); add(egg(x, v - b, m - 0.06, r, r, 0.1) * 0.9, GEM); add((hypot(l - r - 0.02, m - 0.08) - 0.04 - 0.008 * sin(atan2(x, v - b) * 22)) * 0.8, TRIM); }
};

// Baku: a purple beast, trunk up in rings, with a row of teeth and two tusks over a mouth full of dark glittering resin, in
// which the dog can only be guessed. Curls of white cloud lie all round, and a pointed ear stands out on each side.
const BAKU_TRUNK = supple([0, 0.46, 0.6, 0.29, 0.02, 0.64, 0.76, 0.27, 0.06, 0.86, 0.86, 0.2, 0.11, 1.05, 0.88, 0.13, 0.16, 1.21, 0.86, 0.035]);
const BAKU_TUSK = supple([0.46, 0.22, 0.72, 0.12, 0.58, 0.32, 0.8, 0.12, 0.66, 0.52, 0.8, 0.09, 0.66, 0.76, 0.74, 0.015]);
const BAKU_HOOK = supple([0.62, -0.5, 0.56, 0.13, 0.46, -0.56, 0.66, 0.11, 0.38, -0.4, 0.72, 0.08, 0.42, -0.2, 0.72, 0.015]);
const BAKU_PUFFS = [[0.52, 0.74, 0.44, 0.19, 0], [0.74, 0.56, 0.36, 0.18, 0], [0.36, 0.92, 0.26, 0.18, 0], [0.7, 0.3, 0.5, 0.16, 0], [0.86, 0.12, 0.42, 0.15, 0], [0.84, -0.12, 0.44, 0.17, 1], [0.7, -0.3, 0.52, 0.17, 1], [0.86, -0.42, 0.36, 0.18, 1], [0.62, -0.6, 0.46, 0.17, 1], [0.36, -0.76, 0.46, 0.14, 1], [0.12, -0.84, 0.42, 0.12, 1]];
const baku = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.2, 0.05, HAIR);
  for (const [a, b, c, r, w] of BAKU_PUFFS) { const d = hypot(ax - a, v - b, n - c) - r; if (d < dist() + 0.03) melt(d, 0.03, w ? HAIR : TRIM); }
  if (n > 0) {
    if (v < 0) { add(wave(ax, v, n, BAKU_HOOK, 0), HAIR); add(limb(every(x, 4, 0.2), v, n, 0, -0.76, 0.6, 0, -0.52, 0.74, 0.08, 0.01), HAIR); }
  }
  if (ax > 0.6 && v > 0) { const e = poly(ax, v, [0.72, 0.28, 0.72, 0.6, 0.9, 0.62, 1.2, 0.74, 1.12, 0.42, 0.94, 0.22]); add(smax(e, abs(n - 0.2 + 0.2 * (ax - 0.8)) - 0.09, 0.06), HAIR); carve(max(e + 0.08, 0.2 - n + 0.2 * (0.8 - ax)), 0.04, VISOR); }
  if (v < -0.1 || h > 0.9) return;
  const edge = 0.36 - 0.34 * ax * ax;
  add(smax(h - 0.17, (edge - v) * 0.7, 0.07), GEAR);
  if (n > 0) {
    melt(smax(abs(v - edge - 0.05) * 0.8 - 0.075, abs(h - 0.16) - 0.09, 0.07), 0.05, GEAR);
    const i = every(x, 5, 0.18); if (v < 0.5) add(egg(i, v - 0.26 + 0.34 * x * x, h - 0.2, 0.078, 0.15, 0.08), TOOTH);
    add(wave(ax, v, n, BAKU_TUSK, 0), TOOTH);
  }
  const d = wave(x, v, n, BAKU_TRUNK, 0.07);
  if (d < 0.3 && d < dist() + 0.07) { const s = sin((v * 0.9 + n * 0.3 - 0.5 * x * x) * 50); melt(d + 0.018 * s, 0.05, VISOR); tint(s + 0.45, VISOR, TRIM); tint(1.04 - v, VISOR, HAIR); tint(1.04 - v, TRIM, HAIR); }
};

// Tin Can Skipper: an old sailor with a pipe, a dented can on his head and three blue fish with magenta lips and golden eyes
// draped over his left side. One green eye glares out from under a gray brow.
const SKIP_CAN = stand(-0.14, 0.82, 0.52, 0.76, 0.58, 0.0, 0.5, -0.6, 0.6), SKIP_BOWL = stand(-0.96, -0.32, 0.72, -0.1, 0.75, 0.66);
const SKIP_FISH = [
  { body: supple([0.2, 0.7, 0.4, 0.14, 0.42, 0.88, 0.38, 0.2, 0.68, 0.94, 0.38, 0.2]), eye: [0.46, 1.02, 0.58], lips: [0.8, 0.84, 0.56, -0.35] },
  { body: supple([0.14, 0.5, 0.56, 0.12, 0.4, 0.52, 0.54, 0.2, 0.7, 0.42, 0.46, 0.2]), eye: [0.56, 0.6, 0.7], lips: [0.83, 0.36, 0.62, -0.4] },
  { body: supple([0.06, 0.32, 0.7, 0.07, 0.26, 0.26, 0.7, 0.15, 0.5, 0.02, 0.62, 0.2]), eye: [0.44, 0.12, 0.84], lips: [0.56, -0.22, 0.78, -0.8] }];
const SKIP_FINS = [[0.88, 0.72, 1.13, 0.86, 0.13], [0.88, 0.5, 1.14, 0.46, 0.13], [0.8, 0.1, 1.08, 0.24, 0.12], [0.02, 0.36, 0.06, 0.6, 0.09]];
const SKIP_BROW = locks([-0.12, 0.26, 0.72, 0.07, -0.36, 0.34, 0.68, 0.12, -0.62, 0.28, 0.52, 0.09, -0.78, 0.12, 0.42, 0.03], [-0.16, 0.42, 0.66, 0.08, -0.42, 0.52, 0.56, 0.12, -0.7, 0.42, 0.38, 0.05]);
const tincanskipper = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.2, 0.05, GEM);
  if (v < -0.2 && dist() < 0.05) { tint(0.7 - rim(x, v) + 0.05 * sin(atan2(v + 0.2, x) * 26), FUR, HAIR); tint(disc(x, v + 0.62, 0.2, 0.13), FUR, LID); tint(disc(x, v + 0.62, 0.2, 0.13), HAIR, LID); }
  if (v < -0.4 && ax > 0.44) tint(sin((ax * 0.9 + v * 0.45) * 26), SUIT, TOOTH);
  if (n > 0.2 && v < 0 && x < 0) {
    add(limb(x, v, n, -0.22, -0.42, 0.8, -0.86, -0.42, 0.72, 0.05, 0.065), TRIM);
    into(SKIP_BOWL, x, v, n);
    const r = hypot(P, Q); if (hypot(r, T) - 0.4 < dist()) { add(smax(egg(P, Q, T, 0.19, 0.19, 0.24), T - 0.14, 0.03), TRIM); add(hypot(r - 0.145, T - 0.13) - 0.04, TRIM); carve(max(r - 0.11, -T), 0.03, IRIS); }
  }
  if (v < -0.45) return;
  strands(x, v, n, SKIP_BROW, HAIR, 0.03, 0.014, 46, 20);
  // The heap of fish: what lies under them, fins, then the fish.
  if (x > 0) {
    add(smax(h - 0.12 - 0.015 * sin(x * 36 + v * 10) * sin(v * 34), max(0.22 - x + 0.3 * max(0, 0.3 - v), -0.1 - v) * 0.8, 0.08), GEAR);
    for (const [a, b, c, d, w] of SKIP_FINS) if (!off(x, v, n, (a + c) / 2, (b + d) / 2, 0.4, 0.4)) { const l = hypot(c - a, d - b), t = ((x - a) * (c - a) + (v - b) * (d - b)) / l, s = ((v - b) * (c - a) - (x - a) * (d - b)) / l; add(smax(max(abs(s) - w * (0.4 + 1.1 * t / l), abs(t - l / 2) - l / 2) * 0.8, abs(n - (a < 0.1 ? 0.76 : 0.34)) - 0.05, 0.05) + 0.012 * sin(s / (0.3 + t) * 22), EXTRA); }
    for (const { body, eye: [a, b, c], lips: [p, q, m, turn] } of SKIP_FISH) {
      const d = wave(x, v, n, body, 0.03); if (d < 8) melt(d < 0.1 ? d + 0.012 * sin((x + v) * 34) : d, 0.03, GEAR);
      if (!off(x, v, n, p, q, m, 0.34)) { const s = cos(turn), t = sin(turn), g = (x - p) * s + (v - q) * t, k = abs((v - q) * s - (x - p) * t), i = (g + 0.24) * 0.96 + k * 0.28 - 0.25, j = k * 0.96 - (g + 0.24) * 0.28; add(egg(g, k, n - m + 0.08, 0.2, 0.15, 0.12), MARK); add(egg(i, j - 0.045 + 0.7 * i * i, n - m, 0.28, 0.095, 0.12) * 0.9, TONGUE); }
      if (!off(x, v, n, a, b, c, 0.17)) { const r = hypot(x - a, v - b); add(smax(r - 0.145, abs(n - c) - 0.06, 0.04), TRIM); if (r < 0.15) tint(min(abs(r - 0.1) - 0.014, r - 0.045), TRIM, MARK); }
    }
  }
  into(SKIP_CAN, x, v, n);
  if (hypot(P, Q, T) - 0.68 < dist() && v > 0.1) {
    const r = hypot(P, Q); add(smax(r - 0.23 + 0.014 * sin(T * 9 + 2 * atan2(Q, P)), abs(T) - 0.55, 0.04), VISOR); add(hypot(r - 0.23, abs(T) - 0.52) - 0.035, VISOR); add(hypot(r - 0.225, T - 0.3) - 0.022, VISOR);
    carve(max(r - 0.18, T + 0.42), 0.03, PAW); add(hypot(hypot(P + 0.34, T + 0.46) - 0.13, Q) - 0.032, VISOR);   // open at its lower end, with the ring of the lid
  }
};

// Apex Instinct: a sea beast's head for a hood, its upper jaw thrown open: a row of teeth all round the mouth, amber eyes at
// the sides, an orange ridge on the snout and gray spines. White slits glow in the black dog's face; bones for a collar.
const APEX_BONE = supple([0.72, 0.22, 0.6, 0.1, 0.8, 0.02, 0.62, 0.1, 0.66, -0.12, 0.7, 0.09, 0.5, -0.28, 0.72, 0.03]);
const APEX_CLAW = supple([0.72, -0.5, 0.56, 0.1, 0.62, -0.44, 0.66, 0.1, 0.52, -0.6, 0.72, 0.08, 0.48, -0.82, 0.68, 0.015]);
const APEX_SPINES = locks([0.2, 0.86, 0.3, 0.12, 0.26, 1.02, 0.26, 0.08, 0.42, 1.14, 0.24, 0.02], [0.4, 0.78, 0.26, 0.12, 0.52, 0.94, 0.22, 0.08, 0.7, 1.02, 0.2, 0.02], [0.6, 0.72, 0.2, 0.1, 0.76, 0.84, 0.16, 0.06, 0.94, 0.86, 0.14, 0.015]);
const apexinstinct = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.2, 0.04, EXTRA);
  if (n > 0.2 && v < 0.4 && v > -0.3) { carve(egg(ax - 0.36, v - 0.0, n - 0.72, 0.2, 0.12, 0.14), 0.05); add(smax(egg(ax - 0.36, v - 0.02 - 0.3 * (ax - 0.36), n - 0.58, 0.14, 0.07, 0.08), v - 0.05 - 0.4 * (ax - 0.36), 0.02), EYE); }
  if (n > 0) { add(limb(x, v, n, 0.24, -0.56, 0.74, 0.27, -0.36, 0.8, 0.065, 0.02), TOOTH); add(egg(ax - 0.76, v + 0.3, n - 0.46, 0.2, 0.15, 0.17) + 0.012 * sin(ax * 40 + v * 30), GEM); add(wave(ax, v, n, APEX_CLAW), TOOTH); }
  if (v < -0.4) return;
  add(wave(ax, v, n, APEX_BONE), HORN); add(ball(ax - 0.92, v + 0.06, n - 0.56, 0.18), HORN);
  if (h > 0.9) return;
  if (v > 0.4) strands(ax, v, n, APEX_SPINES, HORN, 0.03);
  const edge = 0.6 - 0.68 * ax * ax, s = min(h - 0.15, egg(x, v - 0.8, n - 0.4, 0.5, 0.3, 0.6)), skin = s < 0.1 ? 0.02 * sin(x * 21 + 2 * sin(v * 15)) * sin(v * 22 + 2 * sin(x * 13)) : 0;
  add(smax(h - 0.1, (edge - 0.28 - v) * 0.6, 0.03), MARK);
  add(smax(s + skin, (edge - v) * 0.65, 0.05) * 0.9, GEAR);
  if (n > 0.1 && s < 0.3) {
    melt(smax(abs(v - edge - 0.03) * 0.7 - 0.05, abs(s) - 0.06, 0.05), 0.03, GEAR);
    // The teeth, each hung on the lip.
    const k = min(4, round(ax / 0.17)), a = k * 0.17, long = k === 4 ? 0.16 : 0.12;
    if (v < 0.75) add(egg(ax - a, v - 0.56 + 0.68 * a * a, s - 0.02, 0.066, long, 0.07) * 0.9, TOOTH);
  }
  // Snout: nostrils, and the orange ridge like a mustache.
  add(min(limb(ax, v, n, 0, 0.95, 0.92, 0.24, 0.96, 0.86, 0.095, 0.1), limb(ax, v, n, 0.24, 0.96, 0.86, 0.42, 1.14, 0.7, 0.1, 0.02)), EXTRA); add(egg(x, v - 1.1, n - 0.72, 0.15, 0.12, 0.14), HORN);
  carve(ball(ax - 0.15, v - 0.8, n - 0.98, 0.06), 0.03, IRIS);
  melt(ball(ax - 0.72, v - 0.5, n - 0.36, 0.28), 0.08, GEAR); add(ball(ax - 0.76, v - 0.46, n - 0.46, 0.22), LID); if (material() === LID) paint(disc(ax - 0.78, v - 0.45, 0.04, 0.14), IRIS);
  melt(limb(ax, v, n, 0.5, 0.56, 0.64, 0.96, 0.66, 0.46, 0.08, 0.065), 0.04, GEAR);
};

// Pinata Fiesta: frills of red paper all over the head, two striped party hats for horns, big googly eyes with blue and orange
// frills under them and a snout of brown paper. The beard is green and blue.
const PIN_HAT = stand(0.56, 0.59, 0.36, 0.46, 0.66, 0.06), PIN_ROWS = [TONGUE, MARK, GEM, EXTRA, TRIM];
const fringe = (t, k) => t * k - Math.floor(t * k);
const pinatafiesta = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.2, 0.06, GEM);
  // Cheeks of orange paper, the beard under the snout green and blue.
  if (v < -0.2 && rim(x, v) < 1.1) { const r = hypot(x, v + 0.3) + 0.012 * sin(atan2(v + 0.2, x) * 30); tint(max(ax - 0.56, 0.3 - r), FUR, fringe(r, 5.5) > 0.5 ? GEM : EXTRA); }
  if (v < -0.6) return;
  if (n > 0.3) { melt(egg(ax - 0.07, v - 0.02, n - 0.7, 0.15, 0.17, 0.14), 0.06, MUZZLE); }
  // Rows of paper: each hangs over the next one below.
  if (h < 0.5) {
    const f = fringe(v + 0.05 * sin(x * 5), 5), low = 0.26 - 0.5 * smooth(0.62, 0.9, ax);
    add(smax(h - 0.14 + 0.09 * f + 0.008 * sin(x * 44), (low - v) * 0.7, 0.03) * 0.75, GEAR); tint(v - low - 0.09, GEAR, TRIM);
  }
  if (n > 0.1 && v < 0.6) {
    const p = ax - 0.45, q = v - 0.08, r = hypot(p, q), a = atan2(q, p);
    if (r < 0.7) {
      for (const [R, m, w] of [[0.46, TRIM, 0.6], [0.35, GEM, 0.69]]) add(smax(egg(p - 0.02, q + 0.02, n - w + 0.08 + 0.3 * p, R, R, 0.14) * 0.9 + 0.016 * sin(a * 24), max(q, 0.27 - r), 0.03), m);
      add(hypot(r - 0.255, n - 0.64 + 0.25 * p) - 0.055, MARK); add(ball(p, q, n - 0.52, 0.255), EYE);
      if (material() === EYE) { paint(hypot(x < 0 ? x + 0.4 : x - 0.42, v - 0.13) - 0.145, IRIS); paint(hypot(x < 0 ? x + 0.34 : x - 0.48, v - 0.19) - 0.04, TOOTH); }
      melt(min(limb(ax, v, n, 0.1, 0.32, 0.78, 0.44, 0.39, 0.72, 0.07, 0.07), limb(ax, v, n, 0.44, 0.39, 0.72, 0.8, 0.24, 0.5, 0.07, 0.06)) + 0.01 * sin(ax * 44), 0.02, GEAR);
    }
  }
  if (v < 0.2) return;
  into(PIN_HAT, ax, v, n);
  const r = hypot(P, Q);
  if (hypot(r, T - 0.25) - 0.55 < dist()) {
    const s = T + 0.02, f = fringe(s, 8), i = min(4, max(0, Math.floor(s * 8)));
    add(max(smax((r - 0.38 * (1 - s / 0.62)) * 0.8 + 0.035 * f + 0.01 * sin(atan2(Q, P) * 16), -0.05 - T, 0.03) * 0.8, T - 0.52), PIN_ROWS[4 - i]);
    add(min(limb(abs(P), Q, T, 0, 0, 0.5, 0.11, 0, 0.62, 0.035, 0.055), ball(P, Q, T - 0.5, 0.06)), HORN);
  }
  // A wrapped sweet under the left hat, and the loop of beads on top.
  if (!off(x, v, n, -0.42, 0.62, 0.62, 0.3)) { const p = abs(x + 0.42) * 0.96, q = v - 0.62 - 0.2 * (x + 0.42), m = n - 0.66; add(smin(egg(p, q, m, 0.13, 0.1, 0.1), max(hypot(q, m) - 0.02 - 0.45 * (p - 0.1), p - 0.24, 0.1 - p) * 0.8, 0.02), GEM); }
  const p = x - 0.06, q = v - 1.02, m = n - 0.5; if (hypot(p, q, m) - 0.25 < dist()) { const a = atan2(q, p), k = round(a * 1.9), b = k / 1.9; add(ball(p - 0.16 * cos(b), q - 0.16 * sin(b), m, 0.055), (k + 12) % 3 ? ((k + 12) % 3 === 1 ? TOOTH : EXTRA) : TONGUE); }
};

// Heavensfall: a great bronze star with one long arm lies askew across the brow, over a head of pink and lilac feathers that
// hide the eyes. Pale jowls with pink stripes, and a collar of bronze thorns.
const FALL_STAR = [0.2, 0.52], FALL_THORNS = [-2.7, -2.25, -1.0, -0.62, -0.25].map((a) => [0.93 * cos(a), -0.2 + 0.84 * sin(a)]);
const FALL_ARMS = [[-1.1, 0.14, 0.2, 0.05], [0.98, 0.74, 0.19, 0.025], [0.34, -0.12, 0.18, 0.025], [0.06, 0.96, 0.15, 0.025]];
const FALL_ROWS = [[0.95, 9, 0.3, 0.32, 0.03], [0.62, 7, 0.3, 0.34, 0.11]];
const FALL_SIDE = [[-0.62, 0.14, -0.86, -0.3, 0.13, 0], [-0.46, 0.12, -0.6, -0.34, 0.13, 1], [-0.74, 0.2, -1.04, -0.08, 0.12, 0], [0.42, 0.14, 0.46, -0.36, 0.13, 1], [0.6, 0.18, 0.7, -0.36, 0.14, 1], [0.74, 0.22, 0.94, -0.2, 0.13, 0], [0.3, 0.1, 0.27, -0.14, 0.09, 2], [-0.26, 0.22, -0.36, -0.08, 0.11, 1]];
const heavensfall = (x, v, n, ax, h) => {
  badge(ax, v, n, 0.22, 0.05, HORN);
  if (v < -0.2 && dist() < 0.05) { const r = rim(x, v); tint(0.62 - r + 0.4 * abs(fringe(atan2(v + 0.2, x), 2.2) - 0.5), FUR, TOOTH); }
  // Thorns and a star on the collar.
  if (v < -0.1) for (const [p, q] of FALL_THORNS) { if (!off(x, v, n, p, q, 0.26, 0.24)) add(min(limb(x, v, n, p * 0.95, q, 0.2, p * 1.12, q * 1.06 - 0.02, 0.4, 0.075, 0.015), limb(x, v, n, p - 0.1, q + 0.02, 0.28, p + 0.1, q, 0.28, 0.05)), GEAR); }
  if (v < -0.6) { const p = x + 0.22, q = v + 0.94, a = atan2(p, q) + 0.3, w = 2 * PI / 5, b = a - w * round(a / w), l = hypot(p, q); add(max((abs(l * sin(b)) + 0.42 * l * cos(b) - 0.115) * 0.85, abs(n - 0.46) - 0.12 + 0.35 * l), GEAR); return; }
  // Feathers in rows round the crown, the lowest on top.
  if (h < 0.5 && v > 0) {
    add(smax(h - 0.05, 0.12 - v, 0.05), HAIR);
    const rho = hypot(x, v - 0.12), a = atan2(x, v - 0.12);
    for (const [R, many, long, wide, up] of FALL_ROWS) { const w = PI * 1.16 / many, i = round(a / w); for (let k = i - 1; k <= i + 1; k++) { const b = a - k * w, s = rho * sin(b), t = rho * cos(b) - R + long; if (hypot(s, t, h - up) - 0.34 < dist()) add(egg(s, t, h - up - 0.12 * (t + 0.1), wide * 0.5, long, 0.08) * 0.8, k & 1 ? HAIR : R < 0.8 ? VISOR : TRIM); } }
  }
  for (const [a, b, c, d, w, m] of FALL_SIDE) if (hypot(x - (a + c) / 2, v - (b + d) / 2) - 0.33 < dist() && n > 0) { const l = hypot(c - a, d - b), t = ((x - a) * (c - a) + (v - b) * (d - b)) / l - l / 2, s = ((v - b) * (c - a) - (x - a) * (d - b)) / l, top = 0.76 - 0.42 * x * x; add(egg(s, t, n - top - 0.12 * t, w, l * 0.62, 0.1) * 0.85, m === 0 ? MARK : m === 1 ? TRIM : EXTRA); }
  if (max(0.35 - n, n - 1.15) > dist()) return;
  const [cx, cv] = FALL_STAR;
  let d = 9;
  for (const [a, b, r, tip] of FALL_ARMS) d = smin(d, limb(x, v, n - 0.9 + 0.22 * (x - 0.1) ** 2, cx, cv, 0, a, b, 0, r, tip), 0.07);
  add(d * 0.85, GEAR); melt(min(ball(x + 0.1, v - 0.42, n - 1.0, 0.09), ball(x + 0.3, v - 0.34, n - 0.96, 0.07)), 0.04, GEAR);
};

// Rabbit Hole: a mad clown. A teal hat with a pink ribbon, a golden key, a leaf and a cherry sits askew over one eye, orange hair
// sticks out on the other side, and yellow teeth grin in a mouth painted blue. Red nose, red bow tie with green dots.
const RABBIT_HAT = stand(0.24, 0.48, 0.5, 0.42, 0.7, 0.58), RABBIT_LEAF = stand(0.74, 0.6, 0.95, 0.74, 0.42, -0.24, -0.42, 0.74, 0);
const RABBIT_HAIR = locks([-0.2, 0.5, 0.6, 0.12, -0.46, 0.66, 0.5, 0.17, -0.74, 0.56, 0.36, 0.16, -0.9, 0.34, 0.34, 0.05], [-0.4, 0.4, 0.58, 0.1, -0.66, 0.36, 0.48, 0.15, -0.86, 0.12, 0.38, 0.13, -0.8, -0.1, 0.44, 0.04], [-0.3, 0.7, 0.4, 0.14, -0.6, 0.84, 0.3, 0.16, -0.86, 0.78, 0.2, 0.06]);
const RABBIT_MOUTH = [-0.6, -0.3, -0.42, -0.4, -0.2, -0.46, 0, -0.42, 0.2, -0.46, 0.42, -0.4, 0.6, -0.3, 0.52, -0.52, 0.28, -0.68, 0, -0.72, -0.28, -0.68, -0.52, -0.52];
const RABBIT_RIBBON = locks([0.62, 0.22, 0.72, 0.09, 0.6, 0.0, 0.8, 0.1, 0.46, -0.2, 0.8, 0.09], [0.74, 0.2, 0.66, 0.09, 0.8, -0.04, 0.68, 0.1, 0.74, -0.32, 0.66, 0.09]);
const rabbithole = (x, v, n, ax, h) => {
  if (ax > 0.98) tint(max(hypot(v - 0.1, n - 0.04) - 0.23, 0.2 - hypot(v - 0.1, n - 0.14)), PAD, MARK);   // a grin on each cup
  if (v < -0.3 && dist() < 0.05) { tint(0.86 - rim(x, v) + 0.1 * abs(sin(atan2(v + 0.2, x) * 7)), FUR, GEM); }
  if (n > 0.2 && v < 0) {
    const m = poly(x, v, RABBIT_MOUTH);
    tint(m - 0.09, FUR, GEM); tint(m - 0.06, MUZZLE, GEM);
    carve(max(m, -dist() - 0.1), 0.04, IRIS);
    if (m < 0.05 && dist() < 0.3) { const e = min(jowls(x, v, n), egg(ax - 0.1, v + 0.36, n - 0.6, 0.3, 0.2, 0.22)); add(smax(e + 0.02 + 0.02 * smooth(0.025, 0, abs(abs(every(x, 12, 0.1)) - 0.05)), m + 0.02, 0.02) * 0.9, TOOTH); tint(min(abs(v + 0.56 + 0.06 * cos(x * 6)) - 0.014, abs(abs(every(x, 12, 0.1)) - 0.05) - 0.012), TOOTH, IRIS); }
  }
  if (v < -0.6) { const p = abs(x + 0.08), q = v + 0.94; add(smax(poly(p, q, [0, 0.05, 0.14, 0.08, 0.34, 0.17, 0.36, -0.14, 0.14, -0.08, 0, -0.05]), abs(n - 0.5) - 0.1, 0.06), TONGUE); add(egg(p, q, n - 0.56, 0.08, 0.08, 0.09), TONGUE); if (material() === TONGUE) paint(hypot(every(p - 0.2, 3, 0.1), every(q, 3, 0.1)) - 0.024, EXTRA); return; }
  strands(x, v, n, RABBIT_HAIR, HAIR, 0.03, 0.014, 34, 20);
  if (x > 0.2) strands(x, v, n, RABBIT_RIBBON, TRIM, 0.03, 0.01, 48, -12);
  if (v < -0.2) return;
  into(RABBIT_HAT, x, v, n);
  const r = hypot(P, Q);
  if (hypot(r, T - 0.2) - 0.85 > dist()) return;
  add(smax(r - 0.66, abs(T + 0.02 - 0.12 * r * r) - 0.045, 0.03), GEAR); add(hypot(r - 0.64, T - 0.03) - 0.045, GEAR); if (abs(T) < 0.12) tint(max(abs(r - 0.57) - 0.022, abs(sin(atan2(Q, P) * 9)) - 0.6), GEAR, IRIS);
  // The crown: its top is glass in a teal ring, and a card with a black spade shows through.
  add(smax(r - 0.43, abs(T - 0.27) - 0.27, 0.04), GEAR); add(hypot(r - 0.42, T - 0.52) - 0.07, GEAR);
  if (r < 0.36 && T > 0.5) { const p = P + 0.05, t = 0.02 - Q; tint(-1, GEAR, VISOR); tint(max(abs(p) - 0.17, abs(t) - 0.26), VISOR, PAW); tint(min(hypot(abs(p) - 0.05, t + 0.02) - 0.06, max(abs(p) - 0.1 + 0.8 * max(0, t), abs(t - 0.06) - 0.07), max(abs(p) - 0.02, abs(t + 0.08) - 0.05)), PAW, IRIS); }
  add(smax(r - 0.47 + 0.014 * sin(T * 60), abs(T - 0.15) - 0.11, 0.04), TRIM);
  // On the ribbon: a loop, the key, the leaf and the cherry.
  if (!off(x, v, n, -0.26, 0.84, 0.74, 0.32)) add(smax(abs(disc(x + 0.24, v - 0.84, 0.17, 0.2)) - 0.055, abs(n - 0.72) - 0.13, 0.04), TRIM);
  if (!off(x, v, n, 0.02, 0.9, 0.92, 0.4)) { add(hypot(hypot(x + 0.02, v - 1.06) - 0.1, n - 0.88) - 0.05, HORN); add(limb(x, v, n, 0.0, 0.96, 0.88, 0.06, 0.64, 0.98, 0.05), HORN); }
  into(RABBIT_LEAF, x, v, n);
  if (hypot(P, Q, T) - 0.4 < dist()) { const l = leaf(P, T, 0.16, 0.36); add(smax(l, abs(Q + 0.5 * abs(P) - 0.05) - 0.035, 0.03) * 0.8, HORN); if (l < 0.03) tint(min(abs(P) - 0.018, 0.7 - sin((T - abs(P) * 0.9) * 42)), HORN, LID); }
  add(ball(x - 0.48, v - 0.38, n - 1.04, 0.09), NOSE);
};

export const COSTUMES = {
  starryinfusion: costume('Starry Infusion', dog(starryinfusion, { eyes: false, smile: false, wrinkles: false, nose: false })),
  jinchan: costume('Jin Chan', dog(jinchan, { eyes: false, wrinkles: false })),
  forbiddenfruit: costume('Forbidden Fruit', dog(forbiddenfruit, { eyes: false, wrinkles: false })),
  gleefulgallop: costume('Gleeful Gallop', dog(gleefulgallop, { eyes: false, wrinkles: false })),
  petalpredator: costume('Petal Predator', dog(petalpredator, { eyes: false, wrinkles: false })),
  vermillionfortune: costume('Vermillion Fortune', dog(vermillionfortune, { eyes: false, smile: false, wrinkles: false })),
  baku: costume('Baku', dog(baku, { eyes: false, wrinkles: false })),
  tincanskipper: costume('Tin Can Skipper', dog(tincanskipper, { wrinkles: false, eyes: { one: -1, r: 0.17, up: 0.04, open: 0.15, slant: 0.4, pupil: 0.1 } })),
  apexinstinct: costume('Apex Instinct', dog(apexinstinct, { eyes: false })),
  pinatafiesta: costume('Pinata Fiesta', dog(pinatafiesta, { eyes: false, wrinkles: false })),
  heavensfall: costume('Heavensfall', dog(heavensfall, { eyes: false, wrinkles: false })),
  rabbithole: costume('Rabbit Hole', dog(rabbithole, { wrinkles: false, smile: false, eyes: { one: -1, r: 0.19, up: 0.06, open: 0.4, slant: 0.3, pupil: 0.06 } })),
};
