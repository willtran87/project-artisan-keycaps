// After Hiroshige's Evening Snow at Kanbara.
import { Pic, bands, hash, shades, smooth } from './kit.mjs';

const snow = '#f8efdc', soft = '#e2dfd6', pale = '#c3c8cc', dusk = shades('#8d97a6'), wood = shades('#827a7c'), leaf = shades('#5f7470'), ink = '#262433', far = '#5f6779';
const navy = shades('#3f66ad'), straw = shades('#dd9150'), gold = shades('#f0c04c'), rose = shades('#e07f6c'), skin = '#f0bb95';

/** A shape on its own layer, with a line round it. */
function part(p, points, c, edge = ink) { const l = p.layer(); l.poly(points, c); if (edge) l.outline(edge); p.put(l); return l; }
/** A plank wall: dark at the top, paler where the snow light reaches it, with posts. */
function wall(p, points, posts) {
  const l = p.layer(), top = (x) => Math.min(...points.filter((q) => Math.abs(q[0] - x) < 60).map((q) => q[1]));
  l.poly(points, wood[2]);
  l.each((c, x, y) => (y - top(x) > 11 + (x % 4 === 0 ? 4 : 0) ? wood[3] : x % 4 === 0 ? wood[1] : c));
  l.outline(ink);
  p.put(l);
  for (const x of posts) p.line([[x, 0], [x, 113]], (i, j) => (l.has(i, j) ? wood[5] : null)).line([[x + 1, 0], [x + 1, 113]], (i, j) => (l.has(i, j) ? ink : null));
}
/** Pine needles hanging out from under the snow along a line: a level top and a ragged foot. `long` is how far they hang. */
function needles(p, points, long, only) {
  const path = smooth(points, false, 16), x0 = Math.round(path[0][0]), x1 = Math.round(path.at(-1)[0]);
  for (let x = x0; x <= x1; x++) {
    const y = Math.round(path.find((q) => q[0] >= x - 0.01)?.[1] ?? path.at(-1)[1]), n = Math.round(long * [1, 0.6, 0.85, 0.5, 0.95, 0.7][x % 6] * Math.min(1, 0.35 + Math.min(x - x0, x1 - x) / 5));
    for (let j = 0; j < n; j++) if (!only || only(x, y + j)) p.dot(x, y + j, x % 3 === 1 && j > 0 && j < n - 1 ? leaf[3] : leaf[1]);
  }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([dusk[1], dusk[2], dusk[3], dusk[4], dusk[5]], (x, y) => (y + 6) / 58, { soft: 0.5 }));
  const lit = (y0, y1) => bands([snow, soft, pale, dusk[5]], (x, y) => (y - y0) / (y1 - y0), { soft: 0.6 });

  // The hills, white on top and grey below.
  part(p, [[18, 36], [29, 30], [33, 30], [37, 33], [44, 31], [52, 30], [52, 54], [18, 54]], lit(29, 46), far);
  part(p, [[70, 26], [76, 17], [82, 13], [89, 13], [94, 17], [97, 20], [104, 20], [110, 28], [118, 35], [126, 42], [126, 60], [70, 60]], (x, y) => lit(12, 34)(x, y - (x - 76) * 0.42), far);
  part(p, [[32, 48], [40, 39], [50, 30], [54, 25], [58, 22], [62, 22], [70, 25], [78, 26], [90, 26], [96, 33], [102, 38], [109, 43], [122, 55], [122, 64], [32, 64]], lit(30, 56), far);
  for (const [pts, wide] of [[[[64, 26], [71, 28], [78, 30], [85, 34]], [1, 2.6, 2.4, 1]], [[[77, 31], [80, 38], [82, 46], [86, 54]], [1, 2.6, 2.6, 1]], [[[88, 29], [91, 37], [91, 45], [92, 53]], [1, 2.4, 1.6, 1]], [[[97, 40], [96, 46], [98, 52]], 1], [[[100, 24], [104, 29], [107, 34]], 1]]) p.curve(pts, far, wide);

  // Snowy trees behind the village.
  const tree = (x, y, n) => { const l = p.layer(); l.poly([[x, y - n], [x + 2.4, y - n * 0.4], [x + 3, y], [x - 3, y], [x - 2.4, y - n * 0.4]], (i) => (i > x ? pale : snow)); l.outline(far); l.line([[x + 1, y - n * 0.6], [x + 1, y]], leaf[2]); p.put(l); };
  for (const [x, n] of [[38, 7], [44, 9], [50, 11], [56, 13], [62, 15], [68, 17], [74, 14], [80, 9], [98, 8], [104, 12], [110, 9], [116, 13]]) tree(x, 60, n);
  for (const [x, n] of [[47, 6], [53, 7], [59, 8], [65, 8], [71, 9], [77, 7], [84, 7], [89, 8], [94, 9], [101, 9], [107, 9], [113, 11], [119, 10]]) tree(x, 66, n);
  // Two pines behind the gate.
  for (const [x, y, k] of [[157, 32, 1], [181, 37, 0]]) {
    p.curve([[x + 1, y], [x + 3, y + 10], [x + 2, y + 24]], ink, 2);
    needles(p, [[x - 6, y + 10], [x + 2, y + 9], [x + 11, y + 10]], 14);
    const top = p.layer(); for (const [a, b, r] of [[0, 0, 5], [-6, 1 + k, 4], [6, -3 + k, 4], [6, 8, 4], [-4, 9, 3]]) top.oval(x + a, y + b, r, 1.7, snow); top.outline(ink); p.put(top);
    for (const [a, b, r] of [[-6, 3 + k, 4], [6, -1 + k, 3], [6, 10, 3]]) needles(p, [[x + a - r, y + b], [x + a + r, y + b]], 4);
  }

  // The village on the left: snow-covered roofs, one behind the other.
  part(p, [[34, 66], [84, 66], [106, 74], [104, 92], [70, 106], [56, 108], [30, 74]], dusk[4]);
  wall(p, [[30, 74], [82, 78], [82, 92], [72, 93], [44, 90]], [50, 72]);
  part(p, [[92, 64], [100, 64], [107, 73], [104, 82], [96, 82], [88, 72]], bands([snow, soft, pale], (x, y) => (y - 60) / 24, { soft: 0.4 }));
  part(p, [[82, 66], [91, 66], [97, 78], [92, 85], [72, 83]], bands([snow, soft, soft], (x, y) => (y - 62) / 22, { soft: 0.4 }));
  for (const r of [[[70, 61], [81, 61], [71, 82], [54, 79], [63, 63]], [[51, 57], [61, 57], [50, 78], [34, 75], [43, 60]], [[35, 57], [43, 57], [34, 73], [22, 73]]]) {
    const l = part(p, r, snow), [a, b] = [r[1], r[2]];
    p.line([[a[0], a[1] + 1], b], ink, [3.4, 2]);
    p.line([[r[3][0] + 2, r[3][1]], [b[0] - 1, b[1]]], (x, y) => (l.has(x, y) ? pale : null), 2);
  }

  // The big house in the middle.
  part(p, [[122, 57], [159, 57], [159, 61], [122, 61]], wood[1]);
  wall(p, [[121, 64], [159, 64], [159, 83], [121, 88]], [130, 140, 150]);
  part(p, [[124, 39], [153, 39], [162, 57], [118, 57]], bands([snow, snow, soft], (x, y) => (y - 38 + (x - 130) * 0.1) / 21, { soft: 0.4 }));
  part(p, [[119, 60], [160, 60], [164, 65], [116, 65]], snow);
  // The gate beside it.
  wall(p, [[160, 60], [185, 60], [185, 80], [160, 83]], [165]);
  part(p, [[169, 43], [172, 43], [187, 60], [158, 60]], soft);
  p.poly([[170.5, 47], [177, 55], [164, 55]], (x, y) => (x % 2 && y % 2 ? dusk[4] : ink));
  part(p, [[166, 59], [179, 59], [182, 66], [163, 66]], snow);
  // The long house on the right.
  wall(p, [[186, 55], [231, 48], [231, 68], [186, 77]], [194, 202]);
  part(p, [[184, 53], [231, 45], [231, 51], [184, 58]], soft);
  p.poly([[185, 50], [231, 41], [231, 45], [185, 53]], wood[1]);
  part(p, [[184, 50], [189, 39], [194, 32], [212, 26], [234, 20], [234, 42]], bands([snow, snow, soft, pale], (x, y) => (y + x * 0.2 - 66) / 28, { soft: 0.5 }));

  // The road through deep snow.
  part(p, [[56, 107], [72, 102], [98, 93], [120, 88], [160, 83], [186, 77], [210, 70], [234, 65], [234, 118], [56, 118]], bands([snow, snow, snow, soft, pale], (x, y) => (y - 72 + (x - 100) * 0.06) / 46, { soft: 0.6 }));
  // Hedges along it.
  for (const [mound, ...dark] of [
    [[[98, 93], [99, 82], [105, 77], [112, 73], [120, 71], [121, 87]], [[102, 86], [109, 80], [119, 76]], [[101, 91], [109, 87], [119, 84]]],
    [[[71, 101], [72, 92], [76, 88], [83, 88], [90, 91], [92, 95]], [[74, 96], [80, 93], [89, 94]]],
    [[[116, 118], [118, 111], [122, 109], [124, 105], [131, 102], [137, 103], [143, 102], [149, 106], [152, 109], [158, 111], [161, 118]], [[121, 113], [127, 108], [135, 108]], [[138, 109], [145, 107], [152, 113]]],
  ]) { const l = p.layer(); l.blob(mound, snow); l.outline(ink); p.put(l); for (const d of dark) needles(p, d, 7, (x, y) => l.has(x, y)); }

  // The snowed-up tree on the right.
  const t = p.layer();
  t.blob([[209, 40], [213, 34], [213, 24], [217, 17], [222, 14], [227, 18], [234, 14], [236, 76], [228, 68], [222, 72], [213, 66], [209, 58], [212, 50]], snow);
  t.outline(ink);
  p.put(t);
  t.blob([[226, 24], [236, 20], [236, 76], [226, 66], [222, 50]], pale);
  p.put(t);
  for (const [x, y0, y1] of [[221, 22, 70], [228, 26, 68]]) p.line([[x, y0], [x, y1]], ink, 2);
  for (const [x0, y0, x1, y1, n] of [[214, 27, 221, 23, 11], [222, 20, 231, 24, 11], [210, 41, 219, 36, 10], [218, 34, 224, 34, 9], [224, 38, 231, 36, 13], [210, 55, 217, 50, 10], [216, 47, 223, 47, 10], [223, 54, 231, 52, 14], [213, 61, 220, 61, 7]]) needles(p, [[x0, y0], [(x0 + x1) / 2, Math.min(y0, y1) - 1], [x1, y1]], n, (i, j) => t.has(i, j));
  for (const [x0, y0, x1, y1] of [[215, 24, 221, 21], [223, 18, 230, 21], [211, 38, 218, 33], [224, 35, 231, 33], [211, 52, 217, 47], [224, 51, 231, 49]]) p.curve([[x0, y0], [(x0 + x1) / 2, Math.min(y0, y1) - 1], [x1, y1]], snow, 3);

  // The steep bank on the left, with pines bent down under the snow.
  const bank = p.layer();
  bank.poly([[-2, -2], [19, -2], [23, 4], [21, 11], [18, 12], [20, 16], [26, 15], [29, 20], [30, 30], [23, 36], [26, 41], [32, 46], [35, 53], [33, 60], [35, 72], [40, 84], [46, 94], [52, 101], [58, 107], [65, 118], [-2, 118]], bands([dusk[4], pale, soft, snow], (x, y) => (x - y * 0.3 + 34) / 42, { soft: 0.4 }));
  bank.outline(ink);
  p.put(bank);
  for (const [n, ...c] of [[8, [7, -1], [14, 1], [21, 6]], [12, [4, 11], [9, 16], [15, 23], [21, 32]], [8, [19, 18], [24, 21], [29, 27]], [8, [5, 30], [11, 34], [19, 41]], [9, [16, 46], [25, 48], [33, 55]], [11, [13, 55], [21, 60], [28, 66], [34, 76]], [10, [16, 73], [24, 77], [33, 83], [40, 91]], [7, [34, 93], [41, 97], [48, 104]]]) needles(p, c, n, (x, y) => bank.has(x, y));

  // Footprints.
  for (let i = 0; i < 12; i++) { p.dots([[104 + i * 5, 105 - i * 0.9 - (i % 2) * 2], [105 + i * 5, 105 - i * 0.9 - (i % 2) * 2]], pale); }

  // The man with the half-shut umbrella, going down to the left.
  p.line([[87, 84], [86, 110]], straw[1]).line([[88, 84], [87, 110]], ink);
  part(p, [[93, 96], [98, 97], [97, 108], [98, 110], [93, 110], [94, 103]], navy[1]);
  part(p, [[89, 95], [95, 97], [93, 103], [91, 109], [86, 109], [90, 104]], navy[2]);
  part(p, [[89, 93], [99, 96], [97, 100], [92, 98]], rose[4]);
  part(p, [[84, 84], [92, 78], [97, 81], [100, 89], [101, 97], [96, 97], [89, 94], [88, 89], [84, 89]], (x, y) => ((x + y) % 4 === 0 && (x - y + 40) % 4 === 0 ? pale : navy[3]));
  p.poly([[94, 79], [97, 81], [100, 89], [100, 94], [98, 90], [95, 85]], snow);
  const cap = p.layer(), rim = [[75, 65], [76, 71], [77, 77], [79, 83], [82, 89]], tip = [100, 78];
  rim.slice(1).forEach((q, i) => { const r = rim[i]; cap.poly([r, [(r[0] + q[0]) / 2 + 1.6, (r[1] + q[1]) / 2], q, tip], rose[[4, 4, 4, 3][i]]); });
  for (const r of rim.slice(1, 4)) cap.line([r, tip], rose[2]);
  cap.line([[75, 65], [84, 68], [92, 73], [99, 77]], snow, 2.4);
  cap.line([[99, 78], [102, 78]], wood[2]);
  cap.outline(ink);
  p.put(cap);
  // The two going up to the right. One is bent under a straw cape.
  part(p, [[163, 93], [169, 94], [167, 104], [163, 104]], navy[2]);
  part(p, [[171, 90], [175, 90], [176, 98], [172, 99]], navy[3]);
  part(p, [[164, 78], [174, 78], [176, 84], [178, 91], [176, 93], [175, 91], [173, 96], [171, 93], [169, 97], [167, 94], [165, 97], [163, 93], [161, 95], [159, 91], [161, 84]], (x, y) => ((x + (y > 87 ? 1 : 0)) % 3 ? (x > 172 ? straw[3] : straw[4]) : straw[2]));
  p.poly([[162, 80], [168, 80], [167, 84], [165, 83], [164, 88], [162, 85], [161, 88]], snow);
  part(p, [[157, 80], [163, 75], [168, 68], [170, 68], [174, 74], [180, 79], [179, 81], [168, 83], [158, 82]], snow);
  p.poly([[170, 69], [174, 74], [180, 79], [174, 79]], pale).line([[158, 81], [168, 82], [179, 80]], straw[4]);
  // The other, in yellow, has a snowy hat and a pack.
  for (const leg of [[[181, 89], [179, 94], [177, 99]], [[187, 87], [187, 92], [185, 97]]]) { const l = p.layer(); l.line(leg, skin, 2.6); l.outline(ink); p.put(l); }
  part(p, [[182, 70], [188, 70], [191, 76], [191, 86], [187, 90], [180, 92], [177, 88], [180, 81], [180, 75]], gold[4]);
  p.poly([[187, 71], [191, 76], [191, 86], [188, 89], [188, 79]], gold[3]);
  p.line([[184, 78], [189, 81]], straw[2]);
  part(p, [[175, 73], [181, 70], [184, 77], [181, 82], [176, 81]], soft);
  p.rect(177, 73, 4, 2, snow).line([[176, 78], [183, 76]], rose[3]);
  p.rect(186, 68, 4, 4, skin).line([[186, 72], [190, 71], [190, 68]], ink);
  part(p, [[178, 68], [182, 62], [187, 60], [192, 65], [193, 68], [186, 69]], snow);
  p.line([[180, 68], [186, 68], [192, 67]], pale);

  // Falling snow.
  for (let i = 0; i < 420; i++) { const x = Math.floor(hash(i, 1, 0, 9) * w), y = Math.floor(hash(i, 2, 0, 9) * h); p.dot(x, y, snow); if (i % 7 === 0) p.dots([[x + 1, y], [x, y + 1], [x + 1, y + 1]], snow); }
  return p;
};
