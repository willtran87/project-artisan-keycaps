// After Samuel Kilbourne's Leaping Brook Trout.
import { Pic, hash, shades, smooth } from './kit.mjs';

// The water, from the pale sky in it on the left to the brown shadow of the bank on the right.
const WATER = ['#cbdcd2', '#b3cdc3', '#9bb8a4', '#869f7a', '#6f8156', '#5f6140', '#5d4431', '#512e2a', '#412126', '#33191f'];
const line = '#23161a', cream = '#f7ead0', shade = '#dcc4a0', foam = '#eef3e2', blue = '#7fb4bd', crumb = '#987b66', orange = '#d98a4a';
const green = shades('#86a050'), sage = shades('#9aa88a'), lime = shades('#c3bf45'), fin = shades('#e8694c');
const bark = '#40302a', olive = '#647c46', teal = '#3d7f84', rose = '#eda98c', gold = '#ecc84f';
const { cos, sin, floor, max, min, round } = Math;
const between = (a, b, f) => a.map((p, i) => [p[0] + (b[i][0] - p[0]) * f, p[1] + (b[i][1] - p[1]) * f]);

/** How dark the water is at a dot: a little table by hand, read between its places. */
const XS = [0, 60, 100, 140, 180, 230, 264], YS = [20, 45, 60, 75, 90, 105, 125];
const DARK = [[4, 4, 4, 7, 9, 9, 8], [3, 3, 5, 9, 9, 9, 7], [2, 2, 5, 9, 8, 8, 7], [1, 1, 4, 7, 8, 7, 7], [0, 0, 3, 5, 7, 6, 7], [0, 0, 2, 4, 5, 6, 6], [1, 1, 2, 3, 4, 5, 6]];
const place = (list, v) => { let i = 0; while (i < list.length - 2 && v > list[i + 1]) i++; return [i, max(0, min(1, (v - list[i]) / (list[i + 1] - list[i])))]; };
const depth = (x, y) => { const [i, s] = place(XS, x), [j, t] = place(YS, y), at = (a, b) => DARK[b][a]; return (at(i, j) * (1 - s) + at(i + 1, j) * s) * (1 - t) + (at(i, j + 1) * (1 - s) + at(i + 1, j + 1) * s) * t; };
/** Its bands end in long level tongues, a row or two at a time. */
const water = (x, y) => WATER[max(0, min(9, round(depth(x + [0, 9, -6, 14, 3, -11, 6, -3][(y * 5 + floor(y / 7)) & 7], y))))];

const HEART = [[0, 0], [0.1, 0.4], [0.36, 0.52], [0.7, 0.34], [1, 0]], LOBES = [[0, 0.04], [0.14, 0.12], [0.2, 0.5], [0.34, 0.42], [0.4, 0.16], [0.52, 0.5], [0.66, 0.4], [0.7, 0.14], [0.86, 0.26], [1, 0]];
/** A leaf, lighter on its upper side. `long` and `wide` in dots, `turn` where it points; `g` its outline, dark, light and rib. */
function leaf(p, x, y, long, wide, turn, g, shape = HEART) {
  const at = ([a, b]) => [x + a * long * cos(turn) - b * wide * sin(turn), y + a * long * sin(turn) + b * wide * cos(turn)], l = p.layer(), up = cos(turn) >= 0 ? -1 : 1, draw = shape === LOBES ? 'poly' : 'blob';
  const side = (k) => shape.map(([a, b]) => at([a, b * k]));
  l[draw]([...side(1), ...side(-1).reverse()], g[1]);
  const lit = p.layer(); lit[draw]([...side(up), at([0.5, 0])], g[2]);
  l.put(lit, 0, 0, { only: (i, j) => l.has(i, j) });
  const rib = (pts) => l.line(pts.map(at), (i, j) => (l.has(i, j) ? g[3] : null));
  rib([[0.05, 0], [0.9, 0]]);
  if (long > 15 && shape === HEART) for (const a of [0.22, 0.42, 0.62]) { rib([[a, 0], [a + 0.18, 0.4]]); rib([[a, 0], [a + 0.18, -0.4]]); }
  l.outline(g[0]);
  p.put(l);
}
/** A fin: its rays, the black line along its front, and the white edge outside that. */
function fins(p, pts, edge, rays) {
  const l = p.layer();
  l.blob(pts, fin[4]);
  for (const r of rays) l.line(r, (x, y) => (l.has(x, y) ? fin[2] : null));
  l.rim((c) => (c === fin[4] ? fin[5] : c), null);
  l.outline(line);
  l.curve(edge, line, 1.6); l.curve(edge.map(([x, y]) => [x - 0.7, y - 1]), cream);
  p.put(l);
}

