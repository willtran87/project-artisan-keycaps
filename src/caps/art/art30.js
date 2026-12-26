// Painted artwork for the sculpts in models58.js and models59.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, poly } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs, min, max, hypot, sin, cos, floor, round } = Math;

// Faces tilt back towards the camera. V runs up them and N out of them, as in models2.js.
const C = cos(0.7), S = sin(0.7);

const V = (y, z) => y * C + (z - 0.6) * S, N = (y, z) => (z - 0.6) * C - y * S;

/** A stroke through a list of points: x, y, x, y, … */
const stroke = (u, w, p, r) => { let d = 9; for (let i = 2; i < p.length; i += 2) d = min(d, line(u, w, p[i - 2], p[i - 1], p[i], p[i + 1], r)); return d; };

/** Artwork drawn on the sloping face: draw(x, v, |x|, material) names the paint. */
const face = (paints, draw, from = 0) => ({ paints, mark(x, y, z, m) { return N(y, z) > from ? draw(x, V(y, z), abs(x), m, x, y, z) : undefined; } });

/** Where a point lies on whichever side of the cap it belongs to: [along, up]. */
const flat = (x, y, z) => (z > 0.95 ? [x, y] : abs(x) > abs(y) ? [y + 5 * (x > 0 ? 1 : -1), z] : [x, z - 9]);

const LETTER = {
  A: [0, -1, 0.5, 1, 1, -1], B: [0, -1, 0, 1, 0.8, 0.8, 0.8, 0.2, 0, 0, 1, -0.3, 0.9, -0.9, 0, -1], C: [1, 1, 0, 0.8, 0, -0.8, 1, -1], D: [0, -1, 0, 1, 1, 0.5, 1, -0.5, 0, -1], E: [1, 1, 0, 1, 0, 0, 0.8, 0, 0, 0, 0, -1, 1, -1],
  F: [1, 1, 0, 1, 0, -1, 0, 0.1, 0.8, 0.1], G: [1, 1, 0, 0.8, 0, -0.8, 1, -1, 1, 0, 0.5, 0], H: [0, 1, 0, -1, 0, 0, 1, 0, 1, 1, 1, -1], I: [0.5, 1, 0.5, -1], J: [1, 1, 1, -0.8, 0.5, -1, 0, -0.7], K: [0, 1, 0, -1, 0, 0, 1, 1, 0, 0, 1, -1],
  L: [0, 1, 0, -1, 1, -1], M: [0, -1, 0, 1, 0.5, 0, 1, 1, 1, -1], N: [0, -1, 0, 1, 1, -1, 1, 1], O: [0, 1, 1, 1, 1, -1, 0, -1, 0, 1], P: [0, -1, 0, 1, 1, 1, 1, 0, 0, 0], Q: [0.6, -0.4, 1, -1, 0, -1, 0, 1, 1, 1, 1, -1], R: [0, -1, 0, 1, 1, 1, 1, 0.1, 0, 0.1, 1, -1],
  S: [1, 1, 0, 1, 0, 0, 1, 0, 1, -1, 0, -1], T: [0, 1, 1, 1, 0.5, 1, 0.5, -1], U: [0, 1, 0, -1, 1, -1, 1, 1], V: [0, 1, 0.5, -1, 1, 1], W: [0, 1, 0.2, -1, 0.5, 0.2, 0.8, -1, 1, 1], X: [0, 1, 1, -1, 0.5, 0, 0, -1, 1, 1], Y: [0, 1, 0.5, 0, 1, 1, 0.5, 0, 0.5, -1], Z: [0, 1, 1, 1, 0, -1, 1, -1],
};

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// Two landscapes seen from above, going on over the edges. A river is a stroke across the top, then a second one down the right side.
const shangriRagged = (x, y, z) => 0.13 * (noise(x * 8, y * 8, z * 8, 4) - 0.5);
const shangriMoss = (x, y, z, spots) => { let d = 9; for (let i = 0; i < spots.length; i += 4) d = min(d, hypot(x - spots[i], y - spots[i + 1], (z - spots[i + 2]) * 0.9) - spots[i + 3]); return d + 1.6 * shangriRagged(x, y, z); };
const shangriTuft = (x, y, z) => (noise(x * 17, y * 17, z * 17, 6) > 0.52 ? 'moss' : 'leaf');

