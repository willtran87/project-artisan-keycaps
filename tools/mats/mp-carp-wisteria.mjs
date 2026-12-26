// After Yoshitoshi's Carp and Wisteria.
import { Pic, shades, smooth } from './kit.mjs';

const { abs, cos, hypot, max, min, sin } = Math;
const ink = '#2c2430', paper = '#f0ead0', mist = '#dfe3c8', deep = '#cbd8c4', water = shades('#7fbfca'), blush = shades('#f6dcba'), scale = '#cda484', grey = shades('#8b8580'), rust = shades('#e8693f'), gold = shades('#e2a93c');
const bark = shades('#a8937f'), leaf = shades('#2f8f6a'), lilac = shades('#8f9fd8'), cream = shades('#e9e3b0'), red = '#d8382f';

/** Where you are at a part (0 to 1) of the way along a line. */
function along(points) {
  const pts = smooth(points), far = [0];
  for (let i = 1; i < pts.length; i++) far.push(far[i - 1] + hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  return (u) => { const d = max(0, min(1, u)) * far.at(-1); let i = 1; while (i < pts.length - 1 && far[i] < d) i++; const t = (d - far[i - 1]) / (far[i] - far[i - 1] || 1); return [0, 1].map((j) => pts[i - 1][j] + (pts[i][j] - pts[i - 1][j]) * t); };
}
const mid = (a, b, t) => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t];

/** A fin: a clean fan from its root (two points) out to its edge, with rays. */
function fin(p, [a, b], edge, [fill, ray], n = 6, reach = 0.88) {
  const l = p.layer(), out = along(edge);
  l.poly([a, ...smooth(edge), b], fill);
  for (let i = 1; i < n; i++) l.line([mid(a, b, i / n), mid(mid(a, b, i / n), out(i / n), reach)], ray);
  l.outline(ink); p.put(l);
}

/** A carp's body between the line of its back and that of its belly. `tones` go from back to belly as [from, colour, colour of the scales' edges]. */
function carp(p, { back, belly, tones, face = tones, from = 0.2, d = 7, marks }) {
  const l = p.layer(), a = along(back), b = along(belly), at = (u, v) => mid(a(u), b(u), v), n = 60, us = Array.from({ length: n + 1 }, (_, i) => i / n);
  const tone = (v) => tones.findLast(([t]) => t <= v) ?? tones[0], wide = (u) => hypot(a(u)[0] - b(u)[0], a(u)[1] - b(u)[1]) || 1;
  const strips = (list, to) => list.forEach(([v, c], i) => l.poly([...us.map((u) => at(u * to, v)), ...us.toReversed().map((u) => at(u * to, list[i + 1]?.[0] ?? 1))], c));
  strips(tones, 1); strips(face, from);
  let long = 0; for (let i = 1; i <= n; i++) { const [x, y] = at(i / n, 0.5), [i0, j0] = at((i - 1) / n, 0.5); long += hypot(x - i0, y - j0); }
  // Scales: two sets of slanting lines that cross along the middle of the fish, the same size from head to tail.
  const net = p.layer().put(l).each(() => 'body');
  for (let s = -9 * d; s < long + 9 * d; s += d) for (const side of [1, -1]) for (const way of [1, -1]) {
    let path = [], u = s / long, v = 0.5;
    for (let k = 0; k < 99 && v > -0.02 && v < 1.02; k++) { if (u >= from - 0.05 * (1 - (2 * v - 1) ** 2)) path.push(at(u, v)); u += (way * 0.6) / long; v += (side * 0.66) / wide(u); }
    if (path.length > 1) net.line(path, (x, y) => (l.has(x, y) ? 'edge' : null));
  }
  net.line(Array.from({ length: 21 }, (_, i) => at(from - 0.05 * (1 - (i / 10 - 1) ** 2), i / 20)), (x, y) => (l.has(x, y) ? ink : null));
  // Every scale has one flat tone, so the shade steps down the side scale by scale.
  const each = (odd, f) => { for (let k = 0; k * d < long * 2; k++) for (let m = -8; m <= 8; m++) if (((k + m) & 1) === odd) { const u = (k * d) / 2 / long, v = 0.5 + (m * d * 0.55) / wide(u); if (u > from && u < 1 && v > 0 && v < 1) f(v, ...at(u, v).map(Math.round)); } };
  each(1, (v, x, y) => { if (net.get(x, y) === 'body') net.fill(x, y, tone(v)[1]); });
  const line = new Map(tones.map(([, c, e]) => [c, e]));
  l.each((c, x, y) => { const t = net.get(x, y); return t === 'edge' ? line.get(c) : t === 'body' ? c : t; });
  if (marks) each(0, (v, x, y) => { if (v > marks[0] && v < marks[1]) l.dots([[x, y], [x + 1, y], [x, y + 1]], (i, j) => (l.has(i, j) ? marks[2] : null)); });
  l.outline(ink); p.put(l);
}
/** A round eye, and a bigger one for the big fish. */
const eye = (p, x, y, c = gold[5]) => p.stamp(x - 3, y - 3, '.kkkk.\nkWoook\nkokkok\nkokkok\nkoookk\n.kkkk.', { k: ink, o: c, W: '#fff6e6' });
const bigEye = (p, x, y) => p.stamp(x - 3, y - 3, '..kkkk.\n.kwwwwk\nkwookwk\nkwokkok\nkwokkok\n.kwoowk\n..kkkk.', { k: ink, o: gold[4], w: '#fff6e6' });

