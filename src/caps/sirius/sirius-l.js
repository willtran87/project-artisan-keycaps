// Costumes of Artkey's Sirius, group l: see sirius.js for the dog under them.

import {
  costume, dog, plate, strap, FUR, MUZZLE, NOSE, PAD, SUIT, PAW, EYE, IRIS, LID, GEAR, TRIM, GEM, HORN, HAIR, TOOTH, TONGUE, MARK, EXTRA, VISOR,
} from './sirius.js';
import { add, melt, carve, paint, dist, material, clamp, ball, box, disc, poly, line, rect, egg, limb, coil, smax, smin, smooth } from '../../render/sdf.js';
import { supple } from '../models/models2.js';

const { abs, max, min, hypot, sin, sqrt, atan2, sign } = Math;

// --- What several of them need ------------------------------------------------------------------------------------------

/** Height n of the bare face at (x, v), forehead or jowls, whichever is nearer. */
const front = (x, v) => max(0.02 + 0.68 * sqrt(max(0, 1 - (x / 0.84) ** 2 - ((v - 0.14) / 0.76) ** 2)), 0.13 + 0.58 * sqrt(max(0, 1 - (x / 0.85) ** 2 - ((v + 0.37) / 0.6) ** 2)));
/** How far a place is above forehead and jowls together: for masks that reach down over the cheeks. */
const over = (x, v, n, h) => min(h, egg(x, v + 0.37, n - 0.13, 0.85, 0.6, 0.58));
/** Points [x, v, radius, ...] laid on the face, `up` above it: a tube for locks, drips, brows and cords. */
const lay = (p, up = 0, n = 3) => { const o = []; for (let i = 0; i < p.length; i += 3) o.push(p[i], p[i + 1], front(p[i], p[i + 1]) + up, p[i + 2]); return n ? supple(o, n) : o; };
/** The tube of sdf.js, quicker. */
const cord = (x, v, n, t) => {
  let d = 9;
  for (let i = 0; i < t.length - 4; i += 4) {
    const a = t[i + 4] - t[i], b = t[i + 5] - t[i + 1], c = t[i + 6] - t[i + 2], p = x - t[i], q = v - t[i + 1], w = n - t[i + 2], s = clamp((p * a + q * b + w * c) / (a * a + b * b + c * c));
    const e = sqrt((p - a * s) ** 2 + (q - b * s) ** 2 + (w - c * s) ** 2) - t[i + 3] - (t[i + 7] - t[i + 3]) * s;
    if (e < d) d = e;
  }
  return d;
};
/** A cord that is only worked out where it is near. */
const rope = (x, v, n, t, k, m) => { if (sqrt((x - t.mid[0]) ** 2 + (v - t.mid[1]) ** 2 + (n - t.mid[2]) ** 2) - t.r > dist() + k) return; const d = cord(x, v, n, t); if (k) melt(d, k, m); else add(d, m); };
/** A web of goo in the plane, segments [x, v, radius, x, v, radius, ...] that flow into each other. */
const web = (x, v, s, k) => {
  let d = 9;
  for (let i = 0; i < s.length; i += 6) {
    const p = x - s[i], q = v - s[i + 1], a = s[i + 3] - s[i], b = s[i + 4] - s[i + 1], t = clamp((p * a + q * b) / (a * a + b * b));
    d = smin(d, sqrt((p - a * t) ** 2 + (q - b * t) ** 2) - s[i + 2] - (s[i + 5] - s[i + 2]) * t, k);
  }
  return d;
};
/** An eyeball [x, v, n, r] with an iris and a pupil that look to one side. */
const orb = (x, v, n, X, V, N, r, big, small, lx = 0, lv = 0) => {
  const p = x - X, q = v - V, d = hypot(p, q, n - N) - r;
  add(d, EYE);
  if (d < 0.01 && n > N) { const a = hypot(p - lx, q - lv); paint(a - big, IRIS); paint(a - small, NOSE); }
};

// Mutant Moo: a white cow's hood with patches, floppy ears and two little golden horns, and one huge yellow eye.
const MOO_LEFT = supple([-0.46, 0.7, 0.36, 0.13, -0.72, 0.5, 0.42, 0.2, -0.85, 0.18, 0.46, 0.23, -0.83, -0.12, 0.46, 0.2]);
const MOO_RIGHT = supple([0.46, 0.7, 0.36, 0.13, 0.76, 0.52, 0.42, 0.19, 0.96, 0.2, 0.42, 0.19, 1.05, -0.14, 0.36, 0.13]);
const MOO_EAR = [0.98, 1.14, 0.3, 0.84, 0.3, 0.3, 0.98, 0.3], MOO_IN = [0.9, 1.0, 0.45, 0.76, 0.9, 0.5];
const mutantmoo = (x, v, n, ax, h) => {
  if (v > 0.25 && n > -0.45 && n < 0.3) { paint(max(poly(ax, v, MOO_EAR) - 0.02, abs(n + 0.12) - 0.25 + 0.26 * (v - 0.3)), GEAR); if (n > 0) paint(poly(ax, v, MOO_IN), x < 0 ? EXTRA : TRIM); }
  if (v < -0.35) { if (dist() < 0.03) paint(max(line(x, v, -0.44, -0.5, 0.0, -0.76, 0.1), 0.3 - n), TONGUE); return; }
  const p = x - 0.01, q = v - 0.28, e = hypot(p, q), o = over(x, v, n, h);
  if (h < 0.5) {
    add(plate(max(0.02 - v, 0.42 - e), h, -0.1, 0.1, 0.06), GEAR);
    paint(disc(x + 0.6, v - 0.6, 0.26, 0.3), MARK); paint(disc(x - 0.7, v - 0.02, 0.22, 0.2), TRIM);
    add(plate(poly(ax, v, [0.2, -0.12, 0.36, 0.0, 0.5, 0.16, 0.76, 0.12, 0.74, -0.14, 0.46, -0.26]), o, -0.05, 0.13, 0.07), x < 0 ? LID : TRIM);
  }
  const d = hypot(p, q, n - 0.36) - 0.5;
  add(d, EYE);
  if (d < 0.01) { paint(disc(p - 0.16, q - 0.03, 0.2, 0.27), IRIS); paint(disc(p - 0.22, q + 0.01, 0.1, 0.17), TOOTH); }
  const was = dist(); rope(x, v, n, MOO_LEFT, 0, GEAR); if (dist() < was) paint(0.3 - v, MARK);
  rope(x, v, n, MOO_RIGHT, 0, GEAR); paint(max(disc(x - 0.86, v - 0.12, 0.13, 0.24), 0.5 - n), TRIM);
  if (v > 0.5) add(limb(ax, v, n, 0.36, 0.78, 0.4, 0.42, 1.08, 0.52, 0.16, 0.015), HORN);
};

