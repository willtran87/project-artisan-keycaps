// Our own: one train, one town and one whole day, from left to right.
import { Pic, bands, hash } from '../kit.mjs';
import { cloud, hills, part, stars } from '../bits.mjs';

export const shows = 'A white and orange train crossing a viaduct through one whole day, from first light to night.';

// The four times of day. Each has the same things in it, in other colours.
const white = '#eef0ee', night = '#23303f', lit = '#d9e07a', DAY = [
  { sky: ['#a9c9c0', '#c9dba6', '#e4e79c', '#f5f0c4'], far: '#a3bf9e', mid: '#7fa58d', near: '#5d8a7d', dark: night, wall: '#f5f0c4', side: '#cfcdb2', roof: '#d98d55', pane: '#5d8a7d', deep: '#a3bf9e', sun: white },
  { sky: ['#4f98b6', '#6fb0c4', '#8cc2cf', '#b4d8d9'], far: '#8cc2cf', mid: '#6ea58d', near: '#4f8f6a', dark: night, wall: white, side: '#ccd9da', roof: '#e9772f', pane: '#2f5d7c', deep: '#a6babf', sun: '#fdf6c4' },
  { sky: ['#8f5a6c', '#d0694a', '#e9772f', '#f7ad4e'], far: '#b9604c', mid: '#8b4f52', near: '#653f50', dark: '#2d2438', wall: '#fbd9a6', side: '#d29673', roof: '#c2491f', pane: '#fff0b0', deep: '#98666a', sun: '#fff0b0' },
  { sky: ['#141d2b', '#1a2636', night, '#2f4358'], far: '#2f4358', mid: night, near: '#1a2636', dark: '#0c131c', wall: '#8fa6b2', side: '#5f7a8b', roof: '#a5522b', pane: lit, deep: '#40586c', sun: white },
];

const HOUSES = [[4, 47, 13, 12], [20, 43, 11, 16], [34, 49, 15, 10], [52, 45, 12, 14], [67, 48, 13, 11], [83, 42, 12, 17], [98, 48, 13, 11], [114, 46, 11, 13], [128, 49, 14, 10], [146, 43, 12, 16], [161, 48, 13, 11], [177, 46, 11, 13], [191, 49, 14, 10], [209, 43, 12, 16], [224, 47, 14, 12], [242, 45, 12, 14]];