const SHANGRILAKE = [-0.38, -0.3, 1.25, 0.17, -0.02, -0.6, 1.22, 0.18, -0.32, 0.4, 1.25, 0.2, 0.22, 0.2, 1.25, 0.14, 0.58, 0.56, 1.15, 0.16, -0.68, -0.7, 0.92, 0.17, 0.62, -0.66, 1.02, 0.15, 0.7, 0.14, 1.0, 0.15];
const shangrilake = {
  paints: { deep: '#1450c0', water: '#3aa4dc', foam: '#a8d8ec', moss: '#b4bc34', leaf: '#6c8424' },
  mark(x, y, z) {
    const r = shangriRagged(x, y, z), d = z > 1.19 ? stroke(x, y, [-0.66, 0.36, -0.42, 0.14, -0.2, 0, 0.1, -0.18, 0.62, -0.34], 0.05) + r : x > 0.5 && x > abs(y) ? line(y, z, -0.33, 1.2, -0.14, 0.2, 0.05) + r : 9;
    if (d < -0.005) return 'deep';
    if (shangriMoss(x, y, z, SHANGRILAKE) < 0) return shangriTuft(x, y, z);
    if (d < 0.06) return 'water';
    if (d < 0.085) return 'foam';
  },
};

const SHANGRISTREAM = [-0.44, -0.52, 1.23, 0.2, -0.12, -0.54, 1.22, 0.2, 0.12, -0.6, 1.18, 0.14, -0.4, -0.1, 1.25, 0.17, -0.3, 0.38, 1.25, 0.24, 0.02, 0.5, 1.25, 0.17, 0.68, -0.5, 0.98, 0.17, 0.6, 0.62, 1.15, 0.13];
const shangristream = {
  paints: { ridge: '#7a2c20', lit: '#d8742c', water: '#5a9cc0', foam: '#b8dcec', moss: '#8cac3c', leaf: '#4c7428' },
  mark(x, y, z, m) {
    const r = shangriRagged(x, y, z);
    if (z > 1.19) {
      const d = min(stroke(x, y, [-0.64, 0.24, -0.16, -0.16], 0.055), stroke(x, y, [-0.6, -0.3, -0.16, -0.16, 0.26, 0.14, 0.62, 0.36], 0.05)) + 0.7 * r;
      if (d < 0) return 'water';
      if (hypot(x - 0.62, y - 0.24) + r < 0.2) return 'foam';
      if (shangriMoss(x, y, z, SHANGRISTREAM) < 0) return shangriTuft(x, y, z);
      return hypot(x - 0.42, y + 0.28) + 2 * r < 0.25 && m !== 'crack' ? 'lit' : 'ridge';
    }
    if (x > 0.5 && hypot(y - 0.24, z - 1.12) + r < 0.2) return 'foam';
    if (shangriMoss(x, y, z, SHANGRISTREAM) < 0) return shangriTuft(x, y, z);
    // Dark red runs down from the top edge, and all the way down the near corner.
    const u = abs(x) > abs(y) ? y + 4 : x, hang = 0.94 + 0.6 * (noise(u * 8, 1, 2, 3) - 0.4);
    if (z > hang || (x > 0 && y < 0 && abs(x + y) < 0.13 + r)) return 'ridge';
  },
};

const starrynightdust = (() => {
  const dust = speck(['star', 'haze', 'star', 'dim'], 9, 0.13, 3);
  return { paints: { star: '#f4f6ff', haze: '#5a7ad0', dim: '#8ea6e4' }, mark: (x, y, z) => (noise(x * 2, y * 2, z * 2, 7) + 0.25 - 0.3 * hypot(x - 0.4, y + 0.4) > 0.42 ? dust(x, y, z) : undefined) };
})();

