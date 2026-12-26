// Painted artwork for the sculpts in models40.js and models41.js. Same format as art.js,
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

const forbiddenEase = (a, b, v) => { const t = min(1, max(0, (v - a) / (b - a))); return t * t * (3 - 2 * t); };

// The Betrayer, Faceless: black eye slits, violet tears above and below them.
const betrayerfaceless = face({ ink: '#1c1a1e', tear: '#5c3c84' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'band' && m !== 'eye') return;
  if (disc(ax - 0.22, v - 0.19, 0.12, 0.045) < 0) return 'ink';
  if (poly(ax, v, [0.18, 0.32, 0.27, 0.32, 0.24, 0.56]) < 0 || poly(ax, v, [0.2, 0.08, 0.32, 0.08, 0.36, -0.36]) < 0) return 'tear';
});

// Thurrg, Bloodthirsty: splashes round the mouth and over one cheek.
const thurrgblood = face({ blood: '#c81c1c' }, (x, v, ax, m, a, b, z) => {
  if (m !== 'body') return;
  if (noise(x * 5, b * 5, z * 5, 6) > 0.7 && x > -0.3 && b < 0.2) return 'blood';
});

// NeckBeard: brush strokes for brows; gold glasses and rosy cheeks; a mask; two dashes beside each eye; a moon.
const necktop = (paints, draw) => ({ paints, mark(x, y, z, m) { const w = (z - 1.05) * cos(0.24) - y * sin(0.24); return w > -0.2 ? draw(x, y * cos(0.24) + (z - 1.05) * sin(0.24), abs(x), m, y, z) : undefined; } });
const necktraitor = necktop({ ink: '#1c1a1e', skin: '#ecc4a4', lip: '#c88874' }, (x, v, ax, m) => {
  if (m === 'beard') return rect(x, v + 0.42, 0.13, 0.035, 0.03) < 0 ? 'lip' : undefined;
  if (stroke(ax, v, [0.1, 0.3, 0.2, 0.37, 0.36, 0.34], 0.035) < 0 || disc(ax - 0.23, v - 0.2, 0.05) < 0) return 'ink';
  if (m === 'pupil' || m === 'white') return 'skin';
});
const necksaint = necktop({ gold: { c: '#c49a34', metal: true }, brow: '#f0ece8', cheek: '#f0849c' }, (x, v, ax, m) => {
  if (m === 'beard') return;
  const d = rect(ax - 0.25, v - 0.17, 0.19, 0.13, 0.07);
  if (abs(d) < 0.032 || (ax < 0.09 && abs(v - 0.2) < 0.03)) return 'gold';
  if (disc(ax - 0.27, v - 0.37, 0.18, 0.05) < 0) return 'brow';
  if (disc(ax - 0.58, v - 0.04, 0.13, 0.1) < 0) return 'cheek';
});
const neckfachless = necktop({ mask: '#e8e8dc', ink: '#1c1a1e', tear: '#6c4c94' }, (x, v, ax, m, y, z) => {
  if (rect(x, v - 0.04, 0.5, 0.5, 0.2) + 0.12 * (noise(x * 9, y * 9, z * 9, 3) - 0.5) * (v < 0 ? 1 : 0.3) > 0) return;
  if (disc(ax - 0.23, v - 0.2, 0.13, 0.05) < 0 || disc(x, v + 0.33, 0.12, 0.035) < 0) return 'ink';
  if (poly(ax, v, [0.18, 0.31, 0.29, 0.31, 0.24, 0.48]) < 0 || poly(ax, v, [0.19, 0.11, 0.31, 0.11, 0.25, -0.12]) < 0) return 'tear';
  return 'mask';
});
const necksisi = necktop({ dash: '#e8481c' }, (x, v, ax, m) => { if (m === 'body' && min(line(ax, v, 0.47, 0.25, 0.52, 0.32, 0.03), line(ax, v, 0.56, 0.21, 0.61, 0.28, 0.03)) < 0) return 'dash'; });
const neckmoonface = necktop({ cream: '#dcd0b0' }, (x, v, ax, m, y, z) => {
  if (m === 'beard') return;
  if (max(disc(x - 0.34, v - 0.62, 0.13), -disc(x - 0.28, v - 0.66, 0.11)) < 0) return 'cream';
  if (stroke(ax, v, [0.1, 0.29, 0.22, 0.34, 0.38, 0.28], 0.028) < 0 || stroke(ax, v, [0.12, 0.17, 0.23, 0.13, 0.36, 0.18], 0.022) < 0) return 'cream';
});
const neckmoon = { paints: neckmoonface.paints, mark: (x, y, z, m) => (m === 'body' && abs(x) > 0.84 && disc(y - 0.05, z - 0.6, 0.08, 0.13) < 0 ? 'cream' : neckmoonface.mark(x, y, z, m)) };

// Forbidden Realm: the other landscapes. p runs across the near corner, q away from it.
const forbidden = (paints, draw) => ({ paints, mark(x, y, z, m) {
  const a = noise(x * 5, y * 5, z * 5, 7) - 0.5, b = noise(x * 13, y * 13, z * 13, 3) - 0.5, p = (x + y) * 0.7071, q = (y - x) * 0.7071;
  const s = noise(x * 2.4 + 1.2 * a, y * 2.4 + z, z * 2.4 - a, 11), wisp = abs(s * 6 - round(s * 6));
  const land = (moss, slab) => {
    for (const [i, j, r, w, t] of slab) { const u = p - i, v = q - j, d = disc(u + t * v, v, r, w) + 0.06 * a; if (d < 0) return d > -0.035 && v < 0.02 ? 'rim' : 'slab'; }
    for (const [i, j, r, w] of moss) if (disc(p - i, q - j, r, w) + 0.2 * a + 0.08 * b < 0) return b > 0.02 ? 'moss' : 'shade';
  };
  return draw({ p, q, z, a, b, m, wisp, land, top: z > 1.0 + 0.12 * a, wood: () => { const k = z / 0.172; return k - floor(k) > 0.62 ? 'seam' : 'wood'; } });
} });
const forbiddenvalley = forbidden({ river: '#3c2c60', glint: '#8478a8', bank: '#a08458', moss: '#b0c028', shade: '#748c24', slab: '#f0e4d0', rim: '#a48464', haze: '#dccca8', wood: '#f6e4c4', seam: '#d0a474' }, ({ p, q, z, a, wisp, top, land, wood }) => {
  // The river bends once on its way down from the back, and widens into a pool on the corner.
  const c = q > 0 ? -0.06 - 0.34 * q : q > -0.35 ? -0.06 + 0.16 * sin(-q * 9) : 0.09 - 0.35 * min(1, (-0.35 - q) / 0.35) + 0.2 * forbiddenEase(-0.8, -1.15, q);
  const w = abs(p - c) - 0.11 - 0.2 * forbiddenEase(1.0, 0.72, z) - 0.05 * a;
  if (z > 0.36 && p + q < 0.9 && w < 0 && (q < 0 || z > 1)) return wisp < 0.09 ? 'glint' : 'river';
  if (z > 0.36 && z > 0.55 && w < 0.07 && q < 0.4) return 'bank';
  if (top) return land([[-0.36, 0.02, 0.3, 0.3], [-0.34, -0.42, 0.24, 0.36], [0.4, 0.38, 0.32, 0.36], [0.3, -0.12, 0.26, 0.4], [0.28, -0.66, 0.2, 0.3], [0.98, -0.06, 0.18, 0.24]], [[-0.76, -0.08, 0.28, 0.14, 0], [0.7, -0.4, 0.3, 0.19, -0.5], [0.72, 0.12, 0.2, 0.13, 0.4], [0.62, 0.42, 0.18, 0.11, 0.6], [-0.3, 0.52, 0.2, 0.1, 0]]) ?? 'haze';
  if (z > 0.72 && abs(p - 0.02) < 0.44 + 0.3 * a && q < 0) return a > 0.05 ? 'moss' : a > -0.08 ? 'shade' : wood();
  return wood();
});
const forbiddencliff = forbidden({ sea: '#1c8c80', wave: '#9cd8cc', moss: '#a4c028', shade: '#5c8c24', slab: '#ecc890', rim: '#a87440' }, ({ p, q, z, a, wisp, land, top, m }) => {
  if (!top) return;
  const g = land([[-0.02, -0.12, 0.3, 0.36], [0.26, 0.14, 0.24, 0.24], [-0.82, 0.02, 0.18, 0.28], [-0.24, 0.6, 0.2, 0.22], [0.72, 0.16, 0.28, 0.18], [0.5, 0.5, 0.2, 0.16]], [[0.06, -0.06, 0.15, 0.25, -0.4], [0.42, 0.52, 0.22, 0.17, 0.5], [0.08, 0.66, 0.12, 0.18, 0]]);
  if (g) return g;
  const ring = abs(disc(p - 0.02, q + 0.2, 0.6, 0.66)) - 0.05 - 0.1 * a;
  return ring < 0 || wisp < 0.1 ? 'wave' : m === 'haze' && q > 0.45 ? undefined : 'sea';
});
const forbiddenlake = forbidden({ moss: '#b8c434', shade: '#7c982c', slab: '#e8dcc4', rim: '#ac9478', haze: '#dcd4bc', swirl: '#d4e4ec' }, ({ p, q, top, wisp, land, m, z }) => {
  if (!top) return;
  const g = land([[-0.74, -0.2, 0.2, 0.36], [-0.4, 0.22, 0.32, 0.24], [0.04, 0.42, 0.2, 0.22], [0.86, -0.42, 0.13, 0.2]], [[-0.44, 0.12, 0.22, 0.17, 0.6], [0.04, 0.12, 0.2, 0.05, 0], [0.04, 0.26, 0.17, 0.05, 0]]);
  if (g) return g;
  if (m === 'moss' || m === 'shade' || m === 'slab' || m === 'rim') return wisp < 0.14 ? 'swirl' : 'haze';
});
const forbiddenledge = forbidden({ moss: '#c0c828', shade: '#8ca024', slab: '#ecdcb8', rim: '#7c5c44', haze: '#ccd0a8', milk: '#dce4d8', sea: '#1c8c80' }, ({ p, q, z, a, b, top, wisp, land }) => {
  // A ledge of wood winds round the island in front, above the open water.
  if (q > -0.3 && !top) return;
  const f = disc(p - 0.04, q + 0.2, 0.62, 0.72) + 0.9 * max(0, 1.2 - z) + 0.08 * sin(p * 11) + 0.1 * a;
  if (f > 0.1) return top && q > 0.2 ? 'haze' : top && abs(p) > 0.7 ? land([[-0.84, -0.12, 0.2, 0.3], [0.86, -0.24, 0.2, 0.24]], []) ?? 'haze' : undefined;
  if (f > -0.02) return f > 0.045 ? 'rim' : 'slab';
  return land([[-0.1, 0.34, 0.16, 0.3], [-0.12, -0.02, 0.2, 0.26], [0.0, -0.46, 0.34, 0.24]], [[0.1, -0.06, 0.13, 0.22, -0.3], [0.12, 0.3, 0.08, 0.2, 0.3]]) ?? (wisp < 0.16 ? 'milk' : b > 0.05 ? 'moss' : 'haze');
});

// The rejuvenation ages of lost cities: leaves all over the slopes; lava in streams; ice, blue towards the base.
const rejuvenationleaf = { paints: { leaf: '#94d038', dark: '#306c20' }, mark(x, y, z, m) { if (m !== 'body' && m !== 'vein' && m !== 'pool') return; const b = noise(x * 15, y * 15, z * 15, 4), a = noise(x * 5, y * 5, z * 5, 8); return b > 0.62 - 0.2 * (a - 0.5) ? 'leaf' : b < 0.4 ? 'dark' : undefined; } };
const rejuvenationlava = { paints: { fire: '#f48c1c', red: '#e83c18', rock: '#542420' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'vein' && m !== 'pool') return;
  const a = noise(x * 2.6, y * 2.6, z * 3.6, 8), b = noise(x * 6 + 2 * a, y * 6, z * 8, 3), c = abs(a + 0.3 * b - 0.66);
  return c < 0.035 ? 'fire' : c < 0.09 ? 'red' : b > 0.62 ? 'rock' : undefined;
} };
const rejuvenationfrost = { paints: { ice: '#64b4e8', pale: '#a4d0e8', grit: '#a4a8a4' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'vein' && m !== 'pool') return;
  const a = noise(x * 4, y * 4, z * 4, 8), b = noise(x * 14, y * 14, z * 14, 3), c = a + 0.35 * b - 0.75 * z;
  if (m === 'pool') return b > 0.66 ? 'grit' : undefined;
  return c > 0.48 ? 'ice' : c > 0.36 ? 'pale' : b > 0.72 ? 'grit' : undefined;
} };

// Confectionery Woods: what the arch behind the sweets is made of, seen from above.
const confectionArch = (paints, bands) => ({ paints, mark(x, y, z, m) { if (m !== 'arch') return; const r = hypot(x - 0.04, y + 0.02); return bands[min(bands.length - 1, max(0, floor(((r - 0.37) / 0.34) * bands.length)))]; } });
const confectionPour = (toffee) => ({ paints: { toffee }, mark(x, y, z, m) { if (m !== 'body' && m !== 'hill') return; const a = atan2(y + 0.02, x - 0.04), r = z > 1.2 ? hypot(x - 0.04, y + 0.02) : 0.7 + 1.3 - z; if (a > -0.5 && a < 2.9 && r > 0.3 && r < 0.74 + 0.2 * sin(a * 5 + 0.4) + 0.1 * sin(a * 9)) return 'toffee'; } });
const confectiontoffee = confectionPour('#f0c828'), confectioncustard = confectionPour('#f0dc78');
const confectionmint = confectionArch({ yolk: '#f0dc84', rose: '#f4b8c8', lilac: '#d8b4ec', mint: '#c4ecdc' }, ['yolk', 'rose', 'lilac', 'mint']);
const confectionmilk = confectionArch({ lilac: '#d088dc', yolk: '#e8d048', mint: '#a8e8dc', berry: '#ec3c5c' }, ['lilac', 'yolk', 'mint', 'berry']);
const confectionhouse = { paints: { icing: '#fbf6f4', rose: '#f07cb4' }, mark(x, y, z, m) { if (m !== 'arch') return; if (disc(x + 0.1, y - 0.46, 0.15, 0.17) < 0) return 'icing'; if (sin(x * 26) * sin(y * 26) > 0.6) return 'rose'; } };

// Sphincter Cell Master: freckles for the one, a red streak running from the lip for the other.
const sphincterspots = face({ freckle: '#f0b41c' }, (x, v, ax, m) => { if (m === 'body' && (disc(ax - 0.3, v - 0.1, 0.055) < 0 || disc(ax - 0.2, v - 0.24, 0.05) < 0 || disc(ax - 0.86, v - 0.02, 0.055) < 0 || disc(ax - 0.44, v - 0.06, 0.045) < 0)) return 'freckle'; }, 0.2);
const sphincterdrool = face({ blood: '#e01c28', cream: '#f4e0c0' }, (x, v, ax, m) => { if (m !== 'body') return; if (line(x, v, -0.5, -0.6, -0.72, -1.1, 0.1) < 0) return 'blood'; if (line(x, v, -0.88, -0.1, -0.86, -0.5, 0.04) < 0) return 'cream'; }, 0.1);

