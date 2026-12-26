// The dog under the costumes of Artkey's Sirius. The first two hundred look out from under a glass dome (that one is in
// models.js); nearly every later one has a bare face and a hat, a mask or a whole head of its own. All of them share the
// block with cat ears, the ear cups, the jowls with the ribbed collar, the furry shoulders and the paws. A costume builds
// on that with the helpers here, and is listed in costumes.js.
//
// The face leans back 30 degrees, and the game looks straight at it: x runs across, v up the face, n out of it towards
// the player. So whatever is drawn at (x, v) is seen just there. h is how far a place is above the bare forehead.

import {
  begin, add, melt, carve, paint, dist, clamp, smax, smooth, egg, ball, limb, line, disc, poly, cap, tube,
} from '../../render/sdf.js';
import { every } from '../parts.js';

const { abs, max, min, hypot, sin, cos, atan2 } = Math;

/** The parts, the nine of the dome first. A costume may use the others for whatever it has: see the names. */
export const SIRIUS_PARTS = ['body', 'visor', 'fur', 'muzzle', 'nose', 'pad', 'suit', 'paw', 'collar', 'eye', 'iris', 'lid', 'gear', 'trim', 'gem', 'horn', 'hair', 'tooth', 'tongue', 'mark', 'extra'];
export const [BODY, VISOR, FUR, MUZZLE, NOSE, PAD, SUIT, PAW, COLLAR, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA] = SIRIUS_PARTS.keys();
const FALLBACK = { muzzle: 'fur', suit: 'body', paw: 'fur', pad: 'body', collar: 'body', lid: 'fur', gear: 'body', trim: 'pad', gem: 'visor', horn: 'gear', hair: 'fur', mark: 'trim', extra: 'gear' };
const DEFAULTS = { nose: '#1b171a', visor: '#1d1b26', eye: '#f1ede2', iris: '#1b171a', tooth: '#efe8d4', tongue: '#c8404c' };

/** An entry of the list of costumes: who wears it (a name, several, or a rule), its shape, and the ray step. */
export const costume = (who, map, step = 0.6) => ({
  map, step, mats: SIRIUS_PARTS, fallback: FALLBACK, defaults: DEFAULTS,
  of: typeof who === 'function' ? who : Array.isArray(who) ? (name) => who.includes(name) : (name) => name === who,
});

const LC = 0.866, LS = 0.5;
const EAR = [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3], SMILE = [0, -0.44, 0.08, -0.48, 0.18, -0.55, 0.32, -0.55, 0.52, -0.46, 0.7, -0.27];

/** How far above the bare forehead: hats, masks and hair are laid on with it. */
export const brow = (x, v, n) => egg(x, v - 0.14, n - 0.02, 0.84, 0.76, 0.68);

/**
 * The dog, wearing `wear(x, v, n, ax, h, y, z)`, which adds to it last. Leave out what a costume hides or replaces:
 * ears, cups, face (forehead), eyes, smile, muzzle, nose, collar, paws. eyes may be settings for `eyes` below.
 */
export const dog = (wear, { ears = true, cups = true, face = true, eyes: look = {}, smile = true, muzzle = true, nose = true, collar = true, paws = true, wrinkles = true } = {}) => (x, y, z) => {
  // Far away there is only a ball that holds everything.
  const far = hypot(x, y, z - 0.6) - 1.72;
  if (far > 0.25) return far;
  const ax = abs(x), v = y * LC + (z - 0.55) * LS, n = (z - 0.55) * LC - y * LS;
  begin();
  // The shell behind, a square block with the ears, and in front of it the suit.
  add(smax(cap(x, y, z, 0.88, 0.22, 0, 1.0), n - 0.08, 0.1), BODY);
  paint(max(v + 0.12, -0.16 - n), SUIT);
  if (ears && v > 0.2) add(smax(poly(ax, v, EAR), abs(n + 0.12) - 0.24 + 0.26 * (v - 0.3), 0.07) * 0.9, BODY);
  if (cups) {
    const cv = v - 0.1, cn = n - 0.04, cr = hypot(cv, cn);
    add(smax(cr - 0.34, abs(ax - 0.94) - 0.11, 0.07), PAD);
    if (ax > 1) carve(max(abs(cr - 0.2) - 0.025, 1.02 - ax), 0.02, PAD);
  }
  const h = brow(x, v, n);
  if (face) add(h, FUR);
  if (v < 0.15) {
    const near = egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58), a = near < 0.35 ? atan2(v + 0.2, ax) : 0, fur = near < 0.35 ? sin(a * 26 + 2 * sin(hypot(ax, v) * 9)) : 0;
    melt(egg(ax - 0.72, v + 0.72, n + 0.04, 0.33, 0.42, 0.34) - 0.014 * fur, 0.08, SUIT);
    if (collar) add((hypot((hypot(ax / 0.88, (v + 0.2) / 0.79) - 1) * 0.82, n - 0.12) - 0.14 - 0.018 * sin(a * 44)) * 0.75, COLLAR);
    melt(near - 0.012 * fur * smooth(0.45, 0.8, hypot(ax, v + 0.3)), face ? 0.16 : 0.02, FUR);
    if (paws && v < -0.7) { add(egg(ax - 0.34, v + 0.98, n - 0.16, 0.19, 0.17, 0.2), PAW); melt(egg(every(ax - 0.34, 3, 0.12), v + 1.06, n - 0.3, 0.07, 0.09, 0.08), 0.02, PAW); }
  }
  if (n > 0.2 && dist() < 0.2) {
    if (muzzle) snout(x, v, n, ax);
    if (smile) grin(ax, v, n);
    if (face && wrinkles && v > 0.1) for (let i = 0; i < 2; i++) { const w = v - 0.4 - 0.17 * i + 0.1 * cos(ax * 7); carve(max(hypot(w, h) - 0.022, ax - 0.42 + 0.08 * i), 0.05); }
    if (nose) add(egg(x, v + 0.2 - 0.2 * ax, n - 0.79, 0.16, 0.1, 0.09), NOSE);
    if (look) eyes(x, v, n, look);
  }
  if (wear) wear(x, v, n, ax, h + max(0, -0.3 - n) * 1.5, y, z);   // what is laid on the head ends behind it
  return dist();
};

