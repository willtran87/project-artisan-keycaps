// Painted artwork for the sculpts in models52.js and models53.js. Same format as art.js,
// which adds these to its own list.

import { disc, rect, line, poly } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';

const { abs, min, max, hypot, sin, cos, atan2, floor, round, PI } = Math;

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

const write = (rows) => (x, w) => { for (const [word, a, b, k, h, tilt] of rows) for (let i = 0; i < word.length; i++) { const p = x - a - i * k * 1.45, q = w - b - tilt * x; if (stroke(p / k, q / h, LETTER[word[i]], 0.16) < 0) return true; } return false; };

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

const pixieClear = (c, k) => ({ c, clear: k });

// Lo-Ki Caps, the pixies: what each one is made of. Drawn on the top of the clear cap, with the shadow they throw into
// the resin and a dim echo in the front wall, so that they read as lying under the surface. The jars hold theirs lower down.
const pixieHeartShape = (p, q, k) => { const a = abs(p) / k, b = q / k; return min(disc(a - 0.45, b - 0.25, 0.52), poly(a, b, [0, 0.4, 0.9, 0.02, 0, -0.95, -0.1, 0.4])) * k; };
const pixieLobe = (p, q) => { const a = abs(p) * 0.72 + abs(q) * 0.7, b = abs(p) * 0.7 - abs(q) * 0.72; return disc(a - 0.5, b, 0.35, 0.17 + 0.16 * min(1, max(0, a))); };
const pixieTufts = (p, q) => disc(abs(p) - 0.51, abs(q) - 0.44, 0.26, 0.2);
const pixie = (paints, draw, shape = pixieLobe) => (jar) => ({ paints, mark(x, y, z, m) {
  if (m === 'lid' || m === 'lip') return;
  const front = y < (jar ? -0.92 : -0.6) && z < 0.9, q = jar ? y + 0.17 : y - 0.06, hit = front && m === 'body' ? undefined : draw(x, q, m, z);
  if (hit) return hit;
  if (front) return paints.wall && !jar && z > 0.5 && abs(y) > abs(x) && disc(abs(x) - 0.48, z - 0.95, 0.2, 0.36) < 0 ? 'wall' : z < 0.42 ? 'frost' : undefined;
  if (m === 'body' && z > 0.9 && min(shape(x - 0.05, q + 0.08), disc(x - 0.05, q + 0.08, 0.3)) < 0) return 'deep';
} });

const pixieNavi = pixie({ pale: '#b4d8f0', dark: '#3c88b0', wing: '#94bcdc', deep: pixieClear('#707c84', 0.3), wall: pixieClear('#94aabc', 0.4), frost: pixieClear('#b0b8bc', 0.45) }, (x, q, m, z) => {
  if (m === 'core') return disc(x, q, 0.16) < 0 ? 'pale' : disc(x + 0.03, q - 0.04, 0.27) > 0 ? 'dark' : undefined;
  if (m === 'wing' && hypot(x, q) < 0.38) return 'wing';
});
const pixieTatl = pixie({ steel: { c: '#a0a8ac', flake: '#fcfcfc', density: 0.6 }, dim: { c: '#747c84', flake: '#e4d4ec', density: 0.6 }, light: '#d0ec64', dark: '#8cac24', deep: pixieClear('#9ca494', 0.3), frost: pixieClear('#d4d8d0', 0.45) }, (x, q, m) => {
  if (m === 'core') return disc(x + 0.09, q - 0.1, 0.1) < 0 ? 'light' : disc(x + 0.04, q - 0.05, 0.29) > 0 ? 'dark' : undefined;
  if (pixieTufts(x, q) + 0.06 * noise(x * 9, q * 9, 1, 3) < 0) return noise(x * 6, q * 6, 2, 5) > 0.5 ? 'steel' : 'dim';
}, pixieTufts);
const pixieFilm = { mint: '#7ce0c0', gold: '#e8c468', lilac: '#c89cdc', ink: '#3c3468', rose: '#d42c5c', gleam: '#8c9cf4' };
const pixieTael = pixie({ ...pixieFilm, mint: '#90e0c8', gold: '#e4d098', lilac: '#ccb4dc', ink: '#5c5484', deep: pixieClear('#a8a8b0', 0.35), wall: pixieClear('#8c88a0', 0.35), frost: pixieClear('#dcdce0', 0.45) }, (x, q, m) => {
  if (m === 'core') return disc(x + 0.08, q - 0.09, 0.05) < 0 ? 'gleam' : disc(x - 0.02, q - 0.05, 0.27) > 0 ? 'rose' : undefined;
  if (line(x, q, -0.28, -0.3, -0.6, -0.5, 0.075) < 0 || line(x, q, -0.6, 0.58, -0.62, 0.24, 0.05) < 0) return 'mint';
  if (line(x, q, -0.3, 0.32, -0.5, 0.5, 0.09) < 0 || line(x, q, 0.32, -0.34, 0.54, -0.48, 0.075) < 0) return 'gold';
  if (line(x, q, 0.32, 0.32, 0.54, 0.5, 0.08) < 0) return 'lilac';
  if (line(x, q, -0.16, -0.52, 0.16, -0.54, 0.075) < 0) return 'ink';
}, () => 9);
const pixieTaelJar = pixie({ ...pixieFilm, deep: pixieClear('#a0a0a8', 0.35), frost: pixieClear('#dcdce0', 0.45) }, (x, q, m, z) => {
  if (m === 'core') return disc(x + 0.02, q - 0.12, 0.05) < 0 ? 'gleam' : disc(x - 0.07, q - 0.05, 0.28, 0.25) > 0 ? 'rose' : undefined;
  if (z < 0.7) return;
  const a = abs(x);
  if (disc(a - 0.7, q + 0.02, 0.19, 0.15) < 0) return 'ink';
  if (line(a, q, 0.34, -0.36, 0.62, -0.48, 0.1) < 0) return x > 0 && line(a, q, 0.4, -0.34, 0.54, -0.4, 0.05) < 0 ? 'mint' : 'gold';
  if (line(a, q, 0.34, 0.36, 0.56, 0.48, 0.09) < 0) return x < 0 ? 'mint' : 'lilac';
}, () => 9);
const pixieHeart = pixie({ gem: { c: '#6ccff4', flake: '#f4fcff', density: 0.5 }, dark: '#a81854', deep: pixieClear('#6c6494', 0.3), wall: pixieClear('#d84c90', 0.3), frost: pixieClear('#a8a4c4', 0.4) }, (x, q, m) => {
  if (m === 'core') return pixieHeartShape(x, q, 0.17) < 0 ? 'gem' : disc(x + 0.04, q - 0.05, 0.28) > 0 ? 'dark' : undefined;
});
const pixieListen = pixie({ dark: '#18126c', deep: pixieClear('#a82470', 0.3), frost: pixieClear('#5c48cc', 0.35) }, (x, q, m) => (m === 'core' && disc(x + 0.02, q - 0.03, 0.2) < 0 ? 'dark' : undefined));
const pixieGlacial = pixie({ heart: '#d4eef4', none: { c: '#c4c0bc', clear: 0.4 }, deep: pixieClear('#a4a8a0', 0.4), frost: { c: '#d0ccc8', clear: 0.45, flake: '#2c2c30', density: 0.03 } }, (x, q, m) => {
  if (m === 'core' && pixieHeartShape(x, q - 0.05, 0.16) < 0) return 'heart';
  if (m === 'wing' && (abs(abs(x) - abs(q)) > 0.18 || (x > 0 && q < -0.42))) return 'none';
}, () => 9);
const pixieBubble = pixie({ lime: '#b4f0a4', none: { c: '#c0c4b8', clear: 0.4 }, deep: pixieClear('#a8a4a0', 0.4), frost: pixieClear('#ccd0c0', 0.45) }, (x, q, m) => {
  if (m === 'core') { const h = pixieHeartShape(x, q, 0.19); return h < 0.015 && h > -0.06 ? 'lime' : undefined; }
  if (m === 'wing' && q < 0 && hypot(abs(x) - 0.4, q + 0.4) > 0.15) return 'none';
  if (m === 'wing' && q > 0 && hypot(abs(x) - 0.5, q - 0.44) < 0.05) return 'lime';
}, () => 9);
const pixieFirefly = pixie({ lime: '#b0f04c', deep: pixieClear('#949ca4', 0.35), frost: pixieClear('#c4ccd0', 0.45) }, (x, q, m) => (m === 'core' && pixieHeartShape(x, q, 0.19) < 0 ? 'lime' : undefined));

const pixienavi = pixieNavi(false), pixietatl = pixieTatl(false), pixietael = pixieTael(false), pixieheart = pixieHeart(false);
const pixienavijar = pixieNavi(true), pixietatljar = pixieTatl(true), pixietaeljar = pixieTaelJar(true), pixieheartjar = pixieHeart(true);
const pixielisten = pixieListen(true), pixieglacial = pixieGlacial(true), pixiebubble = pixieBubble(true), pixiefirefly = pixieFirefly(true);

// Lo-Ki Caps blanks: a barnacle, a four-leaf clover and a bismuth crystal under clear resin.
const lokiCloverLeaf = (p, q) => { const a = abs(p); return min(disc(a - 0.1, q - 0.4, 0.13, 0.15), poly(a, q, [0, 0.02, 0.2, 0.34, 0.1, 0.5, 0, 0.44, -0.05, 0.2])); };
const lokiClover = (paints, turn, k, cy, top) => { const c = cos(turn), s = sin(turn); return { paints, mark(x, y, z) {
  if (z < top) return;
  const p = (x * c + (y - cy) * s) / k, q = ((y - cy) * c - x * s) / k, a = abs(p) > abs(q) ? [q, abs(p)] : [p, abs(q)], d = lokiCloverLeaf(a[0], a[1]);
  if (d < 0) return abs(a[0]) < 0.014 ? 'vein' : d > -0.03 ? 'edge' : 'leaf';
} }; };
const saclover = lokiClover({ leaf: '#1c5c34', edge: '#2c7c3c', vein: '#5ca44c' }, 0.12, 1.12, 0.05, 1.0);
const cherryclover = lokiClover({ leaf: '#2c5c3c', edge: '#3c7c44', vein: '#6cb04c' }, 0.8, 1.22, 0.07, 0.86);
const sabarnacle = { paints: { shell: { c: '#f6f8f4', clear: 0.5 }, groove: { c: '#bcc4bc', clear: 0.4 }, hollow: '#4c5450', opal: '#2cd048', fire: '#e4442c', gold: '#e8b43c' }, mark(x, y, z, m) {
  if (z > 1.12) {
    const q = y - 0.05, r = hypot(x, q * 1.15), a = atan2(q, x);
    if (disc(x + 0.06, q - 0.06, 0.06, 0.05) < 0) return 'opal'; if (disc(x - 0.08, q + 0.04, 0.05) < 0) return 'fire'; if (disc(x - 0.06, q - 0.1, 0.035) < 0) return 'gold';
    if (r < 0.2 + 0.03 * sin(a * 6)) return 'hollow';
    return r < 0.36 + 0.03 * sin(a * 5 + 1) ? (sin(a * 9) > 0.8 ? 'groove' : 'shell') : undefined;
  }
  if (m === 'base') return;
  const p = y < 0 && abs(y) > abs(x) * 0.95 ? x : abs(x) > abs(y) ? y * 1.1 : 9, w = 0.56 - 0.42 * max(0, z - 0.36) ** 1.6;
  if (abs(p) < w && z < 0.98 + 0.03 * sin(p * 19)) return abs(abs(p) - 0.2 + 0.1 * (z - 0.4)) < 0.022 ? 'groove' : 'shell';
} };
const lokiBismuthStep = (p, q, a) => { const r = max(abs(p), abs(q)); return r > a ? 9 : r; };
const sabismuth = { paints: { gold: { c: '#dce08c', metal: true }, olive: '#6c7034', dark: '#343c30', rose: '#c89870' }, mark(x, y, z) {
  if (z < 0.86) return;
  const p = (x - 0.18) * 0.9 + (y - 0.3) * 0.42, q = (y - 0.3) * 0.9 - (x - 0.18) * 0.42, r = lokiBismuthStep(p, q, 0.25);
  if (r < 9) return r > 0.225 ? 'dark' : floor(r / 0.056) % 2 ? 'olive' : r < 0.056 ? 'dark' : 'gold';
  const w = poly(x, y, [-0.54, -0.38, -0.32, 0.06, 0.0, 0.02, 0.46, -0.3, 0.32, -0.5]);
  if (w < 0) return w > -0.03 ? 'dark' : sin((y * 0.95 + x * 0.3) * 58) > 0.1 ? 'olive' : 'gold';
  if (poly(x, y, [-0.52, 0.28, -0.32, 0.5, -0.16, 0.4, -0.3, 0.18]) < 0) return x + y > 0.02 ? 'gold' : 'olive';
  if (poly(x, y, [0.38, -0.02, 0.56, 0.1, 0.5, -0.14]) < 0) return 'rose';
} };
const cherryhyper = { paints: { sky: '#7cc4f4', blue: '#3c80d0', plum: '#50307c', lilac: '#a47ccc', fog: '#d4d0dc' }, mark(x, y, z) {
  const u = noise(x * 1.5 + 3, y * 1.5, z * 1.5, 4) - 0.5, w = noise(x * 3.4, y * 3.4 + 5, z * 1.6, 7) - 0.5;
  if (z > 0.92) { const d = 0.5 * x - 0.62 * y + 0.7 * u + 0.3 * w; return d > 0.5 ? 'plum' : d > 0.34 ? 'lilac' : d > 0.12 ? 'sky' : d < -0.44 ? 'lilac' : undefined; }
  // Down the walls the dark colors run out in drips over white.
  const d = z + 0.5 * u + 0.75 * w + 0.12 * x; return d < 0.36 ? (x > 0.2 ? 'fog' : undefined) : d < 0.44 ? 'plum' : d < 0.62 ? (u > 0 ? 'blue' : 'plum') : u + w > 0.02 ? 'sky' : 'plum';
} };
// White pools between black streaks, a cluster of spots in each; sides are drawn on their own.
const LOKI_GHOST_POOLS = [[-0.6, 0.9, -0.56, 0.0, 0.15, 0.13], [-0.16, 0.9, -0.2, 0.2, 0.15, 0.14], [-0.2, 0.2, 0.0, -0.66, 0.14, 0.04], [0.36, 0.8, 0.46, -0.1, 0.2, 0.25], [0.46, -0.1, 0.34, -0.5, 0.25, 0.14], [-0.66, -0.4, -0.5, -1.06, 0.12, 0.22], [0.02, -1.24, 0.62, -1.0, 0.04, 0.22]];
const LOKI_GHOST_SPOTS = [[-0.62, 0.5, 0.075], [-0.54, 0.2, 0.085], [-0.18, 0.6, 0.07], [-0.24, 0.36, 0.08], [0.4, 0.5, 0.1], [0.36, 0.0, 0.08], [0.56, -0.1, 0.085], [0.4, -0.26, 0.08], [-0.6, -0.86, 0.07], [-0.44, -1.06, 0.075], [0.5, -1.04, 0.085], [0.7, -1.12, 0.05]];
const cherryghost = { paints: { white: '#e8e6ea', grey: '#a4a2aa' }, mark(x, y, z) {
  const top = z > 0.95, side = !top && abs(x) > abs(y), p = side ? y : x, w = top ? y - 0.04 : side ? z - 0.55 : -0.72 - (0.98 - z);
  let d = 9, e = 9;
  if (side) { d = min(disc(p - 0.3, w, 0.3, 0.34), disc(p + 0.42, w - 0.06, 0.24, 0.42)); e = min(disc(p - 0.24, w - 0.12, 0.08), disc(p - 0.4, w + 0.06, 0.08), disc(p + 0.42, w - 0.16, 0.09)); }
  else { for (const [a, b, c, f, r0, r1] of LOKI_GHOST_POOLS) { const t = min(1, max(0, ((x - a) * (c - a) + (w - b) * (f - b)) / ((c - a) ** 2 + (f - b) ** 2))); d = min(d, hypot(x - a - (c - a) * t, w - b - (f - b) * t) - r0 - (r1 - r0) * t); } for (const [a, b, r] of LOKI_GHOST_SPOTS) e = min(e, disc(x - a, w - b, r)); }
  if (d + 0.05 * sin(w * 11 + x * 5) > 0) return;
  return e < 0 ? undefined : e < 0.03 ? 'grey' : 'white';
} };

// MelonKeys: Mr.UtUt with more spots, R.Sensei's nosebleeds and cracks, the Jokertaur's greasepaint.
const ututchin = face({ dot: '#f4f2ee' }, (x, v, ax, m) => (m === 'body' && disc(x - 0.08, v + 0.97, 0.1, 0.06) < 0 ? 'dot' : undefined));
const ututdots = face({ dot: '#f4f2ee' }, (x, v, ax, m) => (m === 'body' && min(disc(x, v + 0.97, 0.08, 0.05), disc(ax - 0.44, v - 0.22, 0.09), disc(x, v + 0.16, 0.1)) < 0 ? 'dot' : undefined));
const senseinose = face({ blood: '#dc2434' }, (x, v, ax, m) => (m === 'beard' && stroke(x, v, [0.08, -0.16, 0.18, -0.4, 0.22, -0.66, 0.3, -0.9], 0.042) < 0 ? 'blood' : undefined));
const SENSEI_DRIPS = [[-0.12, -0.24, -0.3, -0.36, -0.36, -0.52], [-0.1, -0.24, -0.14, -0.5, -0.18, -0.62], [0.1, -0.22, 0.02, -0.46, 0.04, -0.74], [0.12, -0.2, 0.24, -0.46, 0.28, -0.66], [0.14, -0.18, 0.4, -0.36, 0.58, -0.56]];
const senseibleed = face({ blood: '#e42434' }, (x, v, ax, m) => { if (m === 'beard') for (const p of SENSEI_DRIPS) if (stroke(x, v, p, 0.045) < 0) return 'blood'; });
const senseistone = face({ crack: '#5c1c20', mint: '#58b498', amber: '#f48c3c', white: '#f4f0ec' }, (x, v, ax, m) => {
  if (m === 'body' && v > -0.3) { if (min(stroke(x, v, [-0.4, 1.2, -0.52, 0.9, -0.36, 0.84, -0.5, 0.6, -0.42, 0.3], 0.03), stroke(x, v, [0.3, 1.2, 0.2, 0.92, 0.42, 0.74, 0.4, 0.36], 0.03), stroke(x, v, [0.8, 1.0, 0.72, 0.6, 0.86, 0.3, 0.74, -0.1], 0.026), line(x, v, -0.84, 0.76, -0.76, 0.5, 0.024), line(x, v, -0.9, 0.6, -0.7, 0.66, 0.02)) < 0) return 'crack'; }
  if (m === 'brow') return (x < 0 ? ax > 0.42 : ax > 0.5) ? 'mint' : undefined;
  if (m === 'beard') return hypot(x, v + 0.1) > 0.6 + 0.04 * sin(atan2(x, v) * 14) ? 'mint' : undefined;
  if (m === 'lens' || m === 'shine') { const p = ax - 0.43, s = x < 0 ? -p : p; if (disc(s + 0.18, v - 0.12, 0.06, 0.08) < 0) return 'white'; return s < -0.02 ? 'amber' : undefined; }
});
const minotjoker = face({ red: '#94182c' }, (x, v, ax, m) => {
  if (m === 'nose') return poly(ax, v, [0, 0.24, 0.13, 0.1, 0.14, -0.08, 0, -0.14, -0.05, 0.1]) < 0 ? 'red' : undefined;
  if (m === 'brow') return ax > 0.2 && v < 0.62 ? 'red' : undefined;
  if (m === 'body' && stroke(ax, v, [0.72, 0.18, 0.84, 0.04, 0.82, -0.18, 0.66, -0.36], 0.05) < 0) return 'red';
});

