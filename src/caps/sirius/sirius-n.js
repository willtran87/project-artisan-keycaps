// Costumes of Artkey's Sirius, group n: see sirius.js for the dog under them.

import {
  costume, dog, plate, FUR, MUZZLE, NOSE, PAD, SUIT, COLLAR, EYE, IRIS, LID, VISOR, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, clamp, smax, smooth, ball, disc, rect, poly, line, egg, box, limb, tube } from '../../render/sdf.js';
import { every } from '../parts.js';
import { supple, wave } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, asin, sign, round, PI } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** What sits on the outer side of the ear cups: a disc, or with r0 a ring. */
const onCup = (v, n, ax, r1, r0 = 0) => { const r = hypot(v - 0.1, n - 0.04); return max(r - r1, r0 - r, 1.0 - ax); };

/** The ball of the jowls, and how far out on it a place is (1 is the edge). */
const jowl = (x, v, n) => egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58);
const out = (x, v) => hypot(x / 0.85, (v + 0.37) / 0.6);

/** The front of the ears, as a distance in x and v. */
const EAR = [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3];

/** A place o with a direction u of its own, for hats, lenses and bottles. `onto` gives T along u, P across, Q to the front (or down). */
const axis = (o, u) => {
  const l = hypot(...u), [a, b, c] = u.map((k) => k / l), k = hypot(1 - a * a, a * b, a * c), p = [(1 - a * a) / k, -a * b / k, -a * c / k];
  return [...o, a, b, c, ...p, p[1] * c - p[2] * b, p[2] * a - p[0] * c, p[0] * b - p[1] * a];
};
let P = 0, Q = 0, T = 0;
const onto = (f, x, v, n) => { const a = x - f[0], b = v - f[1], c = n - f[2]; T = a * f[3] + b * f[4] + c * f[5]; P = a * f[6] + b * f[7] + c * f[8]; Q = a * f[9] + b * f[10] + c * f[11]; return hypot(a, b, c); };

/** A feather, a leaf: a flat egg from one point to another, W wide to each side and T thick. */
const blade = (x0, v0, n0, x1, v1, n1, W, thick) => { const L = hypot(x1 - x0, v1 - v0, n1 - n0); return [(x0 + x1) / 2, (v0 + v1) / 2, (n0 + n1) / 2, (x1 - x0) / L, (v1 - v0) / L, (n1 - n0) / L, L / 2, W, thick, hypot(x1 - x0, v1 - v0) / L]; };
let EDGE = 0;
const feather = (x, v, n, b) => {
  const p = x - b[0], q = v - b[1], m = n - b[2];
  if (hypot(p, q, m) - b[6] - 0.05 > dist()) return 9;
  const s = p * b[3] + q * b[4] + m * b[5], w = (p * b[4] - q * b[3]) / b[9], u = (m - b[5] * s) / b[9];
  EDGE = abs(w) / b[7];
  // Fuller towards its tip.
  return egg(w * (1.15 - 0.25 * s / b[6]), s, u, b[7], b[6], b[8]) * 0.9;
};

/** Nothing is worn higher than `top` above the forehead: farther off, the costume need not be worked out. */
const near = (wear, top = 0.65) => (x, v, n, ax, h) => { if (h > top + 0.15) add(h - top, GEAR); else wear(x, v, n, ax, h); };

/** Paint counts only on the surface. */
const close = () => dist() < 0.06;

/** A leaf with five points, R big. */
const MAPLE = [-0.02, 1.05, 0.02, 1.05, 0.2, 0.55, 0.46, 0.74, 0.42, 0.36, 1.05, 0.44, 0.72, 0.06, 0.84, -0.14, 0.32, -0.3, 0.06, -0.3, 0.09, -0.95, -0.02, -0.95];
const maple = (p, q, R) => (hypot(p, q) > R * 1.6 ? hypot(p, q) - R * 1.3 : poly(abs(p) / R, q / R, MAPLE) * R);

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Scrap Harvester: a dented yellow helmet with a thick brim, and on it a huge goggle of ribbed amber glass with a small lens
// beside it. A tube loops over its left side. One eye is blue, the other an old scar; a gadget with a screen hangs at the
// left cheek, a grey hose runs to the right one. Yellow and black chevrons on the ears and cups.
const SCRAP_BIG = axis([0.1, 0.72, 0.4], [0.02, 0.26, 0.96]), SCRAP_SMALL = axis([0.64, 0.74, 0.24], [0.3, 0.3, 0.9]), SCRAP_BOX = axis([-0.5, -0.36, 0.56], [-0.42, -0.16, 0.9]);
const SCRAP_LOOP = supple([-0.3, 0.9, 0.36, 0.05, -0.5, 0.82, 0.36, 0.075, -0.62, 0.64, 0.4, 0.075, -0.48, 0.52, 0.56, 0.07, -0.34, 0.42, 0.66, 0.075, -0.36, 0.28, 0.7, 0.06], 2);
const SCRAP_HOSE = supple([0.06, -0.72, 0.62, 0.1, 0.32, -0.7, 0.62, 0.1, 0.56, -0.54, 0.56, 0.1, 0.72, -0.28, 0.48, 0.09, 0.8, -0.02, 0.36, 0.08]);
const SCRAP_WIRE = [[-0.26, -0.24, 0.74, 0.04, -0.4, -0.16, 0.72, 0.045, -0.62, -0.18, 0.6, 0.04], [0.56, 0.18, 0.62, 0.045, 0.72, 0.2, 0.52, 0.05, 0.9, 0.12, 0.34, 0.04]].map((t) => supple(t, 2));
const scrapharvester = (x, v, n, ax, h) => {
  // Chevrons.
  if (close()) {
    if (v > 0.3 && ax > 0.4 && n > -0.3 && poly(ax, v, EAR) < 0.04) { paint(-1, TRIM); paint(sin((v + 0.9 * abs(ax - 0.76)) * 30), MARK); }
    if (ax > 0.8) tint(sin((v + 1.2 * abs(ax - 0.94)) * 24), PAD, TRIM);
    paint(onCup(v, n, ax, 0.2), HORN); paint(max(onCup(v, n, ax, 0.2), min(abs(n - 0.04), abs(v - 0.1)) - 0.035), MARK);
    if (v < -0.1) tint(max(0.74 - out(x, v) + 0.05 * sin(atan2(v + 0.2, x) * 20), v + 0.2), FUR, MARK);
  }
  if (n > 0.3 && v < 0.35) {
    // The scar, and a black brow over the good eye.
    if (x < 0 && v > -0.3) {
      melt(egg(x + 0.4, v + 0.0, n - 0.52, 0.27, 0.17, 0.17), 0.05, LID);
      carve(max(line(x, v, -0.54, -0.06, -0.24, 0.05, 0.035), 0.5 - n), 0.05, MARK);
      melt(limb(x, v, n, -0.64, 0.1, 0.52, -0.22, 0.2, 0.72, 0.05), 0.05, LID); melt(limb(x, v, n, -0.6, -0.16, 0.56, -0.26, -0.1, 0.72, 0.04), 0.05, LID);
    } else {
      add(limb(x, v, n, 0.24, 0.27, 0.72, 0.52, 0.27, 0.6, 0.035, 0.02), MARK);
      paint(max(hypot(x - 0.36, v - 0.08) - 0.05, 0.5 - n), NOSE);
    }
    if (close()) paint(max(disc(x, v + 0.6, 0.2, 0.12), jowl(x, v, n) - 0.05), FUR);
    if (close()) paint(max(hypot(x, (v + 0.6) * 1.1) - 0.09 - 0.04 * sin(atan2(v + 0.6, x) * 5), jowl(x, v, n) - 0.06), MARK);
  }
  if (n > 0 && v < 0.4) {
    if (x > -0.15) { const d = wave(x, v, n, SCRAP_HOSE, 0.02); add(d > 0.1 ? d : d + 0.018 * sin((x - v) * 34), PAD); }
    if (x < 0 && v < 0.2) { add(wave(x, v, n, SCRAP_WIRE[0], 0.02), EXTRA); add(wave(x, v + 0.09, n, SCRAP_WIRE[0], 0.02), TONGUE); }
    if (x > 0.4) {
      add(wave(x, v, n, SCRAP_WIRE[1], 0.02), EXTRA); add(wave(x, v + 0.1, n, SCRAP_WIRE[1], 0.02), TONGUE);
      add(limb(x, v, n, 0.8, 0.16, 0.42, 0.86, -0.06, 0.4, 0.1, 0.1) + 0.012 * sin(v * 60), HORN);
    }
    if (onto(SCRAP_BOX, x, v, n) < min(0.5, dist() + 0.35)) {
      const p = P * 0.94 + Q * -0.34, q = Q * 0.94 + P * 0.34;
      add(box(p, q, T - 0.04, 0.24, 0.13, 0.1, 0.03), HORN);
      carve(max(rect(p + 0.06, q, 0.12, 0.08, 0.02), 0.12 - T), 0.02, MARK);
      add(ball(p - 0.13, q + 0.05, T - 0.14, 0.035), IRIS); add(ball(p - 0.13, q - 0.05, T - 0.14, 0.035), TONGUE);
    }
  }
  if (v < -0.1 || h > 0.7) return;
  // The helmet with its seams, then the brim.
  const edge = 0.33 - 0.24 * x * x + 0.1 * x;
  add(smax(h - 0.08, edge - v, 0.04), GEAR);
  carve(max(min(abs(x + 0.68 + 0.3 * (v - 0.5)), abs(v - 0.72 - 0.15 * x)) - 0.014, 0.06 - h, x + 0.1), 0.03, MARK);
  add(max(hypot(max(abs(v - edge) - 0.045, 0), h - 0.11) - 0.07, -0.35 - n), TRIM);
  // The strap of the goggle, the tube.
  add(plate(max(abs(v - 0.72 + 0.1 * ax) - 0.07, 0.2 - ax), h, 0, 0.12), MARK);
  if (x < 0.1) add(wave(x, v, n, SCRAP_LOOP, 0.02), HAIR);
  if (x < 0.1) add(limb(x, v, n, -0.44, 0.56, 0.6, -0.4, 0.4, 0.68, 0.085) + 0.012 * sin(v * 70), HORN);
  if (onto(SCRAP_SMALL, x, v, n) < min(0.5, dist() + 0.33)) { const r = hypot(P, Q); add(smax(r - 0.13, abs(T - 0.1) - 0.16, 0.03), HORN); carve(smax(r - 0.09, 0.2 - T, 0.02), 0.02, MARK); add(ball(P, Q, T - 0.14, 0.09), EXTRA); }
  if (onto(SCRAP_BIG, x, v, n) < min(0.75, dist() + 0.55)) {
    const r = hypot(P, Q), a = atan2(Q, P);
    add(smax(r - 0.38 - 0.014 * sin(a * 30), abs(T - 0.05) - 0.17, 0.03) * 0.85, MARK);
    add(hypot(r - 0.35, (T - 0.26) * 0.8) - 0.065, HORN);
    // The glass bulges, with ribs across.
    const g = max(egg(P, Q, T - 0.14, 0.32, 0.32, 0.17), 0.1 - T), w = sin((P + 0.12 * Q + 0.25 * Q * Q) * 44 + 0.8);
    add(g + 0.008 * w, GEM); tint(0.66 - w, GEM, NOSE);
  }
};

