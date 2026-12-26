// Costumes of Artkey's Sirius, group b: see sirius.js for the dog under them.

import { costume, dog, plate, eyes, BODY, VISOR, FUR, MUZZLE, NOSE, PAD, PAW, COLLAR, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA } from './sirius.js';
import { add, melt, carve, paint, dist, material, smax, smin, smooth, egg, ball, limb, line, disc, rect, poly, tube } from '../../render/sdf.js';
import { supple, wave } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt, sign } = Math;

/** Recolors only what is of the part `from`. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };
/** A layer over the whole head above the line v0, t thick. */
const shell = (v, h, v0, t, k = 0.04) => smax(v0 - v, h - t, k);
/** At least so far from whatever lies within a by b round the middle: a cheap test before the costly shape. */
const off = (x, v, a, b) => max(abs(x) - a, abs(v) - b);
/** How high the forehead stands at (a, b). */
const top = (a, b) => 0.02 + 0.68 * sqrt(max(0.02, 1 - (a / 0.84) ** 2 - ((b - 0.14) / 0.76) ** 2));
/** A smooth tube laid on the forehead through [across, up, height over it, radius, ...]. */
const laid = (p, s = 3) => supple(p.map((a, i) => (i % 4 === 2 ? top(p[i - 2], p[i - 1]) + a : a)), s);
/** Colors the hollow of the ears, or of the one on the side `one`. */
const EAR_IN = [0.93, 1.02, 0.46, 0.8, 0.5, 0.5, 0.93, 0.5];
const ears = (x, v, n, m, one = 0) => { if (v > 0.45 && n > -0.12 && x * one >= 0) tint(poly(abs(x), v, EAR_IN), BODY, m); };

// Sinjutsu: a mop of white hair swept over to the left, a dark cloth tied over both eyes, and on the cloth at the right a
// red plate with two white dials. The beard is red round the mouth and white below.
const SIN_HAIR = [
  [0.5, 0.86, -0.04, 0.12, 0.0, 0.94, 0.02, 0.15, -0.5, 0.86, 0.06, 0.12, -0.94, 0.8, 0.14, 0.015],
  [0.55, 0.72, 0, 0.14, 0.05, 0.76, 0.1, 0.16, -0.48, 0.62, 0.12, 0.13, -0.96, 0.46, 0.14, 0.015],
  [0.6, 0.56, 0, 0.14, 0.2, 0.58, 0.12, 0.15, -0.26, 0.46, 0.13, 0.12, -0.66, 0.2, 0.12, 0.015],
  [0.2, 0.8, 0.04, 0.12, 0.58, 0.64, 0.08, 0.15, 0.78, 0.36, 0.12, 0.11, 0.82, 0.0, 0.14, 0.015],
  [0.2, 0.56, 0.06, 0.12, 0.42, 0.5, 0.12, 0.13, 0.56, 0.36, 0.12, 0.08, 0.62, 0.2, 0.12, 0.015],
  [0.5, 0.46, 0.04, 0.1, 0.22, 0.44, 0.11, 0.11, -0.02, 0.32, 0.11, 0.07, -0.18, 0.18, 0.11, 0.015],
  [0.2, 0.86, 0, 0.1, 0.1, 1.0, 0.04, 0.09, -0.04, 1.18, 0.06, 0.012],
].map((p) => laid(p, 2));
const sinjutsu = (x, v, n, ax, h) => {
  ears(x, v, n, GEAR, 1);
  if (v < -0.1) {
    const r = hypot(x, (v + 0.4) * 1.15); tint(r - 0.46 - 0.02 * sin(atan2(v + 0.4, x) * 26), FUR, MARK);
    if (abs(x - 0.58) < 0.2) tint(abs(((v * 8 - x * 4) % 1 + 1) % 1 - 0.5) - 0.17, FUR, GEAR);
    tint(v + 0.42 - 0.3 * ax, FUR, EXTRA);
  }
  if (h > 0.55 || v < -0.3) return;
  add(shell(v, h, -0.1, 0.085), GEAR);
  for (const [a, b, c] of [[-0.01, 0.06, 2.6], [0.17, 0.05, 3.4]]) carve(max(abs(v - a - b * sin(x * c + a * 9)) - 0.016, 0.05 - h), 0.08);
  add(shell(v, h, 0.38 + 0.1 * x + 0.05 * sin(x * 9), 0.1), HAIR);
  if (v > -0.2) for (const l of SIN_HAIR) melt(wave(x, v, n, l, 0.05), 0.035, HAIR);
  const a = x - 0.5, b = v - 0.1, p = a * 0.98 - b * 0.2, q = b * 0.98 + a * 0.2, dial = hypot(p, abs(q) - 0.14);
  add(plate(rect(p, q, 0.165, 0.3, 0.03), h, -0.05, 0.23), TRIM);
  add(plate(dial - 0.1, h, 0, 0.28), TOOTH);
  carve(max(abs(p * 0.8 + (abs(q) - 0.14) * 0.6) - 0.016, dial - 0.07, 0.24 - h), 0.01);
};

