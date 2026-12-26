// After Lachaise and Gourdet's design for a painted ceiling, Hotel Candamo.
import { Pic, bands, shades, smooth } from './kit.mjs';

const gold = shades('#d9a04c'), sky = shades('#86b6dc'), leaf = shades('#86a447'), fern = shades('#4f9072'), rose = shades('#e0708a'), line = '#38202a', deep = '#1f3a34', skin = '#f9d0ae', blush = '#e39a80', cloud = ['#a9b2d4', '#cdbfd6', '#f3cdc6', '#fbe3cf', '#fff6e6'];
const { atan2, cos, hypot, min, PI, round, sin } = Math;

/** Winged children, wrapped in cloth. h hair, H lit hair, s skin, r blush, e eye, w wing, W its shade, c cloth, C its folds, L lit cloth. */
const children = {
  glide: `
......www............
.....wwwww...........
....wwwWww...hhhh....
...wwwWwww..hHHhhh...
...wwWwww...hhhssss..
....wWwww...hhssess..
.....www.LL.hhsssrs..
......LLcccc.ssss....
...LLccccCccccss...ss..
.sssccccCcccCcsssssssss
ssssscCCcccCccc.ssssss.
.ssss.cccCCcc........
..sss...cc...........
...ss................`,
  dance: `
.........hhhh....ss
........hHHhhh..sss
.......hhhssss.sss.
.wwww..hhssess.ss..
wwwwww.hhsssrssss..
wwWWwwwLcssscsss...
.wwwWWwLccccccc....
..wwwwLccccCcc.....
....ssLcccCccc.....
..ssssLccCccccc....
.sss..LcCcccCcc....
.ss...LcccCccccc...
.......sss..sss....
......sss....sss...
.....sss......ss...
.....ss............`,
};
const birds = {
  swallow: `
k..........kk.
kk.......kkk..
.kkk...kkkk...
..kkkkkkkk....
...bkkkkkrr...
.bbbwwwwkkro..
bb...www......`,
  dove: `
......ww.......
.....wwww......
....wwwWW...ww.
....wwWW...wwew
wwwwwwwwwwwwwwo
.WWwwwwwwwwww..
....WWWwwww....`,
};
const fleuron = '...k...\n.kk.kk.\nk..o..k\n.kk.kk.\n...k...';

