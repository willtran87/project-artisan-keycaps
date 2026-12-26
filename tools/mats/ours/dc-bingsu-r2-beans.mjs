// Our own: shaved ice with red beans, served as the mountain it looks like.
import { Pic, bands, hash, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A bowl of shaved ice as high as a mountain, with sweet red beans on top and two tiny skiers coming down.';

const { cos, floor, round, sin } = Math;
const mauve = shades('#816d78'), plum = shades('#564250'), night = shades('#362932'), ice = ['#8f82a0', '#b3a7c4', '#d3cae0', '#ebe5f3', '#faf7fd', '#ffffff'], ink = '#1f141d', bean = shades('#7a3442'), wood = shades('#9c7466'), cake = shades('#e6cfae'), mint = shades('#7f9f7c'), glow = '#f4cf96', scarf = '#d8596a';

/** One red bean, with a shine and its little white seam. */
const redbean = (p, x, y, t = 0) => part(p, (l) => l.oval(x, y, 3.4, 2.4, bean[3], t).oval(x - 0.6, y - 0.6, 2.4, 1.4, bean[4], t).dot(x - 1, y - 1, bean[6]).dot(x + 2, y + 1, bean[2]), ink);
/** A soft square of rice cake, rolled in bean flour. */
const cube = (p, x, y) => part(p, (l) => l.poly([[x - 5, y - 2], [x, y - 5], [x + 6, y - 3], [x + 1, y]], cake[6]).poly([[x - 5, y - 2], [x + 1, y], [x + 1, y + 5], [x - 5, y + 3]], cake[4]).poly([[x + 1, y], [x + 6, y - 3], [x + 6, y + 2], [x + 1, y + 5]], cake[3]).line([[x - 4, y - 1], [x, y]], cake[6]), ink);
/** Ice: a heap through these points, lit from the left, with flakes on it. `ridge(y)` is where the light side ends. */
function heap(p, points, ridge, seed) {
  const l = part(p, (l) => l.blob(points, ice[4]), ice[0]);
  l.each((c, x, y) => { if (c === ice[0]) return c; const d = x - ridge(y) + 3 * sin(y / 2.6) + 2 * sin(x / 3 + y); return d > 20 ? ice[1] : d > 9 ? ice[2] : d > 0 ? ice[3] : d < -26 ? ice[3] : c; });
  for (let i = 0; i < 60; i++) { const x = round(points[0][0] + hash(i, 1, seed, 3) * 130), y = round(18 + hash(i, 2, seed, 3) * 58), c = l.get(x, y), k = ice.indexOf(c); if (k > 1 && l.get(x + 5, y + 2) === c && l.get(x - 2, y) === c) l.line([[x, y], [x + 2, y + 1], [x + 4, y + 1]], ice[k - 1]); }
  p.put(l); return l;
}
/** A round bowl from the side, `r` wide at the rim, with a band painted round it. */
function bowl(p, x, y, r, high, c) {
  part(p, (l) => { const side = [[1, 0], [0.98, 0.25], [0.9, 0.5], [0.75, 0.75], [0.6, 0.9], [0.45, 1]]; l.rect(x - r * 0.4, y + high, r * 0.8, 4, c[2]).poly([...side.map(([a, b]) => [x - r * a, y + high * b]), ...side.reverse().map(([a, b]) => [x + r * a, y + high * b])], c[4]); l.each((k, i, j) => (k !== c[4] ? k : i < x - r * 0.72 ? c[5] : i < x - r * 0.6 ? c[6] : i > x + r * 0.62 ? c[2] : i > x + r * 0.3 ? c[3] : k)); l.rect(x - r, y, r * 2 + 1, 2, (i, j) => (l.has(i, j) ? ice[4] : null)).rect(x - r, y + round(high * 0.45), r * 2 + 1, 1, (i, j) => (l.has(i, j) ? ice[2] : null)); }, ink);
  for (let i = -3; i <= 3; i++) p.dots([[x + i * r * 0.22, y + high * 0.45 + 3], [x + i * r * 0.22 - 1, y + high * 0.45 + 4], [x + i * r * 0.22 + 1, y + high * 0.45 + 4], [x + i * r * 0.22, y + high * 0.45 + 5]], ice[2]);
}
/** A skier of a dozen dots, going down to the right (1) or left (-1). */
const skier = (p, x, y, look, c) => p.stamp(x, y, `
....hhh...
...ihhhi..
...iffsi..
..iccssii.
.icccccffi
.iccciiii.
.iipppi...
..ippppi..
.iippippi.
kkkkkkkkkkk`, { h: c, f: '#f0c4a4', c, s: glow, p: night[3], i: ink, k: ink }, { flip: look < 0 });

export default (w, h) => {
  // A dim room, boards on the wall.
  const p = new Pic(w, h, bands([night[2], night[3], night[4], plum[3]], (x, y) => y / 88, { soft: 0.6 }));
  for (let x = 10; x < w; x += 22) p.rect(x, 0, 1, 84, night[2]);
  // The window: it is snowing out there as well.
  part(p, (l) => { l.rect(134, 6, 50, 58, wood[2]).rect(134, 6, 50, 1, wood[4]).rect(137, 9, 44, 52, bands([night[1], plum[2], plum[3], plum[4]], (x, y) => (y - 9) / 52, { soft: 0.6 })); l.poly([[137, 48], [150, 39], [163, 48], [163, 61], [137, 61]], night[1]).poly([[137, 48], [150, 38], [164, 48], [164, 50], [150, 41], [137, 50]], ice[3]).rect(147, 51, 5, 5, glow).poly([[163, 54], [172, 47], [181, 53], [181, 61], [163, 61]], night[2]).poly([[163, 54], [172, 46], [181, 52], [181, 54], [172, 49], [163, 56]], ice[2]); for (let i = 0; i < 38; i++) l.dot(138 + floor(hash(i, 1, 3, 9) * 42), 10 + floor(hash(i, 2, 3, 9) * 48), i % 3 ? ice[2] : ice[5]); l.rect(158, 7, 3, 56, wood[2]).rect(137, 33, 44, 2, wood[2]).rect(137, 58, 44, 3, ice[4]); l.rect(130, 64, 58, 4, wood[3]).rect(130, 64, 58, 1, wood[5]); }, ink);
  // A paper lamp over the right side.
  p.rect(222, 0, 1, 8, ink);
  part(p, (l) => l.oval(222, 18, 13, 10, glow).each((c, x, y) => (x > 229 ? '#d9a878' : y % 4 === 0 ? '#e8bd88' : c)).rect(217, 7, 11, 2, night[1]).rect(217, 27, 11, 2, night[1]), ink);

  // The table, and the tray everything stands on.
  p.rect(0, 84, w, h, bands([mauve[4], mauve[4], mauve[3], mauve[2]], (x, y) => (y - 84) / 34, { soft: 0.6 })).rect(0, 84, w, 1, mauve[6]).rect(0, 83, w, 1, ink);
  for (const [x, y, n] of [[6, 90, 24], [130, 94, 30], [60, 112, 46], [170, 110, 38], [226, 91, 28]]) p.rect(x, y, n, 1, mauve[2]);
  part(p, (l) => l.rect(16, 104, 106, 5, wood[3]).rect(16, 104, 106, 1, wood[5]).rect(20, 109, 98, 2, wood[1]), ink);

  // The mountain.
  const hill = heap(p, [[18, 78], [24, 62], [36, 52], [44, 36], [56, 21], [68, 14], [80, 19], [88, 32], [100, 44], [110, 60], [118, 78]], (y) => 74 + (y - 14) * 0.32, 4);
  // Tracks down the light side, and those who made them.
  const track = smooth([[60, 32], [49, 40], [58, 47], [42, 55], [52, 62], [34, 70]]);
  p.line(track, ice[2]).line(track.map(([x, y]) => [x + 2, y + 1]), ice[1]);
  // Beans and rice cakes from the top down, and milk that runs between them.
  for (const [x, y0, y1] of [[63, 26, 38], [73, 28, 46], [83, 30, 41]]) part(p, (l) => l.line([[x, y0], [x + 1, y1]], ice[5], 3).oval(x + 1, y1, 2, 2.4, ice[5]), ice[1]);
  for (const [x, y, t] of [[58, 24, 0.4], [66, 27, 0], [75, 28, 0.6], [84, 28, -0.3], [62, 18, -0.4], [79, 21, 0.3], [71, 21, 0], [90, 36, 0.8], [77, 35, 0.2], [96, 44, 0.4], [88, 50, -0.4], [102, 53, 0.6], [80, 56, 0.2], [94, 60, 0], [106, 66, 0.5], [70, 45, 0.7]]) redbean(p, x, y, t);
  cube(p, 70, 13); cube(p, 88, 21); cube(p, 100, 66);
  part(p, (l) => l.poly([[64, 9], [55, 5], [53, 0], [62, 2]], mint[4]).poly([[66, 8], [69, 1], [77, 0], [73, 7]], mint[5]).line([[57, 2], [64, 8]], mint[2]).line([[67, 7], [74, 1]], mint[2]), ink);
  skier(p, 42, 41, 1, scarf); skier(p, 27, 60, -1, mint[3]);
  bowl(p, 68, 77, 55, 26, plum);
  p.line([[20, 77], [116, 77]], ice[3]);

  // Beans waiting in a dish, and three that did not.
  p.oval(150, 103, 24, 3, mauve[2]);
  part(p, (l) => l.oval(147, 90, 19, 4, bean[1]), ink);
  for (const [x, y, t] of [[136, 88, 0], [143, 86, 0.4], [151, 86, -0.3], [158, 88, 0.3], [147, 83, 0], [140, 90, 0.2], [148, 90, 0], [155, 91, -0.4]]) redbean(p, x, y, t);
  bowl(p, 147, 91, 21, 9, mauve);
  redbean(p, 178, 104, 0.3); redbean(p, 186, 109, -0.4); redbean(p, 129, 111, 0.2);

  // A second helping in a glass on a foot, with somebody's spoon in it.
  p.oval(218, 107, 24, 3, mauve[2]);
  part(p, (l) => l.line([[232, 58], [250, 34]], ice[2], 3).oval(251, 32, 3, 5, ice[3], 0.6).line([[232, 57], [248, 35]], ice[4]), ink);
  heap(p, [[194, 70], [198, 58], [208, 46], [217, 42], [226, 47], [235, 57], [240, 70], [217, 76]], (y) => 220 + (y - 40) * 0.2, 7);
  for (const [x, y, t] of [[211, 47, 0.3], [219, 45, 0], [226, 51, 0.6], [214, 54, -0.3], [222, 57, 0.2], [231, 61, 0.5], [206, 56, -0.6]]) redbean(p, x, y, t);
  cube(p, 217, 40);
  part(p, (l) => { l.poly([[192, 67], [242, 67], [236, 83], [226, 91], [208, 91], [198, 83]], ice[3]).rect(214, 91, 7, 11, ice[2]).oval(217, 103, 14, 2.4, ice[3]); l.each((c, x, y) => (y > 76 && y < 82 ? (x > 230 ? bean[2] : bean[3]) : x < 199 + (y - 67) * 0.4 ? ice[5] : x > 232 - (y - 67) * 0.4 ? ice[1] : y >= 82 && y < 91 ? ice[2] : c)); for (const x of [204, 211, 218, 225, 231]) l.line([[x, 69], [217 + (x - 217) * 0.62, 90]], ice[1]); l.rect(192, 67, 51, 1, ice[5]); }, ink);
  return p;
};