// ARKEYS: bloody fingers down one side of a white helmet, red-hot cracks in a black one, dirt rubbed into an old one.
const FO03_BLOOD = [[0.12, 0.76, 0.2, 0.48, 0.032], [0.27, 0.82, 0.32, 0.46, 0.036], [0.42, 0.87, 0.45, 0.48, 0.036], [0.3, 0.2, 0.37, -0.12, 0.035], [0.38, 0.12, 0.42, -0.05, 0.03], [0.48, 0.06, 0.57, -0.36, 0.03], [0.5, -0.56, 0.56, -0.8, 0.03], [0.74, -0.6, 0.79, -0.82, 0.028], [-0.86, -0.58, -0.83, -0.66, 0.035], [-0.72, -0.6, -0.7, -0.63, 0.03]];
const fo03blood = face({ blood: '#c4203c' }, (x, v, ax, m) => { if (m !== 'body') return; for (const [a, b, c, d, r] of FO03_BLOOD) if (line(x, v, a, b, c, d, r) < 0 || (b > 0.7 && disc(x - a, v - b, 0.06) < 0)) return 'blood'; });
const KR03_CRACKS = [[-0.2, -0.86, -0.02, -0.84, 0.14, -0.7, 0.3, -0.58, 0.42, -0.42], [-0.22, -0.52, -0.1, -0.72, -0.02, -0.84], [-0.02, -0.76, 0.1, -0.56, 0.22, -0.36], [0.1, -0.56, 0.14, -0.7],
  [-0.56, 0.68, -0.44, 0.84, -0.24, 0.9, -0.12, 0.76, -0.24, 0.64, -0.36, 0.7, -0.44, 0.84, -0.52, 0.94], [-0.12, 0.76, 0.0, 0.84], [0.14, 0.64, 0.16, 0.82, 0.34, 0.94, 0.56, 0.86, 0.66, 0.7], [0.16, 0.82, 0.4, 0.76, 0.66, 0.78], [0.34, 0.94, 0.4, 0.76]];
const kr03cracks = face({ hot: '#c41c38' }, (x, v, ax, m) => { if (m !== 'body' && m !== 'mask') return; for (const c of KR03_CRACKS) if (stroke(x, v, c, 0.022) < 0) return 'hot'; });
const sc03dust = face({ rust: '#a8703c', dirt: '#c8a474' }, (x, v, ax, m, a, b, c) => { if (m === 'face') return v > 0.1 && v < 0.2 ? 'rust' : undefined; if (m !== 'body') return; const g = noise(x * 5, v * 5, c * 3, 4); if (v < 0 && ax < 0.19 && ax > 0.13 && v < -0.36) return 'rust'; return g > 0.74 || (v > 0.62 && g > 0.6) ? 'dirt' : undefined; });

// Fraktal Kaps: the low blank. A core that shows through clear resin, paint that ran down from the top, one white dot.
const fraktalDsaCore = (x, y, z) => { const u = abs(x) > abs(y) ? y : x; return z > 0.17 && z < 0.6 && abs(u) < 0.86 - 0.3 * z; };
const fraktaldsaice = { paints: { core: { c: '#77737e', clear: 0.2 }, haze: { c: '#9c98a2', clear: 0.4 } }, mark(x, y, z) { if (z > 0.7) return max(abs(x), abs(y)) < 0.5 ? (disc(x, y, 0.2) < 0 && noise(x * 9, y * 9, 1, 2) > 0.45 ? undefined : 'haze') : undefined; return fraktalDsaCore(x, y, z) ? 'core' : undefined; } };
const fraktaldsalagoon = { paints: { core: { c: '#1874b8', clear: 0.4 }, stem: { c: '#2880c4', clear: 0.3 }, ring: { c: '#3a3878', clear: 0.2 }, edge: { c: '#2c3c78', clear: 0.3 } }, mark(x, y, z) {
  if (z > 0.7) { if (min(rect(x, y, 0.15, 0.05), rect(x, y, 0.05, 0.15)) < 0) return 'stem'; if (disc(x, y, 0.2) < 0) return 'ring'; return max(abs(x), abs(y)) > 0.5 ? 'edge' : 'core'; }
  return fraktalDsaCore(x, y, z) ? 'core' : undefined;
} };
const fraktaldsafjord = { paints: { blue: '#1c84cc', dusk: '#7c80a8' }, mark(x, y, z) {
  if (z > 0.75) { const g = noise(x * 4 + 2 * y, y * 7, 1, 6); return g > 0.66 && x + y > -0.3 ? 'dusk' : 'blue'; }
  const [u] = flat(x, y, z), g = noise(u * 9, 2, 1, 8), k = noise(u * 22, z * 3, 1, 3); return z > 0.82 - 0.9 * g + 0.25 * (k - 0.5) ? 'blue' : undefined;
} };
const fraktaldsadice = { paints: { dot: '#e4f0ee' }, mark(x, y, z) { return z > 0.72 && disc(x, y, 0.15) < 0 ? 'dot' : undefined; } };

// Fraktal Kaps: Aweigh! (SA). Portholes along the hull; copper with cracks; a tarnished penny.
const aweightucket = { paints: { hole: '#28508c' }, mark(x, y, z, m) { if (m !== 'body') return; const p = abs(x) > abs(y) ? y : x, k = max(-2, min(2, round(p / 0.36))); return disc(p - k * 0.36, z - 0.44, 0.095, 0.14) < 0 ? 'hole' : undefined; } };
const aweighcopper = { paints: { crack: '#4c2a24', shine: { c: '#c88868', metal: true }, speck: '#2c6c70' }, mark(x, y, z, m) {
  if (m === 'anchor') return noise(x * 17, y * 17, z * 17, 2) > 0.8 ? 'speck' : undefined; if (m !== 'body') return;
  const g = noise(x * 5, y * 5, z * 5, 6); return abs(g - 0.5) < 0.035 ? 'crack' : g > 0.72 ? 'shine' : undefined;
} };
const aweighpenny = { paints: { teal: '#2c9ca0' }, mark(x, y, z, m) { return m === 'body' && noise(x * 4 + 3, y * 6, z * 5, 8) + 0.12 * (x < 0 ? 1 : 0) > 0.74 ? 'teal' : undefined; } };

// Fraktal Kaps: the sunken anchor's red, spattered down the wall and pooled in the corners.
const ANKURA_DROPS = [[-0.5, 0.74, 0.05], [-0.1, 0.66, 0.045], [0.3, 0.76, 0.06], [0.56, 0.56, 0.05], [-0.62, 0.42, 0.06], [-0.24, 0.36, 0.075], [0.16, 0.4, 0.05], [0.44, 0.28, 0.06], [-0.44, 0.18, 0.05], [0.0, 0.14, 0.05]];
const ankurared = { paints: { drop: '#d42430' }, mark(x, y, z, m) {
  if (m !== 'body' || z > 0.94) return; const s = abs(x) > abs(y), u = s ? y : x; if (s ? z < 0.16 && y < -0.8 : z < 0.16 && x > 0.8) return 'drop'; if (z > 0.8 && x > 0.5 && y > 0.6) return 'drop';
  if (!s) return stroke(u, z, [-0.5, 0.3, -0.1, 0.24, 0.3, 0.3], 0.035) < 0 ? 'drop' : undefined; for (const [a, b, r] of ANKURA_DROPS) if (disc(u - a, z - b, r, r * 1.3) < 0) return 'drop';
} };

// Fraktal Kaps: Zouwu (v1). Copper dust in a black coat, and paint that missed.
const zouwurobbery = { paints: { rust: '#6c4a34', lint: '#a4b4cc', moss: { c: '#7c7440', flake: '#c8bc60', density: 0.3 } }, mark(x, y, z, m) {
  const v = V(y, z); if (m === 'nose' && N(y, z) > 0.3 && disc(x, v - 0.28, 0.15, 0.12) < 0) return 'moss'; if (m === 'mouth') return disc(x, v + 0.42, 0.3, 0.1) < 0 ? 'moss' : undefined;
  if (m !== 'body') return; const g = noise(x * 7, y * 7, z * 7, 3); return g > 0.86 ? 'lint' : g > 0.45 ? 'rust' : undefined;
} };
const zouwublack = { paints: { frost: '#8c98b0', smear: '#a8b0b8' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z), g = noise(x * 6, y * 6, z * 6, 9); if (N(y, z) > 0.1 && v > 0.4 && abs(x) < 0.3) return noise(x * 22, v * 3, 1, 4) > 0.5 ? 'frost' : undefined; return g > (v > 0.5 ? 0.66 : 0.82) ? 'smear' : undefined; } };

const gypsystripe = face({ ink: '#5c5e66' }, (x, v, ax, m) => { if (m === 'body' && (max(abs(x) - 0.035, 0.03 - v, v - 0.5) < 0 || disc(x, v + 0.93, 0.07, 0.05) < 0)) return 'ink'; });

const girlscoutheart = face({ heart: { c: '#ec8cc4', flake: '#f8c4e4', density: 0.3 } }, (x, v, ax, m) => { const a = abs(x + 0.06), w = v - 0.52; if (m === 'body' && (disc(a - 0.075, w - 0.03, 0.095) < 0 || max(a + (0.02 - w) * 0.8 - 0.3, w - 0.02, -0.19 - w + a) < 0 && a - 0.17 < w + 0.02)) return 'heart'; }, -9);

const JASONBLOOD_DROPS = [[-0.3, 0.02, 0.34, -0.2, 0.05], [0.1, -0.1, 0.5, -0.5, 0.07], [0.55, 0.5, 0.86, 0.3, 0.12], [0.5, 0.62, 0.7, 0.1, 0.1], [0.62, -0.3, 0.84, -0.8, 0.1], [-0.55, 0.1, -0.2, -0.12, 0.045], [-0.1, -0.35, 0.2, -0.75, 0.05], [-0.8, 0.5, -0.62, 0.3, 0.035], [-0.2, -0.8, 0.1, -0.95, 0.04]];

const jasonblood = face({ blood: '#e0142c' }, (x, v, ax, m, a, b, c) => {
  if (m !== 'body') return;
  const w = 0.09 * noise(x * 9, v * 9, 1, 3) - 0.03, s = noise(x * 5, v * 7, 2, 8);
  for (const [x0, y0, x1, y1, r] of JASONBLOOD_DROPS) if (line(x, v, x0, y0, x1, y1, r) < w) return 'blood';
  if (s > 0.74 - 0.12 * max(0, x)) return 'blood';
}, -9);

/** A heart around (0, 0), about r wide. */
const tantrumHeart = (u, w, r) => hypot(abs(u) - 0.42 * r, w - 0.2 * r) < 0.56 * r || (abs(u) * 0.75 - 0.72 * r < w * 0.62 && w < 0.2 * r && w > -0.9 * r && abs(u) < 0.98 * r + min(0, w));

// Big red and pale hearts afloat in the clear head.
const TANTRUM_HEARTS = [[0.1, 0.5, 0.3, 0.3, 'red'], [-0.52, 0.12, 0.26, 0.5, 'white'], [0.2, 0.06, 0.28, -0.1, 'red'], [0.58, 0.0, 0.3, 0.4, 'deep'], [-0.22, -0.3, 0.3, -0.3, 'deep'], [0.3, -0.38, 0.24, 0.3, 'red'], [-0.3, 0.5, 0.26, -0.2, 'pale'], [0.52, 0.48, 0.2, 0.4, 'pale']];
const tantrumhearts = { paints: { red: '#d81c50', deep: '#b0144a', pale: '#f4b49c', white: '#fbe4e4' }, mark(x, y, z, m) {
  if (m !== 'skin' && m !== 'hair') return;
  const v = y * 0.94 + (z - 0.66) * 0.34;
  for (const [a, b, r, t, p] of TANTRUM_HEARTS) if (tantrumHeart((x - a) * cos(t) + (v - b) * sin(t), (v - b) * cos(t) - (x - a) * sin(t), r)) return p;
} };

// Broad flakes of holographic foil: hot pink above, violet and green further down.
const tantrumflakes = { paints: { pink: '#f0486c', rose: '#c8387c', violet: '#7040b8', green: '#6cc47c', orange: '#f49a3c' }, mark(x, y, z, m) {
  if (m !== 'skin' && m !== 'hair') return;
  const v = y * 0.94 + (z - 0.66) * 0.34, i = floor(x * 4.6 + 0.4 * sin(v * 5)), j = floor(v * 4.6 + 0.4 * sin(x * 4)), h = noise(i * 5.3, j * 3.7, 1, 11), g = noise(i * 2.9, j * 7.1, 4, 5);
  if (hypot(x + 0.03, v - 0.1) > 0.82 || g < 0.44) return;
  if (h > 0.72) return 'green'; if (h < 0.24) return 'orange';
  return v > 0.2 ? 'pink' : v > -0.15 ? 'rose' : 'violet';
} };

// Bubbles in the silver top with rust showing through, rust stains down the sides.
const sqshrust = { paints: { rust: '#c47a3c', dent: '#a89c8c', stain: '#9c6630' }, mark(x, y, z, m) {
  if (m === 'top') {
    const u = x * 7, w = y * 7, i = floor(u), j = floor(w), h = noise(i * 5.7, j * 3.9, 1, 3), g = noise(i * 3.1, j * 7.3, 2, 3), near = hypot(x + 0.02, (y - 0.06) * 1.1);
    if (near < 0.52 && hypot(u - i - 0.3 - 0.4 * h, w - j - 0.3 - 0.4 * g) < 0.44 * sqshSmooth(0.56, 0.2, near) + 0.06) return h > 0.42 ? 'rust' : 'dent';
  } else if (noise(x * 5, y * 5, z * 3, 9) > 0.66) return 'stain';
} };
function sqshSmooth(a, b, v) { const t = min(1, max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); }

// Drops on the front (x, height less 9) and on the right side (y + 5, height).
const SQSH_DROPS = [[-0.52, -8.36, 0.06, 0.08], [-0.2, -8.22, 0.075, 0.1], [0.12, -8.4, 0.05, 0.07], [0.34, -8.2, 0.06, 0.12], [-0.38, -8.66, 0.05, 0.06], [-0.04, -8.62, 0.07, 0.07], [0.26, -8.7, 0.05, 0.08], [0.5, -8.56, 0.045, 0.09], [-0.7, -8.74, 0.05, 0.06], [4.5, 0.7, 0.06, 0.09], [4.86, 0.46, 0.07, 0.07], [5.2, 0.74, 0.06, 0.08], [5.42, 0.4, 0.05, 0.08], [5.04, 0.24, 0.05, 0.06]];

// White, green and pink poured over the top, drops of it down the pale sides.
const sqshzombi = { paints: { green: '#a4d48c', pink: '#e0707c', blush: '#e4a8a4', drop: '#f2f0e8' }, mark(x, y, z, m) {
  if (m === 'top') {
    const k = 0.24 * (noise(x * 4, y * 4, 1, 7) - 0.5), r = disc(x + 0.02, y - 0.05, 0.3, 0.2) + k;
    if (abs(r) < 0.075) return 'pink';
    if (r > 0.1 && (x + y * 0.5 + k * 1.6 > 0.34 || x * 0.9 + k < -0.42)) return 'green';
    return;
  }
  const [u, w] = flat(x, y, z);
  for (const [a, b, r, q] of SQSH_DROPS) if (disc(u - a, w - b, r, q) < 0) return 'drop';
  if (z > 0.86 + 0.3 * (noise(x * 4, y * 4, 2, 5) - 0.5)) return 'blush';
} };