// Omniscient: green slime that runs over the forehead and drips down the cheeks, full of eyes that look everywhere.
const OMNI = [[-0.06, 0.7, 0.42, 0.4, 0.21, 0.12, 0.03, 0.17], [-0.46, 0.12, 0.5, 0.31, 0.17, 0.1, 0.1, 0.05], [0.46, 0.18, 0.5, 0.31, 0.17, 0.1, 0.06, 0.05], [-0.82, 0.5, 0.26, 0.2, 0.11, 0.06, 0.03, 0.05], [0.62, 0.66, 0.36, 0.23, 0.13, 0.07, 0.04, 0.06]];
const OMNI_DRIPS = [[-0.24, -0.34], [-0.56, -0.38], [-0.82, -0.2], [0.3, -0.16], [0.6, -0.3], [0.84, -0.1]].map(([a, b]) => lay([a, 0.1, 0.12, a, b + 0.12, 0.06, a, b, 0.085], 0.01));
const OMNI_KNOBS = [0.05, 0.27, 0.06, 0.2, 0.36, 0.055, -0.16, 0.36, 0.05, -0.62, 0.74, 0.07, 0.8, 0.4, 0.06, 0.36, 0.92, 0.06];
const omniscient = (x, v, n, ax, h) => {
  if (v < -0.38 && dist() < 0.05) for (const [a, b, r] of [[-0.34, -0.58, 0.07], [-0.2, -0.72, 0.09], [0.46, -0.52, 0.08], [0.6, -0.42, 0.05]]) paint(hypot(x - a, v - b) - r, NOSE);
  if (v < -0.5 || h > 0.6) return;
  melt(plate(0.06 - v, h, -0.1, 0.07, 0.1), 0.03, GEAR);
  for (const t of OMNI_DRIPS) rope(x, v, n, t, 0.05, GEAR);
  for (let i = 0; i < OMNI_KNOBS.length; i += 3) { const a = OMNI_KNOBS[i], b = OMNI_KNOBS[i + 1], r = OMNI_KNOBS[i + 2]; if (hypot(x - a, v - b) < 0.2) melt(hypot(x - a, v - b, h - 0.1) - r, 0.04, GEAR); }
  for (const [X, V, N, r, big, small, lx, lv] of OMNI) { if (sqrt((x - X) ** 2 + (v - V) ** 2 + (n - N) ** 2) - r > dist() + 0.15) continue; melt(hypot(x - X, v - V + 0.03, n - N + 0.05) - r - 0.03, 0.05, GEAR); add(hypot(x - X, v - V + 0.04, n - N) - r, NOSE); orb(x, v, n, X, V, N + 0.02, r, big, small, lx, lv); }
};

// 42.0ni: a blue demon with rolled golden cones for horns, a crest of teal spikes, and red eyes under fat lids in wide rings.
const oni420 = (x, v, n, ax, h) => {
  if (v < -0.4 || h > 0.8) return;
  const p = ax - 0.43, q = v - 0.07, e = disc(p, q + 0.1 * p, 0.36, 0.3), s = sign(x) * 0.03;
  if (h < 0.4) {
    melt(plate(max(v - 1, 0.12 - v), h, -0.1, 0.03), 0.05, GEAR);
    add(plate(abs(e) - 0.05, over(x, v, n, h), -0.1, 0.14, 0.06), GEAR);
    add(max(egg(p, q, n - 0.36, 0.34, 0.29, 0.34), e), EYE);
    if (n > 0.4) { paint(max(hypot(p + s, q + 0.03) - 0.18, e), IRIS); paint(max(disc(p + s, q + 0.05, 0.075, 0.09), e), EXTRA); }
    melt(max(egg(p, q - 0.16, n - 0.42, 0.42, 0.24, 0.38), 0.08 - q - 0.14 * p), 0.03, LID);
    if (x > 0.5) for (const [a, b] of [[0.78, 0.4], [0.83, 0.27], [0.71, 0.5]]) paint(disc(x - a, v - b, 0.05, 0.07), MARK);
  }
  const t = limb(ax, v, n, 0.54, 0.7, 0.3, 0.8, 1.13, 0.62, 0.23, 0.01);
  add(t < 0.15 ? t + 0.016 * sin(hypot(ax - 0.54, v - 0.7, n - 0.3) * 58) : t, HORN);
  for (const [b, c, l, r] of [[0.42, 0.62, 0.46, 0.15], [0.74, 0.46, 0.4, 0.13], [0.94, 0.2, 0.26, 0.1]]) add(limb(x, v, n, 0, b, c, 0, b + l * 0.75, c + l * 0.7, r, 0.01), GEM);
};