// How far up the puppy's face a point lies, measured from between its eyes.
const puptopiaUp = (y, z) => (z - 1.22) * 0.82 + (y + 0.02) * 0.57;
const puptopiafawn = { paints: { fawn: '#f8bc7c', deep: '#f09a50' }, mark(x, y, z, m) { if (m !== 'body') return; const w = puptopiaUp(y, z), ax = abs(x), n = 0.06 * noise(x * 9, y * 9, z * 9, 3); if (z > 1.75 && ax > 0.36 && z > 1.95 - 0.2 * ax) return 'deep'; if (w > 0.32 - 0.5 * max(0, 0.22 - ax) + n || (ax > 0.66 + n && w > -0.1)) return 'fawn'; } };
const puptopiafox = { paints: { fox: '#d4782c' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'inner') return; const w = puptopiaUp(y, z), ax = abs(x); if (z < 0.95) return; if (m === 'body' && w > 0.02 - 0.12 * puptopiaEase(ax) + 0.34 * max(0, 1 - ax / 0.2)) return 'fox'; } };
const puptopiaEase = (t) => { const k = min(1, max(0, (t - 0.2) / 0.5)); return k * k * (3 - 2 * k); };
const puptopiapatch = { paints: { patch: '#dc8238' }, mark(x, y, z, m) { if (m !== 'body') return; const w = puptopiaUp(y, z); if ((x < -0.3 && z > 1.68 - 0.3 * (x + 0.55)) || disc(x - 0.4, w - 0.12, 0.23, 0.3) < 0 || (z < 1 && y < 0 && disc(x - 0.02, z - 0.72, 0.22, 0.12) < 0)) return 'patch'; } };

const darumacloud = { paints: { teal: '#48b8a8', green: '#8cc050', gold: '#e8c048', orange: '#e89040', violet: '#b070c4', cream: '#efe0c8', rose: '#d44a98' }, mark(x, y, z, m) {
  const v = V(y, z), h = noise(x * 2.4, y * 2.4, z * 2.4, 5), g = noise(x * 6, y * 6, z * 6, 8);
  if (m === 'rim') return v > 0.35 ? (x > 0.1 ? 'gold' : 'violet') : g > 0.62 ? 'rose' : undefined;
  if (m === 'face' || m === 'brow' || m === 'nose') return x < 0 && g > 0.68 ? 'rose' : undefined;
  if (m === 'lip') return x > 0.3 && g > 0.4 ? 'cream' : undefined;
  if (m !== 'body') return;
  if (v > 0.55 || (z > 0.95 && y > -0.1)) { const t = x + 0.7 * (h - 0.5); return t < -0.35 ? 'violet' : t < -0.02 ? (g > 0.45 ? 'teal' : 'green') : t < 0.3 ? (g > 0.5 ? 'green' : 'gold') : g > 0.4 ? 'gold' : 'orange'; }
  if (x > 0.55 && y > -0.75) return h > 0.5 ? 'orange' : z > 0.6 ? 'gold' : 'violet';
  if (h > 0.62) return 'violet';
} };

// Xiaoqinglin: rosy cheeks on the plain one, brush-painted patterns on the porcelain one.
const xiaoqinglinblush = face({ rose: '#e88c94', red: '#d83028' }, (x, v, ax, m) => {
  if (m === 'body' && (disc(x + 0.36, v + 0.3, 0.13, 0.1) < 0 || disc(x - 0.8, v + 0.12, 0.1, 0.1) < 0)) return 'rose';
  if (m === 'muzzle' && (disc(x + 0.36, v + 0.34, 0.14, 0.14) < 0 || disc(x - 0.8, v + 0.2, 0.12, 0.14) < 0)) return 'rose';
  if (m === 'horn' && v < 0) return 'red';
  return undefined;
});
const xiaoqinglinporcelain = { paints: { blue: '#2c8cdc', ink: '#3028a0', white: '#eef0f6' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'horn') return v < 0 ? 'ink' : sin(v * 23 + x * 6) > 0.1 ? 'blue' : undefined;
  if (m === 'cuff') return hypot((x - 0.9) * 6, (v + 0.6) * 6) % 1 > 0.7 ? 'ink' : undefined;
  if (m === 'fan') { const r = hypot(x + 0.55, v + 0.68); return r < 0.26 ? 'blue' : r % 0.13 > 0.06 ? 'ink' : undefined; }
  if (m === 'sleeve') return x > 0.5 ? (sin(v * 26 + x * 14) > 0.1 ? 'white' : undefined) : sin(v * 20 - x * 20) > 0.5 ? 'ink' : undefined;
  if (m === 'eye') return hypot(x + 0.35, v - 0.03) > 0.14 ? 'ink' : undefined;
  if (m === 'body') {
    const r = hypot(x - 0.38, v - 0.36);
    if (r < 0.22) return r > 0.17 ? 'ink' : abs(abs(x - 0.38) + abs(v - 0.36) - 0.12) < 0.025 ? 'blue' : undefined;
    if (stroke(x, v, [-0.04, 0.34, 0.03, 0.42, 0.08, 0.34], 0.026) < 0 || stroke(x, v, [0.04, 0.18, 0.12, 0.13, 0.18, 0.18], 0.026) < 0) return 'blue';
    if (v < 0.08 && (sin((x + v) * 34) > 0.3) !== (sin((x - v) * 20) > 0)) return 'blue';
  }
  if (m === 'muzzle') {
    const r = hypot(x - 0.3, v + 0.85);
    if (r > 0.72) return (sin((x + v) * 34) > 0.2) !== (sin((x - v) * 20) > 0) ? 'blue' : undefined;
    return r > 0.6 ? 'ink' : r > 0.54 ? undefined : r > 0.44 ? 'blue' : r > 0.4 ? undefined : r > 0.28 ? 'ink' : undefined;
  }
  return undefined;
} };

