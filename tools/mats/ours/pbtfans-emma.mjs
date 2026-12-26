// Our own: the emerald shop that does not exist, on a white street, open for once.
import { Pic, bands, hash } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A green jewel shop with emeralds in both windows, trees in pots, and a small dog admiring the largest.';

const ink = '#032b1e', em = ['#053f2c', '#085339', '#0f6245', '#157151', '#298765', '#55a585', '#99b6ab', '#cfe3d8', '#e8efe9', '#ffffff'], stone = ['#a9bdb3', '#c6d5cc', '#d9e4dc', '#e8efe9'], gold = ['#8a6a2c', '#c9a14a', '#f2d98c'], cloth = '#4a3b52', velvet = ['#2b2438', '#43384f', '#5f5270'];
const { floor, round } = Math;

/** An emerald with cut corners, seen from above: a table in the middle and slanted sides, each with its own light. */
function emerald(p, cx, cy, a, b, tone = em) {
  const c = Math.max(1, round(Math.min(a, b) * 0.38)), ring = (k) => { const x = a * k, y = b * k, d = c * k; return [[cx - x + d, cy - y], [cx + x - d, cy - y], [cx + x, cy - y + d], [cx + x, cy + y - d], [cx + x - d, cy + y], [cx - x + d, cy + y], [cx - x, cy + y - d], [cx - x, cy - y + d]]; };
  part(p, (l) => {
    const [o, m, t] = [ring(1), ring(0.76), ring(0.5)], light = [7, 5, 3, 2, 1, 2, 4, 6];
    for (let i = 0; i < 8; i++) { const j = (i + 1) % 8; l.poly([o[i], o[j], m[j], m[i]], tone[light[i]]).poly([m[i], m[j], t[j], t[i]], tone[Math.max(1, light[i] - 1)]); }
    l.poly(t, tone[4]).poly([t[0], t[1], [cx + a * 0.1, cy + b * 0.2], t[6], t[7]], tone[5]);
    if (a > 7) l.line([[cx - a * 0.3, cy + b * 0.1], [cx + a * 0.1, cy - b * 0.3]], tone[9]).line([o[7], m[7]], tone[8]).line([o[0], m[0]], tone[9]).line([o[3], m[3]], tone[1]).line([o[4], m[4]], tone[0]);
  }, ink);
}
/** A star of light on a stone. */
const spark = (p, x, y, n) => { p.rect(x - n, y, n * 2 + 1, 1, em[9]).rect(x, y - n, 1, n * 2 + 1, em[9]); };

