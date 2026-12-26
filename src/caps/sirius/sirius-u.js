// Costumes of Artkey's Sirius, group u: see sirius.js for the dog under them.

import {
  costume, dog, plate, hoop, BODY, VISOR, FUR, MUZZLE, NOSE, PAD, SUIT, COLLAR, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA,
} from './sirius.js';
import { add, melt, carve, paint, material, dist, clamp, smax, smin, smooth, ball, disc, poly, line } from '../../render/sdf.js';
import { every } from '../parts.js';
import { supple } from '../models/models2.js';

const { abs, max, min, hypot, sin, cos, atan2, sqrt, floor, round, PI } = Math;

// --- Helpers of this group ------------------------------------------------------------------------------------------------

const EARS = [0.97, 1.12, 0.3, 0.8, 0.3, 0.3, 0.97, 0.3];

/** Far away the egg round all that a costume has will do: true if it was enough. */
const away = (d) => { if (d < 0.22) return false; add(d * 0.9, GEAR); return true; };
/** A ball that holds a group of shapes: are they out of reach? */
const past = (x, v, n, r) => sqrt(x * x + v * v + n * n) - r > dist();
/** `egg` and `limb` of sdf.js, but quicker: the square root takes much less time than hypot. */
const egg = (x, y, z, a, b, c) => {
  const p = x / a, q = y / b, w = z / c, k = sqrt(p * p + q * q + w * w);
  return k < 1e-4 ? -min(a, b, c) : (k * (k - 1)) / sqrt((p / a) ** 2 + (q / b) ** 2 + (w / c) ** 2);
};
const rod = (x, v, n, ax, av, an, bx, bv, bn, r1, r2 = r1) => {
  const a = bx - ax, b = bv - av, c = bn - an, p = x - ax, q = v - av, w = n - an, s = clamp((p * a + q * b + w * c) / (a * a + b * b + c * c));
  return sqrt((p - a * s) ** 2 + (q - b * s) ** 2 + (w - c * s) ** 2) - r1 - (r2 - r1) * s;
};
/** The tube that `supple` made, or 9 where something else is nearer anyway. */
const strand = (x, v, n, t) => {
  if (past(x - t.mid[0], v - t.mid[1], n - t.mid[2], t.r)) return 9;
  let d = 9;
  for (let i = 0; i < t.length - 4; i += 4) d = min(d, rod(x, v, n, t[i], t[i + 1], t[i + 2], t[i + 4], t[i + 5], t[i + 6], t[i + 3], t[i + 7]));
  return d;
};

/** Recolors only what is of one part so far. */
const tint = (d, from, to) => { if (d < 0 && material() === from) paint(-1, to); };

/** What sits on the outer side of the ear cups: a disc, or with r0 a ring, drawn on them. */
const onCup = (v, n, ax, r1, r0 = 0) => { const r = hypot(v - 0.1, n - 0.04); return max(r - r1, r0 - r, 0.99 - ax); };

/** Within the ears of the block, seen from the front: rim wide, the inside in another color. */
const inEar = (ax, v, n, rim, part) => { if (v > 0.35 && n > -0.05 && ax > 0.3) tint(poly(ax, v, EARS) + rim, BODY, part); };

/** The rim of the jowls below the grin, from r0 outwards (1 is the edge): how far a place is outside of it. */
const jowl = (x, v) => hypot(x / 0.85, (v + 0.37) / 0.6);

/** A cone from the foot to the tip, r fat. */
const spike = (x, v, n, p) => rod(x, v, n, p[0], p[1], p[2], p[3], p[4], p[5], p[6], 0.015);

/** Points spread evenly over a ball, sorted from top to bottom; `keep` leaves out where nothing grows. */
const sown = (N, keep) => Array.from({ length: N }, (_, i) => {
  const y = clamp(1 - 2 * (i + 0.5) / N + 0.05 * sin(i * 5.1), -1, 1), r = sqrt(1 - y * y), a = i * 2.39996 + 0.12 * sin(i * 3.7), p = [r * cos(a), y, r * sin(a), 0.7 + 0.55 * ((i * 7) % 5) / 4];
  return keep(p[0], y, p[2]) ? p : null;
});
/** Small round curls that lie on an egg, r big. */
const curls = (x, v, n, a, b, c, pts, r) => {
  const l = sqrt((x / a) ** 2 + (v / b) ** 2 + (n / c) ** 2) || 1, out = (l - 1) * min(a, b, c) - r * 1.25; if (out > min(0.15, dist())) return out;
  const at = (1 - v / b / l) * pts.length / 2, w = (r * 2 / b + 0.05) * pts.length / 2;
  let d = 9;
  for (let i = max(0, floor(at - w)), e = min(pts.length, at + w); i < e; i++) {
    const p = pts[i]; if (!p) continue;
    const e = x - a * p[0], f = v - b * p[1], g = n - c * p[2];
    d = min(d, sqrt(e * e + f * f + g * g) - r * p[3]);
  }
  return d;
};

// --- The three with the tiara ---------------------------------------------------------------------------------------------

/**
 * A shell of plates over the crown, down to the ear cups, with a point over the nose, a V of metal on it and in the V
 * a stone with three round lobes, like a paw. GEAR the plates, `beside` the two next to the stone, TRIM the metal with `point`
 * for the V itself, MARK seams and rim; with `rim` the stone has a setting.
 */
const SHELL = [-0.3, 0.3, 0, 0.34, 0.26, 0.47, 0.5, 0.42, 0.7, 0.28, 0.86, 0.02, 1.1, 0.0, 1.1, 1.4, -0.3, 1.4];
const V1 = [0, 0.42, 0.32, 0.62], V2 = [0.32, 0.62, 0.64, 0.45], V3 = [0.64, 0.45, 0.86, 0.14];
const tiara = (x, v, n, ax, h, rim = 0, beside = EXTRA, point = TRIM) => {
  if (h > 0.4 || v < -0.1) return;
  const e = poly(ax, v, SHELL), up = 0.1 + 0.05 * smooth(0.5, 0.2, ax) * smooth(0.9, 0.5, v);
  const g = smax(smax(e, max(-0.06 - h, h - up), 0.05), -0.42 - n, 0.05);
  add(g * 0.9, GEAR);
  if (g < 0.06) {
    const s = min(line(ax, v, ...V1, 0), line(ax, v, ...V2, 0), line(ax, v, ...V3, 0));
    paint(max(0.42 + 0.62 * ax - v, 1.6 * ax + v - 1.28, v - 0.86), beside);
    paint(-0.05 - e, MARK);
    // The seams between the plates, over the crown and beside the V.
    const seam = min(line(ax, v, 0.33, 0.6, 0.42, 1.1, 0.016), line(ax, v, 0.66, 0.42, 0.84, 0.72, 0.016), line(ax, v, 0, 0.88, 0.38, 0.86, 0.016));
    if (n > -0.2) { carve(max(seam, up - 0.03 - h), 0.03, MARK); }
    if (n > 0) { add(smax(s - 0.045, h - up - 0.035, 0.02) * 0.9, TRIM); tint(line(ax, v, ...V1, 0.05), TRIM, point); }
  }
  if (h < 0.35 && n > 0.2) {
    const q = v - 0.7, stone = smin(hypot(ax - 0.115, q - 0.045), hypot(x, q + 0.075), 0.06);
    if (rim) add(smax(stone - 0.155, abs(h - 0.13) - 0.07, 0.03), HORN);
    add(smax(stone - (rim ? 0.1 : 0.14), abs(h - 0.15) - 0.09, 0.06), GEM);
  }
};

