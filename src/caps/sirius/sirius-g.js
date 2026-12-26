// Costumes of Artkey's Sirius, group g: see sirius.js for the dog under them. Many of these came out of the same mold and
// differ in their paint, so there are four shared heads here (gape, toon, human, cadet) and one of its own.

import {
  costume, dog, plate, hoop, clamp, BODY, VISOR, FUR, MUZZLE, PAD, SUIT, PAW, COLLAR, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, material, disc, poly, line, egg, ball, limb, tube, smax, smooth } from '../../render/sdf.js';
import { supple } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, round, PI } = Math;

/** Recolor only what is of the part `from`. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(d, to); };
/** A line of any number of corners, r wide. */
const trail = (x, v, p, r) => { let d = 9; for (let i = 0; i < p.length - 2; i += 2) d = min(d, line(x, v, p[i], p[i + 1], p[i + 2], p[i + 3], r)); return d; };
/** A drip that runs from (a, v0) down to v1 and is fat at its end. */
const drip = (x, v, a, v0, v1, r) => min(max(abs(x - a) - r * 0.75, v - v0, v1 - v), disc(x - a, v - v1, r));
/** A tube of hair. c is measured across the strands, `many` says how fine they are. */
const strands = (x, v, n, pts, c, many = 50, deep = 0.013) => { const d = tube(x, v, n, pts); return d > 0.1 ? d : d + deep * sin(c * many); };
/** The inside of the ears, seen from the front only. */
const EAR_IN = [0.89, 0.99, 0.46, 0.79, 0.6, 0.5, 0.89, 0.5];
const inner = (ax, v, n) => max(poly(ax, v, EAR_IN), -0.14 - n);

// --- The helmet with two gaping mouths: Chicken-Or-Egg, Infinite Void, Gobble Gore ------------------------------------------
// A shiny dome down to the nose. Each half of it is a little face of its own: two holes for eyes and a wide open mouth, out
// of which hangs a fat tongue, the left one short, the right one long.
const LICK_L = supple([-0.4, 0.34, 0.4, 0.17, -0.42, 0.24, 0.78, 0.215, -0.44, 0.05, 0.93, 0.235, -0.45, -0.1, 0.9, 0.215]);
const LICK_R = supple([0.42, 0.34, 0.4, 0.17, 0.46, 0.24, 0.76, 0.21, 0.53, 0.04, 0.92, 0.225, 0.61, -0.2, 0.9, 0.225, 0.66, -0.38, 0.8, 0.195]);
const gape = (x, v, n, ax, y) => {
  if (v < -0.75) return;
  const roll = 0.08 * smooth(-0.08, 0.03, x) * (1 - smooth(0.06, 0.36, x));
  const dome = egg(x, v - 0.28, n - 0.06, 0.92, 0.78, 0.78);
  add(smax(smax(dome - roll, -0.11 - v, 0.08), max(y - 0.97, -0.3 - n), 0.08), GEAR);
  if (dome > 0.5) return;
  if (dome > -0.4 && n > 0) {
    carve(max(line(x, v, -0.06, 1.2, -0.06, -0.2, 0.014), -0.05 - dome), 0.06);
    carve(max(disc(ax - 0.41, v - 0.52, 0.25, 0.27), 0.3 - n), 0.06, TONGUE);
    const hole = min(ball(ax - 0.18, v - 0.9, n - 0.52, 0), ball(ax - 0.65, v - 0.78, n - 0.34, 0));
    tint(hole - 0.125, GEAR, EYE);
    carve(hole - 0.08, 0.03, IRIS);
  }
  add(tube(x, v, n, x < 0 ? LICK_L : LICK_R), HORN);
};
const GAPE = { eyes: false, wrinkles: false };

