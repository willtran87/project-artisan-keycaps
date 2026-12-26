// Costumes of Artkey's Sirius, group i: see sirius.js for the dog under them.

import {
  costume, dog, plate, BODY, VISOR, FUR, MUZZLE, NOSE, PAD, SUIT, COLLAR, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, swell, dist, material, clamp, smax, rect, poly, box } from '../../render/sdf.js';
import { every } from '../parts.js';
import { supple } from '../models/models2.js';

const { abs, max, min, sqrt, sin, cos, atan2, floor, round, PI } = Math;

// The shapes of sdf.js that are used most, without Math.hypot: that one takes several times as long as a square root.
const hypot = (a, b, c = 0) => sqrt(a * a + b * b + c * c);
const ball = (x, y, z, r) => sqrt(x * x + y * y + z * z) - r;
const egg = (x, y, z, a, b, c) => { const k = hypot(x / a, y / b, z / c); return k < 1e-4 ? -min(a, b, c) : k * (k - 1) / hypot(x / (a * a), y / (b * b), z / (c * c)); };
const disc = (x, y, a, b = a) => { const k = hypot(x / a, y / b); return k < 1e-4 ? -min(a, b) : k * (k - 1) / hypot(x / (a * a), y / (b * b)); };
const limb = (x, y, z, ax, ay, az, bx, by, bz, r1, r2 = r1) => {
  const px = x - ax, py = y - ay, pz = z - az, dx = bx - ax, dy = by - ay, dz = bz - az, t = clamp((px * dx + py * dy + pz * dz) / (dx * dx + dy * dy + dz * dz));
  return hypot(px - dx * t, py - dy * t, pz - dz * t) - r1 - (r2 - r1) * t;
};
const line = (x, y, ax, ay, bx, by, r) => limb(x, y, 0, ax, ay, 0, bx, by, 0, r);
const tube = (x, y, z, v) => { let d = 9; for (let i = 0; i < v.length - 4; i += 4) d = min(d, limb(x, y, z, v[i], v[i + 1], v[i + 2], v[i + 4], v[i + 5], v[i + 6], v[i + 3], v[i + 7])); return d; };
const wave = (x, y, z, t, k) => (hypot(x - t.mid[0], y - t.mid[1], z - t.mid[2]) - t.r > dist() + k ? 9 : tube(x, y, z, t));

// --- What several of them need ------------------------------------------------------------------------------------------

/** Whether something that is at least d away can still matter, melted by k. */
const near = (d, k = 0) => d < dist() + k;
/** The line of the mouth from the middle to the cheek: below it are the jowls. */
const LIP = [[0, -0.38], [0.17, -0.42], [0.34, -0.6], [0.52, -0.46], [0.7, -0.27], [1, 0.06]];
const lip = (ax) => { let i = 0; while (i < 4 && ax > LIP[i + 1][0]) i++; const [a, b] = LIP[i], [c, d] = LIP[i + 1]; return b + (d - b) * (ax - a) / (c - a); };
/** Recolour the fur only: collar, paws and gear stay as they are. */
const dye = (d, m, on = FUR) => { if (d < 0 && material() === on) paint(d, m); };
/** The chin under the flews. */
const chin = (x, v, n, m) => melt(egg(x, v + 0.62, n - 0.58, 0.22, 0.14, 0.19), 0.03, m);
/** The clasp in the middle of the collar. */
const clasp = (ax, m) => { if (ax < 0.17) dye(-1, m, COLLAR); };
/** The flat outside of the ear cups. */
const cup = (ax, v, n, r, m) => { if (ax > 1) dye(hypot(v - 0.1, n - 0.04) - r, m, PAD); };
/** A cone from a to b, its tip in another color from `turn` on. */
const spike = (x, y, z, s, base, tip, k = 0.03, turn = 0.5) => {
  const a = s[0], b = s[1], c = s[2], e = s[3], f = s[4], g = s[5], r1 = s[6], r2 = s[7] ?? 0.015;
  if (!near(hypot(x - (a + e) / 2, y - (b + f) / 2, z - (c + g) / 2) - hypot(e - a, f - b, g - c) / 2 - r1, k)) return;
  const dx = e - a, dy = f - b, dz = g - c, t = clamp(((x - a) * dx + (y - b) * dy + (z - c) * dz) / (dx * dx + dy * dy + dz * dz));
  melt(hypot(x - a - dx * t, y - b - dy * t, z - c - dz * t) - r1 + (r1 - r2) * t, k, t > turn ? tip : base);
};
/** A cut crystal of outline d in the picture: its facets meet in a ridge along the middle. */
const shard = (d, n, n0, k = 0.8) => (d + k * abs(n - n0)) / hypot(1, k);
/** One of them, seen from its foot: L long, widest (w) at `at` of that and pointed; it lies at z, and rises from `low` to `high`. */
const blade = (a, c, z, L, w, low = 0, high = 0, at = 0.7) => {
  const m = L * at, s = clamp((a - 0.05) / (m - 0.05)), t = clamp((a - m) / (L - m)), y = z - low - (high - low) * clamp(a / L);
  return min(hypot(a - clamp(a, 0.05, m), c, y) - 0.03 - (w - 0.03) * s, hypot(a - clamp(a, m, L), c, y) - w + (w - 0.018) * t);
};
/** Feathers or locks that spread from (cx, cv), one every `step` from the angle a0 on, as long as `lens` says and bent by `bend`; `one` draws it. */
const fan = (x, v, cx, cv, a0, step, lens, bend, one) => {
  const p = x - cx, q = v - cv, r = hypot(p, q);
  let a = (atan2(q, p) + bend * r - a0) / step;
  const turn = 2 * PI / abs(step), mid = (lens.length - 1) / 2;
  a -= turn * round((a - mid) / turn);
  const i = clamp(floor(a), 0, lens.length - 2);
  let d = 9;
  for (let j = i; j < i + 2; j++) { const b = (a - j) * step; d = min(d, one(r * cos(b), r * sin(b), lens[j], j)); }
  return d;
};

