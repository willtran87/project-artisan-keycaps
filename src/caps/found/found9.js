// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { add, carve, paint, dist, smax, smin, box, cap } from '../../render/sdf.js';
import {
  metal, longMetal, sunk, raised, flat, above, SA, DSA, path, soft, edge, less, word, disc, line, poly, rect, anod, shiny, coat, oil, STEEL,
} from '../models/metal.js';

const { abs, max, min, hypot, sin, cos, atan2, round, PI } = Math;

/** The mark in the middle of the back of HIBI's caps, a flower of eight round petals, sunk in and filled with part `m`. */
const petals = (m) => (x, y, z) => {
  if (y < 0.8 || z > 0.7) return;
  const s = PI / 4, r = hypot(x, z - 0.36), a = atan2(z - 0.36, x) - s / 2, b = a - round(a / s) * s;
  carve(max(line(r * cos(b), r * sin(b), 0, 0, 0.14, 0, 0.04), -dist() - 0.03), 0.01, m);
};
/** Like path(), for a broad pen: strokes are 1 / 0.6 times as wide across as they are high. `pen` makes the list of points ready. */
const pen = (p) => p.map((c, i) => (i % 2 ? c : c * 0.6));
const script = (u, v, lines, r) => { let d = 1e9; for (const p of lines) d = min(d, path(u * 0.6, v, p, r)); return d; };

