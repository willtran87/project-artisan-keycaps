// Painted artwork for the sculpts in models22.js and models23.js. Same format as art.js,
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

// Watermelon stripes and a pair of orange bars behind the window of the hood.
const tolagarind = face({ stripe: '#1c5c38' }, (x, v, ax, m) => (m === 'face' && abs(ax - 0.34 + 0.03 * sin(v * 22)) < 0.035) || (m === 'feather' && sin(x * 22 + 1.6 * sin(v * 9)) > 0.72) ? 'stripe' : undefined);
const tolagastripe = face({ bar: '#ee6030' }, (x, v, ax, m) => (m === 'face' && ax > 0.33 && ax < 0.42 ? 'bar' : undefined));

// Soot over the nose of the first seal, and a ghost with a pumpkin inside the black visor.
const sealsoot = face({ soot: '#23282a' }, (x, v, ax, m, a, y, z) => (disc(x - 0.02, v - 0.42, 0.36, 0.22) + 0.24 * (noise(x * 14, v * 14, 2, 9) - 0.4) < 0 && m !== 'eye' ? 'soot' : undefined), 0.2);
const catghost = { paints: { ghost: '#8890c0', pumpkin: '#f4a02c', hole: '#1c1a20' }, mark(x, y, z, m) { if (m !== 'visor') return undefined; if (min(disc(x - 0.33, y - 0.27, 0.03, 0.05), disc(x - 0.33, y - 0.4, 0.03, 0.04)) < 0) return 'hole'; if (min(disc(x - 0.3, y - 0.32, 0.18, 0.14), line(x, y, -0.05, 0.2, 0.25, 0.28, 0.07)) < 0) return 'pumpkin'; return min(disc(x + 0.25, y - 0.36, 0.2, 0.13), line(x, y, -0.2, 0.36, 0.06, 0.42, 0.06)) < 0 ? 'ghost' : undefined; } };

// Candy stripes over one ear.
const gaoncandy = { paints: { stripe: '#f2efec' }, mark(x, y, z, m) { return m === 'body' && x > 0.42 && y > 0.1 && z > 0.6 && sin((x + 0.6 * y - 0.3 * z) * 24) > 0.45 ? 'stripe' : undefined; } };

// Green dye on the points of the horns.
const apawstletips = face({ dye: '#52c63a' }, (x, v, ax, m) => (m === 'horn' && v > 0.86 + 0.05 * sin(x * 60) ? 'dye' : undefined), -9);

// Elephant suits: blushing cheeks, melon stripes, Dalmatian blots and dotted ears.
const elephantblush = face({ blush: '#f4aeb0' }, (x, v, ax, m) => (m === 'body' && disc(ax - 0.58, v - 0.82, 0.1, 0.12) < 0 ? 'blush' : undefined), 0);
const elephantmelon = { paints: { stripe: '#2e6c3c', seed: '#26222a' }, mark(x, y, z, m) { if (m === 'inner') return hypot(((y * 5.2 + 9) % 1) - 0.5, ((z * 4.4 + 9) % 1) - 0.5) < 0.2 ? 'seed' : undefined; return m === 'body' && abs(((abs(x) + 0.05 * sin(y * 14 + z * 14)) * 2.1 + 0.2) % 1 - 0.5) < 0.17 && N(y, z) < 0.5 ? 'stripe' : undefined; } };
const elephantspots = { paints: { blot: '#33333a' }, mark(x, y, z, m) { return m === 'body' && N(y, z) < 0.48 && noise(x * 4.2, y * 4.2, z * 4.2, 12) > 0.63 ? 'blot' : undefined; } };
const elephantdots = { paints: { dot: '#f8b428' }, mark(x, y, z, m) { return m === 'inner' && hypot(((y * 3.9 + 9) % 1) - 0.5, ((z * 3.9 + 9) % 1) - 0.5) < 0.3 ? 'dot' : undefined; } };

// What each husky has on its visor.
const huskeyArt = (paints, draw) => face(paints, (x, v, ax, m) => (m === 'visor' ? draw(x, v, ax) : undefined));
const huskeyvenom = huskeyArt({ paint: '#f0b4e4' }, (x, v) => (write([['VENOM', -0.66, 0.22, 0.19, 0.21, 0]])(x, v) ? 'paint' : undefined));
const huskeylotus = huskeyArt({ gold: '#f8c41c', petal: '#b9a2e0' }, (x, v, ax) => { if (min(disc(x, v - 0.28, 0.1, 0.2), disc(ax * 0.8 + (v - 0.14) * 0.6 - 0.13, (v - 0.14) * 0.8 - ax * 0.6 + 0.1, 0.16, 0.08)) < 0) return 'gold'; return disc(ax * 0.7 - (v - 0.16) * 0.7 - 0.06, (v - 0.16) * 0.7 + ax * 0.7 - 0.2, 0.09, 0.22) < 0 ? 'petal' : disc(ax - 0.2, v - 0.04, 0.24, 0.05) < 0 ? 'gold' : undefined; });
const huskeywings = huskeyArt({ wing: '#f4d8cc' }, (x, v, ax) => (min(stroke(ax, v, [0.1, 0.1, 0.2, 0.3, 0.34, 0.32], 0.035), line(ax, v, 0.24, 0.26, 0.62, 0.42, 0.035), line(ax, v, 0.24, 0.2, 0.6, 0.3, 0.03), line(ax, v, 0.24, 0.13, 0.52, 0.18, 0.03), line(ax, v, 0.22, 0.07, 0.42, 0.08, 0.03)) < 0 ? 'wing' : undefined));
const huskeyhello = face({ gold: '#f0a840', glare: '#f0f0f4' }, (x, v, ax, m) => { if (m === 'body') return disc(ax - 0.66, v + 0.2 + 0.2 * (ax - 0.66), 0.26, 0.075) < 0 ? 'gold' : undefined; if (m !== 'visor') return undefined; if (max(hypot(x + 0.68, v - 0.2) - 0.16, 0.13 - hypot(x + 0.76, v - 0.2)) < 0) return 'glare'; return min(stroke(x, v, [-0.46, 0.08, -0.34, 0.4, -0.4, 0.42, -0.42, 0.06, -0.34, 0.22, -0.28, 0.2, -0.27, 0.08, -0.12, 0.16, -0.08, 0.24, -0.16, 0.23, -0.14, 0.08, 0.02, 0.14], 0.026), stroke(x, v, [0.02, 0.14, 0.12, 0.42, 0.06, 0.4, 0.08, 0.08, 0.18, 0.14, 0.28, 0.42, 0.22, 0.4, 0.24, 0.08, 0.34, 0.12], 0.026), abs(hypot(x - 0.43, v - 0.15) - 0.075) - 0.026) < 0 ? 'gold' : undefined; });
const huskeyhex = huskeyArt({ line: '#f4601e', bar: '#ece6de' }, (x, v, ax) => { const h = max(ax * 0.866 + abs(v - 0.24) * 0.5, abs(v - 0.24)); if (abs(h - 0.25) < 0.036) return 'line'; return min(line(x, v, -0.12, 0.36, 0.04, 0.33, 0.034), line(x, v, 0, 0.12, 0.12, 0.2, 0.034)) < 0 ? 'bar' : undefined; });