// --- The angels -----------------------------------------------------------------------------------------------------------

// Fallen Angel and Archangel: two wings folded over the forehead and the eyes, the right one on top, their outer feathers up
// past the ears. A golden halo on the crown, golden drops at the cheeks, streaks under the eyes and a cross under the nose.
const OVER = [0.8, 0.94, 0.98, 0.98, 0.96, 0.98, 1.02, 1.0], OUT = [0.4, 0.44, 0.5, 0.58, 0.7, 0.84, 0.9, 0.9, 0.9, 0.88];
const wing = (x, v, g, up) => {
  const f = (w, lift) => (a, c, L) => smax(blade(a, c, 0, L, w), max(g - lift - 0.45 * c, lift - 0.3 - g), 0.02);
  if (!near(max(g - up - 0.17, up - 0.42 - g, hypot(x - 0.31, v - 0.73) - 1.05))) return;
  add(fan(x, v, 0.32, 0.72, 2, -0.29, OUT, 0.15, f(0.11, up - 0.06)) * 0.85, GEAR);
  add(fan(x, v, 0.3, 0.74, -0.6, -0.27, OVER, 0.5, f(0.12, up + 0.05)) * 0.85, GEAR);
};
const angel = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.2, MARK);
  // Streaks under the eyes, and the cross that hangs from the nose.
  if (n > 0.2 && v < 0.1) {
    let s = 9;
    for (const [a, b] of [[0.4, -0.22], [0.54, -0.4], [0.7, -0.16]]) s = min(s, line(ax, v, a, 0.1, a + 0.02, b, 0.03 + 0.1 * max(0, v - b)));
    dye(s, MARK);
    const c = min(poly(ax, v, [0, -0.27, 0.07, -0.27, 0.02, -0.38, 0, -0.38]), rect(x, v + 0.52, 0.022, 0.22), poly(ax, v, [0, -0.52, 0.09, -0.52, 0.15, -0.47, 0.15, -0.6, 0.09, -0.55, 0, -0.55]));
    dye(c, MARK); dye(c, MARK, MUZZLE);
    add(egg(ax - 0.84, v + 0.24 + 0.4 * (ax - 0.84), n - 0.36, 0.075, 0.14, 0.075), TRIM);
  }
  if (v > -0.25) {
    const g = (n - 0.74 + 0.4 * x * x + 0.3 * (v - 0.1) ** 2) * 0.8;
    wing(-x, v, g, 0.07); wing(x, v, g, 0.2);
    dye(0.3 - v, GEAR);
    const p = v - 0.84, q = n - 0.7, a = (p + q) * 0.707, b = (p - q) * 0.707;
    add(hypot(hypot(x, b) - 0.36, a * 0.8) - 0.062, TRIM);
  }
};

// --- The drakes -----------------------------------------------------------------------------------------------------------

