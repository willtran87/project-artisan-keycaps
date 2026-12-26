// Costumes of Artkey's Sirius, group v: see sirius.js for the dog under them.

import {
  costume, dog, plate, hoop, FUR, MUZZLE, SUIT, PAD, PAW, COLLAR, BODY, EYE, IRIS, LID, VISOR, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, swell, disc, poly, line, egg, ball, limb, clamp, smax, smooth } from '../../render/sdf.js';
import { supple } from '../models/models2.js';

const { abs, max, min, sin, cos, atan2, sqrt, round, floor, PI } = Math;
const hypot = (a, b, c = 0) => sqrt(a * a + b * b + c * c);   // several times as fast as the one in Math

// --- Helpers of this group ------------------------------------------------------------------------------------------------

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** What sits on the outer side of the ear cups: a disc, or with r0 a ring, drawn on them. */
const onCup = (v, n, ax, r1, r0 = 0) => { const r = hypot(v - 0.1, n - 0.04); return max(r - r1, r0 - r, 1.0 - ax); };

/** How far (p, q) is from the nearest border of a net of irregular cells, `s` of them to a unit: cracks in rock. */
const cracks = (p, q, s) => {
  p *= s; q *= s;
  const i = floor(p), j = floor(q); let a = 9, b = 9;
  for (let k = 0; k < 9; k++) {
    const e = i + k % 3 - 1, f = j + floor(k / 3) - 1, d = hypot(e + 0.5 + 0.42 * sin(e * 12.9 + f * 78.2) - p, f + 0.5 + 0.42 * sin(e * 39.3 + f * 11.1) - q);
    if (d < a) { b = a; a = d; } else if (d < b) b = d;
  }
  return (b - a) / s / 2;
};

/** The line of the mouth, from under the muzzle up to the cheek: its v at ax. */
const lip = (ax) => ax < 0.32 ? -0.46 - 0.1 * smooth(0.02, 0.24, ax) : -0.56 + 0.3 * smooth(0.3, 0.8, ax);

/** A flat pointed ear of outline P with a hollow in its front, n0 up. */
const ear = (ax, v, n, P, n0, out, inner, rim = 0.055) => {
  if (abs(n - n0) - 0.2 > dist()) return;
  const d = poly(ax, v, P), m = n - n0 + 0.25 * (ax - 0.8);
  add(smax(d - 0.01, abs(m) - 0.08, 0.05) * 0.9, out);
  if (d < 0) carve(max(d + rim, 0.01 - m), 0.03, inner);
};

/** The tube that `supple` made, or 9 if it lies more than k beyond what is there: `wave` of models2.js without its calls, for speed. */
const wave = (x, y, z, t, k = 0.15) => {
  const m = t.mid, a = x - m[0], b = y - m[1], c = z - m[2], o = dist() + k + t.r;
  if (o <= 0 || a * a + b * b + c * c > o * o) return 9;
  let d = 9;
  for (let i = 0, e = t.length - 4; i < e; i += 4) {
    const p = x - t[i], q = y - t[i + 1], r = z - t[i + 2], u = t[i + 4] - t[i], v = t[i + 5] - t[i + 1], w = t[i + 6] - t[i + 2];
    let s = (p * u + q * v + r * w) / (u * u + v * v + w * w); s = s < 0 ? 0 : s > 1 ? 1 : s;
    const f = p - u * s, g = q - v * s, h = r - w * s, l = sqrt(f * f + g * g + h * h) - t[i + 3] - (t[i + 7] - t[i + 3]) * s;
    if (l < d) d = l;
  }
  return d;
};

/** Locks of hair, tubes through points, with grooves that run along them. */
const locks = (x, v, n, list, part, groove = 0.014, many = 60, shine) => {
  for (const t of list) {
    const o = dist();
    if (hypot(x - t.mid[0], v - t.mid[1], n - t.mid[2]) - t.r > o + 0.03) continue;
    let d = 9, side = 0;
    for (let i = 0; i < t.length - 4; i += 4) {
      const a = x - t[i], b = v - t[i + 1], c = n - t[i + 2], p = t[i + 4] - t[i], q = t[i + 5] - t[i + 1], w = t[i + 6] - t[i + 2], k = clamp((a * p + b * q + c * w) / (p * p + q * q + w * w));
      const e = hypot(a - p * k, b - q * k, c - w * k) - t[i + 3] - (t[i + 7] - t[i + 3]) * k;
      if (e < d) { d = e; side = (a * q - b * p) / hypot(p, q, 0.01); }
    }
    if (d > 0.08) { add(d, part); continue; }
    const c = cos(side * many), e = (d + groove * c) * 0.9;
    if (e < o) add(e, shine && c < -0.9 ? shine : part);
  }
};

/** What a costume adds, left out as long as the dog is further away than anything on it can reach. */
const on = (f, reach = 0.5) => (x, v, n, ax, h, y, z) => { if (dist() > reach + 0.12) swell(reach); else f(x, v, n, ax, h, y, z); };

// --- The costumes ---------------------------------------------------------------------------------------------------------