// Chicken-Or-Egg: yolk yellow, red throats, and boiled eggs with a run of yolk for tongues, on a fox.
const CHEEK = [0.1, -0.1, 0.14, -0.27, 0.3, -0.34, 0.4, -0.3, 0.46, -0.44, 0.54, -0.38, 0.62, -0.56, 0.7, -0.44, 0.84, -0.58, 1, -0.3, 1, 0.3, 0, 0.3];
const chicken = (x, v, n, ax, h, y) => {
  gape(x, v, n, ax, y);
  tint(min(disc(x + 0.37, v - 0.05, 0.13, 0.09), disc(x + 0.28, v - 0.11, 0.06, 0.1), disc(x - 0.7, v - 0.04, 0.09, 0.16)), HORN, TRIM);
  tint(poly(ax, v, CHEEK), FUR, SUIT);
  tint(ax - 0.6, SUIT, PAW);
  if (v > 0.3) { tint(inner(ax, v, n), BODY, EXTRA); tint(max(0.3 - v, min(-0.16 - n, 0.86 - v)), BODY, SUIT); }
};

// Gobble Gore: pale pink and black throats, red raw tongues with a mouth full of teeth at the tip, blood all over.
const GORE = [[-0.3, 1, 0.84, 0.03], [0.06, 1.1, 0.02, 0.045], [0.2, 0.75, -0.02, 0.03], [-0.76, 0.5, 0.24, 0.03]], RUN = [[-0.64, -0.1, -0.46, 0.045], [-0.4, -0.1, -0.72, 0.055], [-0.2, -0.58, -0.84, 0.04], [0.17, -0.3, -0.52, 0.04], [0.34, -0.5, -0.82, 0.045], [0.7, -0.2, -0.66, 0.06]];
const gobble = (x, v, n, ax, h, y) => {
  gape(x, v, n, ax, y);
  const m = material(), wave = 0.025 * sin(v * 9);
  if (n > 0.1 && (m === GEAR || m === FUR || m === MUZZLE)) { let d = 9; for (const [a, b, c, r] of m === GEAR ? GORE : RUN) d = min(d, drip(x + wave, v, a, b, c, r)); paint(d, GEM); }
  tint(line(ax, v, 0.42, -1.2, 0.3, -0.8, 0.045), PAW, GEM);
  if (m === HORN) {
    // The little mouths.
    const bite = min(disc(x + 0.43, v + 0.12, 0.14, 0.065), disc(x - 0.68, v + 0.42, 0.09, 0.06)), t = x < 0 ? 0.12 : 0.42;
    paint(bite, IRIS); paint(max(bite + 0.015, hypot((((x * 15) % 1) + 1) % 1 - 0.5, (v + t) * 15) - 0.36), TOOTH);
  }
  tint(min(-0.25 - x + 0.1 * sin(v * 9), v + 0.68), SUIT, PAW);
  tint(line(ax, v, 0.66, -0.6, 0.6, -1.0, 0.04), PAW, GEM);
};

// Infinite Void: black and full of colored glitter, and every edge drawn after with a white line, like ink the wrong way round.
const arc = (x, v, a, b, w, t) => max(abs(line(x, v, a, b - t, a, b, w)) - 0.02, b - t - v);
const voided = (x, v, n, ax, h, y) => {
  gape(x, v, n, ax, y);
  const m = material();
  if (m === GEAR && n > 0) paint(min(arc(ax, v, 0.41, 0.52, 0.31, 0.26), abs(ball(ax - 0.18, v - 0.9, n - 0.52, 0.115)) - 0.02, abs(ball(ax - 0.65, v - 0.78, n - 0.34, 0.115)) - 0.02, arc(ax, v, 0.8, 0.4, 0.045, 0.16), abs(v + 0.08) - 0.02), EYE);
  if (m === HORN) { const p = x < 0 ? line(x, v, -0.42, 0.24, -0.45, -0.1, 0.165) : trail(x, v, [0.46, 0.24, 0.53, 0.04, 0.64, -0.36], 0.155); paint(abs(p) - 0.02, EYE); }
  if ((m === FUR || m === MUZZLE) && n > 0.1) {
    const p = x + 0.06, q = v + 0.76, star = hypot(p, q);
    paint(min(abs(hypot(ax / 0.8, (v + 0.3) / 0.56) - 1) * 0.6 - 0.016, trail(ax, v, [0, -0.44, 0.22, -0.56, 0.45, -0.5, 0.7, -0.28], 0.016), star > 0.2 ? 9 : star - 0.035 - 0.11 * abs(cos(2 * atan2(q, p))) ** 5), EYE);
  }
  if (m === PAD) paint(abs(hypot(v - 0.1, n - 0.04) - 0.29) - 0.02, EYE);
};