// Lexie: pale spots on the wing cases.
const lexiedots = face({ dot: '#f4dce0' }, (x, v, ax, m) => {
  if (m !== 'shell') return undefined;
  for (const [a, b, r] of [[-0.36, 0.68, 0.085], [-0.26, 0.92, 0.05], [-0.16, 0.6, 0.035], [-0.4, 0.42, 0.04], [0.32, 0.84, 0.09], [0.5, 0.62, 0.045], [0.22, 0.58, 0.04], [-0.66, 0.72, 0.05], [0.62, 0.94, 0.05]]) if (disc(x - a, v - b, r) < 0) return 'dot';
  return undefined;
}, -0.6);

// Mixie: the checks of the scarf, the spots on the hat and the light in the eyes.
const mixieChecks = (x, y, z, one, two) => {
  const s = abs(x) > abs(y) ? y + 4 : x, k = s / 0.23 + 0.12 * sin(z * 9), i = floor(k), f = k - i;
  return f < 0.36 ? (i & 1 ? one : two) : undefined;
};
const mixiemistletoe = { paints: { red: '#c42428', white: '#f0f0ee' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'body') return mixieChecks(x, y, z, 'red', 'white');
  if (m === 'hat') return disc(x + 0.72, v - 0.52, 0.12) < 0 || disc(x - 0.74, v - 0.72, 0.09) < 0 || disc(x + 0.84, v - 0.3, 0.07) < 0 ? 'white' : undefined;
  if (m === 'eye') return v + 0.08 > 0.08 || disc(abs(x) - 0.38, v + 0.13, 0.05) < 0 ? 'white' : undefined;
  return undefined;
} };
const mixieorange = { paints: { stripe: '#c49c80', spot: '#e87830', pin: '#ecc8a0', line: '#9c2c14', pale: '#f8a860' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'body') return mixieChecks(x, y, z, 'stripe', undefined);
  if (m === 'hat') return disc(x + 0.66, v - 0.62, 0.14, 0.1) < 0 || disc(x - 0.1, v - 0.8, 0.12, 0.07) < 0 || disc(x - 0.74, v - 0.5, 0.09, 0.12) < 0 ? 'spot' : undefined;
  if (m === 'eye') return disc(ax - 0.35, v + 0.08, 0.055) < 0 ? 'pin' : undefined;
  if (m === 'mouth') return abs(((x * 9 + 40) % 1) - 0.5) < 0.12 ? 'line' : undefined;
  if (m === 'hair') return hypot(ax - 0.7, v - 0.12) > 0.48 ? 'pale' : undefined;
  return undefined;
} };