// Venus Fingertrap and Slimebot: the whole forehead is a mouth, wide open, with a ring of big teeth in a zigzag lip. A long
// tongue curls out of it over the muzzle. Venus is a trap plant in red and white over a green striped dog; Slimebot is of
// green metal that runs down over the muzzle, with a blue ring in the throat and an eye on either side.
const MV = 0.45, MA = 0.65, MB = 0.47;
const mawTop = (x, v) => 0.84 * sqrt(max(0, 1 - (x / 0.92) ** 2 - ((v - 0.2) / 0.86) ** 2));
const MAW = [0, 0.52, -0.52, 1.05, -1.05, 1.57, -1.57, 2.1, -2.1, 2.62, -2.62].map((a, i) => {
  const s = sin(a), c = cos(a), w = [0.125, 0.12, 0.11, 0.1, 0.095, 0.09][(i + 1) >> 1], at = (k) => [s * MA * k, MV + c * MB * k], n = mawTop(...at(1.0));
  return supple([...at(1.04), n - 0.1, w * 0.7, ...at(0.86), n, w, ...at(0.6), n + 0.02, 0.025], 1);
});
const LICK = supple([0.16, 0.1, 0.5, 0.1, -0.08, 0.27, 0.78, 0.13, -0.34, 0.24, 0.9, 0.15, -0.46, 0.02, 0.92, 0.15, -0.66, -0.1, 0.84, 0.14, -0.84, 0.0, 0.74, 0.1, -0.9, 0.12, 0.7, 0.05], 2);
const maw = (slime) => (x, v, n, ax, h) => {
  const g = egg(x, v - 0.2, n, 0.92, 0.86, 0.84);
  if (g > 0.5) return;
  add(smax(g, -0.12 - v, 0.05), GEAR);
  if (g > 0.3) { add(g - 0.14, GEAR); add(wave(x, v, n, LICK), TONGUE); return; }   // teeth and lip reach no further
  if (n < -0.2) return;
  const u = atan2(x / MA, (v - MV) / MB) * 6 / PI, zig = 1 - 4 * abs(u - round(u)), e = disc(x, v - MV, MA, MB) - 0.04 * zig;
  add((hypot(e - 0.04, g) - 0.055) * 0.8, HAIR);
  carve(smax(e, 0.2 - n, 0.06) * 0.8, 0.03, MARK);
  if (e < 0.05) {
    // The throat.
    add(limb(x, v, n, 0, 0.72, 0.24, 0, 0.46, 0.42, 0.08, 0.11), TONGUE);
    if (slime) add(hoop(x, v - 0.44, n, 0.24, 0.075, 0.36), VISOR);
  }
  // Only the two nearest teeth: the list runs 0, 1, -1, 2, -2 ... round the mouth.
  const k = round(u), near = (i) => { if (i > 6) i -= 12; if (i < -6) i += 12; if (abs(i) < 6) add(wave(x, v, n, MAW[i > 0 ? 2 * i - 1 : -2 * i]), TOOTH); };
  near(k); near(k + (u > k ? 1 : -1));
  add(wave(x, v, n, LICK), TONGUE);
};
const venus = maw(false), slimy = maw(true);
const venusfingertrap = (x, v, n, ax, h) => {
  const close = dist() < 0.05;
  if (close && v < -0.1 && n > 0.1) {
    const a = atan2(v + 0.2, ax);
    tint(abs(sin(a * 6 + 2 * sin(hypot(ax, v) * 5))) - 0.42, FUR, EXTRA);
  }
  if (close) tint(onCup(v, n, ax, 0.4), PAD, TONGUE);
  if (close && ax > 1) for (const [a, b, r] of [[0, 0.15, 0.07], [0.14, -0.05, 0.06], [-0.13, -0.08, 0.075], [0.02, -0.2, 0.05], [-0.16, 0.14, 0.05]]) paint(max(hypot(n - 0.04 - a, v - 0.1 - b) - r, 1 - ax), HAIR);
  venus(x, v, n, ax, h);
  if (close && v > 0.3 && ax > 0.4 && n > 0) tint(poly(ax, v, [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3]) + 0.09, BODY, TRIM);
  // The blue gum on the right, and white spots on the red.
  if (v < 0.1 && n > 0.3) add(limb(x, v, n, 0.24, -0.07, 0.8, 0.52, 0.0, 0.7, 0.06, 0.05), VISOR);
  if (dist() < 0.05) for (const [a, b, r] of [[0.8, 0.62, 0.1], [-0.8, 0.62, 0.1], [0.44, 0.98, 0.11], [-0.44, 0.98, 0.11]]) tint(hypot(x - a, v - b) - r, GEAR, HAIR);
};
const slimebot = (x, v, n, ax, h) => {
  tint(onCup(v, n, ax, 0.24), PAD, GEAR);
  slimy(x, v, n, ax, h);
  if (n < -0.1) return;
  add(egg(ax - 0.82, v - 0.46, n - 0.3, 0.09, 0.15, 0.13), EYE);
  paint(max(disc(ax - 0.87, v - 0.46, 0.03, 0.08), 0.2 - n), IRIS);
  // Slime down the right side of the muzzle and along the cheeks.
  if (v < 0.15) {
    melt(min(egg(x - 0.44, v + 0.14, n - 0.6, 0.2, 0.24, 0.2), limb(x, v, n, 0.42, -0.2, 0.66, 0.44, -0.48, 0.66, 0.13, 0.05), limb(x, v, n, 0.56, -0.14, 0.6, 0.72, -0.34, 0.5, 0.12, 0.05)), 0.1, GEAR);
    melt(min(limb(x, v, n, -0.44, -0.1, 0.64, -0.46, -0.36, 0.66, 0.12, 0.05), limb(x, v, n, -0.6, -0.1, 0.54, -0.68, -0.32, 0.5, 0.1, 0.05)), 0.1, GEAR);
  }
};

// Bloodsucker and Lavabeast: the forehead is split from the crown down to the nose, a mouth on its side with blunt teeth on either hand,
// and the round eyes sit at the temples. Bloodsucker is a blue dog with blood round its muzzle; Lavabeast is black
// rock full of glowing cracks, and its whole chin glows under a ragged lip.
const RIFT = [[0.13, 0.11], [0.41, 0.12], [0.68, 0.11]].map(([v, r]) => ({ v, r, n: 0.02 + 0.77 * sqrt(max(0, 1 - 0.1 - ((v - 0.16) / 0.8) ** 2)) }));
const rift = (x, v, n, ax, h) => {
  const g = egg(x, v - 0.16, n - 0.02, 0.9, 0.8, 0.77);
  if (g > 0.4) return;
  add(smax(g, 0.02 - v, 0.08), GEAR);
  if (n < -0.1) return;
  const e = disc(x, v - 0.5, 0.4, 0.49);
  add((hypot(e - 0.05, g) - 0.075) * 0.8, GEAR);
  carve(smax(e, 0.22 - n + 0.3 * v, 0.05) * 0.85, 0.04, MARK);
  if (e < 0.02 && dist() < 0.1) melt(abs(sin(v * 9 + x * 4)) * 0.16 + abs(n - 0.42 + 0.3 * v) * 0.7 - 0.03, 0.03, EXTRA);
  for (const t of RIFT) { const p = ax - 0.27, q = v - t.v + 0.12 * p, m = n - t.n - 0.02 + 0.45 * p; add(egg(p, q, m, 0.19, t.r * (1 + 0.8 * p), 0.11) * 0.85, TOOTH); }
  // Eyes.
  if (ax > 0.3 && v < 0.8) {
    add(egg(ax - 0.67, v - 0.34, n - 0.34, 0.22, 0.27, 0.22), GEAR);
    add(egg(ax - 0.68, v - 0.34, n - 0.42, 0.165, 0.215, 0.2), EYE);
    paint(max(disc(ax - 0.69, v - 0.34, 0.055, 0.12), 0.4 - n), IRIS);
  }
};
const bloodsucker = (x, v, n, ax, h) => {
  rift(x, v, n, ax, h);
  if (dist() > 0.04) return;
  // Blood: under the mouth, on the cheeks, the collar and the shoulders.
  const b = 0.12 * sin(x * 9 + 2 * sin(v * 7)) + 0.1 * sin(v * 13 + x * 6);
  if (n > 0.1 && v < 0.1) { paint(max(disc(x, v + 0.62, 0.42, 0.16) + b * 0.7, v - lip(ax)), TONGUE); tint(disc(ax - 0.56, v + 0.12, 0.12, 0.2) + b, FUR, TONGUE); }
  tint(0.35 - sin(x * 7 + v * 4) * sin(v * 8 - x * 3), SUIT, TONGUE);
  tint(onCup(v, n, ax, 0.24), PAD, GEAR);
};
const lavabeast = (x, v, n, ax, h, y) => {
  rift(x, v, n, ax, h);
  if (dist() > 0.04) return;
  // The glowing chin, under a lip with teeth of rock.
  const m = material(), jag = lip(ax) + 0.05 - 0.2 * max(0, 1 - abs(((ax * 3.4 + 0.25) % 1) - 0.5) * 3);
  if (m === FUR || m === MUZZLE) { if (max(v - jag, disc(x, v + 0.4, 0.78, 0.5)) < 0) return paint(-1, GEM); }
  if (m === GEAR || m === FUR || m === SUIT || m === PAW || (m === BODY && y < 0.86)) paint(cracks(x + n * 0.4, v - n * 0.5, 2.7) - 0.017 + 0.06 * smooth(0.3, 0.22, hypot(ax - 0.68, (v - 0.34) * 0.8)), m === BODY || m === PAW || m === SUIT ? TRIM : EXTRA);
  if (ax > 1) { const p = n - 0.04, q = v - 0.1; tint(max(hypot(p, q) - 0.3, abs(sin(atan2(q, p) * 2.5)) - 0.25), PAD, IRIS); }
};

