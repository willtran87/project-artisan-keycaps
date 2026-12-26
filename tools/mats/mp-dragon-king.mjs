// After Utagawa Kuniyoshi's Recovering the Stolen Jewel from the Palace of the Dragon King.
import { Pic, bands, hash, shades, smooth } from './kit.mjs';
const sea = shades('#5cb2b6'), deep = shades('#2b6a9e'), slate = shades('#7d9296'), green = shades('#3f9c69'), coral = shades('#e27a5e'), red = shades('#b8432f'), gold = shades('#ecc95c'), pink = shades('#f0b496');
const foam = '#f6ead0', skin = pink[6], line = '#14202f', hair = '#2b2a40', hollow = '#2d3c4c';
const { atan2, cos, floor, hypot, max, min, round, sin, sqrt } = Math;
/** Draw something on its own layer, with a dark line round it. */
const on = (p, draw, edge = line) => { const l = p.layer(); draw(l); if (edge) l.outline(edge); p.put(l); };
/** A wave: a clean shape that gets deeper from `top` to `foot`, with long lines of water that lead from curve `a` over to curve `b`. */
function wave(p, shape, a, b, n, seed, [top, foot] = [0, 125], tones = [sea[5], sea[4], sea[4], sea[4], deep[4]]) {
  on(p, (l) => {
    l.blob(shape, bands(tones, (x, y) => (y - top) / (foot - top), { soft: 0.4 })); const c = p.layer();
    for (let i = 1; i < n; i++) {
      const t = i / n, path = smooth(a.map(([x, y], k) => [x + (b[k][0] - x) * t, y + (b[k][1] - y) * t])), m = path.length;
      c.line(path.slice(floor(hash(i, seed, 1, 7) * 0.2 * m), m - floor(hash(i, seed, 2, 7) * 0.35 * m)), i % 4 === 3 ? sea[6] : sea[2]);
    }
    l.put(c, 0, 0, { only: (x, y) => l.has(x, y) }); });
}
/** One finger of foam: it leans out from (x, y) towards `turn`, and its tip curls over. */
function claw(p, x, y, turn, size, side) {
  const l = new Pic(36, 36), at = ([a, b]) => [18 + (a * cos(turn) - b * side * sin(turn)) * size, 18 + (a * sin(turn) + b * side * cos(turn)) * size];
  l.curve([[-3, 1], [2, -1], [6, 0], [7.5, 3], [6, 5]].map(at), foam, [6 * size, 5 * size, 3.4 * size, 1]).outline(line);
  l.curve([[0, 2], [3, 1.2], [5, 2.4]].map(at), sea[5]); p.put(l, round(x) - 18, round(y) - 18);
}
/** Foam along a crest: fingers that lean `lean` away from it, big and small in turn, growing out of one white band. */
function crest(p, points, { size = 1.15, side = 1, every = 8, wide = 5, lean = 1 } = {}) {
  const path = smooth(points, false, 10), curls = [], band = [2, wide, wide, wide, 2]; let gone = every / 2;
  path.slice(1).forEach(([x, y], i) => { const [u, v] = path[i]; gone += hypot(x - u, y - v); if (gone >= every) { gone -= every; curls.push([x, y, atan2(y - v, x - u) + side * lean]); } });
  on(p, (l) => l.line(path, foam, band));
  curls.forEach(([x, y, t], i) => claw(p, x + cos(t) * (i % 3), y + sin(t) * (i % 3), t + (i % 3) * 0.2 - 0.2, size * [1.25, 0.85, 1.05][i % 3], side));
  p.line(path, foam, band.map((b) => b - 1));
}
/** The dragon's body along a line: scales, a pale fringe along the back and rings on the belly. `widths` runs from start to end. */
function body(p, points, widths) {
  const path = smooth(points, false, 14), long = [0], l = p.layer();
  path.slice(1).forEach(([x, y], i) => long.push(long[i] + hypot(x - path[i][0], y - path[i][1])));
  const half = (s) => { const t = (s / long.at(-1)) * (widths.length - 1), j = min(widths.length - 2, floor(t)); return (widths[j] + (widths[j + 1] - widths[j]) * (t - j)) / 2; };
  l.all((x, y) => {
    let k = -1, near = 144;
    path.forEach(([u, v], i) => { const d = (x - u) ** 2 + (y - v) ** 2; if (d < near) { near = d; k = i; } }); if (k < 0) return null;
    const [u, v] = path[k], [a, b] = path[max(0, k - 1)], [c, d] = path[min(path.length - 1, k + 1)], off = ((y - v) * (c - a) - (x - u) * (d - b)) / hypot(c - a, d - b), s = floor(long[k]), r = half(s);
    if (sqrt(near) > r) return null;
    if (off > r * 0.3) return [red[3], coral[4], coral[6], coral[6], coral[6]][s % (r > 5 ? 5 : 4)]; if (off > r * 0.3 - 1) return green[1];
    if (off < 1.6 - r && r > 3) return s % 4 ? gold[5] : gold[2]; return y % 2 === 0 && (x + (y % 4)) % 4 === 0 ? green[6] : off < -r * 0.25 ? green[4] : green[3];
  });
  l.outline(line); p.put(l);
}
/** A leg with scales that ends in three long claws. */
function leg(p, points, widths, claws) {
  for (const c of claws) on(p, (l) => l.curve([points.at(-1), ...c], gold[6], [3.6, 3, 1]));
  on(p, (l) => { l.curve(points, green[3], widths); l.each((c, x, y) => (y % 2 === 0 && (x + (y % 4)) % 4 === 0 ? green[6] : c)); });
}
/** The dragon's head, facing left with its mouth open. */
function head(p) {
  // Mane, then horns.
  for (const [i, [x, y]] of [[116, 34], [120, 26], [93, 3], [119, 17], [100, 0], [115, 8], [108, 2]].entries()) on(p, (l) => l.curve([[99, 24], [(99 + x) / 2 + (y < 10 ? -2 : 0), (24 + y) / 2 - 3], [x, y]], red[i % 2 ? 4 : 3], [9, 7, 1])); for (const c of [[[91, 17], [90, 8], [93, -2]], [[98, 17], [100, 8], [108, -2]]]) on(p, (l) => l.curve(c, gold[6], [3.6, 2.8, 1.6]));
  // Beard, lower jaw and the inside of the mouth.
  on(p, (l) => { for (const [x, y] of [[74, 54], [80, 56], [87, 56], [93, 54]]) l.line([[x + 7, 44], [x, y]], red[4], [5, 1]); });
  on(p, (l) => { l.blob([[104, 27], [107, 36], [103, 44], [94, 49], [84, 49], [76, 45], [75, 41], [80, 41], [88, 42], [95, 38], [97, 30]], green[4]); l.curve([[105, 36], [101, 43], [93, 47], [84, 47], [77, 43]], gold[5], [1, 2.6, 2.6, 1]); });
  on(p, (l) => l.blob([[78, 33], [98, 31], [98, 37], [92, 42], [80, 41], [79, 36]], red[2])); p.curve([[97, 37], [90, 39], [83, 36], [76, 37]], coral[5], [4, 3.4, 2]);
  // The skull: a long snout that turns up, and a heavy brow.
  on(p, (l) => {
    l.blob([[70, 31], [69, 25], [72, 21], [77, 21], [81, 24], [86, 22], [89, 16], [95, 13], [102, 15], [107, 21], [107, 29], [103, 35], [96, 34], [89, 31], [82, 32], [77, 35], [72, 35]], green[4]);
    l.rim(() => green[5], () => green[2]); l.curve([[74, 31], [80, 28], [88, 27], [97, 30]], green[2], 1.6);
  });
  for (const [x, y, n, d] of [[80, 34, 5, 1], [84, 32, 3, 1], [89, 32, 4, 1], [94, 34, 3, 1], [77, 41, 4, -1], [83, 41, 3, -1], [89, 41, 3, -1]]) for (let i = 0; i < n; i++) p.rect(x, y + i * d, i < n - 2 ? 3 : i < n - 1 ? 2 : 1, 1, foam);
  on(p, (l) => l.poly([[73, 33], [77, 33], [76, 40], [75, 40]], foam));
  // Nostril, eye, and the brow drawn down over it.
  p.rect(72, 24, 3, 2, line).dot(75, 23, line); on(p, (l) => l.oval(92, 23, 3.4, 2.4, foam)); p.rect(90, 22, 2, 3, line);
  on(p, (l) => { l.curve([[84, 23], [89, 20], [96, 18], [103, 11]], gold[4], [3, 4, 4, 1]); l.rim(() => gold[6], () => gold[2]); });
  // Fins behind the cheek, scales, and the whisker.
  on(p, (l) => { for (const [x, y] of [[113, 27], [115, 35], [113, 42], [107, 48]]) l.line([[102, 31], [x, y]], gold[5], [5, 1]); }); for (const [x, y] of [[109, 29], [111, 34], [109, 39]]) p.line([[104, 31], [x, y]], gold[2]);
  p.oval(102, 30, 3, 5, green[4]); p.dots([[101, 21], [105, 21], [99, 23], [103, 23], [97, 25], [101, 25], [105, 25], [99, 27], [103, 27], [101, 29], [105, 29], [103, 31], [101, 33], [82, 26], [80, 28], [84, 26], [93, 25]], green[6]);
  on(p, (l) => l.curve([[74, 29], [66, 28], [60, 34], [64, 42], [60, 50], [53, 50]], gold[5], [2.4, 1.6, 1]));
}
const tint = { o: coral[4], O: coral[6], d: coral[2], w: foam, k: line, r: red[3], s: skin, S: pink[4], h: hair };
const FISH = `
  ...............oo...
  .....ddddd....ooo.oo
  ...OOOOoodd..odooooo
  ..OOOOOododooododoo.
  .OwwwOooododododo...
  OOwkwOododododoo....
  rOwwwOoododododd....
  .rOOOoododoooodo....
  .hhdddddddhhhd......
  .hssshsssshhh.......
  ..kkssskkshhh.......
  ..ssssssssShh.......
  ..sssSsssSShh.......
  ...srrrssShh........
  ....sssSS...........`;