// Acedia: white dabs on the black skin, a little orange low on one side.
const acediadots = { paints: { white: '#ececec', orange: '#ec6c1c' }, mark(x, y, z, m) {
  if (m !== 'body') return undefined;
  const v = V(y, z);
  for (const [a, b, r] of [[-0.1, 0.95, 0.08], [0.4, 0.98, 0.09], [0.8, 0.8, 0.07], [-0.55, 0.96, 0.06], [0.1, 1.12, 0.05], [0.86, -0.5, 0.09]]) if (disc(x - a, v - b, r) < 0) return 'white';
  if (x < -0.6 && (disc(x + 0.9, v + 0.44, 0.1, 0.13) < 0 || disc(x + 0.78, v + 0.74, 0.1, 0.09) < 0)) return 'orange';
  return undefined;
} };

/** Five-petalled flowers on the scarf: along its rolled front edge, on the crown and down the sides. */
const RIDIN_FRONT = [[0.36, 0.87, 0.3], [-0.36, 0.87, 0.94]], RIDIN_CROWN = [[0.02, 0.56, 0.2], [0.4, 0.2, 0.9], [-0.42, 0.24, 0.4]], RIDIN_FLANK = [[-0.1, 0.84, 0.3], [-0.5, 0.36, 1], [0.32, 0.4, 0.7]];
const ridindaisies = {
  paints: { petal: '#fff8d4', middle: '#b82440' },
  mark(x, y, z, m) {
    if (m !== 'body') return undefined;
    const front = N(y, z) > 0.3, side = !front && abs(x) > 0.84;
    const p = side ? y : x, q = front ? V(y, z) : side ? z : y;
    for (const [a, b, t] of front ? RIDIN_FRONT : side ? RIDIN_FLANK : RIDIN_CROWN) {
      const u = p - a, w = q - b;
      if (hypot(u, w) > 0.27) continue;
      if (hypot(u, w) < 0.07) return 'middle';
      for (let i = 0; i < 5; i++) if (hypot(u - 0.155 * cos(t + i * 1.2566), w - 0.155 * sin(t + i * 1.2566)) < 0.082) return 'petal';
    }
    return undefined;
  },
};

/** Ink folded down the middle, so both halves match. */
const rorschachink = face({ ink: '#1c1c20', wash: '#6c7076' }, (x, v, ax, m) => {
  if (m !== 'mask') return undefined;
  const t = 0.5 * noise(ax * 4.4, v * 4.4, 1, 23) + 0.32 * noise(ax * 9, v * 9, 2, 5) + 0.18 * noise(ax * 19, v * 19, 3, 9);
  const k = t + 0.22 * max(0, 1 - hypot((ax - 0.42) / 0.3, (v + 0.45) / 0.34)) + 0.2 * max(0, 1 - hypot((ax - 0.26) / 0.34, (v - 0.12) / 0.13)) - 0.2 * max(0, 1 - ax / 0.12);
  return k > 0.56 ? 'ink' : k > 0.53 ? 'wash' : undefined;
}, -0.2);

// DCcaps: MooMoo. Where the patches lie is different on each cow.
const moomooog = face({ spot: { c: '#1b1a1f', matte: true } }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const d = min(line(x, v, -0.62, 0.34, -0.5, 0.46, 0.15), line(x, v, 0.56, 0.5, 0.7, 0.26, 0.17), disc(x - 0.2, v - 0.9, 0.2, 0.12), disc(x + 0.98, v + 0.06, 0.24, 0.26), disc(x - 1.02, v + 0.16, 0.18, 0.34), disc(x + 0.42, v + 1.0, 0.26, 0.2));
  return d < 0 ? 'spot' : undefined;
}, -0.3);
const moomoococoa = face({ spot: '#d08840', rose: '#f3b3ae' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (disc(x - 0.66, v - 0.14, 0.15, 0.25) < 0) return 'rose';
  const d = min(line(x, v, -0.12, 0.84, 0.2, 0.86, 0.14), line(x, v, -0.6, 0.36, -0.36, 0.12, 0.13), disc(x + 1.0, v + 0.1, 0.14, 0.24), line(x, v, 0.94, -0.3, 0.96, -0.62, 0.17));
  return d < 0 ? 'spot' : undefined;
}, -0.3);