// --- Dwarf Factory: shared by The Haunted 4 and ArtiSanta Factory ---
// What stands inside clear resin: from a point on the surface, look on along the camera's line until something is met.
const hauntedInsideRight = [0.955, 0.296, 0], hauntedInsideUp = [-0.255, 0.824, 0.506], hauntedInsideSun = [-0.52, 0.62, 0.6];
/** Axes of a scene whose upright leans `rise` radians above the camera's line: [right, up, towards the viewer]. */
const hauntedInsideAxes = (rise) => { const c = [0.15, -0.484, 0.862], a = sin(rise), b = cos(rise); return [hauntedInsideRight, c.map((e, i) => e * a + hauntedInsideUp[i] * b), c.map((e, i) => e * b - hauntedInsideUp[i] * a)]; };
const hauntedInsideDot = (a, x, y, z) => a[0] * x + a[1] * y + a[2] * z;
/** Three tones of each paint: in shadow, plain, lit. */
const hauntedInsideTones = (paints, more = {}) => {
  const out = {}, mix = (h, w, k) => '#' + [1, 3, 5].map((i) => min(255, round(parseInt(h.slice(i, i + 2), 16) * k + w)).toString(16).padStart(2, '0')).join('');
  for (const [name, c] of Object.entries(paints)) { out[name + 0] = { c: mix(c, 6, 0.58), clear: 0.3 }; out[name + 1] = { c, clear: 0.4 }; out[name + 2] = { c: mix(c, 10, 1.16), clear: 0.5 }; }
  return { ...out, ...more };
};
let hauntedInsideD = 9, hauntedInsideM = '';
const hauntedInsidePut = (d, m) => { if (d < hauntedInsideD) { hauntedInsideD = d; hauntedInsideM = m; } };
const hauntedInsideInk = (d, m) => { if (d < 0) hauntedInsideM = m; };
const hauntedInsideEgg = (x, y, z, a, b, c = a) => { const k = hypot(x / a, y / b, z / c); return k < 1e-3 ? -min(a, b, c) : (k * (k - 1)) / hypot(x / (a * a), y / (b * b), z / (c * c)); };
const hauntedInsideLimb = (x, y, z, ax, ay, az, bx, by, bz, r, q = r) => { const a = bx - ax, b = by - ay, c = bz - az, t = max(0, min(1, ((x - ax) * a + (y - ay) * b + (z - az) * c) / (a * a + b * b + c * c))); return hypot(x - ax - a * t, y - ay - b * t, z - az - c * t) - r - (q - r) * t; };
const hauntedInsideBox = (x, y, z, a, b, c) => max(abs(x) - a, abs(y) - b, abs(z) - c);
/** Walk from (x, y, z) along (a, b, c); the scene puts its parts. sun is the light in the scene's own axes. */
const hauntedInsideWalk = (scene, x, y, z, a, b, c, sun, far) => {
  const at = (p, q, r) => { hauntedInsideD = 9; hauntedInsideM = ''; scene(p, q, r); return hauntedInsideD; };
  for (let i = 0, t = 0.03; i < 60 && t < far; i++) {
    const p = x + a * t, q = y + b * t, r = z + c * t, d = at(p, q, r);
    if (d < 0.008) { const m = hauntedInsideM, e = 0.02, l = at(p + sun[0] * e, q + sun[1] * e, r + sun[2] * e) - d; return m + (l > 0.0145 ? 2 : l > 0.003 ? 1 : 0); }
    t += max(d * 0.85, 0.008);
  }
};

// --- Creasi Workshop: Mirage. War paint on the cheeks, and dark strands in a white fringe.
const miragemictlan = face({ rose: '#e85478', blue: '#48a8dc' }, (x, v, ax, m) => {
  if (m !== 'skin') return;
  if (x < -0.12 + 0.1 * v && noise(x * 4, v * 4, 1, 6) > 0.34) return 'rose';
  if (x > 0.12 && min(line(x, v, 0.2, 0.0, 0.5, 0.12, 0.04), line(x, v, 0.18, -0.14, 0.48, -0.03, 0.035), line(x, v, 0.2, -0.28, 0.44, -0.18, 0.03)) < 0) return 'blue';
  if (x > 0.05 && v < -0.42) return 'rose';
});
const miragewob = face({ dark: '#3c3834' }, (x, v, ax, m) => (m === 'hair' && v > 0.36 && noise(x * 7, 1, 1, 12) > 0.52 ? 'dark' : undefined));

// --- Creasi Workshop: Chitara. Orange plates on the brow of the green and purple one.
const chitaraeva = face({ plate: '#ec8c30' }, (x, v, ax, m) => (m === 'body' && ax > 0.38 && ax < 0.74 && v > 0.5 && v < 0.72 - 0.1 * ax ? 'plate' : undefined));

// --- Creasi Workshop: Liora. Leaves and dots painted on the cheeks.
const lioramictlan = face({ green: '#2ca45c', orange: '#ee9430', rose: '#f07c90', red: '#d8344c' }, (x, v, ax, m) => {
  if (m !== 'skin') return;
  if (disc(ax - 0.36, v + 0.24, 0.075, 0.05) < 0) return 'orange';
  if (disc(ax - 0.46, v + 0.16, 0.07, 0.05) < 0) return 'rose';
  if (disc(ax - 0.27, v + 0.33, 0.06, 0.055) < 0) return 'green';
  if (min(hypot(ax - 0.3, v + 0.56), hypot(ax - 0.12, v + 0.68)) < 0.042) return 'red';
});

// --- Dwarf Factory: The Haunted 4. A scene inside the key: x, y and z are those of the key itself.
const hauntedRay = [-0.15, 0.484, -0.862], hauntedSun = [-0.566, 0.066, 0.832];
const hauntedDust = (x, y, z) => { const k = sin(floor(x * 28) * 12.99 + floor(y * 28) * 78.23 + floor(z * 28) * 37.72) * 43758.5; return k - floor(k); };
const hauntedBlock = (paints, scene) => ({ paints: hauntedInsideTones(paints, { spark: { c: '#c8c4e4', clear: 0.5 }, glint: { c: '#a8a8d0', clear: 0.5 } }), mark(x, y, z) {
  const s = max(abs(x), abs(y - 0.04));
  if (z > 1.18 && s > 0.662 && s < 0.695 && (y < -0.5 || x > 0.5)) return 'glint';
  if (z < 0.4 + 0.03 * sin(x * 7 + y * 5)) return hauntedDust(x, y, z) > 0.985 ? 'spark' : 'deep1';
  if (hauntedDust(x, y, z) > 0.985) return 'spark';
  return hauntedInsideWalk(scene, x, y, z, ...hauntedRay, hauntedSun, 2);
} });
/** Net of cells, like the sea seen from far above: distance to the nearest seam, and which cell this is. */
let hauntedCell = 0;
const hauntedNet = (x, y, k) => { let a = 9, b = 9; const i = floor(x * k), j = floor(y * k); for (let p = -1; p < 2; p++) for (let q = -1; q < 2; q++) { const h = sin((i + p) * 127.1 + (j + q) * 311.7) * 4375.85, g = sin((i + p) * 269.5 + (j + q) * 183.3) * 4375.85, d = hypot(i + p + 0.15 + 0.7 * (h - floor(h)) - x * k, j + q + 0.15 + 0.7 * (g - floor(g)) - y * k); if (d < a) { b = a; a = d; hauntedCell = h - floor(h); } else if (d < b) b = d; } return (b - a) / k; };
const hauntedBump = (x, y, z, r, k = 14) => { const d = hypot(x, y, z) - r; return d < 0.1 ? (d + 0.05 * sin(x * k) * sin(y * k + 1) * sin(z * k + 2)) * 0.7 : d; };
/** An open flower lying flat, n petals. */
const hauntedBloom = (x, y, z, r, n) => { const g = hypot(x, y); return max(g - r * (0.78 + 0.24 * cos(atan2(y, x) * n)), abs(z - g * 0.35) - 0.07) * 0.6; };

const hauntedisland = hauntedBlock({ sea: '#161840', deep: '#101230', seam: '#4e4284', petal: '#f05a28', gold: '#f4c840', frog: '#a4d434', black: '#1c2420', rust: '#8a4a28', coral: '#e85c34', moss: '#3e3e30', leaf: '#4c8a34' }, (x, y, z) => {
  hauntedInsidePut(z - 0.42 - 0.04 * noise(x * 4, y * 4, 1, 3), 'sea'); if (z < 0.5) { if (x + 0.3 * y < 0.1) { if (hauntedNet(x, y, 3.4) < 0.045) hauntedInsideM = 'seam'; } else if (hauntedNet(x, y, 5) < 0.05) hauntedInsideM = 'moss'; }
  // Two orange blooms, a striped head with a big eye, a crooked stem down to the coral.
  hauntedInsidePut(hauntedBloom(x + 0.34, y - 0.4, z - 1.02, 0.36, 7), 'petal'); hauntedInsidePut(hauntedBloom(x + 0.34, y - 0.4, z - 1.1, 0.19, 5), 'petal'); hauntedInsidePut(hauntedInsideEgg(x + 0.33, y - 0.36, z - 1.14, 0.07, 0.07), 'gold');
  hauntedInsidePut(hauntedBloom(x - 0.32, y - 0.38, z - 1.0, 0.22, 6), 'petal'); hauntedInsidePut(hauntedInsideEgg(x - 0.32, y - 0.38, z - 1.05, 0.045, 0.045), 'gold');
  hauntedInsidePut(hauntedInsideLimb(x, y, z, -0.06, -0.06, 0.92, 0.12, -0.2, 0.88, 0.17, 0.11), 'frog');
  if (hauntedInsideM === 'frog' && abs((((x * 0.7 + y * 0.7 + 9) * 6) % 1) - 0.5) < 0.12) hauntedInsideM = 'black';
  hauntedInsidePut(hauntedInsideEgg(x + 0.12, y + 0.16, z - 1.0, 0.09, 0.09, 0.08), 'black'); hauntedInsidePut(hauntedInsideEgg(x + 0.13, y + 0.2, z - 1.06, 0.022, 0.022), 'gold');
  hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.1, -0.14, 0.75, 0.4, -0.4, 0.5, 0.07, 0.12), 'rust'); hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.05, -0.2, 0.7, -0.05, -0.4, 0.5, 0.05), 'leaf'); hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.2, -0.25, 0.7, 0.18, -0.5, 0.5, 0.045), 'frog');
  hauntedInsidePut(hauntedBump(x + 0.42, y - 0.02, z - 0.75, 0.16), 'rust'); hauntedInsidePut(hauntedBump(x - 0.6, y + 0.5, z - 0.56, 0.24, 20), 'coral'); hauntedInsidePut(hauntedBump(x - 0.62, y - 0.4, z - 0.7, 0.14, 20), 'coral');
});

const hauntedWhale = [[0.56, -0.36, 0.76, 0.13], [0.34, -0.33, 0.8, 0.23], [0.04, -0.24, 0.82, 0.27], [-0.22, -0.04, 0.86, 0.21], [-0.32, 0.2, 0.92, 0.15], [-0.22, 0.44, 0.98, 0.11], [0.0, 0.52, 1.02, 0.07]];
const hauntedlight = hauntedBlock({ sea: '#1c1640', deep: '#130f30', seam: '#644a90', whale: '#86c83c', tail: '#34b04c', stripe: '#2c5230', dot: '#f08030', white: '#eceaf0', black: '#24242c', rust: '#b05024', moss: '#58843c', red: '#c8242c' }, (x, y, z) => {
  hauntedInsidePut(z - 0.42, 'sea'); if (z < 0.46 && hauntedNet(x, y, 4.4) < 0.045) hauntedInsideM = 'seam';
  // The whale curls round, tail in the air.
  let d = 9, k = 0; for (let i = 1; i < 7; i++) { const [a, b, c, r] = hauntedWhale[i - 1], [e, f, g, q] = hauntedWhale[i], l = hauntedInsideLimb(x, y, z, a, b, c, e, f, g, r, q); if (l < d) { d = l; k = i; } }
  hauntedInsidePut(d, k > 4 ? 'tail' : 'whale');
  if (d < 0.02) { const b = hypot(x - 0.1, y - 0.2); if (k < 5 && z > 0.8 && abs(((b * 5.5 + 0.35 * sin(x * 11 + y * 5)) % 1) - 0.5) < 0.11 && b > 0.3 && b < 0.62) hauntedInsideM = 'stripe'; if (k > 3 && k < 6 && hauntedNet(x + z, y, 8) > 0.075) hauntedInsideM = 'dot'; }
  hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.02, 0.53, 1.02, 0.16, 0.66, 1.04, 0.06, 0.03), 'tail'); hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.02, 0.51, 1.02, 0.16, 0.38, 1.02, 0.06, 0.03), 'tail');
  hauntedInsidePut(hauntedInsideEgg(x + 0.28, y + 0.42, z - 0.6, 0.24, 0.08, 0.06), 'tail'); hauntedInsidePut(hauntedInsideBox(x - 0.55, y + 0.52, z - 0.55, 0.15, 0.04, 0.05), 'red');
  // Lighthouse, corals and weed.
  hauntedInsidePut(hauntedInsideEgg(x - 0.42, y - 0.34, z - 1.0, 0.11, 0.11), 'white'); if (hauntedInsideM === 'white' && z > 1.06 && hauntedNet(x, y, 12) < 0.02) hauntedInsideM = 'black';
  hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.42, 0.34, 0.92, 0.5, 0.22, 0.5, 0.075, 0.11), ((z * 7) % 1) > 0.5 ? 'white' : 'dot');
  hauntedInsidePut(hauntedBump(x - 0.16, y - 0.4, z - 0.72, 0.17, 18), 'rust'); hauntedInsidePut(hauntedBump(x + 0.55, y + 0.45, z - 0.55, 0.18, 18), 'rust'); hauntedInsidePut(hauntedBump(x - 0.68, y - 0.1, z - 0.6, 0.16, 22), 'moss'); hauntedInsidePut(hauntedBump(x - 0.72, y - 0.44, z - 0.7, 0.13, 22), 'rust');
});

const hauntedhippo = hauntedBlock({ rock: '#332a58', deep: '#1c163c', pale: '#54467a', skin: '#a0d428', fin: '#3aa050', stripe: '#2a4a34', dot: '#f0802c', rust: '#b4541c', gold: '#e8b43c', ring: '#a03c50' }, (x, y, z) => {
  const h = noise(x * 5, y * 5, 2, 7); hauntedInsidePut((z - 0.36 - 0.22 * h * hauntedSmooth((y + 0.95) / 0.5)) * 0.8, h > 0.62 ? 'pale' : h < 0.4 ? 'deep' : 'rock');
  // The hippo lies on its side, head hanging down in front.
  hauntedInsidePut(hauntedInsideEgg((x - 0.1) * 0.96 + (y - 0.16) * 0.27, (y - 0.16) * 0.96 - (x - 0.1) * 0.27, z - 0.84, 0.44, 0.29, 0.25), 'skin'); hauntedInsidePut(hauntedInsideLimb(x, y, z, -0.14, 0.04, 0.84, -0.3, -0.2, 0.76, 0.19, 0.14), 'skin'); hauntedInsidePut(hauntedInsideLimb(x, y, z, -0.3, -0.2, 0.76, -0.26, -0.44, 0.6, 0.14, 0.13), 'skin');
  hauntedInsidePut(hauntedInsideLimb(x, y, z, -0.38, -0.12, 0.86, -0.42, -0.04, 0.95, 0.05), 'skin'); hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.12, -0.05, 0.76, 0.1, -0.3, 0.56, 0.1, 0.08), 'skin');
  if (hauntedInsideM === 'skin' && z > 0.86) { const a = y - 0.2 + 0.25 * x; if (abs(a) < 0.022 || abs(abs(((x + 0.9 * abs(a)) * 5.5 + 9) % 1 - 0.5) - 0.45) < 0.1 && abs(a) < 0.17) hauntedInsideM = 'stripe'; else if (hypot(((x * 4.4 + 9.2) % 1) - 0.5, abs(a) * 4.4 - 0.62) < 0.2) hauntedInsideM = 'dot'; }
  hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.42, 0.06, 0.84, 0.66, -0.06, 0.78, 0.14, 0.05), 'fin'); hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.5, 0.06, 0.84, 0.68, 0.16, 0.84, 0.07, 0.03), 'fin');
  // Corals behind, a knobbly fir in front, two red rings on the rock.
  hauntedInsidePut(hauntedBump(x + 0.44, y - 0.52, z - 0.9, 0.12, 24), 'gold'); hauntedInsidePut(hauntedBump(x + 0.2, y - 0.62, z - 0.98, 0.14, 24), 'rust');
  const r = hypot(x - 0.52, y + 0.42); if (r < 0.4) hauntedInsidePut((r - 0.24 * (1 - (z - 0.42) / 0.62) - 0.03 * sin(z * 40) * sin(atan2(y + 0.42, x - 0.52) * 6)) * 0.6, z > 0.9 ? 'gold' : 'rust');
  hauntedInsidePut(hypot(hypot((x - 0.4) * 0.8, y + 0.16) - 0.14, z - 0.62) - 0.04, 'ring');
});
const hauntedSmooth = (t) => { const k = max(0, min(1, t)); return k * k * (3 - 2 * k); };

const hauntedanura = hauntedBlock({ sea: '#28205c', deep: '#1a143e', ring: '#7468ac', white: '#e4e8f0', frog: '#98cc3c', green: '#3c9c54', black: '#22242c', rust: '#d06424', blue: '#2090d0', cloud: '#b8ccd4' }, (x, y, z) => {
  hauntedInsidePut(z - 0.42, 'sea');
  if (z < 0.46) { const s = hauntedNet(x, y, 2.6), q = hauntedCell; hauntedInsideM = 'deep'; let a = 9; const i = floor(x * 2.4), j = floor(y * 2.4); for (let p = -1; p < 2; p++) for (let o = -1; o < 2; o++) { const h = sin((i + p) * 127.1 + (j + o) * 311.7) * 4375.85, g = h - floor(h); a = min(a, hypot(i + p + 0.3 + 0.4 * g - x * 2.4, j + o + 0.7 - 0.4 * g - y * 2.4)); } if (abs(a - 0.4) < 0.09 || abs(a - 0.14) < 0.07) hauntedInsideM = 'ring'; else if (a < 0.4 || q > 0.8 + s) hauntedInsideM = 'sea'; }
  // The frog looks out of a round hatch.
  const g = hypot(x + 0.06, y - 0.2); hauntedInsidePut(max(g - 0.44, abs(z - 0.66) - 0.04), abs(g - 0.4) < 0.05 || abs(g - 0.27) < 0.03 ? 'ring' : 'sea'); hauntedInsidePut(hauntedInsideEgg(x + 0.06, y - 0.2, z - 0.76, 0.23, 0.23, 0.12), 'white');
  hauntedInsidePut(hauntedInsideEgg(x + 0.06, y - 0.2, z - 0.94, 0.21, 0.19, 0.16), 'frog'); if (hauntedInsideM === 'frog') { if (z > 0.98 && y > 0.2 && abs(((x * 9 + 9.5) % 1) - 0.5) < 0.2) hauntedInsideM = 'green'; if (y < 0.2 && abs(z - 0.87 - 0.6 * (x + 0.06) ** 2) < 0.018) hauntedInsideM = 'black'; }
  hauntedInsidePut(hauntedInsideEgg(abs(x + 0.06) - 0.1, y - 0.06, z - 1.0, 0.075, 0.07), 'white'); hauntedInsidePut(hauntedInsideEgg(abs(x + 0.06) - 0.09, y + 0.0, z - 1.03, 0.035, 0.03), 'black');
  hauntedInsidePut(hauntedInsideEgg(x + 0.42, y - 0.54, z - 0.98, 0.16, 0.11, 0.06), 'cloud'); hauntedInsidePut(hauntedBump(x - 0.06, y - 0.6, z - 0.96, 0.08, 24), 'rust');
  // A blue bird on its coral.
  hauntedInsidePut(hauntedInsideEgg((x - 0.46) * 0.8 + (z - 0.72) * 0.6, y + 0.3, (z - 0.72) * 0.8 - (x - 0.46) * 0.6, 0.12, 0.12, 0.17), 'blue'); hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.34, -0.3, 0.72, 0.14, -0.36, 0.66, 0.08, 0.02), 'blue'); hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.48, -0.2, 0.84, 0.52, -0.12, 0.98, 0.09, 0.05), 'green'); hauntedInsidePut(hauntedInsideLimb(x, y, z, 0.6, -0.34, 0.7, 0.68, -0.4, 0.56, 0.07, 0.04), 'green');
  hauntedInsidePut(hauntedBloom(x - 0.46, y + 0.38, z - 0.52, 0.32, 8), 'rust'); hauntedInsidePut(hauntedBump(x + 0.6, y + 0.5, z - 0.55, 0.11, 24), 'rust'); hauntedInsidePut(hauntedBump(x - 0.64, y - 0.4, z - 0.74, 0.07, 24), 'rust');
});