// Freedom Rebel: a mask of grey steel pushed up over the head like a hood, with a black rim, a slit for an eye and a round
// knob at each side, the right one white with a green X. Pink hair hangs out under it, over one eye.
const REBEL_OPEN = [-0.8, -0.9, -0.77, 0.06, -0.62, 0.34, -0.36, 0.62, -0.24, 0.62, 0.08, 0.27, 0.2, 0.3, 0.62, 0.2, 0.75, -0.02, 0.78, -0.9];
const REBEL_SLIT = [-0.14, 0.62, -0.02, 0.76, 0.28, 0.87, 0.2, 0.74, 0.04, 0.66];
const REBEL_HAIR = [
  [-0.44, 0.66, 0.52, 0.09, -0.52, 0.42, 0.62, 0.1, -0.6, 0.2, 0.6, 0.02], [-0.3, 0.68, 0.56, 0.09, -0.32, 0.42, 0.7, 0.1, -0.42, 0.18, 0.74, 0.02], [-0.18, 0.62, 0.58, 0.09, -0.12, 0.4, 0.74, 0.1, -0.2, 0.16, 0.78, 0.02], [0.0, 0.5, 0.62, 0.09, 0.02, 0.3, 0.76, 0.08, -0.04, 0.14, 0.8, 0.02],
  [0.16, 0.4, 0.66, 0.09, 0.24, 0.2, 0.76, 0.1, 0.22, -0.02, 0.76, 0.02], [0.34, 0.38, 0.6, 0.09, 0.42, 0.16, 0.7, 0.1, 0.42, -0.1, 0.7, 0.02], [0.5, 0.34, 0.54, 0.09, 0.58, 0.12, 0.6, 0.1, 0.62, -0.14, 0.6, 0.02], [0.64, 0.26, 0.44, 0.08, 0.7, 0.06, 0.5, 0.08, 0.76, -0.14, 0.5, 0.02],
].map((t) => supple(t, 2));
const REBEL_KNOB = axis([0.58, 0.72, 0.28], [0.36, 0.3, 0.88]), REBEL_COG = axis([-0.58, 0.74, 0.26], [-0.72, 0.4, 0.56]);
const freedomrebel = (x, v, n, ax, h) => {
  if (close()) {
    if (v > 0.3 && ax > 0.4 && n > -0.3 && poly(ax, v, EAR) < 0.04) paint(-1, EXTRA);
    paint(onCup(v, n, ax, 0.24), MARK); paint(max(onCup(v, n, ax, 0.22), min(abs(v - 0.1 + 0.3 * (n - 0.04)) - 0.035, abs(n - 0.04 - 0.3 * (v - 0.1)) - 0.012)), PAD);
    if (v < -0.1) { tint(0.8 - out(x, v) + 0.04 * sin(atan2(v + 0.2, x) * 24), FUR, MARK); if (n > 0.3) tint(disc(x, v + 0.62, 0.17, 0.15), FUR, MARK); }
    if (v < -0.45 && ax > 0.4) for (const [a, b] of [[0.62, -0.72], [0.74, -0.66], [-0.76, -0.62]]) tint(ball(x - a, v - b, 0, 0.055), SUIT, GEM);
  }
  if (n > 0.2 && v > -0.25 && v < 0.85) for (const l of REBEL_HAIR) { const d = wave(x, v, n, l, 0.02); add(d > 0.1 ? d : d + 0.01 * sin(x * 50), HAIR); }
  if (v < -0.5 || h > 0.6) return;
  // The hood: round the head and down behind the cheeks.
  const s = v < 0.3 ? min(h - 0.13, max(jowl(x, v, n) - 0.07, v - 0.1)) : h - 0.13, o = poly(x, v, REBEL_OPEN), ridge = 0.05 * smooth(0.16, 0, abs(x - 0.12 - 0.25 * (v - 0.4))) * smooth(0.2, 0.5, v);
  const cut = n > -0.1 ? -o : -9;
  add(smax(s - ridge, max(cut, -0.42 - v, -0.2 - n), 0.04) * 0.85, GEAR);
  if (n > -0.1) add(max(hypot(max(abs(o - 0.035) - 0.025, 0), s - 0.01) - 0.045, -0.42 - v), MARK);
  if (n > 0) {
    const w = poly(x, v, REBEL_SLIT);
    if (abs(w) < 0.1) { carve(max(w, 0.02 - h), 0.03, MARK); if (w < -0.012) add(h - 0.045 + 0.015 * sin(x * 60), HAIR); }
    // The step between the two plates.
    carve(max(min(line(x, v, 0.14, 0.34, 0.3, 0.56, 0.018), line(x, v, 0.3, 0.56, 0.4, 0.6, 0.018)), 0.08 - h), 0.04, MARK);
  }
  if (x > 0 ? onto(REBEL_KNOB, x, v, n) < 0.5 : onto(REBEL_COG, x, v, n) < 0.5) {
    const r = hypot(P, Q), a = atan2(Q, P);
    add(smax(r - 0.245 - 0.018 * clamp(3 * sin(a * 13), -1, 1), abs(T - 0.1) - 0.17, 0.03) * 0.8, PAD);
    if (x > 0) { add(smax(r - 0.215, abs(T - 0.27) - 0.02, 0.02), TOOTH); if (T > 0.25) paint(max(min(abs(P + Q), abs(P - Q)) * 0.7 - 0.03 - 0.12 * r * r, r - 0.17), GEM); }
    else carve(max(abs(r - 0.13) - 0.02, 0.24 - T), 0.02);
  }
};

