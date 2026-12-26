// After Constable's Wivenhoe Park, Essex.
import { Pic, bands, shades } from './kit.mjs';

const sky = shades('#6fa9d8'), cloud = ['#8088a4', '#a3a7bb', '#cfccd0', '#fbeed4'], leaf = shades('#5f8a34'), far = shades('#7d9f63'), grass = shades('#a3ab48'), pond = ['#142f3a', '#1f4850', '#30646a', '#548c92', '#8fc0cc'], brick = shades('#c8503c'), wood = shades('#a8814e'), line = '#1b1a2c', gold = '#dcbc55', skin = '#f2c79c';
const { cos, sin, PI } = Math;

/** A round clump with a bumpy edge. */
const tuft = (l, x, y, a, b, c, bumps = 9, deep = 0.1) => l.poly(Array.from({ length: bumps * 6 }, (_, i) => { const t = (i / (bumps * 6)) * 2 * PI, r = 1 + deep * cos(bumps * t + x); return [x + a * r * cos(t), y + b * r * sin(t)]; }), c);
/** Clumps from the back to the front, each one lit from the top left. `t` is four tones, dark to light. */
function heap(l, clumps, t) {
  for (const [x, y, a, b = a * 0.8] of clumps) [[0, 0, 1, 1], [0.1, 0.16, 0.88, 0.82], [0.2, 0.32, 0.66, 0.56], [0.28, 0.46, 0.42, 0.3]].forEach(([i, j, u, v], k) => { if (t[k]) tuft(l, x - a * i, y - b * j, a * u, b * v, t[k]); });
  return l;
}
/** A cloud: billows from the back to the front, each with light along its top and grey under it, cut off flat at `foot`. */
function cloudy(p, foot, puffs, t = cloud) {
  const l = p.layer();
  for (const [x, y, a, b = a * 0.8] of puffs) {
    const one = p.layer(), low = p.layer();
    tuft(one, x, y, a, b, t[3], 7, 0.07);
    tuft(low, x + a * 0.16, y + b * 0.34, a, b, t[2], 7, 0.07); tuft(low, x + a * 0.24, y + b * 0.8, a * 1.05, b, t[1], 7, 0.07); tuft(low, x + a * 0.2, y + b * 1.3, a * 1.1, b, t[0], 7, 0.07);
    l.put(one).put(low, 0, 0, { only: (i, j) => one.has(i, j) });
  }
  p.put(l, 0, 0, { only: (x, y) => y <= foot + [0, 0, 1, 1, 0, -1, -1, 0][(x >> 2) & 7] });
}
/** A big tree: its trunk, then its clumps, then a few leaves picked out by the light. */
function tree(p, trunks, clumps, t, edge = line) {
  const l = p.layer();
  for (const [x, y, high] of trunks) l.rect(x, y - high, 3, high, wood[1]).rect(x, y - high, 1, high, wood[3]);
  heap(l, clumps, t);
  for (const [x, y, a, b = a * 0.8] of clumps) for (const [i, j, k] of [[-0.55, 0.05, 3], [-0.05, 0.2, 3], [0.35, -0.2, 3], [-0.35, -0.35, 1], [-0.1, -0.55, 1], [0.3, 0.45, 2], [-0.3, 0.6, 2]]) { const u = Math.round(x + a * i), v = Math.round(y + b * j); l.dots([[u, v], [u + 1, v], [u + 2, v + 1]], t[k] ?? t[2]); }
  if (edge) l.outline(edge);
  p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([sky[4], sky[4], sky[5], sky[6]], (x, y) => y / 58, { soft: 0.4 }));
  // Clouds: the far bank low down, then the big grey ones, lit along their tops.
  const pale = [cloud[1], cloud[2], cloud[3], cloud[3]];
  cloudy(p, 52, [[28, 45, 10], [40, 42, 12], [54, 44, 10], [68, 47, 11], [84, 46, 10], [96, 42, 13], [110, 38, 13], [122, 33, 13], [136, 36, 14], [150, 40, 12]], pale);
  cloudy(p, 52, [[232, 38, 12], [246, 34, 14], [260, 38, 14]], pale);
  cloudy(p, 8, [[2, 2, 16], [20, 0, 18], [44, 1, 16], [64, -2, 16], [80, 0, 12]]);
  cloudy(p, 22, [[2, 18, 12], [16, 13, 13], [30, 17, 11], [44, 13, 13], [58, 16, 11], [70, 19, 9]]);
  cloudy(p, 34, [[-4, 28, 12], [8, 30, 10]]);
  cloudy(p, 37, [[30, 34, 9], [42, 28, 12], [55, 31, 11], [67, 35, 8]]);
  cloudy(p, 9, [[98, 2, 14], [116, -2, 18], [138, 0, 16]]);
  cloudy(p, 19, [[104, 15, 10], [118, 11, 12], [130, 16, 8]]);
  cloudy(p, 11, [[170, 0, 18], [194, 2, 18], [220, -2, 20], [246, 1, 18], [262, 4, 14]]);
  cloudy(p, 27, [[152, 23, 10], [166, 16, 14], [184, 18, 14], [204, 13, 17], [224, 18, 14], [240, 21, 12], [256, 20, 14]]);
  cloudy(p, 42, [[156, 36, 12], [174, 32, 14], [194, 33, 14], [214, 31, 14], [230, 36, 9]]);

  // The far woods, and the lawns in front of them.
  const wood1 = [leaf[2], far[3], far[4], far[5]];
  p.rect(0, 52, w, 20, grass[4]);
  heap(p, [[34, 50, 8, 6], [47, 48, 9, 7], [60, 49, 9, 7], [70, 51, 7, 5], [82, 53, 6, 4], [94, 52, 6, 4], [246, 50, 9, 7], [256, 50, 8, 7]], wood1);
  p.blob([[24, 58], [50, 57], [76, 54], [110, 53], [150, 50], [200, 52], [270, 54], [270, 74], [20, 74]], grass[5]);
  p.poly([[24, 60], [60, 58], [96, 59], [130, 62], [180, 62], [270, 61], [270, 72], [24, 72]], grass[4]);
  p.poly([[70, 65], [100, 62], [128, 64], [150, 60], [270, 63], [270, 72], [70, 72]], leaf[3]);

  // The red house on its rise, between the trees.
  const house = p.layer();
  house.rect(125, 39, 15, 15, brick[4]).rect(135, 39, 5, 15, brick[3]).rect(124, 36, 4, 18, brick[5]).rect(130, 37, 5, 17, brick[4]).rect(137, 36, 4, 18, brick[3]).rect(124, 38, 17, 1, brick[3]);
  for (const x of [126, 129, 132, 135, 138]) for (const y of [41, 46]) house.rect(x, y, 1, 3, cloud[3]);
  house.outline(line);
  p.put(house);
  p.blob([[120, 54], [134, 51], [150, 53], [146, 60], [126, 62], [116, 58]], grass[5]);

  // The lake: the bright sky in it, and the trees upside down along the far bank.
  p.blob([[50, 67], [90, 66], [130, 66], [180, 68], [230, 67], [270, 66], [270, 104], [100, 104], [50, 80]], bands([pond[2], pond[2], pond[2], pond[3]], (x, y) => (y - 68) / 36, { soft: 0.5 }));
  const under = p.layer();
  for (const [x, y, a, b] of [[106, 66, 18, 14], [150, 66, 15, 18], [172, 66, 18, 22], [196, 66, 18, 19], [218, 66, 16, 17], [236, 66, 13, 15], [262, 66, 9, 14]]) under.oval(x, y, a, b, pond[0]);
  for (const [x, y, a, b] of [[160, 66, 13, 16], [104, 66, 11, 9]]) under.oval(x, y, a, b, pond[1]);
  for (let y = 66; y < 104; y++) for (let x = 0; x < w; x++) p.dot(x, y, under.get(x + [0, 2, -1, 1, -2, 0][y % 6], y));
  const shine = p.layer(), wet = (x, y, n, c) => shine.rect(x, y, n, 1, c);
  for (const [x, y, n] of [[60, 69, 30], [70, 71, 28], [84, 73, 18], [88, 75, 14], [90, 77, 13]]) wet(x, y, n, pond[4]).rect(x + 3, y + 1, n - 5, 1, sky[4]);
  // The gap between the trees gives the water its light, with the house upside down in it.
  for (let y = 69; y < 102; y += 2) { const o = [0, -2, 1, -1][(y >> 1) & 3], n = 13 + (y - 69) / 4; wet(131 - n / 2 + o | 0, y, n, sky[4]); wet(133 - n / 2 - o | 0, y + 1, n - 4, sky[3]); }
  for (const [x, y, n] of [[127, 70, 9], [126, 71, 11], [128, 73, 8], [126, 74, 10], [128, 76, 8], [127, 78, 9], [129, 80, 6], [128, 82, 6]]) wet(x, y, n, brick[4]);
  for (const [x, y, n] of [[246, 86, 14], [249, 88, 11], [245, 90, 15], [248, 92, 12], [246, 94, 14], [250, 96, 10]]) wet(x, y, n, sky[4]);
  for (const [x, y, n] of [[104, 72, 8], [112, 76, 10], [152, 74, 12], [170, 71, 9], [186, 77, 12], [160, 80, 10], [206, 73, 12], [174, 86, 14], [152, 90, 12], [204, 92, 14], [224, 72, 10], [216, 96, 16], [182, 95, 12], [246, 74, 12], [160, 97, 14], [232, 88, 8]]) wet(x, y, n, pond[4]).rect(x + 4, y + 1, n - 2, 1, pond[4]);
  p.put(shine);
  p.line([[70, 66], [130, 66], [180, 68], [230, 67], [260, 66]], leaf[0], 1);

  // Trees on the far bank. The one in the sun stands in front of the dark ones.
  const dark = [leaf[0], leaf[1], leaf[2], leaf[3]], mid = [leaf[1], leaf[2], leaf[3], leaf[4]], sun = [leaf[2], leaf[3], leaf[4], leaf[5]];
  tree(p, [[100, 65, 8], [115, 65, 8]], [[104, 46, 9, 7], [96, 53, 9, 7], [107, 55, 9, 7], [115, 49, 8, 7], [113, 57, 8, 6], [99, 59, 9, 5]], mid);
  tree(p, [[146, 66, 9], [184, 67, 9], [200, 67, 10], [215, 67, 9], [232, 66, 9]], [[152, 41, 11, 9], [172, 39, 13, 9], [188, 42, 13, 10], [206, 43, 12, 9], [218, 45, 10, 9], [234, 48, 12, 9], [150, 53, 9, 7], [180, 53, 13, 9], [196, 55, 12, 9], [210, 55, 11, 8], [224, 56, 11, 8], [238, 57, 9, 6]], dark);
  tree(p, [[162, 67, 10]], [[163, 43, 11, 8], [156, 50, 9, 8], [170, 51, 10, 8], [162, 57, 11, 7]], sun);
  tree(p, [], [[260, 50, 9, 10], [262, 60, 8, 8]], sun);

  // The near meadow, falling to the water, with its wooden weir.
  const weir = p.layer();
  weir.rect(50, 64, 21, 4, wood[5]).rect(50, 64, 21, 1, skin); for (const x of [55, 60, 65]) weir.rect(x, 65, 1, 3, wood[3]);
  p.put(weir.outline(line));
  const lawn = p.layer();
  lawn.poly([[-2, 60], [28, 62], [52, 68], [76, 74], [94, 80], [108, 87], [118, 96], [140, 100], [262, 100], [262, 117], [-2, 117]], grass[4]);
  lawn.poly([[-2, 60], [28, 62], [52, 68], [76, 74], [94, 80], [80, 81], [50, 74], [24, 70], [-2, 70]], grass[5]);
  lawn.poly([[-2, 88], [30, 90], [70, 92], [118, 95], [140, 99], [262, 100], [262, 117], [-2, 117]], grass[3]);
  lawn.poly([[-2, 106], [60, 108], [120, 103], [190, 104], [262, 101], [262, 117], [-2, 117]], grass[2]);
  lawn.blob([[100, 105], [126, 102], [160, 103], [184, 107], [150, 109], [112, 108]], gold).blob([[186, 116], [200, 109], [226, 107], [250, 106], [268, 104], [268, 118]], wood[3]).blob([[212, 117], [230, 111], [252, 110], [268, 109], [268, 118]], wood[4]).blob([[22, 117], [40, 111], [62, 110], [80, 113], [92, 117]], wood[3]);
  p.put(lawn);
  p.line([[118, 97], [140, 100], [260, 100]], leaf[0], 1);
  // Blades of grass, in small tufts of three.
  for (const [x, y] of [[8, 68], [34, 76], [16, 80], [48, 86], [90, 87], [6, 90], [50, 78], [26, 70]]) p.dots([[x, y], [x + 1, y - 1], [x + 2, y], [x + 4, y], [x + 5, y - 1]], grass[2]);
  for (const [x, y] of [[154, 112], [196, 110], [214, 105], [240, 109], [92, 112], [126, 113], [252, 105], [176, 113], [226, 113]]) p.dots([[x, y], [x + 1, y - 1], [x + 1, y - 2], [x + 3, y], [x + 4, y - 1], [x + 6, y]], leaf[1]);
  tree(p, [[12, 63, 12], [21, 62, 8]], [[14, 38, 9, 7], [5, 43, 10, 8], [20, 45, 8, 7], [10, 51, 11, 7], [22, 54, 7, 5], [0, 55, 8, 6]], sun);

  // The cattle.
  const cow = { k: '#38374f', g: cloud[0], G: cloud[1], w: cloud[3], s: cloud[2], p: brick[5], h: skin };
  const graze = (x, y, art) => { const l = p.layer(); l.stamp(x, y, art, cow); l.outline(line); p.put(l); };
  const shadow = (x, y, a) => p.oval(x, y, a, 1.6, grass[2]);
  shadow(28, 96, 15); shadow(68, 88, 13); shadow(98, 87, 10);
  graze(12, 79, `
...................ggggg.....
..........gggGGGGGGGGGGggkkk.
.......gggkkGGGGGGGGGGGkkkkkk
..h..gggkkkkgGGGGGGGGgkkkkkk.k
.h.kggkkkkkkkgGGGGGGgkkkkkkk.k
..kkkkkkkkkkkkggggggkkkkkkkk.k
.kkkkkkkkkkkkkkkkkkkkkkkkkkk.k
.kwkkkkkkkkkkkkkkkkkkkkkkkkk.k
kkwk..kkkkkkkkkkkkkkkkkkkkkk.k
kwwk...kkkkkkkkkkkkkkkkkkkk..k
kwk.....kkkkkkkkkkkkkkkkkkk..k
kkk.....kkk.....pp...kkkkkk...
........kk............kk.kk...
........kk.kk.........kk.kk...
........kk.kk.........kk.kk...
........kk.kk.........kk.kk...
........kk.kk.........kk.kk...`);
  graze(58, 73, `
......kkwwkk.........
....kkkkwwwwwwwkkkkk.
...kkkkkwwwwwwkkkkkkk
.hkkkkkkwwwwwwkkkkkkk
.kkkkkkkkwwwwwwkkkk.w
kkwkkkkkkkwwwwwwwkw.w
kkw..kkkkkwwwwwwwww.k
kkk..skkkwwwwwwwwww.k
.k...ws.wsssssppwww..
.....ww.ww...ppp.ww..
.....w..w.....p..ws..
.....w..w........w.w.
....kk.kk.......kk.kk`);
  graze(89, 76, `
.....wwwwwwwwwww.
...kwwwwkkwwwwwww
.hkwwwwwkkwwwwwww
.wkwwwwwwwwwkkw.w
wwwsswwwwwwwkww.w
wss..wwwwwwwwww.w
.s...wssssssppw..
.....ww.ww..pww..
.....w..w....w.w.
.....w..w....w.w.`);

  // The fence, from the gate at the left to the water.
  const fence = p.layer(), posts = [[1, 97, 17], [28, 96, 16], [54, 95, 15], [77, 93, 13], [96, 92, 12], [112, 92, 11], [126, 92, 11], [138, 92, 10]];
  const rail = (points, c) => fence.line(points.map(([x, y]) => [x, y + 1]), wood[1]).line(points, c);
  for (let r = 0; r < 3; r++) rail(posts.map(([x, y, n]) => [x, y + 2 + (r * (n - 6)) / 2]), wood[5]);
  rail([[4, 110], [15, 99], [27, 109]], skin); rail([[80, 103], [87, 94], [95, 101]], skin);
  for (const [x, y, n] of posts) { const l = p.layer(); l.rect(x, y, n > 11 ? 3 : 2, n, wood[3]).rect(x, y, 1, n, wood[5]); fence.put(l.outline(line)); }
  p.put(fence);

  // Swans, and the rowing boat with its nets.
  const swan = { w: cloud[3], s: cloud[2], o: gold, d: sky[4] };
  const bird = (x, y, flip) => { const l = p.layer(); l.stamp(x, y, `
.www.......
owww.......
...ww......
...ww..www.
..www.wwwww
..wwwwwwwww
..wwwwwwws.
...sssss...`, swan, { flip }); l.outline(line); p.put(l); p.rect(x + 2, y + 9, 8, 1, swan.s).rect(x + 3, y + 11, 5, 1, swan.d); };
  bird(187, 74); bird(202, 77);
  const boat = p.layer();
  boat.rect(228, 71, 3, 3, skin).rect(227, 70, 5, 1, wood[1]).rect(226, 74, 6, 6, brick[4]).rect(230, 75, 2, 5, brick[2]);
  boat.rect(238, 72, 3, 3, skin).dot(229, 72, line).dot(239, 73, line).rect(237, 71, 5, 1, wood[1]).rect(236, 75, 6, 5, cloud[3]).rect(240, 76, 2, 4, cloud[1]);
  boat.poly([[221, 79], [254, 78], [250, 85], [226, 85]], wood[3]).line([[222, 79], [253, 78]], wood[5]).line([[225, 82], [251, 82]], wood[1]);
  p.put(boat.outline(line));
  p.line([[232, 77], [222, 84], [216, 88]], wood[5]);
  p.rect(224, 87, 26, 1, pond[0]).rect(228, 89, 7, 1, brick[3]).rect(238, 89, 8, 1, pond[4]).rect(229, 91, 4, 1, brick[3]);
  return p;
};
