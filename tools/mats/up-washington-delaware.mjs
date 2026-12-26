// After Leutze's Washington Crossing the Delaware.
import { Pic, bands, shades } from './kit.mjs';

const line = '#1b172a', navy = shades('#3d4f80'), brown = shades('#8a5c3a'), buff = shades('#e8b862'), red = shades('#c93c30'), green = shades('#66793c'), skin = '#eab088', blush = '#c97a5c', cream = '#fbf2d8', dawn = ['#fdf0b8', '#f8dda0', '#e9c39a', '#c3aba6', '#99a0aa', '#778794'], ice = ['#5d8088', '#8fb0b0', '#c3d6cc', '#f4f3e0'], water = ['#22383f', '#31504f', '#4a6e66'], far = ['#75616f', '#94808a', dawn[3]];
const boots = [0, 0, navy[1], 0, navy[2]];
const { floor, hypot, sin } = Math;

/** Heads look to the left; flip them to look right. k hat, K its lit edge, f fur, F lit fur, h hair, s skin, r blush, e eye, w white. */
const heads = {
  tricorn: `
..KKKK...
KKkkkkkk.
.kkkkkkkk
..sssshh.
..sesshh.
.ssssrh..
..ssss...`,
  fur: `
..FFFf..
.FFffff.
.Ffffff.
.fsssff.
.sessff.
.sssrf..
..sss...`,
  round: `
...KKK...
..Kkkkk..
KKkkkkkkk
..ssssh..
..sessh..
..ssrs...
...ss....`,
  bandage: `
..wwww..
.wwwwwD.
.DwwwwD.
.ssssh..
.sessh..
.sssr...
..ss....`,
};