// Thundrake and Firedrake: a dragon's crest of fat scales from the nose over the crown, a fan of spikes over each scaly
// brow, and glowing eyes without pupils. The one has bolts of lightning for horns, the other flames.
const SPIKES = [[0.6, 0.14, 0.42, 1.07, 0.18, 0.32, 0.13], [0.6, 0.3, 0.42, 1.03, 0.46, 0.34, 0.13], [0.52, 0.42, 0.48, 0.86, 0.7, 0.46, 0.12], [0.4, 0.46, 0.57, 0.6, 0.78, 0.66, 0.11], [0.27, 0.44, 0.62, 0.34, 0.72, 0.8, 0.1], [0.72, 0.0, 0.34, 1.02, -0.06, 0.28, 0.09]];
const CREST = [[0.11, 0.72], [0.19, 0.72], [0.24, 0.66], [0.23, 0.52], [0.18, 0.28]].map(([w, c], i) => [0, 0.16 + 0.19 * i, c, 0, 0.33 + 0.19 * i, c + 0.2 - 0.05 * i, w, 0.05]);
const drake = (x, v, n, ax, h) => {
  if (n > 0 && v < 0.1) {
    dye(v - lip(ax), EXTRA);
    let s = 9;
    for (const [a, b] of [[0.46, -0.62], [0.6, -0.52], [0.7, -0.38], [0.58, -0.68]]) s = min(s, disc(ax - a, v - b, 0.045));
    dye(s, MARK, EXTRA);
    chin(x, v, n, TOOTH);
    dye(max(ax - 0.12 + 0.35 * (v + 0.6), v + 0.55), TOOTH, EXTRA);
  }
  if (v < -0.2 || h > 0.95) return;
  // Brows with small scales, heavy over the eyes.
  if (h < 0.3) { melt(limb(ax, v, n, 0.14, 0.13, 0.72, 0.6, 0.32, 0.5, 0.085, 0.12), 0.06, GEAR); if (v > 0.12 && n > 0) swell(0.012 * sin(x * 40) * sin(v * 40)); }
  if (!near(h - 0.6, 0.04)) return;
  for (const t of SPIKES) spike(ax, v, n, t, GEAR, HORN, 0.04, 0.4);
  // The crest: five scales, each over the foot of the next.
  for (const t of CREST) spike(x, v, n, t, GEAR, HORN, 0.02, 0.5);
};
const BOLT = [0.24, 0.58, 0.62, 0.32, 0.98, 0.68, 0.78, 0.92, 0.92, 1.23, 0.38, 1.06, 0.52, 0.8];
const thunder = (x, v, n, ax, h) => { drake(x, v, n, ax, h); if (v > 0.2 && near(abs(n - 0.44) * 0.8 - 0.16)) add(shard(poly(ax, v, BOLT), n, 0.44, 0.75), GEM); clasp(ax, GEM); };
const FLAME = supple([0.46, 0.5, 0.4, 0.17, 0.62, 0.7, 0.44, 0.21, 0.76, 0.9, 0.42, 0.14, 0.8, 1.05, 0.4, 0.075, 0.92, 1.18, 0.38, 0.02]), CURL = [0.6, 0.82, 0.44, 0.12, 0.5, 0.98, 0.44, 0.065, 0.55, 1.13, 0.42, 0.015], LICK = [0.8, 0.76, 0.42, 0.1, 0.94, 0.84, 0.42, 0.06, 0.97, 0.99, 0.42, 0.015];
const fire = (x, v, n, ax, h) => { drake(x, v, n, ax, h); if (v > 0.2) { const f = wave(ax, v, n, FLAME, 0.06); if (f < 9) { add(f, GEM); if (f < 0.4) { melt(tube(ax, v, n, CURL), 0.06, GEM); melt(tube(ax, v, n, LICK), 0.06, GEM); } } } clasp(ax, GEM); };

// Snowdrake: a white mane of thick tufts with ice blue tips, two great ice crystals instead of ears, and eyes that glow.
const ICE = [0.26, 0.7, 0.48, 0.36, 0.88, 0.44, 0.97, 0.8, 0.93, 1.19, 0.54, 1.04];
const TUFTS = [[0.6, 0.14, 0.42, 1.04, 0.16, 0.38, 0.17, 0.03], [0.62, 0.02, 0.4, 1.0, -0.08, 0.36, 0.13, 0.03], [0.6, 0.3, 0.44, 1.0, 0.44, 0.4, 0.18, 0.03], [0.42, 0.34, 0.54, 0.62, 0.6, 0.7, 0.19, 0.035], [0.2, 0.4, 0.6, 0.3, 0.7, 0.8, 0.19, 0.035], [0.22, 0.66, 0.46, 0.28, 0.98, 0.6, 0.2, 0.035], [0.44, 0.6, 0.4, 0.56, 0.86, 0.54, 0.18, 0.035]];
const TUFT = [[0, 0.3, 0.66, 0, 0.08, 0.84, 0.13, 0.03], [0, 0.36, 0.62, 0, 0.6, 0.86, 0.18, 0.035], [0, 0.62, 0.5, 0, 0.9, 0.74, 0.2, 0.035], [0, 0.84, 0.32, 0, 1.12, 0.46, 0.2, 0.035]];
const snow = (x, v, n, ax, h) => {
  if (n > 0.2 && v < -0.4) chin(x, v, n, TONGUE);
  if (v < -0.2 || h > 0.95) return;
  dye(0.14 - v, HAIR);
  if (!near(h - 0.6, 0.06)) return;
  for (const t of TUFTS) spike(ax, v, n, t, HAIR, HORN, 0.06, 0.62);
  for (const t of TUFT) spike(x, v, n, t, HAIR, HORN, 0.05, 0.62);
  melt(limb(ax, v, n, 0.12, 0.16, 0.72, 0.6, 0.3, 0.5, 0.09, 0.12), 0.06, HAIR);
  add(shard(poly(ax, v, ICE), n, 0.4, 0.8), GEM);
};

// --- Beasts ---------------------------------------------------------------------------------------------------------------

