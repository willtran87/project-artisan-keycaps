// Our own: a painter's table where a pinch of blue weighs more than a heap of gold.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A painter\'s table with blue stone in a mortar, and scales where a pinch of blue outweighs the gold.';

const ink = '#141a4e', night = '#222c80', wall = '#2c3896', ultra = '#3847b1', light = '#5366ca', soft = '#7f8cd8', pale = '#abb2d8', haze = '#d3d6ea', cream = '#f2efec', white = '#fffdf6', gold = shades('#dcaa4c'), wood = shades('#96684e'), stone = shades('#a9acc4'), blue = ['#1a2266', '#26318c', ultra, '#4456c6', light, soft, pale];

export default (w, h) => {
  const p = new Pic(w, h, bands([wall, wall, night], (x, y) => 0.15 + Math.hypot((x - 60) / 260, (y - 50) / 170), { soft: 0.6 }));
  // Light from the window, slanting over the wall.
  p.poly([[56, 0], [104, 0], [190, 92], [70, 92]], (x, y) => (y < 60 || (x + y) % 2 ? ultra : null));
  p.poly([[118, 0], [134, 0], [222, 92], [206, 92]], (x, y) => (y < 60 || (x + y) % 2 ? ultra : null));

  // The window: roofs, towers and hills in the morning.
  part(p, (l) => l.rect(4, 26, 50, 62, pale).oval(28.5, 26, 24.5, 22, pale), ink);
  const inside = p.layer().rect(8, 27, 42, 56, white).oval(28.5, 27, 20.5, 19, white), view = p.layer().all(bands([pale, haze, cream, '#f7e6c4'], (x, y) => (y - 6) / 48, { soft: 0.6 }));
  view.blob([[0, 58], [14, 50], [26, 53], [40, 46], [56, 52], [56, 90], [0, 90]], pale).blob([[0, 64], [20, 58], [36, 61], [56, 56], [56, 90], [0, 90]], soft);
  for (const [x, y, n, k] of [[8, 64, 9, 0], [16, 68, 8, 1], [24, 62, 11, 0], [35, 66, 8, 1], [42, 63, 9, 0]]) { view.rect(x, y, n, 24, k ? cream : haze).rect(x + n - 2, y, 2, 24, pale).poly([[x - 1, y], [x + n / 2, y - 4], [x + n, y]], gold[k ? 3 : 4]); for (let v = y + 3; v < 82; v += 5) view.rect(x + 2, v, 2, 2, ultra).rect(x + n - 5, v, 2, 2, ultra); }
  view.rect(17, 42, 6, 26, cream).rect(22, 42, 2, 26, pale).rect(16, 41, 9, 2, haze).poly([[16, 41], [20, 31], [25, 41]], gold[3]).rect(19, 46, 2, 4, ultra).rect(38, 52, 5, 16, haze).poly([[37, 52], [40, 46], [44, 52]], gold[3]);
  for (const [x, y] of [[17, 24], [22, 19], [42, 26]]) view.dots([[x - 2, y - 1], [x - 1, y], [x, y - 1], [x + 1, y - 2], [x + 2, y - 1]], ultra);
  p.put(view, 0, 0, { only: (x, y) => inside.has(x, y) });
  p.rect(28, 8, 2, 76, cream).rect(8, 34, 42, 2, cream).rect(8, 58, 42, 2, cream).rect(8, 36, 42, 1, pale).rect(8, 60, 42, 1, pale).rect(30, 8, 1, 76, pale);
  part(p, (l) => l.rect(1, 83, 56, 6, cream).rect(1, 87, 56, 2, pale), ink);

  // A shelf high up, with what the last three jobs left over.
  part(p, (l) => l.rect(148, 30, 38, 3, wood[3]).rect(148, 30, 38, 1, wood[5]).poly([[153, 33], [157, 33], [153, 38]], wood[2]).poly([[177, 33], [181, 33], [181, 38]], wood[2]), ink);
  for (const [x, n, high, c] of [[150, 8, 11, gold], [161, 7, 9, wood], [171, 9, 13, stone]]) part(p, (l) => l.rect(x, 30 - high, n, high, c[4]).rect(x, 30 - high, 2, high, c[6]).rect(x + n - 2, 30 - high, 2, high, c[2]).rect(x - 1, 28 - high, n + 2, 3, cream).rect(x - 1, 30 - high, n + 2, 1, pale), ink);

  // The easel on the right. The sky is done, and there the money stopped.
  part(p, (l) => l.line([[222, 0], [222, 100]], wood[3], 4).line([[206, 20], [190, 115]], wood[4], 4).line([[238, 20], [256, 115]], wood[2], 4), ink);
  part(p, (l) => l.rect(188, 10, 69, 66, cream).rect(188, 74, 69, 2, pale).rect(255, 10, 2, 66, pale), ink);
  p.rect(191, 13, 62, 60, white).rect(191, 13, 62, 30, bands([blue[1], ultra, ultra, light], (x, y) => (y - 13) / 32, { soft: 0.6 }));
  p.oval(236, 24, 6, 6, gold[5]).oval(239, 22, 5, 5, ultra).each((c, x, y) => (c === ultra && Math.hypot(x - 239, y - 22) < 5.4 && y < 19 ? blue[1] : c));
  for (const [x, y] of [[198, 19], [207, 28], [214, 18], [222, 32], [202, 36], [247, 36]]) p.dots([[x - 1, y], [x + 1, y], [x, y - 1], [x, y + 1]], gold[4]).dot(x, y, white);
  for (let x = 191; x < 253; x++) { const y = 43 + Math.round(1.6 * Math.sin(x / 3) + 1.4 * Math.sin(x / 7.7)); p.rect(x, 43, 1, y - 43 > 0 ? y - 43 : 0, light); if (y < 43) p.rect(x, y, 1, 43 - y, white); }
  p.line([[196, 43], [196, 49]], light).line([[229, 44], [229, 51]], light);
  // What is still only a drawing: hills, a road, a town and two trees.
  p.curve([[191, 58], [204, 51], [218, 55], [234, 49], [252, 56]], soft).curve([[191, 64], [212, 60], [232, 64], [252, 60]], soft).curve([[216, 72], [222, 66], [214, 62], [220, 57]], pale).curve([[226, 72], [229, 66], [219, 62], [223, 57]], pale);
  p.line([[238, 60], [238, 53], [242, 50], [246, 53], [246, 60]], soft).ring(201, 63, 4, 5, soft).line([[201, 68], [201, 72]], soft).ring(210, 66, 3, 4, soft).line([[210, 70], [210, 72]], soft);
  part(p, (l) => l.rect(184, 77, 77, 5, wood[4]).rect(184, 77, 77, 1, wood[6]).rect(184, 80, 77, 2, wood[2]), ink);

  // The table, under a cream cloth that has had blue on it before.
  part(p, (l) => l.rect(-2, 88, w + 4, 40, cream).rect(-2, 88, w + 4, 2, white), ink);
  p.rect(0, 111, w, 4, haze).rect(0, 110, w, 1, white).rect(0, 111, w, 1, pale);
  for (const [x, y, n, d] of [[6, 107, 30, -2], [70, 105, 34, 2], [104, 108, 18, -1], [170, 104, 26, 1], [226, 107, 30, -2]]) p.line([[x, y], [x + n, y + d]], haze).line([[x + 3, y + 1], [x + n - 6, y + d + 1]], white);
  for (const [x, y, r] of [[92, 104, 2], [98, 107, 1], [45, 106, 1.4]]) p.oval(x, y, r, r * 0.6, ultra);

  // Lapis as it comes out of the ground, with its flecks of gold.
  const rock = (pts, k) => { const l = part(p, (l) => l.poly(pts, (x, y) => ((x - pts[0][0]) * 0.9 + (y - pts[0][1]) * 0.4 > k ? blue[1] : y < pts[1][1] + 6 ? blue[4] : blue[2])), ink); for (let i = 0; i < 16; i++) { const x = Math.round(pts[0][0] + hash(i, 1, k, 2) * 26), y = Math.round(pts[1][1] + 3 + hash(i, 2, k, 2) * 20); if (l.has(x, y) && l.get(x, y) !== ink) p.dot(x, y, i % 3 ? gold[4] : cream); } };
  rock([[3, 99], [6, 84], [14, 78], [24, 81], [28, 92], [25, 100]], 14);
  rock([[20, 101], [22, 94], [28, 91], [34, 95], [35, 102]], 9);

  // The mortar.
  p.oval(60, 100, 20, 2.4, haze);
  part(p, (l) => l.line([[60, 78], [78, 52]], stone[4], [6, 4]).line([[59, 76], [76, 52]], stone[6], 1).oval(78, 51, 3, 3, stone[5]), ink);
  part(p, (l) => l.blob([[41, 76], [79, 76], [76, 90], [68, 97], [52, 97], [44, 90]], (x, y) => (x > 70 - (y - 76) * 0.2 ? stone[2] : x < 49 + (y - 76) * 0.3 ? stone[6] : stone[4])).rect(50, 96, 20, 4, stone[3]).rect(50, 96, 20, 1, stone[5]), ink);
  part(p, (l) => l.oval(60, 76, 20, 4, stone[5]).oval(60, 77, 17, 3, blue[1]).blob([[45, 77], [52, 73], [62, 71], [72, 75], [75, 78], [60, 80]], (x, y) => (y < 75 && x < 64 ? blue[4] : blue[2])), ink);

  // The scales.
  p.oval(118, 100, 17, 2.2, haze);
  part(p, (l) => l.rect(116, 24, 4, 70, gold[4]).rect(116, 24, 1, 70, gold[6]).rect(119, 24, 1, 70, gold[2]).oval(118, 58, 4, 3, gold[4]).poly([[104, 100], [108, 94], [128, 94], [132, 100]], gold[4]).rect(104, 98, 28, 2, gold[2]).rect(109, 94, 18, 1, gold[6]).oval(118, 20, 3, 4, gold[5]), ink);
  part(p, (l) => l.curve([[90, 21], [102, 28], [118, 28], [134, 30], [147, 36]], gold[4], [2, 4, 5, 4, 2]).oval(118, 28, 3, 3, gold[5]).oval(90, 20, 2, 2, gold[5]).oval(147, 36, 2, 2, gold[5]), ink);
  p.line([[118, 28], [120, 38]], ink);
  const pan = (x, y0, y, c) => { for (const s of [-1, 1]) p.line([[x, y0], [x + s * 13, y]], gold[3]); p.line([[x, y0], [x, y - 1]], gold[2]); part(p, (l) => l.blob([[x - 14, y], [x + 14, y], [x + 9, y + 6], [x - 9, y + 6]], (u, v) => (u > x + 7 ? gold[2] : v < y + 2 ? gold[6] : gold[4])), ink); c(x, y); };
  pan(90, 22, 57, (x, y) => { for (const [a, b] of [[-8, 0], [-1, 0], [6, 0], [-5, -3], [2, -3], [-2, -6], [5, -6], [1, -9]]) part(p, (l) => l.rect(x + a - 3, y + b - 2, 7, 2, gold[5]).rect(x + a - 3, y + b - 2, 2, 2, white).rect(x + a + 2, y + b - 2, 2, 2, gold[3]), ink); });
  pan(147, 38, 76, (x, y) => part(p, (l) => l.poly([[x - 5, y - 1], [x - 1, y - 5], [x + 1, y - 5], [x + 5, y - 1]], (u) => (u > x + 1 ? blue[1] : u < x - 1 ? blue[4] : blue[2])), ink));

  // Jars of the finished colour, and brushes.
  for (const [x, n, high, full] of [[164, 13, 17, 11], [180, 10, 12, 4]]) { p.oval(x + n / 2 + 2, 100, n * 0.7, 1.6, haze); part(p, (l) => l.rect(x, 100 - high, n, high, haze).rect(x, 100 - full, n, full, ultra).rect(x, 100 - full, n, 1, soft).rect(x + n - 3, 100 - full, 3, full, blue[1]).rect(x + 1, 102 - high, 1, high - 4, white).rect(x - 1, 97 - high, n + 2, 3, wood[4]).rect(x - 1, 97 - high, n + 2, 1, wood[6]), ink); }
  for (const [x, y, c] of [[206, 70, ultra], [213, 64, gold[4]], [220, 68, cream]]) part(p, (l) => l.line([[213, 96], [x, y]], wood[4], 2).line([[x - (213 - x) * 0.05, y], [x - (213 - x) * 0.25, y - 6]], c, [4, 1]), ink);
  p.oval(215, 101, 11, 1.8, haze);
  part(p, (l) => l.poly([[205, 84], [222, 84], [220, 101], [207, 101]], (x) => (x > 216 ? pale : x < 209 ? white : cream)).rect(204, 83, 19, 2, white).rect(205, 90, 17, 1, ultra).rect(206, 93, 15, 1, ultra), ink);
  // A shell to mix in, an egg for the paint, and the mouse who has walked through both.
  part(p, (l) => l.blob([[230, 99], [229, 93], [235, 89], [243, 90], [248, 95], [245, 100]], cream).oval(238, 95, 5, 2, ultra).line([[232, 97], [230, 94]], pale).line([[246, 97], [247, 94]], pale), ink);
  part(p, (l) => l.oval(253, 97, 3, 3.6, white).line([[256, 96], [255, 99], [252, 100]], pale), ink);
  for (let i = 0; i < 9; i++) p.dot(150 + i * 8, 106 + (i % 2) * 2, ultra).dot(152 + i * 8, 106 + (i % 2) * 2, light);
  part(p, (l) => l.blob([[131, 110], [133, 104], [140, 102], [146, 106], [146, 111]], (x, y) => (y > 108 ? stone[3] : stone[5])).oval(135, 102, 2, 2, stone[5]).line([[146, 109], [152, 111], [156, 107]], stone[3]), ink);
  p.dot(133, 107, ink).dot(130, 109, '#d98f94').rect(138, 111, 2, 1, ultra).rect(143, 111, 2, 1, ultra);
  return p;
};
