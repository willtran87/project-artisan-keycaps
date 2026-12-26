// Painted artwork for the sculpts in models50.js and models51.js. Same format as art.js,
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

/** The top face with the front below it, drawn as one sheet; other sides get draw(±0.74, up, 0.74). */
const canvas = (paints, draw) => ({ paints, mark(x, y, z) { const w = z > 0.95 ? y - 0.03 : -0.72 - (0.98 - z); return z > 0.95 || (y < 0 && abs(y) > abs(x)) ? draw(x, w, abs(x), z) : draw(x > 0 ? 0.74 : -0.74, y, 0.74, z); } });

const speck = (names, k, r, seed) => (x, y, z) => { const [u, w] = flat(x, y, z), i = floor(u * k), j = floor(w * k), h = noise(i * 5.7, j * 3.9, 1, seed), g = noise(i * 3.1, j * 7.3, 2, seed); return hypot(u * k - i - 0.15 - 0.7 * h, w * k - j - 0.15 - 0.7 * g) < r * 3.4 * (g - 0.42) ? names[floor(h * 97) % names.length] : undefined; };

// Level caps: black and bone, a quarter of the cap at a time; the mask runs against the hood around it.
const LEVEL_CHECK = { bone: '#d4cabc', coal: '#33312f' };
const levelcheck = { paints: LEVEL_CHECK, mark(x, y, z, m) { const l = x < 0.02, up = V(y, z) > 0.21 || y > 0.6; if (m === 'chest') return l ? 'bone' : 'coal'; return (m === 'body' || m === 'side') === (l === up) ? 'coal' : 'bone'; } };
const woodscheck = { paints: LEVEL_CHECK, mark(x, y, z, m) { const l = x < 0.02; if (m === 'hair') return l ? 'bone' : 'coal'; if (m === 'face' || m === 'eye') return l ? 'coal' : 'bone'; return (V(y, z) > 0.62 || y > 0.6) === l ? 'coal' : 'bone'; } };
const profanecheck = { paints: LEVEL_CHECK, mark(x, y, z, m) { const l = x < 0.02; if (m === 'face' || m === 'thorn' || m === 'spike') return l ? 'coal' : 'bone'; return (m === 'body' && (V(y, z) > 0.72 || y > 0.75)) === l ? 'coal' : 'bone'; } };

// Level caps: Eden. Red paint, dabbed on in long points. Masks are drawn in their own coordinates.
const LEVEL_EDEN = { red: '#c81c28', teal: '#1c847c', olive: '#94a468', moss: '#3c5438' };
const shroudPaint = (draw) => (x, v, ax, m) => draw(x / 1.11, (v - 0.21) / 1.11, ax / 1.11, m, x, v);
const oculuseden = face(LEVEL_EDEN, shroudPaint((x, w, ax, m) => { if (m !== 'face') return; const p = x + 0.02, q = w - 0.05; if (abs(p) ** 0.52 + abs(q) ** 0.52 < 0.81) return 'red'; if (disc(x, w, 0.49, 0.6) > 0) return 'teal'; }));
const dolleden = face(LEVEL_EDEN, shroudPaint((x, w, ax, m) => {
  if (m !== 'face') return;
  if ((w > 0 && w < 0.54 && ax < 0.02 + 0.06 * (0.54 - w)) || (abs(w + 0.09) < 0.15 - 0.3 * ax && ax < 0.44) || (abs(w + 0.09) < 0.035 && ax < 0.44) || (w < 0 && w > -0.42 && ax < 0.2 - 0.12 * max(0, -0.2 - w)) || (w <= -0.42 && ax < 0.13 + 0.8 * (w + 0.42))) return 'red';
  if (disc(x, w, 0.49, 0.6) > 0) return 'teal';
}));
const woodseden = face(LEVEL_EDEN, (x, v, ax, m) => { const w = v - 0.42; if (m === 'body') { const k = noise(x * 7, v * 2, woodsmanDepth(x), 6); return k > 0.58 ? 'olive' : k < 0.3 ? 'moss' : undefined; } if (m === 'face') { if (ax < 0.06 && w > 0) return 'red'; if (abs(w + 0.16) < 0.13 - 0.17 * ax || (ax < 0.1 && w < 0.05)) return 'red'; if (w < -0.27 && ax > 0.35) return 'teal'; } if (m === 'lip') { if (ax < 0.045 + 0.3 * max(0, v + 0.26)) return 'red'; if (v < -0.44) return 'teal'; } }, -9);
const woodsmanDepth = (x) => 1 + 0.3 * x;
const profaneeden = face(LEVEL_EDEN, (x, v, ax, m) => { if (m === 'body') { const a = abs(ax - 0.2), b = abs(v - 0.44); if (a < 0.13 && b < 0.19 && (a < 0.03 || b < 0.03 || a + b < 0.08)) return 'red'; } if (m === 'face') { const w = v + 0.22; if ((w > 0.13 && ax < 0.06 + 0.9 * (w - 0.13)) || (ax < 0.035 && w > -0.26)) return 'red'; } });

// Level caps: Decamp. Red skin brushed over purple, and dark blots on the pale parts.
const LEVEL_DECAMP = { plum: '#7464b4', night: '#40304c', red: '#d83038', blot: '#3c4038', bone: '#d0c6ac', teal: '#1c4c5c' };
const decampChest = (x, v) => { const w = x - 0.42 * max(-2, min(2, round(x / 0.42))); return hypot(w, v + 0.86) + 0.12 * noise(x * 9, v * 9, 1, 3) < 0.19 ? 'blot' : undefined; };
const OCULUS_EYES = [[0.23, 0.32], [-0.29, 0.09], [0.23, -0.24]];
const oculusdecamp = face(LEVEL_DECAMP, shroudPaint((x, w, ax, m, X, v) => { if (m === 'chest') return decampChest(X, v); if (m !== 'face') return; const k = noise(x * 7, w * 7, 1, 5); let r = 9; for (const [a, b] of OCULUS_EYES) r = min(r, hypot(x - a, (w - b) * 1.15)); if (r < 0.17 + 0.12 * k) return k > 0.5 ? 'plum' : 'night'; if (disc(x, w, 0.49, 0.6) > -0.05 * k) return 'plum'; }), -0.6);
const dogdecamp = face(LEVEL_DECAMP, shroudPaint((x, w, ax, m, X, v) => { if (m === 'chest') return decampChest(X, v); if (m !== 'face') return; const k = noise(x * 5, w * 9, 1, 7); if (w > 0.12 && ax < 0.12 + 0.6 * max(0, w - 0.25) + 0.12 * k && w < 0.54) return k > 0.22 ? 'red' : 'plum'; if (hypot(ax - 0.33, w - 0.19) < 0.23) return 'night'; if (w < 0.1 && k > 0.74) return 'red'; }), -0.6);
const woodsdecamp = face(LEVEL_DECAMP, (x, v, ax, m) => { if (m === 'body') return noise(x * 6.5 + 0.6 * v, v * 2.2, 1, 6) > 0.56 || (v > -0.35 && hypot(ax - 0.12, v + 0.3) > 0.32 && hypot(ax - 0.12, v + 0.3) < 0.44 && ax < 0.5) ? 'bone' : undefined; if (m === 'hair') return v > 0.88 && noise(x * 3, v * 14, 1, 2) > 0.45 ? 'bone' : undefined; if (m !== 'face') return; const w = v - 0.42, r = hypot((ax - 0.31) * 0.8, w - 0.04), k = noise(x * 7, v * 7, 1, 5); if (r < 0.14 + 0.04 * k) return 'night'; if (r < 0.19 + 0.08 * k || w < -0.27 + 0.08 * k) return 'plum'; }, -9);
const profanedecamp = face(LEVEL_DECAMP, (x, v, ax, m, _, y) => { const k = noise(x * 8, v * 6, 1, 5); if (m === 'body' && v < 0.7 && y < 0.6) { const d = v + 1.1 * ax - 0.36; if (d < 0.35 * k + 0.05 || v < -0.45 + 0.7 * k) return 'bone'; } if (m === 'face') { const w = v + 0.22; if (w > 0.24 || (abs(w + 0.02) < 0.17 && ax < 0.3 && k > 0.42)) return 'plum'; } }, -9);

// Bro Caps: Defender Class. Paint knocked off the edges; the Corrupted one glows green where it was hit.
const defenderworn = { paints: { bare: '#a49c94', deep: '#1c5cb4' }, mark(x, y, z, m) { if (m !== 'body') return; const k = noise(x * 9, y * 9, z * 9, 4), g = noise(x * 3, y * 3, z * 3, 8); if (z > 1.1 && k > 0.76 && g > 0.5) return 'bare'; } };
const defendercorrupt = { paints: { slime: { c: '#24c83c', glow: '#24c83c' }, bare: '#8c8a88' }, mark(x, y, z, m) { const k = noise(x * 8, y * 8, z * 8, 4); if (m === 'scrap' && x > 0.68 && k > 0.4) return 'slime'; if (m === 'body' && z > 1.12 && k > 0.78) return 'bare'; } };

// Bro Caps: Tongue Pilot. The mask with its painted eyes, tears and mouth.
const pilotmask = { paints: { ink: '#1c1a1f', tear: '#6c4c9c' }, mark(x, y, z, m) { if (m !== 'mask') return; const v = V(y, z), a = abs(x + 0.2), q = v - 0.89; if (abs(q) < 0.034 && abs(a - 0.16) < 0.085) return 'ink'; if (abs(a - 0.16) < 0.035 && abs(q) > 0.06 && abs(q) < 0.16) return 'tear'; if (abs(q + 0.21) < 0.03 && a < 0.085) return 'ink'; } };
const pilotblood = { paints: { blood: '#cc1c20' }, mark(x, y, z, m) { const k = noise(x * 6, y * 6, z * 6, 5); if (m === 'tooth' && k > 0.5) return 'blood'; if (m === 'gum' && k > 0.72) return 'blood'; if (m === 'body' && k > 0.86) return 'blood'; } };

/** Blood spread over a pilot: thick on the teeth, a few drops on the face. */
const undeadspree = { paints: { blood: '#bc1a22' }, mark(x, y, z, m) {
  const v = V(y, z), h = noise(x * 6, v * 5, 1, 4);
  if (m === 'tooth') return h > (v > 0 ? 0.6 : 0.5) ? 'blood' : undefined;
  if (m === 'hair') return v > 0.1 && h > 0.62 ? 'blood' : undefined;
  if (m === 'skin') return noise(x * 11, v * 11, 2, 9) > 0.8 || (v > 0.1 && h > 0.55) ? 'blood' : undefined;
  if (m === 'body') return v < -0.5 && noise(x * 9, z * 9, y * 4, 6) > 0.78 ? 'blood' : undefined;
} };

const warblood = { paints: { blood: '#a8141c' }, mark(x, y, z, m) {
  const v = V(y, z), h = noise(x * 7, v * 6, 1, 7);
  if (m === 'tooth' || m === 'gum') return h > 0.5 ? 'blood' : undefined;
  if (m === 'face') return noise(x * 12, v * 12, 2, 5) > 0.76 ? 'blood' : undefined;
  if (m === 'body' || m === 'frame') return v < 0 && noise(x * 8, v * 8, 3, 2) > 0.76 ? 'blood' : undefined;
} };

/** White stripe down the block on the brow, and the cross vein of a comic-book temper on the cheek. */
const warstripe = face({ white: '#f4f2ec', vein: '#dc3a34' }, (x, v, ax, m) => {
  if (m === 'block') return x < -0.08 ? 'white' : undefined;
  if (m === 'face') { const p = x + 0.3, q = v + 0.24; if (abs(p) < 0.075 && abs(q) < 0.075 && min(abs(abs(p) - 0.03), abs(abs(q) - 0.03)) < 0.016) return 'vein'; }
}, 0.2);

/** The lightning flash over one eye. */
const eggstarman = face({ red: '#c81e24', blue: '#3858a0' }, (x, v, ax, m) => {
  if (m !== 'face' && m !== 'eye') return;
  const d = (o) => min(poly(x - o, v, [-0.02, 0.5, -0.36, 0.08, -0.2, 0.06, -0.12, 0.26]), poly(x - o, v, [-0.24, 0.14, -0.04, 0.16, -0.2, -0.54, -0.28, -0.08, -0.42, -0.04]));
  return d(0) < 0 ? 'red' : d(-0.05) < 0 ? 'blue' : undefined;
}, 0.1);