// Minotaur: black bull's horns, a gold ring round the right one, pink cow's ears, and yellow eyes under a forehead full of
// folds with orange stripes.
const BULL = supple([0.5, 0.6, 0.36, 0.2, 0.74, 0.74, 0.4, 0.19, 0.88, 0.92, 0.42, 0.15, 0.84, 1.1, 0.42, 0.08, 0.76, 1.21, 0.4, 0.02]);
const minotaur = (x, v, n, ax, h) => {
  if (n > 0.1 && v < 0) {
    const l = v - lip(ax);
    dye(l, EXTRA);
    dye(abs(sin(ax * 13 + v * 9)) - 0.42, FUR, EXTRA);
    dye(max(l, ax - 0.4 + 0.25 * (v + 1)), HAIR, EXTRA); dye(max(l, ax - 0.4 + 0.25 * (v + 1)), HAIR);
    chin(x, v, n, MUZZLE);
  }
  if (v < -0.15 || h > 0.95) return;
  if (h < 0.3) {
    melt(limb(ax, v, n, 0.13, 0.2, 0.72, 0.62, 0.38, 0.48, 0.1, 0.13), 0.05, FUR);
    if (v > 0.35) for (let i = 0; i < 4; i++) { const w = v - 0.48 - 0.125 * i + 0.05 * cos(ax * 8); carve(max(hypot(w, h - 0.02) - 0.028, ax - 0.56 + 0.05 * i), 0.05); }
    if (v > 0.4 && h < 0.1) for (let i = 0; i < 3; i++) dye(max(abs(v - 0.545 - 0.125 * i + 0.05 * cos(ax * 8)) - 0.034, abs(ax - 0.29 + 0.05 * i) - 0.17), MARK);
  }
  // The ears, a hollow leaf on each side.
  const e = limb(ax, v, n, 0.76, 0.3, 0.34, 1.12, 0.46, 0.3, 0.15, 0.04);
  add(smax(e, abs(n - 0.32) - 0.1, 0.05), TONGUE);
  carve(egg((ax - 0.92) * 0.91 + (v - 0.37) * 0.41, (v - 0.37) * 0.91 - (ax - 0.92) * 0.41, n - 0.44, 0.15, 0.065, 0.09), 0.03, NOSE);
  const b = wave(ax, v, n, BULL, 0);
  add(b, HORN);
  if (x > 0 && b < 0.3) { const t = (x - 0.8) * 0.5 + (v - 0.8) * 0.86; add(smax(b - 0.045, abs(t) - 0.055, 0.03), GEM); }
};

// Griffin: a great black beak with a ridge and a hooked tip in a golden bracket, yellow eyes under thick white brows, rows of
// brown feathers round the head, and two golden horns whose feet run out into flames towards the middle.
const BEAK = [-0.2, 0.36, 0.09, 0.36, 0.17, 0.26, 0.27, 0.06, 0.35, -0.12, 0.39, -0.25, 0.29, -0.3, 0.17, -0.33, 0.09, -0.46, 0, -0.62, -0.09, -0.46, -0.2, -0.3];
const RIM = supple([0, 0.41, 0.8, 0.04, 0.13, 0.38, 0.8, 0.042, 0.23, 0.26, 0.76, 0.045, 0.33, 0.05, 0.71, 0.045, 0.41, -0.14, 0.7, 0.045, 0.43, -0.31, 0.71, 0.03], 2);
const CROOK = supple([0.7, 0.52, 0.4, 0.2, 0.78, 0.72, 0.4, 0.165, 0.79, 0.91, 0.42, 0.115, 0.75, 1.07, 0.44, 0.065, 0.77, 1.21, 0.46, 0.015], 7);
const FLAMES = [[0.07, 0.45, 0.3, 0.5, 0.55, 0.53, 0.72, 0.46, 0.88, 0.58, 0.76, 0.76, 0.6, 0.72, 0.38, 0.76, 0.47, 0.67, 0.26, 0.6], [0.06, 0.6, 0.18, 0.67, 0.3, 0.79, 0.52, 0.85, 0.36, 0.89, 0.34, 0.99, 0.22, 0.91, 0.07, 0.97]];
/** A row of pointed feathers round the head, their feet R from the middle and their tips outward. */
const quills = (r, t, h, R, shift, up) => { const b = t - (clamp(round(t / 0.26 - shift), -1, 5) + shift) * 0.26; return blade(r * cos(b) - R, r * sin(b), (h - up) * 1.4, 0.34, 0.082, -0.03, 0.05, 0.4) * 0.8; };
const griffin = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.2, EXTRA);
  const r = hypot(ax, v - 0.02);
  if (n > 0 && v < 0.1) {
    dye(v - lip(ax), EXTRA); dye(max(v + 0.02, r - 0.75), MUZZLE);
    dye(max(v + 0.45, ax - 0.2), EXTRA, MUZZLE); dye(disc(x, v + 0.76, 0.08, 0.13), GEAR, EXTRA);
  }
  dye(max(0.66 - r, 0.12 - ax, -0.1 - v), HAIR);
  if (v < -0.65) return;
  if (v > -0.25 && near(h - 0.3)) { const t = atan2(v - 0.02, ax), k = clamp(2.2 - 2 * t), q = r - 0.1 * k; add(min(quills(q, t, h, 0.72, 0, 0.07 * k - 0.03), quills(q, t, h, 0.65, 0.5, 0.13 * k - 0.02), quills(q, t, h, 0.58, 0, 0.18 * k - 0.02)), HAIR); }
  if (near(h - 0.3, 0.04)) {
    melt(limb(ax, v, n, 0.27, 0.22, 0.73, 0.6, 0.35, 0.57, 0.1, 0.14), 0.04, FUR);
    melt(limb(ax, v, n, 0.6, 0.35, 0.57, 0.79, 0.0, 0.42, 0.14, 0.07), 0.04, FUR);
  }
  // The beak is cut like a stone: two facets on either side of the ridge, which bends down to the tip.
  if (v < 0.7 && ax < 0.8) {
    const top = n - (v > -0.2 ? 1.16 - 0.75 * (v + 0.2) : 1.16 - 1.4 * (v + 0.2) ** 2);
    add(smax(poly(ax, v, BEAK), max((top + 0.4 * ax) / 1.32, (top + 1.75 * ax - 0.08 - 0.42 * (0.36 - v)) / 2.2, (0.3 - n - v) * 0.7), 0.03), NOSE);
  }
  add(wave(ax, v, n, RIM, 0), GEAR);
  if (v < 0.2 || h > 0.95) return;
  if (near(h - 0.23)) { add(plate(poly(ax, v, FLAMES[0]), h, 0, 0.2), GEAR); add(plate(poly(ax, v, FLAMES[1]), max(h, 0.05 - n), 0, 0.17), GEAR); }
  add(wave(ax, v, n, CROOK, 0), GEAR);
};

