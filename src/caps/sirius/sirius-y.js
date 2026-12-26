// Costumes of Artkey's Sirius, group y: see sirius.js for the dog under them.

import {
  costume, dog, plate, eyes, VISOR, MUZZLE, NOSE, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, smax, smin, smooth, ball, disc, poly, rect, line, egg, limb, tube } from '../../render/sdf.js';
import { every } from '../parts.js';
import { supple, wave } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt } = Math;
const EARS = [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3];

/** What sits on the outer side of the ear cups: a disc, or with r0 a ring, drawn on them. */
const onCup = (v, n, ax, r1, r0 = 0) => { const r = hypot(v - 0.1, n - 0.04); return max(r - r1, r0 - r, 1.0 - ax); };
/** The ribbed side of the cups. */
const cupRibs = (v, n, ax, m) => { if (ax > 0.8 && ax < 0.97 && hypot(v - 0.1, n - 0.04) < 0.4) paint(-0.3 - sin(atan2(v - 0.1, n - 0.04) * 26), m); };
/** The jowls, to lay plates on the cheeks. */
const jowl = (x, v, n) => egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58);
/** Something round about an axis from a towards u: [how far along, how far out]. */
const AT = [0, 0];
const along = (x, v, n, a, u) => { const p = x - a[0], q = v - a[1], r = n - a[2], t = p * u[0] + q * u[1] + r * u[2]; AT[0] = t; AT[1] = sqrt(max(p * p + q * q + r * r - t * t, 0)); return AT; };
const unit = (a) => { const l = hypot(...a); return a.map((c) => c / l); };

// Speed Demon: racing goggles with orange glass under a thick rope, spikes over the crown, and two horns that end in
// exhaust pipes. A black dog with a sour lip.
const SD_LENS = [0.17, 0.27, 0.52, 0.29, 0.68, 0.16, 0.66, 0.0, 0.52, -0.1, 0.34, -0.06, 0.22, 0.08];
const SD_HORN = supple([0.68, 0.38, 0.3, 0.17, 0.56, 0.58, 0.46, 0.18, 0.44, 0.78, 0.52, 0.15, 0.54, 0.92, 0.54, 0.12], 4);
const SD_A = [0.54, 0.92, 0.54], SD_U = unit([0.72, 0.6, 0.34]);
const SD_SPIKES = [[0, 0.62, 0.64, 0, 0.72, 0.98], [0, 0.82, 0.5, 0, 1.0, 0.82], [0, 0.96, 0.28, 0, 1.22, 0.5], [0.27, 0.92, 0.26, 0.29, 1.2, 0.42], [0.74, 0.34, 0.3, 0.93, 0.44, 0.46]];
const speeddemon = (x, v, n, ax, h) => {
  if (v > 0.3 && h > 0.03) paint(-1, GEAR);
  cupRibs(v, n, ax, TRIM);
  if (n > 0.2 && v < -0.8) { const p = ax - 0.34, q = v + 0.95; paint(max(min(abs(p), abs(p * 0.5 + q * 0.866), abs(p * 0.5 - q * 0.866)) - 0.018, hypot(p, q) - 0.12), TOOTH); }
  if (n > 0.4 && v < -0.3) add(egg(x - 0.03, v + 0.53, n - 0.67, 0.17, 0.05, 0.13), TONGUE);
  if (v > 0.2 && h < 1.1) {
    // A crumbly cap, the rope round its edge, gold cords and spikes.
    const edge = 0.5 - 0.22 * ax * ax;
    if (h < 0.35) {
      add(smax(h - 0.07 - 0.02 * sin(x * 24 + 2 * sin(v * 17)) * sin(v * 26 + 2 * sin(x * 13)), edge - v, 0.05) * 0.8, HAIR);
      add((hypot(v - edge, h - 0.09) - 0.07 - 0.02 * sin(x * 46 + (v - edge) * 26)) * 0.75, TOOTH);
      add((limb(ax, v, h, 0.21, 0.54, 0.1, 0.2, 0.98, 0.08, 0.04) - 0.012 * sin(v * 60)) * 0.8 + max(0, -0.1 - n) * 0.5, TRIM);
    }
    if (ax < 0.45 || v < 0.6) for (const s of SD_SPIKES) if (hypot(ax - s[3], v - s[4], n - s[5]) < dist() + 0.45) add(limb(ax, v, n, ...s, 0.12, 0.012) * 0.93, GEAR);
    add(wave(ax, v, n, SD_HORN), HORN);
    const [t, r] = along(ax, v, n, SD_A, SD_U);
    add(smax(r - 0.15, abs(t - 0.04) - 0.05, 0.04), TRIM);
    add(smax(r - 0.125, abs(t - 0.2) - 0.17, 0.02), EXTRA);
    add(smax(r - 0.15, abs(t - 0.36) - 0.045, 0.03), TOOTH);
    if (r < 0.2) carve(max(r - 0.1, 0.25 - t), 0.02, EXTRA);
  }
  if (h > 0.45 || v > 0.6 || v < -0.45 || n < 0) return;
  // The goggles: leather, two fat rims, the glass, and a clasp between them.
  const d = poly(ax, v, SD_LENS) - 0.04;
  add(plate(min(d - 0.12, smax(abs(v - 0.2) - 0.1, 0.5 - ax, 0.03)), h, -0.05, 0.07), MARK);
  add(hypot(max(abs(d - 0.02) - 0.02, 0), h - 0.12) - 0.05, TOOTH);
  add(plate(d, h, -0.05, 0.1), GEM);
  add(plate(rect(x, v - 0.26, 0.055, 0.12, 0.02), h, 0, 0.14), GEAR);
  paint(max(hypot(x, abs(v - 0.26) - 0.05) - 0.022, h - 0.2), EXTRA);
  // An orange lamp on the left cheek.
  const j = jowl(x, v, n), l = hypot(x + 0.53, v + 0.27);
  add(plate(l - 0.12, j, -0.05, 0.08), GEAR);
  add(egg(x + 0.53, v + 0.27, j - 0.07, 0.075, 0.075, 0.06), GEM);
};