// Torainu: a tiger's face as a mask over the dog's own: fat white brows that run down to the nose over narrow blue eyes with
// slits, black stripes that meet in the middle, and more of them on the cheeks.
const TIGER = [[0, 0.44, 0.06, 0.2, 0.48, 0.055, 0.5, 0.6, 0.008], [0, 0.62, 0.055, 0.18, 0.64, 0.055, 0.42, 0.74, 0.008], [0, 0.79, 0.05, 0.14, 0.79, 0.04, 0.32, 0.86, 0.008], [0.14, 0.02, 0.03, 0.3, -0.04, 0.03, 0.7, -0.02, 0.03],
  [0.86, 0.62, 0.04, 0.72, 0.62, 0.035, 0.52, 0.68, 0.008], [0.86, 0.46, 0.04, 0.84, 0.2, 0.03, 0.8, -0.06, 0.012], [0.7, 0.84, 0.04, 0.5, 0.86, 0.008],
  [0.9, -0.16, 0.045, 0.7, -0.2, 0.035, 0.5, -0.16, 0.008], [0.9, -0.36, 0.05, 0.72, -0.4, 0.04, 0.5, -0.32, 0.008], [0.86, -0.58, 0.05, 0.7, -0.58, 0.04, 0.5, -0.48, 0.008], [0.7, -0.8, 0.04, 0.56, -0.74, 0.035, 0.44, -0.62, 0.008]];
const TIGER_BROW = [0.2, 0.16, 0.2, 0.3, 0.34, 0.42, 0.6, 0.52, 0.74, 0.46, 0.76, 0.32, 0.56, 0.3, 0.36, 0.2];
const stripes = (ax, v, list) => { let d = 9; for (const s of list) for (let i = 0; i < s.length - 3; i += 3) d = min(d, limb(ax, v, 0, s[i], s[i + 1], 0, s[i + 3], s[i + 4], 0, s[i + 2], s[i + 5])); return d; };
const torainu = (x, v, n, ax, h) => {
  tint(1.82 - ax - v, BODY, TRIM);
  if (h > 0.55) return;
  tint(max(disc(x, v + 0.78, 0.52, 0.34), v + 0.2), FUR, TRIM);
  add(shell(v, h, -0.07, 0.07), GEAR);
  melt(limb(ax, v, h, 0.09, 0.06, 0.05, 0.1, 0.38, 0.04, 0.09, 0.08), 0.06, GEAR);
  carve(max(ax - 0.012, 0.02 - h, 0.1 - v, v - 0.62), 0.06);
  eyes(x, v, n, { at: 0.42, up: 0.09, r: 0.19, deep: 0.55, open: 0.25, slant: 0.4, pupil: 0.16, lid: 0.045 });
  tint(disc(ax - 0.42, v - 0.08, 0.03, 0.12), IRIS, MARK);
  melt(plate(poly(ax, v, TIGER_BROW) - 0.03, h, -0.05, 0.17, 0.08), 0.02, TRIM);
  if (h < 0.2 && dist() < 0.05) { const s = stripes(ax, v, TIGER); tint(s, GEAR, MARK); tint(s, FUR, MARK); }
};

// Derpy: a melon red hood with two green tabs on top, a pink doll's face with a brown fringe, two flat grey eyes whose small
// pupils look past each other, and a red kiss on the muzzle.
const DERPY_FACE = [-0.6, -0.4, 0.54, -0.4, 0.55, 0.0, 0.46, 0.24, 0.28, 0.4, 0.1, 0.44, -0.6, 0.44];
const derpy = (x, v, n, ax, h) => {
  ears(x, v, n, EXTRA);
  tint(max(0.8 - hypot(x / 0.85, (v + 0.37) / 0.6), v + 0.25), FUR, MARK);
  // A smooth muzzle of its own, without the sulking mouth.
  if (n > 0.2 && v < 0.1 && dist() < 0.2) {
    melt(egg(ax - 0.1, v + 0.37, n - 0.6, 0.3, 0.21, 0.22), 0.08, MUZZLE);
    if (v > -0.5) melt(limb(ax, v, dist(), 0.13, -0.12, 0, 0.44, -0.26, 0, 0.05, 0.035), 0.06, FUR);
    carve(max(ax - 0.012, v + 0.32, -0.42 - v, -dist() - 0.05), 0.04);
    add(egg(x, v + 0.2 - 0.2 * ax, n - 0.8, 0.16, 0.1, 0.09), NOSE);
  }
  if (v < -0.2 && v > -0.8 && ax < 0.4) {
    const p = abs(x - 0.03), q = v + 0.5, lips = min(disc(p - 0.07, q - 0.05, 0.1, 0.065), disc(p, q + 0.05, 0.12, 0.075));
    add(smax(lips, dist() - 0.045, 0.03), TONGUE);
  }
  if (h > 0.55 || v < -0.3) return;
  add(shell(v, h, -0.1, 0.03), EXTRA);
  add(plate(max(0.32 + 0.08 * x * x - v, v - 0.7), h, -0.05, 0.075 + 0.008 * sin(x * 30 + v * 4)), HAIR);
  const w = poly(ax, v, DERPY_FACE) - 0.14, hood = smax(shell(v, h, -0.12, 0.15), -w, 0.05);
  add(hood, GEAR);
  if (w > 0) carve(max(abs(w - 0.11) - 0.012, 0.12 - h, v - 0.6), 0.04);
  add(plate(rect(ax - 0.075, v - 0.68, 0.05, 0.1, 0.02), h, 0, 0.2), TRIM);
  // The eyes: a flat grey patch, and the pupil at one end of it.
  const s = sign(x), p = ax - 0.35, q = v - 0.1, t = x < 0 ? 0.25 : -0.2, a = x - s * 0.35, e = disc(a, q - t * a, 0.22, 0.12);
  carve(max(e, 0.0 - h), 0.03, LID);
  add(egg(a + 0.12, q + t * 0.12, h - 0.02, 0.09, 0.1, 0.04), IRIS);
  add(ball(a + 0.095, q + t * 0.12 - 0.035, h - 0.05, 0.026), EYE);
};