// Squiggly Lava: lavender goo splashed over a blue dome; it runs round two big eyes with golden blots and drips down.
const LAVA = [0, 0.18, 0.137, -0.18, 0.46, 0.103, -0.18, 0.46, 0.103, -0.58, 0.56, 0.171, -0.58, 0.56, 0.148, -0.62, 0.84, 0.057, -0.62, 0.84, 0.057, -0.65, 1, 0.114, -0.6, 0.54, 0.137, -0.84, 0.2, 0.091, -0.84, 0.2, 0.091, -0.76, -0.16, 0.114, -0.76, -0.16, 0.103, -0.4, -0.23, 0.091, -0.4, -0.23, 0.103, -0.3, -0.48, 0.148, -0.38, -0.22, 0.08, -0.08, 0.02, 0.057, -0.08, 0.02, 0.057, 0, 0.18, 0.103,
  0, 0.18, 0.091, 0.16, 0.48, 0.103, 0.16, 0.48, 0.091, 0.04, 0.68, 0.114, 0.16, 0.48, 0.091, 0.5, 0.52, 0.114, 0.5, 0.52, 0.103, 0.5, 0.78, 0.057, 0.5, 0.78, 0.057, 0.5, 0.94, 0.114, 0.5, 0.52, 0.114, 0.84, 0.32, 0.114, 0.84, 0.32, 0.091, 0.87, 0, 0.08, 0.87, 0, 0.08, 0.74, -0.2, 0.091, 0.74, -0.2, 0.091, 0.72, -0.42, 0.114, 0.74, -0.2, 0.08, 0.38, -0.21, 0.068, 0.38, -0.21, 0.068, 0.08, 0.02, 0.057, 0.08, 0.02, 0.057, 0, 0.18, 0.103];
const squigglylava = (x, v, n, ax, h) => {
  if (v < -0.4 && dist() < 0.03) paint(max(abs(v + 0.72 - 0.35 * ax * ax + 0.02 * sin(x * 22)) - 0.07, 0.2 - n), TONGUE);
  if (v < -0.7 || h > 0.5) return;
  add(plate(0.2 - v, h, -0.1, 0.05), TRIM);
  for (const [a, b, r] of [[-0.12, 0.84, 0.08], [0.08, 0.92, 0.05], [-0.32, 0.74, 0.05]]) paint(max(disc(x - a, v - b, r * 1.4, r), h - 0.08, -n), EXTRA);
  const p = x - 0.45 * sign(x), q = v - 0.14, d = egg(p, q, n - 0.36, 0.41, 0.38, 0.36);
  add(d, EYE);
  if (d < 0.01 && n > 0.4) { paint(hypot(p + 0.08, q) - 0.14 - 0.03 * sin(atan2(q, p + 0.06) * 4 + 1), HORN); paint(disc(p - 0.07, q - 0.01, 0.09, 0.14), IRIS); paint(hypot(p - 0.03, q - 0.07) - 0.04, EYE); }
  const o = over(x, v, n, h);
  if (o > 0.32) add(o - 0.23, GEAR); else add(smax(web(x, v, LAVA, 0.09), abs(o - 0.1) - 0.12, 0.12), GEAR);
};

// Tsukuyomi: a mask of moon rock with craters and spikes, opal eyes with black stars in them, and a golden crescent.
const TSUKI_SPIKES = [-0.78, 0.42, 0.24, -1.02, 0.56, 0.32, -0.84, 0.08, 0.26, -1.08, 0.06, 0.36, 0.72, 0.62, 0.24, 0.96, 0.82, 0.34, 0.86, 0.18, 0.26, 1.1, 0.16, 0.38, 0.68, -0.14, 0.44, 0.86, -0.34, 0.56, 0.3, 0.82, 0.36, 0.38, 1.1, 0.5];
const tsukuyomi = (x, v, n, ax, h) => {
  if (v < -0.4 || h > 0.8) return;
  const p = ax - 0.45, q = v - 0.02, e = hypot(p, q), o = over(x, v, n, h);
  if (h < 0.5) {
    melt(plate(smin(0.14 - v - 0.1 * ax, e - 0.3, 0.1), o, -0.1, 0.09, 0.07), 0.02, GEAR);
    for (let i = 0; i < TSUKI_SPIKES.length; i += 6) { const s = TSUKI_SPIKES; melt(limb(x, v, n, s[i], s[i + 1], s[i + 2], s[i + 3], s[i + 4], s[i + 5], 0.16, 0.01), 0.1, GEAR); }
    for (const [a, b, r] of [[0.24, 0.62, 0.12], [0.58, 0.46, 0.13], [0.5, 0.78, 0.06]]) { const c = disc(x - a, v - b, r * 1.2, r); carve(max(c, 0.03 - h), 0.05); if (c < 0.01) paint(h - 0.07, MARK); }
    carve(max(e - 0.23, 0.0 - h), 0.05);
    add(ball(p, q, n - 0.42, 0.26), x < 0 ? GEM : EXTRA);
    if (n > 0.4) { const u = abs(p * 0.8 + q * 0.6), w = abs(q * 0.8 - p * 0.6); paint(max(min(u + w * 4, u * 4 + w) - 0.17, e - 0.22), NOSE); }
    melt(hypot(e - 0.25, o - 0.09) - 0.045, 0.03, GEAR);
  }
  const m = max(hypot(x + 0.04, v - 0.62) - 0.55, 0.45 - hypot(x - 0.17, v - 0.86));
  add(smax(m, abs(n - 0.88 + 0.25 * max(0, v - 0.5)) - 0.09, 0.05), HORN);
};

