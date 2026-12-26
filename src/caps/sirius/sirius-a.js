// Costumes of Artkey's Sirius, group a: see sirius.js for the dog under them.

import {
  costume, dog, plate, BODY, FUR, MUZZLE, NOSE, PAD, SUIT, PAW, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, swell, dist, material, smax, smooth, ball, egg, limb, line, disc, rect, poly } from '../../render/sdf.js';
import { supple } from '../models/models2.js';
import { every } from '../parts.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt, round, sign, PI } = Math;

// --- What several of them need ----------------------------------------------------------------------------------------------

/** A solid shell over the forehead, t thick, cut off straight at the height rim: the upper half of most of these heads. */
const shell = (h, v, t, rim, k = 0.05) => smax(h - t, rim - v, k);

/** Far above a costume that rises no more than t over the forehead: then a plain dome of that height will do, and it need not be worked out. */
const clear = (h, t, m) => h > t + 0.12 && (add(h - t, m), true);

/** Hair, ribs and folds meet on the crown: their axis leans towards the player. How far in front of it a place is, and how high along it. */
const fore = (v, n) => (n - 0.02) * 0.9 - (v - 0.14) * 0.435, high = (v, n) => (v - 0.14) * 0.9 + (n - 0.02) * 0.435;

/** Creases between lobes: 0 on a lobe, 1 in the crease. s runs 1 per lobe. They fade out towards the axis (r from it). */
const crease = (s, r) => (1 - abs(sin(PI * s))) ** 2 * smooth(0.05, 0.5, r);

/** The same as tube and wave, only quicker: these costumes are made of many long curves. */
const rope = (x, y, z, v) => {
  let d = 9;
  for (let i = 0; i < v.length - 4; i += 4) {
    const px = x - v[i], py = y - v[i + 1], pz = z - v[i + 2], dx = v[i + 4] - v[i], dy = v[i + 5] - v[i + 1], dz = v[i + 6] - v[i + 2];
    const s = max(0, min(1, (px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz))), a = px - dx * s, b = py - dy * s, c = pz - dz * s;
    d = min(d, sqrt(a * a + b * b + c * c) - v[i + 3] - (v[i + 7] - v[i + 3]) * s);
  }
  return d;
};
const gap = (x, y, z, t) => { const a = x - t.mid[0], b = y - t.mid[1], c = z - t.mid[2]; return sqrt(a * a + b * b + c * c) - t.r; };
const wave = (x, y, z, t, k = 0.15) => (gap(x, y, z, t) > dist() + k ? 9 : rope(x, y, z, t));

/** The height n of the forehead, t above it, and points [x, v, radius, ...] laid on it as a smooth tube. */
const on = (x, v, t = 0) => 0.02 + (0.68 + t) * sqrt(max(0, 1 - (x / (0.84 + t)) ** 2 - ((v - 0.14) / (0.76 + t)) ** 2));
const laid = (p, t = 0.08, many = 3) => { const o = []; for (let i = 0; i < p.length; i += 3) o.push(p[i], p[i + 1], on(p[i], p[i + 1], t), p[i + 2]); return supple(o, many); };

