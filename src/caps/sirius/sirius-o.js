// Costumes of Artkey's Sirius, group o: see sirius.js for the dog under them.

import {
  costume, dog, plate, hoop, button, BODY, FUR, MUZZLE, NOSE, PAD, SUIT, PAW, EYE, IRIS, LID, VISOR, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, material, dist, clamp, disc, poly, line, rect, egg, ball, limb, tube, smax, smin, smooth } from '../../render/sdf.js';
import { supple, wave } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt, sign, round, PI } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** The height n of the bare forehead, and of the jowls, at a place of the face. */
const on = (x, v, up = 0) => 0.02 + up + 0.68 * sqrt(max(0, 1 - (x / 0.84) ** 2 - ((v - 0.14) / 0.76) ** 2));
const jaw = (x, v, up = 0) => 0.13 + up + 0.58 * sqrt(max(0, 1 - (x / 0.85) ** 2 - ((v + 0.37) / 0.6) ** 2));
/** The box round a tube, and the tube itself only where its box is near: tighter than the ball of `wave`. */
const boxed = (t) => { const c = [0, 1, 2].map((k) => { let a = 9, b = -9; for (let i = 0; i < t.length; i += 4) { a = min(a, t[i + k] - t[i + 3]); b = max(b, t[i + k] + t[i + 3]); } return [(a + b) / 2, (b - a) / 2]; }); return Object.assign(t, { box: c.flat() }); };
const strand = (x, v, n, t, k = 0.05) => { const b = t.box; return max(abs(x - b[0]) - b[1], abs(v - b[2]) - b[3], abs(n - b[4]) - b[5]) > dist() + k ? 9 : tube(x, v, n, t); };
/** Whether a box, its middle and half its sides, is nearer than what is there so far: a cheap test before a whole group of shapes. */
const near = (x, v, n, a, b, c, l, w, t) => max(abs(x - a) - l, abs(v - b) - w, abs(n - c) - t) < dist() + 0.03;
/** A smooth lock through [x, v, radius, ...] that lies `up` above the forehead, or above the jowls. */
const lay = (up, pts, k = 2, base = on) => { const o = []; for (let i = 0; i < pts.length; i += 3) o.push(pts[i], pts[i + 1], base(pts[i], pts[i + 1], up), pts[i + 2]); return boxed(supple(o, k)); };

/** True far above the head, where only a rough hull round the costume, `out` thick, is added: that is cheap. */
const away = (h, out) => { if (h < out + 0.14) return false; add(h - out, GEAR); return true; };
/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };
/** What sits on the outer side of the ear cups: a disc, or with r0 a ring. */
const onCup = (v, n, ax, r1, r0 = 0) => { const r = hypot(v - 0.1, n - 0.04); return max(r - r1, r0 - r, 1.0 - ax); };
/** The front of the cat ears; add to it to shrink it. */
const EARS = [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3];
const inEar = (ax, v, n) => (v > 0.4 && n > -0.1 && n < 0.3 ? poly(ax, v, EARS) : 9);
/** How far out on the jowls: 1 is their edge. */
const rim = (x, v) => hypot(x / 0.85, (v + 0.37) / 0.6);

/** A cast star of k points with a ridge to every tip, r and r1 big, H high; ask it with its own middle taken off. */
const starry = (k, r, r1, H) => {
  const a = PI / k, bx = r1 * sin(a), by = r1 * cos(a), L = hypot(bx, r - by), nx = (r - by) / L, ny = bx / L, s = H / (r * ny), u = hypot(s, 1);
  return (x, v, n) => {
    const l = hypot(x, v), far = max(l - r, abs(n) - H);
    if (far > 0.12) return far;
    const t = atan2(x, v), w = abs(t - 2 * a * round(t / (2 * a)));
    return ((l * sin(w) * nx + (l * cos(w) - r) * ny) * s + abs(n)) / u - 0.008;
  };
};

/** A flake of snow, painted: six arms with a fork on each. */
const flake = (x, v, R) => {
  const l = hypot(x, v); if (l > R + 0.05) return l - R;
  const t = atan2(x, v), w = abs(t - (PI / 3) * round(t / (PI / 3))), p = l * sin(w), q = l * cos(w);
  return min(line(p, q, 0, 0, 0, R, R * 0.09), line(p, q, 0, R * 0.5, R * 0.3, R * 0.85, R * 0.08));
};

/** A roll of cream or hair: a flat ball with one groove that winds into its middle. */
const swirl = (p, q, m, R, T, turn, tight = 24, deep = 0.024) => { const r = hypot(p, q); return r > R + 0.15 ? r - R : (egg(p, q, m, R, R, T) + deep * sin(r * tight - atan2(q, p) + turn) * smooth(0, 0.08, r)) * 0.8; };

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Keebmas Guardian: white wings folded down over the eyes, a big golden star on the left one and a small star on the
// forehead, curls like whipped cream on top and a golden halo over them. Snowflakes on the ice blue block.
const KG_FEATHER = [0, 1, 2, 3, 4, 5, 6].map((i) => { const x = 0.13 + 0.12 * i, a = 0.5 + 0.045 * i; return [a, 0.58, on(a, 0.5, 0.1), x, -0.1 - 0.07 * sin(i * 0.5), (i < 1 ? 0.8 : on(x, -0.12, 0.14)) + 0.02 * (i % 2), 0.05, 0.072]; });
const KG_COVERT = [0, 1, 2, 3, 4].map((i) => { const x = 0.34 + 0.115 * i, a = 0.53 + 0.055 * i; return [a, 0.74, on(a, 0.6, 0.14), x, 0.4 - 0.04 * i, on(x, 0.36, 0.19), 0.06, 0.062]; });
const KG_CURL = [[-0.52, 0.7, 0.22, 0.5], [-0.22, 0.56, 0.21, 3.6], [0.14, 0.58, 0.23, 1.2], [0.48, 0.74, 0.19, 4.5], [-0.24, 0.82, 0.19, 2.2], [0.14, 0.83, 0.19, 5.2]].map(([a, b, R, t], i) => [a, b, on(a, b, 0.08 + 0.04 * (i % 2)), R, t]);
const KG_STAR = starry(8, 0.54, 0.27, 0.19), KG_SMALL = starry(5, 0.2, 0.085, 0.07);
const keebmasguardian = (x, v, n, ax, h) => {
  { const e = inEar(ax, v, n); paint(e, TOOTH); paint(max(e, 1.24 - ax * 0.62 - v * 0.78), TRIM); }
  if (ax > 0.98) paint(max(flake(v - 0.1, n - 0.04, 0.28), 1.0 - ax), TOOTH);
  if (v < -0.4 && ax > 0.4) { tint(min(flake(ax - 0.8, v + 0.6, 0.2), flake(ax - 0.62, v + 0.95, 0.13)), SUIT, TOOTH); }
  // The bronze bib along the lower edge of the jowls, gold at its rim.
  if (v < -0.3) { const r = rim(x, v), e = 0.74 + 0.02 * sin(atan2(v + 0.3, x) * 9); tint(e - r, FUR, GEAR); tint(max(e - r, r - e - 0.1), GEAR, TRIM); }
  if (v < -0.35 || away(h, 0.5)) return;
  if (h < 0.4 && near(ax, v, n, 0.52, 0.33, 0.56, 0.5, 0.58, 0.44)) {
    for (const f of KG_FEATHER) add(limb(ax, v, n, ...f) * 0.95, HORN);
    for (const f of KG_COVERT) add(limb(ax, v, n, ...f) * 0.95, HORN);
    melt(egg(ax - 0.64, v - 0.74, n - 0.4, 0.17, 0.12, 0.16), 0.03, HORN);
  }
  if (v > 0.3) {
    add(smax(h - 0.05, 0.55 - v, 0.05), HAIR);
    for (const [a, b, c, R, t] of KG_CURL) add(swirl(x - a, v - b, n - c, R, 0.19, t, 17, 0.045), HAIR);
    add(hypot(hypot((x - 0.05) * 0.85, v - 0.86) - 0.325, n - 0.3) * 0.85 - 0.05, VISOR);
  }
  add(KG_STAR(x + 0.5, v - 0.2, n - 0.76 - 0.25 * (x + 0.5)), TRIM);
  add(KG_SMALL(x - 0.04, v - 0.22, n - 0.72), TRIM);
};