export default (w, h) => {
  // The white houses either side, in courses of stone, and the pavement.
  const p = new Pic(w, h, (x, y) => (y % 12 === 4 || (x + (floor((y + 8) / 12) % 2) * 11) % 22 === 0 ? stone[1] : hash(floor((x + (floor((y + 8) / 12) % 2) * 11) / 22), floor((y + 8) / 12), 2, 3) > 0.7 ? stone[2] : stone[3]));
  p.rect(0, 99, w, 16, bands([stone[2], stone[1], stone[1], stone[0]], (x, y) => (y - 99) / 16, { soft: 0.4 })).rect(0, 99, w, 1, ink);
  for (let i = -3; i < 16; i++) p.line([[130 + (i - 6) * 20, 100], [130 + (i - 6) * 27, 115]], stone[0]);
  p.rect(0, 106, w, 1, stone[0]);

  // The front of the shop: dark green wood from the pavement to the cornice.
  part(p, (l) => l.rect(26, 12, 208, 87, em[1]).rect(26, 12, 208, 1, em[4]).rect(22, 7, 216, 5, em[2]).rect(22, 7, 216, 1, em[5]).rect(28, 88, 204, 11, em[2]), ink);
  // A sign with a flourish on it, and lamps to light it.
  part(p, (l) => l.rect(70, 15, 120, 14, em[0]).rect(70, 15, 120, 1, gold[1]).rect(70, 28, 120, 1, gold[1]).rect(70, 15, 1, 14, gold[1]).rect(189, 15, 1, 14, gold[1]), ink);
  p.curve([[84, 23], [92, 18], [99, 24], [107, 19], [114, 23]], gold[2]).curve([[146, 23], [153, 19], [161, 24], [168, 18], [176, 23]], gold[2]).rect(82, 23, 2, 2, gold[1]).rect(177, 23, 2, 2, gold[1]);
  emerald(p, 130, 22, 8, 5);
  for (const x of [48, 212]) part(p, (l) => l.curve([[x, 28], [x, 20], [x + (x < 100 ? 5 : -5), 17]], gold[1]).poly([[x + (x < 100 ? 1 : -9), 22], [x + (x < 100 ? 9 : -1), 22], [x + (x < 100 ? 7 : -3), 17], [x + (x < 100 ? 3 : -7), 17]], gold[1]), ink);

  // Two windows with a lit room behind, and a door between them.
  const pane = (x, wide) => { part(p, (l) => l.rect(x, 42, wide, 45, gold[1]), ink); p.rect(x + 2, 44, wide - 4, 41, bands(['#f7f1d9', '#eef0dc', em[8], em[7]], (u, v) => (v - 44) / 41, { soft: 0.5 })); };
  pane(34, 72); pane(154, 72);
  part(p, (l) => l.rect(113, 38, 34, 61, em[2]).rect(113, 38, 34, 1, em[5]), ink);
  part(p, (l) => l.rect(117, 42, 26, 57, em[3]).rect(117, 42, 2, 57, em[5]).rect(120, 46, 20, 32, em[8]).rect(120, 82, 20, 13, em[2]).rect(121, 83, 18, 1, em[1]), ink);
  p.poly([[121, 78], [121, 66], [133, 46], [139, 46]], em[9]).rect(120, 62, 20, 1, em[6]);
  part(p, (l) => l.rect(138, 72, 2, 9, gold[2]).rect(137, 76, 3, 2, gold[1]), ink);
  // A small card on a string in the door, which could say either thing.
  p.line([[130, 47], [125, 53]], gold[0]).line([[130, 47], [135, 53]], gold[0]); part(p, (l) => l.rect(123, 53, 15, 7, em[9]).rect(125, 55, 5, 1, em[3]).rect(131, 55, 4, 1, em[3]).rect(126, 57, 8, 1, em[3]), ink);
  p.rect(108, 97, 44, 3, stone[3]).rect(108, 100, 44, 1, ink).rect(107, 96, 46, 1, ink);

  // The left window: one stone, much too big, on a cushion, with a light on it.
  p.poly([[66, 46], [74, 46], [92, 78], [48, 78]], (x, y) => ((x + y) % 2 || y > 60 ? em[9] : null));
  part(p, (l) => l.rect(38, 78, 64, 7, velvet[1]).rect(38, 78, 64, 1, velvet[2]), ink);
  part(p, (l) => l.blob([[48, 78], [50, 72], [70, 74], [90, 72], [92, 78], [84, 80], [56, 80]], velvet[2]).line([[54, 77], [70, 78], [86, 77]], velvet[0]).dot(48, 73, gold[1]).dot(92, 73, gold[1]), ink);
  emerald(p, 70, 60, 17, 13);
  spark(p, 59, 50, 3); spark(p, 83, 69, 2);

  // The right window: a necklace on a neck, rings in a row, and a pair of ear drops.
  part(p, (l) => l.rect(158, 78, 64, 7, velvet[1]).rect(158, 78, 64, 1, velvet[2]), ink);
  part(p, (l) => l.poly([[186, 47], [195, 47], [195, 59], [205, 64], [208, 78], [173, 78], [176, 64], [186, 59]], (x, y) => (x > 199 || (x > 192 && y < 62) ? velvet[0] : velvet[1])).line([[187, 48], [187, 60], [178, 65], [175, 77]], velvet[2], 1).rect(186, 47, 9, 1, velvet[2]), ink);
  p.line([[184, 61], [186, 65], [190, 68], [194, 65], [196, 61]], gold[2], 1);
  emerald(p, 190.5, 72, 4, 4.5);
  for (const x of [163, 217]) { part(p, (l) => l.ring(x, 74, 3, 3, gold[2]).rect(x - 3, 77, 7, 1, gold[1]), ink); emerald(p, x, 70, 3, 2); }
  for (const x of [166, 212]) { p.rect(x, 46, 1, 6, gold[0]); emerald(p, x, 56, 4, 5); }
  // Light on the glass.
  for (const [x, n] of [[40, 3], [46, 1], [94, 2]]) for (let k = 0; k < n; k++) p.line([[x + k - 3, 68], [x + k + 7, 46]], em[9]);

  // The awning, striped and scalloped.
  part(p, (l) => { for (let i = 0; i < 26; i++) { const c = i % 2 ? em[8] : em[4], d = i % 2 ? em[7] : em[3], x = 26 + i * 8; l.poly([[x, 38], [x + 8, 38], [32 + (i + 1) * 7.54, 30], [32 + i * 7.54, 30]], c).rect(x, 38, 8, 4, d).rect(x + 1, 42, 6, 1, d).rect(x + 3, 43, 2, 1, d); } }, ink);
  p.rect(33, 30, 194, 1, em[6]);

  // Round trees in white pots.
  for (const x of [13, 247]) {
    p.oval(x, 108, 13, 2, stone[0]);
    part(p, (l) => l.rect(x - 1, 62, 3, 32, '#6d5a3f'), ink);
    for (const [y, r] of [[80, 7], [66, 9], [48, 11]]) part(p, (l) => { l.oval(x, y, r, r * 0.9, em[2]).oval(x - 1, y - 1, r - 2, r * 0.9 - 2, em[3]).oval(x - r * 0.3, y - r * 0.35, r * 0.45, r * 0.35, em[4]); for (let i = 0; i < r; i++) l.dot(x - r * 0.7 + hash(i, x, y, 1) * r * 1.4, y - r * 0.6 + hash(i, x, y, 2) * r * 1.2, i % 2 ? em[5] : em[1]); }, ink);
    part(p, (l) => l.poly([[x - 9, 92], [x + 9, 92], [x + 7, 108], [x - 7, 108]], (u) => (u > x + 3 ? stone[1] : em[9])).rect(x - 10, 91, 21, 3, stone[2]), ink);
  }

  // The admirer, a small dog who has come in its good collar.
  p.oval(80, 110, 13, 2, stone[0]);
  const fur = ['#a9763f', '#cf9a58', '#e8bd7d'];
  part(p, (l) => l.curve([[90, 106], [97, 103], [97, 96]], fur[1], [4, 2]).blob([[70, 109], [71, 98], [76, 91], [86, 93], [92, 102], [92, 109]], (x) => (x > 86 ? fur[0] : fur[1])).rect(71, 97, 5, 13, fur[1]).rect(69, 107, 6, 3, fur[2]).rect(83, 107, 8, 3, fur[2]), ink);
  part(p, (l) => l.blob([[68, 88], [68, 81], [73, 76], [81, 76], [86, 82], [84, 90], [76, 92]], fur[1]).poly([[70, 80], [63, 79], [63, 84], [70, 87]], fur[2]).poly([[80, 77], [89, 82], [87, 92], [82, 88]], fur[0]), ink);
  p.rect(62, 78, 2, 2, ink).rect(71, 80, 2, 2, ink).dot(71, 80, em[9]).rect(73, 91, 12, 2, em[3]).rect(75, 93, 2, 2, gold[2]);
  // A bag that somebody left with, and a box in it.
  part(p, (l) => l.rect(170, 95, 14, 14, em[4]).rect(170, 95, 3, 14, em[5]).rect(181, 95, 3, 14, em[2]).ring(177, 94, 3, 5, em[1]).rect(174, 100, 7, 4, em[8]), ink);
  part(p, (l) => l.rect(190, 101, 11, 8, em[8]).rect(190, 101, 11, 1, em[9]).rect(195, 101, 2, 8, em[3]).rect(192, 98, 3, 3, em[4]).rect(197, 98, 3, 3, em[4]), ink);
  return p;
};