// Whiskers and rouged cheeks on the hamsters.
const jammywhisker = { paints: { hair: '#eceef0' }, mark(x, y, z, m) { const a = abs(x); return m === 'body' && N(y, z) > 0 && min(line(a, V(y, z), 0.48, 0.38, 0.66, 0.45, 0.024), line(a, V(y, z), 0.48, 0.28, 0.67, 0.27, 0.024)) < 0 ? 'hair' : undefined; } };
const jammycheek = { paints: { rouge: '#d8503a' }, mark(x, y, z, m) { const d = hypot(abs(x) - 0.58, V(y, z) - 0.32); return m === 'body' && N(y, z) > 0 && d < 0.14 ? 'rouge' : undefined; } };

// WARus II: a pink spiral painted at the bottom of each eye socket.
const warusswirl = face({ swirl: '#c02c74' }, (x, v, ax, m) => {
  if (m !== 'eye') return;
  const p = ax - 0.48, q = v + 0.16, r = hypot(p, q), a = atan2(q, p) / (2 * PI) + 0.5;
  if (r > 0.13 || abs(((r / 0.085 - a) % 1 + 1) % 1 - 0.5) < 0.27) return 'swirl';
});

// Snapjaw: violet run into the hollows, white flecks across the shell.
const snapjawsplash = { paints: { dark: '#4a2a78', fleck: '#eef2f4' }, mark(x, y, z, m) {
  if (m === 'eye' || m === 'head') return;
  if (m === 'shell' && noise(x * 13, y * 13, z * 13, 5) > 0.8) return 'fleck';
  if (noise(x * 3.4 + 2, y * 3.4, z * 3.4, 8) > (z < 0.7 ? 0.55 : 0.7)) return 'dark';
} };

// Greasy Bear: pink dry-brushed over the dark fur, solid around the eyes.
const greasybearbrush = face({ pink: '#f7719f', rose: '#d489a4' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (disc(ax - 0.38, v - 0.1, 0.27, 0.17) < 0) return 'pink';
  const a = atan2(ax, v + 1.1 - 0.5 * ax), r = hypot(x, v);
  if (v > -0.4 && sin(a * 46 + 7 * noise(x * 2.4, v * 2.4, 1.4, 4)) > 0.1 + 1.3 * abs(r - 0.62)) return 'rose';
}, -0.2);

// Monking: strings of beads that are not all one color.
const monkingstring = (names) => ({ mark(x, y, z, m) { if (m !== 'bead') return; const side = abs(x) > abs(y), k = round((side ? y : x) / 0.262 + 3.5); return names[(k + (side ? 2 : 0) + (x + y > 0 ? 1 : 0)) % names.length]; } });
const monkingbeads = { paints: { cream: '#f2e6b8', plum: '#8c3cae', mint: '#84d8c4' }, ...monkingstring(['mint', 'cream', 'mint', 'plum', 'cream']) };

// Monking: hair that turns orange towards the sides, over a black and white striped robe.
const monkingrobe = { paints: { orange: '#f2762a', black: '#35302f', white: '#ece6da' }, mark(x, y, z, m) {
  if (m === 'robe') { const w = floor((abs(x) > abs(y) ? y : x) * 5 + 20) % 4; return w === 1 ? 'black' : w === 3 ? 'white' : undefined; }
  if ((m === 'body' || m === 'hair') && abs(x) + 0.12 * noise(x * 6, y * 6, z * 6, 4) > 0.84) return 'orange';
} };

// Bruce: burst veins round one bloodshot eye.
const bruceveins = { paints: { vein: '#b03c40' }, mark(x, y, z, m) {
  if (m !== 'body' || x < 0.2 || z < 0.8) return;
  const u = y + 0.12, w = z - 1.22;
  return min(line(u, w, 0, 0, 0.4, 0.1, 0.025), line(u, w, 0, 0, 0.34, -0.2, 0.025), line(u, w, 0, 0, -0.32, 0.1, 0.025), line(u, w, 0, 0, -0.24, -0.22, 0.025)) < 0 ? 'vein' : undefined;
} };

// Big Mouth v2: a dark scab and one pale wart on the back; red sores behind the head.
const bigmouthscab = { paints: { scab: '#2a262c', wart: '#e4dce0' }, mark(x, y, z, m) {
  if (m !== 'body' || y < 0.1) return;
  if (hypot(x - 0.22, y - 0.62, z - 0.86) < 0.17) return 'wart';
  return x > 0.4 && hypot(x - 0.66, y - 0.6) < 0.2 + 0.16 * noise(x * 8, y * 8, z * 8, 4) ? 'scab' : undefined;
} };
const bigmouthsores = { paints: { sore: '#a8281c', pus: '#f4ecdc' }, mark(x, y, z, m) {
  if (m !== 'body' || y < -0.3 || z < 0.3) return;
  if (hypot(x - 0.3, y - 0.72, z - 0.8) < 0.13) return 'pus';
  return noise(x * 4.4, y * 4.4, z * 4.4, 12) > 0.7 ? 'sore' : undefined;
} };

