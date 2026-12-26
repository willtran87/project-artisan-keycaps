// After Munch's The Scream.
import { Pic, shades, smooth } from './kit.mjs';

const ink = '#1c1f36', skin = shades('#d8b064'), tan = shades('#b98e62'), brown = shades('#7a4636'), sun = shades('#eba62e'), fire = shades('#e2623a');
const olive = shades('#a39a62'), moss = shades('#74835c'), green = '#4fa57a', violet = '#8f97cf', blue = shades('#3f6a92'), robe = shades('#40456a'), wine = shades('#6b3a48'), strip = shades('#cf4a3e');

/** Long strokes side by side, from one curve through others to the last one. All curves have as many points. */
const between = (keys) => (t) => { const k = Math.min(keys.length - 2, Math.floor(t * (keys.length - 1))), f = t * (keys.length - 1) - k; return smooth(keys[k].map(([x, y], i) => [x + (keys[k + 1][i][0] - x) * f, y + (keys[k + 1][i][1] - y) * f])); };
function strokes(p, keys, colours) {
  const at = between(keys), n = colours.length;
  colours.forEach((c, i) => p.poly([...at(i / n), ...at((i + 1) / n).reverse()], c));
  return at;
}
/** Part of a stroke as a thin line, from a to b (0 to 1) of its length. */
const thread = (p, at, t, a, b, c, wide = 1) => { const l = at(t); p.line(l.slice(Math.round(a * l.length), Math.max(2, Math.round(b * l.length))), c, wide); };