// Earl Grey: a grey tomcat with narrow slits in ice blue eyes, under the white and gold tiara with a blue stone.
const earlgrey = (x, v, n, ax, h) => {
  if (n > 0.3) { const p = ax - 0.37, q = v - 0.07; tint(hypot(p / 0.045, q / 0.14) - 1, EYE, IRIS); }
  inEar(ax, v, n, 0.1, MARK);
  tiara(x, v, n, ax, h);
};

// Daruma: a white face in a red hood, with black brows and a big black mustache; red fur with golden flecks round the jaw
// and a golden disc with a black cross under the chin.
const daruma = (x, v, n, ax, h) => {
  if (n > 0 && dist() < 0.1) {
    const face = disc(x, v + 0.08, 0.67, 0.58);
    tint(-face, FUR, HAIR);
    // Flecks in two rows round the jaw.
    const r = jowl(x, v), a = atan2(v + 0.2, x), row = r > 0.94 ? 1 : 0, w = abs(a * 7 + row * 0.5) % 1;
    if (v < 0 && face > 0.02) tint(max(abs(w - 0.5) - 0.24, abs(r - (row ? 1.03 : 0.85)) - 0.055), HAIR, TRIM);
    // Mustache and brows.
    const m = min(line(ax, v, 0.26, -0.2, 0.42, -0.24, 0.085), line(ax, v, 0.42, -0.24, 0.52, -0.36, 0.09), line(ax, v, 0.52, -0.36, 0.42, -0.46, 0.04));
    paint(m, MARK);
    paint(min(line(ax, v, 0.17, 0.27, 0.3, 0.36, 0.028), line(ax, v, 0.24, 0.26, 0.56, 0.38, 0.034)), MARK);
  }
  tint(onCup(v, n, ax, 0.27), PAD, HAIR);
  inEar(ax, v, n, 0.06, TOOTH);
  if (n > 0) tint(abs(hypot(ax - 0.78, v - 0.92) - 0.07) - 0.025, TOOTH, MARK);
  if (v < -0.4) {
    // Flecks on the shoulders, and the disc.
    if (n > -0.2 && ax > 0.4) { const p = x * 0.8 + v * 0.6, q = v * 0.8 - x * 0.6, k = round(q / 0.17); tint(max(abs(q - k * 0.17) - 0.045, abs(p - round(p / 0.2 + k * 0.5) * 0.2 + k * 0.1) - 0.055), SUIT, TRIM); }
    const q = v + 0.84, d = smax(hypot(x, q) - 0.24, abs(n - 0.52) - 0.12, 0.03);
    add(d, GEM);
    if (d < 0.02 && n > 0.5) { paint(hypot(x, q) - 0.18, TOOTH); paint(min(max(ax - 0.035, abs(q) - 0.14), max(abs(q) - 0.035, ax - 0.14)), MARK); }
  }
  tiara(x, v, n, ax, h, 0, EXTRA, MARK);
};

// Orange Juice: a ginger and white cat with one orange and one blue eye, an open mouth, and the tiara in white, gold and navy.
const STRIPES = [[0.3, 0.42, 0.24, 0.26], [0.46, 0.4, 0.42, 0.28], [0.62, 0.2, 0.8, 0.26], [0.6, 0.02, 0.82, 0.02], [0.56, -0.16, 0.78, -0.22], [0.54, -0.32, 0.7, -0.42]];
const orangejuice = (x, v, n, ax, h) => {
  if (n > 0 && dist() < 0.1) {
    const blaze = min(line(x, v, 0.06, 0.5, 0.02, 0.0, 0.1 + 0.12 * smooth(0.2, 0.5, v)), disc(x, v + 0.62, 0.66, 0.3), disc(x, v + 0.3, 0.42, 0.24));
    tint(blaze, FUR, HAIR);
    for (const s of STRIPES) tint(line(ax, v, ...s, 0.028), FUR, EXTRA);
    tint(v - 0.12 - ax, EYE, x > 0 ? VISOR : EYE);
  }
  if (n > 0.4 && v < -0.3) { carve(egg(x, v + 0.52, n - 0.82, 0.14, 0.11, 0.2), 0.04, IRIS); add(egg(x, v + 0.55, n - 0.72, 0.1, 0.07, 0.1), TONGUE); }
  tint(onCup(v, n, ax, 0.3, 0.24), PAD, MARK); tint(max(abs(n - 0.04) - 0.035, onCup(v, n, ax, 0.16)), PAD, TRIM);
  inEar(ax, v, n, 0.08, MARK);
  tiara(x, v, n, ax, h, 1, TOOTH);
};

// --- The three with the afro ----------------------------------------------------------------------------------------------

const AFRO = sown(270, (x, y, z) => y > 0.05 || (y > -0.42 && (z < 0.35 || abs(x) > 0.86)) );
const afro = (x, v, n, h, part) => {
  if (h > 0.4 || v < -0.45) return;
  add(smax(egg(x, v - 0.17, n + 0.04, 0.93, 0.83, 0.8), max(-0.2 - v + 0.55 * smooth(0.72, 0.5, abs(x)) * smooth(0.0, 0.2, n), -0.55 - n), 0.05), part);
  add(curls(x, v - 0.17, n + 0.04, 0.95, 0.85, 0.82, AFRO, 0.105), part);
};
/** Wide goggles with a notch for the nose: how far a place is out of their outline. */
const GOGGLES = [-0.3, 0.42, 0.6, 0.4, 0.7, 0.32, 0.69, 0.02, 0.6, -0.1, 0.3, -0.12, 0.18, 0.0, 0, 0.02, -0.3, 0.02];
const goggles = (x, v, n, ax, h, frame, glass, w = 0.035) => {
  if (h > 0.4 || n < 0) return 9;
  const d = poly(ax, v, GOGGLES);
  add(plate(d, h, -0.05, 0.19, 0.03), glass);
  add(smax(abs(d + 0.01) - w, abs(h - 0.12) - 0.13, 0.025), frame);
  return d;
};

// Zombie Afro: a black afro and wide goggles that say SIRIUS in dark red; blood runs from them over the blue jowls.
const LETTERS = [
  [[0.95, 1, 0.1, 1], [0.1, 1, 0.1, 0.5], [0.1, 0.5, 0.95, 0.5], [0.95, 0.5, 0.95, 0], [0.95, 0, 0.05, 0]],
  [[0.5, 0, 0.5, 1]],
  [[0.1, 0, 0.1, 1], [0.1, 1, 0.9, 1], [0.9, 1, 0.9, 0.5], [0.9, 0.5, 0.1, 0.5], [0.45, 0.5, 0.95, 0]],
  [[0.5, 0, 0.5, 1]],
  [[0.1, 1, 0.1, 0], [0.1, 0, 0.9, 0], [0.9, 0, 0.9, 1]],
];
LETTERS.push(LETTERS[0]);
const WORD = [[-0.62, 0.2], [-0.4, 0.1], [-0.27, 0.2], [-0.03, 0.1], [0.12, 0.2], [0.37, 0.2]];
const zombieafro = (x, v, n, ax, h) => {
  tint(onCup(v, n, ax, 0.27, 0.2), PAD, MARK);
  if (n > 0.1 && v < 0) {
    for (const [a, b, c] of [[-0.6, -0.36, 0.05], [-0.46, -0.24, 0.04], [0.5, -0.42, 0.05], [0.62, -0.3, 0.045], [0.4, -0.22, 0.035]]) tint(line(x, v, a, 0, a, b, c), FUR, TONGUE);
    if (v < -0.4 && ax > 0.4) for (const [a, b, r] of [[-0.78, -0.62, 0.06], [-0.64, -0.8, 0.05], [-0.86, -0.8, 0.045]]) tint(hypot(x - a, v - b) - r, SUIT, MARK);
    if (v < -0.4) tint(0.45 - x, SUIT, TONGUE);
  }
  afro(x, v, n, h, HAIR);
  const d = goggles(x, v, n, ax, h, TRIM, VISOR);
  if (d < -0.02 && h > 0.1 && h < 0.3) WORD.forEach(([a, w], i) => {
    const p = (x - a) / w; if (p < -0.3 || p > 1.3) return;
    let k = 9; for (const l of LETTERS[i]) k = min(k, line(x, v, a + l[0] * w, 0.05 + l[1] * 0.28, a + l[2] * w, 0.05 + l[3] * 0.28, 0.026));
    tint(k, VISOR, GEM);
  });
};