// --- The cartoon of the thirties: Sugar Fluff, Deadbeats, Classic Toon -----------------------------------------------------
// Two tall eyes in thick frames that stand side by side on the muzzle, each with a notch like a cake that has been cut,
// and a mane of fat tufts all round them, up into the ears.
const TUFT_EAR = supple([0.46, 0.58, 0.36, 0.12, 0.62, 0.76, 0.2, 0.11, 0.82, 0.95, 0.03, 0.02], 2), TUFT_EAR2 = [0.62, 0.54, 0.3, 0.11, 0.78, 0.72, 0.1, 0.07, 0.86, 0.82, 0.04, 0.02];
const toon = (x, v, n, ax, h) => {
  if (v < -0.4 || h > 0.45) return;
  const e = line(ax, v, 0.245, -0.12, 0.27, 0.46, 0);
  if (v > -0.25) {
    // Three rows of tufts that point away from the eyes, one row over the gaps of the next.
    const X = x / 0.98, V = (v - 0.1) / 0.86, r = hypot(X, V), a = atan2(X, V);
    add(smax(h - 0.02, -0.12 - v, 0.05), HAIR);
    for (let i = 0; i < 3; i++) {
      const s = 0.31, o = (i & 1) * 0.5, k = clamp(round(a / s - o), -6 - o * 2, 6) + o, t = a - k * s, R = 0.86 - 0.17 * i + 0.03 * sin(k * 5);
      if (abs(k * s) < 1.95) melt(smax(limb(r * cos(t), r * sin(t), h, R - 0.2, 0, 0.05 + 0.01 * i, R + 0.06, 0, 0.02 * i, 0.09, 0.025) * 0.9, 0.21 - e, 0.03), 0.025, HAIR);
    }
    if (v > 0.4) add(min(tube(ax, v, n, TUFT_EAR), tube(ax, v, n, TUFT_EAR2)), HAIR);
  }
  if (n < 0.3) return;
  add(plate(e - 0.235, h, -0.1, 0.2, 0.11), LID);
  carve(max(e - 0.145, 0.09 - h), 0.05, IRIS);
  add(plate(max(poly(side(x), v, [0.2, 0.3, -0.045, 0.1, 0.2, -0.02]), e - 0.17), h, -0.1, 0.15, 0.04), LID);
};
const TOON = { eyes: false, wrinkles: false }, side = (x) => (x < 0 ? x + 0.26 : x - 0.26);

// Sugar Fluff: candy floss blue on pink, and eyes that melt from pink to turquoise with a white crack in them.
const sugar = (x, v, n, ax, h) => {
  toon(x, v, n, ax, h);
  if (n > 0.3 && v < 0.6) tint(trail(side(x), v, [0.05, 0.46, -0.05, 0.3, 0.03, 0.18, -0.07, 0.0, -0.03, -0.16], 0.026), IRIS, EXTRA);
};

// Deadbeats: the same in white and mouse gray, with black eyes that have a dull gleam.
const glint = (x, v, n) => { if (n > 0.3) tint(disc(side(x) - 0.07, v - 0.42, 0.04, 0.1), IRIS, EXTRA); };
const deadbeats = (x, v, n, ax, h) => { toon(x, v, n, ax, h); glint(x, v, n); };

