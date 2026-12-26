// Our own: a building site where the building is a key.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { cloud, part } from '../bits.mjs';

export const shows = 'A crane lowering a giant keycap on to a switch set in concrete, with builders waving it down.';

const ink = '#1d1b19', dark = shades('#383632'), cream = '#e4ddd2', taupe = shades('#968a7d'), orange = shades('#f68626'), sage = shades('#80a782'), white = '#f7f3ea', skin = '#d9a27c', far = '#c9beb0', far2 = '#b3a798';

/** Somebody in a helmet. `arms` are lines from the shoulders, `s` the way they face. */
function builder(p, x, y, s, vest, hat, arms) {
  part(p, (l) => { l.rect(x - 3, y - 9, 3, 9, dark[4]).rect(x + 1, y - 9, 3, 9, dark[3]).rect(x - 4 + (s > 0 ? 1 : -1), y - 1, 4, 2, dark[1]).rect(x + (s > 0 ? 1 : -1), y - 1, 4, 2, dark[1]); }, ink);
  part(p, (l) => l.rect(x - 4, y - 19, 9, 11, vest[4]).rect(x - 4, y - 19, 2, 11, vest[6]).rect(x + 3, y - 19, 2, 11, vest[2]).rect(x - 4, y - 14, 9, 1, white), ink);
  for (const a of arms) part(p, (l) => l.line(a.map(([u, v]) => [x + u, y + v]), vest[5], 3).oval(x + a.at(-1)[0], y + a.at(-1)[1], 1.2, 1.2, skin), ink);
  part(p, (l) => l.rect(x - 3, y - 25, 7, 6, skin).rect(x - 4, y - 28, 9, 4, hat).rect(x + (s > 0 ? 1 : -5), y - 25, 5, 1, hat).rect(x - 2, y - 29, 5, 1, white), ink); p.rect(x + (s > 0 ? 2 : -2), y - 23, 1, 2, ink);
}