/** Fine cracks between uneven tiles, as in crackle glaze. */
const primeCrackle = (x, y, z, k, w) => {
  const p = x * k, q = y * k, r = z * k, a = floor(p), b = floor(q), c = floor(r);
  let d = 9, e = 9;
  for (let i = -1; i < 2; i++) for (let j = -1; j < 2; j++) for (let l = -1; l < 2; l++) {
    const s = hypot(a + i + noise(a + i, b + j, c + l, 5) - p, b + j + noise(a + i, b + j, c + l, 6) - q, c + l + noise(a + i, b + j, c + l, 7) - r);
    if (s < d) { e = d; d = s; } else if (s < e) e = s;
  }
  return e - d < w;
};

// The old pilot's goggles, and a clown's face paint on one of them.
const nobostripes = face({ stripe: '#f0ae18' }, (x, v, ax, m) => { if (m === 'glass' && abs(sin((v * 0.8 - x * 0.55 + 0.25 * x * x) * 13)) > 0.62) return 'stripe'; });
const nobofangs = face({ stripe: '#ece4d4' }, (x, v, ax, m) => { if (m === 'glass' && stroke(x, v, [-0.66, 0.6, -0.52, 0.72, -0.4, 0.8], 0.028) < 0 || m === 'glass' && stroke(x, v, [-0.5, 0.58, -0.4, 0.68, -0.28, 0.76], 0.028) < 0) return 'stripe'; });
const nobonumber = face({ chalk: '#efe6d0' }, (x, v, ax, m) => { if (m === 'glass' && (stroke(x, v, [-0.44, 0.84, -0.56, 0.78, -0.54, 0.7, -0.46, 0.68, -0.5, 0.58, -0.62, 0.58], 0.026) < 0 || stroke(x, v, [-0.36, 0.86, -0.24, 0.86, -0.32, 0.68], 0.026) < 0)) return 'chalk'; });
const noboclown = face({ red: '#d8301c', blue: '#2468b4', white: '#e8e8e8' }, (x, v, ax, m) => {
  const u = abs(x - 0.06);
  if (m === 'glass') return x + 0.5 * v < -0.2 && x + 0.5 * v > -0.32 ? 'white' : x + 0.5 * v > -0.2 ? 'red' : 'blue';
  if (m !== 'skin') return;
  if (disc(u, v + 0.06, 0.19, 0.085) < 0) return 'red';
  if (v < 0.17 && v > -0.17 && abs(u - 0.31) < 0.075) return 'blue';
});

// Breakfast under glass. The hood is seen from above: u across, w towards the windshield.
const CRUISER_BACON = [-0.24, 0.4, -0.38, 0.26, -0.3, 0.06, -0.16, -0.1, -0.12, -0.26, 0.02, -0.4];
const cruisertop = (draw) => (x, y, z, m) => (m === 'body' ? draw((x + 0.02) / 1.28, (y - 0.02) / 1.28, z) : undefined);
const cruiserbacon = { paints: { white: '#f6f1e6', crisp: '#e4bd94', yolk: '#f4d414', shine: '#fbf0a0', meat: '#bc1c2c', dark: '#7c1020', fat: '#e08c84' }, mark: cruisertop((u, w, z) => {
  if (z < 0.9) return;
  const b = stroke(u + 0.03 * sin(w * 22), w, CRUISER_BACON, 0.125);
  if (b < 0) return b < -0.095 ? 'fat' : b < -0.055 ? 'dark' : b < -0.025 ? 'meat' : 'dark';
  const e = disc(u - 0.17, w - 0.1, 0.33, 0.3) + 0.07 * (noise(u * 7, w * 7, 1, 4) - 0.5);
  if (e > 0) return;
  if (hypot(u - 0.13, w - 0.2) < 0.03) return 'shine';
  if (disc(u - 0.17, w - 0.15, 0.135, 0.115) < 0) return 'yolk';
  return e > -0.05 || (w < -0.02 && noise(u * 12, w * 12, 2, 6) > 0.52) ? 'crisp' : 'white';
}) };
const CRUISER_FRIES = [[0.12, 0.02, 0.3, 0.4], [0.24, 0.0, 0.14, 0.38], [0.24, 0.0, 0.42, 0.34], [0.38, -0.02, 0.36, 0.2]];
const cruiserburger = { paints: { flame: '#f0c414', red: '#dc2c1c', bun: '#e08034', crust: '#b45820', leaf: '#5c9c2c', meat: '#5c2c18', cheese: '#f0b024', fry: '#f0a03c', dip: '#b8641c' }, mark(s, y, z, m) {
  if (m !== 'body' && m !== 'side' && m !== 'nose') return;
  const w = (y - 0.02) / 1.22;
  let x = s;
  if (z > 0.9) {
    x = s / 1.22;
    if (disc(x + 0.25, w - 0.24, 0.27, 0.19) < 0) return disc(x + 0.28, w - 0.28, 0.2, 0.12) < 0 ? 'bun' : 'crust';
    for (const [k, name] of [[0.05, 'leaf'], [0.09, 'cheese'], [0.13, 'meat'], [0.2, 'bun']]) if (disc(x + 0.25, w - 0.24 + k, 0.27, 0.19) < 0) return name;
    for (const [a, b, c, d] of CRUISER_FRIES) { const l = line(x, w, a, b, c, d, 0.05); if (l < 0) return l < -0.018 ? 'fry' : 'dip'; }
  }
  const k = abs(s) > abs(y) && z < 0.9 ? z * 1.4 : s, f = y + 0.2 * abs(sin(k * 8 + 2 * noise(k * 3, 1, 1, 3))) + 0.12 * noise(k * 9, y * 5, 1, 8);
  return f < -0.12 ? (f < -0.32 ? 'flame' : 'red') : undefined;
} };
const cruiserwaffle = { paints: { ridge: '#e0a460', pit: '#a05824', rim: '#c88040', berry: '#c42c58', pulp: '#f4b8c4', butter: '#e8e48c', cream: '#d4cc6c' }, mark: cruisertop((u, w, z) => {
  if (z < 0.9) return;
  if (rect((u - 0.1) * 0.9 + (w - 0.2) * 0.4, (w - 0.2) * 0.9 - (u - 0.1) * 0.4, 0.08, 0.07) < 0) return w < 0.16 ? 'cream' : 'butter';
  for (const [a, b, r] of [[-0.02, 0.34, 0.12], [-0.17, 0.2, 0.13], [-0.27, 0.02, 0.1]]) { const s = disc(u - a, w - b, r * 1.15, r * 0.8); if (s < 0) return s < -0.045 ? 'pulp' : 'berry'; }
  const d = disc(u - 0.02, w - 0.03, 0.42, 0.37);
  if (d > 0) return;
  const p = (u * 0.8 + w * 0.6) * 7.4, q = (w * 0.8 - u * 0.6) * 7.4;
  return d > -0.05 ? 'rim' : abs(p - round(p)) < 0.2 || abs(q - round(q)) < 0.2 ? 'ridge' : 'pit';
}) };

// Paint on the long dome. t runs from the face to the crown.
const xenodome = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'dome' ? draw(x, (y + 0.2) * 0.848 + (z - 0.82) * 0.53, abs(x)) : undefined; } });
const XENO_BLOOMS = [[0.02, 0.86, 0.22], [0.42, 0.66, 0.16], [-0.38, 0.62, 0.15], [0.36, 1.1, 0.15], [-0.32, 1.12, 0.15]];
const xenoblooms = xenodome({ night: '#17161a', petal: '#dc2820', heart: '#f0c020', leaf: '#2c9c4c' }, (x, t) => {
  if (t < 0.4 + 0.12 * cos(x * 7)) return;
  for (const [a, b, r] of XENO_BLOOMS) { const d = hypot(x - a, t - b), k = atan2(t - b, x - a); if (d < r * 0.26) return 'heart'; if (d < r * (0.72 + 0.28 * cos(k * 8))) return 'petal'; if (d > r * 1.08 && d < r * 1.3 && sin(k * 5 + a * 9) > 0.1) return 'leaf'; }
  return 'night';
});
const xenocaptain = xenodome({ ink: '#1b1a1c', red: '#d8241c' }, (x, t, ax) => {
  if (disc(x + 0.21, t - 0.29, 0.05, 0.05) < 0) return 'red';
  const s = min(disc(x, t - 0.98, 0.19, 0.16), rect(x, t - 0.84, 0.1, 0.07, 0.03));
  if (s < 0) return s > -0.045 || disc(ax - 0.07, t - 0.95, 0.045, 0.05) < 0 ? 'ink' : undefined;
  const b = min(line(ax, t, 0, 0.63, 0.24, 0.74, 0.04), line(ax, t, 0, 0.63, 0.24, 0.52, 0.04), hypot(ax - 0.27, t - 0.78) - 0.055, hypot(ax - 0.27, t - 0.48) - 0.055, hypot(ax - 0.31, t - 0.71) - 0.045, hypot(ax - 0.31, t - 0.55) - 0.045);
  if (b < 0) return 'ink';
});
const xenobreach = { paints: { vein: { c: '#2cd84c', glow: '#40f060' }, flash: { c: '#a8f8a8', glow: '#a8f8a8' } }, mark(x, y, z, m) {
  if (m !== 'dome') return;
  const t = (y + 0.2) * 0.848 + (z - 0.82) * 0.53, k = hypot(x, t - 0.62), a = atan2(t - 0.62, x);
  if (k < 0.07 + 0.12 * max(0, cos(a * 4)) ** 6) return k < 0.06 ? 'flash' : 'vein';
  return t < 0.44 && primeCrackle(x, y, z, 3.4, 0.07) ? 'vein' : undefined;
} };

const fatcrackle = { paints: { line: '#e4e4e6' }, mark: (x, y, z, m) => (m === 'body' && primeCrackle(x, y, z, 2.7, 0.06) ? 'line' : undefined) };

// Skies and glazes for the palm tree.
const PALM_CLOUDS = [[-0.42, -0.24], [0.42, -0.4], [-0.5, 0.5], [0.3, -8.42], [-0.45, -8.62], [5.1, 0.4], [4.6, 0.7], [5.5, 0.72]];
const palmsky = { paints: { cloud: '#f2f5f8', dark: '#c8dcec' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'top') return;
  const [u, w] = flat(x, y, z);
  for (const [a, b] of PALM_CLOUDS) { const p = u - a, q = w - b, d = min(disc(p, q, 0.22, 0.06), disc(p + 0.03, q - 0.06, 0.11, 0.08), disc(p - 0.1, q - 0.03, 0.09, 0.06)); if (d < 0) return q < -0.025 ? 'dark' : 'cloud'; }
} };
const palmpatches = { paints: { pink: '#c84ccc' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'top') return;
  const e = 0.12 * (noise(x * 6, y * 6, z * 6, 4) - 0.5);
  return z > 0.8 && min(disc(x + 0.5, y + 0.44, 0.19, 0.14), disc(x - 0.6, y + 0.12, 0.13, 0.1), disc(x + 0.62, y - 0.36, 0.1, 0.16), disc(x - 0.2, y - 0.66, 0.16, 0.08)) + e < 0 ? 'pink' : undefined;
} };
const palmcrackle = { paints: { line: '#c4c8d0', pale: '#7c808a', ink: '#5c5e66' }, mark(x, y, z, m) {
  const tree = m === 'leaf' || m === 'trunk';
  return primeCrackle(x, y, z, tree ? 3.4 : 2.7, tree ? 0.035 : 0.05) ? (tree ? 'ink' : z > 0.95 ? 'pale' : 'line') : undefined;
} };

// Bands on a prawn.
const kizushiprawn = { paints: { pale: '#fbd8c0' }, mark(x, y, z, m) { return m === 'fish' && abs(sin((x + 0.3 * y) * 15)) < 0.34 ? 'pale' : undefined; } };
const kizushitako = { paints: { red: '#cc2430' }, mark(x, y, z, m) {
  if (m !== 'fish') return;
  const u = (x + 0.02) * 0.985 + (y - 0.06) * 0.17, w = (y - 0.06) * 0.985 - (x + 0.02) * 0.17;
  return disc(u, w - 0.03, 0.29, 0.115) > -0.025 ? 'red' : undefined;
} };

// Painted hoods, a rainbow for a heart, and one with skin still on.
const IDOL_SCROLLS = [[-0.7, 0.62], [0.62, 0.7], [-0.86, 0.1], [0.9, 0.2], [0, 1.0], [0.92, -0.4], [-0.9, -0.4]];
const skullvanaidol = { paints: { ink: '#26222c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), u = x * (1 - 0.4 * max(0, -N(y, z))) + (abs(x) > 0.85 ? 0.8 * (y + 0.2) : 0);
  let d = 9, p = 0, q = 0;
  for (const [a, b] of IDOL_SCROLLS) { const e = hypot(u - a, v - b); if (e < d) { d = e; p = u - a; q = v - b; } }
  return sin(d * 30 - atan2(q, p)) > 0.45 ? 'ink' : undefined;
} };
const skullvanameander = { paints: { blue: '#2838a4', deep: '#1c2468' }, mark(x, y, z, m) {
  if (m !== 'body' || N(y, z) > 0.12) return;
  const p = z > 1.1 ? x * 1.25 : (y - 0.1) * 1.25, q = z > 1.1 ? (y - 0.6) * 1.25 : (z - 0.6) * 1.25, a = p - round(p), b = q - round(q), r = max(abs(a), abs(b));
  return (r > 0.4 || (r > 0.16 && r < 0.27 && !(a > 0 && abs(b) < 0.1)) || (abs(b) < 0.06 && a > 0.16)) ? 'blue' : undefined;
} };
const skullvanarainbow = face({ orange: '#e87424', blue: '#2c74c4', yellow: '#f0cc20', green: '#3c9c3c', red: '#d03028' }, (x, v, ax, m) => { if (m === 'heart') return ['orange', 'blue', 'yellow', 'green', 'red'][max(0, min(4, floor((x + 0.06 * sin(v * 9) + 0.25) * 10)))]; });
const ZEN_TEETH = [[-0.33, -0.05], [-0.18, -0.03], [0.02, -0.03], [0.33, -0.05], [-0.25, -0.29], [0.02, -0.36], [0.25, -0.28]];
const skullvanazen = face({ gum: '#7c1430', tongue: '#c03048', tooth: '#f4eee8', iris: '#d8286c', brow: '#2c2426' }, (x, v, ax, m) => {
  if (m === 'eye') return hypot(ax - 0.5, v - 0.42) < 0.065 ? 'iris' : undefined;
  if (m === 'hollow' || m === 'jaw' || m === 'mask') {
    if (line(ax, v, 0.4, 0.68, 0.66, 0.68, 0.028) < 0) return 'brow';
    const d = max(disc(x, v + 0.1, 0.48, 0.34), v - 0.02 - 0.3 * x * x);
    if (d > 0) return;
    for (const [a, b] of ZEN_TEETH) if (disc(x - a, v - b, 0.05, 0.06) < 0) return 'tooth';
    return disc(x, v + 0.19, 0.22, 0.08) < 0 ? 'tongue' : 'gum';
  }
});

