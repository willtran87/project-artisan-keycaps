// After Hokusai's Umezawa Manor in Sagami Province.
import { Pic, bands, mix, shades } from './kit.mjs';

const navy = shades('#2b5f98'), pond = shades('#78b7c4'), green = shades('#86bd97'), leaf = shades('#6f937c'), paper = '#f7e6c4', warm = '#f1cb93', line = '#14294f', white = '#fdf6e3', leg = '#2b4672';

/** A shape with a dark edge, and inside it whatever `more` adds. */
function shape(p, points, c, more, edge = line) { const l = p.layer(); l.blob(points, c); more?.(l, (x, y) => l.has(x, y)); if (edge) l.outline(edge); p.put(l); }
/** Bushes on a hill: short marks in even rows. */
const tufts = (l, c, by = 9) => l.each((k, x, y) => { const row = y >> 2, at = (x + row * 4 + (row % 3)) % by; return y % 4 === 1 && at <= 1 ? c : k; });
/** A dark tree of three flat clumps on a stem. */
function tree(p, x, y, s = 1) { const l = p.layer(); l.line([[x, y], [x, y - 5 * s]], line, 1); for (const [a, b, r] of [[-3, -3, 3.6], [4, -4, 3.4], [0, -7, 3.4]]) l.oval(x + a * s, y + b * s, r * s, 1.7 * s, leaf[1]); for (const [a, b] of [[-4, -4], [3, -5], [-1, -8]]) l.line([[x + a * s, y + b * s], [x + (a + 2) * s, y + b * s]], leaf[3]); p.put(l); }
/** Where one bank of mist lies over another: its thin edge runs on into the paper and curls. */
const lap = (p, x, y, long, side = 1) => p.curve([[x, y], [x + long * 0.4 * side, y + 2], [x + long * 0.85 * side, y + 1], [x + long * side, y - 1]], navy[3]);

/** A standing crane, body at (x, y), looking right (or left with `s` -1). `neck` runs from its breast to its head, and `bills` are where the bill ends. */
function crane(p, x, y, s, neck, bills, legs, dark) {
  const at = (list) => list.map(([a, b]) => [x + a * s, y + b]), l = p.layer(), [hx, hy] = neck.at(-1), way = Math.sign(bills[0][0] - hx);
  for (const g of legs) { const [a, b] = g.at(-1); p.line(at(g), leg).line(at([[a - 3, b + 1], [a, b], [a + 4, b + 1]]), leg).line(at([[a, b], [a + 2, b + 3]]), leg).dot(x + (g[1][0] - 1) * s, y + g[1][1], leg); }
  l.blob(at([[-11, 0], [-6, -4], [0, -5], [7, -4], [11, -1], [10, 3], [5, 5], [-2, 5], [-8, 3]]), white);
  l.poly(at([[-4, 4], [6, 4], [2, 8]]), white);
  l.curve(at(neck), white, [5, 3, 2.2, 2.2]);
  l.oval(x + hx * s, y + hy, 2, 1.4, white);
  l.outline(line);
  // The dark feathers that hang over its tail, and the blue lines of the wing.
  l.blob(at(dark ? [[4, -4], [-3, -5], [-10, -3], [-16, 4], [-18, 11], [-14, 8], [-13, 12], [-8, 7], [0, 5], [6, 1]] : [[-5, -3], [-10, -2], [-15, 3], [-18, 10], [-14, 8], [-13, 12], [-9, 7], [-5, 4]]), line);
  for (const c of dark ? [[[1, -2], [-6, 0], [-12, 6]], [[2, 1], [-4, 3], [-9, 6]]] : [[[-7, -1], [-11, 2], [-14, 7]]]) l.curve(at(c), navy[3]);
  for (const c of dark ? [] : [[[5, -3], [0, -3], [-4, -1]], [[4, 0], [0, 0], [-3, 2]]]) l.curve(at(c), pond[4]);
  l.curve(at(neck.slice(1)), dark ? navy[4] : pond[4]);
  for (const b of bills) l.line(at([[hx + way * 2, hy + Math.sign(b[1] - hy)], b]), line);
  l.dot(x + (hx + way) * s, y + hy, line);
  p.put(l);
}

/** A crane in flight to the right: neck and legs stretched, one wing back and one forward. */
function flying(p, x, y) {
  const at = (list) => list.map(([a, b]) => [x + a, y + b]), l = p.layer();
  p.line(at([[4, 14], [-3, 18], [-8, 19]]), leg).line(at([[6, 15], [0, 20], [-5, 22]]), leg);
  l.poly(at([[15, 11], [15, 5], [8, 1], [-5, 1], [1, 4], [4, 5], [7, 11]]), white);
  l.poly(at([[14, 10], [22, 12], [34, 18], [25, 17], [16, 16], [11, 15]]), white);
  l.blob(at([[4, 13], [9, 9], [16, 7], [20, 8], [16, 12], [9, 15]]), white);
  l.curve(at([[16, 9], [21, 7], [26, 6], [30, 3]]), white, [4, 2.4, 2, 2]);
  l.oval(x + 31, y + 3, 2, 1.2, white);
  l.outline(line);
  l.poly(at([[-5, 1], [8, 1], [7, 3], [2, 4]]), navy[3]).poly(at([[34, 18], [26, 14], [25, 17]]), navy[3]);
  l.poly(at([[6, 12], [0, 15], [1, 17], [4, 16], [5, 18], [10, 14]]), line);
  l.line(at([[33, 3], [39, 1]]), line).dot(x + 32, y + 3, line).curve(at([[19, 8], [24, 7], [29, 4]]), navy[4]).line(at([[12, 5], [13, 9]]), pond[4]).line(at([[9, 4], [10, 8]]), pond[4]);
  p.put(l);
}

