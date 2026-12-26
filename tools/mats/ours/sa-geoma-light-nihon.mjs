// Our own: a pale town in Japan early in the day, and the one thing in it that is mint green.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A mint green local train on its viaduct above the grey tiled roofs of a pale morning town.';

const G = ['#2c3438', '#475157', '#6c777c', '#949a9d', '#abb3b7', '#cbd4d7', '#e2e9eb', '#f7fafa'], ink = G[0], mint = shades('#64c9b9'), coral = shades('#e08a72'), warm = '#ffe9b8';

export default (w, h) => {
  const p = new Pic(w, h, bands([G[5], G[6], G[6], G[7], G[7]], (x, y) => y / 60, { soft: 0.5 }));
  // A white sun, hills one behind the other, and roofs too far off to count.
  p.oval(204, 22, 15, 15, '#fff6df');
  hills(p, 38, 14, 52, '#d5dde0', 6); hills(p, 48, 9, 36, '#c3ccd0', 11);
  for (let i = 0; i < 26; i++) { const x = i * 10.5 - 4, y = 47 + Math.floor(hash(i, 1, 4, 1) * 9), n = 11 + hash(i, 2, 4, 1) * 7; p.poly([[x - 2, y], [x + n * 0.5, y - 5], [x + n + 2, y]], G[3]).rect(x, y, n, 60, i % 2 ? '#bcc5c9' : G[4]); if (i % 3) p.rect(x + 3, y + 3, 3, 3, G[6]).rect(x + 8, y + 3, 3, 3, G[6]); }

  // Poles with too many wires, as there must be.
  const pole = (x, top, foot, c) => { p.rect(x, top, 3, foot - top, c).rect(x, top, 1, foot - top, G[4]).rect(x - 9, top + 4, 21, 2, c).rect(x - 7, top + 10, 17, 1, c); for (const a of [-9, -4, 5, 10]) p.rect(x + a, top + 2, 2, 2, c); p.rect(x + 3, top + 14, 5, 8, c).rect(x + 3, top + 14, 5, 1, G[5]); };
  const wire = (a, b, x0, x1, sag, c) => p.curve([[x0, a], [(x0 * 2 + x1) / 3, a + (b - a) / 3 + sag], [(x0 + x1 * 2) / 3, a + ((b - a) * 2) / 3 + sag], [x1, b]], c);
  for (const [d, s] of [[2, 5], [7, 6], [12, 6]]) { wire(9 + d, 5 + d, -40, 20, s, G[2]); wire(5 + d, 8 + d, 20, 150, s + 2, G[2]); wire(8 + d, 4 + d, 150, 262, s, G[2]); }
  pole(19, 5, 80, G[2]); pole(149, 8, 80, G[2]);

  // The viaduct.
  for (let x = 6; x < w; x += 50) { p.rect(x, 76, 13, 40, G[4]).rect(x, 76, 3, 40, G[5]).rect(x + 10, 76, 3, 40, G[3]).poly([[x - 6, 76], [x + 19, 76], [x + 13, 84], [x, 84]], G[3]); }
  part(p, (l) => l.rect(-2, 66, w + 4, 11, G[5]).rect(-2, 66, w + 4, 2, G[7]).rect(-2, 74, w + 4, 3, G[3]).each((c, x, y) => (y > 67 && y < 74 && x % 25 === 12 ? G[3] : c)), ink);
  for (const x of [58, 126, 206]) p.rect(x, 24, 2, 42, G[2]).rect(x, 26, 16, 1, G[2]).line([[x + 1, 32], [x + 12, 27]], G[2]);
  p.rect(0, 28, w, 1, G[2]);

  // The train: two carriages, and heads in some of the windows.
  const car = (x, n, front) => part(p, (l) => {
    l.poly([[x, 64], [x, 40], [x + 3, 36], [x + n - (front ? 7 : 3), 36], [x + n, front ? 44 : 40], [x + n, 64]], mint[4]).each((c, a, b) => (b < 39 ? G[6] : b < 41 ? mint[6] : b > 60 ? mint[2] : b > 53 && b < 56 ? G[7] : c));
    for (let a = x + 6, i = 0; a < x + n - 14; a += 13, i++) if (i % 3 === 1) { l.rect(a, 42, 10, 19, mint[5]).rect(a + 1, 43, 4, 10, G[1]).rect(a + 6, 43, 3, 10, G[1]).rect(a + 5, 42, 1, 19, mint[2]).rect(a + 1, 43, 3, 2, G[5]); } else { l.rect(a, 43, 10, 9, G[1]).rect(a, 43, 10, 1, ink).line([[a + 1, 49], [a + 5, 44]], G[4]); if (hash(a, n, 5, 1) > 0.35) l.oval(a + 6, 50, 1.6, 2, ink).rect(a + 5, 51, 4, 1, i % 2 ? coral[4] : G[5]); }
    if (front) l.poly([[x + n - 9, 41], [x + n - 3, 41], [x + n, 46], [x + n, 53], [x + n - 9, 53]], G[1]).line([[x + n - 7, 50], [x + n - 3, 43]], G[5]).rect(x + n - 2, 57, 3, 3, warm);
  }, ink);
  p.rect(38, 63, 184, 3, ink); for (let x = 50; x < 220; x += 23) if (Math.abs(x - 130) > 5) p.oval(x, 64, 3, 2, G[1]).dot(x, 64, G[4]);
  car(36, 92, false); car(131, 94, true); p.rect(129, 44, 2, 18, G[1]);
  for (const x of [66, 164]) p.line([[x, 35], [x + 6, 31], [x + 1, 29]], ink).line([[x - 3, 29], [x + 6, 29]], ink);
  for (const x of [82, 112, 184]) part(p, (l) => l.rect(x, 33, 13, 3, G[4]).rect(x, 33, 13, 1, G[6]), ink);

  // Tiled roofs in front. `at` is the ridge, `n` its length, and the tiles are rows of small cups.
  const roof = (x, y, n, deep, out, c) => {
    const l = part(p, (q) => q.poly([[x, y], [x + n, y], [x + n + out, y + deep], [x - out, y + deep]], c[1]), ink);
    l.each((k, a, b) => { if (k === ink) return k; const v = b - y, row = Math.floor(v / 5), u = (((a - x) % 6) + 6) % 6, t = v % 5; return t === 4 && u > 0 && u < 5 ? c[3] : t === 3 && (u === 0 || u === 5) ? c[3] : u === 0 ? c[2] : u === 2 && t < 3 ? c[0] : row % 3 === 2 && u > 3 ? c[2] : k; }); p.put(l);
    part(p, (q) => q.rect(x - 3, y - 4, n + 6, 5, c[2]).rect(x - 3, y - 4, n + 6, 1, c[0]).rect(x - 5, y - 6, 4, 7, c[2]).rect(x + n + 2, y - 6, 4, 7, c[2]), ink);
  };
  // The lane between them, with a drinks machine that is always on and somebody going to work.
  p.rect(92, 90, 70, 30, G[5]).rect(92, 90, 70, 1, G[3]).poly([[118, 91], [122, 91], [118, 115], [110, 115]], G[7]);
  part(p, (l) => l.rect(97, 82, 14, 24, G[7]).rect(108, 82, 3, 24, G[4]).rect(98, 84, 9, 10, mint[4]).rect(98, 97, 9, 3, G[1]).each((c, x, y) => (c === mint[4] && x % 2 && y % 4 < 2 ? G[7] : c)), ink);
  part(p, (l) => l.ring(128, 107, 5, 5, G[1]).ring(146, 107, 5, 5, G[1]).line([[128, 107], [134, 99], [143, 99], [146, 107]], mint[3]).line([[134, 99], [138, 107], [143, 99]], mint[3]).line([[146, 107], [143, 95], [146, 94]], G[1]).rect(131, 97, 5, 2, ink));
  part(p, (l) => l.line([[134, 96], [139, 101], [138, 107]], G[1], 3).rect(137, 108, 4, 1, G[7]).poly([[131, 85], [138, 85], [137, 97], [131, 97]], coral[4]).line([[136, 88], [141, 92], [145, 94]], coral[3], 2).oval(136, 81, 3, 3, '#e9c0a2').poly([[132, 77], [138, 76], [138, 79], [134, 80], [134, 84], [132, 83]], G[1]).dot(139, 81, ink), ink);
  roof(12, 90, 60, 27, 14, [G[5], G[4], G[3], G[2]]);
  roof(172, 88, 74, 30, 12, [G[4], G[3], G[2], G[1]]);
  // A cat on the ridge, which has seen the train before.
  part(p, (l) => l.blob([[40, 85], [40, 79], [46, 76], [53, 78], [55, 85]], G[7]).oval(41, 77, 4, 3.4, G[7]).poly([[37, 76], [37, 71], [41, 74]], G[7]).poly([[41, 74], [45, 71], [45, 76]], G[7]).curve([[54, 84], [60, 85], [62, 81]], G[1], 2).poly([[48, 77], [53, 78], [54, 82], [49, 81]], coral[4]), ink);
  p.dots([[39, 77], [43, 77]], ink).dot(41, 78, coral[4]);
  // Washing on a pole, and an aerial.
  p.rect(186, 74, 1, 11, G[1]).rect(228, 74, 1, 11, G[1]).rect(184, 75, 48, 1, G[1]);
  for (const [x, n, c] of [[190, 9, G[7]], [202, 10, mint[5]], [215, 8, coral[5]]]) part(p, (l) => l.rect(x, 75, n, 8, c).rect(x + n - 2, 77, 2, 6, G[4]), ink);
  p.rect(244, 72, 1, 12, ink).rect(239, 73, 11, 1, ink).rect(241, 76, 7, 1, ink);
  return p;
};
