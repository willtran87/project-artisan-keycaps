// Our own: two cranes in ink under a weeping cherry. One dances, the other has seen it before.
import { Pic, smooth } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'Two cranes in black ink, one dancing and one looking on, beside a weeping cherry in red flower.';

const paper = '#efedf0', wash = ['#1f1d1e', '#454346', '#777479', '#a5a2a8', '#c6c3c9', '#dad7dd'], ink = wash[0], red = '#b8323a', rose = '#d9786f', pale = '#ecb9b2', wine = '#7c2029', white = '#fbfafb';

/** A hill in one wet stroke: dark along its top, thinning to nothing further down. */
function ridge(p, tops, tones, deep) {
  const line = smooth(tops, false, 90), top = new Map(line.map(([x, y]) => [Math.round(x), Math.round(y)]));
  for (let x = 0; x < p.w; x++) {
    const y0 = top.get(x) ?? top.get(x + 1); if (y0 === undefined) continue;
    for (let y = y0; y < y0 + deep; y++) { const t = ((y - y0) / deep) * tones.length, k = Math.floor(t), f = t - k; const c = f > 0.72 && (x + y) % 2 ? tones[k + 1] : tones[k]; if (c) p.dot(x, y, c); }
  }
}
/** Cherry flowers for a twig: whole, half open, a bud. */
const BLOOM = [`
.a.a.
aabaa
.bcb.
aabaa
.a.a.`, `
.aa.
aaba
abca
.aa.`, `
aa
ab`];