// Vigilante: a worn hat with a wide curved brim, pulled down on the left, with stitches in its crown, a black band and a
// red cartridge in it. A gun sight for the right eye, red rings in a toothed bronze frame, wired to a box at the temple.
const VIG_HAT = axis([0.0, 0.5, 0.34], [-0.24, 0.8, 0.55]), VIG_SHELL = axis([0.5, 0.88, 0.48], [-0.8, 0.35, 0.42]), VIG_BOX = axis([0.78, 0.0, 0.42], [0.5, -0.05, 0.86]);
const VIG_STITCH = [[-0.2, 0.46], [-0.2, 0.28], [0.55, 0.46], [0.66, 0.32]].map(([a, t]) => { const r = 0.51 - 0.14 * t; return [r * sin(a - 0.15), r * cos(a - 0.15), t - 0.02, r * sin(a + 0.15), r * cos(a + 0.15), t + 0.03, 0.026]; });
const vigilante = (x, v, n, ax, h) => {
  if (close() && v > 0.3 && ax > 0.4 && n > -0.3 && poly(ax, v, EAR) < 0.04) paint(-1, HORN);
  paint(onCup(v, n, ax, 0.12), MARK);
  if (v < -0.1) tint(0.78 - out(x, v) + 0.05 * sin(atan2(v + 0.2, x) * 24), FUR, EXTRA);
  if (n > 0.2 && v < 0.5 && v > -0.4) {
    if (x < 0) { melt(limb(x, v, n, -0.62, 0.16, 0.52, -0.16, 0.1, 0.72, 0.08), 0.06, FUR); carve(max(line(x, v, -0.56, 0.02, -0.22, 0.0, 0.03), 0.5 - n), 0.05, NOSE); }
    // The sight.
    const p = x - 0.37, q = v - 0.07, r = hypot(p, q);
    if (r < 0.5) {
      const a = atan2(q, p);
      add(smax(r - 0.27 - 0.014 * clamp(3 * sin(a * 18), -1, 1), abs(n - 0.6) - 0.14, 0.03) * 0.8, TRIM);
      carve(smax(r - 0.2, 0.68 - n, 0.02), 0.02, MARK);
      if (r < 0.21) { paint(max(abs(r - 0.135) - 0.022, 0.08 - abs(sin(a * 2 + 0.5))), GEM); paint(r - 0.055, GEM); }
      if (q < 0.1) add(max(hypot(r - 0.3, n - 0.6) - 0.045, q - 0.35 * p - 0.02), HORN);
    }
    if (onto(VIG_BOX, x, v, n) < 0.5) add(box(P, Q, T, 0.1, 0.14, 0.13, 0.03), HORN);
    add(limb(x, v, n, 0.6, 0.05, 0.62, 0.78, 0.1, 0.56, 0.055), IRIS); add(limb(x, v, n, 0.6, -0.05, 0.64, 0.78, 0.0, 0.58, 0.055), TONGUE); add(limb(x, v, n, 0.58, -0.15, 0.62, 0.78, -0.1, 0.56, 0.055), IRIS);
    add(limb(x, v, n, 0.86, 0.0, 0.46, 0.98, 0.0, 0.42, 0.09), TRIM);
  }
  if (v > -0.1 && onto(VIG_HAT, x, v, n) < 1.45) {
    const r = hypot(P, Q), side = r - 0.52 + 0.14 * T;
    add(smax(disc(P, Q, 1.1, 0.7), abs(T - 0.17 * P * P + 0.05 * smooth(0.4, 0.8, Q)) - 0.055, 0.05) * 0.8, GEAR);
    add(smax(side, max(T - 0.62, -T - 0.05), 0.2), GEAR);
    if (T > 0) {
      carve(limb(P, Q, T, 0, -0.5, 0.76, 0, 0.36, 0.7, 0.13), 0.1, GEAR);
      if (T < 0.3) add(smax(side - 0.025, abs(T - 0.11) - 0.07, 0.03), MARK);
      if (Q > 0 && r > 0.3) { carve(max(abs(atan2(P, Q) + 0.2) * r - 0.014, 0.2 - T, -0.05 - side), 0.03, MARK); for (const s of VIG_STITCH) add(limb(P, Q, T, ...s), TOOTH); }
    }
  }
  if (x > 0.1 && v > 0.5 && onto(VIG_SHELL, x, v, n) < 0.6) { const r = hypot(P, Q); add(smax(r - 0.1, abs(T) - 0.2, 0.03), HORN); if (r < 0.13) paint(abs(T + 0.08) - 0.05, IRIS); add(egg(P, Q, T - 0.2, 0.09, 0.09, 0.1), TONGUE); }
};

// Nightstalker: a beast with five slit eyes, two amber ones on each side under fat purple folds and a red one in a veined ball
// in the forehead. Beside that rise two horns, broad blades like flames, black at the foot and orange at the tip. Gray roots
// wind over the brow, violet frills stand at the temples. A gaping mouth with six big teeth, and a tusk at either corner.
const NIGHT_HORN = [0.24, 0.44, 0.15, 0.64, 0.12, 0.83, 0.2, 0.95, 0.16, 1.02, 0.29, 1.25, 0.36, 1.21, 0.42, 1.06, 0.55, 0.93, 0.67, 0.74, 0.73, 0.54, 0.7, 0.36, 0.5, 0.36];
const onBrow = (pts, r, up = 0) => supple(pts.flatMap(([a, b], i) => [a, b, 0.02 + 0.68 * Math.sqrt(max(0, 1 - (a / 0.84) ** 2 - ((b - 0.14) / 0.76) ** 2)) + up, i && i < pts.length - 1 ? r : r * 0.55]), 2);
const NIGHT_FOLD = [onBrow([[0.05, -0.02], [0.06, 0.16], [0.15, 0.31], [0.32, 0.35], [0.47, 0.28], [0.5, 0.16]], 0.075), onBrow([[0.5, 0.28], [0.6, 0.45], [0.74, 0.42], [0.8, 0.26]], 0.06)];
const NIGHT_ROOT = [
  [[-0.5, 0.36], [-0.4, 0.5], [-0.22, 0.44], [-0.1, 0.34], [-0.02, 0.21], [0.07, 0.35], [0.2, 0.44], [0.34, 0.43]], [[0.1, 0.5], [0.24, 0.55], [0.4, 0.5], [0.54, 0.54], [0.62, 0.44]], [[0.26, 0.54], [0.36, 0.48], [0.4, 0.38]],
  [[-0.14, 0.52], [-0.28, 0.58], [-0.42, 0.52], [-0.58, 0.5]],
].map((p) => onBrow(p, 0.042, 0.02));
const NIGHT_CURL = [
  [0.8, 0.06, 0.42, 0.06, 0.93, 0.1, 0.42, 0.075, 1.02, 0.26, 0.4, 0.06, 0.96, 0.46, 0.36, 0.012], [0.82, -0.02, 0.44, 0.06, 0.98, -0.06, 0.44, 0.075, 1.1, 0.04, 0.42, 0.055, 1.13, 0.22, 0.4, 0.012],
  [0.72, -0.08, 0.5, 0.06, 0.78, -0.24, 0.52, 0.075, 0.9, -0.3, 0.5, 0.055, 1.02, -0.2, 0.46, 0.012],
].map((t) => supple(t, 2));
const NIGHT_TUSK = supple([0.52, -0.42, 0.5, 0.1, 0.64, -0.32, 0.68, 0.13, 0.77, -0.42, 0.78, 0.1, 0.76, -0.7, 0.78, 0.012]);
const NIGHT_MOUTH = [-0.2, -0.4, 0.12, -0.42, 0.3, -0.4, 0.56, -0.34, 0.54, -0.62, 0.36, -0.8, 0, -0.88, -0.2, -0.87];
const NIGHT_TOOTH = [[0.1, -0.42, 0.65, 0.1, -0.62, 0.7, 0.085], [0.13, -0.86, 0.58, 0.14, -0.7, 0.64, 0.085], [0.37, -0.76, 0.54, 0.34, -0.53, 0.62, 0.095]];
/** A round eye with a slit, and a glint at its upper left. */
const slitEye = (x, v, n, a, b, c, r, part) => {
  const p = x - a, q = v - b, m = n - c, d = hypot(p, q);
  if (d > r * 2) return;
  add(ball(p, q, m, r), part);
  if (m > 0) { paint(disc(p, q, 0.035, r * 0.74), NOSE); paint(disc(p + r * 0.34, q - r * 0.42, r * 0.24, r * 0.2), TOOTH); }
};
const nightstalker = (x, v, n, ax, h) => {
  if (ax > 1) { const p = n - 0.04, q = v - 0.1, r = hypot(p, q); paint(max(r - 0.24, r * sin(atan2(q, p) * 4) - 0.02, 1 - ax), GEAR); }
  if (n > 0.1 && v < 0) {
    // The mouth, the two fangs that hang into it and the four teeth that stand up; above it a small muzzle.
    const m = poly(ax, v, NIGHT_MOUTH);
    carve(max(m, 0.44 - n), 0.05, MARK);
    if (m < 0.15) for (const [a, b, c, d, e, g, r] of NIGHT_TOOTH) add(limb(ax, v, n, a, b, c, d, e, g, r, 0.01), TOOTH);
    melt(egg(ax - 0.11, v + 0.31, n - 0.62, 0.21, 0.16, 0.22), 0.05, MUZZLE);
    if (n > 0.5) carve(max(ax - 0.014, v + 0.24, -dist() - 0.05), 0.04);
    add(egg(x, v + 0.17 - 0.2 * ax, n - 0.8, 0.17, 0.11, 0.1), NOSE);
    add(wave(ax, v, n, NIGHT_TUSK, 0.02), HORN);
  }
  if (v < -0.4) return;
  if (n > 0 && ax > 0.4) for (const t of NIGHT_CURL) add(wave(ax, v, n, t, 0.02), EXTRA);
  if (v > 0.2 && n > -0.2) {
    // The blades are a little hollow in front, with a thick rim.
    const e = poly(ax, v, NIGHT_HORN), front = 0.6 - 0.16 * smooth(0.5, 1.2, v);
    melt(smax(e, max(n - front + 0.09 * smooth(0.04, 0.16, -e), (front - 0.2) * smooth(0.6, 1.0, v) - n, (h - 0.03 - 1.1 * max(v - 0.4, 0)) * 0.7), 0.07) * 0.8, 0.04, HAIR);
  }
  if (n < 0) return;
  if (v > -0.1 && v < 0.75) { for (const t of NIGHT_FOLD) melt(wave(ax, v, n, t, 0.06), 0.03, GEAR); if (v > 0.1) for (const t of NIGHT_ROOT) add(wave(x, v, n, t, 0.02), LID); }
  for (const [a, b, c, r] of [[0.29, 0.06, 0.55, 0.18], [0.67, 0.21, 0.34, 0.175]]) { add(hypot(hypot(ax - a, v - b) - r - 0.015, n - c - 0.05) - 0.045, GEAR); slitEye(sign(x || 1) * a + ax - a, v, n, sign(x || 1) * a, b, c, r, IRIS); }
  // The third eye: a ball with veins, the iris on it.
  const q = v - 0.66, r = hypot(x, q);
  if (r < 0.5) {
    add(ball(x, q, n - 0.5, 0.215), EYE);
    if (n > 0.5 && r < 0.23) { paint(max(abs(sin(atan2(q, x) * 3.5 + 1.6 * sin(r * 24))) - 0.24, 0.13 - r), TONGUE); paint(r - 0.135, GEM); paint(disc(x, q, 0.03, 0.115), NOSE); paint(disc(x + 0.05, q - 0.06, 0.032, 0.03), TOOTH); }
  }
};

