// Painted artwork for the sculpts in models30.js and models31.js. Same format as art.js,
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

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// Crosses stitched over the eyes: a list of x, up, size.
const garboCross = (x, w, list) => { for (const [a, b, r] of list) if (min(line(x, w, a - r, b + 0.8 * r, a + r, b - 0.8 * r, 0.026), line(x, w, a - 0.7 * r, b - r, a + 0.7 * r, b + r, 0.026)) < 0) return true; return false; };

const manecornEye = (iris, extra, ink = '#1a181d') => face({ iris, ink, glint: '#f8f6f2', ...(extra && extra.paints) }, (x, v, ax, m, a, b, c) => {
  if (m === 'eye') { if (disc(x - (x < 0 ? -0.66 : 0.59), v - 0.18, 0.05, 0.06) < 0) return 'glint'; return disc(ax - 0.61, v - 0.06, 0.075, 0.11) < 0 ? 'ink' : iris && 'iris'; }
  return extra ? extra.draw(x, v, ax, m) : undefined;
});
const manecornblue = manecornEye('#48a4f0', undefined, '#1c4ca0');
const manecorndark = manecornEye('#6c5478');
const manecornglint = manecornEye('#7c2c28');
const manecornimp = manecornEye('#ec5c20');
const manecornskull = manecornEye('#c8c030', {
  paints: { yellow: '#f0d818', orange: '#f08424', violet: '#8c2c9c', pink: '#ec4ca4', cyan: '#34c0cc' },
  draw(x, v, ax, m) {
    if (m === 'hair') { const k = (floor((x - v * 0.4) * 11) + 50) % 6; return k === 1 ? 'cyan' : k === 4 ? 'pink' : k === 0 && x > 0.5 ? 'yellow' : undefined; }
    if (m !== 'body' && m !== 'muzzle') return;
    const r = hypot(x, v + 0.12), a = atan2(v + 0.12, x);
    if (r > 0.17 && r < 0.38 && v > -0.16) return cos(a * 10) > 0.55 ? 'orange' : cos(a * 10) < -0.75 ? 'violet' : undefined;
    for (const [p, q] of [[0.08, -0.46], [0.21, -0.42], [0.1, -0.6]]) if (hypot(ax - p, v - q) < 0.05) return 'orange';
    for (const [p, q, t] of [[0.5, -0.34, 0.4], [0.54, -0.5, 0], [0.46, -0.67, -0.4]]) { const u = (ax - p) * cos(t) + (v - q) * sin(t), w = (v - q) * cos(t) - (ax - p) * sin(t); if (disc(u, w, 0.2, 0.065) < 0) return 'yellow'; }
    const e = hypot((ax - 0.61) * 1.1, (v - 0.09) * 0.85);
    if (e < 0.27 && m === 'body') return 'pink';
  },
});

const garbo4Eyes = [[-0.6, 0.03, 0.1], [0.6, 0.03, 0.1]], garbo4Third = [[0, 0.46, 0.09]];
const garbo4Art = (side, third, more = {}, draw) => face({ side, third, ...more }, (x, v, ax, m) => (m === 'eye' && ax > 0.3 && garboCross(x, v, garbo4Eyes) ? 'side' : (m === 'eye' || m === 'third') && ax < 0.3 && garboCross(x, v, garbo4Third) ? 'third' : draw && draw(x, v, ax, m)), -0.6);
const garbo4derpy = garbo4Art('#1c1a1e', '#1c1a1e', { stripe: '#1c1c22' }, (x, v, ax, m) => {
  if (m === 'mask' && disc(ax - 0.5, v - 0.33, 0.2, 0.08) < 0) return 'stripe';
  if (m === 'body' && min(disc(ax - 0.12, v - 0.76, 0.03, 0.1), line(ax, v, 0.32, 0.82, 0.42, 0.7, 0.05)) < 0) return 'stripe';
});
const garbo4melon = garbo4Art('#28242a', '#48b48c');
const garbo4acid = garbo4Art('#ec2880', '#c8e820');
const garbo4honey = garbo4Art('#c42c2c', '#c4c0c0');
const garbo4clout = garbo4Art('#54466c', '#ec4c80');

const garblankEyes = [[-0.51, -0.16, 0.095], [0.51, -0.16, 0.095]], garblankThird = [[0, 0.28, 0.1]];
const garblankArt = (side, third, more = {}, draw) => ({ paints: { side, third, ...more }, mark(x, y, z, m) {
  if (z > 1 && (m === 'eye' || m === 'third')) { if (garboCross(x, y, garblankEyes)) return 'side'; if (garboCross(x, y, garblankThird)) return 'third'; }
  return draw && draw(x, y, z, m);
} });
const garblankacid = garblankArt('#ec2880', '#d8ec30');
const garblankderpy = garblankArt('#1c1a1e', '#1c2a3c', { stripe: '#1c1c22' }, (x, y, z, m) => {
  if (m === 'mask' && disc(abs(x) - 0.46, y - 0.13, 0.18, 0.06) < 0) return 'stripe';
  if ((m === 'body' || m === 'cheek') && z < 1 && abs(x) > 0.7 && sin((z * 1.2 + y * 0.9) * 9 + 3 * noise(y * 3, z * 3, 1, 4)) > 0.62) return 'stripe';
});
const garblankotg = garblankArt('#6c6460', '#3c3834', { patch: '#8c7e76' }, (x, y, z, m) => {
  if (m === 'body' && (z > 0.95 ? disc(x - 0.5, y - 0.3, 0.16, 0.12) < 0 : abs(x) > 0.7 && y > 0 && sin((z - 0.5 * y) * 8 + 4 * noise(y * 2, z * 2, 1, 9)) > 0.5)) return 'patch';
});
const garblankatom = garblankArt('#5c5440', '#8c8030');
const garblankbus = garblankArt('#28241f', '#2c2420', { patch: '#6c5044' }, (x, y, z, m) => {
  if (m !== 'body') return;
  if (z > 0.95 ? disc(x - 0.2, y - 0.5, 0.42, 0.2) < 0 : abs(x) > 0.7 && y > -0.3 && sin((z + 0.4 * y) * 9 + 4 * noise(y * 2, z * 2, 1, 6)) > 0.45) return 'patch';
});

const fvccboi2Drip = (x, v) => min(disc(x, v + 0.62, 0.42, 0.13), line(x, v, -0.36, -0.6, -0.4, -0.86, 0.05), line(x, v, 0.4, -0.5, 0.44, -0.78, 0.05), line(x, v, 0.1, -0.68, 0.12, -0.78, 0.06));
const fvccboi2slime = face({ slime: '#6cf084' }, (x, v, ax, m) => (m === 'body' && fvccboi2Drip(x, v) < 0 ? 'slime' : undefined));
const fvccboi2eva = face({ slime: '#58e030', blood: '#a83c34' }, (x, v, ax, m) => {
  if ((m === 'body' || m === 'drip') && min(disc(x - 0.06, v + 0.58, 0.24, 0.12), line(x, v, 0.05, -0.62, 0.08, -0.92, 0.06)) < 0) return 'slime';
  if (m === 'lens' && ax > 0.6 && noise(x * 9, v * 9, 1, 3) > 0.6) return 'blood';
});
const fvccboi2check = face({ black: '#1c1b1f', white: '#eeeeec' }, (x, v, ax, m) => (m === 'lens' || m === 'pupil' ? ((floor(x / 0.115 + 50) + floor(v / 0.115 + 50.4)) % 2 ? 'black' : 'white') : undefined));
const fvccboi2grape = face({ slime: '#cc30b8', white: '#dcecc8' }, (x, v, ax, m) => ((m === 'body' || m === 'drip') && min(disc(x - 0.02, v + 0.62, 0.24, 0.12), line(x, v, 0, -0.66, 0.04, -0.9, 0.065)) < 0 ? 'slime' : m === 'pupil' && hypot(ax - 0.41, v - 0.11) < 0.035 ? 'white' : undefined));
const fvccboi2choc = face({ choc: '#6c3c28', lid: '#4c2820' }, (x, v, ax, m) => {
  if (m === 'body' && min(disc(x, v + 0.62, 0.4, 0.14), line(x, v, -0.24, -0.7, -0.26, -0.92, 0.055), line(x, v, 0.0, -0.7, 0.0, -0.84, 0.05), line(x, v, 0.2, -0.7, 0.22, -0.96, 0.055)) < 0) return 'choc';
  if ((m === 'lens' || m === 'pupil') && abs(v - 0.1) < 0.055) return 'lid';
});

const typebeast3Pupil = (paint) => face({ pupil: paint }, (x, v, ax, m) => (m === 'eye' && min(hypot(x + 0.03, v - 0.48) - 0.075, hypot(x + 0.52, v - 0.1) - 0.08, hypot(x - 0.46, v - 0.17) - 0.08) < 0 ? 'pupil' : undefined));
const typebeast3look = typebeast3Pupil('#1a191d');
const typebeast3teal = typebeast3Pupil('#2ca0a4');
const typebeast3chin = face({ white: '#f1ede4' }, (x, v, ax, m) => (m === 'body' || m === 'lip') && v < -0.82 && v > -1.12 + 0.62 * ax ? 'white' : undefined);
const typebeast3swirl = face({ pale: '#f8dcd8', red: '#d42c3c' }, (x, v, ax, m) => {
  if (m === 'eye') { const a = ax < 0.25 ? 0 : 0.51, b = ax < 0.25 ? 0.45 : 0.15, r = hypot(ax - a, v - b); return sin(r * 62 - atan2(v - b, ax - a)) > 0.1 ? 'pale' : undefined; }
  if (m === 'body' && line(ax, v, 0.8, 0.02, 0.92, -0.1, 0.05) < 0) return 'red';
});

const garbo2Eyes = [[-0.62, 0.2, 0.085], [0.62, 0.2, 0.085]], garbo2Third = [[0, 0.54, 0.075]];
const garbo2Art = (side, third, back, spot) => face({ side, third, ...(back && { back }) }, (x, v, ax, m, a, b, c) => (m === 'eye' && garboCross(x, v, garbo2Eyes) ? 'side' : m === 'third' && garboCross(x, v, garbo2Third) ? 'third' : m === 'body' && spot && spot(x, b, c) ? 'back' : undefined), -3);
const garbo2black = garbo2Art('#1c1a1e', '#1c1a1e');
const garbo2red = garbo2Art('#1c1a1e', '#1c1a1e', '#c82438', (x, y, z) => y > 0.52 + 0.07 * sin(x * 13));
const garbo2spots = garbo2Art('#1c1a1e', '#1c1a1e', '#22283c', (x, y, z) => (z > 0.95 ? disc(x + 0.12, y - 0.55, 0.24, 0.1) < 0 : abs(x) > 0.8 && y > 0 && hypot(y - 0.45, z - 0.5) < 0.17));
const garbo2mint = garbo2Art('#1c1a1e', '#f0a0b4');

// Grimey as Fuck: Grimace Cubed (MX). White eyes ringed in red.
const grimacefakira = { paints: { red: '#dc2838' }, mark(x, y, z, m) { return m === 'eye' && abs(hypot((abs(x) - 0.45) / 0.85, y - 0.0) - 0.13) < 0.045 ? 'red' : undefined; } };

// Lo-Ki Caps: KaiBuu
const kaibuupika = face({ red: '#e02420', ink: '#1c1a1c' }, (x, v, ax) => (disc(ax - 0.72, v + 0.1, 0.125) < 0 ? 'red' : disc(x, v + 0.05, 0.09, 0.075) < 0 ? 'ink' : undefined));
const kaibuurai = face({ sun: '#fbc632', ink: '#1c1a1c' }, (x, v, ax) => (disc(ax - 0.7, v + 0.1, 0.19) < 0 ? 'sun' : disc(x, v + 0.05, 0.1, 0.08) < 0 ? 'ink' : undefined));
const kaibuuflag = face({ red: { c: '#d8505a', flake: '#ffe6c0', density: 0.12 }, blue: { c: '#3c9cc4', flake: '#d8f4ff', density: 0.3 }, dark: '#2c5c84' }, (x, v, ax, m) => {
  if (m === 'mouth' || m === 'tongue' || m === 'eye') return;
  const w = 0.12 * noise(x * 5, v * 5, 1, 4), r = hypot(x * 0.95, v - 0.12) + w;
  if (disc(x, v - 0.02, 0.16, 0.1) + w < 0.03) return 'dark';
  if (min(disc(ax - 0.34, v - 0.12, 0.22, 0.17), disc(x, v - 0.44, 0.24, 0.16)) + w < 0.03) return 'red';
  if (r > 0.62 && r < 0.98 && v < 0.9) return 'blue';
});
const kaibuuorc = face({ red: '#e8432c', bone: '#f0eee6' }, (x, v, ax, m) => {
  if (m === 'mouth') return ax > 0.3 ? 'bone' : undefined;
  if (m !== 'tongue' && min(line(ax, v, 0.6, -0.06, 0.72, 0.1, 0.055), line(ax, v, 0.72, -0.18, 0.86, -0.04, 0.055)) < 0) return 'red';
});

// Lo-Ki Caps: Sushi the Sluggo
const sushislime = { paints: { ink: '#16201a', dusk: '#1f4a22' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'blaze' && m !== 'nose') return;
  const v = V(y, z), r = disc(x, v - 0.36, 0.62, 0.62), g = noise(x * 16, y * 16, z * 16, 3);
  return r < -0.1 + 0.2 * noise(x * 4, y * 4, z * 4, 7) ? 'dusk' : r < 0.45 && g > 0.76 ? 'ink' : undefined;
} };

