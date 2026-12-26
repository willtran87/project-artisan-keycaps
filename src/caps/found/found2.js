// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, carve, paint, dist, clamp, smax } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { metal, longMetal, sunk, above, path, edge, less, disc, line, poly, rect, anod, shiny, coat, GOLD, RAW, JET } from '../models/metal.js';

const { abs, max, min, hypot, atan2, round, PI } = Math;

// --- nitwimp: Raw Brass and Aluminum -------------------------------------
// A plain first row key without any picture, milled and left as it came off the machine, sharp at the edges.

const BLANK = { edge: 0.03, corner: 0.06 };
found('nitwimp-raw-brass-and-aluminum', 'body', {}, metal(() => {}, BLANK), { list: [
  ['Brass', { body: shiny('#c9ae6e') }, 'Raw milled brass'],
  ['Aluminum', { body: RAW }, 'Raw milled aluminium'],
] });

// --- RAMA WORKS: Shrimp on the Barbie ------------------------------------
// Three shrimps in a row on a slant, each curled up with three gaps between its rings and a forked tail, over the bars of a grill.
const SHRIMP = [-0.205, -0.055, -0.155, -0.12, -0.085, -0.22, -0.055, -0.32, -0.07, -0.41, -0.13, -0.47, -0.2, -0.487, -0.29, -0.455, -0.36, -0.39, -0.425, -0.31, -0.365, -0.31, -0.33, -0.275, -0.295, -0.3, -0.29, -0.36, -0.24, -0.385, -0.228, -0.34, -0.26, -0.27, -0.305, -0.21, -0.3, -0.13, -0.255, -0.07];
const SHRIMP2 = [0.262, -0.07, 0.22, -0.14, 0.13, -0.163, 0.06, -0.145, 0.02, -0.09, -0.02, -0.068, -0.05, -0.085, -0.045, -0.125, 0, -0.14, 0.045, -0.18, 0.005, -0.19, 0, -0.265, -0.055, -0.225, -0.08, -0.17, -0.13, -0.09, -0.145, -0.02, -0.12, 0.06, -0.06, 0.108, 0.02, 0.118, 0.1, 0.085, 0.19, 0.01];
const GAPS = [[-0.225, -0.175, 0.02], [-0.17, -0.27, 0.025], [-0.155, -0.385, 0.018]], GAPS2 = [[-0.04, 0.015, 0.02], [0.06, 0, 0.025], [0.138, -0.08, 0.02]];
const GRILL = [-0.34, 0.465, -0.075, 0.16, -0.125, 0.455, 0.05, 0.25, 0.085, 0.45, 0.135, 0.39, -0.435, 0.345, -0.175, 0.035, -0.435, 0.105, -0.29, -0.06, -0.44, -0.12, -0.365, -0.21, 0.315, -0.035, 0.425, -0.155, 0.23, -0.175, 0.42, -0.385, 0.1, -0.26, 0.275, -0.465, -0.01, -0.375, 0.065, -0.47];
found('rama-australian-bush-fire-relief-shrimp-on-the-b', 'body shrimp', {}, metal((u, v) => {
  if (above() > 0.12) return;
  const up = u + v > 0.215, a = up ? u - 0.47 : u, b = up ? v - 0.51 : v;
  let d = min(poly(a, b, SHRIMP), poly(u, v, SHRIMP2));
  for (const [x, y, r] of GAPS) d = max(d, r - hypot(a - x, b - y));
  for (const [x, y, r] of GAPS2) d = max(d, r - hypot(u - x, v - y));
  for (let i = 0; i < GRILL.length; i += 4) d = min(d, line(u, v, GRILL[i], GRILL[i + 1], GRILL[i + 2], GRILL[i + 3], 0.03));
  sunk(d, 1, 0.03);
}), { list: [['Black', { body: anod('#333336'), shrimp: '#cf857d' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: BOXR king -----------------------------------------------
// A plain mirror-gold key with a square step cut deep into its back left corner.
found('rama-boxr-king', 'body', {}, metal(() => {}, { edge: 0.04, corner: 0.08, sides: (x, y, z) => {
  carve(max(smax(x + 0.25, 0.33 - y, 0.06), 0.78 - z), 0.04, 0);
} }), { list: [['Gold', { body: GOLD }, 'Brass with a gold PVD coat']] });

// --- RAMA WORKS: SA shapes -----------------------------------------------
// The SA key as RAMA draws it: its sides bend inwards towards the top, which is a shallow bowl. `cut(x, y, z)` is for what is milled into it.
const DOME = { wx: 0.67, high: 1.38, dish: 0.07 };
const domed = (cut) => (x, y, z) => {
  const { wx, high, dish } = DOME, t = clamp(z / high), w = 1 - (1 - wx) * t ** 1.45, r = 0.06 + 0.12 * t, qx = abs(x) - w + r, qy = abs(y) - w + r;
  const side = (hypot(max(qx, 0), max(qy, 0)) + min(max(qx, qy), 0) - r) * 0.92, s = min(1, hypot(x, y) / (wx * 1.2)), top = z - high + dish * (1 - s * s);
  begin();
  add(smax(smax(side, top * 0.98, 0.07), -z, 0.03), 0);
  if (cut && z > 1) cut(x, y, z);
  return dist();
};

// --- RAMA WORKS: Invyr SA Row 3 Aluminium --------------------------------
// A plain SA key without a legend, tall and rounded, in bead-blasted aluminium.
found('rama-invyr-sa-row-3-aluminium', 'body', {}, domed(), { list: [['Clear', { body: anod('#c9cacf') }, 'Clear anodised aluminium']] });

// --- RAMA WORKS: LNY 2022 Double Happiness -------------------------------
// The sign for double happiness, drawn as a round seal in red on gold: two mirrored halves held together by two long bars.
found('rama-lny-2022-double-happiness', 'body red', {}, metal((u, v) => {
  if (above() > 0.12) return;
  const a = abs(u), oval = disc(u, v, 0.505, 0.557);
  const d = min(
    poly(a, v, [0.022, 0.412, 0.185, 0.412, 0.185, 0.475, 0.25, 0.44, 0.25, 0.412, 0.285, 0.412, 0.35, 0.35, 0.25, 0.35, 0.25, 0.236, 0.435, 0.236, 0.465, 0.168, 0, 0.168, 0, 0.236, 0.185, 0.236, 0.185, 0.35, 0.022, 0.35]),
    less(poly(a, v, [0.022, 0.12, 0.482, 0.12, 0.5, 0.02, 0.498, -0.052, 0.022, -0.052]), rect(a - 0.258, v - 0.034, 0.174, 0.027)),
    poly(a, v, [0, -0.096, 0.492, -0.096, 0.475, -0.166, 0, -0.166]),
    rect(a - 0.218, v + 0.13, 0.033, 0.14),
    less(max(oval, 0.022 - a, v + 0.21), max(disc(u, v, 0.443, 0.495), 0.088 - a, v + 0.278)),
  );
  sunk(d, 1, 0.04);
}), { list: [['Gold', { body: GOLD, red: '#e2221f' }, 'Gold-coloured metal, red enamel']] });

// --- RAMA WORKS: LNY 2022 Year of the Tiger Enter ------------------------
// Black tiger stripes that run over the whole top of a golden Enter key, most of them slanting up to the right.
const STRIPES = [
  [-1.53, 0.72, -1.48, 0.735, -1.25, 0.7, -1.1, 0.69, -0.95, 0.72, -0.72, 0.85, -0.45, 0.85, -0.65, 0.7, -0.8, 0.62, -1.05, 0.56, -1.25, 0.58, -1.4, 0.64, -1.5, 0.69],
  [-1.53, 0.38, -1.5, 0.41, -1.4, 0.35, -1.2, 0.27, -0.9, 0.16, -0.72, 0.14, -0.5, 0.18, -0.2, 0.3, 0.1, 0.48, 0.3, 0.64, 0.52, 0.85, 0.74, 0.85, 0.55, 0.72, 0.35, 0.55, 0.2, 0.36, 0.05, 0.26, -0.2, 0.13, -0.45, 0, -0.6, -0.13, -0.72, -0.16, -0.82, -0.26, -0.9, -0.28, -1, -0.22, -1.1, -0.18, -1.4, -0.15, -1.6, -0.06, -1.75, 0.06, -1.85, 0.15, -2.1, 0.32, -2.1, 0.5, -1.97, 0.37, -1.85, 0.25, -1.7, 0.1, -1.5, 0, -1.25, -0.1, -1.1, -0.11, -0.9, -0.07, -0.84, -0.01, -0.9, 0.02, -1.1, 0.1, -1.3, 0.18, -1.4, 0.27, -1.5, 0.35],
  [-2.1, 0.13, -1.97, 0.06, -1.8, -0.06, -1.83, -0.1, -2.1, 0.02],
  [-2.1, -0.14, -1.7, -0.27, -1.5, -0.34, -1.25, -0.37, -1.15, -0.43, -1.05, -0.47, -0.95, -0.45, -0.75, -0.35, -0.55, -0.23, -0.48, -0.24, -0.47, -0.31, -0.6, -0.48, -0.65, -0.6, -0.75, -0.67, -1, -0.73, -1.4, -0.79, -1.7, -0.77, -2.1, -0.7, -2.1, -0.5, -1.7, -0.65, -1.45, -0.64, -1.42, -0.56, -1.46, -0.52, -1.7, -0.46, -2.1, -0.34],
  [0.42, 0.4, 0.5, 0.4, 0.5, 0.34, 0.4, 0.2, 0.36, 0.1, 0.35, -0.05, 0.35, -0.13, 0.28, -0.2, 0.15, -0.29, 0.05, -0.42, -0.02, -0.55, -0.1, -0.68, -0.25, -0.8, -0.32, -0.9, -0.67, -0.9, -0.5, -0.73, -0.42, -0.62, -0.35, -0.48, -0.22, -0.38, -0.05, -0.27, 0.1, -0.1, 0.25, 0.1, 0.35, 0.3],
  [-0.12, -0.9, 0.02, -0.72, 0.2, -0.54, 0.22, -0.58, 0.12, -0.75, 0.04, -0.9],
  [0.41, -0.4, 0.46, -0.44, 0.52, -0.4, 0.7, -0.15, 0.9, 0.07, 1.15, 0.32, 1.35, 0.52, 1.65, 0.54, 2.1, 0.62, 2.1, 0.85, 1.8, 0.79, 1.65, 0.75, 1.5, 0.69, 1.35, 0.65, 1.2, 0.5, 1, 0.34, 0.86, 0.21, 0.81, 0.22, 0.81, 0.29, 0.9, 0.45, 1, 0.57, 1.12, 0.68, 1.2, 0.85, 1.05, 0.85, 0.95, 0.68, 0.75, 0.47, 0.65, 0.33, 0.61, 0.2, 0.58, 0, 0.52, -0.2],
  [0.54, -0.9, 0.66, -0.9, 0.75, -0.72, 0.85, -0.45, 0.95, -0.35, 1.2, -0.2, 1.45, 0, 1.65, 0.16, 2.1, 0.18, 2.1, 0.36, 1.8, 0.38, 1.6, 0.33, 1.42, 0.23, 1.25, 0.07, 1.1, -0.05, 0.95, -0.17, 0.85, -0.32, 0.75, -0.5, 0.65, -0.7],
  [1.3, -0.36, 1.5, -0.18, 2.1, 0.07, 2.1, 0, 1.75, -0.15, 1.5, -0.26, 1.33, -0.42, 1.28, -0.4],
  [1.24, -0.9, 1.45, -0.8, 1.7, -0.62, 2.1, -0.42, 2.1, -0.33, 1.8, -0.35, 1.65, -0.46, 1.35, -0.7],
  [0.91, -0.9, 1.04, -0.9, 1.05, -0.72, 1, -0.69, 0.95, -0.72],
];
found('rama-lny-2022-year-of-the-tiger-enter', 'body black', {}, longMetal((u, v, end) => {
  if (above() > 0.1 || above() < -0.12) return;
  const x = (u * 1.96) / end;
  let d = 1e9;
  for (const s of STRIPES) d = min(d, poly(x, v, s));
  sunk(d - 0.008, 1, 0.03);
}), { list: [['Gold', { body: GOLD, black: '#2b2b2d' }, 'Gold-coloured metal, black enamel']] });

// --- RAMA WORKS: the Wave ------------------------------------------------
// Five round grooves are milled level from left to right. The top is hollow, so they are deep at the sides, taper to a point towards
// the middle and leave notches in both side edges.
const waves = (v, z, gap, first, low, r) => { const i = clamp(round((first - v) / gap), 0, 4); return hypot(v - first + i * gap, z - low - r) - r; };
const WAVE = { wx: 0.67, wy: 0.82, cy: 0.16, high: 1.24, tilt: 0, dish: 0.115, edge: 0.03, corner: 0.09, sides: (x, y, z) => { if (z > 1) carve(waves(y - 0.16, z, 0.29, 0.59, 1.128, 0.092), 0.012, 0); } };
const wave = () => metal(() => {}, WAVE);

// --- RAMA WORKS: Tactile Aluminium Wave ----------------------------------
// The first round, in paint: five grooves from either side that you feel with your finger.
found('rama-tactile-aluminium-wave', 'body', {}, wave(), { list: [
  ['Raw', { body: anod('#c2bfbc') }, 'Raw milled aluminium'],
  ...[['Red', '#f06167'], ['Orange', '#f8764b'], ['Green', '#52cf53'], ['Blue', '#63c8e7'], ['Black', '#3f3f41'], ['Miami', '#f994bd'], ['Miami 2', '#7ad5c9'], ['Hyperfuse', '#715792']].map(([n, c]) => [n, { body: coat(c) }, 'Milled aluminium, painted']),
] });

// --- RAMA WORKS: Wave R02 Space Grey -------------------------------------
// The same key a round later, in grey anodised metal.
found('rama-wave-r02-space-grey', 'body', {}, wave(), { list: [['Space Grey', { body: anod('#6a6e71') }, 'Bead-blasted and anodised aluminium']] });

// --- RAMA WORKS: SA Waves Liquid Series ----------------------------------
// The Wave on the tall SA key with its bent sides, polished like a mirror.
found('rama-sa-waves-liquid-series', 'body', {}, domed((x, y, z) => carve(waves(y, z, 0.268, 0.536, 1.293, 0.08), 0.012, 0)), { list: [
  ...[['Moon', '#cfd2d4'], ['Mercury', '#5a6168'], ['Hydro', '#3f78cc'], ['Chocolate', '#c9703f'], ['Gold', '#dcab3c'], ['Rose', '#d3a09c']].map(([n, c]) => [n, { body: shiny(c) }, n === 'Moon' ? 'Mirror-polished stainless steel' : 'Mirror-polished stainless steel with a PVD coat', ...(n === 'Hydro' || n === 'Mercury' ? [12] : [])]),
] });

// --- RAMA WORKS: NK_ Wave ------------------------------------------------
// Five even ribs across the whole top. The coat runs from orange in the middle of every side over pink and purple to blue at the edges.
found('rama-nk-wave', 'body pink purple blue shade salmon', {}, metal((u, v) => {
  if (abs(above()) > 0.15) return;
  const f = v + 0.625, i = clamp(round(f / 0.292), 0, 4), g = f - i * 0.292;
  carve(max(abs(g) - 0.075, -above() - 0.05 * (1 - (g / 0.09) ** 2)), 0.02, 0);
}, { edge: 0.035, corner: 0.07, sides: (x, y, z) => {
  if (dist() > 0.05) return;
  const t = z / 1.08, X = 1 - 0.36 * t, front = 1 - 0.26 * t, back = 1 - 0.16 * t, e = max(abs(x) / X, (y > 0 ? y / back : -y / front));
  const top = above() > -0.09, on = abs(x) / X > (y > 0 ? y / back : -y / front), a = on ? (y > 0 ? back - y : front + y) : X - abs(x);
  if (top) {
    const f = y + 0.575, i = clamp(round(f / 0.292), 0, 4), g = f - i * 0.292, s = 0.64 - abs(x);
    paint(-1, s < 0.05 || (e > 0.93 && y < -0.68) ? 3 : s < 0.17 ? 2 : s < 0.36 ? 1 : 5);
    paint(abs(g) - 0.07, 4);
    return;
  }
  const d = min(a, z * 0.9, (1.03 - z) * 0.9);
  paint(-1, d < 0.045 ? 3 : d < 0.11 ? 2 : d < 0.21 ? 1 : 0);
} }), { list: [['Rainbow', { body: anod('#ff8238'), pink: anod('#ec3a92'), purple: anod('#9a2cf5'), blue: anod('#3f86fa'), shade: coat('#1a0f1e'), salmon: anod('#f58478') }, 'Stainless steel with a PVD coat of many colors']] });

// --- RAMA WORKS: X and O in polished steel -------------------------------
// A stout key with a shallow bowl for a top. The X is a pocket with round ends, the O a round one of the same width that leaves a knob in the middle.
const LETTER = { wx: 0.73, wy: 0.73, cy: 0.02, high: 1.22, tilt: 0, dish: 0.06, bowl: true, edge: 0.07, corner: 0.2 };
const letterX = () => metal((u, v) => sunk(path(abs(u), abs(v), [0, 0, 0.32, 0.32], 0.145), 1, 0.065), LETTER);
const letterO = () => metal((u, v) => sunk(edge(hypot(u, v) - 0.4, 0.145), 1, 0.065), LETTER);
const LIQUID = { Mercury: ['#5c5d62', 5], Rose: ['#d3a084', 10], Gold: ['#d9b054', 10], Moon: ['#b9bbbd', 20], Black: ['#2b2b30', 25] };

// --- RAMA WORKS: Stainless Steel Mirror X/O ------------------------------
// The X and the O, each in four or five mirror finishes.
found('rama-stainless-steel-mirror-x-o', 'body letter', { letter: 'body' }, letterX(), {
  shapes: { o: { map: letterO(), of: (name) => name.endsWith(' O') } },
  list: ['Mercury', 'Rose', 'Gold', 'Moon', 'Black'].flatMap((n) => (n === 'Black' ? ['O'] : ['X', 'O']).map((l) => [`Liquid ${n} ${l}`, { body: shiny(LIQUID[n][0]) }, 'Mirror-polished stainless steel with a PVD coat', LIQUID[n][1]])),
});

// --- RAMA WORKS: Stainless Steel X Liquid Black --------------------------
// The same X, the first of the letters, in black.
found('rama-stainless-steel-x-liquid-black', 'body letter', { letter: 'body' }, letterX(), { list: [['Liquid Black', { body: JET }, 'Mirror-polished stainless steel with a black PVD coat']] });

// --- Salvun: Event Horizon -----------------------------------------------
// Four flat square caps, 6 mm high with upright sides under a bevelled edge. The sides are blotched dark over bright metal. The top is flat
// aluminium with fine brush marks; on the brass set, Supermassive, it is ground in rows of overlapping discs, each with light and dark rays.
const tile = (top) => (x, y, z) => {
  begin();
  const d = rect(x, y, 1, 1, 0.13), e = max(smax(d, z - 0.667, 0.05), -z);
  if (e > 0.15) return e;
  add(e, 0);
  if (z > 0.58) { if (z > 0.645) top?.(x, y); return dist(); }
  paint(0.55 * noise(x * 6.5 + 7, y * 6.5, z * 6.5) + 0.45 * noise(x * 13, y * 13 + 3, z * 13) - 0.56, 1);
  return dist();
};
const discs = (x, y) => {
  for (let i = -4; i <= 4; i++) {                       // the row at the front lies on top
    const cy = i * 0.284 + 0.13, o = (i & 1) * 0.284, cx = round((x - o) / 0.568) * 0.568 + o, u = x - cx, v = y - cy;
    if (hypot(u, v) > 0.284) continue;
    const a = (atan2(v, u) * 180) / PI, ray = (m, w) => abs(((a - m + 540) % 360) - 180) < w;
    paint(ray(60, 16) || ray(165, 20) || ray(-35, 14) || ray(-130, 12) || hypot(u, v) > 0.262 ? -1 : 1, 2);
    return;
  }
};
found('salvun-event-horizon', 'body blotch ray', {}, tile((x, y) => paint(0.6 - noise(x * 1.3, y * 42, 0), 2)), {
  shapes: { discs: { map: tile(discs), of: (name) => name === 'Supermassive' } },
  list: [
    ['Event Horizon', { body: anod('#b4b4b6'), blotch: '#3c3c3e', ray: anod('#a9a9ac') }, 'Aluminium, set of four'],
    ['Supermassive', { body: anod('#d8ca82'), blotch: '#383430', ray: anod('#ab9448') }, 'Brass, set of four'],
  ],
});