// Classic Toon: black and white, the lower half of the face a skull whose teeth run down the chin.
const SKULL = [0, 0.2, 1, 0.2, 0.86, -0.22, 0.74, -0.4, 0.54, -0.5, 0.36, -0.56, 0.26, -0.62, 0, -0.62];
const classic = (x, v, n, ax, h) => {
  toon(x, v, n, ax, h); glint(x, v, n);
  if (v < 0.2 && n > 0) { let d = poly(ax, v, SKULL); for (const [a, b] of [[0.07, -0.86], [0.24, -0.8]]) d = min(d, drip(ax, v, a, -0.5, b, 0.062)); tint(-d, FUR, HAIR); }
  tint(hypot(ax - 0.34, v + 1.02) - 0.13, PAW, FUR);
  tint(trail(ax, v, [0.98, -0.5, 0.86, -0.78, 0.6, -0.92], 0.05), SUIT, FUR);
  if (v > 0.4) tint(inner(ax, v, n), BODY, EXTRA);
  add(egg(x, v + 0.95, n - 0.3, 0.17, 0.06, 0.12), TRIM);
};

// --- The human face: Sphinxter, Bark Kent, Hemohound ------------------------------------------------------------------------
// A man's forehead in folds, brows, the bridge of a nose and small tired eyes with bags, with the dog's muzzle under it.
const LID_UP = supple([-0.21, -0.03, 0.55, 0.03, -0.09, 0.09, 0.62, 0.045, 0.07, 0.095, 0.61, 0.045, 0.22, -0.02, 0.5, 0.03], 2), LID_LOW = supple([-0.21, -0.03, 0.57, 0.025, -0.07, -0.1, 0.63, 0.03, 0.08, -0.095, 0.6, 0.03, 0.22, -0.02, 0.5, 0.02], 2), BAG = supple([-0.23, -0.08, 0.62, 0.02, -0.08, -0.2, 0.64, 0.035, 0.1, -0.19, 0.6, 0.035, 0.27, -0.07, 0.46, 0.02], 2);
const human = (x, v, n, ax, h, look = 0) => {
  if (n < 0.1 || h > 0.3 || v < -0.3) return;
  const p = ax - 0.37, q = v - 0.1;
  melt(limb(ax, v, h, 0.12, 0.27, 0.02, 0.62, 0.25, 0.0, 0.07, 0.05), 0.12, FUR);
  melt(limb(x, v, n, 0, 0.32, 0.6, 0, -0.1, 0.78, 0.07, 0.11), 0.12, FUR);
  for (let i = 0; i < 4; i++) carve(max(hypot(v - 0.45 - 0.088 * i + 0.03 * cos(ax * 8), h - 0.01) - 0.022, ax - 0.56 + 0.04 * i), 0.05);
  if (abs(p) > 0.4 || abs(q) > 0.35) return;
  carve(egg(p, q, n - 0.74, 0.25, 0.17, 0.17), 0.08, LID);
  add(ball(p, q, n - 0.42, 0.18), EYE);
  const g = hypot(x - (x < 0 ? -0.37 : 0.37) - look, q);
  if (n > 0.5) { tint(g - 0.08, EYE, IRIS); tint(g - 0.036, IRIS, MARK); }
  melt(tube(p, q, n, LID_UP), 0.02, LID); melt(tube(p, q, n, LID_LOW), 0.02, LID);
  melt(tube(p, q, n, BAG), 0.06, LID);
};
const HUMAN = { eyes: false, wrinkles: false };
// Hair combed over the top in a flat bow, from one side to the other.
const COMB = [[-0.36, 0.76, 0.34, 0.03, -0.14, 0.9, 0.36, 0.1, 0.16, 0.92, 0.36, 0.11, 0.44, 0.76, 0.36, 0.03], [-0.36, 0.72, 0.42, 0.02, -0.12, 0.82, 0.46, 0.08, 0.16, 0.83, 0.47, 0.09, 0.42, 0.68, 0.44, 0.02], [-0.3, 0.88, 0.14, 0.08, 0, 1.0, 0.14, 0.1, 0.28, 0.94, 0.14, 0.09, 0.46, 0.82, 0.18, 0.04]].map((t) => supple(t, 2));
const comb = (x, v, n, m) => { if (v > 0.5 && n > -0.2) for (const t of COMB) melt(strands(x, v, n, t, v + 1.1 * (x - 0.04) ** 2, 60, 0.014), 0.03, m); };