// Lo-Ki Caps: SonBuu
const sonbuurai = face({ sun: '#fcc82e', ink: '#1b191c', white: '#f6f4ee' }, (x, v, ax, m) => {
  if (m === 'eye') return disc(ax - 0.38, v - 0.16, 0.055) < 0 ? 'white' : undefined;
  if (disc(ax - 0.66, v + 0.1, 0.15) < 0) return 'sun';
  if (disc(x, v + 0.08, 0.09, 0.12) < 0) return 'ink';
});
const sonbuujoker = face({ pink: '#f29ac0', mint: '#6cc8a8', gold: '#f0a42a' }, (x, v, ax, m) => {
  if (m === 'eye') return disc(ax - 0.38, v - 0.14, 0.08) < 0 ? 'gold' : undefined;
  const a = x + 0.56, b = v + 0.14, r = hypot(a, b);
  if (r < 0.1 + 0.05 * cos(atan2(b, a) * 5 - 1.6)) return 'pink';
  if (min(disc(x - 0.6, v + 0.17, 0.07, 0.07), poly(x - 0.6, v + 0.02, [-0.055, -0.12, 0, 0.04, 0.055, -0.12])) < 0) return 'mint';
});
const sonbuuorc = face({ red: '#d8482c', bone: '#f0eee6' }, (x, v, ax, m) => {
  if (m === 'eye') return;
  if (min(line(ax, v, 0.54, -0.1, 0.8, 0.04, 0.05), line(ax, v, 0.56, -0.26, 0.8, -0.14, 0.05)) < 0) return 'red';
  if (line(ax, v, 0.21, -0.38, 0.23, -0.26, 0.05) < 0) return 'bone';
});
const sonbuudots = face({ white: '#e8e6e4' }, (x, v) => (min(disc(x - 0.02, v - 0.86, 0.15), disc(x - 0.74, v - 0.08, 0.11), disc(x + 0.62, v + 0.16, 0.1)) < 0 ? 'white' : undefined), -0.2);
const sonbuuglow = face({ red: '#a8281e' }, (x, v, ax, m) => (m === 'eye' && disc(ax - 0.38, v - 0.14, 0.075) < 0 ? 'red' : undefined));

// Lo-Ki Caps: KiBuu V2
const kibuu2tears = face({ ink: '#17161a' }, (x, v, ax, m) => (m !== 'eye' && m !== 'tongue' && line(ax - 0.05 * sin(v * 5 + 1), v, 0.52, 0.02, 0.72, -1.2, 0.06) < 0 ? 'ink' : undefined));

// Lo-Ki Caps: SkullCap. Spots are balls in a loose grid that the cap cuts through, so no two are the same size.
const skullcapSpots = (x, y, z, k, a) => {
  const X = x * k, Y = y * k, Z = z * k, p = floor(X), q = floor(Y), r = floor(Z);
  let d = 9;
  for (let i = p - 1; i <= p + 1; i++) for (let j = q - 1; j <= q + 1; j++) for (let l = r - 1; l <= r + 1; l++) {
    const h = noise(i * 5.7, j * 3.9, l * 4.3, 3), g = noise(i * 3.1, j * 7.3, l * 2.7, 8), f = noise(i * 6.1, j * 2.9, l * 8.3, 5);
    d = min(d, hypot(X - i - h, Y - j - g, Z - l - f) - a);
  }
  return d;
};
const skullcapfly = { paints: { white: '#f6f2ea' }, mark(x, y, z, m) { return m === 'body' && skullcapSpots(x, y, z, 4.2, 0.33) < 0 ? 'white' : undefined; } };
const skullcapash = { paints: { ink: '#1a191b' }, mark(x, y, z, m) { return m === 'body' && skullcapSpots(x, y, z, 4.6, 0.36) < 0 ? 'ink' : undefined; } };
const skullcapgoom = face({ bone: '#f6f2ea', brow: '#26303c' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (poly(ax, v, [0.2, -0.5, 0.42, -0.5, 0.36, -0.2, 0.26, -0.18]) < 0.02) return 'bone';
  if (stroke(ax, v, [0.22, 0.5, 0.42, 0.62, 0.68, 0.54], 0.055) < 0) return 'brow';
});
const skullcaptiger = { paints: { ink: '#2a2220' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), ax = abs(x), w = 0.02 * sin(v * 17);
  if (max(ax - 0.05 - w, 0.12 - v) < 0) return 'ink';
  if (min(line(ax, v, 0.2, 0.72, 0.28, 1.0, 0.035), line(ax, v, 0.42, 0.62, 0.6, 0.86, 0.035), line(ax, v, 0.74, 0.44, 0.96, 0.56, 0.035), line(ax, v, 0.78, 0.2, 0.98, 0.26, 0.03), line(ax, v, 0.56, -0.12, 0.7, -0.24, 0.03), line(ax, v, 0.24, -0.16, 0.2, -0.28, 0.03)) < w) return 'ink';
} };
const skullcapcake = { paints: { white: '#f6eef0', red: '#c4182c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z);
  if (v < 0.5 && abs(x) < 0.74) return;
  if (skullcapSpots(x, y, z, 2.8, 0.4) < 0) return 'white';
  if (skullcapSpots(x + 5.3, y, z, 2.6, 0.42) < 0) return 'red';
} };

// Lo-Ki Caps: Potion
const potionGear = (a, b, r, n) => { const t = atan2(b, a), d = hypot(a, b); return max(d - r * (1 + 0.1 * (sin(t * n) > 0 ? 1 : -1)), min(r * 0.62 - d, 9) > 0 && d > r * 0.24 && abs(sin(t * 2.5)) > 0.36 ? 0.01 : -1); };
const potiongears = { paints: { brass: { c: '#d4c068', metal: true }, dull: { c: '#7c6c28', metal: true } }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.7) return;
  if (potionGear(x + 0.06, y - 0.28, 0.27, 11) < 0 || potionGear(x - 0.34, y + 0.18, 0.31, 18) < 0) return 'brass';
  if (potionGear(x + 0.24, y + 0.26, 0.27, 14) < 0) return 'dull';
} };
const POTION_HEARTS = [[-0.02, 0.34, 0], [0.42, 0.36, 1], [-0.5, 0.3, 2], [0.72, 0.12, 2], [0.18, 0.08, 3], [-0.28, 0.04, 2], [0.44, -0.12, 0], [-0.08, -0.2, 1], [-0.58, -0.22, 3], [0.22, -0.42, 2], [0.66, -0.44, 1], [-0.34, -0.5, 1]];
const potionhearts = { paints: { lime: '#e2ee9a', blue: '#8a86c8', violet: '#8c3c9c', peach: '#f4b48c' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.7) return;
  for (const [a, b, c] of POTION_HEARTS) { const p = abs(x - a), q = y - b; if (min(disc(p - 0.055, q - 0.03, 0.07), poly(p, q, [0, 0.02, 0.12, 0.02, 0, -0.13, -0.05, 0.02])) < 0) return ['lime', 'blue', 'violet', 'peach'][c]; }
} };

// Lo-Ki Caps: ScreenCap. Pictures are drawn on the glass, X and Y from -1 to 1.
const screencapPicture = (paints, draw, rest) => ({ paints, mark(x, y, z, m) { return m === 'screen' ? draw(x / 0.55, (y - 0.05) / 0.55, abs(x) / 0.55) : rest?.(x, y, z, m); } });
const screencapmoth = screencapPicture({ wing: '#d8b84c', pale: '#f0e2a0', ink: '#3a2a28', spot: '#fcdc48' }, (X, Y, A) => {
  if (line(X, Y, 0, -0.42, 0, 0.3, 0.07) < 0 || line(A, Y, 0.02, 0.3, 0.16, 0.62, 0.05) < 0) return 'ink';
  if (disc(A - 0.46, Y - 0.32, 0.1, 0.17) < 0) return 'pale';
  const d = min(poly(A, Y, [0.08, 0.1, 0.3, 0.62, 0.78, 0.74, 0.8, 0.2, 0.5, -0.12]) - 0.05, disc(A - 0.27, Y + 0.44, 0.2, 0.32));
  return d < 0 ? 'wing' : d < 0.08 ? 'ink' : undefined;
}, (x, y, z, m) => (m === 'body' && noise(x * 5, y * 5, z * 5, 6) > 0.66 ? 'spot' : undefined));
const screencapfloat = screencapPicture({ red: '#dc4428', dark: '#a02a1c', white: '#f6e6dc', string: '#8a8488' }, (X, Y) => {
  if (disc(X - 0.0, Y - 0.56, 0.1, 0.08) < 0 || disc(X - 0.38, Y - 0.1, 0.05, 0.13) < 0) return 'white';
  if (disc(X - 0.06, Y - 0.22, 0.56, 0.64) < 0) return hypot(X + 0.05, Y - 0.35) > 0.55 ? 'dark' : 'red';
  if (poly(X - 0.06, Y, [-0.09, -0.48, 0.09, -0.48, 0, -0.32]) < 0) return 'dark';
  if (line(X, Y, 0.06, -0.46, 0.04, -0.95, 0.03) < 0) return 'string';
});
const screencapwaaa = screencapPicture({ ink: '#2a3050', gape: '#6e3f42', tongue: '#e2a488', dot: '#3c4694' }, (X, Y, A) => {
  if (stroke(A, Y, [0.62, 0.72, 0.36, 0.56, 0.66, 0.46], 0.05) < 0) return 'ink';
  const d = max(disc(X, Y - 0.24, 0.6, 0.98), Y - 0.24);
  if (d < 0) return d > -0.07 ? 'ink' : disc(X, Y + 0.62, 0.42, 0.34) < 0 ? 'tongue' : 'gape';
  if (min(line(X, Y, 0.62, -0.3, 0.84, 0.0, 0.035), line(X, Y, 0.62, -0.56, 0.88, -0.24, 0.035)) < 0) return 'ink';
}, (x, y, z, m) => (m === 'body' && noise(x * 3.4, y * 3.4, z * 3.4, 2) > 0.68 ? 'dot' : undefined));
const screencaphell = screencapPicture({ fire: '#f08a3c', fur: '#c8321c', dark: '#5a120e', night: '#20100f', white: '#f8f2ea', nose: '#f59a62' }, (X, Y, A) => {
  if (disc(A - 0.21, Y - 0.32, 0.075) < 0) return 'night';
  if (disc(A - 0.21, Y - 0.32, 0.21, 0.19) < 0) return 'white';
  if (disc(X, Y - 0.06, 0.18, 0.13) < 0) return 'nose';
  if (rect(X, Y + 0.18 + 0.1 * X * X, 0.5, 0.1, 0.08) < 0) return 'night';
  const w = 0.16 * noise(X * 5, Y * 5, 1, 3), r = disc(X, Y + 0.12, 0.84, 0.84) + w;
  return r < -0.02 ? (noise(X * 4, Y * 4, 2, 9) > 0.58 || Y > 0.52 ? 'dark' : 'fur') : Y > 0.3 ? 'night' : 'fire';
});
const screencapmouse = screencapPicture({ fur: '#cc7a36', pale: '#f0b684', ink: '#2a1c18', white: '#fbf7f0', red: '#a83028' }, (X, Y, A) => {
  if (disc(A - 0.17, Y - 0.04, 0.05, 0.08) < 0 || disc(X, Y + 0.2, 0.1, 0.07) < 0) return 'ink';
  if (disc(A - 0.2, Y - 0.08, 0.13, 0.17) < 0) return 'white';
  if (stroke(A, Y, [0.12, 0.42, 0.28, 0.48, 0.38, 0.4], 0.035) < 0) return 'ink';
  if (max(disc(X, Y + 0.4, 0.2, 0.18), Y + 0.4) < 0) return 'red';
  if (disc(X, Y + 0.36, 0.38, 0.22) < 0) return 'pale';
  if (disc(A - 0.66, Y - 0.56, 0.2, 0.26) < 0 && disc(X, Y + 0.06, 0.5, 0.62) > 0.08) return 'pale';
  const d = min(disc(X, Y + 0.08, 0.5, 0.62), disc(A - 0.3, Y + 0.24, 0.36, 0.34), disc(A - 0.64, Y - 0.54, 0.32, 0.4), disc(A - 0.5, Y + 0.92, 0.42, 0.2));
  return d < 0 ? (d > -0.06 ? 'ink' : 'fur') : undefined;
});

// --- Purr: every cat has its own coat.
const purrGlint = (ax, v) => min(disc(ax - 0.3, v - 0.42, 0.075), disc(ax - 0.38, v - 0.26, 0.04)) < 0;
const purrHeart = (u, w, k) => min(hypot(abs(u) / k - 0.45, w / k - 0.3) - 0.5, abs(u) / k * 0.75 + abs(w / k + 0.15) * 0.75 - 0.62) < 0;

const purrhearts = { paints: { glint: '#ffffff', rose: '#e0487c', red: '#d8202c' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x), n = N(y, z);
  if (m === 'eye') return purrGlint(ax, v) ? 'glint' : undefined;
  if (m === 'muzzle') return min(disc(ax - 0.2, v + 0.26, 0.045), disc(ax - 0.34, v + 0.2, 0.045), disc(ax - 0.32, v + 0.35, 0.045)) < 0 ? 'rose' : undefined;
  if (m !== 'body') return;
  if (n > 0.2 && ax < 0.9) return poly(ax, v, [0, 0.52, 0.1, 0.62, 0.22, 0.86, 0.12, 0.82, 0.04, 0.88, 0, 0.84]) < 0 ? 'rose' : undefined;
  if (ax > 0.85 && (purrHeart(y + 0.3, z - 0.55, 0.17) || purrHeart(y - 0.35, z - 0.95, 0.17) || purrHeart(y - 0.45, z - 0.35, 0.17))) return 'red';
} };