// The Four Suns: the dog looks out of the jaws of a feathered serpent: a sage snout with an orange nose and lip, white fangs,
// red stones, spirals at the temples and a ring of golden frets behind. Black curls hang under it.
const SUNS_CURLS = [[-0.6, 0.26, 0.07, -0.76, 0.14, 0.09, -0.7, 0.0, 0.08, -0.82, -0.14, 0.03], [0.6, 0.26, 0.07, 0.76, 0.14, 0.09, 0.7, 0.0, 0.08, 0.82, -0.14, 0.03], [-0.16, 0.36, 0.08, -0.05, 0.24, 0.08, -0.12, 0.12, 0.03], [0.16, 0.36, 0.08, 0.08, 0.25, 0.07, 0.16, 0.15, 0.03]].map((p) => lay(p, 0.03));
const thefoursuns = (x, v, n, ax, h) => {
  if (v < -0.05 && dist() < 0.03 && material() === FUR) { paint(0.34 - ax - 0.25 * (v + 0.6), VISOR); paint(max(ax - 0.07, abs(v + 0.68) - 0.13), HAIR); paint(line(ax, v, 0.42, -0.2, 0.74, -0.28, 0.09), TONGUE); paint(line(ax, v, 0.44, -0.35, 0.6, -0.4, 0.05), TOOTH); }
  if (v < -0.3) return;
  // The ring from cup to cup, gold and green by turns, a dark hook in each golden piece.
  const r = hypot(x, v - 0.1);
  if (v > 0.12 && n < 0.5 && r > 0.6) {
    add(smax(abs(r - 0.99) - 0.14, abs(n - 0.05) - 0.14, 0.04), PAD);
    if (n > -0.05 && dist() < 0.04) { const k = (atan2(v - 0.1, ax) * 0.98 + 0.17) / 0.56, i = k - (k | 0), g = abs(i - 0.36) * 0.56; paint(max(g - 0.19, 0.85 - r), HORN); paint(max(max(g - 0.12, abs(r - 0.99) - 0.075), 0.035 - max(g - 0.01, abs(r - 1.0))), NOSE); }
  }
  if (h > 0.8) return;
  for (const t of SUNS_CURLS) rope(x, v, n, t, 0, HAIR);
  const lip = v - 0.33 + 1.3 * max(0, ax - 0.34) ** 2, s = egg(x, v - 0.56, n - 0.55, 0.52, 0.27, 0.56), G = smin(h - 0.08, s, 0.06);
  add(smax(G, max(-lip, -h - 0.1), 0.05), s < h - 0.06 ? EXTRA : GEAR);
  add(smax(G - 0.06, max(abs(lip - 0.01) - 0.06, -h - 0.1), 0.05), TRIM);
  add(box(x, v - 0.54, n - 1.05, 0.17, 0.18, 0.1, 0.06), TRIM); carve(egg(ax - 0.085, v - 0.59, n - 1.15, 0.05, 0.065, 0.05), 0.02, NOSE); carve(max(ax - 0.012, v - 0.52, 1.1 - n), 0.03);
  for (const [b, c, d, l] of [[0.2, 0.32, 0.92, 0.27], [0.58, 0.27, 0.66, 0.36]]) add(limb(ax, v, n, b, c, d, b + 0.03, c - l, d + 0.02, 0.105, 0.012), TOOTH);
  add(smax(max(abs(ax - 0.32) + abs(v - 0.86) - 0.17, -n), abs(h - 0.08) - 0.12, 0.03), GEM);
  const c = hypot(ax - 0.66, v - 0.5); if (c < 0.4) { melt(plate(c - 0.19, h, 0, 0.2, 0.04), 0.03, GEAR); add(coil(ax - 0.66, v - 0.5, h - 0.2, 0.18, 2, 0.03), MARK); }
};