// Neon Rising: a white helmet with one large golden frame for both eyes. A teal pyramid stands in the left of it, the right
// is a porthole with a teal cross. Knobs, pills and a key with an X stick out at the temples, and there is one horn.
const NR_FRAME = [-0.4, 0.36, 0.12, 0.36, 0.22, 0.58, 0.54, 0.6, 0.73, 0.42, 0.75, 0.04, 0.6, -0.12, 0.36, -0.1, 0.2, 0.06, -0.4, 0.06];
const NR_CHEEK = [0.92, -0.08, 0.7, -0.2, 0.56, -0.2, 0.42, -0.52, 0.52, -0.62, 0.92, -0.42];
const NR_RIDGE = [-0.4, 0.38, 0.1, 0.38, 0.2, 0.6, 0.24, 1.3, -0.4, 1.3];
const NR_CLAW = supple([0.62, -0.62, 0.36, 0.05, 0.84, -0.6, 0.34, 0.06, 0.98, -0.5, 0.3, 0.045, 0.98, -0.38, 0.3, 0.015]);
const neonrising = (x, v, n, ax, h) => {
  if (v > 0.35 && h > 0.05 && ax > 0.4) { const t = poly(ax, v, EARS); paint(t - 0.05, MARK); paint(max(t + 0.08, -n), GEM); }
  if (v > 0.28 && v < 0.6 && ax > 0.86) paint(max(abs(ax * 0.6 + v - 1.0) - 0.05), TONGUE);
  paint(onCup(v, n, ax, 0.34, 0.27), MARK); paint(max(onCup(v, n, ax, 0.27), abs(n - 0.04) - 0.03), HAIR);
  if (v < -0.4 && ax > 0.5) { paint(max(jowl(x, v, n) - 0.4, hypot(ax - 0.72, v + 0.85) - 0.13), TONGUE); add(wave(ax, v, n, NR_CLAW), EXTRA); }
  if (n > 0 && v < 0.05 && ax > 0.3) {
    const j = jowl(x, v, n), c = poly(ax, v, NR_CHEEK);
    add(plate(c, j, -0.05, 0.07), GEAR); if (j < 0.12) paint(abs(c + 0.02) - 0.028, TRIM);
    const s = line(ax, v, 0.62, -0.42, 0.78, -0.36, 0);
    if (j < 0.12) { paint(abs(s - 0.07) - 0.012, MARK); paint(s - 0.025, TONGUE); }
  }
  if (v < -0.3) return;
  if (h < 0.5) {
    const d = poly(ax, v, NR_FRAME);
    // The helmet, with a thick ridge over the middle and a black glass in it.
    add(smax(h - 0.09, max(0.1 - v - 0.35 * smooth(0.6, 0.85, ax), -0.6 * (d + 0.06)), 0.04), GEAR);
    if (h < 0.12 && v > 0.55) { paint(abs(x - 0.36) - 0.045, TONGUE); paint(abs(ax - 0.27) - 0.02, HAIR); }
    add(plate(poly(ax, v, NR_RIDGE), h, 0, 0.2, 0.06), GEAR);
    const g = disc(x, v - 0.8, 0.11, 0.2); if (h > 0.12) { paint(g, VISOR); paint(max(abs(x) * 1.2 - (v - 0.44), v - 0.5), MARK); } carve(max(abs(g - 0.02) - 0.014, 0.14 - h), 0.03);
    // The window.
    if (n > 0.1) {
      add(plate(d, h, 0, 0.1), VISOR);
      if (d < 0) {
        const p = max(abs(x + 0.45) * 2.3 + v - 0.52, 0.0 - v) * 0.45;
        if (x < 0.1 && x > -0.34) paint(max(sin(v * 62) * 0.05, abs(v - 0.21) - 0.14), TONGUE);
        paint(max(abs(x - 0.02) - 0.02), TONGUE); paint(abs(x - 0.1) - 0.02, GEM);
        add((max(p, h - 0.17 - p * 0.3) + 0.012 * sin(v * 75)) * 0.75, GEM);
        const a = x - 0.45, b = v - 0.16, r = hypot(a, b);
        paint(r - 0.2, LID); paint(max(min(abs(a), abs(b)) - 0.035, r - 0.1), GEM);
        add(hypot(r - 0.2, h - 0.12) - 0.05, HAIR);
      }
      add((hypot(max(abs(d) - 0.025, 0), max(abs(h - 0.12) - 0.05, 0)) - 0.03), TRIM);
    }
  }
  // What sticks out.
  if (v > 0.15) {
    add(limb(x, v, n, -0.42, 0.76, 0.34, -0.46, 1.2, 0.42, 0.15, 0.04), HORN);
    if (x < 0) {
      add(ball(x + 0.76, v - 0.7, n - 0.34, 0.12), EXTRA); add(ball(x + 0.9, v - 0.54, n - 0.36, 0.115), TONGUE);
      add(limb(x, v, n, -1.1, 0.37, 0.4, -0.84, 0.36, 0.44, 0.075), GEM);
    } else {
      add(limb(x, v, n, 0.52, 0.74, 0.5, 0.78, 0.78, 0.36, 0.12, 0.1) - 0.02 * sin(x * 50), EXTRA);
      add(egg(x - 0.86, v - 0.6, n - 0.42, 0.15, 0.09, 0.1), TONGUE); add(egg(x - 0.94, v - 0.46, n - 0.42, 0.16, 0.075, 0.1), GEM);
      const p = x - 0.92, q = v - 0.24, s = rect(p, q, 0.15, 0.14, 0.03);
      add(smax(s, abs(n - 0.4) - 0.09, 0.02), MARK); add(smax(abs(s) - 0.02, abs(n - 0.42) - 0.1, 0.02), TRIM);
      add(max(min(abs(p + q), abs(p - q)) * 0.707 - 0.03, hypot(p, q) - 0.13, abs(n - 0.44) - 0.09), GEM);
    }
  }
};