// Keebmas Elf: a green cap with golden lines whose white tip hangs over to the left, two golden stars, holly with red
// berries, a fringe of fat yellow curls over the eyes, pink pointed ears and bells on the collar.
const KE_HAT = supple([0.14, 0.56, 0.24, 0.46, 0.18, 0.78, 0.3, 0.36, 0.08, 0.98, 0.38, 0.25, -0.16, 1.06, 0.5, 0.17, -0.36, 0.96, 0.6, 0.15, -0.46, 0.8, 0.68, 0.11], 2);
const KE_STAR = starry(6, 0.3, 0.17, 0.13);
const KE_CURL = [
  [-0.66, 0.4, 0.04, -0.82, 0.26, 0.09, -0.76, 0.06, 0.1, -0.6, 0.06, 0.03], [-0.42, 0.4, 0.04, -0.6, 0.28, 0.1, -0.56, 0.04, 0.11, -0.38, 0.06, 0.03], [-0.2, 0.42, 0.04, -0.38, 0.32, 0.1, -0.36, 0.1, 0.11, -0.18, 0.12, 0.03],
  [0.04, 0.42, 0.04, -0.14, 0.32, 0.1, -0.14, 0.1, 0.11, 0.04, 0.1, 0.03], [0.3, 0.4, 0.04, 0.12, 0.3, 0.1, 0.1, 0.06, 0.11, 0.28, 0.04, 0.03], [0.54, 0.38, 0.04, 0.36, 0.26, 0.1, 0.34, 0.0, 0.11, 0.52, -0.02, 0.03], [0.74, 0.38, 0.04, 0.6, 0.24, 0.1, 0.58, -0.02, 0.1, 0.74, 0.0, 0.03],
].map((c, i) => lay(0.09 + 0.05 * (i % 2), i % 2 ? c.map((q, j) => (j % 3 ? q : 2 * c[6] - q + 0.06)) : c));
const KE_TUFT = [[-0.62, 0.3], [-0.2, 0.3], [0.28, 0.24], [0.68, 0.28]].map(([a, b]) => lay(0.19, [a - 0.15, b + 0.08, 0.03, a - 0.02, b - 0.06, 0.08, a + 0.13, b + 0.04, 0.02]));
const KE_LEAF = [[0.0, 0.6, 0.34, 0.76], [0.0, 0.6, 0.1, 0.82], [-0.06, 0.52, -0.34, 0.5], [0.68, 0.46, 0.84, 0.3]], KE_BERRY = [[-0.68, 0.5, 0.1], [0.02, 0.5, 0.09], [-0.09, 0.44, 0.08], [0.06, 0.4, 0.08], [-0.56, 0.44, 0.08]];
const keebmaself = (x, v, n, ax, h) => {
  const e = inEar(ax, v, n);
  if (e < 0) paint(min(hypot(ax - 0.78, v - 0.9) - 0.075, hypot(ax - 0.9, v - 0.76) - 0.06, hypot(ax - 0.9, v - 1.0) - 0.05), TOOTH);
  if (abs(ax - 0.94) < 0.13) tint(abs(sin(v * 13 + n * 3)) - 0.42, PAD, TOOTH);
  if (v < -0.2) {
    const r = rim(x, v);
    if (r > 0.6) { tint(0.68 - r, FUR, TOOTH); tint(min(disc(x - 0.62, v + 0.6, 0.2, 0.2), disc(x + 0.72, v + 0.5, 0.17, 0.2)), TOOTH, GEAR); tint(min(disc(x - 0.2, v + 0.84, 0.2, 0.13), disc(x + 0.46, v + 0.76, 0.17, 0.13)), TOOTH, TONGUE); }
    if (v < -0.4) tint(abs(ax - 0.62) - 0.09, SUIT, TONGUE);
    for (const [a, b] of [[0.83, -0.5], [0.56, -0.86]]) { add(ball(ax - a, v - b, n - 0.32, 0.09), TRIM); }
  }
  // Elf's ears, with a hollow in each.
  if (ax > 0.55 && v > -0.3 && v < 0.6) {
    const p = (ax - 0.9) * 0.85 + (v - 0.18) * 0.52, q = (v - 0.18) * 0.85 - (ax - 0.9) * 0.52, w = 0.17 * (1 - 0.75 * smooth(-0.05, 0.36, p));
    add(egg(p, q, n - 0.46, 0.36, w, 0.09) * 0.8, FUR);
    carve(egg(p + 0.03, q, n - 0.56, 0.24, w * 0.62, 0.1), 0.03, LID);
  }
  if (v < -0.15 || away(h, 0.56)) return;
  if (h < 0.4) {
    add(smax(h - 0.09, 0.4 - v, 0.05), GEAR);
    add(smax(h - 0.12, abs(v - 0.4) - 0.07, 0.04), TONGUE);
    if (near(x, v, n, 0, 0.2, 0.55, 0.98, 0.37, 0.45)) { for (const c of KE_CURL) add(strand(x, v, n, c), HAIR); for (const c of KE_TUFT) add(strand(x, v, n, c), HAIR); }
  }
  const t = wave(x, v, n, KE_HAT);
  if (t < dist()) { const a = atan2(v - 0.5, x + 0.26); add(t, GEAR); tint(abs(((a * 1.55 + 0.12 * sin(n * 6)) % 0.5 + 0.5) % 0.5 - 0.25) - 0.035, GEAR, TRIM); paint(max(x + 0.24, 0.5 - v), TOOTH); }
  if (n < 0.2 || v < 0) return;
  if (near(x, v, n, 0.25, 0.55, 0.6, 0.7, 0.4, 0.45)) for (const [a, b, c, d] of KE_LEAF) {
    const l = hypot(c - a, d - b), p = ((x - a) * (c - a) + (v - b) * (d - b)) / l - l / 2, q = abs(((v - b) * (c - a) - (x - a) * (d - b)) / l);
    if (abs(p) < l && q < 0.3) add(smax(disc(p, q, l * 0.6, 0.12 + 0.03 * cos(p * 38)), abs(n - on(a, 0.4, 0.2) - 0.5 * q) - 0.03, 0.03) * 0.75, EXTRA);
  }
  for (const [a, b, r] of KE_BERRY) add(ball(x - a, v - b, n - on(a, b, 0.2), r), TONGUE);
  add(KE_STAR(x + 0.56, v - 0.64, n - 0.84), TRIM);
  add(KE_STAR(x - 0.4, v - 0.42, n - 0.84 + 0.25 * (x - 0.4)), TRIM);
};

// Sealed Evil: a demon of cracked gray stone. Two fat horns stand up and bend inwards at the tip, big slabs with black gaps
// make the forehead round a red third eye, small embers glow under slanting brows over a ledge of stone, and one broad
// glowing crack runs from the right one down the black fur.
const SE_HORN = supple([0.32, 0.54, 0.44, 0.24, 0.48, 0.72, 0.5, 0.235, 0.6, 0.9, 0.5, 0.195, 0.63, 1.05, 0.48, 0.14, 0.56, 1.17, 0.46, 0.07, 0.45, 1.235, 0.46, 0.012], 3);
const SE_SPLIT = [0.2, 0.82, 0.38, 0.74, 0.38, 0.74, 0.52, 0.6, 0.38, 0.74, 0.54, 0.86, 0.54, 0.86, 0.86, 0.82, 0.54, 0.86, 0.6, 1.02, 0.6, 1.02, 0.48, 1.05, 0.6, 1.02, 0.8, 1.08];
const SE_BROW = [0.07, 0.12, 0.11, 0.33, 0.22, 0.41, 0.43, 0.43, 0.46, 0.25, 0.3, 0.14], SE_BROW2 = [0.5, 0.26, 0.47, 0.43, 0.62, 0.5, 0.82, 0.36, 0.86, 0.18, 0.68, 0.22];
const SE_SLAB = [0.19, 0.46, 0.22, 0.62, 0.12, 0.7, 0.3, 0.86, 0.62, 0.7, 0.7, 0.54, 0.5, 0.47], SE_MID = [0, 0.08, 0.05, 0.1, 0.07, 0.3, 0, 0.35, -0.07, 0.3, -0.05, 0.1];
const SE_LEDGE = [0.12, 0.05, 0.28, -0.03, 0.46, -0.03, 0.62, 0.1, 0.86, 0.14, 0.94, 0.02, 0.8, -0.04, 0.64, -0.04, 0.52, -0.15, 0.28, -0.14, 0.12, -0.1];
const SE_WALL = [0.96, 0.8, 0.8, 0.66, 0.8, 0.66, 0.84, 0.46], SE_EAR = [0.97, 0.93, 0.5, 0.78, 0.5, 0.3, 0.97, 0.3];
const SE_LAVA = [0.37, -0.1, 0.41, -0.28, 0.41, -0.28, 0.37, -0.44, 0.37, -0.44, 0.42, -0.6, 0.42, -0.6, 0.38, -0.82], SE_LAVA2 = [0.4, -0.36, 0.28, -0.43];
const cracks = (x, v, list, r) => { let d = 9; for (let i = 0; i < list.length; i += 4) d = min(d, line(x, v, list[i], list[i + 1], list[i + 2], list[i + 3], r)); return d; };
const sealedevil = (x, v, n, ax, h) => {
  // Low ears, so that the horns stand free.
  if (v > 0.2) { add(smax(poly(ax, v, SE_EAR), abs(n + 0.12) - 0.2, 0.07) * 0.9, BODY); if (n > -0.2) tint(cracks(ax, v, SE_WALL, 0.02), BODY, EXTRA); }
  if (v < -0.05 && n > 0) {
    if (x > 0.15 && dist() < 0.15) { const w = 0.012 * sin(v * 50), l = min(cracks(x + w, v, SE_LAVA, 0), cracks(x, v, SE_LAVA2, -0.025)); carve(max(l - 0.05, -dist() - 0.03), 0.02); paint(l - 0.068, TRIM); paint(l - 0.043, MARK); }
    if (x < -0.5) { const l = line(x, v, -0.84, -0.58, -0.6, -0.72, 0); paint(l - 0.07, TRIM); paint(l - 0.04, MARK); }
    if (v < -0.9) paint(line(x, v, -0.15, -0.99, 0.15, -0.99, 0.03), MARK);
  }
  if (v < -0.25 || away(h, 0.62)) return;
  if (h < 0.4) {
    // A dark skull, stone at the sides and behind, and the slabs on it.
    add(smax(h - 0.05, 0.1 - v, 0.05), GEAR);
    if (n > 0.2) {
      if (h < 0.12) paint(max(ax - 0.78, 0.09 - v, v - 0.74), EXTRA);
      if (v < 0.95) {
        add(plate(poly(ax, v, SE_SLAB) + 0.012, h, 0, 0.13, 0.05) * 0.9, GEAR);
        add(plate(poly(x, v, SE_MID) + 0.008, h, 0, 0.13, 0.05) * 0.9, GEAR);
        add(plate(poly(ax, v, SE_BROW) + 0.008, h, 0, 0.25 - 0.12 * ax, 0.07) * 0.9, HORN);
        add(plate(poly(ax, v, SE_BROW2) + 0.008, h, 0, 0.22, 0.07) * 0.9, HORN);
      }
      // Embers over the ledge.
      if (v < 0.3) {
        add(ball(ax - 0.35, v - 0.04, n - 0.63, 0.08), TRIM); paint(max(hypot(ax - 0.35, v - 0.05) - 0.055, 0.6 - n), MARK);
        const l = smax(poly(ax, v, SE_LEDGE), abs(n - 0.7 + 0.45 * max(0, ax - 0.4)) - 0.13, 0.04) * 0.85;
        add(l, HORN); if (l < 0.03) tint(line(ax, v, 0.29, 0.02, 0.27, -0.16, 0.014), HORN, EXTRA);
      }
      // The third eye.
      if (v > 0.25) {
        add(egg(x, v - 0.5, n - 0.66, 0.19, 0.145, 0.16), LID);
        add(ball(x, v - 0.5, n - 0.72, 0.125), TONGUE);
        paint(max(hypot(x, v - 0.5) - 0.045, 0.74 - n), IRIS); paint(max(hypot(x - 0.045, v - 0.545) - 0.024, 0.74 - n), TOOTH);
      }
    }
  }
  if (v > 0.2) {
    const g = wave(ax, v, n, SE_HORN);
    if (g < dist()) { const c = g < 0.1 ? cracks(ax, v, SE_SPLIT, 0) : 9; add(g + 0.03 * smooth(0.05, 0, c), HORN); paint(c - 0.02, EXTRA); }
    add(max((abs(x) * 0.95 + abs(n - 0.42) * 0.6 + (v - 1.0) * 0.75) * 0.75, 0.7 - v), GEAR);
  }
};