// Rune stones: the sign painted on the stone, seen from above.
const runeSign = (c, draw) => ({ paints: { sign: c, ink: '#2a282b' }, mark(x, y, z, m) { return m === 'stone' && z > 0.86 ? draw(x, y - 0.04, abs(x)) : undefined; } });
const RUNE_FLAME = [-0.24, 0.16, -0.27, -0.06, -0.17, -0.25, 0, -0.29, 0.17, -0.25, 0.27, -0.06, 0.25, 0.18, 0.16, 0.26, 0.1, 0.08, 0.03, 0.25, -0.04, 0.24, -0.09, 0.08, -0.17, 0.27];
const runeDrop = (x, w) => (min(disc(x, w + 0.1, 0.165, 0.17), max(abs(x) - 0.165 * (0.36 - w) / 0.46, -0.12 - w, w - 0.36)) < 0 ? 'sign' : undefined);
const runeWings = (x, w, ax) => (max(disc(ax - 0.23, w - 0.09, 0.17, 0.2), 0.03 - disc(ax - 0.08, w - 0.24, 0.1, 0.14)) < 0 ? 'sign' : undefined);
const runeblood = runeSign('#e0485c', runeDrop), runewater = runeSign('#2494d0', runeDrop), runesoul = runeSign('#c4ccec', runeWings), runesoulv = runeSign('#bca0ec', runeWings);
const runefire = runeSign('#8c1830', (x, w) => (poly(x, w, RUNE_FLAME) < 0 ? 'sign' : undefined));
const runefirev = runeSign('#d42c4c', (x, w) => (poly(x, w, RUNE_FLAME) < 0 ? 'sign' : undefined));
const runedeath = runeSign('#eceae6', (x, w, ax) => {
  if (min(disc(ax - 0.07, w - 0.2, 0.035, 0.045), disc(x, w - 0.1, 0.02, 0.03)) < 0) return 'ink';
  if (min(disc(x, w - 0.17, 0.165, 0.17), line(ax, w, 0, -0.18, 0.17, -0.07, 0.05), line(ax, w, 0, -0.18, 0.17, -0.3, 0.05)) < 0) return 'sign';
});
const runenature = runeSign('#1ca850', (x, w, ax) => (min(max(abs(disc(x, w - 0.09, 0.25, 0.2)) - 0.045, -0.06 - w), line(ax, w, 0.17, -0.05, 0.07, -0.12, 0.045), line(ax, w, 0.07, -0.12, 0.075, -0.32, 0.045)) < 0 ? 'sign' : undefined));

// Ink thrown over the block of a key: round spots on top, torn patches down the walls.
const sharinganInk = (c, base, k, cut, seed) => ({ paints: { ink: c }, mark(x, y, z, m) {
  if (m !== 'body' && m !== base) return;
  const [u, w] = flat(x, y, z);
  if (z > 0.9) return speck(['ink'], k, 0.42, seed)(x, y, z);
  return noise(u * 2.2, w * 5, 1, seed) + 0.35 * noise(u * 9, w * 9, 2, seed) > cut ? 'ink' : speck(['ink'], k, 0.36, seed + 1)(x, y, z);
} });
const sharinganrevenge = sharinganInk('#1c1b1f', 'body', 4.5, 1.0, 3), sharingantoxic = sharinganInk('#12382c', 'body', 5, 0.86, 7), sharingansanguine = sharinganInk('#221416', 'body', 4.6, 0.84, 5);

// Blood over the skull and round the key.
const skulbmassacre = { paints: { blood: '#c0202c' }, mark(x, y, z, m) {
  if (m === 'line' || m === 'shell') return;
  const [u, w] = flat(x, y, z);
  if (m === 'skull') return z > 0.94 && max(-0.1 - w, w + x * 0.9 - 0.42, -w - x * 1.6 - 0.28 + 0.2 * noise(x * 6, w * 6, 1, 2)) < 0 ? 'blood' : undefined;
  if (z > 0.9) return disc(x, y - 0.16, 0.6, 0.72) > 0.0 + 0.16 * noise(x * 4, y * 4, 1, 6) || noise(x * 7, y * 7, 1, 8) > 0.74 ? 'blood' : undefined;
  return z > 0.42 + 0.3 * noise(u * 3, w * 3, 2, 4) && z < 0.66 + 0.1 * noise(u * 5, 1, 1, 7) ? 'blood' : speck(['blood'], 6, 0.42, 9)(x, y, z);
} };
// Peace signs with something of their own behind the bars.
const serenityBehind = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'field' && z > 0.92 ? draw(x, y - 0.05) : undefined; } });
const serenitysunrise = serenityBehind({ a: '#f49448', b: '#f4e06c', c: '#ec5c84' }, (x, w) => { const q = w + 0.05 * sin(x * 9); return q > 0.17 ? 'a' : q > -0.12 ? 'b' : 'c'; });
const serenityspace = serenityBehind({ a: '#c42434', b: '#d45cc4', c: '#2448b8' }, (x, w) => (w < -0.12 + 0.3 * x * x ? 'c' : x > 0.12 ? 'b' : 'a'));
const serenitybep = { paints: { a: '#c8343c', b: '#2c50b8', w: '#dce4f0' }, mark(x, y, z, m) {
  if (m === 'field' && z > 0.92) return x + 0.4 * (y - 0.05) < -0.02 && y > -0.1 ? 'a' : 'b';
  if (y < -0.6 && z < 0.55 && z > 0.18 && write([['BEPIS', -0.42, 0.36, 0.125, 0.12, 0]])(x, z)) return 'w';
} };
const serenityportal = serenityBehind({ a: '#94942c', b: '#74862a', c: '#a88a3a' }, (x, w) => { const r = hypot(x, w) + 0.05 * sin(atan2(w, x) * 3); return r < 0.12 ? 'a' : r < 0.26 ? 'b' : r < 0.38 ? 'a' : 'c'; });

// Cherry blanks: goo over the front edge, or dots on top.
const cherryGoopEdge = [[-0.72, 0.2, 0.07], [-0.26, 0.14, 0.1], [0.24, 0.3, 0.05], [0.62, 0.1, 0.07]];
const cherrygoop = { paints: { goo: '#1cb0a8', dark: '#28242c' }, mark(x, y, z) {
  if (!(y < 0 && abs(y) > abs(x) * 0.985 && z < 1.02 + 0.09 * x * x * 2 - 0.09)) return x < -0.5 && abs(x) > abs(y) && z < 1 ? 'dark' : undefined;
  let low = 0.64; for (const [a, h, r] of cherryGoopEdge) low = min(low, h + 26 * max(0, abs(x - a) - r) ** 1.6);
  return z > low ? 'goo' : undefined;
} };
const cherrydots = { paints: { dot: '#7cd4cc', corner: '#6c24b0' }, mark(x, y, z) {
  if (z > 0.95 && min(hypot(x - 0.02, y - 0.38), hypot(x + 0.2, y - 0.08), hypot(x - 0.22, y - 0.08)) < 0.1) return 'dot';
  if (y < 0 && hypot(x + 0.5, y + 0.7, (z - 1) * 0.8) < 0.42) return 'corner';
} };
const cherryspot = (c) => ({ paints: { dot: c }, mark(x, y, z) { return z > 0.9 && hypot(x, y - 0.06) < 0.19 ? 'dot' : undefined; } });
const cherryreddot = cherryspot('#c41c28'), cherryteal = cherryspot('#1ca4a4');

// Runeclack: marks beside the hole, and a crown splashed with gold.
const clackdots = face({ dot: '#7cd4cc' }, (x, v, ax, m) => (m === 'body' && min(hypot(x + 0.68, v + 0.14), hypot(x + 0.78, v + 0.36), hypot(x + 0.56, v + 0.36)) < 0.08 ? 'dot' : undefined), -0.4);
const clackmiami = face({ dot: '#1cb4ac' }, (x, v, ax, m) => (m === 'body' && disc(x - 0.8, v + 0.02, 0.1, 0.13) < 0 ? 'dot' : undefined), -0.5);
const clackreddot = { paints: { dot: '#d41c24' }, mark(x, y, z, m) { return m === 'body' && z > 1.0 && hypot(x, y - 0.3) < 0.3 ? 'dot' : undefined; } };
const clackgold = face({ gold: { c: '#e09c1c', metal: true }, soot: '#1f1c1a' }, (x, v, ax, m, X, y, z) => {
  if (m !== 'body') return;
  if (v > 0.6 && noise(x * 12, y * 12, z * 12, 4) > 0.72) return 'soot';
  if (v > 0.2 - 0.5 * noise(x * 3, 1, 1, 2) && ax < 0.8) return 'gold';
  if (abs(ax - 0.5) < 0.14 && v > -0.62 - 0.25 * noise(x * 4, 3, 1, 2)) return 'gold';
  if (x > 0.6 && abs(v + 0.1 + 0.5 * (x - 0.6) - 0.06 * sin(x * 14)) < 0.06) return 'gold';
  if (v < -0.4 && v > -0.75 && noise(x * 13, v * 13, 1, 6) > 0.72) return 'soot';
}, -0.6);

// Suika: war paint on the cheeks.
const suikacamp = face({ stripe: '#ecebe4', dark: '#1f5c50' }, (x, v, ax, m) => {
  if (m === 'body' && ax > 0.55 && min(line(ax, v, 0.6, 0.12, 0.88, 0.16, 0.035), line(ax, v, 0.6, 0.0, 0.84, 0.01, 0.032)) < 0) return 'stripe';
  if (m === 'paw' && noise(x * 5, v * 9, 1, 3) > 0.5) return 'dark';
});

// Blasé: what each ape wears on its fur.
const BLASE_BOLT = [0.5, 0.78, 0.62, 0.4, 0.55, 0.3, 0.8, 0.02, 0.72, -0.14, 0.88, -0.5];
const blaseflash = face({ bolt: '#f0c83c' }, (x, v, ax, m) => {
  if (m === 'chest') return disc(x, v + 1.02, 0.64, 0.17) < 0 ? 'bolt' : undefined;
  if (m !== 'body') return;
  if (min(stroke(ax, v, BLASE_BOLT, 0.045), stroke(ax, v, [0.18, 1.1, 0.24, 0.92, 0.16, 0.84], 0.06), stroke(ax, v, [0.86, -0.72, 0.62, -0.76, 0.5, -0.66, 0.34, -0.82, 0.2, -0.86], 0.04)) < 0) return 'bolt';
}, -0.3);
const blaselantern = face({ glow: '#58b830', emblem: '#a8c83c', skin: '#f0b49c' }, (x, v, ax, m) => {
  if ((m === 'nose' && ax > 0.15) || (m === 'face' && disc(x, v - 0.4, 0.56, 0.36) > -0.03)) return 'skin';
  if (m === 'chest') return disc(x, v + 1.02, 0.44, 0.16) < 0 ? 'emblem' : undefined;
  if (m === 'body' && v < 0.12 && ax > 0.3 && disc(x, v + 0.3, 0.92, 0.6) < -0.02 + 0.2 * (noise(atan2(x, v) * 9, 1, 1, 3) - 0.5)) return 'glow';
});
const blasesuper = face({ gold: '#f0b02c', blot: '#1f1c22', blush: '#d07c50' }, (x, v, ax, m) => {
  if (m === 'chest') return disc(x, v + 1.02, 0.5, 0.17) < 0 ? 'gold' : undefined;
  if (m === 'muzzle' && line(x, v, -0.12, -0.56, -0.05, -0.64, 0.04) < 0) return 'blot';
  if (m === 'lid' && v < 0.52) return 'blush';
});
const blasenanaba = face({ ink: '#232026', pearl: '#ecebe8' }, (x, v, ax, m) => {
  if (m === 'chest') return disc(x, v + 1.02, 0.56, 0.17) < 0 ? 'pearl' : undefined;
  if (m === 'muzzle' && v < 0.1) { if (stroke(ax, v, [0.05, -0.2, 0.3, -0.24, 0.58, -0.42], 0.05) < 0 || line(x, v, 0, -0.56, 0, -0.7, 0.07) < 0) return 'ink'; }
});
const blasebat = face({ bat: '#c8c030' }, (x, v, ax, m) => (m === 'chest' && disc(x, v + 1.02, 0.56, 0.17) < 0 ? 'bat' : undefined));

// Exodia: a rosy patch under each eye.
const exodiarouge = face({ rose: '#ec7c98' }, (x, v, ax, m) => (m === 'face' && rect(ax - 0.52, v + 0.06, 0.09, 0.07, 0.02) < 0 ? 'rose' : undefined));

// Suika v2: what is painted on the headband plate, and on the face.
const suikaleaf = face({ ink: '#17151a' }, (x, v, ax, m) => {
  if (m === 'plate') return min(stroke(x, v - 0.77, [0.26, 0.13, 0.12, 0.08, -0.04, 0.11, -0.16, 0.0, -0.08, -0.11, 0.08, -0.09, 0.09, 0.01, 0.0, 0.0], 0.034), stroke(x, v - 0.77, [-0.16, -0.0, -0.28, -0.13], 0.034)) < 0 ? 'ink' : undefined;
  if (m === 'iris') return min(disc(ax - 0.32, v - 0.03, 0.055), disc(ax - 0.22, v - 0.0, 0.035), disc(ax - 0.4, v - 0.08, 0.035), disc(ax - 0.36, v + 0.08, 0.035)) < 0 ? 'ink' : undefined;
  if (m === 'face' && x < 0) return min(line(x, v, -0.68, -0.02, -0.5, -0.2, 0.028), line(x, v, -0.62, -0.16, -0.42, -0.34, 0.028), line(x, v, -0.56, -0.3, -0.38, -0.44, 0.025), line(x, v, -0.64, -0.08, -0.58, -0.28, 0.025)) < 0 ? 'ink' : undefined;
});
const suikabones = face({ bone: '#f2efea', red: '#dc3450', navy: '#17305c' }, (x, v, ax, m) => {
  if (m === 'plate') { const w = v - 0.77, k = x - 0.12 * floor(x / 0.12) - 0.06; return min(max(abs(w) - 0.035, ax - 0.34), max(abs(k) - 0.032, abs(w) - 0.13 + 0.2 * abs(x), ax - 0.3), disc(x + 0.32, w, 0.07)) < 0 ? 'bone' : undefined; }
  if (m === 'iris') return disc(ax - 0.32, v - 0.03, 0.085, 0.1) < 0 ? 'navy' : undefined;
  if (m === 'face') return min(line(x, v, -0.44, -0.18, -0.26, -0.36, 0.045), line(x, v, -0.26, -0.18, -0.44, -0.36, 0.045)) < 0 ? 'red' : undefined;
});
const suikaankh = face({ gold: '#c8d020', yellow: '#f0c41c', dark: '#2a282e', gray: '#96949c' }, (x, v, ax, m) => {
  if (m === 'plate') { const w = v - 0.77; return min(abs(disc(x, w - 0.08, 0.055, 0.065)) - 0.025, line(x, w, 0, 0, 0, -0.14, 0.03), line(x, w, -0.1, -0.02, 0.1, -0.02, 0.03), line(x, w, -0.34, 0.1, -0.34, -0.1, 0.035), line(x, w, -0.24, 0.1, -0.2, 0.0, 0.028), line(x, w, 0.34, 0.1, 0.34, -0.08, 0.035), line(x, w, 0.22, 0.12, 0.24, 0.02, 0.028)) < 0 ? 'gold' : undefined; }
  if (m === 'iris') return disc(ax - 0.33, v - 0.03, 0.08, 0.09) < 0 ? 'gray' : undefined;
  if (m === 'face') { const d = v + 0.28 + 0.24 * ax * ax; return ax > 0.14 && (abs(d) < 0.035 || abs(d + 0.13) < 0.03) ? 'yellow' : rect(ax - 0.6, v - 0.16, 0.09, 0.1, 0.04) < 0 ? 'dark' : undefined; }
});
const suikaword = write([['KDA', -0.27, 0.78, 0.145, 0.095, 0]]);
const suikastage = face({ ink: '#1c1b20', dark: '#3c3b42', violet: '#c084cc' }, (x, v, ax, m) => {
  if (m === 'plate') return suikaword(x, v) ? 'ink' : undefined;
  if (m === 'hair') return x < -0.02 ? 'violet' : undefined;
  if (m === 'face') return min(abs(v + 0.08 - 0.3 * (ax - 0.6)) - 0.03, abs(v + 0.26 - 0.3 * (ax - 0.5)) - 0.03) < 0 && ax > 0.36 ? 'dark' : undefined;
});
const suikapatches = face({ orange: '#ee5428', white: '#dedae2', dark: '#2e2b2c' }, (x, v, ax, m) => {
  if (m === 'plate') return min(abs(disc(x, v - 0.77, 0.11, 0.09)) - 0.025, line(x, v, 0, 0.77, 0, 0.85, 0.02)) < 0 ? 'orange' : undefined;
  if (m === 'iris') return disc(ax - 0.33, v - 0.03, 0.06, 0.08) < 0 ? 'dark' : undefined;
  if (m === 'face') return min(disc(x + 0.62, v - 0.18, 0.13, 0.11), disc(x - 0.6, v + 0.12, 0.13, 0.1), disc(x + 0.44, v + 0.3, 0.1, 0.06), disc(x - 0.26, v + 0.48, 0.12, 0.06), disc(x + 0.12, v + 0.42, 0.07, 0.05)) < 0 ? 'orange' : undefined;
  if (m === 'rope' || m === 'body') return noise(x * 4.5, v * 4.5, 3, 11) > 0.6 ? 'white' : undefined;
});