/** Two fangs and three teeth painted on the jaw. */
const pinbotfangs = { paints: { ivory: '#ece8dc' }, mark(x, y, z, m) {
  const Z = z - 0.95, v = y * 0.94 + Z * 0.342, ax = abs(x);
  if (m !== 'jaw') return;
  return min(poly(ax, v, [0.44, -0.44, 0.68, -0.42, 0.7, -0.52, 0.54, -0.84, 0.5, -0.6]), disc(x, v + 0.52, 0.075, 0.085), disc(ax - 0.21, v + 0.51, 0.075, 0.085)) < 0 ? 'ivory' : undefined;
} };

/** Grease run down from the pins. */
const pinbotrust = { paints: { grease: '#33282c' }, mark(x, y, z, m) {
  const Z = z - 0.95, v = y * 0.94 + Z * 0.342;
  if ((m !== 'face' && m !== 'jaw') || Z * 0.94 - y * 0.342 < 0) return;
  const w = 0.07 * noise(x * 14, v * 6, 1, 3) - 0.01;
  return min(line(x, v, -0.56, 0.7, -0.57, 0.44, w), line(x, v, 0.58, 0.72, 0.56, 0.4, w), line(x, v, -0.6, -0.2, -0.55, -0.36, w), line(x, v, 0.62, -0.22, 0.6, -0.38, w), line(x, v, -0.5, -0.02, -0.3, -0.06, w)) < 0.02 ? 'grease' : undefined;
} };

/** Black flames licking over the sides and the front. */
const creepbotflame = { paints: { black: '#1c1a26' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'shell') return;
  const [u, w] = flat(x, y, z);
  return sin(u * 11 + 5 * noise(u * 2.4, w * 3, 1, 6)) > 0.35 + 1.1 * abs(w < -4 ? w + 9 - 0.45 : z > 0.95 ? 0.3 : w - 0.6) ? 'black' : undefined;
} };

/** Purple marks over and under each eye, a black dash and a spot below the beak. */
const duckbroface = { paints: { violet: '#7c5cac', ink: '#242226' }, mark(x, y, z, m) {
  if (m !== 'mask') return;
  const ax = abs(x);
  if (min(poly(ax, z, [0.42, 1.12, 0.6, 1.14, 0.52, 1.34]), poly(ax, z, [0.52, 0.62, 0.7, 0.62, 0.66, 0.26]), disc(x, z - 0.42, 0.09, 0.05)) < 0) return 'violet';
  return disc(ax - 0.6, z - 0.68, 0.09, 0.028) < 0 ? 'ink' : undefined;
} };

/** Light caught in two polished steel eyes. */
const jawlessglint = face({ glint: '#f0f0f4' }, (x, v, ax, m) => (m === 'eye' && disc(x - 0.45 * Math.sign(x) + 0.05, v - 0.45, 0.06, 0.035) < 0 ? 'glint' : undefined));

// Clown paint: blue diamonds above and below the eyes, red round the mouth.
const greenonijoker = face({ blue: '#2c6c94', red: '#d43440' }, (x, v, ax, m) => {
  if (m !== 'body') return;
  if (abs(ax - 0.42) * 1.1 + abs(v + 0.25) * 0.8 < 0.1 || abs(ax - 0.36) * 1.1 + abs(v - 0.15) * 0.8 < 0.09) return 'blue';
});

// Teal over the crown, purple beside the cheeks.
const garborhype = { paints: { teal: '#2fb3bd', plum: '#6b3f8c' }, mark(x, y, z, m) { if (m !== 'body') return; const v = V(y, z), ax = abs(x); if (v > 0.32 && N(y, z) > 0.12 && ax < 0.62 + 0.04 * sin(v * 30)) return 'teal'; if (ax > 0.74 && v > -0.3 && v < 0.25 + 0.05 * sin(z * 20)) return 'plum'; } };
const garboreva = { paints: { deep: '#5a2f8e', blood: '#b8242c' }, mark(x, y, z, m) { const v = V(y, z), ax = abs(x); if (m === 'body' && v < 0.1) return 'deep'; if ((m === 'mask' || m === 'body') && N(y, z) > 0.2 && abs(ax - 0.62) < 0.035 && v > 0.42 && v < 0.72) return 'blood'; } };

// Violet lightning over a white key.
const flippertetsuo = { paints: { bolt: '#9a62cf', blood: '#c22026' }, mark(x, y, z, m) {
  if (m === 'fish' || m === 'head') return x > 0.0 - 0.6 * (y + 0.05) && y < 0.12 ? 'blood' : undefined;
  if (m === 'line') return;
  const [u, w] = flat(x, y, z), k = u - 5 * round(u / 5), q = z > 0.95 ? w : w < -4 ? w + 9 : w;
  if (z > 0.95) return stroke(x, y, [-0.74, -0.34, -0.62, -0.52, -0.66, -0.62, -0.5, -0.8], 0.028) < 0 || stroke(x, y, [0.76, 0.66, 0.6, 0.52, 0.68, 0.42, 0.62, 0.3], 0.028) < 0 ? 'bolt' : undefined;
  return stroke(k, q, [-0.8, 0.85, -0.42, 0.62, -0.5, 0.5, -0.1, 0.42, -0.22, 0.24, 0.1, 0.08], 0.035) < 0 || stroke(k, q, [-0.42, 0.62, -0.16, 0.74, 0.1, 0.62, 0.3, 0.7], 0.03) < 0 || stroke(k, q, [0.35, 0.16, 0.6, 0.3, 0.82, 0.24], 0.03) < 0 ? 'bolt' : undefined;
} };

// Pink wafers in the corners, and a scoop of each flavour.
const flipperdessert = { paints: { pink: '#ee9cc0', cocoa: '#7c4a30', cream: '#f3ead8' }, mark(x, y, z, m) {
  if (m === 'top') return disc(x + 0.56, y - 0.56, 0.12, 0.09) < 0 || disc(x - 0.5, y - 0.58, 0.12, 0.08) < 0 || disc(x - 0.52, y + 0.5, 0.13, 0.09) < 0 ? 'pink' : undefined;
  if (m === 'fish') return y < -0.08 ? 'cocoa' : 'cream';
} };

// Teal brow, purple and teal across the back.
const garblankhype = { paints: { teal: '#2ba9b8', plum: '#7a4796', plumfoot: '#5c4a9a' }, mark(x, y, z, m) {
  if (m !== 'body') return; const f = (z - 0.6) * cos(0.88) - y * sin(0.88), v = y * cos(0.88) + (z - 0.6) * sin(0.88);
  if (f > 0.29) return v > 0.06 ? 'teal' : v < -0.7 ? 'plumfoot' : undefined;
  if (z > 1.0) return abs(x) < 0.45 && y < 0.35 ? 'plum' : y > 0.35 ? 'teal' : undefined;
  return y > 0.2 ? 'teal' : undefined;
} };

const pandarcorgi = { paints: { cream: '#e8cba4' }, mark(x, y, z, m) { const v = V(y, z); if (m === 'mask' && v > 0.24) return 'cream'; if (m === 'body' && N(y, z) > 0.05 && v > 0.95) return 'cream'; } };
const pandarrat = face({ berry: '#8f2146', soot: '#33302f' }, (x, v, ax, m) => { if (m === 'blaze') return v > 0.5 ? 'soot' : undefined; if (m !== 'chin') return; return disc(x - 0.7, v + 0.66, 0.07, 0.05) < 0 || disc(x - 0.6, v + 0.86, 0.045, 0.06) < 0 || disc(x + 0.66, v + 0.72, 0.07, 0.055) < 0 || disc(x - 0.4, v + 0.94, 0.04, 0.03) < 0 || disc(x + 0.45, v + 0.96, 0.05, 0.035) < 0 ? 'berry' : undefined; });
const pandarhype = face({ teal: '#2f9fa6', plum: '#6a3d86' }, (x, v, ax, m) => { if (m === 'blaze') return disc(x - 0.02, v - 0.72, 0.09, 0.1) < 0 ? 'plum' : undefined; if (m !== 'chin') return; const p = (ax - 0.68) * 0.8 + (v + 0.72) * 0.6, q = (v + 0.72) * 0.8 - (ax - 0.68) * 0.6; return disc(p, q, 0.12, 0.05) < 0 || disc(ax - 0.42, v + 0.94, 0.04, 0.1) < 0 ? 'teal' : undefined; });

// Orange and green at the corners, olive fur under the chin, blood on the teeth.
const beastreva = { paints: { orange: '#e8862a', green: '#4fae34', olive: '#7c7d2c', blood: '#b8202c' }, mark(x, y, z, m) {
  const v = V(y, z), ax = abs(x);
  if (m === 'body') return v < -0.55 ? (ax < 0.42 ? 'olive' : 'orange') : ax > 0.72 && y > 0.1 ? (y > 0.5 ? 'green' : 'orange') : undefined;
  if (m === 'tooth' || m === 'bead') return noise(x * 6, v * 5, 1, 3) > 0.56 ? 'blood' : undefined;
  if (m === 'tongue') return disc(x + 0.08, v + 0.54, 0.13, 0.05) < 0 ? 'blood' : undefined;
} };
const beastrtar = { paints: { blood: '#c01820' }, mark(x, y, z, m) { if (m === 'tooth' && V(y, z) < -0.5 + 0.06 * sin(x * 30)) return 'blood'; } };

// Moon, drops and a star on the white, as on the lettered kind.
const smeggoo = { paints: { ink: '#1b191c' }, mark(x, y, z, m) {
  if (m !== 'shell' || y > -0.5 || abs(x) > -y) return; const w = (z - 0.22) * 0.8;
  if (hypot(x + 0.66, w) < 0.13 && hypot(x + 0.59, w - 0.05) > 0.11) return 'ink';
  for (const a of [-0.36, -0.09, 0.17]) if (hypot(x - a, w + 0.02) < 0.075 || (abs(x - a) < 0.07 - 0.5 * w && w > 0 && w < 0.14)) return 'ink';
  if (hypot(x - 0.39, w - 0.08) < 0.045 || hypot(x - 0.39, w + 0.07) < 0.045) return 'ink';
  const p = abs(x - 0.65), q = abs(w); if (p < 0.15 && q < 0.15 && (p + 0.015) * (q + 0.015) < 0.0042) return 'ink';
} };
const smegmelon = { paints: { seed: '#1d1418' }, mark(x, y, z, m) { const Z = z - 0.55, v = y * cos(0.5) + Z * sin(0.5); if (z < 0.6) return; if (disc(abs(x) - 0.36, v - 0.24, 0.07, 0.13) < 0 || disc(x - 0.14, v + 0.36, 0.07, 0.07) < 0 || disc(x - 0.06, v + 0.62, 0.08, 0.07) < 0) return 'seed'; } };

// Plastic gone thin in patches, and flecks on the tongue.
const goonbag2film = { paints: { thin: { c: '#a9a9a6', clear: 0.35 }, fleck: '#e6cfd0' }, mark(x, y, z, m) {
  if (m === 'body') return noise(x * 6.5, y * 6.5, z * 4.5, 7) > 0.62 ? 'thin' : undefined;
  if (m === 'tongue') return noise(x * 17, y * 17, z * 17, 3) > 0.7 ? 'fleck' : undefined;
} };
const goonbag2fleck = { paints: { fleck: '#b9b0c8' }, mark(x, y, z, m) { return m === 'tongue' && noise(x * 17, y * 17, z * 17, 3) > 0.7 ? 'fleck' : undefined; } };

const brianfleck = { paints: { fleck: '#a8d8a8' }, mark(x, y, z, m) { return m === 'tongue' && noise(x * 17, y * 17, z * 17, 5) > 0.72 ? 'fleck' : undefined; } };

const refluxfleck = { paints: { fleck: '#c8f0e4' }, mark(x, y, z, m) { return m === 'tongue' && noise(x * 16, y * 16, z * 16, 5) > 0.74 ? 'fleck' : undefined; } };