// Sacrificial Lamb: the whole head of a black lamb over the dog's own black face, with a fat snout, big yellow eyes,
// rosy cheeks, white wool all round, little brown horns, and its two hoofs hanging down beside the muzzle.
const LAMB_WOOL = [[0, 0.94, 0.3, 0.32], [0.36, 0.9, 0.26, 0.27], [0.66, 0.72, 0.24, 0.25], [0.84, 0.44, 0.24, 0.25], [0.86, 0.08, 0.34, 0.25], [0.58, 0.0, 0.52, 0.2]];
const LAMB_LEG = supple([0.6, 0.0, 0.62, 0.1, 0.56, -0.2, 0.72, 0.09, 0.52, -0.36, 0.76, 0.1, 0.5, -0.5, 0.74, 0.085], 2);
const sacrificiallamb = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.27, 0.19), GEM); paint(max(onCup(v, n, ax, 0.2), abs((v - 0.1) * 0.8 + (n - 0.04) * 0.6) - 0.035), GEM);
  if (v < 0) { const r = rim(x, v); tint(r - 0.66, FUR, NOSE); if (v < -0.6) tint(sin(x * 9 + 1) * 0.2 + sin(v * 17 + x * 6) * 0.15, SUIT, GEM); }
  if (v < -0.7 && n > 0.2) add(egg(x, v + 0.95, n - 0.3, 0.13, 0.07, 0.08), TRIM);
  if (v < -0.65 || (v > 0 && away(h, 0.62)) || h > 1) return;
  if (n > 0.3 && v < 0.12) {
    const l = wave(ax, v, n, LAMB_LEG, 0.1);
    add(l, IRIS);
    if (v < -0.3) { add(egg(abs(ax - 0.5) - 0.045, v + 0.54, n - 0.76, 0.065, 0.13, 0.1), IRIS); }
    tint(max(abs(ax - 0.56 - 0.2 * (v + 0.2)) - 0.022, -0.4 - v), IRIS, HAIR);
  }
  if (v < -0.25) return;
  for (const [a, b, c, r] of LAMB_WOOL) { const p = a ? ax - a : ax * 0.8, q = v - b, m = n - c; melt(sqrt(p * p + q * q + m * m) - r, 0.03, HAIR); }
  // The head: brow, snout, nose.
  add(egg(x, v - 0.5, n - 0.36, 0.55, 0.42, 0.5), GEAR);
  melt(egg(x, v - 0.24, n - 0.8, 0.38, 0.3, 0.4), 0.12, GEAR);
  if (n > 0.6) {
    tint(max(0.98 - n, 0.24 - v), GEAR, LID);
    carve(egg(ax - 0.13, v - 0.33 - 0.2 * (ax - 0.13), n - 1.12, 0.075, 0.045, 0.1), 0.03, NOSE);
    carve(max(line(ax, v, 0, 0.24, 0, 0.12, 0.014), -dist() - 0.05), 0.04);
    carve(max(line(ax, v, 0, 0.12, 0.2, 0.05, 0.014), -dist() - 0.05), 0.04);
  }
  add(egg(ax - 0.5, v - 0.24, n - 0.56, 0.2, 0.18, 0.2), LID);
  if (n > 0 && ax > 0.1) {
    add(ball(ax - 0.43, v - 0.55, n - 0.6, 0.235), EYE);
    const r = hypot(ax - 0.43, v - 0.55);
    if (n > 0.55) { tint(r - 0.175, EYE, TRIM); tint(max(r - 0.175, 0.47 - ax), TRIM, IRIS); tint(hypot(ax - 0.4, v - 0.62) - 0.03, TRIM, TOOTH); }
    // The ears hang from the wool.
    add(egg((ax - 0.86) * 0.9 + (v - 0.36) * 0.4, (v - 0.36) * 0.9 - (ax - 0.86) * 0.4, n - 0.52, 0.085, 0.22, 0.07), IRIS);
    tint(line(ax, v, 0.82, 0.48, 0.88, 0.3, 0.025), IRIS, HAIR);
  }
  add(limb(ax, v, n, 0.52, 0.95, 0.34, 0.68, 1.2, 0.36, 0.1, 0.035) + 0.008 * sin(v * 50), HORN);
};