// Sphinxter: gold and dark blue stripes like a pharaoh's cloth, painted eyes that look to the right, a scarab on the collar.
const sphinx = (x, v, n, ax, h) => {
  human(x, v, n, ax, h, 0.05);
  if (v > -0.1 && h < 0.4) add(smax(plate(-disc(x, v - 0.1, 0.77, 0.68), h, -0.1, 0.06, 0.04), -0.12 - v, 0.04), GEAR);
  comb(x, v, n, HORN);
  if (n > 0.3) add(smax(tube(ax, v, h, [0.16, 0.28, 0.04, 0.03, 0.36, 0.37, 0.05, 0.045, 0.62, 0.26, 0.02, 0.025]), -0.2 - v, 0.02), HAIR);
  if (n > 0.3 && v > -0.1 && v < 0.35) tint(min(line(ax, v, 0.5, 0.1, 0.68, 0.08, 0.02), abs(disc(ax - 0.37, v - 0.1, 0.2, 0.1)) - 0.03), LID, HAIR);
  const m = material();
  if (m === HORN) { paint(-1, GEAR); paint(sin((x * 0.8 + v * 0.35) * 32), TRIM); }
  if (m === BODY && v > 0.3) paint(max(sin((v * 0.9 - abs(ax - 0.76) * 1.3) * 26) - 0.1, -0.2 - n), TRIM);
  if (m === PAD) { const a = atan2(v - 0.1, n - 0.04), r = hypot(v - 0.1, n - 0.04); paint(max(sin(a * 12), 0.2 - r), TRIM); paint(abs(r - 0.1) - 0.03, TRIM); }
  if (m === COLLAR) paint(sin(atan2(v + 0.2, ax) * 22), TRIM);
  if (m === SUIT) paint(sin(atan2(v + 0.2, ax) * 20 + 0.8) + 0.5, GEAR);
  if (v < -0.6) { const d = hypot(x, v + 0.98); add(smax(smax(d - 0.2, -0.99 - v, 0.03), abs(n - 0.52) - 0.09, 0.04), GEAR); tint(max(d - 0.14, -0.95 - v), GEAR, HAIR); }
};

// Bark Kent: neat black hair with a curl on the forehead, straight brows, pale blue eyes, pink cheeks, a red cape on blue.
const CURL = [0.06, 0.8, -0.08, 0.75, -0.13, 0.66, -0.1, 0.57, 0.0, 0.54, 0.08, 0.59, 0.07, 0.66];
const kent = (x, v, n, ax, h) => {
  human(x, v, n, ax, h); comb(x, v, n, HAIR);
  if (n > 0.2 && v > 0.1) {
    add(smax(trail(x, v, CURL, 0.036), abs(h) - 0.04, 0.03), HAIR);
    add(tube(ax, v, h, [0.17, 0.33, 0.04, 0.045, 0.42, 0.37, 0.045, 0.055, 0.63, 0.25, 0.02, 0.03]), HAIR);
  }
  tint(disc(ax - 0.66, v + 0.22, 0.13, 0.08), FUR, EXTRA);
  tint(-0.62 - v, SUIT, COLLAR);
  if (v < 0 && v > -0.4) add(ball(ax - 0.93, v + 0.2, n - 0.18, 0.09), GEAR);
  if (v < -0.7) add(egg(x, v + 1.0, n - 0.36, 0.18, 0.07, 0.1), GEAR);
};

// Hemohound: a violet vampire with thin white hair, red eyes in dark hollows, two fangs and blood under one of them.
const hemo = (x, v, n, ax, h, y, z) => {
  human(x, v, n, ax, h); comb(x, v, n, HAIR);
  if (v < -0.3 && n > 0.1) {
    add(limb(ax, v, n, 0.23, -0.49, 0.73, 0.24, -0.63, 0.74, 0.05, 0.012), TOOTH);
    tint(min(drip(x, v, -0.3, -0.5, -0.76, 0.045), disc(x + 0.3, v + 0.56, 0.08, 0.06)), FUR, GEM);
    tint(poly(ax, v, [0.5, -0.5, 0.74, -0.32, 1, -0.1, 1, -0.9, 0.6, -0.9, 0.48, -0.68]), FUR, SUIT);
  }
  if (v < -0.7) add(egg(x, v + 1.0, n - 0.22, 0.25, 0.14, 0.22) + 0.008 * sin(v * 60), EXTRA);
  tint(max(0.88 - ax, z - 0.8, v - 0.32), BODY, GEM);
};

