// After NASA's photograph of John Young's jumping salute, Apollo 16.
import { Pic, shades } from './kit.mjs';

const { abs, cos, floor, PI, round, sin } = Math;
const sky = '#110e1d', line = '#1b1629', moon = shades('#928e96'), tan = shades('#a8946a'), gold = shades('#e2a336'), rust = shades('#bd6430'), slate = shades('#7f90b4');
const white = '#f8f2e6', suit = [moon[1], moon[3], '#a69fae', moon[6], white], red = ['#8c1c3a', '#d0344a', '#ea6a68'], night = ['#241e33', '#352d45', moon[1]], blue = [night[1], '#3a5a9c'], brown = night[1];
// Shades that are nearly the same are made one, to keep the list of colours short.
Object.assign(tan, { 1: tan[2], 6: moon[6] }); Object.assign(slate, { 3: slate[2] }); Object.assign(gold, { 1: rust[2], 4: gold[5] }); Object.assign(rust, { 6: gold[6] });

export default (w, h) => {
  const p = new Pic(w, h, sky);
  /** Draw something on its own layer with a dark line round it. */
  const part = (draw, edge = line) => { const l = p.layer(); draw(l); p.put(edge ? l.outline(edge) : l); return l; };

  // The far plain on the right, then the low hill with its rough slope running down to it.
  p.poly([[226, 71], [244, 69], [264, 66], [264, 90], [226, 90]], moon[5]);
  const hill = p.layer().poly([[0, 55], [22, 53], [60, 51], [120, 50], [170, 50], [186, 52], [200, 55], [214, 59], [228, 64], [242, 69], [252, 73], [262, 78], [262, 96], [0, 96]], moon[4]);
  hill.poly([[194, 56], [204, 57], [214, 60], [228, 65], [242, 70], [252, 74], [258, 78], [236, 77], [218, 73], [204, 66]], moon[3]);
  for (const [x, y, n] of [[204, 60, 7], [214, 63, 8], [225, 67, 8], [236, 71, 9], [210, 66, 7], [221, 70, 8], [232, 74, 8]]) hill.line([[x, y], [x + n, y + n * 0.4]], moon[2], 2);
  for (const [x, y, n] of [[198, 57, 5], [210, 60, 6], [230, 67, 6], [216, 67, 5], [227, 72, 5], [243, 73, 5]]) hill.line([[x, y], [x + n, y + n * 0.4]], moon[4]);
  p.put(hill.each((c, x, y) => (!hill.has(x, y - 1) ? moon[6] : c)));
  for (const [x, y, n] of [[128, 57, 9], [137, 63, 6], [126, 70, 8], [138, 75, 7], [187, 66, 8], [192, 73, 9], [4, 60, 8], [11, 67, 6], [2, 75, 6]]) p.rect(x, y, n, 1, moon[3]).rect(x + 2, y + 1, n - 3, 1, moon[5]);
  p.poly([[0, 82], [60, 81], [130, 80], [200, 79], [264, 77], [264, 125], [0, 125]], moon[5]).line([[104, 81], [130, 80], [200, 79], [264, 77]], moon[3]);
  p.poly([[0, 103], [90, 104], [130, 96], [210, 92], [264, 88], [264, 90], [214, 95], [150, 99], [96, 109], [0, 112]], moon[4]);

  // Long black shadows: the lander's, and one from something out of the picture.
  p.poly([[0, 99], [40, 96], [120, 93], [170, 92], [206, 89], [236, 87], [264, 86], [264, 87], [240, 90], [208, 92], [190, 95], [160, 95], [128, 98], [104, 103], [90, 107], [40, 110], [0, 107]], line);
  p.poly([[186, 124], [206, 120], [226, 119], [264, 118], [264, 121], [228, 122], [204, 122]], line);
  // Craters: the wall on the left is in shade, the far one in the sun.
  for (const [x, y, a, b] of [[244, 107, 15, 5], [126, 115, 13, 4], [30, 119, 15, 4], [247, 96, 9, 2], [206, 84, 7, 1.6], [116, 105, 6, 1.6], [240, 82, 8, 1.6], [150, 87, 6, 1.4]]) p.oval(x + 1, y + 1, a, b, moon[6]).oval(x, y, a, b, moon[2]).oval(x + a * 0.2, y + b * 0.35, a * 0.8, b * 0.7, moon[4]);
  // Boot marks, in the walks that made them: left, right, left.
  for (const [x, y] of [[101, 110], [107, 112], [113, 109], [142, 105], [146, 109], [141, 113], [146, 117], [153, 118], [159, 121], [186, 100], [192, 98], [199, 99], [205, 97], [212, 98], [218, 95], [225, 96], [231, 94], [50, 115], [56, 117], [62, 115], [68, 117]]) p.rect(x, y, 3, 2, moon[2]).rect(x + 1, y + 2, 3, 1, moon[6]);
  // Stones.
  for (const [x, y, s] of [[217, 80, 1], [236, 92, 0], [196, 86, 0], [256, 112, 1], [76, 121, 2], [222, 113, 0], [133, 87, 1], [254, 82, 0], [6, 114, 0], [82, 113, 0], [133, 104, 0], [120, 88, 0]]) part((l) => { l.poly([[x, y + s], [x + 1 + s, y - 1 - s], [x + 4 + s * 2, y - 1 - s], [x + 6 + s * 3, y + 1], [x + 6 + s * 3, y + 2 + s], [x, y + 2 + s]], moon[6]); l.each((c, i, j) => (l.has(i + 2, j + 1) ? c : moon[3])); }, moon[1]);

  // The lander. First its right leg, behind everything.
  const strut = (a, b, wide, c, beads = false) => part((l) => { l.line([a, b], c[2], wide); l.each((v, x, y) => (l.has(x - 1, y) ? v : beads && y % 4 < 2 ? c[6] : c[4])); });
  strut([92, 80], [102, 60], 3, rust); strut([103, 60], [123, 95], 4, rust); strut([100, 80], [115, 83], 2, rust); part((l) => l.oval(124, 96, 6, 1.6, tan[3]).rect(120, 95, 7, 1, tan[5]));
  // The lower half: dark on the right, crumpled gold foil in the sun.
  part((l) => { l.poly([[29, 58], [44, 54], [88, 53], [90, 96], [22, 96], [22, 66]], night[0]).rect(62, 62, 26, 1, night[1]).rect(62, 72, 26, 1, night[1]).rect(74, 54, 1, 40, night[1]).rect(46, 54, 42, 2, rust[3]).rect(50, 54, 30, 1, gold[4]); });
  part((l) => {
    l.poly([[31, 64], [41, 58], [60, 58], [61, 96], [30, 96]], rust[3]);
    for (const s of [[[45, 59], [51, 63], [46, 70]], [[53, 66], [60, 62], [60, 72]], [[46, 73], [53, 78], [45, 84]], [[55, 76], [60, 78], [60, 88], [52, 86]], [[32, 66], [36, 72], [32, 80]], [[36, 82], [40, 80], [38, 90], [33, 90]]]) l.poly(s, rust[1]);
    for (const s of [[[52, 59], [59, 59], [54, 65]], [[47, 71], [52, 65], [54, 73]], [[54, 79], [57, 73], [60, 77]], [[46, 86], [52, 80], [54, 86]], [[36, 63], [40, 61], [37, 71]], [[33, 83], [37, 76], [38, 81]]]) l.poly(s, gold[3]);
    for (const s of [[[52, 59], [54, 65]], [[52, 65], [47, 71]], [[57, 73], [54, 79]], [[52, 80], [46, 86]], [[36, 63], [37, 71]], [[37, 76], [33, 83]]]) l.line(s, gold[5]);
  });
  part((l) => { l.blob([[21, 67], [25, 65], [29, 67], [30, 76], [29, 84], [24, 85], [20, 80]], gold[3]); l.each((c, x, y) => (l.has(x - 2, y) ? c : gold[5])); l.curve([[25, 67], [24, 75], [26, 83]], gold[1]).curve([[28, 68], [27, 76], [28, 83]], gold[1]); });
  part((l) => { l.poly([[21, 65], [28, 58], [38, 55], [46, 54], [45, 60], [38, 61], [30, 64], [24, 67]], slate[4]).line([[23, 64], [30, 58], [44, 55]], slate[6], 2).line([[30, 62], [36, 57]], slate[2]).line([[40, 60], [41, 56]], slate[2]); });
  strut([43, 61], [38, 92], 4, gold, true); strut([22, 68], [4, 100], 4, gold, true); part((l) => l.rect(0, 100, 8, 2, tan[3]).rect(0, 100, 8, 1, tan[5]));

  // The upper half: a dark right side, then the big plates that face the sun.
  part((l) => { l.poly([[62, 12], [72, 13], [88, 11], [94, 17], [94, 50], [88, 53], [44, 53], [44, 40], [62, 40]], night[0]).poly([[76, 16], [86, 16], [86, 20], [74, 22]], tan[3]).line([[76, 16], [86, 16]], tan[5]).poly([[75, 23], [84, 23], [80, 30]], slate[4]).line([[75, 23], [80, 30]], slate[6]).poly([[80, 31], [83, 34], [82, 47], [79, 47]], night[2]).line([[91, 16], [91, 50]], night[2], 2).poly([[66, 14], [71, 14], [71, 40], [66, 40]], night[1]).rect(73, 32, 4, 2, white).rect(76, 35, 1, 3, white); });
  part((l) => l.poly([[30, 30], [41, 24], [41, 48], [31, 46]], tan[3]).poly([[29, 30], [33, 25], [41, 21], [41, 26], [32, 30]], slate[4]).line([[32, 26], [41, 21]], slate[6], 2).line([[32, 45], [41, 47]], tan[1]).line([[36, 28], [36, 45]], tan[2]));
  part((l) => {
    l.poly([[41, 21], [47, 12], [66, 11], [65, 41], [48, 41], [46, 47], [41, 42]], tan[4]);
    l.poly([[41, 21], [47, 12], [48, 32], [41, 28]], tan[5]).poly([[41, 29], [47, 33], [46, 47], [41, 42]], tan[2]);
    l.poly([[49, 13], [65, 12], [65, 15], [49, 16]], tan[5]).line([[48, 25], [65, 25]], tan[2]).line([[48, 32], [65, 31]], tan[2]).line([[56, 25], [56, 41]], tan[2]);
    l.poly([[49, 33], [55, 33], [55, 40], [49, 40]], tan[6]).line([[57, 33], [64, 39]], tan[6]).line([[46, 33], [46, 42]], white, 2).oval(48, 18, 2.4, 4, line);
  });
  // Struts under it, the thruster on the left with its cones, and the pale shield below that.
  for (const s of [[[48, 42], [65, 42]], [[54, 42], [57, 49], [65, 44]], [[60, 53], [73, 41]], [[31, 41], [39, 53]], [[81, 46], [86, 53]]]) p.line(s, tan[5]);
  part((l) => l.poly([[27, 40], [30, 40], [28, 56], [23, 56], [25, 49]], slate[5]).line([[28, 41], [26, 55]], slate[3]));
  part((l) => l.rect(25, 31, 5, 5, night[2]).rect(25, 31, 1, 5, white).poly([[24, 26], [28, 26], [27, 30], [25, 30]], tan[6]).poly([[25, 37], [27, 37], [28, 40], [24, 40]], white).rect(22, 32, 3, 3, tan[4]));
  // Aerials on the roof.
  part((l) => l.rect(44, 5, 5, 4, night[2]).rect(44, 5, 5, 1, slate[5]).line([[47, 5], [47, 1]], tan[5]).line([[48, 9], [51, 12]], tan[5]).line([[34, 14], [41, 17]], tan[4]).line([[35, 18], [38, 12]], tan[4]));
  part((l) => { l.oval(98, 8, 5, 2.6, slate[2], -0.4).line([[93, 9], [102, 5]], white).line([[95, 11], [88, 13], [82, 12]], tan[4], 2).line([[95, 4], [97, 7]], white); });

  // The rover, parked in front. A pale sack behind it, the far wheels, then the frame and what stands on it.
  const wheel = (x, y, r, guard = true) => {
    part((l) => { l.oval(x, y, r, r, moon[2]).oval(x, y, r - 2, r - 2, moon[4]).oval(x, y, r - 4, r - 4, moon[5]).line([[x - 1, y + 2], [x + 1, y - 2]], line, 2); for (let i = 0; i < 12; i++) l.dot(x + (r - 0.6) * cos((i * PI) / 6), y + (r - 0.6) * sin((i * PI) / 6), moon[4]); });
    const arc = (out, a, b) => Array.from({ length: 9 }, (_, i) => [x + (r + out) * cos(PI + a + ((b - a) * i) / 8), y + (r + out) * sin(PI + a + ((b - a) * i) / 8)]);
    if (guard) part((l) => l.line(arc(1.5, 0.1, PI), rust[4], 3).line(arc(2, 0.3, 2), rust[6]));
  };
  const box = (x, y, a, b, c) => part((l) => l.rect(x, y, a, b, c[3]).rect(x, y, a, 1, c[4]).rect(x, y, 1, b, c[4]).rect(x + a - 2, y + 1, 2, b - 1, c[2]));
  part((l) => { l.blob([[82, 82], [90, 78], [98, 79], [105, 88], [102, 94], [92, 97], [80, 95]], suit[2]); l.each((c, x, y) => (l.has(x - 3, y - 2) ? c : suit[3])); l.line([[90, 80], [94, 88], [92, 95]], suit[1]).line([[98, 82], [99, 91]], suit[1]); });
  wheel(35, 101, 6, false); wheel(79, 100, 6, false);
  part((l) => l.rect(18, 73, 1, 16, suit[3]).rect(25, 71, 1, 18, suit[3]).poly([[13, 77], [16, 74], [23, 74], [21, 77]], slate[5]).rect(18, 80, 8, 1, suit[2])); // the tool rack
  part((l) => { l.blob([[12, 84], [16, 80], [21, 82], [22, 89], [12, 89]], suit[3]); l.each((c, x, y) => (l.has(x - 1, y - 1) ? c : white)); }); box(23, 83, 5, 6, gold);
  for (const x of [30, 41]) part((l) => { l.poly([[x, 74], [x + 4, 73], [x + 7, 83], [x + 12, 84], [x + 12, 87], [x + 3, 88]], suit[3]).line([[x, 74], [x + 3, 87]], white); for (let k = 0; k < 3; k++) l.line([[x + 2 + k, 77 + k * 3], [x + 5 + k, 76 + k * 3]], suit[1]); }); // two seats
  part((l) => l.poly([[62, 78], [66, 76], [70, 88], [64, 89]], suit[3]).line([[63, 78], [66, 88]], white, 2)); box(70, 81, 5, 8, gold);
  part((l) => l.rect(57, 76, 2, 12, suit[2]).poly([[53, 71], [60, 69], [61, 75], [54, 77]], suit[3]).line([[53, 71], [60, 69]], white).dots([[55, 74], [57, 73], [59, 72]], line)); // its controls
  part((l) => l.poly([[10, 89], [88, 88], [88, 94], [12, 95]], suit[2]).rect(12, 89, 75, 1, white).rect(14, 93, 72, 1, suit[1]));
  // Its dish, open like an umbrella.
  part((l) => l.line([[77, 58], [77, 88]], white, 2).rect(75, 58, 4, 3, tan[5])); part((l) => l.poly([[66, 64], [71, 65], [77, 66], [83, 65], [88, 64], [83, 69], [77, 71], [71, 69]], tan[5]).line([[67, 64], [77, 66], [87, 64]], white).line([[77, 66], [77, 70]], tan[3]).line([[71, 65], [74, 70]], tan[3]).line([[83, 65], [80, 70]], tan[3]));
  wheel(14, 102, 8); wheel(61, 101, 9);

  // The flag on its rod: thirteen stripes and a blue corner with plain dots for stars.
  part((l) => {
    for (let v = 28; v < 68; v++) for (let u = 86; u < 130; u++) {
      const x = u - 88 - round((v - 35) / 14), row = v - 35 + round((u - 88) / 13), low = 1 + round(sin(x / 5.5 + 0.6)), k = row < 14 ? row : row - low < 14 ? 14 : row - low, s = floor(k / 2);
      if (x < 0 || row < 0 || s > 12 || x > 35 + 1.4 * sin(row / 5) - row / 12 - (row > 25 ? 2 : 0)) continue;
      const fold = row > 3 && [[8, 0.2], [20, -0.2], [28, 0.2]].some(([a, b]) => abs(x - a - b * row) < 1);
      l.dot(u, v, s % 2 ? (fold ? suit[3] : white) : red[fold ? 0 : 1]);
      if (x < 14 && row < 14) l.dot(u, v, row % 3 === 2 && (x + (row % 2) * 2) % 4 === 3 ? white : fold ? blue[0] : blue[1]);
    }
  });
  part((l) => l.line([[86.6, 33], [90, 70], [95, 126]], gold[5], 2).each((c, x, y) => (l.has(x - 1, y) ? gold[2] : c)));
  p.line([[87, 34], [125, 31]], gold[5]);

  // A camera on its stand, far off.
  p.line([[143, 85], [141, 92]], line).line([[147, 85], [149, 92]], line).line([[145, 85], [145, 93]], line);
  part((l) => l.rect(142, 76, 6, 8, gold[3]).rect(142, 76, 6, 2, gold[5]).rect(146, 78, 2, 6, rust[1]));

  // The astronaut, off the ground: his shadow lies clear of his boots, with its own legs and head.
  p.line([[166, 114], [186, 111]], line, 3).line([[174, 117], [190, 112]], line, 3).oval(196, 110, 11, 3.6, line, -0.12).oval(212, 107, 5, 2.6, line, -0.12);
  const body = (points, marks = () => {}) => part((l) => {
    const m = p.layer();
    l.blob(points, suit[3]); const was = p.layer().put(l), on = { only: (x, y) => was.has(x, y) };
    l.each((c, x, y) => (!was.has(x - 2, y - 1) ? suit[4] : !was.has(x + 2, y + 1) ? suit[2] : c)); marks(m, l); l.put(m, 0, 0, on);
  });
  const dust = (l) => l.each((c, x, y) => (y > 85 ? { [suit[4]]: suit[3], [suit[3]]: suit[2], [suit[2]]: suit[1] }[c] ?? c : c));
  // Backpack.
  body([[154, 40], [156, 35], [162, 29], [168, 34], [168, 50], [162, 66], [156, 67], [152, 63], [152, 52], [154, 47]], (m) => m.line([[155, 38], [167, 36]], suit[2]).line([[156, 53], [156, 66]], suit[2]));
  // Legs, with the red bands at the knee and dusty shins.
  body([[165, 68], [177, 67], [179, 75], [178, 84], [177, 92], [178, 98], [181, 101], [180, 105], [172, 105], [172, 97], [170, 88], [167, 78]], (m, l) => { dust(l); m.line([[168, 83], [180, 81]], red[1], 3).line([[176, 72], [175, 77]], suit[2]).line([[170, 72], [173, 77]], white, 2).line([[171, 90], [175, 91]], suit[1]).line([[172, 95], [176, 95]], suit[1]).poly([[171, 101], [182, 99], [182, 106], [171, 106]], suit[3]).rect(171, 104, 12, 2, suit[1]); });
  body([[157, 66], [169, 68], [168, 75], [164, 83], [162, 91], [160, 99], [158, 104], [156, 108], [149, 107], [150, 103], [152, 97], [152, 88], [153, 79], [155, 72]], (m, l) => { dust(l); m.line([[151, 82], [166, 84]], red[1], 3).line([[164, 72], [161, 78]], suit[2]).line([[154, 90], [159, 91]], suit[1]).line([[154, 95], [158, 97]], suit[1]).poly([[148, 102], [160, 104], [158, 109], [147, 109]], suit[3]).line([[148, 106], [158, 108]], suit[1], 2); });
  // The arm that hangs free, a little out from his side.
  body([[172, 48], [178, 49], [183, 54], [186, 60], [181, 63], [177, 59], [172, 56]], (m) => m.line([[178, 60], [186, 55]], red[1], 2));
  body([[180, 61], [185, 59], [188, 63], [187, 67], [183, 68], [180, 66]], (m) => m.line([[180, 63], [188, 61]], suit[2]).line([[184, 65], [184, 68]], suit[2]));
  // Chest, with folds, the control box, hoses and belt.
  body([[157, 52], [162, 48], [172, 47], [177, 50], [178, 56], [176, 62], [177, 69], [167, 72], [157, 70], [155, 64], [156, 58]], (m) => {
    m.curve([[163, 56], [159, 58], [158, 63], [162, 65]], suit[2]).curve([[173, 56], [175, 60], [173, 64]], suit[2]).line([[155, 67], [167, 68], [178, 66]], suit[1]).rect(161, 67, 3, 2, night[2]).rect(170, 67, 3, 2, night[2]).line([[167, 69], [167, 72]], suit[1]);
    m.rect(163, 52, 10, 7, suit[1]).rect(164, 53, 8, 5, white).rect(166, 54, 2, 3, gold[3]).rect(169, 54, 2, 1, blue[1]).rect(160, 62, 3, 3, red[1]).rect(166, 61, 2, 2, blue[1]).rect(170, 61, 2, 2, red[1]);
  });
  // Helmet, and the gold visor with the ground in it.
  body([[159, 42], [160, 36], [165, 33], [171, 34], [175, 38], [176, 44], [173, 49], [167, 51], [161, 48]], (m) => m.rect(166, 32, 3, 4, red[1]).ring(167, 42, 6.6, 6.6, suit[2]));
  part((l) => { l.oval(167.5, 42, 5.8, 5.8, gold[3]); l.each((c, x, y) => (y < 41 ? brown : y > 45 ? gold[2] : c)); l.rect(164, 42, 5, 1, gold[5]).rect(163, 43, 4, 1, gold[6]).rect(168, 38, 3, 1, slate[5]).rect(170, 44, 1, 2, line); });
  // The saluting arm: elbow out, forearm up, the flat of the glove at his brow.
  body([[163, 50], [161, 56], [156, 57], [150, 54], [147, 49], [148, 44], [152, 40], [157, 37], [160, 42], [156, 46], [159, 48]], (m) => m.line([[150, 56], [156, 47]], red[1], 2).line([[149, 47], [153, 50]], suit[2]));
  body([[154, 38], [157, 34], [161, 34], [165, 36], [165, 38], [161, 40], [158, 42]], (m) => m.line([[156, 35], [159, 41]], suit[2]).line([[161, 37], [165, 37]], suit[2]));
  return p;
};