// Radbeast: a teal horn in the middle of the forehead, a smaller one behind it, and three green bottles of waste stuck in
// the skull. Slime runs over the brow. Ragged teal fins for ears, amber eyes in heavy folds, a teal nose.
const RAD_FIN = [0.66, 0.34, 0.72, 0.5, 0.7, 0.72, 0.84, 0.54, 0.98, 0.46, 1.18, 0.56, 1.04, 0.34, 1.0, 0.22, 1.14, 0.14, 1.0, 0.02, 1.06, -0.32, 0.88, -0.16, 0.72, -0.06];
const RAD_RIB = [[0.72, 0.36, 0.71, 0.66], [0.74, 0.28, 1.12, 0.52], [0.74, 0.16, 1.08, 0.13], [0.74, 0.06, 1.02, -0.26]];
const RAD_HORN = supple([0.0, 0.46, 0.5, 0.2, 0.0, 0.68, 0.6, 0.22, 0.06, 0.94, 0.66, 0.16, 0.0, 1.21, 0.62, 0.02], 3), RAD_HORN2 = supple([0, 0.86, -0.02, 0.15, 0, 1.06, 0.04, 0.1, -0.02, 1.22, 0.02, 0.02], 2);
const RAD_JAR = [axis([-0.34, 0.76, 0.42], [-0.16, 0.84, 0.52]), axis([-0.7, 0.6, 0.26], [-0.5, 0.74, 0.45]), axis([0.6, 0.68, 0.3], [0.4, 0.78, 0.48])];
const RAD_DRIP = [[-0.2, 0.42, 0.7, 0.07, -0.36, 0.34, 0.68, 0.055, -0.44, 0.16, 0.72, 0.045, -0.46, 0.02, 0.72, 0.055], [0.04, 0.42, 0.72, 0.06, 0.05, 0.24, 0.76, 0.04, 0.06, 0.13, 0.78, 0.055], [-0.14, 0.4, 0.72, 0.06, -0.13, 0.28, 0.74, 0.045], [0.24, 0.46, 0.66, 0.07, 0.46, 0.42, 0.6, 0.06, 0.52, 0.32, 0.6, 0.05]].map((t) => supple(t, 2));
const radbeast = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.27), IRIS);
  if (ax > 1) { const p = n - 0.04, q = v - 0.1, r = hypot(p, q); paint(max(r - 0.23, 0.07 - r, -sin(atan2(q, p) * 3 + PI / 2) * 0.1), MARK); paint(r - 0.04, MARK); }
  if (v < -0.1 && close()) tint(0.72 - out(x, v) + 0.06 * sin(atan2(v + 0.2, x) * 22), FUR, out(x, v) > 0.89 ? COLLAR : MARK);
  if (ax > 0.55 && v < 0.85 && v > -0.45 && abs(n - 0.24) < 0.3) {
    const m = n - 0.3 + 0.35 * (ax - 0.7), e = poly(ax, v, RAD_FIN); let g = 9;
    for (const [a, b, c, d] of RAD_RIB) g = min(g, line(ax, v, a, b, c, d, 0));
    add(smax(e, abs(m) - 0.05 - 0.05 * smooth(0.09, 0, g), 0.04) * 0.85, GEAR); if (e < 0.05) paint(max(ax - 0.84 - 0.05 * sin(v * 20), e - 0.05), HAIR);
  }
  if (v < -0.2 || h > 1.1) return;
  if (n > 0.1 && v < 0.6) {
    melt(limb(ax, v, h, 0.08, 0.16, 0.05, 0.56, 0.3, 0.02, 0.06, 0.07), 0.05, LID); melt(limb(ax, v, h, 0.12, 0.33, 0.02, 0.56, 0.44, 0.0, 0.06, 0.05), 0.05, LID); melt(limb(ax, v, h, 0.62, 0.2, 0.02, 0.7, -0.04, 0.02, 0.05, 0.05), 0.05, LID);
    paint(max(hypot(ax - 0.37, v - 0.04) - 0.06, 0.5 - n), MARK);
  }
  // Slime: a pool round the horn, and the drips.
  if (n > 0) {
    const a = atan2(v - 0.54, x);
    add(smax(h - 0.09, disc(x - 0.04, v - 0.56, 0.52, 0.2) - 0.04 * sin(a * 7 + 1), 0.08) * 0.8, GEM);
    if (n > 0.4) for (const t of RAD_DRIP) melt(wave(x, v, n, t, 0.06), 0.05, GEM);
  }
  add(wave(x, v, n, RAD_HORN, 0.02), HORN); add(wave(x, v, n, RAD_HORN2, 0.02), HORN);
  for (const f of RAD_JAR) if (onto(f, x, v, n) < min(0.75, dist() + 0.5)) {
    const r = hypot(P, Q);
    add(smax(r - 0.085, abs(T - 0.02) - 0.14, 0.04), VISOR);
    const d = smax(r - 0.145, abs(T - 0.27) - 0.15, 0.05);
    add(d, VISOR);
    if (d < 0.02 && r > 0.1) { paint(abs(T - 0.26) - 0.085, TRIM); paint(max(abs(T - 0.26) - 0.085, -sin(atan2(P, Q) * 6 + 0.6) * 0.1 + 0.02), MARK); paint(abs(abs(T - 0.26) - 0.085) - 0.014, MARK); }
    add(smax(r - 0.115, abs(T - 0.43) - 0.05, 0.04), VISOR);
  }
};