/** A warrior of the dragon king: a fish for a helmet, a sword over his head, his robe blown out behind him. */
function warrior(p, x, y, robe, sash, { flip = false, fish = tint } = {}) {
  const m = flip ? -1 : 1, at = (list) => list.map(([a, b]) => [x + a * m, y + b]);
  on(p, (l) => { l.blob(at([[-5, 9], [2, 7], [9, 8], [18, 11], [22, 18], [20, 26], [-5, 26], [-8, 16]]), robe[4]); for (const c of [[[8, 10], [14, 15], [15, 26]], [[-4, 13], [0, 18], [0, 26]]]) l.curve(at(c), robe[2]); l.curve(at([[0, 8], [4, 13], [8, 8]]), sash, 2); l.curve(at([[-7, 20], [4, 22], [18, 20]]), sash, 3); });
  on(p, (l) => l.curve(at([[-15, 7], [-18, -2], [-14, -13]]), slate[6], [3, 2.6, 1])); on(p, (l) => l.line(at([[-17, 7], [-12, 7]]), gold[4], 2));
  on(p, (l) => l.curve(at([[-3, 13], [-9, 17], [-13, 14]]), robe[4], [7, 6, 5])); on(p, (l) => l.oval(...at([[-14, 11]])[0], 2, 2, skin));
  const l = p.layer(); l.stamp(flip ? x - 13 : x - 6, y - 7, FISH, fish, { flip }); l.outline(line); p.put(l);
}
/** The octopus, all arms. */
function octopus(p) {
  for (const c of [[[74, 108], [82, 103], [89, 107], [88, 115], [81, 115]], [[58, 108], [52, 102], [48, 96], [52, 91], [57, 94]], [[76, 104], [79, 96], [86, 94], [90, 99], [85, 102]], [[58, 110], [49, 107], [45, 112], [49, 117], [54, 114]], [[72, 112], [78, 119], [86, 121], [92, 118]], [[62, 113], [57, 121], [49, 124]], [[67, 113], [69, 120], [65, 126]]])
    on(p, (l) => { l.curve(c, pink[4], [8, 6.4, 5, 4, 2]); l.rim(() => pink[6], () => pink[2]); }); on(p, (l) => { l.blob([[58, 107], [57, 99], [59, 90], [67, 85], [76, 88], [80, 96], [77, 105], [72, 112], [63, 112]], pink[5]); l.rim(() => foam, () => pink[3]); });
  for (const [x, y] of [[66, 89], [72, 90], [69, 94], [75, 96], [63, 95], [70, 100], [76, 102]]) p.rect(x, y, 2, 2, coral[2]);
  for (const x of [60, 69]) { on(p, (l) => l.oval(x, 106, 2.4, 2, foam)); p.rect(x - 1, 106, 2, 2, line); on(p, (l) => l.line([[x - 2, 103], [x + 2, 103]], pink[4], 1)); }
}
/** A turtle, swimming to the left. */
function turtle(p) {
  for (const c of [[[110, 114], [104, 119], [100, 124]], [[124, 114], [130, 119], [136, 119]], [[109, 107], [102, 104], [98, 107]]]) on(p, (l) => l.curve(c, slate[4], [6, 5, 4])); p.rect(99, 105, 1, 2, line);
  on(p, (l) => { l.oval(118, 108, 11, 8, deep[4], 0.2); for (const c of [[[118, 100], [115, 105], [118, 110], [124, 109], [126, 103]], [[108, 105], [115, 105]], [[118, 110], [116, 116]], [[124, 109], [128, 113]]]) l.line(c, slate[5]); l.rim(() => slate[5], () => deep[2]); });
}
/** The diver, with the jewel in one arm and a knife over her head. */
function diver(p) {
  on(p, (l) => l.blob([[15, 76], [18, 68], [25, 66], [31, 69], [34, 76], [42, 80], [47, 88], [45, 92], [39, 87], [33, 87], [28, 94], [18, 94], [13, 86]], hair));
  p.curve([[32, 74], [38, 80], [44, 88]], deep[4]); p.curve([[17, 78], [16, 85], [19, 92]], deep[4]); on(p, (l) => l.line([[17, 65], [33, 56]], slate[6], [3, 3, 1])); on(p, (l) => l.line([[12, 68], [18, 65]], gold[4], 2));
  on(p, (l) => l.curve([[19, 83], [9, 77], [14, 67]], skin, [5, 4.4, 3.6])); on(p, (l) => l.blob([[18, 81], [23, 79], [29, 80], [33, 84], [32, 98], [18, 98]], skin).blob([[17, 85], [25, 86], [33, 84], [32, 98], [18, 98]], red[4]));
  on(p, (l) => { l.blob([[10, 101], [17, 93], [24, 95], [32, 92], [40, 96], [46, 104], [8, 105]], red[4]); l.curve([[22, 96], [19, 104]], red[2]); l.curve([[29, 95], [30, 104]], red[2]); l.curve([[36, 96], [40, 104]], red[2]); });
  on(p, (l) => l.curve([[31, 84], [37, 89], [29, 91]], skin, [4.6, 4.4, 3.4])); on(p, (l) => l.oval(25, 90, 3, 3, gold[5])); p.dots([[24, 89], [24, 88], [25, 88]], foam);
  on(p, (l) => l.blob([[20, 72], [25, 69], [29, 72], [29, 78], [25, 81], [21, 79]], skin)); p.poly([[19, 74], [20, 69], [27, 68], [30, 72], [25, 71], [21, 75]], hair);
  p.rect(22, 75, 2, 1, line).rect(26, 75, 2, 1, line).rect(24, 79, 2, 1, red[4]);
}
/** A tower of the far palace: roofs with turned-up ends, only a lighter shade of the sky. */
function tower(p, x, y, n, c = slate[4]) {
  p.rect(x, y - 5, 1, 5, c); for (let i = 0; i < n; i++) { const v = y + i * 8, a = 5 + i; p.rect(x - 2, v, 5, 1, c).rect(x - a + 2, v + 1, a * 2 - 3, 1, c).rect(x - a, v + 2, a * 2 + 1, 1, c).rect(x - a - 1, v + 1, 1, 1, c).rect(x + a + 1, v + 1, 1, 1, c).rect(x - 2 - (i >> 1), v + 3, 5 + (i >> 1) * 2, 5, c); }
}