// Disco Fever: a black afro with a band of purple and yellow curls, shutter shades with golden bars, a black beard with a
// jagged edge and a purple star on the cheek.
const star = (x, y, r, fat = 0.42) => {
  const a = PI / 5, t = atan2(x, y), s = abs(t - 2 * a * round(t / (2 * a))), l = hypot(x, y), p = l * sin(s), q = l * cos(s) - r;
  const bx = fat * r * sin(a), by = fat * r * cos(a) - r, k = clamp((p * bx + q * by) / (bx * bx + by * by));
  return hypot(p - bx * k, q - by * k) * (p * by - q * bx > 0 ? -1 : 1);
};
const discofever = (x, v, n, ax, h) => {
  tint(onCup(v, n, ax, 0.27), PAD, EXTRA); inEar(ax, v, n, 0.1, VISOR);
  if (n > 0 && v < 0.05) {
    const r = jowl(x, v), a = atan2(v + 0.2, x), z = abs(((a * 3.6) % 1 + 1) % 1 - 0.5);
    tint(0.68 + z * z + 0.25 * max(0, v + 0.35) - r, FUR, MARK);
    const s = star(x - 0.44, v + 0.4, 0.2); tint(s - 0.035, material(), TRIM); if (s < 0) paint(-1, GEAR);
  }
  if (dist() < 0.05 && (v < -0.3 || n < 0.1)) { const t = sin(x * 14 + 3 * sin(v * 5) + v * 9 + n * 8); tint(0.55 - t, SUIT, GEAR); }
  afro(x, v, n, h, HAIR);
  if (h < 0.28 && v > 0.3) for (const [y, k, part] of [[0.5, 24, GEAR], [0.66, 20, HORN], [0.8, 17, GEAR]]) {
    const R = sqrt(1 - y * y), a = atan2((n + 0.04) / 0.82, x / 0.95), s = round(a / 2 / PI * k) / k * 2 * PI;
    add(egg(x - 0.99 * R * cos(s), v - 0.17 - 0.89 * y - 0.02 * sin(s * 5), n + 0.04 - 0.86 * R * sin(s), 0.13, 0.085, 0.13), part);
  }
  const g = goggles(x, v, n, ax, h, TRIM, VISOR, 0.026);
  if (g < 0 && h > 0.1 && h < 0.35) {
    tint(v + 0.06 - 0.75 * (ax - 0.22), VISOR, GEM);
    add(max(g, abs(v - 0.16 - 0.13 * clamp(round((v - 0.16) / 0.13), -1, 1)) - 0.016, abs(h - 0.19) - 0.03), TRIM);
  }
};

// Ski Fanatic: a white afro, goggles of blue and purple glass in a silver frame, and a grey scarf of fur round the jaw.
const skifanatic = (x, v, n, ax, h) => {
  tint(onCup(v, n, ax, 0.27, 0.22), PAD, MARK); inEar(ax, v, n, 0.08, MARK);
  if (n > 0 && v < 0) tint(0.74 + 0.5 * max(0, v + 0.45) - jowl(x, v), FUR, GEAR);
  if (v < -0.35 && ax > 0.4) for (const [a, b, c, e, r] of [[-0.9, -0.5, -0.8, -0.62, 0.05], [-0.7, -0.75, -0.8, -0.95, 0.04], [0.78, -0.5, 0.88, -0.7, 0.04]]) tint(line(x, v, a, b, c, e, r), SUIT, EXTRA);
  afro(x, v, n, h, HAIR);
  goggles(x, v, n, ax, h, TRIM, VISOR);
};

// --- The beasts -----------------------------------------------------------------------------------------------------------

/** The height n of the bare head at (x, v), and points [x, v, height above the head, radius, ...] made into a smooth tube. */
const skin = (x, v) => 0.02 + 0.68 * sqrt(max(0, 1 - (x / 0.84) ** 2 - ((v - 0.14) / 0.76) ** 2));
const laid = (p) => supple(p.map((c, i) => (i % 4 === 2 ? c + skin(p[i - 2], p[i - 1]) : c)), 2);

/** A leaf that faces the player, hollow on the front: ears. From the foot to the tip, w wide to either side, t thick. */
const leaf = (x, v, n, [x0, v0, n0, x1, v1, n1], w, t, rim, part, inner) => {
  const L = hypot(x1 - x0, v1 - v0), ux = (x1 - x0) / L, uv = (v1 - v0) / L, a = (x - x0) * ux + (v - v0) * uv, s = clamp(a / L), b = abs((x - x0) * uv - (v - v0) * ux);
  if (b > w + 0.3 || a > L + 0.3 || a < -0.3) return;
  const W = w * (1 - s) * (1 + 1.3 * s), c = n - n0 - (n1 - n0) * s, d = smax(smax(b - W, max(-a, a - L), 0.04), abs(c) - t * (1 - 0.4 * s), 0.05);
  const cut = max(b - W + rim, 0.1 * t - c), e = smax(d, -cut, 0.02) * 0.85;
  if (e < dist()) { add(e, part); if (cut < 0.015) paint(-1, inner); }
};

/** Cracks: thin crooked lines all over. Small where one runs. */
const crack = (x, v, n) => abs(sin(x * 9 + 2.2 * sin(v * 7 + n * 3)) + sin(v * 10 + 2 * sin(x * 7 + 1) + n * 4));

/** A flame, or a crystal, with five points. */
const flame = (x, v, n, X, V, N, R, part) => {
  if (hypot(x - X, v - V, n - N) > R * 2.2) return;
  let d = ball(x - X, v - V, n - N, R * 0.6);
  for (const [a, l] of [[0.2, 1], [1, 1.25], [1.8, 1.35], [2.7, 1.15], [3.7, 0.9]]) d = smin(d, rod(x, v, n, X, V, N, X + R * l * cos(a), V + R * l * sin(a), N + R * 0.5, R * 0.36, 0.02), 0.03);
  add(d, part);
};

/** Cones along the jaw, `at` angles from straight down. */
const collarSpikes = (x, v, n, at, l, r, part) => { if (v < -0.4 && dist() < 0.4) for (const a of at) { const s = sin(a), c = cos(a); add(rod(x, v, n, 0.76 * s, -0.4 - 0.48 * c, 0.36, (0.76 + l) * s, -0.4 - (0.48 + l) * c, 0.36 + l * 1.1, r, 0.012), part); } };