// Botanical Terror: a plant that has grown over the face: red bulbs strewn with pale seeds, two bulging blue eyes under
// green lids with yellow thorns, and a fat pair of lips with teeth between them. Only the dog's muzzle is left.
const BOT_BULB = [[-0.32, 0.82, 0.2, 0.4], [-0.76, 0.44, 0.2, 0.28], [0.22, 0.9, 0.22, 0.26], [0.63, 0.13, 0.46, 0.25], [-0.44, -0.18, 0.5, 0.28]];
const BOT_EYE = [[-0.4, 0.24, 0.62, 0.23, 0.0, 0.09, -0.5, 0.62], [0.4, 0.6, 0.52, 0.25, 0.05, 0.1, 0.5, 0.62]];
const BOT_LIP = supple([-0.42, 0.52, 0.62, 0.05, -0.24, 0.68, 0.62, 0.075, -0.02, 0.64, 0.68, 0.08, 0.14, 0.44, 0.76, 0.075, 0.26, 0.24, 0.72, 0.06], 2), BOT_LIP2 = supple([-0.42, 0.5, 0.62, 0.05, -0.2, 0.42, 0.74, 0.07, -0.04, 0.22, 0.8, 0.08, 0.14, 0.14, 0.78, 0.08, 0.28, 0.22, 0.72, 0.06], 2);
const BOT_GAP = [-0.4, 0.52, -0.24, 0.66, -0.02, 0.62, 0.14, 0.44, 0.24, 0.24, 0.12, 0.16, -0.06, 0.24, -0.2, 0.42];
const BOT_VINE = [
  [-0.74, 0.1, 0.44, 0.1, -0.72, 0.36, 0.52, 0.11, -0.52, 0.52, 0.62, 0.1, -0.28, 0.48, 0.74, 0.07, -0.2, 0.4, 0.8, 0.02], [0.16, 0.8, 0.6, 0.03, 0.32, 0.9, 0.58, 0.09, 0.56, 0.86, 0.48, 0.11, 0.7, 0.64, 0.44, 0.1, 0.7, 0.42, 0.46, 0.05],
  [-0.2, 0.06, 0.78, 0.05, -0.18, -0.1, 0.8, 0.07, -0.14, -0.24, 0.84, 0.055, -0.04, -0.32, 0.88, 0.02], [-0.8, -0.3, 0.4, 0.06, -0.62, -0.5, 0.54, 0.09, -0.4, -0.54, 0.62, 0.08, -0.2, -0.64, 0.66, 0.02],
  [0.78, 0.44, 0.34, 0.06, 0.92, 0.38, 0.34, 0.065, 1.08, 0.46, 0.34, 0.02], [0.72, 0.0, 0.44, 0.07, 0.86, -0.1, 0.42, 0.07, 1.04, -0.04, 0.38, 0.02], [0.6, -0.1, 0.52, 0.07, 0.66, -0.28, 0.54, 0.07, 0.8, -0.36, 0.5, 0.02],
].map((t) => supple(t, 2));
const thorns = (t, k) => { const o = []; for (let i = k; i < t.length / 4 - 1; i++) { const j = i * 4, a = -(t[j + 5] - t[j + 1]), b = t[j + 4] - t[j], l = hypot(a, b) || 1, r = t[j + 3]; o.push([t[j], t[j + 1], t[j + 2], t[j] + a / l * r * 1.9, t[j + 1] + b / l * r * 1.9, t[j + 2] + 0.03, r * 0.6, 0.012]); } return o; };
const BOT_THORN = BOT_VINE.slice(0, 4).map((t) => thorns(t, 1));
const botanicalterror = (x, v, n, ax, h) => {
  if (ax > 1 && close()) { const p = n - 0.04, q = v - 0.1, r = hypot(p, q); paint(r - 0.28, TOOTH); paint(max(r - 0.29, 0.12 - r * abs(sin(atan2(q, p) * 3)), 1 - ax), MARK); }
  for (const [a, b, c, r] of BOT_BULB) {
    const p = x - a, q = v - b, m = n - c, w = r + dist();
    if (w > 0 && p * p + q * q + m * m < w * w) {
      const d = ball(p, q, m, r); add(d, GEAR);
      if (d < 0.02) {
        // Seeds in rows, each lying another way.
        const w = 0.085, s = asin(clamp(q / r, -1, 1)) * r / w, i = round(s), k = max(cos(i * w / r), 0.1), u = atan2(p, m) * r * k / w + i * 0.37, j = round(u), t = i * 5.1 + j * 2.3, e = u - j, f = s - i;
        paint(disc(e * cos(t) + f * sin(t), f * cos(t) - e * sin(t), 0.17, 0.34), HAIR);
      }
    }
  }
  if (n < 0 || v < -0.8) return;
  if (v > 0) tint(max(0.05 - v + 0.1 * ax, h - 0.05), FUR, TRIM);
  // The mouth.
  const g = n > 0.3 && ax < 0.7 && v > -0.1 ? poly(x, v, BOT_GAP) : 9;
  if (g < 0.2) {
    add(smax(g, abs(n - 0.6) - 0.06, 0.03), MARK);
    if (g < 0.05) for (let i = 0; i < 6; i++) { const t = i / 5, a = -0.3 + 0.44 * t, b = 0.57 - 0.12 * t * t - 0.12 * t; add(limb(x, v, n, a, b, 0.68, a - 0.03, b - 0.12, 0.72, 0.04, 0.015), TOOTH); }
  }
  add(wave(x, v, n, BOT_LIP, 0.02), LID); add(wave(x, v, n, BOT_LIP2, 0.02), LID);
  for (const [a, b, c, r, la, lb] of BOT_EYE) {
    const p = x - a, q = v - b, m = n - c, d = ball(p, q, m, r);
    add(d, EYE);
    if (d < 0.02 && m > 0) { const e = hypot(p - la, q - lb); paint(e - 0.13, IRIS); paint(e - 0.045, MARK); paint(hypot(p - la - 0.04, q - lb - 0.05) - 0.022, TOOTH); }
  }
  for (let i = 0; i < BOT_VINE.length; i++) {
    const t = BOT_VINE[i], d = wave(x, v, n, t, 0.02);
    add(d, TRIM);
    if (d < min(dist() + 0.08, 0.16) && BOT_THORN[i]) for (const s of BOT_THORN[i]) add(limb(x, v, n, ...s), EXTRA);
    if (d < 0.02) { const o = t.length - 4; paint(hypot(x - t[o], v - t[o + 1]) - 0.17, EXTRA); }
  }
};