/** A broad flat lock of hair that follows the head: points [x, v, how high over the forehead, half its width, ...]. */
const spread = (p) => supple(p.map((c, i) => i % 4 === 2 ? c * 1.4 : c), 3);
/** All locks of a mane, with a deep crease wherever two of them meet. */
const mane = (x, v, h, locks, m) => {
  let a = 9, b = 9;
  for (const t of locks) {
    if (gap(x, v, h * 1.4, t) * 0.62 > dist() + 0.04) continue;
    const d = rope(x, v, h * 1.4, t) * 0.62;
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  add(a + 0.03 * (1 - smooth(0, 0.03, b - a)), m);
};

/** Only what is of one part so far gets the color of another where d < 0. */
const tint = (from, d, to) => { if (d < 0 && material() === from) paint(d, to); };

/** The front of the block with the ears, which is often of another color than the wall behind it. */
const front = (v, n) => max(0.24 - v, -0.2 - n);

/** The hollow in the front of the cat ears. */
const HOLLOW = [0.91, 1.02, 0.5, 0.84, 0.9, 0.6];
const hollow = (ax, v, n, to, deep = 0.05) => { if (v > 0.55 && ax > 0.45) carve(max(poly(ax, v, HOLLOW), 0.12 - 0.26 * (v - 0.3) - deep - n), 0.02, to); };

/** A place on the forehead, t above it, with its own directions: across, along and above it. For what lies flat on the head. */
const seat = (x, v, t = 0.1, back = false) => {
  const n = back ? 0.04 - on(x, v, t) : on(x, v, t), N = [x / 0.7, (v - 0.14) / 0.58, n / 0.46 + (back ? 0 : 0.5)], l = hypot(...N), m = N.map((c) => c / l), k = hypot(m[2], m[0]);
  const P = [m[2] / k, 0, -m[0] / k], Q = [m[1] * P[2], m[2] * P[0] - m[0] * P[2], -m[1] * P[0]];
  return { x, v, n, m, P, Q };
};
const across = (dx, dn, b) => dx * b.P[0] + dn * b.P[2], along = (dx, dv, dn, b) => dx * b.Q[0] + dv * b.Q[1] + dn * b.Q[2], above = (dx, dv, dn, b) => dx * b.m[0] + dv * b.m[1] + dn * b.m[2];

// --- The costumes -------------------------------------------------------------------------------------------------------------

// Tidal Pink: a heap of cherry blossoms on brown twigs hides the forehead and one eye; the other is shut in the gap between them.
const bloom = (x, v, r, spin, t, back) => ({ ...seat(x, v, t, back), r, spin });
const BLOOMS = [bloom(-0.08, 0.52, 0.29, 0.9, 0.19), bloom(-0.48, 0.6, 0.27, 0.2, 0.17), bloom(0.02, 0.9, 0.26, 1, 0.14), bloom(0.36, 0.52, 0.25, 0.1, 0.16), bloom(-0.44, 0.94, 0.21, 0.3, 0.12), bloom(-0.8, 0.44, 0.23, 0.8, 0.14), bloom(-0.46, 0.22, 0.22, 0.5, 0.2),
  bloom(0.68, 0.7, 0.24, 0.6, 0.12), bloom(0.02, 0.13, 0.23, 0.4, 0.18), bloom(0.74, 0.32, 0.2, 1.1, 0.13), bloom(0.86, -0.02, 0.2, 0.2, 0.14), bloom(-0.82, 0.04, 0.22, 0.3, 0.14),
  bloom(-0.44, -0.14, 0.22, 0.9, 0.17), bloom(-0.76, -0.3, 0.17, 0.1, 0.18), bloom(-0.4, -0.46, 0.2, 0.7, 0.28), bloom(0.38, 0.9, 0.2, 0.4, 0.12),
  bloom(-0.3, 0.86, 0.24, 0.2, 0.1, true), bloom(0.28, 0.8, 0.25, 0.7, 0.1, true), bloom(0.66, 0.58, 0.2, 0.4, 0.08, true), bloom(-0.7, 0.6, 0.2, 0, 0.08, true)];
// The heap under them.
const HEAP = [-1.3, 1.4, -1.3, -0.1, -0.6, -0.24, -0.3, -0.12, -0.04, 0.06, 0.16, 0.26, 0.6, 0.34, 0.76, 0.12, 1.3, 0.06, 1.3, 1.4];
const blossom = (x, v, n, b) => {
  const dx = x - b.x, dv = v - b.v, dn = n - b.n;
  const near = dist() + b.r * 1.12;
  if (dx * dx + dv * dv + dn * dn > near * near) return;
  const p = across(dx, dn, b), q = along(dx, dv, dn, b), s = above(dx, dv, dn, b), R = sqrt(p * p + q * q) / b.r;
  // Too far off along its axis or beside it: that much is enough to know.
  const rough = max(R * b.r - b.r * 1.04, abs(s) - b.r * 0.45);
  if (rough > dist()) return;
  let a = atan2(q, p) + b.spin; a -= PI * 0.4 * round(a / (PI * 0.4));
  const d = smax(disc(R * cos(a) - 0.56, R * sin(a), 0.46, 0.41) * b.r, abs(s - b.r * (0.34 * R * R - 0.1)) - 0.035, 0.03) * 0.8;
  if (d > dist()) return;
  add(d, HAIR);
  paint(R - 0.52 - 0.1 * cos(a * 10), MARK);
  paint(R - 0.34 - 0.08 * cos(a * 10), GEM);
};
const TWIGS = [laid([0.1, 0.74, 0.06, -0.24, 0.34, 0.07, -0.2, 0.05, 0.08, -0.24, -0.2, 0.07, -0.42, -0.4, 0.05], 0.1, 2), laid([-0.5, 0.4, 0.06, -0.62, 0.1, 0.07, -0.56, -0.2, 0.06], 0.1, 2), laid([0.4, 0.7, 0.05, 0.54, 0.42, 0.06, 0.78, 0.2, 0.06, 0.82, -0.14, 0.07], 0.09, 2),
  supple([0.82, -0.1, 0.32, 0.07, 0.78, -0.3, 0.42, 0.06, 0.6, -0.42, 0.56, 0.04], 2)];
const LEAVES = [[-0.9, 0.3, 0.3, 0.4], [-0.92, 0.12, 0.3, 0.2], [-0.62, -0.1, 0.55, 0.3], [-0.24, 0.26, 0.76, 1.2], [-0.68, 0.76, 0.3, 0.5], [0.5, 0.42, 0.62, 1.4], [-0.16, -0.06, 0.8, 1.3]];
const tidal = (x, v, n, ax, h, y, z) => {
  if (v > -0.7 && !clear(h, 0.36, HAIR)) {
    melt(smax(h - 0.09, h > 0.4 ? 0 : poly(x, v, HEAP), 0.08), 0.05, HAIR); tint(HAIR, disc(x + 0.3, v - 0.12, 0.36, 0.42), HORN);
    // The shut eye: a round lid with a crease under it.
    melt(egg(x - 0.38, v - 0.02, n - 0.56, 0.22, 0.16, 0.16), 0.04, LID);
    carve(max(abs(disc(x - 0.38, v - 0.06, 0.17, 0.14)) - 0.018, v - 0.04, 0.6 - n), 0.02, MARK);
    for (const t of TWIGS) melt(wave(x, v, n, t), 0.03, HORN);
    for (const [a, b, c, s] of LEAVES) if ((x - a) ** 2 + (v - b) ** 2 + (n - c) ** 2 < (dist() + 0.14) ** 2) { const p = (x - a) * cos(s) + (v - b) * sin(s), q = (v - b) * cos(s) - (x - a) * sin(s); add(egg(p, q, n - c, 0.13, 0.055, 0.05), EXTRA); }
    for (const b of BLOOMS) blossom(x, v, n, b);
  }
  // Red blossoms on the cups, black drawings on the shoulders.
  if (ax > 0.9) { const p = v - 0.1, q = n - 0.04; tint(PAD, hypot(p, q) - 0.12 - 0.06 * cos(atan2(q, p) * 5), GEM); }
};

// Halowirius: half a pumpkin for a cap, its cut edge jagged over the nose, with a bent green stem. Bone teeth are painted under the mouth.
const PUMPKIN = [-1.3, 1.4, -1.3, -0.28, -0.62, -0.26, -0.58, -0.12, -0.42, -0.12, -0.39, -0.27, -0.17, -0.24, -0.14, -0.06, 0.06, -0.04, 0.09, -0.16, 0.34, -0.17, 0.38, -0.01, 0.52, -0.02, 0.56, -0.16, 1.3, -0.2, 1.3, 1.4];
const STEM = supple([0, 0.72, 0.42, 0.18, 0.0, 0.88, 0.5, 0.11, 0.05, 1.04, 0.56, 0.09, 0.18, 1.11, 0.58, 0.085, 0.38, 1.13, 0.6, 0.1]);
const halowirius = (x, v, n, ax, h) => {
  tint(BODY, front(v, n), MARK); hollow(ax, v, n, EXTRA);
  tint(FUR, disc(x, v + 0.69, 0.3, 0.15), TOOTH); tint(TOOTH, disc(every(x, 4, 0.14), v + 0.69, 0.045, 0.085), MARK);
  if (v < -0.35 || clear(h, 0.56, HAIR)) return;
  const f = fore(v, n), a = atan2(x, f), c = crease(a * 2.4 + 0.16 * sin(a * 4), hypot(x, f));
  add(smax(h - 0.18 + 0.08 * c, poly(x, v, PUMPKIN), 0.05) * 0.85, HAIR);
  tint(HAIR, 0.55 - c, HORN);
  if (v > 0.5) { const s = wave(x, v, n, STEM); add(s > 0.1 ? s : s + 0.014 * sin(atan2(x - 0.02, n - 0.52) * 6), GEAR); tint(GEAR, 0.42 - x, TRIM); }
};

// Robocop: a smooth steel helmet down to the nose, a red slit for a visor, and a seam that runs over it from cup to cup.
const robocop = (x, v, n, ax, h) => {
  hollow(ax, v, n, BODY);
  tint(FUR, max(x + 0.02, v + 0.5 + 0.3 * x), MARK);
  if (v < -0.3 || clear(h, 0.21, GEAR)) return;
  const w = v + 0.14 * x * x;
  add(shell(h, w, 0.13, -0.08), GEAR);
  // The brow over the rim, thicker; the raised arch above the visor.
  melt(smax(max(-0.08 - w, w - 0.16), h - 0.19, 0.05), 0.05, GEAR);
  add(smax(rect(x, w - 0.44, 0.68, 0.32, 0.28), h - 0.19, 0.02), GEAR);
  carve(max(rect(x, w - 0.36, 0.52, 0.12, 0.1), 0.1 - h), 0.02, GEM);
  carve(max(line(ax, w, 0.63, 0.22, 0.72, -0.1, 0.014), 0.14 - h), 0.03);
  // Two more seams, from the arch back over the crown.
  carve(max(line(ax, w, 0.4, 0.78, 0.44, 1.2, 0.014), 0.08 - h), 0.03);
};

// Straw Hat: rings of yellow straw, a red ribbon, and a scalloped brim that comes down over the eyes.
const straw = (x, v, n, ax, h) => {
  tint(BODY, front(v, n), PAW); hollow(ax, v, n, EXTRA);
  tint(FUR, max(disc(ax - 0.62, v + 0.22, 0.24, 0.15), -disc(ax - 0.34, v + 0.34, 0.16, 0.12)), MARK);
  if (x > 0.3) for (const [a, b] of [[0.5, -0.42], [0.6, -0.38], [0.44, -0.5], [0.7, -0.44], [0.57, -0.5]]) tint(FUR, disc(x - a, v - b, 0.035), MARK);
  if (v < -0.55) tint(FUR, min(disc(x, v + 0.84, 0.34, 0.085), line(ax, v, 0.32, -0.64, 0.12, -0.78, 0.022)) + 0.02 * sin(x * 38), TONGUE);
  if (v < -0.4 || clear(h, 0.41, GEAR)) return;
  const f = fore(v, n), a = atan2(x, f), p = high(v, n);
  add(shell(h, v, 0.13, 0.05) + 0.05 * (1 - abs(sin(PI * p / 0.16))) ** 2 + 0.006 * sin(a * 44) * smooth(0.2, 0.6, hypot(x, f)), GEAR);
  add(smax(max(0.13 - v - 0.1 * ax * ax, v + 0.1 * ax * ax - 0.29), h - 0.17, 0.03), TRIM);
  // The brim: it leaves the head under the ribbon and stands out further the lower it gets, more in front than at the sides.
  const s = a * 3.4, w = v + 0.13 * ax * ax, out = 0.18 + (0.1 + 0.12 * smooth(0, 0.6, n)) * smooth(0.2, -0.1, w), c = crease(s, 1);
  add(smax(max(w - 0.17, -0.15 - 0.05 * abs(cos(PI * (s + 0.5))) - w), h - out + 0.04 * c, 0.04) * 0.8, GEAR);
};

// Nidavellir: a leather flying cap, and over it big goggles of blue steel with glowing orange glass.
const nidavellir = (x, v, n, ax, h) => {
  tint(BODY, max(front(v, n), poly(ax, v, [0.24, 0.7, 1.3, 1.6, 1.3, 0.3])), x > 0 ? EXTRA : TOOTH); tint(BODY, front(v, n), MARK);
  tint(FUR, max(abs(hypot(x / 0.72, (v + 0.34) / 0.56) - 1) * 0.6 - 0.085, v + 0.35), EXTRA);
  tint(FUR, max(abs(ax - 0.5) - 0.035, -0.42 - v), MARK); tint(FUR, disc(ax - 0.5, v + 0.44, 0.05), MARK);
  if (v < -0.3 || clear(h, 0.4, TRIM)) return;
  add(shell(h, v, 0.09, -0.1), GEAR);
  add(plate(rect(x, v - 0.72, 0.22 - 0.1 * (v - 0.7), 0.3, 0.03), h, 0, 0.15), GEAR);
  add(max(limb(ax, v, h, 0, 0.72, 0.15, 0.2, 0.72, 0.15, 0.035), 0), HORN); add(limb(ax, v, h, 0, 0.84, 0.15, 0.19, 0.84, 0.15, 0.035), HORN);
  add(plate(rect(x, v - 0.24, 1.2, 0.19, 0.02), h, -0.05, 0.13), TRIM);
  // The glasses stand straight out of the face.
  const r = hypot(ax - 0.42, v - 0.26), z = n - 0.02 * ax;
  add(smax(r - 0.35, abs(z - 0.55) - 0.24, 0.04), TRIM);
  add(hypot(r - 0.29, z - 0.8) - 0.055, TRIM);
  carve(max(r - 0.235, 0.7 - z), 0.02, TRIM); carve(max(abs(r - 0.35) - 0.012, abs(z - 0.68) - 0.015), 0.02);
  add(egg(ax - 0.42, v - 0.26, z - 0.66, 0.245, 0.245, 0.13), GEM);
  for (const [a, b] of [[0.06, 0.38], [0.06, 0.11], [0.82, 0.38], [0.82, 0.1]]) add(egg(ax - a, v - b, h - 0.13, 0.03, 0.03, 0.03), HORN);
};

// Noisy Noight: a red velvet cap that turns to gold on the crown, with a wide woolen edge down to the nose and a pompom at one side.
const FOLDS = [laid([0.12, 0.8, 0.05, 0.3, 0.62, 0.07, 0.5, 0.46, 0.05], 0.13), laid([0.02, 0.84, 0.05, 0.04, 0.6, 0.08, 0.14, 0.34, 0.06], 0.12), laid([-0.1, 0.84, 0.05, -0.3, 0.64, 0.08, -0.44, 0.34, 0.06], 0.12), laid([-0.24, 0.84, 0.04, -0.56, 0.6, 0.07, -0.72, 0.36, 0.05], 0.1)];
const noisy = (x, v, n, ax, h) => {
  if (ax > 0.5 && v > 0.8) { tint(BODY, max(0.9 - v, -0.22 - n), TOOTH); tint(TOOTH, 1.0 - v, TRIM); }
  tint(FUR, disc(ax - 0.42, v + 0.2, 0.32, 0.16), MARK);
  if (v < -0.3 || clear(h, 0.31, TOOTH)) return;
  add(shell(h, v, 0.14, 0.1), HAIR);
  for (const t of FOLDS) melt(wave(x, v, n, t, 0.2), 0.09, HAIR);
  const w = v + 0.05 * x * x, wool = dist() < 0.3 ? 0.016 * sin(x * 27 + 1.6 * sin(v * 9 + 1)) * sin(v * 25 + n * 9 + 1.6 * sin(x * 11)) : 0;
  add(smax(max(-0.1 - w, w - 0.22), h - 0.21, 0.09) + wool, TOOTH);
  add(ball(x - 0.56, v - 0.44, n - 0.62, 0.17) + wool * 1.2, TOOTH);
};

// Musha: half an onion's skin over the eyes, grooved from the crown down and slashed across, with the cut root sticking up.
const SLASH = [-0.42, 0.12, -0.1, 0.32, 0.28, 0.46, 0.62, 0.44], SLASH2 = [0.0, 0.28, 0.3, 0.33, 0.68, 0.32];
const musha = (x, v, n, ax, h) => {
  hollow(ax, v, n, TRIM); tint(BODY, max(0.72 - v, 0.45 - ax, -0.22 - n), TRIM);
  if (ax > 1) tint(PAD, hypot(v - 0.1, n - 0.04) - 0.2, TRIM);
  if (v < -0.3 || clear(h, 0.4, HAIR)) return;
  const f = fore(v, n), a = atan2(x, f), w = v + 0.1 * x * x;
  add(shell(h, w, 0.14, -0.1, 0.04) + 0.03 * crease(a * 4.5 + 0.15 * sin(a * 9), hypot(x, f)) + 0.006 * sin(a * 58) * smooth(0.2, 0.6, hypot(x, f)), HAIR);
  if (dist() < 0.1) for (const s of [SLASH, SLASH2]) for (let i = 0; i < s.length - 2; i += 2) carve(max(line(x, v, s[i], s[i + 1], s[i + 2], s[i + 3], 0.012), 0.09 - h), 0.03, HORN);
  if (v < 0.5) return;
  add(egg(x, v - 0.86, n - 0.34, 0.24, 0.08, 0.2), GEAR);
  for (const [b, c, t] of [[-0.15, 0.36, 1.08], [-0.05, 0.4, 1.12], [0.05, 0.4, 1.09], [0.15, 0.36, 1.11], [0.0, 0.28, 1.1]]) add(limb(x, v, n, b * 0.8, 0.86, c, b * 1.2, t, c + 0.05, 0.055, 0.06), EXTRA);
};

// Cantasy: a yellow bob of thick strands, parted left of the middle, cut off over the nose with one tip flicked out at the right.
const BOB = [-1.3, 1.4, -1.3, -0.24, -0.7, -0.22, -0.5, -0.14, -0.2, -0.13, -0.08, -0.06, 0.12, -0.04, 0.3, -0.05, 0.6, -0.08, 0.86, -0.12, 1.3, -0.1, 1.3, 1.4];
const STRANDS = [laid([-0.16, 0.86, 0.06, 0.0, 0.62, 0.08, 0.08, 0.3, 0.09, 0.06, 0.0, 0.07], 0.12), laid([-0.1, 0.88, 0.06, 0.2, 0.7, 0.08, 0.36, 0.38, 0.09, 0.42, 0.02, 0.06], 0.12), laid([0.0, 0.9, 0.06, 0.4, 0.7, 0.08, 0.64, 0.36, 0.09, 0.76, 0.0, 0.07, 0.98, -0.1, 0.03], 0.1),
  laid([-0.18, 0.86, 0.06, -0.2, 0.6, 0.09, -0.22, 0.26, 0.1, -0.24, -0.06, 0.07], 0.12), laid([-0.24, 0.84, 0.05, -0.5, 0.58, 0.09, -0.58, 0.2, 0.1, -0.56, -0.14, 0.07], 0.11)];
const cantasy = (x, v, n, ax, h) => {
  if (v > 0.8 && ax > 0.5) { tint(BODY, max(0.88 - v, -0.22 - n), TOOTH); tint(TOOTH, 0.95 - v, TRIM); }
  tint(BODY, front(v, n), EXTRA);
  if (ax > 1) tint(PAD, hypot(v - 0.1, n - 0.04) - 0.24, TRIM), tint(TRIM, max(abs(n - 0.04) - 0.02, abs(v - 0.1) - 0.14), MARK);
  if (v < -0.4 || clear(h, 0.24, HAIR)) return;
  const f = fore(v, n), a = atan2(x + 0.14, f), c = crease(a * 3.1, hypot(x + 0.14, f));
  add(smax(h - 0.12 + 0.06 * c, poly(x, v, BOB), 0.05) * 0.9, HAIR);
  for (const t of STRANDS) melt(wave(x, v, n, t), 0.03, HAIR);
};

// Siddikulus: a black mop with a fringe, and round black glasses on whose panes the eyes and brows are painted.
const MOP = [-1.3, 1.4, -1.3, -0.1, -0.78, -0.1, -0.72, 0.4, -0.3, 0.46, 0, 0.3, 0.3, 0.46, 0.72, 0.36, 0.7, -0.14, 1.3, -0.14, 1.3, 1.4];
const LOCKS = [laid([0.02, 0.9, 0.06, -0.3, 0.8, 0.09, -0.62, 0.56, 0.1, -0.78, 0.26, 0.04], 0.1), laid([0.04, 0.9, 0.06, -0.14, 0.76, 0.1, -0.36, 0.58, 0.1, -0.5, 0.4, 0.03], 0.13), laid([0.04, 0.9, 0.06, 0.0, 0.74, 0.1, -0.1, 0.5, 0.09, -0.14, 0.24, 0.025], 0.13),
  laid([0.06, 0.9, 0.06, 0.12, 0.74, 0.1, 0.12, 0.5, 0.09, 0.04, 0.28, 0.025], 0.15), laid([0.08, 0.9, 0.06, 0.3, 0.76, 0.1, 0.4, 0.56, 0.1, 0.38, 0.38, 0.03], 0.13), laid([0.1, 0.9, 0.06, 0.44, 0.76, 0.1, 0.66, 0.5, 0.11, 0.76, 0.12, 0.09, 0.78, -0.12, 0.04], 0.1)];
const siddikulus = (x, v, n, ax, h) => {
  hollow(ax, v, n, BODY);
  if (ax > 1) tint(PAD, max(abs(n - 0.04) - 0.025, abs(v - 0.1) - 0.13), MARK);
  if (v < -0.4 || clear(h, 0.27, HAIR)) return;
  add(shell(h, v, 0.03, -0.08), FUR);
  add(smax(h - 0.11, poly(x, v, MOP), 0.05), HAIR);
  for (const t of LOCKS) melt(wave(x, v, n, t), 0.02, HAIR);
  // The glasses lean back a little to the sides.
  const p = ax - 0.36, q = v - 0.1, z = n - 0.8 + 0.25 * ax, r = hypot(p, q);
  add(smax(r - 0.3, abs(z) - 0.03, 0.02), EXTRA);
  add(hypot(r - 0.3, z - 0.01) - 0.045, GEAR);
  add(limb(ax, v, z, 0, 0.13, 0.03, 0.08, 0.1, 0.02, 0.035), GEAR); add(limb(ax, v, n, 0.64, 0.12, 0.62, 0.92, 0.12, 0.1, 0.04), GEAR);
  if (material() !== EXTRA) return;
  const s = x > 0 ? p : -p;    // both look the same way
  paint(disc(s - 0.02, q + 0.07, 0.075, 0.12), MARK); paint(disc(s - 0.05, q + 0.03, 0.032, 0.042), EYE);
  paint(max(abs(hypot(s, q + 0.02) - 0.18) - 0.034, 0.09 - q), MARK);
};

// Brainiac: the skull is off and a pink brain bulges out, with two popped eyeballs at its lower corners. Black stripes on blue fur.
const brainiac = (x, v, n, ax, h) => {
  if (v > 0.55) tint(BODY, max(abs(poly(ax, v, HOLLOW)) - 0.035, -0.12 - n), TONGUE);
  const bars = sin((v + 0.22 * ax) * 23 + 0.8 * sin(ax * 9));
  if (ax > 0.3) tint(FUR, max(0.25 - bars, 0.42 + 0.3 * abs(v + 0.4) - ax), NOSE);
  tint(SUIT, 0.1 - sin((v - 0.5 * ax) * 21), NOSE);
  tint(FUR, max(abs(disc(x, v + 0.36, 0.42, 0.32)) - 0.045, ax > 0.1 ? -1 : v + 0.5), TOOTH);
  tint(MUZZLE, disc(x - 0.25, v + 0.38, 0.05, 0.07), TONGUE);
  if (v < -0.4 || clear(h, 0.32, HAIR)) return;
  const b = shell(h, v, 0.15, -0.1, 0.06);
  add(b, HAIR);
  if (b < 0.1 && material() === HAIR) {
    // The folds are where a winding surface in space cuts the brain, not quite the same on both sides of the split.
    const p = ax * 15 + 1.1 * sin(v * 7 + sign(x) * 0.4), q = v * 15 + 1.1 * sin(ax * 8), r = n * 13;
    const g = abs(sin(p) * cos(q) + sin(q) * cos(r) + sin(r) * cos(p)) / 17, d = min(g, ax);
    swell(-0.045 * (1 - smooth(0, 0.05, d))); tint(HAIR, d - 0.011, HORN);
  }
  add(smax(max(-0.13 - v, v + 0.05), h - 0.14, 0.03), HORN);
  const e = ball(ax - 0.5, v - 0.03, n - 0.68, 0.2);
  add(e, EYE);
  if (e < 0.05) { const r = hypot(ax - 0.5, v - 0.03); tint(EYE, max(r - 0.125, 0.7 - n), IRIS); tint(IRIS, r - 0.065, NOSE); }
};

// Bladepup: an armored mask with a seam and a knob over the nose, red slits for eyes in black frames, orange vents along its upper edge,
// and behind that three fat dark red locks that cross on the crown.
const MASK = [0, -0.1, 0.1, -0.1, 0.13, -0.02, 0.34, 0.1, 0.52, 0.22, 0.66, 0.17, 0.7, -0.1, 1.3, -0.1, 1.3, 0.7, 0.84, 0.7, 0.66, 0.84, 0.46, 0.88, 0.28, 0.8, 0.1, 0.6, 0, 0.5];
const SLIT = [0.17, -0.07, 0.21, -0.02, 0.5, 0.13, 0.6, 0.1, 0.62, -0.07], CHEEK = [0.7, -0.1, 0.66, 0.12, 0.72, 0.36, 0.9, 0.46, 1.2, 0.4, 1.2, -0.1], VENT = [0.26, 0.64, 0.34, 0.77, 0.53, 0.81, 0.66, 0.75, 0.82, 0.57, 0.68, 0.54, 0.5, 0.54, 0.35, 0.49];
const TEAR = [0.16, -0.05, 0.46, -0.05, 0.3, -0.34];
const RED = [spread([0.4, 0.86, 0.1, 0.06, 0.24, 0.79, 0.17, 0.13, 0.05, 0.66, 0.19, 0.15, -0.13, 0.61, 0.16, 0.1, -0.29, 0.7, 0.13, 0.012]), spread([0.2, 0.98, 0.1, 0.08, 0.02, 0.92, 0.14, 0.14, -0.2, 0.81, 0.16, 0.14, -0.38, 0.82, 0.13, 0.08, -0.54, 0.94, 0.06, 0.012]),
  spread([0.6, 0.76, 0.06, 0.05, 0.47, 0.9, 0.1, 0.13, 0.26, 1.02, 0.12, 0.15, 0.0, 1.08, 0.1, 0.12, -0.28, 1.08, 0.04, 0.015])];
// The light along the upper edge of each.
const SHEEN = RED.map((l) => { const o = []; for (let i = 4; i < l.length - 4; i += 4) o.push(l[i] + 0.1 * l[i + 3], l[i + 1] + 0.55 * l[i + 3], l[i + 2] + 0.83 * l[i + 3], 0.03); return Object.assign(o, { mid: l.mid, r: l.r + 0.1 }); });
const bladepup = (x, v, n, ax, h) => {
  tint(BODY, max(0.8 - v, 0.5 - ax, -0.22 - n), TRIM); hollow(ax, v, n, TRIM);
  if (ax > 1) tint(PAD, hypot(v - 0.1, n - 0.04) - 0.2, TRIM);
  tint(FUR, v + 0.54 - 0.34 * ax * ax, MARK); if (material() === FUR && v < 0) paint(poly(ax, v, TEAR), MARK);
  if (v < -0.4) { if (v < -0.55) for (const [a, b] of [[0.7, -0.6], [0.86, -0.78], [0.62, -0.88], [0.95, -0.55], [0.8, -1.0]]) tint(SUIT, disc(ax - a, v - b, 0.06), MARK); return; }
  if (clear(h, 0.28, GEAR)) return;
  add(shell(h, v, 0.05, -0.1), MARK);
  if (v < 0.4) { add(plate(rect(ax - 0.4, v - 0.04, 0.32, 0.2, 0.02), h, 0, 0.13), MARK); carve(max(poly(ax, v, SLIT), 0.075 - h), 0.02, GEM); }
  add(smax(h - 0.15, poly(ax, v, MASK), 0.03), GEAR);
  carve(max(ax - 0.012, 0.2 - v, 0.08 - h), 0.04);
  if (ax > 0.4) add(plate(poly(ax, v, CHEEK), h, 0, 0.18), EXTRA);
  tint(EXTRA, 0.62 - sin(v * 38 + 5 * sin(ax * 6)), MARK);
  add(plate(rect(x, v - 0.06, 0.12, 0.17, 0.11), h, 0, 0.22), GEAR); carve(max(disc(x, v - 0.13, 0.035), 0.17 - h), 0.02, MARK);
  if (v > 0.45) {
    const w = poly(ax, v, VENT);
    add(plate(w - 0.035, h, 0, 0.165, 0.02), MARK); add(plate(w, h, 0, 0.2), TRIM);
    // Three slits, and a dark gap at the outer end.
    carve(max(line(every(ax - 0.46 + 0.35 * (v - 0.65), 3, 0.075), v, 0, 0.6, 0, 0.7, 0.014), 0.15 - h), 0.015, MARK); tint(TRIM, disc(ax - 0.65, v - 0.67, 0.05, 0.035), MARK);
  }
  carve(max(line(ax, v, 0.17, 0.48, 0.23, 0.37, 0.024), 0.09 - h), 0.02, MARK); carve(max(disc(ax - 0.78, v - 0.47, 0.05, 0.04), 0.09 - h), 0.02, MARK);
  if (v > 0.35) { mane(x, v, h, RED, HAIR); if (material() === HAIR && dist() < 0.05) for (const t of SHEEN) paint(rope(x, v, h * 1.4, t), HORN); }
};

// Moonover: two fat pink hearts for eyes under a mane, dark blue at the parting and violet at the ends. One big wave rises from the parting
// over the crown and runs out over the other heart; broad locks hang down beside both, and a golden crescent sits on it.
const MANE = [spread([-0.47, 0.6, 0.06, 0.03, -0.36, 0.75, 0.12, 0.12, -0.14, 0.85, 0.16, 0.18, 0.12, 0.77, 0.18, 0.19, 0.36, 0.6, 0.17, 0.14, 0.56, 0.47, 0.13, 0.09, 0.76, 0.41, 0.07, 0.012]),
  spread([-0.45, 0.62, 0.1, 0.03, -0.31, 0.62, 0.13, 0.1, -0.12, 0.54, 0.12, 0.1, 0.08, 0.4, 0.07, 0.01]), spread([-0.46, 0.66, 0.06, 0.08, -0.36, 0.54, 0.07, 0.08, -0.22, 0.38, 0.04, 0.01]),
  spread([-0.43, 0.66, 0.08, 0.05, -0.58, 0.64, 0.1, 0.13, -0.69, 0.5, 0.09, 0.11, -0.74, 0.28, 0.05, 0.012]), spread([-0.3, 0.86, 0.02, 0.1, -0.6, 0.78, 0.03, 0.17, -0.82, 0.5, 0.05, 0.16, -0.9, 0.2, 0.05, 0.11, -0.86, -0.07, 0.04, 0.015]),
  spread([0.1, 0.94, 0.02, 0.12, 0.44, 0.85, 0.05, 0.2, 0.73, 0.57, 0.07, 0.2, 0.89, 0.27, 0.07, 0.15, 0.91, 0.04, 0.06, 0.1, 0.83, -0.1, 0.04, 0.015]), spread([0.42, 0.74, 0.14, 0.05, 0.58, 0.62, 0.15, 0.1, 0.72, 0.5, 0.12, 0.07, 0.85, 0.35, 0.08, 0.012])];
const CLIP = seat(0.5, 0.74, 0.24);
const moonover = (x, v, n, ax, h) => {
  hollow(ax, v, n, EXTRA);
  if (ax > 1) tint(PAD, abs(hypot(v - 0.1, n - 0.04) - 0.21) - 0.035, TRIM);
  tint(FUR, disc(ax - 0.52, v + 0.24, 0.16, 0.08), MARK);
  if (v < -0.4 || clear(h, 0.33, HAIR)) return;
  add(shell(h, v, 0.06, -0.08), FUR);
  add(smax(h - 0.1 + 0.05 * crease(atan2(x, fore(v, n)) * 1.4 + 0.3, hypot(x, fore(v, n))), 0.7 - v - 0.3 * max(0, ax - 0.4), 0.04), HAIR);
  mane(x, v, h, MANE, HAIR);
  const p = (ax - 0.42) * 0.96 - (v - 0.2) * 0.26, q = (v - 0.2) * 0.96 + (ax - 0.42) * 0.26, s = n - 0.68 + 0.3 * (ax - 0.42);
  if (hypot(p, q, s) - 0.42 < dist()) add(egg(p, q - 0.62 * sqrt(p * p + 0.002) + 0.09, s, 0.32, 0.245, 0.19) * 0.75, GEM);
  const dx = x - CLIP.x, dv = v - CLIP.v, dn = n - CLIP.n, a = across(dx, dn, CLIP), b = along(dx, dv, dn, CLIP);
  // The crescent lies on its back, open to the upper right, with something pale at that tip.
  const up = above(dx, dv, dn, CLIP);
  add(smax(max(hypot(a, b) - 0.18, 0.13 - hypot(a - 0.045, b - 0.08)), abs(up) - 0.05, 0.03), TRIM); add(ball(a - 0.18, b - 0.05, up, 0.045), TOOTH);
};

const bare = { eyes: false, wrinkles: false };
export const COSTUMES = {
  tidalpink: costume('Tidal Pink', dog(tidal, bare)),
  halowirius: costume('Halowirius', dog(halowirius, bare)),
  robocop: costume('Robocop', dog(robocop, bare)),
  strawhat: costume('Straw Hat', dog(straw, bare)),
  nidavellir: costume('Nidavellir', dog(nidavellir, bare)),
  noisynoight: costume('Noisy Noight', dog(noisy, bare)),
  musha: costume('Musha', dog(musha, bare)),
  cantasy: costume('Cantasy', dog(cantasy, bare)),
  siddikulus: costume('Siddikulus', dog(siddikulus, bare)),
  brainiac: costume('Brainiac', dog(brainiac, bare)),
  bladepup: costume('Bladepup', dog(bladepup, bare)),
  moonover: costume('Moonover', dog(moonover, bare)),
};