const purrlolly = { paints: { ink: '#1e1c24', pad: '#ec7ca4', glint: '#e8ecf4' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x), n = N(y, z);
  if (m === 'eye') return disc(ax - 0.3, v - 0.42, 0.05) < 0 ? 'glint' : undefined;
  if (m === 'paw') return z < 0.2 && y < -1.1 && ax > 0.32 && ax < 0.52 ? 'pad' : undefined;
  if (m !== 'body') return;
  if (n > 0.1 && ax < 0.88) {
    if (v > 0.78 && ax > 0.5) return 'ink';
    if (line(ax, v, 0.16, 0.55, 0.52, 0.66, 0.055) < 0) return 'ink';
    if (min(line(x, v, -0.14, 0.72, -0.18, 0.92, 0.035), line(x, v, 0, 0.7, 0, 0.94, 0.035), line(x, v, 0.14, 0.72, 0.18, 0.92, 0.035)) < 0) return 'ink';
    return;
  }
  const s = y + 0.5 - 0.35 * (z - 0.6);
  if (ax > 0.85 && z > 0.3 && z < 1.05 && (abs(s) < 0.09 || abs(s - 0.42) < 0.09 || abs(s - 0.84) < 0.09)) return 'ink';
} };

const purrpunchy = { paints: { ink: '#23263a', iris: '#d8d83c', lid: '#5060c8', glint: '#e8ecf4' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x), n = N(y, z);
  if (m === 'eye') { const r = hypot(ax - 0.33, v - 0.33); return v > 0.42 ? 'lid' : r > 0.13 ? 'iris' : disc(ax - 0.31, v - 0.36, 0.035) < 0 ? 'glint' : undefined; }
  if (m === 'muzzle' || m === 'body') if (n > 0.2 && ax < 0.86) {
    if (v > 0.2 + 0.03 * sin(ax * 9)) return 'ink';
    if (min(line(ax, v, 0.32, -0.12, 0.52, -0.08, 0.026), line(ax, v, 0.32, -0.24, 0.52, -0.24, 0.026), line(ax, v, 0.3, -0.36, 0.5, -0.4, 0.026)) < 0) return 'ink';
  } else if (m === 'body' && n > -0.3 && v > 0.3) return 'ink';
} };

const purrtangy = { paints: { ink: '#1c1c24', leaf: '#48b890', vein: '#d4f0dc', dot: '#fcc48c' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (N(y, z) < 0.1) return;
  if (m === 'eye') return disc(ax - 0.27, v - 0.35, 0.1, 0.12) < 0 ? 'ink' : undefined;
  if (m !== 'body' && m !== 'muzzle') return;
  const l = disc(x, v - 0.74, 0.24, 0.17) + 0.03 * cos(atan2(v - 0.74, x) * 8);
  if (l < 0) return min(abs(v - 0.74 - 0.3 * x), max(abs(abs(x) - 0.1) - 0.01, abs(v - 0.74) - 0.1)) < 0.024 ? 'vein' : 'leaf';
  for (const [a, b] of [[0.62, 0.32], [0.7, 0.08], [0.5, 0.02], [0.66, -0.16], [0.4, -0.14], [0.24, -0.34], [0.38, -0.36], [0.14, 0.42], [0.72, 0.5]]) if (disc(ax - a, v - b, 0.045) < 0) return 'dot';
} };

const purreva = { paints: { glint: '#ffffff', green: '#38d458', amber: '#e87828' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x), n = N(y, z);
  if (n < 0.1) return;
  if (m === 'eye') return purrGlint(ax, v) ? 'glint' : undefined;
  if (m === 'muzzle') return min(disc(ax - 0.2, v + 0.24, 0.04), disc(ax - 0.33, v + 0.2, 0.04), disc(ax - 0.29, v + 0.34, 0.04)) < 0 ? 'amber' : undefined;
  if (m !== 'body') return;
  if (poly(ax, v, [0.36, 0.66, 0.8, 0.54, 0.86, 1.1, 0.7, 1.1]) < 0 && ax < 0.86) return 'green';
  if (min(line(ax, v, 0.46, 0.06, 0.7, 0.1, 0.03), line(ax, v, 0.48, -0.06, 0.7, -0.05, 0.03)) < 0) return 'green';
  if (disc(x, v + 0.7, 0.17, 0.11) < 0) return 'green';
} };

// --- Majin Blank: two-part casts and spatters.
const majinflag = { paints: { red: '#dc4858', rose: '#e4a0b4', blood: '#c82840', frost: '#a4d4e0' }, mark(x, y, z, m) {
  const w = noise(x * 4, y * 4, 1, 8);
  if (m === 'mark') return w > 0.55 ? 'blood' : undefined;
  if (m !== 'top') return;
  const r = hypot(x * 1.1, y + 0.14) + 0.3 * (w - 0.5);
  return r < 0.26 ? 'red' : r < 0.42 ? 'rose' : r < 0.52 ? 'frost' : undefined;
} };
const majinamber = { paints: { sun: '#fcd420' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  return min(disc(x + 0.5, y - 0.2, 0.14, 0.2), disc(x + 0.06, y - 0.62, 0.13, 0.1), disc(x - 0.5, y - 0.26, 0.12, 0.13), disc(x + 0.22, y + 0.3, 0.16, 0.13), disc(x - 0.2, y + 0.54, 0.17, 0.12)) + 0.08 * (noise(x * 7, y * 7, 1, 3) - 0.5) < 0 ? 'sun' : undefined;
} };
const majinskull = { paints: { sky: '#28b8ea', lime: '#a8d818' }, mark(x, y, z, m) {
  if (m === 'body' && z > 0.68 + 0.05 * sin(x * 7 + y * 5)) return 'sky';
  if (m === 'top' && min(disc(x + 0.64, y + 0.6, 0.16, 0.2), disc(x - 0.6, y - 0.6, 0.2, 0.12), disc(x + 0.56, y - 0.6, 0.18, 0.1), disc(x - 0.6, y + 0.5, 0.09, 0.14), disc(x + 0.52, y - 0.24, 0.07)) + 0.06 * (noise(x * 8, y * 8, 1, 3) - 0.5) < 0) return 'lime';
} };
const majincrust = { paints: { crust: '#34343a', ember: '#8c2418' }, mark(x, y, z, m) {
  const w = noise(x * 3.2, y * 3.2, z * 1.5, 11);
  if (m === 'mark') return noise(x * 6, y * 6, 1, 2) > 0.62 ? 'ember' : undefined;
  if (m === 'body' && z > 1.16 - 0.62 * w) return 'crust';
} };

// --- Duality: blood thrown over both halves.
const dualityblood = { paints: { blood: '#c01828', stain: '#6c1c28' }, mark(x, y, z, m) {
  if (m === 'yin') return noise(x * 5 + y * 3, y * 6 - x * 3, z, 4) > 0.66 || noise(x * 13, y * 13, z * 13, 9) > 0.76 ? 'blood' : undefined;
  const [u, w] = flat(x, y, z), i = floor(u * 4), j = floor(w * 4), a = noise(i * 5.1, j * 3.3, 1, 5), b = noise(i * 2.7, j * 7.9, 2, 5);
  return hypot(u * 4 - i - 0.3 - 0.4 * a, w * 4 - j - 0.3 - 0.4 * b) < 0.32 * b + 0.12 && a > 0.36 ? 'stain' : undefined;
} };

// --- Reaper V2: the white block has a black seam round its foot.
const reaperseam = { paints: { seam: '#1c1c20' }, mark(x, y, z, m) { return m === 'body' && z > 0.2 && z < 0.29 ? 'seam' : undefined; } };

// --- Ribbit: spots across the back.
const ribbitSpots = (rows, name) => (x, y, z, m) => { if (m !== 'body' || z < 0.55) return; for (const [a, b, p, q, t] of rows) { const u = x - a, w = y - b, c = cos(t), s = sin(t); if (disc(u * c + w * s, w * c - u * s, p, q) + 0.04 * (noise(x * 9, y * 9, 1, 3) - 0.5) < 0) return name; } };
const ribbitdart = { paints: { ink: '#1a1a24' }, mark: ribbitSpots([[-0.42, -0.08, 0.15, 0.24, 0.2], [0.42, -0.06, 0.15, 0.22, -0.2], [0, 0.02, 0.09, 0.14, 0], [-0.16, 0.3, 0.1, 0.16, 0.5], [0.2, 0.28, 0.1, 0.15, -0.4], [0, 0.6, 0.15, 0.1, 0.1], [-0.36, 0.62, 0.1, 0.13, 0.6], [0.36, 0.64, 0.1, 0.14, -0.6], [-0.56, 0.32, 0.08, 0.14, 0.1], [0.58, 0.3, 0.09, 0.14, -0.1], [0.14, -0.28, 0.07, 0.08, 0], [-0.12, -0.34, 0.06, 0.08, 0], [0.7, -0.1, 0.07, 0.1, 0], [0.76, 0.56, 0.09, 0.12, 0], [-0.72, 0.0, 0.07, 0.1, 0], [0.1, 0.84, 0.12, 0.07, 0]], 'ink') };
const ribbitgalactus = { paints: { slime: '#a4c42c' }, mark: ribbitSpots([[-0.16, 0.08, 0.12, 0.09, 0.3], [0.14, 0.02, 0.08, 0.11, 0], [0.3, 0.3, 0.09, 0.1, 0.4], [-0.02, 0.36, 0.09, 0.12, -0.3], [-0.34, 0.4, 0.09, 0.11, 0], [0.12, 0.62, 0.1, 0.08, 0], [0.46, 0.56, 0.09, 0.09, 0], [-0.24, 0.7, 0.1, 0.08, 0.2], [0.58, 0.16, 0.08, 0.1, 0], [-0.58, 0.16, 0.07, 0.1, 0], [0.4, 0.06, 0.07, 0.07, 0], [0.66, 0.38, 0.06, 0.08, 0]], 'slime') };
const ribbithighc = { paints: { ink: '#241a1a' }, mark: ribbitSpots([[-0.18, 0.12, 0.09, 0.07, 0.3], [0.14, 0.06, 0.07, 0.1, 0.4], [0.02, 0.34, 0.11, 0.08, -0.5], [-0.32, 0.4, 0.09, 0.08, 0], [0.34, 0.3, 0.07, 0.12, 0.5], [0.18, 0.56, 0.1, 0.07, 0], [-0.1, 0.66, 0.09, 0.07, 0.2], [0.5, 0.5, 0.09, 0.09, 0], [0.56, 0.12, 0.07, 0.1, 0], [-0.54, 0.16, 0.07, 0.09, 0]], 'ink') };

// --- Zombro II: he has just eaten.
const zombrofresh = face({ blood: '#b41420' }, (x, v, ax, m) => {
  if (m === 'tooth') return noise(x * 9, v * 9, 1, 6) > 0.64 ? 'blood' : undefined;
  if (m !== 'body' && m !== 'gum') return;
  if (v < -0.26 + 0.34 * (noise(x * 5, v * 5, 1, 2) - 0.5) - 0.5 * ax * ax && ax < 0.66) return 'blood';
  return min(disc(x + 0.56, v + 0.3, 0.07), disc(x + 0.68, v + 0.5, 0.06), disc(x + 0.52, v + 0.08, 0.04), disc(x - 0.6, v + 0.26, 0.05), disc(x - 0.46, v + 0.02, 0.035)) < 0 ? 'blood' : undefined;
});

// --- Smooth Blanks: a coral blob inside, the maker's fist on the front, a stencilled skull on the top.
const blazeredblob = { paints: { coral: { c: '#fa4c74', flake: '#fcc4d4', density: 0.12 } }, mark(x, y, z) {
  if (z < 0.62 || abs(x) > 0.9) return;
  return min(disc(x + 0.02, y - 0.34, 0.24, 0.3), disc(x + 0.12, y + 0.06, 0.22, 0.3), disc(x - 0.02, y + 0.46, 0.18, 0.36)) + 0.12 * (noise(x * 5, y * 5, 1, 4) - 0.5) < 0 ? 'coral' : undefined;
} };
const broFist = [[-0.24, 0.12, -0.16, 0.2, -0.08, 0.2, -0.1, 0.02, -0.22, -0.02, -0.24, 0.12], [-0.08, 0.2, 0.04, 0.22, 0.03, 0.04, -0.1, 0.02], [0.04, 0.22, 0.15, 0.18, 0.14, 0.03, 0.03, 0.04], [0.15, 0.18, 0.24, 0.1, 0.22, 0.0, 0.14, 0.03], [-0.22, -0.02, -0.18, -0.12, 0.06, -0.08, 0.22, 0.0], [-0.18, -0.12, -0.12, -0.22, 0.12, -0.22, 0.2, -0.1, 0.22, 0.0]];
const broblankfist = { paints: { line: '#6c9c10' }, mark(x, y, z) { if (y < -0.68 && z < 0.95) for (const p of broFist) if (stroke(x, (z - 0.5) * 1.06, p, 0.022) < 0) return 'line'; } };
const skelekrewface = { paints: { ink: '#1c1b20', bone: '#f2f1f0' }, mark(x, y, z) {
  if (z < 0.98) return;
  const ax = abs(x), w = y - 0.04;
  const eye = disc((ax - 0.27) * 0.96 + (w - 0.12) * -0.28, (w - 0.12) * 0.96 + (ax - 0.27) * 0.28, 0.16, 0.095), nose = poly(ax, w, [0, 0.02, 0.08, -0.14, 0.04, -0.17, 0, -0.13]);
  const gap = min(line(x, w, 0, -0.28, 0, -0.56, 0.035), line(ax, w, 0.15, -0.28, 0.14, -0.54, 0.035));
  const skull = min(disc(x, w - 0.14, 0.52, 0.42), rect(x, w + 0.1, 0.47, 0.18, 0.1), rect(x, w + 0.36, 0.24, 0.24, 0.06));
  return skull < 0 && eye > 0 && nose > 0 && gap > 0 ? 'bone' : 'ink';
} };