// Genetic Mutation: five yellow eyes in thick lids that run into each other, one of them on top of the head. Twisted
// horns with pink veins, small purple ears at the temples, and a wide grin full of long teeth.
const GM_EYES = [[-0.41, 0.05, 0.6, 0.195, -0.3], [0.0, 0.36, 0.7, 0.205, -0.1], [0.36, 0.0, 0.66, 0.205, 0.2], [0.7, 0.1, 0.52, 0.13, 0.1], [0.2, 0.78, 0.4, 0.165, 0.1]];
const GM_HORN = supple([0.42, 0.56, 0.36, 0.22, 0.5, 0.8, 0.32, 0.19, 0.6, 0.96, 0.3, 0.12, 0.54, 1.08, 0.3, 0.085, 0.64, 1.19, 0.3, 0.025], 3);
const GM_VEIN = [[0.2, 0.52, 0.04, 0.36, 0.42, 0.05, 0.56, 0.5, 0.05, 0.7, 0.42, 0.04, 0.72, 0.6, 0.02], [0.3, 0.5, 0.05, 0.28, 0.68, 0.045, 0.4, 0.8, 0.02]].map((p) => lay(0.17, p));
const GM_VEIN2 = supple([0.3, 0.62, 0.54, 0.04, 0.44, 0.76, 0.54, 0.035, 0.66, 0.84, 0.44, 0.035, 0.6, 1.0, 0.4, 0.02], 2);
const GM_LIP = lay(0.03, [0, -0.82, 0.065, 0.3, -0.78, 0.065, 0.56, -0.62, 0.065, 0.7, -0.36, 0.06, 0.66, -0.26, 0.03], 2, jaw);
const GM_TOOTH = [[0.13, -0.81, 0.12, -0.58, 0.062], [0.29, -0.78, 0.29, -0.58, 0.062], [0.44, -0.7, 0.42, -0.52, 0.055], [0.57, -0.56, 0.53, -0.42, 0.045], [0.05, -0.44, 0.05, -0.68, 0.055], [0.22, -0.46, 0.21, -0.66, 0.05], [0.37, -0.42, 0.36, -0.6, 0.05], [0.49, -0.36, 0.48, -0.5, 0.04]].map(([a, b, c, d, r]) => [a, b, jaw(a, b, 0.0), c, d, jaw(c, d, 0.03), r, 0.012]);
const geneticmutation = (x, v, n, ax, h) => {
  tint(1.3 - sin(v * 21 + n * 9) - sin(n * 25 - v * 8), PAD, MARK);
  if (v < -0.2 && n > 0.2) {
    const r = rim(x, v), m = max(disc(x, v + 0.4, 0.62, 0.4), v + 0.34);
    if (r < 1.1) { carve(max(m, -dist() - 0.06), 0.03, IRIS); if (m < 0.08) for (const t of GM_TOOTH) add(limb(ax, v, n, ...t), TOOTH); snoutAgain(x, v, n, ax); }
    add(strand(ax, v, n, GM_LIP), GEAR);
    if (v < -0.8) add(smax(rect(x, v + 0.97, 0.17, 0.08, 0.03), abs(n - 0.28) - 0.06, 0.03), TRIM);
  }
  if (v < -0.4 || away(h, 0.58)) return;
  // Ears at the temples.
  if (ax > 0.6 && v < 0.6 && n > 0) {
    const p = (ax - 0.98) * 0.95 + (v - 0.14) * 0.3, q = (v - 0.14) * 0.95 - (ax - 0.98) * 0.3, w = 0.15 * (1 - 0.6 * smooth(0, 0.28, p));
    add(egg(p, q, n - 0.46, 0.26, w, 0.08) * 0.85, VISOR); carve(egg(p, q - 0.01, n - 0.55, 0.18, w * 0.6, 0.08), 0.03, HORN);
  }
  if (v > 0.3) {
    const g = wave(ax, v, n, GM_HORN);
    add(g > 0.15 ? g : (g + 0.035 * sin(v * 26 + ax * 9 - atan2(n - 0.32, ax - 0.3 - 0.3 * v) * 1)) * 0.75, HAIR);
    if (h < 0.35) { for (const t of GM_VEIN) add(strand(ax, v, n, t), MARK); add(wave(ax, v, n, GM_VEIN2), MARK); }
  }
  // Skin that joins the lids, bare and mauve.
  if (h < 0.4) add(smax(h - 0.05, max(-0.12 - v, disc(x, v - 0.3, 0.95, 0.62)), 0.06), LID);
  if (n < 0.1) return;
  for (const [a, b, c, r, s] of GM_EYES) {
    const p = x - a, q = v - b, m = n - c, l = hypot(p, q);
    if (l > r + 0.3) continue;
    melt(hypot(l - r - 0.03, m - 0.03) - 0.068, 0.09, HORN);
    add(ball(p, q, m, r), EYE);
    if (m > 0) { const u = p + s * q, w = q - s * p; paint(disc(u, w, r * 0.62, r * 0.16), IRIS); }
  }
};
/** The muzzle once more, on top of what a wide mouth cut away. */
const snoutAgain = (x, v, n, ax) => {
  const d = egg(ax - 0.12, v + 0.36, n - 0.62, 0.3, 0.17, 0.24);
  add(d, MUZZLE); if (d < 0.1) { carve(max(ax - 0.014, -dist() - 0.06, v + 0.2), 0.04); add(egg(x, v + 0.2 - 0.2 * ax, n - 0.82, 0.16, 0.1, 0.09), NOSE); }
};

// Kitsune Samurai: a white fox mask with red strokes, tall ears, a snout and yellow eyes, gray hair beside it, a red cord
// with bow and tassel on the right. The dog below has a red drop on the chin, and wears a big red bow with a bell and a
// brown demon's face on either shoulder.
const KS_EDGE = [0, 0.02, 0.18, -0.04, 0.34, -0.12, 0.54, -0.17, 0.72, -0.08, 0.8, 0.12, 0.76, 0.42, 0.62, 0.7, 0.34, 0.86, 0, 0.9];
const KS_EAR = [0.13, 0.64, 0.46, 1.25, 0.78, 0.46, 0.46, 0.52], KS_EAR2 = [0.28, 0.7, 0.46, 1.07, 0.64, 0.6, 0.48, 0.63];
const KS_EYE = [0.17, 0.13, 0.3, 0.24, 0.48, 0.29, 0.62, 0.3, 0.56, 0.14, 0.42, 0.06, 0.28, 0.07];
const KS_MARK = [[0.26, 0.4, 0.44, 0.46, 0.035, 0.04], [0.44, 0.46, 0.66, 0.42, 0.04, 0.012], [0.05, 0.6, 0.1, 0.74, 0.035, 0.05], [0.4, -0.06, 0.56, -0.05, 0.012, 0.035], [0.56, -0.05, 0.68, 0.06, 0.035, 0.012]];
const KS_HAIR = [[0.7, 0.5, 0.08, 0.86, 0.3, 0.1, 0.84, 0.04, 0.03], [0.66, 0.66, 0.08, 0.86, 0.56, 0.11, 0.94, 0.28, 0.03], [0.68, 0.24, 0.07, 0.82, 0.08, 0.09, 0.78, -0.14, 0.03], [0.5, 0.8, 0.1, 0.74, 0.76, 0.11, 0.9, 0.56, 0.03]].map((p) => lay(0.07, p));
const KS_LOCK = [supple([-0.4, -0.1, 0.66, 0.08, -0.62, -0.1, 0.62, 0.11, -0.74, -0.32, 0.52, 0.1, -0.68, -0.54, 0.48, 0.02]), supple([-0.36, -0.12, 0.68, 0.06, -0.5, -0.2, 0.66, 0.08, -0.54, -0.36, 0.62, 0.02])];
const KS_CORD = [[0.76, 0.02, 0.5, 0.05, 0.9, 0.16, 0.5, 0.045, 1.0, 0.06, 0.5, 0.045, 0.9, -0.04, 0.5, 0.045, 0.76, 0.02, 0.52, 0.045], [0.76, 0.02, 0.52, 0.05, 0.7, -0.08, 0.6, 0.04, 0.66, -0.16, 0.62, 0.05]].map((p) => supple(p));
const KS_KNOT = supple([0.04, -0.9, 0.62, 0.075, 0.24, -0.8, 0.6, 0.075, 0.42, -0.88, 0.54, 0.08, 0.36, -1.0, 0.54, 0.075, 0.06, -0.95, 0.6, 0.075], 2);
const kitsunesamurai = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.27), TOOTH); paint(onCup(v, n, ax, 0.17), TONGUE);
  if (v < -0.1) {
    if (n > 0.3) {
      if (dist() < 0.1) paint(min(cracks(ax, v, KS_GRIN, 0.035), disc(x, v + 0.63, 0.05, 0.1)), TONGUE);
      if (v < -0.55) { add(wave(ax, v, n, KS_KNOT), TONGUE); add(ball(x, v + 0.92, n - 0.66, 0.1), TONGUE); add(ball(x, v + 1.1, n - 0.56, 0.12), TRIM); if (v < -1) carve(max(abs(v + 1.12) - 0.012, abs(x) - 0.1), 0.03); }
    }
    // Shoulders: red stripes, and the demons' faces with a horn up and one out.
    if (ax > 0.4) {
      tint(abs((ax * 0.75 - v * 0.6) - 1.0) - 0.05, SUIT, TONGUE); tint(abs((ax * 0.75 - v * 0.6) - 1.18) - 0.03, SUIT, TONGUE);
      if (v > -0.8) {
        const p = ax - 0.92, q = v + 0.36;
        if (hypot(p, q) < 0.6) {
          add(egg(p, q, n - 0.36, 0.2, 0.25, 0.2) + 0.012 * sin(p * 38) * sin(q * 30), GEAR);
          add(limb(p, q, n, -0.12, 0.1, 0.52, 0.12, 0.06, 0.5, 0.05), GEAR); add(ball(p + 0.02, q + 0.03, n - 0.56, 0.055), GEAR);
          add(limb(p, q, n, 0.1, 0.12, 0.42, 0.25, 0.28, 0.44, 0.06, 0.015), GEAR); add(limb(p, q, n, -0.12, 0.14, 0.46, -0.2, 0.32, 0.46, 0.055, 0.012), GEAR);
          carve(min(ball(p + 0.09, q - 0.03, n - 0.57, 0.04), ball(p - 0.07, q - 0.03, n - 0.55, 0.04), egg(p, q + 0.13, n - 0.54, 0.1, 0.035, 0.05)), 0.02, IRIS);
        }
      }
    }
  }
  if (v < -0.6 || (v > 0 && away(h, 0.64)) || h > 1) return;
  if (h < 0.4 && ax > 0.3) for (const t of KS_HAIR) { const d = strand(ax, v, n, t); add(d > 0.1 ? d : d + 0.012 * sin(ax * 40 + v * 26), HAIR); }
  if (v < 0.1 && x < 0) for (const t of KS_LOCK) { const d = wave(x, v, n, t); add(d > 0.1 ? d : d + 0.01 * sin(x * 60), HAIR); }
  if (v < -0.4) return;
  // The mask.
  const e = poly(ax, v, KS_EDGE);
  if (h < 0.5) {
    add(plate(e, h, -0.1, 0.12, 0.08) * 0.9, HORN);
    if (n > 0.2) {
      melt(limb(x, v, n, 0, 0.3, 0.68, 0, 0.13, 1.02, 0.2, 0.1), 0.16, HORN);
      const a = ax > 0.05 && ax < 0.75 && v > -0.06 && v < 0.42 ? poly(ax, v, KS_EYE) : 9;
      carve(max(a, 0.02 - h), 0.03, IRIS);
      if (a < 9) add(ball(ax - 0.42, v - 0.17, n - 0.46, 0.185), a < 0.03 ? TRIM : IRIS);
      if (a < 0) paint(max(min(disc(ax - 0.4, v - 0.18, 0.032, 0.1), hypot(ax - 0.42, v - 0.17) * -1 + 0.155), 0.5 - n), IRIS);
      if (a < 9) add(max(hypot(max(abs(a - 0.02) - 0.015, 0), max(h - 0.11, 0)) - 0.022, -h), TONGUE);
      if (h < 0.2 && material() === HORN) { let d = 9; for (const [p, q, r, s, t, u] of KS_MARK) d = min(d, line(ax, v, p, q, r, s, (t + u) / 2)); paint(d, TONGUE); }
      add(egg(x, v - 0.17, n - 1.1, 0.085, 0.07, 0.07), IRIS);
    }
  }
  if (v > 0.3 && near(ax, v, n, 0.46, 0.85, 0.28, 0.34, 0.42, 0.28)) {
    const g = poly(ax, v, KS_EAR), m = n - 0.3 + 0.25 * (v - 0.6);
    add(smax(g, abs(m) - 0.13, 0.04) * 0.9, HORN);
    carve(max(poly(ax, v, KS_EAR2), 0.07 - m), 0.03, TONGUE);
  }
  if (x > 0.4 && v < 0.4) {
    for (const t of KS_CORD) add(wave(x, v, n, t), TONGUE);
    add(ball(x - 0.76, v - 0.02, n - 0.54, 0.075), TONGUE);
    const q = clamp((-0.16 - v) / 0.3); add((hypot(x - 0.65 + 0.05 * q, n - 0.62) - 0.055 - 0.05 * q + 0.01 * sin(x * 90)) * 0.8 + max(0, -0.46 - v, v + 0.16), TONGUE);
  }
};
const KS_GRIN = [0.0, -0.38, 0.17, -0.42, 0.17, -0.42, 0.33, -0.59, 0.33, -0.59, 0.52, -0.47, 0.52, -0.47, 0.7, -0.27];