// Sacred Dragon: a fat trunk in scaly folds that curl outwards climbs from the nose over the crown, golden beads along its
// ridge; golden eyes in thick dark red rims that end in a curl, cream flames beside them, gray-green clouds and a purple plume.
const SACRED_FLAMES = [[0.6, 0.36, 0.05, 0.78, 0.4, 0.1, 0.94, 0.5, 0.09, 1.0, 0.66, 0.05, 1.12, 0.8, 0.01], [0.56, -0.24, 0.04, 0.76, -0.23, 0.08, 0.96, -0.16, 0.08, 1.08, 0.0, 0.05, 1.18, 0.12, 0.01], [0.34, 0.4, 0.04, 0.48, 0.43, 0.065, 0.62, 0.5, 0.045, 0.68, 0.64, 0.01], [0.74, 0.3, 0.05, 0.94, 0.33, 0.07, 1.06, 0.4, 0.05, 1.18, 0.54, 0.01]].map((p) => lay(p, 0.09));
const SACRED_FIN = [0, 0.6, 0.16, 1.1, 0.3, 1.25, 0.46, 1.21, 0.62, 1.08, 0.74, 0.88, 0.82, 0.64], SACRED_LIP = [0, -0.38, 0.17, -0.42, 0.33, -0.6, 0.42, -0.64];
const SACRED_CLOUDS = [[0.53, 0.6, 0.17], [0.74, 0.56, 0.1]], SACRED_FOLDS = [[0.34, 0.68, 0.46, 0.3], [0.72, 0.5, 0.4, 0.21], [0.99, 0.28, 0.29, 0.16]];
const SACRED_TAIL = lay([0.7, -0.08, 0.06, 0.82, -0.08, 0.055, 0.94, -0.05, 0.05], 0.1);
const SACRED_RIDGE = supple([0, 0.02, 0.78, 0.085, 0, 0.18, 0.93, 0.085, 0, 0.42, 0.97, 0.085, 0, 0.68, 0.82, 0.08, 0, 0.92, 0.6, 0.075, 0, 1.08, 0.48, 0.065, 0, 1.17, 0.45, 0.05], 3);
const sacreddragon = (x, v, n, ax, h) => {
  if (v < -0.2 && n > 0.2 && dist() < 0.04) {
    if (material() === FUR) { paint(0.5 - ax - 0.08 * sin(v * 24), TONGUE); paint(disc(ax - 0.5, v + 0.42 + 0.5 * (ax - 0.5), 0.1, 0.08), TOOTH); }
    for (let i = 0; i < 6; i += 2) paint(line(ax, v, SACRED_LIP[i], SACRED_LIP[i + 1], SACRED_LIP[i + 2], SACRED_LIP[i + 3], 0.035), NOSE);
  }
  if (ax > 0.8 && dist() < 0.03 && material() === PAD) paint(0.35 - sin((v + 0.7 * n) * 21), GEAR);
  if (v < -0.4 || h > 0.9) return;
  add(plate(0.2 - v, h, -0.1, 0.05), HAIR);
  // Clouds: spirals with dark ground between their turns.
  if (h < 0.3) for (const [a, b, R] of SACRED_CLOUDS) { const c = sqrt((ax - a) ** 2 + (v - b) ** 2); if (c < R + 0.1) { paint(max(c - R, h - 0.07), MARK); add(coil(ax - a, v - b, h - 0.06, R, 1.7, 0.035), HAIR); } }
  // The plume, its ribs running down from the tip.
  if (x > -0.2 && v > 0.4) { const f = poly(x, v, SACRED_FIN); add(smax(f, abs(n - 0.48 + 0.55 * (v - 0.6)) - 0.1 - 0.009 * sin(atan2(x - 0.2, 1.42 - v) * 42), 0.06), EXTRA); if (dist() < 0.02 && material() === EXTRA) paint(-0.04 - f, TRIM); }
  if (ax > 0.2) for (const t of SACRED_FLAMES) rope(ax, v, n, t, 0, TOOTH);
  if (h > 0.6 || ax > 0.75) add(max(h - 0.33, ax - 0.55), GEAR); else {
    for (const [b, c, w, t] of SACRED_FOLDS) {
      if (abs(v - b) > t + 0.35) continue;
      const p = ax - w * 0.48, q = v - b - 0.3 * p, a = ax - w * 0.84, e = v - b - t * 0.42, k = sqrt(a * a + e * e);
      add(egg(p, q, n - c, w * 0.54, t, 0.24) + 0.004 * sin(p * 60) * sin(q * 60), GEAR);
      add(hypot(k - w * 0.2, n - c - 0.12) - 0.055, GEAR); add(smax(k - w * 0.2, abs(n - c - 0.08) - 0.04, 0.02), NOSE);
    }
    if (ax < 0.3) { add(cord(x, v, n, SACRED_RIDGE), NOSE); for (let i = 0; i < SACRED_RIDGE.length; i += 4) { const b = v - SACRED_RIDGE[i + 1]; if (abs(b) < 0.12) add(egg(x, b, n - SACRED_RIDGE[i + 2] - 0.06, 0.075, 0.034, 0.06), HORN); } }
  }
  const p = ax - 0.48, q = v - 0.02 + 0.1 * p, e = disc(p, q, 0.29, 0.22), o = over(x, v, n, h);
  if (o > 0.5) return;
  add(max(egg(p, q, n - 0.42, 0.3, 0.27, 0.27), e), EYE); if (n > 0.4 && e < 0) { paint(-0.045 - e, NOSE); paint(disc(p + 0.03, q + 0.01, 0.125, 0.165), NOSE); paint(disc(p + 0.03, q + 0.01, 0.09, 0.13), IRIS); }
  add(hypot(e - 0.01, o - 0.08) - 0.07 - 0.03 * smooth(-0.1, 0.2, q), TRIM);
  if (ax > 0.5) { rope(ax, v, n, SACRED_TAIL, 0.03, TRIM); add(coil(ax - 0.94, v - 0.1, n - 0.42, 0.15, 1.3, 0.05), TRIM); }
  if (e < 0.25 && q > 0.1) { const a = atan2(q, p), k = a - 0.24 * Math.round(a / 0.24), R = hypot(p, q); add(hypot(k * R, e - 0.12, o - 0.08) - 0.045, MARK); }
};

// Cursed Oni: a red demon's mask with bull's horns, pointed ears, a third eye in the forehead, black strands of hair that fall
// from it over the right side, heavy brows with dark hollows, blue eyes over golden crescents and a mouth full of long teeth.
const CURSED_HAIR = [[0.1, 0.93, 0.08, 0.24, 0.74, 0.08, 0.34, 0.56, 0.07, 0.28, 0.42, 0.05, 0.1, 0.36, 0.015], [0.2, 0.92, 0.09, 0.42, 0.74, 0.08, 0.58, 0.54, 0.07, 0.68, 0.34, 0.02], [0.3, 0.84, 0.07, 0.46, 0.6, 0.07, 0.5, 0.42, 0.07, 0.68, 0.24, 0.07, 0.74, 0.04, 0.05, 0.66, -0.12, 0.015], [0.44, 0.84, 0.09, 0.72, 0.58, 0.09, 0.84, 0.3, 0.06, 0.84, 0.04, 0.02],
  [0.0, 0.94, 0.08, -0.26, 0.84, 0.08, -0.42, 0.72, 0.06, -0.5, 0.54, 0.015], [-0.3, 0.9, 0.09, -0.66, 0.62, 0.1, -0.82, 0.32, 0.07, -0.82, 0.02, 0.02]].map((p) => lay(p, 0.06));
