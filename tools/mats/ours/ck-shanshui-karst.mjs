// Our own: a boy crosses the river in the rain, on a buffalo that is in no hurry.
import { Pic, bands, hash, noise } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A boy with a red umbrella riding a water buffalo across a river in the rain, below steep round hills.';

const { round } = Math;
const paper = '#f8f7f7', pale = '#cecac9', grey = '#a09795', brown = '#5c504e', ink = '#2b2220', red = ['#6b2320', '#7d2926', '#94332c', '#a83c33', '#bd4a3c', '#d2674f'], skin = '#d9b79f', hide = ['#1d1615', '#392e2c', '#4b403e', brown, '#776a67', grey];

export default (w, h) => {
  const p = new Pic(w, h, bands([pale, '#dcd9d8', '#e9e7e6', paper], (x, y) => y / 62, { soft: 0.5 }));
  const shore = 64;

  // Steep hills with round heads, three rows of them. `c` is its light, middle and dark tone.
  const tower = (l, x, wide, top, c, seed) => {
    const edge = (y, s) => { const t = (y - top) / (shore - top); return wide / 2 * Math.min(1, Math.sqrt(t * 2.6)) * (0.8 + 0.28 * t) + (noise(y / 5, seed * 3 + s, seed) - 0.5) * 3.4; };
    for (let y = top; y <= shore; y++) {
      const a = Math.round(x - edge(y, 1)), b = Math.round(x + edge(y, 2)), lit = x - wide * 0.12 + 3 * Math.sin(y / 6 + seed);
      for (let u = a; u <= b; u++) { const crack = noise((u + y * 0.12) / 2.6, y / 15, seed) > 0.6; l.dot(u, y, u < lit ? (crack ? c[1] : c[0]) : crack ? c[1] : c[2]); }
    }
    for (let u = x - wide * 0.3; u <= x + wide * 0.31; u += 3.8) { const v = top + 1 + ((u - x) / (wide / 2)) ** 2 / 2.6 * (shore - top); l.oval(u, v, 1.8 + hash(round(u), seed, 1, 1) * 1.4, 1.8, c[2]).dot(u - 1, v - 1, c[1]); }
  };
  const row = (list, c) => list.forEach(([x, wide, top], i) => tower(p, x, wide, top, c, i + x));
  row([[12, 24, 26], [34, 20, 38], [66, 28, 16], [92, 20, 34], [116, 26, 26], [140, 20, 40], [162, 24, 30]], ['#e2dfde', '#d6d2d1', pale]);
  row([[-2, 26, 36], [50, 24, 42], [84, 22, 50], [132, 26, 46], [152, 24, 34], [178, 26, 20], [258, 26, 30]], ['#c2bcba', '#b4adab', grey]);
  row([[200, 28, 27], [232, 44, 7]], [grey, '#7d716e', brown]);
  // Low trees and a few roofs along the shore.
  for (let x = 0; x < w; x += 4) p.oval(x + hash(x, 1, 1, 1) * 3, shore - 1, 3, 1.6 + hash(x, 2, 1, 1) * 2.4, x % 3 ? brown : '#7d716e');
  for (const x of [104, 115, 163]) part(p, (l) => l.rect(x, 59, 8, 5, paper).poly([[x - 2, 59], [x + 2, 55], [x + 6, 55], [x + 10, 59]], brown).rect(x + 3, 61, 2, 3, ink), ink);

  // The river holds all of it a second time, darker and cut up by light.
  const above = p.px.slice();
  for (let y = shore + 1; y < h; y++) for (let x = 0; x < w; x++) {
    const from = shore - Math.round((y - shore) * 1.12), wave = Math.round(Math.sin(y * 1.9) * (y - shore) / 18), c = from >= 0 ? above[from * w + Math.min(w - 1, Math.max(0, x + wave))] : pale;
    p.dot(x, y, (y - shore) % 7 === 3 && noise(x / 13, y / 3, 4) > 0.5 ? paper : [brown, ink].includes(c) ? '#7d716e' : c === '#7d716e' ? '#8e837f' : c === paper ? '#e9e7e6' : c);
  }
  p.rect(0, shore + 1, w, 1, paper);

  // The buffalo, up to its knees, with rings of water round it.
  for (let y = 98; y < 113; y++) { const t = (y - 98) / 15, a = 27 + round(Math.sin(y * 1.7) * 2 + t * 6), b = 92 - round(Math.sin(y * 2.3) * 3 + t * 14); if (y % 5 !== 3) p.rect(a, y, b - a, 1, y % 5 === 4 ? '#8e837f' : '#7d716e'); }
  part(p, (l) => l.rect(35, 80, 8, 23, hide[1]).rect(76, 80, 8, 23, hide[1]), ink);
  part(p, (l) => {
    l.rect(27, 82, 9, 21, hide[3]).rect(68, 82, 9, 21, hide[3]);
    l.blob([[24, 70], [30, 62], [46, 63], [62, 62], [76, 59], [88, 63], [92, 74], [84, 86], [66, 91], [44, 91], [28, 86]], hide[3]);
    l.each((c, x, y) => (y > 83 + 3 * Math.sin(x / 9) ? hide[1] : y > 74 + 3 * Math.sin(x / 8 + 1) ? hide[2] : y < 66 && x < 88 ? hide[4] : c));
  }, ink);
  p.curve([[70, 68], [67, 76], [69, 85]], hide[1]).curve([[36, 68], [40, 78], [36, 88]], hide[1]);
  for (const x of [48, 53, 58]) p.curve([[x, 72], [x - 1, 78], [x + 1, 83]], hide[1]);
  part(p, (l) => l.curve([[25, 69], [21, 78], [22, 90]], hide[2], [2.4, 2]).oval(22, 93, 2, 3, hide[0]), ink);
  // Its head, held low, and horns that go back over the neck.
  part(p, (l) => l.curve([[95, 66], [90, 55], [79, 50]], pale, [3, 2.4, 1]), ink);
  part(p, (l) => l.blob([[84, 66], [92, 62], [101, 66], [109, 77], [111, 83], [106, 87], [98, 84], [88, 80]], hide[3]).each((c, x, y) => (y > 64 + (x - 84) * 0.75 + 7 ? hide[2] : c)).poly([[104, 79], [113, 80], [112, 87], [106, 88]], hide[4]), ink);
  part(p, (l) => l.curve([[97, 67], [94, 54], [84, 47]], paper, [3.4, 2.6, 1]), ink);
  part(p, (l) => l.blob([[90, 70], [82, 69], [79, 73], [86, 76]], hide[2]), ink);
  p.rect(100, 72, 2, 2, ink).dot(100, 72, paper).dot(110, 82, ink).line([[107, 86], [111, 85]], ink);
  for (const [a, b, y] of [[20, 46, 102], [61, 93, 102], [14, 34, 104], [74, 101, 105], [40, 66, 100]]) p.rect(a, y, b - a, 1, paper);

  // The boy, and his umbrella.
  p.line([[66, 24], [62, 52]], ink);
  part(p, (l) => l.blob([[52, 61], [51, 51], [54, 46], [60, 46], [63, 52], [62, 61]], pale).each((c, x) => (x < 54 ? paper : x > 59 ? grey : c)), ink);
  part(p, (l) => l.line([[56, 60], [66, 62]], '#7d716e', 5).line([[66, 62], [67, 72]], '#7d716e', 4).line([[67, 73], [68, 76]], skin, 3).rect(68, 76, 4, 2, skin), ink);
  part(p, (l) => l.line([[55, 50], [59, 55], [64, 51]], paper, 3).rect(63, 48, 3, 3, skin), ink);
  part(p, (l) => l.stamp(53, 35, `
    .kkkkkk..
    kkkkkkkk.
    kkkkssss.
    kkksssss.
    kkssskskb
    kksssssss
    .ksssssb.
    ..ssssr..
    ...sss...`, { k: ink, s: skin, b: '#c39c84', r: red[4] }), ink);
  const shade = part(p, (l) => {
    l.blob([[42, 32], [46, 22], [56, 16], [67, 15], [78, 19], [86, 27], [89, 35], [82, 32], [76, 35], [68, 31], [60, 34], [52, 30]], red[4]);
    l.each((c, x, y) => (x > 77 + (y - 24) * 0.4 ? red[2] : x > 67 + (y - 16) * 0.25 ? red[3] : x < 57 - (y - 16) * 0.5 ? red[5] : c));
    for (const to of [[52, 30], [60, 33], [68, 30], [76, 34], [82, 31]]) l.line([[67, 15], to], red[1]);
  }, ink);
  p.rect(66, 12, 2, 3, ink);

  // An egret that came along for the ride.
  const bird = new Pic(w, h);
  part(bird, (l) => l.blob([[25, 56], [28, 49], [34, 46], [38, 48], [38, 52], [33, 55]], paper).curve([[37, 49], [41, 44], [37, 38], [41, 34]], paper, [3, 2, 2]).oval(42, 34, 2, 1.4, paper), ink);
  bird.line([[45, 34], [51, 36]], '#d49a4a').line([[45, 35], [49, 36]], '#d49a4a').dot(43, 34, ink).line([[32, 56], [32, 62]], ink).line([[35, 55], [36, 62]], ink).curve([[29, 53], [33, 51], [36, 49]], pale).line([[38, 33], [35, 31]], ink);
  p.put(bird, -4, 1);

  // The other buffalo has given up on staying dry.
  part(p, (l) => l.curve([[205, 86], [213, 83], [214, 76], [208, 73]], paper, [2.6, 2, 1]).curve([[199, 86], [191, 83], [190, 76], [196, 73]], paper, [2.6, 2, 1]), ink);
  part(p, (l) => l.blob([[195, 84], [202, 82], [209, 84], [208, 92], [205, 97], [199, 97], [196, 92]], hide[3]).poly([[185, 87], [195, 85], [195, 89], [188, 90]], hide[2]).poly([[219, 87], [209, 85], [209, 89], [216, 90]], hide[2]).rect(198, 94, 9, 4, hide[4]), ink);
  p.dot(198, 89, ink).dot(206, 89, ink).dot(200, 96, ink).dot(204, 96, ink).rect(190, 99, 25, 1, paper).rect(195, 101, 19, 1, '#8e837f').rect(184, 102, 34, 1, paper);

  // Rain: a few long slanted strokes, light on dark and dark on light.
  for (let i = 0; i < 84; i++) {
    const x = (i % 14) * 19.5 + hash(i, 1, 6, 1) * 15, y = Math.floor(i / 14) * 18 - 4 + hash(i, 2, 6, 1) * 11, n = 5 + hash(i, 3, 6, 1) * 4;
    if (shade.has(round(x), round(y)) || (x > 24 && x < 86 && y > 26 && y < 72)) continue;
    for (let k = 0; k < n; k++) { const u = round(x - k * 0.34), v = round(y + k), c = p.get(u, v); if (c && !shade.has(u, v)) p.dot(u, v, [brown, ink, '#7d716e', '#8e837f', ...hide.slice(0, 5)].includes(c) ? grey : paper); }
  }
  for (const [x, y] of [[126, 92], [150, 103], [172, 86], [232, 105], [243, 84], [112, 108], [8, 90]]) p.ring(x, y, 6, 1.6, paper);
  return p;
};