// Sumo v2: the signs on the eye patch.
const onPatch = (x, v) => { const a = x + 0.4, b = v - 0.16; return [a * 0.8 + b * 0.6, b * 0.8 - a * 0.6]; };
const sumoleaf = face({ ink: '#17151a', cream: '#f0c8a0' }, (x, v, ax, m) => {
  if (m === 'patch') { const [s, t] = onPatch(x, v); return stroke(s, t, [0.3, 0.04, 0.14, 0.0, 0.04, 0.09, -0.1, 0.09, -0.16, -0.02, -0.06, -0.09, 0.03, -0.03, -0.05, 0.02], 0.028) < 0 || line(s, t, -0.16, -0.02, -0.26, -0.12, 0.028) < 0 ? 'ink' : undefined; }
  if (m === 'fringe') return x > 0.52 ? 'cream' : undefined;
  if (m === 'iris') return min(disc(x - 0.41, v - 0.1, 0.035), disc(x - 0.47, v - 0.14, 0.022), disc(x - 0.36, v - 0.05, 0.022)) < 0 ? 'ink' : undefined;
});
const sumofish = face({ bone: '#f2efea' }, (x, v, ax, m) => {
  if (m !== 'patch') return;
  const [s, t] = onPatch(x, v), k = s - 0.13 * floor(s / 0.13) - 0.065;
  return min(line(s, t, -0.2, 0, 0.75, 0, 0.026), s < -0.1 ? poly(s, t, [-0.32, 0, -0.16, 0.12, -0.16, -0.12]) : max(abs(k) - 0.028, abs(t) - 0.1)) < 0 ? 'bone' : undefined;
});
const sumohex = face({ steel: '#a8b0c8', orange: '#ee5428', white: '#e4e0e8' }, (x, v, ax, m) => {
  if (m === 'patch') { const [s, t] = onPatch(x, v); return abs(max(abs(t) * 0.866 + abs(s + 0.04) * 0.5, abs(s + 0.04)) - 0.115) < 0.03 || min(line(s, t, 0.22, 0.05, 0.6, 0.05, 0.022), line(s, t, 0.22, -0.05, 0.6, -0.05, 0.022)) < 0 ? 'steel' : undefined; }
  if (m === 'fringe') return x > 0.2 && noise(x * 6, v * 6, 1, 4) > 0.58 ? 'white' : undefined;
  if (m === 'muzzle') return line(ax, v, 0.22, -0.06, 0.34, -0.3, 0.025) < 0 ? 'orange' : undefined;
  if (m === 'iris') return disc(x - 0.4, v - 0.09, 0.045) < 0 ? 'orange' : undefined;
});
const sumoankh = face({ gold: '#c8d020', yellow: '#f0c41c' }, (x, v, ax, m) => {
  if (m === 'patch') { const [s, t] = onPatch(x, v); return min(abs(disc(s - 0.14, t, 0.08, 0.055)) - 0.026, line(s, t, 0.05, 0, -0.22, 0, 0.032), line(s, t, 0.0, -0.13, 0.0, 0.13, 0.032), line(s, t, 0.5, -0.05, 0.62, 0.05, 0.03)) < 0 ? 'gold' : undefined; }
  if (m === 'iris') return v < 0.03 ? 'gold' : undefined;
});
const sumostage = face({ ink: '#1c1b20', teal: '#48b89c', violet: '#c084cc' }, (x, v, ax, m) => {
  if (m === 'patch') { const [s, t] = onPatch(x, v); return write([['KD', -0.2, 0, 0.13, 0.1, 0]])(s, t) ? 'ink' : undefined; }
  if (m === 'fringe') return x > 0.3 ? 'teal' : undefined;
  if (m === 'ear') return x < 0 ? 'violet' : undefined;
  if (m === 'muzzle') return min(disc(ax - 0.28, v + 0.3, 0.05), disc(x + 0.08, v + 0.46, 0.06, 0.04)) < 0 ? 'violet' : undefined;
});

// Rush: dots on the cheeks, whiskers, stripes on the helmet.
const rushdots = face({ dot: '#f09434' }, (x, v, ax, m) => (m === 'muzzle' && disc(ax - 0.76, v - 0.05, 0.075) < 0 ? 'dot' : undefined));
const rushbuzz = face({ dot: '#ee6a24', blue: '#2c8cb4', red: '#c82c34', violet: '#8038a8' }, (x, v, ax, m) => {
  if (m === 'arm') return abs(ax + 0.5 * v - 0.36) < 0.07 ? 'violet' : undefined;
  if (m === 'muzzle') return disc(ax - 0.76, v - 0.05, 0.08) < 0 ? 'dot' : undefined;
  if (m === 'body') return min(line(x, v, -0.46, 0.56, -0.45, 0.68, 0.028), line(x, v, -0.36, 0.58, -0.35, 0.7, 0.028)) < 0 ? 'blue' : line(x, v, -0.25, 0.62, -0.24, 0.72, 0.035) < 0 ? 'red' : undefined;
});
const rushwhiskers = face({ ink: '#1c2c5c', white: '#f4f2ef' }, (x, v, ax, m) => {
  if (m === 'pupil') return disc(ax - 0.2, v - 0.2, 0.032, 0.05) < 0 ? 'white' : undefined;
  return m === 'muzzle' && v > -0.24 && min(line(ax, v, 0.36, -0.02, 0.52, 0.05, 0.02), line(ax, v, 0.36, -0.09, 0.54, -0.06, 0.02), line(ax, v, 0.35, -0.16, 0.5, -0.17, 0.02)) < 0 ? 'ink' : undefined;
});
const rushlines = face({ ink: '#1e1c24' }, (x, v, ax, m) => (m === 'body' && min(line(ax, v, 0.18, 0.7, 0.5, 0.6, 0.03), line(ax, v, 0.62, 0.46, 0.8, 0.36, 0.03)) < 0 ? 'ink' : undefined));
const rushstripes = face({ ink: '#26242a', white: '#f1efec' }, (x, v, ax, m) => {
  if (m === 'paw') return abs(((v * 5 + ax * 5) % 1 + 1) % 1 - 0.5) < 0.2 ? 'ink' : undefined;
  if (m === 'pupil') return disc(ax - 0.18, v - 0.24, 0.035) < 0 ? 'white' : undefined;
});

// Battle Kid: cheeks, whiskers, a mask over nose and mouth.
const battlebuzz = face({ dot: '#ec6c34', teal: '#1c7484' }, (x, v, ax, m) => {
  if (m === 'face') return rect(ax - 0.42, v + 0.21, 0.07, 0.035, 0.02) < 0 ? 'dot' : undefined;
  if (m === 'body') return min(line(x, v, -0.66, 0.42, -0.62, 0.6, 0.035), line(x, v, -0.56, 0.4, -0.52, 0.58, 0.035), line(x, v, -0.66, 0.5, -0.52, 0.48, 0.03)) < 0 ? 'teal' : undefined;
});
const battlepupils = face({ ink: '#1c1b20' }, (x, v, ax, m) => (m === 'iris' && disc(ax - 0.31, v - 0.03, 0.045, 0.07) < 0 ? 'ink' : undefined));
const battlewhiskers = face({ ink: '#1c1b20', red: '#d8203c' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (disc(x, v + 0.18, 0.075, 0.07) < 0) return 'red';
  return min(line(ax, v, 0.34, -0.22, 0.54, -0.18, 0.022), line(ax, v, 0.32, -0.3, 0.5, -0.31, 0.022), line(ax, v, 0.28, -0.37, 0.42, -0.44, 0.022)) < 0 ? 'ink' : undefined;
});
const battlemask = face({ navy: '#28304c', red: '#d0242c', ink: '#1a181c' }, (x, v, ax, m) => {
  if (m === 'face') return v < -0.2 + 0.2 * max(0, 0.4 - ax) ? 'navy' : undefined;
  if (m === 'lip') return 'navy';
  if (x > 0 && (m === 'eye' || m === 'iris')) { const p = x - 0.34, q = v - 0.02; return min(disc(p, q, 0.05), disc(p - 0.1, q - 0.05, 0.034), disc(p + 0.09, q - 0.05, 0.034), disc(p, q + 0.11, 0.034)) < 0 ? 'ink' : 'red'; }
});
const battleeva = face({ ink: '#1e1c24', orange: '#ee8430', green: '#4cc860' }, (x, v, ax, m) => {
  if (m === 'face') return min(line(ax, v, 0.2, -0.13, 0.5, -0.22, 0.03), line(ax, v, 0.48, -0.1, 0.56, -0.34, 0.03)) < 0 ? 'ink' : undefined;
  if (m === 'ring') return hypot(x, v - 0.5) < 0.17 ? 'orange' : undefined;
  if (m === 'body') return ax < 0.4 && min(abs(v - 0.82), abs(v - 0.68)) < 0.02 && ax > 0.26 ? 'green' : undefined;
});

// Little One: dots on the robe, spots in the hair, what is drawn on the face and the band.
const littlestars = { paints: { dot: '#eceaf0' }, mark(x, y, z, m) { return m === 'robe' ? speck(['dot'], 3.2, 0.24, 5)(x, y, z) : undefined; } };
const littlespots = { paints: { spot: '#f8e4e4', lemon: '#ecd438' }, mark(x, y, z, m) {
  if (m === 'body') return noise(x * 5.2, V(y, z) * 5.2, 2, 3) > 0.66 && V(y, z) > 0.1 ? 'spot' : undefined;
  if (m === 'hat') return noise(x * 4, y * 4, 1, 6) > 0.56 ? 'lemon' : undefined;
  if (m === 'robe') return speck(['spot'], 2.4, 0.24, 8)(x, y, z);
} };
const littlewitch = face({ red: '#c42434', gold: '#f4c828', amber: '#dc7c2c' }, (x, v, ax, m) => {
  if (m === 'hat') return abs(((x * 2.6) % 1 + 1) % 1 - 0.5) * 0.4 + 0.76 + 0.3 * x * x - v > -0.03 && abs(((x * 2.6) % 1 + 1) % 1 - 0.5) * 0.4 + 0.76 + 0.3 * x * x - v < 0.035 ? 'red' : undefined;
  if (x > 0 && (m === 'eye' || m === 'lens' || m === 'glint')) { const p = x - 0.36, q = v - 0.03; return min(rect(p, q, 0.12, 0.035), rect(p, q, 0.035, 0.12)) < 0 ? 'gold' : 'red'; }
  if (m === 'cuff') return v > -0.62 && ax > 0.2 ? 'amber' : undefined;
}, -0.6);
const littlesinger = face({ ink: '#2a2028', pink: '#f02c98', dot: '#e8ecf0' }, (x, v, ax, m) => {
  if (m === 'hat') return ((x * 3.2 + v * 2) % 1 + 1) % 1 < 0.36 ? 'pink' : undefined;
  if (m === 'face' || m === 'cheek') return min(disc(x - 0.3, v + 0.26, 0.05), line(x, v, 0.3, -0.27, 0.6, -0.3, 0.026)) < 0 ? 'ink' : undefined;
  if (m === 'cuff') return min(disc(ax - 0.26, v + 0.72, 0.045), disc(ax - 0.46, v + 0.66, 0.045), disc(ax - 0.6, v + 0.72, 0.04)) < 0 ? 'dot' : undefined;
}, -0.6);
const littlehunter = face({ blue: '#1c94c8', red: '#c42420', white: '#eae8e8', orange: '#f45c1c' }, (x, v, ax, m) => {
  if (m === 'hat') return noise(x * 4, v * 7, 1, 7) > 0.56 ? 'white' : undefined;
  if (m === 'body') return v < 0.24 && ax > 0.55 ? 'orange' : undefined;
  if (m === 'face' || m === 'cheek') return min(line(ax, v, 0.3, -0.2, 0.28, -0.32, 0.034)) < 0 ? 'blue' : line(ax, v, 0.43, -0.2, 0.41, -0.36, 0.036) < 0 ? 'red' : undefined;
}, -0.6);

// Snackeys Series 1: the seeds in the top.
const fruitseeds = (list, name) => (x, y, z) => { if (z > 0.96) for (const [a, b, t, p, q] of list) if (disc((x - a) * cos(t) + (y - b) * sin(t), (y - b) * cos(t) - (x - a) * sin(t), p, q) < 0) return name; return undefined; };
const fruitmelon = { paints: { seed: '#3c1c28' }, mark: fruitseeds([[-0.28, 0.12, 0.5, 0.11, 0.065], [0.1, 0.34, 1.2, 0.11, 0.075], [0.12, -0.22, 0.7, 0.11, 0.075]], 'seed') };
const fruitkiwi = { paints: { seed: '#22261c', pale: '#a4dc4c' }, mark: (x, y, z) => fruitseeds([[-0.06, 0.38, 1.5, 0.12, 0.07], [0.26, -0.02, 1.4, 0.13, 0.075], [-0.36, -0.12, 0.9, 0.12, 0.08]], 'seed')(x, y, z) ?? (z > 0.96 && noise(x * 3, y * 3, 1, 5) > 0.6 ? 'pale' : undefined) };
const fruitspeckle = speck(['seed'], 4, 0.18, 4), fruitdragon = { paints: { seed: '#26242a' }, mark(x, y, z) { return z > 0.6 ? fruitspeckle(x, y, z) : undefined; } };
const fruitgrains = speck(['pale', 'dark', 'dark'], 5, 0.2, 9), fruitberry = { paints: { pale: '#b09c94', dark: '#3c1c30' }, mark(x, y, z) { return z > 0.7 && (z < 0.86 || z > 0.95) ? fruitgrains(x, y, z) : undefined; } };

