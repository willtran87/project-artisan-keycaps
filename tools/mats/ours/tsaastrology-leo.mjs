// Our own: a lion at rest on the plain, with his own stars on his side and his tea poured.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { hills, part, stars } from '../bits.mjs';

export const shows = 'A golden lion resting under an acacia at night, his own stars along his side and a pot of tea beside him.';

const black = '#232221', ink = '#12110f', gold = shades('#d0a868'), bronze = shades('#8a7048'), white = '#f1efea', cream = '#f3dcaa', dark = ['#1b1a19', black, '#2d2a26', '#39332b', '#4a4032', '#5e5039'], flame = '#ffe9b8';
const { PI, cos, sin } = Math;

/** One lock of the mane: a bent drop from (x, y) outwards. */
const lock = (l, x, y, a, long, wide, c, bend = 0.35) => l.poly([[x + wide * cos(a + PI / 2), y + wide * sin(a + PI / 2)], [x + long * 0.6 * cos(a + bend * 0.7) + wide * 0.7 * cos(a + PI / 2), y + long * 0.6 * sin(a + bend * 0.7) + wide * 0.7 * sin(a + PI / 2)], [x + long * cos(a + bend), y + long * sin(a + bend)], [x + long * 0.55 * cos(a - 0.1) - wide * 0.7 * cos(a + PI / 2), y + long * 0.55 * sin(a - 0.1) - wide * 0.7 * sin(a + PI / 2)], [x - wide * cos(a + PI / 2), y - wide * sin(a + PI / 2)]], c);

