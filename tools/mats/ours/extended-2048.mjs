// Our own: hide and seek in the snow. From across the room there is only a bear in an empty wood.
import { Pic, bands, hash, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'A bear counting against a birch in the snow, while a white owl, a hare, a fox and a stoat hide.';

const g = ['#2f2e33', '#434248', '#56555a', '#77767c', '#949499', '#aaaaae', '#c2c2c6', '#d0d1d5', '#dcdde1', '#e9eaed', '#f7f8f9'], rose = '#c9999b', amber = '#d8b05a', wool = ['#7f3a42', '#a9525a', '#c87a7c'];
const { round, sin } = Math;

/** A birch, `n` dots thick, with its bark drawn on. `c` is [line, shade, bark, light, marks]. */
function birch(p, x, foot, n, lean, c, seed) {
  const way = (y) => x + lean * ((foot - y) / foot) + 1.2 * sin(y / 17 + seed);
  const l = part(p, (l) => { for (let y = 0; y < foot; y++) { const r = n / 2 + (y > foot - 7 ? (y - foot + 7) * 0.35 : 0), a = way(y); for (let i = round(a - r); i < round(a + r); i++) l.dot(i, y, i > a + r * 0.45 ? c[1] : i < a - r * 0.55 ? c[3] : c[2]); } }, c[0]);
  for (let k = 0; k < foot / 7; k++) { const y = 3 + k * 7 + hash(k, seed, 1, 1) * 5, s = k % 2 ? 1 : -1, long = n * (0.25 + 0.35 * hash(k, seed, 2, 1)), a = way(y) + s * n * 0.5; p.poly([[a, y - 1], [a - s * long, y], [a - s * long * 0.7, y + 1.4], [a, y + (n > 9 ? 3 : 2)]], (i, j) => (l.has(i, j) ? c[4] : null)); if (n > 9 && k % 3 === 0) p.oval(way(y + 4) - s * n * 0.12, y + 5, 1.6, 1, (i, j) => (l.has(i, j) ? c[4] : null)); }
  return l;
}

export default (w, h) => {
  // Falling light, and the wood fading away into it.
  const p = new Pic(w, h, bands([g[7], g[8], g[9]], (x, y) => y / 70, { soft: 0.5 }));
  for (let i = 0; i < 30; i++) { const x = 3 + i * 9 + hash(i, 1, 1, 1) * 5, n = 2 + (i % 3); p.rect(round(x), 0, n, 64, g[7]).line([[x + 1, 14 + (i % 4) * 7], [x + (i % 2 ? 8 : -7), 2 + (i % 4) * 6]], g[7]); }
  hills(p, 62, 4, 44, (x, y, top) => (y < top + 1 ? g[10] : g[8]), 3);
  for (const [x, n, s, f] of [[46, 6, 1, 74], [72, 5, 2, 70], [97, 5, 6, 72], [139, 6, 3, 73], [160, 4, 7, 70], [216, 6, 4, 74], [232, 4, 5, 70], [5, 5, 8, 71]]) { birch(p, x, f, n, (s % 3) * 3 - 3, [g[6], g[7], g[9], g[10], g[5]], s); p.line([[x, 20 + s * 3], [x + (s % 2 ? 11 : -11), 8 + s * 2]], g[6], [2, 1]); }

  // The snow, in long soft heaps.
  hills(p, 76, 4, 50, (x, y, top) => (y < top + 2 ? g[10] : y < top + 5 && (x + y) % 2 ? g[10] : g[9]), 6);
  for (const [x, y, n] of [[-20, 92, 90], [96, 90, 70], [190, 94, 90], [40, 104, 100], [150, 108, 90]]) p.curve([[x, y + 3], [x + n * 0.3, y], [x + n * 0.6, y + 1], [x + n, y + 5]], g[7], [1, 2, 2, 1]);

  // The big birches in front.
  const near = [g[2], g[6], g[9], g[10], g[2]];
  birch(p, 20, 96, 15, -3, near, 11);
  // A bough for the owl, and the owl.
  part(p, (l) => l.line(smooth([[22, 58], [36, 53], [54, 55], [70, 50]]), g[6], [5, 4, 2, 1]).line([[52, 55], [60, 60]], g[6], 2), g[2]);
  p.line(smooth([[28, 52], [38, 50], [52, 52], [64, 49]]), g[10], 2);
  part(p, (l) => l.blob([[37, 50], [35, 38], [37, 28], [45, 23], [53, 28], [55, 38], [53, 50], [45, 53]], g[10]).each((c, x) => (x > 51 ? g[8] : c)), g[4]);
  for (const [x, y] of [[40, 42], [45, 40], [50, 42], [42, 46], [47, 45], [45, 49], [51, 47], [38, 46]]) p.line([[x, y], [x + 1, y + 1], [x + 2, y]], g[6]);
  p.rect(40, 32, 3, 3, amber).rect(47, 32, 3, 3, amber).rect(41, 33, 1, 1, g[0]).rect(48, 33, 1, 1, g[0]).line([[39, 31], [43, 31]], g[5]).line([[46, 31], [50, 31]], g[5]).rect(44, 35, 2, 3, g[2]).rect(41, 53, 3, 1, g[3]).rect(47, 53, 3, 1, g[3]);

  // The fox, who thinks that the tree is wide enough.
  part(p, (l) => l.blob([[118, 72], [128, 72], [135, 79], [135, 91], [118, 91]], g[10]).each((c, x, y) => (y > 87 ? g[8] : c)), g[4]);
  part(p, (l) => l.blob([[129, 91], [143, 92], [155, 85], [159, 73], [155, 62], [149, 70], [144, 78], [134, 83]], g[10]).each((c, x, y) => (y > 86 - (x - 140) * 0.35 && x > 131 ? g[8] : c)), g[4]);
  part(p, (l) => l.poly([[100, 70], [99, 60], [105, 65]], g[10]).poly([[108, 65], [112, 60], [113, 70]], g[10]).blob([[99, 70], [104, 65], [112, 66], [114, 78], [106, 80], [98, 78], [91, 77], [92, 74]], g[10]), g[4]);
  p.poly([[101, 67], [101, 63], [104, 66]], rose).rect(90, 74, 3, 2, g[0]).rect(100, 71, 2, 2, g[0]).line([[95, 78], [100, 78]], g[6]);
  birch(p, 114, 97, 11, 4, near, 5);
  part(p, (l) => l.oval(105, 88, 3, 2, g[10]), g[4]);

  // The hare, down a hole with its ears still out.
  part(p, (l) => l.line([[66, 86], [63, 72]], g[10], [5, 4, 3]).line([[72, 86], [75, 71]], g[10], [5, 4, 3]).oval(69, 89, 7, 6, g[10]), g[4]);
  p.line([[65, 83], [63, 74]], rose).line([[73, 83], [75, 74]], rose).rect(65, 87, 2, 2, g[0]).rect(72, 87, 2, 2, g[0]).rect(68, 90, 2, 1, rose);
  part(p, (l) => l.blob([[50, 100], [54, 93], [62, 91], [69, 93], [78, 91], [86, 94], [90, 101], [70, 104]], g[10]).each((c, x, y) => (y > 98 ? g[8] : c)), null); p.curve([[52, 95], [61, 91], [69, 93], [78, 91], [88, 96]], g[6]);

  // The bear, and the tree he counts at.
  birch(p, 182, 101, 13, 3, near, 9);
  p.oval(208, 104, 27, 3, g[7]);
  part(p, (l) => l.blob([[222, 66], [230, 80], [230, 96], [222, 103], [206, 103], [200, 90], [204, 70]], g[1]), g[0]);
  part(p, (l) => l.blob([[196, 58], [206, 48], [220, 52], [228, 68], [229, 86], [222, 98], [204, 98], [197, 84]], g[2]).each((c, x, y) => (x > 221 - (y - 74) ** 2 * 0.008 ? g[1] : x < 201 && y < 80 ? g[3] : c)).oval(229, 88, 3, 3, g[2]), g[0]);
  part(p, (l) => l.blob([[196, 90], [208, 88], [213, 97], [210, 104], [194, 104], [190, 100]], g[2]).line([[193, 102], [208, 102]], g[1], 2), g[0]);
  part(p, (l) => l.oval(212, 30, 4.4, 4.4, g[2]).oval(212, 31, 2, 2, g[4]).oval(205, 39, 12, 11, g[2]).blob([[190, 42], [197, 38], [202, 44], [198, 50], [190, 49]], g[4]).each((c, x, y) => (c === g[2] && x + y < 236 ? g[3] : c === g[2] && y > 46 ? g[1] : c)).rect(189, 41, 3, 3, g[0]), g[0]);
  // A scarf, and the arm over his eyes. He has not looked. Not much.
  part(p, (l) => l.line(smooth([[195, 53], [204, 56], [216, 50]]), wool[1], 6).line([[214, 52], [222, 60], [221, 70]], wool[1], 5).each((c, x, y) => ((x + y) % 7 < 2 ? wool[2] : y > 56 && x < 214 ? wool[0] : c)), g[0]);
  p.rect(200, 36, 2, 2, g[0]);
  part(p, (l) => l.line([[212, 64], [198, 66], [190, 54]], g[2], [12, 10, 8]).line([[190, 54], [193, 40], [198, 34]], g[2], [8, 8, 7]).each((c, x, y) => (y > 66 ? g[1] : x < 191 ? g[3] : c)), g[0]);
  for (const [x, y] of [[195, 31], [198, 30], [201, 32]]) p.line([[x, y], [x + 1, y + 2]], g[8]);

  // The stoat, right behind him.
  part(p, (l) => l.line(smooth([[246, 98], [246, 86], [243, 76]]), g[10], [8, 7, 6]).oval(242, 73, 5, 4, g[10]).oval(245, 69, 1.4, 1.4, g[10]).oval(239, 69, 1.4, 1.4, g[10]), g[4]);
  p.rect(238, 72, 2, 2, g[0]).rect(243, 72, 2, 2, g[0]).rect(240, 75, 2, 1, rose).line([[241, 86], [239, 90]], g[5]);
  part(p, (l) => l.blob([[232, 106], [236, 98], [246, 95], [256, 98], [262, 106]], g[10]).each((c, x, y) => (y > 102 ? g[8] : c)), null); p.curve([[234, 100], [246, 95], [258, 99]], g[6]);

  // Footprints, which give everybody away.
  const trail = (way) => smooth(way, false, 5).forEach(([x, y], i) => { p.rect(round(x), round(y + (i % 2 ? 2 : -1)), 3, 2, g[6]).rect(round(x), round(y + (i % 2 ? 2 : -1)), 3, 1, g[5]); });
  trail([[176, 104], [152, 109], [124, 110], [98, 109], [78, 107]]); trail([[170, 99], [158, 97], [146, 94]]); trail([[214, 110], [228, 111], [242, 109]]);
  // Big slow flakes.
  for (let i = 0; i < 46; i++) { const x = round(hash(i, 1, 8, 8) * w), y = round(hash(i, 2, 8, 8) * 70), c = p.get(x, y); if (c && c !== g[10] && !(x > 186 && x < 232 && y > 22) && !(x > 34 && x < 57 && y > 20)) p.rect(x, y, 2, 2, g[10]); }
  return p;
};