export default (w, h) => {
  const p = new Pic(w, h, bands([sky[3], sky[4], sky[4], sky[5], '#b9d3e8'], (x, y) => (y - 8) / 112 + (132 - x) / 900, { soft: 0.4 }));

  /** A cloud: puffs [x, y, size] in shade, then lit from the top left in ever smaller steps of pink and cream. */
  const puff = (list, tones = [1, 2, 3, 4], flat = 0.62) => tones.forEach((t, i) => { for (const [x, y, r] of list) { const s = r - i * (0.7 + r * 0.05); if (s > 1) p.oval(x - i * 1.6, y - i * 1.7, s * 1.25, s * flat, cloud[t]); } });
  puff([[30, 40, 8], [40, 34, 9], [52, 38, 8], [62, 42, 6], [24, 46, 6]], [0, 1, 2, 3]);
  puff([[78, 22, 7], [88, 18, 9], [100, 20, 10], [112, 17, 9], [122, 21, 7], [94, 26, 8], [132, 17, 6]]);
  puff([[150, 28, 6], [156, 33, 6], [146, 34, 5]], [1, 2, 3]);
  puff([[178, 34, 9], [190, 27, 11], [204, 24, 11], [216, 29, 10], [200, 37, 12], [186, 42, 8], [214, 40, 8], [226, 36, 6]]);
  puff([[176, 74, 9], [188, 66, 11], [202, 72, 13], [218, 66, 12], [230, 72, 10], [208, 60, 10], [240, 78, 8], [192, 80, 10], [216, 80, 10]]);
  puff([[88, 74, 7], [98, 70, 8], [108, 74, 7], [80, 78, 6], [116, 79, 5]], [1, 2, 3, 4]);
  puff([[28, 92, 10], [42, 84, 12], [58, 90, 13], [74, 86, 11], [90, 94, 12], [106, 98, 10], [36, 104, 12], [60, 106, 13], [84, 106, 12]], [0, 1, 2, 3]);
  puff([[140, 98, 8], [152, 92, 11], [166, 88, 11], [178, 96, 10], [160, 104, 12], [186, 104, 8], [146, 107, 8]]);

  // The gilded frame, moulding by moulding from the edge inwards. The lit and dark edges change places at the bottom and right.
  const TOP = 13, SIDE = 18;
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const t = min(y, h - 1 - y), s = min(x, w - 1 - x), side = s / SIDE < t / TOP, d = side ? s : t, far = side ? x > w / 2 : y > h / 2, along = side ? min(y, h - 1 - y) : min(x, w - 1 - x);
    if (d >= (side ? SIDE : TOP)) continue;
    const n = (side ? SIDE : TOP) - 1 - d, lit = far ? gold[3] : gold[6], dark = far ? gold[5] : gold[2], bead = [gold[6], gold[5], gold[3], line][along % 4];
    p.dot(x, y, n === 0 || n === 5 ? line : n === 1 ? dark : n === 2 || (side && n === 3) ? bead : n === 3 || (side && n === 4) ? gold[3] : n === 4 ? lit : n === 6 ? gold[5] : d === 0 ? gold[1] : d === 1 ? gold[5] : gold[3]);
  }
  for (let x = SIDE; x < w - SIDE; x++) p.dot(x, TOP, sky[2]);
  for (let y = TOP; y < h - TOP; y++) p.dot(SIDE, y, sky[2]);
  // A quarter of the ornament, laid down four times: fleurons, a rosette with scrolls in the corner, and half of each cartouche.
  const q = p.layer(), add = (f) => { const l = p.layer(); f(l); q.put(l.outline(line)); }, scroll = (points, wide = [4, 3, 2]) => add((l) => { l.curve(points, gold[4], wide); const was = p.layer().put(l); l.each((c, x, y) => (!was.has(x, y - 1) || !was.has(x - 1, y) ? gold[6] : !was.has(x + 1, y + 1) ? gold[2] : c)); });
  const plume = (l, points, c) => l.poly(smooth(points, true), c);
  for (const x of [44, 56, 68, 80]) q.stamp(x - 3, 2, fleuron, { k: gold[1], o: gold[6] });
  for (const y of [37]) q.stamp(3, y - 2, fleuron, { k: gold[1], o: gold[6] });
  scroll([[16, 6], [24, 1], [32, 3], [35, 6], [31, 8], [29, 5]], [5, 4, 3, 2, 2]); scroll([[6, 14], [1, 20], [4, 27], [8, 30], [10, 26], [7, 24]], [5, 4, 3, 2, 2]);
  add((l) => { for (let i = 0; i < 8; i++) { const t = (i * PI) / 4; l.oval(10 + 7 * cos(t), 8 + 6 * sin(t), 3.4, 2.8, gold[4]); } const was = p.layer().put(l); l.each((c, x, y) => (!was.has(x - 1, y - 1) ? gold[6] : !was.has(x + 1, y + 1) ? gold[2] : c)); for (let i = 0; i < 8; i++) { const t = ((i + 0.5) * PI) / 4; l.line([[10 + 4 * cos(t), 8 + 4 * sin(t)], [10 + 8 * cos(t), 8 + 7 * sin(t)]], gold[2]); } l.oval(10, 8, 3.4, 3, line).oval(10, 8, 2.6, 2.2, rose[4]).dots([[9, 7], [10, 7], [9, 8]], rose[6]); });
  scroll([[112, 6], [104, 7], [98, 4], [92, 1]], [6, 5, 3, 1]); scroll([[6, 52], [7, 46], [4, 42], [1, 40]], [6, 5, 3, 1]);
  add((l) => l.oval(131.5, 1, 26, 6.6, gold[4]).ring(131.5, 1, 26, 6.6, gold[6]).ring(131.5, 1, 24.6, 5.4, gold[2]).oval(131.5, 0, 22, 4.4, line).oval(131.5, 0, 21, 3.4, sky[4]).oval(131.5, 0, 14, 1.4, sky[6]));
  add((l) => l.oval(1, 62, 7.6, 13, gold[4]).ring(1, 62, 7.6, 13, gold[6]).ring(1, 62, 6.4, 11.6, gold[2]).oval(0, 62, 5.4, 9.6, line).oval(0, 62, 4.4, 8.6, sky[4]).oval(0, 62, 2, 5, sky[6]));
  p.put(q).put(q, 0, 0, { flip: true }).put(q, 0, 0, { over: true }).put(q, 0, 0, { flip: true, over: true });
  // Greenery and a rose or two inside the cartouches, the same on every side.
  const green = p.layer();
  for (const [x, y, a, b, c] of [[113, 1, 2, 1, 1], [116, 2, 2, 1, 3], [121, 3, 3, 0.6, 1], [119, 1, 2, 1, 4], [126, 3, 2, 0.4, 3], [1, 54, 1, 1, 1], [3, 56, 1, 1.4, 3], [2, 58, 1, 1, 4], [4, 60, 0.4, 1.4, 1]]) green.oval(x, y, a, b, fern[c]);
  green.rect(123, 1, 2, 2, rose[4]).dot(123, 1, rose[6]).rect(1, 56, 2, 2, rose[4]).dot(1, 56, rose[6]);
  for (const [flip, over] of [[false, false], [true, false], [false, true], [true, true]]) p.put(green, 0, 0, { flip, over });

  /** A garland: a stem with leaves in pairs along it, and roses. */
  const garland = (stems, roses, tone = leaf) => {
    const l = p.layer();
    for (const [n, c] of stems.entries()) {
      const s = smooth(c, false, 16); l.line(s, tone[1]); let d = 0, k = n;
      s.forEach(([x, y], i) => { if (!i) return; const [u, v] = s[i - 1]; d += hypot(x - u, y - v); if (d < 5) return; d = 0; k++; const t = atan2(y - v, x - u) + (k & 1 ? 1 : -1) * 0.9, size = 4.5 + (k % 3), at = (a, b) => [x + a * cos(t) - b * sin(t), y + a * sin(t) + b * cos(t)], c2 = k % 4 === 3 ? fern : tone; plume(l, [[0, 0], [size * 0.5, -1.9], [size, 0], [size * 0.5, 1.9]].map((a) => at(...a)), c2[k % 3 ? 4 : 3]); l.line([at(0, 0), at(size * 0.7, 0)], c2[k % 3 ? 2 : 1]); });
    }
    for (const [x, y] of roses) l.oval(x, y, 3, 2.6, rose[4]).dots([[x - 1, y - 2], [x, y - 2], [x - 2, y - 1], [x - 2, y]], rose[6]).dots([[x, y], [x + 1, y], [x + 1, y - 1], [x, y + 1], [x + 2, y + 1], [x + 1, y + 2], [x, y + 2]], rose[2]);
    p.put(l.outline(deep), 0, 0, { only: (x, y) => x >= SIDE - 3 && y >= TOP - 2 && x < w - SIDE + 3 && y < h - TOP + 2 });
  };
  garland([[[22, 50], [20, 38], [23, 28], [21, 18], [32, 16], [46, 15], [60, 17], [74, 14]], [[44, 16], [50, 20], [53, 27]], [[74, 14], [90, 16], [104, 14]]], [[52, 17], [24, 22]]);
  garland([[[190, 15], [204, 17], [218, 15], [232, 17], [241, 18], [242, 30], [240, 42], [241, 54]], [[206, 17], [202, 23], [196, 26]], [[166, 14], [178, 16], [190, 15]]], [[214, 17], [239, 22], [241, 40]]);
  garland([[[22, 64], [24, 74], [21, 84], [23, 96], [21, 107], [34, 109], [48, 107], [62, 109], [76, 105], [82, 101]], [[24, 74], [28, 80], [27, 87]]], [[23, 86], [28, 107], [52, 107]]);
  garland([[[243, 78], [239, 86], [242, 96], [238, 106], [226, 109], [212, 107], [198, 109], [182, 107], [168, 108]], [[238, 106], [230, 101], [222, 101]]], [[232, 105], [194, 107], [241, 94]]);
  garland([[[104, 110], [118, 108], [132, 110], [146, 106], [154, 102]]], [[130, 108]]);

  // Birds carrying a spray of flowers in the middle, others far off, and the children with their scarves.
  const place = (x, y, art, key, flip = false) => p.put(p.layer().stamp(x, y, art, key, { flip }).outline(line));
  garland([[[112, 72], [116, 65], [124, 62], [134, 63], [141, 67], [143, 72]], [[124, 62], [122, 70]], [[134, 63], [134, 72]]], [[126, 62], [133, 60], [138, 64]], fern);
  const wing = { k: '#3f4f78', b: '#5f78a8', w: cloud[4], W: cloud[1], r: '#e8804c', o: gold[4], e: line };
  place(108, 53, birds.swallow, wing); place(138, 50, birds.swallow, wing, true);
  place(84, 38, birds.dove, wing); place(70, 58, birds.dove, wing, true); place(166, 44, birds.dove, wing);
  const child = (cloth, hair) => ({ h: gold[hair], H: gold[hair + 2], s: skin, r: blush, e: line, w: cloud[4], W: cloud[1], c: cloth[4], C: cloth[2], L: cloth[5] });
  place(38, 53, children.glide, child([0, 0, wing.k, 0, sky[2], sky[3]], 1));
  place(150, 72, children.dance, child(rose, 2)); place(172, 82, children.dance, child(gold, 1), true);
  place(194, 40, children.glide, child(fern, 2), true);
  return p;
};