// Bramblejaw and Razorstripe: a beast with three yellow eyes, one of them on its forehead, fat horns for ears with a white
// one beside each, and tusks under a lip that flares out over a big pale chin. One is a green toad, the other a white and blue tiger.
const BJ_HORN = supple([0.6, 0.6, 0.3, 0.19, 0.68, 0.82, 0.38, 0.19, 0.78, 1.02, 0.42, 0.11, 0.84, 1.17, 0.4, 0.02], 2), BJ_SMALL = supple([0.34, 0.74, 0.36, 0.1, 0.36, 0.9, 0.44, 0.085, 0.4, 1.06, 0.46, 0.03], 2);
const BJ_LIP = supple([0.26, -0.34, 0.66, 0.05, 0.48, -0.26, 0.64, 0.09, 0.7, -0.17, 0.52, 0.11, 0.92, -0.14, 0.4, 0.06], 2);
const BJ_TEETH = [[0.52, -0.3, 0.6, 0.13, 0.49, -0.46, 0.68, 0.105, 0.42, -0.64, 0.7, 0.03], [0.74, -0.26, 0.46, 0.085, 0.76, -0.4, 0.5, 0.075, 0.74, -0.52, 0.5, 0.025], [0.9, -0.24, 0.36, 0.075, 0.93, -0.36, 0.4, 0.06, 0.92, -0.46, 0.4, 0.02],
  [0.72, 0.04, 0.4, 0.1, 0.88, 0.02, 0.48, 0.08, 1.04, 0.06, 0.5, 0.025], [0.19, 0.12, 0.66, 0.06, 0.2, 0.05, 0.72, 0.07, 0.2, 0.0, 0.72, 0.045], [0.27, -0.04, 0.64, 0.06, 0.28, -0.11, 0.7, 0.07, 0.27, -0.16, 0.7, 0.045]].map((t) => supple(t, 1));
const beast = (x, v, n, ax, h) => {
  if (v > 0.3) { const d = wave(ax, v, n, BJ_HORN); add(d, HORN); if (d < 0.1) carve(limb(ax, v, n, 0.66, 0.74, 0.62, 0.79, 1.02, 0.54, 0.09, 0.03), 0.04, EXTRA); add(wave(ax, v, n, BJ_SMALL), TOOTH); }
  if (n < 0 || h > 0.6) return;
  if (v > 0.25) {
    // The eye on the forehead.
    melt(egg(x, v - 0.62, n - 0.42, 0.3, 0.33, 0.24), 0.08, LID);
    const o = egg(x, v - 0.62, n - 0.5, 0.21, 0.24, 0.22); paint(o - 0.035, IRIS); add(o, GEM);
    const d = min(hypot(x, v - 0.72) - 0.055, hypot(x, v - 0.53) - 0.055, line(x, v, 0, 0.72, 0, 0.53, 0.03));
    if (n > 0.55) paint(d, IRIS);
  }
  if (v < 0.6) {
    melt(limb(ax, v, n, 0.6, 0.34, 0.36, 0.47, 0.06, 0.46, 0.24, 0.22), 0.06, LID);
    const d = min(limb(ax, v, n, 0.55, 0.37, 0.5, 0.58, 0.2, 0.52, 0.175, 0.15), limb(ax, v, n, 0.58, 0.2, 0.52, 0.47, 0.05, 0.6, 0.15, 0.165));
    paint(d - 0.035, IRIS); add(d, EYE);
    if (n > 0.55) paint(min(hypot(ax - 0.56, v - 0.33) - 0.055, hypot(ax - 0.5, v - 0.09) - 0.055, line(ax, v, 0.56, 0.33, 0.57, 0.2, 0.028), line(ax, v, 0.57, 0.2, 0.5, 0.09, 0.028)), IRIS);
    // A brow from the forehead down to the snout.
    melt(limb(ax, v, h, 0.13, 0.32, 0.03, 0.24, -0.02, 0.04, 0.07, 0.06), 0.06, FUR);
  }
  if (v < 0.3) {
    melt(wave(ax, v, n, BJ_LIP), 0.07, FUR);
    for (const t of BJ_TEETH) add(wave(ax, v, n, t), TOOTH);
    if (v < -0.3) { melt(egg(x, v + 0.68, n - 0.36, 0.56, 0.24, 0.34), 0.08, FUR); tint(max(v - lip(ax) + 0.01, disc(x, v + 0.44, 0.72, 0.5)), FUR, EXTRA); }
  }
};
const bramblejaw = (x, v, n, ax, h) => {
  beast(x, v, n, ax, h);
  if (dist() > 0.04) return;
  const m = material();
  if (m === FUR || m === SUIT) paint(cracks(x + n * 0.3, v - n * 0.4, 7) - 0.016, MARK);
  tint(onCup(v, n, ax, 0.22), PAD, TONGUE);
};
const razorstripe = (x, v, n, ax, h) => {
  beast(x, v, n, ax, h);
  if (dist() > 0.04) return;
  const m = material();
  if (m === FUR || m === SUIT) paint(0.62 - sin((v * 1.1 + 0.6 * ax) * 19 + 2 * sin(ax * 6 + v * 3)) + 0.9 * smooth(0.34, 0.2, ax), MARK);
  if (n > 0.4) { tint(hypot(x, v - 0.02) - 0.075, FUR, MARK); paint(line(x, v, 0.26, -0.5, 0.24, -0.76, 0.03), TONGUE); }
  tint(0.3 - sin(atan2(v - 0.1, n - 0.04) * 6), PAD, HORN);
};