export default (w, h) => {
  const p = new Pic(w, h, bands([slate[2], slate[3], slate[4], sea[3], sea[4]], (x, y) => y / 70, { soft: 0.5 }));
  tower(p, 137, 5, 5); tower(p, 188, 8, 4); tower(p, 157, 0, 2);
  // Waves at the left: a great one behind, the dark under it, and two that fall in front.
  wave(p, [[-8, 34], [4, 20], [16, 10], [32, 4], [50, 4], [66, 9], [80, 20], [92, 36], [96, 70], [90, 130], [-8, 130]], [[-6, 40], [6, 23], [20, 13], [40, 8], [60, 11], [80, 24]], [[-4, 100], [8, 62], [22, 42], [40, 34], [58, 34], [74, 44]], 14, 1, [0, 90]);
  on(p, (l) => l.blob([[-4, 96], [2, 74], [8, 52], [16, 38], [30, 32], [34, 40], [26, 56], [16, 80], [6, 100]], deep[2]));
  wave(p, [[12, 104], [18, 72], [26, 52], [38, 42], [54, 38], [60, 60], [56, 110]], [[14, 102], [19, 74], [27, 55], [40, 44]], [[44, 102], [42, 80], [46, 62], [54, 48]], 9, 2, [38, 120]); on(p, (l) => l.blob([[34, 100], [38, 76], [44, 58], [54, 42], [64, 38], [62, 60], [56, 100]], hollow));
  wave(p, [[48, 110], [54, 80], [57, 56], [65, 40], [78, 33], [94, 36], [104, 60], [104, 120], [48, 125]], [[51, 108], [56, 80], [59, 58], [66, 43], [78, 36]], [[104, 116], [100, 90], [98, 70], [98, 54], [96, 40]], 13, 3, [30, 110]);
  crest(p, [[8, 48], [14, 38], [26, 32], [40, 30], [54, 30], [66, 34]]);
  // Waves at the right.
  wave(p, [[172, 66], [182, 40], [196, 20], [214, 7], [240, 0], [272, -4], [272, 80], [180, 90]], [[176, 66], [186, 42], [200, 23], [220, 10], [266, 1]], [[206, 90], [212, 62], [222, 42], [240, 26], [268, 20]], 14, 4, [0, 90]);
  on(p, (l) => l.blob([[226, 30], [240, 21], [256, 19], [270, 22], [270, 40], [230, 44]], deep[2]));
  warrior(p, 214, 18, red, gold[4]);
  wave(p, [[196, 100], [202, 74], [210, 54], [222, 42], [240, 34], [270, 32], [272, 90], [210, 110]], [[199, 98], [205, 74], [213, 56], [226, 44], [266, 35]], [[232, 98], [234, 76], [240, 60], [250, 52], [268, 48]], 10, 5, [30, 110]); on(p, (l) => l.blob([[212, 96], [220, 74], [230, 58], [244, 50], [270, 46], [270, 66], [240, 90]], hollow));
  // The sea in the middle.
  wave(p, [[86, 100], [98, 78], [118, 68], [142, 66], [166, 72], [186, 88], [200, 130], [80, 130]], [[84, 112], [100, 81], [128, 70], [164, 75], [192, 104]], [[104, 134], [114, 118], [130, 110], [154, 110], [172, 134]], 11, 7, [60, 120]);
  // The dragon: the long coils down to its tail, then its neck and its head.
  on(p, (l) => { for (const [x, y] of [[262, 29], [264, 35], [260, 41]]) l.line([[251, 37], [(251 + x) / 2, y], [x, y]], gold[5], [2, 4, 1]); });
  leg(p, [[188, 72], [196, 78], [195, 88], [192, 94]], [9, 6, 5, 4], [[[186, 97], [180, 96]], [[188, 101], [186, 107]], [[199, 98], [203, 104]]]);
  body(p, [[138, 64], [137, 50], [143, 32], [158, 20], [171, 27], [175, 44], [176, 60], [186, 70], [198, 62], [209, 52], [220, 57], [226, 69], [235, 63], [236, 48], [246, 40], [254, 36]], [13, 14, 15, 16, 17, 18, 19, 18, 15, 13, 12, 11, 9, 8, 6, 4, 2]);
  body(p, [[104, 24], [110, 14], [120, 11], [126, 22], [123, 38], [115, 52], [113, 62]], [10, 11, 12, 13, 14, 14, 14]);
  crest(p, [[94, 67], [108, 64], [124, 65], [142, 63], [158, 67], [168, 74]], { side: -1, lean: 0.9, size: 1 });
  crest(p, [[86, 76], [98, 71], [112, 69], [128, 72], [144, 69], [158, 75], [170, 85], [176, 96]], { lean: 1.2 });
  head(p);
  // In front: the wave with the diver on it, the octopus, and the warriors in the foam.
  wave(p, [[-8, 106], [6, 101], [22, 99], [38, 100], [52, 108], [66, 130], [-8, 130]], [[-6, 108], [8, 104], [24, 102], [40, 105], [58, 126]], [[-6, 140], [4, 134], [16, 130], [28, 130], [40, 134]], 7, 8, [96, 128], [deep[4], sea[4], sea[4], sea[4]]);
  diver(p);
  crest(p, [[-2, 106], [12, 104], [28, 103], [42, 105], [52, 112]], { size: 0.8, wide: 4 });
  turtle(p); octopus(p);
  wave(p, [[182, 130], [200, 106], [220, 94], [232, 76], [244, 62], [256, 54], [272, 52], [272, 130]], [[186, 128], [204, 108], [224, 95], [238, 74], [264, 56]], [[246, 134], [252, 122], [258, 110], [264, 98], [270, 92]], 12, 6, [50, 140]);
  crest(p, [[204, 104], [218, 92], [230, 78], [240, 64], [254, 54], [266, 52]], { side: -1 });
  warrior(p, 236, 93, green, gold[4], { flip: true }); warrior(p, 158, 97, deep, coral[4], { fish: { ...tint, o: slate[4], O: slate[6], d: slate[2] } });
  crest(p, [[128, 126], [146, 124], [164, 125], [182, 123], [200, 125], [218, 124], [236, 125], [256, 122], [270, 123]], { side: -1, size: 1.3 });
  return p;
};