// Frankendolls: a dog sewn from rag dolls. Two buttons for eyes, a cream one with candy thread and a pink one, a dotted
// forehead laced up over its stuffing, a limp green horn on the left, a pointed one with a green tip on the right, and a
// golden key to wind it up. The muzzle is green.
const FD_LIMP = supple([-0.32, 0.56, 0.42, 0.24, -0.56, 0.72, 0.48, 0.24, -0.84, 0.7, 0.5, 0.17, -0.98, 0.52, 0.52, 0.11, -0.94, 0.4, 0.56, 0.06], 3);
const FD_DOT = [[-0.2, 0.3], [-0.56, 0.36], [-0.3, 0.52], [-0.14, 0.12], [0.22, 0.3], [0.26, 0.56], [0.5, 0.42], [0.66, 0.26], [-0.72, 0.18], [0.12, 0.1], [-0.42, 0.74], [0.34, 0.76]];
const FD_PAD = [[0, 0.3, 0.13], [0.03, 0.5, 0.15], [0.02, 0.71, 0.17], [0.0, 0.92, 0.15]].map(([a, b, r]) => [a, b, on(a, b, 0.05), r]);
const thread = (p, q, m, a, b, c, d, r) => limb(p, q, m, a, b, 0, c, d, 0, r) + 0.012 * sin((p * (c - a) + q * (d - b)) * 260);
const frankendolls = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.24), LID); paint(max(onCup(v, n, ax, 0.2), min(hypot(v - 0.04, n - 0.04), hypot(v - 0.16, n - 0.04)) - 0.03), GEAR);
  if (v < -0.4) { tint(hypot(((ax * 8 + 40) % 1) - 0.5, (((v * 7 + 40) % 1) - 0.5)) - 0.33, SUIT, TOOTH); if (x < 0) tint(-1, PAW, EXTRA); }
  if (v < -0.4 || away(h, 0.6)) return;
  if (h < 0.5) {
    // Dotted cloth, open down the middle, with cushions of stuffing pushing out between the laces.
    add(smax(h - 0.05, 0.02 + 0.1 * smooth(0.2, 0.0, ax) - v, 0.05), GEAR);
    if (h < 0.12) { let d = 9; for (const [a, b] of FD_DOT) d = min(d, hypot(x - a, v - b)); tint(d - 0.062, GEAR, TOOTH); }
    if (ax < 0.4 && v > 0.1) for (const [a, b, c, r] of FD_PAD) {
      add(egg(x - a, v - b, n - c, r * 1.35, r * 0.72, 0.14), HAIR);
      add(hypot(v - b + r * 0.72 - 1.2 * (x - a) * (x - a), n - c - 0.07 + 1.6 * (x - a) * (x - a)) - 0.03 + max(0, abs(x - a) - r * 1.3), TRIM);
    }
  }
  if (n > 0.3 && v < 0.5) {
    // The buttons.
    for (const [a, b, c, R, part, sew] of FD_BUTTON) {
      const p = x - a, q = v - b, m = n - c, l = hypot(p, q);
      if (l > R + 0.15) continue;
      add(button(p, q, n, R, c - 0.02, 0.05), part); add(hoop(p, q, n, R - 0.035, 0.05, c + 0.03), part);
      if (l < R) paint(max(hypot(abs(p) - 0.065, abs(q) - 0.065) - 0.03, -m), IRIS);
      if (l < 0.2) add(min(thread(p, q, m - 0.06, -0.08, -0.08, 0.08, 0.08, 0.03), sew === HAIR ? thread(p, q, m - 0.08, 0.08, -0.08, -0.08, 0.08, 0.03) : 9), sew);
    }
    add(min(ball(x + 0.24, v - 0.27, n - 0.88, 0.09), ball(x + 0.14, v - 0.2, n - 0.86, 0.075), ball(x + 0.32, v - 0.33, n - 0.82, 0.07)), HAIR);
  }
  if (v < 0.2) return;
  { const d = wave(x, v, n, FD_LIMP); add(d > 0.12 ? d : (d + 0.012 * sin((x * 0.9 + v * 0.7) * 26) * smooth(-0.9, -0.7, x)) * 0.9, EXTRA); }
  // The upright horn: a cone with a seam and stitches where its green tip begins.
  if (x > 0.2) {
    const p = (x - 0.56) * 0.94 - (v - 0.5) * 0.33, q = (v - 0.5) * 0.94 + (x - 0.56) * 0.33, r = hypot(p, n - 0.36), c = smax((r - 0.31 + 0.39 * q) * 0.92, -0.12 - q, 0.08) + 0.012 * sin(q * 26 + 3 * p);
    add(c, HORN);
    if (c < 0.03) paint(0.42 - q, EXTRA);
    if (abs(q - 0.4) < 0.1) { const a = atan2(p, n - 0.36), w = abs(((a * 1.3 + 20) % 1) - 0.5); if (w < 0.09) add(max(r - 0.31 + 0.39 * q - 0.025, abs(q - 0.4) - 0.06) * 0.9, HAIR); }
  }
  // The key.
  if (v > 0.6) { add(limb(x, v, n, 0.02, 0.72, 0.5, 0.06, 0.96, 0.46, 0.05), TRIM); const p = x - 0.07, q = v - 1.06; add((hypot(max(abs(hypot(p * 1.25, q) - 0.12) - 0.02, 0), n - 0.46) - 0.045) * 0.8, TRIM); }
};
const FD_BUTTON = [[-0.42, 0.06, 0.8, 0.3, HORN, MARK], [0.41, 0.1, 0.76, 0.265, LID, HAIR]];