export default (w, h) => {
  const p = new Pic(w, h, bands(['#cfc6b8', '#dad2c5', cream, '#efe6d6', '#f7dcb8'], (x, y) => y / 82, { soft: 0.6 }));
  cloud(p, 212, 32, 46, [white, cream], null, 5); cloud(p, 100, 22, 34, [white, cream], null, 2);
  // The town behind, finished some time ago.
  for (const [row, c, win] of [[0, far, cream], [1, far2, far]]) for (let x = -6, i = 0; x < w; i++) { const n = 10 + Math.floor(hash(i, row, 1, 7) * 12), top = 82 - (row ? 8 : 18) - Math.floor(hash(i, row, 2, 7) * (row ? 18 : 24)); p.rect(x, top, n, 90 - top, c); if (i % 3 === 0) p.rect(x + 3, top - 4, 3, 4, c); for (let v = top + 3; v < 80; v += 5) for (let u = x + 2; u < x + n - 2; u += 4) if (hash(u, v, row, 7) > 0.4) p.rect(u, v, 2, 2, win); x += n + (row ? 3 : 0); }

  // The ground, cut open: a bank on each side and the pit between them.
  p.rect(0, 83, w, 32, dark[4]).rect(0, 83, w, 2, taupe[4]);
  p.poly([[78, 84], [206, 84], [196, 115], [88, 115]], dark[2]).line([[78, 84], [88, 115]], ink).line([[206, 84], [196, 115]], ink);
  for (let i = 0; i < 48; i++) { const x = Math.floor(hash(i, 1, 9, 1) * w), y = 88 + Math.floor(hash(i, 2, 9, 1) * 25); if (x < 72 || x > 212) p.line([[x, y], [x + 2 + (i % 3), y]], i % 2 ? dark[2] : taupe[3]); }

  // The foundation: a slab with iron rods, and the switch standing in it.
  for (let x = 98; x < 190; x += 7) if (x < 116 || x > 164) p.rect(x, 84, 1, 14, orange[2]).rect(x + 1, 84, 1, 14, taupe[4]);
  part(p, (l) => l.rect(92, 97, 100, 18, taupe[5]).rect(92, 97, 100, 2, cream).rect(180, 99, 12, 16, taupe[3]).rect(92, 106, 100, 1, taupe[4]).rect(124, 99, 1, 16, taupe[4]).rect(158, 99, 1, 16, taupe[4]), ink);
  part(p, (l) => { l.poly([[124, 72], [158, 72], [164, 88], [118, 88]], (x) => (x > 152 ? dark[3] : x < 128 ? dark[6] : dark[5])).rect(115, 88, 52, 3, taupe[5]).rect(115, 88, 52, 1, white).rect(118, 91, 46, 8, dark[4]).rect(154, 91, 10, 8, dark[2]).rect(129, 76, 24, 9, dark[3]).rect(129, 76, 24, 1, dark[6]).rect(136, 80, 10, 2, sage[4]); }, ink);
  part(p, (l) => l.rect(133, 58, 16, 14, orange[4]).rect(133, 58, 3, 14, orange[6]).rect(145, 58, 4, 14, orange[2]).rect(128, 67, 26, 5, orange[4]).rect(128, 67, 26, 1, orange[6]).rect(149, 68, 5, 4, orange[2]).rect(139, 58, 4, 9, orange[3]), ink);
  // Where it has to go, for anybody in doubt.
  for (const x of [122, 159]) for (const y of [55, 60, 65]) p.rect(x, y, 1, 3, dark[4]); for (const x of [122, 159]) p.line([[x - 2, 67], [x, 69], [x + 2, 67]], dark[4]);

  // The crane: a mast on the left, an arm over everything.
  const lattice = (l, x0, y0, x1, y1, n, c) => { const down = x0 === x1 - n; if (down) { l.rect(x0, y0, 2, y1 - y0, c).rect(x1 - 2, y0, 2, y1 - y0, c); for (let y = y0, k = 0; y < y1; y += n, k++) l.line(k % 2 ? [[x0 + 1, y], [x1 - 2, y + n]] : [[x1 - 2, y], [x0 + 1, y + n]], c); } else { l.rect(x0, y0, x1 - x0, 1, c).rect(x0, y1 - 2, x1 - x0, 2, c); for (let x = x0; x < x1; x += 6) l.line([[x, y1 - 1], [x + 3, y0], [x + 6, y1 - 1]], c); } };
  part(p, (l) => lattice(l, 58, 14, 68, 92, 10, orange[4]), ink); part(p, (l) => l.rect(52, 88, 22, 8, taupe[4]).rect(52, 88, 22, 1, cream).rect(68, 89, 6, 7, taupe[2]), ink);
  part(p, (l) => lattice(l, 20, 7, 236, 13, 6, orange[4]), ink); part(p, (l) => l.poly([[60, 7], [63, -3], [66, 7]], orange[4]).rect(22, 13, 16, 11, taupe[3]).rect(22, 13, 16, 1, taupe[6]).rect(30, 13, 1, 11, taupe[1]), ink);
  p.line([[63, 0], [24, 7]], ink).line([[63, 0], [200, 7]], ink);
  part(p, (l) => l.rect(67, 13, 13, 12, cream).rect(70, 15, 9, 6, sage[5]).line([[71, 20], [75, 15]], white).rect(67, 24, 13, 1, orange[3]), ink); p.rect(72, 18, 3, 3, dark[3]);

  // The key on its four cables.
  part(p, (l) => l.rect(134, 13, 14, 3, dark[5]).rect(136, 16, 2, 2, dark[2]).rect(144, 16, 2, 2, dark[2]), ink);
  p.rect(141, 17, 1, 6, ink).line([[141, 22], [118, 31]], ink).line([[141, 22], [164, 31]], ink).line([[141, 22], [130, 29]], ink).line([[141, 22], [152, 29]], ink); part(p, (l) => l.rect(139, 20, 5, 3, orange[4]), ink);
  part(p, (l) => { l.poly([[118, 28], [164, 28], [173, 54], [109, 54]], taupe[5]).poly([[118, 28], [120, 43], [112, 54], [109, 54]], cream).poly([[164, 28], [162, 43], [170, 54], [173, 54]], taupe[3]).poly([[120, 43], [162, 43], [171, 54], [111, 54]], '#cfc4b4'); l.blob([[119, 29], [130, 27], [152, 27], [163, 29], [162, 42], [150, 44], [132, 44], [120, 42]], cream).curve([[121, 31], [141, 29], [161, 31]], white).rect(126, 33, 11, 2, sage[4]).rect(126, 33, 2, 6, sage[4]).rect(110, 53, 63, 1, taupe[2]); }, ink);

  // A digger on the right, with its bucket up.
  p.oval(230, 107, 28, 2, dark[1]);
  part(p, (l) => l.line([[218, 82], [206, 58], [192, 60]], orange[3], 5).line([[217, 80], [206, 57], [193, 59]], orange[5], 1), ink); part(p, (l) => l.line([[193, 60], [194, 76]], orange[4], 4), ink); part(p, (l) => l.poly([[189, 76], [200, 75], [201, 84], [194, 88], [187, 84]], dark[5]).line([[189, 77], [199, 76]], taupe[5]).rect(188, 86, 2, 2, taupe[5]).rect(192, 88, 2, 2, taupe[5]), ink); p.line([[213, 76], [205, 63]], cream, 2);
  part(p, (l) => l.poly([[214, 92], [214, 78], [226, 78], [226, 66], [242, 66], [244, 78], [256, 80], [256, 92]], orange[4]).each((c, x, y) => (y > 89 ? orange[2] : c)).rect(214, 78, 12, 1, orange[6]).rect(229, 69, 11, 11, sage[5]).line([[230, 78], [237, 69]], white).rect(226, 66, 17, 2, orange[6]).rect(246, 83, 8, 1, orange[2]).rect(246, 86, 8, 1, orange[2]).rect(250, 74, 2, 6, dark[4]), ink);
  part(p, (l) => l.blob([[208, 100], [212, 95], [250, 95], [255, 100], [251, 106], [212, 106]], dark[2]).each((c, x, y) => (y < 97 && x % 4 < 2 ? dark[5] : c)), ink); for (const x of [215, 223, 231, 239, 247]) p.oval(x, 101, 2.4, 2.4, dark[5]).dot(x, 101, taupe[5]);

  // A mixer on the left, turning.
  p.oval(26, 109, 30, 2, dark[1]);
  part(p, (l) => l.rect(-2, 97, 50, 5, dark[3]).rect(36, 78, 15, 22, sage[4]).rect(36, 78, 15, 2, sage[6]).rect(40, 82, 11, 8, cream).line([[42, 89], [47, 82]], white, 2).rect(36, 93, 15, 7, sage[2]).rect(49, 94, 3, 3, orange[5]), ink);
  part(p, (l) => l.blob([[-3, 84], [6, 74], [20, 72], [32, 80], [35, 89], [30, 96], [12, 98], [-3, 94]], cream).each((c, x, y) => { const k = ((x + y * 0.8) % 16 + 16) % 16; return k < 5 ? sage[y > 90 ? 2 : 4] : y > 90 ? taupe[5] : y < 78 ? white : c; }), ink);
  for (const x of [4, 18, 43]) part(p, (l) => l.oval(x, 103, 6, 6, dark[1]).oval(x, 103, 3, 3, taupe[5]).oval(x, 103, 1, 1, dark[2]), ink);

  // Two who say left a bit, and one who has the drawing the wrong way up.
  builder(p, 103, 97, 1, orange, white, [[[4, -17], [9, -23], [8, -31]], [[-4, -17], [-9, -22], [-9, -30]]]);
  builder(p, 174, 97, -1, sage, orange[5], [[[-4, -17], [-9, -21], [-14, -25]], [[4, -17], [8, -13], [5, -9]]]);
  builder(p, 78, 113, 1, sage, orange[5], [[[4, -16], [9, -14]]]); part(p, (l) => l.poly([[81, 92], [95, 95], [94, 105], [80, 102]], white).line([[84, 96], [91, 98]], sage[3]).line([[84, 99], [87, 100]], sage[3]).line([[90, 100], [92, 100]], orange[4]), ink);
  // Cones along the edge.
  for (const [x, y] of [[212, 113], [252, 113], [60, 112]]) part(p, (l) => l.poly([[x, y - 9], [x + 2, y - 9], [x + 5, y], [x - 3, y]], orange[4]).rect(x - 1, y - 5, 4, 2, white).rect(x - 4, y, 11, 1, orange[2]), ink);
  return p;
};
