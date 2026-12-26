// Metal caps with a picture cut into the top that Keycap Archivist does not list, modelled by eye from pictures on public pages.

import { found } from './found.js';
import { begin, add, melt, carve, paint, dist, clamp, lerp, smax, smooth } from '../../render/sdf.js';
import { noise } from '../../render/noise.js';
import { metal, sunk, flat, above, path, soft, edge, disc, line, poly, rect, anod, shiny, coat, oil, glows } from '../models/metal.js';

const { abs, max, min, hypot } = Math;

// --- RAMA WORKS: Amethyst Pickaxe ----------------------------------------
// A slanting pickaxe engraved in the gold: long handle, square eye, two curved blades and the stub of the handle above, all kept apart by thin straps.

const PICK = [[-0.085, 0.155, 0, 0.225, 0.435, -0.44, 0.345, -0.51], [-0.185, 0.31, -0.08, 0.38, -0.005, 0.26, -0.11, 0.19], [-0.215, 0.39, -0.14, 0.44, -0.11, 0.405, -0.185, 0.355],
  [-0.03, 0.375, 0.1, 0.43, 0.32, 0.505, 0.34, 0.47, 0.2, 0.4, 0.015, 0.305], [-0.205, 0.265, -0.16, 0.195, -0.3, 0.085, -0.425, -0.055, -0.445, -0.02, -0.33, 0.15]];
found('rama-amethyst-pickaxe', 'body cut', { cut: 'body' }, metal((u, v) => {
  for (const p of PICK) sunk(poly(u, v, p) - 0.009, 1, 0.05);
}), { list: [['Gold PVD', { body: shiny('#c4ab6e'), cut: shiny('#8a7440') }, 'Brass with a gold PVD coat']] });

// --- Salvun: Apollo --------------------------------------------------------
// The lunar lander, lasered through a black speckled coat down to the brass: round cabin with a hatch, box with four holes, three legs.
found('salvun-apollo', 'body brass', {}, metal((u, v) => {
  const x = abs(u - 0.027);
  let d = max(disc(x, v - 0.235, 0.265), 0.092 - v, -disc(x, v - 0.23, 0.092), -disc(x, v - 0.405, 0.032), -rect(x - 0.17, v - 0.232, 0.036, 0.014));
  d = min(d, max(rect(x, v + 0.067, 0.265, 0.137), -rect(x, v + 0.008, 0.14, 0.015), -disc(x - 0.046, v + 0.11, 0.028), -disc(x - 0.138, v + 0.11, 0.028)));
  d = min(d, line(x, v, 0, 0.48, 0, 0.55, 0.018), path(x, v, [0.25, 0.01, 0.38, -0.08, 0.435, -0.36], 0.02), path(x, v, [0.25, -0.195, 0.4, -0.235], 0.018), path(x, v, [0.37, -0.095, 0.265, -0.185], 0.018));
  flat(min(d, rect(x - 0.432, v + 0.39, 0.058, 0.032), line(x, v, 0, -0.2, 0, -0.38, 0.021), rect(x, v + 0.395, 0.06, 0.03)), 1);
}), { list: [['Apollo', { body: { c: '#23272e', matte: true, flake: '#566270', density: 0.05 }, brass: '#c79a56' }, 'Brass with a black coat, laser-etched']] });

// --- RAMA WORKS: Apollo Rocket Man ----------------------------------------
// An astronaut in glowing white enamel, drawn as a letter-like sign: round helmet from the side, open visor, one closed eye.
const HELMET = [0.3, 0.42, 0.2, 0.468, 0.1, 0.5, -0.05, 0.515, -0.2, 0.49, -0.32, 0.41, -0.4, 0.27, -0.427, 0.1, -0.425, -0.05, -0.4, -0.2, -0.33, -0.35, -0.22, -0.46, -0.1, -0.523, 0.02, -0.545, 0.09, -0.535, 0.115, -0.49,
  0.22, -0.475, 0.32, -0.42, 0.355, -0.385, 0.33, -0.355, 0.25, -0.41, 0.1, -0.44, -0.05, -0.42, -0.16, -0.35, -0.23, -0.25, -0.27, -0.1, -0.275, 0.05, -0.25, 0.17, -0.19, 0.23, -0.1, 0.255, 0.4, 0.265, 0.418, 0.3, 0.405, 0.35,
  0, 0.335, -0.17, 0.31, -0.1, 0.35, 0, 0.375, 0.3, 0.392];