export default (w, h) => {
  const p = new Pic(w, h, bands([dark[0], black, black, dark[2], dark[3], dark[4]], (x, y) => y / 86, { soft: 0.5 }));
  stars(p, 120, [gold[4], white, bronze[4]], 17, (x, y) => y < 76);
  hills(p, 78, 6, 48, dark[3], 6);
  hills(p, 84, 4, 34, dark[2], 2);
  // The knoll he lies on, with dry grass.
  hills(p, 98, 5, 90, (x, y, top) => (y === top ? gold[3] : y < top + 3 ? bronze[3] : y < top + 9 ? bronze[2] : bronze[1]), 4);

  // The lion. His tail first, then the far legs, the body and the near legs.
  part(p, (l) => l.curve([[34, 88], [20, 92], [10, 82], [14, 66], [22, 58]], gold[3], 5).blob([[17, 62], [16, 52], [22, 42], [29, 40], [28, 50], [26, 60]], bronze[3]).line([[20, 58], [25, 45]], bronze[5], 2), ink);
  part(p, (l) => l.line([[112, 92], [156, 97]], gold[2], 9).oval(160, 96, 6, 5, gold[2]), ink);
  const body = part(p, (l) => l.blob([[28, 88], [32, 72], [46, 63], [66, 63], [88, 60], [112, 62], [124, 78], [120, 98], [96, 104], [50, 105], [32, 101]], bands([gold[5], gold[4], gold[4], gold[3], gold[2]], (x, y) => (y - 60 + (x - 70) * 0.05) / 44, { soft: 0.4 })), ink);
  p.curve([[64, 66], [58, 78], [62, 92], [74, 99]], gold[2], 1);
  part(p, (l) => l.blob([[34, 92], [38, 80], [52, 76], [64, 84], [66, 97], [84, 99], [88, 104], [80, 108], [44, 108]], bands([gold[4], gold[4], gold[3]], (x, y) => (y - 76) / 32)), ink);
  part(p, (l) => l.line([[102, 86], [112, 101], [140, 104]], gold[4], [13, 11, 9]).oval(143, 103, 7, 5, gold[5]), ink);
  for (const [x, y] of [[82, 104], [86, 104], [142, 104], [146, 104]]) p.rect(x, y, 1, 3, gold[1]);

  // The mane: three rounds of locks, dark ones outside.
  const mx = 113, my = 52;
  part(p, (l) => { for (const [n, r, long, wide, c, off] of [[15, 14, 25, 6, bronze[2], 0], [13, 10, 22, 6, bronze[3], 0.2], [12, 7, 17, 5, bronze[4], 0.1]]) for (let i = 0; i < n; i++) { const a = off + 0.55 + (i / (n - 1)) * 4.7; lock(l, mx + r * cos(a), my + r * sin(a), a, long, wide, c); } }, ink);
  for (let i = 0; i < 11; i++) { const a = 0.8 + i * 0.42; p.curve([[mx + 17 * cos(a), my + 17 * sin(a)], [mx + 25 * cos(a + 0.12), my + 25 * sin(a + 0.12)], [mx + 31 * cos(a + 0.3), my + 31 * sin(a + 0.3)]], i % 2 ? gold[3] : bronze[5]); }

  // His face, from the side: ear, brow, long nose, and an eye that has closed on the first sip.
  part(p, (l) => l.oval(109, 31, 6, 6, gold[4]).oval(110, 32, 3, 3.4, bronze[2]), ink);
  part(p, (l) => l.blob([[107, 42], [112, 32], [123, 30], [131, 36], [139, 41], [147, 44], [148, 50], [146, 55], [143, 62], [133, 66], [118, 64], [108, 55]], (x, y) => (y > 60 || x < 112 ? gold[3] : ((x - 141) / 9) ** 2 + ((y - 54) / 7.5) ** 2 < 1 ? cream : y < 36 ? gold[5] : gold[4])), ink);
  p.poly([[143, 43], [149, 45], [148, 50], [143, 48]], bronze[1]).curve([[146, 51], [144, 55], [137, 57], [133, 55]], bronze[1]).curve([[122, 43], [126, 46], [131, 45]], ink).line([[121, 42], [122, 43]], ink).curve([[120, 38], [126, 38], [131, 41]], gold[2]).dots([[138, 51], [141, 52], [138, 54]], bronze[3]);
  p.curve([[131, 41], [138, 46], [142, 48]], gold[5]).poly([[131, 65], [143, 61], [141, 69], [136, 73]], bronze[4]).line([[135, 66], [137, 72]], bronze[2]);

  // His own stars, joined up the way they are in the sky, tail end first.
  const sign = [[40, 70], [66, 67], [58, 86], [101, 78], [97, 62], [91, 47], [96, 33], [106, 21]];
  for (const [a, b] of [[0, 1], [0, 2], [1, 2], [2, 3], [1, 4], [3, 4], [4, 5], [5, 6], [6, 7]]) p.line([sign[a], sign[b]], white);
  sign.forEach(([x, y], i) => part(p, (l) => { const r = i === 0 || i === 3 ? 4 : 3; l.poly([[x, y - r], [x + 1, y - 1], [x + r, y], [x + 1, y + 1], [x, y + r], [x - 1, y + 1], [x - r, y], [x - 1, y - 1]], white); }, ink));
  // Somebody else is asleep too.
  part(p, (l) => l.oval(52, 60, 5, 3, white).oval(56, 57, 2.4, 2.4, white).rect(59, 57, 2, 1, gold[4]).line([[48, 59], [44, 57]], bronze[4], 2).line([[50, 60], [54, 61]], bronze[5]).line([[56, 57], [57, 57]], ink), ink);

  // The acacia, flat on top, and a lantern on its lowest branch.
  part(p, (l) => l.line([[244, 104], [240, 80], [246, 58], [240, 40]], bronze[1], [9, 6, 5, 3]).line([[244, 64], [226, 44], [206, 36]], bronze[1], [4, 3, 2]).line([[245, 56], [256, 42], [262, 36]], bronze[1], [4, 2]).line([[225, 43], [219, 30]], bronze[1], 2), ink);
  p.line([[241, 100], [237, 80], [243, 60]], bronze[3]);
  part(p, (l) => { for (const [x, y, a, b] of [[206, 33, 30, 5], [238, 27, 34, 6], [212, 22, 24, 5], [244, 16, 26, 5], [224, 12, 18, 4]]) l.oval(x, y, a, b, (u, v) => (v < y - b * 0.35 ? bronze[4] : v < y + b * 0.3 ? bronze[3] : bronze[2])); }, ink);
  for (let i = 0; i < 46; i++) { const x = 180 + Math.floor(hash(i, 1, 4, 2) * 78), y = 10 + Math.floor(hash(i, 2, 4, 2) * 26); if (p.get(x, y) === bronze[3] && p.get(x + 3, y) === bronze[3]) p.line([[x, y], [x + 3, y]], i % 2 ? bronze[5] : bronze[2]); }
  p.rect(191, 38, 1, 9, gold[3]);
  part(p, (l) => l.rect(186, 49, 11, 13, flame).rect(189, 53, 5, 8, white).rect(184, 47, 15, 2, gold[3]).rect(184, 62, 15, 2, gold[3]).rect(186, 49, 1, 13, gold[2]).rect(196, 49, 1, 13, gold[2]).poly([[186, 47], [189, 43], [194, 43], [197, 47]], gold[4]), ink);

  // The tea: a low table with a cloth, a pot, a cup on a saucer, and the steam.
  p.oval(196, 107, 30, 3, bronze[0]);
  part(p, (l) => l.rect(176, 92, 4, 15, bronze[3]).rect(217, 92, 4, 15, bronze[1]).rect(180, 100, 37, 2, bronze[2]), ink);
  part(p, (l) => { for (let x = 171; x <= 226; x++) { const low = 95 + Math.round(3 * Math.abs(sin((x - 171) / 9.2 * PI / 2))); l.rect(x, 90, 1, low - 90, cream).rect(x, low - 2, 1, 2, gold[3]); } l.oval(198.5, 89, 28, 4.4, white); }, ink);
  part(p, (l) => l.oval(209, 79, 11, 8, (x, y) => (x + y > 294 ? gold[2] : x + y > 286 ? gold[3] : gold[4])).line([[200, 81], [195, 77], [192, 71]], gold[4], [5, 3, 3]).ring(221, 78, 5, 5, gold[3], 0, 2).rect(203, 69, 13, 2, gold[5]).oval(209, 68, 5, 2, gold[4]).oval(209, 65, 1.6, 1.4, white).rect(203, 87, 13, 2, gold[2]), ink);
  p.line([[203, 74], [206, 73]], cream, 2);
  part(p, (l) => l.oval(183, 89, 8, 1.6, gold[4]).ring(175, 83, 2, 2, bronze[5]).poly([[177, 79], [190, 79], [188, 87], [179, 87]], (x) => (x > 185 ? bronze[4] : bronze[5])).rect(177, 79, 14, 1, white).rect(179, 80, 10, 1, bronze[1]), ink);
  p.curve([[181, 76], [178, 71], [183, 66], [179, 60], [182, 54]], white).curve([[186, 76], [188, 72], [185, 68]], gold[5]);
  return p;
};