// Dark Messiah: a black iron crown of thorns down over the eyes, silver on its edge, with twisted spires that end in stars and
// a red stone in front. Golden lashes hang from shut eyes, black wings from the cheeks.
const DM_CROWN = [0, 0.4, 0.06, 0.46, 0.19, 0.9, 0.3, 0.5, 0.4, 0.66, 0.46, 0.44, 0.58, 0.36, 0.7, 0.42, 0.84, 0.66, 0.86, 0.2, 0.74, 0.1, 0.56, 0.22, 0.34, 0.27, 0.14, 0.18, 0, 0.06];
const DM_SPIRES = [[0, 0.72, 0.4, 0, 1.2, 0.66, 0.125], [0.4, 0.68, 0.36, 0.56, 1.1, 0.56, 0.085], [0.7, 0.5, 0.26, 1.02, 0.86, 0.42, 0.075], [0.8, 0.26, 0.28, 1.14, 0.46, 0.42, 0.065], [0.2, 0.8, 0.3, 0.28, 1.08, 0.44, 0.055], [0.6, 0.62, 0.28, 0.82, 0.98, 0.44, 0.05]].map(([a, b, c, d, e, f, r]) => ({ a, b, c, d, e, f, r, l: hypot(d - a, e - b, f - c) }));
const DM_WING = [0.7, 0.04, 0.86, 0.08, 1.02, -0.02, 1.12, -0.2, 1.18, -0.46, 1.14, -0.62, 1.05, -0.54, 0.99, -0.62, 0.94, -0.48, 0.87, -0.52, 0.83, -0.36, 0.74, -0.34];
const darkmessiah = (x, v, n, ax, h) => {
  tint(onCup(v, n, ax, 0.4), PAD, GEM); if (ax > 1.0) paint(max(min(abs(v - 0.1), abs(n - 0.04)) - 0.03, 1.0 - ax), MARK);
  if (v > 0.1 && h < 1.2) for (const { a, b, c, d, e, f, r, l } of DM_SPIRES) {
    const X = d ? ax : x, t = ((X - a) * (d - a) + (v - b) * (e - b) + (n - c) * (f - c)) / l;
    if (t < -0.2 || t > l + 0.2) continue;
    const s = limb(X, v, n, a, b, c, d, e, f, r, r * 0.6);
    if (s > dist() + 0.1) continue;
    const w = atan2(n - c - (f - c) * t / l, X - a - (d - a) * t / l);
    add((s + 0.018 * sin(t * 40 + w)) * 0.75, GEAR);
    // The star on the end.
    const p = abs(X - d), q = abs(v - e + 0.02), m = abs(n - f), k = r * 1.5;
    add((p + q + m - min(p, q, m) * 0.6 - k) * 0.6, GEAR);
  }
  if (ax > 0.6 && v < 0.3 && v > -0.8) { const d = poly(ax, v, DM_WING), k = atan2(ax - 0.72, 0.1 - v); add(smax(d, abs(n - 0.42 + 0.5 * (ax - 0.8)) - 0.06 - 0.022 * sin(k * 26), 0.03) * 0.8, HAIR); add(limb(ax, v, n, 0.72, 0.04, 0.44, 1.02, 0.06, 0.32, 0.06, 0.04), HAIR); }
  if (n < 0.0) return;
  if (v > -0.2 && h < 0.4) {
    // The crown, its silver edge, and the stone between two silver points.
    const d = poly(ax, v, DM_CROWN), up = 0.12 + 0.1 * smooth(0.4, 0.8, v);
    add(plate(d, h, -0.1, up, 0.03) * 0.85, MARK);
    if (d < 0.06 && v > 0.3) add((hypot(d, h - up) - 0.028) * 0.85, TRIM);
    add(ball(x, v - 0.56, h - 0.12, 0.095), TONGUE);
    add(limb(ax, v, h, 0.08, 0.6, 0.12, 0.26, 0.64, 0.16, 0.035, 0.012), TRIM);
    // A golden eye-glass at the left temple.
    if (x < -0.2) { add(hoop(x + 0.52, v - 0.52, n, 0.16, 0.045, 0.52), TRIM); add(egg(x + 0.52, v - 0.52, n - 0.42, 0.15, 0.15, 0.1), GEM); }
    // Shut eyes with a fringe of lashes.
    const p = ax - 0.36, q = v - 0.16;
    add(egg(p, q, n - 0.5, 0.22, 0.13, 0.2), LID);
    const r = hypot(p, q * 1.25), a = atan2(p, -q), k = clamp(round(a / 0.36), -3, 3) * 0.36, s = sin(a - k) * r;
    if (q < 0.05) { add(max(abs(r - 0.2) - 0.03, abs(n - 0.62) - 0.06, q), HORN); add((hypot(s, n - 0.66) - 0.036 * (1 - smooth(0.18, 0.36, r)) + max(0, 0.16 - r, r - 0.34)) * 0.8, HORN); }
  }
  if (v < 0.1 && n > 0.2) {
    // Runnels from the eyes down, a round chin, and copper thorns on the collar.
    for (const [a, b] of [[0.42, 0.4], [0.56, 0.52]]) melt(limb(ax, v, h, a, 0.0, 0.03, b, -0.5, 0.0, 0.05, 0.03), 0.04, FUR);
    add(egg(x, v + 0.7, n - 0.58, 0.26, 0.18, 0.16), SUIT);
    const a = atan2(ax, -v - 0.2), k = clamp(round(a / 0.34 - 0.5) + 0.5, 0.5, 3.5) * 0.34;
    add(limb(ax, v, n, sin(k) * 0.8, -0.2 - cos(k) * 0.7, 0.2, sin(k) * 0.98, -0.2 - cos(k) * 0.9, 0.42, 0.075, 0.01), HORN);
  }
};

// Neko Clan: a white samurai cat with black hair swept back over the temples and a topknot, brushed black brows and narrow yellow
// eyes. Brown scars across the right one, blood on the ear, black marks on the muzzle and a red rope round its neck.
const NK_EAR = [0.42, 0.74, 0.66, 0.96, 0.92, 1.12, 0.96, 0.86, 0.9, 0.5, 0.7, 0.52];
const NK_HAIR = [[0.22, 0.76, 0.48, 0.05, 0.38, 0.88, 0.38, 0.12, 0.56, 1.0, 0.24, 0.02], [0.36, 0.64, 0.5, 0.05, 0.56, 0.76, 0.4, 0.13, 0.8, 0.86, 0.24, 0.02], [0.5, 0.48, 0.5, 0.05, 0.7, 0.56, 0.4, 0.13, 0.96, 0.62, 0.26, 0.02], [0.6, 0.32, 0.48, 0.05, 0.78, 0.36, 0.4, 0.12, 1.02, 0.36, 0.3, 0.02]].map((t) => supple(t, 2));
const NK_TUFT = [[0.7, 0.12, 0.42, 0.07, 0.86, 0.14, 0.44, 0.08, 1.0, 0.24, 0.42, 0.02], [0.7, 0.02, 0.44, 0.08, 0.88, 0.0, 0.46, 0.085, 1.04, 0.04, 0.44, 0.02], [0.68, -0.08, 0.44, 0.08, 0.84, -0.14, 0.46, 0.08, 0.98, -0.18, 0.44, 0.02]].map((t) => supple(t, 2));
const nekoclan = (x, v, n, ax, h) => {
  if (dist() < 0.05) {
    if (material() === SUIT) { const f = hypot(ax - 0.78, v + 0.62), a = atan2(v + 0.62, ax - 0.78); paint(0.1 - sin(x * 11 + v * 5) * sin(v * 12 - x * 4), MARK); paint(f - 0.17 - 0.03 * sin(a * 5), HAIR); paint(min(f - 0.035, abs(f - 0.1) - 0.03 + 0.04 * abs(sin(a * 2.5))), MARK); }
    if (material() === PAW && n > 0.25) paint(max(abs(abs(ax - 0.34) - 0.12 * round(abs(ax - 0.34) / 0.12)) - 0.028, v + 0.95), MARK);
  }
  if (v > 0.35) { ear(ax, v, n, NK_EAR, 0.16, FUR, EXTRA, 0.07); if (x > 0.5) tint(max(hypot(x - 0.66, v - 0.86) - 0.12 + 0.05 * sin(x * 30 + v * 17), h - 0.6), FUR, TONGUE); }
  if (v > 0.6) {
    // The topknot: a white roll with a black end, tied in red.
    const d = limb(x, v, n, 0.02, 0.9, 0.1, -0.02, 0.9, 0.5, 0.17, 0.2);
    add(d + 0.012 * sin(atan2(v - 0.9, x) * 12), FUR); if (d < 0.05) { paint(0.42 - n, MARK); paint(max(0.42 - n, n - 0.5), TONGUE); paint(0.56 - n, MARK); }
  }
  if (h > 0.6 || n < -0.2) return;
  if (v > 0.1) locks(ax, v, n, NK_HAIR, MARK, 0.022, 48);
  if (ax > 0.5 && v < 0.5) locks(ax, v, n, NK_TUFT, HAIR, 0.01, 60);
  if (n < 0.2) return;
  // The gown's rope has a golden clasp.
  if (v < -0.7) add(smax(max(abs(x) - 0.17, abs(v + 0.94) - 0.075), abs(n - 0.24) - 0.1, 0.03), HORN);
  // Brushwork: brows, strokes on the forehead, spots, the mouth and the fur on the chin.
  if (h > 0.2 && v > -0.1) return;
  add(plate(poly(ax, v, [0.16, 0.24, 0.18, 0.36, 0.36, 0.48, 0.58, 0.47, 0.54, 0.38, 0.36, 0.35]), h, -0.05, 0.075), MARK);
  if (dist() > 0.03) return;
  const m = material();
  if (m === FUR || m === LID) {
    paint(min(line(ax, v, 0.09, 0.44, 0.13, 0.56, 0.024), line(x, v, 0, 0.46, 0, 0.62, 0.024), line(ax, v, 0.13, 0.09, 0.2, 0.17, 0.035)), MARK);
    if (x > 0) { paint(min(line(x, v, 0.3, 0.36, 0.38, 0.18, 0.035), line(x, v, 0.45, 0.36, 0.51, 0.18, 0.035), line(x, v, 0.4, -0.05, 0.44, -0.2, 0.035), line(x, v, 0.54, -0.05, 0.57, -0.2, 0.035)), TRIM); paint(disc(x - 0.5, v + 0.4, 0.13, 0.09), MARK); }
    paint(max(abs(v - lip(ax)) - 0.025, ax - 0.52), MARK);
    paint(max(ax - 0.24, v + 0.74 + 0.1 * abs(sin(x * 17))), MARK);
  }
  tint(abs(disc(ax - 0.38, v - 0.04 - 0.3 * (ax - 0.38), 0.21, 0.11)) - 0.02, LID, MARK);
  if (m === MUZZLE) { paint(hypot(x + 0.02, v + 0.33) - 0.075, MARK); paint(hypot(x - 0.16, v + 0.3) - 0.045, MARK); }
};