// Three ribs a side over a heart seen from the front.
const giantRibs = (x, y, z) => { const ax = abs(x), w = z > 1.08 ? 0 : (1.14 - z) * 0.16, r = 0.042 + 0.02 * min(1, max(0, (ax - 0.3) * 2.4)); for (const b of [0.5, 0.24, -0.02]) if (abs(y - b * (1 + w * 2) + w + 0.1 * (0.7 - min(ax, 0.7)) * (x > 0 ? -1 : 1)) < r && ax > 0.3) return true; return false; };
const giantheart = { paints: { rib: '#f2eeec', flesh: '#b86a78', vessel: '#3a9cdc', vein: '#28628c', blood: '#d01c30' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (y > -0.35 && giantRibs(x, y, z)) return 'rib';
  if (z < 1.05 || y < -0.35) return;
  if (stroke(x, y, [-0.04, 0.12, 0.0, 0.34, 0.1, 0.5, 0.26, 0.52], 0.085) < 0) return 'vessel';
  if (stroke(x, y, [-0.12, 0.3, -0.06, 0.5, 0.06, 0.62], 0.07) < 0) return 'blood';
  if (stroke(x, y, [-0.2, -0.12, -0.02, -0.04, 0.14, 0.08], 0.028) < 0 || stroke(x, y, [-0.02, -0.04, 0.1, -0.06], 0.024) < 0) return 'vein';
  if (disc(x - 0.02, y - 0.2, 0.36, 0.36) < 0) return 'flesh';
} };
// A crumpled little body, folds and all.
const giantnaught = { paints: { husk: '#d8c094', fold: '#7c5c38', dark: '#4a3422' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 1.05 || y < -0.3) return;
  const d = disc(x + 0.02 - 0.35 * (y - 0.2), y - 0.18, 0.2 + 0.16 * noise(x * 6, y * 6, 1, 2), 0.42);
  if (d > 0) return;
  if (disc(x + 0.16, y - 0.38, 0.06, 0.07) < 0) return 'dark';
  return noise((x - 0.35 * y) * 15, y * 5, 2, 9) > 0.55 || d > -0.03 ? 'fold' : 'husk';
} };

// --- Gothcaps: Sunken Furball: what each cat has in its eyes and on its forehead ---
const furballSwirl = (p, q) => { const r = hypot(p, q); return r < 0.165 && sin(r * 62 - atan2(q, p)) > 0.1; };
const furballCross = (x, w) => min(line(x, w, 0.03, 0.42, -0.015, 0.17, 0.026), line(x, w, -0.075, 0.26, 0.085, 0.24, 0.026));
const furballCat = (paints, draw) => ({ paints, mark(x, y, z, m) { if (z < 1.0) return m === 'body' || m === 'top' ? draw(9, 9, 9, 9, m, x, y, z) : undefined; const w = y - 0.02; return draw(x, w, x - (x > 0 ? 0.255 : -0.255), w - 0.17, m, x, y, z); } });
const furballferal = furballCat({ ink: '#232226', pale: '#a4a8a0', star: '#e8eaec' }, (x, w, p, q, m, X, Y, Z) => {
  if (m === 'eye') return furballSwirl(p, q) ? 'pale' : 'ink';
  if (m === 'cat') return furballCross(x, w) < 0 ? 'ink' : undefined;
  return furballDust(X, Y, Z);
});
const furballDust = speck(['star'], 6, 0.17, 5);
const furballwraith = furballCat({ glint: { c: '#30f4dc', glow: '#30f4dc' }, ash: '#8c8c98', opal: { c: ['#2c7cf0', '#28b4f4', '#7c50f0'], mix: 'marble', scale: 4, flake: '#8cf4fc', density: 0.4 }, soot: '#2c2430' }, (x, w, p, q, m, X, Y, Z) => {
  if (m === 'eye') return abs(p * q) < 0.0011 && max(abs(p), abs(q)) < 0.165 ? 'glint' : undefined;
  if (m === 'cat') return furballCross(x, w) < 0 ? 'ash' : undefined;
  const n = noise(X * 5, Y * 5, Z * 5, 3);
  if (Z > 0.72) return n + 0.5 * noise(X * 11, Y * 11, Z * 11, 4) > 0.72 + 0.35 * hypot(X - 0.25, Y + 0.45) ? 'opal' : undefined;
  return noise(X * 7, Y * 7, Z * 4, 6) > 0.5 + 0.55 * abs(X - 0.55) + 0.12 * (Y > -0.7 ? 1 : 0) ? 'soot' : undefined;
});
const furballjingles = furballCat({ slit: '#17171f', pink: '#fc4cd0' }, (x, w, p, q, m) => {
  if (m === 'eye') { if (disc(p, q, 0.05, 0.15) < 0) return 'slit'; }
  const a = abs(x + 0.35), b = w - 0.47; if (min(hypot(a - 0.075, b - 0.05) - 0.085, max(a * 0.8 + abs(b) * 0.62 - 0.125, b - 0.05)) < 0) return 'pink';
});
const FURBALL_GEM = [-0.145, 0.03, -0.085, 0.115, 0.085, 0.115, 0.145, 0.03, 0, -0.14], FURBALL_LIP = [-0.13, 0.05, -0.1, -0.01, -0.03, -0.01, 0, 0.05, 0.03, -0.01, 0.1, -0.01, 0.13, 0.05];
const furballtiffany = furballCat({ gem: '#2c80c4', edge: '#8cd4ec', ink: '#1a1c24' }, (x, w, p, q, m) => {
  if (m === 'eye') return poly(p, q, FURBALL_GEM) > 0 ? undefined : abs(q - 0.03) < 0.014 || abs(abs(p) - (q + 0.14) * 0.36) < 0.012 ? 'edge' : 'gem';
  if (m === 'cat' && stroke(x, w + 0.03, FURBALL_LIP, 0.024) < 0) return 'ink';
});
const furballbeige = furballCat({ red: '#e02840', ink: '#1c1a20' }, (x, w, p, q, m) => (m === 'eye' ? (furballSwirl(p, q) ? 'red' : undefined) : m === 'cat' && furballCross(x, w) < 0 ? 'ink' : undefined));

// --- Gothcaps: Sunken Fleurcap: opal flakes of every color under the lid ---
const fleurcapFlakes = speck(['ember', 'grass', 'sea', 'sun', 'blue', 'ember', 'grass'], 10, 0.6, 4);
const fleurcapfire = { paints: { ember: '#f4582c', grass: '#38c458', sea: '#1c8c9c', sun: '#f4c43c', blue: '#3450d8' }, mark: (x, y, z, m) => (m === 'top' ? fleurcapFlakes(x, y, z) : undefined) };

// --- Gothcaps: Sunken Heartbreak: ink run down the front, and two ways to cry ---
const HEARTBREAK_RUN = [-0.6, 0.42, -0.44, 0.3, -0.28, 0.38, -0.12, 0.2, 0.06, 0.24, 0.24, 0.16, 0.4, 0.32, 0.58, 0.28];
const heartbreaksick = { paints: { ink: '#1c141a', stain: '#7c1c4c' }, mark(x, y, z, m) {
  if (y > -0.5 || m === 'seal' || z > 1.08) return;
  if (abs(x) < 0.66 && abs(z - 0.56 - 0.03 * sin(x * 11)) < 0.075) return 'ink';
  for (let i = 0; i < HEARTBREAK_RUN.length; i += 2) if (line(x, z, HEARTBREAK_RUN[i], 0.55, HEARTBREAK_RUN[i], HEARTBREAK_RUN[i + 1], 0.055) < 0) return 'ink';
  if (z > 0.55 && abs(x) < 0.5 - 0.5 * (z - 0.55)) { const n = noise(x * 13, 1, z * 1.4, 5); if (n > 0.56) return 'ink'; if (n > 0.46) return 'stain'; }
} };
const heartbreakDust = speck(['star'], 7, 0.2, 5), HEARTBREAK_LID = [-0.15, 0.05, -0.08, -0.015, 0.04, -0.03, 0.14, 0.02];
const heartbreaksad = { paints: { star: '#d4dce8', ink: '#1a1a20', tear: '#2c9ce8' }, mark(x, y, z, m) {
  const w = y - 0.01, p = abs(x) - 0.34, q = w - 0.12;
  if (m === 'seal' && z > 1) return stroke(x > 0 ? p : -p, q, HEARTBREAK_LID, 0.028) < 0 ? 'ink' : min(line(p, q, -0.02, -0.1, -0.03, -0.14, 0.036), line(p, q, 0.07, -0.08, 0.08, -0.17, 0.04)) < 0 ? 'tear' : undefined;
  if (m !== 'seal') return heartbreakDust(x, y, z);
} };
const heartbreakblind = { paints: { red: '#e02c34', pale: '#f4c0b8', ink: '#1e1a1e' }, mark(x, y, z, m) {
  if (m !== 'seal' || z < 1) return;
  const p = abs(x) - 0.38, q = y - 0.12, r = hypot(p, q);
  if (r < 0.12 && q < 0.075) return r > 0.045 && r < 0.078 ? 'pale' : 'red';
  if (min(line(p, q, -0.07, -0.08, -0.07, -0.2, 0.026), line(p, q, 0, -0.08, 0, -0.28, 0.034), line(p, q, 0.06, -0.08, 0.06, -0.16, 0.024)) < 0) return 'ink';
} };

// --- Gothcaps: Sunken Necrocap: a cloud of light behind the sign ---
const necrocapfaerie = { paints: { sky: { c: ['#3c8cf0', '#4cb4f8', '#6c78f0'], mix: 'marble', scale: 3, flake: '#d4f4fc', density: 0.4 }, pearl: { c: ['#b4c8ec', '#8cb0e8', '#d0b8ec'], mix: 'marble', scale: 4, flake: '#fcf4d0', density: 0.4 } }, mark(x, y, z, m) {
  if (m === 'seal') return;
  const n = noise(x * 5, y * 5, z * 5, 6);
  if (z > 1) return hypot(x, y) < 0.3 + 0.4 * n ? 'pearl' : n > 0.6 ? 'sky' : undefined;
  return noise(x * 4, y * 4, z * 2.2, 8) > 0.6 && z > 0.2 ? 'sky' : undefined;
} };

