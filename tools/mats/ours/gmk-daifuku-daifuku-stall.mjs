// Our own: a daifuku stall seen from behind the counter, with the customers just tall enough to look.
import { Pic, bands, hash, mix, shades } from '../kit.mjs';
import { part, petals } from '../bits.mjs';

export const shows = 'The view from inside a sweet stall: strawberry daifuku on the counter, two children and a dog looking in.';

const { floor, round, sin, cos, PI, hypot, max } = Math;
const pink = shades('#e6a8ab'), dusty = shades('#ca9497'), plum = shades('#865559'), pale = '#f7c2c5', rice = '#fdf1ee', soft = '#f6dcd9', ink = '#4a2630', berry = shades('#d8434f'), bean = shades('#6e3440'), wood = shades('#b98468'), leaf = shades('#87a86c'), skin = shades('#eab594'), white = '#fffaf6', straw = shades('#dcb47c');

/** A daifuku, `r` half its width, sitting on (x, foot). It is soft, so it sags a little. */
const mochi = (p, x, foot, r, tone = [white, rice, soft, dusty[5]]) => part(p, (l) => {
  l.blob([[x - r, foot - r * 0.34], [x - r * 0.82, foot - r * 0.96], [x - r * 0.3, foot - r * 1.32], [x + r * 0.3, foot - r * 1.32], [x + r * 0.82, foot - r * 0.96], [x + r, foot - r * 0.34], [x + r * 0.78, foot], [x - r * 0.78, foot]], (i, j) => { const d = hypot((i - x) / r + 0.36, (j - foot + r * 0.9) / r); return d < 0.4 ? tone[0] : d < 0.92 ? tone[1] : d < 1.22 ? tone[2] : tone[3]; });
  l.curve([[x - r * 0.62, foot - r * 0.7], [x - r * 0.4, foot - r * 1.02], [x - r * 0.08, foot - r * 1.12]], '#ffffff', r > 11 ? 2 : 1);
}, ink);
/** One cut through: rice dough, bean paste, and the strawberry whole in the middle. */
const cut = (p, x, foot, r) => {
  mochi(p, x + r * 0.2, foot, r);
  const at = (k, up = 0) => [[-1, -0.38], [-0.82, -0.98], [-0.3, -1.3], [0.3, -1.3], [0.82, -0.98], [1, -0.38], [0.76, -0.02], [-0.76, -0.02]].map(([a, b]) => [x + a * r * k, foot - r * 0.66 + (b + 0.66) * r * k + up]);
  part(p, (l) => l.blob(at(1), rice).blob(at(0.86), soft).blob(at(0.8), bean[3]).each((c, i, j) => (c === bean[3] && i < x - r * 0.3 && j < foot - r * 0.7 ? bean[4] : c)), ink);
  const heart = (k) => [[0, -1.02], [0.34, -0.8], [0.5, -0.46], [0.34, -0.16], [0, -0.1], [-0.34, -0.16], [-0.5, -0.46], [-0.34, -0.8]].map(([a, b]) => [x + a * r * k, foot - r * 0.52 + (b + 0.52) * r * k]);
  p.blob(heart(1.06), berry[2]).blob(heart(0.98), berry[4]).blob(heart(0.66), berry[6]).blob(heart(0.42), white);
  for (let i = 0; i < 8; i++) { const a = i * PI / 4 + 0.4; p.line([[x + r * 0.2 * cos(a), foot - r * 0.52 + r * 0.24 * sin(a)], [x + r * 0.33 * cos(a), foot - r * 0.52 + r * 0.38 * sin(a)]], white); }
};
/** A strawberry lying about. */
const fruit = (p, x, y, r) => { part(p, (l) => l.blob([[x - r, y - r * 0.5], [x, y - r * 0.86], [x + r, y - r * 0.5], [x + r * 0.62, y + r * 0.5], [x, y + r * 1.15], [x - r * 0.62, y + r * 0.5]], berry[4]).each((c, i) => (i > x + r * 0.4 ? berry[3] : c)), ink); for (const [a, b] of [[-0.45, -0.1], [0.05, 0.1], [0.45, -0.15], [-0.15, 0.55], [0.25, 0.6]]) p.dot(x + a * r, y + b * r, straw[6]); part(p, (l) => l.line([[x - r * 0.7, y - r * 0.7], [x, y - r * 0.9], [x + r * 0.7, y - r * 0.7]], leaf[4], 2).dot(x, y - r * 1.2, leaf[3]), null); };