// Taxirius: the back of a yellow cab pulled over the eyes: TAXI on the roof, I (heart) NY in the rear window, red lights, a
// mirror at each side, and a chequered band across the cheeks.
const CAB = [-0.5, 0.0, 0.16, 0.0, 0.26, -0.08, 0.74, -0.08, 0.82, 0.02, 0.82, 0.38, 0.72, 0.5, 0.6, 0.84, 0.42, 0.97, 0, 1.0, -0.5, 1.0], PANE = [-0.5, 0.45, 0.66, 0.45, 0.52, 0.78, 0.38, 0.88, 0, 0.91, -0.5, 0.91];
const stroke = (x, v, p, r) => { let d = 9; for (let i = 0; i < p.length; i += 4) d = min(d, line(x, v, p[i], p[i + 1], p[i + 2], p[i + 3], r)); return d; };
const INY = [-0.46, 0.56, -0.46, 0.8, -0.5, 0.56, -0.42, 0.56, -0.5, 0.8, -0.42, 0.8, 0.09, 0.56, 0.09, 0.8, 0.09, 0.8, 0.24, 0.56, 0.24, 0.56, 0.24, 0.8, 0.42, 0.56, 0.42, 0.69, 0.42, 0.69, 0.34, 0.8, 0.42, 0.69, 0.5, 0.8];
const TAXI = [-0.25, 1.15, -0.15, 1.15, -0.2, 1.15, -0.2, 1.03, -0.11, 1.03, -0.06, 1.15, -0.06, 1.15, -0.01, 1.03, 0.04, 1.03, 0.13, 1.15, 0.04, 1.15, 0.13, 1.03, 0.21, 1.03, 0.21, 1.15];
const taxi = (x, v, n, ax, h) => {
  if (n > 0 && v < 0 && v > -0.3) { const c = max(abs(v + 0.13) - 0.115, 0.3 - ax); dye(c, TOOTH); if ((round(ax / 0.13) + (v > -0.13 ? 1 : 0)) % 2) dye(c, MARK, TOOTH); }
  if (v < -0.4) return;
  if (ax > 0.5) { dye(0.92 - v, TONGUE, BODY); dye(0.86 - v, MARK, BODY); }
  if (ax > 0.7) add(box(ax - 0.98, v - 0.48, n - 0.3, 0.12, 0.09, 0.1, 0.05), PAD);
  if (h > 0.6) return;
  const g = (n - 0.82 + 0.3 * x * x + 0.3 * (v - 0.2) ** 2) * 0.82;
  add(smax(poly(ax, v, CAB), max(g, -0.35 - n), 0.12), GEAR);
  const w = poly(ax, v, PANE);
  carve(max(w, -0.05 - g), 0.02);
  if (g > -0.09) { paint(w, VISOR); if (w < 0) { paint(stroke(x, v, INY, 0.028), MARK); const a = abs(x + 0.17); paint(max(min(disc(a - 0.065, v - 0.73, 0.075), poly(a, v, [0, 0.76, 0.135, 0.71, 0, 0.55]))), TONGUE); } }
  add(limb(ax, v, g, 0, 0.41, 0, 0.66, 0.41, 0, 0.038), TRIM);
  add(smax(rect(ax - 0.5, v - 0.17, 0.19, 0.095, 0.03), abs(g) - 0.05, 0.03), GEM);
  add(box(x, v - 1.09, n - 0.32, 0.33, 0.12, 0.16, 0.04), GEAR);
  if (n > 0.4) paint(stroke(x, v, TAXI, 0.02), MARK);
};