// Patches of fur with a ragged edge; the hollow of the ear takes a darker shade of the patch it lies in.
const catDogEdge = (x, v) => 0.07 * (noise(x * 9, v * 3, 1, 4) - 0.5) + 0.05 * (noise(x * 22, v * 6, 2, 8) - 0.5);
const catDogCoat = (paints, patch) => face(paints, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'ear' && m !== 'inner') return;
  const p = patch(x, v, ax, catDogEdge(x, v));
  return m === 'inner' && paints[p + 'in'] ? p + 'in' : p;
}, -0.6);

const catdogginger = catDogCoat({ ginger: '#dc8c3c', gingerin: '#a8602a' }, (x, v, ax, e) => (v > 0.1 + 0.12 * ax + e && ax > 0.24 + e ? 'ginger' : undefined));

const catdogcalico = catDogCoat({ dark: '#643a38', darkin: '#4c2c30', red: '#f45226', redin: '#c43a1c' }, (x, v, ax, e) => {
  if (v < 0.06 + e + 0.08 * ax) return;
  if (x < -0.2 - 0.2 * max(0, v - 0.3) + e) return 'dark';
  if (x > 0.14 + 0.16 * max(0, v - 0.2) + e) return 'red';
});

const catdogtiger = catDogCoat({ red: '#f45226', redin: '#c43a1c', black: '#26242a' }, (x, v, ax, e) => {
  const t = x + e * 0.4;
  if (v > 0.48 + e && abs(t + 0.27) < 0.075) return 'black';
  if (v > 0.36 + e && abs(t + 0.03) < 0.07) return 'black';
  if (v > 0.52 + e && abs(t - 0.2) < 0.07) return 'black';
  if (disc(ax - 0.86, v - 0.3 + e, 0.12, 0.12) < 0) return 'black';
  if (v > 0.06 + 0.1 * ax + e && ax > 0.18 + 0.14 * max(0, v - 0.2) + e) return 'red';
});

const catdoggrey = catDogCoat({ grey: '#969b9f', greyin: '#5c6066' }, (x, v, ax, e) => (disc(ax - 0.76, v - 0.7, 0.42, 0.4) + e < 0 ? 'grey' : undefined));

// --- P.Craft Studio: Limited Raffle: Wukong, Sandy
// Drops of ink on one cheek of each, or three pink spots.
const wukongdusk = face({ ink: '#3a466e' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'muzzle') return;
  if (min(disc(x + 0.56, v + 0.02, 0.09, 0.075), disc(x + 0.33, v + 0.1, 0.075, 0.09), disc(x + 0.35, v + 0.27, 0.06, 0.1)) < 0) return 'ink';
});
const wukongspots = face({ pink: '#eda79a' }, (x, v, ax, m) => {
  if (m === 'muzzle' && min(disc(x - 0.1, v + 0.1, 0.05), disc(x - 0.23, v + 0.15, 0.055, 0.065), disc(x - 0.36, v + 0.22, 0.05, 0.06)) < 0) return 'pink';
});
const sandydusk = face({ ink: '#3a466e' }, (x, v, ax, m) => {
  if (m !== 'body' && m !== 'nose' && m !== 'cheek') return;
  if (min(disc(x + 0.5, v + 0.0, 0.1, 0.06), disc(x + 0.36, v + 0.05, 0.07, 0.05), disc(x + 0.42, v + 0.27, 0.05, 0.13)) < 0) return 'ink';
});
const sandyspots = face({ pink: '#eda79a' }, (x, v, ax, m) => {
  if (m === 'nose' && min(disc(ax - 0.17, v - 0.04, 0.045, 0.06), disc(ax - 0.27, v + 0.08, 0.05, 0.045)) < 0) return 'pink';
});