const GOLEMTHREEMUD = [[-0.7, -0.5, 0.07], [-0.3, -0.62, 0.09], [0.16, -0.5, 0.05], [0.5, -0.66, 0.08], [0.76, -0.44, 0.06], [-0.05, -0.82, 0.06], [0.3, -0.86, 0.05], [-0.52, -0.84, 0.06]];
// Rust running down over the teeth, and splashes on the jaw.
const golemthreemuddy = face({ rust: '#a84a28' }, (x, v) => {
  if (v > 0.02 - 0.2 * max(0, sin(x * 13 + 1)) - 0.1 * sin(x * 5)) return 'rust';
  for (const [a, b, r] of GOLEMTHREEMUD) if (disc(x - a, v - b, r, r * 1.2) < 0) return 'rust';
}, -0.3);
// A curled moustache and a tuft on the chin.
const gatekeeperlucifer = face({ ink: '#242226' }, (x, v, ax, m) => {
  if (m === 'mask' && stroke(ax, v, [0, -0.06, 0.14, -0.08, 0.34, -0.2, 0.46, -0.26, 0.54, -0.18], 0.055 + 0.05 * max(0, 0.4 - ax)) < 0) return 'ink';
  if ((m === 'chin' || m === 'mask') && poly(ax, v, [0, -0.6, 0.1, -0.66, 0.09, -0.92, 0, -0.98]) < 0) return 'ink';
});
const SUMMONERSTRIPES = ['red', 'orange', 'yellow', 'green', 'blue', 'violet'];
// A rainbow straight out of the mouth, and clouds on the blue.
const summonerrainbow = {
  paints: { red: '#dc2c2c', orange: '#f0882c', yellow: '#f4dc34', green: '#44b848', blue: '#3c64c8', violet: '#7c3ca8', cloud: '#f0f4f6' },
  mark(x, y, z, m) {
    if (m !== 'body') return;
    if (y < -0.6 && z > 0.52 && abs(x - 0.06) < 0.36) return SUMMONERSTRIPES[floor((x + 0.3) / 0.12)];
    const [u, w] = flat(x, y, z);
    if (noise(u * 2.6, w * 3.4, 1, 7) > 0.66) return 'cloud';
  },
};
// Red stone with black veins.
const summonerblood = { paints: { black: '#2c1416' }, mark(x, y, z, m) { if (m === 'body' && abs(noise(x * 3.2, y * 3.2, z * 3.2, 3) - 0.5) < 0.05 && noise(x * 5, y * 5, z * 5, 9) > 0.45) return 'black'; } };

// Red greasepaint, running out of the eyes over temples and cheeks.
const windowlickerpennywise = face({ red: '#d4202c' }, (x, v, ax, m) => {
  if (m === 'skull' && min(line(ax, v, 0.42, 0.2, 0.56, 0.52, 0.045), line(ax, v, 0.54, 0.1, 0.72, 0.26, 0.04), line(ax, v, 0.44, -0.24, 0.56, -0.5, 0.045), line(ax, v, 0.56, -0.12, 0.78, -0.2, 0.035)) < 0) return 'red';
});

// --- SodieCaps: Poser ------------------------------------------------------------------------------

/** Sprinkles on the icing of the hood, and a grey chin. */
const poserdonut = { paints: { green: '#2c9c6c', blue: '#4458c0', orange: '#f0983c', grey: '#a09890' }, mark(x, y, z, m) {
  if (m === 'face') return V(y, z) + 0.05 * sin(x * 9) < -0.2 ? 'grey' : undefined;
  if (m !== 'body') return;
  const [u, w] = flat(x, y, z), k = 3.6, i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, 4), a = h * 14, p = u * k - i - 0.5, q = w * k - j - 0.5;
  if (noise(i * 3.1, j * 7.3, 2, 4) > 0.42 && abs(p * cos(a) + q * sin(a)) < 0.3 && abs(q * cos(a) - p * sin(a)) < 0.12) return ['green', 'blue', 'orange'][floor(h * 97) % 3];
} };
/** Red nose, rouge, and a wide blue mouth. */
const poserclown = face({ red: '#e4301c', pink: '#e8a0d8', blue: '#1c5cc8' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (max(ax * 1.5 + v - 0.2, -0.24 - v) < 0) return 'red';
  if (disc(x, v + 0.44, 0.44, 0.2) < 0) return 'blue';
  if (disc(ax - 0.56, v + 0.18, 0.08, 0.12) < 0) return 'pink';
});

// --- Alpha Keycaps: Jedi Blinker -------------------------------------------------------------------

/** Two glints in each dark eye, and darker fur round the mouth. */
const blinkerwookiees = face({ white: '#f6f5f2', dark: '#5c3420' }, (x, v, ax, m) => {
  if (m === 'eye') { const c = x < 0 ? -0.44 : 0.38; return disc(x - c, v - 0.38, 0.07, 0.08) < 0 || disc(x - c - 0.08, v - 0.1, 0.035, 0.04) < 0 ? 'white' : undefined; }
  if (m === 'fur' && disc(ax - 0.28, v + 0.36, 0.34, 0.16) < 0) return 'dark';
});
/** One eye blue, the other pink. */
const blinkermiami = face({ pink: '#ec5c80' }, (x, v, ax, m) => (m === 'eye' && x > 0 ? 'pink' : undefined));

// --- Nightcaps: Half-Shell v1 ----------------------------------------------------------------------

/** Blue showing at the corners of a white rim. */
const halfshelldutch = { paints: { white: '#f0eee8', blue: '#2448b0' }, mark(x, y, z, m) {
  if (m === 'body') return z > 0.44 ? 'blue' : undefined;
  if (m === 'rim') return x < -0.3 && y < 0.7 ? 'blue' : undefined;
  if (m === 'shell' && (x ** 4 + y ** 4) ** 0.25 > 0.68 + 0.12 * noise(x * 3, y * 3, 1, 4)) return 'white';
} };