// Super Bowl: a navy football helmet with a white stripe over the middle and white vents at the sides, a dark blue visor, and in
// front of it a big silver cage hung from a black clamp. 95 is written on the chin.
const BOWL_FACE = [-0.5, -0.4, 0.76, -0.4, 0.76, 0.08, 0.66, 0.34, 0.3, 0.4, -0.5, 0.4];
const BOWL_CAGE = [[0.12, 0.4, 0.22, 0.06, 0.4, 0.42, 0.24, 0.06, 0.72, 0.36, 0.22, 0.06, 0.88, 0.18, 0.2, 0.06, 0.78, 0.0, 0.22, 0.06, 0.4, -0.04, 0.28, 0.06, 0, -0.03, 0.3, 0.055],
  [0.86, 0.18, 0.2, 0.055, 0.4, 0.19, 0.28, 0.055, 0, 0.18, 0.3, 0.055], [0.38, 0.42, 0.24, 0.055, 0.42, 0.16, 0.29, 0.055, 0.38, -0.04, 0.28, 0.055]].map((p) => supple(p, 2));
const superbowl = (x, v, n, ax, h) => {
  ears(x, v, n, EXTRA);
  if (v < -0.4 && n > 0) {
    const a = (x + 0.15) / 1.25, b = (x - 0.13) / 1.25, q = (v + 0.71) / 1.25;
    tint(min(abs(hypot(a, q - 0.045) - 0.05) - 0.022, line(a, q, 0.05, 0.04, 0.02, -0.11, 0.022), line(b, q, -0.045, 0.095, 0.055, 0.095, 0.022), line(b, q, -0.045, 0.095, -0.045, 0.02, 0.022), max(abs(hypot(b + 0.005, q + 0.035) - 0.055) - 0.022, -0.03 - b)), FUR, GEAR);
    tint(max(abs(v + 0.89 - 0.2 * x * x) - 0.022, ax - 0.2), FUR, GEM);
  }
  tint(-0.2 - v - 0.1 * ax, FUR, NOSE);
  if (h > 0.65 || v < -0.35) return;
  add(shell(v, h, -0.1, 0.06), VISOR);
  const w = poly(ax, v, BOWL_FACE);
  add(smax(shell(v, h, -0.1, 0.14), -w, 0.04), GEAR);
  tint(max(ax - 0.1, 0.45 - v), GEAR, TRIM);
  const p = ax - 0.5, q = v - 0.56 + 0.4 * (ax - 0.5), vent = disc(p, q, 0.27, 0.12);
  tint(vent, GEAR, TRIM);
  tint(disc(abs(p) < 0.055 ? p : abs(p) - 0.11, q, 0.036, 0.065), TRIM, MARK);
  if (v < 0.7 && h > -0.05) for (const c of BOWL_CAGE) melt(tube(ax, v, h, c), 0.03, HORN);
  add(plate(rect(x, v - 0.43, 0.23, 0.1, 0.03), h, 0.05, 0.27), COLLAR);
  add(plate(rect(ax - 0.1, v - 0.42, 0.045, 0.13, 0.02), h, 0.05, 0.3), COLLAR);
};