// Hellhound: two big black wolf heads grow out of the dog's, with tall ears that are red inside. The left one roars at the
// player, the right one looks to the side along a thick snout and bares its teeth. Between them a bright stream of lava winds
// down and round the dog's own black muzzle. A dark collar with grey studs, a tangle of flames at the left shoulder.
const JAW = supple([-0.97, 0.3, 0.46, 0.09, -0.92, 0.0, 0.66, 0.09, -0.6, -0.27, 0.8, 0.095, -0.28, 0.0, 0.66, 0.09, -0.23, 0.3, 0.46, 0.09], 2);
const LOWER = [-1.15, -0.77, -0.38, 0, 0.38, 0.77, 1.15].map((a) => { const s = sin(a), c = cos(a); return [-0.6 + 0.29 * s, 0.07 - 0.27 * c, 0.68 + 0.08 * c, -0.6 + 0.26 * s, 0.19 - 0.27 * c, 0.76 + 0.08 * c, 0.05]; });
const BITE = [0.62, 0.74, 0.86, 0.98, 1.08].map((a, i) => { const m = 0.2 - 0.26 * (a - 0.6); return [a, m, 0.68 + 0.04 * i, a, m - 0.12, 0.71 + 0.03 * i, 0.05]; });
const TANGLE = [[-0.76, -0.88, 0.44, 0.03, -0.92, -0.76, 0.48, 0.085, -0.78, -0.62, 0.5, 0.08, -0.9, -0.48, 0.46, 0.06, -0.84, -0.34, 0.42, 0.012], [-0.94, -0.82, 0.4, 0.06, -1.04, -0.66, 0.42, 0.07, -0.98, -0.52, 0.4, 0.05, -1.1, -0.38, 0.36, 0.012], [-0.7, -0.76, 0.5, 0.07, -0.68, -0.6, 0.5, 0.06, -0.74, -0.46, 0.46, 0.012], [-0.98, -0.68, 0.48, 0.05, -1.14, -0.6, 0.4, 0.012], [-0.9, -0.66, 0.56, 0.03, -0.84, -0.54, 0.56, 0.045, -0.92, -0.42, 0.5, 0.012]].map((p) => supple(p, 2));
const VEINS = [[-0.62, 0.52, -0.56, 0.62], [-0.56, 0.62, -0.66, 0.7], [-0.56, 0.62, -0.4, 0.68], [0.5, 0.6, 0.42, 0.72], [0.42, 0.72, 0.5, 0.8], [0.44, 0.44, 0.34, 0.34], [-0.36, -0.2, -0.28, -0.32], [-0.28, -0.32, -0.36, -0.46], [0.32, -0.16, 0.36, -0.3], [0.36, -0.3, 0.28, -0.42]];
const STUDS = [-1.2, -0.72, 0, 0.72, 1.2].map((t) => { const s = sin(t), c = cos(t); return [0.76 * s, -0.37 - 0.55 * c, 0.36, 0.88 * s, -0.37 - 0.66 * c, 0.6, 0.08, 0.02]; });
const veins = (x, v, r, from, to) => { if (dist() < 0.05 && material() === from) for (const l of VEINS) tint(line(x, v, ...l, r), from, to); };
/** Rough fur on the skulls. */
const shag = (x, v, n) => 0.016 * sin(v * 30 + 3 * sin(x * 13) + n * 9);
const hellhound = (x, v, n, ax, h) => {
  if (dist() < 0.05 && (v < -0.1 || n < 0.1)) { const c = crack(x, v, n); tint(c - 0.12, SUIT, EXTRA); tint(c - 0.2, PAD, EXTRA); }
  if (away(egg(x, v - 0.15, n - 0.35, 1.34, 1.32, 0.98))) return;
  if (n > 0 && v < 0.1) {
    // Brown fur under the mouth, a glowing rim round the jowls, and the collar with its studs.
    const r = jowl(x, v);
    if (dist() < 0.05 && v < -0.2) { const a = atan2(v + 0.2, x); tint(0.68 + 0.05 * sin(a * 20) - r, FUR, EXTRA); if (v < -0.5) tint(r - 0.7, FUR, HAIR); }
    if (v < -0.3) {
      add(smax(egg(x, v + 0.37, n - 0.13, 0.89, 0.64, 0.62), (0.84 - r) * 0.55, 0.04), COLLAR);
      if (h > 0.02 && dist() < 0.35) for (const l of STUDS) add(rod(x, v, n, ...l), TRIM);
    }
  }
  if (!past(x + 0.9, v + 0.62, n - 0.47, 0.42)) for (const p of TANGLE) { const d = strand(x, v, n, p); if (d < dist()) add(d, p === TANGLE[4] ? MARK : p === TANGLE[2] ? TONGUE : EXTRA); }
  if (dist() < 0.05 && n > 0.2) tint(-0.06 - v, FUR, IRIS);
  veins(x, v, 0.017, MUZZLE, EXTRA); veins(x, v, 0.017, FUR, EXTRA);
  if (v < -0.42) return;
  // The stream: narrow between the heads, then to both sides round the muzzle; bright threads run along it.
  if (n > -0.2 && h < 0.3) {
    const bed = x - 0.02 - 0.05 * sin(v * 7), stream = smin(max(abs(bed + 0.06) - 0.2, -v), max(disc(x, v + 0.16, 0.86, 0.26), -disc(x, v + 0.36, 0.38, 0.34)), 0.1), t = stream > 0.15 ? 0 : sin(bed * 20 + 2.6 * sin(v * 10 + 1)) + sin(v * 15 + 2.4 * sin(x * 12));
    const d = smax(h - 0.09 - 0.24 * smooth(-0.05, -0.3, v) - 0.026 * t, stream, 0.12) * 0.65;
    if (d < dist()) add(d, t > 1.1 ? MARK : t < -1.35 ? IRIS : t > 0.3 ? TONGUE : EXTRA);
  }
  // The left one: skull, brows, a fat snout with two flews; the mouth with its tongue, the jaw and the teeth.
  if (x < 0.1 && !past(x + 0.6, v - 0.4, n - 0.45, 0.95)) {
    const p = abs(x + 0.6);
    add((egg(p, v - 0.46, n - 0.3, 0.48, 0.37, 0.4) + shag(x, v, n)) * 0.85, GEAR);
    melt(egg(p, v - 0.46, n - 0.7, 0.2, 0.15, 0.3), 0.08, GEAR); melt(egg(p - 0.14, v - 0.35, n - 0.8, 0.17, 0.12, 0.2), 0.04, GEAR);
    add(egg(p, v - 0.0, n - 0.46, 0.35, 0.3, 0.2), IRIS);
    add(egg(p, v + 0.06, n - 0.66, 0.14, 0.15, 0.12), TONGUE);
    add(strand(x, v, n, JAW), GEAR);
    if (!past(p, v - 0.02, n - 0.78, 0.4)) for (const l of LOWER) add(spike(x, v, n, l), TOOTH);
    add(spike(p, v, n, [0.23, 0.29, 0.88, 0.2, 0.02, 0.92, 0.065]), TOOTH); add(spike(p, v, n, [0.07, 0.27, 0.92, 0.07, 0.14, 0.94, 0.045]), TOOTH);
    add(egg(p, v - 0.52, n - 0.98, 0.14, 0.085, 0.08), NOSE); if (dist() < 0.05) tint(hypot(p - 0.06, v - 0.51) - 0.026, NOSE, EXTRA);
    add(egg(p - 0.31, v - 0.49, n - 0.62, 0.1, 0.07, 0.1), EYE);
    melt(rod(p, v, n, 0.14, 0.52, 0.76, 0.44, 0.65, 0.52, 0.06, 0.08), 0.02, GEAR);
    if (v > 0.4 && !past(x + 0.64, v - 0.94, n - 0.18, 0.66)) {
      leaf(x, v, n, [-0.88, 0.62, 0.2, -1.03, 1.14, 0.12], 0.17, 0.1, 0.045, GEAR, EXTRA);
      leaf(x, v, n, [-0.38, 0.68, 0.24, -0.3, 1.24, 0.18], 0.18, 0.1, 0.045, GEAR, EXTRA);
    }
  }
  // The right one, from the side.
  if (x > -0.1 && !past(x - 0.62, v - 0.4, n - 0.45, 1.0)) {
    add((egg(x - 0.42, v - 0.48, n - 0.4, 0.38, 0.36, 0.38) + shag(x, v, n)) * 0.85, GEAR);
    melt(rod(x, v, n, 0.36, 0.17, 0.4, 0.98, -0.08, 0.56, 0.16, 0.085), 0.06, GEAR);
    add(rod(x, v, n, 0.56, 0.13, 0.52, 1.06, 0.0, 0.6, 0.085, 0.07), IRIS);
    melt(rod(x, v, n, 0.56, 0.41, 0.52, 1.06, 0.22, 0.64, 0.21, 0.145), 0.06, GEAR);
    if (!past(x - 0.85, v - 0.08, n - 0.74, 0.34)) for (const l of BITE) add(spike(x, v, n, l), TOOTH);
    add(spike(x, v, n, [0.7, 0.22, 0.76, 0.69, -0.04, 0.8, 0.06]), TOOTH); add(spike(x, v, n, [0.98, 0.0, 0.7, 0.99, 0.17, 0.78, 0.05]), TOOTH);
    add(egg(x - 1.14, v - 0.28, n - 0.66, 0.09, 0.08, 0.1), NOSE);
    add(egg(x - 0.62, v - 0.46, n - 0.72, 0.105, 0.075, 0.08), EYE); melt(rod(x, v, n, 0.46, 0.6, 0.72, 0.78, 0.47, 0.77, 0.075, 0.06), 0.02, GEAR);
    if (v > 0.4 && !past(x - 0.52, v - 0.95, n - 0.28, 0.58)) {
      leaf(x, v, n, [0.26, 0.68, 0.44, 0.36, 1.25, 0.34], 0.22, 0.11, 0.05, GEAR, EXTRA);
      leaf(x, v, n, [0.64, 0.7, 0.16, 0.8, 1.14, 0.12], 0.13, 0.09, 0.04, GEAR, HAIR);
    }
  }
  if (dist() < 0.05 && v > 0.3) veins(x, v, 0.015, GEAR, EXTRA);
};