// Marks around the great eye.
const cyclopsdracula = face({ ink: '#1d1417', blood: '#a51f28' }, (x, v, ax, m) => {
  if (m === 'iris') return disc(x, v - 0.2, 0.145) < 0 ? 'ink' : undefined;
  if (m === 'ball' && min(line(x, v, -0.17, 0.0, -0.19, -0.22, 0.045), line(x, v, -0.05, -0.06, -0.06, -0.2, 0.04), line(x, v, 0.07, -0.06, 0.07, -0.24, 0.045), line(x, v, 0.19, 0.0, 0.2, -0.17, 0.04), max(disc(x, v - 0.2, 0.35), v - 0.1)) < 0) return 'blood';
});
const cyclopsclown = face({ ink: '#1c1a1d', gold: '#f6c62a' }, (x, v, ax, m) => {
  if (m === 'iris') return stroke(ax, v - 0.18, [0, 0.0, 0.05, 0.14, 0.09, 0.12, 0.15, -0.13], 0.03) < 0 ? 'gold' : undefined;
  if (m === 'ball') { const a = abs(ax - 0.57), b = abs(v - 0.24); if (a ** 0.62 / 0.17 ** 0.62 + b ** 0.62 / 0.32 ** 0.62 < 1) return 'ink'; }
});
const cyclopscross = face({ pale: '#efe8dc' }, (x, v, ax, m) => (m === 'iris' && min(line(x, v, -0.02, 0.06, 0.02, 0.36, 0.04), line(x, v, -0.15, 0.19, 0.15, 0.23, 0.04)) < 0 ? 'pale' : undefined));
const cyclopsspots = [-0.52, 0.52, -0.4, 0.6, -0.27, 0.66, -0.34, 0.5, 0.52, 0.3, 0.62, 0.38, 0.54, 0.16, 0.66, 0.24, -0.5, -0.02, -0.4, 0.06, 0.12, -0.28, 0.24, -0.24, 0.1, -0.18];
const cyclopsmask = face({ ink: '#2c2a2c', red: '#b03034' }, (x, v, ax, m) => {
  if (m !== 'ball') return;
  if (min(poly(x, v, [0.1, 0.84, 0.18, 0.86, 0.26, 0.68, 0.46, 0.62, 0.24, 0.6]), poly(x, v, [-0.66, 0.24, -0.5, 0.28, -0.48, 0.18, -0.66, 0.12]), poly(x, v, [0.3, -0.12, 0.42, -0.08, 0.5, -0.28, 0.36, -0.32])) < 0) return 'red';
  for (let i = 0; i < cyclopsspots.length; i += 2) if (disc(x - cyclopsspots[i], v - cyclopsspots[i + 1], 0.034) < 0) return 'ink';
});
const cyclopsyinyang = face({ ink: '#232327', pale: '#f2f2f4', red: '#c4222c' }, (x, v, ax, m, X, y, z) => {
  if (m === 'hair') return x < 0.12 ? 'pale' : undefined;
  if (m !== 'ball') return;
  if (min(rect(x - 0.58, v - 0.2, 0.05, 0.15), rect(x - 0.58, v - 0.2, 0.14, 0.055)) < 0) return 'ink';
  if (min(rect(x + 0.4, v - 0.62, 0.045, 0.12), rect(x + 0.4, v - 0.62, 0.12, 0.045)) < 0) return 'pale';
  if (disc(x - 0.42, v + 0.08, 0.04, 0.06) < 0) return 'red';
  if (x < 0.1 + 0.16 * sin((v - 0.2) * 3.6)) return 'ink';
}, -9);

// What runs down her cheeks.
const bowsettetears = face({ ink: '#1f1f23' }, (x, v, ax, m) => (m === 'skin' && min(line(ax, v, 0.5, -0.4, 0.62, -0.4, 0.035), line(ax, v, 0.56, -0.42, 0.55, -0.7, 0.026)) < 0 ? 'ink' : undefined));
const bowsetteharley = face({ ink: '#26242a', rose: '#eab0c8', sky: '#6aa6dc', blood: '#a03040' }, (x, v, ax, m, X, y, z) => {
  if (m === 'iris' && x < 0) return 'blood';
  if (m !== 'skin') return;
  if (min(disc(ax - 9, 0, 1), disc(abs(x + 0.55) - 0.04, v + 0.42, 0.045), poly(x + 0.55, v + 0.42, [-0.085, -0.01, 0.085, -0.01, 0, -0.12])) < 0) return 'ink';
  const h = noise(x * 5, v * 5, 1, 3) * 0.12;
  if (disc(ax - 0.72, v + 0.44, 0.3, 0.2) + h < 0.03) return x < 0 ? 'rose' : 'sky';
});

// Studs in three colors, and the eye that is still in its socket.
const bangstuds = { paints: { red: '#e23a2c', green: '#6cdc6c' }, mark(x, y, z, m) { return m !== 'stud' ? undefined : x < -0.2 ? 'red' : x < 0.2 ? 'green' : undefined; } };
const bangeye = face({ white: '#f6f4f0', green: '#1c8c5a', ink: '#17181a', gold: '#e8c84c' }, (x, v, ax, m) => {
  if (m === 'horn' && v < 0.42) return 'gold';
  const d = disc(x - 0.4, v + 0.05, 0.15, 0.17);
  if (m === 'socket' && v > -0.3 && x < 0.6) return d < -0.09 ? 'ink' : 'green';
  if (m === 'skull') return d < 0 ? 'green' : disc(x - 0.4, v + 0.05, 0.25, 0.21) < 0 ? 'white' : undefined;
});

// Pie-cut eyes, and pupils of another color.
const heckypie = face({ ink: '#26262a' }, (x, v, ax, m) => (m === 'eye' && disc(ax - 0.35 + 0.045 * (x > 0 ? 1 : -1), v - 0.16, 0.055) < 0 ? 'ink' : undefined));
const heckydot = face({ blue: '#24448c' }, (x, v, ax, m) => (m === 'eye' && disc(ax - 0.35, v - 0.13, 0.055) < 0 ? 'blue' : undefined));

// War paint and two bright curls; tufts in the colors of a toy box.
const tengupaint = face({ violet: '#a468e0', green: '#4ce04c', sky: '#4c9ce4' }, (x, v, ax, m) => {
  if (m === 'curl') return x < 0 ? 'violet' : 'green';
  if (m === 'body' && v < 0.62 && v > 0.26 && ax > 0.2) return ax > 0.72 && ax < 1.02 && abs(v - 0.44 - 0.12 * sin(ax * 22)) < 0.08 ? 'sky' : disc(ax - 0.46, v - 0.42, 0.3, 0.17) < 0 ? 'violet' : undefined;
});
const tenguplay = face({ gold: '#eec22c', violet: '#6c3cac' }, (x, v, ax, m) => (x < 0 ? undefined : m === 'brow' ? 'gold' : m === 'tuft' ? 'violet' : undefined), -9);

// Face paint, laid on in the same steep plane as the face.
const meckoFace = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'face' || m === 'eye' ? draw(x, y * cos(0.96) + (z - 0.9) * sin(0.96), abs(x), m) : undefined; } });
const meckopaint = meckoFace({ ink: '#2a262e', orange: '#f08a3c', pink: '#ec4a98' }, (x, v, ax, m) => {
  if (m === 'eye') return x > 0 ? 'pink' : undefined;
  if (v < -0.13 && abs(disc(ax - 0.44, v + 0.14, 0.21, 0.13)) < 0.024) return 'ink';
  if (disc(ax - 0.72, v + 0.16, 0.13, 0.13) < 0) return 'orange';
  if (disc(ax - 0.68, v + 0.56, 0.15, 0.14) < 0) return 'pink';
});
const meckosoot = meckoFace({ soot: '#a8a09a', orange: '#f08220' }, (x, v, ax, m) => {
  if (m === 'eye') return;
  if (disc(x - 0.62, v + 0.54, 0.09) < 0) return 'orange';
  if (min(line(ax, v, 0.46, -0.24, 0.76, -0.14, 0.03), line(ax, v, 0.52, -0.34, 0.76, -0.3, 0.026)) < 0) return 'soot';
});
const meckolines = meckoFace({ ink: '#4a4844' }, (x, v, ax, m) => (m === 'face' && min(stroke(ax, v, [0.44, -0.14, 0.56, -0.26, 0.52, -0.36, 0.66, -0.48], 0.022), abs(disc(ax - 0.55, v + 0.28, 0.055)) - 0.018) < 0 ? 'ink' : undefined));