/** The muzzle: two fat flews that hang on either side of a split under the nose. */
export const snout = (x, v, n, ax = abs(x)) => {
  melt(egg(ax - 0.1, v + 0.36, n - 0.6, 0.3, 0.2, 0.22), 0.08, MUZZLE);
  // Folds that run from the nose down round the flews, as if it had been told off.
  if (v > -0.5) { const b = dist(); melt(limb(ax, v, b, 0.13, -0.12, 0, 0.44, -0.26, 0, 0.05, 0.035), 0.06, FUR); }
  // The mouth turns down at both ends, over a small lower lip.
  carve(max(ax - 0.014, v + 0.2, -0.38 - v, -dist() - 0.06), 0.05);
  carve(max(min(line(ax, v, 0, -0.38, 0.17, -0.42, 0.026), line(ax, v, 0.17, -0.42, 0.33, -0.6, 0.03)), -dist() - 0.11), 0.03);
  melt(egg(x, v + 0.52, n - 0.62, 0.16, 0.085, 0.14), 0.03, MUZZLE);
};

/** The crease from under the muzzle up to both cheeks. */
export const grin = (ax, v, n) => {
  let d = 9;
  for (let i = 0; i < 10; i += 2) d = min(d, line(ax, v, SMILE[i], SMILE[i + 1], SMILE[i + 2], SMILE[i + 3], 0.018));
  carve(max(d, 0.36 - ax, -dist() - 0.045), 0.06);
};

/**
 * Two eyes, `at` from the middle, `up` the face and `r` big, `deep` in the face. The upper lid covers them down to
 * `open` (1 is wide open, 0 half shut) and slants down to the nose by `slant`: a dog with a grudge. `pupil` is the size
 * of the iris, `look` moves it, and `lid` is how thick the lids are.
 */
export const eyes = (x, v, n, { at = 0.36, up = 0.08, r = 0.18, deep = 0.5, open = 0.35, slant = 0.35, pupil = 0.095, look = [0, 0], lid = 0.05, skin = LID, white = EYE, iris = IRIS, one = 0 } = {}) => {
  if (one && x * one < 0) return;
  const p = abs(x) - at, q = v - up, d2 = p * p + q * q;
  if (d2 > r * r * 5 || dist() > 0.3) return;
  const cut = q - r * open - slant * p;
  carve(egg(p, q, n - deep - r * 0.75, r * 1.25, r * 1.05, r * 0.7), 0.05, skin);
  add(smax(ball(p, q, n - deep, r), cut, 0.02), white);
  paint(max(hypot(p - look[0] * Math.sign(x || 1), q - look[1]) - pupil, deep - n), iris);
  // Upper lid, a roll that follows the cut, and a bag below.
  const s = slant, e = r * open;
  melt(limb(p, q, n, -r * 1.15, e - s * r * 1.15, deep + r * 0.55, r * 1.2, e + s * r * 1.2, deep + r * 0.35, lid * 1.1, lid), 0.05, skin);
  melt(limb(abs(p), q, n, 0, -r * 0.92, deep + r * 0.62, r * 0.95, -r * 0.45, deep + r * 0.35, lid * 0.8, lid * 0.6), 0.05, skin);
};

// --- What costumes are made of -------------------------------------------------------------------------------------------

/** A plate of outline d (a 2D distance in x and v) laid on the head, from h0 to h1 above it. */
export const plate = (d, h, h0, h1, k = 0.03) => smax(d, max(h0 - h, h - h1), k);

/** A band round the head between two heights of v, t thick. It can sag in the middle by `sag`. */
export const strap = (x, v, h, v0, v1, t, sag = 0) => { const w = v + sag * (1 - x * x); return smax(max(v0 - w, w - v1), h - t, 0.03); };

/** A lock of hair or a feather: a flat tube through points [x, v, n, radius, ...] with grooves along it. */
export const lock = (x, v, n, pts, groove = 0.012, many = 60) => { const d = tube(x, v, n, pts); return d > 0.1 ? d : d + groove * sin((x * 0.8 + v * 0.45) * many); };

/** A ring or a disc that faces the player: goggles, badges, buttons. R across the middle of the ring, r thick; h0 is its height n. */
export const hoop = (x, v, n, R, r, h0) => hypot(hypot(x, v) - R, n - h0) - r;
export const button = (x, v, n, R, h0, t, k = 0.03) => smax(hypot(x, v) - R, abs(n - h0) - t, k);

/** A cone that bends, from the head at [x, v, n] along points, thinner to the tip, with rings if `rings`. */
export const horn = (x, v, n, pts, rings = 0) => { const d = tube(x, v, n, pts); return rings && d < 0.1 ? d + 0.012 * sin(hypot(x - pts[0], v - pts[1], n - pts[2]) * rings) : d; };

export { clamp, disc };