// Psyclist: a white bicycle helmet, seven ribs that fan out over black gaps from a rim with a black slot, and mirrored blue
// glasses in one piece. Brown muzzle and goatee in rings of blue, black, yellow and green.
const PSY_RIBS = [[0, 0.7, 0, 1.0], [0.13, 0.69, 0.36, 0.94], [0.27, 0.66, 0.68, 0.8], [0.44, 0.58, 0.88, 0.56]];
const psyclist = (x, v, n, ax, h) => {
  tint(1.86 - ax - v, BODY, MUZZLE); tint(1.6 - ax - v, BODY, TOOTH);
  if (v < 0 && n > 0) {
    const r = hypot(x, (v + 0.42) * 1.15);
    for (const [q, m] of [[0.34, MUZZLE], [0.4, EXTRA], [0.44, NOSE], [0.5, HORN], [0.6, MARK]]) tint(r - q, FUR, m);
    if (v < -0.45) melt(limb(x, v, n, 0, -0.56, 0.68, 0, -0.84, 0.52, 0.085, 0.045) + 0.008 * sin(x * 90), 0.03, HAIR);
  }
  if (h > 0.6 || v < -0.3) return;
  // The glasses, cut out over the nose.
  const e = v + 0.08 - 0.14 * smooth(0.3, 0.05, ax);
  add(smax(smax(-e, h - 0.11, 0.04), v - 0.34, 0.03), VISOR);
  tint(e - 0.045, VISOR, TRIM);
  add(shell(v, h, 0.3, 0.08), TRIM);
  let d = shell(v, h, 0.32, 0.2, 0.06); d = smax(d, v - 0.58 + 0.2 * ax * ax, 0.05);
  for (const [a, b, c, e] of PSY_RIBS) d = min(d, limb(ax, v, h, a, b, 0.12, c, e, 0.08, 0.04, 0.115));
  add(d, GEAR);
  carve(max(min(rect(x, v - 0.47, 0.3, 0.055, 0.05), line(ax, v, 0.46, 0.43, 0.8, 0.36, 0.022)), 0.12 - h), 0.03, TRIM);
};

// Skull Patch: half a pumpkin and half a cracked grey skull in one mask, the seam a row of lobes. The stem curls down over the
// pumpkin; its eye is a black hole with a notch, that of the skull has a dull red spark. Purple beard.
const PATCH_SEAM = [-1.3, -0.08, -0.12, -0.08, -0.02, 0.06, 0.1, 0.1, 0.12, 0.24, 0.02, 0.3, 0.06, 0.4, 0.2, 0.46, 0.18, 0.6, 0.1, 0.66, 0.2, 0.78, 0.36, 0.86, 0.36, 1.3, -1.3, 1.3];
const PATCH_STEM = laid([0.46, 0.8, 0.12, 0.05, 0.28, 0.96, 0.14, 0.13, 0.06, 1.0, 0.2, 0.19, -0.08, 0.84, 0.25, 0.15, -0.08, 0.64, 0.23, 0.1, -0.2, 0.54, 0.22, 0.08, -0.32, 0.6, 0.22, 0.05]);
const CRACKS = [[0.26, 0.5, 0.4, 0.6, 0.36, 0.74, 0.5, 0.88], [0.6, 0.9, 0.58, 0.72, 0.72, 0.64, 0.86, 0.68], [0.58, 0.72, 0.54, 0.58, 0.64, 0.48, 0.6, 0.32], [0.64, 0.48, 0.8, 0.42, 0.9, 0.3], [0.68, 0.08, 0.8, 0.02, 0.78, -0.1], [0.28, 0.02, 0.24, -0.1]];
const zigzag = (x, v, list, r) => { let d = 9; for (const s of list) for (let i = 0; i < s.length - 2; i += 2) d = min(d, line(x, v, s[i], s[i + 1], s[i + 2], s[i + 3], r)); return d; };
const skullpatch = (x, v, n, ax, h) => {
  tint(max(poly(ax, v, EAR_IN), -x), BODY, NOSE);
  if (v < 0) { tint(max(disc(ax - 0.62, v + 0.14, 0.2, 0.14), -1), FUR, TRIM); }
  if (h > 0.65 || v < -0.3) return;
  add(shell(v, h, -0.08, 0.07), GEM);
  const c = zigzag(x, v, CRACKS, 0.014), hole = disc(x - 0.46, v - 0.14 - 0.2 * (x - 0.46), 0.25, 0.17);
  if (x > 0) carve(max(c, 0.04 - h, h - 0.12), 0.02, NOSE);
  carve(max(hole, -0.06 - h), 0.04, NOSE);
  tint(disc(x - 0.42, v - 0.13, 0.08), NOSE, IRIS);
  const seam = poly(x, v, PATCH_SEAM), a = atan2(1.15 - v, x - 0.06);
  if (seam < 0.4) {
    add(smax(smax(seam, h - 0.14 - 0.08 * abs(sin(a * 5)), 0.08), -0.08 - v, 0.04), GEAR);
    tint(abs(sin(a * 5)) - 0.13, GEAR, MARK);
    const e = smin(disc(x + 0.54, v - 0.16, 0.19, 0.17), disc(x + 0.29, v - 0.1, 0.15, 0.13), 0.08);
    carve(max(e, -0.04 - h), 0.05, NOSE);
  }
  const t = wave(x, v, n, PATCH_STEM, 0.03);
  melt(t < 0.1 ? t + 0.01 * sin(x * 42 + v * 6) : t, 0.03, HORN);
};