// --- Gothcaps: Grave Robber: resin poured over resin; the holes show what is underneath ---
/** Blobs: x, height, half-width, half-height, tilt. */
const robberBlobs = (x, w, list) => { let d = 9; for (let i = 0; i < list.length; i += 5) { const a = x - list[i], b = w - list[i + 1], t = list[i + 4]; d = min(d, disc(a + b * t, b, list[i + 2], list[i + 3])); } return d; };
const ROBBER_SUIT = [-0.76, 0.42, 0.09, 0.2, -0.3, -0.5, 0.2, 0.08, 0.2, 0.5, -0.3, 0.5, 0.17, 0.11, -0.6, -0.06, 0.24, 0.1, 0.2, 0.7, 0.1, 0.52, 0.09, 0.14, 0.4, 0.34, 0.34, 0.09, 0.22, -0.4, 0.42, 0.56, 0.16, 0.08, 0.3, 0.7, 0.32, 0.1, 0.22, 0.3, 0.88, 0.12, 0.07, 0.12, 0, -0.82, 0.08, 0.1, 0.08, 0, 0.14, 0.08, 0.13, 0.07, 0];
const robbersuit = { paints: { band: '#2c62a4', deep: '#3c5c6c', camo: '#a89880' }, mark(x, y, z, m) {
  if (m !== 'body' || z > 1.16) return;
  const u = abs(x) > abs(y) ? -y : x;
  if (z > 0.7 + 0.03 * sin(u * 4)) return 'band';
  return robberBlobs(u, z, ROBBER_SUIT) < 0 ? 'camo' : 'deep';
} };
/** A brown coat over the front and the front half of the top, windows cut in it, sea and gold behind. */
const ROBBER_WINDOWS = [-0.52, 0.66, 0.2, 0.3, 0.1, 0.18, 0.36, 0.17, 0.24, -0.1, -0.66, 0.2, 0.2, 0.22, 0, 0.08, 0.02, 0.44, 0.16, 0];
const robberCoat = (paints) => ({ paints, mark(x, y, z, m) {
  if (m !== 'body') return;
  const n = noise(x * 5, y * 5, z * 5, 4), g = noise(x * 9, y * 9, z * 9, 7);
  if (z > 1.17) { if (y > 0.5 + 0.2 * n || (x > 0.42 && g > 0.62)) return 'gold'; if (hypot(x - 0.12, y - 0.2) < 0.4 + 0.25 * n) return g > 0.5 ? 'chip' : 'sea'; return x > 0.5 && y > -0.2 ? 'sea' : undefined; }
  if (-y > abs(x) - 0.06) { const d = robberBlobs(x, z, ROBBER_WINDOWS); return d < 0 ? (z < 0.34 + 0.2 * n ? 'milk' : d > -0.06 ? 'milk' : 'sea') : undefined; }
  if (x > 0) return y > 0.1 && g > 0.62 - 0.3 * (z - 0.6) ? 'gold' : n > 0.63 && z < 0.7 ? 'milk' : 'sea';
} });
const robberoasis = robberCoat({ sea: { c: ['#1c5c64', '#247c84', '#1c4c58'], mix: 'marble', scale: 2, clear: 0.4 }, chip: '#3cc4dc', gold: { c: '#c89c3c', flake: '#fce48c', density: 0.4 }, milk: '#cca884' });
const robbercaramel = robberCoat({ sea: { c: ['#1c94c4', '#44c0e4', '#147cb0'], mix: 'marble', scale: 2, clear: 0.4 }, chip: '#34d0f0', gold: { c: '#c8ac60', flake: '#fcf0b0', density: 0.4 }, milk: '#d8c4b0' });
const ROBBER_COW = [-0.62, 0.3, 0.2, 0.13, 0, -0.1, 0.06, 0.3, 0.1, 0, 0.5, 0.02, 0.3, 0.14, 0, -0.9, 0.1, 0.2, 0.3, 0], ROBBER_PATCH = [-0.16, 0.74, 0.22, 0.24, 0.3, 0.44, 0.84, 0.15, 0.17, 0.2, 0.44, 0.46, 0.13, 0.12, 0, -0.72, 0.4, 0.24, 0.4, -0.3];
const robbershake = { paints: { milk: '#fcfafa', brown: '#76603c' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  if (z > 1.17) return y < -0.5 + 0.12 * sin(x * 5) || x < -0.52 + 0.1 * sin(y * 7) ? 'milk' : undefined;
  if (-y > abs(x)) return hypot(x + 0.62, z - 0.3) < 0.1 || robberBlobs(x, z, ROBBER_COW) > 0 ? 'milk' : undefined;
  if (x > 0) return robberBlobs(y, z, ROBBER_PATCH) < 0 ? 'brown' : y < -0.62 + 0.2 * sin(z * 6) || (z < 0.2 && y < 0.2) ? 'milk' : undefined;
} };

// --- Gothcaps: Cursed Hellcap: holographic flakes ---
const cursedFlakes = speck(['blue', 'gold', 'green', 'rose', 'white', 'blue'], 7, 0.24, 6);
const cursedsin = { paints: { blue: '#5c68f0', gold: '#f8b040', green: '#48dc9c', rose: '#ec70c8', white: '#f4f4fc' }, mark: (x, y, z, m) => ((m === 'top' || m === 'deep') ? cursedFlakes(x, y, z) : undefined) };
const cursedGlitter = speck(['teal', 'green', 'rust'], 7, 0.2, 3), cursedCoral = speck(['rose', 'gold'], 10, 0.42, 5);
const cursednova = { paints: { teal: '#38d0cc', green: '#50e08c', rust: '#e06c58', rose: '#f0948c', gold: '#ecb884' }, mark: (x, y, z, m) => (m === 'deep' ? cursedCoral(x, y, z) : m === 'top' ? cursedGlitter(x, y, z) : undefined) };
const cursedOpal = speck(['green', 'rust', 'blue', 'green', 'teal'], 10, 0.55, 8);
const cursedknight = { paints: { green: '#38c850', rust: '#ec6830', blue: '#2c54c8', teal: '#1c8c8c' }, mark: (x, y, z, m) => (m === 'top' || (m === 'body' && z > 0.6) ? cursedOpal(x, y, z) : undefined) };

// --- Gothcaps: Space Blank: galaxies ---
const blankFire = speck(['ember', 'sun', 'lime', 'ember', 'blue'], 9, 0.66, 5), blankSpark = speck(['blue', 'ember', 'lime'], 8, 0.32, 9), blankHolo = speck(['white', 'sun', 'lime', 'sky', 'ember'], 8, 0.4, 7);
const blankbloodstone = { paints: { ember: '#f4502c', sun: '#fcc83c', lime: '#7cd838', blue: '#4048e0', haze: '#7c4468', violet: '#46386c' }, mark(x, y, z) {
  if (z > 1.04) return hypot(x + 0.25, y - 0.3) < 0.36 + 0.5 * noise(x * 6, y * 6, 1, 2) ? blankFire(x, y, z) : blankSpark(x, y, z);
  const n = noise(x * 3, y * 3, z * 3.4, 6);
  return blankSpark(x, y, z) ?? (n > 0.62 ? 'haze' : n > 0.55 ? 'violet' : undefined);
} };
/** How far round and out along a whirl a point of the top lies. */
const blankWhirl = (x, y, turns) => { const r = hypot(x, y) + 0.3 * (noise(x * 2.6, y * 2.6, 1, 4) - 0.5); return [r, (atan2(y, x) / (2 * PI) + r * turns + 9) % 1]; };
const blankaurora = { paints: { teal: { c: '#3c98a8', flake: '#8ce8e4', density: 0.3 }, pink: { c: '#c078b8', flake: '#f4b8e4', density: 0.3 }, blue: { c: '#3440a0', flake: '#5c8cf4', density: 0.4 }, plum: { c: '#5c3890', flake: '#a070e8', density: 0.3 }, dust: '#7c68e4' }, mark(x, y, z) {
  if (z > 1.04) { const [r, t] = blankWhirl(x - 0.04, y + 0.02, 1.7); if (r > 0.72) return; return t < 0.26 ? 'teal' : t < 0.42 ? 'blue' : t < 0.68 ? (r > 0.3 ? 'pink' : 'plum') : t < 0.8 ? 'plum' : undefined; }
  const n = noise(x * 4, y * 4, z * 2.6, 6);
  return z > 0.62 && n > 0.62 - 0.2 * (z - 0.6) ? (n > 0.7 ? 'pink' : 'blue') : noise(x * 17, y * 17, z * 17, 3) > 0.84 ? 'dust' : undefined;
} };
const blankmaelstrom = { paints: { sky: { c: '#4c84e8', flake: '#a4d8fc', density: 0.4 }, blue: { c: '#3a48c0', flake: '#5c90f4', density: 0.4 }, violet: { c: '#54389c', flake: '#8060e0', density: 0.3 }, plum: '#84348c', white: '#f4f4fc', sun: '#fcd040', lime: '#70e060', ember: '#f47038' }, mark(x, y, z) {
  if (z > 1.04) {
    if (hypot(x - 0.5, y - 0.45) < 0.4 || hypot(x + 0.55, y - 0.1) < 0.24) { const s = blankHolo(x, y, z); if (s) return s; }
    const [r, t] = blankWhirl(x, y, 1.3); if (r > 0.68) return; return r < 0.14 ? 'sky' : t < 0.35 ? 'blue' : t < 0.75 ? 'violet' : r < 0.45 ? 'sky' : 'blue';
  }
  const n = noise(x * 3, y * 3, z * 3, 6);
  return z > 0.5 && n > 0.6 ? (x > 0.6 ? 'blue' : 'plum') : undefined;
} };

// --- Gothcaps: Sunken Deathy: stars in the lid ---
const deathyStars = speck(['star', 'sky'], 9, 0.24, 6);
const deathyspell = { paints: { star: '#dce4f0', sky: '#7c98d4' }, mark: (x, y, z, m) => (m === 'seal' ? undefined : deathyStars(x, y, z)) };

// --- Nightcaps: Absolute Unit: veins of light blue across the marbling ---
const unitlcd = { paints: { vein: '#5cb4ec', dust: '#7ce4d4' }, mark(x, y, z, m) {
  if (m === 'eye' || m === 'nose') return;
  const a = noise(x * 2.1, y * 2.1, z * 2.1, 4) + 0.35 * noise(x * 5, y * 5, z * 5, 6);
  return abs(a - 0.68) < 0.018 || abs(x + 0.2 + 0.1 * sin(z * 5)) < 0.03 && z < 0.85 ? 'vein' : undefined;
} };

// --- Nightcaps: Giant Gelatinous v2: slime poured over, poured colors, and resin with a view inside ---
const giantNet = (u, w) => { const a = noise(u * 2.6, w * 2.0, 1, 5), b = noise(u * 2.6 + 7, w * 2.0, 2, 8); return min(abs(a - 0.5), abs(b - 0.48)); };
const giantslime = { paints: { lime: '#d4f870' }, mark(x, y, z) {
  const right = x > abs(y), u = right ? y : x, corner = hypot(x - 1.0, y + 1.0);
  if (z > 1.5) return corner < 0.62 + 0.2 * noise(x * 4, y * 4, 1, 3) ? 'lime' : undefined;
  if (y > -0.6 && !right) return;
  const reach = right ? 0.62 - u * 0.7 : u * 0.9 + 0.5;
  return reach > 0.25 && giantNet(u + (right ? 5 : 0), z) < 0.016 + 0.045 * noise(u * 5, z * 5, 1, 4) ? 'lime' : undefined;
} };
const giantgallow = { paints: { rust: '#ec6430', pink: '#d488bc', navy: '#2c6490' }, mark(x, y, z) {
  const right = x > abs(y) - 0.1, u = right ? y : x, wave = z * 1.0 + 0.24 * noise(x * 2, y * 2, z * 2, 5) + 0.07 * sin(u * 7), n = noise(x * 1.3, y * 1.3, z * 1.3, 9);
  if (z > 1.42) return x + 0.4 * n < 0.0 ? (n > 0.5 ? 'pink' : undefined) : x < 0.55 ? 'rust' : 'pink';
  const tooth = 0.14 * abs(((z * 7) % 1) - 0.5) * 2;
  if (z < 0.3 + 0.2 * n) return (wave * 9) % 1 < 0.5 ? 'rust' : (wave * 9) % 1 < 0.65 ? 'navy' : undefined;
  if (right && y > -0.8 + tooth && y < 0.62 - tooth) return z > 1.18 ? 'pink' : 'rust';
  if (!right && x < -0.62 + tooth && z > 0.78) return 'rust';
  return (wave * 9) % 1 < 0.16 ? 'navy' : undefined;
} };
const giantInside = (paints, draw) => ({ paints, mark(x, y, z, m) { const right = x > abs(y) - 0.1; return draw(right ? y : x, z, right, m, x, y); } });
const giantwarm = giantInside({ red: '#ec3c30', wine: '#8c2438', smoke: '#54424c', pale: '#c0a4b0', plum: '#5c4488' }, (u, z, right, m, x, y) => {
  if (m === 'dish') return;
  const n = noise(x * 2, y * 2, z * 1.6, 4);
  if (z > 1.46 + 0.1 * n) return x - y > 1.0 && n > 0.36 ? 'red' : n > 0.52 ? 'plum' : 'smoke';
  // A red tongue over the front corner; behind it the inside shows, dark above and pale below.
  if (!right && u > 0.68 + 0.5 * (0.5 - n) - 0.1 * z) return z > 0.8 ? 'red' : 'wine';
  if (right) return noise(u * 9, 1, z * 1.5, 3) > 0.62 ? 'pale' : noise(u * 7, 4, z * 1.2, 6) > 0.56 ? 'smoke' : undefined;
  return z > 0.88 && u < -0.1 ? (n > 0.5 ? 'wine' : 'smoke') : z < 0.62 + 0.2 * n ? 'pale' : n > 0.6 ? 'smoke' : undefined;
});
const giantcold = giantInside({ red: '#b83828', deep: '#8c2028', blue: '#2c54b4', teal: '#3c9498', shade: '#5c4844' }, (u, z, right, m, x, y) => {
  if (m === 'dish') return;
  const n = noise(x * 2, y * 2, z * 1.6, 4);
  if (z > 1.42 + 0.12 * n) return n > 0.55 ? 'teal' : 'blue';
  if (right ? u > 0.5 - 0.2 * n : u < -0.78 + 0.2 * n) return 'blue';
  const level = 0.62 + 0.12 * sin(u * 3 + 1) + 0.15 * n;
  if (z < level && z > 0.12) return (z * 7 + 2 * n) % 1 < 0.3 ? 'deep' : 'red';
  return n > 0.62 ? 'shade' : undefined;
});