const CURSED_HORN = supple([0.56, 0.7, 0.24, 0.2, 0.78, 0.84, 0.34, 0.16, 0.86, 1.02, 0.42, 0.1, 0.78, 1.2, 0.5, 0.01]);
const CURSED_LID = lay([0.13, 0.02, 0.03, 0.3, -0.13, 0.08, 0.52, -0.13, 0.085, 0.74, 0.04, 0.02], 0.06), CURSED_EAR = [0.74, -0.04, 0.72, 0.3, 1.14, 0.74, 1.04, 0.3, 0.88, -0.06], CURSED_MOUTH = [0, -0.4, 0.1, -0.42, 0.18, -0.54, 0.23, -0.7, 0.2, -0.84, 0.1, -0.91, 0, -0.92];
// Teeth from the gum to the tip: [x, v, x, v, thickness], no two alike.
const CURSED_TEETH = [[-0.12, -0.48, -0.09, -0.62, 0.045], [-0.02, -0.43, -0.015, -0.61, 0.05], [0.09, -0.47, 0.065, -0.64, 0.05], [0.19, -0.6, 0.12, -0.7, 0.042], [-0.19, -0.66, -0.12, -0.72, 0.036], [-0.15, -0.86, -0.1, -0.75, 0.052], [-0.03, -0.9, -0.03, -0.78, 0.045], [0.08, -0.88, 0.055, -0.74, 0.05], [0.18, -0.81, 0.14, -0.75, 0.045]];
const cursedoni = (x, v, n, ax, h) => {
  if (v < -0.1 && dist() < 0.03 && material() === FUR) { paint(disc(ax, v + 0.36, 0.52, 0.32), MUZZLE); paint(disc(x, v + 0.8, 0.36, 0.2), MUZZLE); paint(disc(ax - 0.48, v + 0.62 - 0.3 * (ax - 0.48), 0.14, 0.09), TONGUE); }
  if (v < -0.35) {
    if (n < 0.2) return;
    const m = poly(ax, v, CURSED_MOUTH);
    melt(smax(m - 0.045, abs(n - 0.6) - 0.12, 0.08), 0.03, MUZZLE); carve(max(m, 0.6 - n), 0.02, IRIS);
    if (m < 0.1) for (const [a, b, c, d, r] of CURSED_TEETH) add(limb(x, v, n, a, b, 0.65, c, d, 0.68, r, r * 0.35), TOOTH);
    return;
  }
  if (h > 0.8) return;
  melt(plate(0.16 - v, h, -0.1, 0.03), 0.04, GEAR);
  if (v > 0.2 && ax < 0.6) { add(egg(x, v - 0.62, n - 0.45, 0.31, 0.2, 0.18), NOSE); add(ball(x - 0.03, v - 0.62, n - 0.5, 0.18), EYE); }
  if (n > 0.6 && dist() < 0.02 && ax < 0.3) { const e = hypot(x - 0.03, v - 0.62); paint(e - 0.1, EXTRA); paint(e - 0.055, NOSE); paint(hypot(x - 0.08, v - 0.58) - 0.03, TOOTH); }
  if (h < 0.15) { for (let i = 0; i < 3; i++) carve(max(abs(hypot(x / 1.5, v - 0.7) - 0.3 - 0.065 * i) - 0.014, v - 0.56, -h - 0.02), 0.045); carve(max(line(ax, v, 0.03, 0.12, 0.05, 0.36, 0.014), -h - 0.03), 0.05); }
  // Brows: fat rolls, a dark hollow at the inner end of each.
  add(egg(ax - 0.42, v - 0.28 - 0.16 * (ax - 0.42), h - 0.06, 0.36, 0.165, 0.2), GEAR); carve(max(disc(ax - 0.21, v - 0.27, 0.1, 0.12), -disc(ax - 0.32, v - 0.31, 0.1, 0.12), 0.08 - h), 0.03, NOSE);
  add(egg(ax - 0.43, v - 0.03, n - 0.46, 0.31, 0.2, 0.2), NOSE); add(egg(ax - 0.42, v - 0.03, n - 0.5, 0.18, 0.13, 0.2), EYE);
  rope(ax, v, n, CURSED_LID, 0, HORN);
  if (ax > 0.5) { const e = poly(ax, v, CURSED_EAR); add(smax(e, abs(n - 0.3) - 0.08, 0.06), GEAR); carve(max(e + 0.07, 0.34 - n), 0.04); }
  if (x > 0.8) add(hypot(hypot(v - 0.24, n - 0.32) - 0.09, x - 1.03) - 0.03, EXTRA);
  if (h > 0.5) add(h - 0.25, HAIR); else for (const t of CURSED_HAIR) rope(x, v, n, t, 0, HAIR);
  rope(ax, v, n, CURSED_HORN, 0, HORN);
};

// Golden Guards: a kabuto with a broad golden crest, a swirl in the middle of it, studded flaps beside the brow; the dog sleeps.
const GUARD_CREST = [0, 0.42, 0.3, 0.44, 0.52, 0.6, 0.64, 0.84, 0.84, 0.98, 0.86, 1.13, 0.34, 1.14, 0.35, 1.0, 0.3, 0.84, 0.18, 0.72, 0, 0.7], GUARD_FLAP = [0.42, 0.26, 0.5, 0.42, 1.1, 0.48, 1.1, 0.24, 0.86, -0.04, 0.6, -0.02];
const GUARD_STUDS = [0.58, 0.29, 0.77, 0.32, 0.97, 0.35, 0.68, 0.13, 0.87, 0.16], GUARD_EAR = [0.99, 1.14, 0.3, 0.84, 0.3, 0.3, 0.99, 0.3];
const goldenguards = (x, v, n, ax, h) => {
  if (v > 0.25 && n > -0.05 && n < 0.3 && dist() < 0.03) { const e = poly(ax, v, GUARD_EAR); paint(max(e, -0.08 - e), TRIM); }
  if (v < -0.35) { if (n > 0.1 && material() === SUIT) for (const s of [0, 1, 2]) paint(max(abs(hypot(ax - 0.95, v + 0.3) - 0.36 - 0.13 * s) - 0.025, 0.5 - ax), TRIM); if (v < -0.45) return; }
  if (h > 0.9) return;
  add(plate(0.34 - v, h, -0.1, 0.09), GEAR);
  if (h < 0.3 && v > 0.4) for (let i = 0; i < 3; i++) add(hypot(ax - 0.22 - 0.24 * i, h - 0.09) - 0.02, TRIM);
  add(strap(x, v, h, 0.28, 0.42, 0.26), TRIM);
  const f = smax(poly(ax, v, GUARD_FLAP), abs(n - 0.6) - 0.06, 0.06);
  add(f, GEAR); if (f < 0.15) for (let i = 0; i < GUARD_STUDS.length; i += 2) add(ball(ax - GUARD_STUDS[i], v - GUARD_STUDS[i + 1], n - 0.65, 0.085), TRIM);
  add(smax(poly(ax, v, GUARD_CREST), abs(n - 0.86 + 0.35 * max(0, v - 0.6)) - 0.08, 0.06), HORN);
  add(smax(hypot(x, v - 0.72) - 0.18, abs(n - 0.92) - 0.08, 0.05), HORN); add(coil(x, v - 0.72, n - 1.0, 0.15, 1.6, 0.03), HORN);
  add(egg(ax - 0.37, v - 0.06, n - 0.52, 0.22, 0.14, 0.18), LID); if (n > 0.4 && dist() < 0.03) { const c = line(ax, v, 0.17, -0.05, 0.56, 0.01, 0.022); carve(max(c, -dist() - 0.05), 0.03); paint(c, IRIS); }
  add(hypot(hypot(ax - 0.62, v + 0.2) - 0.07, over(x, v, n, h) - 0.02) - 0.03, TRIM);
};

