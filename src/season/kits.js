// One keyset colourway per week. A kit is what a real keyset sale would show:
// a desk, a desk mat, and the alphas, mods and accents that go on the board.
// Every other colour on screen is worked out from these.

import { hexToLch, lchToRgb, rgbToHex } from '../render/color.js';

export const KITS = [
  { name: 'Bubble Tape', desk: '#f9bcd2', panel: '#6b173b', mat: ['#e8437b', '#f0608f', '#d92f6a'], alpha: '#fff1e6', mod: '#8f2450', accent: '#2f5bff', motif: 'rays' },
  { name: 'Lap Swim', desk: '#a8dced', panel: '#0f3659', mat: ['#1b8fd2', '#3ba7e2', '#137dbd'], alpha: '#f4fbff', mod: '#1c5584', accent: '#ff7d55', motif: 'pool' },
  { name: 'Taxi Rank', desk: '#ffdc66', panel: '#2a221d', mat: ['#f2a200', '#ffb71f', '#e39300'], alpha: '#fff8e4', mod: '#463a32', accent: '#dd3227', motif: 'checks' },
  { name: 'Hedge Maze', desk: '#c1e2a6', panel: '#173f2d', mat: ['#3c9a57', '#52ae68', '#2f8a4b'], alpha: '#f8f5e0', mod: '#27614a', accent: '#ff7db0', motif: 'maze' },
  { name: 'Grape Soda', desk: '#cfbff7', panel: '#2f1a63', mat: ['#7747de', '#8b60ea', '#6737cd'], alpha: '#faf5ff', mod: '#4a2e92', accent: '#ffc42b', motif: 'fizz' },
  { name: 'Traffic Cone', desk: '#ffc39c', panel: '#521a2a', mat: ['#fb6526', '#ff7f42', '#ea5518'], alpha: '#fff2e4', mod: '#7b2b3f', accent: '#22bda9', motif: 'stripes' },
  { name: 'Beige Box', desk: '#e2dece', panel: '#3b3d47', mat: ['#8f9a93', '#a0aba3', '#828d86'], alpha: '#f1ebd9', mod: '#656974', accent: '#d2382b', motif: 'stems' },
  { name: 'House Lights', desk: '#21174c', panel: '#0f0929', mat: ['#4021ad', '#5534c8', '#331792'], alpha: '#e2daff', mod: '#5b42bd', accent: '#ff4fa0', motif: 'beams' },
];

export const kitFor = (week) => KITS[(Math.max(1, week) - 1) % KITS.length];

const channels = (hex) => [1, 3, 5].map((i) => parseInt(hex.slice(i, i + 2), 16));
const mix = (a, b, t) => rgbToHex(channels(a).map((v, i) => Math.round(v + (channels(b)[i] - v) * t)));

const luminance = (hex) => channels(hex).map((v) => v / 255)
  .map((c) => (c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4))
  .reduce((sum, c, i) => sum + c * [0.2126, 0.7152, 0.0722][i], 0);

/** WCAG contrast ratio of two colours, 1 to 21. */
export function contrast(a, b) {
  const [hi, lo] = [luminance(a), luminance(b)].sort((x, y) => y - x);
  return (hi + 0.05) / (lo + 0.05);
}

const clearest = (bg, ...inks) => inks.reduce((best, ink) => (contrast(ink, bg) > contrast(best, bg) ? ink : best));

/** A hue made just dark or light enough to read on a background. */
function readable(hue, chroma, bg) {
  const [L] = hexToLch(bg), step = L > 0.6 ? -0.02 : 0.02;
  for (let l = L; l > 0 && l < 1; l += step) {
    const hex = rgbToHex(lchToRgb(l, chroma, (hue * Math.PI) / 180));
    if (contrast(hex, bg) >= 4.6) return hex;
  }
  return L > 0.6 ? '#000000' : '#ffffff';
}

/** The text colours for one surface. */
const surface = (bg, ink) => ({ bg, ink, soft: mix(ink, bg, 0.22), good: readable(148, 0.16, bg), bad: readable(25, 0.19, bg) });

export function paletteOf(kit) {
  const dark = kit.panel, light = kit.alpha;
  return {
    desk: surface(kit.desk, clearest(kit.desk, dark, light)),
    panel: surface(kit.panel, light),
    label: surface(kit.alpha, clearest(kit.alpha, dark, light)),
    keys: Object.fromEntries(['alpha', 'mod', 'accent'].map((k) => [k, { face: kit[k], ink: clearest(kit[k], dark, light, '#ffffff') }])),
  };
}