/** The falls and the boulder at the top left. */
function falls(p) {
  p.rect(0, 0, 112, 20, green[2]);
  p.poly([[20, 0], [100, 0], [92, 8], [84, 14], [76, 20], [20, 20]], WATER[1]);
  for (const [x, y, n, c] of [[28, 2, 14, blue], [34, 4, 20, blue], [40, 6, 26, WATER[3]], [48, 8, 34, blue], [30, 7, 12, WATER[3]], [70, 5, 12, foam], [58, 4, 14, WATER[2]], [44, 5, 9, foam]]) p.rect(x, y, n, 1, c);
  p.poly([[34, -1], [104, -1], [96, 5], [78, 4], [62, 3], [46, 3]], sage[1]); p.line([[42, 2], [60, 3], [80, 4], [94, 4]], sage[2]);
  // The curtain spreads as it falls.
  for (let i = 0; i < 25; i++) { const x = 30 + i * 2.1; p.line([[x, 11 + (i * 5) % 3], [x + (x - 55) * 0.16, 18 - (i * 3) % 3]], [WATER[3], blue, WATER[3], foam, WATER[4]][i % 5]); }
  p.curve([[28, 12], [40, 10], [60, 11], [76, 9], [86, 10]], foam);
  p.rect(26, 18, 54, 2, foam); for (const [x, n] of [[25, 6], [36, 4], [45, 9], [59, 3], [66, 7], [77, 5]]) p.rect(x, 20, n, 1, foam);
  for (const [x, n] of [[31, 3], [42, 2], [54, 4], [63, 2], [72, 3]]) p.rect(x, 18, n, 1, WATER[1]);
  for (let y = 22; y < 40; y++) p.rect(27 + (y * 3) % 4, y, 8 - (y * 5) % 6, 1, y < 31 ? WATER[0] : WATER[2]);
  const stone = p.layer();
  stone.blob([[-4, 4], [6, 1], [18, 2], [26, 7], [27, 16], [24, 21], [-4, 22]], sage[1]);
  stone.blob([[-4, 4], [6, 1], [18, 2], [24, 6], [21, 11], [9, 10], [-4, 13]], sage[2]); stone.blob([[-4, 4], [6, 2], [15, 3], [18, 5], [8, 7], [-4, 9]], sage[4]);
  for (const [x, y] of [[3, 15], [9, 13], [14, 17], [19, 14], [6, 19]]) stone.rect(x, y, 4, 1, WATER[7]);
  for (const [x, y, n] of [[12, 3, 5], [19, 5, 4], [22, 8, 3], [4, 6, 4]]) stone.rect(x, y, n, 1, green[3]);
  stone.outline(sage[0]); p.put(stone);
  for (const [x, y, n] of [[0, 22, 22], [2, 24, 15], [0, 26, 9], [12, 27, 8]]) p.rect(x, y, n, 1, WATER[6]);
}

