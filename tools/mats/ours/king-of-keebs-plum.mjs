// Our own: the keyboard goes by litter, and the king walks behind it.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Pages carry a crowned keyboard through town on a litter, with trumpets in front and the king walking behind.';

const plum = shades('#6f4668'), deep = shades('#513454'), ink = '#2a1830', dark = '#39243a', peach = shades('#f0c39a'), fog = shades('#d8cfd2'), white = '#fbf5f0', gold = shades('#dba24a'), rose = shades('#c0667a'), skin = '#f0c39a', tan = '#c98d68';

export default (w, h) => {
  const p = new Pic(w, h, bands(['#c79aa6', '#dbaea5', '#ebc0a1', peach[4], '#f7d8b4'], (x, y) => y / 62, { soft: 0.5 }));
  // Clouds in flat strips, and the old town going up its hill to the castle.
  for (const [x, y, n] of [[8, 12, 34], [22, 15, 40], [96, 8, 44], [84, 11, 30], [206, 17, 38], [222, 14, 30]]) p.rect(x, y, n, 2, '#f3cfae').rect(x + 4, y - 1, n - 12, 1, '#f3cfae');
  const block = (x, y, n, c, roof) => { p.rect(x, y, n, 90 - y, c); if (roof) p.poly([[x - 2, y], [x + n / 2, y - n * 0.9], [x + n + 2, y]], roof); };
  for (const [x, y, n] of [[104, 26, 9], [118, 18, 11], [134, 28, 8], [147, 22, 9]]) { block(x, y, n, '#b98d9c', '#a3758c'); p.rect(x + (n >> 1), y + 4, 2, 3, '#f7d8b4'); }
  p.rect(100, 36, 62, 54, '#b98d9c'); for (let x = 100; x < 162; x += 4) p.rect(x, 34, 2, 2, '#b98d9c');

  // Houses either side of the street, with timber in their fronts and people at the windows.
  const house = (x, y, n, wall, roof, seed) => {
    part(p, (l) => { l.rect(x, y, n, 92 - y, wall).rect(x + n - 3, y, 3, 92 - y, fog[2]).poly([[x - 3, y], [x + n * 0.5, y - n * 0.62], [x + n + 2, y]], roof[3]).poly([[x - 3, y], [x + n * 0.5, y - n * 0.62], [x + n * 0.5, y]], roof[4]); }, ink);
    p.poly([[x + 4, y], [x + n * 0.5, y - n * 0.36], [x + n - 5, y]], wall).line([[x + 4, y], [x + n * 0.5, y - n * 0.36], [x + n - 5, y]], ink);
    p.rect(x, y, n, 2, deep[3]).rect(x, y + 17, n, 2, deep[3]); for (const t of [0.02, 0.5, 0.94]) p.rect(x + n * t, y, 2, 40, deep[3]); p.line([[x + 1, y + 16], [x + n * 0.24, y + 3]], deep[3]).line([[x + n - 3, y + 16], [x + n * 0.77, y + 3]], deep[3]);
    for (const t of [0.24, 0.73]) { const a = Math.round(x + n * t); p.rect(a - 4, y + 4, 8, 10, ink).rect(a - 3, y + 5, 6, 8, plum[2]).rect(a - 5, y + 14, 10, 2, rose[3]); if (hash(x, a, seed, 1) < 0.62) p.rect(a - 2, y + 7, 4, 4, seed % 2 ? tan : skin).rect(a - 2, y + 6, 4, 1, white).rect(a - 2, y + 11, 4, 3, gold[4]).dot(a - 1, y + 9, ink).dot(a + 1, y + 9, ink); else p.rect(a - 3, y + 5, 6, 1, peach[5]).rect(a, y + 5, 1, 8, ink); }
  };
  house(-6, 36, 34, fog[5], plum, 1); house(31, 30, 36, peach[5], rose, 2); house(68, 42, 28, fog[5], plum, 5);
  house(166, 40, 30, peach[5], plum, 4); house(199, 32, 34, fog[5], rose, 6); house(236, 38, 34, peach[5], plum, 3);
  // Bunting from side to side.
  for (const [a, b, y, d] of [[60, 170, 32, 10], [-10, 62, 24, 9], [170, 270, 26, 9]]) { const at = (t) => [a + (b - a) * t, y + d * 4 * t * (1 - t)]; p.line(Array.from({ length: 21 }, (_, i) => at(i / 20)), ink); for (let i = 1; i < (b - a) / 9; i++) { const [x, v] = at((i * 9) / (b - a)); p.poly([[x - 3, v + 1], [x + 3, v + 1], [x, v + 7]], [plum[4], gold[4], white][i % 3]); } }

  // The street.
  p.rect(0, 88, w, h, bands([fog[3], '#a8909c', '#95798b'], (x, y) => (y - 88) / 28, { soft: 0.6 })).rect(0, 88, w, 1, plum[2]);
  for (let y = 92, k = 0; y < h; y += 5, k++) for (let x = (k % 2) * 8 - 4; x < w; x += 16) p.curve([[x, y], [x + 4, y - 1], [x + 9, y]], k % 2 ? plum[3] : fog[2]);

  // Somebody in the procession. `x` is the middle, `y` the ground, and the legs are in step.
  const walker = (x, y, { coat, legs = white, hat, hair = deep[2], face = skin, arms = [], step = 1 }) => {
    part(p, (l) => l.line([[x - 1, y - 14], [x - 5 * step, y - 7], [x - 6 * step, y - 4]], legs === white ? fog[3] : legs, 4).line([[x + 1, y - 14], [x + 4 * step, y - 8], [x + 5 * step, y - 4]], legs, 4).rect(x - 6 * step - 2, y - 2, 6, 2, ink).rect(x + 5 * step - 2, y - 2, 7, 2, ink), ink);
    const l = part(p, (q) => q.poly([[x - 5, y - 32], [x + 5, y - 32], [x + 7, y - 13], [x - 8, y - 13]], coat[4]), ink); l.each((c, a) => (c === ink ? c : a < x - 3 ? coat[5] : a > x + 3 ? coat[2] : c)); p.put(l); p.rect(x - 6, y - 21, 12, 2, gold[4]);
    part(p, (q) => { q.oval(x + 1, y - 38, 5, 5, face).blob([[x - 5, y - 36], [x - 5, y - 43], [x + 1, y - 44], [x + 3, y - 42], [x - 2, y - 38], [x - 3, y - 33]], hair); if (hat) q.poly([[x - 6, y - 41], [x + 6, y - 42], [x + 4, y - 47], [x - 5, y - 47]], hat[4]).rect(x - 6, y - 42, 13, 2, hat[2]).line(smooth([[x - 3, y - 47], [x - 8, y - 51], [x - 12, y - 48]]), white, 2); }, ink);
    p.rect(x + 3, y - 39, 1, 2, ink).dot(x + 5, y - 35, rose[3]);
    for (const a of arms) part(p, (q) => q.line(a.map(([i, j]) => [x + i, y + j]), coat[4], 4).oval(x + a.at(-1)[0], y + a.at(-1)[1], 1.6, 1.6, face), ink);
  };
  // Shadows, and the pages on the far side of the litter.
  p.oval(130, 107, 128, 4, plum[3]);
  for (const x of [98, 170]) walker(x, 100, { coat: deep, hat: null, hair: tan, step: -1 });

  // The litter: two poles, a velvet bed with tassels, and what lies on it.
  part(p, (l) => l.rect(72, 68, 126, 3, gold[3]).rect(72, 68, 126, 1, gold[5]).oval(72, 69, 2, 2, gold[4]).oval(198, 69, 2, 2, gold[4]), ink);
  const bed = part(p, (l) => l.poly([[94, 54], [176, 54], [180, 70], [90, 70]], rose[3]).rect(90, 70, 90, 5, rose[2]), ink); bed.each((c, x, y) => (c === ink ? c : y < 57 ? rose[5] : c === rose[3] && Math.sin(x * 0.5) > 0.8 ? rose[2] : c)); p.put(bed); p.rect(90, 74, 91, 2, gold[4]); for (let x = 91; x < 181; x += 4) p.rect(x, 76, 2, 3, gold[4]).dot(x, 79, gold[2]);
  part(p, (l) => l.poly([[97, 43], [173, 43], [178, 59], [92, 59]], dark).rect(92, 59, 87, 4, deep[2]), ink); p.rect(98, 43, 75, 1, plum[5]).rect(92, 59, 87, 1, plum[4]);
  const rows = [[1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 2], [1.4, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1.6], [1.8, 1, 1, 1, 1, 1, 1, 1, 1, 2.2], [1.5, 1.5, 6, 1.5, 1.5]];
  rows.forEach((row, j) => { const y = 45 + j * 3.4, a = 99 - j * 1.15, n = (72 + j * 2.3) / 12; let at = 0; row.forEach((u, i) => { const x0 = Math.round(a + at * n), x1 = Math.round(a + (at + u) * n) - 1, c = j === 0 && i === 0 ? gold : u > 1 && u < 6 ? plum : fog; p.rect(x0, y, x1 - x0, 3, c[4]).rect(x0, y, x1 - x0, 1, c === fog ? white : c[6]).rect(x1 - 1, y + 1, 1, 2, c[2]); at += u; }); });
  // A crown over it, on four thin posts with a canopy.
  for (const x of [93, 177]) p.rect(x - 1, 27, 3, 30, ink).rect(x, 27, 1, 30, gold[4]);
  part(p, (l) => { l.poly([[88, 28], [98, 18], [172, 18], [182, 28]], plum[4]); for (let x = 88; x < 182; x += 10.5) l.oval(x + 5, 29, 4.6, 4, (x | 0) % 2 ? gold[4] : plum[4]); l.each((c, x, y) => (y < 28 ? (Math.floor((x - 135) / (6 + (y - 18) * 0.25) + 50) % 2 ? plum[3] : y < 20 ? plum[6] : plum[4]) : c)); }, ink);
  part(p, (l) => l.poly([[126, 17], [124, 6], [130, 11], [135, 3], [140, 11], [146, 6], [144, 17]], gold[4]).rect(125, 14, 20, 3, gold[3]), ink); p.rect(126, 13, 1, 3, gold[6]).oval(135, 15, 1, 1, rose[3]).dot(130, 15, white).dot(140, 15, white).dot(135, 5, white);

  // The near pages, with the pole on their shoulders.
  for (const x of [84, 186]) walker(x, 107, { coat: plum, hat: gold, face: x > 100 ? tan : skin, arms: [[[3, -30], [8, -26], [8, -36]]] });
  // Two trumpets go first.
  const horn = (x, y) => { part(p, (l) => l.line([[x, y], [x + 24, y - 7]], gold[4], 2.4).poly([[x + 23, y - 9], [x + 31, y - 14], [x + 33, y - 5], [x + 24, y - 5]], gold[5]), ink); part(p, (l) => l.poly([[x + 7, y], [x + 20, y - 4], [x + 20, y + 11], [x + 14, y + 8], [x + 8, y + 14]], plum[4]).poly([[x + 14, y], [x + 17, y + 3], [x + 14, y + 6], [x + 11, y + 3]], gold[4]), ink); };
  horn(216, 60); walker(212, 100, { coat: rose, hat: plum, face: tan, step: -1, arms: [[[2, -29], [10, -31], [13, -39]]] });
  horn(233, 69); walker(228, 109, { coat: gold, hat: plum, arms: [[[2, -29], [10, -30], [13, -39]]] });

  // The king, a little out of breath, and the page who has the end of his cloak.
  walker(12, 108, { coat: gold, hat: plum, face: tan, step: -1, arms: [[[3, -29], [9, -24], [14, -23]]] });
  const cape = part(p, (l) => l.blob([[44, 70], [52, 68], [56, 80], [57, 102], [44, 104], [34, 94], [24, 88], [25, 82], [36, 80]], plum[4]), ink); cape.each((c, x, y) => (c === ink ? c : cape.get(x, y + 1) === ink || cape.get(x, y + 2) === ink || cape.get(x, y + 3) === ink || cape.get(x, y + 4) === ink ? ((x * 3 + y) % 7 === 0 ? ink : white) : x > 50 ? plum[2] : x < 40 ? plum[5] : c)); p.put(cape);
  part(p, (l) => l.rect(47, 100, 6, 8, fog[3]).rect(57, 99, 6, 9, white).rect(47, 106, 8, 2, rose[3]).rect(57, 106, 8, 2, rose[3]), ink);
  const robe = part(p, (l) => l.blob([[47, 72], [56, 70], [63, 76], [66, 88], [65, 100], [47, 101], [46, 86]], rose[4]), ink); robe.each((c, x) => (c === ink ? c : x > 61 ? rose[2] : x < 51 ? rose[5] : c)); p.put(robe).rect(46, 88, 20, 3, gold[4]).rect(56, 74, 2, 26, white);
  part(p, (l) => l.blob([[44, 73], [50, 69], [60, 69], [65, 74], [60, 78], [48, 78]], white), ink); p.dots([[48, 74], [53, 76], [61, 75], [57, 72]], ink);
  part(p, (l) => l.oval(56, 61, 7, 7, skin).blob([[49, 60], [55, 63], [63, 63], [64, 70], [59, 77], [52, 74], [48, 67]], fog[4]), ink); p.rect(59, 59, 1, 2, ink).rect(64, 60, 2, 3, tan).line([[57, 57], [61, 57]], fog[3]).rect(60, 65, 3, 1, rose[3]).curve([[53, 67], [56, 72], [59, 74]], fog[2]).dot(52, 58, white).dot(51, 60, white);
  part(p, (l) => l.poly([[48, 55], [46, 45], [51, 50], [56, 43], [60, 50], [66, 46], [64, 56]], gold[4]).rect(48, 53, 16, 2, gold[2]), ink); p.dot(56, 45, white).dot(52, 53, rose[5]).dot(59, 53, white);
  part(p, (l) => l.line([[62, 78], [68, 84], [70, 76]], rose[4], 5).oval(70, 74, 2, 2, skin), ink);
  // Confetti, thrown with more goodwill than aim.
  for (let i = 0; i < 46; i++) { const x = Math.floor(hash(i, 1, 9, 9) * w), y = Math.floor(hash(i, 2, 9, 9) * 88); if (y > 40 && y < 82 && x > 40 && x < 200) continue; p.dots([[x, y], [x + 1, y + (i % 2)]], [white, rose[5], gold[5]][i % 3]); }
  return p;
};