// Stay Frosty: pale blue curls round a pink face, swept to both sides over the forehead and hooked in at the cheeks, one eye shut and
// the other glowing. A crown of four dark blue leaves with white edges, long red ears, and a huge smooth swirl of ice that rolls
// over the right side of the head. Three dark blue points hang below the chin.
const FROST_EAR = [0.64, -0.16, 0.72, 0.22, 0.92, 0.5, 1.12, 0.68, 1.1, 0.38, 0.88, -0.12];
// Points of the curls: x, v, the height above the head, radius.
const FROST_CURLS = [
  [0.12, 0.66, 0.04, 0.06, -0.06, 0.6, 0.09, 0.1, -0.15, 0.44, 0.11, 0.1, -0.29, 0.33, 0.1, 0.075, -0.4, 0.37, 0.07, 0.02],
  [0.02, 0.72, 0.03, 0.07, -0.24, 0.66, 0.07, 0.11, -0.38, 0.48, 0.1, 0.11, -0.53, 0.3, 0.1, 0.085, -0.47, 0.17, 0.1, 0.02],
  [-0.22, 0.76, 0.02, 0.07, -0.5, 0.66, 0.06, 0.12, -0.64, 0.44, 0.08, 0.12, -0.76, 0.24, 0.1, 0.09, -0.62, 0.11, 0.11, 0.02],
  [0.06, 0.72, 0.03, 0.07, 0.34, 0.72, 0.06, 0.11, 0.6, 0.6, 0.06, 0.1, 0.72, 0.44, 0.06, 0.04], [0.7, 0.48, 0.05, 0.08, 0.48, 0.57, 0.09, 0.11, 0.27, 0.51, 0.12, 0.11, 0.11, 0.38, 0.11, 0.075, 0.02, 0.43, 0.08, 0.02],
  [0.76, 0.3, 0.05, 0.08, 0.6, 0.4, 0.09, 0.11, 0.41, 0.38, 0.11, 0.1, 0.27, 0.27, 0.1, 0.065, 0.19, 0.32, 0.08, 0.02],
  [-0.74, 0.3, 0.03, 0.07, -0.88, 0.08, 0.06, 0.12, -0.74, -0.11, 0.1, 0.11, -0.57, -0.1, 0.1, 0.055, -0.55, 0.02, 0.08, 0.02], [-0.86, 0.02, 0.03, 0.07, -0.87, -0.2, 0.06, 0.12, -0.69, -0.35, 0.1, 0.11, -0.52, -0.31, 0.1, 0.055, -0.5, -0.18, 0.08, 0.02],
  [-0.84, -0.22, 0.03, 0.07, -0.82, -0.45, 0.06, 0.12, -0.62, -0.58, 0.09, 0.1, -0.46, -0.52, 0.08, 0.055, -0.45, -0.4, 0.07, 0.02], [0.78, 0.06, 0.03, 0.07, 0.84, -0.12, 0.07, 0.12, 0.69, -0.26, 0.1, 0.1, 0.53, -0.24, 0.1, 0.055, 0.5, -0.13, 0.08, 0.02],
  [0.86, -0.14, 0.03, 0.07, 0.85, -0.36, 0.06, 0.12, 0.66, -0.48, 0.1, 0.1, 0.49, -0.44, 0.09, 0.055, 0.47, -0.31, 0.08, 0.02], [0.82, -0.38, 0.03, 0.07, 0.75, -0.6, 0.06, 0.11, 0.56, -0.69, 0.08, 0.09, 0.42, -0.62, 0.08, 0.05, 0.42, -0.51, 0.07, 0.02],
].map((t) => supple(t, 2));
const FROST_BROW = [supple([0.17, 0.13, 0.05, 0.03, 0.3, 0.25, 0.08, 0.055, 0.5, 0.24, 0.08, 0.055, 0.62, 0.12, 0.06, 0.02])];
const FROST_LEAF = [[-0.66, 0.44, 0.7, 0.46], [-0.4, 0.6, 0.2, 0.6], [-0.03, 0.66, -0.12, 0.6], [0.34, 0.58, -0.36, 0.58]].map(([a, b, t, l]) => ({ a, b, c: cos(t), s: sin(t), l }));
const FROST_SWIRL = supple([0.1, 0.8, -0.1, 0.24, 0.46, 0.86, 0.0, 0.32, 0.82, 0.74, 0.14, 0.36, 0.84, 0.48, 0.34, 0.3, 0.7, 0.28, 0.56, 0.19, 0.8, 0.13, 0.6, 0.125, 0.68, 0.01, 0.66, 0.09, 0.74, -0.14, 0.62, 0.04], 2);
const FROST_CROOK = supple([0.9, -0.64, 0.34, 0.09, 0.74, -0.68, 0.46, 0.09, 0.56, -0.78, 0.5, 0.085, 0.6, -0.96, 0.48, 0.08, 0.76, -0.94, 0.46, 0.065, 0.76, -0.84, 0.46, 0.05], 2);
const FROST_CHIN = [[-0.18, -0.66, -0.3, -0.92, 0.17], [0.04, -0.68, -0.02, -0.86, 0.15], [0.2, -0.66, 0.24, -0.98, 0.17]];
/** A leaf that stands at (0, 0), l long, seen from the front: its outline, and p across and q along it. */
const leafy = (p, q, l) => max(hypot(p + l * 0.36, q - l * 0.46) - l * 0.64, hypot(p - l * 0.36, q - l * 0.46) - l * 0.64);
const stayfrosty = (x, v, n, ax, h) => {
  const near = egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58), g = min(h, near);
  if (v > -0.3 && ax > 0.5) ear(ax, v, n, FROST_EAR, x > 0 ? 0.76 : 0.46, TRIM, TONGUE, 0.05);
  if (x > 0.4 && v < 0.4) add(limb(x, v, n, 0.7, -0.06, 0.4, 0.77, 0.02, 0.7, 0.13, 0.07), TRIM);   // the right one stands on the swirl: its root
  if (v > -0.3) {
    const d = wave(x, v, n, FROST_SWIRL); add(d, GEAR);
    if (d < 0.03) tint(v - 0.34 + 0.25 * sin(x * 7 + n * 5), GEAR, VISOR);
  }
  if (v > 0.2) for (const { a, b, c, s, l } of FROST_LEAF) {
    const p = (x - a) * c + (v - b) * s, q = (v - b) * c - (x - a) * s, m = n - 0.42 + 0.2 * q + 0.3 * p * p;
    if (abs(m) - 0.05 > dist() || abs(q - l / 2) - l * 0.6 > dist()) continue;
    const d = leafy(p, q, l);
    add(smax(d, abs(m) - 0.05, 0.03) * 0.9, TOOTH);
    if (d < -0.04) { carve(max(d + 0.055, 0.02 - m), 0.02, GEM); if (m > 0) paint(max(d + 0.075, min(abs(p) - 0.012, abs(sin((q - abs(p) * 0.8) * 24)) - 0.24)), MARK); }
  }
  if (g < 0.4 && n > -0.4) {
    // Under the curls a cap of hair that leaves the face open, and a white band along its top.
    add(smax(g - 0.05, max(-disc(x, v + 0.14, 0.62, 0.5), -0.62 - v), 0.05), PAW);
    if (v > 0.3) add(hypot(disc(x, v - 0.02, 0.74, 0.74), h - 0.05) - 0.05, TOOTH);
    let a = dist() + 0.03, b = 9; for (const t of FROST_CURLS) { const d = wave(x, v, g, t, a + 0.03 - dist()); if (d < a) { b = a; a = d; } else if (d < b) b = d; }
    if (a < dist() + 0.02) add((a + 0.007 * sin(x * 34 - v * 22)) * 0.95, b - a < 0.028 ? PAW : HAIR);   // darker where two curls meet
    if (x > 0.1 && v > 0 && v < 0.4) locks(x, v, g, FROST_BROW, HAIR, 0.008, 60);
  }
  if (v < -0.4) {
    // One soft beard over the dark blue edge of the jowls.
    if (n > 0.1) for (const [a, b, c, d, r] of FROST_CHIN) melt(limb(x, v, g, a, b, -0.04, c, d, 0.02, r, 0.02), 0.08, TOOTH);
    if (dist() < 0.03) { const e = disc(x, v + 0.6, 0.42, 0.22) + 0.03 * sin(x * 17 + 1); tint(e, FUR, TOOTH); tint(0.78 - hypot(x / 0.85, (v + 0.37) / 0.6), FUR, EXTRA); }
    add(wave(x, v, n, FROST_CROOK), HORN); add(egg(x - 0.88, v + 0.6, n - 0.28, 0.13, 0.12, 0.14), TRIM);
    for (const [a, b, t] of [[-0.37, -0.93, -0.28], [0, -1.0, 0], [0.36, -0.94, 0.2]]) {
      const c = cos(t), s = sin(t), p = (x - a) * c + (v - b) * s, q = (v - b) * c - (x - a) * s, d = poly(p, q, [-0.19, 0.13, 0.19, 0.13, 0, -0.22]);
      add(smax(d, abs(n - 0.44) - 0.06, 0.02), TOOTH); if (n > 0.47) paint(d + 0.035, GEM);
    }
  }
  // The left eye is shut, with a line of lashes.
  if (x < 0 && n > 0.3 && v < 0.3 && v > -0.2) { add(egg(x + 0.36, v - 0.04, n - 0.52, 0.17, 0.12, 0.17), LID); paint(max(abs(hypot(x + 0.36, v - 0.1) - 0.14) - 0.02, v - 0.03), IRIS); }
};