// King Of Diamonds: the king of the playing card, drawn in blue on white, with red diamonds for eyes. Like the card he has
// a second head upside down: his mustache and rolled hair above, and below the mustache and a beard wound up like a snail.
const KD_ROLL = supple([0, 0.86, 0.38, 0.17, 0.3, 0.86, 0.36, 0.17, 0.58, 0.7, 0.34, 0.16, 0.76, 0.46, 0.34, 0.14, 0.8, 0.3, 0.36, 0.1], 3);
const KD_LIP = supple([0.02, -0.34, 0.8, 0.12, 0.22, -0.4, 0.76, 0.13, 0.46, -0.5, 0.62, 0.1, 0.66, -0.42, 0.5, 0.08], 3);
const KD_CURL = [0.09, 0.0, 0.13, 0.03, 0.13, 0.03, 0.24, 0.03, 0.24, 0.03, 0.34, -0.03, 0.34, -0.03, 0.4, -0.13, 0.4, -0.13, 0.35, -0.21, 0.35, -0.21, 0.27, -0.19];
const kingofdiamonds = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.26), TOOTH); paint(onCup(v, n, ax, 0.23, 0.11), MARK);
  if (v > 0.4) { const e = inEar(ax, v, n); if (e < 0) paint(max(e + 0.05, min(hypot(ax - 0.8, v - 0.93), hypot(ax - 0.72, v - 0.8), hypot(ax - 0.88, v - 0.8)) - 0.075), IRIS); }
  if (v < -0.4) { tint(min(abs(sin((ax + v) * 13)), abs(sin((ax - v) * 13))) - 0.2, SUIT, IRIS); if (rim(x, v) > 0.8) tint(-1, FUR, TONGUE); }
  if (h > 0.9) return;
  if (v > 0.1) {
    // Rolled hair, striped, that ends in a snail at each temple.
    const g = wave(ax, v, n, KD_ROLL);
    if (g < dist()) { add(g, HAIR); tint(sin(atan2(v - 0.2, ax) * 22) - 0.25, HAIR, MARK); }
    snail(ax - 0.74, v - 0.26, n - 0.44, 0.225, 0.16, 22, 0.5);
    if (n > 0.3) {
      add(smax(h - 0.09, disc(x, v - 0.36, 0.52, 0.36 + 0.06 * smooth(0, 0.16, ax)), 0.08) * 0.85, HAIR);
      if (h < 0.15 && material() === HAIR && disc(x, v - 0.36, 0.52, 0.4) < 0.03) paint(min(cracks(ax, 0.38 - v, KD_CURL, 0.026), disc(ax - 0.14, v - 0.36, 0.06, 0.04)), MARK);
    }
  }
  if (n < 0.1) return;
  if (v < 0) {
    // Beard and mustache.
    { const p = x, q = v + 0.72, r = hypot(p, q * 0.95); if (r < 0.5) { const d = egg(p, q, n - 0.52, 0.31, 0.34, 0.24); if (d < dist()) { add(d, HAIR); paint(max(sin(r * 46 - atan2(q, p) + 1) - 0.1, r - 0.3) , MARK); } } }
    add(wave(ax, v, n, KD_LIP), HAIR);
    tint(line(ax, v, 0.02, -0.47, 0.24, -0.53, 0.02), HAIR, MARK); tint(line(ax, v, 0.24, -0.53, 0.46, -0.6, 0.02), HAIR, MARK);
    if (n > 0.5) tint(min(cracks(ax, v + 0.32, KD_CURL, 0.024), disc(ax - 0.15, v + 0.31, 0.06, 0.04)), HAIR, MARK);
    snail(ax - 0.74, v + 0.28, n - 0.46, 0.17, 0.14, 30, 0);
  }
  // Two noses, one for each king, and the diamonds.
  add(egg(x, v - 0.09, n - 0.76, 0.13, 0.11, 0.1), MARK); add(ball(ax - 0.1, v - 0.07, n - 0.74, 0.075), MARK); add(ball(ax - 0.05, v - 0.18, n - 0.74, 0.06), MARK);
  add(egg(x, v + 0.2 - 0.2 * ax, n - 0.86, 0.17, 0.1, 0.1), MARK);
  add(((abs(ax - 0.4) * 1.6 + abs(v - 0.04) - 0.29) * 0.8 + abs(n - 0.6 + 0.3 * (ax - 0.4))) * 0.55, TONGUE);
};
/** A roll of white hair that faces the player, with a blue line wound up on it. */
const snail = (p, q, m, R, T, tight, turn) => { const r = hypot(p, q); if (r > R + 0.2) return; const d = egg(p, q, m, R, R, T); if (d < dist()) { add(d, HAIR); paint(sin(r * tight * 1.5 - atan2(q, p) + turn) - 0.1, MARK); } };

// Guardian Spirit: the guardian beast of a temple gate. Bulging eyes in notched rings under golden flames, a thick teal
// horn down to a red nose, two stumps with golden ends on the head, orange fins at the sides, tusks and an open mouth.
const GS_FLAME = [0.14, 0.34, 0.16, 0.56, 0.26, 0.48, 0.34, 0.76, 0.46, 0.54, 0.6, 0.76, 0.64, 0.5, 0.82, 0.56, 0.76, 0.3, 0.6, 0.38, 0.4, 0.42, 0.24, 0.36];
const GS_CURL = supple([0.7, 0.36, 0.44, 0.08, 0.84, 0.32, 0.46, 0.09, 0.92, 0.16, 0.48, 0.075, 1.04, 0.1, 0.46, 0.055, 1.14, 0.16, 0.42, 0.015], 2);
const GS_STUMP = supple([0.3, 0.72, 0.26, 0.13, 0.42, 0.9, 0.24, 0.12, 0.44, 1.04, 0.26, 0.115], 2);
const GS_TUSK = supple([0.46, -0.42, 0.62, 0.075, 0.6, -0.42, 0.7, 0.07, 0.72, -0.34, 0.76, 0.05, 0.78, -0.2, 0.78, 0.01], 2);
const GS_PETAL = [[0.8, -0.1, 0.13], [0.95, -0.06, 0.13], [1.06, 0.03, 0.1]];
const GS_SCROLL = [[0.5, -0.76, 0.11], [0.66, -0.64, 0.11], [0.78, -0.48, 0.1]];
const guardianspirit = (x, v, n, ax, h) => {
  { const e = inEar(ax, v, n); paint(e + 0.08, TONGUE); paint(max(e + 0.08, abs(ax - 0.76 - 0.4 * (v - 0.8)) - 0.035), TRIM); }
  if (v < -0.3 && ax > 0.35) { tint(sin((ax * 0.5 - v) * 22 + 2 * sin(ax * 9)) - 0.35, SUIT, TONGUE); tint(sin((ax * 0.5 - v) * 22 + 2 * sin(ax * 9)) + 0.75, SUIT, TRIM); }
  if (v < -0.1 && n > 0.2) {
    // The mouth: lips like plates round a dark throat, a tongue, lower teeth. Golden scrolls lie on the collar.
    const p = x, q = v + 0.63, l = hypot(p / 0.24, q / 0.21);
    if (l < 2) {
      const m = disc(p, q, 0.24, 0.21), c = jaw(0, -0.6, 0.12);
      add(hypot(m, n - c) * 0.9 - 0.07 + 0.02 * smooth(0.12, 0, abs(((atan2(q, p) * 1.45 + 20) % 1) - 0.5)), HORN);
      if (m < 0) { add(max(m, n - c - 0.02), IRIS); add(egg(p, q + 0.08, n - c, 0.13, 0.1, 0.08), TONGUE); for (let i = 0; i < 2; i++) add(limb(ax, v, n, 0.045 + 0.09 * i, -0.84 + 0.02 * i, c + 0.04, 0.045 + 0.09 * i, -0.75 + 0.02 * i, c + 0.05, 0.042), TOOTH); }
    }
    add(wave(ax, v, n, GS_TUSK), HORN);
    if (ax > 0.35) for (const [a, b, r] of GS_SCROLL) { add(hoop(ax - a, v - b, n, r - 0.03, 0.04, 0.48), TRIM); add(ball(ax - a, v - b, n - 0.46, 0.04), TRIM); }
  }
  if (v < -0.4 || away(h, 0.6)) return;
  if (h < 0.4) add(smax(h - 0.06, 0.2 - v, 0.06), GEAR);
  if (v > 0.3) {
    const g = wave(ax, v, n, GS_STUMP); if (g < dist()) { add(g, GEAR); }
    add(smax(hypot(ax - 0.44, n - 0.26) - 0.125, abs(v - 1.1) - 0.09, 0.04), TRIM);
    for (const s of [-1, 1]) add(limb(ax, v, n, 0.5, 0.74, 0.28, 0.74, 0.86, 0.2, 0.09, 0.04), GEAR);
  }
  if (n < 0) return;
  // The horn over the forehead: three facets, with ribs behind.
  if (ax < 0.5 && v > -0.2) {
    const w = 0.1 + 0.15 * smooth(-0.05, 0.4, v), c = 0.94 - 0.62 * max(0, v - 0.3) ** 1.4;
    add(smax(smax((ax - w) * 0.9 + 0.5 * (n - c + 0.12), n - c, 0.04), max(-0.04 - v, v - 0.94), 0.06) * 0.75, GEM);
    if (v > 0.56) carve(max(abs(((v * 7) % 1) - 0.5) - 0.12, ax - w), 0.05);
  }
  if (ax > 0.1) {
    const f = poly(ax, v, GS_FLAME);
    add(smax(f, abs(n - on(0.45, 0.45, 0.16) + 0.3 * (ax - 0.45) + 0.3 * (v - 0.45)) - 0.07, 0.04) * 0.85, TRIM);
    if (f < 0) carve(max(abs(((ax * 6.5 + 0.3) % 1) - 0.5) * 0.15 - 0.012, f + 0.05), 0.03);
    // The eye.
    const p = ax - 0.42, q = v - 0.1, l = hypot(p, q);
    if (l < 0.55) {
      add(hypot(l - 0.275, n - 0.68) - 0.062 + 0.02 * smooth(0.1, 0, abs(((atan2(q, p) * 2.546 + 20) % 1) - 0.5)), HORN);
      add(ball(p, q, n - 0.66, 0.25), LID);
      const r = hypot(x - 0.42 * sign(x) + 0.03, v - 0.13);
      if (n > 0.66) { tint(r - 0.165, LID, EYE); tint(r - 0.085, EYE, IRIS); tint(hypot(x - 0.42 * sign(x) - 0.02, v - 0.18) - 0.026, IRIS, TOOTH); }
    }
    // Fins.
    if (ax > 0.6 && v < 0.6) { for (const [a, b, r] of GS_PETAL) add(egg(ax - a, v - b, n - 0.42, r * 0.8, r * 1.35, 0.07), TONGUE); add(egg(ax - 0.9, v - 0.46, n - 0.3, 0.12, 0.17, 0.08), TONGUE); add(wave(ax, v, n, GS_CURL), GEAR); }
  }
};

