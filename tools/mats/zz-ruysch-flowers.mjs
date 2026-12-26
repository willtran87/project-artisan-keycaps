// After Rachel Ruysch's Flowers in a Glass Vase.
import { Pic, bands, shades } from './kit.mjs';

/** A little picture for `stamp`, its rows typed one after another. */
const rows = (art) => art.split(' ').join('\n');

const white = shades('#efe4d0'), coral = shades('#f0705a'), pink = shades('#eeb0b4'), yellow = shades('#dfc76c'), orange = shades('#f58a24'), wine = shades('#a02c40'), blue = shades('#2f8fc8'), green = shades('#55a067'), olive = shades('#667a38');
const night = '#17131d', slate = '#2a2a36', ink = '#1c0f1c';
const { cos, sin, PI } = Math;

/** One petal: flat, with light on its top left edge, shadow at its bottom right, and creases. */
function petal(p, points, s, creases = [], { base = 4, edge = s[1], shine = s[Math.min(6, base + 1)], fold = s[base - 1] } = {}) {
  const l = p.layer();
  l.blob(points, s[base]);
  const was = p.layer().put(l);
  l.each((c, x, y) => (!was.has(x + 2, y + 1) || !was.has(x, y + 3) ? fold : !was.has(x - 1, y - 1) || !was.has(x, y - 2) ? shine : c));
  for (const c of creases) { const n = p.layer(); n.curve(c, fold); l.put(n, 0, 0, { only: (x, y) => l.has(x, y) }); }
  l.outline(edge);
  p.put(l);
}
/** A leaf with one half in shadow, a pale middle vein and side veins. */
function leaf(p, points, spine, s, veins = [], base = 3) {
  const l = p.layer(), dark = p.layer();
  l.blob(points, s[base]);
  dark.poly([...spine, ...points.slice(points.length >> 1)], s[base - 1]);
  l.put(dark, 0, 0, { only: (x, y) => l.has(x, y) });
  const v = p.layer(); v.curve(spine, s[base + 2]); for (const c of veins) v.curve(c, s[base + 1]);
  l.put(v, 0, 0, { only: (x, y) => l.has(x, y) });
  l.outline(ink);
  p.put(l);
}
/** A marigold: two rows of narrow petals round a brown heart. */
function marigold(p, cx, cy, rx, ry, turn, n = 18) {
  const l = p.layer(), at = (t, r) => { const a = rx * r * cos(t), b = ry * r * sin(t); return [cx + a * cos(turn) - b * sin(turn), cy + a * sin(turn) + b * cos(turn)]; };
  for (const [from, to, shift, c, d] of [[0.35, 0.95, 0, orange[3], orange[2]], [0.3, 0.72, 0.5, orange[4], orange[2]]]) for (let i = 0; i < n; i++) {
    const t = ((i + shift) / n) * 2 * PI, one = p.layer();
    one.line([at(t, from), at(t, (from + to) / 2), at(t, to)], sin(t + turn) + cos(t + turn) < -0.3 ? orange[5] : c, [2, 4, 3]);
    one.outline(d); l.put(one);
  }
  l.outline(ink);
  l.oval(cx, cy, rx * 0.34, ry * 0.34, orange[1], turn);
  l.ring(cx, cy, rx * 0.34, ry * 0.34, orange[5], turn);
  l.dots([[cx - 1, cy - 1], [cx + 1, cy - 1], [cx, cy + 1], [cx - 2, cy + 1], [cx + 2, cy + 1]], orange[3]);
  p.put(l);
}

/** A little flower of five round petals. */
function bloom(p, x, y, r, c, eye, turn = 0) {
  const l = p.layer();
  for (let k = 0; k < 5; k++) { const t = turn + (k * 2 * PI) / 5 - PI / 2; l.oval(x + r * cos(t), y + r * sin(t), r * 0.62, r * 0.62, k === 0 || k === 4 ? c[5] : k === 2 ? c[3] : c[4]); }
  l.outline(ink); l.dot(x, y, eye); if (r > 2) l.dots([[x + 1, y], [x, y + 1]], eye);
  p.put(l);
}