export default (w, h) => {
  const p = new Pic(w, h, paper);
  // Mountains, each a stroke of thinner ink than the one before it.
  ridge(p, [[-6, 34], [20, 22], [38, 8], [52, 14], [74, 32], [104, 40], [140, 36], [168, 24], [190, 30], [230, 44], [266, 40]], [wash[4], wash[5]], 26);
  ridge(p, [[-6, 50], [14, 42], [30, 46], [60, 58], [96, 62], [130, 60], [160, 50], [186, 46], [214, 56], [266, 60]], [wash[3], wash[4], wash[5]], 26);
  // Firs on the near ridge, as dabs.
  for (const x of [4, 9, 13, 19, 24, 172, 178, 183, 189, 196]) { const y = x < 50 ? 43 + Math.abs(x - 14) * 0.25 : 47 + Math.abs(x - 184) * 0.15; p.poly([[x + 0.5, y - 9], [x + 3, y + 3], [x - 2, y + 3]], wash[2]); }

  // Shallow water: long level strokes that run dry at the end.
  for (const [x, y, n, c] of [[0, 88, 40, 4], [74, 87, 44, 4], [170, 88, 70, 4], [10, 95, 66, 3], [116, 94, 60, 4], [200, 96, 60, 3], [0, 103, 50, 4], [88, 102, 34, 3], [170, 104, 76, 4], [30, 110, 90, 3], [146, 111, 60, 3], [226, 110, 34, 4]]) { p.rect(x, y, n, 2, wash[c]); for (let i = 0; i < 14; i++) p.dot(x + n + i, y + (i % 2), i % 3 ? wash[c] : null).dot(x - i, y + 1 - (i % 2), i % 3 ? wash[c] : null); }

  // The dancer. A wing is a fan of quills, white at the tip and black near the body, with the arm laid over them.
  const wing = ([sx, sy], [wx, wy], from, to, last, long, tone, arm) => {
    const quill = (x, y, a, n, c, edge, wide) => part(p, (l) => l.line([[x, y], [x + n * 0.7 * Math.cos(a), y + n * 0.7 * Math.sin(a)], [x + n * Math.cos(a), y + n * Math.sin(a)]], c, wide), edge);
    for (let i = 5; i >= 0; i--) { const t = i / 5; quill(wx + (sx - wx) * t * 0.85, wy + (sy - wy) * t * 0.85, to + (last - to) * t, long * (0.86 - t * 0.2), i ? wash[tone] : arm, i ? wash[tone + 2] : ink, [5, 6, 2]); }
    for (let i = 4; i >= 0; i--) quill(wx + i * 0.8, wy + i * 0.8, from + (to - from) * (i / 4), long * (1 - i * 0.05), arm, ink, [4, 6, 1.6]);
    part(p, (l) => l.line([[sx, sy], [wx + (sx - wx) * 0.45 - 1, wy + (sy - wy) * 0.45 - 2], [wx, wy]], arm, [13, 10, 6]), ink);
    for (const t of [0.2, 0.4, 0.6, 0.8]) p.curve([[wx + (sx - wx) * t + 3, wy + (sy - wy) * t - 3], [wx + (sx - wx) * t - 1, wy + (sy - wy) * t], [wx + (sx - wx) * t - 1, wy + (sy - wy) * t + 4]], wash[4]);
  };
  wing([74, 58], [58, 28], -1.7, -3, -3.7, 27, 1, wash[5]);
  wing([67, 66], [37, 40], -2.5, -3.6, -4.2, 33, 0, white);
  p.line([[63, 78], [66, 90], [62, 105]], ink, 2).line([[62, 105], [69, 106]], ink).line([[62, 105], [57, 106]], ink);
  p.line([[60, 78], [52, 88], [58, 97]], ink, 2).line([[58, 97], [62, 99]], ink);
  part(p, (l) => l.blob([[78, 60], [73, 74], [62, 82], [50, 84], [40, 82], [50, 74], [58, 66], [68, 60]], white).line(smooth([[72, 67], [80, 58], [80, 47], [85, 37]]), white, [11, 6, 4]).oval(86, 34, 4, 3, white), ink);
  p.poly([[40, 81], [50, 76], [56, 80], [50, 86], [38, 91], [42, 86], [34, 86]], ink).curve([[54, 78], [62, 78], [70, 70]], wash[4]).curve([[58, 73], [65, 73], [70, 66]], wash[4]);
  p.line(smooth([[78, 60], [82, 53], [81, 46], [86, 37]]), ink, [1, 3, 3]);
  p.line([[89, 34], [101, 27]], ink, [3, 2, 1]).line([[90, 33], [96, 30]], wash[3]).rect(83, 30, 5, 2, red).dot(87, 33, ink);

  // The one looking on, on one leg.
  p.line([[150, 82], [149, 108]], ink, 2).line([[149, 108], [143, 109]], ink).line([[149, 108], [154, 109]], ink).line([[153, 82], [160, 90], [152, 93]], ink, 1.6);
  part(p, (l) => l.blob([[136, 66], [146, 61], [158, 64], [170, 74], [174, 82], [160, 85], [146, 84], [137, 77]], white).line(smooth([[141, 71], [132, 62], [131, 52], [136, 43], [133, 34]]), white, [12, 7, 4, 4]).oval(132, 32, 4, 3, white), ink);
  p.poly([[158, 70], [168, 74], [178, 86], [174, 86], [176, 94], [170, 88], [168, 94], [163, 86], [154, 84], [160, 80]], ink);
  for (const [a, b] of [[[146, 68], [156, 74]], [[145, 73], [154, 78]], [[150, 65], [160, 70]]]) p.curve([a, [(a[0] + b[0]) / 2, a[1] + 4], b], wash[4]);
  p.line(smooth([[133, 62], [131, 54], [135, 45], [133, 37]]), ink, [2, 3, 3]);
  p.line([[129, 33], [115, 35]], ink, [3, 2, 1]).line([[127, 32], [121, 33]], wash[3]).rect(130, 28, 5, 2, red).dot(130, 31, ink);

  // The weeping cherry: an old trunk off the edge, and long thin twigs.
  part(p, (l) => l.line(smooth([[250, 122], [244, 96], [250, 72], [240, 46], [246, 20], [238, -6]]), wash[1], [22, 17, 14, 12, 9]).line(smooth([[242, 44], [226, 26], [204, 14], [178, 7], [158, 6]]), wash[1], [8, 5, 3, 1]), ink);
  for (const [a, b, c] of [[[243, 112], [238, 94], [243, 76]], [[247, 104], [245, 90], [250, 72]], [[244, 60], [236, 44], [241, 26]], [[250, 58], [246, 42], [250, 24]]]) p.curve([a, b, c], wash[2], [2, 1]);
  p.oval(246, 82, 3, 4, ink);
  const strand = (x, y, n, lean, i) => {
    const pts = smooth([[x + lean, y - 2], [x, y + n * 0.12], [x - lean * 0.6, y + n * 0.5], [x - lean, y + n]]);
    p.line(pts, wash[1]);
    let gone = 9;
    pts.forEach(([a, b], k) => {
      const t = k / pts.length; gone += Math.hypot(a - (pts[k - 1]?.[0] ?? a), b - (pts[k - 1]?.[1] ?? b));
      if (gone < 5.5 + t * 2) return; gone = 0;
      const v = (k * 5 + i * 3) % 4, c = v === 1 ? [rose, red, wine] : v === 3 ? [pale, rose, red] : [red, wine, pale], big = t < 0.6 ? 0 : t < 0.86 ? 1 : 2, side = k % 2 ? -3 : -1;
      p.stamp(Math.round(a) + side, Math.round(b) - 2, BLOOM[big], { a: c[0], b: c[1], c: c[2] });
    });
  };
  [[160, 5, 20, 7], [172, 5, 40, 7], [183, 7, 64, 8], [194, 9, 48, 6], [205, 12, 80, 8], [215, 16, 54, 5], [225, 20, 74, 6], [234, 26, 48, 4], [254, 2, 66, -4], [212, -6, 34, 5], [190, -6, 22, 6], [232, -8, 30, 4]].forEach(([x, y, n, lean], i) => strand(x, y, n, lean, i));
  for (const [x, y, v] of [[166, 4, 0], [178, 6, 1], [188, 8, 0], [199, 10, 2], [209, 14, 0], [220, 20, 1], [230, 27, 0], [174, 2, 2], [194, 4, 1], [215, 10, 2]]) { const c = [[red, wine, pale], [rose, red, wine], [pale, rose, red]][v]; p.stamp(x, y, BLOOM[0], { a: c[0], b: c[1], c: c[2] }); }
  // Petals on the wind and on the water.
  for (const [x, y] of [[158, 24], [146, 14], [120, 18], [108, 48], [112, 74], [96, 12], [22, 70], [8, 60], [126, 88], [100, 94], [186, 96], [214, 92], [28, 99], [80, 108], [130, 105], [196, 107], [6, 108], [170, 58], [60, 4]]) p.dots(x % 4 ? [[x, y], [x + 1, y], [x + 1, y + 1], [x + 2, y + 1]] : [[x, y], [x + 1, y - 1], [x + 1, y]], x % 3 ? red : rose);
  // Reeds on the left.
  for (const [x, n, lean] of [[2, 26, 5], [6, 20, 9], [10, 30, 3], [15, 18, 8], [0, 14, 10]]) p.curve([[x, 115], [x + lean * 0.3, 115 - n * 0.6], [x + lean, 115 - n]], ink, [2, 1]);
  return p;
};