// What the little screens show.
const tamaScreen = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'screen' && z > 1.1 ? draw(x / 1.18, (y - 0.03) / 1.14, abs(x) / 1.18) : undefined; } });
const tamaboo = tamaScreen({ lit: '#6cc0bc' }, (x, w, ax) => (min(line(ax, w, 0.07, 0.08, 0.2, 0.17, 0.03), line(ax, w, 0, -0.16, 0.22, -0.13, 0.026), line(ax, w, 0.07, -0.24, 0.07, -0.06, 0.024), line(ax, w, 0.17, -0.23, 0.17, -0.05, 0.024)) < 0 ? 'lit' : undefined));
const tamasmile = tamaScreen({ ink: '#1f5c68' }, (x, w, ax) => (min(max(abs(hypot(ax - 0.15, w - 0.1) - 0.075) - 0.028, 0.09 - w), max(abs(disc(x, w + 0.08, 0.19, 0.16)) - 0.03, w + 0.08)) < 0 ? 'ink' : undefined));
const tamatrooper = tamaScreen({ ink: '#262428' }, (x, w, ax) => (min(rect(x, w - 0.27, 0.24, 0.04), poly(ax, w, [0.05, 0.1, 0.22, 0.15, 0.24, 0.02, 0.12, -0.02]), max(abs(disc(x, w + 0.28, 0.2, 0.2)) - 0.03, -w - 0.26), max(abs(abs(x) - 0.06) - 0.016, abs(w + 0.18) - 0.07)) < 0 ? 'ink' : undefined));
const tamagreg = tamaScreen({ ink: '#1c1c26', pale: '#a4a4c8' }, (x, w, ax) => {
  if (min(disc(ax - 0.12, w - 0.03, 0.05), disc(ax - 0.07, w - 0.2, 0.035, 0.025)) < 0) return 'ink';
  if (disc(ax - 0.15, w - 0.03, 0.1, 0.07) < 0) return 'pale';
});
const tamaskull = tamaScreen({ bone: '#dcdcd8', ink: '#1c1c1f' }, (x, w, ax) => {
  if (min(disc(ax - 0.12, w - 0.06, 0.075, 0.07), poly(ax, w, [0, -0.03, 0.045, -0.1, 0, -0.1])) < 0) return 'ink';
  if (w < -0.2 && abs(abs(x) - 0.06) < 0.018) return 'ink';
  if (min(disc(x, w - 0.07, 0.26, 0.22), rect(x, w + 0.17, 0.15, 0.13, 0.03)) < 0) return 'bone';
});

// SIMP across the jaw, with green drool behind it.
const curmudgeonsimpword = write([['SIMP', -0.5, -0.93, 0.26, 0.19, 0.08]]);
const curmudgeonsimp = face({ ink: '#1c1a1e', slime: '#62d81c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (v < -0.52 && curmudgeonsimpword(x, v)) return 'ink';
  if (disc(x + 0.12, v + 0.56, 0.4, 0.12) < 0 || line(x, v, -0.08, -0.6, -0.06, -1.1, 0.06) < 0) return 'slime';
  if (stroke(x, v, [0.12, 0.2, 0.24, 0.26, 0.4, 0.2], 0.02) < 0 || stroke(x, v, [0.14, 0.52, 0.28, 0.56], 0.02) < 0) return 'ink';
});

// A censor bar in thick black paint.
const faceplantband = face({ ink: '#1b1b1d' }, (x, v) => (abs(x) < 0.66 + 0.04 * noise(v * 14, 1, 1, 3) && abs(v - 0.36 - 0.03 * x) < 0.17 + 0.05 * noise(x * 7, 2, 1, 5) ? 'ink' : undefined));

const FACEPLANT_HOLES = [-0.5, 0.72, 0.09, -0.34, 0.68, 0.04, 0.48, 0.7, 0.07, -0.62, -0.05, 0.08, 0.5, -0.12, 0.07, 0.56, -0.28, 0.045, -0.66, -0.86, 0.1, 0.5, -0.82, 0.12, 0.3, -0.98, 0.05];
const FACEPLANT_SIDE = [-0.4, 0.72, 0.1, 0.1, 0.8, 0.08, -0.15, 0.42, 0.12, 0.4, 0.5, 0.11, -0.55, 0.28, 0.07, 0.2, 0.18, 0.08, 0.6, 0.22, 0.06];
const faceplantsponge = { paints: { hole: '#a08414' }, mark(x, y, z, m) {
  if (m === 'lash') return;
  const on = N(y, z) > 0.3 && abs(x) < 0.76, p = on ? FACEPLANT_HOLES : FACEPLANT_SIDE, u = on ? x : abs(x) > abs(y) ? y : x, w = on ? V(y, z) : z;
  for (let i = 0; i < p.length; i += 3) if (disc(u - p[i], w - p[i + 1], p[i + 2] * 0.85, p[i + 2]) < 0) return 'hole';
} };

const faceplantstoned = { paints: { splash: '#c4ecd4', drool: '#f0eef4' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z);
  if (n > 0.3 && stroke(x, v, [-0.12, -0.24, -0.2, -0.32, -0.18, -0.42], 0.032) < 0) return 'drool';
  if (m === 'lid' || m === 'lash' || m === 'lip') return;
  const a = noise(x * 3 + y * 5, z * 3 - y * 2, x * 1.4, 11), b = noise(x * 9, y * 9, z * 9, 7);
  return abs(a - 0.5) < 0.012 || b > 0.83 ? 'splash' : undefined;
} };

const faceplantcandy = face({ edge: '#d4ecec' }, (x, v, ax, m) => {
  if (m === 'lid' || m === 'lip' || m === 'lash') return;
  const e = ax - 0.76 + 0.17 * v;
  if (v > 0.76 || (abs(e) < 0.035 && v < 0.1)) return 'edge';
}, 0.28);

// Six dots on the forehead.
const saplingdots = face({ dot: '#cc7a68' }, (x, v, ax) => (disc(ax - 0.085, abs(v - 0.62) < 0.11 ? v - 0.62 : abs(v - 0.62) - 0.22, 0.055) < 0 ? 'dot' : undefined));

