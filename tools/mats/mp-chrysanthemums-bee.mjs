// After Hokusai's Chrysanthemums and Bee.
import { Pic, bands, smooth } from './kit.mjs';

const paper = ['#f3ecd6', '#ece2c6', '#e4d7b4'], ink = '#2a1c2a', sepia = '#b48a55', brick = '#a8452f', white = '#fffaf0';
const red = '#d8394a', wine = '#9c2240', pink = '#e88fae', pale = '#f6cbd8', rose = '#d9628c', coral = '#ee8b6c', peach = '#fac3a0', cream = '#fdf3cc', straw = '#ecd798';
const leafy = ['#2f5b5a', '#4d8079', '#bcdcd3'], under = ['#8fb2b6', '#b5d0d0', '#e0ece4'], calyx = ['#6f8a5c', '#a9bd8c'];
const { abs, ceil, cos, floor, hypot, PI, sin } = Math;

export default (w, h) => {
  // Paper that goes a little warmer at the top and bottom, as printers wiped it.
  const p = new Pic(w, h, bands(paper, (x, y) => (abs(y - 58) - 30) / 50, { soft: 0.5 }));

  /** A leaf from its stalk to its tip, `wide` dots across, with a notched edge and pale veins. */
  const leaf = (x, y, u, v, size, t = leafy) => {
    const wide = size * 1.2, n = hypot(u - x, v - y), at = (a, b) => [x + (u - x) * a - ((v - y) / n) * b * wide, y + (v - y) * a + ((u - x) / n) * b * wide];
    const half = [[0.02, 0.24], [0.1, 0.44], [0.22, 0.4], [0.28, 0.54], [0.44, 0.44], [0.5, 0.54], [0.66, 0.38], [0.74, 0.42], [0.88, 0.2]], edge = [at(0, 0), ...half.map(([a, b]) => at(a, b)), at(1, 0), ...half.map(([a, b]) => at(a, -b)).reverse()];
    p.poly(edge, t[1]).line([at(0, 0), at(0.84, 0)], t[2]);
    if (wide > 6) for (const [a, b, c] of n > 11 ? [[0.12, 0.4, 0.34], [0.4, 0.7, 0.28]] : [[0.2, 0.56, 0.32]]) for (const s of [-1, 1]) p.line([at(a, 0), at(b, c * s)], t[2]);
    p.line([...edge, edge[0]], ink);
  };
  const stem = (points, wide = 3) => { const s = smooth(points); p.line(s, ink, wide + 1.6).line(s, leafy[1], wide); };

  /** One petal along a line. Broad ones are blunt; `sharp` ones run to a long point. With perhaps a streak down it. */
  const petal = (l, [x, y], [u, v], wide, fill, streak, edge = ink, sharp = true) => {
    const n = hypot(u - x, v - y) || 1, at = (a, b) => [x + (u - x) * a - ((v - y) / n) * b * wide, y + (v - y) * a + ((u - x) / n) * b * wide];
    const half = sharp ? [[0, 0.16], [0.4, 0.42], [0.62, 0.5], [0.8, 0.34]] : [[0, 0.2], [0.35, 0.36], [0.65, 0.5], [0.86, 0.34]], shape = [...half.map(([a, b]) => at(a, b)), at(1, 0), ...half.map(([a, b]) => at(a, -b)).reverse()];
    l.poly(shape, fill); if (streak) l.line([at(0.1, 0), at(sharp ? 0.7 : 0.84, 0)], streak); l.line(shape, edge);
  };
  /** Rings of petals round a heart at (x, y), outer rings first. Their tips lie on an oval that need not be centred on the heart. */
  const bloom = ([x, y], [cx, cy, rx, ry], rings, edge, sharp = true) => {
    const l = p.layer(), pick = (c, i) => (Array.isArray(c) ? c[i % c.length] : c);
    for (const { n, from = 0.2, to, wide, fill, streak, turn = 0 } of rings) for (let k = 0; k < n; k++) {
      // Every other petal first, so that the ones between lie whole on top of them.
      const i = k * 2 < n ? k * 2 : (k - ceil(n / 2)) * 2 + 1, a = ((i + turn) / n) * 2 * PI - PI / 2, u = cx + rx * cos(a) - x, v = cy + ry * sin(a) - y;
      petal(l, [x + u * from, y + v * from], [x + u * to, y + v * to], wide, pick(fill, i), pick(streak, i), edge, sharp);
    }
    p.put(edge ? l.outline(ink) : l);
  };

  // Leaves behind everything, from the top down.
  for (const [x, y, u, v, wide, t] of [
    [106, 9, 92, 9, 11], [106, 18, 93, 19, 6, under], [163, 4, 179, 1, 9], [172, 4, 184, 2, 5, under], [162, 11, 178, 9, 8], [167, 13, 177, 14, 6, under], [160, 17, 174, 20, 7], [160, 27, 174, 29, 10],
    [128, 40, 147, 44, 9, under], [126, 50, 142, 50, 8, under], [130, 36, 146, 41, 9], [115, 40, 91, 42, 13], [118, 40, 127, 52, 13], [112, 40, 105, 59, 18], [162, 28, 160, 45, 16], [170, 32, 182, 42, 13],
    [197, 24, 195, 9, 14], [192, 27, 181, 20, 10], [203, 46, 223, 47, 11], [199, 46, 213, 56, 11], [204, 55, 211, 64, 8, under], [210, 54, 217, 63, 8], [196, 48, 196, 67, 16], [180, 44, 188, 57, 11],
    [221, 27, 233, 33, 9], [211, 34, 220, 37, 6], [210, 38, 216, 43, 5], [191, 75, 210, 77, 11], [200, 72, 209, 70, 4, under], [207, 71, 215, 71, 6], [180, 76, 190, 90, 13],
    [130, 60, 116, 64, 12], [124, 66, 107, 63, 9, under], [124, 72, 110, 72, 5],
    [54, 38, 40, 37, 7, under], [58, 42, 49, 36, 6], [60, 42, 63, 32, 8], [52, 47, 40, 43, 6], [66, 57, 76, 60, 7],
    [22, 67, 8, 68, 5, under], [26, 73, 8, 77, 12], [30, 74, 27, 88, 14], [34, 86, 47, 89, 6, under], [43, 74, 41, 88, 12], [78, 76, 82, 87, 12], [76, 62, 84, 60, 6], [82, 63, 94, 59, 9], [76, 65, 88, 70, 9, under], [86, 66, 98, 67, 8],
    [50, 94, 66, 104, 12, under], [62, 98, 82, 102, 9, under], [54, 80, 54, 94, 15], [67, 78, 66, 98, 18], [36, 98, 19, 103, 7, under], [38, 101, 28, 96, 6], [39, 105, 24, 108, 7], [40, 104, 37, 116, 11], [46, 103, 50, 112, 8], [30, 119, 18, 121, 6, under],
    [96, 106, 110, 104, 9, under], [84, 100, 94, 90, 8, under], [80, 112, 96, 112, 8, under], [84, 108, 84, 89, 17], [83, 108, 71, 97, 10], [84, 109, 98, 104, 9], [116, 82, 104, 80, 7],
  ]) leaf(x, y, u, v, wide, t);

  // The branches.
  stem([[126, 79], [122, 86], [113, 93], [103, 103], [96, 112]]); stem([[136, 90], [132, 98], [131, 106]], 2); stem([[145, 92], [138, 98], [133, 106]], 2);
  stem([[132, 116], [146, 114], [156, 110], [162, 110]], 1); stem([[155, 108], [156, 118], [153, 128]], 1);

  // The great red and white flower at the top, every petal striped and tipped with pink.
  bloom([130, 4], [131, 4, 37, 36], [
    { n: 22, from: 0.6, to: 1.04, wide: 6, fill: pale, turn: 0.5 }, { n: 22, from: 0.4, to: 0.98, wide: 9.5, fill: [red, cream], streak: [straw, red] },
    { n: 16, from: 0.5, to: 0.84, wide: 6, fill: pale, turn: 0.5 }, { n: 16, from: 0.2, to: 0.76, wide: 10, fill: [cream, red], streak: [red, straw] },
    { n: 10, from: 0.05, to: 0.5, wide: 11, fill: pale, streak: white }], undefined, false);
  p.oval(130, 4, 2, 2, red).dots([[127, 4], [133, 4], [130, 7]], red);

  // The two pink ones at the right: one seen from behind, one a dense ball.
  bloom([214, 22], [214, 21, 19, 16], [{ n: 15, from: 0.3, to: 1.02, wide: 7, fill: pink, turn: 0.5 }, { n: 15, from: 0.1, to: 0.94, wide: 8, fill: pale, streak: white }], wine);
  p.oval(214, 22, 3, 2.4, calyx[1]).ring(214, 22, 4, 3.4, ink); p.curve([[215, 25], [215, 29], [212, 34]], calyx[0], 2);
  leaf(211, 33, 225, 26, 8, under); leaf(219, 28, 233, 32, 9);
  bloom([197, 33], [195, 35, 18, 20], [{ n: 20, from: 0.3, to: 1.1, wide: 7.4, fill: pink }, { n: 18, from: 0.1, to: 0.86, wide: 6.4, fill: pale, turn: 0.5 }, { n: 12, from: 0, to: 0.58, wide: 5, fill: pink }], wine); p.oval(197, 33, 1.6, 1.4, white);

  // The big pink one in the middle, turned away, with its green heart and stalk.
  bloom([159, 67], [159, 67, 33, 27], [{ n: 26, from: 0.6, to: 1.04, wide: 5, fill: [red, cream, red], turn: 0.4 }, { n: 22, from: 0.3, to: 0.96, wide: 8, fill: pale, turn: 0.5 }, { n: 16, from: 0.2, to: 0.6, wide: 5, fill: red, turn: 0.5 }, { n: 16, from: 0.1, to: 0.88, wide: 11, fill: pink, streak: white }], undefined, false);
  bloom([158, 67], [158, 67, 10, 9], [{ n: 14, from: 0.5, to: 1, wide: 5, fill: calyx[1] }, { n: 9, from: 0.2, to: 0.7, wide: 5, fill: calyx[1], turn: 0.5 }], undefined, false); p.oval(158, 67, 3.4, 3, calyx[1]);
  p.curve([[160, 70], [160, 80], [154, 90]], ink, 3.6).curve([[160, 70], [160, 80], [154, 90]], calyx[1], 2);

  // The three cream ones at the left, petals falling like thatch.
  const thatch = (n) => [{ n, from: 0.3, to: 1.12, wide: 7.4, fill: cream }, { n: n - 2, from: 0.2, to: 0.86, wide: 6.4, fill: white, turn: 0.5 }, { n: n - 6, from: 0, to: 0.6, wide: 5, fill: cream }];
  bloom([58, 50], [58, 48, 19, 11], thatch(17), sepia); leaf(59, 50, 59, 61, 13);
  bloom([33, 54], [34, 63, 18, 16], thatch(18), sepia); p.oval(33, 54, 2, 1.4, pale);
  bloom([59, 65], [59, 71, 21, 16], thatch(20), sepia); p.oval(59, 65, 2, 1.4, pale);

  // Small coral ones along the branch, and the deep pink one under them.
  const small = (x, y, rx, ry) => { bloom([x, y - 1], [x, y, rx, ry], [{ n: 11, from: 0.1, to: 1.06, wide: 7, fill: coral }, { n: 8, from: 0, to: 0.64, wide: 6, fill: peach, turn: 0.5 }], brick); p.oval(x, y - 1, 2.4, 1.6, cream); };
  small(93, 82, 11, 9); small(116, 86, 10, 8); small(105, 92, 12, 10); small(107, 113, 13, 10); small(117, 125, 13, 9);
  bloom([64, 110], [64, 112, 18, 11], [{ n: 14, from: 0.2, to: 1.06, wide: 8, fill: rose }, { n: 10, from: 0, to: 0.68, wide: 7.6, fill: pink, turn: 0.5 }], wine); p.oval(64, 110, 4, 2.4, cream).ring(64, 110, 4.6, 3, wine);
  bloom([42, 124], [42, 125, 12, 9], [{ n: 10, from: 0.2, to: 1.06, wide: 8, fill: pink }, { n: 7, from: 0, to: 0.62, wide: 7, fill: pale }], wine);

  // Flowers seen from the side: a fan of petals out of a green cup.
  const fan = (x, y, backs, fronts, a, b, edge) => { const l = p.layer(); for (const q of backs) petal(l, [x, y], q, 7, a, 0, edge); for (const q of fronts) petal(l, [x, y], q, 7, b, 0, edge); p.put(l.outline(ink)); p.put(p.layer().poly([[x - 5, y - 1], [x - 3, y - 3], [x, y - 1], [x + 3, y - 3], [x + 5, y - 1], [x + 3, y + 3], [x, y + 5], [x - 3, y + 3]], calyx[1]).line([[x, y + 4], [x + 3, y + 2]], calyx[0]).outline(ink)); };
  fan(38, 100, [[19, 91], [54, 87], [27, 84], [46, 82], [37, 81]], [[23, 97], [52, 94], [29, 90], [46, 88], [38, 88]], cream, pale, wine);
  fan(155, 103, [[137, 100], [171, 91], [142, 91], [166, 84], [151, 85], [159, 82]], [[143, 98], [165, 95], [148, 91], [160, 89], [154, 89]], coral, cream, brick);
  fan(131, 113, [[116, 108], [146, 108], [120, 100], [142, 100], [126, 96], [136, 96], [131, 94]], [[121, 108], [141, 108], [126, 103], [136, 103], [131, 101]], coral, cream, brick);
  // Red buds.
  for (const [x, y] of [[48, 103], [73, 101], [90, 74], [96, 75]]) p.put(p.layer().oval(x, y, 3, 2.4, calyx[1]).oval(x, y - 1, 1.6, 1, red).outline(ink));

  // Leaves in front, and a spray that reaches out to the right.
  stem([[161, 110], [178, 112], [196, 109], [213, 104]], 1); stem([[196, 109], [208, 113], [220, 112]], 1);
  fan(214, 100, [[203, 95], [226, 94], [208, 88], [221, 87], [215, 85]], [[206, 97], [223, 96], [210, 91], [219, 91], [215, 90]], rose, pale, wine);
  for (const [x, y, u, v, size, t] of [[151, 88, 129, 85, 17], [157, 88, 183, 80, 12], [150, 110, 143, 122, 8, under], [162, 111, 176, 101, 8], [174, 112, 186, 122, 9], [192, 109, 198, 97, 8], [206, 112, 200, 122, 7, under], [218, 112, 233, 109, 8], [124, 94, 120, 104, 9], [128, 114, 110, 120, 15], [134, 115, 144, 128, 13], [62, 114, 57, 132, 16], [80, 119, 98, 124, 11], [78, 118, 76, 132, 11], [30, 121, 18, 121, 5, under], [90, 97, 78, 93, 8]]) leaf(x, y, u, v, size, t);

  // The bee, head down over the flowers.
  const bee = p.layer(), wings = p.layer();
  wings.blob([[59, 18], [52, 12], [43, 11], [44, 17], [50, 22], [57, 23]], white).blob([[63, 15], [63, 7], [69, 2], [73, 7], [72, 14], [67, 18]], white); p.put(wings.outline(ink));
  for (const s of [[[57, 18], [48, 14]], [[57, 20], [48, 18]], [[66, 15], [69, 6]], [[68, 16], [71, 10]]]) p.line(s, under[1]);
  bee.oval(58, 12, 7, 4.4, ink, 0.95); bee.each((c, x, y) => (floor((x - 58) * 0.58 + (y - 12) * 0.81 + 30) % 3 === 0 ? '#e9a83c' : ink)); bee.oval(62, 18, 3.4, 3, wine).oval(61, 17, 1.4, 1, pink).oval(65, 22, 3, 2.6, ink).dots([[64, 21], [67, 21]], white);
  p.put(bee.outline(ink)); p.line([[67, 23], [71, 23], [72, 25]], ink).line([[66, 24], [67, 27]], ink).line([[61, 22], [59, 25]], ink);
  return p;
};