// Wicked Brew: dark green slime lies in lumps over the crown, with hollows between them. Light bubbles from tiny to huge are
// sunk into it, one long drop hangs at the left, a fat one in the middle and one at the right. Below it runs a plain grey
// band; the lilac fur has lime stripes, dark specks and a white fang painted on either side of the mouth.
const BREW_LUMPS = [[-0.7, 0.02, 0.14, 0.17], [-0.7, 0.32, 0.12, 0.11], [-0.62, 0.6, 0.12, 0.1], [0.3, 0.84, 0.17, 0.12], [-0.02, 0.86, 0.14, 0.11], [0.66, 0.62, 0.17, 0.12], [0.55, 0.36, 0.21, 0.14], [0.74, 0.14, 0.12, 0.15]].map(([a, b, p, q]) => [a, b, top(a, b) + 0.09, p, q]);
const BREW = [[-0.3, 0.65, 0.18, 0.2], [0.11, 0.57, 0.24, 0.21], [0.07, 0.13, 0.18, 0.18], [0.49, -0.04, 0.17, 0.165], [-0.1, 0.35, 0.09, 0.09], [0.29, 0.32, 0.07, 0.07], [0.44, 0.56, 0.055, 0.065], [-0.54, 0.46, 0.05, 0.05]].map(([a, b, p, q]) => [a, b, top(a, b) + 0.05, p, q]);
const BREW_DROP = laid([-0.37, 0.42, 0.02, 0.1, -0.4, 0.28, 0.08, 0.09, -0.41, 0.1, 0.14, 0.05, -0.41, -0.1, 0.17, 0.1, -0.41, -0.2, 0.16, 0.13], 2);
const BREW_SHEET = laid([-0.38, 0.36, 0.02, 0.09, 0, 0.36, 0, 0.08], 1), BREW_FAT = laid([0.02, 0.34, 0.02, 0.12, 0.06, 0.16, 0.04, 0.17], 1), BREW_ARM = laid([0.6, 0.16, 0.02, 0.12, 0.5, 0, 0.03, 0.14], 1);
const wickedbrew = (x, v, n, ax, h) => {
  ears(x, v, n, MARK);
  if (v < 0.1) {
    tint(poly(ax, v, [0.2, -0.56, 0.38, -0.54, 0.4, -0.64, 0.29, -0.82]), FUR, TOOTH);
    tint(min(line(x, v, -0.62, -0.1, -0.58, -0.5, 0.06), line(x, v, 0.62, -0.42, 0.44, -0.74, 0.06)), FUR, TRIM);
    tint(min(disc(ax - 0.77, v + 0.24, 0.05), disc(ax - 0.72, v + 0.42, 0.045), disc(x - 0.54, v + 0.24, 0.06, 0.045)), FUR, VISOR);
    tint(-x, PAW, TRIM);
  }
  if (v < -0.45) return;
  if (h > 0.44) return add(h - 0.36, GEAR);
  add(shell(v, h, -0.1, 0.04), EXTRA);
  const edge = -0.13 + 0.22 * smooth(-0.72, -0.46, x) + 0.15 * smooth(-0.42, -0.22, x) - 0.12 * smooth(-0.14, 0.02, x) - 0.06 * smooth(0.2, 0.7, x);
  const w = v - 0.7 * n, lump = sin(x * 7 + sin(w * 4)) * sin(w * 5.5 + sin(x * 4 + 1));
  add(smax((edge - v) * 0.8, h - 0.1 - 0.06 * lump * smooth(-0.4, 0, n), 0.09), lump < -0.3 && n > -0.1 ? VISOR : GEAR);
  for (const [a, b, c, p, q] of BREW_LUMPS) if (off(x - a, v - b, p, q) < dist() + 0.06) melt(egg(x - a, v - b, n - c, p, q, 0.13), 0.05, GEAR);
  melt(wave(x, v, n, BREW_ARM, 0.05), 0.05, GEAR);
  for (const [a, b, c, p, q] of BREW) {
    if (off(x - a, v - b, p, q) > max(dist(), 0.07) + 0.03) continue;
    // Each lies in a hollow of its own.
    const e = egg(x - a, v - b, n - c, p, q, min(p, q));
    if (b > 0.2) carve(max(e - 0.04, 0.055 - h), 0.03, VISOR);
    melt(e, 0.015, b < 0.2 ? HORN : GEM);
  }
  // The sheet from which the drops hang.
  melt(wave(x, v, n, BREW_SHEET, 0.05), 0.05, GEM);
  melt(wave(x, v, n, BREW_FAT, 0.05), 0.05, GEM);
  melt(wave(x, v, n, BREW_DROP, 0.05), 0.05, v < 0.12 ? HORN : GEM);
};