// --- Nightcaps: Gelatinous Cubes: the bones that went down with the skull ---
/** Bones seen through the top and the front: x, y, x, y, thickness. */
const jellycubeBones = (paints, top, front) => ({ paints, mark(x, y, z, m) {
  if (m !== 'body') return;
  const [list, u, w] = z > 1.08 ? [top, x, y] : y < -0.7 ? [front, x, z] : [null];
  if (!list) return;
  let d = 9;
  for (let i = 0; i < list.length; i += 5) {
    const a = list[i], b = list[i + 1], c = list[i + 2], e = list[i + 3], r = list[i + 4], l = hypot(c - a, e - b), p = ((e - b) / l) * r, q = ((c - a) / l) * r;
    d = min(d, line(u, w, a, b, c, e, r * 0.62), hypot(u - c - p, w - e + q) - r, hypot(u - c + p, w - e - q) - r, hypot(u - a - p, w - b + q) - r, hypot(u - a + p, w - b - q) - r);
  }
  return d < -0.03 ? 'bone' : d < 0.03 ? 'blur' : undefined;
} });
const jellycubeone = jellycubeBones({ bone: { c: '#d4f0a8', clear: 0.5 }, blur: { c: '#a0dc70', clear: 0.5 } }, [0.0, -0.5, 0.56, -0.02, 0.1, -0.62, -0.42, -0.2, -0.56, 0.08], [-0.6, 0.86, -0.1, 0.66, 0.1, 0.2, 0.7, 0.62, 0.84, 0.09]);
const jellycubegreen = jellycubeBones({ bone: { c: '#ecf8a8', clear: 0.5 }, blur: { c: '#c0e464', clear: 0.5 } }, [0.3, 0.42, 0.6, 0.06, 0.1, 0.02, -0.52, 0.54, -0.3, 0.1], [-0.56, 0.72, 0.06, 0.6, 0.1]);
const jellycubepink = jellycubeBones({ bone: { c: '#fca4a8', clear: 0.5 }, blur: { c: '#f4747c', clear: 0.5 } }, [0.3, 0.42, 0.6, 0.06, 0.1, 0.02, -0.52, 0.54, -0.3, 0.1], [-0.5, 0.62, 0.2, 0.6, 0.1]);

// --- Nightcaps: Half-Shell v1.5: paint in thick, broken layers, and one with every plate its own crayon ---
const halfmoonPaint = (paints, list) => ({ paints, mark(x, y, z, m) {
  if (m === 'body' || m === 'moon') return;
  const u = x * 0.94 - y * 0.34;
  for (let i = 0; i < list.length; i += 4) { const [name, size, over, edge] = list.slice(i, i + 4), n = noise(u * size, y * size * 1.5, z * size * 1.7, 3 + i) + 0.22 * noise(u * 11, y * 11, z * 11, 5 + i); if (n > over - edge * (z - 0.8)) return name; }
} });
const halfmoongreen = halfmoonPaint({ lime: '#a4e45c', rust: '#f07c30', leaf: '#2c8c54', navy: '#1c4c7c', brick: '#84402c' }, ['lime', 3.4, 0.92, 0.36, 'rust', 3.2, 0.9, 0.2, 'brick', 2.4, 0.82, -0.6, 'leaf', 2.6, 0.92, 0.5, 'navy', 2.8, 0.8, 0]);
const halfmoonpink = halfmoonPaint({ ember: '#f4582c', mauve: '#a0607c', red: '#c42c34', blue: '#3c74b4', brown: '#8c4c3c' }, ['blue', 5, 0.98, 0, 'ember', 3, 0.8, 0.05, 'red', 2.8, 0.84, 0.05, 'brown', 2.6, 0.84, -0.3, 'mauve', 1.6, 0.86, 0.9]);
const halfmoonviolet = halfmoonPaint({ pink: '#f088bc', violet: '#7454b0', sky: '#4c84d0', plum: '#54387c' }, ['pink', 3.2, 0.86, 0.05, 'sky', 3.4, 0.9, 0.05, 'plum', 3.4, 0.9, 0, 'violet', 1.8, 0.95, 1]);
const halfmooncrayons = { paints: { red: '#ec2c3c', blue: '#2c94dc', violet: '#6c40a4', yellow: '#e8e050', orange: '#f46030', navy: '#3044a8', teal: '#1c9c84', jade: '#2c6c58' }, mark(x, y, z, m) {
  if (m === 'scute') return y < -0.42 ? 'violet' : y < 0.02 ? (y > -0.17 ? 'blue' : abs(x) > 0.2 ? 'red' : 'blue') : y < 0.46 ? 'red' : 'orange';
  if (m === 'side') return x > 0 ? (y < -0.3 ? 'navy' : y < 0.16 ? 'yellow' : 'teal') : y < -0.3 ? 'yellow' : y < 0.16 ? 'orange' : 'navy';
  if (m === 'shell' && hypot(abs(x) - 0, y - 0.24) < 0.5 && abs(y - 0.24) < 0.25) return 'jade';
  if (m === 'rim') { const n = noise(x * 5, y * 5, z * 5, 4); return n > 0.56 ? (y < -0.5 ? 'orange' : x > 0 ? 'navy' : 'orange') : undefined; }
} };

// --- Nightcaps: Devil Idyllwild: three ways to paint the mask ---
const idyllTell = (paints, draw) => ({ paints, mark(x, y, z, m) { return draw(x, V(y, z) + 0.02, abs(x), m, y, z); } });
const IDYLL_EDGE = [-0.5, 0.86, 0, 0.86, 0.66, 0.78, 0.76, 0.4, 0.74, 0.02, 0.62, -0.42, 0.46, -0.72, 0, -0.8, -0.5, -0.8];
const idyllone = idyllTell({ ink: '#1c1a1e', grey: '#8c8684', red: '#c42834', gold: '#c08c34' }, (x, v, ax, m, y, z) => {
  if (m === 'mouth') return noise(x * 9, v * 9, 1, 4) > 0.66 ? 'gold' : undefined;
  if (m === 'face') {
    if (poly(ax, v, IDYLL_EDGE) > -0.045) return 'ink';
    if (stroke(ax, v, [0.17, 0.62, 0.17, 0.44, 0.34, 0.34], 0.045) < 0 || (v < 0.0 && ax > 0.5 && v > -0.12)) return 'ink';
    return stroke(ax, v, [0.32, 0.62, 0.52, 0.5], 0.045) < 0 || stroke(ax, v, [0.2, 0.0, 0.5, 0.14], 0.028) < 0 ? 'grey' : undefined;
  }
  // Red cords down both sides, a black tassel on the end of each.
  if (m === 'body' && y < 0 && ax > 0.7) { if (v > -0.36) return v < 0.3 && abs(ax - 0.83) < 0.03 ? 'red' : undefined; if (v > -0.72 && abs(ax - 0.83) < 0.05 + 0.2 * (-0.36 - v)) return noise(x * 12, v * 12, 1, 4) > 0.64 ? 'gold' : 'ink'; }
});
const IDYLL_CURLS = [-0.6, 0.24, 0.2, -0.14, 0.17, 0.16, 0.3, 0.2, 0.19, 0.74, 0.18, 0.16, -0.92, 0.62, 0.13, 0.92, 0.56, 0.12], IDYLL_FLANK = [-0.42, 0.62, 0.18, 0.1, 0.3, 0.22, 0.48, 0.72, 0.18, -0.62, 0.22, 0.14];
const idyllCurl = (p, q, r) => { const d = hypot(p, q); return d < r && sin(d * 58 - atan2(q, p)) > 0; };
const idyllCurls = (u, w, list) => { for (let i = 0; i < list.length; i += 3) if (idyllCurl(u - list[i], w - list[i + 1], list[i + 2])) return true; return false; };
const idylltwo = idyllTell({ ink: '#1c1a1e', gold: '#c48c30', grey: '#a49c98' }, (x, v, ax, m, y, z) => {
  if (m === 'face' || m === 'hair') {
    if (poly(ax, v, IDYLL_EDGE) > -0.05) return 'ink';
    if (stroke(ax, v, [0.1, 0.5, 0.26, 0.42, 0.56, 0.36], 0.05) < 0) return 'gold';
    if (stroke(ax, v, [0.08, 0.57, 0.28, 0.5, 0.62, 0.42], 0.024) < 0) return 'ink';
    if (v > 0.52 && sin(v * 48 + x * 3) > 0.45) return 'ink';
    if (ax < 0.16 && v < 0.4 && v > 0.02 && noise(x * 13, v * 13, 1, 3) > 0.56) return 'grey';
    return v < -0.6 && idyllCurl(x - 0.04, (v + 0.68) * 1.2, 0.11) ? 'ink' : undefined;
  }
  if (m !== 'body') return;
  if (x > abs(y) ? idyllCurls(y, z, IDYLL_FLANK) : y < 0 && idyllCurls(x, z, IDYLL_CURLS)) return 'ink';
});
// The third has the ears of a bat, drawn in one thick white line.
const IDYLL_BAT = [-0.5, 0.92, 0.6, 0.92, 0.96, 0.8, 0.9, 0.44, 0.82, 0.12, 0.78, -0.2, 0.68, -0.52, 0.5, -0.8, 0, -0.88, -0.5, -0.88];
const idyllthree = idyllTell({ ink: '#1c1a1e', white: '#f4f2f0', pale: '#c4c0c0', gold: '#a8742c' }, (x, v, ax, m) => {
  const e = poly(ax, v, IDYLL_EDGE);
  if (m === 'face' || m === 'hair') {
    if (e > -0.05) return 'ink';
    if (stroke(ax, v, [0.62, 0.62, 0.3, 0.56, 0.16, 0.42, 0.3, 0.38], 0.028) < 0) return 'ink';
    if (stroke(ax, v, [0.6, 0.55, 0.32, 0.5, 0.24, 0.43], 0.024) < 0) return 'pale';
    return stroke(ax, v, [0.06, -0.62, 0.34, -0.64], 0.024) < 0 || (ax < 0.024 && v < -0.58) ? 'ink' : undefined;
  }
  if (m === 'ear') return 'ink';
  if (m !== 'body') return;
  const b = poly(ax, v, IDYLL_BAT);
  return b < 0 ? (stroke(ax, v, [0.86, 0.62, 0.8, 0.36], 0.05) < 0 ? 'gold' : 'ink') : b < 0.075 && v < 0.8 ? 'white' : undefined;
});

// --- Nightcaps ---
const dadgarlicslime = { paints: { slime: '#a8e040' }, mark(x, y, z) {
  const a = atan2(y, x), h = 1.3 + 0.3 * (noise(cos(a) * 3.4, sin(a) * 3.4, 2, 5) - 0.5) + 0.16 * sin(a * 8 + 1) * noise(a * 2, 1, 1, 8);
  if (z > h) return 'slime';
  const i = floor(a * 4), j = floor(z * 5), g = noise(i * 5.3, j * 3.7, 1, 6), k = noise(i * 2.9, j * 7.1, 3, 6);
  if (z > 0.8 && g > 0.54 && hypot((a * 4 - i - 0.5) * 1.1, z * 5 - j - 0.5) < 0.16 + 0.26 * k) return 'slime';
} };

const giantrous = { paints: { pale: '#b9b5b0', brown: '#7a6656', dark: '#29282b' }, mark(x, y, z, m) {
  if (m !== 'body') return;
  const v = V(y, z), n = N(y, z), ax = abs(x), g = noise(x * 5, v * 5, n * 5, 3), h = noise(x * 3 + 4, v * 3, n * 3, 9);
  if (n > 0.3 && ax < 0.6) {
    if (disc(x - 0.02, v - 0.72, 0.1, 0.17) < 0) return 'brown';
    if (ax < 0.24 + 0.2 * (g - 0.5) && v > -0.46) return 'pale';
    if (hypot(ax - 0.42, v - 0.1) < 0.22 && g > 0.56) return 'dark';
  }
  if (n < 0.25 && z < 0.55) return 'dark';
  return h > 0.62 ? 'brown' : h < 0.32 ? 'dark' : undefined;
} };