// Basilisk: a head of blue green scales with spikes of bone at the sides, two huge curled tusks and a crest of red and blue
// flames that grows out between the eyes.
const SCALES = sown(170, (x, y, z) => z > -0.75 && y > -0.45 && !(z > 0.5 && y < 0.1 && abs(abs(x) - 0.43) < 0.24) && !(z > 0.6 && y < -0.1 && abs(x) < 0.3));
const TUSK = supple([0.66, 0.26, 0.42, 0.12, 0.88, 0.24, 0.6, 0.17, 1.05, 0.02, 0.7, 0.17, 0.96, -0.22, 0.78, 0.15, 0.72, -0.28, 0.84, 0.125, 0.56, -0.14, 0.88, 0.1, 0.42, -0.14, 0.9, 0.075, 0.34, -0.26, 0.88, 0.025], 2);
const SPIKES = [[0.5, 0.74, 0.3, 0.7, 1.14, 0.24, 0.1], [0.66, 0.6, 0.3, 1.08, 0.92, 0.3, 0.11], [0.76, 0.42, 0.3, 1.2, 0.58, 0.34, 0.11], [0.8, 0.24, 0.24, 1.18, 0.3, 0.2, 0.09]];
const CREST = [
  [[0.04, 0.04, 0.72, 0.05, -0.06, 0.22, 0.78, 0.09, -0.2, 0.42, 0.78, 0.09, -0.24, 0.62, 0.74, 0.03], TONGUE], [[0.08, 0.02, 0.74, 0.05, 0.03, 0.26, 0.8, 0.08, -0.05, 0.48, 0.82, 0.07, -0.08, 0.66, 0.8, 0.03], GEM],
  [[0.12, 0.1, 0.72, 0.06, 0.06, 0.42, 0.8, 0.1, -0.12, 0.72, 0.76, 0.1, -0.06, 1.0, 0.68, 0.085, 0.14, 1.13, 0.66, 0.075, 0.32, 1.04, 0.68, 0.05, 0.3, 0.92, 0.7, 0.02], TONGUE],
  [[0.16, 0.14, 0.7, 0.06, 0.18, 0.46, 0.76, 0.1, 0.06, 0.72, 0.76, 0.09, 0.08, 0.92, 0.72, 0.03], TONGUE], [[0.12, 0.2, 0.7, 0.06, 0.12, 0.48, 0.82, 0.07, -0.01, 0.72, 0.82, 0.06, 0.02, 0.92, 0.78, 0.03], GEM],
  [[0.2, 0.2, 0.66, 0.06, 0.29, 0.5, 0.68, 0.1, 0.27, 0.76, 0.66, 0.09, 0.44, 0.96, 0.62, 0.07, 0.5, 1.15, 0.6, 0.015], GEM], [[0.22, 0.3, 0.68, 0.05, 0.2, 0.6, 0.76, 0.08, 0.32, 0.86, 0.68, 0.07, 0.36, 0.98, 0.62, 0.02], TONGUE],
  [[-0.06, 0.5, 0.62, 0.08, -0.24, 0.78, 0.56, 0.09, -0.24, 1.0, 0.54, 0.06, -0.12, 1.14, 0.54, 0.015], TONGUE],
].map(([p, part]) => [supple(p, 2), part]);
const basilisk = (x, v, n, ax, h) => {
  if (away(egg(x, v - 0.1, n - 0.3, 1.4, 1.3, 0.95))) return;
  if (n > 0 && v < -0.2 && dist() < 0.1) { tint(0.6 - jowl(x, v), FUR, HAIR); }
  if (h < 0.3 && v > -0.4) add(curls(x, v - 0.13, n - 0.02, 0.84, 0.76, 0.68, SCALES, 0.1) * 0.9, GEAR);
  if (n > 0.3 && v < -0.4) melt(rod(x, v, n, 0, -0.5, 0.68, 0.02, -0.7, 0.66, 0.05, 0.075), 0.03, TONGUE);
  collarSpikes(x, v, n, [-0.8, 0, 0.7], 0.17, 0.09, HORN);
  if (v > 0 && !past(ax - 0.84, v - 0.64, n - 0.28, 0.62)) for (const p of SPIKES) add(spike(ax, v, n, p), HORN);
  add(strand(ax, v, n, TUSK), HORN);
  if (!past(x - 0.12, v - 0.58, n - 0.7, 0.75)) for (const [p, part] of CREST) add(strand(x, v, n, p), part);
};