// Cryoflame: the whole head burns in blue glass: fat tongues of flame that sway up from the nose to a row of points.
const CRYO = [
  [-0.66, -0.04, 0.02, 0.14, -0.84, 0.2, 0.12, 0.16, -0.76, 0.5, 0.12, 0.17, -0.72, 0.82, 0.12, 0.04],
  [-0.36, -0.02, 0.03, 0.15, -0.62, 0.22, 0.13, 0.18, -0.52, 0.6, 0.14, 0.18, -0.34, 0.98, 0.14, 0.03],
  [-0.02, 0.02, 0.03, 0.14, -0.32, 0.26, 0.14, 0.18, -0.24, 0.66, 0.15, 0.18, 0.0, 1.08, 0.14, 0.02],
  [0.3, 0.0, 0.03, 0.14, 0.0, 0.26, 0.14, 0.17, 0.06, 0.64, 0.15, 0.18, 0.28, 1.04, 0.14, 0.02],
  [0.58, -0.02, 0.03, 0.14, 0.32, 0.24, 0.14, 0.17, 0.38, 0.58, 0.15, 0.17, 0.6, 0.94, 0.14, 0.02],
  [0.74, -0.04, 0.04, 0.12, 0.62, 0.2, 0.14, 0.15, 0.68, 0.46, 0.14, 0.15, 0.86, 0.74, 0.14, 0.02],
  [-0.3, 0.8, 0.06, 0.1, -0.2, 0.94, 0.08, 0.1, -0.22, 1.16, 0.08, 0.015],
].map((p) => laid(p));
const cryoflame = (x, v, n, ax, h) => {
  ears(x, v, n, EXTRA);
  tint(max(0.66 - hypot(x / 0.85, (v + 0.37) / 0.6), v - 0.1), FUR, MARK);
  if (h > 0.6 || v < -0.3) return;
  add(shell(v, h, -0.1, 0.08), GEAR);
  const g = 0.014 * sin((x + 0.3 * sin(v * 3.3)) * 36);
  CRYO.forEach((l, i) => { const d = wave(x, v, n, l, 0.05); melt(d < 0.1 ? d + g : d, 0.025, i % 2 ? GEM : GEAR); });
  for (const s of [-1, 1]) melt(egg(x - s * 0.76, v - 0.0, n - 0.36, 0.15, 0.13, 0.14), 0.03, HAIR);
};

// Berserk: a mask of bone, the seams of the skull cut into it, a hollow over the nose, and red rings glowing deep in two
// slanted sockets.
const BONE_EYE = [0.17, 0.12, 0.3, 0.24, 0.52, 0.38, 0.7, 0.4, 0.76, 0.26, 0.7, 0.06, 0.52, -0.03, 0.3, -0.02];
const BONE_SEAMS = [[0, 0.24, 0.02, 0.5, -0.02, 0.74, 0, 1], [0.02, 0.6, 0.24, 0.7, 0.34, 0.9], [-0.02, 0.74, -0.28, 0.66, -0.4, 0.84], [-0.28, 0.66, -0.34, 0.5]];
const BONE_NOSE = [-0.3, 0.05, 0.02, 0.05, 0.06, 0.09, 0.12, 0.04, 0.22, -0.3, -0.3, -0.3];
const berserk = (x, v, n, ax, h) => {
  ears(x, v, n, MARK);
  tint(disc(x, v + 0.42, 0.46, 0.3), FUR, MUZZLE);
  if (h > 0.55 || v < -0.3) return;
  add(shell(v, h, -0.1, 0.11, 0.06), GEAR);
  melt(limb(ax, v, h, 0.12, 0.24, 0.12, 0.62, 0.52, 0.08, 0.07, 0.08), 0.1, GEAR);
  melt(limb(ax, v, h, 0.3, -0.08, 0.13, 0.8, -0.04, 0.08, 0.05, 0.06), 0.08, GEAR);
  carve(max(poly(ax, v, BONE_EYE) - 0.02, -0.05 - h), 0.06, LID);
  add(egg(ax - 0.44, v - 0.16, h + 0.02, 0.145, 0.155, 0.07), IRIS);
  tint(disc(ax - 0.44, v - 0.16, 0.06, 0.08), IRIS, HORN); tint(disc(ax - 0.44, v - 0.16, 0.025, 0.04), HORN, IRIS);
  carve(max(poly(ax, v, BONE_NOSE), -0.02 - h, -0.12 - v), 0.03, HORN);
  carve(max(disc(ax - 0.78, v - 0.02, 0.06, 0.06), -0.03 - h), 0.02, HORN);
  carve(max(zigzag(x, v, BONE_SEAMS, 0.014), 0.05 - h), 0.05);
};