// Teal over brown bark in camouflage patches, with a black patch round the pale eye.
const saplingdeku = { paints: { bark: '#6c3c2c', ink: '#1c1c20' }, mark(x, y, z, m) {
  if (m === 'eye' || m === 'eye2' || m === 'brow') return;
  const v = V(y, z), n = N(y, z);
  if (n > 0.1 && x < -0.16 && x > -0.74 && v > -0.14 && v < 0.5 + 0.5 * (-0.3 - x)) return 'ink';
  if (n > 0.1 && poly(x, v, [-0.16, -0.22, 0, 0.12, 0.16, -0.22]) < 0) return 'bark';
  return noise(x * 1.7 + 0.4, v * 1.7, n * 1.5, 21) + 0.5 * x > 0.68 ? 'bark' : undefined;
} };

const saplingdrool = face({ slime: '#dcf49a' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'eye2') return;
  if (v < -0.54 && ax < 0.24 && v > -0.76 - 0.06 * sin(x * 28)) return 'slime';
  if (disc(x + 0.14, v + 0.94, 0.06, 0.05) < 0 || disc(x - 0.08, v + 1.0, 0.08, 0.05) < 0) return 'slime';
});

// A cowl from the horns down to the tip of the nose.
const joyzebelcowl = face({ cowl: '#24263a', edge: '#5c6c9c' }, (x, v, ax, m) => {
  if ((m !== 'face' && m !== 'plate') || disc(x, v, 0.8, v > 0 ? 1.1 : 0.9) > 0) return;
  const d = 0.08 + 0.05 * cos(ax * 9) - v;
  const nose = max(ax - 0.12, -v - 0.12), low = min(d, nose);
  if (low < 0) return 'cowl';
  if (low < 0.035) return 'edge';
});

const JOYZEBEL_TEAR = [0.2, 0.18, 0.44, 0.18, 0.35, -0.12];
const JOYZEBEL_TEAR2 = [0.18, 0.18, 0.46, 0.18, 0.42, -0.24, 0.36, -0.24];
const JOYZEBEL_GRIN = [0, -0.28, 0.36, -0.36, 0.62, -0.16, 0.56, -0.42, 0.24, -0.72, 0, -0.84, -0.24, -0.72, -0.56, -0.42, -0.62, -0.16, -0.36, -0.36];
const joyzebelclown = face({ red: '#e03430', blue: '#2468a8' }, (x, v, ax, m) => {
  if (m === 'horn' || m === 'eye' || m === 'lip' || m === 'body') return;
  if (disc(x, v + 0.04, 0.12, 0.1) < 0 || poly(x, v, JOYZEBEL_GRIN) < 0) return 'red';
  if (x < 0 ? poly(-x, v, JOYZEBEL_TEAR) < 0 || disc(x + 0.32, v - 0.52, 0.2, 0.1) < 0 : poly(x, v, JOYZEBEL_TEAR2) < 0 || disc(x - 0.3, v - 0.56, 0.13, 0.2) < 0) return 'blue';
  if (stroke(x, v, [0.4, 0.78, 0.58, 0.72, 0.62, 0.52], 0.06) < 0 || stroke(x, v, [0.52, 0.12, 0.62, 0.08, 0.62, -0.04], 0.05) < 0 || stroke(x, v, [-0.36, 0.72, -0.54, 0.68], 0.05) < 0) return 'red';
});

// A star round one eye only.
const joyzebelstar = face({ ink: '#3c2470' }, (x, v, ax, m) => {
  if (m === 'horn' || m === 'lip' || m === 'body') return;
  const p = x + 0.31, q = v - 0.24, r = hypot(p, q), a = atan2(p, q);
  if (m === 'eye') return x > 0 ? 'ink' : undefined;
  if (r < 0.27 + 0.07 * cos(a * 5)) return 'ink';
});

const joyzebelgem = face({ ink: '#17171c', gem: '#b4c8d0', blue: '#2850b8' }, (x, v, ax, m) => {
  if (m === 'horn' || m === 'eye' || m === 'lip' || m === 'body') return;
  if (disc(x, v - 0.7, 0.16, 0.15) < 0) return 'gem';
  if ((v > 0.4 + 0.12 * cos(ax * 9) && ax < 0.46) || (v > 0.24 && ax < 0.13) || (v > -0.1 && ax < 0.085)) return 'ink';
  if (disc(x, v + 0.8, 0.15, 0.12) < 0 || disc(ax - 0.42, v - 0.12, 0.17, 0.08) < 0) return 'blue';
});

const WIZARD_BANDS = ['green', 'yellow', 'orange', 'red', 'blue', 'violet'];
const wizardrainbow = face({ red: '#d8262c', orange: '#f0781c', yellow: '#f4d020', green: '#2f9c3c', blue: '#2c6cc8', violet: '#7c3c9c' }, (x, v, ax, m) => {
  if (m !== 'beard' || v > 0.16) return;
  const f = 0.28 * min(1, (v + 0.95) / 1.05), u = (x - 0.06 + 0.05 * sin(v * 5)) / f;
  return abs(u) < 1 ? WIZARD_BANDS[min(5, floor((u + 1) * 3))] : undefined;
});

// --- Merc: a splash of red running down over one eye
const mercblood = face({ red: '#c0284a' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'right') return;
  const e = 0.05 * (noise(x * 9, v * 9, 1, 3) - 0.5);
  if (min(disc(x - 0.55, v - 0.82, 0.34, 0.2), disc(x - 0.8, v - 0.5, 0.13, 0.42), stroke(x, v, [0.66, 0.24, 0.66, -0.08], 0.045), stroke(x, v, [0.46, 0.26, 0.5, 0.06], 0.035), disc(x - 0.3, v - 0.02, 0.05), disc(x - 0.88, v + 0.06, 0.035)) + e < 0) return 'red';
});

// --- Stupid Tree: eyes wound in spirals
const stupidspirals = face({ ink: '#26222a' }, (x, v, ax, m) => {
  if (m !== 'eye') return;
  const p = x - 0.36 * (x > 0 ? 1 : -1), q = v - 0.53, r = hypot(p, q), k = r / 0.075 - atan2(q, p) / (2 * PI);
  if (r > 0.19 || k - floor(k) < 0.45) return 'ink';
});

// --- Stupid Tree: blue poured over the top half
const stupidsky = { paints: { sky: '#2476cc' }, mark(x, y, z, m) { if (m === 'body' && V(y, z) + 0.14 * noise(x * 3, y * 3, z * 3, 5) > -0.02) return 'sky'; } };