export default (w, h) => {
  const p = new Pic(w, h, tan[3]);

  // The planks of the bridge, all running to one far point at the upper left.
  const far = [-14, -50], plank = (x0, x1, c) => p.poly([far, [x0, h + 1], [x1, h + 1]], c);
  [[-60, tan[4]], [-22, olive[3]], [-14, tan[5]], [-6, brown[4]], [0, tan[4]], [7, tan[3]], [13, tan[5]], [18, tan[4]], [24, brown[4]], [29, tan[4]], [36, tan[3]], [42, tan[5]], [49, tan[4]], [55, tan[3]], [62, brown[4]], [69, tan[3]], [78, brown[3]]].forEach(([x, c], i, all) => plank(x, all[i + 1]?.[0] ?? 96, c));
  const run = (x, y0, y1, c, wide = 1) => { const on = (y) => [far[0] + ((x - far[0]) * (y - far[1])) / (h - far[1]), y]; p.line([on(y0), on(y1)], c, wide); };
  for (const [x, a, b, c, z] of [[40, 22, 99, violet, 1], [51, 40, 99, violet, 1], [60, 50, 90, violet, 1], [33, 30, 80, strip[4], 1], [8, 20, 70, sun[3], 1], [4, 52, 99, brown[3], 1], [20, 60, 99, brown[2], 2], [46, 62, 88, ink, 2], [56, 66, 92, skin[6], 1], [27, 8, 50, sun[4], 1], [16, 0, 40, sun[3], 1], [-9, 30, 90, skin[6], 1], [65, 60, 99, tan[5], 1], [-16, 60, 99, brown[3], 1]]) run(x, a, b, c, z);

  // The water: blue strokes hanging between the rail and the head.
  p.rect(46, 0, 60, 14, blue[2]);
  const water = strokes(p, [[[30, -4], [50, 9], [64, 18], [78, 30], [90, 30]], [[44, -3], [56, 7], [67, 13], [77, 11], [90, 2]], [[60, -3], [66, 1], [72, 2], [78, 0], [84, -4]]], [blue[2], blue[3], blue[1], blue[3], blue[2], blue[4], blue[1], blue[3]]);
  for (const [t, a, b] of [[0.2, 0.1, 0.62], [0.36, 0.25, 0.9], [0.55, 0, 0.7], [0.72, 0.2, 0.9], [0.9, 0.1, 0.7]]) thread(p, water, t, a, b, violet);

  // The land, bending round the head like an echo.
  const bend = [[[118, -3], [111, 11], [108, 23], [110, 37], [120, 53]], [[144, -3], [130, 15], [126, 31], [132, 50], [152, 76]], [[163, -3], [163, 18], [163, 42], [163, 62], [163, 90]]];
  p.poly([[86, -1], [122, -1], [124, 54], [98, 54]], blue[1]);
  strokes(p, [[[98, -3], [105, 6], [108, 15], [108, 24], [104, 40]], bend[0]], [blue[2], blue[3], blue[1], moss[2]]);
  const land = strokes(p, bend, [moss[3], olive[3], blue[3], moss[4], olive[4], moss[3], olive[3], moss[4], olive[5], olive[3], olive[4], moss[4], olive[5], olive[4]]);
  for (const [t, a, b, c] of [[0.03, 0, 0.9, green], [0.11, 0.1, 1, violet], [0.19, 0, 0.75, green], [0.27, 0.05, 0.9, violet], [0.34, 0.15, 1, green], [0.43, 0, 0.8, blue[4]], [0.5, 0.1, 0.95, green], [0.6, 0, 0.7, blue[3]], [0.68, 0.2, 0.9, green], [0.78, 0, 0.6, blue[3]], [0.86, 0.3, 0.9, moss[2]]]) thread(p, land, t, a, b, c);
  thread(p, land, 0.9, 0, 0.35, ink, 2);

  // The strip of red board at the right edge.
  p.rect(161, 0, 3, h, tan[4]).rect(164, 0, 3, h, moss[1]).rect(166, 0, 1, h, ink).rect(167, 0, 9, h, strip[4]).rect(167, 0, 1, h, strip[2]);
  for (const [x, y, n] of [[170, 0, 40], [172, 20, 50], [170, 55, 44], [174, 0, 28], [174, 62, 37]]) p.rect(x, y, 1, n, strip[3]);
  for (const [x, y, n] of [[169, 8, 30], [173, 34, 40], [171, 74, 20]]) p.rect(x, y, 1, n, strip[5]);

  // The rail, left of the figure: from (x at the top) to (y at the figure).
  const beam = (x0, x1, y0, y1, c, to = 82) => p.poly([[x0, -1], [x1, -1], [to, y1], [to, y0]], c);
  beam(18, 37, 90, 33, brown[1]);
  beam(26, 30, 54, 47, brown[3]); beam(30, 34, 38, 34, brown[2]);
  p.poly([[34, 12], [82, 56], [82, 72], [52, 38]], tan[3]).poly([[40, 20], [82, 58], [82, 63], [50, 34]], brown[4]);
  beam(29, 31, 54, 51, sun[3]);
  beam(33, 39, 36, 31, fire[4]); beam(36, 40, 34, 31, sun[4]); beam(39, 41, 32, 30, sun[5]);
  p.poly([[17, -1], [23, -1], [46, 32], [74, 72], [74, 92], [50, 57], [32, 28]], brown[1]).line([[24, 11], [40, 36], [72, 82]], ink, [1, 3]);
  p.poly([[20, -1], [24, -1], [46, 30], [72, 62], [72, 71], [45, 36]], fire[4]).line([[24, 0], [46, 31], [70, 61]], fire[5]).line([[21, 1], [45, 36], [70, 69]], fire[2]);
  p.line([[38, 29], [48, 42], [70, 73]], moss[5], [1, 2.4]);
  p.rect(55, 20, 5, 35, brown[3]).rect(55, 20, 1, 34, brown[4]).rect(59, 24, 1, 32, brown[1]);

  // The rail, right of the figure.
  const rail = (y0, y1, e0, e1, c, from = 102, to = 164) => p.poly([[from, y0], [from, y1], [to, e1], [to, e0]], c);
  rail(40, 110, 82, 140, brown[2]);
  rail(58, 66, 96, 110, brown[4]); rail(66, 74, 110, 124, tan[3]); rail(70, 74, 116, 124, brown[4]);
  rail(39, 42, 81, 84, sun[5]); rail(41, 45, 83, 87, sun[4]); rail(45, 49, 86, 90, fire[5]); rail(48, 51, 89, 92, fire[4]); rail(51, 55, 92, 96, ink);
  p.line([[112, 60], [130, 73], [152, 88]], violet).line([[126, 76], [146, 91]], brown[1], 2);
  p.poly([[104, 68], [112, 72], [145, 101], [122, 101]], fire[4]).line([[110, 71], [144, 100]], skin[6], 2).line([[107, 75], [134, 100]], sun[3]).line([[104, 73], [128, 100]], ink, 3);
  p.poly([[96, 74], [104, 80], [124, 101], [94, 101]], brown[3]).poly([[97, 80], [118, 101], [104, 101], [95, 90]], tan[3]).poly([[95, 87], [109, 101], [100, 101], [95, 96]], fire[4]).line([[95, 87], [109, 101]], sun[5]);

  // The figure: a dark robe of wavering strokes.
  const coat = p.layer();
  strokes(coat, [[[82, 38], [80, 58], [76, 75], [71, 87], [70, 102]], [[94, 38], [93, 56], [88, 74], [83, 88], [82, 102]], [[106, 38], [106, 58], [102, 74], [97, 87], [95, 102]]], [robe[2], wine[2], robe[1], robe[3], wine[3], robe[1], wine[2], robe[2], robe[1], robe[2]]);
  coat.outline(ink); p.put(coat);
  const sleeve = (keys, colours) => { const l = p.layer(); strokes(l, keys, colours); l.outline(ink); p.put(l); };
  sleeve([[[80, 33], [73, 40], [70, 52], [68, 66], [74, 76]], [[82, 36], [83, 44], [83, 55], [81, 66], [75, 76]]], [robe[4], robe[2], wine[2], robe[3], robe[1]]);
  p.curve([[79, 35], [74, 41], [71, 52], [69, 65], [71, 72], [75, 75]], '#6d86c4').line([[72, 86], [71, 99]], '#6d86c4');
  sleeve([[[103, 42], [101, 50], [101, 60], [101, 70], [103, 76]], [[106, 43], [110, 49], [111, 58], [110, 68], [104, 76]]], [robe[2], robe[1], wine[2], robe[2]]);

  // The hands, long and flat along the cheeks.
  const palm = (points, fold) => { const l = p.layer(); l.blob(points, skin[4]); l.rim(() => skin[5], () => skin[3]); l.outline(ink); p.put(l); p.curve(fold, skin[2]); };
  palm([[80, 10], [77, 14], [77, 20], [79, 26], [81, 32], [82, 40], [81, 47], [83, 49], [86, 44], [87, 37], [87, 31], [84, 25], [81, 18]], [[79, 17], [82, 26], [84, 31], [84, 41]]);
  palm([[106, 8], [109, 11], [110, 16], [109, 22], [106, 27], [104, 33], [105, 40], [106, 46], [103, 45], [101, 38], [101, 31], [102, 25], [105, 18]], [[107, 17], [105, 25], [103, 31], [103, 38]]);

  // The neck and the head, shaped like a lamp.
  p.poly([[89, 34], [100, 34], [99, 39], [95, 47], [92, 47], [89, 39]], skin[3]).line([[88, 36], [88, 39], [92, 47], [95, 47], [99, 39], [99, 36]], ink);
  const head = p.layer();
  head.blob([[96, 2.6], [90, 2.6], [86, 5], [83, 8], [81, 14], [82, 20], [85, 25], [88, 30], [89, 35], [92, 38], [96, 38], [99, 35], [100, 29], [102, 24], [105, 18], [105, 11], [102, 6]], skin[4]);
  head.rim(() => skin[6], () => skin[3]);
  head.outline(ink); p.put(head);
  p.curve([[84, 19], [87, 25], [90, 31], [91, 35]], skin[5]).curve([[103, 18], [100, 24], [98, 30], [97, 35]], skin[2]);
  p.curve([[86, 7], [92, 5], [98, 7]], skin[5]);
  // Eyes, nostrils and the open mouth.
  for (const x of [83, 94]) p.stamp(x, 13, '..kkkk..\n.kaaaak.\nkaakkaak\nkaakkaak\n.kaaaak.\n..kkkk..', { k: ink, a: skin[6] });
  p.dots([[91, 21], [91, 22], [94, 21], [94, 22]], ink);
  p.oval(93, 29, 3, 5, ink).oval(93, 29.5, 1.6, 3.4, wine[3]);
  return p;
};
