// Our own: the great race across the river, which decided whose year comes first.
import { Pic, bands, shades, smooth } from '../kit.mjs';
import { hills, part } from '../bits.mjs';

export const shows = 'The twelve zodiac animals race over a river to a red gate, the rat first and the pig still asleep.';

const paper = '#e9e0d8', cream = '#fbf4e6', ink = '#3a1a14', red = shades('#b8323a'), wine = '#8c1c26', gold = shades('#c99a4a'), brown = shades('#8a5236'), jade = shades('#9db6aa'), dusk = shades('#c9ab92'), rosy = shades('#dba596'), green = shades('#6f8f6a'), grey = shades('#9a8578'), white = '#fffaf0';

export default (w, h) => {
  const p = new Pic(w, h, bands(['#f0d9b4', '#eedfc6', paper, cream], (x, y) => y / 60, { soft: 0.5 }));
  // The sun, folded clouds, and hills like cut paper.
  p.oval(196, 30, 17, 17, '#e6a35c').ring(196, 30, 20, 20, '#e8bd86');
  const curl = (x, y, f = 1, c = gold[5]) => { p.line([[x - 14 * f, y], [x + 12 * f, y]], c).curve([[x + 12 * f, y], [x + 15 * f, y - 3], [x + 11 * f, y - 6], [x + 8 * f, y - 3], [x + 11 * f, y - 2]], c).curve([[x + 7 * f, y - 5], [x + 2 * f, y - 10], [x - 4 * f, y - 6], [x - 1 * f, y - 3], [x + 1 * f, y - 5]], c).curve([[x - 5 * f, y - 6], [x - 10 * f, y - 5], [x - 9 * f, y - 2]], c); };
  curl(24, 20); curl(228, 16, -1);
  hills(p, 50, 12, 24, '#dccab8', 3); hills(p, 55, 8, 17, dusk[5], 8); hills(p, 60, 5, 21, dusk[4], 5);

  // The river, with the banks at both ends.
  p.rect(0, 59, w, h, bands([jade[5], jade[4], jade[4], jade[3]], (x, y) => (y - 59) / 54, { soft: 0.6 }));
  p.rect(0, 59, w, 1, jade[2]);
  for (let y = 64, k = 0; y < h; y += 5 + (k >> 1), k++) for (let x = (k * 13) % 26 - 12; x < w; x += 26 + k) p.curve([[x, y], [x + 4, y - 2], [x + 8, y], [x + 12, y - 2], [x + 16, y]], k % 2 ? cream : jade[2]);
  const land = (pts) => part(p, (l) => l.blob(pts, bands([dusk[5], dusk[4]], (x, y) => (y - 88) / 18, { soft: 0.4 })), ink);
  land([[-14, 92], [10, 88], [36, 92], [46, 102], [38, 110], [44, 124], [-14, 126]]);
  land([[274, 80], [240, 82], [214, 87], [202, 95], [206, 103], [196, 110], [204, 126], [274, 126]]);
  for (let i = 0; i < 22; i++) { const x = i < 9 ? (i * 17) % 38 : 208 + (i * 19) % 52, y = 101 + (i * 7) % 12; p.dots([[x, y], [x + 1, y - 2], [x + 1, y - 1], [x + 3, y - 1], [x + 3, y]], dusk[2]); }

  // The gate at the finish: red posts, two beams, a tiled roof.
  part(p, (l) => l.rect(216, 46, 5, 42, red[4]).rect(219, 46, 2, 42, red[2]).rect(249, 46, 5, 42, red[4]).rect(252, 46, 2, 42, red[2]).rect(213, 84, 11, 5, grey[4]).rect(246, 84, 11, 5, grey[4]), ink);
  part(p, (l) => l.rect(211, 52, 48, 5, red[4]).rect(211, 52, 48, 1, red[6]).rect(213, 42, 44, 6, red[3]).rect(228, 41, 14, 12, gold[4]).rect(230, 43, 10, 8, wine).poly([[205, 42], [209, 40], [218, 35], [221, 30], [249, 30], [252, 35], [260, 40], [264, 42]], brown[2]).rect(220, 28, 30, 3, brown[1]), ink);
  for (let x = 222; x < 250; x += 4) p.line([[x, 32], [x + (x - 235) * 0.35, 40]], brown[4]);
  p.oval(235, 47, 2, 2, gold[5]); for (const x of [216, 222, 247, 253]) p.rect(x, 44, 2, 2, gold[5]);

  const X = (ox, oy, f = 1) => (pts) => pts.map(([x, y]) => [ox + x * f, oy + y]);
  // Somebody in the water is drawn down to `y` only, and gets waves in front.
  const swim = (y, draw) => { const l = p.layer(); draw(l); l.outline(ink); p.put(l, 0, 0, { only: (a, b) => b <= y + 2 }); };
  const wash = (x0, x1, y) => { for (let x = x0; x < x1; x++) { const t = Math.round(y + Math.sin(x * 0.9)); p.dot(x, t, white).dot(x, t + 1, jade[5]).dot(x, t + 2, jade[4]).dot(x, t + 3, jade[4]).dot(x, t + 4, x % 3 ? jade[4] : white); } };

  // Five: the dragon, late because it stopped to bring rain, now blowing the rabbit along.
  const back = smooth([[42, 34], [52, 24], [65, 27], [79, 34], [93, 27], [103, 16], [118, 12], [132, 20], [144, 26]]), thick = (t) => 2 + 8 * Math.sin(Math.PI * Math.min(0.62, 0.08 + t * 0.6));
  const leg = (x, y, f) => part(p, (l) => l.line(smooth([[x, y], [x + 5 * f, y + 5], [x + 2 * f, y + 9]]), red[3], [4, 2.5]).line([[x + 2 * f, y + 9], [x - 2 * f, y + 11]], gold[5]).line([[x + 2 * f, y + 9], [x + 2 * f, y + 12]], gold[5]).line([[x + 2 * f, y + 9], [x + 6 * f, y + 11]], gold[5]), ink);
  leg(92, 32, 1); leg(122, 18, 1);
  part(p, (l) => { back.forEach(([x, y], i) => { if (i % 5 === 2 && i < back.length - 6) { const [a, b] = back[i + 1], n = Math.hypot(a - x, b - y) || 1, u = (b - y) / n, v = -(a - x) / n, r = thick(i / back.length) / 2; l.poly([[x + u * r - (a - x), y + v * r - (b - y)], [x + u * (r + 5) - (a - x) * 2, y + v * (r + 5) - (b - y) * 2], [x + u * r + (a - x) * 2, y + v * r + (b - y) * 2]], gold[4]); } }); l.poly([[43, 34], [34, 29], [38, 35], [31, 38], [40, 39]], gold[4]); }, ink);
  const body = p.layer(); back.forEach(([x, y], i) => { const r = thick(i / back.length) / 2; body.oval(x, y, r, r, red[4]); }); body.outline(ink);
  back.forEach(([x, y], i) => { const [a, b] = back[Math.min(back.length - 1, i + 1)], [c, d] = back[Math.max(0, i - 1)], n = Math.hypot(a - c, b - d) || 1, u = -(b - d) / n, v = (a - c) / n, r = thick(i / back.length) / 2; if (r > 2) { body.oval(x + u * (r - 0.8), y + v * (r - 0.8), 1, 1, i % 3 ? gold[5] : gold[3]); if (i % 4 === 0) body.line([[x - u * r * 0.7, y - v * r * 0.7], [x + u * r * 0.1 + (a - c) * 0.6, y + v * r * 0.1 + (b - d) * 0.6]], red[2]); } });
  p.put(body);
  part(p, (l) => l.line(smooth([[143, 18], [137, 13], [130, 13]]), gold[5], 2).line([[137, 13], [134, 9]], gold[5], 1.6).poly([[140, 20], [132, 20], [137, 25], [130, 29], [139, 30], [141, 34], [146, 30]], gold[4]).blob([[140, 20], [147, 17], [153, 21], [161, 23], [164, 27], [158, 29], [152, 30], [157, 34], [151, 36], [143, 32]], red[4]).line([[152, 30], [162, 29]], cream), ink);
  p.rect(149, 21, 3, 3, white).rect(150, 22, 2, 2, ink).rect(146, 18, 6, 1, gold[5]).dot(161, 24, ink).curve([[160, 27], [166, 32], [170, 28]], gold[3]).curve([[157, 30], [160, 38], [166, 38]], gold[3]);
  for (const [a, b, c] of [[158, 36, 148], [161, 41, 146], [155, 40, 143]]) p.curve([[a, b], [a - 3, b + 8], [c, b + 14]], white);

  // Four: the rabbit on a log.
  part(p, (l) => l.rect(113, 65, 28, 6, brown[4]).rect(113, 65, 28, 1, brown[5]).rect(113, 69, 28, 2, brown[2]).oval(141, 67, 2, 3, gold[5]), ink); p.dot(141, 67, brown[2]);
  part(p, (l) => l.oval(120, 60, 6, 5, white).oval(127, 54, 4, 4, white).oval(123, 46, 1.4, 5, white, -0.35).oval(127, 46, 1.4, 5, white, -0.1).oval(113, 60, 2, 2, white).rect(123, 63, 6, 2, white), ink);
  p.oval(119, 63, 5, 1, '#e3d3c0').rect(128, 53, 1, 2, ink).dot(131, 55, red[4]).line([[123, 43], [124, 48]], rosy[4]).line([[127, 43], [127, 48]], rosy[4]);
  wash(110, 147, 70);

  // Three: the tiger, swimming hard.
  swim(78, (l) => l.line(smooth([[156, 78], [150, 70], [153, 62], [149, 58]]), gold[5], 3).blob([[154, 80], [156, 70], [166, 66], [180, 67], [186, 74], [184, 82]], gold[5]));
  for (const x of [161, 166, 171]) p.poly([[x, 67], [x + 3, 67], [x + 1, 75]], ink); p.rect(151, 65, 3, 1, ink).rect(151, 69, 3, 1, ink).rect(149, 60, 3, 1, ink);
  part(p, (l) => l.oval(178, 60, 2, 2, gold[5]).oval(190, 60, 2, 2, gold[5]).oval(184, 68, 9, 8, gold[5]).oval(181, 72, 3, 2, white).oval(187, 72, 3, 2, white), ink);
  p.rect(183, 60, 3, 1, ink).rect(184, 60, 1, 4, ink).rect(182, 63, 5, 1, ink).rect(176, 66, 3, 1, ink).rect(176, 69, 2, 1, ink).rect(190, 66, 3, 1, ink).rect(191, 69, 2, 1, ink).rect(180, 66, 2, 3, ink).rect(187, 66, 2, 3, ink).rect(183, 70, 3, 2, red[3]).dot(184, 73, ink).dot(178, 60, rosy[4]).dot(190, 60, rosy[4]);
  wash(148, 200, 78);

  // Eight, nine, ten: goat, monkey and rooster, who built a raft together.
  part(p, (l) => { l.rect(18, 72, 70, 6, brown[4]).rect(18, 72, 70, 1, gold[5]).rect(18, 76, 70, 2, brown[2]); for (const x of [26, 50, 76]) l.rect(x, 71, 2, 8, cream); }, ink);
  part(p, (l) => l.line(smooth([[27, 47], [31, 42], [36, 44], [35, 49]]), gold[4], 2), ink);
  part(p, (l) => l.rect(31, 63, 2, 8, white).rect(35, 63, 2, 8, white).rect(43, 63, 2, 8, white).rect(39, 63, 2, 8, white).blob([[49, 55], [45, 53], [34, 54], [29, 57], [30, 63], [38, 66], [47, 65]], white).poly([[36, 56], [33, 47], [26, 48], [29, 60]], white).blob([[31, 45], [26, 45], [20, 51], [21, 55], [27, 54], [32, 50]], white).line([[23, 55], [24, 60]], grey[5], 2).line([[49, 56], [51, 53]], white, 2).line([[31, 48], [35, 50]], white, 2), ink);
  p.rect(26, 48, 1, 2, ink).dot(21, 52, ink).line([[32, 48], [35, 50]], grey[5]).curve([[36, 60], [40, 63], [45, 60]], grey[5]);
  p.line([[66, 41], [57, 82]], ink, 3).line([[66, 41], [57, 82]], gold[4]);
  part(p, (l) => l.line(smooth([[56, 66], [50, 66], [51, 60]]), brown[4], 1.6).oval(59, 64, 4, 6, brown[4]).line([[60, 60], [64, 54]], brown[4], 2).line([[57, 61], [61, 64]], brown[4], 2).rect(56, 69, 3, 3, brown[4]).rect(61, 69, 3, 3, brown[4]).oval(58, 53, 5, 5, brown[4]).oval(52, 53, 1, 2, rosy[4]).oval(60, 54, 3, 3, rosy[5]), ink);
  p.dot(59, 53, ink).dot(62, 53, ink).rect(60, 56, 2, 1, ink);
  part(p, (l) => l.poly([[70, 61], [64, 54], [66, 63], [69, 68]], wine).blob([[69, 60], [74, 63], [78, 57], [80, 50], [84, 50], [85, 58], [82, 66], [76, 69], [70, 66]], cream).poly([[78, 50], [78, 46], [80, 48], [82, 45], [84, 47], [85, 51]], red[4]).poly([[85, 51], [89, 53], [85, 54]], gold[4]).rect(84, 55, 2, 3, red[4]).rect(75, 69, 1, 3, gold[4]).rect(79, 69, 1, 3, gold[4]), ink);
  p.dot(83, 51, ink).poly([[71, 61], [78, 61], [75, 66]], gold[4]);
  wash(20, 92, 79);

  // Six and seven: the horse, and the snake who came along on its neck.
  const H = X(93, 91);
  swim(99, (l) => l.line(smooth(H([[1, 3], [-6, 4], [-9, 12]])), ink, [3, 4, 2]).poly(H([[20, 12], [26, 12], [30, 16], [27, 18], [22, 16]]), brown[4]).blob(H([[0, 2], [6, -1], [16, 0], [24, -2], [29, 5], [26, 14], [14, 15], [4, 14], [-1, 9]]), brown[4]).poly(H([[17, 2], [23, -14], [32, -14], [29, 8]]), brown[4]).blob(H([[23, -17], [29, -19], [35, -14], [42, -8], [41, -4], [36, -4], [30, -8], [25, -9]]), brown[4]).poly(H([[25, -17], [26, -23], [29, -18]]), brown[4]).poly(H([[17, 2], [20, -8], [23, -19], [26, -18], [22, -6], [20, 2]]), ink));
  p.rect(123, 75, 2, 2, ink).dot(132, 84, ink).poly(H([[33, -13], [36, -13], [35, -9]]), cream);
  part(p, (l) => l.line(smooth([[121, 87], [115, 92], [106, 91], [99, 90], [97, 85], [102, 81], [104, 76], [99, 72], [101, 67], [105, 66]]), green[4], [2, 4, 4, 4, 3]).oval(106, 66, 3, 2, green[4]), ink);
  p.dot(107, 65, ink).line([[110, 66], [112, 66]], red[4]).dot(113, 65, red[4]).dot(113, 67, red[4]); for (const [x, y] of [[117, 91], [111, 92], [105, 91], [98, 87], [102, 82], [103, 76], [100, 70]]) p.rect(x, y, 2, 1, gold[5]);
  wash(80, 128, 99);

  // Eleven: the dog, who found the water far too good.
  swim(101, (l) => l.line(smooth([[54, 94], [49, 88], [52, 83]]), gold[4], 3).blob([[52, 94], [60, 90], [70, 90], [75, 96], [73, 104], [54, 104]], gold[4]).blob([[68, 88], [70, 80], [77, 78], [82, 82], [87, 86], [84, 90], [77, 91], [72, 94]], gold[4]).blob([[69, 80], [73, 79], [73, 87], [69, 90], [66, 86]], brown[3]).oval(84, 87, 2, 1, white).rect(80, 90, 3, 4, red[5]));
  p.rect(79, 82, 1, 2, ink).rect(86, 84, 2, 2, ink).blob([[62, 99], [68, 95], [73, 97], [71, 103], [60, 103]], cream);
  wash(49, 88, 101); p.dots([[50, 80], [47, 84], [90, 80], [93, 84], [92, 91], [45, 91], [89, 95]], white).dots([[51, 80], [93, 83], [46, 84], [90, 79]], jade[5]);

  // Twelve: the pig. There was food, and then there was a nap.
  part(p, (l) => l.blob([[2, 106], [1, 96], [8, 89], [18, 88], [26, 93], [28, 104], [22, 108], [6, 108]], rosy[5]).oval(26, 101, 6, 6, rosy[5]).poly([[21, 98], [19, 92], [25, 95]], rosy[4]).poly([[27, 95], [32, 92], [31, 98]], rosy[4]).oval(28, 103, 3, 2, rosy[4]), ink);
  p.dot(27, 103, ink).dot(29, 103, ink).rect(22, 100, 3, 1, ink).rect(29, 100, 3, 1, ink).curve([[1, 98], [-1, 95], [2, 94]], ink).curve([[6, 105], [14, 107], [20, 106]], rosy[3]);
  part(p, (l) => l.poly([[33, 106], [45, 106], [42, 111], [36, 111]], red[4]).oval(39, 106, 5, 1, cream), ink);

  // Two: the ox, first across. One: the rat, who rode on its head and has just jumped.
  const O = X(166, 88);
  swim(104, (l) => l.line(smooth(O([[1, 3], [-4, 8], [-3, 14]])), grey[2], 2).rect(171, 98, 5, 12, grey[2]).rect(188, 98, 5, 12, grey[2]).blob(O([[0, 4], [4, -1], [14, -1], [22, -4], [30, -2], [32, 8], [26, 14], [8, 14], [0, 11]]), grey[3]).blob(O([[25, -3], [31, -6], [38, -4], [43, 3], [44, 9], [38, 10], [31, 7], [27, 3]]), grey[3]).blob(O([[38, 3], [43, 3], [45, 8], [42, 11], [37, 9]]), rosy[5]).line(smooth(O([[31, -5], [28, -10], [32, -14]])), cream, 2.4).line(smooth(O([[36, -5], [39, -10], [36, -14]])), cream, 2.4).poly(O([[28, -3], [22, -5], [25, 0]]), grey[2]));
  p.rect(201, 86, 2, 2, ink).dot(208, 95, ink).dot(206, 94, ink).curve(O([[24, 0], [27, 6], [25, 12]]), grey[1]).curve(O([[2, 3], [5, 1], [14, 1], [20, -1]]), grey[5]);
  wash(158, 202, 104);
  part(p, (l) => l.line(smooth([[222, 86], [215, 82], [212, 86], [207, 80]]), rosy[4]).oval(227, 84, 5, 3, grey[4], -0.25).oval(233, 80, 3, 3, grey[4]).oval(230, 76, 2, 2, rosy[4]).rect(236, 81, 2, 1, grey[4]).rect(231, 87, 4, 1, rosy[4]).rect(222, 88, 3, 1, rosy[4]), ink);
  p.dot(234, 79, ink).dot(238, 81, ink);
  return p;
};