// SM1LE: a clear bag full of yellow smileys pulled over the head and tied at the top left, with a SALE tag that hangs down
// over the eye. A black band with white letters runs over the right side.
const BAG = [0.88, 0.8, 0.78];
const bag = (x, v, n) => egg(x, v - 0.13, n - 0.02, ...BAG);
const smiley = (cx, cv, r, turn, m, back = 1) => {
  const n = 0.02 + back * BAG[2] * sqrt(max(1 - (cx / BAG[0]) ** 2 - ((cv - 0.13) / BAG[1]) ** 2, 0)), N = unit([cx / BAG[0] ** 2, (cv - 0.13) / BAG[1] ** 2, (n - 0.02) / BAG[2] ** 2]);
  const U = unit([N[2], 0, -N[0]]), W = [N[1] * U[2] - N[2] * U[1], N[2] * U[0] - N[0] * U[2], N[0] * U[1] - N[1] * U[0]], c = cos(turn), s = sin(turn);
  return { c: [cx, cv, n], r, m, N, U: U.map((u, i) => u * c + W[i] * s), W: W.map((w, i) => w * c - U[i] * s) };
};
const SMILEYS = [
  smiley(-0.45, 0.04, 0.38, 0.2, GEAR), smiley(0.47, 0.08, 0.38, -0.25, GEAR), smiley(0.05, 0.5, 0.36, -0.3, GEAR), smiley(0.0, 0.13, 0.15, 0.4, HORN), smiley(-0.36, 0.6, 0.18, 0.5, GEAR), smiley(0.62, 0.52, 0.17, 0.6, GEAR),
  smiley(-0.74, 0.34, 0.16, 1, GEAR), smiley(0.78, 0.3, 0.14, 1, HORN), smiley(0.7, 0.46, 0.22, 1, GEAR, -1), smiley(-0.6, 0.5, 0.26, -1, GEAR, -1), smiley(0.05, 0.62, 0.3, 0.3, GEAR, -1), smiley(-0.8, 0.1, 0.12, 0, GEM),
];
const SALE = [[-0.3, [0.05, 0.1, -0.03, 0.1, -0.055, 0.05, -0.03, 0.005, 0.03, -0.005, 0.055, -0.05, 0.03, -0.1, -0.05, -0.1]], [-0.1, [-0.065, -0.11, 0, 0.11, 0.065, -0.11]], [-0.1, [-0.04, -0.035, 0.04, -0.035]], [0.09, [-0.045, 0.11, -0.045, -0.105, 0.05, -0.105]], [0.27, [0.05, 0.105, -0.045, 0.105, -0.045, -0.105, 0.05, -0.105]], [0.27, [-0.045, 0, 0.035, 0]]];
const TC = cos(0.24), TS = sin(0.24);
const sm1le = (x, v, n, ax, h) => {
  if (v > 0.4 && h > 0.05 && ax > 0.4) paint(max(poly(ax, v, EARS) + 0.08, -n), LID);
  paint(onCup(v, n, ax, 0.28, 0.2), TRIM);
  // Under the muzzle a pale lip, and the mouth open beside it.
  if (n > 0.3 && v < -0.3) { carve(egg(x - 0.2, v + 0.52, n - 0.7, 0.16, 0.08, 0.16), 0.03, MARK); melt(egg(x - 0.02 + 0.3 * (v + 0.5), v + 0.52, n - 0.62, 0.17, 0.085, 0.17), 0.03, TONGUE); }
  if (v < -0.4) return;
  const g = bag(x, v, n) + max(0, -0.3 - n) * 0.8;
  if (g < 0.5) {
    add(smax(g, (0.02 - v - 0.1 * smooth(0.3, 0.6, ax)) * 0.8, 0.05), VISOR);
    for (const s of SMILEYS) {
      const a = x - s.c[0], b = v - s.c[1], c = n - s.c[2];
      if (hypot(a, b, c) > s.r + 0.3) continue;
      const p = (a * s.U[0] + b * s.U[1] + c * s.U[2]) / s.r, q = (a * s.W[0] + b * s.W[1] + c * s.W[2]) / s.r, w = a * s.N[0] + b * s.N[1] + c * s.N[2], d = egg(p * s.r, q * s.r, w + 0.04 + s.r * 0.12, s.r, s.r, 0.1 + s.r * 0.22);
      if (d >= dist()) continue;
      add(d, s.m);
      if (d < 0.05 && s.r > 0.13 && w > -0.15) paint(min(disc(abs(p) - 0.27, q - 0.26, 0.11, 0.2), max(abs(hypot(p, q - 0.05) - 0.56) - 0.055, q + 0.12)), MARK);
    }
    // The band.
    const t = hypot(x + 0.1, v - 0.12), w = atan2(v - 0.12, x + 0.1), e = max(abs(t - 0.69) - 0.085, (0.42 - w) * 0.7, (w - 1.62) * 0.7, 0.02 - n);
    add(smax(e, abs(g - 0.03) - 0.05, 0.02) * 0.9, MARK);
    if (g > 0.03 && g < 0.12) paint(max(abs(t - 0.69) - 0.04, (sin(w * 40) + sin(w * 63 + 1)) * 0.03, e + 0.04), TOOTH);
  }
  if (x > 0.2) return;
  // The end of the bag, its string and the tag.
  if (v > 0.5) {
    const [t, r] = along(x, v, n, [-0.5, 0.78, 0.42], unit([-0.42, 0.8, 0.3])), a = atan2(n - 0.42, x + 0.5);
    add(smax(r - 0.09 - 0.34 * smooth(0.05, 0.3, t) * (0.62 + 0.1 * sin(a * 7)), abs(t - 0.18) - 0.2, 0.08) * 0.65, HAIR);
    add(hypot(r - 0.09, t - 0.04) - 0.035, TRIM);
    add(limb(x, v, n, -0.5, 0.74, 0.54, -0.51, 0.58, 0.72, 0.03), TRIM);
  }
  const a = x + 0.41, b = v - 0.2, p = a * TC + b * TS, q = b * TC - a * TS, f = (n - 0.91 + 0.38 * (v - 0.05)) * 0.93;
  add(smax(rect(p, q, 0.165, 0.42, 0.02), abs(f) - 0.03, 0.015), TOOTH);
  if (abs(f) < 0.06 && abs(p) < 0.2 && abs(q) < 0.45) for (const [o, s] of SALE) for (let i = 0; i < s.length - 2; i += 2) paint(line(q - o - 0.01, -p, s[i], s[i + 1], s[i + 2], s[i + 3], 0.024), MARK);
};