// Naughty List: a horned house spirit. Two fat dark red horns with ribs and snow on them, black hair between, brows of green
// holly, long tan ears, white fur round its neck and a long red tongue out of the corner of the mouth.
const NL_EAR = [0.62, -0.14, 0.68, 0.3, 0.84, 0.56, 1.06, 0.74, 1.08, 0.5, 0.84, -0.12];
const NL_HORN = supple([0.42, 0.5, 0.36, 0.17, 0.5, 0.78, 0.34, 0.22, 0.66, 0.98, 0.18, 0.22, 0.88, 0.94, 0.04, 0.2, 1.02, 0.66, 0.04, 0.16, 1.06, 0.4, 0.14, 0.12], 2);
const NL_HAIR = [[0.0, 0.36, 0.7, 0.05, 0.02, 0.6, 0.6, 0.13, 0.08, 0.88, 0.36, 0.13, 0.12, 1.1, 0.16, 0.03], [-0.1, 0.4, 0.68, 0.05, -0.2, 0.66, 0.54, 0.13, -0.16, 0.92, 0.3, 0.12, -0.08, 1.12, 0.12, 0.03], [0.12, 0.42, 0.66, 0.05, 0.24, 0.66, 0.54, 0.13, 0.28, 0.9, 0.28, 0.12, 0.3, 1.08, 0.1, 0.03]].map((t) => supple(t, 2));
const NL_WHISK = [[0.56, -0.06, 0.6, 0.05, 0.7, -0.1, 0.52, 0.09, 0.82, -0.04, 0.42, 0.03], [0.5, -0.16, 0.64, 0.05, 0.68, -0.24, 0.54, 0.1, 0.84, -0.2, 0.42, 0.03]].map((t) => supple(t, 2));
const NL_TONGUE = supple([0.14, -0.5, 0.66, 0.07, 0.24, -0.58, 0.82, 0.1, 0.44, -0.58, 0.82, 0.11, 0.54, -0.76, 0.78, 0.115, 0.66, -0.92, 0.72, 0.105, 0.84, -0.84, 0.64, 0.08, 0.9, -0.68, 0.62, 0.04], 2);
const HOLLY = Array.from({ length: 22 }, (_, i) => { const t = (i >> 1) / 10, s = i & 1 ? 1 : -1; return [0.17 + 0.5 * t + 0.045 * s * sin(i * 2.1), 0.5 - 0.26 * t + 0.07 * s, 0.07 + 0.03 * sin(i * 3.7), 0.058]; });
const naughtylist = (x, v, n, ax, h) => {
  if (v > -0.3 && ax > 0.5) ear(ax, v, n, NL_EAR, 0.46, TRIM, MARK, 0.05);
  if (v > 0.2 && ax > 0.2) {
    const d = wave(ax, v, n, NL_HORN);
    if (d < dist() + 0.1) {
      const w = d + 0.014 * sin(atan2(v - 0.5, ax - 0.95) * 34);
      add(w * 0.85, GEAR);
      if (d < 0.1) { paint(max(0.54 - v, 0.98 - ax), TONGUE); add((max(d - 0.045, 0.93 - v + 0.2 * abs(ax - 0.7)) + 0.014 * sin(ax * 40) * sin(n * 40 + v * 20)) * 0.8, TOOTH); }
    }
    // The end of it: a red cap with a white band and bobble.
    add(ball(ax - 1.08, v - 0.36, n - 0.16, 0.12) + 0.01 * sin(v * 50) * sin(ax * 50), TOOTH);
  }
  if (v < -0.3) add(wave(x, v, n, NL_TONGUE), TONGUE);
  if (n < -0.3 || h > 0.6) return ruff(x, v, n, ax);
  if (v > 0.2) {
    add(smax(h - 0.05, 0.62 - v, 0.05), HAIR);
    locks(x, v, n, NL_HAIR, HAIR, 0.02, 46);
    if (v < 0.75 && ax < 0.85) for (const [a, b, c, r] of HOLLY) { const q = hypot(ax - a, v - b); if (q < 0.15) add(hypot(q, h - c) - r, EXTRA); }
    if (h < 0.05) tint(v - 0.52, FUR, LID);
  }
  if (v < 0.1 && ax > 0.4) locks(ax, v, n, NL_WHISK, HAIR, 0.018, 50);
  ruff(x, v, n, ax);
};
/** White fur round the neck. */
const ruff = (x, v, n, ax) => { if (v < 0) add((hypot((hypot(ax / 0.92, (v + 0.24) / 0.8) - 1) * 0.86, n - 0.24) - 0.16 - 0.022 * sin(ax * 30) * sin(v * 30 + n * 20)) * 0.75, COLLAR); };