/** The bank over the pool: grass behind, a grey stone, dark earth underneath, and what grows on it. */
function shore(p) {
  p.poly([[84, 15], [96, 4], [104, -1], [264, -1], [264, 60], [226, 50], [150, 30], [96, 24]], green[1]);
  for (let i = 0; i < 44; i++) { const x = 176 + hash(i, 5, 0, 7) * 88, y = hash(i, 6, 0, 7) * 26; p.line([[x, y + 8], [x + 5, y]], i % 3 ? green[2] : sage[2]); }
  p.blob([[168, -4], [198, -4], [194, 8], [186, 18], [178, 24], [170, 14]], sage[2]); p.blob([[172, -4], [195, -4], [188, 7], [179, 11]], WATER[2]); p.blob([[176, -4], [188, -4], [184, 4], [177, 5]], WATER[1]);
  const bank = p.layer();
  bank.blob([[86, 48], [87, 32], [92, 20], [102, 11], [116, 10], [134, 18], [152, 22], [172, 24], [188, 17], [204, 14], [222, 18], [238, 30], [246, 50], [226, 54], [196, 50], [160, 51], [120, 50]], WATER[8]);
  bank.blob([[90, 34], [95, 21], [104, 13], [112, 15], [112, 24], [102, 32]], WATER[7]); bank.blob([[166, 34], [178, 26], [194, 20], [210, 22], [202, 34], [184, 40]], WATER[7]); bank.blob([[116, 30], [130, 26], [142, 30], [136, 38], [122, 38]], WATER[7]);
  for (const [x, y] of [[123, 34], [128, 31], [133, 36], [139, 28], [146, 27], [154, 28], [176, 28], [181, 25], [168, 37], [194, 41], [199, 39], [190, 34], [208, 34], [99, 20], [106, 17], [97, 28], [161, 35], [130, 39]]) bank.dots([[x, y], [x + 1, y], [x + 1, y + 1], [x + 3, y + 1], [x + 4, y - 1]], crumb);
  for (const [x, y, n] of [[172, 30, 5], [182, 31, 6], [187, 24, 7], [196, 27, 6], [205, 29, 4], [178, 34, 4]]) bank.rect(x, y, n, 1, green[2]);
  p.put(bank);
  for (const [g, c] of [[[[112, 2], [96, 10], [84, 32]], 1], [[[114, 4], [102, 12], [93, 30]], 1], [[[110, 0], [92, 8], [76, 25]], 1], [[[116, 6], [108, 14], [102, 26]], 1], [[[108, 8], [92, 18], [81, 36]], 1], [[[114, 0], [100, 6], [88, 24]], 3], [[[118, 0], [104, 3], [94, 15]], 3], [[[104, 10], [90, 20], [86, 35]], 2]]) p.curve(g, green[c], [2, 1.8, 1]);
  const leafy = [green[0], green[2], green[4], green[1]], lit = [green[0], green[3], green[5], green[1]], yellow = [green[0], lime[3], lime[5], green[2]], grey = [sage[0], sage[2], sage[4], sage[1]];
  for (const [x, y, n, b, t, g] of [[128, -2, 14, 9, 2.6, leafy], [146, -3, 13, 9, 0.5, leafy], [160, -3, 14, 9, 0.6, lit], [120, 6, 13, 10, 2.2, leafy], [134, 0, 13, 9, 1.4, leafy], [168, 6, 13, 8, 0.7, leafy], [128, 5, 14, 10, 1.8, lit], [150, 1, 13, 10, 1.2, lit], [142, 9, 15, 10, 1.75, leafy], [156, 8, 13, 10, 1.3, lit], [160, 13, 15, 9, 1.35, leafy], [148, 6, 14, 10, 1.6, lit],
    [222, 8, 28, 15, -0.3, leafy], [212, -9, 18, 17, 1.6, yellow], [211, 8, 22, 17, 2.9, lit], [213, 10, 17, 15, 1.62, yellow]]) leaf(p, x, y, n, b, t, g);
  for (const [x, y, n, b, t] of [[242, 26, 28, 17, -1.75], [240, 25, 22, 15, -2.6], [241, 26, 30, 12, 3.05], [243, 28, 22, 14, -0.15], [240, 28, 23, 15, 2.2], [243, 30, 21, 14, 0.5], [244, 32, 24, 14, 1.15]]) leaf(p, x, y, n, b, t, grey, LOBES);
  // Long grass falling towards the pool from a bright tuft at the edge.
  p.blob([[266, 46], [254, 50], [244, 58], [238, 70], [244, 84], [256, 92], [266, 96]], green[1]);
  const tips = smooth([[196, 60], [200, 74], [206, 88], [215, 101], [226, 110], [238, 115], [248, 114]], false, 10), tops = smooth([[226, 38], [228, 46], [231, 54], [236, 62], [242, 70], [248, 78], [254, 86]], false, 10);
  for (const [c, wide, from, by, out] of [[green[1], [3, 2.4, 1], 0, 5, 0], [green[2], [2.4, 2, 1], 2, 6, 5], [green[3], [2, 1.6, 1], 4, 8, 9], [green[4], 1, 1, 9, 15], [lime[4], 1, 6, 14, 20]])
    for (let i = from, k = 0; i < tips.length; i += by, k++) { const t = i / tips.length, pull = (out + [0, 6, 2, 9][k % 4]) / 60, [x, y] = tips[i], [u, v] = tops[i]; p.curve([[264, 60 + t * 28], [u + (264 - u) * pull * 0.6, v + 2 * (k % 2)], [x + (250 - x) * pull, y - (y - 60) * pull * 0.6]], c, wide); }
  // The tuft itself: short bright blades, some standing up and some falling.
  for (const [x, y, k] of [[250, 34, 2], [255, 38, 3], [259, 32, 2], [262, 40, 3], [250, 110, 1], [256, 116, 2], [261, 112, 3], [253, 104, 3], [259, 104, 4]]) p.curve([[265, 74], [(x + 264) / 2 - 1, (y + 74) / 2 - (y > 74 ? 5 : 0)], [x, y]], green[k], [3, 2, 1]);
  for (const [x, y, c] of [[249, 62, 3], [253, 54, 3], [259, 52, 3], [248, 72, 3], [249, 82, 3], [254, 90, 3], [260, 94, 3], [256, 58, 5], [252, 68, 4], [252, 78, 5], [257, 86, 4], [261, 58, 4]]) p.curve([[266, 74], [(x + 266) / 2 - 1, (y + 74) / 2 - 3], [x, y]], lime[c], c === 3 ? [4, 3, 1] : 1);
}