// Mastonon.kaps, Shitface: tears, a bloodied half, corpse paint.
const shitfaceTop = (x, y, z) => (z > 1.0 ? y - 0.06 : y < -0.6 && abs(y) > abs(x) ? z - 1.75 : 9);
const shitfaceGlint = (x, w) => disc(abs(x + 0.02) - 0.32 + 0.05 * (x > 0 ? 1 : -1), w - 0.39, 0.035) < 0;
const shitfacetears = { paints: { tear: '#4a78d0', glint: '#f4f0ec' }, mark(x, y, z, m) {
  const w = shitfaceTop(x, y, z), ax = abs(x);
  if (m === 'mouth' || m === 'tooth') return undefined;
  if (shitfaceGlint(x, w)) return 'glint';
  if (m === 'eye' || m === 'pupil') return w < 0.32 ? 'tear' : undefined;
  return min(line(ax, w, 0.36, 0.24, 0.36, x < 0 ? 0.0 : 0.06, 0.065), line(ax, w, 0.2, 0.27, 0.46, 0.26, 0.03)) < 0 ? 'tear' : undefined;
} };
const shitfaceblood = { paints: { blood: '#e02420', tear: '#3f82c8', glint: '#f4f0ec' }, mark(x, y, z, m) {
  const w = shitfaceTop(x, y, z);
  if (m === 'mouth' || m === 'tooth') return undefined;
  if (shitfaceGlint(x, w)) return 'glint';
  if (m === 'eye' || m === 'pupil') return x > 0 && w < 0.32 ? 'tear' : undefined;
  if (x > 0) return line(x, w, 0.36, 0.26, 0.38, 0.02, 0.065) < 0 ? 'tear' : undefined;
  return (w < 5 && (w > 0.56 ? x < -0.1 : w > 0.1 ? x < -0.13 - 0.1 * (0.56 - w) : x < -0.44 - 0.12 * max(0, -w) && w > -0.9 + 0.5 * abs(x + 0.62) + (x > -0.5 ? 0.6 : 0))) || (w > 5 && z > 0.55 + 0.2 * noise(y * 3, 1, 1, 2)) ? 'blood' : undefined;
} };
const shitfacecorpse = { paints: { ink: '#232024', gum: '#e07a80' }, mark(x, y, z, m) {
  const w = shitfaceTop(x, y, z), ax = abs(x);
  if (w > 5 || z < 1.0) return undefined;
  if (m === 'mouth') return abs(w + 0.27) < 0.13 && ax < 0.2 ? 'gum' : undefined;
  if (m !== 'face' && m !== 'line') return undefined;
  if (min(rect(x - 0.02, w - 0.58, 0.02, 0.09), rect(x - 0.02, w - 0.6, 0.06, 0.018)) < 0) return 'ink';
  const e = disc(ax - 0.33, w - 0.33, 0.31, 0.22);
  return e < 0 || poly(ax, w, [0.4, 0.2, 0.62, 0.3, 0.6, -0.12, 0.54, 0.05, 0.5, -0.04, 0.46, 0.1]) < 0 || poly(ax, w, [0.42, -0.4, 0.62, -0.62, 0.5, -0.6, 0.48, -0.68, 0.4, -0.56]) < 0 ? 'ink' : undefined;
} };

// KUG, Greaseboy v2.ii: dripping dye, mud along the edges, clown make-up, blood.
const greaseboytoxin = { paints: { dye: '#5cd0d0' }, mark(x, y, z, m) { return m === 'body' && z < 0.94 - 0.45 * noise(x * 4, y * 4, 1, 3) + (y < -0.5 ? -0.5 : 0) ? 'dye' : undefined; } };
const greaseboymud = { paints: { mud: '#a47a24', moss: '#2c4a34', scab: '#86a890' }, mark(x, y, z, m) {
  if (m !== 'body') return undefined;
  if (z < 0.78 && y > -0.75) return noise(x * 3, y * 3, z * 3, 4) > 0.62 ? undefined : 'moss';
  if (disc(x - 0.36, y + 0.2, 0.2, 0.16) < 0) return 'scab';
  return min(disc(x - 0.1, y + 0.18, 0.07), disc(x - 0.12, y + 0.34, 0.05)) < 0 || max(abs(x), abs(y)) > 0.7 - 0.16 * noise(x * 5, y * 5, 2, 6) ? 'mud' : undefined;
} };
const greaseboyclown = { paints: { blue: '#2484d0', black: '#2c2c32', pink: '#d8507c' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.95) return undefined;
  const ax = abs(x), a = noise(x * 6, y * 6, 1, 8);
  if (abs(hypot(x, (y - 0.1) * 1.1) - 0.6) < 0.05 + 0.03 * a && y < -0.22) return 'pink';
  if (min(disc(ax - 0.52, y + 0.26, 0.09)) < 0) return 'pink';
  if (min(disc(ax - 0.62, y - 0.22, 0.07, 0.12), disc(ax - 0.31, y + 0.1, 0.06, 0.09), disc(x, y - 0.3, 0.05, 0.12)) < 0) return 'black';
  return min(disc(ax - 0.27, y - 0.42, 0.3, 0.26), disc(ax - 0.24, y - 0.1, 0.16, 0.12), disc(x + 0.02, y + 0.1, 0.06)) - 0.06 * a < 0 ? 'blue' : undefined;
} };
const greaseboyblood = { paints: { blood: '#b81c28' }, mark(x, y, z, m) {
  if (m !== 'body') return undefined;
  const a = 0.16 * noise(x * 5, y * 5, z * 4, 5);
  if (z > 0.9 && line(x, y, -0.2, -0.14 + 0.08 * sin(x * 9), 0.22, -0.16, 0.035) < 0) return 'blood';
  return x < -0.58 + a || (y > 0.56 - a && x < 0.1) || disc(x - 0.6, y + 0.3, 0.14, 0.26) < 0 ? 'blood' : undefined;
} };
const greaseboylake = { paints: { blood: '#b83024', slate: '#5c6c74' }, mark(x, y, z, m) {
  if (m !== 'body') return undefined;
  if (z < 0.24 + 0.2 * noise(x * 4, y * 4, 1, 7)) return 'blood';
  if (z < 0.86) return noise(x * 8, y * 8, z * 8, 2) > 0.74 ? 'blood' : 'slate';
  return y < 0 && noise(x * 9, y * 9, 1, 3) > 0.7 ? 'blood' : undefined;
} };