// GL4SS: a bull in steel. Two horns as thick as an arm stand in wide rings, each with a black hollow in its shell and a thin tip
// that hooks inwards. Between them a pale shield with three slanting slots comes down to a point between a dark pane and a red
// lamp in a square silver frame. Hair and cables hang at the left cheek, and two dark tusks curve up from the chin.
const GL_HORN = supple([0.52, 0.42, 0.36, 0.28, 0.62, 0.58, 0.54, 0.28, 0.81, 0.74, 0.57, 0.24, 0.93, 0.9, 0.52, 0.15, 0.92, 1.05, 0.48, 0.08, 0.81, 1.15, 0.46, 0.038, 0.68, 1.16, 0.45, 0.012], 4);
const GL_TUSK = supple([0.38, -0.82, 0.42, 0.07, 0.58, -0.72, 0.54, 0.12, 0.66, -0.52, 0.58, 0.11, 0.5, -0.28, 0.7, 0.012], 5);
const GL_BROW = [-0.4, -0.1, 0.04, -0.1, 0.2, 0.14, 0.3, 0.42, 0.42, 0.74, 0.5, 1.1, -0.4, 1.2];
const GL_SIDE = [0.24, 0.1, 0.56, 0.24, 0.92, 0.2, 0.92, 0.7, 0.46, 0.96, 0.34, 0.4];
const GL_LOCKS = [[-0.3, -0.06, 0.05, 0.05, -0.56, -0.14, 0.07, 0.075, -0.86, -0.4, 0.0, 0.03], [-0.44, 0.06, 0.04, 0.05, -0.72, -0.02, 0.07, 0.07, -0.92, -0.22, 0.0, 0.03], [-0.32, -0.16, 0.04, 0.04, -0.5, -0.3, 0.06, 0.065, -0.72, -0.56, 0.02, 0.03]].map((t) => supple(t));
const GL_WIRES = [[-0.4, -0.04, 0.09, 0.024, -0.64, -0.16, 0.14, 0.024, -0.8, -0.44, 0.06, 0.024], [-0.56, 0.04, 0.08, 0.024, -0.78, -0.08, 0.13, 0.024, -0.9, -0.34, 0.06, 0.024]].map((t) => supple(t));
const GL_A = [0.52, 0.42, 0.38], GL_U = unit([0.42, 0.5, 0.5]);
const gl4ss = (x, v, n, ax, h) => {
  if (v < -0.6) { paint(max(rect(ax - 0.7, v + 0.86, 0.1, 0.06, 0.02), 0.1 - n), GEM); paint(max(abs(ax - 0.34) - 0.2, 0.2 - n, sin(ax * 62) * 0.05 + 0.015, v + 0.8), MARK); }
  if (v < 0 && n > 0.1) add(wave(ax, v, n, GL_TUSK), HORN);
  if (x < -0.1 && v < 0.2 && v > -0.7) { const j = smin(h, jowl(x, v, n), 0.1); if (j < 0.3) { for (const s of GL_LOCKS) melt(wave(x, v, j, s, 0.05), 0.03, HAIR); for (const s of GL_WIRES) add(wave(x, v, j, s, 0.05), TRIM); } }
  if (h < 0.5 && v > -0.2) {
    add(smax(h - 0.03, 0.18 - v, 0.04), HAIR);
    add(plate(poly(ax, v, GL_SIDE), h, -0.05, 0.08, 0.04), GEAR);
    if (h < 0.12 && ax > 0.8) paint(max(line(v, n, 0.36, -0.2, 0.52, -0.02, 0.035), 0.8 - ax), MARK);
    const b = poly(ax, v, GL_BROW);
    add(plate(b, h, -0.05, 0.17, 0.05), GEAR);
    if (b < 0.05) for (let i = -1; i < 2; i++) carve(max(line(x, v, i * 0.15 - 0.05, 0.4 - 0.03 * i, i * 0.15 + 0.06, 0.72, 0.036), 0.06 - h), 0.02, MARK);
    if (n > 0.3) {
      // The pane on the left and the lamp on the right, both in square silver frames.
      const c = cos(0.35), k = sin(0.35), p = x + 0.37, q = v - 0.02, a = p * c - q * k, e = q * c + p * k, r = rect(a, e, 0.15, 0.13, 0.02);
      add(plate(r, h, -0.1, 0.12), MARK);
      add(plate(abs(r) - 0.03, h, -0.1, 0.19, 0.02), TRIM);
      if (h < 0.15) paint(max(min(abs(a + 0.03), abs(e)) - 0.014, r), TRIM);
      const o = x - 0.4, u = v - 0.02, w = o * 0.97 + u * 0.24, z = u * 0.97 - o * 0.24, f = rect(w, z, 0.16, 0.135, 0.02);
      add(plate(f, h, -0.1, 0.07), MARK);
      add(plate(abs(f) - 0.034, h, -0.1, 0.19, 0.02), TRIM);
      add(ball(w, z, h - 0.08, 0.12), GEM);
    }
  }
  if (v > 0 && ax > 0.1) {
    const d = wave(ax, v, n, GL_HORN);
    add(d, HORN);
    if (d < 0.1 && n > 0.4) { const p = ax - 0.725, q = v - 0.73, w = disc(p * 0.72 + q * 0.7, q * 0.72 - p * 0.7, 0.235, 0.13); paint(abs(w) - 0.025, TRIM); carve(max(w, -0.12 - d), 0.03, MARK); }
    const [t, r] = along(ax, v, n, GL_A, GL_U);
    add(hypot(r - 0.29, t - 0.05) - 0.06, EXTRA);
    add(hypot(r - 0.285, max(abs(t - 0.15) - 0.03, 0)) - 0.045, TRIM);
  }
};