// Fastball Fury: a black batting helmet with a golden letter A, a peak edged in white and white-rimmed guards beside the
// jaw. Ginger hair hangs out under it over two cross gray-blue eyes; stripes of a yellow and black shirt.
const FF_GUARD = [0.6, 0.08, 0.92, 0.18, 0.98, -0.2, 0.9, -0.4, 0.64, -0.38, 0.55, -0.24];
const FF_HAIR = [-0.6, -0.46, -0.32, -0.18, -0.04, 0.1, 0.24, 0.38, 0.52, 0.64].map((a, i) => lay(0.07, [a + 0.06, 0.4, 0.04, a + 0.02, 0.3, 0.085, a - 0.06, 0.12 + 0.05 * (i % 3) - 0.08 * abs(a), 0.012]));
const FF_A = [-0.15, -0.16, 0.02, 0.17, 0.02, 0.17, 0.13, -0.16, -0.21, -0.16, -0.1, -0.16, 0.07, -0.16, 0.19, -0.16];
const FF_PIPE = [0.36, 0.52, 0.44, 0.46, 0.44, 0.46, 0.6, 0.45, 0.6, 0.45, 0.78, 0.52];
const fastballfury = (x, v, n, ax, h) => {
  if (v > 0.4) paint(inEar(ax, v, n) + 0.09, EXTRA);
  paint(onCup(v, n, ax, 0.25), TOOTH); paint(max(onCup(v, n, ax, 0.25), abs(abs(hypot(v - 0.1, n - 0.04) - 0.15) - 0.03) + 0.03, abs(sin(atan2(v - 0.1, n - 0.04) * 3)) - 0.3), IRIS); if (abs(ax - 0.94) < 0.12) tint(abs(ax - 0.95) - 0.03, PAD, TRIM);
  if (v < -0.3) { const r = rim(x, v); tint(0.84 + 0.02 * sin(atan2(v + 0.3, x) * 30) - r, FUR, TRIM); if (ax > 0.4) tint(sin((ax * 0.8 - v * 0.6) * 24), SUIT, TRIM); }
  if (v < -0.55 || (v > 0 && away(h, 0.5)) || h > 1) return;
  if (n > 0.2 && h < 0.3) for (const t of FF_HAIR) add(strand(x, v, n, t), HAIR);
  // Shell, peak and guards.
  const edge = 0.44 - 0.36 * smooth(0.55, 0.84, ax);
  const g = smax(egg(x, v - 0.14, n - 0.02, 0.96, 0.88, 0.8), edge - v, 0.04);
  add(g, GEAR);
  if (g < 0.1 && n > 0) {
    const p = cracks(ax, v - 0.06, FF_PIPE, 0.022); if (ax > 0.3) { carve(hypot(p + 0.04, g) - 0.02, 0.03); paint(max(p, g - 0.05), TOOTH); }
    const a = cracks(x + 0.03, v - 0.68, FF_A, 0.035), o = abs(disc(x + 0.03, v - 0.66, 0.24, 0.085)) - 0.026, w = min(a, o);
    if (w < 0.1) add(max(w, g - 0.05, -0.05 - g) * 0.9, TRIM);
  }
  if (n > 0.1 && v > -0.1 && v < 0.7) {
    const s = v - 0.5 + 0.34 * x * x + 0.4 * (n - 0.66), out = n + 0.72 * x * x - 1.06;
    add(smax(smax(abs(s) - 0.035, out, 0.03), ax - 0.92, 0.04) * 0.8, out > -0.05 ? TOOTH : GEAR);
    if (g < 0.05) carve(max(abs(v - edge - 0.05) - 0.02, abs(g) - 0.02), 0.03);
  }
  if (ax > 0.35 && n > -0.1 && v < 0.35) {
    const q = poly(ax, v, FF_GUARD), m = n - 0.74 + 0.7 * (ax - 0.5);
    add(smax(q, abs(m) - 0.05, 0.03) * 0.8, IRIS); add(hypot(max(abs(q) - 0.02, 0), max(abs(m) - 0.05, 0)) * 0.8 - 0.02, TOOTH);
    if (ax > 0.7) add(limb(ax, v, n, 0.82, 0.3, 0.1, 0.82, 0.06, 0.46, 0.1, 0.06), GEAR);
  }
};

// Wild Horizon: an explorer in a tan sun helmet, whose peak is one broad roll, with a pocket watch and a teal patch under a
// net beside it, who looks through long brass field glasses. Two dark brown flews hang on either side of a white lower lip
// under the red nose, the right one drawn out to a point; the chin is white.
const WH_ROLL = supple([0, 0.58, 0.86, 0.155, 0.36, 0.55, 0.78, 0.155, 0.7, 0.44, 0.56, 0.145, 0.9, 0.35, 0.3, 0.12, 0.95, 0.34, 0.06, 0.1, 0.9, 0.38, -0.16, 0.08], 3);
const WH_TAIL = supple([0.24, -0.45, 0.72, 0.1, 0.38, -0.56, 0.65, 0.085, 0.5, -0.61, 0.58, 0.05, 0.64, -0.6, 0.52, 0.012], 2);
const WH_NET = [0.45, 0.72, 0.95, 0.66, 0.5, 0.54, 0.95, 0.5, 0.68, 0.98, 0.7, 0.4, 0.82, 0.9, 0.85, 0.4];
const wildhorizon = (x, v, n, ax, h) => {
  if (v > 0.4) paint(inEar(ax, v, n) + 0.1, TOOTH);
  { const c = onCup(v, n, ax, 0.27); if (c < 0) { paint(-1, HAIR); const p = (v + n) * 9, q = (v - n) * 9; paint(min(abs(((p + 40) % 1) - 0.5), abs(((q + 40) % 1) - 0.5)) - 0.12, IRIS); } }
  if (v < -0.3) { const r = rim(x, v); tint(ax - 0.28 - 0.1 * (v + 0.6), FUR, HAIR); if (v < -0.4) { tint(max(0.8 - r, 0.3 - ax), FUR, LID); tint(sin(v * 15 + ax * 5) - 0.2, SUIT, HAIR); } }
  if (v < 0 && n > 0.4) {
    // The flews: what lies outside of them is white fur, and the lip between them stands out.
    if (dist() < 0.1) tint(-min(limb(ax, v, 0, 0.11, -0.3, 0, 0.27, -0.48, 0, 0.13, 0.1), disc(ax - 0.1, v + 0.3, 0.14, 0.12)), MUZZLE, HAIR);
    if (x > 0) add(wave(x, v, n, WH_TAIL), MUZZLE); else add(limb(x, v, n, -0.24, -0.45, 0.72, -0.31, -0.57, 0.67, 0.1, 0.05), MUZZLE);
    add(egg(x, v + 0.53, n - 0.72, 0.17, 0.115, 0.15), TOOTH);
  }
  if (v < -0.4 || away(h, 0.6)) return;
  if (h < 0.5) add(smax(h - 0.09, 0.3 - v, 0.05), GEAR);
  // The teal patch under its net.
  if (x > 0.1 && v > 0.1) {
    const t = egg(x - 0.5, v - 0.58, n - 0.12, 0.4, 0.4, 0.42);
    if (t < dist()) { const c = t < 0.1 ? cracks(x, v, WH_NET, 0) : 9; add(t - 0.02 * smooth(0.04, 0, c), EXTRA); paint(c - 0.024, MARK); }
  }
  // The peak: a roll that runs round the front, and the apron from it to the crown.
  if (v > 0 && v < 1) {
    const s = v - 0.65 + 0.457 * x * x + 0.3 * (n - 0.6);
    add(smax(smax(abs(s) - 0.05, hypot(x / 0.95, n / 0.92) - 1, 0.05), -0.2 - n, 0.05) * 0.75, GEAR);
    add(wave(ax, v, n, WH_ROLL), VISOR);
  }
  if (n < 0.1) return;
  // The watch.
  if (x > -0.2 && v > 0.3) {
    const p = x - 0.34, q = v - 0.83, m = n - 0.52 + 0.45 * q, r = hypot(p, q);
    if (r < 0.5) {
      add(smax(r - 0.23, abs(m + 0.1) - 0.13, 0.03) * 0.85, TOOTH); add((hypot(r - 0.245, m) - 0.05) * 0.85, TRIM); add(ball(p + 0.03, q - 0.31, m, 0.065) * 0.85, TRIM);
      if (r < 0.21 && m > -0.05) { const t = atan2(p, q); tint(max(abs(((t * 6 / PI + 24.5) % 1) - 0.5) * r * 0.52 - 0.012, 0.14 - r), TOOTH, IRIS); tint(min(line(p, q, 0, 0, 0.1, 0.07, 0.016), line(p, q, 0, 0, -0.12, -0.05, 0.016)), TOOTH, IRIS); }
    }
  }
  // The field glasses: two long tubes that spread a little, each on a wide flange.
  if (v < 0.7) {
    const k = clamp((n - 0.6) / 0.7, -0.2, 1.1), p = ax - 0.37 - 0.08 * k, q = v - 0.04 - 0.09 * k, r = hypot(p, q);
    if (r < 0.6) {
      add(smax(r - 0.36, abs(n - 0.6) - 0.06, 0.04) * 0.95, TRIM);
      add(smax(r - 0.275 + 0.03 * k + 0.008 * sin(n * 60), max(0.4 - n, n - 1.24), 0.03) * 0.95, HORN);
      add((hypot(r - 0.29, n - 0.8) - 0.035) * 0.95, TRIM); add((hypot(r - 0.235, n - 1.24) - 0.055) * 0.95, TRIM);
      add(egg(p, q, n - 1.2, 0.205, 0.205, 0.09), GEM);
      if (n > 1.18) tint(min(rect(p + 0.05, q - 0.06, 0.028, 0.055, 0.01), rect(p, q - 0.095, 0.07, 0.022, 0.01)), GEM, EYE);
    }
    add(limb(ax, v, n, 0, 0.2, 0.86, 0.26, 0.15, 0.84, 0.07, 0.085), TRIM); add(hoop(x, v - 0.23, n, 0.065, 0.03, 0.95), LID); add(button(x, v - 0.23, n, 0.055, 0.92, 0.02), IRIS);
  }
};