// Microdose V2: the round lettered well of the key, seen through the resin.
const microdoseround = (name) => (x, y, z, m) => { if (m !== 'body' || z < 0.98) return; const r = hypot(x, y - 0.04), a = atan2(y - 0.04, x) * 3.8; return abs(r - 0.6) < 0.022 || (abs(r - 0.47) < 0.05 && abs(a - round(a)) < 0.3) ? name : undefined; };
const microdosering = { paints: { shade: '#cdb8ca' }, mark: microdoseround('shade') };
const microdosewell = { paints: { shade: '#aca40c' }, mark: microdoseround('shade') };

const bentoClear = (c, k) => ({ c, clear: k });

// A calico coat: an orange patch over the back right corner, a black one round the outer left toe.
const meowvthreecalico = { paints: { ginger: '#fcc078', black: '#28262a' }, mark(x, y, z, m) { if (m !== 'body') return; const k = 0.1 * noise(x * 5, y * 5, z * 5, 3); if (hypot(x + 0.86, y - 0.22, (z - 0.8) * 0.8) < 0.4 + k) return 'black'; if (x + 0.5 * y > 0.68 - k && y > -0.42 + k) return 'ginger'; } };
const meowvtwocalico = { paints: { ginger: '#fc9c50', black: '#4a444c' }, mark(x, y, z, m) { if (m !== 'body') return; const k = 0.12 * noise(x * 5, y * 5, z * 5, 3); if (x > 0.42 - k + 0.3 * (0.9 - z) && y > -0.5) return 'ginger'; if (z > 0.86 + k && y < 0.1 + k && x < 0.5) return 'black'; } };

// What is packed into the Bento keys.
const bentokappa = { paints: { green: '#7cd8c4', orange: '#fcc074' }, mark(x, y, z, m) { if (m !== 'filling') return; const e = 0.05 * noise(x * 14, y * 14, 1, 2); if (disc(x + 0.02, y - 0.03, 0.34, 0.36) < 0.06 * noise(x * 22, y * 22, 1, 2) - 0.03) return y > 0.12 + 2 * e - 0.2 * x ? 'orange' : 'green'; } };
const bentomiso = { paints: { tofu: '#fcfaf0', cloud: bentoClear('#c4bc94', 0.35) }, mark(x, y, z) { if (z < 0.9) return; for (const [a, b, t] of [[-0.3, 0.24, 0.3], [0.2, 0.36, -0.3], [0.06, -0.12, 0.1]]) { const p = x - a, q = y - b; if (max(abs(p * cos(t) + q * sin(t)), abs(q * cos(t) - p * sin(t))) < 0.115) return 'tofu'; } if (disc(x, y, 0.5, 0.46) < 0.5 * noise(x * 24, y * 24, 1, 4) - 0.32) return 'cloud'; } };
const bentoroe = { paints: { nori: '#26262a', bright: '#f09448' }, mark(x, y, z, m) { if (m !== 'filling') return; if (rect(x, y - 0.04, 0.5, 0.5, 0.16) > 0.14 * (noise(x * 7, y * 7, 1, 5) - 0.4)) return 'nori'; if (noise(x * 16, y * 16, 1, 8) > 0.72) return 'bright'; } };
const bentohanami = { paints: { petal: '#fdf3f1', shade: '#ecc8c8', heart: '#d8a868', seed: '#b8844c' }, mark(x, y, z) { if (z < 0.9) return; const p = x + 0.04, q = y - 0.08, r = hypot(p, q), a = atan2(q, p), s = PI / 6, i = round(a / s), f = abs(a - i * s) * r; if (r < 0.14) return noise(x * 18, y * 18, 1, 2) > 0.6 ? 'seed' : 'heart'; const l = 0.52 + 0.08 * sin(i * 7.3); if (r < l && f < min(0.085, 1.1 * (l - r) + 0.02)) return r < 0.2 ? 'shade' : 'petal'; } };

// Furt: the side of the head cast in a second resin.
const furtendo = { paints: { grey: { c: ['#a4a4cc', '#8c8cb8', '#7474a4'], mix: 'fade', axis: 'z' } }, mark(x, y, z, m) { return m !== 'eye' && x + 0.25 * y > 0.42 + 0.14 * noise(x * 4, y * 4, z * 4, 2) ? 'grey' : undefined; } };
const furtflame = { paints: { teal: bentoClear('#4cbcbc', 0.4) }, mark(x, y, z, m) { return (m === 'body' || z < 0.3) && abs(x + 0.05) + 0.18 * y - 0.3 * noise(x * 4, y * 4, z * 4, 6) > 0.62 ? 'teal' : undefined; } };
const furtclot = { paints: { milk: '#dcd0cc' }, mark(x, y, z, m) { return m !== 'eye' && abs(x) - 0.2 * z - 0.24 * noise(x * 5, y * 5, z * 5, 6) > 0.58 ? 'milk' : undefined; } };
const furtjuicy = { paints: { pink: '#d8507c' }, mark(x, y, z, m) { return m === 'body' && x > 0.66 + 0.2 * noise(x * 4, y * 4, z * 4, 6) ? 'pink' : undefined; } };

// Purrkeys coats.
const purrmao = { paints: { ginger: '#fc9468', black: '#303036' }, mark(x, y, z, m) { if (m === 'eye') return; const v = V(y, z), k = 0.14 * noise(x * 6, y * 6, z * 6, 3); if (x < -0.14 - k && v > -0.12 + k) return 'ginger'; if (x > 0.2 + k && v > 0.16 + k + 0.3 * max(0, 0.6 - x) || (x > 0.84 && v > -0.3 && y > -0.1)) return 'black'; } };
const purrbingley = { paints: { white: '#fce0d4', ginger: '#f8925c' }, mark(x, y, z, m) { if (m === 'eye') return; const v = V(y, z), k = 0.12 * noise(x * 6, y * 6, z * 6, 3); if (x > 0.5 && v > 0.62) return 'white'; if (N(y, z) > 0.2 && v > 0 && x > -0.1 + k && x < 0.3 - k) return 'white'; if ((m === 'chin' && x < -0.08 + k) || (m === 'muzzle' && x < -0.46 + k)) return 'ginger'; } };

// Terramon: each feather of the wings in a color of its own, from the lowest up.
const terraWing = (...c) => ({ paints: { ...c }, mark(x, y, z, m) { return m === 'wing' ? String(max(0, min(3, round((z - 0.14 - 0.12 * (y + 0.5)) / 0.18)))) : undefined; } });
const terramocha = terraWing('#8c4c30', '#a86440', '#c88460', '#eab090');
const terraearth = terraWing('#2c8c9c', '#dc7064', '#f0b050', '#f0dc80');
const terracarbon = terraWing('#f4742c', '#f88440', '#f8a468', '#ece8dc');
const terranoel = terraWing('#247040', '#2c8c48', '#58a03c', '#ecc83c');
const terraretro = terraWing('#d43c34', '#f8a434', '#f4b0a0', '#ece4dc');

const toradoLow = (ax, v) => v < 0.54 + 0.13 * ax;

// Torado: eyes in two colors, war paint, hair dyed in stripes.
const toradomictlan = { paints: { pink: '#dc489c', teal: '#48b4c0', gold: '#f4b438' }, mark(x, y, z, m) { const v = V(y, z), ax = abs(x); if (m === 'eye') return x < 0 === v > -0.16 ? 'pink' : undefined; if (m === 'face') { if (x < 0 && disc(x + 0.32, v + 0.35, 0.13, 0.045) < 0) return 'teal'; if (x > 0 && min(disc(x - 0.26, v + 0.34, 0.04), disc(x - 0.4, v + 0.36, 0.04)) < 0) return 'pink'; } if (m === 'side' && v < -0.6) return 'pink'; if (m === 'lens' && toradoLow(ax, v)) return 'gold'; } };
const toradoaloy = { paints: { red: '#cc5444', blue: '#4cb0e0' }, mark(x, y, z, m) { const v = V(y, z), ax = abs(x); if (m === 'lens' && toradoLow(ax, v)) return 'red'; if (m === 'face' && min(disc(ax - 0.46, v + 0.4, 0.045, 0.06), disc(ax - 0.36, v + 0.44, 0.04)) < 0) return 'blue'; } };
const toradorainbow = { paints: { red: '#e43434', orange: '#f47c30', yellow: '#f4c42c', green: '#54b43c', blue: '#5cb4e4', violet: '#7c3c9c' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'eye') return x < 0 ? 'violet' : 'red'; if (m === 'lock' && x < 0) return 'violet'; if (m === 'lock') return 'blue'; if (m === 'fringe') return x < -0.36 ? 'red' : x < 0 ? 'orange' : x < 0.26 ? 'yellow' : 'green'; if (m === 'gem') return x > 0 ? 'green' : v > 0 ? 'red' : undefined; if (m === 'lens') return x > 0 ? (toradoLow(x, v) ? 'green' : 'blue') : toradoLow(-x, v) ? 'yellow' : undefined; if (m === 'side' && v < -0.6) return 'yellow'; if (m === 'face' && x > 0.3 && stroke(x, v, [0.52, -0.2, 0.42, -0.34, 0.48, -0.5], 0.03) < 0) return 'violet'; } };
const toradonoel = { paints: { red: '#dc3440', dark: '#2c5440', white: '#fce8e4' }, mark(x, y, z, m) { const v = V(y, z), ax = abs(x); if (m === 'fringe' && x > 0.1) return 'dark'; if (m === 'gem' && v > 0) return 'red'; if (m === 'brow' && ax < 0.3) return 'red'; if (m === 'face' && disc(ax - 0.34, v + 0.32, 0.13, 0.05) < 0) return 'white'; if (m === 'body' && v < -0.2 && v > -0.95) return 'red'; } };
const toradoretro = { paints: { blush: '#e85444', blue: '#2454a4', navy: '#205c78', gold: '#f8a834' }, mark(x, y, z, m) { const v = V(y, z), ax = abs(x); if (m === 'face' && disc(ax - 0.44, v + 0.34, 0.08) < 0) return 'blush'; if (m === 'gem' && v > 0) return 'blue'; if (m === 'body' && v > 0.4) return ax > 0.55 ? 'blue' : 'gold'; } };

// --- Girlycaps Studios: masks, glasses, a stick of bamboo, stripes, a headpiece and lightning ---------

const princecaptain = face({ navy: '#1c4c94', white: '#f4f2f0', beard: '#3c3034' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (stroke(x, v, [-0.085, 0.24, 0.0, 0.46, 0.085, 0.24], 0.024) < 0 || line(x, v, -0.05, 0.31, 0.05, 0.31, 0.02) < 0) return 'white';
  if (disc(ax - 0.24, v - 0.2, 0.13, 0.14) < 0) return undefined;
  if (ax < 0.56 && v > 0.08 + 0.16 * max(0, 0.16 - ax) && v < 0.5) return 'navy';
  return disc(x, v + 0.32, 0.12, 0.05) < 0 ? 'beard' : undefined;
});

const princedracula = face({ orange: '#f07028' }, (x, v, ax, m) => (m === 'star' && v > 0.5 ? 'orange' : undefined), -2);

const princefestival = face({ glass: '#8cd4e8', white: '#e4f4f4', yellow: '#ecc83c' }, (x, v, ax, m, a, y, z) => {
  if (m === 'face') return disc(ax - 0.25, v - 0.2, 0.17, 0.12) < 0 ? 'glass' : ax < 0.6 && abs(v - 0.27) < 0.022 ? 'white' : undefined;
  if (m === 'body') return noise(x * 8, y * 8, z * 8, 5) > 0.76 ? 'yellow' : undefined;
}, -2);

const princenoel = face({ snow: '#eef4f8' }, (x, v, ax, m, a, y, z) => (m === 'body' || m === 'hair' ? noise(x * 10, y * 10, z * 10, 7) > 0.87 : false) ? 'snow' : undefined, -2);

const rosefestival = face({ violet: '#8c4c8c', teal: '#2c9c94' }, (x, v, ax, m) => {
  if (m === 'face') return abs(disc(ax - 0.22, v - 0.11, 0.17, 0.12)) < 0.028 || (abs(v - 0.13) < 0.024 && (ax < 0.06 || ax > 0.39)) ? 'violet' : undefined;
}, 0);

const rosebamboo = face({ green: '#5c8c2c', dark: '#3c6420', orange: '#ec7c2c', white: '#f4ece8', red: '#dc3440' }, (x, v, ax, m) => {
  if (m === 'face' && ax < 0.24 && abs(v + 0.13) < 0.085) return abs(ax - 0.12) < 0.02 ? 'dark' : 'green';
  if (m === 'hair' && v < -0.1) return 'orange';
  if (m === 'base' && x > -0.02 && x < 0.66) { const s = x * 5.5; return s - floor(s) < 0.5 ? 'white' : 'red'; }
}, -2);

const planetgauntlet = face({ gold: '#f0b430', orange: '#e87c24' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const d = poly(ax, v, [0, 0.42, 0.07, 0.58, 0.16, 0.56, 0.34, 0.68, 0.26, 0.72, 0.14, 0.7, 0.08, 0.82, 0, 0.76]);
  return d < 0 ? (ax > 0.13 ? 'orange' : 'gold') : undefined;
});

const foxzigzag = face({ brown: '#b46c3c', white: '#f4e8ec' }, (x, v, ax, m, a, y, z) => {
  if (m === 'base') { const t = (x + y) * 3.2; return z < 0.12 + 0.36 * abs(t - round(t)) ? 'brown' : undefined; }
  if (m === 'body' && ax > 0.2) return noise(x * 9, v * 9, z * 9, 3) > 0.84 ? 'white' : undefined;
}, -2);

const foxthunder = face({ ice: '#a4dcf0', blue: '#4cb4e8' }, (x, v, ax, m, a, y, z) => {
  if (m === 'base') { const t = (x - y) * 2.6, k = abs(t - round(t)); return abs(z - 0.2 - 0.3 * (k - 0.25)) < 0.035 || hypot(k - 0.5, (z - 0.25) * 2.6) < 0.2 ? 'ice' : undefined; }
  if (m === 'mask' || m === 'body') return stroke(ax, v, [0.36, 0.16, 0.48, 0.2, 0.44, 0.08, 0.58, 0.12], 0.028) < 0 ? 'blue' : undefined;
}, -2);

// --- KrakenKap: white tips and a yellow star ----------------------------------------------------------

const daedtips = face({ white: '#eef2f8' }, (x, v, ax, m, a, y, z) => (m === 'brow' && x < -0.8 && noise(x * 6, v * 9, z * 6, 4) > 0.42 ? 'white' : undefined), -2);