// Oculus Flesh and Oculus Ash: a head that bursts with eyeballs under strings of flesh: a great blue one at the top left, a
// smaller one at the right, a red one where the right eye was, more on the cheek and the shoulder. The lip is drawn up from the teeth.
const orb = (x, y, z, r, dir, iris, pupil, m) => { const u = unit(dir); return { x, y, z, r, i: [x + u[0] * r, y + u[1] * r, z + u[2] * r], iris, pupil, m }; };
const ORBS = [
  orb(-0.42, 0.52, 0.36, 0.34, [0.0, 0.36, 1], 0.16, 0.075, IRIS), orb(0.45, 0.1, 0.46, 0.32, [-0.28, -0.12, 1], 0.17, 0.07, GEM),
  orb(0.4, 0.78, 0.34, 0.19, [0.1, 0.3, 1], 0.1, 0.045, IRIS), orb(-0.47, -0.45, 0.55, 0.14, [-0.1, 0, 1], 0.065, 0.03, GEM), orb(0.76, -0.68, 0.14, 0.23, [0.5, 0.1, 1], 0.1, 0.045, EXTRA),
];
const OC_STRANDS = [
  [0.0, 1.0, 0.02, 0.06, -0.06, 0.72, 0.06, 0.05, -0.02, 0.42, 0.06, 0.045, -0.1, 0.2, 0.06, 0.03], [0.1, 0.98, 0.02, 0.05, 0.14, 0.7, 0.06, 0.045, 0.06, 0.46, 0.08, 0.045, 0.12, 0.26, 0.06, 0.03],
  [-0.06, 0.66, 0.05, 0.04, 0.08, 0.56, 0.08, 0.04, 0.3, 0.52, 0.1, 0.045, 0.62, 0.5, 0.06, 0.05, 0.8, 0.36, 0.04, 0.03], [-0.02, 0.34, 0.06, 0.04, -0.22, 0.2, 0.12, 0.05, -0.5, 0.14, 0.1, 0.055, -0.78, 0.2, 0.05, 0.04],
  [-0.08, 0.84, 0.05, 0.045, -0.24, 0.92, 0.06, 0.05, -0.5, 0.88, 0.06, 0.045, -0.76, 0.66, 0.06, 0.045, -0.82, 0.4, 0.05, 0.03], [0.18, 0.92, 0.05, 0.045, 0.2, 0.7, 0.12, 0.05, 0.36, 0.58, 0.12, 0.045, 0.58, 0.64, 0.1, 0.04, 0.64, 0.82, 0.04, 0.03],
  [0.74, -0.02, 0.06, 0.04, 0.72, -0.18, 0.08, 0.05, 0.5, -0.3, 0.1, 0.05, 0.3, -0.22, 0.12, 0.03],
  [0.02, 0.9, 0.05, 0.04, -0.12, 0.6, 0.07, 0.04, -0.12, 0.36, 0.07, 0.04, 0.02, 0.12, 0.06, 0.03], [0.1, 0.4, 0.07, 0.035, 0.3, 0.42, 0.12, 0.04, 0.6, 0.42, 0.1, 0.045, 0.8, 0.2, 0.04, 0.03],
  [-0.74, 0.02, 0.05, 0.05, -0.6, 0.06, 0.09, 0.05, -0.3, 0.03, 0.1, 0.045, -0.14, 0.12, 0.07, 0.03], [-0.8, -0.1, 0.03, 0.04, -0.6, -0.04, 0.08, 0.045, -0.36, -0.08, 0.08, 0.03],
].map((t) => supple(t, 2));
const OC_HORN = [supple([-0.76, 0.2, 0.3, 0.12, -0.92, 0.26, 0.4, 0.09, -0.98, 0.4, 0.46, 0.055, -0.9, 0.54, 0.48, 0.012]), supple([0.72, 0.44, 0.34, 0.12, 0.92, 0.46, 0.44, 0.09, 1.0, 0.6, 0.48, 0.055, 0.92, 0.76, 0.5, 0.012])];
const oculus = (x, v, n, ax, h) => {
  if (v > 0.4 && h > 0.05 && ax > 0.4) paint(max(poly(ax, v, EARS) + 0.09, -n), EXTRA);
  paint(onCup(v, n, ax, 0.25), EXTRA); paint(max(onCup(v, n, ax, 0.22), abs(n - 0.04) - 0.025), MARK);
  if (v < 0 && n > 0.25) {
    // The drawn lip and the teeth.
    carve(egg(x, v + 0.53, n - 0.72, 0.31, 0.14, 0.2), 0.04, MARK);
    const t = v + 0.47 + 1.0 * x * x;
    add(egg(every(x, 5, 0.105), t, n - 0.62, 0.052, 0.075, 0.06), TOOTH);
    add(egg(every(x, 4, 0.1), v + 0.62 + 0.4 * x * x, n - 0.6, 0.048, 0.05, 0.05), TOOTH);
    const c = ax - 0.19, e = v + 0.34; melt(egg(c * 0.87 + e * 0.5, e * 0.87 - c * 0.5, n - 0.66, 0.155, 0.225, 0.2), 0.05, MUZZLE);
    add(limb(x, v, n, 0.38, -0.68, 0.6, 0.45, -0.42, 0.76, 0.07, 0.015), HORN); add(limb(x, v, n, 0.55, -0.6, 0.5, 0.6, -0.38, 0.66, 0.06, 0.015), HORN);
  }
  if (v > -0.35 && h < 0.4) {
    melt(smax(h - 0.04, 0.12 - v - 0.4 * smooth(0.3, 0.6, ax), 0.08), 0.06, GEAR);
    if (h < 0.3) for (const s of OC_STRANDS) if (sqrt((x - s.mid[0]) ** 2 + (v - s.mid[1]) ** 2 + (h - s.mid[2]) ** 2) - s.r < min(dist(), 0.1)) melt(tube(x, v, h, s), 0.03, HAIR);
  }
  for (const o of ORBS) {
    const p = x - o.x, q = v - o.y, w = n - o.z, d = sqrt(p * p + q * q + w * w) - o.r;
    if (d > min(0.3, dist() + 0.18) || w < -o.r * 0.6) continue;
    // Lids lie round it in rolls.
    const r = hypot(p, q);
    melt(hypot(r - o.r * 1.04, w - o.r * 0.3) - o.r * 0.17, 0.03, HAIR);
    if (o.r > 0.25) melt(hypot(r - o.r * 1.33, w - o.r * 0.0) - o.r * 0.13, 0.02, HAIR);
    add(d, EYE);
    if (d > 0.05) continue;
    const i = hypot(x - o.i[0], v - o.i[1], n - o.i[2]);
    if (o.r > 0.25) paint(max(abs(sin(atan2(q, p) * 4.5 + 2 * sin(i * 14))) * i - 0.022, o.iris + 0.03 - i), EXTRA);
    paint(i - o.iris, o.m); paint(i - o.pupil, MARK); paint(hypot(x - o.i[0] + o.iris * 0.4, v - o.i[1] - o.iris * 0.4) - o.iris * 0.24, d < 0.03 && w > 0 ? TOOTH : EYE);
  }
  // A ribbed cord over the left eye, and the horns.
  if (x < 0 && n > 0.2) add((limb(x, v, h, -0.16, 0.08, 0.2, -0.7, -0.16, 0.1, 0.05) - 0.014 * sin(x * 75)) * 0.8, TRIM);
  add(wave(x, v, n, OC_HORN[x < 0 ? 0 : 1]), HORN);
};