// The guards' signs, each a thin outline on the forehead of the mask.
const SOLDIERSIGN = 0.52;
const soldierring = face({ sign: '#c9cbd6' }, (x, v, ax, m) => (m === 'mask' && abs(hypot(x, v - SOLDIERSIGN) - 0.215) < 0.05 ? 'sign' : undefined));
const soldierwave = face({ sign: '#ee5a24' }, (x, v, ax, m) => (m === 'mask' && abs(hypot(x, v - SOLDIERSIGN) - 0.215) < 0.052 ? 'sign' : undefined));
const soldiertriangle = face({ sign: '#2c8ce4' }, (x, v, ax, m) => (m === 'mask' && stroke(x, v, [0, 0.78, -0.26, 0.34, 0.26, 0.34, 0, 0.78], 0.05) < 0 ? 'sign' : undefined));
const soldiersquare = face({ sign: '#c8382e' }, (x, v, ax, m) => (m === 'mask' && abs(max(ax, abs(v - SOLDIERSIGN)) - 0.205) < 0.05 ? 'sign' : undefined));
const soldiercross = face({ sign: '#fbb8b0' }, (x, v, ax, m) => (m === 'mask' && min(line(x, v, -0.23, 0.74, 0.23, 0.3, 0.052), line(x, v, -0.23, 0.3, 0.23, 0.74, 0.052)) < 0 ? 'sign' : undefined));

// A charm against the evil eye, painted on the ball in the hand.
const kloeye = { paints: { ink: '#22242e', sky: '#6cb4f0', white: '#f4f4f4', blue: '#1c54c8' }, mark(x, y, z, m) { if (m !== 'orb') return; const r = hypot(x - 0.0, (y + 0.17) * 0.95); return r < 0.075 ? 'ink' : r < 0.155 ? 'sky' : r < 0.235 ? 'white' : r < 0.315 ? 'blue' : undefined; } };
// Spots on the ball.
const klospots = { paints: { spot: '#b4c43c' }, mark(x, y, z, m) { if (m !== 'orb') return; for (const [a, b, r] of [[0.0, -0.06, 0.07], [0.2, 0.0, 0.05], [-0.14, 0.12, 0.05], [0.1, 0.2, 0.06], [0.24, -0.2, 0.06], [-0.06, -0.26, 0.05], [0.3, 0.14, 0.04], [-0.24, -0.08, 0.04]]) if (hypot(x - a, y - b) < r) return 'spot'; } };

// Banded horns.
const jinxbands = { paints: { white: '#e4e4d8', dark: '#1a1a1e' }, mark(x, y, z, m) {
  if (m === 'lid') return 'dark';
  if (m !== 'horn') return;
  const a = atan2(y + 0.12, abs(x) - 0.4);
  return floor((a + 4) * 4.6) % 2 ? 'white' : undefined;
} };

// Heart-shaped pupils and freckles.
const arthurheart = face({ heart: '#2a1c22', freckle: '#d84a34' }, (x, v, ax, m) => {
  if (m === 'iris' || m === 'ring' || m === 'pupil') { const p = ax - 0.36, q = v - 0.33; if (min(hypot(abs(p) - 0.055, q - 0.035) - 0.062, max(abs(p) + abs(q + 0.02) - 0.115, q - 0.04)) < 0) return 'heart'; return; }
  if (m === 'body' && v < 0.1) for (const [a, b] of [[0.42, 0.02], [0.66, -0.06], [0.5, -0.2], [0.3, -0.28], [0.7, -0.32], [0.44, -0.44], [0.62, -0.55]]) if (hypot(ax - a, v - b) < 0.05) return 'freckle';
});
// Eyes of many colors and a tie dyed like a rainbow.
const arthurrainbow = face({ green: '#a4d83c', pink: '#e89cc8', sky: '#8cc4f0', red: '#e03028', orange: '#f08424', yellow: '#f0dc28', blue: '#2458d8', violet: '#5030b4' }, (x, v, ax, m) => {
  if (m === 'iris') { const a = atan2(v - 0.34, x - 0.36 * (x > 0 ? 1 : -1)); return a > -0.6 && a < 1.3 ? 'green' : a > 1.3 && a < 2.7 ? 'pink' : 'sky'; }
  if (m === 'tie') return x < -0.5 ? 'red' : x < -0.3 ? 'orange' : x < 0 ? 'yellow' : x < 0.42 ? 'blue' : 'violet';
  if (m === 'knot') return 'yellow';
});
const arthurheart1987 = face({ heart: '#1c161c' }, (x, v, ax, m) => { if (m !== 'iris' && m !== 'ring' && m !== 'pupil') return; const p = ax - 0.36, q = v - 0.33; if (min(hypot(abs(p) - 0.055, q - 0.035) - 0.062, max(abs(p) + abs(q + 0.02) - 0.115, q - 0.04)) < 0) return 'heart'; });
const arthurdots = face({ dot: '#c4b43c' }, (x, v, ax, m) => (m === 'tie' && hypot(abs(ax - 0.4) - 0.12, v + 0.8) < 0.055 ? 'dot' : undefined));

// Fur markings of the Cosmo Killer cats: red scars, tabby bars, stripes down from the glass.
const killerscars = face({ red: '#e0402c', ink: '#3c3c46' }, (x, v, ax, m) => {
  if (m === 'inner' && x < 0) return 'red';
  if (m === 'paw' && x > 0 && abs(((x - v * 0.8) * 7) % 1 + 1) % 1 < 0.42 && v > -0.62) return 'red';
  if (m === 'paw' && x < 0 && v < -0.42) return 'ink';
  if (m === 'ruff' && (disc(x + 0.55, v + 0.12, 0.13, 0.08) < 0 || disc(x - 0.62, v + 0.16, 0.1, 0.06) < 0)) return 'red';
});
const killertabby = face({ cream: '#faeed4' }, (x, v, ax, m) => {
  if (m === 'ruff' && ax > 0.32 && abs(((v + 0.34 * ax) * 6.5) % 1 + 1) % 1 < 0.42) return 'cream';
  if (m === 'fur' && ax > 0.3 && abs(((ax * 0.6 + v) * 7) % 1 + 1) % 1 < 0.35) return 'cream';
});
const killerstripes = face({ brown: '#a45c34' }, (x, v, ax, m) => {
  if (m === 'ruff' && abs(ax - 0.42) < 0.06) return 'brown';
  if (m === 'fur' && ax > 0.3 && abs(((ax * 0.6 + v) * 6) % 1 + 1) % 1 < 0.4) return 'brown';
  if (m === 'paw' && abs(((ax - v) * 4.4) % 1 + 1) % 1 < 0.36 && v > -0.66) return 'brown';
});
// Ursa: pale branches over the red glass, and dials floating in the dark one.
const ursabranches = face({ bone: '#dcd0bc' }, (x, v, ax, m) => {
  if (m !== 'lens') return;
  if (v < 0.12 + 0.05 * sin(x * 9) || stroke(ax, v, [0.78, 0.1, 0.5, 0.34, 0.24, 0.42], 0.03) < 0 || stroke(ax, v, [0.62, 0.24, 0.62, 0.52, 0.5, 0.64], 0.025) < 0 || stroke(ax, v, [0.46, 0.36, 0.38, 0.6], 0.022) < 0 || stroke(ax, v, [0.36, 0.1, 0.3, 0.28, 0.12, 0.34], 0.022) < 0) return 'bone';
});
const ursaskog = face({ pale: '#c8ccd2', ink: '#30343c' }, (x, v, ax, m) => {
  if (m !== 'lens') return;
  for (const [a, b, r] of [[-0.4, 0.44, 0.17], [0.38, 0.22, 0.17], [0.02, 0.2, 0.12], [0.06, 0.58, 0.1]]) if (hypot(x - a, v - b) < r) return stroke((x - a) / r, (v - b) / r, [0, -0.7, 0, 0, -0.5, 0.5], 0.16) < 0 || line((x - a) / r, (v - b) / r, 0, 0, 0.5, 0.5, 0.16) < 0 ? 'ink' : 'pale';
});
// Nests: red bars on the white rope and blue shapes on the eggs, or dots on the eggs.
const nestflag = { paints: { red: '#d8303c', blue: '#28406c' }, mark(x, y, z, m) {
  if (m === 'coil' || m === 'rim') { const a = (abs(x) > abs(y) ? y : x) * 3.6 + 0.25; if ((a % 1 + 1) % 1 < 0.48) return 'red'; }
  if (m === 'egg' && noise(x * 8, y * 8, z * 8, 3) > 0.5) return 'blue';
} };
const nestspeckle = { paints: { dot: '#f08434' }, mark(x, y, z, m) { return m === 'egg' && noise(x * 11, y * 11, z * 11, 5) > 0.66 ? 'dot' : undefined; } };
// Screamson: brows, belts, badges and shades.
const screamsonBrow = (x, v, tilt, lift) => line(abs(x), v, 0.12, 0.34 + lift - tilt, 0.28, 0.34 + lift + tilt, 0.028) < 0;
const screamsonStar = (x, v, a, b, r) => { const p = x - a, q = v - b, t = atan2(p, q), k = t - 1.2566 * round(t / 1.2566), R = hypot(p, q); return R * cos(k) * 0.4 + R * abs(sin(k)) < r * 0.4; };
const screampolice = face({ ink: '#26262c', star: '#f4e03c', pale: '#a4b0c0' }, (x, v, ax, m) => {
  if (m === 'tape') { const p = v + 0.16, over = abs(p * 0.927 + x * 0.375) < 0.11, u = x * 0.927 + (over ? -p : p) * 0.375, w = over ? p * 0.927 + x * 0.375 : p * 0.927 - x * 0.375; return ((u * 4 + (over ? 2 : -2) * w + 20) % 1) < 0.5 ? 'ink' : undefined; }
  if (m === 'eye' || (m === 'face' && (disc(ax - 0.2, v - 0.16, 0.135, 0.13) < 0 || (abs(v - 0.18) < 0.028)))) return 'ink';
  if ((m === 'body' || m === 'button') && screamsonStar(x, v, 0.68, -0.44, 0.19)) return 'star';
  if (v < -0.62 && v > -0.78 && (m === 'trousers' || m === 'body')) return ax < 0.14 ? 'pale' : 'ink';
});
const screamsuit = face({ ink: '#2a2422', white: '#f0eeec', beard: '#6c707c', red: '#f04c50' }, (x, v, ax, m) => {
  if (m === 'face') { if (screamsonBrow(x, v, 0.02, 0)) return 'ink'; if (v < -0.08 - 0.5 * max(0, 0.3 - ax) && (ax > 0.3 || v < -0.2)) return 'beard'; }
  if (m === 'hand' && v > -0.6) return 'white';
  if ((m === 'body' || m === 'trousers') && ax < 0.26 && v < -0.5 && v > -0.86) return ax < 0.07 - 0.03 * sin((v + 0.5) * 14) ? 'ink' : 'white';
  if ((m === 'body' || m === 'button') && screamsonStar(x, v, 0.66, -0.44, 0.17)) return 'red';
});
const screambasket = face({ white: '#f8f0e0', blue: '#243c84' }, (x, v, ax, m) => {
  if ((m === 'body' || m === 'trousers') && ((v < -0.62 && v > -0.7) || (v < -0.8 && v > -0.87))) return 'white';
  if (m === 'arm' && x > 0 && stroke(x, v, [0.9, 0.42, 1.04, 0.36, 0.94, 0.24, 1.08, 0.18], 0.035) < 0) return 'blue';
});
const screamsonDot = (x) => max(0, min(5, round(x / 0.29 + 2.5)));
const screambeach = face({ ink: '#3c2418', pink: '#f04ca0', gold: '#f4b820' }, (x, v, ax, m) => {
  if (m === 'face' && line(ax, v - 0.36 + 3 * (ax - 0.2) ** 2, 0.11, 0, 0.29, 0, 0.026) < 0) return 'ink';
  if (m === 'arm' && x < 0 && screamsonStar(x, v, -1.0, -0.14, 0.14)) return 'gold';
  if (m === 'trousers') { const i = screamsonDot(x), p = x - (i - 2.5) * 0.29; return disc(p, v + 0.74 + 0.05 * (i & 1), 0.085, 0.07) < 0 ? (i & 1 ? 'gold' : 'pink') : undefined; }
});
const screampunch = face({ ink: '#33241c', white: '#f4ece0' }, (x, v, ax, m) => {
  if (m === 'face' && line(ax, v, 0.13, 0.4, 0.3, 0.33, 0.03) < 0) return 'ink';
  if (m === 'trousers' && ax < 0.13) return 'white';
});