export default (w, h) => {
  // The sky: a band of deep blue along the top that fades into bare paper, and a little blue haze low down.
  const p = new Pic(w, h, bands([navy[1], navy[2], navy[3], navy[5], pond[5], mix(pond[6], paper, 0.6), paper], (x, y) => y / 17, { soft: 0.6 }));
  p.rect(0, 40, 140, 28, bands([paper, mix(pond[6], paper, 0.6), pond[5], pond[4]], (x, y) => (y - 38) / 14, { soft: 0.6 }));

  // Fuji: bare paper at the tip, then blue, then nearly black at the foot, with trees along its slopes.
  const fuji = p.layer();
  fuji.poly([[42, 68], [60, 64], [82, 59], [104, 51], [122, 43], [142, 35], [158, 28], [168, 21], [174, 15], [179, 12], [183, 13], [188, 12], [193, 16], [200, 23], [210, 30], [220, 35], [232, 38], [246, 40], [246, 70], [42, 70]], bands([white, mix(navy[6], white, 0.4), navy[5], navy[4], navy[3], navy[2], line], (x, y) => (y - 14) / 40, { soft: 0.6 }));
  for (let x = 50; x < 156; x += 4) for (let y = 20; y < 68; y++) if (fuji.has(x, y)) { fuji.rect(x - 1, y - 1, 3, 2, fuji.get(x, y + 1)).dot(x, y - 2, fuji.get(x, y + 1)); break; }
  p.put(fuji);
  p.line([[158, 28], [168, 21], [174, 15], [179, 12], [183, 13], [188, 12], [193, 16], [200, 23], [210, 30], [220, 35], [232, 38]], line);

  // The green hills at its foot.
  const slope = bands([green[2], green[3], green[4], green[5]], (x, y) => (y - 38) / 22, { soft: 0.6 }), low = bands([green[5], green[4], green[3]], (x, y) => (y - 60) / 18, { soft: 0.6 });
  shape(p, [[134, 66], [150, 60], [160, 52], [170, 44], [182, 37], [194, 36], [204, 40], [216, 42], [228, 38], [244, 38], [250, 60], [200, 72], [140, 72]], slope, (l) => { tufts(l, leaf[1]); l.curve([[188, 54], [198, 46], [212, 43], [222, 50], [230, 56]], leaf[1]); });
  shape(p, [[20, 70], [30, 66], [44, 68], [58, 64], [70, 63], [82, 67], [96, 67], [120, 64], [140, 62], [170, 64], [200, 70], [226, 76], [200, 80], [160, 79], [110, 78], [60, 80], [30, 78]], low, (l) => { tufts(l, leaf[1]); l.curve([[80, 67], [92, 71], [106, 73], [124, 71], [136, 69]], leaf[1]); });

  // Mist: flat banks of bare paper, warm in places, with a thin blue edge.
  const mist = (points, ...glow) => shape(p, points, paper, (l, on) => { for (const [x, y, a, b] of glow) l.oval(x, y, a, b, (u, v) => (on(u, v) ? warm : null)); }, navy[3]);
  mist([[-6, 27], [12, 28], [28, 33], [42, 34], [47, 37], [44, 39], [58, 39], [69, 42], [63, 45], [70, 47], [94, 47], [112, 50], [104, 53], [84, 55], [62, 55], [46, 56], [40, 60], [32, 64], [14, 66], [-6, 66]], [0, 30, 26, 5], [6, 62, 28, 4]);
  mist([[-6, 67], [16, 67], [27, 69], [44, 70], [64, 71], [71, 74], [66, 77], [58, 79], [92, 79], [130, 78], [166, 79], [150, 88], [120, 96], [-6, 96]]);
  mist([[139, 65], [152, 62], [170, 61], [190, 58], [212, 57], [234, 56], [241, 53], [236, 50], [219, 48], [220, 45], [236, 43], [241, 40], [230, 37], [228, 33], [240, 29], [270, 28], [270, 95], [246, 91], [238, 87], [230, 84], [212, 82], [199, 79], [204, 76], [222, 75], [206, 73], [184, 73], [182, 71], [188, 69], [170, 67], [150, 67]], [262, 31, 28, 5], [264, 87, 26, 4]);
  for (const [x, y, n, s] of [[45, 38, 18, -1], [64, 45, 20, -1], [40, 60, 14, -1], [241, 40, 18, 1], [241, 53, 20, 1], [187, 69, 18, 1], [222, 75, 22, 1]]) lap(p, x, y, n, s);

  // Far blue hills and the marsh, from the back to the front.
  const rock = (points) => shape(p, points, navy[2], (l) => l.each((c, x, y) => (l.has(x, y - 3) ? ((x + y) % 5 === 0 ? navy[1] : c) : navy[3])));
  rock([[186, 82], [194, 78], [202, 76], [210, 80], [224, 83], [244, 85], [236, 90], [200, 92]]);
  p.poly([[-1, 95], [w, 93], [w, 119], [190, 121], [-1, 123]], navy[3]);
  for (const [x, y, s] of [[12, 89, 1.3], [28, 89, 1.8], [66, 89, 1], [117, 90, 1.2], [132, 87, 0.9], [205, 86, 0.9]]) tree(p, x, y, s);
  rock([[100, 92], [104, 87], [109, 88], [112, 93]]); rock([[121, 92], [130, 87], [138, 82], [142, 80], [146, 84], [152, 83], [156, 88], [140, 94]]);
  const hill = (points, by) => shape(p, points, bands([green[5], green[5], green[4]], (x, y) => (y - 78) / 40, { soft: 0.5 }), (l) => { tufts(l, leaf[2], by); l.each((c, x, y) => (l.has(x, y + 2) ? c : navy[1])); });
  hill([[-6, 87], [10, 86], [22, 89], [40, 92], [62, 88], [74, 90], [70, 97], [50, 101], [30, 104], [-6, 105]]);
  hill([[94, 96], [110, 92], [134, 90], [152, 83], [166, 79], [178, 77], [190, 79], [200, 84], [214, 91], [236, 90], [252, 93], [270, 95], [270, 104], [200, 103], [176, 101], [146, 101], [122, 101]]);
  rock([[182, 93], [190, 88], [199, 90], [206, 86], [211, 82], [217, 85], [223, 93]]); rock([[232, 101], [240, 95], [245, 93], [250, 97], [258, 93], [272, 98], [270, 103]]);
  hill([[122, 101], [130, 97], [142, 97], [152, 100], [140, 103]], 6); hill([[176, 104], [188, 100], [200, 98], [212, 103], [202, 107], [186, 107]], 6);
  for (const [x, y, s] of [[146, 96, 1], [180, 90, 1.1], [184, 99, 1], [214, 101, 1.1], [231, 92, 1.1], [248, 108, 1]]) tree(p, x, y, s);
  hill([[134, 115], [146, 111], [160, 110], [176, 106], [192, 109], [212, 107], [230, 102], [250, 100], [270, 101], [270, 112], [230, 118], [196, 118], [160, 119], [146, 118]]);

  // The pale shallows, with the bank below.
  shape(p, [[-8, 104], [30, 103], [80, 103], [130, 103], [153, 107], [140, 110], [108, 110], [126, 113], [104, 117], [60, 119], [30, 121], [-8, 121]], bands([pond[5], pond[4], pond[4]], (x, y) => (y - 102) / 20, { soft: 0.6 }), (l, on) => { for (const [x, y, n] of [[6, 108, 10], [68, 107, 9], [120, 106, 14], [32, 117, 12], [70, 114, 8], [104, 114, 10], [4, 116, 8]]) l.line([[x, y], [x + n, y]], pond[6]); }, navy[2]);
  mist([[-8, 123], [40, 124], [90, 122], [150, 122], [194, 121], [188, 118], [200, 117], [232, 116], [238, 114], [222, 111], [232, 107], [252, 105], [270, 104], [270, 130], [-8, 130]], [264, 121, 30, 5]);
  lap(p, 237, 114, 18);

  // Five cranes on the marsh, and two in the air.
  crane(p, 42, 86, 1, [[9, -1], [13, -4], [10, -8], [8, -12]], [[19, -14], [18, -11]], [[[-1, 5], [-2, 13], [-1, 21]], [[3, 5], [5, 13], [4, 20]]], true);
  crane(p, 83, 87, 1, [[9, -1], [13, -5], [9, -9], [9, -14]], [[18, -11]], [[[-1, 5], [-2, 13], [-1, 22]], [[3, 5], [5, 13], [4, 19]]], true);
  crane(p, 109, 95, -1, [[9, 1], [14, 3], [13, 9], [18, 9]], [[12, 16]], [[[-2, 5], [-3, 14], [-2, 20]], [[3, 5], [5, 13], [6, 19]]]);
  crane(p, 58, 93, 1, [[9, 1], [13, 3], [12, 9], [17, 10]], [[11, 17]], [[[-1, 5], [-3, 14], [-2, 24]], [[3, 5], [4, 13], [2, 22]]]);
  crane(p, 24, 95, 1, [[9, 1], [14, 3], [13, 9], [18, 10]], [[12, 16]], [[[-2, 5], [-4, 13], [-3, 21]], [[3, 5], [2, 13], [4, 20]]]);
  flying(p, 101, 13); flying(p, 58, 25);
  return p;
};