// --- Dwarf Factory: The Camper Badge. The emblem on top, and what the bundle below is made of.
const camperArt = (paints, badge, side) => ({ paints, mark(x, y, z, m) {
  if (m === 'patch') { const p = x * 1.1, q = y * 1.1; return badge(p, q, hypot(p, q)); }
  if (m === 'rim') { const a = abs(x) > abs(y) ? y : x; return badge.knots?.(x, y) ?? (noise(x * 5, y * 5, 1, 9) > 0.72 && abs(a) < 0.6 ? 'wrap' : undefined); }
  const s = abs(y) > abs(x) ? x : y + 3;
  return side(s, z, m, x, y);
} });

const camperflame = [0.02, -0.36, 0.2, -0.32, 0.31, -0.16, 0.3, 0.02, 0.36, 0.18, 0.24, 0.12, 0.22, 0.3, 0.1, 0.44, 0.08, 0.24, -0.04, 0.14, -0.12, 0.2, -0.16, 0.08, -0.27, 0.02, -0.33, -0.16, -0.2, -0.32];
const camperOcta = (x, y) => max(abs(x), abs(y), (abs(x) + abs(y)) * 0.76);
const camperfireside = camperArt({ wrap: '#5a4038', cream: '#c8b8a0', stitch: '#ee7424', red: '#e4301c', orange: '#f49424', core: '#f8c44c', bark: '#c8704a', deep: '#5a241c', moss: '#2e6446', rope: '#dcb88c', dark: '#5a3426' }, (x, y, r) => {
  const f = poly(x * 0.86, y * 0.86, camperflame);
  if (f < 0) return poly(x * 2.1 + 0.02, (y + 0.12) * 2.1, camperflame) < 0 ? 'red' : f < -0.05 ? (f < -0.1 ? 'core' : 'orange') : 'red';
  const o = camperOcta(x, y), t = abs(x) > abs(y) ? y : x;
  if (abs(o - 0.5) < 0.12 && abs(abs(t) - 0.22) < 0.035) return 'stitch';
  if (abs(o - 0.5) < 0.04) return 'cream';
}, (s, z, m) => {
  // A cord wound twice round split logs with moss between them.
  const g = 0.6 + 0.05 * sin(s * 2.4), a = abs(z - g) - 0.04, b = abs(z - g + 0.15 + 0.03 * sin(s * 3)) - 0.04;
  if (min(a, b) < 0.03) return min(a, b) < 0 && floor(s * 9 + z * 12) % 5 ? 'rope' : 'dark';
  // Upright splinters, each its own shade.
  const i = floor(s * 6.5 + 0.5 * noise(s * 3, z * 2, 1, 4)), n = noise(i * 3.7, 2, z * 1.3, 8), f = s * 6.5 + 0.5 * noise(s * 3, z * 2, 1, 4) - i;
  if (n < 0.32) return 'moss';
  return f < 0.2 ? 'deep' : n > 0.55 ? 'bark' : undefined;
});

const camperpad = [[-0.02, -0.17, 0.2, 0.15], [-0.25, 0.06, 0.075, 0.11], [-0.1, 0.19, 0.075, 0.125], [0.08, 0.19, 0.075, 0.125], [0.24, 0.06, 0.075, 0.11]];
const campersavage = camperArt({ wrap: '#7a6a60', cream: '#d8cbb0', pad: '#e8bfa0', light: '#4a7a54', lace: '#dcc09c', fold: '#5c1a1e', roll: '#4a6a4c', dark: '#22362a' }, (x, y) => {
  let d = 9; for (const [a, b, c, e] of camperpad) d = min(d, disc(x - a, y - b, c, e));
  if (d < 0) return 'pad';
  if (d < 0.06) return undefined;
  if (d < 0.115) return 'cream';
  const o = camperOcta(x, y); if (abs(o - 0.54) < 0.03 && noise(x * 9, y * 9, 1, 3) > 0.4) return 'light';
}, (s, z, m) => {
  // Leather in two folds, laced down over a green blanket.
  for (const [p, q] of [[-0.62, 0.1], [0.05, -0.1], [0.62, 0.12], [2.45, 0.1], [3.0, -0.12], [3.55, 0.1]]) if (line(s, z, p, 0.56, p + q, 0.16, 0.055) < 0) return 'lace';
  if (m === 'body') return abs(z - 0.62 - 0.03 * sin(s * 4)) < 0.028 ? 'fold' : undefined;
  return abs(z - 0.22 - 0.03 * sin(s * 3)) < 0.025 ? 'dark' : z < 0.14 ? 'roll' : undefined;
});

const campersupporter = camperArt({ wrap: '#5a4a44', ring: '#a82430', cream: '#e4d8c4', hole: '#b08a78', pad: '#a89878', strap: '#8cae90', buckle: '#34363c', label: '#c84034', tan: '#e4c49c', edge: '#5c8c64', piping: '#a4b48c', dark: '#24402e', clip: '#e88a30' }, (x, y, r) => {
  if (abs(r - 0.52) < 0.05) return 'ring';
  // Two sticking plasters laid across each other.
  const p = (x + y) * 0.707, q = (y - x) * 0.707, a = rect(p, q, 0.42, 0.14, 0.14), b = rect(p, q, 0.14, 0.38, 0.14);
  if (a < 0) return rect(p, q, 0.13, 0.085) < 0 ? 'pad' : a < -0.04 && hypot(camperHoles(p), abs(q) - 0.045) < 0.034 ? 'hole' : 'cream';
  if (b < 0) return b < -0.04 && hypot(abs(p) - 0.045, camperHoles(q)) < 0.034 ? 'hole' : 'cream';
}, (s, z, m, x, y) => {
  if (z > 0.82) return noise(s * 12, z * 12, 1, 3) > 0.55 ? 'edge' : undefined;
  if (abs(z - 0.43 - 0.05 * cos(s * 3)) < 0.035) return 'piping';
  if (abs(y) >= abs(x)) {
    if (abs(s) < 0.14 && abs(z - 0.56) < 0.11) return 'buckle';
    if (abs(s) < 0.09) return 'strap';
    if (abs(abs(s) - 0.42) < 0.07 && z > 0.4) return 'strap';
    if (rect(s - 0.62, z - 0.22, 0.17, 0.11) < 0) return rect(s - 0.62, z - 0.22, 0.11, 0.05) < 0 ? 'tan' : 'label';
  } else {
    if (line(s, z, 2.95, 0.66, 2.95, 0.3, 0.06) < 0) return z > 0.42 && z < 0.56 ? 'clip' : 'label';
    if (abs(((z + 9) / 0.17) % 1 - 0.5) < 0.1 && abs(s - 3) < 0.6) return 'dark';
  }
});
const camperHoles = (p) => { const a = abs(p); return min(abs(a - 0.2), abs(a - 0.3)); };

const campercompass = camperArt({ wrap: '#6a4438', ring: '#6c9470', amber: '#d8743a', leaf: '#9cc09a', bead: '#8a6248', red: '#e0282c', steel: '#d4d8dc', ink: '#2a2c34', line: '#cfe2c6', dark: '#1e3a2c', wood: '#c47a4a', deep: '#5c2620' }, (x, y, r) => {
  // The needle lies across a dial of four leaves.
  const p = x * 0.42 + y * 0.907, q = x * 0.907 - y * 0.42;
  if (r < 0.075) return 'ink';
  if (abs(p) * 0.34 + abs(q) < 0.18) return abs(q) + abs(p) * 0.3 < 0.07 && abs(p) < 0.22 ? 'ink' : p > -0.02 ? 'red' : 'steel';
  if (abs(r - 0.57) < 0.055) return noise(atan2(y, x) * 4, 1, 1, 5) > 0.66 ? 'amber' : 'ring';
  for (const [a, b, t] of [[-0.36, 0.2, 0.5], [0.34, 0.24, -0.7], [0.28, -0.32, 0.6], [-0.22, -0.4, -0.3]]) { const u = (x - a) * cos(t) + (y - b) * sin(t), w = (y - b) * cos(t) - (x - a) * sin(t); if (disc(u, w, 0.17, 0.11) < 0) return 'leaf'; }
  if (abs(r - 0.36) < 0.03 && abs(x) < 0.16) return 'bead';
}, (s, z, m) => {
  if (m === 'lower') { const w = hypot(((s * 1.6 + 9) % 1) - 0.5, z - 0.16) + 0.2 * noise(s * 3, z * 3, 1, 2); return (w * 11) % 1 > 0.5 ? 'wood' : noise(s * 7, z * 3, 2, 6) > 0.6 ? 'deep' : undefined; }
  // Height lines of a map.
  const h = noise(s * 1.5, 1.0, z * 1.8, 21) * 5.5; if (h % 1 < 0.2) return 'line';
  if (z < 0.46 && z > 0.4) return 'dark';
});

// --- Dwarf Factory: ArtiSanta Factory. A scene in the glass, seen from the front and a little from above.
const santaAxes = hauntedInsideAxes(0.5), santaSun = santaAxes.map((a) => hauntedInsideDot(a, -0.566, 0.066, 0.832)), santaStep = [0, -sin(0.5), -cos(0.5)];
const santaGlobe = (paints, scene) => ({ paints: hauntedInsideTones(paints), mark(x, y, z, m) {
  if (m !== 'body') return;
  const k = 1.05, X = x * k, Y = y * k, Z = (z - 1.34) * k, [a, b, c] = santaAxes;
  return hauntedInsideWalk((u, w, f) => { hauntedInsidePut(max(w + 0.48 - 0.02 * sin(u * 9 + f * 5), hypot(u, w, f) - 0.8), 'snow'); scene(u, w, f, abs(u)); }, hauntedInsideDot(a, X, Y, Z), hauntedInsideDot(b, X, Y, Z), hauntedInsideDot(c, X, Y, Z), ...santaStep, santaSun, 1.7);
} });
const santaGift = (u, w, f, r, box, bow) => { hauntedInsidePut(hauntedInsideBox(u, w, f, r, r * 0.8, r), box); hauntedInsideInk(min(abs(u), abs(f)) - r * 0.2, bow); hauntedInsidePut(hauntedInsideEgg(abs(u) - r * 0.35, w - r * 0.95, f, r * 0.4, r * 0.25, r * 0.25), bow); };
/** A little fir: three skirts. */
const santaFir = (u, w, f, r, h, m) => { const g = hypot(u, f), t = w / h; for (let i = 0; i < 3; i++) hauntedInsidePut(max((g - r * (1 - 0.24 * i) * (1.25 - 3 * (t - i * 0.28))) * 0.7, i * 0.28 - t), m); };

const santapere = santaGlobe({ snow: '#dfe6ea', red: '#d0382a', white: '#f2ece2', skin: '#e8a082', ink: '#26222a', gold: '#e8b030', fir: '#2a9c4c', blue: '#1e78a4', brown: '#8a5a34', orange: '#dc7a30' }, (u, w, f) => {
  // Santa with his head thrown back, drinking.
  hauntedInsidePut(hauntedInsideEgg(u + 0.05, w + 0.13, f, 0.38, 0.36, 0.33), 'red');
  hauntedInsideInk(abs(w + 0.24) - 0.05, 'ink'); hauntedInsideInk(max(abs(u + 0.22) - 0.06, abs(w + 0.24) - 0.075, -f), 'gold');
  if (f > 0) hauntedInsideInk(max(abs(u + 0.24 + 0.1 * w) - 0.045, -w - 0.18), 'white');
  hauntedInsidePut(hauntedInsideEgg(u + 0.05, w + 0.42, f, 0.42, 0.1, 0.37), 'white');
  hauntedInsidePut(hauntedInsideLimb(u, w, f, -0.32, 0.02, 0.05, -0.46, 0.3, 0.12, 0.13, 0.1), 'red'); hauntedInsidePut(hauntedInsideEgg(u + 0.42, w - 0.42, f - 0.16, 0.12, 0.13), 'ink');
  hauntedInsidePut(hauntedInsideLimb(u, w, f, 0.26, 0.04, 0.08, 0.4, 0.04, 0.26, 0.13, 0.1), 'red'); hauntedInsidePut(hauntedInsideEgg(u - 0.4, w - 0.14, f - 0.34, 0.11, 0.12), 'ink');
  hauntedInsidePut(hauntedInsideEgg(u + 0.08, w - 0.32, f - 0.16, 0.29, 0.29, 0.25), 'white');
  hauntedInsidePut(hauntedInsideEgg(u - 0.03, w - 0.5, f - 0.26, 0.15, 0.12, 0.14), 'skin'); hauntedInsidePut(hauntedInsideEgg(u, w - 0.46, f - 0.41, 0.055, 0.055), 'red');
  hauntedInsidePut(hauntedInsideLimb(u, w, f, 0.06, 0.72, 0.1, 0.3, 0.46, 0.22, 0.07, 0.07), 'white');
  hauntedInsidePut(hauntedInsideLimb(u, w, f, 0.22, 0.62, 0.02, 0.44, 0.42, 0.06, 0.18, 0.09), 'red'); hauntedInsidePut(hauntedInsideEgg(u - 0.5, w - 0.32, f - 0.12, 0.085, 0.085), 'white');
  hauntedInsidePut(hauntedInsideLimb(u, w, f, 0.2, 0.44, 0.38, 0.3, 0.32, 0.46, 0.075), 'brown');
  // Presents and a small tree in the snow.
  hauntedInsidePut(hauntedInsideEgg(u - 0.66, w - 0.02, f + 0.1, 0.1, 0.1), 'orange');
  if (w < 0) { santaGift(u - 0.5, w + 0.36, f - 0.2, 0.15, 'gold', 'red'); santaGift(u - 0.2, w + 0.44, f - 0.46, 0.14, 'blue', 'gold'); santaGift(u + 0.62, w + 0.22, f, 0.13, 'blue', 'orange'); santaFir(u + 0.24, w + 0.52, f - 0.46, 0.13, 0.32, 'fir'); hauntedInsidePut(hauntedInsideEgg(u + 0.24, w + 0.19, f - 0.46, 0.05, 0.05), 'gold'); }
});

const santafrosty = santaGlobe({ snow: '#dfe6ea', white: '#e8edf0', red: '#c8282a', green: '#1c8450', ink: '#26242c', carrot: '#ee9a24', wood: '#4a4a5c', leaf: '#a0482a' }, (u, w, f) => {
  hauntedInsidePut(hauntedInsideEgg(u + 0.02, w + 0.2, f, 0.5, 0.42, 0.44), 'white');
  if (f > 0.2) for (let i = 0; i < 3; i++) hauntedInsidePut(hauntedInsideEgg(u + 0.12 + 0.02 * i, w - 0.06 + 0.15 * i, f - 0.41 - 0.02 * i, 0.055, 0.055), 'ink');
  hauntedInsidePut(hauntedInsideEgg(u, w - 0.4, f - 0.06, 0.34, 0.29, 0.3), 'white');
  if (f > 0.2 && w > 0.2) {
    hauntedInsidePut(hauntedInsideEgg(abs(u - 0.0) - 0.12, w - 0.52, f - 0.3, 0.045, 0.05), 'ink');
    hauntedInsidePut(hauntedInsideLimb(u, w, f, 0, 0.42, 0.32, -0.04, 0.37, 0.5, 0.06, 0.03), 'carrot');
    const k = min(2, max(-2, round(u / 0.075))); hauntedInsidePut(hauntedInsideEgg(u - k * 0.075, w - 0.27 - 0.018 * k * k, f - 0.34 + 0.012 * k * k, 0.026, 0.026), 'ink');
  }
  // Checked scarf, one end hanging.
  const s = hypot(hypot(u, f - 0.03) - 0.31, (w - 0.15) * 0.8) - 0.085, e = hauntedInsideLimb(u, w, f, -0.28, 0.12, 0.3, -0.36, -0.16, 0.42, 0.09), t = floor((atan2(u, f) + 9) / 0.36) & 1, r = floor((w + 9) / 0.1) & 1;
  hauntedInsidePut(s, t ? 'green' : 'red'); hauntedInsidePut(e, r ? 'green' : 'red');
  // Knitted hat with its rim and bobble.
  hauntedInsidePut(hauntedInsideEgg(u - 0.09, w - 0.72, f - 0.02, 0.26, 0.16, 0.22), 'red'); hauntedInsideInk(abs(w - 0.74 - 0.1 * u) - 0.03, 'green');
  hauntedInsidePut(max(hauntedInsideEgg(u - 0.06, w - 0.61, f - 0.04, 0.34, 0.075, 0.3)), 'white'); hauntedInsidePut(hauntedInsideEgg(u - 0.44, w - 0.56, f, 0.09, 0.09), 'white');
  // Mittens, a walking stick, fallen leaves.
  hauntedInsidePut(hauntedInsideLimb(u, w, f, -0.36, 0.0, 0.1, -0.5, 0.3, 0.14, 0.035), 'wood'); hauntedInsidePut(hauntedInsideEgg(u + 0.52, w - 0.42, f - 0.14, 0.13, 0.13), 'red'); hauntedInsidePut(hauntedInsideEgg(u + 0.5, w - 0.3, f - 0.14, 0.11, 0.045), 'white');
  hauntedInsidePut(hauntedInsideEgg(u - 0.5, w - 0.16, f - 0.24, 0.1, 0.13), 'red'); hauntedInsidePut(hauntedInsideLimb(u, w, f, 0.52, 0.1, 0.32, 0.54, -0.5, 0.32, 0.03), 'wood');
  if (w < -0.4) { hauntedInsidePut(hauntedInsideEgg(u + 0.16, w + 0.5, f - 0.62, 0.08, 0.03, 0.05), 'leaf'); hauntedInsidePut(hauntedInsideEgg(u - 0.4, w + 0.49, f - 0.5, 0.08, 0.03, 0.05), 'leaf'); }
});