// Star Nomads: a blue dog with pale stripes and long blue ears that point sideways. Dark braids run back over the head from a headband
// with a dragon of bronze on it, and loose ones hang before the ears.
const SN_EAR = [0.66, 0.1, 0.72, 0.36, 0.94, 0.5, 1.22, 0.58, 1.12, 0.36, 0.9, 0.14];
const SN_BRAID = [[0.7, 0.28, 0.5, 0.075, 0.74, 0.0, 0.54, 0.08, 0.72, -0.28, 0.58, 0.075, 0.76, -0.52, 0.54, 0.04], [0.84, 0.26, 0.38, 0.07, 0.88, -0.02, 0.44, 0.075, 0.86, -0.3, 0.48, 0.07, 0.9, -0.46, 0.44, 0.04]].map((t) => supple(t, 2));
const starnomads = (x, v, n, ax, h) => {
  if (v > -0.1 && ax > 0.5) ear(ax, v, n, SN_EAR, 0.46, FUR, TONGUE, 0.045);
  if (v > 0.1 && h < 0.4) {
    // Braids, side by side, from the headband to the back.
    const edge = 0.68 - 0.42 * smooth(0.3, 0.82, ax), a = atan2(x, max(0.05, v + 0.35)) * 8.5, k = a - round(a);
    add(smax(h - 0.1 - 0.045 * cos(k * PI) + 0.014 * sin((v - n * 0.8) * 40 + abs(k) * 5), edge - v, 0.05) * 0.8, HAIR);
    if (n > -0.1) {
      const w = v - 0.4 + 0.1 * smooth(0, 0.7, ax);
      add(smax(abs(w) - 0.1, h - 0.11 + 0.02 * cos(w * 90), 0.03) * 0.9, GEAR);
    }
  }
  if (ax > 0.5 && v < 0.5) for (const t of SN_BRAID) { const d = wave(ax, v, n, t); add(d > 0.1 ? d : (d + 0.014 * sin(v * 56 + abs(ax - 0.8) * 30)) * 0.85, HAIR); }
  if (n < 0.2) return;
  if (v > 0.1 && ax < 0.4) {
    // The dragon: a snout that points down between the eyes, two wings and a horn up.
    add(plate(poly(ax, v, [0, 0.14, 0.07, 0.2, 0.09, 0.32, 0.2, 0.42, 0.19, 0.56, 0.1, 0.52, 0.08, 0.66, 0, 0.7]), h, -0.05, 0.2, 0.05), HORN);
    add(limb(x, v, h, 0, 0.56, 0.16, 0.05, 0.9, 0.3, 0.075, 0.012), HORN);
  }
  if (dist() < 0.03 && (material() === FUR || material() === LID)) {
    paint(min(line(ax, v, 0.2, 0.18, 0.42, 0.4, 0.045), max(abs(x) - 0.06, v + 0.6), line(ax, v, 0.46, -0.24, 0.62, -0.42, 0.045), disc(ax - 0.62, v + 0.14, 0.07, 0.05)), MARK);
  }
};