// Nanoshell: a grey steel helmet like an insect, two big domes for eyes with three red panes each, a horn in the middle and
// fangs above and below the opening. In it a golden dog with glowing eyes and a brown forelock.
const HATCH = [-0.3, 0.44, 0, 0.44, 0.3, 0.45, 0.56, 0.37, 0.7, 0.1, 0.69, -0.3, 0.5, -0.56, 0, -0.64, -0.3, -0.64];
const GUMS = Array.from({ length: 6 }, (_, i) => { const a = 0.18 + i * 0.27; return [0.64 * sin(a), 0.01 + 0.38 * cos(a), skin(0.64 * sin(a), 0.01 + 0.38 * cos(a)) + 0.06, 0.085]; });
const FORELOCK = [[-0.16, 0.4, 0.05, 0.08, 0.0, 0.3, 0.12, 0.09, 0.24, 0.22, 0.1, 0.03], [-0.02, 0.4, 0.05, 0.08, 0.2, 0.33, 0.1, 0.08, 0.42, 0.25, 0.07, 0.025], [-0.1, 0.36, 0.08, 0.08, -0.1, 0.2, 0.14, 0.07, 0.06, 0.06, 0.12, 0.02], [-0.06, 0.4, 0.05, 0.08, -0.26, 0.3, 0.1, 0.07, -0.4, 0.28, 0.06, 0.02]].map(laid);
const LOWFANG = supple([0.28, -0.72, 0.76, 0.1, 0.42, -0.58, 0.88, 0.1, 0.46, -0.38, 0.92, 0.065, 0.4, -0.16, 0.9, 0.012]);
const DOME = [0.55, 0.32, 0.77];
const nanoshell = (x, v, n, ax, h) => {
  if (away(egg(x, v - 0.1, n - 0.25, 1.3, 1.3, 0.95))) return;
  if (n > 0 && v < -0.3) tint(0.64 - jowl(x, v), FUR, MARK);
  if (v < -0.85) tint(max(abs(v + 1.02) - 0.05, abs(((x * 4) % 1 + 1) % 1 - 0.5) - 0.36), SUIT, GEM);
  const o = poly(ax, v, HATCH), g = egg(x, v - 0.02, n, 0.97, 0.95, 0.86);
  if (g < 0.4) {
    if (n > 0.3 && v > 0) { for (const [a, b, c, r] of GUMS) add(ball(ax - a, v - b, n - c, r), TONGUE); for (const p of FORELOCK) add(strand(x, v, n, p), HAIR); }
    const lip = 0.05 * smooth(0.14, 0.08, o), d = smax(smax(g - lip, n > 0 ? -o : -9, 0.04), max(-0.74 - v, -0.5 - n), 0.05);
    const seam = min(line(ax, v, 0.62, -0.02, 1, 0.06, 0.018), line(ax, v, 0.5, -0.5, 0.9, -0.62, 0.018), line(ax, v, 0.16, 0.56, 0.16, 1.0, 0.018), line(ax, v, 0.36, 0.44, 0.44, 0.6, 0.018));
    add(smax(d, min(9, -max(seam, -0.05 - g)), 0.03) * 0.9, GEAR);
  }
  if (v > 0) {
    add(spike(ax, v, n, [0.3, 0.52, 0.72, 0.25, 0.1, 0.94, 0.15]), GEAR);
    add(spike(x, v, n, [0, 0.86, 0.42, 0, 1.24, 0.56, 0.17]), GEAR);
    const a = ax - 0.64, b = v - 0.72, c = n - 0.44, t = a * DOME[0] + b * DOME[1] + c * DOME[2], r = hypot(a, b, c);
    if (r < 0.7) {
      const q = hypot(a - t * DOME[0], b - t * DOME[1], c - t * DOME[2]);
      add(smax(q - 0.36, abs(t + 0.06) - 0.13, 0.06), GEAR);
      add(hypot(q - 0.31, t - 0.08) - 0.05, TRIM);
      if (r - 0.31 < dist()) { add(r - 0.31, IRIS); const w = atan2(b - t * DOME[1], a - t * DOME[0]) + 0.5, s = abs(w - 2 * PI / 3 * round(w / 2 / PI * 3)); paint(max(q - 0.235, 0.045 - q * sin(PI / 3 - s)), VISOR); }
    }
  } else {
    add(strand(ax, v, n, LOWFANG), GEAR);
    add(smax(hypot(ax - 0.86, v + 0.5) - 0.2, abs(n - 0.42) - 0.1, 0.05), PAD); if (hypot(ax - 0.86, v + 0.5) < 0.2) tint(min(hypot(ax - 0.8, v + 0.45), hypot(ax - 0.92, v + 0.55)) - 0.035, PAD, MARK);
    add(hoop(ax - 0.56, v + 0.9, n, 0.085, 0.05, 0.46), PAD);
  }
};

// Hundun: a round red lump without eyes. Glossy blisters at the left, folds of pale flesh in the middle, and a red furry
// muzzle with a black hole. A clamp of dark steel with points lies over the forehead. Two wings of long grey feathers at the
// right, one rises over the edge and one hangs down; on top a tan feathered body with a fan and a long arm to the left.
const LUMPS = [
  [-0.56, 0.08, 0.27, GEAR], [-0.76, -0.27, 0.21, GEAR], [-0.46, -0.27, 0.14, GEAR], [-0.52, 0.5, 0.2, GEAR], [0.36, -0.12, 0.17, GEAR], [0.21, -0.06, 0.08, GEAR],
  [-0.17, 0.12, 0.22, LID], [0.16, 0.14, 0.16, LID], [-0.06, 0.5, 0.21, LID], [0.24, 0.52, 0.2, LID],
].map(([a, b, r, m]) => [a, b, skin(a, b) - 0.02, r, m]);
const feather = (x0, v0, n0, x1, v1, n1, w) => ({ p: [x0, v0, n0, x1, v1, n1], w });
const HANG = [[0.44, 0.42, 0.48, -0.36], [0.54, 0.46, 0.62, -0.5], [0.65, 0.46, 0.77, -0.5], [0.75, 0.42, 0.9, -0.38], [0.84, 0.35, 1.02, -0.18], [0.91, 0.26, 1.1, 0.04]].map(([a, b, c, d], i) => feather(a, b, 0.84 - 0.06 * i, c, d, 0.94 - 0.09 * i, 0.068));
const COVERT = [[0.46, 0.46, 0.48, 0.06], [0.58, 0.5, 0.64, 0.02], [0.7, 0.47, 0.79, 0.04], [0.81, 0.4, 0.93, 0.13]].map(([a, b, c, d], i) => feather(a, b, 0.92 - 0.08 * i, c, d, 0.98 - 0.1 * i, 0.065));
const RISE = [[0.8, 0.56, 0.26, 1.04], [0.86, 0.64, 0.4, 1.18], [0.92, 0.7, 0.57, 1.23], [0.98, 0.74, 0.75, 1.2], [1.04, 0.76, 0.93, 1.13]].map(([a, b, c, d], i) => feather(a, b, 0.42 - 0.03 * i, c, d, 0.4 - 0.03 * i, 0.066));
const TAIL = [[-0.76, 1.06], [-0.63, 1.17], [-0.47, 1.23], [-0.3, 1.23], [-0.15, 1.17]].map(([a, b], i) => feather(-0.4 + 0.05 * i, 0.9, 0.5, a, b, 0.44 + 0.03 * (i % 2), 0.09));
const ARM = [[-1.22, 0.74], [-1.23, 0.61], [-1.1, 0.51]].map(([a, b], i) => feather(-0.46, 0.92 - 0.04 * i, 0.5 + 0.04 * i, a, b, 0.42 + 0.04 * i, 0.088));
const CLAMP = [
  [-0.3, 0.36, -0.7, 0.22, 0.095, 0.01], [-0.3, 0.36, 0.0, 0.31, 0.085, 0.09], [0.0, 0.31, 0.3, 0.27, 0.09, 0.115], [0.3, 0.27, 0.22, -0.02, 0.1, 0.01], [0.3, 0.27, 0.52, 0.58, 0.11, 0.09],
  [-0.3, 0.36, -0.16, 0.74, 0.085, 0.08], [-0.16, 0.74, 0.22, 0.84, 0.08, 0.09], [0.22, 0.84, 0.52, 0.58, 0.09, 0.09], [0.22, 0.84, 0.3, 1.06, 0.09, 0.01],
].map(([a, b, c, d, r, q]) => [a, b, skin(a, b) + 0.19, c, d, skin(c, d) + (q < 0.02 ? 0.32 : 0.19), r, q]);
const FLEWS = [[0.05, -0.25, 0.78, 0.22, -0.4, 0.82, 0.07, 0.1], [0.22, -0.4, 0.82, 0.26, -0.62, 0.74, 0.1, 0.075]];
const plume = (x, v, n, { p, w }, part) => {
  const px = x - p[0], pv = v - p[1], pn = n - p[2], a = p[3] - p[0], b = p[4] - p[1], c = p[5] - p[2], t = clamp((px * a + pv * b + pn * c) / (a * a + b * b + c * c));
  const e = sqrt((px - a * t) ** 2 + (pv - b * t) ** 2), k = w * (0.75 + 0.4 * t) * (t > 0.7 ? 1 - 1.9 * (t - 0.7) : 1), f = pn - c * t;
  add((sqrt((e / k) ** 2 + (f / 0.05) ** 2) - 1) * 0.05, part);
};
const hundun = (x, v, n, ax, h) => {
  if (away(egg(x, v - 0.15, n - 0.35, 1.42, 1.32, 0.98))) return;
  if (dist() < 0.06 && n > 0) {
    // Dark gaps between the lumps and behind the wing, dark strokes in the fur of the jowls, two holes in the nose.
    const r = jowl(x, v); tint(max(-0.16 - v, h - 0.05), FUR, MARK);
    if (x > 0.36 && v > -0.42) for (const m of [FUR, COLLAR, PAD]) tint(-1, m, MARK);
    if (v < -0.35) tint(max(0.78 - sin(atan2(v + 0.2, x) * 17), 0.6 - r), FUR, MARK);
    tint(hypot(ax - 0.07, v + 0.18) - 0.026, NOSE, MARK);
  }
  if (n > 0.4 && v < -0.2) {
    carve(egg(x, v + 0.5, n - 0.86, 0.12, 0.17, 0.3), 0.03, IRIS);
    for (const l of FLEWS) melt(rod(ax, v, n, ...l), 0.05, MUZZLE);
  }
  if (h < 0.35 && n > 0) {
    for (const [a, b, c, r, m] of LUMPS) add(ball(x - a, v - b, n - c, r), m);
    for (const [a, b] of [[-0.7, 0.25], [-0.57, 0.3], [-0.45, 0.25]]) add(ball(x - a, v - b, n - 0.72, 0.085), GEAR);
    if (dist() < 0.05) tint(disc(x + 0.55, v - 0.05, 0.13, 0.075), GEAR, TRIM);
  }
  if (v > -0.2 && !past(x, v - 0.45, n - 0.7, 0.85)) for (const c of CLAMP) add(rod(x, v, n, ...c), HORN);
  if (!past(x - 0.7, v - 0.95, n - 0.35, 0.62)) { for (const f of RISE) plume(x, v, n, f, HAIR); add(rod(x, v, n, 0.88, 0.36, 0.4, 1.04, 0.76, 0.32, 0.1, 0.075), EXTRA); }
  if (!past(x - 0.75, v, n - 0.72, 0.74)) {
    for (const f of HANG) plume(x, v, n, f, HAIR); for (const f of COVERT) plume(x, v, n, f, EXTRA);
    add(min(rod(x, v, n, 0.4, 0.5, 0.84, 0.66, 0.55, 0.74, 0.085, 0.095), rod(x, v, n, 0.66, 0.55, 0.74, 0.92, 0.36, 0.5, 0.095, 0.085)), EXTRA);
  }
  if (v > 0.2 && !past(x + 0.5, v - 0.85, n - 0.48, 0.92)) {
    for (const f of TAIL) plume(x, v, n, f, TRIM);
    for (const f of ARM) plume(x, v, n, f, TRIM);
    add(rod(x, v, n, -0.42, 0.92, 0.5, -0.02, 0.86, 0.56, 0.15, 0.11), TRIM); add(egg(x - 0.05, v - 0.85, n - 0.58, 0.1, 0.1, 0.1), LID);
  }
  // Curls of white cloud at both shoulders.
  if (v < -0.3 && ax > 0.4) for (const [a, b, c, r] of [[0.78, -0.72, 0.42, 0.25], [-0.86, -0.6, 0.34, 0.17]]) { const p = x - a, q = v - b, l = hypot(p, q); if (l < r + 0.2) add((egg(p, q, n - c, r, r * 0.9, 0.18) + 0.025 * sin(l * 40 - atan2(q, p))) * 0.75, TOOTH); }
  if (v < -0.5 && x > 0.4) add(ball(x - 0.54, v + 0.84, n - 0.48, 0.12), TOOTH);
};