export default (w, h) => {
  const p = new Pic(w, h, water);
  // Ripples: level dashes, one step lighter or darker than the water they lie on.
  for (let i = 0; i < 210; i++) { const x = floor(hash(i, 1, 0, 7) * w), y = floor(22 + hash(i, 2, 0, 7) * 103), n = 5 + hash(i, 3, 0, 7) * 13, k = WATER.indexOf(p.get(x, y)) + (hash(i, 4, 0, 7) > 0.5 ? 1 : -1); p.rect(x, y, n, 1, WATER[max(0, min(9, k))]); }
  // Green hanging down in the water under the grass.
  for (const [x, y, n] of [[213, 109, 8], [222, 113, 9], [231, 116, 8], [240, 117, 8], [249, 108, 14], [257, 98, 22]]) for (let k = 0; k < n; k += 1) if (k % 5 < 3) p.rect(x - [0, 2, 1, 3, 1][k % 5], y + k, 5 + (k % 3), 1, k % 2 ? WATER[4] : green[2]);
  falls(p);
  shore(p);

  // Rings where the tail has just left the water, and drops falling back.
  for (const [a, b, rx, ry, c] of [[2.6, 4.4, 20, 7, blue], [-1.1, 1.9, 20, 7, blue], [2.2, 3.7, 31, 11, blue], [-0.6, 1.3, 31, 11, WATER[2]], [-0.4, 0.7, 41, 15, WATER[3]]]) p.line(Array.from({ length: 25 }, (_, i) => { const t = a + ((b - a) * i) / 24; return [165 + rx * cos(t), 94 + ry * sin(t)]; }), c);
  for (const [x, y] of [[139, 85], [148, 91], [186, 91], [183, 99], [200, 102], [153, 104], [167, 97]]) p.stamp(x, y, '.##.\n#oo#\n#..#', { '#': foam, o: blue });
  for (const s of [[[171, 62], [182, 67], [194, 77]], [[168, 63], [178, 70], [186, 79]], [[134, 62], [142, 66], [149, 73]], [[110, 81], [118, 78], [126, 77]]]) p.curve(s, blue);

  // The part of the fish behind the bend, with its tail.
  const tail = p.layer();
  tail.blob([[126, 55], [138, 53], [150, 52], [157, 56], [163, 65], [167, 75], [161, 78], [155, 76], [152, 68], [146, 61], [137, 57]], bark);
  tail.curve([[142, 55], [152, 60], [159, 70], [162, 76]], olive, 6); tail.curve([[143, 56], [151, 62], [157, 73]], teal, 2); tail.curve([[154, 54], [161, 63], [166, 74]], gold);
  tail.poly([[155, 75], [167, 74], [172, 83], [177, 97], [171, 92], [165, 91], [160, 93], [156, 98], [155, 88]], WATER[7]);
  for (const r of [[[158, 78], [158, 94]], [[161, 77], [161, 91]], [[164, 77], [166, 90]], [[166, 77], [171, 91]]]) tail.line(r, crumb);
  tail.line([[157, 96], [161, 92], [166, 90], [171, 91], [175, 95]], orange);
  tail.dots([[149, 57], [155, 63], [158, 69], [160, 63], [163, 70]], gold); tail.dots([[152, 59], [153, 59], [156, 66], [157, 66]], fin[3]);
  tail.outline(line); tail.line([[167, 74], [173, 84], [177, 96]], cream);
  p.put(tail);
  const sail = p.layer();
  sail.blob([[81, 54], [81, 44], [84, 41], [99, 38], [96, 43], [88, 50]], WATER[7]); for (const x of [84, 88, 92, 96]) sail.line([[x, 40], [x - 1, 51]], (i, j) => (sail.has(i, j) ? orange : null)); sail.outline(line); p.put(sail);
  fins(p, [[91, 88], [96, 82], [103, 80], [109, 81], [102, 85]], [[91, 88], [100, 87], [109, 82]], [[[94, 86], [104, 82]]]);
  fins(p, [[116, 60], [122, 58], [129, 58], [134, 62], [126, 62]], [[117, 62], [126, 63], [134, 62]], [[[118, 60], [130, 60]]]);

  // The body, from the gills to the bend: its colours run along it, between the line of the back and that of the belly.
  const back = [[62, 101], [62, 94], [66, 79], [70, 67], [77, 56], [87, 47], [97, 41], [108, 38], [119, 38], [130, 41], [141, 46], [153, 53]], belly = [[76, 105], [79, 102], [85, 96], [92, 88], [99, 79], [107, 70], [113, 64], [120, 58], [127, 55], [135, 53], [143, 52], [152, 54]];
  const body = p.layer(), part = (from, to, c) => body.poly([...smooth(between(back, belly, from).slice(2)), ...smooth(between(back, belly, to).slice(2)).reverse()], c);
  part(0, 1, cream); part(0.92, 1, shade); part(0, 0.7, rose); part(0, 0.54, olive); part(0.24, 0.4, teal); part(0, 0.22, bark);
  // The head: dark on top, gold on the cheek, and the mouth wide open.
  body.blob([[67, 77], [82, 78], [85, 86], [86, 95], [80, 101], [75, 106], [68, 109], [66, 108], [71, 104], [72, 99], [66, 90]], cream);
  body.poly([[63, 104], [68, 100], [73, 97], [73, 101], [71, 105]], fin[3]); body.line([[65, 103], [71, 100]], fin[2]);
  body.blob([[67, 77], [79, 78], [81, 84], [78, 91], [73, 96], [68, 99], [64, 104], [61, 102], [62, 93]], bark);
  body.blob([[70, 88], [74, 82], [79, 82], [80, 86], [77, 91], [73, 95], [68, 98]], olive); body.dots([[73, 86], [74, 85], [76, 84], [77, 84], [73, 90], [74, 89], [76, 88], [71, 93], [72, 92]], gold); body.curve([[70, 79], [75, 80], [79, 80]], WATER[6]); body.curve([[65, 102], [69, 98], [76, 94]], shade, 1.6);
  body.curve([[81, 79], [82, 86], [79, 92], [75, 96]], line); body.curve([[83, 80], [84, 87], [81, 93]], rose); body.curve([[85, 82], [86, 88], [83, 95]], shade); body.curve([[87, 84], [88, 89], [85, 95]], rose); body.curve([[78, 95], [77, 100], [73, 105]], shade);
  body.rim((c) => (c === bark ? WATER[6] : c), null);
  body.outline(line);
  body.stamp(64, 87, '.kkkk.\nkggggk\ngkfkkg\ngkkkkg\nkgkkgk\n.kggk.', { k: line, g: gold, f: foam });
  p.put(body);
  // Its marks: worm tracks on the back, gold spots, and red ones in pale rings.
  const run = smooth(between(back, belly, 0.1).slice(2)); for (let i = 5; i < run.length - 6; i += 4) { const [x, y] = run[i].map(round); p.dots(i % 8 === 1 ? [[x, y], [x + 1, y - 1], [x + 2, y - 1]] : [[x, y], [x + 1, y], [x + 2, y + 1]], olive); }
  for (const [x, y] of [[74, 74], [79, 65], [84, 59], [90, 53], [96, 48], [103, 44], [111, 41], [119, 42], [128, 43], [136, 46], [79, 74], [84, 68], [88, 61], [94, 56], [101, 51], [108, 46], [113, 47], [82, 76], [93, 61], [99, 56], [106, 51], [145, 50], [126, 47]]) p.dots([[x, y], [x + 1, y]], gold);
  for (const [x, y] of [[77, 70], [81, 70], [84, 64], [91, 57], [97, 52], [104, 48], [115, 44], [123, 43], [132, 45], [89, 66], [96, 60], [104, 55]]) { p.dots([[x - 1, y], [x + 2, y], [x, y - 1], [x + 1, y - 1], [x, y + 1], [x + 1, y + 1]], WATER[1]); p.dots([[x, y], [x + 1, y]], fin[3]); }
  fins(p, [[84, 81], [86, 72], [90, 65], [92, 71], [90, 77]], [[84, 81], [86, 72], [90, 65]], [[[87, 79], [90, 69]]]);
  fins(p, [[115, 56], [119, 49], [125, 44], [124, 50], [120, 54]], [[115, 56], [119, 49], [125, 44]], [[[118, 54], [123, 47]]]);
  fins(p, [[150, 53], [158, 54], [166, 57], [171, 62], [164, 62], [157, 58]], [[151, 53], [160, 54], [171, 61]], [[[156, 56], [167, 61]]]);
  // The fly in its lip, and the line running back up to somebody pleased.
  const fly = p.layer(); fly.poly([[70, 108], [74, 104], [80, 102], [77, 107], [72, 110]], orange); fly.line([[72, 108], [78, 104]], WATER[7]); fly.outline(line); p.put(fly);
  p.line([[80, 102], [151, 51], [221, -1]], cream);
  return p;
};
