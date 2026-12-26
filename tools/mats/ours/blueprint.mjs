// Our own: an architect's table at night. The same house is on the plan, in card, and outside.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part, stars } from '../bits.mjs';

export const shows = 'A drawing table under a lamp, with a plan, a card model, and the same house rising outside at night.';

const ink = '#121623', n = ['#1a2032', '#232a3f', '#2b334a', '#343c55', '#46517a', '#5a689a', '#8c98c0'], tan = shades('#a58a63'), white = '#e9e9e8', grey = '#bfc1cb', warm = '#ffe2a0', brick = '#b5563f';
// The windows of the house: how wide each one is, floor by floor, from the top.
const FLOORS = [[1, 1, 1, 1, 1, 1, 1, 2], [1.5, 1, 1, 1, 1, 1, 1, 1.5], [1.75, 1, 1, 1, 1, 1, 2.25], [2.25, 1, 1, 1, 1, 2.75], [1.25, 1.25, 4, 1.25, 1.25]];
const each = (x, y, u, v, f) => FLOORS.forEach((row, j) => { let at = 0; row.forEach((k, i) => { const a = Math.round(x + at * u), b = Math.round(x + (at + k) * u); f(a, Math.round(y + j * v), b - a - 1, v - 1, i, j); at += k; }); });

