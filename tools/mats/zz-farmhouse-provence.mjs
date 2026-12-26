// After Van Gogh's Farmhouse in Provence.
import { Pic, hash, shades } from './kit.mjs';

const sky = ['#6fd8cf', '#8fe8dc', '#c4f5e6'], blue = shades('#3f7fd0'), roof = shades('#e27a28'), wall = shades('#f3bd50'), stone = shades('#a9afdc'), hay = shades('#dc9a22'), field = ['#83962f', '#a8ad36', '#cdbb35', '#e9ce4c'], green = shades('#3f9560'), pink = '#f4a897', pale = '#fbf6e2', teal = shades('#1f98a0'), red = shades('#dc3f2e'), line = '#1c2350', ochre = '#a87418';
const { cos, sin, PI, round } = Math;

/** Rows of short strokes over whatever `on` lets through: every `gap` dots, each row set off from the last. `lean` is how far a stroke steps sideways for each dot down; `flat` lays them on their side. */
function strokes(p, [x0, y0, x1, y1], colours, { gap = 5, row = 4, long = 3, lean = 0, flat = false, on, seed = 1 } = {}) {
  let j = 0;
  for (let y = y0; y <= y1; y += row, j++) for (let x = x0 - (j % 2) * (gap / 2), i = 0; x <= x1; x += gap, i++) {
    const c = colours[Math.floor(hash(i, j, 0, seed) * colours.length)], u = round(x + hash(i, j, 1, seed) * 2), v = round(y + hash(i, j, 2, seed) * 2);
    if (c) for (let k = 0; k < long; k++) { const a = flat ? u + k : round(u + k * lean), b = flat ? round(v + k * lean) : v + k; if (!on || on(a, b)) p.dot(a, b, c); }
  }
  return p;
}
/** A bush or a tree top: clumps with bumpy edges, lit from the top left, with a few leaf strokes. */
function bush(p, clumps, t, edge = line) {
  const l = p.layer(), tuft = (x, y, a, b, c) => l.poly(Array.from({ length: 48 }, (_, i) => { const k = (i / 48) * 2 * PI, r = 1 + 0.12 * cos(8 * k + x); return [x + a * r * cos(k), y + b * r * sin(k)]; }), c);
  for (const [x, y, a, b = a] of clumps) { tuft(x, y, a, b, t[0]); tuft(x - a * 0.15, y - b * 0.2, a * 0.8, b * 0.75, t[1]); for (const [i, j] of [[-0.5, -0.3], [0, -0.6], [0.3, -0.1], [-0.2, 0.2]]) { const u = round(x + a * i), v = round(y + b * j); l.dots([[u, v], [u + 1, v], [u + 1, v + 1]], t[2]); } }
  if (edge) l.outline(edge);
  p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, sky[1]);
  strokes(p, [0, 0, w, 23], [sky[2], sky[2], sky[0], sky[0], null], { gap: 10, row: 3, long: 6, lean: -0.34, flat: true });
  // Hills and the plain with its little trees.
  p.rect(0, 25, w, 5, blue[4]).rect(0, 24, w, 1, blue[2]).rect(0, 30, w, 16, field[2]);
  strokes(p, [0, 26, w, 28], [stone[4], blue[3]], { gap: 7, row: 3, long: 4, flat: true });
  strokes(p, [0, 32, w, 40], [field[3], field[1], ochre], { gap: 8, row: 3, long: 5, flat: true });
  p.line([[13, 20], [13, 31]], line).line([[18, 20], [18, 30]], line).line([[6, 34], [6, 39]], line).line([[15, 34], [15, 39]], line);
  bush(p, [[13, 19, 5, 4], [18, 21, 3, 3]], [blue[1], teal[3], green[4]], null); bush(p, [[6, 33, 4, 3], [15, 34, 3, 3]], [blue[1], blue[2], blue[4]], null);

  // Trees behind the house and the stacks: strokes that fan upwards.
  bush(p, [[44, 10, 7, 6], [52, 8, 7, 7], [47, 4, 6, 4], [45, 18, 6, 6]], [green[0], green[1], green[3]]);
  const crown = (points, x, y, colours) => {
    const l = p.layer(); l.blob(points, colours[0]); const was = p.layer().put(l);
    for (let r = 10, j = 0; r < 48; r += 6, j++) for (let t = 0.1 + (j % 2) * 0.1, i = j; t < PI; t += 5.5 / r, i++) { const at = (k) => [x + k * cos(t), y - k * sin(t)], [u, v] = at(r).map(round); if (was.has(u, v)) l.line([at(r), at(r + 6)], colours[1 + (i % 3)], [3, 2, 1]); }
    p.put(l.outline(line));
  };
  crown([[84, 34], [83, 22], [88, 12], [94, 4], [102, -3], [112, -3], [121, 3], [127, 12], [128, 22], [122, 32]], 105, 38, [green[0], green[1], green[2], field[0]]);
  crown([[73, 24], [72, 14], [76, 7], [82, 6], [88, 12], [90, 22], [88, 32], [78, 33]], 81, 38, [blue[1], blue[2], teal[3], blue[3]]);
  p.line([[81, 28], [81, 42]], line, 3); p.rect(73, 34, 6, 6, field[3]).rect(84, 34, 5, 6, field[3]);

  // The three haystacks, combed downwards, and a shed roof between two of them.
  p.poly([[116, 28], [121, 22], [127, 24], [129, 40], [116, 40]], stone[5]).line([[118, 34], [124, 24]], red[2]).line([[121, 36], [127, 26]], red[2]);
  const stack = (points, seed) => { const l = p.layer(); l.blob(points, hay[4]); strokes(l, [84, 12, 196, 60], [hay[5], hay[5], hay[3], ochre], { gap: 5, row: 5, long: 4, seed, on: (x, y) => l.has(x, y) }); l.rim((c, x, y) => (c === hay[4] ? hay[5] : c)); p.put(l.outline(line)); };
  stack([[90, 44], [91, 28], [96, 19], [104, 14], [111, 17], [117, 28], [121, 40], [118, 48]], 3);
  stack([[121, 44], [125, 30], [130, 18], [138, 13], [147, 15], [156, 22], [161, 34], [163, 46]], 4);
  stack([[160, 56], [162, 32], [166, 21], [174, 17], [182, 19], [190, 26], [190, 56]], 5);

  // The farmhouse: yellow walls and orange roofs.
  const house = p.layer(), box = (points, c) => { const l = p.layer(); l.poly(points, c); return l; };
  const part = (l) => { house.put(l.outline(line)); };
  part(box([[49, 12], [56, 18], [73, 18], [73, 43], [49, 43]], wall[4])); part(box([[21, 15], [27, 27], [56, 24], [56, 43], [27, 43], [20, 42], [20, 27]], wall[4]));
  house.poly([[21, 17], [26, 27], [26, 42], [20, 42], [20, 28]], wall[5]).poly([[50, 14], [55, 19], [55, 24], [50, 20]], wall[5]).rect(27, 28, 28, 1, hay[3]).rect(57, 20, 16, 1, hay[3]).rect(72, 20, 1, 22, hay[4]);
  const tiles = (points, seed) => { const l = box(points, roof[4]); strokes(l, [20, 8, 76, 28], [roof[5], roof[3], roof[5]], { gap: 6, row: 3, long: 4, flat: true, seed, on: (x, y) => l.has(x, y) }); part(l); };
  tiles([[42, 20], [53, 20], [57, 25], [44, 25]], 2); tiles([[21, 14], [38, 14], [45, 27], [27, 27]], 3); tiles([[49, 11], [66, 11], [74, 18], [56, 18]], 4);
  for (const [x, y, a, b] of [[64, 21, 3, 4], [49, 29, 3, 3], [50, 34, 4, 8]]) house.rect(x - 1, y - 1, a + 2, b + 1, pale).rect(x, y, a, b, teal[4]);
  p.put(house);
  p.rect(75, 32, 5, 10, wall[4]).poly([[74, 32], [77, 28], [81, 32]], red[5]);
  p.rect(31, 36, 2, 8, ochre).rect(38, 36, 2, 7, ochre); bush(p, [[30, 33, 5, 4], [38, 33, 5, 5]], [green[1], green[2], green[4]]);
  bush(p, [[66, 28, 5, 5], [64, 37, 6, 5], [70, 38, 5, 5]], [green[1], green[2], green[4]]); bush(p, [[82, 40, 5, 3]], [green[2], green[3], green[4]]);
  bush(p, [[94, 27, 5, 5], [99, 33, 6, 5], [92, 37, 6, 5], [107, 38, 6, 4]], [green[1], green[2], green[4]]); bush(p, [[137, 33, 6, 5], [133, 37, 5, 4], [142, 38, 5, 5]], [green[1], green[2], field[0]]); 

  // The field, green by the house and gold on the right.
  const land = p.layer();
  land.poly([[-1, 42], [28, 43], [66, 50], [110, 57], [150, 60], [232, 60], [232, 116], [-1, 116]], field[1]);
  land.poly([[-1, 78], [30, 70], [60, 62], [84, 55], [150, 60], [232, 60], [232, 116], [-1, 116]], field[2]);
  land.poly([[84, 55], [112, 58], [150, 60], [232, 60], [232, 116], [140, 116], [116, 80], [92, 70]], hay[4]);
  const was = land.layer().put(land), over = (c) => (x, y) => was.get(x, y) === c || was.get(x, y + 5) === c;
  strokes(land, [0, 44, 130, 80], [field[0], field[2], field[0], field[1]], { gap: 5, row: 4, long: 4, on: over(field[1]) });
  strokes(land, [0, 56, 150, 114], [field[3], field[1], field[3], field[1], hay[4]], { gap: 5, row: 4, long: 5, on: over(field[2]) });
  strokes(land, [84, 56, w, 114], [hay[5], hay[3], ochre, wall[5], hay[3]], { gap: 5, row: 4, long: 5, on: over(hay[4]) });
  p.put(land);
  p.line([[2, 43], [24, 43]], red[3]);

  // Garden walls: lilac stones in rows, pink where the sun catches the top.
  const stones = (points, seed, top) => { const l = p.layer(); l.poly(points, stone[4]); strokes(l, [20, 30, w, 104], [stone[5], stone[6], stone[3], stone[2], wall[4], stone[5]], { gap: 7, row: 3, long: 5, flat: true, seed, on: (x, y) => l.has(x, y) }); if (top) l.line(top, pink, 2); p.put(l.outline(line)); };
  p.rect(153, 40, 13, 20, hay[4]); strokes(p, [153, 44, 163, 56], [ochre, field[1]], { gap: 4, row: 4, long: 4 });
  bush(p, [[157, 34, 5, 5], [161, 38, 4, 4], [156, 42, 5, 5]], [green[1], green[2], field[0]]);
  p.poly([[195, 36], [232, 31], [232, 50], [195, 50]], field[2]); strokes(p, [196, 34, 230, 48], [field[3], field[1]], { gap: 6, row: 4, long: 4 });
  bush(p, [[202, 34, 5, 4], [206, 30, 4, 4], [198, 40, 4, 4]], [blue[1], green[2], green[4]]);
  stones([[195, 41], [232, 30], [232, 36], [195, 49]], 6, [[206, 38], [218, 35]]);
  stones([[194, 51], [232, 48], [232, 62], [194, 62]], 7, [[196, 51], [232, 48]]);
  stones([[28, 44], [60, 41], [84, 42], [116, 40], [144, 38], [144, 63], [106, 58], [62, 51]], 8, [[116, 41], [130, 39], [144, 39]]);

  // The white road through the gate.
  const road = p.layer();
  road.blob([[160, 60], [174, 57], [188, 60], [186, 67], [196, 73], [214, 78], [236, 84], [236, 106], [214, 100], [196, 95], [180, 85], [166, 75]], pale);
  strokes(road, [160, 60, w, 104], [wall[5], sky[2], null], { gap: 11, row: 5, long: 6, lean: 0.4, flat: true, on: (x, y) => road.has(x, y) });
  p.put(road);
  // The gate, with a haystack seen through it.
  p.rect(177, 36, 10, 16, stone[3]).rect(177, 35, 10, 1, line); strokes(p, [178, 38, 183, 48], [stone[4], stone[2]], { gap: 4, row: 4, long: 4 });
  p.rect(166, 52, 21, 8, teal[3]).rect(166, 52, 21, 1, teal[5]).rect(165, 60, 22, 1, line).rect(164, 38, 2, 23, blue[2]).rect(166, 39, 11, 1, line).rect(176, 36, 1, 16, line);
  // The gate posts: pink on the lit face, blue in the shade.
  const post = (x, y, high) => { const l = p.layer(); l.rect(x, y + 4, 10, high - 4, stone[5]).rect(x + 6, y + 4, 5, high - 4, stone[3]).rect(x - 1, y, 13, 6, stone[5]).rect(x - 1, y + 1, 7, 7, pink).rect(x + 6, y, 6, 6, stone[4]).rect(x - 1, y, 13, 1, pale); for (let j = y + 12, i = 0; j < y + high - 2; j += 5, i++) l.rect(x + (i % 2) * 2, j, 4, 1, i % 2 ? stone[4] : stone[6]).rect(x + 7, j + 2, 1, 3, stone[2]); p.put(l.outline(line)); };
  post(186, 20, 42); post(142, 19, 44);
  // The low wall that sweeps round to the front.
  stones([[153, 55], [158, 57], [161, 63], [160, 74], [152, 86], [136, 96], [112, 101], [98, 98], [95, 86], [98, 78], [116, 72], [138, 65]], 9, [[99, 79], [116, 73], [138, 66]]);
  p.line([[158, 57], [161, 63], [160, 74], [153, 85]], blue[3], 2);

  // White flowers in the grass, and golden tufts leaning over the road.
  for (const [x, y] of [[62, 56], [67, 58], [72, 58], [76, 61], [81, 62], [86, 63], [91, 65], [96, 66]]) p.line([[x, y], [x + 1, y + 3]], pale, 2).line([[x + 3, y - 1], [x + 3, y + 1]], pale);
  for (let i = 0; i < 26; i++) { const x = 185 + i * 1.9, y = 66 + i * 0.62; p.line([[x, y - 5], [x - 1 + (i % 3), y + 2 + ((i * 5) % 4)]], [hay[3], hay[5], ochre, hay[4]][i % 4], 2); }
  for (const [x, y] of [[166, 77], [173, 83], [180, 88], [188, 93], [197, 97], [207, 101], [217, 103], [227, 106], [178, 104], [190, 110], [204, 112], [220, 114], [160, 98], [168, 110]]) for (const [i, j, c] of [[-3, 1, green[2]], [-1, -1, ochre], [1, -2, green[1]], [3, 0, field[0]], [5, 2, green[2]]]) p.line([[x + 1 + i / 2, y + 7], [x + i, y + j]], c);
  for (const [x, y] of [[187, 91], [193, 95], [196, 106], [184, 102]]) p.rect(x, y, 2, 2, red[3]);

  // Red flowers: long leaves first, then the heads on their stems.
  const leaf = (x, y, u, v, c) => { const l = p.layer(); l.curve([[x, y], [(x * 2 + u) / 3, (y + v * 2) / 3], [u, v]], c, [4, 3.4, 1]); p.put(l.outline(green[0])); };
  const heads = [[57, 103], [61, 95], [66, 88], [73, 84], [71, 93], [79, 90], [78, 99], [66, 101], [86, 96], [90, 87], [97, 93]];
  for (const [x, y] of heads) p.line([[x + 1, y + 3], [x + (76 - x) * 0.4, y + 9], [x > 82 ? x - 1 : 75, 116]], green[1]);
  for (const [x, y, u, v, i] of [[70, 116, 55, 107, 2], [72, 116, 61, 101, 4], [80, 116, 92, 107, 2], [79, 116, 86, 101, 4], [75, 116, 75, 101, 3], [74, 116, 66, 108, 3], [78, 116, 84, 109, 3], [120, 116, 108, 108, 2], [122, 116, 115, 104, 4], [128, 116, 137, 107, 2], [126, 116, 131, 102, 4], [124, 116, 123, 105, 3], [98, 116, 91, 104, 4], [100, 116, 105, 107, 3]]) leaf(x, y, u, v, green[i]);
  bush(p, [[123, 94, 6, 5]], [green[2], field[0], field[3]]);
  bush(p, [[142, 84, 6, 5], [150, 82, 5, 5], [138, 92, 6, 4], [100, 106, 6, 4], [112, 104, 6, 4]], [green[1], green[2], green[4]]);
  const bloom = (x, y, big = 1) => { if (big) p.put(p.layer().stamp(x - 1, y, `
r.r.r
lrrrr
lrrrd
lrrdd
.rdd.`, { r: red[4], l: red[5], d: red[3] }).outline(red[0])); else p.rect(x, y, 3, 2, red[4]).dot(x + 1, y - 1, red[5]).dot(x + 2, y + 1, red[2]); };
  for (const [x, y] of heads) bloom(x, y);
  for (const [x, y] of [[70, 108], [80, 108], [91, 98], [104, 102], [111, 98], [116, 103], [107, 108], [114, 110], [121, 91], [125, 95], [136, 80], [141, 78], [147, 77], [152, 80], [139, 86], [145, 88], [152, 87], [135, 91], [142, 94], [148, 83], [133, 84]]) bloom(x, y, 0);

  // The man walking away through the grass.
  const man = p.layer();
  man.poly([[36, 81], [46, 81], [47, 88], [50, 96], [49, 99], [45, 100], [44, 94], [41, 88], [41, 97], [36, 97], [37, 90]], pink).line([[41, 83], [41, 88]], stone[2]).line([[46, 87], [48, 97]], stone[3], 2).line([[37, 90], [37, 96]], stone[4]).rect(36, 97, 5, 2, blue[1]).rect(45, 99, 6, 2, blue[1]);
  man.blob([[36, 70], [41, 68], [46, 70], [48, 76], [46, 81], [36, 81], [34, 76]], teal[4]).poly([[42, 72], [47, 72], [47, 82], [36, 82], [36, 78], [41, 77]], blue[3]).line([[38, 71], [38, 75]], teal[5], 2);
  man.line([[35, 72], [33, 78], [31, 83]], teal[3], 3).line([[47, 72], [50, 76], [49, 80]], teal[3], 3).oval(31, 84, 1, 1, roof[5]).oval(49, 82, 1, 1, roof[5]);
  man.rect(39, 64, 5, 4, roof[5]).rect(39, 64, 5, 2, red[0]).rect(38, 65, 1, 1, roof[5]).rect(37, 61, 8, 3, blue[1]).rect(38, 60, 6, 1, blue[2]).rect(36, 63, 10, 1, blue[1]);
  p.put(man.outline(line));
  return p;
};