// Crimson Hibiscus: two hibiscus flowers of clear red resin instead of a hat, down over both eyes, with ribbed petals and
// long stamens full of golden beads. The dog is black and grey, with white spots on its chin.
const HIB = [[-0.3, 0.46, 0.6, 0.66, 0.35, -0.27, 0.9, 1.02], [0.46, 0.42, 0.56, 0.54, 0.0, 0.55, 0.78, 0.94]];
const crimsonhibiscus = (x, v, n, ax, h) => {
  if (ax > 1) { const p = n - 0.04, q = v - 0.1; for (const [a, b] of [[0, 0], [0.11, 0.05], [-0.05, 0.12], [-0.12, -0.03], [0.04, -0.12], [0.1, -0.08], [-0.08, -0.13]]) paint(max(hypot(p - a, q - b) - 0.035, 1 - ax), HORN); }
  if (v > 0.3 && ax > 0.4 && n > -0.3 && poly(ax, v, EAR) < 0.04) paint(-1, EXTRA);
  if (v < -0.4 && n > 0.3 && ax < 0.3) for (const [a, b] of [[0, -0.58], [0.1, -0.64], [0.04, -0.72], [0.14, -0.56], [0.17, -0.7]]) tint(hypot(ax - a, v - b) - 0.034, FUR, TOOTH);
  if (v < -0.4) return;
  for (const [cx, cv, cn, R, turn, sx, sv, sn] of HIB) {
    const p = (x - cx) / R, q = (v - cv) / R, m = (n - cn) / R, r = hypot(p, q);
    if (r < 1.35 && abs(m) < 0.9 && (r < 1 ? 0 : r - 1) * R * 0.6 < dist()) {
      const a = atan2(q, p), w = 2 * PI / 5;
      for (let i = round((a - turn) / w) - 1, e = i + 3; i < e; i++) {
        const b = a - turn - i * w, u = r * cos(b), s = r * sin(b), f = atan2(s, max(u + 0.1, 0.05));
        // A petal: it rises from the throat, rolls over, and is ruffled at its rim.
        const up = 0.42 * smooth(0, 0.6, u) - 0.5 * max(u - 0.5, 0) ** 1.5 - 0.35 * s * s + 0.12 * s, rim = 0.04 * sin(f * 15) * smooth(0.3, 0.9, r);
        add(smax(disc(u - 0.56, s, 0.46 + rim, 0.44 + rim), abs(m - up + 0.026 * sin(f * 19) * smooth(0.1, 0.4, r)) - 0.045, 0.05) * R * 0.62, GEAR);
        if (abs(m - up) < 0.12) { tint(max(0.84 + sin(f * 19), u - 0.74, 0.2 - r), GEAR, TRIM); tint(r - 0.17, GEAR, MARK); }
      }
    }
    const l = limb(x, v, n, cx, cv, cn, sx, sv, sn, 0.075, 0.05);
    if (l < 0.3) {
      add(l, MARK); for (const a of [-0.05, 0.03, 0.1]) add(ball(x - sx - a, v - sv - 0.09 + 0.3 * abs(a - 0.03), n - sn, 0.045), GEAR);
      for (let i = 0; i < 9; i++) { const t = 0.62 + 0.045 * i, g = i * 2.4; add(ball(x - cx - (sx - cx) * t - 0.09 * cos(g), v - cv - (sv - cv) * t - 0.05 * sin(g), n - cn - (sn - cn) * t - 0.08 * abs(sin(g * 0.7 + 1)), 0.055), HORN); }
    }
  }
};

// Friendsgiving: a pilgrim's hat, tall and black, tipped to the left, with an orange belt, a golden buckle and golden maple
// leaves. Curls of golden hair under it, one grumpy eye, and an orange muzzle.
const FRIEND_HAT = axis([-0.11, 0.46, 0.46], [-0.3, 0.84, 0.45]);
const FRIEND_CURL = [[0.42, 0.44, 0.52, 0.09, 0.6, 0.42, 0.46, 0.1, 0.78, 0.3, 0.38, 0.09, 0.78, 0.12, 0.42, 0.04], [0.56, 0.52, 0.42, 0.1, 0.76, 0.54, 0.26, 0.11, 0.9, 0.38, 0.26, 0.09, 0.84, 0.24, 0.34, 0.03], [0.26, 0.4, 0.62, 0.07, 0.44, 0.32, 0.62, 0.08, 0.62, 0.24, 0.54, 0.06, 0.66, 0.12, 0.52, 0.02],
  [-0.74, 0.22, 0.36, 0.1, -0.7, 0.04, 0.44, 0.1, -0.54, -0.04, 0.58, 0.08, -0.42, 0.04, 0.68, 0.03], [-0.5, 0.2, 0.56, 0.1, -0.32, 0.12, 0.68, 0.08, -0.26, 0.0, 0.74, 0.03]].map((t) => supple(t, 2));
const friendsgiving = (x, v, n, ax, h) => {
  if (ax > 1) paint(max(maple(n - 0.04, v - 0.1, 0.26), 1 - ax), EXTRA);
  if (v < -0.3 && n > 0.1) {
    // A black scarf with a green sprig, and a leaf on the shoulder.
    tint(max(0.84 - out(x, v), v + 0.5), FUR, MARK);
    if (close() && x > 0.2) for (let i = 0; i < 4; i++) paint(max(min(line(x, v, 0.36 + 0.06 * i, -0.72 + 0.05 * i, 0.32 + 0.06 * i, -0.62 + 0.05 * i, 0.024), line(x, v, 0.36 + 0.06 * i, -0.72 + 0.05 * i, 0.47 + 0.06 * i, -0.72 + 0.05 * i, 0.024)), jowl(x, v, n) - 0.05), GEM);
    tint(max(disc(x, v + 0.58, 0.17, 0.13), v + 0.44), FUR, MUZZLE);
  }
  if (v < -0.35) { tint(maple(ax - 0.78, v + 0.7, 0.2), SUIT, EXTRA); }
  if (v < -0.2) return;
  for (const t of FRIEND_CURL) { const d = wave(x, v, n, t, 0.02); add(d > 0.1 ? d : d + 0.02 * sin(x * 30 + v * 34), HAIR); }
  if (n > 0.3 && x > 0) melt(limb(x, v, n, 0.12, 0.2, 0.74, 0.6, 0.32, 0.56, 0.07, 0.09), 0.04, LID);
  if (onto(FRIEND_HAT, x, v, n) > 1.4) return;
  tint(-0.03 - T, FUR, GEAR);
  const r = hypot(P, Q), a = atan2(P, Q), side = r - 0.4 - 0.11 * T, s = a * 0.44;
  add(smax(disc(P, Q, 0.8, 0.68), abs(T - 0.12 * P * P) - 0.045, 0.04) * 0.85, GEAR);
  add(smax(side, max(T - 0.7, -T), 0.05), GEAR);
  if (T > 0.6 && r < 0.5) carve(max(r - 0.4, 0.64 - T), 0.03, GEAR);
  if (Q > -0.6 && T < 0.8) {
    add(smax(side - 0.03, abs(T - 0.12) - 0.08, 0.025), TRIM);
    if (abs(side) < 0.2 && Q > 0) {
      add(smax(abs(rect(s + 0.0, T - 0.12, 0.085, 0.1, 0.02)) - 0.02, side - 0.065, 0.02), HORN);
      add(smax(maple((s - 0.3) * 0.9 + (T - 0.38) * 0.44, (T - 0.38) * 0.9 - (s - 0.3) * 0.44, 0.24), side - 0.07, 0.03), HORN);
    }
    add(smax(maple(P * 0.6 + Q * 0.8 - 0.6, Q * 0.6 - P * 0.8 + 0.12, 0.2), abs(T - 0.09) - 0.05, 0.03), HORN);
    if (T > 0.5) add(smax(maple(P + 0.26, Q - 0.2, 0.24), abs(T - 0.71) - 0.04, 0.03), HORN);
  }
};

// Press Start: a games console on the head, a slanted box of milky resin with a black frame round its screen and an atom in
// white on it, a black knob at either lower corner. The dog is clear violet, with four coloured keys on its chin and a
// collar in the same red, yellow, green and blue.
const pressstart = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.29, 0.23), TOOTH);
  if (ax > 1) { const p = n - 0.04, q = v - 0.1; paint(max(min(line(p, q, -0.1, -0.12, 0.1, 0.12, 0.03), line(p, q, -0.1, 0.1, 0.1, 0.1, 0.03), line(p, q, -0.12, -0.04, 0.12, -0.04, 0.03)), 1 - ax), TOOTH); }
  if (v < 0) { if (material() === COLLAR) paint(-1, x < -0.6 ? TONGUE : x < 0 ? HORN : x < 0.52 ? EXTRA : GEM); }
  if (v < -0.25 && n > 0.2 && ax < 0.4) {
    const q = v + 0.6, j = jowl(x, v, n);
    for (const [a, b, m] of [[0, 1, GEM], [1, 0, TONGUE], [-1, 0, HORN], [0, -1, EXTRA]]) add(smax(poly(a ? sign(a) * x : q * sign(b), a ? q : x, [0.09, -0.03, 0.09, 0.03, 0.27, 0.12, 0.27, -0.12]), j - 0.045, 0.03), m);
    add(egg(x, q, j - 0.03, 0.11, 0.11, 0.08), TRIM);
  }
  if (v < 0 || h > 1.2) return;
  const c = v - 0.68, front = 0.7 - 0.3 * c, m = n - front;
  add(smax(smax(box(x, c, 0, 0.8, 0.49, 1, 0.05), m, 0.05), -0.3 - n, 0.05) * 0.95, GEAR);
  carve(max(hypot(x, (v - 0.12) * 0.9) - 0.32, 0.1 - n), 0.05, GEAR);
  // The dog's nose swells up into the gap.
  add(egg(x, v - 0.08, n - 0.5, 0.27, 0.3, 0.32), FUR); melt(egg(ax - 0.1, v + 0.1, n - 0.76, 0.14, 0.12, 0.12), 0.06, MUZZLE);
  if (n < 0.3) return;
  const s = c - 0.1;
  add(smax(rect(x, s, 0.68, 0.36, 0.03), m - 0.035, 0.03), MARK);
  carve(max(rect(x, s, 0.54, 0.275, 0.02), -0.02 - m), 0.02, VISOR);
  // The atom: three rings round a ball.
  if (abs(s) < 0.3 && m < 0.3) {
    let d = hypot(x, s) - 0.055;
    for (const a of [0, 1.047, 2.094]) { const p = x * cos(a) + s * sin(a), q = s * cos(a) - x * sin(a); d = min(d, abs(disc(p, q, 0.26, 0.1)) - 0.015); }
    add(smax(d, abs(m) - 0.03, 0.02) * 0.9, TOOTH);
  }
  add(smax(hypot(ax - 0.6, v - 0.26) - 0.085, m - 0.1, 0.03), MARK); carve(max(line(ax, v, 0.54, 0.2, 0.66, 0.32, 0.015), 0.07 - m), 0.02);
};

