// Our own: the wars are over, and an old warrior is writing it all down.
import { Pic, bands, shades } from '../kit.mjs';
import { part } from '../bits.mjs';

export const shows = 'An old warrior writing late by lamplight, his scroll all over the floor and a cat asleep on his helmet.';

const ink = '#0f0f16', dark = ['#16161e', '#1c1c24', '#2b1d26', '#48242b', '#6d2a35', '#8c2f3b'], red = shades('#d03948'), wine = shades('#a6323d'), paper = '#f3d9bb', paper2 = '#d6a68c', wood = shades('#7a4238'), hair = '#ddd0c8', hair2 = '#a8969a', skin = '#e2a583', skin2 = '#b06a5a', gold = shades('#d9a04a'), glow = '#ffe9b8', slate = ['#1c1c24', '#2c2c3a', '#40404f', '#5b5a6a'];

export default (w, h) => {
  // The wall, lit by the lamp in rings.
  const lamp = [134, 60], p = new Pic(w, h, bands([dark[5], dark[4], dark[3], dark[3], dark[2], dark[2], dark[1]], (x, y) => Math.hypot(x - lamp[0], (y - lamp[1]) * 1.25) / 132, { soft: 0.6 }));
  // Paper screens in the wall.
  const line = (c) => ({ [dark[5]]: dark[4], [dark[4]]: dark[3], [dark[3]]: dark[2], [dark[2]]: dark[1], [dark[1]]: dark[0] })[c] ?? c, bar = (x, y, a, b) => p.rect(x, y, a, b, (u, v) => line(p.get(u, v)));
  bar(0, 8, w, 3); for (const x of [40, 92, 144, 196, 248]) bar(x, 11, 3, 73);
  for (const x of [43, 95, 147]) { for (const d of [12, 24, 36]) bar(x + d, 11, 1, 60); for (const y of [23, 35, 47, 59, 71]) bar(x, y, 49, 1); }

  // Straw mats on the floor.
  p.rect(0, 84, w, 31, bands([dark[5], dark[4], dark[3], dark[2]], (x, y) => Math.hypot(x - 134, (y - 84) * 3) / 150, { soft: 0.6 }));
  p.rect(0, 84, w, 1, ink); for (const [a, b] of [[30, 6], [112, 104], [196, 214]]) p.line([[a, 85], [b, 115]], ink, 2); p.rect(0, 99, w, 1, (x, y) => line(p.get(x, y)));

  // A shelf of finished scrolls on the left.
  part(p, (l) => { l.rect(-2, 38, 36, 3, wood[3]).rect(-2, 38, 36, 1, wood[5]).rect(28, 41, 3, 5, wood[2]); }, ink);
  for (const [x, y] of [[5, 34], [14, 34], [23, 34], [9, 26], [18, 26], [14, 18]]) part(p, (l) => l.oval(x, y, 4, 3.6, paper2).oval(x, y, 2.4, 2, paper).dot(x, y, wine[2]), ink);

  // His sword on the wall, not taken down for years.
  part(p, (l) => { for (const x of [182, 236]) l.rect(x, 24, 4, 20, wood[2]).rect(x, 24, 1, 20, wood[4]).rect(x - 1, 35, 6, 2, wood[4]); }, ink);
  part(p, (l) => l.curve([[172, 34], [205, 29], [252, 30]], wine[3], 4), ink);
  p.curve([[196, 28], [220, 27], [251, 28]], wine[5]);
  part(p, (l) => l.line([[170, 34], [190, 31]], slate[3], 4).rect(191, 27, 2, 8, gold[4]), ink);
  for (let x = 172; x < 190; x += 4) p.dot(x, 34 - Math.round((x - 170) * 0.15), paper2).dot(x + 1, 33 - Math.round((x - 170) * 0.15), paper2);
  for (const [a, b] of [[259, 11], [238, 11], [259, 29], [246, 11], [259, 20]]) p.line([[244, 27], [a, b]], '#5e4a52');
  for (const r of [0.35, 0.7]) p.line([[238, 11], [246, 11], [259, 11], [259, 20], [259, 29]].map(([a, b]) => [244 + (a - 244) * r, 27 + (b - 27) * r]), '#5e4a52');

  // The lamp.
  p.oval(134, 101, 14, 2, dark[1]);
  p.ring(134, 45, 6, 7, ink).ring(134, 45, 5, 6, wood[4]);
  part(p, (l) => { l.poly([[126, 50], [142, 50], [145, 88], [123, 88]], (x) => (x < 127 || x > 141 ? '#ffd793' : glow)); l.rect(123, 47, 23, 3, wood[3]).rect(121, 87, 27, 3, wood[3]).rect(124, 68, 21, 1, '#e79c62').line([[126, 50], [122, 100]], wood[2], 2).line([[143, 50], [147, 100]], wood[2], 2); }, ink);
  p.poly([[134, 71], [138, 80], [134, 86], [130, 80]], '#fff8e2');

  // The old man, on his knees at the desk.
  p.oval(56, 102, 34, 3, dark[1]);
  part(p, (l) => l.blob([[25, 101], [27, 90], [36, 84], [58, 84], [76, 90], [84, 97], [82, 102], [50, 103]], (x, y) => slate[y < 90 || x > 74 ? 3 : (x + y) % 9 < 2 ? 1 : 2]), ink);
  part(p, (l) => l.blob([[30, 90], [30, 74], [35, 61], [44, 54], [56, 54], [64, 62], [66, 76], [64, 90], [46, 93]], (x, y) => (x > 60 ? red[5] : x > 50 ? wine[4] : x > 38 ? wine[3] : wine[2])), ink);
  p.curve([[52, 56], [58, 66], [56, 80]], wine[1]).curve([[53, 56], [59, 66], [57, 80]], paper).curve([[37, 66], [35, 76], [37, 88]], wine[1]);
  part(p, (l) => l.oval(43, 37, 3, 4, hair).blob([[44, 43], [50, 37], [59, 37], [65, 43], [66, 48], [63, 54], [54, 58], [46, 54]], (x, y) => (x < 48 || y > 55 ? skin2 : skin)).blob([[43, 41], [48, 38], [52, 42], [51, 50], [47, 54], [43, 49]], hair2).line([[66, 48], [68, 50], [65, 51]], skin), ink);
  part(p, (l) => l.blob([[56, 52], [62, 50], [66, 53], [66, 60], [62, 69], [58, 61]], hair), ink);
  p.line([[58, 44], [63, 43]], hair).line([[58, 47], [61, 47]], ink).line([[60, 53], [65, 53]], hair2).curve([[63, 56], [63, 60], [62, 65]], hair2);
  // The desk, its ink stone, and the scroll that has left it.
  part(p, (l) => l.rect(76, 90, 4, 13, wood[2]).rect(112, 90, 4, 13, wood[2]).rect(72, 85, 48, 5, wood[3]).rect(72, 85, 48, 1, wood[5]), ink);
  const flow = [[82, 83], [104, 83], [120, 84], [124, 92], [120, 101], [130, 107], [152, 104], [166, 99], [180, 103], [196, 109]];
  part(p, (l) => l.curve(flow, paper2, 9).put(p.layer().curve(flow.map(([x, y]) => [x, y - 1]), paper, 7)), ink);
  for (const [x, y, n] of [[84, 82, 6], [92, 81, 5], [100, 82, 7], [109, 81, 5]]) p.rect(x, y, n, 1, slate[2]).rect(x + 1, y + 2, n - 2, 1, slate[2]);
  for (const [x, y] of [[128, 105], [134, 105], [140, 104], [146, 103], [153, 101], [160, 98], [167, 97], [174, 99], [181, 101], [187, 104]]) p.line([[x, y], [x + 1, y + 1], [x, y + 3], [x + 1, y + 5]], slate[2]);
  part(p, (l) => l.oval(200, 107, 5, 5, paper2).oval(199, 107, 3, 3, paper).dot(199, 107, wine[2]), ink);
  part(p, (l) => l.rect(111, 79, 8, 5, slate[2]).rect(112, 80, 6, 2, ink), ink);
  // His arm and the brush.
  part(p, (l) => l.line([[91, 58], [84, 78]], gold[3], 2).line([[84, 78], [83, 81]], ink, 2), ink);
  part(p, (l) => l.poly([[52, 62], [64, 62], [84, 68], [85, 75], [76, 82], [66, 84], [56, 76]], (x, y) => (y < 67 ? red[5] : y > 78 ? wine[2] : wine[4])).rect(84, 68, 5, 5, skin), ink);

  // The helmet on its box, and the cat on the helmet.
  p.oval(228, 111, 28, 2, dark[1]);
  part(p, (l) => l.rect(206, 92, 44, 19, (x, y) => wood[x < 210 ? 4 : x > 243 ? 1 : 2]).rect(206, 92, 44, 1, wood[5]).rect(206, 97, 44, 2, gold[3]).rect(226, 95, 5, 6, gold[4]), ink);
  part(p, (l) => { for (let i = 0; i < 4; i++) l.poly([[209 - i * 1.5, 80 + i * 3], [247 + i * 1.5, 80 + i * 3], [249 + i * 1.5, 84 + i * 3], [207 - i * 1.5, 84 + i * 3]], i % 2 ? wine[3] : wine[4]); }, ink);
  part(p, (l) => l.blob([[211, 82], [212, 70], [219, 61], [228, 58], [237, 61], [244, 70], [245, 82]], (x, y) => (x < 219 ? slate[3] : x > 238 ? slate[1] : slate[2])).rect(209, 78, 39, 4, slate[3]), ink);
  for (const x of [219, 228, 237]) p.curve([[228, 60], [x + (x - 228) * 0.2, 68], [x + (x - 228) * 0.5, 77]], slate[1]);
  part(p, (l) => { for (const d of [-1, 1]) l.curve([[228 + d * 3, 76], [228 + d * 16, 73], [228 + d * 26, 60], [228 + d * 27, 40]], gold[d < 0 ? 5 : 4], [4, 5, 4, 1]); l.oval(228, 76, 4, 3, gold[4]); }, ink);
  part(p, (l) => l.blob([[211, 60], [213, 52], [222, 47], [234, 47], [243, 53], [245, 61], [236, 65], [220, 65]], (x, y) => (y > 60 ? hair2 : (x > 226 && x < 230) || (x > 234 && x < 238) ? gold[3] : hair)).line([[243, 58], [247, 66], [244, 75]], hair, [5, 4, 3]), ink);
  part(p, (l) => l.poly([[208, 54], [208, 46], [213, 50]], gold[3]).poly([[215, 50], [220, 46], [220, 54]], hair).blob([[206, 57], [209, 51], [214, 49], [220, 52], [222, 58], [217, 63], [210, 63]], (x, y) => (x < 211 && y < 56 ? gold[3] : hair)), ink);
  p.line([[209, 57], [211, 57]], ink).line([[216, 57], [218, 57]], ink).dot(213, 59, red[4]).dot(214, 59, red[4]);
  return p;
};