const VISOR = [0.205, 0.2, 0.24, 0.23, 0.36, 0.23, 0.387, 0.15, 0.397, 0, 0.387, -0.15, 0.35, -0.27, 0.28, -0.35, 0.18, -0.378, 0.065, -0.372, 0.06, -0.345, 0.12, -0.25, 0.17, -0.14, 0.2, 0];
found('rama-apollo-rocket-man', 'body enamel', {}, metal((u, v) => {
  sunk(min(poly(u, v, HELMET), poly(u, v, VISOR), max(disc(u + 0.03, v - 0.015, 0.13), -disc(u - 0.025, v - 0.07, 0.122))), 1);
}), { list: [['Dark grey', { body: anod('#5a5c6d'), enamel: glows('#e2e2e4', '#eef0ff') }, 'Anodised aluminium, enamel']] });

// --- RAMA WORKS: GMK B ------------------------------------------------------
// A plain broad capital B engraved in bare polished metal.
const BIG_B = [-0.325, 0.39, -0.265, 0.452, 0.02, 0.452, 0.12, 0.42, 0.19, 0.345, 0.216, 0.24, 0.2, 0.13, 0.14, 0.055, 0.1, 0.025, 0.14, 0, 0.22, -0.05, 0.27, -0.13, 0.283, -0.22, 0.25, -0.33, 0.165, -0.42, 0.03, -0.457, -0.255, -0.457, -0.325, -0.39];
found('rama-gmk-b', 'body cut', { cut: 'body' }, metal((u, v) => {
  const eye = (x, y, a, b) => max(rect(x, y, a, b, 0.02), x > 0 ? disc(x - a + b, y, b * 1.02) - (x < a - b ? 9 : 0) : -9);
  sunk(max(poly(u, v, BIG_B), -eye(u + 0.065, v - 0.168, 0.115, 0.115), -eye(u + 0.02, v + 0.195, 0.147, 0.122)), 1, 0.05);
}), { list: [['Polished silver', { body: shiny('#c3c3c6'), cut: shiny('#8b8b90') }, 'Polished metal']] });

// --- RAMA WORKS: Bento Ō -----------------------------------------------------
// The Ō of bentō: a broad ring under a short bar with round ends.
found('rama-bento-o', 'body cut', { cut: 'body' }, metal((u, v) => {
  sunk(min(edge(disc(u, v + 0.157, 0.33), 0.072), line(u, v, -0.21, 0.478, 0.21, 0.478, 0.092)), 1, 0.05);
}), { list: [['Brass', { body: shiny('#d3b368'), cut: shiny('#96793a') }, 'Hand-polished brass with a PVD coat'], ['Red (PMS 178 C)', { body: anod('#e8525a'), cut: '#f0eeea' }, 'Anodised aluminium, white enamel']] });

// --- RAMA WORKS: Bento R2 Kanji --------------------------------------------
// 弁当, bento, in two square blocks of heavy strokes across the middle.
const BEN = [[-0.485, 0.15, -0.39, 0.15, -0.29, 0.31, -0.225, 0.265, -0.3, 0.15, -0.165, 0.155, -0.205, 0.2, -0.16, 0.258, 0.02, 0.075, -0.04, 0.025, -0.1, 0.09, -0.46, 0.07, -0.485, 0.08],
  [-0.485, -0.005, -0.355, -0.005, -0.355, 0.042, -0.283, 0.042, -0.283, -0.018, -0.18, -0.02, -0.18, 0.033, -0.105, 0.033, -0.105, -0.028, -0.01, -0.03, -0.01, -0.105, -0.105, -0.1, -0.105, -0.312, -0.18, -0.312, -0.18, -0.1, -0.283, -0.1, -0.3, -0.17, -0.34, -0.24, -0.41, -0.308, -0.462, -0.245, -0.4, -0.19, -0.357, -0.1, -0.485, -0.088],
  [0.035, 0.225, 0.09, 0.278, 0.178, 0.165, 0.125, 0.112], [0.31, 0.17, 0.41, 0.288, 0.462, 0.235, 0.365, 0.118]];