const torn15 = (a, b, v) => { const t = max(0, min(1, (v - a) / (b - a))); return t * t * (3 - 2 * t); };
const stitch15 = (x, n, w) => { const o = (n - 1) / 2; return x - w * (max(0, min(n - 1, round(x / w + o))) - o); };

// The garlic leans back; u runs up along it, as in its model.
const grimpumpkin = { paints: { ink: '#231815', glint: { c: '#8c6c1c', flake: '#ecc040', density: 0.3 } }, mark(x, y, z, m) {
  if (m === 'neck' || m === 'body' || m === 'low') return;
  const u = 0.4 + (z - 0.4) * cos(0.36) + (y + 0.02) * sin(0.36), ax = abs(x), s = ax / max(0.3, hypot(x, (y + 0.02) * cos(0.36) - (z - 0.4) * sin(0.36)));
  const e = poly(s, u, [0.14, 0.76, 0.76, 1.06, 0.8, 0.78, 0.5, 0.66]);
  if (e < 0) return disc(s - 0.5, u - 0.79, 0.17, 0.07) < 0 ? 'glint' : 'ink';
  if (poly(ax, u, [0, 0.7, 0.13, 0.53, 0, 0.51]) < 0) return 'ink';
  if (u < 0.36 - 0.07 * (abs(((x * 2.6 + 10.5) % 1) - 0.5) > 0.22) + 0.12 * ax) return 'ink';
  return m === 'skull' ? undefined : 'flesh';
} };
grimpumpkin.paints.flesh = { c: '#ee8430', flake: '#ffcc60', density: 0.25 };

// Half black, half blue, with a torn edge between them.
const eggsnackman = { paints: { blue: '#6cb8e4' }, mark(x, y, z, m) {
  if (m === 'eye') return;
  const j = 0.16 * (noise(x * 6, y * 3, z * 3, 4) - 0.5), ax = abs(x);
  if (z > 0.8 && y > 0.02 + j - 0.1 * torn15(0.2, 0.05, ax)) return;
  if (y > 0.25 + j || z < 0.36 + 1.6 * j) return;
  return 'blue';
} };

// The sleeping face: p runs up it from the middle of the nose.
const clownbrush = (paints, draw) => ({ paints, mark(x, y, z, m) { return m === 'nose' ? undefined : draw(x, y * 0.88 + (z - 0.6) * 0.475 - 0.06, abs(x), z, y); } });
const clownstar = (u, w, r) => { const k = (2 * PI) / 5, a = atan2(u, w), b = abs(a - k * round(a / k)), e = hypot(u, w); return e * cos(b) * 0.62 + e * sin(b) * 0.95 - r * 0.62; };
const clownheart = (ax, w) => min(disc(ax - 0.5, w - 0.35, 0.56, 0.56), poly(ax, w, [0, 0.4, 0.98, 0.05, 0, -1]));

const eggtearaway = clownbrush({ ink: '#201f24', hat: '#e8d64c', plum: '#6c50a8', yellow: '#f0e040', lip: '#4cb0c0', tooth: '#f0ecb0', shade: '#94a0b8', ruff: '#f0ecc4', spot: '#a890cc', red: '#c42030', grey: '#4c4a50' }, (x, p, ax) => {
  x *= 0.94; ax *= 0.94; p *= 0.96;
  const d = rect(x, p - 0.05, 0.66, 0.74, 0.24);
  if (d > 0.04) {
    if (p < -0.6) return p > -0.72 ? 'grey' : hypot(((x + 0.18 * (p < -0.92) + 3) % 0.36) - 0.18, ((p + 3.02) % 0.24) - 0.12) < 0.09 ? 'spot' : 'ruff';
    return p < -0.15 ? (abs(((p * 3 + 9) % 1) - 0.5) < 0.2 ? 'plum' : abs(((p * 3 + 9) % 1) - 0.5) < 0.3 ? 'ink' : 'hat') : 'ink';
  }
  if (d > -0.035) return 'ink';
  if (p > 0.5 - 0.12 * x * x) return p < 0.55 - 0.12 * x * x ? 'ink' : floor(x * 4.2 + 10.5) & 1 ? 'hat' : 'plum';
  const e = disc(ax - 0.32, p - 0.2 - 0.12 * (ax - 0.32), 0.2, 0.125);
  if (e < 0.035) return hypot(ax - 0.37, p - 0.21) < 0.055 || e > -0.01 ? 'ink' : 'yellow';
  if (e < 0.1) return 'shade';
  if (stroke(ax, p, [0.12, 0.38, 0.3, 0.44, 0.48, 0.4], 0.022) < 0) return 'ink';
  const up = -0.3 + 0.36 * x * x, lo = -0.66 + 1.35 * x * x, g = max(p - up, lo - p);
  if (g < 0.02) { const t = abs(((x * 6 + 12) % 1) - 0.5); return p > up - 0.12 * t || p < lo + 0.1 * t - 0.01 ? 'tooth' : 'ink'; }
  if (g < 0.085 && ax < 0.6) return 'lip';
  if (g < 0.115 && ax < 0.6) return 'ink';
  if (hypot(ax - 0.61, p + 0.1) < 0.055) return 'red';
});
const eggfunnyheart = clownbrush({ ink: '#1f1e22', white: '#f0ecec', red: '#d42434', rose: '#d47474', pale: '#c4c0be', grey: '#6c686a' }, (x, p, ax) => {
  const h = clownheart(ax / 0.66, p / 0.66) * 0.66;
  if (h > 0.085) { const s = rect(x, p, 0.7, 0.72, 0.3) + 0.05 * sin(x * 9) * sin(p * 9 + 1); return abs(s - 0.06) < 0.035 || abs(s - 0.24) < 0.03 ? 'ink' : s > 0.09 && s < 0.21 ? 'grey' : s > 0.27 ? 'pale' : undefined; }
  if (h > 0) return 'ink';
  if (clownheart(abs(ax - 0.35) / 0.17, (p - 0.13) / 0.2) < 0) return 'ink';
  if (hypot(ax - 0.33, p - 0.41) < 0.085) return 'red';
  if (disc(x, p + 0.31 + 0.02 * sin(x * 20), 0.32, 0.075) < 0) return 'rose';
  return 'white';
});
const eggfunnystar = clownbrush({ ink: '#1f1e22', white: '#f0ecea', red: '#8c1c30', rust: '#a4543c', grey: '#6c6866' }, (x, p, ax) => {
  const h = disc(x, p - 0.02, 0.66, 0.72);
  if (h > 0.06) {
    const s = rect(x, p, 0.8, 0.84, 0.2), o = min(disc(ax - 0.86, p - 0.0, 0.07, 0.17), disc(x, p + 0.88, 0.18, 0.06));
    if (o < 0) return 'rust'; if (o < 0.05) return 'ink';
    const c = disc(ax - 0.62, p + 0.66, 0.16, 0.11);
    return c < 0 ? 'grey' : c < 0.05 || abs(s - 0.13) < 0.03 || abs(s - 0.26) < 0.025 ? 'ink' : undefined;
  }
  if (h > -0.01) return 'ink';
  const e = clownstar(ax - 0.34, p - 0.13, 0.215);
  if (e < 0) return x < 0 && e < -0.07 ? 'red' : 'ink';
  if (stroke(ax, p, [0.16, 0.39, 0.24, 0.47, 0.36, 0.47, 0.44, 0.38], 0.035) < 0) return 'ink';
  if (stroke(ax, p, [0, -0.3, 0.16, -0.29, 0.3, -0.27], 0.026) < 0 || disc(x, p + 0.35, 0.085, 0.12) < 0) return 'ink';
  return 'white';
});
const eggrevelstar = clownbrush({ ink: '#1f1c28', white: '#f4f2f0', blue: '#7c88dc', sky: '#5cb0d4', pink: '#dc74ac', peach: '#e8946c', teal: '#1c8c7c', navy: '#2c3c9c' }, (x, p, ax) => {
  const h = poly(ax, p, [0, 0.8, 0.24, 0.4, 0.68, 0.24, 0.42, -0.12, 0.42, -0.62, 0, -0.44]);
  if (h > 0.12) {
    if (min(abs(ax * 0.9 + p * 0.5 - 0.78), abs(ax - 0.5 * p - 0.95), abs(ax + 0.7 * p + 0.52)) < 0.03 && p < 0.7) return 'ink';
    if (p < 0.55 - 0.7 * abs(ax - 0.7) && ax * 0.9 + p * 0.5 < 0.78) return noise(x * 4, p * 4, 1, 5) > 0.5 ? 'navy' : 'teal';
    return noise(x * 3, p * 3, 2, 8) > 0.66 ? 'teal' : undefined;
  }
  if (h > 0.085 || abs(h - 0.012) < 0.016) return 'ink';
  if (h > 0) return 'blue';
  const t = abs(((ax * 9 + 0.1) % 1) - 0.5);
  if (abs(ax - 0.31) < 0.17 && p < 0.17 + 0.2 * t && p > 0.09) return 'sky';
  if (hypot(ax - 0.33, p + 0.06) < 0.08) return 'pink';
  if (disc(x, p + 0.32, 0.15, 0.075) < 0) return 'peach';
  return 'white';
});
const eggrevelsad = clownbrush({ ink: '#1c1a24', white: '#f2f0ee', lime: '#bcd860', rose: '#e07cb0', plum: '#7470c8', sky: '#48a4cc' }, (x, p, ax) => {
  const h = rect(x, p - 0.06, 0.56, 0.6, 0.38);
  if (h > 0.1) {
    const k = PI / 4, a = atan2(p - 0.06, x), i = round(a / k), w = abs(hypot(x, p - 0.06) * sin(a - k * i));
    return w < 0.035 ? (i & 1 ? 'rose' : 'lime') : w < 0.065 ? 'ink' : undefined;
  }
  if (h > 0.08 || abs(h - 0.012) < 0.016) return 'ink';
  if (h > 0) return x + p < 0 ? 'rose' : 'lime';
  if (stroke(ax, p, [0.13, 0.44, 0.26, 0.41, 0.44, 0.38], 0.042) < 0) return 'rose';
  if (disc(ax - 0.31, p - 0.13, 0.05, 0.22) < 0) return 'plum';
  const m = p + 0.3 + 1.1 * max(0, ax - 0.16) ** 2;
  if (abs(m) < 0.085 - 0.06 * ax && ax < 0.4) return 'sky';
  return 'white';
});

// Black bands wound into the hollow and down the sides.
const gelhorizon = { paints: { ink: '#1c1b1e' }, mark(x, y, z, m) {
  const r = hypot(x, y - 0.05), a = atan2(y - 0.05, x) / (2 * PI), q = (x ** 4 + (y - 0.04) ** 4) ** 0.25 + 0.02 * sin(a * 25);
  if (m === 'body' && z > 1.12) return q > 0.71 && q < 0.82 ? 'ink' : undefined;
  const s = m === 'dish' ? r * 4.4 - a : max(0, 1.13 - z + 0.03 * sin(x * 5 + y * 4)) * 4 - 0.02;
  return s < 0 ? undefined : s - floor(s) < 0.52 ? 'ink' : undefined;
} };
const gelooze = { paints: { glit: { c: ['#2c2838', '#4c4860'], mix: 'marble', flake: '#7cf0c8', density: 0.3 }, spark: '#f0c060' }, mark(x, y, z, m) {
  if (m === 'body') return;
  const g = noise(x * 6, y * 6, z * 6, 3) + (m === 'dish' ? 0.42 - 1.6 * hypot(abs(x) - 0.31, (y - 0.06) * 0.7) : 0.1);
  return g > 0.5 ? (noise(x * 24, y * 24, z * 24, 7) > 0.8 ? 'spark' : 'glit') : undefined;
} };

const bigustranger = face({ red: '#c42434', teal: '#2c94a0', ink: '#1c1a1e', green: '#8cdc94', plum: '#8c6cc4' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'mouth') return;
  if (v > 0.62 - 0.25 * ax + 0.06 * sin(x * 13)) return 'green';
  if (v < -0.62 - 0.05 * sin(x * 9)) return 'plum';
  if (stroke(ax, v, [0.22, 0.4, 0.38, 0.5, 0.56, 0.48], 0.03) < 0) return 'red';
  if (poly(ax, v, [0.44, 0.46, 0.56, 0.2, 0.32, 0.2]) < 0 || poly(ax, v, [0.44, -0.3, 0.54, -0.05, 0.34, -0.05]) < 0) return 'teal';
  if (disc(x, v + 0.12, 0.09, 0.085) < 0) return 'red';
  const g = v + 0.36 - 0.3 * x * x;
  if (ax < 0.56 && abs(g) < 0.1) return ax < 0.5 && abs(g) < 0.035 ? 'ink' : 'red';
}, 0.1);
const bigustars = [[-0.12, 0.42, 'orange'], [-0.42, -0.36, 'red'], [0.4, -0.36, 'gold'], [0.1, -0.86, 'green'], [0.84, 0.3, 'blue'], [-0.86, 0.2, 'lilac']];
const biguconcussion = face({ orange: '#f08430', red: '#e43c50', gold: '#e8bc2c', green: '#3c8c38', blue: '#2c94c4', lilac: '#7c74c0' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'mouth') return;
  for (const [a, b, c] of bigustars) if (clownstar((x - a) * 0.95 + (v - b) * 0.3, (v - b) * 0.95 - (x - a) * 0.3, 0.15) < 0) return c;
}, -0.4);
const bigutelevision = { paints: { lime: '#b4dc48' }, mark(x, y, z, m) {
  if (m === 'eye' || m === 'mouth') return;
  const v = V(y, z), d = line(x, v, -1.0, -0.6, 0.1, 0.5, 0.0);
  return noise(x * 8, y * 8, z * 8, 9) > 0.4 + 1.0 * d ? 'lime' : undefined;
} };