// --- P.Craft Studio: A3_Limited Raffle: Neko
// Whiskers on the mask; a blaze and three dashes over each eye, or a slash and a dot.
const nekoWhiskers = (ax, v) => min(line(ax, v, 0.36, -0.24, 0.52, -0.14, 0.028), line(ax, v, 0.37, -0.32, 0.54, -0.28, 0.028), line(ax, v, 0.38, -0.41, 0.53, -0.42, 0.028));
const nekobento = face({ blue: '#1f6c9c', red: '#f0605a' }, (x, v, ax, m) => {
  if (m !== 'mask') return;
  if (nekoWhiskers(ax, v) < 0 || max(ax * 1.35 - 0.05 - (v + 0.08), v - 0.3) < 0) return 'blue';
  if (min(line(ax, v, 0.21, 0.01, 0.18, 0.06, 0.02), line(ax, v, 0.3, 0.08, 0.27, 0.15, 0.02), line(ax, v, 0.4, 0.12, 0.38, 0.2, 0.02)) < 0) return 'red';
});
const nekokabuki = face({ blue: '#2c5c8c', red: '#dc3352', gold: '#f4b422' }, (x, v, ax, m) => {
  if (m !== 'mask') return;
  if (nekoWhiskers(ax, v) < 0) return 'blue';
  if (disc(ax - 0.1, v - 0.2, 0.06) < 0) return 'red';
  if (line(ax, v, 0.2, 0.04, 0.4, 0.18, 0.035) < 0) return 'gold';
});

const pigsymark = face({ mark: '#3c3c78' }, (x, v, ax, m) => (m === 'body' && min(disc(x - 0.42, v + 0.19, 0.05, 0.09), disc(x - 0.56, v + 0.14, 0.055, 0.09), disc(x - 0.48, v + 0.3, 0.05, 0.05)) < 0 ? 'mark' : undefined), 0.4);
const pigsyblush = face({ blush: '#f0a098' }, (x, v, ax, m) => (m === 'body' && disc(ax - 0.5, v + 0.2, 0.08) < 0 ? 'blush' : undefined), 0.4);