found('rama-bento-r2-kanji', 'body cut', { cut: 'body' }, metal((u, v) => {
  let d = min(rect(u - 0.247, v - 0.18, 0.037, 0.125), rect(u - 0.43, v + 0.105, 0.036, 0.2));
  for (const c of [0.047, -0.1, -0.245]) d = min(d, rect(u - 0.25, v - c, 0.205, 0.04));
  for (const p of BEN) d = min(d, poly(u, v, p));
  sunk(d, 1, 0.055);
}), { list: [['Mirror gold', { body: shiny('#cfac62'), cut: shiny('#8a6a2e') }, 'Brass with a gold PVD coat']] });

// --- RAMA WORKS: Bento R2 Waves ---------------------------------------------
// The old seigaiha pattern over the whole top: scales of three broad arcs round a half disc, each row in front of the one behind.
found('rama-bento-r2-waves', 'body cut', { cut: 'body' }, metal((u, v) => {
  let best = 1e9;
  for (let i = -3; i < 3; i++) for (const a of i & 1 ? [0.45, -1.19] : [-0.37, 1.27]) {
    const r = hypot(u - a, v - 0.13 - 0.445 * i);
    if (r > 0.95) continue;
    let d = min(r - 0.1, abs(r - 0.225) - 0.068, abs(r - 0.435) - 0.068, abs(r - 0.645) - 0.068);
    for (const e of [-1, 1]) d = max(d, 0.812 - hypot(u - a - 0.82 * e, v - 0.13 - 0.445 * (i - 1)));
    best = min(best, max(d, 0.812 - hypot(u - a, v - 0.13 - 0.445 * (i - 2))));
  }
  sunk(best, 1, 0.055);
}), { list: [['Gold PVD', { body: shiny('#cfac62'), cut: shiny('#8a6a2e') }, 'Brass with a gold PVD coat']] });

// --- RAMA WORKS: Beta ---------------------------------------------------------
// A tall black β with an open bow and a long straight leg.
const BETA = [-0.23, -0.47, -0.21, -0.512, -0.16, -0.527, -0.11, -0.512, -0.09, -0.47, -0.09, -0.31, -0.03, -0.335, 0.04, -0.342, 0.14, -0.315, 0.22, -0.24, 0.265, -0.1, 0.24, 0.015, 0.155, 0.1, 0.205, 0.17, 0.223, 0.25, 0.19, 0.36, 0.11, 0.432, 0, 0.46, -0.11, 0.437, -0.19, 0.365, -0.23, 0.24];
const BOW = [-0.095, 0.28, -0.07, 0.33, 0, 0.35, 0.06, 0.32, 0.085, 0.25, 0.06, 0.19, 0.01, 0.17, -0.03, 0.15, -0.038, 0.1, -0.01, 0.055, 0.04, 0.045, 0.1, 0, 0.12, -0.08, 0.1, -0.16, 0.03, -0.2, -0.04, -0.19, -0.09, -0.13, -0.1, -0.05];
found('rama-beta', 'body enamel', {}, metal((u, v) => {
  sunk(max(poly(u, v, BETA), -poly(u, v, BOW)), 1);
}), { list: [['Red', { body: anod('#b52e3a'), enamel: '#26262b' }, 'Anodised aluminium, black enamel']] });