const numbblacklight = { paints: { white: '#eeece8', cream: '#c8bcac' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'jaw') return;
  const v = V(y, z), ax = abs(x);
  if (y < -0.62 && z < 0.46) return sin(x * 26 + 3 * z + 4 * noise(x * 3, 1, 1, 3)) > 0.05 && z > 0.12 + 0.1 * noise(x * 9, 1, 2, 5) ? 'white' : undefined;
  const r = hypot(x, y - 0.25), a = atan2(y - 0.25, x);
  if (y > -0.1 && r > 0.6 + 0.16 * noise(a * 6, 1, 1, 8) && z > 0.4) return sin(a * 30 + 2 * noise(x * 4, y * 4, 1, 2)) > -0.1 ? 'white' : undefined;
  if (disc(x + 0.2, v - 0.56, 0.42, 0.13) < 0 && ax > 0.03) return 'cream';
} };
const numbarea = { paints: { red: '#e84c30', dim: '#8c2c24' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'jaw' && m !== 'rim') return;
  const k = abs(noise(x * 3.2, y * 3.2, z * 3.2, 5) - 0.5), q = abs(noise(x * 5.5 + 3, y * 5.5, z * 5.5, 9) - 0.5);
  return k < 0.022 || q < 0.018 ? 'red' : k < 0.045 ? 'dim' : undefined;
} };
const numbPetals = ['orange', 'gold', 'red', 'lime', 'orange', 'green', 'blue', 'plum'];
const numbmuertos = { paints: { ink: '#1c1b1f', orange: '#f07c34', gold: '#f0c838', red: '#d43440', lime: '#7cb84c', green: '#4cb088', blue: '#40a0d4', plum: '#8c7cd0' }, mark(x, y, z, m) {
  if (m === 'lens' || m === 'nose') return;
  const v = V(y, z), ax = abs(x), p = ax - 0.49, q = v - 0.05, e = hypot(p, q);
  if (N(y, z) > 0.2 && e < 0.47) {
    const a = atan2(q, p) / (PI / 4) + 8, i = floor(a), f = a - i;
    return e > 0.33 && f > 0.14 && f < 0.86 ? numbPetals[(i + (x > 0 ? 3 : 0)) % 8] : 'ink';
  }
  if (y < -0.7 && z < 0.44) return z < 0.13 || (z > 0.34 && sin(x * 24) > 0.2) || (z > 0.13 && z < 0.2 && sin(x * 24 + 2) > 0.2) ? 'ink' : undefined;
} };

const witchaether = { paints: { white: '#f0ece8', ring: '#c8c4c4', ink: '#19181c' }, mark(x, y, z, m) {
  const q = y - 0.07, ax = abs(x);
  if (m === 'socket' && q > -0.05 && ax > 0.1) return 'white';
  if (m === 'skull' || m === 'socket' || m === 'nose') {
    const s = q + 0.3 + 0.12 * x * x;
    if (ax < 0.42 && (abs(s) < 0.032 || (abs(s) < 0.1 && abs(stitch15(x, 6, 0.14)) < 0.02))) return 'white';
    return;
  }
  if (m !== 'body' || z > 1.1) return;
  const [a, b] = flat(x, y, z), u = a * 2.1 + 0.5 * (floor(b * 2.9) & 1), w = b * 2.9, r = hypot(u - floor(u) - 0.5, w - floor(w) - 0.5);
  return (r > 0.27 && r < 0.41) || r < 0.12 ? 'ring' : undefined;
} };
const witchbetta = { paints: { red: '#d43c30', sky: '#44b0dc', pale: '#b8e0ec' }, mark(x, y, z, m) {
  if (m !== 'body' || y > -0.6 || z > 1.1) return;
  const w = z - 0.44 + 0.08 * x;
  if (disc(x - 0.3, w, 0.42, 0.1) < 0) return x > 0.5 && w > 0.01 ? 'pale' : 'sky';
  const a = atan2(w + 0.02, 0.3 - x), r = hypot(x - 0.3, w + 0.02);
  if (x < 0.1 && r < 1.12 - 0.22 * abs(a) + 0.06 * sin(a * 9) && abs(a) < 0.8) return sin(a * 9 + r * 3 + 1) > 0.55 ? 'sky' : 'red';
  if (poly(x, w, [0.0, -0.05, 0.6, -0.06, 0.46, -0.3, 0.1, -0.32]) < 0) return 'red';
} };
const witchsiren = { paints: { blue: '#3c88dc', light: '#74b8f0', foam: '#d4e4f0' }, mark(x, y, z, m) {
  if ((m !== 'body' && m !== 'edge') || z > 1.1) return;
  if (z < 0.07) return 'foam';
  const [a, b] = y < 0 && abs(y) > abs(x) ? [x, z] : [y + (x > 0 ? 0.1 : 0), z];
  for (const [c, k] of [[-0.32, 1.35], [0.34, 1.1]]) {
    const p = (a - c) / k, q = (b - 0.5) / k;
    if (hypot(abs(p) - 0.075, q - 0.02) < 0.045 || hypot(p, q + 0.1) < 0.028) return;
    if (min(disc(p, q, 0.2, 0.16), disc(p, q + 0.18, 0.1, 0.14), line(p, q, 0.02, -0.2, 0.1, -0.36, 0.035)) < 0) return 'light';
  }
  const s = abs(a) - 0.74 + 0.12 * sin(b * 8);
  if (abs(s) < 0.09 - 0.05 * b) return 'blue';
} };
const witchleaf = [0, 0.5, 0.11, 0.27, 0.27, 0.36, 0.24, 0.14, 0.5, 0.16, 0.36, -0.02, 0.44, -0.14, 0.13, -0.17, 0.05, -0.5, 0, -0.5];
const witchquercus = { paints: { flame: '#f0602c', ember: '#e03c3c', vein: '#6c2018', nut: '#8c603c' }, mark(x, y, z, m) {
  if (m === 'eye') return;
  // The top and the front as one sheet, w running up it.
  const top = z > 1.0 || (z > 0.8 && max(abs(x), abs(y - 0.05)) < 0.67), w = top ? y : -0.72 - (1.05 - z), hit = (p, q, c, s, k) => { const a = (p * c + q * s) / k, b = (q * c - p * s) / k; return abs(b - 0.0) > 0.7 || abs(a) > 0.7 ? 9 : poly(abs(a), b, witchleaf) < 0 ? (abs(a) < 0.03 || abs(abs(a) - b * 0.9 - 0.05) < 0.03 ? 1 : 0) : 9; };
  if (y < 0.2 || top) {
    const a = y < 0.2 ? hit(x - 0.5, w + 0.82, 0.8, 0.6, 0.85) : 9; if (a < 9) return a ? 'vein' : 'flame';
    const b = hit(x + 0.72, w - 0.42, 0.7, -0.7, 0.62); if (b < 9 && top) return b ? 'vein' : 'ember';
  }
  if (!top && x > 0.6 && disc(y - 0.1, z - 0.5, 0.12, 0.17) < 0) return 'nut';
} };
const witchleshen = { paints: { leaf: '#5cb040', dark: '#347c34', teal: '#1c8ca4' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'edge' && !(m === 'glass' && (x < -0.25 && y > 0.3))) return;
  const top = z > 1.1, side = !top && abs(x) > abs(y), a = top ? x : side ? y * 1.02 : x, b = top ? y + 0.2 : z;
  // Sprigs: pairs of small leaves climbing a stem.
  if (top || side || x > 0.2 || z < 0.3) {
    const s = a * 1.9 + 0.3 * sin(b * 4) + 20.3, p = s - floor(s) - 0.5, t = b * 4 + 0.4 * (floor(s) % 3) + (p > 0 ? 0.35 : 0), q = t - floor(t) - 0.5;
    if (disc(abs(p) - 0.24, q - 0.55 * (abs(p) - 0.24), 0.17, 0.27) < 0) return floor(t) % 4 === 0 ? 'dark' : 'leaf';
  } else if (abs(z - 0.62 - 0.05 * sin(x * 7)) < 0.035 || abs(z - 0.4 - 0.04 * sin(x * 6 + 2)) < 0.03) return 'teal';
} };

// Black rubbed into the hollows and round the foot, bone white on the high places.
const turtlecollapse = { paints: { ink: '#2c2a2a', grey: '#6c6862' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), ax = abs(x), g = noise(x * 5, y * 5, z * 5, 6) * 0.3, k = max(0.8 * (-0.62 - v) - 0.2 * ax, N(y, z) < 0.12 ? 0.05 : ax - 0.86, 0.24 - hypot(ax - 0.52, (v - 0.36) * 1.2), 0.17 - abs(v - 0.72) - 0.5 * abs(ax - 0.12)) + g - 0.19;
  return k > 0.06 ? 'ink' : k > 0.02 ? 'grey' : undefined;
} };
// A red forehead edged in white over a blue face.
const birdamerica = face({ red: '#d42028', white: '#ecebe8' }, (x, v, ax) => {
  const d = max(0.3 - 0.3 * ax * ax - v + 0.1 * ax, ax - 0.64, v - 1.0);
  return d < 0 ? 'red' : d < 0.1 ? 'white' : undefined;
}, -0.9);

/** Yellow resin over red, with green showing at the front. */
const gripstergummy = { paints: { red: '#ec5c28', rose: '#e89878', green: '#b8c42c' }, mark(x, y, z) { const h = noise(x * 2, y * 2, z * 2, 3) - 0.5; if (z > 0.86) return 'rose'; if (z < 0.16 + 0.1 * h || (abs(abs(x) - 0.72) < 0.09 && y < -0.4)) return 'red'; if (y < -0.3 && z < 0.5 + 0.4 * h) return 'green'; } };

/** Every finger another color. */
const wilsonrainbow = face({ orange: '#f0a428', red: '#d8283c', navy: '#28386c', yellow: '#e8d860', green: '#58b090' }, (x, v, ax, m) => {
  if (m === 'eye' && x < 0) return 'red';
  if (m !== 'hand') return;
  const u = x + 0.12 * (noise(x * 3, v * 3, 1, 5) - 0.5);
  return u < -0.32 ? (v < -0.2 ? 'yellow' : 'orange') : u < -0.12 && v < -0.1 ? 'yellow' : u < 0.2 && v > -0.35 ? 'navy' : v < -0.3 ? 'yellow' : v < 0 ? 'green' : undefined;
});

/** Worn gold over blue. */
const podlingpatina = { paints: { gold: '#b8ac84' }, mark(x, y, z, m) { if (m === 'body' && 0.7 * noise(x * 2.4, y * 2.4, z * 2.4, 5) + 0.9 * noise(x * 14, y * 14, z * 14, 8) + 0.3 * V(y, z) - 0.24 * abs(x) > 0.7) return 'gold'; } };

/** Pink splashed across one side of the head. */
const derpsplash = { paints: { pink: '#ec4c84' }, mark(x, y, z, m) { const v = V(y, z), h = noise(x * 3, y * 3, z * 3, 6) - 0.5; if ((m === 'body' || m === 'gap') && ((v > 0.3 + 0.9 * h - 0.5 * x && abs(x - 0.1 + 0.25 * v) < 0.5 + 1.1 * h) || (x > 0.3 && v < 0.3 && v > -0.62 && h > -0.12))) return 'pink'; } };

/** Turquoise down the left of the hollow, yellow at the front. */
const scoopsparrot = { paints: { teal: { c: '#50e0dc', matte: true }, pale: { c: '#b4b4e4', matte: true } }, mark(x, y, z, m) { if (m !== 'rim' || z < 0.62) return; const u = x + 0.35 * y + 0.12 * (noise(x * 3, y * 3, z * 3, 4) - 0.5); return u < -0.32 ? 'teal' : u < -0.22 ? 'pale' : undefined; } };

/** Pale blue swirled into the pink. */
const scoopsswirl = { paints: { sky: '#cce4f4', milk: '#f8dcec' }, mark(x, y, z, m) { if (m !== 'rim') return; const s = sin((x - y * 0.6) * 7 + 5 * noise(x * 2, y * 2, z * 2, 7)); if (z < 0.56) return 'milk'; return s > 0.72 ? 'sky' : s > 0.45 ? 'milk' : undefined; } };