// Seraphim: one huge eye with red veins and a golden iris in the middle of the face, and round it six white wings: two up,
// two to the sides, two that cross the cheeks.
const wing = (x0, v0, n0, a0, a1, many, L, W, lift = 0) => Array.from({ length: many }, (_, i) => { const t = i / (many - 1), a = a0 + (a1 - a0) * t, l = L * (0.8 + 0.4 * sin(PI * (0.25 + 0.6 * t))), x = x0 + l * cos(a), v = v0 + l * sin(a); return blade(x0, v0, n0 + 0.02 * i + lift, x, v, max(0.12, 0.68 - 0.45 * x * x - 0.42 * (v - 0.14) ** 2) + 0.03 * i + lift, W, 0.09); });
const SERA = [
  wing(0.12, 0.74, 0.46, 1.8, 0.8, 5, 0.46, 0.1), wing(0.12, 0.74, 0.54, 1.6, 0.95, 3, 0.24, 0.09, 0.06),
  wing(0.36, 0.5, 0.54, 0.85, -0.1, 6, 0.7, 0.1), wing(0.36, 0.5, 0.6, 0.72, 0.05, 4, 0.34, 0.09, 0.06),
  wing(0.34, 0.14, 0.62, -0.25, -1.3, 5, 0.74, 0.1), wing(0.34, 0.14, 0.66, -0.4, -1.15, 3, 0.36, 0.09, 0.06),
].map((w) => { const mid = [0, 1, 2].map((k) => w.reduce((t, b) => t + b[k] / w.length, 0)); return { w, mid, r: max(...w.map((b) => hypot(b[0] - mid[0], b[1] - mid[1], b[2] - mid[2]) + b[6] + 0.02)) }; });
const seraphim = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.25), TOOTH); paint(onCup(v, n, ax, 0.28, 0.24), TRIM); paint(max(onCup(v, n, ax, 0.2), abs(n - 0.04 + 0.3 * (v - 0.1)) - 0.02), PAD);
  if (v > 0.3 && ax > 0.4 && n > 0) { const e = poly(ax, v, EAR); paint(e + 0.07, TRIM); }
  if (v < -0.4 && n > 0.3) tint(line(x, v, 0, -0.5, 0.02, -0.86, 0.018), FUR, TRIM);
  if (n < -0.3) return;
  if (h < 0.3 && v > 0) add(smax(h - 0.05, 0.1 - v, 0.05), HAIR);
  for (const { w, mid, r } of SERA) if (hypot(ax - mid[0], v - mid[1], n - mid[2]) - r < dist()) for (const b of w) { const d = feather(ax, v, n, b); if (d < dist()) add(d, d < 0.02 && EDGE > 0.72 ? GEAR : HAIR); }
  const p = x, q = v - 0.38, r = hypot(p, q);
  if (r > 0.6) return;
  add(ball(p, q, n - 0.58, 0.36), EYE);
  if (n > 0.58 && r < 0.37) {
    const i = hypot(p - 0.03, q - 0.02), a = atan2(q, p);
    paint(max(0.21 - r, abs(sin(a * 3.5 + 1.6 * sin(r * 20))) - 0.16 * smooth(0.18, 0.36, r) - 0.05), GEM);
    paint(i - 0.19, TRIM); paint(i - 0.168, IRIS); paint(i - 0.09, MARK); paint(hypot(p - 0.095, q - 0.085) - 0.05, TOOTH);
  }
};

// Technopriest: a black engraved helmet with a golden rim, white wings on both sides, and on its front a big golden ring with
// half a cogwheel and a cross in it. Golden cogs under the eyes, a red patch on the chin.
const TECH_WING = [0.3, 0.96, 1.14, 1.0, 1.06, 0.84, 0.92, 0.82, 0.86, 0.7, 0.72, 0.69, 0.64, 0.56, 0.3, 0.52];
const technopriest = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.27), TRIM); paint(onCup(v, n, ax, 0.24), TONGUE); if (ax > 1) { const p = n - 0.04, q = v - 0.1; paint(max(min(abs(p + q), abs(p - q)) * 0.7 - 0.045, hypot(p, q) - 0.23), MARK); }
  if (v < -0.1) {
    const o = out(x, v), a = atan2(v + 0.2, x);
    tint(0.76 - o + 0.04 * sin(a * 22), FUR, sin(a * 7 + 1) > 0 ? MARK : TRIM);
    if (n > 0.2) paint(max(disc(x, v + 0.72, 0.2, 0.2) + 0.02 * sin(a * 30), jowl(x, v, n) - 0.05), TONGUE);
  }
  if (n > 0.2 && v < 0.3 && v > -0.35) {
    // The cogs, half hidden by the helmet.
    const p = ax - 0.37, q = v - 0.08, r = hypot(p, q), a = atan2(q, p);
    if (r < 0.4) add(smax(abs(r - 0.23) - 0.05 - 0.03 * clamp(3 * sin(a * 11), -1, 1) * (r > 0.23 ? 1 : 0), abs(n - 0.62 + 0.35 * p) - 0.06, 0.02) * 0.75, TRIM);
  }
  if (v < 0 || h > 0.7) return;
  const edge = 0.3 - 0.36 * ax * ax * smooth(0, 0.5, ax), w = v - edge;
  if (h < 0.4) {
    const e = max(-w, -0.3 - n);
    add(smax(h - 0.09, e, 0.04), GEAR);
    if (w > 0.08 && h > 0.03) tint(0.55 - sin(x * 34 + 3 * sin(v * 19)) * sin(v * 36 + 3 * sin(x * 17)), GEAR, PAD);
    add(max(hypot(max(abs(w - 0.03) - 0.025, 0), h - 0.1) - 0.04, -0.3 - n), TRIM);
    // The golden corners at the temples, and a red stone on the right.
    add(plate(min(rect(ax - 0.74, v - 0.42, 0.035, 0.26), rect(ax - 0.66, v - 0.2, 0.1, 0.035)), h, 0, 0.13), TRIM);
    add(plate(rect(x - 0.54, v - 0.38, 0.06, 0.11, 0.02), h, 0, 0.13), TRIM); add(plate(rect(x - 0.54, v - 0.38, 0.03, 0.075, 0.02), h, 0, 0.15), TONGUE);
  }
  if (v < 0.2 || n < -0.3) return;
  // The wings, in three steps.
  if (ax > 0.2) {
    const e = poly(ax, v, TECH_WING), m = n - 0.46 + 0.25 * (ax - 0.3);
    add(smax(e, abs(m) - 0.075, 0.03) * 0.9, HAIR);
    carve(max(min(line(ax, v, 0.3, 0.83, 0.98, 0.85, 0.014), line(ax, v, 0.3, 0.7, 0.82, 0.72, 0.014)), 0.04 - m), 0.03);
  }
  const p = x, q = v - 0.68, r = hypot(p, q), m = n - 0.62 + 0.25 * q;
  if (r > 0.6) return;
  add(smax(r - 0.4, abs(m + 0.08) - 0.12, 0.03), MARK);
  add(hypot(r - 0.4, m - 0.05) - 0.055, TRIM);
  { const a = p + 0.12, b = q + 0.02, c = hypot(a, b), t = atan2(b, a); add(smax(max(abs(c - 0.17) - 0.045 - 0.025 * clamp(3 * sin(t * 9), -1, 1) * (c > 0.17 ? 1 : 0), r - 0.38), m - 0.09, 0.02) * 0.75, HORN); }
  const a = (p - 0.09) * 0.98 + q * 0.17, b = q * 0.98 - (p - 0.09) * 0.17, k = min(rect(a, b + 0.02, 0.07, 0.31), rect(a, b - 0.1, 0.18, 0.07));
  add(smax(k - 0.015, m - 0.13, 0.02), TRIM); add(smax(k + 0.035, m - 0.15, 0.01), HAIR);
};