// --- RAMA WORKS: Awaken ------------------------------------------------------
// A warning sign in glowing blue: a rounded triangle, open below between two dots, with a plus and a small solid triangle in it and two corner marks above.
// The coat of many colors is green on top, purple round its edge, red in front and blue at the sides, as it shimmers in the pictures.
found('rama-awaken', 'body top rim front glow', { top: 'body', rim: 'body', front: 'body' }, metal((u, v) => {
  const a = abs(u);
  paint(rect(u, v, 0.57, 0.72, 0.1), 1);
  let d = path(a, v, [0, 0.372, 0.03, 0.365, 0.075, 0.325, 0.377, -0.215, 0.392, -0.285, 0.36, -0.345, 0.3, -0.373], 0.034);
  d = min(d, disc(a - 0.205, v + 0.375, 0.05), path(a, v, [0.27, 0.375, 0.392, 0.375, 0.392, 0.255], 0.034), rect(a, v - 0.025, 0.105, 0.035, 0.01), rect(a, v - 0.025, 0.035, 0.11, 0.01));
  sunk(min(d, soft(u, v, [0, -0.225, 0.092, -0.39, -0.092, -0.39], 0.02)), 4, 0.025);
}, { sides: (x, y, z) => {
  if (above() > -0.07) return paint(-rect(x, y - 0.05, 0.57, 0.72, 0.1), 2);
  const t = clamp(z / 1.08), a = abs(x) / (1 - 0.36 * t), b = abs(y - 0.05 * t) / (1 - 0.21 * t);
  if (b > a) paint(-1, abs(b - a) < 0.07 ? 1 : 3);
} }), { list: [['Colourful PVD with blue glow', { body: oil('#2a7d9c', '#35789a', '#6d5f86'), top: oil('#157f54', '#1c8a5a', '#0c5a40'), rim: shiny('#553350'), front: oil('#c25565', '#b04c63', '#8a4c70'), glow: glows('#8cf0fa', '#7deaf5') }, 'Stainless steel, colourful PVD, glow enamel']] });

// --- THOK: Art Banana ----------------------------------------------------------
// A banana stuck to the cap with a slanting strip of tape: two deep yellow halves with a step inside, and the wine-red strip flush between them.
const TOPHALF = [-0.29, -0.015, -0.305, 0.1, -0.29, 0.2, -0.25, 0.295, -0.21, 0.36, -0.225, 0.45, -0.205, 0.515, -0.14, 0.53, -0.06, 0.5, -0.03, 0.44, -0.085, 0.3, -0.025, 0.18];
const LOWHALF = [-0.125, -0.305, 0.135, -0.085, 0.25, -0.14, 0.38, -0.163, 0.43, -0.2, 0.425, -0.27, 0.35, -0.35, 0.25, -0.405, 0.13, -0.428, 0, -0.395, -0.08, -0.35];
found('thok-art-banana', 'body banana tape', {}, metal((u, v) => {
  const d = min(poly(u, v, TOPHALF), poly(u, v, LOWHALF));
  sunk(d, 1, 0.045);
  sunk(d + 0.05, 1, 0.065);
  sunk(poly(u, v, [-0.475, -0.215, 0.195, 0.33, 0.338, 0.145, -0.33, -0.425]), 2, 0.008);
}, { corner: 0.15, edge: 0.07 }), { list: [['White and yellow', { body: coat('#e9e0d6'), banana: '#dcc727', tape: '#8c364f' }, 'Metal with a white e-coat, resin']] });

// --- Asero Foundry: Arch Engraved ---------------------------------------------
// The emblem of the set, a broad pointed A with an arched door, curved feet and two nicks, filled in flush.
const ARCH = [0, 0.6, 0.443, -0.265, 0.3, -0.195, 0.4, -0.285, 0.48, -0.375, 0.58, -0.54, 0.43, -0.425, 0.28, -0.35, 0.145, -0.318, 0.152, -0.2, 0.12, -0.095, 0.065, -0.045, 0, -0.03, -0.065, -0.045, -0.12, -0.095, -0.152, -0.2, -0.145, -0.318, -0.28, -0.35, -0.43, -0.425, -0.58, -0.54, -0.202, 0.205, -0.035, 0.1, -0.163, 0.28];
found('asero-arch-engraved', 'body arch', {}, metal((u, v) => { sunk(poly(u, v, ARCH), 1, 0.02); }, { corner: 0.16, dish: 0.045 }),
  { list: [['Engraved Blue', { body: coat('#5cc3c8'), arch: '#f0eeea' }, 'Coated aluminium, engraved and filled'], ['Engraved White', { body: coat('#dcdcdb'), arch: '#1f1f23' }, 'Coated aluminium, engraved and filled']] });