// Nian: a mane of peach colored curls, a horn like a candy in green, red, yellow and white, small red ears, white curls for
// brows, glowing eyes and grey tusks beside an orange muzzle.
const MANE = [
  [0.58, 0.88, 0.17, 1], [0.76, 0.66, 0.18, 2.4], [0.88, 0.38, 0.18, 4], [0.94, 0.08, 0.17, 5.2], [0.92, -0.2, 0.17, 0.4], [0.84, -0.44, 0.16, 3.4], [0.26, 0.98, 0.16, 0.2], [0.66, 0.34, 0.15, 5.4], [0.72, 0.08, 0.15, 2.2], [0.7, -0.16, 0.14, 1.4],
].map(([a, b, r, t]) => [a, b, skin(a, b) + 0.05, r, t]);
const BROW = supple([0.12, 0.17, 0.74, 0.06, 0.26, 0.27, 0.74, 0.085, 0.44, 0.31, 0.66, 0.085, 0.6, 0.24, 0.58, 0.05]);
const CANDY = supple([0.0, 0.4, 0.58, 0.24, 0.01, 0.6, 0.68, 0.23, 0.01, 0.84, 0.76, 0.18, -0.02, 1.06, 0.8, 0.1, -0.06, 1.24, 0.8, 0.012]);
const nian = (x, v, n, ax, h) => {
  if (away(egg(x, v - 0.1, n - 0.25, 1.32, 1.35, 1.0))) return;
  // Striped ears of the block, candies for cups, patches on the suit, a pattern of curls on the chin.
  if (v > 0.35 && n > -0.4) { const t = floor((ax * 0.4 + v * 0.9) * 9); if (t % 2) tint(-1, BODY, t % 4 === 1 ? TRIM : EXTRA); }
  if (ax > 1) { const a = atan2(v - 0.1, n - 0.04) + hypot(v - 0.1, n - 0.04) * 5; tint(sin(a * 6), PAD, HORN); }
  if (v < -0.2 && n > 0) { const r = jowl(x, v), a = atan2(v + 0.2, x); const w = 0.07 * sin(a * 13); tint(max(min(abs(r - 0.8 - w) - 0.035, 0.95 + 0.6 * w - r), v + 0.42), FUR, MARK); }
  if (n > 0.4 && v < -0.2) { const d = min(line(ax, v, 0, -0.41, 0.24, -0.53, 0.045), line(ax, v, 0.24, -0.53, 0.38, -0.44, 0.045)); tint(d, MUZZLE, TRIM); }
  if (v > 0.2 && h < 0.1 && n > -0.3) melt(h - 0.05 - 0.02 * sin(x * 22) * sin(v * 20), 0.03, GEAR);
  leaf(ax, v, n, [0.5, 0.52, 0.42, 0.72, 0.86, 0.42], 0.17, 0.1, 0.05, GEAR, IRIS);
  if (h < 0.4) for (const [a, b, c, r, t] of MANE) {
    const p = ax - a, q = v - b, l = hypot(p, q); if (l > r + 0.15) continue;
    add((egg(p, q, n - c, r, r, 0.14) + 0.022 * sin(l * 46 - atan2(q, p) + t)) * 0.75, HAIR);
  }
  add(strand(ax, v, n, BROW) + (abs(v - 0.25) < 0.2 ? 0.012 * sin(ax * 40 + v * 30) : 0), MARK);
  if (n > 0.4 && v < 0) add(rod(ax, v, n, 0.4, -0.44, 0.72, 0.47, -0.08, 0.86, 0.1, 0.02), TOOTH);
  if (v > 0.1) {
    const d = strand(x, v, n, CANDY);
    if (d < dist()) add(d, v < 0.62 ? TRIM : v < 0.84 ? TONGUE : v < 1.05 ? GEM : HORN);
  }
};