const daedbloody = face({ white: '#f0e8e4', red: '#d02c20' }, (x, v, ax, m, a, y, z) => {
  if (m === 'brow') return x < -0.86 && noise(x * 6, v * 9, z * 6, 4) > 0.4 ? 'white' : undefined;
  if (m === 'pupil' || m === 'eye') { const r = hypot((x + 0.42) * 0.8, v - 0.04); return r < 0.05 || (r > 0.1 && r < 0.14) ? 'red' : 'white'; }
}, -2);

const daedliberation = face({ star: '#f4cc1c' }, (x, v, ax, m) => {
  if (m !== 'pupil' && m !== 'eye') return;
  const a = atan2(x + 0.43, v - 0.02), s = 0.4 * PI, f = abs(a - s * round(a / s)) / (s / 2);
  return hypot(x + 0.43, v - 0.02) < 0.17 - 0.1 * f ? 'star' : undefined;
});

// --- KrakenKap: a letter, patina, a flag and stripes on the owl ---------------------------------------

const corruptedgateway = face({ blue: '#2c98dc', red: '#e0402c' }, (x, v, ax, m) => {
  if (m === 'body') return abs(hypot(x + 0.03, v + 0.56) - 0.16) < 0.045 && x < 0.08 - 0.3 * abs(v + 0.56) ? 'blue' : undefined;
  if (m === 'eye') return ax > 0.54 ? 'red' : undefined;
}, 0);

const corruptedpatina = face({ blue: '#2c6cac' }, (x, v, ax, m, a, y, z) => {
  if (m === 'beak') return;
  const k = noise(x * 7, v * 9, z * 7, 6);
  return (m === 'foot' ? k > 0.62 : m !== 'eye' && k > 0.56 && hypot(ax - 0.66, (v - 0.08) * 1.1) < 0.26) ? 'blue' : undefined;
}, -2);

const corruptedflag = face({ red: '#dc3438' }, (x, v, ax, m) => ((m === 'eye' || m === 'pupil') && x > 0 ? 'red' : undefined), 0);

const corruptedmono = face({ white: '#f0eeee' }, (x, v, ax, m) => {
  if (m === 'brow') return ax > 0.72 && abs(ax - 0.92 + 0.3 * (v - 0.7)) % 0.16 < 0.06 ? 'white' : undefined;
  if (m === 'plaster') { const p = (x - 0.6) * 0.84 + (v + 0.18) * 0.54, q = (v + 0.18) * 0.84 - (x - 0.6) * 0.54; return rect(p, q, 0.2, 0.06, 0.06) > 0 ? 'white' : undefined; }
}, 0);

// --- KrakenKap: paint on the boy's face and in his hair -----------------------------------------------

const sharkboycom = face({ dark: '#1c4c30', green: '#58c43c' }, (x, v, ax, m, a, y, z) => {
  if (m === 'hair') return noise(x * 5, v * 5, z * 4, 8) > 0.54 ? 'dark' : undefined;
  if (m === 'body') return v < 0.0 && v > -0.2 && ax > 0.46 && ax < 0.72 && abs(ax - 0.59) > 0.03 + 0.1 * abs(v + 0.1) ? 'green' : undefined;
}, -2);

const sharkboyhallow = face({ yellow: '#f4d020', orange: '#ec7c2c', violet: '#7454b4' }, (x, v, ax, m, a, y, z) => {
  if (m === 'hair') return noise(x * 4, v * 6, z * 4, 5) > 0.52 ? 'yellow' : undefined;
  if (m !== 'body') return;
  if (stroke(ax, v, [0.3, -0.02, 0.44, -0.05, 0.56, 0.04], 0.04) < 0) return 'orange';
  return stroke(x, v, [-0.5, 0.52, -0.46, 0.3], 0.04) < 0 || stroke(x, v, [0.26, 0.56, 0.34, 0.42], 0.05) < 0 || line(x, v, -0.2, -0.76, 0.24, -0.7, 0.05) < 0 || (ax > 0.86 && v > 0 && v < 0.2) ? 'violet' : undefined;
}, -2);

const sharkboyfright = face({ white: '#eceaec', black: '#1e1d21' }, (x, v, ax, m, a, y, z) => {
  if (m === 'hair') return v < 0.6 + 0.26 * noise(x * 6, 1, 1, 3) || hypot(x + 0.4, v - 0.92) < 0.2 ? 'white' : undefined;
  if (m === 'body') return stroke(ax, v, [0.24, -0.03, 0.4, -0.06, 0.58, 0.02], 0.03) < 0 ? 'black' : undefined;
}, -2);

const sharkboygothic = face({ violet: '#7450c4', black: '#241f26' }, (x, v, ax, m, a, y, z) => {
  if (m === 'hair') return noise(x * 6, v * 5, z * 5, 9) > 0.58 ? 'violet' : undefined;
  if (m === 'pad') return noise(x * 5, v * 6, z * 5, 2) > 0.5 ? 'violet' : undefined;
  if (m === 'body') { const p = ax * 13; return ax > 0.2 && ax < 0.56 && v < 0.07 && v > -0.06 + 0.06 * abs(p % 2 - 1) && (v > 0.02 || p % 1 < 0.5) ? 'black' : undefined; }
}, -2);

const sharkboymoon = face({ gold: '#dc9c28', red: '#e4442c' }, (x, v, ax, m, a, y, z) => {
  if (m === 'hair') return v < 0.58 + 0.24 * noise(x * 6, 1, 1, 3) || noise(x * 5, v * 5, z * 4, 6) > 0.62 ? 'gold' : undefined;
  if (m === 'body') { const r = hypot(ax - 0.62, v + 0.12), t = r / 0.075 - atan2(v + 0.12, ax - 0.62) / (2 * PI); return r < 0.17 && t - floor(t) < 0.6 ? 'red' : undefined; }
}, -2);

const gummieshallow = face({ violet: '#8460cc', yellow: '#f4cc2c' }, (x, v, ax, m) => {
  if (m === 'cheek') return disc(ax - 0.5, v + 0.52, 0.13) < 0 ? 'violet' : undefined;
  if (m === 'skin') return hypot(x + 0.02, v + 0.12) < 0.13 ? 'yellow' : undefined;
}, 0.3);

const gummiesgothic = face({ blush: '#f4bcac', black: '#241f26' }, (x, v, ax, m) => {
  if (m === 'cheek') return disc(ax - 0.5, v + 0.5, 0.17) < 0 ? 'blush' : undefined;
  if (m === 'skin') return v < -0.08 && v > -0.18 && x < -0.22 && x > -0.52 && abs(x * 10 - round(x * 10)) < 0.26 ? 'black' : undefined;
}, 0.2);

const gummiesmoon = face({ red: '#e4382c', white: '#f4f0ec' }, (x, v, ax, m) => {
  if (m === 'cheek') return disc(ax - 0.5, v + 0.52, 0.125) < 0 ? 'red' : undefined;
  if (m === 'hair') return v < 0.2 ? 'white' : undefined;
}, 0.2);

// --- KrakenKap: signs on the crown of the block, painted eyes -----------------------------------------

const takeoverSign = (paints, draw, tip) => ({ paints, mark(x, y, z, m) {
  if (m === 'body' && z > 1.0 && y > -0.1) return draw(x, y - 0.42);
  if (m === 'horn' && tip) return z > 1.5 ? tip : undefined;
} });

const takeoverjester = takeoverSign({ white: '#f0eeec' }, (x, w) => (abs(abs(x) * 0.7 + abs(w) - 0.24) < 0.05 || hypot(x, w) < 0.07 ? 'white' : undefined), 'white');

const takeoverpharaoh = takeoverSign({ gold: '#dca828' }, (x, w) => (abs(hypot(x * 0.8, w) - 0.25) < 0.045 || abs(disc(x, w, 0.17, 0.1)) < 0.03 ? 'gold' : undefined));

const takeoverserpent = takeoverSign({ dark: '#24343c' }, (x, w) => (noise(x * 4, w * 6, 1, 7) > 0.64 ? 'dark' : undefined));

const takeovernautilus = takeoverSign({ red: '#dc3430' }, (x, w) => (hypot(x * 0.8, w) < 0.2 + 0.05 * sin(atan2(w, x) * 7) && hypot(x, w) > 0.07 ? 'red' : undefined));

const takeoverstriker = takeoverSign({ black: '#241f22', white: '#f4f0ec', red: '#e83c2c' }, (x, w) => { const r = hypot(x * 0.8, w); return r < 0.09 ? 'red' : r < 0.16 ? 'white' : r < 0.25 ? 'black' : undefined; });

// --- KrakenKap: Tentacle Threadward: what is painted in the eyes, and a gold swirl on the crown ---------
const threadeyes = (paints, eye, more) => face(paints, (x, v, ax, m) => { if (m === 'eye') return x < 0 ? eye(x + 0.64, v - 0.27) : eye(x - 0.55, v - 0.19); return more?.(x, v, ax, m); });
const tentacleswirl = threadeyes({ gold: '#c8942a' }, () => {}, (x, v, ax, m) => (m === 'body' && abs(hypot(x + 0.8, v - 0.74) - 0.11) < 0.035 ? 'gold' : undefined));
const tentaclestriker = { paints: { glint: '#f4a07c', red: '#ea3a24', black: '#26262b' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'eye') return hypot(x < 0 ? x + 0.64 : x - 0.55, v - (x < 0 ? 0.27 : 0.19)) < 0.05 ? 'glint' : undefined; if (m === 'staple') return x > 0.74 ? 'black' : x > 0.47 ? 'red' : undefined; if (m === 'body' && v > 0.86 && x < -0.2) return v > 0.97 ? 'black' : 'red'; } };
const tentacleuchiha = threadeyes({ black: '#1f1c1e' }, (a, b) => { const r = hypot(a, b); if (r < 0.04 || (r > 0.055 && r < 0.12 && abs(sin(atan2(b, a) * 1.5 + 6 * r)) < 0.45)) return 'black'; });
const tentaclenautilus = threadeyes({ red: '#d8342c' }, (a, b) => { const r = hypot(a, b), t = abs(cos(atan2(b, a) * 2)); if (r > 0.09 && t > 0.75) return 'red'; });
const tentacleteal = threadeyes({ red: '#c4283c' }, (a, b) => { const r = hypot(a, b); if (sin(atan2(b, a) + 14 * r) > 0.15) return 'red'; });

// --- KrakenKap: Keyraline: cracked ground on the top, and what has run over the edge of it --------------
/** Thin cracks between plates about one in k across. */
const keycrack = (x, y, k, seed) => {
  const u = x * k + 0.5 * noise(x * 5, y * 5, 1, seed), w = y * k + 0.5 * noise(x * 5, y * 5, 2, seed), a = floor(u), b = floor(w); let p = 9, q = 9;
  for (let i = a - 1; i < a + 2; i++) for (let j = b - 1; j < b + 2; j++) { const d = hypot(i + noise(i * 3.7, j * 5.3, 0.5, seed) - u, j + noise(i * 5.1, j * 2.9, 3.5, seed) - w); if (d < p) { q = p; p = d; } else if (d < q) q = d; }
  return (q - p) / k;
};
const keyralinematcha = { paints: { crack: '#44741c', gold: '#c4bc24', gold2: '#a4b424' }, mark(x, y, z, m) {
  if (m !== 'top') return; const e = max(abs(x), abs(y - 0.04));
  if (e > 0.6 || noise(x * 2.2 + 3, y * 2.2, 1, 5) + 0.5 * (y - x) * 0.3 > 0.56) return keycrack(x, y, 3.4, 2) < 0.02 ? 'gold2' : 'gold';
  if (keycrack(x, y, 3.4, 2) < 0.026) return 'crack';
} };
const KEYTARODOTS = [[-0.5, 0.78, 0.1], [-0.16, 0.86, 0.1], [0.2, 0.86, 0.12], [-0.3, 0.5, 0.11], [0.06, 0.62, 0.1], [0.46, 0.6, 0.11]];
const KEYTAROSIDE = [[-0.42, 0.66, 0.1], [-0.1, 0.74, 0.1], [0.16, 0.6, 0.09], [0.44, 0.8, 0.1], [-0.36, 0.92, 0.09]];
const keyralinetaro = { paints: { crack: '#6c409c', yellow: '#f8cc10', black: '#2a2226' }, mark(x, y, z, m) {
  if (m === 'key' || m === 'hole') return;
  if (z > 1.05) { if (rect(x, y - 0.04, 0.55, 0.55, 0.22) + 0.03 * sin(atan2(y, x) * 5) > 0) return 'yellow'; return keycrack(x, y, 4, 3) < 0.024 ? 'crack' : undefined; }
  const front = abs(y) > abs(x), a = front ? x * (y > 0 ? -1 : 1) : y * (x > 0 ? 1 : -1), low = front ? 0.4 + 0.13 * sin(a * 7 + 0.6) + 0.07 * sin(a * 13) : 0.56 + 0.15 * sin(a * 6 + 2) + 0.06 * sin(a * 14);
  if (z < low) return;
  for (const [p, h, r] of front ? KEYTARODOTS : KEYTAROSIDE) if (disc(a - p, z - h, r, r * 0.8) < 0) return 'black';
  return 'yellow';
} };
const keyralineblood = { paints: { crack: '#b4b4a4', red: '#c8202c', green: '#1f5a30' }, mark(x, y, z, m) {
  if (m === 'key' || m === 'hole') return;
  if (z > 1.05) {
    const p = 0.63 * (x + 0.4) + 0.777 * (y + 0.5), q = 0.777 * (x + 0.4) - 0.63 * (y + 0.5) + 0.05 * noise(x * 9, y * 9, 1, 3);
    if ((q > 0 && q < 0.26 - 0.12 * p && p > -0.2 && p < 0.72 && noise(x * 5, y * 5, 2, 6) > 0.3) || stroke(x, y, [0.0, -0.05, 0.26, -0.12, 0.3, -0.28], 0.045) < 0 || stroke(x, y, [-0.1, -0.4, 0.02, -0.66], 0.06) < 0) return 'red';
    return keycrack(x, y, 3.2, 4) < 0.02 ? 'crack' : undefined;
  }
  if (y < -0.5 && abs(y) > abs(x)) {
    if ((abs(x + 0.24) < 0.17 && z > 0.42 && z < 0.98 && noise(x * 13, z * 3, 1, 2) > 0.45) || (abs(x - 0.3) < 0.12 && z > 0.56 && noise(x * 15, z * 3, 1, 8) > 0.5) || abs(x - 0.02) < 0.05 - 0.06 * (0.9 - z)) return 'red';
  }
  if (x < -0.4 && y > -0.1 && z > 0.72 + 0.3 * abs(sin(y * 5))) return 'green';
  if (x > 0.4 && y > 0.1 && z > 0.5 + 0.4 * abs(sin(y * 4 + 1))) return 'green';
} };
const KEYMOUSTACHE = [0, 0.42, 0.16, 0.54, 0.38, 0.48, 0.66, 0.38, 0.46, 0.24, 0.2, 0.22, 0, 0.3];
const keyralinemoustache = { paints: { crack: '#9c9ca8', white: '#fbfaf6', dark: '#6f7280' }, mark(x, y, z, m) {
  if (m === 'key' || m === 'hole') return;
  if (z > 1.05) return keycrack(x, y, 1.9, 7) < 0.022 ? 'crack' : undefined;
  if (y < -0.5 && abs(y) > abs(x)) { const h = poly(abs(x), z, KEYMOUSTACHE); if (h < 0) return 'white'; if (h < 0.035) return 'dark'; const e = disc(abs(x) - 0.17, z - 0.68, 0.08, 0.105); if (e < 0) return 'white'; if (e < 0.04) return 'dark'; }
  return keycrack(x + y, z, 1.7, 9) < 0.018 ? 'crack' : undefined;
} };