const giantrouc = { paints: { red: '#c8301c', orange: '#ec6a20', yellow: '#f0d838', lime: '#8fc83c', teal: '#2a9c94', blue: '#2a62c0', navy: '#283a88', black: '#17161a', cloud: '#f1efec' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), j = 0.14 * (noise(x * 2.4, v * 1.1, n * 2, 4) - 0.5) + 0.05 * (noise(x * 14, v * 1.5, 1, 6) - 0.5);
  if (m === 'nose' || (m === 'body' && n > 0.45 && abs(x) < 0.42 && v < -0.34)) {
    if (v < -0.62 && abs(x) < 0.4) return x < -0.14 ? 'red' : x < 0 ? 'yellow' : x < 0.14 ? 'lime' : 'blue';
    return min(disc(x - 0.2, v + 0.44, 0.13, 0.05), disc(x + 0.12, v + 0.5, 0.14, 0.05), disc(x - 0.26, v + 0.58, 0.1, 0.045), disc(x + 0.28, v + 0.4, 0.08, 0.04)) < 0 ? 'cloud' : 'black';
  }
  if (m === 'inner') return 'orange';
  if (m === 'base' || (m === 'body' && z < 0.4)) { const u = abs(x) > abs(y) ? y + 3 : x, k = floor(u * 5 + 3 * j); return ['red', 'navy', 'red', 'lime', 'blue', 'orange'][((k % 6) + 6) % 6]; }
  if (m !== 'body' && m !== 'claw') return;
  if (n < 0.12) return x < -0.2 ? (noise(x * 4, v * 4, n * 4, 2) > 0.45 ? 'orange' : 'red') : noise(x * 4, v * 4, n * 4, 2) > 0.6 ? 'lime' : 'red';
  const p = x + j + 0.1 * v;
  return p < -0.48 ? 'orange' : p < -0.26 ? 'red' : p < -0.08 ? 'yellow' : p < 0.1 ? 'lime' : p < 0.26 ? 'teal' : p < 0.62 ? 'blue' : 'navy';
} };

const giantphantom = { paints: { star: '#ffffff', blush: { c: '#dac2cc', clear: 0.45, matte: true } }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z), a = abs(x) - 0.41, b = v - 0.27;
  if (m === 'eye' && (abs(a) < 0.024 || abs(b) < 0.024) && hypot(a, b) < 0.11) return 'star';
  if (m === 'body' && n > 0.2 && noise(x * 2.2, v * 2.2, n, 5) > 0.55) return 'blush';
} };

/** Something shut inside the egg: [across, up] as seen from the front. */
const eggheadView = (x, y, z) => [0.955 * x + 0.296 * y, 0.824 * y - 0.255 * x + 0.506 * (z - 0.9)];

const eggheadraisin = { paints: { gold: { c: '#e8a814', clear: 0.35 }, amber: { c: '#c47a10', clear: 0.3 }, pale: { c: '#f6d878', clear: 0.3 } }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.95) return;
  const [u, w] = eggheadView(x, y, z);
  if (disc(u + 0.02, w - 0.44, 0.56, 0.37) + 0.06 * (noise(u * 9, w * 9, 1, 4) - 0.5) > 0) return;
  const g = noise(u * 8 + 2 * noise(u * 6, w * 6, 2, 3), w * 11, 1, 7);
  return g > 0.6 ? 'pale' : g < 0.4 ? 'amber' : 'gold';
} };

const eggheadberry = { paints: { berry: { c: '#e6f0f4', clear: 0.3 }, crown: '#8ea2dc', deep: '#4a4e78', stem: '#6a5a68' }, mark(x, y, z, m) {
  if (m !== 'body' || z < 0.95) return;
  const [u, w] = eggheadView(x, y, z), a = u + 0.02, b = w - 0.6, k = abs(a) + abs(b) * 0.3;
  if (hypot(a, b) < 0.055) return 'deep';
  if (max(k - 0.22, abs(b) - 0.16) < 0) return abs(max(k - 0.22, abs(b) - 0.16)) < 0.025 && b < 0 ? 'deep' : 'crown';
  if (abs(w - 0.38 - 0.25 * u + 0.1 * u * u) < 0.028 && abs(u) < 0.46) return 'stem';
  if (disc(u, w - 0.42, 0.6, 0.4) < 0) return 'berry';
} };

const devilredink = { paints: { ink: '#151317', violet: '#9a4478', skin: '#d42a1e', side: '#3c3c41' }, mark(x, y, z, m) {
  const c = cos(0.22), s = sin(0.22), v = (y - 0.03) * c + (z - 1) * s, n = (z - 1) * c - (y - 0.03) * s, ax = abs(x);
  if (m === 'side') return poly(y, z, [-0.3, 0.36, 0.0, 0.68, 0.5, 1.06, 0.36, 0.56, 0.02, 0.28]) < 0 ? 'ink' : undefined;
  if (m === 'tooth') return v + 0.39 + 0.28 * x * x < -0.01 && x > -0.2 && x < 0.3 ? 'ink' : undefined;
  if (m !== 'body' || n < -0.35) return;
  if (hypot(ax - 0.58, v - 0.74) < 0.22) return 'ink';
  const w = v + 0.39 + 0.28 * x * x, r = rect(x, w, 0.6, 0.23, 0.1);
  if (abs(r - 0.13) < 0.026 || abs(disc(ax - 0.37, v - 0.24, 0.24, 0.2) - 0.02) < 0.028) return 'ink';
  if (stroke(ax, v, [0.1, 0.38, 0.24, 0.53, 0.5, 0.56, 0.68, 0.42], 0.024) < 0 || stroke(ax, v, [0.02, 0.62, 0.02, 0.74], 0.025) < 0 || stroke(ax, v, [0.2, 0.08, 0.1, -0.12, 0.0, -0.1], 0.022) < 0) return 'ink';
  if (stroke(ax, v, [0.1, 0.52, 0.2, 0.66, 0.24, 0.84], 0.03) < 0 || stroke(ax, v, [0.24, 0.0, 0.36, -0.08, 0.56, -0.04], 0.03) < 0) return 'violet';
  if (rect(x, v - 0.02, 0.72, 0.86, 0.2) > -0.015) return 'ink';
} };

const devilblueink = { paints: { ink: '#121318', deep: '#1c4c86' }, mark(x, y, z, m) {
  const c = cos(0.22), s = sin(0.22), v = (y - 0.03) * c + (z - 1) * s, n = (z - 1) * c - (y - 0.03) * s, ax = abs(x);
  if (m === 'side') {
    if (y < -0.55 && y < -abs(x)) return noise(x * 3, z * 9, 1, 4) > 0.56 ? 'ink' : 'deep';
    return poly(y, z, [-0.3, 0.36, 0.0, 0.68, 0.5, 1.06, 0.36, 0.56, 0.02, 0.28]) < 0 ? 'ink' : undefined;
  }
  if (m !== 'body' || n < -0.35) return;
  if (hypot(ax - 0.58, v - 0.74) < 0.21) return 'ink';
  const w = v + 0.39 + 0.28 * x * x, r = rect(x, w, 0.6, 0.23, 0.1);
  if (abs(r - 0.13) < 0.024 || abs(disc(ax - 0.37, v - 0.24, 0.24, 0.2) - 0.02) < 0.03) return 'ink';
  for (const k of [0, 0.11, 0.22]) if (abs(disc(ax - 0.2, v - 0.56, 0.12 + k, 0.09 + k * 0.8)) < 0.018 && v > 0.52) return 'ink';
  if (ax > 0.58 && v > -0.2 && sin((v + 0.5 * ax) * 34) > 0.55) return 'ink';
  if (stroke(ax, v, [0.2, 0.08, 0.1, -0.12, 0.0, -0.1], 0.026) < 0 || stroke(ax, v, [0.28, -0.03, 0.44, -0.08, 0.6, 0.0], 0.022) < 0) return 'ink';
} };

// --- Artkey ---
const creepmemento = { paints: { ink: '#1b1a1d', bone: '#ece6d4', red: '#a81820' }, mark(x, y, z, m) {
  const v = y * cos(0.5) + (z - 0.6) * sin(0.5) - 0.08;
  if (m === 'disc') { const a = y - 0.02, b = z - 0.6; if (min(hypot(a, b - 0.05) - 0.18, rect(a, b + 0.14, 0.1, 0.09, 0.03)) < 0 && min(hypot(abs(a) - 0.075, b - 0.04) - 0.05, hypot(a, b + 0.07) - 0.03) > 0) return 'bone'; return; }
  if (m === 'plate') { if (stroke(abs(x), v, [0.7, 0.62, 0.62, 0.36, 0.7, 0.14], 0.035) < 0 || (v < 0.12 && noise(x * 9, v * 4, 1, 3) > 0.6)) return 'ink'; return; }
  if (m !== 'body') return;
  if (abs(x) > 0.86 && y > -0.5) return 'ink';
  if (v < -0.5 || abs(x) > 0.7) { const u = abs(x) > 0.86 ? y : x, k = u * 6 + 0.25 * sin(z * 9 + u * 7), i = floor(k); if (abs(k - i - 0.5) < 0.34 * noise(i * 7.3, 1, z * 1.6, 2) - 0.04) return 'ink'; }
} };

const creepmorph = { paints: { white: '#e6ddd4' }, mark(x, y, z, m) {
  const v = y * cos(0.5) + (z - 0.6) * sin(0.5) - 0.08;
  if (m === 'plate' && x > 0.12 && v > 0.52 && (abs(v - 0.7 - 0.1 * sin(x * 9)) < 0.022 || abs(x - 0.34 - 0.06 * sin(v * 22)) < 0.02 || abs(x - 0.56) < 0.02)) return 'white';
  if (m === 'body' && x < -0.7 && v < -0.3 && abs(v + 0.62 + 0.4 * (x + 0.8)) < 0.03) return 'white';
} };

const antlerixfur = (streak) => (x, v, m) => m === 'fur' && noise(x * 13 + v * 4, v * 7 - abs(x) * 8, 1, 5) > 0.56 ? streak : undefined;

const antlerixgold = { paints: { streak: '#a89c8c', patch: '#8a6238', black: '#1c1a1c', smoke: '#7a5420' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z);
  if (m === 'glass') return noise(x * 4 + 2 * noise(x * 5, v * 5, 1, 3), v * 5, 1, 8) > 0.6 ? 'smoke' : undefined;
  if (m === 'muzzle' && v < -0.12 && abs(x) < 0.07) return 'black';
  if (m === 'body' && z < 0.34) { const k = abs(x) > abs(y) ? y : x, d = z - 0.2 - 0.2 * sin(k * 5 + 1); return d < 0 && d > -0.1 ? 'patch' : d < 0 && d > -0.16 ? 'black' : undefined; }
  if (m === 'body' && v > 0.5 && n < 0.1 && x < -0.5) return 'patch';
  return antlerixfur('streak')(x, v, m);
} };

const antlerixwendi = { paints: { white: '#dedad2', red: '#ec2418', camo: '#6e7458', black: '#1d1e21' }, mark(x, y, z, m) {
  const v = V(y, z);
  if (m === 'glass' && disc(x + 0.02, v - 0.42, 0.085, 0.1) < 0) return 'red';
  if (m === 'fur' && sin(x * 21 + 6 * v) > 0.35 && abs(x) > 0.2) return 'white';
  if (m === 'chest') return abs(v + 0.76) < 0.03 ? 'red' : undefined;
  if (m === 'body') { const g = noise(x * 5, y * 5, z * 6, 3); return g > 0.62 ? 'camo' : g < 0.42 && z < 0.7 ? 'black' : undefined; }
} };

const antlerixhell = { paints: { streak: '#8a3a12', white: '#d8d2c4', black: '#201e20', orange: '#e0601c' }, mark(x, y, z, m) {
  const v = V(y, z), n = N(y, z);
  if (m === 'fur' && v < -0.12) return 'white';
  if (m === 'body') {
    if (z < 0.5 && x > 0.7) return hypot(((y * 6) % 1 + 1) % 1 - 0.5, (z * 6) % 1 - 0.5) < 0.28 ? 'white' : 'orange';
    if (z < 0.45) return sin(x * 17 + 8 * noise(x * 3, z * 5, 1, 4)) > 0.5 ? 'black' : undefined;
    if (v > 0.3 && n > 0.1) return 'orange';
  }
  return antlerixfur('streak')(x, v, m);
} };