// Bai Ze: a shaggy white beast with two ringed grey horns, long pointed ears and a third eye that stands upright on the
// forehead; all three glow red and blue. Orange crystals at the shoulder.
const SHAG = [
  // Crown, brows, temples.
  [0.08, 0.86, 0.0, 0.09, 0.2, 0.96, 0.08, 0.1, 0.36, 0.94, 0.12, 0.08, 0.44, 1.02, 0.12, 0.015], [0.1, 0.76, 0.02, 0.09, 0.26, 0.74, 0.08, 0.1, 0.42, 0.62, 0.06, 0.08, 0.54, 0.64, 0.06, 0.015],
  [0.12, 0.62, 0.02, 0.08, 0.28, 0.58, 0.08, 0.1, 0.42, 0.44, 0.08, 0.08, 0.56, 0.44, 0.06, 0.015], [0.12, 0.44, 0.02, 0.05, 0.24, 0.44, 0.06, 0.07, 0.36, 0.36, 0.08, 0.05, 0.44, 0.38, 0.08, 0.015],
  [0.12, 0.18, 0.06, 0.06, 0.24, 0.3, 0.13, 0.09, 0.44, 0.35, 0.12, 0.09, 0.6, 0.27, 0.08, 0.05, 0.7, 0.32, 0.08, 0.015], [0.62, 0.62, 0.0, 0.09, 0.76, 0.54, 0.1, 0.1, 0.86, 0.38, 0.16, 0.07, 0.98, 0.4, 0.2, 0.015],
  [0.56, 0.48, 0.02, 0.08, 0.7, 0.4, 0.08, 0.09, 0.8, 0.24, 0.12, 0.07, 0.94, 0.24, 0.18, 0.015],
  // Cheeks and beard.
  [0.56, 0.18, 0.03, 0.07, 0.7, 0.16, 0.08, 0.09, 0.82, 0.04, 0.14, 0.07, 0.98, 0.08, 0.2, 0.015], [0.54, 0.02, 0.03, 0.07, 0.68, 0.02, 0.1, 0.09, 0.82, -0.12, 0.18, 0.07, 0.98, -0.1, 0.24, 0.015],
  [0.44, -0.12, 0.1, 0.06, 0.6, -0.1, 0.14, 0.09, 0.76, -0.24, 0.22, 0.08, 0.94, -0.24, 0.28, 0.015], [0.44, -0.24, 0.16, 0.06, 0.56, -0.24, 0.2, 0.09, 0.7, -0.4, 0.3, 0.08, 0.88, -0.42, 0.34, 0.015],
  [0.42, -0.36, 0.2, 0.06, 0.5, -0.4, 0.26, 0.08, 0.6, -0.56, 0.36, 0.07, 0.78, -0.6, 0.4, 0.015],
].map(laid);
const TUFT = [[-0.06, 0.82, 0.46, 0.1, -0.1, 1.0, 0.5, 0.09, 0.0, 1.16, 0.52, 0.015], [0.08, 0.84, 0.46, 0.1, 0.12, 1.02, 0.46, 0.08, 0.22, 1.12, 0.46, 0.015]].map((p) => supple(p));
const RAM = supple([0.46, 0.7, 0.32, 0.17, 0.62, 0.9, 0.34, 0.145, 0.64, 1.08, 0.36, 0.1, 0.52, 1.22, 0.38, 0.02]);
const baize = (x, v, n, ax, h, y) => {
  if (dist() < 0.05) {
    if (v < -0.3 || n < 0.1) tint(0.3 - sin(x * 6 + 2 * sin(v * 5)) - sin(v * 7 + n * 5 + 1), SUIT, MARK);
    if (y < 0.86) tint(0.4 - sin(x * 5 + 2 * sin(v * 4)) - sin(v * 6 + n * 6), BODY, MARK);
  }
  if (away(egg(x, v - 0.1, n - 0.25, 1.42, 1.32, 0.9))) return;
  leaf(ax, v, n, [0.84, 0.2, 0.34, 1.2, 0.82, 0.4], 0.21, 0.1, 0.05, GEAR, LID);
  if (v > -0.8 && h < 0.7) SHAG.forEach((p, i) => add(strand(ax, v, n, p), i % 2 ? TOOTH : HAIR));
  if (v > 0.6) { for (const p of TUFT) add(strand(x, v, n, p), HAIR); const d = strand(ax, v, n, RAM); add(d + (d < 0.1 ? 0.014 * sin((v * 0.8 + ax * 0.5) * 62) : 0), HORN); }
  // The third eye.
  if (n > 0.4 && ax < 0.3 && v > 0.1) {
    const e = disc(x, v - 0.52, 0.17, 0.28);
    add(smax(e, h - 0.13, 0.08), LID);
    add(egg(x, v - 0.52, h - 0.08, 0.105, 0.19, 0.1), EYE);
    paint(max(disc(x, v - 0.54, 0.055, 0.075), 0.05 - h), IRIS);
  }
  flame(x, v, n, 0.88, -0.6, 0.42, 0.2, EXTRA); flame(x, v, n, -0.96, -0.42, 0.3, 0.13, EXTRA);
  if (v < -0.6) for (const [a, b] of [[-0.08, -0.86], [0.08, -0.86], [0, -0.94], [0, -0.8]]) add(ball(x - a, v - b, n - 0.5, 0.085), GEM);
};

export const COSTUMES = {
  hellhound: costume('Hellhound', dog(hellhound, { ears: false, eyes: false, wrinkles: false })),
  basilisk: costume('Basilisk', dog(basilisk, { ears: false, wrinkles: false, eyes: { at: 0.35, up: 0.06, r: 0.16, open: 0.4, slant: 0.4, pupil: 0.065, lid: 0.05 } })),
  nanoshell: costume('Nanoshell', dog(nanoshell, { ears: false, wrinkles: false, eyes: { at: 0.34, up: 0.02, r: 0.17, open: 0.35, slant: 0.45, pupil: 0, lid: 0.055 } })),
  hundun: costume('Hundun', dog(hundun, { ears: false, smile: false, wrinkles: false, eyes: false })),
  nian: costume('Nian', dog(nian, { wrinkles: false, eyes: { at: 0.36, up: 0.05, r: 0.14, open: 0.45, slant: 0.35, pupil: 0, lid: 0.045 } })),
  baize: costume('Bai Ze', dog(baize, { ears: false, wrinkles: false, eyes: { at: 0.36, up: 0.03, r: 0.18, open: 0.35, slant: 0.4, pupil: 0.075, lid: 0.045 } })),
  earlgrey: costume('Earl Grey', dog(earlgrey, { wrinkles: false, eyes: { at: 0.37, up: 0.07, r: 0.17, open: 0.42, slant: 0.45, pupil: 0, lid: 0.04 } })),
  daruma: costume('Daruma', dog(daruma, { wrinkles: false, eyes: { at: 0.36, up: 0.08, r: 0.17, open: 0.7, slant: 0.15, pupil: 0.095, look: [0, 0.05], lid: 0.035 } })),
  orangejuice: costume((name, at) => name === 'Orange Juice' && at === 430, dog(orangejuice, { wrinkles: false, eyes: { at: 0.37, up: 0.08, r: 0.17, open: 0.8, slant: 0.1, pupil: 0.08, look: [0, 0], lid: 0.035 } })),
  zombieafro: costume('Zombie Afro', dog(zombieafro, { wrinkles: false, eyes: false })),
  discofever: costume('Disco Fever', dog(discofever, { wrinkles: false, eyes: false })),
  skifanatic: costume('Ski Fanatic', dog(skifanatic, { wrinkles: false, eyes: false })),
};