// --- The peaked cap: Old Shuck, Top Dog --------------------------------------------------------------------------------------
// A schoolboy's cap pulled low, with a round badge and a panel of ripples, a bright edge along its peak, hair in tufts
// where the ears would be, thick brows that run down to the nose and a hard look.
const CROWN = [0, 0.5, 0.76, 0.5, 0.84, 0.68, 0.76, 0.92, 0.52, 1.06, 0, 1.12];
const PEAK = supple([-0.86, 0.42, 0.16, 0.04, -0.58, 0.46, 0.66, 0.045, -0.2, 0.44, 0.88, 0.05, 0.2, 0.44, 0.88, 0.05, 0.58, 0.46, 0.66, 0.045, 0.86, 0.42, 0.16, 0.04]);
const EAR_HAIR = [[0.66, 0.68, 0.0, 0.16, 0.8, 0.94, 0.0, 0.12, 0.92, 1.16, -0.04, 0.02], [0.78, 0.5, 0.04, 0.14, 0.92, 0.74, 0.02, 0.11, 1.02, 0.98, -0.04, 0.02], [0.5, 0.86, -0.06, 0.13, 0.62, 1.02, -0.06, 0.09, 0.72, 1.17, -0.08, 0.02]].map((t) => supple(t, 2));
const SIDE_HAIR = [[0.72, 0.42, 0.34, 0.1, 0.83, 0.2, 0.28, 0.12, 0.84, -0.12, 0.28, 0.03], [0.68, 0.36, 0.44, 0.08, 0.74, 0.12, 0.42, 0.08, 0.74, -0.1, 0.4, 0.03]].map((t) => supple(t, 2));
const cadet = (x, v, n, ax, h, y) => {
  if (v > 0.2 && n < 0.4) for (const t of EAR_HAIR) melt(strands(ax, v, n, t, ax * 0.87 - v * 0.5, 52, 0.02), 0.02, HAIR);
  if (v > -0.4 && v < 0.7) for (const t of SIDE_HAIR) melt(strands(ax, v, n, t, ax + 0.25 * v, 60, 0.018), 0.02, HAIR);
  if (v > 0.2 && h < 0.5) {
    add(smax(plate(poly(ax, v, CROWN), h, -0.15, 0.17, 0.07), y - 1.0, 0.05), GEAR);
    if (n > 0.1) {
      carve(max(min(line(x, v, 0.07, 0.5, 0.09, 1.02, 0.016), line(x, v, 0.52, 0.5, 0.48, 0.98, 0.016)), 0.12 - h), 0.05);
      // Ripples, one bow over the other.
      const r = hypot((x - 0.29) / 0.75, v - 0.58);
      if (x > 0.11 && x < 0.48 && v > 0.55 && r < 0.42) { const w = abs(((r * 7.5) % 1) - 0.5) - 0.24; if (h < 0.3) melt(max(w * 0.13, h - 0.2, 0.1 - h, x - 0.46, 0.12 - x), 0.02, GEAR); tint(w, GEAR, VISOR); }
      add(plate(hypot(x + 0.14, v - 0.77) - 0.155, h, 0.05, 0.24, 0.05), TRIM);
    }
    // The peak: a thick tongue that leans out over the brows.
    add(smax(egg(x, v - 0.53, n - 0.26, 0.88, 0.12, 0.64), -0.1 - n, 0.05), GEAR);
    add(tube(x, v, n, PEAK), TRIM);
  }
  if (n > 0.3 && v > -0.2 && v < 0.5) {
    add(tube(ax, v, h, [0.1, 0.17, 0.06, 0.05, 0.3, 0.27, 0.05, 0.07, 0.64, 0.36, 0.02, 0.045]), MARK);
    tint(hypot(ax - 0.34, v - 0.01) - 0.038, IRIS, MARK);
  }
  if (material() === PAD) paint(0.21 - hypot(v - 0.1, n - 0.04), VISOR);
};
const CADET = { ears: false, wrinkles: false, eyes: { at: 0.36, up: 0.02, r: 0.16, deep: 0.49, open: 0.05, slant: 0.4, pupil: 0.075, look: [-0.02, -0.01], lid: 0.045 } };

