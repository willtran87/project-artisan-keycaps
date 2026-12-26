// Our own: a tea seller at a night market, pouring from as high as they can reach.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A tea seller at a night market pouring orange tea in a high arc, with a tuk-tuk parked by the cart.';

const { floor, round, sin, PI } = Math;
const plum = shades('#5a2c3c'), night = '#3a1c26', ink = '#1c0b14', tea = shades('#e8772a'), cream = '#f3dcc4', white = '#ffffff', glow = '#ffd98a', skin = shades('#c98a5e'), steel = shades('#b9a4a0'), leaf = shades('#5f7a4a'), wall = shades('#eec07c');

/** A glass of iced tea: cream on top, orange below, a lump or two of ice. */
const glass = (p, x, y, w, h) => part(p, (l) => {
  l.poly([[x, y], [x + w, y], [x + w - 1.5, y + h], [x + 1.5, y + h]], tea[4]);
  l.each((c, i, j) => (j < y + h * 0.28 ? white : j < y + h * 0.42 ? cream : j < y + h * 0.52 ? tea[5] : i > x + w * 0.68 ? tea[3] : c));
  l.rect(x + 2, y + round(h * 0.56), 2, 2, tea[6]).rect(x + w - 4, y + round(h * 0.7), 2, 2, tea[5]).rect(x + 1, y + 2, 1, h - 5, white);
}, ink);

