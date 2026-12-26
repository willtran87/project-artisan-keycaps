// Our own: a flower barge tied up under the trees, and the people who only came for a walk.
import { Pic, bands, hash, shades } from '../kit.mjs';
import { cloud, glints, part, petals } from '../bits.mjs';

export const shows = 'A barge full of flowers moored below a riverside walk, with a cat on its roof and a dog on the wall.';

const cream = '#eee6d9', stone = shades('#cbb9ab'), taupe = shades('#b0a496'), mauve = shades('#a3798b'), rose = shades('#d9a9ac'), leaf = shades('#98a085'), ochre = shades('#d3aa6c'), ink = '#45333f', white = '#fbf6ec', skin = '#e3bfa6';

export default (w, h) => {
  const p = new Pic(w, h, bands([white, cream, cream, '#e6dacb'], (x, y) => y / 50, { soft: 0.5 }));
  cloud(p, 98, 17, 58, [white, '#e6dacb'], null, 3);
  cloud(p, 196, 12, 40, [white, '#e6dacb'], null, 8);

  // The walk above: far trees, then the near ones with patched bark.
  for (let x = -6; x < w; x += 13) p.oval(x, 33 + (x % 3), 9, 8, '#d9cdbb');
  p.rect(0, 38, w, 10, '#d9cdbb');
  for (const [x, r] of [[26, 16], [80, 15], [128, 17], [176, 14], [224, 17], [266, 13]]) {
    part(p, (l) => l.line([[x, 48], [x, 20]], taupe[3], [5, 3]).line([[x, 28], [x - 9, 17]], taupe[3], 2).line([[x, 30], [x + 10, 18]], taupe[3], 2), ink);
    for (const [i, j] of [[-1, 42], [0, 36], [-1, 31]]) p.rect(x + i, j, 2, 3, stone[6]);
    const crown = part(p, (l) => { for (const [i, j, k] of [[-0.7, 0.35, 0.55], [0.7, 0.35, 0.55], [0, 0, 0.85], [-0.45, -0.3, 0.5], [0.45, -0.25, 0.5]]) l.oval(x + i * r, 12 + j * r, k * r, k * r * 0.8, leaf[4]); }, ink);
    crown.each((c, i, j) => { if (c === ink) return c; const t = (i - x) / r + (j - 12) / r * 1.3, u = hash(i >> 1, j >> 1, 5, x); return t > 0.75 ? leaf[2] : t < -0.55 ? (u > 0.75 ? leaf[6] : leaf[5]) : u > 0.86 ? leaf[5] : u < 0.14 ? leaf[3] : c; });
    p.put(crown);
  }

  // People, seen from the waist up behind the parapet.
  const walker = (x, coat, hair, more = () => {}) => part(p, (l) => { l.rect(x, 34, 7, 12, coat[4]).rect(x + 5, 34, 2, 12, coat[2]).rect(x + 1, 28, 5, 6, skin).rect(x + 1, 27, 5, 3, hair).rect(x + 1, 28, 1, 4, hair); more(l); }, ink);
  walker(148, mauve, ink, (l) => l.rect(147, 25, 9, 2, ochre[4]).rect(149, 23, 5, 2, ochre[4]).rect(154, 36, 5, 2, mauve[4]));
  p.line([[159, 37], [168, 41]], ink);
  walker(194, leaf, ochre[2]);
  walker(204, rose, taupe[1], (l) => l.rect(200, 38, 5, 2, rose[4]));
  walker(104, taupe, mauve[1], (l) => { l.rect(110, 33, 3, 8, ochre[5]); l.oval(110, 31, 2, 2, rose[5]).oval(113, 31, 2, 2, mauve[5]); });

  // The bridge on the left, and the quay wall in big blocks.
  p.rect(0, 45, w, 32, stone[4]).rect(0, 44, w, 4, stone[6]).rect(0, 47, w, 1, stone[2]).rect(0, 43, w, 1, ink);
  for (let y = 49, k = 0; y < 77; y += 7, k++) { p.rect(0, y + 6, w, 1, stone[3]); for (let x = (k % 2) * 9; x < w; x += 18) p.rect(x, y, 1, 6, stone[3]); }
  for (let i = 0; i < 24; i++) p.rect(70 + Math.floor(hash(i, 1, 7, 7) * 186), 50 + Math.floor(hash(i, 2, 7, 7) * 4) * 7, 6, 3, i % 2 ? stone[5] : taupe[4]);
  // The river, with the light of the day in it.
  p.rect(0, 77, w, 40, bands([taupe[5], taupe[4], taupe[4], taupe[3]], (x, y) => (y - 77) / 38, { soft: 0.6 })).rect(66, 74, w, 3, taupe[3]).rect(66, 73, w, 1, stone[6]).rect(66, 77, w, 1, ink);
  const arch = (x, y) => ((x - 24) / 27) ** 2 + ((y - 84) / 29) ** 2;
  for (let y = 50; y < 86; y++) for (let x = 0; x < 62; x++) { const a = arch(x, y); if (a < 1) p.dot(x, y, y > 73 ? (y === 74 ? taupe[3] : taupe[5]) : y > 66 ? leaf[5] : cream); else if (a < 1.42) p.dot(x, y, Math.floor(Math.atan2(y - 84, x - 24) * 7 + 40) % 2 ? stone[5] : stone[6]); else if (a < 1.5) p.dot(x, y, stone[2]); }
  for (let y = 50; y < 86; y++) for (let x = 0; x < 62; x++) if (arch(x, y) >= 1 && arch(x, y) < 1.11) p.dot(x, y, ink);
  p.rect(9, 62, 30, 4, '#d9cdbb').oval(14, 62, 5, 4, '#d9cdbb').oval(34, 62, 6, 4, '#d9cdbb').rect(52, 76, 14, 10, stone[3]).rect(52, 76, 14, 1, stone[6]).rect(52, 85, 14, 1, ink).rect(65, 77, 1, 9, ink);
  for (const [x, y, n] of [[-2, 86, 48], [4, 91, 38], [12, 96, 24], [18, 101, 14]]) p.rect(x, y, n, 1, stone[6]);

  // The barge: a long hull with a white line, its rudder, and what the water makes of it.
  p.poly([[84, 100], [260, 100], [260, 113], [96, 111]], (x, y) => (y % 3 && y < 111 ? mauve[2] : null));
  const hull = part(p, (l) => l.blob([[74, 74], [82, 78], [120, 80], [270, 80], [270, 102], [110, 102], [90, 98], [79, 88]], mauve[3]), ink);
  hull.each((c, x, y) => (c === ink ? c : y < 80 ? mauve[4] : y < 82 ? white : y < 84 ? mauve[1] : y > 97 ? mauve[1] : y > 92 ? mauve[2] : c)); p.put(hull);
  for (let x = 98; x < 260; x += 26) p.rect(x, 86, 1, 10, mauve[2]);
  for (const x of [110, 158, 236]) part(p, (l) => l.oval(x, 88, 3, 3, ochre[4]).oval(x, 88, 1, 1, ink), ink);
  p.curve([[80, 80], [70, 82], [62, 76]], ink).rect(59, 71, 4, 5, ink).rect(59, 71, 4, 1, taupe[4]);

  // The cabin, with curtains, a stove pipe, and the cat who owns it.
  part(p, (l) => l.rect(216, 53, 44, 27, cream).rect(216, 53, 2, 27, white).rect(212, 50, 50, 4, mauve[4]).rect(212, 50, 50, 1, mauve[6]), ink);
  for (const x of [222, 241]) { p.rect(x, 58, 14, 12, ink).rect(x + 1, 59, 12, 10, ochre[5]).poly([[x + 1, 59], [x + 6, 59], [x + 1, 68]], rose[4]).poly([[x + 13, 59], [x + 8, 59], [x + 13, 68]], rose[4]); p.rect(x - 1, 71, 16, 4, mauve[2]); for (let i = 0; i < 5; i++) p.rect(x + i * 3, 68 + (i % 2), 3, 3, [rose[5], white, mauve[5]][i % 3]); }
  part(p, (l) => l.rect(250, 40, 4, 10, taupe[2]).rect(249, 39, 6, 2, taupe[1]), ink);
  part(p, (l) => l.oval(232, 45, 6, 4, ink).oval(226, 42, 3, 3, ink).rect(223, 37, 2, 3, ink).rect(227, 37, 2, 3, ink).curve([[237, 47], [243, 48], [243, 43]], ink, 2), null);
  p.dot(224, 42, ochre[5]).dot(227, 42, ochre[5]);

  // The awning, and the flowers under it: buckets in rows, each with one kind.
  part(p, (l) => { for (let x = 126; x < 206; x++) { const s = Math.floor((x - 126) / 8) % 2; l.rect(x, 53, 1, 7, s ? white : mauve[4]); if ((x - 126) % 8 > 0 && (x - 126) % 8 < 7) l.rect(x, 60, 1, 2, s ? cream : mauve[3]); } l.rect(126, 53, 80, 1, mauve[6]); }, ink);
  for (const x of [128, 203]) p.rect(x, 62, 1, 18, ink);
  p.rect(129, 62, 74, 17, mauve[1]);
  const KINDS = [[mauve[4], mauve[6]], [rose[4], rose[6]], [white, ochre[5]], [ochre[4], ochre[6]], [mauve[5], white], [rose[5], white], [mauve[2], mauve[4]]];
  const bucket = (x, y, k, tall = 9, pot = stone) => {
    part(p, (l) => l.poly([[x - 4, y - 6], [x + 4, y - 6], [x + 3, y], [x - 3, y]], (i) => (i > x + 1 ? pot[2] : pot[4])), ink);
    part(p, (l) => { l.oval(x, y - 6 - tall / 2, 5, tall / 2 + 1, leaf[2]); for (const [i, j] of [[-5, -4], [0, -4], [3, -5], [-3, -8], [2, -8], [-2, -11], [1, -12]]) if (-j < tall + 4) { const v = y - 4 + j; l.rect(x + i, v, 4, 3, KINDS[k][0]).rect(x + i, v, 2, 1, KINDS[k][1]).dot(x + i + 3, v + 2, leaf[1]).dot(x + i + 1, v + 1, KINDS[k][1]); } }, ink);
  };
  [0, 2, 1, 4, 3, 6].forEach((k, i) => bucket(137 + i * 12, 74, k, 7, taupe));
  [5, 3, 0, 2, 1, 4, 5].forEach((k, i) => bucket(133 + i * 12, 82, k, 8));
  [[90, 82, 1, 10], [101, 83, 3, 7], [210, 82, 0, 10]].forEach((b) => bucket(...b));
  // The one who sells them, watering.
  part(p, (l) => l.rect(113, 62, 8, 18, mauve[4]).rect(119, 62, 2, 18, mauve[2]).rect(113, 67, 6, 11, white).rect(114, 55, 6, 7, skin).rect(113, 52, 8, 4, ochre[2]).rect(119, 55, 2, 5, ochre[2]).rect(108, 66, 7, 2, skin), ink);
  p.dot(115, 58, ink).dot(117, 58, ink);
  part(p, (l) => l.rect(103, 64, 6, 6, leaf[4]).line([[103, 68], [98, 64]], leaf[4], 2).rect(107, 64, 2, 6, leaf[2]), ink);
  p.dots([[97, 67], [96, 69], [98, 70], [95, 71]], white);

  // The dog, on top of the wall, where it is not allowed.
  part(p, (l) => l.rect(170, 36, 11, 5, white).rect(170, 40, 2, 4, white).rect(178, 40, 2, 4, stone[6]).rect(178, 31, 6, 6, white).rect(183, 33, 3, 3, white).rect(178, 31, 2, 4, mauve[2]).rect(168, 33, 2, 4, white).rect(173, 36, 4, 2, mauve[2]).rect(177, 36, 1, 3, ochre[4]), ink);
  p.dot(182, 33, ink).dot(186, 33, ink);

  // Ducks in the arch, glints, and petals that got away.
  glints(p, 88, 113, [stone[6], taupe[2], white], 4, { n: 46, where: (x, y) => [taupe[3], taupe[4], taupe[5]].includes(p.get(x, y)) });
  for (const [x, y] of [[26, 92], [40, 99], [53, 96]]) { part(p, (l) => l.oval(x, y, 4, 2, white).rect(x - 5, y - 4, 3, 4, leaf[2]).dot(x - 6, y - 3, ochre[4]).dot(x + 5, y - 2, white), ink); p.rect(x - 7, y + 3, 14, 1, white); }
  petals(p, 30, [rose[5], white, mauve[5]], 6, (x, y) => (y > 102 || (y > 78 && x < 72)));
  return p;
};