// Blep: a shaggy dog. Two great cream fringes hang over the eyes from a parting in the middle, orange hair lies on top,
// a cream cone with rings sticks out on the left, something round and blue looks out on the right, and there is the tongue.
const BL_FRINGE = [[
  [-0.03, 0.38, 0.09, -0.12, 0.26, 0.16, -0.17, 0.02, 0.15, -0.24, -0.16, 0.09, -0.26, -0.33, 0.015], [-0.1, 0.42, 0.09, -0.3, 0.26, 0.18, -0.4, -0.02, 0.17, -0.46, -0.24, 0.11, -0.44, -0.46, 0.015],
  [-0.2, 0.42, 0.09, -0.46, 0.24, 0.17, -0.6, 0.0, 0.17, -0.68, -0.26, 0.12, -0.74, -0.54, 0.015], [-0.66, -0.02, 0.12, -0.8, -0.16, 0.08, -0.9, -0.3, 0.015],
], [
  [0.03, 0.38, 0.09, 0.14, 0.26, 0.15, 0.25, 0.05, 0.14, 0.34, -0.08, 0.08, 0.35, -0.24, 0.015], [0.12, 0.42, 0.09, 0.34, 0.26, 0.17, 0.5, 0.06, 0.16, 0.58, -0.1, 0.1, 0.57, -0.28, 0.015],
  [0.3, 0.36, 0.09, 0.56, 0.24, 0.13, 0.72, 0.06, 0.13, 0.82, -0.1, 0.09, 0.86, -0.3, 0.015], [0.7, 0.2, 0.09, 0.86, 0.06, 0.07, 0.98, -0.08, 0.012],
]].map((side) => side.map((p, i) => lay(0.09 + 0.02 * (i % 2), p, 2, (x, v, up) => max(on(x, v, up), jaw(x, v, up)))));
const BL_TOP = [
  [0.1, 0.8, 0.1, -0.18, 0.78, 0.16, -0.46, 0.66, 0.15, -0.72, 0.68, 0.02], [0.1, 0.64, 0.1, -0.08, 0.62, 0.15, -0.24, 0.5, 0.12, -0.4, 0.52, 0.02],
  [0.08, 0.86, 0.1, 0.36, 0.84, 0.15, 0.68, 0.76, 0.13, 0.86, 0.54, 0.09, 0.94, 0.32, 0.015], [-0.04, 0.6, 0.1, 0.14, 0.6, 0.13, 0.24, 0.48, 0.09, 0.2, 0.36, 0.015],
  [-0.6, 0.42, 0.1, -0.78, 0.24, 0.13, -0.96, 0.18, 0.015], [-0.66, 0.2, 0.1, -0.82, 0.02, 0.12, -0.98, -0.04, 0.015],
].map((p, i) => lay(0.1 + 0.04 * (i % 2), p));
const blep = (x, v, n, ax, h) => {
  if (v > 0.4 && n > -0.3 && h > 0.1) tint(sin((ax * 0.4 + v) * 26) - 0.45, BODY, MARK);
  { const c = onCup(v, n, ax, 0.25); if (c < 0) { paint(-1, GEAR); paint(sin(v * 24 + n * 17), TOOTH); } }
  if (v < -0.4) { const r = rim(x, v), a = atan2(v + 0.2, x); tint(max(0.72 - r, -sin(a * 13) - 0.35), FUR, GEAR); tint(max(0.72 - r, sin(a * 13 + 0.6) + 0.88), GEAR, MARK); if (ax > 0.4) tint(sin((v - ax * 0.4) * 19) - 0.1, SUIT, GEAR); if (n > 0) add(smax(rect(x, v + 1.0, 0.24, 0.07, 0.03), abs(n - 0.24) - 0.07, 0.03), GEM); }
  // The tongue hangs out of the corner of the mouth.
  if (x > 0.2 && v < 0 && n > 0.3) { const q = clamp((-0.1 - v) / 0.42), m = n - 0.62 - 0.05 * q; add(smax(limb(x, v, 0, 0.48, -0.1, 0, 0.56, -0.42, 0, 0.17, 0.2), abs(m) - 0.09, 0.09) * 0.95, TONGUE); carve(max(line(x, v, 0.5, -0.2, 0.545, -0.4, 0.008), 0.07 - m), 0.015); }
  if (v < -0.65 || (v > 0 && away(h, 0.5)) || h > 0.9) return;
  if (h < 0.4) { add(smax(h - 0.12 - 0.035 * sin(atan2(x - 0.04, v - 0.3) * 11 + 5 * hypot(x, v - 0.3)) * smooth(0.1, 0.4, hypot(x, v - 0.5)), 0.36 - v, 0.05) * 0.85, GEAR); if (v > -0.2) for (const t of BL_TOP) add(strand(x, v, n, t), GEAR); }
  if (n < 0) return;
  add(egg((x - 0.54) * 0.85 - (v - 0.52) * 0.53, (v - 0.52) * 0.85 + (x - 0.54) * 0.53, n - 0.56, 0.27, 0.19, 0.19), GEM);
  if (h < 0.5 && v < 0.7) for (let i = 0; i < 2; i++) if (i ? x > -0.3 : x < 0.3) { let d = 9; for (const t of BL_FRINGE[i]) d = smin(d, strand(x, v, n, t), 0.05); add(d, HAIR); }
  // The cone.
  { const p = x + 0.46, q = v - 0.46, m = n - 0.5; if (hypot(p, q, m) < 0.9) { const t = -p * 0.8 + q * 0.12 + m * 0.588, r = sqrt(max(0, p * p + q * q + m * m - t * t)); add(smax((r - 0.25 + 0.2 * t) * 0.9, t - 0.5, 0.24) + 0.013 * sin(t * 40), HAIR); } }
};

export const COSTUMES = {
  keebmasguardian: costume('Keebmas Guardian', dog(keebmasguardian, { eyes: false, wrinkles: false })),
  keebmaself: costume('Keebmas Elf', dog(keebmaself, { eyes: false, wrinkles: false })),
  sealedevil: costume('Sealed Evil', dog(sealedevil, { eyes: false, wrinkles: false, ears: false })),
  sacrificiallamb: costume('Sacrificial Lamb', dog(sacrificiallamb, { eyes: false, wrinkles: false })),
  geneticmutation: costume('Genetic Mutation', dog(geneticmutation, { eyes: false, wrinkles: false, smile: false })),
  kitsunesamurai: costume('Kitsune Samurai', dog(kitsunesamurai, { eyes: false, wrinkles: false })),
  frankendolls: costume('Frankendolls', dog(frankendolls, { eyes: false, wrinkles: false })),
  kingofdiamonds: costume('King Of Diamonds', dog(kingofdiamonds, { eyes: false, wrinkles: false, nose: false, muzzle: false, smile: false })),
  guardianspirit: costume('Guardian Spirit', dog(guardianspirit, { eyes: false, wrinkles: false, smile: false })),
  fastballfury: costume('Fastball Fury', dog(fastballfury, { wrinkles: false, eyes: { r: 0.17, up: 0.04, at: 0.36, open: 0.3, slant: 0.35, pupil: 0.085, lid: 0.06 } })),
  wildhorizon: costume('Wild Horizon', dog(wildhorizon, { eyes: false, wrinkles: false })),
  blep: costume('Blep', dog(blep, { eyes: false, wrinkles: false })),
};