// Woofer: a black biker's helmet with a crease down the middle, studs and bolts in white, green and pink, rings in the brim,
// and two grumpy eyes under it, one grey and one green. Pink nose.
const WOOF_STUDS = [[-0.28, 0.72, TOOTH], [0.24, 0.72, TOOTH], [-0.7, 0.34, TOOTH], [-0.54, 0.58, MARK], [0.5, 0.58, NOSE]];
const woofer = (x, v, n, ax, h) => {
  ears(x, v, n, NOSE, -1); ears(x, v, n, MARK, 1);
  tint(disc(x, v + 0.545, 0.17, 0.1), MUZZLE, GEAR);
  tint(max(0.72 - hypot(x / 0.85, (v + 0.37) / 0.6), v + 0.3), FUR, GEAR);
  if (h > 0.6 || v < -0.3) return;
  eyes(x, v, n, { at: 0.38, up: 0.05, r: 0.24, deep: 0.48, open: 0.04, slant: 0.32, pupil: 0.07, look: [-0.04, -0.04], lid: 0.07 });
  if (x > 0) tint(-1, EYE, MARK);
  for (let i = 0; i < 2; i++) carve(max(hypot(v - 0.06 - 0.13 * i - 0.04 * cos(ax * 12), h) - 0.02, ax - 0.13), 0.04);
  const e = v - 0.34 + 0.5 * ax * ax;
  add(smax(-e, h - 0.13 - 0.04 * smooth(0.12, 0.0, ax) - 0.03 * smooth(0.1, 0.02, e), 0.05), GEAR);
  for (const [a, b, m] of WOOF_STUDS) add(m === TOOTH ? limb(x - a, v - b, h, 0, 0, 0.1, 0, 0.03, 0.26, 0.1, 0.03) : plate(rect(x - a, v - b, 0.07, 0.065, 0.02), h, 0, 0.22), m);
  add(hypot(hypot(x - 0.66, v - 0.36) - 0.055, h - 0.14) - 0.025, TRIM); add(ball(x - 0.66, v - 0.36, h - 0.12, 0.04), TRIM);
  for (let i = 0; i < 3; i++) { const p = x - 0.5 - 0.075 * i, q = v - 0.2 + 0.07 * i; add(hypot(hypot(q, h - 0.12) - 0.075, p - q * 0.3) - 0.022, TRIM); }
};

// Terry: a shark's head for a hood. Its snout rises to a point over the forehead, the mouth stands open round the dog's face
// with a white lip, red gums and a row of big teeth, and the lower jaw is painted into the beard. Eyes half shut.
const TERRY_MOUTH = [-0.5, -0.4, 0.68, -0.4, 0.68, -0.02, 0.58, 0.17, 0.4, 0.33, 0.2, 0.44, 0.0, 0.5, -0.5, 0.5];
const TERRY_TEETH = [[0.1, 0.48, 0.09, 0.3, 0.085], [0.29, 0.42, 0.25, 0.21, 0.09], [0.46, 0.31, 0.4, 0.12, 0.08], [0.6, 0.15, 0.54, 0.0, 0.065]];
const terry = (x, v, n, ax, h) => {
  ears(x, v, n, EXTRA);
  if (v < 0.1) {
    const r = hypot(x / 0.85, (v + 0.37) / 0.6), a = atan2(v + 0.37, ax), saw = abs(((a * 2.7) % 1 + 1) % 1 - 0.5);
    tint(max(0.84 - r, v), FUR, GEAR); tint(max(0.5 + saw * 0.36 - r, v), FUR, TOOTH);
    tint(min(disc(x + 0.36, v + 0.14, 0.15, 0.09), disc(x - 0.4, v + 0.3, 0.13, 0.11)), FUR, TONGUE);
  }
  // White discs on the ear cups, with four dark dashes.
  if (ax > 1.02 && v < 0.4) { const q = abs(v - 0.1), m = abs(n - 0.04); tint(max(hypot(q, m) - 0.25, 0.03 - line(q, m, 0.06, 0.05, 0.15, 0.1, 0)), PAD, EXTRA); }
  if (h > 0.75 || v < -0.35) return;
  eyes(x, v, n, { at: 0.35, up: 0.0, r: 0.22, deep: 0.49, open: 0.1, slant: 0.2, pupil: 0.11, look: [0.08, -0.03], lid: 0.05 });
  const w = poly(ax, v, TERRY_MOUTH);
  add(smax(shell(v, h, -0.1, 0.13), max(-w, w - 0.2), 0.04), TONGUE);
  add(smax(shell(v, h, -0.1, 0.19), abs(w - 0.17) - 0.05, 0.05), TRIM);
  // The snout, a wide cone whose point stands over the forehead.
  const a = shell(v, h, -0.1, 0.14), b = limb(x, v, n, 0, 0.62, 0.3, 0, 1.2, 0.6, 0.55, 0.05);
  add(smax(max(smin(a, b, 0.2), -0.1 - v), 0.21 - w, 0.05), GEAR);
  if (b < 0.1) carve(max(line(ax, v, 0.16, 0.8, 0.22, 0.92, 0.028), -b - 0.05), 0.02, NOSE);
  for (const [a, b, c, e, r] of TERRY_TEETH) add(limb(ax, v, h, a, b, 0.1, c, e, 0.1, r, 0.02), TOOTH);
};