// Old Shuck: all of it in black, gray and white, with a goatee.
const shuck = (x, v, n, ax, h, y) => {
  cadet(x, v, n, ax, h, y);
  if (v < -0.4 && n > 0.2) melt(strands(x, v, n, [0, -0.54, 0.64, 0.13, 0, -0.74, 0.63, 0.15, 0.02, -0.98, 0.56, 0.05], x, 60), 0.05, EXTRA);
  tint(min(line(ax, v, 0.45, -0.34, 0.8, -0.16, 0.03), line(ax, v, 0.5, -0.5, 0.84, -0.36, 0.03), line(ax, v, 0.45, -0.66, 0.74, -0.6, 0.03)), FUR, LID);
};

// Top Dog: a pink face sewn into purple cheeks, a gold edge and badge, and a red scarf.
const SEAM = [-0.2, -0.88, -0.2, 0.5, 0.66, 0.5, 0.62, 0.05, 0.52, -0.12, 0.46, -0.4, 0.38, -0.62, 0.32, -0.8, 0.22, -0.72, 0.15, -0.88, 0.07, -0.76, 0, -0.88];
const top = (x, v, n, ax, h, y) => {
  cadet(x, v, n, ax, h, y);
  if (n > 0.1) { const d = poly(ax, v, SEAM); tint(d, FUR, EXTRA); tint(abs(d) - 0.018, FUR, MARK); tint(abs(d) - 0.018, EXTRA, MARK); tint(-0.48 - v, EXTRA, MUZZLE); }
  const m = material();
  if (m === SUIT) { paint(sin(ax * 9 + 4 * v) - 0.2, EXTRA); paint(0.35 - sin(ax * 7 - 8 * v), TRIM); }
};