// --- Asero Foundry: Arch 3D ------------------------------------------------------
// The same A as a solid thing: its point lies at the back edge, the top is scooped out beside it, and its feet stand out over the front corners of the key.
found('asero-arch-3d', 'body black', {}, (x, y, z) => {
  const a = abs(x), t = clamp(z / 1.06), s = min(1, a / 0.66);
  const side = rect(x, y - 0.05 * t, 1 - 0.34 * t, 1 - 0.2 * t, 0.05 + 0.08 * t) * 0.94, roof = z - 1.055 + 0.23 * (1 - s * s) * smooth(0.88, 0.2, y);
  begin();
  if (side > 0.4) return side - 0.2;
  add(smax(smax(side, roof * 0.95, 0.05), -z, 0.03), 0);
  const front = lerp(-1, -0.73 - 0.26 * clamp((a - 0.15) / 0.72) ** 1.4, t) - y, lid = z - 1.035 - 0.035 * y;
  melt(smax(max(0.897 * a + 0.427 * y + 0.114 * z - 0.47, front * 0.9, y - 0.84 - 0.15 * (1 - t), -z), lid, 0.02), 0.02, 0);
  if (z > 0.6) {
    const door = min(disc(x, y + 0.44, 0.2), rect(x, y + 0.64, 0.2, 0.2));
    carve(max(door, 1.0 - 0.03 - 0.26 * smooth(-0.76, -0.42, y) - z), 0.02, 0);
    carve(max(min(line(x, y, 0.25, 0.27, 0.03, 0.12, 0.02), line(x, y, -0.77, -0.71, -0.48, -0.52, 0.02)), 0.05 + lid), 0.01, 0);
  }
  if (abs(dist()) < 0.04) {
    const top = lid > -0.025 && 0.897 * a + 0.427 * y + 0.114 * z < 0.465;
    const n = 0.7 * noise(x * 2.7 + 4, y * 2.7, z * 2.7, 3) + 0.3 * noise(x * 10, y * 10, z * 10, 4);
    if (n > (lid < -0.07 && a < 0.19 && y > -0.68 && y < -0.24 ? 0.32 : top ? 0.7 - 0.45 * smooth(0.3, 0.08, hypot(x + 0.13, (y - 0.12) * 0.6)) : z > 0.7 && y > -0.7 && a < 0.6 ? (x > 0 ? 0.36 : 0.6) : 0.52)) paint(-1, 1);
  }
  return dist();
}, { step: 0.75, list: [['Raw and black', { body: anod('#b9babe'), black: coat('#2a2a2f') }, 'Aluminium with worn black patches']] });

// --- Salvun: Analog Dreams -------------------------------------------------------
// The head of an antique statue in one thin line, lasered through a cream coat that is splashed all over with lilac, turquoise and yellow.
const SPLASH = [[[0.56, 0.3, 0.06], [0.31, 0.08, 0.055], [0.46, 0.06, 0.035], [0.53, -0.37, 0.08], [0.37, -0.21, 0.05], [0.62, 0.38, 0.05], [-0.02, -0.66, 0.05], [0.16, -0.47, 0.045], [-0.62, -0.02, 0.045], [-0.07, -0.26, 0.045], [0.3, 0.76, 0.05], [-0.62, 0.5, 0.03]],
  [[-0.465, 0.265, 0.048], [0.41, 0.175, 0.052], [-0.12, 0.7, 0.06], [-0.05, 0.22, 0.05], [0.29, -0.47, 0.045], [0.23, -0.7, 0.06], [-0.2, -0.6, 0.045], [-0.57, -0.2, 0.09], [0, -0.75, 0.05], [-0.4, -0.66, 0.035], [-0.55, -0.53, 0.05], [0.05, 0.64, 0.025]],
  [[-0.51, -0.28, 0.088], [-0.13, -0.585, 0.055], [-0.4, 0.745, 0.06], [-0.12, 0.44, 0.05], [-0.3, -0.54, 0.032], [0.35, -0.18, 0.028], [-0.08, -0.69, 0.032]]];