// Lion Dance: great eyes, ring in ring, in wreaths of white wool, woolly ears, a golden knot and a red horn on the
// forehead, and a red mouth wide open under a white and golden lip.
const GOLDLIP = supple([0, -0.27, 0.86, 0.05, 0.17, -0.31, 0.84, 0.05, 0.27, -0.48, 0.74, 0.05, 0.4, -0.5, 0.68, 0.05, 0.58, -0.36, 0.55, 0.04, 0.78, -0.12, 0.3, 0.03], 2);
const LOOP = supple([0.4, 0.62, 0.42, 0.1, 0.54, 0.9, 0.32, 0.1, 0.74, 1.1, 0.26, 0.1, 0.94, 0.98, 0.18, 0.1, 0.96, 0.7, 0.14, 0.1, 0.8, 0.46, 0.2, 0.1], 2);
const lion = (x, v, n, ax, h) => {
  const wool = 0.02 * sin(x * 30) * sin(v * 30 + 2 * sin(x * 9)) * sin(n * 24);
  if (n > 0 && v < 0) {
    dye(min(line(ax, v, 0.36, -0.68, 0.62, -0.5, 0.03), line(ax, v, 0.4, -0.84, 0.72, -0.62, 0.035)), MARK);
    if (v < -0.3) { dye(disc(x, v + 0.44, 0.27, 0.22), GEM); add(egg(x, v + 0.52, n - 0.6, 0.18, 0.13, 0.19), TONGUE); add(min(egg(x, v + 0.72, n - 0.58, 0.28, 0.09, 0.17), egg(every(x, 3, 0.17), v + 0.8, n - 0.58, 0.07, 0.11, 0.1)) - wool, MUZZLE); }
  }
  if (v < 0.3) { melt(limb(ax, v, n, 0.03, -0.1, 0.78, 0.36, -0.32, 0.6, 0.16, 0.13) - wool, 0.03, MUZZLE); add(wave(ax, v, n, GOLDLIP, 0), TRIM); add(box(x, v - 0.03, n - 0.86, 0.14, 0.085, 0.09, 0.05), TRIM); }
  if (v < -0.2) return;
  const p = ax - 0.45, q = v - 0.3, r = hypot(p, q);
  add(hypot(r - 0.335, (n - 0.6) * 0.8) - 0.09 - wool, HAIR);
  add(egg(p, q, n - 0.56, 0.3, 0.3, 0.2), EYE);
  if (r < 0.28 && n > 0.5) { paint(r - 0.205, LID); paint(r - 0.155, GEM); paint(r - 0.11, TRIM); paint(min(rect(p, q, 0.06, 0.024), rect(p, q, 0.024, 0.06)), IRIS); paint(disc(p + 0.035, q - 0.035, 0.022), HAIR); }
  add(egg(ax - 0.11, v - 0.33, n - 0.74, 0.1, 0.12, 0.09) - wool, HAIR);
  if (n > 0.76) paint(disc(ax - 0.11, v - 0.33, 0.045, 0.065), TONGUE);
  if (v > 0.4) {
    add(smax(min(line(x, v, -0.2, 0.68, 0.2, 0.68, 0.095), line(x, v, 0, 0.54, 0, 0.82, 0.095)), max(h - 0.14, 0.1 - n), 0.05), TRIM);
    // The ears are arches of wool; the horn stands behind the knot.
    add(wave(ax, v, n, LOOP, 0.05) - wool, HAIR);
    add(smax(line(ax, v, 0.7, 0.7, 0.75, 0.94, 0.2), abs(n - 0.18) - 0.05, 0.03), BODY);
    add(egg(x, v - 0.92, n - 0.34, 0.24, 0.12, 0.2) - wool, HAIR);
    spike(x, v, n, [0, 0.92, 0.4, 0, 1.14, 0.5, 0.13, 0.07], MARK, TONGUE, 0.01, 0.6);
  }
};

// --- Hats -----------------------------------------------------------------------------------------------------------------