// --- Archetype: Kolkrabba (Cipher): leaf of gold or copper caught in the clear resin, and folds in the head ---
/** True where a ragged scrap of leaf lies: spots is a list of [x, y, z, radius]. */
const kolkleaf = (spots, seed) => (x, y, z) => { for (const [a, b, c, r] of spots) { const d = hypot(x - a, y - b, z - c); if (d < r * 1.5 && d - r + 0.75 * r * (noise(x * 13, y * 13, z * 13, seed) - 0.5) + 0.5 * r * (noise(x * 27, y * 27, z * 27, seed) - 0.5) < 0) return true; } return false; };
const cipherleaf = (spots, leaf, folds) => {
  const at = kolkleaf(spots, 4);
  return { paints: { leaf, leaf2: leaf.lit, fold: folds ?? '#000000' }, mark(x, y, z, m) {
    if (at(x, y, z)) return noise(x * 19, y * 19, z * 19, 7) > 0.55 ? 'leaf2' : 'leaf';
    if (folds && m === 'hood' && abs(sin(z * 17 + 4 * noise(x * 3 + 9, y * 3, z * 2, 2) + 5 * abs(x))) < 0.2) return 'fold';
  } };
};
const cipherglow = cipherleaf([[0.02, -0.02, 1.64, 0.14], [0.4, 0.1, 1.5, 0.13], [-0.36, -0.16, 1.5, 0.11], [0.64, -0.5, 1.0, 0.12], [-0.7, -0.86, 0.36, 0.14], [0.9, -0.92, 0.12, 0.16]], { c: '#d9a63c', metal: true, lit: { c: '#f6dc8c', metal: true } });
const cipherwhip = cipherleaf([[0.16, -0.12, 1.62, 0.2], [-0.32, 0.1, 1.56, 0.11], [-0.86, -0.5, 0.86, 0.12], [-0.72, -0.94, 0.24, 0.14], [0.5, -0.98, 0.36, 0.13], [0.94, 0.1, 0.8, 0.12]], { c: '#d9903c', metal: true, lit: { c: '#f6cc84', metal: true } });
const cipherclaw = cipherleaf([[-0.4, -0.2, 1.5, 0.14], [0.1, -0.34, 1.52, 0.1], [0.66, -0.3, 1.06, 0.13], [0.84, -0.84, 0.4, 0.2], [0.4, -1.0, 0.26, 0.1]], { c: '#c8803a', metal: true, lit: { c: '#f2b46c', metal: true } }, { c: '#a48c10', clear: 0.2 });

// --- Archetype: Kolkrabba (Geode): flakes of every color over black ------------------------------------
const geodeaurell = { paints: { a: { c: '#9a58c8', metal: true }, b: { c: '#4f8ec4', metal: true }, c: { c: '#c07cb0', metal: true }, d: { c: '#4fae9c', metal: true } }, mark(x, y, z, m) {
  if (m !== 'body' || noise(x * 2.4, y * 2.4, z * 2.4, 3) < 0.42) return;
  const h = noise(x * 21, y * 21, z * 21, 5); if (h > 0.47) return 'abcd'[floor(noise(x * 9, y * 9, z * 9, 6) * 63) % 4];
} };

// --- Archetype: HexaKolk: the net of cells, with leaf under it ----------------------------------------
const hexakolkRand = (i, j, k, s) => { const h = sin(i * 127.1 + j * 311.7 + k * 74.7 + s * 53.3) * 43758.5453; return h - floor(h); };
/** How far the nearest seam between two cells is, in cells. */
const hexakolkSeam = (x, y, z) => {
  let p = 9, q = 9, P = null, Q = null;
  // Cells packed the way soap bubbles are: two grids, one in the gaps of the other, each a little out of line.
  for (let g = 0; g < 2; g++) for (let m = 0; m < 27; m++) {
    const i = floor(x - g / 2 + 0.5) + (m % 3) - 1, j = floor(y - g / 2 + 0.5) + (floor(m / 3) % 3) - 1, k = floor(z - g / 2 + 0.5) + floor(m / 9) - 1;
    const v = [i + g / 2 + 0.56 * (hexakolkRand(i, j, k, 1 + g) - 0.5) - x, j + g / 2 + 0.56 * (hexakolkRand(i, j, k, 3 + g) - 0.5) - y, k + g / 2 + 0.56 * (hexakolkRand(i, j, k, 5 + g) - 0.5) - z], d = v[0] ** 2 + v[1] ** 2 + v[2] ** 2;
    if (d < p) { q = p; Q = P; p = d; P = v; } else if (d < q) { q = d; Q = v; }
  }
  return (q - p) / (2 * hypot(Q[0] - P[0], Q[1] - P[1], Q[2] - P[2]));
};
const hexakolkNet = (seam, leaf, spots, wide = 0.075) => { const at = kolkleaf(spots, 6); return { paints: { seam, leaf, leaf2: leaf.lit }, mark(x, y, z, m) { if (m === 'eye' || m === 'lid') return; if (at(x, y, z)) return noise(x * 19, y * 19, z * 19, 7) > 0.55 ? 'leaf2' : 'leaf'; if (hexakolkSeam(2.9 * x + 2.1 * z, 3.6 * y + 0.3, 2.9 * z - 2.1 * x) < wide) return 'seam'; } }; };
const HEXAGOLD = { c: '#c89a34', metal: true, lit: { c: '#f2d478', metal: true } };
const hexalattice = hexakolkNet({ c: '#58dc84', clear: 0.3 }, HEXAGOLD, [[0.1, 0.1, 1.64, 0.13], [0.46, 0.2, 1.5, 0.11], [0.06, -0.86, 0.8, 0.11], [-0.94, -0.3, 0.8, 0.13], [-0.8, -0.86, 0.2, 0.1]]);
const hexacluster = hexakolkNet('#3a0c14', HEXAGOLD, [[0.2, -0.1, 1.62, 0.17], [0.84, -0.7, 0.6, 0.1]], 0.08);
const hexavertex = hexakolkNet({ c: '#86c8f0', clear: 0.3 }, { c: '#dcbc68', lit: '#f6e6b0' }, [[0.0, -0.84, 0.9, 0.2], [-0.6, -0.76, 0.9, 0.22], [0.36, -0.86, 0.72, 0.16], [0.3, 0.0, 1.58, 0.12], [-0.3, 0.2, 1.6, 0.13]]);
const hexaquantum = hexakolkNet('#737a8a', { c: '#cf9c4c', lit: '#f0cc88' }, [[0.08, -0.8, 0.98, 0.2], [-0.64, -0.84, 0.7, 0.2], [0.2, 0.0, 1.62, 0.14], [-0.3, 0.3, 1.58, 0.14], [0.6, 0.3, 1.34, 0.1]]);
const hexafusion = hexakolkNet('#5c52bc', { c: '#d0748c', metal: true, lit: { c: '#f4b8a0', metal: true } }, [[0.0, 0.1, 1.64, 0.18], [0.5, 0.0, 1.5, 0.12], [0.24, -0.62, 1.3, 0.1], [-0.6, -0.7, 0.86, 0.1], [0.4, -0.94, 0.5, 0.11], [-0.76, -0.9, 0.2, 0.12]]);

// --- Archetype: Xiro (Flower): blue washed over the brow, the wrists and the foot -----------------------
const xiroblue = { paints: { blue: '#2196cc', pale: '#7cc0e0' }, mark(x, y, z, m) {
  const h = noise(x * 4, y * 4, z * 4, 3);
  if (m === 'face') { const e = z - 1.02 - 0.5 * abs(x) * 0.4 + 0.3 * (h - 0.5); return e > 0.12 ? 'blue' : e > 0.02 ? 'pale' : undefined; }
  if (m === 'body') { const e = 0.3 - z + 0.4 * (h - 0.5); return e > 0.08 ? 'blue' : e > -0.02 ? 'pale' : undefined; }
} };

/** The black duck, rubbed back to ember red at the tips of its crown and tail. */
const duckieember = { paints: { ember: '#b8401c' }, mark: (x, y, z, m) => (m === 'body' && (z > 1.8 || (y > 0.8 && z > 0.78)) ? 'ember' : undefined) };

/** Tufts of the bear's fur in a second color. */
const bearmanTufts = (c, k, cut) => ({ paints: { tuft: c }, mark: (x, y, z, m) => { if (m !== 'body') return; const a = atan2(y + 0.1, x); return noise(a * 5.5, hypot(x, y) * 1.6 + z * k, 3, 21) > cut ? 'tuft' : undefined; } });
const bearmanmoss = bearmanTufts('#2cc884', 1.4, 0.6), bearmanlilac = bearmanTufts('#6c9cb4', 1.4, 0.58), bearmanamber = bearmanTufts('#e8a02c', 1.4, 0.56);

/** Hearts on the mermaid's cheeks. */
const nixielaheart2 = (x, v) => { const p = abs(x), q = v + 0.22; return hypot(p - 0.06, q - 0.035) < 0.08 || (q < 0.03 && p < 0.13 + 0.9 * q); };
const nixielahearts = face({ heart: '#e83454' }, (x, v, ax, m) => ((m === 'face' || m === 'blush') && nixielaheart2(ax - 0.48, v) ? 'heart' : undefined));
const nixielaheart = face({ heart: '#f87088' }, (x, v, ax, m) => ((m === 'face' || m === 'blush') && x > 0 && nixielaheart2(ax - 0.48, v) ? 'heart' : undefined));

// Coral Bay: a reef seen through clear resin. Pictures are laid out in p (across, 0–412) and q (down, 0–300), as they face the camera.
const reefTube = (p, q, a, b, r, lip, hole) => { const d = hypot(p - a, q - b); return d < r * 0.52 ? hole : d < r ? lip : undefined; };
const reefTubes = (p, q, list, lip, hole) => { for (const [a, b, r] of list) { const t = reefTube(p, q, a, b, r, lip, hole); if (t) return t; } };
const reefPits = (p, q, k) => { const j = round(q / k), o = j & 1 ? 0.5 : 0, i = round(p / k - o); return hypot(p / k - o - i, (q / k - j) * 1.1); };
const reefFinger = (p, q, list, edge) => { for (const [a, b, c, d, r, name] of list) { const k = line(p, q, a, b, c, d, r); if (k < 0) return edge && k > -3 ? edge : name; } };

/** Turn a point on the cap into picture coordinates; the far side of the cap gets only a blur of coral. */
const reef = (paints, draw) => ({ paints: Object.fromEntries(Object.entries({ base: '#2c2c33', ...paints }).map(([k, c]) => [k, { c, matte: true }])), mark(x, y, z, m) {
  if (m !== 'glass') return;
  const p = 213 + 156 * (0.955 * x + 0.296 * y), q = 124 - 146 * (0.824 * y - 0.255 * x + 0.506 * (z - 0.54)), front = y < 0.74 && x > -0.9;
  if (front) { const c = draw(p, q); if (c) return c; }
  if (z < 0.95 && q > 196 && y < 0) return 'base';
  const h = noise(atan2(y, x) * 3.6 + 9, z * 4, 1, 5);
  return (front ? q < 60 : z > 0.55 + 0.25 * h) && h > 0.5 ? (h > 0.6 ? 'back2' : 'back') : undefined;
} });

const REEF_RED = [[55, 130, 19], [86, 128, 16], [122, 185, 27], [338, 150, 18], [318, 128, 15]];
const REEF_GREY = [[78, 178, 23], [340, 188, 18], [248, 217, 19], [266, 200, 13], [252, 98, 18]];
const REEF_TOPS = [[150, 30, 222, 14, 9, 'red'], [172, 44, 190, 8, 8, 'red'], [205, 28, 226, 40, 8, 'red'], [226, 40, 232, 46, 6, 'white'], [148, 32, 140, 38, 7, 'white']];
const REEF_SPIKES = [[284, 184, 268, 126, 10, 'grey'], [300, 186, 296, 132, 10, 'red'], [276, 188, 252, 158, 9, 'grey']];

/** A clownfish: three white bands edged in black. */
const reefClown = (p, q) => {
  const u = (p - 150) * 0.985 - (q - 95) * 0.17, w = (q - 95) * 0.985 + (p - 150) * 0.17;
  const body = disc(u, w, 74, 36), tail = disc(u + 68, w - 2, 17, 21), fin = min(disc(u + 8, w - 34, 20, 15), disc(u + 16, w + 32, 34, 12));
  if (body < 0) {
    if (hypot(u - 56, w + 6) < 6.5) return 'line';
    for (const [a, r] of [[-52, 8], [-8, 9], [38, 8]]) { const s = abs(u - a + 0.006 * w * w); if (s < r) return 'white'; if (s < r + 5) return 'line'; }
    return body > -4 ? 'line' : w > 14 ? 'fishdark' : 'fish';
  }
  if (tail < 0) return tail > -4.5 ? 'line' : 'fish';
  if (fin < 0) return fin > -4 ? 'line' : 'fishdark';
};
const reefClownScene = (p, q) => {
  const f = reefClown(p, q); if (f) return f;
  const s = reefFinger(p, q, REEF_SPIKES) ?? reefTubes(p, q, REEF_RED, 'red', 'hole') ?? reefTubes(p, q, REEF_GREY, 'grey', 'dim'); if (s) return s;
  if (disc(p - 200, q - 184, 54, 31) < 0 || disc(p - 292, q - 72, 56, 58) < 0) return reefPits(p, q, 19) < 0.36 ? 'comb' : 'pale';
  const t = reefFinger(p, q, REEF_TOPS); if (t) return t;
  if (disc(p - 96, q - 42, 46, 34) < 0) return noise(p * 0.05, q * 0.03, 1, 4) > 0.5 ? 'back' : 'dim';
  if (disc(p - 208, q - 132, 60, 22) < 0) return 'dim';
};

const REEF_CUPS = [[272, 52, 17], [302, 62, 18], [327, 82, 17], [287, 88, 19], [306, 110, 18], [333, 110, 16], [284, 134, 16], [318, 136, 18]];
const REEF_STAR = [[222, 177, 142, 187, 25, 9], [222, 177, 300, 163, 25, 9], [222, 184, 192, 234, 24, 11], [222, 184, 262, 230, 24, 11], [222, 172, 234, 146, 22, 9]];