/** The whole valley, all 260 dots of it, at one time of day. */
function valley(w, h, t, k) {
  const sky = bands(t.sky, (x, y) => y / 46, { soft: 0.6 }), p = new Pic(w, h, sky);
  if (k === 0) p.oval(38, 30, 14, 14, t.sun).ring(38, 30, 17, 17, t.sun);
  if (k === 1) { p.oval(97, 13, 8, 8, t.sun).oval(97, 13, 6, 6, white); cloud(p, 126, 25, 34, [white, t.side], null, 3); cloud(p, 84, 33, 24, [white, t.side], null, 5); }
  if (k === 2) { p.oval(176, 30, 13, 13, t.sun); for (const [x, y, b] of [[146, 11, 30], [160, 17, 34], [150, 24, 16], [186, 9, 22], [182, 25, 22]]) p.rect(x, y, b, 2, t.sky[3]).rect(x + 4, y + 2, b - 9, 1, t.roof); }
  if (k === 3) { stars(p, 130, [t.wall, white, t.side], 5, (x, y) => y < 32 && Math.hypot(x - 238, y - 16) > 14); p.oval(238, 16, 9, 9, white).oval(242, 14, 8, 8, sky); }
  hills(p, 32, 10, 44, t.far, 6);
  hills(p, 44, 7, 34, t.mid, 11);
  hills(p, 55, 3, 40, t.near, 3);
  // The town, house by house, and its church.
  part(p, (l) => l.rect(108, 28, 8, 34, t.wall).rect(113, 28, 3, 34, t.side).poly([[106, 28], [112, 17], [118, 28]], t.roof).rect(110, 31, 4, 4, t.dark).rect(110, 31, 2, 2, t.sun), t.dark);
  for (const [i, [x, y, b, n]] of HOUSES.entries()) part(p, (l) => {
    l.rect(x, y, b, n + 5, t.wall).rect(x + b - 4, y, 4, n + 5, t.side).poly([[x - 1, y], [x + 3, y - 5], [x + b - 3, y - 5], [x + b + 1, y]], t.roof).rect(x + 2, y + 3, 2, 3, t.pane).rect(x + 6, y + 3, 2, 3, i % 3 ? t.pane : t.deep);
    if (n > 11) l.rect(x + 2, y + 9, 2, 3, i % 2 ? t.pane : t.deep).rect(x + 6, y + 9, 2, 3, t.pane);
    if (i % 4 === 1) l.rect(x + 3, y - 9, 2, 5, t.side);
  }, t.dark);
  for (let x = -3; x < w; x += 9) { const y = 60 + hash(x, 1, 4, 2) * 3; p.oval(x, y, 6, 4, t.near).oval(x - 1, y - 2, 2, 1, t.mid); }

  // The river.
  p.rect(0, 82, w, h, bands(t.sky.slice().reverse(), (x, y) => (y - 88) / 30, { soft: 0.6 }));
  for (let i = 0; i < 90; i++) { const y = 91 + Math.floor(hash(i, 1, 2, 5) * 24), x = Math.floor(hash(i, 2, 2, 5) * w), b = 3 + Math.floor((y - 86) * 0.3 * hash(i, 3, 2, 5) + 2); p.rect(x, y, b, 1, i % 3 ? t.sky[i % 2 ? 0 : 2] : t.wall); }

  // The viaduct: a deck on round arches, and their feet in the water.
  const across = (x) => ((x + 6) % 26) - 13, open = (x, y) => Math.abs(across(x)) < 9.6 && (y >= 95 || Math.hypot(across(x), y - 95) < 9.8);
  part(p, (l) => {
    for (let x = 0; x < w; x++) for (let y = 80; y < 106; y++) { const u = across(x); if (!open(x, y)) l.dot(x, y, y < 81 ? t.wall : y === 84 || u > 11 || u < -12 || open(x - 1, y - 1) ? t.deep : u < -9 && u > -11 && y > 88 ? t.wall : t.side); else if (u < 0 && open(x - 2, y) !== open(x - 3, y) && !open(x - 3, y)) l.dot(x, y, null); }
  }, t.dark);
  for (let x = 0; x < w; x++) if (Math.abs(across(x)) > 9) p.rect(x, 106, 1, 2, t.dark);

  // The train, with its nose in the night.
  part(p, (l) => {
    l.poly([[-1, 60], [210, 60], [222, 63], [233, 69], [239, 74], [239, 78], [-1, 78]], t.wall).rect(0, 60, 208, 1, t.side);
    l.each((c, x, y) => (y > 76 ? t.side : y > 71 ? t.roof : c));
    l.poly([[214, 63], [222, 64], [230, 69], [214, 69]], t.pane);
    for (let x = 5; x < 208; x += 11) if ((x - 5) % 66 !== 55) l.rect(x, 63, 8, 6, t.pane).rect(x, 63, 8, 1, t.deep);
    for (const x of [60, 126, 192]) l.rect(x, 62, 6, 14, t.side).rect(x + 1, 63, 4, 7, t.pane);
    for (const x of [68, 134, 200]) l.rect(x, 60, 1, 19, t.dark);
    l.rect(234, 74, 4, 2, t.sun);
  }, t.dark);
  for (const [x, b] of [[20, 26], [84, 26], [150, 26]]) p.rect(x, 58, b, 1, t.side).rect(x, 57, b, 1, t.dark);
  if (k === 3) p.poly([[240, 73], [260, 66], [260, 79], [240, 77]], (x, y) => { const off = Math.abs(y - 74.5 + (x - 240) * 0.1) / (2 + (x - 240) * 0.24); return off < 0.6 || (x + y) % 2 ? '#7d8a58' : null; }).rect(240, 74, 6, 2, lit);
  return p;
}

export default (w, h) => {
  const cut = (x, y) => Math.max(0, Math.min(3, Math.floor((x + (y - 57) * 0.3) / 65))), p = valley(w, h, DAY[0], 0);
  DAY.slice(1).forEach((t, i) => p.put(valley(w, h, t, i + 1), 0, 0, { only: (x, y) => cut(x, y) === i + 1 }));
  for (const k of [1, 2, 3]) for (let y = 0; y < h; y++) p.rect(Math.ceil(k * 65 - (y - 57) * 0.3) - 1, y, 2, 1, white);
  return p;
};