const santayule = santaGlobe({ snow: '#cfe4dc', leaf: '#3cc04c', deep: '#128048', red: '#d83828', orange: '#ee8c2c', bear: '#d87c30', white: '#f0ece4', gift: '#2a9c5c', horse: '#a06a34', ink: '#3c4248' }, (u, w, f, a) => {
  // Two skirts of soft pointed boughs with a darker gap between them, hung with balls.
  const g = hypot(u, f), t = atan2(u, f), c = 0.07 * cos(t * 5 + 0.6);
  hauntedInsidePut(max(g - 0.42 + 0.3 * (w + 0.3), abs(w + 0.2) - 0.36) * 0.7, 'deep');
  hauntedInsidePut(max((g - 0.6 + 0.85 * (w - 0.02) - c) * 0.65, (0.02 - w - 1.3 * c) * 0.8, w - 0.55), 'leaf');
  hauntedInsidePut(max((g - 0.4 + 0.8 * (w - 0.42) - 0.7 * c) * 0.7, (0.4 - w - c) * 0.8), 'leaf');
  hauntedInsidePut(hauntedInsideEgg(u, w - 0.8, f - 0.02, 0.09, 0.09), 'red');
  for (const [p, q, r, s, m] of [[-0.1, 0.13, 0.55, 0.075, 'red'], [0.13, 0.1, 0.55, 0.055, 'orange'], [0.36, 0.3, 0.34, 0.09, 'orange'], [-0.4, 0.34, 0.26, 0.085, 'orange'], [-0.16, 0.46, 0.36, 0.05, 'orange'], [0.2, 0.52, 0.32, 0.05, 'red'], [0.02, 0.62, 0.26, 0.045, 'orange'], [0.64, 0.05, 0.12, 0.09, 'red'], [-0.52, -0.1, 0.3, 0.075, 'leaf']]) hauntedInsidePut(hauntedInsideEgg(u - p, w - q, f - r, s, s), m);
  if (w > 0) return;
  // The bear in his red hat with a fish, a present, a rocking horse.
  const b = (u + 0.1) * 0.8, W = w; w = (w + 0.42) * 0.8 - 0.4; f = (f - 0.6) * 0.8 + 0.5;
  hauntedInsidePut(hauntedInsideEgg(b, w + 0.42, f - 0.5, 0.12, 0.13), 'bear'); hauntedInsidePut(hauntedInsideEgg(b, w + 0.24, f - 0.52, 0.13, 0.115), 'bear'); hauntedInsidePut(hauntedInsideEgg(abs(b) - 0.11, w + 0.16, f - 0.5, 0.045, 0.045), 'bear'); hauntedInsidePut(hauntedInsideEgg(abs(b) - 0.12, w + 0.5, f - 0.62, 0.065, 0.06), 'bear');
  hauntedInsidePut(hauntedInsideEgg(b, w + 0.26, f - 0.63, 0.06, 0.045), 'white'); hauntedInsidePut(hauntedInsideEgg(b, w + 0.4, f - 0.63, 0.035, 0.08), 'ink');
  hauntedInsidePut(hauntedInsideEgg(b - 0.03, w + 0.12, f - 0.52, 0.1, 0.07), 'red'); hauntedInsidePut(hauntedInsideEgg(b - 0.03, w + 0.16, f - 0.53, 0.12, 0.03), 'white');
  w = W;
  santaGift(u - 0.3, w + 0.42, f - 0.46, 0.12, 'gift', 'red'); santaGift(u + 0.62, w + 0.32, f - 0.1, 0.12, 'gift', 'red');
  hauntedInsidePut(hauntedInsideLimb(u, w, f, 0.5, -0.3, 0.36, 0.64, -0.26, 0.2, 0.08), 'horse'); hauntedInsidePut(hauntedInsideLimb(u, w, f, 0.5, -0.28, 0.36, 0.46, -0.14, 0.42, 0.055), 'horse'); hauntedInsidePut(hauntedInsideLimb(u, w, f, 0.54, -0.3, 0.3, 0.54, -0.5, 0.32, 0.035), 'horse');
});

// A number that jumps about from cell to cell, for scattering things.
const uvcherryroll = (a, b, s) => { const t = sin(a * 127.1 + b * 311.7 + s * 74.7) * 43758.5; return t - floor(t); };

// Sweetmas: writing and snow on the tin, icing and stripes on the sweets.
const sweetmasword = write([['SWEETMAS', -0.8, 0.39, 0.126, 0.15, 0]]);
const sweetmastin = (x, y, z, m) => {
  if (m !== 'body') return;
  if (y < -0.8 && abs(x) < 0.86) return sweetmasword(x, z) ? 'white' : undefined;
  if (x > 0.8) for (const [a, b, r] of [[-0.5, 0.42, 0.14], [0.02, 0.36, 0.13], [0.5, 0.42, 0.13], [-0.24, 0.5, 0.05], [0.27, 0.24, 0.05]]) { const u = y - a, w = z - b, t = atan2(u, w); if (hypot(u, w) < r * (0.45 + 0.55 * abs(cos(t * 3)))) return 'white'; }
};
const sweetmasicing = (x, y) => { const u = x - 0.08, w = (y + 0.66) * 1.35, r = hypot(u, w), t = atan2(u, w); return r < 0.25 && (abs(sin(t * 3)) * r < 0.03 || (abs(r - 0.15) < 0.02 && abs(sin(t * 3)) < 0.55)); };
// Which of the small sweets in the heap this is.
const sweetmasheap = (list) => (x, y, z) => list[floor(list.length * uvcherryroll(floor(x * 4.6 + 0.8 * noise(x * 3, y * 3, z * 3, 1)), floor(y * 4.6 + 0.8 * noise(x * 3, y * 3, z * 3, 2)), floor(z * 3)))];
const sweetmasheapa = sweetmasheap([undefined, 'red', 'gold', 'white', 'green', undefined, 'choc']), sweetmasheapb = sweetmasheap(['red', 'choc', 'white', undefined, 'choc', 'red']), sweetmasheapc = sweetmasheap(['nut', 'gold', undefined, 'choc', 'nut', 'red']);
const sweetmassanta = { paints: { white: '#f6f2ec', red: '#d42824', choc: '#6c3a20', gold: '#ecb03c', green: '#5c9c3c' }, mark(x, y, z, m) {
  if (m === 'sweetc') return sweetmasheapa(x, y, z);
  if (m === 'cookie' && y < -0.3) return sweetmasicing(x, y) ? 'white' : undefined;
  if (m === 'cookie') return 'red';
  if (m === 'sweetb' && hypot(x - 0.62, (y + 0.34) * 1.3) < 0.14) return 'red';
  if (m === 'sweeta' && x < -0.3 && y < -0.2 && disc(abs(x + 0.6) - 0.1, (y + 0.5) * 1.3 - 0.03, 0.055, 0.08) < 0) return 'choc';
  return sweetmastin(x, y, z, m);
} };
const sweetmasgingy = { paints: { white: '#f6f2ec', red: '#d42824', teal: '#148478', choc: '#6c3a20', skin: '#d07c2c' }, mark(x, y, z, m) {
  if (m === 'sweetc') return sweetmasheapb(x, y, z);
  if (m === 'hat' && y < -0.27) return 'skin';
  if (m === 'beard') { const X = x * 0.95 + y * 0.31, V = (y * 0.95 - x * 0.31 + 0.08) * 0.65 + (z - 1.37) * 0.76; return abs(V + 0.17 - 1.6 * X * X) < 0.035 && abs(X) < 0.21 ? 'white' : undefined; }
  if (m === 'sweetb') { const t = atan2(x - 0.62, (y + 0.34) * 1.3); return x > 0.3 && y < 0 && sin(t * 5 + 6 * hypot(x - 0.62, y + 0.34)) > 0 ? 'red' : undefined; }
  if (m === 'coat') return z > 1.16 && abs(x) < 0.3 ? 'teal' : undefined;
  if (m === 'cookie' && y > -0.3) return undefined;
  return sweetmastin(x, y, z, m);
} };
const sweetmasnut = { paints: { white: '#f6f2ec', red: '#d8342c', gold: '#e8b040', choc: '#6c3a20', nut: '#c07c38' }, mark(x, y, z, m) {
  if (m === 'sweetc') return sweetmasheapc(x, y, z);
  if (m === 'hat' && y < -0.27) return 'red';
  if (m === 'cookie' && y < -0.3) return abs(sin((x + y * 1.3) * 16)) < 0.25 || abs(sin((x - y * 1.3) * 16)) < 0.25 ? 'red' : undefined;
  if (m === 'cookie') return 'red';
  if (m === 'coat') return abs(z - 1.0) < 0.05 ? 'gold' : undefined;
  if (m === 'hat' && abs(x) < 0.05) return 'red';
  return sweetmastin(x, y, z, m);
} };

// Blobby Cat: the head looks a little upwards, as in the model.
const blobbyV = (y, z) => (z - 1.13) * 0.71 + (y - 0.02) * 0.704;
const blobbyblep = { paints: { tongue: '#ec7c9c', groove: '#c84c74' }, mark(x, y, z, m) {
  const v = blobbyV(y, z) - 0.17; if (y > 0.2 || (m !== 'body' && m !== 'mouth')) return;
  return disc(x, v, 0.19, 0.16) > 0 ? undefined : line(x, v, 0.01, 0.06, 0, -0.08, 0.02) < 0 ? 'groove' : 'tongue';
} };
const blobbycalico = { paints: { tan: '#f4d8ac' }, mark(x, y, z, m) {
  const v = blobbyV(y, z); return m === 'body' && x > 0.3 + 0.55 * max(0, 0.45 - v) ** 2 - 0.25 * max(0, v - 0.3) + 0.03 * sin(v * 9) ? 'tan' : undefined;
} };

// UV Resin Cherry Caps: torn metal leaf, as scraps of any size.
const uvcherryscrap = (x, y, k, seed) => {
  const i = floor(x * k), j = floor(y * k); let d = 9;
  for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) {
    const p = i + a, q = j + b, h = uvcherryroll(p, q, seed), g = uvcherryroll(q, p, seed + 3), u = x * k - p - h, w = y * k - q - g, t = 6.3 * uvcherryroll(p, q, seed + 7);
    d = min(d, max(u * cos(t) + w * sin(t), 0.7 * (u * cos(t + 1.3) + w * sin(t + 1.3)), 1.2 * (u * cos(t + 3) + w * sin(t + 3)), 0.8 * (u * cos(t + 4.8) + w * sin(t + 4.8))) - 0.42 * uvcherryroll(q, p, seed + 5));
  }
  return d;
};
const uvcherryleaf = (c, k, seed, much) => ({ paints: { leaf: { c, metal: true } }, mark(x, y, z) { const w = z > 0.8 ? y : -0.72 - (0.9 - z); return y < 0.75 && abs(x) < 0.7 && uvcherryscrap(x, w, k, seed) < much(x, w) ? 'leaf' : undefined; } });
const uvcherrygold = uvcherryleaf('#e0b04c', 7, 3, (x, w) => (w > 0.35 || w < -0.85 ? -0.4 : -0.02));
const uvcherrysilver = uvcherryleaf('#e8ecf4', 4.4, 5, (x, w) => (w > 0.2 || w < -0.78 ? -0.5 : 0.1));
const uvcherryspeck = uvcherryleaf('#f0c878', 9, 7, (x, w) => (w < -1.2 ? -0.4 : -0.14 - 0.25 * abs(x)));
const uvcherrydust = uvcherryleaf('#dcb868', 11, 2, (x, w) => 0.02 - 1.1 * hypot(x - 0.1, w - 0.42));

// Kappa: freckles, or blood.
const kappaspots = face({ pale: '#f6f2d8', deep: '#2c74b4' }, (x, v, ax, m) => {
  if (m === 'body' && min(disc(ax - 0.77, v + 0.02, 0.055), disc(ax - 0.62, v + 0.08, 0.05), disc(ax - 0.78, v + 0.22, 0.05)) < 0) return 'pale';
  if (m === 'eye' && disc(ax - 0.43, v - 0.3, 0.11, 0.05) < 0) return 'deep';
});
const kappabad = face({ ink: '#201c20', blood: '#cc2030' }, (x, v, ax, m) => {
  if (m === 'eye') return disc(ax - 0.43, v - 0.3, 0.055, 0.11) < 0 ? 'ink' : undefined;
  if (m === 'body' && min(disc(ax - 0.48, v - 0.02, 0.24, 0.08), line(ax, v, 0.44, 0, 0.44, -0.12, 0.06), line(ax, v, 0.62, 0, 0.62, -0.24, 0.06)) < 0) return 'blood';
  if ((m === 'beak' || m === 'lip') && min(rect(x - 0.12, v + 0.42, 0.24, 0.07, 0.04), line(x, v, -0.06, -0.44, -0.08, -0.68, 0.055), line(x, v, 0.2, -0.44, 0.2, -0.58, 0.05)) < 0) return 'blood';
});