export default (w, h) => {
  const p = new Pic(w, h, bands([pale, '#fad3d2', '#fce3dc', rice], (x, y) => (y - 14) / 56, { soft: 0.6 }));
  // The lane outside: hills, roofs, lanterns, and cherry trees.
  for (const [x, r] of [[20, 40], [90, 46], [170, 50], [244, 42]]) p.oval(x, 78, r, 30, '#f3c4c4');
  for (const [x, y, n, c] of [[-8, 44, 52, dusty], [38, 52, 40, plum], [186, 50, 40, plum], [220, 42, 52, dusty]]) { p.rect(x + 4, y + 8, n - 8, 40, mix(c[5], rice, 0.35)).poly([[x - 3, y + 9], [x + 6, y], [x + n - 6, y], [x + n + 3, y + 9]], mix(c[3], pale, 0.35)).rect(x + 8, y + 14, 9, 12, '#ffe9b8').rect(x + n - 18, y + 14, 9, 12, '#ffe9b8').rect(x + 12, y + 14, 1, 12, c[4]).rect(x + n - 14, y + 14, 1, 12, c[4]); }
  p.rect(0, 70, w, 20, '#f8dcd2').rect(0, 70, w, 1, dusty[5]);
  for (const [x, y] of [[96, 76], [174, 70]]) { p.curve([[x, y], [x + 1, y - 16], [x - 3, y - 26]], plum[3], [4, 3]).line([[x, y - 14], [x + 8, y - 24]], plum[3], 2); for (const [a, b, r, c] of [[-10, -28, 9, pink[4]], [4, -34, 11, pink[4]], [14, -26, 8, pink[4]], [-12, -31, 7, pink[5]], [2, -38, 8, pink[5]], [13, -29, 5, pink[5]], [-14, -33, 3, rice], [0, -41, 4, rice]]) p.oval(x + a, y + b, r, r * 0.72, c); }
  petals(p, 22, [rice, pink[4]], 6, (x, y) => y > 24 && y < 70);

  // The customers. The first can only just see, the second has made up their mind, the third is a dog.
  part(p, (l) => l.oval(46, 66, 13, 13, skin[4]).blob([[32, 68], [31, 56], [38, 49], [47, 47], [56, 50], [61, 57], [60, 68], [57, 60], [47, 57], [36, 60]], plum[1]).rect(33, 62, 3, 9, plum[1]).rect(57, 62, 3, 9, plum[1]), ink);
  p.oval(41, 66, 1.6, 2.4, ink).oval(51, 66, 1.6, 2.4, ink).dot(40, 65, white).dot(50, 65, white).oval(37, 70, 2, 1, pink[4]).oval(55, 70, 2, 1, pink[4]).line([[39, 60], [42, 60]], plum[1]).line([[50, 60], [53, 60]], plum[1]);
  part(p, (l) => l.blob([[134, 80], [136, 70], [144, 67], [156, 67], [163, 71], [165, 80]], berry[5]).rect(147, 64, 5, 5, skin[3]), ink);
  part(p, (l) => l.oval(149, 53, 12, 12.5, skin[4]).blob([[135, 60], [134, 45], [141, 38], [151, 36], [160, 40], [164, 48], [163, 60], [159, 50], [150, 46], [139, 50]], '#5e3a36').oval(133, 47, 4, 6, '#5e3a36', 0.4).oval(165, 47, 4, 6, '#5e3a36', -0.4).rect(136, 44, 2, 3, berry[4]).rect(161, 44, 2, 3, berry[4]), ink);
  p.oval(144, 54, 1.4, 2, ink).oval(154, 54, 1.4, 2, ink).dot(143, 53, white).dot(153, 53, white).oval(140, 58, 2, 1, pink[4]).oval(158, 58, 2, 1, pink[4]).rect(147, 59, 5, 1, ink).rect(147, 60, 5, 2, berry[3]).rect(148, 62, 3, 1, ink);
  part(p, (l) => l.poly([[201, 60], [203, 42], [213, 52]], straw[3]).poly([[219, 52], [229, 42], [231, 60]], straw[3]).blob([[200, 66], [202, 56], [209, 50], [223, 50], [230, 56], [232, 66], [230, 80], [202, 80]], straw[4]).blob([[206, 78], [204, 68], [210, 64], [213, 60], [219, 60], [222, 64], [228, 68], [226, 78]], white), ink);
  p.poly([[204, 55], [205, 47], [209, 52]], pink[4]).poly([[223, 52], [227, 47], [228, 55]], pink[4]).oval(209, 60, 1.4, 1.8, ink).oval(223, 60, 1.4, 1.8, ink).dot(208, 59, white).dot(222, 59, white).rect(207, 55, 4, 1, white).rect(221, 55, 4, 1, white).rect(213, 65, 6, 3, ink).rect(215, 68, 2, 2, ink);
  part(p, (l) => l.rect(212, 70, 8, 8, berry[5]).rect(215, 70, 1, 6, berry[3]), ink);

  // The counter.
  p.rect(0, 76, w, 40, bands([wood[5], wood[5], wood[4]], (x, y) => (y - 76) / 38, { soft: 0.6 })).rect(0, 75, w, 1, ink).rect(0, 76, w, 1, wood[6]);
  for (const y of [83, 94, 106]) p.rect(0, y, w, 1, wood[3]); for (const [x, y, n] of [[84, 79, 24], [170, 80, 26], [6, 88, 20], [150, 98, 22], [82, 89, 16], [236, 88, 20], [90, 111, 30], [180, 112, 18]]) p.rect(x, y, n, 1, wood[4]);
  // Fingers over its edge, and two paws.
  for (const x of [28, 60]) part(p, (l) => l.rect(x, 73, 9, 6, skin[4]).rect(x + 2, 75, 1, 4, skin[2]).rect(x + 5, 75, 1, 4, skin[2]), ink);
  for (const x of [197, 226]) part(p, (l) => l.rect(x, 74, 9, 6, white).rect(x + 2, 77, 1, 3, dusty[4]).rect(x + 6, 77, 1, 3, dusty[4]), ink);

  // A lacquer tray of six, white and pink by turns.
  const rosy = [white, pale, pink[4], dusty[4]];
  p.oval(44, 111, 46, 3, wood[2]);
  part(p, (l) => l.poly([[10, 88], [78, 88], [86, 108], [2, 108]], plum[2]).poly([[13, 90], [75, 90], [81, 106], [7, 106]], plum[3]).rect(2, 108, 85, 3, plum[1]).rect(2, 108, 85, 1, plum[4]), ink);
  for (const [i, x] of [22, 44, 66].entries()) mochi(p, x, 97, 10, i % 2 ? undefined : rosy);
  for (const [i, x] of [16, 44, 72].entries()) mochi(p, x, 107, 12, i % 2 ? rosy : undefined);

  // The one that is cut, on paper, so that you see what is in it.
  part(p, (l) => l.poly([[96, 98], [158, 96], [166, 112], [92, 113]], white).poly([[92, 112], [166, 111], [166, 113], [92, 114]], soft), ink);
  cut(p, 114, 109, 17); mochi(p, 148, 108, 14, rosy);

  // Strawberries in a basket, and a stand with a pile.
  part(p, (l) => l.oval(192, 94, 19, 5, straw[2]), ink);
  for (const [x, y] of [[180, 91], [190, 88], [201, 90], [185, 95], [196, 95], [206, 95]]) fruit(p, x, y, 5);
  part(p, (l) => l.poly([[172, 96], [212, 96], [207, 110], [177, 110]], (x, y) => ((floor(x / 4) + floor((y - 96) / 3)) % 2 ? straw[4] : straw[3])).rect(171, 95, 42, 2, straw[5]), ink);
  part(p, (l) => l.rect(216, 101, 42, 3, wood[3]).rect(216, 101, 42, 1, wood[6]).rect(222, 104, 5, 8, wood[2]).rect(247, 104, 5, 8, wood[2]), ink);
  for (const [x, y, t] of [[226, 101, 0], [239, 101, 1], [251, 101, 0], [232, 92, 1], [245, 92, 0], [239, 83, 1]]) mochi(p, x, y, 7, t ? rosy : undefined);

  // The curtain, with the light behind it, and the beam it hangs from.
  for (let i = 0; i < 6; i++) { const x = 3 + i * 43; part(p, (l) => { for (let a = 0; a < 40; a++) l.rect(x + a, 5, 1, 19 + round(1.4 * sin(a / 6 + i * 2)), a % 13 < 2 ? dusty[3] : dusty[4]); l.oval(x + 19.5, 14, 7, 6.6, rice).oval(x + 19.5, 14, 5.4, 5, dusty[4]).blob([[x + 16, 13], [x + 19.5, 11.6], [x + 23, 13], [x + 19.5, 18.4]], rice); }, ink); }
  part(p, (l) => l.rect(0, 0, w, 5, wood[3]).rect(0, 0, w, 1, wood[5]).rect(0, 4, w, 1, wood[1]), ink);
  return p;
};