// Lividity, Shriiek: the mouths and tears are painted on, a different face each time.
const shriiekpuck = face({ ink: '#1c1a1e', blush: '#eeb4c0' }, (x, v, ax, m) => { if (m !== 'face') return undefined; if (stroke(x, v, [-0.2, -0.36, -0.13, -0.44, 0, -0.4, 0.13, -0.44, 0.2, -0.36], 0.034) < 0) return 'ink'; return disc(x - 0.27, v + 0.2, 0.07) < 0 ? 'blush' : undefined; });
const shriiekblots = face({ ink: '#1c1c20' }, (x, v, ax, m) => (m === 'face' && min(disc(x, v - 0.62, 0.06), disc(ax - 0.14, v + 0.28, 0.065, 0.05), disc(x + 0.02, v + 0.42, 0.06), disc(ax - 0.17, v + 0.5, 0.05), disc(x - 0.04, v + 0.62, 0.07, 0.05), disc(ax - 0.24, v + 0.06, 0.05, 0.12)) < 0 ? 'ink' : undefined));
const shriiekapple = face({ ink: { c: '#141c16', matte: true }, red: '#8c1c28' }, (x, v, ax, m) => { if (m !== 'face' && m !== 'socket') return undefined; if (min(line(x, v, -0.1, 0.89, 0.1, 0.71, 0.04), line(x, v, -0.1, 0.72, 0.1, 0.88, 0.04)) < 0) return 'ink'; return m === 'socket' ? undefined : min(disc(x, v + 0.42, 0.17, 0.13), line(x, v, 0.12, -0.46, 0.12, -0.74, 0.045), line(x, v, -0.09, -0.46, -0.09, -0.62, 0.045)) < 0 ? 'red' : undefined; });
const shriiekvamp = face({ ink: '#1c2026', fang: '#f4f4f4', blood: '#b01c28' }, (x, v, ax, m) => { if (m !== 'face') return undefined; if (disc(ax - 0.1, v + 0.45, 0.035, 0.06) < 0) return 'fang'; if (disc(x - 0.1, v + 0.56, 0.035, 0.05) < 0) return 'blood'; return stroke(x, v, [-0.17, -0.36, 0, -0.4, 0.17, -0.36], 0.034) < 0 ? 'ink' : undefined; });
const shriiekjoker = face({ red: '#c8202c', blue: '#2c6cb4' }, (x, v, ax, m) => { if (m !== 'face') return undefined; if (stroke(ax, v, [0, -0.44, 0.14, -0.42, 0.29, -0.24], 0.06) < 0) return 'red'; return min(poly(ax, v, [0.1, 0.04, 0.22, 0.04, 0.16, -0.14]), poly(ax, v, [0.16, 0.82, 0.34, 0.84, 0.25, 1.0])) < 0 ? 'blue' : undefined; });

// Oculinctus: a ring of painted dots round the lips.
const oculinctusspots = face({ red: '#ec3c34', blue: '#3c8cec', green: '#189c74', violet: '#b058dc' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  const a = atan2(v - 0.02, x), i = round(a / 0.42), b = i * 0.42, r = 0.93 + 0.08 * cos(4 * b + PI);
  if (hypot(x - r * cos(b), v - r * sin(b)) < 0.085) return ['red', 'green', 'violet', 'red', 'blue'][(i + 20) % 5];
}, -0.4);

// City Rat: rouge on the cheeks and blue on the lids.
const cityratauntie = { paints: { rouge: '#ec5870', shade: '#7cb8d8' }, mark(x, y, z, m) { if (m !== 'head') return; if (disc(x - 0.6, y - 0.18, 0.12, 0.13) < 0 && z > 0.7) return 'rouge'; if (hypot(abs(x) - 0.45, y + 0.25, z - 1.0) < 0.24) return 'shade'; } };
const cityratblush = { paints: { rouge: '#f0a0b4' }, mark(x, y, z, m) { if (m === 'head' && disc(x - 0.52, y - 0.12, 0.09, 0.1) < 0 && z > 0.7) return 'rouge'; } };

// Scout: the clothes below the chin, and a mark or two on the face.
const scoutgoku = face({ sash: '#24346c' }, (x, v, ax, m) => { if (m === 'body' && disc(x + 0.02, v + 0.82, 0.34, 0.13) < 0) return 'sash'; });
const scoutvegeta = face({ vest: '#f1efec', pad: '#e8c030' }, (x, v, ax, m) => { if (m !== 'body') return; if (rect(x - 0.04, v + 0.84 - 0.1 * x, 0.36, 0.1, 0.04) < 0) return 'vest'; if (disc(ax - 0.74, v + 0.66, 0.24, 0.16) < 0) return 'pad'; });
const scoutbeerus = face({ gold: '#c89838' }, (x, v, ax, m) => { if (m === 'body' && (v < -0.86 || disc(x - 0.5, v - 0.86, 0.09, 0.09) < 0)) return 'gold'; }, -0.6);
const scoutgranolah = face({ dot: '#2c4890' }, (x, v, ax, m) => { if (m === 'lens' && hypot(x + 0.55, v - 0.09) < 0.075) return 'dot'; });

export const ART12 = {
  gaoncandy, tolagarind, tolagastripe, sealsoot, catghost, apawstletips, elephantblush, elephantmelon, elephantspots, elephantdots,
  huskeyvenom, huskeylotus, huskeywings, huskeyhello, huskeyhex, jammywhisker, jammycheek, warusswirl, snapjawsplash,
  greasybearbrush, monkingbeads, monkingrobe, bruceveins, bigmouthscab, bigmouthsores, golemthreemuddy, gatekeeperlucifer,
  summonerrainbow, summonerblood, windowlickerpennywise, poserdonut, poserclown, blinkerwookiees, blinkermiami, halfshelldutch,
  cyclopsdracula, cyclopsclown, cyclopscross, cyclopsmask, cyclopsyinyang, bowsettetears, bowsetteharley, bangstuds, bangeye,
  heckypie, heckydot, tengupaint, tenguplay, meckopaint, meckosoot, meckolines, tamaboo, tamasmile, tamatrooper, tamagreg, tamaskull,
  curmudgeonsimp, faceplantband, faceplantsponge, faceplantstoned, faceplantcandy, saplingdots, saplingdeku, saplingdrool,
  joyzebelcowl, joyzebelclown, joyzebelstar, joyzebelgem, wizardrainbow, mercblood, stupidspirals, stupidsky, shriiekpuck,
  shriiekblots, shriiekapple, shriiekvamp, shriiekjoker, shitfacetears, shitfaceblood, shitfacecorpse, greaseboytoxin, greaseboymud,
  greaseboyclown, greaseboyblood, greaseboylake, scoutgoku, scoutvegeta, scoutbeerus, scoutgranolah, oculinctusspots, cityratauntie,
  cityratblush,
};