export default (w, h) => {
  const p = new Pic(w, h, bands([ink, '#2a121d', night, plum[2]], (x, y) => y / 74, { soft: 0.5 }));
  p.oval(28, 17, 9, 9, (x, y) => (Math.hypot(x - 33, y - 14) > 8.5 ? cream : null));
  for (let i = 0; i < 34; i++) { const x = floor(hash(i, 1, 5, 2) * w), y = floor(hash(i, 2, 5, 2) * 34); if (Math.hypot(x - 28, y - 17) > 13) p.dot(x, y, i % 3 ? plum[4] : cream); }
  // Temple roofs far off, then shop houses with a few windows lit.
  const roof = (x, y, s, c) => { for (let k = 0; k < 3; k++) p.poly([[x, y + k * 6 * s], [x + (8 + k * 6) * s, y + (14 + k * 7) * s], [x - (8 + k * 6) * s, y + (14 + k * 7) * s]], c); p.line([[x, y - 5 * s], [x, y + 2]], c); for (const d of [-1, 1]) p.line([[x + d * 20 * s, y + 28 * s], [x + d * 24 * s, y + 24 * s]], c, 1); p.rect(x - 15 * s, y + 26 * s, 30 * s, 60, c); };
  roof(62, 22, 1, plum[1]); roof(226, 16, 1.2, plum[1]); for (const x of [214, 226, 238]) p.rect(x - 1, 46, 3, 5, tea[2]); p.rect(0, 46, 40, 50, plum[1]).rect(8, 40, 22, 8, plum[1]);
  for (const [x, y] of [[6, 52], [16, 52], [26, 52], [6, 62], [26, 62]]) p.rect(x, y, 5, 6, tea[3]).rect(x, y, 5, 1, glow);
  // The street, with the light of the cart on it.
  p.rect(0, 84, w, h, bands([plum[2], plum[2], night, night], (x, y) => (y - 84) / 31, { soft: 0.6 }));
  p.oval(118, 104, 96, 12, (x, y) => (Math.hypot((x - 118) / 96, (y - 104) / 12) < 0.72 ? plum[4] : (x + y) % 2 ? plum[4] : null));

  // Warm light under the awning.
  p.rect(60, 20, 118, 58, bands([wall[2], wall[3], wall[4], wall[5]], (x, y) => (y - 18) / 62, { soft: 0.6 }));
  // Shelf with tins and jars at the back.
  p.rect(60, 48, 24, 2, plum[2]).rect(152, 48, 26, 2, plum[2]);
  for (const [x, n, c] of [[62, 8, plum[4]], [72, 9, leaf[3]], [156, 8, leaf[3]], [167, 9, plum[4]]]) p.rect(x, 48 - n, 8, n, c).rect(x, 48 - n, 8, 2, cream).rect(x + 7, 48 - n, 1, n, plum[1]);

  // The seller: one hand up high with a can, the other on a hip, looking at the tea.
  part(p, (l) => l.line([[147, 49], [156, 60], [146, 69]], plum[4], [7, 6, 5]), ink);
  part(p, (l) => l.line([[124, 50], [113, 41], [108, 31]], plum[5], [8, 6, 5]).line([[108, 32], [105, 25]], skin[4], 4), ink);
  part(p, (l) => l.blob([[120, 50], [127, 44], [140, 44], [149, 49], [149, 78], [120, 78]], plum[4]).rect(120, 50, 3, 28, plum[5]).rect(125, 55, 20, 24, cream).rect(142, 55, 3, 24, wall[4]).line([[127, 46], [127, 56]], cream, 2).line([[142, 46], [142, 56]], cream, 2).rect(131, 62, 9, 1, wall[4]).rect(131, 62, 1, 6, wall[4]).rect(139, 62, 1, 6, wall[4]).rect(131, 68, 9, 1, wall[4]), ink);
  part(p, (l) => l.rect(130, 40, 6, 5, skin[3]).oval(132, 33, 8, 9, skin[4]).rect(138, 32, 2, 6, skin[3]).blob([[123, 30], [125, 22], [133, 19], [140, 22], [142, 31], [133, 28]], leaf[3]).rect(119, 28, 20, 2, leaf[4]), ink);
  p.rect(126, 33, 1, 3, ink).rect(132, 33, 1, 3, ink).line([[126, 38], [127, 39], [130, 39], [131, 38]], plum[2]).rect(124, 37, 2, 1, tea[5]).rect(134, 37, 2, 1, tea[5]);
  // The can, the arc of tea, and the jug that catches it.
  const pour = smooth([[96, 23], [91, 25], [88, 36], [87, 50], [87, 66]]);
  part(p, (l) => l.poly([[96, 14], [108, 21], [104, 31], [93, 24]], steel[4]).poly([[104, 31], [108, 21], [105, 19], [101, 29]], steel[2]).line([[97, 15], [94, 22]], steel[6]), ink);
  part(p, (l) => l.rect(80, 58, 14, 20, tea[4]).rect(80, 58, 14, 4, steel[6]).rect(80, 62, 14, 3, white).rect(80, 65, 14, 2, cream).rect(91, 67, 3, 11, tea[3]).rect(82, 60, 1, 15, tea[6]).ring(96, 68, 3, 4, steel[6]), ink);
  part(p, (l) => l.line(pour, tea[4], 3), ink);
  p.line(pour.map(([x, y]) => [x - 1, y]), glow).oval(87, 63, 4, 1, white);

  // The cart: a counter with glasses on it, a front with a painted band, and two wheels.
  part(p, (l) => l.rect(58, 78, 122, 22, tea[3]).rect(58, 78, 122, 3, cream).rect(58, 81, 122, 1, tea[1]).rect(58, 96, 122, 4, tea[2]), ink);
  for (let x = 64; x < 174; x += 11) p.poly([[x + 4, 84], [x + 8, 89], [x + 4, 94], [x, 89]], cream).rect(x + 3, 88, 2, 2, plum[3]);
  for (const x of [80, 158]) { part(p, (l) => l.oval(x, 100, 9, 9, plum[1]).oval(x, 100, 7, 7, steel[3]).oval(x, 100, 5, 5, plum[2]), ink); for (let k = 0; k < 4; k++) p.line([[x - 6 * Math.cos(k * PI / 4), 100 - 6 * sin(k * PI / 4)], [x + 6 * Math.cos(k * PI / 4), 100 + 6 * sin(k * PI / 4)]], steel[4]); p.oval(x, 100, 1.4, 1.4, cream); }
  for (const x of [62, 70]) glass(p, x, 65, 8, 12);
  for (const x of [150, 159, 168]) glass(p, x, 65, 8, 12);
  // Posts, the awning, bags of tea on hooks, and bulbs.
  p.rect(57, 15, 4, 63, ink).rect(58, 15, 2, 63, plum[4]).rect(177, 15, 4, 63, ink).rect(178, 15, 2, 63, plum[4]);
  part(p, (l) => { l.poly([[62, 1], [176, 1], [188, 15], [50, 15]], (x, y) => { const t = floor(((x - 119) / (57 + (y - 1) * 0.86)) * 6.5 + 40); return t % 2 ? cream : tea[4]; }); for (let i = 0; i < 14; i++) l.oval(55 + i * 9.85, 15, 4.6, 4, i % 2 ? cream : tea[4]); }, ink);
  p.each((c, x, y) => (y > 0 && y < 4 && x > 60 && x < 178 && c === tea[4] ? tea[5] : y > 15 && y < 21 && x > 50 && x < 188 && c === cream ? '#d9b79f' : c));
  for (const x of [64, 74, 153, 162, 171]) { p.line([[x + 2, 17], [x + 2, 24]], ink); part(p, (l) => l.poly([[x + 1, 24], [x + 4, 24], [x + 6, 29], [x + 6, 36], [x - 1, 36], [x - 1, 29]], tea[4]).rect(x, 28, 2, 3, tea[6]).rect(x + 4, 29, 2, 8, tea[3]).rect(x + 1, 23, 3, 2, white), ink); p.line([[x + 3, 23], [x + 6, 19]], white); }

  // A customer on a stool who has been served already.
  part(p, (l) => l.rect(14, 92, 17, 3, leaf[4]).line([[16, 95], [14, 109]], leaf[3], 2).line([[28, 95], [31, 109]], leaf[3], 2), ink);
  part(p, (l) => l.line([[24, 90], [38, 90], [39, 106]], plum[4], 6).rect(37, 106, 8, 3, cream), ink);
  part(p, (l) => l.blob([[13, 91], [14, 72], [20, 67], [28, 69], [31, 78], [31, 91]], '#c9576a').rect(14, 82, 17, 2, cream), ink);
  part(p, (l) => l.line([[25, 74], [32, 82], [39, 78]], '#c9576a', 4).oval(40, 77, 2, 2, skin[4]), ink);
  part(p, (l) => l.oval(24, 60, 6.5, 7, skin[4]).blob([[15, 62], [16, 53], [24, 50], [31, 54], [29, 57], [22, 57], [20, 66], [15, 68]], ink), ink);
  p.rect(27, 59, 1, 2, ink).rect(24, 63, 2, 1, tea[4]);
  glass(p, 38, 67, 7, 11); p.line([[43, 67], [41, 62], [31, 62]], white);

  // The tuk-tuk.
  p.oval(222, 108, 36, 3, ink);
  part(p, (l) => l.rect(205, 58, 3, 28, steel[3]).rect(246, 56, 3, 30, steel[3]).line([[198, 84], [204, 56]], steel[4], 2).rect(212, 72, 34, 12, plum[4]).rect(212, 72, 34, 2, plum[5]).rect(226, 72, 1, 12, plum[2]), ink);
  part(p, (l) => l.poly([[198, 50], [247, 48], [254, 56], [196, 57]], tea[4]).line([[199, 51], [247, 49]], tea[6]).rect(197, 56, 57, 2, cream), ink);
  for (let x = 199; x < 253; x += 5) p.rect(x, 59, 2, 2, glow);
  part(p, (l) => { l.blob([[190, 88], [194, 80], [201, 78], [207, 84], [212, 94], [228, 95], [230, 82], [254, 82], [256, 102], [196, 103], [190, 98]], tea[4]); l.each((c, x, y) => (y > 98 ? tea[2] : y > 95 ? cream : x > 244 ? tea[3] : c)); l.rect(233, 86, 18, 1, tea[5]).oval(193, 87, 3, 3, glow); }, ink);
  for (const x of [201, 241]) part(p, (l) => l.oval(x, 103, 6, 6, plum[1]).oval(x, 103, 3, 3, steel[5]).oval(x, 103, 1, 1, plum[1]), ink);
  return p;
};