export default (w, h) => {
  // The dawn: rings of light round the general's head, going to slate on the right.
  const p = new Pic(w, h, bands(dawn, (x, y) => hypot((x - 72) / (x > 72 ? 104 : 128), (y - 44 + 3 * sin(x / 13)) / 62) ** 1.15, { soft: 0.35 }));
  // Clouds in flat strips, a shaft of light, and the morning star.
  for (const [x, y, a, b, c] of [[18, 8, 26, 3, 5], [40, 4, 22, 2, 5], [8, 16, 18, 2, 4], [34, 19, 14, 1, 3], [88, 5, 24, 2, 4], [100, 11, 14, 1, 3], [148, 9, 26, 3, 4], [166, 15, 16, 2, 4], [140, 22, 15, 1, 4], [168, 27, 12, 2, 4], [22, 27, 20, 1, 2], [48, 24, 14, 1, 2], [8, 34, 16, 1, 1], [92, 20, 12, 1, 2], [150, 32, 16, 1, 5]]) p.oval(x, y, a, b, dawn[c]);
  p.poly([[121, 12], [126, 12], [140, 46], [130, 46]], dawn[3]).poly([[123, 12], [125, 12], [135, 46], [132, 46]], dawn[2]);
  p.dots([[47, 9], [47, 10], [47, 12], [47, 13], [45, 11], [46, 11], [48, 11], [49, 11]], cream).dot(47, 11, cream);
  // The far bank, and the river full of flat ice up to it.
  p.blob([[-4, 42], [6, 40], [16, 40], [28, 43], [44, 45], [60, 47], [-4, 48]], dawn[5]).blob([[-4, 44], [10, 43], [30, 46], [44, 48], [-4, 49]], ice[0]);
  p.rect(0, 47, w, 52, ice[2]);
  for (const [x, y, n] of [[0, 49, 24], [30, 48, 22], [56, 50, 14], [6, 52, 20], [32, 54, 16], [0, 56, 14], [104, 48, 18], [106, 53, 10], [18, 58, 22], [152, 60, 24], [166, 63, 10], [0, 61, 18], [160, 57, 16]]) p.rect(x, y, n, 1, ice[1]).rect(x + 2, y - 1, n - 5, 1, ice[3]);
  p.rect(0, 66, w, 33, water[1]);
  for (const [x, y, n] of [[0, 84, 26], [6, 86, 30], [100, 87, 18], [104, 90, 30], [128, 86, 18], [110, 95, 26], [92, 97, 22], [168, 82, 8], [30, 88, 12], [170, 86, 6]]) p.rect(x, y, n, 1, water[2]);
  for (const [x, y, n] of [[34, 85, 26], [100, 85, 60], [104, 88, 22], [136, 92, 8], [96, 93, 26]]) p.rect(x, y, n, 1, water[0]);

  // The other boats behind, no more than shapes in the mist: men, muskets and a horse.
  const mist = p.layer(), man = (x, y, c, flip) => mist.stamp(x, y, `
..mmmm...
mmmmmmmm.
..ssmm...
..ssmm...
...mm....
.mmmmmm..
mmmmmmmm.
mmmmmmmm.
mmmmmmmm.
mmmmmmmm.
mmmmmmmm.
mmmmmmmm.`, { m: c, s: dawn[3] }, { flip });
  for (const [x, y] of [[112, 42], [120, 43], [128, 42], [164, 34]]) man(x, y, far[1]);
  mist.stamp(136, 32, `
....d..d............
...dMMMd............
..MMMMMMd...........
.MMdMMMMdd..........
MMMMMMMMMdd.........
MMMM.MMMMMdd........
.MM..MMMMMMMd.......
.....MMMMMMMMMMMMMM.
.....MMMMMMMMMMMMMMM
.....MMMMMMMMMMMMMMM
.....MMMMMMMMMMMMMMM
.....MMMMMMMMMMMMMMM
.....MMMMMMMMMMMMMMM
.....MMMMMMMMMMMMMMM
.....MMMMMMMMMMMMMMM`, { M: brown[5], d: far[0] });
  for (const [x, y, f] of [[150, 31], [158, 37], [168, 38, true]]) man(x, y, far[0], f);
  mist.line([[127, 36], [128, 50]], far[0]).line([[159, 29], [162, 50]], far[0]).line([[174, 28], [172, 48]], far[0]);
  mist.poly([[110, 50], [134, 50], [134, 60], [114, 60]], far[1]).poly([[134, 47], [177, 45], [177, 60], [138, 60]], far[0]).line([[134, 47], [176, 45]], far[2]).line([[110, 50], [134, 50]], far[2]);
  p.put(mist);

  // Broken ice: jagged plates with a white top, a pale edge `tall` dots thick, and shade where the edge turns right.
  const floes = (list) => { const all = p.layer(); for (const [top, tall, cracks = []] of list) { const l = p.layer(); top.forEach(([x, y], i) => { const [u, v] = top[(i + 1) % top.length]; l.poly([[x, y], [u, v], [u, v + tall], [x, y + tall]], (v - y) * (u - x) < 0 ? ice[1] : ice[2]); }); l.each((c, x, y) => (l.has(x, y + 1) ? c : ice[0])); l.poly(top, ice[3]); for (const c of cracks) l.line(c, ice[1]); all.put(l.outline(line)); } p.put(all); };
  floes([[[[-4, 62], [4, 58], [11, 60], [18, 57], [25, 62], [20, 67], [9, 66], [2, 69], [-4, 68]], 7, [[[9, 60], [7, 64], [10, 66]]]], [[[13, 70], [21, 66], [31, 68], [34, 72], [24, 75], [16, 74]], 5], [[[-4, 73], [5, 70], [13, 73], [17, 77], [6, 80], [-4, 79]], 6, [[[4, 72], [7, 76]]]]]);
  floes([[[[163, 65], [170, 60], [180, 62], [180, 68], [172, 70]], 7, [[[171, 62], [173, 67]]]]]);

  const head = (x, y, kind, { hat = navy, flip = false } = {}) => { const l = p.layer(); l.stamp(x, y, heads[kind], { k: hat[1], K: hat[3], f: brown[3], F: brown[5], h: brown[1], s: skin, r: blush, e: line, w: cream, D: dawn[3] }, { flip }); p.put(l.outline(line)); };
  /** A coat: one flat shape with light down its left side and shade down its right. Folds are darker lines. */
  const coat = (points, t, folds = []) => { const l = p.layer(); l.blob(points, t[3]); const was = p.layer().put(l); l.each((c, x, y) => (!was.has(x - 2, y - 1) ? t[4] : !was.has(x + 2, y + 1) ? t[1] : c)); for (const f of folds) l.curve(f, t[1]); p.put(l.outline(line)); };
  const pole = (a, b, wide = 2) => { const l = p.layer(); l.line([a, b], brown[4], wide); l.each((c, x, y) => (l.has(x - 1, y) ? brown[2] : brown[5])); p.put(l.outline(line)); };
  const hand = (x, y) => p.put(p.layer().rect(x, y, 3, 3, skin).dot(x + 2, y + 2, blush).outline(line));

  p.poly([[36, 68], [44, 62], [160, 62], [168, 70], [166, 80], [36, 80]], '#33202c');
  // Back row, from the bow: the man in the fur cap poling off the ice, and one looking away.
  coat([[52, 52], [57, 52], [62, 58], [62, 76], [50, 76], [50, 56]], navy); p.put(p.layer().rect(52, 49, 7, 4, red[4]).rect(56, 50, 3, 3, red[2]).outline(line)); head(51, 43, 'round', { hat: brown, flip: true });
  pole([20, 70], [55, 34]);
  coat([[41, 54], [47, 53], [48, 42], [52, 42], [53, 56], [53, 72], [40, 72], [37, 58]], green, [[[47, 55], [48, 66]]]); coat([[42, 54], [36, 50], [33, 54], [38, 60], [43, 60]], green);
  hand(33, 51); hand(48, 38); head(39, 45, 'fur');

  // The flag: its staff, the blue corner with stars, and the stripes blowing out behind.
  pole([89, 56], [117, 10]);
  const flag = p.layer(), stripes = p.layer();
  stripes.blob([[102, 25], [112, 24], [112, 32], [121, 34], [125, 40], [118, 44], [108, 48], [94, 48], [94, 40], [97, 32]], cream);
  stripes.each((c, x, y) => { const k = y - 24 + (x - 100) * (y < 33 ? -0.12 : 0.1) + 1.4 * sin(x / 4); return (floor(k / 3) & 1) ? c : x > 106 && y > 33 ? red[3] : red[4]; });
  flag.put(stripes).poly([[115, 12], [115, 18], [113, 28], [100, 29], [106, 21]], navy[3]).line([[115, 13], [101, 28]], navy[4], 2);
  flag.dots([[112, 18], [109, 22], [112, 23], [105, 26], [109, 26]], cream);
  p.put(flag.outline(line)); p.line([[111, 31], [108, 36], [109, 46]], red[2]);
  p.put(p.layer().poly([[115, 11], [116, 6], [120, 2], [120, 7], [118, 11]], buff[4]).line([[119, 4], [117, 6], [116, 10]], cream).outline(line));

  // The two who hold it, close behind the general.
  coat([[98, 50], [105, 50], [110, 58], [112, 76], [92, 76], [92, 58]], buff.map((c, i) => brown[Math.min(6, i + 1)]), [[[101, 56], [103, 74]], [[107, 60], [107, 74]]]); p.put(p.layer().rect(97, 47, 7, 4, green[3]).outline(line)); head(96, 40, 'round', { hat: brown });
  coat([[88, 45], [95, 44], [98, 50], [94, 60], [86, 62], [84, 50]], navy); p.put(p.layer().rect(87, 43, 8, 2, red[4]).outline(line)); hand(95, 48); head(86, 34, 'tricorn');

  // Washington. His cloak first, blown back to show its red lining.
  const cloak = p.layer();
  cloak.blob([[72, 38], [80, 37], [85, 43], [90, 52], [90, 60], [85, 64], [79, 66], [70, 62], [65, 56], [65, 47], [68, 41]], navy[2]).blob([[78, 41], [84, 46], [88, 53], [88, 59], [84, 62], [81, 56], [80, 48]], red[4]).curve([[82, 47], [85, 54], [85, 61]], red[2]).poly([[78, 38], [87, 36], [84, 42], [79, 42]], red[3]);
  cloak.curve([[68, 42], [66, 48], [66, 55]], navy[4], 2); p.put(cloak.outline(line));
  // Back leg, then the front one up on the thwart.
  const leg = (points, c, wide) => { const l = p.layer(); l.line(points, c[4], wide); l.each((v, x, y) => (l.has(x + 2, y) ? v : c[2])); p.put(l.outline(line)); };
  leg([[77, 57], [79, 68]], buff, 7); leg([[79, 68], [79, 78]], boots, 6);
  leg([[76, 57], [64, 59]], buff, 7); leg([[64, 61], [64, 74]], boots, 5); p.put(p.layer().rect(59, 74, 8, 3, navy[1]).rect(59, 74, 5, 1, navy[3]).outline(line));
  // Coat, buff waistcoat, sash and the arm with the spyglass.
  const body = p.layer();
  body.blob([[71, 39], [78, 39], [80, 46], [80, 55], [80, 60], [71, 58], [68, 53], [67, 45]], navy[3]).poly([[70, 41], [73, 40], [73, 56], [69, 54], [68, 46]], buff[4]).line([[73, 40], [74, 56]], cream).poly([[70, 38], [76, 38], [75, 42], [71, 43]], cream);
  p.put(body.outline(line));
  p.put(p.layer().line([[58, 53], [68, 51]], brown[5], 2).line([[58, 54], [68, 52]], brown[3]).outline(line));
  leg([[77, 43], [78, 50], [70, 52]], navy, 5); p.put(p.layer().rect(68, 50, 3, 4, red[4]).outline(line)); hand(65, 50);
  p.put(p.layer().stamp(66, 25, `
.....KKKKK.....
...KKkkkkkkk...
.KKkkkkkkkkkkk.
Kkkkkkkkkkkkkkk
..kkkkkkkkkkkk.
...ssssswwkk...
...sessswww....
..sssssswwww...
.ssssssrwww....
...ssssrwww.b..
...rrssswwbbb..
...ssssrww..b..
....sssr.......`, { K: navy[4], k: navy[1], s: skin, r: blush, e: line, w: cream, b: line }).outline(line));

  // Front row: the bowman with his boot on the ice, two rowers, and a man bent low in a dark cloak.
  leg([[42, 69], [32, 66], [26, 74]], brown, 6); p.put(p.layer().poly([[22, 71], [29, 74], [26, 80], [16, 79], [17, 76], [21, 76]], brown[1]).line([[22, 72], [18, 77]], brown[3]).outline(line));
  coat([[36, 64], [42, 62], [47, 66], [48, 80], [36, 80], [33, 72]], brown, [[[41, 66], [42, 76]]]); head(33, 56, 'tricorn', { hat: brown });
  coat([[49, 66], [57, 65], [61, 71], [61, 80], [46, 80], [46, 71]], navy, [[[53, 69], [54, 78]]]); head(46, 58, 'round', { hat: red });
  coat([[86, 66], [95, 64], [103, 70], [106, 80], [80, 80], [81, 72]], [0, navy[1], 0, navy[2], navy[3]], [[[90, 68], [92, 79]], [[98, 69], [99, 79]]]); head(85, 58, 'tricorn');
  coat([[118, 57], [124, 57], [127, 64], [126, 78], [114, 78], [114, 62]], navy); head(116, 49, 'tricorn'); coat([[114, 60], [109, 54], [112, 51], [118, 58]], navy); hand(110, 50);
  coat([[139, 58], [146, 58], [150, 66], [150, 80], [136, 80], [136, 64]], [0, red[2], 0, red[2], red[3]], [[[143, 60], [144, 78]]]); head(137, 50, 'tricorn', { flip: true });
  coat([[129, 62], [136, 61], [142, 69], [142, 80], [126, 80], [126, 68]], brown, [[[131, 65], [136, 78]]]); head(127, 54, 'bandage');
  coat([[113, 67], [120, 65], [126, 71], [127, 80], [110, 80], [110, 72]], red, [[[118, 68], [120, 78]]]); head(110, 59, 'round', { hat: brown });
  coat([[156, 57], [163, 57], [167, 63], [167, 72], [164, 80], [150, 80], [150, 66]], green, [[[157, 60], [158, 77]]]); head(153, 48, 'fur');

  // The boat, with planks along it and a rope over the side.
  const hull = p.layer();
  hull.blob([[29, 72], [36, 76], [60, 78], [100, 78], [140, 77], [160, 76], [172, 73], [168, 84], [140, 88], [90, 88], [50, 87], [36, 83]], brown[2]);
  hull.each((c, x, y) => (!hull.has(x, y - 3) ? brown[4] : c)); hull.curve([[32, 79], [50, 83], [90, 84], [140, 83], [168, 80]], brown[1]); hull.curve([[34, 80], [50, 84], [90, 85], [140, 84], [168, 81]], brown[3]);
  p.put(hull.outline(line)); p.curve([[146, 78], [150, 84], [158, 85], [163, 78]], buff[4]);
  // Oars, with the hands on them.
  pole([55, 64], [38, 98]); hand(53, 64); hand(47, 77); pole([131, 66], [121, 95]); leg([[121, 69], [129, 68]], red, 4); leg([[120, 74], [126, 76]], red, 4); hand(129, 67); hand(126, 75);
  pole([148, 64], [139, 79]); hand(146, 65); leg([[163, 62], [165, 70]], green, 5); pole([166, 68], [170, 92], 3); hand(164, 70);

  // Ice in front of the boat.
  floes([[[[56, 87], [62, 80], [70, 83], [78, 79], [87, 83], [92, 81], [99, 87], [89, 90], [80, 88], [70, 92]], 6, [[[70, 83], [72, 87], [70, 91]], [[87, 83], [85, 86]]]], [[[46, 92], [55, 88], [66, 91], [70, 95], [58, 98]], 5, [[[56, 89], [58, 94]]]], [[[80, 94], [92, 91], [105, 94], [100, 98], [86, 98]], 5]]);
  floes([[[[-4, 88], [6, 84], [15, 88], [24, 86], [31, 90], [22, 94], [12, 92], [4, 95], [-4, 94]], 6, [[[14, 88], [12, 92]]]], [[[14, 97], [26, 94], [36, 97], [30, 102], [14, 102]], 5]]);
  floes([[[[145, 92], [153, 86], [161, 89], [169, 85], [180, 89], [180, 94], [168, 96], [158, 93], [151, 97]], 6, [[[161, 89], [159, 93]], [[170, 87], [172, 93]]]], [[[132, 97], [142, 95], [150, 99], [140, 102], [132, 102]], 5]]);
  return p;
};
