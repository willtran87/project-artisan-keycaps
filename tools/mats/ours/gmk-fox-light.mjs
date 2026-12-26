// Our own: a fox in the middle of its jump, and the mouse it has misjudged.
import { Pic, bands, hash, mix, shades, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'A fox pouncing on a burrow in a frosty birch wood, while the mouse looks on from a tree stump.';

const sage = shades('#c3d1c7'), ink = '#152927', fur = ['#4a2a1c', '#6b3c25', '#8a4f30', '#a9623a', '#c67d4d', '#dc9d6c'], moss = shades('#51625d'), white = '#f3f4ea', dim = '#cfd3c4', frost = '#e6ece4', berry = '#b5483a';
const { cos, sin } = Math;
const on = (l, draw) => { const t = l.layer(); draw(t); return l.put(t, 0, 0, { only: (x, y) => l.has(x, y) }); };

/** A birch: pale bark, lit from the left, with dark lips across it. */
function birch(p, x, foot, wide, seed, [bark, side, mark], edge) {
  part(p, (l) => {
    l.poly([[x - wide / 2, -2], [x + wide / 2, -2], [x + wide / 2 + 1, foot - 6], [x + wide / 2 + 4, foot], [x - wide / 2 - 4, foot], [x - wide / 2 - 1, foot - 6]], (u) => (u > x + wide * 0.15 ? side : bark));
    on(l, (t) => { for (let i = 0, y = 4 + seed * 3; y < foot; i++, y += 7 + hash(i, seed, 2, 2) * 9) { const s = hash(i, seed, 3, 2) > 0.5 ? 1 : -1, n = wide * (0.35 + 0.4 * hash(i, seed, 4, 2)); t.rect(s > 0 ? x + wide / 2 + 1 - n : x - wide / 2 - 1, y, n + 1, 1, mark).rect(s > 0 ? x + wide / 2 + 3 - n : x - wide / 2 - 1, y + 1, n - 1, wide > 9 ? 1 : 0, mark); } t.poly([[x - wide / 2 - 5, foot], [x - wide / 2, foot - 9], [x, foot - 3], [x + wide / 2, foot - 8], [x + wide / 2 + 5, foot]], mark); });
  }, edge);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([frost, sage[5], sage[5], sage[4]], (x, y) => y / 86, { soft: 0.6 }));
  // Trunks in the mist, three rows of them.
  for (let i = 0; i < 30; i++) { const x = i * 9 + hash(i, 1, 5, 5) * 6; p.rect(x, 0, 2 + (i % 2), 84, '#d3ded5'); }
  for (let i = 0; i < 13; i++) { const x = i * 21 + hash(i, 2, 5, 5) * 9; birch(p, x, 84, 5, i + 1, ['#bccbc1', '#b0c0b6', '#9bada3']); }
  // Undergrowth, then the clearing.
  for (let x = 0; x < w; x += 6) p.oval(x, 86, 6, 5 + hash(x, 1, 7, 5) * 6, x % 4 ? '#a7b9ae' : '#9bada3');
  p.rect(0, 84, w, 40, bands([frost, white, frost, sage[5]], (x, y) => (y - 84) / 31, { soft: 0.6 }));
  for (let x = 0; x < w; x++) if (hash(x >> 2, 3, 3, 3) > 0.4) p.dot(x, 83, frost);
  for (let i = 0; i < 9; i++) p.curve([[i * 31 - 9, 98 + (i * 7) % 13], [i * 31 + 4, 97 + (i * 7) % 13], [i * 31 + 17, 99 + (i * 7) % 13]], sage[4]);

  // Dry grass with frost on its heads.
  const tuft = (x, y, n, k) => { for (let i = 0; i < n; i++) { const b = (i - n / 2) * 2.4, t = k * (0.6 + 0.4 * hash(i, x, 1, 1)); p.curve([[x + i, y], [x + i + b * 0.3, y - t * 0.6], [x + i + b, y - t]], i % 2 ? moss[4] : moss[3]).rect(x + i + b - 1, y - t - 2, 2, 3, i % 2 ? fur[4] : white); } };
  tuft(52, 92, 6, 20); tuft(118, 90, 5, 15); tuft(222, 90, 4, 14); tuft(152, 91, 4, 12);

  // The near birches.
  birch(p, 14, 104, 15, 1, [white, dim, ink], ink); birch(p, 243, 99, 12, 4, [white, dim, ink], ink); birch(p, 37, 94, 9, 7, [white, dim, moss[2]], moss[1]);

  // Its shadow, a long way down.
  p.oval(130, 107, 44, 4, sage[3]);
  // The burrow it means to hit.
  part(p, (l) => l.blob([[180, 108], [186, 98], [198, 94], [212, 97], [220, 108]], sage[4]).rim(() => white), moss[1]); part(p, (l) => l.oval(199, 105, 8, 6, ink), moss[2]); p.rect(182, 109, 38, 1, sage[3]);

  // The far legs.
  part(p, (l) => l.line(smooth([[96, 56], [84, 70], [72, 76], [60, 88]]), fur[1], [14, 9, 6, 5]).line([[66, 81], [58, 91], [53, 92]], ink, 5), ink);
  part(p, (l) => l.line(smooth([[164, 56], [176, 72], [186, 82]]), fur[1], [10, 7, 5]).line([[180, 76], [188, 85], [191, 89]], ink, 5), ink);
  // The tail.
  const tail = part(p, (l) => l.line(smooth([[92, 50], [80, 38], [62, 30], [44, 32], [30, 44]]), fur[4], [7, 14, 19, 17, 3]), ink);
  tail.each((c, x, y) => (c === ink ? c : x + (y - 36) * 0.6 < 43 + (y % 4 > 1 ? 2 : 0) ? (y > 38 ? dim : white) : y > 36 + (x - 60) * 0.35 ? fur[2] : y < 27 + (x > 70 ? (x - 70) * 0.7 : 0) ? fur[5] : c)); p.put(tail);

  // Its body in one bow, and white underneath.
  part(p, (l) => {
    l.line(smooth([[92, 54], [108, 40], [130, 34], [150, 38], [166, 48]]), fur[4], [25, 25, 23, 26, 21]);
    on(l, (t) => t.blob([[76, 70], [96, 56], [112, 44], [132, 39], [150, 44], [160, 66], [120, 74]], fur[2]).blob([[98, 60], [114, 48], [132, 43], [148, 48], [160, 66], [130, 66]], white).curve([[90, 44], [106, 31], [130, 24], [150, 27]], fur[5], 2));
  }, ink);
  // The near legs, with dark stockings.
  part(p, (l) => { l.line(smooth([[94, 57], [90, 72], [78, 80], [68, 94]]), fur[4], [22, 13, 7, 5]).line([[74, 85], [67, 96], [62, 97]], ink, 5); on(l, (t) => t.line(smooth([[104, 62], [96, 76], [82, 84]]), fur[2], [8, 5, 2])); }, ink);
  part(p, (l) => l.line(smooth([[156, 54], [164, 70], [174, 82]]), fur[4], [15, 8, 5]).line([[168, 75], [176, 85], [180, 89]], ink, 5), ink);
  p.blob([[84, 46], [98, 42], [103, 54], [96, 66], [85, 64], [82, 54]], (x, y) => (tail.has(x, y) && x < 84 ? null : fur[4])).blob([[148, 46], [158, 44], [162, 54], [156, 58], [150, 54]], fur[4]);

  // The head, nose first.
  const turn = 0.72, at = (a, b) => [178 + a * cos(turn) - b * sin(turn), 54 + a * sin(turn) + b * cos(turn)], pts = (list) => list.map(([a, b]) => at(a * 1.12, b * 1.12));
  part(p, (l) => l.poly(pts([[-3, -8], [3, -22], [8, -6]]), fur[2]), ink);
  part(p, (l) => {
    l.poly(pts([[-13, -4], [-11, -23], [1, -9]]), fur[4]).poly(smooth(pts([[-14, -4], [-8, -10], [2, -11], [10, -6], [21, -1], [22, 3], [16, 6], [5, 10], [-6, 11], [-13, 6]]), true, 6), fur[4]);
    on(l, (t) => t.poly(smooth(pts([[24, 2], [12, 1], [5, 1], [0, 5], [-12, 9], [-4, 16], [10, 12], [24, 7]]), true, 6), white).poly(pts([[-9, -8], [-9, -18], [-3, -10]]), ink).line(pts([[-2, -10], [8, -6], [18, -2]]), fur[5], 2));
  }, ink);
  const [ex, ey] = at(6, -3); p.oval(ex, ey, 1.6, 1.6, ink).dot(ex - 1, ey - 1, white); p.oval(...at(24.4, 1), 2.4, 2.4, ink).line(pts([[21, 5], [13, 5], [9, 3]]), ink);

  // Frost knocked loose, and the last few leaves.
  for (const [x, y] of [[56, 101], [62, 104], [50, 105], [68, 101], [46, 100]]) p.rect(x, y, 2, 1, moss[4]);
  for (const [x, y, c] of [[70, 12, 3], [110, 10, 4], [168, 18, 2], [206, 30, 4], [222, 56, 3], [150, 78, 4], [30, 70, 3], [196, 8, 3], [92, 96, 4], [138, 98, 2]]) p.dots([[x, y], [x + 1, y - 1], [x + 1, y], [x + 2, y - 1], [x + 2, y], [x + 3, y - 2], [x - 1, y + 1]], fur[c]);

  // The mouse on its stump. It has a berry, and time.
  part(p, (l) => l.poly([[222, 90], [252, 90], [254, 106], [258, 110], [216, 110], [221, 106]], fur[2]).each((c, x) => (x < 229 ? fur[3] : x > 245 ? fur[1] : (x % 6 === 0 ? fur[1] : c))).oval(237, 90, 15, 4, fur[4]).ring(237, 90, 9, 2, fur[3]).ring(237, 90, 4, 1, fur[2]), ink);
  p.line(smooth([[246, 87], [254, 88], [256, 80], [252, 76]]), ink, 3).line(smooth([[246, 87], [254, 88], [256, 80], [252, 76]]), fur[5]);
  part(p, (l) => { l.blob([[230, 88], [229, 80], [234, 74], [242, 75], [248, 82], [248, 89]], moss[4]).oval(238, 65, 5, 5, moss[4]).oval(229, 64, 4, 4, moss[3]).blob([[221, 74], [226, 68], [234, 66], [240, 70], [240, 76], [234, 80], [226, 78]], moss[4]); on(l, (t) => t.oval(238, 65, 3, 3, '#d9a58c').blob([[228, 92], [229, 82], [234, 80], [237, 86], [236, 92]], white)); }, ink);
  p.rect(227, 71, 2, 3, ink).rect(219, 73, 2, 2, berry).line([[222, 76], [226, 77]], ink); part(p, (l) => l.oval(226, 83, 3, 3, berry), ink); p.dot(225, 82, white).rect(228, 81, 4, 2, moss[5]);
  return p;
};