const penguinnavel = face({ line: '#22252b' }, (x, v, ax, m) => (m === 'belly' && abs(ax - abs(v + 0.72) * 1.3) < 0.02 && ax < 0.1 ? 'line' : undefined));

const nomnomlight = { paints: { rim: '#201f23' }, mark(x, y, z, m) { if (m !== 'light') return; const a = atan2(V(y, z) - 0.52, N(y, z) - 0.2); return cos(a * 5) > 0.55 && hypot(V(y, z) - 0.52, N(y, z) - 0.2) > 0.05 ? 'rim' : undefined; } };

// Artkey: Burrito. Rings dyed into the hair, or a crown on the nose and spots on the cheeks.
const BURRITO_RINGS = [[0.6, 0.44, 1.07, 1], [1, -0.1, 0.5, 1], [-0.6, 0.55, 1, 1.1]];
const burritotargets = {
  paints: { lime: '#c2e832', ember: '#f4602c' },
  mark(x, y, z, m) {
    if (m !== 'body' && m !== 'tuft' && m !== 'cheek') return;
    const wob = 0.05 * noise(x * 7, y * 7, z * 7, 3);
    if (m === 'tuft') { const v = V(y, z), r = hypot(x * 0.55, v - 0.24) + wob; return r < 0.12 ? 'ember' : r < 0.155 || (r > 0.215 && r < 0.285) ? 'lime' : undefined; }
    for (const [a, b, c, k] of BURRITO_RINGS) { const r = hypot(x - a, y - b, z - c) / k + wob; if (r < 0.11) return 'ember'; if (r < 0.2 || (r > 0.29 && r < 0.4)) return 'lime'; }
  },
};
const burritospots = speck(['spot'], 4.5, 0.3, 4);
const burritocrown = {
  paints: { crown: '#dc7a34', spot: '#ff8c3c' },
  mark(x, y, z, m) {
    const v = V(y, z);
    if (m === 'nose') return min(stroke(x, v, [-0.3, 0.12, 0, -0.1, 0.35, 0.15], 0.045), line(x, v, 0.02, -0.07, 0.06, 0.1, 0.04)) < 0 ? 'crown' : undefined;
    if (m === 'cheek') return burritospots(x, y, z);
  },
};

// The Block: the top is the canvas, u across and w down from its far left corner, both 0 to 1.
const blockSheet = (paints, draw) => ({ paints: Object.fromEntries(Object.entries(paints).map(([k, c]) => [k, { c, matte: true }])), mark(x, y, z) { return draw(clampBlock(x / 1.66 + 0.5), clampBlock(0.5 - (y - 0.04) / 1.66), z > 0.81, x, y, z); } });
const clampBlock = (t) => (t < -0.2 ? -0.2 : t > 1.2 ? 1.2 : t);

const BLOBS = [[0.1, 0.12, 0.075, 0.075], [0.35, 0.34, 0.19, 0.18], [0.59, 0.2, 0.1, 0.105], [0.79, 0.19, 0.05, 0.05], [0.765, 0.36, 0.085, 0.085], [0.63, 0.44, 0.034, 0.034], [0.675, 0.645, 0.17, 0.17], [0.1, 0.75, 0.042, 0.042], [0.51, 0.82, 0.04, 0.04], [0.89, 0.83, 0.05, 0.05]];
const blockone = blockSheet({ cyan: '#4cc8dc', violet: '#7c50a0', lilac: '#b8a0cc', white: '#eeeaf0' }, (u, w, top, x, y, z) => {
  if (top) {
    for (const [a, b, p, q] of BLOBS) if (disc(u - a, w - b, p - 0.008, q - 0.008) < 0) return 'cyan';
    if (line(u, w, 0.18, 0.58, 0.31, 0.73, 0.105) < 0) return 'cyan';
  }
  // A white band from the far right corner through the middle to the near right one, violet cloud on both sides.
  const cloud = 0.16 * (noise(x * 3, y * 3, z * 3, 5) - 0.5) + 0.08 * (noise(x * 11, y * 11, z * 11, 8) - 0.5);
  const d = min(line(u, w, 1.05, -0.05, 0.45, 0.5, 0.1), line(u, w, 0.45, 0.5, 1.05, 1.05, 0.13), line(u, w, 0.0, 0.2, 0.2, 0.0, 0.03), line(u, w, 1.1, -0.1, 1.1, 0.12, 0.1), line(u, w, 1.1, 0.7, 1.1, 1.1, 0.1), line(u, w, 0.3, 0.45, 0.5, 0.9, 0.02)) + cloud;
  return d < 0.02 ? 'white' : d < 0.08 ? 'lilac' : 'violet';
});

const blocktwo = blockSheet({ yellow: '#f4ec28', red: '#e03820', blue: '#2c58d0', teal: '#2c9c94' }, (u, w, top, x, y, z) => {
  if (!top) { const h = noise(x * 5, y * 5, z * 1.5, 4); return h > 0.8 ? 'yellow' : h < 0.16 ? 'red' : undefined; }
  const wob = 0.03 * (noise(u * 14, w * 14, 1, 3) - 0.72);
  const tilt = (a, b, p, q) => { const s = (u - a) * 0.8 - (w - b) * 0.6, t = (u - a) * 0.6 + (w - b) * 0.8; return disc(s, t, p, q) + wob; };
  if (line(u, w, 0.42, 0.06, 0.35, 0.2, 0.045) + wob < 0 || line(u, w, 0.17, 0.27, 0.07, 0.48, 0.045) + wob < 0 || disc(u - 0.03, w - 0.15, 0.04, 0.09) < 0) return 'yellow';
  if (line(u, w, 0.89, 0.22, 0.38, 0.62, 0.016) + wob < 0 || disc(u - 0.9, w - 0.21, 0.06, 0.055) < 0) return 'yellow';
  if (line(u, w, 0.93, 0.6, 0.32, 0.84, 0.02) + wob < 0 || tilt(0.25, 0.88, 0.14, 0.05) < 0 || disc(u - 0.98, w - 0.43, 0.05, 0.05) < 0 || disc(u - 0.84, w - 0.98, 0.1, 0.035) < 0 || disc(u - 0.57, w - 0.8, 0.02) < 0) return 'yellow';
  if (disc(u - 0.93, w - 0.52, 0.05, 0.07) + wob < 0 || line(u, w, 0.17, 0.27, 0.27, 0.24, 0.025) < 0) return 'teal';
  if (line(u, w, 0.1, 0.0, 0.29, 0.2, 0.065) + wob < 0 || line(u, w, 0.3, 0.2, 0.52, 0.32, 0.018) + wob < 0 || line(u, w, 0.52, 0.3, 0.72, 0.56, 0.042) + wob < 0 || line(u, w, 0.72, 0.56, 0.9, 0.68, 0.042) + wob < 0 || poly(u, w, [0.78, 0.63, 1.03, 0.62, 1.03, 0.92]) + wob < 0) return 'red';
  if (tilt(0.5, 0.11, 0.15, 0.06) < 0 || tilt(0.73, 0.2, 0.09, 0.05) < 0 || tilt(0.36, 0.48, 0.14, 0.032) < 0 || tilt(0.17, 0.71, 0.1, 0.055) < 0 || disc(u - 0.82, w - 0.83, 0.045) < 0 || disc(u - 0.89, w - 0.1, 0.04) < 0 || disc(u - 0.16, w - 0.42, 0.035, 0.07) < 0 || disc(u - 0.44, w - 0.91, 0.03, 0.015) < 0) return 'blue';
});

/** Black bars drawn by hand between fields of color. Bars and fields are given by their corners. */
const blockGrid = (paints, bars, fields) => blockSheet({ ink: '#2a2a34', ...paints }, (u, w, top) => {
  if (!top) return;
  const g = u + 0.014 * (noise(w * 9, 1, 2, 6) - 0.5), h = w + 0.014 * (noise(u * 9, 4, 2, 6) - 0.5);
  for (const b of bars) if (line(g, h, b[0], b[1], b[2], b[3], 0.027) < 0) return 'ink';
  for (const [name, a, b, c, d] of fields) if (g > a && g < c && h > b && h < d) return name;
});
const blockthreea = blockGrid({ rose: '#b06c98', plum: '#4c1c40', aqua: '#94c8cc' },
  [[0.35, 0, 0.35, 1], [0, 0.51, 0.35, 0.51], [0, 0.81, 0.35, 0.81], [0.175, 0.81, 0.175, 1], [0.76, 0, 0.76, 0.655], [0.35, 0.36, 0.76, 0.36], [0.35, 0.655, 1, 0.655]],
  [['rose', -1, -1, 0.35, 0.51], ['plum', 0.35, -1, 0.76, 0.36], ['aqua', 0.35, 0.655, 2, 2]]);
const blockthreeb = blockGrid({ blue: '#4884cc', red: '#b83c1c', green: '#80ac3c' },
  [[0.22, 0, 0.22, 0.375], [0.455, 0, 0.455, 1], [0.875, 0.67, 0.875, 1], [0, 0.375, 0.455, 0.375], [0.455, 0.67, 1, 0.67], [0.455, 0.825, 0.875, 0.825]],
  [['blue', 0.22, -1, 0.455, 0.375], ['red', -1, 0.375, 0.455, 2], ['green', 0.455, 0.67, 0.875, 0.825]]);
const blockthreec = blockGrid({ orange: '#ec883c', pink: '#d44c6c', teal: '#48949c' },
  [[0, 0.255, 0.72, 0.255], [0.72, 0, 0.72, 0.685], [0.72, 0.465, 1, 0.465], [0, 0.685, 1, 0.685], [0.225, 0.255, 0.225, 0.685], [0.365, 0.685, 0.365, 1]],
  [['orange', -1, -1, 0.72, 0.255], ['pink', 0.72, 0.465, 2, 0.685], ['teal', -1, 0.685, 0.365, 2]]);

// Jupi. v runs up its face; the front below is drawn by x and height.
const jupiV = (y, z) => y * 0.949 + (z - 1.0) * 0.315, jupiN = (y, z) => (z - 1.0) * 0.949 - y * 0.315;
const jupiearth = { paints: { sand: '#fce4bc', rust: '#d87038', rim: '#d87434' }, mark(x, y, z, m) {
  if (m !== 'body' || y > -0.6 || jupiN(y, z) > -0.1) return;
  const r = disc(x, z - 0.02, 0.56, 0.56);
  if (r < 0) return 'sand';
  if (r < 0.05) return 'rim';
  const a = atan2(z - 0.02, x), s = PI / 9, k = round(a / s), h = hypot(x - 0.79 * cos(k * s), z - 0.02 - 0.79 * sin(k * s));
  if (h < 0.062) return 'rust';
} };
const jupidora = { paints: { white: '#f0eeec', red: '#d02430', pink: '#f49c98', ink: '#202024', gold: '#c89c50' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'mouth') return;
  const v = jupiV(y, z), ax = abs(x), front = jupiN(y, z) < -0.12 && y < -0.5;
  if (front) {
    if (abs(z - 0.52 - 0.1 * ax * ax) < 0.05 && ax < 0.68) return 'red';
    if (disc(x, z - 0.39, 0.1) < 0) return disc(x, z - 0.39, 0.04) < 0 ? 'ink' : 'gold';
    return ax < 0.52 + 0.1 * z ? 'white' : undefined;
  }
  if (disc(x, v - 0.17, 0.12) < 0) return 'red';
  if (disc(ax - 0.36, v - 0.13, 0.085) < 0) return 'pink';
  if (line(ax, v, 0.62, 0.1, 0.8, 0.18, 0.026) < 0 || line(ax, v, 0.64, -0.06, 0.82, -0.02, 0.026) < 0) return 'ink';
  if (v < 0.2 && ax < 0.66 || (v < 0.42 && ax < 0.22 + 0.9 * max(0, 0.32 - v))) return 'white';
} };
const jupitoxic = { paints: { slime: '#64ec24', edge: '#2c8c1c' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'mouth') return;
  const v = jupiV(y, z), front = jupiN(y, z) < -0.1 && y < -0.5, e = abs(x + 0.02) - 0.42 + (front ? 0.5 * (0.8 - z) : 0);
  if (front ? e < 0 && z > 0.42 + 0.5 * (noise(x * 7, 2, 1, 3) - 0.3) : e < 0.04 && v < -0.42 - 0.3 * x * x) return e > -0.05 && front ? 'edge' : 'slime';
} };
const jupivoid = { paints: { black: { c: '#15161c', matte: true } }, mark(x, y, z, m) {
  if (m === 'eye' || m === 'pupil' || m === 'tongue') return;
  const v = jupiV(y, z), h = 0.3 * (noise(x * 3, y * 3, z * 3, 5) - 0.5);
  if (x + h < -0.62 || z + h < 0.42 || (v < -0.1 && x + h < -0.3) || disc(x - 0.34, v - 0.02, 0.34, 0.13) + 0.3 * h < 0) return 'black';
} };