// --- HIBI: DMG Speaker ------------------------------------------------------
// The loudspeaker corner of a handheld console: the front right corner of the top slopes down, with six slanted slots across the crease.
found('hibi-dmg-speaker', 'body slot', {}, metal((u, v) => {
  const s = (u - 0.63) * 0.56 - (v + 0.1) * 0.83, r = above() + 0.32 * max(s, 0);
  carve(-(above() + 0.32 * s) * 0.95, 0.02, 0);
  let d = 1e9;
  for (let i = 0; i < 6; i++) d = min(d, line(u, v, -0.25 + 0.111 * i, -0.36 + 0.08 * i, -0.01 + 0.111 * i, -0.73 + 0.08 * i, 0.027));
  carve(max(d, -r - 0.035), 0.012, 1);
}, { sides: petals(1) }), { list: [['Warm grey', { body: anod('#cdc1bd'), slot: '#9c8f89' }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: Dolch R5 Cherry ---------------------------------------------
// Two cherries on one stalk with a leaf behind them, white in deep pockets. Thin walls of dark metal keep the parts asunder.
const LEAF = [-0.03, 0.34, -0.065, 0.18, 0.03, -0.08, 0.13, -0.19, 0.24, -0.25, 0.35, -0.29, 0.375, -0.05, 0.34, 0.1, 0.25, 0.24, 0.15, 0.3, 0.06, 0.33];
found('rama-dolch-r5-cherry', 'body cherry', {}, metal((u, v) => {
  const one = hypot(u + 0.235, v + 0.03) - 0.232, leaf = less(less(poly(u, v, LEAF), one - 0.045), poly(u, v, [0, 0.42, 0.075, 0.36, 0.2, -0.03, 0.165, -0.04]));
  const two = less(less(hypot(u + 0.03, v + 0.375) - 0.232, one - 0.045), leaf - 0.04);
  const stalk = min(hypot(u + 0.05, v - 0.44) - 0.062, path(u, v, [-0.2, 0.17, -0.14, 0.31, -0.06, 0.43], 0.026), line(u, v, -0.04, 0.42, 0.04, 0.22, 0.027));
  sunk(min(one, two, leaf, stalk), 1, 0.06);
}), { list: [['Dolch', { body: anod('#48484a'), cherry: '#e8e8e6' }, 'Metal, enamel']] });

// --- RAMA WORKS: Dots R2 ------------------------------------------------------
// Nothing but one round dot, sunk into the middle of a polished top. The many-colored one is green on top with violet edges, red and blue on its sides.
found('rama-dots-r2', 'body top rim dot flank', { top: 'body', rim: 'body', dot: 'body', flank: 'body' }, metal((u, v) => {
  const e = rect(u, v, 0.64, 0.79, 0.12);
  paint(max(e, -above() - 0.05), 2);
  paint(max(e + 0.07, -above() - 0.05), 1);
  sunk(disc(u - 0.01, v + 0.03, 0.25), 3, 0.05);
}, { sides: (x, y, z) => { if (z < 1 && abs(x) > 0.5 && abs(x) + 0.15 * z > abs(y - 0.05 * z)) paint(z - 0.99, 4); } }), { list: [
  ['Silver', { body: STEEL }, 'Brass with a silver PVD coat', 661],
  ['Colourful', { body: { c: ['#c8657a', '#bd6280', '#5a9f72'], mix: 'fade', axis: 'z', metal: true }, flank: { c: ['#3f8fb5', '#3a84aa', '#5a9f72'], mix: 'fade', axis: 'z', metal: true }, top: oil('#55b566', '#7fd67c', '#3f8f58'), rim: shiny('#a5709a'), dot: shiny('#525c98') }, 'Stainless steel with a many-colored PVD coat', 1309],
] });

// --- HIBI and RAMA WORKS: the caps for GMK Dracula ------------------------------
// The eye of the set: its upper left half and its lower right half with a slash between them. The one half is the other turned round.
const LID = [-0.44, 0.02, -0.38, 0.085, -0.3, 0.15, -0.18, 0.215, -0.05, 0.24, 0.03, 0.235, 0.09, 0.22, -0.175, -0.055, -0.19, 0, -0.18, 0.055, -0.155, 0.1, -0.175, 0.125, -0.34, 0.005, -0.21, -0.095, -0.27, -0.15];
const HOLE = [0.2, 0.09, 0.225, 0.1, 0.34, 0.005, 0.165, -0.115, 0.185, -0.02];
const eye = (u, v) => min(poly(u, v, LID), line(u, v, 0.39, 0.355, -0.34, -0.405, 0.036), less(poly(u, v, [0.27, 0.16, 0.35, 0.105, 0.44, 0.01, 0.44, -0.015, 0.33, -0.115, 0.2, -0.195, 0.08, -0.24, 0, -0.25, -0.12, -0.225, -0.16, -0.21]), poly(u, v, HOLE)));

// Capitals of the error messages, square like those of an old terminal, on a grid from 0 to 1 both ways.
const TERM = { C: [[1, 1, 0, 1, 0, 0, 1, 0]], R: [[0, 0, 0, 1, 1, 1, 1, 0.42, 0, 0.42], [0.45, 0.42, 1, 0]], I: [[0, 0, 0, 1]], T: [[0, 1, 1, 1], [0.5, 1, 0.5, 0]], A: [[0, 0, 0, 1, 1, 1, 1, 0], [0, 0.42, 1, 0.42]],
  L: [[0, 1, 0, 0, 1, 0]], E: [[1, 1, 0, 1, 0, 0, 1, 0], [0, 0.5, 1, 0.5]], O: [[0, 0, 0, 1, 1, 1, 1, 0, 0, 0]], '!': [[0, 1, 0, 0.4], [0, 0, 0, 0.03]] };
/** Letters at places given as [left end, width] each, from v0 up by `tall`, `r` to either side of the middle of a stroke. */
const term = (u, v, text, at, v0, tall, r) => {
  let d = 1e9;
  for (let i = 0; i < text.length; i++) {
    const [a, w] = at[i], x = u - a;
    if (x < -0.15 || x > w + 0.15) continue;
    for (const p of TERM[text[i]]) for (let k = 0; k < p.length - 2; k += 2) d = min(d, line(x, v, p[k] * w, v0 + p[k + 1] * tall, p[k + 2] * w, v0 + p[k + 3] * tall, r));
  }
  return min(d, 0.12);
};
const CRITICAL = [[-1.56, 0.13], [-1.35, 0.13], [-1.14, 0], [-1.05, 0.14], [-0.82, 0], [-0.71, 0.13], [-0.49, 0.13], [-0.26, 0.13]], ERROR = [[0.12, 0.15], [0.36, 0.15], [0.6, 0.15], [0.85, 0.14], [1.1, 0.15], [1.38, 0]];

// HIBI: a white cap with the eye in black, a dark one with the eye standing in a square of light blue, and an Enter that reports a critical error.
found('hibi-dracula', 'body ink mark', { mark: 'body' }, metal((u, v) => { sunk(eye(u * 1.06, v * 1.06), 1, 0.045); }), {
  shapes: { box: { map: metal((u, v) => { sunk(less(rect(u, v, 0.45, 0.475, 0.07), eye(u / 0.66, v / 0.66) * 0.66), 1, 0.045); }, { sides: petals(2) }), of: (n) => n === 'Box Eye' } },
  wide: longMetal((u, v) => {
    if (abs(v) > 0.35) return;
    sunk(u < 0 ? term(u, v, 'CRITICAL', CRITICAL, -0.12, 0.24, 0.027) : less(rect(u - 0.79, v, 0.78, 0.235, 0.06), term(u, v, 'ERROR!', ERROR, -0.125, 0.25, 0.03)), 1, 0.045);
  }),
  list: [
    ['Critical ERROR! 2.25u', { body: anod('#2a2a35'), ink: '#e63c3a' }, 'Anodised aluminium, enamel'],
    ['Eye', { body: coat('#dde2e1'), ink: '#14161f' }, 'Aluminium with a white e-coat, enamel'],
    ['Box Eye', { body: anod('#262633'), ink: '#6cc4d6', mark: '#4fb4cf' }, 'Anodised aluminium, enamel'],
  ],
});

// RAMA WORKS: ERR! in the red of the cap, standing in a dark box.
found('rama-dracula-err', 'body box', {}, metal((u, v) => {
  sunk(less(rect(u, v - 0.03, 0.487, 0.23, 0.07), term(u, v, 'ERR!', [[-0.35, 0.13], [-0.115, 0.13], [0.12, 0.13], [0.35, 0]], -0.085, 0.225, 0.029)), 1, 0.05);
}), { list: [['Red', { body: anod('#d03344'), box: '#232329' }, 'Anodised aluminium, enamel']] });

// RAMA WORKS: the eye with the slash alone, dark grey on white.
found('rama-dracula-eye', 'body eye', {}, metal((u, v) => { sunk(eye(u, v), 1, 0.045); }), { list: [['White', { body: coat('#f2f0ef'), eye: '#38383d' }, 'Aluminium with a white coat, enamel']] });

// --- RAMA WORKS: 1930 Face and Horns --------------------------------------------
// In the style of old cartoons: a bald man with cut-pie eyes and a long striped beard, and a gloved hand making the horns. White, in a shallow pocket that follows the outline.
const SKULL = [-0.245, 0.15, -0.225, 0.26, -0.13, 0.345, 0, 0.37, 0.13, 0.345, 0.225, 0.26, 0.245, 0.15, 0.22, 0.07, 0.17, 0.022, 0.11, 0.035, 0.06, 0.07, -0.06, 0.07, -0.11, 0.035, -0.17, 0.022, -0.22, 0.07];
const BEARD = [[0.018, -0.07, 0.036, -0.07, 0.078, -0.39, 0.024, -0.395], [0.088, -0.075, 0.105, -0.08, 0.165, -0.33, 0.125, -0.36], [0.172, -0.09, 0.19, -0.075, 0.248, -0.2, 0.222, -0.285, 0.21, -0.28]];
found('rama-1930-face-and-horns', 'body white', {}, metal((u, v) => {
  const a = abs(u);
  if (hypot(u, v) > 0.55) return;
  sunk(min(disc(u, v - 0.115, 0.32, 0.315), disc(u, v + 0.09, 0.325, 0.36), hypot(a - 0.3, v - 0.14) - 0.055), 0, 0.02);
  const pie = (x) => less(disc(x, v - 0.19, 0.052, 0.1), poly(x, v, [0.005, 0.185, -0.09, 0.245, -0.09, 0.15]));
  let d = less(soft(u, v, SKULL, 0.025), min(pie(u + 0.12), pie(u - 0.12)));
  d = min(d, soft(a, v, [0.035, 0.005, 0.075, 0.012, 0.135, -0.022, 0.05, -0.022], 0.015), soft(a, v, [0.265, 0.01, 0.245, -0.04, 0.262, -0.1, 0.27, -0.1], 0.012));
  for (const p of BEARD) d = min(d, soft(a, v, p, 0.014));
  sunk(d, 1, 0.045);
}, DSA), {
  shapes: { horns: { map: metal((u, v) => {
    if (hypot(u, v) > 0.55) return;
    let d = min(poly(u, v, [-0.15, -0.21, -0.07, -0.25, 0.03, -0.26, 0.12, -0.235, 0.175, -0.15, 0.178, 0.03, -0.09, 0.03, -0.15, -0.11]) - 0.055, line(u, v, -0.115, 0.325, -0.09, 0, 0.056), line(u, v, 0.157, 0.24, 0.185, 0.02, 0.046), line(u, v, 0.045, 0.07, 0.085, 0.055, 0.045), line(u, v, -0.208, -0.03, -0.17, -0.16, 0.045));
    d = less(d, min(line(u, v, -0.168, 0.1, -0.158, -0.07, 0.022), line(u, v, 0.007, 0.2, 0.008, 0.075, 0.018), line(u, v, 0.118, 0.2, 0.13, 0.065, 0.018)));
    const cuff = path(u, v, [-0.08, -0.365, 0.02, -0.38, 0.135, -0.345], 0.026);
    sunk(smin(d, cuff, 0.05) - 0.048, 0, 0.02);
    sunk(min(d, cuff), 1, 0.045);
  }, DSA), of: (n) => n === 'Horns' } },
  list: [['Face', { body: shiny('#8a8a8c'), white: '#f0f0ee' }, 'Polished aluminium, enamel'], ['Horns', { body: anod('#5b5d64'), white: '#f0f0ee' }, 'Anodised aluminium, enamel']],
});

// --- RAMA WORKS: the caps for the Dualshot sets -----------------------------------
// The letter D of the set, laid in four rows of enamel: red, orange, teal and blue. The top and the bottom row are whole, the ones between them leave the middle open.
const dee = (u, v, w, p) => {
  const all = max(rect(u + 0.5, v, w + 0.5, 2 * p - 0.01, 0.95 * p), -u - w);
  for (let i = 0; i < 4; i++) { const y = v - (1.5 - i) * p; sunk(max(all, rect(i % 3 ? abs(u) - w + 0.112 : u, y, i % 3 ? 0.112 : w, p / 2 - 0.017, 0.012)), i + 1); }
};
found('rama-sa-dual-shot', 'body red orange teal blue', {}, metal((u, v) => { dee(u, v, 0.424, 0.208); }, SA), {
  list: [['Dual Shot', { body: anod('#64656a'), red: '#f23a4b', orange: '#fcac3c', teal: '#1cb4c8', blue: '#256bcc' }, 'Anodised aluminium, enamel']],
});
// Omniikari: four arrows in the same colors that point inwards from the four sides. The other cap of the round is the D again, on Cherry's shape.
const ARROW = [-0.063, 0.108, 0.063, 0.108, 0.235, 0.3, 0.107, 0.43, 0, 0.322, -0.107, 0.43, -0.235, 0.3];
found('rama-dualshot-omniikari-and-d-cap', 'body red orange teal blue', {}, metal((u, v) => {
  const [m, x, y] = abs(u) > abs(v) ? (u > 0 ? [4, -v, u] : [2, v, -u]) : v > 0 ? [1, u, v] : [3, -u, -v];
  sunk(poly(x, y, ARROW), m);
}), {
  shapes: { d: { map: metal((u, v) => { dee(u, v, 0.443, 0.234); }), of: (n) => n === 'D Cap' } },
  list: ['Omniikari', 'D Cap'].map((n) => [n, { body: shiny('#8f9094'), red: '#e52431', orange: '#ffab2c', teal: '#1799ab', blue: '#177acc' }, 'Aluminium with a BEAM finish, enamel']),
});

// --- RAMA WORKS: the caps for GMK Earth Tones -------------------------------------
// Handwriting engraved into polished gold: "eh." on the small cap and "create" on the Enter.
const EH = [[-0.33, -0.18, -0.24, -0.13, -0.2, -0.05, -0.23, 0.02, -0.3, 0.02, -0.38, -0.05, -0.425, -0.17, -0.39, -0.28, -0.3, -0.32, -0.2, -0.28, -0.11, -0.19, -0.07, 0, 0.02, 0.2, 0.11, 0.29, 0.17, 0.28, 0.19, 0.2, 0.12, 0.05, 0.03, -0.05, -0.06, -0.17, -0.1, -0.31],
  [-0.07, -0.2, 0.02, -0.07, 0.1, -0.01, 0.16, -0.01, 0.18, -0.06, 0.12, -0.2, 0.12, -0.29, 0.18, -0.31, 0.25, -0.27, 0.31, -0.19]].map(pen);
found('rama-earth-tones-eh', 'body word', { word: 'body' }, metal((u, v) => { sunk(min(script(u, v, EH, 0.03), disc(u - 0.4, v + 0.27, 0.066, 0.073)), 1, 0.05); }), {
  list: [['Gold', { body: shiny('#b0a57f'), word: shiny('#8a7f55') }, 'Metal, gold-colored and polished']],
});
const E = [0.09, -0.15, 0.23, -0.1, 0.3, 0, 0.29, 0.09, 0.21, 0.115, 0.11, 0.06, 0.03, -0.06, 0.005, -0.18, 0.06, -0.3, 0.17, -0.33, 0.29, -0.28, 0.38, -0.18], at = (p, by) => p.map((c, i) => (i % 2 ? c : c + by));
const CREATE = [[-1.07, -0.01, -1.01, 0.02, -1.02, 0.09, -1.1, 0.125, -1.21, 0.08, -1.3, -0.05, -1.32, -0.2, -1.26, -0.3, -1.13, -0.325, -0.98, -0.25, -0.86, -0.08, -0.8, 0.06, -0.81, 0.15, -0.78, 0.21, -0.74, 0.19, -0.74, 0.07, -0.6, 0.06, -0.59, -0.03, -0.69, -0.2, -0.67, -0.3, -0.58, -0.325, -0.48, -0.26, -0.385, -0.18],
  at(E, -0.39), [0.42, 0.06, 0.3, 0.115, 0.17, 0.06, 0.09, -0.08, 0.06, -0.22, 0.09, -0.32, 0.17, -0.32, 0.27, -0.24, 0.37, -0.08, 0.42, 0.06, 0.36, -0.2, 0.38, -0.31, 0.46, -0.32, 0.54, -0.25, 0.6, -0.17, 0.75, 0.16, 0.81, 0.34], [0.66, 0.165, 0.89, 0.165], [0.75, 0.16, 0.66, -0.18, 0.69, -0.31, 0.76, -0.32, 0.86, -0.26, 0.96, -0.18], at(E, 0.96)].map(pen);
found('rama-earth-tones-enter', 'body word', { word: 'body' }, longMetal((u, v) => { if (abs(u) < 1.5 && abs(v) < 0.5) sunk(script(u, v, CREATE, 0.037), 1, 0.05); }), {
  list: [['Gold', { body: shiny('#b0a57f'), word: shiny('#8a7f55') }, 'Metal, gold-colored and polished']],
});

// --- Asero Foundry: Electric ------------------------------------------------------
// The sign for electricity, a bolt drawn as a thin light outline over nearly the whole height of the top.
const BOLT = [0.125, 0.595, -0.385, -0.15, 0.07, -0.01, -0.09, -0.6, 0.41, 0.26, -0.02, 0.125];
found('asero-electric', 'body bolt', {}, metal((u, v) => { flat(path(u, v, BOLT, 0.032, true), 1); }), { list: [['Bolt', { body: coat('#62bfac'), bolt: '#cfd0d6' }, 'Aluminium with a ceramic coat, etched']] });

// --- Aiglatson Studio: Evil Dolch ---------------------------------------------------
// The eye in the triangle: a raised frame with a trough of red enamel, and inside it, lower down, a red iris in the white of the eye under two lids.
found('aiglatson-evil-dolch', 'body red white pupil', {}, metal((u, v) => {
  const tri3 = (r) => poly(u, v, [0, 0.555, -0.545, -0.43, 0.545, -0.43]) + r;
  raised(tri3(-0.03), 0, 0.075);
  sunk(tri3(0), 1, -0.03);
  const inn = tri3(0.075);
  if (inn > 0.1) return;
  add(max(inn, above() - 0.075), 0);
  sunk(inn + 0.022, 0, -0.015);
  sunk(max(inn + 0.022, hypot(u, v + 0.293) - 0.363), 0, 0);
  sunk(max(inn + 0.022, hypot(u, v + 0.412) - 0.387), 0, 0.015);
  const r = hypot(u, v + 0.19);
  sunk(less(max(hypot(u, v - 0.125) - 0.455, hypot(u, v + 0.415) - 0.325), r - 0.135), 2, 0.04);
  sunk(max(r - 0.12, v + 0.085), 1, 0.04);
  sunk(r - 0.056, 3, 0.045);
}), { list: [['Evil Dolch', { body: anod('#333334'), red: '#a01f2d', white: '#e4e4e6', pupil: '#131315' }, 'Metal, enamel']] });

// --- HIBI: Evil Eye -----------------------------------------------------------------
// The charm against the evil eye: an almond with a white line round it, blue corners, a white ring and a black pupil.
found('hibi-evil-eye', 'body white blue pupil', {}, metal((u, v) => {
  const y = v + 0.01, r = hypot(u, y), lid = max(hypot(u, y + 0.236) - 0.486, hypot(u, y - 0.236) - 0.486);
  sunk(min(edge(lid, 0.021), abs(r - 0.12) - 0.04), 1);
  sunk(smax(lid + 0.065, 0.2 - r, 0.03), 2, 0.05);
  sunk(r - 0.055, 3, 0.05);
}, { sides: petals(1) }), { list: [
  ['N5', { body: anod('#2288c6'), white: '#dcdbd8', blue: '#23478c', pupil: '#17181b' }, 'Aluminium, enamel', 189],
  ['V4', { body: anod('#0b5cc6'), white: '#dcdbd8', blue: '#2f7fb8', pupil: '#17181b' }, 'Aluminium, enamel', 150],
] });