const STATUE = [[-0.2, -0.17, -0.27, -0.05, -0.31, 0.05, -0.31, 0.2, -0.335, 0.29, -0.3, 0.38, -0.26, 0.47, -0.21, 0.525, -0.1, 0.565, 0.01, 0.555, 0.1, 0.52, 0.17, 0.45, 0.2, 0.4, 0.28, 0.365, 0.315, 0.28, 0.295, 0.15, 0.3, 0, 0.275, -0.1, 0.24, -0.18, 0.225, -0.27, 0.18, -0.28],
  [-0.25, 0.02, -0.17, -0.03, -0.2, -0.18, -0.215, -0.3, -0.265, -0.36, -0.258, -0.43, -0.21, -0.49, -0.13, -0.52, -0.03, -0.58, 0.16, -0.565, 0.12, -0.49, 0.125, -0.43, 0.17, -0.28, 0.18, -0.15, 0.21, -0.03, 0.27, 0.02],
  [-0.09, -0.155, -0.03, -0.205, 0.05, -0.21, 0.13, -0.17, 0.185, -0.1], [-0.13, -0.51, -0.06, -0.49, 0, -0.515], [-0.14, -0.22, -0.09, -0.3, -0.02, -0.36, 0.015, -0.42],
  [-0.27, 0.115, -0.22, 0.21, -0.17, 0.25, -0.11, 0.335, -0.03, 0.32, 0.04, 0.355, 0.13, 0.315, 0.19, 0.2, 0.24, 0.19], [-0.27, 0.25, -0.22, 0.355], [-0.195, 0.4, -0.15, 0.38, -0.1, 0.44], [-0.03, 0.4, 0, 0.45, 0.05, 0.46, 0.1, 0.42, 0.14, 0.36],
  [-0.19, 0.17, -0.18, 0.03], [0.21, 0.14, 0.21, 0.03], [-0.01, 0.17, -0.01, 0.05], [-0.13, 0.175, -0.08, 0.18], [0.06, 0.195, 0.11, 0.2], [-0.03, -0.035, 0.02, -0.025, 0.07, -0.04]];
found('salvun-analog-dreams', 'body yellow teal lilac brass', {}, metal((u, v) => {
  const spots = (k) => { let d = 1e9; for (const [a, b, r] of SPLASH[k]) d = min(d, hypot(u - a, v - b) - r); return d; };
  flat(min(spots(0), line(u, v, -0.45, -0.61, 0.62, -0.13, 0.018)), 1);
  flat(min(spots(1), line(u, v, -0.32, -0.3, -0.32, -0.7, 0.018)), 2);
  flat(min(spots(2), line(u, v, 0.13, 0.14, 0.62, 0.56, 0.026)), 3);
  let d = 1e9;
  if (abs(u) < 0.4 && abs(v) < 0.65) for (const p of STATUE) d = min(d, path(u, v, p, 0.018));
  sunk(d, 4, 0.02);
}, { corner: 0.13, edge: 0.07, sides: (x, y, z) => {
  if (above() > -0.07) return;
  for (const m of [1, 2, 3]) if (noise(x * 9, y * 9, z * 4, 10 + m) > 0.74) paint(-1, m);
} }), { list: [['Cream splatter', { body: coat('#d6d3c7'), yellow: '#ddd06a', teal: '#83c6c8', lilac: '#b592d2', brass: '#7d5f2c' }, 'Brass with a ceramic coat, laser-etched']] });