// The pink that shows through along the sides of the bubblegum ape.
const mongbubble = { paints: { pink: '#d86c80' }, mark(x, y, z, m) { return m === 'body' && (abs(x) > 0.86 || y > 0.8) && noise(x * 4, y * 6, z * 6, 3) > 0.52 ? 'pink' : undefined; } };

// Black smeared from the scowling eye down across the far cheek.
const m33covoid = { paints: { black: { c: '#1a1c22', matte: true } }, mark(x, y, z, m) {
  if (m === 'eye' || m === 'pupil' || m === 'lens' || m === 'dot') return;
  const v = (y * 0.836 + (z - 0.72) * 0.548 + 0.1) / 1.12, d = min(line(x, v, -0.12, 0.62, 0.02, 0.72, 0.12), line(x, v, -0.34, 0.5, 0.6, -0.12, 0.05), line(x, v, 0.6, -0.1, 0.74, -0.3, 0.13));
  return d + 0.12 * (noise(x * 7, v * 7, z * 7, 4) - 0.5) < 0 || noise(x * 2.6, y * 2.6, z * 2.6, 9) > 0.74 ? 'black' : undefined;
} };

// Holes along the jaw, as if somebody had been at him with a drill.
const cliffordjaw = face({ ink: '#2c2622' }, (x, v, ax, m) => {
  if (m === 'eye' || m === 'stache' || v > -0.35) return;
  for (const [a, b, r] of [[-0.24, -0.62, 0.055], [-0.09, -0.65, 0.06], [0.07, -0.66, 0.055], [0.22, -0.62, 0.06], [-0.17, -0.77, 0.05], [0.0, -0.8, 0.055], [0.16, -0.78, 0.05]]) if (disc(x - a, v - b, r * 0.8, r * 1.3) < 0) return 'ink';
});

// One eye still wide open.
const milobiff = face({ white: '#ece8e0', pupil: '#1c1a1e' }, (x, v, ax, m) => {
  if (m !== 'wink' && !(m === 'eye' && x > 0)) return;
  return disc(x - 0.29, v - 0.42, 0.075) < 0 ? 'pupil' : 'white';
});

// The red button on the chest.
const milobuzz = face({ red: '#d8242c' }, (x, v, ax, m) => (m === 'body' && disc(x - 0.3, v + 0.8, 0.12) < 0 ? 'red' : undefined));

/** Paint thrown over the block of a key, on top and down to its foot: loose patches, then drops. blob is how much of it is patches. */
const rinneganSplash = (paints, blob, k, r, seed, names = Object.keys(paints), on = 'body') => { const drops = speck(names, k, r, seed); return { paints, mark(x, y, z, m) {
  if (m !== on && m !== 'plate') return;
  const [u, w] = flat(x, y, z), h = noise(u * 2.1, w * 2.1, 2, seed + 3) + 0.25 * noise(u * 6, w * 6, 1, seed);
  if (h > blob) return names[0];
  return drops(x, y, z);
} }; };
const rinneganEdge = (x, y) => max(abs(x) - 0.62, abs(y - 0.05) - 0.66);
const rinneganpain = { paints: { orange: '#f09830' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'shell') return;
  const [u, w] = flat(x, y, z);
  if (m === 'shell') return z > 0.95 && y > 0.5 && noise(x * 2, y * 2, 1, 4) > 0.36 ? 'orange' : z < 0.95 && abs(u) > 0.35 && noise(u * 3, w * 2.4, 1, 6) > 0.62 ? 'orange' : undefined;
  if (z > 0.95) return rinneganEdge(x, y) > -0.08 && noise(x * 2.4, y * 2.4, 1, 4) > 0.5 || hypot(x - 0.42, y - 0.42) < 0.09 || hypot(x - 0.18, y - 0.4) < 0.05 || hypot(x + 0.3, y - 0.44) < 0.045 ? 'orange' : speck(['orange'], 7, 0.22, 5)(x, y, z);
  return noise(u * 1.9, w * 2.6, 1, 6) > 0.7 ? 'orange' : speck(['orange'], 7, 0.22, 5)(x, y, z);
} };
const rinneganleader = { paints: { red: '#e02c38', white: '#eceaec' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'shell') return;
  const [u, w] = flat(x, y, z), h = noise(u * 2.2, w * 2.2, 1, 11);
  if (z > 0.95) { if (m === 'shell') return y > 0.6 ? undefined : h > 0.56 ? 'red' : undefined; const e = rinneganEdge(x, y) + 0.5 * (h - 0.5); return e > 0.0 ? 'white' : e > -0.12 ? 'red' : speck(['white', 'red'], 5, 0.34, 8)(x, y, z); }
  if (m === 'shell') return z < 0.68 + 0.16 * h ? 'red' : z < 0.76 + 0.16 * h ? 'white' : undefined;
  return z > 0.5 ? 'red' : undefined;
} };
const rinnegancyber = rinneganSplash({ pink: '#f474b4' }, 0.84, 4, 0.3, 9);
const uzumakisnow = { paints: { dark: '#38504c', white: '#f0f4f2' }, mark(x, y, z, m) { return speck(['dark', 'dark', 'white'], 8, 0.24, 3)(x, y, z); } };
const uzumakitears = rinneganSplash({ red: '#e43c20', gold: '#f49c30' }, 0.78, 3, 0.3, 4, ['red', 'gold']);
const uchihaberry = { paints: { plum: '#5c2458', pink: '#e87090' }, mark(x, y, z, m) {
  if (m === 'bowl') return abs(x) > 0.13 && hypot(abs(x) - 0.24, y - 0.16) < 0.12 ? 'pink' : undefined;
  if (m !== 'body') return;
  const [u, w] = flat(x, y, z);
  return noise(u * 2.6, w * 2.6, 1, 7) + 0.2 * noise(u * 8, w * 8, 1, 2) > 0.76 ? 'plum' : undefined;
} };
const itachistone = { paints: { dark: '#4c4a4c', light: '#c4c2c0' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'shell') return;
  const [u, w] = flat(x, y, z), a = noise(u * 5, w * 5, 1, 4), b = noise(u * 13, w * 13, 1, 9);
  return abs(a - 0.5) < 0.05 && b > 0.35 || a * 0.6 + b * 0.5 > 0.76 ? 'dark' : m === 'body' && b > 0.66 ? 'light' : undefined;
} };
const itachinight = { paints: { red: '#dc2c44', white: '#f2eef0' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'shell') return;
  const [u, w] = flat(x, y, z), h = noise(u * 2, w * 2, 1, 6);
  if (z > 0.95) return y > 0.42 + 0.3 * h - 0.1 * abs(x) ? 'red' : m === 'body' ? speck(['white'], 7, 0.42, 5)(x, y, z) : undefined;
  if (abs(z - 0.52 - 0.1 * h) < 0.055) return h > 0.52 ? 'white' : 'red';
  return m === 'shell' && z > 0.66 ? speck(['white'], 7, 0.34, 5)(x, y, z) : undefined;
} };
const akatsukiblood = { paints: { red: '#dc2038' }, mark(x, y, z, m) {
  if (m !== 'body' && m !== 'shell') return;
  const [u, w] = flat(x, y, z), h = noise(u * 2.4, w * 2.4, 1, 5);
  if (z > 0.95) return y > 0.5 + 0.35 * (h - 0.4) ? 'red' : y < 0 ? speck(['red'], 5.5, 0.44, 3)(x, y, z) : undefined;
  return m === 'shell' ? undefined : abs(z - 0.44 - 0.16 * (h - 0.5)) < 0.075 || h > 0.72 ? 'red' : undefined;
} };
const akatsukisplash = { paints: { red: '#d42444' }, mark(x, y, z, m) { return m === 'body' || m === 'shell' ? speck(['red'], z > 0.95 ? 9 : 4.2, 0.42, 3)(x, y, z) : undefined; } };
const uzidots = { paints: { grey: '#a8a2a4' }, mark(x, y, z, m) { return m === 'body' || m === 'plate' ? speck(['grey'], 4.4, 0.44, 6)(x, y, z) : undefined; } };
const uzibubbles = { paints: { lilac: '#7c5ccc' }, mark(x, y, z, m) { return m === 'body' || m === 'plate' ? speck(['lilac'], 3.6, 0.46, 2)(x, y, z) : undefined; } };

const peepoGlint = (a, b, c, d, r) => (x, y, z, m) => { const v = y * cos(0.56) + (z - 0.75) * sin(0.56); return (m === 'pupil' || m === 'eye') && min(hypot(x - a, v - b), hypot(x - c, v - d)) < r ? 'glint' : undefined; };
const peepoglint = { paints: { glint: '#fbfaf6' }, mark: peepoGlint(-0.24, 0.385, 0.14, 0.385, 0.036) };
const goblinglint = { paints: { glint: '#eef4f2' }, mark: peepoGlint(-0.27, 0.29, 0.18, 0.29, 0.036) };
const peepoeddy = { paints: { violet: '#8c7cc8', teal: '#5cbcb0' }, mark(x, y, z) { return speck(['violet', 'teal'], 4.2, 0.2, 6)(x, y, z); } };
const goblinpatina = { paints: { teal: '#3c807c' }, mark(x, y, z, m) { return m === 'body' && noise(x * 5, y * 5, z * 2, 3) + 0.4 * noise(x * 14, y * 14, z * 5, 4) > 0.86 ? 'teal' : undefined; } };

export const ART26 = {
  levelcheck, woodscheck, profanecheck, oculuseden, dolleden, woodseden, profaneeden, oculusdecamp, dogdecamp, woodsdecamp,
  profanedecamp, defenderworn, defendercorrupt, pilotmask, pilotblood, jawlessglint, undeadspree, warblood, warstripe, eggstarman,
  pinbotfangs, pinbotrust, creepbotflame, duckbroface, greenonijoker, garborhype, garboreva, flippertetsuo, flipperdessert,
  garblankhype, pandarcorgi, pandarrat, pandarhype, beastreva, beastrtar, smeggoo, smegmelon, goonbag2film, goonbag2fleck,
  brianfleck, refluxfleck, giantheart, giantnaught, furballferal, furballwraith, furballjingles, furballtiffany, furballbeige,
  fleurcapfire, heartbreaksick, heartbreaksad, heartbreakblind, necrocapfaerie, robbersuit, robberoasis, robbercaramel, robbershake,
  cursedsin, cursednova, cursedknight, blankbloodstone, blankaurora, blankmaelstrom, deathyspell, unitlcd, giantslime, giantgallow,
  giantwarm, giantcold, jellycubeone, jellycubegreen, jellycubepink, halfmoongreen, halfmoonpink, halfmoonviolet, halfmooncrayons,
  idyllone, idylltwo, idyllthree, dadgarlicslime, giantrous, giantrouc, giantphantom, eggheadraisin, eggheadberry, devilredink,
  devilblueink, creepmemento, creepmorph, antlerixgold, antlerixwendi, antlerixhell, penguinnavel, nomnomlight, burritotargets,
  burritocrown, blockone, blocktwo, blockthreea, blockthreeb, blockthreec, jupiearth, jupidora, jupitoxic, jupivoid, mongbubble,
  m33covoid, cliffordjaw, milobiff, milobuzz, peepoglint, peepoeddy, goblinglint, goblinpatina, rinneganpain, rinneganleader,
  rinnegancyber, uzumakisnow, uzumakitears, uchihaberry, itachistone, itachinight, akatsukiblood, akatsukisplash, uzidots,
  uzibubbles,
};