/** Wisteria: an open flower, its hood over two darker lips, and a closed bud. */
const flower = (p, x, y, c, flip) => p.stamp(x, y, '..kkk..\n.kaabk.\nkaabbbk\nkbyybck\n.kcckck\n..kk.k.', { k: c[1], a: c[6], b: c[5], c: c[3], y: cream[5] }, { flip });
const bud = (p, x, y, c, flip) => p.stamp(x, y, '.kk.\nkabk\nkbck\n.kck\n..k.', { k: c[1], a: c[6], b: c[5], c: c[3] }, { flip });
/** A hanging bunch: `rows` lists for each row the flowers' places left and right of the stem, a bud where it is a half. */
function bunch(p, x, y, rows, c) {
  p.line([[x, y - 3], [x + 1, y + rows.length * 3.4], [x, y + rows.length * 5]], leaf[3]);
  rows.forEach((row, r) => row.forEach((o) => { if (o % 1) { p.line([[x, y + r * 5], [x + o, y + r * 5 + 1]], leaf[3]); bud(p, x + Math.trunc(o) - 1, y + r * 5, c, o < 0); } else flower(p, x + o - 3, y + r * 5 + (abs(o) > 4 ? 1 : 0), c, o < 0); }));
}

export default (w, h) => {
  const p = new Pic(w, h, paper), pale = [blush[6], blush[3]];
  // The water: broad quiet areas between a few long blue curves.
  p.blob([[-10, 40], [20, 32], [60, 20], [100, 8], [160, 4], [200, 8], [180, 20], [130, 20], [90, 24], [50, 34], [20, 42], [10, 52], [20, 64], [50, 76], [90, 86], [130, 92], [110, 100], [60, 92], [20, 84], [-10, 70]], mist);
  p.blob([[-10, 104], [20, 112], [60, 122], [100, 130], [-10, 130]], deep);
  p.blob([[150, 108], [190, 104], [230, 98], [270, 86], [270, 130], [140, 130]], deep);
  p.blob([[178, 24], [200, 30], [196, 60], [230, 80], [270, 62], [270, 84], [230, 96], [186, 100], [150, 98], [190, 88], [186, 60]], mist);
  const tide = (points, wide) => { p.curve(points.map(([x, y]) => [x, y + 1]), water[6], [1, wide + 1, wide + 1, 1]); p.curve(points, water[4], [1, wide - 1, 1]); };
  for (const [points, wide] of [
    [[[-2, 24], [30, 15], [60, 10], [88, 6], [130, 5]], 3], [[[-2, 40], [20, 32], [50, 22], [90, 18], [140, 20]], 3], [[[60, 27], [36, 34], [18, 41], [10, 50], [14, 62], [30, 74], [52, 81], [88, 92]], 3],
    [[[-2, 60], [14, 69], [34, 76], [60, 80], [88, 86], [120, 90]], 3], [[[-2, 102], [12, 110], [30, 116], [60, 124]], 4], [[[60, 92], [90, 98], [120, 101], [150, 104], [190, 104], [230, 98], [266, 88]], 4],
    [[[140, 86], [170, 92], [200, 89], [230, 82], [250, 74], [266, 62]], 3], [[[176, 46], [190, 56], [210, 60], [240, 58]], 3],
  ]) tide(points, wide);

  // The orange carp at the top left, with its mouth open.
  fin(p, [[25, 41], [28, 51]], [[18, 36], [9, 34], [3, 37], [10, 42], [6, 48], [12, 50], [20, 49]], [rust[6], rust[3]], 7);
  carp(p, { back: [[72, 16], [66, 18], [60, 21], [52, 24], [44, 29], [36, 35], [28, 39], [23, 43]], belly: [[72, 36], [66, 41], [60, 46], [50, 49], [40, 51], [32, 52], [26, 51]],
    tones: [[0, rust[3], rust[1]], [0.24, rust[4], rust[2]], [0.62, blush[6], blush[2]]], from: 0.2, d: 7, marks: [0.1, 0.8, red] });
  const head = p.layer();
  head.blob([[62, 19], [68, 17], [73, 17], [78, 15], [81, 18], [81, 23], [76, 25], [84, 25], [82, 29], [76, 32], [70, 38], [65, 41], [61, 38], [59, 29]], blush[6]);
  head.blob([[60, 20], [68, 16], [73, 17], [78, 14], [82, 18], [81, 23], [76, 25], [70, 28], [66, 33], [61, 38], [58, 30]], rust[3]);
  head.outline(ink); p.put(head);
  p.curve([[82, 23], [76, 25], [80, 28], [83, 27]], ink).curve([[72, 32], [76, 31], [78, 29]], blush[3]).curve([[68, 35], [71, 35], [74, 33]], blush[3]);
  for (const x of [0, 2, 4]) p.curve([[60 + x, 35 - x], [61 + x, 30 - x], [65 + x * 0.6, 27 - x]], red); eye(p, 70, 21);
  fin(p, [[58, 41], [66, 40]], [[57, 47], [59, 54], [63, 58], [67, 56], [67, 48]], pale, 6);

  // The grey carp behind the pale one: its tail shows on the far side.
  fin(p, [[102, 55], [109, 47]], [[101, 46], [104, 40], [106, 39], [107, 43], [110, 46]], pale, 4);
  fin(p, [[181, 27], [187, 32]], [[187, 21], [190, 15], [187, 10], [194, 1], [198, 5], [196, 15], [192, 25]], pale, 6);
  carp(p, { back: [[88, 74], [91, 66], [98, 57], [106, 49], [116, 43], [130, 38], [150, 35], [164, 31], [174, 28], [182, 26], [187, 29]], belly: [[91, 79], [100, 79], [108, 75], [116, 70], [128, 62], [142, 60], [156, 50], [166, 41], [176, 41], [183, 36], [187, 31]],
    tones: [[0, grey[1], ink], [0.2, grey[2], grey[0]], [0.48, grey[4], grey[2]], [0.76, blush[5], grey[3]]], face: [[0, grey[1]], [0.28, grey[2]], [0.62, grey[4]], [0.88, grey[5]]], from: 0.2, d: 6 });
  p.curve([[112, 66], [108, 68], [107, 74]], ink).curve([[95, 78], [98, 80], [101, 82]], ink).line([[89, 70], [91, 71]], ink); eye(p, 102, 72);
  fin(p, [[114, 69], [113, 73]], [[122, 67], [130, 71], [134, 78], [131, 81], [122, 79]], pale, 6);

  // The gold carp under it.
  fin(p, [[202, 78], [203, 84]], [[208, 76], [214, 75], [221, 72], [216, 78], [222, 79], [212, 83]], [gold[6], gold[3]], 5);
  fin(p, [[163, 85], [170, 87]], [[165, 91], [172, 93], [174, 91]], pale, 3);
  carp(p, { back: [[129, 65], [132, 61], [138, 59], [146, 63], [154, 67], [168, 72], [182, 77], [194, 80], [204, 78]], belly: [[130, 68], [135, 73], [142, 77], [152, 83], [166, 87], [178, 88], [192, 87], [204, 84]],
    tones: [[0, gold[3], gold[1]], [0.3, gold[4], gold[2]], [0.68, gold[6], gold[3]]], from: 0.21, d: 6 });
  p.curve([[146, 63], [142, 68], [144, 73], [142, 76]], ink); eye(p, 136, 67, blush[6]);
  fin(p, [[142, 78], [148, 81]], [[142, 85], [146, 92], [150, 92], [152, 87]], [gold[6], gold[3]], 4);

  // The big pale carp over them both, with the water blue round its back.
  p.curve([[107, 34], [106, 26], [110, 20], [118, 18], [132, 20], [146, 24]], water[6], [2, 4, 4, 2]).curve([[176, 46], [186, 53], [196, 58], [210, 59]], water[6], [2, 5, 2]);
  fin(p, [[219, 60], [219, 69]], [[228, 54], [240, 52], [248, 56], [255, 63], [244, 63], [236, 64], [241, 69], [230, 71]], pale, 8);
  fin(p, [[142, 28], [154, 33]], [[150, 24], [160, 24], [165, 28], [160, 32]], pale, 5);
  fin(p, [[156, 38], [190, 62]], [[166, 39], [176, 44], [174, 47], [182, 51], [181, 53], [190, 58]], pale, 8);
  carp(p, { back: [[109, 28], [111, 24], [116, 22], [124, 23], [134, 25], [146, 29], [156, 35], [166, 44], [178, 53], [190, 60], [204, 62], [221, 60]], belly: [[110, 30], [113, 37], [118, 43], [124, 47], [132, 55], [142, 61], [154, 67], [170, 74], [186, 77], [202, 75], [221, 69]],
    tones: [[0, '#fff6e6', scale], [0.2, blush[6], scale], [0.75, blush[5], blush[2]]], from: 0.2, d: 8 });
  p.curve([[124, 32], [118, 37], [119, 42], [124, 44]], ink).curve([[113, 23], [114, 26], [112, 28]], blush[2]).curve([[117, 37], [122, 38], [126, 41]], blush[2]).curve([[116, 40], [120, 41], [124, 43]], blush[2]);
  p.curve([[108, 28], [111, 29], [113, 28]], ink).dots([[116, 25], [117, 25]], ink); bigEye(p, 115, 33);
  fin(p, [[122, 48], [127, 48]], [[116, 58], [114, 66], [118, 70], [124, 67], [129, 57]], pale, 6);
  fin(p, [[147, 65], [159, 71]], [[151, 75], [156, 81], [160, 80]], pale, 5);

  // The dark carp curving round the left side.
  fin(p, [[12, 87], [16, 98]], [[8, 92], [6, 99], [9, 104], [14, 102]], pale, 4);
  fin(p, [[88, 104], [88, 118]], [[98, 102], [106, 106], [114, 108], [106, 113], [112, 120], [114, 126], [100, 124]], pale, 8);
  carp(p, { back: [[23, 53], [17, 54], [13, 60], [11, 66], [10, 73], [10, 83], [13, 94], [19, 105], [27, 113], [38, 119], [52, 122], [66, 122], [78, 120], [90, 118]], belly: [[23, 53], [28, 57], [31, 66], [33, 75], [40, 84], [45, 94], [50, 102], [58, 106], [68, 107], [78, 106], [90, 104]],
    tones: [[0, grey[1], ink], [0.2, grey[2], grey[0]], [0.42, grey[4], grey[2]], [0.68, blush[5], grey[3]]], face: [[0, grey[1]], [0.34, grey[2]], [0.62, grey[4]], [0.88, grey[5]]], from: 0.2, d: 7 });
  p.curve([[30, 67], [25, 66], [22, 70], [26, 75], [32, 74]], ink).curve([[25, 70], [28, 73]], grey[2]).curve([[27, 68], [31, 72]], grey[2]);
  p.curve([[15, 56], [13, 53], [15, 51]], ink).curve([[28, 57], [32, 58], [34, 56]], ink).curve([[19, 57], [22, 58], [25, 57]], ink); eye(p, 24, 62);
  fin(p, [[34, 74], [35, 79]], [[42, 69], [50, 69], [54, 74], [50, 80], [42, 81]], pale, 6);
  fin(p, [[28, 93], [56, 107]], [[33, 102], [44, 109], [58, 110], [76, 104]], [blush[5], grey[2]], 7);

  // The spotted carp at the lower right.
  fin(p, [[243, 78], [247, 83]], [[246, 69], [251, 60], [252, 68], [258, 64], [257, 74], [252, 81]], pale, 6);
  fin(p, [[201, 100], [206, 97]], [[200, 94], [206, 91], [207, 95]], pale, 3);
  fin(p, [[212, 95], [236, 86]], [[218, 88], [224, 86], [224, 89], [234, 85]], pale, 6);
  fin(p, [[238, 98], [231, 110]], [[241, 101], [239, 107], [235, 111]], pale, 4);
  carp(p, { back: [[193, 118], [194, 112], [199, 104], [206, 97], [216, 93], [228, 88], [237, 84], [244, 77]], belly: [[196, 125], [206, 124], [218, 116], [228, 110], [236, 100], [242, 91], [248, 82]], tones: [[0, blush[6], blush[3]], [0.72, blush[5], blush[2]]], from: 0.26, d: 7, marks: [0.1, 0.8, '#ee8672'] });
  for (const [x, y, r] of [[208, 101, 2.4], [217, 101, 2], [213, 106, 1.8], [205, 109, 2.2], [197, 113, 2]]) { p.oval(x, y, r + 1, r + 1, grey[2]); p.oval(x, y, r - 0.4, r - 0.4, ink); }
  p.curve([[207, 111], [212, 115], [211, 121]], ink);
  for (const x of [0, 2, 4]) p.curve([[206 + x, 121 - x], [208 + x, 118 - x], [211, 117 - x * 0.6]], red); eye(p, 201, 119);
  fin(p, [[212, 119], [217, 116]], [[220, 112], [228, 116], [230, 123], [222, 126]], pale, 5);

  // Wisteria: the branches, then the bunches of flowers.
  const wood = p.layer();
  wood.curve([[250, -2], [241, 10], [243, 18], [236, 24], [224, 36], [218, 48], [215, 58], [204, 63], [192, 71], [178, 82], [166, 90], [160, 100]], bark[4], [5, 4, 3, 1.6]);
  wood.curve([[230, -2], [224, 18], [210, 29], [198, 40], [192, 54], [187, 65], [180, 70], [177, 84], [174, 91]], bark[4], [2.4, 3, 2.4, 1.4]);
  wood.curve([[179, 81], [170, 84], [164, 83]], bark[4], [2, 1]).curve([[166, 90], [170, 95], [176, 94]], bark[4], [2, 1]).curve([[162, 95], [156, 100], [150, 102]], bark[4], [2, 1]);
  wood.curve([[266, 4], [252, 8], [242, 14]], bark[4], [3, 2]);
  wood.rim(() => bark[6], () => bark[2]).outline(ink); p.put(wood);
  bunch(p, 213, 2, [[-6, 1, 7], [-3, 4], [-7.5, 0, 6], [-3, 4.5], [1, -5.5], [-1, 4.5], [-4.5, 1], [2.5]], cream);
  bunch(p, 251, 4, [[-4, 3], [0, 6], [-3.5, 2.5]], lilac);
  bunch(p, 252, 25, [[-6, 0, 6], [-3, 3, 8.5], [-6, 1], [-2, 5], [-5.5, 2], [-1, 4.5], [1.5]], lilac);
  bunch(p, 227, 38, [[-8, -1, 6], [-11, -4, 3, 10], [-7, 0, 7], [-11, -4, 3, 9], [-7, 0, 6.5], [-3, 4], [-7.5, 0, 5.5], [-3.5, 2], [-5.5, 1, 6.5], [-2.5, 3.5], [-0.5]], lilac);

  // The dark green plant at the bottom, with a few withered leaves over it.
  const leafy = (x, y, t, size, c) => {
    const l = p.layer(), at = ([a, b]) => [x + (a * cos(t) - b * sin(t)) * size, y + (a * sin(t) + b * cos(t)) * size];
    l.poly([[-1, -1], [3, -4], [5, -2], [8, -5], [10, -2], [17, 0], [10, 2], [8, 5], [5, 2], [3, 4], [-1, 1]].map(at), c[3]);
    l.rim(() => c[4], () => c[2]); l.line([[0, 0], [14, 0]].map(at), c[5]); l.outline(c[0]); p.put(l);
  };
  p.curve([[140, 126], [138, 112], [134, 103], [135, 98]], bark[2], 2).curve([[138, 112], [140, 104], [141, 98]], bark[2], 2);
  for (const [x, y, t] of [[133, 103, 3.3], [134, 101, 4.2], [131, 108, 2.7], [141, 101, -0.8], [142, 104, 0.1], [144, 108, 0.9]]) leafy(x, y, t, 0.62, cream);
  for (const [x, y, t, z] of [[124, 112, 3.5, 1], [122, 116, 2.8, 1.1], [148, 114, -0.5, 1], [138, 116, -1.8, 0.9], [150, 118, 0.1, 1.1], [134, 118, 2.6, 1], [116, 107, 3.3, 0.8], [158, 116, 0.3, 0.9], [128, 122, 3.2, 1.1], [142, 118, 1, 1], [146, 122, 0.4, 1.2], [136, 122, 1.8, 1]]) leafy(x, y, t, z, leaf);
  return p;
};