// Emperor's Guard: goggles of blue glass over both eyes, a white and blue helmet, golden wings at its sides, a grille in front
// and a red scope on top. White boxes with slots at the temples, a blue badge on the chin.
const GUARD_GLASS = [-0.3, 0.02, 0.1, 0.0, 0.2, -0.13, 0.42, -0.19, 0.62, -0.12, 0.74, 0.06, 0.7, 0.3, 0.52, 0.44, 0.26, 0.5, -0.3, 0.5];
const GUARD_WING = [blade(0.6, 0.4, 0.46, 0.94, 0.42, 0.3, 0.07, 0.07), blade(0.58, 0.46, 0.46, 1.0, 0.56, 0.28, 0.07, 0.07), blade(0.56, 0.52, 0.44, 0.98, 0.72, 0.26, 0.07, 0.07), blade(0.54, 0.58, 0.42, 0.88, 0.86, 0.24, 0.07, 0.07)];
const GUARD_BOX = axis([0.9, 0.06, 0.42], [0.2, 0.0, 0.98]), GUARD_VENT = axis([0, 0.63, 0.62], [0, 0.1, 1]), GUARD_SCOPE = axis([0, 0.96, 0.5], [0, 0.12, 1]);
const emperorsguard = (x, v, n, ax, h) => {
  paint(onCup(v, n, ax, 0.27), GEM); paint(max(onCup(v, n, ax, 0.27), abs(v - 0.1 + 0.4 * (n - 0.04)) - 0.07), TOOTH); paint(max(onCup(v, n, ax, 0.2), abs(v - 0.1 - 0.4 * (n - 0.04)) - 0.02), MARK);
  if (v > 0.3 && ax > 0.4 && n > -0.3 && poly(ax, v, EAR) < 0.04) paint(-1, TOOTH);
  if (v < -0.1) {
    const o = out(x, v), a = atan2(v + 0.2, x);
    tint(0.78 - o + 0.05 * sin(a * 24), FUR, sin(a * 9) > 0.55 ? TRIM : TOOTH);
    if (n > 0.2 && v < -0.45) { paint(max(min(disc(x, v + 0.7, 0.13, 0.17), disc(ax - 0.17, v + 0.66 - 0.4 * (ax - 0.17), 0.19, 0.07), disc(ax - 0.14, v + 0.78 + 0.3 * ax, 0.17, 0.05)), jowl(x, v, n) - 0.05), GEM); paint(max(line(x, v, 0, -0.62, 0, -0.8, 0.02), jowl(x, v, n) - 0.05), TONGUE); }
  }
  if (v < -0.35) return;
  if (h < 0.4 && v > 0.1) {
    // The helmet: white, with blue panes in golden lines.
    add(smax(h - 0.09, 0.4 - 0.2 * ax * ax - v, 0.05), HAIR);
    const e = poly(ax, v, [0.3, 0.56, 0.62, 0.42, 0.66, 0.62, 0.52, 0.8, 0.26, 0.86]); if (h > 0.03) { tint(e - 0.03, HAIR, TRIM); tint(e, TRIM, GEM); }
  }
  if (ax > 0.4 && n > -0.1) for (const b of GUARD_WING) add(feather(ax, v, n, b), TRIM);
  if (n > 0.1 && v < 0.7) {
    const g = poly(ax, v, GUARD_GLASS), t = h - 0.12 - 0.05 * smooth(0, -0.2, g);
    add(smax(g, abs(t) - 0.045, 0.05), VISOR);
    if (g > -0.045 && g < 0.03) tint(-1, VISOR, EYE);
    // The eyes behind it.
    if (g < 0 && close()) { const p = ax - 0.37, q = v - 0.12, r = hypot(p, q); tint(disc(p, q, 0.19, 0.12), VISOR, EYE); tint(r - 0.095, EYE, IRIS); tint(r - 0.05, IRIS, MARK); tint(max(abs(q - 0.12 + 1.6 * p * p) - 0.024, abs(p) - 0.21), material(), GEM); }
  }
  if (onto(GUARD_BOX, ax, v, n) < 0.5) {
    add(box(P, Q, T, 0.14, 0.25, 0.2, 0.04), TOOTH);
    if (T > 0.1) { carve(max(rect(P, Q, 0.085, 0.19, 0.01), 0.16 - T), 0.02, MARK); add(max(abs(every(Q, 5, 0.075)) - 0.017, abs(P) - 0.09, abs(T - 0.15) - 0.03), HORN); }
  }
  if (v > 0.3 && ax < 0.6) {
    if (onto(GUARD_VENT, x, v, n) < 0.6) {
      const w = 0.27 - 0.05 * Q;
      add(box(P, Q, T - 0.02, w, 0.14, 0.18, 0.03), HORN);
      if (T > 0.1) { carve(max(rect(P, Q, w - 0.05, 0.095, 0.01), 0.15 - T), 0.02, MARK); add(max(abs(every(Q, 3, 0.065)) - 0.014, abs(P) - w + 0.04, abs(T - 0.15) - 0.03), HORN); }
    }
    if (onto(GUARD_SCOPE, x, v, n) < 0.9) {
      add(smax(box(P, Q, T + 0.3, 0.22, 0.17, 0.36, 0.1), T - 0.0, 0.03) + 0.012 * sin(T * 40), TONGUE);
      add(box(P, Q, T - 0.02, 0.24 - 0.12 * Q, 0.15, 0.07, 0.03), TRIM);
      carve(max(rect(P, Q, 0.18 - 0.12 * Q, 0.095, 0.02), 0.06 - T), 0.02, EXTRA);
    }
  }
};

export const COSTUMES = {
  scrapharvester: costume('Scrap Harvester', dog(near(scrapharvester, 0.52), { wrinkles: false, eyes: { one: 1, r: 0.18, up: 0.07, open: 0.4, slant: 0.1, pupil: 0.1, lid: 0.045 } })),
  freedomrebel: costume('Freedom Rebel', dog(near(freedomrebel, 0.48), { wrinkles: false, eyes: { one: -1, r: 0.17, up: 0.04, open: 0.2, slant: 0.3, pupil: 0.08 } })),
  vigilante: costume('Vigilante', dog(near(vigilante), { wrinkles: false, eyes: false })),
  nightstalker: costume('Nightstalker', dog(near(nightstalker), { ears: false, wrinkles: false, eyes: false, smile: false, muzzle: false, nose: false })),
  radbeast: costume('Radbeast', dog(near(radbeast, 0.6), { wrinkles: false, eyes: { r: 0.2, up: 0.03, at: 0.37, open: 0.5, slant: 0.25, pupil: 0.13, lid: 0.065 } })),
  botanicalterror: costume('Botanical Terror', dog(near(botanicalterror, 0.46), { wrinkles: false, eyes: false })),
  crimsonhibiscus: costume('Crimson Hibiscus', dog(near(crimsonhibiscus), { wrinkles: false, eyes: false })),
  friendsgiving: costume('Friendsgiving', dog(near(friendsgiving, 0.65), { wrinkles: false, eyes: { one: 1, r: 0.18, up: 0.04, open: 0.15, slant: 0.35, pupil: 0.08 } })),
  pressstart: costume('Press Start', dog(near(pressstart), { wrinkles: false, eyes: false })),
  seraphim: costume('Seraphim', dog(near(seraphim, 0.55), { wrinkles: false, eyes: false })),
  technopriest: costume('Technopriest', dog(near(technopriest), { ears: true, wrinkles: false, eyes: { r: 0.17, up: 0.03, at: 0.37, open: 0.1, slant: 0.25, pupil: 0.08, look: [0, 0.01] } })),
  emperorsguard: costume("Emperor's Guard", dog(near(emperorsguard, 0.55), { wrinkles: false, eyes: false })),
};