// Kaimurai's face paint, and the rings on his sun disc.
const kaimuraibetheone = face({ violet: '#a870b4', moss: '#7cb870', plum: '#8c5ca4' }, (x, v, ax, m) => {
  if (m === 'face' && x < 0 && line(x, v, -0.16, -0.3, -0.12, -0.46, 0.04) < 0) return 'violet';
  if (m === 'leaf' && x > -0.1 && x < 0.45 && v < -0.14 && v > -0.5) return 'moss';
  if (m === 'pad' && v < -0.98) return 'plum';
}, 0.1);
const kaimuraianalog = face({ teal: '#48a4a8', pink: '#f0a0b0' }, (x, v, ax, m) => {
  if (m === 'disc') { const r = hypot(x, v - 0.46); if (r < 0.085) return 'pink'; if (r < 0.17) return 'teal'; }
  if (m === 'face' && disc(ax - 0.2, v + 0.36, 0.06, 0.045) < 0) return 'pink';
}, 0.1);
const kaimurailaser = face({ aqua: '#6cd4e0' }, (x, v, ax, m) => {
  if (m === 'disc' && (line(x, v, 0, 0.7, 0, 0.24, 0.036) < 0 || line(ax, v, 0, 0.42, 0.18, 0.6, 0.036) < 0)) return 'aqua';
}, 0.1);
const kaimuraihaiiro = face({ ink: '#34343a' }, (x, v, ax, m) => { if (m === 'face' && x < -0.08 && v < -0.33 && abs(((v + 0.33) * 9 + 40) % 1 - 0.5) < 0.24) return 'ink'; }, 0.1);
const kaimuraipanels = face({ red: '#e8483c' }, (x, v, ax, m) => { if (m === 'face' && x < -0.02 + 0.3 * (v + 0.3)) return 'red'; }, 0.1);
// Geineko's make-up: strokes on the cheeks, a spot on the chin.
const geinekokabuki = face({ teal: '#44a4a4', navy: '#22324e' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (line(ax, v, 0.34, -0.36, 0.38, -0.5, 0.032) < 0 || line(ax, v, 0.44, -0.33, 0.48, -0.46, 0.03) < 0) return 'teal';
  if (disc(x, v + 0.76, 0.07, 0.06) < 0) return 'navy';
}, 0.2);
const geinekounderground = face({ violet: '#6c44b0' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (x > 0 ? line(x, v, 0.36, -0.36, 0.38, -0.5, 0.034) < 0 || line(x, v, 0.46, -0.32, 0.48, -0.46, 0.03) < 0 : disc(ax - 0.36, v + 0.38, 0.05) < 0 || disc(ax - 0.44, v + 0.48, 0.045) < 0 || disc(ax - 0.32, v + 0.52, 0.04) < 0) return 'violet';
}, 0.2);
const geinekomaple = face({ amber: '#eca438' }, (x, v, ax, m) => {
  if (m === 'face' && (disc(x - 0.4, v + 0.4, 0.05) < 0 || disc(x - 0.34, v + 0.5, 0.045) < 0 || disc(x - 0.46, v + 0.5, 0.04) < 0)) return 'amber';
}, 0.2);
const geinekomendy = face({ ink: '#2c2424' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  if (line(ax, v, 0.33, -0.36, 0.35, -0.52, 0.036) < 0 || line(ax, v, 0.44, -0.32, 0.46, -0.48, 0.034) < 0 || disc(x, v + 0.78, 0.06, 0.05) < 0) return 'ink';
}, 0.2);
// Don Pizzza's scars and spots.
const donscandi = face({ ink: '#2c2a30' }, (x, v, ax, m) => { if ((m === 'face' || m === 'muzzle') && x > 0.2 && line(x, v, 0.5, 0.1, 0.44, -0.4, 0.05) < 0) return 'ink'; }, 0.2);
const donunderground = face({ lilac: '#7c60c4', teal: '#38a8b4' }, (x, v, ax, m) => {
  if (m !== 'face') return;
  for (const [a, b, r] of [[0.34, 0.3, 0.07], [0.52, 0.18, 0.06], [0.5, 0.38, 0.05], [0.56, -0.12, 0.05], [0.42, -0.2, 0.05]]) { const d = hypot(x - a, v - b); if (d < r * 0.45) return 'teal'; if (d < r) return 'lilac'; }
}, 0.1);
const donmictlan = face({ teal: '#38b4c4', gold: '#f0b840', amber: '#f08434' }, (x, v, ax, m) => {
  if (m === 'band' && x < -0.42) return x < -0.6 ? 'amber' : 'gold';
  if (m !== 'face') return;
  for (const [a, b, r, p] of [[0.32, 0.32, 0.06, 'teal'], [0.52, 0.22, 0.05, 'gold'], [0.46, 0.42, 0.05, 'teal'], [0.58, 0.06, 0.05, 'teal'], [0.56, -0.12, 0.05, 'gold']]) if (hypot(x - a, v - b) < r) return p;
}, 0.1);
// Face paint for the child in Tribe, a different pattern for each.
const tribefirefly = face({ pale: '#ecf0cc', deep: '#8c2078', dusk: '#5c3c8c', blue: '#5cbcdc' }, (x, v, ax, m) => {
  if (m === 'face' && disc(ax - 0.22, v + 0.54, 0.09, 0.07) < 0) return 'pale';
  if (m === 'socket' && ax > 0.52) return 'deep';
  if (m === 'socket' && v < -0.1) return 'dusk';
  if (m === 'flag' && (v > 0.66 || v < 0.14)) return 'blue';
}, -0.3);
const tribelava = face({ red: '#c42c38', gold: '#e8c43c' }, (x, v, ax, m) => {
  if (m === 'face' && (line(x, v, 0, -0.05, 0, -0.34, 0.036) < 0 || line(ax, v, 0.13, -0.05, 0.12, -0.3, 0.034) < 0 || disc(ax - 0.21, v + 0.54, 0.035, 0.055) < 0)) return 'red';
  if (m === 'flag' && (ax - 0.78) * 0.9 > (v - 0.4) * 0.42) return 'gold';
  if (m === 'mini' && [[0.62, -0.12], [0.8, -0.1], [0.72, -0.18], [0.9, -0.2], [0.58, -0.3], [0.88, -0.34], [0.72, -0.44]].some(([a, b]) => disc(ax - a, v - b, 0.036) < 0)) return 'gold';
}, 0.1);
const tribescandi = face({ amber: '#f0a03c', pink: '#e8bcd4' }, (x, v, ax, m) => {
  if (m === 'face' && (line(ax, v, 0.1, -0.24, 0.26, -0.16, 0.036) < 0 || line(ax, v, 0.12, -0.5, 0.28, -0.6, 0.036) < 0)) return 'amber';
  if (m === 'mini' && line(ax, v, 0.6, -0.08, 0.86, -0.3, 0.06) < 0) return 'pink';
  if (m === 'skull' && ax > 0.36 && v > 0) return 'pink';
}, 0.1);
const tribenorman = face({ teal: '#1c5c7c' }, (x, v, ax, m) => {
  if (m === 'face' && (max(-(v + 0.24) + 0.9 * ax - 0.03, ax - 0.16) < 0 && v < 0 || disc(ax - 0.21, v + 0.27, 0.04) < 0 || line(ax, v, 0.22, -0.52, 0.19, -0.64, 0.036) < 0)) return 'teal';
}, 0.1);
const tribegreenie = face({ green: '#4c7438' }, (x, v, ax, m) => {
  if (m === 'face' && (line(x, v, 0, -0.04, 0, -0.3, 0.04) < 0 || line(ax, v, 0.14, -0.08, 0.08, -0.28, 0.035) < 0 || line(ax, v, 0.19, -0.5, 0.17, -0.66, 0.035) < 0)) return 'green';
}, 0.1);
// Candy corn is poured in layers: yellow, a red band with a wavy lower edge, white.
const troopercandy = { paints: { red: '#dc3420', white: '#eef0f2' }, mark(x, y, z, m) { if (m !== 'body') return; const w = z + 0.05 * sin(x * 4 + 1.4) + 0.04 * sin(y * 5); return w > 0.72 ? 'white' : w > 0.5 ? 'red' : undefined; } };
// Yag Dur without eyes: a round hole goes right through at the back of each socket.
const yaghole = { paints: { hole: '#100e10' }, mark(x, y, z, m) { return m === 'eye' && hypot(abs(x) - 0.38, y - 0.09) < 0.085 ? 'hole' : undefined; } };

// --- Frumpzkeys ---------------------------------------------------------------------------------------
const cherryquinn = { paints: { black: { c: '#1c1b1f', matte: true }, red: { c: '#d0141e', matte: true } }, mark(x, y, z) {
  if (z < 0.84) return;
  return x < 0.16 + 0.1 * sin(y * 4.4 + 0.6) + 0.02 * sin(y * 19) ? 'black' : 'red';
} };

const cherryfourth = { paints: { gold: '#d4b868', smoke: '#8c8a92', rose: '#dcb0a0', mint: '#a8c8a8' }, mark(x, y, z, m) {
  if (m !== 'top') return;
  const [u, w] = flat(x, y, z), i = floor(u * 6.5), j = floor(w * 6.5), h = noise(i * 5.7 + 0.4, j * 3.9 + 0.3, 1.5, 12), g = noise(i * 3.1 + 0.6, j * 7.3 + 0.45, 2.5, 12);
  if (g > 0.46 && max(abs(u * 6.5 - i - 0.3 - 0.4 * h), abs(w * 6.5 - j - 0.3 - 0.4 * g)) < 0.23) return ['smoke', 'gold', 'smoke', 'rose', 'mint'][floor(h * 97) % 5];
} };

const cherrybuu = { paints: { dot: '#1c1a1e' }, mark(x, y, z) {
  if (z > 0.8 && min(hypot(x, y - 0.44), hypot(x + 0.02, y - 0.05), hypot(x, y + 0.34)) < 0.115) return 'dot';
} };

const cherrycapsule = { paints: { ink: '#2a282c' }, mark(x, y, z) {
  if (z < 0.8) return;
  const p = x + 0.12, q = y - 0.06, r = hypot(p, q), a = atan2(q, p) - 0.1;
  if (abs(p) < 0.035 && q > 0.1 && q < 0.3) return;
  if (r < 0.42) return abs(r - 0.35) < 0.055 || abs(r - 0.18) < 0.05 ? 'ink' : undefined;
  if (r > 0.45 && r < 0.68 && abs(a) < 0.82) return abs(r - 0.565) < 0.045 && abs(a) < 0.68 && ((a + 2) * 8) % 1 > 0.42 ? undefined : 'ink';
} };

const CHERRY_Z = [-0.5, 0.42, 0.16, 0.12, -0.02, 0.4, 0.42, 0.36, 0.5, -0.42, -0.16, -0.12, 0.02, -0.4, -0.42, -0.36];
const cherryzee = { paints: { ink: '#2a1c1c', red: { c: '#c42430', matte: true }, gold: '#f0a020' }, mark(x, y, z) {
  if (z < 0.8) return;
  const w = y - 0.05, d = poly(x, w, CHERRY_Z), r = hypot(x, w);
  if (r < 0.115) return 'gold';
  if (r < 0.15) return 'ink';
  return d < -0.035 ? 'red' : d < 0.035 ? 'ink' : undefined;
} };

const leafkeysunrise = { paints: { peach: '#f0a070', lemon: '#e8d874', rose: '#e07088' }, mark(x, y, z, m) {
  if (m !== 'block') return;
  const e = 0.12 * x;
  return y > 0.22 + e ? 'peach' : y > -0.02 - e * 0.4 ? 'lemon' : 'rose';
} };

const leafkeygold = { paints: { copper: { c: '#b4682c', flake: '#f0b070', density: 0.25 } }, mark(x, y, z, m) {
  if (m === 'block' && noise(x * 4.6, y * 4.6, z * 4.6, 11) > 0.71) return 'copper';
} };

const leafkeystar = { paints: { splash: '#f05080', deep: '#e43c50' }, mark(x, y, z, m) {
  if (m !== 'block') return;
  if (hypot(x + 0.02, y - 0.06) < 0.2) return 'deep';
  if (noise(x * 4, y * 4, z * 4, 5) > 0.62) return 'splash';
} };

const leafkeydots = { paints: { grey: '#ccc6cd' }, mark(x, y, z, m) {
  if (m === 'leaf') return;
  return leafkeySpeck(x, y, z);
} };
const leafkeySpeck = speck(['grey'], 4.2, 0.3, 31);

const LAKER_DROPS = [-0.34, 0.2, 0.09, -0.48, 0.02, 0.05, -0.06, 0.42, 0.045, 0.42, 0.3, 0.05, 0.36, -0.14, 0.08, 0.14, -0.3, 0.05, -0.3, -0.3, 0.07, -0.12, -0.42, 0.035, 0.5, 0.06, 0.04, -0.46, -0.44, 0.04, 0.46, -0.42, 0.06, 0.0, -1.02, 0.1, 0.3, -1.12, 0.06, 0.42, -1.0, 0.045, -0.3, -1.2, 0.05, 0.62, -1.24, 0.08, -0.55, -1.05, 0.07];
const leafkeylakers = { paints: { ink: '#5c1450' }, mark(x, y, z, m) {
  if (m === 'leaf') return;
  const side = abs(x) > abs(y) && z < 1, u = side ? y : x, w = z > 1 ? y : (side ? -1.95 : -0.72 - 1.1) + z;
  if (z > 1.0 && y > 0.4 && y < 0.62 + 0.03 * sin(x * 9) && y > 0.5 - 0.2 * lakerStep(0.3, 0.6, abs(x)) && abs(x) < 0.6) return 'ink';
  for (let i = 0; i < LAKER_DROPS.length; i += 3) if (hypot((u - LAKER_DROPS[i]) * 0.75, w - LAKER_DROPS[i + 1]) < LAKER_DROPS[i + 2]) return 'ink';
} };
const lakerStep = (a, b, t) => { const k = max(0, min(1, (t - a) / (b - a))); return k * k * (3 - 2 * k); };