// Keebcracker: the nutcracker's black shako with a golden band and plume, cords and tassels, its peak down over the eyes; a
// black mustache with curled ends.
const TACHE = supple([0, -0.36, 0.84, 0.05, 0.13, -0.34, 0.87, 0.085, 0.3, -0.44, 0.79, 0.08, 0.48, -0.5, 0.68, 0.055, 0.63, -0.42, 0.58, 0.045, 0.61, -0.28, 0.6, 0.038, 0.5, -0.3, 0.66, 0.035], 2);
const cracker = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.13, TONGUE);
  if (n > 0.1 && v < 0.1) {
    dye(v - lip(ax) + 0.03, EXTRA); dye(disc(ax - 0.62, v + 0.18, 0.1, 0.08), TONGUE);
    chin(x, v, n, MUZZLE);
    add(wave(ax, v, n, TACHE, 0), HAIR);
    if (dist() < 0.2 && v < -0.7) { melt(egg(x, v + 0.84, n - 0.56, 0.2, 0.065, 0.12), 0.02, GEAR); paint(max(disc(ax - 0.11, v + 0.84, 0.032), 0.6 - n), HAIR); }
  }
  if (v < -0.2) return;
  const R = 0.78 + 0.08 * v, c = hypot(x, (n + 0.02) * 1.08), bow = v + 0.1 * (n - 0.6), d = c - R;
  if (d > 0.5) return;
  add(smax(d, max(0.1 - bow, bow - 1.08), 0.04) * 0.95, HORN);
  dye(v - 0.27, TONGUE, HORN); dye(0.1 - v, TONGUE);
  add(smax(d - 0.045, max(0.88 - bow, bow - 1.12), 0.03) * 0.95, d < -0.08 ? HORN : GEAR);
  // The peak stands out in front and hangs down a little.
  const s = v - 0.12 + 0.36 * (n - 0.6) + 0.1 * x * x;
  add(smax(hypot(x * 0.98, n - 0.06) - 0.96, max(abs(s) - 0.045, 0.1 - n), 0.04) * 0.85, HORN);
  if (n < 0) return;
  // Plume, cord, beads and tassels.
  if (!near(d - 0.15)) return;
  let f = 9;
  for (let i = 0; i < 4; i++) { const a = i * 0.24, L = [0.82, 0.72, 0.58, 0.42][i]; f = min(f, limb(ax, v, d, 0.02, 0.44, 0.03, sin(a) * L, 0.4 + cos(a) * L, 0.07, 0.03, 0.075)); }
  add(f, GEAR);
  add(egg(x, v - 0.42, d - 0.05, 0.1, 0.1, 0.08), GEAR);
  add(hypot(v - 0.27 - 0.75 * ax * ax * ax - 0.12 * ax * ax, d - 0.02) * 0.7 - 0.028, GEAR);
  if (ax > 0.5) { add(ball(ax - 0.72, every(v - 0.6, 4, 0.115), d - 0.05, 0.062), GEAR); add(limb(ax, v, d, 0.73, 0.4, 0.05, 0.75, 0.2, 0.07, 0.03, 0.075), GEAR); }
};

// Christmas Spirit: the head is stuck in a Christmas tree, three tiers of thick green locks down to the red nose, with
// red and yellow balls, a golden star on top, and a reindeer's antlers.
const TIERS = [[0.3, [1.24, 1.24, 1.16, 1.12, 1.1, 1.16, 1.34], 0.05, 0.14], [0.33, [0.86, 0.88, 0.84, 0.82, 0.86, 0.92], 0.17, 0.13], [0.42, [0.52, 0.52, 0.5, 0.52, 0.56], 0.28, 0.11]];
const BALLS = [[-0.5, 0.12, 0.76, 0], [0.36, 0.2, 0.92, 1], [0.66, 0.3, 0.72, 0], [0.16, 0.5, 0.98, 0], [-0.2, 0.42, 0.98, 1], [-0.14, 0.8, 0.84, 0], [0.24, 0.8, 0.8, 1], [-0.46, 0.8, 0.6, 1], [0.5, 0.7, 0.66, 0]];
const ANTLER = [0.42, 0.4, 0.7, 0.1, 0.66, 0.5, 0.76, 0.105, 0.86, 0.82, 0.7, 0.075], TINE = [0.62, 0.5, 0.76, 0.085, 0.56, 0.76, 0.82, 0.06];
const STAR = Array.from({ length: 20 }, (_, i) => { const a = (i >> 1) * PI / 5, r = (i >> 1) % 2 ? 0.095 : 0.21; return i % 2 ? cos(a) * r : sin(a) * r; });
const tree = (x, v, n, ax, h) => {
  if (dist() < 0.05 && material() === COLLAR && sin(atan2(v + 0.2, x) * 14) > 0) paint(-1, TONGUE);
  if (n > 0.1 && v < 0) { dye(0.5 - ax - 0.35 * v, EXTRA); chin(x, v, n, MUZZLE); }
  if (material() === SUIT) dye(abs(v + 0.72 + 0.05 * Math.asin(sin(ax * 22))) - 0.03, MARK, SUIT);
  if (ax > 0.5) dye(0.98 - v, MARK, BODY);
  if (ax > 0.7 && v < 0) add(egg(ax - 0.84, v + 0.26, n - 0.38, 0.07, 0.12, 0.07), TONGUE);
  if (v < -0.35 || h > 0.75) return;
  const g = n - 0.7 + 0.36 * x * x + 0.42 * (v - 0.1) ** 2 * (v > 0.1 ? 1 : 0.3);
  melt(smax(h - 0.1, 0.16 - v, 0.1), 0.02, GEAR);
  const r = hypot(x, v - 1.02);
  for (const [step, lens, up, w0] of TIERS) {
    if (near(max((abs(g - up) - 0.24) * 0.72, (r - max(lens[0], lens[lens.length - 1]) - 0.05) * 0.8))) add(fan(x, v, 0, 1.02, -PI / 2 - (lens.length - 1) / 2 * step, step, lens, 0, (a, c, L) => {
      const w = c + 0.05 * sin(a * 7), z = (g - up) * 0.85;
      return blade(a, w, z, L, w0, -0.06, 0.06) + 0.01 * sin(w * 45);
    }) * 0.85, GEAR);
  }
  dye(max(0.94 - v, -n), MARK, GEAR);
  if (near((g - 0.5) * 0.72)) for (const [a, b, c, y] of BALLS) add(ball(x - a, v - b, n - c, 0.095), y ? HORN : TONGUE);
  if (near(hypot(ax - 0.64, v - 0.62, n - 0.74) - 0.42, 0.03)) { add(tube(ax, v, n, ANTLER), HAIR); melt(tube(ax, v, n, TINE), 0.03, HAIR); }
  if (near(hypot(x, v - 1.04) - 0.22)) add(shard(poly(x, v - 1.04, STAR), n, 0.62, 0.9), TRIM);
};