/** A yellow butterflyfish with slanting black lines, nosing up to the right. */
const reefYellow = (p, q) => {
  const u = (p - 196) * 0.93 - (q - 78) * 0.36, w = (q - 78) * 0.93 + (p - 196) * 0.36;
  if (hypot(u - 38, w + 6) < 6) return 'line';
  const body = min(disc(u, w, 54, 34), line(u, w, 44, -1, 68, 0, 7)), fins = min(poly(u, w, [-44, 0, -74, -22, -62, 8, -70, 34]), poly(u, w, [-34, 16, -34, 66, -4, 60, 14, 26]), poly(u, w, [-36, -14, -26, -46, 18, -42, 30, -24]));
  if (body < 0) { for (const a of [-18, -2, 14]) if (line(u, w, a - 8, -20, a + 6, 14, 3.8) < 0) return 'line'; return w > 18 ? 'fishdark' : 'fish'; }
  if (fins < 0) return fins > -4 ? 'fishdark' : 'fish';
};
const reefStarScene = (p, q) => {
  const f = reefYellow(p, q); if (f) return f;
  let d = 99, e = 99; for (const [a, b, c, g, r, s] of REEF_STAR) { const k = hypot(c - a, g - b), t = min(1, max(0, ((p - a) * (c - a) + (q - b) * (g - b)) / (k * k))), h = hypot(p - a - t * (c - a), q - b - t * (g - b)); d = min(d, h - r - (s - r) * t); e = min(e, h); }
  if (d < 0) return d > -5 ? 'stardark' : e < 5 || noise(p * 0.12, q * 0.12, 1, 3) > 0.62 ? 'starlight' : 'star';
  const l = disc(p - 102, q - 138, 38, 54); if (l < 0) { const s = (p * 0.9 + q * 0.42 + 0.004 * (q - 138) ** 2) / 15; return s - floor(s) < 0.3 || l > -4 ? 'leafdark' : 'leaf'; }
  const s = reefTubes(p, q, REEF_CUPS, 'tube', 'hole'); if (s) return s;
  if (disc(p - 306, q - 96, 54, 62) < 0) return 'tubedark';
  if (disc(p - 187, q - 20, 34, 22) < 0) return 'back2';
  if (disc(p - 246, q - 20, 30, 17) < 0) return 'tube';
  if (disc(p - 120, q - 42, 38, 30) < 0) return noise(p * 0.06, q * 0.05, 1, 4) > 0.5 ? 'back' : 'leafdark';
};

const REEF_FAN = [[168, 206, 138, 158, 9, 'finger'], [172, 212, 126, 188, 9, 'finger'], [178, 206, 170, 156, 9, 'fingerlight'], [188, 214, 216, 170, 10, 'fingerlight'], [226, 214, 244, 170, 9, 'finger'], [236, 214, 272, 162, 10, 'finger']];
const REEF_TOPCUPS = [[173, 38, 27], [228, 24, 29], [146, 78, 20], [250, 62, 20]];
const REEF_KNOBS = [[316, 112, 19], [338, 138, 18], [312, 166, 18], [346, 164, 17], [300, 84, 17]];

/** A bannerfish: curved bands, yellow towards the tail, a long white streamer from its back. */
const reefBanner = (p, q) => {
  if (min(line(p, q, 158, 92, 196, 78, 5), line(p, q, 196, 78, 240, 74, 7)) < 0) return 'white';
  const d = disc(p - 236, q - 126, 63, 62); if (d > 0) return line(p, q, 284, 82, 298, 74, 7) < 0 ? 'white' : undefined;
  if (hypot(p - 276, q - 90) < 5.5) return 'line';
  const r = hypot(p - 150, (q - 160) * 0.95);
  return r < 76 ? (abs(r - 48) < 7 ? 'line' : 'yellow') : r < 95 ? 'line' : r < 124 ? 'white' : r < 143 ? 'line' : 'white';
};
const reefBannerScene = (p, q) => {
  const s = reefFinger(p, q, REEF_FAN, 'fingerdark'); if (s) return s;
  const f = reefBanner(p, q); if (f) return f;
  if (min(disc(p - 120, q - 139, 40, 39), disc(p - 150, q - 84, 34, 22)) < 0) return reefPits(p, q, 17) < 0.3 ? 'pit' : 'brain';
  const t = reefTubes(p, q, REEF_TOPCUPS, 'cup', 'hole') ?? reefTubes(p, q, REEF_KNOBS, 'finger', 'fingerlight'); if (t) return t;
  if (disc(p - 276, q - 40, 40, 26) < 0) return 'back2';
  if (disc(p - 326, q - 128, 40, 58) < 0) return 'back';
};

const REEF_SMALL = [[208, 178, 27], [170, 222, 20], [260, 198, 20], [220, 238, 22], [184, 262, 16], [232, 146, 16]];
const REEF_ORANGE = [[232, 32, 20], [267, 46, 19], [226, 60, 18]];
const REEF_BLADES = [[150, 66, 96, 34, 11, 'back'], [160, 60, 128, 16, 11, 'back2'], [176, 56, 166, 6, 11, 'back'], [130, 76, 80, 72, 11, 'back2'], [186, 50, 200, 4, 10, 'back2'], [116, 100, 74, 104, 12, 'back']];

/** A blue tang facing left, black scrollwork on its flank and a yellow tail. */
const reefTang = (p, q) => {
  const u = (p - 190) * 0.96 - (q - 104) * 0.28, w = (q - 104) * 0.96 + (p - 190) * 0.28;
  if (poly(u, w, [56, 0, 88, -20, 80, 0, 90, 18]) < 0) return abs(w) > 11 ? 'line' : 'yellow';
  const b = min(disc(u, w, 62, 40), line(u, w, 40, 0, 62, 0, 7)); if (b > 0) return;
  if (hypot(u + 44, w + 4) < 5.5) return 'line';
  if (disc(u + 14, w - 8, 9, 7) < 0) return 'yellow';
  if (line(u, w, -34, -14, -6, -22, 4) < 0 || (disc(u - 20, w + 8, 36, 17) < 0 && disc(u - 22, w + 8, 27, 9) > 0) || line(u, w, 48, -2, 64, 0, 5) < 0) return 'line';
  return b > -5 || w > 18 ? 'fishdark' : 'fish';
};
const reefTangScene = (p, q) => {
  const f = reefTang(p, q); if (f) return f;
  if (disc(p - 128, q - 188, 42, 48) < 0) return reefPits(p, q, 17) < 0.3 ? 'pit' : 'brain';
  const s = reefTubes(p, q, REEF_SMALL, 'tube', 'hole'); if (s) return s;
  const c = disc(p - 312, q - 150, 47, 72); if (c < 0) return c > -15 ? (reefPits(p, q, 13) < 0.36 ? 'tubedark' : 'rim') : 'hole2';
  const o = reefTubes(p, q, REEF_ORANGE, 'cup', 'cupdark'); if (o) return o;
  return reefFinger(p, q, REEF_BLADES);
};

const CLEAR_WHITE = '#f3f1ec', REEF_INK = '#1b1a1e';
const coralbaycrimson = reef({ fish: '#e2472a', fishdark: '#b8321e', white: CLEAR_WHITE, line: REEF_INK, red: '#e25040', hole: '#7a2020', grey: '#c0c3c6', dim: '#7b8086', pale: '#dcebf2', comb: '#94b6ca', back: '#b9c3c9', back2: '#a83c2c' }, reefClownScene);
const REEF_MAUVE = { fish: '#f6dc1e', fishdark: '#d2a412', line: REEF_INK, star: '#f2b27c', starlight: '#fad8b4', stardark: '#c47a48', leaf: '#bdeed8', leafdark: '#56ae90', tube: '#bd9cdc', tubedark: '#7b52a4', hole: '#47235e', back: '#a4d6bc', back2: '#6c3a80' }, REEF_SHAMROCK = { fish: '#f8de1c', fishdark: '#d6a610', line: REEF_INK, star: '#e2405a', starlight: '#f6bcc0', stardark: '#a01c3c', leaf: '#f2f1c4', leafdark: '#a4ae48', tube: '#4cc872', tubedark: '#218a4e', hole: '#0e4e34', back: '#e0785c', back2: '#35b03e' };
const coralbaymauve = reef(REEF_MAUVE, reefStarScene), coralbaymauvesa = reef({ ...REEF_MAUVE, star: '#f6dcc8', starlight: '#fdeee2', stardark: '#d2a88e', tube: '#c8a4d0', tubedark: '#8c629a', leaf: '#cdeeda' }, reefStarScene);
const coralbayshamrock = reef(REEF_SHAMROCK, reefStarScene), coralbayshamrocksa = reef({ ...REEF_SHAMROCK, star: '#f07858', starlight: '#fad4c6', stardark: '#c04a30', tube: '#62d46c' }, reefStarScene);
const coralbaymarmalade = reef({ white: '#e6e8ee', line: REEF_INK, yellow: '#eede2c', finger: '#fa7c34', fingerlight: '#fac040', fingerdark: '#8a2c10', brain: '#f7f3ea', pit: '#c8bfae', cup: '#efb24a', hole: '#a85c1c', back: '#c4682c', back2: '#e06a2a' }, reefBannerScene);
const coralbayazure = reef({ fish: '#4c74e2', fishdark: '#3050b4', line: REEF_INK, yellow: '#eada2c', brain: '#f5f3ef', pit: '#bcbcc0', tube: '#5ca2de', tubedark: '#2a4ea2', hole: '#152454', hole2: '#2c52b8', rim: '#dce9f8', cup: '#f08c24', cupdark: '#a84c10', back: '#2e6cb8', back2: '#4a96d4' }, reefTangScene);

const viridioshex = face({ orange: '#f08030', pale: '#c4c6d8' }, (x, v, ax, m) => {
  if (m !== 'visor') return; const k = 0.2, j = round((v - 0.05) / k), o = j & 1 ? 0.5 : 0, i = round(x / k - o), h = noise(i * 5.3, j * 3.7, 1, 4);
  return hypot(x - (i + o) * k, v - 0.05 - j * k) < 0.088 ? (h > 0.52 ? 'orange' : h > 0.4 ? 'pale' : undefined) : undefined;
});
const viridiosmictlan = { paints: { yellow: '#f0d01c', lilac: '#a884e8', white: '#d6d8dc' }, mark(x, y, z, m) { return m === 'shell' && x > 0 ? 'yellow' : m === 'fin' && x > 0 ? 'lilac' : undefined; } };
const cytrimictlan = { paints: { pink: '#f07cc0', grey: '#9a9da2', gold: '#ecc41c' }, mark(x, y, z, m) { return m === 'shoulder' && x < -0.8 ? 'pink' : m === 'armor' && abs(x) < 0.6 ? 'gold' : undefined; } };
const kaeebidots = face({ dot: '#f1eee8' }, (x, v, ax, m) => (m === 'body' && min(disc(ax - 0.26, v - 0.0, 0.055), disc(ax - 0.43, v + 0.05, 0.06), disc(ax - 0.61, v + 0.07, 0.05)) < 0 ? 'dot' : undefined));

// Coral Bay: the three with less color in the water.
const REEF_ONYX = { fish: '#2f5cc0', fishdark: '#20408c', line: REEF_INK, yellow: '#e8d42c', brain: '#c4c6cc', pit: '#74767e', tube: '#d4d6da', tubedark: '#4c4e56', hole: '#1e1f24', hole2: '#2c2d34', rim: '#e4e6ea', cup: '#b4b6bc', cupdark: '#3a3b42', back: '#5c5e66', back2: '#94969e' };
const REEF_ROUGE = { fish: '#e4542c', fishdark: '#b83c20', white: CLEAR_WHITE, line: REEF_INK, red: '#ec7c90', hole: '#8c3444', grey: '#8cbc5c', dim: '#4c7c3c', pale: '#f4dc8c', comb: '#d8a84c', back: '#e8a49c', back2: '#c8443c' };
const REEF_SANDY = { white: '#f0f0f0', line: REEF_INK, yellow: '#d8e030', finger: '#e8bc34', fingerlight: '#f8e07c', fingerdark: '#a87c1c', brain: '#f6f4ee', pit: '#cfc9b8', cup: '#f0d058', hole: '#a87c20', back: '#f0ecdc', back2: '#e0b83c' };
const coralbayonyx = reef(REEF_ONYX, reefTangScene), coralbayrouge = reef(REEF_ROUGE, reefClownScene), coralbaysandy = reef(REEF_SANDY, reefBannerScene);

export const ART21 = {
  coralbayonyx, coralbayrouge, coralbaysandy,
  betrayerfaceless, thurrgblood, necktraitor, necksaint, neckfachless, necksisi, neckmoon, forbiddenvalley, forbiddencliff,
  forbiddenlake, forbiddenledge, rejuvenationleaf, rejuvenationlava, rejuvenationfrost, confectionmint, confectionmilk,
  confectionhouse, confectiontoffee, confectioncustard, sphincterspots, sphincterdrool, nobostripes, nobofangs, nobonumber,
  noboclown, cruiserbacon, cruiserburger, cruiserwaffle, xenoblooms, xenocaptain, xenobreach, fatcrackle, palmsky, palmpatches,
  palmcrackle, kizushiprawn, kizushitako, skullvanaidol, skullvanameander, skullvanarainbow, skullvanazen, runeblood, runewater,
  runesoul, runedeath, runefire, sharinganrevenge, sharingantoxic, sharingansanguine, cherrydots, cherryreddot, cherryteal,
  cherrygoop, clackgold, skulbmassacre, serenitysunrise, serenitybep, serenityspace, serenityportal, runesoulv, runenature,
  runefirev, clackdots, clackreddot, clackmiami, suikacamp, blasebat, blaselantern, blasesuper, blaseflash, blasenanaba, exodiarouge,
  suikaleaf, suikabones, suikaankh, suikastage, suikapatches, sumoleaf, sumofish, sumohex, sumoankh, sumostage, rushdots, rushbuzz,
  rushwhiskers, rushlines, rushstripes, battlebuzz, battlepupils, battlewhiskers, battlemask, battleeva, littlestars, littlespots,
  littlewitch, littlesinger, littlehunter, microdosering, microdosewell, fruitmelon, fruitkiwi, fruitdragon, fruitberry,
  meowvthreecalico, meowvtwocalico, bentokappa, bentomiso, bentoroe, bentohanami, furtendo, furtflame, furtclot, furtjuicy, purrmao,
  purrbingley, toradomictlan, toradorainbow, toradoaloy, toradonoel, toradoretro, terramocha, terraearth, terracarbon, terranoel,
  terraretro, princecaptain, princedracula, princefestival, princenoel, rosefestival, rosebamboo, planetgauntlet, foxzigzag,
  foxthunder, daedtips, daedbloody, daedliberation, corruptedgateway, corruptedpatina, corruptedflag, corruptedmono, sharkboycom,
  sharkboyhallow, sharkboyfright, sharkboygothic, sharkboymoon, gummieshallow, gummiesgothic, gummiesmoon, takeoverjester,
  takeoverpharaoh, takeoverserpent, takeovernautilus, takeoverstriker, tentacleswirl, tentaclestriker, tentacleuchiha,
  tentaclenautilus, tentacleteal, keyralinematcha, keyralinetaro, keyralineblood, keyralinemoustache, cipherglow, cipherwhip,
  cipherclaw, geodeaurell, hexalattice, hexacluster, hexavertex, hexaquantum, hexafusion, xiroblue, duckieember, bearmanmoss,
  bearmanlilac, bearmanamber, nixielahearts, nixielaheart, coralbaycrimson, coralbaymauve, coralbaymauvesa, coralbayshamrock,
  coralbayshamrocksa, coralbaymarmalade, coralbayazure, viridioshex, viridiosmictlan, cytrimictlan, kaeebidots,
};