// BSoD: a beige monitor in front of the eyes: a blue screen with ERROR on it and a white mouse pointer in the corner.
const BSOD_E = [0, 0, 0, 1, 0, 0, 1, 0, 0, 0.5, 0.8, 0.5, 0, 1, 1, 1], BSOD_R = [0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 0.5, 1, 0.5, 0, 0.5, 0.4, 0.5, 1, 0], BSOD_O = [0, 0, 0, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 0, 0];
const BSOD_ARROW = [0.3, 0.44, 0.34, 0.02, 0.43, 0.11, 0.52, -0.06, 0.6, -0.02, 0.52, 0.15, 0.64, 0.16], BSOD_SPARKS = [0.16, 0.44, 0.22, 0.38, 0.22, 0.38, 0.16, 0.32, 0.16, 0.32, 0.21, 0.26, 0.4, 0.56, 0.45, 0.5, 0.45, 0.5, 0.52, 0.53, 0.52, 0.53, 0.56, 0.47];
const word = (p, q) => { let d = 9; [BSOD_E, BSOD_R, BSOD_R, BSOD_O, BSOD_R].forEach((g, i) => { const a = (p - i * 0.2) / 0.12; if (a > -1 && a < 2) for (let k = 0; k < g.length; k += 4) d = min(d, line(a * 0.12, q, g[k] * 0.12, g[k + 1] * 0.2, g[k + 2] * 0.12, g[k + 3] * 0.2, 0.018)); }); return d; };
const bsod = (x, v, n, ax) => {
  if (v < -0.4 || n < -0.4) return;
  const q = v - 0.42, d = box(x, q, n - 0.5, 0.84, 0.52, 0.4, 0.06);
  add(d, GEAR);
  if (d < 0.2) {
    const s = rect(x, q, 0.7, 0.39, 0.03);
    carve(max(s, 0.74 - n), 0.02, GEM);
    if (n < 0.8 && s < 0.01) { paint(min(poly(x, q, [-0.7, -0.39, -0.7, 0.39, 0.6, 0.39, -0.46, 0.3]), 9), EYE); paint(word(x + 0.58, q + 0.02), MARK); }
    for (let i = 0; i < 24; i += 4) add(limb(x, v, n, BSOD_SPARKS[i], BSOD_SPARKS[i + 1], 0.8, BSOD_SPARKS[i + 2], BSOD_SPARKS[i + 3], 0.8, 0.025), TOOTH);
    add(smax(poly(x, v, BSOD_ARROW), abs(n - 0.88) - 0.07, 0.02), TOOTH);
  }
  add(hypot(hypot(ax - 0.7, v + 0.14) - 0.1, n - 0.7) - 0.055, GEAR);
  if (v < -0.2 && x > 0.2 && n > 0.2 && dist() < 0.03) for (const [a, b, r] of [[0.42, -0.3, 0.05], [0.5, -0.42, 0.06], [0.62, -0.32, 0.05], [0.4, -0.5, 0.035], [0.64, -0.46, 0.04]]) paint(hypot(x - a, v - b) - r, TRIM);
};