/** Bandage strokes: long dark smears that follow the way the cloth is wound. */
const mumpiSmear = (x, v, ax, m, y, z, seed, gate) => {
  if (m !== 'body' && m !== 'wrap' && m !== 'ear') return false;
  const brow = v > -0.14 + 0.36 * (ax - 0.35), k = m === 'wrap' ? (x > 0 ? -0.42 : 0.7) : brow ? 0.42 : v < -0.7 ? 0.1 : x < 0 ? 0.55 : -0.4;
  const along = brow ? ax + k * v : x + k * v, across = brow ? v - k * ax : v - k * x;
  return noise(along * 3, across * 21, brow ? 3 : 7, seed) + 0.15 * noise(x * 9, v * 9, z * 9, seed + 1) > gate;
};
/** The swollen lower edge of its brow. */
const mumpiEdge = (ax, v, m) => {
  const p = (ax - 0.35) * 0.92 + (v - 0.1) * 0.39, q = (v - 0.1) * 0.92 - (ax - 0.35) * 0.39;
  return m === 'body' && q < -0.05 && abs(disc(p, q - 0.02, 0.43, 0.23) + 0.03) < 0.04;
};
const mumpiblud = face({ edge: '#d890d0', ink: '#26202c', blood: '#d8301c', red: '#e8442c' }, (x, v, ax, m, y, z) => {
  if (m === 'tooth') return x > 0 && v > -0.78 ? 'red' : undefined;
  if (m === 'eye') return v < -0.21 + 0.3 * (0.4 - ax) ? 'red' : undefined;
  if ((m === 'body' || m === 'wrap') && abs(ax - 0.42 - 0.03 * sin(v * 16)) < 0.045 && v < -0.24 && v > (x > 0 ? -0.62 : -0.5)) return 'blood';
  return mumpiEdge(ax, v, m) ? 'edge' : mumpiSmear(x, v, ax, m, y, z, 21, 0.62) ? 'ink' : undefined;
});
const mumpipoison = face({ edge: '#68f098', dusk: '#5c5890', shade: '#248060', red: '#e04424' }, (x, v, ax, m, y, z) => {
  if (m === 'tooth') return v < -0.8 ? 'red' : undefined;
  if (m === 'eye') return v < -0.21 + 0.3 * (0.4 - ax) ? 'red' : undefined;
  return mumpiEdge(ax, v, m) ? 'edge' : mumpiSmear(x, v, ax, m, y, z, 34, 0.66) ? (noise(x * 2, v * 2, 5, 8) > 0.5 ? 'dusk' : 'shade') : undefined;
});
const vampiblud = face({ blood: '#d42c20', ink: '#2c2224' }, (x, v, ax, m) => {
  if (m === 'eye') return v < -0.03 ? 'ink' : undefined;
  if (m === 'body' && v < -0.08 && (abs(x - 0.52) < 0.03 && v > -0.24 || abs(x - 0.3 - 0.02 * sin(v * 20)) < 0.03 && v > -0.3)) return 'blood';
}, 0.3);
const grandruaSign = (x, v) => stroke((x + 0.76) / 0.05, (v + 0.54) / 0.07, LETTER.S.map((k, i) => (i % 2 ? k : 2 * k - 1)), 0.34) < 0 || rect(x + 0.76, v + 0.54, 0.014, 0.1) < 0;
const grandruaslit = face({ ink: '#2a2c30', sign: '#d8b860' }, (x, v, ax, m) => {
  if (m === 'plate' && (rect(x, v - 0.31, 0.25, 0.03, 0.02) < 0 || rect(x, v - 0.31, 0.34, 0.105, 0.03) > 0)) return 'ink';
  if (m === 'tag' && grandruaSign(x, v)) return 'sign';
}, 0.3);
const grandruadots = face({ dot: '#f0a030', black: '#2a282c', orange: '#f8743c', sign: '#f0eef0' }, (x, v, ax, m) => {
  if (m === 'plate') { const j = v > 0.31 ? 1 : 0, u = x + 0.08 * j - 0.04; if (disc(u - 0.16 * (min(3, max(0, round(u / 0.16 + 1.5))) - 1.5), v - 0.31 - (j ? 0.055 : -0.055), 0.04) < 0) return 'dot'; }
  if (m === 'body' && poly(ax, v, [0.2, 0.02, 0.24, -0.18, 0.42, -0.26, 0.56, 0.0]) < 0) return x < 0 ? 'black' : 'orange';
  if (m === 'tag' && grandruaSign(x, v)) return 'sign';
}, 0.3);
const rhinomail = face({ gap: '#34323c' }, (x, v, ax, m) => (m === 'mail' && sin(v * 46 + ax * 14) * sin(ax * 46 - v * 14) < -0.15 ? 'gap' : undefined), 0);
const jesterEase = (a, b, v) => { const t = max(0, min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const jesterface = face({ red: '#cc2440', deep: '#8c1c34' }, (x, v, ax, m) => {
  if (m !== 'mask') return;
  const s = abs(x) ** 0.65 + (0.75 * abs(v - 0.09)) ** 0.65, p = (ax - 0.36) * 0.93 - (v + 0.0) * 0.36, q = (v + 0.0) * 0.93 + (ax - 0.34) * 0.36;
  if (s < 0.28 || disc(ax - 0.2, v - 0.16, 0.042) < 0) return 'red';
  if (disc(p, q, 0.17, 0.075) < 0) return abs(q) < 0.02 && abs(p) < 0.12 ? 'deep' : 'red';
  const c = -0.36 + 1.1 * (ax - 0.14) ** 2, w = 0.07 * jesterEase(0.56, 0.3, ax);
  if (ax > 0.13 && abs(v - c) < w) return 'red';
}, 0.3);
const kinglionscars = face({ ink: '#1e1e28' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (min(line(x, v, 0.2, 0.17, 0.25, 0.05, 0.032), line(x, v, 0.36, 0.17, 0.42, 0.05, 0.035), line(x, v, 0.44, -0.18, 0.48, -0.3, 0.035), line(x, v, 0.3, -0.2, 0.32, -0.27, 0.025)) < 0) return 'ink';
  if (line(x, v, -0.44, -0.34, -0.42, -0.47, 0.04) < 0) return 'ink';
}, 0.3);

export const ART30 = {
  shangrilake, shangristream, starrynightdust, puptopiafawn, puptopiafox, puptopiapatch, darumacloud, xiaoqinglinblush,
  xiaoqinglinporcelain, lexiedots, mixiemistletoe, mixieorange, acediadots, ridindaisies, rorschachink, moomooog, moomoococoa,
  catdogginger, catdogcalico, catdogtiger, catdoggrey, wukongdusk, wukongspots, sandydusk, sandyspots, nekobento, nekokabuki,
  pigsymark, pigsyblush, mumpiblud, mumpipoison, vampiblud, grandruaslit, grandruadots, rhinomail, jesterface, kinglionscars,
};
