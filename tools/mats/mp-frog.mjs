// After Matsumoto Hoji's frog, from the Meika Gafu.
import { Pic, bands, hash, shades, smooth } from './kit.mjs';

const paper = shades('#ead9b6'), ink = shades('#9c8b7d'), seal = shades('#cf4a3a');
const light = '#f5ead1', fibre = '#f0e2c4', dark = ink[0], body = ink[2], thin = ink[3];

export default (w, h) => {
  const p = new Pic(w, h, paper[4]);
  // A few long fibres in the paper, hardly lighter than it.
  for (let i = 0; i < 27; i++) {
    const x = 8 + (i % 9) * 30 + hash(i, 1, 0, 9) * 14, y = 8 + Math.floor(i / 9) * 42 + hash(i, 2, 0, 9) * 30, t = (hash(i, 3, 0, 9) - 0.5) * 1.1, n = 10 + hash(i, 4, 0, 9) * 9, bend = (hash(i, 5, 0, 9) - 0.5) * 7;
    p.curve([[x - Math.cos(t) * n, y - Math.sin(t) * n], [x, y + bend], [x + Math.cos(t) * n, y + Math.sin(t) * n]], fibre);
  }

  // The belly: a big pale egg.
  p.blob([[36, 64], [42, 53], [52, 45], [66, 43], [78, 48], [88, 51], [92, 62], [91, 74], [84, 90], [72, 103], [56, 107], [44, 102], [35, 92], [34, 78]], light);

  // The brush: the head and the back, thinner and drier towards the feet.
  const f = p.layer(), wet = bands([body, body, thin], (x, y) => (y - 34 + (x - 30) * 0.12) / 74, { soft: 0.5 });
  f.poly([...smooth([[40, 26.5], [47, 28], [52, 31], [61, 31.6], [70, 30], [75, 27.4], [79, 26.8], [83, 29], [84.6, 34], [84.8, 41], [86, 46], [87, 50]]), ...smooth([[84, 51], [79, 46.5], [72, 43.4], [64, 42.6], [56, 43.4], [48, 47], [42, 51.6], [37.4, 58], [34, 64], [34.4, 74], [35, 84], [34.6, 92], [38, 97], [45, 101], [40, 106], [26, 108], [12, 106], [7, 100], [6.4, 92], [10, 83], [15, 75], [17, 66], [23, 60], [26, 52], [28, 43], [29.6, 34], [33, 28.6]]), [40, 26.5]], wet);
  // Fingers and toes, short and round.
  for (const [c, r] of [[[[42, 101], [47, 105], [51, 110]], [6, 5.4, 4.4]], [[[36, 102], [40, 109], [44, 114]], [8, 6.4, 5]], [[[30, 102], [32, 108], [33, 112.4]], [7, 6, 5]], [[[25, 100], [27, 106], [27.4, 110]], [6, 5, 4]], [[[17, 100], [20, 105], [22, 108]], [7, 6, 5]], [[[11, 100], [14, 106], [15.4, 109.4]], [8, 6.4, 5]], [[[8, 98], [8.6, 103], [9, 105]], [5, 5, 4]]]) f.curve(c, wet, r);
  // One thin stroke closes the belly at the right, and the other foot hangs behind it.
  f.blob([[91, 76], [94.4, 80], [95, 87], [97, 94], [95, 101], [91, 103], [89, 100.4], [85.6, 105], [82, 106], [81.6, 102], [79, 101], [79.4, 98], [85, 88]], thin);
  f.curve([[86, 49], [90, 53], [92, 60], [92.4, 67], [90, 75], [85.6, 84], [80, 93.6], [72, 102], [63, 105.4], [54, 107]], (x, y) => (y < 74 ? body : thin), [2, 2.6, 2.6, 2, 2.6, 3, 3, 3, 2]);

  f.curve([[90.6, 78], [87, 86], [83, 93], [78, 99]], light);

  // Bare paper where the brush ran dry: between the legs, between the fingers and down the arm.
  for (const c of [[[20, 73], [19.6, 84], [21, 95], [23, 103]], [[89, 99], [90, 95]], [[82, 101], [84, 96]]]) f.curve(c, light);
  for (const c of [[[23, 103], [24.4, 107], [25, 113]], [[42, 104], [45, 108], [48.6, 113]], [[36, 106], [37.6, 110], [39, 115]], [[29, 105], [30, 109], [30, 113]], [[17, 105], [18.4, 108], [19, 112]], [[89, 99], [88.6, 101], [88, 104]]]) f.curve(c, paper[4], [1, 1.4, 2.2]);
  for (const [a, b] of [[[26, 88], [26, 92]], [[29, 93], [28, 99]], [[33, 97], [31, 101]], [[36, 100], [36, 103]], [[13, 98], [14, 102]], [[91, 88], [92, 93]]]) f.line([a, b], light);
  // Longer streaks along the stroke, where the ink is only thinner.
  for (const c of [[[32, 40], [30, 50], [27, 60]], [[36, 46], [33, 54], [30, 63]], [[23, 66], [22, 74], [22, 82]], [[31, 68], [31, 78], [30, 86]], [[14, 82], [11, 90], [11, 96]], [[54, 34], [62, 35], [69, 34]], [[56, 39], [64, 39], [70, 39]]]) f.curve(c, thin);
  // The dry rim: little bites out of the outer edge, close together where the brush was lifted.
  const rim = f.layer(); rim.put(f); rim.outline('#000000', { inside: true });
  f.each((c, x, y) => (rim.get(x, y) === '#000000' && hash(x >> 1, y >> 1, 0, 4) < 0.1 + y / 420 ? (c === thin ? ink[5] : thin) : c));

  // Crumbs left between the fingers go back to paper.
  const inked = (x, y) => f.has(x, y) && f.get(x, y) !== paper[4];
  f.each((c, x, y) => (y > 102 && [[1, 0], [-1, 0], [0, 1], [0, -1]].filter(([i, j]) => inked(x + i, y + j)).length < 2 ? paper[4] : c));

  // Two round eyes, and the wide mouth turned down.
  for (const [x, y] of [[41.5, 35.5], [78, 34.5]]) f.oval(x, y, 5, 5, light).oval(x, y, 3.8, 3.8, dark);
  f.curve([[34.6, 64], [37.4, 58.4], [42, 52], [48, 47.4], [56, 43.8], [64, 43], [72, 43.8], [79, 47], [84.4, 51.6]], light, 1.8);
  f.curve([[36.4, 65], [39, 60.6], [43, 54.6], [49, 49.2], [56, 46], [63, 45], [70, 45.6], [76, 48.2], [80, 51], [83.6, 54.4]], dark, [4.4, 3.2, 2.4, 1.6, 1.4, 1.4, 1.8, 2.6, 3.6]);
  p.put(f);

  // A plain red seal over his head.
  const s = p.layer();
  for (const [k, c] of [[0, seal[4]], [1.6, paper[4]], [2.6, seal[4]]]) s.poly([[20 + k, 4 + k], [32 - k, 4 + k], [34 - k, 6 + k], [34 - k, 11], [35.4 - k, 14], [35.4 - k, 22 - k], [33 - k, 24.4 - k], [19 + k, 24.4 - k], [17 + k, 22 - k], [17 + k, 14], [18.4 + k, 11], [18.4 + k, 6 + k]], c);
  p.put(s);
  return p;
};