export default (w, h) => {
  const p = new Pic(w, h, bands([night, slate], (x, y) => (x + y * 0.4 - 120) / 160, { soft: 0.3 }));

  // Leaves behind everything.
  leaf(p, [[18, 106], [22, 94], [32, 86], [46, 84], [50, 92], [46, 104], [36, 114], [18, 118]], [[50, 86], [36, 96], [20, 114]], olive, [[[44, 90], [34, 90]], [[38, 95], [27, 95]], [[42, 91], [44, 102]], [[34, 98], [36, 110]]]);
  leaf(p, [[14, 56], [22, 51], [32, 50], [42, 53], [36, 60], [24, 62]], [[42, 54], [28, 56], [14, 57]], green, [[[34, 55], [28, 52]], [[30, 56], [26, 60]]], 2);
  leaf(p, [[178, 82], [184, 70], [196, 66], [206, 72], [212, 84], [217, 95], [206, 98], [194, 96], [184, 92]], [[178, 80], [196, 82], [217, 95]], olive, [[[188, 81], [196, 71]], [[198, 83], [206, 78]], [[190, 82], [194, 93]], [[202, 87], [206, 96]]]);
  leaf(p, [[176, 86], [190, 92], [202, 100], [210, 114], [196, 118], [184, 110], [176, 100]], [[176, 86], [190, 102], [206, 118]], olive, [[[184, 95], [196, 98]], [[182, 92], [181, 104]], [[192, 104], [202, 106]]]);
  leaf(p, [[156, 104], [160, 90], [170, 78], [180, 76], [180, 90], [172, 102], [160, 108]], [[180, 77], [168, 90], [156, 107]], green, [[[172, 85], [164, 87]], [[173, 85], [178, 90]], [[166, 93], [172, 98]]], 2);
  leaf(p, [[168, 28], [180, 24], [190, 20], [199, 30], [186, 35], [174, 38]], [[168, 33], [182, 29], [199, 30]], olive, [[[178, 30], [186, 24]], [[184, 29], [186, 34]]]);
  leaf(p, [[136, 12], [142, 12], [150, 22], [152, 34], [142, 30], [137, 22]], [[137, 12], [144, 22], [152, 34]], green, [], 2);
  // Thin sprigs in the dark on the left, with buds, small pink blossoms and a butterfly.
  const twig = (c, ...lines) => { for (const l of lines) p.curve(l, c); };
  twig(olive[3], [[46, 60], [34, 40], [24, 24], [12, 12]], [[30, 34], [18, 34], [8, 40]], [[26, 27], [30, 16], [40, 8]], [[46, 62], [32, 68], [18, 68], [6, 62]], [[40, 65], [36, 76]], [[28, 69], [22, 78]], [[4, 118], [8, 108], [14, 98]], [[42, 52], [44, 40], [43, 30]], [[44, 50], [38, 44], [34, 40]], [[56, 12], [64, 14], [72, 12]]);
  for (const [x, y, t] of [[18, 18, -0.6], [23, 28, 0.9], [13, 34, 0.2], [29, 22, -1.1], [35, 11, -0.4], [12, 65, 0.5], [25, 66, -0.3], [33, 72, 1.2]]) { const l = p.layer(); l.oval(x + 2, y + 1, 3, 1.2, green[3], t); l.outline(ink); p.put(l); }
  for (const [x, y, c] of [[11, 11, orange], [7, 41, wine], [41, 7, orange], [5, 61, pink], [36, 78, pink], [21, 80, pink]]) { const l = p.layer(); l.oval(x, y, 2.2, 1.8, c[3]).dots([[x - 1, y - 1], [x, y - 1]], c[5]); l.outline(ink); p.put(l); }
  petal(p, [[8, 110], [9, 102], [15, 93], [18, 94], [16, 102], [12, 109]], blue, [[[15, 96], [11, 106]]], { base: 3, edge: ink });
  p.dots([[16, 94], [17, 94], [17, 95], [16, 95], [16, 96]], white[4]);
  p.stamp(8, 84, rows('.oo...oo. oyoo.ooyo ooook.ooo .ooooooo. ..ookoo.. .oyo.oyo. ..o...o..'), { o: orange[3], y: yellow[4], k: ink });
  // The twig on the right with its thorns, buds and one ragged flower.
  twig(olive[4], [[194, -2], [198, 8], [199, 14]], [[202, -2], [208, 8], [211, 16]], [[180, 42], [192, 45], [200, 51], [208, 58], [214, 64], [217, 70]], [[184, 66], [192, 60], [199, 53]], [[192, 45], [198, 34], [206, 27]], [[198, 39], [208, 40], [214, 38]], [[209, 58], [207, 68]], [[214, 64], [222, 65]]);
  leaf(p, [[195, 14], [199, 10], [203, 16], [200, 24], [196, 21]], [[199, 11], [199, 24]], green, [], 2);
  leaf(p, [[208, 14], [214, 15], [221, 23], [223, 32], [214, 28], [208, 21]], [[209, 14], [215, 23], [223, 32]], green, [[[213, 20], [218, 20]], [[212, 19], [212, 25]]], 2);
  const bud = (x, y, c) => { const l = p.layer(); l.oval(x, y, 2, 3, c[3], 0.5).dots([[x - 1, y - 2], [x, y - 2]], c[5]); l.outline(ink); p.put(l); };
  bud(208, 26, orange); bud(216, 38, orange); bud(207, 71, wine); bud(219, 74, orange); bud(224, 65, olive);
  const ragged = p.layer(); for (let k = 0; k < 6; k++) { const t = k * PI / 3 + 0.3; ragged.line([[200, 51], [200 + 7 * cos(t), 51 + 6 * sin(t)]], orange[k < 3 ? 2 : 3], [4, 3, 1]); } ragged.outline(ink); ragged.oval(200, 51, 1.6, 1.6, yellow[4]); p.put(ragged);

  petal(p, [[180, 104], [188, 100], [196, 104], [195, 111], [187, 114], [181, 110]], wine, [[[184, 108], [190, 105]]], { edge: ink }); petal(p, [[165, 104], [171, 99], [178, 102], [177, 108], [169, 109]], coral, [[[168, 105], [174, 103]]], { base: 3, edge: ink });
  // The striped carnation at the top: a ragged fan, cream in the middle.
  const fan = p.layer(), edge = Array.from({ length: 41 }, (_, k) => { const t = -0.35 + (k / 40) * (PI + 0.6), r = k % 2 ? 0.86 : 1; return [170 + 20 * r * cos(t), 5 + 19 * r * sin(t)]; });
  fan.poly([...edge, [152, -4], [188, -4]], wine[4]);
  for (let k = 0; k < 13; k++) { const t = 0.05 + (k / 12) * (PI - 0.1), r = k % 2 ? 0.8 : 0.62; fan.line([[170, 3], [170 + 20 * r * cos(t), 4 + 19 * r * sin(t)]], k % 2 ? pink[4] : white[4], [4, 3, 1]); }
  for (const c of [[[160, 6], [156, 13], [160, 19]], [[180, 6], [184, 12], [181, 19]], [[168, 8], [166, 16], [170, 22]]]) fan.curve(c, wine[2]);
  fan.outline(ink);
  p.put(fan);
  petal(p, [[154, -3], [168, -4], [176, 0], [172, 6], [164, 8], [156, 4]], white, [[[158, 1], [166, 4]]]);
  leaf(p, [[172, -2], [182, -4], [182, 4], [177, 10], [172, 6]], [[180, -2], [176, 8]], green, []);

  // A dark red flower and a pink rose in the shade behind.
  for (const [x, y] of [[164, 34], [173, 40], [160, 43], [170, 50], [178, 48]]) petal(p, [[x - 8, y], [x - 4, y - 7], [x + 4, y - 6], [x + 8, y], [x + 4, y + 7], [x - 5, y + 6]], wine, [[[x - 4, y + 2], [x, y - 2], [x + 4, y + 1]]], { base: 2, edge: ink });
  const far = { base: 3 };
  petal(p, [[122, 48], [130, 36], [142, 32], [152, 38], [158, 48], [156, 58], [146, 62], [128, 62]], pink, [], far); petal(p, [[138, 40], [148, 38], [156, 46], [157, 56], [148, 60], [140, 54]], pink, [[[146, 42], [150, 50], [148, 57]]], far);
  petal(p, [[122, 48], [132, 42], [142, 46], [144, 56], [136, 62], [124, 60]], pink, [[[128, 48], [132, 54], [130, 60]]], far);

  // Stems and thin leaves in front of it, and forget-me-nots.
  for (const b of [[[140, 64], [138, 54], [142, 44]], [[138, 64], [144, 56], [152, 52]], [[136, 62], [131, 52], [130, 44]], [[142, 62], [148, 60], [154, 60]]]) p.curve(b, ink, [5, 5, 4, 2]).curve(b, green[3], [3, 3, 2, 1]);
  twig(olive[4], [[140, 58], [146, 48], [150, 38], [156, 30]]);
  for (const [x, y] of [[146, 38], [152, 40], [150, 34], [157, 32], [155, 27], [145, 48]]) bloom(p, x, y, 1.8, blue, yellow[4], x);
  p.curve([[149, -2], [144, 14], [137, 34], [130, 62]], ink, 4).curve([[149, -2], [144, 14], [137, 34], [130, 62]], green[4], 2);
  bloom(p, 142, 4, 3, white, yellow[4]); bloom(p, 125, 1, 3, white, yellow[4], 0.4);
  // The poppy: big crumpled petals round a pale throat.
  petal(p, [[87, 27], [89, 17], [97, 10], [108, 6], [118, 5], [122, 10], [117, 17], [109, 22], [103, 30], [92, 35]], coral, [[[93, 28], [98, 18], [108, 11], [116, 9]], [[97, 30], [103, 21], [112, 15]]]); petal(p, [[124, 20], [134, 12], [139, 20], [140, 29], [134, 34], [126, 32], [120, 27]], coral, [[[134, 16], [133, 24], [128, 30]]], { base: 3 });
  petal(p, [[93, 38], [100, 30], [112, 30], [124, 28], [129, 36], [128, 44], [119, 49], [108, 50], [99, 47]], coral, [[[104, 34], [102, 41], [105, 48]], [[113, 36], [113, 43], [116, 48]], [[121, 33], [123, 39], [122, 46]]], { base: 3 });
  const throat = p.layer(); throat.oval(112, 30, 8, 4.6, pink[3], 0.1); throat.outline(coral[1]); throat.oval(111, 31, 3, 2.6, olive[3]); throat.dots([[106, 29], [108, 33], [112, 34], [116, 33], [118, 30], [115, 28]], ink); p.put(throat);
  petal(p, [[106, 27], [112, 20], [122, 16], [134, 12], [132, 21], [124, 26], [114, 26]], coral, [[[113, 24], [122, 20], [130, 16]]]); petal(p, [[91, 37], [93, 28], [101, 21], [107, 25], [106, 32], [99, 36], [95, 43]], coral, [[[95, 35], [99, 28], [103, 25]]]);

  p.curve([[127, 27], [122, 31], [124, 38], [127, 45], [123, 52]], ink, 3).curve([[127, 27], [122, 31], [124, 38], [127, 45], [123, 52]], olive[5]);
  petal(p, [[63, -3], [64, 5], [70, 12], [77, 10], [80, 2], [78, -4]], pink, [[[67, 1], [70, 8]], [[74, 0], [75, 8]]]);
  // Grasses, a pale bell and small stalks at the bottom.
  twig(olive[4], [[112, 118], [106, 106], [98, 98]], [[112, 118], [112, 104], [106, 94]], [[114, 118], [118, 110], [122, 106]], [[96, 118], [92, 112], [90, 108]]);
  twig(green[4], [[108, 118], [100, 112], [94, 112]], [[116, 118], [110, 110], [102, 102]]);
  bloom(p, 97, 107, 4, white, yellow[4], 0.3);
  // The big green leaf under the white flowers.
  leaf(p, [[50, 90], [62, 86], [78, 90], [90, 100], [88, 107], [76, 107], [64, 112], [54, 106], [49, 98]], [[60, 88], [74, 98], [90, 106]], green, [[[66, 92], [76, 91]], [[72, 97], [82, 95]], [[78, 100], [87, 101]], [[64, 91], [60, 104]], [[70, 95], [68, 108]], [[77, 100], [77, 107]]]);
  petal(p, [[50, 26], [51, 18], [58, 15], [68, 16], [66, 24], [58, 32]], blue, [[[60, 18], [56, 26]]], { base: 2, edge: ink });
  marigold(p, 70, 31, 16, 14.5, -0.35);
  // The blue flower, white in the middle.
  petal(p, [[75, 45], [79, 38], [87, 37], [95, 42], [97, 50], [91, 56], [82, 53]], blue, [[[80, 42], [84, 40]]], { base: 3, edge: ink });
  for (let k = 0; k < 10; k++) { const t = (k / 10) * 2 * PI, r = k % 2 ? 1 : 0.65; p.line([[86, 45], [86 + 7 * r * cos(t), 45 + 5 * r * sin(t)]], white[5]); }
  p.oval(86, 45, 1.4, 1, yellow[4]);

  // The yellow rose, ruffled in the middle.
  petal(p, [[90, 54], [97, 48], [110, 49], [123, 50], [129, 58], [127, 70], [118, 80], [108, 84], [98, 74], [90, 66]], yellow, [], { base: 3 }); petal(p, [[89, 56], [94, 48], [102, 48], [104, 56], [101, 66], [94, 69], [89, 64]], yellow, [[[95, 52], [97, 60], [95, 66]]]);
  petal(p, [[101, 52], [110, 49], [122, 51], [124, 57], [114, 57], [104, 60]], yellow, [[[106, 55], [113, 53], [120, 54]]]); petal(p, [[103, 68], [112, 74], [122, 70], [124, 76], [116, 83], [106, 81]], yellow, [[[108, 76], [116, 78]]]);
  petal(p, [[102, 64], [103, 57], [110, 54], [119, 55], [125, 62], [122, 71], [112, 74], [105, 71]], yellow, [], { base: 3 }); petal(p, [[104, 66], [104, 59], [110, 56], [116, 58], [111, 61], [109, 68]], yellow);
  petal(p, [[113, 59], [119, 58], [123, 63], [121, 70], [116, 71], [118, 65]], yellow); petal(p, [[107, 69], [112, 66], [118, 68], [116, 73], [110, 73]], yellow);
  petal(p, [[110, 64], [113, 61], [117, 63], [116, 67], [112, 67]], yellow, [], { base: 2 });

  // The white flowers with dark red spots.
  const spots = (list) => { for (const [x, y, a, b, t] of list) { const l = p.layer(); l.oval(x, y, a, b, wine[3], t); l.rim(() => wine[4], () => wine[2]); p.put(l); } };
  petal(p, [[74, 82], [84, 70], [96, 67], [105, 72], [106, 82], [98, 90], [84, 90]], white, [[[100, 74], [101, 82], [96, 88]], [[88, 72], [84, 78]]]); petal(p, [[97, 88], [102, 78], [108, 78], [110, 86], [104, 93], [96, 94]], white, [[[105, 82], [102, 90]]], { base: 3 });
  petal(p, [[75, 90], [84, 85], [94, 88], [103, 91], [96, 97], [86, 100], [77, 97]], white, [[[80, 93], [88, 92], [96, 93]]]);
  spots([[93, 78, 3.4, 2.4, -0.4], [94, 87, 2.4, 1.8, -0.5]]);
  p.oval(98, 82, 2, 3.4, orange[4], 0.5).dots([[98, 80], [97, 83], [99, 82]], yellow[5]);
  petal(p, [[44, 68], [45, 60], [49, 57], [52, 51], [59, 50], [64, 47], [70, 49], [75, 49], [78, 60], [68, 64], [54, 68]], white, [[[52, 60], [60, 54], [70, 52]], [[56, 64], [64, 57], [73, 56]]], { base: 3 }); petal(p, [[70, 61], [73, 54], [78, 53], [82, 50], [87, 53], [91, 57], [90, 63], [92, 67], [85, 71], [74, 70]], white, [[[80, 53], [80, 60]], [[86, 56], [84, 64]]]);
  petal(p, [[60, 66], [60, 75], [51, 80], [44, 78], [40, 74], [42, 71], [41, 66], [48, 64]], white, [[[46, 72], [54, 70]]]); petal(p, [[70, 72], [80, 66], [88, 68], [90, 74], [93, 78], [91, 85], [87, 90], [81, 90], [76, 92], [69, 84]], white, [[[82, 72], [86, 80], [83, 87]], [[76, 78], [78, 86]]]);
  petal(p, [[62, 74], [71, 78], [72, 88], [65, 91], [60, 90], [55, 91], [49, 88], [46, 84], [42, 81], [50, 76]], white, [[[50, 82], [60, 82]], [[58, 88], [66, 86]]]);
  spots([[56, 68, 4.6, 2.8, 0.1], [67, 58, 4.4, 2.4, 0.2], [78, 65, 4.2, 2.6, -0.3], [74, 76, 3.4, 3, 0.4], [62, 78, 4.4, 2.4, -0.3]]);
  const eye = p.layer(); eye.oval(66, 67, 6.6, 6.2, orange[4]); eye.each((c, x, y) => ((x + y) % 3 === 0 && y % 2 ? yellow[4] : c)); eye.rim(() => yellow[5], () => orange[2]); eye.outline(orange[1]); eye.oval(66, 67, 1.6, 1.6, olive[4]); p.put(eye);
  // A bee on the lower one.
  p.stamp(80, 82, rows('..ww.... ..www... .kyww.k. kykykyk. kykykykk .k.k.k..'), { w: blue[5], k: ink, y: orange[4] });

  // Small pink and white blossoms at the left.
  for (const [x, y, r, c] of [[43, 28, 3, white], [51, 34, 3.4, pink], [34, 38, 3, pink], [43, 40, 3.6, white], [52, 43, 3, pink], [36, 49, 3.8, pink], [45, 50, 2.6, white]]) bloom(p, x, y, r, c, x % 2 ? olive[3] : wine[4], x);

  // The second marigold, half hidden, then the great pink rose and the bud that leans on it.
  marigold(p, 158, 71, 14, 9.5, 0.95, 16);
  petal(p, [[109, 83], [113, 77], [119, 76], [123, 82], [123, 92], [118, 96], [112, 90]], coral, [[[115, 80], [116, 90]]]); petal(p, [[114, 96], [118, 90], [123, 92], [124, 102], [119, 107], [113, 103]], orange, [[[118, 95], [118, 104]]], { base: 5, edge: coral[1], shine: orange[5] });
  const dim = { base: 3 };
  petal(p, [[126, 70], [132, 63], [141, 60], [149, 65], [153, 74], [142, 78], [130, 77]], pink, [[[134, 68], [141, 65], [146, 69]]], dim); petal(p, [[148, 68], [157, 73], [163, 83], [164, 95], [159, 106], [150, 110], [148, 80]], pink, [[[156, 78], [160, 88], [158, 100]]], dim);
  petal(p, [[125, 104], [138, 106], [150, 104], [160, 101], [157, 111], [148, 119], [130, 120]], pink, [[[132, 110], [140, 113], [152, 110]]], dim); petal(p, [[121, 86], [122, 76], [128, 68], [136, 67], [137, 78], [131, 90], [123, 94]], pink, [[[127, 88], [127, 78], [131, 71]]]);
  petal(p, [[121, 92], [128, 85], [137, 88], [141, 101], [137, 109], [127, 106]], pink, [[[126, 95], [131, 104]], [[131, 90], [135, 100]]]); petal(p, [[127, 86], [132, 76], [142, 71], [153, 73], [160, 82], [160, 92], [150, 104], [139, 102], [131, 97]], pink, [[[132, 90], [136, 80], [144, 75], [152, 76]], [[135, 94], [138, 85], [146, 79]]], { base: 5 });
  // Its heart: dark red, with the edges of many small petals curling round in it.
  const heart = p.layer();
  heart.oval(149, 93, 11, 11.5, wine[3]);
  for (const [c, wide, ...b] of [[pink[4], 3, [140, 98], [139, 90], [144, 84], [151, 83]], [pink[5], 2, [154, 84], [159, 89], [159, 97], [155, 102]], [pink[4], 3, [141, 100], [145, 104], [151, 104]], [coral[3], 2, [144, 97], [143, 91], [147, 87], [153, 88]], [pink[3], 2, [155, 91], [156, 96], [152, 100], [147, 100]], [coral[4], 2, [147, 95], [148, 91], [152, 92]]]) heart.curve(b, c, [1, wide, wide, 1]);
  heart.oval(150, 95, 1.6, 1.2, wine[2]);
  heart.outline(pink[1]);
  p.put(heart);
  // Shades that are nearly the same become one.
  const same = new Map([[pink[6], white[5]], [green[5], green[4]], [blue[6], blue[5]], [blue[1], blue[2]], [white[2], white[3]], [yellow[2], yellow[1]], [wine[0], ink], [coral[1], wine[3]], [coral[0], wine[2]]]);
  return p.each((c) => same.get(c));
};