const bullfade = (a, b, v) => { const t = min(1, max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
// --- T-Art Universe: Catronaut: what floats behind the glass.
const catronautArt = (paints, draw) => face(paints, (x, v, ax, m) => (m === 'visor' ? draw(x, v - 0.04) : undefined));
const catronautfoil = catronautArt({ rose: '#e070a8', green: '#2c8c84', sky: '#78c0ff', violet: '#8c50d0' }, (x, v) => { const h = noise(x * 5, v * 5 + 0.6 * x, 1, 5); return h > 0.74 ? 'rose' : h > 0.66 ? 'violet' : h < 0.24 ? 'green' : h < 0.29 ? 'sky' : undefined; });
const catronauttai = catronautArt({ gold: '#ecc060' }, (x, v) => (min(stroke(x, v, [-0.7, 0.2, -0.62, 0.34, 0.02, 0.4], 0.055), stroke(x, v, [-0.32, 0.36, -0.26, 0.0, -0.14, -0.42], 0.06),
  abs(disc(x - 0.27, v + 0.16, 0.13, 0.14)) - 0.04, stroke(x, v, [0.42, 0.0, 0.42, -0.24, 0.5, -0.32], 0.042), line(x, v, 0.16, 0.26, 0.4, 0.14, 0.036), stroke(x, v, [0.62, 0.0, 0.62, -0.24, 0.72, -0.24], 0.04), disc(x - 0.66, v - 0.16, 0.055)) < 0 ? 'gold' : undefined));
const catronautburst = catronautArt({ dark: '#7c1014', light: '#ff5a34' }, (x, v) => { const r = hypot(x, v), h = noise(atan2(v, x) * 4.4 + 14, r * 1.6, 1, 3); return r < 0.1 ? 'light' : h > 0.56 && r > 0.18 ? 'dark' : h < 0.32 ? 'light' : undefined; });
const catronautswirl = catronautArt({ orange: '#e0682a', grey: '#94867c', dark: '#40322e' }, (x, v) => { const r = hypot(x, v), t = atan2(v, x) / (2 * PI) + r * 2.4 + 0.5 * noise(x * 3, v * 3, 1, 2), f = t - floor(t); return r < 0.05 ? 'dark' : f < 0.34 ? 'orange' : f > 0.62 && f < 0.8 ? 'grey' : undefined; });

// --- T-Art Universe: King, Sentinel, Bull and Skele Huskey.
const kingpatches = face({ red: '#b42c24' }, (x, v, ax, m) => (m === 'band' && min(max(abs(x + 0.42 + 0.3 * (v - 0.2)) - 0.16, -0.12 - v), max(abs(x - 0.44 - 0.4 * (v - 0.2)) - 0.14, v - 0.44)) < 0 ? 'red' : undefined));
const sentineldrip = face({ pink: '#f4487c' }, (x, v, ax, m) => (m === 'helm' && min(line(x, v, -1.0, 0.72, -0.84, 0.1, 0.12), line(x, v, -0.72, 0.72, -0.7, 0.62, 0.08), line(x, v, 0.86, 0.86, 0.96, 0.6, 0.14)) < 0 ? 'pink' : undefined), -0.2);
const bullLid = (paints, draw) => { const g = glassArt25(paints, draw), w = write([['OI', -0.17, 0.48, 0.17, 0.14, 0]]); return { paints: { ...g.paints, number: '#e8a83c' }, mark: (x, y, z, m) => (m === 'badge' ? (w(x, y) ? 'number' : undefined) : g.mark(x, y, z, m)) }; };
const glassArt25 = (paints, draw) => face(paints, (x, v, ax, m) => (m === 'visor' ? draw(x, v - 0.24, ax) : undefined));
const bullfirstwaves = glassArt25({ teal: '#30c0a0', yellow: '#f4c024', dark: '#2c4438' }, (x, v) => { const w = v - 0.12 * sin(x * 4.4 + 0.6) - 0.12 * x, f = w * 2.9 + 0.6 * noise(x * 2, v * 3, 1, 4) + 0.3, k = f - floor(f); return hypot(x - 0.26, v - 0.24) < 0.1 ? 'dark' : k < 0.5 ? 'teal' : k < 0.74 ? 'yellow' : undefined; });
const bullfirstflame = bullLid({ red: '#ec3030', gold: '#ecb440', smoke: '#6c6870' }, (x, v, ax) => {
  const w = v + 0.08 - 0.15 * sin(x * 4.2 - 1.2) - 0.1 * x;
  if (max(abs(w) - 0.1 + 0.07 * abs(x - 0.3), -0.4 - x) < 0) return 'gold';
  if (max(abs(v - 0.06 - 0.22 * (x + 0.2)) - 0.2 * bullfade(-0.62, -0.2, x) * bullfade(0.4, -0.1, x), abs(x + 0.1) - 0.5) < 0) return 'red';
  return abs(v - 0.2 - 0.12 * sin(x * 4)) < 0.06 && x > 0.1 ? 'smoke' : undefined;
});
const bullfirstleaf = face({ white: '#f4f2f4', red: '#d02c30', glow: '#a02428' }, (x, v, ax, m) => {
  if (m === 'body') { const c = min(disc(ax - 0.76, v + 0.36, 0.13, 0.1), disc(ax - 0.66, v + 0.26, 0.09), disc(ax - 0.84, v + 0.24, 0.09)); return c < -0.045 ? 'red' : c < 0 ? 'white' : undefined; }
  if (m !== 'visor') return undefined;
  const w = v - 0.26, r = hypot(x, w);
  if (min(abs(r - 0.2) - 0.032, r - 0.07, line(x, w, -0.62, -0.1, 0.62, 0.1, 0.028), line(x, w, 0.18, 0.12, 0.3, 0.32, 0.03), line(x, w, -0.18, -0.1, -0.3, -0.26, 0.03), line(x, w, -0.3, -0.26, 0.0, -0.22, 0.026)) < 0) return 'white';
  return abs(hypot(x - 0.52, w + 0.02) - 0.16) < 0.04 ? 'glow' : undefined;
});
const skeleink = (paints, draw) => { const g = glassArt25({ ink: '#26202a', ...paints }, draw); return { paints: g.paints, mark: (x, y, z, m) => (m === 'body' || m === 'half' ? (N(y, z) > 0.4 && disc(x - 0.06, V(y, z) + 0.3, 0.3, 0.27) < 0 ? 'ink' : undefined) : g.mark(x, y, z, m)) }; };
const skelevenom = skeleink({ paint: '#eeb4e4' }, (x, v) => (min(write([['VENOM', -0.64, 0.0, 0.18, 0.2, 0]])(x, v) ? -1 : 1, line(x, v, -0.02, -0.2, -0.02, -0.28, 0.03), line(x, v, 0.32, -0.18, 0.32, -0.27, 0.026)) < 0 ? 'paint' : undefined));
const skelelotus = glassArt25({ gold: '#f8c020', petal: '#b8a0d8' }, (x, v, ax) => { const k = 0.95, u = (v + 0.17) * k, p = (a, r, w) => disc(ax * k * cos(a) - u * sin(a), u * cos(a) + ax * k * sin(a) - r, w, r * 0.95); if (min(p(0, 0.17, 0.09), p(0.62, 0.14, 0.075), disc(ax * k - 0.08, u + 0.03, 0.13, 0.05)) < 0) return 'gold'; return min(p(0.36, 0.19, 0.09), p(1.15, 0.19, 0.08), p(0.85, 0.2, 0.07)) < 0 ? 'petal' : undefined; });
const skelerose = glassArt25({ teal: '#30b8a0', deep: '#1c8474', grey: '#c8c4c4' }, (x, v) => { const r = hypot(x * 0.7, v - 0.02), t = atan2(v - 0.02, x) / (2 * PI) + r * 4.6, f = t - floor(t); if (r < 0.27) return f < 0.62 ? 'teal' : 'deep'; return disc(x - 0.5, v + 0.12, 0.15, 0.09) < 0 ? 'grey' : undefined; });

// --- Amano Studio: Persona Begins: stone with dark grains, and the one that glows along the crack.
const personaSpeck = (names, k, r, seed) => { const s = speck(names, k, r, seed); return (x, y, z, m) => (m === 'hole' ? undefined : s(x, y, z)); };
const personagranite = { paints: { black: '#2c3038', blue: '#3c5488', ash: '#8c949c' }, mark: personaSpeck(['black', 'blue', 'black', 'ash'], 13, 0.34, 3) };
const personaglow = { paints: { night: '#241c5c', sea: { c: '#4cc4ff', glow: '#4cc4ff' } }, mark: (x, y, z, m) => { if (m === 'hole') return undefined; const c = y > 0 ? 0.04 : -0.14; return z > 0.8 && min(abs(x - c) - 0.17, line(x, y, 0, 0.0, 0.62, 0.02, 0.1)) + 0.06 * noise(x * 6, y * 6, 1, 2) < 0.02 ? 'sea' : personaSpeck(['night'], 9, 0.2, 5)(x, y, z, m); } };

// Alps Blanks: a drawn face with glasses, open mouth and stubble; block letters with an orange outline around them.
const alpsblanksInk = [
  [[-0.58, 0.42, -0.5, 0.58, -0.3, 0.66, -0.02, 0.64, 0.16, 0.52, 0.24, 0.32, 0.22, 0.05, 0.17, -0.15, 0.1, -0.34], 0.026],
  [[-0.42, 0.46, -0.24, 0.52, -0.02, 0.47], 0.02], [[-0.44, 0.36, -0.26, 0.42, 0.04, 0.35], 0.02],
  [[-0.56, 0.24, -0.26, 0.24, -0.27, 0.02, -0.54, 0.02, -0.56, 0.24], 0.026], [[-0.14, 0.23, 0.18, 0.2, 0.16, -0.02, -0.12, 0.0, -0.14, 0.23], 0.026], [[-0.26, 0.18, -0.14, 0.17], 0.026], [[0.18, 0.18, 0.32, 0.16], 0.026],
  [[-0.24, 0.04, -0.28, -0.12, -0.14, -0.14, -0.13, 0.0], 0.022], [[0.12, -0.38, 0.2, -0.5, 0.26, -0.56], 0.022],
];
const alpsblankssoyjak = { paints: { ink: '#232228' }, mark(x, y, z) {
  if (z < 0.98) return undefined;
  const w = y - 0.02;
  for (const [p, r] of alpsblanksInk) if (stroke(x, w, p, r) < 0) return 'ink';
  if (min(disc(x + 0.41, w - 0.13, 0.055), disc(x - 0.02, w - 0.11, 0.055), disc(x + 0.2, w + 0.34, 0.1, 0.08)) < 0) return 'ink';
  const o = disc(x + 0.2, w + 0.34, 0.19, 0.16);
  if (o < 0) return o > -0.03 ? 'ink' : undefined;
  const d = disc(x + 0.2, w + 0.26, 0.4, 0.32);
  return d < 0 && w < -0.14 && noise(x * 20, y * 20, 1, 6) > 0.7 ? 'ink' : undefined;
} };

const alpsblanksLetters = [
  ['key', 0.0, 0.0, [0, 1, 0.4, 1, 0.4, 0.68, 0.62, 1, 1, 1, 0.72, 0.5, 1, 0, 0.62, 0, 0.4, 0.34, 0.4, 0, 0, 0]],
  ['key', 0.37, 0.0, [0, 1, 1, 1, 1, 0.74, 0.42, 0.74, 0.42, 0.62, 0.9, 0.62, 0.9, 0.38, 0.42, 0.38, 0.42, 0.26, 1, 0.26, 1, 0, 0, 0]],
  ['key', 0.74, 0.02, [0, 1.12, 0.36, 1.12, 0.5, 0.78, 0.64, 1.12, 1, 1.12, 0.7, 0.4, 0.7, 0, 0.3, 0, 0.3, 0.4]],
  ['con', 0.0, -0.49, [0, 1, 1, 1, 1, 0.68, 0.42, 0.68, 0.42, 0.32, 1, 0.32, 1, 0, 0, 0]],
  ['con', 0.37, -0.49, [0, 1, 1, 1, 1, 0, 0, 0]],
  ['con', 0.74, -0.49, [0, 1, 0.36, 1, 0.64, 0.5, 0.64, 1, 1, 1, 1, 0, 0.64, 0, 0.36, 0.5, 0.36, 0, 0, 0]],
];
const alpsblankskeycon = { paints: { key: '#f09430', con: '#c0c4ca', line: '#ee8c2c' }, mark(x, y, z) {
  if (z < 0.98) {
    if (x < -0.6 && abs(x) > abs(y)) return z > 0.3 && z < 0.8 && abs(y - 0.2) < 0.32 ? 'line' : undefined;
    return abs(z - 0.78 + 0.04 * (abs(x) > abs(y) ? 0 : x)) < 0.05 ? 'line' : undefined;
  }
  const a = (x * 0.996 + y * 0.09) * 0.94 + 0.45, b = ((y - 0.02) * 0.996 - x * 0.09) * 0.94 - 0.1;
  for (const [m, p, q, v] of alpsblanksLetters) if (poly((a - p) / 0.34, (b - q) / 0.46, v) < 0 && !(p === 0.37 && q < 0 && disc(a - 0.54, b + 0.26, 0.045, 0.1) < 0)) return m;
  return min(stroke(a, b, [0.1, -0.6, 1.17, -0.56, 1.17, 0.56], 0.028)) < 0 ? 'line' : undefined;
} };

// Plague Doctor: blue tears running down from the goggles.
const plagueC = cos(0.36), plagueS = sin(0.36);
const plaguetears = { paints: { tear: '#2c94e4' }, mark(x, y, z, m) {
  if (m !== 'face') return undefined;
  const v = y * plagueC + (z - 0.7) * plagueS, ax = abs(x);
  return line(ax, v, 0.47, 0.18, 0.44, -0.08, 0.06) < 0 || line(ax, v, 0.44, -0.08, 0.38, -0.42, 0.03) < 0 ? 'tear' : undefined;
} };

// No face bongo cat: two dots and a crooked smile; a face written in seven letters.
const nofaceditto = face({ ink: { c: '#1c1a20', matte: true } }, (x, v, ax, m) => {
  if (m !== 'head') return undefined;
  return min(disc(ax - 0.22, v - 0.36, 0.068, 0.076), stroke(x, v, [-0.26, 0.12, -0.14, 0.06, 0.02, 0.04, 0.18, 0.08, 0.3, 0.18], 0.036)) < 0 ? 'ink' : undefined;
});
const nofaceStrokes = [
  [[-0.35, 0.5, -0.47, 0.3, -0.5, 0.1, -0.43, -0.12, -0.26, -0.26, -0.02, -0.29, 0.22, -0.24, 0.42, -0.1], 0.04],
  [[-0.34, 0.5, -0.1, 0.57, -0.07, 0.46], 0.03], [[0.08, 0.52, 0.34, 0.55, 0.39, 0.38], 0.03],
  [[-0.2, 0.42, -0.24, 0.32, -0.17, 0.27, -0.1, 0.34, -0.14, 0.42, -0.22, 0.4], 0.024], [[0.2, 0.43, 0.16, 0.33, 0.23, 0.28, 0.3, 0.35, 0.26, 0.43, 0.18, 0.41], 0.024],
  [[0.02, 0.32, 0, 0.14, 0.09, 0.13, 0.12, 0.2], 0.024], [[-0.07, 0.25, 0.08, 0.26], 0.02], [[-0.07, 0.18, 0.05, 0.19], 0.02],
  [[-0.18, -0.12, -0.02, 0.02, 0.18, -0.12], 0.032],
];
const nofaceheno = face({ ink: { c: '#1c1b20', matte: true }, soft: { c: '#5c5c64', matte: true } }, (x, v, ax, m) => {
  if (m !== 'head') return undefined;
  for (const [p, r] of nofaceStrokes) if (stroke(x, v, p, r) < 0) return 'ink';
  return min(disc(x - 0.5, v - 0.2, 0.045, 0.07), disc(x - 0.62, v - 0.24, 0.045, 0.07)) < 0 ? 'soft' : undefined;
});

// Bongo Splat: the colors slipped down out of their outlines; the flag of Chicago.
const bongosplatC = cos(0.2), bongosplatS = sin(0.2);
const bongosplatPlane = (y, z) => [y * bongosplatC + (z - 0.8) * bongosplatS, (z - 0.8) * bongosplatC - y * bongosplatS];
const bongosplatInner = [-0.72, 0.83, -0.28, 0.62, -0.42, 0.44, -0.66, 0.31];
const bongosplatPads = [[-0.81, -0.43, 0.16, 0.13], [-0.77, -0.11, 0.085, 0.08], [-0.55, -0.2, 0.08, 0.08], [-0.52, -0.41, 0.075, 0.08], [0.67, -0.62, 0.22, 0.14], [0.31, -0.53, 0.09, 0.085], [0.46, -0.32, 0.09, 0.085], [0.74, -0.28, 0.09, 0.085]];
const bongosplatPaws = (x, v) => min(disc(x + 0.7, v + 0.3, 0.37, 0.37), disc(x - 0.6, v + 0.5, 0.46, 0.38));
const bongosplatmisprint = { paints: { pink: '#f08cac', black: { c: '#26262c', matte: true }, white: '#eceae0' }, mark(x, y, z, m) {
  const [v, n] = bongosplatPlane(y, z), w = v + 0.1;
  if (n < 0.05 || m === 'line') return undefined;
  if (bongosplatPaws(x, v) < 0) { for (const [a, b, r, s] of bongosplatPads) if (disc(x - a, w - b, r, s) < 0) return 'pink'; return 'white'; }
  if (poly(-abs(x), w, bongosplatInner) < 0.05) return 'pink';
  return min(disc(x + 0.27, w - 0.1, 0.22, 0.2), disc(x - 0.33, w - 0.08, 0.24, 0.21)) < 0 ? 'black' : 'white';
} };
const bongosplatchitown = { paints: { blue: '#48aae8', red: '#d42c3c', white: '#ecece4' }, mark(x, y, z, m) {
  const [v, n] = bongosplatPlane(y, z);
  if (m === 'line' && (bongosplatPaws(x, v) < 0 || v > 0.4 || v < -0.2)) return undefined;
  if (n > 0.05 && bongosplatPaws(x, v) < 0) return 'white';
  const w = n < 0.05 && y < 0 && abs(y) > abs(x) ? -9 : v;
  if (abs(w - 0.68) < 0.13 || abs(w + 0.72) < 0.12) return 'blue';
  for (const c of [-0.28, 0.33]) { const p = x - c, q = v - 0.09, r = hypot(p, q); if (r < 0.17 + 0.26 * max(0, 1 - abs(((atan2(p, q) / (PI / 3) + 9.5) % 1) - 0.5) * 3)) return 'red'; }
  return m === 'eye' ? 'red' : undefined;
} };

// Coqui: violet spots that come off on the white key.
const coquifirstspots = { paints: { spot: '#b89ce4', haze: '#d8c8f2' }, mark(x, y, z, m) {
  if (m !== 'body') return undefined;
  const [u, w] = y < 0 && abs(y) > abs(x) ? [x, z] : [y + 5, z];
  if (min(disc(u - 0.52, w - 0.5, 0.075, 0.12), disc(u - 0.12, w - 0.72, 0.07, 0.07), disc(u + 0.3, w - 0.56, 0.06, 0.08), disc(u - 4.7, w - 0.6, 0.07, 0.13), disc(u - 5.1, w - 0.78, 0.05, 0.07), disc(u - 5.0, w - 0.35, 0.03)) < 0) return 'spot';
  return z > 0.86 ? 'haze' : undefined;
} };

// Toadstool: painted dots, a heart among them, letters, and patches of bare bronze under the patina.
const toadstoolSpot = (list) => (x, y, z) => { const [u, w] = abs(y) > abs(x) ? [x + (y > 0 ? 9 : 0), z] : [y + (x > 0 ? 5 : -5), z]; let d = 9; for (let i = 0; i < list.length; i += 4) d = min(d, disc(u - list[i], w - list[i + 1], list[i + 2], list[i + 3])); return [d, u, w]; };
const toadstoolRound = toadstoolSpot([-0.62, 0.62, 0.075, 0.075, -0.74, 0.28, 0.08, 0.08, -0.32, 0.36, 0.075, 0.08, 0.02, 0.62, 0.085, 0.085, 0.22, 0.24, 0.075, 0.08, 0.6, 0.46, 0.085, 0.09, 4.6, 0.3, 0.06, 0.09, 4.85, 0.62, 0.06, 0.08, 5.15, 0.36, 0.06, 0.09, 5.4, 0.66, 0.055, 0.075, 5.6, 0.28, 0.06, 0.08, -5.4, 0.4, 0.07, 0.09, -4.7, 0.5, 0.07, 0.09]);
const toadstooldots = { paints: { dot: '#f4f0ec' }, mark(x, y, z, m) { return m === 'body' && toadstoolRound(x, y, z)[0] < 0 ? 'dot' : undefined; } };
const toadstoolLight = toadstoolSpot([-0.72, 0.42, 0.09, 0.16, -0.5, 0.18, 0.09, 0.1, -0.24, 0.66, 0.1, 0.1, 0.0, 0.26, 0.15, 0.14, 0.28, 0.68, 0.08, 0.08, 4.7, 0.4, 0.1, 0.13, 5.2, 0.62, 0.08, 0.1, 5.4, 0.24, 0.1, 0.12, -5.2, 0.4, 0.1, 0.13]);
const toadstoolculture = { paints: { dot: '#d4cfe6' }, mark(x, y, z, m) {
  if (m !== 'body') return undefined;
  const [d, u, w] = toadstoolLight(x, y, z), p = abs(u - 0.58), q = w - 0.5;
  return d < 0 || min(disc(p - 0.08, q - 0.07, 0.1, 0.1), poly(p, q, [-0.1, 0.1, 0.165, 0.02, 0, -0.24, -0.1, -0.2])) < 0 ? 'dot' : undefined;
} };
const toadstoolWords = write([['YBI', -0.72, 0.42, 0.3, 0.24, 0], ['N', 4.42, 0.42, 0.3, 0.24, 0]]);
const toadstoolletters = { paints: { ink: { c: '#6c5850', matte: true }, green: '#5c7c3c' }, mark(x, y, z, m) {
  if (m === 'toad') return z > 1.36 && x < -0.2 && noise(x * 5, y * 5, z * 5, 4) > 0.55 ? 'green' : undefined;
  if (m !== 'body') return undefined;
  const [, u, w] = toadstoolRound(x, y, z);
  return toadstoolWords(u, w) ? 'ink' : undefined;
} };
const toadstoolBare = toadstoolSpot([-0.62, 0.36, 0.13, 0.16, -0.14, 0.56, 0.12, 0.12, 0.16, 0.24, 0.1, 0.12, 0.6, 0.5, 0.11, 0.15, 4.6, 0.32, 0.1, 0.15, 5.1, 0.55, 0.1, 0.13, 5.5, 0.3, 0.1, 0.13, -5.2, 0.4, 0.1, 0.13]);
const toadstoolhumid = { paints: { bronze: '#8c7848', aqua: '#48c0dc' }, mark(x, y, z, m) {
  if (m === 'body' && toadstoolBare(x, y, z)[0] < 0) return 'bronze';
  if (m === 'eye' || m === 'pupil') return undefined;
  const k = noise(x * 13, y * 13, z * 13, 8);
  return k > 0.74 ? 'aqua' : m === 'toad' && k < 0.24 ? 'bronze' : undefined;
} };

// Monolith: the eye of Horus in the disc; the picture under the window, half angel and half demon.
const monolithhorus = { paints: { ink: { c: '#1c1410', matte: true } }, mark(x, y, z, m) {
  if (m !== 'disc') return undefined;
  const w = z - 0.47;
  return min(stroke(x, w, [-0.19, 0.12, 0, 0.17, 0.19, 0.1], 0.022), disc(x, w - 0.02, 0.055), stroke(x, w, [-0.2, 0.01, 0.2, 0.0], 0.02), stroke(x, w, [-0.02, -0.02, -0.05, -0.2], 0.024), stroke(x, w, [0.03, -0.04, 0.12, -0.18], 0.022)) < 0 ? 'ink' : undefined;
} };
const monolithheart = { paints: { hair: '#d07428', skin: '#f0d0bc', dress: '#3454c4', yellow: '#ecc828', red: '#dc3c34', violet: '#a834a0', night: '#4c2470', feather: '#c8c0a0', lime: '#a4c040' }, mark(x, y, z, m) {
  if (m !== 'window') return undefined;
  const p = x, q = y;
  if (disc(p - 0.0, q - 0.03, 0.11, 0.12) < 0) return 'skin';
  if (disc(p - 0.01, q - 0.1, 0.19, 0.18) < 0 || line(p, q, 0.13, 0.05, 0.2, -0.24, 0.07) < 0) return 'hair';
  if (disc(p + 0.1, q + 0.34, 0.2, 0.2) < 0) return 'dress';
  if (disc(p - 0.26, q + 0.3, 0.18, 0.17) < 0) return p > 0.3 ? 'lime' : 'yellow';
  if (p < -0.12 && disc(p + 0.24, q - 0.14, 0.2, 0.3) < 0) return 'violet';
  if (p > 0.12) { const r = hypot(p - 0.05, q - 0.1); if (r > 0.3 && q < 0.3) return sin(atan2(q - 0.1, p - 0.05) * 22) > 0 ? 'feather' : 'night'; return r > 0.24 ? 'yellow' : 'red'; }
  return q > 0.32 && p > -0.05 ? 'red' : q < -0.3 ? 'violet' : 'night';
} };

// Recluse: the old legend.
const recluseesc = { paints: { white: '#c4c8d0' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 1.1) return undefined;
  const p = x + 0.48, q = y - 0.52;
  return min(stroke(p, q, [0.17, 0.13, 0, 0.13, 0, -0.13, 0.17, -0.13], 0.03), line(p, q, 0, 0, 0.14, 0, 0.026), stroke(p, q, [0.42, 0.03, 0.3, 0.05, 0.29, -0.02, 0.41, -0.06, 0.4, -0.12, 0.28, -0.12], 0.024), stroke(p, q, [0.66, 0.02, 0.56, 0.04, 0.52, -0.05, 0.57, -0.12, 0.66, -0.1], 0.024)) < 0 ? 'white' : undefined;
} };

// Neissus: currents of pigment in clear resin; each colorway has its own drift.
const neissusDrift = (paints, seed, up, bias, spark = () => 0, k = 1, warp = 0.5) => ({ paints, mark(x, y, z) {
  const side = z < 1.08 && abs(x) > abs(y), u = side ? y + 3 * (x > 0 ? 1 : -1) : x, w = z > 1.08 ? 1.8 + y : z;
  const s = spark(side ? 9 : x, w);
  if (s > 0 && noise(x * 21, y * 21, 2, seed) > 1 - s) return 'spark';
  const a = u * k + warp * (noise(u * 2.6, w * 2, 1, seed) - 0.5), b = w / (up > 4 && w > 1.25 ? 1.4 : up) + warp * (noise(u * 2.6 + 7, w * 2, 2, seed) - 0.5);
  const q = 0.5 * noise(a * 2.4, b * 2.4, 3, seed + 1) + 0.32 * noise(a * 6, b * 5, 4, seed + 2) + 0.28 * noise(a * 13, b * 10, 5, seed + 3) + bias(side ? 0.7 * (x > 0 ? 1 : -1) : x, w);
  return q > 0.69 ? 'light' : q > 0.58 ? 'mid' : q < 0.43 ? 'deep' : undefined;
} });
const neissusprime = neissusDrift({ light: { c: '#94e4ee', matte: true }, mid: { c: '#50c4d8', matte: true }, deep: { c: '#0c5468', matte: true } }, 11, 1, (x) => 0.04 - 0.12 * x);
const neissuscacao = neissusDrift({ light: { c: '#f0bc68', matte: true }, mid: { c: '#c48030', matte: true }, deep: { c: '#54240e', matte: true } }, 23, 4.5, (x, w) => (w < 0.2 ? -0.06 : w < 1.25 ? 0.09 : 0.05), () => 0, 1.7, 0.3);
const neissusbryo = neissusDrift({ light: { c: '#a0d480', matte: true }, mid: { c: '#5ca440', matte: true }, deep: { c: '#1c4416', matte: true }, spark: { c: '#f4f6ec', matte: true } }, 37, 1.7, (x, w) => 0.03 + 0.05 * x - (w > 1.9 ? 0.05 : 0), (x, w) => (w > 2.05 && x < 1 ? 0.24 : 0), 1.5, 0.4);
const neissushaze = neissusDrift({ light: { c: '#dcdcdc', matte: true }, mid: { c: '#94949a', matte: true }, deep: { c: '#26262c', matte: true }, spark: { c: '#c4e0dc', matte: true } }, 52, 1, (x, w) => -0.06 - 0.2 * x + 0.07 * (w - 1), (x, w) => (w > 1.7 && abs(x) < 0.3 ? 0.2 : 0));
const neissusrime = neissusDrift({ light: { c: '#dcecf4', matte: true }, mid: { c: '#84acc4', matte: true }, deep: { c: '#122232', matte: true }, spark: { c: '#30d0e0', matte: true } }, 64, 1.5, (x) => 0.03 - 0.16 * x, (x, w) => (w > 1.9 && x > -0.3 && x < 1 ? 0.28 : 0), 1.3, 0.5);

/** Broken up into little cells: a number 0…1 for the cell a point is in, and how far it is from the cell's rim. */
const olyraCell = (u, w, seed) => {
  let a = 9, b = 9, id = 0; const i = floor(u), j = floor(w);
  for (let p = i - 1; p < i + 2; p++) for (let q = j - 1; q < j + 2; q++) {
    const h = noise(p * 5.31 + 0.5, q * 3.77, 1.3, seed), g = noise(p * 2.93, q * 6.11 + 0.5, 4.7, seed), d = hypot(u - p - h, w - q - g);
    if (d < a) { b = a; a = d; id = (h * 53.7 + g * 91.3) % 1; } else if (d < b) b = d;
  }
  return [id, b - a];
};

/** Smoke curling in dark resin, thicker where `cloud` is high, with bright flecks where `spark` is high. */
const davalliaSmoke = (paints, seed, cloud, spark) => ({ paints, mark(x, y, z) {
  const k = 16, i = floor(x * k), j = floor(y * k), l = floor(z * k), h = noise(i * 5.7 + 0.3, j * 3.9 + 0.7, l * 4.3, seed);
  if (h > 0.95 - spark(x, y, z)) return ['ember', 'spark', 'coal'][floor(h * 971) % 3];
  // Fine wisps: thin bright lines where one slow field crosses another, over broad soft clouds.
  const a = noise(x * 1.8, y * 1.8, z * 1.8, seed) * 3.6, b = noise(x * 1.8 + 7, y * 1.8, z * 1.8, seed + 1) * 3.6, c = cloud(x, y, z);
  const s = noise(x * 2.6 + a, y * 2.6 + b, z * 2.6 + a, seed + 2) * 0.75 + noise(x * 6 + b, y * 6 + a, z * 6, seed + 4) * 0.25 + c, w = abs(noise(x * 2.8 + b, y * 2.8 + a, z * 2.8, seed + 3) - 0.5);
  if (w < 0.03 && s > 0.54) return s > 0.74 ? 'pale' : 'mist';
  return s > 0.9 ? 'pale' : s > 0.74 ? 'mist' : s > 0.57 ? 'haze' : undefined;
} });
const davalliasolaris = davalliaSmoke({ haze: '#2c3f5c', mist: '#7189a4', pale: '#d6e2e8', ember: '#ff8a3a', spark: '#ffc06a', coal: '#e0452a' }, 3, (x, y) => 0.7 * max(0, -x - 0.18) + 0.08 * max(0, x - 0.3) - 0.14 * y - 0.06, (x, y, z) => (z > 1 ? 0.33 - 0.36 * hypot(x - 0.05, y - 0.15) : 0.06));
const davalliaargon = davalliaSmoke({ haze: '#34465f', mist: '#7488a2', pale: '#cbd8e2', ember: '#e25ad2', spark: '#b48cff', coal: '#ff9070' }, 8, (x, y) => 0.1 * x + 0.08 * abs(y) + 0.09, (x, y, z) => (z > 1 ? 0.32 - 0.26 * hypot(x + 0.35, y - 0.3) : 0.06));
const davalliaphthalo = davalliaSmoke({ haze: '#1f3c5c', mist: '#3f6488', pale: '#8fb0c8', ember: '#5fe6b4', spark: '#a4f4dc', coal: '#48b4dc' }, 12, (x, y, z) => 0.05 - 0.05 * z, (x, y, z) => (z > 1 ? 0.32 - 0.5 * abs(y + 0.1 + 0.4 * x) : 0.03));
const davalliapyrite = davalliaSmoke({ haze: '#3c4048', mist: '#878a90', pale: '#efefec', ember: '#ffb22e', spark: '#ffd878', coal: '#dd7418' }, 5, (x, y, z) => { const e = x + 0.42 + 0.7 * (noise(y * 2.3 + 3, z * 2.3, 1, 6) - 0.5); return e < 0 ? 0.25 - e : -0.06; }, (x, y, z) => (z > 1 ? 0.36 - 1.1 * abs(x + 0.02 + 0.15 * y) : 0.02));

/** Foil with splinters missing: `gone` says how many, by place. */
const olyraFoil = (paints, seed, gone) => ({ paints, mark(x, y, z, m) {
  if (m !== 'foil') return noise(floor(x * 15) * 5.7, floor(y * 15) * 3.9, floor(z * 15) * 4.3, seed) > 0.9 ? 'dust' : undefined;
  const [h, rim] = olyraCell(x * 9.5, y * 9.5, seed), g = gone(x, y);
  return h < g || (rim < 0.12 && h < g + 0.3) ? 'bare' : h > 0.86 ? 'glint' : undefined;
} });
const olyrasterling = olyraFoil({ bare: '#4b4d53', glint: '#eef0f2', dust: '#7c7e86' }, 4, (x, y) => 0.28 + 0.16 * x);
const olyrachampagne = olyraFoil({ bare: '#4a4640', glint: '#f2ead6', dust: '#6e675c' }, 9, (x, y) => 0.46 - 0.4 * hypot(x + 0.1, y - 0.1));
const olyraantique = olyraFoil({ bare: '#8a4526', glint: '#f4dc92', dust: '#7a4a2c' }, 14, (x, y) => 0.2 - 0.32 * y);
const olyravenetian = olyraFoil({ bare: '#8c4022', glint: '#f2d08a', dust: '#a05a34' }, 21, (x, y) => 0.42 - 0.25 * y);

/** Leaf metal: ragged sheets with bright folds, mostly near the top. */
const jiahuLeaf = (paints, seed, much) => ({ paints, mark(x, y, z) {
  const big = noise(x * 2.7, y * 2.7, z * 2.7, seed), small = noise(x * 8, y * 8, z * 8, seed + 1), fine = noise(x * 17, y * 17, z * 17, seed + 2);
  const s = big * 0.4 + small * 0.34 + fine * 0.3 + much(x, y, z);
  return s > 0.64 ? (fine > 0.6 ? 'glint' : fine < 0.33 ? 'fold' : 'leaf') : undefined;
} });
const jiahugarnet = jiahuLeaf({ leaf: '#d8922e', glint: '#ffd873', fold: '#8c4a1c' }, 6, (x, y, z) => (z > 1 ? 0.05 + 0.1 * y - 0.05 * x : -0.09));
const jiahuonyx = jiahuLeaf({ leaf: '#c98f3c', glint: '#f8d88c', fold: '#7a5228' }, 11, (x, y, z) => (z > 1 ? 0.07 : -0.08));
const jiahulapis = jiahuLeaf({ leaf: '#c9b46a', glint: '#f4ecb4', fold: '#a8785c' }, 17, (x, y, z) => (z > 1 ? 0.045 - 0.03 * x : -0.06 - 0.05 * x));

const meowoglow = face({ gleam: { c: '#ffffff', clear: 0.6 }, warm: { c: '#fff4bc', clear: 0.5 }, rose: { c: '#f6c8ee', clear: 0.5 }, mint: { c: '#c8f0e6', clear: 0.5 } }, (x, v, ax, m) => {
  if (m !== 'dome') return;
  const d = hypot(x + 0.15, (v + 0.12) * 1.15) + 0.35 * (noise(x * 4, v * 4, 1, 3) - 0.5), h = noise(x * 6, v * 6, 2, 9);
  return d < 0.5 ? (h > 0.62 ? 'warm' : 'gleam') : d < 0.76 ? (h > 0.6 ? 'mint' : h < 0.42 ? 'rose' : 'warm') : d < 0.88 && h > 0.5 ? 'rose' : undefined;
}, 0.1);
const meowospangle = face({ gold: '#e8cf6e', pink: '#f0a4d0', lilac: '#a45fae', green: '#b9d47c' }, (x, v, ax, m) => {
  if (m !== 'dome') return;
  const h = noise(floor(x * 13) * 5.7, floor(v * 13) * 3.9, 1, 7), k = 0.58 - 0.2 * hypot(x, v + 0.1) + 0.2 * (noise(x * 3, v * 3, 4, 2) - 0.5);
  return h > 1 - k ? ['gold', 'pink', 'lilac', 'green', 'gold'][floor(h * 971) % 5] : undefined;
}, 0.1);
const meowoflag = face({ red: '#e2382c', white: '#f2f0ee', navy: '#1e2c5a', blue: '#2f7fe0', ice: '#a8d4f4' }, (x, v, ax, m, _, y, z) => {
  if (m === 'ear' || m === 'horn') return v > (m === 'horn' ? 0.98 : 0.94) ? 'red' : v > 0.76 ? 'white' : 'navy';
  if (m === 'inner') return 'white';
  if (m === 'body') return ['red', 'white', 'navy', 'red', 'navy'][floor(olyraCell(x * 3.4 + y, z * 3.4 + y * 1.5, 4)[0] * 5)];
  if (m !== 'dome') return;
  if (hypot(x, v - 0.56) < 0.095 || hypot(x + 0.1, v - 0.04) < 0.09 || hypot(x - 0.55, v + 0.42) < 0.12) return 'white';
  const h = olyraCell(x * 8, v * 8, 5)[0];
  return ax > 0.74 || v < -0.52 ? (h > 0.55 ? 'red' : h > 0.38 ? 'white' : 'navy') : h > 0.84 ? 'red' : h > 0.72 ? 'white' : h > 0.55 ? 'ice' : h > 0.4 ? 'navy' : h > 0.2 ? 'blue' : undefined;
}, 0);
const meowocross = face({ ink: '#1b191b', dot: '#e6e2de', smoke: '#cfc8c0', amber: '#7a5636' }, (x, v, ax, m) => {
  if (m === 'ear' || m === 'inner') return v > 0.88 ? 'smoke' : 'amber';
  if (m === 'horn') return v > 0.9 ? 'smoke' : undefined;
  if (m !== 'dome' && m !== 'body') return;
  if (min(line(x, v, 0, 0.18, 0, -0.42, 0.05), line(x, v, -0.13, -0.26, 0.13, -0.26, 0.05), line(ax, v, 0.62, 0.2, 0.62, -0.32, 0.05), line(ax, v, 0.5, -0.12, 0.74, -0.12, 0.05), ax + abs(v - 0.56) - 0.12, ax * 3 + abs(v - 0.56) - 0.17) < 0) return 'ink';
  if (min(disc(x + 0.82, v - 0.12, 0.13), disc(x - 0.33, v - 0.12, 0.09), disc(x - 0.36, v + 0.3, 0.19), disc(x + 0.7, v + 0.42, 0.13), disc(x + 0.8, v - 0.5, 0.12), disc(x - 0.76, v - 0.5, 0.13), disc(x + 0.35, v + 0.36, 0.06)) < 0) return 'dot';
}, 0);
const meowogrin = face({ ink: '#17131a', tooth: '#f0ece6', blush: '#f2b8a4', leaf: '#f6d25e', fold: '#d9812c' }, (x, v, ax, m) => {
  if (m === 'horn') return v < 0.8 ? 'blush' : undefined;
  if (m !== 'dome') return;
  if (ax < 0.3 && abs(v - 0.05 - 0.12 * x * x) < 0.035) return 'tooth';
  const a = atan2(v + 0.05, x), r = hypot(x, (v + 0.05) * 1.1);
  if (r < 0.23 + 0.1 * cos(a * 9 + 0.6)) return 'ink';
  if (hypot(x, (v - 0.56) * 0.8) < 0.12) return 'blush';
  const h = noise(floor(x * 15) * 5.7, floor(v * 15) * 3.9, 1, 8), k = 0.62 - 0.45 * hypot(x, v - 0.05) + 0.25 * (noise(x * 3, v * 3, 4, 6) - 0.5);
  return h > 1 - k ? (h * 313 % 1 > 0.35 ? 'leaf' : 'fold') : undefined;
}, 0);

const harbingermask = { paints: { mark: '#8d5aa8' }, mark(x, y, z, m) {
  const w = y - 0.12, ax = abs(x);
  if (m === 'skull' && min(disc(ax - 0.18, w - 0.27, 0.055, 0.12), rect(ax - 0.27, w + 0.2, 0.05, 0.09, 0.02)) < 0) return 'mark';
} };
const harbingerrainbow = { paints: { red: '#ee2c22', orange: '#ff9a18', lime: '#a6c81e', green: '#12a878', blue: '#2333d0', violet: '#7440c0' }, mark(x, y, z, m) {
  if (m !== 'rim' || z < 0.95) return;
  const a = atan2(y - 0.04, x) / PI + 0.05 * (noise(x * 4, y * 4, 1, 3) - 0.5);      // -1…1, counted from the right
  return a > 0.58 && a < 0.86 ? 'red' : a > -0.08 && a <= 0.58 ? 'orange' : a > -0.3 && a <= -0.08 ? 'lime' : a > -0.62 && a <= -0.3 ? 'green' : a > -0.84 && a <= -0.62 ? 'blue' : 'violet';
} };

/** Round drops of paint of all sizes: each entry of `rows` is cells per unit, how many, and their greatest size. */
const destinyDrops = (paints, seed, rows, sheet) => ({ paints, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'top' && m !== 'butt') return;
  const [u, w] = flat(x, y, z);
  for (const [k, many, big] of rows) {
    const i = floor(u * k), j = floor(w * k), h = noise(i * 5.7 + 0.4, j * 3.9, k, seed), g = noise(i * 3.1, j * 7.3 + 0.6, k, seed + 1);
    if (h < many && hypot(u * k - i - 0.3 - 0.4 * g, w * k - j - 0.3 - 0.4 * ((h * 37) % 1)) < big * (0.55 + 0.9 * ((g * 53) % 1))) return 'drop';
  }
  return sheet?.(u, w, z);
} });
const destinyashes = destinyDrops({ drop: '#d9d8d6' }, 7, [[3.2, 0.5, 0.26], [7, 0.45, 0.22]]);
const destinyhades = destinyDrops({ drop: '#7fbce6', wash: '#35618f' }, 4, [[2.6, 0.42, 0.24], [6.5, 0.4, 0.2]], (u, w, z) => (noise(u * 2.2 + 2 * noise(u * 2, w * 2, 1, 3), w * 2.2, 2, 6) > 0.56 && z > 0.9 ? 'wash' : undefined));
const destinyopal = { paints: { aqua: '#5fe0d4', lemon: '#e6ee74', lilac: '#a88cf0', white: '#e8f8f4', rose: '#e886d8', blue: '#4a78e8' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  const [h, rim] = olyraCell(x * 9 + y * 4, y * 10 - x * 3, 5);
  return rim < 0.07 || h > 0.86 ? undefined : ['aqua', 'lemon', 'lilac', 'white', 'aqua', 'rose', 'blue'][floor(h * 97) % 7];
} };