const serenitypride = { paints: { red: '#dc3c30', orange: '#ec8c2c', yellow: '#e8d41c', green: '#74bc1c', blue: '#1c90dc', purple: '#6c2494' }, mark(x, y, z, m) {
  if (m !== 'sign') return;
  const q = y - 0.09, r = hypot(x, q), a = atan2(x, q) * 180 / PI;
  if (r < 0.4) return q > 0.2 ? 'red' : q > 0.08 ? 'orange' : r < 0.22 || abs(x) < 0.05 ? 'yellow' : x < 0 ? 'blue' : 'purple';
  if (abs(a) < 38) return 'red';
  if (abs(a) < 64) return 'orange';
  if (a > 0) return a < 122 ? 'green' : 'purple';
  return a > -142 ? 'blue' : 'purple';
} };

const chompaghost = { paints: { ink: { c: '#1c1b1e', matte: true } }, mark(x, y, z) {
  if (z < 0.85) return;
  if (disc(x + 0.17, y - 0.44, 0.09, 0.14) < 0 || disc(x - 0.17, y - 0.46, 0.09, 0.14) < 0) return 'ink';
  if (abs(x) < 0.52 && abs(y - 0.08 - 0.07 * cos(x * 19) + 0.7 * x * x) < 0.058) return 'ink';
} };

// --- Level caps -----------------------------------------------------------------------------------------
const harvestspots = { paints: { teal: '#48a0a8' }, mark(x, y, z, m) {
  if (m === 'body' && noise(x * 4.4, y * 4.4, z * 4.4, 8) > 0.72) return 'teal';
} };

const harveststance = { paints: { black: '#1e1b1c' }, mark(x, y, z, m) {
  if (m === 'body' && noise(x * 2.4, y * 2.4, z * 3.4, 3) > 0.61) return 'black';
} };

const harvestdank = { paints: { leaf: '#6c8c2c', olive: '#5c5430' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const u = abs(x) > 0.8 ? y : x, k = noise(u * 2.2, z * 2.2, x * 2, 6);
  if (k > 0.66) return abs(((u * 6 + z * 5) % 1 + 1) % 1 - 0.5) < 0.3 ? 'leaf' : undefined;
  if (k < 0.3) return 'olive';
} };

const loosheart = (x, y) => min(hypot(abs(x) - 0.05, y - 0.03) - 0.062, max(abs(x) * 0.75 + abs(y) * 0.66 - 0.075, y - 0.03));
const looscheeks = { paints: { blue: '#8cb0c8', cream: '#e4dcc8', red: '#d42c3c', silver: '#b8bcc4' }, mark(x, y, z, m) {
  const g = y - 0.08;
  if (m === 'fur' && loosheart((x - 0.24) * 0.85, (g + 0.12) * 0.85) < 0) return 'red';
  if (m !== 'pit') return;
  if (loosheart((x + 0.02) * 0.75, (g + 0.45) * 0.75) < 0) return 'blue';
  if (loosheart((x - 0.47) * 0.75, (g + 0.02) * 0.75) < 0) return 'silver';
  if (min(abs(x + 0.4) + abs(g - 0.42), abs(x - 0.44) + abs(g + 0.42)) < 0.12) return 'cream';
} };

// --- P.Craft Studio -------------------------------------------------------------------------------------
const scullimictlan = { paints: { lilac: '#a47cdc' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'helm' && v > 0.7 && abs(v - 0.84 - 0.3 * x * x) < 0.05 && abs(((x * 5.4 + 0.5) % 1 + 1) % 1 - 0.5) < 0.24) return 'lilac';
  } };

const scullikitsune = { paints: { red: '#d0303c' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'helm' && v > 0.74 && v < 1.05 && N(y, z) > 0 && min(line(ax, v, 0, 0.78, 0.2, 1.0, 0.05), line(ax, v, 0, 0.92, 0.08, 1.02, 0.035)) < 0) return 'red';
  if (m === 'blade' && abs(ax - 0.35) < 0.13 && v > 0.1 && v < 0.34) return hypot(ax - 0.36, v - 0.16) < 0.035 ? undefined : 'red';
} };

const scullihyper = { paints: { grey: '#5c5a62', plum: '#7c4494' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'blade' && v < 0.12) return 'grey';
  if (m === 'visor' && (hypot(ax - 0.1, v - 0.62) < 0.045)) return 'plum';
  if (m === 'blade' && hypot(ax - 0.36, v - 0.24) < 0.04) return 'plum';
} };

const scullihaiiro = { paints: { grey: '#a8a8ae', red: '#d82c2c' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'blade' && v < 0.12) return 'grey';
} };

const scullikanketsu = { paints: { red: '#a8242c', cream: '#ece6cc' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (N(y, z) > 0 && m === 'helm' && hypot(x, v - 0.98) < 0.1) return 'red';
  if (m === 'blade' && line(ax, v, 0.34, 0.3, 0.27, 0.0, 0.05) < 0) return 'cream';
} };

const ruaunder = { paints: { spot: '#5438a0' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'face' && v < 0.06 && v > -0.24 && noise(x * 9, v * 9, 3, 2) > 0.64) return 'spot';
} };

/** A five-pointed star, r from the middle to its tips. */
const bobStar = (x, w, r, t) => { const a = atan2(w, x) + t, s = (2 * PI) / 5, k = a - s * round(a / s); return hypot(x, w) * cos(abs(k) - 0.95) - r * 0.6; };
const bobSky = [-0.5, 0.32, 0.17, 0.2, -0.2, 0.68, 0.15, 0.9, 0.12, 0.42, 0.18, 0.5, 0.5, 0.52, 0.16, 0.1, -0.17, 0.2, 0.16, 1.2, 0.4, 0.18, 0.14, 0.7, 0.2, 0.8, 0.12, 0.3];
const bobstarry = (...c) => face({ a: c[0], b: c[1], c: c[2] }, (x, v, ax, m) => { if (m !== 'visor') return; for (let i = 0; i < bobSky.length; i += 4) if (bobStar(x - bobSky[i], v - bobSky[i + 1], bobSky[i + 2] * 1.2, bobSky[i + 3]) < 0) return 'abc'[(i / 4) % 3]; });
const bobstars = bobstarry('#e8ecf4', '#a8d4f0', '#c0c4cc'), bobstarsgold = bobstarry('#f0d890', '#b4e0b0', '#f0c0a0');

const nyartinged = { paints: { soot: '#48464c' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z), n = N(y, z), k = 0.35 * (noise(x * 4, y * 4, z * 4, 11) - 0.5); if ((n > 0.42 && hypot(x, v - 0.12) + k < 1.02) || (x + 0.4 * n - 0.5 * v + k > 0.72 && n > -0.2)) return 'soot'; } };

const natipatch = face({ ink: '#2a282c' }, (x, v, ax, m) => { if (m === 'body' && disc(ax - 0.66, v + 0.1, 0.2, 0.16) < 0) return 'ink'; });
const natimordhau = face({ red: '#d8342c' }, (x, v, ax, m) => { if (m === 'band' && noise(x * 5, v * 5, 1, 12) > 0.56) return 'red'; });
const natihello = face({ red: '#e4382c', ink: '#3a2c2c' }, (x, v, ax, m) => { if (m === 'band' && rect((ax - 0.52) * 0.8 - (v - 0.72) * 0.6, (v - 0.72) * 0.8 + (ax - 0.52) * 0.6, 0.15, 0.3) < 0) return 'red'; if (m === 'body' && ax > 0.6 && noise(x * 6, v * 6, 2, 5) > 0.64) return 'ink'; }, -0.4);

const kreamgregory = { paints: { white: '#f6f4f0', ink: '#242226', blush: '#f0a4a8' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'low' && m !== 'drip') return;
  const ax = abs(x), p = (z - 1.12) * 0.79 + (y + 0.29) * 0.613, front = y < 0.35;
  if (front && disc(ax - 0.17, p - 0.43, 0.075, 0.07) < 0) return 'ink';
  if (front && (hypot(ax - 0.17, p + 0.12) < 0.035 || hypot(ax - 0.28, p + 0.17) < 0.035)) return 'ink';
  if (front && disc(ax - 0.56, p + 0.12, 0.13, 0.05) < 0) return 'blush';
  if (p < -0.12 + 0.04 * sin(x * 14 + y * 9) + (front ? 0.3 * max(0, 1 - ax * 3) : 0) && (front || z < 1.02)) return 'white';
} };
const kreamneapolitan = { paints: { white: '#f4f0ec', pink: '#dc74cc', brown: '#5a3028' }, mark(x, y, z, m) {
  const wob = x + 0.07 * sin(z * 9 + y * 3);
  if (m === 'hand') return x < -0.52 ? 'brown' : x > 0.52 ? 'pink' : undefined;
  if (m === 'body' || m === 'low' || m === 'drip') return wob > 0.34 ? 'pink' : wob > -0.3 ? 'white' : undefined;
} };

const panteragregory = { paints: { ink: '#2c2a30', blue: '#4c94d0' }, mark(x, y, z, m) { if (m !== 'body') return; if (y > 0.45 && N(y, z) < 0.3) return 'blue'; if (sin(9 * y + 4 * z + 5 * noise(x * 2, y * 2, z * 2, 6)) > 0.45) return 'ink'; } };
const panterablue = { paints: { blue: '#3470cc' }, mark(x, y, z, m) { if (m === 'body' && y > 0.4 && z > 0.55 && N(y, z) < 0.3) return 'blue'; } };
const panteracalico = { paints: { ink: '#302a2a', rust: '#b86a2c' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), k = noise(x * 2.6, y * 2.6, z * 2.6, 8);
  if (m === 'face') return x > 0.24 && x < 0.62 && v > 0.42 ? 'ink' : undefined;
  if (m !== 'body') return;
  if (n > 0.28 && v > 0.5) return x > 0.12 ? 'ink' : x < -0.26 ? 'rust' : undefined;
  return y > 0.3 || k > 0.58 ? 'ink' : k < 0.4 ? 'rust' : undefined;
} };

const koboldcoco = { paints: { red: '#e43c2c' }, mark(x, y, z, m) { if (m === 'face' && (z - 1.02) * 0.961 - y * 0.276 < 0.02) return 'red'; } };
const koboldfirst = { paints: { plum: '#b044c0' }, mark(x, y, z, m) { if (m === 'hair' && y > 0.72 && x > -0.2) return 'plum'; } };

const weezingpika = face({ red: '#c83424' }, (x, v) => (disc(x + 0.78, v - 0.12, 0.1, 0.1) < 0 ? 'red' : undefined));

export const ART16 = {
  manecornblue, manecorndark, manecornglint, manecornimp, manecornskull, garbo4derpy, garbo4melon, garbo4acid, garbo4honey,
  garbo4clout, garblankacid, garblankderpy, garblankotg, garblankatom, garblankbus, fvccboi2slime, fvccboi2eva, fvccboi2check,
  fvccboi2grape, fvccboi2choc, typebeast3look, typebeast3teal, typebeast3chin, typebeast3swirl, garbo2black, garbo2red, garbo2spots,
  garbo2mint, grimacefakira, kaibuupika, kaibuurai, kaibuuflag, kaibuuorc, sushislime, sonbuurai, sonbuujoker, sonbuuorc, sonbuudots,
  sonbuuglow, kibuu2tears, skullcapfly, skullcapash, skullcapgoom, skullcaptiger, skullcapcake, potiongears, potionhearts,
  screencapmoth, screencapfloat, screencapwaaa, screencaphell, screencapmouse, purrhearts, purrlolly, purrpunchy, purrtangy, purreva,
  majinflag, majinamber, majinskull, majincrust, dualityblood, reaperseam, ribbitdart, ribbitgalactus, ribbithighc, zombrofresh,
  blazeredblob, broblankfist, skelekrewface, soldierring, soldierwave, soldiertriangle, soldiersquare, soldiercross, kloeye,
  klospots, jinxbands, arthurheart, arthurheart1987, arthurrainbow, arthurdots, killerscars, killertabby, killerstripes,
  ursabranches, ursaskog, nestflag, nestspeckle, screampolice, screamsuit, screambasket, screambeach, screampunch, grimpumpkin,
  eggsnackman, eggtearaway, eggfunnyheart, eggfunnystar, eggrevelstar, eggrevelsad, gelhorizon, gelooze, bigustranger,
  biguconcussion, bigutelevision, numbblacklight, numbarea, numbmuertos, witchaether, witchbetta, witchsiren, witchquercus,
  witchleshen, birdamerica, turtlecollapse, gripstergummy, wilsonrainbow, scoopsparrot, scoopsswirl, podlingpatina, derpsplash,
  kaimuraibetheone, kaimuraianalog, kaimurailaser, kaimuraihaiiro, kaimuraipanels, geinekokabuki, geinekounderground, geinekomaple,
  geinekomendy, donscandi, donunderground, donmictlan, tribefirefly, tribelava, tribescandi, tribenorman, tribegreenie, troopercandy,
  yaghole, cherryquinn, cherryfourth, cherrybuu, cherrycapsule, cherryzee, leafkeysunrise, leafkeygold, leafkeystar, leafkeydots,
  leafkeylakers, serenitypride, chompaghost, harvestspots, harveststance, harvestdank, looscheeks, scullimictlan, scullikitsune,
  scullihyper, scullihaiiro, scullikanketsu, ruaunder, nyartinged, bobstars, bobstarsgold, natipatch, natimordhau, natihello,
  kreamgregory, kreamneapolitan, panteragregory, panterablue, panteracalico, koboldfirst, koboldcoco, weezingpika,
};