// Splashing: dark blue water torn up into a whirl of ridges and holes. Long, thick turquoise drops fly out of it, the big ones
// at the left, on top, on the right and over the brow, and small ones sit in a row along its lower edge.
const DROPS = [
  // From the water [across, up, height, radius] to the tip, and whether it shines green.
  [-0.7, 0.42, 0.06, 0.14, -0.92, 0.54, 0.12, 0.17, 1], [-0.34, 0.86, 0.02, 0.09, -0.4, 1.08, 0.1, 0.12, 0], [0.27, 0.55, 0.06, 0.13, 0.28, 0.64, 0.2, 0.17, 1], [0.84, 0.46, 0.04, 0.09, 1.03, 0.58, 0.1, 0.13, 0],
  [-0.06, 0.94, 0.06, 0.09, 0.14, 1.02, 0.1, 0.13, 0], [0.14, 1.02, 0.1, 0.13, 0.32, 0.96, 0.06, 0.1, 0], [0.68, 0.76, 0.04, 0.08, 0.84, 0.8, 0.1, 0.11, 0], [-0.46, 0.66, 0.04, 0.08, -0.5, 0.74, 0.12, 0.11, 0],
  [-0.38, 0.18, 0.04, 0.06, -0.48, 0.24, 0.12, 0.1, 0], [-0.74, 0.14, 0.04, 0.08, -0.8, 0.18, 0.1, 0.1, 0], [-0.58, -0.04, 0.06, 0.12, -0.66, -0.1, 0.14, 0.165, 0], [0.53, -0.02, 0.06, 0.1, 0.54, -0.12, 0.16, 0.16, 0],
  [0.29, 0.02, 0.05, 0.05, 0.27, -0.05, 0.12, 0.085, 0], [-0.14, 0.72, 0.04, 0.05, -0.1, 0.78, 0.12, 0.08, 0], [-0.22, 0.46, 0.03, 0.05, -0.18, 0.54, 0.12, 0.08, 0],
].map(([a, b, c, r, d, e, f, t, m]) => [a, b, top(a, b) + c, d, e, top(d, e) + f, r, t, m ? MARK : GEM]);
const PEARLS = [[-0.17, 0.24, 0.07], [0.0, 0.15, 0.065], [0.16, 0.11, 0.055], [0.32, 0.13, 0.065], [0.48, 0.2, 0.07], [0.72, 0.1, 0.08], [0.8, 0.28, 0.07], [-0.36, -0.08, 0.075], [-0.04, -0.03, 0.05]].map(([a, b, r]) => [a, b, top(a, b) + 0.12, r]);
const splashing = (x, v, n, ax, h) => {
  ears(x, v, n, EXTRA);
  if (v < -0.45) return;
  if (h > 0.56) return add(h - 0.48, GEAR);
  // Sharp crests that wind round a hole, higher here and lower there.
  const a = x - 0.04, b = v - 0.42, s = sqrt(a * a + b * b), crest = 1 - abs(sin(atan2(b, a) + s * 8 + 0.6 * sin(x * 6 + 1) + 0.5 * sin(v * 7)));
  const up = smooth(0.04, 0.24, s) * (0.12 + 0.05 * sin(x * 5 + 2) * sin(v * 6));
  add(smax(-0.06 + 0.05 * sin(x * 13) * sin(x * 5) - v, h - 0.05 - up * crest, 0.04), GEAR);
  if (dist() < 0.05) { tint(crest - 0.3, GEAR, VISOR); tint(0.84 - crest - max(0, 0.2 - s), GEAR, TRIM); }
  for (const [p, q, r, d, e, f, t, u, m] of DROPS) if (off(x - (p + d) / 2, v - (q + e) / 2, abs(p - d) / 2 + u, abs(q - e) / 2 + u) < dist() + 0.03) melt(limb(x, v, n, p, q, r, d, e, f, t, u), 0.03, m);
  for (const [p, q, r, t] of PEARLS) if (off(x - p, v - q, t, t) < dist() + 0.02) melt(ball(x - p, v - q, n - r, t), 0.02, GEM);
};

export const COSTUMES = {
  sinjutsu: costume('Sinjutsu', dog(sinjutsu, { eyes: false, wrinkles: false })),
  torainu: costume('Torainu', dog(torainu, { eyes: false, wrinkles: false })),
  derpy: costume('Derpy', dog(derpy, { muzzle: false, nose: false, eyes: false, wrinkles: false })),
  superbowl: costume('Super Bowl', dog(superbowl, { eyes: false, wrinkles: false })),
  psyclist: costume('Psyclist', dog(psyclist, { eyes: false, wrinkles: false })),
  skullpatch: costume('Skull Patch', dog(skullpatch, { eyes: false, wrinkles: false })),
  wickedbrew: costume('Wicked Brew', dog(wickedbrew, { eyes: false, wrinkles: false })),
  cryoflame: costume('Cryoflame', dog(cryoflame, { eyes: false, wrinkles: false })),
  berserk: costume('Berserk', dog(berserk, { eyes: false, wrinkles: false })),
  woofer: costume('Woofer', dog(woofer, { eyes: false, wrinkles: false })),
  terry: costume('Terry', dog(terry, { eyes: false, wrinkles: false })),
  splashing: costume('Splashing', dog(splashing, { eyes: false, wrinkles: false })),
};