const rebirthrose = destinyDrops({ drop: '#f3c9c2' }, 9, [[3, 0.42, 0.26], [7, 0.36, 0.2]]);
const rebirthtotoro = { paints: { black: '#2b2c30', gold: '#d8c36a', zig: '#6f6c58' }, mark(x, y, z, m) {
  if (m === 'skull') { const q = y - 0.02, s = abs(((x * 5 + 9.25) % 1) - 0.5) * 0.2; return abs(x) < 0.27 && (abs(q - 0.14 - s) < 0.032 || abs(q - 0.29 - s) < 0.032 && abs(x) < 0.21) ? 'zig' : undefined; }
  if (m !== 'body' && m !== 'top' && m !== 'butt') return;
  const [u, w] = flat(x, y, z), a = noise(u * 9, w * 9, 1, 4), b = noise(u * 4.5, w * 4.5, 5, 8);
  return a > 0.76 ? 'black' : b > 0.74 ? 'gold' : undefined;
} };

const dormammuEase = (t) => { const k = min(1, max(0, t)); return k * k * (3 - 2 * k); };

const unicornmictlan = { paints: { orange: '#f07c24', violet: '#8a58c0', rose: '#f07ca8', teal: '#2a9cb8', yellow: '#ecd22c', ink: '#201e22' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), ax = abs(x);
  if (m === 'mane') return x < 0 ? (v > 0.7 ? 'yellow' : n > 0.55 ? 'orange' : 'ink') : v > 0.72 ? 'rose' : n > 0.62 ? 'violet' : ax > 0.6 ? 'teal' : 'ink';
  if (m === 'braid') return ['yellow', 'teal', 'rose', 'violet', 'orange', 'rose', 'yellow', 'teal'][(round(atan2(x, -(v + 0.1)) / 0.27) + 16) % 8];
  if (m !== 'body') return;
  // Teeth painted over the dark jaw, rings round the eyes, petals on the nose.
  if (n < 0.62 + 0.1 * abs(((x * 8 + v * 6 + 50) % 1) - 0.5) && v < -0.12 && ax > 0.2) return 'ink';
  if (disc((ax - 0.5) * 0.9 - (v - 0.16) * 0.43, (v - 0.16) * 0.9 + (ax - 0.5) * 0.43, 0.25, 0.17) < 0) return 'ink';
  if (n > 0.6 && v > -0.14) {
    if (min(disc(x, v + 0.0, 0.035, 0.09), disc(ax - 0.11 - 0.4 * (v - 0.02), v - 0.02, 0.035, 0.09)) < 0) return 'orange';
    if (disc(ax - 0.33, v + 0.02, 0.025, 0.07) < 0) return 'rose';
  }
  return ax > 0.44 && ax < 0.7 && v < 0 && v > -0.12 && ((ax * 9) % 1) < 0.4 ? (x < 0 ? 'yellow' : 'teal') : undefined;
} };