export default (w, h) => {
  const p = new Pic(w, h, bands([n[1], n[1], n[2], n[2], n[1]], (x, y) => y / 92, { soft: 0.5 }));
  // Boards on the wall, and light on them round the lamp.
  p.each((c, x, y) => { const d = Math.hypot(x - 158, (y - 34) * 1.35); return d < 84 ? n[3] : d < 92 && (x + y) % 2 ? n[3] : c; }); for (let x = 98; x < w; x += 22) p.rect(x, 0, 1, 90, n[1]);

  // The window: a street of roofs, and the building site with its crane.
  part(p, (l) => l.rect(5, 3, 84, 60, tan[2]).rect(5, 3, 84, 1, tan[4]).rect(1, 63, 92, 4, tan[3]).rect(1, 63, 92, 1, tan[5]), ink);
  const pane = p.layer().rect(8, 6, 78, 55, bands([ink, n[0], n[1], n[3], n[4]], (x, y) => (y - 6) / 52, { soft: 0.6 })); stars(pane, 150, [n[6], white, n[5]], 8, (x, y) => pane.has(x, y) && pane.has(x + 1, y) && pane.has(x - 1, y) && pane.has(x, y - 1) && y < 40);
  for (const [x, y, a] of [[8, 44, 9], [16, 49, 8], [68, 47, 8], [75, 41, 11]]) { pane.rect(x, y, a, 61 - y, n[1]).rect(x, y, a, 1, n[4]); for (let j = y + 3; j < 59; j += 4) for (let i = x + 2; i < x + a - 1; i += 3) if (hash(i, j, 2, 2) > 0.5) pane.dot(i, j, warm); }
  part(pane, (l) => l.rect(24, 31, 40, 30, n[2]).rect(24, 31, 40, 1, n[5]), ink); each(27, 34, 3.8, 5, (x, y, a, b, i, j) => pane.rect(x, y, a, b - 1, j > 2 || (i * 3 + j) % 4 === 1 ? warm : ink));
  pane.rect(22, 28, 1, 33, tan[4]).rect(66, 28, 1, 33, tan[4]); for (const y of [33, 43, 53]) pane.rect(20, y, 4, 1, tan[4]).rect(64, y, 5, 1, tan[4]);
  part(pane, (l) => { l.rect(71, 13, 3, 48, tan[4]).rect(30, 13, 54, 2, tan[4]).rect(70, 15, 5, 5, tan[5]).line([[72, 8], [40, 13]], tan[3]).line([[73, 8], [83, 13]], tan[3]).rect(72, 7, 2, 6, tan[4]).rect(79, 15, 5, 4, tan[2]); for (let y = 21; y < 60; y += 4) l.rect(72, y, 1, 2, tan[2]); }, ink); pane.dot(71, 17, warm).dot(72, 17, warm).dot(72, 6, brick); pane.rect(43, 15, 1, 9, grey).rect(39, 24, 9, 3, white).rect(39, 26, 9, 1, grey);
  p.put(pane, 0, 0, { only: (x, y) => x >= 8 && x < 86 && y >= 6 && y < 61 }).rect(46, 6, 2, 55, tan[2]).rect(46, 6, 1, 55, tan[4]);

  // The table top, and what stands under the board.
  p.rect(0, 92, w, 23, bands([tan[4], tan[4], tan[3], tan[2]], (x, y) => (y - 92) / 23, { soft: 0.5 })).rect(0, 91, w, 1, ink).rect(0, 92, w, 1, tan[5]); for (const [x, y, a] of [[4, 97, 30], [52, 103, 40], [120, 111, 50], [206, 98, 40], [170, 105, 24], [18, 110, 26], [226, 111, 30]]) p.rect(x, y, a, 1, tan[2]);
  p.oval(158, 97, 66, 3, tan[2]);
  part(p, (l) => l.poly([[118, 84], [124, 84], [116, 97], [110, 97]], tan[2]).poly([[196, 84], [202, 84], [210, 97], [204, 97]], tan[2]), ink);

  // The board, with the sheet on it in the light of the lamp.
  part(p, (l) => l.poly([[102, 11], [214, 11], [221, 88], [95, 88]], tan[4]).line([[102, 11], [214, 11]], tan[6]).poly([[95, 85], [221, 85], [221, 90], [95, 90]], tan[2]).line([[95, 85], [221, 85]], tan[5]), ink);
  part(p, (l) => l.poly([[107, 16], [209, 16], [214, 80], [102, 80]], (x, y) => { const d = Math.hypot((x - 170) * 0.8, y - 42); return d < 34 ? n[5] : d < 40 && (x + y) % 2 ? n[5] : n[4]; }), n[2]);
  for (const [x, y] of [[108, 17], [205, 17], [104, 77], [209, 77]]) p.rect(x, y, 3, 2, warm);
  // The plan: the front of the house, its measures, and a wet ring that has become a pond.
  p.line([[118, 72], [118, 32], [180, 32], [180, 72]], white).rect(108, 72, 98, 1, white).line([[115, 32], [124, 25], [174, 25], [183, 32]], white).line([[115, 32], [183, 32]], white); each(121, 35, 6.4, 7, (x, y, a, b, i, j) => { p.rect(x, y, a, 1, white).rect(x, y + b - 1, a, 1, white).rect(x, y, 1, b, white).rect(x + a - 1, y, 1, b, white); });
  for (let x = 108; x < 206; x += 5) p.rect(x, 20, 3, 1, n[6]); p.rect(186, 32, 1, 40, n[6]).rect(184, 32, 5, 1, n[6]).rect(184, 71, 5, 1, n[6]); for (let y = 36; y < 70; y += 7) p.rect(185, y, 2, 1, white); p.rect(118, 76, 63, 1, n[6]).rect(118, 74, 1, 4, n[6]).rect(180, 74, 1, 4, n[6]);
  p.ring(200, 66, 7, 4, tan[4], 0, 2).dot(205, 63, n[4]).dot(206, 64, n[4]); for (const [x, y] of [[193, 55], [207, 55], [200, 54]]) p.oval(x, y, 2, 1.4, white).rect(x, y + 2, 1, 4, white); p.line([[197, 65], [199, 65]], white).line([[201, 67], [203, 67]], white);
  // The long rule on its cords, a set square, and the pencil where it was left.
  part(p, (l) => l.poly([[99, 47], [218, 47], [218, 51], [98, 51]], tan[5]).line([[99, 47], [218, 47]], white), ink); for (let x = 104; x < 214; x += 4) p.rect(x, 48, 1, x % 5 ? 1 : 2, tan[2]);
  const square = p.layer().poly([[147, 46], [175, 46], [175, 18]], tan[5]); for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) if (x > 158 && x < 171 && y < 42 && x - 131 > 63 - y) square.px[y * w + x] = null; square.outline(ink); p.put(square);
  part(p, (l) => l.line([[192, 46], [207, 39]], brick, 3).line([[192, 46], [189, 47]], warm, 2), ink);

  // The lamp on its two arms.
  part(p, (l) => l.line([[242, 92], [252, 58]], grey, 3).line([[252, 58], [222, 20]], grey, 3).oval(242, 92, 9, 3, n[4]).oval(252, 58, 3, 3, tan[5]), ink); p.line([[241, 90], [251, 57]], white);
  part(p, (l) => l.poly([[216, 8], [226, 14], [222, 32], [196, 16]], brick).poly([[216, 8], [220, 10], [203, 20], [196, 16]], '#d57a5c').oval(224, 13, 5, 5, brick), ink); p.poly([[197, 18], [221, 33], [214, 34], [200, 26]], warm);

  // The model, in white card, on a base with three trees.
  p.oval(46, 107, 48, 4, tan[1]);
  part(p, (l) => l.poly([[2, 98], [82, 98], [92, 107], [2, 107]], tan[5]).rect(2, 107, 91, 3, tan[2]), ink);
  part(p, (l) => l.poly([[58, 102], [70, 97], [70, 72], [58, 75]], grey).rect(14, 75, 45, 27, white).poly([[11, 76], [17, 69], [66, 66], [73, 72], [59, 76]], '#f7f7f4').line([[11, 76], [59, 76]], grey), ink); each(17, 78, 4.3, 5, (x, y, a, b, i, j) => p.rect(x, y, a, b - 1, n[(i + j) % 5 ? 3 : 4])); for (const [x, y] of [[61, 79], [65, 78], [61, 85], [65, 84], [61, 91], [65, 90]]) p.rect(x, y, 2, 4, n[4]);
  for (const [x, y] of [[77, 100], [84, 104], [7, 103]]) part(p, (l) => l.oval(x, y - 9, 4, 4, white).rect(x, y - 5, 1, 6, tan[2]).oval(x + 2, y - 8, 2, 3, grey), ink);
  part(p, (l) => l.rect(66, 103, 2, 4, brick).rect(66, 101, 2, 2, warm), ink);

  // On the table: dividers, a cup, paper balls, and a jar of rolled plans.
  part(p, (l) => l.line([[118, 95], [112, 111]], grey, 2).line([[119, 95], [129, 109]], grey, 2).rect(116, 88, 5, 7, tan[5]).rect(118, 84, 1, 4, white), ink); p.curve([[110, 112], [120, 114], [131, 110]], n[3]);
  for (const [x, y, r] of [[154, 105, 5], [165, 109, 4], [145, 110, 3]]) { part(p, (l) => l.blob([[x - r, y], [x - r * 0.5, y - r], [x + r * 0.6, y - r * 0.9], [x + r, y + r * 0.2], [x + r * 0.3, y + r], [x - r * 0.7, y + r * 0.8]], white), ink); p.line([[x - r * 0.4, y - r * 0.4], [x + r * 0.2, y], [x - r * 0.2, y + r * 0.6]], grey).line([[x + r * 0.3, y - r * 0.6], [x + r * 0.6, y + r * 0.2]], grey); }
  part(p, (l) => l.rect(186, 98, 13, 12, white).rect(196, 98, 3, 12, grey).ring(201, 103, 3, 3, white, 0, 2).rect(187, 98, 11, 2, tan[0]), ink); p.curve([[190, 95], [192, 91], [189, 88]], n[6]).curve([[195, 95], [197, 90], [194, 86]], n[6]);
  for (const [x, a, t] of [[222, 62, -4], [229, 54, -1], [236, 66, 2], [243, 58, 5]]) part(p, (l) => l.poly([[x + t, a], [x + t + 7, a], [x + 6, 100], [x, 100]], (u) => (u > x + t * 0.6 + 4 ? grey : white)).oval(x + t + 3, a, 3, 1.4, n[4]).poly([[x + t * 0.6, a + 14], [x + t * 0.6 + 6, a + 14], [x + t * 0.6 + 6, a + 17], [x + t * 0.6, a + 17]], x === 229 ? brick : tan[4]), ink);
  part(p, (l) => l.poly([[217, 86], [251, 86], [247, 112], [221, 112]], (x) => (x < 226 ? n[5] : x < 241 ? n[4] : n[3])).rect(217, 86, 34, 2, n[6]).rect(220, 98, 29, 2, n[2]), ink);
  return p;
};