// Sunward: a mask of flat golden bars. They make a star round each eye, which looks out of a black hollow; long spikes stand up and
// out, two fangs hang below. Behind it glossy red hair is swept back, and more of it ends in cut tips at the cheeks.
// The spikes: from, to, half as wide at the foot, height n at the foot and at the tip, and whether it is only a bar of the frame.
const SW_RAYS = [
  [0.02, 0.56, 0.04, 1.21, 0.2, 0.6, 0.6, 0], [-0.4, 0.44, -0.98, 1.0, 0.2, 0.56, 0.58, 0], [0.56, 0.5, 0.88, 1.13, 0.2, 0.5, 0.56, 0], [0.34, 0.54, 0.4, 1.02, 0.17, 0.58, 0.62, 0],
  [-0.24, 0.36, -0.2, 1.12, 0.11, 0.74, 0.72, 1], [0.42, 0.32, 0.6, 0.5, 0.09, 0.72, 0.66, 1], [-0.7, 0.0, -1.12, -0.1, 0.12, 0.56, 0.52, 1], [0.7, 0.02, 1.1, -0.02, 0.12, 0.56, 0.52, 1],
  [-0.28, 0.02, -0.34, -0.5, 0.13, 0.82, 0.84, 1], [0.28, 0.02, 0.29, -0.3, 0.12, 0.82, 0.82, 1], [-0.54, 0.0, -0.52, -0.24, 0.1, 0.7, 0.7, 0], [0.54, 0.0, 0.53, -0.24, 0.1, 0.7, 0.7, 0],
].map(([a, b, c, d, w, e, f, bar]) => { const l = hypot(c - a, d - b); return { a, b, c: (c - a) / l, s: (d - b) / l, l, w, e, f, bar }; });
const SW_FRAME = [0.24, 0.55, 0.8, -0.02, 0.12, 0.06], SW_PLATE = [0, 0.16, 0.12, 0.12, 0.24, 0.55, 0.78, 0.02, 0.86, 0.18, 0.74, 0.48, 0.56, 0.62, 0.3, 0.74, 0, 0.74];
// The hair: flat locks with ridges along them, [x, v, n, half as wide] from the head to the cut end.
const SW_HAIR = [
  [0.0, 0.8, 0.3, 0.12, 0.3, 0.98, 0.24, 0.16, 0.7, 1.0, 0.16, 0.16, 1.1, 0.86, 0.12, 0.12], [0.5, 0.7, 0.26, 0.12, 0.82, 0.74, 0.24, 0.15, 1.12, 0.56, 0.2, 0.12], [0.66, 0.42, 0.3, 0.12, 0.9, 0.42, 0.3, 0.14, 1.14, 0.24, 0.28, 0.12], [0.7, 0.16, 0.34, 0.1, 0.92, 0.1, 0.36, 0.13, 1.06, -0.12, 0.36, 0.11],
  [0.04, 0.82, 0.29, 0.12, -0.26, 0.98, 0.23, 0.15, -0.62, 0.96, 0.15, 0.16, -0.96, 0.72, 0.12, 0.12], [-0.54, 0.7, 0.26, 0.12, -0.84, 0.56, 0.24, 0.15, -1.04, 0.28, 0.22, 0.12], [-0.7, 0.24, 0.34, 0.1, -0.92, 0.12, 0.36, 0.13, -1.02, -0.12, 0.36, 0.11],
  [1.0, -0.08, 0.36, 0.09, 0.78, -0.2, 0.56, 0.13, 0.42, -0.36, 0.76, 0.1], [-1.0, -0.12, 0.36, 0.09, -0.78, -0.26, 0.56, 0.13, -0.42, -0.42, 0.76, 0.1],
].map((t) => supple(t, 3));
const SW_EAR = [0.66, 0.34, 0.86, 0.5, 1.12, 0.68, 1.08, 0.38, 0.92, 0.14, 0.72, 0.12];
/** A flat lock that ends in a clean cut: ridges along it, a bright line on them, a pale band and a lighter tip. */
const swept = (x, v, n, t) => {
  const o = dist(); if (hypot(x - t.mid[0], v - t.mid[1], n - t.mid[2]) - t.r > o + 0.05) return;
  let d = 9, side = 0, deep = 0, wide = 1, end = 9; const e = t.length;
  for (let i = 0; i < e - 4; i += 4) {
    const p = t[i + 4] - t[i], q = t[i + 5] - t[i + 1], a = x - t[i], b = v - t[i + 1], l = p * p + q * q, u = (a * p + b * q) / l, k = u < 0 ? 0 : u > 1 ? 1 : u, f = a - p * k, g = b - q * k, r = f * f + g * g;
    if (r < d) { d = r; side = (a * q - b * p) / sqrt(l); wide = t[i + 3] + (t[i + 7] - t[i + 3]) * k; deep = n - t[i + 2] - (t[i + 6] - t[i + 2]) * k; end = i === e - 8 ? (u - 1) * sqrt(l) : -9; }
  }
  d = sqrt(d);
  const w = side / wide, ridge = cos(w * 5.6), f = smax(max(d - wide, end), abs(deep) - 0.075 - 0.028 * ridge + 0.07 * w * w, 0.04) * 0.8;
  if (f < o) add(f, end > -0.05 ? VISOR : end > -0.1 ? TOOTH : ridge > 0.93 && abs(w) > 0.4 ? VISOR : HAIR);
};
const sunward = (x, v, n, ax, h) => {
  if (dist() < 0.03) {
    tint(onCup(v, n, ax, 0.25), PAD, GEM);
    if (material() === SUIT) paint(0.3 - sin(ax * 20 + v * 9 + 2 * sin(v * 8)), IRIS);
  }
  if (v > 0.1 && h < 0.4) add(smax(h - 0.06 - 0.02 * sin(atan2(x, v - 0.2) * 18), max(0.3 - v, n - 0.42), 0.05), HAIR);
  if (v > -0.6) for (const t of SW_HAIR) swept(x, v, n, t);
  if (v > 0 && ax > 0.5) { ear(ax, v, n, SW_EAR, 0.48, LID, HORN, 0.05); add(ball(ax - 1.0, v - 0.36, n - 0.56, 0.06), GEM); }
  if (n < 0.1 || h > 0.8) return;
  if (v > 0 && h - 0.32 < dist()) {
    add(plate(poly(ax, v, SW_PLATE), h, -0.05, 0.08 + 0.007 * sin(ax * 30 + 3 * sin(v * 18)), 0.02), TRIM);
    // The wedge on the forehead and the bar under it.
    add(max(abs(x) - 0.03 - 0.12 * (v - 0.36), abs(v - 0.5) - 0.14, h - 0.2 + abs(x) * 0.5) * 0.85, GEAR); add(limb(ax, v, h, 0, 0.3, 0.11, 0.11, 0.3, 0.1, 0.04), GEAR);
  }
  for (const { a, b, c, s, l, w, e, f, bar } of SW_RAYS) {
    const q = (x - a) * c + (v - b) * s, p = abs((v - b) * c - (x - a) * s), k = q / l;
    if (q < -0.1 || q > l + 0.15 || p > w + 0.25) continue;
    const half = w * (1 - k), top = e + (f - e) * k + 0.05 - p * 0.6, d = max((p - half) * 0.94, n - top, top - 0.18 - n, -0.02 - q) * 0.82;
    if (d < dist()) { add(d, GEAR); if (!bar) paint(p - half + 0.045, TRIM); }
  }
  const m = 0.84 - 0.42 * ax * ax - 0.12 * v;
  if (v < 0.75 && v > -0.2 && ax < 1 && n - m - 0.12 < dist()) {
    const d = poly(ax, v, SW_FRAME);
    if (d < -0.02 && dist() < 0.03 && material() !== EYE && material() !== IRIS) paint(-1, MARK);
    if (v > 0.1) tint(0.02 - d, MARK, TRIM);
    add(smax(abs(d) - 0.045, abs(n - m) - 0.09, 0.015) * 0.85, GEAR);
    add(min(limb(ax, v, n, 0, 0.17, 0.88, 0.13, 0.09, 0.84, 0.04), limb(x, v, n, -0.12, 0.09, 0.84, 0.13, 0.26, 0.84, 0.032)), GEAR);
    // A red rim and a spark in the eye.
    if (n > 0.5) { const r = hypot(ax - 0.36, v - 0.19); tint(max(0.1 - r, r - 0.13), EYE, TONGUE); paint(max(hypot(x - 0.36 * (x < 0 ? -1 : 1) + 0.035, v - 0.235) - 0.032, material() === IRIS || material() === EYE ? -1 : 1), TOOTH); }
  }
  // Below: golden lips, a golden stripe down the chin, a pale edge round the jowls.
  if (v < 0 && dist() < 0.03) {
    const m = material();
    if (m === FUR || m === MUZZLE) { paint(max(abs(v - lip(ax) - 0.02) - 0.035, ax - 0.62), GEM); paint(max(abs(x) - 0.06, v + 0.62), GEM); paint(0.86 + 0.03 * sin(atan2(v + 0.2, ax) * 30) - hypot(x / 0.85, (v + 0.37) / 0.6), m === FUR && v < -0.3 ? TOOTH : m); }
  }
};

export const COSTUMES = {
  venusfingertrap: costume('Venus Fingertrap', dog(on(venusfingertrap), { eyes: false, wrinkles: false })),
  slimebot: costume('Slimebot', dog(on(slimebot), { eyes: false, wrinkles: false })),
  bloodsucker: costume('Bloodsucker', dog(on(bloodsucker, 0.3), { eyes: false, wrinkles: false })),
  lavabeast: costume('Lavabeast', dog(on(lavabeast, 0.3), { eyes: false, wrinkles: false })),
  bramblejaw: costume('Bramblejaw', dog(on(bramblejaw, 0.6), { eyes: false, wrinkles: false })),
  razorstripe: costume('Razorstripe', dog(on(razorstripe, 0.6), { eyes: false, wrinkles: false })),
  darkmessiahauction: costume('Dark Messiah (auction)', dog(on(darkmessiah, 0.7), { ears: false, eyes: false, wrinkles: false })),
  nekoclan: costume('Neko Clan', dog(on(nekoclan, 0.45), { ears: false, wrinkles: false, eyes: { at: 0.38, up: 0.06, r: 0.18, open: 0.05, slant: 0.3, pupil: 0.05, lid: 0.045 } })),
  stayfrosty: costume('Stay Frosty', dog(on(stayfrosty, 0.6), { ears: false, paws: false, wrinkles: false, eyes: { one: 1, at: 0.38, up: 0.06, r: 0.19, open: 0.3, slant: 0.2, pupil: 0.05, lid: 0.06 } })),
  naughtylist: costume('Naughty List', dog(on(naughtylist, 0.55), { ears: false, collar: false, eyes: { at: 0.38, up: 0.05, r: 0.17, open: 0.1, slant: 0.35, pupil: 0.06, lid: 0.055 } })),
  starnomads: costume('Star Nomads', dog(on(starnomads, 0.4), { wrinkles: false, eyes: { at: 0.37, up: 0.06, r: 0.18, open: 0.45, slant: 0.25, pupil: 0.06, lid: 0.045 } })),
  sunward: costume('Sunward', dog(on(sunward, 0.68), { ears: false, wrinkles: false, eyes: { at: 0.36, up: 0.19, r: 0.19, open: 0.9, slant: 0.1, pupil: 0.075, lid: 0.03, skin: MARK } })),
};