const dormammusmoke = { paints: { red: '#e01c2a', dark: '#1f5030', light: '#46c456' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x), mouth = v + 0.44 - 0.2 * ax * ax, line = ax - 0.36 - 0.25 * dormammuEase((0.1 - v) / 0.8);
  if (m === 'comb') return;
  if (N(y, z) > -0.2 && v < 0.2 && m !== 'eye' && m !== 'pupil') {
    if (abs(mouth) < 0.1 && ax < 0.36) return 'red';
    if (line > 0 && line < 0.155) return 'red';
    if (line > -0.155 && line <= 0) return 'light';
  }
  return m === 'cheek' || m === 'tooth' || m === 'body' ? (line > 0 ? 'dark' : undefined) : undefined;
} };

const duckyclaws = { paints: { ink: '#1c1b20', line: '#f6efd8' }, mark(x, y, z, m) {
  if (z < 0.95) return;
  // The mask with its long point over the back of the head.
  const w = y - 0.05, p = [-0.32, 0.36, -0.1, 0.42, 0.24, 0.76, 0.18, 0.42, 0.06, 0.28, -0.16, 0.26], d = poly(x, w, p), e = disc((x + 0.12) * 0.9 + (w - 0.37) * 0.4, (w - 0.37) * 0.9 - (x + 0.12) * 0.4, 0.09, 0.045);
  return e < 0 ? 'line' : d < 0 ? 'ink' : d < 0.06 && (m === 'panel' || m === 'line') && w > 0.45 ? 'line' : undefined;
} };

/** The painted flowers and petals of the two Mictlan ducks. */
const duckyPetals = (paints) => ({ paints, mark(x, y, z, m) {
  const w = y - 0.05, ax = abs(x);
  if (m === 'duck') {
    const r = hypot(x + 0.1, w - 0.37), a = (atan2(w - 0.37, x + 0.1) / PI) * 4.5;
    return r > 0.13 && r < 0.2 && abs(a - round(a)) < 0.28 ? ['teal', 'rose', 'yellow'][(round(a) + 12) % 3] : undefined;
  }
  if (m === 'wing') { const e = disc(x - 0.1, w + 0.17, 0.3, 0.14); return e > -0.035 ? 'yellow' : min(disc(x - 0.02, w + 0.16, 0.06, 0.055), disc(x - 0.2, w + 0.16, 0.07, 0.055)) < 0 ? 'teal' : undefined; }
  if (m !== 'body' && m !== 'panel') return;
  if (z > 0.95) {
    if (min(line(x, w, -0.02, 0.66, 0.02, 0.71, 0.035), line(x, w, -0.62, 0.52, -0.58, 0.58, 0.04), line(x, w, 0.6, -0.32, 0.64, -0.24, 0.035)) < 0) return 'violet';
    if (min(line(x, w, 0.12, 0.64, 0.2, 0.62, 0.045), line(x, w, 0.42, -0.44, 0.55, -0.5, 0.04)) < 0) return 'yellow';
    if (min(line(x, w, 0.28, 0.66, 0.36, 0.7, 0.035), line(x, w, 0.6, -0.5, 0.62, -0.4, 0.035)) < 0) return 'teal';
    return min(line(x, w, -0.6, 0.34, -0.56, 0.4, 0.04), line(x, w, -0.46, 0.62, -0.42, 0.66, 0.03)) < 0 ? 'rose' : undefined;
  }
  if (ax > abs(y)) {
    // A big flower on each side.
    const a = atan2(z - 0.5, y), r = hypot(y, z - 0.5);
    if (r < 0.09) return 'heart';
    if (r < 0.27 + 0.09 * cos(a * 8)) return 'bloom';
    return abs(r - 0.47) < 0.065 && abs(((a / PI) * 4 + 8.5) % 1 - 0.5) < 0.17 ? 'red' : undefined;
  }
  if (y < 0) {
    const q = z - 0.5;
    if (hypot(x, q) < 0.09) return 'red';
    if (abs(hypot(ax - 0.42, q - 0.02) - 0.18) < 0.05 && q < 0.16) return 'rose';
    if (disc(ax - 0.2, q - 0.12, 0.06, 0.07) < 0) return 'violet';
    if (disc(ax - 0.18, q + 0.12, 0.05, 0.06) < 0) return 'yellow';
    if (disc(ax - 0.42, q, 0.07, 0.05) < 0) return 'teal';
  }
} });
const duckydusk = duckyPetals({ rose: '#e43c84', violet: '#b06cd0', yellow: '#e8d02c', teal: '#28b4c4', red: '#f07a28', bloom: '#a07cc0', heart: '#f0dc88' });
const duckydawn = duckyPetals({ rose: '#dc2c70', violet: '#a45cc4', yellow: '#dcc828', teal: '#1ca8c0', red: '#ee5a2c', bloom: '#7c5890', heart: '#2a242c' });

/** Paint pulled into swirls: bands of color that bend round each other. */
const claxeSwirl = (paints, names, seed, k, bend, flow = 0, iron) => ({ paints, mark(x, y, z, m) {
  if (m !== 'body') return iron?.(x, y, m);
  const a = noise(x * 1.1, y * 1.1, z * 1.1, seed) * bend, b = noise(x * 1.1 + 6, y * 1.1, z * 1.1, seed + 1) * bend, s = (noise(x * 0.9 + a, y * 0.9 + b, z * 0.9 + a, seed + 2) + flow * (0.6 * y + z + 3)) * k;
  return names[floor(s) % names.length];
} });
const claxelilac = claxeSwirl({ pale: '#7a62d0', dark: '#43289a' }, ['pale', 0, 'dark', 0, 0, 'pale', 0, 'dark'], 3, 14, 2.6);
const claxesea = claxeSwirl({ pale: '#4aa6d2', dark: '#174f84', mid: '#2a86bc', plum: '#5a2c84', cherry: '#c0243c', pink: '#f27aa8' }, ['mid', 0, 'dark', 0, 'pale', 'mid', 'dark', 0], 8, 16, 2.8, 0,
  (x, y, m) => (m === 'neck' ? (y > 0.52 ? 'pink' : undefined) : m === 'head' || m === 'edge' ? (y > 0.36 + 0.05 * sin(x * 16) ? 'cherry' : 'plum') : undefined));
const claxereds = claxeSwirl({ red: '#a62c40', blue: '#8088b8', grey: '#4c4c54', rose: '#c86a78' }, ['red', 0, 'blue', 'grey', 0, 'red', 'rose', 'grey'], 5, 13, 2.2, 0.7);
const claxevortex = { paints: { deep: '#2060c0', teal: '#28b0c4', slate: '#5a6278', haze: '#8fb6d0' }, mark(x, y, z, m) {
  if (m === 'edge') return x < -0.3 && abs((((y - 0.3 * x) * 6 + 9) % 1) - 0.5) < 0.2 && x > -0.52 + 0.05 * sin(y * 30) ? 'haze' : undefined;
  if (m === 'head' || m === 'neck') return noise(x * 8, y * 8, 1, 4) > 0.66 ? 'teal' : undefined;
  if (m !== 'body') return;
  const a = noise(x * 7, y * 7, z * 7, 3), b = noise(x * 13, y * 13, z * 13, 9);
  return a * 0.7 + b * 0.35 > 0.68 ? (b > 0.55 ? 'teal' : 'deep') : z > 1 && b > 0.52 ? 'slate' : undefined;
} };

// Blood on two fangs and along the lower lip.
const baronblood = face({ red: '#a81820' }, (x, v, ax, m) => {
  if (m === 'tooth' && v < -0.28 + 0.16 * noise(x * 9, v * 9, 1, 3) && x < 0.2) return 'red';
  if (m === 'body' && v < -0.5 && v > -0.8 && noise(x * 6, v * 5, 2, 5) > 0.62) return 'red';
  if (m === 'mouth' && v < -0.44) return 'red';
});

// Round white dots and colored glitter on the sides, a few pieces of it in the whirlpool.
const wormholedots = speck(['white', 'white', 'white', 'cream'], 3, 0.24, 5), wormholebits = speck(['red', 'green', 'blue', 'gold'], 3.6, 0.17, 9);
const wormholeconfetti = { paints: { white: '#eceae6', cream: '#d8d49a', red: '#d83428', green: '#2ca044', blue: '#3c60d0', gold: '#d8a838' }, mark(x, y, z, m) { return m === 'crest' ? undefined : (m === 'skirt' && wormholedots(x, y, z)) || wormholebits(x, y, z) || undefined; } };

// Father Christmas: a white beard along the bottom, a sliver of blue above it on both sides.
const creepmasbeard = { paints: { beard: '#fcfaf6', night: '#28345c' }, mark(x, y, z, m) { if (m !== 'body') return; const w = y + 0.08 * noise(x * 4, y * 4, 1, 3) - 0.1 * abs(x); return w < -0.42 ? 'beard' : w < -0.27 && abs(x) > 0.6 ? 'night' : undefined; } };

// Neon paint flicked over the key.
const nightspots = speck(['neon'], 3.1, 0.3, 14);
const nightrunnerspatter = { paints: { neon: '#dce820' }, mark(x, y, z, m) { return m === 'body' ? nightspots(x, y, z) : undefined; } };

export const ART27 = {
  pixienavi, pixietatl, pixietael, pixieheart, pixienavijar, pixietatljar, pixietaeljar, pixieheartjar, pixielisten, pixieglacial,
  pixiebubble, pixiefirefly, sabarnacle, saclover, sabismuth, cherryclover, cherryhyper, cherryghost, ututchin, ututdots, senseinose,
  senseibleed, senseistone, minotjoker, fo03blood, kr03cracks, sc03dust, fraktaldsaice, fraktaldsalagoon, fraktaldsafjord,
  fraktaldsadice, aweightucket, aweighcopper, aweighpenny, ankurared, zouwurobbery, zouwublack, gypsystripe, girlscoutheart,
  jasonblood, tantrumhearts, tantrumflakes, sqshrust, sqshzombi, miragemictlan, miragewob, chitaraeva, lioramictlan, hauntedisland,
  hauntedlight, hauntedhippo, hauntedanura, camperfireside, campersavage, campersupporter, campercompass, santapere, santafrosty,
  santayule, sweetmassanta, sweetmasgingy, sweetmasnut, blobbyblep, blobbycalico, uvcherrygold, uvcherrysilver, uvcherryspeck,
  uvcherrydust, kappaspots, kappabad, catronautfoil, catronauttai, catronautburst, catronautswirl, kingpatches, sentineldrip,
  bullfirstwaves, bullfirstflame, bullfirstleaf, skelevenom, skelelotus, skelerose, personagranite, personaglow, alpsblankssoyjak,
  alpsblankskeycon, plaguetears, nofaceditto, nofaceheno, bongosplatmisprint, bongosplatchitown, coquifirstspots, toadstooldots,
  toadstoolculture, toadstoolletters, toadstoolhumid, monolithhorus, monolithheart, recluseesc, neissusprime, neissuscacao,
  neissusbryo, neissushaze, neissusrime, davalliasolaris, davalliaargon, davalliaphthalo, davalliapyrite, olyrasterling,
  olyrachampagne, olyraantique, olyravenetian, jiahugarnet, jiahuonyx, jiahulapis, meowoglow, meowospangle, meowoflag, meowocross,
  meowogrin, harbingermask, harbingerrainbow, destinyashes, destinyhades, destinyopal, rebirthrose, rebirthtotoro, unicornmictlan,
  dormammusmoke, duckyclaws, duckydusk, duckydawn, claxelilac, claxesea, claxereds, claxevortex, baronblood, wormholeconfetti,
  creepmasbeard, nightrunnerspatter,
};