// D.Knight: a steel mask with a pointed crown, a blue stone in its middle, purple eyes in sharp frames, purple hair behind
// and a thin gray beard.
const KNIGHT_CROWN = [0, 0.28, 0.34, 0.56, 0.38, 0.8, 0.26, 0.92, 0, 0.98], KNIGHT_BROW = [0.06, 0.12, 0.16, 0.36, 0.44, 0.42, 0.72, 0.34, 1.0, 0.38, 0.82, 0.12, 0.62, 0.13, 0.3, 0.08], KNIGHT_CHEEK = [0.1, 0.1, 0.18, 0.04, 0.28, -0.1, 0.62, -0.11, 0.74, 0.08, 1.02, 0.1, 0.86, -0.1, 0.94, -0.3, 0.56, -0.24, 0.2, -0.27];
const dknight = (x, v, n, ax, h) => {
  if (v < -0.25) { if (n > 0.3 && ax < 0.4) { add(limb(x, v, n, 0, -0.42, 0.72, 0, -0.82, 0.72, 0.07, 0.01), PAW); add(limb(ax, v, n, 0.2, -0.42, 0.68, 0.26, -0.66, 0.68, 0.1, 0.02), MUZZLE); } if (v < -0.45) return; }
  if (h > 0.8) return;
  add(plate(0.3 - v, h, -0.1, 0.04), HAIR);
  if (v > 0.3) for (const [a, b, c, d, e, f] of [[0.34, 0.76, 0.3, 0.46, 1.12, 0.22], [0.46, 0.6, 0.4, 0.62, 0.96, 0.4]]) add(limb(ax, v, n, a, b, c, d, e, f, 0.16, 0.01), HAIR);
  const o = over(x, v, n, h), b = poly(ax, v, KNIGHT_BROW), c = poly(ax, v, KNIGHT_CHEEK), g = poly(ax, v, KNIGHT_CROWN), s = poly(ax, v, [0, 0.42, 0.21, 0.7, 0, 0.94]);
  add(egg(ax - 0.44, v - 0.03, n - 0.44, 0.32, 0.22, 0.24), EYE);
  add(plate(b, o, -0.1, 0.13 + 0.5 * clamp(-b, 0, 0.16), 0.02), GEAR);
  add(plate(c, o, -0.1, 0.1 + 0.5 * clamp(-c, 0, 0.12), 0.02), GEAR);
  add(plate(max(g, -n), h, -0.1, 0.14 + 0.6 * clamp(-g, 0, 0.14), 0.02), GEAR); add(plate(max(s, -n), h, 0, 0.23 + 0.5 * clamp(-s, 0, 0.12), 0.01), GEM);
  add(limb(ax, v, n, 0.17, 0.86, 0.42, 0.15, 1.2, 0.5, 0.15, 0.01), GEAR); add(limb(ax, v, n, 0.62, 0.4, 0.42, 0.74, 1.06, 0.45, 0.14, 0.01), GEAR); add(limb(ax, v, n, 0.8, 0.26, 0.34, 1.02, 0.66, 0.36, 0.12, 0.01), GEAR);
};

// Tiger General: a silver helmet with a dark tiger's face on the brow, feathers swept back from the cheeks, golden curls
// under the eyes and a topknot of teal hair. He glares.
const TIGER_PLATE = [0, 0.1, 0.14, 0.26, 0.3, 0.3, 0.56, 0.32, 0.56, 0.5, 0.46, 0.78, 0.26, 0.72, 0.16, 0.84, 0, 0.78], TIGER_FEATHERS = [[0.72, 0.9], [0.9, 0.76], [1.0, 0.56], [1.04, 0.34], [1.0, 0.12], [0.9, -0.08]];
const tigergeneral = (x, v, n, ax, h) => {
  if (v < -0.3 && dist() < 0.04 && material() === FUR) paint(v + 0.52 - 0.4 * ax * ax, VISOR);
  if (v < -0.6 || h > 0.8) return;
  add(plate(0.36 - v, h, -0.1, 0.06), TRIM);
  const w = poly(ax, v, TIGER_PLATE);
  add(plate(w, h, -0.1, 0.13), GEAR);
  if (w < 0.1 && h < 0.3) { for (const [a, b, R] of [[0.3, 0.64, 0.1], [0.42, 0.42, 0.08], [0.09, 0.68, 0.07]]) add(coil(ax - a, v - b, h - 0.14, R, 1.3, 0.025), MARK); add(plate(hypot(ax - 0.16, v - 0.46) - 0.09, h, 0, 0.17), EXTRA); paint(max(hypot(ax - 0.16, v - 0.46) - 0.035, 0.1 - h), NOSE); }
  if (ax > 0.4) TIGER_FEATHERS.forEach(([c, d], i) => add(limb(ax, v, n, 0.62, -0.16 + 0.05 * (6 - i), 0.54 - 0.02 * i, c, d, 0.3 + 0.03 * i, 0.13, 0.035), HORN));
  add(coil(ax - 0.58, v + 0.2, over(x, v, n, h) - 0.1, 0.18, 1.3, 0.05), EXTRA);
  add(egg(x, v - 0.92, n - 0.34, 0.26, 0.2, 0.2), HAIR); add(coil(x, v - 0.94, n - 0.5, 0.2, 1.3, 0.06), HAIR); add(limb(x, v, n, 0.14, 1.0, 0.4, 0.24, 1.2, 0.4, 0.09, 0.01), HAIR); add(limb(x, v, n, -0.1, 0.9, 0.44, -0.34, 0.96, 0.4, 0.1, 0.01), HAIR);
};

const PLAIN = { eyes: false, wrinkles: false, smile: false };
export const COSTUMES = {
  mutantmoo: costume('Mutant Moo', dog(mutantmoo, PLAIN)),
  omniscient: costume('Omniscient', dog(omniscient, PLAIN)),
  '420ni': costume('42.0ni', dog(oni420, PLAIN)),
  squigglylava: costume('Squiggly Lava', dog(squigglylava, PLAIN)),
  tsukuyomi: costume('Tsukuyomi', dog(tsukuyomi, PLAIN)),
  thefoursuns: costume('The Four Suns', dog(thefoursuns, { wrinkles: false, smile: false, eyes: { r: 0.18, up: 0.02, at: 0.38, open: 0.35, slant: 0.1, pupil: 0.09 } })),
  sacreddragon: costume('Sacred Dragon', dog(sacreddragon, PLAIN)),
  cursedoni: costume('Cursed Oni', dog(cursedoni, PLAIN)),
  goldenguardsauction: costume('Golden Guards (auction)', dog(goldenguards, PLAIN)),
  bsod: costume('BSoD', dog(bsod, PLAIN)),
  dknight: costume('D.Knight', dog(dknight, PLAIN)),
  tigergeneral: costume('Tiger General', dog(tigergeneral, { wrinkles: false, smile: false, eyes: { r: 0.2, open: 0.25, slant: 0.5, pupil: 0.085, lid: 0.06 } })),
};