// Gravjack: a pointed black hood with green piping. In it a zip parts two faces: a grey dog with a red eye and a brown
// muzzle, and something smooth and green. A striped spike is tied over the right edge with grey rings.
const GJ_OUT = [-0.06, 1.2, 0.36, 0.96, 0.8, 0.62, 1.0, 0.2, 0.86, -0.34, 0.5, -0.72, 0, -0.84, -0.5, -0.72, -0.86, -0.34, -1.0, 0.2, -0.8, 0.56, -0.44, 0.92];
const GJ_IN = [-0.06, 0.94, 0.26, 0.76, 0.62, 0.48, 0.8, 0.14, 0.64, -0.3, 0.34, -0.52, 0, -0.58, -0.34, -0.52, -0.64, -0.3, -0.8, 0.14, -0.62, 0.42, -0.36, 0.72];
const GJ_FLEW = supple([0.05, -0.22, 0.74, 0.13, 0.19, -0.25, 0.72, 0.15, 0.31, -0.38, 0.63, 0.13, 0.34, -0.54, 0.56, 0.08]);
const GJ_ZIP = supple([-0.02, 0.74, 0.06, 0.05, 0.06, 0.4, 0.08, 0.05, 0.2, 0.1, 0.1, 0.05, 0.32, -0.2, 0.12, 0.05, 0.36, -0.56, 0.12, 0.05]);
const GJ_A = [0.04, 0.88, 0.62], GJ_B = [0.84, 0.26, 0.74], GJ_L = hypot(0.8, 0.62, 0.12), GJ_U = unit([0.8, -0.62, 0.12]);
const gravjack = (x, v, n, ax, h) => {
  if (v > 0.35 && h > 0.05 && ax > 0.4) { const t = poly(ax, v, EARS); paint(max(abs(t + 0.05) - 0.02, -n), TRIM); paint(max(t + 0.12, -n, sin(v * 26) * 0.05), TRIM); }
  if (ax > 1) { const p = abs(n - 0.04) - 0.15, q = v - 0.1; paint(max(abs(q) - 0.1 + p * 0.6, abs(p) - 0.07, 1 - ax), IRIS); paint(max(onCup(v, n, ax, 0.28), abs(n - 0.04) - 0.02), MARK); }
  if (v < -0.55) {
    if (n > 0 && x > 0.6) paint(max(rect(x - 0.82, v + 0.93, 0.12, 0.1), 0.02 - min(abs(x - 0.82), abs(v + 0.93))), IRIS);
    if (n > 0) paint(min(disc(ax - 0.76, v + 0.72, 0.13, 0.12), disc(ax - 0.34, v + 0.96, 0.09, 0.08)), TRIM);
    for (let i = 0; i < 2; i++) add(limb(x, v, n, 0.66, -0.6 - i * 0.13, 0.42, 0.98, -0.52 - i * 0.13, 0.26, 0.06, 0.05), TRIM);
  }
  const f = smin(h, jowl(x, v, n), 0.12);
  if (f > 0.7) return;
  const out = poly(x, v, GJ_OUT), inn = poly(x, v, GJ_IN);
  if (n > 0.1 && inn < 0.1) {
    // The dog's muzzle, long and drooping, and the green face behind the zip.
    const m = abs(x + 0.15);
    melt(tube(m, v, n, GJ_FLEW), 0.04, MUZZLE); carve(max(m - 0.012, v + 0.2, -0.42 - v, -dist() - 0.05), 0.04);
    add(egg(x + 0.15, v + 0.13 - 0.2 * m, n - 0.82, 0.16, 0.09, 0.09), NOSE);
    const zx = 0.04 + 0.3 * smooth(0.4, -0.35, v);
    if (x > zx) { add(max(f - 0.07, zx - x), EXTRA); add(limb(x, v, n, 0.36, 0.28, 0.56, 0.52, -0.1, 0.62, 0.11, 0.23), GEM); paint(max(hypot(abs(x - 0.5) - 0.07, v + 0.17) - 0.03, 0.6 - n), MARK); }
    add((tube(x, v, f, GJ_ZIP) - 0.012 * sin(v * 80)) * 0.85, TRIM);
  }
  const up = 0.3 + 0.1 * smooth(0.5, 1.0, v) - 0.08 * smooth(-0.3, -0.7, v);
  add(plate(max(out, -inn), f, -0.1, up, 0.06) * 0.85, GEAR);
  if (f > up - 0.06 && f < up + 0.05) { paint(abs(inn - 0.05) - 0.014, HAIR); if (v > 0.1) { paint(abs(inn - 0.12) - 0.018, TRIM); paint(abs(inn - 0.2) - 0.012, TRIM); } }
  if (v < 0 && f < 0.3) add((hypot(out - 0.05, f - 0.06) - 0.075 - 0.018 * sin(atan2(v + 0.1, x) * 46)) * 0.75, HAIR);
  // The spike.
  const [t, r] = along(x, v, n, GJ_A, GJ_U);
  if (r < 0.5) {
    add(limb(x, v, n, ...GJ_A, ...GJ_B, 0.2, 0.02), HORN);
    if (r - 0.2 < 0.02 && t > 0 && dist() > r - 0.215 + 0.18 * t / GJ_L) paint(sin(atan2(n - 0.72, x * 0.6 + v * 0.8 - 0.7) * 6) * 0.05, TRIM);
    for (const k of [0.3, 0.52]) add(hypot(r - 0.21 + 0.18 * k, t - k * GJ_L) - 0.05, TOOTH);
  }
};

export const COSTUMES = {
  speeddemon: costume('Speed Demon', dog(speeddemon, { eyes: false, wrinkles: false })),
  neonrising: costume('Neon Rising', dog(neonrising, { eyes: false, wrinkles: false })),
  sm1le: costume('SM1LE', dog(sm1le, { eyes: false, wrinkles: false, smile: false })),
  gl4ss: costume('GL4SS', dog(gl4ss, { ears: false, eyes: false, wrinkles: false })),
  oculusflesh: costume(['Oculus Flesh', 'Oculus Ash'], dog(oculus, { eyes: false, wrinkles: false, smile: false, muzzle: false })),
  gravjack: costume('Gravjack', dog(gravjack, { muzzle: false, nose: false, smile: false, eyes: { one: -1, at: 0.4, up: 0.06, r: 0.12, deep: 0.58, open: 0.2, slant: 0.5, pupil: 0.11, lid: 0.05 } })),
};