// --- Mr. 1900s ---------------------------------------------------------------------------------------------------------------
// A white hat with a wide wavy brim. Goggles sit over his right eye and hold a half ring under the other, a red one; more of
// them on the hat, one lens black and the other a clock. A black waxed mustache and a pointed goatee.
const BRIM = supple([-0.94, 0.12, 0.08, 0.1, -0.78, 0.35, 0.48, 0.13, -0.42, 0.49, 0.74, 0.13, 0, 0.45, 0.84, 0.13, 0.42, 0.48, 0.74, 0.13, 0.78, 0.34, 0.48, 0.13, 0.94, 0.08, 0.08, 0.1]);
const WHISKER = supple([0, -0.34, 0.88, 0.07, 0.16, -0.36, 0.87, 0.1, 0.34, -0.48, 0.79, 0.085, 0.5, -0.59, 0.7, 0.055, 0.61, -0.54, 0.64, 0.04, 0.58, -0.46, 0.65, 0.035]);
const HOLDER = supple([-0.24, 0.14, 0.8, 0.045, -0.06, 0.2, 0.84, 0.045, 0.1, 0.16, 0.82, 0.045, 0.17, 0.02, 0.74, 0.04, 0.32, -0.12, 0.7, 0.045, 0.52, -0.12, 0.62, 0.045, 0.64, 0.0, 0.5, 0.035], 2);
const goggle = (x, v, n, R, r, h0, glass) => { add(smax(hypot(x, v) - R - r * 0.4, max(n - h0, h0 - 0.3 - n), 0.04), TRIM); add(hoop(x, v, n, R, r, h0), TRIM); add(egg(x, v, n - h0 + 0.02, R, R, glass === GEM ? 0.09 : 0.045), glass); };
const mister = (x, v, n, ax, h, y) => {
  if (v > 0 && h < 0.6) {
    add(smax(egg(x, v - 0.55, n, 0.76, 0.52, 0.74), y - 0.98, 0.06), GEAR);
    tint(abs(v - 0.64 + 0.1 * ax) - 0.022, GEAR, HORN);
    melt(tube(x, v, n, BRIM), 0.05, GEAR);
  }
  if (n > 0 && v > 0.3) {
    goggle(x + 0.25, v - 0.75, n, 0.16, 0.055, 0.78, GEM);
    goggle(x - 0.24, v - 0.84, n, 0.24, 0.05, 0.74, EXTRA);
    const p = x - 0.24, q = v - 0.84, r = hypot(p, q), a = atan2(q, p), s = PI / 4;
    if (n > 0.6 && r < 0.4) {
      add(ball(r - 0.27, 0.27 * (a - s * round(a / s)), n - 0.76, 0.05), TRIM);
      tint(min(line(p, q, 0, 0, 0.12, 0.1, 0.022), line(p, q, 0, 0, 0.07, -0.13, 0.02), line(p, q, 0, 0, -0.15, 0.05, 0.012), max(min(abs(p), abs(q)) - 0.016, 0.16 - r)), EXTRA, MARK);
    }
  }
  if (n > 0 && v < 0.5 && v > -0.3) {
    goggle(x + 0.42, v - 0.07, n, 0.195, 0.06, 0.78, GEM);
    add(tube(x, v, n, HOLDER), TRIM);
    add(tube(x, v, n, [-0.6, 0.08, 0.7, 0.06, -0.84, 0.06, 0.34, 0.06, -0.94, 0.06, 0.0, 0.05]), TRIM);
  }
  if (v < -0.2 && n > 0.3) { add(tube(ax, v, n, WHISKER), HAIR); add(strands(x, v, n, [0, -0.62, 0.69, 0.1, 0, -0.74, 0.68, 0.08, 0, -0.9, 0.62, 0.015], x, 70, 0.01), HAIR); }
  if (v < -0.7) add(egg(x, v + 0.95, n - 0.36, 0.17, 0.07, 0.1), TRIM);
  const m = material();
  if (m === SUIT) { paint(min(max(sin(ax * 16 + v * 24), 0.72 - ax, -0.66 - v), line(ax, v, 0.5, -0.7, 0.62, -1.05, 0.03)), HORN); paint(min(disc(ax - 0.78, v + 0.8, 0.08, 0.09), disc(ax - 0.92, v + 0.98, 0.07)), MARK); }
  if (m === FUR && v < -0.2) paint(abs(hypot(ax / 0.74, (v + 0.3) / 0.5) - 1) * 0.5 - 0.014, TONGUE);
  if (m === COLLAR) paint(sin(atan2(v + 0.2, ax) * 22), HORN);
  if (m === BODY && v > 0.4) { const d = inner(ax, v, n); paint(d, MARK); paint(max(abs(d) - 0.026, -0.12 - n), HORN); }
  if (m === PAD) paint(abs(hypot(v - 0.1, n - 0.04) - 0.2) - 0.03, HORN);
};

export const COSTUMES = {
  chickenoregg: costume('Chicken-Or-Egg', dog(chicken, GAPE)),
  infinitevoid: costume('Infinite Void', dog(voided, GAPE)),
  gobblegore: costume('Gobble Gore', dog(gobble, GAPE)),
  sugarfluff: costume('Sugar Fluff', dog(sugar, TOON)),
  deadbeats: costume('Deadbeats', dog(deadbeats, TOON)),
  classictoon: costume('Classic Toon', dog(classic, TOON)),
  sphinxter: costume('Sphinxter', dog(sphinx, HUMAN)),
  barkkent: costume('Bark Kent', dog(kent, HUMAN)),
  hemohound: costume('Hemohound', dog(hemo, HUMAN)),
  oldshuck: costume('Old Shuck', dog(shuck, CADET)),
  topdog: costume('Top Dog', dog(top, CADET)),
  mr1900s: costume('Mr. 1900s', dog(mister, { wrinkles: false, eyes: { one: 1, at: 0.4, up: 0.05, r: 0.18, deep: 0.49, open: 0.3, slant: 0.1, pupil: 0.085 } })),
};
