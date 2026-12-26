// Our own: what the knife, the ruler and one long evening came to.
import { Pic, bands } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A village folded out of white paper on a green cutting mat, with lights on in the little houses.';

const ink = '#02332f', g = ['#034842', '#035b53', '#036c62', '#047c70', '#2b9488', '#6fb3a9'], w4 = ['#93c4bc', '#b6d8d2', '#cfe5df', '#e4efeb', '#fbfefc'], warm = '#ffdf8e', amber = '#f0b04e', steel = ['#4d6a69', '#7f9b99', '#b4c8c5'];

export default (w, h) => {
  const p = new Pic(w, h, bands([g[0], g[0], g[1], g[1], g[2], g[3]], (x, y) => y / 66, { soft: 0.6 }));
  // Paper things on threads: a moon, clouds, a crane.
  const thread = (x, y) => p.rect(x, 0, 1, y, g[4]);
  thread(214, 8); part(p, (l) => l.oval(214, 23, 15, 15, w4[4]).each((c, x, y) => ((x - 221) ** 2 + (y - 18) ** 2 < 150 ? 'cut' : (x - 211) ** 2 + (y - 20) ** 2 > 190 ? w4[1] : c)).px.forEach((c, i) => { if (c === 'cut') l.px[i] = null; }), ink);
  const cloud = (x, y, k) => { thread(Math.round(x), y - 6 * k); part(p, (l) => l.oval(x - 9 * k, y, 6 * k, 5 * k, w4[1]).oval(x, y - 3 * k, 8 * k, 7 * k, w4[1]).oval(x + 10 * k, y, 7 * k, 5 * k, w4[1]).rect(x - 15 * k, y + 1, 32 * k, 4 * k, w4[1]), ink); part(p, (l) => l.oval(x - 10 * k, y, 5 * k, 4 * k, w4[4]).oval(x - 1, y - 3 * k, 6 * k, 5 * k, w4[4]).oval(x + 8 * k, y, 5 * k, 3.4 * k, w4[4]).rect(x - 14 * k, y + 1, 27 * k, 2 * k, w4[4])); };
  cloud(38, 19, 1); cloud(140, 13, 0.8); cloud(248, 40, 0.7);
  thread(80, 24); part(p, (l) => l.poly([[78, 34], [71, 12], [86, 31]], w4[1]), ink);
  part(p, (l) => l.poly([[84, 36], [101, 20], [90, 38]], w4[2]).poly([[72, 36], [59, 21], [62, 20], [78, 32]], w4[4]).poly([[59, 21], [62, 20], [64, 24], [54, 29]], w4[2]).poly([[70, 35], [80, 31], [91, 35], [80, 43]], w4[3]).poly([[80, 31], [91, 35], [80, 43]], w4[1]), ink);
  part(p, (l) => l.poly([[73, 36], [90, 9], [88, 36]], w4[4]).poly([[84, 36], [90, 9], [88, 36]], w4[2]), ink);

  // Hills: sheets with one fold each.
  const hill = (x, y, a, up, k, c) => part(p, (l) => l.poly([[x, y], [x + a * k, y - up], [x + a, y]], c[0]).poly([[x + a * k, y - up], [x + a, y], [x + a * (k + 0.12), y]], c[1]), c[2]);
  for (const v of [[-14, 66, 74, 30, 0.5], [132, 66, 78, 34, 0.45], [206, 66, 70, 24, 0.5], [54, 66, 66, 23, 0.55]]) hill(...v, [g[5], g[4], g[3]]);
  for (const v of [[-24, 67, 60, 17, 0.5], [30, 67, 70, 19, 0.42], [100, 67, 74, 21, 0.5], [174, 67, 60, 16, 0.55], [216, 67, 62, 20, 0.4]]) hill(...v, [w4[1], w4[0], g[4]]);

  // The mat: a plane of green with its squares, and its edge at the back.
  p.rect(0, 66, w, h, bands([g[2], g[3], g[3], g[3]], (x, y) => (y - 66) / 40, { soft: 0.5 })).rect(0, 66, w, 1, ink).rect(0, 67, w, 1, w4[1]);
  for (let i = -16; i <= 16; i++) p.line([[130 + i * 13, 68], [130 + i * 28, 115]], i % 5 ? g[4] : g[5]); for (const [y, c] of [[70, 4], [73, 4], [77, 5], [82, 4], [88, 4], [96, 4], [106, 5]]) p.rect(0, y, w, 1, g[c]);

  // Folded houses. The front has the gable, the side runs back to the right, and the light is on inside.
  const house = (x, y, a, b, up, roof, open) => {
    const s = b * 0.3, top = y - up - roof, m = x + a / 2; p.poly([[x + a, y], [x + a + b, y - s], [x + a + b + 12, y - s + 2], [x + a + 7, y + 3]], g[1]);
    part(p, (l) => l.poly([[x + a, y], [x + a + b, y - s], [x + a + b, y - up - s], [x + a, y - up]], w4[0]).poly([[x, y], [x + a, y], [x + a, y - up], [m, top], [x, y - up]], w4[4]).line([[x + a, y], [x + a, y - up]], w4[1]), ink);
    part(p, (l) => l.poly([[m, top - 1], [m + b, top - 1 - s], [x + a + b + 2, y - up - s + 1], [x + a + 2, y - up + 1]], w4[2]).line([[m, top - 1], [m + b, top - 1 - s]], w4[4]), ink); p.line([[m, top], [x - 1, y - up + 1]], ink);
    for (const [i, j, n, k] of open.front) p.rect(x + i, y - j, n, k, warm).rect(x + i, y - j, n, 1, amber).rect(x + i, y - j, 1, k, amber).rect(x + i + (n >> 1), y - j, n > 3 ? 1 : 0, k, w4[4]); for (const [i, j, n, k] of open.side) for (let c = 0; c < n; c++) p.rect(x + a + i + c, Math.round(y - j - (i + c) * 0.3), 1, k, c && c < n - 1 ? warm : amber);
  };
  const tree = (x, y, n) => { p.poly([[x, y], [x + n * 0.4, y - 1], [x + n * 0.75, y + 2], [x + 2, y + 2]], g[1]); part(p, (l) => { for (let i = 0; i < 3; i++) { const r = n * (0.3 - i * 0.06), t = y - i * n * 0.27; l.poly([[x - r, t], [x, t - n * 0.44], [x, t]], w4[4]).poly([[x, t], [x, t - n * 0.44], [x + r, t]], w4[1]); } }, ink); };

  tree(8, 80, 27); tree(74, 77, 22); tree(160, 77, 24); tree(255, 80, 26);
  house(18, 84, 24, 20, 17, 12, { front: [[4, 13, 5, 6], [14, 13, 5, 6], [10, 23, 4, 5]], side: [[4, 12, 5, 5], [12, 12, 5, 5]] });
  house(200, 85, 26, 22, 18, 13, { front: [[4, 14, 6, 6], [16, 14, 6, 14], [11, 25, 4, 5]], side: [[4, 13, 5, 6], [13, 13, 5, 6]] });
  // The tower, with a clock, and a hall beside it.
  house(118, 80, 17, 28, 15, 9, { front: [[3, 12, 4, 5]], side: [[4, 11, 4, 7], [12, 11, 4, 7], [20, 11, 4, 7]] });
  part(p, (l) => l.rect(103, 42, 16, 39, w4[4]).poly([[119, 80], [127, 78], [127, 40], [119, 42]], w4[0]).poly([[101, 42], [111, 22], [121, 42]], w4[3]).poly([[121, 42], [111, 22], [129, 40]], w4[1]), ink); part(p, (l) => l.oval(111, 50, 5, 5, warm), ink); p.line([[111, 50], [111, 47]], ink).line([[111, 50], [113, 51]], ink).rect(107, 61, 3, 5, warm).rect(113, 61, 3, 5, warm).rect(108, 72, 7, 9, warm).rect(108, 72, 7, 1, amber).rect(111, 72, 1, 9, w4[4]);
  tree(178, 86, 30); tree(56, 88, 27);

  // Neighbours, cut from one strip, so they always hold hands.
  part(p, (l) => { for (let i = 0; i < 7; i++) { const x = 83 + i * 10, y = 97; l.rect(x - 1, y - 16, 4, 4, w4[4]).rect(x, y - 12, 2, 1, w4[4]).poly([[x - 1, y - 11], [x + 2, y - 11], [x + 4, y - 4], [x - 3, y - 4]], i % 2 ? w4[2] : w4[4]).rect(x - 2, y - 4, 2, 5, w4[4]).rect(x + 1, y - 4, 2, 5, w4[2]); if (i < 6) l.line([[x + 3, y - 10], [x + 5, y - 8], [x + 8, y - 10]], w4[3], 2); } }, ink);

  // The next house, cut out and not yet folded, and what was cut away.
  part(p, (l) => l.rect(150, 96, 44, 12, w4[4]).poly([[161, 96], [166.5, 89], [172, 96]], w4[4]).poly([[161, 107], [166.5, 114], [172, 107]], w4[4]).poly([[194, 96], [198, 98], [198, 105], [194, 107]], w4[2]), ink); for (const x of [161, 172, 183]) for (let y = 96; y < 108; y += 3) p.rect(x, y, 1, 2, g[5]); p.rect(154, 100, 3, 4, g[3]).rect(165, 101, 4, 7, g[3]).rect(176, 100, 3, 4, g[3]).rect(187, 100, 3, 4, g[3]);
  for (const [x, y, a] of [[182, 113, 4], [189, 112, 3], [70, 101, 4], [143, 111, 3]]) part(p, (l) => l.poly([[x, y], [x + a, y - 3], [x + a + 2, y]], w4[3]), ink);

  // The knife and the scissors rest at the front, with the ruler.
  part(p, (l) => l.poly([[62, 112], [140, 106], [140, 111], [62, 117]], steel[2]).line([[62, 112], [140, 106]], w4[4]), ink); for (let x = 65; x < 139; x += 3) p.rect(x, Math.round(113 - (x - 62) * 0.077), 1, (x - 65) % 15 ? 2 : 4, ink);
  part(p, (l) => l.line([[2, 113], [40, 101]], g[1], 8).line([[2, 110], [38, 99]], g[4], 2).line([[13, 109], [24, 106]], amber, 3).poly([[39, 97], [58, 94], [51, 101], [42, 105]], steel[2]).line([[39, 97], [58, 94]], w4[4]), ink); for (const x of [45, 50]) p.line([[x, 96], [x + 2, 101]], steel[0]);
  part(p, (l) => l.poly([[232, 101], [203, 89], [201, 91], [230, 105]], steel[1]).poly([[232, 105], [200, 110], [200, 112], [233, 109]], steel[2]).line([[230, 105], [201, 110]], w4[4]), ink);
  part(p, (l) => l.oval(248, 98, 9, 6, amber, 0.3).oval(248, 112, 10, 6, amber, -0.1).line([[231, 104], [242, 100]], amber, 4).line([[231, 104], [241, 110]], amber, 4), ink); for (const [x, y, t] of [[249, 98, 0.3], [249, 112, -0.1]]) { const l = p.layer().oval(x, y, 5, 3, g[3], t); l.outline(ink); p.put(l); } p.line([[242, 93], [249, 93]], warm).line([[241, 107], [249, 107]], warm).rect(231, 104, 2, 2, ink);
  return p;
};