// Hyper Warp: a violet mask with two great portholes, riveted steel rings round deep tunnels with a glowing blue eye at
// the end, and a wedge of red glass between the ears. The nose is clear.
const warp = (x, v, n, ax, h) => {
  cup(ax, v, n, 0.2, GEM);
  if (ax > 0.5 && v > 0.5) { dye(max(poly(ax, v, [0.97, 1.0, 0.45, 0.8, 0.6, 0.5, 0.92, 0.4]), -n - 0.2), HORN, BODY); dye(1.0 - v, GEM, BODY); }
  if (n > 0.1 && v < 0) { dye(v - lip(ax) - 0.02, EXTRA); dye(max(ax - 0.2 - 0.4 * (v + 0.6), v + 0.6, -0.82 - v), HAIR, EXTRA); dye(max(ax - 0.4, v + 0.84), GEM, EXTRA); dye(-1, MUZZLE); chin(x, v, n, HAIR); }
  if (v < -0.35 || h > 0.6) return;
  const p = ax - 0.43, q = v - 0.27, r = hypot(p, q);
  add(smax(smax(h - 0.115, -0.02 - v - 0.16 * ax, 0.05), -0.4 - n, 0.05), GEAR);
  melt(smax(r - 0.41, abs(n - 0.55) - 0.16, 0.06), 0.06, GEAR);
  add(smax(r - 0.395, abs(n - 0.75) - 0.08, 0.03), TRIM);
  carve(max(r - 0.25 + 0.14 * (0.83 - n), 0.48 - n), 0.02, HORN);   // it narrows, or rays run along its wall for ever
  add(ball(p, q, n - 0.44, 0.19), EYE);
  if (n > 0.5 && r < 0.19) paint(max(abs(hypot(p + 0.01, q) - 0.115) - 0.025, -q, -p - 0.05), TOOTH);
  if (r > 0.2 && r < 0.45) { const a = PI / 5, t = atan2(q, p), u = t - a * round(t / a); add(ball(r * cos(u) - 0.322, r * sin(u), n - 0.825, 0.04), PAD); }
  if (v > 0.4) { add(plate(poly(ax, v, [-0.12, 0.66, 0, 0.52, 0.12, 0.66, 0.34, 0.82, 0.36, 1.0, 0, 1.04, -0.36, 1.0]), h, -0.05, 0.13), VISOR); add(plate(disc(ax - 0.74, v - 0.66, 0.12, 0.09), h, 0, 0.13), GEM); }
};

export const COSTUMES = {
  fallenangel: costume(['Fallen Angel', 'Archangel'], dog(angel, { eyes: false, wrinkles: false })),
  thundrake: costume('Thundrake', dog(thunder, { wrinkles: false, eyes: { r: 0.17, up: 0.03, at: 0.38, open: 0.15, slant: 0.4, pupil: 0.08 } })),
  snowdrake: costume('Snowdrake', dog(snow, { wrinkles: false, ears: false, eyes: { r: 0.16, up: 0.02, at: 0.38, open: 0.1, slant: 0.5, pupil: 0.09 } })),
  firedrake: costume('Firedrake', dog(fire, { wrinkles: false, eyes: { r: 0.17, up: 0.03, at: 0.38, open: 0.15, slant: 0.4, pupil: 0.08 } })),
  minotaur: costume('Minotaur', dog(minotaur, { wrinkles: false, eyes: { r: 0.2, up: 0.06, at: 0.4, open: 0.15, slant: 0.35, pupil: 0.1 } })),
  griffin: costume('Griffin', dog(griffin, { wrinkles: false, nose: false, eyes: { r: 0.21, up: 0, at: 0.56, deep: 0.48, open: 0.4, slant: 0.35, pupil: 0.105, look: [-0.02, 0.06], lid: 0.04 } })),
  taxirius: costume('Taxirius', dog(taxi, { wrinkles: false, eyes: false })),
  liondance: costume('Lion Dance', dog(lion, { wrinkles: false, eyes: false, muzzle: false, nose: false, smile: false })),
  keebcracker: costume('Keebcracker', dog(cracker, { wrinkles: false, eyes: false })),
  christmasspirit: costume('Christmas Spirit', dog(tree, { wrinkles: false, eyes: false })),
  hyperwarp: costume('Hyper Warp', dog(warp, { wrinkles: false, eyes: false })),
};
